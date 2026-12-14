import assert from 'node:assert/strict';
import test from 'node:test';
import { NextRequest } from 'next/server';
import { POST as checkoutRoutePost } from '../app/api/single-pass/checkout/route';
import { getStructuredOfficialVenuePricing35 } from '../lib/capodanno/officialVenuePricing35';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import {
  SINGLE_PASS_SKUS,
  SKU_BY_ID,
  computeSinglePassPrice,
  getDedicatedSinglePassSkus,
  getOfficialVenueSkus,
  getSkuFeeRate,
  getSkuMinQuantity,
  isSinglePassMiniGroupOrder,
  isStandalonePrivateTableSku,
} from '../lib/single-pass/catalog';
import {
  buildSinglePassOrderEmail,
  buildStaffActivationEmail,
} from '../lib/single-pass/email';
import {
  formatCartValidationError35,
  formatZeroGuestAddonBadge35,
  getSinglePassCopy,
  localizeSinglePassSku,
} from '../lib/single-pass/i18n35';
import type { SinglePassOrder } from '../lib/single-pass/types';

test('JustMe Milano official venue SKUs vs separate Single Pass SKUs are cleanly partitioned', () => {
  const official = getOfficialVenueSkus('justme');
  const dedicatedSp = getDedicatedSinglePassSkus('justme');

  assert.equal(official.length, 8, 'Expected 8 official private JustMe formulas');
  assert.equal(dedicatedSp.length, 5, 'Expected 5 separate Single Pass JustMe formulas');

  const expectedOfficial: Array<[string, number, number, number]> = [
    ['justme-venue-club-entry-80', 8000, 1, 1],
    ['justme-venue-gala-dinner-300', 30000, 1, 2],
    ['justme-venue-combo-dinner2-bronze-1000', 100000, 2, 1],
    ['justme-venue-combo-dinner2-silver-1200', 120000, 2, 1],
    ['justme-venue-table-bronze-600', 60000, 0, 1],
    ['justme-venue-table-silver-800', 80000, 0, 1],
    ['justme-venue-table-gold-3000', 300000, 0, 1],
    ['justme-venue-table-platinum-5000', 500000, 0, 1],
  ];

  for (const [id, cents, guests, minQty] of expectedOfficial) {
    const sku = SKU_BY_ID.get(id);
    assert.ok(sku, `Missing SKU ${id}`);
    assert.equal(sku.venueOfficialOnly, true);
    assert.equal(sku.basePriceCents, cents);
    assert.equal(sku.guestsPerUnit, guests);
    assert.equal(getSkuMinQuantity(sku), minQty);
    assert.equal(getSkuFeeRate(sku, 'venue'), 0.2);

    const price = computeSinglePassPrice(sku.basePriceCents, minQty, 0.2);
    assert.equal(price.lineBaseCents, cents * minQty);
    assert.equal(price.lineFeeCents, Math.round(cents * minQty * 0.2));

    // Must never leak into /single-pass storefront filter (!s.venueOfficialOnly)
    const storefrontPool = SINGLE_PASS_SKUS.filter((s) => !s.venueOfficialOnly);
    assert.equal(
      storefrontPool.some((s) => s.id === id),
      false,
      `${id} leaked into /single-pass storefront pool`,
    );
  }

  for (const spSku of dedicatedSp) {
    assert.equal(Boolean(spSku.venueOfficialOnly), false);
  }
});

