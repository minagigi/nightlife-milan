import assert from 'node:assert/strict';
import test from 'node:test';

delete process.env.BLOB_READ_WRITE_TOKEN;
process.env.STRIPE_SECRET_KEY = 'sk_test_servizi_terzi';

import { clearMemoryStoreForTests, isExcludedPreNov1Order, listAllOrdersStrict } from '../lib/single-pass/store';
import { buildExternalOrderFromStripe } from '../lib/single-pass/stripeExternalSales';
import { ingestCharge, ingestCheckoutSession, ingestPaymentIntent, syncAllStripeSales } from '../lib/single-pass/stripeExternalSync';

const CREATED = Math.floor(Date.parse('2026-12-23T10:00:00Z') / 1000);
const MARK = { crm: 'escludi' };

type Json = Record<string, unknown>;

function pi(id: string, extra: Json = {}): Json {
  return {
    id, created: CREATED, status: 'succeeded', amount: 30000, amount_received: 30000, currency: 'eur', livemode: true, metadata: {},
    latest_charge: { id: `ch_${id}`, created: CREATED, paid: true, amount: 30000, currency: 'eur', billing_details: { name: 'Ditta Prova', email: 'conti@example.com' } },
    ...extra,
  };
}

function invoice(id: string, line: string, extra: Json = {}): Json {
  return { id, customer_name: 'Ditta Prova', customer_email: 'conti@example.com', currency: 'eur', amount_paid: 30000, metadata: {}, lines: { data: [{ description: line, amount: 30000, quantity: 1 }] }, ...extra };
}

const LINE = '1 × Canone mensile';
const PIS: Record<string, Json> = {
  // Primo pagamento e rinnovo: il segno sta solo sulla fattura (dati dell'abbonamento).
  pi_primo: pi('pi_primo', { invoice: 'in_primo', customer: null }),
  pi_rinnovo: pi('pi_rinnovo', { invoice: 'in_rinnovo', customer: null }),
  // Fattura fatta a mano allo stesso cliente, senza segno.
  pi_mano: pi('pi_mano', { invoice: 'in_mano', customer: 'cus_servizi' }),
  // Fattura non leggibile dalla chiave: resta il cliente.
  pi_vietata: pi('pi_vietata', { invoice: 'in_vietata', customer: 'cus_servizi' }),
  pi_rifiutato: pi('pi_rifiutato', { invoice: 'in_rinnovo', customer: 'cus_servizi', status: 'requires_payment_method', last_payment_error: { code: 'card_declined' } }),
  // Fattura vera di una serata, a un cliente senza segno.
  pi_serata: pi('pi_serata', { invoice: 'in_serata', customer: 'cus_serata', description: 'Payment for Invoice' }),
};
const INVOICES: Record<string, Json> = {
  in_primo: invoice('in_primo', LINE, { subscription_details: { metadata: MARK } }),
  in_rinnovo: invoice('in_rinnovo', LINE, { subscription_details: { metadata: MARK } }),
  in_mano: invoice('in_mano', 'Quota del mese'),
  in_serata: invoice('in_serata', "New Year's Eve 2027 · Gala Dinner", { subscription_details: null }),
};
const SESSIONS: Record<string, Json> = {
  cs_abbonamento: {
    id: 'cs_abbonamento', created: CREATED, status: 'complete', payment_status: 'paid', mode: 'subscription', payment_intent: null,
    amount_total: 130000, currency: 'eur', customer: 'cus_servizi', metadata: MARK, line_items: { data: [{ description: LINE, quantity: 1, amount_total: 130000 }] },
  },
  // Link una tantum allo stesso cliente, dove il segno è stato dimenticato.
  cs_quota: {
    id: 'cs_quota', created: CREATED, status: 'complete', payment_status: 'paid', payment_intent: null,
    amount_total: 45000, currency: 'eur', customer: 'cus_servizi', metadata: {}, line_items: { data: [{ description: 'Quota del mese', quantity: 1, amount_total: 45000 }] },
  },
  cs_tavolo: {
    id: 'cs_tavolo', created: CREATED, status: 'complete', payment_status: 'paid', payment_intent: null,
    amount_total: 36000, currency: 'eur', customer: null, customer_details: { name: 'Cliente Serata', email: 'serata@example.com' },
    metadata: { source: 'whatsapp_concierge', prodotto: 'Tavolo Capodanno', whatsapp: '393330000000' },
    line_items: { data: [{ description: 'Tavolo Capodanno', quantity: 1, amount_total: 36000 }] },
  },
};

const calls: string[] = [];
const outside: string[] = [];

function reply(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status });
}

