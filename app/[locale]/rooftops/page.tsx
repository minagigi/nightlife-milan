import EditorialPageSections from '@/components/EditorialPageSections';
import type { LocaleCode } from '@/lib/i18n/locales';
import { Metadata } from 'next';
import Link from '@/components/LocalizedLink';
import Image from 'next/image';
import { tr } from '@/lib/i18n/t';
import { getLocaleDef, hreflangAlternates, canonicalPageUrl, localePrefix } from '@/lib/i18n/locales';
import { seoRobots, seoTitle, withWhatsApp } from '@/lib/seoMetadata';
import { getHubSeoMeta35 } from '@/lib/i18n/hubSeoMeta35';
import { getConciergeBookingUrl } from '@/lib/conciergeBooking';
import { capodannoEventPath } from '@/lib/capodanno/routes';
import { christmasVoyaPath } from '@/lib/christmas/voya35';
import GuideToc from '@/components/GuideToc';
import { getTocHeading35 } from '@/lib/i18n/contextualSilo35';
import { Sparkles, MapPin, Clock, MessageCircle, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { VipQuoteCalculator, PrioritySixShowcase } from '@/components/NightlifeExpansionModules';
import { isTemporarilyHiddenClubSlug, isTemporarilyHiddenVenueId } from '@/lib/temporarilyHiddenVenues';

export const revalidate = 86400;

const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const canonical = canonicalPageUrl(baseUrl, locale, '/rooftops');

  const meta35 = getHubSeoMeta35('rooftops', locale);
  const title = seoTitle(meta35.title);
  const description = withWhatsApp(meta35.description, locale);
  const heroUrl = `${baseUrl}/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-05.webp`;

  return {
    title,
    description,
    robots: seoRobots(locale),
    alternates: {
      canonical,
      languages: hreflangAlternates(baseUrl, '/rooftops'),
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
          url: heroUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [heroUrl],
      site: '@nightlifemilan',
    },
  };
}

