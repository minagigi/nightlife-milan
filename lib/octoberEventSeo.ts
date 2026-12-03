import { getLocalizedEventSlug35, localizeInternalHref } from '@/lib/i18n/localizedSlugs35';
import { getLocalizedDir35 } from '@/lib/i18n/dirTokens35';
import type { Metadata } from 'next';
import { getLocaleDef, indexedLocaleCodes, localePrefix, type LocaleCode } from '@/lib/i18n/locales';
import { getOctoberEventCopy, getOctoberHubCopy, getOctoberEventSlug } from '@/lib/october-events/copy';
import type { OctoberEventRecord, OctoberEventCopy } from '@/lib/october-events/types';
import { readOctoberEventCopy } from '@/lib/octoberEditorial';
import { getRaConditionTexts } from '@/lib/october-events/raConditionsAdapter';
import { buildSeoEventImagePack } from '@/lib/seoEventImages';
import { classifyInventoryEvent, usesStrictVenueGallery } from '@/lib/regularNights';
import { isBookingOnlyInventoryNight } from '@/lib/regularNightEventCopy';

const BASE_URL = 'https://nightlifemilan.com';

export function octoberEventCanonical(event: OctoberEventRecord, locale: LocaleCode): string {
  return `${BASE_URL}${localePrefix(locale)}/${getLocalizedDir35('events', locale)}/${getLocalizedEventSlug35(getOctoberEventSlug(event), locale)}`;
}

export function formatOctoberEventDate(locale: LocaleCode, startISO: string): string {
  return new Intl.DateTimeFormat(getLocaleDef(locale)?.hreflang || locale, {
    timeZone: 'Europe/Rome', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  }).format(new Date(startISO));
}

export function formatOctoberEventTime(locale: LocaleCode, startISO: string, endISO: string | null): string | null {
  const formatter = new Intl.DateTimeFormat(getLocaleDef(locale)?.hreflang || locale, {
    timeZone: 'Europe/Rome', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  });
  const start = formatter.format(new Date(startISO));
  return endISO ? `${start}–${formatter.format(new Date(endISO))}` : start;
}

function assertMetadata(copy: ReturnType<typeof getOctoberEventCopy>, event: OctoberEventRecord): void {
  if (copy.metaTitle.length > 62) throw new Error(`October meta title exceeds 62 characters: ${event.id}/${copy.locale}`);
  if (copy.metaDescription.length > 158) throw new Error(`October meta description exceeds 158 characters: ${event.id}/${copy.locale}`);
}

export async function octoberEventMetadata(event: OctoberEventRecord, locale: LocaleCode): Promise<Metadata> {
  const copy = await readOctoberEventCopy(event, locale);
  assertMetadata(copy, event);
  const canonical = octoberEventCanonical(event, locale);
  const languages = Object.fromEntries([
    ...indexedLocaleCodes.map((code) => [
      getLocaleDef(code)!.hreflang,
      octoberEventCanonical(event, code),
    ]),
    ['x-default', octoberEventCanonical(event, 'en')],
  ]);
  const image = `${BASE_URL}${event.image.src}`;
  return {
    title: { absolute: copy.metaTitle },
    description: copy.metaDescription,
    alternates: { canonical, languages },
    robots: { index: true, follow: true },
    openGraph: {
      type: 'website', title: copy.metaTitle, description: copy.metaDescription, url: canonical,
      locale: getLocaleDef(locale)?.ogLocale, siteName: 'Nightlife Milan',
      images: [{ url: image, width: event.image.width, height: event.image.height, alt: copy.imageAlt }],
    },
    twitter: { card: 'summary_large_image', title: copy.metaTitle, description: copy.metaDescription, images: [image] },
  };
}

