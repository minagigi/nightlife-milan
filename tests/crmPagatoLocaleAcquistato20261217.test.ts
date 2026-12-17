// 17 dic 2026, Luigi: «se io ho schiacciato pagato al locale, il biglietto deve essere confermato
// come acquistato». Pagato al locale (1 clic o pagamenti parziali che saldano) → biglietto acquistato
// → conferma automatica dell'11 dic. Stati già avanzati o chiusi non si toccano.
import assert from 'node:assert/strict';
import test from 'node:test';
import { readCustomerProfile, effectiveLeadStage } from '../lib/crmCustomer360';
import { storeOrderDocument } from '../lib/crmDocuments';
import { customerIdForOrder } from '../lib/crmIdentity';
import {
  addOrderVenuePartialPayment,
  promoteToPurchasedAfterVenuePaid,
  setOrderVenuePayoutStatus,
  updateOrderFulfillment,
} from '../lib/crmOperations';
import { clearMemoryStoreForTests, getOrderById, saveOrder } from '../lib/single-pass/store';
import {
  buildExternalOrderFromStripe,
  type StripeCheckoutSessionLike,
} from '../lib/single-pass/stripeExternalSales';

process.env.CRM_SESSION_SECRET = 'test-crm-session-secret-with-more-than-32-chars';
delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.SMTP_USER;
delete process.env.SMTP_PASS;
delete process.env.EMAIL_TEST_OVERRIDE;

const nowSec = Math.floor(Date.now() / 1000);
const futureDate = new Date(Date.now() + 15 * 86_400_000).toISOString().slice(0, 10);

/** Cena di Capodanno pagata per intero, cliente brasiliano: il caso Yorki Estefan al The Dome. */
function cenaCapodannoSession(overrides: Partial<StripeCheckoutSessionLike> = {}): StripeCheckoutSessionLike {
  return {
    id: 'cs_live_dome_capodanno_001',
    created: nowSec - 600,
    expires_at: nowSec + 80_000,
    status: 'complete',
    payment_status: 'paid',
    amount_total: 72_000,
    currency: 'eur',
    livemode: true,
    locale: 'it',
    url: null,
    customer_details: {
      email: 'cliente.brasile@example.com',
      name: 'Yorki Estefan',
      phone: '+55 11 99376 4171',
      address: { country: 'BR' },
    },
    metadata: {
      whatsapp: '5511993764171',
      cliente: 'Yorki Estefan',
      prodotto: 'Cena Capodanno The Dome Milano',
      source: 'whatsapp_concierge',
      locale: 'The Dome Milano',
      evento: 'Capodanno The Dome Milano',
      data_evento: futureDate,
      persone: '2',
      lingua: 'portoghese',
      capodanno: 'true',
    },
    payment_intent: {
      id: 'pi_dome_capodanno_001',
      created: nowSec - 550,
      status: 'succeeded',
      amount: 72_000,
      currency: 'eur',
      metadata: { whatsapp: '5511993764171' },
      latest_charge: {
        id: 'ch_dome_capodanno_001',
        created: nowSec - 550,
        amount: 72_000,
        amount_refunded: 0,
        refunded: false,
        receipt_url: 'https://pay.stripe.com/receipts/dome_001',
        payment_method_details: { type: 'card', card: { brand: 'visa', last4: '4242', country: 'BR' } },
      },
    },
    line_items: {
      data: [
        {
          description: 'Consumo minimo - Cena The Dome Milano',
          quantity: 2,
          amount_total: 60_000,
          price: { product: { name: 'Consumo minimo - Cena The Dome Milano' } },
        },
        {
          description: 'Servizio di Conciergerie & Transazione (20%)',
          quantity: 1,
          amount_total: 12_000,
          price: { product: { name: 'Servizio di Conciergerie & Transazione (20%)' } },
        },
      ],
    },
    ...overrides,
  };
}

async function allegaDocumento(orderId: string, filename = 'Conferma The Dome Milano.pdf'): Promise<string> {
  const order = (await getOrderById(orderId))!;
  const stored = await storeOrderDocument({
    customerId: customerIdForOrder(order),
    orderId: order.id,
    filename,
    bytes: Buffer.from('%PDF-1.7\n1 0 obj\n<<>>\nendobj\n'),
  });
  if (!stored.ok) throw new Error(stored.error);
  await saveOrder({ ...order, documents: [stored.meta] });
  return stored.meta.id;
}

