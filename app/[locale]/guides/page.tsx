import { Metadata } from 'next';
import { getLocaleDef, hreflangAlternates, canonicalPageUrl } from '@/lib/i18n/locales';
import { getLocalizedDir35 } from '@/lib/i18n/dirTokens35';
import { isConsolidatedNyeMasterGuideId } from '@/lib/i18n/localizedSlugs35';
import { getHubSeoMeta35 } from '@/lib/i18n/hubSeoMeta35';
import { getGuideUiLabels35 } from '@/lib/i18n/flagshipGuides35';
import { getGuidesHubCopy35 } from '@/lib/i18n/guidesHub35';
import { getLocalizedGuideSlug35 } from '@/lib/guides100Catalog';
import GuideToc from '@/components/GuideToc';
import Link from '@/components/LocalizedLink';
import Image from 'next/image';
import NewsletterHub from '@/components/NewsletterHub';
import { Clock, Sparkles, Compass, CheckCircle2, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { tr } from '@/lib/i18n/t';
import { seoRobots, seoTitle, withWhatsApp } from '@/lib/seoMetadata';
import { mockGuides } from '@/lib/data';
import { getLocalizedText } from '@/lib/seo';
import type { LocaleCode } from '@/lib/i18n/locales';
import { getConciergeBookingUrl } from '@/lib/conciergeBooking';
import { getGuideCardPhoto4x5 } from '@/lib/siteCardAssets4x5';

export const revalidate = 86400;

const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = (locale as LocaleCode) || 'en';
  const canonical = canonicalPageUrl(baseUrl, loc, '/guides');
  const meta35 = getHubSeoMeta35('guides', loc);

  const title = seoTitle(meta35.title);
  const description = withWhatsApp(meta35.description, loc);
  const featuredGuide = mockGuides.find((g) => g.id === 'g-dress-code') || mockGuides[0];
  const ogImage = `${baseUrl}${featuredGuide?.image || '/images/pillars/guide-hero-01.webp'}`;

  const keywordsEn = [
    'milan nightlife guide',
    'milan club dress code',
    'vip table milan prices',
    'new years eve 2027 milan clubs',
    'san siro afterparty inter ac milan clubs',
    'milan concert afterparty san siro ippodromo',
    'bachelor bachelorette party milan vip tables',
    'milan nightlife monday to sunday',
    'best rooftop bars milan',
  ];
  const keywordsIt = [
    'guida vita notturna milano',
    'dress code discoteche milano',
    'prezzi tavoli vip milano',
    'capodanno 2027 milano discoteche cenone',
    'dopo partita san siro inter milan discoteche',
    'dopo concerto san siro ippodromo forum milano',
    'addio al celibato nubilato milano discoteche',
    'serate milano lunedì domenica',
    'migliori rooftop bar milano',
  ];

  return {
    title,
    description,
    keywords: keywordsEn.map((k, i) => tr(loc, k, keywordsIt[i])),
    robots: seoRobots(loc),
    alternates: {
      canonical,
      languages: hreflangAlternates(baseUrl, '/guides'),
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: canonical,
      siteName: 'Nightlife Milan',
      locale: getLocaleDef(loc)?.ogLocale || 'en_US',
      images: [
        {
          url: ogImage,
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
      images: [ogImage],
      site: '@nightlifemilan',
    },
  };
}

const GUIDE_META: Record<
  string,
  {
    categoryEn: string;
    categoryIt: string;
    readTimeEn: string;
    readTimeIt: string;
    badgeEn?: string;
    badgeIt?: string;
    readTime?: string;
    score?: number;
    highlightsEn?: string[];
    highlightsIt?: string[];
  }
> = {
  'g-dress-code': {
    categoryEn: 'Door Policy & Style',
    categoryIt: 'Selezione & Dress Code',
    readTimeEn: '8 min read',
    readTimeIt: '8 min di lettura',
    badgeEn: 'Pillar #1 · Most Read',
    badgeIt: 'Pillar #1 · Più Letta',
  },
  'g-vip-bottle-prices': {
    categoryEn: 'VIP Tables & Bottle Service',
    categoryIt: 'Tavoli VIP & Listino Bottiglie',
    readTimeEn: '9 min read',
    readTimeIt: '9 min di lettura',
    badgeEn: '2026/2027 Price List',
    badgeIt: 'Listino Ufficiale 2026/2027',
  },
  'g-weekly-calendar': {
    categoryEn: 'Weekly Calendar (Mon-Sun)',
    categoryIt: 'Calendario Settimanale (Lun-Dom)',
    readTimeEn: '10 min read',
    readTimeIt: '10 min di lettura',
    badgeEn: 'Every Night Covered',
    badgeIt: '7 Notti su 7',
  },
  'g-rooftops-milan': {
    categoryEn: 'Skyline & Rooftop Bars',
    categoryIt: 'Rooftop & Terrazze Panoramiche',
    readTimeEn: '8 min read',
    readTimeIt: '8 min di lettura',
    badgeEn: 'Top Skyline Views',
    badgeIt: 'Vista Skyline 360°',
  },
  'g-vip-tables': {
    categoryEn: 'VIP Protocol & Concierge',
    categoryIt: 'Protocollo VIP & Concierge',
    readTimeEn: '7 min read',
    readTimeIt: '7 min di lettura',
  },
  'g-secret-bars': {
    categoryEn: 'Speakeasies & Mixology',
    categoryIt: 'Speakeasy & Mixology Segreta',
    readTimeEn: '7 min read',
    readTimeIt: '7 min di lettura',
  },
  'g-techno-2026': {
    categoryEn: 'Underground & Techno',
    categoryIt: 'Underground & Club Techno',
    readTimeEn: '8 min read',
    readTimeIt: '8 min di lettura',
  },
  'g-private-parties': {
    categoryEn: 'Graduations, 18th & Private Events',
    categoryIt: 'Lauree, 18 Anni & Feste Private',
    readTimeEn: '9 min read',
    readTimeIt: '9 min di lettura',
    badgeEn: 'Turnkey Packages',
    badgeIt: 'Pacchetti Chiavi in Mano',
  },
  'g-mfw-fuorisalone-f1': {
    categoryEn: 'Fashion Week, Design Week & F1',
    categoryIt: 'Fashion Week, Fuorisalone & F1',
    readTimeEn: '8 min read',
    readTimeIt: '8 min di lettura',
    badgeEn: 'High-Season Guide',
    badgeIt: 'Guida Alta Stagione',
  },
  'g-dj-interview': {
    categoryEn: 'Sonic Architecture & Culture',
    categoryIt: 'Architettura Sonora & Cultura',
    readTimeEn: '7 min read',
    readTimeIt: '7 min di lettura',
  },
  'g-san-siro-football-afterparties': {
    categoryEn: 'San Siro Football Afterparties (Inter & Milan)',
    categoryIt: 'Dopo-Partita San Siro (Inter & Milan)',
    readTimeEn: '9 min read',
    readTimeIt: '9 min di lettura',
    readTime: '9 min',
    score: 94,
    badgeEn: 'Pillar #11 · Stadium 150m',
    badgeIt: 'Pillar #11 · Stadio a 150m',
    highlightsEn: [
      'Aria Club 150m from San Siro gates',
      'Champions League Tue/Wed at Just Me',
      'Derby della Madonnina VIP Tables',
      'Stadium-to-Club Dress Code Rules',
    ],
    highlightsIt: [
      'Aria Club a 150m dai cancelli di San Siro',
      'Champions League Mar/Mer al Just Me',
      'Tavoli VIP Derby della Madonnina',
      'Dress Code Stadio -> Discoteca',
    ],
  },
  'g-new-years-eve-2027': {
    categoryEn: 'New Year Eve 2027 (Capodanno)',
    categoryIt: 'Capodanno Milano 2027 (Cenoni & Tavoli)',
    readTimeEn: '10 min read',
    readTimeIt: '10 min di lettura',
    readTime: '10 min',
    score: 98,
    badgeEn: 'Pillar #12 · NYE 2027 Prices',
    badgeIt: 'Pillar #12 · Listino Capodanno 2027',
    highlightsEn: [
      '19 Club Price Matrix (Dec 31, 2026)',
      'Gala Dinners & Royal Buffets',
      'Voya 20th Floor Fireworks View',
      'Just Me & Aria VIP Table Packages',
    ],
    highlightsIt: [
      'Tabella Prezzi 19 Club (31 Dic 2026)',
      'Gran Cenone Servito & Royal Buffet',
      'Fuochi dal 20° Piano Voya Rooftop',
      'Tavoli VIP Just Me, Pineta & Aria',
    ],
  },
  'g-concert-afterparties-milan': {
    categoryEn: 'Concert Afterparties (San Siro, Ippodromo, Forum)',
    categoryIt: 'Dopo-Concerto (San Siro, Ippodromo, Forum)',
    readTimeEn: '9 min read',
    readTimeIt: '9 min di lettura',
    readTime: '9 min',
    score: 95,
    badgeEn: 'Pillar #13 · Live & Stadiums',
    badgeIt: 'Pillar #13 · Dopo-Concerto',
    highlightsEn: [
      'Aria Club 150m walk from San Siro',
      'Just Me open 7/7 for midweek tours',
      'Ippodromo La Maura & Unipol Forum',
      'Alcatraz & Fabrique VIP Tables',
    ],
    highlightsIt: [
      'Aria Club a 150m a piedi da San Siro',
      'Just Me aperto 7/7 per i live in settimana',
      'Ippodromo La Maura & Unipol Forum',
      'Tavoli VIP Alcatraz & Fabrique',
    ],
  },
  'g-bachelor-bachelorette-vip-milan': {
    categoryEn: 'VIP Bachelor & Bachelorette Parties',
    categoryIt: 'Addio al Celibato & Nubilato VIP',
    readTimeEn: '9 min read',
    readTimeIt: '9 min di lettura',
    readTime: '9 min',
    score: 93,
    badgeEn: 'Pillar #14 · VIP Groups & Limo',
    badgeIt: 'Pillar #14 · Celibato & Nubilato',
    highlightsEn: [
      'Singing Dinners at Pineta & 55 Milano',
      'All-male group VIP door clearance',
      '20th-Floor Voya + Just Me Privé Combo',
      'Limousine & Custom LED Bottle Shows',
    ],
    highlightsIt: [
      'Cena Cantata da Pineta e 55 Milano',
      'Ingresso garantito gruppi soli uomini',
      'Combo Voya 20° Piano + Privé Just Me',
      'Limousine & Bottle Show personalizzati',
    ],
  },
  'g-117': {
    categoryEn: 'Thermal Spas & Lake Como NYE 2027',
    categoryIt: 'Terme & Lago di Como Capodanno 2027',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Sirmione 198 EUR · Lake Como',
    badgeIt: 'Sirmione 198 EUR · Lago di Como',
  },
  'g-118': {
    categoryEn: '18 Partner Clubs & Bottle Service',
    categoryIt: '18 Discoteche Partner & Tavoli VIP',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: '2026/2027 Partner Matrix',
    badgeIt: 'Matrice 18 Partner 2026/2027',
  },
  'g-119': {
    categoryEn: 'Reggaeton, Dembow & Perreo Nights',
    categoryIt: 'Serate Reggaeton, Dembow & Perreo',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Thu-Sun Urban Calendar',
    badgeIt: 'Calendario Urban Gio-Dom',
  },
  'g-120': {
    categoryEn: 'Bormio Alpine Spas & Chalets NYE 2027',
    categoryIt: 'Bormio Terme, Bagni & Chalet Capodanno 2027',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Valtellina & Garda Spas',
    badgeIt: 'Valtellina & Terme Garda',
  },
  'g-121': {
    categoryEn: 'Varese, Pavia & Cremona Squares NYE 2027',
    categoryIt: 'Piazze Varese, Pavia & Cremona Capodanno 2027',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: '0 EUR Squares & Heated Clubs',
    badgeIt: 'Piazze 0 EUR & Club al Coperto',
  },
  'g-122': {
    categoryEn: 'Piazza Cavour Como Lake Fireworks NYE 2027',
    categoryIt: 'Piazza Cavour Como & Fuochi Lago Capodanno 2027',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Barchetta 175 · Terminus 240 EUR',
    badgeIt: 'Barchetta 175 · Terminus 240 EUR',
  },
  'g-123': {
    categoryEn: 'Varese Shed Club & Palace Hotel NYE 2027',
    categoryIt: 'Varese Shed Club & Palace Hotel Capodanno 2027',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Official Status & A8 Clubs',
    badgeIt: 'Stato Ufficiale & Club A8',
  },
  'g-124': {
    categoryEn: 'Mantova Mascara All Music & Vanita NYE 2027',
    categoryIt: 'Mantova Mascara All Music & Sala Vanità 2027',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: '4 Rooms · 20-95 EUR & Garda',
    badgeIt: '4 Sale · 20-95 EUR & Garda',
  },
  'g-127': {
    categoryEn: 'NYE 2027 Dinner Near Me (75-350 EUR)',
    categoryIt: 'Cenone Capodanno 2027 Vicino a Me (75-350 EUR)',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Metro M1-M5 · Verified Galas',
    badgeIt: 'Metro M1-M5 · Cenoni Verificati',
  },
  'g-128': {
    categoryEn: 'Alpine Chalet & Snowmobile NYE 2027',
    categoryIt: 'Capodanno in Baita & Motoslitta 2027',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Livigno · Bormio · Madesimo · Tonale',
    badgeIt: 'Livigno · Bormio · Madesimo · Tonale',
  },
  'g-129': {
    categoryEn: 'Radio Rooftop Milan (ME Il Duca 10F)',
    categoryIt: 'Radio Rooftop Milano (10° Piano ME Il Duca)',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Aperitivo 22 EUR · NYE 200 EUR',
    badgeIt: 'Aperitivo 22 EUR · NYE 200 EUR',
  },
  'g-130': {
    categoryEn: 'Brescia, Franciacorta & Lake Garda NYE 2027',
    categoryIt: 'Capodanno Brescia, Franciacorta & Garda 2027',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Loggia 0 EUR · Fenaroli 100 · Garda',
    badgeIt: 'Loggia 0 EUR · Fenaroli 100 · Garda',
  },
  'g-131': {
    categoryEn: 'Milan Theatres & Post-Show VIP NYE 2027',
    categoryIt: 'Capodanno a Teatro Milano & Dopo-Show 2027',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Manzoni · Carcano · Scala · Zelig',
    badgeIt: 'Manzoni · Carcano · Scala · Zelig',
  },
  'g-132': {
    categoryEn: 'Milan Nightclubs & VIP Tables 2026/2027',
    categoryIt: 'Discoteca Milano, Liste & Tavoli VIP 2026/2027',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: '18 Partner Clubs · Metro M1-M5',
    badgeIt: '18 Club Partner · Metro M1-M5',
  },
  'g-133': {
    categoryEn: 'New Year’s Eve Milan 2027 Complete Guide',
    categoryIt: 'Guida Completa Capodanno Milano 2027',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Dinners 75-300 · Parties 20-80 EUR',
    badgeIt: 'Cenoni 75-300 · Party 20-80 EUR',
  },
  'g-134': {
    categoryEn: 'Milan Techno & Electronic Clubs 2026/2027',
    categoryIt: 'Club Techno & Elettronica Milano 2026/2027',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Volt · Amnesia · Gate · Tunnel · Super',
    badgeIt: 'Volt · Amnesia · Gate · Tunnel · Super',
  },
  'g-45': {
    categoryEn: 'Bicocca University Graduation Parties (M5)',
    categoryIt: 'Festa di Laurea Milano Bicocca (Metro M5)',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Direct M5 · Voya 20F & Pineta',
    badgeIt: 'M5 Diretta · Voya 20F & Pineta',
  },
  'g-40': {
    categoryEn: 'The Grace Club & Super Club Milan 2027',
    categoryIt: 'The Grace Club & Super Club Milano 2027',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Dinner Show M5 & Void Audio Tortona',
    badgeIt: 'Dinner Show M5 & Void Audio Tortona',
  },
  'g-135': {
    categoryEn: 'Magazine Milano & Magazzini Generali 2027',
    categoryIt: 'Magazine Milano & Magazzini Generali 2027',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Via Pietrasanta 16 & Fashion Parties',
    badgeIt: 'Via Pietrasanta 16 & Fashion Party',
  },
  'g-75': {
    categoryEn: 'Rho Fiera Milan VIP Terraces & Rooftops (M1-M5)',
    categoryIt: 'Terrazze VIP & Rooftop Rho Fiera Milano (M1-M5)',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Voya 20F 12m · Just Me · 55 Milano',
    badgeIt: 'Voya 20F 12m · Just Me · 55 Milano',
  },
  'g-35': {
    categoryEn: 'Magazzini Generali Milan Complete Guide',
    categoryIt: 'Guida Magazzini Generali Milano 2026/2027',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: '1.200+ Arena · VIP Balcony · NYE Open',
    badgeIt: 'Arena 1.200+ · Balconata VIP · NYE',
  },
  'g-103': {
    categoryEn: 'Navigli, Darsena & Porta Genova Nightlife',
    categoryIt: 'Guida Quartiere Navigli, Darsena & Porta Genova',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Bobino · TOM · Apollo · Super · Volt',
    badgeIt: 'Bobino · TOM · Apollo · Super · Volt',
  },
  'g-27': {
    categoryEn: 'Hollywood Rythmoteque Corso Como 15 (Open 7/7)',
    categoryIt: 'Hollywood Rythmoteque Corso Como 15 (Aperto 7/7)',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Celebrity Club · VIP Privé · NYE 2027',
    badgeIt: 'Club Iconico · Privé VIP · NYE 2027',
  },
  'g-136': {
    categoryEn: 'Milan NYE 2027 International & Fly-In Guide',
    categoryIt: 'Milan NYE 2027 · Guida Internazionale Capodanno',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: 'Just Me · Voya 20F · Philipp’s · Pineta',
    badgeIt: 'Just Me · Voya 20F · Philipp’s · Pineta',
  },
  'g-137': {
    categoryEn: 'Milan Techno & Electronic NYE 2027 Events',
    categoryIt: 'Eventi Techno & Elettronica Capodanno 2027',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Amnesia · Tunnel · Super Club · Magazzini',
    badgeIt: 'Amnesia · Tunnel · Super Club · Magazzini',
  },
  'g-138': {
    categoryEn: 'My Way Busto Arsizio & A8 Milan VIP Clubs 2027',
    categoryIt: 'My Way Busto Arsizio & Club VIP Milano A8 2027',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: '20m A8 Zero ZTL · Aria · Voya · 55 · Just Me',
    badgeIt: '20m A8 Zero ZTL · Aria · Voya · 55 · Just Me',
  },
  'g-139': {
    categoryEn: 'Milan Techno Nightclubs & Sound Systems 2026/2027',
    categoryIt: 'Discoteca Techno Milano · Impianti, Biglietti & VIP',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Amnesia · Tunnel · Super Club Void · Gate',
    badgeIt: 'Amnesia · Tunnel · Super Club Void · Gate',
  },
  'g-140': {
    categoryEn: 'Brera Nightlife Milan 2027 · Clubs & VIP Lounges',
    categoryIt: 'Brera Locali Notturni Milano 2027 · Club & Privé',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'The Club · Armani/Privé · Philipp’s · Carlsberg Øl',
    badgeIt: 'The Club · Armani/Privé · Philipp’s · Carlsberg Øl',
  },
  'g-141': {
    categoryEn: 'Pelledoca Milano Music & Club · Dinner Show & NYE',
    categoryIt: 'Pelledoca Milano · Cena Cantata, Club & Capodanno',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Forlanini 121 · M4 Linate · NYE 120 EUR',
    badgeIt: 'Forlanini 121 · M4 Linate · Cenone 120 EUR',
  },
  'g-142': {
    categoryEn: 'Bergamo New Year’s Eve 2027 · Clubs, Galas & A4',
    categoryIt: 'Capodanno Bergamo 2027 · Setai, Bobadilla & Cenoni',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: 'Bobadilla · Setai BGY · Capogiro · Tiky · Zero',
    badgeIt: 'Bobadilla · Setai BGY · Capogiro · Tiky · Zero',
  },
  'g-143': {
    categoryEn: 'What to Do in Milan NYE 2027 · Visitors & Solo',
    categoryIt: 'Cosa Fare a Milano a Capodanno 2027 · Viaggiatori',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: 'MXP 37 min · LIN M4 · Duomo 0 EUR · Solo & Clubs',
    badgeIt: 'MXP 37 min · LIN M4 · Duomo 0 EUR · Cenoni & Club',
  },
  'g-170': {
    categoryEn: 'Family New Year’s Eve 2027 · Kids Menus & Galas',
    categoryIt: 'Capodanno Famiglie & Bambini 2027 · Menù Ufficiali',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: 'Carlsberg ØL 75/40 EUR · StoPesce GF · Corten · Dolce Luna',
    badgeIt: 'Carlsberg ØL 75/40 EUR · StoPesce · Corten · Dolce Luna',
  },
  'g-171': {
    categoryEn: 'Singles & Solo Travelers NYE 2027 · Social Tables',
    categoryIt: 'Capodanno Single & Da Soli 2027 · Tavoli Social',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: 'Pineta 40/160 · 55 Milano 100/160 · REPVBLIC 45 EUR',
    badgeIt: 'Pineta 40/160 · 55 Milano 100/160 · REPVBLIC 45 EUR',
  },
  'g-172': {
    categoryEn: 'Romantic Couples NYE 2027 · Skyline & Couture Gala',
    categoryIt: 'Capodanno Coppie & Romantico 2027 · Rooftop & Gala',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: 'Voya 20F 300 EUR · Philipp’s 350 EUR · Just Me',
    badgeIt: 'Voya 20F 300 EUR · Philipp’s 350 EUR · Just Me',
  },
  'g-173': {
    categoryEn: 'Monza & Brianza NYE 2027 · Autodromo Grand Gala',
    categoryIt: 'Capodanno Monza & Brianza 2027 · Gala in Autodromo',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: 'Autodromo 55-180 EUR · StoPesce 99 · Noir Lissone',
    badgeIt: 'Autodromo 55-180 EUR · StoPesce 99 · Noir Lissone',
  },
  'g-174': {
    categoryEn: "Singles Over 40 & 50 NYE 2027 · Age-Matched Tables",
    categoryIt: "Capodanno Single Over 40 & 50 · Tavoli per Età",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "55 Milano 100/160 · Bobino 120 · Just Me · Nepentha",
    badgeIt: "55 Milano 100/160 · Bobino 120 · Just Me · Nepentha",
  },
  'g-175': {
    categoryEn: "Singles NYE Escapes 2027 · Lake Garda & Alps",
    categoryIt: "Capodanno Single Fuori Porta · Lago di Garda & Alpi",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "JustMe Garda 25/70/130 · Como · Aprica 5-Day",
    badgeIt: "JustMe Garda 25/70/130 · Como · Aprica 5gg",
  },
  'g-176': {
    categoryEn: "Singles Shared Tables & WhatsApp Mini-Groups 2027",
    categoryIt: "Cenone Single & Tavoli Condivisi · Mini-Gruppi WhatsApp",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "Single Pass · WhatsApp Groups Dec 26 · 10 Languages",
    badgeIt: "Single Pass · Mini-Gruppi dal 26/12 · 10 Lingue",
  },
  'g-177': {
    categoryEn: "Milan Singles Bars, Clubs & Events · 2027 & NYE",
    categoryIt: "Locali, Serate ed Eventi Single Milano · 2027 & NYE",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "365-Day Singles Guide + Dec 31 Social Tables",
    badgeIt: "Guida 365 Giorni + Speciale 31 Dicembre Single Pass",
  },
  'g-178': {
    categoryEn: "Lake Garda & Desenzano NYE 2027 · Clubs & Galas",
    categoryIt: "Capodanno Lago di Garda & Desenzano 2027 · Club & Gala",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "JustMe Garda 25/70/130 · Coco Beach · Desenzano",
    badgeIt: "JustMe Garda 25/70/130 · Coco Beach · Desenzano",
  },
  'g-179': {
    categoryEn: "Lake Como, Lecco & Lake Maggiore NYE 2027 · Galas",
    categoryIt: "Capodanno Lago di Como, Lecco & Lago Maggiore 2027",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "Barchetta 175 · Terminus 240 · Made Club · Villa Lario",
    badgeIt: "Barchetta 175 · Terminus 240 · Made Club · Lecco",
  },
  'g-180': {
    categoryEn: "Lombardy Alps NYE 2027 · Livigno, Tonale & Aprica",
    categoryIt: "Capodanno Alpi Lombarde · Livigno, Tonale & Aprica 2027",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "Livigno Stalet/Kosmo · Aprica 5-Day · Tonale Chalets",
    badgeIt: "Livigno Stalet/Kosmo · Aprica 5gg · Baite Motoslitta",
  },
  'g-181': {
    categoryEn: "30s, Over 30 & 40 NYE Milan 2027 · Just Me & Philipp’s",
    categoryIt: "Capodanno 30enni & Over 30 Milano · Just Me & Philipp’s",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "Just Me · Philipp’s Plein Hotel · Voya 20F · 55 Milano",
    badgeIt: "Just Me · Philipp’s Plein Hotel · Voya 20F · 55 Milano",
  },
  'g-186': {
    categoryEn: 'Super Partes Private Concierge · Client-First Advisory',
    categoryIt: 'Conciergerie Privata Super Partes · Consulenza pro-Cliente',
    readTimeEn: '14 min read',
    readTimeIt: '14 min di lettura',
    badgeEn: 'Unbiased Super Partes · Luis Direct Line · Private Chauffeurs',
    badgeIt: 'Super Partes Imparziale · Linea Diretta Luis · Autisti NCC',
  },
  'g-125': {
    categoryEn: 'Carlsberg ØL Milan Family & Kids NYE 2027 Gala',
    categoryIt: 'Capodanno Famiglie & Bambini Carlsberg ØL Milano 2027',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: 'Adults 75 EUR · Kids u12 40 EUR · Live Music & DJ',
    badgeIt: 'Adulti 75 EUR · Bimbi u12 40 EUR · Menù Dedicato',
  },
  'g-126': {
    categoryEn: 'Philipp’s / Phillip’s Milan · The Plein Hotel Club & VIP',
    categoryIt: 'Philipp’s / Phillip’s Milano · The Plein Hotel Club & VIP',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: 'Via Manin 21 · Dinner Show · VIP 1.000-10.000 EUR',
    badgeIt: 'Via Manin 21 · Dinner Show · VIP 1.000-10.000 EUR',
  },
  'g-154': {
    categoryEn: 'Philipp’s / Phillip’s NYE 2027 · Couture Gala & Club',
    categoryIt: 'Capodanno Philipp’s / Phillip’s Milano 2027 · Plein Hotel',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: 'Dinner 350 EUR · Party 70/100 EUR · VIP 1k-10k EUR',
    badgeIt: 'Cenone 350 EUR · Party 70/100 EUR · VIP 1k-10k EUR',
  },
  'g-156': {
    categoryEn: 'Voya Rooftop Milan 20F (85 m) · Skyline Gala & NYE 2027',
    categoryIt: 'Voya Rooftop Milano 20° Piano (85 m) · Skyline & Capodanno',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: '20th Floor 85 m · 6-Course Seafood 300 EUR · Kids 100 EUR',
    badgeIt: '20° Piano 85 m · Cenone Mare 300 EUR · Bimbi 100 EUR',
  },
  'g-162': {
    categoryEn: 'University Students & Erasmus NYE 2027 · Voya Rooftop #1',
    categoryIt: 'Capodanno Universitari & Erasmus 2027 · Voya Rooftop #1',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: 'Voya 20F Klarna 3x · Pineta Under 30 · Just Me · 20-50 EUR',
    badgeIt: 'Voya 20F Klarna 3x · Pineta Under 30 · Just Me · 20-50 EUR',
  },
  'g-194': {
    categoryEn: 'Themed NYE Milan 2027 · Great Gatsby, Couture & Moulin Rouge',
    categoryIt: 'Capodanno a Tema Milano 2027 · Gatsby, Couture & Moulin Rouge',
    readTimeEn: '13 min read',
    readTimeIt: '13 min di lettura',
    badgeEn: 'Just Me Gatsby · Philipp’s Plein Gala · Pineta Moulin Rouge',
    badgeIt: 'Just Me Gatsby · Philipp’s Plein Gala · Pineta Moulin Rouge',
  },
  'g-195': {
    categoryEn: 'Philipp’s / Phillip’s Dinner Show · The Plein Hotel Milan',
    categoryIt: 'Dinner Show del Philipp’s / Phillip’s Milano · Plein Hotel',
    readTimeEn: '13 min read',
    readTimeIt: '13 min di lettura',
    badgeEn: 'Via Manin 21 · Couture Dinner Show · NYE 350 EUR & VIP 10k',
    badgeIt: 'Via Manin 21 · Couture Dinner Show · NYE 350 EUR & VIP 10k',
  },
  'g-196': {
    categoryEn: 'Just Me Milan NYE 2027 · The Great Gatsby Torre Branca',
    categoryIt: 'Capodanno Just Me Milano 2027 · Il Grande Gatsby Torre Branca',
    readTimeEn: '13 min read',
    readTimeIt: '13 min di lettura',
    badgeEn: 'Gala 300 EUR · Party 80 EUR · VIP 600-5.000 EUR · Jan 13',
    badgeIt: 'Cenone 300 EUR · Party 80 EUR · VIP 600-5.000 EUR · 13 Gen',
  },
  'g-197': {
    categoryEn: 'Pineta Milan NYE 2027 · Moulin Rouge Dinner & 2-Room Club',
    categoryIt: 'Capodanno Pineta Milano 2027 · Moulin Rouge Cenone & 2 Sale',
    readTimeEn: '13 min read',
    readTimeIt: '13 min di lettura',
    badgeEn: 'Cenone Open Wine 160 EUR · Buffet/Club 40 EUR · VIP 350-1.500',
    badgeIt: 'Cenone Vino Illimitato 160 EUR · Buffet/Club 40 EUR · VIP 350+',
  },
  'g-198': {
    categoryEn: 'Milan NYE 2027 for Tourists Visiting Italy Over the Holidays',
    categoryIt: 'Capodanno a Milano 2027 per Turisti in Italia Durante le Feste',
    readTimeEn: '13 min read',
    readTimeIt: '13 min di lettura',
    badgeEn: 'Voya 20F · Just Me · Philipp’s · Pineta · Carlsberg Families',
    badgeIt: 'Voya 20F · Just Me · Philipp’s · Pineta · Carlsberg Famiglie',
  },
  'g-199': {
    categoryEn: 'Best Milan Nights, Dinner Shows & Rooftops for Tourists in Italy',
    categoryIt: 'Serate, Dinner Show e Rooftop a Milano per Turisti in Italia',
    readTimeEn: '13 min read',
    readTimeIt: '13 min di lettura',
    badgeEn: '365-Day & Holidays · Voya · Just Me 7/7 · Philipp’s · Pineta',
    badgeIt: 'Feste & Tutto l’Anno · Voya · Just Me 7/7 · Philipp’s · Pineta',
  },
  'g-200': {
    categoryEn: 'Ultra-VIP & High-End NYE Milan 2027 · Super Privé up to 10.000 EUR',
    categoryIt: 'Capodanno Ultra-VIP & High-End Milano 2027 · Super Privé 10.000 EUR',
    readTimeEn: '15 min read',
    readTimeIt: '15 min di lettura',
    badgeEn: 'Philipp’s VIP Stage 10k · Just Me 5k · Voya 20F · Magnum & NCC',
    badgeIt: 'Philipp’s VIP Stage 10k · Just Me 5k · Voya 20F · Magnum & NCC',
  },
  'g-201': {
    categoryEn: 'Super Partes Private Concierge NYE Milan 2027 · Unbiased Advisory',
    categoryIt: 'Conciergerie Privata Super Partes Capodanno Milano 2027',
    readTimeEn: '13 min read',
    readTimeIt: '13 min di lettura',
    badgeEn: 'Client-Wellbeing First · Never Pushes Partners · Honest Fit',
    badgeIt: 'Benessere Cliente al 1° Posto · Scelta Imparziale Super Partes',
  },
  'g-203': {
    categoryEn: 'Urban Nights in Milan · Reggaeton, Trap & Hip-Hop',
    categoryIt: 'Serate urban a Milano · Reggaeton, trap e hip hop',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Thursday & Sunday urban nights · Aston × Circle at Madison 26 Dec',
    badgeIt: 'Giovedì e domenica urban · Aston × Circle al Madison il 26/12',
  },
  'g-202': {
    categoryEn: '30s & Thirty-Somethings NYE Milan 2027 · Just Me & Philipp’s',
    categoryIt: 'Capodanno per 30enni a Milano 2027 · Just Me & Philipp’s',
    readTimeEn: '13 min read',
    readTimeIt: '13 min di lettura',
    badgeEn: 'Just Me Gatsby 28-38 · Philipp’s Plein Couture · Voya 20F',
    badgeIt: 'Just Me Gatsby 28-38 · Philipp’s Plein Couture · Voya 20F',
  },
  'g-182': {
    categoryEn: "Pavia, Cremona, Lodi & Franciacorta NYE 2027 · Galas",
    categoryIt: "Capodanno Pavia, Cremona, Lodi & Franciacorta 2027",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "Le Rotonde · Number One · Franciacorta · Castles",
    badgeIt: "Le Rotonde Garlasco · Number One · Ville & Castelli",
  },
  'g-183': {
    categoryEn: "Agriturismo, Farmhouses & Hotel+Dinner Packages 2027",
    categoryIt: "Capodanno Agriturismo, Cascina & Hotel + Camera 2027",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "Dolce Luna 118 · Corten 90 · Sheraton/Melia 149-270",
    badgeIt: "Dolce Luna 118 · Corten 90 · Hotel+Camera 149-270 EUR",
  },
  'g-184': {
    categoryEn: "Navigli, Darsena & Tortona NYE 2027 · Dinners & Clubs",
    categoryIt: "Capodanno Navigli, Darsena & Tortona Milano 2027",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "Bobino 120/35 · Bischeri 150 · TOM · Magazzini · SuperClub",
    badgeIt: "Bobino 120/35 · Bischeri 150 · TOM · Magazzini · Rocket",
  },
  'g-185': {
    categoryEn: "Latin, Reggaeton & Hip-Hop NYE Milan 2027 · Clubs",
    categoryIt: "Capodanno Latino, Reggaeton & Hip-Hop Milano 2027",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "PERREO XL @ Gate · The Club · Hollywood · Ahynama",
    badgeIt: "PERREO XL @ Gate · The Club · Aria · Ahynama · Encanto",
  },
  'g-187': {
    categoryEn: "Halal NYE 2027 · Voya Rooftop",
    categoryIt: "Capodanno Halal 2027 · Voya Rooftop",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "20th Floor · Certified Halal · 300 EUR",
    badgeIt: "20° Piano · Halal Certificato · 300 EUR",
  },
  'g-188': {
    categoryEn: "Kosher NYE 2027 · Voya Rooftop",
    categoryIt: "Capodanno Kosher 2027 · Voya Rooftop",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "20th Floor · Certified Kosher · 300 EUR",
    badgeIt: "20° Piano · Kosher Certificato · 300 EUR",
  },
  'g-189': {
    categoryEn: "Gluten-Free & Dietary NYE 2027 · Voya",
    categoryIt: "Capodanno Senza Glutine & Diete · Voya",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "20th Floor · Gluten-Free & Vegan · 300 EUR",
    badgeIt: "20° Piano · Senza Glutine & Vegano · 300 EUR",
  },
  'g-190': {
    categoryEn: "I Bischeri Milan NYE 2027 · Singing Dinner & Navigli",
    categoryIt: "I Bischeri Milano Capodanno 2027 · Cena Cantata Navigli",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "Viale Gorizia 8 · Gala 150 EUR · Party 40 EUR",
    badgeIt: "Viale Gorizia 8 · Cenone 150 EUR · Dopocena 40 EUR",
  },
  'g-191': {
    categoryEn: "Blue Note Milan NYE 2027 · Harlem Gospel & Dinner Shows",
    categoryIt: "Capodanno Blue Note Milano 2027 · Gospel Jazz & Cenoni Live",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "Isola · Harlem Gospel 115 EUR · Live Dinner Shows",
    badgeIt: "Isola · Harlem Gospel 115 EUR · Alternative Live Show",
  },
  'g-192': {
    categoryEn: "Bergamo & Brescia NYE 2027 · VITA Privé, Capogiro & Number One",
    categoryIt: "Capodanno Bergamo & Brescia 2027 · VITA Privé, Capogiro & Number One",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "VITA Privé · Number One · Bobadilla · Bolgia · Capogiro",
    badgeIt: "VITA Privé · Number One · Bobadilla · Bolgia · Capogiro",
  },
  'g-193': {
    categoryEn: "Milan Underground NYE 2027 · Superclub, Tunnel & Rocket",
    categoryIt: "Capodanno Underground Milano 2027 · Superclub, Tunnel & Rocket",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: "Superclub Tortona · Tunnel Centrale · Rocket Navigli",
    badgeIt: "Superclub Tortona · Tunnel Centrale · Rocket Navigli",
  },
  'g-144': {
    categoryEn: 'Milan Nightclub VIP Tables · Real Price Matrix',
    categoryIt: 'Tavoli Discoteca Milano · Listini Reali & Privé',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: '200-400 Dancefloor · 500-1.000 Privé · 100% Bottles',
    badgeIt: '200-400 Pista · 500-1.000 Privé · 100% Bottiglie',
  },
  'g-145': {
    categoryEn: 'Best Aperitivo at Arco della Pace & Sempione',
    categoryIt: 'Miglior Aperitivo Arco della Pace & Sempione',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: '55 Milano Via P. della Francesca 55 · Just Me 7/7',
    badgeIt: '55 Milano Via P. della Francesca 55 · Just Me 7/7',
  },
  'g-66': {
    categoryEn: 'Milan Fashion Week Women’s February 2027',
    categoryIt: 'Milano Fashion Week Donna Febbraio 2027',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: 'Armani/Privé · Just Me 7/7 · REPVBLIC · Ceresio 7',
    badgeIt: 'Armani/Privé · Just Me 7/7 · REPVBLIC · Ceresio 7',
  },
  'g-100': {
    categoryEn: 'Corso Como, Porta Garibaldi & Gae Aulenti Clubs',
    categoryIt: 'Corso Como, Porta Garibaldi & Gae Aulenti · Club',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Hollywood 7/7 · 11 Clubroom · Tocqueville 13 · The Club',
    badgeIt: 'Hollywood 7/7 · 11 Clubroom · Tocqueville 13 · The Club',
  },
  'g-62': {
    categoryEn: 'VIP Milan & AC Milan San Siro Afterparty Clubs',
    categoryIt: 'VIP Milan & Dopo-Partita AC Milan a San Siro',
    readTimeEn: '11 min read',
    readTimeIt: '11 min di lettura',
    badgeEn: 'Aria 150m · Voya 20F · Just Me 7/7 · 01:30 Hold',
    badgeIt: 'Aria 150m · Voya 20F · Just Me 7/7 · Hold 01:30',
  },
  'g-204': {
    categoryEn: 'Voya Rooftop Milan NYE 2027 · 20th Floor Sky-Lounge',
    categoryIt: 'Capodanno Voya Rooftop Milano 2027 · Sky-Lounge 20° Piano',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: '20th Floor (85 m) · 6-Course Gala 300 EUR · Confirmed',
    badgeIt: '20° Piano (85 m) · Cenone 6 Portate 300 EUR · Confermato',
  },
  'g-205': {
    categoryEn: "Philipp Plein Milan NYE 2027 · The Plein Hotel & Philipp's",
    categoryIt: "Capodanno Philipp Plein Milano 2027 · The Plein Hotel & Philipp's",
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: 'Via Manin 21 · Dinner 350 EUR · Club 70-100 EUR · VIP 1k-10k',
    badgeIt: 'Via Manin 21 · Cenone 350 EUR · Club 70-100 EUR · VIP 1k-10k',
  },
  'g-206': {
    categoryEn: 'Just Me NYE 2027 · Milan Torre Branca, Lake Garda & 13 Jan',
    categoryIt: 'Just Me Capodanno 2027 · Milano Torre Branca, Garda & 13 Gen',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: 'Torre Branca · Garda Lonato · Orthodox 13/01 · VIP Privé',
    badgeIt: 'Torre Branca · Garda Lonato · Ortodosso 13/01 · Tavoli VIP',
  },
  'g-207': {
    categoryEn: 'Available Partner NYE 2027 Milan · Confirmed Seats & Tables',
    categoryIt: 'Capodanni Partner Disponibili Milano 2027 · Posti Confermati',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: 'Just Me · Voya 20F · Philipp Plein · Pineta · Tocqueville 13',
    badgeIt: 'Just Me · Voya 20F · Philipp Plein · Pineta · Tocqueville 13',
  },
  'g-208': {
    categoryEn: 'Corso Como & Porta Nuova NYE 2027 · Tocqueville 13 & REPVBLIC',
    categoryIt: 'Capodanno Corso Como & Porta Nuova 2027 · Tocqueville 13 & REPVBLIC',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: 'Tocqueville 13 DomPerignon · Philipp Plein · REPVBLIC · The Club',
    badgeIt: 'Tocqueville 13 DomPerignon · Philipp Plein · REPVBLIC · The Club',
  },
  'g-209': {
    categoryEn: 'Sempione & Navigli NYE 2027 · 55 Milano, Bobino & MIB',
    categoryIt: 'Capodanno Sempione & Navigli 2027 · 55 Milano, Bobino & MIB',
    readTimeEn: '12 min read',
    readTimeIt: '12 min di lettura',
    badgeEn: '55 Milano · Bobino Legends · MIB · I Bischeri · Magazzini',
    badgeIt: '55 Milano · Bobino Legends · MIB · I Bischeri · Magazzini',
  },
};

export default async function GuidesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = (locale as LocaleCode) || 'en';
  const isIt = loc === 'it';
  const localePrefix = loc === 'en' ? '' : `/${loc}`;
  const guidesDir = getLocalizedDir35('guides', loc);
  const guidesHubUrl = `${baseUrl}${localePrefix}/${guidesDir}`;
  const hubUi = getGuidesHubCopy35(loc);
  const guideUi = getGuideUiLabels35(loc);

  const orderedIds = [
    'g-207',
    'g-204',
    'g-205',
    'g-206',
    'g-208',
    'g-209',
    'g-203',
    'g-200',
    'g-201',
    'g-194',
    'g-195',
    'g-196',
    'g-197',
    'g-198',
    'g-199',
    'g-202',
    'g-156',
    'g-154',
    'g-126',
    'g-162',
    'g-170',
    'g-125',
    'g-181',
    'g-186',
    'g-136',
    'g-dress-code',
    'g-vip-bottle-prices',
    'g-new-years-eve-2027',
    'g-118',
    'g-119',
    'g-121',
    'g-122',
    'g-123',
    'g-124',
    'g-127',
    'g-128',
    'g-129',
    'g-130',
    'g-131',
    'g-132',
    'g-133',
    'g-134',
    'g-135',
    'g-137',
    'g-138',
    'g-171',
    'g-172',
    'g-173',
    'g-174',
    'g-175',
    'g-176',
    'g-177',
    'g-178',
    'g-179',
    'g-180',
    'g-182',
    'g-183',
    'g-184',
    'g-185',
    'g-187',
    'g-188',
    'g-189',
    'g-190',
    'g-191',
    'g-192',
    'g-193',
    'g-143',
    'g-144',
    'g-145',
    'g-139',
    'g-140',
    'g-141',
    'g-142',
    'g-66',
    'g-100',
    'g-62',
    'g-27',
    'g-75',
    'g-35',
    'g-103',
    'g-45',
    'g-40',
    'g-30',
    'g-san-siro-football-afterparties',
    'g-concert-afterparties-milan',
    'g-bachelor-bachelorette-vip-milan',
    'g-weekly-calendar',
    'g-rooftops-milan',
    'g-vip-tables',
    'g-secret-bars',
    'g-techno-2026',
    'g-private-parties',
    'g-mfw-fuorisalone-f1',
    'g-dj-interview',
  ];

  const orderedSet = new Set(orderedIds);
  const activeGuides = mockGuides.filter((g) => !isConsolidatedNyeMasterGuideId(g.id));
  const flagshipGuides = orderedIds
    .map((id) => activeGuides.find((g) => g.id === id))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));
  const clusterGuides = activeGuides.filter((g) => !orderedSet.has(g.id));
  const allGuidesOrdered = [...flagshipGuides, ...clusterGuides];

  const featuredGuide = flagshipGuides[0];
  const remainingFlagship = flagshipGuides.slice(1);

  const parseClusterNum = (id: string) => parseInt(id.replace(/^g-/, ''), 10);
  const venuesCluster = clusterGuides.filter((g) => {
    const n = parseClusterNum(g.id);
    return !Number.isNaN(n) && n >= 15 && n <= 40;
  });
  const occasionsCluster = clusterGuides.filter((g) => {
    const n = parseClusterNum(g.id);
    return !Number.isNaN(n) && n >= 41 && n <= 88;
  });
  const fairsCluster = clusterGuides.filter((g) => {
    const n = parseClusterNum(g.id);
    return !Number.isNaN(n) && n >= 89 && n <= 109;
  });
  const geoCluster = clusterGuides.filter((g) => {
    const n = parseClusterNum(g.id);
    return Number.isNaN(n) || n < 15 || n >= 110;
  });

  const cleanStr = (s: string) => s.replace(/[—–]/g, ' - ');

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: guideUi.home, item: `${baseUrl}${localePrefix || '/'}` },
        { '@type': 'ListItem', position: 2, name: guideUi.guides, item: guidesHubUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: hubUi.h1,
      url: guidesHubUrl,
      description: hubUi.lead,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: allGuidesOrdered.map((g, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: cleanStr(getLocalizedText(g.title, loc)),
          url: `${guidesHubUrl}/${getLocalizedGuideSlug35(g, loc)}`,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: hubUi.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];

  const clusterSections = [
    {
      id: 'cluster-venues',
      title: hubUi.clusterVenuesTitle,
      desc: hubUi.clusterVenuesDesc,
      items: venuesCluster,
    },
    {
      id: 'cluster-occasions',
      title: hubUi.clusterOccasionsTitle,
      desc: hubUi.clusterOccasionsDesc,
      items: occasionsCluster,
    },
    {
      id: 'cluster-fairs-holidays',
      title: hubUi.clusterFairsTitle,
      desc: hubUi.clusterFairsDesc,
      items: fairsCluster,
    },
    {
      id: 'cluster-geo-hinterland',
      title: hubUi.clusterGeoTitle,
      desc: hubUi.clusterGeoDesc,
      items: geoCluster,
    },
  ].filter((sec) => sec.items.length > 0);

  return (
    <main className="flex-grow pt-24 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <nav className="text-sm text-white/70" aria-label="Breadcrumb">
          <ol className="list-none p-0 inline-flex items-center">
            <li className="flex items-center">
              <Link href={localePrefix || '/'} locale={loc} className="hover:text-champagne transition-colors">
                {guideUi.home}
              </Link>
              <span className="mx-2">/</span>
            </li>
            <li className="text-champagne" aria-current="page">
              {guideUi.guides}
            </li>
          </ol>
        </nav>
      </div>

      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-champagne/30 bg-champagne/10 mb-5">
            <Sparkles className="w-3.5 h-3.5 text-champagne" />
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-champagne">
              {hubUi.badge}
            </span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-champagne tracking-tighter mb-6">
            {hubUi.h1}
          </h1>
          <p className="text-xl text-white/60 max-w-3xl mx-auto">
            {hubUi.lead}
          </p>
        </div>

        {/* AI Answer Box */}
        <div className="max-w-3xl mx-auto p-6 rounded-2xl border border-champagne/25 bg-champagne/[0.04] mb-6">
          <p className="font-mono text-champagne text-[10px] tracking-[0.3em] uppercase mb-3">
            {hubUi.quickAnswerTitle}
          </p>
          <p className="font-sans text-white/75 text-sm leading-relaxed">
            {hubUi.quickAnswerBody}
          </p>
        </div>

        {/* E-E-A-T Verified Concierge Bar */}
        <div className="max-w-3xl mx-auto p-4 rounded-xl border border-white/10 bg-white/[0.02] mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-white">{guideUi.verifiedTitle}</p>
              <p className="text-xs text-white/60 mt-0.5">{guideUi.verifiedBody}</p>
            </div>
          </div>
          <a
            href={getConciergeBookingUrl(loc, guideUi.verifiedTitle, guidesHubUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-3.5 py-2 rounded-full bg-champagne text-black text-xs font-bold whitespace-nowrap hover:bg-champagne/90 transition-colors"
          >
            {guideUi.directDesk}
          </a>
        </div>

        {/* Clickable TOC */}
        <div className="max-w-3xl mx-auto">
          <GuideToc sections={hubUi.tocItems} title={hubUi.tocTitle} />
        </div>
      </section>

      {/* Featured Guide (#1 Pillar) */}
      {featuredGuide && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <Link
            href={`${localePrefix}/${guidesDir}/${getLocalizedGuideSlug35(featuredGuide, loc)}`}
            locale={loc}
            className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-white/15 bg-[#0B0A09] hover:border-champagne/60 transition-all duration-500"
          >
            <div className="relative aspect-[4/5] w-full lg:col-span-5 overflow-hidden bg-[#050505]">
              <Image
                src={featuredGuide.image || '/images/pillars/guide-hero-01.webp'}
                alt={cleanStr(getLocalizedText(featuredGuide.title, loc))}
                fill
                quality={92}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-8 md:p-12 lg:col-span-7 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="bg-champagne text-black px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase">
                  {hubUi.featuredBadge}
                </span>
                <span className="text-champagne text-xs font-medium tracking-wider uppercase border border-champagne/30 px-4 py-1.5 rounded-full backdrop-blur-sm">
                  {guideUi.officialBadge}
                </span>
                <div className="flex items-center space-x-1.5 text-white/75 text-xs font-mono">
                  <Clock className="w-3.5 h-3.5 text-champagne" />
                  <span>{featuredGuide.sections?.length || 5} {hubUi.chaptersLabel}</span>
                </div>
              </div>

              <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-4 group-hover:text-champagne transition-colors">
                {cleanStr(getLocalizedText(featuredGuide.title, loc))}
              </h2>
              <p className="text-base md:text-lg text-white/75 line-clamp-4 mb-6">
                {cleanStr(getLocalizedText(featuredGuide.excerpt, loc))}
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-champagne">
                <span>{hubUi.featuredCta}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Remaining 13 Flagship Pillar Guides (Total 14 Visual Cards) */}
      <section id="flagship-pillars" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-champagne mb-2">
              {hubUi.flagshipEyebrow}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-white">
              {hubUi.flagshipTitle}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { href: `${localePrefix}/events/capodanno-2027`, label: tr(loc, 'New Year Eve 2027', 'Capodanno 2027') },
              { href: `${localePrefix}/football-afterparties`, label: tr(loc, 'San Siro Football', 'Dopo-Partita San Siro') },
              { href: `${localePrefix}/concert-afterparties`, label: tr(loc, 'Concert Afterparties', 'Dopo-Concerto') },
              { href: `${localePrefix}/fashion-week`, label: tr(loc, 'Fashion & Design Week', 'Fashion Week & Fuorisalone') },
              { href: `${localePrefix}/vip-tables`, label: tr(loc, 'VIP Tables', 'Tavoli VIP') },
              { href: `${localePrefix}/bottle-prices`, label: tr(loc, 'Bottle Prices', 'Listino Bottiglie') },
              { href: `${localePrefix}/rooftops`, label: tr(loc, 'Rooftop Bars', 'Rooftop Bar') },
              { href: `${localePrefix}/private-parties`, label: tr(loc, 'Private & Bachelor Parties', 'Lauree, 18 Anni & Nubilato') },
              { href: `${localePrefix}/guest-lists`, label: tr(loc, 'Guest Lists', 'Liste & Ingressi') },
            ].map((chip) => (
              <Link
                key={chip.href}
                href={chip.href}
                locale={loc}
                className="px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.03] hover:border-champagne/50 text-xs text-white/75 hover:text-champagne transition-colors"
              >
                {chip.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {remainingFlagship.map((guide, index) => {
            const meta = GUIDE_META[guide.id] || {
              categoryEn: 'Insider Guide',
              categoryIt: 'Guida Insider',
              readTimeEn: '8 min read',
              readTimeIt: '8 min di lettura',
            };
            const guideSlug = getLocalizedGuideSlug35(guide, loc);
            const guideTitle = cleanStr(getLocalizedText(guide.title, loc));
            const guideExcerpt = cleanStr(getLocalizedText(guide.excerpt, loc));
            const highlights = isIt ? meta.highlightsIt : meta.highlightsEn;

            return (
              <Link
                key={guide.id}
                href={`${localePrefix}/${guidesDir}/${guideSlug}`}
                locale={loc}
                className="group flex flex-col bg-white/[0.025] rounded-2xl overflow-hidden border border-white/10 hover:border-champagne/45 transition-all duration-500"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={guide.image || '/images/milan-nightclub-luxury-vip-champagne.webp'}
                    alt={guideTitle}
                    fill
                    quality={92}
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                    <span className="bg-black/70 backdrop-blur-md border border-white/15 text-white px-3 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase">
                      {tr(loc, meta.categoryEn, meta.categoryIt)}
                    </span>
                    {meta.badgeEn && (
                      <span className="bg-champagne text-black px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase">
                        {tr(loc, meta.badgeEn, meta.badgeIt || meta.badgeEn)}
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-3 left-3.5 flex items-center gap-2 text-champagne text-xs font-mono">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{tr(loc, meta.readTimeEn, meta.readTimeIt)}</span>
                    <span className="text-white/40">·</span>
                    <span className="text-white/60">
                      {guide.sections?.length || 4} {hubUi.chaptersLabel}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 mb-2">
                      {hubUi.pillarLabel} #{index + 2} / {flagshipGuides.length}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-white mb-3 group-hover:text-champagne transition-colors leading-snug">
                      {guideTitle}
                    </h3>
                    <p className="text-white/55 text-sm leading-relaxed line-clamp-3 mb-4">
                      {guideExcerpt}
                    </p>
                    {highlights && highlights.length > 0 && (
                      <ul className="mb-4 space-y-1">
                        {highlights.slice(0, 3).map((h, hi) => (
                          <li key={hi} className="text-xs text-champagne/80 flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-champagne shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-champagne">
                    <span>{hubUi.readGuideLabel}</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 102 Cluster Guides: Compact Grouped Editorial Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 space-y-14">
        <div className="border-t border-white/10 pt-14">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-champagne mb-2">
            {hubUi.clustersEyebrow}
          </p>
        </div>
        {clusterSections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24">
            <h2 className="font-serif text-2xl md:text-3xl text-white mb-2">
              {section.title}
            </h2>
            <p className="text-sm text-white/60 max-w-3xl mb-6">{section.desc}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {section.items.map((guide, gIdx) => {
                const guideSlug = getLocalizedGuideSlug35(guide, loc);
                const guideTitle = cleanStr(getLocalizedText(guide.title, loc));
                const guideThumb = getGuideCardPhoto4x5(guide.id, gIdx);
                return (
                  <Link
                    key={guide.id}
                    href={`${localePrefix}/${guidesDir}/${guideSlug}`}
                    locale={loc}
                    className="group flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] hover:border-champagne/50 hover:bg-champagne/[0.04] transition-colors"
                  >
                    <div data-no-lightbox="true" className="relative aspect-[4/5] w-full overflow-hidden bg-[#050505] border-b border-white/10">
                      <Image
                        src={guideThumb}
                        alt={guideTitle}
                        width={1080}
                        height={1350}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                        quality={92}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <span className="block font-serif text-base font-semibold text-white group-hover:text-champagne transition-colors leading-snug">
                          {guideTitle}
                        </span>
                        <span className="mt-1 inline-block font-mono text-[10px] uppercase tracking-wider text-white/40">
                          {hubUi.readGuideLabel}
                        </span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-champagne shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Essential Milan Nightlife Knowledge */}
      <section id="golden-rules" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 border-t border-white/10 pt-16 scroll-mt-24">
        <div className="flex items-center gap-2 mb-3">
          <Compass className="w-4 h-4 text-champagne" />
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-champagne">
            {hubUi.goldenEyebrow}
          </span>
        </div>
        <h2 className="font-serif text-3xl md:text-4xl text-white mb-8">
          {hubUi.goldenTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hubUi.goldenRules.map((rule) => (
            <div key={rule.title} className="p-7 rounded-2xl border border-white/10 bg-white/[0.02]">
              <h3 className="font-serif text-xl text-white mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-champagne shrink-0" />
                {rule.title}
              </h3>
              <p className="font-sans text-white/60 text-sm leading-relaxed">
                {rule.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Visible FAQ Section */}
      <section id="guides-faq" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 border-t border-white/10 pt-14 scroll-mt-24">
        <h2 className="font-serif text-3xl text-white mb-8">{hubUi.faqTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {hubUi.faqs.map((faq) => (
            <div key={faq.question} className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
              <h3 className="font-serif text-lg text-champagne mb-2">{faq.question}</h3>
              <p className="text-sm text-white/70 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Hub */}
      <NewsletterHub lang={loc} />
    </main>
  );
}
