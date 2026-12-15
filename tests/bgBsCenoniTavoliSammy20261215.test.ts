import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BG_BS_LISTINI,
  BG_BS_LISTINO_CHECKED,
  BG_BS_LISTINO_LOCALES,
  bgBsItemName,
  bgBsListinoSummary,
  getBgBsListinoCopy35,
  getBgBsListinoForNight,
} from '../lib/bergamo-brescia/listini';
import {
  ADDON_REQUIRES_BASE_RULES,
  computeSinglePassPrice,
  getOfficialVenueSkus,
  getSkuFeeRate,
  getVenueIdByEventSlug,
  isConfirmedCapodannoSlug,
  resolveScheduledBasePriceCents,
  validateAddonRequiresBaseCart,
} from '../lib/single-pass/catalog';
import { getCapodannoEventBySlug } from '../lib/capodannoEvents';
import { getCapodannoLocalizedEventContent } from '../lib/capodanno/i18n';
import { getLottoALocationGallery } from '../lib/capodanno/locationGalleryLottoA';
import { enabledLocaleCodes } from '../lib/i18n/localeRegistry';

test('A1: zero 10-35 EUR single club-entry SKUs across all Bergamo & Brescia checkout venues', () => {
  const bgBsCheckoutSlugs = [
    'capodanno-vita-prive-brescia',
    'capodanno-capogiro-curno-bergamo',
    'capodanno-bergamo-setai-club-bobadilla',
    'capodanno-bergamo-bolgia-osio-sopra',
    'capodanno-number-one-brescia',
  ];

  for (const slug of bgBsCheckoutSlugs) {
    assert.ok(isConfirmedCapodannoSlug(slug), `${slug} must be confirmed for direct checkout`);
    const venueId = getVenueIdByEventSlug(slug);
    assert.ok(venueId, `${slug} must resolve to a SinglePassVenueId`);
    const skus = getOfficialVenueSkus(venueId);
    assert.ok(skus.length >= 2, `${slug} must expose at least 2 Cenone/Buffet/VIP Table SKUs`);
    for (const sku of skus) {
      assert.notEqual(sku.category, 'club-entry', `${sku.id} must not be a single club-entry ticket`);
      assert.ok(!sku.id.includes('-addon-'), `${sku.id} must not carry -addon- substring`);
      assert.ok((sku.guestsPerUnit ?? 0) >= 1, `${sku.id} must have guestsPerUnit >= 1`);
      const breakdown = computeSinglePassPrice(
        sku.basePriceCents,
        sku.minQuantityPerOrder || 1,
        getSkuFeeRate(sku, 'venue'),
      );
      assert.equal(
        breakdown.unitFeeCents,
        Math.round(breakdown.unitBaseCents * 0.2),
        `${sku.id} must apply 20% Concierge Service & Transaction Fees`,
      );
    }
  }

  // Bobadilla standalone table must pass validateAddonRequiresBaseCart on its own
  const bobadillaSkus = getOfficialVenueSkus('bobadilla');
  assert.deepEqual(
    bobadillaSkus.map((s) => s.id),
    ['bobadilla-gran-cenone', 'bobadilla-after-dinner-table-120'],
  );
  assert.equal(ADDON_REQUIRES_BASE_RULES['bobadilla-table-addon-120'], undefined);
  const tableOnly = bobadillaSkus.find((s) => s.id === 'bobadilla-after-dinner-table-120')!;
  assert.deepEqual(validateAddonRequiresBaseCart([{ sku: tableOnly, quantity: 1 }]), { ok: true });
});

test('A2: Capogiro priceSchedule switches cleanly from 45 EUR early-bird to 55 EUR on 2026-12-23T00:00:00+01:00', () => {
  const capogiroSkus = getOfficialVenueSkus('capogiro-bergamo');
  const buffet = capogiroSkus.find((s) => s.id === 'capogiro-bergamo-venue-buffet-club')!;
  assert.ok(buffet);
  assert.equal(
    resolveScheduledBasePriceCents(buffet, Date.parse('2026-12-22T23:59:59+01:00')),
    4500,
  );
  assert.equal(
    resolveScheduledBasePriceCents(buffet, Date.parse('2026-12-23T00:00:00+01:00')),
    5500,
  );

  // VITA Privé minQuantityPerOrder = 2 on both 160 EUR and 120 EUR Cenoni
  const vitaSkus = getOfficialVenueSkus('vita-prive-brescia');
  assert.equal(vitaSkus.length, 2);
  for (const s of vitaSkus) {
    assert.equal(s.minQuantityPerOrder, 2, `${s.id} requires minQuantityPerOrder: 2`);
  }
});

test('A2: Bolgia is unlocked from TBA_VENUES, galleries unlocked on Capogiro/VITA/Hype, and 35-locale listini complete', () => {
  assert.equal(BG_BS_LISTINO_CHECKED, '2026-12-15');

  const bolgiaEv = getCapodannoEventBySlug('capodanno-bergamo-bolgia-osio-sopra')!;
  assert.equal(bolgiaEv.priceFromEur, 100);
  for (const loc of ['it', 'en', 'fr', 'de', 'es', 'ar', 'zh'] as const) {
    const c = getCapodannoLocalizedEventContent(bolgiaEv, loc);
    assert.doesNotMatch(c.priceSummary, /non ancora annunciat|not yet announced/i);
  }

  for (const slug of [
    'capodanno-capogiro-curno-bergamo',
    'capodanno-vita-prive-brescia',
    'capodanno-hype-club-cortenuova-bergamo',
  ]) {
    const gal = getLottoALocationGallery(slug);
    assert.equal(gal.hideGallery, undefined, `${slug} gallery must not be hidden`);
    assert.equal(gal.customAssetKeys?.length, 4, `${slug} must have 4 verified gallery photos`);
  }

  // Verify VITA Privé, Qi Clubbing, and Hype Club listini across all 35 languages
  assert.ok(getBgBsListinoForNight('v-hype-club-bergamo', 'saturday'));
  assert.equal(getBgBsListinoForNight('v-hype-club-bergamo', 'friday'), null);
  assert.ok(BG_BS_LISTINI['v-vita-prive-brescia']);
  assert.ok(BG_BS_LISTINI['v-qi-clubbing-brescia']);

  for (const loc of enabledLocaleCodes) {
    assert.ok(BG_BS_LISTINO_LOCALES.includes(loc));
    const copy = getBgBsListinoCopy35(loc);
    for (const vid of ['v-vita-prive-brescia', 'v-qi-clubbing-brescia', 'v-hype-club-bergamo'] as const) {
      for (const grp of BG_BS_LISTINI[vid]!) {
        for (const cat of grp.categories) {
          for (const item of cat.items) {
            assert.ok(bgBsItemName(item, copy).trim().length > 2, `${vid} empty item in ${loc}`);
          }
        }
      }
      const summary = bgBsListinoSummary(vid, loc);
      assert.ok(summary && summary.length > 10, `${vid} missing summary in ${loc}`);
    }
  }
});
