import { SITE_CONTACT } from '@/config/contact';
import { getCapodannoEventBySlug } from '@/lib/capodannoEvents';
import { getCapodannoUiCopy } from '@/lib/capodanno/i18n';
import { getCapodannoLastTables, getLastTablesNyeLabel35 } from '@/lib/capodanno/lastTablesNye35';
import { isCapodannoOnlyCardName, isCapodannoOnlyCardSaleISO } from '@/lib/capodanno/noThirdPartyTickets';
import { isSoldOutPricesVisibleNye, isSoldOutSinglePassVenue } from '@/lib/capodanno/soldOutPricesVisibleNye';
import {
  CAPODANNO_2027_WINDOW,
  CHRISTMAS_VOYA_2026_WINDOW,
  ORTHODOX_NYE_2027_WINDOW,
  computeEventEffectiveEndMs,
  isFutureOrLiveEvent,
  romeYmdFromMs,
} from '@/lib/futureEventCutoff';
import { getGuideSalesCroCopy35 } from '@/lib/i18n/guideSalesCro35';
import { localePrefix, type LocaleCode } from '@/lib/i18n/localeRegistry';
import { OCTOBER_EVENTS } from '@/lib/octoberEvents';
import { getOctoberEventCopy } from '@/lib/october-events/copy';
import { getLocalizedText } from '@/lib/seo';
import {
  DISABLED_DIRECT_CHECKOUT_VENUE_IDS,
  VENUE_BY_ID,
  computeSinglePassPrice,
  getSkuFeeRate,
  getSkuMaxQuantity,
  ADDON_REQUIRES_BASE_RULES,
  getSkusForVenue,
  isCheckoutItemAllowed,
} from '@/lib/single-pass/catalog';
import {
  formatCheckoutFeeNote35,
  formatFeeLabel35,
  getSinglePassCopy,
  localizeSinglePassSku,
  localizeVenueAgeBand,
} from '@/lib/single-pass/i18n35';
import { getMandateCopy35 } from '@/lib/single-pass/mandateCopy35';
import type { SinglePassSku, SinglePassVenueId } from '@/lib/single-pass/types';
import {
  isTemporarilyHiddenSinglePassVenueId,
  isTemporarilyHiddenVenueId,
} from '@/lib/temporarilyHiddenVenues';
import type { Guide, Venue } from '@/lib/types';
import { matchesVenueStrict } from '@/lib/venueAllFutureEvents';

export const MAX_BNPL_3X_TOTAL_CENTS = 250_000;

/** SKU che si vendono solo con una base: la prima è quella aggiunta in automatico se nel carrello non ce n'è nessuna. */
const DEPENDENT_BASES_BY_SKU_ID: Readonly<Record<string, readonly string[]>> = {
  'voya-nye-kids-u11-100': ['voya-nye-gala-dinner', 'voya-venue-gala-300'],
  'carlsberg-ol-kids-u12-40': ['carlsberg-ol-family-gala-75'],
  'aprica-addon-half-board': ['aprica-hotel-gold', 'aprica-hotel-platinum'],
  'aprica-addon-bus': ['aprica-hotel-gold', 'aprica-hotel-platinum', 'aprica-apt-gold', 'aprica-apt-platinum'],
  ...ADDON_REQUIRES_BASE_RULES,
};

const PRIMARY_VENUE_SLUG_TO_SP_IDS: Readonly<Record<string, readonly SinglePassVenueId[]>> = {
  'just-me-milan': ['justme', 'justme-orthodox'],
  'pineta-milan': ['pineta'],
  'voya-rooftop-milan': ['voya', 'voya-christmas'],
  '55-milano': ['55-milano'],
  'repvblic-milan': ['repvblic'],
  'carlsberg-ol-milano': ['carlsberg-ol'],
  'philipps-milano': ['philipps-milano'],
  'radio-rooftop-milan': ['radio-rooftop'],
  'the-club-milan': ['the-club'],
  'mib-milan': ['mib-milano'],
  'magazzini-generali-milan': ['magazzini-generali'],
  'bobino-milan': ['bobino'],
  'alcatraz-milan': ['alcatraz'],
  'bischeri-milano': ['bischeri'],
  'blue-note-milano': ['blue-note'],
};

