import type { Guide, Venue } from './types';
import type { TasteExplorerData } from './tasteExplorerData';
import { GUIDE_HERO_IMAGES_114, GUIDE_INLINE_IMAGES_114 } from './guideImagesMap114';
import { getLocalizedText } from './seo';
import type { LocaleCode } from './i18n/locales';
import { getPillarDisplayHeadline } from './guidesGscPillar20261120';
import { getGsc20261122DisplayHeadline } from './guidesGscBatch20261122';
import { getGsc20261123DisplayHeadline } from './guidesGscBatch20261123';
import { getGsc20261124DisplayHeadline } from './guidesGscBatch20261124';
import { getGsc20261125DisplayHeadline } from './guidesGscBatch20261125';
import { getGscCapodanno20261125DisplayHeadline } from './guidesGscCapodannoBatch20261125';
import { getTop1Seo20261125DisplayHeadline } from './guidesTop1SeoBatch20261125';
import { getGsc20261126DisplayHeadline } from './guidesGscBatch20261126';
import { getGsc20261127DisplayHeadline } from './guidesGscBatch20261127';
import { getGsc20261128DisplayHeadline } from './guidesGscBatch20261128';
import { getGsc20261129DisplayHeadline } from './guidesGscBatch20261129';
import { getGsc20261130DisplayHeadline } from './guidesGscBatch20261130';
import { getGsc20261201DisplayHeadline } from './guidesGscBatch20261201';
import { getGsc20261202S1DisplayHeadline } from './guidesGscBatch20261202S1';
import { getGsc20261206S3DisplayHeadline } from './guidesGscBatch20261206S3';
import { getGsc20261207S1DisplayHeadline } from './guidesGscBatch20261207S1';
import { getPartnerBoost20261207DisplayHeadline } from './guidesPartnerBoost20261207';
import { getVertical5Clusters20261207DisplayHeadline } from './guidesVertical5Clusters20261207';
import { getGsc20261208S1DisplayHeadline } from './guidesGscBatch20261208S1';
import { getGsc20261208S3DisplayHeadline } from './guidesGscBatch20261208S3';
import { getGsc20261209S1DisplayHeadline } from './guidesGscBatch20261209S1';
import { getGsc20261211PersonasDisplayHeadline } from './guidesGscBatch20261211Personas';
import { getGsc20261211Wave1SingleDisplayHeadline } from './guidesGscBatch20261211Wave1Single';
import { getGsc20261211Wave2DestDisplayHeadline } from './guidesGscBatch20261211Wave2Dest';
import { getGsc20261211Wave3ProvDisplayHeadline } from './guidesGscBatch20261211Wave3Prov';
import { getVoyaDietaryDisplayHeadline } from './guidesVoyaCapodannoDietary20261213';
import { getPrivateConciergeLuisDisplayHeadline } from './guidePrivateConciergeLuis20261213';
import { getGsc20261216DisplayHeadline } from './guidesGscBatch20261216';
import { getCommercialBoost20261217DisplayHeadline } from './guidesCommercialBoost20261217';
import { getUrbanGuideDisplayHeadline } from './guidesUrbanMilano20261217';
import { getPartnerAvailable20261219DisplayHeadline } from './guidesPartnerAvailable20261219';
import { GUIDE_100_SEEDS } from './guides100Catalog';
import { getLocalizedGuideSeedNames } from './i18n/guideSeeds35Names';

export interface EditorialPlate {
  src: string;
  caption: string;
  district: string;
}

export interface GuideEditorialBundle {
  heroSlides: EditorialPlate[];
  stripPlates: EditorialPlate[];
  chapterPlates: EditorialPlate[];
  faqPlate: EditorialPlate | null;
}

export interface ResolvedGuidePageMedia {
  partnerCards: Array<{ venue: Venue; coverSrc: string }>;
  relatedGuideCards: Array<{ guide: Guide; coverSrc: string }>;
  explorerData: TasteExplorerData | null;
}

export const EXPLORER_VENUE_PHOTOS: Record<string, { src: string; caption: string }> = {
  // 9 Thermal, Lake Como & Milan New Year Alternatives (g-117)
  sirmione: {
    src: '/images/venues/editorial/terme-di-sirmione-card.webp',
    caption: 'Aquaria Thermal Garden · Sirmione',
  },
  'qc-milano': {
    src: '/images/guides-editorial/terme-villa-gala.webp',
    caption: 'Porta Romana · Milano Wellness',
  },
  'qc-san-pellegrino': {
    src: '/images/guides-editorial/terme-villa-gala.webp',
    caption: 'Val Brembana · San Pellegrino',
  },
  'qc-bormio': {
    src: '/images/venues/editorial/qc-terme-bormio-bagni-vecchi-card.webp',
    caption: 'Bagni Nuovi & Vecchi · Bormio',
  },
  'terminus-como': {
    src: '/images/guides-editorial/terminus-como-lake.webp',
    caption: 'Albergo Terminus · Lago di Como',
  },
  'barchetta-como': {
    src: '/images/guides-editorial/barchetta-como-dining.webp',
    caption: 'Hotel Barchetta Excelsior · Como',
  },
  'voya-milano': {
    src: '/images/guides-editorial/voya-rooftop-20f.webp',
    caption: 'Voya Rooftop 20° Piano · CityLife',
  },
  'justme-milano': {
    src: '/images/guides-editorial/just-me-pavilion.webp',
    caption: 'JustMe Milano · Parco Sempione',
  },
  'pineta-milano': {
    src: '/images/guides-editorial/pineta-vip.webp',
    caption: 'Pineta Milano · Via Messina 38',
  },

  // 18 Partner Nightclubs (g-118)
  'just-me': {
    src: '/images/guides-editorial/just-me-pavilion.webp',
    caption: 'Just Me Milano · Torre Branca',
  },
  pineta: {
    src: '/images/guides-editorial/pineta-vip.webp',
    caption: 'Pineta Milano · Porta Garibaldi',
  },
  voya: {
    src: '/images/guides-editorial/voya-rooftop-20f.webp',
    caption: 'Voya Rooftop · 20° Piano Portello',
  },
  philipps: {
    src: '/images/guides-editorial/philipps-plein-dinnershow.webp',
    caption: "Philipp's Milano · The Plein Hotel",
  },
  garda: {
    src: '/images/guides-editorial/palace-como-fireworks.webp',
    caption: 'JustMe Garda Lake · Sirmione / Lonato',
  },
  repvblic: {
    src: '/images/guides-editorial/repvblic-club.webp',
    caption: 'REPVBLIC Milano · Piazza Repubblica 12',
  },
  bischeri: {
    src: '/images/guides-editorial/bischeri-gala.webp',
    caption: 'Bischeri Milano · Gala Dinner Show',
  },
  gate: {
    src: '/images/guides-editorial/gate-neon.webp',
    caption: 'Gate Milano · Isola / Scalo Farini',
  },
  pelledoca: {
    src: '/images/guides-editorial/tom-milano-dinner.webp',
    caption: 'Pelledoca Milano · Forlanini',
  },
  magazzini: {
    src: '/images/guides-editorial/aria-dancefloor.webp',
    caption: 'Magazzini Generali · Via Pietrasanta 16',
  },
  bobino: {
    src: '/images/guides-editorial/apollo-navigli.webp',
    caption: 'Bobino Milano · Navigli / Porta Genova',
  },
  'the-club': {
    src: '/images/guides-editorial/the-club-brera.webp',
    caption: 'The Club Milano · Brera / Moscova',
  },
  aria: {
    src: '/images/guides-editorial/aria-garden.webp',
    caption: 'Aria Club Milano · San Siro Garden',
  },
  '55-milano': {
    src: '/images/guides-editorial/fiftyfive-loft.webp',
    caption: '55 Milano · Sempione 1.000 mq Loft',
  },
  'carlsberg-ol': {
    src: '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
    caption: 'Carlsberg Øl Milano · Capodanno per Famiglie (75 €)',
  },
  'tocqueville-13': {
    src: '/images/guides-editorial/just-me-dancefloor.webp',
    caption: 'Tocqueville 13 · Corso Como',
  },
  hollywood: {
    src: '/images/guides-editorial/hollywood-corso-como.webp',
    caption: 'Hollywood Milano · Corso Como 15',
  },
  '11clubroom': {
    src: '/images/guides-editorial/armani-prive-lounge.webp',
    caption: '11 Clubroom · Via Tocqueville 11',
  },
  tom: {
    src: '/images/guides-editorial/bischeri-dinner.webp',
    caption: 'TOM. The Ordinary Market · Darsena',
  },
  gattopardo: {
    src: '/images/guides-editorial/gattopardo-nave.webp',
    caption: 'Il Gattopardo · Chiesa Sconsacrata',
  },
};

const SEED_BY_ID = new Map(GUIDE_100_SEEDS.map((s) => [s.id, s]));

const BASE_14_DISPLAY_HEADLINES: Record<string, { it: string; en: string; es?: string; fr?: string; de?: string; pt?: string }> = {
  'g-dress-code': {
    it: 'Dress Code Milano',
    en: 'Milan Club Dress Code',
    es: 'Dress Code Milán',
    fr: 'Dress Code Milan',
    de: 'Dresscode Mailand',
    pt: 'Dress Code Milão',
  },
  'g-secret-bars': {
    it: '12 Speakeasy Segreti',
    en: '12 Secret Speakeasies',
    es: '12 Speakeasies Ocultos',
    fr: '12 Speakeasies Secrets',
    de: '12 Geheime Speakeasies',
    pt: '12 Speakeasies Secretos',
  },
  'g-vip-tables': {
    it: 'Prenotare Tavoli VIP',
    en: 'Booking VIP Tables',
    es: 'Reservar Mesas VIP',
    fr: 'Réserver Tables VIP',
    de: 'VIP-Tische Buchen',
    pt: 'Reservar Mesas VIP',
  },
  'g-dj-interview': {
    it: 'Il Suono di Milano',
    en: 'The Sound of Milan',
    es: 'Sonido de Milán',
    fr: 'Le Son de Milan',
    de: 'Sound von Mailand',
    pt: 'O Som de Milão',
  },
  'g-techno-2026': {
    it: 'Techno & Afro House',
    en: 'Techno & Afro-House',
    es: 'Techno y Afro-House',
    fr: 'Techno & Afro-House',
    de: 'Techno & Afro-House',
    pt: 'Techno e Afro-House',
  },
  'g-vip-bottle-prices': {
    it: 'Prezzi Bottiglie VIP',
    en: 'VIP Bottle Prices',
    es: 'Precios Botellas VIP',
    fr: 'Tarifs Bouteilles VIP',
    de: 'VIP-Flaschenpreise',
    pt: 'Preços Garrafas VIP',
  },
  'g-weekly-calendar': {
    it: 'Calendario Serate',
    en: 'Weekly Nightlife Guide',
    es: 'Calendario Semanal',
    fr: 'Calendrier Hebdo',
    de: 'Wochenkalender',
    pt: 'Agenda Semanal',
  },
  'g-rooftops-milan': {
    it: 'Rooftop Milano 2027',
    en: 'Milan Rooftop Bars',
    es: 'Rooftops en Milán',
    fr: 'Rooftops à Milan',
    de: 'Rooftop-Bars Mailand',
    pt: 'Rooftops em Milão',
  },
  'g-private-parties': {
    it: 'Feste Private & Lauree',
    en: 'Private Parties Milan',
    es: 'Fiestas Privadas Milán',
    fr: 'Soirées Privées Milan',
    de: 'Private Partys',
    pt: 'Festas Privadas',
  },
  'g-mfw-fuorisalone-f1': {
    it: 'Fashion Week & F1',
    en: 'Fashion Week & F1',
    es: 'Fashion Week y F1',
    fr: 'Fashion Week & F1',
    de: 'Fashion Week & F1',
    pt: 'Fashion Week e F1',
  },
  'g-san-siro-football-afterparties': {
    it: 'Dopo-Partita San Siro',
    en: 'San Siro Afterparties',
    es: 'Post-Partido San Siro',
    fr: 'Afterparty San Siro',
    de: 'San Siro Afterparty',
    pt: 'Pós-Jogo San Siro',
  },
  'g-new-years-eve-2027': {
    it: 'Capodanno Milano 2027',
    en: "New Year's Eve 2027",
    es: 'Nochevieja Milán 2027',
    fr: 'Réveillon Milan 2027',
    de: 'Silvester Mailand 2027',
    pt: 'Réveillon Milão 2027',
  },
  'g-concert-afterparties-milan': {
    it: 'Afterparty Concerti',
    en: 'Concert Afterparties',
    es: 'Afterparty Conciertos',
    fr: 'Afterparty Concerts',
    de: 'Konzert Afterparties',
    pt: 'Afterparty Concertos',
  },
  'g-bachelor-bachelorette-vip-milan': {
    it: 'Celibato & Nubilato',
    en: 'Bachelor & Bachelorette',
    es: 'Despedidas VIP Milán',
    fr: 'EVJF & EVG Milan',
    de: 'JGA VIP Mailand',
    pt: 'Despedidas VIP',
  },
};

function clampConciseHeadline(raw: string): string {
  const cleaned = raw.replace(/\u2014/g, '-').replace(/!/g, '').replace(/\s+/g, ' ').trim();
  if (cleaned.length <= 28) return cleaned;

  // Strip balanced parenthetical suffix first if present
  const noParens = cleaned.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  const base = noParens.length >= 6 && noParens.length <= 28 ? noParens : noParens;
  if (base.length <= 28) return base;

  // Prefer natural break before comma / ampersand / separator outside parentheses
  for (const sep of [' · ', ' | ', ': ', ', ', ' & ']) {
    const idx = base.indexOf(sep);
    if (idx > 6 && idx <= 28) {
      return base.slice(0, idx).trim();
    }
  }

  // Fallback: word boundary <= 26 chars without trailing preposition
  const words = base.split(' ');
  const kept: string[] = [];
  for (const w of words) {
    const candidate = [...kept, w].join(' ');
    if (candidate.length > 26 && kept.length >= 2) break;
    kept.push(w);
  }
  return kept
    .join(' ')
    .replace(/\b(e|ed|y|and|und|et|a|di|da|in|per|con|su|of|for|at|on|in|de|del|della)$/i, '')
    .trim();
}

export function getEditorialDisplayHeadline(
  guideId: string,
  locale: LocaleCode,
  localizedFullTitle: string,
): string {
  const partnerAvailable20261219 = getPartnerAvailable20261219DisplayHeadline(guideId, locale);
  if (partnerAvailable20261219) {
    return clampConciseHeadline(partnerAvailable20261219);
  }
  const urban20261217 = getUrbanGuideDisplayHeadline(guideId, locale);
  if (urban20261217) {
    return clampConciseHeadline(urban20261217);
  }
  const commercial20261217 = getCommercialBoost20261217DisplayHeadline(guideId, locale);
  if (commercial20261217) {
    return clampConciseHeadline(commercial20261217);
  }
  const gsc20261216 = getGsc20261216DisplayHeadline(guideId, locale);
  if (gsc20261216) {
    return clampConciseHeadline(gsc20261216);
  }
  const privateConciergeLuis = getPrivateConciergeLuisDisplayHeadline(guideId, locale);
  if (privateConciergeLuis) {
    return clampConciseHeadline(privateConciergeLuis);
  }
  const gsc20261211opus = getGsc20261211Wave1SingleDisplayHeadline(guideId, locale) || getGsc20261211Wave2DestDisplayHeadline(guideId, locale) || getGsc20261211Wave3ProvDisplayHeadline(guideId, locale) || getVoyaDietaryDisplayHeadline(guideId, locale);
  if (gsc20261211opus) {
    return clampConciseHeadline(gsc20261211opus);
  }
  const gsc20261211personas = getGsc20261211PersonasDisplayHeadline(guideId, locale);
  if (gsc20261211personas) {
    return clampConciseHeadline(gsc20261211personas);
  }

  const gsc20261209s1 = getGsc20261209S1DisplayHeadline(guideId, locale);
  if (gsc20261209s1) {
    return clampConciseHeadline(gsc20261209s1);
  }

  const gsc20261208s3 = getGsc20261208S3DisplayHeadline(guideId, locale);
  if (gsc20261208s3) {
    return clampConciseHeadline(gsc20261208s3);
  }

  const gsc20261208s1 = getGsc20261208S1DisplayHeadline(guideId, locale);
  if (gsc20261208s1) {
    return clampConciseHeadline(gsc20261208s1);
  }

  const vertical5Clusters20261207 = getVertical5Clusters20261207DisplayHeadline(guideId, locale);
  if (vertical5Clusters20261207) {
    return clampConciseHeadline(vertical5Clusters20261207);
  }

  const partnerBoost20261207 = getPartnerBoost20261207DisplayHeadline(guideId, locale);
  if (partnerBoost20261207) {
    return clampConciseHeadline(partnerBoost20261207);
  }

  const gsc20261207s1 = getGsc20261207S1DisplayHeadline(guideId, locale);
  if (gsc20261207s1) {
    return clampConciseHeadline(gsc20261207s1);
  }

  const gsc20261206s3 = getGsc20261206S3DisplayHeadline(guideId, locale);
  if (gsc20261206s3) {
    return clampConciseHeadline(gsc20261206s3);
  }

  const gsc20261202s1 = getGsc20261202S1DisplayHeadline(guideId, locale);
  if (gsc20261202s1) {
    return clampConciseHeadline(gsc20261202s1);
  }

  const gsc20261201 = getGsc20261201DisplayHeadline(guideId, locale);
  if (gsc20261201) {
    return clampConciseHeadline(gsc20261201);
  }

  const gsc20261130 = getGsc20261130DisplayHeadline(guideId, locale);
  if (gsc20261130) {
    return clampConciseHeadline(gsc20261130);
  }

  const gsc20261129 = getGsc20261129DisplayHeadline(guideId, locale);
  if (gsc20261129) {
    return clampConciseHeadline(gsc20261129);
  }

  const gsc20261128 = getGsc20261128DisplayHeadline(guideId, locale);
  if (gsc20261128) {
    return clampConciseHeadline(gsc20261128);
  }

  const gsc20261127 = getGsc20261127DisplayHeadline(guideId, locale);
  if (gsc20261127) {
    return clampConciseHeadline(gsc20261127);
  }

  const gsc20261126 = getGsc20261126DisplayHeadline(guideId, locale);
  if (gsc20261126) {
    return clampConciseHeadline(gsc20261126);
  }

  const top1Seo20261125 = getTop1Seo20261125DisplayHeadline(guideId, locale);
  if (top1Seo20261125) {
    return clampConciseHeadline(top1Seo20261125);
  }

  const gscCap20261125 = getGscCapodanno20261125DisplayHeadline(guideId, locale);
  if (gscCap20261125) {
    return clampConciseHeadline(gscCap20261125);
  }

  const gsc20261125 = getGsc20261125DisplayHeadline(guideId, locale);
  if (gsc20261125) {
    return clampConciseHeadline(gsc20261125);
  }

  const gsc20261124 = getGsc20261124DisplayHeadline(guideId, locale);
  if (gsc20261124) {
    return clampConciseHeadline(gsc20261124);
  }

  const gsc20261123 = getGsc20261123DisplayHeadline(guideId, locale);
  if (gsc20261123) {
    return clampConciseHeadline(gsc20261123);
  }

  const gsc20261122 = getGsc20261122DisplayHeadline(guideId, locale);
  if (gsc20261122) {
    return clampConciseHeadline(gsc20261122);
  }

  if (guideId === 'g-117' || guideId === 'g-118') {
    return getPillarDisplayHeadline(guideId, locale);
  }

  const baseEntry = BASE_14_DISPLAY_HEADLINES[guideId];
  if (baseEntry) {
    if (locale === 'it') return baseEntry.it;
    if (locale === 'es' && baseEntry.es) return baseEntry.es;
    if (locale === 'fr' && baseEntry.fr) return baseEntry.fr;
    if (locale === 'de' && baseEntry.de) return baseEntry.de;
    if (locale === 'pt' && baseEntry.pt) return baseEntry.pt;
    return baseEntry.en;
  }

  const seed = SEED_BY_ID.get(guideId);
  if (seed) {
    const names = getLocalizedGuideSeedNames(
      {
        id: seed.id,
        category: seed.cluster,
        name: seed.name,
        shortName: seed.shortName,
        zone: seed.zone,
      },
      locale,
    );
    if (names.shortName) {
      return clampConciseHeadline(names.shortName);
    }
  }

  return clampConciseHeadline(localizedFullTitle);
}

