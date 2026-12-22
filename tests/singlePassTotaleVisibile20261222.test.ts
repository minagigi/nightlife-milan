import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { enabledLocaleCodes } from '../lib/i18n/locales';
import { SINGLE_PASS_SKUS, computeSinglePassPrice, getSkuFeeRate } from '../lib/single-pass/catalog';
import { getMandateCopy35 } from '../lib/single-pass/mandateCopy35';
import { singlePassOfferPrice } from '../lib/single-pass/offerPrice';
import { getSinglePassPageExtras35 } from '../lib/single-pass/pageCopy35';

// 22 dic 2026: la scheda mostra il totale che il cliente paga, uguale al prezzo letto da Google.
const src = readFileSync('components/single-pass/SinglePassStorefront.tsx', 'utf8');

test('totale della scheda = prezzo per Google per un pezzo, doppio in modalità duo', () => {
  for (const sku of SINGLE_PASS_SKUS) {
    const rate = getSkuFeeRate(sku, 'single-pass');
    const uno = computeSinglePassPrice(sku.basePriceCents, 1, rate).lineTotalCents;
    assert.equal((uno / 100).toFixed(2), singlePassOfferPrice(sku), sku.id);
    assert.equal(computeSinglePassPrice(sku.basePriceCents, 2, rate).lineTotalCents, uno * 2, sku.id);
  }
});

test('la scheda usa quantità e canale dei pulsanti e non rimanda più il conto al checkout', () => {
  assert.match(src, /computeSinglePassPrice\(\s*sku\.basePriceCents,\s*orderQty,\s*getSkuFeeRate\(sku, 'single-pass'\)/);
  for (const label of ['venuePriceLabel', 'bookingFeeLabel', 'totalLabel']) {
    assert.ok(src.includes(`{mandate.${label}}`), label);
  }
  assert.equal(src.includes('feeCalculatedAtCheckoutNote'), false);
});

test('etichette presenti in 35 lingue e senza percentuale prima del checkout', () => {
  assert.equal(enabledLocaleCodes.length, 35);
  for (const loc of enabledLocaleCodes) {
    const m = getMandateCopy35(loc);
    for (const t of [m.venuePriceLabel, m.bookingFeeLabel, m.totalLabel]) {
      assert.ok(t.trim(), loc);
      assert.doesNotMatch(t, /%/, loc);
    }
    const body = getSinglePassPageExtras35(loc).officialShopBody;
    assert.doesNotMatch(body, /\{(fee|wa)\}/, loc);
    assert.ok(body.includes('+39 351 912 7047'), loc);
  }
});
