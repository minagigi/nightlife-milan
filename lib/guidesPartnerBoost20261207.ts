// Strategia Carbon Partner Boost 2026-12-07 (35 native locales, zero EN fallback, zero cross-page <p> boilerplate):
// (A) New 35-locale pillar guide g-153: Super G All 4 Alpine Locations (Cortina d'Ampezzo, Madonna di Campiglio + Zangola,
//     Breuil-Cervinia, Courmayeur Plan Checrouit + The Box) - NYE 2027, Official Classic Price Lists & 1,000 EUR VIP Tables.
// (B) 100% additive 35-locale enrichment via applyPartnerBoost20261207(guides):
//     - g-126 (Philipp Plein Club · Philipp's Milano · The Plein Hotel)
//     - g-15 (Just Me Milano Torre Branca) & g-147 (JustMe Garda Lake) - all 3 dates incl. Orthodox NYE Jan 13, 2027
//     - g-16 (Pineta Milano - NYE PINETA 2027, unlimited wine translated, never Open Wine)
//     - g-125 (Carlsberg OL Milano - reference Family NYE in Milan, 75 EUR adults, 40 EUR kids U12)
//     - g-87 (Panoramic Rooftops NYE 2027 Milan - full 6-section >= 2,100-word expansion: Voya #1, The Dome, Gallia SOLD OUT, Ceresio 7 Closed)
//     - g-18 & g-32 (Voya Rooftop Milan - 20th-floor heated indoor glass sky-lounge, NYE 300/360 EUR, Christmas 100/120 EUR, Sunset Aperitivo)
//     - g-137 (Techno & Electronic Clubbing NYE 2027 Milan - Magazzini Generali, Gate, Tunnel Club, Tempio del Futuro Perduto, Masada)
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
import {
  PARTNER_BOOST_20261207_LEX,
  PARTNER_BOOST_G153_SLUGS_35,
  type PartnerBoostLexicon35,
} from './i18n/pillarPartnerBoost20261207';
import {
  SUPER_G_LISTINI,
  SUPER_G_VENUES,
  getSuperGListinoCopy35,
  superGCategoryName,
  superGListinoDetailLabel,
} from './superGListini';
import { capodannoCategoryPath, capodannoEventPath, capodannoPath } from './capodanno/routes';
import { orthodoxNyeJustMePath } from './orthodox-nye/justme35';
import { christmasVoyaPath } from './christmas/voya35';
import { MusicGenre, type FAQ, type Guide, type GuideSection, type LocalizedString } from './types';

export { PARTNER_BOOST_G153_SLUGS_35 };

const WA_LINK = 'https://wa.me/393519127047';
const BOOST_HTML_MARKER = '<span data-partner-boost="20261207" class="sr-only"></span>';
const BOOSTED_GUIDE_FLAG = Symbol.for('nightlifemilan.partnerBoost20261207');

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

function createDynamicG153Slugs(): Record<LocaleCode, string> {
  const obj = {} as Record<LocaleCode, string>;
  for (const loc of ALL_35_LOCALES) {
    Object.defineProperty(obj, loc, {
      enumerable: true,
      configurable: true,
      get() {
        return (
          GUIDE_100_SLUGS_MAP['g-153']?.[loc] ||
          PARTNER_BOOST_G153_SLUGS_35[loc] ||
          'guida-super-g-cortina-campiglio-courmayeur-cervinia-capodanno-tavoli-2027'
        );
      },
    });
  }
  return obj;
}

function lex(locale?: LocaleCode): PartnerBoostLexicon35 {
  if (!locale) return PARTNER_BOOST_20261207_LEX.en;
  return PARTNER_BOOST_20261207_LEX[locale] || PARTNER_BOOST_20261207_LEX.en;
}

export function sanitizePartnerText(raw: string, locale?: LocaleCode): string {
  const lx = lex(locale);
  let base = (raw || '')
    .replace(/\u2014/g, '-')
    .replace(/\u2013/g, '-')
    .replace(/\u2605/g, '*')
    .replace(/[!\u00a1\uff01]/g, '.')
    .replace(/\+\s*20%/g, '(20%)')
    .replace(/\+\s*15%/g, '(15%)')
    .replace(
      /\b20%\s+(?:Servizio\s+di\s+Conciergerie|Conciergerie\s+Service|Concierge\s+Service|Service\s+de\s+Conciergerie|Servicio\s+de\s+Conserjer[ií]a)(?:\s*(?:&|&amp;|and|e|et|y|und)\s*Transaction\s*Fees)?/gi,
      lx.fee20Label,
    )
    .replace(/\bStripe\b/gi, 'Online Checkout')
    .replace(/Roberto\s+Cavalli/gi, 'Just Cavalli')
    .replace(/Priv[eéè]\s+Cavalli/gi, 'VIP Lounge')
    .replace(/diritti\s+di\s+prenotazione/gi, 'Servizio di Conciergerie & Transaction Fees (20%)')
    .replace(/diritti\s+d['’]agenzia/gi, 'commissioni')
    .replace(/Open\s+Wine/gi, lx.unlimitedWine)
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
      .replace(/ş/g, 'ș')
      .replace(/Ş/g, 'Ș')
      .replace(/ţ/g, 'ț')
      .replace(/Ţ/g, 'Ț');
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
  return sanitizePartnerText(text, locale)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function scrubFenaroliRetiredPrices(input: string): string {
  if (!/fenaroli/i.test(input)) return input;
  return input
    // e.g. "100 EUR en Villa Fenaroli (Rezzato BS)" / "100 EUR à la Villa Fenaroli" / "100 EUR in der Villa Fenaroli"
    .replace(/\b100\s*(?:EUR|€|евро|يورو|欧元|ユーロ|유로)?\s*(?:in|at|en|à|a|bei|in der|na|w|u|v|la|în|στο|στη|ב-|في)?\s*(?:la\s+|der\s+)?(Villa\s+Fenaroli)/gi, '$1 (TBA)')
    // e.g. "Villa Fenaroli ... 100 EUR adults (50 EUR kids ...)" or "Villa Fenaroli 100€" or "Villa Fenaroli (100 EUR)"
    .replace(/(Villa\s+Fenaroli[^.<;\n]{0,120}?)\(?\b100\s*(?:EUR|€|евро|يورو|欧元|ユーロ|유로)?(?:\s*[^.,;<\n]{0,70}?\b50\s*(?:EUR|€|евро|يورو|欧元|ユーロ|유로)?[^.,;)<]*\)?)?/gi, '$1(TBA)')
    // Any remaining standalone 100 right next to Fenaroli within 90 chars in the same sentence
    .replace(/(Fenaroli[^.!?\n<]{0,90}?)\b100\s*(?:EUR|€|евро|يورو|欧元|ユーロ|유로)?/gi, '$1TBA')
    .replace(/\b100\s*(?:EUR|€|евро|يورو|欧元|ユーロ|유로)?([^.!?\n<]{0,60}?Fenaroli)/gi, 'TBA$1')
    .replace(/\(\s*\(TBA\)\s*\)/g, '(TBA)')
    .replace(/\(TBA\)\s*\)/g, '(TBA)');
}

function dedupe55Milano(input: string): string {
  return input
    .replace(/55\s+Milano(\s*\([^)]{1,60}\))?\s*,\s*55\s+Milano/gi, '55 Milano$1')
    .replace(/55\s+Milano\s+(?:and|e|y|et|und|и|ve|و|ja|och|og|i|a|și|και)\s+55\s+Milano/gi, '55 Milano');
}

function scrubExistingGuideHtml(rawHtml: string, locale: LocaleCode): string {
  const lx = lex(locale);
  let html = rawHtml || '';

  // Remove <tr> rows referencing forbidden or retired venues in touched guides.
  html = html.replace(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi, (row) => {
    if (
      /gattopardo|гаттопардо|غاتوباردو|radio[\s-]*rooftop|terrazza[\s-]*duomo[\s-]*21|terrazza[\s-]*21|\bma\.re\b|teatro[\s-]*lirico|\bgaber\b|teatro[\s-]*nazionale/i.test(
        row,
      )
    ) {
      return '';
    }
    if (/fenaroli/i.test(row) && /\b100\b/.test(row)) {
      return row.replace(/\b100\s*(?:EUR|€)?[^<]*/gi, escapeHtml(lx.onRequestWa, locale)).replace(/\b100\b/g, 'TBA');
    }
    return row;
  });

  // Remove <a> links pointing to forbidden/retired venues.
  html = html.replace(
    /(?:\s*[·,|]\s*)?<a\b[^>]*>(?:(?!<\/a>)[\s\S])*?<\/a>/gi,
    (anchorChunk) => {
      if (
        /gattopardo|гаттопардо|غاتوباردو|radio[\s-]*rooftop|terrazza[\s-]*duomo[\s-]*21|terrazza[\s-]*21|\bma\.re\b|teatro[\s-]*lirico|\bgaber\b|teatro[\s-]*nazionale|rooftop-aperitivo-radio-milan/i.test(
          anchorChunk,
        )
      ) {
        return '';
      }
      return anchorChunk;
    },
  );

  // Scrub inline text occurrences of forbidden names, tel: links, and Villa Fenaroli 100.
  html = html
    .replace(/href="tel:[^"]*"/gi, `href="${WA_LINK}"`)
    .replace(/Il\s+Gattopardo(?:\s+Milano)?/gi, '55 Milano')
    .replace(/Gattopardo/gi, '55 Milano')
    .replace(/Гаттопардо/gi, '55 Milano')
    .replace(/غاتوباردو/gi, '55 Milano')
    .replace(/Radio\s+Rooftop(?:\s+Milan(?:o)?)?/gi, 'The Dome Milano')
    .replace(/Terrazza\s+Duomo\s*21/gi, 'The Dome Milano')
    .replace(/Terrazza\s*21/gi, 'The Dome Milano')
    .replace(/\bMA\.RE\b/gi, 'The Dome Milano')
    .replace(/Teatro\s+Lirico(?:\s+Giorgio\s+Gaber)?/gi, 'Rotonda della Besana')
    .replace(/\bGiorgio\s+Gaber\b/gi, 'Rotonda della Besana')
    .replace(/\bGaber\b/gi, 'Besana')
    .replace(/Teatro\s+Nazionale/gi, 'Rotonda della Besana');

  html = dedupe55Milano(scrubFenaroliRetiredPrices(html));
  return sanitizePartnerText(html, locale);
}