const IMAGE_DHASH_64: Record<string, string> = {
  "/images/guides-editorial/urban-milano-madison-consolle-dj.webp": "4f0d2f27262c2939",
  "/images/guides-editorial/urban-milano-madison-tavolo-brindisi.webp": "0f0f0f973c3c381c",
  "/images/guides-editorial/urban-milano-madison-prive-fontana.webp": "83d9f0894951cec1",
  "/images/guides-editorial/urban-milano-madison-ballerine-ledwall.webp": "43531f2725252736",
  "/images/guides-editorial/urban-milano-madison-photo-booth.webp": "8eb60d0f9f9cbc7c",
  "/images/seo-events/master/super-g-cortina-03.webp": "00dc0da52cc47508",
  "/images/seo-events/master/super-g-campiglio-01.webp": "63b9381a3f5bfbdc",
  "/images/seo-events/master/super-g-cervinia-01.webp": "8c266772523ccc1c",
  "/images/seo-events/master/zangola-campiglio-05.webp": "00013f1f3e060d87",
  "/images/venues/editorial/super-g-cortina-card.webp": "0f2b286c0f0e0d85",
  "/images/venues/editorial/super-g-campiglio-card.webp": "030f1f0c30f07087",
  "/images/venues/editorial/super-g-cervinia-card.webp": "0ccc2f1d12f5871f",
  "/images/venues/editorial/zangola-madonna-di-campiglio-card.webp": "ff0f232f0d199bd9",
  "/images/seo-events/master/chalet-dei-rododendri-bormio-01.webp": "e0a1f1614e20101f",
  "/images/venues/editorial/kosmo-livigno-card.webp": "6220024662783848",
  "/images/11-clubroom-milan.webp": "87c747564e4b6334",
  "/images/55-milano.webp": "0383819824230638",
  "/images/apollo-club-milano.webp": "67d91d399b3be1c1",
  "/images/armani-prive-milano.webp": "c96ececacae373c9",
  "/images/ceresio-7-milano.webp": "000266e64e476170",
  "/images/church-81-milano.webp": "1313032ba1c046c6",
  "/images/events-gallery/just-me-saturday/just-me-milano-aperitivo-buffet-saturday.webp": "d6d7d941503601c2",
  "/images/events-gallery/just-me-saturday/just-me-milano-dancefloor-saturday-night.webp": "0e074f3366069e11",
  "/images/events-gallery/just-me-saturday/just-me-milano-lounge-saturday-night.webp": "1c1c9eb9b48e9341",
  "/images/events-gallery/just-me-saturday/just-me-milano-torre-branca-saturday-night.webp": "0206060e82c20606",
  "/images/events/curated/aperitivi-milano-pineta-scene-v2.webp": "e1e1e333672786d4",
  "/images/gattopardo-milano.webp": "1f07030ecc82266e",
  "/images/guides-editorial/apollo-navigli.webp": "9209beaf0ccc0c74",
  "/images/guides-editorial/aria-dancefloor.webp": "0c8ca5ad9c357148",
  "/images/guides-editorial/aria-garden.webp": "4d6c1d0f1f336520",
  "/images/guides-editorial/armani-prive-lounge.webp": "c36ecec8ccd713cb",
  "/images/guides-editorial/barchetta-como-dining.webp": "c1c1363ccc1c1cc5",
  "/images/guides-editorial/bischeri-dinner.webp": "f031293919012303",
  "/images/guides-editorial/bischeri-gala.webp": "ad51666eead87dbb",
  "/images/guides-editorial/carlsberg-ol-stage-candles.webp": "270e06163c4cf7bb",
  "/images/guides-editorial/ceresio-pool-dusk.webp": "7f3d7d7bb3c51c3c",
  "/images/guides-editorial/fiftyfive-loft.webp": "03e6e2248a953113",
  "/images/guides-editorial/gate-neon.webp": "e1e1c1e7c7c3c3c3",
  "/images/guides-editorial/gattopardo-nave.webp": "cafae3735a4a5373",
  "/images/guides-editorial/hollywood-corso-como.webp": "3c382db4484c3f39",
  "/images/guides-editorial/loolapaloosa-corso-como.webp": "70fcfc48484dcdcd",
  "/images/guides-editorial/just-me-dancefloor.webp": "ecac6ec9e121343a",
  "/images/guides-editorial/just-me-exterior.webp": "3b3d1b1a66e2a8e0",
  "/images/guides-editorial/just-me-pavilion.webp": "393969a5e561c1d3",
  "/images/guides-editorial/just-me-vip-table.webp": "b698c9e397971797",
  "/images/guides-editorial/palace-como-fireworks.webp": "070f0f0f0f0e0c08",
  "/images/guides-editorial/philipps-plein-bottle-parade.webp": "372f07078e9c8c3e",
  "/images/guides-editorial/philipps-plein-chandeliers.webp": "ecc4c4c8a0129b3e",
  "/images/guides-editorial/philipps-plein-dinnershow.webp": "362e0f878d9d3c36",
  "/images/guides-editorial/philipps-plein-mezzanine.webp": "f33f131e7f636242",
  "/images/guides-editorial/philipps-plein-monogram-bar.webp": "13372b2a3ab3ae69",
  "/images/guides-editorial/philipps-plein-terrace-statue.webp": "373773527a6a6eea",
  "/images/guides-editorial/pineta-dancefloor.webp": "1f8f8fe65666eaff",
  "/images/guides-editorial/pineta-vip.webp": "e0e1a333432607d4",
  "/images/guides-editorial/radio-skyline-dusk.webp": "2666e28a8bc8f2e7",
  "/images/guides-editorial/repvblic-club.webp": "fdfcf67cbeac9d3a",
  "/images/guides-editorial/repvblic-vip-lounge.webp": "55576e95551b2333",
  "/images/guides-editorial/terme-villa-gala.webp": "c1c1c1c48d92b14d",
  "/images/guides-editorial/terminus-como-lake.webp": "06c6c6d692964ece",
  "/images/guides-editorial/terrazza-duomo-skyline.webp": "5d5e929a1292935e",
  "/images/guides-editorial/the-club-brera.webp": "093bb0b0755dc9cb",
  "/images/guides-editorial/the-club-dancefloor.webp": "70f4e6f7f67a58bc",
  "/images/guides-editorial/the-club-lights.webp": "9c3c1e2938e7e78f",
  "/images/guides-editorial/the-club-prive-console.webp": "00e084849a9a6369",
  "/images/guides-editorial/the-club-vip-bottles.webp": "0480e0e6ce8ecc4e",
  "/images/guides-editorial/tom-milano-dinner.webp": "6c644c8c9a8acebe",
  "/images/guides-editorial/voya-rooftop-20f.webp": "0000b4969e2c5c8a",
  "/images/hollywood-milano.webp": "2706263c1191c1c1",
  "/images/magazzini-generali-milano.webp": "4d4d0f0f8e933335",
  "/images/mib-milano.webp": "0d1d0d0c39393c09",
  "/images/milan-club-crowd-dancefloor-night.webp": "c4460d095db99899",
  "/images/milan-nightlife-corso-como-district-clubs.webp": "d92d1d4d2d531a0f",
  "/images/philipps-milano.webp": "ecc4c4c8a0129b3e",
  "/images/pillars/aperitivo-01.webp": "87c747564e4b6334",
  "/images/pillars/aperitivo-02.webp": "0f0f4d4f0f0b075f",
  "/images/events/cards-4x5/hubs-typology/aperitivo-hub.webp": "c0e05261b9630713",
  "/images/pillars/aperitivo-04.webp": "cfce4e5a5a5a5a59",
  "/images/pillars/aperitivo-05.webp": "9b0b096c35953d2f",
  "/images/pillars/bottle-prices-01.webp": "995060039b323737",
  "/images/pillars/bottle-prices-04.webp": "c44e0d095db99899",
  "/images/pillars/bottle-prices-hero.webp": "4e1e1f3f6f143617",
  "/images/pillars/concert-afterparties-01.webp": "920dbeaf0ccc0c74",
  "/images/pillars/concert-afterparties-02.webp": "c7667cd2932b2ff6",
  "/images/pillars/concert-afterparties-03.webp": "0f0f1f2e3b151e0f",
  "/images/pillars/concert-afterparties-04.webp": "04414bcb49738684",
  "/images/pillars/concert-afterparties-05.webp": "9cc640031b0b176f",
  "/images/pillars/concert-afterparties-06.webp": "6663e9f031341d1c",
  "/images/pillars/concierge-01.webp": "6f070f0f1567674f",
  "/images/pillars/concierge-02.webp": "4f0f0f0f07176767",
  "/images/pillars/concierge-03.webp": "6353131399899b1f",
  "/images/pillars/concierge-04.webp": "293e96d258363e1b",
  "/images/pillars/concierge-05.webp": "d7c7a1a16964fd1d",
  "/images/pillars/concierge-hero.webp": "c4cca0c54aa97979",
  "/images/pillars/door-policy-02.webp": "c36ecec8ccd713cb",
  "/images/pillars/door-policy-03.webp": "72b67517155d05e7",
  "/images/pillars/door-policy-04.webp": "f23317178b993737",
  "/images/pillars/events-best-01.webp": "3f8e8eaeb1a3b1a1",
  "/images/pillars/events-best-06.webp": "534b5a03c35f353d",
  "/images/pillars/events-hub-02.webp": "179bcf4ccf93234f",
  "/images/pillars/events-hub-03.webp": "17068cdcd58d9c1f",
  "/images/pillars/events-hub-04.webp": "37178df1d533b227",
  "/images/pillars/events-hub-hero.webp": "c0c0363f4e66468f",
  "/images/pillars/events-special-01.webp": "6903cf0eaeb6a797",
  "/images/pillars/events-special-02.webp": "013b8f87899d9787",
  "/images/pillars/events-special-03.webp": "da1f178d55e66626",
  "/images/pillars/events-special-04.webp": "040cd7073392f612",
  "/images/pillars/events-special-hero.webp": "8191f4e8e88aaa87",
  "/images/pillars/events-this-week-01.webp": "e4ea829050438f8b",
  "/images/pillars/events-this-week-02.webp": "def4626361d3f155",
  "/images/pillars/events-this-week-03.webp": "433305c7c7cccccd",
  "/images/pillars/events-this-week-04.webp": "bd5602580f0f078f",
  "/images/pillars/events-this-week-hero.webp": "878e7e69d0ccdec6",
  "/images/pillars/events-tonight-01.webp": "fcf83d3784a4242d",
  "/images/pillars/events-tonight-02.webp": "ad51666eead87dbb",
  "/images/pillars/events-tonight-03.webp": "f031293999010303",
  "/images/pillars/events-tonight-04.webp": "3d71e9c93d3cb82e",
  "/images/pillars/events-tonight-hero.webp": "7878f1399d696505",
  "/images/pillars/football-afterparties-01.webp": "f3133c8c8d1ed8e1",
  "/images/pillars/football-afterparties-02.webp": "4a2f0f4715970d1d",
  "/images/pillars/football-afterparties-03.webp": "1317038939a3e3e3",
  "/images/pillars/football-afterparties-04.webp": "a9c1e1e757974e07",
  "/images/pillars/football-afterparties-05.webp": "e0a18f25153c3f2f",
  "/images/pillars/football-afterparties-06.webp": "e0210f894967e74e",
  "/images/pillars/fw-01.webp": "3074746429194d34",
  "/images/pillars/fw-03.webp": "fffe1e08eccc4e86",
  "/images/pillars/fw-04.webp": "f9f9f9a97e2e0f4f",
  "/images/pillars/fw-05.webp": "8c8041c185cdcd93",
  "/images/pillars/genre-hero-06.webp": "0e1963e3191e1616",
  "/images/pillars/genre-inline-06-a.webp": "84d8189bcf0e0e0f",
  "/images/pillars/guest-lists-01.webp": "3a2f2c358999999e",
  "/images/pillars/guest-lists-02.webp": "848c8c071726351a",
  "/images/pillars/guest-lists-04.webp": "6363cf8f87d74f2d",
  "/images/pillars/guest-lists-hero.webp": "0800959d17972707",
  "/images/pillars/guide-09.webp": "18f83c7dc787c446",
  "/images/pillars/guide-10.webp": "c29b9c8eb2677777",
  "/images/pillars/guide-11.webp": "f0e6e6a8a6cf070f",
  "/images/pillars/guide-12.webp": "8333dbcb6d060631",
  "/images/pillars/guide-14.webp": "c7c5854f4f8f0f2b",
  "/images/pillars/guide-hero-02.webp": "c8dae5b5d68c2cb5",
  "/images/pillars/guide-hero-03.webp": "808000910c4e4cc8",
  "/images/pillars/guide-hero-06.webp": "80800091a1a7a707",
  "/images/pillars/guide-hero-11.webp": "8ebecfc6148d0f0f",
  "/images/pillars/guide-inline-01-a.webp": "0e3f7f7446161717",
  "/images/pillars/guide-inline-01-b.webp": "0f0ec86959736648",
  "/images/pillars/guide-inline-01-c.webp": "9fc3b3183133230b",
  "/images/pillars/guide-inline-01-d.webp": "9fc3b318313bd947",
  "/images/pillars/guide-inline-02-a.webp": "1b17070f9313070f",
  "/images/pillars/guide-inline-02-c.webp": "7f7e5bdb9a8d9d1f",
  "/images/pillars/guide-inline-02-d.webp": "0e3f36c6c5574747",
  "/images/pillars/guide-inline-03-a.webp": "a0c6e6e76746666b",
  "/images/pillars/guide-inline-03-b.webp": "0f332b2929490e0f",
  "/images/pillars/guide-inline-03-c.webp": "f1f3eb51303830b9",
  "/images/pillars/guide-inline-03-d.webp": "735a52531519193f",
  "/images/pillars/guide-inline-04-a.webp": "1f295a5a2aec6260",
  "/images/pillars/guide-inline-04-b.webp": "3f3f3d85cf5555a5",
  "/images/pillars/guide-inline-04-c.webp": "e0c8898c8397a707",
  "/images/pillars/guide-inline-04-d.webp": "0d5d3a1b470cb393",
  "/images/pillars/guide-inline-05-a.webp": "031ffaca2bd33337",
  "/images/pillars/guide-inline-05-b.webp": "c0570b1d99cc9dcd",
  "/images/pillars/guide-inline-05-c.webp": "b79f5f7f1a33a366",
  "/images/pillars/guide-inline-05-d.webp": "5a0408860055c7c7",
  "/images/pillars/guide-inline-06-a.webp": "0ee2e736680b132f",
  "/images/pillars/guide-inline-06-b.webp": "301a3bb597175713",
  "/images/pillars/guide-inline-06-c.webp": "03e6e2248a953113",
  "/images/pillars/guide-inline-06-d.webp": "12e24848677c5f83",
  "/images/pillars/guide-inline-09-a.webp": "0f1af9f1e1f1ea1e",
  "/images/pillars/guide-inline-09-b.webp": "393b333f1f0f3f59",
  "/images/pillars/guide-inline-09-c.webp": "9c1c4567c5cf8fa7",
  "/images/pillars/guide-inline-09-d.webp": "c72f2af9f9b1191e",
  "/images/pillars/guide-inline-10-a.webp": "e1e1c1e7c7c3c3c3",
  "/images/pillars/guide-inline-10-b.webp": "397a7a6a4ca1b1e1",
  "/images/pillars/guide-inline-10-c.webp": "38584d587c366421",
  "/images/pillars/guide-inline-10-d.webp": "0e2b072e96577777",
  "/images/pillars/guide-inline-11-a.webp": "1f07030ecc82266e",
  "/images/pillars/guide-inline-11-b.webp": "8f0f0d0f57b32607",
  "/images/pillars/guide-inline-11-c.webp": "23337f5c0d141f99",
  "/images/pillars/guide-inline-11-d.webp": "0f0303076d170707",
  "/images/pillars/guide-inline-12-a.webp": "3c382dbc484c3f39",
  "/images/pillars/guide-inline-12-b.webp": "d92d1d4d2d531a0f",
  "/images/pillars/guide-inline-12-c.webp": "578e87122a91193d",
  "/images/pillars/guide-inline-12-d.webp": "d92d1d4d0d193131",
  "/images/pillars/guide-inline-13-a.webp": "c3c397dc161e1f1d",
  "/images/pillars/guide-inline-13-b.webp": "61030f8380a02163",
  "/images/pillars/guide-inline-13-c.webp": "6944ac41174f4318",
  "/images/pillars/guide-inline-13-d.webp": "e7c7c70707c9396d",
  "/images/pillars/guide-inline-14-a.webp": "047eb8a0aebb91d7",
  "/images/pillars/guide-inline-14-b.webp": "fef0d4d8f153a343",
  "/images/pillars/guide-inline-14-c.webp": "3185cd2f0e0f0f0f",
  "/images/pillars/guide-inline-14-d.webp": "7c7b7713692d2524",
  "/images/pillars/intent-18plus-01.webp": "3702071375630f07",
  "/images/pillars/intent-18plus-02.webp": "93b3bbc71357270f",
  "/images/pillars/intent-18plus-03.webp": "b090303d0d3c2f2c",
  "/images/pillars/intent-18plus-04.webp": "3353539f97526e4a",
  "/images/pillars/intent-18plus-hero.webp": "4d4d0f0f8a933335",
  "/images/pillars/intent-21plus-02.webp": "c70f17969fb3270f",
  "/images/pillars/intent-21plus-04.webp": "0f4d0f0f8e8e33a3",
  "/images/pillars/intent-international-02.webp": "0d1d0d0c39393c09",
  "/images/pillars/mfw-01.webp": "0243037f7766e668",
  "/images/pillars/mfw-02.webp": "3f295d2ca512334f",
  "/images/pillars/mfw-03.webp": "09e0f59e399d9f1f",
  "/images/pillars/mfw-04.webp": "23ec743633737333",
  "/images/pillars/private-parties-04.webp": "ecc4c4c8a0129b3e",
  "/images/pillars/rooftops-01.webp": "362e0f878d9d3c36",
  "/images/pillars/rooftops-02.webp": "13372b2a3ab3ae69",
  "/images/pillars/rooftops-03.webp": "f33f13167f636242",
  "/images/pillars/rooftops-04.webp": "84838f9d97135114",
  "/images/pillars/rooftops-05.webp": "9a1b9ab989c98486",
  "/images/pillars/seo-landing-01.webp": "79797d6060c20c59",
  "/images/pillars/seo-landing-02.webp": "672f1f7bd8cc0c0c",
  "/images/pillars/seo-landing-04.webp": "26243406064e3ccc",
  "/images/pillars/venue-amnesia.webp": "4e1e1f3f6f143617",
  "/images/pillars/venue-fabrique.webp": "5a0408860055c7c7",
  "/images/pillars/vip-tables-01.webp": "00236b6b696bd362",
  "/images/pillars/zone-13.webp": "2666e28a8bc8f2e7",
  "/images/pillars/zone-hero-02.webp": "540e8e8e8a8c266f",
  "/images/pillars/zone-hero-03.webp": "cfff6f4f4b333373",
  "/images/pillars/zone-hero-04.webp": "55576e95551b2333",
  "/images/pillars/zone-hero-05.webp": "fff8b33915999d1b",
  "/images/pillars/zone-hero-14.webp": "597c7d3f36ce6242",
  "/images/pillars/zone-inline-02-c.webp": "6343636257170f0e",
  "/images/pillars/zone-inline-02-d.webp": "43131544c0d3797f",
  "/images/pillars/zone-inline-03-a.webp": "52526e2d1d1f2f49",
  "/images/pillars/zone-inline-03-b.webp": "191a1a9a1763479f",
  "/images/pillars/zone-inline-03-c.webp": "9696a6a3851253d7",
  "/images/pillars/zone-inline-07-a.webp": "18180ecbeded6969",
  "/images/pillars/zone-inline-07-c.webp": "06c6c6d692964ece",
  "/images/pillars/zone-inline-07-d.webp": "1e4eca8297930f7f",
  "/images/pillars/zone-inline-08-a.webp": "707070f19545fccf",
  "/images/pillars/zone-inline-09-a.webp": "398cd7959bb637b5",
  "/images/pillars/zone-inline-09-b.webp": "5d5e929a12929b5e",
  "/images/pillars/zone-inline-09-c.webp": "1e261015116b4f4f",
  "/images/pillars/zone-inline-11-c.webp": "030c220245478f9c",
  "/images/pillars/zone-inline-12-a.webp": "1e241019d898e8ce",
  "/images/pillars/zone-inline-12-c.webp": "10e5e533d717073f",
  "/images/pillars/zone-inline-12-d.webp": "8f0b385eb1959f0e",
  "/images/pillars/zone-inline-13-b.webp": "093bb0b0755dc9cb",
  "/images/pillars/zone-inline-13-c.webp": "70f6e6f7f67a58bc",
  "/images/pillars/zone-inline-13-d.webp": "00c084849a9a6369",
  "/images/pillars/zone-inline-14-a.webp": "0480e0e6ce8ecc4e",
  "/images/pillars/zone-inline-14-c.webp": "f8f06cc94b2b272f",
  "/images/seo-events/master/11-clubroom-interior-01.webp": "87c747564e4b6334",
  "/images/seo-events/master/alcatraz-milano-03.webp": "7378cee76602c2e2",
  "/images/seo-events/master/alcatraz-milano-04.webp": "0d0705070e25a4b4",
  "/images/seo-events/master/alcatraz-milano.webp": "4c1ad3f32726162c",
  "/images/seo-events/master/amnesia-milano-03.webp": "a3864b8f0c1decce",
  "/images/seo-events/master/amnesia-milano-04.webp": "e6a715e22970181f",
  "/images/seo-events/master/amnesia-milano.webp": "95470f0f0d991a33",
  "/images/seo-events/master/apollo-milano-interior-01.webp": "9d6ce8ccedcf0f0e",
  "/images/seo-events/master/apollo-milano-interior-02.webp": "c02f3a191898e84e",
  "/images/seo-events/master/apollo-milano-interior-03.webp": "634161433dfdb23e",
  "/images/seo-events/master/apollo-milano-interior-04.webp": "131b74789c7f73ce",
  "/images/seo-events/master/arci-bellezza-milano.webp": "4f0f0f0f07176767",
  "/images/seo-events/master/armani-prive-milano-interior-04.webp": "c96ececacae373c9",
  "/images/seo-events/master/base-milano-2.webp": "8191f4e8e88aaa87",
  "/images/seo-events/master/base-milano.webp": "040cd7073392f612",
  "/images/seo-events/master/bischeri-milano-01.webp": "ad51666eead87dbb",
  "/images/seo-events/master/bischeri-milano-02.webp": "f031293999010303",
  "/images/seo-events/master/bischeri-milano-03.webp": "3d71e9c93d3cb82e",
  "/images/seo-events/master/bischeri-milano-04.webp": "7878f1399d696505",
  "/images/seo-events/master/blue-note-milano.webp": "f3133c2c8d8fc7c1",
  "/images/seo-events/master/bobino-milano-cena-01.webp": "a9c1e1e757974e07",
  "/images/seo-events/master/bobino-milano-live-01.webp": "e0a18f25153c3f2f",
  "/images/seo-events/master/bobino-milano-party-01.webp": "e0210f894967e74e",
  "/images/seo-events/master/bobino-milano.webp": "e0070d8969678733",
  "/images/seo-events/master/capodanno-gran-gala-famiglie-flow-01.webp": "84d8189bcf0e0e0f",
  "/images/seo-events/master/capodanno-justme-milano-torre-branca.webp": "c49419194d0f0f0f",
  "/images/seo-events/master/capodanno-piazza-duomo-flow-01.webp": "030c220245468f9c",
  "/images/seo-events/master/capodanno-rooftop-duomo-flow-01.webp": "383ca4d9cf8f8795",
  "/images/seo-events/master/capodanno-tram-storico-flow-01.webp": "383ca4d9cf8f8795",
  "/images/seo-events/master/capodanno-villa-castello-flow-01.webp": "000069d91a9bb313",
  "/images/seo-events/master/capogiro-01.webp": "22634fce4e652633",
  "/images/seo-events/master/capogiro-02.webp": "880891991f0c8c83",
  "/images/seo-events/master/capogiro-03.webp": "c319998cc3633c7f",
  "/images/seo-events/master/capogiro-04.webp": "10f83c3ce646444e",
  "/images/seo-events/master/carlsberg-ol-01.webp": "434143060e494147",
  "/images/seo-events/master/carlsberg-ol-02.webp": "010306070f0d1919",
  "/images/seo-events/master/carlsberg-ol-03.webp": "12252f2f2ba3e66e",
  "/images/seo-events/master/carlsberg-ol-04.webp": "1beb89c1437f1307",
  "/images/seo-events/master/ceresio-7-interior-01.webp": "feffffcafffffffc",
  "/images/seo-events/master/church-81-interior-01.webp": "13130f2baacecec3",
  "/images/seo-events/master/dopo-space-1.webp": "3e1e1a1a9ad85c1b",
  "/images/seo-events/master/dopo-space-2.webp": "070f8f2f3e8e8f87",
  "/images/seo-events/master/fabbrica-del-vapore-1.webp": "3f3f3d85cf5555a5",
  "/images/seo-events/master/fabbrica-del-vapore-2.webp": "e0c8898c8397a707",
  "/images/seo-events/master/fabrique-milano-03.webp": "2021998b02266e06",
  "/images/seo-events/master/fabrique-milano-04.webp": "0d0f1f9e9e1f5b48",
  "/images/seo-events/master/fabrique-milano.webp": "870f23af9e889406",
  "/images/seo-events/master/fiftyfive-milano-bar-01.webp": "321a3fb59712d233",
  "/images/seo-events/master/fiftyfive-milano-interior-01.webp": "8f1e3ad0d5c18ebe",
  "/images/seo-events/master/fiftyfive-milano-interior-07.webp": "321a3fb59712d233",
  "/images/seo-events/master/fiftyfive-milano-lounge-01.webp": "0b2f2f272faf8301",
  "/images/seo-events/master/gate-milano.webp": "39584d587c366421",
  "/images/seo-events/master/gate-s02-architecture.webp": "e1e1c1e7c7c3c3c3",
  "/images/seo-events/master/gate-s03-sound-dancefloor.webp": "e1e1e1e7c7c3c3c3",
  "/images/seo-events/master/gate-s04-tickets-aperitivo.webp": "397a7a6a4ca1b1e1",
  "/images/seo-events/master/gate-s05-vip-table-bottle.webp": "38584d587c366421",
  "/images/seo-events/master/gate-s07-getting-there-exterior.webp": "1b1e9f9d95a9a9cc",
  "/images/seo-events/master/innocenti-evasioni-terrazza-triennale.webp": "783eba9d5d9792d1",
  "/images/seo-events/master/just-me-milano-lounge-01.webp": "1e94a0b23c1d7753",
  "/images/seo-events/master/justme-garda-01.webp": "0d8d1961315b9913",
  "/images/seo-events/master/justme-garda-02.webp": "6bc74d8f0f14ccc0",
  "/images/seo-events/master/justme-garda-03.webp": "d9d8d49e0e7f3515",
  "/images/seo-events/master/justme-garda-04.webp": "674f4747700c0c0e",
  "/images/seo-events/master/live-club-trezzo.webp": "5d5e929a12929b5e",
  "/images/seo-events/master/loolapaloosa-milano.webp": "5c64c7cc4c0bc0c4",
  "/images/seo-events/master/magazzini-generali-interior-01.webp": "4d4d0f0f8a933335",
  "/images/seo-events/master/mib-milano-interior-01.webp": "0d1d0d0c39393c09",
  "/images/seo-events/master/molto-carate-brianza.webp": "00c084849a9a6369",
  "/images/seo-events/master/movie-club-desio.webp": "0f45175319393133",
  "/images/seo-events/master/noir-club-lissone.webp": "b71181c49611191d",
  "/images/seo-events/master/oneway-sesto.webp": "b1f8f0b096c5e3d7",
  "/images/seo-events/master/radio-rooftop-real-01.webp": "2666e28a8bc8f2e7",
  "/images/seo-events/master/radio-rooftop-real-03.webp": "540e8e8e8a8c266f",
  "/images/seo-events/master/radio-rooftop-real-04.webp": "cfff6f4f4b333373",
  "/images/seo-events/master/ristorante-torre-milano.webp": "8191f4e8e88aaa87",
  "/images/seo-events/master/rock-n-roll-milano.webp": "ec6882989b62878f",
  "/images/seo-events/master/super-club-milano.webp": "4f0f0e8eae2c2e0f",
  "/images/seo-events/master/tambourine-seregno.webp": "ffde1e08eccc4e86",
  "/images/seo-events/master/terrazza-21-interior-01.webp": "72441218d898eced",
  "/images/seo-events/master/terrazza-aperol-milano.webp": "0e1f5f7446161717",
  "/images/seo-events/master/terrazza-gallia-milano.webp": "0000072e0c0ceccc",
  "/images/seo-events/master/the-beach-milano.webp": "3c800e5810b7b727",
  "/images/seo-events/master/the-dome-milano.webp": "6064646c4f5f1d0b",
  "/images/seo-events/master/the-roof-milano.webp": "3c7979674c60a1e1",
  "/images/seo-events/master/tocqueville-13-04.webp": "0f45175319393173",
  "/images/seo-events/master/tom-milano-01.webp": "6c644c8c9a8ace3e",
  "/images/seo-events/master/tom-milano-03.webp": "b71181849611191d",
  "/images/seo-events/master/v-alcatraz-2.webp": "e143a31206053324",
  "/images/seo-events/master/v-amnesia-2.webp": "a4b0ba0713bd230c",
  "/images/seo-events/master/v-fabrique-2.webp": "167c2c9af2c68e8c",
  "/images/seo-events/master/voya-rooftop-milan-cucina-01.webp": "881c7666af6b5a5e",
  "/images/seo-events/master/voya-rooftop-milan-drink-01.webp": "7001c3d3d6a4e95b",
  "/images/seo-events/master/zoo-club-cinisello.webp": "26070bcaca8a960f",
  "/images/terrazza-duomo-21.webp": "80808c9ac68f0f07",
  "/images/seo-events/master/fiftyfive-milano-cena-01.webp": "0303819125220639",
  "/images/seo-events/master/fiftyfive-milano-dj-01.webp": "09018899b1732021",
  "/images/seo-events/master/55-milano-saturday-the-wall-01.webp": "66e3f736222b138e",
  "/images/seo-events/master/55-milano-sunday-latino-americano-01.webp": "1ae24848677c5f83",
  "/images/seo-events/master/55-milano.webp": "321a3fb59712d233",
  "/images/seo-events/master/terme-sirmione-02.webp": "61f1b1a323637153",
  "/images/seo-events/master/terme-sirmione-03.webp": "9777747737931f17",
  "/images/seo-events/master/terme-sirmione-04.webp": "c3438ffaf2f2f77c",
  "/images/venues/editorial/terme-di-sirmione-card.webp": "5f9f87a7270ff59f",
  "/images/venues/editorial/qc-terme-bormio-bagni-vecchi-card.webp": "40813f6b4f4f9363",
  "/images/seo-events/master/qc-terme-milano-01.webp": "7f1894b121006001",
  "/images/seo-events/master/qc-terme-milano-02.webp": "296d6d4dcd0df030",
  "/images/seo-events/master/repvblic-gallery-01-v1.webp": "8d8b2706660d0d0f",
  "/images/seo-events/master/repvblic-gallery-02-v1.webp": "93925782061556d4",
  "/images/seo-events/master/pineta-milano-aperitivo-01.webp": "1e1f9dbd89c98606",
  "/images/seo-events/master/pineta-milano-interior-03.webp": "84838f9d97135114",
  "/images/seo-events/master/pineta-s06-door-policy-dress.webp": "cfff6f470a3b3b73",
  "/images/seo-events/master/voya-rooftop-milan-interior-01.webp": "00c0042c9c5c598a",
  "/images/pillars/nye-04.webp": "4e27313369cdc303",
  "/images/seo-events/master/coco-beach-lonato-01.webp": "1a241a1a13737726",
  "/images/seo-events/master/coco-beach-lonato-02.webp": "7ffc79797989c200",
  "/images/seo-events/master/coco-beach-lonato-03.webp": "391311116b6f3539",
  "/images/seo-events/master/barchetta-como-real-01.webp": "c0c0363f4e66468f",
  "/images/seo-events/master/barchetta-como-real-02.webp": "6903cf0eaeb6a797",
  "/images/seo-events/master/barchetta-como-real-03.webp": "013b8f87899d9787",
  "/images/seo-events/master/barchetta-como-real-04.webp": "da1f178d55e66626",
  "/images/seo-events/master/albergo-terminus-como-01.webp": "2060622f6c2d6c24",
  "/images/seo-events/master/albergo-terminus-como-02.webp": "03071e5a5a0a3a3a",
  "/images/seo-events/master/albergo-terminus-como-03.webp": "10fce36fdf93171f",
  "/images/seo-events/master/albergo-terminus-como-04.webp": "0000216b2b2b2ba3",
  "/images/seo-events/master/terminus-como-real-01.webp": "39ccd79d0d99d86c",
  "/images/seo-events/master/terminus-como-real-04.webp": "398cd7959bb637b5",
  "/images/venues/editorial/albergo-terminus-como-card.webp": "00013133b7f8fdbd",
  "/images/seo-events/master/chalet-dei-rododendri-bormio-02.webp": "0100002ccafc3809",
  "/images/seo-events/master/chalet-dei-rododendri-bormio-03.webp": "cfc2c7f6ce1f1fbd",
  "/images/venues/editorial/chalet-dei-rododendri-bormio-card.webp": "0723339398595199",
  "/images/seo-events/master/residence-le-orchidee-bormio-01.webp": "993f264d0d1c58c0",
  "/images/seo-events/master/residence-le-orchidee-bormio-02.webp": "301889c807010101",
  "/images/venues/editorial/residence-le-orchidee-bormio-card.webp": "3c26373a06121cf1",
  "/images/seo-events/master/capodanno-aprica-www-flow-02.webp": "fffe1e08eccc4e86",
  "/images/seo-events/master/capodanno-aprica-www-flow-03.webp": "f9f9f9a97e2e0f4f",
  "/images/seo-events/master/capodanno-aprica-www-flow-04.webp": "8c8041c185cdcd93",
  "/images/venues/editorial/le-rotonde-garlasco-card.webp": "01e0e6f657c6d4d4",
  "/images/events/cards-4x5/weekly-posters/number-one-brescia-saturday.webp": "0f0f0f23230f1733",
  "/images/seo-events/master/qiclubbing-01.webp": "040d0d0b1c8c3a9c",
  "/images/seo-events/master/castello-sforzesco-milano-01.webp": "0f0e0e8e0e372302",
  "/images/seo-events/master/castello-sforzesco-milano-02.webp": "c0c0e0e6e0d8940c",
  "/images/seo-events/master/castello-sforzesco-milano-03.webp": "0020216187012131",
  "/images/seo-events/master/castello-sforzesco-milano-04.webp": "0e0f0d0f0f8e8f47",
  "/images/seo-events/master/castello-sforzesco-milano-05.webp": "73694d0f4e0c0f0f",
  "/images/venues/editorial/castello-sforzesco-milano-card.webp": "0c0e0f0f8f8f1771",
  "/images/seo-events/master/agriturismo-dolce-luna-milano-01.webp": "26d6454c69a99101",
  "/images/seo-events/master/agriturismo-dolce-luna-milano-02.webp": "7030f8d8b2f3cdea",
  "/images/seo-events/master/agriturismo-dolce-luna-milano-03.webp": "fcf0dc5c51531b1f",
  "/images/seo-events/master/agriturismo-dolce-luna-milano-04.webp": "000179e464c4b098",
  "/images/seo-events/master/agriturismo-dolce-luna-milano-05.webp": "8797323d3758dcf8",
  "/images/seo-events/master/dolce-luna-milano-01.webp": "0d0b33735f4161c4",
  "/images/seo-events/master/dolce-luna-milano-02.webp": "071317242e711c17",
  "/images/seo-events/master/dolce-luna-milano-03.webp": "1f07fbefcf393ffe",
  "/images/seo-events/master/dolce-luna-milano-04.webp": "3d7efabdf8f0fc7d",
  "/images/venues/editorial/agriturismo-dolce-luna-milano-card.webp": "98b964c773c9993f",
  "/images/seo-events/master/cascina-corten-01.webp": "9b9b9e74f7cbc347",
  "/images/seo-events/master/cascina-corten-02.webp": "c8b0f0f43132cb73",
  "/images/seo-events/master/navigami-navigli-milano-01.webp": "8fcb989fec644666",
  "/images/seo-events/master/navigami-navigli-milano-02.webp": "9c9e969e9b1b1c98",
  "/images/seo-events/master/navigami-navigli-milano-03.webp": "00e06030c0081c05",
  "/images/venues/editorial/navigami-navigli-milano-card.webp": "717bffc7c30bffff",
  "/images/seo-events/master/gate-s06-door-policy-dress.webp": "4d0b670e97527353",
  "/images/seo-events/master/gate-s09-cta-climax-booking.webp": "3c7979674c60a1e1",
  "/images/seo-events/master/aria-club-milano-bar-01.webp": "1f0b87b9191d3e1c",
  "/images/seo-events/master/aria-club-milano-buffet-01.webp": "84b1e45452dff8c1",
  "/images/seo-events/master/aria-club-milano-buffet-02.webp": "171f160c2f0f6d71",
  "/images/seo-events/master/aria-club-milano-garden-01.webp": "c0c2c6c6dae465fd",
  "/images/seo-events/master/aria-s02-architecture.webp": "c626068b1d5d472b",
  "/images/seo-events/master/aria-s03-sound-dancefloor.webp": "fe3f24eca686d5cd",
  "/images/seo-events/master/aria-s04-tickets-aperitivo.webp": "9cdc8e93878f27a7",
  "/images/seo-events/master/voya-rooftop-nye-2027-01.webp": "8081c103031f1718",
  "/images/seo-events/master/voya-rooftop-nye-2027-02.webp": "01c61232323168a2",
  "/images/seo-events/master/voya-rooftop-nye-2027-03.webp": "020353537765e607",
  "/images/seo-events/master/voya-rooftop-nye-2027-04.webp": "7b781c582b293c9c",
  "/images/seo-events/master/voya-rooftop-nye-2027-05.webp": "fe1f337347c5e7fc",
  "/images/seo-events/master/voya-rooftop-nye-2027-06.webp": "41038383965152d2",
  "/images/events/cards-4x5/partner-clubs/voya-rooftop-milan.webp": "d7e6d29686cbc5ae",
  "/images/events/cards-4x5/capodanno-2027-posters/capodanno-voya-rooftop-milano.webp": "0c4e4dcc8f0f3333",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-ar.webp": "0f07333333310f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-bg.webp": "0f0f1f0f1d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-bs.webp": "0f0f1f1f1d390f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-cs.webp": "0f0f1f1f1d390f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-da.webp": "0f0f1f1f1d390f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-de.webp": "0f0f1f0f1d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-el.webp": "0f0f0f0f0d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-en.webp": "0f1f0f0f0d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-es.webp": "0f1f1f0f1d3d1f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-et.webp": "0f0f1f1f0d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-fi.webp": "0f0f1f1f1d390f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-fr.webp": "0f0f1f0f1d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-ga.webp": "0f0f0f0f1d390f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-hr.webp": "0f0f1f1f1d390f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-hu.webp": "0f0f1f1f1d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-is.webp": "0f0f0f1f1d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-it.webp": "0f0f0f1f0d3d0f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-lt.webp": "0f0f0f0f1d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-lv.webp": "0f0f1f0f1d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-mk.webp": "0f0f1f0f1d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-mt.webp": "0f1f0f0f1d390f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-nl.webp": "0f0f0f0f1d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-no.webp": "0f0f1f1f1d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-pl.webp": "0f0f0f0f1d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-pt.webp": "0f1f1f0f0d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-ro.webp": "0f0f1f0f1d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-ru.webp": "0f0f0f0f1d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-sk.webp": "0f0f1f1f1d390f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-sl.webp": "0f0f1f1f1d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-sq.webp": "0f0f1f1f1d390f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-sr.webp": "0f0f1f1f1d390f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-sv.webp": "0f0f1f1f1d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-tr.webp": "0f0f0f0f1d390f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-uk.webp": "0f0f1f0f1d391f33",
  "/images/events/capodanno-2027-menus/voya-nye-2027-menu-zh.webp": "0f0f1f1f1d390f33",
  "/images/the-club-milano.webp": "ccccccdafadac2e2",
  "/images/venues/11-clubroom/11-clubroom-interior-01.webp": "87c747564e4b6334",
  "/images/venues/11-clubroom/11-clubroom-interior-02.webp": "0f0f4d4f0f0b075f",
  "/images/venues/11-clubroom/11-clubroom-interior-03.webp": "4fce4e5a5ed79786",
  "/images/venues/11-clubroom/11-clubroom-interior-04.webp": "cfce4e5a5a5a5a59",
  "/images/venues/11-clubroom/11-clubroom-interior-05.webp": "83c3434b4744d171",
  "/images/venues/11-clubroom/11-clubroom-interior-06.webp": "0f07466747050d03",
  "/images/venues/11-clubroom/11-clubroom-interior-07.webp": "47c7c74d6d7bd993",
  "/images/venues/55-milano/55-milano-friday-dinner-show-01.webp": "8f1e3ad0d5c18ebe",
  "/images/venues/55-milano/55-milano-interior-01.webp": "8f1e3ad0d5c18ebe",
  "/images/venues/55-milano/55-milano-interior-02.webp": "0303819125220639",
  "/images/venues/55-milano/55-milano-interior-03.webp": "0b2f2f272faf8301",
  "/images/venues/55-milano/55-milano-interior-05.webp": "09018899b1732021",
  "/images/venues/55-milano/55-milano-interior-06.webp": "212119490918280c",
  "/images/venues/55-milano/55-milano-interior-07.webp": "3185cd2f0e0f0f0f",
  "/images/venues/55-milano/55-milano-saturday-the-wall-01.webp": "0303819125220639",
  "/images/venues/55-milano/55-milano-sunday-royal-apericena-01.webp": "0b2f2f272faf8301",
  "/images/venues/apollo-milano/apollo-milano-interior-01.webp": "9d6ce8ccedcf0f0e",
  "/images/venues/apollo-milano/apollo-milano-interior-02.webp": "c02f3a191898e84e",
  "/images/venues/apollo-milano/apollo-milano-interior-03.webp": "634161433dfdb23e",
  "/images/venues/apollo-milano/apollo-milano-interior-04.webp": "131b74789c7f73ce",
  "/images/venues/apollo-milano/apollo-milano-interior-05.webp": "3d7c7858f8f017f7",
  "/images/venues/apollo-milano/apollo-milano-interior-06.webp": "84818388383c7c2c",
  "/images/venues/aria-club-milano/aria-club-milano-bar-01.webp": "1f0b87b9191d3e1c",
  "/images/venues/aria-club-milano/aria-club-milano-buffet-01.webp": "c0c2c6c6dae465fd",
  "/images/venues/aria-club-milano/aria-club-milano-buffet-02.webp": "0c8ca5ad9c357148",
  "/images/venues/aria-club-milano/aria-club-milano-garden-01.webp": "4d6c1d0f1f336520",
  "/images/venues/aria-club-milano/aria-club-milano-interior-01.webp": "731b79e393b1b913",
  "/images/venues/aria-club-milano/aria-club-milano-interior-02.webp": "84b1e45452dff8c1",
  "/images/venues/aria-club-milano/aria-club-milano-sala-privata-01.webp": "171f160c2f0f6d71",
  "/images/venues/aria-club-milano/aria-club-milano-sign-01.webp": "0c8ca5ad9c357148",
  "/images/venues/armani-prive-milano/armani-prive-milano-interior-01.webp": "c96ececacae373c9",
  "/images/venues/armani-prive-milano/armani-prive-milano-interior-02.webp": "72b67517152169e8",
  "/images/venues/armani-prive-milano/armani-prive-milano-interior-03.webp": "0c0c062d1a9e7316",
  "/images/venues/armani-prive-milano/armani-prive-milano-interior-04.webp": "3f8e8eaeb1a3b1a1",
  "/images/venues/armani-prive-milano/armani-prive-milano-interior-05.webp": "c637c7cdc5e17178",
  "/images/venues/armani-prive-milano/armani-prive-milano-interior-06.webp": "33b372132b263464",
  "/images/venues/armani-prive-milano/armani-prive-milano-interior-07.webp": "060707261c1f1771",
  "/images/venues/bergamo-brescia/capogiro-curno-bergamo.webp": "22634fce4e652633",
  "/images/venues/ceresio-7/ceresio-7-interior-01.webp": "feffffcafffffffc",
  "/images/venues/ceresio-7/ceresio-7-interior-02.webp": "00000091830f0cc8",
  "/images/venues/ceresio-7/ceresio-7-interior-03.webp": "8ebecfc6148d0f0f",
  "/images/venues/ceresio-7/ceresio-7-interior-05.webp": "7f3d7d7bb3c51c3c",
  "/images/venues/ceresio-7/ceresio-7-interior-06.webp": "40226820246470e0",
  "/images/venues/ceresio-7/ceresio-7-interior-07.webp": "67476d49410b1b1f",
  "/images/venues/church-81/church-81-interior-01.webp": "13130f2baacecec3",
  "/images/venues/church-81/church-81-interior-02.webp": "7a4a6e5706124773",
  "/images/venues/church-81/church-81-interior-03.webp": "c7c384c60b0b230f",
  "/images/venues/church-81/church-81-interior-04.webp": "3d291b1f93070f2e",
  "/images/venues/church-81/church-81-interior-05.webp": "1808383072c04340",
  "/images/venues/church-81/church-81-interior-06.webp": "060e310d1f780c0d",
  "/images/venues/church-81/church-81-interior-07.webp": "0f4d3d73e3793d0f",
  "/images/venues/editorial/01-milano-nightclubs-rooftops.webp": "0ce0e266c84c0a43",
  "/images/venues/editorial/02-milano-vip-tables-bottle-service.webp": "9ec60ce464a6ac2d",
  "/images/venues/editorial/03-milano-dress-code-door-policy.webp": "044251f0303397d2",
  "/images/venues/editorial/04-milano-nightlife-districts-map.webp": "5898b08838d2dadc",
  "/images/venues/editorial/05-milano-hinterland-monza-lombardia.webp": "10010270e8e9e9c0",
  "/images/venues/editorial/amnesia-milano.webp": "1e1e96ce66aea3c3",
  "/images/venues/editorial/innocenti-evasioni-terrazza-triennale-card.webp": "be0d4c0d18399f8e",
  "/images/venues/editorial/innocenti-evasioni-terrazza-triennale.webp": "fe0d4c0d18399f8e",
  "/images/venues/editorial/radio-rooftop-bar-milano-card.webp": "26765a4b6870761e",
  "/images/venues/editorial/radio-rooftop-bar-milano.webp": "26764a4b6870761e",
  "/images/venues/editorial/ristorante-torre-milano-card.webp": "34bc3c1931191f81",
  "/images/venues/editorial/ristorante-torre-milano.webp": "2cbc3c1931191f81",
  "/images/venues/editorial/super-club-milano-card.webp": "bf3e3a948db03236",
  "/images/venues/editorial/super-club-milano.webp": "bf3e3a948db03236",
  "/images/venues/editorial/terrazza-aperol-milano-card.webp": "037266378183a161",
  "/images/venues/editorial/terrazza-aperol-milano.webp": "037266378183a161",
  "/images/venues/editorial/terrazza-gallia-milano-card.webp": "060f1f36d2d01d5c",
  "/images/venues/editorial/terrazza-gallia-milano.webp": "060f1f36d2d01d58",
  "/images/venues/editorial/the-roof-milano-card.webp": "dcf0c0c4d1c5640c",
  "/images/venues/editorial/the-roof-milano.webp": "dcf0c0c4d1c5640c",
  "/images/venues/gattopardo/gattopardo-interior-01.webp": "1f07030ecc82266e",
  "/images/venues/gattopardo/gattopardo-interior-02.webp": "8f0f0d0f57b32607",
  "/images/venues/gattopardo/gattopardo-interior-03.webp": "23337f5c0d141f98",
  "/images/venues/gattopardo/gattopardo-interior-04.webp": "0f0303076d170707",
  "/images/venues/gattopardo/gattopardo-interior-05.webp": "cafae3735a4a5373",
  "/images/venues/gattopardo/gattopardo-interior-06.webp": "0b0b010d4f218333",
  "/images/venues/gattopardo/gattopardo-interior-07.webp": "cb07060e035bb113",
  "/images/venues/hollywood/hollywood-interior-01.webp": "3fabefff531a9099",
  "/images/venues/hollywood/hollywood-interior-02.webp": "5f0f07032d4d0c4e",
  "/images/venues/hollywood/hollywood-interior-03.webp": "8c8e89098f4e2424",
  "/images/venues/hollywood/hollywood-interior-04.webp": "1b035b0f44243130",
  "/images/venues/hollywood/hollywood-interior-05.webp": "9f07a5a70b376703",
  "/images/venues/hollywood/hollywood-interior-06.webp": "c7e7e7e4dcdc4707",
  "/images/venues/hollywood/hollywood-interior-07.webp": "e1613333270f0f0f",
  "/images/venues/just-me-milano/just-me-milano-aperitivo-01.webp": "0266eee6c70ec7ca",
  "/images/venues/just-me-milano/just-me-milano-buffet-01.webp": "0e6d6e8acfc7072f",
  "/images/venues/just-me-milano/just-me-milano-cena-01.webp": "cac94d23736f4e55",
  "/images/venues/just-me-milano/just-me-milano-interior-01.webp": "179cb1e0bc157777",
  "/images/venues/just-me-milano/just-me-milano-interior-02.webp": "0e1963e31b1e1616",
  "/images/venues/just-me-milano/just-me-milano-interior-03.webp": "84d8189bcf0e0e0f",
  "/images/venues/just-me-milano/just-me-milano-interior-04.webp": "3a2e2c358999999e",
  "/images/venues/just-me-milano/just-me-milano-interior-05.webp": "848c8c071726351a",
  "/images/venues/just-me-milano/just-me-milano-interior-06.webp": "393969a5e561c1d3",
  "/images/venues/just-me-milano/just-me-milano-interior-07.webp": "ecac6ec9e121343a",
  "/images/venues/just-me-milano/just-me-milano-lounge-01.webp": "b698c9c397971797",
  "/images/venues/just-me-milano/just-me-milano-party-01.webp": "3b3d1b1a66e2a8e2",
  "/images/venues/just-me-milano/just-me-milano-prive-01.webp": "d6d7d941503601c2",
  "/images/venues/just-me-milano/just-me-milano-torre-branca-01.webp": "1c1c9eb9b48e9341",
  "/images/venues/magazzini-generali/magazzini-generali-interior-01.webp": "4d4d0f0f8e933335",
  "/images/venues/magazzini-generali/magazzini-generali-interior-02.webp": "c70f17969fb3270f",
  "/images/venues/magazzini-generali/magazzini-generali-interior-04.webp": "0f4d0f0f8e8e33a3",
  "/images/venues/magazzini-generali/magazzini-generali-interior-05.webp": "46642507858d8929",
  "/images/venues/magazzini-generali/magazzini-generali-interior-06.webp": "c7270b8b8b8d10b3",
  "/images/venues/magazzini-generali/magazzini-generali-interior-07.webp": "c3839a3cb63a8e3e",
  "/images/venues/mib-milano/mib-milano-interior-01.webp": "0d1d0d0c39393c09",
  "/images/venues/mib-milano/mib-milano-interior-05.webp": "0e1e46424a381c2e",
  "/images/venues/mib-milano/mib-milano-interior-06.webp": "c4f031a78f88b014",
  "/images/venues/mib-milano/mib-milano-interior-07.webp": "1f1b1b1b1b4d5c0e",
  "/images/venues/philipps-milano/philipps-milano-01.webp": "ecc4c4c8a0129b3e",
  "/images/venues/philipps-milano/philipps-milano-02.webp": "362e0f878f9d3c36",
  "/images/venues/philipps-milano/philipps-milano-03.webp": "13372b2a3ab3ae69",
  "/images/venues/philipps-milano/philipps-milano-04.webp": "f33f13177fe36242",
  "/images/venues/philipps-milano/philipps-milano-05.webp": "e6e3c6e414939989",
  "/images/venues/philipps-milano/philipps-milano-06.webp": "333707138796963e",
  "/images/venues/pineta-milano/pineta-milano-cena-01.webp": "e1e1e333672786d4",
  "/images/venues/pineta-milano/pineta-milano-interior-01.webp": "1f8fcfe555677b7f",
  "/images/venues/pineta-milano/pineta-milano-interior-02.webp": "062565646444cd6d",
  "/images/venues/pineta-milano/pineta-milano-interior-03.webp": "f0e1c1392a230783",
  "/images/venues/pineta-milano/pineta-milano-interior-04.webp": "1f4f170745039397",
  "/images/venues/pineta-milano/pineta-milano-interior-05.webp": "0f87c7efd253757b",
  "/images/venues/pineta-milano/pineta-milano-interior-06.webp": "0e4bc9c98989dadb",
  "/images/venues/pineta-milano/pineta-milano-interior-07.webp": "c1c37377c74706a4",
  "/images/venues/pineta-milano/pineta-milano-lounge-01.webp": "1f8d0f8b8e272f2f",
  "/images/venues/pineta-milano/pineta-milano-party-01.webp": "0f0f5fe5a5eefbbf",
  "/images/venues/play-club-milano/play-club-milano-interior-02.webp": "26243406074e3ccc",
  "/images/venues/play-club-milano/play-club-milano-interior-04.webp": "00236b6b696bd362",
  "/images/venues/play-club-milano/play-club-milano-interior-05.webp": "370f03074b0b3333",
  "/images/venues/play-club-milano/play-club-milano-interior-06.webp": "3332382b034b6f1f",
  "/images/venues/play-club-milano/play-club-milano-interior-07.webp": "0387c783993a8a1e",
  "/images/venues/repvblic-milano/repvblic-milano-interior-02.webp": "8d8b2706660d0d0f",
  "/images/venues/repvblic-milano/repvblic-milano-interior-03.webp": "93925782061556d4",
  "/images/venues/repvblic-milano/repvblic-milano-interior-05.webp": "010001d4f35397b0",
  "/images/venues/repvblic-milano/repvblic-milano-interior-06.webp": "848d2b27632e8e0e",
  "/images/venues/repvblic-milano/repvblic-milano-interior-07.webp": "99d94a8b03005353",
  "/images/venues/terrazza-21/terrazza-21-interior-01.webp": "80808c9ac68f0f07",
  "/images/venues/terrazza-21/terrazza-21-interior-02.webp": "1e261015116b4f4f",
  "/images/venues/terrazza-21/terrazza-21-interior-03.webp": "030c220245478f9c",
  "/images/venues/terrazza-21/terrazza-21-interior-04.webp": "1e241019d898e8ce",
  "/images/venues/terrazza-21/terrazza-21-interior-05.webp": "00828a8a83a7070f",
  "/images/venues/terrazza-21/terrazza-21-interior-06.webp": "3d2712121a48ed6d",
  "/images/venues/terrazza-21/terrazza-21-interior-07.webp": "270420214062c78f",
  "/images/venues/the-club-milano/the-club-milano-interior-01.webp": "ccccccdafadac2e2",
  "/images/venues/the-club-milano/the-club-milano-interior-02.webp": "8084ccb111959497",
  "/images/venues/the-club-milano/the-club-milano-interior-03.webp": "1883a71633aebae2",
  "/images/venues/the-club-milano/the-club-milano-interior-04.webp": "431f053d46773131",
  "/images/venues/the-club-milano/the-club-milano-interior-05.webp": "e6e6e6cdd1d9d1d1",
  "/images/venues/the-club-milano/the-club-milano-interior-06.webp": "8006c69018109a9a",
  "/images/venues/the-club-milano/the-club-milano-interior-07.webp": "0183a3033b3595b1",
  "/images/venues/volt-club-milano/volt-club-milano-interior-03.webp": "7c341e1e39181c1c",
  "/images/venues/volt-club-milano/volt-club-milano-interior-04.webp": "1186070fd3536363",
  "/images/venues/volt-club-milano/volt-club-milano-interior-05.webp": "8c060b06195a5a73",
  "/images/venues/volt-club-milano/volt-club-milano-interior-06.webp": "8c060b068949d933",
  "/images/venues/volt-club-milano/volt-club-milano-interior-07.webp": "7e3b9e1f292c0c1e",
  "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-04.webp": "070b12a8e898bcce",
  "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-05.webp": "feefef6fc5d7f77e",
  "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-06.webp": "00c0042c9c5c598a",
  "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-07.webp": "7001c3d3d6a4e95b",
  "/images/seo-events/master/voya-rooftop-nye-2027-07.webp": "0783830325593134",
  "/images/seo-events/master/voya-rooftop-nye-2027-08.webp": "70381823e1c40333",
  "/images/seo-events/master/voya-rooftop-nye-2027-09.webp": "e9a9b767eeebf6fe",
  "/images/seo-events/master/voya-rooftop-milan-sala-04.webp": "070b12a8e898bcce",
  "/images/seo-events/master/voya-rooftop-milan-20f-01.webp": "0000b4969e2c5c8a",
  "/images/seo-events/master/blue-note-milano-02.webp": "0e5e0c333182cf80",
  "/images/seo-events/master/vitaprive-01.webp": "cd87cee9c6438656",
  "/images/seo-events/master/hypeclub-02.webp": "3e1e03717192b386",
  "/images/seo-events/master/bobadilla-dalmine-02.webp": "1f17171f95981818",
  "/images/seo-events/master/bolgia-osio-sopra-02.webp": "128282808a622323",
  "/images/seo-events/master/super-club-milano-01.webp": "4f0f0e8eae2c2e0f",
  "/images/seo-events/master/super-club-milano-02.webp": "89c15151cdc7c3f6",
  "/images/seo-events/master/super-club-milano-03.webp": "3e3c3534290d0e0f",
  "/images/seo-events/master/super-club-milano-04.webp": "0f0f0ece4f5774f1",
  "/images/seo-events/master/tunnel-1.webp": "2000808011557265",
  "/images/seo-events/master/capodanno-justme-gatsby-01.webp": "0e1963e3191e1616",
  "/images/seo-events/master/capodanno-justme-gatsby-02.webp": "84d8189bcf0e0e0f",
  "/images/seo-events/master/capodanno-justme-gatsby-03.webp": "3a2f2c358999999e",
  "/images/seo-events/master/capodanno-justme-gatsby-04.webp": "848c8c071726351a",
};

