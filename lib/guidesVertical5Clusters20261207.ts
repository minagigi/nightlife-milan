// Vertical 5 Clusters 2026-12-07 (35 native locales of ALL_35_LOCALES, zero EN fallback, zero cross-page <p> boilerplate):
// - g-154: Philipp Plein Club · Philipp's Milano · The Plein Hotel (NYE 2027 350/100/70 EUR, 2p Gran Gala 1,000-2,500 EUR, Risotto 24K 40 EUR, Golden Crunch 250 EUR, VIP 1,000-10,000 EUR)
// - g-155: Milan Heated Indoor Rooftops in Winter (Voya Rooftop 20F #1, The Dome 7F #2, Dazi Glass Pavilion; Gallia SOLD OUT, Ceresio 7 Closed; zero Terrazza 21 / MA.RE / Radio Rooftop / Gattopardo)
// - g-156: Voya Rooftop Milan 20th Floor (85 m) 3 Official Formulas: NYE 6-Course Gala (300/360 EUR, 20:00-05:00), Christmas in the Sky Dec 25 (100/120 EUR, 12:30) & Sunset Aperitivo (19:00-23:30)
// - g-157: Just Me Milano Torre Branca 7/7 + NYE Milan (300/80 EUR) + JustMe Garda Lake (130/70 Gran Buffet/20 EUR) + Orthodox NYE Jan 13, 2027 (19:30 Silver 60 / Gold 80 / 23:30 Club 20 EUR)
// - g-158: From Milan & MXP/LIN/BGY to All 4 Super G Alpine Clubs (Courmayeur + The Box, Plan Torrette Breuil-Cervinia 2,450 m, Madonna di Campiglio + Zangola 21+, Cortina Faloria 2,123 m; VIP 1,000/1,200 EUR & Official Listini)
import { localePrefix, type LocaleCode } from './i18n/localeRegistry';
import {
  ALL_35_LOCALES,
  EXISTING_14_GUIDE_SLUGS_35,
  getLocalizedGenreSlug35,
  getLocalizedSeoPagePath35,
  getLocalizedVenueSlug35,
  getLocalizedZoneSlug35,
} from './i18n/localizedSlugs35';
import { getZoneLocalized35, getGenreLocalized35 } from './i18n/zonesAndGenres35';
import { getLocalizedDir35 } from './i18n/dirTokens35';
import { GUIDE_100_SLUGS_MAP } from './i18n/guideSlugs100Map';
import { TERME_PILLAR_35 } from './i18n/pillarTerme35';
import { CLUBBING_PILLAR_35 } from './i18n/pillarClubbing35';
import { GSC_BATCH_20261122_LEX } from './i18n/pillarGuides20261122';
import { GSC_BATCH_20261206_S3_UI_35 } from './i18n/pillarGuides20261206S3';
import { PARTNER_BOOST_20261207_LEX } from './i18n/pillarPartnerBoost20261207';
import {
  VERTICAL_5CLUSTERS_20261207_LEX,
  VERTICAL_5CLUSTERS_SLUGS_35,
  type Vertical5ClusterGuideId,
  type Vertical5ClustersLexicon35,
  type VerticalGuideClusterCopy,
} from './i18n/pillarVertical5Clusters20261207';
import {
  SUPER_G_LISTINI,
  SUPER_G_VENUES,
  getSuperGListinoCopy35,
  superGCategoryName,
  superGListinoDetailLabel,
} from './superGListini';
import { capodannoCategoryPath, capodannoEventPath, capodannoPath } from './capodanno/routes';
import { getPhilippsNyeContent } from './capodanno/philipps35';
import { getPhilippsMenuUi35 } from './philippsMenu35';
import { getVoyaNyeContent } from './capodanno/voya35';
import { getWhatsappVenueNyeContent } from './capodanno/whatsappVenues35';
import { getOrthodoxNyeJustMeContent, orthodoxNyeJustMePath } from './orthodox-nye/justme35';
import { christmasVoyaPath, getChristmasVoyaContent } from './christmas/voya35';
import { MusicGenre, type FAQ, type Guide, type GuideSection, type LocalizedString } from './types';

export { VERTICAL_5CLUSTERS_SLUGS_35 };

const WA_LINK = 'https://wa.me/393519127047';
const VERTICAL_APPLIED_FLAG = Symbol.for('nightlifemilan.vertical5Clusters20261207');

const VERTICAL_GUIDE_IDS: readonly Vertical5ClusterGuideId[] = [
  'g-154',
  'g-155',
  'g-156',
  'g-157',
  'g-158',
] as const;

const CLUSTER_HERO_IMAGES: Readonly<Record<Vertical5ClusterGuideId, string>> = {
  'g-154': '/images/guides-editorial/philipps-plein-dinnershow.webp',
  'g-155': '/images/guides-editorial/voya-rooftop-20f.webp',
  'g-156': '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-05.webp',
  'g-157': '/images/guides-editorial/just-me-pavilion.webp',
  'g-158': '/images/seo-events/master/super-g-cortina-03.webp',
};

const CLUSTER_RELATED_GENRES: Readonly<Record<Vertical5ClusterGuideId, MusicGenre[]>> = {
  'g-154': [MusicGenre.HOUSE, MusicGenre.COMMERCIAL],
  'g-155': [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.LIVE_MUSIC],
  'g-156': [MusicGenre.HOUSE, MusicGenre.COMMERCIAL],
  'g-157': [MusicGenre.HOUSE, MusicGenre.COMMERCIAL],
  'g-158': [MusicGenre.HOUSE, MusicGenre.COMMERCIAL],
};

function lex(locale?: LocaleCode): Vertical5ClustersLexicon35 {
  if (!locale) return VERTICAL_5CLUSTERS_20261207_LEX.en;
  return VERTICAL_5CLUSTERS_20261207_LEX[locale] || VERTICAL_5CLUSTERS_20261207_LEX.en;
}

function guideCopy(id: Vertical5ClusterGuideId, locale?: LocaleCode): VerticalGuideClusterCopy {
  const lx = lex(locale);
  if (id === 'g-154') return lx.g154;
  if (id === 'g-155') return lx.g155;
  if (id === 'g-156') return lx.g156;
  if (id === 'g-157') return lx.g157;
  return lx.g158;
}

export function sanitizeVerticalText(raw: string, locale?: LocaleCode): string {
  const lx = lex(locale);
  let base = (raw || '')
    .replace(/\u2014/g, '-')
    .replace(/\u2013/g, '-')
    .replace(/\u2605/g, '*')
    .replace(/[!\u00a1\uff01]/g, '.')
    .replace(/\+\s*20%/g, '(20%)')
    .replace(/\+\s*15%/g, '(15%)')
    .replace(
      /\b20%\s*(?:de\s+)?(?:Servizio\s+di\s+Conciergerie|Conciergerie\s+Service|Concierge\s+Service|Service\s+de\s+Conciergerie|Servicio\s+de\s+Conserjer[ií]a|Serviço\s+de\s+Concierge)(?:\s*(?:&|&amp;|and|e|et|y|und)\s*Transaction\s*Fees)?/gi,
      lx.fee20Label,
    )
    .replace(/\bStripe\b/gi, 'Online Checkout')
    .replace(/Roberto\s+Cavalli/gi, 'Just Me Milano')
    .replace(/Priv[eéè]\s+Cavalli/gi, 'VIP Lounge')
    .replace(/Il\s+Gattopardo(?:\s+Milano)?/gi, '55 Milano')
    .replace(/Gattopardo/gi, '55 Milano')
    .replace(/Гаттопардо/gi, '55 Milano')
    .replace(/غاتوباردو/gi, '55 Milano')
    .replace(/Radio\s+Rooftop(?:\s+(?:Bar\s+)?Milan(?:o)?)?/gi, 'The Dome Milano')
    .replace(/Terrazza\s+Duomo\s*21/gi, 'The Dome Milano')
    .replace(/Terrazza\s*21/gi, 'The Dome Milano')
    .replace(/Duomo\s*21(?!\d)/gi, 'The Dome Milano')
    .replace(/\bMA\.RE\b/gi, 'The Dome Milano')
    .replace(/Teatro\s+Lirico(?:\s+Giorgio\s+Gaber)?/gi, 'Rotonda della Besana')
    .replace(/\bGiorgio\s+Gaber\b/gi, 'Rotonda della Besana')
    .replace(/\bGaber\b/gi, 'Besana')
    .replace(/Teatro\s+Nazionale/gi, 'Rotonda della Besana')
    .replace(/Stage\s+Entertainment/gi, 'Nightlife Milan')
    .replace(/diritti\s+di\s+prenotazione/gi, lx.fee20Label)
    .replace(/diritti\s+d['’]agenzia/gi, lx.fee20Label)
    .replace(/Open\s*Wine/gi, lx.unlimitedWine)
    .replace(/\b237,60\b/g, '198')
    .replace(/\bTBA\b/g, lx.waQuote)
    .replace(/to\s+be\s+announced/gi, lx.waQuote)
    .replace(/zero\s+unconfirmed\s+prices/gi, lx.fee20Label)
    .replace(/zero[-\s]commission/gi, lx.listRateBankWa)
    .replace(/0%\s*(?:partner\s*)?(?:agency|commission|fee|markup|surcharge)/gi, lx.listRateBankWa)
    .replace(/0%\s*partner/gi, lx.listRateBankWa)
    .replace(/zero\s+agency/gi, lx.listRateBankWa)
    .replace(/no\s+(?:agency\s+)?commission/gi, lx.listRateBankWa)
    .replace(/cash\s+upon\s+arrival/gi, lx.xceedOfficial)
    .replace(/\bcashier\b/gi, 'official reception desk')
    .replace(/without\s+any\s+(?:agency\s+)?(?:fee|markup)/gi, lx.listRateBankWa)
    .replace(/zero[-\s]markup/gi, lx.listRateBankWa)
    .replace(/hidden\s+(?:ticketing\s+)?surcharges?/gi, 'ticketing surcharges')
    .replace(/no\s+hidden\s+fees?/gi, lx.fee20Label)
    .replace(/zero\s+fees?\b/gi, lx.listRateBankWa)
    .replace(/a\s+zero\s+fee/gi, lx.listRateBankWa)
    .replace(/null\s+(?:Vermittlungs)?gebühr/gi, lx.listRateBankWa)
    .replace(/ohne\s+(?:Vermittlungs)?gebühr/gi, lx.listRateBankWa)
    .replace(/keine\s+(?:Vermittlungs)?gebühr/gi, lx.listRateBankWa)
    .replace(/senza\s+commission\w*/gi, lx.listRateBankWa)
    .replace(/zero\s+commission\w*/gi, lx.listRateBankWa)
    .replace(/nessuna\s+commission\w*/gi, lx.listRateBankWa)
    .replace(/sin\s+comisi[oó]n\w*/gi, lx.listRateBankWa)
    .replace(/sans\s+(?:frais|commission)\w*/gi, lx.listRateBankWa)
    .replace(/z[eé]ro\s+(?:frais|commission)\w*/gi, lx.listRateBankWa)
    .replace(/sem\s+comiss\w*/gi, lx.listRateBankWa)
    .replace(/geen\s+commissie/gi, lx.listRateBankWa)
    .replace(/bez\s+prowizji/gi, lx.listRateBankWa)
    .replace(/без\s+комисси\S*/gi, lx.listRateBankWa)
    .replace(/(^|[^0-9.,])0\s?%/g, `$1${lx.listRateBankWa}`)
    .replace(/\+39\s*335\s*529\s*0025/g, '+39 351 912 7047')
    .replace(/338\s*629\s*8968/g, '351 912 7047')
    .replace(/352\s*065\s*1789/g, '351 912 7047')
    .replace(/Top\s+Player/gi, 'Nightlife Milan')
    .replace(/Alessandro\s+Conti/gi, 'Nightlife Milan')
    .replace(/gestionalenice/gi, 'nightlifemilan')
    .replace(/lovesuperg/gi, 'nightlifemilan')
    .replace(/ilovesocialclub/gi, 'nightlifemilan')
    .replace(/errezetaevents/gi, 'nightlifemilan');

  if (locale === 'ro') {
    base = base
      .replace(/\u015f/g, 'ș')
      .replace(/\u015e/g, 'Ș')
      .replace(/\u0163/g, 'ț')
      .replace(/\u0162/g, 'Ț');
  }
  if (locale === 'it') {
    base = base
      .replace(/\bPrive\b/g, 'Privé')
      .replace(/\bprive\b/g, 'privé')
      .replace(/\bPrivè\b/g, 'Privé')
      .replace(/\bprivè\b/g, 'privé')
      .replace(/\bCitta\b/g, 'Città')
      .replace(/\bUniversita\b/g, 'Università')
      .replace(/\bEta\b/g, 'Età')
      .replace(/\bpiu\b/g, 'più')
      .replace(/\bgiovedi\b/g, 'giovedì')
      .replace(/\bmercoledi\b/g, 'mercoledì')
      .replace(/\bvenerdi\b/g, 'venerdì');
  }
  return base;
}

function escapeHtml(text: string, locale?: LocaleCode): string {
  return sanitizeVerticalText(text, locale)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function scrubSharedPlainText(rawText: string, locale: LocaleCode): string {
  const lx = lex(locale);
  const cleaned = (rawText || '')
    .replace(/(?:18|21|23|25)\s?\+/g, '')
    .replace(/Villa\s+Fenaroli[^.<;\n]{0,120}?\b100\s*(?:EUR|€)?/gi, `Villa Fenaroli (${lx.waQuote})`)
    .replace(/55\s+Milano(\s*\([^)]{1,60}\))?\s*,\s*55\s+Milano/gi, '55 Milano$1');
  return sanitizeVerticalText(cleaned, locale);
}

function createLazyLocalizedString(getter: (locale: LocaleCode) => string): LocalizedString {
  const obj = {} as LocalizedString;
  for (const loc of ALL_35_LOCALES) {
    Object.defineProperty(obj, loc, {
      enumerable: true,
      configurable: true,
      get() {
        return getter(loc);
      },
    });
  }
  return obj;
}

function createDynamicVerticalSlugs(id: Vertical5ClusterGuideId): Record<LocaleCode, string> {
  const obj = {} as Record<LocaleCode, string>;
  for (const loc of ALL_35_LOCALES) {
    Object.defineProperty(obj, loc, {
      enumerable: true,
      configurable: true,
      get() {
        return (
          GUIDE_100_SLUGS_MAP[id]?.[loc] ||
          VERTICAL_5CLUSTERS_SLUGS_35[id][loc] ||
          VERTICAL_5CLUSTERS_SLUGS_35[id].en
        );
      },
    });
  }
  return obj;
}

function venueUrl(canonicalVenueSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('clubs', locale)}/${getLocalizedVenueSlug35(canonicalVenueSlug, locale)}`;
}

function guideUrl(id: string, locale: LocaleCode): string {
  const map =
    GUIDE_100_SLUGS_MAP[id] ||
    EXISTING_14_GUIDE_SLUGS_35[id] ||
    (VERTICAL_5CLUSTERS_SLUGS_35 as Record<string, Record<LocaleCode, string>>)[id];
  const slug = map?.[locale] || map?.en || id;
  return `${localePrefix(locale)}/${getLocalizedDir35('guides', locale)}/${slug}`;
}

function zoneUrl(canonicalZoneSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('zones', locale)}/${getLocalizedZoneSlug35(canonicalZoneSlug, locale)}`;
}

function zoneLabel(canonicalZoneSlug: string, fallback: string, locale: LocaleCode): string {
  const z = getZoneLocalized35(canonicalZoneSlug, locale);
  return z?.name || fallback;
}

function genreUrl(genreSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('genres', locale)}/${getLocalizedGenreSlug35(genreSlug, locale)}`;
}

function genreLabel(genreSlug: string, fallback: string, locale: LocaleCode): string {
  const g = getGenreLocalized35(genreSlug, locale);
  return g?.name || fallback;
}

function hubUrl(canonicalPath: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}${getLocalizedSeoPagePath35(canonicalPath, locale)}`;
}

function linkTag(href: string, label: string, locale?: LocaleCode): string {
  return `<a href="${escapeHtml(href, locale)}" class="underline decoration-current/55 underline-offset-4 hover:opacity-75 transition-opacity">${escapeHtml(label, locale)}</a>`;
}

