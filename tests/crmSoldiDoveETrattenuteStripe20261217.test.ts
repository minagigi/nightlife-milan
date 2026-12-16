import assert from 'node:assert/strict';
import test from 'node:test';
import { buildExternalSaleOrder, switchExternalSaleToVenue, type ExternalSaleInput } from '../lib/crmExternalSales';
import { summarizeStripePayoutCosts } from '../lib/crmStripePayoutCosts';
import { summarizeMoneyFlows } from '../lib/crmMoneyFlows';
import { computeTotalProfit, emptyPrCommissionState, summarizePrCommissions } from '../lib/crmPrCommissions';
import type { SinglePassOrder, StripePayoutsSnapshot } from '../lib/single-pass/types';

const NOW = new Date('2026-12-17T10:00:00Z');
const base: ExternalSaleInput = {
  channel: 'bonifico', fullName: 'Cliente Prova', whatsapp: '+39 333 111 2222', venueId: 'justme',
  eventDate: '2026-12-12', title: 'Tavolo', guests: 4, baseCents: 100000, paidOn: '2026-12-10',
};

function stripeOrder(id: string, btx: string, netMinor: number, currency = 'eur', totalCents = netMinor + 300): SinglePassOrder {
  const o = buildExternalSaleOrder({ ...base, fullName: id, whatsapp: id.replace(/\D/g, '') || '9' }, NOW);
  return {
    ...o,
    id,
    totalCents,
    stripe: {
      settlement: {
        balanceTransactionId: btx, currency, grossMinor: netMinor + 300, feeMinor: 300, netMinor,
        balanceStatus: 'available', syncedAt: NOW.toISOString(),
      },
    },
  } as SinglePassOrder;
}

function snapshot(payouts: StripePayoutsSnapshot['payouts']): StripePayoutsSnapshot {
  return {
    version: 1, accountId: 'acct_x', payoutReadPermitted: true, scheduleInterval: 'daily', scheduleDelayDays: 2,
    defaultDestinationsByCurrency: {}, payouts, syncedAt: NOW.toISOString(),
  };
}

const po = (id: string, amount: number, btx: string[], extra: Partial<StripePayoutsSnapshot['payouts'][number]> = {}) => ({
  payoutId: id, status: 'paid' as const, payoutAmountMinor: amount, currency: 'eur', arrivalDate: '2026-12-04',
  syncedAt: NOW.toISOString(), balanceTransactionIds: btx, chargeIds: [], chargesNetMinor: 0, otherTransactions: [], ...extra,
});

test('trattenuta sul bonifico: differenza tra netti degli ordini e importo arrivato', () => {
  const orders = [stripeOrder('A1', 'txn_a', 10000), stripeOrder('B2', 'txn_b', 5000)];
  const s = summarizeStripePayoutCosts(orders, snapshot([po('po_1', 14700, ['txn_a', 'txn_b'])]));
  assert.equal(s.totalCostEurCents, 300);
  assert.equal(s.rows[0].items.at(-1)?.minor, 300);
});

test('rimborsi nel bonifico non sono un costo, il costo istantaneo sì', () => {
  const orders = [stripeOrder('A1', 'txn_a', 10000)];
  const s = summarizeStripePayoutCosts(
    orders,
    snapshot([
      po('po_2', 7950, ['txn_a', 'txn_r'], {
        payoutFeeMinor: 50,
        otherTransactions: [{ id: 'txn_r', type: 'refund', netMinor: -2000, feeMinor: 0 }],
      }),
    ]),
  );
  assert.equal(s.totalCostEurCents, 50);
  assert.deepEqual(s.rows[0].items, [{ label: 'Costo del bonifico istantaneo', minor: 50 }]);
});

test('bonifici in USD convertiti in euro col cambio degli ordini', () => {
  const orders = [stripeOrder('U1', 'txn_u', 11000, 'usd', 10000)];
  const s = summarizeStripePayoutCosts(orders, snapshot([po('po_3', 10890, ['txn_u'], { currency: 'usd' })]));
  assert.equal(s.byCurrency[0].costMinor, 110);
  assert.equal(s.totalCostEurCents, Math.round(110 * (10000 / 11300)));
});

test('bonifici senza dettaglio: nessun costo inventato', () => {
  const s = summarizeStripePayoutCosts([stripeOrder('A1', 'txn_a', 10000)], snapshot([
    { ...po('po_4', 9000, ['txn_a']), otherTransactions: undefined, chargesNetMinor: undefined },
  ]));
  assert.equal(s.totalCostEurCents, 0);
  assert.equal(s.payoutsWithoutDetail, 1);
});

test('profitto toglie anche le trattenute sui bonifici', () => {
  const p = computeTotalProfit(
    { totalGrossAgencyFeeEurCents: 100000, totalStripeFeeEurCents: 20000, stripePayoutCostsEurCents: 8386 },
    { totalCommissionCents: 50000, collectedCents: 0, toCollectCents: 50000 },
  );
  assert.equal(p.totalProfitCents, 121614);
  assert.equal(p.stripePayoutCostsCents, 8386);
});

