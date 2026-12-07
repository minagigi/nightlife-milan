import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import {
  SINGLE_PASS_SKUS,
  getSkuFeeRate,
  computeSinglePassPrice,
  validateCarlsbergKidsCart,
} from '../lib/single-pass/catalog';
import { formatCartValidationError35, SINGLE_PASS_COPY_35 } from '../lib/single-pass/i18n35';
import { localizeSinglePassSku } from '../lib/single-pass/i18n35Packs';
import { getVoyaNyeContent } from '../lib/capodanno/voya35';
import { getAlessandroMountainNyeContent } from '../lib/capodanno/alessandroMountainNye35';

// Luigi, 8 dic 2026: Capodanno Voya, bambini fino a 11 anni inclusi a 100 € con menu bambini standard,
// menu indicativo con la stessa dicitura del Super G Meraviglioso, acquistabile online e nel carrello.
const kids = SINGLE_PASS_SKUS.find((s) => s.id === 'voya-nye-kids-u11-100');
const adult = SINGLE_PASS_SKUS.find((s) => s.id === 'voya-nye-gala-dinner');

test('Voya kids SKU: 100 € (+20% fee at checkout) next to the 300 € adult dinner', () => {
  assert.ok(kids && adult);
  assert.equal(kids.venueId, 'voya');
  assert.equal(kids.basePriceCents, 10000);
  assert.equal(adult.basePriceCents, 30000);
  const p = computeSinglePassPrice(kids.basePriceCents, 1, getSkuFeeRate(kids, 'venue'));
  assert.equal(p.unitTotalCents, Math.round(10000 * (1 + getSkuFeeRate(adult, 'venue'))));
  assert.match(kids.titleIt, /11 anni inclusi/);
});

test('Voya kids need at least 1 adult in the cart', () => {
  assert.ok(kids && adult);
  const solo = validateCarlsbergKidsCart([{ sku: kids, quantity: 2 }]);
  assert.equal(solo.ok, false);
  if (!solo.ok) assert.equal(solo.errorCode, 'VOYA_KIDS_REQUIRES_ADULT');
  assert.equal(validateCarlsbergKidsCart([{ sku: adult, quantity: 2 }, { sku: kids, quantity: 1 }]).ok, true);
  for (const loc of ALL_35_LOCALES) {
    const msg = formatCartValidationError35(loc, 'VOYA_KIDS_REQUIRES_ADULT');
    assert.match(msg, /100/, loc);
    assert.match(msg, /300/, loc);
  }
});

test('Voya NYE page: kids tier and kids menu with the Super G Meraviglioso disclaimer in 35 locales', () => {
  const titles = new Set<string>();
  for (const loc of ALL_35_LOCALES) {
    const c = getVoyaNyeContent(loc);
    assert.equal(c.tiers.length, 2, loc);
    assert.match(c.tiers[1].price, /100/, loc);
    assert.match(c.tiers[1].label, /11/, loc);
    const menu = c.menus?.find((m) => m.id === 'voya-nye-kids-100');
    assert.ok(menu, loc);
    assert.equal(menu.courses.length, 5, loc);
    const sg = getAlessandroMountainNyeContent('capodanno-super-g-madonna-di-campiglio', loc);
    const disc = sg?.menus?.find((m) => m.id.includes('esempio'))?.subtitle;
    assert.ok(disc, loc);
    assert.equal(menu.subtitle, disc, loc);
    assert.ok(c.tiers[1].details.includes(disc), loc);
    const t = localizeSinglePassSku(kids!, loc, SINGLE_PASS_COPY_35[loc], 'Voya').title;
    const ta = localizeSinglePassSku(adult!, loc, SINGLE_PASS_COPY_35[loc], 'Voya').title;
    assert.notEqual(t, ta, loc);
    titles.add(t);
  }
  assert.ok(titles.size >= 30);
});