function makeTable(
  headers: string[],
  rows: string[][],
  locale: LocaleCode,
  rawHtmlLastCol = false,
  rawHtmlFirstCol = false,
): string {
  const ths = headers
    .map((h) => `<th class="border border-current/20 px-3 py-2 text-left font-semibold">${escapeHtml(h, locale)}</th>`)
    .join('');
  const trs = rows
    .map((r) => {
      const tds = r
        .map((cell, idx) => {
          const isRaw = (rawHtmlLastCol && idx === r.length - 1) || (rawHtmlFirstCol && idx === 0);
          return `<td class="border border-current/15 px-3 py-2 align-top">${isRaw ? sanitizeVerticalText(cell, locale) : escapeHtml(cell, locale)}</td>`;
        })
        .join('');
      return `<tr>${tds}</tr>`;
    })
    .join('');
  return `<div class="overflow-x-auto my-5"><table class="min-w-full border-collapse text-sm"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
}

export function getVertical5Clusters20261207DisplayHeadline(
  guideId: string,
  locale: LocaleCode,
): string | null {
  if (
    guideId !== 'g-154' &&
    guideId !== 'g-155' &&
    guideId !== 'g-156' &&
    guideId !== 'g-157' &&
    guideId !== 'g-158'
  ) {
    return null;
  }
  const gc = guideCopy(guideId, locale);
  return sanitizeVerticalText(gc.disp, locale);
}

// ============================================================================
// SHARED CLEAN TABLES (PARTNER MATRIX, CLOSED AUDIT, METRO & AIRPORT LOGISTICS)
// ============================================================================

interface VerticalTablesLocalePack {
  floor20: string;
  floor7: string;
  daziGlass: string;
  sirmioneNye: string;
  trM3: string;
  trM5Portello: string;
  trDuomo: string;
  trCadorna: string;
  trGaribaldi: string;
  trAirCorridors: string;
  trAirTimes: string;
  phFirstCourses: string;
  phPlateauRoyal: string;
  phGoldenCrunch: string;
  phTomahawkSukaru: string;
  phPizzaMaddly: string;
  r155GlazingTitle: string;
  r155GlazingDesc: string;
  r155SkylineTitle: string;
  r155SkylineDesc: string;
  r155DomeTitle: string;
  r155DomeDesc: string;
  r155LogisticsTitle: string;
  r155LogisticsDesc: string;
  voyaSunsetNotes: string;
  voyaDinnerFormula: string;
  voyaDinnerNotes: string;
  jm77Aperitivo: string;
  jm77DinnerVip: string;
  jm77DomeNotes: string;
  rtCourmayeur: string;
  rtCervinia: string;
  rtCampiglio: string;
  rtZangola: string;
  rtCortina: string;
}

const VERTICAL_TABLES_A_35: Partial<Record<LocaleCode, VerticalTablesLocalePack>> = {
  en: {
    floor20: '20th Floor',
    floor7: '7th Floor',
    daziGlass: 'Heated neoclassical glass pavilion at Arco della Pace',
    sirmioneNye: 'Lake Garda thermal pools NYE until 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (night bus N25/N26) · Garage Manin & Piazza Repubblica underground parking',
    trM5Portello: 'ATM M5 Portello (6 min walk) · Piazza Gino Valle covered garage & Viale Papa taxi stand',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz & Piazza Borromeo access',
    trCadorna: 'Cadorna Malpensa Express rail hub (36 min to MXP) · Viale Alemagna & Sempione parking',
    trGaribaldi: 'Porta Garibaldi high-speed rail & airport hub · Via Messina & Porta Nuova 24h garages',
    trAirCorridors: 'Private NCC chauffeur vans & A4 / A5 / A27 alpine motorways',
    trAirTimes: 'LIN M4 (12 min San Babila) · MXP Express (36 min) · BGY A4 shuttle (50 min)',
    phFirstCourses: 'Italian saffron risotto finished with 24K gold (40 EUR) · Egg tagliolini with Mazara red shrimp tartare & stracciatella (45 EUR) · Wagyu beef ravioli with Parmesan cream & truffle (48 EUR)',
    phPlateauRoyal: 'Crustaceans, molluscs, carpacci & pairing sauces (single gratin options: Amélie oysters 12 EUR/pc · Mazara red prawn 15 EUR/pc · Langoustine 15 EUR/pc)',
    phGoldenCrunch: 'Crispy potatoes with Himalayan pink salt, caviar & 24K gold flakes (250 EUR) · Shrimp roll finished with 24K gold (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk with 24K gold, grilled potatoes, Yamagata shiitake & spinach for 2 guests (600 EUR) · Showpiece sashimi, nigiri & special rolls (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu & black truffle signature pizza (1.400 EUR)',
    r155GlazingTitle: 'Glazing & 21°C Indoor Climate',
    r155GlazingDesc: 'Floor-to-ceiling anti-condensation glass facade · Constant 21°C indoor heating · Zero wind exposure',
    r155SkylineTitle: '360° Skyline & Alpine Horizon',
    r155SkylineDesc: 'Unobstructed 85 m view: CityLife Three Towers, Porta Nuova spires, San Siro & snow-capped Alps',
    r155DomeTitle: 'Cathedral Spires & M1/M3 Access',
    r155DomeDesc: 'Climate-controlled indoor dining salon & winter veranda 120 m from Duomo metro exit',
    r155LogisticsTitle: 'Direct Lift, Cloakroom & Covered Garage',
    r155LogisticsDesc: 'High-speed lobby elevator, attended winter coat check & Piazza Gino Valle underground parking outside Area C',
    voyaSunsetNotes: 'Signature mixology, gourmet chef finger food & heated perimeter window tables facing CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Panoramic À la Carte Dinner & Voya Experience Gift Cards (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Reserved glass-side tables for couples, birthdays & private receptions on the 20th floor (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) & Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Gourmet Restaurant & Heated Crystal Dome VIP Tables',
    jm77DomeNotes: 'Heated winter glass pavilion by Italo Rota beneath the 108 m Torre Branca · Seasonal VIP bottle tables 320 - 640 EUR',
    rtCourmayeur: 'Milan -> A4/A5 Mont Blanc (~2h15 · 215 km) · MXP ~1h55',
    rtCervinia: 'Milan -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2h20 · 185 km) · MXP ~1h50',
    rtCampiglio: 'Milan -> A4 Brescia Est + SS237 (~2h50 · 220 km) · BGY ~2h05',
    rtZangola: '250 m from Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milan -> A4/A27 Belluno + SS51 (~4h15 · 410 km) · Venice VCE ~1h50',
  },
  it: {
    floor20: '20° Piano',
    floor7: '7° Piano',
    daziGlass: 'Padiglione neoclassico vetrato e riscaldato all\'Arco della Pace',
    sirmioneNye: 'Piscine termali sul Lago di Garda a Capodanno fino alle 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (bus notturni N25/N26) · Garage Manin e autosilo Piazza della Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min a piedi) · Autosilo coperto Piazza Gino Valle e posteggio taxi Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz e accesso Piazza Borromeo',
    trCadorna: 'Snodo ferroviario Cadorna Malpensa Express (36 min da MXP) · Parcheggi Viale Alemagna e Sempione',
    trGaribaldi: 'Stazione Alta Velocità Porta Garibaldi · Garage H24 Via Messina e Porta Nuova',
    trAirCorridors: 'Transfer NCC Classe V e corridoi autostradali alpini A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min San Babila) · MXP Express (36 min) · Navetta BGY A4 (50 min)',
    phFirstCourses: 'Risotto allo zafferano italiano e oro 24K (40 EUR) · Tagliolini all\'uovo con tartare di gambero rosso di Mazara e stracciatella (45 EUR) · Ravioli di Wagyu con crema di Parmigiano e tartufo (48 EUR)',
    phPlateauRoyal: 'Crostacei, molluschi, carpacci e salse in abbinamento (anche singoli gratinati: Ostriche Amélie 12 EUR/pz · Gambero rosso di Mazara 15 EUR/pz · Scampi 15 EUR/pz)',
    phGoldenCrunch: 'Patate croccanti con sale rosa dell\'Himalaya, caviale e scaglie di oro 24K (250 EUR) · Roll di gamberi con oro 24K (210 EUR)',
    phTomahawkSukaru: 'Tomahawk di Wagyu con oro 24K, patate alla brace, funghi shiitake di Yamagata e spinaci per 2 persone (600 EUR) · Selezione scenografica di sashimi, nigiri e special rolls (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu e tartufo nero (1.400 EUR)',
    r155GlazingTitle: 'Vetrate Continue e Clima Interno a 21°C',
    r155GlazingDesc: 'Facciata vetrata anti-condensa a tutta altezza · Climatizzazione costante a 21°C · Zero vento esterno',
    r155SkylineTitle: 'Orizzonte Panoramico 360° e Alpi',
    r155SkylineDesc: 'Vista libera a 85 m su Tre Torri CityLife, guglie di Porta Nuova, San Siro e arco alpino innevato',
    r155DomeTitle: 'Vista Guglie del Duomo e Metro M1/M3',
    r155DomeDesc: 'Salone interno climatizzato e veranda invernale protetta a 120 m dall\'uscita M1/M3 Duomo',
    r155LogisticsTitle: 'Ascensore Diretto, Guardaroba e Autosilo',
    r155LogisticsDesc: 'Ascensore rapido dalla hall, guardaroba cappotti custodito e autosilo coperto Piazza Gino Valle fuori Area C',
    voyaSunsetNotes: 'Signature cocktail, finger food gourmet e tavoli riscaldati lato vetrata su CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Cena Panoramica alla Carta e Voya Experience Gift Card (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Tavoli perimetrali riservati al 20° piano per coppie, compleanni ed eventi privati (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) e Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Ristorante Gourmet e Tavoli VIP Cupola Riscaldata',
    jm77DomeNotes: 'Cupola vetrata invernale firmata Italo Rota sotto i 108 m della Torre Branca · Tavoli VIP stagionali 320 - 640 EUR',
    rtCourmayeur: 'Milano -> A4/A5 Monte Bianco (~2h15 · 215 km) · MXP ~1h55',
    rtCervinia: 'Milano -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2h20 · 185 km) · MXP ~1h50',
    rtCampiglio: 'Milano -> A4 Brescia Est + SS237 (~2h50 · 220 km) · BGY ~2h05',
    rtZangola: 'A 250 m dal Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milano -> A4/A27 Belluno + SS51 (~4h15 · 410 km) · Venezia VCE ~1h50',
  },
  es: {
    floor20: 'Planta 20',
    floor7: 'Planta 7',
    daziGlass: 'Pabellón neoclásico acristalado y climatizado junto al Arco della Pace',
    sirmioneNye: 'Piscinas termales en el Lago de Garda en Nochevieja hasta las 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (autobús nocturno N25/N26) · Garaje Manin y parking subterráneo Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min a pie) · Garaje cubierto Piazza Gino Valle y parada de taxi Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garaje Diaz y acceso Piazza Borromeo',
    trCadorna: 'Estación Cadorna Malpensa Express (36 min a MXP) · Aparcamiento Viale Alemagna y Sempione',
    trGaribaldi: 'Nodo ferroviario Porta Garibaldi · Garajes 24h Via Messina y Porta Nuova',
    trAirCorridors: 'Chófer privado NCC Clase V y autopistas alpinas A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min San Babila) · MXP Express (36 min) · Lanzadera BGY A4 (50 min)',
    phFirstCourses: 'Risotto de azafrán italiano y oro 24K (40 EUR) · Tagliolini al huevo con tartar de gamba roja de Mazara y stracciatella (45 EUR) · Raviolis de Wagyu con crema de parmesano y trufa (48 EUR)',
    phPlateauRoyal: 'Crustáceos, moluscos, carpaccios y salsas (piezas sueltas gratinadas: ostras Amélie 12 EUR/ud · gamba roja de Mazara 15 EUR/ud · cigala 15 EUR/ud)',
    phGoldenCrunch: 'Patatas crujientes con sal rosa del Himalaya, caviar y láminas de oro 24K (250 EUR) · Roll de langostino con oro 24K (210 EUR)',
    phTomahawkSukaru: 'Tomahawk de Wagyu con oro 24K, patatas a la brasa, setas shiitake de Yamagata y espinacas para 2 personas (600 EUR) · Selección escénica de sashimi, nigiri y rolls especiales (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu y trufa negra (1.400 EUR)',
    r155GlazingTitle: 'Acristalamiento Integral y Clima a 21°C',
    r155GlazingDesc: 'Ventanales panorámicos anticondensación · Climatización interior constante a 21°C · Cero viento exterior',
    r155SkylineTitle: 'Horizonte 360° y Cordillera Alpina',
    r155SkylineDesc: 'Vista despejada a 85 m sobre las Tres Torres de CityLife, Porta Nuova, San Siro y los Alpes nevados',
    r155DomeTitle: 'Agujas del Duomo y Metro M1/M3',
    r155DomeDesc: 'Comedor interior climatizado y veranda protegida a 120 m de la estación M1/M3 Duomo',
    r155LogisticsTitle: 'Ascensor Directo, Guardarropa y Parking Cubierto',
    r155LogisticsDesc: 'Ascensor rápido desde recepción, guardarropa atendido y garaje subterráneo Piazza Gino Valle fuera de Area C',
    voyaSunsetNotes: 'Coctelería de autor, bocados gourmet y mesas climatizadas junto al cristal frente a CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Cena Panorámica a la Carta y Voya Experience Gift Cards (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Mesas perimetrales reservadas en la planta 20 para parejas, cumpleaños y eventos privados (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) y Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Restaurante Gourmet y Mesas VIP Cúpula Climatizada',
    jm77DomeNotes: 'Cúpula invernal acristalada de Italo Rota bajo los 108 m de la Torre Branca · Mesas VIP de temporada 320 - 640 EUR',
    rtCourmayeur: 'Milán -> A4/A5 Mont Blanc (~2h15 · 215 km) · MXP ~1h55',
    rtCervinia: 'Milán -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2h20 · 185 km) · MXP ~1h50',
    rtCampiglio: 'Milán -> A4 Brescia Est + SS237 (~2h50 · 220 km) · BGY ~2h05',
    rtZangola: 'A 250 m de Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milán -> A4/A27 Belluno + SS51 (~4h15 · 410 km) · Venecia VCE ~1h50',
  },
  fr: {
    floor20: '20e Étage',
    floor7: '7e Étage',
    daziGlass: 'Pavillon néoclassique vitré et chauffé à l\'Arco della Pace',
    sirmioneNye: 'Bassins thermaux du Lac de Garde pour le Réveillon jusqu\'à 03h00',
    trM3: 'ATM M3 05h40 - 00h30 (bus de nuit N25/N26) · Garage Manin et parking souterrain Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min à pied) · Parking couvert Piazza Gino Valle et station taxi Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz et accès Piazza Borromeo',
    trCadorna: 'Gare Cadorna Malpensa Express (36 min vers MXP) · Parkings Viale Alemagna et Sempione',
    trGaribaldi: 'Gare TGV Porta Garibaldi · Parkings 24h/24 Via Messina et Porta Nuova',
    trAirCorridors: 'Chauffeur privé NCC Classe V et autoroutes alpines A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min San Babila) · MXP Express (36 min) · Navette BGY A4 (50 min)',
    phFirstCourses: 'Risotto au safran italien et or 24K (40 EUR) · Tagliolini aux œufs, tartare de gambas rouges de Mazara et stracciatella (45 EUR) · Raviolis de Wagyu crème de parmesan et truffe (48 EUR)',
    phPlateauRoyal: 'Crustacés, coquillages, carpaccios et sauces (à la pièce gratinée : huîtres Amélie 12 EUR/pce · gamba rouge de Mazara 15 EUR/pce · langoustine 15 EUR/pce)',
    phGoldenCrunch: 'Pommes de terre croustillantes au sel rose de l\'Himalaya, caviar et feuilles d\'or 24K (250 EUR) · Roll de crevettes à l\'or 24K (210 EUR)',
    phTomahawkSukaru: 'Tomahawk de Wagyu à l\'or 24K, pommes de terre braisées, shiitakes de Yamagata et épinards pour 2 convives (600 EUR) · Assortiment spectaculaire sashimi, nigiri et special rolls (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu et truffe noire (1.400 EUR)',
    r155GlazingTitle: 'Vitrage Intégral et Climat Intérieur 21°C',
    r155GlazingDesc: 'Baies vitrées panoramiques anti-buée · Chauffage intérieur constant à 21°C · Aucun courant d\'air',
    r155SkylineTitle: 'Panorama 360° et Chaîne des Alpes',
    r155SkylineDesc: 'Vue dégagée à 85 m sur les Trois Tours de CityLife, Porta Nuova, San Siro et les sommets enneigés',
    r155DomeTitle: 'Flèches du Duomo et Métro M1/M3',
    r155DomeDesc: 'Salon intérieur chauffé et véranda d\'hiver à 120 m de la sortie M1/M3 Duomo',
    r155LogisticsTitle: 'Ascenseur Direct, Vestiaire et Parking Couvert',
    r155LogisticsDesc: 'Ascenseur rapide depuis le hall, vestiaire manteaux surveillé et parking souterrain Piazza Gino Valle hors Area C',
    voyaSunsetNotes: 'Cocktails signature, bouchées de chef et tables chauffées le long des baies vitrées face à CityLife (19h00 - 23h30)',
    voyaDinnerFormula: 'Dîner Panoramique à la Carte et Voya Experience Gift Cards (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Tables vitrées réservées au 20e étage pour couples, anniversaires et réceptions privées (19h00 - 23h30)',
    jm77Aperitivo: '7j/7 Parco Sempione · Royal Aperitivo (19h30 - 22h30) et Torre Branca 108 m',
    jm77DinnerVip: '7j/7 Parco Sempione · Restaurant Gastronomique et Tables VIP Coupole Chauffée',
    jm77DomeNotes: 'Coupole vitrée hivernale signée Italo Rota sous les 108 m de la Torre Branca · Tables VIP de saison 320 - 640 EUR',
    rtCourmayeur: 'Milan -> A4/A5 Mont-Blanc (~2h15 · 215 km) · MXP ~1h55',
    rtCervinia: 'Milan -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2h20 · 185 km) · MXP ~1h50',
    rtCampiglio: 'Milan -> A4 Brescia Est + SS237 (~2h50 · 220 km) · BGY ~2h05',
    rtZangola: 'À 250 m du Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milan -> A4/A27 Belluno + SS51 (~4h15 · 410 km) · Venise VCE ~1h50',
  },
  de: {
    floor20: '20. Etage',
    floor7: '7. Etage',
    daziGlass: 'Beheizter neoklassizistischer Glaspavillon am Arco della Pace',
    sirmioneNye: 'Thermalbecken am Gardasee an Silvester bis 03:00 Uhr',
    trM3: 'ATM M3 05:40 - 00:30 Uhr (Nachtbus N25/N26) · Garage Manin & Tiefgarage Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 Gehminuten) · Tiefgarage Piazza Gino Valle & Taxistand Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz & Zufahrt Piazza Borromeo',
    trCadorna: 'Bahnhof Cadorna Malpensa Express (36 Min. zum MXP) · Parkplätze Viale Alemagna & Sempione',
    trGaribaldi: 'Fernbahnhof Porta Garibaldi · 24h-Parkhäuser Via Messina & Porta Nuova',
    trAirCorridors: 'Privater V-Klasse-Chauffeur & Alpenautobahnen A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 Min. San Babila) · MXP Express (36 Min.) · BGY A4-Shuttle (50 Min.)',
    phFirstCourses: 'Italienisches Safran-Risotto mit 24K-Blattgold (40 EUR) · Eiertagliolini mit rotem Mazara-Garnelentatar & Stracciatella (45 EUR) · Wagyu-Ravioli mit Parmesancreme & Trüffel (48 EUR)',
    phPlateauRoyal: 'Krustentiere, Muscheln, Carpaccios & Saucen (einzeln gratiniert: Amélie-Austern 12 EUR/Stk. · Rote Mazara-Garnele 15 EUR/Stk. · Kaisergranat 15 EUR/Stk.)',
    phGoldenCrunch: 'Knusprige Kartoffeln mit Himalaya-Rosasalz, Kaviar & 24K-Goldflocken (250 EUR) · Garnelen-Roll mit 24K-Gold (210 EUR)',
    phTomahawkSukaru: 'Wagyu-Tomahawk mit 24K-Gold, Grillkartoffeln, Yamagata-Shiitake & Spinat für 2 Gäste (600 EUR) · Show-Auswahl aus Sashimi, Nigiri & Special Rolls (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu & schwarzer Trüffel (1.400 EUR)',
    r155GlazingTitle: 'Vollverglasung & Konstante 21°C Raumwärme',
    r155GlazingDesc: 'Raumhohe beschlagfreie Glasfassade · Durchgehend 21°C Innentemperatur · Kein kalter Windzug',
    r155SkylineTitle: '360°-Skyline & Alpenpanorama',
    r155SkylineDesc: 'Freier Blick aus 85 m Höhe auf die Drei Türme von CityLife, Porta Nuova, San Siro & die schneebedeckten Alpen',
    r155DomeTitle: 'Domspitzen-Blick & Metro M1/M3',
    r155DomeDesc: 'Klimatisierter Innensalon & geschützte Winterveranda nur 120 m vom Ausgang M1/M3 Duomo',
    r155LogisticsTitle: 'Direktaufzug, Garderobe & Tiefgarage',
    r155LogisticsDesc: 'Schnellaufzug ab Lobby, betreute Wintergarderobe & Tiefgarage Piazza Gino Valle außerhalb der Area C',
    voyaSunsetNotes: 'Signature-Cocktails, Gourmet-Fingerfood & beheizte Fenstertische mit CityLife-Blick (19:00 - 23:30 Uhr)',
    voyaDinnerFormula: 'Panorama-Dinner à la Carte & Voya Experience Gift Cards (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Reservierte Fenstertische in der 20. Etage für Paare, Geburtstage & private Anlässe (19:00 - 23:30 Uhr)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30 Uhr) & Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Gourmet-Restaurant & VIP-Tische unter der Glaskuppel',
    jm77DomeNotes: 'Beheizte Winterglaskuppel von Italo Rota unter dem 108 m hohen Torre Branca · Saison-VIP-Tische 320 - 640 EUR',
    rtCourmayeur: 'Mailand -> A4/A5 Mont Blanc (~2h15 · 215 km) · MXP ~1h55',
    rtCervinia: 'Mailand -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2h20 · 185 km) · MXP ~1h50',
    rtCampiglio: 'Mailand -> A4 Brescia Est + SS237 (~2h50 · 220 km) · BGY ~2h05',
    rtZangola: '250 m vom Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Mailand -> A4/A27 Belluno + SS51 (~4h15 · 410 km) · Venedig VCE ~1h50',
  },
  pt: {
    floor20: '20.º Andar',
    floor7: '7.º Andar',
    daziGlass: 'Pavilhão neoclássico envidraçado e aquecido no Arco della Pace',
    sirmioneNye: 'Piscinas termais no Lago de Garda no Réveillon até às 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (autocarro noturno N25/N26) · Garagem Manin e estacionamento Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min a pé) · Garagem coberta Piazza Gino Valle e praça de táxis Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garagem Diaz e acesso Piazza Borromeo',
    trCadorna: 'Estação Cadorna Malpensa Express (36 min até MXP) · Estacionamento Viale Alemagna e Sempione',
    trGaribaldi: 'Estação Porta Garibaldi · Garagens 24h Via Messina e Porta Nuova',
    trAirCorridors: 'Motorista privado NCC Classe V e autoestradas alpinas A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min San Babila) · MXP Express (36 min) · Shuttle BGY A4 (50 min)',
    phFirstCourses: 'Risoto de açafrão italiano com ouro 24K (40 EUR) · Tagliolini de ovo com tártaro de gamba vermelha de Mazara e stracciatella (45 EUR) · Raviólis de Wagyu com creme de parmesão e trufa (48 EUR)',
    phPlateauRoyal: 'Crustáceos, moluscos, carpaccios e molhos (opções gratinadas à unidade: ostras Amélie 12 EUR/un · gamba vermelha de Mazara 15 EUR/un · lagostim 15 EUR/un)',
    phGoldenCrunch: 'Batatas crocantes com sal rosa dos Himalaias, caviar e flocos de ouro 24K (250 EUR) · Rolo de camarão com ouro 24K (210 EUR)',
    phTomahawkSukaru: 'Tomahawk de Wagyu com ouro 24K, batatas na brasa, cogumelos shiitake de Yamagata e espinafres para 2 pessoas (600 EUR) · Seleção cénica de sashimi, nigiri e special rolls (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu e trufa preta (1.400 EUR)',
    r155GlazingTitle: 'Vidro Panorâmico e Clima Interior a 21°C',
    r155GlazingDesc: 'Fachada envidraçada do chão ao teto · Aquecimento interior constante a 21°C · Sem exposição ao vento',
    r155SkylineTitle: 'Horizonte 360° e Cordilheira dos Alpes',
    r155SkylineDesc: 'Vista desimpedida a 85 m sobre as Três Torres de CityLife, Porta Nuova, San Siro e Alpes nevados',
    r155DomeTitle: 'Vista Duomo e Metro M1/M3',
    r155DomeDesc: 'Salão interior climatizado e varanda protegida a 120 m da saída M1/M3 Duomo',
    r155LogisticsTitle: 'Elevador Direto, Bengaleiro e Garagem Coberta',
    r155LogisticsDesc: 'Elevador rápido desde o átrio, bengaleiro vigiado e garagem subterrânea Piazza Gino Valle fora da Area C',
    voyaSunsetNotes: 'Cocktails de autor, finger food gourmet e mesas aquecidas junto à vidraça sobre CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Jantar Panorâmico à Carta e Voya Experience Gift Cards (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Mesas junto ao vidro no 20.º andar para casais, aniversários e jantares privados (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) e Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Restaurante Gourmet e Mesas VIP Cúpula Aquecida',
    jm77DomeNotes: 'Cúpula envidraçada de inverno de Italo Rota sob os 108 m da Torre Branca · Mesas VIP regulares 320 - 640 EUR',
    rtCourmayeur: 'Milão -> A4/A5 Monte Branco (~2h15 · 215 km) · MXP ~1h55',
    rtCervinia: 'Milão -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2h20 · 185 km) · MXP ~1h50',
    rtCampiglio: 'Milão -> A4 Brescia Est + SS237 (~2h50 · 220 km) · BGY ~2h05',
    rtZangola: 'A 250 m do Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milão -> A4/A27 Belluno + SS51 (~4h15 · 410 km) · Veneza VCE ~1h50',
  },
  nl: {
    floor20: '20e Verdieping',
    floor7: '7e Verdieping',
    daziGlass: 'Verwarmd neoklassiek glazen paviljoen bij de Arco della Pace',
    sirmioneNye: 'Thermale baden aan het Gardameer tijdens Oud & Nieuw tot 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (nachtbus N25/N26) · Garage Manin & ondergrondse parking Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min lopen) · Overdekte garage Piazza Gino Valle & taxistandplaats Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz & toegang Piazza Borromeo',
    trCadorna: 'Station Cadorna Malpensa Express (36 min naar MXP) · Parking Viale Alemagna & Sempione',
    trGaribaldi: 'Knooppunt Porta Garibaldi · 24-uursgarages Via Messina & Porta Nuova',
    trAirCorridors: 'Privéchauffeur V-Klasse & Alpenroutes A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min San Babila) · MXP Express (36 min) · BGY A4-shuttle (50 min)',
    phFirstCourses: 'Italiaanse saffraanrisotto met 24K bladgoud (40 EUR) · Eiertagliolini met rode Mazara-garnalentartaar & stracciatella (45 EUR) · Wagyu-ravioli met Parmezaancrème & truffel (48 EUR)',
    phPlateauRoyal: 'Schaal- en schelpdieren, carpaccio\'s & sauzen (los gegratineerd: Amélie-oesters 12 EUR/st · rode Mazara-garnaal 15 EUR/st · langoustine 15 EUR/st)',
    phGoldenCrunch: 'Krokante aardappelen met roze Himalayazout, kaviaar & 24K goudvlokken (250 EUR) · Garnalenrol met 24K goud (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk met 24K goud, gegrilde aardappelen, Yamagata-shiitake & spinazie voor 2 gasten (600 EUR) · Showselectie sashimi, nigiri & special rolls (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu & zwarte truffel (1.400 EUR)',
    r155GlazingTitle: 'Volledige Beglazing & Constant 21°C',
    r155GlazingDesc: 'Kamerhoge condensvrije glasgevel · Constante binnentemperatuur van 21°C · Geen koude tocht',
    r155SkylineTitle: '360°-Skyline & Alpenhorizon',
    r155SkylineDesc: 'Vrij uitzicht op 85 m over de Drie Torens van CityLife, Porta Nuova, San Siro & besneeuwde Alpen',
    r155DomeTitle: 'Duomo-Spitsen & Metro M1/M3',
    r155DomeDesc: 'Verwarmde eetzaal en winterveranda op 120 m van metro-uitgang M1/M3 Duomo',
    r155LogisticsTitle: 'Directe Lift, Garderobe & Overdekte Garage',
    r155LogisticsDesc: 'Snellift vanuit de lobby, bewaakte wintergarderobe & ondergrondse garage Piazza Gino Valle buiten Area C',
    voyaSunsetNotes: 'Signature cocktails, gourmet fingerfood & verwarmde raamtafels met zicht op CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Panoramisch À-la-Cartediner & Voya Experience Gift Cards (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Gereserveerde raamtafels op de 20e etage voor koppels, verjaardagen & privédiners (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) & Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Gourmetrestaurant & VIP-Tafels Verwarmde Glazen Koepel',
    jm77DomeNotes: 'Verwarmde glazen winterkoepel van Italo Rota onder de 108 m hoge Torre Branca · Reguliere VIP-tafels 320 - 640 EUR',
    rtCourmayeur: 'Milaan -> A4/A5 Mont Blanc (~2u15 · 215 km) · MXP ~1u55',
    rtCervinia: 'Milaan -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2u20 · 185 km) · MXP ~1u50',
    rtCampiglio: 'Milaan -> A4 Brescia Est + SS237 (~2u50 · 220 km) · BGY ~2u05',
    rtZangola: '250 m vanaf Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milaan -> A4/A27 Belluno + SS51 (~4u15 · 410 km) · Venetië VCE ~1u50',
  },
  ru: {
    floor20: '20-й этаж',
    floor7: '7-й этаж',
    daziGlass: 'Отапливаемый неоклассический стеклянный павильон у Арки Мира',
    sirmioneNye: 'Термальные бассейны на озере Гарда в новогоднюю ночь до 03:00',
    trM3: 'Метро M3 05:40 - 00:30 (ночной автобус N25/N26) · Подземные паркинги Garage Manin и Piazza Repubblica',
    trM5Portello: 'Метро M5 Portello (6 мин пешком) · Крытый паркинг Piazza Gino Valle и стоянка такси Viale Papa',
    trDuomo: 'Метро M1/M3 Duomo (120 м) · Паркинг Garage Diaz и подъезд Piazza Borromeo',
    trCadorna: 'Вокзал Cadorna Malpensa Express (36 мин до MXP) · Парковки Viale Alemagna и Sempione',
    trGaribaldi: 'Вокзал Porta Garibaldi · Круглосуточные паркинги Via Messina и Porta Nuova',
    trAirCorridors: 'Индивидуальный трансфер V-Class и альпийские трассы A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 мин до San Babila) · MXP Express (36 мин) · Шаттл BGY A4 (50 мин)',
    phFirstCourses: 'Ризотто с итальянским шафраном и золотом 24K (40 EUR) · Яичные тальолини с тартаром из красной креветки Мадзара и страчателлой (45 EUR) · Равиоли с вагю, кремом из пармезана и трюфелем (48 EUR)',
    phPlateauRoyal: 'Ракообразные, моллюски, карпаччо и соусы (поштучно с гратеном: устрицы Amélie 12 EUR/шт · красная креветка Мадзара 15 EUR/шт · лангустин 15 EUR/шт)',
    phGoldenCrunch: 'Хрустящий картофель с розовой гималайской солью, черной икрой и золотом 24K (250 EUR) · Ролл с креветкой и золотом 24K (210 EUR)',
    phTomahawkSukaru: 'Томагавк вагю с золотом 24K, печеным картофелем, шиитаке Ямагата и шпинатом на 2 персоны (600 EUR) · Шоу-подача сашими, нигири и авторских роллов (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, говядина вагю и черный трюфель (1.400 EUR)',
    r155GlazingTitle: 'Панорамное остекление и +21°C внутри',
    r155GlazingDesc: 'Окна в пол с защитой от конденсата · Постоянные +21°C в зале · Полная защита от ветра',
    r155SkylineTitle: 'Обзор 360° и панорама Альп',
    r155SkylineDesc: 'Вид с высоты 85 м на Три башни CityLife, Porta Nuova, Сан-Сиро и заснеженные вершины Альп',
    r155DomeTitle: 'Шпили Дуомо и метро M1/M3',
    r155DomeDesc: 'Отапливаемый зал и зимняя веранда в 120 м от выхода со станции M1/M3 Duomo',
    r155LogisticsTitle: 'Прямой лифт, гардероб и крытый гараж',
    r155LogisticsDesc: 'Скоростной лифт из холла, гардероб для зимних пальто и подземный паркинг Piazza Gino Valle вне зоны Area C',
    voyaSunsetNotes: 'Авторские коктейли, гастрономические закуски и теплые столы у панорамных окон на CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Панорамный ужин à la carte и сертификаты Voya Experience Gift Card (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Резерв столов у стекла на 20-м этаже для пар, дней рождения и частных вечеров (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) и Торре Бранка 108 м',
    jm77DinnerVip: '7/7 Parco Sempione · Ресторан и VIP-столы под теплым стеклянным куполом',
    jm77DomeNotes: 'Отапливаемый зимний купол архитектора Итало Рота у подножия 108-метровой Торре Бранка · VIP-столы сезона 320 - 640 EUR',
    rtCourmayeur: 'Милан -> A4/A5 Монблан (~2ч15 · 215 км) · MXP ~1ч55',
    rtCervinia: 'Милан -> A4/A5 Шатийон + SR46 (~2ч20 · 185 км) · MXP ~1ч50',
    rtCampiglio: 'Милан -> A4 Brescia Est + SS237 (~2ч50 · 220 км) · BGY ~2ч05',
    rtZangola: '250 м от Super G Piana di Nambino · Via Nambino 17, Мадонна-ди-Кампильо',
    rtCortina: 'Милан -> A4/A27 Беллуно + SS51 (~4ч15 · 410 км) · Венеция VCE ~1ч50',
  },
  tr: {
    floor20: '20. Kat',
    floor7: '7. Kat',
    daziGlass: 'Arco della Pace yanında ısıtmalı neoklasik cam pavyon',
    sirmioneNye: 'Garda Gölü termal havuzlarında 03:00\'e kadar yılba\u015fı',
    trM3: 'ATM M3 05:40 - 00:30 (N25/N26 gece otobüsü) · Garage Manin ve Piazza Repubblica yeraltı otoparkı',
    trM5Portello: 'ATM M5 Portello (6 dk yürüyü\u015f) · Piazza Gino Valle kapalı garajı ve Viale Papa taksi durağı',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz ve Piazza Borromeo eri\u015fimi',
    trCadorna: 'Cadorna Malpensa Express tren merkezi (MXP 36 dk) · Viale Alemagna ve Sempione otoparkı',
    trGaribaldi: 'Porta Garibaldi hızlı tren merkezi · Via Messina ve Porta Nuova 24 saat açık garajlar',
    trAirCorridors: 'Özel V-Class \u015foförlü transfer ve A4 / A5 / A27 Alp otoyolları',
    trAirTimes: 'LIN M4 (San Babila 12 dk) · MXP Express (36 dk) · BGY A4 servisi (50 dk)',
    phFirstCourses: 'İtalyan safranlı ve 24K altınlı risotto (40 EUR) · Mazara kırmızı karides tartarlı ve stracciatellalı tagliolini (45 EUR) · Parmesan kremalı ve trüflü Wagyu ravioli (48 EUR)',
    phPlateauRoyal: 'Kabuklu deniz ürünleri, yumu\u015fakçalar, carpaccio ve soslar (tekli graten: Amélie istiridye 12 EUR/adet · Mazara kırmızı karides 15 EUR/adet · Langustin 15 EUR/adet)',
    phGoldenCrunch: 'Himalaya pembe tuzu, havyar ve 24K altın yapraklı çıtır patates (250 EUR) · 24K altınlı karides roll (210 EUR)',
    phTomahawkSukaru: '2 ki\u015filik 24K altınlı Wagyu Tomahawk, köz patates, Yamagata shiitake mantarı ve ıspanak (600 EUR) · Sahne sunumlu sashimi, nigiri ve özel roll seçkisi (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu ve siyah trüf imzalı pizza (1.400 EUR)',
    r155GlazingTitle: 'Tam Cam Cephe ve Sabit 21°C İklimlendirme',
    r155GlazingDesc: 'Tavandan tabana buğu önleyici cam cephe · Sabit 21°C iç mekan sıcaklığı · Sıfır rüzgar teması',
    r155SkylineTitle: '360° \u015eehir Silüeti ve Alp Ufku',
    r155SkylineDesc: '85 metreden kesintisiz CityLife Üç Kulesi, Porta Nuova, San Siro ve karlı Alp manzarası',
    r155DomeTitle: 'Duomo Kuleleri ve M1/M3 Metro Eri\u015fimi',
    r155DomeDesc: 'M1/M3 Duomo çıkı\u015fına 120 m mesafede ısıtmalı iç salon ve kı\u015f verandası',
    r155LogisticsTitle: 'Doğrudan Asansör, Vestiyer ve Kapalı Otopark',
    r155LogisticsDesc: 'Lobiden hızlı asansör, gözetimli kı\u015f vestiyeri ve Area C dı\u015fındaki Piazza Gino Valle kapalı otoparkı',
    voyaSunsetNotes: 'İmza kokteyller, \u015fef atı\u015ftırmalıkları ve CityLife manzaralı ısıtmalı cam kenarı masalar (19:00 - 23:30)',
    voyaDinnerFormula: 'Panoramik À la Carte Ak\u015fam Yemeği ve Voya Experience Gift Card (100 / 150 / 250 EUR)',
    voyaDinnerNotes: '20. katta çiftler, doğum günleri ve özel davetler için ayrılmı\u015f cam kenarı masalar (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) ve Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Gurme Restoran ve Isıtmalı Cam Kubbe VIP Masalar',
    jm77DomeNotes: '108 m Torre Branca altında Italo Rota imzalı ısıtmalı kı\u015f kubbesi · Sezonluk VIP masalar 320 - 640 EUR',
    rtCourmayeur: 'Milano -> A4/A5 Mont Blanc (~2s15 · 215 km) · MXP ~1s55',
    rtCervinia: 'Milano -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2s20 · 185 km) · MXP ~1s50',
    rtCampiglio: 'Milano -> A4 Brescia Est + SS237 (~2s50 · 220 km) · BGY ~2s05',
    rtZangola: 'Super G Piana di Nambino\'ya 250 m · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milano -> A4/A27 Belluno + SS51 (~4s15 · 410 km) · Venedik VCE ~1s50',
  },
  zh: {
    floor20: '20 层',
    floor7: '7 层',
    daziGlass: '和平门旁新古典主义室内恒温玻璃展馆',
    sirmioneNye: '加尔达湖西尔苗内温泉跨年夜营业至 03:00',
    trM3: '地铁 M3 05:40 - 00:30 (夜间巴士 N25/N26) · Garage Manin 与共和国广场地下停车场',
    trM5Portello: '地铁 M5 Portello 站 (步行 6 分钟) · Piazza Gino Valle 室内车库与出租车候客区',
    trDuomo: '地铁 M1/M3 Duomo 站 (120 米) · Garage Diaz 与 Piazza Borromeo 停车通道',
    trCadorna: 'Cadorna 马尔彭萨快线枢纽 (36 分钟抵 MXP) · Viale Alemagna 与森皮奥内停车场',
    trGaribaldi: 'Porta Garibaldi 高铁枢纽 · Via Messina 与 Porta Nuova 24 小时车库',
    trAirCorridors: '专属 V-Class 司导包车与 A4 / A5 / A27 阿尔卑斯高速走廊',
    trAirTimes: 'LIN 蓝线 M4 (12 分钟达市中心) · MXP 快线 (36 分钟) · BGY 机场大巴 (50 分钟)',
    phFirstCourses: '意大利藏红花 24K 金箔烩饭 (40 EUR) · 马扎拉红虾鞑靼与斯特拉恰特拉手工细面 (45 EUR) · 帕玛森奶油黑松露和牛方饺 (48 EUR)',
    phPlateauRoyal: '皇家海鲜贝类与刺身拼盘配秘制酱汁 (可单点焗烤: Amélie 生蚝 12 EUR/只 · 马扎拉红虾 15 EUR/只 · 海螯虾 15 EUR/只)',
    phGoldenCrunch: '喜马拉雅粉盐鱼子酱 24K 金箔脆薯 (250 EUR) · 24K 金箔帝王虾卷 (210 EUR)',
    phTomahawkSukaru: '双人 24K 金箔和牛战斧牛排配山形县香菇与菠菜 (600 EUR) · 剧场式刺身握寿司与特制卷拼盘 (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015 香槟, 和牛与黑松露奢华披萨 (1,400 EUR)',
    r155GlazingTitle: '全封闭落地玻璃与 21°C 恒温系统',
    r155GlazingDesc: '防起雾全景玻璃幕墙 · 室内恒定 21°C 暖气 · 零寒风侵袭',
    r155SkylineTitle: '360° 城市天际线与雪山视野',
    r155SkylineDesc: '85 米高空无遮挡俯瞰 CityLife 三塔, Porta Nuova, 圣西罗与阿尔卑斯雪峰',
    r155DomeTitle: '大教堂尖顶近景与 M1/M3 地铁直达',
    r155DomeDesc: '恒温室内餐厅与防风玻璃廊, 距 M1/M3 Duomo 地铁口仅 120 米',
    r155LogisticsTitle: '直达电梯, 大衣寄存与室内车库',
    r155LogisticsDesc: '一楼大厅高速电梯直达, 专人看管冬衣寄存处及免 Area C 拥堵费的 Piazza Gino Valle 地下车库',
    voyaSunsetNotes: '主厨精致小食, 招牌特调鸡尾酒与正对 CityLife 的恒温靠窗席位 (19:00 - 23:30)',
    voyaDinnerFormula: '全景单点晚餐与 Voya Experience 礼宾礼品卡 (100 / 150 / 250 EUR)',
    voyaDinnerNotes: '20 层落地窗边预留景观餐桌, 适合情侣纪念日, 生日与私人晚宴 (19:00 - 23:30)',
    jm77Aperitivo: '每周 7/7 森皮奥内公园 · Royal Aperitivo (19:30 - 22:30) 与 108 米布兰卡铁塔',
    jm77DinnerVip: '每周 7/7 森皮奥内公园 · 精致餐厅与恒温水晶穹顶 VIP 卡座',
    jm77DomeNotes: '建筑师 Italo Rota 设计的 108 米铁塔下恒温玻璃穹顶 · 常态雪季 VIP 卡座 320 - 640 EUR',
    rtCourmayeur: '米兰 -> A4/A5 勃朗峰高速 (~2小时15分 · 215 km) · MXP ~1小时55分',
    rtCervinia: '米兰 -> A4/A5 Châtillon + SR46 (~2小时20分 · 185 km) · MXP ~1小时50分',
    rtCampiglio: '米兰 -> A4 Brescia Est + SS237 (~2小时50分 · 220 km) · BGY ~2小时05分',
    rtZangola: '距 Super G Piana di Nambino 仅 250 米 · Via Nambino 17, 坎皮格里奥',
    rtCortina: '米兰 -> A4/A27 贝卢诺 + SS51 (~4小时15分 · 410 km) · 威尼斯 VCE ~1小时50分',
  },
  ar: {
    floor20: 'الطابق 20',
    floor7: 'الطابق 7',
    daziGlass: 'جناح زجاجي كلاسيكي مُدفأ عند قوس السلام Arco della Pace',
    sirmioneNye: 'مسابح حرارية دافئة على بحيرة غاردا ليلة رأس السنة حتى 03:00',
    trM3: 'مترو M3 من 05:40 إلى 00:30 (حافلات ليلية N25/N26) · مرآب Manin وموقف Piazza Repubblica تحت الأرض',
    trM5Portello: 'مترو M5 Portello (6 دقائق سيراً) · مرآب Piazza Gino Valle المغطى وموقف تاكسي Viale Papa',
    trDuomo: 'مترو M1/M3 Duomo (120 م) · مرآب Garage Diaz ومدخل Piazza Borromeo',
    trCadorna: 'محطة قطار Cadorna Malpensa Express (36 دقيقة إلى MXP) · مواقف Viale Alemagna وسمبيوني',
    trGaribaldi: 'محطة قطارات Porta Garibaldi السريعة · مرائب 24 ساعة في Via Messina و Porta Nuova',
    trAirCorridors: 'سيارات V-Class خاصة مع سائق وطرق الألب السريعة A4 / A5 / A27',
    trAirTimes: 'ليناتي M4 (12 دقيقة إلى سان بابيلا) · قطار MXP (36 دقيقة) · حافلة BGY A4 (50 دقيقة)',
    phFirstCourses: 'ريزوتو الزعفران الإيطالي والذهب عيار 24K (40 EUR) · تاليوليني بترتار روبيان مازارا الأحمر وستراتشاتيلا (45 EUR) · رافيولي واغيو بكريمة البارميزان والكمأة (48 EUR)',
    phPlateauRoyal: 'تشكيلة قشريات ومحار وكارباتشيو مع الصلصات (بالقطعة غراتان: محار Amélie بـ 12 EUR · روبيان مازارا الأحمر 15 EUR · لانغوستين 15 EUR)',
    phGoldenCrunch: 'بطاطس مقرمشة بملح الهيمالايا الوردي والكافيار ورقائق الذهب 24K (250 EUR) · رول الروبيان بالذهب 24K (210 EUR)',
    phTomahawkSukaru: 'ستيك توماهوك واغيو بالذهب 24K مع فطر شيتاكي ياماغاتا والسبانخ لشخصين (600 EUR) · عرض ساشيمي ونيغيري ورولز فاخرة (600 EUR)',
    phPizzaMaddly: 'بيتزا Dom Pérignon 2015 ولحم واغيو والكمأة السوداء (1.400 EUR)',
    r155GlazingTitle: 'واجهات زجاجية كاملة وتدفئة ثابتة 21°C',
    r155GlazingDesc: 'زجاج بانورامي مانع للتكثف من الأرض للسقف · تدفئة داخلية ثابتة 21°C · حماية تامة من الرياح',
    r155SkylineTitle: 'إطلالة 360° وأفق جبال الألب',
    r155SkylineDesc: 'مشهد مفتوح على ارتفاع 85 م لأبراج CityLife الثلاثة وبورتا نوفا وسان سيرو وقمم الألب الثلجية',
    r155DomeTitle: 'إطلالة أبراج الدومو ومترو M1/M3',
    r155DomeDesc: 'قاعة طعام داخلية مُدفأة وشرفة شتوية على بُعد 120 م من مخرج مترو M1/M3 Duomo',
    r155LogisticsTitle: 'مصعد مباشر وخزانة معاطف ومرآب مغطى',
    r155LogisticsDesc: 'مصعد سريع من البهو وخزانة معاطف شتوية وموقف Piazza Gino Valle تحت الأرض خارج رسوم Area C',
    voyaSunsetNotes: 'كوكتيلات مبتكرة ومقبلات الشيف وطاولات مُدفأة بمحاذاة الزجاج أمام CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'عشاء بانورامي حسب القائمة وبطاقات هدايا Voya Experience (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'طاولات زجاجية محجوزة في الطابق 20 للثنائيات وأعياد الميلاد والمناسبات الخاصة (19:00 - 23:30)',
    jm77Aperitivo: 'يومياً 7/7 باركو سمبيوني · Royal Aperitivo (19:30 - 22:30) وبرج توري برانكا 108 م',
    jm77DinnerVip: 'يومياً 7/7 باركو سمبيوني · مطعم فاخر وطاولات VIP تحت القبة الزجاجية المُدفأة',
    jm77DomeNotes: 'قبة زجاجية شتوية مُدفأة بتصميم إيتالو روتا تحت برج توري برانكا (108 م) · طاولات VIP موسمية 320 - 640 EUR',
    rtCourmayeur: 'ميلانو -> A4/A5 مونت بلانك (~2س15 · 215 كم) · مالبينسا ~1س55',
    rtCervinia: 'ميلانو -> A4/A5 شاتيون + SR46 (~2س20 · 185 كم) · مالبينسا ~1س50',
    rtCampiglio: 'ميلانو -> A4 بريشيا إيست + SS237 (~2س50 · 220 كم) · بيرغامو ~2س05',
    rtZangola: 'على بُعد 250 م من Super G Piana di Nambino · Via Nambino 17، مادونا دي كامبيليو',
    rtCortina: 'ميلانو -> A4/A27 بيلونو + SS51 (~4س15 · 410 كم) · البندقية VCE ~1س50',
  },
  bg: {
    floor20: '20-и етаж',
    floor7: '7-и етаж',
    daziGlass: 'Отопляем неокласически стъклен павилион до Арката на мира',
    sirmioneNye: 'Термални басейни на езерото Гарда в новогодишната нощ до 03:00',
    trM3: 'Метро M3 05:40 - 00:30 (нощен автобус N25/N26) · Подземни гаражи Garage Manin и Piazza Repubblica',
    trM5Portello: 'Метро M5 Portello (6 мин пеша) · Покрит гараж Piazza Gino Valle и стоянка за таксита Viale Papa',
    trDuomo: 'Метро M1/M3 Duomo (120 м) · Гараж Diaz и достъп до Piazza Borromeo',
    trCadorna: 'ЖП възел Cadorna Malpensa Express (36 мин до MXP) · Паркинги Viale Alemagna и Sempione',
    trGaribaldi: 'Гара Porta Garibaldi · Денонощни гаражи Via Messina и Porta Nuova',
    trAirCorridors: 'Частен трансфер V-Class и алпийски магистрали A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 мин до San Babila) · MXP Express (36 мин) · Шатъл BGY A4 (50 мин)',
    phFirstCourses: 'Ризото с италиански шафран и 24K злато (40 EUR) · Яйчени тальолини с тартар от червени скариди Мадзара и страчатела (45 EUR) · Равиоли с Wagyu, крем пармезан и трюфел (48 EUR)',
    phPlateauRoyal: 'Ракообразни, мекотели, карпачо и сосове (единични гратинирани: стриди Amélie 12 EUR/бр · червена скарида Мадзара 15 EUR/бр · лангустин 15 EUR/бр)',
    phGoldenCrunch: 'Хрупкави картофи с розова хималайска сол, хайвер и 24K златни люспи (250 EUR) · Рол със скариди и 24K злато (210 EUR)',
    phTomahawkSukaru: 'Wagyu Томахоук с 24K злато, печени картофи, гъби шийтаке Ямагата и спанак за двама (600 EUR) · Сценична селекция сашими, нигири и специални ролове (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, говеждо Wagyu и черен трюфел (1.400 EUR)',
    r155GlazingTitle: 'Пълно остъкляване и постоянни 21°C',
    r155GlazingDesc: 'Панорамна фасада от пода до тавана без конденз · Постоянна температура 21°C · Без студен вятър',
    r155SkylineTitle: '360° панорама и Алпийски хоризонт',
    r155SkylineDesc: 'Открита гледка от 85 м към Трите кули на CityLife, Porta Nuova, Сан Сиро и снежните Алпи',
    r155DomeTitle: 'Кулите на Дуомо и метро M1/M3',
    r155DomeDesc: 'Отопляем салон и зимна веранда на 120 м от изхода на метро M1/M3 Duomo',
    r155LogisticsTitle: 'Директен асансьор, гардероб и покрит гараж',
    r155LogisticsDesc: 'Бърз асансьор от фоайето, гардероб за зимни палта и подземен гараж Piazza Gino Valle извън Area C',
    voyaSunsetNotes: 'Авторски коктейли, гурме хапки и топли маси до витрините срещу CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Панорамна вечеря à la carte и ваучери Voya Experience Gift Card (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Запазени маси до прозорците на 20-ия етаж за двойки, рождени дни и частни вечери (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) и Торе Бранка 108 м',
    jm77DinnerVip: '7/7 Parco Sempione · Гурме ресторант и VIP маси под отопляемия купол',
    jm77DomeNotes: 'Отопляем зимен стъклен купол от Итало Рота под 108-метровата Торе Бранка · Сезонни VIP маси 320 - 640 EUR',
    rtCourmayeur: 'Милано -> A4/A5 Монблан (~2ч15 · 215 км) · MXP ~1ч55',
    rtCervinia: 'Милано -> A4/A5 Шатийон + SR46 (~2ч20 · 185 км) · MXP ~1ч50',
    rtCampiglio: 'Милано -> A4 Brescia Est + SS237 (~2ч50 · 220 км) · BGY ~2ч05',
    rtZangola: 'На 250 м от Super G Piana di Nambino · Via Nambino 17, Мадона ди Кампильо',
    rtCortina: 'Милано -> A4/A27 Белуно + SS51 (~4ч15 · 410 км) · Венеция VCE ~1ч50',
  },
};

const VERTICAL_TABLES_BC_35: Partial<Record<LocaleCode, VerticalTablesLocalePack>> = {
  hr: {
    floor20: '20. kat',
    floor7: '7. kat',
    daziGlass: 'Grijani neoklasični stakleni paviljon kod Slavoluka mira',
    sirmioneNye: 'Termalni bazeni na jezeru Garda za Novu godinu do 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (noćni autobus N25/N26) · Podzemne garaže Garage Manin i Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min pješice) · Natkrivena garaža Piazza Gino Valle i taksi stajalište Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garaža Diaz i pristup Piazza Borromeo',
    trCadorna: 'Kolodvor Cadorna Malpensa Express (36 min do MXP) · Parkirališta Viale Alemagna i Sempione',
    trGaribaldi: 'Željezničko čvorište Porta Garibaldi · Garaže 0-24 Via Messina i Porta Nuova',
    trAirCorridors: 'Privatni V-Class prijevoz s vozačem i alpske autoceste A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min do San Babile) · MXP Express (36 min) · BGY A4 shuttle (50 min)',
    phFirstCourses: 'Rižoto s talijanskim šafranom i 24K zlatom (40 EUR) · Domaći tagliolini s tartarom crvenih kozica iz Mazare i stracciatellom (45 EUR) · Wagyu ravioli s kremom od parmezana i tartufom (48 EUR)',
    phPlateauRoyal: 'Rakovi, školjke, carpaccio i umaci (pojedinačno gratinirano: kamenice Amélie 12 EUR/kom · crvena kozica Mazara 15 EUR/kom · škamp 15 EUR/kom)',
    phGoldenCrunch: 'Hrskavi krumpirići s ružičastom himalajskom soli, kavijarom i listićima 24K zlata (250 EUR) · Rolica s kozicama i 24K zlatom (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk s 24K zlatom, pečenim krumpirom, Yamagata shiitake gljivama i špinatom za 2 osobe (600 EUR) · Scenski izbor sashimija, nigirija i posebnih rolica (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu govedina i crni tartuf (1.400 EUR)',
    r155GlazingTitle: 'Cjelovito ostakljenje i stalnih 21°C',
    r155GlazingDesc: 'Panoramske staklene stijene od poda do stropa bez kondenzacije · Stalno grijanje na 21°C · Bez vjetra',
    r155SkylineTitle: 'Panorama 360° i obzor Alpa',
    r155SkylineDesc: 'Otvoren pogled s 85 m na Tri tornja CityLifea, Porta Nuovu, San Siro i snježne Alpe',
    r155DomeTitle: 'Pogled na tornjeve Duoma i metro M1/M3',
    r155DomeDesc: 'Klimatizirani unutarnji salon i zimska veranda 120 m od izlaza metroa M1/M3 Duomo',
    r155LogisticsTitle: 'Izravno dizalo, garderoba i podzemna garaža',
    r155LogisticsDesc: 'Brzo dizalo iz predvorja, čuvana garderoba za zimske kapute i garaža Piazza Gino Valle izvan zone Area C',
    voyaSunsetNotes: 'Autorski kokteli, zalogaji šefa kuhinje i grijani stolovi uz staklo s pogledom na CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Panoramska večera à la carte i Voya Experience poklon-kartice (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Rezervirani stolovi uz panoramsko staklo na 20. katu za parove, rođendane i privatne večere (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) i Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Gurmanski restoran i VIP stolovi pod grijanom kupolom',
    jm77DomeNotes: 'Grijana zimska staklena kupola arhitekta Itala Rote ispod 108 m visokog tornja Torre Branca · Sezonski VIP stolovi 320 - 640 EUR',
    rtCourmayeur: 'Milano -> A4/A5 Mont Blanc (~2h15 · 215 km) · MXP ~1h55',
    rtCervinia: 'Milano -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2h20 · 185 km) · MXP ~1h50',
    rtCampiglio: 'Milano -> A4 Brescia Est + SS237 (~2h50 · 220 km) · BGY ~2h05',
    rtZangola: '250 m od Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milano -> A4/A27 Belluno + SS51 (~4h15 · 410 km) · Venecija VCE ~1h50',
  },
  cs: {
    floor20: '20. patro',
    floor7: '7. patro',
    daziGlass: 'Vytápěný neoklasicistní skleněný pavilon u Oblouku míru',
    sirmioneNye: 'Termální bazény u jezera Garda na Silvestra až do 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (noční autobus N25/N26) · Podzemní garáže Garage Manin a Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min pěšky) · Krytá garáž Piazza Gino Valle a stanoviště taxi Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garáž Diaz a příjezd Piazza Borromeo',
    trCadorna: 'Nádraží Cadorna Malpensa Express (36 min na MXP) · Parkování Viale Alemagna a Sempione',
    trGaribaldi: 'Železniční uzel Porta Garibaldi · Nonstop garáže Via Messina a Porta Nuova',
    trAirCorridors: 'Soukromý transfer V-Class s řidičem a alpské dálnice A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min San Babila) · MXP Express (36 min) · BGY A4 shuttle (50 min)',
    phFirstCourses: 'Italské šafránové rizoto se zlatem 24K (40 EUR) · Vaječné tagliolini s tatarákem z červených krevet Mazara a stracciatellou (45 EUR) · Ravioli s Wagyu, parmazánovým krémem a lanýžem (48 EUR)',
    phPlateauRoyal: 'Korýši, měkkýši, carpaccia a omáčky (jednotlivě gratinované: ústřice Amélie 12 EUR/ks · červená kreveta Mazara 15 EUR/ks · langustýna 15 EUR/ks)',
    phGoldenCrunch: 'Křupavé brambory s růžovou himálajskou solí, kaviárem a vločkami 24K zlata (250 EUR) · Krevetová rolka se zlatem 24K (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk se zlatem 24K, grilovanými bramborami, shiitake Yamagata a špenátem pro 2 hosty (600 EUR) · Scénický výběr sashimi, nigiri a special rolls (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, hovězí Wagyu a černý lanýž (1.400 EUR)',
    r155GlazingTitle: 'Celoprosklená fasáda a stálých 21°C',
    r155GlazingDesc: 'Panoramatická okna od podlahy ke stropu bez mlžení · Stálá vnitřní teplota 21°C · Žádný studený vítr',
    r155SkylineTitle: 'Výhled 360° a panorama Alp',
    r155SkylineDesc: 'Volný výhled z výšky 85 m na Tři věže CityLife, Porta Nuova, San Siro a zasněžené Alpy',
    r155DomeTitle: 'Výhled na věže Duoma a metro M1/M3',
    r155DomeDesc: 'Vytápěný vnitřní salon a krytá zimní veranda 120 m od výstupu z metra M1/M3 Duomo',
    r155LogisticsTitle: 'Přímý výtah, šatna a podzemní garáž',
    r155LogisticsDesc: 'Rychlovýtah z recepce, hlídaná zimní šatna a krytá garáž Piazza Gino Valle mimo zónu Area C',
    voyaSunsetNotes: 'Autorské koktejly, gurmánské finger food a vytápěné stoly u oken s výhledem na CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Panoramatická večeře à la carte a dárkové karty Voya Experience (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Rezervované stoly u skla ve 20. patře pro páry, narozeniny a soukromé oslavy (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) a věž Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Gurmánská restaurace a VIP stoly pod vytápěnou kopulí',
    jm77DomeNotes: 'Vytápěná zimní skleněná kopule od Itala Roty pod 108 m věží Torre Branca · Sezónní VIP stoly 320 - 640 EUR',
    rtCourmayeur: 'Milán -> A4/A5 Mont Blanc (~2h15 · 215 km) · MXP ~1h55',
    rtCervinia: 'Milán -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2h20 · 185 km) · MXP ~1h50',
    rtCampiglio: 'Milán -> A4 Brescia Est + SS237 (~2h50 · 220 km) · BGY ~2h05',
    rtZangola: '250 m od Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milán -> A4/A27 Belluno + SS51 (~4h15 · 410 km) · Benátky VCE ~1h50',
  },
  da: {
    floor20: '20. etage',
    floor7: '7. etage',
    daziGlass: 'Opvarmet nyklassicistisk glaspavillon ved Arco della Pace',
    sirmioneNye: 'Termiske bassiner ved Gardasøen nytårsaften indtil kl. 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (natbus N25/N26) · Garage Manin & underjordisk parkering ved Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min. gang) · Overdækket p-hus Piazza Gino Valle & taxaholdeplads Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz & adgang via Piazza Borromeo',
    trCadorna: 'Cadorna Malpensa Express-station (36 min. til MXP) · Parkering Viale Alemagna & Sempione',
    trGaribaldi: 'Porta Garibaldi højhastighedsstation · Døgnåbne p-huse ved Via Messina & Porta Nuova',
    trAirCorridors: 'Privat V-Klasse-chauffør & alpemotorvejene A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min. til San Babila) · MXP Express (36 min.) · BGY A4-shuttle (50 min.)',
    phFirstCourses: 'Italiensk safranrisotto med 24K bladguld (40 EUR) · Æggetagliolini med rød Mazara-rejetatar & stracciatella (45 EUR) · Wagyu-ravioli med parmesancreme & trøffel (48 EUR)',
    phPlateauRoyal: 'Skaldyr, bløddyr, carpaccio & saucer (enkeltvis gratineret: Amélie-østers 12 EUR/stk · rød Mazara-reje 15 EUR/stk · jomfruhummer 15 EUR/stk)',
    phGoldenCrunch: 'Sprøde kartofler med lyserødt Himalayasalt, kaviar & 24K guldflager (250 EUR) · Rejerulle med 24K guld (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk med 24K guld, grillede kartofler, Yamagata-shiitake & spinat for 2 gæster (600 EUR) · Showudvalg af sashimi, nigiri & special rolls (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu & sort trøffel (1.400 EUR)',
    r155GlazingTitle: 'Gulv-til-loft-glas & faste 21°C indendørs',
    r155GlazingDesc: 'Kondensfri glasfacade i fuld højde · Konstant opvarmning på 21°C · Ingen kold træk',
    r155SkylineTitle: '360°-skyline & udsigt til Alperne',
    r155SkylineDesc: 'Frit udsyn i 85 m højde over CityLifes tre tårne, Porta Nuova, San Siro & sneklædte Alper',
    r155DomeTitle: 'Udsigt til Duomos spir & Metro M1/M3',
    r155DomeDesc: 'Opvarmet spisesalon og vinterveranda kun 120 m fra metrostationen M1/M3 Duomo',
    r155LogisticsTitle: 'Direkte elevator, garderobe & p-kælder',
    r155LogisticsDesc: 'Hurtigelevator fra lobbyen, bemandet vintergarderobe & p-kælder Piazza Gino Valle uden for Area C',
    voyaSunsetNotes: 'Signaturcocktails, gourmet-fingerfood & opvarmede vinduesborde mod CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Panoramamiddag à la carte & Voya Experience-gavekort (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Reserverede vinduesborde på 20. etage for par, fødselsdage & private selskaber (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) & Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Gourmetrestaurant & VIP-borde under opvarmet glaskuppel',
    jm77DomeNotes: 'Opvarmet vinterglaskuppel tegnet af Italo Rota under det 108 m høje Torre Branca · Sæsonens VIP-borde 320 - 640 EUR',
    rtCourmayeur: 'Milano -> A4/A5 Mont Blanc (~2t15 · 215 km) · MXP ~1t55',
    rtCervinia: 'Milano -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2t20 · 185 km) · MXP ~1t50',
    rtCampiglio: 'Milano -> A4 Brescia Est + SS237 (~2t50 · 220 km) · BGY ~2t05',
    rtZangola: '250 m fra Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milano -> A4/A27 Belluno + SS51 (~4t15 · 410 km) · Venedig VCE ~1t50',
  },
  et: {
    floor20: '20. korrus',
    floor7: '7. korrus',
    daziGlass: 'Köetav neoklassitsistlik klaaspaviljon Arco della Pace juures',
    sirmioneNye: 'Garda järve termaalbasseinid aastavahetusel kuni kl 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (ööbuss N25/N26) · Garage Manin ja Piazza Repubblica maa-alune parkla',
    trM5Portello: 'ATM M5 Portello (6 min jalutuskäik) · Piazza Gino Valle siseparkla ja Viale Papa taksopeatus',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz ja Piazza Borromeo ligipääs',
    trCadorna: 'Cadorna Malpensa Expressi raudteejaam (36 min MXP-sse) · Viale Alemagna ja Sempione parklad',
    trGaribaldi: 'Porta Garibaldi kiirrongisõlm · Via Messina ja Porta Nuova ööpäevaringsed parkimismajad',
    trAirCorridors: 'Privaatne V-klassi juhiga transfeer ja Alpide kiirteed A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min San Babilasse) · MXP Express (36 min) · BGY A4 buss (50 min)',
    phFirstCourses: 'Itaalia safranirisoto 24K kullaga (40 EUR) · Munatagliolini Mazara punase kreveti tartari ja stracciatellaga (45 EUR) · Wagyu ravioolid parmesanikreemi ja trühvliga (48 EUR)',
    phPlateauRoyal: 'Koorikloomad, molluskid, carpaccio ja kastmed (ükshaaval gratineeritult: Amélie austrid 12 EUR/tk · Mazara punane krevett 15 EUR/tk · langustiin 15 EUR/tk)',
    phGoldenCrunch: 'Krõbedad kartulid Himaalaja roosa soola, kaaviari ja 24K kullaga (250 EUR) · Krevetirull 24K kullaga (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk 24K kulla, grillkartulite, Yamagata shiitake seente ja spinatiga kahele (600 EUR) · Lavastuslik sashimi, nigiri ja erirullide valik (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu veis ja must trühvel (1.400 EUR)',
    r155GlazingTitle: 'Maast laeni klaasid ja püsiv 21°C sisekliima',
    r155GlazingDesc: 'Uduvaba panoraamklaasfassaad · Püsiv 21°C sisetemperatuur · Tuulekindel soe salong',
    r155SkylineTitle: '360° linnavaade ja lumised Alpid',
    r155SkylineDesc: 'Avatud vaade 85 m kõrguselt CityLife\'i kolmele tornile, Porta Nuovale, San Sirole ja Alpidele',
    r155DomeTitle: 'Duomo tornid ja M1/M3 metrooühendus',
    r155DomeDesc: 'Köetav sisesaal ja talveveranda 120 m kaugusel M1/M3 Duomo metrooväljapääsust',
    r155LogisticsTitle: 'Otselift, garderoob ja maa-alune parkla',
    r155LogisticsDesc: 'Kiirlift fuajeest, valvega talvegarderoob ja Piazza Gino Valle siseparkla väljaspool Area C tsooni',
    voyaSunsetNotes: 'Autorikokteilid, peakoka suupisted ja köetavad aknalauad vaatega CityLife\'ile (19:00 - 23:30)',
    voyaDinnerFormula: 'Panoraamõhtusöök à la carte ja Voya Experience kinkekaardid (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Reserveeritud aknalauad 20. korrusel paaridele, sünnipäevadeks ja privaatõhtusöökideks (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) ja Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Gurmeerestoran ja köetava klaaskupli VIP-lauad',
    jm77DomeNotes: 'Italo Rota kujundatud köetav klaaskuppel 108 m Torre Branca jalamil · Hooaja VIP-lauad 320 - 640 EUR',
    rtCourmayeur: 'Milano -> A4/A5 Mont Blanc (~2t 15m · 215 km) · MXP ~1t 55m',
    rtCervinia: 'Milano -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2t 20m · 185 km) · MXP ~1t 50m',
    rtCampiglio: 'Milano -> A4 Brescia Est + SS237 (~2t 50m · 220 km) · BGY ~2t 05m',
    rtZangola: '250 m kaugusel Super G Piana di Nambinost · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milano -> A4/A27 Belluno + SS51 (~4t 15m · 410 km) · Veneetsia VCE ~1t 50m',
  },
  fi: {
    floor20: '20. kerros',
    floor7: '7. kerros',
    daziGlass: 'Lämmitetty uusklassinen lasipaviljonki Arco della Pacella',
    sirmioneNye: 'Gardajärven lämpöaltaat uutenavuotena klo 03:00 asti',
    trM3: 'ATM M3 05:40 - 00:30 (yöbussi N25/N26) · Garage Manin ja Piazza Repubblican maanalainen pysäköinti',
    trM5Portello: 'ATM M5 Portello (6 min kävely) · Piazza Gino Vallen parkkihalli ja Viale Papan taksiasema',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz ja Piazza Borromeon yhteys',
    trCadorna: 'Cadornan Malpensa Express -asema (36 min MXP) · Viale Alemagnan ja Sempionen pysäköinti',
    trGaribaldi: 'Porta Garibaldin kaukojuna-asema · Via Messinan ja Porta Nuovan 24h-parkkihallit',
    trAirCorridors: 'Yksityinen V-sarjan kuljetus ja Alppien moottoritiet A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min San Babilaan) · MXP Express (36 min) · BGY A4 -bussi (50 min)',
    phFirstCourses: 'Italialainen sahramirisotto ja 24K kultaa (40 EUR) · Tuorepastaa Mazaran punakatkaraputartarilla ja stracciatellalla (45 EUR) · Wagyu-ravioleja parmesaanikermalla ja tryffelillä (48 EUR)',
    phPlateauRoyal: 'Äyriäisiä, simpukoita, carpaccioita ja kastikkeita (yksittäin gratinoituna: Amélie-osterit 12 EUR/kpl · Mazaran punakatkarapu 15 EUR/kpl · langustiini 15 EUR/kpl)',
    phGoldenCrunch: 'Rapeita perunoita Himalajan ruususuolalla, kaviaarilla ja 24K lehtikullalla (250 EUR) · Katkarapurulla 24K kullalla (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk 24K kullalla, hiillostetuilla perunoilla, Yamagatan siitakesienillä ja pinaatilla kahdelle (600 EUR) · Näyttävä sashimi-, nigiri- ja erikoisrullalajitelma (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu-härkää ja mustaa tryffeliä (1.400 EUR)',
    r155GlazingTitle: 'Lattiasta kattoon ulottuva lasitus ja 21°C sisälämpö',
    r155GlazingDesc: 'Huurteeton panoraamalasiseinä · Tasainen 21°C sisälämpötila · Ei kylmää viimaa',
    r155SkylineTitle: '360° kaupunkinäkymä ja lumiset Alpit',
    r155SkylineDesc: 'Esteetön näkymä 85 metristä CityLifen kolmelle tornille, Porta Nuovaan, San Siroon ja Alpeille',
    r155DomeTitle: 'Duomon tornit ja M1/M3-metroyhteys',
    r155DomeDesc: 'Lämmitetty sisäsali ja talviveranta 120 m M1/M3 Duomo -metroaseman uloskäynniltä',
    r155LogisticsTitle: 'Suora hissi, vaatesäilytys ja parkkihalli',
    r155LogisticsDesc: 'Nopea hissi aulasta, valvottu talvitakkien narikka ja Piazza Gino Vallen parkkihalli Area C -alueen ulkopuolella',
    voyaSunsetNotes: 'Nimikkococktaileja, keittiömestarin suupaloja ja lämpimät ikkunapöydät CityLifen suuntaan (19:00 - 23:30)',
    voyaDinnerFormula: 'Panoraamaillallinen à la carte ja Voya Experience -lahjakortit (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Varatut ikkunapöydät 20. kerroksessa pariskunnille, syntymäpäiville ja yksityisillallisille (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) ja Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Gourmet-ravintola ja lämmitetyn lasikupolin VIP-pöydät',
    jm77DomeNotes: 'Italo Rotan suunnittelema lämmitetty talvilasikupoli 108 m Torre Brancan juurella · Kauden VIP-pöydät 320 - 640 EUR',
    rtCourmayeur: 'Milano -> A4/A5 Mont Blanc (~2t 15min · 215 km) · MXP ~1t 55min',
    rtCervinia: 'Milano -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2t 20min · 185 km) · MXP ~1t 50min',
    rtCampiglio: 'Milano -> A4 Brescia Est + SS237 (~2t 50min · 220 km) · BGY ~2t 05min',
    rtZangola: '250 m Super G Piana di Nambinosta · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milano -> A4/A27 Belluno + SS51 (~4t 15min · 410 km) · Venetsia VCE ~1t 50min',
  },
  el: {
    floor20: '20ός Όροφος',
    floor7: '7ος Όροφος',
    daziGlass: 'Θερμαινόμενο νεοκλασικό γυάλινο περίπτερο στην Αψίδα της Ειρήνης',
    sirmioneNye: 'Ιαματικές πισίνες στη Λίμνη Γκάρντα την Πρωτοχρονιά έως τις 03:00',
    trM3: 'Μετρό M3 05:40 - 00:30 (νυχτερινό λεωφορείο N25/N26) · Υπόγεια πάρκινγκ Garage Manin & Piazza Repubblica',
    trM5Portello: 'Μετρό M5 Portello (6 λεπτά πεζή) · Στεγασμένο πάρκινγκ Piazza Gino Valle & πιάτσα ταξί Viale Papa',
    trDuomo: 'Μετρό M1/M3 Duomo (120 μ.) · Garage Diaz & πρόσβαση Piazza Borromeo',
    trCadorna: 'Σταθμός Cadorna Malpensa Express (36 λεπτά για MXP) · Στάθμευση Viale Alemagna & Sempione',
    trGaribaldi: 'Σιδηροδρομικός κόμβος Porta Garibaldi · 24ωρα γκαράζ Via Messina & Porta Nuova',
    trAirCorridors: 'Ιδιωτικό βαν V-Class με οδηγό & αλπικοί αυτοκινητόδρομοι A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 λεπτά έως San Babila) · MXP Express (36 λεπτά) · Λεωφορείο BGY A4 (50 λεπτά)',
    phFirstCourses: 'Ριζότο με ιταλικό σαφράν και χρυσό 24K (40 EUR) · Χειροποίητο ταλιολίνι με ταρτάρ κόκκινης γαρίδας Mazara και στρατσιατέλα (45 EUR) · Ραβιόλι Wagyu με κρέμα παρμεζάνας και τρούφα (48 EUR)',
    phPlateauRoyal: 'Οστρακοειδή, μαλάκια, καρπάτσιο και σάλτσες (μεμονωμένα ογκρατέν: στρείδια Amélie 12 EUR/τεμ · κόκκινη γαρίδα Mazara 15 EUR/τεμ · καραβίδα 15 EUR/τεμ)',
    phGoldenCrunch: 'Τραγανές πατάτες με ροζ αλάτι Ιμαλαΐων, χαβιάρι και φύλλα χρυσού 24K (250 EUR) · Ρολό γαρίδας με χρυσό 24K (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk με χρυσό 24K, ψητές πατάτες, μανιτάρια shiitake Yamagata και σπανάκι για 2 άτομα (600 EUR) · Εντυπωσιακή ποικιλία sashimi, nigiri και special rolls (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, μοσχάρι Wagyu και μαύρη τρούφα (1.400 EUR)',
    r155GlazingTitle: 'Πλήρης Υαλοπίνακας & Σταθερή Θερμοκρασία 21°C',
    r155GlazingDesc: 'Πανοραμικά τζάμια δαπέδου-οροφής χωρίς υγρασία · Σταθερή θέρμανση στους 21°C · Μηδενική έκθεση στον άνεμο',
    r155SkylineTitle: 'Θέα 360° & Αλπικός Ορίζοντας',
    r155SkylineDesc: 'Ανεμπόδιστη θέα στα 85 μ. προς τους Τρεις Πύργους CityLife, Porta Nuova, San Siro και τις χιονισμένες Άλπεις',
    r155DomeTitle: 'Θέα στους Πύργους του Duomo & Μετρό M1/M3',
    r155DomeDesc: 'Θερμαινόμενη εσωτερική σάλα και χειμερινή βεράντα 120 μ. από την έξοδο M1/M3 Duomo',
    r155LogisticsTitle: 'Απευθείας Ανελκυστήρας, Γκαρνταρόμπα & Κλειστό Γκαράζ',
    r155LogisticsDesc: 'Ταχύτατο ασανσέρ από το λόμπι, φυλασσόμενη γκαρνταρόμπα και υπόγειο πάρκινγκ Piazza Gino Valle εκτός Area C',
    voyaSunsetNotes: 'Signature κοκτέιλ, γκουρμέ finger food και θερμαινόμενα τραπέζια δίπλα στο τζάμι προς CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Πανοραμικό Δείπνο à la carte & Δωροκάρτες Voya Experience (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Κρατημένα τραπέζια δίπλα στα παράθυρα του 20ού ορόφου για ζευγάρια, γενέθλια και ιδιωτικά δείπνα (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) & Πύργος Torre Branca 108 μ.',
    jm77DinnerVip: '7/7 Parco Sempione · Γκουρμέ Εστιατόριο & Τραπέζια VIP στον Θερμαινόμενο Θόλο',
    jm77DomeNotes: 'Θερμαινόμενος γυάλινος χειμερινός θόλος του Italo Rota κάτω από τον πύργο Torre Branca (108 μ.) · VIP τραπέζια 320 - 640 EUR',
    rtCourmayeur: 'Μιλάνο -> A4/A5 Mont Blanc (~2ώ15 · 215 χλμ) · MXP ~1ώ55',
    rtCervinia: 'Μιλάνο -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2ώ20 · 185 χλμ) · MXP ~1ώ50',
    rtCampiglio: 'Μιλάνο -> A4 Brescia Est + SS237 (~2ώ50 · 220 χλμ) · BGY ~2ώ05',
    rtZangola: '250 μ. από το Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Μιλάνο -> A4/A27 Belluno + SS51 (~4ώ15 · 410 χλμ) · Βενετία VCE ~1ώ50',
  },
  hu: {
    floor20: '20. emelet',
    floor7: '7. emelet',
    daziGlass: 'Fűtött neoklasszicista üvegpavilon az Arco della Pace lábánál',
    sirmioneNye: 'Garda-tavi termálmedencék szilveszterkor 03:00 óráig',
    trM3: 'ATM M3 05:40 - 00:30 (éjszakai busz N25/N26) · Garage Manin és Piazza Repubblica mélygarázs',
    trM5Portello: 'ATM M5 Portello (6 perc séta) · Piazza Gino Valle fedett parkolóház és Viale Papa taxiállomás',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz és Piazza Borromeo megközelítés',
    trCadorna: 'Cadorna Malpensa Express pályaudvar (36 perc az MXP-re) · Viale Alemagna és Sempione parkolók',
    trGaribaldi: 'Porta Garibaldi vasúti csomópont · Via Messina és Porta Nuova 0-24 parkolóházak',
    trAirCorridors: 'Privát V-osztályú sofőrös transzfer és A4 / A5 / A27 alpesi autópályák',
    trAirTimes: 'LIN M4 (12 perc San Babila) · MXP Express (36 perc) · BGY A4 transzferbusz (50 perc)',
    phFirstCourses: 'Olasz sáfrányos rizottó 24K arannyal (40 EUR) · Tojásos tagliolini vörös Mazara garnélatatárral és stracciatellával (45 EUR) · Wagyu ravioli parmezánkrémmel és szarvasgombával (48 EUR)',
    phPlateauRoyal: 'Rákfélék, kagylók, carpacciók és mártások (darabonként gratinírozva: Amélie osztriga 12 EUR/db · vörös Mazara garnéla 15 EUR/db · scampi 15 EUR/db)',
    phGoldenCrunch: 'Ropogós burgonya himalájai rózsaszín sóval, kaviárral és 24K aranypelyhekkel (250 EUR) · Garnélatekercs 24K arannyal (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk 24K arannyal, parázson sült burgonyával, Yamagata shiitake gombával és spenóttal 2 főre (600 EUR) · Látványos sashimi, nigiri és különleges sushi tekercsek (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu marha és fekete szarvasgomba (1.400 EUR)',
    r155GlazingTitle: 'Padlótól mennyezetig érő üvegfal és állandó 21°C',
    r155GlazingDesc: 'Páramentes panoráma-üveghomlokzat · Állandó 21°C belső hőmérséklet · Teljes szélvédelem',
    r155SkylineTitle: '360°-os városi panoráma és az Alpok',
    r155SkylineDesc: 'Zavartalan kilátás 85 m magasból a CityLife Három Tornyára, a Porta Nuovára, a San Siróra és a havas Alpokra',
    r155DomeTitle: 'Dóm-tornyok és M1/M3 metrókapcsolat',
    r155DomeDesc: 'Fűtött belső szalon és téli veranda 120 méterre az M1/M3 Duomo metrókijárattól',
    r155LogisticsTitle: 'Közvetlen gyorslift, ruhatár és mélygarázs',
    r155LogisticsDesc: 'Gyorslift az előcsarnokból, őrzött téli ruhatár és az Area C díjzónán kívüli Piazza Gino Valle mélygarázs',
    voyaSunsetNotes: 'Különleges koktélok, séf falatkák és fűtött ablak melletti asztalok CityLife-kilátással (19:00 - 23:30)',
    voyaDinnerFormula: 'Panorámás à la carte vacsora és Voya Experience ajándékkártyák (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Foglalt ablak melletti asztalok a 20. emeleten pároknak, születésnapokra és privát estékre (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) és a 108 m-es Torre Branca',
    jm77DinnerVip: '7/7 Parco Sempione · Gourmet étterem és fűtött üvegkupola VIP-asztalok',
    jm77DomeNotes: 'Italo Rota által tervezett fűtött téli üvegkupola a 108 m magas Torre Branca alatt · Szezonális VIP-asztalok 320 - 640 EUR',
    rtCourmayeur: 'Milánó -> A4/A5 Mont Blanc (~2ó 15p · 215 km) · MXP ~1ó 55p',
    rtCervinia: 'Milánó -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2ó 20p · 185 km) · MXP ~1ó 50p',
    rtCampiglio: 'Milánó -> A4 Brescia Est + SS237 (~2ó 50p · 220 km) · BGY ~2ó 05p',
    rtZangola: '250 méterre a Super G Piana di Nambinótól · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milánó -> A4/A27 Belluno + SS51 (~4ó 15p · 410 km) · Velence VCE ~1ó 50p',
  },
  ga: {
    floor20: '20ú hUrlár',
    floor7: '7ú hUrlár',
    daziGlass: 'Pailliún gloine nuachlasaiceach téite ag Arco della Pace',
    sirmioneNye: 'Linnte teirmeacha Loch Garda Oíche Chinn Bliana go dtí 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (bus oíche N25/N26) · Garáiste Manin & páirceáil faoi thalamh Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (siúlóid 6 nóim) · Garáiste clúdaithe Piazza Gino Valle & stad tacsaí Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garáiste Diaz & rochtain Piazza Borromeo',
    trCadorna: 'Mol traenach Cadorna Malpensa Express (36 nóim go MXP) · Páirceáil Viale Alemagna & Sempione',
    trGaribaldi: 'Mol iarnróid Porta Garibaldi · Garáistí 24 uair Via Messina & Porta Nuova',
    trAirCorridors: 'Tiománaí príobháideach V-Class & mótarbhealaí Alpacha A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 nóim go San Babila) · MXP Express (36 nóim) · Tointeálaí BGY A4 (50 nóim)',
    phFirstCourses: 'Risotto cróch Iodálach le hór 24K (40 EUR) · Tagliolini uibhe le tartár cloicheán dearg Mazara & stracciatella (45 EUR) · Ravioli Wagyu le huachtar parmasáin & strufal (48 EUR)',
    phPlateauRoyal: 'Crústaigh, moilisc, carpaccio & anlainn (roghanna gratin an ceann: oisrí Amélie 12 EUR/píosa · cloicheán dearg Mazara 15 EUR/píosa · binnseach 15 EUR/píosa)',
    phGoldenCrunch: 'Prátaí brioscacha le salann bándearg Himiléach, caviar & calóga óir 24K (250 EUR) · Rolla cloicheán le hór 24K (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk le hór 24K, prátaí meallta, beacáin shiitake Yamagata & spionáiste do bheirt (600 EUR) · Rogha taispeántais sashimi, nigiri & rollaí speisialta (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, mairteoil Wagyu & strufal dubh (1.400 EUR)',
    r155GlazingTitle: 'Gloiniú Lán-Airde & Aeráid Laistigh 21°C',
    r155GlazingDesc: 'Éadan gloine ó urlár go síleáil gan chomhdhlúthú · Téamh seasta 21°C laistigh · Gan ghaoth fhuar',
    r155SkylineTitle: 'Spéirlíne 360° & Radharc na nAlp',
    r155SkylineDesc: 'Radharc glan ag airde 85 m ar Thriúr Túr CityLife, Porta Nuova, San Siro & na hAlpa faoi shneachta',
    r155DomeTitle: 'Spuaiceanna an Duomo & Meitró M1/M3',
    r155DomeDesc: 'Seomra bia téite faoi dhíon & veranda geimhridh 120 m ó bhealach amach M1/M3 Duomo',
    r155LogisticsTitle: 'Ardaitheoir Díreach, Seomra Cótaí & Garáiste Faoi Thalamh',
    r155LogisticsDesc: 'Ardaitheoir ardluais ón bhforhalla, seomra cótaí le freastalaí & garáiste Piazza Gino Valle lasmuigh de Area C',
    voyaSunsetNotes: 'Mhanglaim shínithe, miasa beaga cócaire & boird théite cois fuinneoige os comhair CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Dinnéar Lánléargais à la Carte & Cártaí Bronntanais Voya Experience (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Boird fuinneoige curtha in áirithe ar an 20ú hurlár do lánúineacha, breithlaethanta & ócáidí príobháideacha (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) & Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Bialann Bhreá & Boird VIP sa Chruinneachán Téite',
    jm77DomeNotes: 'Cruinneachán gloine geimhridh téite le hItalo Rota faoi Torre Branca (108 m) · Boird VIP an tséasúir 320 - 640 EUR',
    rtCourmayeur: 'Milano -> A4/A5 Mont Blanc (~2u15 · 215 km) · MXP ~1u55',
    rtCervinia: 'Milano -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2u20 · 185 km) · MXP ~1u50',
    rtCampiglio: 'Milano -> A4 Brescia Est + SS237 (~2u50 · 220 km) · BGY ~2u05',
    rtZangola: '250 m ó Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milano -> A4/A27 Belluno + SS51 (~4u15 · 410 km) · An Bhéinéis VCE ~1u50',
  },
  lv: {
    floor20: '20. stāvs',
    floor7: '7. stāvs',
    daziGlass: 'Apsildāms neoklasicisma stikla paviljons pie Miera arkas (Arco della Pace)',
    sirmioneNye: 'Garda ezera termālie baseini Vecgada vakarā līdz plkst. 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (nakts autobuss N25/N26) · Garage Manin un Piazza Repubblica pazemes stāvvieta',
    trM5Portello: 'ATM M5 Portello (6 min gājiens) · Piazza Gino Valle segtā stāvvieta un Viale Papa taksometru pietura',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz un Piazza Borromeo piekļuve',
    trCadorna: 'Cadorna Malpensa Express stacija (36 min līdz MXP) · Viale Alemagna un Sempione stāvvietas',
    trGaribaldi: 'Porta Garibaldi dzelzceļa mezgls · Via Messina un Porta Nuova diennakts autostāvvietas',
    trAirCorridors: 'Privāts V-klases šofera transfērs un Alpu automaģistrāles A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min līdz San Babila) · MXP Express (36 min) · BGY A4 maršruta autobuss (50 min)',
    phFirstCourses: 'Itāļu safrāna risoto ar 24K zeltu (40 EUR) · Olu tagliolini ar Mazara sarkano garneļu tartaru un stracciatella (45 EUR) · Wagyu ravioli ar parmezāna krēmu un trifelēm (48 EUR)',
    phPlateauRoyal: 'Vēžveidīgie, gliemenes, karpačo un mērces (pa vienam gratinēti: Amélie austeres 12 EUR/gab · Mazara sarkanā garnele 15 EUR/gab · langustīns 15 EUR/gab)',
    phGoldenCrunch: 'Kraukšķīgi kartupeļi ar Himalaju rozā sāli, kaviāru un 24K zelta pārslām (250 EUR) · Garneļu rullītis ar 24K zeltu (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk ar 24K zeltu, grilētiem kartupeļiem, Yamagata šitake sēnēm un spinātiem 2 personām (600 EUR) · Scēniska sashimi, nigiri un īpašo rullīšu izlase (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu liellops un melnā trifele (1.400 EUR)',
    r155GlazingTitle: 'Pilna augstuma stiklojums un nemainīgi 21°C',
    r155GlazingDesc: 'Pretaizsvīšanas panorāmas stikla fasāde · Pastāvīga 21°C iekštelpu temperatūra · Pilnīga aizsardzība pret vēju',
    r155SkylineTitle: '360° pilsētas panorāma un Alpu virsotnes',
    r155SkylineDesc: 'Atklāts skats no 85 m augstuma uz CityLife trim torņiem, Porta Nuova, San Siro un sniegotajiem Alpiem',
    r155DomeTitle: 'Skats uz Duomo smailēm un M1/M3 metro',
    r155DomeDesc: 'Apsildāms iekštelpu salons un ziemas veranda 120 m attālumā no M1/M3 Duomo izejas',
    r155LogisticsTitle: 'Tiešais lifts, garderobe un pazemes stāvvieta',
    r155LogisticsDesc: 'Ātrgaitas lifts no vestibila, apsargāta ziemas mēteļu garderobe un Piazza Gino Valle stāvvieta ārpus Area C',
    voyaSunsetNotes: 'Autorkokteiļi, šefpavāra uzkodas un apsildāmi galdiņi pie loga ar skatu uz CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Panorāmas vakariņas à la carte un Voya Experience dāvanu kartes (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Rezervēti galdiņi pie stikla 20. stāvā pāriem, dzimšanas dienām un privātām svinībām (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) un Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Gardēžu restorāns un apsildāmā stikla kupola VIP galdiņi',
    jm77DomeNotes: 'Italo Rotas projektēts apsildāms ziemas stikla kupols zem 108 m Torre Branca · Sezonas VIP galdiņi 320 - 640 EUR',
    rtCourmayeur: 'Milāna -> A4/A5 Monblāns (~2st 15m · 215 km) · MXP ~1st 55m',
    rtCervinia: 'Milāna -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2st 20m · 185 km) · MXP ~1st 50m',
    rtCampiglio: 'Milāna -> A4 Brescia Est + SS237 (~2st 50m · 220 km) · BGY ~2st 05m',
    rtZangola: '250 m no Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milāna -> A4/A27 Belluno + SS51 (~4st 15m · 410 km) · Venēcija VCE ~1st 50m',
  },
  lt: {
    floor20: '20 aukštas',
    floor7: '7 aukštas',
    daziGlass: 'Šildomas neoklasikinis stiklo paviljonas prie Taikos arkos (Arco della Pace)',
    sirmioneNye: 'Gardos ežero terminiai baseinai Naujųjų metų naktį iki 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (naktinis autobusas N25/N26) · Garage Manin ir Piazza Repubblica požeminė aikštelė',
    trM5Portello: 'ATM M5 Portello (6 min. pėsčiomis) · Dengta Piazza Gino Valle aikštelė ir Viale Papa taksi stotelė',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz ir Piazza Borromeo privažiavimas',
    trCadorna: 'Cadorna Malpensa Express stotis (36 min. iki MXP) · Viale Alemagna ir Sempione aikštelės',
    trGaribaldi: 'Porta Garibaldi greitųjų traukinių mazgas · Via Messina ir Porta Nuova visą parą veikiantys garažai',
    trAirCorridors: 'Privatus V klasės pervežimas su vairuotoju ir Alpių greitkeliai A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min. iki San Babila) · MXP Express (36 min.) · BGY A4 maršrutinis autobusas (50 min.)',
    phFirstCourses: 'Itališkas šafrano rizotas su 24K auksu (40 EUR) · Kiaušininiai tagliolini su raudonųjų Mazara krevečių tartaru ir stracciatella (45 EUR) · Wagyu ravioliai su parmezano kremu ir triufeliais (48 EUR)',
    phPlateauRoyal: 'Vėžiagyviai, moliuskai, karpačas ir padažai (vienetais užkepta: Amélie austrės 12 EUR/vnt. · raudonoji Mazara krevetė 15 EUR/vnt. · langustinas 15 EUR/vnt.)',
    phGoldenCrunch: 'Traškios bulvytės su rožine Himalajų druska, ikrais ir 24K aukso dribsniais (250 EUR) · Krevečių suktinukas su 24K auksu (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk kepsnys su 24K auksu, keptomis bulvėmis, Yamagata šitake grybais ir špinatais dviem (600 EUR) · Sceniškas sashimi, nigiri ir ypatingų suktinukų rinkinys (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu jautiena ir juodieji triufeliai (1.400 EUR)',
    r155GlazingTitle: 'Vitrininiai langai ir pastovi 21°C šiluma',
    r155GlazingDesc: 'Nerasojantis panoraminis stiklo fasadas nuo grindų iki lubų · Pastovi 21°C temperatūra · Jokio šalto vėjo',
    r155SkylineTitle: '360° miesto panorama ir Alpių viršukalnės',
    r155SkylineDesc: 'Atviras vaizdas iš 85 m aukščio į tris CityLife bokštus, Porta Nuova, San Siro ir snieguotas Alpes',
    r155DomeTitle: 'Duomo smailės ir M1/M3 metro prieiga',
    r155DomeDesc: 'Šildomas vidaus salonas ir žiemos veranda už 120 m nuo M1/M3 Duomo metro išėjimo',
    r155LogisticsTitle: 'Tiesioginis liftas, rūbinė ir dengtas garažas',
    r155LogisticsDesc: 'Greitasis liftas iš vestibiulio, saugoma žieminių paltų rūbinė ir Piazza Gino Valle požeminis garažas už Area C ribų',
    voyaSunsetNotes: 'Autoriniai kokteiliai, šefo užkandžiai ir šildomi staliukai prie lango su CityLife panorama (19:00 - 23:30)',
    voyaDinnerFormula: 'Panoraminė à la carte vakarienė ir Voya Experience dovanų kortelės (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Rezervuoti staliukai prie stiklo 20 aukšte poroms, gimtadieniams ir privačioms vakarienėms (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) ir Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Gurmaniškas restoranas ir VIP staliukai šildomame kupole',
    jm77DomeNotes: 'Italo Rotos suprojektuotas šildomas žiemos stiklo kupolas po 108 m Torre Branca bokštu · Sezono VIP staliukai 320 - 640 EUR',
    rtCourmayeur: 'Milanas -> A4/A5 Monblanas (~2 val. 15 min. · 215 km) · MXP ~1 val. 55 min.',
    rtCervinia: 'Milanas -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2 val. 20 min. · 185 km) · MXP ~1 val. 50 min.',
    rtCampiglio: 'Milanas -> A4 Brescia Est + SS237 (~2 val. 50 min. · 220 km) · BGY ~2 val. 05 min.',
    rtZangola: '250 m nuo Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milanas -> A4/A27 Belluno + SS51 (~4 val. 15 min. · 410 km) · Venecija VCE ~1 val. 50 min.',
  },
  mt: {
    floor20: 'L-20 Sular',
    floor7: 'Is-7 Sular',
    daziGlass: 'Paviljun neoklassiku tal-ħġieġ imsaħħan ħdejn l-Arco della Pace',
    sirmioneNye: 'Pixxini termali fil-Lag ta\' Garda fl-Ewwel tas-Sena sas-03:00',
    trM3: 'ATM M3 05:40 - 00:30 (xarabank ta\' billejl N25/N26) · Garage Manin u parkeġġ taħt l-art Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min mixi) · Garaxx imsaqqaf Piazza Gino Valle u waqfa tat-taxis Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz u aċċess Piazza Borromeo',
    trCadorna: 'Stazzjon Cadorna Malpensa Express (36 min sa MXP) · Parkeġġ Viale Alemagna u Sempione',
    trGaribaldi: 'Ċentru ferrovjarju Porta Garibaldi · Garaxxijiet 24 siegħa Via Messina u Porta Nuova',
    trAirCorridors: 'Trasferiment privat V-Class b\'xufier u awtostradi Alpini A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12-il min sa San Babila) · MXP Express (36 min) · Shuttle BGY A4 (50 min)',
    phFirstCourses: 'Risotto biż-żagħfran Taljan u deheb 24K (40 EUR) · Tagliolini tal-bajd b\'tartar tal-gambli ħomor ta\' Mazara u stracciatella (45 EUR) · Ravjul Wagyu bi krema tal-parmeġġan u tartuf (48 EUR)',
    phPlateauRoyal: 'Krustaċji, molluski, carpaccio u zlazi (għażliet gratinati għal kull biċċa: gajdri Amélie 12 EUR/biċċa · gamblu aħmar Mazara 15 EUR/biċċa · skampu 15 EUR/biċċa)',
    phGoldenCrunch: 'Patata tqarmeċ b\'melħ roża tal-Ħimalaja, kavjar u qxur tad-deheb 24K (250 EUR) · Romblu tal-gambli bid-deheb 24K (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk bid-deheb 24K, patata mixwija, faqqiegħ shiitake Yamagata u spinaċi għal 2 mistednin (600 EUR) · Għażla spettakolari ta\' sashimi, nigiri u special rolls (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, ċanga Wagyu u tartuf iswed (1.400 EUR)',
    r155GlazingTitle: 'Ħġieġ mill-Art sas-Saqaf u Klima Interna ta\' 21°C',
    r155GlazingDesc: 'Faċċata panoramika tal-ħġieġ kontra l-kondensazzjoni · Tisħin kostanti ta\' 21°C ġewwa · Ebda kurrent kiesaħ',
    r155SkylineTitle: 'Veduta 360° u l-Orizzont tal-Alpi',
    r155SkylineDesc: 'Veduta miftuħa minn 85 m fuq it-Tliet Torrijiet ta\' CityLife, Porta Nuova, San Siro u l-Alpi miksija bis-silġ',
    r155DomeTitle: 'Kampnari tad-Duomo u Metro M1/M3',
    r155DomeDesc: 'Sala ta\' ġewwa msaħħna u veranda tax-xitwa 120 m biss mill-ħruġ tal-metro M1/M3 Duomo',
    r155LogisticsTitle: 'Lift Dirett, Kmamar tal-Kowtijiet u Garaxx Imsaqqaf',
    r155LogisticsDesc: 'Lift veloċi mil-lobby, servizz ta\' kustodja għall-kowtijiet u garaxx taħt l-art Piazza Gino Valle barra Area C',
    voyaSunsetNotes: 'Cocktails speċjali, finger food gourmet u mwejjed imsaħħna maġenb il-ħġieġ faċċata ta\' CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Ikla Panoramika à la Carte u Gift Cards Voya Experience (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Imwejjed riservati ħdejn it-twieqi fl-20 sular għal koppji, għeluq is-snin u ikliet privati (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) u Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Restorant Gourmet u Mwejjed VIP fil-Koppla Msaħħna',
    jm77DomeNotes: 'Koppla tal-ħġieġ tax-xitwa msaħħna ddisinjata minn Italo Rota taħt Torre Branca (108 m) · Imwejjed VIP 320 - 640 EUR',
    rtCourmayeur: 'Milan -> A4/A5 Mont Blanc (~2s15 · 215 km) · MXP ~1s55',
    rtCervinia: 'Milan -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2s20 · 185 km) · MXP ~1s50',
    rtCampiglio: 'Milan -> A4 Brescia Est + SS237 (~2s50 · 220 km) · BGY ~2s05',
    rtZangola: '250 m minn Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milan -> A4/A27 Belluno + SS51 (~4s15 · 410 km) · Venezja VCE ~1s50',
  },
  pl: {
    floor20: '20. piętro',
    floor7: '7. piętro',
    daziGlass: 'Ogrzewany neoklasycystyczny szklany pawilon przy Łuku Pokoju',
    sirmioneNye: 'Baseny termalne nad jeziorem Garda w Sylwestra do godz. 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (autobus nocny N25/N26) · Garaże podziemne Garage Manin i Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min pieszo) · Kryty parking Piazza Gino Valle i postój taksówek Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz i dojazd Piazza Borromeo',
    trCadorna: 'Dworzec Cadorna Malpensa Express (36 min do MXP) · Parkingi Viale Alemagna i Sempione',
    trGaribaldi: 'Węzeł kolejowy Porta Garibaldi · Całodobowe parkingi Via Messina i Porta Nuova',
    trAirCorridors: 'Prywatny transfer V-Class z kierowcą oraz alpejskie autostrady A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min do San Babila) · MXP Express (36 min) · Autobus BGY A4 (50 min)',
    phFirstCourses: 'Włoskie risotto szafranowe ze złotem 24K (40 EUR) · Jajeczne tagliolini z tatarem z czerwonych krewetek Mazara i stracciatellą (45 EUR) · Ravioli z wołowiną Wagyu, kremem parmezanowym i truflą (48 EUR)',
    phPlateauRoyal: 'Skorupiaki, mięczaki, carpaccio i sosy (pojedynczo zapiekane: ostrygi Amélie 12 EUR/szt. · czerwona krewetka Mazara 15 EUR/szt. · langustynka 15 EUR/szt.)',
    phGoldenCrunch: 'Chrupiące ziemniaki z różową solą himalajską, kawiorem i płatkami złota 24K (250 EUR) · Rolka z krewetką i złotem 24K (210 EUR)',
    phTomahawkSukaru: 'Stek Wagyu Tomahawk ze złotem 24K, pieczonymi ziemniakami, grzybami shiitake z Yamagaty i szpinakiem dla 2 osób (600 EUR) · Widowiskowy zestaw sashimi, nigiri i special rolls (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, wołowina Wagyu i czarna trufla (1.400 EUR)',
    r155GlazingTitle: 'Pełne przeszklenie i stałe 21°C wewnątrz',
    r155GlazingDesc: 'Panoramiczna fasada szklana od podłogi do sufitu · Stała temperatura 21°C w sali · Zero zimnego wiatru',
    r155SkylineTitle: 'Panorama 360° i ośnieżone Alpy',
    r155SkylineDesc: 'Nieograniczony widok z 85 m na Trzy Wieże CityLife, Porta Nuova, San Siro oraz łańcuch Alp',
    r155DomeTitle: 'Wieże katedry Duomo i metro M1/M3',
    r155DomeDesc: 'Ogrzewany salon wewnętrzny i zimowa weranda 120 m od wyjścia ze stacji M1/M3 Duomo',
    r155LogisticsTitle: 'Bezpośrednia winda, szatnia i garaż podziemny',
    r155LogisticsDesc: 'Szybka winda z lobby, strzeżona szatnia na zimowe płaszcze i parking Piazza Gino Valle poza strefą Area C',
    voyaSunsetNotes: 'Autorskie koktajle, przekąski szefa kuchni i ogrzewane stoliki przy oknach z widokiem na CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Panoramiczna kolacja à la carte oraz karty podarunkowe Voya Experience (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Rezerwowane stoliki przy przeszkleniu na 20. piętrze dla par, na urodziny i prywatne przyjęcia (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) i wieża Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Restauracja Gourmet i stoliki VIP pod ogrzewaną kopułą',
    jm77DomeNotes: 'Ogrzewana zimowa szklana kopuła projektu Italo Roty u stóp 108-metrowej Torre Branca · Sezonowe stoliki VIP 320 - 640 EUR',
    rtCourmayeur: 'Mediolan -> A4/A5 Mont Blanc (~2 godz. 15 min · 215 km) · MXP ~1 godz. 55 min',
    rtCervinia: 'Mediolan -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2 godz. 20 min · 185 km) · MXP ~1 godz. 50 min',
    rtCampiglio: 'Mediolan -> A4 Brescia Est + SS237 (~2 godz. 50 min · 220 km) · BGY ~2 godz. 05 min',
    rtZangola: '250 m od Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Mediolan -> A4/A27 Belluno + SS51 (~4 godz. 15 min · 410 km) · Wenecja VCE ~1 godz. 50 min',
  },
  ro: {
    floor20: 'Etajul 20',
    floor7: 'Etajul 7',
    daziGlass: 'Pavilion neoclasic vitrat și încălzit lângă Arco della Pace',
    sirmioneNye: 'Piscine termale pe Lacul Garda de Revelion până la ora 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (autobuz de noapte N25/N26) · Parcări subterane Garage Manin și Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min pe jos) · Parcare acoperită Piazza Gino Valle și stație taxi Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz și acces Piazza Borromeo',
    trCadorna: 'Gara Cadorna Malpensa Express (36 min până la MXP) · Parcări Viale Alemagna și Sempione',
    trGaribaldi: 'Nodul feroviar Porta Garibaldi · Parcări non-stop Via Messina și Porta Nuova',
    trAirCorridors: 'Transfer privat V-Class cu șofer și autostrăzile alpine A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min până la San Babila) · MXP Express (36 min) · Transfer BGY A4 (50 min)',
    phFirstCourses: 'Risotto cu șofran italian și aur 24K (40 EUR) · Tagliolini cu ou, tartar de creveți roșii de Mazara și stracciatella (45 EUR) · Ravioli Wagyu cu cremă de parmezan și trufe (48 EUR)',
    phPlateauRoyal: 'Crustacee, moluște, carpaccio și sosuri (opțiuni gratinate la bucată: stridii Amélie 12 EUR/buc · crevete roșu Mazara 15 EUR/buc · langustină 15 EUR/buc)',
    phGoldenCrunch: 'Cartofi crocanți cu sare roz de Himalaya, caviar și foiță de aur 24K (250 EUR) · Rulou cu creveți și aur 24K (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk cu aur 24K, cartofi la jar, ciuperci shiitake Yamagata și spanac pentru 2 persoane (600 EUR) · Selecție spectaculoasă de sashimi, nigiri și special rolls (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, vită Wagyu și trufe negre (1.400 EUR)',
    r155GlazingTitle: 'Vitrare Integrală și Climat Interior la 21°C',
    r155GlazingDesc: 'Fațadă panoramică din sticlă anti-condens · Temperatură interioară constantă de 21°C · Fără curent rece',
    r155SkylineTitle: 'Panoramă 360° și Orizontul Alpilor',
    r155SkylineDesc: 'Vedere deschisă de la 85 m spre Cele Trei Turnuri CityLife, Porta Nuova, San Siro și Alpii înzăpeziți',
    r155DomeTitle: 'Turlele Domului și Metrou M1/M3',
    r155DomeDesc: 'Salon interior încălzit și verandă de iarnă la 120 m de ieșirea de metrou M1/M3 Duomo',
    r155LogisticsTitle: 'Lift Direct, Garderobă și Parcare Subterană',
    r155LogisticsDesc: 'Lift rapid din hol, garderobă păzită pentru paltoane și parcare subterană Piazza Gino Valle în afara Area C',
    voyaSunsetNotes: 'Cocktailuri de autor, gustări gourmet și mese încălzite lângă fereastră spre CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Cină Panoramică à la Carte și Carduri Cadou Voya Experience (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Mese rezervate lângă geam la etajul 20 pentru cupluri, aniversări și cine private (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) și Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Restaurant Gourmet și Mese VIP sub Cupola Încălzită',
    jm77DomeNotes: 'Cupolă vitrată de iarnă încălzită semnată Italo Rota sub turnul Torre Branca (108 m) · Mese VIP 320 - 640 EUR',
    rtCourmayeur: 'Milano -> A4/A5 Mont Blanc (~2h15 · 215 km) · MXP ~1h55',
    rtCervinia: 'Milano -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2h20 · 185 km) · MXP ~1h50',
    rtCampiglio: 'Milano -> A4 Brescia Est + SS237 (~2h50 · 220 km) · BGY ~2h05',
    rtZangola: 'La 250 m de Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milano -> A4/A27 Belluno + SS51 (~4h15 · 410 km) · Veneția VCE ~1h50',
  },
  sk: {
    floor20: '20. poschodie',
    floor7: '7. poschodie',
    daziGlass: 'Vyhrievaný neoklasicistický sklenený pavilón pri Oblúku mieru',
    sirmioneNye: 'Termálne bazény pri Gardskom jazere na Silvestra až do 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (nočný autobus N25/N26) · Podzemné garáže Garage Manin a Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min pešo) · Krytá garáž Piazza Gino Valle a stanovište taxíkov Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garáž Diaz a príjazd Piazza Borromeo',
    trCadorna: 'Stanica Cadorna Malpensa Express (36 min na MXP) · Parkoviská Viale Alemagna a Sempione',
    trGaribaldi: 'Železničný uzol Porta Garibaldi · Nepretržité garáže Via Messina a Porta Nuova',
    trAirCorridors: 'Súkromný transfer V-Class s vodičom a alpské diaľnice A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min San Babila) · MXP Express (36 min) · Kyvadlový spoj BGY A4 (50 min)',
    phFirstCourses: 'Talianske šafranové rizoto s 24K zlatom (40 EUR) · Vaječné tagliolini s tatarákom z červených kreviet Mazara a stracciatellou (45 EUR) · Ravioli Wagyu s parmezánovým krémom a hľuzovkou (48 EUR)',
    phPlateauRoyal: 'Kôrovce, mäkkýše, carpaccio a omáčky (jednotlivo gratinované: ustrice Amélie 12 EUR/ks · červená kreveta Mazara 15 EUR/ks · langustína 15 EUR/ks)',
    phGoldenCrunch: 'Chrumkavé zemiaky s ružovou himalájskou soľou, kaviárom a vločkami 24K zlata (250 EUR) · Krevetová rolka s 24K zlatom (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk s 24K zlatom, grilovanými zemiakmi, hubami shiitake Yamagata a špenátom pre 2 osoby (600 EUR) · Scénický výber sashimi, nigiri a špeciálnych roliek (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, hovädzie Wagyu a čierna hľuzovka (1.400 EUR)',
    r155GlazingTitle: 'Celopresklená fasáda a stálych 21°C',
    r155GlazingDesc: 'Panoramatické sklá od podlahy po strop bez rosenia · Stála vnútorná teplota 21°C · Žiadny studený vietor',
    r155SkylineTitle: '360° panoráma a zasnežené Alpy',
    r155SkylineDesc: 'Voľný výhľad z výšky 85 m na Tri veže CityLife, Porta Nuova, San Siro a alpské štíty',
    r155DomeTitle: 'Veže Dómu a metro M1/M3',
    r155DomeDesc: 'Vyhrievaný vnútorný salón a krytá zimná veranda 120 m od výstupu z metra M1/M3 Duomo',
    r155LogisticsTitle: 'Priamy výťah, šatňa a krytá garáž',
    r155LogisticsDesc: 'Rýchlovýťah z haly, strážená zimná šatňa a podzemná garáž Piazza Gino Valle mimo zóny Area C',
    voyaSunsetNotes: 'Autorské koktaily, gurmánske chuťovky a vyhrievané stoly pri okne s výhľadom na CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Panoramatická večera à la carte a darčekové karty Voya Experience (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Rezervované stoly pri skle na 20. poschodí pre páry, narodeniny a súkromné večere (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) a veža Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Gurmánska reštaurácia a VIP stoly pod vyhrievanou kupolou',
    jm77DomeNotes: 'Vyhrievaná zimná sklenená kupola od Itala Rotu pod 108 m vežou Torre Branca · Sezónne VIP stoly 320 - 640 EUR',
    rtCourmayeur: 'Miláno -> A4/A5 Mont Blanc (~2h15 · 215 km) · MXP ~1h55',
    rtCervinia: 'Miláno -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2h20 · 185 km) · MXP ~1h50',
    rtCampiglio: 'Miláno -> A4 Brescia Est + SS237 (~2h50 · 220 km) · BGY ~2h05',
    rtZangola: '250 m od Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Miláno -> A4/A27 Belluno + SS51 (~4h15 · 410 km) · Benátky VCE ~1h50',
  },
  sl: {
    floor20: '20. nadstropje',
    floor7: '7. nadstropje',
    daziGlass: 'Ogrevan neoklasicistični stekleni paviljon pri Slavoloku miru',
    sirmioneNye: 'Termalni bazeni ob Gardskem jezeru na silvestrovo do 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (nočni avtobus N25/N26) · Podzemni garaži Garage Manin in Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min hoje) · Pokrita garaža Piazza Gino Valle in postajališče taksijev Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garaža Diaz in dostop Piazza Borromeo',
    trCadorna: 'Postaja Cadorna Malpensa Express (36 min do MXP) · Parkirišči Viale Alemagna in Sempione',
    trGaribaldi: 'Železniško vozlišče Porta Garibaldi · 24-urne garaže Via Messina in Porta Nuova',
    trAirCorridors: 'Zasebni prevoz V-Class z voznikom in alpske avtoceste A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min do San Babile) · MXP Express (36 min) · Prevoz BGY A4 (50 min)',
    phFirstCourses: 'Italijanska žafranova rižota s 24K zlatom (40 EUR) · Jajčni tagliolini s tatarjem rdečih kozic Mazara in stracciatello (45 EUR) · Wagyu ravioli s parmezanovo kremo in tartufi (48 EUR)',
    phPlateauRoyal: 'Raki, školjke, carpaccio in omake (posamično gratinirano: ostrige Amélie 12 EUR/kos · rdeča kozica Mazara 15 EUR/kos · škamp 15 EUR/kos)',
    phGoldenCrunch: 'Hrustljav krompirček z rožnato himalajsko soljo, kaviarjem in lističi 24K zlata (250 EUR) · Zvitek s kozicami in 24K zlatom (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk s 24K zlatom, pečenim krompirjem, gobami šitake Yamagata in špinačo za 2 osebi (600 EUR) · Scenski izbor sašimija, nigirija in posebnih zvitkov (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, govedina Wagyu in črni tartuf (1.400 EUR)',
    r155GlazingTitle: ' Steklena fasada od tal do stropa in stalnih 21°C'.trim(),
    r155GlazingDesc: 'Panoramska stekla brez rosenja · Stalna notranja temperatura 21°C · Brez hladnega prepiha',
    r155SkylineTitle: '360° razgled in zasnežene Alpe',
    r155SkylineDesc: 'Odprt pogled s 85 m na Tri stolpe CityLife, Porta Nuovo, San Siro in alpske vrhove',
    r155DomeTitle: 'Pogled na stolpe Duoma in metro M1/M3',
    r155DomeDesc: 'Ogrevan notranji salon in zimska veranda 120 m od izhoda metroja M1/M3 Duomo',
    r155LogisticsTitle: 'Neposredno dvigalo, garderoba in pokrita garaža',
    r155LogisticsDesc: 'Hitro dvigalo iz avle, varovana garderoba za zimske plašče in podzemna garaža Piazza Gino Valle zunaj območja Area C',
    voyaSunsetNotes: 'Avtorski koktajli, gurmanski prigrizki in ogrevane mize ob oknu s pogledom na CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Panoramska večerja à la carte in darilne kartice Voya Experience (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Rezervirane mize ob steklu v 20. nadstropju za pare, rojstne dneve in zasebne večerje (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) in stolp Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Gurmanska restavracija in VIP mize pod ogrevano kupolo',
    jm77DomeNotes: 'Ogrevana zimska steklena kupola Itala Rote pod 108 m visokim stolpom Torre Branca · Sezonske VIP mize 320 - 640 EUR',
    rtCourmayeur: 'Milano -> A4/A5 Mont Blanc (~2h15 · 215 km) · MXP ~1h55',
    rtCervinia: 'Milano -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2h20 · 185 km) · MXP ~1h50',
    rtCampiglio: 'Milano -> A4 Brescia Est + SS237 (~2h50 · 220 km) · BGY ~2h05',
    rtZangola: '250 m od Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milano -> A4/A27 Belluno + SS51 (~4h15 · 410 km) · Benetke VCE ~1h50',
  },
  sv: {
    floor20: 'Våning 20',
    floor7: 'Våning 7',
    daziGlass: 'Uppvärmd nyklassicistisk glaspaviljong vid Arco della Pace',
    sirmioneNye: 'Termiska pooler vid Gardasjön på nyårsafton till kl. 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (nattbuss N25/N26) · Garage Manin & underjordisk parkering vid Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min promenad) · Täckt p-hus Piazza Gino Valle & taxistation Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz & infart Piazza Borromeo',
    trCadorna: 'Station Cadorna Malpensa Express (36 min till MXP) · Parkering Viale Alemagna & Sempione',
    trGaribaldi: 'Porta Garibaldi tågknutpunkt · Dygnetruntöppna garage vid Via Messina & Porta Nuova',
    trAirCorridors: 'Privat V-Klass med chaufför & alpmotorvägarna A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min till San Babila) · MXP Express (36 min) · BGY A4-buss (50 min)',
    phFirstCourses: 'Italiensk saffransrisotto med 24K bladguld (40 EUR) · Äggtagliolini med röd Mazara-räktartar & stracciatella (45 EUR) · Wagyu-ravioli med parmesankräm & tryffel (48 EUR)',
    phPlateauRoyal: 'Skaldjur, blötdjur, carpaccio & såser (styckvis gratinerat: Amélie-ostron 12 EUR/st · röd Mazara-räka 15 EUR/st · havskräfta 15 EUR/st)',
    phGoldenCrunch: 'Krispig potatis med rosa Himalayasalt, kaviar & 24K guldflingor (250 EUR) · Räkrulle med 24K guld (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk med 24K guld, grillad potatis, Yamagata-shiitake & spenat för 2 gäster (600 EUR) · Showurval av sashimi, nigiri & special rolls (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu & svart tryffel (1.400 EUR)',
    r155GlazingTitle: 'Golv-till-tak-glas & konstant 21°C inomhus',
    r155GlazingDesc: ' Kondensfri panoramaglasfasad · Jämn inomhusvärme på 21°C · Ingen kall blåst'.trim(),
    r155SkylineTitle: '360°-skyline & snötäckta Alper',
    r155SkylineDesc: 'Fri utsikt från 85 m över CityLifes tre torn, Porta Nuova, San Siro & Alperna',
    r155DomeTitle: 'Duomos spiror & tunnelbana M1/M3',
    r155DomeDesc: 'Uppvärmd matsal och vinterveranda bara 120 m från tunnelbaneutgången M1/M3 Duomo',
    r155LogisticsTitle: 'Direkthiss, garderob & p-garage',
    r155LogisticsDesc: 'Snabbhiss från lobbyn, bemannad vintergarderob & garage Piazza Gino Valle utanför Area C',
    voyaSunsetNotes: 'Signaturcocktails, gourmet-fingerfood & uppvärmda fönsterbord mot CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Panoramamiddag à la carte & Voya Experience-presentkort (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Reserverade fönsterbord på våning 20 för par, födelsedagar & privata middagar (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) & Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Gourmetrestaurang & VIP-bord under uppvärmd glaskupol',
    jm77DomeNotes: 'Uppvärmd vinterglaskupol ritad av Italo Rota under 108 m höga Torre Branca · Säsongens VIP-bord 320 - 640 EUR',
    rtCourmayeur: 'Milano -> A4/A5 Mont Blanc (~2h15 · 215 km) · MXP ~1h55',
    rtCervinia: 'Milano -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2h20 · 185 km) · MXP ~1h50',
    rtCampiglio: 'Milano -> A4 Brescia Est + SS237 (~2h50 · 220 km) · BGY ~2h05',
    rtZangola: '250 m från Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milano -> A4/A27 Belluno + SS51 (~4h15 · 410 km) · Venedig VCE ~1h50',
  },
  no: {
    floor20: '20. etasje',
    floor7: '7. etasje',
    daziGlass: 'Oppvarmet nyklassisistisk glasspaviljong ved Arco della Pace',
    sirmioneNye: 'Termiske bassenger ved Gardasjøen på nyttårsaften til kl. 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (nattbuss N25/N26) · Garage Manin & underjordisk parkering ved Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min gange) · Overbygd p-hus Piazza Gino Valle & taxiholdeplass Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz & adkomst via Piazza Borromeo',
    trCadorna: 'Cadorna Malpensa Express-stasjon (36 min til MXP) · Parkering Viale Alemagna & Sempione',
    trGaribaldi: 'Porta Garibaldi jernbaneknutepunkt · Døgnåpne p-hus ved Via Messina & Porta Nuova',
    trAirCorridors: 'Privat V-Klasse med sjåfør & alpemotorveiene A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min til San Babila) · MXP Express (36 min) · BGY A4-buss (50 min)',
    phFirstCourses: 'Italiensk safranrisotto med 24K bladgull (40 EUR) · Eggetagliolini med rød Mazara-reketartar & stracciatella (45 EUR) · Wagyu-ravioli med parmesankrem & trøffel (48 EUR)',
    phPlateauRoyal: 'Skalldyr, bløtdyr, carpaccio & sauser (enkeltvis gratinert: Amélie-østers 12 EUR/stk · rød Mazara-reke 15 EUR/stk · sjøkreps 15 EUR/stk)',
    phGoldenCrunch: 'Sprø poteter med rosa Himalayasalt, kaviar & 24K gullflak (250 EUR) · Rekerull med 24K gull (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk med 24K gull, grillede poteter, Yamagata-shiitake & spinat for 2 gjester (600 EUR) · Showutvalg av sashimi, nigiri & special rolls (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu & svart trøffel (1.400 EUR)',
    r155GlazingTitle: 'Gulv-til-tak-glass & jevne 21°C innendørs',
    r155GlazingDesc: 'Kondensfri panoramaglassfasade · Konstant oppvarming på 21°C · Ingen kald trekk',
    r155SkylineTitle: '360°-skyline & snødekte Alper',
    r155SkylineDesc: 'Fri utsikt fra 85 m over CityLifes tre tårn, Porta Nuova, San Siro & Alpene',
    r155DomeTitle: 'Duomos spir & T-bane M1/M3',
    r155DomeDesc: 'Oppvarmet spisesalong og vinterveranda kun 120 m fra T-baneutgangen M1/M3 Duomo',
    r155LogisticsTitle: 'Direkteheis, garderobe & p-kjeller',
    r155LogisticsDesc: 'Hurtigheis fra lobbyen, betjent vintergarderobe & p-hus Piazza Gino Valle utenfor Area C',
    voyaSunsetNotes: 'Signaturcocktails, gourmet-fingerfood & oppvarmede vindusbord mot CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Panoramamiddag à la carte & Voya Experience-gavekort (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Reserverte vindusbord i 20. etasje for par, bursdager & private selskaper (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) & Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Gourmetrestaurant & VIP-bord under oppvarmet glasskuppel',
    jm77DomeNotes: 'Oppvarmet vinterglasskuppel tegnet av Italo Rota under 108 m høye Torre Branca · Sesongens VIP-bord 320 - 640 EUR',
    rtCourmayeur: 'Milano -> A4/A5 Mont Blanc (~2t15 · 215 km) · MXP ~1t55',
    rtCervinia: 'Milano -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2t20 · 185 km) · MXP ~1t50',
    rtCampiglio: 'Milano -> A4 Brescia Est + SS237 (~2t50 · 220 km) · BGY ~2t05',
    rtZangola: '250 m fra Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milano -> A4/A27 Belluno + SS51 (~4t15 · 410 km) · Venezia VCE ~1t50',
  },
  is: {
    floor20: '20. hæð',
    floor7: '7. hæð',
    daziGlass: 'Upphitaður nýklassískur glerskáli við Friðarbogann (Arco della Pace)',
    sirmioneNye: 'Jarðböð við Gardavatn á gamlárskvöld til kl. 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (næturvagn N25/N26) · Bílakjallarar Garage Manin og Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 mín. ganga) · Yfirbyggt bílastæðahús Piazza Gino Valle og leigubílastöð Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz og aðkoma við Piazza Borromeo',
    trCadorna: 'Lestarstöðin Cadorna Malpensa Express (36 mín. á MXP) · Bílastæði Viale Alemagna og Sempione',
    trGaribaldi: 'Háhraðalestarstöðin Porta Garibaldi · Sólarhringsbílahús Via Messina og Porta Nuova',
    trAirCorridors: 'Einkabílstjóri í V-Class og hraðbrautir til Alpanna A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 mín. í San Babila) · MXP Express (36 mín.) · BGY A4 skutla (50 mín.)',
    phFirstCourses: 'Ítalskt saffran-risotto með 24K gulli (40 EUR) · Eggjatagliolini með rauðu Mazara-rækjutartar og stracciatella (45 EUR) · Wagyu-ravioli með parmesankremi og trufflum (48 EUR)',
    phPlateauRoyal: 'Skeldýr, lindýr, carpaccio og sósur (stakir gratíneraðir bitar: Amélie-ostrur 12 EUR/stk · rauð Mazara-rækja 15 EUR/stk · leturhumar 15 EUR/stk)',
    phGoldenCrunch: 'Stökkar kartöflur með bleiku Himalajasalti, kavíar og 24K gullflögum (250 EUR) · Rækjurúlla með 24K gulli (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk með 24K gulli, grilluðum kartöflum, Yamagata-shiitake sveppum og spínati fyrir 2 gesti (600 EUR) · Glæsilegt úrval af sashimi, nigiri og sérstökum rúllum (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu-nautakjöt og svört truffla (1.400 EUR)',
    r155GlazingTitle: 'Gólf-til-lofts glerhjúpur og stöðugur 21°C hiti',
    r155GlazingDesc: 'Móðufrítt útsýnisgler í fullri hæð · Jafn 21°C innihiti · Enginn kaldur næðingur',
    r155SkylineTitle: '360° borgarsýn og snævi þaktir Alparnir',
    r155SkylineDesc: 'Óhindrað útsýni úr 85 m hæð yfir turnana þrjá í CityLife, Porta Nuova, San Siro og Alpafjöll',
    r155DomeTitle: 'Turnar dómkirkjunnar og M1/M3 neðanjarðarlest',
    r155DomeDesc: 'Upphitaður innisalur og vetrarsvalir aðeins 120 m frá útgangi M1/M3 Duomo',
    r155LogisticsTitle: 'Bein hraðlyfta, fatahengi og bílakjallari',
    r155LogisticsDesc: 'Hraðlyfta úr anddyri, vaktað fatahengi fyrir vetrarúlpur og bílakjallari Piazza Gino Valle utan Area C',
    voyaSunsetNotes: 'Sérblandaðir kokteilar, smáréttir matreiðslumeistara og upphituð gluggaborð móti CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Útsýniskvöldverður à la carte og Voya Experience gjafakort (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Frátekin gluggaborð á 20. hæð fyrir pör, afmæli og einkasamkvæmi (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) og Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Sælkeraveitingastaður og VIP-borð undir upphitaðri glerhvelfingu',
    jm77DomeNotes: 'Upphituð vetrarglerhvelfing eftir Italo Rota undir 108 m háum Torre Branca · VIP-borð á tímabilinu 320 - 640 EUR',
    rtCourmayeur: 'Mílanó -> A4/A5 Mont Blanc (~2klst 15m · 215 km) · MXP ~1klst 55m',
    rtCervinia: 'Mílanó -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2klst 20m · 185 km) · MXP ~1klst 50m',
    rtCampiglio: 'Mílanó -> A4 Brescia Est + SS237 (~2klst 50m · 220 km) · BGY ~2klst 05m',
    rtZangola: '250 m frá Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Mílanó -> A4/A27 Belluno + SS51 (~4klst 15m · 410 km) · Feneyjar VCE ~1klst 50m',
  },
  uk: {
    floor20: '20-й поверх',
    floor7: '7-й поверх',
    daziGlass: 'Опалюваний неокласичний скляний павільйон біля Арки Миру',
    sirmioneNye: 'Термальні басейни на озері Гарда в новорічну ніч до 03:00',
    trM3: 'Метро M3 05:40 - 00:30 (нічний автобус N25/N26) · Підземні паркінги Garage Manin і Piazza Repubblica',
    trM5Portello: 'Метро M5 Portello (6 хв пішки) · Критий паркінг Piazza Gino Valle і стоянка таксі Viale Papa',
    trDuomo: 'Метро M1/M3 Duomo (120 м) · Паркінг Garage Diaz та під\'їзд Piazza Borromeo',
    trCadorna: 'Вокзал Cadorna Malpensa Express (36 хв до MXP) · Парковки Viale Alemagna і Sempione',
    trGaribaldi: 'Вокзал Porta Garibaldi · Цілодобові паркінги Via Messina та Porta Nuova',
    trAirCorridors: 'Приватний трансфер V-Class із водієм та альпійські автостради A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 хв до San Babila) · MXP Express (36 хв) · Шатл BGY A4 (50 хв)',
    phFirstCourses: 'Різото з італійським шафраном і золотом 24K (40 EUR) · Яєчні тальоліні з тартаром із червоної креветки Мадзара та страчателою (45 EUR) · Равіолі з вагю, кремом пармезан і трюфелем (48 EUR)',
    phPlateauRoyal: 'Ракоподібні, молюски, карпачо та соуси (поштучно гратеновані: устриці Amélie 12 EUR/шт · червона креветка Мадзара 15 EUR/шт · лангустин 15 EUR/шт)',
    phGoldenCrunch: 'Хрустка картопля з рожевою гімалайською сіллю, чорною ікрою та золотом 24K (250 EUR) · Рол із креветкою та золотом 24K (210 EUR)',
    phTomahawkSukaru: 'Томагавк вагю із золотом 24K, печеною картоплею, шиїтаке Ямагата і шпинатом на 2 особи (600 EUR) · Шоу-подача сашимі, нігірі та авторських ролів (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, яловичина вагю та чорний трюфель (1.400 EUR)',
    r155GlazingTitle: 'Панорамне скління та постійні +21°C',
    r155GlazingDesc: 'Вікна від підлоги до стелі без конденсату · Стабільні +21°C у залі · Жодного холодного вітру',
    r155SkylineTitle: 'Панорама 360° та засніжені Альпи',
    r155SkylineDesc: 'Відкритий краєвид із висоти 85 м на Три вежі CityLife, Porta Nuova, Сан-Сіро та Альпи',
    r155DomeTitle: 'Шпилі Дуомо та метро M1/M3',
    r155DomeDesc: 'Опалюваний внутрішній зал і зимова веранда за 120 м від виходу метро M1/M3 Duomo',
    r155LogisticsTitle: 'Прямий ліфт, гардероб і критий гараж',
    r155LogisticsDesc: 'Швидкісний ліфт із холу, гардероб для зимового одягу та підземний паркінг Piazza Gino Valle поза зоною Area C',
    voyaSunsetNotes: 'Авторські коктейлі, закуски шеф-кухаря та теплі столи біля панорамних вікон на CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Панорамна вечеря à la carte та сертифікати Voya Experience Gift Card (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Резерв столів біля скла на 20-му поверсі для пар, днів народження та приватних вечорів (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) та вежа Торре Бранка 108 м',
    jm77DinnerVip: '7/7 Parco Sempione · Гурме-ресторан і VIP-столи під теплим скляним куполом',
    jm77DomeNotes: 'Опалюваний зимовий скляний купол Італо Рота біля підніжжя 108-метрової Торре Бранка · Сезонні VIP-столи 320 - 640 EUR',
    rtCourmayeur: 'Мілан -> A4/A5 Монблан (~2год 15хв · 215 км) · MXP ~1год 55хв',
    rtCervinia: 'Мілан -> A4/A5 Шатійон + SR46 (~2год 20хв · 185 км) · MXP ~1год 50хв',
    rtCampiglio: 'Мілан -> A4 Brescia Est + SS237 (~2год 50хв · 220 км) · BGY ~2год 05хв',
    rtZangola: '250 м від Super G Piana di Nambino · Via Nambino 17, Мадонна-ді-Кампільйо',
    rtCortina: 'Мілан -> A4/A27 Беллуно + SS51 (~4год 15хв · 410 км) · Венеція VCE ~1год 50хв',
  },
  sq: {
    floor20: 'Kati i 20-të',
    floor7: 'Kati i 7-të',
    daziGlass: 'Paviljon neoklasik prej qelqi me ngrohje pranë Harkut të Paqes',
    sirmioneNye: 'Pishina termale në Liqenin e Gardës natën e Vitit të Ri deri në 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (autobus nate N25/N26) · Garazhet nëntokësore Garage Manin dhe Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min në këmbë) · Garazhi i mbuluar Piazza Gino Valle dhe stacioni i taksive Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garage Diaz dhe hyrja Piazza Borromeo',
    trCadorna: 'Stacioni Cadorna Malpensa Express (36 min deri në MXP) · Parkimet Viale Alemagna dhe Sempione',
    trGaribaldi: 'Nyja hekurudhore Porta Garibaldi · Garazhe 24 orë Via Messina dhe Porta Nuova',
    trAirCorridors: 'Transfertë private V-Class me shofer dhe autostradat alpine A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min deri në San Babila) · MXP Express (36 min) · Autobusi BGY A4 (50 min)',
    phFirstCourses: 'Rizoto me shafran italian dhe ar 24K (40 EUR) · Tagliolini me vezë, tartar karkaleci të kuq Mazara dhe stracciatella (45 EUR) · Ravioli Wagyu me krem parmixhano dhe tartuf (48 EUR)',
    phPlateauRoyal: 'Krustace, molusqe, karpaço dhe salca (pjesë të gratinuara veçmas: goca deti Amélie 12 EUR/copë · karkalec i kuq Mazara 15 EUR/copë · skampi 15 EUR/copë)',
    phGoldenCrunch: 'Patate krokante me kripë rozë Himalaje, kaviar dhe fletë ari 24K (250 EUR) · Role karkalecash me ar 24K (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk me ar 24K, patate në prush, kërpudha shiitake Yamagata dhe spinaq për 2 persona (600 EUR) · Përzgjedhje skenike sashimi, nigiri dhe special rolls (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, mish Wagyu dhe tartuf i zi (1.400 EUR)',
    r155GlazingTitle: 'Fasada e Qelqtë dhe Klimë e Brendshme 21°C',
    r155GlazingDesc: 'Vetrata panoramike nga dyshemeja në tavan pa avull · Ngrohje konstante 21°C · Zero erë e ftohtë',
    r155SkylineTitle: 'Panoramë 360° dhe Alpet me Dëborë',
    r155SkylineDesc: 'Pamje e hapur nga 85 m mbi Tre Kullat e CityLife, Porta Nuova, San Siro dhe vargmalin e Alpeve',
    r155DomeTitle: 'Majat e Katedrales Duomo dhe Metro M1/M3',
    r155DomeDesc: 'Sallë e brendshme e ngrohur dhe verandë dimërore 120 m nga dalja e metrosë M1/M3 Duomo',
    r155LogisticsTitle: 'Ashensor Direkt, Gardërobë dhe Garazh Nëntokësor',
    r155LogisticsDesc: 'Ashensor i shpejtë nga holli, gardërobë e ruajtur për palltot dhe parkim Piazza Gino Valle jashtë zonës Area C',
    voyaSunsetNotes: 'Kokteje autorësh, ushqime gourmet dhe tavolina të ngrohura buzë xhamit përballë CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Darkë Panoramike à la Carte dhe Karta Dhuratë Voya Experience (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Tavolina të rezervuara buzë dritares në katin e 20-të për çifte, ditëlindje dhe darka private (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) dhe Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Restorant Gourmet dhe Tavolina VIP nën Kupolën e Ngrohur',
    jm77DomeNotes: 'Kupolë qelqi dimërore me ngrohje nga Italo Rota poshtë kullës 108 m Torre Branca · Tavolina VIP sezonale 320 - 640 EUR',
    rtCourmayeur: 'Milano -> A4/A5 Mont Blanc (~2h15 · 215 km) · MXP ~1h55',
    rtCervinia: 'Milano -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2h20 · 185 km) · MXP ~1h50',
    rtCampiglio: 'Milano -> A4 Brescia Est + SS237 (~2h50 · 220 km) · BGY ~2h05',
    rtZangola: '250 m nga Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milano -> A4/A27 Belluno + SS51 (~4h15 · 410 km) · Venecia VCE ~1h50',
  },
  sr: {
    floor20: '20. sprat',
    floor7: '7. sprat',
    daziGlass: 'Grejani neoklasični stakleni paviljon kod Slavoluka mira',
    sirmioneNye: 'Termalni bazeni na jezeru Garda u novogodišnjoj noći do 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (noćni autobus N25/N26) · Podzemne garaže Garage Manin i Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min pešice) · Pokrivena garaža Piazza Gino Valle i taksi stanica Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garaža Diaz i prilaz Piazza Borromeo',
    trCadorna: 'Stanica Cadorna Malpensa Express (36 min do MXP) · Parkirališta Viale Alemagna i Sempione',
    trGaribaldi: 'Železničko čvorište Porta Garibaldi · Garaže 0-24 Via Messina i Porta Nuova',
    trAirCorridors: 'Privatni V-Class prevoz sa vozačem i alpski auto-putevi A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min do San Babile) · MXP Express (36 min) · BGY A4 šatl (50 min)',
    phFirstCourses: 'Rižoto sa italijanskim šafranom i 24K zlatom (40 EUR) · Domaći taljolini sa tartarom crvenih gambora iz Mazare i straćatelom (45 EUR) · Wagyu ravioli sa kremom od parmezana i tartufom (48 EUR)',
    phPlateauRoyal: 'Rakovi, školjke, karpaćo i sosovi (pojedinačno gratinirano: ostrige Amélie 12 EUR/kom · crveni gambor Mazara 15 EUR/kom · škamp 15 EUR/kom)',
    phGoldenCrunch: 'Hrskavi krompirići sa ružičastom himalajskom solju, kavijarom i listićima 24K zlata (250 EUR) · Rolnica sa škampima i 24K zlatom (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk sa 24K zlatom, pečenim krompirom, Yamagata šitake pečurkama i spanaćem za 2 osobe (600 EUR) · Scenski izbor sašimija, nigirija i specijalnih rolnica (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu govedina i crni tartuf (1.400 EUR)',
    r155GlazingTitle: 'Celovito zastakljenje i stalnih 21°C',
    r155GlazingDesc: 'Panoramska stakla od poda do plafona bez kondenzacije · Stalna temperatura od 21°C · Bez hladnog vetra',
    r155SkylineTitle: 'Panorama 360° i snežni Alpi',
    r155SkylineDesc: 'Otvoren pogled sa 85 m na Tri kule CityLifea, Porta Nuovu, San Siro i alpski masiv',
    r155DomeTitle: 'Pogled na tornjeve Duoma i metro M1/M3',
    r155DomeDesc: 'Grejani unutrašnji salon i zimska veranda na 120 m od izlaza metroa M1/M3 Duomo',
    r155LogisticsTitle: 'Direktan lift, garderoba i podzemna garaža',
    r155LogisticsDesc: 'Brzi lift iz lobija, čuvana garderoba za kapute i podzemna garaža Piazza Gino Valle van zone Area C',
    voyaSunsetNotes: 'Autorski kokteli, gurmanski zalogaji i grejani stolovi uz staklo sa pogledom na CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Panoramska večera à la carte i Voya Experience poklon-kartice (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Rezervisani stolovi pored prozora na 20. spratu za parove, rođendane i privatne večere (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) i kula Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Gurmanski restoran i VIP stolovi pod grejanom kupolom',
    jm77DomeNotes: 'Grejana zimska staklena kupola arhitekte Itala Rote ispod 108 m visoke Torre Branca · Sezonski VIP stolovi 320 - 640 EUR',
    rtCourmayeur: 'Milano -> A4/A5 Mont Blanc (~2h15 · 215 km) · MXP ~1h55',
    rtCervinia: 'Milano -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2h20 · 185 km) · MXP ~1h50',
    rtCampiglio: 'Milano -> A4 Brescia Est + SS237 (~2h50 · 220 km) · BGY ~2h05',
    rtZangola: '250 m od Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milano -> A4/A27 Belluno + SS51 (~4h15 · 410 km) · Venecija VCE ~1h50',
  },
  bs: {
    floor20: '20. sprat',
    floor7: '7. sprat',
    daziGlass: 'Grijani neoklasični stakleni paviljon kod Slavoluka mira',
    sirmioneNye: 'Termalni bazeni na jezeru Garda za Novu godinu do 03:00',
    trM3: 'ATM M3 05:40 - 00:30 (noćni autobus N25/N26) · Podzemne garaže Garage Manin i Piazza Repubblica',
    trM5Portello: 'ATM M5 Portello (6 min pješice) · Natkrivena garaža Piazza Gino Valle i taksi štand Viale Papa',
    trDuomo: 'ATM M1/M3 Duomo (120 m) · Garaža Diaz i prilaz Piazza Borromeo',
    trCadorna: 'Stanica Cadorna Malpensa Express (36 min do MXP) · Parkirališta Viale Alemagna i Sempione',
    trGaribaldi: 'Željezničko čvorište Porta Garibaldi · Garaže 0-24 Via Messina i Porta Nuova',
    trAirCorridors: 'Privatni V-Class prevoz s vozačem i alpski autoputevi A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 min do San Babile) · MXP Express (36 min) · BGY A4 shuttle (50 min)',
    phFirstCourses: 'Rižoto s italijanskim šafranom i 24K zlatom (40 EUR) · Domaći tagliolini s tartarom crvenih kozica iz Mazare i stracciatellom (45 EUR) · Wagyu ravioli s kremom od parmezana i tartufom (48 EUR)',
    phPlateauRoyal: 'Rakovi, školjke, carpaccio i umaci (pojedinačno gratinirano: kamenice Amélie 12 EUR/kom · crvena kozica Mazara 15 EUR/kom · škamp 15 EUR/kom)',
    phGoldenCrunch: 'Hrskavi krompirići s ružičastom himalajskom solju, kavijarom i listićima 24K zlata (250 EUR) · Rolica s kozicama i 24K zlatom (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk s 24K zlatom, pečenim krompirom, Yamagata shiitake gljivama i špinatom za 2 osobe (600 EUR) · Scenski izbor sashimija, nigirija i posebnih rolica (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, Wagyu govedina i crni tartuf (1.400 EUR)',
    r155GlazingTitle: 'Cjelovito zastakljenje i stalnih 21°C',
    r155GlazingDesc: 'Panoramska stakla od poda do plafona bez kondenzacije · Stalno grijanje na 21°C · Bez hladnog vjetra',
    r155SkylineTitle: 'Panorama 360° i snježni Alpi',
    r155SkylineDesc: 'Otvoren pogled sa 85 m na Tri kule CityLifea, Porta Nuovu, San Siro i alpske vrhove',
    r155DomeTitle: 'Pogled na tornjeve Duoma i metro M1/M3',
    r155DomeDesc: 'Grijani unutrašnji salon i zimska veranda 120 m od izlaza metroa M1/M3 Duomo',
    r155LogisticsTitle: 'Direktan lift, garderoba i podzemna garaža',
    r155LogisticsDesc: 'Brzi lift iz predvorja, čuvana garderoba za zimske kapute i garaža Piazza Gino Valle izvan zone Area C',
    voyaSunsetNotes: 'Autorski kokteli, gurmanski zalogaji i grijani stolovi uz staklo s pogledom na CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Panoramska večera à la carte i Voya Experience poklon-kartice (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Rezervisani stolovi uz panoramsko staklo na 20. spratu za parove, rođendane i privatne večere (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) i kula Torre Branca 108 m',
    jm77DinnerVip: '7/7 Parco Sempione · Gurmanski restoran i VIP stolovi pod grijanom kupolom',
    jm77DomeNotes: 'Grijana zimska staklena kupola arhitekte Itala Rote ispod 108 m visoke Torre Branca · Sezonski VIP stolovi 320 - 640 EUR',
    rtCourmayeur: 'Milano -> A4/A5 Mont Blanc (~2h15 · 215 km) · MXP ~1h55',
    rtCervinia: 'Milano -> A4/A5 Châtillon-Saint-Vincent + SR46 (~2h20 · 185 km) · MXP ~1h50',
    rtCampiglio: 'Milano -> A4 Brescia Est + SS237 (~2h50 · 220 km) · BGY ~2h05',
    rtZangola: '250 m od Super G Piana di Nambino · Via Nambino 17, Madonna di Campiglio',
    rtCortina: 'Milano -> A4/A27 Belluno + SS51 (~4h15 · 410 km) · Venecija VCE ~1h50',
  },
  mk: {
    floor20: '20-ти кат',
    floor7: '7-ми кат',
    daziGlass: 'Греен неокласичен стаклен павилјон кај Арката на мирот',
    sirmioneNye: 'Термални базени на езерото Гарда за Нова година до 03:00',
    trM3: 'Метро M3 05:40 - 00:30 (ноќен автобус N25/N26) · Подземни гаражи Garage Manin и Piazza Repubblica',
    trM5Portello: 'Метро M5 Portello (6 мин пеш) · Покриена гаража Piazza Gino Valle и такси станица Viale Papa',
    trDuomo: 'Метро M1/M3 Duomo (120 м) · Гаража Diaz и пристап Piazza Borromeo',
    trCadorna: 'Станица Cadorna Malpensa Express (36 мин до MXP) · Паркинзи Viale Alemagna и Sempione',
    trGaribaldi: 'Железнички јазол Porta Garibaldi · Гаражи 24/7 Via Messina и Porta Nuova',
    trAirCorridors: 'Приватен V-Class трансфер со возач и алпски автопати A4 / A5 / A27',
    trAirTimes: 'LIN M4 (12 мин до San Babila) · MXP Express (36 мин) · Шатл BGY A4 (50 мин)',
    phFirstCourses: 'Ризото со италијански шафран и 24K злато (40 EUR) · Домашни таљолини со тартар од црвени ракчиња Мазара и страчатела (45 EUR) · Равиоли Wagyu со крем пармезан и тартуфи (48 EUR)',
    phPlateauRoyal: 'Ракови, школки, карпачо и сосови (поединечно гратинирани: остриги Amélie 12 EUR/парче · црвено ракче Мазара 15 EUR/парче · шкамп 15 EUR/парче)',
    phGoldenCrunch: 'Крцкави компирчиња со розова хималајска сол, кавијар и 24K златни ливчиња (250 EUR) · Ролна со ракчиња и 24K злато (210 EUR)',
    phTomahawkSukaru: 'Wagyu Tomahawk со 24K злато, печени компири, шитаке печурки Јамагата и спанаќ за 2 лица (600 EUR) · Сценски избор од сашими, нигири и специјални ролни (600 EUR)',
    phPizzaMaddly: 'Dom Pérignon 2015, говедско Wagyu и црн тартуф (1.400 EUR)',
    r155GlazingTitle: 'Целосно застаклување и постојани 21°C',
    r155GlazingDesc: 'Панорамски стакла од под до таван без кондензација · Постојана внатрешна топлина од 21°C · Без студен ветер',
    r155SkylineTitle: 'Панорама 360° и снежните Алпи',
    r155SkylineDesc: 'Отворен поглед од 85 м кон Трите кули на CityLife, Porta Nuova, Сан Сиро и алпските врвови',
    r155DomeTitle: 'Кулите на Дуомо и метро M1/M3',
    r155DomeDesc: 'Греен внатрешен салон и зимска веранда на 120 м од излезот на метро M1/M3 Duomo',
    r155LogisticsTitle: 'Директен лифт, гардероба и подземна гаража',
    r155LogisticsDesc: 'Брз лифт од лобито, чувана гардероба за зимски палта и гаража Piazza Gino Valle надвор од зоната Area C',
    voyaSunsetNotes: 'Авторски коктели, гурмански закуски и топли маси до стаклото со поглед кон CityLife (19:00 - 23:30)',
    voyaDinnerFormula: 'Панорамска вечера à la carte и подарочни картички Voya Experience (100 / 150 / 250 EUR)',
    voyaDinnerNotes: 'Резервирани маси до прозорците на 20-тиот кат за парови, родендени и приватни вечери (19:00 - 23:30)',
    jm77Aperitivo: '7/7 Parco Sempione · Royal Aperitivo (19:30 - 22:30) и кулата Торе Бранка 108 м',
    jm77DinnerVip: '7/7 Parco Sempione · Гурмански ресторан и VIP маси под греената купола',
    jm77DomeNotes: 'Греена зимска стаклена купола од Итало Рота под 108-метарската кула Торе Бранка · Сезонски VIP маси 320 - 640 EUR',
    rtCourmayeur: 'Милано -> A4/A5 Монблан (~2ч15 · 215 км) · MXP ~1ч55',
    rtCervinia: 'Милано -> A4/A5 Шатијон + SR46 (~2ч20 · 185 км) · MXP ~1ч50',
    rtCampiglio: 'Милано -> A4 Brescia Est + SS237 (~2ч50 · 220 км) · BGY ~2ч05',
    rtZangola: 'На 250 м од Super G Piana di Nambino · Via Nambino 17, Мадона ди Кампиљо',
    rtCortina: 'Милано -> A4/A27 Белуно + SS51 (~4ч15 · 410 км) · Венеција VCE ~1ч50',
  },
};

const VERTICAL_TABLES_35: Record<LocaleCode, VerticalTablesLocalePack> = {
  ...(VERTICAL_TABLES_A_35 as Record<LocaleCode, VerticalTablesLocalePack>),
  ...(VERTICAL_TABLES_BC_35 as Record<LocaleCode, VerticalTablesLocalePack>),
};

function vtLex(locale: LocaleCode): VerticalTablesLocalePack {
  return VERTICAL_TABLES_35[locale] || VERTICAL_TABLES_35.en;
}

function buildCleanPartnerMatrixTable(locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const pb = PARTNER_BOOST_20261207_LEX[locale] || PARTNER_BOOST_20261207_LEX.en;
  const lx = lex(locale);
  const vt = vtLex(locale);
  const rows: string[][] = [
    [
      `Voya Rooftop Milano (${vt.floor20} · 85 m)`,
      'Portello / CityLife · Viale Achille Papa 30',
      scrubSharedPlainText(ui.seafood6Course, locale),
      `300 EUR (${lx.listRateBankWa}) · 360 EUR (${lx.online20Short})`,
      linkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      `The Dome Milano (${vt.floor7} · Duomo)`,
      'Duomo · Via Giuseppe Mazzini 2',
      scrubSharedPlainText(pb.r87_row_dome, locale),
      `300 EUR (${lx.listRateBankWa}) · 360 EUR (${lx.online20Short})`,
      linkTag(capodannoEventPath('capodanno-the-dome-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Just Me Milano · Torre Branca',
      'Parco Sempione · Viale Luigi Camoens 2',
      scrubSharedPlainText(pb.jm_row_milano, locale),
      `300 EUR (360 EUR) ${ui.gala} · 80 EUR (96 EUR) ${ui.club} (${lx.online20Short})`,
      linkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), tl.statusConfirmed, locale),
    ],
    [
      'JustMe Garda Lake (Just Me in Rouge)',
      'Desenzano / Lonato · Via Lavagnone 13',
      scrubSharedPlainText(pb.jm_row_garda, locale),
      `130 / 70 / 20 EUR (156 / 84 / 24 EUR ${lx.online20Short}) · ${ui.vip} 440 - 2.000 EUR`,
      linkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), tl.statusConfirmed, locale),
    ],
    [
      'Pineta Milano (NYE PINETA 2027)',
      'Cenisio / Garibaldi · Via Messina 38',
      scrubSharedPlainText(pb.pin_row_gala, locale),
      `160 EUR (192 EUR) ${ui.gala} · 40 EUR (48 EUR) ${ui.club} / ${ui.buffet} (${lx.online20Short})`,
      linkTag(capodannoEventPath('capodanno-pineta-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Philipp\'s Milano · The Plein Hotel',
      'Turati / Quadrilatero · Via Daniele Manin 21',
      scrubSharedPlainText(ui.hauteCoutureGala, locale),
      `350 EUR (420 EUR) ${ui.gala} · 70 / 100 EUR (84 / 120 EUR) ${ui.club} (${lx.online20Short})`,
      linkTag(capodannoEventPath('capodanno-philipps-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Carlsberg ØL Milano',
      'Porta Nuova / Moscova · Bastioni di Porta Nuova 9',
      scrubSharedPlainText(ui.familyWelcome, locale),
      `75 EUR (90 EUR) ${ui.adults} · 40 EUR (48 EUR) ${ui.kidsU12} (${lx.online20Short})`,
      linkTag(capodannoEventPath('capodanno-carlsberg-ol-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Super G · Faloria Cortina d\'Ampezzo',
      'Monte Faloria (2.123 m) · 32043 Cortina d\'Ampezzo (BL)',
      scrubSharedPlainText(pb.sg_row_cortina, locale),
      `300 EUR (${lx.listRateBankWa}) · 360 EUR (${lx.online20Short}) · ${ui.vip} 1.000 / 1.200 EUR`,
      linkTag(capodannoEventPath('capodanno-super-g-cortina', locale), tl.statusConfirmed, locale),
    ],
    [
      'Super G · Meraviglioso Campiglio + Zangola',
      'Piana di Nambino & Via Nambino 17 · Campiglio (TN)',
      scrubSharedPlainText(pb.sg_row_campiglio, locale),
      `300 EUR (360 EUR) Super G · 100 EUR (120 EUR) / 2.000 EUR ${ui.vip} Zangola`,
      linkTag(capodannoEventPath('capodanno-super-g-madonna-di-campiglio', locale), tl.statusConfirmed, locale),
    ],
    [
      'Super G · Meraviglioso Cervinia (2.450 m)',
      'Plan Torrette · 11021 Breuil-Cervinia (AO)',
      scrubSharedPlainText(pb.sg_row_cervinia, locale),
      `250 EUR (${lx.listRateBankWa}) · 300 EUR (${lx.online20Short}) · ${ui.vip} 1.000 / 1.200 EUR`,
      linkTag(capodannoEventPath('capodanno-super-g-cervinia', locale), tl.statusConfirmed, locale),
    ],
    [
      'The Box Courmayeur + Super G Plan Chécrouit',
      'Rue des Forges 5 & Plan Chécrouit · Courmayeur (AO)',
      scrubSharedPlainText(pb.sg_row_courmayeur, locale),
      `100 EUR (120 EUR ${lx.online20Short}) · ${ui.vip} 1.000 - 3.000 EUR`,
      linkTag(capodannoEventPath('capodanno-the-box-courmayeur', locale), tl.statusConfirmed, locale),
    ],
    [
      '55 Milano (La Dolce Vita)',
      'Sempione · Via Piero della Francesca 55',
      scrubSharedPlainText(ui.loftDolceVita, locale),
      `160 EUR (192 EUR) ${ui.gala} · 100 EUR (120 EUR) ${ui.buffet} · 30 - 50 EUR ${ui.club}`,
      linkTag(capodannoEventPath('capodanno-55-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'REPVBLIC Milano',
      'Repubblica · Piazza della Repubblica 12',
      `${genreLabel('house', 'House', locale)} · ${genreLabel('hip-hop', 'Hip-Hop', locale)} · ${genreLabel('commercial', 'Commercial', locale)}`,
      `45 EUR (${lx.listRateBankWa}) · 54 EUR (${lx.online20Short}) · ${ui.vip} 600 / 1.200 EUR`,
      linkTag(capodannoEventPath('capodanno-repvblic-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Gate Milano',
      'Isola / Scalo Farini · Via Valtellina 21',
      scrubSharedPlainText(ui.reggaetonArena, locale),
      `20 - 50 EUR (${lx.xceedOfficial}) · 24 - 60 EUR (${lx.online20Short}) · ${ui.vip} 500 - 600 EUR`,
      linkTag(capodannoEventPath('capodanno-gate-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Magazzini Generali Milano',
      'Ripamonti / Bocconi · Via Pietrasanta 16',
      scrubSharedPlainText(pb.tec_row_mag, locale),
      `30 EUR (36 EUR) ${ui.club} · 80 EUR (96 EUR) ${ui.buffet} · ${ui.vip} 300 - 900 EUR`,
      linkTag(capodannoEventPath('capodanno-magazzini-generali-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Tempio del Futuro Perduto',
      'Monumentale · Via Luigi Nono 9',
      scrubSharedPlainText(pb.tec_row_tempio, locale),
      `10 / 15 / 20 EUR (12 / 18 / 24 EUR ${lx.online20Short})`,
      linkTag(capodannoEventPath('capodanno-tempio-del-futuro-perduto', locale), tl.statusConfirmed, locale),
    ],
    [
      'MIB Milano (Piazza Affari)',
      'Duomo / Cordusio · Via Gaetano Negri 10',
      `${ui.gala} · ${ui.club}`,
      `160 EUR (192 EUR) ${ui.gala} · 70 EUR (84 EUR) ${ui.buffet} · 40 - 50 EUR ${ui.club}`,
      linkTag(capodannoEventPath('capodanno-mib-milano-piazza-affari', locale), tl.statusConfirmed, locale),
    ],
    [
      'Dazi Milano (Arco della Pace)',
      'Parco Sempione · Piazza Sempione 1',
      `${vt.daziGlass} · ${ui.gala} · ${ui.club}`,
      `160 EUR (192 EUR) ${ui.gala} · 40 - 50 EUR (48 - 60 EUR) ${ui.club}`,
      linkTag(capodannoEventPath('capodanno-dazi-milano-arco-della-pace', locale), tl.statusConfirmed, locale),
    ],
    [
      'Bischeri Milano',
      'Navigli / Darsena · Viale Gorizia 8',
      scrubSharedPlainText(ui.tuscanGala, locale),
      `140 EUR (168 EUR) ${ui.gala} · 40 EUR (48 EUR) ${ui.club}`,
      linkTag(capodannoEventPath('capodanno-bischeri-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Terme di Sirmione · Aquaria',
      'Sirmione · Piazza Giacobbe 7 (Lago di Garda)',
      vt.sirmioneNye,
      `198 EUR (${tl.statusConfirmed})`,
      linkTag(capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale), tl.statusConfirmed, locale),
    ],
  ];
  return makeTable([tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus], rows, locale, true);
}

function buildCleanClosedVenuesHtml(locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const lx = lex(locale);
  const principeUrl = venueUrl('principe-di-savoia-milano', locale);
  const rows: string[][] = [
    [
      'Ceresio 7 Pools & Restaurant',
      'Monumentale · Via Ceresio 7',
      lx.closed3112,
      tl.statusClosed,
    ],
    [
      'Terrazza Gallia · Excelsior Hotel Gallia',
      'Centrale · Piazza Duca d\'Aosta 9',
      lx.soldOut3112,
      linkTag(capodannoEventPath('capodanno-terrazza-gallia-excelsior-milano', locale), lx.soldOut3112, locale),
    ],
    [
      'Hotel Principe di Savoia',
      'Repubblica · Piazza della Repubblica 17',
      scrubSharedPlainText(ui.principeLastNight, locale),
      linkTag(principeUrl, tl.statusClosed, locale),
    ],
    [
      'Plastic Milano',
      'Ripamonti · Via Gargano 15',
      `${tl.statusClosed} 31/12/2026`,
      tl.statusClosed,
    ],
    [
      'Hollywood Rythmoteque',
      'Porta Garibaldi · Corso Como 15',
      `${tl.statusClosed} 31/12/2026`,
      tl.statusClosed,
    ],
    [
      'Fabrique Milano',
      'Mecenate · Via Gaudenzio Fantoli 9',
      `${tl.statusClosed} 31/12/2026`,
      linkTag(capodannoEventPath('capodanno-magazzini-generali-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'The Grace Club -> Pineta Milano',
      'Cenisio · Via Messina 38',
      'NYE PINETA 2027 · 160 EUR (192 EUR) / 40 EUR (48 EUR)',
      linkTag(capodannoEventPath('capodanno-pineta-milano', locale), tl.statusConfirmed, locale),
    ],
  ];
  return makeTable([tl.thVenue, tl.thDistrict, tl.thNye2027, tl.thStatus], rows, locale, true);
}

function buildTransitMetroParkingTable(locale: LocaleCode): string {
  const lx = lex(locale);
  const vt = vtLex(locale);
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const rows: string[][] = [
    [
      'M3 Turati / M3 Repubblica · Quadrilatero',
      'Philipp\'s Milano (Via Daniele Manin 21) · REPVBLIC (Piazza della Repubblica 12)',
      vt.trM3,
      linkTag(venueUrl('philipps-milano', locale), 'Philipp\'s Milano', locale),
    ],
    [
      'M5 Portello / M1-M5 Lotto · CityLife',
      `Voya Rooftop Milan (${vt.floor20} · 85 m · Viale Achille Papa 30)`,
      vt.trM5Portello,
      linkTag(venueUrl('voya-rooftop-milan', locale), 'Voya Rooftop Milan', locale),
    ],
    [
      'M1-M3 Duomo / Cordusio · Centro Storico',
      `The Dome Milano (${vt.floor7} · Via Giuseppe Mazzini 2) · MIB Milano (Via Gaetano Negri 10)`,
      vt.trDuomo,
      linkTag(venueUrl('the-dome-milano', locale), 'The Dome Milano', locale),
    ],
    [
      'M1-M2 Cadorna / M5 Domodossola · Parco Sempione',
      'Just Me Milano Torre Branca (Viale Camoens 2) · Dazi Milano · 55 Milano',
      vt.trCadorna,
      linkTag(venueUrl('just-me-milano', locale), 'Just Me Milano', locale),
    ],
    [
      'M5 Cenisio / M2-M5 Porta Garibaldi · Corso Como',
      'Pineta Milano (Via Messina 38) · Carlsberg ØL (Bastioni di Porta Nuova 9)',
      vt.trGaribaldi,
      linkTag(venueUrl('pineta-club-milano', locale), 'Pineta Milano', locale),
    ],
    [
      'Malpensa MXP · Linate LIN · Bergamo BGY',
      vt.trAirCorridors,
      vt.trAirTimes,
      linkTag(capodannoPath(locale), scrubSharedPlainText(ui.ancIntlGuide, locale), locale),
    ],
  ];
  return makeTable([lx.thRoute, lx.thVenue, lx.thNotes, lx.thBooking], rows, locale, true);
}

function buildSuperGOfficialClassicListiniTable(locale: LocaleCode): string {
  const lx = lex(locale);
  const pb = PARTNER_BOOST_20261207_LEX[locale] || PARTNER_BOOST_20261207_LEX.en;
  const copy = getSuperGListinoCopy35(locale);
  const venueOrder: Array<{ id: string; label: string; link: string }> = [
    {
      id: 'v-super-g-cortina',
      label: `${SUPER_G_VENUES[0]?.name || 'Super G Cortina'} · Rifugio Faloria (2.123 m)`,
      link: venueUrl('super-g-cortina', locale),
    },
    {
      id: 'v-super-g-campiglio',
      label: 'Super G Madonna di Campiglio & Zangola Club',
      link: venueUrl('super-g-campiglio', locale),
    },
    {
      id: 'v-super-g-courmayeur',
      label: 'Super G Courmayeur · Plan Chécrouit (1.700 m) & The Box',
      link: capodannoEventPath('capodanno-the-box-courmayeur', locale),
    },
    {
      id: 'v-super-g-cervinia',
      label: 'Super G Cervinia · Plan Torrette, Breuil-Cervinia (AO) (2.450 m)',
      link: venueUrl('super-g-cervinia', locale),
    },
  ];

  const rows: string[][] = [];
  for (const v of venueOrder) {
    const groups = SUPER_G_LISTINI[v.id] || [];
    for (const g of groups) {
      const groupTitle = copy.groups[g.key] || g.key;
      for (const cat of g.categories) {
        const catLocalized = superGCategoryName(cat.name, locale);
        const itemized = cat.items
          .map((item) => {
            const det = item.detail ? ` (${superGListinoDetailLabel(item.detail, copy)})` : '';
            const priceFormatted = String(item.price).replace('.', ',');
            return `${item.name}${det}: ${priceFormatted} EUR`;
          })
          .join(' · ');
        rows.push([
          linkTag(v.link, v.label, locale),
          `${groupTitle} · ${catLocalized}`,
          itemized,
          pb.sg_row_vip1000,
        ]);
      }
    }
  }

  return makeTable(
    [lx.thVenue, lx.thFormula, lx.thRates, lx.thBooking],
    rows,
    locale,
    false,
    true,
  );
}

// ============================================================================
// CLUSTER-SPECIFIC SECTION 1 TABLES (2 RICH TABLES PER GUIDE IN SECTION 1)
// ============================================================================

function buildG154Tables(locale: LocaleCode): [string, string] {
  const lx = lex(locale);
  const gc = lx.g154;
  const vt = vtLex(locale);
  const pb = PARTNER_BOOST_20261207_LEX[locale] || PARTNER_BOOST_20261207_LEX.en;
  const phNye = getPhilippsNyeContent(locale);
  const phMenuUi = getPhilippsMenuUi35(locale);
  const nyeHref = capodannoEventPath('capodanno-philipps-milano', locale);
  const clubHref = venueUrl('philipps-milano', locale);
  const g126Href = guideUrl('g-126', locale);

  const tiers = phNye.tiers;
  const galaMenu = phNye.menus?.[1];
  const galaCoursesSummary = galaMenu
    ? galaMenu.courses.map((c) => `${c.course}: ${c.dish}`).join(' · ')
    : tiers[2]?.details || '';

  const table1A = makeTable(
    [lx.thFormula, lx.thRates, lx.thSchedule, lx.thNotes, lx.thBooking],
    [
      [
        tiers[2]?.label || 'Dinner Placée Formula (20:00 / 20:45)',
        `350 EUR · 420 EUR (${lx.online20Short})`,
        '31/12/2026 · 20:00 / 20:45 · 21:30 Show · 00:00 - 05:00 (25+)',
        tiers[2]?.details || '',
        linkTag(nyeHref, gc.ancPrimary, locale),
      ],
      [
        tiers[1]?.label || 'Brindisi Formula (23:30)',
        `100 EUR · 120 EUR (${lx.online20Short})`,
        '31/12/2026 · 23:30 - 05:00 (25+)',
        tiers[1]?.details || '',
        linkTag(nyeHref, gc.ancPrimary, locale),
      ],
      [
        tiers[0]?.label || 'New Year Formula (00:30)',
        `70 EUR · 84 EUR (${lx.online20Short})`,
        '31/12/2026 · 00:30 - 05:00 (25+)',
        tiers[0]?.details || '',
        linkTag(nyeHref, gc.ancPrimary, locale),
      ],
      [
        tiers[3]?.label || 'Gran Gala Formula · Silver (2 pax)',
        `1.000 EUR · 1.200 EUR (${lx.online20Short})`,
        '31/12/2026 · 20:00 - 05:00 (2 pax)',
        tiers[3]?.details || '',
        linkTag(nyeHref, gc.ancPrimary, locale),
      ],
      [
        `${tiers[4]?.label || 'Gran Gala Gold'} · ${tiers[5]?.label || 'Gran Gala Platinum'}`,
        `1.500 / 2.500 EUR · 1.800 / 3.000 EUR (${lx.online20Short})`,
        '31/12/2026 · 20:00 - 05:00 (2 pax)',
        `${tiers[4]?.details || ''} ${tiers[5]?.details || ''}`.trim(),
        linkTag(nyeHref, gc.ancPrimary, locale),
      ],
      [
        `${tiers[6]?.label || 'Basic 4p'} · ${tiers[7]?.label || 'Premium 4p'} · ${tiers[8]?.label || 'Classic 8p'} · ${tiers[9]?.label || 'Deluxe 8p'}`,
        `1.000 / 1.500 / 2.000 / 3.000 EUR · 1.200 - 3.600 EUR (${lx.online20Short})`,
        '31/12/2026 · 00:30 - 05:00 (400 EUR+)',
        `${tiers[6]?.details || ''} ${tiers[9]?.details || ''}`.trim(),
        linkTag(nyeHref, gc.ancPrimary, locale),
      ],
      [
        `${tiers[10]?.label || 'VIP Stage 4p'} · ${tiers[11]?.label || 'VIP Stage 8p'}`,
        `5.000 / 10.000 EUR · 6.000 / 12.000 EUR (${lx.online20Short})`,
        '31/12/2026 · 00:30 - 05:00 (DJ Stage)',
        `${tiers[10]?.details || ''} ${tiers[11]?.details || ''}`.trim(),
        linkTag(nyeHref, gc.ancPrimary, locale),
      ],
      [
        pb.ph_row_reg_din,
        pb.ph_row_vip_tiers,
        '20:00 - 05:00 (25+)',
        phMenuUi.lead,
        `${linkTag(clubHref, gc.ancSecondary, locale)} · ${linkTag(g126Href, gc.ancTertiary, locale)}`,
      ],
    ],
    locale,
    true,
  );

  const table1B = makeTable(
    [lx.thCourse, lx.thDish, lx.thRates, lx.thBooking],
    [
      [
        galaMenu?.title || 'Dinner Placée · NYE 2027',
        `${galaCoursesSummary} · ${galaMenu?.beverages || ''}`,
        `350 EUR · 420 EUR (${lx.online20Short})`,
        linkTag(nyeHref, gc.ancPrimary, locale),
      ],
      [
        'Risotto 24K · Red Mazara · Wagyu Ravioli Essence',
        vt.phFirstCourses,
        '40 EUR · 45 EUR · 48 EUR',
        linkTag(clubHref, gc.ancSecondary, locale),
      ],
      [
        'Plateau Royal',
        vt.phPlateauRoyal,
        '240 EUR (12 - 15 EUR)',
        linkTag(clubHref, gc.ancSecondary, locale),
      ],
      [
        '50gr. Philipp\'s Golden Crunch · Samurai Katana Special',
        vt.phGoldenCrunch,
        '250 EUR · 210 EUR',
        linkTag(clubHref, gc.ancSecondary, locale),
      ],
      [
        '24K Tomahawk Extreme (x2) · Sukaru Ba Tokyo Drift Show',
        vt.phTomahawkSukaru,
        '600 EUR · 600 EUR',
        linkTag(clubHref, gc.ancSecondary, locale),
      ],
      [
        `The Pizza · Maddly In Love · ${phMenuUi.coverShowLabel}`,
        `${vt.phPizzaMaddly} · ${phMenuUi.coverRestLabel}: 10 EUR · ${phMenuUi.coverShowLabel}: 35 EUR · ${phMenuUi.waterLabel}: 10 EUR · ${phMenuUi.enhancementsLabel}: ${phMenuUi.enhancementsValue}`,
        '1.400 EUR · 10 / 35 EUR',
        `${linkTag(nyeHref, gc.ancPrimary, locale)} · ${linkTag(g126Href, gc.ancTertiary, locale)}`,
      ],
    ],
    locale,
    true,
  );

  return [table1A, table1B];
}

function buildG155Tables(locale: LocaleCode): [string, string] {
  const lx = lex(locale);
  const gc = lx.g155;
  const vt = vtLex(locale);
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const pb = PARTNER_BOOST_20261207_LEX[locale] || PARTNER_BOOST_20261207_LEX.en;
  const voyaNyeHref = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const voyaClubHref = venueUrl('voya-rooftop-milan', locale);
  const voyaXmasHref = christmasVoyaPath(locale);
  const domeClubHref = venueUrl('the-dome-milano', locale);
  const domeNyeHref = capodannoEventPath('capodanno-the-dome-milano', locale);
  const g87Href = guideUrl('g-87', locale);
  const catRooftopHref = capodannoCategoryPath('capodanno-rooftop-milano', locale);
  const daziClubHref = venueUrl('dazi-milano', locale);
  const galliaNyeHref = capodannoEventPath('capodanno-terrazza-gallia-excelsior-milano', locale);

  const table1A = makeTable(
    [lx.thVenue, lx.thFormula, lx.thRates, lx.thSchedule, lx.thBooking],
    [
      [
        `#1 Voya Rooftop Milan (${vt.floor20} · 85 m · Viale Achille Papa 30)`,
        pb.r87_row_voya,
        `300 EUR (${lx.listRateBankWa}) · 360 EUR (${lx.online20Short})`,
        '31/12/2026 · 20:00 - 05:00 · 21°C',
        `${linkTag(voyaNyeHref, gc.ancPrimary, locale)} · ${linkTag(voyaClubHref, gc.ancSecondary, locale)}`,
      ],
      [
        'Voya Rooftop Milan · Christmas in the Sky (25/12/2026)',
        pb.voy_row_xmas,
        `100 EUR (${lx.listRateBankWa}) · 120 EUR (${lx.online20Short})`,
        '25/12/2026 · 12:30 · 21°C',
        linkTag(voyaXmasHref, pb.voy_xmas_anc, locale),
      ],
      [
        'Voya Rooftop Milan · Skyline Sunset & Royal Aperitivo',
        pb.voy_row_sunset,
        lx.waQuote,
        '19:00 - 23:30 · 21°C',
        linkTag(voyaClubHref, gc.ancSecondary, locale),
      ],
      [
        `#2 The Dome Milano (${vt.floor7} · Via Giuseppe Mazzini 2 · Duomo)`,
        pb.r87_row_dome,
        `300 EUR (${lx.listRateBankWa}) · 360 EUR (${lx.online20Short})`,
        '31/12/2026 · 20:00 - 02:00 · M1/M3 Duomo',
        `${linkTag(domeClubHref, gc.ancTertiary, locale)} · ${linkTag(domeNyeHref, pb.r87_dome_anc, locale)}`,
      ],
      [
        'Dazi Milano · Arco della Pace (Piazza Sempione 1)',
        `${vt.daziGlass} · ${ui.gala} · ${ui.club}`,
        `160 EUR (192 EUR) ${ui.gala} · 40 - 50 EUR (48 - 60 EUR ${lx.online20Short})`,
        '31/12/2026 · 20:30 - 05:00 · Parco Sempione',
        linkTag(daziClubHref, 'Dazi Milano', locale),
      ],
      [
        'Terrazza Gallia · Excelsior Hotel Gallia (Piazza Duca d\'Aosta 9)',
        pb.r87_row_gallia,
        lx.soldOut3112,
        `31/12/2026: ${lx.soldOut3112}`,
        linkTag(galliaNyeHref, pb.r87_gallia_anc, locale),
      ],
      [
        'Ceresio 7 Pools & Restaurant (Via Ceresio 7 · Monumentale)',
        pb.r87_row_ceresio,
        lx.closed3112,
        `31/12/2026: ${lx.closed3112}`,
        `${linkTag(g87Href, pb.r87_disp, locale)} · ${linkTag(catRooftopHref, pb.r87_cat_anc, locale)}`,
      ],
    ],
    locale,
    true,
  );

  const table1B = makeTable(
    [lx.thVenue, lx.thCourse, lx.thDish, lx.thBooking],
    [
      [
        `Voya Rooftop Milan (${vt.floor20} · 85 m)`,
        vt.r155GlazingTitle,
        vt.r155GlazingDesc,
        linkTag(voyaNyeHref, gc.ancPrimary, locale),
      ],
      [
        'Voya Rooftop Milan (Portello M5)',
        vt.r155SkylineTitle,
        vt.r155SkylineDesc,
        linkTag(voyaClubHref, gc.ancSecondary, locale),
      ],
      [
        `The Dome Milano (${vt.floor7} · Via Mazzini 2)`,
        vt.r155DomeTitle,
        vt.r155DomeDesc,
        linkTag(domeClubHref, gc.ancTertiary, locale),
      ],
      [
        'Dazi Milano (Piazza Sempione 1)',
        vt.daziGlass,
        `${ui.gala} 160 EUR (192 EUR) · ${ui.club} 40 - 50 EUR (48 - 60 EUR ${lx.online20Short})`,
        linkTag(daziClubHref, 'Dazi Milano', locale),
      ],
      [
        'Voya Rooftop · Torre WJC & Piazza Gino Valle',
        vt.r155LogisticsTitle,
        vt.r155LogisticsDesc,
        `${linkTag(g87Href, pb.r87_disp, locale)} · ${linkTag(catRooftopHref, pb.r87_cat_anc, locale)}`,
      ],
      [
        'Terrazza Gallia & Ceresio 7 (31/12/2026)',
        `${lx.soldOut3112} · ${lx.closed3112}`,
        `${pb.r87_row_gallia} · ${pb.r87_row_ceresio}`,
        linkTag(voyaNyeHref, gc.ancPrimary, locale),
      ],
    ],
    locale,
    true,
  );

  return [table1A, table1B];
}

