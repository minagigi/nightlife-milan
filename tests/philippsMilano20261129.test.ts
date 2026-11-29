import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import { getCapodannoEventBySlug } from '../lib/capodannoEvents';
import { getCapodannoLocalizedEventContent } from '../lib/capodanno/i18n';
import { getPaymentTerms35 } from '../lib/capodanno/paymentTerms35';
import { getPhilippsSkuLocalized35 } from '../lib/capodanno/philipps35';
import {
  PHILIPPS_MENU_SECTIONS_2026,
  PHILIPPS_MENU_SHEET_IMAGES_4X5,
  getPhilippsMenuUi35,
} from '../lib/philippsMenu35';
import {
  STOREFRONT_VENUES,
  computeSinglePassPrice,
  getSkuFeeRate,
  getSkusForVenue,
  getVenueIdByEventSlug,
  isConfirmedCapodannoSlug,
} from '../lib/single-pass/catalog';

const REPO_ROOT = path.resolve(__dirname, '..');

const FORBIDDEN_RE =
  /\bstripe\b|diritti di prenotazione|bonific|bank\s*transfer|virement|überweisung|uberweisung|transferencia|it23e0844|miproject|milan@philippsclub\.com/i;

test("Philipp's Milano NYE 2027 & Restaurant Menu: 35 locales, 11 SKUs (+20%), 9 menu sections, 4:5 assets & strict zero bonifico/Stripe", () => {
  assert.equal(STOREFRONT_VENUES.length, 8, 'STOREFRONT_VENUES must stay strictly at 8 IDs');
  assert.equal(isConfirmedCapodannoSlug('capodanno-philipps-milano'), true);
  assert.equal(getVenueIdByEventSlug('capodanno-philipps-milano'), 'philipps-milano');

  const ev = getCapodannoEventBySlug('capodanno-philipps-milano');
  assert.ok(ev, 'Missing capodanno-philipps-milano event');
  assert.equal(ev.priceFromEur, 70);
  assert.equal(FORBIDDEN_RE.test(JSON.stringify(ev)), false, 'Forbidden term found in capodannoEvents entry');

  const skus = getSkusForVenue('philipps-milano');
  assert.equal(skus.length, 11, 'Expected all 11 priced NYE 2027 SKUs for philipps-milano');

  const expectedCents: Record<string, [number, number]> = {
    'philipps-nye-new-year-70': [7000, 1],
    'philipps-nye-brindisi-100': [10000, 1],
    'philipps-nye-grand-gala-silver-1000': [100000, 2],
    'philipps-nye-grand-gala-gold-1500': [150000, 2],
    'philipps-nye-grand-gala-platinum-2500': [250000, 2],
    'philipps-nye-table-basic-4p-1000': [100000, 4],
    'philipps-nye-table-premium-4p-1500': [150000, 4],
    'philipps-nye-table-classic-8p-2000': [200000, 8],
    'philipps-nye-table-deluxe-8p-3000': [300000, 8],
    'philipps-nye-table-vip-stage-4p-5000': [500000, 4],
    'philipps-nye-table-vip-stage-8p-10000': [1000000, 8],
  };

  for (const sku of skus) {
    const exp = expectedCents[sku.id];
    assert.ok(exp, `Unexpected SKU id: ${sku.id}`);
    assert.equal(sku.basePriceCents, exp[0]);
    assert.equal(sku.guestsPerUnit, exp[1]);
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
    ...PHILIPPS_MENU_SHEET_IMAGES_4X5,
  ]) {
    const abs = path.join(REPO_ROOT, 'public', rel.replace(/^\/+/, ''));
    assert.ok(fs.existsSync(abs), `Missing media asset: ${abs}`);
    assert.ok(fs.statSync(abs).size <= 290 * 1024, `Media asset exceeds 290 KB: ${abs}`);
  }

  for (const loc of ALL_35_LOCALES) {
    const c = getCapodannoLocalizedEventContent(ev, loc);
    assert.equal(c.tiers.length, 12, `Expected 12 tiers (including Dinner Placee) in ${loc}`);
    const rawC = JSON.stringify(c);
    assert.equal(rawC.includes('\u2014'), false, `Em-dash in NYE content (${loc})`);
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
