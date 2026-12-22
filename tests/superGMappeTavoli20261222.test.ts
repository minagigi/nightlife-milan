import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  SUPER_G_TABLE_MAPS,
  getSuperGMapCopy35,
  getSuperGTableMap,
  superGListinoPlainLines,
} from '../lib/superGListini';
import { LOCALES } from '../lib/i18n/locales';

const ROOT = path.resolve(__dirname, '..');

test('All 4 official highlighted Super G VIP table maps exist on disk at 2048x1536 <= 300KB', () => {
  const venueIds = [
    'v-super-g-campiglio',
    'v-super-g-cortina',
    'v-super-g-courmayeur',
    'v-super-g-cervinia',
  ];
  for (const vid of venueIds) {
    const def = getSuperGTableMap(vid);
    assert.ok(def, `Missing map definition for ${vid}`);
    assert.equal(def.width, 2048);
    assert.equal(def.height, 1536);
    const abs = path.join(ROOT, 'public', def.src.replace(/^\//, ''));
    assert.ok(fs.existsSync(abs), `Missing WebP file on disk: ${abs}`);
    const stat = fs.statSync(abs);
    assert.ok(stat.size > 20_000 && stat.size <= 300_000, `${def.src} size out of range: ${stat.size}`);
  }
  assert.equal(getSuperGTableMap('v-zangola-campiglio'), null, 'Zangola Club must not have an Après-Ski map');
});

test('All 35 locales have native Super G map copy without supplier names or em-dashes', () => {
  assert.equal(LOCALES.length, 35);
  const enCopy = getSuperGMapCopy35('en');
  for (const loc of LOCALES) {
    const c = getSuperGMapCopy35(loc.code);
    assert.ok(c.mapEyebrow.length > 5, `Empty mapEyebrow for ${loc.code}`);
    assert.ok(c.mapHeading.includes('{venue}'), `mapHeading missing {venue} placeholder for ${loc.code}`);
    assert.ok(c.mapSubtitle.length > 15, `Short mapSubtitle for ${loc.code}`);
    assert.ok(c.mapZoomHint.length > 8, `Short mapZoomHint for ${loc.code}`);
    if (loc.code !== 'en') {
      assert.notEqual(c.mapEyebrow, enCopy.mapEyebrow, `Locale ${loc.code} fell back to English mapEyebrow`);
    }
    const serialized = JSON.stringify(c);
    assert.ok(!serialized.includes('\u2014'), `Em-dash found in ${loc.code}`);
    assert.ok(!/sevenrooms|lovesuperg/i.test(serialized), `Supplier name leaked in ${loc.code}`);
  }
});

test('SuperGListinoSection keeps map eligible for SiteImageLightbox and hides map on zangolaFirst', () => {
  const compSrc = fs.readFileSync(path.join(ROOT, 'components', 'SuperGListinoSection.tsx'), 'utf-8');
  assert.ok(compSrc.includes('!zangolaFirst ? getSuperGTableMap(listinoVenueId) : null'));
  assert.ok(compSrc.includes('data-lightbox-group="super-g-map"'));
  assert.ok(compSrc.includes('cursor-zoom-in'));
  // Outer <section> must NOT have data-no-lightbox="true"
  const sectionOpen = compSrc.split('<header')[0];
  const sectionTag = sectionOpen.match(/<section[\s\S]*?>/)?.[0] || '';
  assert.ok(!sectionTag.includes('data-no-lightbox'), 'Outer <section> must not block SiteImageLightbox');

  const clubPageSrc = fs.readFileSync(path.join(ROOT, 'app', '[locale]', 'clubs', '[slug]', 'page.tsx'), 'utf-8');
  assert.ok(clubPageSrc.includes('<SuperGListinoSection'), 'Club page must mount SuperGListinoSection');
});

test('llms.txt plain lines include highlighted VIP table zones for Super G venues', () => {
  const campLines = superGListinoPlainLines('v-super-g-campiglio').join('\n');
  assert.ok(campLines.includes('Arena Privé (A1 - A14'));
  assert.ok(campLines.includes('Balcony Privé (P1 - P6'));
  const courLines = superGListinoPlainLines('v-super-g-courmayeur').join('\n');
  assert.ok(courLines.includes('Happiness Zone (1H, 3H'));
  assert.ok(courLines.includes('Beat Zone (1B - 11B'));
});
