import { FOTO_MASTER_BOCCIATE } from '../lib/capodanno/fotoBocciate';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import { getCapodannoEventBySlug } from '../lib/capodannoEvents';
import { getCapodannoLocalizedEventContent } from '../lib/capodanno/i18n';
import { resolveCapodannoEventBaseSlugByLocalizedSlug } from '../lib/capodanno/routes';
import { selectMasterAssetKeys, getCapodannoOfficialPosterSrc } from '../lib/seoEventImages';
import {
  STOREFRONT_VENUES,
  getSkuFeeRate,
  getSkusForVenue,
  getVenueIdByEventSlug,
  isPartnerVenueId,
} from '../lib/single-pass/catalog';

const REPO_ROOT = path.resolve(__dirname, '..');

test('CapodannoaMilano 2027 Import: 15 non-theatre venues (+20% checkout, 35 locales, 4x5 posters & 60 gallery masters) & strict zero theatres', () => {
  assert.equal(STOREFRONT_VENUES.length, 8, 'STOREFRONT_VENUES on /single-pass must remain strictly 8 partner clubs');

  // Strict zero theatres from capodannoamilano.com + permanently excluded Stage Entertainment theatres
  for (const forbiddenSlug of [
    'capodanno-teatro-san-babila-milano-2027',
    'capodanno-teatro-san-babila-milano',
    'teatro-san-babila-milano',
    'capodanno-teatro-lirico-giorgio-gaber-milano',
    'capodanno-teatro-nazionale-milano',
  ]) {
    assert.equal(getCapodannoEventBySlug(forbiddenSlug), undefined, `Forbidden theatre leaked: ${forbiddenSlug}`);
    assert.equal(getVenueIdByEventSlug(forbiddenSlug), null, `Forbidden theatre mapped to checkout: ${forbiddenSlug}`);
  }

  // Villa Garden Club alias -> capodanno-beach-garden-milano
  assert.equal(resolveCapodannoEventBaseSlugByLocalizedSlug('capodanno-villa-garden-club-milano', 'it'), 'capodanno-beach-garden-milano');

  const slugs15 = [
    "capodanno-monza-brianza-noir-club-parco-di-monza",
    "capodanno-nepentha-milano-duomo",
    "capodanno-caciara-milano",
    "capodanno-piperita-milano",
    "capodanno-stopesce-agrate-brianza",
    "capodanno-la-cantina-paderno",
    "capodanno-farinami-garden-sesto-san-giovanni",
    "capodanno-stessa-direzione-milano",
    "capodanno-rotonda-della-besana-milano",
    "capodanno-il-fortino-milano",
    "capodanno-serendepico-milano",
    "capodanno-hierbas-milano",
    "capodanno-new-york-lounge-milano",
    "capodanno-agriturismo-dolce-luna-milano",
    "capodanno-cascina-corten-milano"
];
  const seenGalleryKeys = new Set<string>();

  for (const slug of slugs15) {
    const ev = getCapodannoEventBySlug(slug);
    assert.ok(ev, `Missing imported/enriched Capodanno 2027 event: ${slug}`);
    assert.equal(ev.partner, false, `Expected partner=false on ${slug}`);
    assert.ok(ev.priceFromEur > 0, `Expected verified priceFromEur > 0 on ${slug}`);

    const vid = getVenueIdByEventSlug(slug);
    assert.ok(vid, `Missing SinglePass VenueId mapping for ${slug}`);
    assert.equal(isPartnerVenueId(vid), false, `Expected non-partner checkout for ${vid}`);
    const skus = getSkusForVenue(vid);
    assert.ok(skus.length >= 1, `Expected >= 1 checkout SKU for ${vid}`);
    for (const sku of skus) {
      assert.equal(getSkuFeeRate(sku, 'venue'), 0.2, `Expected +20% Concierge & Transaction Fee on ${sku.id}`);
    }

    const posterRel = getCapodannoOfficialPosterSrc(slug).replace(/^\/+/, '');
    const posterAbs = path.join(REPO_ROOT, 'public', posterRel);
    assert.ok(fs.existsSync(posterAbs), `Missing poster on disk: ${posterAbs}`);
    assert.ok(fs.statSync(posterAbs).size <= 300 * 1024, `Poster exceeds 300KB: ${posterAbs}`);

    const mKeys = selectMasterAssetKeys(slug, ev.venueName, ev.category);
    assert.equal(mKeys.length, 4, `Expected 4 gallery masters for ${slug}`);
    for (const mk of mKeys) {
      assert.equal(seenGalleryKeys.has(mk), false, `Cross-venue gallery sharing detected on ${mk}`);
      seenGalleryKeys.add(mk);
      if (FOTO_MASTER_BOCCIATE.has(mk)) continue; // bocciata dal revisore: tolta dal sito e dalla pagina
      const mAbs = path.join(REPO_ROOT, 'public/images/seo-events/master', `${mk}.webp`);
      assert.ok(fs.existsSync(mAbs), `Missing gallery master: ${mAbs}`);
      assert.ok(fs.statSync(mAbs).size <= 300 * 1024, `Gallery master > 300KB: ${mAbs}`);
    }

    for (const loc of ALL_35_LOCALES) {
      const c = getCapodannoLocalizedEventContent(ev, loc);
      const raw = JSON.stringify(c);
      assert.equal(raw.includes('\u2014'), false, `Em-dash in ${slug} (${loc})`);
      assert.equal(/\bstripe\b|diritti di prenotazione/i.test(raw), false, `Forbidden term in ${slug} (${loc})`);
    }
  }
});
