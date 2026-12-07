import assert from 'node:assert/strict';
import test from 'node:test';
import { NextRequest } from 'next/server';
import { getAllCalendarEvents } from '../lib/calendarEvents';
import {
  CAPODANNO_EVENTS,
  allCapodannoEventsIncludingTemporarilyHidden,
  getCapodannoEventBySlug,
  getCapodannoEventForClub,
} from '../lib/capodannoEvents';
import {
  CAPODANNO_EVENT_BASE_SLUGS,
  capodannoCategoryPath,
  capodannoEventSlug,
} from '../lib/capodanno/routes';
import {
  allGuidesIncludingTemporarilyHidden,
  allMockEventsIncludingTemporarilyHidden,
  allVenuesIncludingTemporarilyHidden,
  getEventBySlug,
  getVenueById,
  getVenueBySlug,
  mockEvents,
  mockGuides,
  mockVenues,
} from '../lib/data';
import {
  allWeeklyEventsIncludingTemporarilyHidden,
  getWeeklyEventBySlug,
  weeklyEvents,
} from '../lib/eventsConfig';
import { CENA_CANTATA_35_PACKS, CENA_CANTATA_VENUES } from '../lib/i18n/cenaCantataSeo35';
import { getLocalizedDir35 } from '../lib/i18n/dirTokens35';
import { enabledLocaleCodes, localePrefix } from '../lib/i18n/locales';
import {
  SLUG_TOKENS_35,
  VENUE_SLUGS_35,
  isKnownActiveVenueSlug,
  localizeInternalHref,
} from '../lib/i18n/localizedSlugs35';
import { V01_SITE_COPY_35 } from '../lib/i18n/v01SiteCopy35';
import { OCTOBER_EVENTS, OCTOBER_EVENTS_INVENTORY } from '../lib/octoberEvents';
import {
  SINGLE_PASS_SKUS,
  getConfirmedSkusForInventoryEvent,
  getSkusForVenue,
  getVenueIdByEventSlug,
  isCheckoutItemAllowed,
} from '../lib/single-pass/catalog';
import {
  buildCapodannoSitemapEntries,
  buildClubsSitemapEntries,
  buildCoreHubSitemapEntries,
  buildEventsSitemapEntries,
} from '../lib/sitemapBuilder';
import { buildTasteExplorerData } from '../lib/tasteExplorerData';
import {
  TEMPORARILY_HIDDEN_VENUE_IDS,
  getTemporarilyHiddenGuideIds,
} from '../lib/temporarilyHiddenVenues';
import { middleware } from '../middleware';

const mkBotReq = (pathnameWithSearch: string) =>
  new NextRequest(`https://nightlifemilan.com${pathnameWithSearch}`, {
    headers: {
      'user-agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
    },
  });

