import type { MetadataRoute } from 'next';
import { mockVenues, mockGuides, mockEvents, mockZones } from '@/lib/data';
import { weeklyEvents } from '@/lib/eventsConfig';
import { dedupeEventsByIdentity } from '@/lib/calendarEvents';
import { indexedLocaleCodes, localePrefix, type LocaleCode } from '@/lib/i18n/locales';
import { getLocalizedText } from '@/lib/seo';
import type { Event } from '@/lib/types';
import { EVENT_BATCH_PROFILES, getEventBatchSlug, SITE_ONLY_EVENT_PROFILES } from '@/lib/eventBatchProfiles';
import { CAPODANNO_EVENTS } from '@/lib/capodannoEvents';
import { CAPODANNO_CATEGORY_IDS, capodannoCategoryPath, capodannoEventPath } from '@/lib/capodanno/routes';
import { christmasVoyaPath } from '@/lib/christmas/voya35';
import { orthodoxNyeJustMePath } from '@/lib/orthodox-nye/justme35';
import { thanksgivingJustMePath } from '@/lib/thanksgiving/justme35';
import { partenopeaJustMePath } from '@/lib/partenopea/justme35';
import { isJustSingingRainActive, justSingingRainPath } from '@/lib/just-singing-rain/justme35';
import {
  BERGAMO_BRESCIA_ACTIVE_NIGHTS,
  bergamoBresciaNightPath,
  computeActiveNightWindowISO,
} from '@/lib/bergamo-brescia/activeNights35';
import {
  AXEL_GROUP_DATED_EVENTS,
  axelGroupEventPath,
} from '@/lib/axel-group-events/events35';
import { halloweenPath } from '@/lib/halloween/routes';
import { OCTOBER_EVENTS, OCTOBER_EVENTS_INVENTORY } from '@/lib/octoberEvents';
import { octoberEventCanonical } from '@/lib/octoberEventSeo';
import { getLocalizedDir35 } from '@/lib/i18n/dirTokens35';
import {
  getExistingGuideSlug35,
  getLocalizedEventSlug35,
  getLocalizedGenreSlug35,
  getLocalizedSeoPagePath35,
  getLocalizedVenueSlug35,
  getLocalizedZoneSlug35,
  isConsolidatedNyeMasterGuideId,
} from '@/lib/i18n/localizedSlugs35';

const SITE_RELEASE_TIMESTAMP = '2026-12-06T10:45:00.000Z';
const LEGAL_STATIC_TIMESTAMP = '2026-11-01T00:00:00.000Z';

export function clampLastModified(
  candidate?: string | Date | number | null,
  fallbackMs?: number,
): Date {
  const nowMs = Date.now();
  const safeFallback = Math.min(
    Number.isFinite(fallbackMs) ? (fallbackMs as number) : Date.parse(SITE_RELEASE_TIMESTAMP),
    nowMs,
  );
  if (candidate === null || candidate === undefined || candidate === '') {
    return new Date(safeFallback);
  }
  const parsed =
    candidate instanceof Date
      ? candidate.getTime()
      : typeof candidate === 'number'
        ? candidate
        : Date.parse(String(candidate));
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return new Date(safeFallback);
  }
  return new Date(Math.min(parsed, nowMs));
}

export function getCatalogLastModified(): Date {
  const releaseMs = Date.parse(SITE_RELEASE_TIMESTAMP);
  const rawCheckedAt = OCTOBER_EVENTS_INVENTORY?.sourceCheckedAt;
  const inventoryMs = rawCheckedAt ? Date.parse(String(rawCheckedAt)) : 0;
  return clampLastModified(
    Math.max(
      Number.isFinite(releaseMs) ? releaseMs : 0,
      Number.isFinite(inventoryMs) ? inventoryMs : 0,
    ),
  );
}

export function getRollingMilanDayLastModified(extraMs = 0): Date {
  const catalogMs = getCatalogLastModified().getTime();
  let milanDayMs = 0;
  try {
    const ymd = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Rome',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
    const parsed = Date.parse(`${ymd}T00:05:00.000Z`);
    if (Number.isFinite(parsed)) milanDayMs = parsed;
  } catch {
    milanDayMs = 0;
  }
  return clampLastModified(
    Math.max(catalogMs, milanDayMs, Number.isFinite(extraMs) ? extraMs : 0),
  );
}

