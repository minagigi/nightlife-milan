import { llmsT } from '@/lib/llms/llmsI18n';
import { isSoldOutClub } from '@/lib/soldOutVenues';
import { isSoldOutBadgeNye } from '@/lib/capodanno/soldOutPricesVisibleNye';
import { getWords35 } from '@/lib/capodanno/capodannoUi35';
import { formatCapodannoHours35 } from '@/lib/capodanno/capodannoUi35';
import { getCapodannoLocalizedEventTitle } from '@/lib/capodanno/i18n';
import { capodannoEventPath } from '@/lib/capodanno/routes';
import { getCapodannoEventForClub } from '@/lib/capodannoEvents';
import { toCardPoster4x5 } from '@/lib/cardPoster4x5';
import { christmasVoyaPath } from '@/lib/christmas/voya35';
import { getConciergeBookingUrl } from '@/lib/conciergeBooking';
import { mockEvents } from '@/lib/data';
import { weeklyEvents } from '@/lib/eventsConfig';
import {
  CAPODANNO_2027_WINDOW,
  CHRISTMAS_VOYA_2026_WINDOW,
  ORTHODOX_NYE_2027_WINDOW,
  computeEventEffectiveEndMs,
  formatActiveEventRangeLabel,
  isFutureOrLiveEvent,
  isMultiDayProgramSpan,
  parseRomeAwareTimestampMs,
  romeMonthFromMs,
  romeWallToUtcMs,
  romeYmdFromMs,
} from '@/lib/futureEventCutoff';
import { isEnabledLocale, localePrefix, type LocaleCode } from '@/lib/i18n/localeRegistry';
import { localizeInternalHref } from '@/lib/i18n/localizedSlugs35';
import { getVenueFutureGalleryCopy35 } from '@/lib/i18n/venueFutureGalleryCopy35';
import { OCTOBER_EVENTS } from '@/lib/octoberEvents';
import { getOctoberEventCopy, getOctoberEventSlug } from '@/lib/october-events/copy';
import {
  ORTHODOX_NYE_JUSTME_POSTER_SRC,
  getJustMeOrthodoxRelatedBanner,
  orthodoxNyeJustMePath,
} from '@/lib/orthodox-nye/justme35';
import { getLocalizedText } from '@/lib/seo';
import { isTemporarilyHiddenVenueId } from '@/lib/temporarilyHiddenVenues';
import type { Venue } from '@/lib/types';
import {
  BERGAMO_BRESCIA_ACTIVE_NIGHTS,
  bergamoBresciaNightPath,
  computeActiveNightWindowISO,
  getNightUi35,
} from '@/lib/bergamo-brescia/activeNights35';
import { isBergamoBresciaVenueId } from '@/lib/bergamo-brescia/clubsSeed';
import { AXEL_GROUP_DATED_EVENTS, axelGroupEventPath } from '@/lib/axel-group-events/events35';

export interface VenueFutureGalleryCard {
  id: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  priceLabel: string;
  categoryLabel: string;
  genres: string[];
  imageSrc: string;
  href: string;
  whatsappHref: string;
  badge: string;
  isRecurring?: boolean;
  startISO: string;
  endISO?: string | null;
  ymd: string;
  sortMs: number;
  endMs: number;
  kind: 'dated' | 'weekly';
  priceEur?: number | null;
  isSoldOut?: boolean;
}

const REMOVED_OCTOBER_EVENT_IDS = new Set(['251019', '249216', '249217']);

const FALLBACK_4X5_POSTER_BY_VENUE: Record<string, string> = {
  'v-justme': '/images/events/cards-4x5/flagship-weekly/justme-weekly.webp',
  'v-justme-garda': '/images/events/cards-4x5/flagship-weekly/justme-weekly.webp',
  'v-pineta': '/images/events/cards-4x5/flagship-weekly/pineta-weekly.webp',
  'v-voya': '/images/events/cards-4x5/flagship-weekly/voya-weekly.webp',
  'v-55milano': '/images/events/cards-4x5/flagship-weekly/55milano-weekly.webp',
  'v-repvblic': '/images/events/cards-4x5/flagship-weekly/repvblic-weekly.webp',
};

const DEFAULT_FALLBACK_4X5_POSTER = '/images/events/cards-4x5/flagship-weekly/justme-weekly.webp';

