import assert from 'node:assert/strict';
import test from 'node:test';
import { NextRequest } from 'next/server';
import { getAllCalendarEvents } from '../lib/calendarEvents';
import {
  CAPODANNO_CATEGORY_PAGES,
  CAPODANNO_EVENTS,
  allCapodannoEventsIncludingTemporarilyHidden,
  getCapodannoEventBySlug,
  getCapodannoEventForClub,
  getCapodannoEventsForMode,
} from '../lib/capodannoEvents';
import { CAPODANNO_MASTER_SEO_35 } from '../lib/capodanno/capodannoMasterSeo35';
import { getCeresio7ClosedNyeContent } from '../lib/capodanno/ceresio7Closed35';
import { getCapodannoLocalizedEventContent } from '../lib/capodanno/i18n';
import {
  CAPODANNO_EVENT_BASE_SLUGS,
  capodannoCategoryPath,
  capodannoEventSlug,
  isHiddenCapodannoEventLocalizedSlug,
} from '../lib/capodanno/routes';
import {
  allGuidesIncludingTemporarilyHidden,
  allMockEventsIncludingTemporarilyHidden,
  allVenuesIncludingTemporarilyHidden,
  getEventBySlug,
  getGuideBySlug,
  getVenueById,
  getVenueBySlug,
  mockEvents,
  mockGuides,
  mockVenues,
  mockZones,
} from '../lib/data';
import {
  allWeeklyEventsIncludingTemporarilyHidden,
  getWeeklyEventBySlug,
  weeklyEvents,
} from '../lib/eventsConfig';
import { TERRAZZA21_OLD_GUIDE_SLUGS_35 } from './fixtures/terrazza21OldGuideSlugs35';
import { CENA_CANTATA_35_PACKS, CENA_CANTATA_VENUES } from '../lib/i18n/cenaCantataSeo35';
import { resolveContextualSiloCards } from '../lib/i18n/contextualSilo35';
import { getLocalizedDir35 } from '../lib/i18n/dirTokens35';
import { getHubSeoMeta35 } from '../lib/i18n/hubSeoMeta35';
import { enabledLocaleCodes, localePrefix } from '../lib/i18n/locales';
import {
  SLUG_TOKENS_35,
  VENUE_SLUGS_35,
  getExistingGuideSlug35,
  isKnownActiveVenueSlug,
  localizeInternalHref,
} from '../lib/i18n/localizedSlugs35';
import { V01_SITE_COPY_35 } from '../lib/i18n/v01SiteCopy35';
import { getZoneLocalized35, getGenreLocalized35 } from '../lib/i18n/zonesAndGenres35';
import { OCTOBER_EVENTS, OCTOBER_EVENTS_INVENTORY } from '../lib/octoberEvents';
import {
  SINGLE_PASS_SKUS,
  SINGLE_PASS_VENUES,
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
  buildGuidesTaxonomySitemapEntries,
} from '../lib/sitemapBuilder';
import { buildTasteExplorerData } from '../lib/tasteExplorerData';
import {
  TEMPORARILY_HIDDEN_VENUE_IDS,
  getTemporarilyHiddenGuideRedirectId,
  isTemporarilyHiddenGuideId,
  isTemporarilyHiddenGuideSlug,
} from '../lib/temporarilyHiddenVenues';
import { middleware } from '../middleware';

const FORBIDDEN_TD21_RE =
  /terrazza[-_\s]*(?:duomo[-_\s]*)?21|\bduomo[-_\s]*21\b|terrazza[-_\s]*ma\.?re/i;

const mkBotReq = (pathnameWithSearch: string) =>
  new NextRequest(`https://nightlifemilan.com${pathnameWithSearch}`, {
    headers: {
      'user-agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
    },
  });