test('Channel separation: venue orders vs dedicated Single Pass orders', () => {
  const nowIso = new Date().toISOString();
  const baseOrder: SinglePassOrder = {
    id: 'NLM-TEST-JM-01',
    accessPin: '123456',
    memberId: 'mbr_test_jm',
    createdAt: nowIso,
    updatedAt: nowIso,
    paidAt: nowIso,
    status: 'paid',
    locale: 'it',
    customer: {
      fullName: 'Marco Rossi',
      email: 'test@example.com',
      whatsapp: '+393401234567',
      age: 34,
      country: 'IT',
      spokenLanguages: ['Italiano'],
    },
    totalHeadcount: 1,
    currency: 'eur',
    presentmentCurrency: 'EUR',
    presentmentSubtotalMinor: 60000,
    presentmentFeeMinor: 12000,
    presentmentTotalMinor: 72000,
    fxRate: 1,
    fxTimestamp: nowIso,
    subtotalBaseCents: 60000,
    feeCents: 12000,
    totalCents: 72000,
    feeRate: 0.2,
    stripeSessionId: null,
    stripePaymentIntentId: 'pi_test_jm_01',
    stripeCheckoutUrl: null,
    whatsappGroupStatus: 'scheduled_dec_20',
    whatsappGroupInviteUrl: null,
    confirmationEmailSentAt: null,
    emailDeliveryError: null,
    items: [
      {
        skuId: 'justme-venue-table-bronze-600',
        venueId: 'justme',
        venueName: 'Just Me Milano (Torre Branca)',
        eventSlug: 'capodanno-justme-milano-torre-branca',
        category: 'vip-table-full',
        title: SKU_BY_ID.get('justme-venue-table-bronze-600')!.titleIt,
        arrivalTime: '23:30',
        guestsPerUnit: 0,
        quantity: 1,
        totalGuests: 0,
        channel: 'venue',
        feeRate: 0.2,
        unitBaseCents: 60000,
        unitFeeCents: 12000,
        unitTotalCents: 72000,
        lineBaseCents: 60000,
        lineFeeCents: 12000,
        lineTotalCents: 72000,
      },
    ],
  };

  assert.equal(isSinglePassMiniGroupOrder(baseOrder.items), false);
  const emailOut = buildSinglePassOrderEmail(baseOrder);
  const staffOut = buildStaffActivationEmail(baseOrder);
  assert.equal(emailOut.html.includes('Tavolo add-on'), false);
  assert.equal(staffOut.html.includes('Tavolo add-on'), false);
  assert.equal(staffOut.html.includes('Tavolo VIP privato'), true);

  const singlePassOrder: SinglePassOrder = {
    ...baseOrder,
    items: [
      {
        ...baseOrder.items[0],
        skuId: 'justme-all-night-gala-vip',
        category: 'all-night-combo',
        guestsPerUnit: 1,
        totalGuests: 1,
        channel: 'single-pass',
      },
    ],
  };
  assert.equal(isSinglePassMiniGroupOrder(singlePassOrder.items), true);
});

test('Checkout API enforces minQuantityPerOrder=2 on Gala Dinner and allows standalone VIP tables', async () => {
  const makeReq = (items: Array<{ skuId: string; quantity: number; channel: 'venue' | 'single-pass' }>) =>
    new NextRequest('https://nightlifemilan.com/api/single-pass/checkout', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        locale: 'it',
        currency: 'EUR',
        customerName: 'Marco Rossi',
        customerEmail: 'marco.rossi@example.com',
        customerWhatsApp: '+393401234567',
        customerAge: 35,
        countryCode: 'IT',
        spokenLanguages: ['Italiano'],
        acceptTerms: true,
        acceptPrivacy: true,
        acceptRefundPolicy: true,
        acceptMandate: true,
        items,
      }),
    });

  // 1) qty=1 on minQuantityPerOrder=2 Gala Dinner -> 400 MIN_QUANTITY_NOT_MET
  const resTooFew = await checkoutRoutePost(
    makeReq([{ skuId: 'justme-venue-gala-dinner-300', quantity: 1, channel: 'venue' }]),
  );
  assert.equal(resTooFew.status, 400);
  const bodyTooFew = (await resTooFew.json()) as { code?: string };
  assert.equal(bodyTooFew.code, 'MIN_QUANTITY_NOT_MET');

  // 2) Standalone private VIP table (guestsPerUnit=0) must NOT fail with TABLE_REQUIRES_FORMULA
  assert.equal(isStandalonePrivateTableSku(SKU_BY_ID.get('justme-venue-table-bronze-600')!), true);
  const terrazzaAddon = SINGLE_PASS_SKUS.find((s) => Boolean(s.tableAddon));
  assert.ok(terrazzaAddon, 'Expected Terrazza tableAddon SKU in catalog');
  assert.equal(isStandalonePrivateTableSku(terrazzaAddon), false);

  const resTable = await checkoutRoutePost(
    makeReq([{ skuId: 'justme-venue-table-bronze-600', quantity: 1, channel: 'venue' }]),
  );
  const bodyTable = (await resTable.json()) as { code?: string };
  assert.notEqual(
    bodyTable.code,
    'TABLE_REQUIRES_FORMULA',
    'Standalone private VIP table must never fail with TABLE_REQUIRES_FORMULA',
  );
  assert.notEqual(bodyTable.code, 'MIN_QUANTITY_NOT_MET');
});

