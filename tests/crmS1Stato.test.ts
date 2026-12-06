// A.3, A.4, A.5 (6 dic 2026): lo stato del recupero non perde passi, il «già pagato» vale per gruppo
// identità, una lettura fallita ferma il giro. Blob in memoria e trasporti finti.
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  RECOVERY_WA_OUTCOME_PREFIX,
  acquireRecoveryLock,
  classifyEcommerceRecovery,
  emptyRecoveryStateDoc,
  readAbandonedRecoveryState,
  recordAbandonedRecoveryWhatsappOutcome,
  releaseRecoveryLock,
  runAbandonedRecoveryCycle,
  setCheckoutMarkedUnrecoverable,
  setRecoveryFlowPaused,
  targetKeyForCart,
  targetKeyForOrder,
  writeAbandonedRecoveryState,
} from '../lib/crmAbandonedRecovery';
import { OUTBOX_PREFIX, enqueueWhatsappOutboxItem } from '../lib/crmWhatsappOutbox';
import {
  clearMemoryStoreForTests,
  clearOrderCacheForTests,
  deleteCrmBlob,
  listAllOrders,
  listAllOrdersWithStats,
  listCrmBlobPaths,
  orderStorageKey,
  saveOrder,
} from '../lib/single-pass/store';
import type { AbandonedCartRecord, SinglePassOrder } from '../lib/single-pass/types';

delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.SMTP_USER;
delete process.env.SMTP_PASS;
delete process.env.RESEND_API_KEY;

const ITEM = {
  skuId: 'justme-nye-dinner', venueId: 'justme', venueName: 'Just Me Milano', eventSlug: 'capodanno-justme-milano-torre-branca',
  category: 'club-entry', title: 'Gran Cenone', arrivalTime: '20:30', guestsPerUnit: 1, totalGuests: 2,
  unitBaseCents: 25000, unitFeeCents: 5000, unitTotalCents: 30000, feeRate: 0.2, quantity: 2,
  lineBaseCents: 50000, lineFeeCents: 10000, lineTotalCents: 60000, eventDate: '2026-12-31',
};

function order(id: string, over: Partial<SinglePassOrder> = {}): SinglePassOrder {
  return {
    id,
    accessPin: 'ABC123',
    memberId: 'mbr_test',
    status: 'awaiting_payment',
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
    paidAt: null,
    locale: 'it',
    customer: { fullName: 'Giulia Verdi', email: 'giulia.verdi@gmail.com', whatsapp: '+393401230000', age: 30, spokenLanguages: ['Italiano'] },
    items: [ITEM],
    totalHeadcount: 2, subtotalBaseCents: 50000, feeRate: 0.2, feeCents: 10000, totalCents: 60000,
    currency: 'eur', presentmentCurrency: 'EUR', presentmentSubtotalMinor: 50000, presentmentFeeMinor: 10000,
    presentmentTotalMinor: 60000, fxRate: 1, fxTimestamp: '2026-12-01T10:00:00.000Z',
    stripeSessionId: null, stripePaymentIntentId: null, stripeCheckoutUrl: null, whatsappGroupInviteUrl: null,
    confirmationEmailSentAt: null, emailDeliveryError: null, salesSource: 'website_checkout',
    whatsappGroupStatus: 'scheduled_dec_20',
    ...over,
  } as SinglePassOrder;
}

function person(n: number, createdAt: string): SinglePassOrder {
  return order(`NLM-SP-20261201-CLI00${n}`, {
    createdAt,
    updatedAt: createdAt,
    customer: { fullName: `Cliente ${n}`, email: `cliente${n}@gmail.com`, whatsapp: `+39340700000${n}`, age: 30, spokenLanguages: ['Italiano'] },
  } as Partial<SinglePassOrder>);
}

type EmailHook = (to: string) => Promise<void> | void;
function transports(onEmail?: EmailHook) {
  const emails: string[] = [];
  return {
    emails,
    deps: {
      sendEmail: (async (msg: { to: string }) => {
        if (onEmail) await onEmail(msg.to);
        emails.push(msg.to);
        return { outcome: 'sent' as const, effectiveTo: msg.to };
      }) as never,
      enqueueWhatsapp: enqueueWhatsappOutboxItem,
    },
  };
}

