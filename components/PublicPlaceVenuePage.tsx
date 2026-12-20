import Image from 'next/image';
import Link from '@/components/LocalizedLink';
import { ArrowLeft, Calendar, MapPin, Train } from 'lucide-react';
import EventVenueMap from '@/components/EventVenueMap';
import TasteMotionLayer from '@/components/TasteMotionLayer';
import { localePrefix, canonicalPageUrl, type LocaleCode } from '@/lib/i18n/locales';
import { getLocalizedVenueSlug35, isKnownActiveVenueSlug } from '@/lib/i18n/localizedSlugs35';
import { getLocalizedDir35 } from '@/lib/i18n/dirTokens35';
import { getEventVenueCopy } from '@/lib/i18n/eventVenueCopy';
import { getPublicPlaceCopy35, isPlaceholderNyeText } from '@/lib/i18n/publicPlace35';
import { getLocalizedText } from '@/lib/seo';
import { imageRightsFields } from '@/lib/imageLicense';
import { getCapodannoEventForClub } from '@/lib/capodannoEvents';
import { capodannoEventPath } from '@/lib/capodanno/routes';
import { getVenueAuthoritySpec, buildCityQualifiedVenueH1, getRelatedNearbyVenues } from '@/lib/venueAuthority33';
import { getEnhancedVenueGallery } from '@/lib/venueDossiers35';
import { isTemporarilyHiddenVenueId } from '@/lib/temporarilyHiddenVenues';
import type { Venue } from '@/lib/types';

/**
 * Scheda di un luogo pubblico (piazza, castello, parco) — venue.isPublicPlace === true.
 * Niente tavoli VIP, listini, minimum spend, bottiglie, pacchetti, feste private, prenotazioni
 * né offerte/priceRange nel JSON-LD: solo hero, descrizione, foto, come arrivare, Capodanno in piazza,
 * locali consigliati della stessa zona e mappa. Tutti i dati arrivano dai record esistenti.
 */

const NYE_UNCONFIRMED_RE = /(\bnot\b|\bno\b)[^.]*\bconfirmed\b|confirmed yet/i;

/** true se il record del luogo dice che il programma di Capodanno non è ancora confermato. */
function venueSaysNyeUnconfirmed(venue: Venue, soundEn?: string): boolean {
  const texts = [soundEn, venue.localizedContent.description.en, venue.localizedContent.insiderTip?.en];
  return texts.some((text) =>
    (text || '')
      .split(/(?<=[.!?])\s+/)
      .some((sentence) => /new year|31 december/i.test(sentence) && NYE_UNCONFIRMED_RE.test(sentence)),
  );
}

export function getPublicPlaceNearbyVenues(venue: Venue, allVenues: readonly Venue[], limit = 6) {
  const sameZone = allVenues.filter(
    (candidate) =>
      candidate.id !== venue.id &&
      candidate.zone === venue.zone &&
      !candidate.isPublicPlace &&
      !isTemporarilyHiddenVenueId(candidate.id) &&
      isKnownActiveVenueSlug(candidate.slugs.en),
  );
  return getRelatedNearbyVenues(venue, sameZone, limit);
}

