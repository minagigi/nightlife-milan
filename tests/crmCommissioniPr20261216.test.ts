// 16 dic 2026: commissioni PR per referente, incassata sì/no, profitto totale.
import assert from 'node:assert/strict';
import test from 'node:test';
import type { SinglePassOrder } from '../lib/single-pass/types';
import {
  computeTotalProfit,
  defaultPartnerForVenue,
  emptyPrCommissionState,
  normalizePrCommissionState,
  parsePrEurToCents,
  parsePrPct,
  resolveOrderPrCommission,
  summarizePrCommissions,
} from '../lib/crmPrCommissions';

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

function venueOrder(id: string, venueName: string, baseEuro: number, over: Partial<SinglePassOrder> = {}): SinglePassOrder {
  const base = makeOrder(id);
  const fee = Math.round(baseEuro * 20);
  return makeOrder(id, {
    items: [{ ...base.items[0], venueId: 'club-event' as never, venueName, title: venueName, lineBaseCents: baseEuro * 100, lineFeeCents: fee, lineTotalCents: baseEuro * 100 + fee }],
    operational: { venueName } as never,
    subtotalBaseCents: baseEuro * 100,
    feeCents: fee,
    totalCents: baseEuro * 100 + fee,
    ...over,
  });
}

test('referenti predefiniti dei locali', () => {
  assert.equal(defaultPartnerForVenue('super-g-cortina', 'Super G Cortina (Faloria)'), 'superg');
  assert.equal(defaultPartnerForVenue('super-g-cervinia', 'Super G Cervinia'), 'superg');
  assert.equal(defaultPartnerForVenue('philipps-milano', "Philipp's Milano"), 'sammy');
  assert.equal(defaultPartnerForVenue('nome-grand-gala-gold-package', 'Grand Gala Gold package'), 'sammy');
  assert.equal(defaultPartnerForVenue('voya', 'Voya Rooftop'), 'voya');
  assert.equal(defaultPartnerForVenue('the-club', 'The Club Milano'), 'conti');
  assert.equal(defaultPartnerForVenue('zangola-club', 'Zangola Club (Super G)'), 'conti');
  assert.equal(defaultPartnerForVenue('repvblic', 'Repvblic Milano'), 'axel');
  assert.equal(defaultPartnerForVenue('justme', 'Just Me Milano'), 'axel');
  assert.equal(defaultPartnerForVenue('carlsberg-ol', 'Carlsberg Øl Milano'), 'axel');
  assert.equal(defaultPartnerForVenue('il-marchese', 'Il Marchese'), 'axel');
  assert.equal(defaultPartnerForVenue('bobino', 'Bobino Milano'), 'axel');
  assert.equal(defaultPartnerForVenue('the-dome', 'The Dome Milano'), null);
  assert.equal(defaultPartnerForVenue('radio-rooftop', 'Radio Rooftop Milano'), null);
  assert.equal(defaultPartnerForVenue('terrazza-gallia', 'Terrazza Gallia'), null);
});

test('tavolo 1.000 € al Super G: 15% = 150 €', () => {
  const r = resolveOrderPrCommission(venueOrder('SG1', 'SUPER G CORTINA', 1000), emptyPrCommissionState());
  assert.equal(r.venueKey, 'super-g-cortina');
  assert.equal(r.partnerId, 'superg');
  assert.equal(r.ratePct, 15);
  assert.equal(r.baseCents, 100000);
  assert.equal(r.commissionCents, 15000);
  assert.equal(r.collected, false);
});

test('percentuali: Axel 20, Conti 20, Sammy 20, Voya 10', () => {
  const s = emptyPrCommissionState();
  assert.equal(resolveOrderPrCommission(venueOrder('A1', 'Pineta Milano', 500), s).commissionCents, 10000);
  assert.equal(resolveOrderPrCommission(venueOrder('C1', 'THE CLUB MILANO', 500), s).commissionCents, 10000);
  assert.equal(resolveOrderPrCommission(venueOrder('S1', "PHILIPP'S", 640), s).commissionCents, 12800);
  assert.equal(resolveOrderPrCommission(venueOrder('V1', 'VOYA', 600), s).commissionCents, 6000);
});

test('locale senza accordo: nessuna commissione, finché non si sceglie il referente del locale', () => {
  const order = venueOrder('X1', 'THE DOME MILANO', 375);
  const s = emptyPrCommissionState();
  const before = summarizePrCommissions([order], s);
  assert.equal(before.rows.length, 0);
  assert.equal(before.unassignedRows.length, 1);
  assert.equal(before.totalCommissionCents, 0);
  s.venuePartners['the-dome'] = 'axel';
  const after = summarizePrCommissions([order], s);
  assert.equal(after.rows.length, 1);
  assert.equal(after.rows[0].partnerSource, 'locale');
  assert.equal(after.totalCommissionCents, 7500);
});

