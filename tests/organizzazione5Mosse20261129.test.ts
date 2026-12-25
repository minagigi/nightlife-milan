import { isSoldOutBadgeNye } from '../lib/capodanno/soldOutPricesVisibleNye';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { getAlpineWinterHubCopy35 } from '../lib/alpine-winter/hubCopy35';
import { getAlpineNavAndHomeCopy35 } from '../lib/alpine-winter/navCopy35';
import { getBrianzaWeekendCopy35 } from '../lib/brianza/weekendCopy35';
import {
  CAPODANNO_ALPINE_MOUNTAIN_SLUGS,
  CAPODANNO_BRIANZA_HEAD_SLUGS,
  CAPODANNO_HEAD_12_SLUGS,
  CAPODANNO_REMAINING_PARTNER_SLUGS,
  CAPODANNO_TAIL_2_SLUGS,
  getCapodannoEventBySlug,
  getCapodannoEventsForMode,
  getCapodannoHubClusterForEvent,
} from '../lib/capodannoEvents';
import { getClubGestionaleMatrix35 } from '../lib/clubs/gestionaleNiceRates35';
import { getHubSeoMeta35 } from '../lib/i18n/hubSeoMeta35';
import { getHumanCarouselCopy } from '../lib/i18n/humanCarouselCopy35';
import {
  ALL_35_LOCALES,
  getLocalizedSeoPagePath35,
  resolveSeoHubPathToCanonical,
} from '../lib/i18n/localizedSlugs35';
import {
  ALPINE_STOREFRONT_VENUES,
  SPECIAL_HOLIDAY_STOREFRONT_VENUES,
  STOREFRONT_VENUES,
  getCourmayeurDatedStorefrontEvents,
  getSkuFeeRate,
  getSkusForVenue,
} from '../lib/single-pass/catalog';
import { getStorefrontTabsCopy35 } from '../lib/single-pass/storefrontTabs35';

const REPO_ROOT = path.resolve(__dirname, '..');