/** Cattura le chiamate a Resend: così l'email risulta davvero inviata, come in produzione. */
function spiaEmail(): { email: Array<{ to: string[]; subject: string; text: string }>; ripristina: () => void } {
  const origFetch = globalThis.fetch;
  process.env.RESEND_API_KEY = 're_test_mock_key_for_unit_test';
  const email: Array<{ to: string[]; subject: string; text: string }> = [];
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    if (url.startsWith('https://api.resend.com/emails')) {
      const body = JSON.parse(String(init?.body || '{}'));
      email.push({ to: Array.isArray(body.to) ? body.to : [body.to], subject: body.subject, text: body.text || '' });
      return new Response(JSON.stringify({ id: `re_${email.length}` }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }
    throw new Error(`Chiamata di rete non prevista nel test: ${url}`);
  }) as typeof fetch;
  return {
    email,
    ripristina: () => {
      globalThis.fetch = origFetch;
      delete process.env.RESEND_API_KEY;
    },
  };
}


async function nuovoOrdine(id: string): Promise<string> {
  const order = buildExternalOrderFromStripe({
    session: cenaCapodannoSession({ id, payment_intent: { ...(cenaCapodannoSession().payment_intent as object), id: `pi_${id}` } as never }),
  })!;
  await saveOrder({ ...order, fulfillment: { status: 'da_acquistare', updatedAt: new Date().toISOString() } });
  return order.id;
}

test('pagato al locale con documenti: biglietto acquistato, conferma inviata, confermato ed evaso', async () => {
  clearMemoryStoreForTests();
  const id = await nuovoOrdine('cs_live_locale_pagato_001');
  await allegaDocumento(id);
  const spia = spiaEmail();
  try {
    const order = (await getOrderById(id))!;
    const cid = customerIdForOrder(order);
    const saved = await setOrderVenuePayoutStatus(cid, id, { venuePayoutStatus: 'paid' });
    assert.equal(saved?.fulfillment?.venuePayoutStatus, 'paid');
    assert.equal(saved?.fulfillment?.status, 'inviato_cliente');
    assert.ok(saved?.fulfillment?.purchasedAt, 'data di acquisto segnata');
    assert.ok(saved?.fulfillment?.autoDispatchAt, 'conferma automatica partita');
    assert.equal(spia.email.length, 1, 'una sola email al cliente');
    const profilo = await readCustomerProfile(cid);
    assert.equal(effectiveLeadStage(profilo!, [(await getOrderById(id))!]), 'confermato_evaso');

    // Secondo clic: nessun secondo invio.
    await setOrderVenuePayoutStatus(cid, id, { venuePayoutStatus: 'paid' });
    assert.equal(spia.email.length, 1);
  } finally {
    spia.ripristina();
  }
});

test('pagato al locale senza documenti: acquistato, conferma ferma col motivo in rosso', async () => {
  clearMemoryStoreForTests();
  const id = await nuovoOrdine('cs_live_locale_pagato_002');
  const cid = customerIdForOrder((await getOrderById(id))!);
  const saved = await setOrderVenuePayoutStatus(cid, id, { venuePayoutStatus: 'paid' });
  assert.equal(saved?.fulfillment?.status, 'acquistato_da_inviare');
  assert.ok(saved?.fulfillment?.autoDispatchError, 'motivo del fermo visibile');
  assert.ok(!saved?.fulfillment?.autoDispatchAt);
});

test('da pagare al locale non tocca il biglietto; stati già avanzati restano', async () => {
  clearMemoryStoreForTests();
  const id = await nuovoOrdine('cs_live_locale_pagato_003');
  const cid = customerIdForOrder((await getOrderById(id))!);
  const daPagare = await setOrderVenuePayoutStatus(cid, id, { venuePayoutStatus: 'to_pay' });
  assert.equal(daPagare?.fulfillment?.status, 'da_acquistare');

  await updateOrderFulfillment(cid, id, { status: 'non_richiesto', venuePayoutStatus: 'to_pay' });
  const nonRichiesto = await setOrderVenuePayoutStatus(cid, id, { venuePayoutStatus: 'paid' });
  assert.equal(nonRichiesto?.fulfillment?.status, 'non_richiesto');
  assert.equal(await promoteToPurchasedAfterVenuePaid(cid, id), null);
});

test('pagamenti parziali che saldano il locale: biglietto acquistato', async () => {
  clearMemoryStoreForTests();
  const id = await nuovoOrdine('cs_live_locale_pagato_004');
  const order = (await getOrderById(id))!;
  const cid = customerIdForOrder(order);
  await setOrderVenuePayoutStatus(cid, id, { venuePayoutStatus: 'to_pay', supplierCost: '600' });
  const primo = await addOrderVenuePartialPayment(cid, id, { amount: '200' });
  assert.ok(primo.ok);
  if (primo.ok) assert.equal(primo.order.fulfillment?.status, 'da_acquistare', 'acconto: ancora da acquistare');
  const saldo = await addOrderVenuePartialPayment(cid, id, { amount: '400' });
  assert.ok(saldo.ok);
  if (saldo.ok) assert.equal(saldo.order.fulfillment?.status, 'acquistato_da_inviare');
});
