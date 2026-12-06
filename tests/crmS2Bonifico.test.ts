// A.6 (6 dic 2026): bonifico senza doppioni, con avvisi da confermare. Blob in memoria.
import assert from 'node:assert/strict';
import test from 'node:test';
import { customerIdForOrder, loadCrmWorkspace, recordBankTransferPayment } from '../lib/crmOperations';
import { clearMemoryStoreForTests, clearOrderCacheForTests, getOrderById, saveOrder } from '../lib/single-pass/store';
import type { SinglePassOrder } from '../lib/single-pass/types';

delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.SMTP_USER;
delete process.env.SMTP_PASS;
delete process.env.RESEND_API_KEY;
delete process.env.STRIPE_SECRET_KEY;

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
    customer: { fullName: 'Paolo Bianchi', email: 'paolo.bianchi@gmail.com', whatsapp: '+393402220011', age: 35, spokenLanguages: ['Italiano'] },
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

const NOW = new Date('2026-12-06T12:00:00.000Z');

async function fresh(id: string): Promise<SinglePassOrder> {
  clearMemoryStoreForTests();
  clearOrderCacheForTests();
  return saveOrder(order(id));
}

test('stesso nonce due volte: la seconda registrazione è ignorata e restituisce la prima', async () => {
  const o = await fresh('NLM-SP-20261201-BON001');
  const input = { customerId: customerIdForOrder(o), orderId: o.id, kind: 'acconto' as const, amountCents: 20000, nonce: 'modulo-abc-123', now: NOW };
  const first = await recordBankTransferPayment(input);
  assert.equal(first.ok, true);
  const second = await recordBankTransferPayment(input);
  assert.equal(second.ok, true);
  assert.equal(second.ok && second.duplicate, true);
  const saved = await getOrderById(o.id);
  assert.equal(saved?.bankTransfer?.totalReceivedCents, 20000, 'un solo acconto contato');
  assert.equal(saved?.bankTransfer?.history?.length, 1);
  // Un modulo nuovo (nonce diverso) registra un secondo bonifico vero.
  const third = await recordBankTransferPayment({ ...input, nonce: 'modulo-def-456' });
  assert.equal(third.ok, true);
  assert.equal((await getOrderById(o.id))?.bankTransfer?.totalReceivedCents, 40000);
});

test('ricevuto + importo oltre il totale: avviso «supera_totale», con la conferma si registra', async () => {
  const o = await fresh('NLM-SP-20261201-BON002');
  const base = { customerId: customerIdForOrder(o), orderId: o.id, now: NOW };
  assert.equal((await recordBankTransferPayment({ ...base, kind: 'acconto', amountCents: 40000 })).ok, true);
  const warn = await recordBankTransferPayment({ ...base, kind: 'acconto', amountCents: 30000 });
  assert.equal(warn.ok, false);
  assert.equal(!warn.ok && warn.needsConfirm, 'supera_totale');
  assert.match(!warn.ok ? warn.error : '', /supera il totale/);
  assert.equal((await getOrderById(o.id))?.bankTransfer?.totalReceivedCents, 40000, 'senza conferma nulla cambia');
  const confirmed = await recordBankTransferPayment({ ...base, kind: 'acconto', amountCents: 30000, confirm: true });
  assert.equal(confirmed.ok, true);
  assert.equal((await getOrderById(o.id))?.bankTransfer?.totalReceivedCents, 70000);
});

test('saldo diverso dal residuo: avviso «saldo_diverso_dal_residuo», il saldo esatto passa', async () => {
  const o = await fresh('NLM-SP-20261201-BON003');
  const base = { customerId: customerIdForOrder(o), orderId: o.id, now: NOW };
  assert.equal((await recordBankTransferPayment({ ...base, kind: 'acconto', amountCents: 30000 })).ok, true);
  const warn = await recordBankTransferPayment({ ...base, kind: 'saldo', amountCents: 25000 });
  assert.equal(warn.ok, false);
  assert.equal(!warn.ok && warn.needsConfirm, 'saldo_diverso_dal_residuo');
  assert.equal((await getOrderById(o.id))?.bankTransfer?.balanceDueCents, 30000);
  const exact = await recordBankTransferPayment({ ...base, kind: 'saldo', amountCents: 30000 });
  assert.equal(exact.ok, true, 'il saldo pari al residuo non chiede conferme');
  assert.equal((await getOrderById(o.id))?.bankTransfer?.balanceDueCents, 0);
});

test('data futura: avviso «data_futura», con la conferma si registra', async () => {
  const o = await fresh('NLM-SP-20261201-BON004');
  const base = { customerId: customerIdForOrder(o), orderId: o.id, kind: 'acconto' as const, amountCents: 10000, now: NOW };
  const warn = await recordBankTransferPayment({ ...base, receivedAt: '2026-12-09' });
  assert.equal(warn.ok, false);
  assert.equal(!warn.ok && warn.needsConfirm, 'data_futura');
  assert.equal((await getOrderById(o.id))?.status, 'awaiting_payment');
  assert.equal((await recordBankTransferPayment({ ...base, receivedAt: '2026-12-06' })).ok, true, 'oggi non è futuro');
  assert.equal((await recordBankTransferPayment({ ...base, receivedAt: '2026-12-09', confirm: true })).ok, true);
});

test('un avviso non consuma il nonce: dopo la conferma lo stesso modulo si registra una volta sola', async () => {
  const o = await fresh('NLM-SP-20261201-BON005');
  const base = { customerId: customerIdForOrder(o), orderId: o.id, kind: 'saldo' as const, amountCents: 50000, nonce: 'modulo-xyz', now: NOW };
  const warn = await recordBankTransferPayment(base);
  assert.equal(!warn.ok && warn.needsConfirm, 'saldo_diverso_dal_residuo');
  const ok = await recordBankTransferPayment({ ...base, confirm: true });
  assert.equal(ok.ok && !ok.duplicate, true);
  const again = await recordBankTransferPayment({ ...base, confirm: true });
  assert.equal(again.ok && again.duplicate, true);
  assert.equal((await getOrderById(o.id))?.bankTransfer?.history?.length, 1);
});

test('con il solo acconto il totale speso conta il ricevuto, non il totale dell\'ordine', async () => {
  const o = await fresh('NLM-SP-20261201-BON006');
  assert.equal((await recordBankTransferPayment({ customerId: customerIdForOrder(o), orderId: o.id, kind: 'acconto', amountCents: 25000, now: NOW })).ok, true);
  clearOrderCacheForTests();
  let customer = (await loadCrmWorkspace()).customers.find((c) => c.orders.some((x) => x.id === o.id));
  assert.equal(customer?.totalSpentCents, 25000);
  assert.equal((await recordBankTransferPayment({ customerId: customerIdForOrder(o), orderId: o.id, kind: 'saldo', amountCents: 35000, now: NOW })).ok, true);
  clearOrderCacheForTests();
  customer = (await loadCrmWorkspace()).customers.find((c) => c.orders.some((x) => x.id === o.id));
  assert.equal(customer?.totalSpentCents, 60000);
});
