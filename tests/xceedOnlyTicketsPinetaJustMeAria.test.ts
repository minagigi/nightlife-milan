import assert from 'node:assert/strict';
import test from 'node:test';
import { OCTOBER_EVENTS } from '../lib/octoberEvents';
import {
  getConfirmedSkusForInventoryEvent,
  isCapodannoInventoryEvent,
  isXceedOnlyTicketOffer,
  resolveCatalogSku,
} from '../lib/single-pass/catalog';

// Regola di Luigi del 4 dic 2026: Pineta, Just Me e Aria, serate che non sono
// Capodanno: i biglietti normali solo dal link Xceed affiliato, i tavoli restano
// sul checkout del sito, il Capodanno resta sul sito.
const NOW = Date.parse('2026-12-04T12:00:00Z');
const VENUES = new Set(['v-justme', 'v-pineta', 'v-aria']);

test('Pineta/Just Me/Aria: nessun biglietto normale nel checkout del sito, tavoli sì', () => {
  const events = OCTOBER_EVENTS.filter((ev) => VENUES.has(ev.venue.id) && !isCapodannoInventoryEvent(ev));
  assert.ok(events.length > 0);
  let tables = 0;
  for (const ev of events) {
    for (const sku of getConfirmedSkusForInventoryEvent(ev.id, NOW)) {
      assert.equal(sku.category, 'vip-table-full', `${ev.id} vende ancora ${sku.titleIt}`);
      tables += 1;
    }
    ev.offers.forEach((offer, idx) => {
      if (offer.category === 'table') return;
      assert.equal(isXceedOnlyTicketOffer(ev, offer), true);
      assert.equal(resolveCatalogSku(`xceed:${ev.id}:${idx}`, NOW), null);
    });
    if (getConfirmedSkusForInventoryEvent(ev.id, NOW).length === 0) continue;
    assert.match(ev.affiliateUrl || '', /channel\/nightlifemilan-1/);
  }
  assert.ok(tables > 0, 'i tavoli di Just Me/Pineta devono restare prenotabili sul sito');
});

test('Capodanno di Just Me e Pineta: biglietti ancora sul checkout del sito', () => {
  const nye = OCTOBER_EVENTS.filter(
    (ev) => (ev.venue.id === 'v-justme' || ev.venue.id === 'v-pineta') && ev.startISO.slice(5, 10) === '12-31',
  );
  assert.ok(nye.length > 0);
  for (const ev of nye) {
    assert.equal(isCapodannoInventoryEvent(ev), true);
    const skus = getConfirmedSkusForInventoryEvent(ev.id, NOW);
    assert.ok(skus.some((s) => s.category === 'club-entry'), `${ev.id}: biglietti Capodanno spariti`);
  }
});

test('Altri locali non toccati', () => {
  const other = OCTOBER_EVENTS.find(
    (ev) => !VENUES.has(ev.venue.id) && ev.offers.some((o) => o.category !== 'table'),
  );
  assert.ok(other);
  const offer = other.offers.find((o) => o.category !== 'table')!;
  assert.equal(isXceedOnlyTicketOffer(other, offer), false);
});