const ALL_ROOFTOPS = [
  {
    rank: 1,
    slug: 'voya-rooftop-milan',
    name: 'Voya Rooftop Milano',
    elevationEn: '20th Floor · 85 Meters',
    elevationIt: '20° Piano · 85 Metri d’Altezza',
    zoneEn: 'Portello / CityLife (Viale Achille Papa, 30)',
    zoneIt: 'Portello / CityLife (Viale Achille Papa, 30)',
    viewEn: '360° CityLife Three Towers, San Siro & Monte Rosa Alps',
    viewIt: 'Vista 360° su Tre Torri CityLife, San Siro e Arco Alpino',
    formulaEn: 'Sunset Aperitivo (19:00) · Dinner Show · Panoramic DJ Set (until 02:30)',
    formulaIt: 'Aperitivo al Tramonto (19:00) · Dinner Show · DJ Set Panoramico (fino alle 02:30)',
    priceEn: 'Aperitivo €20–€25 · Sky Lounge VIP Table from €200–€350 · Dec 25 Christmas €100 · Dec 31 NYE €300 All-Inclusive',
    priceIt: 'Aperitivo €20–€25 · Tavolo VIP Sky Lounge da €200–€350 · Natale 25 Dic 100€ · Capodanno 31 Dic 300€ All-Inclusive',
    seasonEn: 'Year-Round (360° glass sky lounge + open-air summer terrace)',
    seasonIt: 'Tutto l’Anno (sky lounge vetrata 360° + terrazza estiva open-air)',
    image: '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-04.webp',
  },
  {
    rank: 2,
    slug: 'ceresio-7-milano',
    name: 'Ceresio 7 Pools & Restaurant',
    elevationEn: 'Rooftop Twin Pools · Historic Enel Palace',
    elevationIt: 'Rooftop con Doppia Piscina · Storico Palazzo Enel',
    zoneEn: 'Porta Volta / Monumentale (Via Ceresio, 7)',
    zoneIt: 'Porta Volta / Monumentale (Via Ceresio, 7)',
    viewEn: 'Porta Nuova Skyscrapers, UniCredit Tower & Bosco Verticale',
    viewIt: 'Grattacieli di Porta Nuova, Torre UniCredit e Bosco Verticale',
    formulaEn: 'Poolside Sunset Mixology (18:30) · Fine Dining · Lounge DJ Set',
    formulaIt: 'Mixology Bordo Piscina (18:30) · Ristorante Fine Dining · Lounge DJ Set',
    priceEn: 'Signature Cocktails €22–€25 · Poolside Table Reservation Required',
    priceIt: 'Signature Cocktail €22–€25 · Prenotazione Tavolo Obbligatoria',
    seasonEn: 'Year-Round (Heated indoor dining rooms + heated outdoor terraces)',
    seasonIt: 'Tutto l’Anno (Sale interne Dsquared2 + terrazze esterne riscaldate)',
    image: '/images/venues/ceresio-7/ceresio-7-interior-01.webp',
  },
  {
    rank: 3,
    slug: 'terrazza-21-milano',
    name: 'Terrazza Duomo 21',
    elevationEn: 'Cathedral Terrace · Piazza del Duomo, 21',
    elevationIt: 'Terrazza Fronte Guglie · Piazza del Duomo, 21',
    zoneEn: 'Piazza del Duomo / Galleria Vittorio Emanuele II',
    zoneIt: 'Piazza del Duomo / Galleria Vittorio Emanuele II',
    viewEn: 'Direct Front-Row View of the Gothic Spires & Madonnina',
    viewIt: 'Affaccio Frontale Diretto sulle Guglie Gotiche e sulla Madonnina',
    formulaEn: 'Cathedral Aperitivo (18:00) · Evening Cocktail Club & DJ Set (until 02:00)',
    formulaIt: 'Aperitivo Vista Duomo (18:00) · Evening Cocktail Club & DJ Set (fino alle 02:00)',
    priceEn: 'Aperitivo €20–€25 · Terrace VIP Table from €250–€400',
    priceIt: 'Aperitivo €20–€25 · Tavolo VIP Terrazza da €250–€400',
    seasonEn: 'Year-Round (Indoor panoramic salon + open balcony on Piazza Duomo)',
    seasonIt: 'Tutto l’Anno (Salone panoramico interno + balconata su Piazza Duomo)',
    image: '/images/pillars/rooftops-04.webp',
  },
  {
    rank: 4,
    slug: 'just-me-milano',
    name: 'Just Me Milano & Torre Branca Sky View',
    elevationEn: 'Garden Foot + 108m Torre Branca Panoramic Lift',
    elevationIt: 'Giardino Triennale + Ascensore Panoramico Torre Branca (108m)',
    zoneEn: 'Parco Sempione (Viale Luigi Camusso, 2)',
    zoneIt: 'Parco Sempione (Viale Luigi Camusso, 2)',
    viewEn: 'Parco Sempione Canopy, Castello Sforzesco & Full Milan Horizon at 108m',
    viewIt: 'Parco Sempione, Castello Sforzesco e Orizzonte di Milano a 108m',
    formulaEn: 'Royal Aperitivo (19:30) + Torre Branca Ascent + Luxury Clubbing (until 05:00)',
    formulaIt: 'Royal Aperitivo (19:30) + Salita Torre Branca + Luxury Club (fino alle 05:00)',
    priceEn: 'Aperitivo €20–€25 · VIP Tables from €300–€600',
    priceIt: 'Aperitivo €20–€25 · Tavoli VIP da €300–€600',
    seasonEn: 'Year-Round (Glass winter dome + lush summer garden)',
    seasonIt: 'Tutto l’Anno (Cupola vetrata invernale + giardino estivo)',
    image: '/images/venues/just-me-milano/just-me-milano-interior-01.webp',
  },
];

const ROOFTOPS = ALL_ROOFTOPS.filter((r) => !isTemporarilyHiddenClubSlug(r.slug)).map(
  (r, idx) => ({ ...r, rank: idx + 1 }),
);

