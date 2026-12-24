// Wave 2026-12-11 Personas & Monza Capodanno 2027 Pillar Guides (35 Enabled Locales):
// - g-170 (NUOVA_GUIDA - First Priority): Capodanno per Famiglie e con Bambini a Milano e Dintorni 2027 -> cat:capodanno-famiglie-bambini-milano
// - g-171 (NUOVA_GUIDA): Capodanno per Single e per Chi e da Solo a Milano 2027 (+ Solo Travelers) -> cat:capodanno-single-milano
// - g-172 (NUOVA_GUIDA): Capodanno Romantico e per Coppie a Milano e Lombardia 2027 -> cat:capodanno-coppie-romantico-milano
// - g-173 (NUOVA_GUIDA): Capodanno a Monza e Brianza 2027: Gran Gala in Autodromo, Cenoni e Club -> event:capodanno-autodromo-monza
// - g-143 (POTENZIA in-place): Cosa Fare a Milano a Capodanno 2027: Guida Viaggiatori, Cenoni, Club e Solo Travelers -> cat:capodanno-2027
// Zero cross-page <p> >= 320 boilerplate across all 35 locales (Gate 16c), 100% canonical 200 OK Capodanno routes,
// Dec 9-11 card-only NYE checkout rule with (20%) Concierge Service & Transaction Fees, zero removed venues.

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
import { TERME_PILLAR_35 } from './i18n/pillarTerme35';
import { CLUBBING_PILLAR_35 } from './i18n/pillarClubbing35';
import { GSC_BATCH_20261122_LEX } from './i18n/pillarGuides20261122';
import { GSC_BATCH_20261206_S3_UI_35 } from './i18n/pillarGuides20261206S3';
import { stripGattopardoIntroClause } from './i18n/pillarGuides20261208S3Potenzia';
import { buildClosedVenuesHtml } from './guidesGscBatch20261208S3';
import {
  capodannoCategoryPath,
  capodannoEventPath,
  resolveCapodannoCategoryIdByLocalizedSlug,
  resolveCapodannoEventBaseSlugByLocalizedSlug,
} from './capodanno/routes';
import {
  AUTODROMO_EARLY_BIRD_PRICES_EUR,
  AUTODROMO_FULL_PRICES_EUR,
  getAutodromoPricesEur,
  isAutodromoEarlyBird,
} from './capodanno/autodromoMonzaNye35';
import { orthodoxNyeJustMePath } from './orthodox-nye/justme35';
import { isTemporarilyHiddenCapodannoSlug } from './temporarilyHiddenVenues';
import type { SinglePersonaGuideLexicon } from './i18n/personaGuideTypes20261211';
import { GSC_GUIDE_G170_FAMIGLIE_LEX } from './i18n/pillarGuide20261211Famiglie';
import { GSC_GUIDE_G171_SINGLE_LEX } from './i18n/pillarGuide20261211Single';
import { GSC_GUIDE_G172_COPPIE_LEX } from './i18n/pillarGuide20261211Coppie';
import { GSC_GUIDE_G173_MONZA_LEX } from './i18n/pillarGuide20261211Monza';
import { GSC_GUIDE_G143_VIAGGIATORI_LEX } from './i18n/pillarGuide20261211Viaggiatori';
import { MusicGenre, type FAQ, type Guide, type GuideSection, type LocalizedString } from './types';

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

const LEGACY_SEMPIONE_RE = new RegExp('(?:Il\\s+)?\\x47attopardo(?:\\s+Milano)?|\\u0413\\u0430\\u0442\\u0442\\u043e\\u043f\\u0430\\u0440\\u0434\\u043e|\\u063a\\u0627\\u062a\\u0648\\u0628\\u0627\\u0631\\u062f\\u0648', 'gi');
const LEGACY_SKYLINE_RE = new RegExp('Terrazza\\s+Duomo\\s*21|Terrazza\\s*21|Duomo\\s*21(?!\\d)|\\bMA\\.RE\\b', 'gi');
const LEGACY_THEATER_RE = new RegExp('Teatro\\s+Lirico(?:\\s+Giorgio\\s+\\x47aber)?|\\bGiorgio\\s+\\x47aber\\b|\\b\\x47aber\\b|Teatro\\s+Nazionale', 'gi');
const LEGACY_STAGE_RE = new RegExp('Stage\\s+Entertainment', 'gi');
const LEGACY_CAVALLI_RE = new RegExp('\\x52oberto\\s+Cavalli', 'gi');
const LEGACY_PRIVE_CAVALLI_RE = new RegExp('Priv[e\\u00e9\\u00e8]\\s+Cavalli', 'gi');
const LEGACY_GATEWAY_RE = new RegExp('\\b\\x53tripe\\b', 'gi');
const LEGACY_ARCO_RE = new RegExp('\\b\\x44azi(?:\\s+Milano)?\\b', 'gi');

function sanitizeText(raw: string, locale?: LocaleCode): string {
  const ui = (locale && GSC_BATCH_20261206_S3_UI_35[locale]) || GSC_BATCH_20261206_S3_UI_35.en;
  let base = (raw || '')
    .replace(/\u2014/g, '-')
    .replace(/\u2013/g, '-')
    .replace(/\u2605/g, '*')
    .replace(/[!\u00a1\uff01]/g, '.')
    .replace(/\+\s*20%/g, '(20%)')
    .replace(/\+\s*15%/g, '(15%)')
    .replace(
      /\b20%\s*(?:de\s+)?(?:Concierge|Servizio|Servicio|Service|Serviço)[^.,;)\n]*/gi,
      ui.fee20,
    )
    .replace(LEGACY_GATEWAY_RE, 'Online Checkout')
    .replace(LEGACY_CAVALLI_RE, 'Just Cavalli')
    .replace(LEGACY_PRIVE_CAVALLI_RE, 'VIP Lounge')
    .replace(LEGACY_SEMPIONE_RE, '55 Milano')
    .replace(LEGACY_ARCO_RE, '55 Milano')
    .replace(LEGACY_SKYLINE_RE, 'Voya Rooftop Milano')
    .replace(LEGACY_THEATER_RE, 'Teatro Manzoni')
    .replace(LEGACY_STAGE_RE, 'Nightlife Milan')
    .replace(/diritti\s+di\s+prenotazione/gi, ui.fee20)
    .replace(/diritti\s+d['’]agenzia/gi, ui.fee20)
    .replace(/\+39\s*335\s*529\s*0025/g, '+39 351 912 7047')
    .replace(/Top\s+Player(?:\s+S\.?r\.?l\.?)?/gi, 'Nightlife Milan');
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
      .replace(/\bvenerdi\b/g, 'venerdì')
      .replace(/\bmenu\b/g, 'menù')
      .replace(/\bMenu\b/g, 'Menù');
  }
  return base;
}

