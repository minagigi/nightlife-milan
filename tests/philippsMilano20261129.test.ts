import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import { getCapodannoEventBySlug } from '../lib/capodannoEvents';
import { getCapodannoLocalizedEventContent } from '../lib/capodanno/i18n';
import { getPaymentTerms35 } from '../lib/capodanno/paymentTerms35';
import {
  PHILIPPS_NYE_MENU_IMAGES_4X5,
  getPhilippsSkuLocalized35,
} from '../lib/capodanno/philipps35';
import {
  PHILIPPS_MENU_SECTIONS_2026,
  PHILIPPS_MENU_SHEET_IMAGES_4X5,
  getPhilippsMenuUi35,
} from '../lib/philippsMenu35';
import { venuesData } from '../lib/venuesData';
import {
  STOREFRONT_VENUES,
  VENUE_BY_ID,
  computeSinglePassPrice,
  getSkuFeeRate,
  getSkusForVenue,
  getVenueIdByEventSlug,
  isConfirmedCapodannoSlug,
} from '../lib/single-pass/catalog';

const REPO_ROOT = path.resolve(__dirname, '..');

const FORBIDDEN_RE =
  /\bstripe\b|diritti di prenotazione|bonific|bank\s*transfer|virement|überweisung|uberweisung|transferencia|\biban\b|\bswift\b|it23e0844|icraitrrcar|miproject|philippsclub|plein\.com|philippsmilano|65563/i;