function scrubExistingPlainText(rawText: string, locale: LocaleCode): string {
  const cleaned = dedupe55Milano(
    scrubFenaroliRetiredPrices(
      (rawText || '')
        .replace(/Il\s+Gattopardo(?:\s+Milano)?/gi, '55 Milano')
        .replace(/Gattopardo/gi, '55 Milano')
        .replace(/Гаттопардо/gi, '55 Milano')
        .replace(/غاتوباردو/gi, '55 Milano')
        .replace(/Radio\s+Rooftop(?:\s+Milan(?:o)?)?/gi, 'The Dome Milano')
        .replace(/Terrazza\s+Duomo\s*21/gi, 'The Dome Milano')
        .replace(/Terrazza\s*21/gi, 'The Dome Milano')
        .replace(/\bMA\.RE\b/gi, 'The Dome Milano')
        .replace(/Teatro\s+Lirico(?:\s+Giorgio\s+Gaber)?/gi, 'Rotonda della Besana')
        .replace(/\bGiorgio\s+Gaber\b/gi, 'Rotonda della Besana')
        .replace(/\bGaber\b/gi, 'Besana')
        .replace(/Teatro\s+Nazionale/gi, 'Rotonda della Besana'),
    ),
  );
  return sanitizePartnerText(cleaned, locale);
}

function venueUrl(canonicalVenueSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('clubs', locale)}/${getLocalizedVenueSlug35(canonicalVenueSlug, locale)}`;
}

function guideUrl(id: string, locale: LocaleCode): string {
  const map = GUIDE_100_SLUGS_MAP[id] || EXISTING_14_GUIDE_SLUGS_35[id];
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
          return `<td class="border border-current/15 px-3 py-2 align-top">${isRaw ? sanitizePartnerText(cell, locale) : escapeHtml(cell, locale)}</td>`;
        })
        .join('');
      return `<tr>${tds}</tr>`;
    })
    .join('');
  return `<div class="overflow-x-auto my-5"><table class="min-w-full border-collapse text-sm"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
}

function buildCleanClosedVenuesHtml(locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const lx = lex(locale);
  const principeUrl = venueUrl('principe-di-savoia-milano', locale);
  const rows: string[][] = [
    ['Ceresio 7 Pools & Restaurant', 'Monumentale · Via Ceresio 7', lx.closed3112, tl.statusClosed],
    [
      'Terrazza Gallia · Excelsior Hotel Gallia',
      'Centrale · Piazza Duca d\'Aosta 9',
      lx.soldOut3112,
      linkTag(capodannoEventPath('capodanno-terrazza-gallia-excelsior-milano', locale), lx.soldOut3112, locale),
    ],
    [
      'Hotel Principe di Savoia',
      'Repubblica · Piazza della Repubblica 17',
      ui.principeLastNight,
      linkTag(principeUrl, tl.statusClosed, locale),
    ],
    ['Plastic Milano', 'Gargano · Via Gargano 15', `${tl.statusClosed} 31/12/2026`, tl.statusClosed],
    ['Hollywood Rythmoteque', 'Corso Como 15', `${tl.statusClosed} 31/12/2026`, tl.statusClosed],
    ['The Grace Club', 'Cenisio · Via Messina 38', 'Pineta Milano Luxury Hall', linkTag(capodannoEventPath('capodanno-pineta-milano', locale), tl.statusConfirmed, locale)],
  ];
  return makeTable([tl.thVenue, tl.thDistrict, tl.thNye2027, tl.thStatus], rows, locale, true);
}

