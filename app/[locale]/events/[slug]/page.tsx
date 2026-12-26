import { llmsT } from '@/lib/llms/llmsI18n';
import { isSoldOutClub } from '@/lib/soldOutVenues';
import CapodannoHubView from '@/components/CapodannoHubView';
import BnplPaymentStrip from '@/components/BnplPaymentStrip';
import EventConciergeEndSection from '@/components/EventConciergeEndSection';
import EventImagesCarousel2s from '@/components/EventImagesCarousel2s';
import EventVenueMap from '@/components/EventVenueMap';
import VerifiedClientReviewsSection from '@/components/VerifiedClientReviewsSection';
import Terrazza21BookingNotice from '@/components/Terrazza21BookingNotice';
import { getEventVenueCopy } from '@/lib/i18n/eventVenueCopy';
import {
  getEventLayoutSectionsCopy35,
  interpolateLayoutTpl,
} from '@/lib/i18n/eventLayoutSections35';
import { isTerrazza21Weekly, TERRAZZA21_ASSET_KEYS, terrazza21PriceLabel } from '@/lib/terrazza21Nights';
import CapodannoDetailView from '@/components/CapodannoDetailView';
import ChristmasVoyaDetailView from '@/components/ChristmasVoyaDetailView';
import OrthodoxNyeJustMeDetailView from '@/components/OrthodoxNyeJustMeDetailView';
import {
  christmasVoyaHreflangAlternates,
  christmasVoyaPath,
  christmasVoyaSlug,
  getChristmasVoyaContent,
  resolveChristmasVoyaSlug,
} from '@/lib/christmas/voya35';
import {
  getOrthodoxNyeJustMeContent,
  ORTHODOX_NYE_JUSTME_POSTER_SRC,
  orthodoxNyeJustMeHreflangAlternates,
  orthodoxNyeJustMePath,
  orthodoxNyeJustMeSlug,
  resolveOrthodoxNyeJustMeSlug,
} from '@/lib/orthodox-nye/justme35';
import ThanksgivingJustMeDetailView from '@/components/ThanksgivingJustMeDetailView';
import {
  getThanksgivingJustMeContent,
  THANKSGIVING_JUSTME_POSTER_SRC,
  thanksgivingJustMeHreflangAlternates,
  thanksgivingJustMePath,
  thanksgivingJustMeSlug,
  resolveThanksgivingJustMeSlug,
} from '@/lib/thanksgiving/justme35';
import PartenopeaJustMeDetailView from '@/components/PartenopeaJustMeDetailView';
import {
  getPartenopeaJustMeContent,
  PARTENOPEA_JUSTME_POSTER_SRC,
  partenopeaJustMeHreflangAlternates,
  partenopeaJustMePath,
  partenopeaJustMeSlug,
  resolvePartenopeaJustMeSlug,
} from '@/lib/partenopea/justme35';
import BergamoBresciaEventDetailView from '@/components/BergamoBresciaEventDetailView';
import BergamoBresciaListinoSection from '@/components/BergamoBresciaListinoSection';
import { getBgBsListinoForNight } from '@/lib/bergamo-brescia/listini';
import {
  bergamoBresciaNightHreflangAlternates,
  bergamoBresciaNightPath,
  bergamoBresciaNightSlug,
  getBergamoBresciaNightLocalized,
  resolveBergamoBresciaNightId,
} from '@/lib/bergamo-brescia/activeNights35';
import AxelGroupDatedEventDetailView from '@/components/AxelGroupDatedEventDetailView';
import {
  axelGroupEventHreflangAlternates,
  axelGroupEventPath,
  axelGroupEventSlug,
  getAxelGroupEventLocalized,
  resolveAxelGroupEventId,
} from '@/lib/axel-group-events/events35';
import JustSingingJustMeDetailView from '@/components/JustSingingJustMeDetailView';
import {
  getJustSingingRainContent,
  JUST_SINGING_RAIN_POSTER_SRC,
  justSingingRainHreflangAlternates,
  justSingingRainPath,
  justSingingRainSlug,
  resolveJustSingingRainSlug,
} from '@/lib/just-singing-rain/justme35';
import { getCapodannoCategoryPageDef, getCapodannoEventBySlug, getCapodannoEventsForMode } from '@/lib/capodannoEvents';
import { getCapodannoMasterSeo35 } from '@/lib/capodanno/capodannoMasterSeo35';
import {
  buildCapodannoMetaDescription,
  cleanCapodannoSeoTitle,
  getCapodannoLocalizedCategorySeoTitle,
  getCapodannoLocalizedCategorySubtitle,
  getCapodannoLocalizedCategoryTitle,
  getCapodannoLocalizedEventSubtitle,
  getCapodannoLocalizedEventTitle,
} from '@/lib/capodanno/i18n';
import {
  capodannoCategoryHreflangAlternates,
  capodannoCategoryPath,
  capodannoCategorySlug,
  capodannoEventHreflangAlternates,
  capodannoEventPath,
  capodannoEventSlug,
  resolveCapodannoCategoryIdByLocalizedSlug,
  resolveCapodannoEventBaseSlugByLocalizedSlug,
} from '@/lib/capodanno/routes';
import HalloweenHub, { halloweenMetadata } from '@/components/HalloweenHub';
import { halloweenNavigation } from '@/lib/halloween/routes';
import OctoberEventPage from '@/components/OctoberEventPage';
import { getOctoberEventBySlug } from '@/lib/octoberEvents';
import { resolveOctoberLegacySlug } from '@/lib/october-events/legacySlugs';
import { octoberEventMetadata } from '@/lib/octoberEventSeo';
import EditorialPageSections from '@/components/EditorialPageSections';
import SeoAuthorityHub from '@/components/SeoAuthorityHub';
import PageContextualToc from '@/components/PageContextualToc';
import { getTocLabel35 } from '@/lib/i18n/contextualSilo35';
import { seoRobots } from '@/lib/seoMetadata';
import { isHiddenCapodannoEventLocalizedSlug } from '@/lib/capodanno/routes';
import { isTemporarilyHiddenEventSlug } from '@/lib/temporarilyHiddenVenues';
import { notFound, permanentRedirect } from 'next/navigation';
import { tr } from '@/lib/i18n/t';
import { getLocaleDef, hreflangAlternates, indexedLocaleCodes, localePrefix, canonicalPageUrl, type LocaleCode } from '@/lib/i18n/locales';
import { getLocalizedDir35 } from '@/lib/i18n/dirTokens35';
import { getLocalizedEventSlug35, localizeInternalHref } from '@/lib/i18n/localizedSlugs35';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from '@/components/LocalizedLink';
import AstonMadisonEventSection, { AstonMadisonQuickFacts } from '@/components/AstonMadisonEventSection';
import { getFooterCopy } from '@/lib/footerLocaleCopy';
import { INGRESSI_EVENTS } from '@/lib/ingressi';
import WomenForm from '@/components/ingressi/WomenForm';
import AstonLanding from '@/components/aston/AstonLanding';
import { ASTON_MADISON_EVENT_ID, ASTON_MADISON_WA_NUMBER, getAstonMadisonCopy } from '@/lib/astonMadison/content';
import { ASTON_MADISON_GALLERY_KEYS, astonMadisonGalleryAlt, astonMadisonSchemaPatch } from '@/lib/astonMadison/schema';
import { getEventBySlug, getVenueById, getPerformerById } from '@/lib/data';
import { getWeeklyEventBySlug } from '@/lib/eventsConfig';
import { getLocalizedText, generateEventSchema, generateBreadcrumbSchema } from '@/lib/seo';
import { nextWeekdayISO } from '@/lib/calendarEvents';
import { getAllCalendarEvents, isUpcomingRome } from '@/lib/calendarEvents';
import { getRichContent } from '@/lib/richContentStore';
import { Event, Venue } from '@/lib/types';
import BookingForm from '@/components/BookingForm';
import FAQAccordion from '@/components/FAQAccordion';
import PricingGrid from '@/components/PricingGrid';
import GoldEventContent from '@/components/GoldEventContent';
import EventImageGallery from '@/components/EventImageGallery';
import MoreVenueEvents, { MoreVenueEventItem } from '@/components/MoreVenueEvents';
import EventsCarousel from '@/components/EventsCarousel';
import EventMoneyPillarsStrip from '@/components/EventMoneyPillarsStrip';
import { VipQuoteCalculator, PrioritySixShowcase } from '@/components/NightlifeExpansionModules';
import { getEventTemporalCopy } from '@/lib/i18n/eventTemporalCopy';
import { getVenueUi35 } from '@/lib/venueDossiers35';
import { getEventVisualGallery } from '@/lib/eventVisualGallery';
import { getLocalizedEventContent, getLocalizedEventSeed } from '@/lib/localizedEventContent';
import { getEventBatchProfile, getEventBatchSlug, normalizeEventBatchSlug } from '@/lib/eventBatchProfiles';
import { getBatchEventTemplateValues } from '@/lib/eventBatchContent';
import { getEventLocalePack } from '@/lib/eventLocalePacks';
import { buildEventSeoDescription, buildEventSeoTitle, seoTitle, withWhatsApp } from '@/lib/seoMetadata';
import { getConciergeBookingUrl } from '@/lib/conciergeBooking';
import { CONTACT } from '@/config/contact';
import { getPublicImageDimensions } from '@/lib/imageDimensions';
import { toCardPoster4x5 } from '@/lib/cardPoster4x5';
import { getCapodannoCategoryCardPoster4x5 } from '@/lib/siteCardAssets4x5';
import { buildSeoEventImagePack } from '@/lib/seoEventImages';
import { weeklyVenuePhotos } from '@/lib/verifiedVenuePhotos';
import { compareEventDiscoveryItems, getEventDiscoveryItems } from '@/lib/eventDiscovery';
import {
  buildEventQuickAnswer,
  buildVenueDescription,
  eventText,
  formatEventGenre,
  getIntlLocale,
  getVenueHeadingParts,
} from '@/lib/eventPageLocale';

const FALLBACK_GALLERY = [
  '/images/milan-nightclub-luxury-vip-champagne.webp',
  '/images/milan-nightclub-dancefloor-vip.webp',
  '/images/bottle-service-milan-vip-nightclub.webp',
  '/images/milan-club-crowd-dancefloor-night.webp',
];

const GALLERY_DESCRIPTORS: Record<'en' | 'it' | 'pt', string[]> = {
  en: [
    'VIP tables and lounge area', 'dancefloor and DJ booth', 'bar and champagne service',
    'entrance and crowd atmosphere', 'main room interior', 'private booth seating',
  ],
  it: [
    'area tavoli VIP e lounge', 'pista da ballo e consolle DJ', 'bar e servizio champagne',
    'ingresso e atmosfera del pubblico', 'interno della sala principale', 'area privé con divani',
  ],
  pt: [
    'mesas VIP e lounge', 'pista de dança e cabine do DJ', 'bar e serviço de champanhe',
    'entrada e ambiente do público', 'interior da sala principal', 'área reservada com sofás',
  ],
};

// FASE F3 (piano fix-i18n-posters-redo-justme): fino a 6 foto reali della
// venue invece di 4 - più copertura visiva sulla pagina evento.
const GALLERY_MAX = 6;

/**
 * Galleria foto reali della venue (non più 4 foto stock identiche su ogni
 * pagina evento) - alt/title unico per immagine, SEO in chiave locale,
 * combina venue + descrittore posizionale + titolo evento specifico.
 */
function buildVenueGalleryImages(venue: Venue, eventTitle: string, locale: string): { src: string; alt: string }[] {
  const isIt = locale === 'it';
  const isPt = locale === 'pt';
  const sources = venue.gallery && venue.gallery.length > 0 ? venue.gallery : FALLBACK_GALLERY;
  const descriptors = GALLERY_DESCRIPTORS[isIt ? 'it' : isPt ? 'pt' : 'en'];
  const venueName = getLocalizedText(venue.localizedContent.name, locale);

  return sources.slice(0, GALLERY_MAX).map((src, i) => {
    const descriptor = descriptors[i % descriptors.length];
    const alt = isIt
      ? `${venueName} Milano - ${descriptor} durante ${eventTitle}`
      : isPt
        ? `${venueName} Milão - ${descriptor} durante ${eventTitle}`
      : `${venueName} Milan - ${descriptor} during ${eventTitle}`;
    return { src, alt };
  });
}

// ISR Configuration (1 hour)
// ISR (revalidate): la pagina è cacheata → il fetch pesante dei ~260 listing
// Eventbrite (risoluzione evento + contenuto gold) avviene solo alla rigenerazione,
// NON a ogni visita (force-dynamic rendeva ogni richiesta lentissima/timeout).
// revalidate breve + maxDuration alto per la prima generazione on-demand.
export const revalidate = 1800;
// Eventbrite pages are generated on demand and then retained through ISR.
// Excluding their slugs from the build path list avoids repeated organizer scans.
export const dynamicParams = true;
// Vercel Pro (2026-07-11): 300s. La prima generazione on-demand di un evento SENZA
// gold nel Blob fa il fallback getEventGoldHtml (fetch ~260 listing org): con 60s
// (Hobby) andava in timeout → gold assente; con 300s completa e poi resta in ISR.
export const maxDuration = 300;

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

// Generate Static Params for SEO Crawling
export async function generateStaticParams() {
  return [];
}

// Generate Dynamic SEO Metadata

