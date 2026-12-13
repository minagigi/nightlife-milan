import assert from 'node:assert/strict';
import test from 'node:test';
import { classifyEcommerceRecovery, readAbandonedRecoveryState } from '../lib/crmAbandonedRecovery';
import {
  buildCustomerTimeline,
  effectiveLeadStage,
  readCustomerProfile,
} from '../lib/crmCustomer360';
import {
  effectiveFulfillmentStatus,
  fulfillmentBadgeForOrder,
  isReservationOnlyOrder,
  netMarginCents,
} from '../lib/crmFulfillment';
import { customerIdForOrder } from '../lib/crmIdentity';
import { TEMPLATE_LANGS, renderTemplate } from '../lib/crmMessageTemplates';
import {
  confirmReservationDoneOrder,
  rejectReservationAndRefundOrder,
  setOrderWorkMode,
} from '../lib/crmOperations';
import { leaseWhatsappOutbox } from '../lib/crmWhatsappOutbox';
import { clearMemoryStoreForTests, getOrderById, saveOrder } from '../lib/single-pass/store';
import {
  buildExternalOrderFromStripe,
  type StripeCheckoutSessionLike,
} from '../lib/single-pass/stripeExternalSales';
import { ingestCheckoutSession } from '../lib/single-pass/stripeExternalSync';

process.env.CRM_SESSION_SECRET = 'test-crm-session-secret-with-more-than-32-chars';
delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.SMTP_USER;
delete process.env.SMTP_PASS;
delete process.env.EMAIL_TEST_OVERRIDE;

const nowSec = Math.floor(Date.now() / 1000);
const futureDate = new Date(Date.now() + 7 * 86_400_000).toISOString().slice(0, 10);

function makeStripeSession(overrides: Partial<StripeCheckoutSessionLike> = {}): StripeCheckoutSessionLike {
  return {
    id: 'cs_live_res_only_001',
    created: nowSec - 300,
    expires_at: nowSec + 80_000,
    status: 'complete',
    payment_status: 'paid',
    amount_total: 3_000,
    currency: 'eur',
    livemode: true,
    locale: 'it',
    url: null,
    customer_details: {
      email: 'giulia.bianchi@gmail.com',
      name: 'Giulia Bianchi',
      phone: '+39 340 123 4567',
      address: { country: 'IT' },
    },
    metadata: {
      whatsapp: '393401234567',
      cliente: 'Giulia Bianchi',
      prodotto: 'Prenotazione Aperitivo Terrazza Duomo 21',
      source: 'whatsapp_concierge',
      locale: 'Terrazza Duomo 21',
      evento: 'Aperitivo Vista Duomo',
      data_evento: futureDate,
      persone: '4',
      lingua: 'it',
      prenotazione_fissa: 'true',
      solo_prenotazione: 'true',
    },
    payment_intent: {
      id: 'pi_res_only_001',
      created: nowSec - 250,
      status: 'succeeded',
      amount: 3_000,
      currency: 'eur',
      metadata: { whatsapp: '393401234567' },
      latest_charge: {
        id: 'ch_res_only_001',
        created: nowSec - 250,
        amount: 3_000,
        amount_refunded: 0,
        refunded: false,
        receipt_url: 'https://pay.stripe.com/receipts/res_only_001',
        payment_method_details: {
          type: 'card',
          card: { brand: 'mastercard', last4: '8888', country: 'IT' },
        },
      },
    },
    line_items: {
      data: [
        {
          description: 'Booking fee Terrazza Duomo 21',
          quantity: 1,
          amount_total: 3_000,
          price: { product: { name: 'Booking fee Terrazza Duomo 21' } },
        },
      ],
    },
    ...overrides,
  };
}

