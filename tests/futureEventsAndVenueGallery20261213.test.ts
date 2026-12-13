import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { getAlpineWinterHubCopy35 } from '../lib/alpine-winter/hubCopy35';
import { mockVenues } from '../lib/data';
import {
  computeEventEffectiveEndMs,
  formatActiveEventRangeLabel,
  isFutureOrLiveEvent,
  isMultiDayProgramSpan,
  parseRomeAwareTimestampMs,
} from '../lib/futureEventCutoff';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import { getVenueFutureGalleryCopy35 } from '../lib/i18n/venueFutureGalleryCopy35';
import { OCTOBER_EVENTS } from '../lib/octoberEvents';
import {
  getAllFutureAvailableVenueEvents,
  matchesVenueStrict,
} from '../lib/venueAllFutureEvents';
import { resolveVenueEventsForCarousel } from '../lib/venueDossiers35';
import { resolveVenueWeeklyHeroSchedule } from '../lib/venueWeeklyHero35';

const REPO_ROOT = path.resolve(__dirname, '..');

test('1. futureEventCutoff: Europe/Rome CET/CEST DST, night-shift 05:30 cutoff & multi-day clamping', () => {
  // Saturday Dec 12 2026 23:59 -> Sunday Dec 13 04:00 CET must be EXPIRED at Sunday Dec 13 14:00 CET
  const sun1400Cet = Date.parse('2026-12-13T14:00:00+01:00');
  assert.equal(
    isFutureOrLiveEvent(
      { startISO: '2026-12-12T23:59:00+01:00', endISO: '2026-12-13T04:00:00+01:00' },
      sun1400Cet,
    ),
    false,
  );
  // Still live at Sunday Dec 13 02:30 CET
  const sun0230Cet = Date.parse('2026-12-13T02:30:00+01:00');
  assert.equal(
    isFutureOrLiveEvent(
      { startISO: '2026-12-12T23:59:00+01:00', endISO: '2026-12-13T04:00:00+01:00' },
      sun0230Cet,
    ),
    true,
  );

  // Offset-naive night event without endISO defaults to 05:30 Europe/Rome next morning
  const naiveStart = '2026-12-19T23:00:00';
  const expectedEnd = Date.parse('2026-12-20T05:30:00+01:00');
  assert.equal(computeEventEffectiveEndMs({ startISO: naiveStart }), expectedEnd);

  // CEST summer DST (+02:00) offset-naive timestamp parsing
  const summerMs = parseRomeAwareTimestampMs('2027-07-10T23:00:00');
  assert.equal(summerMs, Date.parse('2027-07-10T23:00:00+02:00'));

  // Multi-day season overview card clamps past start date (Dec 8) to active Rome day (Dec 13)
  assert.equal(
    isMultiDayProgramSpan('2026-12-08T15:30:00+01:00', '2026-12-31T23:59:00+01:00'),
    true,
  );
  const clampedLabelIt = formatActiveEventRangeLabel({
    startISO: '2026-12-08T15:30:00+01:00',
    endISO: '2026-12-31T23:59:00+01:00',
    locale: 'it',
    nowMs: sun1400Cet,
  });
  assert.equal(/\b8\b|08/.test(clampedLabelIt), false, `Must not display past Dec 8 start: ${clampedLabelIt}`);
  assert.match(clampedLabelIt, /13/);
  assert.match(clampedLabelIt, /31/);
});

test('2. Alpine hub (/alps-apres-ski): zero past events & zero hardcoded past Dec 4 / 25 nights headings across 35 locales', () => {
  const refNow = Date.parse('2026-12-13T14:05:00+01:00');
  const alpineVenueIds = new Set([
    'v-the-box-courmayeur',
    'v-super-g-campiglio',
    'v-zangola-campiglio',
    'v-super-g-cortina',
    'v-super-g-cervinia',
  ]);
  const futureAlpineEvents = OCTOBER_EVENTS.filter(
    (ev) =>
      alpineVenueIds.has(ev.venue.id) &&
      isFutureOrLiveEvent({ startISO: ev.startISO, endISO: ev.endISO }, refNow),
  );
  assert.ok(futureAlpineEvents.length > 0, 'Expected future Alpine winter events');
  for (const ev of futureAlpineEvents) {
    const endMs = computeEventEffectiveEndMs({ startISO: ev.startISO, endISO: ev.endISO });
    assert.ok(endMs > refNow, `Past Alpine event leaked: ${ev.id} (${ev.startISO} -> ${ev.endISO})`);
    assert.equal(ev.startISO.startsWith('2026-12-07'), false, `Dec 7 past card must be excluded: ${ev.id}`);
    if (!isMultiDayProgramSpan(ev.startISO, ev.endISO)) {
      assert.equal(ev.startISO.startsWith('2026-12-08'), false, `Dec 8 single-day card must be excluded: ${ev.id}`);
    }
  }

  for (const loc of ALL_35_LOCALES) {
    const copy = getAlpineWinterHubCopy35(loc);
    assert.equal(
      /\b25\b/.test(copy.explorerLabels.datedSectionHeading),
      false,
      `Stale '25' count in ${loc} datedSectionHeading: ${copy.explorerLabels.datedSectionHeading}`,
    );
    assert.equal(
      /04\.12|4 dic|4 dec|4 de dic|4 déc|4\. Dez|4 de dez/i.test(copy.explorerLabels.datedSectionSubtitle),
      false,
      `Stale Dec 4 start date in ${loc} datedSectionSubtitle: ${copy.explorerLabels.datedSectionSubtitle}`,
    );
  }
});

