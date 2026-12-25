import { llmsT } from './llms/llmsI18n';
import { isSoldOutClub } from './soldOutVenues';
import { dayOfWeekForKey, romeDayKeyOffset } from './calendarEvents';
import { weeklyEvents } from './eventsConfig';
import { getVenuePriorityRank } from './dateSensitiveView';
import { getLocalizedText } from './seo';
import type { Event } from './types';
import { formatEventPresentationLabels, type EventPresentationLabels } from './i18n/eventPresentationLabels';
import { isEnabledLocale } from './i18n/locales';
import { OCTOBER_EVENTS } from './octoberEvents';
import { readOctoberEventCard } from './octoberEditorial';
import { getOctoberPosterLabel } from './october-events/copy';
import { getVenueById } from './data';
import { venueLocationLabel } from './venueLocation';
import {
  getJustSingingRainContent,
  isJustSingingRainActive,
  JUST_SINGING_RAIN_END_ISO,
  JUST_SINGING_RAIN_POSTER_SRC,
  JUST_SINGING_RAIN_REPLACED_XCEED_ID,
  JUST_SINGING_RAIN_START_ISO,
  justSingingRainSlug,
} from './just-singing-rain/justme35';
import { christmasVoyaSlug, getChristmasVoyaContent } from './christmas/voya35';
import { AXEL_GROUP_DATED_EVENTS, getAxelGroupEventLocalized } from './axel-group-events/events35';
import { isCapodannoOnlyCardSaleISO } from './capodanno/noThirdPartyTickets';
import {
  ASTON_MADISON_END_ISO,
  ASTON_MADISON_EVENT_ID,
  ASTON_MADISON_EVENT_SLUG_EN,
  ASTON_MADISON_IMAGES,
  ASTON_MADISON_START_ISO,
  MADISON_VENUE_ID,
  getAstonMadisonCopy,
} from './astonMadison/content';
import { getLocalizedEventSlug35 } from './i18n/localizedSlugs35';

export type DateSensitiveEventPresentation = {
  id: string;
  venueId?: string | null;
  dateISO: string;
  endDateISO: string | null;
  title: string;
  venueName: string;
  slug: string;
  image: string;
  price: number | null;
  currency: 'EUR';
  labels: EventPresentationLabels;
  verificationExpiresAt: string | null;
  affiliateUrl?: string | null;
  /** Serata speciale one-off: sta sopra le serate regolari ed è contrassegnata in card. */
  isSpecial?: boolean;
  /** Presente solo sulle serate esaurite: testo del badge, niente prezzo né biglietteria. */
  soldOutLabel?: string;
};

export type DateSensitiveCarouselPresentation = DateSensitiveEventPresentation & {
  genre: string[];
  venueAltText: string;
  venueZone: string;
  venueZoneKey: string | null;
  venueFeatured: boolean;
};

import { isFutureOrLiveEvent } from './futureEventCutoff';

const ACTIVE_FLOOR_ROME_DAY = '2026-11-02';
const MAX_SERIALIZED_EVENTS = 650;
const CACHE_TTL_BUCKET_MS = 300_000;
const ROME_DAY_FMT = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Rome',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const inventoryCache = new Map<string, Promise<DateSensitiveEventPresentation[]>>();
const carouselCache = new Map<string, Promise<DateSensitiveCarouselPresentation[]>>();

function isCurrentOrUpcomingOccurrence(dateISO: string, endDateISO?: string | null): boolean {
  const startMs = Date.parse(dateISO);
  if (!Number.isFinite(startMs)) return false;
  const eventDay = ROME_DAY_FMT.format(new Date(startMs));
  if (eventDay < ACTIVE_FLOOR_ROME_DAY && !endDateISO) return false;
  return isFutureOrLiveEvent({ startISO: dateISO, endISO: endDateISO });
}

export const normVenueId = (id: string) => (id === 'v-55' ? 'v-55milano' : id);