const PERSONA_GUIDE_SP_OVERRIDES: Readonly<Record<string, readonly SinglePassVenueId[]>> = {
  // 1. Rooftop -> VOYA Rooftop #1
  'g-rooftops-milan': ['voya', 'voya-christmas', 'justme'],
  'g-8': ['voya', 'voya-christmas', 'justme'],
  'g-18': ['voya', 'voya-christmas'],
  'g-32': ['voya', 'voya-christmas', 'justme'],
  'g-87': ['voya', 'voya-christmas', 'justme'],
  'g-155': ['voya', 'voya-christmas', 'justme'],
  'g-156': ['voya', 'voya-christmas'],
  // 2. Capodanno a Tema -> Just Me (Gatsby), Philipp's (Couture Gala), Pineta (Moulin Rouge)
  'g-194': ['justme', 'philipps-milano', 'pineta'],
  // 3 & 4. Philipp's / Phillip's & Dinner Show -> Philipp's #1
  'g-126': ['philipps-milano'],
  'g-154': ['philipps-milano'],
  'g-195': ['philipps-milano', 'justme', 'pineta'],
  'g-60': ['philipps-milano', 'justme', 'pineta', 'voya', 'carlsberg-ol'],
  'g-88': ['philipps-milano', 'justme', 'pineta', 'voya', 'carlsberg-ol'],
  // 5, 8 & 9. Stranieri & Turisti in Italia durante le Feste
  'g-136': ['justme', 'voya', 'philipps-milano', 'pineta', 'carlsberg-ol'],
  'g-143': ['voya', 'justme', 'philipps-milano', 'pineta', 'carlsberg-ol'],
  'g-198': ['voya', 'justme', 'philipps-milano', 'pineta', 'carlsberg-ol'],
  'g-199': ['voya', 'justme', 'philipps-milano', 'pineta', 'voya-christmas', 'justme-orthodox'],
  // 6 & 7. Capodanno del Just Me & Capodanno del Pineta
  'g-15': ['justme', 'justme-orthodox'],
  'g-157': ['justme', 'justme-garda', 'justme-orthodox'],
  'g-159': ['justme-orthodox', 'justme'],
  'g-196': ['justme', 'justme-orthodox'],
  'g-16': ['pineta'],
  'g-197': ['pineta'],
  // 10. Capodanno VIP & High-End (1.000 - 10.000 EUR)
  'g-vip-tables': ['philipps-milano', 'justme', 'voya', 'pineta', 'mib-milano'],
  'g-144': ['philipps-milano', 'justme', 'voya', 'pineta', 'mib-milano'],
  'g-163': ['philipps-milano', 'justme', 'voya', 'pineta', 'mib-milano', 'super-g-cortina'],
  'g-200': ['philipps-milano', 'justme', 'voya', 'pineta', 'mib-milano', 'super-g-cortina'],
  // 11. Conciergerie Privata Super Partes (orientata al benessere del cliente)
  'g-186': ['philipps-milano', 'justme', 'voya', 'pineta', 'carlsberg-ol', 'super-g-cortina'],
  'g-201': ['philipps-milano', 'justme', 'voya', 'pineta', 'carlsberg-ol'],
  // 12. Capodanno Studenti Universitari -> VOYA Rooftop #1
  'g-162': ['voya', 'pineta', 'justme'],
  'g-41': ['voya', 'pineta', 'justme'],
  'g-42': ['voya', 'pineta', 'justme'],
  'g-43': ['voya', 'pineta', 'justme'],
  'g-44': ['voya', 'pineta', 'justme'],
  'g-45': ['voya', 'pineta', 'justme'],
  'g-46': ['voya', 'pineta', 'justme'],
  // 13. Capodanno Famiglie -> Carlsberg ØL #1
  'g-125': ['carlsberg-ol'],
  'g-170': ['carlsberg-ol', 'voya', 'justme-garda', 'bischeri', 'bobino'],
  // 14. Capodanno 30enni (Over 30) -> Just Me & Philipp's #1-2
  'g-49': ['justme', 'philipps-milano', 'voya', '55-milano'],
  'g-181': ['justme', 'philipps-milano', 'voya', '55-milano', 'bobino'],
  'g-202': ['justme', 'philipps-milano', 'voya', '55-milano'],
  // Existing cluster overrides
  'g-171': ['55-milano', 'pineta', 'justme', 'repvblic', 'bobino', 'voya'],
  'g-172': ['voya', 'justme', 'philipps-milano', '55-milano', 'justme-garda'],
  'g-173': ['autodromo-monza', 'noir-lissone', 'stopesce-agrate', 'justme', '55-milano'],
  'g-174': ['justme', 'philipps-milano', 'voya', '55-milano', 'bobino', 'bischeri'],
  'g-175': ['justme-garda', 'coco-beach', 'voya', '55-milano'],
  'g-176': ['55-milano', 'pineta', 'justme', 'repvblic', 'bobino', 'voya'],
  'g-177': ['55-milano', 'pineta', 'justme', 'repvblic', 'bobino', 'voya'],
  'g-178': ['justme-garda', 'coco-beach', 'voya'],
  'g-179': ['orsa-maggiore', 'voya', 'justme-garda', '55-milano'],
  'g-180': ['livigno-kosmo-stalet', 'aprica-world-winter-week', 'bormio-orchidee', 'chiesa-baita-campanacci', 'super-g-cortina'],
  'g-182': ['le-rotonde', 'mascara-mantova', 'bobadilla', '55-milano'],
  'g-183': ['dolce-luna-milano', 'cascina-corten', 'carlsberg-ol', 'voya'],
  'g-184': ['bobino', 'bischeri', 'magazzini-generali'],
  'g-185': ['gate', 'pineta', 'repvblic', 'the-club', 'mib-milano'],
  'g-190': ['bischeri', 'bobino', '55-milano', 'voya'],
  'g-191': ['blue-note', 'bobino', '55-milano', 'justme'],
  'g-192': ['vita-prive-brescia', 'number-one-brescia', 'bolgia-bergamo', 'justme-garda'],
  'g-193': ['gate', 'repvblic', 'magazzini-generali', '55-milano'],
  'g-158': ['super-g-cortina', 'super-g-campiglio', 'zangola-campiglio', 'super-g-cervinia', 'the-box-courmayeur'],
  'g-117': ['voya', 'justme-garda', '55-milano'],
  'g-120': ['voya', 'justme-garda', '55-milano'],
  'g-122': ['voya', 'justme-garda', '55-milano'],
  // 2026-12-19 Available Partner Capodanno 2027 Boost (Voya, Philipp Plein, Just Me 3x, Tocqueville 13, 55/Bobino/MIB)
  'g-204': ['voya', 'justme', 'philipps-milano', 'voya-christmas'],
  'g-205': ['philipps-milano'],
  'g-206': ['justme', 'justme-garda', 'justme-orthodox', 'philipps-milano', 'voya'],
  'g-207': ['justme', 'voya', 'philipps-milano', 'pineta', '55-milano', 'tocqueville-13'],
  'g-208': ['tocqueville-13', 'philipps-milano', 'repvblic', 'the-club', 'carlsberg-ol'],
  'g-209': ['55-milano', 'bobino', 'mib-milano', 'bischeri', 'magazzini-generali', 'gate'],
  // Partner checkout reinforcement on existing club & Corso Como / Sempione / Navigli guides (<= 6 IDs)
  'g-19': ['55-milano', 'justme', 'pineta'],
  'g-20': ['repvblic', 'philipps-milano', 'tocqueville-13'],
  'g-21': ['tocqueville-13', 'philipps-milano', 'the-club', 'repvblic'],
  'g-28': ['the-club', 'tocqueville-13', 'philipps-milano'],
  'g-31': ['mib-milano', 'justme', 'voya'],
  'g-35': ['magazzini-generali', 'bobino', 'gate'],
  'g-38': ['bobino', 'bischeri', '55-milano'],
  'g-166': ['justme', 'voya', 'philipps-milano', 'pineta', 'tocqueville-13', '55-milano'],
  'g-168': ['tocqueville-13', 'philipps-milano', 'the-club', 'carlsberg-ol'],
};