const VENUE_PHOTO_CANDIDATES: Record<string, string[]> = {
  "radio-rooftop-bar-milano": [
    "/images/guides-editorial/radio-skyline-dusk.webp",
    "/images/venues/editorial/radio-rooftop-bar-milano.webp",
    "/images/seo-events/master/radio-rooftop-real-03.webp",
    "/images/seo-events/master/radio-rooftop-real-04.webp"
  ],
  "just-me-milano": [
    "/images/guides-editorial/just-me-pavilion.webp",
    "/images/guides-editorial/just-me-dancefloor.webp",
    "/images/guides-editorial/just-me-vip-table.webp",
    "/images/guides-editorial/just-me-exterior.webp",
    "/images/events-gallery/just-me-saturday/just-me-milano-torre-branca-saturday-night.webp",
    "/images/events-gallery/just-me-saturday/just-me-milano-aperitivo-buffet-saturday.webp",
    "/images/events-gallery/just-me-saturday/just-me-milano-dancefloor-saturday-night.webp",
    "/images/events-gallery/just-me-saturday/just-me-milano-lounge-saturday-night.webp",
    "/images/venues/just-me-milano/just-me-milano-aperitivo-01.webp",
    "/images/venues/just-me-milano/just-me-milano-buffet-01.webp",
    "/images/venues/just-me-milano/just-me-milano-cena-01.webp",
    "/images/venues/just-me-milano/just-me-milano-interior-01.webp",
    "/images/venues/just-me-milano/just-me-milano-interior-03.webp",
    "/images/venues/just-me-milano/just-me-milano-interior-04.webp",
    "/images/venues/just-me-milano/just-me-milano-interior-05.webp",
    "/images/venues/just-me-milano/just-me-milano-lounge-01.webp"
  ],
  "pineta-club-milano": [
    "/images/guides-editorial/pineta-dancefloor.webp",
    "/images/guides-editorial/pineta-vip.webp",
    "/images/events/curated/aperitivi-milano-pineta-scene-v2.webp",
    "/images/venues/pineta-milano/pineta-milano-cena-01.webp",
    "/images/venues/pineta-milano/pineta-milano-interior-03.webp",
    "/images/venues/pineta-milano/pineta-milano-party-01.webp"
  ],
  "voya-rooftop-milan": [
    "/images/guides-editorial/voya-rooftop-20f.webp",
    "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-04.webp",
    "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-05.webp",
    "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-06.webp",
    "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-07.webp",
    "/images/seo-events/master/voya-rooftop-milan-cucina-01.webp"
  ],
  "repvblic-milano": [
    "/images/guides-editorial/repvblic-club.webp",
    "/images/guides-editorial/repvblic-vip-lounge.webp",
    "/images/venues/repvblic-milano/repvblic-milano-interior-02.webp",
    "/images/venues/repvblic-milano/repvblic-milano-interior-03.webp",
    "/images/venues/repvblic-milano/repvblic-milano-interior-06.webp"
  ],
  "aria-club-milano": [
    "/images/guides-editorial/aria-garden.webp",
    "/images/guides-editorial/aria-dancefloor.webp",
    "/images/venues/aria-club-milano/aria-club-milano-bar-01.webp",
    "/images/venues/aria-club-milano/aria-club-milano-buffet-01.webp",
    "/images/venues/aria-club-milano/aria-club-milano-buffet-02.webp",
    "/images/venues/aria-club-milano/aria-club-milano-garden-01.webp",
    "/images/venues/aria-club-milano/aria-club-milano-interior-02.webp"
  ],
  "55-milano": [
    "/images/guides-editorial/fiftyfive-loft.webp",
    "/images/venues/55-milano/55-milano-friday-dinner-show-01.webp",
    "/images/venues/55-milano/55-milano-interior-01.webp",
    "/images/venues/55-milano/55-milano-interior-02.webp",
    "/images/venues/55-milano/55-milano-interior-03.webp",
    "/images/venues/55-milano/55-milano-interior-05.webp",
    "/images/venues/55-milano/55-milano-saturday-the-wall-01.webp",
    "/images/seo-events/master/fiftyfive-milano-interior-01.webp",
    "/images/seo-events/master/fiftyfive-milano-interior-07.webp",
    "/images/seo-events/master/fiftyfive-milano-lounge-01.webp"
  ],
  "11-clubroom": [
    "/images/venues/11-clubroom/11-clubroom-interior-01.webp",
    "/images/venues/11-clubroom/11-clubroom-interior-02.webp",
    "/images/venues/11-clubroom/11-clubroom-interior-03.webp",
    "/images/venues/11-clubroom/11-clubroom-interior-04.webp",
    "/images/venues/11-clubroom/11-clubroom-interior-05.webp",
    "/images/venues/11-clubroom/11-clubroom-interior-06.webp",
    "/images/venues/11-clubroom/11-clubroom-interior-07.webp"
  ],
  "11-clubroom-milano": [
    "/images/venues/11-clubroom/11-clubroom-interior-01.webp",
    "/images/venues/11-clubroom/11-clubroom-interior-02.webp",
    "/images/venues/11-clubroom/11-clubroom-interior-03.webp",
    "/images/venues/11-clubroom/11-clubroom-interior-04.webp",
    "/images/venues/11-clubroom/11-clubroom-interior-05.webp",
    "/images/venues/11-clubroom/11-clubroom-interior-06.webp",
    "/images/venues/11-clubroom/11-clubroom-interior-07.webp"
  ],
  "church-81": [
    "/images/venues/church-81/church-81-interior-01.webp",
    "/images/venues/church-81/church-81-interior-02.webp",
    "/images/venues/church-81/church-81-interior-03.webp",
    "/images/venues/church-81/church-81-interior-04.webp"
  ],
  "gattopardo-milano": [
    "/images/guides-editorial/gattopardo-nave.webp",
    "/images/venues/gattopardo/gattopardo-interior-01.webp",
    "/images/venues/gattopardo/gattopardo-interior-02.webp",
    "/images/venues/gattopardo/gattopardo-interior-03.webp",
    "/images/venues/gattopardo/gattopardo-interior-04.webp"
  ],
  "mib-milano": [
    "/images/venues/mib-milano/mib-milano-interior-01.webp",
    "/images/venues/mib-milano/mib-milano-interior-05.webp",
    "/images/venues/mib-milano/mib-milano-interior-06.webp",
    "/images/venues/mib-milano/mib-milano-interior-07.webp"
  ],
  "armani-prive-milano": [
    "/images/guides-editorial/armani-prive-lounge.webp",
    "/images/venues/armani-prive-milano/armani-prive-milano-interior-01.webp",
    "/images/venues/armani-prive-milano/armani-prive-milano-interior-02.webp",
    "/images/venues/armani-prive-milano/armani-prive-milano-interior-03.webp",
    "/images/venues/armani-prive-milano/armani-prive-milano-interior-04.webp"
  ],
  "hollywood-club-milano": [
    "/images/guides-editorial/hollywood-corso-como.webp",
    "/images/venues/hollywood/hollywood-interior-01.webp",
    "/images/venues/hollywood/hollywood-interior-02.webp",
    "/images/venues/hollywood/hollywood-interior-03.webp",
    "/images/venues/hollywood/hollywood-interior-04.webp"
  ],
  "hollywood-milano": [
    "/images/guides-editorial/hollywood-corso-como.webp",
    "/images/venues/hollywood/hollywood-interior-01.webp",
    "/images/venues/hollywood/hollywood-interior-02.webp",
    "/images/venues/hollywood/hollywood-interior-03.webp",
    "/images/venues/hollywood/hollywood-interior-04.webp"
  ],
  "the-club-milano": [
    "/images/guides-editorial/the-club-brera.webp",
    "/images/guides-editorial/the-club-vip-bottles.webp",
    "/images/guides-editorial/the-club-dancefloor.webp",
    "/images/guides-editorial/the-club-prive-console.webp",
    "/images/guides-editorial/the-club-lights.webp",
    "/images/venues/the-club-milano/the-club-milano-interior-01.webp",
    "/images/venues/the-club-milano/the-club-milano-interior-02.webp",
    "/images/venues/the-club-milano/the-club-milano-interior-03.webp",
    "/images/venues/the-club-milano/the-club-milano-interior-04.webp",
    "/images/venues/the-club-milano/the-club-milano-interior-05.webp",
    "/images/venues/the-club-milano/the-club-milano-interior-06.webp",
    "/images/venues/the-club-milano/the-club-milano-interior-07.webp"
  ],
  "philipps-milano": [
    "/images/guides-editorial/philipps-plein-chandeliers.webp",
    "/images/guides-editorial/philipps-plein-dinnershow.webp",
    "/images/guides-editorial/philipps-plein-monogram-bar.webp",
    "/images/guides-editorial/philipps-plein-bottle-parade.webp",
    "/images/guides-editorial/philipps-plein-mezzanine.webp",
    "/images/guides-editorial/philipps-plein-terrace-statue.webp"
  ],
  "ceresio-7": [
    "/images/guides-editorial/ceresio-pool-dusk.webp",
    "/images/venues/ceresio-7/ceresio-7-interior-01.webp",
    "/images/venues/ceresio-7/ceresio-7-interior-02.webp",
    "/images/venues/ceresio-7/ceresio-7-interior-03.webp"
  ],
  "terrazza-21": [
    "/images/guides-editorial/terrazza-duomo-skyline.webp",
    "/images/venues/terrazza-21/terrazza-21-interior-01.webp",
    "/images/venues/terrazza-21/terrazza-21-interior-02.webp",
    "/images/venues/terrazza-21/terrazza-21-interior-03.webp",
    "/images/venues/terrazza-21/terrazza-21-interior-04.webp"
  ],
  "magazzini-generali": [
    "/images/venues/magazzini-generali/magazzini-generali-interior-01.webp",
    "/images/venues/magazzini-generali/magazzini-generali-interior-02.webp",
    "/images/venues/magazzini-generali/magazzini-generali-interior-04.webp"
  ],
  "magazzini-generali-milano": [
    "/images/venues/magazzini-generali/magazzini-generali-interior-01.webp",
    "/images/venues/magazzini-generali/magazzini-generali-interior-02.webp",
    "/images/venues/magazzini-generali/magazzini-generali-interior-04.webp"
  ],
  "play-club-milano": [
    "/images/venues/play-club-milano/play-club-milano-interior-02.webp",
    "/images/venues/play-club-milano/play-club-milano-interior-04.webp",
    "/images/venues/play-club-milano/play-club-milano-interior-05.webp",
    "/images/venues/play-club-milano/play-club-milano-interior-06.webp",
    "/images/venues/play-club-milano/play-club-milano-interior-07.webp"
  ],
  "apollo-milano": [
    "/images/guides-editorial/apollo-navigli.webp",
    "/images/seo-events/master/apollo-milano-interior-01.webp",
    "/images/seo-events/master/apollo-milano-interior-02.webp",
    "/images/seo-events/master/apollo-milano-interior-03.webp",
    "/images/seo-events/master/apollo-milano-interior-04.webp"
  ],
  "carlsberg-ol": [
    "/images/seo-events/master/carlsberg-ol-01.webp",
    "/images/seo-events/master/carlsberg-ol-02.webp",
    "/images/seo-events/master/carlsberg-ol-03.webp",
    "/images/guides-editorial/carlsberg-ol-stage-candles.webp",
    "/images/seo-events/master/carlsberg-ol-04.webp"
  ],
  "bischeri-milano": [
    "/images/seo-events/master/bischeri-milano-03.webp",
    "/images/seo-events/master/bischeri-milano-02.webp",
    "/images/seo-events/master/bischeri-milano-04.webp"
  ],
  "blue-note-milano": [
    "/images/seo-events/master/blue-note-milano.webp",
    "/images/seo-events/master/blue-note-milano-02.webp"
  ]
};

