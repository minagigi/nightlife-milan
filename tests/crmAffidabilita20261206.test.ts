// Correzioni del 6 dic 2026: salti del bot, presa in carico atomica, ricontrollo del pagamento,
// stato del recupero senza esiti persi, bonifico, fasi del lead e profili fusi.
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  acquireRecoveryLock,
  createRecoveryOutboxSkipCheck,
  emptyRecoveryStateDoc,
  mergeRecoveryStateForSave,
  readAbandonedRecoveryState,
  recordAbandonedRecoveryWhatsappOutcome,
  releaseRecoveryLock,
  runAbandonedRecoveryCycle,
  targetKeyForOrder,
  writeAbandonedRecoveryState,
  type AbandonedRecoveryStateDoc,
} from '../lib/crmAbandonedRecovery';
import {
  effectiveLeadStage,
  readMergedCustomerProfile,
  updateCustomerProfile,
} from '../lib/crmCustomer360';
import { applyConciergeLeads, recordBankTransferPayment } from '../lib/crmOperations';
import {
  completeWhatsappOutboxItem,
  deferWhatsappOutboxItem,
  enqueueWhatsappOutboxItem,
  leaseWhatsappOutbox,
  normalizeOutboxOutcome,
} from '../lib/crmWhatsappOutbox';
import { clearMemoryStoreForTests, getOrderById, saveOrder } from '../lib/single-pass/store';
import type { SinglePassOrder } from '../lib/single-pass/types';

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
    customer: {
      fullName: 'Giulia Verdi',
      email: 'giulia.verdi@gmail.com',
      whatsapp: '+393401230000',
      age: 30,
      spokenLanguages: ['Italiano'],
    },
    items: [
      {
        skuId: 'justme-nye-dinner',
        venueId: 'justme',
        venueName: 'Just Me Milano',
        eventSlug: 'capodanno-justme-milano-torre-branca',
        category: 'club-entry',
        title: 'Gran Cenone',
        arrivalTime: '20:30',
        guestsPerUnit: 1,
        totalGuests: 2,
        unitBaseCents: 25000,
        unitFeeCents: 5000,
        unitTotalCents: 30000,
        feeRate: 0.2,
        quantity: 2,
        lineBaseCents: 50000,
        lineFeeCents: 10000,
        lineTotalCents: 60000,
        eventDate: '2026-12-31',
      },
    ],
    totalHeadcount: 2,
    subtotalBaseCents: 50000,
    feeRate: 0.2,
    feeCents: 10000,
    totalCents: 60000,
    currency: 'eur',
    presentmentCurrency: 'EUR',
    presentmentSubtotalMinor: 50000,
    presentmentFeeMinor: 10000,
    presentmentTotalMinor: 60000,
    fxRate: 1,
    fxTimestamp: '2026-12-01T10:00:00.000Z',
    stripeSessionId: null,
    stripePaymentIntentId: null,
    stripeCheckoutUrl: null,
    whatsappGroupInviteUrl: null,
    confirmationEmailSentAt: null,
    emailDeliveryError: null,
    salesSource: 'website_checkout',
    whatsappGroupStatus: 'scheduled_dec_20',
    ...over,
  } as SinglePassOrder;
}

test('un salto del bot riportato come failed viene letto come skipped', () => {
  assert.equal(normalizeOutboxOutcome('failed', 'skipped_senza_solleciti'), 'skipped');
  assert.equal(normalizeOutboxOutcome('failed', 'skipped_recent_whatsapp_activity'), 'skipped');
  assert.equal(normalizeOutboxOutcome('failed', 'gowa offline'), 'failed');
  assert.equal(normalizeOutboxOutcome('skipped', null), 'skipped');
  assert.equal(normalizeOutboxOutcome('sent', null), 'sent');
  assert.equal(normalizeOutboxOutcome('boh', null), null);
});

test('due prese in carico insieme non consegnano lo stesso messaggio, e un rinvio non lo blocca', async () => {
  clearMemoryStoreForTests();
  const enq = await enqueueWhatsappOutboxItem({ kind: 'customer_message', toDigits: '3401112222', device: 'secondo', text: 'ciao' });
  assert.equal(enq.ok, true);
  const now = new Date();
  const [a, b] = await Promise.all([leaseWhatsappOutbox(10, now), leaseWhatsappOutbox(10, now)]);
  assert.equal(a.length + b.length, 1, 'il messaggio va consegnato a un solo GET');
  if (!enq.ok) return;
  await deferWhatsappOutboxItem(enq.item.id);
  const again = await leaseWhatsappOutbox(10, new Date());
  assert.equal(again.length, 1, 'dopo un rinvio il messaggio si riprende');
});

