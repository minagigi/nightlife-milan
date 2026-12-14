import assert from 'node:assert/strict';
import test from 'node:test';

delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.STRIPE_SECRET_KEY;

import {
  computeStripeFeeEurCents,
  formatSettlementMinorCurrency,
  isFeeLedgerEligibleOrder,
  matchesFeeEarningsSubFilter,
  resolveOrderFeeEarnings,
  summarizeFeeEarnings,
} from '../lib/crmFeeEarnings';
import {
  clearMemoryStoreForTests,
  getOrderById,
  patchOrderStripeAccounting,
  readStripePayoutsSnapshot,
  saveOrder,
} from '../lib/single-pass/store';
import {
  buildExternalOrderFromStripe,
  mergeExternalOrder,
} from '../lib/single-pass/stripeExternalSales';
import { syncStripeSettlementsAndPayouts } from '../lib/single-pass/stripeSettlementSync';
import type { SinglePassOrder } from '../lib/single-pass/types';

function makeBasePaidOrder(overrides: Partial<SinglePassOrder> = {}): SinglePassOrder {
  return {
    id: 'NLM-CONC-20261212-TEST01',
    accessPin: 'ABCDEF',
    memberId: 'mbr_test_01',
    status: 'paid',
    createdAt: '2026-12-12T10:00:00.000Z',
    updatedAt: '2026-12-12T10:05:00.000Z',
    paidAt: '2026-12-12T10:05:00.000Z',
    locale: 'it',
    customer: {
      fullName: 'Cliente Test',
      email: 'cliente@test.it',
      whatsapp: '+393331112233',
      age: 29,
      country: 'IT',
      spokenLanguages: ['Italiano'],
    },
    items: [
      {
        skuId: 'nye-voya-gala',
        venueId: 'voya',
        venueName: 'VOYA Rooftop Milan',
        eventSlug: 'capodanno-voya-rooftop-milan',
        channel: 'venue',
        category: 'gala-dinner',
        title: 'Gran Cenone Gala Capodanno 2027',
        arrivalTime: '20:30',
        guestsPerUnit: 1,
        quantity: 1,
        totalGuests: 1,
        unitBaseCents: 45000,
        unitFeeCents: 9000,
        unitTotalCents: 54000,
        lineBaseCents: 45000,
        lineFeeCents: 9000,
        lineTotalCents: 54000,
        eventDate: '2026-12-31',
      },
    ],
    totalHeadcount: 1,
    subtotalBaseCents: 45000,
    feeRate: 0.2,
    feeCents: 9000,
    totalCents: 54000,
    currency: 'eur',
    presentmentCurrency: 'EUR',
    presentmentSubtotalMinor: 45000,
    presentmentFeeMinor: 9000,
    presentmentTotalMinor: 54000,
    fxRate: 1,
    fxTimestamp: '2026-12-12T10:00:00.000Z',
    stripeSessionId: 'cs_live_test_01',
    stripePaymentIntentId: 'pi_live_test_01',
    stripeCheckoutUrl: null,
    whatsappGroupStatus: 'scheduled_dec_20',
    whatsappGroupInviteUrl: null,
    confirmationEmailSentAt: '2026-12-12T10:05:02.000Z',
    emailDeliveryError: null,
    staffEmailSentAt: null,
    staffEmailError: null,
    salesSource: 'whatsapp_concierge_stripe',
    eventDate: '2026-12-31',
    ...overrides,
  };
}