const GLOBAL_EDITORIAL_FALLBACK_SRCS: string[] = [
  "/images/guides-editorial/apollo-navigli.webp",
  "/images/guides-editorial/aria-dancefloor.webp",
  "/images/guides-editorial/aria-garden.webp",
  "/images/guides-editorial/armani-prive-lounge.webp",
  "/images/guides-editorial/barchetta-como-dining.webp",
  "/images/guides-editorial/bischeri-dinner.webp",
  "/images/guides-editorial/bischeri-gala.webp",
  "/images/guides-editorial/carlsberg-ol-stage-candles.webp",
  "/images/guides-editorial/ceresio-pool-dusk.webp",
  "/images/guides-editorial/fiftyfive-loft.webp",
  "/images/guides-editorial/gate-neon.webp",
  "/images/guides-editorial/gattopardo-nave.webp",
  "/images/guides-editorial/hollywood-corso-como.webp",
  "/images/guides-editorial/just-me-dancefloor.webp",
  "/images/guides-editorial/just-me-exterior.webp",
  "/images/guides-editorial/just-me-pavilion.webp",
  "/images/guides-editorial/just-me-vip-table.webp",
  "/images/guides-editorial/palace-como-fireworks.webp",
  "/images/guides-editorial/pineta-dancefloor.webp",
  "/images/guides-editorial/pineta-vip.webp",
  "/images/guides-editorial/radio-skyline-dusk.webp",
  "/images/guides-editorial/repvblic-club.webp",
  "/images/guides-editorial/repvblic-vip-lounge.webp",
  "/images/guides-editorial/terme-villa-gala.webp",
  "/images/guides-editorial/terminus-como-lake.webp",
  "/images/guides-editorial/the-club-brera.webp",
  "/images/guides-editorial/tom-milano-dinner.webp",
  "/images/guides-editorial/voya-rooftop-20f.webp",
  "/images/venues/editorial/01-milano-nightclubs-rooftops.webp",
  "/images/venues/editorial/02-milano-vip-tables-bottle-service.webp",
  "/images/venues/editorial/03-milano-dress-code-door-policy.webp",
  "/images/venues/editorial/04-milano-nightlife-districts-map.webp",
  "/images/venues/editorial/05-milano-hinterland-monza-lombardia.webp",
  "/images/venues/editorial/amnesia-milano.webp",
  "/images/venues/editorial/innocenti-evasioni-terrazza-triennale.webp",
  "/images/venues/editorial/radio-rooftop-bar-milano.webp",
  "/images/venues/editorial/ristorante-torre-milano.webp",
  "/images/venues/editorial/super-club-milano.webp",
  "/images/venues/editorial/terrazza-aperol-milano.webp",
  "/images/venues/editorial/terrazza-gallia-milano.webp",
  "/images/venues/editorial/the-roof-milano.webp",
  "/images/events-gallery/just-me-saturday/just-me-milano-torre-branca-saturday-night.webp",
  "/images/events-gallery/just-me-saturday/just-me-milano-aperitivo-buffet-saturday.webp",
  "/images/events-gallery/just-me-saturday/just-me-milano-dancefloor-saturday-night.webp",
  "/images/events-gallery/just-me-saturday/just-me-milano-lounge-saturday-night.webp",
  "/images/venues/just-me-milano/just-me-milano-aperitivo-01.webp",
  "/images/venues/just-me-milano/just-me-milano-buffet-01.webp",
  "/images/venues/just-me-milano/just-me-milano-cena-01.webp",
  "/images/venues/just-me-milano/just-me-milano-interior-01.webp",
  "/images/venues/just-me-milano/just-me-milano-interior-04.webp",
  "/images/venues/just-me-milano/just-me-milano-lounge-01.webp",
  "/images/events/curated/aperitivi-milano-pineta-scene-v2.webp",
  "/images/venues/pineta-milano/pineta-milano-cena-01.webp",
  "/images/venues/pineta-milano/pineta-milano-interior-03.webp",
  "/images/venues/pineta-milano/pineta-milano-party-01.webp",
  "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-04.webp",
  "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-05.webp",
  "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-06.webp",
  "/images/venues/repvblic-milano/repvblic-milano-interior-02.webp",
  "/images/venues/repvblic-milano/repvblic-milano-interior-03.webp",
  "/images/venues/repvblic-milano/repvblic-milano-interior-06.webp",
  "/images/venues/aria-club-milano/aria-club-milano-bar-01.webp",
  "/images/venues/aria-club-milano/aria-club-milano-buffet-01.webp",
  "/images/venues/aria-club-milano/aria-club-milano-buffet-02.webp",
  "/images/venues/aria-club-milano/aria-club-milano-garden-01.webp",
  "/images/venues/aria-club-milano/aria-club-milano-interior-02.webp",
  "/images/venues/55-milano/55-milano-friday-dinner-show-01.webp",
  "/images/venues/55-milano/55-milano-interior-01.webp",
  "/images/venues/55-milano/55-milano-interior-02.webp",
  "/images/venues/55-milano/55-milano-interior-03.webp",
  "/images/venues/55-milano/55-milano-interior-05.webp",
  "/images/venues/55-milano/55-milano-saturday-the-wall-01.webp",
  "/images/seo-events/master/fiftyfive-milano-interior-01.webp",
  "/images/seo-events/master/fiftyfive-milano-interior-07.webp",
  "/images/seo-events/master/fiftyfive-milano-lounge-01.webp",
  "/images/venues/11-clubroom/11-clubroom-interior-01.webp",
  "/images/venues/11-clubroom/11-clubroom-interior-02.webp",
  "/images/venues/11-clubroom/11-clubroom-interior-03.webp",
  "/images/venues/11-clubroom/11-clubroom-interior-04.webp",
  "/images/venues/11-clubroom/11-clubroom-interior-05.webp",
  "/images/venues/11-clubroom/11-clubroom-interior-06.webp",
  "/images/venues/11-clubroom/11-clubroom-interior-07.webp",
  "/images/venues/church-81/church-81-interior-01.webp",
  "/images/venues/church-81/church-81-interior-02.webp",
  "/images/venues/church-81/church-81-interior-03.webp",
  "/images/venues/church-81/church-81-interior-04.webp",
  "/images/venues/gattopardo/gattopardo-interior-01.webp",
  "/images/venues/gattopardo/gattopardo-interior-02.webp",
  "/images/venues/gattopardo/gattopardo-interior-03.webp",
  "/images/venues/gattopardo/gattopardo-interior-04.webp",
  "/images/venues/mib-milano/mib-milano-interior-01.webp",
  "/images/venues/mib-milano/mib-milano-interior-05.webp",
  "/images/venues/mib-milano/mib-milano-interior-06.webp",
  "/images/venues/mib-milano/mib-milano-interior-07.webp",
  "/images/venues/armani-prive-milano/armani-prive-milano-interior-01.webp",
  "/images/venues/armani-prive-milano/armani-prive-milano-interior-02.webp",
  "/images/venues/armani-prive-milano/armani-prive-milano-interior-03.webp",
  "/images/venues/armani-prive-milano/armani-prive-milano-interior-04.webp",
  "/images/venues/hollywood/hollywood-interior-01.webp",
  "/images/venues/hollywood/hollywood-interior-02.webp",
  "/images/venues/hollywood/hollywood-interior-03.webp",
  "/images/venues/hollywood/hollywood-interior-04.webp",
  "/images/venues/the-club-milano/the-club-milano-interior-01.webp",
  "/images/venues/the-club-milano/the-club-milano-interior-02.webp",
  "/images/venues/the-club-milano/the-club-milano-interior-03.webp",
  "/images/venues/the-club-milano/the-club-milano-interior-04.webp",
  "/images/venues/the-club-milano/the-club-milano-interior-05.webp",
  "/images/venues/the-club-milano/the-club-milano-interior-06.webp",
  "/images/venues/the-club-milano/the-club-milano-interior-07.webp",
  "/images/venues/ceresio-7/ceresio-7-interior-01.webp",
  "/images/venues/ceresio-7/ceresio-7-interior-02.webp",
  "/images/venues/ceresio-7/ceresio-7-interior-03.webp",
  "/images/venues/magazzini-generali/magazzini-generali-interior-01.webp",
  "/images/venues/magazzini-generali/magazzini-generali-interior-02.webp",
  "/images/venues/magazzini-generali/magazzini-generali-interior-04.webp",
  "/images/venues/play-club-milano/play-club-milano-interior-02.webp",
  "/images/venues/play-club-milano/play-club-milano-interior-04.webp",
  "/images/venues/play-club-milano/play-club-milano-interior-05.webp",
  "/images/venues/play-club-milano/play-club-milano-interior-06.webp",
  "/images/venues/play-club-milano/play-club-milano-interior-07.webp",
  "/images/seo-events/master/apollo-milano-interior-01.webp",
  "/images/seo-events/master/apollo-milano-interior-02.webp",
  "/images/seo-events/master/apollo-milano-interior-03.webp",
  "/images/seo-events/master/apollo-milano-interior-04.webp",
  "/images/seo-events/master/carlsberg-ol-01.webp",
  "/images/seo-events/master/carlsberg-ol-02.webp",
  "/images/seo-events/master/carlsberg-ol-03.webp",
  "/images/seo-events/master/carlsberg-ol-04.webp",
  "/images/seo-events/master/fabrique-milano.webp",
  "/images/seo-events/master/alcatraz-milano.webp",
  "/images/seo-events/master/base-milano.webp",
  "/images/seo-events/master/blue-note-milano.webp",
  "/images/seo-events/master/the-dome-milano.webp"
];

const NIBBLE_POPCOUNT = [0, 1, 1, 2, 1, 2, 2, 3, 1, 2, 2, 3, 2, 3, 3, 4];

function hammingHex64(a: string, b: string): number {
  if (a.length !== 16 || b.length !== 16) return 64;
  let dist = 0;
  for (let i = 0; i < 16; i++) {
    const na = Number.parseInt(a[i], 16);
    const nb = Number.parseInt(b[i], 16);
    dist += NIBBLE_POPCOUNT[(na ^ nb) & 0xf];
  }
  return dist;
}

class PerceptualPageTracker {
  private usedSrcs = new Set<string>();
  private usedHashes: string[] = [];

  canUse(src: string): boolean {
    if (!src || this.usedSrcs.has(src)) return false;
    const dh = IMAGE_DHASH_64[src];
    if (dh) {
      for (const prev of this.usedHashes) {
        if (hammingHex64(dh, prev) < 7) return false;
      }
    }
    return true;
  }

  mark(src: string): void {
    if (!src) return;
    this.usedSrcs.add(src);
    const dh = IMAGE_DHASH_64[src];
    if (dh) this.usedHashes.push(dh);
  }

  takeFirst(candidates: string[]): string | null {
    for (const c of candidates) {
      if (this.canUse(c)) {
        this.mark(c);
        return c;
      }
    }
    return null;
  }
}

function plate(src: string, caption: string, district: string): EditorialPlate {
  return { src, caption, district };
}