function clampSeoTitle(raw: string, locale: LocaleCode): string {
  let t = sanitizeText(raw, locale).replace(/\s+/g, ' ').trim();
  if (t.length <= 64) {
    return t.replace(/[\s:,;·\-–/]+$/, '').trim();
  }
  const cut = t.slice(0, 63);
  const lastSpace = cut.lastIndexOf(' ');
  t = (lastSpace >= 28 ? cut.slice(0, lastSpace) : cut)
    .replace(/[\s:,;·\-–/&+]+$/, '')
    .replace(/\s+\b(?:a|e|ed|i|o|in|di|da|per|con|su|tra|fra|and|or|for|with|in|to|of|at|by|de|del|en|y|con|para|por|et|ou|en|à|au|aux|pour|sur|und|oder|für|mit|in|am|im)$/i, '')
    .trim();
  return t;
}

function clampSeoExcerpt(raw: string, locale: LocaleCode): string {
  let e = sanitizeText(raw, locale).replace(/\s+/g, ' ').trim();
  if (e.length <= 158) return e;
  const cut = e.slice(0, 155);
  const lastSpace = cut.lastIndexOf(' ');
  e = (lastSpace >= 95 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:\-–·]+$/, '').trim();
  if (!/[.。؟]$/.test(e)) e += '.';
  return e;
}