function buildG156Tables(locale: LocaleCode): [string, string] {
  const lx = lex(locale);
  const gc = lx.g156;
  const vt = vtLex(locale);
  const pb = PARTNER_BOOST_20261207_LEX[locale] || PARTNER_BOOST_20261207_LEX.en;
  const voyaNye = getVoyaNyeContent(locale);
  const voyaXmas = getChristmasVoyaContent(locale);
  const voyaNyeHref = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const voyaXmasHref = christmasVoyaPath(locale);
  const voyaClubHref = venueUrl('voya-rooftop-milan', locale);
  const g18Href = guideUrl('g-18', locale);

  const nyeMenu = voyaNye.menus?.[0];
  const nyeCourses = nyeMenu?.courses || [];
  const nyeBev = nyeMenu?.beverages || '';
  const xmasCoursesSummary = voyaXmas.courses.map((c) => `${c.course}: ${c.dish}`).join(' · ');

  const table1A = makeTable(
    [lx.thFormula, lx.thRates, lx.thSchedule, lx.thNotes, lx.thBooking],
    [
      [
        voyaNye.tiers[0]?.label || pb.voy_row_nye,
        `300 EUR (${lx.listRateBankWa}) · 360 EUR (${lx.online20Short})`,
        `31/12/2026 · 20:00 - 05:00 (${vt.floor20} · 85 m)`,
        voyaNye.tiers[0]?.details || nyeBev,
        linkTag(voyaNyeHref, gc.ancPrimary, locale),
      ],
      [
        `Christmas in the Sky · ${voyaXmas.priceCardTitle}`,
        `100 EUR (${lx.listRateBankWa}) · 120 EUR (${lx.online20Short})`,
        `25/12/2026 · 12:30 (${vt.floor20} · 85 m)`,
        voyaXmas.priceCardDetails,
        linkTag(voyaXmasHref, gc.ancSecondary, locale),
      ],
      [
        pb.voy_row_sunset,
        lx.waQuote,
        '19:00 - 23:30 · Viale Achille Papa 30 (M5 Portello)',
        vt.voyaSunsetNotes,
        linkTag(voyaClubHref, gc.ancTertiary, locale),
      ],
      [
        vt.voyaDinnerFormula,
        lx.waQuote,
        '19:00 - 23:30 · Viale Achille Papa 30 (M5 Portello)',
        vt.voyaDinnerNotes,
        `${linkTag(voyaClubHref, gc.ancTertiary, locale)} · ${linkTag(g18Href, pb.r87_voya_anc, locale)}`,
      ],
    ],
    locale,
    true,
  );

  const courseRows: string[][] = nyeCourses.map((c) => [
    `31/12 · ${c.course}`,
    c.dish,
    `20:00 - 05:00 · ${nyeBev}`,
    linkTag(voyaNyeHref, gc.ancPrimary, locale),
  ]);

  courseRows.push([
    'Christmas in the Sky · 25/12/2026 (12:30)',
    xmasCoursesSummary,
    `100 EUR (${lx.listRateBankWa}) · 120 EUR (${lx.online20Short}) · ${voyaXmas.beveragesIncluded}`,
    `${linkTag(voyaXmasHref, gc.ancSecondary, locale)} · ${linkTag(g18Href, pb.voy_xmas_anc, locale)}`,
  ]);

  const table1B = makeTable(
    [lx.thCourse, lx.thDish, lx.thNotes, lx.thBooking],
    courseRows,
    locale,
    true,
  );

  return [table1A, table1B];
}