const TOP_PARTNER_FALLBACK_SP_IDS: readonly SinglePassVenueId[] = [
  'justme',
  'pineta',
  'voya',
  'repvblic',
  '55-milano',
  'carlsberg-ol',
];

export interface GuideSerializedSkuDto {
  id: string;
  venueId: SinglePassVenueId;
  venueName: string;
  categoryLabel: string;
  title: string;
  shortDescription: string;
  arrivalTime: string;
  guestsPerUnit: number;
  maxQuantity: number;
  isPrimaryStandalone: boolean;
  companionPrimarySkuId: string | null;
  acceptedBaseSkuIds: readonly string[];
  defaultDietaryNote: string;
  unitBaseCents: number;
  unitFeeCents: number;
  unitTotalCents: number;
  installment3xCents: number | null;
  feeRate: number;
  feeLabel: string;
  whatsAppHref: string;
}

export interface GuideSerializedVenueDto {
  venueId: SinglePassVenueId;
  venueName: string;
  ageBandLabel: string;
  district: string;
  hours: string;
  checkoutFeeNote: string;
  lastTablesLabel: string | null;
  skus: GuideSerializedSkuDto[];
}

export interface GuideUpcomingTicketDto {
  id: string;
  title: string;
  venueName: string;
  dateLabel: string;
  priceEur: number;
  affiliateUrl: string;
  endMs: number;
}

export interface GuideVipVenueOptionDto {
  id: string;
  name: string;
  district: string;
  aperitivoEur: number;
  dancefloorEur: number;
  priveEur: number;
  consoleEur: number;
}

export type GuideSalesMode = 'direct-sku' | 'tickets-and-vip' | 'vip-concierge';

export interface GuideSalesContext {
  guideId: string;
  guidePath: string;
  guideTitle: string;
  isNyeGuide: boolean;
  isExclusiveSingleVenue: boolean;
  salesMode: GuideSalesMode;
  leadOfferLabel: string;
  leadTotalCents: number | null;
  leadInstallment3xCents: number | null;
  scarcityBadge: string;
  heroPrimaryCtaLabel: string;
  heroSecondaryWaLabel: string;
  heroPaymentMicro: string;
  heroWhatsAppUrl: string;
  mandateVenuePriceLabel: string;
  mandateTotalLabel: string;
  conciergeBadge: string;
  dietaryChipPresets: string[];
  venues: GuideSerializedVenueDto[];
  upcomingOfficialTickets: GuideUpcomingTicketDto[];
  vipVenues: GuideVipVenueOptionDto[];
}

function trimToCleanSummary(raw: string, maxChars = 195): string {
  const clean = (raw || '')
    .replace(/\u2014/g, ' - ')
    .replace(/!/g, '.')
    .replace(/\s+/g, ' ')
    .trim();
  if (clean.length <= maxChars) return clean;
  const slice = clean.slice(0, maxChars);
  const dotIdx = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('。'));
  if (dotIdx >= 70) return slice.slice(0, dotIdx + 1).trim();
  const spIdx = slice.lastIndexOf(' ');
  const cut = (spIdx >= 70 ? slice.slice(0, spIdx) : slice).replace(/[\s,;:\-–·]+$/, '').trim();
  return `${cut}.`;
}

export function isStandalonePrimarySku(sku: SinglePassSku): boolean {
  if (sku.guestsPerUnit <= 0) return false;
  if (sku.tableAddon) return false;
  if (sku.id in DEPENDENT_BASES_BY_SKU_ID) return false;
  return true;
}

function isVenueWindowActive(venueId: SinglePassVenueId, nowMs: number): boolean {
  if (venueId === 'voya-christmas') {
    return isFutureOrLiveEvent(CHRISTMAS_VOYA_2026_WINDOW, nowMs);
  }
  if (venueId === 'justme-orthodox') {
    return isFutureOrLiveEvent(ORTHODOX_NYE_2027_WINDOW, nowMs);
  }
  if (venueId === 'club-event') return false;
  return isFutureOrLiveEvent(CAPODANNO_2027_WINDOW, nowMs);
}

export function isPurchasableSinglePassVenue(
  venueId: SinglePassVenueId | undefined | null,
  nowMs = Date.now(),
): venueId is SinglePassVenueId {
  if (!venueId || venueId === 'club-event') return false;
  const spec = VENUE_BY_ID[venueId];
  if (!spec) return false;
  if (DISABLED_DIRECT_CHECKOUT_VENUE_IDS.has(venueId)) return false;
  if (isTemporarilyHiddenSinglePassVenueId(venueId)) return false;
  if (isSoldOutSinglePassVenue(venueId)) return false;
  if (!isVenueWindowActive(venueId, nowMs)) return false;
  const capEv = getCapodannoEventBySlug(spec.eventSlug);
  if (capEv && (capEv.soldOutForNye || capEv.closedForNye || isSoldOutPricesVisibleNye(capEv.slug))) {
    return false;
  }
  const skus = getSkusForVenue(venueId, nowMs).filter((s) => isCheckoutItemAllowed(s, 'venue').ok);
  return skus.length > 0 && skus.some(isStandalonePrimarySku);
}

export function buildWhatsAppHrefFromText(message: string): string {
  const digits = SITE_CONTACT.whatsapp.number.replace(/\D/g, '');
  const cleanMsg = message.replace(/\u2014/g, ' - ').replace(/!/g, '.').replace(/\s+/g, ' ').trim();
  return `https://wa.me/${digits}?text=${encodeURIComponent(cleanMsg)}`;
}

