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

test('Hotel Principe di Savoia: aperto il 31 dicembre 2026 (ultima notte prima del restauro dal 1 gennaio 2027), niente Sold Out né chiusura', async () => {
  const { CAPODANNO_EVENTS, CLOSED_CAPODANNO_SLUGS, SOLDOUT_CAPODANNO_SLUGS } = await import('../lib/capodannoEvents');
  const { T031_CLOSED_SLUGS } = await import('../lib/capodanno/t031Venues35');
  const slug = 'capodanno-hotel-principe-di-savoia-milano';
  assert.ok(!CLOSED_CAPODANNO_SLUGS.has(slug) && !SOLDOUT_CAPODANNO_SLUGS.has(slug) && !T031_CLOSED_SLUGS.has(slug));
  const ev = CAPODANNO_EVENTS.find((e: { slug: string }) => e.slug === slug) as any;
  assert.ok(ev);
  assert.ok(!ev.soldOutForNye && !ev.closedForNye);
  assert.equal(ev.priceFromEur, 0);
  const text = [ev.hours, ev.priceSummaryIt, ev.priceSummaryEn, ev.titleIt, ev.titleEn, ev.descriptionIt, ev.descriptionEn].join(' ');
  assert.doesNotMatch(text, /sold out|28 dicembre|dec(ember)? 28|chiuso per restauro dal 28/i);
  assert.match(ev.descriptionIt, /1° gennaio 2027/);
  assert.match(ev.descriptionEn, /January 1, 2027/);
  const libDir = path.join(__dirname, '..', 'lib');
  for (const f of ['i18n/pillarGuides20261206S3.ts', 'guidesGscBatch20261206S3.ts', 'venueAuthority33.ts', 'venueCapodannoLocationsA.ts']) {
    const src = fs.readFileSync(path.join(libDir, f), 'utf8');
    assert.doesNotMatch(src, /Principe di Savoia[^'\n]{0,80}(closed for NYE|chiuso per San Silvestro|sold out)/i, f);
  }
  for (const f of fs.readdirSync(path.join(libDir, 'i18n')).filter((n) => n.startsWith('pillarClubbing35'))) {
    const src = fs.readFileSync(path.join(libDir, 'i18n', f), 'utf8');
    assert.doesNotMatch(src, /\['Hotel Principe di Savoia'|, Principe\)|Ceresio 7\S* \S+ Hotel Principe/, f);
    const alerts = src.match(/closedAlertDetail: '[^\n]*/g) || [];
    for (const a of alerts) assert.match(a, /Hotel Principe di Savoia[:：] ?[^']*2027/, f);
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