function buildCapodannoCategoryMetadata(catId: string, locale: string): Metadata {
  const def = getCapodannoCategoryPageDef(catId);
  const modeEvents = getCapodannoEventsForMode(catId);
  const eventsCount = modeEvents.length;
  const heroImage = getCapodannoCategoryCardPoster4x5(catId);
  const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
  const canonical = `${baseUrl}${capodannoCategoryPath(catId, locale)}`;
  const isMasterHub = catId === 'capodanno-2027';
  const masterSeo = isMasterHub ? getCapodannoMasterSeo35(locale) : null;
  const title = masterSeo
    ? cleanCapodannoSeoTitle(masterSeo.metaTitle, 62)
    : cleanCapodannoSeoTitle(getCapodannoLocalizedCategorySeoTitle(def, locale, eventsCount), 62);
  const description = masterSeo
    ? masterSeo.metaDescription
    : buildCapodannoMetaDescription(getCapodannoLocalizedCategorySubtitle(def, locale, eventsCount), locale);
  return {
    title,
    description,
    robots: seoRobots(locale, true, true),
    alternates: {
      canonical,
      languages: capodannoCategoryHreflangAlternates(baseUrl, catId),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'website',
      siteName: 'Nightlife Milan',
      locale: getLocaleDef(locale)?.ogLocale || 'en_US',
      images: [
        {
          url: `${baseUrl}${heroImage}`,
          ...getPublicImageDimensions(heroImage, { width: 1080, height: 1350 }),
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${baseUrl}${heroImage}`],
    },
  };
}

function buildCapodannoEventMetadata(baseSlug: string, locale: string): Metadata {
  const event = getCapodannoEventBySlug(baseSlug);
  if (!event) return {};
  const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
  const canonical = `${baseUrl}${capodannoEventPath(event.slug, locale)}`;
  const rawTitle = getCapodannoLocalizedEventTitle(event, locale);
  const title = cleanCapodannoSeoTitle(rawTitle, 62);
  const rawSummary = getCapodannoLocalizedEventSubtitle(event, locale);
  const description = buildCapodannoMetaDescription(rawSummary, locale);
  return {
    title,
    description,
    robots: seoRobots(locale, true, true),
    alternates: {
      canonical,
      languages: capodannoEventHreflangAlternates(baseUrl, event.slug),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'website',
      siteName: 'Nightlife Milan',
      locale: getLocaleDef(locale)?.ogLocale || 'en_US',
      images: [{ url: `${baseUrl}${event.image}`, width: 1080, height: 1350, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${baseUrl}${event.image}`],
    },
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug: rawSlug } = await params;
  if (isHiddenCapodannoEventLocalizedSlug(rawSlug) || isTemporarilyHiddenEventSlug(rawSlug)) {
    notFound();
  }
  const slug = rawSlug === 'keinemusik-milano-25-settembre-2026' ? 'keinemusik-milan-25-september-2026' : rawSlug;
  if (slug === halloweenNavigation(locale).slug) return halloweenMetadata(locale as LocaleCode);
  if (resolveChristmasVoyaSlug(slug)) {
    const canonicalSlug = christmasVoyaSlug(locale);
    if (slug !== canonicalSlug) permanentRedirect(christmasVoyaPath(locale));
    const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
    const canonical = `${baseUrl}${christmasVoyaPath(locale)}`;
    const xmas = getChristmasVoyaContent(locale);
    return {
      title: xmas.metaTitle,
      description: xmas.metaDescription,
      robots: seoRobots(locale, true, true),
      alternates: {
        canonical,
        languages: christmasVoyaHreflangAlternates(baseUrl),
      },
      openGraph: {
        title: xmas.metaTitle,
        description: xmas.metaDescription,
        url: canonical,
        type: 'website',
        siteName: 'Nightlife Milan',
        locale: getLocaleDef(locale)?.ogLocale || 'en_US',
        images: [{ url: `${baseUrl}${xmas.posterSrc}`, width: 1080, height: 1350, alt: xmas.title }],
      },
      twitter: {
        card: 'summary_large_image',
        title: xmas.metaTitle,
        description: xmas.metaDescription,
        images: [`${baseUrl}${xmas.posterSrc}`],
      },
    };
  }
  if (resolveOrthodoxNyeJustMeSlug(slug)) {
    const canonicalSlug = orthodoxNyeJustMeSlug(locale);
    if (slug !== canonicalSlug) permanentRedirect(orthodoxNyeJustMePath(locale));
    const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
    const canonical = `${baseUrl}${orthodoxNyeJustMePath(locale)}`;
    const ortho = getOrthodoxNyeJustMeContent(locale);
    return {
      title: ortho.metaTitle,
      description: ortho.metaDescription,
      robots: seoRobots(locale, true, true),
      alternates: {
        canonical,
        languages: orthodoxNyeJustMeHreflangAlternates(baseUrl),
      },
      openGraph: {
        title: ortho.metaTitle,
        description: ortho.metaDescription,
        url: canonical,
        type: 'website',
        siteName: 'Nightlife Milan',
        locale: getLocaleDef(locale)?.ogLocale || 'en_US',
        images: [{ url: `${baseUrl}${ORTHODOX_NYE_JUSTME_POSTER_SRC}`, width: 1080, height: 1350, alt: ortho.h1 }],
      },
      twitter: {
        card: 'summary_large_image',
        title: ortho.metaTitle,
        description: ortho.metaDescription,
        images: [`${baseUrl}${ORTHODOX_NYE_JUSTME_POSTER_SRC}`],
      },
    };
  }
  if (resolveThanksgivingJustMeSlug(slug)) {
    const canonicalSlug = thanksgivingJustMeSlug(locale);
    if (slug !== canonicalSlug) permanentRedirect(thanksgivingJustMePath(locale));
    const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
    const canonical = `${baseUrl}${thanksgivingJustMePath(locale)}`;
    const tg = getThanksgivingJustMeContent(locale);
    return {
      title: tg.metaTitle,
      description: tg.metaDescription,
      robots: seoRobots(locale, true, true),
      alternates: {
        canonical,
        languages: thanksgivingJustMeHreflangAlternates(baseUrl),
      },
      openGraph: {
        title: tg.metaTitle,
        description: tg.metaDescription,
        url: canonical,
        type: 'website',
        siteName: 'Nightlife Milan',
        locale: getLocaleDef(locale)?.ogLocale || 'en_US',
        images: [{ url: `${baseUrl}${THANKSGIVING_JUSTME_POSTER_SRC}`, width: 1080, height: 1350, alt: tg.h1 }],
      },
      twitter: {
        card: 'summary_large_image',
        title: tg.metaTitle,
        description: tg.metaDescription,
        images: [`${baseUrl}${THANKSGIVING_JUSTME_POSTER_SRC}`],
      },
    };
  }
  if (resolveJustSingingRainSlug(slug)) {
    const canonicalSlug = justSingingRainSlug(locale);
    if (slug !== canonicalSlug) permanentRedirect(justSingingRainPath(locale));
    const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
    const canonical = `${baseUrl}${justSingingRainPath(locale)}`;
    const rain = getJustSingingRainContent(locale);
    return {
      title: rain.metaTitle,
      description: rain.metaDescription,
      robots: seoRobots(locale, true, true),
      alternates: {
        canonical,
        languages: justSingingRainHreflangAlternates(baseUrl),
      },
      openGraph: {
        title: rain.metaTitle,
        description: rain.metaDescription,
        url: canonical,
        type: 'website',
        siteName: 'Nightlife Milan',
        locale: getLocaleDef(locale)?.ogLocale || 'en_US',
        images: [{ url: `${baseUrl}${JUST_SINGING_RAIN_POSTER_SRC}`, width: 1080, height: 1350, alt: rain.h1 }],
      },
      twitter: {
        card: 'summary_large_image',
        title: rain.metaTitle,
        description: rain.metaDescription,
        images: [`${baseUrl}${JUST_SINGING_RAIN_POSTER_SRC}`],
      },
    };
  }
  if (resolvePartenopeaJustMeSlug(slug)) {
    const canonicalSlug = partenopeaJustMeSlug(locale);
    if (slug !== canonicalSlug) permanentRedirect(partenopeaJustMePath(locale));
    const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
    const canonical = `${baseUrl}${partenopeaJustMePath(locale)}`;
    const pt = getPartenopeaJustMeContent(locale);
    return {
      title: pt.metaTitle,
      description: pt.metaDescription,
      robots: seoRobots(locale, true, true),
      alternates: {
        canonical,
        languages: partenopeaJustMeHreflangAlternates(baseUrl),
      },
      openGraph: {
        title: pt.metaTitle,
        description: pt.metaDescription,
        url: canonical,
        type: 'website',
        siteName: 'Nightlife Milan',
        locale: getLocaleDef(locale)?.ogLocale || 'en_US',
        images: [{ url: `${baseUrl}${PARTENOPEA_JUSTME_POSTER_SRC}`, width: 1080, height: 1350, alt: pt.h1 }],
      },
      twitter: {
        card: 'summary_large_image',
        title: pt.metaTitle,
        description: pt.metaDescription,
        images: [`${baseUrl}${PARTENOPEA_JUSTME_POSTER_SRC}`],
      },
    };
  }
  const axelEvIdMeta = resolveAxelGroupEventId(slug);
  if (axelEvIdMeta) {
    const canonicalSlug = axelGroupEventSlug(axelEvIdMeta, locale);
    if (slug !== canonicalSlug) permanentRedirect(axelGroupEventPath(axelEvIdMeta, locale));
    const detail = getAxelGroupEventLocalized(axelEvIdMeta, locale);
    if (!detail) return notFound();
    const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
    const canonical = `${baseUrl}${detail.canonicalPath}`;
    return {
      title: detail.metaTitle,
      description: detail.metaDescription,
      robots: seoRobots(locale, true, true),
      alternates: {
        canonical,
        languages: axelGroupEventHreflangAlternates(axelEvIdMeta, baseUrl),
      },
      openGraph: {
        title: detail.metaTitle,
        description: detail.metaDescription,
        url: canonical,
        type: 'website',
        siteName: 'Nightlife Milan',
        locale: getLocaleDef(locale)?.ogLocale || 'en_US',
        images: [{ url: `${baseUrl}${detail.seed.posterSrc}`, width: 1080, height: 1350, alt: detail.h1 }],
      },
      twitter: {
        card: 'summary_large_image',
        title: detail.metaTitle,
        description: detail.metaDescription,
        images: [`${baseUrl}${detail.seed.posterSrc}`],
      },
    };
  }
  const bgBsNightIdMeta = resolveBergamoBresciaNightId(slug);
  if (bgBsNightIdMeta) {
    const canonicalSlug = bergamoBresciaNightSlug(bgBsNightIdMeta, locale);
    if (slug !== canonicalSlug) permanentRedirect(bergamoBresciaNightPath(bgBsNightIdMeta, locale));
    const detail = getBergamoBresciaNightLocalized(bgBsNightIdMeta, locale);
    if (!detail) notFound();
    const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
    const canonical = `${baseUrl}${detail.canonicalPath}`;
    return {
      title: detail.metaTitle,
      description: detail.metaDescription,
      robots: seoRobots(locale, true, true),
      alternates: {
        canonical,
        languages: bergamoBresciaNightHreflangAlternates(bgBsNightIdMeta),
      },
      openGraph: {
        title: detail.metaTitle,
        description: detail.metaDescription,
        url: canonical,
        type: 'website',
        siteName: 'Nightlife Milan',
        locale: getLocaleDef(locale)?.ogLocale || 'en_US',
        images: [{ url: `${baseUrl}${detail.seed.posterSrc}`, width: 1080, height: 1350, alt: detail.h1 }],
      },
      twitter: {
        card: 'summary_large_image',
        title: detail.metaTitle,
        description: detail.metaDescription,
        images: [`${baseUrl}${detail.seed.posterSrc}`],
      },
    };
  }
  const capCatId = resolveCapodannoCategoryIdByLocalizedSlug(slug, locale);
  if (capCatId) {
    if (slug !== capodannoCategorySlug(capCatId, locale)) permanentRedirect(capodannoCategoryPath(capCatId, locale));
    return buildCapodannoCategoryMetadata(capCatId, locale);
  }
  const capEvSlug = resolveCapodannoEventBaseSlugByLocalizedSlug(slug, locale);
  if (capEvSlug) {
    if (slug !== capodannoEventSlug(capEvSlug, locale)) permanentRedirect(capodannoEventPath(capEvSlug, locale));
    return buildCapodannoEventMetadata(capEvSlug, locale);
  }
  const octoberLegacy = resolveOctoberLegacySlug(slug, locale as LocaleCode);
  if (octoberLegacy && octoberLegacy !== slug) permanentRedirect(`${localePrefix(locale)}/${getLocalizedDir35('events', locale)}/${octoberLegacy}`);
  const octoberEvent = getOctoberEventBySlug(slug, locale as LocaleCode);
  if (octoberEvent) return octoberEventMetadata(octoberEvent, locale as LocaleCode);
  const requestedProfile = getEventBatchProfile(slug);
  if (requestedProfile?.siteLocales && !requestedProfile.siteLocales.some((siteLocale) => siteLocale === locale)) {
    const targetLocale = requestedProfile.siteLocales[0];
    permanentRedirect(`${localePrefix(targetLocale)}/${getLocalizedDir35('events', targetLocale)}/${getEventBatchSlug(requestedProfile, targetLocale)}`);
  }
  if (requestedProfile?.siteLocales?.includes(locale as LocaleCode)) {
    const canonicalSlug = getEventBatchSlug(requestedProfile, locale as LocaleCode);
    if (normalizeEventBatchSlug(slug) !== canonicalSlug) permanentRedirect(`${localePrefix(locale)}/${getLocalizedDir35('events', locale)}/${canonicalSlug}`);
  }
  
  const weeklyEvent = getWeeklyEventBySlug(slug);
  if (weeklyEvent) {
    const nextDateISO = nextWeekdayISO(weeklyEvent.dayOfWeek, 23, 0);
    const title = buildEventSeoTitle({
      locale,
      eventName: weeklyEvent.name,
      venueName: weeklyEvent.clubName,
      dateISO: nextDateISO,
    });
    const description = buildEventSeoDescription({
      locale,
      venueName: weeklyEvent.clubName,
      dateISO: nextDateISO,
      summary: locale === 'it' ? weeklyEvent.description.it : weeklyEvent.description.en,
    });
    const weeklyCanonicalSlug = `${weeklyEvent.clubSlug}-${weeklyEvent.day}-${weeklyEvent.eventSlug}`;
    const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
    const canonical = canonicalPageUrl(baseUrl, locale, `/events/${weeklyCanonicalSlug}`);

    return {
      title,
      description,
      alternates: {
        canonical,
        languages: hreflangAlternates(baseUrl, `/events/${weeklyCanonicalSlug}`),
      },
      robots: getLocaleDef(locale)?.indexed === false ? { index: false, follow: true } : { index: true, follow: true },
      openGraph: {
        title,
        description,
        url: canonical,
        images: [
          {
            url: weeklyEvent.image.startsWith('http') ? weeklyEvent.image : `${baseUrl}${weeklyEvent.image}`,
            ...getPublicImageDimensions(weeklyEvent.image, { width: 1080, height: 1350 }),
            alt: title,
          },
        ],
        type: 'website',
        siteName: 'Nightlife Milan',
        locale: locale === 'it' ? 'it_IT' : 'en_US',
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [weeklyEvent.image.startsWith('http') ? weeklyEvent.image : `${baseUrl}${weeklyEvent.image}`],
        site: '@nightlifemilan',
      },
    };
  }

  let event = getEventBySlug(slug, locale);
  if (!event) event = getLocalizedEventSeed(slug, locale) || undefined;
  if (!event) return notFound();
  if (event.id === 'e-nye-2027-justme') {
    permanentRedirect(capodannoEventPath('capodanno-justme-milano-torre-branca', locale));
  }
  if (event.id === 'e-nye-2027-aria') {
    permanentRedirect(capodannoEventPath('capodanno-aria-club-milano', locale));
  }
  if (event.id === 'e-nye-2027-voya') {
    permanentRedirect(capodannoEventPath('capodanno-voya-rooftop-milano', locale));
  }

  const venue = getVenueById(event.venueId);
  if (!venue) return notFound();

  const localizedContent = getLocalizedEventContent(event.localizedContent.slug.en, locale);
  const localizedTitle = localizedContent?.title || getLocalizedText(event.localizedContent.title, locale);
  const venueName = getLocalizedText(venue.localizedContent.name, locale);
  const title = event.id === ASTON_MADISON_EVENT_ID
    ? seoTitle('Aston × Circle · Madison Milano · 26.12 | Urban & Reggaeton')
    : localizedContent?.metaTitle
    ? seoTitle(localizedContent.metaTitle)
    : buildEventSeoTitle({ locale, eventName: localizedTitle, venueName, dateISO: event.dateISO });
  const description = localizedContent?.metaDescription
    ? withWhatsApp(localizedContent.metaDescription, locale)
    : buildEventSeoDescription({
        locale,
        venueName,
        dateISO: event.dateISO,
        summary: event.id === ASTON_MADISON_EVENT_ID
          ? getAstonMadisonCopy(locale).event.seoSummary
          : localizedContent?.seoSummary || getLocalizedText(event.localizedContent.shortDescription, locale),
      });

  const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
  
  // Generate Canonical and Hreflang URLs
  const enSlug = event.localizedContent.slug.en;
  const itSlug = event.localizedContent.slug.it || enSlug;
  const eventProfile = getEventBatchProfile(enSlug);
  const visualGallery = getEventVisualGallery(enSlug, locale);
  const socialImage = visualGallery?.hero || visualGallery?.images[0];
  const image = socialImage?.src || event.image || venue.image || '';
  const absoluteImage = image.startsWith('http') ? image : `${baseUrl}${image}`;
  
  const currentSlug = eventProfile && eventProfile.siteLocales?.includes(locale as LocaleCode)
    ? getEventBatchSlug(eventProfile, locale as LocaleCode)
    : getLocalizedEventSlug35(enSlug, (locale as LocaleCode) || 'en');
  const path = `${localePrefix(locale)}/${getLocalizedDir35('events', locale)}/${currentSlug}`;
  const canonical = `${baseUrl}${path}`;
  const indexedSiteLocales = eventProfile?.indexedLocales
    || eventProfile?.siteLocales?.filter((siteLocale) => indexedLocaleCodes.includes(siteLocale));
  const languages = eventProfile?.siteLocales?.length
    ? Object.fromEntries([
        ...(indexedSiteLocales || []).map((siteLocale) => [
          getLocaleDef(siteLocale)?.hreflang || siteLocale,
          `${baseUrl}${localePrefix(siteLocale)}/${getLocalizedDir35('events', siteLocale)}/${getEventBatchSlug(eventProfile, siteLocale)}`,
        ] as const),
        [
          'x-default',
          `${baseUrl}${localePrefix(eventProfile.siteLocales[0])}/${getLocalizedDir35('events', eventProfile.siteLocales[0])}/${getEventBatchSlug(eventProfile, eventProfile.siteLocales[0])}`,
        ] as const,
      ])
    : hreflangAlternates(baseUrl, `/events/${enSlug}`);
  const socialImageDimensions = socialImage?.src.includes('just-me-world-cup-final-cover-2x1-')
    || socialImage?.src.includes('gue-just-me-2026-07-25-cover-2x1-')
    ? { width: 2000, height: 1000 }
    : socialImage?.src.includes('just-me-finale-coppa-mondo-cover-2x1-it-v4.jpg')
      ? { width: 2752, height: 1376 }
      : socialImage?.aspect === 'landscape'
    ? { width: 2160, height: 1080 }
    : socialImage?.aspect === 'five-four'
      ? { width: 1600, height: 1280 }
      : socialImage?.aspect === 'portrait'
        ? { width: 900, height: 1600 }
        : { width: 1600, height: 1600 };

  const ogDims = getPublicImageDimensions(
    image,
    visualGallery ? socialImageDimensions : { width: 1080, height: 1350 },
  );

  return {
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    robots: eventProfile?.indexedLocales?.includes(locale as LocaleCode) || getLocaleDef(locale)?.indexed !== false
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      images: [{
        url: absoluteImage,
        width: ogDims.width,
        height: ogDims.height,
        alt: socialImage?.alt || title,
      }],
      type: 'website',
      siteName: 'Nightlife Milan',
      locale: getLocaleDef(locale)?.ogLocale || 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [absoluteImage],
      site: '@nightlifemilan',
    },
  };
}