const YEAR_ROUND_AND_HOLIDAY_OVERRIDE_GUIDE_IDS: ReadonlySet<string> = new Set([
  'g-rooftops-milan',
  'g-vip-tables',
  'g-8',
  'g-15',
  'g-16',
  'g-18',
  'g-32',
  'g-41',
  'g-42',
  'g-43',
  'g-44',
  'g-45',
  'g-46',
  'g-49',
  'g-60',
  'g-126',
  'g-144',
  'g-177',
  'g-186',
  'g-199',
]);

function detectIsNyeGuide(
  guide: Guide,
  isNyeVerticalGuide: boolean,
  isExclusiveSingleVenue: boolean,
): boolean {
  if (isNyeVerticalGuide || isExclusiveSingleVenue) return true;
  if (YEAR_ROUND_AND_HOLIDAY_OVERRIDE_GUIDE_IDS.has(guide.id)) return false;
  if (guide.id in PERSONA_GUIDE_SP_OVERRIDES) return true;
  const hay = `${guide.slugs.en || ''} ${guide.slugs.it || ''}`;
  return /(?:capodanno|new-year|nye-|silvester|nochevieja|reveillon|san-silvestro|ortodosso|2027)/i.test(
    hay,
  );
}

function resolveDefaultDietaryPreset(
  guideId: string,
  locale: LocaleCode,
): { defaultNote: string; chips: string[] } {
  const copy = getGuideSalesCroCopy35(locale);
  if (guideId === 'g-187') {
    return { defaultNote: copy.presetHalal, chips: [copy.presetHalal] };
  }
  if (guideId === 'g-188') {
    return { defaultNote: copy.presetKosher, chips: [copy.presetKosher] };
  }
  if (guideId === 'g-189') {
    return { defaultNote: copy.presetGlutenFree, chips: [copy.presetGlutenFree] };
  }
  if (guideId === 'g-170' || guideId === 'g-125') {
    return { defaultNote: copy.presetFamily, chips: [copy.presetFamily, copy.presetGlutenFree] };
  }
  if (['g-171', 'g-174', 'g-175', 'g-176', 'g-177'].includes(guideId)) {
    return { defaultNote: copy.presetSingle, chips: [copy.presetSingle, copy.presetGlutenFree] };
  }
  return {
    defaultNote: '',
    chips: [copy.presetGlutenFree, copy.presetHalal, copy.presetKosher],
  };
}

function resolveMatchedSinglePassVenueIds(params: {
  guide: Guide;
  primaryVenue?: Venue;
  relatedVenues: Venue[];
  isExclusiveSingleVenue: boolean;
  isNyeGuide: boolean;
  nowMs: number;
}): SinglePassVenueId[] {
  const { guide, primaryVenue, relatedVenues, isExclusiveSingleVenue, isNyeGuide, nowMs } = params;
  const out: SinglePassVenueId[] = [];
  const pushUnique = (vid: SinglePassVenueId | undefined | null) => {
    if (vid && !out.includes(vid) && isPurchasableSinglePassVenue(vid, nowMs)) {
      out.push(vid);
    }
  };

  if (isExclusiveSingleVenue) {
    pushUnique('voya');
    return out;
  }

  const override = PERSONA_GUIDE_SP_OVERRIDES[guide.id];
  if (override) {
    override.forEach(pushUnique);
  }

  if (primaryVenue) {
    const mapped = PRIMARY_VENUE_SLUG_TO_SP_IDS[primaryVenue.slugs.en];
    if (mapped) mapped.forEach(pushUnique);
  }

  if (out.length === 0 || (isNyeGuide && !primaryVenue && out.length < 4)) {
    const rawBody = (guide.sections || [])
      .map((s) => `${s.content?.it || ''} ${s.content?.en || ''}`)
      .join(' ');
    const allSpecs = Object.values(VENUE_BY_ID);
    const scored: Array<{ id: SinglePassVenueId; pos: number }> = [];
    for (const spec of allSpecs) {
      if (!isPurchasableSinglePassVenue(spec.id, nowMs)) continue;
      const slugIdx = rawBody.indexOf(spec.eventSlug);
      if (slugIdx >= 0) {
        scored.push({ id: spec.id, pos: slugIdx });
      }
    }
    scored
      .sort((a, b) => a.pos - b.pos)
      .slice(0, 6)
      .forEach((item) => pushUnique(item.id));
  }

  if (!isExclusiveSingleVenue && out.length === 0) {
    for (const rv of relatedVenues) {
      const mapped = PRIMARY_VENUE_SLUG_TO_SP_IDS[rv.slugs.en];
      if (mapped) mapped.forEach(pushUnique);
      if (out.length >= 4) break;
    }
  }

  if (isNyeGuide && !isExclusiveSingleVenue && out.length === 0) {
    TOP_PARTNER_FALLBACK_SP_IDS.forEach(pushUnique);
  }

  return out.slice(0, isExclusiveSingleVenue ? 1 : 6);
}

type CachedEligibleOctoberEvent = {
  ev: (typeof OCTOBER_EVENTS)[number];
  priceEur: number;
  endMs: number;
  ymd: string;
};

let cachedEligibleBucketKey = -1;
let cachedEligibleEvents: CachedEligibleOctoberEvent[] = [];

function getEligibleNonNyeOctoberEvents(nowMs: number): CachedEligibleOctoberEvent[] {
  const bucketKey = Math.floor(nowMs / 60_000);
  if (bucketKey === cachedEligibleBucketKey) {
    return cachedEligibleEvents;
  }
  const eligible: CachedEligibleOctoberEvent[] = [];
  for (const ev of OCTOBER_EVENTS) {
    if (!ev.affiliateUrl || ev.affiliateStatus !== 'verified') continue;
    if (ev.venue.id === 'v-repvblic') continue;
    const mmdd = (ev.startISO || '').slice(5, 10);
    if (mmdd === '12-31' || mmdd === '01-13') continue;
    if (isCapodannoOnlyCardSaleISO(ev.startISO) || isCapodannoOnlyCardName(`${ev.officialName} ${ev.id}`)) {
      continue;
    }
    if (!isFutureOrLiveEvent(ev, nowMs + 86_400_000)) continue;

    const minTicketOffer = (ev.offers || [])
      .filter(
        (o): o is typeof o & { price: number } =>
          o.availability === 'available' &&
          o.category !== 'table' &&
          typeof o.price === 'number' &&
          o.price > 0,
      )
      .sort((a, b) => a.price - b.price)[0];
    const priceEur: number = minTicketOffer ? minTicketOffer.price : 20;
    const endMs = computeEventEffectiveEndMs(ev);
    const ymd = romeYmdFromMs(Date.parse(ev.startISO));
    eligible.push({ ev, priceEur, endMs, ymd });
  }
  cachedEligibleBucketKey = bucketKey;
  cachedEligibleEvents = eligible;
  return eligible;
}