const CAPTION_BY_SRC: Record<string, { caption: string; district: string }> = {
  '/images/guides-editorial/just-me-pavilion.webp': { caption: 'Just Me Milano · Cupola Italo Rota', district: 'Parco Sempione · Torre Branca' },
  '/images/guides-editorial/just-me-dancefloor.webp': { caption: 'Just Me Milano · Main Dancefloor', district: 'Viale Luigi Camoens 2' },
  '/images/guides-editorial/just-me-vip-table.webp': { caption: 'Just Me Milano · Tavoli VIP Privé', district: '100% Minimum Spend' },
  '/images/guides-editorial/just-me-exterior.webp': { caption: 'Just Me Milano · Ingresso Torre Branca', district: 'Parco Sempione' },
  '/images/events-gallery/just-me-saturday/just-me-milano-torre-branca-saturday-night.webp': { caption: 'Just Me Milano · Notte sotto la Torre Branca', district: 'Parco Sempione' },
  '/images/guides-editorial/pineta-dancefloor.webp': { caption: 'Pineta Milano · Main Room & Urban Room', district: 'M5 Cenisio / Porta Garibaldi' },
  '/images/guides-editorial/pineta-vip.webp': { caption: 'Pineta Milano · Champagne & VIP Privé', district: 'Via Messina 38' },
  '/images/events/curated/aperitivi-milano-pineta-scene-v2.webp': { caption: 'Pineta Milano · Royal Buffet & Lounge', district: 'Via Messina 38' },
  '/images/seo-events/master/voya-rooftop-nye-2027-01.webp': { caption: 'Voya Rooftop · Salotti Panoramici 20° Piano & Fuochi', district: 'Viale Achille Papa 30 · Portello / CityLife' },
  '/images/seo-events/master/voya-rooftop-nye-2027-02.webp': { caption: 'Voya Rooftop · Sala Cenone di Capodanno Vista CityLife', district: '20° Piano · 85m di Altezza' },
  '/images/seo-events/master/voya-rooftop-nye-2027-03.webp': { caption: 'Voya Rooftop · Salotto VIP Bon Voyage & Brindisi Gala', district: 'Viale Achille Papa 30 · Milano' },
  '/images/seo-events/master/voya-rooftop-nye-2027-04.webp': { caption: 'Voya Rooftop · Cocktail Bar, Mocktail Pairing & DJ Set', district: '20° Piano · 20:00 - 05:00' },
  '/images/seo-events/master/voya-rooftop-nye-2027-05.webp': { caption: 'Voya Rooftop · Vista Panoramica 360° Torri CityLife', district: '85 Metri sullo Skyline di Milano' },
  '/images/seo-events/master/voya-rooftop-nye-2027-06.webp': { caption: 'Voya Rooftop · Cocktail Bar Champagne & Mixology Gala', district: '20° Piano · 20:00 - 05:00' },
  '/images/seo-events/master/voya-rooftop-nye-2027-07.webp': { caption: 'Voya Rooftop · Salotto Amber Lounge & Party DJ Set', district: 'Viale Achille Papa 30 · Portello' },
  '/images/seo-events/master/voya-rooftop-nye-2027-08.webp': { caption: 'Voya Rooftop · Ala Panoramica Cenone & Fuochi di Mezzanotte', district: '85 Metri sullo Skyline di Milano' },
  '/images/seo-events/master/voya-rooftop-nye-2027-09.webp': { caption: 'Voya Rooftop · Alta Cucina Certificata 6 Portate & Champagne', district: 'Brigata Executive · Ingredienti Certificati' },
  '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-04.webp': { caption: 'Voya Rooftop · Lounge Panoramica Vista Torri CityLife', district: '20° Piano · Portello / CityLife' },
  '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-05.webp': { caption: 'Voya Rooftop · Tavolata Vetrata 20° Piano al Crepuscolo', district: 'Viale Achille Papa 30 · Milano' },
  '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-06.webp': { caption: 'Voya Rooftop · Sala Ristorante & Banquette in Velluto', district: '20° Piano · 85m di Altezza' },
  '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-07.webp': { caption: 'Voya Rooftop · Signature Cocktail Bar & Specchio VOYA', district: 'Viale Achille Papa 30 · M5 Portello' },
  '/images/guides-editorial/voya-rooftop-20f.webp': { caption: 'Voya Rooftop · 20° Piano Skyline (85m)', district: 'Viale Achille Papa 30 · Portello' },
  '/images/guides-editorial/loolapaloosa-corso-como.webp': { caption: 'Loolapaloosa Milano · Corso Como', district: 'Corso Como · Porta Garibaldi' },
  '/images/guides-editorial/repvblic-club.webp': { caption: 'REPVBLIC Milano · Main Dancefloor', district: 'Piazza della Repubblica 12' },
  '/images/guides-editorial/repvblic-vip-lounge.webp': { caption: 'REPVBLIC Milano · Salotto VIP & Bottle Service', district: 'M3 Repubblica · Porta Nuova' },
  '/images/seo-events/master/carlsberg-ol-01.webp': { caption: 'Carlsberg Øl Milano · Volte Storiche in Mattoni', district: 'Bastioni di Porta Nuova 9' },
  '/images/seo-events/master/carlsberg-ol-02.webp': { caption: 'Carlsberg Øl Milano · Sala Cenone Conviviale', district: 'Porta Nuova / Corso Como' },
  '/images/seo-events/master/carlsberg-ol-03.webp': { caption: 'Carlsberg Øl Milano · Tavola a Lume di Candela', district: 'Bastioni di Porta Nuova 9' },
  '/images/guides-editorial/carlsberg-ol-stage-candles.webp': { caption: 'Carlsberg Øl Milano · Calici & Cena Cantata', district: 'Bastioni di Porta Nuova 9' },
  '/images/seo-events/master/carlsberg-ol-04.webp': { caption: 'Carlsberg Øl Milano · Corte Storica Porta Nuova', district: 'M2 Moscova / Garibaldi' },
  '/images/guides-editorial/gattopardo-nave.webp': { caption: 'Il Gattopardo Milano · Navata Monumentale 1901', district: 'Via Piero della Francesca 47' },
  '/images/guides-editorial/aria-garden.webp': { caption: 'Aria Club Milano · Arena Parco San Siro', district: 'Piazzale dello Sport 14' },
  '/images/guides-editorial/aria-dancefloor.webp': { caption: 'Aria Club Milano · Main Stage & Consolle', district: 'San Siro' },
  '/images/guides-editorial/fiftyfive-loft.webp': { caption: '55 Milano · Loft Industriale 1.000 mq', district: 'Via Piero della Francesca 55' },
  '/images/guides-editorial/bischeri-gala.webp': { caption: 'Gala Dinner Show & Cena Cantata', district: 'Milano Partner Network' },
  '/images/guides-editorial/bischeri-dinner.webp': { caption: 'Confronto Dinner Show & Tavolo Riservato', district: 'Milano Partner Network' },
  '/images/guides-editorial/tom-milano-dinner.webp': { caption: 'TOM. The Ordinary Market · Bistro & DJ Set', district: 'Darsena / Ticinese' },
  '/images/guides-editorial/gate-neon.webp': { caption: 'Gate Milano · Reggaeton, Urban & Clubbing', district: 'Isola / Scalo Farini' },
  '/images/guides-editorial/apollo-navigli.webp': { caption: 'Apollo Club Milano · Groove & Live Club', district: 'Navigli' },
  '/images/guides-editorial/hollywood-corso-como.webp': { caption: 'Hollywood Milano · Corso Como 15', district: 'Porta Garibaldi' },
  '/images/guides-editorial/the-club-brera.webp': { caption: 'The Club Milano · Corso Garibaldi 97', district: 'Brera / Moscova' },
  '/images/guides-editorial/the-club-vip-bottles.webp': { caption: 'The Club Milano · Tavoli VIP & Bottle Service', district: 'Corso Garibaldi 97' },
  '/images/guides-editorial/the-club-dancefloor.webp': { caption: 'The Club Milano · Main Dancefloor', district: 'Brera / M2 Moscova' },
  '/images/guides-editorial/the-club-prive-console.webp': { caption: 'The Club Milano · Privé Lato Consolle', district: 'Corso Garibaldi 97' },
  '/images/guides-editorial/the-club-lights.webp': { caption: 'The Club Milano · Light Show & Arena', district: 'Brera / Corso Como' },
  '/images/guides-editorial/philipps-plein-chandeliers.webp': { caption: "Philipp's Milano · The Plein Hotel Crystal Hall", district: 'Via Daniele Manin 21' },
  '/images/guides-editorial/philipps-plein-dinnershow.webp': { caption: "Philipp's Milano · The Philipp's Show & Fine Dining", district: 'Palazzo Melzi d’Eril' },
  '/images/guides-editorial/philipps-plein-monogram-bar.webp': { caption: "Philipp's Milano · Couture Monogram Cocktail Bar", district: 'Porta Nuova / Turati' },
  '/images/guides-editorial/philipps-plein-bottle-parade.webp': { caption: "Philipp's Milano · Privé VIP & Bottle Parade", district: 'Via Daniele Manin 21' },
  '/images/guides-editorial/philipps-plein-mezzanine.webp': { caption: "Philipp's Milano · Velvet Salon & Mezzanine", district: 'The Plein Hotel' },
  '/images/guides-editorial/philipps-plein-terrace-statue.webp': { caption: "Philipp's Milano · Corte & Terrazza Monumentale", district: 'Giardini Indro Montanelli' },
  '/images/guides-editorial/armani-prive-lounge.webp': { caption: 'Armani/Privé · Boutique Club Quadrilatero', district: 'Via Gastone Pisoni 1' },
  '/images/guides-editorial/ceresio-pool-dusk.webp': { caption: 'Ceresio 7 · Rooftop & Piscine Panoramica', district: 'Porta Volta / Isola' },
  '/images/guides-editorial/terrazza-duomo-skyline.webp': { caption: 'Terrazza Duomo 21 · Vista Guglie', district: 'Piazza del Duomo' },
  '/images/guides-editorial/radio-skyline-dusk.webp': { caption: 'Radio Rooftop · Skyline Porta Nuova', district: 'Via Marco Polo 18' },
  '/images/venues/editorial/radio-rooftop-bar-milano.webp': { caption: 'Radio Rooftop Milan · Terrazza 10° Piano ME Il Duca', district: 'Via Marco Polo 18 · M3 Repubblica' },
  '/images/seo-events/master/radio-rooftop-real-03.webp': { caption: 'Radio Rooftop · Lounge Panoramica & Cocktail Bar', district: 'Porta Nuova / Repubblica' },
  '/images/seo-events/master/radio-rooftop-real-04.webp': { caption: 'Radio Rooftop · Vista Grattacieli & Tapas Fusion', district: 'ME Milan Il Duca · 10° Piano' },
  '/images/seo-events/master/capodanno-villa-castello-flow-01.webp': { caption: 'Villa Fenaroli Palace Hotel · Gran Cenone Storico', district: 'Rezzato · Brescia / Franciacorta' },
  '/images/seo-events/master/blue-note-milano.webp': { caption: 'Palcoscenico & Gala Live a Milano', district: 'Isola / Centro Storico' },
  '/images/seo-events/master/super-club-milano.webp': { caption: 'Super Club Milano · Void Acoustics & Light Show', district: 'Via Tortona 27 · Navigli / Tortona' },
  '/images/seo-events/master/amnesia-milano.webp': { caption: 'Amnesia Milano · Main Room Techno & Tech-House', district: 'Via Alfonso Gatto 14 · M4 Repetti' },
  '/images/guides-editorial/terme-villa-gala.webp': { caption: 'QC Terme & Dimore Storiche Lombarde', district: 'Milano / San Pellegrino' },
  '/images/guides-editorial/terminus-como-lake.webp': { caption: 'Albergo Terminus · Veranda sul Lago di Como', district: 'Lungo Lario Trieste' },
  '/images/guides-editorial/barchetta-como-dining.webp': { caption: 'Hotel Barchetta Excelsior · Cenone Vista Lago', district: 'Piazza Cavour 1, Como' },
  '/images/guides-editorial/palace-como-fireworks.webp': { caption: 'Capodanno sul Lago · Fuochi & Gran Galà', district: 'Como & Garda' },
  '/images/venues/editorial/03-milano-dress-code-door-policy.webp': { caption: 'Dress Code & Selezione Ingresso Milano', district: 'Guida Concierge' },
  '/images/venues/editorial/05-milano-hinterland-monza-lombardia.webp': { caption: 'Monza, Brianza & Gran Gala in Autodromo', district: 'Parco di Monza · Lombardia' },
  '/images/seo-events/master/voya-rooftop-milan-cucina-01.webp': { caption: 'Voya Rooftop · Fine Dining 6 Portate Vista Skyline', district: '20° Piano · Portello / CityLife' },
  '/images/seo-events/master/tocqueville-13-04.webp': { caption: 'Tocqueville 13 · Dancefloor & Social Lounge', district: 'Via Alessio di Tocqueville 13 · Corso Como' },
  '/images/seo-events/master/bobino-milano-cena-01.webp': { caption: 'Bobino Milano · Sala Dinner & Convivial Lounge', district: 'Piazzale Stazione Genova 4 · Navigli' },
  '/images/seo-events/master/bobino-milano-live-01.webp': { caption: 'Bobino Milano · Live Stage & Dinner Show', district: 'Porta Genova · Navigli' },
  '/images/seo-events/master/bobino-milano-party-01.webp': { caption: 'Bobino Milano · Dancefloor & After-Dinner Party', district: 'Porta Genova · Navigli' },
  '/images/seo-events/master/chalet-dei-rododendri-bormio-01.webp': { caption: 'Chalet dei Rododendri · Cenone Romantico in Quota', district: 'Bormio · Alta Valtellina' },
  '/images/seo-events/master/mib-milano-interior-01.webp': { caption: 'MIB Milano · Main Hall & Royal Buffet', district: 'Via Gaetano Negri 10 · Piazza Affari' },
  '/images/seo-events/master/bischeri-milano-02.webp': { caption: 'I Bischeri Milano · Sala Cena Cantata & Tavolate', district: 'Viale Gorizia 8 · Darsena / Navigli' },
  '/images/seo-events/master/bischeri-milano-03.webp': { caption: 'I Bischeri Milano · Gran Cenone & Music Dinner Show', district: 'Viale Gorizia 8 · Darsena / Navigli' },
  '/images/seo-events/master/bischeri-milano-04.webp': { caption: 'I Bischeri Milano · Cantina Vini & Party DJ Set', district: 'Darsena · Navigli Milano' },
  '/images/seo-events/master/blue-note-milano-02.webp': { caption: 'Blue Note Milano · Live Stage & Jazz Club Isola', district: 'Via Pietro Borsieri 37 · Isola' },
  '/images/seo-events/master/vitaprive-01.webp': { caption: 'VITA Privé Brescia · Dinner Show & VIP Club', district: 'Piazzale Arnaldo · Brescia' },
  '/images/seo-events/master/capogiro-01.webp': { caption: 'Capogiro Joyclub · Main Room & Privé', district: 'Curno · Bergamo' },
  '/images/seo-events/master/capogiro-02.webp': { caption: 'Capogiro Joyclub · Cena Spettacolo & Dancefloor', district: 'Curno · Bergamo' },
  '/images/seo-events/master/capogiro-03.webp': { caption: 'Capogiro Joyclub · Tavoli VIP & Bottle Service', district: 'Curno · Bergamo' },
  '/images/seo-events/master/capogiro-04.webp': { caption: 'Capogiro Joyclub · Light Show & Console', district: 'Curno · Bergamo' },
  '/images/seo-events/master/hypeclub-02.webp': { caption: 'Hype Club · Arena & VIP Tables', district: 'Cortenuova · Bergamo' },
  '/images/seo-events/master/bobadilla-dalmine-02.webp': { caption: 'Bobadilla Feeling Club · Gala Dinner & Club', district: 'Dalmine · Bergamo A4' },
  '/images/seo-events/master/bolgia-osio-sopra-02.webp': { caption: 'Bolgia · Main Electronic Arena & Sound System', district: 'Osio Sopra · Bergamo A4' },
  '/images/seo-events/master/super-club-milano-01.webp': { caption: 'Superclub Milano · Void Acoustics & Main Room', district: 'Via Tortona 27 · Tortona Design District' },
  '/images/seo-events/master/super-club-milano-02.webp': { caption: 'Superclub Milano · Light Architecture & Console', district: 'Via Tortona 27 · Milano' },
  '/images/seo-events/master/super-club-milano-03.webp': { caption: 'Superclub Milano · Dancefloor & Underground Sound', district: 'Tortona / Porta Genova · M2' },
  '/images/seo-events/master/super-club-milano-04.webp': { caption: 'Superclub Milano · VIP Booth & Late-Night Set', district: 'Via Tortona 27 · Milano' },
  '/images/seo-events/master/tunnel-1.webp': { caption: 'Tunnel Club Milano · Historic Stone Vaults & Techno', district: 'Via Giovanni Battista Sammartini 30 · Centrale' },
  '/images/seo-events/master/capodanno-justme-milano-torre-branca.webp': { caption: 'Just Me Milano · The Great Gatsby NYE Gala & Torre Branca', district: 'Viale Luigi Camoens 2 · Parco Sempione' },
  '/images/seo-events/master/capodanno-justme-gatsby-01.webp': { caption: 'Just Me Milano · Cupola Italo Rota & Gran Cenone Gatsby', district: 'Viale Luigi Camoens 2 · Parco Sempione' },
  '/images/seo-events/master/capodanno-justme-gatsby-02.webp': { caption: 'Just Me Milano · Tavoli VIP Privé & Bottle Service', district: 'Torre Branca · Parco Sempione' },
  '/images/seo-events/master/capodanno-justme-gatsby-03.webp': { caption: 'Just Me Milano · Main Stage & Consolle', district: 'Viale Luigi Camoens 2 · Milano' },
  '/images/seo-events/master/capodanno-justme-gatsby-04.webp': { caption: 'Just Me Milano · Gala Dinner Show & Brindisi Gala', district: 'Parco Sempione · Torre Branca' },
  '/images/pillars/intent-international-02.webp': { caption: 'International Guests & VIP Nightlife Milan', district: 'Sempione · CityLife · Porta Nuova' },
  '/images/pillars/intent-21plus-02.webp': { caption: "Serate & Capodanno 30enni · Just Me & Philipp's", district: 'Parco Sempione · Via Daniele Manin 21' },
  '/images/pillars/concierge-hero.webp': { caption: 'Conciergerie Privata Super Partes · Nightlife Milan', district: 'Consulenza Imparziale Orientata al Cliente' },
  '/images/pillars/concierge-01.webp': { caption: 'Private Advisory Desk & Piantine Tavoli VIP', district: 'Selezione Super Partes su 40+ Locali' },
  '/images/pillars/concierge-03.webp': { caption: 'Accoglienza Dedicata & Fast-Track Ingresso Riservato', district: 'Nightlife Milan Private Concierge' },
  '/images/pillars/concierge-04.webp': { caption: 'Coordinamento Cene di Gala, Rooftop & Privé', district: 'Milano · CityLife · Porta Nuova · Sempione' },
  '/images/pillars/concierge-05.webp': { caption: 'Logistica NCC, Sicurezza & Ospitalità Internazionale', district: 'Milano Centro · Linate M4 · Malpensa' },
};

const PLATE_PHRASE_35: Record<LocaleCode, {
  dancefloor: string;
  vipTables: string;
  minSpend: string;
  towerEntry: string;
  twoRooms: string;
  bottleService: string;
  partnerNet: string;
  conciergeDesk: string;
  lombardyLakes: string;
  floor20: string;
  skyline85m: string;
  dinnerShow: string;
  cocktailBar: string;
  crystalHall: string;
  terraceCourt: string;
}> = {
  it: { dancefloor: 'Pista Principale', vipTables: 'Tavoli VIP Privé', minSpend: '100% Credito Bottiglie', towerEntry: 'Ingresso Torre Branca', twoRooms: 'Sala Principale e Sala Urban', bottleService: 'Servizio Bottiglie', partnerNet: 'Rete Locali Milano', conciergeDesk: 'Concierge Privato', lombardyLakes: 'Lombardia e Lago di Como', floor20: '20° Piano', skyline85m: '85 Metri sullo Skyline', dinnerShow: 'Cena Spettacolo', cocktailBar: 'Cocktail Bar', crystalHall: 'Salone dei Cristalli', terraceCourt: 'Corte e Terrazza Monumentale' },
  en: { dancefloor: 'Main Dancefloor', vipTables: 'VIP Privé Tables', minSpend: '100% Bottle Credit', towerEntry: 'Torre Branca Entrance', twoRooms: 'Main Room & Urban Room', bottleService: 'Bottle Service', partnerNet: 'Milan Venue Network', conciergeDesk: 'Private Concierge', lombardyLakes: 'Lombardy & Lake Como', floor20: '20th Floor', skyline85m: '85m Above the Skyline', dinnerShow: 'Dinner Show', cocktailBar: 'Cocktail Bar', crystalHall: 'Crystal Hall', terraceCourt: 'Monumental Courtyard & Terrace' },
  es: { dancefloor: 'Pista Principal', vipTables: 'Mesas VIP Privé', minSpend: '100% Crédito en Botellas', towerEntry: 'Entrada Torre Branca', twoRooms: 'Sala Principal y Sala Urban', bottleService: 'Servicio de Botellas', partnerNet: 'Red de Locales Milán', conciergeDesk: 'Conserjería Privada', lombardyLakes: 'Lombardía y Lago de Como', floor20: 'Planta 20', skyline85m: '85 m sobre Milán', dinnerShow: 'Cena Espectáculo', cocktailBar: 'Coctelería', crystalHall: 'Salón de Cristal', terraceCourt: 'Patio y Terraza Monumental' },
  fr: { dancefloor: 'Piste Principale', vipTables: 'Tables VIP Privé', minSpend: '100 % Crédit Bouteilles', towerEntry: 'Entrée Torre Branca', twoRooms: 'Salle Principale et Salle Urbaine', bottleService: 'Service Bouteilles', partnerNet: 'Sélection Adresses Milan', conciergeDesk: 'Conciergerie Privée', lombardyLakes: 'Lombardie et Lac de Côme', floor20: '20e Étage', skyline85m: '85 m au-dessus de Milan', dinnerShow: 'Dîner-Spectacle', cocktailBar: 'Bar à Cocktails', crystalHall: 'Salon de Cristal', terraceCourt: 'Cour et Terrasse Monumentale' },
  de: { dancefloor: 'Haupttanzfläche', vipTables: 'VIP-Privé-Tische', minSpend: '100 % Flaschenguthaben', towerEntry: 'Eingang Torre Branca', twoRooms: 'Hauptsaal & Urban-Saal', bottleService: 'Flaschenservice', partnerNet: 'Ausgewählte Adressen Mailand', conciergeDesk: 'Privater Concierge', lombardyLakes: 'Lombardei & Comer See', floor20: '20. Etage', skyline85m: '85 m über Mailand', dinnerShow: 'Galadinner & Show', cocktailBar: 'Cocktailbar', crystalHall: 'Kristallsaal', terraceCourt: 'Innenhof & Terrasse' },
  pt: { dancefloor: 'Pista Principal', vipTables: 'Mesas VIP Privé', minSpend: '100% Crédito em Garrafas', towerEntry: 'Entrada Torre Branca', twoRooms: 'Sala Principal e Sala Urban', bottleService: 'Serviço de Garrafas', partnerNet: 'Seleção de Locais Milão', conciergeDesk: 'Concierge Privado', lombardyLakes: 'Lombardia e Lago de Como', floor20: '20.º Andar', skyline85m: '85 m sobre Milão', dinnerShow: 'Jantar Espetáculo', cocktailBar: 'Bar de Coquetéis', crystalHall: 'Salão de Cristal', terraceCourt: 'Pátio e Terraço Monumental' },
  nl: { dancefloor: 'Hoofddansvloer', vipTables: 'VIP Privé-tafels', minSpend: '100% Flessentegoed', towerEntry: 'Ingang Torre Branca', twoRooms: 'Hoofdzaal & Urban-zaal', bottleService: 'Flessenservice', partnerNet: 'Locatieselectie Milaan', conciergeDesk: 'Privéconciërge', lombardyLakes: 'Lombardije & Comomeer', floor20: '20e Verdieping', skyline85m: '85 m boven Milaan', dinnerShow: 'Galadiner & Show', cocktailBar: 'Cocktailbar', crystalHall: 'Kristalzaal', terraceCourt: 'Binnenplaats & Terras' },
  ru: { dancefloor: 'Главный танцпол', vipTables: 'VIP-столы в ложе', minSpend: '100% депозит на напитки', towerEntry: 'Вход у Torre Branca', twoRooms: 'Главный и урбан-зал', bottleService: 'Обслуживание столов', partnerNet: 'Клубы и рестораны Милана', conciergeDesk: 'Частный консьерж', lombardyLakes: 'Ломбардия и озеро Комо', floor20: '20-й этаж', skyline85m: 'Высота 85 метров', dinnerShow: 'Гала-ужин и шоу', cocktailBar: 'Коктейль-бар', crystalHall: 'Хрустальный зал', terraceCourt: 'Дворец и терраса' },
  tr: { dancefloor: 'Ana Pist', vipTables: 'VIP Loca Masaları', minSpend: '%100 Şişe Kredisi', towerEntry: 'Torre Branca Girişi', twoRooms: 'Ana Salon ve Urban Salonu', bottleService: 'Şişe Servisi', partnerNet: 'Milano Mekan Seçkisi', conciergeDesk: 'Özel Concierge', lombardyLakes: 'Lombardiya ve Como Gölü', floor20: '20. Kat', skyline85m: '85 m Panoramik Manzara', dinnerShow: 'Gala Yemeği ve Gösteri', cocktailBar: 'Kokteyl Bar', crystalHall: 'Kristal Salon', terraceCourt: 'Tarihi Avlu ve Teras' },
  zh: { dancefloor: '主舞池', vipTables: 'VIP包厢卡座', minSpend: '100%酒水消费额度', towerEntry: 'Torre Branca入口', twoRooms: '主厅与都会音乐厅', bottleService: '专属酒水服务', partnerNet: '米兰精选场地', conciergeDesk: '私人礼宾顾问', lombardyLakes: '伦巴第与科莫湖', floor20: '20层高空', skyline85m: '85米米兰天际线', dinnerShow: '晚宴演艺秀', cocktailBar: '特调鸡尾酒吧', crystalHall: '水晶宴会厅', terraceCourt: '古典庭院与露台' },
  ar: { dancefloor: 'ساحة الرقص الرئيسية', vipTables: 'طاولات VIP خاصة', minSpend: 'رصيد مشروبات 100%', towerEntry: 'مدخل Torre Branca', twoRooms: 'القاعة الرئيسية وقاعة أيربان', bottleService: 'خدمة الزجاجات', partnerNet: 'وجهات ميلانو المختارة', conciergeDesk: 'كونسيرج خاص', lombardyLakes: 'لومبارديا وبحيرة كومو', floor20: 'الطابق العشرون', skyline85m: 'ارتفاع 85 متراً فوق ميلانو', dinnerShow: 'عشاء استعراضي فاخر', cocktailBar: 'ركن الكوكتيل', crystalHall: 'القاعة الكريستالية', terraceCourt: 'الفناء والشرفة التاريخية' },
  bg: { dancefloor: 'Главен дансинг', vipTables: 'VIP маси и ложи', minSpend: '100% кредит за напитки', towerEntry: 'Вход Torre Branca', twoRooms: 'Основна и Urban зала', bottleService: 'Сервиз с бутилки', partnerNet: 'Избрани локации Милано', conciergeDesk: 'Частен консиерж', lombardyLakes: 'Ломбардия и езерото Комо', floor20: '20-и етаж', skyline85m: '85 м над Милано', dinnerShow: 'Гала вечеря и програма', cocktailBar: 'Коктейл бар', crystalHall: 'Кристална зала', terraceCourt: 'Двор и тераса' },
  hr: { dancefloor: 'Glavni podij', vipTables: 'VIP stolovi i separei', minSpend: '100 % iznos za piće', towerEntry: 'Ulaz Torre Branca', twoRooms: 'Glavna i Urban dvorana', bottleService: 'Posluživanje boca', partnerNet: 'Odabrani klubovi Milano', conciergeDesk: 'Privatni concierge', lombardyLakes: 'Lombardija i jezero Como', floor20: '20. kat', skyline85m: '85 m iznad Milana', dinnerShow: 'Svečana večera i program', cocktailBar: 'Koktel-bar', crystalHall: 'Kristalna dvorana', terraceCourt: 'Dvorište i terasa' },
  cs: { dancefloor: 'Hlavní parket', vipTables: 'VIP stoly a lóže', minSpend: '100 % kredit na lahve', towerEntry: 'Vstup Torre Branca', twoRooms: 'Hlavní a Urban sál', bottleService: 'Lahvový servis', partnerNet: 'Vybrané podniky Milán', conciergeDesk: 'Soukromý concierge', lombardyLakes: 'Lombardie a jezero Como', floor20: '20. patro', skyline85m: '85 m nad Milánem', dinnerShow: 'Galavečeře s programem', cocktailBar: 'Koktejlový bar', crystalHall: 'Křišťálový sál', terraceCourt: 'Nádvoří a terasa' },
  da: { dancefloor: 'Hoveddansegulv', vipTables: 'VIP-borde i loge', minSpend: '100 % flaskekredit', towerEntry: 'Indgang Torre Branca', twoRooms: 'Hovedsal & Urban-sal', bottleService: 'Flaskeservice', partnerNet: 'Udvalgte steder i Milano', conciergeDesk: 'Privat concierge', lombardyLakes: 'Lombardiet & Comosøen', floor20: '20. etage', skyline85m: '85 m over Milano', dinnerShow: 'Gallamiddag & optræden', cocktailBar: 'Cocktailbar', crystalHall: 'Krystalsal', terraceCourt: 'Gårdhave & terrasse' },
  et: { dancefloor: 'Peamine tantsupõrand', vipTables: 'VIP-lauad privaatalal', minSpend: '100% pudelikrediit', towerEntry: 'Torre Branca sissepääs', twoRooms: 'Peasaal ja Urban-saal', bottleService: 'Pudeliteenindus', partnerNet: 'Valitud klubid Milanos', conciergeDesk: 'Privaatne concierge', lombardyLakes: 'Lombardia ja Como järv', floor20: '20. korrus', skyline85m: '85 m Milano kohal', dinnerShow: 'Pidulik õhtusöök ja etendus', cocktailBar: 'Kokteilibaar', crystalHall: 'Kristallsaal', terraceCourt: 'Siseõu ja terrass' },
  fi: { dancefloor: 'Päätanssilattia', vipTables: 'VIP-pöydät aitiossa', minSpend: '100 % juomahyvitys', towerEntry: 'Torre Brancan sisäänkäynti', twoRooms: 'Pääsali ja Urban-sali', bottleService: 'Pullotarjoilu', partnerNet: 'Valitut kohteet Milanossa', conciergeDesk: 'Yksityinen concierge', lombardyLakes: 'Lombardia ja Comojärvi', floor20: '20. kerros', skyline85m: '85 m Milanon yllä', dinnerShow: 'Juhlaillallinen ja esitys', cocktailBar: 'Cocktailbaari', crystalHall: 'Kristallisali', terraceCourt: 'Sisäpiha ja terassi' },
  el: { dancefloor: 'Κεντρική πίστα', vipTables: 'Τραπέζια VIP Privé', minSpend: '100% πίστωση φιαλών', towerEntry: 'Είσοδος Torre Branca', twoRooms: 'Κεντρική & Urban αίθουσα', bottleService: 'Σέρβις φιάλης', partnerNet: 'Επιλεγμένοι χώροι Μιλάνο', conciergeDesk: 'Ιδιωτικό Concierge', lombardyLakes: 'Λομβαρδία & Λίμνη Κόμο', floor20: '20ός όροφος', skyline85m: '85 μ. πάνω από το Μιλάνο', dinnerShow: 'Δείπνο γκαλά & θέαμα', cocktailBar: 'Κοκτέιλ μπαρ', crystalHall: 'Κρυστάλλινη αίθουσα', terraceCourt: 'Αίθριο & βεράντα' },
  hu: { dancefloor: 'Fő tánctér', vipTables: 'VIP Privé asztalok', minSpend: '100% italkeret', towerEntry: 'Torre Branca bejárat', twoRooms: 'Főterem és Urban terem', bottleService: 'Palackszerviz', partnerNet: 'Válogatott milánói helyszínek', conciergeDesk: 'Privát concierge', lombardyLakes: 'Lombardia és Comói-tó', floor20: '20. emelet', skyline85m: '85 m Milánó felett', dinnerShow: 'Gálavacsora és műsor', cocktailBar: 'Koktélbár', crystalHall: 'Kristályterem', terraceCourt: 'Udvar és terasz' },
  ga: { dancefloor: 'Príomhurlár rince', vipTables: 'Boird VIP Privé', minSpend: 'Creidmheas buidéal 100%', towerEntry: 'Bealach isteach Torre Branca', twoRooms: 'Príomhsheomra & Seomra Urban', bottleService: 'Seirbhís buidéal', partnerNet: 'Ionaid roghnaithe Milano', conciergeDesk: 'Concierge príobháideach', lombardyLakes: 'An Lombaird & Loch Como', floor20: '20ú hUrlár', skyline85m: '85 m os cionn Milano', dinnerShow: 'Dinnéar mór & seó', cocktailBar: 'Beár mhanglam', crystalHall: 'Halla criostail', terraceCourt: 'Clós & ardán' },
  lv: { dancefloor: 'Galvenā deju grīda', vipTables: 'VIP Privé galdiņi', minSpend: '100% dzērienu depozīts', towerEntry: 'Torre Branca ieeja', twoRooms: 'Galvenā un Urban zāle', bottleService: 'Pudeļu serviss', partnerNet: 'Atlasītas vietas Milānā', conciergeDesk: 'Privāts konsjeržs', lombardyLakes: 'Lombardija un Komo ezers', floor20: '20. stāvs', skyline85m: '85 m virs Milānas', dinnerShow: 'Svinīgas vakariņas un programma', cocktailBar: 'Kokteiļu bārs', crystalHall: 'Kristāla zāle', terraceCourt: 'Pagalms un terase' },
  lt: { dancefloor: 'Pagrindinė šokių aikštelė', vipTables: 'VIP Privé staliukai', minSpend: '100 % gėrimų kreditas', towerEntry: 'Torre Branca įėjimas', twoRooms: 'Pagrindinė ir Urban salė', bottleService: 'Butelių aptarnavimas', partnerNet: 'Atrinktos Milano vietos', conciergeDesk: 'Privatus konsjeržas', lombardyLakes: 'Lombardija ir Komo ežeras', floor20: '20 aukštas', skyline85m: '85 m virš Milano', dinnerShow: 'Šventinė vakarienė ir programa', cocktailBar: 'Kokteilių baras', crystalHall: 'Krištolo salė', terraceCourt: 'Kiemas ir terasa' },
  mt: { dancefloor: 'Pista ewlenija', vipTables: 'Imwejjed VIP Privé', minSpend: '100% kreditu fix-xorb', towerEntry: 'Daħla Torre Branca', twoRooms: 'Sala ewlenija u Urban', bottleService: 'Servizz tal-fliexken', partnerNet: 'Postijiet magħżula f’Milan', conciergeDesk: 'Concierge privat', lombardyLakes: 'Lombardija u l-Lag ta’ Como', floor20: '20 Sular', skyline85m: '85 m fuq Milan', dinnerShow: 'Ikla gala u spettaklu', cocktailBar: 'Cocktail bar', crystalHall: 'Sala tal-kristall', terraceCourt: 'Bitħa u terrazzin' },
  pl: { dancefloor: 'Główny parkiet', vipTables: 'Stoliki VIP Privé', minSpend: '100% kwoty na butelki', towerEntry: 'Wejście przy Torre Branca', twoRooms: 'Sala główna i sala Urban', bottleService: 'Serwis butelkowy', partnerNet: 'Wybrane lokale w Mediolanie', conciergeDesk: 'Prywatny concierge', lombardyLakes: 'Lombardia i jezioro Como', floor20: '20. piętro', skyline85m: '85 m nad Mediolanem', dinnerShow: 'Kolacja galowa z programem', cocktailBar: 'Koktajlbar', crystalHall: 'Sala Kryształowa', terraceCourt: 'Dziedziniec i taras' },
  ro: { dancefloor: 'Ringul principal', vipTables: 'Mese VIP Privé', minSpend: '100% credit de consumație', towerEntry: 'Intrare Torre Branca', twoRooms: 'Sala principală și sala Urban', bottleService: 'Serviciu de sticle', partnerNet: 'Locații selectate Milano', conciergeDesk: 'Concierge privat', lombardyLakes: 'Lombardia și Lacul Como', floor20: 'Etajul 20', skyline85m: '85 m deasupra orașului', dinnerShow: 'Cină festivă și spectacol', cocktailBar: 'Cocktail bar', crystalHall: 'Salonul de Cristal', terraceCourt: 'Curte și terasă' },
  sk: { dancefloor: 'Hlavný parket', vipTables: 'VIP stoly a lóže', minSpend: '100 % kredit na fľaše', towerEntry: 'Vstup Torre Branca', twoRooms: 'Hlavná a Urban sála', bottleService: 'Fľašový servis', partnerNet: 'Vybrané kluby Miláno', conciergeDesk: 'Súkromný concierge', lombardyLakes: 'Lombardia a jazero Como', floor20: '20. poschodie', skyline85m: '85 m nad Milánom', dinnerShow: 'Galavečera s programom', cocktailBar: 'Kokteilový bar', crystalHall: 'Krištáľová sála', terraceCourt: 'Nádvorie a terasa' },
  sl: { dancefloor: 'Glavno plesišče', vipTables: 'VIP mize in separeji', minSpend: '100 % dobropis za pijačo', towerEntry: 'Vhod Torre Branca', twoRooms: 'Glavna in Urban dvorana', bottleService: 'Postrežba steklenic', partnerNet: 'Izbrana prizorišča Milano', conciergeDesk: 'Zasebni concierge', lombardyLakes: 'Lombardija in jezero Como', floor20: '20. nadstropje', skyline85m: '85 m nad Milanom', dinnerShow: 'Slavnostna večerja s programom', cocktailBar: 'Koktajl bar', crystalHall: 'Kristalna dvorana', terraceCourt: 'Dvorišče in terasa' },
  sv: { dancefloor: 'Huvuddansgolv', vipTables: 'VIP-bord i loge', minSpend: '100 % flaskkredit', towerEntry: 'Entré vid Torre Branca', twoRooms: 'Huvudsal & Urban-sal', bottleService: 'Flaskservering', partnerNet: 'Utvalda adresser i Milano', conciergeDesk: 'Privat concierge', lombardyLakes: 'Lombardiet & Comosjön', floor20: '20:e våningen', skyline85m: '85 m över Milano', dinnerShow: 'Galamiddag & föreställning', cocktailBar: 'Cocktailbar', crystalHall: 'Kristallsalen', terraceCourt: 'Innergård & terrass' },
  no: { dancefloor: 'Hoveddansegulv', vipTables: 'VIP-bord i losje', minSpend: '100 % flaskekreditt', towerEntry: 'Inngang ved Torre Branca', twoRooms: 'Hovedsal & Urban-sal', bottleService: 'Flaskeservering', partnerNet: 'Utvalgte steder i Milano', conciergeDesk: 'Privat concierge', lombardyLakes: 'Lombardia & Comosjøen', floor20: '20. etasje', skyline85m: '85 m over Milano', dinnerShow: 'Gallamiddag & underholdning', cocktailBar: 'Cocktailbar', crystalHall: 'Krystallsalen', terraceCourt: 'Bakgård & terrasse' },
  is: { dancefloor: 'Aðaldansgólf', vipTables: 'VIP-borð í stúku', minSpend: '100% inneign í flöskum', towerEntry: 'Inngangur við Torre Branca', twoRooms: 'Aðalsalur og Urban-salur', bottleService: 'Flöskuþjónusta', partnerNet: 'Valdir staðir í Mílanó', conciergeDesk: 'Einkaráðgjöf', lombardyLakes: 'Langbarðaland og Como-vatn', floor20: '20. hæð', skyline85m: '85 m yfir Mílanó', dinnerShow: 'Hátíðarkvöldverður og sýning', cocktailBar: 'Kokteilbar', crystalHall: 'Kristalsalur', terraceCourt: 'Garður og verönd' },
  uk: { dancefloor: 'Головний танцпол', vipTables: 'VIP-столи в ложі', minSpend: '100% депозит на напої', towerEntry: 'Вхід біля Torre Branca', twoRooms: 'Головний та Urban зал', bottleService: 'Обслуговування столів', partnerNet: 'Обрані заклади Мілана', conciergeDesk: 'Приватний консьєрж', lombardyLakes: 'Ломбардія та озеро Комо', floor20: '20-й поверх', skyline85m: 'Висота 85 метрів', dinnerShow: 'Гала-вечеря та шоу', cocktailBar: 'Коктейль-бар', crystalHall: 'Кришталева зала', terraceCourt: 'Палацовий двір і тераса' },
  sq: { dancefloor: 'Pista kryesore', vipTables: 'Tavolina VIP Privé', minSpend: '100% kredi në shishe', towerEntry: 'Hyrja Torre Branca', twoRooms: 'Salla kryesore & Urban', bottleService: 'Shërbim shishesh', partnerNet: 'Lokale të përzgjedhura Milano', conciergeDesk: 'Concierge privat', lombardyLakes: 'Lombardia dhe Liqeni i Komos', floor20: 'Kati i 20-të', skyline85m: '85 m mbi Milano', dinnerShow: 'Darkë gala dhe spektakël', cocktailBar: 'Bar koktejesh', crystalHall: 'Salla e Kristaltë', terraceCourt: 'Oborr dhe tarracë' },
  sr: { dancefloor: 'Glavni podijum', vipTables: 'VIP stolovi i separei', minSpend: '100% iznos za piće', towerEntry: 'Ulaz kod Torre Branca', twoRooms: 'Glavna i Urban sala', bottleService: 'Servis flaša', partnerNet: 'Odabrani klubovi u Milanu', conciergeDesk: 'Privatni konsijerž', lombardyLakes: 'Lombardija i jezero Komo', floor20: '20. sprat', skyline85m: '85 m iznad Milana', dinnerShow: 'Svečana večera i program', cocktailBar: 'Koktel-bar', crystalHall: 'Kristalna dvorana', terraceCourt: 'Dvorište i terasa' },
  bs: { dancefloor: 'Glavni podij', vipTables: 'VIP stolovi i separei', minSpend: '100% iznos za piće', towerEntry: 'Ulaz kod Torre Branca', twoRooms: 'Glavna i Urban sala', bottleService: 'Servis boca', partnerNet: 'Odabrani klubovi u Milanu', conciergeDesk: 'Privatni concierge', lombardyLakes: 'Lombardija i jezero Como', floor20: '20. sprat', skyline85m: '85 m iznad Milana', dinnerShow: 'Svečana večera i program', cocktailBar: 'Koktel-bar', crystalHall: 'Kristalna dvorana', terraceCourt: 'Dvorište i terasa' },
  mk: { dancefloor: 'Главен подиум', vipTables: 'VIP маси и сепариња', minSpend: '100% износ за пијалаци', towerEntry: 'Влез кај Torre Branca', twoRooms: 'Главна и Urban сала', bottleService: 'Сервис со шишиња', partnerNet: 'Избрани локали во Милано', conciergeDesk: 'Приватен консиерж', lombardyLakes: 'Ломбардија и езерото Комо', floor20: '20. кат', skyline85m: '85 м над Милано', dinnerShow: 'Свечена вечера и програма', cocktailBar: 'Коктел-бар', crystalHall: 'Кристална сала', terraceCourt: 'Двор и тераса' },
};