function buildG157Tables(locale: LocaleCode): [string, string] {
  const lx = lex(locale);
  const gc = lx.g157;
  const vt = vtLex(locale);
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const pb = PARTNER_BOOST_20261207_LEX[locale] || PARTNER_BOOST_20261207_LEX.en;
  const jmMilano = getWhatsappVenueNyeContent('capodanno-justme-milano-torre-branca', locale);
  const jmGarda = getWhatsappVenueNyeContent('capodanno-justme-garda-lake', locale);
  const orth = getOrthodoxNyeJustMeContent(locale);

  const clubHref = venueUrl('just-me-milano', locale);
  const nyeMilanHref = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const nyeGardaHref = capodannoEventPath('capodanno-justme-garda-lake', locale);
  const orthodoxHref = orthodoxNyeJustMePath(locale);
  const g15Href = guideUrl('g-15', locale);
  const g147Href = guideUrl('g-147', locale);

  const gardaBuffetLabel = jmGarda?.tiers[1]?.label || ui.buffet;
  const gardaBuffetDetails = jmGarda?.tiers[1]?.details || '';
  const milanGalaMenuSummary =
    jmMilano?.menus?.[0]?.courses.map((c) => `${c.course}: ${c.dish}`).join(' · ') ||
    pb.jm_row_milano;

  const table1A = makeTable(
    [lx.thFormula, lx.thRates, lx.thSchedule, lx.thNotes, lx.thBooking],
    [
      [
        vt.jm77Aperitivo,
        `15 - 20 EUR (${lx.xceedOfficial})`,
        '19:30 - 22:30 (7/7) · Viale Luigi Camoens 2 (Torre Branca 108 m)',
        pb.jm_row_regular,
        `${linkTag(clubHref, gc.ancPrimary, locale)} · ${linkTag(g15Href, ui.ancJmGuide, locale)}`,
      ],
      [
        vt.jm77DinnerVip,
        `${ui.vip} 320 - 640 EUR (${lx.online20Short})`,
        '20:30 - 05:00 (7/7) · Parco Sempione',
        vt.jm77DomeNotes,
        linkTag(clubHref, gc.ancPrimary, locale),
      ],
      [
        jmMilano?.tiers[1]?.label || `${ui.gala} · Just Me Milano`,
        `300 EUR (${lx.listRateBankWa}) · 360 EUR (${lx.online20Short})`,
        '31/12/2026 · 19:30 Red Carpet · 20:00 - 05:30',
        jmMilano?.tiers[1]?.details || pb.jm_row_milano,
        linkTag(nyeMilanHref, gc.ancSecondary, locale),
      ],
      [
        `${jmMilano?.tiers[0]?.label || ui.club} · ${jmMilano?.tiers[2]?.label || ui.vip}`,
        `80 EUR (96 EUR ${lx.online20Short}) · ${ui.vip} 600 / 800 / 3.000 / 5.000 EUR`,
        '31/12/2026 · 23:30 - 05:30',
        `${jmMilano?.tiers[0]?.details || ''} ${jmMilano?.tiers[2]?.details || ''}`.trim(),
        linkTag(nyeMilanHref, gc.ancSecondary, locale),
      ],
      [
        jmGarda?.title || 'JustMe Garda Lake · Just Me in Rouge',
        `${ui.gala} 130 EUR (156 EUR) · ${gardaBuffetLabel} 70 EUR (84 EUR) · ${ui.club} 20 EUR (24 EUR ${lx.online20Short})`,
        '31/12/2026 · 20:30 - 05:00 · Via Lavagnone 13, Lonato / Desenzano',
        `${gardaBuffetDetails} · ${ui.vip} 440 - 2.000 EUR`,
        `${linkTag(nyeGardaHref, 'JustMe Garda Lake', locale)} · ${linkTag(g147Href, ui.ancLombardiaNye, locale)}`,
      ],
      [
        orth.h1,
        `Silver 60 EUR (72 EUR) · Gold 80 EUR (96 EUR) · ${ui.club} 20 EUR (24 EUR ${lx.online20Short})`,
        `13/01/2027 · 19:30 ${orth.silverMenuTitle} / ${orth.goldMenuTitle} · 23:30 - 05:00 ${ui.club}`,
        pb.jm_row_orthodox,
        linkTag(orthodoxHref, gc.ancTertiary, locale),
      ],
    ],
    locale,
    true,
  );

  const table1B = makeTable(
    [lx.thSchedule, lx.thCourse, lx.thDish, lx.thBooking],
    [
      [
        '19:30 - 05:00 (7/7)',
        vt.jm77Aperitivo,
        vt.jm77DomeNotes,
        `${linkTag(clubHref, gc.ancPrimary, locale)} · ${linkTag(g15Href, ui.ancJmGuide, locale)}`,
      ],
      [
        '31/12/2026 · 19:30 / 20:00',
        jmMilano?.menus?.[0]?.title || pb.jm_row_milano,
        milanGalaMenuSummary,
        linkTag(nyeMilanHref, gc.ancSecondary, locale),
      ],
      [
        '31/12/2026 · 23:30 - 05:30',
        jmMilano?.tiers[2]?.label || ui.vip,
        `${pb.jm_row_milano} · ${jmMilano?.tiers[2]?.details || ''}`,
        linkTag(nyeMilanHref, gc.ancSecondary, locale),
      ],
      [
        '31/12/2026 · 20:30 - 05:00 (Garda)',
        `JustMe Garda Lake · ${gardaBuffetLabel} (70 EUR / 84 EUR)`,
        `${pb.jm_row_garda} · ${gardaBuffetDetails}`,
        `${linkTag(nyeGardaHref, 'JustMe Garda Lake', locale)} · ${linkTag(g147Href, ui.ancLombardiaNye, locale)}`,
      ],
      [
        '13/01/2027 · 19:30 & 23:30',
        `${orth.silverMenuTitle} (60 EUR) · ${orth.goldMenuTitle} (80 EUR) · ${ui.club} (20 EUR)`,
        `${pb.jm_row_orthodox} · Xceed #251019`,
        linkTag(orthodoxHref, gc.ancTertiary, locale),
      ],
      [
        'Xceed & WhatsApp 24/7',
        lx.xceedOfficial,
        pb.jm_row_regular,
        linkTag(clubHref, gc.ancPrimary, locale),
      ],
    ],
    locale,
    true,
  );

  return [table1A, table1B];
}