export const SITEMAP_LAST_MODIFIED = getCatalogLastModified();

function getBaseUrl(): string {
  return (process.env.APP_URL || 'https://nightlifemilan.com').replace(/\/+$/, '');
}

export async function fetchLiveEbEventsForSitemap(_timeoutMs = 4000): Promise<Event[]> {
  return [];
}

function entryLastModMs(entry: MetadataRoute.Sitemap[number]): number {
  if (!entry.lastModified) return 0;
  const ms = entry.lastModified instanceof Date
    ? entry.lastModified.getTime()
    : Date.parse(String(entry.lastModified));
  return Number.isFinite(ms) ? ms : 0;
}

export function dedupeAndSortSitemap(entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  const unique = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const entry of entries) {
    const current = unique.get(entry.url);
    if (!current) {
      unique.set(entry.url, entry);
      continue;
    }
    const prioBetter = (entry.priority || 0) > (current.priority || 0);
    const samePrioNewer =
      (entry.priority || 0) === (current.priority || 0) &&
      entryLastModMs(entry) > entryLastModMs(current);
    if (prioBetter || samePrioNewer) {
      unique.set(entry.url, entry);
    }
  }
  return Array.from(unique.values()).sort((a, b) => a.url.localeCompare(b.url));
}

/**
 * Strips optional <changefreq> and <priority> tags (ignored by Googlebot) so large
 * multilingual urlsets stay compact (< 3.8 MB, well below Vercel's 4.5 MB ceiling).
 */
export function toCompactSitemapEntries(entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  return entries.map((entry) => ({
    url: entry.url,
    lastModified: clampLastModified(entry.lastModified).toISOString().slice(0, 10),
  }));
}

