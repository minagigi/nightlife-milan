import OctoberEntry from '@/components/OctoberEntry';
import { Metadata } from 'next';
import { tr } from '@/lib/i18n/t';
import { hreflangAlternates, canonicalPageUrl, localePrefix } from '@/lib/i18n/locales';
import Image from 'next/image';
import Link from '@/components/LocalizedLink';
import { getAllCalendarEvents, isUpcomingRome } from '@/lib/calendarEvents';
import { generateEventListSchema, jsonLdString } from '@/lib/seo';
import DiscoveryGrid from '@/components/DiscoveryGrid';
import { seoTitle, withWhatsApp } from '@/lib/seoMetadata';
import { getConciergeBookingUrl } from '@/lib/conciergeBooking';
import { christmasVoyaPath } from '@/lib/christmas/voya35';
import { orthodoxNyeJustMePath, ORTHODOX_NYE_JUSTME_POSTER_SRC } from '@/lib/orthodox-nye/justme35';
import { thanksgivingJustMePath, THANKSGIVING_JUSTME_POSTER_SRC } from '@/lib/thanksgiving/justme35';
import { partenopeaJustMePath, PARTENOPEA_JUSTME_POSTER_SRC } from '@/lib/partenopea/justme35';
import {
  getJustSingingRainContent,
  isJustSingingRainActive,
  JUST_SINGING_RAIN_POSTER_SRC,
  justSingingRainPath,
} from '@/lib/just-singing-rain/justme35';
import { toCardPoster4x5 } from '@/lib/cardPoster4x5';
import { getCapodannoCategoryCardPoster4x5, resolveCardImageByHref } from '@/lib/siteCardAssets4x5';
import { capodannoPath } from '@/lib/capodanno/routes';
import { getEventDiscoveryItems, slimDiscoveryItemsForClient } from '@/lib/eventDiscovery';
import { PrioritySixShowcase, VipQuoteCalculator } from '@/components/NightlifeExpansionModules';
import EditorialPageSections from '@/components/EditorialPageSections';
import PageContextualToc from '@/components/PageContextualToc';
import { getTocLabel35 } from '@/lib/i18n/contextualSilo35';
import VerticalHubsAndEventsSection from '@/components/VerticalHubsAndEventsSection';
import { HumanEventCarousel } from '@/components/HumanEventCarousel';
import {
  CAPODANNO_2027_WINDOW,
  CHRISTMAS_VOYA_2026_WINDOW,
  ORTHODOX_NYE_2027_WINDOW,
  computeEventEffectiveEndMs,
  isFutureOrLiveEvent,
} from '@/lib/futureEventCutoff';
import type { LocaleCode } from '@/lib/i18n/locales';