test('1. Calcolo esatto EUR->EUR, USD->USD, GBP->USD, sola prenotazione, ordine misto e rimborsato con fee trattenuta', () => {
  const now = new Date('2026-12-14T12:00:00.000Z');

  // A. Ordine completo EUR -> EUR (540 EUR = 450 locale + 90 fee lorda, Stripe 15,91 EUR -> netto 74,09 EUR)
  const ordEur = makeBasePaidOrder({
    id: 'NLM-CONC-20261212-7D990F',
    stripe: {
      paymentIntentId: 'pi_eur_1',
      chargeId: 'ch_eur_1',
      settlement: {
        balanceTransactionId: 'txn_eur_1',
        currency: 'eur',
        grossMinor: 54000,
        feeMinor: 1591,
        netMinor: 52409,
        exchangeRate: null,
        balanceStatus: 'pending',
        createdAt: '2026-12-12T16:00:03.000Z',
        availableOn: '2026-12-16T00:00:00.000Z',
        syncedAt: now.toISOString(),
      },
    },
  });
  const feEur = resolveOrderFeeEarnings(ordEur, null, now);
  assert.equal(feEur.orderKind, 'ordine_completo');
  assert.equal(feEur.customerPaidNetEurCents, 54000);
  assert.equal(feEur.venueShareEurCents, 45000);
  assert.equal(feEur.grossAgencyFeeEurCents, 9000);
  assert.equal(feEur.stripeFeeEurCents, 1591);
  assert.equal(feEur.netAgencyFeeEurCents, 7409);
  assert.equal(feEur.transfer.lifecycle, 'pending_maturity');
  assert.equal(feEur.transfer.transferDateRome, '16/12/2026');
  assert.equal(feEur.transfer.transferCurrency, 'EUR');
  assert.match(feEur.transfer.destinationAccountLabel, /Revolut ••1943/);

  // B. Sola prenotazione a puro guadagno 0 EUR locale (es. Lubos 320 EUR, Stripe 14,33 EUR -> netto 305,67 EUR)
  const ordResOnly = makeBasePaidOrder({
    id: 'NLM-CONC-20261212-D2686A',
    subtotalBaseCents: 0,
    feeCents: 32000,
    totalCents: 32000,
    presentmentTotalMinor: 32000,
    fulfillment: {
      status: 'prenotazione_confermata',
      workMode: 'solo_prenotazione',
      venuePayoutStatus: 'not_applicable',
      updatedAt: now.toISOString(),
    },
    stripe: {
      paymentIntentId: 'pi_lubos',
      chargeId: 'ch_lubos',
      settlement: {
        balanceTransactionId: 'txn_lubos',
        currency: 'eur',
        grossMinor: 32000,
        feeMinor: 1433,
        netMinor: 30567,
        balanceStatus: 'available',
        availableOn: '2026-12-13T00:00:00.000Z',
        syncedAt: now.toISOString(),
      },
      payout: {
        payoutId: 'po_revolut_1213',
        status: 'paid',
        payoutAmountMinor: 96335,
        currency: 'eur',
        createdAt: '2026-12-13T02:00:00.000Z',
        arrivalDate: '2026-12-13T10:00:00.000Z',
        method: 'standard',
        automatic: true,
        destinationBankName: 'Revolut',
        destinationLast4: '1943',
        destinationLabel: 'Revolut ••1943 (Conto EUR)',
        syncedAt: now.toISOString(),
      },
    },
  });
  const feLubos = resolveOrderFeeEarnings(ordResOnly, null, now);
  assert.equal(feLubos.orderKind, 'solo_prenotazione');
  assert.equal(feLubos.venueShareEurCents, 0);
  assert.equal(feLubos.grossAgencyFeeEurCents, 32000);
  assert.equal(feLubos.stripeFeeEurCents, 1433);
  assert.equal(feLubos.netAgencyFeeEurCents, 30567);
  assert.equal(feLubos.transfer.lifecycle, 'transferred');
  assert.equal(feLubos.transfer.isConfirmedPayout, true);
  assert.equal(feLubos.transfer.payoutId, 'po_revolut_1213');
  assert.equal(feLubos.transfer.transferDateRome, '13/12/2026');
  assert.match(feLubos.transfer.whenTransferredLabel, /Accreditato il 13\/12\/2026/);

  // C. Multi-valuta GBP -> USD (ordine 216 EUR = 180 locale + 36 fee, pagato £180.34 GBP, regolato $235.18 USD con $13.00 fee)
  const ordGbpToUsd = makeBasePaidOrder({
    id: 'NLM-SP-20261130-A990EF',
    salesSource: 'website_checkout',
    subtotalBaseCents: 18000,
    feeCents: 3600,
    totalCents: 21600,
    presentmentCurrency: 'GBP',
    presentmentTotalMinor: 18034,
    fxRate: 0.8349,
    stripe: {
      paymentIntentId: 'pi_gbp_1',
      chargeId: 'ch_gbp_1',
      settlement: {
        balanceTransactionId: 'txn_gbp_1',
        currency: 'usd',
        grossMinor: 23518,
        feeMinor: 1300,
        netMinor: 22218,
        exchangeRate: 1.30408,
        balanceStatus: 'available',
        availableOn: '2026-12-03T00:00:00.000Z',
        syncedAt: now.toISOString(),
      },
    },
  });
  const feGbp = resolveOrderFeeEarnings(ordGbpToUsd, null, now);
  assert.equal(feGbp.stripeFeeSource, 'stripe_fx_converted');
  assert.equal(feGbp.stripeFeeEurCents, 1194); // Math.round(1300 * 21600 / 23518) = 1194 (11,94 EUR)
  assert.equal(feGbp.grossAgencyFeeEurCents, 3600);
  assert.equal(feGbp.netAgencyFeeEurCents, 2406);
  assert.equal(feGbp.transfer.transferCurrency, 'USD');
  assert.match(feGbp.transfer.destinationAccountLabel, /Mercury ••2320/);

  // D. Ordine rimborsato con fee Stripe non rimborsata (72 EUR rimborsati, Stripe trattiene 3,42 EUR -> netto -3,42 EUR)
  const ordRefunded = makeBasePaidOrder({
    id: 'NLM-SP-20261207-A121E2',
    status: 'cancelled',
    subtotalBaseCents: 6000,
    feeCents: 1200,
    totalCents: 7200,
    fulfillment: {
      status: 'rifiutata_location',
      updatedAt: now.toISOString(),
    },
    stripe: {
      paymentIntentId: 'pi_ref_1',
      chargeId: 'ch_ref_1',
      refundedCents: 7200,
      refundedAt: '2026-12-08T10:00:00.000Z',
      settlement: {
        balanceTransactionId: 'txn_ref_1',
        currency: 'eur',
        grossMinor: 7200,
        feeMinor: 342,
        netMinor: 6858,
        balanceStatus: 'available',
        availableOn: '2026-12-09T00:00:00.000Z',
        syncedAt: now.toISOString(),
      },
    },
  });
  assert.equal(isFeeLedgerEligibleOrder(ordRefunded), true);
  const feRef = resolveOrderFeeEarnings(ordRefunded, null, now);
  assert.equal(feRef.orderKind, 'rimborsato');
  assert.equal(feRef.customerPaidNetEurCents, 0);
  assert.equal(feRef.grossAgencyFeeEurCents, 0);
  assert.equal(feRef.stripeFeeEurCents, 342);
  assert.equal(feRef.netAgencyFeeEurCents, -342);

  // E. Bonifico storico diretto senza Stripe (0 EUR fee Stripe)
  const ordBank = makeBasePaidOrder({
    id: 'NLM-BANK-01',
    stripeSessionId: null,
    stripePaymentIntentId: null,
    subtotalBaseCents: 50000,
    feeCents: 10000,
    totalCents: 60000,
    bankTransfer: {
      kind: 'saldo',
      amountCents: 60000,
      totalReceivedCents: 60000,
      balanceDueCents: 0,
      receivedAt: '2026-11-20T12:00:00.000Z',
      recordedAt: '2026-11-20T12:05:00.000Z',
    },
  });
  assert.deepEqual(computeStripeFeeEurCents(ordBank), {
    stripeFeeEurCents: 0,
    feeSource: 'bank_transfer_exempt',
    effectiveSettlementFeeMinor: 0,
  });

  // F. Invariante aggregato al centesimo e filtri sub
  const summary = summarizeFeeEarnings([ordEur, ordResOnly, ordGbpToUsd, ordRefunded, ordBank], null, now);
  assert.equal(summary.ordersCount, 5);
  assert.equal(summary.reservationsOnlyCount, 1);
  assert.equal(summary.fullOrdersCount, 3);
  assert.equal(summary.refundedWithFeeCount, 1);
  assert.equal(
    summary.totalGrossAgencyFeeEurCents - summary.totalStripeFeeEurCents,
    summary.totalNetAgencyFeeEurCents,
  );
  assert.equal(summary.totalGrossAgencyFeeEurCents, 9000 + 32000 + 3600 + 0 + 10000);
  assert.equal(summary.totalStripeFeeEurCents, 1591 + 1433 + 1194 + 342 + 0);
  assert.equal(summary.totalNetAgencyFeeEurCents, 54600 - 4560);

  assert.equal(summary.rows.filter((r) => matchesFeeEarningsSubFilter(r, 'fee_reservations')).length, 1);
  assert.equal(summary.rows.filter((r) => matchesFeeEarningsSubFilter(r, 'fee_orders')).length, 3);
  assert.equal(summary.rows.filter((r) => matchesFeeEarningsSubFilter(r, 'payout_paid')).length, 4);
  assert.equal(summary.rows.filter((r) => matchesFeeEarningsSubFilter(r, 'payout_pending')).length, 1);

  // G. Valute zero-decimal (JPY / KRW) senza errore x100
  assert.match(formatSettlementMinorCurrency(15000, 'JPY', 'en'), /15,000/);
  assert.match(formatSettlementMinorCurrency(45000, 'KRW', 'en'), /45,000/);
});