test('Gattopardo (v-gattopardo) is temporarily hidden across venues, present/future/past events, UI data, and sitemaps while raw source data remains intact', async () => {
  assert.equal(TEMPORARILY_HIDDEN_VENUE_IDS.has('v-gattopardo'), true);

  // 1. Source records remain intact for non-destructive restoration
  assert.ok(allVenuesIncludingTemporarilyHidden.some((v) => v.id === 'v-gattopardo'));
  assert.ok(
    allCapodannoEventsIncludingTemporarilyHidden.some(
      (e) => e.slug === 'capodanno-il-gattopardo-milano',
    ),
  );
  assert.equal(
    allWeeklyEventsIncludingTemporarilyHidden.filter((e) => e.clubSlug === 'gattopardo').length,
    2,
  );
  assert.equal(
    allMockEventsIncludingTemporarilyHidden.filter((e) => e.venueId === 'v-gattopardo').length,
    2,
  );
  assert.equal(
    OCTOBER_EVENTS_INVENTORY.events.filter((e) => e.venue.id === 'v-gattopardo').length,
    9,
  );
  assert.equal(allGuidesIncludingTemporarilyHidden.length, 153);
  assert.equal(mockGuides.length, 153 - getTemporarilyHiddenGuideIds().size);

  // 2. Public exports exclude Gattopardo & all its events
  assert.equal(mockVenues.some((v) => v.id === 'v-gattopardo'), false);
  assert.equal(getVenueById('v-gattopardo'), undefined);
  assert.equal(getVenueBySlug('gattopardo-milano', 'it'), undefined);
  assert.equal(isKnownActiveVenueSlug('gattopardo-milano'), false);
  assert.equal(isKnownActiveVenueSlug('il-gattopardo'), false);

  assert.equal(CAPODANNO_EVENTS.some((e) => e.slug.includes('gattopardo')), false);
  assert.equal(CAPODANNO_EVENT_BASE_SLUGS.includes('capodanno-il-gattopardo-milano'), false);
  assert.equal(getCapodannoEventBySlug('capodanno-il-gattopardo-milano'), undefined);
  assert.equal(getCapodannoEventForClub('gattopardo-milano', 'Il Gattopardo'), undefined);

  assert.equal(OCTOBER_EVENTS.some((e) => e.venue.id === 'v-gattopardo'), false);
  assert.equal(weeklyEvents.some((e) => e.clubSlug === 'gattopardo'), false);
  assert.equal(getWeeklyEventBySlug('gattopardo-friday-friday-chandelier-gala'), undefined);
  assert.equal(getWeeklyEventBySlug('gattopardo-saturday-saturday-grand-nave-party'), undefined);

  assert.equal(mockEvents.some((e) => e.venueId === 'v-gattopardo'), false);
  assert.equal(getEventBySlug('gattopardo-saturday-06-06-2026', 'en'), undefined);
  assert.equal(getEventBySlug('gattopardo-sabato-06-06-2026', 'it'), undefined);

  const calEvents = await getAllCalendarEvents();
  assert.equal(calEvents.some((i) => i.event.venueId === 'v-gattopardo'), false);

  // 3. Checkout & SKU selectors block Gattopardo while keeping internal fee invariants intact
  assert.equal(getVenueIdByEventSlug('capodanno-il-gattopardo-milano'), 'il-gattopardo');
  assert.ok(SINGLE_PASS_SKUS.some((s) => s.venueId === 'il-gattopardo'));
  assert.deepEqual(getSkusForVenue('il-gattopardo'), []);
  assert.deepEqual(getConfirmedSkusForInventoryEvent('gattopardo-20261204'), []);
  assert.equal(isCheckoutItemAllowed({ venueId: 'il-gattopardo' }, 'venue').ok, false);
  assert.equal(isCheckoutItemAllowed({ venueId: 'il-gattopardo' }, 'single-pass').ok, false);

  // 4. 35-language UI copy & explorer modules exclude Gattopardo
  assert.equal(CENA_CANTATA_VENUES.some((v) => /gattopardo/i.test(v.name)), false);
  for (const loc of enabledLocaleCodes) {
    assert.doesNotMatch(
      V01_SITE_COPY_35[loc].partner.subtitle,
      /gattopardo/i,
      `partner.subtitle (${loc}) still mentions Gattopardo`,
    );
    assert.doesNotMatch(
      CENA_CANTATA_35_PACKS[loc].nyeFaqA,
      /gattopardo/i,
      `CENA_CANTATA_35_PACKS[${loc}].nyeFaqA still mentions Gattopardo`,
    );
    const explorer = buildTasteExplorerData(
      'clubbing',
      loc,
      `https://nightlifemilan.com/${loc}/guides/test`,
    );
    assert.equal(explorer.items.some((i) => /gattopardo/i.test(i.id + ' ' + i.name)), false);
  }

  // 5. Zero Gattopardo URLs in clubs, events, capodanno, or core sitemaps
  for (const [label, entries] of [
    ['sitemap-core.xml', buildCoreHubSitemapEntries()],
    ['sitemap-clubs.xml', buildClubsSitemapEntries()],
    ['sitemap-capodanno.xml', buildCapodannoSitemapEntries()],
    ['sitemap-events.xml', buildEventsSitemapEntries()],
  ] as const) {
    const leaked = entries.filter((e) => /gattopardo/i.test(e.url));
    assert.equal(leaked.length, 0, `${label} leaked Gattopardo URLs: ${leaked.map((x) => x.url).join(', ')}`);
  }
});