const RUN1 = new Date('2026-12-01T12:00:00.000Z');
const RUN2 = new Date('2026-12-02T12:30:00.000Z');

test('esito «failed» del bot arrivato a metà giro resta «failed» dopo il salvataggio', async () => {
  clearMemoryStoreForTests();
  await writeAbandonedRecoveryState(emptyRecoveryStateDoc('2026-12-01T10:00:00.000Z'));
  const o = order('NLM-SP-20261201-META01');
  await saveOrder(o);
  const key = targetKeyForOrder(o.id);
  const first = transports();
  assert.equal((await runAbandonedRecoveryCycle({ now: RUN1, trigger: 'test', deps: first.deps })).ok, true);
  const afterFirst = await readAbandonedRecoveryState();
  const outboxId = afterFirst.records[key]?.steps.step_1_1h?.whatsappOutboxId;
  assert.equal(afterFirst.records[key]?.steps.step_1_1h?.whatsappOutcome, 'queued');
  assert.ok(outboxId, 'il passo 1 ricorda il messaggio in coda');

  // Durante il secondo giro (mentre parte l'email del passo 2) il bot comunica che il passo 1 è fallito.
  const second = transports(async () => {
    await recordAbandonedRecoveryWhatsappOutcome(key, 'step_1_1h', 'failed', 'numero non su WhatsApp', outboxId);
  });
  const res = await runAbandonedRecoveryCycle({ now: RUN2, trigger: 'test', deps: second.deps });
  assert.equal(res.ok, true);
  assert.deepEqual(second.emails, ['giulia.verdi@gmail.com']);
  const state = await readAbandonedRecoveryState();
  assert.equal(state.records[key]?.steps.step_2_24h?.emailOutcome, 'sent');
  assert.equal(state.records[key]?.steps.step_1_1h?.whatsappOutcome, 'failed', 'il «failed» non viene coperto');
  assert.equal(state.records[key]?.steps.step_1_1h?.whatsappError, 'numero non su WhatsApp');
  assert.equal((await listCrmBlobPaths(RECOVERY_WA_OUTCOME_PREFIX, 100)).length, 0, 'marker cancellati solo dopo la scrittura');
});

test('l\'esito di un messaggio vecchio non tocca il passo con un messaggio nuovo', async () => {
  clearMemoryStoreForTests();
  await writeAbandonedRecoveryState(emptyRecoveryStateDoc('2026-12-01T10:00:00.000Z'));
  const o = order('NLM-SP-20261201-VECC01');
  await saveOrder(o);
  const key = targetKeyForOrder(o.id);
  await runAbandonedRecoveryCycle({ now: RUN1, trigger: 'test', deps: transports().deps });
  await recordAbandonedRecoveryWhatsappOutcome(key, 'step_1_1h', 'failed', 'vecchio', 'wao_di_un_altro_invio');
  await runAbandonedRecoveryCycle({ now: new Date('2026-12-01T12:10:00.000Z'), trigger: 'test', deps: transports().deps });
  const state = await readAbandonedRecoveryState();
  assert.equal(state.records[key]?.steps.step_1_1h?.whatsappOutcome, 'queued');
});

test('errore al terzo cliente: i primi due sono registrati e non ripartono', async () => {
  clearMemoryStoreForTests();
  await writeAbandonedRecoveryState(emptyRecoveryStateDoc('2026-12-01T10:00:00.000Z'));
  // Dal più recente al più vecchio: è l'ordine in cui il giro li lavora.
  const people = [person(1, '2026-12-01T10:30:00.000Z'), person(2, '2026-12-01T10:20:00.000Z'), person(3, '2026-12-01T10:10:00.000Z')];
  for (const p of people) await saveOrder(p);
  let boom = true;
  const t = transports((to) => {
    if (boom && to === 'cliente3@gmail.com') throw new Error('trasporto caduto');
  });
  const res = await runAbandonedRecoveryCycle({ now: RUN1, trigger: 'test', deps: t.deps });
  assert.equal(res.ok, true);
  assert.equal(res.summary.errors, 1);
  assert.deepEqual(t.emails, ['cliente1@gmail.com', 'cliente2@gmail.com']);
  const state = await readAbandonedRecoveryState();
  assert.equal(state.records[targetKeyForOrder(people[0].id)]?.steps.step_1_1h?.emailOutcome, 'sent');
  assert.equal(state.records[targetKeyForOrder(people[1].id)]?.steps.step_1_1h?.emailOutcome, 'sent');
  assert.equal(state.records[targetKeyForOrder(people[2].id)], undefined);

  boom = false;
  const again = await runAbandonedRecoveryCycle({ now: new Date('2026-12-01T12:15:00.000Z'), trigger: 'test', deps: t.deps });
  assert.equal(again.ok, true);
  assert.deepEqual(t.emails, ['cliente1@gmail.com', 'cliente2@gmail.com', 'cliente3@gmail.com'], 'nessun doppione ai primi due');
  assert.equal((await listCrmBlobPaths(OUTBOX_PREFIX, 100)).length, 3);
});