// ISR Configuration
export const revalidate = 1800;

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  const title = seoTitle(
    tr(
      locale,
      `Special & VIP Events in Milan Autumn/Winter 2026 & NYE 2027 | Nightlife Milan`,
      `Eventi Speciali e VIP a Milano Autunno/Inverno 2026 & Capodanno 2027 | Nightlife Milan`,
    ),
  );
  const description = withWhatsApp(
    tr(
      locale,
      `Discover Milan's most exclusive VIP events for Autumn/Winter 2026 & New Year's Eve 2027: NYE 2027, Halloween, Fashion Week, Fuorisalone, F1 Monza, San Siro Inter & AC Milan Afterparties & Concerts. Book VIP table via WhatsApp +39 351 912 7047.`,
      `Scopri gli eventi speciali e VIP a Milano per Autunno/Inverno 2026 & Capodanno 2027: Capodanno 2027, Halloween, Fashion Week, Fuorisalone, GP F1 Monza, Dopo-Partita San Siro (Inter & Milan) e Concerti. Prenota tavolo VIP su WhatsApp +39 351 912 7047.`,
    ),
    locale,
  );

  const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
  const canonical = canonicalPageUrl(baseUrl, locale, '/events/special');
  const heroPoster = isJustSingingRainActive()
    ? toCardPoster4x5(JUST_SINGING_RAIN_POSTER_SRC)
    : '/images/events/cards-4x5/pillars/special-events-hub-card.webp';

  return {
    title,
    description,
    keywords: [
      'special events milan',
      'vip events milan autumn winter 2026',
      'new years eve 2027 milan clubs',
      'capodanno 2027 milano discoteche',
      'halloween milano 2026',
      'milan fashion week parties',
      'fuorisalone design week parties',
      'f1 monza afterparty milan',
      'dopo partita san siro inter milan',
      'afterparty concerti san siro ippodromo aria club',
      'eventi speciali milano',
      'serate esclusive milano',
    ],
    alternates: {
      canonical,
      languages: hreflangAlternates(baseUrl, '/events/special'),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      images: [{ url: `${baseUrl}${heroPoster}` }],
    },
  twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${baseUrl}${heroPoster}`],
    },
  };
}

type MajorSpecialEventCard = {
  badgeIt: string;
  badgeEn: string;
  titleIt: string;
  titleEn: string;
  venuesIt: string;
  venuesEn: string;
  descIt: string;
  descEn: string;
  linkKind?:
    | 'orthodox-nye'
    | 'thanksgiving-justme'
    | 'partenopea-justme'
    | 'just-singing-rain'
    | 'capodanno-2027'
    | 'christmas-voya';
  startISO?: string;
  endISO?: string;
  activeOnly?: boolean;
  linkLabelIt?: string;
  linkLabelEn?: string;
};

const MAJOR_SPECIAL_EVENTS: MajorSpecialEventCard[] = [
  {
    badgeIt: '25 Novembre 2026 · Stasera #1 · Ingresso Gratis + Drink Offerto',
    badgeEn: 'November 25, 2026 · Tonight #1 · Free Entry + Free Drink',
    titleIt: 'Just Singing in the Rain · Ingresso Gratis + Drink Offerto al Just Me Milano',
    titleEn: 'Just Singing in the Rain · Free Entry + Free Drink at Just Me Milano',
    venuesIt: 'Just Me Milano · Viale Luigi Camoens 2 (Parco Sempione · Torre Branca)',
    venuesEn: 'Just Me Milano · Viale Luigi Camoens 2 (Parco Sempione · Torre Branca)',
    descIt:
      'Mercoledì 25 novembre 2026 (19:30–05:00), promosso e offerto da Nightlife Milan: ingresso gratuito fino alle 00:30 con 1 drink offerto, aperitivo dalle 19:30, cena su richiesta via WhatsApp e serata Commerciale, Hip Hop e R&B (18+). Registrazione gratuita su Eventbrite + conferma WhatsApp +39 351 912 7047.',
    descEn:
      'Wednesday Nov 25, 2026 (19:30–05:00), promoted and offered by Nightlife Milan: free entry until 00:30 with 1 complimentary drink, 19:30 aperitivo, dinner on request via WhatsApp, and Commercial, Hip Hop & R&B club night (18+). Free Eventbrite registration + WhatsApp confirmation +39 351 912 7047.',
    linkKind: 'just-singing-rain',
    startISO: '2026-11-25T19:30:00+01:00',
    endISO: '2026-11-26T05:00:00+01:00',
    activeOnly: true,
    linkLabelIt: 'Ingresso Gratis + Drink Offerto →',
    linkLabelEn: 'Free Entry + Free Drink →',
  },
  {
    badgeIt: '26 Novembre 2026 · Thanksgiving & Vida Loca',
    badgeEn: 'November 26, 2026 · Thanksgiving & Vida Loca',
    titleIt: 'Thanksgiving 2026 & Vida Loca al JustMe Milano (American Royal Buffet)',
    titleEn: 'Thanksgiving 2026 & Vida Loca at JustMe Milano (American Royal Buffet)',
    venuesIt: 'JustMe Milano · Viale Luigi Camoens 2 (Parco Sempione · Torre Branca)',
    venuesEn: 'JustMe Milano · Viale Luigi Camoens 2 (Parco Sempione · Torre Branca)',
    descIt:
      'Giovedì 26 novembre 2026 (19:30–05:00): dalle 19:30 Full American Style Royal Buffet con Show Cooking dell’Old Turkey e American Dessert Selection (15€ con 1 drink), poi dalle 22:30 Vida Loca Radio 105 (15€ club, tavoli 320€–5.000€) e parcheggio con navetta gratuita.',
    descEn:
      'Thursday Nov 26, 2026 (19:30–05:00): 19:30 Full American Style Royal Buffet with live Old Turkey Show Cooking & American Dessert Selection (€15 w/ 1 drink), followed from 22:30 by Vida Loca Radio 105 (€15 club, tables €320–€5,000) & complimentary shuttle parking.',
    linkKind: 'thanksgiving-justme',
    startISO: '2026-11-26T19:30:00+01:00',
    endISO: '2026-11-27T05:00:00+01:00',
    linkLabelIt: 'Royal Buffet 15€ & Tavoli Vida Loca →',
    linkLabelEn: '€15 Royal Buffet & Vida Loca Tables →',
  },
  {
    badgeIt: '27 Novembre 2026 · Cena Spettacolo Partenopea',
    badgeEn: 'November 27, 2026 · Cena Spettacolo Partenopea',
    titleIt: 'CSP · Cena Spettacolo Partenopea al JustMe Milano (Pineta Napoli)',
    titleEn: 'CSP · Cena Spettacolo Partenopea at JustMe Milano (Pineta Napoli)',
    venuesIt: 'JustMe Milano · Viale Luigi Camoens 2 (Parco Sempione · Torre Branca)',
    venuesEn: 'JustMe Milano · Viale Luigi Camoens 2 (Parco Sempione · Torre Branca)',
    descIt:
      'Venerdì 27 novembre 2026 (19:30–05:00): dalle 19:30 Aperitivo (15€), dalle 21:30 Dinner Show con Voice John Vaccaro e menu completo napoletano da 70€ (Parmigiana, Bufala, Polipetti, Polpette, Mezzi Paccheri, Sorbetto, acqua, vino, caffè) e dalle 23:00 Party con DJ Franky Dee e Antonio Marigliano (20€ club, tavoli 320€–5.000€).',
    descEn:
      'Friday Nov 27, 2026 (19:30–05:00): 19:30 Aperitif (€15), 21:30 live Dinner Show hosted by Voice John Vaccaro with full €70 Neapolitan menu & party retention, followed at 23:00 by DJ Franky Dee & Antonio Marigliano (€20 club, tables €320–€5,000).',
    linkKind: 'partenopea-justme',
    startISO: '2026-11-27T19:30:00+01:00',
    endISO: '2026-11-28T05:00:00+01:00',
    linkLabelIt: 'Menu 70€, Party 20€ & Tavoli →',
    linkLabelEn: '€70 Menu, €20 Party & Tables →',
  },
  {
    badgeIt: '13 Gennaio 2027 · Capodanno Ortodosso',
    badgeEn: 'January 13, 2027 · Orthodox New Year',
    titleIt: 'Capodanno Ortodosso 2027 al JustMe Milano (Cappuccetto Rosso)',
    titleEn: 'Orthodox New Year 2027 at JustMe Milano (Red Riding Hood)',
    venuesIt: 'JustMe Milano · Viale Luigi Camoens 2 (Parco Sempione · Torre Branca)',
    venuesEn: 'JustMe Milano · Viale Luigi Camoens 2 (Parco Sempione · Torre Branca)',
    descIt:
      'Mercoledì 13 gennaio 2027 dalle 19:30 alle 05:00 con Guest Star DJ Nazar Radchuk: Cena Servita Silver 60€, Cena Gold Pesce 80€, Club + 1 Drink 20€ e concorso miglior look premio 1 settimana in residence 4* in montagna.',
    descEn:
      'Wednesday Jan 13, 2027 (19:30–05:00) with Guest Star DJ Nazar Radchuk: Silver Dinner €60, Gold Seafood Dinner €80, Club + 1 Drink €20, and Best Look contest winning a 1-week 4-star mountain residence stay.',
    linkKind: 'orthodox-nye',
    startISO: ORTHODOX_NYE_2027_WINDOW.startISO,
    endISO: ORTHODOX_NYE_2027_WINDOW.endISO,
    linkLabelIt: 'Menu 60€/80€ & Pass Club 20€ →',
    linkLabelEn: '€60/€80 Menus & €20 Club Pass →',
  },
  {
    badgeIt: '31 Dicembre · Gran Galà',
    badgeEn: 'December 31 · Grand Gala',
    titleIt: 'Capodanno 2027 a Milano (Cenone + Tavolo VIP)',
    titleEn: 'New Year’s Eve 2027 in Milan (Gala Dinner + VIP Table)',
    venuesIt: '1. Just Me Torre Branca · 2. Pineta Club · 3. Aria Club · 4. 55 Milano · 5. Voya Rooftop 20° Piano · 6. Repvblic',
    venuesEn: '1. Just Me Torre Branca · 2. Pineta Club · 3. Aria Club · 4. 55 Milano · 5. Voya Rooftop 20th Floor · 6. Repvblic',
    descIt:
      'La notte più richiesta dell’anno: Pineta Moulin Rouge (Royal Buffet 40€, Solo Disco 40€, Gala Servito 160€, VIP 300€–1.500€ · carta su nightlifemilan.com), REPVBLIC (Early Bird 45€, Tavoli 600€–1.200€), Voya Rooftop 20° Piano (300€ menu 6 portate + DJ set, Servizio di Conciergerie & Transaction Fees calcolato al checkout online), Just Me, Aria Club e 55 Milano.',
    descEn:
      'Milan’s flagship December 31 celebration: Pineta Moulin Rouge (Royal Buffet €40, Club €40, Seated Gala €160, VIP €300–€1,500 · by card on nightlifemilan.com), REPVBLIC (Early Bird €45, Tables €600–€1,200), Voya Rooftop 20th Floor (€300 6-course Gala + DJ Set, Concierge Service & Transaction Fees calculated at checkout), Just Me, Aria Club & 55 Milano.',
    linkKind: 'capodanno-2027',
    startISO: CAPODANNO_2027_WINDOW.startISO,
    endISO: CAPODANNO_2027_WINDOW.endISO,
    linkLabelIt: 'Tutti gli Eventi Capodanno 2027 →',
    linkLabelEn: 'All NYE 2027 Events →',
  },
  {
    badgeIt: '25 Dicembre · Natale 2026',
    badgeEn: 'December 25 · Christmas 2026',
    titleIt: 'Pranzo di Natale 2026 al Voya Rooftop Milano (20° Piano · 100€)',
    titleEn: 'Christmas Day Menu 2026 at Voya Rooftop Milan (20th Floor · €100)',
    venuesIt: 'Voya Rooftop Milano · Viale Achille Papa 30, 20° Piano (85m)',
    venuesEn: 'Voya Rooftop Milano · Viale Achille Papa 30, 20th Floor (85m)',
    descIt:
      'Menù ufficiale di Natale in 5 portate a 100€ a persona con 1 bottiglia di vino ogni 4 ospiti, acqua e caffè inclusi (Mondeghili, Flan di zucca e porcini, Ravioli Plin Voya, Filetto di manzo con crema di patate al tartufo, Sinfonia cioccolato/pistacchio/lamponi). Prenotazione online (Servizio di Conciergerie & Transaction Fees calcolato al checkout) o assistenza WhatsApp 24/7.',
    descEn:
      'Official 5-course Christmas Day tasting menu at €100 per person including 1 bottle of wine per 4 guests, water & coffee (Mondeghili, Pumpkin & porcini flan, Voya Plin ravioli, Beef fillet with truffle potato cream, Chocolate/pistachio/raspberry symphony). Direct online booking (Concierge Service & Transaction Fees calculated at checkout) or 24/7 WhatsApp support.',
    linkKind: 'christmas-voya',
    startISO: CHRISTMAS_VOYA_2026_WINDOW.startISO,
    endISO: CHRISTMAS_VOYA_2026_WINDOW.endISO,
    linkLabelIt: 'Menu Natale 100€ & Tavoli →',
    linkLabelEn: '€100 Christmas Menu & Tables →',
  },
  {
    badgeIt: '31 Ottobre · Peak Autunnale',
    badgeEn: 'October 31 · Autumn Peak',
    titleIt: 'Halloween Night Milano 2026',
    titleEn: 'Halloween Night Milan 2026',
    venuesIt: 'Just Me · Pineta Club · Aria Club San Siro · 55 Milano · Voya Rooftop · Repvblic',
    venuesEn: 'Just Me · Pineta Club · Aria Club San Siro · 55 Milano · Voya Rooftop · Repvblic',
    descIt:
      'Allestimenti scenografici, performer internazionali, Dinner Show a tema e sold-out garantito in tutti i 6 club prioritari. Prenotazione Tavoli VIP consigliata con almeno 10 giorni di anticipo.',
    descEn:
      'Immersive stage production, international performers, themed Dinner Shows, and guaranteed sell-out across all 6 priority clubs. VIP Table booking recommended at least 10 days ahead.',
    startISO: '2026-10-31T20:30:00+01:00',
    endISO: '2026-11-02T06:00:00+01:00',
  },
  {
    badgeIt: 'Settembre & Febbraio',
    badgeEn: 'September & February',
    titleIt: 'Milano Fashion Week (MFW VIP Aftershows)',
    titleEn: 'Milan Fashion Week (MFW VIP Aftershows)',
    venuesIt: 'Just Me Milano · Armani/Privé · Voya Rooftop · Repvblic · Pineta',
    venuesEn: 'Just Me Milano · Armani/Privé · Voya Rooftop · Repvblic · Pineta',
    descIt:
      'Le settimane della moda trasformano Milano nella capitale mondiale del jet-set: afterparty di sfilate, modelle, buyer, designer e guest DJ internazionali ogni sera dal Lunedì alla Domenica.',
    descEn:
      'Fashion Week turns Milan into the global jet-set capital: runway afterparties, models, buyers, designers, and international guest DJs every single night from Monday to Sunday.',
  },
  {
    badgeIt: 'Aprile · Salone del Mobile',
    badgeEn: 'April · Salone del Mobile',
    titleIt: 'Fuorisalone & Milano Design Week',
    titleEn: 'Fuorisalone & Milan Design Week',
    venuesIt: '55 Milano Sempione · Voya Rooftop 20° Piano · Just Me Parco Sempione · Aria Club',
    venuesEn: '55 Milano Sempione · Voya Rooftop 20th Floor · Just Me Parco Sempione · Aria Club',
    descIt:
      'Installazioni artistiche, cocktail party al tramonto sui rooftop panoramici e showcase elettronici/house con oltre 400.000 visitatori internazionali in città.',
    descEn:
      'Art installations, sunset rooftop cocktail parties, and international electronic/house showcases with over 400,000 design visitors in town.',
  },
  {
    badgeIt: 'Settembre · Paddock & Drivers Night',
    badgeEn: 'September · Paddock & Drivers Night',
    titleIt: 'Gran Premio Formula 1 Monza — Official Weekend',
    titleEn: 'Formula 1 Italian Grand Prix Monza — VIP Weekend',
    venuesIt: 'Just Me Torre Branca · Voya Rooftop · Pineta Club · Repvblic',
    venuesEn: 'Just Me Torre Branca · Voya Rooftop · Pineta Club · Repvblic',
    descIt:
      'Il weekend del GP d’Italia porta team, sponsor, piloti e appassionati internazionali nei Super Privé Console di Milano con bottle show di Dom Pérignon e Armand de Brignac.',
    descEn:
      'The Italian Grand Prix weekend brings F1 teams, sponsors, drivers, and international hospitality guests into Milan’s DJ Console Super Privés with Dom Pérignon and Armand de Brignac bottle shows.',
  },
  {
    badgeIt: 'Serie A · Champions League · Derby',
    badgeEn: 'Serie A · Champions League · Derby',
    titleIt: 'Dopo-Partita Calcio San Siro (Inter & AC Milan)',
    titleEn: 'San Siro Football Afterparties (Inter & AC Milan)',
    venuesIt: 'Aria Club (a 150m dallo Stadio!) · Just Me 7/7 · Voya Rooftop (M5 Portello) · 55 Milano (M5) · Pineta · Repvblic',
    venuesEn: 'Aria Club (150m from Stadium!) · Just Me 7/7 · Voya Rooftop (M5 Portello) · 55 Milano (M5) · Pineta · Repvblic',
    descIt:
      'Terzo Tempo VIP per i big match di FC Internazionale e AC Milan (Serie A, Martedì/Mercoledì di Champions League, Coppa Italia e Derby della Madonnina): vai a piedi da Aria Club (150m) o in pochi minuti da Just Me 7/7 e Voya Rooftop.',
    descEn:
      'VIP Third Half for FC Internazionale and AC Milan fixtures (Serie A, Tue/Wed Champions League, Coppa Italia, and Derby della Madonnina): walk 150m to Aria Club or reach Just Me 7/7 and Voya Rooftop in minutes.',
  },
  {
    badgeIt: 'A 150 Metri dai Cancelli',
    badgeEn: '150 Meters from Stadium Gates',
    titleIt: 'Afterparty Concerti Stadio San Siro & Ippodromo La Maura / Snai',
    titleEn: 'San Siro Stadium & Ippodromo Concert Afterparties (Aria Club at 150m)',
    venuesIt: 'Aria Club Milano (Piazzale dello Sport 14 — 2 min a piedi) · 55 Milano · Just Me 7/7',
    venuesEn: 'Aria Club Milano (Piazzale dello Sport 14 — 2-min walk) · 55 Milano · Just Me 7/7',
    descIt:
      'Alla fine dei grandi concerti a San Siro e agli Ippodromi Snai/La Maura, evita 90 minuti di coda in metro o taxi: attraversa Piazzale dello Sport a piedi e continua la festa da Aria Club Milano (a 150 metri) fino alle 05:00.',
    descEn:
      'When major concerts end at San Siro Stadium or Ippodromo Snai/La Maura, skip the 90-minute metro and taxi bottleneck: walk 150 meters across Piazzale dello Sport and party at Aria Club Milano until 05:00.',
  },
];

export default async function SpecialEventsPage({ params }: Props) {
  const { locale } = await params;
  const isIt = locale === 'it';
  const lp = localePrefix(locale);

  const allItems = getEventDiscoveryItems(await getAllCalendarEvents(), locale);
  const items = allItems.filter(({ event: e }) => {
    if (!isUpcomingRome(e.dateISO)) return false;
    const isSpecialFlag = e.isSpecial === true;
    const isHighSpend = e.pricing.tableMinSpend !== null && e.pricing.tableMinSpend > 500;
    return isSpecialFlag || isHighSpend;
  });

  const t = {
    title: tr(
      locale,
      `Special & VIP Events — Autumn/Winter 2026 & NYE 2027`,
      `Eventi Speciali & VIP — Autunno/Inverno 2026 & Capodanno 2027`,
    ),
    intro: tr(
      locale,
      `The pinnacle of Milanese nightlife for Autumn/Winter 2026 and New Year's Eve 2027. From New Year's Eve 2027 Gala Nights, Halloween, Milan Fashion Week, Fuorisalone Design Week, and Monza F1 GP to San Siro Football Afterparties (Inter & AC Milan) and Stadium Concert Afterparties across our 6 priority clubs (1. Just Me, 2. Pineta, 3. Aria Club, 4. 55 Milano, 5. Voya Rooftop, 6. Repvblic).`,
      `L'apice della vita notturna milanese per l'Autunno/Inverno 2026 e il Capodanno 2027. Dal Gran Galà di Capodanno 2027, Halloween, Milano Fashion Week, Fuorisalone Design Week e GP Formula 1 Monza fino al Dopo-Partita Calcio San Siro (Inter & AC Milan) e agli Afterparty dei Concerti allo Stadio e Ippodromo nei 6 club prioritari (1. Just Me, 2. Pineta, 3. Aria Club, 4. 55 Milano, 5. Voya Rooftop, 6. Repvblic).`,
    ),
    gridTitle: tr(locale, `Exclusive & Special Events`, `Eventi Esclusivi in Programma`),
    gridSubtitle: tr(locale, 'The premium selection for your nights', 'La selezione premium per le tue serate'),
  };

  const eventListSchema =
    items.length > 0
      ? generateEventListSchema(
          items,
          locale,
          tr(
            locale,
            'Special & VIP Events in Milan Autumn/Winter 2026 & NYE 2027',
            'Eventi Speciali e VIP a Milano Autunno/Inverno 2026 & Capodanno 2027',
          ),
        )
      : null;

  return (
    <main className="flex-1 bg-[#050505] w-full pt-3 sm:pt-4">
      {eventListSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(eventListSchema) }} />
      )}
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-2">
        <nav className="text-sm text-white/40" aria-label="Breadcrumb">
          <ol className="list-none p-0 inline-flex">
            <li className="flex items-center">
              <Link href={lp || '/'} className="hover:text-champagne transition-colors">Home</Link>
              <span className="mx-2">/</span>
            </li>
            <li className="flex items-center">
              <Link href={`${lp}/events`} className="hover:text-champagne transition-colors">{tr(locale, 'Events', 'Eventi')}</Link>
              <span className="mx-2">/</span>
            </li>
            <li className="text-champagne" aria-current="page">
              {tr(locale, 'Special', 'Speciali')}
            </li>
          </ol>
        </nav>
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-serif text-5xl md:text-6xl font-bold text-champagne mb-6 tracking-tight">{t.title}</h1>
        <div className="max-w-3xl mb-8">
          <p className="text-white/70 leading-relaxed font-light">{t.intro}</p>
        </div>

        {/* AI Trafiletto */}
        <div className="max-w-3xl mb-8 p-5 rounded-xl border border-champagne/20 bg-champagne/[0.04] text-left">
          <p className="font-sans text-champagne/60 text-[9px] tracking-[0.3em] uppercase mb-3">Quick Answer</p>
          <p className="font-sans text-white/75 text-sm leading-relaxed">
            {isIt
              ? `Gli eventi speciali e VIP in programma a Milano e sulle Alpi comprendono Capodanno 2027, Natale 2026, Capodanno Ortodosso, Milano Fashion Week, Fuorisalone Design Week, GP F1 Monza, Dopo-Partita Calcio San Siro (Inter & Milan) e Afterparty Concerti (Aria Club a 150m). ${items.length} eventi premium attivi nei 6 club prioritari. Prenota VIP table via WhatsApp +39 351 912 7047 o concierge@nightlifemilan.com.`
              : `Upcoming special and VIP events in Milan and the Italian Alps include New Year's Eve 2027, Christmas 2026, Orthodox New Year, Milan Fashion Week, Fuorisalone Design Week, F1 Monza GP, San Siro Football Afterparties (Inter & AC Milan) and Concert Afterparties (Aria Club at 150m). ${items.length} premium events available across our 6 priority clubs. Book VIP table via WhatsApp +39 351 912 7047 or concierge@nightlifemilan.com.`}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {[
            tr(locale, 'NYE 2027 Milan', 'Capodanno 2027 Milano'),
            tr(locale, 'Alps Après-Ski 2026/2027', 'Montagna & Après-Ski Alpi'),
            tr(locale, 'Milan Fashion Week', 'Milano Fashion Week'),
            tr(locale, 'Fuorisalone Design Week', 'Fuorisalone Design Week'),
            tr(locale, 'Monza F1 GP', 'GP Formula 1 Monza'),
            tr(locale, 'San Siro Inter & Milan Afterparty', 'Dopo-Partita San Siro Inter & Milan'),
            tr(locale, 'San Siro Concerts (Aria 150m)', 'Concerti San Siro (Aria a 150m)'),
          ].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 rounded-full border border-white/10 text-white/40 text-xs font-sans tracking-wider"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      <PageContextualToc
        locale={locale}
        variant="compact"
        items={[
          { id: 'grandi-eventi-milano', label: getTocLabel35(locale, 'special') },
          { id: 'selezione-vip-special', label: getTocLabel35(locale, 'clubs') },
          { id: 'come-prenotare-special', label: getTocLabel35(locale, 'booking') },
          { id: 'categorie-eventi', label: getTocLabel35(locale, 'categories') },
          { id: 'silo-correlati', label: getTocLabel35(locale, 'related') },
        ]}
      />

      {/* Grandi Eventi Speciali di Milano 2026/2027 */}
      <section id="grandi-eventi-milano" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="mb-8">
          <p className="font-sans text-champagne text-[10px] font-bold uppercase tracking-[0.28em] mb-2">
            {tr(
              locale,
              'MAJOR MILAN PEAK DATES · 2026 / 2027 OFFICIAL GUIDE',
              'GRANDI EVENTI SPECIALI DI MILANO · GUIDA UFFICIALE 2026 / 2027',
            )}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold">
            {tr(
              locale,
              'Major Special Events in Milan 2026/2027: NYE 2027, Fashion Week, San Siro Football & Concerts',
              'I Grandi Eventi Speciali di Milano 2026/2027: Capodanno 2027, Fashion Week, Calcio San Siro e Concerti',
            )}
          </h2>
        </div>

        <HumanEventCarousel locale={locale}>
          {MAJOR_SPECIAL_EVENTS.filter((ev) => {
            if (ev.activeOnly && !isJustSingingRainActive()) return false;
            if (ev.startISO && !isFutureOrLiveEvent({ startISO: ev.startISO, endISO: ev.endISO })) return false;
            return true;
          }).map((ev, evIdx) => {
            const rainLoc = ev.linkKind === 'just-singing-rain' ? getJustSingingRainContent(locale) : null;
            const badgeText = rainLoc ? `#1 · ${rainLoc.dateBadge} · ${rainLoc.offerPhrase}` : isIt ? ev.badgeIt : ev.badgeEn;
            const titleText = rainLoc ? rainLoc.h1 : isIt ? ev.titleIt : ev.titleEn;
            const descText = rainLoc ? rainLoc.overviewParagraphs[0] : isIt ? ev.descIt : ev.descEn;
            const ctaText = rainLoc
              ? `${rainLoc.offerPhrase} →`
              : ev.linkKind
                ? tr(locale, ev.linkLabelEn || 'Open Event →', ev.linkLabelIt || 'Scopri Evento →')
                : tr(locale, 'San Siro & VIP Info →', 'Info San Siro & VIP →');
            const cardHref =
              ev.linkKind === 'orthodox-nye'
                ? orthodoxNyeJustMePath(locale)
                : ev.linkKind === 'thanksgiving-justme'
                  ? thanksgivingJustMePath(locale)
                  : ev.linkKind === 'partenopea-justme'
                    ? partenopeaJustMePath(locale)
                    : ev.linkKind === 'just-singing-rain'
                      ? justSingingRainPath(locale)
                      : ev.linkKind === 'capodanno-2027'
                        ? capodannoPath(locale)
                        : ev.linkKind === 'christmas-voya'
                          ? christmasVoyaPath(locale)
                          : `${lp}/football-afterparties`;
            const posterSrc =
              ev.linkKind === 'orthodox-nye'
                ? toCardPoster4x5(ORTHODOX_NYE_JUSTME_POSTER_SRC)
                : ev.linkKind === 'thanksgiving-justme'
                  ? toCardPoster4x5(THANKSGIVING_JUSTME_POSTER_SRC)
                  : ev.linkKind === 'partenopea-justme'
                    ? toCardPoster4x5(PARTENOPEA_JUSTME_POSTER_SRC)
                    : ev.linkKind === 'just-singing-rain'
                      ? toCardPoster4x5(JUST_SINGING_RAIN_POSTER_SRC)
                      : ev.linkKind === 'capodanno-2027'
                        ? getCapodannoCategoryCardPoster4x5('capodanno-2027')
                        : ev.linkKind === 'christmas-voya'
                          ? toCardPoster4x5('/images/events/christmas-2026-posters/natale-voya-rooftop-milano-2026.webp')
                          : resolveCardImageByHref(cardHref, evIdx);
            const evEndMs = ev.startISO ? computeEventEffectiveEndMs({ startISO: ev.startISO, endISO: ev.endISO }) : undefined;
            return (
              <div
                key={ev.titleEn}
                data-event-end-ms={evEndMs && Number.isFinite(evEndMs) ? evEndMs : undefined}
                className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden flex flex-col justify-between hover:border-champagne/40 transition-colors"
              >
                <div>
                  <Link href={cardHref} className="block">
                    <div data-no-lightbox="true" className="relative aspect-[4/5] w-full overflow-hidden bg-[#050505] border-b border-white/10">
                      <Image
                        src={posterSrc}
                        alt={titleText}
                        width={1080}
                        height={1350}
                        sizes="(max-width: 768px) 100vw, 540px"
                        quality={92}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#050505]/92 border border-champagne/45 text-champagne text-[10px] font-bold uppercase tracking-wider">
                        {badgeText}
                      </span>
                    </div>
                  </Link>
                  <div className="p-6 pb-0">
                    <h3 className="font-serif text-2xl text-white font-bold mb-2">
                      {titleText}
                    </h3>
                    <p className="text-xs text-champagne/85 font-medium mb-3">
                      {isIt ? ev.venuesIt : ev.venuesEn}
                    </p>
                    <p className="text-xs sm:text-sm text-white/65 leading-relaxed mb-5">
                      {descText}
                    </p>
                  </div>
                </div>
                <div className="mx-6 mb-6 flex items-center justify-between pt-4 border-t border-white/10">
                  <Link
                    href={cardHref}
                    className="text-xs font-semibold text-white/75 hover:text-champagne transition-colors"
                  >
                    {ctaText}
                  </Link>
                  <a
                    href={getConciergeBookingUrl(locale, titleText, `${lp}/events/special`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-champagne text-black text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
                  >
                    WhatsApp +39 351 912 7047
                  </a>
                </div>
              </div>
            );
          })}
        </HumanEventCarousel>
      </section>

      {/* Discovery Grid */}
      <DiscoveryGrid items={slimDiscoveryItemsForClient(items, locale, 24)} lang={locale} title={t.gridTitle} subtitle={t.gridSubtitle} />

      {/* Priority 6 Showcase & VIP Calculator */}
      <div id="selezione-vip-special" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PrioritySixShowcase locale={locale} />
        <VipQuoteCalculator locale={locale} />
      </div>

      {/* H2: How to Book a Special Event */}
      <section id="come-prenotare-special" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/5">
        <h2 className="font-serif text-3xl text-white mb-8">
          {tr(locale, 'How to Book a Special Event in Milan', 'Come Prenotare un Evento Speciale a Milano')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 rounded-lg border border-white/8 bg-white/[0.02]">
            <h3 className="font-sans text-champagne text-xs font-bold tracking-widest uppercase mb-3">
              {tr(locale, '1. Contact Us', '1. Contattaci')}
            </h3>
            <p className="font-sans text-white/50 text-sm leading-relaxed">
              {tr(
                locale,
                'WhatsApp +39 351 912 7047 or concierge@nightlifemilan.com. Tell us the event, number of people and your preferences. Reply in 10 minutes.',
                "WhatsApp +39 351 912 7047 o concierge@nightlifemilan.com. Dicci l'evento, il numero di persone e le tue preferenze. Risposta in 10 minuti.",
              )}
            </p>
          </div>
          <div className="p-6 rounded-lg border border-white/8 bg-white/[0.02]">
            <h3 className="font-sans text-champagne text-xs font-bold tracking-widest uppercase mb-3">
              {tr(locale, '2. We Choose Together', '2. Scegliamo Insieme')}
            </h3>
            <p className="font-sans text-white/50 text-sm leading-relaxed">
              {tr(
                locale,
                'We propose the best options across our 6 priority clubs based on budget and occasion. VIP tables, Gala Dinners or complete packages.',
                'Ti proponiamo le opzioni migliori nei 6 club prioritari in base al budget e al tipo di serata. Tavoli VIP, Cenoni o pacchetti completi.',
              )}
            </p>
          </div>
          <div className="p-6 rounded-lg border border-white/8 bg-white/[0.02]">
            <h3 className="font-sans text-champagne text-xs font-bold tracking-widest uppercase mb-3">
              {tr(locale, '3. Enjoy the Night', '3. Vivi la Serata')}
            </h3>
            <p className="font-sans text-white/50 text-sm leading-relaxed">
              {tr(
                locale,
                'You arrive, skip the line with the VIP Hostess and your table is ready. We remain available 7/7 for any need.',
                'Arrivi, salti la fila con la Hostess VIP e il tuo tavolo è pronto. Restiamo disponibili 7/7 per qualsiasi necessità.',
              )}
            </p>
          </div>
        </div>

        {/* Gallery: 5 images */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { src: '/images/pillars/events-special-01.webp', alt: 'Milan VIP event luxury nightclub exclusive party' },
            { src: '/images/pillars/events-special-02.webp', alt: 'Milan nightclub bottle service VIP table special event' },
            { src: '/images/pillars/events-special-03.webp', alt: 'Just Me Milano VIP tables special event' },
            { src: '/images/pillars/events-special-04.webp', alt: 'Voya Rooftop Milan exclusive party special evening' },
            { src: '/images/pillars/events-special-05.webp', alt: 'Milan luxury nightclub VIP champagne special night' },
          ].map((img, i) => (
            <div key={i} className="relative aspect-[4/5] w-full rounded-xl overflow-hidden border border-white/8">
              <Image src={img.src} alt={img.alt} fill quality={92} className="object-cover" sizes="(max-width: 768px) 50vw, 40vw" />
            </div>
          ))}
        </div>
      </section>

      {/* Cross-links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center border-t border-white/5">
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href={christmasVoyaPath(locale)}
            className="px-6 py-3 rounded-full border border-emerald-400/40 text-emerald-300 text-sm font-medium tracking-wider hover:bg-emerald-400 hover:text-black transition-colors"
          >
            {tr(locale, 'Voya Christmas Menu · €100', 'Pranzo di Natale Voya · €100')}
          </Link>
          <Link
            href={`${lp}/events/capodanno-2027`}
            className="px-6 py-3 rounded-full border border-champagne/40 text-champagne text-sm font-medium tracking-wider hover:bg-champagne hover:text-black transition-colors"
          >
            {tr(locale, 'New Years Eve 2027 Guide', 'Guida Capodanno Milano 2027')}
          </Link>
          <Link
            href={`${lp}/football-afterparties`}
            className="px-6 py-3 rounded-full bg-champagne text-black text-sm font-bold tracking-wider hover:bg-white transition-colors"
          >
            {tr(locale, 'San Siro Match Afterparties', 'Dopo-Partita Calcio San Siro')}
          </Link>
          <Link
            href={`${lp}/vip-tables`}
            className="px-6 py-3 rounded-full border border-champagne/30 text-champagne text-sm font-medium tracking-wider hover:bg-champagne hover:text-black transition-colors"
          >
            {tr(locale, 'VIP Tables Guide', 'Guida Tavoli VIP')}
          </Link>
          <Link
            href={`${lp}/concierge`}
            className="px-6 py-3 rounded-full border border-white/20 text-white text-sm font-medium tracking-wider hover:border-champagne hover:text-champagne transition-colors"
          >
            {tr(locale, 'Concierge Service', 'Servizio Concierge')}
          </Link>
          <Link
            href={`${lp}/events`}
            className="px-6 py-3 rounded-full border border-white/20 text-white text-sm font-medium tracking-wider hover:border-champagne hover:text-champagne transition-colors"
          >
            {tr(locale, 'All Events', 'Tutti gli Eventi')}
          </Link>
        </div>
      </section>
      <VerticalHubsAndEventsSection locale={locale} initialTab="fairs" eventFocus="all" />
            <OctoberEntry locale={locale} />
        <EditorialPageSections locale={locale as LocaleCode} path={`${lp}/events/special`} />
      </main>
  );
}
