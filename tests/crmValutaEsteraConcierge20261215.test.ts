import assert from 'node:assert/strict';
import test from 'node:test';
import { buildOpsAlertEmail, orderAmountTextsIt } from '../lib/crmFulfillment';
import {
  buildExternalOrderFromStripe,
  mergeExternalOrder,
  type StripeCheckoutSessionLike,
} from '../lib/single-pass/stripeExternalSales';
import {
  clearHistoricalFxCacheForTests,
  historicalFxToEur,
  resolveFxToEurForStripe,
} from '../lib/single-pass/stripeExternalSync';

process.env.CRM_SESSION_SECRET = 'test-crm-session-secret-with-more-than-32-chars';

const paidSec = Date.UTC(2026, 11, 15, 14, 0, 0) / 1000;

/** Caso reale del 15 dic 2026 (cs_live_b0v8hh…): voucher £1.000 + riga servizio 20% £200, in GBP. */
function gbpConciergeSession(overrides: Partial<StripeCheckoutSessionLike> = {}): StripeCheckoutSessionLike {
  return {
    id: 'cs_live_gbp_concierge_test_001',
    created: paidSec - 300,
    status: 'complete',
    payment_status: 'paid',
    amount_total: 120_000,
    currency: 'gbp',
    livemode: true,
    locale: 'en',
    customer_details: { email: 'guest@example.co.uk', name: 'Guest UK', phone: '+44 7700 900000', address: { country: 'GB' } },
    metadata: { whatsapp: '447700900000', source: 'whatsapp_concierge', lingua: 'en' },
    payment_intent: {
      id: 'pi_gbp_concierge_test_001',
      created: paidSec - 200,
      status: 'succeeded',
      amount: 120_000,
      amount_received: 120_000,
      currency: 'gbp',
      latest_charge: {
        id: 'ch_gbp_concierge_test_001',
        created: paidSec,
        paid: true,
        amount: 120_000,
        currency: 'gbp',
        balance_transaction: 'txn_pending_not_expanded',
      },
    },
    line_items: {
      data: [
        { description: 'Voucher Capodanno', quantity: 1, amount_total: 100_000, currency: 'gbp' },
        { description: 'Concierge Service & Transaction Fees (20%)', quantity: 1, amount_total: 20_000, currency: 'gbp' },
      ],
    },
    ...overrides,
  };
}

test('GBP senza conversione Stripe: con il cambio BCE gli importi diventano euro veri e la valuta originale resta', () => {
  const order = buildExternalOrderFromStripe({ session: gbpConciergeSession(), fxToEur: 1.17, nowIso: '2026-12-15T15:00:00.000Z' });
  assert.ok(order);
  assert.equal(order.presentmentCurrency, 'GBP');
  assert.equal(order.presentmentTotalMinor, 120_000);
  assert.equal(order.presentmentSubtotalMinor, 100_000);
  assert.equal(order.presentmentFeeMinor, 20_000);
  assert.equal(order.totalCents, 140_400);
  assert.equal(order.subtotalBaseCents, 117_000);
  assert.equal(order.feeCents, 23_400);
  assert.equal(order.currency, 'eur');
  assert.ok(Math.abs(order.fxRate - 1 / 1.17) < 1e-5, `fxRate ${order.fxRate}`);
  assert.equal(order.items.reduce((s, i) => s + i.lineTotalCents, 0), 117_000);

  const texts = orderAmountTextsIt(order);
  assert.equal(texts.foreign, true);
  assert.match(texts.total, /^1\.?200,00\s£ \(≈ 1\.?404,00\s€\)$/);
  assert.match(texts.base, /^1\.?000,00\s£$/);
  assert.match(texts.fee || '', /^200,00\s£$/);

  const mail = buildOpsAlertEmail(order, 'https://example.test/crm');
  assert.match(mail.text, /Totale incassato: 1\.?200,00\s£ \(≈ 1\.?404,00\s€\) \(quota 1\.?000,00\s£ \+ servizio 200,00\s£\)/);
  assert.doesNotMatch(mail.text, /1\.?200,00\s€/);
});