export function buildPublicPlaceSchema(venue: Venue, locale: string, canonicalUrl: string, name: string, description: string, hasMapUrl: string) {
  const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
  const image = venue.image || venue.gallery?.[0];
  const absImage = image ? (image.startsWith('http') ? image : `${baseUrl}${image}`) : null;
  const fallbackRights = imageRightsFields(locale);
  const creditAuthor = venue.credito?.autore?.trim() || '';
  const creditLicense = venue.credito?.licenza?.trim() || '';
  return {
    '@context': 'https://schema.org',
    '@type': 'Place',
    '@id': `${canonicalUrl}#place`,
    name,
    description,
    url: canonicalUrl,
    ...(absImage
      ? {
          image: venue.credito && creditAuthor
            ? {
                '@type': 'ImageObject',
                url: absImage,
                contentUrl: absImage,
                license: venue.credito.licenzaUrl?.trim() || fallbackRights.license,
                acquireLicensePage: venue.credito.fonteUrl?.trim() || fallbackRights.acquireLicensePage,
                copyrightNotice: creditLicense
                  ? `© ${creditAuthor} (${creditLicense})`
                  : `© ${creditAuthor}`,
                creditText: creditLicense
                  ? `${creditAuthor}, ${creditLicense}, Wikimedia Commons`
                  : `${creditAuthor}, Wikimedia Commons`,
                creator: { '@type': 'Person', name: creditAuthor },
              }
            : {
                '@type': 'ImageObject',
                url: absImage,
                contentUrl: absImage,
                ...fallbackRights,
              },
        }
      : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: venue.address.streetAddress,
      addressLocality: venue.address.addressLocality,
      postalCode: venue.address.postalCode,
      ...(venue.address.addressRegion ? { addressRegion: venue.address.addressRegion } : {}),
      addressCountry: venue.address.addressCountry,
    },
    ...(venue.coordinates?.latitude
      ? { geo: { '@type': 'GeoCoordinates', latitude: venue.coordinates.latitude, longitude: venue.coordinates.longitude } }
      : {}),
    hasMap: hasMapUrl,
    isAccessibleForFree: true,
    publicAccess: true,
    inLanguage: locale,
  };
}

const CREDITO_COPY: Record<string, { foto: string; modificata: string }> = {
  it: { foto: 'Foto', modificata: 'ritagliata' },
  en: { foto: 'Photo', modificata: 'cropped' },
  de: { foto: 'Foto', modificata: 'zugeschnitten' },
  fr: { foto: 'Photo', modificata: 'recadrée' },
  es: { foto: 'Foto', modificata: 'recortada' },
};