test('35-language structured official pricing & SKU titles parity + scope isolation', () => {
  assert.equal(getStructuredOfficialVenuePricing35('capodanno-aria-club-milano', 'it'), null);
  assert.equal(getStructuredOfficialVenuePricing35('capodanno-hollywood-milano', 'en'), null);

  for (const loc of ALL_35_LOCALES) {
    const pack = getStructuredOfficialVenuePricing35('capodanno-justme-milano-torre-branca', loc);
    assert.ok(pack, `Missing structured JustMe pricing pack for locale ${loc}`);
    assert.equal(pack.officialFormulas.length, 8);
    assert.ok(pack.dedicatedSinglePass, `Missing dedicatedSinglePass on JustMe for ${loc}`);
    assert.equal(pack.dedicatedSinglePass.cards.length, 5);
    assert.equal(pack.feePanel.points.length, 3);
    assert.equal(pack.conciergePanel.points.length, 3);
    assert.equal(pack.dedicatedSinglePass.pillars.length, 4);

    const blob = JSON.stringify(pack);
    assert.equal(blob.includes('!'), false, `Exclamation mark found in ${loc}`);
    assert.equal(blob.includes('\u2014'), false, `Em-dash found in ${loc}`);
    assert.equal(/\bxceed/i.test(blob), false, `Forbidden xceed token in ${loc}`);
    assert.equal(/\bstripe\b/i.test(blob), false, `Forbidden stripe token in ${loc}`);

    const badge = formatZeroGuestAddonBadge35(loc, 'justme', 'vip-table-full');
    assert.equal(
      badge.toLowerCase().includes('terrazza'),
      false,
      `Badge leaked Terrazza wording in ${loc}: ${badge}`,
    );

    const minErr = formatCartValidationError35(loc, 'MIN_QUANTITY_NOT_MET:2');
    assert.ok(minErr.length > 20, `MIN_QUANTITY_NOT_MET message too short in ${loc}`);
    if (loc !== 'en') {
      assert.notEqual(
        minErr,
        formatCartValidationError35('en', 'MIN_QUANTITY_NOT_MET:2'),
        `English fallback on MIN_QUANTITY_NOT_MET in ${loc}`,
      );
    }

    const copy = getSinglePassCopy(loc);
    for (const f of pack.officialFormulas) {
      const sku = SKU_BY_ID.get(f.skuId);
      assert.ok(sku, `Missing official SKU ${f.skuId} in SKU_BY_ID`);
      const localizedSku = localizeSinglePassSku(sku, loc, copy, 'JustMe Milano');
      assert.ok(localizedSku.title.length > 10, `Empty SKU title for ${f.skuId} in ${loc}`);
      assert.ok(localizedSku.description.length > 15, `Empty SKU desc for ${f.skuId} in ${loc}`);
    }
    for (const c of pack.dedicatedSinglePass.cards) {
      const spSku = SKU_BY_ID.get(c.skuId);
      assert.ok(spSku, `Missing dedicated Single Pass SKU ${c.skuId} in SKU_BY_ID`);
    }
  }
});