test('3. Single-venue full future events gallery: untruncated JustMe (>40), zero Garda geo-leaks, Zangola Axel dates, single NYE card & 35 locales', () => {
  const refNow = Date.parse('2026-12-13T14:05:00+01:00');
  const justMe = mockVenues.find((v) => v.id === 'v-justme');
  const justMeGarda = mockVenues.find((v) => v.id === 'v-justme-garda');
  const zangola = mockVenues.find((v) => v.id === 'v-zangola-campiglio');
  const superGCortina = mockVenues.find((v) => v.id === 'v-super-g-cortina');
  assert.ok(justMe && justMeGarda && zangola && superGCortina);

  // Strict matching blocks cross-city & cross-resort leaks
  assert.equal(matchesVenueStrict('v-justme', 'Just Me Milano', justMeGarda), false);
  assert.equal(matchesVenueStrict('v-super-g-campiglio', 'Super G Madonna di Campiglio', superGCortina), false);

  // JustMe Milano must return ALL future dated events (>40, no .slice(0, 16) truncation) and at most 1 NYE card
  const justMeFuture = getAllFutureAvailableVenueEvents(justMe, 'it', refNow);
  assert.ok(
    justMeFuture.length > 40,
    `Expected >40 untruncated future events for JustMe Milano, got ${justMeFuture.length}`,
  );
  const justMeCarousel = resolveVenueEventsForCarousel(justMe, 'it');
  assert.ok(
    justMeCarousel.future.length > 40,
    `Expected VenueEventsAutoCarousel.future to be untruncated (>40), got ${justMeCarousel.future.length}`,
  );
  const nyeCards = justMeFuture.filter((c) => c.ymd === '2026-12-31');
  assert.equal(nyeCards.length, 1, `Expected exactly 1 Capodanno card on JustMe, got ${nyeCards.length}`);

  for (const card of justMeFuture) {
    assert.ok(card.endMs > refNow, `Expired card leaked on JustMe: ${card.id}`);
    assert.equal(card.imageSrc.startsWith('/images/venues/'), false, `Raw venue photo forbidden on event card: ${card.imageSrc}`);
    assert.equal(/\+\s*\d+\s*%/.test(card.priceLabel), false, `Fee percentage forbidden on card pill: ${card.priceLabel}`);
  }

  // JustMe Garda Lake must have ZERO Milan event links
  const gardaFuture = getAllFutureAvailableVenueEvents(justMeGarda, 'it', refNow);
  const gardaWeekly = resolveVenueWeeklyHeroSchedule(justMeGarda, 'it');
  for (const card of [...gardaFuture, ...gardaWeekly.cards]) {
    assert.equal(
      /just-?me-milano|torre-branca|parco-sempione/i.test(card.href),
      false,
      `Milan link leaked onto Garda venue page: ${card.href}`,
    );
  }

  // Zangola Madonna di Campiglio must include all future winter nights without duplicate dates or '$$$' price pills
  const zangolaFuture = getAllFutureAvailableVenueEvents(zangola, 'it', refNow);
  assert.ok(
    zangolaFuture.length >= 10,
    `Expected Zangola future gallery to include >=10 future winter nights, got ${zangolaFuture.length}`,
  );
  const singleDayZangolaDates = zangolaFuture
    .filter((c) => !isMultiDayProgramSpan(c.startISO, c.endISO))
    .map((c) => c.ymd);
  assert.equal(
    new Set(singleDayZangolaDates).size,
    singleDayZangolaDates.length,
    `Duplicate single-day dates found on Zangola: ${JSON.stringify(singleDayZangolaDates)}`,
  );
  for (const card of zangolaFuture) {
    assert.equal(/^\$+$/.test(card.priceLabel.trim()), false, `Raw '$$$' forbidden in priceLabel: ${card.priceLabel}`);
  }

  // All 35 locales must provide native copy without em-dashes or English fallback leakage
  for (const loc of ALL_35_LOCALES) {
    const copy = getVenueFutureGalleryCopy35(loc);
    const raw = JSON.stringify(copy);
    assert.equal(raw.includes('\u2014'), false, `Em-dash in venueFutureGalleryCopy35(${loc})`);
    assert.ok(copy.headingTemplate.includes('{venue}'), `Missing {venue} placeholder in ${loc}`);
    assert.ok(copy.countBadgeTemplate.includes('{count}'), `Missing {count} placeholder in ${loc}`);
    if (loc !== 'en') {
      assert.notEqual(
        copy.headingTemplate,
        'All Upcoming Scheduled Events at {venue}',
        `Unlocalized English heading fallback in ${loc}`,
      );
    }
  }

  // ClubPage source must never render pastVenueEvents and must render VenueAllFutureEventsGallery
  const clubPageSrc = fs.readFileSync(
    path.join(REPO_ROOT, 'app/[locale]/clubs/[slug]/page.tsx'),
    'utf-8',
  );
  assert.equal(clubPageSrc.includes('pastVenueEvents'), false, 'pastVenueEvents must be removed from clubs/[slug]/page.tsx');
  assert.equal(clubPageSrc.includes('VenueAllFutureEventsGallery'), true);
});