test('GBP: la balance transaction in EUR vince sul cambio BCE; senza nessun cambio resta il comportamento storico', () => {
  const session = gbpConciergeSession();
  const pi = session.payment_intent as NonNullable<Exclude<StripeCheckoutSessionLike['payment_intent'], string>>;
  const charge = pi.latest_charge as Exclude<typeof pi.latest_charge, string | null | undefined>;
  const settled = buildExternalOrderFromStripe({
    session: {
      ...session,
      payment_intent: {
        ...pi,
        latest_charge: {
          ...charge!,
          balance_transaction: { id: 'txn_gbp_1', amount: 140_123, fee: 4_000, net: 136_123, currency: 'eur', exchange_rate: 1.167692 },
        },
      },
    },
    fxToEur: 1.5,
  });
  assert.ok(settled);
  assert.equal(settled.totalCents, 140_123);
  assert.equal(settled.subtotalBaseCents + settled.feeCents, 140_123);
  assert.equal(settled.presentmentFeeMinor, 20_000);

  const legacy = buildExternalOrderFromStripe({ session });
  assert.ok(legacy);
  assert.equal(legacy.totalCents, 120_000);
  assert.equal(legacy.fxRate, 1);
  assert.equal(legacy.presentmentFeeMinor, 20_000);
  assert.equal(legacy.presentmentSubtotalMinor, 100_000);
});

test('EUR invariato: nessun cambio, fxRate 1, quota e fee in centesimi come prima', () => {
  const order = buildExternalOrderFromStripe({
    session: gbpConciergeSession({
      currency: 'eur',
      line_items: {
        data: [
          { description: 'Voucher Capodanno', quantity: 1, amount_total: 100_000, currency: 'eur' },
          { description: 'Concierge Service & Transaction Fees (20%)', quantity: 1, amount_total: 20_000, currency: 'eur' },
        ],
      },
    }),
    fxToEur: 1.17,
  });
  assert.ok(order);
  assert.equal(order.totalCents, 120_000);
  assert.equal(order.feeCents, 20_000);
  assert.equal(order.fxRate, 1);
  assert.equal(orderAmountTextsIt(order).foreign, false);
});

test('mergeExternalOrder: i nuovi importi in euro sovrascrivono quelli sbagliati, salvo contabilità modificata a mano', () => {
  const wrong = buildExternalOrderFromStripe({ session: gbpConciergeSession(), nowIso: '2026-12-15T15:00:00.000Z' });
  const fixed = buildExternalOrderFromStripe({ session: gbpConciergeSession(), fxToEur: 1.17, nowIso: '2026-12-15T16:00:00.000Z' });
  assert.ok(wrong && fixed);
  const merged = mergeExternalOrder(wrong, fixed);
  assert.equal(merged.totalCents, 140_400);
  assert.equal(merged.subtotalBaseCents, 117_000);
  assert.equal(merged.feeCents, 23_400);
  assert.equal(merged.presentmentFeeMinor, 20_000);

  const edited = { ...wrong, accountingEditedAt: '2026-12-15T15:30:00.000Z' };
  const kept = mergeExternalOrder(edited, fixed);
  assert.equal(kept.totalCents, 120_000);
});

test('resolveFxToEurForStripe: legge il cambio del giorno del pagamento, lo tiene in cache, non lancia se la rete cade', async () => {
  clearHistoricalFxCacheForTests();
  const realFetch = globalThis.fetch;
  const calls: string[] = [];
  globalThis.fetch = (async (url: string | URL) => {
    calls.push(String(url));
    return new Response(JSON.stringify({ amount: 1, base: 'GBP', date: '2026-12-15', rates: { EUR: 1.17 } }), { status: 200 });
  }) as typeof fetch;
  try {
    assert.equal(await resolveFxToEurForStripe({ session: gbpConciergeSession() }), 1.17);
    assert.equal(await resolveFxToEurForStripe({ session: gbpConciergeSession() }), 1.17);
    assert.deepEqual(calls, ['https://api.frankfurter.dev/v1/2026-12-15?from=GBP&to=EUR']);
    assert.equal(
      await resolveFxToEurForStripe({ session: gbpConciergeSession({ metadata: { eur_total_cents: '140000' } }) }),
      null,
    );
    assert.equal(await resolveFxToEurForStripe({ session: gbpConciergeSession({ currency: 'eur' }) }), null);

    clearHistoricalFxCacheForTests();
    globalThis.fetch = (async () => {
      throw new Error('offline');
    }) as typeof fetch;
    assert.equal(await historicalFxToEur('USD', '2026-12-15'), null);
    assert.equal(await resolveFxToEurForStripe({ session: gbpConciergeSession() }), null);
  } finally {
    globalThis.fetch = realFetch;
    clearHistoricalFxCacheForTests();
  }
});