test('2. Parsing balance_transaction da Stripe Checkout Session e protezione accountingEditedAt in mergeExternalOrder', () => {
  const fresh = buildExternalOrderFromStripe({
    session: {
      id: 'cs_live_simone',
      created: 1_796_900_000,
      status: 'complete',
      payment_status: 'paid',
      amount_total: 91800,
      currency: 'eur',
      customer_details: {
        name: 'Simone Ambrosini',
        email: 'simone@example.it',
        phone: '+393401122334',
      },
      payment_intent: {
        id: 'pi_simone_1',
        created: 1_796_900_005,
        status: 'succeeded',
        amount: 91800,
        currency: 'eur',
        latest_charge: {
          id: 'ch_simone_1',
          created: 1_796_900_005,
          paid: true,
          amount: 91800,
          currency: 'eur',
          balance_transaction: {
            id: 'txn_simone_1',
            amount: 91800,
            fee: 2689,
            net: 89111,
            currency: 'eur',
            status: 'available',
            created: 1_796_900_005,
            available_on: 1_797_206_400,
            fee_details: [{ type: 'stripe_fee', amount: 2689, currency: 'eur', description: 'Stripe processing fees' }],
          },
        },
      },
      line_items: {
        data: [{ description: 'Pacchetto unico', amount_total: 91800, quantity: 1 }],
      },
    },
  });
  assert.ok(fresh);
  assert.equal(fresh.stripe?.settlement?.balanceTransactionId, 'txn_simone_1');
  assert.equal(fresh.stripe?.settlement?.feeMinor, 2689);

  // Rettifica manuale salvata: 640 EUR locale (già pagato) + 278 EUR fee lorda
  const existingEdited: SinglePassOrder = {
    ...fresh,
    subtotalBaseCents: 64000,
    feeCents: 27800,
    totalCents: 91800,
    feeIncludedInLineItems: false,
    accountingEditedAt: '2026-12-14T08:00:00.000Z',
    fulfillment: {
      status: 'inviato_cliente',
      supplierCostCents: 64000,
      venuePayoutStatus: 'paid',
      venuePaidAt: '2026-12-13T18:00:00.000Z',
      updatedAt: '2026-12-14T08:00:00.000Z',
    },
  };

  const merged = mergeExternalOrder(existingEdited, fresh);
  assert.equal(merged.subtotalBaseCents, 64000);
  assert.equal(merged.feeCents, 27800);
  assert.equal(merged.accountingEditedAt, '2026-12-14T08:00:00.000Z');
  assert.equal(merged.stripe?.settlement?.feeMinor, 2689);

  const fe = resolveOrderFeeEarnings(merged);
  assert.equal(fe.venueShareEurCents, 64000);
  assert.equal(fe.grossAgencyFeeEurCents, 27800);
  assert.equal(fe.stripeFeeEurCents, 2689);
  assert.equal(fe.netAgencyFeeEurCents, 25111); // 278,00 - 26,89 = 251,11 EUR!
});