function resolveUpcomingOfficialTickets(params: {
  isNyeGuide: boolean;
  isExclusiveSingleVenue: boolean;
  primaryVenue?: Venue;
  relatedVenues: Venue[];
  locale: LocaleCode;
  nowMs: number;
}): GuideUpcomingTicketDto[] {
  const { isNyeGuide, isExclusiveSingleVenue, primaryVenue, relatedVenues, locale, nowMs } = params;
  if (isNyeGuide || isExclusiveSingleVenue) return [];

  const candidateVenues = (primaryVenue ? [primaryVenue, ...relatedVenues] : relatedVenues).filter(
    (v, idx, arr) =>
      !isTemporarilyHiddenVenueId(v.id) &&
      v.id !== 'v-repvblic' &&
      arr.findIndex((x) => x.id === v.id) === idx,
  );
  if (candidateVenues.length === 0) return [];

  const eligiblePool = getEligibleNonNyeOctoberEvents(nowMs);
  const results: GuideUpcomingTicketDto[] = [];
  for (const item of eligiblePool) {
    if (results.length >= 4) break;
    const { ev, priceEur, endMs, ymd } = item;
    const matched = candidateVenues.some((v) => matchesVenueStrict(ev.venue.id, ev.venue.name, v));
    if (!matched) continue;

    const copy = getOctoberEventCopy(ev, locale);
    results.push({
      id: ev.id,
      title: copy.title.replace(/\u2014/g, ' - ').replace(/!/g, '.'),
      venueName: ev.venue.name,
      dateLabel: ymd,
      priceEur,
      affiliateUrl: ev.affiliateUrl!,
      endMs,
    });
  }
  return results;
}

function buildVipVenueOptions(
  primaryVenue: Venue | undefined,
  relatedVenues: Venue[],
  locale: LocaleCode,
  isExclusiveSingleVenue: boolean,
): GuideVipVenueOptionDto[] {
  const pool = isExclusiveSingleVenue
    ? primaryVenue
      ? [primaryVenue]
      : []
    : (primaryVenue ? [primaryVenue, ...relatedVenues] : relatedVenues).filter(
        (v, idx, arr) => !isTemporarilyHiddenVenueId(v.id) && arr.findIndex((x) => x.id === v.id) === idx,
      );

  return pool.slice(0, 5).map((v) => {
    const slug = v.slugs.en;
    const isTopIcon = slug === 'just-me-milan' || slug === 'armani-prive-milan' || slug === 'philipps-milano';
    const isRooftop = slug === 'voya-rooftop-milan' || slug === 'radio-rooftop-milan' || slug === 'ceresio-7-milan';
    return {
      id: v.id,
      name: getLocalizedText(v.localizedContent.name, locale).replace(/\u2014/g, ' - '),
      district: (v.zone || 'MILANO').replace(/_/g, ' '),
      aperitivoEur: isRooftop ? 50 : 40,
      dancefloorEur: isTopIcon ? 320 : isRooftop ? 300 : 250,
      priveEur: isTopIcon ? 640 : 500,
      consoleEur: isTopIcon ? 1280 : 1000,
    };
  });
}