globalThis.fetch = (async (input: string | URL | Request) => {
  const url = new URL(typeof input === 'string' ? input : input instanceof URL ? input.href : input.url);
  if (url.hostname !== 'api.stripe.com') {
    outside.push(url.hostname);
    return reply({});
  }
  const path = url.pathname.replace('/v1/', '');
  calls.push(`${path}${url.search}`);
  const [kind, id] = path.split('/');
  if (kind === 'payment_intents') return id ? (PIS[id] ? reply(PIS[id]) : reply({}, 404)) : reply({ data: Object.values(PIS), has_more: false });
  if (kind === 'invoices') return INVOICES[id] ? reply(INVOICES[id]) : reply({ error: { code: 'more_permissions_required' } }, 403);
  if (path === 'checkout/sessions') {
    const customer = url.searchParams.get('customer');
    const all = Object.values(SESSIONS);
    // Come Stripe: in abbonamento la sessione non è legata al PaymentIntent.
    if (url.searchParams.has('payment_intent')) return reply({ data: [] });
    return reply({ data: customer ? all.filter((s) => s.customer === customer) : all, has_more: false });
  }
  if (path.startsWith('checkout/sessions/')) return reply(SESSIONS[path.split('/')[2]]);
  return reply({ data: [], has_more: false });
}) as typeof fetch;

const SILENT = { silentBackfill: true };

test('abbonamento di un servizio: primo pagamento, rinnovo e carta rifiutata restano fuori dal CRM', async () => {
  clearMemoryStoreForTests();
  outside.length = 0;
  // Senza silenzio, come arriva dal webhook: non deve partire nemmeno un avviso.
  for (const id of ['pi_primo', 'pi_rinnovo', 'pi_rifiutato']) {
    assert.deepEqual(await ingestPaymentIntent(id), { orderId: null, action: 'skipped', becamePaid: false }, id);
  }
  assert.equal((await ingestCheckoutSession('cs_abbonamento')).action, 'skipped');
  assert.equal((await ingestCharge({ id: 'ch_pi_rinnovo', payment_intent: 'pi_rinnovo', refunded: true })).action, 'skipped');
  assert.equal((await listAllOrdersStrict(100)).length, 0);
  assert.deepEqual(outside, []);
});

test('stesso cliente Stripe senza segno: fattura a mano, fattura non leggibile e link una tantum restano fuori', async () => {
  clearMemoryStoreForTests();
  assert.equal((await ingestPaymentIntent('pi_mano')).action, 'skipped');
  assert.equal((await ingestPaymentIntent('pi_vietata')).action, 'skipped');
  assert.equal((await ingestCheckoutSession('cs_quota')).action, 'skipped');
  assert.equal((await listAllOrdersStrict(100)).length, 0);
});

test('le vendite Nightlife entrano come prima, fatture a mano comprese', async () => {
  clearMemoryStoreForTests();
  assert.equal((await ingestPaymentIntent('pi_serata', SILENT)).action, 'created');
  calls.length = 0;
  assert.equal((await ingestCheckoutSession('cs_tavolo', SILENT)).action, 'created');
  assert.equal(calls.some((c) => c.includes('customer=')), false, 'senza cliente Stripe nessuna lettura in più');
  assert.equal((await listAllOrdersStrict(100)).length, 2);
});

test('la sincronizzazione completa tiene solo le vendite Nightlife', async () => {
  clearMemoryStoreForTests();
  for (let round = 0; round < 2; round += 1) {
    const summary = await syncAllStripeSales(SILENT);
    assert.equal(summary.errors, 0);
    const titles = (await listAllOrdersStrict(100)).map((o) => o.items[0]?.title).sort();
    assert.deepEqual(titles, ["New Year's Eve 2027 · Gala Dinner", 'Tavolo Capodanno']);
  }
});

test('software venduto a terzi riconosciuto dal nome, senza toccare serate dal nome simile', () => {
  const build = (name: string) =>
    buildExternalOrderFromStripe({
      session: { id: 'cs_nome', created: CREATED, payment_status: 'paid', status: 'complete', amount_total: 10000, currency: 'eur', line_items: { data: [{ description: name, quantity: 1, amount_total: 10000 }] } },
    });
  for (const name of ['AI Sales Agent on WhatsApp: setup', '1 × AI Agent (at €300.00 / month)', 'Agente di vendita WhatsApp', 'Chatbot']) {
    assert.equal(build(name), null, name);
  }
  for (const name of ['Dubai Agent Party', 'Cena con agente ai fornelli', 'Tavolo Just Me 4 persone']) {
    const order = build(name);
    assert.ok(order, name);
    assert.equal(isExcludedPreNov1Order(order), false, name);
  }
});