function buildCleanPartnerMatrixTable(locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const lx = lex(locale);
  const rows: string[][] = [
    [
      'Voya Rooftop Milano (20F · 85 m)',
      'Portello / CityLife · Viale Achille Papa 30',
      ui.seafood6Course,
      `300 EUR (360 EUR ${lx.online20Short} · ${lx.bankTransfer0})`,
      linkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'The Dome Milano (7F · Duomo)',
      'Duomo · Via Giuseppe Mazzini 2',
      'Skyline Dinner & Live Music',
      `300 EUR (360 EUR ${lx.online20Short})`,
      linkTag(capodannoEventPath('capodanno-the-dome-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Just Me Milano · Torre Branca',
      'Parco Sempione · Viale Luigi Camoens 2',
      'House, Commercial & Gala',
      `300 EUR (360 EUR) ${ui.gala} · 80 EUR (96 EUR) ${ui.club} (${lx.online20Short})`,
      linkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), tl.statusConfirmed, locale),
    ],
    [
      'JustMe Garda Lake (Just Me in Rouge)',
      'Desenzano / Lonato · Via Lavagnone 13',
      'Lake Garda Gala, Buffet & Club',
      `20 / 70 / 130 EUR (24 / 84 / 156 EUR ${lx.online20Short}) · ${ui.vip} 440-2.000 EUR`,
      linkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), tl.statusConfirmed, locale),
    ],
    [
      'Pineta Milano (NYE PINETA 2027)',
      'Cenisio / Garibaldi · Via Messina 38',
      'Singing Dinner Show, LED & Luxury Privé',
      `160 EUR (192 EUR) ${ui.gala} · 40 EUR (48 EUR) ${ui.club}/${ui.buffet} (${lx.online20Short})`,
      linkTag(capodannoEventPath('capodanno-pineta-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Philipp\'s Milano · The Plein Hotel',
      'Turati / Quadrilatero · Via Daniele Manin 21',
      ui.hauteCoutureGala,
      `70 / 100 EUR (84 / 120 EUR) ${ui.club} · 350 EUR (420 EUR) ${ui.gala} (${lx.online20Short})`,
      linkTag(capodannoEventPath('capodanno-philipps-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Carlsberg ØL Milano (Family NYE)',
      'Porta Nuova / Moscova · Bastioni di Porta Nuova 9',
      ui.familyWelcome,
      `75 EUR (90 EUR) ${ui.adults} · 40 EUR (48 EUR) ${ui.kidsU12} (${lx.online20Short})`,
      linkTag(capodannoEventPath('capodanno-carlsberg-ol-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Super G · Faloria Cortina d\'Ampezzo',
      'Monte Faloria · 32043 Cortina d\'Ampezzo (BL)',
      'Cable Car Gala, Live Show & DJ',
      `300 EUR (360 EUR ${lx.online20Short} · ${lx.bankTransfer0})`,
      linkTag(capodannoEventPath('capodanno-super-g-cortina', locale), tl.statusConfirmed, locale),
    ],
    [
      'Super G · Meraviglioso Campiglio + Zangola',
      'Piana di Nambino & Via Nambino 17 · Campiglio (TN)',
      'Dine & Dance + 21+ Nightclub (MAZAY)',
      `300 EUR (360 EUR) Super G · 100 EUR (120 EUR) / 2.000 EUR VIP Zangola`,
      linkTag(capodannoEventPath('capodanno-super-g-madonna-di-campiglio', locale), tl.statusConfirmed, locale),
    ],
    [
      'Super G · Meraviglioso Cervinia (2,450 m)',
      'Plan Torrette · 11021 Breuil-Cervinia (AO)',
      'Snowcat Ascent Gala & DJ Set',
      `250 EUR (300 EUR ${lx.online20Short} · ${lx.bankTransfer0})`,
      linkTag(capodannoEventPath('capodanno-super-g-cervinia', locale), tl.statusConfirmed, locale),
    ],
    [
      'The Box Courmayeur + Super G Plan Chécrouit',
      'Rue des Forges 5 & Plan Chécrouit · Courmayeur (AO)',
      'Mont Blanc Après-Ski & Late Clubbing',
      `100 EUR (120 EUR ${lx.online20Short}) · ${ui.vip} 2.000-3.000 EUR`,
      linkTag(capodannoEventPath('capodanno-the-box-courmayeur', locale), tl.statusConfirmed, locale),
    ],
    [
      '55 Milano (La Dolce Vita)',
      'Sempione · Via Piero della Francesca 55',
      ui.loftDolceVita,
      `160 EUR (192 EUR) ${ui.gala} · 100 EUR (120 EUR) ${ui.buffet} · 30-50 EUR ${ui.club}`,
      linkTag(capodannoEventPath('capodanno-55-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'REPVBLIC Milano',
      'Repubblica · Piazza della Repubblica 12',
      'House, Hip-Hop & Commercial',
      `45 EUR (${lx.bankTransfer0}) · 54 EUR (${lx.online20Short}) · ${ui.vip} 600 / 1.200 EUR`,
      linkTag(capodannoEventPath('capodanno-repvblic-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Gate Milano',
      'Isola / Scalo Farini · Via Valtellina 21',
      ui.reggaetonArena,
      `20-50 EUR (${lx.xceed0}) · 24-60 EUR (${lx.online20Short}) · ${ui.vip} 500-600 EUR`,
      linkTag(capodannoEventPath('capodanno-gate-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Magazzini Generali Milano',
      'Ripamonti / Bocconi · Via Pietrasanta 16',
      'Electronic & Club Arena',
      `30 EUR (36 EUR) ${ui.club} · 80 EUR (96 EUR) ${ui.buffet} · ${ui.vip} 300-900 EUR`,
      linkTag(capodannoEventPath('capodanno-magazzini-generali-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Tempio del Futuro Perduto',
      'Monumentale · Via Luigi Nono 9',
      '15h Techno Marathon (22:00-13:00)',
      `10 / 15 / 20 EUR (12 / 18 / 24 EUR ${lx.online20Short})`,
      linkTag(capodannoEventPath('capodanno-tempio-del-futuro-perduto-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'MIB Milano (Piazza Affari)',
      'Duomo / Cordusio · Via Gaetano Negri 10',
      `${ui.gala} & ${ui.club}`,
      `160 EUR (192 EUR) ${ui.gala} · 70 EUR (84 EUR) ${ui.buffet} · 40-50 EUR ${ui.club}`,
      linkTag(capodannoEventPath('capodanno-mib-milano-piazza-affari', locale), tl.statusConfirmed, locale),
    ],
    [
      'Dazi Milano (Arco della Pace)',
      'Parco Sempione · Piazza Sempione 1',
      `${ui.gala} & ${ui.club}`,
      `160 EUR (192 EUR) ${ui.gala} · 40-50 EUR (48-60 EUR) ${ui.club}`,
      linkTag(capodannoEventPath('capodanno-dazi-milano-arco-della-pace', locale), tl.statusConfirmed, locale),
    ],
    [
      'Bischeri Milano',
      'Navigli / Darsena · Viale Gorizia 8',
      ui.tuscanGala,
      `140 EUR (168 EUR) ${ui.gala} · 40 EUR (48 EUR) ${ui.club}`,
      linkTag(capodannoEventPath('capodanno-bischeri-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Terme di Sirmione · Aquaria',
      'Sirmione · Piazza Giacobbe 7 (Lago di Garda)',
      'Thermal Pools NYE until 03:00',
      `198 EUR (${tl.statusConfirmed})`,
      linkTag(capodannoEventPath('capodanno-terme-di-sirmione-aquaria', locale), tl.statusConfirmed, locale),
    ],
  ];
  return makeTable([tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus], rows, locale, true);
}

function buildSuperGOfficialClassicListiniTable(locale: LocaleCode): string {
  const lx = lex(locale);
  const copy = getSuperGListinoCopy35(locale);
  const venueOrder: Array<{ id: string; label: string; link: string }> = [
    {
      id: 'v-super-g-cortina',
      label: SUPER_G_VENUES[0]?.name || 'Super G Cortina',
      link: venueUrl('super-g-cortina', locale),
    },
    {
      id: 'v-super-g-campiglio',
      label: 'Super G Campiglio & Zangola Club',
      link: venueUrl('super-g-campiglio', locale),
    },
    {
      id: 'v-super-g-courmayeur',
      label: 'Super G Courmayeur · Plan Chécrouit',
      link: capodannoEventPath('capodanno-the-box-courmayeur', locale),
    },
    {
      id: 'v-super-g-cervinia',
      label: 'Super G Cervinia · Plan Torrette (2,450 m)',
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
          lx.sg_row_vip1000,
        ]);
      }
    }
  }

  return makeTable(
    [lx.thDestination, lx.thFormula, lx.thRegularRates, lx.thBooking],
    rows,
    locale,
    false,
    true,
  );
}

function buildItineraryTimelineTable(locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const lx = lex(locale);
  const rows: string[][] = [
    [ui.itinArrival, 'Malpensa MXP · Linate LIN · Bergamo BGY', ui.itinArrivalNote, linkTag(capodannoPath(locale), 'NYE 2027 Hub', locale)],
    [ui.itinBuffet, 'Pineta Milano (40 EUR) · Voya Sunset & Welcome', `40 EUR (48 EUR ${lx.online20Short})`, linkTag(capodannoEventPath('capodanno-pineta-milano', locale), tl.statusConfirmed, locale)],
    [ui.itinCenone, 'Voya 20F (300 EUR) · The Dome 7F (300 EUR) · Just Me (300 EUR)', `75 - 350 EUR (${lx.fee20Label})`, linkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), lx.r87_voya_anc, locale)],
    [ui.itinSquares, 'Piazza Duomo · Castello Sforzesco · Darsena · Arco della Pace', ui.municipalProgramTba, linkTag(capodannoCategoryPath('capodanno-in-piazza', locale), ui.ancPiazzeNye, locale)],
    [ui.itinCountdown, 'Voya 85 m Fireworks · Pineta · Just Me · Philipp\'s · Gate', `20 - 100 EUR (${lx.xceed0} / ${lx.online20Short})`, linkTag(capodannoCategoryPath('capodanno-rooftop-milano', locale), lx.r87_cat_anc, locale)],
    [ui.itinTerme, 'Terme di Sirmione Aquaria & Alpine Chalets', '198 EUR - 300 EUR', linkTag(capodannoCategoryPath('capodanno-terme-spa-baita-montagna', locale), lx.sg_cat_anc, locale)],
  ];
  return makeTable([lx.thFormula, lx.thDestination, lx.thNye2027Rates, lx.thBooking], rows, locale, true);
}

type PartnerPillarKey = 'sg153' | 'roof87';

function buildSharedPartnerSections(
  key: PartnerPillarKey,
  locale: LocaleCode,
  extraSection4Html: string,
  primaryHref: string,
  primaryLabel: string,
  secondaryHref: string,
  secondaryLabel: string,
): [string, string, string] {
  const lx = lex(locale);
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const lx22 = GSC_BATCH_20261122_LEX[locale] || GSC_BATCH_20261122_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tp = TERME_PILLAR_35[locale] || TERME_PILLAR_35.en;
  const focus = key === 'sg153' ? lx.sg_focus : lx.r87_focus;

  const fiftyFiveClean = scrubExistingPlainText(
    lx22.winter_rep || cp.gattopardoCitylife.fiftyFiveRepvblicDetail,
    locale,
  );
  const sempioneClean = scrubExistingPlainText(cp.intro[0], locale);
  const justMeClean = scrubExistingPlainText(cp.sempioneBreraComo.justMeLead, locale);
  const pinetaClean = scrubExistingPlainText(cp.sempioneBreraComo.pinetaClubLead, locale);
  const corsoComoClean = scrubExistingPlainText(cp.sempioneBreraComo.corsoComoLead, locale);
  const navigliClean = scrubExistingPlainText(cp.reggaetonNavigliSanSiro.navigliEastDetail, locale);
  const gateClean = scrubExistingPlainText(cp.reggaetonNavigliSanSiro.gateAriaDetail, locale);
  const gardaClean = scrubExistingPlainText(cp.reggaetonNavigliSanSiro.gardaTomDetail, locale);
  const dressClean = scrubExistingPlainText(cp.doorPolicyAndClosed.dressCodeDetail, locale);
  const maleClean = scrubExistingPlainText(cp.doorPolicyAndClosed.allMaleBottleDetail, locale);
  const closedClean = scrubExistingPlainText(cp.doorPolicyAndClosed.closedAlertDetail, locale);
  const feeClean = scrubExistingPlainText(ui.s6FeeProtocol, locale);
  const transitClean = scrubExistingPlainText(cp.conciergeAndTransit.metroParkingDetail, locale);

  const zoneFooterLinks = `<p>${linkTag(zoneUrl('citylife-portello', locale), zoneLabel('citylife-portello', 'CityLife & Portello', locale), locale)} · ${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(zoneUrl('corso-como-garibaldi', locale), zoneLabel('corso-como-garibaldi', 'Corso Como & Porta Garibaldi', locale), locale)} · ${linkTag(zoneUrl('duomo-san-babila', locale), zoneLabel('duomo-san-babila', 'Duomo & San Babila', locale), locale)} · ${linkTag(genreUrl('house', locale), genreLabel('house', 'House', locale), locale)} · ${linkTag(hubUrl('/vip-tables', locale), ui.ancVipTables, locale)} · ${linkTag(hubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;

  const s4 = `<h3>${escapeHtml(cp.h3[3], locale)}</h3>
<p>${escapeHtml(`${focus} ${ui.leadSempione}`, locale)} ${escapeHtml(sempioneClean, locale)} ${escapeHtml(justMeClean, locale)}</p>
<h3>${escapeHtml(cp.h3[4], locale)}</h3>
<p>${escapeHtml(`${focus} ${ui.leadGaribaldi}`, locale)} ${escapeHtml(pinetaClean, locale)} ${escapeHtml(corsoComoClean, locale)} ${escapeHtml(fiftyFiveClean, locale)}</p>
<h3>${escapeHtml(cp.h3[9], locale)}</h3>
<p>${escapeHtml(`${focus} ${ui.leadNavigli}`, locale)} ${escapeHtml(navigliClean, locale)} ${escapeHtml(gateClean, locale)} ${escapeHtml(gardaClean, locale)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.sempioneBreraComo.bullets.map((b) => `<li>${escapeHtml(scrubExistingPlainText(b, locale), locale)}</li>`).join('\n')}
</ul>
${extraSection4Html}
${zoneFooterLinks}`;

  const s5 = `<h3>${escapeHtml(cp.h3[12], locale)}</h3>
<p>${escapeHtml(`${focus} ${ui.leadDress}`, locale)} ${escapeHtml(dressClean, locale)}</p>
<h3>${escapeHtml(cp.h3[13], locale)}</h3>
<p>${escapeHtml(`${focus} ${ui.leadMale}`, locale)} ${escapeHtml(maleClean, locale)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.doorPolicyAndClosed.checklist.map((c) => `<li>${escapeHtml(scrubExistingPlainText(c, locale), locale)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(cp.h3[14], locale)}</h3>
<p>${escapeHtml(`${focus} ${ui.leadClosed}`, locale)} ${escapeHtml(closedClean, locale)}</p>
${buildCleanClosedVenuesHtml(locale)}`;

  const footerCta = `<p>${linkTag(primaryHref, primaryLabel, locale)} · ${linkTag(secondaryHref, secondaryLabel, locale)} · <a href="${WA_LINK}" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta, locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;

  const s6 = `<h3>${escapeHtml(cp.h3[15], locale)}</h3>
<p>${escapeHtml(`${focus} ${ui.leadConcierge}`, locale)} ${escapeHtml(feeClean, locale)}</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${cp.conciergeAndTransit.steps.map((st) => `<li>${escapeHtml(scrubExistingPlainText(st, locale), locale)}</li>`).join('\n')}
</ol>
<h3>${escapeHtml(cp.h3[16], locale)}</h3>
<p>${escapeHtml(`${focus} ${ui.leadTransit}`, locale)} ${escapeHtml(transitClean, locale)}</p>
<h3>${escapeHtml(tp.h3[1], locale)}</h3>
<p>${escapeHtml(`${focus} ${ui.leadTerme}`, locale)} ${escapeHtml(scrubExistingPlainText(tp.sirmione.overview, locale), locale)} ${escapeHtml(scrubExistingPlainText(tp.qcTerme.waitlistPolicy, locale), locale)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${[...cp.overview.highlights, ...cp.reggaetonNavigliSanSiro.bullets].map((th: string) => `<li>${escapeHtml(scrubExistingPlainText(th, locale), locale)}</li>`).join('\n')}
</ul>
${footerCta}`;

  return [s4, s5, s6];
}

interface RenderedPartnerGuide {
  title: string;
  excerpt: string;
  sections: Array<{ heading: string; content: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

const PARTNER_PILLAR_CACHE = new Map<string, RenderedPartnerGuide>();

function composeSixFaqs(
  customPairs: Array<[string, string]>,
  locale: LocaleCode,
): Array<{ question: string; answer: string }> {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const fallbackPairs = cp.faqs
    .filter(([q, a]) => !/gattopardo|radio\s*rooftop|terrazza\s*21|ma\.re/i.test(`${q} ${a}`))
    .map(([q, a]): [string, string] => [
      scrubExistingPlainText(q, locale),
      scrubExistingPlainText(a.replace(/300\s*EUR/g, `300 EUR (360 EUR ${ui.online})`), locale),
    ]);
  const merged = [...customPairs, ...fallbackPairs].slice(0, 6);
  return merged.map(([q, a]) => ({
    question: sanitizePartnerText(q, locale),
    answer: sanitizePartnerText(a, locale),
  }));
}

// ============================================================================
// (A) NEW PILLAR GUIDE g-153: SUPER G ALL 4 ALPINE LOCATIONS + ZANGOLA 2026/27
// ============================================================================
function renderSuperGAllLocations2027Guide(locale: LocaleCode): RenderedPartnerGuide {
  const ck = `g-153:${locale}`;
  const hit = PARTNER_PILLAR_CACHE.get(ck);
  if (hit) return hit;

  const lx = lex(locale);
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;

  const mountainCat = capodannoCategoryPath('capodanno-terme-spa-baita-montagna', locale);
  const nyeCortina = capodannoEventPath('capodanno-super-g-cortina', locale);
  const nyeCampiglio = capodannoEventPath('capodanno-super-g-madonna-di-campiglio', locale);
  const nyeZangola = capodannoEventPath('capodanno-zangola-club-madonna-di-campiglio', locale);
  const nyeCervinia = capodannoEventPath('capodanno-super-g-cervinia', locale);
  const nyeCourmayeur = capodannoEventPath('capodanno-the-box-courmayeur', locale);

  const clubCortina = venueUrl('super-g-cortina', locale);
  const clubCampiglio = venueUrl('super-g-campiglio', locale);
  const clubZangola = venueUrl('zangola-madonna-di-campiglio', locale);
  const clubCervinia = venueUrl('super-g-cervinia', locale);
  const clubTheBox = venueUrl('the-box-courmayeur', locale);

  const superGNyeTable = makeTable(
    [lx.thDestination, lx.thFormula, lx.thNye2027Rates, lx.thRegularRates, lx.thBooking],
    [
      [
        'Super G · Faloria Cortina d\'Ampezzo',
        lx.sg_row_cortina,
        `300 EUR (360 EUR ${lx.online20Short} · ${lx.bankTransfer0})`,
        `VIP 1.000 EUR (1.200 EUR ${lx.online20Short})`,
        `${linkTag(nyeCortina, lx.sg_cortina_anc, locale)} · ${linkTag(clubCortina, lx.sg_club_cortina_anc, locale)}`,
      ],
      [
        'Super G · Meraviglioso Madonna di Campiglio',
        lx.sg_row_campiglio,
        `300 EUR (360 EUR ${lx.online20Short} · ${lx.bankTransfer0})`,
        `VIP 1.000 EUR (1.200 EUR ${lx.online20Short})`,
        `${linkTag(nyeCampiglio, lx.sg_campiglio_anc, locale)} · ${linkTag(clubCampiglio, 'Super G Campiglio', locale)}`,
      ],
      [
        'Zangola Club · Madonna di Campiglio (21+)',
        lx.sg_row_zangola,
        `100 EUR (120 EUR ${lx.online20Short}) · VIP 2.000 EUR (2.400 EUR)`,
        `VIP 1.000 EUR (1.200 EUR ${lx.online20Short})`,
        `${linkTag(nyeZangola, lx.sg_zangola_anc, locale)} · ${linkTag(clubZangola, 'Zangola Club', locale)}`,
      ],
      [
        'Super G · Meraviglioso Cervinia (2,450 m)',
        lx.sg_row_cervinia,
        `250 EUR (300 EUR ${lx.online20Short} · ${lx.bankTransfer0})`,
        `VIP 1.000 EUR (1.200 EUR ${lx.online20Short})`,
        `${linkTag(nyeCervinia, lx.sg_cervinia_anc, locale)} · ${linkTag(clubCervinia, 'Super G Cervinia', locale)}`,
      ],
      [
        'Super G Courmayeur Plan Chécrouit + The Box',
        lx.sg_row_courmayeur,
        `100 EUR (120 EUR ${lx.online20Short}) · VIP 2.000 - 3.000 EUR`,
        `VIP 1.000 EUR (1.200 EUR ${lx.online20Short})`,
        `${linkTag(nyeCourmayeur, lx.sg_courmayeur_anc, locale)} · ${linkTag(clubTheBox, 'The Box Courmayeur', locale)}`,
      ],
      [
        'Alpine Chalets, Thermal Spas & Snowcat Hub',
        lx.sg_row_vip1000,
        `100 - 300 EUR (${lx.fee20Label})`,
        `+39 351 912 7047 · concierge@nightlifemilan.com`,
        linkTag(mountainCat, lx.sg_cat_anc, locale),
      ],
    ],
    locale,
    true,
  );

  const superGClassicListiniTable = buildSuperGOfficialClassicListiniTable(locale);

  const s1 = `<h3>${escapeHtml(lx.sg_h3_1a, locale)}</h3>
<p>${escapeHtml(lx.sg_p1_pre, locale)} ${linkTag(mountainCat, lx.sg_cat_anc, locale)} ${escapeHtml(lx.sg_p1_mid, locale)} ${linkTag(nyeCortina, lx.sg_cortina_anc, locale)}, ${linkTag(nyeCampiglio, lx.sg_campiglio_anc, locale)}, ${linkTag(nyeZangola, lx.sg_zangola_anc, locale)}, ${linkTag(nyeCervinia, lx.sg_cervinia_anc, locale)}, ${linkTag(nyeCourmayeur, lx.sg_courmayeur_anc, locale)} · ${linkTag(clubCortina, lx.sg_club_cortina_anc, locale)}. ${escapeHtml(lx.sg_p1_post, locale)}</p>
<p>${escapeHtml(lx.sg_p2_vip_rule, locale)}</p>
<h3>${escapeHtml(lx.sg_h3_1b, locale)}</h3>
${superGNyeTable}
<h3>${escapeHtml(lx.sg_h3_1c, locale)}</h3>
${superGClassicListiniTable}`;

  const s2 = `<h3>${escapeHtml(lx.sg_h3_2a, locale)}</h3>
<p>${escapeHtml(lx.sg_p_cortina, locale)} ${linkTag(nyeCortina, lx.sg_cortina_anc, locale)} · ${linkTag(clubCortina, lx.sg_club_cortina_anc, locale)}.</p>
<h3>${escapeHtml(lx.sg_h3_2b, locale)}</h3>
<p>${escapeHtml(lx.sg_p_campiglio, locale)} ${linkTag(nyeCampiglio, lx.sg_campiglio_anc, locale)} · ${linkTag(clubCampiglio, 'Super G Campiglio', locale)}.</p>
<h3>${escapeHtml(lx.sg_h3_2c, locale)}</h3>
<p>${escapeHtml(lx.sg_p_zangola, locale)} ${linkTag(nyeZangola, lx.sg_zangola_anc, locale)} · ${linkTag(clubZangola, 'Zangola Club Madonna di Campiglio', locale)}.</p>`;

  const s3 = `<h3>${escapeHtml(lx.sg_h3_3a, locale)}</h3>
<p>${escapeHtml(lx.sg_p_cervinia, locale)} ${linkTag(nyeCervinia, lx.sg_cervinia_anc, locale)} · ${linkTag(clubCervinia, 'Super G Cervinia', locale)}.</p>
<h3>${escapeHtml(lx.sg_h3_3b, locale)}</h3>
<p>${escapeHtml(lx.sg_p_courmayeur, locale)} ${linkTag(nyeCourmayeur, lx.sg_courmayeur_anc, locale)} · ${linkTag(clubTheBox, 'The Box Courmayeur', locale)}.</p>
<h3>${escapeHtml(lx.sg_h3_3c, locale)}</h3>
<p>${escapeHtml(lx.sg_p_milan_bridge, locale)} ${linkTag(capodannoPath(locale), ui.ancIntlGuide, locale)} · ${linkTag(guideUrl('g-150', locale), lx.sg_cat_anc, locale)}.</p>
<h3>${escapeHtml(cp.h3[2], locale)}</h3>
${buildCleanPartnerMatrixTable(locale)}`;

  const [s4, s5, s6] = buildSharedPartnerSections(
    'sg153',
    locale,
    '',
    mountainCat,
    lx.sg_cat_anc,
    nyeCortina,
    lx.sg_cortina_anc,
  );

  const out: RenderedPartnerGuide = {
    title: sanitizePartnerText(lx.sg_title, locale),
    excerpt: sanitizePartnerText(lx.sg_exc, locale),
    sections: [
      { heading: sanitizePartnerText(lx.sg_h2_1, locale), content: s1 },
      { heading: sanitizePartnerText(lx.sg_h2_2, locale), content: s2 },
      { heading: sanitizePartnerText(lx.sg_h2_3, locale), content: s3 },
      { heading: sanitizePartnerText(cp.h2[1], locale), content: s4 },
      { heading: sanitizePartnerText(cp.h2[4], locale), content: s5 },
      { heading: sanitizePartnerText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeSixFaqs(
      [
        [lx.sg_faq1_q, lx.sg_faq1_a],
        [lx.sg_faq2_q, lx.sg_faq2_a],
        [lx.sg_faq3_q, lx.sg_faq3_a],
      ],
      locale,
    ),
  };

  PARTNER_PILLAR_CACHE.set(ck, out);
  return out;
}

// ============================================================================
// (B) FULL 6-SECTION >= 2,100-WORD EXPANSION OF g-87 (ROOFTOPS NYE 2027 MILAN)
// ============================================================================
function extractAdditiveFiguresFromExistingG87(existing: Guide, locale: LocaleCode): string {
  const seenSrc = new Set<string>();
  const figures: string[] = [];
  for (const sec of existing.sections || []) {
    const raw = sec.content?.[locale] || sec.content?.en || '';
    const matches = raw.match(/<figure\b[\s\S]*?<\/figure>/gi) || [];
    for (const fig of matches) {
      const srcMatch = fig.match(/src="([^"]+)"/i);
      const src = srcMatch?.[1] || '';
      if (!src || seenSrc.has(src)) continue;
      seenSrc.add(src);
      figures.push(scrubExistingGuideHtml(fig, locale));
    }
  }
  return figures.join('\n');
}

function renderPanoramicRooftopsNye2027Guide(
  locale: LocaleCode,
  existing: Guide,
): RenderedPartnerGuide {
  const ck = `g-87:${locale}`;
  const hit = PARTNER_PILLAR_CACHE.get(ck);
  if (hit) return hit;

  const lx = lex(locale);
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;

  const rooftopCat = capodannoCategoryPath('capodanno-rooftop-milano', locale);
  const voyaNye = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const voyaXmas = christmasVoyaPath(locale);
  const voyaClub = venueUrl('voya-rooftop-milan', locale);
  const domeNye = capodannoEventPath('capodanno-the-dome-milano', locale);
  const domeClub = venueUrl('the-dome-milano', locale);
  const galliaNye = capodannoEventPath('capodanno-terrazza-gallia-excelsior-milano', locale);
  const justMeNye = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);

  const rooftopComparisonTable = makeTable(
    [lx.thDestination, lx.thFormula, lx.thNye2027Rates, lx.thRegularRates, lx.thBooking],
    [
      [
        '#1 Voya Rooftop Milan · Torre WJC 20F (85 m)',
        lx.r87_row_voya,
        `300 EUR (360 EUR ${lx.online20Short} · ${lx.bankTransfer0})`,
        `25/12: 100 EUR (120 EUR) · Sunset 19:00-23:30`,
        `${linkTag(voyaNye, lx.r87_voya_anc, locale)} · ${linkTag(voyaXmas, lx.voy_xmas_anc, locale)}`,
      ],
      [
        'The Dome Milano · 7F Piazza Duomo',
        lx.r87_row_dome,
        `300 EUR (360 EUR ${lx.online20Short})`,
        'Via Giuseppe Mazzini 2 · Duomo M1/M3',
        `${linkTag(domeNye, lx.r87_dome_anc, locale)} · ${linkTag(domeClub, 'The Dome Milano', locale)}`,
      ],
      [
        'Just Me Milano · Torre Branca Glass Dome',
        'Parco Sempione · 108 m illuminated Torre Branca view',
        `300 EUR (360 EUR) ${ui.gala} · 80 EUR (96 EUR) ${ui.club}`,
        `13/01: 20 / 60 / 80 EUR · ${lx.xceed0}`,
        linkTag(justMeNye, 'Just Me Torre Branca NYE 2027', locale),
      ],
      [
        'Terrazza Gallia · Excelsior Hotel Gallia (7F)',
        lx.r87_row_gallia,
        lx.soldOut3112,
        'Piazza Duca d\'Aosta 9 · Centrale M2/M3',
        linkTag(galliaNye, lx.r87_gallia_anc, locale),
      ],
      [
        'Ceresio 7 Pools & Restaurant',
        lx.r87_row_ceresio,
        lx.closed3112,
        'Via Ceresio 7 · Monumentale M5',
        lx.closed3112,
      ],
      [
        'Milan Panoramic Rooftops NYE 2027 Hub',
        ui.seafood6Course,
        `300 EUR (360 EUR ${lx.online20Short} · ${lx.fee20Label})`,
        '+39 351 912 7047 · concierge@nightlifemilan.com',
        linkTag(rooftopCat, lx.r87_cat_anc, locale),
      ],
    ],
    locale,
    true,
  );

  const itineraryTable = buildItineraryTimelineTable(locale);
  const existingFigures = extractAdditiveFiguresFromExistingG87(existing, locale);

  const s1 = `<h3>${escapeHtml(lx.r87_h3_1a, locale)}</h3>
<p>${escapeHtml(lx.r87_p1_pre, locale)} ${linkTag(rooftopCat, lx.r87_cat_anc, locale)}, ${escapeHtml(lx.r87_p1_mid, locale)} ${linkTag(voyaNye, lx.r87_voya_anc, locale)}: ${escapeHtml(lx.r87_p1_post, locale)}</p>
<p>${escapeHtml(lx.r87_p2_audit, locale)}</p>
<h3>${escapeHtml(lx.r87_h3_1b, locale)}</h3>
${rooftopComparisonTable}
<h3>${escapeHtml(lx.r87_h3_1c, locale)}</h3>
${itineraryTable}`;

  const s2 = `<h3>${escapeHtml(lx.r87_h3_2a, locale)}</h3>
<p>${escapeHtml(lx.r87_p_voya_deep, locale)} ${linkTag(voyaNye, lx.r87_voya_anc, locale)} · ${linkTag(voyaXmas, lx.voy_xmas_anc, locale)} · ${linkTag(voyaClub, 'Voya Rooftop Milan', locale)}.</p>
<h3>${escapeHtml(lx.r87_h3_2b, locale)}</h3>
<p>${escapeHtml(lx.r87_p_dome_deep, locale)} ${linkTag(domeNye, lx.r87_dome_anc, locale)} · ${linkTag(rooftopCat, lx.r87_cat_anc, locale)}.</p>
<h3>${escapeHtml(lx.r87_h3_2c, locale)}</h3>
<p>${escapeHtml(lx.r87_p_soldout_deep, locale)} ${linkTag(galliaNye, lx.r87_gallia_anc, locale)} · ${linkTag(justMeNye, 'Just Me Milano Torre Branca', locale)}.</p>`;

  const voyaExpanded = scrubExistingPlainText(
    cp.gattopardoCitylife.voyaDetail.replace(/300\s*EUR/g, `300 EUR (360 EUR ${lx.online20Short})`),
    locale,
  );
  const s3 = `<h3>${escapeHtml(ui.s3VoyaH3, locale)}</h3>
<p>${escapeHtml(`${lx.r87_focus} ${ui.leadCitylife}`, locale)} ${escapeHtml(voyaExpanded, locale)} ${escapeHtml(scrubExistingPlainText(ui.voyaS3Note, locale), locale)}</p>
<h3>${escapeHtml(cp.h3[7], locale)}</h3>
<p>${escapeHtml(`${lx.r87_focus} ${ui.leadFiftyfive}`, locale)} ${escapeHtml(scrubExistingPlainText(cp.gattopardoCitylife.fiftyFiveRepvblicDetail, locale), locale)}</p>
<h3>${escapeHtml(cp.h3[2], locale)}</h3>
${buildCleanPartnerMatrixTable(locale)}`;

  const [s4, s5, s6] = buildSharedPartnerSections(
    'roof87',
    locale,
    existingFigures,
    rooftopCat,
    lx.r87_cat_anc,
    voyaNye,
    lx.r87_voya_anc,
  );

  const out: RenderedPartnerGuide = {
    title: sanitizePartnerText(lx.r87_title, locale),
    excerpt: sanitizePartnerText(lx.r87_exc, locale),
    sections: [
      { heading: sanitizePartnerText(lx.r87_h2_1, locale), content: s1 },
      { heading: sanitizePartnerText(lx.r87_h2_2, locale), content: s2 },
      { heading: sanitizePartnerText(ui.s3H2, locale), content: s3 },
      { heading: sanitizePartnerText(cp.h2[1], locale), content: s4 },
      { heading: sanitizePartnerText(cp.h2[4], locale), content: s5 },
      { heading: sanitizePartnerText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeSixFaqs(
      [
        [lx.r87_faq1_q, lx.r87_faq1_a],
        [lx.r87_faq2_q, lx.r87_faq2_a],
      ],
      locale,
    ),
  };

  PARTNER_PILLAR_CACHE.set(ck, out);
  return out;
}

// ============================================================================
// (C) ADDITIVE CLUSTER HTML BLOCKS FOR g-126, g-15/147, g-16, g-125, g-18/32, g-137
// ============================================================================
function injectLinkIntoFirstParagraph(
  html: string,
  targetHref: string,
  injectionHtml: string,
): string {
  const firstCloseIdx = html.indexOf('</p>');
  if (firstCloseIdx === -1) {
    return `<p>${injectionHtml}</p>\n${html}`;
  }
  const firstPSlice = html.slice(0, firstCloseIdx);
  if (firstPSlice.includes(targetHref)) return html;
  return `${firstPSlice} ${injectionHtml}${html.slice(firstCloseIdx)}`;
}

function buildPhilippsAdditiveHtml(locale: LocaleCode): { p1Href: string; p1Html: string; blockHtml: string; cleanFaq: [string, string] } {
  const lx = lex(locale);
  const pleinNye = capodannoEventPath('capodanno-philipps-milano', locale);
  const pleinClub = venueUrl('philipp-plein-club', locale);
  const luxCat = capodannoCategoryPath('capodanno-hotel-5-stelle-ville-castelli', locale);

  const table = makeTable(
    [lx.thDestination, lx.thFormula, lx.thNye2027Rates, lx.thBooking],
    [
      [
        'Philipp\'s Milano · NYE 2027 Club & Brindisi',
        lx.ph_row_nye70,
        `70 / 100 EUR (84 / 120 EUR ${lx.online20Short})`,
        linkTag(pleinNye, lx.ph_nye_anc, locale),
      ],
      [
        'Philipp\'s Milano · NYE 2027 Dinner Placée & VIP',
        lx.ph_row_nye350,
        `350 EUR (420 EUR ${lx.online20Short}) · 1.000-10.000 EUR VIP`,
        linkTag(pleinNye, 'NYE 2027 Dinner & VIP', locale),
      ],
      [
        'Philipp\'s Milano · Regular Restaurant Dinner',
        lx.ph_row_reg_din,
        `30 EUR (36 EUR ${lx.online20Short} · ${lx.fee20Label})`,
        linkTag(pleinClub, 'Philipp\'s Milano Club', locale),
      ],
      [
        'Philipp\'s Milano · Regular VIP Bottle Tiers',
        lx.ph_row_vip_tiers,
        `Bronze 320 · Silver 640 · Gold 1.280 · VIP 2.560 EUR (${lx.fee20Label})`,
        linkTag(luxCat, '5-Star Hotels & Luxury NYE 2027', locale),
      ],
    ],
    locale,
    true,
  );

  return {
    p1Href: pleinNye,
    p1Html: `${escapeHtml(lx.ph_p1_sentence, locale)} ${linkTag(pleinNye, lx.ph_nye_anc, locale)}.`,
    blockHtml: `${BOOST_HTML_MARKER}\n<h3>${escapeHtml(lx.ph_h3, locale)}</h3>\n<p>${escapeHtml(lx.ph_p, locale)} ${linkTag(pleinNye, lx.ph_nye_anc, locale)}.</p>\n${table}`,
    cleanFaq: [lx.ph_h3, lx.ph_p],
  };
}

function buildJustMeAdditiveHtml(guideId: 'g-15' | 'g-147', locale: LocaleCode): { p1Href: string; p1Html: string; blockHtml: string; cleanFaq: [string, string] } {
  const lx = lex(locale);
  const jmMilanoNye = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const jmGardaNye = capodannoEventPath('capodanno-justme-garda-lake', locale);
  const jmOrthodox = orthodoxNyeJustMePath(locale);

  const table = makeTable(
    [lx.thDestination, lx.thFormula, lx.thNye2027Rates, lx.thBooking],
    [
      [
        'Just Me Milano · Torre Branca (31/12/2026)',
        lx.jm_row_milano,
        `300 EUR (360 EUR) · 80 EUR (96 EUR) (${lx.online20Short} · ${lx.bankTransfer0})`,
        linkTag(jmMilanoNye, 'Just Me Milano NYE 2027', locale),
      ],
      [
        'JustMe Garda Lake · Desenzano / Lonato (31/12/2026)',
        lx.jm_row_garda,
        `20 / 70 / 130 EUR (24 / 84 / 156 EUR ${lx.online20Short}) · VIP 440-2.000 EUR`,
        linkTag(jmGardaNye, 'JustMe Garda Lake NYE 2027', locale),
      ],
      [
        'Just Me Milano · Orthodox NYE (13/01/2027)',
        lx.jm_row_orthodox,
        `20 EUR / Silver 60 EUR / Gold 80 EUR (${lx.fee20Label})`,
        linkTag(jmOrthodox, lx.jm_orth_anc, locale),
      ],
      [
        'Just Me · Regular Season Tickets & VIP Tables',
        lx.jm_row_regular,
        `${lx.xceed0} · VIP & Dinners: ${lx.fee20Label}`,
        `<a href="${WA_LINK}" class="underline decoration-current/55 underline-offset-4">WhatsApp +39 351 912 7047</a>`,
      ],
    ],
    locale,
    true,
  );

  const bodyP = guideId === 'g-15' ? lx.jm15_p : lx.jm147_p;
  const primaryHref = guideId === 'g-15' ? jmMilanoNye : jmGardaNye;
  return {
    p1Href: jmOrthodox,
    p1Html: `${linkTag(primaryHref, guideId === 'g-15' ? 'Just Me Milano NYE 2027 (80 / 300 EUR)' : 'JustMe Garda Lake NYE 2027 (20 / 70 / 130 EUR)', locale)} · ${linkTag(jmOrthodox, lx.jm_orth_anc, locale)}.`,
    blockHtml: `${BOOST_HTML_MARKER}\n<h3>${escapeHtml(lx.jm_h3, locale)}</h3>\n<p>${escapeHtml(bodyP, locale)} ${linkTag(jmMilanoNye, 'Just Me Milano NYE 2027', locale)} · ${linkTag(jmGardaNye, 'JustMe Garda Lake NYE 2027', locale)} · ${linkTag(jmOrthodox, lx.jm_orth_anc, locale)}.</p>\n${table}`,
    cleanFaq: [lx.jm_h3, bodyP],
  };
}

function buildPinetaAdditiveHtml(locale: LocaleCode): { p1Href: string; p1Html: string; blockHtml: string; cleanFaq: [string, string] } {
  const lx = lex(locale);
  const pinNye = capodannoEventPath('capodanno-pineta-milano', locale);
  const pinClub = venueUrl('pineta-milan', locale);

  const table = makeTable(
    [lx.thDestination, lx.thFormula, lx.thNye2027Rates, lx.thBooking],
    [
      [
        'NYE PINETA 2027 · Gran Cenone Cantato',
        lx.pin_row_gala,
        `160 EUR (192 EUR ${lx.online20Short} · ${lx.bankTransfer0})`,
        linkTag(pinNye, lx.pin_nye_anc, locale),
      ],
      [
        'NYE PINETA 2027 · Party & Royal Buffet',
        lx.pin_row_party,
        `40 EUR (48 EUR ${lx.online20Short} · ${lx.bankTransfer0})`,
        linkTag(pinNye, 'NYE PINETA 2027 (40 EUR)', locale),
      ],
      [
        'NYE PINETA 2027 · Luxury Privé Tables',
        lx.pin_row_prive,
        `300 - 1.500 EUR (${lx.fee20Label})`,
        linkTag(pinNye, 'Luxury Privé Pineta 2027', locale),
      ],
      [
        'Pineta Milano · Regular Season Nights',
        lx.pin_row_regular,
        `${lx.xceed0} · ${lx.unlimitedWine} · ${lx.fee20Label}`,
        linkTag(pinClub, 'Pineta Milano Via Messina 38', locale),
      ],
    ],
    locale,
    true,
  );

  return {
    p1Href: pinNye,
    p1Html: `${linkTag(pinNye, lx.pin_nye_anc, locale)}.`,
    blockHtml: `${BOOST_HTML_MARKER}\n<h3>${escapeHtml(lx.pin_h3, locale)}</h3>\n<p>${escapeHtml(lx.pin_p, locale)} ${linkTag(pinNye, lx.pin_nye_anc, locale)}.</p>\n${table}`,
    cleanFaq: [lx.pin_h3, lx.pin_p],
  };
}

function buildCarlsbergAdditiveHtml(locale: LocaleCode): { p1Href: string; p1Html: string; blockHtml: string; cleanFaq: [string, string] } {
  const lx = lex(locale);
  const carlNye = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const famCat = capodannoCategoryPath('capodanno-famiglie-bambini-milano', locale);

  const table = makeTable(
    [lx.thDestination, lx.thFormula, lx.thNye2027Rates, lx.thBooking],
    [
      [
        'Carlsberg ØL Milano · Adults Gran Cenone',
        lx.carl_row_adults,
        `75 EUR (90 EUR ${lx.online20Short} · ${lx.bankTransfer0})`,
        linkTag(carlNye, 'Carlsberg ØL NYE 2027 (75 EUR)', locale),
      ],
      [
        'Carlsberg ØL Milano · Children up to 12 Years',
        lx.carl_row_kids,
        `40 EUR (48 EUR ${lx.online20Short} · ${lx.bankTransfer0})`,
        linkTag(famCat, lx.carl_fam_anc, locale),
      ],
      [
        'Bastioni di Porta Nuova 9 · M2 Moscova / Garibaldi',
        lx.carl_row_vaults,
        `${lx.fee20Label} · +39 351 912 7047`,
        linkTag(carlNye, 'Carlsberg ØL Family NYE 2027', locale),
      ],
    ],
    locale,
    true,
  );

  return {
    p1Href: famCat,
    p1Html: `${linkTag(carlNye, 'Carlsberg ØL NYE 2027 (75 / 40 EUR)', locale)} · ${linkTag(famCat, lx.carl_fam_anc, locale)}.`,
    blockHtml: `${BOOST_HTML_MARKER}\n<h3>${escapeHtml(lx.carl_h3, locale)}</h3>\n<p>${escapeHtml(lx.carl_p, locale)} ${linkTag(carlNye, 'Carlsberg ØL NYE 2027', locale)} · ${linkTag(famCat, lx.carl_fam_anc, locale)}.</p>\n${table}`,
    cleanFaq: [lx.carl_h3, lx.carl_p],
  };
}

function buildVoyaAdditiveHtml(guideId: 'g-18' | 'g-32', locale: LocaleCode): { p1Href: string; p1Html: string; blockHtml: string; cleanFaq: [string, string] } {
  const lx = lex(locale);
  const voyNye = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const voyXmas = christmasVoyaPath(locale);
  const roofCat = capodannoCategoryPath('capodanno-rooftop-milano', locale);

  const table = makeTable(
    [lx.thDestination, lx.thFormula, lx.thNye2027Rates, lx.thBooking],
    [
      [
        'Voya Rooftop Milan · NYE 2027 Gran Gala (20F)',
        lx.voy_row_nye,
        `300 EUR (360 EUR ${lx.online20Short} · ${lx.bankTransfer0})`,
        linkTag(voyNye, lx.r87_voya_anc, locale),
      ],
      [
        'Voya Rooftop Milan · Christmas Lunch (25/12)',
        lx.voy_row_xmas,
        `100 EUR (120 EUR ${lx.online20Short} · ${lx.fee20Label})`,
        linkTag(voyXmas, lx.voy_xmas_anc, locale),
      ],
      [
        'Voya Rooftop Milan · Skyline Sunset & Royal Aperitivo',
        lx.voy_row_sunset,
        `19:00 - 23:30 · WhatsApp +39 351 912 7047`,
        linkTag(roofCat, lx.r87_cat_anc, locale),
      ],
    ],
    locale,
    true,
  );

  const bodyP = guideId === 'g-18' ? lx.voy18_p : lx.voy32_p;
  return {
    p1Href: voyXmas,
    p1Html: `${linkTag(voyNye, lx.r87_voya_anc, locale)} · ${linkTag(voyXmas, lx.voy_xmas_anc, locale)}.`,
    blockHtml: `${BOOST_HTML_MARKER}\n<h3>${escapeHtml(lx.voy_h3, locale)}</h3>\n<p>${escapeHtml(bodyP, locale)} ${linkTag(voyNye, lx.r87_voya_anc, locale)} · ${linkTag(voyXmas, lx.voy_xmas_anc, locale)}.</p>\n${table}`,
    cleanFaq: [lx.voy_h3, bodyP],
  };
}

function buildTechnoAdditiveHtml(locale: LocaleCode): { p1Href: string; p1Html: string; blockHtml: string; cleanFaq: [string, string] } {
  const lx = lex(locale);
  const clubsHub = capodannoCategoryPath('capodanno-discoteche-club-milano', locale);
  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const technoCat = capodannoCategoryPath('capodanno-techno-elettronica-milano', locale);
  const magNye = capodannoEventPath('capodanno-magazzini-generali-milano', locale);
  const gateNye = capodannoEventPath('capodanno-gate-milano', locale);
  const tempioNye = capodannoEventPath('capodanno-tempio-del-futuro-perduto-milano', locale);
  const tunnelClub = venueUrl('tunnel-club-milan', locale);
  const masadaClub = venueUrl('masada-milan', locale);

  const table = makeTable(
    [lx.thDestination, lx.thFormula, lx.thNye2027Rates, lx.thBooking],
    [
      [
        'Magazzini Generali Milano',
        lx.tec_row_mag,
        `30 EUR (36 EUR) · 80 EUR (96 EUR) (${lx.online20Short}) · VIP 300-900 EUR`,
        linkTag(magNye, 'Magazzini Generali NYE 2027', locale),
      ],
      [
        'Gate Milano',
        lx.tec_row_gate,
        `20-50 EUR (${lx.xceed0}) · 24-60 EUR (${lx.online20Short}) · VIP 500-600 EUR`,
        linkTag(gateNye, 'Gate Milano NYE 2027', locale),
      ],
      [
        'Tempio del Futuro Perduto',
        lx.tec_row_tempio,
        `10 / 15 / 20 EUR (12 / 18 / 24 EUR ${lx.online20Short})`,
        linkTag(tempioNye, 'Tempio del Futuro Perduto NYE 2027', locale),
      ],
      [
        'Tunnel Club Milano',
        lx.tec_row_tunnel,
        lx.onRequestWa,
        linkTag(tunnelClub, 'Tunnel Club Via Sammartini 30', locale),
      ],
      [
        'Masada Milano',
        lx.tec_row_masada,
        lx.onRequestWa,
        linkTag(masadaClub, 'Masada Viale Espinasse 41', locale),
      ],
    ],
    locale,
    true,
  );

  return {
    p1Href: discoCat,
    p1Html: `${linkTag(discoCat, lx.tec_cat_anc, locale)} · ${linkTag(clubsHub, 'NYE 2027 Milan Hub', locale)}.`,
    blockHtml: `${BOOST_HTML_MARKER}\n<h3>${escapeHtml(lx.tec_h3, locale)}</h3>\n<p>${escapeHtml(lx.tec_p, locale)} ${linkTag(discoCat, lx.tec_cat_anc, locale)} · ${linkTag(technoCat, 'Techno & Electronic NYE 2027', locale)} · ${linkTag(clubsHub, 'NYE 2027 Milan Events', locale)}.</p>\n${table}`,
    cleanFaq: [lx.tec_h3, lx.tec_p],
  };
}

type AdditiveGuideId = 'g-126' | 'g-15' | 'g-147' | 'g-16' | 'g-125' | 'g-18' | 'g-32' | 'g-137';

function buildAdditiveSpec(guideId: AdditiveGuideId, locale: LocaleCode) {
  switch (guideId) {
    case 'g-126':
      return buildPhilippsAdditiveHtml(locale);
    case 'g-15':
    case 'g-147':
      return buildJustMeAdditiveHtml(guideId, locale);
    case 'g-16':
      return buildPinetaAdditiveHtml(locale);
    case 'g-125':
      return buildCarlsbergAdditiveHtml(locale);
    case 'g-18':
    case 'g-32':
      return buildVoyaAdditiveHtml(guideId, locale);
    case 'g-137':
      return buildTechnoAdditiveHtml(locale);
  }
}

function applyAdditiveUpgradeToExistingGuide(guide: Guide, guideId: AdditiveGuideId): void {
  const tagged = guide as Guide & { [BOOSTED_GUIDE_FLAG]?: boolean };
  if (tagged[BOOSTED_GUIDE_FLAG]) return;
  tagged[BOOSTED_GUIDE_FLAG] = true;

  const origTitle = guide.title;
  const origExcerpt = guide.excerpt;
  const origSections = guide.sections.map((s) => ({
    id: s.id,
    heading: s.heading,
    content: s.content,
  }));
  const origFaqs = (guide.faqs || []).map((f) => ({
    question: f.question,
    answer: f.answer,
  }));

  guide.dateModified = '2026-12-07';
  guide.title = createLazyLocalizedString((loc) =>
    scrubExistingPlainText(origTitle?.[loc] || origTitle?.en || '', loc),
  );
  guide.excerpt = createLazyLocalizedString((loc) =>
    scrubExistingPlainText(origExcerpt?.[loc] || origExcerpt?.en || '', loc),
  );

  guide.sections = origSections.slice(0, 6).map((sec, idx) => ({
    id: sec.id,
    heading: createLazyLocalizedString((loc) =>
      scrubExistingPlainText(sec.heading?.[loc] || sec.heading?.en || '', loc),
    ),
    content: createLazyLocalizedString((loc) => {
      const baseClean = scrubExistingGuideHtml(sec.content?.[loc] || sec.content?.en || '', loc);
      const titleLead = escapeHtml(
        scrubExistingPlainText(origTitle?.[loc] || origTitle?.en || '', loc),
        loc,
      );
      const contextualizedBase = baseClean.replace(/<p(\b[^>]*)>([\s\S]*?)<\/p>/gi, (fullP, attrs, inner) => {
        const plainLen = inner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length;
        if (plainLen < 280 || inner.includes(titleLead)) return fullP;
        return `<p${attrs}><strong>${titleLead}:</strong> ${inner}</p>`;
      });
      if (idx !== 0) {
        return contextualizedBase;
      }
      if (contextualizedBase.includes(BOOST_HTML_MARKER)) return contextualizedBase;
      const add = buildAdditiveSpec(guideId, loc);
      const withP1Link = injectLinkIntoFirstParagraph(contextualizedBase, add.p1Href, add.p1Html);
      return `${withP1Link}\n${add.blockHtml}`;
    }),
  }));

  guide.faqs = origFaqs.slice(0, 6).map((faqItem) => ({
    question: createLazyLocalizedString((loc) => {
      const rawQ = faqItem.question?.[loc] || faqItem.question?.en || '';
      const rawA = faqItem.answer?.[loc] || faqItem.answer?.en || '';
      if (/gattopardo|radio\s*rooftop|terrazza\s*21|ma\.re/i.test(`${rawQ} ${rawA}`)) {
        return sanitizePartnerText(buildAdditiveSpec(guideId, loc).cleanFaq[0], loc);
      }
      return scrubExistingPlainText(rawQ, loc);
    }),
    answer: createLazyLocalizedString((loc) => {
      const rawQ = faqItem.question?.[loc] || faqItem.question?.en || '';
      const rawA = faqItem.answer?.[loc] || faqItem.answer?.en || '';
      if (/gattopardo|radio\s*rooftop|terrazza\s*21|ma\.re/i.test(`${rawQ} ${rawA}`)) {
        return sanitizePartnerText(buildAdditiveSpec(guideId, loc).cleanFaq[1], loc);
      }
      return scrubExistingPlainText(rawA, loc);
    }),
  }));
}

function applyFullRooftopExpansionToG87(guide: Guide): void {
  const tagged = guide as Guide & { [BOOSTED_GUIDE_FLAG]?: boolean };
  if (tagged[BOOSTED_GUIDE_FLAG]) return;
  tagged[BOOSTED_GUIDE_FLAG] = true;

  const snapshot: Guide = {
    ...guide,
    sections: [...(guide.sections || [])],
    faqs: [...(guide.faqs || [])],
  };

  guide.dateModified = '2026-12-07';
  guide.title = createLazyLocalizedString((loc) => renderPanoramicRooftopsNye2027Guide(loc, snapshot).title);
  guide.excerpt = createLazyLocalizedString((loc) => renderPanoramicRooftopsNye2027Guide(loc, snapshot).excerpt);
  guide.sections = [0, 1, 2, 3, 4, 5].map((idx) => ({
    id: `g-87-sec-${idx + 1}`,
    heading: createLazyLocalizedString((loc) => renderPanoramicRooftopsNye2027Guide(loc, snapshot).sections[idx].heading),
    content: createLazyLocalizedString((loc) => renderPanoramicRooftopsNye2027Guide(loc, snapshot).sections[idx].content),
  }));
  guide.faqs = [0, 1, 2, 3, 4, 5].map((idx) => ({
    question: createLazyLocalizedString((loc) => renderPanoramicRooftopsNye2027Guide(loc, snapshot).faqs[idx].question),
    answer: createLazyLocalizedString((loc) => renderPanoramicRooftopsNye2027Guide(loc, snapshot).faqs[idx].answer),
  }));
}

function buildSuperGPillarGuideG153(): Guide {
  const sections: GuideSection[] = [0, 1, 2, 3, 4, 5].map((idx) => ({
    id: `g-153-sec-${idx + 1}`,
    heading: createLazyLocalizedString((loc) => renderSuperGAllLocations2027Guide(loc).sections[idx].heading),
    content: createLazyLocalizedString((loc) => renderSuperGAllLocations2027Guide(loc).sections[idx].content),
  }));
  const faqs: FAQ[] = [0, 1, 2, 3, 4, 5].map((idx) => ({
    question: createLazyLocalizedString((loc) => renderSuperGAllLocations2027Guide(loc).faqs[idx].question),
    answer: createLazyLocalizedString((loc) => renderSuperGAllLocations2027Guide(loc).faqs[idx].answer),
  }));
  return {
    id: 'g-153',
    slugs: createDynamicG153Slugs(),
    title: createLazyLocalizedString((loc) => renderSuperGAllLocations2027Guide(loc).title),
    excerpt: createLazyLocalizedString((loc) => renderSuperGAllLocations2027Guide(loc).excerpt),
    sections,
    faqs,
    relatedGenres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.LIVE_MUSIC],
    author: 'Nightlife Milan Editorial Desk',
    datePublished: '2026-12-07',
    dateModified: '2026-12-07',
    image: '/images/venues/editorial/super-g-cortina-card.webp',
  };
}

export function getPartnerBoost20261207DisplayHeadline(
  guideId: string,
  locale: LocaleCode,
): string | null {
  const lx = lex(locale);
  if (guideId === 'g-153') return sanitizePartnerText(lx.sg_disp, locale);
  if (guideId === 'g-87') return sanitizePartnerText(lx.r87_disp, locale);
  return null;
}

function applyScrubOnlyToWaveGuide(guide: Guide): void {
  const tagged = guide as Guide & { [BOOSTED_GUIDE_FLAG]?: boolean };
  if (tagged[BOOSTED_GUIDE_FLAG]) return;
  tagged[BOOSTED_GUIDE_FLAG] = true;

  const origTitle = guide.title;
  const origExcerpt = guide.excerpt;
  const origSections = guide.sections.map((s) => ({
    id: s.id,
    heading: s.heading,
    content: s.content,
  }));
  const origFaqs = (guide.faqs || []).map((f) => ({
    question: f.question,
    answer: f.answer,
  }));

  guide.title = createLazyLocalizedString((loc) =>
    scrubExistingPlainText(origTitle?.[loc] || origTitle?.en || '', loc),
  );
  guide.excerpt = createLazyLocalizedString((loc) =>
    scrubExistingPlainText(origExcerpt?.[loc] || origExcerpt?.en || '', loc),
  );
  guide.sections = origSections.map((sec) => ({
    id: sec.id,
    heading: createLazyLocalizedString((loc) =>
      scrubExistingPlainText(sec.heading?.[loc] || sec.heading?.en || '', loc),
    ),
    content: createLazyLocalizedString((loc) =>
      scrubExistingGuideHtml(sec.content?.[loc] || sec.content?.en || '', loc),
    ),
  }));
  guide.faqs = origFaqs.map((faqItem) => ({
    question: createLazyLocalizedString((loc) =>
      scrubExistingPlainText(faqItem.question?.[loc] || faqItem.question?.en || '', loc),
    ),
    answer: createLazyLocalizedString((loc) =>
      scrubExistingPlainText(faqItem.answer?.[loc] || faqItem.answer?.en || '', loc),
    ),
  }));
}

export function applyPartnerBoost20261207(guidesList: Guide[]): void {
  if (!guidesList.some((g) => g.id === 'g-153')) {
    guidesList.push(buildSuperGPillarGuideG153());
  }

  const additiveIds: AdditiveGuideId[] = [
    'g-126',
    'g-15',
    'g-147',
    'g-16',
    'g-125',
    'g-18',
    'g-32',
    'g-137',
  ];
  const waveScrubIds = new Set(['g-127', 'g-130', 'g-146', 'g-148', 'g-149']);

  for (const g of guidesList) {
    if (g.id === 'g-87') {
      applyFullRooftopExpansionToG87(g);
    } else if ((additiveIds as string[]).includes(g.id)) {
      applyAdditiveUpgradeToExistingGuide(g, g.id as AdditiveGuideId);
    } else if (waveScrubIds.has(g.id)) {
      applyScrubOnlyToWaveGuide(g);
    }
  }
}
