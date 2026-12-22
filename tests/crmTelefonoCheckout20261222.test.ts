import assert from 'node:assert/strict';
import test from 'node:test';

delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.STRIPE_SECRET_KEY;

import { classifyEcommerceRecovery } from '../lib/crmAbandonedRecovery';
import { groupCustomerIdentities } from '../lib/crmCustomer360';
import {
  buildExternalOrderFromStripe,
  mergeExternalOrder,
  resolveExternalOrderPhone,
  type StripeCheckoutSessionLike,
} from '../lib/single-pass/stripeExternalSales';
import { toOrderSummary } from '../lib/single-pass/store';

const CHAT = '393331112222';
const AMICA = '+39 340 999 8877';
const nowSec = Math.floor(Date.now() / 1000);

function order(id: string, o: { paid: boolean; telefono?: string; email?: string; name?: string }) {
  const built = buildExternalOrderFromStripe({
    session: {
      id: `cs_live_${id}`,
      created: nowSec - 7200,
      expires_at: nowSec + 80_000,
      status: o.paid ? 'complete' : 'open',
      payment_status: o.paid ? 'paid' : 'unpaid',
      amount_total: 36_000,
      currency: 'eur',
      livemode: true,
      locale: 'it',
      url: null,
      customer_details: o.email ? { email: o.email, name: o.name || 'Cliente Uno' } : null,
      metadata: { whatsapp: CHAT, source: 'whatsapp_concierge', prodotto: 'Cena', ...(o.telefono ? { telefono: o.telefono } : {}) },
    } as unknown as StripeCheckoutSessionLike,
  });
  assert.ok(built);
  return built;
}

const identity = (o: ReturnType<typeof order>) => ({
  id: o.id,
  email: o.customer.email,
  whatsapp: o.customer.whatsapp,
  createdAt: o.createdAt,
});

test('vale il telefono del checkout solo se è di un altro numero, con prefisso e a pagamento fatto', () => {
  const phone = (telefono: string, paid = true) => resolveExternalOrderPhone({ whatsapp: CHAT, telefono }, paid);
  assert.equal(phone(AMICA), '+393409998877');
  assert.equal(phone('0039 340 9998877'), '+393409998877');
  assert.equal(phone(AMICA, false), `+${CHAT}`, 'link non pagato: resta la chat');
  assert.equal(phone('+39 333 111 2222'), `+${CHAT}`);
  assert.equal(phone('340 9998877'), `+${CHAT}`, 'senza prefisso non è affidabile');
  assert.equal(phone('+39'), `+${CHAT}`);
  assert.equal(phone(''), `+${CHAT}`);
  assert.equal(resolveExternalOrderPhone({ whatsapp: '19186956700', telefono: '9186956700' }, true), '+19186956700');
  assert.equal(resolveExternalOrderPhone({ telefono: AMICA }, true, ' +39 02 1234567 '), '+39 02 1234567');
});

test('due amici che pagano dalla stessa chat hanno due schede', () => {
  const a = order('titolare', { paid: true, email: 'titolare.chat@gmail.com' });
  const b = order('amica', { paid: true, email: 'amica.chat@gmail.com', telefono: AMICA });
  assert.equal(b.customer.whatsapp, '+393409998877');
  assert.equal(groupCustomerIdentities([identity(a), identity(b)], [], []).length, 2);
});

test('un ordine già salvato col numero della chat si corregge, uno corretto a mano no', () => {
  const fresh = order('amica', { paid: true, email: 'amica.chat@gmail.com', telefono: AMICA });
  const saved = { ...fresh, customer: { ...fresh.customer, whatsapp: `+${CHAT}` } };
  assert.equal(mergeExternalOrder(saved, fresh).customer.whatsapp, '+393409998877');
  const edited = { ...saved, customerEditedAt: '2026-12-22T10:00:00.000Z' };
  assert.equal(mergeExternalOrder(edited, fresh).customer.whatsapp, `+${CHAT}`);
});

test('la chat resta «già pagata»: niente solleciti né alla chat né all’amica', () => {
  const paid = order('amica', { paid: true, email: 'amica.chat@gmail.com', telefono: AMICA });
  const senzaDati = order('aperto1', { paid: false });
  const conTelefono = order('aperto2', { paid: false, telefono: AMICA });
  const altroTelefono = order('aperto3', { paid: false, telefono: '+39 347 000 1122' });
  const res = classifyEcommerceRecovery({ orders: [paid, senzaDati, conTelefono, altroTelefono], carts: [] });
  assert.equal(res.metrics.recoverableCount, 0);
  assert.equal(res.unrecoverableCountsByReason.already_converted.count, 3);
  // Il titolare ha un profilo con email e chat: un suo carrello con la sola email resta fermo come prima.
  const cart = {
    cartSessionId: 'cart-titolare', stage: 'checkout_form', items: paid.items, totalCents: 36000, subtotalBaseCents: 30000, feeCents: 6000,
    createdAt: paid.createdAt, updatedAt: paid.createdAt, locale: 'it',
    customer: { fullName: 'Titolare Chat', email: 'titolare.chat@gmail.com', whatsapp: '' },
  };
  const conProfilo = classifyEcommerceRecovery({
    orders: [paid],
    carts: [cart as never],
    profiles: [{ id: 'cust_0123456789abcdef', emails: ['titolare.chat@gmail.com'], phones: [CHAT], createdAt: paid.createdAt } as never],
  });
  assert.equal(conProfilo.unrecoverableCountsByReason.already_converted.count, 1);
});

test('l’indice tiene la chat solo quando è diversa dal numero del cliente', () => {
  assert.equal(toOrderSummary(order('amica', { paid: true, telefono: AMICA })).chatWhatsapp, `+${CHAT}`);
  assert.equal('chatWhatsapp' in toOrderSummary(order('titolare', { paid: true })), false);
});