function buildCoreHubEntriesInternal(freshCatalogDate: Date): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const locales: LocaleCode[] = indexedLocaleCodes;
  const entries: MetadataRoute.Sitemap = [];
  const evergreenDate = getCatalogLastModified();
  const legalDate = clampLastModified(LEGAL_STATIC_TIMESTAMP);
  const rollingHubDate = getRollingMilanDayLastModified(freshCatalogDate.getTime());
  const legalPaths = new Set(['/privacy', '/terms', '/cookie-policy', '/refund-policy']);

  const archiveHalloweenLocales: readonly LocaleCode[] = ['it', 'en', 'es', 'fr', 'de', 'pt'];
  for (const locale of archiveHalloweenLocales) {
    entries.push({
      url: `${baseUrl}${halloweenPath(locale)}`,
      lastModified: evergreenDate,
      changeFrequency: 'monthly',
      priority: 0.65,
    });
  }

  const dynamicHubPaths = new Set([
    '',
    '/clubs',
    '/events/tonight',
    '/events/this-week',
    '/events/october-2026',
    '/events/best',
    '/events/international',
    '/events/university-erasmus',
    '/events/18-plus',
    '/events/21-plus',
    '/events',
    '/events/special',
    '/guest-lists',
    '/football-afterparties',
    '/bergamo-brescia',
    '/alps-apres-ski',
  ]);

  const staticRoutes = [
    { path: '', priority: 1.0, changeFrequency: 'daily' as const },
    { path: '/vip-tables', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/concierge', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/clubs', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/bergamo-brescia', priority: 0.95, changeFrequency: 'daily' as const },
    { path: '/alps-apres-ski', priority: 0.95, changeFrequency: 'daily' as const },
    { path: '/events/tonight', priority: 0.95, changeFrequency: 'hourly' as const },
    { path: '/events/this-week', priority: 0.9, changeFrequency: 'daily' as const },
    { path: '/events/october-2026', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/events/best', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/events/international', priority: 0.9, changeFrequency: 'daily' as const },
    { path: '/events/university-erasmus', priority: 0.9, changeFrequency: 'daily' as const },
    { path: '/events/18-plus', priority: 0.9, changeFrequency: 'daily' as const },
    { path: '/events/21-plus', priority: 0.9, changeFrequency: 'daily' as const },
    { path: '/aperitivo', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/events', priority: 0.9, changeFrequency: 'daily' as const },
    { path: '/events/past', priority: 0.55, changeFrequency: 'weekly' as const },
    { path: '/events/special', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/faq', priority: 0.75, changeFrequency: 'monthly' as const },
    { path: '/bottle-prices', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/door-policy', priority: 0.75, changeFrequency: 'monthly' as const },
    { path: '/guides', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/zones', priority: 0.75, changeFrequency: 'monthly' as const },
    { path: '/genres', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/rooftops', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/private-parties', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/guest-lists', priority: 0.9, changeFrequency: 'daily' as const },
    { path: '/football-afterparties', priority: 0.95, changeFrequency: 'daily' as const },
    { path: '/concert-afterparties', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/fashion-week', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/milan-fashion-week', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/milan-fashion-week/calendar', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/single-pass', priority: 0.9, changeFrequency: 'daily' as const },
    { path: '/accessibility', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/privacy', priority: 0.2, changeFrequency: 'yearly' as const },
    { path: '/terms', priority: 0.2, changeFrequency: 'yearly' as const },
    { path: '/cookie-policy', priority: 0.2, changeFrequency: 'yearly' as const },
    { path: '/refund-policy', priority: 0.2, changeFrequency: 'yearly' as const },
  ];

  const archiveHubPaths = new Set(['/events/past', '/events/october-2026']);
  locales.forEach((locale) => {
    const langPrefix = localePrefix(locale);
    staticRoutes.forEach((route) => {
      if ((legalPaths.has(route.path) || archiveHubPaths.has(route.path)) && !archiveHalloweenLocales.includes(locale)) {
        return;
      }
      const locPath = route.path ? getLocalizedSeoPagePath35(route.path, locale) : '';
      entries.push({
        url: `${baseUrl}${langPrefix}${locPath}`,
        lastModified: legalPaths.has(route.path)
          ? legalDate
          : dynamicHubPaths.has(route.path)
            ? rollingHubDate
            : evergreenDate,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
      });
    });
  });

  return dedupeAndSortSitemap(entries);
}

export function buildCoreHubSitemapEntries(): MetadataRoute.Sitemap {
  return buildCoreHubEntriesInternal(getCatalogLastModified());
}

export async function buildCoreHubSitemapEntriesAsync(): Promise<MetadataRoute.Sitemap> {
  const ebEvents = await fetchLiveEbEventsForSitemap();
  let latestMs = getCatalogLastModified().getTime();
  for (const ev of ebEvents) {
    if (ev.updatedAt) {
      const ms = clampLastModified(ev.updatedAt, latestMs).getTime();
      if (ms > latestMs) latestMs = ms;
    }
  }
  return buildCoreHubEntriesInternal(new Date(latestMs));
}

function buildClubsEntriesInternal(ebEvents: readonly Event[]): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const locales: LocaleCode[] = indexedLocaleCodes;
  const entries: MetadataRoute.Sitemap = [];
  const catalogLastMod = getCatalogLastModified();

  const latestByVenueId = new Map<string, Date>();
  for (const ev of ebEvents) {
    if (!ev.venueId || !ev.updatedAt) continue;
    const candidate = clampLastModified(ev.updatedAt, catalogLastMod.getTime());
    const prev = latestByVenueId.get(ev.venueId);
    if (!prev || candidate.getTime() > prev.getTime()) {
      latestByVenueId.set(ev.venueId, candidate);
    }
  }

  mockVenues.forEach((venue) => {
    const priority = venue.isManaged || venue.isPriority ? 0.95 : 0.88;
    const venueLastMod = latestByVenueId.get(venue.id) || catalogLastMod;
    locales.forEach((locale) => {
      const langPrefix = localePrefix(locale);
      const slug = getLocalizedVenueSlug35(venue.slugs.en, locale);
      entries.push({
        url: `${baseUrl}${langPrefix}/${getLocalizedDir35('clubs', locale)}/${slug}`,
        lastModified: venueLastMod,
        changeFrequency: 'weekly',
        priority,
      });
    });
  });

  return dedupeAndSortSitemap(entries);
}

export function buildClubsSitemapEntries(): MetadataRoute.Sitemap {
  return buildClubsEntriesInternal([]);
}

export async function buildClubsSitemapEntriesAsync(): Promise<MetadataRoute.Sitemap> {
  const ebEvents = await fetchLiveEbEventsForSitemap();
  return buildClubsEntriesInternal(ebEvents);
}

export function buildCapodannoSitemapEntries(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const locales: LocaleCode[] = indexedLocaleCodes;
  const entries: MetadataRoute.Sitemap = [];
  const catalogLastMod = getCatalogLastModified();

  for (const locale of locales) {
    CAPODANNO_CATEGORY_IDS.forEach((catId) => {
      entries.push({
        url: `${baseUrl}${capodannoCategoryPath(catId, locale)}`,
        lastModified: catalogLastMod,
        changeFrequency: 'daily',
        priority: catId === 'capodanno-2027' ? 0.99 : 0.96,
      });
    });
  }

  for (const ev of CAPODANNO_EVENTS) {
    for (const locale of locales) {
      entries.push({
        url: `${baseUrl}${capodannoEventPath(ev.slug, locale)}`,
        lastModified: catalogLastMod,
        changeFrequency: 'daily',
        priority: 0.97,
      });
    }
  }

  return dedupeAndSortSitemap(entries);
}

export async function buildCapodannoSitemapEntriesAsync(): Promise<MetadataRoute.Sitemap> {
  return buildCapodannoSitemapEntries();
}

function buildEventsEntriesInternal(ebEvents: readonly Event[]): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const locales: LocaleCode[] = indexedLocaleCodes;
  const entries: MetadataRoute.Sitemap = [];
  const catalogLastMod = getCatalogLastModified();
  const nowMs = Date.now();

  const physicalEvents: Event[] = dedupeEventsByIdentity([
    ...ebEvents.map((event) => ({ event })),
    ...mockEvents.map((event) => ({ event })),
  ]).map(({ event }) => event);

  const archiveCutoffMs = nowMs - 7 * 86400000;
  const deepArchiveCutoffMs = nowMs - 21 * 86400000;
  const archiveCoreLocales: readonly LocaleCode[] = ['it', 'en', 'es', 'fr', 'de', 'pt'];
  const deepArchiveLocales: readonly LocaleCode[] = [];

  physicalEvents.forEach((event) => {
    if (
      event.id === 'e-nye-2027-justme' ||
      event.id === 'e-nye-2027-aria' ||
      event.id === 'e-nye-2027-voya'
    ) {
      return;
    }
    const endMs = Date.parse(event.endDateISO || event.dateISO);
    const isUpcoming = endMs >= nowMs;
    const evLastMod = clampLastModified(event.updatedAt, catalogLastMod.getTime());
    const targetLocales: readonly LocaleCode[] =
      endMs >= archiveCutoffMs
        ? locales
        : endMs >= deepArchiveCutoffMs
          ? archiveCoreLocales
          : ['it', 'en'];
    targetLocales.forEach((locale) => {
      const langPrefix = localePrefix(locale);
      const rawSlug = getLocalizedText(event.localizedContent.slug, locale);
      if (!rawSlug) return;
      const slug = getLocalizedEventSlug35(rawSlug, locale);
      entries.push({
        url: `${baseUrl}${langPrefix}/${getLocalizedDir35('events', locale)}/${slug}`,
        lastModified: evLastMod,
        changeFrequency: isUpcoming ? 'daily' : 'monthly',
        priority: isUpcoming ? 0.92 : 0.65,
      });
    });
  });

  OCTOBER_EVENTS.forEach((event) => {
    if (event.id === '251019' || event.id === '249169' || event.id === '249216' || event.id === '249217') return;
    const endMs = Date.parse(event.endISO || event.startISO);
    const isUpcoming = endMs >= nowMs;
    const targetLocales =
      endMs >= archiveCutoffMs
        ? locales
        : endMs >= deepArchiveCutoffMs
          ? archiveCoreLocales
          : deepArchiveLocales;
    targetLocales.forEach((locale) => {
      entries.push({
        url: octoberEventCanonical(event, locale),
        lastModified: catalogLastMod,
        changeFrequency: isUpcoming ? 'daily' : 'monthly',
        priority: isUpcoming ? 0.92 : 0.6,
      });
    });
  });

  const editorialEventProfiles = [
    ...SITE_ONLY_EVENT_PROFILES,
    ...EVENT_BATCH_PROFILES.filter((profile) => profile.indexedLocales && profile.indexedLocales.length > 0),
  ];
  editorialEventProfiles.forEach((profile) => {
    const indexedSiteLocales = profile.indexedLocales
      || (profile.siteLocales || []).filter((siteLocale) => indexedLocaleCodes.includes(siteLocale));
    const evDate = new Date(`${profile.dateISO}T00:00:00+02:00`);
    const endMs = evDate.getTime() + 86400000;
    const isUpcoming = endMs >= nowMs;
    indexedSiteLocales.forEach((siteLocale) => {
      entries.push({
        url: `${baseUrl}${localePrefix(siteLocale)}/${getLocalizedDir35('events', siteLocale)}/${getEventBatchSlug(profile, siteLocale)}`,
        lastModified: catalogLastMod,
        changeFrequency: isUpcoming ? 'daily' : 'monthly',
        priority: isUpcoming ? 0.95 : 0.55,
      });
    });
  });

  const isNov2026SpecialsActive = nowMs <= Date.parse('2026-11-28T06:00:00+01:00');
  locales.forEach((locale) => {
    entries.push({
      url: `${baseUrl}${christmasVoyaPath(locale)}`,
      lastModified: catalogLastMod,
      changeFrequency: 'daily',
      priority: 0.96,
    });
    entries.push({
      url: `${baseUrl}${orthodoxNyeJustMePath(locale)}`,
      lastModified: catalogLastMod,
      changeFrequency: 'daily',
      priority: 0.96,
    });
    entries.push({
      url: `${baseUrl}${thanksgivingJustMePath(locale)}`,
      lastModified: catalogLastMod,
      changeFrequency: isNov2026SpecialsActive ? 'daily' : 'monthly',
      priority: isNov2026SpecialsActive ? 0.94 : 0.55,
    });
    if (isJustSingingRainActive() || archiveCoreLocales.includes(locale)) {
      entries.push({
        url: `${baseUrl}${justSingingRainPath(locale)}`,
        lastModified: getRollingMilanDayLastModified(),
        changeFrequency: isJustSingingRainActive() ? 'hourly' : 'monthly',
        priority: isJustSingingRainActive() ? 0.98 : 0.55,
      });
    }
    entries.push({
      url: `${baseUrl}${partenopeaJustMePath(locale)}`,
      lastModified: catalogLastMod,
      changeFrequency: isNov2026SpecialsActive ? 'daily' : 'monthly',
      priority: isNov2026SpecialsActive ? 0.94 : 0.55,
    });
  });

  AXEL_GROUP_DATED_EVENTS.forEach((axEv) => {
    const isUpcoming = Date.parse(axEv.endISO) >= nowMs;
    const targetLocales = Date.parse(axEv.endISO) >= archiveCutoffMs ? locales : archiveCoreLocales;
    targetLocales.forEach((locale) => {
      entries.push({
        url: `${baseUrl}${axelGroupEventPath(axEv.id, locale)}`,
        lastModified: catalogLastMod,
        changeFrequency: isUpcoming ? 'daily' : 'monthly',
        priority: isUpcoming ? 0.94 : 0.55,
      });
    });
  });

  const nowDateForBgBs = new Date(nowMs);
  BERGAMO_BRESCIA_ACTIVE_NIGHTS.forEach((bgBsEv) => {
    const win = computeActiveNightWindowISO(bgBsEv, nowDateForBgBs);
    if (win.isExpired) return;
    locales.forEach((locale) => {
      entries.push({
        url: `${baseUrl}${bergamoBresciaNightPath(bgBsEv.id, locale)}`,
        lastModified: catalogLastMod,
        changeFrequency: 'daily',
        priority: 0.92,
      });
    });
  });

  weeklyEvents.forEach((event) => {
    locales.forEach((locale) => {
      const langPrefix = localePrefix(locale);
      const rawSlug = `${event.clubSlug}-${event.day}-${event.eventSlug}`;
      const locSlug = getLocalizedEventSlug35(rawSlug, locale);
      entries.push({
        url: `${baseUrl}${langPrefix}/${getLocalizedDir35('events', locale)}/${locSlug}`,
        lastModified: catalogLastMod,
        changeFrequency: 'weekly',
        priority: 0.92,
      });
    });
  });

  return dedupeAndSortSitemap(entries);
}

export function buildEventsSitemapEntries(): MetadataRoute.Sitemap {
  return buildEventsEntriesInternal([]);
}

export async function buildEventsSitemapEntriesAsync(): Promise<MetadataRoute.Sitemap> {
  const ebEvents = await fetchLiveEbEventsForSitemap();
  return buildEventsEntriesInternal(ebEvents);
}

export function buildGuidesTaxonomySitemapEntries(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const locales: LocaleCode[] = indexedLocaleCodes;
  const entries: MetadataRoute.Sitemap = [];
  const catalogLastMod = getCatalogLastModified();

  mockGuides.forEach((guide) => {
    if (isConsolidatedNyeMasterGuideId(guide.id)) return;
    locales.forEach((locale) => {
      const langPrefix = localePrefix(locale);
      const slug = getExistingGuideSlug35(guide.id, locale) || getLocalizedText(guide.slugs, locale);
      entries.push({
        url: `${baseUrl}${langPrefix}/${getLocalizedDir35('guides', locale)}/${slug}`,
        lastModified: catalogLastMod,
        changeFrequency: 'weekly',
        priority: 0.85,
      });
    });
  });

  mockZones.forEach((zone) => {
    locales.forEach((locale) => {
      const langPrefix = localePrefix(locale);
      entries.push({
        url: `${baseUrl}${langPrefix}/${getLocalizedDir35('zones', locale)}/${getLocalizedZoneSlug35(zone.slug, locale)}`,
        lastModified: catalogLastMod,
        changeFrequency: 'monthly',
        priority: 0.78,
      });
    });
  });

  const genreSlugs = ['techno', 'house', 'afro-house', 'hip-hop', 'reggaeton', 'commercial', 'dinner-show', 'edm', 'live-music', 'indie'];
  genreSlugs.forEach((slug) => {
    locales.forEach((locale) => {
      const langPrefix = localePrefix(locale);
      entries.push({
        url: `${baseUrl}${langPrefix}/${getLocalizedDir35('genres', locale)}/${getLocalizedGenreSlug35(slug, locale)}`,
        lastModified: catalogLastMod,
        changeFrequency: 'weekly',
        priority: 0.75,
      });
    });
  });

  return dedupeAndSortSitemap(entries);
}

export async function buildGuidesTaxonomySitemapEntriesAsync(): Promise<MetadataRoute.Sitemap> {
  return buildGuidesTaxonomySitemapEntries();
}

const MONOLITHIC_SITEMAP_MAX_URLS = 19500;
const PRIMARY_ROLLUP_LOCALE_PREFIXES = new Set([
  'it', 'es', 'fr', 'de', 'pt', 'nl', 'ru', 'tr', 'zh', 'ar',
]);

function isPrimaryRollupUrl(url: string): boolean {
  try {
    const pathname = new URL(url).pathname;
    const firstSeg = pathname.split('/').filter(Boolean)[0] || '';
    if (!firstSeg || firstSeg.length > 3) return true; // default 'en' (no locale prefix)
    return PRIMARY_ROLLUP_LOCALE_PREFIXES.has(firstSeg);
  } catch {
    return false;
  }
}

/**
 * Caps the legacy monolithic /sitemap.xml roll-up at 20,000 highest-priority URLs (~3.35 MB)
 * so /sitemap.xml stays safely below 3.8 MB (and Vercel's 4.5 MB Serverless response ceiling),
 * while /sitemap-index.xml + the 5 child sitemaps expose 100% of URLs across all 35 languages.
 */
export function capMonolithicSitemapEntries(entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  const deduped = dedupeAndSortSitemap(entries);
  if (deduped.length <= MONOLITHIC_SITEMAP_MAX_URLS) return deduped;
  const ranked = [...deduped].sort((a, b) => {
    const prioDiff = (b.priority ?? 0.5) - (a.priority ?? 0.5);
    if (Math.abs(prioDiff) > 1e-6) return prioDiff;
    const tierDiff = Number(isPrimaryRollupUrl(b.url)) - Number(isPrimaryRollupUrl(a.url));
    if (tierDiff !== 0) return tierDiff;
    return a.url.localeCompare(b.url);
  });
  return ranked.slice(0, MONOLITHIC_SITEMAP_MAX_URLS).sort((a, b) => a.url.localeCompare(b.url));
}

export function buildAllSitemapEntries(): MetadataRoute.Sitemap {
  return capMonolithicSitemapEntries([
    ...buildCoreHubSitemapEntries(),
    ...buildClubsSitemapEntries(),
    ...buildCapodannoSitemapEntries(),
    ...buildEventsSitemapEntries(),
    ...buildGuidesTaxonomySitemapEntries(),
  ]);
}

export async function buildAllSitemapEntriesAsync(): Promise<MetadataRoute.Sitemap> {
  const ebEvents = await fetchLiveEbEventsForSitemap();
  let latestMs = getCatalogLastModified().getTime();
  for (const ev of ebEvents) {
    if (ev.updatedAt) {
      const ms = clampLastModified(ev.updatedAt, latestMs).getTime();
      if (ms > latestMs) latestMs = ms;
    }
  }
  return capMonolithicSitemapEntries([
    ...buildCoreHubEntriesInternal(new Date(latestMs)),
    ...buildClubsEntriesInternal(ebEvents),
    ...buildCapodannoSitemapEntries(),
    ...buildEventsEntriesInternal(ebEvents),
    ...buildGuidesTaxonomySitemapEntries(),
  ]);
}

function escapeXml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export interface RenderSitemapXmlOptions {
  compact?: boolean;
}

export function renderSitemapXml(
  entries: MetadataRoute.Sitemap,
  options?: RenderSitemapXmlOptions,
): string {
  const compact = Boolean(options?.compact);
  const rows = entries.map((entry) => {
    const loc = escapeXml(entry.url);
    const clampedDate = clampLastModified(entry.lastModified);
    if (compact) {
      const shortDate = clampedDate.toISOString().slice(0, 10);
      return `<url><loc>${loc}</loc><lastmod>${escapeXml(shortDate)}</lastmod></url>`;
    }
    const lastMod = clampedDate.toISOString();
    const freq = entry.changeFrequency ? `<changefreq>${entry.changeFrequency}</changefreq>` : '';
    const prio = typeof entry.priority === 'number' ? `<priority>${entry.priority.toFixed(2)}</priority>` : '';
    return `<url><loc>${loc}</loc><lastmod>${escapeXml(lastMod)}</lastmod>${freq}${prio}</url>`;
  });
  if (compact) {
    return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${rows.join('')}</urlset>`;
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</urlset>\n`;
}

export function xmlSitemapResponse(
  entries: MetadataRoute.Sitemap,
  options?: RenderSitemapXmlOptions,
): Response {
  return new Response(renderSitemapXml(entries, options), {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=900, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}

export interface SitemapIndexEntry {
  loc: string;
  lastModified?: string | Date;
}

export function renderSitemapIndexXml(entries: SitemapIndexEntry[]): string {
  const rows = entries.map((entry) => {
    const loc = escapeXml(entry.loc);
    const lastMod = clampLastModified(entry.lastModified).toISOString();
    return `<sitemap><loc>${loc}</loc><lastmod>${escapeXml(lastMod)}</lastmod></sitemap>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</sitemapindex>\n`;
}

export async function buildSitemapIndexEntriesAsync(): Promise<SitemapIndexEntry[]> {
  const baseUrl = getBaseUrl();
  const catalogDate = getCatalogLastModified();
  let latestMs = catalogDate.getTime();
  const ebEvents = await fetchLiveEbEventsForSitemap();
  for (const ev of ebEvents) {
    if (ev.updatedAt) {
      const ms = clampLastModified(ev.updatedAt, latestMs).getTime();
      if (ms > latestMs) latestMs = ms;
    }
  }
  const latestEventDate = new Date(latestMs);
  const rollingDate = getRollingMilanDayLastModified(latestMs);
  return [
    { loc: `${baseUrl}/sitemap-core.xml`, lastModified: rollingDate },
    { loc: `${baseUrl}/sitemap-clubs.xml`, lastModified: latestEventDate },
    { loc: `${baseUrl}/sitemap-events.xml`, lastModified: latestEventDate },
    { loc: `${baseUrl}/sitemap-capodanno.xml`, lastModified: catalogDate },
    { loc: `${baseUrl}/sitemap-guides.xml`, lastModified: catalogDate },
  ];
}

export function xmlSitemapIndexResponse(entries: SitemapIndexEntry[]): Response {
  return new Response(renderSitemapIndexXml(entries), {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=900, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
