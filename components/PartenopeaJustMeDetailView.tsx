import Image from 'next/image';
import EventVenueMap from '@/components/EventVenueMap';
import BnplPaymentStrip from '@/components/BnplPaymentStrip';
import EventConciergeEndSection from '@/components/EventConciergeEndSection';
import EventImagesCarousel2s from '@/components/EventImagesCarousel2s';
import VerifiedClientReviewsSection from '@/components/VerifiedClientReviewsSection';
import Link from '@/components/LocalizedLink';
import { HumanEventCarousel } from '@/components/HumanEventCarousel';
import SeoAuthorityHub from '@/components/SeoAuthorityHub';
import { SITE_CONTACT } from '@/config/contact';
import { getCapodannoMasterSeo35 } from '@/lib/capodanno/capodannoMasterSeo35';
import { capodannoPath } from '@/lib/capodanno/routes';
import { getPaymentTerms35 } from '@/lib/capodanno/paymentTerms35';
import { getConciergeBookingUrl } from '@/lib/conciergeBooking';
import { getLocalizedDir35 } from '@/lib/i18n/dirTokens35';
import { getEventLayoutSectionsCopy35 } from '@/lib/i18n/eventLayoutSections35';
import { getLocaleDef, localePrefix, type LocaleCode } from '@/lib/i18n/localeRegistry';
import { getLocalizedEventSlug35, getLocalizedVenueSlug35 } from '@/lib/i18n/localizedSlugs35';
import { orthodoxNyeJustMePath } from '@/lib/orthodox-nye/justme35';
import {
  getPartenopeaJustMeContent,
  PARTENOPEA_JUSTME_AFFILIATE_URL,
  PARTENOPEA_JUSTME_FLOW_ASSET_KEYS,
  PARTENOPEA_JUSTME_MENU_CARD_SRC,
  PARTENOPEA_JUSTME_POSTER_SRC,
  PARTENOPEA_JUSTME_SHUTTLE_MAP_URL,
  PARTENOPEA_JUSTME_TABLES_CARD_SRC,
  PARTENOPEA_JUSTME_VENUE,
  partenopeaJustMePath,
  partenopeaJustMeSlug,
} from '@/lib/partenopea/justme35';
import { buildSeoEventImagePack } from '@/lib/seoEventImages';

const BASE_URL = 'https://nightlifemilan.com';

const JSON_LD_OFFERS = [
  {
    name: 'Cena Spettacolo Partenopea · Full €70 Menu + Party (19:30 Doors / 21:30 Dinner Show)',
    price: '70',
    source: 'whatsapp' as const,
  },
  {
    name: 'Aperitif + 1 Drink (19:30–21:30)',
    price: '15',
    source: 'xceed' as const,
  },
  {
    name: 'Club + 1 Drink · Friday Party (22:30–05:00)',
    price: '20',
    source: 'xceed' as const,
  },
  {
    name: 'Dehor Table (Entry strictly by 23:00)',
    price: '320',
    source: 'xceed' as const,
  },
  {
    name: 'Dance Floor Table',
    price: '640',
    source: 'xceed' as const,
  },
  {
    name: 'Central Table',
    price: '1280',
    source: 'xceed' as const,
  },
  {
    name: 'VIP Front Table',
    price: '3200',
    source: 'xceed' as const,
  },
  {
    name: 'DJ Table',
    price: '5000',
    source: 'xceed' as const,
  },
] as const;

