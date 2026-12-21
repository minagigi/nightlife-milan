import Image from 'next/image';
import EditorialPageSections from '@/components/EditorialPageSections';
import BnplPaymentStrip from '@/components/BnplPaymentStrip';
import EventConciergeEndSection from '@/components/EventConciergeEndSection';
import EventImagesCarousel2s from '@/components/EventImagesCarousel2s';
import VerifiedClientReviewsSection from '@/components/VerifiedClientReviewsSection';
import BergamoBresciaListinoSection from '@/components/BergamoBresciaListinoSection';
import EventVenueMap from '@/components/EventVenueMap';
import Link from '@/components/LocalizedLink';
import { HumanEventCarousel } from '@/components/HumanEventCarousel';
import { SITE_CONTACT } from '@/config/contact';
import { getBergamoBresciaNightLocalized } from '@/lib/bergamo-brescia/activeNights35';
import { getEventLayoutSectionsCopy35, interpolateLayoutTpl } from '@/lib/i18n/eventLayoutSections35';
import { getEventVenueCopy } from '@/lib/i18n/eventVenueCopy';
import { getLocalizedDir35 } from '@/lib/i18n/dirTokens35';
import { getLocaleDef, localePrefix, type LocaleCode } from '@/lib/i18n/localeRegistry';
import { buildSeoEventImagePack } from '@/lib/seoEventImages';
import { notFound } from 'next/navigation';
import { getVenueCardPhoto4x5 } from '@/lib/siteCardAssets4x5';

const BASE_URL = process.env.APP_URL || 'https://nightlifemilan.com';