test('il sollecito non parte se il cliente ha pagato dopo l\'accodamento, né dopo 12 ore', async () => {
  clearMemoryStoreForTests();
  await writeAbandonedRecoveryState(emptyRecoveryStateDoc());
  const o = order('NLM-SP-20261201-PAID01');
  await saveOrder(o);
  const enq = await enqueueWhatsappOutboxItem({
    kind: 'abandoned_recovery',
    toDigits: '393401230000',
    device: 'secondo',
    text: 'Ti manca poco',
    orderId: o.id,
    recoveryTargetKey: targetKeyForOrder(o.id),
    recoveryStepId: 'step_1_1h',
  });
  assert.equal(enq.ok, true);
  await saveOrder({ ...o, status: 'paid', paidAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  const finalized: string[] = [];
  const leased = await leaseWhatsappOutbox(10, new Date(), {
    skipCheck: createRecoveryOutboxSkipCheck(),
    onFinalized: async (item) => {
      finalized.push(`${item.status}:${item.error}`);
    },
  });
  assert.equal(leased.length, 0);
  assert.deepEqual(finalized, ['skipped:skipped_already_paid']);

  const old = await enqueueWhatsappOutboxItem({
    kind: 'abandoned_recovery',
    toDigits: '393409998888',
    device: 'secondo',
    text: 'vecchio',
    recoveryTargetKey: 'ord:X',
    recoveryStepId: 'step_1_1h',
  });
  assert.equal(old.ok, true);
  const later = new Date(Date.now() + 13 * 3600 * 1000);
  const leased2 = await leaseWhatsappOutbox(10, later);
  assert.equal(leased2.length, 0, 'un sollecito vecchio di 13 ore non parte più');
});

test('il blocco del giro è atomico: due giri insieme, uno solo passa', async () => {
  clearMemoryStoreForTests();
  const now = new Date();
  const [t1, t2] = await Promise.all([acquireRecoveryLock(now), acquireRecoveryLock(now)]);
  assert.equal([t1, t2].filter(Boolean).length, 1);
  await releaseRecoveryLock((t1 || t2) as string);
  assert.ok(await acquireRecoveryLock(new Date()), 'dopo il rilascio si riprende');
  const stale = await acquireRecoveryLock(new Date(Date.now() + 6 * 60_000));
  assert.ok(stale, 'un blocco scaduto (oltre 5 minuti) si riprende');
});

test('la fusione dello stato non perde gli esiti arrivati durante il giro', () => {
  const key = 'ord:A';
  const base = (): AbandonedRecoveryStateDoc => ({
    ...emptyRecoveryStateDoc('2026-12-06T10:00:00.000Z'),
    records: {
      [key]: {
        targetKey: key,
        kind: 'order',
        targetId: 'A',
        customerKey: 'c',
        steps: {
          step_1_1h: { stepId: 'step_1_1h', at: 't0', emailOutcome: 'sent', whatsappOutcome: 'queued' },
        },
      },
    },
  });
  const latest = base();
  latest.records[key].steps.step_1_1h!.whatsappOutcome = 'skipped_by_bot';
  latest.records[key].paused = true;
  const ours = base();
  ours.records[key].steps.step_2_24h = { stepId: 'step_2_24h', at: 't1', emailOutcome: 'sent', whatsappOutcome: 'queued' };
  const merged = mergeRecoveryStateForSave(latest, ours, new Map([[key, new Set(['step_2_24h' as const])]]));
  assert.equal(merged.records[key].steps.step_1_1h?.whatsappOutcome, 'skipped_by_bot');
  assert.equal(merged.records[key].steps.step_2_24h?.emailOutcome, 'sent');
  assert.equal(merged.records[key].paused, true);
});

test('un WhatsApp saltato dal bot non fa ripartire lo step, e si ripete solo il canale fallito', async () => {
  clearMemoryStoreForTests();
  await writeAbandonedRecoveryState(emptyRecoveryStateDoc('2026-12-01T10:00:00.000Z'));
  const o = order('NLM-SP-20261201-SKIP01', { createdAt: '2026-12-01T10:00:00.000Z' });
  await saveOrder(o);
  const first = await runAbandonedRecoveryCycle({ now: new Date('2026-12-02T12:00:00.000Z'), trigger: 't1' });
  assert.equal(first.summary.whatsappQueued, 1);
  const key = targetKeyForOrder(o.id);
  let doc = await readAbandonedRecoveryState();
  const stepId = Object.keys(doc.records[key].steps)[0];
  await recordAbandonedRecoveryWhatsappOutcome(key, stepId, 'skipped', 'skipped_senza_solleciti');
  // Stesso step ancora nella sua finestra dopo il cooldown di 20 h: niente nuovo invio.
  const second = await runAbandonedRecoveryCycle({ now: new Date('2026-12-03T09:00:00.000Z'), trigger: 't2' });
  assert.equal(second.summary.whatsappQueued, 0);
  assert.equal(second.summary.emailsSent + second.summary.emailsDryRun, 0);
  doc = await readAbandonedRecoveryState();
  assert.equal(doc.records[key].steps[stepId as 'step_2_24h']?.whatsappOutcome, 'skipped_by_bot');
});

test('bonifico: acconto poi saldo, ordine pagato e fase del lead corretta', async () => {
  clearMemoryStoreForTests();
  const o = order('NLM-SP-20261201-BONI01');
  await saveOrder(o);
  const acc = await recordBankTransferPayment({ customerId: 'x', orderId: o.id, kind: 'acconto', amountCents: 30000 });
  assert.equal(acc.ok, true);
  let saved = await getOrderById(o.id);
  assert.equal(saved?.status, 'paid');
  assert.equal(saved?.bankTransfer?.balanceDueCents, 30000);
  assert.equal(effectiveLeadStage(null, [saved!]), 'acconto_versato');
  const sal = await recordBankTransferPayment({ customerId: 'x', orderId: o.id, kind: 'saldo', amountCents: 30000 });
  assert.equal(sal.ok, true);
  saved = await getOrderById(o.id);
  assert.equal(saved?.bankTransfer?.balanceDueCents, 0);
  assert.equal(saved?.bankTransfer?.history?.length, 2);
  assert.notEqual(effectiveLeadStage(null, [saved!]), 'acconto_versato');
  const bad = await recordBankTransferPayment({ customerId: 'x', orderId: o.id, kind: 'saldo', amountCents: 0 });
  assert.equal(bad.ok, false);
});

test('il pagato visto dal bot porta il lead a "pagato", senza tornare indietro', async () => {
  clearMemoryStoreForTests();
  await applyConciergeLeads([
    { whatsapp: '+39 340 555 0001', name: 'Luca', stripeLinks: [{ id: 'plink_1', createdAt: '2026-12-05T10:00:00Z' }] },
  ]);
  await applyConciergeLeads([
    {
      whatsapp: '+39 340 555 0001',
      stripeLinks: [{ id: 'plink_1', createdAt: '2026-12-05T10:00:00Z', paidAt: '2026-12-05T11:00:00Z' }],
    },
  ]);
  const { listCustomerIndex } = await import('../lib/crmCustomer360');
  const idx = await listCustomerIndex();
  const p = idx.find((x) => x.phones.includes('393405550001'));
  assert.equal(p?.leadStage, 'pagato_da_acquistare');
});

test('la scheda legge note e invii da tutti i profili della stessa persona', async () => {
  clearMemoryStoreForTests();
  const a = 'cust_' + 'a'.repeat(16);
  const b = 'cust_' + 'b'.repeat(16);
  await updateCustomerProfile(a, (p) => {
    p.notes.unshift({ id: 'n1', at: '2026-12-01T10:00:00Z', text: 'nota A' });
  });
  await updateCustomerProfile(b, (p) => {
    p.communications.unshift({
      id: 'c1',
      at: '2026-12-02T10:00:00Z',
      channel: 'whatsapp',
      template: 'recovery_step_1_1h',
      to: '39340',
      text: 'x',
      orderId: null,
      documentIds: [],
      outcome: 'queued',
      error: null,
    });
  });
  const merged = await readMergedCustomerProfile(a, [b]);
  assert.equal(merged?.notes.length, 1);
  assert.equal(merged?.communications.length, 1);
});
