// 16 dic 2026: pagamenti parziali al locale, pagato e rimanente.
import assert from 'node:assert/strict';
import test from 'node:test';
import type { SinglePassOrder } from '../lib/single-pass/types';
import { resolveOrderVenuePayout, summarizeVenuePayouts } from '../lib/crmVenuePayout';

function makeOrder(id: string, over: Partial<SinglePassOrder> = {}): SinglePassOrder {
  return {
    id,
    accessPin: 'PIN999',
    memberId: 'mbr_venue_test',
    status: 'paid',
    createdAt: '2026-12-13T10:00:00.000Z',
    updatedAt: '2026-12-13T10:05:00.000Z',
    paidAt: '2026-12-13T10:05:00.000Z',
    locale: 'it',
    customer: {
      fullName: 'Marco Rossi',
      email: 'marco.rossi@gmail.com',
      whatsapp: '+393409991122',
      age: 32,
      spokenLanguages: ['Italiano'],
    },
    items: [
      {
        skuId: 'justme-nye-dinner',
        venueId: 'justme',
        venueName: 'Just Me Milano',
        eventSlug: 'capodanno-justme-milano-torre-branca',
        category: 'club-entry',
        title: 'Gran Cenone',
        arrivalTime: '20:30',
        guestsPerUnit: 1,
        totalGuests: 2,
        unitBaseCents: 25000,
        unitFeeCents: 5000,
        unitTotalCents: 30000,
        feeRate: 0.2,
        quantity: 2,
        lineBaseCents: 50000,
        lineFeeCents: 10000,
        lineTotalCents: 60000,
        eventDate: '2026-12-31',
      },
    ],
    totalHeadcount: 2,
    subtotalBaseCents: 50000,
    feeRate: 0.2,
    feeCents: 10000,
    totalCents: 60000,
    currency: 'eur',
    presentmentCurrency: 'EUR',
    presentmentSubtotalMinor: 50000,
    presentmentFeeMinor: 10000,
    presentmentTotalMinor: 60000,
    fxRate: 1,
    fxTimestamp: '2026-12-13T10:00:00.000Z',
    stripeSessionId: 'cs_test_1',
    stripePaymentIntentId: 'pi_test_1',
    stripeCheckoutUrl: null,
    whatsappGroupInviteUrl: null,
    confirmationEmailSentAt: '2026-12-13T10:05:10.000Z',
    emailDeliveryError: null,
    salesSource: 'website_checkout',
    whatsappGroupStatus: 'scheduled_dec_20',
    ...over,
  } as SinglePassOrder;
}

const pp = (id: string, euro: number, paidAt: string) => ({ id, amountCents: euro * 100, paidAt, createdAt: paidAt });

test('nessun parziale: tutto rimanente', () => {
  const r = resolveOrderVenuePayout(makeOrder('A'));
  assert.equal(r.status, 'to_pay');
  assert.equal(r.paidSoFarCents, 0);
  assert.equal(r.remainingCents, 50000);
});

test('parziale: pagato e rimanente, ordine resta da pagare', () => {
  const o = makeOrder('B', { fulfillment: { status: 'da_acquistare', updatedAt: '2026-12-16T09:00:00.000Z', venuePartialPayments: [pp('p1', 200, '2026-12-16T09:00:00.000Z')] } });
  const r = resolveOrderVenuePayout(o);
  assert.equal(r.status, 'to_pay');
  assert.equal(r.paidSoFarCents, 20000);
  assert.equal(r.remainingCents, 30000);
  const s = summarizeVenuePayouts([o]);
  assert.equal(s.toPayCents, 30000);
  assert.equal(s.paidCents, 20000);
  assert.equal(s.byVenue[0].orders[0].remainingCents, 30000);
  assert.equal(s.byVenue[0].orders[0].paidSoFarCents, 20000);
});

test('parziali che coprono la quota saldano da soli', () => {
  const o = makeOrder('C', { fulfillment: { status: 'da_acquistare', updatedAt: '2026-12-16T09:00:00.000Z', venuePartialPayments: [pp('p1', 200, '2026-12-15T09:00:00.000Z'), pp('p2', 300, '2026-12-16T09:00:00.000Z')] } });
  const r = resolveOrderVenuePayout(o);
  assert.equal(r.status, 'paid');
  assert.equal(r.remainingCents, 0);
  assert.equal(r.paidAt, '2026-12-16T09:00:00.000Z');
});
