// A.2 (6 dic 2026): il recupero carrelli e la coda WhatsApp rispettano il registro dei blocchi.
// Blob in memoria e trasporti finti: nessuna email e nessun WhatsApp reale.
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  classifyEcommerceRecovery,
  createRecoveryOutboxSkipCheck,
  emptyRecoveryStateDoc,
  readAbandonedRecoveryState,
  recordRecoveryEmailOptOut,
  runAbandonedRecoveryCycle,
  targetKeyForOrder,
  writeAbandonedRecoveryState,
} from '../lib/crmAbandonedRecovery';
import { addContactBlock, blockLevel, loadContactBlocks } from '../lib/crmConsent';
import {
  OUTBOX_PREFIX,
  enqueueWhatsappOutboxItem,
  leaseWhatsappOutbox,
  type WhatsappOutboxItem,
} from '../lib/crmWhatsappOutbox';
import {
  clearMemoryStoreForTests,
  listCrmBlobPaths,
  readCrmBlobJson,
  saveOrder,
} from '../lib/single-pass/store';
import type { SinglePassOrder } from '../lib/single-pass/types';

delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.SMTP_USER;
delete process.env.SMTP_PASS;
delete process.env.RESEND_API_KEY;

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
    items: [
      {
        skuId: 'justme-nye-dinner', venueId: 'justme', venueName: 'Just Me Milano', eventSlug: 'capodanno-justme-milano-torre-branca',
        category: 'club-entry', title: 'Gran Cenone', arrivalTime: '20:30', guestsPerUnit: 1, totalGuests: 2,
        unitBaseCents: 25000, unitFeeCents: 5000, unitTotalCents: 30000, feeRate: 0.2, quantity: 2,
        lineBaseCents: 50000, lineFeeCents: 10000, lineTotalCents: 60000, eventDate: '2026-12-31',
      },
    ],
    totalHeadcount: 2, subtotalBaseCents: 50000, feeRate: 0.2, feeCents: 10000, totalCents: 60000,
    currency: 'eur', presentmentCurrency: 'EUR', presentmentSubtotalMinor: 50000, presentmentFeeMinor: 10000,
    presentmentTotalMinor: 60000, fxRate: 1, fxTimestamp: '2026-12-01T10:00:00.000Z',
    stripeSessionId: null, stripePaymentIntentId: null, stripeCheckoutUrl: null, whatsappGroupInviteUrl: null,
    confirmationEmailSentAt: null, emailDeliveryError: null, salesSource: 'website_checkout',
    whatsappGroupStatus: 'scheduled_dec_20',
    ...over,
  } as SinglePassOrder;
}

/** Trasporti finti che contano le chiamate. */
function fakeTransports() {
  const calls = { emails: [] as string[], whatsapp: [] as string[] };
  return {
    calls,
    deps: {
      sendEmail: (async (msg: { to: string }) => {
        calls.emails.push(msg.to);
        return { outcome: 'sent' as const, effectiveTo: msg.to };
      }) as never,
      enqueueWhatsapp: (async (input: { toDigits: string }) => {
        calls.whatsapp.push(input.toDigits);
        return enqueueWhatsappOutboxItem(input as never);
      }) as never,
    },
  };
}

async function outboxCount(): Promise<number> {
  return (await listCrmBlobPaths(OUTBOX_PREFIX, 500)).length;
}

