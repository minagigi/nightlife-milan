import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  CAPODANNO_EVENTS,
  isPartnerCapodannoSlug,
} from '../lib/capodannoEvents';
import { weeklyEvents } from '../lib/eventsConfig';
import { OCTOBER_EVENTS } from '../lib/octoberEvents';
import {
  PARTENOPEA_JUSTME_SLUGS_35,
  getPartenopeaJustMeContent,
} from '../lib/partenopea/justme35';
import {
  DISABLED_DIRECT_CHECKOUT_VENUE_IDS,
  SINGLE_PASS_FEE_RATE,
  SINGLE_PASS_ONLY_VENUE_IDS,
  SINGLE_PASS_SKUS,
  STOREFRONT_VENUES,
  getConfirmedSkusForInventoryEvent,
  getSkuFeeRate,
  getVenueIdByEventSlug,
  isCheckoutItemAllowed,
  isDirectCheckoutExcludedInventoryVenue,
  isSinglePassStorefrontPath,
} from '../lib/single-pass/catalog';
import {
  THANKSGIVING_JUSTME_SLUGS_35,
  getThanksgivingJustMeContent,
} from '../lib/thanksgiving/justme35';
import { isTemporarilyHiddenCapodannoSlug } from '../lib/temporarilyHiddenVenues';

const REPO_ROOT = path.resolve(__dirname, '..');

test('Partner & non-partner venues with verified prices enable internal checkout at +20% Concierge & Transaction Fees (29 Nov 2026 rule)', () => {
  const verifiedPartnerCheckouts: ReadonlyArray<readonly [string, string]> = ([
    ['capodanno-justme-milano-torre-branca', 'justme'],
    ['capodanno-justme-garda-lake', 'justme-garda'],
    ['capodanno-pineta-milano', 'pineta'],
    ['capodanno-55-milano', '55-milano'],
    ['capodanno-repvblic-milano', 'repvblic'],
    ['capodanno-bischeri-milano', 'bischeri'],
    ['capodanno-gate-milano', 'gate'],
    ['capodanno-tom-the-ordinary-market-milano', 'tom-milano'],
    ['capodanno-il-gattopardo-milano', 'il-gattopardo'],
  ] as const).filter(([slug]) => !isTemporarilyHiddenCapodannoSlug(slug));

  for (const [slug, expectedVid] of verifiedPartnerCheckouts) {
    const ev = CAPODANNO_EVENTS.find((e) => e.slug === slug);
    assert.ok(ev, `Missing Capodanno event: ${slug}`);
    assert.equal(ev.partner, true, `Expected partner=true on ${slug}`);
    assert.equal(isPartnerCapodannoSlug(slug), true);
    assert.equal(getVenueIdByEventSlug(slug), expectedVid);
    const skus = SINGLE_PASS_SKUS.filter((s) => s.venueId === expectedVid);
    assert.ok(skus.length >= 1, `Missing SKUs for ${expectedVid}`);
    for (const sku of skus) {
      assert.equal(isCheckoutItemAllowed(sku, 'venue').ok, true);
      assert.equal(getSkuFeeRate(sku, 'venue'), SINGLE_PASS_FEE_RATE);
    }
  }

  // Aria Club remains without invented SKUs until confirmed
  assert.equal(getVenueIdByEventSlug('capodanno-aria-club-milano'), null);

  // Voya Rooftop & Orthodox NYE also apply +20%
  assert.equal(getVenueIdByEventSlug('capodanno-voya-rooftop-milano'), 'voya');
  assert.equal(getVenueIdByEventSlug('christmas-voya-rooftop-milan-2026'), 'voya-christmas');
  assert.equal(getVenueIdByEventSlug('orthodox-new-year-justme-milan-2027'), 'justme-orthodox');
  assert.equal(getVenueIdByEventSlug('capodanno-carlsberg-ol-milano'), 'carlsberg-ol');

  for (const pastSlug of [
    ...Object.values(THANKSGIVING_JUSTME_SLUGS_35),
    ...Object.values(PARTENOPEA_JUSTME_SLUGS_35),
  ]) {
    assert.equal(getVenueIdByEventSlug(pastSlug), null);
  }
});