export function resolveGuideSalesContext(params: {
  guide: Guide;
  locale: LocaleCode;
  primaryVenue?: Venue;
  relatedVenues: Venue[];
  isExclusiveSingleVenue: boolean;
  isNyeVerticalGuide: boolean;
  guideUrl: string;
  title: string;
  nowMs?: number;
}): GuideSalesContext {
  const {
    guide,
    locale,
    primaryVenue,
    relatedVenues,
    isExclusiveSingleVenue,
    isNyeVerticalGuide,
    guideUrl,
    title,
    nowMs = Date.now(),
  } = params;

  const copy = getGuideSalesCroCopy35(locale);
  const spCopy = getSinglePassCopy(locale);
  const mandate = getMandateCopy35(locale);
  const capUi = getCapodannoUiCopy(locale);
  const isNyeGuide = detectIsNyeGuide(guide, isNyeVerticalGuide, isExclusiveSingleVenue);
  const { defaultNote, chips } = resolveDefaultDietaryPreset(guide.id, locale);

  let guidePath = '/';
  try {
    guidePath = new URL(guideUrl).pathname;
  } catch {
    guidePath = `${localePrefix(locale)}/guides/${guide.slugs[locale] || guide.slugs.en}`;
  }

  const matchedIds = resolveMatchedSinglePassVenueIds({
    guide,
    primaryVenue,
    relatedVenues,
    isExclusiveSingleVenue,
    isNyeGuide,
    nowMs,
  });

  const serializedVenues: GuideSerializedVenueDto[] = matchedIds
    .map((venueId) => {
      const spec = VENUE_BY_ID[venueId];
      if (!spec) return null;
      const rawSkus = getSkusForVenue(venueId, nowMs).filter(
        (s) => isCheckoutItemAllowed(s, 'venue').ok,
      );
      if (rawSkus.length === 0) return null;
      const venueFeeRate = getSkuFeeRate(rawSkus[0], 'venue');
      const lastCount = getCapodannoLastTables(spec.eventSlug);
      const lastTablesLabel =
        typeof lastCount === 'number' && lastCount > 0
          ? getLastTablesNyeLabel35(locale, lastCount)
          : null;

      const skus: GuideSerializedSkuDto[] = rawSkus.map((sku) => {
        const feeRate = getSkuFeeRate(sku, 'venue');
        const breakdown = computeSinglePassPrice(sku.basePriceCents, 1, feeRate);
        const locSku = localizeSinglePassSku(sku, locale, spCopy, spec.name);
        const isPrimary = isStandalonePrimarySku(sku);
        const acceptedBaseSkuIds = DEPENDENT_BASES_BY_SKU_ID[sku.id] ?? [];
        const skuNote = defaultNote || sku.dietaryPreset || '';
        const noteClause = skuNote ? ` [${skuNote}]` : '';
        const waMsg = copy.waPreFilledNyeTpl
          .replace('{guide}', title)
          .replace('{guests}', String(Math.max(1, sku.guestsPerUnit)))
          .replace('{venue}', spec.name)
          .replace('{formula}', locSku.title)
          .replace('{note}', noteClause);

        return {
          id: sku.id,
          venueId,
          venueName: spec.name,
          categoryLabel: spCopy.categoryLabels[sku.category] || capUi.tocPrices,
          title: locSku.title.replace(/\u2014/g, ' - ').replace(/!/g, '.'),
          shortDescription: trimToCleanSummary(locSku.description, 195),
          arrivalTime: sku.arrivalTime,
          guestsPerUnit: Math.max(1, sku.guestsPerUnit),
          maxQuantity: getSkuMaxQuantity(sku),
          isPrimaryStandalone: isPrimary,
          companionPrimarySkuId: acceptedBaseSkuIds[0] ?? null,
          acceptedBaseSkuIds,
          defaultDietaryNote: skuNote,
          unitBaseCents: breakdown.unitBaseCents,
          unitFeeCents: breakdown.unitFeeCents,
          unitTotalCents: breakdown.unitTotalCents,
          installment3xCents:
            breakdown.unitTotalCents <= MAX_BNPL_3X_TOTAL_CENTS
              ? Math.round(breakdown.unitTotalCents / 3)
              : null,
          feeRate,
          feeLabel: formatFeeLabel35(locale, feeRate),
          whatsAppHref: buildWhatsAppHrefFromText(waMsg),
        };
      });

      return {
        venueId,
        venueName: spec.name,
        ageBandLabel: localizeVenueAgeBand(spec, locale),
        district: spec.district,
        hours: spec.hours,
        checkoutFeeNote: formatCheckoutFeeNote35(locale, venueFeeRate),
        lastTablesLabel,
        skus,
      };
    })
    .filter((v): v is GuideSerializedVenueDto => Boolean(v && v.skus.length > 0));

  const upcomingOfficialTickets = resolveUpcomingOfficialTickets({
    isNyeGuide,
    isExclusiveSingleVenue,
    primaryVenue,
    relatedVenues,
    locale,
    nowMs,
  });

  const vipVenues = buildVipVenueOptions(primaryVenue, relatedVenues, locale, isExclusiveSingleVenue);

  const primarySkus = serializedVenues.flatMap((v) => v.skus.filter((s) => s.isPrimaryStandalone));
  const cheapestPrimarySku =
    primarySkus.length > 0
      ? primarySkus.toSorted((a, b) => a.unitTotalCents - b.unitTotalCents)[0]
      : null;

  const salesMode: GuideSalesMode =
    isNyeGuide && serializedVenues.length > 0
      ? 'direct-sku'
      : upcomingOfficialTickets.length > 0
        ? 'tickets-and-vip'
        : serializedVenues.length > 0
          ? 'direct-sku'
          : 'vip-concierge';

  const leadVenueName =
    serializedVenues[0]?.venueName ||
    vipVenues[0]?.name ||
    (primaryVenue ? getLocalizedText(primaryVenue.localizedContent.name, locale) : 'Nightlife Milan');

  const leadTotalCents =
    isNyeGuide && cheapestPrimarySku
      ? cheapestPrimarySku.unitTotalCents
      : !isNyeGuide && upcomingOfficialTickets.length > 0
        ? Math.round(upcomingOfficialTickets[0].priceEur * 100)
        : cheapestPrimarySku
          ? cheapestPrimarySku.unitTotalCents
          : vipVenues[0]
            ? vipVenues[0].dancefloorEur * 100
            : null;

  const leadInstallment3xCents =
    isNyeGuide && cheapestPrimarySku
      ? cheapestPrimarySku.installment3xCents
      : salesMode === 'direct-sku' && cheapestPrimarySku && upcomingOfficialTickets.length === 0
        ? cheapestPrimarySku.installment3xCents
        : null;

  const heroNoteClause = defaultNote ? ` [${defaultNote}]` : '';
  const heroWaText = isNyeGuide
    ? copy.waPreFilledNyeTpl
        .replace('{guide}', title)
        .replace('{guests}', '2')
        .replace('{venue}', leadVenueName)
        .replace('{formula}', cheapestPrimarySku?.title || 'Capodanno 31/12')
        .replace('{note}', heroNoteClause)
    : copy.waPreFilledRegularTpl
        .replace('{guide}', title)
        .replace('{venue}', leadVenueName)
        .replace('{formula}', copy.vipFormulaDancefloor)
        .replace('{guests}', '4');

  const firstLastTables = serializedVenues.find((v) => v.lastTablesLabel)?.lastTablesLabel;

  return {
    guideId: guide.id,
    guidePath,
    guideTitle: title,
    isNyeGuide,
    isExclusiveSingleVenue,
    salesMode,
    leadOfferLabel: leadVenueName,
    leadTotalCents,
    leadInstallment3xCents,
    scarcityBadge: firstLastTables || (isNyeGuide ? copy.heroAvailabilityNye : copy.heroAvailabilityRegular),
    heroPrimaryCtaLabel: isNyeGuide ? copy.heroPrimaryCtaNye : copy.heroPrimaryCtaRegular,
    heroSecondaryWaLabel: copy.heroSecondaryWaCta,
    heroPaymentMicro: isNyeGuide ? copy.heroPaymentMicroNye : copy.heroPaymentMicroRegular,
    heroWhatsAppUrl: buildWhatsAppHrefFromText(heroWaText),
    mandateVenuePriceLabel: mandate.venuePriceLabel,
    mandateTotalLabel: mandate.totalLabel,
    conciergeBadge: mandate.conciergeBadge,
    dietaryChipPresets: chips,
    venues: serializedVenues,
    upcomingOfficialTickets,
    vipVenues,
  };
}

