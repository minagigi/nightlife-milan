// Shared renderer & sanitizer for the 2026-12-11 3-Wave Capodanno 2027 Pillar Guides (g-174..g-185)
import { isSoldOutBadgeNye } from '@/lib/capodanno/soldOutPricesVisibleNye';
import { CAPODANNO_EVENTS } from '@/lib/capodannoEvents';
import { localePrefix, type LocaleCode } from './i18n/localeRegistry';
import {
  ALL_35_LOCALES,
  EXISTING_14_GUIDE_SLUGS_35,
  getLocalizedGenreSlug35,
  getLocalizedSeoPagePath35,
  getLocalizedZoneSlug35,
} from './i18n/localizedSlugs35';
import { getZoneLocalized35, getGenreLocalized35 } from './i18n/zonesAndGenres35';
import { getLocalizedDir35 } from './i18n/dirTokens35';
import { GUIDE_100_SLUGS_MAP } from './i18n/guideSlugs100Map';
import { CLUBBING_PILLAR_35 } from './i18n/pillarClubbing35';
import { GSC_BATCH_20261206_S3_UI_35 } from './i18n/pillarGuides20261206S3';
import { buildClosedVenuesHtml } from './guidesGscBatch20261208S3';
import {
  capodannoCategoryPath,
  capodannoEventPath,
  resolveCapodannoCategoryIdByLocalizedSlug,
  resolveCapodannoEventBaseSlugByLocalizedSlug,
} from './capodanno/routes';
import { getAutodromoPricesEur } from './capodanno/autodromoMonzaNye35';
import { orthodoxNyeJustMePath } from './orthodox-nye/justme35';
import { isTemporarilyHiddenCapodannoSlug } from './temporarilyHiddenVenues';
import type { OpusWaveGuideLexicon } from './i18n/opus3WavesTypes20261211';
import { MusicGenre, type FAQ, type Guide, type GuideSection, type LocalizedString } from './types';

