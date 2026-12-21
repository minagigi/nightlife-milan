import { localePrefix } from '@/lib/i18n/locales';
import {
  ALPINE_STOREFRONT_VENUES,
  SINGLE_PASS_SKUS,
  SPECIAL_HOLIDAY_STOREFRONT_VENUES,
  STOREFRONT_VENUES,
  formatEurFromCents,
  getCourmayeurDatedStorefrontEvents,
  getDedicatedSinglePassSkus,
  getVenueIdByEventSlug,
} from '@/lib/single-pass/catalog';
import type { SinglePassVenueId } from '@/lib/single-pass/types';

export interface SinglePassEventReferralTarget {
  anchorId: string;
  href: string;
  minPriceCents: number;
  minPriceFormatted: string;
  skuCount: number;
  ageBadgeShort?: string;
}

const ACTIVE_MILAN_VENUE_IDS = new Set<SinglePassVenueId>(
  STOREFRONT_VENUES.map((v) => v.id),
);
const ACTIVE_ALPINE_VENUE_IDS = new Set<SinglePassVenueId>(
  ALPINE_STOREFRONT_VENUES.map((v) => v.id),
);
const ACTIVE_SPECIAL_HOLIDAY_VENUE_IDS = new Set<SinglePassVenueId>(
  SPECIAL_HOLIDAY_STOREFRONT_VENUES.map((v) => v.id),
);

function buildAgeBadge(minAge?: number | null, maxAge?: number | null, strictMax?: number | null): string | undefined {
  if (strictMax && minAge) return `${minAge}–${strictMax}`;
  if (minAge && maxAge && maxAge < 60) return `${minAge}–${maxAge}`;
  if (minAge) return `${minAge}+`;
  return undefined;
}

export function resolveSinglePassReferralForCapodannoSlug(
  eventSlug: string,
  locale: string,
): SinglePassEventReferralTarget | null {
  const venueId = getVenueIdByEventSlug(eventSlug);
  if (!venueId) return null;

  const lp = localePrefix(locale);

  if (ACTIVE_MILAN_VENUE_IDS.has(venueId)) {
    const skus = getDedicatedSinglePassSkus(venueId).filter((s) => s.basePriceCents > 0);
    if (skus.length === 0) return null;
    const minPriceCents = Math.min(...skus.map((s) => s.basePriceCents));
    const venueSpec = STOREFRONT_VENUES.find((v) => v.id === venueId);
    return {
      anchorId: `single-pass-${venueId}`,
      href: `${lp}/single-pass#single-pass-${venueId}`,
      minPriceCents,
      minPriceFormatted: formatEurFromCents(minPriceCents, locale),
      skuCount: skus.length,
      ageBadgeShort: buildAgeBadge(
        venueSpec?.recommendedMinAge,
        venueSpec?.recommendedMaxAge,
        venueSpec?.strictMaxAge,
      ),
    };
  }

  if (ACTIVE_ALPINE_VENUE_IDS.has(venueId)) {
    const skus = SINGLE_PASS_SKUS.filter(
      (s) => s.venueId === venueId && !s.venueOfficialOnly && s.basePriceCents > 0,
    );
    if (skus.length === 0) return null;
    const minPriceCents = Math.min(...skus.map((s) => s.basePriceCents));
    const venueSpec = ALPINE_STOREFRONT_VENUES.find((v) => v.id === venueId);
    return {
      anchorId: `single-pass-${venueId}`,
      href: `${lp}/single-pass#single-pass-${venueId}`,
      minPriceCents,
      minPriceFormatted: formatEurFromCents(minPriceCents, locale),
      skuCount: skus.length,
      ageBadgeShort: buildAgeBadge(
        venueSpec?.recommendedMinAge,
        venueSpec?.recommendedMaxAge,
        venueSpec?.strictMaxAge,
      ),
    };
  }

  return null;
}

export function resolveSinglePassReferralForSpecialVenue(
  venueId: 'voya-christmas' | 'justme-orthodox',
  locale: string,
): SinglePassEventReferralTarget | null {
  if (!ACTIVE_SPECIAL_HOLIDAY_VENUE_IDS.has(venueId)) return null;
  const skus = SINGLE_PASS_SKUS.filter(
    (s) => s.venueId === venueId && !s.venueOfficialOnly && s.basePriceCents > 0,
  );
  if (skus.length === 0) return null;
  const lp = localePrefix(locale);
  const minPriceCents = Math.min(...skus.map((s) => s.basePriceCents));
  const venueSpec = SPECIAL_HOLIDAY_STOREFRONT_VENUES.find((v) => v.id === venueId);
  return {
    anchorId: `single-pass-${venueId}`,
    href: `${lp}/single-pass#single-pass-${venueId}`,
    minPriceCents,
    minPriceFormatted: formatEurFromCents(minPriceCents, locale),
    skuCount: skus.length,
    ageBadgeShort: buildAgeBadge(
      venueSpec?.recommendedMinAge,
      venueSpec?.recommendedMaxAge,
      venueSpec?.strictMaxAge,
    ),
  };
}

export function resolveSinglePassReferralForInventoryEvent(
  eventId: string,
  locale: string,
  nowMs = Date.parse('2026-11-29T00:00:00+01:00'),
): SinglePassEventReferralTarget | null {
  const groups = getCourmayeurDatedStorefrontEvents(nowMs);
  const match = groups.find((g) => g.event.id === eventId);
  if (!match || match.skus.length === 0) return null;
  const positiveSkus = match.skus.filter((s) => s.basePriceCents > 0);
  if (positiveSkus.length === 0) return null;
  const lp = localePrefix(locale);
  const minPriceCents = Math.min(...positiveSkus.map((s) => s.basePriceCents));
  return {
    anchorId: `single-pass-${eventId}`,
    href: `${lp}/single-pass#single-pass-${eventId}`,
    minPriceCents,
    minPriceFormatted: formatEurFromCents(minPriceCents, locale),
    skuCount: positiveSkus.length,
    ageBadgeShort: '20+',
  };
}