test("Philipp's Milano C11 NYE 2027 Full Integration: 35 locales, 12 SKUs (+20%, incl. 350 EUR Dinner Placee), 3 NYE Menu Cards, Official Flyer 4:5 & Zero Bonifici/Philipp's Contacts", () => {
  assert.equal(STOREFRONT_VENUES.length, 8, 'STOREFRONT_VENUES must stay strictly at 8 IDs');
  assert.equal(isConfirmedCapodannoSlug('capodanno-philipps-milano'), true);
  assert.equal(getVenueIdByEventSlug('capodanno-philipps-milano'), 'philipps-milano');

  const vSpec = VENUE_BY_ID['philipps-milano'];
  assert.ok(vSpec, 'Missing philipps-milano in VENUE_BY_ID');
  assert.equal(vSpec.recommendedMinAge, 25, 'Minimum entry age must be 25 per official Terms & Conditions');

  const pubVenue = venuesData.find((v) => v.id === 'v-philipps');
  assert.ok(pubVenue, 'Missing v-philipps in mockVenues');
  assert.deepEqual(pubVenue.sameAs ?? [], [], 'v-philipps must expose zero external Philipp Plein / club URLs');
  assert.equal(FORBIDDEN_RE.test(JSON.stringify(pubVenue)), false, 'Forbidden club contact/URL in v-philipps');

  const ev = getCapodannoEventBySlug('capodanno-philipps-milano');
  assert.ok(ev, 'Missing capodanno-philipps-milano event');
  assert.equal(ev.priceFromEur, 70);
  assert.ok(JSON.stringify(ev).includes('350'), 'capodannoEvents entry must include 350 EUR Dinner Placee');
  assert.ok(JSON.stringify(ev).includes('23:30'), 'capodannoEvents entry must reflect 23:30 Brindisi entry');
  assert.equal(FORBIDDEN_RE.test(JSON.stringify(ev)), false, 'Forbidden term found in capodannoEvents entry');

  const skus = getSkusForVenue('philipps-milano');
  assert.equal(skus.length, 12, 'Expected all 12 priced NYE 2027 SKUs (including 350 EUR Dinner Placee) for philipps-milano');

  const expectedCents: Record<string, [number, number, string]> = {
    'philipps-nye-new-year-70': [7000, 1, '00:30'],
    'philipps-nye-brindisi-100': [10000, 1, '23:30'],
    'philipps-nye-dinner-placee-350': [35000, 1, '20:00'],
    'philipps-nye-grand-gala-silver-1000': [100000, 2, '20:00'],
    'philipps-nye-grand-gala-gold-1500': [150000, 2, '20:00'],
    'philipps-nye-grand-gala-platinum-2500': [250000, 2, '20:00'],
    'philipps-nye-table-basic-4p-1000': [100000, 4, '00:30'],
    'philipps-nye-table-premium-4p-1500': [150000, 4, '00:30'],
    'philipps-nye-table-classic-8p-2000': [200000, 8, '00:30'],
    'philipps-nye-table-deluxe-8p-3000': [300000, 8, '00:30'],
    'philipps-nye-table-vip-stage-4p-5000': [500000, 4, '00:30'],
    'philipps-nye-table-vip-stage-8p-10000': [1000000, 8, '00:30'],
  };

  for (const sku of skus) {
    const exp = expectedCents[sku.id];
    assert.ok(exp, `Unexpected SKU id: ${sku.id}`);
    assert.equal(sku.basePriceCents, exp[0]);
    assert.equal(sku.guestsPerUnit, exp[1]);
    assert.equal(sku.arrivalTime, exp[2]);
    assert.equal(getSkuFeeRate(sku, 'venue'), 0.2);
    const br = computeSinglePassPrice(sku.basePriceCents, 1, getSkuFeeRate(sku, 'venue'));
    assert.equal(br.unitTotalCents, Math.round(exp[0] * 1.2));
    assert.equal(FORBIDDEN_RE.test(JSON.stringify(sku)), false, `Forbidden term in SKU ${sku.id}`);
  }

  assert.equal(PHILIPPS_MENU_SECTIONS_2026.length, 9, 'Expected 9 A la Carte menu sections');
  const totalDishes = PHILIPPS_MENU_SECTIONS_2026.reduce((acc, s) => acc + s.items.length, 0);
  assert.ok(totalDishes >= 38, `Expected >= 38 verified dishes, got ${totalDishes}`);

  for (const rel of [
    '/images/events/capodanno-2027-posters/capodanno-philipps-milano.webp',
    '/images/events/cards-4x5/capodanno-2027-posters/capodanno-philipps-milano.webp',
    ...PHILIPPS_NYE_MENU_IMAGES_4X5,
    ...PHILIPPS_MENU_SHEET_IMAGES_4X5,
  ]) {
    const abs = path.join(REPO_ROOT, 'public', rel.replace(/^\/+/, ''));
    assert.ok(fs.existsSync(abs), `Missing media asset: ${abs}`);
    assert.ok(fs.statSync(abs).size <= 290 * 1024, `Media asset exceeds 290 KB: ${abs}`);
  }

  const manifest = JSON.parse(
    fs.readFileSync(path.join(REPO_ROOT, 'lib/LOCANDINE-EVENTI-MANIFEST.json'), 'utf8'),
  );
  const posterEntry = manifest.entries['capodanno-2027-posters/capodanno-philipps-milano.webp'];
  assert.ok(posterEntry, 'Missing capodanno-philipps-milano.webp in LOCANDINE-EVENTI-MANIFEST.json');
  assert.equal(posterEntry.source_kind, 'official_flyer');

  for (const loc of ALL_35_LOCALES) {
    const c = getCapodannoLocalizedEventContent(ev, loc);
    assert.equal(c.tiers.length, 12, `Expected 12 tiers in ${loc}`);
    assert.ok(c.menus && c.menus.length === 3, `Expected 3 official NYE menu/formula cards in ${loc}`);
    assert.ok(c.menusHeading && c.menusHeading.length > 8, `Missing localized menusHeading in ${loc}`);
    if (loc !== 'en') {
      assert.notEqual(
        c.menusHeading,
        getCapodannoLocalizedEventContent(ev, 'en').menusHeading,
        `English fallback menusHeading in ${loc}`,
      );
    }
    const rawC = JSON.stringify(c);
    assert.equal(rawC.includes('\u2014'), false, `Em-dash in NYE content (${loc})`);
    assert.ok(rawC.includes('350'), `Missing 350 EUR Dinner Placee in ${loc}`);
    assert.ok(rawC.includes('Dom Pérignon Vintage 2018'), `Missing Dom Perignon Vintage 2018 in ${loc}`);
    assert.ok(rawC.includes('Eduardo Moles'), `Missing Executive Chef Eduardo Moles in ${loc}`);
    assert.equal(FORBIDDEN_RE.test(rawC), false, `Forbidden term in NYE content (${loc})`);

    const mUi = getPhilippsMenuUi35(loc);
    const rawM = JSON.stringify(mUi);
    assert.equal(rawM.includes('\u2014'), false, `Em-dash in Menu UI (${loc})`);
    assert.equal(FORBIDDEN_RE.test(rawM), false, `Forbidden term in Menu UI (${loc})`);

    const pt = getPaymentTerms35(loc, { excludeBankTransfer: true });
    assert.equal(FORBIDDEN_RE.test(JSON.stringify(pt)), false, `Forbidden bank-transfer term in paymentTerms35 (${loc})`);

    for (const sku of skus) {
      const locSku = getPhilippsSkuLocalized35(sku.id, loc);
      assert.ok(locSku, `Missing localized SKU ${sku.id} in ${loc}`);
      assert.equal(FORBIDDEN_RE.test(JSON.stringify(locSku)), false, `Forbidden term in localized SKU ${sku.id} (${loc})`);
    }
  }
});
