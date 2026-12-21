import Image from 'next/image';
import EventVenueMap from '@/components/EventVenueMap';
import BnplPaymentStrip from '@/components/BnplPaymentStrip';
import EventConciergeEndSection from '@/components/EventConciergeEndSection';
import EventImagesCarousel2s from '@/components/EventImagesCarousel2s';
import VerifiedClientReviewsSection from '@/components/VerifiedClientReviewsSection';
import Link from '@/components/LocalizedLink';
import SeoAuthorityHub from '@/components/SeoAuthorityHub';
import { HumanEventCarousel } from '@/components/HumanEventCarousel';
import { SITE_CONTACT } from '@/config/contact';
import { getAxelGroupEventLocalized } from '@/lib/axel-group-events/events35';
import { getCapodannoMasterSeo35 } from '@/lib/capodanno/capodannoMasterSeo35';
import { getEventLayoutSectionsCopy35, interpolateLayoutTpl } from '@/lib/i18n/eventLayoutSections35';
import { getEventVenueCopy } from '@/lib/i18n/eventVenueCopy';
import { getLocalizedDir35 } from '@/lib/i18n/dirTokens35';
import { getLocaleDef, localePrefix, type LocaleCode } from '@/lib/i18n/localeRegistry';
import { buildSeoEventImagePack } from '@/lib/seoEventImages';
import { notFound } from 'next/navigation';
import { VoiceCallButton, VoiceCallMobileBar } from '@/components/voice/VoiceCallCta';

const BASE_URL = process.env.APP_URL || 'https://nightlifemilan.com';