export async function getOctoberDateSensitivePresentations(locale: string, venueId?: string): Promise<DateSensitiveEventPresentation[]> {
  if (!isEnabledLocale(locale)) return [];
  const baseOctober = await Promise.all(
    OCTOBER_EVENTS
      .filter(
        (event) =>
          event.id !== JUST_SINGING_RAIN_REPLACED_XCEED_ID &&
          (!venueId || normVenueId(event.venue.id) === normVenueId(venueId)) &&
          isCurrentOrUpcomingOccurrence(event.startISO, event.endISO),
      )
      .map(async (event) => {
        const card = await readOctoberEventCard(event, locale);
        const lowestVerifiedTicket =
          event.affiliateStatus === 'verified' && event.affiliateUrl
            ? event.offers
                .filter((offer) => offer.category === 'ticket' && !offer.audience && offer.availability === 'available' && offer.url === event.affiliateUrl && offer.price !== null)
                .map((offer) => offer.price as number)
                .sort((a, b) => a - b)[0] ?? null
            : null;
        const normalizedVenueId = normVenueId(event.venue.id);
        let displayPrice = lowestVerifiedTicket;
        // Capodanno: i biglietti non hanno piu' un link di terzi "verificato", ma il prezzo si
        // mostra comunque, perche' la serata si compra con carta sul nostro sito (9 dic 2026).
        if (displayPrice === null && isCapodannoOnlyCardSaleISO(event.startISO)) {
          displayPrice = event.offers
            .filter(
              (offer) =>
                (offer.category === 'ticket' || offer.category === 'guestlist') &&
                !offer.audience &&
                offer.availability === 'available' &&
                typeof offer.price === 'number' &&
                offer.price > 0,
            )
            .map((offer) => offer.price as number)
            .sort((a, b) => a - b)[0] ?? null;
        }
        if (displayPrice === null && normalizedVenueId === 'v-55milano' && event.affiliateStatus === 'unavailable') {
          const paidTickets = event.offers
            .filter((offer) => offer.category === 'ticket' && offer.availability === 'available' && typeof offer.price === 'number' && offer.price > 0)
            .map((offer) => offer.price as number)
            .sort((a, b) => a - b);
          const paidGuestlists = event.offers
            .filter((offer) => offer.category === 'guestlist' && offer.availability === 'available' && typeof offer.price === 'number' && offer.price > 0)
            .map((offer) => offer.price as number)
            .sort((a, b) => a - b);
          displayPrice = paidTickets[0] ?? paidGuestlists[0] ?? null;
        }
        const formatted = formatEventPresentationLabels({ dateISO: event.startISO, price: displayPrice, currency: 'EUR', locale });
        const labels = event.startTimeKnown === false ? { ...formatted, time: card.noKnownValue, dateTime: formatted.longDate } : formatted;
        return {
          id: `october-${event.id}`,
          venueId: normalizedVenueId,
          dateISO: event.startISO,
          endDateISO: event.endISO,
          title: card.title,
          venueName: event.venue.name,
          slug: card.slug,
          image: event.image.src,
          price: displayPrice,
          currency: 'EUR' as const,
          labels,
          verificationExpiresAt: null,
          affiliateUrl: event.affiliateStatus === 'verified' ? event.affiliateUrl : null,
        };
      }),
  );

  if (
    isJustSingingRainActive() &&
    (!venueId || normVenueId(venueId) === 'v-justme') &&
    isCurrentOrUpcomingOccurrence(JUST_SINGING_RAIN_START_ISO, JUST_SINGING_RAIN_END_ISO)
  ) {
    const rain = getJustSingingRainContent(locale);
    const labels = formatEventPresentationLabels({
      dateISO: JUST_SINGING_RAIN_START_ISO,
      price: 0,
      currency: 'EUR',
      locale,
    });
    baseOctober.unshift({
      id: '000-just-singing-in-the-rain-2026',
      venueId: 'v-justme',
      dateISO: JUST_SINGING_RAIN_START_ISO,
      endDateISO: JUST_SINGING_RAIN_END_ISO,
      title: rain.metaTitle,
      venueName: 'Just Me Milano',
      slug: justSingingRainSlug(locale),
      image: JUST_SINGING_RAIN_POSTER_SRC,
      price: 0,
      currency: 'EUR',
      labels,
      verificationExpiresAt: null,
      affiliateUrl: null,
    });
  }

  return baseOctober;
}