export function buildOctoberEventGraph(event: OctoberEventRecord, locale: LocaleCode, copy:OctoberEventCopy=getOctoberEventCopy(event,locale)) {
  const canonical = octoberEventCanonical(event, locale);
  const eventId = `${canonical}#event`;
  const pageId = `${canonical}#webpage`;
  const eventSlug = getOctoberEventSlug(event);
  const seoPack = buildSeoEventImagePack({
    locale,
    eventSlug,
    venueName: event.venue.name,
    music: event.genres.length > 0 ? event.genres.join(', ') : undefined,
    dressCode: event.dressCode || undefined,
    h1: copy.title,
    h2List: [copy.headings.overview, copy.headings.booking, copy.headings.faq],
    h3List: copy.sections.slice(0, 4).map((s) => s.heading),
    posterSrc: event.image.src,
    isHalloween: eventSlug.includes('halloween') || event.id.includes('halloween'),
    strictVenue: usesStrictVenueGallery(classifyInventoryEvent(event), event.venue.id),
  });
  const venueAddress = event.venue.addressStatus==='source_conflict'?undefined:event.venue.structuredAddress;
  const ticketRows = event.affiliateStatus === 'verified' && event.affiliateUrl
    ? event.offers.filter((offer) => offer.category === 'ticket' && !offer.audience && offer.availability === 'available' && offer.price !== null && offer.url === event.affiliateUrl)
    : event.offers.filter((offer) => offer.category === 'ticket' && !offer.audience && offer.availability === 'available' && offer.price !== null);
  // Serate regolari solo su prenotazione: non vendiamo biglietti, quindi nessun Offer nostro.
  const bookingOnly = isBookingOnlyInventoryNight(event);
  const offerRows = bookingOnly ? [] : ticketRows;
  const isEventNode = offerRows.length > 0 || (bookingOnly && ticketRows.length > 0 && Boolean(venueAddress));
  const computedEndISO = event.endISO
    || (Number.isFinite(Date.parse(event.startISO)) ? new Date(Date.parse(event.startISO) + 5 * 3600 * 1000).toISOString() : undefined);
  const isPastOctoberEvent = Number.isFinite(Date.parse(computedEndISO || event.startISO))
    && Date.parse(computedEndISO || event.startISO) < Date.now();
  const inLang = getLocaleDef(locale)?.hreflang || locale;
  const fullDesc = [copy.summary, ...getRaConditionTexts(locale, event.admissionConditions || [])].join(' ');
  const primaryEntityId = isEventNode ? eventId : `${canonical}#service`;
  const primaryEntityNode: Record<string, unknown> = isEventNode
    ? {
        '@type': event.schemaType || 'MusicEvent',
        '@id': eventId,
        url: canonical,
        name: copy.title,
        description: fullDesc,
        inLanguage: inLang,
        startDate: event.startTimeKnown === false ? event.startISO.slice(0, 10) : event.startISO,
        ...(computedEndISO ? { endDate: computedEndISO } : {}),
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        organizer: { '@type': 'Organization', name: 'Nightlife Milan', url: BASE_URL },
        image: [`${BASE_URL}${event.image.src}`],
        location: {
          '@type': 'Place',
          name: event.venue.name,
          ...(venueAddress ? { address: { '@type': 'PostalAddress', ...venueAddress } } : {}),
          ...(venueAddress && event.venue.latitude !== null && event.venue.longitude !== null
            ? { geo: { '@type': 'GeoCoordinates', latitude: event.venue.latitude, longitude: event.venue.longitude } }
            : {}),
        },
        performer: event.performers.length
          ? event.performers.map((performer) => ({ '@type': 'PerformingGroup', name: performer.name }))
          : [{ '@type': 'PerformingGroup', name: `${event.venue.name} Resident DJs` }],
        ...(offerRows.length
          ? {
              offers: offerRows.map((offer) => ({
                '@type': 'Offer',
                name: offer.name,
                price: offer.price,
                priceCurrency: 'EUR',
                availability: isPastOctoberEvent ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock',
                validFrom: '2026-09-01T00:00:00+02:00',
                url: (event.affiliateStatus === 'verified' && event.affiliateUrl ? offer.url : null) || canonical,
              })),
            }
          : {}),
        mainEntityOfPage: { '@id': pageId },
      }
    : {
        '@type': 'Service',
        '@id': primaryEntityId,
        url: canonical,
        name: copy.title,
        description: fullDesc,
        inLanguage: inLang,
        image: [`${BASE_URL}${event.image.src}`],
        provider: { '@type': 'Organization', name: 'Nightlife Milan', url: BASE_URL },
        areaServed: { '@type': 'City', name: venueAddress?.addressLocality || 'Milano' },
        mainEntityOfPage: { '@id': pageId },
      };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      primaryEntityNode,
      { '@type': 'WebPage', '@id': pageId, url: canonical, name: copy.metaTitle, description: copy.metaDescription, inLanguage: inLang, mainEntity: { '@id': primaryEntityId } },
      { '@type': 'FAQPage', '@id': `${canonical}#faq`, inLanguage: getLocaleDef(locale)?.hreflang || locale, mainEntity: copy.faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
      { '@type': 'BreadcrumbList', '@id': `${canonical}#breadcrumb`, itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Nightlife Milan', item: `${BASE_URL}${localePrefix(locale) || '/'}` },
        { '@type': 'ListItem', position: 2, name: getOctoberHubCopy(locale).labels.heading, item: `${BASE_URL}${localizeInternalHref(`${localePrefix(locale)}/events/october-2026`, locale)}` },
        { '@type': 'ListItem', position: 3, name: copy.title, item: canonical },
      ] },
      ...seoPack.schemaImages,
    ],
  };
}