function buildG158Tables(locale: LocaleCode): [string, string] {
  const lx = lex(locale);
  const gc = lx.g158;
  const vt = vtLex(locale);
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const pb = PARTNER_BOOST_20261207_LEX[locale] || PARTNER_BOOST_20261207_LEX.en;

  const nyeCourmayeur = capodannoEventPath('capodanno-the-box-courmayeur', locale);
  const nyeCervinia = capodannoEventPath('capodanno-super-g-cervinia', locale);
  const nyeCampiglio = capodannoEventPath('capodanno-super-g-madonna-di-campiglio', locale);
  const nyeZangola = capodannoEventPath('capodanno-zangola-club-madonna-di-campiglio', locale);
  const nyeCortina = capodannoEventPath('capodanno-super-g-cortina', locale);

  const alpineCat = capodannoCategoryPath('capodanno-terme-spa-baita-montagna', locale);
  const clubCervinia = venueUrl('super-g-cervinia', locale);
  const clubCampiglio = venueUrl('super-g-campiglio', locale);
  const clubZangola = venueUrl('zangola-madonna-di-campiglio', locale);
  const clubCortina = venueUrl('super-g-cortina', locale);
  const g153Href = guideUrl('g-153', locale);

  const table1A = makeTable(
    [lx.thVenue, lx.thRoute, lx.thRates, lx.thSchedule, lx.thBooking],
    [
      [
        'Super G Courmayeur (Plan Chécrouit 1.700 m) + The Box Courmayeur (Rue des Forges 5)',
        vt.rtCourmayeur,
        `100 EUR (120 EUR ${lx.online20Short}) · ${ui.vip} 2.000 - 3.000 EUR · 1.000 EUR (1.200 EUR)`,
        pb.sg_row_courmayeur,
        `${linkTag(nyeCourmayeur, gc.ancPrimary, locale)} · ${linkTag(alpineCat, pb.sg_cat_anc, locale)}`,
      ],
      [
        'Super G Cervinia · Plan Torrette, Breuil-Cervinia (AO) (2.450 m)',
        vt.rtCervinia,
        `250 EUR (${lx.listRateBankWa}) · 300 EUR (${lx.online20Short}) · 1.000 EUR (1.200 EUR)`,
        pb.sg_row_cervinia,
        `${linkTag(nyeCervinia, gc.ancSecondary, locale)} · ${linkTag(clubCervinia, 'Super G Cervinia', locale)}`,
      ],
      [
        'Super G Madonna di Campiglio · Pradalago / Piana di Nambino (1.750 m · TN)',
        vt.rtCampiglio,
        `300 EUR (${lx.listRateBankWa}) · 360 EUR (${lx.online20Short}) · 1.000 EUR (1.200 EUR)`,
        pb.sg_row_campiglio,
        `${linkTag(nyeCampiglio, pb.sg_campiglio_anc, locale)} · ${linkTag(clubCampiglio, 'Super G Campiglio', locale)}`,
      ],
      [
        'Zangola Club · Via Nambino 17, Madonna di Campiglio (TN)',
        vt.rtZangola,
        `100 EUR (120 EUR ${lx.online20Short}) · ${ui.vip} 2.000 EUR (2.400 EUR) · 1.000 EUR (1.200 EUR)`,
        pb.sg_row_zangola,
        `${linkTag(nyeZangola, pb.sg_zangola_anc, locale)} · ${linkTag(clubZangola, 'Zangola Club', locale)}`,
      ],
      [
        'Super G Cortina · Rifugio Faloria (2.123 m · 32043 Cortina d\'Ampezzo BL)',
        vt.rtCortina,
        `300 EUR (${lx.listRateBankWa}) · 360 EUR (${lx.online20Short}) · 1.000 EUR (1.200 EUR)`,
        pb.sg_row_cortina,
        `${linkTag(nyeCortina, gc.ancTertiary, locale)} · ${linkTag(clubCortina, pb.sg_club_cortina_anc, locale)}`,
      ],
      [
        pb.sg_disp,
        'Malpensa MXP · Linate LIN · Bergamo BGY · Venezia VCE',
        pb.sg_row_vip1000,
        'WhatsApp +39 351 912 7047 · concierge@nightlifemilan.com',
        linkTag(g153Href, pb.sg_title, locale),
      ],
    ],
    locale,
    true,
  );

  const table1B = buildSuperGOfficialClassicListiniTable(locale);
  return [table1A, table1B];
}