test('isReservationOnlyOrder accurately distinguishes reservation-only fees from tickets, full dinners and tables', async () => {
  // 1. Terrazza Duomo 21 aperitivo 30 EUR (fee-only line item: no double counting!)
  const terrazza = buildExternalOrderFromStripe({ session: makeStripeSession() });
  assert.ok(terrazza);
  assert.equal(terrazza.totalCents, 3_000);
  assert.equal(terrazza.subtotalBaseCents + terrazza.feeCents, 3_000);
  assert.equal(isReservationOnlyOrder(terrazza), true);
  assert.equal(
    fulfillmentBadgeForOrder(terrazza, 'da_acquistare')?.label,
    'Prenotazione da fare al locale',
  );

  // 2. Dinner booking fee 50 EUR without solo_prenotazione metadata
  const dinner50 = buildExternalOrderFromStripe({
    session: makeStripeSession({
      id: 'cs_live_dinner_50',
      amount_total: 5_000,
      metadata: {
        whatsapp: '393401234567',
        source: 'whatsapp_concierge',
        locale: '55 Milano',
        evento: 'Prenotazione Cena',
        data_evento: futureDate,
        prenotazione_fissa: 'true',
      },
      line_items: {
        data: [
          {
            description: 'Prenotazione Cena 55 Milano',
            quantity: 1,
            amount_total: 5_000,
            price: { product: { name: 'Prenotazione Cena 55 Milano' } },
          },
        ],
      },
    }),
  });
  assert.ok(dinner50);
  assert.equal(isReservationOnlyOrder(dinner50), true);

  // 3. Philipp's dinner reservation 30 EUR x 4 pax (120 EUR total)
  const philippsDinner = buildExternalOrderFromStripe({
    session: makeStripeSession({
      id: 'cs_live_philipps_dinner',
      amount_total: 12_000,
      metadata: {
        whatsapp: '393401234567',
        source: 'whatsapp_concierge',
        locale: "Philipp's Club",
        evento: "Prenotazione Cena Philipp's",
        data_evento: futureDate,
        prenotazione_fissa: 'true',
      },
      line_items: {
        data: [
          {
            description: "Prenotazione Cena Philipp's",
            quantity: 4,
            amount_total: 12_000,
            price: { product: { name: "Prenotazione Cena Philipp's" } },
          },
        ],
      },
    }),
  });
  assert.ok(philippsDinner);
  assert.equal(isReservationOnlyOrder(philippsDinner), true);

  // 4. Voya normal night: Booking fee (10%) + Concierge fee (10%)
  const voyaFees = buildExternalOrderFromStripe({
    session: makeStripeSession({
      id: 'cs_live_voya_fees',
      amount_total: 6_400,
      metadata: {
        whatsapp: '393401234567',
        source: 'whatsapp_concierge',
        locale: 'Voya Club Milano',
        evento: 'Serata Sabato',
        data_evento: futureDate,
      },
      line_items: {
        data: [
          {
            description: 'Booking fee (10%)',
            quantity: 1,
            amount_total: 3_200,
            price: { product: { name: 'Booking fee (10%)' } },
          },
          {
            description: 'Concierge fee (10%)',
            quantity: 1,
            amount_total: 3_200,
            price: { product: { name: 'Concierge fee (10%)' } },
          },
        ],
      },
    }),
  });
  assert.ok(voyaFees);
  assert.equal(isReservationOnlyOrder(voyaFees), true);

  // 5. NEGATIVE: Philipp's Bronze Table (320 EUR spending budget + 64 EUR fee = 384 EUR)
  const philippsTable = buildExternalOrderFromStripe({
    session: makeStripeSession({
      id: 'cs_live_philipps_bronze',
      amount_total: 38_400,
      metadata: {
        whatsapp: '393401234567',
        source: 'whatsapp_concierge',
        locale: "Philipp's Club",
        evento: 'Tavolo Bronze spending budget',
        data_evento: futureDate,
        prenotazione_fissa: 'true',
      },
      line_items: {
        data: [
          {
            description: 'Tavolo Bronze spending budget',
            quantity: 1,
            amount_total: 32_000,
            price: { product: { name: 'Tavolo Bronze spending budget' } },
          },
          {
            description: 'Servizio di Conciergerie & Transaction Fees (20%)',
            quantity: 1,
            amount_total: 6_400,
            price: { product: { name: 'Servizio di Conciergerie & Transaction Fees (20%)' } },
          },
        ],
      },
    }),
  });
  assert.ok(philippsTable);
  assert.equal(isReservationOnlyOrder(philippsTable), false);

  // 6. NEGATIVE: Capodanno VIP Table or Tickets
  const capodannoOrder = buildExternalOrderFromStripe({
    session: makeStripeSession({
      id: 'cs_live_capodanno_001',
      amount_total: 72_000,
      metadata: {
        whatsapp: '393401234567',
        source: 'whatsapp_concierge',
        locale: 'Just Me Milano',
        evento: 'Capodanno 2027',
        data_evento: '2026-12-31',
        capodanno: 'true',
      },
      line_items: {
        data: [
          {
            description: 'Biglietti Capodanno Just Me',
            quantity: 4,
            amount_total: 60_000,
            price: { product: { name: 'Biglietti Capodanno Just Me' } },
          },
          {
            description: 'Servizio di Conciergerie & Transaction Fees (20%)',
            quantity: 1,
            amount_total: 12_000,
            price: { product: { name: 'Servizio di Conciergerie & Transaction Fees (20%)' } },
          },
        ],
      },
    }),
  });
  assert.ok(capodannoOrder);
  assert.equal(isReservationOnlyOrder(capodannoOrder), false);

  // 7. Manual operator toggle overrides heuristic in both directions
  clearMemoryStoreForTests();
  await saveOrder(philippsTable);
  const custId = customerIdForOrder(philippsTable);
  const toggledToRes = await setOrderWorkMode(custId, philippsTable.id, 'solo_prenotazione');
  assert.ok(toggledToRes);
  assert.equal(isReservationOnlyOrder(toggledToRes), true);
  const toggledBack = await setOrderWorkMode(custId, philippsTable.id, 'acquisto_completo');
  assert.ok(toggledBack);
  assert.equal(isReservationOnlyOrder(toggledBack), false);
});