function localizePlateString(raw: string, locale: LocaleCode): string {
  if (locale === 'en') return raw;
  const p = PLATE_PHRASE_35[locale] || PLATE_PHRASE_35.it;
  return raw
    .replace(/Main Dancefloor/gi, p.dancefloor)
    .replace(/100% Minimum Spend/gi, p.minSpend)
    .replace(/Tavoli VIP Privé/gi, p.vipTables)
    .replace(/Ingresso Torre Branca/gi, p.towerEntry)
    .replace(/Notte sotto la Torre Branca/gi, p.towerEntry)
    .replace(/Main Room & Urban Room/gi, p.twoRooms)
    .replace(/Royal Buffet & Lounge/gi, p.dinnerShow)
    .replace(/Champagne & VIP Privé/gi, `Champagne · ${p.vipTables}`)
    .replace(/Bottle Service/gi, p.bottleService)
    .replace(/Bottle Parade/gi, p.bottleService)
    .replace(/The Plein Hotel Crystal Hall/gi, `The Plein Hotel · ${p.crystalHall}`)
    .replace(/The Philipp's Show & Fine Dining/gi, p.dinnerShow)
    .replace(/Couture Monogram Cocktail Bar/gi, p.cocktailBar)
    .replace(/Velvet Salon & Mezzanine/gi, p.vipTables)
    .replace(/Corte & Terrazza Monumentale/gi, p.terraceCourt)
    .replace(/Gala Dinner Show & Cena Cantata/gi, p.dinnerShow)
    .replace(/Confronto Dinner Show & Tavolo Riservato/gi, `${p.dinnerShow} · ${p.vipTables}`)
    .replace(/Milano Partner Network/gi, p.partnerNet)
    .replace(/Nightlife Milan · Partner Network/gi, `Nightlife Milan · ${p.partnerNet}`)
    .replace(/International Guests & VIP Nightlife Milan/gi, `Nightlife Milan · ${p.partnerNet}`)
    .replace(/Private Advisory Desk & Piantine Tavoli VIP/gi, `${p.conciergeDesk} · ${p.vipTables}`)
    .replace(/Selezione Super Partes su 40\+ Locali/gi, p.partnerNet)
    .replace(/Consulenza Imparziale Orientata al Cliente/gi, p.conciergeDesk)
    .replace(/Nightlife Milan Private Concierge/gi, `Nightlife Milan · ${p.conciergeDesk}`)
    .replace(/Guida Concierge/gi, p.conciergeDesk)
    .replace(/Lombardia & Lago di Como/gi, p.lombardyLakes)
    .replace(/20° Piano Skyline \(85m\)/gi, `${p.floor20} · ${p.skyline85m}`)
    .replace(/20° Piano/gi, p.floor20)
    .replace(/85m di Altezza/gi, p.skyline85m)
    .replace(/85 Metri sullo Skyline di Milano/gi, p.skyline85m)
    .replace(/Fine Dining 6 Portate Vista Skyline/gi, `${p.dinnerShow} · ${p.floor20}`)
    .replace(/The Great Gatsby NYE Gala & Torre Branca/gi, `${p.dinnerShow} · Torre Branca`)
    .replace(/Main Hall & Royal Buffet/gi, p.dinnerShow)
    .replace(/Main Hall/gi, p.dancefloor)
    .replace(/Main Stage & Consolle/gi, p.dancefloor)
    .replace(/Light Show & Arena/gi, p.dancefloor)
    .replace(/Interni & Privé|Sala & Privé/gi, p.vipTables)
    .replace(/Sala Panoramica/gi, p.floor20)
    .replace(/Accoglienza Dedicata\s*&\s*Fast-Track Ingresso Riservato/gi, `${p.conciergeDesk} · ${p.vipTables}`)
    .replace(/Coordinamento Cene di Gala,\s*Rooftop\s*&\s*Priv[eé]/gi, `${p.dinnerShow} · ${p.vipTables}`)
    .replace(/Logistica NCC,\s*Sicurezza\s*&\s*Ospitalit[aà] Internazionale/gi, `${p.conciergeDesk} · ${p.partnerNet}`)
    .replace(/Conciergerie Privata Super Partes/gi, p.conciergeDesk)
    .replace(/Salotti Panoramici[^|·]*&\s*Fuochi/gi, `${p.floor20} · ${p.skyline85m}`)
    .replace(/Salotti Panoramici/gi, p.vipTables)
    .replace(/Vista Panoramica 360°\s*Torri CityLife/gi, `${p.skyline85m} · CityLife`)
    .replace(/Vista Panoramica 360°/gi, p.skyline85m)
    .replace(/Torri CityLife/gi, 'CityLife')
    .replace(/Salotto VIP Bon Voyage\s*&\s*Brindisi Gala/gi, `${p.vipTables} · ${p.dinnerShow}`)
    .replace(/Salotto VIP[^·|]*/gi, p.vipTables)
    .replace(/Brindisi Gala/gi, p.dinnerShow)
    .replace(/Cupola Italo Rota/gi, 'Italo Rota · Torre Branca')
    .replace(/Cupola/gi, 'Torre Branca')
    .replace(/Serate\s*&\s*Capodanno 30enni/gi, p.dinnerShow)
    .replace(/Cena Cantata\s*&\s*Tavolate/gi, p.dinnerShow)
    .replace(/Cena Spettacolo/gi, p.dinnerShow)
    .replace(/Gran Cenone/gi, p.dinnerShow)
    .replace(/Cantina Vini\s*&\s*Party DJ Set/gi, p.cocktailBar)
    .replace(/Tavoli VIP(?:\s+Priv[eé])?/gi, p.vipTables)
    .replace(/&\s*Fuochi/gi, '')
    .replace(/\bPriv[eé]\s+Priv[eé]\b/gi, 'Privé');
}

export function describeSrc(src: string, fallbackTitle: string, locale: LocaleCode = 'it'): EditorialPlate {
  const known = CAPTION_BY_SRC[src];
  if (known) return plate(src, localizePlateString(known.caption, locale), localizePlateString(known.district, locale));
  if (src.includes('just-me')) return plate(src, localizePlateString('Just Me Milano · Sala & Privé', locale), 'Parco Sempione · Torre Branca');
  if (src.includes('pineta')) return plate(src, localizePlateString('Pineta Milano · Interni & Privé', locale), 'Via Messina 38 · Garibaldi');
  if (src.includes('voya-rooftop')) return plate(src, localizePlateString('Voya Rooftop · Sala Panoramica 20° Piano', locale), 'Viale Achille Papa 30 · Portello');
  if (src.includes('repvblic')) return plate(src, localizePlateString('REPVBLIC Milano · Interni & Privé', locale), 'Piazza della Repubblica 12');
  if (src.includes('aria-club')) return plate(src, localizePlateString('Aria Club Milano · Interni & Privé', locale), 'Piazzale dello Sport 14');
  if (src.includes('55-milano') || src.includes('fiftyfive')) return plate(src, localizePlateString('55 Milano · Gala Dinner Show & Cena Cantata', locale), 'Via Piero della Francesca 55');
  if (src.includes('11-clubroom')) return plate(src, '11 Clubroom · Via de Tocqueville 11', 'Corso Como');
  if (src.includes('church-81')) return plate(src, 'Church 81 · Milano', 'Milano');
  if (src.includes('gattopardo')) return plate(src, 'Il Gattopardo · Via Piero della Francesca 47', 'Sempione');
  if (src.includes('mib-milano')) return plate(src, 'MIB Milano · Piazza Affari', 'Via Gaetano Negri 10');
  if (src.includes('armani-prive')) return plate(src, 'Armani/Privé · Via Gastone Pisoni 1', 'Montenapoleone');
  if (src.includes('hollywood')) return plate(src, localizePlateString('Hollywood Milano · Main Dancefloor', locale), 'Corso Como 15');
  if (src.includes('the-club')) return plate(src, localizePlateString('The Club Milano · Interni & Privé', locale), 'Corso Garibaldi 97');
  if (src.includes('ceresio-7')) return plate(src, 'Ceresio 7 · Via Ceresio 7', 'Porta Volta');
  if (src.includes('terrazza-21')) return plate(src, 'Terrazza Duomo 21 · Piazza del Duomo 21', 'Duomo');
  if (src.includes('magazzini-generali')) return plate(src, localizePlateString('Magazzini Generali · Main Hall', locale), 'Via Pietrasanta 16');
  if (src.includes('pelledoca')) return plate(src, localizePlateString('Pelledoca Milano · Gala Dinner Show & Cena Cantata', locale), 'Viale Enrico Forlanini 121');
  if (src.includes('setai')) return plate(src, 'Setai Club · Bergamo', 'Orio al Serio · Bergamo');
  if (src.includes('capogiro')) return plate(src, 'Capogiro Joyclub · Bergamo', 'Curno · Bergamo');
  if (src.includes('tiky-klub')) return plate(src, 'Tiky Klub · Bergamo', 'Seriate · Bergamo');
  if (src.includes('zero-club')) return plate(src, 'Zero Club · Bergamo', 'Bergamo');
  if (src.includes('amnesia')) return plate(src, 'Amnesia Milano · Via Alfonso Gatto 14', 'M4 Repetti');
  if (src.includes('justme-garda')) return plate(src, 'JustMe Garda Lake · Lonato', 'Via Lavagnone 13');
  if (src.includes('terrazza-gallia')) return plate(src, 'Terrazza Gallia Excelsior · Milano', 'Piazza Duca d’Aosta 9');
  if (src.includes('super-g-cortina')) return plate(src, 'Super G Cortina · Faloria', 'Cortina d’Ampezzo');
  if (src.includes('super-g-campiglio')) return plate(src, 'Super G Madonna di Campiglio', 'Madonna di Campiglio');
  if (src.includes('super-g-cervinia')) return plate(src, 'Super G Cervinia', 'Breuil-Cervinia');
  if (src.includes('zangola')) return plate(src, 'Zangola Club · Madonna di Campiglio', 'Trentino');
  if (src.includes('chalet-dei-rododendri')) return plate(src, 'Chalet dei Rododendri · Bormio', 'Alta Valtellina');
  if (src.includes('kosmo-livigno')) return plate(src, 'Kosmo · Livigno', 'Mottolino');
  if (src.includes('palace-como-fireworks')) return plate(src, '2027 · Nightlife Milan', localizePlateString('Nightlife Milan · Partner Network', locale));
  return plate(src, fallbackTitle, localizePlateString('Nightlife Milan · Partner Network', locale));
}

const ROOFTOP_IDS = new Set([
  'g-rooftops-milan', 'g-8', 'g-18', 'g-32', 'g-33', 'g-39', 'g-50', 'g-51', 'g-73', 'g-75', 'g-76', 'g-81', 'g-87', 'g-93', 'g-129', 'g-155', 'g-156', 'g-172', 'g-187', 'g-188', 'g-189', 'g-162', 'g-198', 'g-204',
]);
const TERME_IDS = new Set(['g-117', 'g-120', 'g-122', 'g-90', 'g-128', 'g-150', 'g-153', 'g-158']);
const DINNER_IDS = new Set([
  'g-secret-bars', 'g-2', 'g-private-parties', 'g-9', 'g-19', 'g-30', 'g-31', 'g-36', 'g-37', 'g-38', 'g-40', 'g-45', 'g-53', 'g-60', 'g-78', 'g-85', 'g-88', 'g-102', 'g-103', 'g-121', 'g-123', 'g-125', 'g-126', 'g-127', 'g-130', 'g-131', 'g-133', 'g-136', 'g-141', 'g-142', 'g-145', 'g-149', 'g-154', 'g-159', 'g-160', 'g-169', 'g-170', 'g-173', 'g-187', 'g-188', 'g-189', 'g-190', 'g-191', 'g-192', 'g-194', 'g-195', 'g-196', 'g-197', 'g-200', 'g-201', 'g-202', 'g-205', 'g-206', 'g-207', 'g-209',
]);
const ELECTRONIC_IDS = new Set([
  'g-techno-2026', 'g-5', 'g-23', 'g-24', 'g-25', 'g-26', 'g-34', 'g-35', 'g-70', 'g-77', 'g-79', 'g-80', 'g-89', 'g-124', 'g-134', 'g-135', 'g-137', 'g-139', 'g-148', 'g-193',
]);

interface SingleVenueGuideSpec {
  candidates: string[];
  allowFaqPlate: boolean;
  strictVenueOnly?: boolean;
}

const SINGLE_VENUE_SPECS: Record<string, SingleVenueGuideSpec> = {
  'g-15': {
    candidates: VENUE_PHOTO_CANDIDATES['just-me-milano'],
    allowFaqPlate: true,
  },
  'g-16': {
    candidates: VENUE_PHOTO_CANDIDATES['pineta-club-milano'],
    allowFaqPlate: false,
  },
  'g-17': {
    candidates: [
      ...VENUE_PHOTO_CANDIDATES['aria-club-milano'],
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/guides-editorial/gate-neon.webp',
    ],
    allowFaqPlate: false,
  },
  'g-18': {
    candidates: VENUE_PHOTO_CANDIDATES['voya-rooftop-milan'],
    allowFaqPlate: false,
  },
  'g-19': {
    candidates: VENUE_PHOTO_CANDIDATES['55-milano'],
    allowFaqPlate: true,
  },
  'g-20': {
    candidates: [
      ...VENUE_PHOTO_CANDIDATES['repvblic-milano'],
      '/images/guides-editorial/the-club-brera.webp',
      '/images/guides-editorial/hollywood-corso-como.webp',
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
      '/images/guides-editorial/gate-neon.webp',
    ],
    allowFaqPlate: false,
  },
  'g-22': {
    candidates: [
      ...VENUE_PHOTO_CANDIDATES['armani-prive-milano'],
      '/images/guides-editorial/ceresio-pool-dusk.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
    ],
    allowFaqPlate: false,
  },
  'g-27': {
    candidates: [
      ...VENUE_PHOTO_CANDIDATES['hollywood-club-milano'],
      '/images/guides-editorial/the-club-brera.webp',
      '/images/seo-events/master/11-clubroom-interior-01.webp',
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
    ],
    allowFaqPlate: false,
  },
  'g-28': {
    candidates: [
      ...VENUE_PHOTO_CANDIDATES['the-club-milano'],
      '/images/guides-editorial/hollywood-corso-como.webp',
      '/images/guides-editorial/pineta-dancefloor.webp',
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
    ],
    allowFaqPlate: false,
  },
  'g-29': {
    candidates: [
      ...VENUE_PHOTO_CANDIDATES['11-clubroom'],
      '/images/guides-editorial/hollywood-corso-como.webp',
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
    ],
    allowFaqPlate: false,
  },
  'g-30': {
    candidates: [
      ...VENUE_PHOTO_CANDIDATES['gattopardo-milano'],
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/bischeri-gala.webp',
      '/images/guides-editorial/pineta-vip.webp',
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
    ],
    allowFaqPlate: false,
  },
  'g-32': {
    candidates: [
      ...VENUE_PHOTO_CANDIDATES['voya-rooftop-milan'],
      '/images/seo-events/master/the-dome-milano.webp',
      '/images/seo-events/master/terrazza-gallia-milano.webp',
      VENUE_PHOTO_CANDIDATES['mib-milano'][0],
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/aria-garden.webp',
      '/images/guides-editorial/armani-prive-lounge.webp',
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
    ],
    allowFaqPlate: false,
  },
  'g-33': {
    candidates: [
      ...VENUE_PHOTO_CANDIDATES['ceresio-7'],
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/radio-skyline-dusk.webp',
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
    ],
    allowFaqPlate: false,
  },
  'g-34': {
    candidates: [
      ...VENUE_PHOTO_CANDIDATES['apollo-milano'],
      '/images/guides-editorial/gate-neon.webp',
      '/images/guides-editorial/aria-dancefloor.webp',
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
    ],
    allowFaqPlate: false,
  },
  'g-35': {
    candidates: [
      ...VENUE_PHOTO_CANDIDATES['magazzini-generali'],
      '/images/guides-editorial/gate-neon.webp',
      '/images/guides-editorial/aria-dancefloor.webp',
      '/images/seo-events/master/fabrique-milano.webp',
      '/images/seo-events/master/amnesia-milano.webp',
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
    ],
    allowFaqPlate: false,
  },
  'g-36': {
    candidates: [
      ...VENUE_PHOTO_CANDIDATES['church-81'],
      '/images/guides-editorial/gattopardo-nave.webp',
      '/images/guides-editorial/bischeri-dinner.webp',
      '/images/guides-editorial/bischeri-gala.webp',
      '/images/guides-editorial/tom-milano-dinner.webp',
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
    ],
    allowFaqPlate: false,
  },
  'g-87': {
    candidates: [
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-04.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-05.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-06.webp',
      '/images/seo-events/master/the-dome-milano.webp',
      '/images/seo-events/master/terrazza-gallia-milano.webp',
      '/images/guides-editorial/ceresio-pool-dusk.webp',
      '/images/seo-events/master/the-roof-milano.webp',
      '/images/guides-editorial/philipps-plein-terrace-statue.webp',
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/armani-prive-lounge.webp',
    ],
    allowFaqPlate: true,
  },
  'g-125': {
    candidates: [
      ...VENUE_PHOTO_CANDIDATES['carlsberg-ol'],
      '/images/guides-editorial/bischeri-dinner.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/gate-neon.webp',
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
    ],
    allowFaqPlate: false,
  },
  'g-126': {
    candidates: [
      ...VENUE_PHOTO_CANDIDATES['philipps-milano'],
      '/images/guides-editorial/armani-prive-lounge.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
    ],
    allowFaqPlate: false,
  },
  'g-129': {
    candidates: [
      ...VENUE_PHOTO_CANDIDATES['radio-rooftop-bar-milano'],
      '/images/seo-events/master/terrazza-gallia-milano.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/ceresio-pool-dusk.webp',
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
    ],
    allowFaqPlate: false,
  },
  'g-145': {
    candidates: [
      '/images/venues/55-milano/55-milano-interior-02.webp',
      '/images/venues/55-milano/55-milano-interior-05.webp',
      '/images/venues/just-me-milano/just-me-milano-aperitivo-01.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/ceresio-pool-dusk.webp',
      '/images/guides-editorial/just-me-dancefloor.webp',
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
    ],
    allowFaqPlate: false,
  },
  'g-146': {
    candidates: [
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/repvblic-club.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
      '/images/guides-editorial/the-club-brera.webp',
      '/images/guides-editorial/gate-neon.webp',
      '/images/guides-editorial/bischeri-gala.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
    ],
    allowFaqPlate: true,
  },
  'g-147': {
    candidates: [
      '/images/seo-events/master/justme-garda-02.webp',
      '/images/seo-events/master/justme-garda-03.webp',
      '/images/seo-events/master/justme-garda-04.webp',
      '/images/guides-editorial/palace-como-fireworks.webp',
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/guides-editorial/just-me-dancefloor.webp',
      '/images/guides-editorial/just-me-exterior.webp',
    ],
    allowFaqPlate: false,
  },
  'g-148': {
    candidates: [
      '/images/venues/magazzini-generali/magazzini-generali-interior-01.webp',
      '/images/seo-events/master/alcatraz-milano.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/apollo-navigli.webp',
      '/images/guides-editorial/repvblic-club.webp',
      '/images/guides-editorial/the-club-brera.webp',
      '/images/guides-editorial/hollywood-corso-como.webp',
      '/images/seo-events/master/justme-garda-01.webp',
    ],
    allowFaqPlate: true,
  },
  'g-149': {
    candidates: [
      '/images/guides-editorial/philipps-plein-dinnershow.webp',
      '/images/guides-editorial/terminus-como-lake.webp',
      '/images/guides-editorial/barchetta-como-dining.webp',
      '/images/guides-editorial/terme-villa-gala.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/armani-prive-lounge.webp',
      '/images/guides-editorial/ceresio-pool-dusk.webp',
    ],
    allowFaqPlate: true,
  },
  'g-141': {
    candidates: [
      '/images/guides-editorial/bischeri-gala.webp',
      '/images/guides-editorial/bischeri-dinner.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
    ],
    allowFaqPlate: false,
  },
  'g-150': {
    candidates: [
      '/images/seo-events/master/chalet-dei-rododendri-bormio-01.webp',
      '/images/venues/editorial/kosmo-livigno-card.webp',
      '/images/guides-editorial/terminus-como-lake.webp',
      '/images/guides-editorial/barchetta-como-dining.webp',
      '/images/guides-editorial/palace-como-fireworks.webp',
      '/images/seo-events/master/justme-garda-01.webp',
      '/images/seo-events/master/super-g-cortina-03.webp',
      '/images/seo-events/master/super-g-campiglio-01.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
    ],
    allowFaqPlate: true,
  },
  'g-151': {
    candidates: [
      '/images/venues/mib-milano/mib-milano-interior-06.webp',
      '/images/guides-editorial/repvblic-club.webp',
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/pineta-vip.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/the-club-brera.webp',
      '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
      '/images/guides-editorial/bischeri-gala.webp',
    ],
    allowFaqPlate: true,
  },
  'g-152': {
    candidates: [
      '/images/seo-events/master/blue-note-milano.webp',
      '/images/guides-editorial/terme-villa-gala.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/bischeri-gala.webp',
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/pineta-vip.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/terminus-como-lake.webp',
      '/images/guides-editorial/palace-como-fireworks.webp',
    ],
    allowFaqPlate: true,
  },
  'g-153': {
    candidates: [
      '/images/seo-events/master/super-g-campiglio-01.webp',
      '/images/seo-events/master/super-g-cervinia-01.webp',
      '/images/seo-events/master/super-g-cortina-03.webp',
      '/images/seo-events/master/zangola-campiglio-05.webp',
      '/images/venues/editorial/super-g-campiglio-card.webp',
      '/images/venues/editorial/super-g-cervinia-card.webp',
      '/images/venues/editorial/zangola-madonna-di-campiglio-card.webp',
      '/images/seo-events/master/chalet-dei-rododendri-bormio-01.webp',
      '/images/venues/editorial/kosmo-livigno-card.webp',
      '/images/guides-editorial/palace-como-fireworks.webp',
    ],
    allowFaqPlate: true,
  },
  'g-154': {
    candidates: [
      '/images/guides-editorial/philipps-plein-chandeliers.webp',
      '/images/guides-editorial/philipps-plein-monogram-bar.webp',
      '/images/guides-editorial/philipps-plein-bottle-parade.webp',
      '/images/guides-editorial/philipps-plein-terrace-statue.webp',
      '/images/guides-editorial/philipps-plein-mezzanine.webp',
      '/images/guides-editorial/armani-prive-lounge.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
    ],
    allowFaqPlate: false,
  },
  'g-155': {
    candidates: [
      '/images/seo-events/master/the-dome-milano.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-05.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-07.webp',
      '/images/guides-editorial/radio-skyline-dusk.webp',
      '/images/seo-events/master/voya-rooftop-milan-cucina-01.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-06.webp',
      '/images/guides-editorial/ceresio-pool-dusk.webp',
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
    ],
    allowFaqPlate: true,
  },
  'g-156': {
    candidates: [
      '/images/seo-events/master/voya-rooftop-milan-cucina-01.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-07.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-06.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/seo-events/master/the-dome-milano.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/pineta-vip.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
      '/images/guides-editorial/bischeri-gala.webp',
    ],
    allowFaqPlate: true,
  },
  'g-157': {
    candidates: [
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/guides-editorial/just-me-dancefloor.webp',
      '/images/seo-events/master/justme-garda-01.webp',
      '/images/seo-events/master/justme-garda-03.webp',
      '/images/guides-editorial/just-me-exterior.webp',
      '/images/seo-events/master/justme-garda-02.webp',
      '/images/seo-events/master/justme-garda-04.webp',
      '/images/guides-editorial/pineta-dancefloor.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
    ],
    allowFaqPlate: true,
  },
  'g-158': {
    candidates: [
      '/images/seo-events/master/super-g-campiglio-01.webp',
      '/images/seo-events/master/super-g-cervinia-01.webp',
      '/images/seo-events/master/zangola-campiglio-05.webp',
      '/images/venues/editorial/super-g-cortina-card.webp',
      '/images/venues/editorial/super-g-campiglio-card.webp',
      '/images/venues/editorial/super-g-cervinia-card.webp',
      '/images/venues/editorial/zangola-madonna-di-campiglio-card.webp',
      '/images/seo-events/master/chalet-dei-rododendri-bormio-01.webp',
      '/images/venues/editorial/kosmo-livigno-card.webp',
      '/images/guides-editorial/palace-como-fireworks.webp',
    ],
    allowFaqPlate: true,
  },
  'g-159': {
    candidates: [
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/guides-editorial/just-me-dancefloor.webp',
      '/images/events-gallery/just-me-saturday/just-me-milano-torre-branca-saturday-night.webp',
      '/images/events-gallery/just-me-saturday/just-me-milano-aperitivo-buffet-saturday.webp',
      '/images/events-gallery/just-me-saturday/just-me-milano-lounge-saturday-night.webp',
      '/images/events-gallery/just-me-saturday/just-me-milano-dancefloor-saturday-night.webp',
      '/images/seo-events/master/justme-garda-02.webp',
      '/images/seo-events/master/justme-garda-03.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
    ],
    allowFaqPlate: true,
  },
  'g-160': {
    candidates: [
      '/images/guides-editorial/pineta-vip.webp',
      '/images/guides-editorial/bischeri-dinner.webp',
      '/images/guides-editorial/tom-milano-dinner.webp',
      '/images/seo-events/master/bobino-milano-cena-01.webp',
      '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
      '/images/guides-editorial/bischeri-gala.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/the-club-vip-bottles.webp',
      '/images/guides-editorial/pineta-dancefloor.webp',
    ],
    allowFaqPlate: true,
  },
  'g-161': {
    candidates: [
      '/images/guides-editorial/repvblic-club.webp',
      '/images/guides-editorial/pineta-dancefloor.webp',
      '/images/guides-editorial/gate-neon.webp',
      '/images/guides-editorial/the-club-lights.webp',
      '/images/guides-editorial/the-club-prive-console.webp',
      '/images/guides-editorial/just-me-dancefloor.webp',
      '/images/guides-editorial/repvblic-vip-lounge.webp',
      '/images/guides-editorial/hollywood-corso-como.webp',
      '/images/seo-events/master/magazzini-generali-interior-01.webp',
      '/images/seo-events/master/tocqueville-13-04.webp',
    ],
    allowFaqPlate: true,
  },
  'g-162': {
    candidates: [
      '/images/seo-events/master/voya-rooftop-nye-2027-01.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-05.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/pineta-dancefloor.webp',
      '/images/guides-editorial/just-me-dancefloor.webp',
      '/images/seo-events/master/voya-rooftop-milan-cucina-01.webp',
      '/images/guides-editorial/pineta-vip.webp',
      '/images/guides-editorial/gate-neon.webp',
      '/images/seo-events/master/bobino-milano-party-01.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/loolapaloosa-corso-como.webp',
    ],
    allowFaqPlate: true,
  },
  'g-163': {
    candidates: [
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/guides-editorial/pineta-vip.webp',
      '/images/guides-editorial/repvblic-vip-lounge.webp',
      '/images/guides-editorial/philipps-plein-bottle-parade.webp',
      '/images/guides-editorial/the-club-prive-console.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/armani-prive-lounge.webp',
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/bischeri-dinner.webp',
    ],
    allowFaqPlate: true,
  },
  'g-164': {
    candidates: [
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/repvblic-club.webp',
      '/images/guides-editorial/gate-neon.webp',
      '/images/seo-events/master/bobino-milano-party-01.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/pineta-dancefloor.webp',
      '/images/guides-editorial/the-club-brera.webp',
      '/images/seo-events/master/magazzini-generali-interior-01.webp',
      '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
      '/images/guides-editorial/apollo-navigli.webp',
    ],
    allowFaqPlate: true,
  },
  'g-165': {
    candidates: [
      '/images/guides-editorial/armani-prive-lounge.webp',
      '/images/guides-editorial/just-me-exterior.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/the-club-brera.webp',
      '/images/guides-editorial/repvblic-vip-lounge.webp',
      '/images/guides-editorial/pineta-vip.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/bischeri-gala.webp',
      '/images/guides-editorial/hollywood-corso-como.webp',
      '/images/guides-editorial/philipps-plein-mezzanine.webp',
    ],
    allowFaqPlate: true,
  },
  'g-166': {
    candidates: [
      '/images/guides-editorial/pineta-vip.webp',
      '/images/guides-editorial/repvblic-vip-lounge.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/the-club-vip-bottles.webp',
      '/images/guides-editorial/gate-neon.webp',
      '/images/guides-editorial/bischeri-gala.webp',
      '/images/seo-events/master/bobino-milano-party-01.webp',
      '/images/seo-events/master/magazzini-generali-interior-01.webp',
      '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
    ],
    allowFaqPlate: true,
  },
  'g-167': {
    candidates: [
      '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
      '/images/guides-editorial/repvblic-club.webp',
      '/images/guides-editorial/hollywood-corso-como.webp',
      '/images/guides-editorial/the-club-brera.webp',
      '/images/guides-editorial/pineta-dancefloor.webp',
      '/images/guides-editorial/armani-prive-lounge.webp',
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/philipps-plein-chandeliers.webp',
      '/images/guides-editorial/loolapaloosa-corso-como.webp',
      '/images/guides-editorial/gate-neon.webp',
    ],
    allowFaqPlate: true,
  },
  'g-168': {
    candidates: [
      '/images/guides-editorial/the-club-brera.webp',
      '/images/guides-editorial/loolapaloosa-corso-como.webp',
      '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
      '/images/guides-editorial/pineta-vip.webp',
      '/images/guides-editorial/repvblic-vip-lounge.webp',
      '/images/guides-editorial/the-club-prive-console.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/guides-editorial/gate-neon.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
    ],
    allowFaqPlate: true,
  },
  'g-169': {
    candidates: [
      '/images/guides-editorial/bischeri-dinner.webp',
      '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
      '/images/guides-editorial/philipps-plein-chandeliers.webp',
      '/images/guides-editorial/armani-prive-lounge.webp',
      '/images/guides-editorial/tom-milano-dinner.webp',
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/hollywood-corso-como.webp',
      '/images/seo-events/master/bobino-milano-cena-01.webp',
    ],
    allowFaqPlate: true,
  },
  'g-170': {
    candidates: [
      '/images/seo-events/master/carlsberg-ol-02.webp',
      '/images/seo-events/master/carlsberg-ol-03.webp',
      '/images/seo-events/master/carlsberg-ol-04.webp',
      '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
      '/images/guides-editorial/barchetta-como-dining.webp',
      '/images/guides-editorial/bischeri-dinner.webp',
      '/images/seo-events/master/bobino-milano-cena-01.webp',
      '/images/guides-editorial/terme-villa-gala.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/palace-como-fireworks.webp',
    ],
    allowFaqPlate: true,
  },
  'g-171': {
    candidates: [
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/repvblic-vip-lounge.webp',
      '/images/seo-events/master/bobino-milano-party-01.webp',
      '/images/seo-events/master/mib-milano-interior-01.webp',
      '/images/seo-events/master/tocqueville-13-04.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/guides-editorial/the-club-brera.webp',
      '/images/guides-editorial/hollywood-corso-como.webp',
      '/images/guides-editorial/loolapaloosa-corso-como.webp',
      '/images/guides-editorial/pineta-dancefloor.webp',
    ],
    allowFaqPlate: true,
  },
  'g-172': {
    candidates: [
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/terme-villa-gala.webp',
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/philipps-plein-chandeliers.webp',
      '/images/guides-editorial/radio-skyline-dusk.webp',
      '/images/guides-editorial/barchetta-como-dining.webp',
      '/images/guides-editorial/palace-como-fireworks.webp',
      '/images/seo-events/master/chalet-dei-rododendri-bormio-01.webp',
      '/images/guides-editorial/bischeri-gala.webp',
      '/images/guides-editorial/ceresio-pool-dusk.webp',
    ],
    allowFaqPlate: true,
  },
  'g-173': {
    candidates: [
      '/images/guides-editorial/philipps-plein-dinnershow.webp',
      '/images/guides-editorial/bischeri-gala.webp',
      '/images/guides-editorial/just-me-exterior.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
      '/images/seo-events/master/mib-milano-interior-01.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/pineta-vip.webp',
      '/images/guides-editorial/repvblic-club.webp',
      '/images/seo-events/master/bobino-milano-live-01.webp',
    ],
    allowFaqPlate: true,
  },
  'g-174': {
    candidates: [
      '/images/seo-events/master/fiftyfive-milano-dj-01.webp',
      '/images/seo-events/master/fiftyfive-milano-interior-01.webp',
      '/images/seo-events/master/fiftyfive-milano-lounge-01.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/seo-events/master/55-milano-saturday-the-wall-01.webp',
      '/images/seo-events/master/55-milano-sunday-latino-americano-01.webp',
      '/images/seo-events/master/55-milano.webp',
      '/images/venues/55-milano/55-milano-interior-06.webp',
      '/images/venues/55-milano/55-milano-interior-07.webp',
      '/images/seo-events/master/bobino-milano-live-01.webp',
      '/images/seo-events/master/bobino-milano-cena-01.webp',
    ],
    allowFaqPlate: true,
  },
  'g-175': {
    candidates: [
      '/images/seo-events/master/terme-sirmione-03.webp',
      '/images/seo-events/master/terme-sirmione-04.webp',
      '/images/venues/editorial/terme-di-sirmione-card.webp',
      '/images/venues/editorial/qc-terme-bormio-bagni-vecchi-card.webp',
      '/images/seo-events/master/justme-garda-02.webp',
      '/images/seo-events/master/justme-garda-01.webp',
      '/images/seo-events/master/justme-garda-03.webp',
      '/images/seo-events/master/justme-garda-04.webp',
      '/images/seo-events/master/qc-terme-milano-01.webp',
      '/images/seo-events/master/qc-terme-milano-02.webp',
    ],
    allowFaqPlate: true,
  },
  'g-176': {
    candidates: [
      '/images/seo-events/master/repvblic-gallery-02-v1.webp',
      '/images/venues/repvblic-milano/repvblic-milano-interior-05.webp',
      '/images/venues/repvblic-milano/repvblic-milano-interior-06.webp',
      '/images/venues/repvblic-milano/repvblic-milano-interior-07.webp',
      '/images/venues/repvblic-milano/repvblic-milano-interior-02.webp',
      '/images/guides-editorial/repvblic-club.webp',
      '/images/guides-editorial/repvblic-vip-lounge.webp',
      '/images/seo-events/master/pineta-milano-aperitivo-01.webp',
      '/images/seo-events/master/pineta-milano-interior-03.webp',
      '/images/seo-events/master/pineta-s06-door-policy-dress.webp',
      '/images/venues/pineta-milano/pineta-milano-interior-02.webp',
    ],
    allowFaqPlate: true,
  },
  'g-177': {
    candidates: [
      '/images/guides-editorial/pineta-vip.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-04.webp',
      '/images/seo-events/master/voya-rooftop-milan-cucina-01.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-05.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-06.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-07.webp',
      '/images/seo-events/master/fiftyfive-milano-dj-01.webp',
      '/images/seo-events/master/fiftyfive-milano-interior-01.webp',
      '/images/seo-events/master/fiftyfive-milano-lounge-01.webp',
    ],
    allowFaqPlate: true,
  },
  'g-178': {
    candidates: [
      '/images/seo-events/master/terme-sirmione-04.webp',
      '/images/venues/editorial/terme-di-sirmione-card.webp',
      '/images/seo-events/master/terme-sirmione-02.webp',
      '/images/seo-events/master/justme-garda-02.webp',
      '/images/seo-events/master/justme-garda-01.webp',
      '/images/seo-events/master/justme-garda-03.webp',
      '/images/seo-events/master/justme-garda-04.webp',
      '/images/seo-events/master/coco-beach-lonato-01.webp',
      '/images/seo-events/master/coco-beach-lonato-02.webp',
      '/images/seo-events/master/coco-beach-lonato-03.webp',
    ],
    allowFaqPlate: true,
  },
  'g-179': {
    candidates: [
      '/images/seo-events/master/barchetta-como-real-02.webp',
      '/images/seo-events/master/barchetta-como-real-03.webp',
      '/images/seo-events/master/barchetta-como-real-04.webp',
      '/images/guides-editorial/barchetta-como-dining.webp',
      '/images/seo-events/master/albergo-terminus-como-01.webp',
      '/images/seo-events/master/albergo-terminus-como-02.webp',
      '/images/seo-events/master/albergo-terminus-como-03.webp',
      '/images/seo-events/master/albergo-terminus-como-04.webp',
      '/images/seo-events/master/terminus-como-real-01.webp',
      '/images/seo-events/master/terminus-como-real-04.webp',
      '/images/venues/editorial/albergo-terminus-como-card.webp',
    ],
    allowFaqPlate: true,
  },
  'g-180': {
    candidates: [
      '/images/seo-events/master/chalet-dei-rododendri-bormio-02.webp',
      '/images/seo-events/master/chalet-dei-rododendri-bormio-03.webp',
      '/images/venues/editorial/chalet-dei-rododendri-bormio-card.webp',
      '/images/venues/editorial/kosmo-livigno-card.webp',
      '/images/venues/editorial/qc-terme-bormio-bagni-vecchi-card.webp',
      '/images/seo-events/master/residence-le-orchidee-bormio-01.webp',
      '/images/seo-events/master/residence-le-orchidee-bormio-02.webp',
      '/images/venues/editorial/residence-le-orchidee-bormio-card.webp',
      '/images/seo-events/master/capodanno-aprica-www-flow-02.webp',
      '/images/seo-events/master/capodanno-aprica-www-flow-03.webp',
      '/images/seo-events/master/capodanno-aprica-www-flow-04.webp',
    ],
    allowFaqPlate: true,
  },
  'g-181': {
    candidates: [
      '/images/seo-events/master/fiftyfive-milano-interior-01.webp',
      '/images/seo-events/master/fiftyfive-milano-lounge-01.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/seo-events/master/fiftyfive-milano-cena-01.webp',
      '/images/seo-events/master/55-milano-saturday-the-wall-01.webp',
      '/images/seo-events/master/55-milano-sunday-latino-americano-01.webp',
      '/images/seo-events/master/55-milano.webp',
      '/images/venues/55-milano/55-milano-interior-06.webp',
      '/images/venues/55-milano/55-milano-interior-07.webp',
      '/images/seo-events/master/bobino-milano-live-01.webp',
      '/images/seo-events/master/bobino-milano-cena-01.webp',
    ],
    allowFaqPlate: true,
  },
  'g-186': {
    candidates: [
      '/images/guides-editorial/just-me-dancefloor.webp',
      '/images/guides-editorial/pineta-dancefloor.webp',
      '/images/guides-editorial/repvblic-club.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/seo-events/master/mib-milano-interior-01.webp',
      '/images/seo-events/master/tocqueville-13-04.webp',
      '/images/seo-events/master/bobino-milano-cena-01.webp',
      '/images/guides-editorial/tom-milano-dinner.webp',
      '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
      '/images/guides-editorial/armani-prive-lounge.webp',
      '/images/guides-editorial/hollywood-corso-como.webp',
    ],
    allowFaqPlate: true,
  },
  'g-182': {
    candidates: [
      '/images/events/cards-4x5/weekly-posters/number-one-brescia-saturday.webp',
      '/images/seo-events/master/qiclubbing-01.webp',
      '/images/seo-events/master/castello-sforzesco-milano-01.webp',
      '/images/seo-events/master/castello-sforzesco-milano-02.webp',
      '/images/seo-events/master/castello-sforzesco-milano-03.webp',
      '/images/seo-events/master/castello-sforzesco-milano-04.webp',
      '/images/seo-events/master/castello-sforzesco-milano-05.webp',
      '/images/venues/editorial/castello-sforzesco-milano-card.webp',
      '/images/seo-events/master/bischeri-milano-03.webp',
      '/images/seo-events/master/bischeri-milano-04.webp',
      '/images/guides-editorial/bischeri-dinner.webp',
    ],
    allowFaqPlate: true,
  },
  'g-183': {
    candidates: [
      '/images/seo-events/master/agriturismo-dolce-luna-milano-02.webp',
      '/images/seo-events/master/agriturismo-dolce-luna-milano-03.webp',
      '/images/seo-events/master/agriturismo-dolce-luna-milano-04.webp',
      '/images/seo-events/master/agriturismo-dolce-luna-milano-05.webp',
      '/images/seo-events/master/dolce-luna-milano-01.webp',
      '/images/seo-events/master/dolce-luna-milano-02.webp',
      '/images/seo-events/master/dolce-luna-milano-03.webp',
      '/images/seo-events/master/dolce-luna-milano-04.webp',
      '/images/venues/editorial/agriturismo-dolce-luna-milano-card.webp',
      '/images/seo-events/master/cascina-corten-01.webp',
      '/images/seo-events/master/cascina-corten-02.webp',
    ],
    allowFaqPlate: true,
  },
  'g-184': {
    candidates: [
      '/images/seo-events/master/bobino-milano-cena-01.webp',
      '/images/seo-events/master/bobino-milano-party-01.webp',
      '/images/seo-events/master/bobino-milano.webp',
      '/images/guides-editorial/apollo-navigli.webp',
      '/images/seo-events/master/navigami-navigli-milano-01.webp',
      '/images/seo-events/master/navigami-navigli-milano-02.webp',
      '/images/seo-events/master/navigami-navigli-milano-03.webp',
      '/images/venues/editorial/navigami-navigli-milano-card.webp',
      '/images/seo-events/master/bischeri-milano-03.webp',
      '/images/seo-events/master/bischeri-milano-04.webp',
      '/images/guides-editorial/bischeri-dinner.webp',
    ],
    allowFaqPlate: true,
  },
  'g-185': {
    candidates: [
      '/images/seo-events/master/gate-s06-door-policy-dress.webp',
      '/images/seo-events/master/gate-s07-getting-there-exterior.webp',
      '/images/seo-events/master/gate-s09-cta-climax-booking.webp',
      '/images/guides-editorial/gate-neon.webp',
      '/images/seo-events/master/aria-club-milano-bar-01.webp',
      '/images/seo-events/master/aria-club-milano-buffet-01.webp',
      '/images/seo-events/master/aria-club-milano-buffet-02.webp',
      '/images/seo-events/master/aria-club-milano-garden-01.webp',
      '/images/seo-events/master/aria-s02-architecture.webp',
      '/images/seo-events/master/aria-s03-sound-dancefloor.webp',
      '/images/seo-events/master/aria-s04-tickets-aperitivo.webp',
    ],
    allowFaqPlate: true,
  },
  'g-187': {
    candidates: [
      '/images/seo-events/master/voya-rooftop-nye-2027-01.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-02.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-03.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-04.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-05.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-06.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-07.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-08.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-09.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-04.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-05.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-06.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-07.webp',
      '/images/seo-events/master/voya-rooftop-milan-cucina-01.webp',
    ],
    allowFaqPlate: true,
    strictVenueOnly: true,
  },
  'g-188': {
    candidates: [
      '/images/seo-events/master/voya-rooftop-nye-2027-03.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-04.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-05.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-06.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-07.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-08.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-09.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-01.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-02.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-04.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-05.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-06.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-07.webp',
      '/images/seo-events/master/voya-rooftop-milan-cucina-01.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
    ],
    allowFaqPlate: true,
    strictVenueOnly: true,
  },
  'g-189': {
    candidates: [
      '/images/seo-events/master/voya-rooftop-nye-2027-02.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-05.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-06.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-07.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-08.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-09.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-01.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-03.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-04.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-05.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-06.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-07.webp',
      '/images/seo-events/master/voya-rooftop-milan-cucina-01.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-04.webp',
    ],
    allowFaqPlate: true,
    strictVenueOnly: true,
  },
  'g-190': {
    candidates: [
      '/images/seo-events/master/bischeri-milano-02.webp',
      '/images/seo-events/master/bischeri-milano-04.webp',
      '/images/seo-events/master/bobino-milano-cena-01.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/seo-events/master/bobino-milano-live-01.webp',
      '/images/seo-events/master/bobino-milano-party-01.webp',
      '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
      '/images/guides-editorial/tom-milano-dinner.webp',
      '/images/seo-events/master/mib-milano-interior-01.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/pineta-vip.webp',
    ],
    allowFaqPlate: true,
  },
  'g-191': {
    candidates: [
      '/images/seo-events/master/blue-note-milano-02.webp',
      '/images/seo-events/master/bobino-milano-live-01.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
      '/images/seo-events/master/bobino-milano-cena-01.webp',
      '/images/guides-editorial/armani-prive-lounge.webp',
      '/images/guides-editorial/philipps-plein-chandeliers.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/seo-events/master/mib-milano-interior-01.webp',
      '/images/guides-editorial/pineta-vip.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
    ],
    allowFaqPlate: true,
  },
  'g-192': {
    candidates: [
      '/images/seo-events/master/capogiro-02.webp',
      '/images/seo-events/master/hypeclub-02.webp',
      '/images/seo-events/master/bobadilla-dalmine-02.webp',
      '/images/seo-events/master/bolgia-osio-sopra-02.webp',
      '/images/seo-events/master/capogiro-01.webp',
      '/images/seo-events/master/capogiro-03.webp',
      '/images/seo-events/master/capogiro-04.webp',
      '/images/seo-events/master/justme-garda-01.webp',
      '/images/seo-events/master/justme-garda-02.webp',
      '/images/seo-events/master/justme-garda-03.webp',
      '/images/seo-events/master/justme-garda-04.webp',
    ],
    allowFaqPlate: true,
  },
  'g-193': {
    candidates: [
      '/images/seo-events/master/super-club-milano-02.webp',
      '/images/seo-events/master/super-club-milano-03.webp',
      '/images/seo-events/master/super-club-milano-04.webp',
      '/images/seo-events/master/tunnel-1.webp',
      '/images/guides-editorial/apollo-navigli.webp',
      '/images/guides-editorial/gate-neon.webp',
      '/images/seo-events/master/amnesia-milano.webp',
      '/images/venues/magazzini-generali/magazzini-generali-interior-01.webp',
      '/images/venues/magazzini-generali/magazzini-generali-interior-02.webp',
      '/images/seo-events/master/alcatraz-milano.webp',
      '/images/guides-editorial/aria-dancefloor.webp',
    ],
    allowFaqPlate: true,
  },
  'g-194': {
    candidates: [
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/philipps-plein-dinnershow.webp',
      '/images/guides-editorial/pineta-dancefloor.webp',
      '/images/guides-editorial/philipps-plein-chandeliers.webp',
      '/images/guides-editorial/just-me-dancefloor.webp',
      '/images/guides-editorial/pineta-vip.webp',
      '/images/guides-editorial/philipps-plein-monogram-bar.webp',
      '/images/guides-editorial/just-me-exterior.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/bischeri-gala.webp',
    ],
    allowFaqPlate: true,
  },
  'g-195': {
    candidates: [
      '/images/guides-editorial/philipps-plein-chandeliers.webp',
      '/images/guides-editorial/philipps-plein-monogram-bar.webp',
      '/images/guides-editorial/philipps-plein-mezzanine.webp',
      '/images/guides-editorial/philipps-plein-terrace-statue.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/armani-prive-lounge.webp',
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/seo-events/master/voya-rooftop-milan-cucina-01.webp',
      '/images/guides-editorial/pineta-vip.webp',
      '/images/seo-events/master/super-g-cortina-03.webp',
    ],
    allowFaqPlate: true,
  },
  'g-196': {
    candidates: [
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/guides-editorial/just-me-dancefloor.webp',
      '/images/guides-editorial/just-me-exterior.webp',
      '/images/events-gallery/just-me-saturday/just-me-milano-torre-branca-saturday-night.webp',
      '/images/events-gallery/just-me-saturday/just-me-milano-aperitivo-buffet-saturday.webp',
      '/images/events-gallery/just-me-saturday/just-me-milano-dancefloor-saturday-night.webp',
      '/images/events-gallery/just-me-saturday/just-me-milano-lounge-saturday-night.webp',
      '/images/seo-events/master/just-me-milano-lounge-01.webp',
      '/images/guides-editorial/philipps-plein-chandeliers.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
    ],
    allowFaqPlate: true,
  },
  'g-197': {
    candidates: [
      '/images/guides-editorial/pineta-vip.webp',
      '/images/seo-events/master/pineta-milano-aperitivo-01.webp',
      '/images/seo-events/master/pineta-milano-interior-03.webp',
      '/images/seo-events/master/pineta-s06-door-policy-dress.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/guides-editorial/philipps-plein-dinnershow.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/hollywood-corso-como.webp',
      '/images/guides-editorial/the-club-brera.webp',
      '/images/seo-events/master/super-g-cortina-03.webp',
    ],
    allowFaqPlate: true,
  },
  'g-198': {
    candidates: [
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-02.webp',
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/philipps-plein-dinnershow.webp',
      '/images/guides-editorial/pineta-vip.webp',
      '/images/seo-events/master/carlsberg-ol-01.webp',
      '/images/seo-events/master/voya-rooftop-milan-cucina-01.webp',
      '/images/guides-editorial/just-me-exterior.webp',
      '/images/guides-editorial/radio-skyline-dusk.webp',
      '/images/guides-editorial/palace-como-fireworks.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
    ],
    allowFaqPlate: true,
  },
  'g-199': {
    candidates: [
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/philipps-plein-dinnershow.webp',
      '/images/guides-editorial/pineta-dancefloor.webp',
      '/images/guides-editorial/armani-prive-lounge.webp',
      '/images/guides-editorial/ceresio-pool-dusk.webp',
      '/images/guides-editorial/radio-skyline-dusk.webp',
      '/images/seo-events/master/blue-note-milano.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/seo-events/master/bobino-milano-live-01.webp',
      '/images/guides-editorial/the-club-brera.webp',
    ],
    allowFaqPlate: true,
  },
  'g-200': {
    candidates: [
      '/images/guides-editorial/philipps-plein-bottle-parade.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-03.webp',
      '/images/guides-editorial/pineta-vip.webp',
      '/images/guides-editorial/philipps-plein-monogram-bar.webp',
      '/images/guides-editorial/armani-prive-lounge.webp',
      '/images/guides-editorial/the-club-vip-bottles.webp',
      '/images/seo-events/master/super-g-cortina-03.webp',
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/repvblic-vip-lounge.webp',
    ],
    allowFaqPlate: true,
  },
  'g-201': {
    candidates: [
      '/images/pillars/concierge-01.webp',
      '/images/pillars/concierge-03.webp',
      '/images/pillars/concierge-04.webp',
      '/images/pillars/concierge-05.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/philipps-plein-dinnershow.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/guides-editorial/pineta-vip.webp',
      '/images/seo-events/master/carlsberg-ol-01.webp',
      '/images/guides-editorial/armani-prive-lounge.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
    ],
    allowFaqPlate: true,
  },
  'g-203': {
    candidates: [
      '/images/guides-editorial/urban-milano-madison-consolle-dj.webp',
      '/images/guides-editorial/urban-milano-madison-tavolo-brindisi.webp',
      '/images/guides-editorial/urban-milano-madison-prive-fontana.webp',
      '/images/guides-editorial/urban-milano-madison-ballerine-ledwall.webp',
      '/images/guides-editorial/urban-milano-madison-photo-booth.webp',
    ],
    allowFaqPlate: true,
  },
  'g-202': {
    candidates: [
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/guides-editorial/philipps-plein-dinnershow.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/philipps-plein-monogram-bar.webp',
      '/images/seo-events/master/bobino-milano-cena-01.webp',
      '/images/guides-editorial/armani-prive-lounge.webp',
      '/images/guides-editorial/ceresio-pool-dusk.webp',
      '/images/seo-events/master/voya-rooftop-milan-cucina-01.webp',
      '/images/seo-events/master/mib-milano-interior-01.webp',
    ],
    allowFaqPlate: true,
  },
  'g-204': {
    candidates: [
      '/images/seo-events/master/voya-rooftop-nye-2027-07.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-08.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-09.webp',
      '/images/seo-events/master/voya-rooftop-milan-cucina-01.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-01.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-02.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-03.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-04.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-05.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-05.webp',
    ],
    allowFaqPlate: true,
  },
  'g-205': {
    candidates: [
      '/images/guides-editorial/philipps-plein-monogram-bar.webp',
      '/images/guides-editorial/philipps-plein-mezzanine.webp',
      '/images/guides-editorial/philipps-plein-dinnershow.webp',
      '/images/guides-editorial/philipps-plein-chandeliers.webp',
      '/images/guides-editorial/philipps-plein-bottle-parade.webp',
      '/images/venues/philipps-milano/philipps-milano-01.webp',
      '/images/venues/philipps-milano/philipps-milano-02.webp',
      '/images/venues/philipps-milano/philipps-milano-03.webp',
      '/images/venues/philipps-milano/philipps-milano-04.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
    ],
    allowFaqPlate: true,
  },
  'g-206': {
    candidates: [
      '/images/seo-events/master/capodanno-justme-gatsby-02.webp',
      '/images/seo-events/master/capodanno-justme-gatsby-03.webp',
      '/images/seo-events/master/justme-garda-01.webp',
      '/images/seo-events/master/justme-garda-02.webp',
      '/images/seo-events/master/capodanno-justme-gatsby-04.webp',
      '/images/seo-events/master/justme-garda-03.webp',
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/guides-editorial/just-me-dancefloor.webp',
      '/images/guides-editorial/just-me-exterior.webp',
      '/images/seo-events/master/capodanno-justme-milano-torre-branca.webp',
    ],
    allowFaqPlate: true,
  },
  'g-207': {
    candidates: [
      '/images/seo-events/master/capodanno-justme-gatsby-04.webp',
      '/images/guides-editorial/philipps-plein-bottle-parade.webp',
      '/images/guides-editorial/pineta-vip.webp',
      '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
      '/images/seo-events/master/voya-rooftop-nye-2027-07.webp',
      '/images/guides-editorial/philipps-plein-dinnershow.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/seo-events/master/tocqueville-13-04.webp',
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/seo-events/master/bobino-milano-cena-01.webp',
      '/images/guides-editorial/repvblic-vip-lounge.webp',
    ],
    allowFaqPlate: true,
  },
  'g-208': {
    candidates: [
      '/images/guides-editorial/repvblic-vip-lounge.webp',
      '/images/guides-editorial/the-club-prive-console.webp',
      '/images/guides-editorial/the-club-brera.webp',
      '/images/guides-editorial/repvblic-club.webp',
      '/images/guides-editorial/philipps-plein-monogram-bar.webp',
      '/images/guides-editorial/philipps-plein-bottle-parade.webp',
      '/images/guides-editorial/the-club-vip-bottles.webp',
      '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
      '/images/guides-editorial/just-me-vip-table.webp',
      '/images/guides-editorial/pineta-vip.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
    ],
    allowFaqPlate: true,
  },
  'g-209': {
    candidates: [
      '/images/guides-editorial/fiftyfive-loft.webp',
      '/images/seo-events/master/mib-milano-interior-01.webp',
      '/images/guides-editorial/bischeri-gala.webp',
      '/images/guides-editorial/gate-neon.webp',
      '/images/seo-events/master/bobino-milano-live-01.webp',
      '/images/seo-events/master/bobino-milano-party-01.webp',
      '/images/seo-events/master/bischeri-milano-02.webp',
      '/images/seo-events/master/magazzini-generali-interior-01.webp',
      '/images/guides-editorial/just-me-pavilion.webp',
      '/images/guides-editorial/voya-rooftop-20f.webp',
      '/images/guides-editorial/philipps-plein-dinnershow.webp',
    ],
    allowFaqPlate: true,
  },
};

const THEME_CANDIDATES = {
  terme: [
    '/images/guides-editorial/terminus-como-lake.webp',
    '/images/guides-editorial/palace-como-fireworks.webp',
    '/images/guides-editorial/barchetta-como-dining.webp',
    '/images/guides-editorial/terme-villa-gala.webp',
    '/images/guides-editorial/voya-rooftop-20f.webp',
    '/images/guides-editorial/ceresio-pool-dusk.webp',
    '/images/guides-editorial/just-me-vip-table.webp',
    '/images/guides-editorial/gattopardo-nave.webp',
  ],
  rooftop: [
    '/images/guides-editorial/ceresio-pool-dusk.webp',
    '/images/guides-editorial/voya-rooftop-20f.webp',
    '/images/guides-editorial/radio-skyline-dusk.webp',
    '/images/guides-editorial/bischeri-dinner.webp',
    '/images/guides-editorial/armani-prive-lounge.webp',
    '/images/seo-events/master/terrazza-gallia-milano.webp',
    '/images/seo-events/master/the-roof-milano.webp',
    '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
  ],
  dinner: [
    '/images/guides-editorial/bischeri-gala.webp',
    '/images/guides-editorial/fiftyfive-loft.webp',
    '/images/guides-editorial/gattopardo-nave.webp',
    '/images/guides-editorial/tom-milano-dinner.webp',
    '/images/guides-editorial/bischeri-dinner.webp',
    '/images/guides-editorial/pineta-vip.webp',
    '/images/guides-editorial/just-me-vip-table.webp',
    '/images/guides-editorial/voya-rooftop-20f.webp',
    '/images/seo-events/master/carlsberg-ol-01.webp',
    '/images/guides-editorial/apollo-navigli.webp',
    '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
  ],
  electronic: [
    '/images/guides-editorial/gate-neon.webp',
    '/images/guides-editorial/aria-dancefloor.webp',
    '/images/guides-editorial/apollo-navigli.webp',
    '/images/guides-editorial/repvblic-club.webp',
    '/images/guides-editorial/just-me-dancefloor.webp',
    '/images/guides-editorial/pineta-dancefloor.webp',
    '/images/guides-editorial/hollywood-corso-como.webp',
    '/images/guides-editorial/the-club-brera.webp',
    '/images/seo-events/master/fabrique-milano.webp',
    '/images/seo-events/master/amnesia-milano.webp',
    '/images/seo-events/master/alcatraz-milano.webp',
  ],
  clubbing: [
    '/images/guides-editorial/just-me-pavilion.webp',
    '/images/guides-editorial/gattopardo-nave.webp',
    '/images/guides-editorial/voya-rooftop-20f.webp',
    '/images/guides-editorial/aria-garden.webp',
    '/images/guides-editorial/just-me-vip-table.webp',
    '/images/guides-editorial/bischeri-gala.webp',
    '/images/guides-editorial/gate-neon.webp',
    '/images/guides-editorial/repvblic-club.webp',
    '/images/guides-editorial/fiftyfive-loft.webp',
    '/images/guides-editorial/the-club-brera.webp',
    '/images/guides-editorial/hollywood-corso-como.webp',
  ],
};

function extractInlineImgsFromGuide(guide: Guide, locale: LocaleCode): string[] {
  const out: string[] = [];
  for (const sec of guide.sections || []) {
    const html = getLocalizedText(sec.content, locale);
    const reImg = /<img\b[^>]*\bsrc="([^"]+)"/gi;
    let m: RegExpExecArray | null;
    while ((m = reImg.exec(html)) !== null) {
      out.push(m[1]);
    }
  }
  return out;
}