// ============================================================================
// CLUSTER FIRST PARAGRAPH WITH CANONICAL 0-HOP LINKS (design_draft.md §2.2)
// ============================================================================

function buildClusterLeadParagraph(id: Vertical5ClusterGuideId, locale: LocaleCode): string {
  const gc = guideCopy(id, locale);
  const pb = PARTNER_BOOST_20261207_LEX[locale] || PARTNER_BOOST_20261207_LEX.en;
  if (id === 'g-154') {
    const p1 = linkTag(capodannoEventPath('capodanno-philipps-milano', locale), gc.ancPrimary, locale);
    const p2 = linkTag(venueUrl('philipps-milano', locale), gc.ancSecondary, locale);
    const p3 = linkTag(guideUrl('g-126', locale), gc.ancTertiary, locale);
    return `<p>${escapeHtml(gc.p1_pre, locale)} ${p1}${escapeHtml(gc.p1_mid, locale)} ${p2} · ${p3}${escapeHtml(gc.p1_post, locale)}</p>`;
  }
  if (id === 'g-155') {
    const p1 = linkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), gc.ancPrimary, locale);
    const voyaClub = linkTag(venueUrl('voya-rooftop-milan', locale), 'Voya Rooftop Milan', locale);
    const domeClub = linkTag(venueUrl('the-dome-milano', locale), gc.ancSecondary, locale);
    const g87 = linkTag(guideUrl('g-87', locale), gc.ancTertiary, locale);
    const catRoof = linkTag(capodannoCategoryPath('capodanno-rooftop-milano', locale), pb.r87_cat_anc, locale);
    return `<p>${escapeHtml(gc.p1_pre, locale)} ${p1} (${voyaClub})${escapeHtml(gc.p1_mid, locale)} ${domeClub} · ${g87} · ${catRoof}${escapeHtml(gc.p1_post, locale)}</p>`;
  }
  if (id === 'g-156') {
    const p1 = linkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), gc.ancPrimary, locale);
    const p2 = linkTag(christmasVoyaPath(locale), gc.ancSecondary, locale);
    const p3 = linkTag(venueUrl('voya-rooftop-milan', locale), gc.ancTertiary, locale);
    const g18 = linkTag(guideUrl('g-18', locale), pb.r87_voya_anc, locale);
    return `<p>${escapeHtml(gc.p1_pre, locale)} ${p1}${escapeHtml(gc.p1_mid, locale)} ${p2} · ${p3} · ${g18}${escapeHtml(gc.p1_post, locale)}</p>`;
  }
  if (id === 'g-157') {
    const club = linkTag(venueUrl('just-me-milano', locale), gc.ancPrimary, locale);
    const nyeM = linkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), gc.ancSecondary, locale);
    const nyeG = linkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), 'JustMe Garda Lake', locale);
    const orth = linkTag(orthodoxNyeJustMePath(locale), gc.ancTertiary, locale);
    const g15 = linkTag(guideUrl('g-15', locale), 'Just Me Sempione', locale);
    const g147 = linkTag(guideUrl('g-147', locale), 'JustMe Garda', locale);
    return `<p>${escapeHtml(gc.p1_pre, locale)} ${club} (${nyeM} · ${nyeG})${escapeHtml(gc.p1_mid, locale)} ${orth} · ${g15} · ${g147}${escapeHtml(gc.p1_post, locale)}</p>`;
  }
  // g-158
  const nyeCour = linkTag(capodannoEventPath('capodanno-the-box-courmayeur', locale), gc.ancPrimary, locale);
  const nyeCerv = linkTag(capodannoEventPath('capodanno-super-g-cervinia', locale), gc.ancSecondary, locale);
  const nyeCamp = linkTag(capodannoEventPath('capodanno-super-g-madonna-di-campiglio', locale), pb.sg_campiglio_anc, locale);
  const nyeZang = linkTag(capodannoEventPath('capodanno-zangola-club-madonna-di-campiglio', locale), pb.sg_zangola_anc, locale);
  const nyeCort = linkTag(capodannoEventPath('capodanno-super-g-cortina', locale), gc.ancTertiary, locale);
  const vAlpineCat = linkTag(capodannoCategoryPath('capodanno-terme-spa-baita-montagna', locale), pb.sg_cat_anc, locale);
  const vCerv = linkTag(venueUrl('super-g-cervinia', locale), 'Super G Cervinia', locale);
  const vCamp = linkTag(venueUrl('super-g-campiglio', locale), 'Super G Campiglio', locale);
  const vZang = linkTag(venueUrl('zangola-madonna-di-campiglio', locale), 'Zangola Club', locale);
  const vCort = linkTag(venueUrl('super-g-cortina', locale), pb.sg_club_cortina_anc, locale);
  const g153 = linkTag(guideUrl('g-153', locale), pb.sg_disp, locale);
  return `<p>${escapeHtml(gc.p1_pre, locale)} ${nyeCour} (${vAlpineCat}) · ${nyeCerv} (${vCerv})${escapeHtml(gc.p1_mid, locale)} ${nyeCamp} (${vCamp}) · ${nyeZang} (${vZang}) · ${nyeCort} (${vCort}) · ${g153}${escapeHtml(gc.p1_post, locale)}</p>`;
}

