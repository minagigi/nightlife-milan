import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { SINGLE_PASS_SKUS, STOREFRONT_VENUES } from '../lib/single-pass/catalog';
import { singlePassOfferPrice } from '../lib/single-pass/offerPrice';

// 22 dic 2026: Google leggeva 60,00 e il cliente pagava 72,00.
const vetrina = SINGLE_PASS_SKUS.filter(
  (sku) =>
    !sku.venueOfficialOnly &&
    sku.category !== 'vip-table-full' &&
    STOREFRONT_VENUES.some((venue) => venue.id === sku.venueId),
);

test('il prezzo per Google include il servizio obbligatorio su ogni prodotto in vetrina', () => {
  assert.ok(vetrina.length > 0);
  for (const sku of vetrina) {
    const base = sku.basePriceCents;
    const atteso = ((base + Math.round(base * 0.2)) / 100).toFixed(2);
    assert.equal(singlePassOfferPrice(sku), atteso, sku.id);
  }
});

test('esempi in euro: 60 diventa 72, 45 diventa 54', () => {
  const prezzo = (id: string) => {
    const sku = vetrina.find((s) => s.id === id);
    assert.ok(sku, id);
    return singlePassOfferPrice(sku);
  };
  assert.equal(prezzo('pineta-dancefloor-share'), '72.00');
  assert.equal(prezzo('repvblic-early-bird'), '54.00');
});

test('la pagina /single-pass usa il prezzo finale e non il prezzo base', () => {
  const page = readFileSync('app/[locale]/single-pass/page.tsx', 'utf8');
  assert.match(page, /price: singlePassOfferPrice\(sku\)/);
  assert.doesNotMatch(page, /price: \(sku\.basePriceCents/);
});