test('pausa e segnalazione durante un giro: errore chiaro, passi intatti; a giro finito funzionano', async () => {
  clearMemoryStoreForTests();
  const o = order('NLM-SP-20261201-PAUS01');
  await saveOrder(o);
  const key = targetKeyForOrder(o.id);
  await writeAbandonedRecoveryState(emptyRecoveryStateDoc('2026-12-01T10:00:00.000Z'));
  await runAbandonedRecoveryCycle({ now: RUN1, trigger: 'test', deps: transports().deps });
  const before = JSON.stringify((await readAbandonedRecoveryState()).records[key]);

  const token = await acquireRecoveryLock(new Date());
  assert.ok(token, 'il blocco del giro è preso');
  await assert.rejects(setRecoveryFlowPaused(key, true, { lockWaitMs: 50 }), /Recupero in corso, riprova tra un minuto/);
  await assert.rejects(
    setCheckoutMarkedUnrecoverable(key, true, 'prova', { lockWaitMs: 50 }),
    /Recupero in corso, riprova tra un minuto/,
  );
  assert.equal(JSON.stringify((await readAbandonedRecoveryState()).records[key]), before, 'nessun passo toccato');
  await releaseRecoveryLock(token as string);

  await setRecoveryFlowPaused(key, true, { lockWaitMs: 50 });
  const state = await readAbandonedRecoveryState();
  assert.equal(state.records[key]?.paused, true);
  assert.equal(state.records[key]?.steps.step_1_1h?.emailOutcome, 'sent', 'la pausa non cancella i passi');
  // Il blocco è stato rilasciato: un giro successivo parte.
  const next = await runAbandonedRecoveryCycle({ now: new Date('2026-12-01T12:20:00.000Z'), trigger: 'test', deps: transports().deps });
  assert.notEqual(next.locked, true);
});

test('quando parte il passo 2, il passo 1 che ha esaurito i tentativi diventa failed_final', async () => {
  clearMemoryStoreForTests();
  const o = order('NLM-SP-20261201-FINA01');
  await saveOrder(o);
  const key = targetKeyForOrder(o.id);
  const doc = emptyRecoveryStateDoc('2026-12-01T10:00:00.000Z');
  doc.records[key] = {
    targetKey: key,
    kind: 'order',
    targetId: o.id,
    customerKey: '',
    lastStepSentAt: '2026-12-01T12:00:00.000Z',
    steps: {
      step_1_1h: {
        stepId: 'step_1_1h', at: '2026-12-01T12:00:00.000Z', emailOutcome: 'failed', emailError: 'casella piena',
        whatsappOutcome: 'sent', retries: 2,
      },
    },
  } as never;
  await writeAbandonedRecoveryState(doc);
  const t = transports();
  await runAbandonedRecoveryCycle({ now: RUN2, trigger: 'test', deps: t.deps });
  const state = await readAbandonedRecoveryState();
  assert.equal(state.records[key]?.steps.step_2_24h?.emailOutcome, 'sent');
  assert.equal(state.records[key]?.steps.step_1_1h?.emailOutcome, 'failed_final');
  assert.equal(state.records[key]?.steps.step_1_1h?.whatsappOutcome, 'sent');
});