export default async function RooftopsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isIt = locale === 'it';
  const lp = localePrefix(locale);

  const faqs = [
    {
      q: isIt
        ? 'Qual è il rooftop bar più alto di Milano per aperitivo e serata con DJ set?'
        : 'What is the highest rooftop bar in Milan for sunset aperitivo and DJ sets?',
      a: isIt
        ? 'Voya Rooftop Milano (Viale Achille Papa 30, zona Portello/CityLife) svetta al 20° piano a 85 metri di altezza con vista a 360° sullo skyline di CityLife, San Siro e le Alpi, offrendo aperitivo panoramico, cena e DJ set fino alle 02:30.'
        : 'Voya Rooftop Milano (Viale Achille Papa 30, Portello/CityLife district) sits on the 20th floor at 85 meters high with a 360° view of the CityLife towers, San Siro, and the Alps, offering sunset aperitivo, dinner, and DJ sets until 02:30.',
    },
    {
      q: isIt
        ? 'I rooftop bar di Milano sono aperti anche in autunno e inverno?'
        : 'Are Milan rooftop bars open during autumn and winter?',
      a: isIt
        ? isTemporarilyHiddenVenueId('v-terrazza21')
          ? 'Sì. Voya Rooftop, Ceresio 7 e Just Me dispongono di sky lounge vetrate climatizzate e terrazze esterne riscaldate, risultando perfetti 365 giorni l’anno.'
          : 'Sì. Voya Rooftop, Ceresio 7, Terrazza Duomo 21 e Just Me dispongono di sky lounge vetrate climatizzate e terrazze esterne riscaldate, risultando perfetti 365 giorni l’anno.'
        : isTemporarilyHiddenVenueId('v-terrazza21')
          ? 'Yes. Voya Rooftop, Ceresio 7, and Just Me feature climate-controlled glass sky lounges and heated outdoor terraces, operating 365 days a year.'
          : 'Yes. Voya Rooftop, Ceresio 7, Terrazza Duomo 21, and Just Me feature climate-controlled glass sky lounges and heated outdoor terraces, operating 365 days a year.',
    },
    {
      q: isIt
        ? 'Serve la prenotazione per l’aperitivo in terrazza a Milano?'
        : 'Do I need a reservation for a rooftop aperitivo in Milan?',
      a: isIt
        ? 'Sì, la prenotazione anticipata è obbligatoria per garantire il tavolo fronte vista al tramonto (18:30-20:00), a cena o per il Gran Cenone di Capodanno 2027 al Voya Rooftop (300 EUR listino, 360 EUR online con Servizio di Conciergerie & Transaction Fees (20%)). Scrivi su WhatsApp al +39 351 912 7047 per bloccare il tuo tavolo panoramico.'
        : 'Yes, advance booking is mandatory to secure a front-row sunset table (18:30-20:00), dinner seating, or the Voya Rooftop NYE 2027 6-Course Skyline Gala (300 EUR list, 360 EUR online with Concierge Service & Transaction Fees (20%)). Message our WhatsApp Concierge at +39 351 912 7047 to lock in your panoramic table.',
    },
  ];

  const rooftopUrl = canonicalPageUrl(baseUrl, locale, '/rooftops');
  const rooftopToc = [
    ...ROOFTOPS.map((r) => ({ id: r.slug, title: `${r.rank}. ${r.name}` })),
    { id: 'rooftop-quote', title: isIt ? 'Calcolatore Preventivo Tavoli' : 'VIP Table Quote Calculator' },
    { id: 'rooftops-faq', title: isIt ? 'Domande Frequenti Rooftop' : 'Milan Rooftop Bars FAQ' },
  ];

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}${lp || '/'}` },
        { '@type': 'ListItem', position: 2, name: isIt ? 'Rooftop Bar Milano' : 'Milan Rooftop Bars', item: rooftopUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: isIt
        ? 'Migliori Rooftop Bar e Terrazze Panoramiche a Milano 2026/2027'
        : 'Best Rooftop Bars & Panoramic Terraces in Milan 2026/2027',
      itemListElement: ROOFTOPS.map((r) => ({
        '@type': 'ListItem',
        position: r.rank,
        name: r.name,
        url: `${baseUrl}${lp}/clubs/${r.slug}`,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    },
  ];

  return (
    <main className="flex-grow pt-24 pb-20 bg-[#050505]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div data-rooftops-top-hero="true" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[560px] rounded-2xl overflow-hidden border border-champagne/30">
          <Image quality={92}
            src="/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-05.webp"
            alt="Voya Rooftop Milano 20th Floor 85m Panoramic Skyline Lounge"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
      </div>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-champagne/30 bg-champagne/10 mb-5">
          <Sparkles className="w-3.5 h-3.5 text-champagne" />
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-champagne">
            {isIt ? 'Guida Ufficiale Skyline & Terrazze 2026/2027' : 'Official Skyline & Rooftop Guide 2026/2027'}
          </span>
        </div>

        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-champagne tracking-tighter mb-6">
          {isIt
            ? 'I Migliori Rooftop Bar e Terrazze Panoramiche di Milano'
            : 'The Best Rooftop Bars & Sky Lounges in Milan'}
        </h1>
        <p className="text-xl text-white/65 max-w-3xl mb-8">
          {isIt
            ? isTemporarilyHiddenVenueId('v-terrazza21')
              ? 'Dall’ottantesimo metro del Voya Rooftop (20° piano) alle piscine sospese di Ceresio 7, fino all’ascensore panoramico della Torre Branca da Just Me: confronta altezze, orari del tramonto, prezzi e prenota il tuo tavolo panoramico.'
              : 'Dall’ottantesimo metro del Voya Rooftop (20° piano) alle piscine sospese di Ceresio 7, fino alle guglie gotiche di Terrazza Duomo 21: confronta altezze, orari del tramonto, prezzi e prenota il tuo tavolo panoramico.'
            : isTemporarilyHiddenVenueId('v-terrazza21')
              ? 'From 85 meters high at Voya Rooftop (20th floor) to the twin pools of Ceresio 7 and the 108m Torre Branca panoramic lift at Just Me: compare elevations, sunset timings, prices, and book your panoramic table.'
              : 'From 85 meters high at Voya Rooftop (20th floor) to the twin pools of Ceresio 7 and the Gothic spires of Terrazza Duomo 21: compare elevations, sunset timings, prices, and book your panoramic table.'}
        </p>

        {/* AI Quick Answer */}
        <div className="max-w-3xl p-6 rounded-2xl border border-champagne/25 bg-champagne/[0.04] mb-6">
          <p className="font-mono text-champagne text-[10px] tracking-[0.3em] uppercase mb-2">
            {isIt
              ? `Risposta Rapida · Top ${ROOFTOPS.length} Terrazze Milano`
              : `Quick Answer · Top ${ROOFTOPS.length} Milan Rooftops`}
          </p>
          <p className="text-sm text-white/75 leading-relaxed">
            {isIt
              ? isTemporarilyHiddenVenueId('v-terrazza21')
                ? '1. Voya Rooftop (20° piano, 85m, vista 360° CityLife e Alpi, aperitivo + DJ set fino alle 02:30). 2. Ceresio 7 (piscine in quota in Porta Volta, alta cucina e mixology). 3. Just Me & Torre Branca (giardino Italo Rota + vista a 108m nel Parco Sempione). Prenotazione diretta: WhatsApp +39 351 912 7047.'
                : '1. Voya Rooftop (20° piano, 85m, vista 360° CityLife e Alpi, aperitivo + DJ set fino alle 02:30). 2. Ceresio 7 (piscine in quota in Porta Volta, alta cucina e mixology). 3. Terrazza Duomo 21 (affaccio frontale sulle guglie del Duomo). 4. Just Me & Torre Branca (giardino Italo Rota + vista a 108m nel Parco Sempione). Prenotazione diretta: WhatsApp +39 351 912 7047.'
              : isTemporarilyHiddenVenueId('v-terrazza21')
                ? '1. Voya Rooftop (20th floor, 85m, 360° CityLife & Alps view, aperitivo + DJ set until 02:30). 2. Ceresio 7 (rooftop pools in Porta Volta, fine dining & mixology). 3. Just Me & Torre Branca (Italo Rota garden + 108m view in Parco Sempione). Direct booking: WhatsApp +39 351 912 7047.'
                : '1. Voya Rooftop (20th floor, 85m, 360° CityLife & Alps view, aperitivo + DJ set until 02:30). 2. Ceresio 7 (rooftop pools in Porta Volta, fine dining & mixology). 3. Terrazza Duomo 21 (direct view of the Duomo spires). 4. Just Me & Torre Branca (Italo Rota garden + 108m view in Parco Sempione). Direct booking: WhatsApp +39 351 912 7047.'}
          </p>
        </div>
        <div className="max-w-3xl p-6 rounded-2xl border border-champagne/40 bg-gradient-to-br from-champagne/[0.11] via-champagne/[0.04] to-transparent mb-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-champagne font-semibold">
              {tr(locale, '#1 Flagship Skyline Pick · 20th Floor (85m)', '#1 Scelta Skyline Milano · 20° Piano (85 m)')}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-champagne text-black font-mono text-[10px] font-bold uppercase tracking-wider">
              {tr(locale, 'NYE 2027 Open · Radio Rooftop Sold Out', 'Capodanno 2027 Aperto · Radio Rooftop Esaurito')}
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl text-white font-bold mb-2">
            {tr(
              locale,
              'Voya Rooftop Milano: Panoramic 20th-Floor Gala, Sunset Aperitivo & Skyline Clubbing',
              'Voya Rooftop Milano: Gran Cenone Panoramico al 20° Piano, Aperitivo & DJ Set Skyline',
            )}
          </h2>
          <p className="text-sm text-white/80 leading-relaxed mb-5">
            {tr(
              locale,
              'Heated 360° glass sky lounge at 85 meters (Viale Achille Papa 30, M5 Portello / CityLife). Official 6-course New Year’s Eve 2027 Gala Dinner + DJ set until 05:00 at 300 EUR list (360 EUR online card checkout with Concierge Service & Transaction Fees (20%), kids up to 11 at 100 EUR -> 120 EUR; 3x Klarna / Scalapay available), plus Christmas Dec 25 Lunch/Dinner (100 EUR -> 120 EUR) and weekly sunset tables.',
              'Sky lounge interamente vetrata e riscaldata a 85 metri d’altezza con vista 360° su Milano e fuochi d’artificio (Viale Achille Papa 30, M5 Portello / CityLife). Gran Cenone ufficiale di Capodanno 2027 a 6 portate + DJ set fino alle 05:00 a 300 EUR di listino (360 EUR al checkout online con carta e Servizio di Conciergerie & Transaction Fees (20%), bambini fino a 11 anni 100 EUR -> 120 EUR; disponibile 3 rate Klarna / Scalapay), Pranzo di Natale 25/12 (100 EUR -> 120 EUR) e tavoli settimanali.',
            )}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={capodannoEventPath('capodanno-voya-rooftop-milano', locale)}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-champagne px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#050505] hover:bg-white transition-colors"
            >
              {tr(locale, 'Book Voya NYE 2027 (300 EUR + 20%)', 'Prenota Capodanno Voya 2027 (300 EUR + 20%)')}
            </Link>
            <Link
              href={christmasVoyaPath(locale)}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-champagne/45 bg-black/50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-champagne hover:border-champagne transition-colors"
            >
              {tr(locale, 'Christmas Dec 25 @ Voya', 'Natale 25 Dicembre @ Voya')}
            </Link>
            <a
              href={getConciergeBookingUrl(locale, 'Voya Rooftop Milano 20th Floor Table', rooftopUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#050505] hover:opacity-95 transition-opacity"
            >
              <MessageCircle className="w-4 h-4 text-current" />
              <span>WhatsApp +39 351 912 7047</span>
            </a>
          </div>
        </div>
        <div className="max-w-3xl">
          <GuideToc sections={rooftopToc} title={getTocHeading35(locale)} />
        </div>
      </section>

      {/* Rooftops Showcase Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 space-y-8">
        {ROOFTOPS.map((r) => (
          <div
            key={r.slug}
            id={r.slug}
            className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-white/15 bg-white/[0.02] hover:border-champagne/50 transition-all"
          >
            <div data-no-lightbox="true" className="relative aspect-[4/5] w-full lg:col-span-5">
              <Image
                src={r.image}
                alt={r.name}
                fill
                quality={92}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-champagne text-black font-mono text-xs font-bold uppercase tracking-wider">
                #{r.rank} Skyline Choice
              </div>
            </div>

            <div className="p-7 md:p-9 lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-champagne mb-2">
                  {isIt ? r.elevationIt : r.elevationEn}
                </div>
                <h2 className="font-serif text-3xl text-white mb-3">{r.name}</h2>
                <p className="text-sm text-white/60 flex items-center gap-2 mb-5">
                  <MapPin className="w-4 h-4 text-champagne shrink-0" />
                  <span>{isIt ? r.zoneIt : r.zoneEn}</span>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-black/40 border border-white/10">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-champagne mb-1">
                      {isIt ? 'Panorama & Skyline' : 'Skyline Panorama'}
                    </div>
                    <div className="text-xs text-white/80">{isIt ? r.viewIt : r.viewEn}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-black/40 border border-white/10">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-champagne mb-1">
                      {isIt ? 'Prezzi & Tavoli VIP' : 'Pricing & VIP Tables'}
                    </div>
                    <div className="text-xs text-white/80">{isIt ? r.priceIt : r.priceEn}</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-xs text-white/70 mb-6">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-champagne" />
                    {isIt ? r.formulaIt : r.formulaEn}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    {isIt ? r.seasonIt : r.seasonEn}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                <a
                  href={getConciergeBookingUrl(locale, `${r.name} Rooftop Table`, rooftopUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-champagne text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{isIt ? 'Prenota Tavolo Vista Skyline' : 'Book Skyline Table'}</span>
                </a>
                <Link
                  href={`${lp}/clubs/${r.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/20 text-white/80 hover:border-champagne hover:text-champagne font-mono text-xs uppercase tracking-wider transition-colors"
                >
                  <span>{isIt ? 'Scheda Locale' : 'Venue Details'}</span>
                </Link>
                {r.slug === 'voya-rooftop-milan' && (
                  <>
                    <Link
                      href={christmasVoyaPath(locale)}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-emerald-400/40 bg-emerald-950/30 text-emerald-200 hover:border-emerald-300 font-mono text-xs uppercase tracking-wider transition-colors"
                    >
                      {isIt ? 'Natale 25 Dic · €100' : 'Christmas 25 Dec · €100'}
                    </Link>
                    <Link
                      href={capodannoEventPath('capodanno-voya-rooftop-milano', locale)}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-champagne/40 bg-champagne/10 text-champagne hover:border-champagne font-mono text-xs uppercase tracking-wider transition-colors"
                    >
                      {isIt ? 'Capodanno 31 Dic · €300' : 'NYE 31 Dec · €300'}
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Interactive VIP Quote Calculator */}
      <section id="rooftop-quote" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <VipQuoteCalculator locale={locale} />
      </section>

      {/* Priority 6 Venues */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <PrioritySixShowcase locale={locale} />
      </section>

      {/* FAQs */}
      <section id="rooftops-faq" className="scroll-mt-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl text-champagne mb-6">
          {isIt ? 'Domande Frequenti sui Rooftop Bar di Milano' : 'Milan Rooftop Bars FAQ'}
        </h2>
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <div key={i} className="p-6 rounded-xl border border-white/10 bg-white/[0.02]">
              <h3 className="font-serif text-lg text-white mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-champagne shrink-0" />
                {f.q}
              </h3>
              <p className="text-sm text-white/65 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
      <EditorialPageSections locale={locale as LocaleCode} path={`${lp}/rooftops`} />
    </main>
  );
}