test('cliente bloccato: il giro non manda email e non accoda nulla, il cliente libero sì', async () => {
  clearMemoryStoreForTests();
  await writeAbandonedRecoveryState(emptyRecoveryStateDoc('2026-12-01T10:00:00.000Z'));
  await saveOrder(order('NLM-SP-20261201-BLOC01'));
  await saveOrder(
    order('NLM-SP-20261201-FREE01', {
      customer: { fullName: 'Marco Neri', email: 'marco.neri@gmail.com', whatsapp: '+393405550099', age: 31, spokenLanguages: ['Italiano'] },
    } as Partial<SinglePassOrder>),
  );
  // «Senza solleciti» arrivato dal bot sul solo telefono: vale per tutta la persona, email compresa.
  await addContactBlock({ phone: '393401230000', level: 'noReminders', source: 'bot:senza-solleciti' });
  const t = fakeTransports();
  const res = await runAbandonedRecoveryCycle({ now: new Date('2026-12-02T12:00:00.000Z'), trigger: 'test', deps: t.deps });
  assert.equal(res.ok, true);
  assert.deepEqual(t.calls.emails, ['marco.neri@gmail.com']);
  assert.deepEqual(t.calls.whatsapp, ['393405550099']);
  assert.equal(await outboxCount(), 1);
  const state = await readAbandonedRecoveryState();
  assert.equal(state.records[targetKeyForOrder('NLM-SP-20261201-BLOC01')], undefined, 'nessun passo per il bloccato');
});

test('il blocco su un altro recapito dello stesso gruppo ferma il recupero (causa do_not_contact)', async () => {
  clearMemoryStoreForTests();
  // Stessa persona: un vecchio ordine lega il telefono a una seconda email, bloccata dal link di disiscrizione.
  const older = order('NLM-SP-20261120-OLD001', {
    status: 'expired',
    createdAt: '2026-11-20T10:00:00.000Z',
    customer: { fullName: 'Giulia Verdi', email: 'giulia.lavoro@example.org', whatsapp: '+393401230000', age: 30, spokenLanguages: ['Italiano'] },
  } as Partial<SinglePassOrder>);
  const fresh = order('NLM-SP-20261201-GRP001');
  await recordRecoveryEmailOptOut('Giulia.Lavoro@example.org');
  const blocks = await loadContactBlocks();
  assert.equal(blockLevel(blocks, { email: 'giulia.lavoro@example.org' }), 'noReminders');
  const state = await readAbandonedRecoveryState();
  assert.deepEqual(state.optedOutEmails, {}, 'lo stato del recupero non si scrive più');
  const cls = classifyEcommerceRecovery({
    orders: [older, fresh],
    carts: [],
    contactBlocks: blocks,
    now: new Date('2026-12-02T12:00:00.000Z'),
  });
  const entry = cls.byTargetKey.get(targetKeyForOrder(fresh.id));
  assert.equal(entry?.recoverable, false);
  assert.equal(entry?.unrecoverableReason, 'do_not_contact');
  assert.equal(entry?.nextStepSpec, null);
  assert.equal(cls.allFlowCandidates.length, 0);
});

test('la coda rifiuta un «mai contattare», ricevute comprese; passano solo gli avvisi allo staff', async () => {
  clearMemoryStoreForTests();
  await addContactBlock({ phone: '393407770001', level: 'doNotContact', source: 'operator' });
  const recovery = await enqueueWhatsappOutboxItem({ kind: 'abandoned_recovery', toDigits: '393407770001', device: 'secondo', text: 'x' });
  assert.deepEqual(recovery, { ok: false, error: 'do_not_contact' });
  const manual = await enqueueWhatsappOutboxItem({
    kind: 'customer_message', toDigits: '+39 340 777 0001', device: 'secondo', text: 'x', communicationId: 'com_1', customerId: 'cust_x',
  });
  assert.deepEqual(manual, { ok: false, error: 'do_not_contact' });
  const confirmed = await enqueueWhatsappOutboxItem({
    kind: 'customer_message', toDigits: '393407770001', device: 'secondo', text: 'x', communicationId: 'com_2', allowDoNotContact: true,
  });
  assert.equal(confirmed.ok, true, 'con la conferma esplicita dell\'operatore parte');
  const receipt = await enqueueWhatsappOutboxItem({
    kind: 'customer_message', toDigits: '393407770001', device: 'secondo', text: 'ricevuta', orderId: 'NLM-SP-20261201-RIC001',
  });
  assert.deepEqual(receipt, { ok: false, error: 'do_not_contact' }, 'a un «mai contattare» non parte nemmeno la ricevuta');
  const receiptSoft = await enqueueWhatsappOutboxItem({
    kind: 'customer_message', toDigits: '393407770009', device: 'secondo', text: 'ricevuta', orderId: 'NLM-SP-20261201-RIC009',
  });
  assert.equal(receiptSoft.ok, true, 'chi non è bloccato riceve la ricevuta');
  const alert = await enqueueWhatsappOutboxItem({ kind: 'ops_alert', toDigits: '393407770001', device: 'personale', text: 'avviso' });
  assert.equal(alert.ok, true);

  // «Senza solleciti»: niente recupero, ma il messaggio manuale passa.
  await addContactBlock({ phone: '393407770002', level: 'noReminders', source: 'bot:senza-solleciti' });
  assert.equal((await enqueueWhatsappOutboxItem({ kind: 'abandoned_recovery', toDigits: '393407770002', device: 'secondo', text: 'x' })).ok, false);
  assert.equal(
    (await enqueueWhatsappOutboxItem({ kind: 'customer_message', toDigits: '393407770002', device: 'secondo', text: 'x', communicationId: 'com_3' })).ok,
    true,
  );
});

