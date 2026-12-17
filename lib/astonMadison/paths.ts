// Percorsi localizzati per evento Aston × Circle, scheda Madison e guide collegate.
import { localePrefix } from '../i18n/localeRegistry';
import { getLocalizedDir35 } from '../i18n/dirTokens35';
import { getLocalizedEventSlug35, getLocalizedVenueSlug35 } from '../i18n/localizedSlugs35';
import { GUIDE_100_SLUGS_MAP } from '../i18n/guideSlugs100Map';
import type { LocaleCode } from '../i18n/localeRegistry';
import { ASTON_MADISON_EVENT_SLUG_EN, MADISON_CANONICAL_SLUG } from './content';

export function astonMadisonEventPath(locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('events', locale)}/${getLocalizedEventSlug35(ASTON_MADISON_EVENT_SLUG_EN, locale)}`;
}

export function madisonClubPath(locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('clubs', locale)}/${getLocalizedVenueSlug35(MADISON_CANONICAL_SLUG, locale)}`;
}

export function astonGuidePath(guideId: string, locale: LocaleCode): string {
  const map = GUIDE_100_SLUGS_MAP[guideId] as Record<string, string> | undefined;
  const slug = map?.[locale] || map?.en || guideId;
  return `${localePrefix(locale)}/${getLocalizedDir35('guides', locale)}/${slug}`;
}

export function clubPathBySlug(canonicalSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('clubs', locale)}/${getLocalizedVenueSlug35(canonicalSlug, locale)}`;
}