// Dall'11 dic 2026 la conferma al cliente parte da sé, ma solo se c'è un documento da mandare:
// su un ordine senza documenti la conferma resta ferma e nulla esce verso l'esterno.
test('confirmReservationDoneOrder su ordine senza documenti: lavoro fatto e zero notifiche (guardia sugli effetti)', async () => {
  clearMemoryStoreForTests();
  const order = buildExternalOrderFromStripe({ session: makeStripeSession({ id: 'cs_live_confirm_silent' }) })!;
  await saveOrder(order);
  const custId = customerIdForOrder(order);

  // Explosive guard: if any HTTP fetch (Resend, Stripe, webhook) is called, fail immediately
  const origFetch = globalThis.fetch;
  process.env.RESEND_API_KEY = 're_explosive_if_called';
  let fetchCalls = 0;
  globalThis.fetch = (async (url: string | URL | Request) => {
    fetchCalls += 1;
    throw new Error(`FORBIDDEN NETWORK CALL during positive confirmation: ${String(url)}`);
  }) as typeof fetch;

  try {
    const res = await confirmReservationDoneOrder(custId, order.id, {
      operatorNotes: 'Confermata prenotazione a nome Giulia Bianchi (4 pax)',
    });
    assert.equal(res.ok, true);
    assert.equal(fetchCalls, 0, 'senza documenti non esce nessuna email né chiamata esterna');

    const stored = await getOrderById(order.id);
    assert.ok(stored);
    assert.equal(stored.status, 'paid');
    assert.equal(stored.fulfillment?.status, 'prenotazione_confermata');
    assert.equal(stored.fulfillment?.workMode, 'solo_prenotazione');
    assert.ok(stored.fulfillment?.confirmedDoneAt);
    assert.equal(stored.fulfillment?.supplierCostCents, 0);
    assert.equal(netMarginCents(stored), 3_000);
    assert.equal(effectiveFulfillmentStatus(stored), 'prenotazione_confermata');

    const profile = await readCustomerProfile(custId);
    assert.ok(profile);
    assert.equal(profile.communications.length, 0, 'zero customer communications recorded');
    assert.equal(
      stored.fulfillment?.autoDispatchAt ?? null,
      null,
      'la conferma automatica non risulta inviata',
    );
    assert.equal(effectiveLeadStage(profile, [stored]), 'confermato_evaso');

    const waQueued = await leaseWhatsappOutbox(10);
    assert.equal(waQueued.length, 0, 'zero WhatsApp messages enqueued');

    const timeline = buildCustomerTimeline(
      {
        id: custId,
        aliasIds: [custId],
        fullName: stored.customer.fullName,
        emails: [stored.customer.email],
        phones: ['393401234567'],
        country: 'IT',
        language: 'it',
        profile: null,
        orders: [stored],
        carts: [],
        paidOrders: [stored],
        totalSpentCents: 3_000,
        lastContactAt: stored.paidAt || null,
        leadStage: 'confermato_evaso',
        nextEventDate: futureDate,
      },
      profile,
    );
    assert.equal(
      timeline.some((t) => t.kind === 'prenotazione' && t.text.includes('Prenotazione confermata al locale')),
      true,
    );
  } finally {
    globalThis.fetch = origFetch;
    delete process.env.RESEND_API_KEY;
  }
});

