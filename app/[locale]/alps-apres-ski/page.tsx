import { getWords35 } from '@/lib/capodanno/capodannoUi35';
import { isSoldOutBadgeNye, isSoldOutPricesVisibleNye } from '@/lib/capodanno/soldOutPricesVisibleNye';
import { Metadata } from 'next';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Mountain,
  Ticket,
} from 'lucide-react';
import { notFound } from 'next/navigation';
import AlpineWinterExplorer, {
  type AlpineClusterKey,
  type AlpineEventCardViewModel,
} from '@/components/AlpineWinterExplorer';
import BnplPaymentStrip from '@/components/BnplPaymentStrip';
import EditorialPageSections from '@/components/EditorialPageSections';
import EventVenueMap from '@/components/EventVenueMap';
import Link from '@/components/LocalizedLink';
import PageContextualToc from '@/components/PageContextualToc';
import { getAlpineWinterHubCopy35 } from '@/lib/alpine-winter/hubCopy35';
import {
  formatCapodannoHours35,
  formatCapodannoPriceBadge35,
  getCapodannoLocalizedEventContent,
} from '@/lib/capodanno/i18n';
import { capodannoEventPath, capodannoPath } from '@/lib/capodanno/routes';
import { getCapodannoEventBySlug } from '@/lib/capodannoEvents';
import { getConciergeBookingUrl } from '@/lib/conciergeBooking';
import { getLocalizedDir35 } from '@/lib/i18n/dirTokens35';
import { getEventVenueCopy } from '@/lib/i18n/eventVenueCopy';
import { getHubSeoMeta35 } from '@/lib/i18n/hubSeoMeta35';
import {
  canonicalPageUrl,
  getLocaleDef,
  hreflangAlternates,
  isEnabledLocale,
  localePrefix,
  type LocaleCode,
} from '@/lib/i18n/locales';
import {
  getLocalizedEventSlug35,
  getLocalizedSeoPagePath35,
} from '@/lib/i18n/localizedSlugs35';
import { getOctoberEventCopy, getOctoberEventSlug } from '@/lib/october-events/copy';
import { OCTOBER_EVENTS } from '@/lib/octoberEvents';
import { formatOctoberEventDate, formatOctoberEventTime } from '@/lib/octoberEventSeo';
import {
  CAPODANNO_2027_WINDOW,
  computeEventEffectiveEndMs,
  formatActiveEventRangeLabel,
  formatDotDateRome,
  isFutureOrLiveEvent,
  isMultiDayProgramSpan,
  parseRomeAwareTimestampMs,
} from '@/lib/futureEventCutoff';
import { seoRobots, seoTitle, withWhatsApp } from '@/lib/seoMetadata';

export const revalidate = 1800;

const BASE_URL = process.env.APP_URL || 'https://nightlifemilan.com';
const HUB_POSTER_SRC = '/images/venues/editorial/super-g-cervinia-card.webp';

const ALPINE_NYE_SPECS: ReadonlyArray<{
  slug: string;
  cluster: Exclude<AlpineClusterKey, 'all'>;
  altitudeBadge: string;
}> = [
  { slug: 'capodanno-the-box-courmayeur', cluster: 'courmayeur', altitudeBadge: '1.224 m' },
  { slug: 'capodanno-super-g-madonna-di-campiglio', cluster: 'campiglio', altitudeBadge: '1.750 m' },
  { slug: 'capodanno-zangola-club-madonna-di-campiglio', cluster: 'campiglio', altitudeBadge: '1.650 m' },
  { slug: 'capodanno-super-g-cortina', cluster: 'cortina-cervinia', altitudeBadge: '2.123 m' },
  { slug: 'capodanno-super-g-cervinia', cluster: 'cortina-cervinia', altitudeBadge: '2.050 m' },
  { slug: 'capodanno-world-winter-week-aprica', cluster: 'valtellina', altitudeBadge: '1.181 - 2.300 m' },
  { slug: 'capodanno-bormio-residence-le-orchidee', cluster: 'valtellina', altitudeBadge: '1.350 m' },
  { slug: 'capodanno-chiesa-valmalenco-baita-campanacci', cluster: 'valtellina', altitudeBadge: '2.000 m' },
  { slug: 'capodanno-livigno-valtellina-stalet-kosmo-mottolino', cluster: 'valtellina', altitudeBadge: '1.816 m' },
];

const DATED_ALPINE_VENUE_META: Readonly<
  Record<
    string,
    {
      cluster: Exclude<AlpineClusterKey, 'all'>;
      city: string;
      province: string;
      altitudeBadge: string;
      fallbackPriceBadge: string;
    }
  >