/** Didascalia del credito della cover (foto di terzi con licenza che chiede l'attribuzione). */
function CreditoCover({ venue, locale }: { venue: Venue; locale: string }) {
  const c = venue.credito;
  if (!c) return null;
  const copy = CREDITO_COPY[locale] || CREDITO_COPY.en;
  return (
    <p data-credito-cover="true" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 text-xs text-[#A39B8D] leading-snug">
      {copy.foto}:{' '}
      <a href={c.fonteUrl} target="_blank" rel="noopener nofollow" className="underline hover:text-[#EAE3D5]">
        {c.autore}
      </a>
      ,{' '}
      <a href={c.licenzaUrl} target="_blank" rel="noopener license nofollow" className="underline hover:text-[#EAE3D5]">
        {c.licenza}
      </a>
      , Wikimedia Commons{c.modificata ? `, ${copy.modificata}` : ''}
    </p>
  );
}

type Props = {
  venue: Venue;
  locale: string;
  allVenues: readonly Venue[];
  backLabel: string;
};

export default function PublicPlaceVenuePage({ venue, locale, allVenues, backLabel }: Props) {
  const locCode = (locale as LocaleCode) || 'en';
  const copy = getPublicPlaceCopy35(locale);
  const mapCopy = getEventVenueCopy(locCode);
  const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
  const lp = localePrefix(locale);
  const clubsDir = getLocalizedDir35('clubs', locale);
  const currentSlug = getLocalizedVenueSlug35(venue.id, locCode);
  const canonicalUrl = `${baseUrl}${lp}/${clubsDir}/${currentSlug}`;

  const name = getLocalizedText(venue.localizedContent.name, locale);
  const h1 = buildCityQualifiedVenueH1(venue, locale, name);
  const description = getLocalizedText(venue.localizedContent.description, locale).replace(/[—–]/g, ' - ');
  const spec = getVenueAuthoritySpec(venue.id);
  const neighborhood = locale === 'it' ? spec?.neighborhoodIt : spec?.neighborhoodEn;
  const transport = locale === 'it' ? spec?.metroIt : spec?.metroEn;
  const locality = venue.address.addressLocality || 'Milano';
  const fullAddress = `${venue.address.streetAddress}, ${venue.address.postalCode} ${locality}`;

  const image = venue.image || venue.gallery?.[0] || '/images/milan-nightclub-luxury-vip-champagne.webp';
  const enhancedGallery = getEnhancedVenueGallery(venue);
  const rawGallery = enhancedGallery.filter((g) => g !== image);
  const gallery = rawGallery.length >= 4 ? rawGallery : enhancedGallery;
  // Galleria fatta della sola cover: non si ripete la foto (le piazze con il solo credito della cover).
  const showGallery = gallery.some((g) => g !== image);
  const altBase = getLocalizedText(venue.localizedContent.altTextImg, locale) || name;

  const lat = venue.coordinates?.latitude;
  const lng = venue.coordinates?.longitude;
  const hasMapUrl = lat
    ? `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} ${fullAddress}`)}`;
  const embedMapUrl = lat
    ? `https://www.google.com/maps?q=${lat},${lng}&output=embed`
    : `https://www.google.com/maps?q=${encodeURIComponent(`${name} ${fullAddress}`)}&output=embed`;

  const capEvent = getCapodannoEventForClub(venue.slugs.en, name);
  const showNye = Boolean(capEvent && !capEvent.closedForNye);
  const nyeConfirmed = Boolean(
    capEvent && !isPlaceholderNyeText(capEvent.hours) && !venueSaysNyeUnconfirmed(venue, spec?.soundEn),
  );
  const nyeHref = capEvent ? capodannoEventPath(capEvent.slug, locCode) : '';

  const nearby = getPublicPlaceNearbyVenues(venue, allVenues, 6);

  const placeLd = buildPublicPlaceSchema(venue, locale, canonicalUrl, name, description, hasMapUrl);
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalPageUrl(baseUrl, locale, '') },
      { '@type': 'ListItem', position: 2, name: h1, item: canonicalUrl },
    ],
  };

  return (
    <main
      className="taste-pillar-root bg-[#050505] min-h-screen text-[#F6F1E7] font-sans pb-20"
      data-public-place="true"
    >
      <TasteMotionLayer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(placeLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <section className="relative w-full min-h-[540px] lg:h-[68vh] lg:min-h-[560px] flex items-end pt-10 pb-14">
        <div data-hero-backdrop="true" data-no-lightbox="true" className="absolute inset-0 z-0">
          <Image src={image} alt={altBase} fill unoptimized quality={92} sizes="100vw" className="object-cover" priority />
          <div className="taste-hero-scrim absolute inset-0" />
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <Link href={lp || '/'} className="inline-flex items-center text-[#EAE3D5] hover:text-[#25D366] transition-colors text-sm font-semibold min-h-[44px]">
              <ArrowLeft className="w-4 h-4 mr-2" />
              {backLabel}
            </Link>
          </nav>
          <div className="max-w-3xl" data-taste-reveal>
            <h1 className="font-display font-extrabold text-[#F6F1E7] mb-4 m-0">{h1}</h1>
            {neighborhood && (
              <p className="text-lg md:text-2xl text-[#EAE3D5] font-light mb-4">{neighborhood}</p>
            )}
            <span className="px-3 py-1 bg-[#141311] text-[#EAE3D5] text-sm font-medium inline-flex items-center">
              <MapPin className="w-4 h-4 mr-1.5" />
              {copy.categoryLabel}
            </span>
          </div>
        </div>
      </section>
      <CreditoCover venue={venue} locale={locale} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
        <section data-taste-reveal>
          <p className="text-lg text-[#EAE3D5] leading-relaxed font-light">{description}</p>
        </section>

        <section id="come-arrivare" className="p-6 sm:p-8 bg-[#0B0A09] scroll-mt-24" data-taste-reveal>
          <h2 className="text-2xl font-display font-bold text-[#F6F1E7] mb-5 flex items-center gap-2.5">
            <Train className="w-6 h-6 text-[#25D366]" />
            {copy.gettingThereHeading}
          </h2>
          <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 m-0 text-[15px]">
            <div className="min-w-0">
              <dt className="text-sm font-semibold text-[#C2B9AA] mb-1.5">{mapCopy.address}</dt>
              <dd className="text-[#F6F1E7] m-0">{fullAddress}</dd>
            </div>
            {lat && (
              <div className="min-w-0">
                <dt className="text-sm font-semibold text-[#C2B9AA] mb-1.5">{copy.coordinatesLabel}</dt>
                <dd className="text-[#F6F1E7] m-0 tabular-nums">
                  {lat}, {lng}
                </dd>
              </div>
            )}
            {transport && (
              <div className="min-w-0">
                <dt className="text-sm font-semibold text-[#C2B9AA] mb-1.5">{copy.transportLabel}</dt>
                <dd className="text-[#F6F1E7] m-0">{transport}</dd>
              </div>
            )}
          </dl>
          <a href={hasMapUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm text-[#25D366] hover:underline">
            {copy.openInMaps} ↗
          </a>
        </section>

        {showNye && capEvent && (
          <section id="capodanno-in-piazza" className="p-6 sm:p-8 bg-[#F6F1E7] text-[#050505] scroll-mt-24" data-taste-reveal>
            <h2 className="text-xl md:text-2xl font-display font-bold text-[#050505] mb-4 flex items-center gap-2.5">
              <Calendar className="w-6 h-6" />
              {copy.nyeHeading}
            </h2>
            {nyeConfirmed ? (
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 m-0 mb-6 text-[15px]">
                <div>
                  <dt className="text-sm font-semibold text-[#3B362E] mb-1">{copy.nyeHoursLabel}</dt>
                  <dd className="m-0 font-semibold tabular-nums">{capEvent.hours}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-[#3B362E] mb-1">{copy.nyeStatusLabel}</dt>
                  <dd className="m-0 font-semibold">{copy.nyeStatusConfirmed}</dd>
                </div>
              </dl>
            ) : (
              <p className="text-[15px] text-[#1F1C18] leading-relaxed mb-6">{copy.nyeToBeAnnounced}</p>
            )}
            <Link href={nyeHref} locale={locCode} className="taste-btn-dark text-sm">
              {copy.nyeEventLink} →
            </Link>
          </section>
        )}

        {showGallery && (
        <section className="min-w-0">
          <h2 className="text-2xl font-serif font-bold text-white mb-6" data-taste-reveal>
            {name}: {copy.photosLabel}
          </h2>
          <div data-venue-gallery="true" className="grid grid-cols-2 gap-3" data-taste-stagger>
            {gallery.map((src, i) => (
              <div key={src} className="relative aspect-[4/5] w-full overflow-hidden bg-[#0B0A09]">
                <Image
                  src={src}
                  alt={`${altBase} (${i + 1})`}
                  fill
                  unoptimized
                  quality={92}
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 40vw"
                />
              </div>
            ))}
          </div>
        </section>
        )}

        <section id="map-directions" className="scroll-mt-24">
          <h2 className="font-serif text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#25D366]" />
            {mapCopy.mapTitle.replace('{venue}', name)}
          </h2>
          <EventVenueMap
            id={`public-place-map-${venue.id}`}
            mapUrl={embedMapUrl}
            labels={{
              loadMap: mapCopy.loadMap,
              mapTitle: mapCopy.mapTitle.replace('{venue}', name),
              privacyLoadNotice: mapCopy.privacyLoadNotice,
            }}
          />
        </section>

        {nearby.length > 0 && (
          <section id="dintorni" className="pt-8 border-t border-white/10 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-6">{copy.nearbyHeading}</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 list-none p-0 m-0" data-taste-stagger>
              {nearby.map(({ venue: near, distanceLabel }) => {
                const nearName = getLocalizedText(near.localizedContent.name, locale);
                const nearHref = `${lp}/${clubsDir}/${getLocalizedVenueSlug35(near.id, locCode)}`;
                return (
                  <li key={near.id}>
                    <Link
                      href={nearHref}
                      prefetch={false}
                      className="group block h-full border border-[#F6F1E7]/14 bg-[#0B0A09] hover:border-[#EAE3D5]/45 transition-colors p-5"
                    >
                      <span className="block font-serif text-lg font-bold text-[#F6F1E7] group-hover:text-[#25D366] transition-colors mb-1.5">
                        {nearName} ↗
                      </span>
                      <span className="block text-sm text-[#EAE3D5]">{near.address.streetAddress}</span>
                      <span className="block mt-1 font-mono text-xs font-bold text-[#25D366]">{distanceLabel}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