export default function AxelGroupDatedEventDetailView({
  idOrSlug,
  locale: rawLocale,
}: {
  idOrSlug: string;
  locale: LocaleCode | string;
}) {
  const locale: LocaleCode = getLocaleDef(rawLocale)?.code || 'en';
  const detail = getAxelGroupEventLocalized(idOrSlug, locale);
  if (!detail) return notFound();

  const { seed } = detail;
  const lp = localePrefix(locale);
  const eventsDir = getLocalizedDir35('events', locale);
  const canonicalUrl = `${BASE_URL}${detail.canonicalPath}`;
  const mapCopy = getEventVenueCopy(locale);
  const layoutCopy = getEventLayoutSectionsCopy35(locale);
  const s17 = layoutCopy.s17;
  const masterSeo = getCapodannoMasterSeo35(locale);

  const seoImages = buildSeoEventImagePack({
    locale,
    eventSlug: detail.slug,
    venueName: seed.venueName,
    h1: detail.h1,
    h2List: [detail.overviewHeading, detail.formatsHeading],
    h3List: [detail.timelineHeading, detail.howTitle],
    categorySlug: seed.venueType === 'pineta' ? 'dinner-show' : 'special-event',
    music: seed.genres.join(' · '),
    dressCode: `${seed.minAge} · Smart Club Attire`,
    posterSrc: seed.posterSrc,
    customAssetKeys: seed.assetKeys,
  });

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: detail.homeLabel, item: `${BASE_URL}${lp || '/'}` },
      { '@type': 'ListItem', position: 2, name: detail.eventsLabel, item: `${BASE_URL}${lp}/${eventsDir}` },
      { '@type': 'ListItem', position: 3, name: detail.h1, item: canonicalUrl },
    ],
  };

  const eventJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: detail.h1,
    description: detail.metaDescription,
    url: canonicalUrl,
    startDate: seed.startISO,
    endDate: seed.endISO,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    image: seoImages.schemaImages,
    location: {
      '@type': 'Place',
      name: seed.venueName,
      address: {
        '@type': 'PostalAddress',
        streetAddress: seed.streetAddress,
        addressLocality: seed.city,
        addressRegion: seed.province,
        postalCode: seed.postalCode,
        addressCountry: 'IT',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: seed.latitude,
        longitude: seed.longitude,
      },
    },
    performer: {
      '@type': 'PerformingGroup',
      name: seed.performer,
    },
    organizer: {
      '@type': 'Organization',
      name: 'Nightlife Milan',
      url: BASE_URL,
      telephone: '+39 351 912 7047',
    },
    offers: {
      '@type': 'Offer',
      name: `${seed.seriesName} · ${seed.venueName}`,
      price: String(seed.entryEur),
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      url: canonicalUrl,
      validFrom: '2026-11-27T00:00:00+01:00',
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: detail.faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const mapEmbedUrl = `https://www.google.com/maps?q=${seed.latitude},${seed.longitude}&hl=${encodeURIComponent(locale)}&z=15&output=embed`;
  const venueCardImg =
    seed.venueType === 'pineta'
      ? '/images/events/cards-4x5/partner-clubs/pineta-club-milano.webp'
      : '/images/seo-events/master/zangola-campiglio-05.webp';
  const nyeCardImg =
    seed.venueType === 'pineta'
      ? '/images/events/cards-4x5/capodanno-2027-posters/capodanno-pineta-milano.webp'
      : '/images/events/cards-4x5/capodanno-2027-posters/capodanno-in-baita-motoslitta-livigno-bormio-madesimo-tonale.webp';
  const fourthCardImg = '/images/events/cards-4x5/pillars/special-events-hub-card.webp';
  const fourthCardHref = detail.specialHubPath;
  const tocLabelById = new Map(detail.tocItems.map((item) => [item.id, item.label]));
  const orderedTocItems = [
    ...(seoImages.gallery.length > 0
      ? [{ id: 'galleria-seo-flow', label: masterSeo.tocPhotos, primary: true }]
      : []),
    { id: 'overview', label: tocLabelById.get('overview') || detail.overviewHeading },
    { id: 'recensioni-clienti', label: layoutCopy.reviews.tocLabel },
    { id: 'formulas-vip', label: tocLabelById.get('formulas-vip') || detail.formatsHeading, accent: true },
    { id: 'faqs', label: tocLabelById.get('faqs') || detail.faqHeading },
    { id: 'servizio-concierge', label: layoutCopy.concierge.tocLabel },
    { id: 'mappa-locale', label: detail.mapHeading },
  ];

  return (
    <main
      data-layout-alt="alternativa-02-capitoli-colore-netto"
      className="min-h-screen bg-[#050505] pb-20 text-[#F6F1E7]"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <article className="w-full">
        {/* CAPITOLO 01 · NOTTE #050505: Locandina 4:5, Sintesi Rapida S17 & Indice Compatto */}
        <div className="bg-[#050505] pb-8 pt-3 text-[#F6F1E7] sm:pt-4">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-[#C2B9AA] sm:mb-4">
              <Link href={lp || '/'} className="hover:text-[#F6F1E7]">
                {detail.homeLabel}
              </Link>
              <span>/</span>
              <Link href={`${lp}/${eventsDir}`} className="hover:text-[#F6F1E7]">
                {detail.eventsLabel}
              </Link>
              <span>/</span>
              <Link href={detail.specialHubPath} className="hover:text-[#F6F1E7]">
                {detail.specialLabel}
              </Link>
              <span>/</span>
              <span className="font-medium text-[#F6F1E7]">{detail.dateBadge}</span>
            </nav>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
              <div className="lg:col-span-5">
                <div className="aspect-[4/5] w-full overflow-hidden border border-[#F6F1E7]/18 bg-[#050505]">
                  <Image
                    src={seoImages.poster.src}
                    alt={seoImages.poster.alt}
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
                    {detail.dateBadge}
                  </span>
                  <span className="border border-[#F6F1E7]/30 bg-[#050505] px-3 py-1 text-xs font-semibold text-[#F6F1E7]">
                    {seed.city} ({seed.province})
                  </span>
                  <span className="bg-[#25D366] px-3 py-1 font-mono text-xs font-extrabold uppercase text-[#050505]">
                    {seed.minAge}
                  </span>
                </div>

                <h1 className="font-display text-3xl font-bold uppercase leading-[1.03] text-[#F6F1E7] sm:text-5xl">
                  {detail.h1}
                </h1>
                <p className="mt-2.5 max-w-[60ch] font-sans text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
                  {detail.subtitle}
                </p>

                <section data-s17-summary-grid className="mt-6 border-t border-[#F6F1E7]/16">
                  <dl className="grid grid-cols-1 divide-y divide-[#F6F1E7]/14 md:grid-cols-2 md:gap-x-8">
                    <div className="py-3">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#EAE3D5]">
                        {s17.pricesLabel}
                      </dt>
                      <dd className="mt-0.5 font-display text-lg font-extrabold text-[#F6F1E7]">
                        {detail.priceBadge}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {s17.hoursLabel}
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[#F6F1E7]">
                        {seed.hours}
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
                        {seoImages.outfitLabel}
                      </dd>
                    </div>
                    <div className="py-3 md:col-span-2">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {s17.musicFormatLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F6F1E7]">
                        {seed.performer} · {seed.genres.join(' · ')}
                      </dd>
                    </div>
                    <div className="py-3 md:col-span-2">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {s17.addressLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F6F1E7]">
                        {seed.venueName} · {seed.streetAddress}, {seed.city}
                      </dd>
                    </div>
                  </dl>
                </section>

                {/zangola/i.test(seed.venueName) && (
                  <VoiceCallButton locale={locale} topic={`${detail.h1} · ${seed.venueName}`} backPath={detail.canonicalPath} className="mt-4" />
                )}

                <nav aria-label={detail.tocTitle} className="mt-4 border-t border-[#F6F1E7]/14 pt-4">
                  <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#C2B9AA]">
                    {detail.tocTitle}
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
            {seoImages.gallery.length > 0 ? (
              <section
                id="galleria-seo-flow"
                aria-label={seoImages.sectionHeading}
                data-seo-flow-gallery={`axel-group-${seed.id}`}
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
                  venueName={seed.venueName}
                />
              </section>
            ) : null}

            <figure
              data-capodanno-poster-detail
              className={`grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10 ${
                seoImages.gallery.length > 0 ? 'border-t border-[#F6F1E7]/16 pt-8' : ''
              }`}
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

        {/* CAPITOLO 03 · CHAMPAGNE #EAE3D5: Programma, Atmosfera, Orari & Dress Code */}
        <div className="border-y border-[#050505] bg-[#EAE3D5] py-10 text-[#050505]">
          <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
            <section id="overview" className="space-y-6">
              <div className="border-b border-[#050505] pb-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
                  {s17.programEyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505] sm:text-3xl">
                  {detail.overviewHeading}
                </h2>
              </div>

              <ul className="grid grid-cols-1 divide-y divide-[#050505]/15 border-b border-[#050505]/15 md:grid-cols-2 md:gap-x-8">
                {detail.quickFacts.slice(0, 4).map((fact) => (
                  <li key={fact.label} className="py-3 text-sm font-medium text-[#050505] sm:text-base">
                    • <strong>{fact.label}:</strong> {fact.value}
                  </li>
                ))}
              </ul>

              <div className="space-y-3">
                {detail.overviewParagraphs.map((para, idx) => (
                  <p key={idx} className="max-w-[68ch] text-base leading-relaxed text-[#24201B]">
                    {para}
                  </p>
                ))}
              </div>

              <div id="evening-timeline" className="border-t border-[#050505]/20 pt-6">
                <h3 className="font-display text-xl font-bold text-[#050505] sm:text-2xl">
                  {detail.timelineHeading}
                </h3>
                <p className="mt-1 text-sm text-[#3D3830]">{detail.timelineSub}</p>
                <ol className="mt-4 grid grid-cols-1 divide-y divide-[#050505]/15 border-t border-[#050505]/15 md:grid-cols-2 md:gap-x-8 lg:grid-cols-3">
                  {detail.timelineSteps.map((step) => (
                    <li key={`${step.time}-${step.title}`} className="py-3.5">
                      <span className="inline-block bg-[#050505] px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-[#F6F1E7]">
                        {step.time}
                      </span>
                      <p className="mt-1.5 text-sm font-bold text-[#050505]">{step.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#3D3830] sm:text-sm">{step.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div id="dress-logistics" className="space-y-5 border-t border-[#050505]/20 pt-6">
                <div>
                  <h3 className="font-display text-xl font-bold uppercase text-[#050505] sm:text-2xl">
                    {detail.dressHeading}
                  </h3>
                  <p className="mt-1 text-sm text-[#3D3830]">{detail.dressSub}</p>
                </div>
                <div className="grid grid-cols-1 divide-y divide-[#050505]/15 border-y border-[#050505]/15 md:grid-cols-2 md:gap-x-8 md:divide-y-0">
                  <div className="py-4">
                    <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#050505]">
                      {detail.dressOkTitle}
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#24201B]">
                      {detail.dressOk.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="py-4">
                    <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#4A453E]">
                      {detail.dressNoTitle}
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#3D3830]">
                      {detail.dressNo.map((item) => (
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
          locale={locale}
          venueName={seed.venueName}
          venueHint={seed.venueType}
          variant="dark"
        />

        {/* CAPITOLO 05 · CARTA CALDA #F6F1E7: Prezzi, Formule, Tavoli VIP & Plinto Concierge */}
        <div id="formulas-vip" className="border-b border-[#050505] bg-[#F6F1E7] py-10 text-[#050505]">
          <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
            <div>
              <div className="border-b border-[#050505] pb-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
                  {s17.pricingEyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505] sm:text-3xl">
                  {detail.formatsHeading}
                </h2>
                <p className="mt-1 text-sm text-[#3D3830]">{detail.formatsSub}</p>
              </div>

              <div className="mt-4 divide-y divide-[#050505]/18 border-y border-[#050505]/25">
                {detail.tiers.map((tier) => (
                  <div
                    key={tier.title}
                    className="flex flex-col justify-between gap-4 py-4 md:flex-row md:items-center"
                  >
                    <div className="space-y-1">
                      <span className="inline-block bg-[#050505] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase text-[#F6F1E7]">
                        {tier.badge}
                      </span>
                      <h3 className="font-display text-xl font-bold text-[#050505]">{tier.title}</h3>
                      <p className="max-w-[58ch] text-sm leading-relaxed text-[#3D3830]">{tier.detail}</p>
                    </div>
                    <a
                      href={tier.waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center bg-[#25D366] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#050505] transition hover:bg-[#2EE472]"
                    >
                      {detail.ctaWa}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div id="how-to-book" className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {detail.howSteps.map((step) => (
                <div key={step.num} className="border border-[#050505]/25 bg-[#FFFFFF] p-5 text-[#050505]">
                  <span className="inline-block bg-[#050505] px-2.5 py-0.5 font-mono text-xs font-bold text-[#F6F1E7]">
                    {step.num}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#050505]">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#24201B]">{step.detail}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#050505] p-6 text-[#F6F1E7] sm:p-8">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAE3D5]">
                {s17.conciergeEyebrow}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#F6F1E7] sm:text-3xl">
                {detail.howTitle}
              </h2>
              <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-[#C2B9AA]">
                {detail.waNote}
              </p>
              <div className="mt-5 flex flex-col gap-3 md:flex-row md:flex-wrap">
                <a
                  href={detail.waMainUrl}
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

        {/* CAPITOLO 06 · CARTA CALDA #F6F1E7: Condizioni Ufficiali & FAQ */}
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

            <section id="faqs" className="border-t border-[#050505]/20 pt-8">
              <h2 className="font-display text-2xl font-bold uppercase text-[#050505]">
                {detail.faqHeading}
              </h2>
              <div className="mt-4 divide-y divide-[#050505]/15 border-y border-[#050505]/15">
                {detail.faqs.map((faq, idx) => (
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
          venueName={seed.venueName}
          conciergeWhatsAppHref={detail.waMainUrl}
          mode="reservation"
        />

        {/* CAPITOLO 08 · NOTTE #050505: Logistica, Mappa & Eventi Correlati */}
        <div className="bg-[#050505] pt-10 text-[#F6F1E7]">
          <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
            <section id="mappa-locale" className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#F6F1E7]">{detail.mapHeading}</h2>
              <div className="space-y-2 text-sm leading-relaxed text-[#C2B9AA]">
                {detail.logisticsParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <EventVenueMap
                id={`map-axel-${seed.id}`}
                mapUrl={mapEmbedUrl}
                labels={{
                  loadMap: mapCopy.loadMap,
                  mapTitle: `${seed.venueName} · ${seed.city} (${seed.province})`,
                  privacyLoadNotice: mapCopy.privacyLoadNotice,
                }}
              />
            </section>

            <section
              id="eventi-correlati"
              data-no-lightbox="true"
              data-event-crosslink-cards="axel-group-dated"
            >
              <h2 className="font-display text-2xl font-bold text-[#F6F1E7]">
                {s17.relatedHeading}
              </h2>
              <HumanEventCarousel locale={rawLocale} ariaLabel={s17.relatedHeading} className="mt-6">
                <Link
                  href={detail.nextEventPath}
                  className="group flex flex-col overflow-hidden border border-[#F6F1E7]/16 bg-[#0B0A09] transition hover:border-[#EAE3D5]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#F6F1E7]/14 bg-[#050505]">
                    <Image
                      src={detail.nextEventSeed.card4x5Src}
                      alt={`${detail.nextEventSeed.seriesName} · ${detail.nextEventSeed.venueName}`}
                      fill
                      quality={92}
                      sizes="(max-width: 768px) 78vw, 340px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-xs font-bold uppercase text-[#EAE3D5]">
                      {detail.nextEventSeed.ymd} · {detail.nextEventSeed.city}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#F6F1E7]">
                      {detail.nextEventSeed.seriesName} · {detail.nextEventSeed.performer}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#C2B9AA]">{detail.ctaNext}</p>
                  </div>
                </Link>

                <Link
                  href={detail.clubPath}
                  className="group flex flex-col overflow-hidden border border-[#F6F1E7]/16 bg-[#0B0A09] transition hover:border-[#EAE3D5]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#F6F1E7]/14 bg-[#050505]">
                    <Image
                      src={venueCardImg}
                      alt={seed.venueName}
                      fill
                      quality={92}
                      sizes="(max-width: 768px) 78vw, 340px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-xs font-bold uppercase text-[#EAE3D5]">
                      {seed.city} ({seed.province})
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#F6F1E7]">{seed.venueName}</h3>
                    <p className="mt-1.5 text-xs text-[#C2B9AA]">{detail.ctaClub}</p>
                  </div>
                </Link>

                <Link
                  href={detail.nyePath}
                  className="group flex flex-col overflow-hidden border border-[#F6F1E7]/16 bg-[#0B0A09] transition hover:border-[#EAE3D5]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#F6F1E7]/14 bg-[#050505]">
                    <Image
                      src={nyeCardImg}
                      alt={detail.ctaNye}
                      fill
                      quality={92}
                      sizes="(max-width: 768px) 78vw, 340px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-xs font-bold uppercase text-[#EAE3D5]">31/12/2026</p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#F6F1E7]">{detail.ctaNye}</h3>
                    <p className="mt-1.5 text-xs text-[#C2B9AA]">
                      {interpolateLayoutTpl(s17.conciergeSubtitleTpl, { venue: seed.venueName }).slice(0, 80)}
                    </p>
                  </div>
                </Link>

                <Link
                  href={fourthCardHref}
                  className="group flex flex-col overflow-hidden border border-[#F6F1E7]/16 bg-[#0B0A09] transition hover:border-[#EAE3D5]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#F6F1E7]/14 bg-[#050505]">
                    <Image
                      src={fourthCardImg}
                      alt={detail.specialLabel}
                      fill
                      quality={92}
                      sizes="(max-width: 768px) 78vw, 340px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-xs font-bold uppercase text-[#EAE3D5]">2026 / 2027</p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#F6F1E7]">{detail.specialLabel}</h3>
                    <p className="mt-1.5 text-xs text-[#C2B9AA]">{detail.eventsLabel}</p>
                  </div>
                </Link>
              </HumanEventCarousel>
            </section>
          </div>
        </div>
      </article>

      <SeoAuthorityHub lang={locale} pageKey={`axel-group-${seed.id}`} pagePath={detail.canonicalPath} />
      {/zangola/i.test(seed.venueName) ? (
        <VoiceCallMobileBar locale={locale} topic={`${detail.h1} · ${seed.venueName}`} backPath={detail.canonicalPath} />
      ) : null}
    </main>
  );
}