export default function BergamoBresciaEventDetailView({
  idOrSlug,
  locale: rawLocale,
}: {
  idOrSlug: string;
  locale: LocaleCode | string;
}) {
  const locale: LocaleCode = getLocaleDef(rawLocale)?.code || 'en';
  const detail = getBergamoBresciaNightLocalized(idOrSlug, locale);
  if (!detail) notFound();

  const { seed, ui } = detail;
  const lp = localePrefix(locale);
  const eventsDir = getLocalizedDir35('events', locale);
  const canonicalUrl = `${BASE_URL}${detail.canonicalPath}`;
  const mapCopy = getEventVenueCopy(locale);
  const layoutCopy = getEventLayoutSectionsCopy35(locale);
  const s17 = layoutCopy.s17;

  const isIt = locale === 'it';
  const dress = isIt ? seed.dressIt : seed.dressEn;
  const highway = isIt ? seed.highwayExitIt : seed.highwayExitEn;
  const fullAddr = `${seed.streetAddress}, ${seed.postalCode} ${seed.city} (${seed.province})`;

  const seoImages = buildSeoEventImagePack({
    locale,
    eventSlug: detail.slug,
    venueName: seed.venueName,
    h1: detail.h1,
    h2List: [ui.overviewHeading, ui.tiersHeading],
    h3List: [ui.scheduleHeading, ui.mapHeading],
    categorySlug: seed.hasDinner ? 'dinner-show' : 'club-night',
    music: seed.genres.join(' · '),
    dressCode: `${seed.minAge} · ${dress}`,
    posterSrc: seed.posterSrc,
    customAssetKeys: [...seed.assetKeys],
  });

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: ui.homeLabel, item: `${BASE_URL}${lp || '/'}` },
      { '@type': 'ListItem', position: 2, name: ui.eventsLabel, item: `${BASE_URL}${lp}/${eventsDir}` },
      { '@type': 'ListItem', position: 3, name: ui.hubLabel, item: `${BASE_URL}${detail.hubPath}` },
      { '@type': 'ListItem', position: 4, name: detail.h1, item: canonicalUrl },
    ],
  };

  const eventJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: detail.h1,
    description: detail.metaDescription,
    url: canonicalUrl,
    image: seoImages.schemaImages,
    provider: {
      '@type': 'Organization',
      name: 'Nightlife Milan',
      url: BASE_URL,
      telephone: '+393519127047',
    },
    areaServed: {
      '@type': 'City',
      name: seed.city,
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: detail.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  const mapEmbedUrl = `https://maps.google.com/maps?q=${seed.latitude},${seed.longitude}&hl=${encodeURIComponent(locale)}&z=15&output=embed`;

  const tocItems = [
    ...(seoImages.gallery.length > 0 ? [{ id: 'galleria-seo', label: ui.tocGallery, primary: true }] : []),
    { id: 'panoramica', label: ui.tocOverview },
    { id: 'recensioni-clienti', label: layoutCopy.reviews.tocLabel },
    { id: 'formule-tavoli', label: ui.tocTiers, accent: true },
    { id: 'faq-evento', label: ui.tocFaq },
    { id: 'servizio-concierge', label: layoutCopy.concierge.tocLabel },
    { id: 'mappa-logistica', label: ui.tocMap },
  ];

  const venueCardPhoto = getVenueCardPhoto4x5(
    seed.clubKey === 'setai'
      ? 'setai-club-bergamo'
      : seed.clubKey === 'capogiro'
        ? 'capogiro-curno-bergamo'
        : seed.clubKey === 'tiky'
          ? 'tiky-klub-seriate-bergamo'
          : seed.clubKey === 'zeroclub'
            ? 'zero-club-bergamo'
            : seed.clubKey === 'qiclubbing'
              ? 'qi-clubbing-erbusco-brescia'
              : 'number-one-corte-franca-brescia',
  );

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
                {ui.homeLabel}
              </Link>
              <span>/</span>
              <Link href={`${lp}/${eventsDir}`} className="hover:text-[#F6F1E7]">
                {ui.eventsLabel}
              </Link>
              <span>/</span>
              <Link href={detail.hubPath} className="hover:text-[#F6F1E7]">
                {ui.hubLabel}
              </Link>
              <span>/</span>
              <span className="font-medium text-[#F6F1E7]">{seed.venueName}</span>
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
                  <span className="bg-[#F6F1E7] px-3 py-1 font-mono text-xs font-bold uppercase text-[#050505]">
                    {detail.badgeText}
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
                        {ui.uponRequest} · WhatsApp
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {s17.hoursLabel}
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[#F6F1E7]">
                        {detail.whenLabel}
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
                        {seed.minAge} · {dress}
                      </dd>
                    </div>
                    <div className="py-3 md:col-span-2">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {s17.musicFormatLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F6F1E7]">
                        {seed.genres.join(' · ')}
                      </dd>
                    </div>
                    <div className="py-3 md:col-span-2">
                      <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C2B9AA]">
                        {s17.addressLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#F6F1E7]">
                        {fullAddr} · A4 {highway}
                      </dd>
                    </div>
                  </dl>
                </section>

                <nav aria-label={ui.tocTitle} className="mt-4 border-t border-[#F6F1E7]/14 pt-4">
                  <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#C2B9AA]">
                    {ui.tocTitle}
                  </p>
                  <ul className="flex gap-2 overflow-x-auto pb-1.5 text-xs font-bold md:flex-wrap md:overflow-visible md:pb-0">
                    {tocItems.map((item) => (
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
                id="galleria-seo"
                aria-label={seoImages.sectionHeading}
                data-seo-flow-gallery={`bg-bs-${seed.id}`}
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

        {/* CAPITOLO 03 · CHAMPAGNE #EAE3D5: Panoramica, Atmosfera & Programma Orario */}
        <div className="border-y border-[#050505] bg-[#EAE3D5] py-10 text-[#050505]">
          <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
            <section id="panoramica" className="space-y-6">
              <div className="border-b border-[#050505] pb-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
                  {s17.programEyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505] sm:text-3xl">
                  {ui.overviewHeading}
                </h2>
              </div>

              <ul className="grid grid-cols-1 divide-y divide-[#050505]/15 border-b border-[#050505]/15 md:grid-cols-2 md:gap-x-8">
                <li className="py-3 text-sm font-medium text-[#050505] sm:text-base">
                  • {seed.venueName} · {fullAddr}
                </li>
                <li className="py-3 text-sm font-medium text-[#050505] sm:text-base">
                  • {detail.whenLabel} · {seed.genres.join(' · ')}
                </li>
                <li className="py-3 text-sm font-medium text-[#050505] sm:text-base">
                  • {s17.dressCodeLabel}: {seed.minAge} · {dress}
                </li>
                <li className="py-3 text-sm font-medium text-[#050505] sm:text-base">
                  • A4 {highway} (~{seed.driveMinutesFromMilan} min Milano)
                </li>
              </ul>

              <div className="space-y-3">
                <p className="max-w-[68ch] text-base font-medium leading-relaxed text-[#050505]">
                  {detail.quickAnswer}
                </p>
                {detail.overviewParagraphs.map((para, idx) => (
                  <p key={idx} className="max-w-[68ch] text-base leading-relaxed text-[#24201B]">
                    {para}
                  </p>
                ))}
              </div>

              <div id="programma-orari" className="border-t border-[#050505]/20 pt-6">
                <h3 className="font-display text-xl font-bold text-[#050505] sm:text-2xl">
                  {ui.scheduleHeading}
                </h3>
                <ol className="mt-4 grid grid-cols-1 divide-y divide-[#050505]/15 border-t border-[#050505]/15 md:grid-cols-2 md:gap-x-8 lg:grid-cols-3">
                  {detail.scheduleSteps.map((step) => (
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
            </section>
          </div>
        </div>

        {/* CAPITOLO 04 · RECENSIONI CLIENTI VERIFICATE */}
        <VerifiedClientReviewsSection
          locale={locale}
          venueName={seed.venueName}
          venueHint={seed.venueId}
          variant="dark"
        />

        {/* CAPITOLO 05 · CARTA CALDA #F6F1E7: Formule, Tavoli VIP, Listino Ufficiale & Plinto Concierge */}
        <div id="formule-tavoli" className="border-b border-[#050505] bg-[#F6F1E7] py-10 text-[#050505]">
          <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
            <div>
              <div className="border-b border-[#050505] pb-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
                  {s17.pricingEyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505] sm:text-3xl">
                  {ui.tiersHeading} · {seed.venueName}
                </h2>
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
                      {ui.bookWaCta}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <BergamoBresciaListinoSection
              locale={locale}
              venueId={seed.venueId}
              venueName={seed.venueName}
              bookingHref={detail.waMainUrl}
              day={seed.kind === 'weekly' ? seed.dayKey : undefined}
            />

            <div className="bg-[#050505] p-6 text-[#F6F1E7] sm:p-8">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAE3D5]">
                {s17.conciergeEyebrow}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#F6F1E7] sm:text-3xl">
                {s17.conciergeHeading}
              </h2>
              <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-[#C2B9AA]">
                {interpolateLayoutTpl(s17.conciergeSubtitleTpl, { venue: seed.venueName })}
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
                <Link
                  href={detail.hubPath}
                  className="inline-flex min-h-[48px] items-center justify-center bg-[#EAE3D5] px-5 py-3 text-sm font-bold text-[#050505] transition hover:bg-[#F6F1E7]"
                >
                  {ui.openHubCta} →
                </Link>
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

            <section id="faq-evento" className="border-t border-[#050505]/20 pt-8">
              <h2 className="font-display text-2xl font-bold uppercase text-[#050505]">
                {ui.faqHeading}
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

        {/* CAPITOLO 08 · NOTTE #050505: Logistica A4, Mappa & Eventi Correlati */}
        <div className="bg-[#050505] pt-10 text-[#F6F1E7]">
          <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
            <section id="mappa-logistica" className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#F6F1E7]">{ui.mapHeading}</h2>
                <p className="mt-1 text-sm text-[#C2B9AA]">
                  {fullAddr} · A4 {highway}
                </p>
              </div>

              <dl className="grid grid-cols-1 divide-y divide-[#F6F1E7]/14 border-y border-[#F6F1E7]/14 md:grid-cols-3 md:gap-x-8 md:divide-y-0">
                {seoImages.ux.logistics.items.map((logItem) => (
                  <div key={logItem.label} className="py-3.5">
                    <dt className="font-mono text-xs font-bold uppercase text-[#EAE3D5]">
                      {logItem.label}
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-[#C2B9AA] sm:text-sm">
                      {logItem.text}
                    </dd>
                  </div>
                ))}
              </dl>

              <EventVenueMap
                id={`map-${seed.id}`}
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
              data-event-crosslink-cards="bergamo-brescia"
            >
              <h2 className="font-display text-2xl font-bold text-[#F6F1E7]">
                {s17.relatedHeading}
              </h2>
              <HumanEventCarousel locale={rawLocale} ariaLabel={s17.relatedHeading} className="mt-6">
                <Link
                  href={detail.nyePath}
                  className="group flex flex-col overflow-hidden border border-[#F6F1E7]/16 bg-[#0B0A09] transition hover:border-[#EAE3D5]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#F6F1E7]/14 bg-[#050505]">
                    <Image
                      src={`/images/events/cards-4x5/capodanno-2027-posters/${seed.nyeSlug}.webp`}
                      alt={`${seed.venueName} · Capodanno 2027`}
                      fill
                      quality={92}
                      sizes="(max-width: 768px) 78vw, 340px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-xs font-bold uppercase text-[#EAE3D5]">
                      31/12/2026 · {seed.city} ({seed.province})
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#F6F1E7]">
                      {seed.venueName} · Capodanno 2027
                    </h3>
                    <p className="mt-1.5 text-xs text-[#C2B9AA]">{ui.openNyeCta}</p>
                  </div>
                </Link>

                <Link
                  href={detail.clubPath}
                  className="group flex flex-col overflow-hidden border border-[#F6F1E7]/16 bg-[#0B0A09] transition hover:border-[#EAE3D5]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#F6F1E7]/14 bg-[#050505]">
                    <Image
                      src={venueCardPhoto}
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
                    <p className="mt-1.5 text-xs text-[#C2B9AA]">{ui.openClubCta}</p>
                  </div>
                </Link>
              </HumanEventCarousel>
            </section>
          </div>
        </div>
      </article>

      <EditorialPageSections locale={locale} path={detail.canonicalPath} />
    </main>
  );
}