test('Terrazza Duomo 21 (v-terrazza21, Capodanno & MA.RE, weekly/dated/past events) is completely hidden with ZERO mentions across all 35 locales', async () => {
  assert.equal(TEMPORARILY_HIDDEN_VENUE_IDS.has('v-terrazza21'), true);
  // g-32 is public again (4 Dec 2026) as the Voya guide: only its old Terrazza URLs stay hidden.
  assert.equal(isTemporarilyHiddenGuideId('g-32'), false);
  assert.equal(getTemporarilyHiddenGuideRedirectId('g-32'), 'g-32');

  // 1. Raw source records remain intact on disk
  assert.ok(allVenuesIncludingTemporarilyHidden.some((v) => v.id === 'v-terrazza21'));
  assert.ok(
    allCapodannoEventsIncludingTemporarilyHidden.some(
      (e) => e.slug === 'capodanno-terrazza-duomo-21',
    ),
  );
  assert.equal(
    allWeeklyEventsIncludingTemporarilyHidden.filter((e) => e.clubSlug === 'terrazza21').length,
    3,
  );
  assert.equal(
    allMockEventsIncludingTemporarilyHidden.filter((e) => e.venueId === 'v-terrazza21').length,
    2,
  );
  assert.equal(
    OCTOBER_EVENTS_INVENTORY.events.filter((e) => e.venue.id === 'v-terrazza21').length,
    13,
  );
  assert.equal(allGuidesIncludingTemporarilyHidden.length, 149);
  assert.ok(allGuidesIncludingTemporarilyHidden.some((g) => g.id === 'g-32'));

  // 2. Other "Terrazza" venues (Terrazza Gallia, Terrazza Aperol, Terrazza Triennale) remain 100% active
  assert.ok(mockVenues.some((v) => v.id === 'v-terrazza-gallia-milano'));
  assert.ok(mockVenues.some((v) => v.id === 'v-terrazza-aperol-milano'));
  assert.ok(mockVenues.some((v) => v.id === 'v-innocenti-evasioni-terrazza-triennale'));
  assert.ok(
    CAPODANNO_EVENTS.some((e) => e.slug === 'capodanno-terrazza-gallia-excelsior-milano'),
  );

  // 3. Public exports exclude v-terrazza21, its regular/dated events and its Capodanno; g-32 answers only on its new slugs
  assert.equal(mockVenues.some((v) => v.id === 'v-terrazza21'), false);
  assert.equal(getVenueById('v-terrazza21'), undefined);
  assert.equal(getVenueBySlug('terrazza-21', 'it'), undefined);
  assert.equal(getVenueBySlug('terrazza-duomo-21', 'en'), undefined);
  assert.equal(isKnownActiveVenueSlug('terrazza-21'), false);
  assert.equal(isKnownActiveVenueSlug('terrazza-duomo-21'), false);

  assert.equal(CAPODANNO_EVENTS.some((e) => FORBIDDEN_TD21_RE.test(e.slug + ' ' + e.venueName)), false);
  assert.equal(CAPODANNO_EVENT_BASE_SLUGS.includes('capodanno-terrazza-duomo-21'), false);
  assert.equal(getCapodannoEventBySlug('capodanno-terrazza-duomo-21'), undefined);
  assert.equal(getCapodannoEventForClub('terrazza-21', 'Terrazza Duomo 21'), undefined);

  assert.equal(OCTOBER_EVENTS.some((e) => e.venue.id === 'v-terrazza21'), false);
  assert.equal(weeklyEvents.some((e) => e.clubSlug === 'terrazza21'), false);
  assert.equal(getWeeklyEventBySlug('terrazza21-saturday-saturday-skyline'), undefined);
  assert.equal(mockEvents.some((e) => e.venueId === 'v-terrazza21'), false);
  assert.equal(getEventBySlug('terrazza21-sunset-aperitivo-04-07-2026', 'en'), undefined);

  const calEvents = await getAllCalendarEvents();
  assert.equal(calEvents.some((i) => i.event.venueId === 'v-terrazza21'), false);

  assert.equal(mockGuides.length, 149);
  assert.equal(mockGuides.some((g) => g.id === 'g-32'), true);
  assert.equal(getGuideBySlug(getExistingGuideSlug35('g-32', 'it'), 'it')?.id, 'g-32');
  assert.equal(getGuideBySlug('terrazza-duomo-21-milan-vip-tables-dress-code-guide', 'en'), undefined);
  assert.equal(getGuideBySlug('guida-terrazza-duomo-21-milano-tavoli-vip-dress-code', 'it'), undefined);

  // 4. Single-Pass & checkout block Terrazza Duomo 21
  assert.equal(getVenueIdByEventSlug('capodanno-terrazza-duomo-21'), 'terrazza-duomo-21');
  assert.ok(SINGLE_PASS_SKUS.some((s) => s.venueId === 'terrazza-duomo-21'));
  assert.equal(SINGLE_PASS_VENUES.some((v) => v.id === 'terrazza-duomo-21'), false);
  assert.deepEqual(getSkusForVenue('terrazza-duomo-21'), []);
  assert.deepEqual(getConfirmedSkusForInventoryEvent('terrazza21-20261205'), []);
  assert.equal(isCheckoutItemAllowed({ venueId: 'terrazza-duomo-21' }, 'venue').ok, false);
  assert.equal(isCheckoutItemAllowed({ venueId: 'terrazza-duomo-21' }, 'single-pass').ok, false);

  // 5. ZERO mentions across all 35 locales in UI copy, Capodanno categories/events, zones, genres, hubs, silo, and ALL 145 guides!
  assert.equal(CENA_CANTATA_VENUES.some((v) => FORBIDDEN_TD21_RE.test(v.name)), false);
  for (const cat of CAPODANNO_CATEGORY_PAGES) {
    const catBlob = `${cat.titleIt} ${cat.titleEn} ${cat.subtitleIt} ${cat.subtitleEn} ${cat.quickAnswerIt} ${cat.quickAnswerEn}`;
    assert.doesNotMatch(catBlob, FORBIDDEN_TD21_RE, `Capodanno category ${cat.slug} still mentions Terrazza 21`);
  }
  for (const z of mockZones) {
    assert.doesNotMatch(
      `${z.description.en} ${z.description.it || ''} ${z.metaDescription?.en || ''} ${z.metaDescription?.it || ''}`,
      FORBIDDEN_TD21_RE,
      `Zone ${z.slug} still mentions Terrazza 21`,
    );
  }

  for (const loc of enabledLocaleCodes) {
    assert.doesNotMatch(
      V01_SITE_COPY_35[loc].partner.subtitle,
      FORBIDDEN_TD21_RE,
      `V01 partner.subtitle (${loc}) still mentions Terrazza 21`,
    );
    assert.doesNotMatch(
      JSON.stringify(CAPODANNO_MASTER_SEO_35[loc]),
      FORBIDDEN_TD21_RE,
      `CAPODANNO_MASTER_SEO_35[${loc}] still mentions Terrazza 21`,
    );
    assert.doesNotMatch(
      JSON.stringify(getCeresio7ClosedNyeContent(loc)),
      FORBIDDEN_TD21_RE,
      `Ceresio 7 closed NYE content (${loc}) still mentions Terrazza 21`,
    );
    assert.doesNotMatch(
      getHubSeoMeta35('rooftops', loc).description,
      FORBIDDEN_TD21_RE,
      `hubSeoMeta35 rooftops (${loc}) still mentions Terrazza 21`,
    );
    assert.doesNotMatch(
      CENA_CANTATA_35_PACKS[loc].nyeFaqA,
      FORBIDDEN_TD21_RE,
      `CENA_CANTATA_35_PACKS[${loc}] still mentions Terrazza 21`,
    );
    for (const zSlug of ['brera', 'duomo-san-babila'] as const) {
      assert.doesNotMatch(
        JSON.stringify(getZoneLocalized35(zSlug, loc)),
        FORBIDDEN_TD21_RE,
        `Zone ${zSlug} (${loc}) still mentions Terrazza 21`,
      );
    }
    const houseLoc = getGenreLocalized35('house', loc);
    assert.doesNotMatch(JSON.stringify(houseLoc), FORBIDDEN_TD21_RE);

    const silo = resolveContextualSiloCards(loc, '/rooftops', '/rooftops');
    assert.doesNotMatch(JSON.stringify(silo), FORBIDDEN_TD21_RE);

    const explorer = buildTasteExplorerData('clubbing', loc, `https://nightlifemilan.com/${loc}/guides/test`);
    assert.equal(explorer.items.some((i) => FORBIDDEN_TD21_RE.test(i.id + ' ' + i.name)), false);

    // Check every single one of the 145 active guides in this locale (145 x 35 = 5,075 guide renders)
    for (const g of mockGuides) {
      const title = g.title[loc] || g.title.en || '';
      const excerpt = g.excerpt[loc] || g.excerpt.en || '';
      assert.doesNotMatch(title, FORBIDDEN_TD21_RE, `Guide ${g.id} title (${loc}) mentions Terrazza 21`);
      assert.doesNotMatch(excerpt, FORBIDDEN_TD21_RE, `Guide ${g.id} excerpt (${loc}) mentions Terrazza 21`);
      for (const sec of g.sections || []) {
        const h = sec.heading[loc] || sec.heading.en || '';
        const c = sec.content[loc] || sec.content.en || '';
        assert.doesNotMatch(h, FORBIDDEN_TD21_RE, `Guide ${g.id} sec ${sec.id} heading (${loc}) mentions Terrazza 21`);
        assert.doesNotMatch(c, FORBIDDEN_TD21_RE, `Guide ${g.id} sec ${sec.id} content (${loc}) mentions Terrazza 21`);
      }
      for (const faq of g.faqs || []) {
        const q = faq.question[loc] || faq.question.en || '';
        const a = faq.answer[loc] || faq.answer.en || '';
        assert.doesNotMatch(q, FORBIDDEN_TD21_RE, `Guide ${g.id} faq Q (${loc}) mentions Terrazza 21`);
        assert.doesNotMatch(a, FORBIDDEN_TD21_RE, `Guide ${g.id} faq A (${loc}) mentions Terrazza 21`);
      }
    }
  }

  // Also check active Capodanno events localized in IT & EN for zero mentions / alternativeSlugs
  for (const ev of CAPODANNO_EVENTS) {
    for (const loc of ['it', 'en'] as const) {
      const content = getCapodannoLocalizedEventContent(ev, loc);
      assert.equal(
        (content.alternativeSlugs || []).includes('capodanno-terrazza-duomo-21'),
        false,
        `Active Capodanno ${ev.slug} (${loc}) still references capodanno-terrazza-duomo-21 in alternativeSlugs`,
      );
      assert.doesNotMatch(
        `${content.description} ${content.priceSummary}`,
        FORBIDDEN_TD21_RE,
        `Active Capodanno ${ev.slug} (${loc}) still mentions Terrazza 21`,
      );
    }
  }

  // 6. Zero Terrazza 21 URLs in ALL 5 sitemaps (core, clubs, capodanno, events, guides)
  for (const [label, entries] of [
    ['sitemap-core.xml', buildCoreHubSitemapEntries()],
    ['sitemap-clubs.xml', buildClubsSitemapEntries()],
    ['sitemap-capodanno.xml', buildCapodannoSitemapEntries()],
    ['sitemap-events.xml', buildEventsSitemapEntries()],
    ['sitemap-guides.xml', buildGuidesTaxonomySitemapEntries()],
  ] as const) {
    const leaked = entries.filter((e) => FORBIDDEN_TD21_RE.test(e.url));
    assert.equal(leaked.length, 0, `${label} leaked Terrazza 21 URLs: ${leaked.map((x) => x.url).join(', ')}`);
  }
});