const TABLE_VENUE_MATCHERS: ReadonlyArray<{ pattern: RegExp; venueId: SinglePassVenueId }> = [
  { pattern: /\bjust\s*me\s*garda|\bgarda\s*lake\b|\blonato\b/i, venueId: 'justme-garda' },
  { pattern: /\bortodoss|\borthodox|\b13(?:\/01|\s*(?:gennaio|january|enero|janvier|januar))\b/i, venueId: 'justme-orthodox' },
  { pattern: /\b25(?:\/12|\s*(?:dicembre|december|diciembre|décembre|dezember))\b|\bnatale\b.*\bvoya\b|\bchristmas\b.*\bvoya\b/i, venueId: 'voya-christmas' },
  { pattern: /\bjust\s*me\b|\btorre\s*branca\b|\bjust\s*cavalli\b/i, venueId: 'justme' },
  { pattern: /\bpineta\b|\bmoulin\s*rouge\b/i, venueId: 'pineta' },
  { pattern: /\bvoya\b/i, venueId: 'voya' },
  { pattern: /\brepvblic\b|\brepublic\b/i, venueId: 'repvblic' },
  { pattern: /\b55\s*milano\b|\bfifty\s*five\b/i, venueId: '55-milano' },
  { pattern: /\bcarlsberg\b/i, venueId: 'carlsberg-ol' },
  { pattern: /\bgate\s*milano\b|\bperreo\s*xl\b/i, venueId: 'gate' },
  { pattern: /\bbischeri\b/i, venueId: 'bischeri' },
  { pattern: /\bbobino\b/i, venueId: 'bobino' },
  { pattern: /\bmagazzini\s*generali\b/i, venueId: 'magazzini-generali' },
  { pattern: /\bmib\s*milano\b|\bpiazza\s*affari\b/i, venueId: 'mib-milano' },
  { pattern: /\bthe\s*club\b/i, venueId: 'the-club' },
  { pattern: /\btom\b|\bordinary\s*market\b/i, venueId: 'tom-milano' },
  { pattern: /\bsirmione\b|\baquaria\b/i, venueId: 'terme-sirmione' },
  { pattern: /\bautodromo\b/i, venueId: 'autodromo-monza' },
  { pattern: /\bphilipp/i, venueId: 'philipps-milano' },
  { pattern: /\bradio\s*rooftop\b/i, venueId: 'radio-rooftop' },
  { pattern: /\baprica\b/i, venueId: 'aprica-world-winter-week' },
  { pattern: /\blivigno\b|\bstalet\b|\bkosmo\b/i, venueId: 'livigno-kosmo-stalet' },
  { pattern: /\bcortina\b/i, venueId: 'super-g-cortina' },
  { pattern: /\bzangola\b/i, venueId: 'zangola-campiglio' },
  { pattern: /\bcampiglio\b/i, venueId: 'super-g-campiglio' },
  { pattern: /\bcervinia\b/i, venueId: 'super-g-cervinia' },
  { pattern: /\bcourmayeur\b|\bthe\s*box\b/i, venueId: 'the-box-courmayeur' },
  { pattern: /\bbormio\b|\borchidee\b/i, venueId: 'bormio-orchidee' },
  { pattern: /\bvalmalenco\b|\bcampanacci\b/i, venueId: 'chiesa-baita-campanacci' },
  { pattern: /\borsa\s*maggiore\b|\blecco\b/i, venueId: 'orsa-maggiore' },
  { pattern: /\brotonde\s*di\s*garlasco\b/i, venueId: 'le-rotonde' },
  { pattern: /\bmascara\b|\bmantova\b/i, venueId: 'mascara-mantova' },
  { pattern: /\bbobadilla\b|\bsetai\b/i, venueId: 'bobadilla' },
  { pattern: /\bcoco\s*beach\b|\bsesto\s*senso\b/i, venueId: 'coco-beach' },
  { pattern: /\bdolce\s*luna\b/i, venueId: 'dolce-luna-milano' },
  { pattern: /\bcascina\s*corten\b/i, venueId: 'cascina-corten' },
  { pattern: /\bblue\s*note\b|\bharlem\s*gospel\b/i, venueId: 'blue-note' },
  { pattern: /\bvita\s*priv/i, venueId: 'vita-prive-brescia' },
  { pattern: /\bnumber\s*one\b/i, venueId: 'number-one-brescia' },
  { pattern: /\bbolgia\b/i, venueId: 'bolgia-bergamo' },
];

