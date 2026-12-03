import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { OCTOBER_EVENTS_INVENTORY } from '@/lib/octoberEvents';
import { weeklyEvents } from '@/lib/eventsConfig';
import { getOctoberEventSlug } from '@/lib/october-events/copy';
import { buildSeoEventImagePack } from '@/lib/seoEventImages';
import { datedVenuePhotos, weeklyVenuePhotoKeys } from '@/lib/verifiedVenuePhotos';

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

test('settimanali Aria: solo foto di Aria, nessun altro locale toccato', () => {
  const touched = weeklyEvents.filter((w) => weeklyVenuePhotoKeys(w));
  assert.deepEqual(touched.map((w) => w.clubSlug), ['aria', 'aria', 'aria']);
  for (const key of weeklyVenuePhotoKeys({ clubSlug: 'aria' })!) {
    assert.match(key, /^aria-club-milano-/);
    assert.ok(masterExists(key), key);
  }
  assert.equal(weeklyVenuePhotoKeys({ clubSlug: 'justme' }), null);
});

test('Signorvino: galleria vuota e nello schema la sola locandina', () => {
  const nights = events.filter((e) => e.venue.id === 'v-signorvino-navigli');
  assert.equal(nights.length, 6);
  for (const night of nights) {
    const p = pack(night);
    assert.equal(p.gallery.length, 0);
    assert.equal(p.schemaImages.length, 1);
    assert.ok(p.schemaImages[0].url.endsWith(night.image.src));
  }
});

test('Just Me: cambia solo il 14 gennaio 2027, Capodanno e le altre date restano', () => {
  const touched = events.filter((e) => e.venue.id === 'v-justme' && datedVenuePhotos(e).customAssetKeys);
  assert.deepEqual(touched.map((e) => [e.id, e.startISO.slice(0, 10)]), [['252712', '2027-01-14']]);
  for (const item of pack(touched[0]).gallery) {
    assert.match(item.assetKey, /^just-me-milano-/);
    assert.ok(masterExists(item.assetKey), item.assetKey);
  }
  const nye = events.find((e) => e.venue.id === 'v-justme' && e.startISO.startsWith('2026-12-31'));
  assert.ok(nye);
  assert.ok(pack(nye).gallery.every((g) => g.assetKey.startsWith('capodanno-justme-gatsby-')));
});

test('nessun altro evento passa dalla correzione', () => {
  const touched = events.filter((e) => Object.keys(datedVenuePhotos(e)).length > 0);
  assert.equal(touched.length, 7);
});
