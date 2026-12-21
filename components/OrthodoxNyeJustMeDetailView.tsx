import Image from 'next/image';
import Link from '@/components/LocalizedLink';
import EventVenueMap from '@/components/EventVenueMap';
import BnplPaymentStrip from '@/components/BnplPaymentStrip';
import EventConciergeEndSection from '@/components/EventConciergeEndSection';
import EventImagesCarousel2s from '@/components/EventImagesCarousel2s';
import VerifiedClientReviewsSection from '@/components/VerifiedClientReviewsSection';
import CapodannoOfficialPricingTable from '@/components/single-pass/CapodannoOfficialPricingTable';
import SinglePassEventReferralSection from '@/components/single-pass/SinglePassEventReferralSection';
import SinglePassVenueModule from '@/components/single-pass/SinglePassVenueModule';
import SeoAuthorityHub from '@/components/SeoAuthorityHub';
import { SITE_CONTACT } from '@/config/contact';
import { getCapodannoMasterSeo35 } from '@/lib/capodanno/capodannoMasterSeo35';
import { getStructuredOfficialVenuePricing35 } from '@/lib/capodanno/officialVenuePricing35';
import { getPaymentTerms35 } from '@/lib/capodanno/paymentTerms35';
import { capodannoPath } from '@/lib/capodanno/routes';
import { getConciergeBookingUrl } from '@/lib/conciergeBooking';
import { getLocalizedDir35 } from '@/lib/i18n/dirTokens35';
import { getEventLayoutSectionsCopy35, interpolateLayoutTpl } from '@/lib/i18n/eventLayoutSections35';
import { getEventVenueCopy } from '@/lib/i18n/eventVenueCopy';
import { localePrefix, type LocaleCode } from '@/lib/i18n/locales';
import { imageRightsFields } from '@/lib/imageLicense';
import { getScarcityAndChatCopy } from '@/lib/i18n/scarcityAndChatCopy';
import {
  getOrthodoxNyeJustMeContent,
  ORTHODOX_NYE_JUSTME_GOLD_MENU_SRC,
  ORTHODOX_NYE_JUSTME_POSTER_SRC,
  ORTHODOX_NYE_JUSTME_SILVER_MENU_SRC,
  ORTHODOX_NYE_JUSTME_VENUE,
  orthodoxNyeJustMePath,
} from '@/lib/orthodox-nye/justme35';
import { buildSeoEventImagePack } from '@/lib/seoEventImages';
import { resolveSinglePassReferralForSpecialVenue } from '@/lib/single-pass/eventReferralAnchor';

function safeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export default function OrthodoxNyeJustMeDetailView({ locale }: { locale: string }) {
  const loc = (locale || 'en') as LocaleCode;
  const c = getOrthodoxNyeJustMeContent(loc);
  const paymentTerms = getPaymentTerms35(loc);
  const scarcity = getScarcityAndChatCopy(loc);
  const venueMapCopy = getEventVenueCopy(loc);
  const prefix = localePrefix(loc);
  const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';

  const eventsDir = getLocalizedDir35('events', loc);
  const eventsHubHref = `${prefix}/${eventsDir}`;
  const specialEventsHref = `${prefix}/${eventsDir}/special`;
  const canonicalPath = orthodoxNyeJustMePath(loc);
  const fullCanonicalUrl = `${baseUrl}${canonicalPath}`;

  const whatsappGeneralHref = getConciergeBookingUrl(
    loc,
    `${c.whatsappContext} · VIP Privé / Dinner Info`,
    fullCanonicalUrl,
  );
  const whatsappVipHref = getConciergeBookingUrl(
    loc,
    `${c.whatsappContext} · VIP Privé Bottle Table Request`,
    fullCanonicalUrl,
  );
  const structuredPricing = getStructuredOfficialVenuePricing35(
    'orthodox-new-year-justme-milan-2027',
    loc,
  );
  const layoutCopy = getEventLayoutSectionsCopy35(loc);
  const s17 = layoutCopy.s17;
  const masterSeo = getCapodannoMasterSeo35(loc);
  const orthodoxSinglePassReferral = resolveSinglePassReferralForSpecialVenue(
    'justme-orthodox',
    loc,
  );

  const imagePack = buildSeoEventImagePack({
    locale: loc,
    eventSlug: 'capodanno-ortodosso-justme-milano-2027',
    venueName: `${ORTHODOX_NYE_JUSTME_VENUE.name} (${ORTHODOX_NYE_JUSTME_VENUE.district})`,
    h1: c.h1,
    h2List: [c.menusHeading, c.ticketsHeading, c.contestHeading],
    h3List: [c.silverMenuTitle, c.goldMenuTitle, c.logisticsHeading],
    categorySlug: 'special',
    music: 'House · Hip-Hop · International Hits · DJ Nazar Radchuk',
    dressCode: c.ageDressBadge,
    posterSrc: ORTHODOX_NYE_JUSTME_POSTER_SRC,
    customAssetKeys: [
      'just-me-milano-torre-branca-01',
      'just-me-milano-cena-01',
      'just-me-milano-prive-01',
      'just-me-milano-party-01',
    ],
    shotLabels: c.shotLabels,
  });

  const tocLabelById = new Map(c.tocItems.map((it) => [it.id, it.label]));
  const orderedTocItems = [
    { id: 'galleria-seo-flow', label: masterSeo.tocPhotos, primary: true },
    { id: 'menus', label: tocLabelById.get('menus') || c.menusHeading },
    { id: 'overview', label: tocLabelById.get('overview') || c.overviewHeading },
    { id: 'recensioni-clienti', label: layoutCopy.reviews.tocLabel },
    { id: 'tickets-vip', label: tocLabelById.get('tickets-vip') || c.ticketsHeading, accent: true },
    ...(orthodoxSinglePassReferral
      ? [{ id: 'single-pass-dedicato', label: layoutCopy.singlePass.tocLabel }]
      : []),
    { id: 'payment-terms', label: tocLabelById.get('payment-terms') || paymentTerms.tocLabel },
    { id: 'faq', label: tocLabelById.get('faq') || c.faqHeading },
    { id: 'servizio-concierge', label: layoutCopy.concierge.tocLabel },
    { id: 'venue-map', label: tocLabelById.get('venue-map') || c.mapHeading },
  ];

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: c.breadcrumbHome, item: `${baseUrl}${prefix || '/'}` },
      { '@type': 'ListItem', position: 2, name: c.breadcrumbEvents, item: `${baseUrl}${eventsHubHref}` },
      { '@type': 'ListItem', position: 3, name: c.breadcrumbSpecial, item: `${baseUrl}${specialEventsHref}` },
      { '@type': 'ListItem', position: 4, name: c.h1, item: fullCanonicalUrl },
    ],
  };

  const eventJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: c.h1,
    description: c.description,
    url: fullCanonicalUrl,
    startDate: '2027-01-13T19:30:00+01:00',
    endDate: '2027-01-14T05:00:00+01:00',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    image: [
      ...imagePack.schemaImages,
      {
        '@type': 'ImageObject',
        url: `${baseUrl}${ORTHODOX_NYE_JUSTME_SILVER_MENU_SRC}`,
        contentUrl: `${baseUrl}${ORTHODOX_NYE_JUSTME_SILVER_MENU_SRC}`,
        name: c.silverMenuAlt,
        caption: c.silverMenuAlt,
        width: 1080,
        height: 1350,
        ...imageRightsFields(loc),
      },
      {
        '@type': 'ImageObject',
        url: `${baseUrl}${ORTHODOX_NYE_JUSTME_GOLD_MENU_SRC}`,
        contentUrl: `${baseUrl}${ORTHODOX_NYE_JUSTME_GOLD_MENU_SRC}`,
        name: c.goldMenuAlt,
        caption: c.goldMenuAlt,
        width: 1080,
        height: 1350,
        ...imageRightsFields(loc),
      },
    ],
    location: {
      '@type': 'Place',
      name: ORTHODOX_NYE_JUSTME_VENUE.name,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Viale Luigi Camoens, 2',
        addressLocality: 'Milano',
        postalCode: '20121',
        addressRegion: 'MI',
        addressCountry: 'IT',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: ORTHODOX_NYE_JUSTME_VENUE.latitude,
        longitude: ORTHODOX_NYE_JUSTME_VENUE.longitude,
      },
    },
    performer: [
      {
        '@type': 'Person',
        name: 'DJ Nazar Radchuk',
      },
    ],
    organizer: {
      '@type': 'Organization',
      name: 'Nightlife Milan',
      url: baseUrl,
      sameAs: ['https://wa.me/393519127047'],
    },
    offers: {
      '@type': 'AggregateOffer',
      url: `${fullCanonicalUrl}#official-tickets-ecommerce`,
      priceCurrency: 'EUR',
      lowPrice: 20,
      highPrice: 80,
      offerCount: 3,
      availability: 'https://schema.org/InStock',
      validFrom: '2026-11-15T00:00:00+01:00',
      offers: [
        {
          '@type': 'Offer',
          name: 'Club + 1 Drink (from 23:30)',
          price: 20,
          priceCurrency: 'EUR',
          availability: 'https://schema.org/InStock',
          validFrom: '2026-11-15T00:00:00+01:00',
          url: `${fullCanonicalUrl}#official-tickets-ecommerce`,
        },
        {
          '@type': 'Offer',
          name: 'Silver Seated Dinner (from 19:30 + Party)',
          price: 60,
          priceCurrency: 'EUR',
          availability: 'https://schema.org/InStock',
          validFrom: '2026-11-15T00:00:00+01:00',
          url: `${fullCanonicalUrl}#official-tickets-ecommerce`,
        },
        {
          '@type': 'Offer',
          name: 'Gold Seafood Dinner (from 19:30 + Party)',
          price: 80,
          priceCurrency: 'EUR',
          availability: 'https://schema.org/InStock',
          validFrom: '2026-11-15T00:00:00+01:00',
          url: `${fullCanonicalUrl}#official-tickets-ecommerce`,
        },
      ],
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  const menusList = [
    {
      id: 'silver',
      title: c.silverMenuTitle,
      subtitle: c.silverBeverages,
      price: c.silverMenuPrice,
      courses: c.silverCourses,
      imageSrc: ORTHODOX_NYE_JUSTME_SILVER_MENU_SRC,
      imageAlt: c.silverMenuAlt,
    },
    {
      id: 'gold',
      title: c.goldMenuTitle,
      subtitle: c.goldBeverages,
      price: c.goldMenuPrice,
      courses: c.goldCourses,
      imageSrc: ORTHODOX_NYE_JUSTME_GOLD_MENU_SRC,
      imageAlt: c.goldMenuAlt,
    },
  ];

  return (
    <main
      data-layout-alt="alternativa-02-capitoli-colore-netto"
      className="min-h-screen bg-[#050505] pb-20 text-[#F6F1E7]"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(eventJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }} />

      <article className="w-full">
        {/* CAPITOLO 01 · NOTTE #050505: Locandina 4:5, Sintesi Rapida S17 & Indice Compatto */}
        <div className="bg-[#050505] pb-8 pt-3 text-[#F6F1E7] sm:pt-4">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-[#C2B9AA] sm:mb-4">
              <Link href={prefix || '/'} className="hover:text-[#F6F1E7]">
                {c.breadcrumbHome}
              </Link>
              <span>/</span>
              <Link href={eventsHubHref} className="hover:text-[#F6F1E7]">
                {c.breadcrumbEvents}
              </Link>
              <span>/</span>
              <Link href={specialEventsHref} className="hover:text-[#F6F1E7]">
                {c.breadcrumbSpecial}
              </Link>
              <span>/</span>
              <span className="font-medium text-[#F6F1E7]">{c.h1}</span>
            </nav>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#F6F1E7]/18 bg-[#050505]">
                  <Image
                    src={ORTHODOX_NYE_JUSTME_POSTER_SRC}
                    alt={imagePack.poster.alt}
                    title={imagePack.poster.title}
                    fill
                    priority
                    fetchPriority="high"
                    quality={95}
                    sizes="(max-width: 1080px) 100vw, 1080px"
                    className="block h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="min-w-0 lg:col-span-7">
                <div className="mb-3 flex flex-wrap gap-2">
                  <span className="bg-[#F6F1E7] px-3 py-1 font-mono text-xs font-bold text-[#050505]">
                    {c.dateBadge}
                  </span>
                  <span className="border border-[#F6F1E7]/30 bg-[#050505] px-3 py-1 text-xs font-semibold text-[#F6F1E7]">
                    {ORTHODOX_NYE_JUSTME_VENUE.district}
                  </span>
                  {scarcity?.sellingFastBadge && (
                    <span
                      className="bg-[#25D366] px-3 py-1 text-xs font-extrabold uppercase text-[#050505]"
                      data-almost-sold-out-badge
                    >
                      {scarcity.sellingFastBadge}
                    </span>
                  )}
                </div>

                <h1 className="font-display text-3xl font-bold uppercase leading-[1.03] text-[#F6F1E7] sm:text-5xl">
                  {c.h1}
                </h1>
                <p className="mt-2 font-sans text-base font-semibold text-[#EAE3D5]">
                  {c.themeTag}
                </p>
                <p className="mt-2.5 max-w-[60ch] font-sans text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
                  {c.subtitle}
                </p>

                <section data-s17-summary-grid className="mt-6 border-t border-[#F6F1E7]/16">
                  <dl className="grid grid-cols-1 divide-y divide-[#F6F1E7]/14 md:grid-cols-2 md:gap-x-8">
                    <div className="py-3">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#EAE3D5]">
                        {s17.pricesLabel}
                      </dt>
                      <dd className="mt-0.5 font-display text-xl font-extrabold text-[#F6F1E7]">
                        {c.priceBadge}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {s17.hoursLabel}
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[#F6F1E7]">
                        19:30 – 05:00
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {s17.targetLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F6F1E7]">
                        {imagePack.targetLabel}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {s17.dressCodeLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F6F1E7]">
                        {c.ageDressBadge}
                      </dd>
                    </div>
                    <div className="py-3 md:col-span-2">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {s17.musicFormatLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F6F1E7]">
                        {c.quickFacts[2]?.value || 'DJ Nazar Radchuk · House, Hip-Hop & International Hits'}
                      </dd>
                    </div>
                    <div className="py-3 md:col-span-2">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {s17.addressLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F6F1E7]">
                        {ORTHODOX_NYE_JUSTME_VENUE.name} · {ORTHODOX_NYE_JUSTME_VENUE.address}
                      </dd>
                    </div>
                  </dl>
                </section>

                <nav aria-label={c.tocTitle} className="mt-4 border-t border-[#F6F1E7]/14 pt-4">
                  <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#C2B9AA]">
                    {c.tocTitle}
                  </p>
                  <ul className="flex gap-2 overflow-x-auto pb-1.5 text-xs font-bold md:flex-wrap md:overflow-visible md:pb-0">
                    {orderedTocItems.map((item) => (
                      <li key={item.id} className="shrink-0">
                        <a
                          href={`#${item.id}`}
                          className={
                            item.accent
                              ? 'inline-flex min-h-[38px] items-center bg-[#25D366] px-3.5 py-1.5 text-[#050505]'
                              : item.primary
                                ? 'inline-flex min-h-[38px] items-center bg-[#EAE3D5] px-3.5 py-1.5 text-[#050505]'
                                : 'inline-flex min-h-[38px] items-center border border-[#F6F1E7]/22 bg-[#141311] px-3.5 py-1.5 text-[#F6F1E7] hover:border-[#F6F1E7]'
                          }
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>

        <BnplPaymentStrip locale={locale} placement="after-hero" />

        {/* CAPITOLO 02 · NOTTE #050505: Galleria 2s & Locandina Ufficiale */}
        <div className="border-t border-[#F6F1E7]/14 bg-[#050505] py-10 text-[#F6F1E7]">
          <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
            {imagePack.gallery.length > 0 && (
              <section
                id="galleria-seo-flow"
                data-seo-flow-gallery="orthodox-nye-justme-2027"
                className="space-y-6"
              >
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAE3D5]">
                    {imagePack.eyebrow}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#F6F1E7] sm:text-3xl">
                    {imagePack.sectionHeading}
                  </h2>
                  <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
                    {imagePack.sectionSubtitle}
                  </p>
                </div>

                <EventImagesCarousel2s
                  items={imagePack.gallery}
                  locale={loc}
                  venueName={ORTHODOX_NYE_JUSTME_VENUE.name}
                />
              </section>
            )}

            <figure
              data-capodanno-poster-detail
              className="grid grid-cols-1 gap-6 border-t border-[#F6F1E7]/16 pt-8 lg:grid-cols-12 lg:items-center lg:gap-10"
            >
              <div className="aspect-[4/5] w-full overflow-hidden border border-[#F6F1E7]/18 bg-[#050505] lg:col-span-5">
                <Image
                  quality={95}
                  src={ORTHODOX_NYE_JUSTME_POSTER_SRC}
                  alt={imagePack.poster.alt}
                  width={1080}
                  height={1350}
                  sizes="(max-width: 1080px) 100vw, 1080px"
                  className="block h-full w-full object-cover"
                />
              </div>
              <figcaption className="space-y-3 lg:col-span-7">
                <span className="inline-block border border-[#F6F1E7]/35 bg-[#050505] px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.04em] text-[#F6F1E7]">
                  {imagePack.poster.badgeLabel}
                </span>
                <p className="text-sm leading-relaxed text-[#EAE3D5]">
                  <strong>{imagePack.targetPrefix}:</strong> {imagePack.targetLabel}
                </p>
                <p className="text-sm leading-relaxed text-[#C2B9AA]">
                  <strong className="text-[#EAE3D5]">{imagePack.outfitPrefix}:</strong> {imagePack.outfitLabel}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* CAPITOLO 03 · CHAMPAGNE #EAE3D5: Menu Silver & Gold, Programma, Orari & Dress Code */}
        <div className="border-y border-[#050505] bg-[#EAE3D5] py-10 text-[#050505]">
          <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6 lg:px-8">
            <section
              id="menus"
              data-official-menus
              data-lightbox-group="orthodox-menus"
              className="space-y-8"
            >
              <div className="border-b border-[#050505] pb-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
                  {s17.menusEyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505] sm:text-3xl">
                  {c.menusHeading}
                </h2>
                <p className="mt-1 text-sm text-[#3D3830]">{c.menusSubheading}</p>
              </div>

              <div className="space-y-10">
                {menusList.map((menu) => (
                  <article
                    key={menu.id}
                    className="grid grid-cols-1 gap-6 border-b border-[#050505]/20 pb-8 last:border-0 last:pb-0 lg:grid-cols-12 lg:items-start lg:gap-10"
                  >
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#050505]/20 pb-3">
                        <div>
                          <h3 className="font-display text-xl font-bold text-[#050505] sm:text-2xl">
                            {menu.title}
                          </h3>
                        </div>
                        <span className="shrink-0 bg-[#050505] px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.04em] text-[#F6F1E7]">
                          {menu.price}
                        </span>
                      </div>
                      <dl className="mt-4 divide-y divide-[#050505]/14 text-sm">
                        {menu.courses.map((course) => (
                          <div key={`${menu.id}-${course.course}`} className="py-2.5">
                            <dt className="font-mono text-xs font-bold uppercase tracking-wide text-[#4A453E]">
                              {course.course}
                            </dt>
                            <dd className="mt-0.5 text-sm font-semibold leading-relaxed text-[#050505] sm:text-base">
                              {course.dish}
                            </dd>
                            <dd className="mt-0.5 text-xs leading-relaxed text-[#3D3830] sm:text-sm">
                              {course.details}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <p className="mt-4 border-l-2 border-[#050505] pl-3.5 text-xs font-semibold italic text-[#24201B] sm:text-sm">
                        {menu.subtitle}
                      </p>
                    </div>
                    <div className="lg:col-span-5">
                      <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#050505]/20 bg-[#050505]">
                        <Image
                          src={menu.imageSrc}
                          alt={menu.imageAlt}
                          title={menu.imageAlt}
                          fill
                          quality={92}
                          sizes="(max-width: 1024px) 100vw, 48vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="overview" className="space-y-6">
              <div className="border-b border-[#050505] pb-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
                  {s17.programEyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505] sm:text-3xl">
                  {c.overviewHeading}
                </h2>
              </div>

              <ul className="grid grid-cols-1 divide-y divide-[#050505]/15 border-b border-[#050505]/15 md:grid-cols-2 md:gap-x-8">
                {c.highlights.map((item) => (
                  <li key={item} className="py-3 text-sm font-medium leading-relaxed text-[#050505] sm:text-base">
                    • {item}
                  </li>
                ))}
              </ul>

              <div className="space-y-3 pt-1">
                {c.overviewParagraphs.map((paragraph, i) => (
                  <p key={i} className="max-w-[68ch] text-base leading-relaxed text-[#24201B]">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="border-t border-[#050505]/20 pt-6">
                <h3 className="font-display text-xl font-bold text-[#050505] sm:text-2xl">
                  {c.timelineHeading}
                </h3>
                <p className="mt-1 text-sm text-[#3D3830]">{c.timelineSubheading}</p>
                <ol className="mt-4 grid grid-cols-1 divide-y divide-[#050505]/15 border-t border-[#050505]/15 md:grid-cols-2 md:gap-x-8 lg:grid-cols-3">
                  {c.timelineSteps.map((step) => (
                    <li key={step.time} className="py-3.5">
                      <span className="inline-block bg-[#050505] px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-[#F6F1E7]">
                        {step.time}
                      </span>
                      <p className="mt-1.5 text-sm font-bold text-[#050505]">{step.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#3D3830] sm:text-sm">{step.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div id="contest-dresscode" className="space-y-5 border-t border-[#050505]/20 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4A453E]">
                      {c.contestSubheading}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold uppercase text-[#050505] sm:text-2xl">
                      {c.contestHeading}
                    </h3>
                  </div>
                  <span className="bg-[#050505] px-3 py-1 font-mono text-xs font-bold uppercase text-[#F6F1E7]">
                    {c.contestPrizeBadge}
                  </span>
                </div>
                <div className="space-y-2 text-sm leading-relaxed text-[#24201B] sm:text-base">
                  {c.contestParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
                <div className="border-l-2 border-[#050505] pl-4">
                  <p className="font-display text-lg font-bold text-[#050505]">{c.contestPrizeTitle}</p>
                  <p className="mt-1 text-sm text-[#24201B]">{c.contestPrizeDetails}</p>
                </div>
                <div className="grid grid-cols-1 divide-y divide-[#050505]/15 border-y border-[#050505]/15 md:grid-cols-2 md:gap-x-8 md:divide-y-0">
                  <div className="py-4">
                    <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#050505]">
                      {c.dressCodeOkTitle}
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#24201B]">
                      {c.dressCodeOkItems.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="py-4">
                    <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#4A453E]">
                      {c.dressCodeNoTitle}
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#3D3830]">
                      {c.dressCodeNoItems.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* CAPITOLO 04 · RECENSIONI CLIENTI VERIFICATE */}
        <VerifiedClientReviewsSection
          locale={loc}
          venueName={ORTHODOX_NYE_JUSTME_VENUE.name}
          venueHint="justme"
          variant="dark"
        />

        {/* CAPITOLO 05 · CARTA CALDA #F6F1E7: Sezione Pagamenti, Biglietteria Diretta & Plinto Concierge */}
        <div id="tickets-vip" className="border-b border-[#050505] bg-[#F6F1E7] py-10 text-[#050505]">
          <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
            {structuredPricing ? (
              <CapodannoOfficialPricingTable
                locale={loc}
                venueName={ORTHODOX_NYE_JUSTME_VENUE.name}
                sourceBasis={c.ticketsSubheading}
                sellingFastBadge={scarcity?.sellingFastBadge}
                pack={structuredPricing}
                conciergeWhatsAppHref={whatsappVipHref}
              />
            ) : (
              <div className="space-y-5">
                <div className="border-b border-[#050505] pb-4">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
                    {s17.pricingEyebrow}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505] sm:text-3xl">
                    {c.ticketsHeading}
                  </h2>
                  <p className="mt-1 text-sm text-[#3D3830]">{c.ticketsSubheading}</p>
                </div>
                <SinglePassVenueModule locale={locale} venueId="justme-orthodox" />
              </div>
            )}

            <p className="border-l-2 border-[#050505] bg-[#EAE3D5] p-4 text-sm font-medium text-[#050505]">
              {c.vipConciergeNote}
            </p>

            <div className="bg-[#050505] p-6 text-[#F6F1E7] sm:p-8">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAE3D5]">
                {s17.conciergeEyebrow}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#F6F1E7] sm:text-3xl">
                {s17.conciergeHeading}
              </h2>
              <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-[#C2B9AA]">
                {interpolateLayoutTpl(s17.conciergeSubtitleTpl, { venue: ORTHODOX_NYE_JUSTME_VENUE.name })}
              </p>
              <div className="mt-5 flex flex-col gap-3 md:flex-row md:flex-wrap">
                <a
                  href={whatsappGeneralHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event-cta-kind="table"
                  className="inline-flex min-h-[48px] items-center justify-center bg-[#25D366] px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-[#050505] transition hover:bg-[#2EE472]"
                >
                  WhatsApp {SITE_CONTACT.whatsapp.number}
                </a>
                <a
                  href={`mailto:${SITE_CONTACT.email}`}
                  className="inline-flex min-h-[48px] items-center justify-center border border-[#EAE3D5]/32 bg-[#141311] px-5 py-3 text-sm font-semibold text-[#F6F1E7] transition hover:border-[#EAE3D5]"
                >
                  {SITE_CONTACT.email}
                </a>
                <Link
                  href={capodannoPath(loc)}
                  className="inline-flex min-h-[48px] items-center justify-center border border-[#EAE3D5]/32 bg-[#141311] px-5 py-3 text-sm font-semibold text-[#F6F1E7] transition hover:bg-[#EAE3D5] hover:text-[#050505]"
                >
                  {c.breadcrumbSpecial} →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* SEZIONE SEPARATA SINGLE PASS */}
        <SinglePassEventReferralSection
          locale={loc}
          venueName={c.h1}
          referral={orthodoxSinglePassReferral}
        />

        {/* CAPITOLO 06 · CARTA CALDA #F6F1E7: Condizioni Ufficiali, Protocollo Pagamenti & FAQ */}
        <div className="border-y border-[#050505] bg-[#F6F1E7] py-10 text-[#050505]">
          <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6 lg:px-8">
            <section data-official-conditions className="bg-[#F6F1E7] text-[#050505]">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#4A453E]">
                {s17.conditionsEyebrow}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505]">
                {s17.conditionsHeading}
              </h2>
              <ul className="mt-4 grid grid-cols-1 divide-y divide-[#050505]/15 border-y border-[#050505]/15 md:grid-cols-2 md:gap-x-8">
                {s17.nyeConditions.map((cond) => (
                  <li key={cond} className="py-3.5 text-xs leading-relaxed text-[#050505] sm:text-sm">
                    {cond}
                  </li>
                ))}
              </ul>
            </section>

            <section
              id="payment-terms"
              data-payment-terms-35
              className="border-t border-[#050505]/20 bg-[#F6F1E7] pt-8 text-[#050505]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-bold uppercase text-[#050505] sm:text-3xl">
                  {paymentTerms.heading}
                </h2>
                <span className="bg-[#050505] px-3 py-1 font-mono text-xs font-bold text-[#F6F1E7]">
                  {paymentTerms.methodsBadge}
                </span>
              </div>
              <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#3D3830]">
                {paymentTerms.subtitle}
              </p>
              <ol className="mt-5 list-none pl-0 grid grid-cols-1 divide-y divide-[#050505]/15 border-y border-[#050505]/15 md:grid-cols-2 md:gap-x-8 md:divide-y-0 lg:grid-cols-3">
                {paymentTerms.steps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 py-4 text-[#050505] md:border-b md:border-[#050505]/15"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center bg-[#050505] font-mono text-xs font-bold tabular-nums text-[#F6F1E7]">
                      {index + 1}
                    </span>
                    <span className="min-w-0 flex-1 text-sm leading-relaxed text-[#050505]">
                      {step.replace(/^\s*(?:\(\d+\)|[\d\u0660-\u0669\u06F0-\u06F9]+[.):、-])\s*/u, '')}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 border-l-2 border-[#050505] pl-3.5 text-xs font-medium leading-relaxed text-[#24201B] sm:text-[13px]">
                {paymentTerms.note}
              </p>
            </section>

            <section
              id="faq"
              className="border-t border-[#050505]/20 bg-[#F6F1E7] pt-8 text-[#050505]"
            >
              <h2 className="font-display text-2xl font-bold uppercase text-[#050505]">
                {c.faqHeading}
              </h2>
              <div className="mt-4 divide-y divide-[#050505]/15 border-y border-[#050505]/15">
                {c.faqs.map((faq, idx) => (
                  <details key={faq.q} open={idx < 2} className="group py-4">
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
            </section>
          </div>
        </div>

        {/* CAPITOLO 07 · SEZIONE CONCIERGE & TRASPARENZA ALLA FINE, DOPO LE DOMANDE FREQUENTI */}
        <EventConciergeEndSection
          locale={loc}
          venueName={ORTHODOX_NYE_JUSTME_VENUE.name}
          conciergeWhatsAppHref={whatsappGeneralHref}
          feePanel={structuredPricing?.feePanel ?? null}
          conciergePanel={structuredPricing?.conciergePanel ?? null}
          mode="checkout-fee"
          feeRatePercent={20}
        />

        {/* CAPITOLO 08 · NOTTE #050505: Logistica & Mappa Venue */}
        <div className="bg-[#050505] pt-10 text-[#F6F1E7]">
          <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
            <section id="venue-map" className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#F6F1E7]">
                {c.mapHeading}
              </h2>
              <p className="text-sm text-[#C2B9AA]">
                {ORTHODOX_NYE_JUSTME_VENUE.name} · {ORTHODOX_NYE_JUSTME_VENUE.address} · 19:30 – 05:00
              </p>
              <div className="space-y-2 text-sm leading-relaxed text-[#EAE3D5]">
                {c.logisticsParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <dl className="grid grid-cols-1 divide-y divide-[#F6F1E7]/14 border-y border-[#F6F1E7]/14 md:grid-cols-2 md:gap-x-8 md:divide-y-0 lg:grid-cols-4">
                {c.logisticsFacts.map((item) => (
                  <div key={item.label} className="py-3 md:border-b md:border-[#F6F1E7]/14">
                    <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#EAE3D5]">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-xs font-medium text-[#F6F1E7]">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="pt-2">
                <EventVenueMap
                  id="orthodox-nye-justme-map-2027"
                  mapUrl={`https://www.google.com/maps?q=${encodeURIComponent(
                    `${ORTHODOX_NYE_JUSTME_VENUE.name} ${ORTHODOX_NYE_JUSTME_VENUE.address}`,
                  )}&output=embed`}
                  labels={{
                    loadMap: venueMapCopy.loadMap,
                    mapTitle: venueMapCopy.mapTitle.replace('{venue}', ORTHODOX_NYE_JUSTME_VENUE.name),
                    privacyLoadNotice: venueMapCopy.privacyLoadNotice,
                  }}
                />
              </div>
            </section>
          </div>
        </div>
      </article>

      <SeoAuthorityHub lang={loc} />
    </main>
  );
}