function sanitizeDisplayText(raw: string): string {
  return raw
    .replace(/[\u2014\u2013]/g, ' - ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function stripPriceFeePercentages(raw: string, fallback: string): string {
  const cleaned = raw
    .replace(/\s*\([^)]*%\)/g, '')
    .replace(/\s*\+\s*\d+\s*%[^,.;)]*/g, '')
    .replace(/[\u2014\u2013]/g, ' - ')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return cleaned || fallback;
}

export function sanitizeCardPoster4x5(rawSrc: string | undefined | null, venueId: string): string {
  const fallback = FALLBACK_4X5_POSTER_BY_VENUE[venueId] || DEFAULT_FALLBACK_4X5_POSTER;
  if (!rawSrc || !rawSrc.startsWith('/')) {
    return fallback;
  }
  if (rawSrc.startsWith('/images/venues/') || rawSrc.includes('/partner-clubs/')) {
    return fallback;
  }
  return toCardPoster4x5(rawSrc);
}

/**
 * Strict venue matching without cross-city or cross-resort fuzzy leaks.
 * - Never matches temporarily hidden venues.
 * - If `eventVenueId` is present, requires exact ID match (or explicit known alias `apollo` / `v-55`).
 *   This prevents `v-justme` (Milan) from leaking into `v-justme-garda` (Lake Garda) and prevents
 *   `v-super-g-cortina` / `v-super-g-campiglio` / `v-super-g-cervinia` cross-resort leaks.
 */
export function matchesVenueStrict(
  eventVenueId: string | undefined | null,
  eventVenueName: string | undefined | null,
  venue: Pick<Venue, 'id' | 'localizedContent'>,
): boolean {
  if (isTemporarilyHiddenVenueId(venue.id)) return false;
  const trimmedId = (eventVenueId || '').trim();
  if (trimmedId.length > 0) {
    if (trimmedId === venue.id) return true;
    if (venue.id === 'v-apollo' && trimmedId === 'apollo') return true;
    if (venue.id === 'v-55milano' && trimmedId === 'v-55') return true;
    if (venue.id === 'v-the-box-courmayeur' && trimmedId === 'v-the-box') return true;
    return false;
  }
  const evName = (eventVenueName || '').trim().toLowerCase();
  const vEn = (venue.localizedContent?.name?.en || '').trim().toLowerCase();
  const vIt = (venue.localizedContent?.name?.it || '').trim().toLowerCase();
  return Boolean(evName && (evName === vEn || evName === vIt));
}

function formatLocalizedShortDate(ymd: string, locCode: LocaleCode): string {
  const dt = new Date(`${ymd}T12:00:00Z`);
  if (!Number.isFinite(dt.getTime())) return ymd;
  try {
    return new Intl.DateTimeFormat(locCode, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(dt);
  } catch {
    return ymd;
  }
}

function getRomeWeekdayIndex(ymd: string): number {
  const dt = new Date(`${ymd}T12:00:00Z`);
  return dt.getUTCDay();
}

function addDaysYmdUtc(ymd: string, days: number): string {
  const [y, m, d] = ymd.split('-').map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, (d || 1) + days, 12, 0, 0));
  return dt.toISOString().slice(0, 10);
}

function formatRomeOffsetIso(ymd: string, hhmm: string): string {
  const [y, m, d] = ymd.split('-').map(Number);
  const [hh, mm] = hhmm.split(':').map(Number);
  const utcWallMs = Date.UTC(y, (m || 1) - 1, d || 1, hh || 0, mm || 0, 0);
  const actualUtcMs = romeWallToUtcMs(y, m || 1, d || 1, hh || 0, mm || 0, 0);
  const offsetMin = Math.round((utcWallMs - actualUtcMs) / 60_000);
  const sign = offsetMin >= 0 ? '+' : '-';
  const absMin = Math.abs(offsetMin);
  const offH = String(Math.floor(absMin / 60)).padStart(2, '0');
  const offM = String(absMin % 60).padStart(2, '0');
  return `${ymd}T${hhmm}:00${sign}${offH}:${offM}`;
}

function ensureRomeOffsetIso(rawIso: string, fallbackHHMM = '23:00'): string {
  const trimmed = (rawIso || '').trim();
  if (!trimmed || /(?:[zZ]|[+-]\d{2}:\d{2})$/.test(trimmed)) {
    return trimmed.replace(/z$/, 'Z');
  }
  if (/^[+-]\d{4}$/.test(trimmed.slice(-5))) {
    return `${trimmed.slice(0, -2)}:${trimmed.slice(-2)}`;
  }
  const m = /^(\d{4}-\d{2}-\d{2})(?:[T\s](\d{2}:\d{2})(?::(\d{2}))?)?$/.exec(trimmed);
  if (m) {
    const hhmm = m[2] || fallbackHHMM;
    const sec = m[3] || '00';
    return formatRomeOffsetIso(m[1], hhmm).replace(/:00([+-]\d{2}:\d{2})$/, `:${sec}$1`);
  }
  return trimmed;
}