export default function PartenopeaJustMeDetailView({
  locale: rawLocale,
}: {
  locale: LocaleCode | string;
}) {
  const locale: LocaleCode = getLocaleDef(rawLocale)?.code || 'en';
  const c = getPartenopeaJustMeContent(locale);
  const terms = getPaymentTerms35(locale);
  const lp = localePrefix(locale);
  const eventsDir = getLocalizedDir35('events', locale);
  const clubsDir = getLocalizedDir35('clubs', locale);
  const canonicalPath = partenopeaJustMePath(locale);
  const canonicalUrl = `${BASE_URL}${canonicalPath}`;
  const canonicalSlug = partenopeaJustMeSlug(locale);
  const justMeClubPath = `${lp}/${clubsDir}/${getLocalizedVenueSlug35('v-justme', locale)}`;
  const dec31Path = `${lp}/${eventsDir}/${getLocalizedEventSlug35('capodanno-justme-milano-torre-branca', locale)}`;
  const orthodoxPath = orthodoxNyeJustMePath(locale);

  const whatsappGeneralUrl = getConciergeBookingUrl(
    locale,
    'CSP · Cena Spettacolo Partenopea (Pineta Napoli) · JustMe Milano (27 Nov 2026)',
    canonicalPath,
  );
  const whatsappRestaurantUrl = getConciergeBookingUrl(
    locale,
    'Cena Spettacolo Partenopea 70€ & Tavolo Ristorante · JustMe Milano (27 Nov)',
    canonicalPath,
  );
  const whatsappVipFrontUrl = getConciergeBookingUrl(
    locale,
    'Tavoli VIP Front 3.200€ / DJ Table 5.000€ · CSP Partenopea JustMe Milano (27 Nov)',
    canonicalPath,
  );

  const seoImages = buildSeoEventImagePack({
    locale,
    eventSlug: canonicalSlug,
    venueName: PARTENOPEA_JUSTME_VENUE.name,
    h1: c.h1,
    h2List: [c.overviewHeading, c.dinnerHeading],
    h3List: [c.timelineHeading, c.tiersHeading],
    categorySlug: 'dinner-show',
    music: 'Live Music · Italian Dinner Show · House · Commercial Hits · Hip-Hop',
    dressCode: '21+ Elegant · Men long trousers mandatory',
    posterSrc: PARTENOPEA_JUSTME_POSTER_SRC,
    customAssetKeys: [...PARTENOPEA_JUSTME_FLOW_ASSET_KEYS],
    shotLabels: c.heroLabels,
  });

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: c.homeLabel, item: `${BASE_URL}${lp || '/'}` },
      { '@type': 'ListItem', position: 2, name: c.eventsLabel, item: `${BASE_URL}${lp}/${eventsDir}` },
      { '@type': 'ListItem', position: 3, name: c.h1, item: canonicalUrl },
    ],
  };

  const eventJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: c.h1,
    description: c.metaDescription,
    startDate: '2026-11-27T19:30:00+01:00',
    endDate: '2026-11-28T05:00:00+01:00',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    image: seoImages.schemaImages,
    location: {
      '@type': 'Place',
      name: PARTENOPEA_JUSTME_VENUE.name,
      address: {
        '@type': 'PostalAddress',
        streetAddress: PARTENOPEA_JUSTME_VENUE.address,
        addressLocality: PARTENOPEA_JUSTME_VENUE.city,
        postalCode: PARTENOPEA_JUSTME_VENUE.postalCode,
        addressCountry: 'IT',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: PARTENOPEA_JUSTME_VENUE.latitude,
        longitude: PARTENOPEA_JUSTME_VENUE.longitude,
      },
    },
    organizer: {
      '@type': 'Organization',
      name: 'Nightlife Milan',
      url: BASE_URL,
      telephone: PARTENOPEA_JUSTME_VENUE.whatsapp,
    },
    performer: [
      { '@type': 'Person', name: 'Voice John Vaccaro' },
      { '@type': 'Person', name: 'DJ Franky Dee' },
      { '@type': 'Person', name: 'DJ Antonio Marigliano' },
      { '@type': 'Organization', name: 'Pineta Napoli' },
    ],
    offers: JSON_LD_OFFERS.map((o) => ({
      '@type': 'Offer',
      name: o.name,
      price: o.price,
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      url: o.source === 'whatsapp' ? whatsappRestaurantUrl : PARTENOPEA_JUSTME_AFFILIATE_URL,
      validFrom: '2026-11-18T00:00:00+01:00',
    })),
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c.faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const mapEmbedUrl = `https://maps.google.com/maps?q=${PARTENOPEA_JUSTME_VENUE.latitude},${PARTENOPEA_JUSTME_VENUE.longitude}&hl=${encodeURIComponent(locale)}&z=16&output=embed`;
  const layoutCopy = getEventLayoutSectionsCopy35(locale);
  const s17 = layoutCopy.s17;
  const masterSeo = getCapodannoMasterSeo35(locale);
  const tocMap = new Map(c.tocItems.map((it) => [it.id, it.label]));
  const orderedTocItems = [
    { id: 'galleria-seo-flow', label: masterSeo.tocPhotos, primary: true },
    { id: 'dinner-show-menu', label: tocMap.get('dinner-show-menu') || c.dinnerHeading },
    { id: 'overview', label: tocMap.get('overview') || c.overviewHeading },
    { id: 'recensioni-clienti', label: layoutCopy.reviews.tocLabel },
    { id: 'official-xceed-booking', label: tocMap.get('tables-vip-pricing') || c.tiersHeading, accent: true },
    { id: 'payment-terms', label: tocMap.get('payment-terms') || terms.tocLabel },
    { id: 'faqs', label: tocMap.get('faqs') || c.faqHeading },
    { id: 'servizio-concierge', label: layoutCopy.concierge.tocLabel },
    { id: 'mappa-locale', label: c.mapHeading },
  ];

  return (
    <main
      data-layout-alt="alternativa-02-capitoli-colore-netto"
      className="min-h-screen bg-[#050505] pb-20 text-[#F6F1E7]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <article className="w-full">
        {/* CAPITOLO 01 · NOTTE #050505: Locandina 4:5, Sintesi Rapida S17 & Indice Compatto */}
        <div className="bg-[#050505] pb-8 pt-3 text-[#F6F1E7] sm:pt-4">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-[#C2B9AA] sm:mb-4">
              <Link href={lp || '/'} className="hover:text-[#F6F1E7]">
                {c.homeLabel}
              </Link>
              <span>/</span>
              <Link href={`${lp}/${eventsDir}`} className="hover:text-[#F6F1E7]">
                {c.eventsLabel}
              </Link>
              <span>/</span>
              <Link href={`${lp}/${eventsDir}/special`} className="hover:text-[#F6F1E7]">
                {c.specialLabel}
              </Link>
              <span>/</span>
              <span className="font-medium text-[#F6F1E7]">{c.dateBadge}</span>
            </nav>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
              <div className="lg:col-span-5">
                <div className="aspect-[4/5] w-full overflow-hidden border border-[#F6F1E7]/18 bg-[#050505]">
                  <Image
                    src={seoImages.poster.src}
                    alt={seoImages.poster.alt}
                    title={seoImages.poster.title}
                    width={1080}
                    height={1350}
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
                    {c.themeTag}
                  </span>
                  <span className="bg-[#25D366] px-3 py-1 font-mono text-xs font-extrabold uppercase text-[#050505]">
                    {c.ageDressBadge}
                  </span>
                </div>

                <h1 className="font-display text-3xl font-bold uppercase leading-[1.03] text-[#F6F1E7] sm:text-5xl">
                  {c.h1}
                </h1>
                <p className="mt-2.5 max-w-[60ch] font-sans text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
                  {c.subtitle}
                </p>

                <section data-s17-summary-grid className="mt-6 border-t border-[#F6F1E7]/16">
                  <dl className="grid grid-cols-1 divide-y divide-[#F6F1E7]/14 md:grid-cols-2 md:gap-x-8">
                    <div className="py-3">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#EAE3D5]">
                        {s17.pricesLabel}
                      </dt>
                      <dd className="mt-0.5 font-display text-lg font-extrabold text-[#F6F1E7]">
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
                        {seoImages.targetLabel}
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
                        Voice John Vaccaro · DJ Franky Dee · DJ Antonio Marigliano · Pineta Napoli
                      </dd>
                    </div>
                    <div className="py-3 md:col-span-2">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {s17.addressLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F6F1E7]">
                        {PARTENOPEA_JUSTME_VENUE.name} · {PARTENOPEA_JUSTME_VENUE.address}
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
            <section
              id="galleria-seo-flow"
              aria-label={seoImages.sectionHeading}
              data-seo-flow-gallery="partenopea-justme-2026"
              className="space-y-6"
            >
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAE3D5]">
                  {seoImages.eyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#F6F1E7] sm:text-3xl">
                  {seoImages.sectionHeading}
                </h2>
                <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
                  {seoImages.sectionSubtitle}
                </p>
              </div>

              <EventImagesCarousel2s
                items={seoImages.gallery}
                locale={locale}
                venueName={PARTENOPEA_JUSTME_VENUE.name}
              />
            </section>

            <figure
              data-capodanno-poster-detail
              className="grid grid-cols-1 gap-6 border-t border-[#F6F1E7]/16 pt-8 lg:grid-cols-12 lg:items-center lg:gap-10"
            >
              <div className="aspect-[4/5] w-full overflow-hidden border border-[#F6F1E7]/18 bg-[#050505] lg:col-span-5">
                <Image
                  quality={95}
                  src={seoImages.poster.src}
                  alt={seoImages.poster.alt}
                  width={1080}
                  height={1350}
                  sizes="(max-width: 1080px) 100vw, 1080px"
                  className="block h-full w-full object-cover"
                />
              </div>
              <figcaption className="space-y-3 lg:col-span-7">
                <span className="inline-block border border-[#F6F1E7]/35 bg-[#050505] px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.04em] text-[#F6F1E7]">
                  {seoImages.poster.badgeLabel}
                </span>
                <p className="text-sm leading-relaxed text-[#EAE3D5]">
                  <strong>{seoImages.targetPrefix}:</strong> {seoImages.targetLabel}
                </p>
                <p className="text-sm leading-relaxed text-[#C2B9AA]">
                  <strong className="text-[#EAE3D5]">{seoImages.outfitPrefix}:</strong> {seoImages.outfitLabel}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* CAPITOLO 03 · CHAMPAGNE #EAE3D5: Menu Cena Spettacolo, Programma, Orari & Dress Code */}
        <div className="border-y border-[#050505] bg-[#EAE3D5] py-10 text-[#050505]">
          <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
            <section id="dinner-show-menu" className="space-y-6">
              <div className="border-b border-[#050505] pb-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
                  {s17.menusEyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505] sm:text-3xl">
                  {c.dinnerHeading}
                </h2>
                <p className="mt-1 text-sm text-[#3D3830]">{c.dinnerSubheading}</p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <figure className="overflow-hidden border border-[#050505] bg-[#050505] text-[#F6F1E7]">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#050505]">
                    <Image
                      src={PARTENOPEA_JUSTME_MENU_CARD_SRC}
                      alt={c.menuCardTitle}
                      title={c.menuCardTitle}
                      fill
                      quality={92}
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="space-y-1 border-t border-[#F6F1E7]/16 p-4">
                    <div className="font-display text-lg font-bold text-[#F6F1E7]">{c.menuCardTitle}</div>
                    <p className="text-xs text-[#C2B9AA]">{c.menuCardCaption}</p>
                  </figcaption>
                </figure>

                <figure className="overflow-hidden border border-[#050505] bg-[#050505] text-[#F6F1E7]">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#050505]">
                    <Image
                      src={PARTENOPEA_JUSTME_TABLES_CARD_SRC}
                      alt={c.tablesCardTitle}
                      title={c.tablesCardTitle}
                      fill
                      quality={92}
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="space-y-1 border-t border-[#F6F1E7]/16 p-4">
                    <div className="font-display text-lg font-bold text-[#F6F1E7]">{c.tablesCardTitle}</div>
                    <p className="text-xs text-[#C2B9AA]">{c.tablesCardCaption}</p>
                  </figcaption>
                </figure>
              </div>

              <div className="grid grid-cols-1 divide-y divide-[#050505]/15 border-y border-[#050505]/15 md:grid-cols-2 md:gap-x-8">
                {c.culinaryHighlights.map((item) => (
                  <div key={item.title} className="space-y-1.5 py-4">
                    <span className="inline-block bg-[#050505] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase text-[#F6F1E7]">
                      {item.badge}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#050505]">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-[#24201B]">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col justify-between gap-4 border-l-2 border-[#050505] bg-[#F6F1E7] p-4 sm:flex-row sm:items-center">
                <p className="text-sm font-medium leading-relaxed text-[#050505]">
                  {c.restaurantConciergeNote}
                </p>
                <a
                  href={whatsappRestaurantUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center bg-[#25D366] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#050505] transition hover:bg-[#2EE472]"
                >
                  {c.ctaWhatsappLabel}
                </a>
              </div>
            </section>

            <section id="overview" className="space-y-6 border-t border-[#050505] pt-8">
              <div className="border-b border-[#050505] pb-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
                  {s17.programEyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505] sm:text-3xl">
                  {c.overviewHeading}
                </h2>
              </div>

              <ul className="grid grid-cols-1 divide-y divide-[#050505]/15 border-b border-[#050505]/15 md:grid-cols-2 md:gap-x-8">
                {c.quickFacts.slice(0, 4).map((fact) => (
                  <li key={fact.label} className="py-3 text-sm font-medium text-[#050505] sm:text-base">
                    • <strong>{fact.label}:</strong> {fact.value}
                  </li>
                ))}
              </ul>

              <div className="space-y-3">
                {c.overviewParagraphs.map((para, idx) => (
                  <p key={idx} className="max-w-[68ch] text-base leading-relaxed text-[#24201B]">
                    {para}
                  </p>
                ))}
              </div>

              <div id="evening-timeline" className="border-t border-[#050505]/20 pt-6">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#4A453E]">
                  {c.timelineSubheading}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#050505] sm:text-2xl">
                  {c.timelineHeading}
                </h3>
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

              <div id="dress-code-shuttle-logistics" className="space-y-5 border-t border-[#050505]/20 pt-6">
                <div>
                  <h3 className="font-display text-xl font-bold uppercase text-[#050505] sm:text-2xl">
                    {c.dressShuttleHeading}
                  </h3>
                  <p className="mt-1 text-sm text-[#3D3830]">{c.dressShuttleSubheading}</p>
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

                <div className="flex flex-col justify-between gap-4 border border-[#050505]/25 bg-[#F6F1E7] p-5 sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <h4 className="font-display text-lg font-bold text-[#050505]">{c.shuttleHighlightTitle}</h4>
                    <p className="text-sm text-[#3D3830]">{c.shuttleHighlightDesc}</p>
                  </div>
                  <a
                    href={PARTENOPEA_JUSTME_SHUTTLE_MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center bg-[#050505] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#F6F1E7] transition hover:bg-[#1E1C19]"
                  >
                    {c.ctaShuttleLabel}
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* CAPITOLO 04 · RECENSIONI CLIENTI VERIFICATE */}
        <VerifiedClientReviewsSection
          locale={locale}
          venueName={PARTENOPEA_JUSTME_VENUE.name}
          venueHint="justme"
          variant="dark"
        />

        {/* CAPITOLO 05 · CARTA CALDA #F6F1E7: Listino Prezzi, Biglietti, Tavoli VIP & Plinto Concierge */}
        <div id="official-xceed-booking" className="border-b border-[#050505] bg-[#F6F1E7] py-10 text-[#050505]">
          <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
            <section id="tables-vip-pricing" className="space-y-5">
              <div className="border-b border-[#050505] pb-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
                  {s17.pricingEyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505] sm:text-3xl">
                  {c.tiersHeading}
                </h2>
                <p className="mt-1 text-sm text-[#3D3830]">{c.tiersSubheading}</p>
              </div>

              <div className="divide-y divide-[#050505]/18 border-y border-[#050505]/25">
                {c.tiers.map((tier) => (
                  <div
                    key={tier.id}
                    className="flex flex-col justify-between gap-4 py-5 md:flex-row md:items-start"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-block bg-[#050505] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase text-[#F6F1E7]">
                          {tier.badge}
                        </span>
                        <span className="font-display text-xl font-extrabold text-[#050505]">{tier.price}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#050505]">{tier.title}</h3>
                      <p className="max-w-[58ch] text-sm leading-relaxed text-[#3D3830]">{tier.summary}</p>
                      <ul className="space-y-1 text-xs text-[#24201B] sm:text-sm">
                        {tier.bullets.map((b) => (
                          <li key={b}>• {b}</li>
                        ))}
                      </ul>
                    </div>

                    {tier.ctaKind === 'whatsapp' ? (
                      <a
                        href={tier.id === 'dinner-show-70' ? whatsappRestaurantUrl : whatsappVipFrontUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] shrink-0 items-center justify-center bg-[#25D366] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#050505] transition hover:bg-[#2EE472]"
                      >
                        {tier.ctaLabel}
                      </a>
                    ) : (
                      <a
                        href={PARTENOPEA_JUSTME_AFFILIATE_URL}
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                        className="inline-flex min-h-[44px] shrink-0 items-center justify-center bg-[#050505] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#F6F1E7] transition hover:bg-[#1E1C19]"
                      >
                        {tier.ctaLabel}
                      </a>
                    )}
                  </div>
                ))}
              </div>

              <p className="border border-[#050505]/25 bg-[#EAE3D5] px-4 py-3 text-xs font-medium leading-relaxed text-[#050505] sm:text-sm">
                {c.vipConciergeNote}
              </p>
            </section>

            <div className="bg-[#050505] p-6 text-[#F6F1E7] sm:p-8">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAE3D5]">
                {s17.conciergeEyebrow}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#F6F1E7] sm:text-3xl">
                {PARTENOPEA_JUSTME_VENUE.name}
              </h2>
              <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-[#C2B9AA]">
                {c.priceBadge}
              </p>
              <div className="mt-5 flex flex-col gap-3 md:flex-row md:flex-wrap">
                <a
                  href={PARTENOPEA_JUSTME_AFFILIATE_URL}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center bg-[#EAE3D5] px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-[#050505] transition hover:bg-[#F6F1E7]"
                >
                  {c.ctaXceedLabel}
                </a>
                <a
                  href={whatsappRestaurantUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event-cta-kind="table"
                  className="inline-flex min-h-[48px] items-center justify-center bg-[#25D366] px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-[#050505] transition hover:bg-[#2EE472]"
                >
                  WhatsApp {SITE_CONTACT.whatsapp.number}
                </a>
                <a
                  href="mailto:concierge@nightlifemilan.com"
                  className="inline-flex min-h-[48px] items-center justify-center border border-[#EAE3D5]/32 bg-[#141311] px-5 py-3 text-sm font-semibold text-[#F6F1E7] transition hover:border-[#EAE3D5]"
                >
                  concierge@nightlifemilan.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* CAPITOLO 06 · CARTA CALDA #F6F1E7: Condizioni Ufficiali, Protocollo Pagamento & FAQ */}
        <div className="border-b border-[#050505] bg-[#F6F1E7] py-10 text-[#050505]">
          <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6 lg:px-8">
            <section data-official-conditions>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#4A453E]">
                {s17.conditionsEyebrow}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505]">
                {s17.conditionsHeading}
              </h2>
              <ul className="mt-4 grid grid-cols-1 divide-y divide-[#050505]/15 border-y border-[#050505]/15 md:grid-cols-2 md:gap-x-8">
                {s17.regularConditions.map((cond) => (
                  <li key={cond} className="py-3.5 text-xs leading-relaxed text-[#050505] sm:text-sm">
                    {cond}
                  </li>
                ))}
              </ul>
            </section>

            <section id="payment-terms" className="space-y-4 border-t border-[#050505]/20 pt-8">
              <div className="space-y-1.5">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#4A453E]">
                  {terms.eyebrow}
                </p>
                <h2 className="font-display text-2xl font-bold uppercase text-[#050505]">
                  {terms.heading}
                </h2>
                <p className="text-sm text-[#3D3830]">{terms.subtitle}</p>
                <p className="inline-block border border-[#050505]/30 bg-[#EAE3D5] px-3 py-1 font-mono text-xs font-bold text-[#050505]">
                  {terms.methodsBadge}
                </p>
              </div>
              <ol className="grid list-none grid-cols-1 gap-3 pl-0 md:grid-cols-2">
                {terms.steps.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 border border-[#050505]/20 bg-[#FFFFFF] p-4 font-sans text-sm text-[#050505]"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center bg-[#050505] font-mono text-xs font-bold tabular-nums text-[#F6F1E7]">
                      {idx + 1}
                    </span>
                    <span className="min-w-0 flex-1 leading-relaxed">
                      {step.replace(/^\s*(?:\(\d+\)|[\d\u0660-\u0669\u06F0-\u06F9]+[.):、-])\s*/u, '')}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="text-xs text-[#4A453E]">{terms.note}</p>
            </section>

            <section id="faqs" className="border-t border-[#050505]/20 pt-8">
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
          locale={locale}
          venueName={PARTENOPEA_JUSTME_VENUE.name}
          conciergeWhatsAppHref={whatsappGeneralUrl}
          mode="reservation"
        />

        {/* CAPITOLO 08 · NOTTE #050505: Logistica, Mappa & Eventi Correlati */}
        <div className="bg-[#050505] pt-10 text-[#F6F1E7]">
          <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
            <section id="mappa-locale" className="space-y-6">
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-[#F6F1E7]">{c.logisticsHeading}</h2>
                {c.logisticsParagraphs.map((p, i) => (
                  <p key={i} className="text-sm leading-relaxed text-[#C2B9AA]">
                    {p}
                  </p>
                ))}
                <dl className="grid grid-cols-1 divide-y divide-[#F6F1E7]/14 border-y border-[#F6F1E7]/14 md:grid-cols-2 md:gap-x-8">
                  {c.logisticsFacts.map((lf) => (
                    <div key={lf.label} className="py-3">
                      <dt className="font-mono text-[11px] font-bold uppercase text-[#EAE3D5]">{lf.label}</dt>
                      <dd className="mt-1 text-xs text-[#F6F1E7] sm:text-sm">{lf.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-xl font-bold text-[#F6F1E7]">{c.mapHeading}</h3>
                <EventVenueMap
                  id="partenopea-justme-map"
                  mapUrl={mapEmbedUrl}
                  labels={c.mapLabels}
                />
              </div>
            </section>

            <section
              id="eventi-correlati"
              data-no-lightbox="true"
              data-event-crosslink-cards="partenopea-justme"
            >
              <h2 className="font-display text-2xl font-bold text-[#F6F1E7]">
                {s17.relatedHeading}
              </h2>
              <HumanEventCarousel locale={locale} ariaLabel={s17.relatedHeading} className="mt-6">
                <Link
                  href={justMeClubPath}
                  className="group flex flex-col overflow-hidden border border-[#F6F1E7]/16 bg-[#0B0A09] transition hover:border-[#EAE3D5]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#F6F1E7]/14 bg-[#050505]">
                    <Image
                      src="/images/venues/just-me-milano/just-me-milano-torre-branca-01.webp"
                      alt={c.venueBannerTitle}
                      fill
                      quality={92}
                      sizes="(max-width: 768px) 78vw, 340px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-xs font-bold uppercase text-[#EAE3D5]">
                      {c.venueBannerEyebrow}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#F6F1E7]">{c.venueBannerTitle}</h3>
                    <p className="mt-1.5 text-xs text-[#C2B9AA]">{c.venueBannerDesc}</p>
                  </div>
                </Link>

                <Link
                  href={capodannoPath(locale)}
                  className="group flex flex-col overflow-hidden border border-[#F6F1E7]/16 bg-[#0B0A09] transition hover:border-[#EAE3D5]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#F6F1E7]/14 bg-[#050505]">
                    <Image
                      src="/images/pillars/capodanno-hub-gala-01.webp"
                      alt="Capodanno 2027 Milano"
                      fill
                      quality={92}
                      sizes="(max-width: 768px) 78vw, 340px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-xs font-bold uppercase text-[#EAE3D5]">31.12.2026</p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#F6F1E7]">Capodanno 2027 Milano</h3>
                    <p className="mt-1.5 text-xs text-[#C2B9AA]">{c.dec31BannerDesc}</p>
                  </div>
                </Link>

                <Link
                  href={dec31Path}
                  className="group flex flex-col overflow-hidden border border-[#F6F1E7]/16 bg-[#0B0A09] transition hover:border-[#EAE3D5]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#F6F1E7]/14 bg-[#050505]">
                    <Image
                      src="/images/events/cards-4x5/capodanno-2027-posters/capodanno-justme-milano-torre-branca.webp"
                      alt={c.dec31BannerTitle}
                      fill
                      quality={92}
                      sizes="(max-width: 768px) 78vw, 340px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-xs font-bold uppercase text-[#EAE3D5]">
                      {c.dec31BannerEyebrow}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#F6F1E7]">{c.dec31BannerTitle}</h3>
                    <p className="mt-1.5 text-xs text-[#C2B9AA]">{c.dec31BannerDesc}</p>
                  </div>
                </Link>

                <Link
                  href={orthodoxPath}
                  className="group flex flex-col overflow-hidden border border-[#F6F1E7]/16 bg-[#0B0A09] transition hover:border-[#EAE3D5]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#F6F1E7]/14 bg-[#050505]">
                    <Image
                      src="/images/events/cards-4x5/orthodox-nye-2027/capodanno-ortodosso-justme-milano-2027.webp"
                      alt={c.orthodoxBannerTitle}
                      fill
                      quality={92}
                      sizes="(max-width: 768px) 78vw, 340px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-xs font-bold uppercase text-[#EAE3D5]">
                      {c.orthodoxBannerEyebrow}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#F6F1E7]">{c.orthodoxBannerTitle}</h3>
                    <p className="mt-1.5 text-xs text-[#C2B9AA]">{c.orthodoxBannerDesc}</p>
                  </div>
                </Link>
              </HumanEventCarousel>
            </section>
          </div>
        </div>
      </article>

      <SeoAuthorityHub lang={locale} pageKey="justme-partenopea-2026" pagePath={canonicalPath} />
    </main>
  );
}