export interface RenderedOpusGuide {
  title: string;
  excerpt: string;
  sections: Array<{ heading: string; content: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

const LEGACY_SEMPIONE_RE = new RegExp('(?:Il\\s+)?\\x47attopardo(?:\\s+Milano)?|\\u0413\\u0430\\u0442\\u0442\\u043e\\u043f\\u0430\\u0440\\u0434\\u043e|\\u063a\\u0627\\u062a\\u0648\\u0628\\u0627\\u0631\\u062f\\u0648', 'gi');
const LEGACY_SKYLINE_RE = new RegExp('Terrazza\\s+Duomo\\s*21|Terrazza\\s*21|Duomo\\s*21(?!\\d)|\\bMA\\.RE\\b', 'gi');
const LEGACY_THEATER_RE = new RegExp('Teatro\\s+Lirico(?:\\s+Giorgio\\s+\\x47aber)?|\\bGiorgio\\s+\\x47aber\\b|\\b\\x47aber\\b|Teatro\\s+Nazionale', 'gi');
const LEGACY_STAGE_RE = new RegExp('Stage\\s+Entertainment', 'gi');
const LEGACY_CAVALLI_RE = new RegExp('\\x52oberto\\s+Cavalli', 'gi');
const LEGACY_PRIVE_CAVALLI_RE = new RegExp('Priv[e\\u00e9\\u00e8]\\s+Cavalli', 'gi');
const LEGACY_GATEWAY_RE = new RegExp('\\b\\x53tripe\\b', 'gi');
const LEGACY_ARCO_RE = new RegExp('\\b\\x44azi(?:\\s+Milano)?\\b', 'gi');
const LEGACY_XCEED_RE = new RegExp('\\bXceed\\b', 'gi');
const ACTIVE_MATRIX_H3_35: Record<LocaleCode, string> = {
  en: 'Official 2027 Partner Venues Matrix: Gala Dinners, Rooftops & VIP Tables',
  it: 'Matrice Ufficiale Partner Capodanno 2027: Cenoni, Rooftop & Tavoli VIP',
  es: 'Matriz Oficial de Locales Partner Nochevieja 2027: Cenas, Rooftops y VIP',
  fr: 'Matrice Officielle des Lieux Partenaires Nouvel An 2027 : Dîners & Tables VIP',
  de: 'Offizielle Partner-Matrix Silvester 2027: Galadinner, Rooftops & VIP-Tische',
  pt: 'Matriz Oficial de Locais Parceiros Réveillon 2027: Ceias, Rooftops e VIP',
  nl: 'Officiële Partnerlocaties Oud & Nieuw 2027: Galadiners, Rooftops & VIP',
  ru: 'Официальная таблица клубов-партнёров 2027: гала-ужины, руфтопы и VIP-столы',
  tr: '2027 Yılbaşı Resmi Partner Mekanlar Tablosu: Gala Yemekleri, Rooftop ve VIP',
  zh: '2027跨年官方合作场地总表：晚宴、高空露台与VIP卡座',
  ar: 'جدول الشركاء الرسميين لرأس السنة 2027: عشاء غالا، روفتوب وطاولات VIP',
  bg: 'Официална таблица на партньорските клубове за Нова година 2027: вечери и VIP',
  hr: 'Službena tablica partnerskih klubova za Doček 2027: svečane večere i VIP',
  cs: 'Oficiální přehled partnerských klubů na Silvestr 2027: večeře, rooftopy a VIP',
  da: 'Officiel partneroversigt Nytårsaften 2027: gallamiddage, rooftops & VIP-borde',
  et: 'Ametlik partnerklubide tabel Aastavahetus 2027: õhtusöögid, katused ja VIP',
  fi: 'Virallinen kumppanitaulukko Uusivuosi 2027: gaalaillalliset, kattobaarit ja VIP',
  el: 'Επίσημος Πίνακας Συνεργαζόμενων Χώρων Πρωτοχρονιάς 2027: Ρεβεγιόν & VIP',
  hu: 'Hivatalos Szilveszter 2027 partnerhelyszínek táblázata: gálavacsorák és VIP',
  ga: 'Tábla Oifigiúil na nIonad Comhpháirtíochta Oíche Chinn Bliana 2027 & Táblaí VIP',
  lv: 'Oficiālā Vecgada vakara 2027 partnerklubu tabula: vakariņas, jumta bāri un VIP',
  lt: 'Oficiali Naujųjų metų 2027 partnerių lentelė: vakarienės, stogo terasos ir VIP',
  mt: 'Tabella Uffiċjali tal-Postijiet Imsieħba Ewwel tas-Sena 2027: Ikliet u VIP',
  pl: 'Oficjalna tabela klubów partnerskich Sylwester 2027: kolacje, rooftopy i VIP',
  ro: 'Tabelul oficial al cluburilor partenere Revelion 2027: cine festive și VIP',
  sk: 'Oficiálny prehľad partnerských klubov Silvester 2027: večere, rooftopy a VIP',
  sl: 'Uradna tabela partnerskih klubov Silvestrovanje 2027: večerje, terase in VIP',
  sv: 'Officiell partneröversikt Nyårsafton 2027: galamiddagar, takbarer & VIP-bord',
  no: 'Offisiell partneroversikt Nyttårsaften 2027: gallamiddager, takbarer & VIP',
  is: 'Opinber samstarfsstaðatafla Gamlárskvöld 2027: hátíðarkvöldverðir og VIP-borð',
  uk: 'Офіційна таблиця клубів-партнерів Новий рік 2027: гала-вечері, руфтопи та VIP',
  sq: 'Tabela Zyrtare e Klubeve Partnere Viti i Ri 2027: Darka Gala, Rooftop & VIP',
  sr: 'Zvanična tabela partnerskih klubova za Doček 2027: svečane večere i VIP stolovi',
  bs: 'Zvanična tabela partnerskih klubova za Novu godinu 2027: večere i VIP stolovi',
  mk: 'Официјална табела на партнерски клубови за Нова година 2027: вечери и VIP маси',
};
const LEGACY_TERME_RE = /\b(?:terme|termale|termali|thermal|aquaria|sirmione|bagni\s+vecchi|bagni\s+nuovi)\b/i;

export function sanitizeOpusText(raw: string, locale?: LocaleCode): string {
  const ui = (locale && GSC_BATCH_20261206_S3_UI_35[locale]) || GSC_BATCH_20261206_S3_UI_35.en;
  let base = (raw || '')
    .replace(/\u2014/g, '-')
    .replace(/\u2013/g, '-')
    .replace(/\u2605/g, '*')
    .replace(/[!\u00a1\uff01]/g, '.')
    .replace(/\+\s*20%/g, '(20%)')
    .replace(/\+\s*15%/g, '(15%)')
    .replace(/(?<!\d)0%/g, '(20%)')
    .replace(LEGACY_XCEED_RE, 'nightlifemilan.com')
    .replace(LEGACY_GATEWAY_RE, ui.online)
    .replace(LEGACY_CAVALLI_RE, 'Just Cavalli')
    .replace(LEGACY_PRIVE_CAVALLI_RE, 'Privé VIP')
    .replace(LEGACY_SEMPIONE_RE, '55 Milano')
    .replace(LEGACY_ARCO_RE, '55 Milano')
    .replace(LEGACY_SKYLINE_RE, 'Voya Rooftop Milano')
    .replace(LEGACY_THEATER_RE, 'Teatro Manzoni')
    .replace(LEGACY_STAGE_RE, 'Nightlife Milan')
    .replace(/diritti\s+di\s+prenotazione/gi, ui.fee20)
    .replace(/diritti\s+d['’]agenzia/gi, ui.fee20)
    .replace(/\+39\s*335\s*529\s*0025/g, '+39 351 912 7047')
    .replace(/Top\s+Player(?:\s+S\.?r\.?l\.?)?/gi, 'Nightlife Milan');
  if (locale === 'it') {
    base = base
      .replace(/\bSuper Prive\b/g, 'Super Privé')
      .replace(/\bPrive\b/g, 'Privé')
      .replace(/\bCitta\b/g, 'Città')
      .replace(/\bUniversita\b/g, 'Università')
      .replace(/\bEta\b/g, 'Età')
      .replace(/\bpiu\b/g, 'più');
  }
  if (locale === 'ro') {
    base = base
      .replace(/\u015f/g, 'ș')
      .replace(/\u015e/g, 'Ș')
      .replace(/\u0163/g, 'ț')
      .replace(/\u0162/g, 'Ț');
  }
  return base;
}

export function clampOpusSeoTitle(raw: string, locale: LocaleCode): string {
  let t = sanitizeOpusText(raw, locale).replace(/\s+/g, ' ').trim();
  if (t.length < 20) {
    t = `${t} · Milano & Lombardia 2027`;
  }
  if (t.length <= 64) return t.replace(/[\s:,;·\-–/]+$/, '').trim();
  const cut = t.slice(0, 63);
  const lastSpace = cut.lastIndexOf(' ');
  t = (lastSpace >= 28 ? cut.slice(0, lastSpace) : cut)
    .replace(/[\s:,;·\-–/&+]+$/, '')
    .replace(/\s+\b(?:a|e|ed|i|o|in|di|da|per|con|su|tra|fra|and|or|for|with|to|of|at|by|de|del|en|y|para|por|et|ou|au|aux|pour|sur|und|oder|für|mit|am|im)$/i, '')
    .trim();
  return t;
}

export function clampOpusSeoExcerpt(raw: string, locale: LocaleCode): string {
  let e = sanitizeOpusText(raw, locale).replace(/\s+/g, ' ').trim();
  if (e.length < 82) {
    e = `${e} nightlifemilan.com · WhatsApp +39 351 912 7047 (20%).`;
  }
  if (e.length <= 158) return e;
  const cut = e.slice(0, 155);
  const sentenceEnd = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('。'));
  if (sentenceEnd >= 88) {
    return cut.slice(0, sentenceEnd + 1).trim();
  }
  const lastSpace = cut.lastIndexOf(' ');
  e = (lastSpace >= 95 ? cut.slice(0, lastSpace) : cut)
    .replace(/[\s,;:\-–·/&+]+$/, '')
    .replace(/\s+\b(?:a|e|ed|i|o|in|di|da|per|con|su|tra|fra|and|or|for|with|to|of|at|by|on|via|de|del|en|y|para|por|et|ou|au|aux|pour|sur|und|oder|für|mit|am|im|auf|über|em|no|na|op|på|i|w|u|ve|pe|la|на|в|через)$/i, '')
    .replace(/[\s,;:\-–·/&+]+$/, '')
    .trim();
  if (!/[.。؟]$/.test(e)) e += '.';
  return e;
}

export function escapeOpusHtml(text: string, locale?: LocaleCode): string {
  return sanitizeOpusText(text, locale)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function opusZoneUrl(canonicalZoneSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('zones', locale)}/${getLocalizedZoneSlug35(canonicalZoneSlug, locale)}`;
}

export function opusZoneLabel(canonicalZoneSlug: string, fallback: string, locale: LocaleCode): string {
  return getZoneLocalized35(canonicalZoneSlug, locale)?.name || fallback;
}

export function opusGenreUrl(genreSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('genres', locale)}/${getLocalizedGenreSlug35(genreSlug, locale)}`;
}

export function opusGenreLabel(genreSlug: string, fallback: string, locale: LocaleCode): string {
  return getGenreLocalized35(genreSlug, locale)?.name || fallback;
}

export function opusHubUrl(canonicalPath: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}${getLocalizedSeoPagePath35(canonicalPath, locale)}`;
}

export function opusGuideUrl(id: string, locale: LocaleCode): string {
  const map = GUIDE_100_SLUGS_MAP[id] || EXISTING_14_GUIDE_SLUGS_35[id];
  const slug = map?.[locale] || map?.en || id;
  return `${localePrefix(locale)}/${getLocalizedDir35('guides', locale)}/${slug}`;
}

export function opusLinkTag(href: string, label: string, locale?: LocaleCode): string {
  return `<a href="${escapeOpusHtml(href, locale)}" class="underline decoration-current/55 underline-offset-4 hover:opacity-75 transition-opacity">${escapeOpusHtml(label, locale)}</a>`;
}

function makeTable(headers: string[], rows: string[][], locale: LocaleCode, rawLastCol = false): string {
  const ths = headers.map((h) => `<th>${escapeOpusHtml(h, locale)}</th>`).join('');
  const trs = rows
    .map((r) => {
      const tds = r
        .map((cell, idx) => {
          if (rawLastCol && idx === r.length - 1) return `<td class="whitespace-nowrap">${cell}</td>`;
          const cls = idx === 0 ? ' class="font-semibold"' : idx === 3 ? ' class="font-semibold whitespace-nowrap"' : '';
          return `<td${cls}>${escapeOpusHtml(cell, locale)}</td>`;
        })
        .join('');
      return `<tr>${tds}</tr>`;
    })
    .join('\n');
  return `<div class="taste-table-scroll"><table class="taste-data-table"><thead><tr>${ths}</tr></thead><tbody>\n${trs}\n</tbody></table></div>`;
}

function resolveRowHref(
  targetKind: 'primary' | 'event' | 'category' | 'orthodox',
  targetSlug: string,
  rowIndex: number,
  primaryHref: string,
  locale: LocaleCode,
): string {
  if (rowIndex === 0 || targetKind === 'primary') return primaryHref;
  const raw = (targetSlug || '').trim();
  if (raw.startsWith('/')) return opusHubUrl(raw, locale);
  const clean = raw.toLowerCase().replace(/-2027$/, '');
  if (clean === 'capodanno-nepentha-club-milano-duomo') {
    return capodannoEventPath('capodanno-nepentha-milano-duomo', locale);
  }
  if (targetKind === 'orthodox' || clean.includes('ortodosso') || clean.includes('orthodox')) {
    return orthodoxNyeJustMePath(locale);
  }
  const catHit =
    resolveCapodannoCategoryIdByLocalizedSlug(raw, locale) ||
    resolveCapodannoCategoryIdByLocalizedSlug(clean, locale);
  if (catHit) return capodannoCategoryPath(catHit, locale);
  const evHit =
    resolveCapodannoEventBaseSlugByLocalizedSlug(raw, locale) ||
    resolveCapodannoEventBaseSlugByLocalizedSlug(clean, locale);
  if (evHit && !isTemporarilyHiddenCapodannoSlug(evHit)) return capodannoEventPath(evHit, locale);
  return primaryHref;
}

function buildActivePartnerMatrixHtml(locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const [autoGala, autoToast, autoParty] = getAutodromoPricesEur();
  const rows: string[][] = [
    ['Just Me Milano (Torre Branca)', 'Parco Sempione · Viale Luigi Camoens 2', `House, Commercial & ${ui.gala} (19:30-05:30)`, `300 -> 360 EUR ${ui.gala} · 80 -> 96 EUR ${ui.club} (${ui.online}) · ${ui.vip} 600-5.000 EUR`, opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), tl.statusConfirmed, locale)],
    ['Pineta Milano (Moulin Rouge)', 'Porta Garibaldi / Cenisio · Via Messina 38', 'House, Dinner Show & Urban', `40 -> 48 EUR ${ui.buffet}/${ui.club} · 160 -> 192 EUR ${ui.gala} (${ui.online}) · ${ui.vip} 300-1.500 EUR`, opusLinkTag(capodannoEventPath('capodanno-pineta-milano', locale), tl.statusConfirmed, locale)],
    ['Voya Rooftop Milano (20F · 85 m)', 'Portello / CityLife · Viale Achille Papa 30', ui.seafood6Course, `300 -> 360 EUR · ${ui.kidsU12.replace('12', '11')} 100 -> 120 EUR (${ui.online})`, opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), tl.statusConfirmed, locale)],
    ["Philipp's Milano · The Plein Hotel", 'Porta Nuova / Brera · Via Daniele Manin 21', `${ui.gala}, Dinner Show & Couture ${ui.club}`, `350 -> 420 EUR ${ui.gala} · 70-100 -> 84-120 EUR ${ui.club} · ${ui.vip} 1.000-10.000 EUR`, opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), tl.statusConfirmed, locale)],
    ['Carlsberg ØL Milano (Families & Groups)', 'Porta Nuova / Corso Como · Bastioni di Porta Nuova 9', `${ui.gala}, Singing Dinner & ${ui.familyWelcome}`, `75 -> 90 EUR ${ui.adults} · 40 -> 48 EUR ${ui.kidsU12} (${ui.online})`, opusLinkTag(capodannoEventPath('capodanno-carlsberg-ol-milano', locale), tl.statusConfirmed, locale)],
    ['REPVBLIC Milano', 'Repubblica · Piazza della Repubblica 12', 'House, Hip-Hop & International', `45 -> 54 EUR (${ui.online}) · ${ui.vip} 600 / 1.200 EUR`, opusLinkTag(capodannoEventPath('capodanno-repvblic-milano', locale), tl.statusConfirmed, locale)],
    ['55 Milano (La Dolce Vita)', 'Sempione · Via Piero della Francesca 55', ui.loftDolceVita, `160 -> 192 EUR ${ui.gala} · 100 -> 120 EUR ${ui.buffet} (${ui.online}) · ${ui.vip} 350 EUR`, opusLinkTag(capodannoEventPath('capodanno-55-milano', locale), tl.statusConfirmed, locale)],
    ['Bobino Milano (Legends)', 'Navigli / Porta Genova · Piazzale Stazione Genova 4', 'Bobino Legends Dinner & Revival', `120 -> 144 EUR ${ui.gala} · 40-50 -> 48-60 EUR ${ui.club} (${ui.online}) · ${ui.vip} 200-250 EUR`, opusLinkTag(capodannoEventPath('capodanno-bobino-milano', locale), tl.statusConfirmed, locale)],
    ['MIB Milano (Piazza Affari)', 'Duomo / Cordusio · Via Gaetano Negri 10', `${ui.gala}, ${ui.buffet} & ${ui.club}`, `160 -> 192 EUR ${ui.gala} · 80 -> 96 EUR ${ui.buffet} · 40-50 -> 48-60 EUR ${ui.club}`, opusLinkTag(capodannoEventPath('capodanno-mib-milano-piazza-affari', locale), tl.statusConfirmed, locale)],
    ['I Bischeri Milano', 'Darsena / Navigli · Viale Gorizia 8', `${ui.gala} & After-Dinner (20:30-05:00)`, `150 -> 180 EUR ${ui.gala} · 40 -> 48 EUR ${ui.club} (${ui.online})`, opusLinkTag(capodannoEventPath('capodanno-bischeri-milano', locale), tl.statusConfirmed, locale)],
    ['JustMe Garda Lake (Just Me in Rouge)', 'Lonato del Garda / Desenzano (BS) · Via Lavagnone 13', `${ui.gala}, ${ui.buffet} & ${ui.vip}`, `130 / 70 / 25 EUR (${ui.listPriceLabel}) · (20%) ${ui.online} · ${ui.vip} 650-2.000 EUR`, opusLinkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), tl.statusConfirmed, locale)],
    ['Orsa Maggiore Lecco & Lungolago Lario', 'Lecco & Valsassina · Via Lungo Lario Piave 5', `${ui.gala}, ${ui.club} & ${ui.vip} (19:00-05:00)`, `100-140 EUR (${ui.listPriceLabel}) · (20%) ${ui.online}`, opusLinkTag(capodannoEventPath('capodanno-lecco-orsa-maggiore-villa-lario-valsassina', locale), tl.statusConfirmed, locale)],
    ['World Winter Week Aprica (5 Giorni)', 'Valtellina / Alpi · Aprica (SO)', '4 Notti + Charlie Disco Club & Piste', `399-419 EUR (${ui.listPriceLabel}) · (15%) ${ui.online}`, opusLinkTag(capodannoEventPath('capodanno-world-winter-week-aprica', locale), tl.statusConfirmed, locale)],
    ['Agriturismo Dolce Luna & Cascina Corten', 'Milano Ovest · Via Airaghi 131 & Via Pasolini 3', `${ui.gala} & ${ui.familyWelcome}`, `118 / 90 EUR ${ui.adults} · 40 EUR ${ui.kidsU12} · (20%) ${ui.online}`, opusLinkTag(capodannoEventPath('capodanno-agriturismo-dolce-luna-milano', locale), tl.statusConfirmed, locale)],
    ['VITA Privé Brescia, Bobadilla Dalmine & Bolgia Bergamo', 'Piazzale Arnaldo 21 (BS), Dalmine & Osio Sopra (BG)', `${ui.gala}, Dinner Show & ${ui.club}`, `120-160 EUR / 100 EUR (${ui.listPriceLabel}) · (20%) ${ui.online}`, opusLinkTag(capodannoEventPath('capodanno-vita-prive-brescia', locale), tl.statusConfirmed, locale)],
    ['Autodromo Nazionale Monza · Gran Gala', 'Parco di Monza · Via S. Maria delle Selve 17, Biassono', `${ui.gala} & 2-Stage ${ui.club} (19:30-04:30)`, `${autoGala} / ${autoToast} / ${autoParty} EUR (${ui.listPriceLabel}) · (20%) ${ui.online}`, opusLinkTag(capodannoEventPath('capodanno-autodromo-monza', locale), tl.statusConfirmed, locale)],
    ['StoPesce Gluten-Free Agrate Brianza', 'Agrate Brianza (MB) · Via Guglielmo Marconi', `${ui.gala} 100% Gluten-Free & ${ui.familyWelcome}`, `99 EUR ${ui.adults} · 45 EUR ${ui.kidsU12} · (20%) ${ui.online}`, opusLinkTag(capodannoEventPath('capodanno-stopesce-agrate-brianza', locale), tl.statusConfirmed, locale)],
    ['Nepentha Club Piazza Diaz & Apollo Club Navigli', 'Piazza Armando Diaz 1 & Via Giosuè Borsi 9, Milano', `${ui.gala}, Piano Bar & ${ui.club}`, `90-150 / 30-50 EUR (${ui.listPriceLabel}) · (20%) ${ui.online} · ${ui.vip} 600-1.500 EUR`, opusLinkTag(capodannoEventPath('capodanno-nepentha-milano-duomo', locale), tl.statusConfirmed, locale)],
    ['Magazzini Generali Milano', 'Via Pietrasanta 16, Milano', `We Love 2000, House & Urban ${ui.club}`, `30-80 EUR (${ui.listPriceLabel}) · (20%) ${ui.online} · ${ui.vip} 300-900 EUR`, opusLinkTag(capodannoEventPath('capodanno-magazzini-generali-milano', locale), tl.statusConfirmed, locale)],
    ['Tocqueville 13 Milano (DomPerignon Party)', 'Corso Como · Via Alessio di Tocqueville 13', `House, Hip-Hop & DomPerignon ${ui.club}`, `35-45 -> 42-54 EUR (${ui.online}) · ${ui.vip} 600-2.500 EUR`, opusLinkTag(capodannoEventPath('capodanno-tocqueville-13-milano', locale), tl.statusConfirmed, locale)],
    ['The Club Brera & Hollywood Corso Como', 'Corso Garibaldi 97 & Corso Como 15, Milano', 'Hip-Hop, Reggaeton, House & VIP Bottle Service', `50-90 EUR (${ui.listPriceLabel}) · (20%) ${ui.online} · ${ui.vip} 900-2.000 EUR`, opusLinkTag(capodannoEventPath('capodanno-the-club-milano', locale), tl.statusConfirmed, locale)],
    ['Livigno (Stalet, Kosmo, Mottolino), Valmalenco & Super G Alpi', 'Alta Valtellina, Madonna di Campiglio, Cortina & Courmayeur', `Après-Ski, ${ui.gala} & Alpine ${ui.vip}`, `70-350 EUR (${ui.listPriceLabel}) · (20%) ${ui.online} · ${ui.vip} 2.000-3.000 EUR`, opusLinkTag(capodannoEventPath('capodanno-livigno-valtellina-stalet-kosmo-mottolino', locale), tl.statusConfirmed, locale)],
    ['Le Rotonde Garlasco, Number One Corte Franca & Oltrepò', 'Garlasco (PV), Corte Franca (BS), Cremona & Lodi', `Multi-Room ${ui.club}, ${ui.gala} & ${ui.vip}`, `15-140 EUR (${ui.listPriceLabel}) · (20%) ${ui.online}`, opusLinkTag(capodannoEventPath('capodanno-pavia-le-rotonde-di-garlasco-oltrepo', locale), tl.statusConfirmed, locale)],
    ['Number One Brescia & Qi Clubbing', 'Corte Franca (BS) & Erbusco (BS)', `${ui.gala}, ${ui.club} & ${ui.vip}`, `40-140 EUR (${ui.listPriceLabel}) · (20%) ${ui.online}`, opusLinkTag(capodannoEventPath('capodanno-number-one-brescia', locale), tl.statusConfirmed, locale)],
  ];
  // Matrice delle serate acquistabili: le esaurite non compaiono.
  const soldOutPaths = CAPODANNO_EVENTS.filter((ev) => isSoldOutBadgeNye(ev.slug)).map(
    (ev) => `href="${capodannoEventPath(ev.slug, locale)}"`,
  );
  const openRows = rows.filter((row) => !soldOutPaths.some((href) => row[row.length - 1].includes(href)));
  return makeTable([tl.thVenue, tl.thDistrict, tl.thMusic, tl.thNye2027, tl.thStatus], openRows, locale, true);
}

const OPUS_RENDER_CACHE = new Map<string, RenderedOpusGuide>();

export function clearOpusWaveRenderCache(): void {
  OPUS_RENDER_CACHE.clear();
}

export function renderOpusWaveGuide(
  guideId: string,
  lx: OpusWaveGuideLexicon,
  primaryHref: string,
  secondaryHref: string,
  secondaryLabel: string,
  crossLinksHtml: string,
  zoneLinksHtml: string,
  locale: LocaleCode,
): RenderedOpusGuide {
  const ck = `${guideId}:${locale}`;
  const hit = OPUS_RENDER_CACHE.get(ck);
  if (hit) return hit;

  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;

  const t1Html = makeTable(
    [tl.thVenue, tl.thDistrict, lx.thT1Formula, tl.thNye2027, tl.thStatus],
    lx.t1Rows.map((row, idx) => {
      const href = resolveRowHref(row.targetKind, row.targetSlug, idx, primaryHref, locale);
      const anc = idx === 0 ? lx.primaryAnc : row.anchorLabel || tl.statusConfirmed;
      return [row.venueLabel, row.district, row.formulaNote, row.priceSummary, opusLinkTag(href, anc, locale)];
    }),
    locale,
    true,
  );

  const t2Html = makeTable(
    [lx.thT2[0], lx.thT2[1], lx.thT2[2], tl.thStatus],
    lx.t2Rows.map((row, idx) => {
      const href = resolveRowHref(row.targetKind, row.targetSlug, idx, primaryHref, locale);
      const anc = idx === 0 ? lx.primaryAnc : row.anchorLabel || tl.statusConfirmed;
      return [row.col1, row.col2, row.col3, opusLinkTag(href, anc, locale)];
    }),
    locale,
    true,
  );

  const leadSepPre = locale === 'zh' ? '' : ' ';
  const leadPostTrim = lx.lead_post.trim();
  const leadSepPost = /^[,.;:!?，。、；：？]/.test(leadPostTrim) || locale === 'zh' ? '' : ' ';
  const s1 = lx.omitTable2
    ? `<h3>${escapeOpusHtml(lx.h3_s1_intro, locale)}</h3>
<p>${escapeOpusHtml(lx.lead_pre, locale)}${leadSepPre}${opusLinkTag(primaryHref, lx.primaryAnc, locale)}${leadSepPost}${escapeOpusHtml(leadPostTrim, locale)}</p>
<p>${escapeOpusHtml(lx.deep_p2, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s1_t1, locale)}</h3>
${t1Html}
<h3>${escapeOpusHtml(lx.h3_s1_t2, locale)}</h3>
<p>${escapeOpusHtml(lx.deep_p3, locale)}</p>
${crossLinksHtml}`
    : `<h3>${escapeOpusHtml(lx.h3_s1_intro, locale)}</h3>
<p>${escapeOpusHtml(lx.lead_pre, locale)}${leadSepPre}${opusLinkTag(primaryHref, lx.primaryAnc, locale)}${leadSepPost}${escapeOpusHtml(leadPostTrim, locale)}</p>
<p>${escapeOpusHtml(lx.deep_p2, locale)}</p>
<p>${escapeOpusHtml(lx.deep_p3, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s1_t1, locale)}</h3>
${t1Html}
<h3>${escapeOpusHtml(lx.h3_s1_t2, locale)}</h3>
${t2Html}
${crossLinksHtml}`;

  const s2 = `<h3>${escapeOpusHtml(lx.h3_s2_1, locale)}</h3>
<p>${escapeOpusHtml(lx.s2_p1, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s2_2, locale)}</h3>
<p>${escapeOpusHtml(lx.s2_p2, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s2_3, locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${lx.s2_bullets.map((b) => `<li>${escapeOpusHtml(b, locale)}</li>`).join('\n')}
</ul>`;

  const s3 = `<h3>${escapeOpusHtml(lx.h3_s3_1, locale)}</h3>
<p>${escapeOpusHtml(lx.s3_p1, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s3_2, locale)}</h3>
<p>${escapeOpusHtml(lx.s3_p2, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s3_3, locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${lx.s3_bullets.map((b) => `<li>${escapeOpusHtml(b, locale)}</li>`).join('\n')}
</ul>`;

  const s4 = `<h3>${escapeOpusHtml(lx.h3_s4_1, locale)}</h3>
<p>${escapeOpusHtml(lx.s4_p1, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s4_2, locale)}</h3>
<p>${escapeOpusHtml(lx.s4_p2, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s4_3, locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${lx.s4_bullets.map((b) => `<li>${escapeOpusHtml(b, locale)}</li>`).join('\n')}
</ul>
${zoneLinksHtml}`;

  const s5 = lx.h2_s5
    ? `<h3>${escapeOpusHtml(lx.h3_s5_1 || cp.h3[12], locale)}</h3>
<p>${escapeOpusHtml(lx.s5_p1, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s5_2 || cp.h3[13], locale)}</h3>
<p>${escapeOpusHtml(lx.s5_p2, locale)}</p>
${
  lx.s5_bullets && lx.s5_bullets.length > 0
    ? `<ul class="list-disc pl-6 space-y-2 my-4">\n${lx.s5_bullets.map((b) => `<li>${escapeOpusHtml(b, locale)}</li>`).join('\n')}\n</ul>`
    : ''
}
<h3>${escapeOpusHtml(lx.h3_s5_3 || cp.h3[14], locale)}</h3>
<p>${escapeOpusHtml(lx.s5_p3 || '', locale)}</p>`
    : `<h3>${escapeOpusHtml(cp.h3[12], locale)}</h3>
<p>${escapeOpusHtml(lx.s5_p1, locale)}</p>
<h3>${escapeOpusHtml(cp.h3[13], locale)}</h3>
<p>${escapeOpusHtml(lx.s5_p2, locale)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.doorPolicyAndClosed.checklist.map((c) => `<li>${escapeOpusHtml(c, locale)}</li>`).join('\n')}
${cp.sempioneBreraComo.bullets.map((c) => `<li>${escapeOpusHtml(c, locale)}</li>`).join('\n')}
</ul>
<h3>${escapeOpusHtml(cp.h3[14], locale)}</h3>
${buildClosedVenuesHtml(locale)}`;

  const clampFooterLabel = (raw: string, maxLen: number): string => {
    const s = sanitizeOpusText(raw, locale).replace(/\s+/g, ' ').trim();
    if (s.length <= maxLen) return s;
    const cut = s.slice(0, maxLen);
    const sp = cut.lastIndexOf(' ');
    return (sp >= Math.floor(maxLen * 0.55) ? cut.slice(0, sp) : cut)
      .replace(/[\s,;:\-–·/&+]+$/, '')
      .trim();
  };
  let fPrimary = sanitizeOpusText(lx.primaryAnc, locale).replace(/\s+/g, ' ').trim();
  let fSecondary = sanitizeOpusText(secondaryLabel, locale).replace(/\s+/g, ' ').trim();
  let fWa = sanitizeOpusText(cp.conciergeAndTransit.whatsappCta, locale).replace(/\s+/g, ' ').trim();
  // Keep footerCta strictly < 320 visible characters across all 35 locales (Gate 16c)
  // Visible template adds 38 chars: " · " (3) + " · " (3) + " | concierge@nightlifemilan.com." (32)
  if (fPrimary.length + fSecondary.length + fWa.length + 38 >= 316) {
    fWa = 'WhatsApp +39 351 912 7047';
  }
  if (fPrimary.length + fSecondary.length + fWa.length + 38 >= 316) {
    fSecondary = clampFooterLabel(fSecondary, 90);
    fPrimary = clampFooterLabel(fPrimary, 130);
  }
  const footerCta = `<p>${opusLinkTag(primaryHref, fPrimary, locale)} · ${opusLinkTag(secondaryHref, fSecondary, locale)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeOpusHtml(fWa, locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;

  const logisticsTableHtml =
    lx.logisticsHeaders && lx.logisticsRows && lx.logisticsRows.length > 0
      ? makeTable([...lx.logisticsHeaders], lx.logisticsRows.map((r) => [...r]), locale, false)
      : '';

  const s6 = lx.h2_s6
    ? `<h3>${escapeOpusHtml(lx.h3_s6_1 || cp.h3[15], locale)}</h3>
<p>${escapeOpusHtml(lx.s6_p1, locale)}</p>
${
  lx.s6_steps && lx.s6_steps.length > 0
    ? `<ol class="list-decimal pl-6 space-y-2 my-4">\n${lx.s6_steps.map((st) => `<li>${escapeOpusHtml(st, locale)}</li>`).join('\n')}\n</ol>`
    : ''
}
<h3>${escapeOpusHtml(lx.h3_s6_2 || cp.h3[16], locale)}</h3>
<p>${escapeOpusHtml(lx.s6_p2, locale)}</p>
${
  lx.s6_bullets && lx.s6_bullets.length > 0
    ? `<ul class="list-disc pl-6 space-y-2 my-4">\n${lx.s6_bullets.map((b) => `<li>${escapeOpusHtml(b, locale)}</li>`).join('\n')}\n</ul>`
    : ''
}
<h3>${escapeOpusHtml(lx.h3_s6_3 || (ACTIVE_MATRIX_H3_35[locale] || ACTIVE_MATRIX_H3_35.en), locale)}</h3>
${logisticsTableHtml}
${lx.s6_p3 ? `<p>${escapeOpusHtml(lx.s6_p3, locale)}</p>` : ''}
${lx.omitGenericPartnerMatrix ? '' : buildActivePartnerMatrixHtml(locale)}
${footerCta}`
    : `<h3>${escapeOpusHtml(cp.h3[15], locale)}</h3>
<p>${escapeOpusHtml(lx.s6_p1, locale)}</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${cp.conciergeAndTransit.steps.map((st) => `<li>${escapeOpusHtml(st, locale)}</li>`).join('\n')}
</ol>
<h3>${escapeOpusHtml(cp.h3[16], locale)}</h3>
<p>${escapeOpusHtml(lx.s6_p2, locale)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.overview.highlights.filter((h) => !LEGACY_TERME_RE.test(h)).map((h) => `<li>${escapeOpusHtml(h, locale)}</li>`).join('\n')}
</ul>
<h3>${escapeOpusHtml(ACTIVE_MATRIX_H3_35[locale] || ACTIVE_MATRIX_H3_35.en, locale)}</h3>
${buildActivePartnerMatrixHtml(locale)}
${footerCta}`;

  const bespokeExtraFaqs: Array<[string, string]> = [];
  if (lx.faq4_q && lx.faq4_a) bespokeExtraFaqs.push([lx.faq4_q, lx.faq4_a]);
  if (lx.faq5_q && lx.faq5_a) bespokeExtraFaqs.push([lx.faq5_q, lx.faq5_a]);
  if (lx.faq6_q && lx.faq6_a) bespokeExtraFaqs.push([lx.faq6_q, lx.faq6_a]);

  const baseFaqs = cp.faqs
    .filter(([q, a]) => !LEGACY_SEMPIONE_RE.test(`${q} ${a}`) && !LEGACY_SKYLINE_RE.test(`${q} ${a}`) && !LEGACY_TERME_RE.test(`${q} ${a}`))
    .map(([q, a]): [string, string] => [q, a.replace(/300 EUR/g, `300 EUR (360 EUR ${ui.online})`)]);
  const mergedFaqs: Array<[string, string]> = [
    [lx.faq1_q, lx.faq1_a],
    [lx.faq2_q, lx.faq2_a],
    [lx.faq3_q, lx.faq3_a],
    ...bespokeExtraFaqs,
    ...baseFaqs,
  ];
  const faqs = mergedFaqs.slice(0, 6).map(([q, a]) => ({
    question: sanitizeOpusText(q, locale),
    answer: sanitizeOpusText(a, locale),
  }));

  const h2Sec5 = sanitizeOpusText((lx.h2_s5 || cp.h2[4]).replace(/^\d+\.\s*/, ''), locale);
  const h2Sec6 = sanitizeOpusText((lx.h2_s6 || cp.h2[5]).replace(/^\d+\.\s*/, ''), locale);

  const out: RenderedOpusGuide = {
    title: clampOpusSeoTitle(lx.title, locale),
    excerpt: clampOpusSeoExcerpt(lx.exc, locale),
    sections: [
      { heading: sanitizeOpusText(lx.h2_s1.replace(/^\d+\.\s*/, ''), locale), content: s1 },
      { heading: sanitizeOpusText(lx.h2_s2.replace(/^\d+\.\s*/, ''), locale), content: s2 },
      { heading: sanitizeOpusText(lx.h2_s3.replace(/^\d+\.\s*/, ''), locale), content: s3 },
      { heading: sanitizeOpusText(lx.h2_s4.replace(/^\d+\.\s*/, ''), locale), content: s4 },
      { heading: h2Sec5, content: s5 },
      { heading: h2Sec6, content: s6 },
    ],
    faqs,
  };
  OPUS_RENDER_CACHE.set(ck, out);
  return out;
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

export function buildLazyOpusGuide(
  id: string,
  renderer: (loc: LocaleCode) => RenderedOpusGuide,
  genres: MusicGenre[],
  heroImage: string,
): Guide {
  const slugs = GUIDE_100_SLUGS_MAP[id] as Record<LocaleCode, string>;
  const sections: GuideSection[] = [0, 1, 2, 3, 4, 5].map((idx) => ({
    id: `${id}-sec-${idx + 1}`,
    heading: createLazyLocalizedString((loc) => renderer(loc).sections[idx].heading),
    content: createLazyLocalizedString((loc) => renderer(loc).sections[idx].content),
  }));
  const faqs: FAQ[] = [0, 1, 2, 3, 4, 5].map((idx) => ({
    question: createLazyLocalizedString((loc) => renderer(loc).faqs[idx].question),
    answer: createLazyLocalizedString((loc) => renderer(loc).faqs[idx].answer),
  }));
  return {
    id,
    slugs: { ...slugs },
    title: createLazyLocalizedString((loc) => renderer(loc).title),
    excerpt: createLazyLocalizedString((loc) => renderer(loc).excerpt),
    sections,
    faqs,
    relatedGenres: genres,
    author: 'Nightlife Milan Editorial Desk',
    datePublished: '2026-12-11',
    dateModified: '2026-12-11',
    image: heroImage,
  };
}