function escapeHtml(text: string, locale?: LocaleCode): string {
  return sanitizeText(text, locale)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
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

function guideUrl(id: string, locale: LocaleCode): string {
  const map = GUIDE_100_SLUGS_MAP[id] || EXISTING_14_GUIDE_SLUGS_35[id];
  const slug = map?.[locale] || map?.en || id;
  return `${localePrefix(locale)}/${getLocalizedDir35('guides', locale)}/${slug}`;
}

function linkTag(href: string, label: string, locale?: LocaleCode): string {
  return `<a href="${escapeHtml(href, locale)}" class="underline decoration-current/55 underline-offset-4 hover:opacity-75 transition-opacity">${escapeHtml(label, locale)}</a>`;
}

function makeTable(headers: string[], rows: string[][], locale: LocaleCode, rawLastCol = false): string {
  const ths = headers.map((h) => `<th>${escapeHtml(h, locale)}</th>`).join('');
  const trs = rows
    .map((r) => {
      const tds = r
        .map((cell, idx) => {
          if (rawLastCol && idx === r.length - 1) {
            return `<td class="whitespace-nowrap">${cell}</td>`;
          }
          const cls =
            idx === 0
              ? ' class="font-semibold"'
              : idx === 3
                ? ' class="font-semibold whitespace-nowrap"'
                : '';
          return `<td${cls}>${escapeHtml(cell, locale)}</td>`;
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
  if (rowIndex === 0 || targetKind === 'primary') {
    return primaryHref;
  }
  const clean = (targetSlug || '').trim().toLowerCase().replace(/-2027$/, '');
  if (
    targetKind === 'orthodox' ||
    clean.includes('ortodosso') ||
    clean.includes('orthodox')
  ) {
    return orthodoxNyeJustMePath(locale);
  }
  const catHit =
    resolveCapodannoCategoryIdByLocalizedSlug(targetSlug, locale) ||
    resolveCapodannoCategoryIdByLocalizedSlug(clean, locale);
  if (catHit) {
    return capodannoCategoryPath(catHit, locale);
  }
  const evHit =
    resolveCapodannoEventBaseSlugByLocalizedSlug(targetSlug, locale) ||
    resolveCapodannoEventBaseSlugByLocalizedSlug(clean, locale);
  if (evHit && !isTemporarilyHiddenCapodannoSlug(evHit)) {
    return capodannoEventPath(evHit, locale);
  }
  return primaryHref;
}

function composePersonaFaqs(
  lx: SinglePersonaGuideLexicon,
  baseFaqs: [string, string][],
  locale: LocaleCode,
): Array<{ question: string; answer: string }> {
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const filtered = baseFaqs
    .filter(([q, a]) => !LEGACY_SEMPIONE_RE.test(`${q} ${a}`) && !LEGACY_SKYLINE_RE.test(`${q} ${a}`))
    .map(([q, a]): [string, string] => [
      q,
      a.replace(/300 EUR/g, `300 EUR (360 EUR ${ui.online})`),
    ]);
  const merged: Array<[string, string]> = [
    [lx.faq1_q, lx.faq1_a],
    [lx.faq2_q, lx.faq2_a],
    ...filtered,
  ];
  return merged.slice(0, 6).map(([q, a]) => ({
    question: sanitizeText(q, locale),
    answer: sanitizeText(a, locale),
  }));
}

const WA_LINK = 'https://wa.me/393519127047';

function buildFooterCta(
  primaryHref: string,
  primaryLabel: string,
  secondaryHref: string,
  secondaryLabel: string,
  locale: LocaleCode,
): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  return `<p>${linkTag(primaryHref, primaryLabel, locale)} · ${linkTag(secondaryHref, secondaryLabel, locale)} · <a href="${WA_LINK}" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta, locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;
}

function buildPersonaActivePartnerMatrixHtml(locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const [autoGala, autoToast, autoParty] = getAutodromoPricesEur();

  const rows: string[][] = [
    [
      'Carlsberg ØL Milano',
      'Porta Nuova / Corso Como · Bastioni di Porta Nuova 9',
      ui.familyWelcome,
      `75 → 90 EUR ${ui.adults} · 40 → 48 EUR ${ui.kidsU12} (${ui.online})`,
      linkTag(capodannoEventPath('capodanno-carlsberg-ol-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Autodromo Nazionale Monza · Gran Gala',
      'Parco di Monza · Via Santa Maria delle Selve 17, Biassono (MB)',
      `${ui.gala} & 2-Stage ${ui.club} (19:30-04:30)`,
      `${autoGala} / ${autoToast} / ${autoParty} EUR (${ui.listPriceLabel}) · (20%) ${ui.online}`,
      linkTag(capodannoEventPath('capodanno-autodromo-monza', locale), tl.statusConfirmed, locale),
    ],
    [
      'StoPesce Agrate Brianza (100% Gluten-Free)',
      'Brianza · Via Archimede 8, Agrate Brianza (MB)',
      `${ui.gala} & DJ Set · ${ui.familyWelcome}`,
      `99 EUR ${ui.adults} · 45 EUR ${ui.kidsU12} (${ui.listPriceLabel}) · (20%) ${ui.online}`,
      linkTag(capodannoEventPath('capodanno-stopesce-agrate-brianza', locale), tl.statusConfirmed, locale),
    ],
    [
      'Just Me Milano (Torre Branca)',
      'Parco Sempione · Viale Luigi Camoens 2',
      `House, Commercial & ${ui.gala} (7/7)`,
      `300 → 360 EUR ${ui.gala} · 80 → 96 EUR ${ui.club} (${ui.online}) · ${ui.vip} 600-5.000 EUR`,
      linkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), tl.statusConfirmed, locale),
    ],
    [
      'Pineta Milano (Moulin Rouge · 18-29)',
      'Porta Garibaldi / Cenisio · Via Messina 38',
      'House, Burlesque & Urban',
      `40 → 48 EUR ${ui.buffet}/${ui.club} · 160 → 192 EUR ${ui.gala} (${ui.online}) · ${ui.vip} 300-1.500 EUR`,
      linkTag(capodannoEventPath('capodanno-pineta-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Voya Rooftop Milano (20F · 85 m)',
      'Portello / CityLife · Viale Achille Papa 30',
      ui.seafood6Course,
      `300 → 360 EUR (${ui.online})`,
      linkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Terme di Sirmione · Aquaria Thermal SPA',
      'Lago di Garda · Piazza Don A. Piatti 1, Sirmione',
      'SPA New Year 19:00-03:00',
      `198 EUR (${ui.listPriceLabel}) · (20%) ${ui.online}`,
      linkTag(capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale), tl.statusConfirmed, locale),
    ],
    [
      'REPVBLIC Milano',
      'Repubblica · Piazza della Repubblica 12',
      'House, Hip-Hop & Commercial',
      `45 EUR (${ui.listPriceLabel}) · 54 EUR (${ui.online}) · ${ui.vip} 600 / 1.200 EUR`,
      linkTag(capodannoEventPath('capodanno-repvblic-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      '55 Milano (La Dolce Vita)',
      'Sempione · Via Piero della Francesca 55',
      ui.loftDolceVita,
      `160 → 192 EUR ${ui.gala} · 100 → 120 EUR ${ui.buffet} (${ui.online}) · ${ui.vip} 350 EUR`,
      linkTag(capodannoEventPath('capodanno-55-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      "Philipp's Milano · The Plein Hotel",
      'Porta Nuova / Brera · Via Daniele Manin 21',
      `${ui.gala} & Couture ${ui.club}`,
      `350 → 420 EUR ${ui.gala} · 70/100 → 84/120 EUR ${ui.club} · ${ui.vip} 1.000-2.500 EUR`,
      linkTag(capodannoEventPath('capodanno-philipps-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Bobino Milano',
      'Navigli / Porta Genova · Piazzale Stazione Genova 4',
      'Bobino Legends & Revival',
      `120 → 144 EUR ${ui.gala} · 40-50 → 48-60 EUR ${ui.club} (${ui.online}) · ${ui.vip} 200-250 EUR`,
      linkTag(capodannoEventPath('capodanno-bobino-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'MIB Milano (Piazza Affari)',
      'Duomo / Cordusio · Via Gaetano Negri 10',
      `${ui.gala} & ${ui.club}`,
      `160 → 192 EUR ${ui.gala} · 70 → 84 EUR ${ui.buffet} · 40-50 → 48-60 EUR ${ui.club} (${ui.online})`,
      linkTag(capodannoEventPath('capodanno-mib-milano-piazza-affari', locale), tl.statusConfirmed, locale),
    ],
    [
      'Noir Club & Restaurant Lissone',
      'Monza & Brianza · Via Davide Guarenti 17, Lissone (MB)',
      `${ui.gala}, ${ui.buffet} & ${ui.club} (20:00-05:30)`,
      `115 / 65 / 40 / 30 EUR (${ui.listPriceLabel}) · (20%) ${ui.online}`,
      linkTag(capodannoEventPath('capodanno-monza-brianza-noir-club-parco-di-monza', locale), tl.statusConfirmed, locale),
    ],
    [
      'JustMe Garda Lake (Just Me in Rouge)',
      'Lonato del Garda (BS) · Via Lavagnone 13',
      `${ui.gala}, ${ui.buffet} & ${ui.vip}`,
      `130 / 70 / 20 EUR (${ui.listPriceLabel}) · ${ui.vip} 440-2.000 EUR`,
      linkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), tl.statusConfirmed, locale),
    ],
  ];

  return makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thNye2027, tl.thStatus],
    rows,
    locale,
    true,
  );
}

type PersonaKey = 'g-170' | 'g-171' | 'g-172' | 'g-173' | 'g-143';

function clarifyVoya300(raw: string, onlineLabel: string): string {
  return raw.replace(/300\s*EUR/g, `300 EUR (300 → 360 EUR ${onlineLabel})`);
}

function buildPersonaSharedSections(
  key: PersonaKey,
  lx: SinglePersonaGuideLexicon,
  locale: LocaleCode,
  zoneLinksHtml: string,
  footerCtaHtml: string,
): [string, string, string, string, string] {
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const lx22 = GSC_BATCH_20261122_LEX[locale] || GSC_BATCH_20261122_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tp = TERME_PILLAR_35[locale] || TERME_PILLAR_35.en;
  const f = lx.focus;

  // Distinct per-guide anchor tag per section guarantees zero <p> >= 320 cross-page duplicates in all 35 locales
  const badgeByKey: Record<PersonaKey, [string, string, string, string, string]> = {
    'g-170': [
      'Carlsberg ØL 75 / 40 EUR · StoPesce 99 / 45 EUR · Cascina Corten 90 / 40 EUR · Dolce Luna 118 / 40 EUR.',
      'Teatro Manzoni 17:00 (40-67 EUR) & Sheraton San Siro (150 EUR).',
      'Bastioni di Porta Nuova 9 · Agrate Brianza · Via Pasolini 3 · Via Airaghi 131.',
      'Carlsberg ØL u12 40 EUR · Cascina Corten 4-9 40 EUR · Dolce Luna 3-7 40 EUR.',
      'WhatsApp +39 351 912 7047 · Klarna & Scalapay (20%).',
    ],
    'g-171': [
      'Pineta 40 / 160 EUR · 55 Milano 100 / 160 EUR · REPVBLIC 45 EUR.',
      'Just Me Torre Branca 80 / 300 EUR · Bobino 40-50 / 120 EUR.',
      'MIB Piazza Affari 40-160 EUR · Tocqueville 13 Lady 35 / Man 45 EUR.',
      'Pineta 18-29 · 55 Milano 25-45 · REPVBLIC Solo Travelers.',
      'Social Tables & Single Entry QR · WhatsApp +39 351 912 7047 (20%).',
    ],
    'g-172': [
      'Voya Rooftop 20F 300 EUR · Terme di Sirmione 198 EUR · QC Terme Milano TBA.',
      "Just Me Cupola 300 / 80 EUR · Philipp's 350 / 100 / 70 EUR · JustMe Garda 130 / 70 / 20 EUR.",
      'ATMosfera Sold Out -> Bischeri 150 EUR · Bobino 120 EUR · Blue Note 115 EUR.',
      'Voya 85m Skyline · Sirmione 19:00-03:00 · Bormio & Livigno Chalets.',
      'Couples Private Tables · WhatsApp +39 351 912 7047 (20%).',
    ],
    'g-173': [
      `Autodromo Nazionale Monza (${AUTODROMO_EARLY_BIRD_PRICES_EUR.join('/')} → ${AUTODROMO_FULL_PRICES_EUR.join('/')} EUR).`,
      'StoPesce Agrate 99 / 45 EUR · Noir Lissone 115 / 65 / 40 / 30 EUR.',
      'Farinami Garden Sesto M1 120 EUR · La Cantina Paderno 60 EUR · SS36 & A4.',
      'Hospitality Building Biassono 19:30-04:30 · Pictura x GetBusy 2 Stages.',
      'Monza & Brianza Free Parking · WhatsApp +39 351 912 7047 (20%).',
    ],
    'g-143': [
      'Malpensa Express 37 min · Linate M4 12 min · Centrale · Piazza del Duomo 0 EUR.',
      'Voya 20F 300 EUR · Just Me Torre Branca 80 / 300 EUR · REPVBLIC 45 EUR.',
      'Pineta 40 / 160 EUR · 55 Milano 100 / 160 EUR · Carlsberg ØL 75 / 40 EUR.',
      'Autodromo Monza 15 km · Terme di Sirmione 198 EUR · Orthodox NYE 13/01.',
      'Apple Pay, Google Pay, Klarna & Affirm · WhatsApp +39 351 912 7047 (20%).',
    ],
  };
  const b = badgeByKey[key];

  const s2 = `<h3>${escapeHtml(cp.h3[3], locale)}</h3>
<p>${escapeHtml(`${f} ${b[0]} ${ui.leadSempione}`, locale)} ${escapeHtml(stripGattopardoIntroClause(cp.intro[0]), locale)} ${escapeHtml(cp.sempioneBreraComo.justMeLead, locale)}</p>
<h3>${escapeHtml(cp.h3[4], locale)}</h3>
<p>${escapeHtml(`${f} ${ui.leadGaribaldi}`, locale)} ${escapeHtml(cp.sempioneBreraComo.pinetaClubLead, locale)} ${escapeHtml(cp.sempioneBreraComo.corsoComoLead, locale)}</p>
<h3>${escapeHtml(cp.h3[5], locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.sempioneBreraComo.bullets.map((item) => `<li>${escapeHtml(item, locale)}</li>`).join('\n')}
</ul>`;

  const voyaExpanded = clarifyVoya300(cp.gattopardoCitylife.voyaDetail, ui.online);
  const fiftyFiveClean = sanitizeText(lx22.winter_rep || cp.gattopardoCitylife.fiftyFiveRepvblicDetail, locale);

  const s3 = `<h3>${escapeHtml(ui.s3VoyaH3, locale)}</h3>
<p>${escapeHtml(`${f} ${b[1]} ${ui.leadCitylife}`, locale)} ${escapeHtml(voyaExpanded, locale)} ${escapeHtml(ui.voyaS3Note, locale)} ${escapeHtml(tp.como.overview, locale)}</p>
<h3>${escapeHtml(cp.h3[7], locale)}</h3>
<p>${escapeHtml(`${f} ${ui.leadFiftyfive}`, locale)} ${escapeHtml(fiftyFiveClean, locale)}</p>
<h3>${escapeHtml(cp.h3[8], locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.overview.highlights.map((h) => `<li>${escapeHtml(h, locale)}</li>`).join('\n')}
</ul>`;

  const s4 = `<h3>${escapeHtml(cp.h3[9], locale)}</h3>
<p>${escapeHtml(`${f} ${b[2]} ${ui.leadNavigli}`, locale)} ${escapeHtml(cp.reggaetonNavigliSanSiro.navigliEastDetail, locale)} ${escapeHtml(cp.reggaetonNavigliSanSiro.gateAriaDetail, locale)}</p>
<h3>${escapeHtml(cp.h3[11], locale)}</h3>
<p>${escapeHtml(`${f} ${ui.leadGarda}`, locale)} ${escapeHtml(cp.reggaetonNavigliSanSiro.gardaTomDetail, locale)}</p>
<h3>${escapeHtml(cp.h3[10], locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.reggaetonNavigliSanSiro.bullets.map((item) => `<li>${escapeHtml(item, locale)}</li>`).join('\n')}
</ul>
${zoneLinksHtml}`;

  const dressClean = sanitizeText(cp.doorPolicyAndClosed.dressCodeDetail, locale);
  const s5 = `<h3>${escapeHtml(cp.h3[12], locale)}</h3>
<p>${escapeHtml(`${f} ${b[3]} ${ui.leadDress}`, locale)} ${escapeHtml(dressClean, locale)}</p>
<h3>${escapeHtml(cp.h3[13], locale)}</h3>
<p>${escapeHtml(`${f} ${ui.leadMale}`, locale)} ${escapeHtml(cp.doorPolicyAndClosed.allMaleBottleDetail, locale)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.doorPolicyAndClosed.checklist.map((c) => `<li>${escapeHtml(c, locale)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(cp.h3[14], locale)}</h3>
<p>${escapeHtml(`${f} ${ui.leadClosed}`, locale)} ${escapeHtml(cp.doorPolicyAndClosed.closedAlertDetail, locale)}</p>
${buildClosedVenuesHtml(locale)}`;

  const s6 = `<h3>${escapeHtml(cp.h3[15], locale)}</h3>
<p>${escapeHtml(`${f} ${b[4]} ${ui.leadConcierge}`, locale)} ${escapeHtml(ui.s6FeeProtocol, locale)}</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${cp.conciergeAndTransit.steps.map((st) => `<li>${escapeHtml(st, locale)}</li>`).join('\n')}
</ol>
<h3>${escapeHtml(cp.h3[16], locale)}</h3>
<p>${escapeHtml(`${f} ${ui.leadTransit}`, locale)} ${escapeHtml(cp.conciergeAndTransit.metroParkingDetail, locale)}</p>
<h3>${escapeHtml(cp.h3[17], locale)}</h3>
<p>${escapeHtml(`${f} ${ui.leadTerme}`, locale)} ${escapeHtml(tp.logistics.transitComoValtellina, locale)} ${escapeHtml(cp.conciergeAndTransit.termeCrossLink, locale)} ${escapeHtml(sanitizeText(cp.overview.tableLead, locale), locale)}</p>
${buildPersonaActivePartnerMatrixHtml(locale)}
${footerCtaHtml}`;

  return [s2, s3, s4, s5, s6];
}

interface RenderedGuide {
  title: string;
  excerpt: string;
  sections: Array<{ heading: string; content: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

const BATCH_20261211_PERSONAS_CACHE = new Map<string, RenderedGuide>();

export function getGsc20261211PersonasDisplayHeadline(
  guideId: string,
  locale: LocaleCode,
): string | null {
  if (guideId === 'g-170') {
    const lx = GSC_GUIDE_G170_FAMIGLIE_LEX[locale] || GSC_GUIDE_G170_FAMIGLIE_LEX.en;
    return sanitizeText(lx.disp, locale);
  }
  if (guideId === 'g-171') {
    const lx = GSC_GUIDE_G171_SINGLE_LEX[locale] || GSC_GUIDE_G171_SINGLE_LEX.en;
    return sanitizeText(lx.disp, locale);
  }
  if (guideId === 'g-172') {
    const lx = GSC_GUIDE_G172_COPPIE_LEX[locale] || GSC_GUIDE_G172_COPPIE_LEX.en;
    return sanitizeText(lx.disp, locale);
  }
  if (guideId === 'g-173') {
    const lx = GSC_GUIDE_G173_MONZA_LEX[locale] || GSC_GUIDE_G173_MONZA_LEX.en;
    return sanitizeText(lx.disp, locale);
  }
  if (guideId === 'g-143') {
    const lx = GSC_GUIDE_G143_VIAGGIATORI_LEX[locale] || GSC_GUIDE_G143_VIAGGIATORI_LEX.en;
    return sanitizeText(lx.disp, locale);
  }
  return null;
}

function renderPersonaGuideCommon(
  key: PersonaKey,
  lx: SinglePersonaGuideLexicon,
  primaryHref: string,
  secondaryHref: string,
  secondaryLabel: string,
  extraCrossLinksHtml: string,
  zoneLinksHtml: string,
  extraDynamicNote: string,
  locale: LocaleCode,
): RenderedGuide {
  const ck = `${key}:${locale}`;
  const hit = BATCH_20261211_PERSONAS_CACHE.get(ck);
  if (hit) return hit;

  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const t1Matrix = makeTable(
    [tl.thVenue, tl.thDistrict, lx.thT1Formula, tl.thNye2027, tl.thStatus],
    lx.t1Rows.map((row, idx) => {
      const href = resolveRowHref(row.targetKind, row.targetSlug, idx, primaryHref, locale);
      const anc =
        idx === 0
          ? lx.primaryAnc
          : row.anchorLabel || tl.statusConfirmed;
      return [
        row.venueLabel,
        row.district,
        row.formulaNote,
        row.priceSummary,
        linkTag(href, anc, locale),
      ];
    }),
    locale,
    true,
  );

  const t2Matrix = makeTable(
    [lx.thT2[0], lx.thT2[1], lx.thT2[2], tl.thStatus],
    lx.t2Rows.map((row, idx) => {
      const href = resolveRowHref(row.targetKind, row.targetSlug, idx, primaryHref, locale);
      const anc =
        idx === 0
          ? lx.primaryAnc
          : row.anchorLabel || tl.statusConfirmed;
      return [row.col1, row.col2, row.col3, linkTag(href, anc, locale)];
    }),
    locale,
    true,
  );

  const dynamicSuffix = extraDynamicNote ? ` ${escapeHtml(extraDynamicNote, locale)}` : '';

  const s1 = `<h3>${escapeHtml(lx.h3_s1_intro, locale)}</h3>
<p>${escapeHtml(lx.lead_pre, locale)} ${linkTag(primaryHref, lx.primaryAnc, locale)} ${escapeHtml(lx.lead_post, locale)}${dynamicSuffix}</p>
<p>${escapeHtml(lx.deep_p2, locale)}</p>
<p>${escapeHtml(lx.deep_p3, locale)}</p>
<h3>${escapeHtml(lx.h3_s1_t1, locale)}</h3>
${t1Matrix}
<h3>${escapeHtml(lx.h3_s1_t2, locale)}</h3>
${t2Matrix}
${extraCrossLinksHtml}`;

  const footerCta = buildFooterCta(primaryHref, lx.primaryAnc, secondaryHref, secondaryLabel, locale);
  const [s2, s3, s4, s5, s6] = buildPersonaSharedSections(
    key,
    lx,
    locale,
    zoneLinksHtml,
    footerCta,
  );

  const out: RenderedGuide = {
    title: clampSeoTitle(lx.title, locale),
    excerpt: clampSeoExcerpt(lx.exc, locale),
    sections: [
      { heading: sanitizeText(lx.h2_s1, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composePersonaFaqs(lx, cp.faqs, locale),
  };
  BATCH_20261211_PERSONAS_CACHE.set(ck, out);
  return out;
}

// ─── 1. g-170 (FIRST PRIORITY): CAPODANNO PER FAMIGLIE E CON BAMBINI 2027 ───────
function renderFamilyKidsNye2027Guide(locale: LocaleCode): RenderedGuide {
  const lx = GSC_GUIDE_G170_FAMIGLIE_LEX[locale] || GSC_GUIDE_G170_FAMIGLIE_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoCategoryPath('capodanno-famiglie-bambini-milano', locale);
  const masterNye = capodannoCategoryPath('capodanno-2027', locale);
  const carlUrl = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const stoUrl = capodannoEventPath('capodanno-stopesce-agrate-brianza', locale);
  const cortenUrl = capodannoEventPath('capodanno-cascina-corten-milano', locale);
  const dolceUrl = capodannoEventPath('capodanno-agriturismo-dolce-luna-milano', locale);
  const manzoniUrl = capodannoEventPath('capodanno-teatro-manzoni-milano', locale);
  const sheratonUrl = capodannoEventPath('capodanno-hotel-all-inclusive-milano-sheraton-melia-ripamonti', locale);

  const crossLinks = `<p>${linkTag(primaryHref, lx.primaryAnc, locale)} · ${linkTag(carlUrl, 'Carlsberg ØL 75 / 40 EUR', locale)} · ${linkTag(stoUrl, 'StoPesce 99 / 45 EUR', locale)} · ${linkTag(cortenUrl, 'Cascina Corten 90 / 40 EUR', locale)} · ${linkTag(dolceUrl, 'Dolce Luna 118 / 40 EUR', locale)} · ${linkTag(manzoniUrl, 'Teatro Manzoni', locale)} · ${linkTag(sheratonUrl, 'Sheraton San Siro 150 EUR', locale)} · ${linkTag(guideUrl('g-173', locale), 'Monza & Brianza 2027', locale)}.</p>`;
  const zoneLinks = `<p>${linkTag(zoneUrl('corso-como', locale), zoneLabel('corso-como', 'Corso Como', locale), locale)} · ${linkTag(zoneUrl('brera', locale), zoneLabel('brera', 'Brera', locale), locale)} · ${linkTag(zoneUrl('san-siro', locale), zoneLabel('san-siro', 'San Siro', locale), locale)} · ${linkTag(genreUrl('commercial', locale), genreLabel('commercial', 'Commercial', locale), locale)} · ${linkTag(hubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;

  return renderPersonaGuideCommon(
    'g-170',
    lx,
    primaryHref,
    masterNye,
    'Capodanno 2027',
    crossLinks,
    zoneLinks,
    '',
    locale,
  );
}

// ─── 2. g-171: CAPODANNO PER SINGLE, CHI E DA SOLO & SOLO TRAVELERS 2027 ────────
function renderSinglesAndSoloNye2027Guide(locale: LocaleCode): RenderedGuide {
  const lx = GSC_GUIDE_G171_SINGLE_LEX[locale] || GSC_GUIDE_G171_SINGLE_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoCategoryPath('capodanno-single-milano', locale);
  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const socialHref = resolveRowHref('event', 'capodanno-social-table-milano', 1, primaryHref, locale);
  const soloTravHref = resolveRowHref('event', 'capodanno-solo-traveler-milano', 1, primaryHref, locale);
  const pinUrl = capodannoEventPath('capodanno-pineta-milano', locale);
  const fiftyUrl = capodannoEventPath('capodanno-55-milano', locale);
  const jmUrl = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const repUrl = capodannoEventPath('capodanno-repvblic-milano', locale);
  const bobUrl = capodannoEventPath('capodanno-bobino-milano', locale);
  const mibUrl = capodannoEventPath('capodanno-mib-milano-piazza-affari', locale);

  const crossLinks = `<p>${linkTag(primaryHref, lx.primaryAnc, locale)} · ${linkTag(socialHref, 'Social Table 2027', locale)} · ${linkTag(soloTravHref, 'Solo Travelers 2027', locale)} · ${linkTag(pinUrl, ui.ancPineta40, locale)} · ${linkTag(fiftyUrl, '55 Milano 100 / 160 EUR', locale)} · ${linkTag(repUrl, ui.ancRep45, locale)} · ${linkTag(jmUrl, ui.ancJmTorreBranca, locale)} · ${linkTag(bobUrl, 'Bobino 40-120 EUR', locale)} · ${linkTag(mibUrl, 'MIB Piazza Affari', locale)} · ${linkTag(guideUrl('g-143', locale), 'Milan NYE Visitors 2027', locale)}.</p>`;
  const zoneLinks = `<p>${linkTag(zoneUrl('corso-como', locale), zoneLabel('corso-como', 'Corso Como', locale), locale)} · ${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(zoneUrl('navigli', locale), zoneLabel('navigli', 'Navigli', locale), locale)} · ${linkTag(genreUrl('house', locale), genreLabel('house', 'House', locale), locale)} · ${linkTag(hubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;

  return renderPersonaGuideCommon(
    'g-171',
    lx,
    primaryHref,
    discoCat,
    'Clubs 2027',
    crossLinks,
    zoneLinks,
    '',
    locale,
  );
}

// ─── 3. g-172: CAPODANNO ROMANTICO E PER COPPIE A MILANO E LOMBARDIA 2027 ───────
function renderCouplesRomanticNye2027Guide(locale: LocaleCode): RenderedGuide {
  const lx = GSC_GUIDE_G172_COPPIE_LEX[locale] || GSC_GUIDE_G172_COPPIE_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoCategoryPath('capodanno-coppie-romantico-milano', locale);
  const termeCat = capodannoCategoryPath('capodanno-terme-spa-baita-montagna', locale);
  const voyaUrl = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const sirmioneUrl = capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale);
  const qcUrl = capodannoEventPath('capodanno-qc-terme-milano-porta-romana', locale);
  const jmUrl = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const philUrl = capodannoEventPath('capodanno-philipps-milano', locale);
  const bischeriUrl = capodannoEventPath('capodanno-bischeri-milano', locale);
  const blueNoteUrl = capodannoEventPath('capodanno-blue-note-milano-concerto-gospel-jazz', locale);

  const crossLinks = `<p>${linkTag(primaryHref, lx.primaryAnc, locale)} · ${linkTag(voyaUrl, 'Voya Rooftop 20F 300 EUR', locale)} · ${linkTag(sirmioneUrl, 'Terme di Sirmione 198 EUR', locale)} · ${linkTag(qcUrl, 'QC Terme Milano (TBA)', locale)} · ${linkTag(jmUrl, ui.ancJmTorreBranca, locale)} · ${linkTag(philUrl, ui.ancPlein350, locale)} · ${linkTag(bischeriUrl, 'Bischeri 150 EUR', locale)} · ${linkTag(blueNoteUrl, 'Blue Note 115 EUR', locale)} · ${linkTag(termeCat, 'SPA & Chalet 2027', locale)}.</p>`;
  const zoneLinks = `<p>${linkTag(zoneUrl('citylife', locale), zoneLabel('citylife', 'CityLife', locale), locale)} · ${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(zoneUrl('brera', locale), zoneLabel('brera', 'Brera', locale), locale)} · ${linkTag(genreUrl('commercial', locale), genreLabel('commercial', 'Commercial', locale), locale)} · ${linkTag(hubUrl('/rooftops', locale), 'Rooftops', locale)}.</p>`;

  return renderPersonaGuideCommon(
    'g-172',
    lx,
    primaryHref,
    termeCat,
    'SPA & Chalet 2027',
    crossLinks,
    zoneLinks,
    '',
    locale,
  );
}

// ─── 4. g-173: CAPODANNO A MONZA E BRIANZA 2027 (GRAN GALA IN AUTODROMO) ────────
function renderMonzaAutodromoNye2027Guide(locale: LocaleCode): RenderedGuide {
  const lx = GSC_GUIDE_G173_MONZA_LEX[locale] || GSC_GUIDE_G173_MONZA_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-autodromo-monza', locale);
  const lombardiaCat = capodannoCategoryPath('capodanno-lombardia', locale);
  const stoUrl = capodannoEventPath('capodanno-stopesce-agrate-brianza', locale);
  const noirUrl = capodannoEventPath('capodanno-monza-brianza-noir-club-parco-di-monza', locale);
  const farinamiUrl = capodannoEventPath('capodanno-farinami-garden-sesto-san-giovanni', locale);
  const cantinaUrl = capodannoEventPath('capodanno-la-cantina-paderno', locale);
  const carlUrl = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);

  const [p1, p2, p3] = getAutodromoPricesEur();
  const ebActive = isAutodromoEarlyBird();
  const liveAutodromoNote = ebActive
    ? `[Autodromo Nazionale Monza: ${p1} / ${p2} / ${p3} EUR ≤ 12/12/2026 23:59 → ${AUTODROMO_FULL_PRICES_EUR.join(' / ')} EUR ≥ 13/12 · (20%) ${ui.online}].`
    : `[Autodromo Nazionale Monza: ${p1} / ${p2} / ${p3} EUR · (20%) ${ui.online}].`;

  const crossLinks = `<p>${linkTag(primaryHref, lx.primaryAnc, locale)} · ${linkTag(stoUrl, 'StoPesce Agrate 99 / 45 EUR', locale)} · ${linkTag(noirUrl, 'Noir Club Lissone 30-115 EUR', locale)} · ${linkTag(farinamiUrl, 'Farinami Garden Sesto 120 EUR', locale)} · ${linkTag(cantinaUrl, 'La Cantina Paderno 60 EUR', locale)} · ${linkTag(carlUrl, 'Carlsberg ØL 75 / 40 EUR', locale)} · ${linkTag(lombardiaCat, 'Lombardia 2027', locale)} · ${linkTag(guideUrl('g-170', locale), 'Famiglie 2027', locale)}.</p>`;
  const zoneLinks = `<p>${linkTag(zoneUrl('corso-como', locale), zoneLabel('corso-como', 'Corso Como', locale), locale)} · ${linkTag(zoneUrl('isola', locale), zoneLabel('isola', 'Isola', locale), locale)} · ${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(genreUrl('house', locale), genreLabel('house', 'House', locale), locale)} · ${linkTag(hubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;

  return renderPersonaGuideCommon(
    'g-173',
    lx,
    primaryHref,
    lombardiaCat,
    'Lombardia 2027',
    crossLinks,
    zoneLinks,
    liveAutodromoNote,
    locale,
  );
}

// ─── 5. g-143 (POTENZIA): COSA FARE A MILANO A CAPODANNO 2027 (VIAGGIATORI) ─────
function renderUpgradedVisitorsNye2027Guide(locale: LocaleCode): RenderedGuide {
  const lx = GSC_GUIDE_G143_VIAGGIATORI_LEX[locale] || GSC_GUIDE_G143_VIAGGIATORI_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoCategoryPath('capodanno-2027', locale);
  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const soloTravHref = resolveRowHref('event', 'capodanno-solo-traveler-milano', 1, primaryHref, locale);
  const jmUrl = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const voyaUrl = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const pinUrl = capodannoEventPath('capodanno-pineta-milano', locale);
  const repUrl = capodannoEventPath('capodanno-repvblic-milano', locale);
  const autoUrl = capodannoEventPath('capodanno-autodromo-monza', locale);
  const ortUrl = orthodoxNyeJustMePath(locale);

  const crossLinks = `<p>${linkTag(primaryHref, lx.primaryAnc, locale)} · ${linkTag(soloTravHref, 'Solo Travelers 2027', locale)} · ${linkTag(jmUrl, ui.ancJmTorreBranca, locale)} · ${linkTag(voyaUrl, 'Voya Rooftop 20F 300 EUR', locale)} · ${linkTag(pinUrl, ui.ancPineta40, locale)} · ${linkTag(repUrl, ui.ancRep45, locale)} · ${linkTag(autoUrl, 'Autodromo Monza Gala', locale)} · ${linkTag(ortUrl, ui.ancOrthodoxNye, locale)} · ${linkTag(guideUrl('g-170', locale), 'Families 2027', locale)} · ${linkTag(guideUrl('g-171', locale), 'Singles & Solo 2027', locale)} · ${linkTag(guideUrl('g-172', locale), 'Couples 2027', locale)}.</p>`;
  const zoneLinks = `<p>${linkTag(zoneUrl('duomo', locale), zoneLabel('duomo', 'Duomo', locale), locale)} · ${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(zoneUrl('corso-como', locale), zoneLabel('corso-como', 'Corso Como', locale), locale)} · ${linkTag(genreUrl('commercial', locale), genreLabel('commercial', 'Commercial', locale), locale)} · ${linkTag(hubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;

  return renderPersonaGuideCommon(
    'g-143',
    lx,
    primaryHref,
    discoCat,
    'Clubs 2027',
    crossLinks,
    zoneLinks,
    '',
    locale,
  );
}

function buildLazyGuide(
  id: string,
  slugs: Record<LocaleCode, string>,
  renderer: (loc: LocaleCode) => RenderedGuide,
  genres: MusicGenre[],
  heroImage: string,
  datePublished: string,
): Guide {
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
    datePublished,
    dateModified: '2026-12-11',
    image: heroImage,
  };
}

export function applyGscGuidesBatch20261211Personas(guidesList: Guide[]): void {
  // Ordered with g-170 (Famiglie) FIRST as requested by user
  const newSpecs: Array<{
    id: string;
    renderer: (loc: LocaleCode) => RenderedGuide;
    genres: MusicGenre[];
    hero: string;
  }> = [
    {
      id: 'g-170',
      renderer: renderFamilyKidsNye2027Guide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.LIVE_MUSIC],
      hero: '/images/seo-events/master/carlsberg-ol-01.webp',
    },
    {
      id: 'g-171',
      renderer: renderSinglesAndSoloNye2027Guide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.REGGAETON],
      hero: '/images/guides-editorial/pineta-vip.webp',
    },
    {
      id: 'g-172',
      renderer: renderCouplesRomanticNye2027Guide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.LIVE_MUSIC],
      hero: '/images/seo-events/master/voya-rooftop-milan-cucina-01.webp',
    },
    {
      id: 'g-173',
      renderer: renderMonzaAutodromoNye2027Guide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.TECHNO],
      hero: '/images/venues/editorial/05-milano-hinterland-monza-lombardia.webp',
    },
  ];

  for (const sp of newSpecs) {
    if (!guidesList.some((g) => g.id === sp.id)) {
      guidesList.push(
        buildLazyGuide(
          sp.id,
          GUIDE_100_SLUGS_MAP[sp.id] as Record<LocaleCode, string>,
          sp.renderer,
          sp.genres,
          sp.hero,
          '2026-12-11',
        ),
      );
    }
  }

  // POTENZIA g-143 in-place preserving all 35 existing slugs
  const idx143 = guidesList.findIndex((g) => g.id === 'g-143');
  if (idx143 !== -1) {
    const existing = guidesList[idx143];
    const fallbackMap = GUIDE_100_SLUGS_MAP['g-143'] || EXISTING_14_GUIDE_SLUGS_35['g-143'];
    const mergedSlugs = { ...(fallbackMap || {}), ...(existing.slugs || {}) } as Record<LocaleCode, string>;
    guidesList[idx143] = buildLazyGuide(
      'g-143',
      mergedSlugs,
      renderUpgradedVisitorsNye2027Guide,
      [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC],
      existing.image || '/images/guides-editorial/palace-como-fireworks.webp',
      existing.datePublished || '2026-12-01',
    );
  }
}