function stripHtmlTags(raw: string): string {
  return raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeHtmlAttr(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function isNonTransactionalInfoTable(_theadHtml: string, tbodyHtml: string): boolean {
  const bodyText = stripHtmlTags(tbodyHtml);
  const hasPriceInRows = /(?:€|\bEUR\b)/i.test(bodyText);
  return !hasPriceInRows;
}

export function enhanceGuideSectionForSales(
  normalizedHtml: string,
  salesContext: GuideSalesContext,
  locale: LocaleCode,
): string {
  if (!normalizedHtml.includes('<table')) return normalizedHtml;
  const copy = getGuideSalesCroCopy35(locale);
  const activePageVenueIds = new Set<SinglePassVenueId>(salesContext.venues.map((v) => v.venueId));
  const leadSpId = salesContext.venues[0]?.venueId || null;

  const withTableClass = normalizedHtml.replace(
    /<table(?![^>]*\bclass=)/gi,
    '<table class="taste-data-table"',
  );

  return withTableClass.replace(/<table\b([^>]*)>([\s\S]*?)<\/table>/gi, (fullTable, tableAttrs, inner) => {
    if (/\b(?:colspan|rowspan)\s*=/i.test(inner)) return fullTable;
    const theadMatch = /<thead\b[^>]*>([\s\S]*?)<\/thead>/i.exec(inner);
    const tbodyMatch = /<tbody\b[^>]*>([\s\S]*?)<\/tbody>/i.exec(inner);
    if (!theadMatch || !tbodyMatch) return fullTable;

    const theadInner = theadMatch[1];
    const tbodyInner = tbodyMatch[1];
    const thCount = (theadInner.match(/<th\b/gi) || []).length;
    if (thCount < 2 || thCount > 7) return fullTable;

    const rowMatches = [...tbodyInner.matchAll(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi)];
    if (rowMatches.length === 0) return fullTable;

    const everyRowEndsWithLink = rowMatches.every((rm) => {
      const cells = [...rm[2].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)];
      if (cells.length !== thCount) return false;
      return /<a\b[^>]*href=/i.test(cells[cells.length - 1][1]);
    });

    if (!everyRowEndsWithLink && isNonTransactionalInfoTable(theadInner, tbodyInner)) {
      return fullTable;
    }

    if (everyRowEndsWithLink) {
      const upgradedBody = tbodyInner.replace(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi, (trFull, trAttrs, trContent) => {
        const cells = [...trContent.matchAll(/<td\b([^>]*)>([\s\S]*?)<\/td>/gi)];
        if (cells.length === 0) return trFull;
        const lastIdx = cells.length - 1;
        const lastCell = cells[lastIdx];
        let upgradedAnchor = lastCell[2];
        const rowText = cells.slice(0, 2).map((c) => stripHtmlTags(c[2])).join(' ');
        let matchedSpVenueId: SinglePassVenueId | null = null;
        if (salesContext.isExclusiveSingleVenue && leadSpId) {
          matchedSpVenueId = leadSpId;
        } else {
          for (const matcher of TABLE_VENUE_MATCHERS) {
            if (matcher.pattern.test(rowText) && activePageVenueIds.has(matcher.venueId)) {
              matchedSpVenueId = matcher.venueId;
              break;
            }
          }
        }
        if (matchedSpVenueId && /\/single-pass|capodanno-|#prenota-ora-guida/i.test(upgradedAnchor)) {
          upgradedAnchor = upgradedAnchor.replace(
            /<a\b([^>]*)>([\s\S]*?)<\/a>/i,
            `<a href="#prenota-ora-guida" data-select-sp-venue="${matchedSpVenueId}" class="taste-table-cta-primary">${escapeHtmlAttr(copy.tableBookOnlineCta)}</a>`,
          );
        } else {
          upgradedAnchor = upgradedAnchor.replace(
            /<a\b([^>]*?)class="([^"]*)"([^>]*)>/i,
            '<a$1class="taste-table-cta-primary"$3>',
          );
          if (!/taste-table-cta-primary/.test(upgradedAnchor)) {
            upgradedAnchor = upgradedAnchor.replace(/<a\b/i, '<a class="taste-table-cta-primary"');
          }
        }
        const rebuiltCells = cells
          .map((c, idx) => (idx === lastIdx ? `<td${c[1]}>${upgradedAnchor}</td>` : c[0]))
          .join('');
        return `<tr${trAttrs}>${rebuiltCells}</tr>`;
      });
      return `<table${tableAttrs}>${inner.replace(tbodyMatch[0], `<tbody>${upgradedBody}</tbody>`)}</table>`;
    }

    const consistentCols = rowMatches.every(
      (rm) => (rm[2].match(/<td\b/gi) || []).length === thCount,
    );
    if (!consistentCols) return fullTable;

    const newThead = theadMatch[0].replace(
      /<\/tr>\s*<\/thead>/i,
      `<th>${escapeHtmlAttr(copy.tableActionHeader)}</th></tr></thead>`,
    );

    const newTbodyInner = tbodyInner.replace(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi, (_trFull, trAttrs, trContent) => {
      const cells = [...trContent.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)];
      const firstCellText = cells[0] ? stripHtmlTags(cells[0][1]) : salesContext.leadOfferLabel;
      const rowText = cells.slice(0, 2).map((c) => stripHtmlTags(c[1])).join(' ');

      let matchedSpVenueId: SinglePassVenueId | null = null;
      if (salesContext.isExclusiveSingleVenue && leadSpId) {
        matchedSpVenueId = leadSpId;
      } else {
        for (const matcher of TABLE_VENUE_MATCHERS) {
          if (matcher.pattern.test(rowText) && activePageVenueIds.has(matcher.venueId)) {
            matchedSpVenueId = matcher.venueId;
            break;
          }
        }
      }

      let actionHtml: string;
      if (matchedSpVenueId) {
        actionHtml = `<a href="#prenota-ora-guida" data-select-sp-venue="${matchedSpVenueId}" class="taste-table-cta-primary">${escapeHtmlAttr(copy.tableBookOnlineCta)}</a>`;
      } else {
        const waMsg = salesContext.isNyeGuide
          ? copy.waPreFilledNyeTpl
              .replace('{guide}', salesContext.guideTitle)
              .replace('{guests}', '2')
              .replace('{venue}', firstCellText || salesContext.leadOfferLabel)
              .replace('{formula}', 'Capodanno 31/12')
              .replace('{note}', '')
          : copy.waPreFilledRegularTpl
              .replace('{guide}', salesContext.guideTitle)
              .replace('{venue}', firstCellText || salesContext.leadOfferLabel)
              .replace('{formula}', copy.vipFormulaDancefloor)
              .replace('{guests}', '4');
        const waHref = escapeHtmlAttr(buildWhatsAppHrefFromText(waMsg));
        actionHtml = `<a href="${waHref}" target="_blank" rel="noopener noreferrer" class="taste-table-cta-wa">${escapeHtmlAttr(copy.tableAskWaCta)}</a>`;
      }

      return `<tr${trAttrs}>${trContent}<td class="pt-2 md:pt-0 md:whitespace-nowrap">${actionHtml}</td></tr>`;
    });

    const rebuiltInner = inner
      .replace(theadMatch[0], newThead)
      .replace(tbodyMatch[0], `<tbody>${newTbodyInner}</tbody>`);
    return `<table${tableAttrs}>${rebuiltInner}</table>`;
  });
}