function isAriaSrc(src: string): boolean {
  return /\/aria-|aria-club/i.test(src);
}

function isWinterClosedAriaExcludedGuide(guideId: string): boolean {
  if (guideId === 'g-17' || guideId === 'g-185') return false;
  if (guideId === 'g-new-years-eve-2027' || guideId === 'g-87' || guideId === 'g-88') return true;
  const m = /^g-(\d+)$/.exec(guideId);
  if (!m) return false;
  const n = Number.parseInt(m[1], 10);
  return n >= 117 && n <= 220;
}

export function getGuideEditorialBundle(
  guide: Guide,
  locale: LocaleCode,
  localizedTitle: string,
  heroImg: string,
): GuideEditorialBundle {
  const shortLabel = getEditorialDisplayHeadline(guide.id, locale, localizedTitle);
  const tracker = new PerceptualPageTracker();
  tracker.mark(heroImg);
  for (const inl of extractInlineImgsFromGuide(guide, locale)) {
    tracker.mark(inl);
  }

  const singleSpec = SINGLE_VENUE_SPECS[guide.id];
  const guideInlines = GUIDE_INLINE_IMAGES_114[guide.id] || [];
  let orderedCandidates: string[];
  let allowFaq = true;

  if (singleSpec) {
    orderedCandidates = singleSpec.strictVenueOnly
      ? [...singleSpec.candidates, ...guideInlines]
      : [...singleSpec.candidates, ...guideInlines, ...GLOBAL_EDITORIAL_FALLBACK_SRCS];
    allowFaq = singleSpec.allowFaqPlate;
  } else if (TERME_IDS.has(guide.id)) {
    orderedCandidates = [...guideInlines, ...THEME_CANDIDATES.terme, ...GLOBAL_EDITORIAL_FALLBACK_SRCS];
  } else if (ROOFTOP_IDS.has(guide.id)) {
    orderedCandidates = [...guideInlines, ...THEME_CANDIDATES.rooftop, ...GLOBAL_EDITORIAL_FALLBACK_SRCS];
  } else if (DINNER_IDS.has(guide.id)) {
    orderedCandidates = [...guideInlines, ...THEME_CANDIDATES.dinner, ...GLOBAL_EDITORIAL_FALLBACK_SRCS];
  } else if (ELECTRONIC_IDS.has(guide.id)) {
    orderedCandidates = [...guideInlines, ...THEME_CANDIDATES.electronic, ...GLOBAL_EDITORIAL_FALLBACK_SRCS];
  } else {
    orderedCandidates = [...guideInlines, ...THEME_CANDIDATES.clubbing, ...GLOBAL_EDITORIAL_FALLBACK_SRCS];
  }

  if (isWinterClosedAriaExcludedGuide(guide.id)) {
    orderedCandidates = orderedCandidates.filter((src) => !isAriaSrc(src));
  }

  const stripPlates: EditorialPlate[] = [];
  for (let i = 0; i < 4; i++) {
    const picked = tracker.takeFirst(orderedCandidates);
    if (picked) stripPlates.push(describeSrc(picked, shortLabel, locale));
  }

  const chapterPlates: EditorialPlate[] = [];
  for (let i = 0; i < 4; i++) {
    const picked = tracker.takeFirst(orderedCandidates);
    if (picked) chapterPlates.push(describeSrc(picked, shortLabel, locale));
  }

  let faqPlate: EditorialPlate | null = null;
  if (allowFaq) {
    const pickedFaq = tracker.takeFirst(orderedCandidates);
    if (pickedFaq) faqPlate = describeSrc(pickedFaq, shortLabel, locale);
  }

  const heroLead = describeSrc(heroImg, shortLabel, locale);
  return {
    heroSlides: [
      {
        src: heroImg,
        caption: shortLabel,
        district: TERME_IDS.has(guide.id)
          ? localizePlateString('Lombardia & Lago di Como', locale)
          : heroLead.district,
      },
    ],
    stripPlates,
    chapterPlates,
    faqPlate,
  };
}