test('A.4: carrello con la sola email B risulta convertito dal pagamento fatto con l\'email A', () => {
  const paid = order('NLM-SP-20261125-PAGA01', {
    status: 'paid',
    createdAt: '2026-11-25T10:00:00.000Z',
    paidAt: '2026-11-25T10:05:00.000Z',
    customer: { fullName: 'Sara Blu', email: 'sara.blu.uno@gmail.com', whatsapp: '+393406660001', age: 30, spokenLanguages: ['Italiano'] },
  } as Partial<SinglePassOrder>);
  // Un secondo ordine, non pagato, lega l'email B allo stesso telefono.
  const link = order('NLM-SP-20261120-LEGA01', {
    status: 'expired',
    createdAt: '2026-11-20T10:00:00.000Z',
    customer: { fullName: 'Sara Blu', email: 'sara.blu.due@gmail.com', whatsapp: '+393406660001', age: 30, spokenLanguages: ['Italiano'] },
  } as Partial<SinglePassOrder>);
  const cart: AbandonedCartRecord = {
    cartSessionId: 'c'.repeat(32),
    stage: 'checkout',
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
    convertedOrderId: null,
    clearedAt: null,
    locale: 'it',
    items: [ITEM],
    venueIds: ['justme'],
    channels: ['venue'],
    itemSummary: 'Just Me Milano x2',
    totalHeadcount: 2,
    subtotalBaseCents: 50000,
    feeCents: 10000,
    totalCents: 60000,
    presentmentCurrency: 'EUR',
    presentmentTotalMinor: 60000,
    customer: { fullName: 'Sara Blu', email: 'sara.blu.due@gmail.com' },
  } as never;
  const now = new Date('2026-12-01T12:00:00.000Z');
  const cls = classifyEcommerceRecovery({ orders: [paid, link], carts: [cart], now });
  const entry = cls.byTargetKey.get(targetKeyForCart(cart.cartSessionId));
  assert.equal(entry?.recoverable, false);
  assert.equal(entry?.unrecoverableReason, 'already_converted');
  assert.equal(entry?.convertedByOrderId, paid.id);
  assert.equal(cls.allFlowCandidates.length, 0);

  // Controprova: senza l'ordine che lega le due email il carrello resta recuperabile.
  const alone = classifyEcommerceRecovery({ orders: [paid], carts: [cart], now });
  assert.equal(alone.byTargetKey.get(targetKeyForCart(cart.cartSessionId))?.recoverable, true);
});

test('A.5: una voce orfana dell\'indice non ferma il giro; lo ferma una lettura in errore (conteggio)', async () => {
  clearMemoryStoreForTests();
  await writeAbandonedRecoveryState(emptyRecoveryStateDoc('2026-12-01T10:00:00.000Z'));
  const good = person(1, '2026-12-01T10:30:00.000Z');
  const broken = person(2, '2026-12-01T10:20:00.000Z');
  await saveOrder(good);
  await saveOrder(broken);
  // Il file dell'ordine sparisce ma l'indice lo elenca ancora: voce orfana, non lettura fallita.
  await deleteCrmBlob(orderStorageKey(broken.id));
  clearOrderCacheForTests();
  const stats = await listAllOrdersWithStats(100);
  assert.equal(stats.failedReads, 0);
  assert.deepEqual(stats.orders.map((x) => x.id), [good.id]);
  assert.deepEqual((await listAllOrders(100)).map((x) => x.id), [good.id], 'listAllOrders resta com\'era');

  const t = transports();
  const res = await runAbandonedRecoveryCycle({ now: RUN1, trigger: 'test', deps: t.deps });
  assert.equal(res.ok, true);
  assert.equal(res.aborted, undefined);
  assert.deepEqual(t.emails, [good.customer.email], 'il giro parte per il solo ordine leggibile');
  assert.equal((await readAbandonedRecoveryState()).lastRunWarning, null);

  // Una lettura che lancia un'eccezione resta una lettura fallita (il giro annullato è in crmRevisione.test.ts).
  const failing = await listAllOrdersWithStats(100, {
    readOrder: async () => {
      throw new Error('archivio non raggiungibile');
    },
  });
  assert.equal(failing.failedReads, 1);
  assert.deepEqual(failing.orders, []);
});