test('Upcoming verified Xceed inventory events for Just Me & Pineta unlock +20% ConfirmedEventTicketsBox while Aria winter stays excluded', () => {
  const nowMs = Date.parse('2026-11-20T00:00:00Z');
  const ariaEvents = OCTOBER_EVENTS.filter((ev) => ev.venue.id === 'v-aria');
  for (const ev of ariaEvents) {
    assert.equal(isDirectCheckoutExcludedInventoryVenue(ev), true);
    assert.deepEqual(getConfirmedSkusForInventoryEvent(ev.id, nowMs), []);
  }

  const upcomingPartnerWithSkus = OCTOBER_EVENTS.filter(
    (ev) =>
      (ev.venue.id === 'v-justme' || ev.venue.id === 'v-pineta') &&
      getConfirmedSkusForInventoryEvent(ev.id, nowMs).length > 0,
  );
  assert.ok(upcomingPartnerWithSkus.length >= 1, 'Expected upcoming JustMe/Pineta inventory events with +20% SKUs');
  for (const ev of upcomingPartnerWithSkus) {
    for (const sku of getConfirmedSkusForInventoryEvent(ev.id, nowMs)) {
      assert.equal(getSkuFeeRate(sku, 'venue'), SINGLE_PASS_FEE_RATE);
    }
  }
});

test('/single-pass storefront stays at 8 venues with +20% fee and past events stay disabled', () => {
  assert.deepEqual(
    STOREFRONT_VENUES.map((v) => v.id),
    ['voya', 'pineta', 'repvblic', 'justme', 'justme-garda', 'bischeri', 'bobino', 'gate'],
  );
  assert.equal(SINGLE_PASS_ONLY_VENUE_IDS.size, 0);

  for (const vid of DISABLED_DIRECT_CHECKOUT_VENUE_IDS) {
    const sku = SINGLE_PASS_SKUS.find((s) => s.venueId === vid);
    assert.ok(sku, `Missing legacy SKU for ${vid}`);
    assert.equal(isCheckoutItemAllowed(sku, 'venue').ok, false);
    assert.equal(isCheckoutItemAllowed(sku, 'single-pass').ok, false);
  }

  assert.equal(isSinglePassStorefrontPath('/single-pass'), true);
  assert.equal(isSinglePassStorefrontPath('/it/single-pass'), true);
  assert.equal(isSinglePassStorefrontPath('/fr/single-pass/'), true);
  assert.equal(isSinglePassStorefrontPath('/events/foo?ref=/single-pass'), false);
});

test('Aria weekly events have no expired/404 Xceed links and public views never mention literal Stripe', () => {
  const ariaWeekly = weeklyEvents.filter((w) => w.clubSlug === 'aria');
  assert.equal(ariaWeekly.length, 3);
  for (const w of ariaWeekly) {
    assert.equal(w.xceedLink, undefined);
  }

  for (const rel of [
    'components/ThanksgivingJustMeDetailView.tsx',
    'components/PartenopeaJustMeDetailView.tsx',
    'components/OrthodoxNyeJustMeDetailView.tsx',
    'components/ChristmasVoyaDetailView.tsx',
    'components/BnplPaymentStrip.tsx',
  ]) {
    const src = fs.readFileSync(path.join(REPO_ROOT, rel), 'utf8');
    assert.equal(/\bstripe\b/i.test(src), false, `${rel} must never mention literal Stripe`);
  }

  const orthodoxSrc = fs.readFileSync(path.join(REPO_ROOT, 'components/OrthodoxNyeJustMeDetailView.tsx'), 'utf8');
  assert.equal(
    orthodoxSrc.includes('CapodannoOfficialPricingTable') || orthodoxSrc.includes('SinglePassVenueModule'),
    true,
  );

  const tgEn = getThanksgivingJustMeContent('en');
  assert.equal(tgEn.tocItems[1]?.id, 'official-xceed-booking');
  const cspIt = getPartenopeaJustMeContent('it');
  assert.equal(cspIt.tocItems[1]?.id, 'official-xceed-booking');
});