test('scelte a mano sull\'ordine: referente, percentuale, base; nessuna commissione', () => {
  const order = venueOrder('M1', 'SUPER G CORTINA', 1000);
  const s = emptyPrCommissionState();
  s.orders.M1 = { ratePct: 12.5, baseCents: 200000, updatedAt: 'x' };
  const r = resolveOrderPrCommission(order, s);
  assert.equal(r.commissionCents, 25000);
  assert.ok(r.rateIsCustom && r.baseIsCustom);
  s.orders.M1 = { partnerId: 'none', updatedAt: 'x' };
  const none = resolveOrderPrCommission(order, s);
  assert.equal(none.partnerId, null);
  assert.equal(none.commissionCents, 0);
  s.orders.M1 = { partnerId: 'voya', updatedAt: 'x' };
  assert.equal(resolveOrderPrCommission(order, s).commissionCents, 10000);
});

test('incassata sì/no e totali per referente', () => {
  const orders = [venueOrder('SG1', 'SUPER G CORTINA', 1000), venueOrder('SG2', 'Super G Cervinia', 1250), venueOrder('V1', 'VOYA', 600)];
  const s = emptyPrCommissionState();
  s.orders.SG1 = { collected: true, collectedAt: '2026-12-16T10:00:00.000Z', updatedAt: 'x' };
  const sum = summarizePrCommissions(orders, s);
  assert.equal(sum.totalCommissionCents, 15000 + 18750 + 6000);
  assert.equal(sum.collectedCents, 15000);
  assert.equal(sum.toCollectCents, 18750 + 6000);
  const sg = sum.byPartner.find((p) => p.partnerId === 'superg')!;
  assert.equal(sg.ordersCount, 2);
  assert.equal(sg.collectedCents, 15000);
  assert.equal(sg.toCollectCents, 18750);
});

test('solo prenotazione: base da inserire, poi commissione sulla base scritta', () => {
  const order = venueOrder('R1', "PHILIPP'S MILANO", 0, {
    subtotalBaseCents: 0,
    feeCents: 6000,
    totalCents: 6000,
    fulfillment: { status: 'non_richiesto', workMode: 'solo_prenotazione', updatedAt: 'x' } as never,
  });
  const s = emptyPrCommissionState();
  const r = resolveOrderPrCommission(order, s);
  assert.equal(r.partnerId, 'sammy');
  assert.equal(r.needsBase, true);
  assert.equal(r.commissionCents, 0);
  s.orders.R1 = { baseCents: 128000, updatedAt: 'x' };
  const r2 = resolveOrderPrCommission(order, s);
  assert.equal(r2.needsBase, false);
  assert.equal(r2.commissionCents, 25600);
});

test('ordini non pagati o rimborsati del tutto non contano', () => {
  const s = emptyPrCommissionState();
  const unpaid = venueOrder('U1', 'SUPER G CORTINA', 1000, { status: 'awaiting_payment' as never, paidAt: null });
  const refunded = venueOrder('U2', 'SUPER G CORTINA', 1000, { stripe: { refundedCents: 120000 } as never });
  assert.equal(summarizePrCommissions([unpaid, refunded], s).rows.length, 0);
});

test('profitto totale = fee concierge + commissioni PR − fee Stripe', () => {
  const p = computeTotalProfit(
    { totalGrossAgencyFeeEurCents: 100000, totalStripeFeeEurCents: 8000 },
    { totalCommissionCents: 40000, collectedCents: 15000, toCollectCents: 25000 },
  );
  assert.equal(p.totalProfitCents, 132000);
  assert.equal(p.profitCollectedCents, 107000);
  assert.equal(p.prToCollectCents, 25000);
});

test('stato letto dal file: scarta valori non validi', () => {
  const s = normalizePrCommissionState({ venuePartners: { a: 'axel', b: 'hacker', c: 'none' }, orders: { X: { collected: true } }, updatedAt: 5 });
  assert.deepEqual(s.venuePartners, { a: 'axel', c: 'none' });
  assert.equal(s.orders.X.collected, true);
  assert.equal(s.updatedAt, null);
  assert.deepEqual(normalizePrCommissionState('rotto'), emptyPrCommissionState());
});

test('importi e percentuali scritti a mano', () => {
  assert.equal(parsePrEurToCents('1.000'), 100000);
  assert.equal(parsePrEurToCents('150,50 €'), 15050);
  assert.equal(parsePrEurToCents('abc'), null);
  assert.equal(parsePrPct('12,5%'), 12.5);
  assert.equal(parsePrPct('120'), null);
});