test('un messaggio accodato prima del blocco non parte, e nemmeno la ricevuta', async () => {
  clearMemoryStoreForTests();
  await writeAbandonedRecoveryState(emptyRecoveryStateDoc());
  const manual = await enqueueWhatsappOutboxItem({
    kind: 'customer_message', toDigits: '393408880001', device: 'secondo', text: 'promo', communicationId: 'com_a', customerId: 'cust_a',
  });
  const reminder = await enqueueWhatsappOutboxItem({
    kind: 'abandoned_recovery', toDigits: '393408880001', device: 'secondo', text: 'sollecito', recoveryTargetKey: 'ord:X', recoveryStepId: 'step_1_1h',
  });
  const receipt = await enqueueWhatsappOutboxItem({
    kind: 'customer_message', toDigits: '393408880001', device: 'secondo', text: 'ricevuta', orderId: 'NLM-SP-20261201-RIC002',
  });
  assert.ok(manual.ok && reminder.ok && receipt.ok);
  await addContactBlock({ phone: '393408880001', level: 'doNotContact', source: 'operator' });
  const finalized: string[] = [];
  const leased = await leaseWhatsappOutbox(10, new Date(), {
    skipCheck: createRecoveryOutboxSkipCheck(),
    onFinalized: async (item) => {
      finalized.push(`${item.kind}:${item.status}:${item.error}`);
    },
  });
  assert.deepEqual(leased.map((i) => i.text), []);
  assert.deepEqual(finalized.sort(), [
    'abandoned_recovery:skipped:skipped_do_not_contact',
    'customer_message:skipped:skipped_do_not_contact',
    'customer_message:skipped:skipped_do_not_contact',
  ]);
});

test('se il controllo lancia errore il messaggio non viene preso in carico e resta in coda', async () => {
  clearMemoryStoreForTests();
  const enq = await enqueueWhatsappOutboxItem({ kind: 'customer_message', toDigits: '393409990001', device: 'secondo', text: 'ciao', communicationId: 'com_e' });
  assert.equal(enq.ok, true);
  if (!enq.ok) return;
  const leased = await leaseWhatsappOutbox(10, new Date(), {
    skipCheck: async () => {
      throw new Error('archivio non raggiungibile');
    },
  });
  assert.equal(leased.length, 0, 'zero prese in carico');
  const still = await readCrmBlobJson<WhatsappOutboxItem>(`${OUTBOX_PREFIX}${enq.item.id}.json`);
  assert.equal(still?.status, 'queued');
  assert.equal(still?.attempts, 0);
  const next = await leaseWhatsappOutbox(10, new Date(), { skipCheck: async () => null });
  assert.equal(next.length, 1, 'al giro dopo, col controllo riuscito, parte');
});
