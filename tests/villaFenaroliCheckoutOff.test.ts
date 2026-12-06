import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getSkusForVenue,
  getVenueIdByEventSlug,
  isCheckoutItemAllowed,
} from '../lib/single-pass/catalog';

// Regola di Luigi del 6 dic 2026: Villa Fenaroli non ha ancora confermato la
// disponibilità, quindi niente acquisto online dal sito (né dalla scheda né dal
// carrello o dal pagamento di un ordine), mentre la pagina e il listino restano.
test('Villa Fenaroli: checkout spento su entrambe le pagine, listino ancora presente', () => {
  for (const slug of ['capodanno-in-villa-borromeo-fenaroli-reale', 'capodanno-franciacorta-number-one-villa-fenaroli']) {
    assert.equal(getVenueIdByEventSlug(slug), 'villa-fenaroli');
  }
  const skus = getSkusForVenue('villa-fenaroli');
  assert.ok(skus.length >= 2);
  for (const sku of skus) {
    for (const channel of ['venue', 'single-pass'] as const) {
      const r = isCheckoutItemAllowed(sku, channel);
      assert.equal(r.ok, false, `${sku.id} ancora acquistabile da ${channel}`);
    }
  }
});

test('Gli altri locali del Capodanno restano acquistabili (es. Voya)', () => {
  const voya = getSkusForVenue('voya');
  assert.ok(voya.length > 0);
  assert.equal(isCheckoutItemAllowed(voya[0], 'venue').ok, true);
});