const EXPLORER_ITEM_VENUE_POOL_MAP: Record<string, string[]> = {
  sirmione: [
    '/images/guides-editorial/terme-villa-gala.webp',
    '/images/guides-editorial/terminus-como-lake.webp',
    '/images/guides-editorial/barchetta-como-dining.webp',
  ],
  'just-me': VENUE_PHOTO_CANDIDATES['just-me-milano'],
  'justme-milano': VENUE_PHOTO_CANDIDATES['just-me-milano'],
  pineta: VENUE_PHOTO_CANDIDATES['pineta-club-milano'],
  'pineta-milano': VENUE_PHOTO_CANDIDATES['pineta-club-milano'],
  voya: VENUE_PHOTO_CANDIDATES['voya-rooftop-milan'],
  'voya-milano': VENUE_PHOTO_CANDIDATES['voya-rooftop-milan'],
  philipps: VENUE_PHOTO_CANDIDATES['philipps-milano'],
  repvblic: VENUE_PHOTO_CANDIDATES['repvblic-milano'],
  aria: VENUE_PHOTO_CANDIDATES['aria-club-milano'],
  '55-milano': VENUE_PHOTO_CANDIDATES['55-milano'],
  gattopardo: VENUE_PHOTO_CANDIDATES['gattopardo-milano'],
  'the-club': VENUE_PHOTO_CANDIDATES['the-club-milano'],
  hollywood: VENUE_PHOTO_CANDIDATES['hollywood-club-milano'],
  '11clubroom': VENUE_PHOTO_CANDIDATES['11-clubroom'],
};

export function resolveDistinctGuidePageMedia(
  guide: Guide,
  venuesPool: Venue[],
  otherGuides: Guide[],
  bundle: GuideEditorialBundle,
  explorerData?: TasteExplorerData | null,
  locale: LocaleCode = 'it',
): ResolvedGuidePageMedia {
  const tracker = new PerceptualPageTracker();

  for (const p of bundle.heroSlides) tracker.mark(p.src);
  for (const p of bundle.stripPlates) tracker.mark(p.src);

  (guide.sections || []).forEach((_, idx) => {
    const isLight = idx % 2 === 0;
    const isLastDark = !isLight && idx === guide.sections.length - 1 && idx >= 3;
    if (idx >= 1 && !isLastDark && bundle.chapterPlates[idx - 1]) {
      tracker.mark(bundle.chapterPlates[idx - 1].src);
    }
  });

  if (guide.faqs && guide.faqs.length > 0 && bundle.faqPlate) {
    tracker.mark(bundle.faqPlate.src);
  }
  for (const inl of extractInlineImgsFromGuide(guide, locale)) {
    tracker.mark(inl);
  }

  let adjustedExplorer: TasteExplorerData | null = explorerData ?? null;
  const partnerCards: Array<{ venue: Venue; coverSrc: string }> = [];
  const excludeAria = isWinterClosedAriaExcludedGuide(guide.id);
  const effectiveVenuesPool = excludeAria
    ? venuesPool.filter((v) => v.id !== 'v-aria' && v.slugs.en !== 'aria-club-milano')
    : venuesPool;
  const effectiveFallbacks = excludeAria
    ? GLOBAL_EDITORIAL_FALLBACK_SRCS.filter((src) => !isAriaSrc(src))
    : GLOBAL_EDITORIAL_FALLBACK_SRCS;

  if (adjustedExplorer && adjustedExplorer.items.length > 0) {
    const clonedItems = adjustedExplorer.items.map((it, idx) => {
      if (idx === 0) {
        if (tracker.canUse(it.image)) {
          tracker.mark(it.image);
          return it;
        }
        const altPool = [
          ...(EXPLORER_ITEM_VENUE_POOL_MAP[it.id] || []),
          ...effectiveFallbacks,
        ];
        const alt = tracker.takeFirst(altPool);
        return alt ? { ...it, image: alt } : it;
      }
      return it;
    });
    adjustedExplorer = { ...adjustedExplorer, items: clonedItems };
  } else {
    for (const venue of effectiveVenuesPool) {
      if (partnerCards.length >= 6) break;
      const slugEn = venue.slugs.en;
      const vPool = VENUE_PHOTO_CANDIDATES[slugEn];
      if (vPool && vPool.length > 0) {
        const picked = tracker.takeFirst(vPool);
        if (picked) {
          partnerCards.push({ venue, coverSrc: picked });
        }
        // If all authentic photos of this venue were already shown above (e.g. g-20 REPVBLIC),
        // skip self-card so we never show another venue's photo under this venue's name!
      } else {
        const fallback = tracker.takeFirst(effectiveFallbacks);
        if (fallback) {
          partnerCards.push({ venue, coverSrc: fallback });
        }
      }
    }
  }

  const relatedGuideCards: Array<{ guide: Guide; coverSrc: string }> = [];
  const strictSpec = SINGLE_VENUE_SPECS[guide.id]?.strictVenueOnly ? SINGLE_VENUE_SPECS[guide.id] : null;
  for (const rg of otherGuides) {
    const rawRgPool = strictSpec
      ? [
          GUIDE_HERO_IMAGES_114[rg.id] || rg.image || '',
          ...(GUIDE_INLINE_IMAGES_114[rg.id] || []),
          ...strictSpec.candidates,
        ].filter(Boolean)
      : [
          GUIDE_HERO_IMAGES_114[rg.id] || rg.image || '',
          ...(GUIDE_INLINE_IMAGES_114[rg.id] || []),
          getGuideCardCover(rg.id),
          ...effectiveFallbacks,
        ].filter(Boolean);
    const rgPool = excludeAria ? rawRgPool.filter((src) => !isAriaSrc(src)) : rawRgPool;
    const picked = tracker.takeFirst(rgPool) || (strictSpec ? strictSpec.candidates[0] : effectiveFallbacks[0]);
    relatedGuideCards.push({ guide: rg, coverSrc: picked });
  }

  return {
    partnerCards,
    relatedGuideCards,
    explorerData: adjustedExplorer,
  };
}

const CARD_COVER_POOL = [
  '/images/guides-editorial/just-me-pavilion.webp',
  '/images/guides-editorial/ceresio-pool-dusk.webp',
  '/images/guides-editorial/gattopardo-nave.webp',
  '/images/guides-editorial/voya-rooftop-20f.webp',
  '/images/guides-editorial/aria-garden.webp',
  '/images/guides-editorial/bischeri-gala.webp',
  '/images/guides-editorial/gate-neon.webp',
  '/images/guides-editorial/armani-prive-lounge.webp',
  '/images/guides-editorial/fiftyfive-loft.webp',
];

export function getGuideCardCover(guideId: string): string {
  if (TERME_IDS.has(guideId)) return '/images/venues/editorial/qc-terme-san-pellegrino-card.webp';
  if (ROOFTOP_IDS.has(guideId)) return '/images/guides-editorial/ceresio-pool-dusk.webp';
  if (DINNER_IDS.has(guideId)) return '/images/guides-editorial/bischeri-gala.webp';
  if (ELECTRONIC_IDS.has(guideId)) return '/images/guides-editorial/gate-neon.webp';
  const num = Number.parseInt(guideId.replace(/[^0-9]/g, ''), 10);
  const idx = Number.isFinite(num) ? Math.abs(num) % CARD_COVER_POOL.length : 0;
  return CARD_COVER_POOL[idx];
}
