import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ADDON_REQUIRES_BASE_RULES,
  SKU_BY_ID,
  getSkusForVenue,
  resolveCatalogSku,
  validateAddonRequiresBaseCart,
} from '../lib/single-pass/catalog';
import { formatCartValidationError35 } from '../lib/single-pass/i18n35';
import { STANDARD_MENU_LABEL_35 } from '../lib/single-pass/standardMenu35';

const e = (id: string) => ({ sku: SKU_BY_ID.get(id)!, quantity: 1 });

test('i supplementi si vendono solo con una base dello stesso locale', () => {
  for (const [addon, bases] of Object.entries(ADDON_REQUIRES_BASE_RULES)) {
    assert.ok(SKU_BY_ID.has(addon), addon);
    assert.equal(validateAddonRequiresBaseCart([e(addon)]).ok, false, addon);
    for (const base of bases) {
      assert.equal(SKU_BY_ID.get(base)?.venueId, SKU_BY_ID.get(addon)!.venueId, `${addon} -> ${base}`);
      assert.equal(validateAddonRequiresBaseCart([e(addon), e(base)]).ok, true, `${addon} + ${base}`);
    }
  }
  assert.equal(validateAddonRequiresBaseCart([e('justme-venue-table-bronze-600')]).ok, true);
});

test('la promo Coco Beach scade il 10 dicembre 2026', () => {
  const prima = Date.parse('2026-12-09T23:00:00+01:00');
  const dopo = Date.parse('2026-12-10T00:00:00+01:00');
  assert.ok(resolveCatalogSku('coco-beach-dinner-promo', prima));
  assert.equal(resolveCatalogSku('coco-beach-dinner-promo', dopo), null);
  const ids = getSkusForVenue('coco-beach', dopo).map((s) => s.id);
  assert.ok(!ids.includes('coco-beach-dinner-promo') && ids.includes('coco-beach-dinner-regular-150'));
});

test('testi in 35 lingue', () => {
  const locales = Object.keys(STANDARD_MENU_LABEL_35);
  assert.equal(locales.length, 35);
  const en = formatCartValidationError35('en', 'ADDON_REQUIRES_BASE');
  for (const l of locales) {
    const msg = formatCartValidationError35(l, 'ADDON_REQUIRES_BASE');
    assert.ok(msg && !/[!\u2014]/.test(msg), l);
    if (l !== 'en') assert.notEqual(msg, en, l);
  }
});
