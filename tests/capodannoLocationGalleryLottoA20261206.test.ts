import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { getLottoALocationGallery, LOTTO_A_GALLERY_HIDDEN, LOTTO_A_LOCATION_ASSET_KEYS } from '../lib/capodanno/locationGalleryLottoA';

test('lotto A: gallerie bocciate dal revisore nascoste, gallerie della location reale al loro posto', () => {
  assert.ok(LOTTO_A_GALLERY_HIDDEN.size > 0);
  for (const slug of LOTTO_A_GALLERY_HIDDEN) {
    const r = getLottoALocationGallery(`${slug}-2027`);
    assert.ok(r.hideGallery || r.customAssetKeys, slug);
  }
  for (const [slug, keys] of Object.entries(LOTTO_A_LOCATION_ASSET_KEYS)) {
    assert.deepEqual(getLottoALocationGallery(`${slug}-2027`).customAssetKeys, keys);
    for (const k of keys) {
      assert.ok(fs.existsSync(path.join(__dirname, '..', 'public', 'images', 'seo-events', 'master', `${k}.webp`)), k);
    }
  }
  assert.deepEqual(getLottoALocationGallery('capodanno-evento-non-del-lotto-2027'), {});
  const detail = fs.readFileSync(path.join(__dirname, '..', 'components', 'CapodannoDetailView.tsx'), 'utf8');
  assert.match(detail, /getLottoALocationGallery\(event\.slug\)/);
});

test('Grace Club Milano = Pineta Milano: evento Grace ritirato, redirect permanente verso Pineta in tutte le lingue', async () => {
  const { capodannoEventSlug, capodannoEventPath, resolveRetiredCapodannoEventRedirect, CAPODANNO_EVENT_BASE_SLUGS } = await import('../lib/capodanno/routes');
  const { CAPODANNO_EVENTS } = await import('../lib/capodannoEvents');
  assert.ok(!CAPODANNO_EVENT_BASE_SLUGS.includes('capodanno-grace-club-milano'));
  assert.ok(!CAPODANNO_EVENTS.some((e: { slug: string }) => e.slug === 'capodanno-grace-club-milano'));
  const { enabledLocaleCodes } = await import('../lib/i18n/localeRegistry');
  assert.ok(enabledLocaleCodes.length >= 35);
  for (const loc of enabledLocaleCodes) {
    const old = capodannoEventSlug('capodanno-grace-club-milano', loc);
    assert.equal(resolveRetiredCapodannoEventRedirect(old, loc), capodannoEventPath('capodanno-pineta-milano', loc), loc);
  }
  assert.equal(resolveRetiredCapodannoEventRedirect('capodanno-pineta-milano-2027', 'it'), null);
});

test('BASE Milano: nessun Capodanno nel calendario ufficiale, evento ritirato e redirect permanente alla pagina Capodanno Milano in tutte le lingue', async () => {
  const { capodannoEventSlug, capodannoPath, resolveRetiredCapodannoEventRedirect, CAPODANNO_EVENT_BASE_SLUGS } = await import('../lib/capodanno/routes');
  const { CAPODANNO_EVENTS, CLOSED_CAPODANNO_SLUGS, SOLDOUT_CAPODANNO_SLUGS } = await import('../lib/capodannoEvents');
  const slug = 'capodanno-base-milano-tortona';
  assert.ok(!CAPODANNO_EVENT_BASE_SLUGS.includes(slug));
  assert.ok(!CAPODANNO_EVENTS.some((e: { slug: string }) => e.slug === slug));
  assert.ok(!CLOSED_CAPODANNO_SLUGS.has(slug) && !SOLDOUT_CAPODANNO_SLUGS.has(slug));
  const { enabledLocaleCodes } = await import('../lib/i18n/localeRegistry');
  assert.ok(enabledLocaleCodes.length >= 35);
  for (const loc of enabledLocaleCodes) {
    const old = capodannoEventSlug(slug, loc);
    assert.equal(resolveRetiredCapodannoEventRedirect(old, loc), capodannoPath(loc), loc);
  }
  assert.equal(resolveRetiredCapodannoEventRedirect(`${slug}-2027`, 'it'), capodannoPath('it'));
  const { resolveLegacyOrExpiredEventRedirect } = await import('../lib/i18n/localizedSlugs35');
  assert.equal(resolveLegacyOrExpiredEventRedirect(capodannoEventSlug(slug, 'de'), 'de'), capodannoPath('de'));
  const posters = fs.readFileSync(path.join(__dirname, '..', 'lib', 'cardPoster4x5.ts'), 'utf8');
  assert.doesNotMatch(posters, /capodanno-base-milano-tortona/);
});