test('3. syncStripeSettlementsAndPayouts: indicizza payouts, cacha i payout paid immutabili, tollera 403 e non sovrascrive modifiche concorrenti', async () => {
  clearMemoryStoreForTests();
  const order = makeBasePaidOrder({
    id: 'NLM-SP-20261212-SYNC01',
    salesSource: 'website_checkout',
    stripePaymentIntentId: 'pi_sync_01',
    accountingEditedAt: '2026-12-14T09:00:00.000Z',
    fulfillment: {
      status: 'acquistato_da_inviare',
      supplierCostCents: 45000,
      venuePayoutStatus: 'paid',
      updatedAt: '2026-12-14T09:00:00.000Z',
    },
  });
  await saveOrder(order);

  const realFetch = globalThis.fetch;
  let payoutTxCalls = 0;

  try {
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const u = String(input);
      if (u.endsWith('/v1/account')) {
        return new Response(
          JSON.stringify({
            id: 'acct_1O2zVeAbG6ToifSY',
            default_currency: 'usd',
            settings: { payouts: { schedule: { interval: 'daily', delay_days: 3 } } },
            external_accounts: {
              data: [
                { object: 'bank_account', bank_name: 'Revolut', last4: '1943', currency: 'eur', default_for_currency: true },
                { object: 'bank_account', bank_name: 'Mercury', last4: '2320', currency: 'usd', default_for_currency: true },
              ],
            },
          }),
          { status: 200 },
        );
      }
      if (u.includes('/v1/payouts?')) {
        return new Response(
          JSON.stringify({
            data: [
              {
                id: 'po_paid_1943',
                amount: 52409,
                currency: 'eur',
                status: 'paid',
                method: 'standard',
                automatic: true,
                created: 1_797_120_000,
                arrival_date: 1_797_206_400,
                destination: { object: 'bank_account', bank_name: 'Revolut', last4: '1943', currency: 'eur' },
              },
            ],
            has_more: false,
          }),
          { status: 200 },
        );
      }
      if (u.includes('/v1/balance_transactions?payout=po_paid_1943')) {
        payoutTxCalls += 1;
        return new Response(
          JSON.stringify({
            data: [
              { id: 'txn_po_self', type: 'payout', source: 'po_paid_1943' },
              { id: 'txn_sync_01', type: 'charge', source: 'ch_sync_01' },
            ],
            has_more: false,
          }),
          { status: 200 },
        );
      }
      if (u.includes('/v1/payment_intents/pi_sync_01')) {
        return new Response(
          JSON.stringify({
            id: 'pi_sync_01',
            status: 'succeeded',
            amount: 54000,
            currency: 'eur',
            latest_charge: {
              id: 'ch_sync_01',
              amount: 54000,
              amount_refunded: 0,
              currency: 'eur',
              balance_transaction: {
                id: 'txn_sync_01',
                amount: 54000,
                fee: 1591,
                net: 52409,
                currency: 'eur',
                status: 'available',
                created: 1_797_091_203,
                available_on: 1_797_206_400,
              },
            },
          }),
          { status: 200 },
        );
      }
      return new Response(JSON.stringify({ error: { message: 'unexpected ' + u } }), { status: 404 });
    }) as typeof fetch;

    const firstRun = await syncStripeSettlementsAndPayouts({ secretKey: 'sk_test_fake' });
    assert.equal(firstRun.ok, true);
    assert.equal(firstRun.payoutReadPermitted, true);
    assert.equal(firstRun.payoutsIndexed, 1);
    assert.equal(firstRun.ordersUpdated, 1);
    assert.equal(payoutTxCalls, 1);

    const updatedOrder = await getOrderById('NLM-SP-20261212-SYNC01');
    assert.ok(updatedOrder);
    assert.equal(updatedOrder.accountingEditedAt, '2026-12-14T09:00:00.000Z');
    assert.equal(updatedOrder.fulfillment?.supplierCostCents, 45000);
    assert.equal(updatedOrder.stripe?.settlement?.feeMinor, 1591);
    assert.equal(updatedOrder.stripe?.payout?.payoutId, 'po_paid_1943');
    assert.match(updatedOrder.stripe?.payout?.destinationLabel || '', /Revolut ••1943/);

    // Secondo giro: payout già 'paid' e settlement già 'available' -> 0 chiamate balance_transactions?payout e 0 riscritture ordine!
    const secondRun = await syncStripeSettlementsAndPayouts({ secretKey: 'sk_test_fake' });
    assert.equal(secondRun.ordersUpdated, 0);
    assert.equal(payoutTxCalls, 1);

    // Verifica patchOrderStripeAccounting con modifica concorrente di fulfillment
    await patchOrderStripeAccounting('NLM-SP-20261212-SYNC01', (latest) => ({
      stripe: {
        ...latest.stripe,
        paymentMethodLabel: 'Visa •••• 4242',
      },
    }));
    const afterPatch = await getOrderById('NLM-SP-20261212-SYNC01');
    assert.equal(afterPatch?.fulfillment?.venuePayoutStatus, 'paid');
    assert.equal(afterPatch?.stripe?.payout?.payoutId, 'po_paid_1943');

    // Terzo giro con chiave ristretta che riceve 403 su /account e /payouts: non fallisce e preserva i payout già noti!
    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ error: { code: 'more_permissions_required' } }), { status: 403 })) as typeof fetch;
    const restrictedRun = await syncStripeSettlementsAndPayouts({ secretKey: 'rk_test_restricted' });
    assert.equal(restrictedRun.ok, true);
    assert.equal(restrictedRun.payoutReadPermitted, false);
    const snap = await readStripePayoutsSnapshot();
    assert.equal(snap?.payoutReadPermitted, false);
    assert.equal(snap?.payouts.length, 1);
  } finally {
    globalThis.fetch = realFetch;
    clearMemoryStoreForTests();
  }
});