> = {
  'v-the-box-courmayeur': {
    cluster: 'courmayeur',
    city: 'Courmayeur',
    province: 'AO',
    altitudeBadge: '1.224 m',
    fallbackPriceBadge: '40 €',
  },
  'v-super-g-courmayeur': {
    cluster: 'courmayeur',
    city: 'Courmayeur',
    province: 'AO',
    altitudeBadge: '1.704 m',
    fallbackPriceBadge: 'Après-ski',
  },
  'v-super-g-campiglio': {
    cluster: 'campiglio',
    city: 'Madonna di Campiglio',
    province: 'TN',
    altitudeBadge: '1.750 m',
    fallbackPriceBadge: 'VIP / Pass',
  },
  'v-zangola-campiglio': {
    cluster: 'campiglio',
    city: 'Madonna di Campiglio',
    province: 'TN',
    altitudeBadge: '1.650 m',
    fallbackPriceBadge: '21+ VIP',
  },
  'v-super-g-cortina': {
    cluster: 'cortina-cervinia',
    city: 'Cortina d’Ampezzo',
    province: 'BL',
    altitudeBadge: '2.123 m',
    fallbackPriceBadge: 'VIP / Pass',
  },
  'v-meraviglioso-cortina': {
    cluster: 'cortina-cervinia',
    city: 'Cortina d’Ampezzo',
    province: 'BL',
    altitudeBadge: '2.123 m',
    fallbackPriceBadge: 'À la Carte',
  },
  'v-super-g-cervinia': {
    cluster: 'cortina-cervinia',
    city: 'Breuil-Cervinia',
    province: 'AO',
    altitudeBadge: '2.050 m',
    fallbackPriceBadge: 'VIP / Pass',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isEnabledLocale(locale)) notFound();

  const canonical = canonicalPageUrl(BASE_URL, locale, '/alps-apres-ski');
  const languages = hreflangAlternates(BASE_URL, '/alps-apres-ski');
  const meta35 = getHubSeoMeta35('alps-apres-ski', locale);
  const title = seoTitle(meta35.title);
  const description = withWhatsApp(meta35.description, locale);
  const ogImg = `${BASE_URL}${HUB_POSTER_SRC}`;

  return {
    title,
    description,
    robots: seoRobots(locale),
    alternates: {
      canonical,
      languages,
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
          url: ogImg,
          width: 1080,
          height: 1350,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImg],
      site: '@nightlifemilan',
    },
  };
}