export default async function EventPage({ params }: Props) {
  const { locale, slug } = await params;
  if (isHiddenCapodannoEventLocalizedSlug(slug) || isTemporarilyHiddenEventSlug(slug)) {
    notFound();
  }
  if (slug === 'keinemusik-milano-25-settembre-2026') {
    permanentRedirect(`${localePrefix(locale)}/${getLocalizedDir35('events', locale)}/keinemusik-milan-25-september-2026`);
  }
  if (slug === halloweenNavigation(locale).slug) return <HalloweenHub locale={locale as LocaleCode} />;
  if (resolveChristmasVoyaSlug(slug)) {
    const canonicalSlug = christmasVoyaSlug(locale);
    if (slug !== canonicalSlug) permanentRedirect(christmasVoyaPath(locale));
    return <ChristmasVoyaDetailView locale={locale} />;
  }
  if (resolveOrthodoxNyeJustMeSlug(slug)) {
    const canonicalSlug = orthodoxNyeJustMeSlug(locale);
    if (slug !== canonicalSlug) permanentRedirect(orthodoxNyeJustMePath(locale));
    return <OrthodoxNyeJustMeDetailView locale={locale} />;
  }
  if (resolveThanksgivingJustMeSlug(slug)) {
    const canonicalSlug = thanksgivingJustMeSlug(locale);
    if (slug !== canonicalSlug) permanentRedirect(thanksgivingJustMePath(locale));
    return <ThanksgivingJustMeDetailView locale={locale} />;
  }
  if (resolveJustSingingRainSlug(slug)) {
    const canonicalSlug = justSingingRainSlug(locale);
    if (slug !== canonicalSlug) permanentRedirect(justSingingRainPath(locale));
    return <JustSingingJustMeDetailView locale={locale} />;
  }
  if (resolvePartenopeaJustMeSlug(slug)) {
    const canonicalSlug = partenopeaJustMeSlug(locale);
    if (slug !== canonicalSlug) permanentRedirect(partenopeaJustMePath(locale));
    return <PartenopeaJustMeDetailView locale={locale} />;
  }
  const axelEvId = resolveAxelGroupEventId(slug);
  if (axelEvId) {
    const canonicalSlug = axelGroupEventSlug(axelEvId, locale);
    if (slug !== canonicalSlug) permanentRedirect(axelGroupEventPath(axelEvId, locale));
    return <AxelGroupDatedEventDetailView idOrSlug={axelEvId} locale={locale} />;
  }
  const bgBsNightId = resolveBergamoBresciaNightId(slug);
  if (bgBsNightId) {
    const canonicalSlug = bergamoBresciaNightSlug(bgBsNightId, locale);
    if (slug !== canonicalSlug) permanentRedirect(bergamoBresciaNightPath(bgBsNightId, locale));
    return <BergamoBresciaEventDetailView idOrSlug={bgBsNightId} locale={locale} />;
  }
  const capCatId = resolveCapodannoCategoryIdByLocalizedSlug(slug, locale);
  if (capCatId) {
    if (slug !== capodannoCategorySlug(capCatId, locale)) permanentRedirect(capodannoCategoryPath(capCatId, locale));
    return <CapodannoHubView locale={locale} mode={capCatId} canonicalPath={capodannoCategoryPath(capCatId, locale)} />;
  }
  const capEvSlug = resolveCapodannoEventBaseSlugByLocalizedSlug(slug, locale);
  if (capEvSlug) {
    if (slug !== capodannoEventSlug(capEvSlug, locale)) permanentRedirect(capodannoEventPath(capEvSlug, locale));
    const capEv = getCapodannoEventBySlug(capEvSlug);
    if (!capEv) notFound();
    return <CapodannoDetailView locale={locale} event={capEv} />;
  }
  const octoberLegacy = resolveOctoberLegacySlug(slug, locale as LocaleCode);
  if (octoberLegacy && octoberLegacy !== slug) permanentRedirect(`${localePrefix(locale)}/${getLocalizedDir35('events', locale)}/${octoberLegacy}`);
  const octoberEvent = getOctoberEventBySlug(slug, locale as LocaleCode);
  if (octoberEvent) return <OctoberEventPage event={octoberEvent} locale={locale as LocaleCode} initialNow={new Date().toISOString()}>
    <EditorialPageSections locale={locale as LocaleCode} path={`${localePrefix(locale)}/${getLocalizedDir35('events', locale)}/${slug}`} />
  </OctoberEventPage>;
  const requestedProfile = getEventBatchProfile(slug);
  if (requestedProfile?.siteLocales && !requestedProfile.siteLocales.some((siteLocale) => siteLocale === locale)) {
    const targetLocale = requestedProfile.siteLocales[0];
    permanentRedirect(`${localePrefix(targetLocale)}/${getLocalizedDir35('events', targetLocale)}/${getEventBatchSlug(requestedProfile, targetLocale)}`);
  }
  if (requestedProfile?.siteLocales?.includes(locale as LocaleCode)) {
    const canonicalSlug = getEventBatchSlug(requestedProfile, locale as LocaleCode);
    if (normalizeEventBatchSlug(slug) !== canonicalSlug) permanentRedirect(`${localePrefix(locale)}/${getLocalizedDir35('events', locale)}/${canonicalSlug}`);
  }
  
  const weeklyEvent = getWeeklyEventBySlug(slug);
  if (weeklyEvent) {
    const lowerSlug = slug.toLowerCase();
    if (
      (weeklyEvent.id === '55milano-sunday' && lowerSlug.includes('latin-night')) ||
      (weeklyEvent.id === 'voya-sunday' && lowerSlug.includes('skyline-brunch'))
    ) {
      const targetBase =
        weeklyEvent.id === '55milano-sunday'
          ? '/events/55milano-sunday-royal-apericena'
          : '/events/voya-sunday-skyline-sunset';
      permanentRedirect(localizeInternalHref(targetBase, locale as LocaleCode));
    }
    const isIt = locale === 'it';
    const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
    const weeklyVenue = getVenueById(`v-${weeklyEvent.clubSlug}`);
    const weeklyCityLabel = weeklyVenue?.address?.addressLocality || (isIt ? 'Milano' : 'Milan');
    const title = weeklyEvent.clubName.toLowerCase().includes(weeklyCityLabel.toLowerCase())
      ? `${weeklyEvent.name} @ ${weeklyEvent.clubName} - ${weeklyEvent.day.charAt(0).toUpperCase() + weeklyEvent.day.slice(1)} 2026`
      : `${weeklyEvent.name} @ ${weeklyEvent.clubName} ${weeklyCityLabel} - ${weeklyEvent.day.charAt(0).toUpperCase() + weeklyEvent.day.slice(1)} 2026`;
    const description = isIt ? weeklyEvent.description.it : weeklyEvent.description.en;
    const dressCode = isIt ? weeklyEvent.dressCode.it : weeklyEvent.dressCode.en;

    const absoluteImage = weeklyEvent.image.startsWith('http')
      ? weeklyEvent.image
      : `${baseUrl}${weeklyEvent.image}`;

    // Prossima occorrenza reale del giorno ricorrente (fuso Europe/Rome, 23:00
    // orario indicativo salvo dato più specifico), mai una data placeholder
    // hardcoded che poteva finire nel passato.
    const startDateISO = nextWeekdayISO(weeklyEvent.dayOfWeek, 23, 0);
    const endDateISO = new Date(new Date(startDateISO).getTime() + 4 * 60 * 60 * 1000).toISOString();

    const weeklyUrl = canonicalPageUrl(baseUrl, locale, `/events/${weeklyEvent.clubSlug}-${weeklyEvent.day}-${weeklyEvent.eventSlug}`);
    const weeklyWaHref = getConciergeBookingUrl(locale, `${weeklyEvent.name} · ${weeklyEvent.clubName}`, weeklyUrl);
    const isWeeklySoldOut = isSoldOutClub(weeklyEvent.clubSlug);
    const isTerrazza21 = isTerrazza21Weekly(weeklyEvent);
    const venuePhotos = isTerrazza21 ? { customAssetKeys: TERRAZZA21_ASSET_KEYS } : weeklyVenuePhotos(weeklyEvent);
    const priceText = (raw: string) =>
      isTerrazza21 ? terrazza21PriceLabel(raw, locale, getVenueUi35(locale).fromPrice) : raw;
    const weeklySeoImages = buildSeoEventImagePack({
      locale,
      eventSlug: `${weeklyEvent.clubSlug}-${weeklyEvent.day}-${weeklyEvent.eventSlug}`,
      venueName: weeklyEvent.clubName,
      h1: title,
      h2List: [
        tr(locale, 'Pricing & VIP Tables', 'Prezzi & Tavoli VIP'),
        tr(locale, 'The Experience', "L'Esperienza"),
      ],
      h3List: [
        tr(locale, 'Club Entry', 'Ingresso Club'),
        tr(locale, 'VIP Tables', 'Tavoli VIP'),
      ],
      music: weeklyEvent.genres.join(' · '),
      dressCode,
      posterSrc: weeklyEvent.image,
      ...venuePhotos,
    });

    // Generate JSON-LD
    const parsePriceEUR = (s?: string): number | null => {
      if (!s) return null;
      if (/free/i.test(s)) return 0;
      const m = s.match(/\d+/);
      return m ? parseInt(m[0], 10) : null;
    };
    const weeklyPrice =
      parsePriceEUR(weeklyEvent.pricing.club) ?? parsePriceEUR(weeklyEvent.pricing.aperitif);
    const jsonLd: any =
      weeklyPrice !== null
        ? {
            '@context': 'https://schema.org',
            '@type': 'Event',
            name: title,
            description: description,
            url: weeklyUrl,
            startDate: startDateISO,
            endDate: endDateISO,
            eventStatus: 'https://schema.org/EventScheduled',
            eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
            image: weeklySeoImages.schemaImages,
            location: {
              '@type': 'Place',
              name: weeklyEvent.clubName,
              address: {
                '@type': 'PostalAddress',
                ...(weeklyVenue?.address?.streetAddress ? { streetAddress: weeklyVenue.address.streetAddress } : {}),
                addressLocality: weeklyVenue?.address?.addressLocality || 'Milan',
                ...(weeklyVenue?.address?.addressRegion ? { addressRegion: weeklyVenue.address.addressRegion } : {}),
                ...(weeklyVenue?.address?.postalCode ? { postalCode: weeklyVenue.address.postalCode } : {}),
                addressCountry: 'IT',
              },
            },
            ...(isTerrazza21 ? {} : { offers: {
              '@type': 'Offer',
              url: isWeeklySoldOut ? weeklyWaHref : weeklyEvent.xceedLink || weeklyWaHref,
              price: weeklyPrice,
              priceCurrency: 'EUR',
              availability: isWeeklySoldOut ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock',
              validFrom: '2026-09-01T00:00:00+02:00',
            } }),
            performer: {
              '@type': 'PerformingGroup',
              name: `${weeklyEvent.clubName} Resident DJs`,
            },
            organizer: {
              '@type': 'Organization',
              name: 'Nightlife Milan',
              url: baseUrl,
            },
          }
        : {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: title,
            description: description,
            url: weeklyUrl,
            image: weeklySeoImages.schemaImages,
            provider: {
              '@type': 'Organization',
              name: 'Nightlife Milan',
              url: baseUrl,
            },
            areaServed: {
              '@type': 'City',
              name: weeklyVenue?.address?.addressLocality || 'Milan',
            },
          };

    const weeklyLayoutCopy = getEventLayoutSectionsCopy35(locale);
    const ws17 = weeklyLayoutCopy.s17;
    const weeklyMapCopy = getEventVenueCopy(locale as LocaleCode);
    const weeklyFullAddress = weeklyVenue?.address?.streetAddress
      ? `${weeklyVenue.address.streetAddress}, ${weeklyCityLabel}`
      : `${weeklyEvent.clubName}, ${weeklyCityLabel}`;
    const weeklyFaqsCombined = [
      ...weeklyEvent.faqs.map((faq) => ({
        q: isIt ? faq.q.it : faq.q.en,
        a: isIt ? faq.a.it : faq.a.en,
      })),
      {
        q: interpolateLayoutTpl(ws17.regFaq3QTpl, { venue: weeklyEvent.clubName }),
        a: interpolateLayoutTpl(ws17.regFaq3ATpl, { venue: weeklyEvent.clubName }),
      },
      {
        q: interpolateLayoutTpl(ws17.regFaq4QTpl, { venue: weeklyEvent.clubName }),
        a: interpolateLayoutTpl(ws17.regFaq4ATpl, { venue: weeklyEvent.clubName }),
      },
    ];

    return (
      <main data-layout-alt="alternativa-02-capitoli-colore-netto" className="min-h-screen bg-[#050505] pb-20 text-[#F6F1E7]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* CAPITOLO 01 · NOTTE #050505: Locandina 4:5, Sintesi Rapida S17 & Indice Compatto */}
        <section className="border-b border-[#F6F1E7]/14 bg-[#050505] pb-8 pt-3 sm:pt-4">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-[#C2B9AA] sm:mb-4">
              <Link href={localePrefix(locale) || '/'} className="hover:text-[#F6F1E7]">
                Nightlife Milan
              </Link>
              <span>/</span>
              <Link href={`${localePrefix(locale)}/${getLocalizedDir35('events', locale)}`} className="hover:text-[#F6F1E7]">
                {getTocLabel35(locale, 'related')}
              </Link>
              <span>/</span>
              <span className="font-medium text-[#F6F1E7]">{weeklyEvent.clubName}</span>
            </nav>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#F6F1E7]/18 bg-[#050505] lg:col-span-5">
                <Image
                  src={weeklyEvent.image}
                  alt={title}
                  fill
                  quality={95}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1080px) 100vw, 1080px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="min-w-0 lg:col-span-7">
                <div className="mb-3 flex flex-wrap gap-2">
                  <span className="bg-[#F6F1E7] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#050505]">
                    {weeklyEvent.clubName}
                  </span>
                  <span className="border border-[#F6F1E7]/30 bg-[#050505] px-3 py-1 text-xs font-semibold text-[#F6F1E7]">
                    {weeklyCityLabel}
                  </span>
                  <span className="bg-[#25D366] px-3 py-1 font-mono text-xs font-extrabold uppercase text-[#050505]">
                    {weeklyEvent.day}
                  </span>
                </div>

                <h1 className="font-display text-3xl font-bold uppercase leading-[1.03] text-[#F6F1E7] sm:text-5xl">
                  {title}
                </h1>
                <p className="mt-2.5 max-w-[60ch] font-sans text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
                  {weeklyEvent.target}
                </p>

                <section data-s17-summary-grid className="mt-6 border-t border-[#F6F1E7]/16">
                  <dl className="grid grid-cols-1 divide-y divide-[#F6F1E7]/14 md:grid-cols-2 md:gap-x-8">
                    <div className="py-3">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#EAE3D5]">
                        {ws17.pricesLabel}
                      </dt>
                      <dd className="mt-0.5 font-display text-xl font-extrabold text-[#F6F1E7]">
                        {isWeeklySoldOut ? (
                          <span data-weekly-sold-out>{llmsT(locale, 'sold_out')}</span>
                        ) : (
                          priceText(weeklyEvent.pricing.club)
                        )}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {ws17.hoursLabel}
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm font-bold capitalize tabular-nums text-[#F6F1E7]">
                        {weeklyEvent.day} · 20:30 – 05:00
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {ws17.targetLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F6F1E7]">
                        {weeklySeoImages.targetLabel}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {ws17.dressCodeLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F6F1E7]">
                        {dressCode}
                      </dd>
                    </div>
                    <div className="py-3 md:col-span-2">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {ws17.musicFormatLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F6F1E7]">
                        {weeklyEvent.genres.join(' · ')}
                      </dd>
                    </div>
                    <div className="py-3 md:col-span-2">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {ws17.addressLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F6F1E7]">
                        {weeklyFullAddress}
                      </dd>
                    </div>
                  </dl>
                </section>

                <nav aria-label={ws17.tocTitle} className="mt-4 border-t border-[#F6F1E7]/14 pt-4">
                  <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#C2B9AA]">
                    {ws17.tocTitle}
                  </p>
                  <ul className="flex gap-2 overflow-x-auto pb-1.5 text-xs font-bold md:flex-wrap md:overflow-visible md:pb-0">
                    <li className="shrink-0">
                      <a href="#galleria-seo" className="inline-flex min-h-[38px] items-center bg-[#EAE3D5] px-3.5 py-1.5 text-[#050505]">
                        {getCapodannoMasterSeo35(locale).tocPhotos}
                      </a>
                    </li>
                    <li className="shrink-0">
                      <a href="#programma-dettagli" className="inline-flex min-h-[38px] items-center border border-[#F6F1E7]/22 bg-[#141311] px-3.5 py-1.5 text-[#F6F1E7] hover:border-[#F6F1E7]">
                        {getTocLabel35(locale, 'overview')}
                      </a>
                    </li>
                    <li className="shrink-0">
                      <a href="#recensioni-clienti" className="inline-flex min-h-[38px] items-center border border-[#F6F1E7]/22 bg-[#141311] px-3.5 py-1.5 text-[#F6F1E7] hover:border-[#F6F1E7]">
                        {weeklyLayoutCopy.reviews.tocLabel}
                      </a>
                    </li>
                    <li className="shrink-0">
                      <a href="#tariffe-tavoli" className="inline-flex min-h-[38px] items-center bg-[#25D366] px-3.5 py-1.5 text-[#050505]">
                        {ws17.pricesLabel}
                      </a>
                    </li>
                    <li className="shrink-0">
                      <a href="#faq-serata" className="inline-flex min-h-[38px] items-center border border-[#F6F1E7]/22 bg-[#141311] px-3.5 py-1.5 text-[#F6F1E7] hover:border-[#F6F1E7]">
                        {weeklyLayoutCopy.faqFallback.tocLabel}
                      </a>
                    </li>
                    <li className="shrink-0">
                      <a href="#servizio-concierge" className="inline-flex min-h-[38px] items-center border border-[#F6F1E7]/22 bg-[#141311] px-3.5 py-1.5 text-[#F6F1E7] hover:border-[#F6F1E7]">
                        {weeklyLayoutCopy.concierge.tocLabel}
                      </a>
                    </li>
                    <li className="shrink-0">
                      <a href="#mappa-locale-weekly" className="inline-flex min-h-[38px] items-center border border-[#F6F1E7]/22 bg-[#141311] px-3.5 py-1.5 text-[#F6F1E7] hover:border-[#F6F1E7]">
                        {getTocLabel35(locale, 'clubs')}
                      </a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </section>

        {isTerrazza21 ? (
          <Terrazza21BookingNotice locale={locale} />
        ) : (
          <BnplPaymentStrip locale={locale} placement="after-hero" />
        )}

        {/* CAPITOLO 02 · NOTTE #050505: Galleria 2s & Locandina Ufficiale */}
        <div className="border-t border-[#F6F1E7]/14 bg-[#050505] py-10 text-[#F6F1E7]">
          <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
            {weeklySeoImages.gallery.length > 0 ? (
              <section
                id="galleria-seo"
                aria-label={weeklySeoImages.sectionHeading}
                data-seo-flow-gallery={`weekly-${weeklyEvent.id}`}
                className="space-y-6"
              >
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAE3D5]">
                    {weeklySeoImages.eyebrow}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#F6F1E7] sm:text-3xl">
                    {weeklySeoImages.sectionHeading}
                  </h2>
                  <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
                    {weeklySeoImages.sectionSubtitle}
                  </p>
                </div>
                <EventImagesCarousel2s
                  items={weeklySeoImages.gallery}
                  locale={locale}
                  venueName={weeklyEvent.clubName}
                />
              </section>
            ) : null}

            <figure
              id={weeklySeoImages.gallery.length === 0 ? 'galleria-seo' : undefined}
              data-capodanno-poster-detail
              className={`grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10 ${
                weeklySeoImages.gallery.length > 0 ? 'border-t border-[#F6F1E7]/16 pt-8' : ''
              }`}
            >
              <div className="aspect-[4/5] w-full overflow-hidden border border-[#F6F1E7]/18 bg-[#050505] lg:col-span-5">
                <Image
                  quality={95}
                  src={weeklyEvent.image}
                  alt={weeklySeoImages.poster.alt}
                  width={1080}
                  height={1350}
                  sizes="(max-width: 1080px) 100vw, 1080px"
                  className="block h-full w-full object-cover"
                />
              </div>
              <figcaption className="space-y-3 lg:col-span-7">
                <span className="inline-block border border-[#F6F1E7]/35 bg-[#050505] px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.04em] text-[#F6F1E7]">
                  {weeklySeoImages.poster.badgeLabel}
                </span>
                <p className="text-sm leading-relaxed text-[#EAE3D5]">
                  <strong>{weeklySeoImages.targetPrefix}:</strong> {weeklySeoImages.targetLabel}
                </p>
                <p className="text-sm leading-relaxed text-[#C2B9AA]">
                  <strong className="text-[#EAE3D5]">{weeklySeoImages.outfitPrefix}:</strong> {weeklySeoImages.outfitLabel}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* CAPITOLO 03 · CHAMPAGNE #EAE3D5: Programma, Atmosfera, Dress Code & Orari */}
        <section id="programma-dettagli" className="scroll-mt-24 border-y border-[#050505] bg-[#EAE3D5] py-10 text-[#050505]">
          <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6 lg:px-8">
            <div className="border-b border-[#050505] pb-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
                {ws17.programEyebrow}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505] sm:text-3xl">
                {ws17.programHeading}
              </h2>
            </div>

            <ul className="grid grid-cols-1 divide-y divide-[#050505]/15 border-b border-[#050505]/15 md:grid-cols-2 md:gap-x-8">
              <li className="py-3 text-sm font-medium text-[#050505] sm:text-base">
                • {weeklyEvent.clubName} · {weeklyFullAddress}
              </li>
              <li className="py-3 text-sm font-medium text-[#050505] sm:text-base">
                • {ws17.musicFormatLabel}: {weeklyEvent.genres.join(' · ')}
              </li>
              <li className="py-3 text-sm font-medium text-[#050505] sm:text-base">
                • {ws17.targetLabel}: {weeklyEvent.target}
              </li>
              <li className="py-3 text-sm font-medium text-[#050505] sm:text-base">
                • WhatsApp Concierge 24/7 +39 351 912 7047
              </li>
            </ul>

            <p className="max-w-[68ch] text-base leading-relaxed text-[#24201B]">
              {description}
            </p>
            <p className="border-t border-[#050505]/15 pt-3 text-sm leading-relaxed text-[#3D3830]">
              <strong className="text-[#050505]">{ws17.musicFormatLabel}:</strong> {weeklyEvent.genres.join(' · ')} ·{' '}
              <strong className="text-[#050505]">{ws17.dressCodeLabel}:</strong> {dressCode}
            </p>

            <div className="border-t border-[#050505]/20 pt-6">
              <h3 className="font-display text-xl font-bold text-[#050505] sm:text-2xl">
                {interpolateLayoutTpl(ws17.scheduleHeadingTpl, { venue: weeklyEvent.clubName })}
              </h3>
              <ol className="mt-4 grid grid-cols-1 divide-y divide-[#050505]/15 border-t border-[#050505]/15 md:grid-cols-3 md:gap-x-8 md:divide-y-0">
                {[
                  { time: '20:30', label: ws17.regularSchedule[0] },
                  { time: '23:30', label: ws17.regularSchedule[1] },
                  { time: '01:00', label: ws17.regularSchedule[2] },
                ].map((step) => (
                  <li key={step.time} className="py-3.5">
                    <span className="inline-block bg-[#050505] px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-[#F6F1E7]">
                      {step.time}
                    </span>
                    <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#050505]">
                      {step.label}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* CAPITOLO 04 · RECENSIONI CLIENTI VERIFICATE */}
        <VerifiedClientReviewsSection
          locale={locale}
          venueName={weeklyEvent.clubName}
          venueHint={weeklyEvent.clubSlug}
          variant="dark"
        />

        {/* CAPITOLO 05 · CARTA CALDA #F6F1E7: Prezzi, Formule, Tavoli VIP & Plinto Concierge */}
        <section id="tariffe-tavoli" className="scroll-mt-24 border-b border-[#050505] bg-[#F6F1E7] py-10 text-[#050505]">
          <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
            <div>
              <div className="border-b border-[#050505] pb-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
                  {ws17.pricingEyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505] sm:text-3xl">
                  {interpolateLayoutTpl(ws17.pricingHeadingTpl, { venue: weeklyEvent.clubName })}
                </h2>
              </div>

              <div className="mt-4 divide-y divide-[#050505]/18 border-y border-[#050505]/25">
                {weeklyEvent.pricing.aperitif && (
                  <div className="flex flex-wrap items-baseline justify-between gap-4 py-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#050505]">
                        {tr(locale, 'Royal Aperitif & Dinner', 'Aperitivo Royal & Cena')}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#3D3830]">{ws17.regularSchedule[0]}</p>
                    </div>
                    <span className="font-display text-2xl font-extrabold text-[#050505] sm:text-3xl">
                      {priceText(weeklyEvent.pricing.aperitif)}
                    </span>
                  </div>
                )}
                <div className="flex flex-wrap items-baseline justify-between gap-4 py-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#050505]">
                      {tr(locale, 'Club Entry & Guest List', 'Ingresso Club & Lista')}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#3D3830]">{ws17.regularSchedule[1]}</p>
                  </div>
                  <span className="font-display text-2xl font-extrabold text-[#050505] sm:text-3xl">
                    {priceText(weeklyEvent.pricing.club)}
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-4 py-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#050505]">
                      {tr(locale, 'VIP Privé Bottle Tables', 'Tavoli VIP Privé con Bottiglie')}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#3D3830]">{ws17.regularConditions[2]}</p>
                  </div>
                  <span className="font-display text-2xl font-extrabold text-[#050505] sm:text-3xl">
                    {priceText(weeklyEvent.pricing.tables)}
                  </span>
                </div>
              </div>
            </div>

            {getBgBsListinoForNight(`v-${weeklyEvent.clubSlug}`, weeklyEvent.day) ? (
              <BergamoBresciaListinoSection
                locale={locale}
                venueId={`v-${weeklyEvent.clubSlug}`}
                venueName={weeklyEvent.clubName}
                bookingHref={weeklyWaHref}
                day={weeklyEvent.day}
              />
            ) : null}

            <div id="prenota-serata" className="bg-[#050505] p-6 text-[#F6F1E7] sm:p-8">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAE3D5]">
                {ws17.conciergeEyebrow}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#F6F1E7] sm:text-3xl">
                {ws17.conciergeHeading}
              </h3>
              <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-[#C2B9AA]">
                {interpolateLayoutTpl(ws17.conciergeSubtitleTpl, { venue: weeklyEvent.clubName })}
              </p>
              <div className="mt-5 flex flex-col gap-3 md:flex-row md:flex-wrap">
                <a
                  href={weeklyWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event-cta-kind="table"
                  className="inline-flex min-h-[48px] items-center justify-center bg-[#25D366] px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-[#050505] transition hover:bg-[#2EE472]"
                >
                  WhatsApp {CONTACT.whatsapp.number}
                </a>
                {weeklyEvent.xceedLink && (
                  <a
                    href={weeklyEvent.xceedLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center bg-[#EAE3D5] px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-[#050505] transition hover:bg-[#F6F1E7]"
                  >
                    {ws17.officialTicketsCta} →
                  </a>
                )}
                <a
                  href="mailto:concierge@nightlifemilan.com"
                  className="inline-flex min-h-[48px] items-center justify-center border border-[#EAE3D5]/32 bg-[#141311] px-5 py-3 text-sm font-semibold text-[#F6F1E7] transition hover:border-[#EAE3D5]"
                >
                  concierge@nightlifemilan.com
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CAPITOLO 06 · CARTA CALDA #F6F1E7: Condizioni Ufficiali & Domande Frequenti */}
        <section id="faq-serata" className="scroll-mt-24 border-b border-[#050505] bg-[#F6F1E7] py-10 text-[#050505]">
          <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div data-official-conditions>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#4A453E]">
                {ws17.conditionsEyebrow}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505]">
                {ws17.conditionsHeading}
              </h2>
              <ul className="mt-4 grid grid-cols-1 divide-y divide-[#050505]/15 border-y border-[#050505]/15 md:grid-cols-2 md:gap-x-8">
                {ws17.regularConditions.map((cond) => (
                  <li key={cond} className="py-3.5 text-xs leading-relaxed text-[#050505] sm:text-sm">
                    {cond}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#050505]/20 pt-8">
              <h2 className="font-display text-2xl font-bold uppercase text-[#050505]">
                {weeklyLayoutCopy.faqFallback.tocLabel}
              </h2>
              <div className="mt-4 divide-y divide-[#050505]/15 border-y border-[#050505]/15">
                {weeklyFaqsCombined.map((faq, index) => (
                  <details key={`${faq.q}-${index}`} open={index < 2} className="group py-4">
                    <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 marker:hidden">
                      <h3 className="text-sm font-bold text-[#050505] sm:text-base">{faq.q}</h3>
                      <span
                        className="font-mono text-xl font-bold text-[#050505] transition-transform group-open:rotate-45"
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </summary>
                    <p className="pt-2 text-sm leading-relaxed text-[#3D3830]">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CAPITOLO 07 · SEZIONE CONCIERGE & TRASPARENZA ALLA FINE, DOPO LE DOMANDE FREQUENTI */}
        <EventConciergeEndSection
          locale={locale}
          venueName={weeklyEvent.clubName}
          conciergeWhatsAppHref={weeklyWaHref}
          mode="reservation"
        />

        {/* CAPITOLO 08 · NOTTE #050505: Mappa Venue */}
        <div id="mappa-locale-weekly" className="mx-auto max-w-5xl px-4 pt-10 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#F6F1E7]">
            {interpolateLayoutTpl(ws17.mapHeadingTpl, { venue: weeklyEvent.clubName })}
          </h2>
          <p className="mt-1 text-sm text-[#C2B9AA]">
            {weeklyFullAddress} · {weeklyEvent.day}
          </p>
          <div className="mt-4">
            <EventVenueMap
              id={`weekly-venue-map-${weeklyEvent.id}`}
              mapUrl={`https://www.google.com/maps?q=${encodeURIComponent(weeklyFullAddress)}&output=embed`}
              labels={{
                loadMap: weeklyMapCopy.loadMap,
                mapTitle: weeklyMapCopy.mapTitle.replace('{venue}', weeklyEvent.clubName),
                privacyLoadNotice: weeklyMapCopy.privacyLoadNotice,
              }}
            />
          </div>
        </div>

        <SeoAuthorityHub lang={locale as LocaleCode} pageKey={`/events/${slug}`} pagePath={`${localePrefix(locale)}/events/${slug}`} />
      </main>
    );
  }

  let event = getEventBySlug(slug, locale);
  if (!event) event = getLocalizedEventSeed(slug, locale) || undefined;
  if (!event) return notFound();
  if (event.id === 'e-nye-2027-justme') {
    permanentRedirect(capodannoEventPath('capodanno-justme-milano-torre-branca', locale));
  }
  if (event.id === 'e-nye-2027-aria') {
    permanentRedirect(capodannoEventPath('capodanno-aria-club-milano', locale));
  }
  if (event.id === 'e-nye-2027-voya') {
    permanentRedirect(capodannoEventPath('capodanno-voya-rooftop-milano', locale));
  }

  const venue = getVenueById(event.venueId);
  if (!venue) return notFound();

  const performer = event.performerId ? getPerformerById(event.performerId) : null;

  // FASE X2 (piano Xceed): contenuto gold-standard (sezioni/programma/25 FAQ/
  // listino reale) letto dal blob se questo evento è passato dalla pipeline
  // Xceed - assente per tutti gli altri eventi, rendering base invariato.
  // Prova il gold nel Blob sotto lo slug EN e, se assente, sotto lo slug IT: per
  // gli eventi pubblicati come due listing (EN/IT con slug diversi) il gold può
  // essere stato scritto sotto lo slug IT, mentre la card FUSA usa lo slug-en
  // canonico → senza questo secondo tentativo il gold sparirebbe dopo la dedup.
  const slugEnKey = event.localizedContent.slug.en;
  const slugItKey = event.localizedContent.slug.it;
  const localizedEventContent = getLocalizedEventContent(slugEnKey, locale);
  const blobRich = localizedEventContent
    ? null
    : (await getRichContent(slugEnKey)) ||
      (slugItKey && slugItKey !== slugEnKey ? await getRichContent(slugItKey) : null);

  const richContent = blobRich;

  const allVenueCalendarItems = getEventDiscoveryItems(await getAllCalendarEvents(), locale);
  const currentEventStartMs = new Date(event.dateISO).getTime();
  const isCurrentEvent = (candidate: Event) =>
    candidate.id === event.id ||
    (candidate.venueId === event.venueId && Math.abs(new Date(candidate.dateISO).getTime() - currentEventStartMs) < 5 * 60 * 1000);
  const nowMs = Date.now();
  const isFutureEventItem = (e: Event) => {
    if (!isUpcomingRome(e.dateISO)) return false;
    const endMs = e.endDateISO ? Date.parse(e.endDateISO) : Date.parse(e.dateISO) + 6 * 3600_000;
    return !Number.isFinite(endMs) || endMs > nowMs;
  };
  const moreVenueEvents: MoreVenueEventItem[] = allVenueCalendarItems
    .filter(
      ({ event: e }) =>
        e.venueId === event.venueId && !isCurrentEvent(e) && isFutureEventItem(e)
    )
    .sort(compareEventDiscoveryItems)
    .slice(0, 4)
    .map(({ event: e }) => {
      const eSlug = locale === 'it' ? (e.localizedContent.slug.it || e.localizedContent.slug.en) : e.localizedContent.slug.en;
      const eDateStr = new Intl.DateTimeFormat(getIntlLocale(locale), {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Europe/Rome',
      }).format(new Date(e.dateISO));
      const eEndMs = e.endDateISO ? Date.parse(e.endDateISO) : Date.parse(e.dateISO) + 6 * 3600_000;
      return {
        href: `${localePrefix(locale)}/events/${eSlug}`,
        title: getLocalizedText(e.localizedContent.title, locale),
        dateStr: eDateStr,
        imageSrc: toCardPoster4x5(
          e.image || '/images/events/cards-4x5/flagship-weekly/justme-weekly.webp'
        ),
        endMs: Number.isFinite(eEndMs) ? eEndMs : undefined,
      };
    });

  // One discovery gallery backed by verified editorial & Xceed inventory.
  const discoveryEvents = allVenueCalendarItems
    .filter(({ event: e }) => !isCurrentEvent(e) && isFutureEventItem(e))
    .sort(compareEventDiscoveryItems);

  const eventVisualGallery = getEventVisualGallery(event.localizedContent.slug.en, locale);
  const eventBatchProfile = getEventBatchProfile(event.localizedContent.slug.en);
  const eventLocalePack = getEventLocalePack(locale);
  const eventBatchValues = eventBatchProfile && eventLocalePack
    ? getBatchEventTemplateValues(eventBatchProfile, eventLocalePack.locale, eventLocalePack)
    : null;
  const leadPoster = localizedEventContent?.leadPosterAfterBooking ? eventVisualGallery?.images[0] : undefined;
  const bodyVisualGallery = leadPoster && eventVisualGallery
    ? { ...eventVisualGallery, images: eventVisualGallery.images.slice(1) }
    : eventVisualGallery;
  const eventHeroImage = eventVisualGallery?.hero?.src || eventVisualGallery?.images[0]?.src || event.image || venue.image || '/images/milan-nightclub-luxury-vip-champagne.webp';
  const title = localizedEventContent?.title || getLocalizedText(event.localizedContent.title, locale);
  const venueName = getLocalizedText(venue.localizedContent.name, locale);
  const description = localizedEventContent?.seoSummary || getLocalizedText(event.localizedContent.shortDescription, locale);
  const eventIntroduction = localizedEventContent?.answerFirst || description;
  const eventForSchema: Event = localizedEventContent || eventVisualGallery
    ? {
        ...event,
        image: eventHeroImage,
        localizedContent: {
          ...event.localizedContent,
          title: { ...event.localizedContent.title, [locale]: title },
          shortDescription: { ...event.localizedContent.shortDescription, [locale]: description },
        },
      }
    : event;

  const isAstonMadison = event.id === ASTON_MADISON_EVENT_ID;
  const standardSeoImagesRaw = buildSeoEventImagePack({
    locale,
    eventSlug: event.localizedContent.slug.en,
    venueName,
    h1: title,
    h2List: [venueName],
    h3List: performer ? [performer.name] : [],
    posterSrc: eventHeroImage,
    // Aston al Madison: solo le foto vere del Madison, mai il gruppo generico (18 dic 2026).
    ...(isAstonMadison ? { customAssetKeys: ASTON_MADISON_GALLERY_KEYS } : {}),
  });
  const standardSeoImages = isAstonMadison
    ? (() => {
        const gallery = standardSeoImagesRaw.gallery.map((g) => {
          const alt = astonMadisonGalleryAlt(locale, g.assetKey) || g.alt;
          return { ...g, alt, title: alt, description: alt };
        });
        const byUrl = new Map(gallery.map((g) => [`https://nightlifemilan.com${g.src}`, g.alt]));
        const schemaImages = standardSeoImagesRaw.schemaImages.map((img) => {
          const alt = byUrl.get(img.contentUrl);
          return alt ? { ...img, name: alt, caption: alt, description: alt } : img;
        });
        return { ...standardSeoImagesRaw, gallery, schemaImages };
      })()
    : standardSeoImagesRaw;

  // Generate JSON-LD Schemas
  const rawEventSchema = generateEventSchema(eventForSchema, venue, performer || null, locale);
  rawEventSchema.image = standardSeoImages.schemaImages;
  if (isAstonMadison) Object.assign(rawEventSchema, astonMadisonSchemaPatch(locale, rawEventSchema.url));
  if (localizedEventContent?.affiliateUrl && rawEventSchema.offers) {
    rawEventSchema.offers = {
      ...rawEventSchema.offers,
      url: localizedEventContent.affiliateUrl,
    };
  }
  const eventSchema = rawEventSchema.offers
    ? rawEventSchema
    : {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: rawEventSchema.name,
        description: rawEventSchema.description,
        url: rawEventSchema.url,
        image: standardSeoImages.schemaImages,
        provider: {
          '@type': 'Organization',
          name: 'Nightlife Milan',
          url: 'https://nightlifemilan.com',
        },
        areaServed: {
          '@type': 'City',
          name: venue.address.addressLocality || 'Milan',
        },
      };
  const breadcrumbSchema = generateBreadcrumbSchema(eventForSchema, venue, locale);
  const faqItems = localizedEventContent?.faqs ?? richContent?.rewritten.faqLong.map((faq) => ({
    question: (locale === 'it' && faq.questionIt) || faq.question,
    answer: (locale === 'it' && faq.answerIt) || faq.answer,
  })) ?? [];
  const faqSchema = faqItems.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      }
    : null;

  // Internal linking: venue name in "About the venue" links to its /clubs page.
  const venueSlug = getLocalizedText(venue.slugs, locale);
  const venueHref = `${localePrefix(locale)}/clubs/${venueSlug}`;
  const venueHeading = getVenueHeadingParts(locale);

  // Format Date
  const dateObj = new Date(event.dateISO);
  const formattedDate = new Intl.DateTimeFormat(getIntlLocale(locale), {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Rome'
  }).format(dateObj);

  // Format Price - null quando non c'è un prezzo reale confermato (vedi
  // lib/eventbriteSync.ts: il ticket Eventbrite non è mai il prezzo vero)
  const formattedPrice = event.pricing.entry === null
    ? null
    : new Intl.NumberFormat(getIntlLocale(locale), {
        style: 'currency',
        currency: event.pricing.currency,
        maximumFractionDigits: 0,
      }).format(event.pricing.entry);

  // Frase prezzo per il trafiletto AI - omette del tutto la parte "Ingresso"
  // quando il prezzo non è confermato, invece di affermare "Gratuito" a caso.
  const entryText = event.pricing.entry === null
    ? null
    : (event.pricing.entry === 0 ? eventText(locale, 'Free', 'Gratuito', 'Grátis') : formattedPrice);
  const tableText = event.pricing.tableMinSpend
    ? (locale === 'it' ? `tavoli VIP da €${event.pricing.tableMinSpend}` : `VIP tables from €${event.pricing.tableMinSpend}`)
    : null;
  const pricePhrase = [
    entryText ? `${eventText(locale, 'Entry', 'Ingresso', 'Entrada')}: ${entryText}` : null,
    locale === 'pt' && event.pricing.tableMinSpend
      ? `mesas VIP a partir de €${event.pricing.tableMinSpend}`
      : tableText,
  ].filter(Boolean).join(', ');
  const currentEventPath = `${localePrefix(locale)}/${getLocalizedDir35('events', locale)}/${slug}`;
  const currentEventWaHref = getConciergeBookingUrl(locale, `${title} · ${venueName}`, currentEventPath);
  const heroDims = getPublicImageDimensions(eventHeroImage, { width: 1080, height: 1350 });
  const isHeroPortrait4x5 = heroDims.height > heroDims.width;

  const stdLayoutCopy = getEventLayoutSectionsCopy35(locale);
  const ss17 = stdLayoutCopy.s17;
  const stdMapCopy = getEventVenueCopy(locale as LocaleCode);
  const stdFullAddress = String(
    eventBatchValues?.address ||
      `${venue.address.streetAddress}, ${locale === 'pt' ? 'Milão' : venue.address.addressLocality || 'Milano'}`,
  );
  const stdDressLabel =
    eventBatchValues?.dressCode ||
    standardSeoImages.outfitLabel;
  const stdPriceSummary =
    pricePhrase ||
    (event.pricing.entry === null
      ? eventText(locale, 'On request', 'Su richiesta', 'Sob consulta')
      : entryText || ss17.pricesLabel);

  // Aston (Luigi, 26 dic 2026): pagina d'arrivo delle inserzioni, con offerta e modulo in prima schermata.
  if (isAstonMadison) {
    return (
      <>
        {[eventSchema, breadcrumbSchema].map((schema, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        ))}
        <AstonLanding
          locale={locale as LocaleCode}
          title={title}
          prefix={localePrefix(locale)}
          privacy={{ href: `${localePrefix(locale)}/privacy`, label: getFooterCopy(locale as LocaleCode).privacy }}
          crumbs={[
            { href: localePrefix(locale) || '/', label: 'Nightlife Milan' },
            { href: `${localePrefix(locale)}/${getLocalizedDir35('events', locale)}`, label: getTocLabel35(locale, 'related') },
            { href: venueHref, label: venueName },
          ]}
        />
      </>
    );
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <main data-layout-alt="alternativa-02-capitoli-colore-netto" className="flex-1 flex flex-col w-full bg-[#050505] text-[#F6F1E7]">
        {/* CAPITOLO 01 · NOTTE #050505: Locandina a pieno placeholder, Sintesi Rapida S17 & Indice Compatto */}
        <section className="w-full border-b border-[#F6F1E7]/14 bg-[#050505] pb-8 pt-3 sm:pt-4">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-[#C2B9AA] sm:mb-4">
              <Link href={localePrefix(locale) || '/'} className="hover:text-[#F6F1E7]">
                Nightlife Milan
              </Link>
              <span>/</span>
              <Link href={`${localePrefix(locale)}/${getLocalizedDir35('events', locale)}`} className="hover:text-[#F6F1E7]">
                {getTocLabel35(locale, 'related')}
              </Link>
              <span>/</span>
              <Link href={venueHref} className="hover:text-[#F6F1E7]">
                {venueName}
              </Link>
            </nav>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
              <div className={isHeroPortrait4x5 ? 'lg:col-span-5' : 'lg:col-span-6'}>
                <div
                  className={`relative w-full overflow-hidden border border-[#F6F1E7]/18 bg-[#050505] ${isHeroPortrait4x5 ? 'aspect-[4/5]' : ''}`}
                  style={isHeroPortrait4x5 ? undefined : { aspectRatio: `${heroDims.width} / ${heroDims.height}` }}
                >
                  <Image
                    src={eventHeroImage}
                    alt={eventVisualGallery?.hero?.alt || eventVisualGallery?.images[0]?.alt || title}
                    width={heroDims.width}
                    height={heroDims.height}
                    quality={95}
                    priority={true}
                    fetchPriority="high"
                    sizes={isHeroPortrait4x5 ? '(max-width: 1080px) 100vw, 1080px' : '(max-width: 1024px) 100vw, 1080px'}
                    className="block h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {!eventHeroImage.startsWith('/images/events/') && (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-x border-b border-[#F6F1E7]/18 bg-[#050505] px-4 py-2 font-mono text-[11px] font-bold tracking-[0.12em] text-[#F6F1E7]">
                    <span>WWW.NIGHTLIFEMILAN.COM</span>
                    <span className="inline-flex items-center gap-1.5 text-[#EAE3D5]">
                      <span className="inline-block h-2 w-2 rounded-full bg-[#25D366]" aria-hidden="true" />
                      +39 351 912 7047
                    </span>
                  </div>
                )}
              </div>

              <div className={isHeroPortrait4x5 ? 'min-w-0 lg:col-span-7' : 'min-w-0 lg:col-span-6'}>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="bg-[#F6F1E7] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#050505]">
                    {venueName}
                  </span>
                  {event.genre.length > 0 && (
                    <span className="border border-[#F6F1E7]/30 bg-[#050505] px-3 py-1 text-xs font-semibold text-[#F6F1E7]">
                      {event.genre.map((g) => formatEventGenre(locale, g)).join(' · ')}
                    </span>
                  )}
                </div>
                <h1 className="font-display text-3xl font-bold uppercase leading-[1.03] text-[#F6F1E7] sm:text-5xl">
                  {title}
                </h1>
                <time dateTime={event.dateISO} className="mt-2.5 block font-mono text-sm font-semibold text-[#EAE3D5]">
                  {formattedDate}
                </time>

                <section data-s17-summary-grid className="mt-6 border-t border-[#F6F1E7]/16">
                  <dl className="grid grid-cols-1 divide-y divide-[#F6F1E7]/14 md:grid-cols-2 md:gap-x-8">
                    <div className="py-3">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#EAE3D5]">
                        {ss17.pricesLabel}
                      </dt>
                      <dd className="mt-0.5 font-display text-lg font-extrabold text-[#F6F1E7]">
                        {stdPriceSummary}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {ss17.hoursLabel}
                      </dt>
                      <dd className="mt-0.5 font-mono text-xs font-bold tabular-nums text-[#F6F1E7] sm:text-sm">
                        {formattedDate}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {ss17.targetLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F6F1E7]">
                        {standardSeoImages.targetLabel}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {ss17.dressCodeLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F6F1E7]">
                        {stdDressLabel}
                      </dd>
                    </div>
                    <div className="py-3 md:col-span-2">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {ss17.musicFormatLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F6F1E7]">
                        {event.genre.length > 0
                          ? event.genre.map((g) => formatEventGenre(locale, g)).join(' · ')
                          : venueName}
                      </dd>
                    </div>
                    <div className="py-3 md:col-span-2">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {ss17.addressLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F6F1E7]">
                        {venueName} · {stdFullAddress}
                      </dd>
                    </div>
                  </dl>
                </section>

                <nav aria-label={ss17.tocTitle} className="mt-4 border-t border-[#F6F1E7]/14 pt-4">
                  <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#C2B9AA]">
                    {ss17.tocTitle}
                  </p>
                  <ul className="flex gap-2 overflow-x-auto pb-1.5 text-xs font-bold md:flex-wrap md:overflow-visible md:pb-0">
                    {isAstonMadison && (
                      <li className="shrink-0">
                        <a href="#donne" className="inline-flex min-h-[38px] items-center bg-[#F6F1E7] px-3.5 py-1.5 text-[#050505]">
                          {getAstonMadisonCopy(locale).women.h2}
                        </a>
                      </li>
                    )}
                    {standardSeoImages.gallery.length > 0 && (
                      <li className="shrink-0">
                        <a href="#galleria-seo-standard" className="inline-flex min-h-[38px] items-center bg-[#EAE3D5] px-3.5 py-1.5 text-[#050505]">
                          {getCapodannoMasterSeo35(locale).tocPhotos}
                        </a>
                      </li>
                    )}
                    <li className="shrink-0">
                      <a
                        href={`#${isAstonMadison ? 'aston-madison-serata' : 'dettagli-evento'}`}
                        className="inline-flex min-h-[38px] items-center border border-[#F6F1E7]/22 bg-[#141311] px-3.5 py-1.5 text-[#F6F1E7] hover:border-[#F6F1E7]"
                      >
                        {getTocLabel35(locale, 'overview')}
                      </a>
                    </li>
                    {!isAstonMadison && (
                    <li className="shrink-0">
                      <a href="#recensioni-clienti" className="inline-flex min-h-[38px] items-center border border-[#F6F1E7]/22 bg-[#141311] px-3.5 py-1.5 text-[#F6F1E7] hover:border-[#F6F1E7]">
                        {stdLayoutCopy.reviews.tocLabel}
                      </a>
                    </li>
                    )}
                    <li className="shrink-0">
                      <a href="#sintesi-prezzi" className="inline-flex min-h-[38px] items-center bg-[#25D366] px-3.5 py-1.5 text-[#050505]">
                        {ss17.pricesLabel}
                      </a>
                    </li>
                    <li className="shrink-0">
                      <a
                        href={`#${isAstonMadison ? 'aston-madison-faq' : faqItems.length > 0 ? 'faq-evento' : 'faq-evento-standard'}`}
                        className="inline-flex min-h-[38px] items-center border border-[#F6F1E7]/22 bg-[#141311] px-3.5 py-1.5 text-[#F6F1E7] hover:border-[#F6F1E7]"
                      >
                        {stdLayoutCopy.faqFallback.tocLabel}
                      </a>
                    </li>
                    <li className="shrink-0">
                      {!isAstonMadison && (
                      <a href="#servizio-concierge" className="inline-flex min-h-[38px] items-center border border-[#F6F1E7]/22 bg-[#141311] px-3.5 py-1.5 text-[#F6F1E7] hover:border-[#F6F1E7]">
                        {stdLayoutCopy.concierge.tocLabel}
                      </a>
                      )}
                    </li>
                    <li className="shrink-0">
                      <a href={isAstonMadison ? '#aston-madison-come-arrivare' : '#mappa-locale-standard'} className="inline-flex min-h-[38px] items-center border border-[#F6F1E7]/22 bg-[#141311] px-3.5 py-1.5 text-[#F6F1E7] hover:border-[#F6F1E7]">
                        {isAstonMadison ? getAstonMadisonCopy(locale).venue.h3_arrive : getTocLabel35(locale, 'clubs')}
                      </a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </section>

        {/* Aston (Luigi, 24 dic 2026): si prenota su WhatsApp e si paga al locale, niente rate, fee o concierge. */}
        {!isAstonMadison && <BnplPaymentStrip locale={locale} placement="after-hero" />}

        {/* CAPITOLO 02 · NOTTE #050505: Galleria 2s & Locandina Ufficiale */}
        <div className="w-full border-t border-[#F6F1E7]/14 bg-[#050505] py-10 text-[#F6F1E7]">
          <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
            {standardSeoImages.gallery.length > 0 ? (
              <section
                id="galleria-seo-standard"
                aria-label={standardSeoImages.sectionHeading}
                data-seo-flow-gallery={`event-${event.id}`}
                className="space-y-6"
              >
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAE3D5]">
                    {standardSeoImages.eyebrow}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#F6F1E7] sm:text-3xl">
                    {standardSeoImages.sectionHeading}
                  </h2>
                  <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
                    {standardSeoImages.sectionSubtitle}
                  </p>
                </div>
                <EventImagesCarousel2s
                  items={standardSeoImages.gallery}
                  locale={locale}
                  venueName={venueName}
                />
              </section>
            ) : null}

            {/* Aston (Luigi, 24 dic 2026): registrazione veloce delle donne subito dopo le foto del locale. */}
            {isAstonMadison && (
              <WomenForm
                event={INGRESSI_EVENTS[0].id}
                locale={locale}
                copy={getAstonMadisonCopy(locale).women}
                closesAt={INGRESSI_EVENTS[0].freeUntil}
                waNumber={ASTON_MADISON_WA_NUMBER}
                invitePath={`${localePrefix(locale)}/ingressi`}
                privacy={{ href: `${localePrefix(locale)}/privacy`, label: getFooterCopy(locale as LocaleCode).privacy }}
              />
            )}

            <figure
              data-capodanno-poster-detail
              className={`grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10 ${
                standardSeoImages.gallery.length > 0 ? 'border-t border-[#F6F1E7]/16 pt-8' : ''
              }`}
            >
              <div
                className={`w-full overflow-hidden border border-[#F6F1E7]/18 bg-[#050505] lg:col-span-5 ${
                  isHeroPortrait4x5 ? 'aspect-[4/5]' : ''
                }`}
                style={isHeroPortrait4x5 ? undefined : { aspectRatio: `${heroDims.width} / ${heroDims.height}` }}
              >
                <Image
                  quality={95}
                  src={eventHeroImage}
                  alt={standardSeoImages.poster.alt}
                  width={heroDims.width}
                  height={heroDims.height}
                  sizes="(max-width: 1080px) 100vw, 1080px"
                  className="block h-full w-full object-cover"
                />
              </div>
              <figcaption className="space-y-3 lg:col-span-7">
                <span className="inline-block border border-[#F6F1E7]/35 bg-[#050505] px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.04em] text-[#F6F1E7]">
                  {standardSeoImages.poster.badgeLabel}
                </span>
                <p className="text-sm leading-relaxed text-[#EAE3D5]">
                  <strong>{standardSeoImages.targetPrefix}:</strong> {standardSeoImages.targetLabel}
                </p>
                <p className="text-sm leading-relaxed text-[#C2B9AA]">
                  <strong className="text-[#EAE3D5]">{standardSeoImages.outfitPrefix}:</strong> {standardSeoImages.outfitLabel}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* CAPITOLO 03 · CHAMPAGNE #EAE3D5: Descrizione Serata, Programma, Lineup & Atmosfera */}
        {isAstonMadison && (
          <AstonMadisonEventSection locale={locale as LocaleCode} part="editorial" />
        )}

        {!isAstonMadison && (
        <section id="dettagli-evento" className="scroll-mt-24 w-full border-y border-[#050505] bg-[#EAE3D5] py-10 text-[#050505]">
          <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6 lg:px-8">
            <div className="border-b border-[#050505] pb-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
                {ss17.programEyebrow}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505] sm:text-3xl">
                {ss17.programHeading}
              </h2>
            </div>

            <ul className="grid grid-cols-1 divide-y divide-[#050505]/15 border-b border-[#050505]/15 md:grid-cols-2 md:gap-x-8">
              <li className="py-3 text-sm font-medium text-[#050505] sm:text-base">
                • {venueName} · {stdFullAddress}
              </li>
              <li className="py-3 text-sm font-medium text-[#050505] sm:text-base">
                • {formattedDate}
              </li>
              <li className="py-3 text-sm font-medium text-[#050505] sm:text-base">
                • {ss17.dressCodeLabel}: {stdDressLabel} ({eventBatchProfile?.minAge ?? 18}+)
              </li>
              <li className="py-3 text-sm font-medium text-[#050505] sm:text-base">
                • WhatsApp Concierge 24/7 +39 351 912 7047
              </li>
            </ul>

            <p className="max-w-[68ch] text-base leading-relaxed text-[#24201B]">
              {eventIntroduction}
            </p>

            {leadPoster && (() => {
              const leadDims = getPublicImageDimensions(leadPoster.src, { width: 1080, height: 1350 });
              const isLeadPortrait = leadDims.height > leadDims.width;
              return (
                <section className="mt-6 border-t border-[#050505]/15 pt-6" data-event-section="lead-poster">
                  <h3 className="mb-4 font-display text-xl font-bold uppercase text-[#050505]">{leadPoster.title}</h3>
                  <figure className="not-prose md:max-w-[520px]">
                    <div
                      className={`relative w-full overflow-hidden border border-[#050505]/20 bg-[#050505] ${leadPoster.aspect === 'five-four' ? 'aspect-[5/4]' : isLeadPortrait ? 'aspect-[4/5]' : ''}`}
                      style={leadPoster.aspect === 'five-four' || isLeadPortrait ? undefined : { aspectRatio: `${leadDims.width} / ${leadDims.height}` }}
                    >
                      <Image
                        src={leadPoster.src}
                        alt={leadPoster.alt}
                        fill
                        quality={95}
                        sizes="(max-width: 1080px) 100vw, 1080px"
                        className={leadPoster.aspect === 'five-four' ? 'object-contain' : 'object-cover'}
                      />
                    </div>
                    {leadPoster.description ? <figcaption className="mt-3 text-sm leading-relaxed text-[#3D3830]">{leadPoster.description}</figcaption> : null}
                  </figure>
                </section>
              );
            })()}

            {performer && (
              <div className="border-t border-[#050505]/15 pt-6">
                <h3 className="font-display text-xl font-bold uppercase text-[#050505]">
                  {eventText(locale, 'Lineup', 'Lineup', 'Line-up')}: {performer.name}
                </h3>
                <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[#24201B] sm:text-base">
                  {getLocalizedText(performer.localizedContent.bio, locale)}
                </p>
              </div>
            )}

            {!localizedEventContent?.programmeBeforeSections && (
              <div className="border-t border-[#050505]/15 pt-6">
                <h3 className="font-display text-xl font-bold uppercase text-[#050505]">
                  {!localizedEventContent && venueHeading.prefix ? `${venueHeading.prefix} ` : null}
                  <Link href={venueHref} className="underline decoration-[#050505]/40 underline-offset-4 transition-colors hover:text-[#3D3830]">
                    {venueName}
                  </Link>
                  {!localizedEventContent ? venueHeading.suffix || null : null}
                </h3>
                <p className="mt-2 max-w-[68ch] leading-relaxed text-[#24201B]">
                  {localizedEventContent?.venueDescription || buildVenueDescription(locale, venueName, venue.address.streetAddress)}
                </p>
              </div>
            )}

            {localizedEventContent && (
              <GoldEventContent localized={localizedEventContent} locale={locale} gallery={bodyVisualGallery} part="editorial" />
            )}
            {!localizedEventContent && richContent && (
              <GoldEventContent data={richContent} locale={locale} gallery={bodyVisualGallery} part="editorial" />
            )}
            {!localizedEventContent && !richContent && (
              <>
                {bodyVisualGallery && <EventImageGallery gallery={bodyVisualGallery} locale={locale} />}
                <div className="border-t border-[#050505]/20 pt-6">
                  <h3 className="font-display text-xl font-bold text-[#050505] sm:text-2xl">
                    {interpolateLayoutTpl(ss17.scheduleHeadingTpl, { venue: venueName })}
                  </h3>
                  <ol className="mt-4 grid grid-cols-1 divide-y divide-[#050505]/15 border-t border-[#050505]/15 md:grid-cols-3 md:gap-x-8 md:divide-y-0">
                    {[
                      { time: '20:30', label: ss17.regularSchedule[0] },
                      { time: '23:30', label: ss17.regularSchedule[1] },
                      { time: '01:00', label: ss17.regularSchedule[2] },
                    ].map((step) => (
                      <li key={step.time} className="py-3.5">
                        <span className="inline-block bg-[#050505] px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-[#F6F1E7]">
                          {step.time}
                        </span>
                        <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#050505]">
                          {step.label}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </>
            )}
          </div>
        </section>
        )}

        {/* CAPITOLO 04 · RECENSIONI CLIENTI VERIFICATE */}
        {!isAstonMadison && (
          <VerifiedClientReviewsSection
            locale={locale}
            venueName={venueName}
            venueHint={venue.id}
            variant="dark"
          />
        )}

        {/* CAPITOLO 05 · CARTA CALDA #F6F1E7: Sezione Pagamenti, Biglietti, Tavoli VIP & Prenotazione */}
        <section id="sintesi-prezzi" className="scroll-mt-24 w-full border-b border-[#050505] bg-[#F6F1E7] py-10 text-[#050505]">
          <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="space-y-6 lg:col-span-7">
                {Date.parse(event.endDateISO || event.dateISO) < Date.now() && (
                  <div
                    data-past-event-conversion-banner
                    className="not-prose bg-[#050505] p-5 text-[#F6F1E7]"
                  >
                    <p className="text-sm font-semibold text-[#F6F1E7]">
                      {getEventTemporalCopy(locale as LocaleCode, event.dateISO.slice(0, 10)).endedNotice}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={currentEventWaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center bg-[#25D366] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#050505] transition hover:bg-[#2EE472]"
                      >
                        {getVenueUi35(locale as LocaleCode).bookWhatsApp} · {CONTACT.whatsapp.number}
                      </a>
                      <Link
                        href={`${localePrefix(locale)}/events/tonight`}
                        className="inline-flex min-h-[44px] items-center justify-center border border-[#F6F1E7]/40 bg-[#141311] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#F6F1E7] transition hover:border-[#F6F1E7]"
                      >
                        {getVenueUi35(locale as LocaleCode).tabTonight}
                      </Link>
                      <Link
                        href={`${localePrefix(locale)}/vip-tables`}
                        className="inline-flex min-h-[44px] items-center justify-center border border-[#F6F1E7]/25 bg-[#141311] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#C2B9AA] transition hover:text-[#F6F1E7]"
                      >
                        {getVenueUi35(locale as LocaleCode).labelPrices}
                      </Link>
                    </div>
                  </div>
                )}

                {isAstonMadison ? (
                  <AstonMadisonQuickFacts
                    locale={locale as LocaleCode}
                    labels={{
                      summary: ss17.pricesLabel,
                      dress: ss17.dressCodeLabel,
                      age: ss17.targetLabel,
                      ageValue: `18+`,
                      address: ss17.addressLabel,
                    }}
                  />
                ) : (
                  <>
                    <div className="not-prose border-b border-[#050505] pb-4 text-left text-[#050505]">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#4A453E]">
                        {ss17.pricingEyebrow}
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505] sm:text-3xl">
                        {interpolateLayoutTpl(ss17.pricingHeadingTpl, { venue: venueName })}
                      </h2>
                      <p className="mt-2 font-sans text-sm leading-relaxed text-[#24201B] sm:text-base">
                        {localizedEventContent?.seoSummary || buildEventQuickAnswer({ locale, title, venueName, formattedDate, pricePhrase })}
                      </p>
                    </div>

                    <div className="not-prose grid grid-cols-1 divide-y divide-[#050505]/16 md:grid-cols-3 md:gap-6 md:divide-y-0">
                      <div className="py-3 text-[#050505]">
                        <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4A453E]">
                          {ss17.dressCodeLabel}
                        </h3>
                        <p className="mt-1 font-sans text-sm font-semibold text-[#050505]">
                          {stdDressLabel}
                        </p>
                      </div>
                      <div className="py-3 text-[#050505]">
                        <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4A453E]">
                          {ss17.targetLabel}
                        </h3>
                        <p className="mt-1 font-sans text-sm font-semibold text-[#050505]">
                          {eventBatchProfile?.minAge ?? 18}+
                        </p>
                      </div>
                      <div className="py-3 text-[#050505]">
                        <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4A453E]">
                          {ss17.addressLabel}
                        </h3>
                        <p className="mt-1 font-sans text-sm font-semibold text-[#050505]">
                          {stdFullAddress}
                        </p>
                      </div>
                    </div>
                  </>
                )}

                {(localizedEventContent || richContent) && (
                  <div>
                    {localizedEventContent ? (
                      <GoldEventContent localized={localizedEventContent} locale={locale} part="offers" />
                    ) : richContent ? (
                      <GoldEventContent data={richContent} locale={locale} part="offers" />
                    ) : null}
                  </div>
                )}

                {localizedEventContent?.bookingIntro && (
                  <section className="border border-[#050505] bg-[#FFFFFF] p-5 text-[#050505]" data-event-section="booking-intro">
                    <h3 className="font-display text-xl font-bold text-[#050505] sm:text-2xl">
                      {ss17.conciergeHeading}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#24201B] sm:text-base">
                      {localizedEventContent.bookingIntro}
                    </p>
                    <div className="not-prose mt-4 flex flex-col gap-3 bg-[#050505] p-3 sm:flex-row">
                      <a
                        href={localizedEventContent.affiliateUrl}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        data-analytics-source="event_intro_xceed"
                        className="flex min-h-[46px] flex-1 items-center justify-center bg-[#EAE3D5] px-5 py-3 text-center text-xs font-extrabold uppercase tracking-[0.12em] text-[#050505] transition-colors hover:bg-[#F6F1E7]"
                      >
                        {ss17.officialTicketsCta} →
                      </a>
                      <a
                        href={currentEventWaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-analytics-source="event_intro_whatsapp"
                        className="flex min-h-[46px] flex-1 items-center justify-center bg-[#25D366] px-5 py-3 text-center text-xs font-extrabold uppercase tracking-[0.12em] text-[#050505] transition-colors hover:bg-[#2EE472]"
                      >
                        WhatsApp {CONTACT.whatsapp.number}
                      </a>
                    </div>
                  </section>
                )}
              </div>

              {/* Plinto Notte #050505: Dettagli Ingresso, Biglietti & Modulo Prenotazione */}
              <aside id="booking" className="border border-[#050505] bg-[#050505] p-6 text-[#F6F1E7] lg:col-span-5 lg:sticky lg:top-24">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAE3D5]">
                  {isAstonMadison ? getAstonMadisonCopy(locale).event.h2_whatsapp : ss17.conciergeEyebrow}
                </p>
                <h2 className="mt-1 border-b border-[#F6F1E7]/15 pb-4 font-display text-2xl font-bold uppercase text-[#F6F1E7]">
                  {ss17.pricesLabel}
                </h2>

                <div className="my-5 space-y-3 text-sm tabular-nums">
                  <div className="flex items-baseline justify-between border border-[#F6F1E7]/14 bg-[#141311] px-4 py-3">
                    <span className="text-[#C2B9AA]">{eventText(locale, 'Entry', 'Ingresso', 'Entrada')}</span>
                    <span className="font-display text-2xl font-extrabold text-[#F6F1E7]">
                      {event.pricing.entry === null
                        ? eventText(locale, 'On request', 'Su richiesta', 'Sob consulta')
                        : event.pricing.entry === 0
                          ? eventText(locale, 'Free', 'Gratis', 'Grátis')
                          : formattedPrice}
                    </span>
                  </div>
                  {event.pricing.tableMinSpend && (
                    <div className="flex items-baseline justify-between border border-[#F6F1E7]/14 bg-[#141311] px-4 py-3">
                      <span className="text-[#C2B9AA]">{eventText(locale, 'Tables from', 'Tavoli VIP da', 'Mesas a partir de')}</span>
                      <span className="font-display text-2xl font-extrabold text-[#EAE3D5]">
                        {new Intl.NumberFormat(getIntlLocale(locale), { style: 'currency', currency: event.pricing.currency, maximumFractionDigits: 0 }).format(event.pricing.tableMinSpend)}
                      </span>
                    </div>
                  )}
                </div>

                {event.xceedUrl && (
                  <a
                    href={event.xceedUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="mb-4 flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#EAE3D5] px-6 py-3.5 font-sans text-xs font-extrabold uppercase tracking-[0.14em] text-[#050505] transition-colors hover:bg-[#F6F1E7]"
                  >
                    {ss17.officialTicketsCta} →
                  </a>
                )}

                <BookingForm
                  lang={locale}
                  prefilledDate={event.dateISO.split('T')[0]}
                  venueName={venueName}
                  eventName={title}
                />

                <div className="mt-5 border-t border-[#F6F1E7]/14 pt-4 text-xs">
                  <p className="font-mono uppercase tracking-wider text-[#C2B9AA]">{ss17.addressLabel}</p>
                  <p className="mt-1 font-bold text-[#F6F1E7]">{venueName}</p>
                  <p className="text-[#C2B9AA]">{stdFullAddress}</p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {isAstonMadison && (
          <AstonMadisonEventSection locale={locale as LocaleCode} part="whatsapp" />
        )}

        {/* CAPITOLO 06 · CARTA CALDA #F6F1E7: Condizioni Ufficiali & Domande Frequenti */}
        {isAstonMadison ? (
          <AstonMadisonEventSection locale={locale as LocaleCode} part="faq" />
        ) : (
          <section
            id={faqItems.length > 0 ? undefined : 'faq-evento-standard'}
            className="scroll-mt-24 w-full border-b border-[#050505] bg-[#F6F1E7] py-10 text-[#050505]"
          >
            <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6 lg:px-8">
              <div data-official-conditions>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#4A453E]">
                  {ss17.conditionsEyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505]">
                  {ss17.conditionsHeading}
                </h2>
                <ul className="mt-4 grid grid-cols-1 divide-y divide-[#050505]/15 border-y border-[#050505]/15 md:grid-cols-2 md:gap-x-8">
                  {ss17.regularConditions.map((cond) => (
                    <li key={cond} className="py-3.5 text-xs leading-relaxed text-[#050505] sm:text-sm">
                      {cond}
                    </li>
                  ))}
                </ul>
              </div>

              {faqItems.length > 0 ? (
                <div className="border-t border-[#050505]/20 pt-8">
                  {localizedEventContent ? (
                    <GoldEventContent localized={localizedEventContent} locale={locale} part="faqs" />
                  ) : richContent ? (
                    <GoldEventContent data={richContent} locale={locale} part="faqs" />
                  ) : null}
                </div>
              ) : (
                (() => {
                  const fbFaq = stdLayoutCopy.faqFallback;
                  const fallbackFaqs = [
                    {
                      q: interpolateLayoutTpl(fbFaq.q1Tpl, { venue: venueName }),
                      a: interpolateLayoutTpl(fbFaq.a1Tpl, { venue: venueName }),
                    },
                    {
                      q: interpolateLayoutTpl(fbFaq.q2Tpl, { venue: venueName }),
                      a: interpolateLayoutTpl(fbFaq.a2Tpl, { venue: venueName }),
                    },
                    {
                      q: interpolateLayoutTpl(ss17.regFaq3QTpl, { venue: venueName }),
                      a: interpolateLayoutTpl(ss17.regFaq3ATpl, { venue: venueName }),
                    },
                    {
                      q: interpolateLayoutTpl(ss17.regFaq4QTpl, { venue: venueName }),
                      a: interpolateLayoutTpl(ss17.regFaq4ATpl, { venue: venueName }),
                    },
                  ];
                  return (
                    <div className="border-t border-[#050505]/20 pt-8">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
                        {fbFaq.eyebrow}
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505]">
                        {interpolateLayoutTpl(fbFaq.headingTpl, { venue: venueName })}
                      </h2>
                      <div className="mt-4 divide-y divide-[#050505]/15 border-y border-[#050505]/15">
                        {fallbackFaqs.map((fq, idx) => (
                          <details key={fq.q} open={idx < 2} className="group py-4">
                            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 marker:hidden">
                              <h3 className="text-sm font-bold text-[#050505] sm:text-base">{fq.q}</h3>
                              <span className="font-mono text-xl font-bold text-[#050505] transition-transform group-open:rotate-45" aria-hidden="true">
                                +
                              </span>
                            </summary>
                            <p className="pt-2 text-sm leading-relaxed text-[#3D3830]">{fq.a}</p>
                          </details>
                        ))}
                      </div>
                    </div>
                  );
                })()
              )}
            </div>
          </section>
        )}

        {/* CAPITOLO 07 · SEZIONE CONCIERGE & TRASPARENZA ALLA FINE, DOPO LE DOMANDE FREQUENTI */}
        {!isAstonMadison && (
        <EventConciergeEndSection
          locale={locale}
          venueName={venueName}
          conciergeWhatsAppHref={currentEventWaHref}
          mode="reservation"
        />
        )}

        {/* CAPITOLO 08 · NOTTE #050505: Mappa Venue & Eventi Correlati */}
        {isAstonMadison ? (
          <AstonMadisonEventSection locale={locale as LocaleCode} part="map" />
        ) : (
          <div id="mappa-locale-standard" className="mx-auto w-full max-w-5xl space-y-12 px-4 pt-10 sm:px-6 lg:px-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#F6F1E7]">
                {interpolateLayoutTpl(ss17.mapHeadingTpl, { venue: venueName })}
              </h2>
              <p className="mt-1 text-sm text-[#C2B9AA]">
                {venueName} · {stdFullAddress} · {formattedDate}
              </p>
              <div className="mt-4">
                <EventVenueMap
                  id={`dated-venue-map-${event.id}`}
                  mapUrl={`https://www.google.com/maps?q=${encodeURIComponent(`${venueName} ${stdFullAddress}`)}&output=embed`}
                  labels={{
                    loadMap: stdMapCopy.loadMap,
                    mapTitle: stdMapCopy.mapTitle.replace('{venue}', venueName),
                    privacyLoadNotice: stdMapCopy.privacyLoadNotice,
                  }}
                />
              </div>
            </div>

            <MoreVenueEvents items={moreVenueEvents} locale={locale} venueName={venueName} />
          </div>
        )}

        {/* Discovery gallery: editorial and partner event inventory. */}
        {discoveryEvents.length > 0 && (
          <section className="border-t border-[#F6F1E7]/10 py-14">
            <div>
              <div className="mx-auto mb-6 flex max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <h2 className="font-display text-2xl font-bold text-[#F6F1E7]">
                  {ss17.relatedHeading}
                </h2>
                <Link href={`${localePrefix(locale)}/events`} className="whitespace-nowrap font-mono text-xs font-bold uppercase tracking-wider text-[#EAE3D5] hover:underline">
                  {eventText(locale, 'See all', 'Vedi tutti', 'Ver todos')} →
                </Link>
              </div>
              <EventsCarousel items={discoveryEvents} lang={locale} />
            </div>
          </section>
        )}
        {!isAstonMadison && <EventMoneyPillarsStrip locale={locale} />}
        {!isAstonMadison && (
        <section id="club-consigliati" className="scroll-mt-24 mx-auto w-full min-w-0 max-w-5xl space-y-12 border-t border-[#F6F1E7]/14 px-4 py-14 sm:px-6 lg:px-8">
          <VipQuoteCalculator locale={locale} />
          <PrioritySixShowcase locale={locale} />
        </section>
        )}
        <SeoAuthorityHub lang={locale as LocaleCode} pageKey={`/events/${slug}`} pagePath={`${localePrefix(locale)}/events/${slug}`} />
      </main>
    </>
  );
}