// ============================================================================
// SECTIONS 4, 5, 6 & 6 FAQs (CONTEXTUALIZED PER GUIDE FOR 0% GATE 16c OVERLAP)
// ============================================================================

function buildSharedVerticalSections(
  id: Vertical5ClusterGuideId,
  locale: LocaleCode,
): [
  { heading: string; content: string },
  { heading: string; content: string },
  { heading: string; content: string },
] {
  const gc = guideCopy(id, locale);
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const lx22 = GSC_BATCH_20261122_LEX[locale] || GSC_BATCH_20261122_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tp = TERME_PILLAR_35[locale] || TERME_PILLAR_35.en;
  const ctxPrefix = `${gc.focus} (${gc.disp}):`;

  const fiftyFiveClean = scrubSharedPlainText(
    lx22.winter_rep || cp.gattopardoCitylife.fiftyFiveRepvblicDetail,
    locale,
  );
  const sempioneClean = scrubSharedPlainText(cp.intro[0], locale);
  const justMeClean = scrubSharedPlainText(cp.sempioneBreraComo.justMeLead, locale);
  const pinetaClean = scrubSharedPlainText(cp.sempioneBreraComo.pinetaClubLead, locale);
  const corsoComoClean = scrubSharedPlainText(cp.sempioneBreraComo.corsoComoLead, locale);
  const navigliClean = scrubSharedPlainText(cp.reggaetonNavigliSanSiro.navigliEastDetail, locale);
  const gateClean = scrubSharedPlainText(cp.reggaetonNavigliSanSiro.gateAriaDetail, locale);
  const gardaClean = scrubSharedPlainText(cp.reggaetonNavigliSanSiro.gardaTomDetail, locale);
  const dressClean = scrubSharedPlainText(cp.doorPolicyAndClosed.dressCodeDetail, locale);
  const maleClean = scrubSharedPlainText(cp.doorPolicyAndClosed.allMaleBottleDetail, locale);
  const closedClean = scrubSharedPlainText(cp.doorPolicyAndClosed.closedAlertDetail, locale);
  const feeClean = scrubSharedPlainText(ui.s6FeeProtocol, locale);
  const transitClean = scrubSharedPlainText(cp.conciergeAndTransit.metroParkingDetail, locale);
  const sirmioneClean = scrubSharedPlainText(tp.sirmione.overview, locale);

  const zoneFooterLinks = `<p>${escapeHtml(ctxPrefix, locale)} ${linkTag(zoneUrl('citylife-portello', locale), zoneLabel('citylife-portello', 'CityLife & Portello', locale), locale)} · ${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(zoneUrl('corso-como-garibaldi', locale), zoneLabel('corso-como-garibaldi', 'Corso Como & Porta Garibaldi', locale), locale)} · ${linkTag(zoneUrl('duomo-san-babila', locale), zoneLabel('duomo-san-babila', 'Duomo & San Babila', locale), locale)} · ${linkTag(genreUrl('house', locale), genreLabel('house', 'House', locale), locale)} · ${linkTag(hubUrl('/vip-tables', locale), scrubSharedPlainText(ui.ancVipTables, locale), locale)} · ${linkTag(hubUrl('/vip-concierge', locale), scrubSharedPlainText(ui.ancVipConcierge, locale), locale)}.</p>`;

  const s4Content = `<h3>${escapeHtml(scrubSharedPlainText(cp.h3[3], locale), locale)}</h3>
<p>${escapeHtml(`${ctxPrefix} ${scrubSharedPlainText(ui.leadSempione, locale)}`, locale)} ${escapeHtml(sempioneClean, locale)} ${escapeHtml(justMeClean, locale)}</p>
<h3>${escapeHtml(scrubSharedPlainText(cp.h3[4], locale), locale)}</h3>
<p>${escapeHtml(`${ctxPrefix} ${scrubSharedPlainText(ui.leadGaribaldi, locale)}`, locale)} ${escapeHtml(pinetaClean, locale)} ${escapeHtml(corsoComoClean, locale)} ${escapeHtml(fiftyFiveClean, locale)}</p>
<h3>${escapeHtml(scrubSharedPlainText(cp.h3[9], locale), locale)}</h3>
<p>${escapeHtml(`${ctxPrefix} ${scrubSharedPlainText(ui.leadNavigli, locale)}`, locale)} ${escapeHtml(navigliClean, locale)} ${escapeHtml(gateClean, locale)} ${escapeHtml(gardaClean, locale)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.sempioneBreraComo.bullets.map((b) => `<li>${escapeHtml(scrubSharedPlainText(b, locale), locale)}</li>`).join('\n')}
</ul>
${zoneFooterLinks}`;

  const s5Content = `<h3>${escapeHtml(scrubSharedPlainText(cp.h3[12], locale), locale)}</h3>
<p>${escapeHtml(`${ctxPrefix} ${scrubSharedPlainText(ui.leadDress, locale)}`, locale)} ${escapeHtml(dressClean, locale)}</p>
<h3>${escapeHtml(scrubSharedPlainText(cp.h3[13], locale), locale)}</h3>
<p>${escapeHtml(`${ctxPrefix} ${scrubSharedPlainText(ui.leadMale, locale)}`, locale)} ${escapeHtml(maleClean, locale)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.doorPolicyAndClosed.checklist.map((c) => `<li>${escapeHtml(scrubSharedPlainText(c, locale), locale)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(scrubSharedPlainText(cp.h3[14], locale), locale)}</h3>
<p>${escapeHtml(`${ctxPrefix} ${scrubSharedPlainText(ui.leadClosed, locale)}`, locale)} ${escapeHtml(closedClean, locale)}</p>
${buildCleanClosedVenuesHtml(locale)}`;

  const primaryFooterHref =
    id === 'g-154'
      ? capodannoEventPath('capodanno-philipps-milano', locale)
      : id === 'g-155' || id === 'g-156'
        ? capodannoEventPath('capodanno-voya-rooftop-milano', locale)
        : id === 'g-157'
          ? capodannoEventPath('capodanno-justme-milano-torre-branca', locale)
          : capodannoEventPath('capodanno-super-g-cortina', locale);

  const secondaryFooterHref =
    id === 'g-154'
      ? venueUrl('philipps-milano', locale)
      : id === 'g-155'
        ? venueUrl('the-dome-milano', locale)
        : id === 'g-156'
          ? christmasVoyaPath(locale)
          : id === 'g-157'
            ? orthodoxNyeJustMePath(locale)
            : capodannoEventPath('capodanno-super-g-cervinia', locale);

  const footerCta = `<p>${escapeHtml(ctxPrefix, locale)} ${linkTag(primaryFooterHref, gc.ancPrimary, locale)} · ${linkTag(secondaryFooterHref, gc.ancSecondary, locale)} · <a href="${WA_LINK}" class="underline decoration-current/55 underline-offset-4">${escapeHtml(scrubSharedPlainText(cp.conciergeAndTransit.whatsappCta, locale), locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;

  const s6Content = `<h3>${escapeHtml(scrubSharedPlainText(cp.h3[15], locale), locale)}</h3>
<p>${escapeHtml(`${ctxPrefix} ${scrubSharedPlainText(ui.leadConcierge, locale)}`, locale)} ${escapeHtml(feeClean, locale)}</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${cp.conciergeAndTransit.steps.map((st) => `<li>${escapeHtml(scrubSharedPlainText(st, locale), locale)}</li>`).join('\n')}
</ol>
<h3>${escapeHtml(scrubSharedPlainText(cp.h3[16], locale), locale)}</h3>
<p>${escapeHtml(`${ctxPrefix} ${scrubSharedPlainText(ui.leadTransit, locale)}`, locale)} ${escapeHtml(transitClean, locale)}</p>
${buildTransitMetroParkingTable(locale)}
<h3>${escapeHtml(scrubSharedPlainText(tp.h3[1], locale), locale)}</h3>
<p>${escapeHtml(`${ctxPrefix} ${scrubSharedPlainText(ui.leadTerme, locale)}`, locale)} ${escapeHtml(sirmioneClean, locale)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${[...cp.overview.highlights, ...cp.reggaetonNavigliSanSiro.bullets].map((th: string) => `<li>${escapeHtml(scrubSharedPlainText(th, locale), locale)}</li>`).join('\n')}
</ul>
${footerCta}`;

  return [
    { heading: sanitizeVerticalText(scrubSharedPlainText(cp.h2[1], locale), locale), content: s4Content },
    { heading: sanitizeVerticalText(scrubSharedPlainText(cp.h2[4], locale), locale), content: s5Content },
    { heading: sanitizeVerticalText(scrubSharedPlainText(cp.h2[5], locale), locale), content: s6Content },
  ];
}

function composeSixVerticalFaqs(
  id: Vertical5ClusterGuideId,
  locale: LocaleCode,
): Array<{ question: string; answer: string }> {
  const gc = guideCopy(id, locale);
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;

  const customPairs: Array<[string, string]> = [
    [gc.faq1_q, gc.faq1_a],
    [gc.faq2_q, gc.faq2_a],
    [gc.faq3_q, gc.faq3_a],
  ];

  const fallbackPairs = cp.faqs
    .filter(
      ([q, a]) =>
        !/gattopardo|radio\s*rooftop|terrazza\s*(?:duomo\s*)?21|ma\.re|roberto\s*cavalli/i.test(
          `${q} ${a}`,
        ),
    )
    .map(([q, a]): [string, string] => [
      `${gc.disp} · ${scrubSharedPlainText(q, locale)}`,
      `${gc.focus}: ${scrubSharedPlainText(a.replace(/300\s*EUR/g, `300 EUR (360 EUR ${ui.online})`), locale)}`,
    ]);

  return [...customPairs, ...fallbackPairs].slice(0, 6).map(([q, a]) => ({
    question: sanitizeVerticalText(q, locale),
    answer: sanitizeVerticalText(a, locale),
  }));
}

interface RenderedVerticalGuide {
  title: string;
  excerpt: string;
  sections: Array<{ heading: string; content: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

const VERTICAL_RENDER_CACHE = new Map<string, RenderedVerticalGuide>();

function renderVerticalClusterGuide(
  id: Vertical5ClusterGuideId,
  locale: LocaleCode,
): RenderedVerticalGuide {
  const cacheKey = `${id}:${locale}`;
  const hit = VERTICAL_RENDER_CACHE.get(cacheKey);
  if (hit) return hit;

  const gc = guideCopy(id, locale);
  const [table1A, table1B] =
    id === 'g-154'
      ? buildG154Tables(locale)
      : id === 'g-155'
        ? buildG155Tables(locale)
        : id === 'g-156'
          ? buildG156Tables(locale)
          : id === 'g-157'
            ? buildG157Tables(locale)
            : buildG158Tables(locale);

  const leadP = buildClusterLeadParagraph(id, locale);
  const sec1Content = `<h3>${escapeHtml(gc.h3_1a, locale)}</h3>
${leadP}
<p>${escapeHtml(gc.p1_extra, locale)}</p>
<h3>${escapeHtml(gc.h3_1b, locale)}</h3>
${table1A}
<h3>${escapeHtml(gc.h3_1c, locale)}</h3>
${table1B}`;

  const sec2Content = `<h3>${escapeHtml(gc.h3_2a, locale)}</h3>
<p>${escapeHtml(gc.p2_a, locale)}</p>
<h3>${escapeHtml(gc.h3_2b, locale)}</h3>
<p>${escapeHtml(gc.p2_b, locale)}</p>
<h3>${escapeHtml(gc.h3_2c, locale)}</h3>
<p>${escapeHtml(gc.p2_c, locale)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${gc.bullets2.map((b) => `<li>${escapeHtml(b, locale)}</li>`).join('\n')}
</ul>`;

  const sec3Content = `<h3>${escapeHtml(gc.h3_3a, locale)}</h3>
<p>${escapeHtml(gc.p3_a, locale)}</p>
<h3>${escapeHtml(gc.h3_3b, locale)}</h3>
<p>${escapeHtml(gc.p3_b, locale)}</p>
<h3>${escapeHtml(gc.h3_3c, locale)}</h3>
${buildCleanPartnerMatrixTable(locale)}`;

  const [sec4, sec5, sec6] = buildSharedVerticalSections(id, locale);

  const rendered: RenderedVerticalGuide = {
    title: sanitizeVerticalText(gc.title, locale),
    excerpt: sanitizeVerticalText(gc.exc, locale),
    sections: [
      { heading: sanitizeVerticalText(gc.h2_1, locale), content: sec1Content },
      { heading: sanitizeVerticalText(gc.h2_2, locale), content: sec2Content },
      { heading: sanitizeVerticalText(gc.h2_3, locale), content: sec3Content },
      sec4,
      sec5,
      sec6,
    ],
    faqs: composeSixVerticalFaqs(id, locale),
  };

  VERTICAL_RENDER_CACHE.set(cacheKey, rendered);
  return rendered;
}

function buildVerticalGuideObject(id: Vertical5ClusterGuideId): Guide {
  const sections: GuideSection[] = [0, 1, 2, 3, 4, 5].map((idx) => ({
    id: `${id}-sec-${idx + 1}`,
    heading: createLazyLocalizedString((loc) => renderVerticalClusterGuide(id, loc).sections[idx].heading),
    content: createLazyLocalizedString((loc) => renderVerticalClusterGuide(id, loc).sections[idx].content),
  }));

  const faqs: FAQ[] = [0, 1, 2, 3, 4, 5].map((idx) => ({
    question: createLazyLocalizedString((loc) => renderVerticalClusterGuide(id, loc).faqs[idx].question),
    answer: createLazyLocalizedString((loc) => renderVerticalClusterGuide(id, loc).faqs[idx].answer),
  }));

  return {
    id,
    slugs: createDynamicVerticalSlugs(id),
    title: createLazyLocalizedString((loc) => renderVerticalClusterGuide(id, loc).title),
    excerpt: createLazyLocalizedString((loc) => renderVerticalClusterGuide(id, loc).excerpt),
    author: 'Nightlife Milan Editorial & Concierge Desk',
    datePublished: '2026-12-07',
    dateModified: '2026-12-07',
    image: CLUSTER_HERO_IMAGES[id],
    relatedGenres: CLUSTER_RELATED_GENRES[id],
    sections,
    faqs,
  };
}

export function applyVertical5Clusters20261207(guides: Guide[]): void {
  const tagged = guides as unknown as Record<symbol, boolean>;
  if (tagged[VERTICAL_APPLIED_FLAG]) return;
  tagged[VERTICAL_APPLIED_FLAG] = true;

  for (const id of VERTICAL_GUIDE_IDS) {
    const built = buildVerticalGuideObject(id);
    const existingIdx = guides.findIndex((g) => g.id === id);
    if (existingIdx >= 0) {
      guides[existingIdx] = built;
    } else {
      guides.push(built);
    }
  }
}
