import assert from 'node:assert/strict';
import test from 'node:test';
import { OCTOBER_EVENTS_INVENTORY } from '@/lib/octoberEvents';
import { LOCALES } from '@/lib/i18n/localeRegistry';
import { TERRAZZA21_BOOKING_COPY_35 } from '@/lib/i18n/terrazza21BookingCopy35';
import {
  isTerrazza21RegularNight,
  isTerrazza21SingleTicket,
  TERRAZZA21_ASSET_KEYS,
  terrazza21PriceLabel,
} from '@/lib/terrazza21Nights';
import { getConfirmedSkusForInventoryEvent, SINGLE_PASS_SKUS } from '@/lib/single-pass/catalog';
import { buildSeoEventImagePack } from '@/lib/seoEventImages';
import { buildOctoberEventGraph } from '@/lib/octoberEventSeo';
import { readOctoberEventCopy } from '@/lib/octoberEditorial';

const events = OCTOBER_EVENTS_INVENTORY.events;
const regular = events.filter((e) => isTerrazza21RegularNight(e));

test('la regola tocca solo Terrazza Duomo 21, mai Sant Ambrogio né Capodanno', () => {
  assert.ok(regular.length >= 12);
  assert.ok(regular.every((e) => e.venue.id === 'v-terrazza21'));
  assert.ok(!regular.some((e) => e.id === 'terrazza21-20261207'));
  const base = regular[0];
  assert.equal(isTerrazza21RegularNight({ ...base, startISO: '2026-12-31T20:00:00+01:00' }), false);
  assert.equal(isTerrazza21RegularNight({ ...base, officialName: 'Capodanno 2027' }), false);
  assert.equal(isTerrazza21RegularNight({ ...base, venue: { ...base.venue, id: 'v-justme' } }), false);
});

test('biglietti singoli mai in cassa, tavoli e catalogo di Capodanno intatti', () => {
  for (const e of regular) {
    assert.equal(isTerrazza21SingleTicket(e, { category: 'ticket' }), true);
    assert.equal(isTerrazza21SingleTicket(e, { category: 'table' }), false);
    assert.ok(getConfirmedSkusForInventoryEvent(e.id).every((s) => s.category === 'vip-table-full'));
  }
  assert.ok(SINGLE_PASS_SKUS.filter((s) => s.venueId === 'terrazza-duomo-21').length > 5);
});

test('schema: Event senza Offer solo su Terrazza 21, prezzi ancora nei dati', async () => {
  const event = regular[0];
  const graph = buildOctoberEventGraph(event, 'it', await readOctoberEventCopy(event, 'it')) as {
    '@graph': Array<Record<string, unknown>>;
  };
  assert.equal(graph['@graph'][0].offers, undefined);
  assert.ok(graph['@graph'][0].startDate);
  assert.ok(event.offers.some((o) => o.category === 'table' && (o.price || 0) > 0));
});

test('foto solo di Terrazza Duomo 21 e MA.RE', () => {
  const pack = buildSeoEventImagePack({
    locale: 'it',
    eventSlug: 'terrazza21-saturday-saturday-skyline',
    venueName: 'Terrazza Duomo 21',
    h1: 'Saturday Skyline',
    h2List: ['a', 'b'],
    h3List: ['c', 'd'],
    posterSrc: '/images/events/weekly-posters/terrazza21-saturday-duomo.webp',
    customAssetKeys: TERRAZZA21_ASSET_KEYS,
  });
  assert.equal(pack.gallery.length, 4);
  assert.ok(pack.gallery.every((g) => /^terrazza-(duomo-21|mare-5f)-real-/.test(g.assetKey)));
});

test('35 lingue native e prezzi leggibili', () => {
  assert.equal(Object.keys(TERRAZZA21_BOOKING_COPY_35).length, 35);
  for (const { code: l } of LOCALES) {
    const c = TERRAZZA21_BOOKING_COPY_35[l];
    assert.ok(c && c.bookHeading.includes('{event}') && c.priceHeading.includes('{event}') && c.faqHow.includes('{event}'));
    assert.ok(!/[—!]/.test(Object.values(c).join(' ')));
  }
  assert.match(terrazza21PriceLabel('From €25 (Sunset Aperitivo)', 'it', 'Da'), /^Da 25\s€$/);
  assert.match(terrazza21PriceLabel('From €300 to €1,200', 'it', 'Da'), /300.1\.?200\s€/);
  assert.equal(terrazza21PriceLabel('Evening Lounge & Cocktail Bar', 'it', 'Da'), 'Evening Lounge & Cocktail Bar');
});