export default async function AlpsApresSkiHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isEnabledLocale(rawLocale)) notFound();
  const locale = (getLocaleDef(rawLocale)?.code || 'en') as LocaleCode;
  const lp = localePrefix(locale);
  const eventsDir = getLocalizedDir35('events', locale);
  const hubPath = `${lp}${getLocalizedSeoPagePath35('/alps-apres-ski', locale)}`;
  const canonicalUrl = `${BASE_URL}${hubPath}`;
  const copy = getAlpineWinterHubCopy35(locale);
  const mapCopy = getEventVenueCopy(locale);

  const nowMs = Date.now();
  const nyeStartMs = parseRomeAwareTimestampMs(CAPODANNO_2027_WINDOW.startISO);
  const nyeEndMs = computeEventEffectiveEndMs(CAPODANNO_2027_WINDOW);
  const isNyeUpcoming = isFutureOrLiveEvent(CAPODANNO_2027_WINDOW, nowMs);

  const nyeCards: AlpineEventCardViewModel[] = isNyeUpcoming
    ? ALPINE_NYE_SPECS.toSorted(
        (a, b) => Number(isSoldOutBadgeNye(a.slug)) - Number(isSoldOutBadgeNye(b.slug)),
      ).flatMap((spec) => {
        const ev = getCapodannoEventBySlug(spec.slug);
        if (!ev || ev.closedForNye || ev.soldOutForNye || isSoldOutPricesVisibleNye(ev.slug)) return [];
        const locEv = getCapodannoLocalizedEventContent(ev, locale);
        const href = capodannoEventPath(ev.slug, locale);
        const datePart = locale === 'it' ? '31 Dic 2026' : '31.12.2026';
        return [
          {
            id: ev.slug,
            cluster: spec.cluster,
            kind: 'nye' as const,
            venueName: ev.venueName,
            city: ev.city,
            province: ev.province,
            altitudeBadge: spec.altitudeBadge,
            whenLabel: `${datePart} · ${formatCapodannoHours35(ev.hours, locale)}`,
            priceBadge: isSoldOutBadgeNye(ev.slug)
              ? getWords35(locale).soldOutNye2027Badge
              : formatCapodannoPriceBadge35(ev, locale),
            title: locEv.title,
            summary: locEv.description,
            genresLabel: locEv.musicAndFormat,
            posterSrc: ev.image,
            href,
            waHref: getConciergeBookingUrl(locale, `Capodanno 2027 · ${ev.venueName}`, hubPath),
            startMs: nyeStartMs,
            endMs: nyeEndMs,
            activeDotDate: '31.12.2026',
          },
        ];
      })
    : [];

  const datedCardsWithSort = OCTOBER_EVENTS.flatMap((ev) => {
    const meta = DATED_ALPINE_VENUE_META[ev.venue.id];
    if (!meta) return [];
    if (!isFutureOrLiveEvent({ startISO: ev.startISO, endISO: ev.endISO }, nowMs)) {
      return [];
    }
    const startMs = parseRomeAwareTimestampMs(ev.startISO);
    const endMs = computeEventEffectiveEndMs({ startISO: ev.startISO, endISO: ev.endISO });
    const isMultiDay = isMultiDayProgramSpan(startMs, endMs);
    const effectiveStartMs = isMultiDay ? Math.max(startMs, nowMs) : startMs;

    const evCopy = getOctoberEventCopy(ev, locale);
    const dateLabel =
      isMultiDay && startMs < nowMs
        ? formatActiveEventRangeLabel(locale, startMs, endMs, nowMs)
        : formatOctoberEventDate(locale, ev.startISO);
    const timeLabel = isMultiDay ? '' : formatOctoberEventTime(locale, ev.startISO, ev.endISO);
    const rawSlug = getOctoberEventSlug(ev);
    const locSlug = getLocalizedEventSlug35(rawSlug, locale);
    const href = `${lp}/${eventsDir}/${locSlug}`;
    // Prezzo «da»: solo biglietti ancora in vendita (i lotti esauriti non sono acquistabili).
    const pricedOffers = ev.offers
      .filter((o) => o.availability !== 'sold_out' && o.category !== 'table')
      .map((o) => o.price)
      .filter((p): p is number => typeof p === 'number' && Number.isFinite(p) && p > 0);
    const minPrice = pricedOffers.length > 0 ? Math.min(...pricedOffers) : null;
    const priceBadge =
      ev.admissionStatus === 'sold_out'
        ? ev.venue.id.startsWith('v-super-g-')
          ? 'VIP 1.000 €'
          : 'SOLD OUT'
        : minPrice !== null
          ? `${minPrice} €`
          : meta.fallbackPriceBadge;

    const card: AlpineEventCardViewModel = {
      id: ev.id,
      cluster: meta.cluster,
      kind: 'dated' as const,
      venueName: ev.venue.name,
      city: meta.city,
      province: meta.province,
      altitudeBadge: meta.altitudeBadge,
      whenLabel: timeLabel ? `${dateLabel} · ${timeLabel}` : dateLabel,
      priceBadge,
      title: evCopy.title,
      summary: evCopy.summary,
      genresLabel: ev.genres.length > 0 ? ev.genres.join(' · ') : 'Après-Ski & Alpine Clubbing',
      posterSrc: ev.image.src,
      href,
      waHref: getConciergeBookingUrl(locale, `${ev.venue.name} · ${ev.officialName}`, hubPath),
      startMs: effectiveStartMs,
      endMs,
      activeDotDate: formatDotDateRome(effectiveStartMs),
    };

    return [{ card, sortMs: effectiveStartMs, multiDayPenalty: isMultiDay ? 1 : 0 }];
  });

  datedCardsWithSort.sort(
    (a, b) =>
      a.sortMs - b.sortMs ||
      a.multiDayPenalty - b.multiDayPenalty ||
      a.card.id.localeCompare(b.card.id),
  );
  const datedCards: AlpineEventCardViewModel[] = datedCardsWithSort.map((entry) => entry.card);

  const waMainHref = getConciergeBookingUrl(
    locale,
    'Alpi & Après-Ski 2026/2027 (Courmayeur / Campiglio / Cortina / Cervinia / Valtellina)',
    hubPath,
  );

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}${lp || '/'}` },
      { '@type': 'ListItem', position: 2, name: copy.breadcrumbLabel, item: canonicalUrl },
    ],
  };

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: copy.h1,
    description: copy.lead,
    url: canonicalUrl,
    image: `${BASE_URL}${HUB_POSTER_SRC}`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: [...nyeCards, ...datedCards].map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${item.title} (${item.city})`,
        url: `${BASE_URL}${item.href}`,
      })),
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  const alpineMapUrl = `https://maps.google.com/maps?q=46.2290,10.8260&hl=${encodeURIComponent(locale)}&z=7&output=embed`;

  return (
    <main className="min-h-screen bg-[#050505] text-[#F6F1E7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="mx-auto max-w-[1440px] border-x border-white/10 px-5 pb-3 pt-3 sm:px-14 sm:pt-4"
      >
        <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-white/65">
          <li>
            <Link href={lp || '/'} locale={locale} className="hover:text-[#EAE3D5]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-[#EAE3D5]">{copy.breadcrumbLabel}</li>
        </ol>
      </nav>

      {/* Hero Section (og:image == twitter:image == 1st body img) */}
      <header className="mx-auto max-w-[1440px] border-x border-b border-white/10 px-5 pb-12 sm:px-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 border border-[#EAE3D5]/40 bg-[#141311] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#EAE3D5]">
              <Mountain className="h-3.5 w-3.5" />
              {copy.eyebrow}
            </span>

            <h1 className="font-serif text-3xl font-normal leading-tight tracking-tight text-[#F6F1E7] sm:text-5xl">
              {copy.h1}
            </h1>

            <p className="font-sans text-base leading-relaxed text-[#EAE3D5]/90">{copy.lead}</p>

            <p className="border-l-2 border-[#EAE3D5] bg-[#141311] px-4 py-3.5 font-sans text-sm leading-relaxed text-[#EAE3D5]">
              {copy.quickAnswer}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={waMainHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#25D366] px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-[#050505] transition-colors hover:bg-[#2EE472]"
              >
                <MessageCircle className="h-4 w-4" />
                {copy.bookWaCta}
              </a>
              <Link
                href="/single-pass?tab=alpine"
                locale={locale}
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#EAE3D5] px-5 py-3 text-sm font-extrabold uppercase tracking-wider text-[#050505] transition-colors hover:bg-white"
              >
                <Ticket className="h-4 w-4" />
                <span>{copy.singlePassCta}</span>
              </Link>
              <Link
                href={capodannoPath(locale)}
                locale={locale}
                className="inline-flex min-h-[48px] items-center gap-2 border border-[#EAE3D5]/45 bg-[#141311] px-5 py-3 text-sm font-bold uppercase tracking-wider text-[#F6F1E7] transition-colors hover:border-[#EAE3D5]"
              >
                <span>{copy.allCapodannoCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5" data-no-lightbox="true">
            <div className="aspect-[4/5] w-full overflow-hidden border border-[#EAE3D5]/30 bg-[#050505]">
              <Image
                src={HUB_POSTER_SRC}
                alt={copy.h1}
                width={1080}
                height={1350}
                priority
                fetchPriority="high"
                quality={92}
                sizes="(max-width: 1080px) 100vw, 540px"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Variant A Installment Strip + Contextual SSR TOC */}
      <div className="mx-auto max-w-[1440px] border-x border-b border-white/10 px-5 pt-8 sm:px-14">
        <BnplPaymentStrip locale={locale} placement="after-hero" />
      </div>

      <PageContextualToc locale={locale} items={copy.tocItems} />

      <div className="mx-auto max-w-[1440px] space-y-20 border-x border-white/10 px-5 py-14 sm:px-14">
        {/* 1-3. Destination Filter + 9 Alpine NYE + 25 Winter Dated Carousels */}
        <section id="destinazioni-alpi" className="scroll-mt-24 space-y-6">
          <div className="max-w-4xl space-y-2">
            <h2 className="font-serif text-3xl font-normal text-[#F6F1E7] sm:text-4xl">
              {copy.explorerHeading}
            </h2>
            <p className="font-sans text-base text-[#C2B9AA]">{copy.explorerSubtitle}</p>
          </div>

          <AlpineWinterExplorer
            locale={locale}
            nyeCards={nyeCards}
            datedCards={datedCards}
            labels={copy.explorerLabels}
          />
        </section>

        {/* 4. 9-Row Alpine Comparison Matrix */}
        <section id="tabella-confronto-alpi" className="scroll-mt-24 space-y-6">
          <div className="max-w-4xl space-y-2">
            <h2 className="font-serif text-3xl font-normal text-[#F6F1E7] sm:text-4xl">
              {copy.matrixHeading}
            </h2>
            <p className="font-sans text-base text-[#C2B9AA]">{copy.matrixSubtitle}</p>
          </div>

          <div className="overflow-x-auto border border-white/15 bg-[#141311]">
            <table className="w-full min-w-[920px] border-collapse text-left font-sans text-sm">
              <thead>
                <tr className="border-b border-white/20 bg-[#050505] font-mono text-xs uppercase tracking-wider text-[#EAE3D5]">
                  <th className="p-4">{copy.matrixHeaders.venue}</th>
                  <th className="p-4">{copy.matrixHeaders.resort}</th>
                  <th className="p-4">{copy.matrixHeaders.altitude}</th>
                  <th className="p-4">{copy.matrixHeaders.target}</th>
                  <th className="p-4">{copy.matrixHeaders.prices}</th>
                  <th className="p-4">{copy.matrixHeaders.dates}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {copy.comparisonRows.map((row) => (
                  <tr key={row.venueName} className="hover:bg-white/[0.02]">
                    <td className="p-4 font-serif text-base font-semibold text-[#F6F1E7]">
                      {row.venueName}
                    </td>
                    <td className="p-4 text-[#EAE3D5]">{row.resortProvince}</td>
                    <td className="p-4 text-[#C2B9AA]">{row.altitudeTransport}</td>
                    <td className="p-4 font-mono text-xs text-[#EAE3D5]">{row.targetDress}</td>
                    <td className="p-4 font-mono text-xs font-semibold text-[#EAE3D5]">
                      {row.nyeFormulaPrice}
                    </td>
                    <td className="p-4 text-xs text-[#C2B9AA]">{row.winterCalendarSummary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. 4 Editorial Chapters with 4 Disjoint 4:5 Master Images */}
        <section id="guida-editoriale-alpi" className="scroll-mt-24 space-y-14">
          <div className="max-w-4xl space-y-2 border-b border-white/15 pb-6">
            <h2 className="font-serif text-3xl font-normal text-[#F6F1E7] sm:text-4xl">
              {copy.guideMainHeading}
            </h2>
            <p className="font-sans text-base text-[#C2B9AA]">{copy.guideMainSubtitle}</p>
          </div>

          {copy.chapters.map((ch) => (
            <article
              key={ch.id}
              id={ch.id}
              className="grid grid-cols-1 items-start gap-8 border-b border-white/10 pb-12 lg:grid-cols-12"
            >
              <div className="space-y-5 lg:col-span-7">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#EAE3D5]">
                  {ch.eyebrow}
                </p>
                <h2 className="font-serif text-2xl text-[#F6F1E7] sm:text-3xl">{ch.h2}</h2>

                <h3 className="font-serif text-xl text-[#EAE3D5]">{ch.h3a}</h3>
                <div className="space-y-3.5 font-sans text-base leading-relaxed text-[#C2B9AA]">
                  {ch.paragraphsA.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                <h3 className="pt-2 font-serif text-xl text-[#EAE3D5]">{ch.h3b}</h3>
                <div className="space-y-3.5 font-sans text-base leading-relaxed text-[#C2B9AA]">
                  {ch.paragraphsB.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <figure
                className="overflow-hidden border border-white/15 bg-[#141311] lg:col-span-5"
                data-no-lightbox="true"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#050505]">
                  <Image
                    src={ch.imageSrc}
                    alt={ch.imageAlt}
                    width={1080}
                    height={1350}
                    quality={92}
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="h-full w-full object-cover"
                  />
                </div>
              </figure>
            </article>
          ))}
        </section>

        {/* 6. Interactive Alpine Map & FAQs */}
        <section id="mappa-e-faq-alpi" className="scroll-mt-24 space-y-12">
          <div className="space-y-4">
            <h2 className="font-serif text-3xl font-normal text-[#F6F1E7] sm:text-4xl">
              {copy.mapHeading}
            </h2>
            <p className="font-sans text-base text-[#C2B9AA]">{copy.mapSubtitle}</p>
            <EventVenueMap
              id="alpine-winter-corridor-map"
              purpose="city"
              mapUrl={alpineMapUrl}
              labels={{
                loadMap: mapCopy.loadMap,
                mapTitle: copy.mapTitle,
                privacyLoadNotice: mapCopy.privacyLoadNotice,
              }}
            />
          </div>

          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-normal text-[#F6F1E7] sm:text-4xl">
              {copy.faqHeading}
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {copy.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="space-y-2 border border-white/15 bg-[#141311] p-5"
                >
                  <h3 className="flex items-start gap-2 font-serif text-lg text-[#F6F1E7]">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#EAE3D5]" />
                    <span>{faq.q}</span>
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-[#C2B9AA]">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <EditorialPageSections locale={locale} path={hubPath} />
    </main>
  );
}