function getPriorityVenueSupplementalPresentations(locale: string, venueId?: string): DateSensitiveEventPresentation[] {
  if (!isEnabledLocale(locale)) return [];
  const supplementalClubs = new Set(['justme', 'pineta', 'aria', '55milano', 'voya', 'repvblic', 'philipps', 'theclub', 'mibmilano', 'terrazza21']);
  const out: DateSensitiveEventPresentation[] = [];
  const seenSlugs = new Set<string>();
  const octoberVenueDays = new Set(OCTOBER_EVENTS.map((e) => `${normVenueId(e.venue.id)}|${e.startISO.slice(0, 10)}`));
  for (let offset = 0; offset < 7; offset++) {
    const dayKey = romeDayKeyOffset(offset);
    const dow = dayOfWeekForKey(dayKey);
    const candidates = weeklyEvents.filter((we) => supplementalClubs.has(we.clubSlug) && we.dayOfWeek === dow);
    for (const we of candidates) {
      const resolvedVenueId = `v-${we.clubSlug}`;
      if (venueId && normVenueId(venueId) !== resolvedVenueId) continue;
      if (octoberVenueDays.has(`${resolvedVenueId}|${dayKey}`)) continue;
      const slug = `${we.clubSlug}-${we.day}-${we.eventSlug}`;
      if (seenSlugs.has(slug)) continue;
      seenSlugs.add(slug);
      const venue = getVenueById(resolvedVenueId);
      const venueName = venue ? getLocalizedText(venue.localizedContent.name, locale) : we.clubName;
      const startHour = we.pricing.aperitif ? '19:30:00' : '23:00:00';
      const tz = dayKey >= '2026-10-25' ? '+01:00' : '+02:00';
      const dateISO = `${dayKey}T${startHour}${tz}`;
      const nextDay = romeDayKeyOffset(offset + 1);
      const nextTz = nextDay >= '2026-10-25' ? '+01:00' : '+02:00';
      const endDateISO = `${nextDay}T04:30:00${nextTz}`;
      if (!isCurrentOrUpcomingOccurrence(dateISO, endDateISO)) continue;
      const title = `${we.name} · ${venueName}`;
      const priceMatch = (we.pricing.club || we.pricing.aperitif || '').match(/(\d+)/);
      const price = priceMatch ? Number(priceMatch[1]) : null;
      const labels = formatEventPresentationLabels({ dateISO, price, currency: 'EUR', locale });
      out.push({
        id: `priority-${we.id}-${dayKey}`,
        venueId: resolvedVenueId,
        dateISO,
        endDateISO,
        title,
        venueName,
        slug,
        image: we.image,
        price,
        currency: 'EUR',
        labels,
        verificationExpiresAt: null,
        affiliateUrl: we.xceedLink ?? null,
      });
    }
  }
  return out;
}

function getSpecialModulePresentations(locale: string, venueId?: string, includeOutsideMilan = true): DateSensitiveEventPresentation[] {
  if (!isEnabledLocale(locale)) return [];
  const out: DateSensitiveEventPresentation[] = [];

  // 1. Voya Rooftop Christmas Day (25 December 2026 · €100 official menu)
  const xmasStart = '2026-12-25T12:30:00+01:00';
  const xmasEnd = '2026-12-26T02:00:00+01:00';
  if ((!venueId || normVenueId(venueId) === 'v-voya') && isCurrentOrUpcomingOccurrence(xmasStart, xmasEnd)) {
    const xmas = getChristmasVoyaContent(locale);
    const labels = formatEventPresentationLabels({ dateISO: xmasStart, price: 100, currency: 'EUR', locale });
    out.push({
      id: 'christmas-voya-rooftop-2026-12-25',
      venueId: 'v-voya',
      dateISO: xmasStart,
      endDateISO: xmasEnd,
      title: xmas.title,
      venueName: 'Voya Rooftop',
      slug: christmasVoyaSlug(locale),
      image: xmas.posterSrc,
      price: 100,
      currency: 'EUR',
      labels,
      verificationExpiresAt: null,
      affiliateUrl: null,
    });
  }

  // 1b. Aston × Circle al Madison (26/12/2026 · evento speciale, sopra le serate regolari)
  if ((!venueId || normVenueId(venueId) === MADISON_VENUE_ID) && isCurrentOrUpcomingOccurrence(ASTON_MADISON_START_ISO, ASTON_MADISON_END_ISO)) {
    const aston = getAstonMadisonCopy(locale);
    // La serata è «sabato 26» (porte a mezzanotte): card e filtro data la mettono sul 26, orario 00:00.
    const astonCardISO = '2026-12-26T23:59:00+01:00';
    const astonDayLabels = formatEventPresentationLabels({ dateISO: astonCardISO, price: 15, currency: 'EUR', locale });
    const astonStartLabels = formatEventPresentationLabels({ dateISO: ASTON_MADISON_START_ISO, price: 15, currency: 'EUR', locale });
    out.push({
      id: ASTON_MADISON_EVENT_ID,
      venueId: MADISON_VENUE_ID,
      dateISO: astonCardISO,
      endDateISO: ASTON_MADISON_END_ISO,
      title: aston.event.title,
      venueName: 'Madison Milano',
      slug: getLocalizedEventSlug35(ASTON_MADISON_EVENT_SLUG_EN, locale),
      image: ASTON_MADISON_IMAGES.poster,
      price: 15,
      currency: 'EUR',
      labels: {
        ...astonDayLabels,
        time: astonStartLabels.time,
        dateTime: astonDayLabels.dateTime.split(astonDayLabels.time).join(astonStartLabels.time),
      },
      verificationExpiresAt: null,
      affiliateUrl: null,
      isSpecial: true,
    });
  }

  // 2. Axel Group Dated Events (Check&Love @ Pineta Milano + Zangola Madonna di Campiglio winter calendar)
  for (const seed of AXEL_GROUP_DATED_EVENTS) {
    const isMilan = seed.venueType === 'pineta';
    if (!isMilan && !includeOutsideMilan) continue;
    const effectiveVenueId = isMilan ? 'v-pineta' : 'v-zangola-campiglio';
    if (venueId && normVenueId(venueId) !== effectiveVenueId) continue;
    if (!isCurrentOrUpcomingOccurrence(seed.startISO, seed.endISO)) continue;
    const detail = getAxelGroupEventLocalized(seed.id, locale);
    if (!detail) continue;
    const labels = formatEventPresentationLabels({ dateISO: seed.startISO, price: seed.entryEur, currency: 'EUR', locale });
    out.push({
      id: `axelgroup-${seed.id}`,
      venueId: effectiveVenueId,
      dateISO: seed.startISO,
      endDateISO: seed.endISO,
      title: detail.h1,
      venueName: seed.venueName,
      slug: detail.slug,
      image: seed.posterSrc,
      price: seed.entryEur,
      currency: 'EUR',
      labels,
      verificationExpiresAt: null,
      affiliateUrl: null,
    });
  }

  return out;
}