test('All Gattopardo club & event URLs (dated, NYE 2027, weekly, past, aliases) issue 1-hop HTTP 307 across all 35 locales to 200 OK hubs', async () => {
  const datedSlugs = [
    'gattopardo-fri-il-gattopardo-milano-2026-12-04',
    'gattopardo-sat-il-gattopardo-milano-2026-12-05',
    'gattopardo-mon-il-gattopardo-milano-2026-12-07',
    'gattopardo-fri-il-gattopardo-milano-2026-12-11',
    'gattopardo-sat-il-gattopardo-milano-2026-12-12',
    'gattopardo-fri-il-gattopardo-milano-2026-12-18',
    'gattopardo-sat-il-gattopardo-milano-2026-12-19',
    'gattopardo-fri-il-gattopardo-milano-2026-12-25',
    'gattopardo-sat-il-gattopardo-milano-2026-12-26',
  ];

  for (const loc of enabledLocaleCodes) {
    const lp = localePrefix(loc);
    const clubsDir = getLocalizedDir35('clubs', loc);
    const eventsDir = getLocalizedDir35('events', loc);
    const tk = SLUG_TOKENS_35[loc];

    const expectedClubsHub = localizeInternalHref(loc === 'en' ? '/clubs' : `/${loc}/clubs`, loc);
    const expectedEventsHub = localizeInternalHref(loc === 'en' ? '/events' : `/${loc}/events`, loc);
    const expectedNyeHub = capodannoCategoryPath('capodanno-2027', loc);

    // Verify all 3 hubs themselves settle in 0 hops (200 OK, zero redirect chain)
    for (const hubPath of [expectedClubsHub, expectedEventsHub, expectedNyeHub]) {
      const hubRes = await middleware(mkBotReq(hubPath));
      assert.equal(hubRes.status, 200, `Hub ${hubPath} (${loc}) must return 200 OK`);
      assert.equal(hubRes.headers.get('location'), null, `Hub ${hubPath} (${loc}) must not redirect`);
    }

    // Club sheet & aliases -> 307 to expectedClubsHub
    const locClubSlug = VENUE_SLUGS_35['v-gattopardo'][loc];
    for (const clubUrl of [
      `${lp}/${clubsDir}/${locClubSlug}`,
      `${lp}/${clubsDir}/gattopardo-milano`,
      `${lp}/${clubsDir}/il-gattopardo`,
      `${lp}/gattopardo-milano`,
    ]) {
      const res = await middleware(mkBotReq(clubUrl));
      assert.equal(res.status, 307, `Expected 307 on ${clubUrl}`);
      assert.equal(new URL(res.headers.get('location')!).pathname, expectedClubsHub);
    }

    // Capodanno 2027 localized event sheet -> 307 to expectedNyeHub
    const locNyeSlug = capodannoEventSlug('capodanno-il-gattopardo-milano', loc);
    for (const nyeUrl of [
      `${lp}/${eventsDir}/${locNyeSlug}`,
      `${lp}/${eventsDir}/capodanno-il-gattopardo-milano`,
      `${lp}/${eventsDir}/capodanno-2027/${locNyeSlug}`,
    ]) {
      const res = await middleware(mkBotReq(nyeUrl));
      assert.equal(res.status, 307, `Expected 307 on ${nyeUrl}`);
      assert.equal(new URL(res.headers.get('location')!).pathname, expectedNyeHub);
    }

    // Dated, weekly & past Gattopardo events -> 307 to expectedEventsHub
    const sampleDated =
      loc === 'en'
        ? datedSlugs[0]
        : `${tk.party}-${tk.milan}-${datedSlugs[0]}`;
    for (const evUrl of [
      `${lp}/${eventsDir}/${sampleDated}`,
      `${lp}/${eventsDir}/gattopardo-friday-friday-chandelier-gala`,
      `${lp}/${eventsDir}/gattopardo-saturday-saturday-grand-nave-party`,
      `${lp}/${eventsDir}/gattopardo-saturday-06-06-2026`,
      `${lp}/${eventsDir}/gattopardo-sabato-06-06-2026`,
      `${lp}/${eventsDir}/gattopardo-friday-12-06-2026`,
      `${lp}/${eventsDir}/gattopardo-venerdi-12-06-2026`,
    ]) {
      const res = await middleware(mkBotReq(evUrl));
      assert.equal(res.status, 307, `Expected 307 on ${evUrl}`);
      assert.equal(new URL(res.headers.get('location')!).pathname, expectedEventsHub);
    }
  }

  // Edge cases: all 9 dated EN slugs, /en/* prefix, ?q= param strip in 1 hop, deprecated locale prefix
  for (const ds of datedSlugs) {
    const res = await middleware(mkBotReq(`/events/${ds}`));
    assert.equal(res.status, 307);
    assert.equal(new URL(res.headers.get('location')!).pathname, '/events');
  }

  const enPrefixedWithQuery = await middleware(
    mkBotReq('/en/clubs/gattopardo-milano?q=test&utm_source=ig'),
  );
  assert.equal(enPrefixedWithQuery.status, 307);
  const parsedLoc = new URL(enPrefixedWithQuery.headers.get('location')!);
  assert.equal(parsedLoc.pathname, '/clubs');
  assert.equal(parsedLoc.search, '?utm_source=ig');

  const depLocaleRes = await middleware(mkBotReq('/pt-br/clubs/gattopardo-milano'));
  assert.equal(depLocaleRes.status, 307);
  assert.equal(
    new URL(depLocaleRes.headers.get('location')!).pathname,
    localizeInternalHref('/pt/clubs', 'pt'),
  );
});