test('5 Architectural Moves (35 Locales): Capodanno 5 Contiguous Bands, Alps Hub, Single-Pass Tabs, Header/Home & Brianza/Clubs', () => {
  // 1. Mossa 1: 5 contiguous bands in Capodanno 2027 preserving 0..19 & slice(-2)
  const allNye = getCapodannoEventsForMode('capodanno-2027');
  // 25 dic 2026: le esaurite stanno tutte in fondo; le fasce valgono per le serate disponibili.
  const openNye = allNye.filter((e) => !isSoldOutBadgeNye(e.slug));
  assert.deepEqual(allNye.slice(0, openNye.length), openNye);
  // 135 dal 9/12/2026: Plastic chiuso (6/12) e un locale rimosso su diffida (9/12) escono dal hub
  assert.ok(allNye.length >= 135, `Expected >= 135 open NYE events, got ${allNye.length}`);
  const openRemaining = CAPODANNO_REMAINING_PARTNER_SLUGS.filter((s) => !isSoldOutBadgeNye(s));
  const openHead = CAPODANNO_HEAD_12_SLUGS.filter((s) => !isSoldOutBadgeNye(s));
  assert.deepEqual(
    openNye.slice(0, openHead.length).map((e) => e.slug),
    openHead,
  );
  assert.deepEqual(
    openNye.slice(openHead.length, openHead.length + openRemaining.length).map((e) => e.slug),
    openRemaining,
  );
  assert.deepEqual(
    openNye.slice(-2).map((e) => e.slug),
    [...CAPODANNO_TAIL_2_SLUGS],
  );

  const clusterRuns: string[] = [];
  for (const ev of openNye) {
    const cl = getCapodannoHubClusterForEvent(ev);
    if (clusterRuns[clusterRuns.length - 1] !== cl) {
      clusterRuns.push(cl);
    }
  }
  assert.deepEqual(
    clusterRuns,
    ['head-12', 'milan-clubs', 'alpine-mountain', 'brianza-lombardia', 'special-tail'],
    `Expected 5 contiguous clusters, got ${JSON.stringify(clusterRuns)}`,
  );

  const alpineInOpen = allNye
    .filter((e) => getCapodannoHubClusterForEvent(e) === 'alpine-mountain')
    .map((e) => e.slug);
  assert.equal(
    alpineInOpen.length,
    CAPODANNO_ALPINE_MOUNTAIN_SLUGS.length,
    `Expected all ${CAPODANNO_ALPINE_MOUNTAIN_SLUGS.length} Alpine NYE slugs in alpine-mountain band`,
  );

  // 2. Mossa 2: /alps-apres-ski 35-language routing, metadata, copy & disjoint master images
  assert.equal(getLocalizedSeoPagePath35('/alps-apres-ski', 'en'), '/alps-apres-ski');
  assert.equal(
    getLocalizedSeoPagePath35('/alps-apres-ski', 'it'),
    '/montagna-apres-ski-capodanno-alpi',
  );
  for (const alias of ['/montagna-apres-ski', '/apres-ski-alpi', '/capodanno-montagna-alpi']) {
    assert.equal(resolveSeoHubPathToCanonical(alias), '/alps-apres-ski');
  }

  for (const loc of ALL_35_LOCALES) {
    const locPath = getLocalizedSeoPagePath35('/alps-apres-ski', loc);
    assert.equal(resolveSeoHubPathToCanonical(locPath, loc), '/alps-apres-ski');

    const seoMeta = getHubSeoMeta35('alps-apres-ski', loc);
    assert.ok(
      seoMeta.title.length >= 20 && seoMeta.title.length <= 66,
      `Out-of-range title for ${loc}: ${seoMeta.title} (${seoMeta.title.length})`,
    );

    const hubCopy = getAlpineWinterHubCopy35(loc);
    assert.equal(hubCopy.tocItems.length, 6);
    assert.equal(hubCopy.comparisonRows.length, 9);
    assert.equal(hubCopy.chapters.length, 4);
    assert.ok(hubCopy.faqs.length >= 4);

    const carouselCopy = getHumanCarouselCopy(loc);
    const tabsCopy = getStorefrontTabsCopy35(loc);
    const navCopy = getAlpineNavAndHomeCopy35(loc);
    const brianzaCopy = getBrianzaWeekendCopy35(loc);

    const combinedRaw = JSON.stringify({
      hubCopy,
      carouselCopy,
      tabsCopy,
      navCopy,
      brianzaCopy,
    });
    assert.equal(combinedRaw.includes('\u2014'), false, `Em-dash found in ${loc}`);
    assert.equal(
      /\bstripe\b|diritti di prenotazione/i.test(combinedRaw),
      false,
      `Forbidden payment term found in ${loc}`,
    );
  }

  const itChapters = getAlpineWinterHubCopy35('it').chapters;
  const masterSet = new Set([
    '/images/venues/editorial/super-g-cervinia-card.webp',
    ...itChapters.map((c) => c.imageSrc),
  ]);
  assert.equal(masterSet.size, 5, 'Hero + 4 chapters on /alps-apres-ski must use 5 distinct master images');
  for (const relImg of masterSet) {
    const absImg = path.join(REPO_ROOT, 'public', relImg.replace(/^\//, ''));
    assert.ok(fs.existsSync(absImg), `Missing Alpine master image: ${relImg}`);
  }

  // 3. Mossa 3: Single-Pass 4 destination tabs keeping STOREFRONT_VENUES locked at 7
  assert.deepEqual(
    STOREFRONT_VENUES.map((v) => v.id),
    ['voya', 'pineta', 'repvblic', 'justme', 'justme-garda', 'bischeri', 'bobino'], // 25 dic 2026: Gate sold out, solo WhatsApp
  );
  assert.equal(ALPINE_STOREFRONT_VENUES.length, 6); // 8 - bormio-orchidee solo-WhatsApp - super-g-cervinia sold out (21 dic 2026)
  assert.equal(SPECIAL_HOLIDAY_STOREFRONT_VENUES.length, 2);
  for (const av of [...ALPINE_STOREFRONT_VENUES, ...SPECIAL_HOLIDAY_STOREFRONT_VENUES]) {
    const skus = getSkusForVenue(av.id);
    assert.ok(skus.length >= 1, `Expected >= 1 SKU for ${av.id}`);
    for (const sku of skus) {
      assert.equal(getSkuFeeRate(sku, 'single-pass'), 0.2);
    }
  }
  const courmayeurDated = getCourmayeurDatedStorefrontEvents(
    Date.parse('2026-11-29T00:00:00+01:00'),
  );
  assert.equal(courmayeurDated.length, 10);
  for (const grp of courmayeurDated) {
    assert.ok(grp.skus.length >= 2);
    for (const sku of grp.skus) {
      assert.equal(getSkuFeeRate(sku, 'single-pass'), 0.2);
    }
  }

  // 4. Mossa 4: Header.tsx contains ZERO <img> or <Image> tags (preserves og:image == 1st body img)
  const headerSrc = fs.readFileSync(path.join(REPO_ROOT, 'components/Header.tsx'), 'utf-8');
  assert.equal(/<img\b|<Image\b/.test(headerSrc), false, 'Header.tsx must never render <img> or <Image>');
  assert.match(headerSrc, /alpsHubHref/);

  // 5. Mossa 5: Brianza open NYE cards & Milan club Gestionale Nice rate matrices
  assert.equal(CAPODANNO_BRIANZA_HEAD_SLUGS.length, 6);
  for (const slug of CAPODANNO_BRIANZA_HEAD_SLUGS) {
    const ev = getCapodannoEventBySlug(slug);
    assert.ok(ev && !ev.closedForNye && !ev.soldOutForNye, `Brianza slug must be open: ${slug}`);
  }
  for (const vid of ['v-mibmilano', 'v-theclub', 'v-aria'] as const) {
    const mIt = getClubGestionaleMatrix35(vid, 'it');
    const mEs = getClubGestionaleMatrix35(vid, 'es');
    assert.ok(mIt && mEs);
    assert.ok(mIt.rows.length >= 4);
    assert.ok(mIt.bottleItems.length >= 4);
  }
  assert.ok(getClubGestionaleMatrix35('v-aria', 'it')?.seasonalAlert);
  assert.equal(getClubGestionaleMatrix35('v-justme', 'it'), null);
});