/**
 * Resolves ALL future/live available scheduled events for a single venue across all site sources:
 * 1. `OCTOBER_EVENTS` (`inventory.json`) without any `.slice(0, 16)` truncation
 * 2. `AXEL_GROUP_DATED_EVENTS` (`v-pineta` AND `v-zangola-campiglio`)
 * 3. `BERGAMO_BRESCIA_ACTIVE_NIGHTS` (for Bergamo & Brescia venues)
 * 4. Open `Capodanno 2027` (`!closedForNye && !soldOutForNye`, single deduplicated card)
 * 5. Special holiday nights (`Christmas 2026` at Voya, `Orthodox NYE 2027` at JustMe) + future `mockEvents`
 * 6. Next 28 days of concrete `weeklyEvents` occurrences on unbooked Rome dates (excluding summer-only formats in winter)
 */
export function getAllFutureAvailableVenueEvents(
  venue: Venue,
  locale: string,
  nowMs: number = Date.now(),
  sourcePageUrl?: string,
): VenueFutureGalleryCard[] {
  if (!venue || isTemporarilyHiddenVenueId(venue.id)) {
    return [];
  }

  const locCode = (isEnabledLocale(locale) ? locale : 'en') as LocaleCode;
  const lp = localePrefix(locCode);
  const toHref = (enPath: string) => localizeInternalHref(`${lp}${enPath}`, locCode);
  const galleryCopy = getVenueFutureGalleryCopy35(locCode);
  const vName = sanitizeDisplayText(
    getLocalizedText(venue.localizedContent.name, locCode) || venue.localizedContent.name.en,
  );
  const vTags = (venue.tags && venue.tags.length > 0 ? venue.tags : ['VIP Tables', 'Club', 'Music']).map(
    sanitizeDisplayText,
  );

  const currentMonth = romeMonthFromMs(nowMs);
  const isWinterSeason = currentMonth < 5 || currentMonth > 9;
  const todayRomeYmd = romeYmdFromMs(nowMs);

  const collected: VenueFutureGalleryCard[] = [];
  const seenDatedHrefs = new Set<string>();
  const seenDatedDayKeys = new Set<string>();
  const bookedRomeDays = new Set<string>();

  const pushDatedCard = (card: VenueFutureGalleryCard, dedupeDaySlugKey?: string) => {
    const normHref = card.href.replace(/\/+$/, '').toLowerCase();
    if (seenDatedHrefs.has(normHref)) return;
    if (dedupeDaySlugKey && seenDatedDayKeys.has(dedupeDaySlugKey)) return;
    seenDatedHrefs.add(normHref);
    if (dedupeDaySlugKey) seenDatedDayKeys.add(dedupeDaySlugKey);
    if (!isMultiDayProgramSpan(card.startISO, card.endISO)) {
      bookedRomeDays.add(card.ymd);
    }
    collected.push(card);
  };

  // 1. Open Capodanno 2027 card (canonical priority for 2026-12-31 so NYE never duplicates)
  const openCapEv = getCapodannoEventForClub(venue.slugs.en, venue.localizedContent.name.en);
  if (
    openCapEv &&
    !openCapEv.closedForNye &&
    !openCapEv.soldOutForNye &&
    isFutureOrLiveEvent(CAPODANNO_2027_WINDOW, nowMs)
  ) {
    const capHref = capodannoEventPath(openCapEv.slug, locCode);
    const startMs = parseRomeAwareTimestampMs(CAPODANNO_2027_WINDOW.startISO);
    const endMs = computeEventEffectiveEndMs(CAPODANNO_2027_WINDOW);
    const capIsSoldOut = isSoldOutBadgeNye(openCapEv.slug);
    const capPriceEur =
      typeof openCapEv.priceFromEur === 'number' && openCapEv.priceFromEur > 0
        ? openCapEv.priceFromEur
        : null;
    const rawPrice = capIsSoldOut
      ? getWords35(locCode).soldOutNye2027Badge
      : capPriceEur !== null
        ? `€${capPriceEur}`
        : galleryCopy.uponRequest;
    pushDatedCard(
      {
        id: `future-nye-${openCapEv.slug}`,
        title: sanitizeDisplayText(getCapodannoLocalizedEventTitle(openCapEv, locCode)),
        dateLabel: formatLocalizedShortDate('2026-12-31', locCode),
        timeLabel: sanitizeDisplayText(formatCapodannoHours35(openCapEv.hours || '20:30 - 05:00', locCode)),
        priceLabel: stripPriceFeePercentages(rawPrice, galleryCopy.uponRequest),
        categoryLabel: vName,
        genres: vTags.slice(0, 3),
        imageSrc: sanitizeCardPoster4x5(
          openCapEv.image || '/images/events/capodanno-2027-posters/capodanno-justme-milano-torre-branca.webp',
          venue.id,
        ),
        href: capHref,
        whatsappHref: getConciergeBookingUrl(locCode, `${vName} Capodanno 2027`, sourcePageUrl || capHref),
        badge: '31.12.2026',
        isRecurring: false,
        startISO: CAPODANNO_2027_WINDOW.startISO,
        endISO: CAPODANNO_2027_WINDOW.endISO,
        ymd: '2026-12-31',
        sortMs: startMs,
        endMs,
        kind: 'dated',
        priceEur: capPriceEur,
        isSoldOut: capIsSoldOut,
      },
      `${venue.id}|2026-12-31|nye`,
    );
  }

  // 2. Special holiday standalone sheets (Christmas Voya Dec 25, Orthodox NYE JustMe Jan 13)
  if (venue.id === 'v-voya' && isFutureOrLiveEvent(CHRISTMAS_VOYA_2026_WINDOW, nowMs)) {
    const xmasHref = christmasVoyaPath(locCode);
    const startMs = parseRomeAwareTimestampMs(CHRISTMAS_VOYA_2026_WINDOW.startISO);
    const endMs = computeEventEffectiveEndMs(CHRISTMAS_VOYA_2026_WINDOW);
    pushDatedCard(
      {
        id: 'future-xmas-voya-2026',
        title:
          locCode === 'it'
            ? 'Menu di Natale 2026 · Voya Rooftop Milano (20° Piano)'
            : 'Christmas Day Menu 2026 · Voya Rooftop Milan (20th Floor)',
        dateLabel: formatLocalizedShortDate('2026-12-25', locCode),
        timeLabel: '12:30 - 02:00',
        priceLabel: '€100',
        categoryLabel: vName,
        genres: ['5-Course Menu', 'Skyline View', 'Wine Included'],
        imageSrc: sanitizeCardPoster4x5(
          '/images/events/christmas-2026-posters/natale-voya-rooftop-milano-2026.webp',
          venue.id,
        ),
        href: xmasHref,
        whatsappHref: getConciergeBookingUrl(
          locCode,
          'Voya Rooftop Natale 25 Dicembre',
          sourcePageUrl || xmasHref,
        ),
        badge: '25.12.2026',
        isRecurring: false,
        startISO: CHRISTMAS_VOYA_2026_WINDOW.startISO,
        endISO: CHRISTMAS_VOYA_2026_WINDOW.endISO,
        ymd: '2026-12-25',
        sortMs: startMs,
        endMs,
        kind: 'dated',
        priceEur: 100,
        isSoldOut: false,
      },
      `${venue.id}|2026-12-25|christmas`,
    );
  }

  if (venue.id === 'v-justme' && isFutureOrLiveEvent(ORTHODOX_NYE_2027_WINDOW, nowMs)) {
    const orthHref = orthodoxNyeJustMePath(locCode);
    const orthBanner = getJustMeOrthodoxRelatedBanner(locCode);
    const startMs = parseRomeAwareTimestampMs(ORTHODOX_NYE_2027_WINDOW.startISO);
    const endMs = computeEventEffectiveEndMs(ORTHODOX_NYE_2027_WINDOW);
    pushDatedCard(
      {
        id: 'future-orthodox-nye-justme-2027',
        title: sanitizeDisplayText(orthBanner.title),
        dateLabel: formatLocalizedShortDate('2027-01-13', locCode),
        timeLabel: '19:30 - 05:00',
        priceLabel: '€20',
        categoryLabel: vName,
        genres: ['DJ Nazar Radchuk', 'House', 'Hits'],
        imageSrc: sanitizeCardPoster4x5(ORTHODOX_NYE_JUSTME_POSTER_SRC, venue.id),
        href: orthHref,
        whatsappHref: getConciergeBookingUrl(
          locCode,
          'Orthodox NYE 2027 JustMe Milano (13 Jan)',
          sourcePageUrl || orthHref,
        ),
        badge: '13.01.2027',
        isRecurring: false,
        startISO: ORTHODOX_NYE_2027_WINDOW.startISO,
        endISO: ORTHODOX_NYE_2027_WINDOW.endISO,
        ymd: '2027-01-13',
        sortMs: startMs,
        endMs,
        kind: 'dated',
        priceEur: 20,
        isSoldOut: false,
      },
      `${venue.id}|2027-01-13|orthodox`,
    );
  }

  // 3. All future OCTOBER_EVENTS (inventory.json) for this venue — ZERO truncation!
  const isSuperG = venue.id.startsWith('v-super-g-');
  for (const ev of OCTOBER_EVENTS) {
    if (ev.excluded || REMOVED_OCTOBER_EVENT_IDS.has(ev.id)) continue;
    // Event 249169 is superseded by canonical orthodox-nye-justme-2027 on 2027-01-13
    if (venue.id === 'v-justme' && ev.id === '249169') continue;
    if (!matchesVenueStrict(ev.venue.id, ev.venue.name, venue)) continue;
    if (!isFutureOrLiveEvent({ startISO: ev.startISO, endISO: ev.endISO }, nowMs)) continue;

    // Exclude sold_out events unless Super G (where €1,000 VIP tables remain bookable via WhatsApp per [R054])
    if (ev.admissionStatus === 'sold_out' && !isSuperG) continue;

    const startMs = parseRomeAwareTimestampMs(ev.startISO);
    const endMs = computeEventEffectiveEndMs({ startISO: ev.startISO, endISO: ev.endISO });
    if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= nowMs) continue;

    const ymd = ev.startISO.slice(0, 10);
    // Avoid duplicating 2026-12-31 if canonical Capodanno card was already added
    if (ymd === '2026-12-31' && seenDatedDayKeys.has(`${venue.id}|2026-12-31|nye`)) continue;

    const multiSpan = isMultiDayProgramSpan(ev.startISO, ev.endISO);
    const activeDateLabel =
      multiSpan && ev.endISO
        ? formatActiveEventRangeLabel({
            startISO: ev.startISO,
            endISO: ev.endISO,
            locale: locCode,
            nowMs,
          })
        : formatLocalizedShortDate(ymd, locCode);
    const effectiveSortMs = multiSpan ? Math.max(startMs, nowMs) + 43_200_000 : startMs;

    const slug = getOctoberEventSlug(ev);
    const cardHref = toHref(`/events/${slug}`);
    const locCopy = getOctoberEventCopy(ev, locCode);
    const minOffer = ev.offers.reduce<number>(
      (acc, o) => (typeof o.price === 'number' && o.price > 0 && o.price < acc ? o.price : acc),
      999_999,
    );
    const cleanVenuePriceRange =
      venue.priceRange && /[\d€]/.test(venue.priceRange) && !/^\$+$/.test(venue.priceRange.trim())
        ? venue.priceRange
        : '';
    const invPriceEur =
      isSuperG && ev.admissionStatus === 'sold_out'
        ? 1000
        : minOffer < 999_999
          ? minOffer
          : null;
    const rawPrice =
      isSuperG && ev.admissionStatus === 'sold_out'
        ? '€1.000'
        : minOffer < 999_999
          ? `€${minOffer}`
          : cleanVenuePriceRange || galleryCopy.uponRequest;

    const tStr = ev.startISO.slice(11, 16) || '23:00';
    const endStr = ev.endISO ? ev.endISO.slice(11, 16) : '05:00';
    const compactStartYmd = romeYmdFromMs(Math.max(startMs, nowMs));
    const compactEndYmd = romeYmdFromMs(endMs);
    const compactRangeBadge = `${compactStartYmd.slice(8, 10)}.${compactStartYmd.slice(5, 7)} - ${compactEndYmd.slice(8, 10)}.${compactEndYmd.slice(5, 7)}`;

    pushDatedCard(
      {
        id: `future-inv-${ev.id}`,
        title: sanitizeDisplayText(locCopy?.title || ev.officialName || ev.shortName || vName),
        dateLabel: sanitizeDisplayText(activeDateLabel),
        timeLabel: multiSpan ? galleryCopy.filterDated : `${tStr} - ${endStr}`,
        priceLabel: stripPriceFeePercentages(rawPrice, galleryCopy.uponRequest),
        categoryLabel: vName,
        genres: (ev.genres || []).slice(0, 3).map(sanitizeDisplayText),
        imageSrc: sanitizeCardPoster4x5(ev.image?.src, venue.id),
        href: cardHref,
        whatsappHref: getConciergeBookingUrl(
          locCode,
          `${ev.officialName || vName} (${vName} ${ymd})`,
          sourcePageUrl || cardHref,
        ),
        badge: multiSpan ? compactRangeBadge : ymd.split('-').reverse().join('.'),
        isRecurring: false,
        startISO: ensureRomeOffsetIso(ev.startISO, '23:00'),
        endISO: ev.endISO ? ensureRomeOffsetIso(ev.endISO, '05:00') : ev.endISO,
        ymd: multiSpan ? romeYmdFromMs(Math.max(startMs, nowMs)) : ymd,
        sortMs: effectiveSortMs,
        endMs,
        kind: 'dated',
        priceEur: invPriceEur,
        isSoldOut: false,
      },
      `${venue.id}|${ymd}|${slug}`,
    );
  }

  // 4. AXEL_GROUP_DATED_EVENTS for BOTH Pineta Milano and Zangola Club Madonna di Campiglio
  const isPineta = venue.id === 'v-pineta';
  const isZangola = venue.id === 'v-zangola-campiglio';
  if (isPineta || isZangola) {
    for (const ax of AXEL_GROUP_DATED_EVENTS) {
      if (isPineta && ax.venueType !== 'pineta') continue;
      if (isZangola && ax.venueType !== 'zangola') continue;
      if (!isFutureOrLiveEvent({ startISO: ax.startISO, endISO: ax.endISO }, nowMs)) continue;
      if (ax.ymd === '2026-12-31' && seenDatedDayKeys.has(`${venue.id}|2026-12-31|nye`)) continue;
      // Avoid duplicating a date already present in verified OCTOBER_EVENTS for this same venue
      if (bookedRomeDays.has(ax.ymd)) continue;

      const startMs = parseRomeAwareTimestampMs(ax.startISO);
      const endMs = computeEventEffectiveEndMs({ startISO: ax.startISO, endISO: ax.endISO });
      const axHref = axelGroupEventPath(ax.id, locCode);
      const axTitle = isPineta
        ? locCode === 'it'
          ? 'Check&Love · Aperitivo, Cena Cantata & Serata Club'
          : 'Check&Love · Interactive Dinner Show & Club Night'
        : `${ax.seriesName} · ${ax.performer}`;
      const axPriceEur = ax.entryEur >= 10 ? ax.entryEur : ax.vipEur >= 100 ? ax.vipEur : null;
      const axPrice =
        ax.entryEur >= 10
          ? `€${ax.entryEur}`
          : ax.vipEur >= 100
            ? `VIP €${ax.vipEur}`
            : galleryCopy.uponRequest;

      pushDatedCard(
        {
          id: `future-axel-${ax.id}`,
          title: sanitizeDisplayText(axTitle),
          dateLabel: formatLocalizedShortDate(ax.ymd, locCode),
          timeLabel: sanitizeDisplayText(ax.hours),
          priceLabel: axPrice,
          categoryLabel: vName,
          genres: ax.genres.slice(0, 3).map(sanitizeDisplayText),
          imageSrc: sanitizeCardPoster4x5(ax.card4x5Src || ax.posterSrc, venue.id),
          href: axHref,
          whatsappHref: getConciergeBookingUrl(
            locCode,
            `${axTitle} (${vName} ${ax.ymd})`,
            sourcePageUrl || axHref,
          ),
          badge: ax.ymd.split('-').reverse().join('.'),
          isRecurring: false,
          startISO: ensureRomeOffsetIso(ax.startISO, '23:00'),
          endISO: ax.endISO ? ensureRomeOffsetIso(ax.endISO, '05:00') : ax.endISO,
          ymd: ax.ymd,
          sortMs: startMs,
          endMs,
          kind: 'dated',
          priceEur: axPriceEur,
          isSoldOut: false,
        },
        `${venue.id}|${ax.ymd}|axel-${ax.id}`,
      );
    }
  }

  // 5. Bergamo & Brescia active dated & weekly nights
  if (isBergamoBresciaVenueId(venue.id)) {
    const nightUi = getNightUi35(locCode);
    const clubNights = BERGAMO_BRESCIA_ACTIVE_NIGHTS.filter((s) => s.venueId === venue.id);
    for (const s of clubNights) {
      const win = computeActiveNightWindowISO(s, new Date(nowMs));
      if (win.isExpired) continue;
      if (!isFutureOrLiveEvent({ startISO: win.startISO, endISO: win.endISO }, nowMs)) continue;
      const ymd = win.startISO.slice(0, 10);
      if (ymd === '2026-12-31' && seenDatedDayKeys.has(`${venue.id}|2026-12-31|nye`)) continue;

      const startMs = parseRomeAwareTimestampMs(win.startISO);
      const endMs = computeEventEffectiveEndMs({ startISO: win.startISO, endISO: win.endISO });
      const evHref = bergamoBresciaNightPath(s.id, locCode);
      const cardKind = s.kind === 'weekly' ? 'weekly' : 'dated';

      collected.push({
        id: `future-bgbs-${s.id}-${ymd}`,
        title: sanitizeDisplayText(locCode === 'it' ? s.titleIt : s.titleEn),
        dateLabel: formatLocalizedShortDate(ymd, locCode),
        timeLabel: sanitizeDisplayText(s.hoursLabel),
        priceLabel: stripPriceFeePercentages(nightUi.uponRequest, galleryCopy.uponRequest),
        categoryLabel: `${s.venueName} · ${s.city}`,
        genres: s.genres.slice(0, 3).map(sanitizeDisplayText),
        imageSrc: sanitizeCardPoster4x5(s.posterSrc, venue.id),
        href: evHref,
        whatsappHref: getConciergeBookingUrl(
          locCode,
          `${s.venueName} (${ymd})`,
          sourcePageUrl || evHref,
        ),
        badge: s.kind === 'weekly' ? nightUi.weeklyBadge : ymd.split('-').reverse().join('.'),
        isRecurring: s.kind === 'weekly',
        startISO: ensureRomeOffsetIso(win.startISO, '23:00'),
        endISO: win.endISO ? ensureRomeOffsetIso(win.endISO, '05:00') : win.endISO,
        ymd,
        sortMs: startMs,
        endMs,
        kind: cardKind,
        priceEur: null,
        isSoldOut: false,
      });
      if (cardKind === 'dated') {
        bookedRomeDays.add(ymd);
      }
    }
  }

  // 6. Future mockEvents / VERIFIED_EDITORIAL_MASTERS matching this exact venue
  for (const mEv of mockEvents) {
    if (mEv.venueId !== venue.id) continue;
    if (!isFutureOrLiveEvent({ startISO: mEv.dateISO, endISO: mEv.endDateISO }, nowMs)) continue;
    const startMs = parseRomeAwareTimestampMs(mEv.dateISO);
    const endMs = computeEventEffectiveEndMs({ startISO: mEv.dateISO, endISO: mEv.endDateISO });
    const ymd = mEv.dateISO.slice(0, 10);
    if (ymd === '2026-12-31' && seenDatedDayKeys.has(`${venue.id}|2026-12-31|nye`)) continue;

    const evSlug = getLocalizedText(mEv.localizedContent.slug, locCode);
    const evTitle = sanitizeDisplayText(getLocalizedText(mEv.localizedContent.title, locCode));
    const cardHref = toHref(`/events/${evSlug}`);
    const entryEur = mEv.pricing?.entry;
    const mockPriceEur =
      typeof entryEur === 'number' && entryEur > 0
        ? entryEur
        : typeof mEv.pricing?.tableMinSpend === 'number' && mEv.pricing.tableMinSpend > 0
          ? mEv.pricing.tableMinSpend
          : null;
    const rawPrice =
      typeof entryEur === 'number' && entryEur > 0 ? `€${entryEur}` : galleryCopy.uponRequest;

    pushDatedCard(
      {
        id: `future-mock-${mEv.id}`,
        title: evTitle,
        dateLabel: formatLocalizedShortDate(ymd, locCode),
        timeLabel: mEv.dateISO.slice(11, 16) ? `${mEv.dateISO.slice(11, 16)} - 05:00` : '23:00 - 05:00',
        priceLabel: stripPriceFeePercentages(rawPrice, galleryCopy.uponRequest),
        categoryLabel: vName,
        genres: (mEv.genre || vTags).slice(0, 3).map((g) => sanitizeDisplayText(String(g))),
        imageSrc: sanitizeCardPoster4x5(mEv.image, venue.id),
        href: cardHref,
        whatsappHref: getConciergeBookingUrl(locCode, `${evTitle} (${vName} ${ymd})`, sourcePageUrl || cardHref),
        badge: ymd.split('-').reverse().join('.'),
        isRecurring: false,
        startISO: ensureRomeOffsetIso(mEv.dateISO, '23:00'),
        endISO: mEv.endDateISO ? ensureRomeOffsetIso(mEv.endDateISO, '05:00') : mEv.endDateISO,
        ymd,
        sortMs: startMs,
        endMs,
        kind: 'dated',
        priceEur: mockPriceEur,
        isSoldOut: false,
      },
      `${venue.id}|${ymd}|${evSlug}`,
    );
  }

  // 7. Concrete upcoming 28-day weekly schedule occurrences on unbooked Rome dates
  // Skip Aria Club in winter (Oct-Apr open-air park closure)
  if (!(venue.id === 'v-aria' && isWinterSeason)) {
    const venueWeeklies = weeklyEvents.filter((w) => {
      if (w.seasonalSummerOnly && isWinterSeason) return false;
      return `v-${w.clubSlug}` === venue.id;
    });

    if (venueWeeklies.length > 0) {
      for (let dayOffset = 0; dayOffset < 28; dayOffset++) {
        const ymd = addDaysYmdUtc(todayRomeYmd, dayOffset);
        if (bookedRomeDays.has(ymd)) continue;
        const dow = getRomeWeekdayIndex(ymd);
        const dayMatches = venueWeeklies.filter((w) => w.dayOfWeek === dow);
        for (const w of dayMatches) {
          const startHour = w.pricing.aperitif ? '19:30' : '23:00';
          const startISO = formatRomeOffsetIso(ymd, startHour);
          if (!isFutureOrLiveEvent({ startISO }, nowMs)) continue;
          const startMs = parseRomeAwareTimestampMs(startISO);
          const endMs = computeEventEffectiveEndMs({ startISO });
          if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= nowMs) continue;

          const weeklyHref = toHref(`/events/${w.clubSlug}-${w.day}-${w.eventSlug}`);
          const rawPrice = w.pricing.club || w.pricing.aperitif || galleryCopy.uponRequest;
          const numMatch = rawPrice.match(/€\s*\d+|\d+\s*€/);
          const weeklyPriceNum = numMatch ? Number(numMatch[0].replace(/[^\d]/g, '')) : Number.NaN;
          const weeklyPriceEur = Number.isFinite(weeklyPriceNum) ? weeklyPriceNum : null;
          const compactPrice = numMatch
            ? `€${numMatch[0].replace(/[^\d]/g, '')}`
            : stripPriceFeePercentages(rawPrice, galleryCopy.uponRequest);

          collected.push({
            id: `future-weekly-${w.id}-${ymd}`,
            title: sanitizeDisplayText(w.name),
            dateLabel: formatLocalizedShortDate(ymd, locCode),
            timeLabel: `${startHour} - 05:00`,
            priceLabel: compactPrice,
            categoryLabel: vName,
            genres: (w.genres && w.genres.length > 0 ? w.genres : vTags)
              .slice(0, 3)
              .map(sanitizeDisplayText),
            imageSrc: sanitizeCardPoster4x5(w.image, venue.id),
            href: weeklyHref,
            whatsappHref: getConciergeBookingUrl(
              locCode,
              `${w.name} (${vName} ${ymd})`,
              sourcePageUrl || weeklyHref,
            ),
            badge: ymd.split('-').reverse().join('.'),
            isRecurring: true,
            startISO,
            endISO: null,
            ymd,
            sortMs: startMs,
            endMs,
            kind: 'weekly',
            priceEur: weeklyPriceEur,
            isSoldOut: false,
          });
        }
      }
    }
  }

  const soldOutClub = isSoldOutClub(venue.id);
  const cards = soldOutClub
    ? collected.map((card) =>
        card.isSoldOut ? card : { ...card, isSoldOut: true, priceLabel: llmsT(locCode, 'sold_out') },
      )
    : collected;
  // Prima le date disponibili, poi le esaurite; dentro ogni gruppo in ordine di data.
  return cards.toSorted(
    (a, b) =>
      Number(Boolean(a.isSoldOut)) - Number(Boolean(b.isSoldOut)) || a.sortMs - b.sortMs || a.id.localeCompare(b.id),
  );
}