function markSoldOut<T extends DateSensitiveEventPresentation>(item: T, locale: string): T {
  if (!isSoldOutClub(item.venueId)) return item;
  const soldOutLabel = llmsT(locale, 'sold_out');
  return { ...item, soldOutLabel, price: null, affiliateUrl: null, labels: { ...item.labels, price: soldOutLabel } };
}

export async function getDateSensitiveInventory(locale: string, venueId?: string): Promise<DateSensitiveEventPresentation[]> {
  const nowMs = Date.now();
  const ttlBucket = Math.floor(nowMs / CACHE_TTL_BUCKET_MS);
  const activeFlag = isJustSingingRainActive() ? 'rain1' : 'rain0';
  const cacheKey = `${locale}|${venueId ? normVenueId(venueId) : ''}|${activeFlag}|${ttlBucket}`;
  if (inventoryCache.size > 140) inventoryCache.clear();
  const cached = inventoryCache.get(cacheKey);
  if (cached) {
    const list = await cached;
    return list.filter((item) => isFutureOrLiveEvent({ startISO: item.dateISO, endISO: item.endDateISO }, nowMs));
  }

  const promise = (async () => {
    const october = await getOctoberDateSensitivePresentations(locale, venueId);
    const specials = getSpecialModulePresentations(locale, venueId, !venueId);
    const supplemental = getPriorityVenueSupplementalPresentations(locale, venueId);
    return [...october, ...specials, ...supplemental]
      .filter((item) => isFutureOrLiveEvent({ startISO: item.dateISO, endISO: item.endDateISO }, Date.now()))
      .sort(
        (left, right) =>
          Number(Boolean(right.isSpecial)) - Number(Boolean(left.isSpecial)) ||
          getVenuePriorityRank(left.venueId || left.venueName) - getVenuePriorityRank(right.venueId || right.venueName) ||
          Date.parse(left.dateISO) - Date.parse(right.dateISO) ||
          left.id.localeCompare(right.id),
      )
      .slice(0, MAX_SERIALIZED_EVENTS)
      .map((item) => markSoldOut(item, locale));
  })();

  inventoryCache.set(cacheKey, promise);
  return promise;
}