test('All Terrazza Duomo 21 club, regular/dated/past event, Capodanno 2027, and old Guide g-32 URLs issue 1-hop HTTP 307 across all 35 locales', async () => {
  const datedSlugs = [
    'duomo-sunset-lounge-terrazza-duomo-21-2026-12-03',
    'duomo-friday-club-terrazza-duomo-21-2026-12-04',
    'duomo-saturday-skyline-terrazza-duomo-21-2026-12-05',
    'duomo-sant-ambrogio-terrazza-duomo-21-2026-12-07',
    'duomo-sunset-lounge-terrazza-duomo-21-2026-12-10',
    'duomo-friday-club-terrazza-duomo-21-2026-12-11',
    'duomo-saturday-skyline-terrazza-duomo-21-2026-12-12',
    'duomo-sunset-lounge-terrazza-duomo-21-2026-12-17',
    'duomo-friday-club-terrazza-duomo-21-2026-12-18',
    'duomo-saturday-skyline-terrazza-duomo-21-2026-12-19',
    'christmas-eve-duomo-terrazza-duomo-21-2026-12-24',
    'christmas-night-duomo-terrazza-duomo-21-2026-12-25',
    'santo-stefano-skyline-terrazza-duomo-21-2026-12-26',
  ];

  for (const loc of enabledLocaleCodes) {
    const lp = localePrefix(loc);
    const clubsDir = getLocalizedDir35('clubs', loc);
    const eventsDir = getLocalizedDir35('events', loc);
    const guidesDir = getLocalizedDir35('guides', loc);
    const tk = SLUG_TOKENS_35[loc];

    const expectedClubsHub = localizeInternalHref(loc === 'en' ? '/clubs' : `/${loc}/clubs`, loc);
    const expectedEventsHub = localizeInternalHref(loc === 'en' ? '/events' : `/${loc}/events`, loc);
    const expectedVoyaGuide = `${lp}/${guidesDir}/${getExistingGuideSlug35('g-32', loc)}`;
    const expectedNyeHub = capodannoCategoryPath('capodanno-2027', loc);

    // 1. Club sheet & aliases -> 1-hop 307 to localized /clubs
    const locClubSlug = VENUE_SLUGS_35['v-terrazza21'][loc];
    for (const clubUrl of [
      `${lp}/${clubsDir}/${locClubSlug}`,
      `${lp}/${clubsDir}/terrazza-21`,
      `${lp}/${clubsDir}/terrazza-duomo-21`,
      `${lp}/${clubsDir}/terrazza-21-milano`,
      `${lp}/terrazza-21`,
    ]) {
      const res = await middleware(mkBotReq(clubUrl));
      assert.equal(res.status, 307, `Expected 307 on ${clubUrl}`);
      assert.equal(new URL(res.headers.get('location')!).pathname, expectedClubsHub);
    }

    // 2. Capodanno 2027 localized event sheet & aliases -> 1-hop 307 to localized Capodanno 2027 hub
    const locNyeSlug = capodannoEventSlug('capodanno-terrazza-duomo-21', loc);
    assert.equal(isHiddenCapodannoEventLocalizedSlug(locNyeSlug), true);
    for (const nyeUrl of [
      `${lp}/${eventsDir}/${locNyeSlug}`,
      `${lp}/${eventsDir}/capodanno-terrazza-duomo-21`,
      `${lp}/${eventsDir}/capodanno-terrazza-duomo-21-milano-2027`,
      `${lp}/${eventsDir}/new-years-eve-terrazza-duomo-21-milan-2027`,
      `${lp}/${eventsDir}/capodanno-terrazza-mare`,
      `${lp}/${eventsDir}/new-years-eve-terrazza-mare-2027`,
      `${lp}/${eventsDir}/capodanno-2027/${locNyeSlug}`,
    ]) {
      const res = await middleware(mkBotReq(nyeUrl));
      assert.equal(res.status, 307, `Expected 307 on ${nyeUrl}`);
      assert.equal(new URL(res.headers.get('location')!).pathname, expectedNyeHub);
    }

    // 3. Old guide g-32 localized slug & aliases -> 1-hop 307 to the new localized g-32 (Voya) guide
    const locGuideSlug = TERRAZZA21_OLD_GUIDE_SLUGS_35[loc];
    assert.equal(isTemporarilyHiddenGuideSlug(locGuideSlug), true);
    for (const guideUrl of [
      `${lp}/${guidesDir}/${locGuideSlug}`,
      `${lp}/${guidesDir}/terrazza-duomo-21-milan`,
      `${lp}/${guidesDir}/g-32`,
    ]) {
      const res = await middleware(mkBotReq(guideUrl));
      assert.equal(res.status, 307, `Expected 307 on ${guideUrl}`);
      assert.equal(new URL(res.headers.get('location')!).pathname, expectedVoyaGuide);
    }

    // 4. Weekly, dated & past Terrazza 21 events -> 1-hop 307 to localized /events
    const sampleDated =
      loc === 'en' ? datedSlugs[0] : `${tk.party}-${tk.milan}-${datedSlugs[0]}`;
    for (const evUrl of [
      `${lp}/${eventsDir}/${sampleDated}`,
      `${lp}/${eventsDir}/terrazza21-thursday-thursday-sunset-lounge`,
      `${lp}/${eventsDir}/terrazza21-friday-friday-cathedral-club`,
      `${lp}/${eventsDir}/terrazza21-saturday-saturday-skyline`,
      `${lp}/${eventsDir}/terrazza-duomo-21-milano-sabato-saturday-skyline-festa`,
      `${lp}/${eventsDir}/terrazza21-sunset-aperitivo-06-06-2026`,
      `${lp}/${eventsDir}/terrazza21-sunset-aperitivo-04-07-2026`,
    ]) {
      const res = await middleware(mkBotReq(evUrl));
      assert.equal(res.status, 307, `Expected 307 on ${evUrl}`);
      assert.equal(new URL(res.headers.get('location')!).pathname, expectedEventsHub);
    }
  }

  for (const ds of datedSlugs) {
    const res = await middleware(mkBotReq(`/events/${ds}`));
    assert.equal(res.status, 307);
    assert.equal(new URL(res.headers.get('location')!).pathname, '/events');
  }
});
