import assert from 'node:assert/strict';
import test from 'node:test';
import { buildExternalSaleOrder, externalSaleOrderId, validateExternalSale, type ExternalSaleInput } from '../lib/crmExternalSales';
import { computeStripeFeeEurCents } from '../lib/crmFeeEarnings';
import { netCollectedOrderCents, resolveOrderVenuePayout } from '../lib/crmVenuePayout';
import { emptyPrCommissionState, resolveOrderPrCommission, summarizePrCommissions } from '../lib/crmPrCommissions';
import type { SinglePassOrder } from '../lib/single-pass/types';

const NOW = new Date('2026-12-16T18:00:00Z');
const giacomo: ExternalSaleInput = {
  channel: 'bonifico', fullName: 'Giacomo Prova', whatsapp: '+39 333 000 0000', venueId: '55-milano',
  eventDate: '2026-12-31', title: 'Cena di gala servita x7 + tavolo', guests: 7, baseCents: 132000, paidOn: '2026-11-28',
};
const stefan: ExternalSaleInput = {
  channel: 'xceed', fullName: 'Stefan Prova', whatsapp: '31600000000', venueId: 'justme',
  eventDate: '2026-12-31', title: 'Cenone di gala x2', guests: 2, baseCents: 60000, paidOn: '2026-12-13',
};

test('bonifico: ordine pagato, quota al locale, nessuna fee Stripe, commissione Axel 20%', () => {
  assert.equal(validateExternalSale(giacomo), null);
  const o = buildExternalSaleOrder(giacomo, NOW);
  assert.equal(o.status, 'paid');
  assert.equal(o.salesSource, 'bank_transfer_direct');
  assert.equal(o.bankTransfer?.balanceDueCents, 0);
  assert.equal(netCollectedOrderCents(o), 132000);
  assert.equal(resolveOrderVenuePayout(o).amountCents, 132000);
  assert.equal(computeStripeFeeEurCents(o).stripeFeeEurCents, 0);
  const r = resolveOrderPrCommission(o, emptyPrCommissionState());
  assert.equal(r.partnerId, 'axel');
  assert.equal(r.commissionCents, 26400);
});

test('Xceed: nulla incassato da noi, nulla da girare al locale, commissione sul prezzo pagato', () => {
  const o = buildExternalSaleOrder(stefan, NOW);
  assert.equal(netCollectedOrderCents(o), 0);
  assert.equal(resolveOrderVenuePayout(o).amountCents, 0);
  assert.equal(computeStripeFeeEurCents(o).feeSource, 'external_channel');
  const s = summarizePrCommissions([o], emptyPrCommissionState());
  assert.equal(s.rows.length, 1);
  assert.equal(s.rows[0].partnerId, 'axel');
  assert.equal(s.totalCommissionCents, 12000);
});

test('stessa vendita registrata due volte = stesso ordine', () => {
  assert.equal(externalSaleOrderId(giacomo), externalSaleOrderId({ ...giacomo, whatsapp: '0039 333 0000000' }));
  assert.notEqual(externalSaleOrderId(giacomo), externalSaleOrderId(stefan));
});

test('vendite non valide rifiutate', () => {
  assert.ok(validateExternalSale({ ...giacomo, whatsapp: '', email: '' }));
  assert.ok(validateExternalSale({ ...giacomo, baseCents: 0 }));
  assert.ok(validateExternalSale({ ...giacomo, eventDate: '31/12' }));
});

function philipps(id: string, status: SinglePassOrder['status'], baseCents: number): SinglePassOrder {
  const o = buildExternalSaleOrder({ ...giacomo, venueId: 'philipps-milano', baseCents, whatsapp: id.replace(/\D/g, '') || '1' }, NOW);
  return { ...o, id, status };
}

test('scontrino finale: provvisoria sul prepagato, reale con il 20% sull extra', () => {
  const o = philipps('ORD-1', 'paid', 64000);
  const st = emptyPrCommissionState();
  let r = resolveOrderPrCommission(o, st);
  assert.equal(r.partnerId, 'sammy');
  assert.equal(r.commissionCents, 12800);
  st.orders[o.id] = { actualSpendCents: 118200, updatedAt: NOW.toISOString() };
  r = resolveOrderPrCommission(o, st);
  assert.equal(r.provisionalCommissionCents, 12800);
  assert.equal(r.extraSpendCents, 54200);
  assert.equal(r.extraCommissionCents, 10840);
  assert.equal(r.commissionCents, 23640);
});

test('fee rimborsata: con lo scontrino la commissione conta lo stesso', () => {
  const o = { ...philipps('ORD-2', 'cancelled', 0), paidAt: '2026-12-03T12:00:00Z' };
  const st = emptyPrCommissionState();
  assert.equal(summarizePrCommissions([o], st).rows.length, 0);
  st.orders[o.id] = { actualSpendCents: 27700, updatedAt: NOW.toISOString() };
  const s = summarizePrCommissions([o], st);
  assert.equal(s.rows.length, 1);
  assert.equal(s.rows[0].commissionCents, 5540);
  assert.equal(s.finalBillCount, 1);
});

test('versamenti parziali del locale', () => {
  const o = philipps('ORD-3', 'paid', 100000);
  const st = emptyPrCommissionState();
  st.orders[o.id] = { receivedCents: 5000, collectedAt: '2026-12-15T12:00:00Z', updatedAt: NOW.toISOString() };
  const s = summarizePrCommissions([o], st);
  assert.equal(s.collectedCents, 5000);
  assert.equal(s.toCollectCents, 15000);
  assert.equal(s.rows[0].collectedAt, '2026-12-15T12:00:00Z');
});