export async function getDateSensitiveCarouselInventory(
  locale: string,
  _matches?: (event: Event) => boolean,
  matchesOctober?: (event: typeof OCTOBER_EVENTS[number]) => boolean,
): Promise<DateSensitiveCarouselPresentation[]> {
  const nowMs = Date.now();
  const ttlBucket = Math.floor(nowMs / CACHE_TTL_BUCKET_MS);
  const carouselKey = `${locale}|${isJustSingingRainActive() ? 'rain1' : 'rain0'}|${ttlBucket}`;
  if (carouselCache.size > 140) carouselCache.clear();
  if (!matchesOctober) {
    const cached = carouselCache.get(carouselKey);
    if (cached) {
      const list = await cached;
      return list.filter((item) => isFutureOrLiveEvent({ startISO: item.dateISO, endISO: item.endDateISO }, nowMs));
    }
  }

  const compute = async (): Promise<DateSensitiveCarouselPresentation[]> => {
    const october: DateSensitiveCarouselPresentation[] = isEnabledLocale(locale)
      ? (await getOctoberDateSensitivePresentations(locale))
          .filter((card) => {
            if (card.id === '000-just-singing-in-the-rain-2026') return !matchesOctober;
            const octEv = OCTOBER_EVENTS.find((e) => `october-${e.id}` === card.id);
            return Boolean(octEv && (!matchesOctober || matchesOctober(octEv)));
          })
          .map((card) => {
            if (card.id === '000-just-singing-in-the-rain-2026') {
              const venue = getVenueById('v-justme');
              return {
                ...card,
                genre: ['COMMERCIAL', 'HIP_HOP'],
                venueAltText: card.title,
                venueZone: venue ? venueLocationLabel(venue) : 'Parco Sempione',
                venueZoneKey: venue?.zone ?? null,
                venueFeatured: true,
              };
            }
            const event = OCTOBER_EVENTS.find((e) => `october-${e.id}` === card.id)!;
            const venue = getVenueById(normVenueId(event.venue.id));
            const genreKeys: Record<string, string> = {
              'hip-hop': 'HIP_HOP',
              hits: 'COMMERCIAL',
              house: 'HOUSE',
              techno: 'TECHNO',
              reggaeton: 'REGGAETON',
            };
            return {
              ...card,
              genre: event.genres.map((g) => genreKeys[g.toLowerCase()] || g.toUpperCase()),
              venueAltText: getOctoberPosterLabel(event, locale),
              venueZone: venue ? venueLocationLabel(venue) : '',
              venueZoneKey: venue?.zone ?? null,
              venueFeatured: venue?.isFeatured ?? false,
            };
          })
      : [];
    const supplementalCarousel: DateSensitiveCarouselPresentation[] = getPriorityVenueSupplementalPresentations(locale).map((card) => {
      const venue = card.venueId ? getVenueById(card.venueId) : undefined;
      const we = weeklyEvents.find((w) => card.id.startsWith(`priority-${w.id}-`));
      return {
        ...card,
        genre: we ? we.genres.map((g: string) => String(g).toUpperCase()) : ['COMMERCIAL'],
        venueAltText: card.title,
        venueZone: venue ? venueLocationLabel(venue) : 'Milano',
        venueZoneKey: venue?.zone ?? null,
        venueFeatured: venue?.isFeatured ?? true,
      };
    });
    const specialCarousel: DateSensitiveCarouselPresentation[] = matchesOctober
      ? []
      : getSpecialModulePresentations(locale, undefined, false)
          .filter((card) => card.isSpecial)
          .map((card) => {
            const venue = card.venueId ? getVenueById(card.venueId) : undefined;
            return {
              ...card,
              genre: ['REGGAETON', 'HIP_HOP'],
              venueAltText: card.title,
              venueZone: venue ? venueLocationLabel(venue) : 'Milano',
              venueZoneKey: venue?.zone ?? null,
              venueFeatured: true,
            };
          });
    return [...specialCarousel, ...october, ...supplementalCarousel]
      .sort(
        (left, right) =>
          Number(Boolean(right.isSpecial)) - Number(Boolean(left.isSpecial)) ||
          getVenuePriorityRank(left.venueId || left.venueName) - getVenuePriorityRank(right.venueId || right.venueName) ||
          Date.parse(left.dateISO) - Date.parse(right.dateISO) ||
          left.id.localeCompare(right.id),
      )
      .slice(0, MAX_SERIALIZED_EVENTS)
      .map((item) => markSoldOut(item, locale));
  };

  const promise = compute();
  if (!matchesOctober) {
    carouselCache.set(carouselKey, promise);
  }
  return promise;
}