test('Hotel Principe di Savoia: chiuso per restauro dal 28/12/2026 (prenotazioni Dorchester: «closed on December 28/31, 2026»), evento Capodanno ritirato con 308 verso Terrazza Gallia; la scheda resta con la nota', async () => {
  const { CAPODANNO_EVENTS } = await import('../lib/capodannoEvents');
  const { CAPODANNO_EVENT_BASE_SLUGS, capodannoEventSlug, capodannoEventPath, resolveRetiredCapodannoEventRedirect } = await import('../lib/capodanno/routes');
  const { getClosedNyeVenueNote35 } = await import('../lib/capodanno/t031Venues35');
  const slug = 'capodanno-hotel-principe-di-savoia-milano';
  assert.ok(!CAPODANNO_EVENT_BASE_SLUGS.includes(slug));
  assert.ok(!CAPODANNO_EVENTS.some((e: { slug: string }) => e.slug === slug));
  for (const loc of ['it', 'en', 'de', 'fr', 'es']) {
    assert.equal(resolveRetiredCapodannoEventRedirect(capodannoEventSlug(slug, loc), loc), capodannoEventPath('capodanno-terrazza-gallia-excelsior-milano', loc));
  }
  assert.match(getClosedNyeVenueNote35(slug, 'it')!.body, /28 dicembre 2026/);
  assert.match(getClosedNyeVenueNote35(slug, 'en')!.body, /December 28, 2026/);
  assert.equal(fs.existsSync(path.join(__dirname, '..', 'public/images/events/capodanno-2027-posters', `${slug}.webp`)), false);
  const libDir = path.join(__dirname, '..', 'lib');
  for (const f of ['i18n/pillarGuides20261206S3.ts', 'venueAuthority33.ts', 'venueCapodannoLocationsA.ts', 'capodannoEvents.ts']) {
    const src = fs.readFileSync(path.join(libDir, f), 'utf8');
    assert.doesNotMatch(src, /Principe di Savoia[^'\n;]{0,60}(aperto il 31|open on December 31|1° gennaio 2027|January 1, 2027|sold out)/i, f);
  }
});

test('Ceresio 7 Milano: chiuso dal 31/12/2026 al 03/01/2027, evento Capodanno ritirato e redirect permanente alla pagina Capodanno Rooftop Milano in tutte le lingue; la pagina del locale resta', async () => {
  const { capodannoEventSlug, capodannoCategoryPath, resolveRetiredCapodannoEventRedirect, CAPODANNO_EVENT_BASE_SLUGS } = await import('../lib/capodanno/routes');
  const { CAPODANNO_EVENTS, CLOSED_CAPODANNO_SLUGS, SOLDOUT_CAPODANNO_SLUGS } = await import('../lib/capodannoEvents');
  const slug = 'capodanno-ceresio-7-milano';
  assert.ok(!CAPODANNO_EVENT_BASE_SLUGS.includes(slug));
  assert.ok(!CAPODANNO_EVENTS.some((e: { slug: string }) => e.slug === slug));
  assert.ok(!CLOSED_CAPODANNO_SLUGS.has(slug) && !SOLDOUT_CAPODANNO_SLUGS.has(slug));
  const { enabledLocaleCodes } = await import('../lib/i18n/localeRegistry');
  assert.ok(enabledLocaleCodes.length >= 35);
  for (const loc of enabledLocaleCodes) {
    const old = capodannoEventSlug(slug, loc);
    assert.equal(resolveRetiredCapodannoEventRedirect(old, loc), capodannoCategoryPath('capodanno-rooftop-milano', loc), loc);
  }
  assert.equal(resolveRetiredCapodannoEventRedirect(`${slug}-2027`, 'it'), capodannoCategoryPath('capodanno-rooftop-milano', 'it'));
  const { resolveLegacyOrExpiredEventRedirect } = await import('../lib/i18n/localizedSlugs35');
  assert.equal(resolveLegacyOrExpiredEventRedirect(capodannoEventSlug(slug, 'de'), 'de'), capodannoCategoryPath('capodanno-rooftop-milano', 'de'));
  const libDir = path.join(__dirname, '..', 'lib');
  const posters = fs.readFileSync(path.join(libDir, 'cardPoster4x5.ts'), 'utf8');
  assert.doesNotMatch(posters, /capodanno-ceresio-7-milano/);
  for (const f of fs.readdirSync(libDir).filter((n) => /^guidesGsc.*\.ts$/.test(n))) {
    assert.doesNotMatch(fs.readFileSync(path.join(libDir, f), 'utf8'), /capodannoEventPath\('capodanno-ceresio-7-milano'/, f);
  }
  const { allVenuesIncludingTemporarilyHidden } = await import('../lib/venuesData');
  const venue = (allVenuesIncludingTemporarilyHidden as unknown as Array<{ id: string; gallery?: string[] }>).find((v) => v.id === 'v-ceresio-7');
  assert.ok(venue);
  assert.ok(!(venue.gallery || []).some((g) => g.includes('ceresio-7-interior-04')));
  assert.ok((venue.gallery || []).some((g) => g.includes('ceresio-7-interior-03')));
});
