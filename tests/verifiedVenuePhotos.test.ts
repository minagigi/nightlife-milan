import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { OCTOBER_EVENTS_INVENTORY } from '@/lib/octoberEvents';
import { weeklyEvents } from '@/lib/eventsConfig';
import { getOctoberEventSlug } from '@/lib/october-events/copy';
import { buildSeoEventImagePack } from '@/lib/seoEventImages';
import { datedVenuePhotos, weeklyVenuePhotos } from '@/lib/verifiedVenuePhotos';

const events = OCTOBER_EVENTS_INVENTORY.events;
const pack = (event: (typeof events)[number]) =>
  buildSeoEventImagePack({
    locale: 'it',
    eventSlug: getOctoberEventSlug(event),
    venueName: event.venue.name,
    h1: event.officialName,
    h2List: ['a'],
    h3List: ['b'],
    posterSrc: event.image.src,
    ...datedVenuePhotos(event),
  });
const masterExists = (key: string) => fs.existsSync(`public/images/seo-events/master/${key}.webp`);

test('settimanali: foto del locale o nessuna galleria, solo i locali approvati', () => {
  const touched = new Set(weeklyEvents.filter((w) => Object.keys(weeklyVenuePhotos(w)).length > 0).map((w) => w.clubSlug));
  assert.deepEqual([...touched].sort(), ['aria', 'dock22', 'innocenti-evasioni-terrazza-triennale', 'loolapaloosa', 'playclub', 'terrazza-aperol-milano', 'the-roof-milano', 'tom']);
  for (const [slug, prefix] of [['aria', 'aria-club-'], ['playclub', 'play-club-'], ['tom', 'tom-milano-']]) {
    for (const key of weeklyVenuePhotos({ clubSlug: slug }).customAssetKeys!) assert.ok(key.startsWith(prefix) && masterExists(key), key);
  }
});

test('Signorvino: quattro foto del locale su sei serate, locandina per prima nello schema', () => {
  const nights = events.filter((e) => e.venue.id === 'v-signorvino-navigli');
  assert.equal(nights.length, 6);
  for (const night of nights) {
    const p = pack(night);
    assert.equal(p.gallery.length, 4);
    assert.ok(p.gallery.every((g) => g.assetKey.startsWith('signorvino-navigli-') && masterExists(g.assetKey)));
    assert.equal(p.schemaImages.length, 5);
    assert.ok(p.schemaImages[0].url.endsWith(night.image.src));
  }
});

test('Just Me 2027: foto Just Me su 43+ serate, Capodanno e Ortodosso intatti', () => {
  const touched = events.filter((e) => e.venue.id === 'v-justme' && datedVenuePhotos(e).customAssetKeys);
  assert.ok(touched.length >= 43, `Expected >= 43 Just Me 2027 nights, got ${touched.length}`);
  for (const e of touched) {
    assert.ok(e.venue.id === 'v-justme' && e.startISO.startsWith('2027-'));
    assert.ok(pack(e).gallery.every((g) => g.assetKey.startsWith('just-me-milano-') && masterExists(g.assetKey)));
  }
  const nye = events.find((e) => e.venue.id === 'v-justme' && e.startISO.startsWith('2026-12-31'));
  assert.ok(nye);
  assert.ok(pack(nye).gallery.every((g) => g.assetKey.startsWith('capodanno-justme-gatsby-')));
  assert.ok(!events.find((e) => e.id === '252712')!.image.src.includes('252712'));
});

test('galleria nascosta solo sui tre musei', () => {
  const hidden = new Set(events.filter((e) => datedVenuePhotos(e).hideGallery).map((e) => e.venue.id));
  assert.deepEqual([...hidden].sort(), ['v-museo-duomo', 'v-museoscienza', 'v-planetario']);
});