test('rejectReservationAndRefundOrder refunds 100% on Stripe, sends native-language email, is idempotent, and excludes order from abandoned recovery', async () => {
  clearMemoryStoreForTests();
  // French guest (+33 phone) even though checkout session had locale='it'
  const session = makeStripeSession({
    id: 'cs_live_reject_fr_001',
    locale: 'it',
    customer_details: {
      email: 'claire.dupont@example.fr',
      name: 'Claire Dupont',
      phone: '+33 6 12 34 56 78',
      address: { country: 'FR' },
    },
    metadata: {
      whatsapp: '33612345678',
      cliente: 'Claire Dupont',
      prodotto: 'Booking fee 55 Milano',
      source: 'whatsapp_concierge',
      locale: '55 Milano',
      evento: 'Aperitivo Arco della Pace',
      data_evento: futureDate,
      persone: '2',
      solo_prenotazione: 'true',
    },
    payment_intent: {
      id: 'pi_reject_fr_001',
      created: nowSec - 200,
      status: 'succeeded',
      amount: 3_000,
      currency: 'eur',
      latest_charge: {
        id: 'ch_reject_fr_001',
        created: nowSec - 200,
        amount: 3_000,
        amount_refunded: 0,
        refunded: false,
      },
    },
  });
  const order = buildExternalOrderFromStripe({ session })!;
  await saveOrder(order);
  const custId = customerIdForOrder(order);

  const origFetch = globalThis.fetch;
  process.env.STRIPE_SECRET_KEY = 'sk_test_mock_key_for_unit_test';
  process.env.RESEND_API_KEY = 're_test_mock_key_for_unit_test';

  const stripePostCalls: Array<{ url: string; body: string; idempotencyKey: string | null }> = [];
  const resendCalls: Array<{ to: string[]; subject: string; text: string; reply_to?: string }> = [];

  let mockCheckoutSessionPayload: StripeCheckoutSessionLike | null = null;

  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    if (url.startsWith('https://api.stripe.com/v1/checkout/sessions/cs_live_reject_fr_001') && mockCheckoutSessionPayload) {
      return new Response(JSON.stringify(mockCheckoutSessionPayload), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }
    if (url.startsWith('https://api.stripe.com/v1/payment_intents/pi_reject_fr_001')) {
      return new Response(
        JSON.stringify({
          id: 'pi_reject_fr_001',
          amount: 3_000,
          amount_received: 3_000,
          currency: 'eur',
          latest_charge: {
            id: 'ch_reject_fr_001',
            amount: 3_000,
            amount_refunded: 0,
            refunded: false,
            currency: 'eur',
            billing_details: { email: 'claire.dupont@example.fr' },
            refunds: { data: [] },
          },
        }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    }
    if (url === 'https://api.stripe.com/v1/refunds' && init?.method === 'POST') {
      const headers = new Headers(init.headers);
      stripePostCalls.push({
        url,
        body: String(init.body || ''),
        idempotencyKey: headers.get('Idempotency-Key'),
      });
      return new Response(
        JSON.stringify({
          id: 're_mock_fr_001',
          amount: 3_000,
          currency: 'eur',
          status: 'succeeded',
          metadata: { order_id: order.id, crm_action: 'venue_rejected_reservation' },
        }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    }
    if (url === 'https://api.resend.com/emails' && init?.method === 'POST') {
      const parsed = JSON.parse(String(init.body || '{}'));
      resendCalls.push(parsed);
      return new Response(JSON.stringify({ id: 'email_mock_fr_001' }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }
    throw new Error(`Unexpected fetch URL in test: ${url}`);
  }) as typeof fetch;

  try {
    const res1 = await rejectReservationAndRefundOrder({
      customerId: custId,
      orderId: order.id,
      reasonNote: 'Terrazza riservata a evento privato',
    });

    assert.equal(res1.ok, true);
    assert.equal(res1.emailSent, true);
    assert.equal(res1.refundedEurCents, 3_000);
    assert.equal(res1.refundId, 're_mock_fr_001');
    assert.equal(stripePostCalls.length, 1, 'exactly 1 Stripe refund POST');
    assert.equal(stripePostCalls[0].idempotencyKey, `crm-venue-reject-refund-${order.id}`);
    assert.match(stripePostCalls[0].body, /payment_intent=pi_reject_fr_001/);
    assert.match(stripePostCalls[0].body, /crm_action.*venue_rejected_reservation/);

    assert.equal(resendCalls.length, 1, 'exactly 1 customer email sent');
    assert.deepEqual(resendCalls[0].to, ['claire.dupont@example.fr']);
    assert.equal(resendCalls[0].reply_to, 'concierge@nightlifemilan.com');
    assert.match(resendCalls[0].subject, /55 Milano/);
    assert.match(resendCalls[0].text, /malheureusement l'établissement \(55 Milano\) a refusé/i);
    assert.match(resendCalls[0].text, /remboursement intégral/);

    const updated = await getOrderById(order.id);
    assert.ok(updated);
    assert.equal(updated.status, 'cancelled');
    assert.equal(updated.fulfillment?.status, 'rifiutata_location');
    assert.equal(effectiveFulfillmentStatus(updated), 'rifiutata_location');
    assert.equal(updated.stripe?.refundedCents, 3_000);
    assert.equal(updated.stripe?.refundId, 're_mock_fr_001');
    assert.ok(updated.fulfillment?.rejectionEmailSentAt);
    assert.equal(updated.fulfillment?.rejectionEmailError, null);

    // Double-click idempotency: second invocation must NOT call Stripe or Resend again
    const res2 = await rejectReservationAndRefundOrder({
      customerId: custId,
      orderId: order.id,
    });
    assert.equal(res2.ok, true);
    assert.equal(res2.alreadyRefunded, true);
    assert.equal(res2.emailSent, true);
    assert.equal(stripePostCalls.length, 1, 'still 1 Stripe call after double click');
    assert.equal(resendCalls.length, 1, 'still 1 email call after double click');

    // Refunded paid order must NOT appear in abandoned or unrecoverable recovery buckets
    const recState = await readAbandonedRecoveryState();
    const recovery = classifyEcommerceRecovery({
      orders: [updated],
      carts: [],
      crmDatabase: null,
      recoveryState: recState,
    });
    assert.equal(recovery.metrics.recoverableCount, 0);
    assert.equal(recovery.metrics.unrecoverableCount, 0);
    assert.equal(recovery.byTargetKey.size, 0);

    // Subsequent Stripe external sync (charge.refunded) must preserve 'rifiutata_location'
    const refundedSession = {
      ...session,
      payment_intent: {
        ...(session.payment_intent as object),
        id: 'pi_reject_fr_001',
        amount: 3_000,
        currency: 'eur',
        latest_charge: {
          id: 'ch_reject_fr_001',
          created: nowSec - 200,
          amount: 3_000,
          amount_refunded: 3_000,
          refunded: true,
        },
      },
    } as StripeCheckoutSessionLike;
    mockCheckoutSessionPayload = refundedSession;
    await ingestCheckoutSession(refundedSession, { silentBackfill: true });
    const afterSync = await getOrderById(order.id);
    assert.equal(afterSync?.fulfillment?.status, 'rifiutata_location');
    assert.ok(afterSync?.fulfillment?.rejectionEmailSentAt);
  } finally {
    globalThis.fetch = origFetch;
    delete process.env.STRIPE_SECRET_KEY;
    delete process.env.RESEND_API_KEY;
  }
});

test('rejectReservationAndRefundOrder guards against missing email, gateway errors, and supports safe email retry without re-refunding', async () => {
  clearMemoryStoreForTests();
  const order = buildExternalOrderFromStripe({
    session: makeStripeSession({
      id: 'cs_live_guard_001',
      customer_details: {
        email: null,
        name: 'Marco Senza Email',
        phone: '+39 333 777 8888',
        address: { country: 'IT' },
      },
    }),
  })!;
  await saveOrder(order);
  const custId = customerIdForOrder(order);

  const origFetch = globalThis.fetch;
  process.env.STRIPE_SECRET_KEY = 'sk_test_mock_guard';
  process.env.RESEND_API_KEY = 're_test_mock_guard';

  let stripeRefundCount = 0;
  let resendAttempt = 0;
  let forceGatewayError = false;

  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    if (url.includes('/v1/payment_intents/')) {
      return new Response(
        JSON.stringify({
          id: 'pi_res_only_001',
          amount: 3_000,
          amount_received: 3_000,
          currency: 'eur',
          latest_charge: { id: 'ch_res_only_001', amount: 3_000, amount_refunded: 0, refunded: false },
        }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    }
    if (url === 'https://api.stripe.com/v1/refunds' && init?.method === 'POST') {
      stripeRefundCount += 1;
      if (forceGatewayError) {
        return new Response(JSON.stringify({ error: { message: 'Temporary gateway outage' } }), {
          status: 502,
          headers: { 'content-type': 'application/json' },
        });
      }
      return new Response(
        JSON.stringify({ id: 're_guard_001', amount: 3_000, currency: 'eur', status: 'succeeded' }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      );
    }
    if (url === 'https://api.resend.com/emails' && init?.method === 'POST') {
      resendAttempt += 1;
      if (resendAttempt === 1) {
        return new Response('Service Unavailable', { status: 503 });
      }
      return new Response(JSON.stringify({ id: 'email_guard_ok' }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }
    throw new Error(`Unexpected fetch URL: ${url}`);
  }) as typeof fetch;

  try {
    // 1. Missing valid email aborts BEFORE touching Stripe
    const noEmailRes = await rejectReservationAndRefundOrder({
      customerId: custId,
      orderId: order.id,
    });
    assert.equal(noEmailRes.ok, false);
    assert.equal(stripeRefundCount, 0, 'must not refund when recipient email is missing');
    assert.equal((await getOrderById(order.id))?.status, 'paid');

    // 2. Gateway error aborts BEFORE sending email or cancelling order
    forceGatewayError = true;
    const gwErrRes = await rejectReservationAndRefundOrder({
      customerId: custId,
      orderId: order.id,
      customerEmailOverride: 'marco.reale@gmail.com',
    });
    assert.equal(gwErrRes.ok, false);
    assert.equal(stripeRefundCount, 1);
    assert.equal(resendAttempt, 0, 'must not email customer if refund failed');
    assert.equal((await getOrderById(order.id))?.status, 'paid');

    // 3. Refund succeeds, first email attempt fails (503) -> order marked refunded, retry state saved
    forceGatewayError = false;
    const partialRes = await rejectReservationAndRefundOrder({
      customerId: custId,
      orderId: order.id,
      customerEmailOverride: 'marco.reale@gmail.com',
    });
    assert.equal(partialRes.ok, true);
    assert.equal(partialRes.emailSent, false);
    assert.equal(stripeRefundCount, 2);
    assert.equal(resendAttempt, 1);

    const midOrder = await getOrderById(order.id);
    assert.equal(midOrder?.status, 'cancelled');
    assert.equal(midOrder?.fulfillment?.status, 'rifiutata_location');
    assert.equal(midOrder?.fulfillment?.rejectionEmailSentAt, null);
    assert.ok(midOrder?.fulfillment?.rejectionEmailError);

    // 4. Retry button sends email WITHOUT calling Stripe refund again
    const retryRes = await rejectReservationAndRefundOrder({
      customerId: custId,
      orderId: order.id,
      customerEmailOverride: 'marco.reale@gmail.com',
    });
    assert.equal(retryRes.ok, true);
    assert.equal(retryRes.emailSent, true);
    assert.equal(stripeRefundCount, 2, 'retry must not call Stripe refunds again');
    assert.equal(resendAttempt, 2);

    const finalOrder = await getOrderById(order.id);
    assert.ok(finalOrder?.fulfillment?.rejectionEmailSentAt);
    assert.equal(finalOrder?.fulfillment?.rejectionEmailError, null);
  } finally {
    globalThis.fetch = origFetch;
    delete process.env.STRIPE_SECRET_KEY;
    delete process.env.RESEND_API_KEY;
  }
});

test('rifiuto_location templates in IT/EN/FR/DE/ES follow anti-slop & native-tone rules', () => {
  for (const lang of TEMPLATE_LANGS) {
    const rendered = renderTemplate('rifiuto_location', lang.id, {
      nome: 'Alessandro',
      evento: 'Aperitivo Vista Duomo',
      locale: 'Terrazza Duomo 21',
      data: '12 dicembre 2026',
      importo: '30,00 €',
      ordine: 'NLM-CONC-20261202-112233',
    });
    const full = `${rendered.subject}\n${rendered.body}`;
    assert.equal(full.includes('!'), false, `${lang.id} must not use exclamation marks`);
    assert.equal(full.includes('—'), false, `${lang.id} must not use em-dashes`);
    assert.equal(/stripe/i.test(full), false, `${lang.id} must not expose internal processor name`);
    assert.equal(/tel:/i.test(full), false, `${lang.id} must not include tel: links`);
    assert.equal(/diritti di prenotazione/i.test(full), false);
    assert.equal(full.includes('30,00 €'), true, `${lang.id} must include refunded amount`);
    assert.equal(full.includes('Terrazza Duomo 21'), true, `${lang.id} must include venue name`);
    if (lang.id === 'it') {
      assert.equal(/\b(?:La informiamo|Le confermiamo|Suo|Sua)\b/.test(full), false, 'IT must use informal tu');
    }
  }
});