test('soldi separati: a me, al locale prima, al locale in serata', () => {
  const prima = buildExternalSaleOrder({ ...base, channel: 'locale', venuePaidWhen: 'prima', fullName: 'Carla Prova', baseCents: 95000 }, NOW);
  const serata = buildExternalSaleOrder({ ...base, channel: 'locale', fullName: 'Roberto Prova', baseCents: 100000 }, NOW);
  const bonifico = buildExternalSaleOrder({ ...base, fullName: 'Gianni Prova', baseCents: 132000, whatsapp: '+39 333 999 8888' }, NOW);
  const corretto = switchExternalSaleToVenue(bonifico, NOW, 'prima');
  assert.equal(prima.externalSale?.venuePaidWhen, 'prima');
  assert.equal(serata.externalSale?.venuePaidWhen, 'serata');
  assert.equal(corretto?.externalSale?.venuePaidWhen, 'prima');
  const orders = [prima, serata, corretto as SinglePassOrder];
  const pr = summarizePrCommissions(orders, emptyPrCommissionState());
  const flows = summarizeMoneyFlows(orders, { rows: [], totalStripeFeeEurCents: 0 }, pr);
  assert.equal(flows.paidToMe.customersPaidCents, 0);
  assert.equal(flows.paidToVenueBefore.totalCents, 95000 + 132000);
  assert.equal(flows.paidToVenueDuring.totalCents, 100000);
  assert.equal(flows.totalSpentAtVenuesCents, 327000);
});

test('guadagni per locale e referente: prepagato ed extra separati, incassato e da incassare', async () => {
  const { summarizeEarningsBreakdown } = await import('../lib/crmEarningsBreakdown');
  const o = buildExternalSaleOrder({ ...base, channel: 'locale', fullName: 'Extra Prova', baseCents: 100000 }, NOW);
  const state = emptyPrCommissionState();
  state.orders[o.id] = { actualSpendCents: 150000, receivedCents: 20000 } as never;
  const pr = summarizePrCommissions([o], state);
  const e = summarizeEarningsBreakdown({ rows: [] }, pr);
  assert.equal(e.rows.length, 1);
  assert.equal(e.rows[0].prPrepaid.earnedCents, 20000);
  assert.equal(e.rows[0].prPrepaid.collectedCents, 20000);
  assert.equal(e.rows[0].prExtra.earnedCents, 10000);
  assert.equal(e.rows[0].prExtra.toCollectCents, 10000);
  assert.equal(e.totals.total.earnedCents, 30000);
});

test('Xceed: basta il nome del cliente, come sul pannello Xceed PRO', async () => {
  const { validateExternalSale } = await import('../lib/crmExternalSales');
  assert.equal(validateExternalSale({ ...base, channel: 'xceed', whatsapp: '', email: '', baseCents: 3000 }), null);
  assert.ok(validateExternalSale({ ...base, channel: 'bonifico', whatsapp: '', email: '' }));
});

test('bonifico istantaneo senza movimenti: costo letto dagli ordini che lo indicano', () => {
  const o = stripeOrder('I1', 'txn_i', 55708, 'usd', 50000);
  const withPayout = { ...o, stripe: { ...o.stripe, payout: { payoutId: 'po_inst', status: 'paid', payoutAmountMinor: 54768, currency: 'usd', arrivalDate: '2026-12-02', syncedAt: NOW.toISOString() } } } as SinglePassOrder;
  const s = summarizeStripePayoutCosts([withPayout], snapshot([
    { ...po('po_inst', 54768, []), currency: 'usd', otherTransactions: undefined, chargesNetMinor: undefined },
  ]));
  assert.equal(s.payoutsWithoutDetail, 0);
  assert.equal(s.byCurrency[0].costMinor, 940);
});

test('bonifico istantaneo senza ordini collegati: abbinato all incasso USD giusto', () => {
  const a = { ...stripeOrder('U1', 'txn_u1', 55708, 'usd', 50000), paidAt: '2026-11-28T10:00:00Z' } as SinglePassOrder;
  const b = { ...stripeOrder('U2', 'txn_u2', 22218, 'usd', 20000), paidAt: '2026-11-29T10:00:00Z' } as SinglePassOrder;
  const s = summarizeStripePayoutCosts([a, b], snapshot([
    { ...po('po_a', 54768, []), currency: 'usd', arrivalDate: '2026-11-30', otherTransactions: undefined, chargesNetMinor: undefined },
    { ...po('po_b', 21890, []), currency: 'usd', arrivalDate: '2026-11-30', otherTransactions: undefined, chargesNetMinor: undefined },
  ]));
  assert.equal(s.payoutsWithoutDetail, 0);
  assert.equal(s.byCurrency[0].costMinor, 940 + 328);
});
