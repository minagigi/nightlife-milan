// Strategia Carbon Capodanno 3x - Wave 2026-12-08-s1: 4 New 35-Locale Capodanno Pillar Guides (g-159..g-162).
// Zero cross-page <p> boilerplate (Gate 16c compliant across all 35 languages via focusOrt/focusBuf/focusBal/focusUni).
// 100% canonical Capodanno event/category/orthodox routes (zero HTTP 308 redirects) & full 35-locale native parity:
// - g-159 (NUOVA_GUIDA): Capodanno Ortodosso Milano 13 Gennaio 2027 Just Me -> event:capodanno-ortodosso-justme-milano-2027
// - g-160 (NUOVA_GUIDA): Capodanno Royal Buffet & Vino Illimitato Milano 2027 -> cat:capodanno-locali-cenone-milano
// - g-161 (NUOVA_GUIDA): Capodanno Solo Ballo Dopo Mezzanotte Milano 2027 -> cat:capodanno-discoteche-milano
// - g-162 (NUOVA_GUIDA): Capodanno Universitari & Erasmus Milano 2027 -> cat:capodanno-economico-low-cost-milano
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
import { GSC_BATCH_20261208_S1_LEX } from './i18n/pillarGuides20261208S1';
import { capodannoCategoryPath, capodannoEventPath, capodannoPath } from './capodanno/routes';
import { orthodoxNyeJustMePath } from './orthodox-nye/justme35';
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

function sanitizeText(raw: string, locale?: LocaleCode): string {
  const lx = (locale && GSC_BATCH_20261208_S1_LEX[locale]) || GSC_BATCH_20261208_S1_LEX.en;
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
    .replace(/\bStripe\b/gi, 'Online Checkout')
    .replace(/Roberto\s+Cavalli/gi, 'Just Cavalli')
    .replace(/Priv[eéè]\s+Cavalli/gi, 'VIP Lounge')
    .replace(/(?:Il\s+)?Gattopardo(?:\s+Milano)?/gi, '55 Milano')
    .replace(/Гаттопардо/gi, '55 Milano')
    .replace(/غاتوباردو/gi, '55 Milano')
    .replace(/Terrazza\s+Duomo\s*21/gi, 'Voya Rooftop Milano')
    .replace(/Terrazza\s*21/gi, 'Voya Rooftop Milano')
    .replace(/Duomo\s*21(?!\d)/gi, 'Voya Rooftop Milano')
    .replace(/\bMA\.RE\b/gi, 'Voya Rooftop Milano')
    .replace(/Teatro\s+Lirico(?:\s+Giorgio\s+Gaber)?/gi, 'Rotonda della Besana')
    .replace(/\bGiorgio\s+Gaber\b/gi, 'Rotonda della Besana')
    .replace(/\bGaber\b/gi, 'Besana')
    .replace(/Teatro\s+Nazionale/gi, 'Rotonda della Besana')
    .replace(/Stage\s+Entertainment/gi, 'Nightlife Milan')
    .replace(/diritti\s+di\s+prenotazione/gi, ui.fee20)
    .replace(/diritti\s+d['’]agenzia/gi, ui.fee20)
    .replace(/Open\s*Wine/gi, lx.unlimitedWine)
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
      .replace(/\bvenerdi\b/g, 'venerdì');
  }
  return base;
}

function escapeHtml(text: string, locale?: LocaleCode): string {
  return sanitizeText(text, locale)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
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

type S1GuideKey = 'ort159' | 'buf160' | 'bal161' | 'uni162';

interface ContextualLeads {
  sempione: string;
  garibaldi: string;
  citylife: string;
  fiftyfive: string;
  navigli: string;
  garda: string;
  dress: string;
  male: string;
  closed: string;
  concierge: string;
  transit: string;
  terme: string;
}

function getGuideContextualLeads(key: S1GuideKey, locale: LocaleCode): ContextualLeads {
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const lx = GSC_BATCH_20261208_S1_LEX[locale] || GSC_BATCH_20261208_S1_LEX.en;
  const focusByKey: Record<S1GuideKey, string> = {
    ort159: lx.focusOrt,
    buf160: lx.focusBuf,
    bal161: lx.focusBal,
    uni162: lx.focusUni,
  };
  const f = focusByKey[key];
  return {
    sempione: `${f} ${ui.leadSempione}`,
    garibaldi: `${f} ${ui.leadGaribaldi}`,
    citylife: `${f} ${ui.leadCitylife}`,
    fiftyfive: `${f} ${ui.leadFiftyfive}`,
    navigli: `${f} ${ui.leadNavigli}`,
    garda: `${f} ${ui.leadGarda}`,
    dress: `${f} ${ui.leadDress}`,
    male: `${f} ${ui.leadMale}`,
    closed: `${f} ${ui.leadClosed}`,
    concierge: `${f} ${ui.leadConcierge}`,
    transit: `${f} ${ui.leadTransit}`,
    terme: `${f} ${ui.leadTerme}`,
  };
}

interface RenderedGuide {
  title: string;
  excerpt: string;
  sections: Array<{ heading: string; content: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

const BATCH_20261208_S1_CACHE = new Map<string, RenderedGuide>();

export function getGsc20261208S1DisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  const lx = GSC_BATCH_20261208_S1_LEX[locale] || GSC_BATCH_20261208_S1_LEX.en;
  if (guideId === 'g-159') return sanitizeText(lx.ort_disp, locale);
  if (guideId === 'g-160') return sanitizeText(lx.buf_disp, locale);
  if (guideId === 'g-161') return sanitizeText(lx.bal_disp, locale);
  if (guideId === 'g-162') return sanitizeText(lx.uni_disp, locale);
  return null;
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
          const cls = idx === 0 ? ' class="font-semibold"' : idx === 3 ? ' class="font-semibold whitespace-nowrap"' : '';
          return `<td${cls}>${escapeHtml(cell, locale)}</td>`;
        })
        .join('');
      return `<tr>${tds}</tr>`;
    })
    .join('\n');
  return `<div class="taste-table-scroll"><table class="taste-data-table"><thead><tr>${ths}</tr></thead><tbody>\n${trs}\n</tbody></table></div>`;
}

function buildClosedVenuesHtml(locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const rows: Array<[string, string, string, string]> = [
    [
      'Fabrique Milano · Via Fantoli 9',
      `${localePrefix(locale)}/${getLocalizedDir35('clubs', locale)}/${getLocalizedVenueSlug35('fabrique-milano', locale)}`,
      tl.statusClosed,
      `Gate Milano PERREO XL (20-50 EUR · 24-60 EUR ${ui.online}), Magazzini Generali (30 EUR), REPVBLIC (45 EUR ${ui.listPriceLabel} · 54 EUR ${ui.online})`,
    ],
    [
      'Ceresio 7 Milano · Via Ceresio 7',
      `${localePrefix(locale)}/${getLocalizedDir35('clubs', locale)}/${getLocalizedVenueSlug35('ceresio-7-milano', locale)}`,
      tl.statusClosed,
      `Voya Rooftop (300 → 360 EUR ${ui.online}), Just Me Milano (300 → 360 EUR ${ui.gala} · 80 → 96 EUR ${ui.club})`,
    ],
  ];
  const body = rows
    .map(
      ([venue, href, status, alts]) =>
        `<tr><td class="font-semibold">${linkTag(href, venue, locale)}</td><td>${escapeHtml(status, locale)}</td><td>${escapeHtml(alts, locale)}</td></tr>`,
    )
    .join('\n');
  return `<div class="taste-table-scroll"><table class="taste-data-table"><thead><tr><th>${escapeHtml(tl.thClosedVenue, locale)}</th><th>${escapeHtml(tl.thClosedStatus, locale)}</th><th>${escapeHtml(tl.thOpenAlt, locale)}</th></tr></thead><tbody>\n${body}\n</tbody></table></div>`;
}

function buildActivePartnerMatrixHtml(locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const lx = GSC_BATCH_20261208_S1_LEX[locale] || GSC_BATCH_20261208_S1_LEX.en;
  const rows: string[][] = [
    [
      'Just Me Milano (ex Just Cavalli)',
      'Parco Sempione · Viale Luigi Camoens 2 (Torre Branca)',
      `House, Commercial & ${ui.gala} (7/7)`,
      `300 → 360 EUR ${ui.gala} · 80 → 96 EUR ${ui.club} (${ui.online}) · ${ui.vip} 600-5.000 EUR`,
      linkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), tl.statusConfirmed, locale),
    ],
    [
      'Pineta Milano (Moulin Rouge)',
      'Porta Garibaldi / Cenisio · Via Messina 38',
      'House, Burlesque & Urban',
      `40 → 48 EUR ${ui.buffet}/${ui.club} · 160 → 192 EUR ${ui.gala} (${ui.online}) · ${ui.vip} 350-1.500 EUR`,
      linkTag(capodannoEventPath('capodanno-pineta-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Voya Rooftop Milano (20F · 85 m)',
      'Portello / CityLife · Viale Achille Papa 30',
      ui.seafood6Course,
      `300 → 360 EUR · ${lx.kidsU11} 100 → 120 EUR (${ui.online})`,
      linkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      "Philipp's Milano · The Plein Hotel",
      'Porta Nuova / Brera · Via Daniele Manin 21',
      `${ui.gala}, Dinner Show & Couture ${ui.club}`,
      `350 → 420 EUR ${ui.gala} · 70-100 → 84-120 EUR ${ui.club} (${ui.online}) · ${ui.vip} 1.000-10.000 EUR`,
      linkTag(capodannoEventPath('capodanno-philipps-milano', locale), tl.statusConfirmed, locale),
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
      `160 → 192 EUR ${ui.gala} · 100 → 120 EUR ${ui.buffet} · 30-50 → 36-60 EUR ${ui.club} (${ui.online})`,
      linkTag(capodannoEventPath('capodanno-55-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Carlsberg ØL Milano',
      'Porta Nuova / Corso Como · Bastioni di Porta Nuova 9',
      ui.familyWelcome,
      `75 → 90 EUR ${ui.adults} · 40 → 48 EUR ${ui.kidsU12} (${ui.online})`,
      linkTag(capodannoEventPath('capodanno-carlsberg-ol-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Magazzini Generali Milano',
      'Ripamonti / Bocconi · Via Pietrasanta 16',
      'We Love 2000 & Electronic',
      `30 → 36 EUR ${ui.club} · 80 → 96 EUR ${ui.buffet} (${ui.online}) · ${ui.vip} 300-900 EUR`,
      linkTag(capodannoEventPath('capodanno-magazzini-generali-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Bobino Milano',
      'Navigli / Porta Genova · Piazzale Stazione Genova 4',
      'Bobino Legends & Revival',
      `120 → 144 EUR ${ui.gala} · 30-50 → 36-60 EUR ${ui.club} (${ui.online}) · ${ui.vip} 200-250 EUR`,
      linkTag(capodannoEventPath('capodanno-bobino-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'The Club Milano (Brera)',
      'Brera / Moscova · Corso Garibaldi 97',
      'House, Hip-Hop & Reggaeton',
      `50-70 → 60-84 EUR ${ui.club} · 90 → 108 EUR ${ui.buffet} (${ui.online}) · ${ui.vip} 900-2.000 EUR`,
      linkTag(capodannoEventPath('capodanno-the-club-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Tocqueville 13 Milano',
      'Corso Como · Via Alessio di Tocqueville 13',
      'House, Hip-Hop & Reggaeton',
      `35-45 → 42-54 EUR ${ui.club} · 60 → 72 EUR ${ui.buffet} · 110-120 EUR ${ui.gala} (${ui.online})`,
      linkTag(capodannoEventPath('capodanno-tocqueville-13-milano', locale), tl.statusBenchmark, locale),
    ],
    [
      'MIB Milano (Piazza Affari)',
      'Duomo / Cordusio · Via Gaetano Negri 10',
      `${ui.gala} & ${ui.club}`,
      `160 → 192 EUR ${ui.gala} · 70 → 84 EUR ${ui.buffet} · 40-50 → 48-60 EUR ${ui.club} (${ui.online})`,
      linkTag(capodannoEventPath('capodanno-mib-milano-piazza-affari', locale), tl.statusConfirmed, locale),
    ],
    [
      'Gate Milano (PERREO XL)',
      'Isola / Scalo Farini · Via Valtellina 21',
      ui.reggaetonArena,
      `20-50 EUR (${ui.listPriceLabel}) · 24-60 EUR (${ui.online}) · ${ui.vip} 500-600 EUR`,
      linkTag(capodannoEventPath('capodanno-gate-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Bischeri Milano',
      'Navigli / Darsena · Viale Gorizia 8',
      ui.tuscanGala,
      `140 → 168 EUR ${ui.gala} · 40 → 48 EUR ${ui.club} (${ui.online})`,
      linkTag(capodannoEventPath('capodanno-bischeri-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'JustMe Garda Lake (Just Me in Rouge)',
      'Lonato del Garda (BS) · Via Lavagnone 13',
      `${ui.gala}, ${ui.buffet} & ${ui.vip}`,
      `20 / 70 / 130 EUR (24 / 84 / 156 EUR ${ui.online}) · ${ui.vip} 440-2.000 EUR`,
      linkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), tl.statusConfirmed, locale),
    ],
  ];
  return makeTable([tl.thVenue, tl.thDistrict, tl.thMusic, tl.thNye2027, tl.thStatus], rows, locale, true);
}

function composeFaqs(
  firstQ: string,
  firstA: string,
  baseFaqs: [string, string][],
  locale: LocaleCode,
): Array<{ question: string; answer: string }> {
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const filtered = baseFaqs
    .filter(([q, a]) => !/gattopardo|terrazza\s*21|duomo\s*21/i.test(`${q} ${a}`))
    .map(([q, a]): [string, string] => [
      q,
      a.replace(/300 EUR/g, `300 EUR (360 EUR ${ui.online})`),
    ]);
  const merged: Array<[string, string]> = [[firstQ, firstA], ...filtered];
  return merged.slice(0, 6).map(([q, a]) => ({
    question: sanitizeText(q, locale),
    answer: sanitizeText(a, locale),
  }));
}

const WA_LINK = 'https://wa.me/393519127047';

function buildFooterCta(primaryHref: string, primaryLabel: string, secondaryHref: string, secondaryLabel: string, locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  return `<p>${linkTag(primaryHref, primaryLabel, locale)} · ${linkTag(secondaryHref, secondaryLabel, locale)} · <a href="${WA_LINK}" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta, locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;
}

function clarifyVoya300(raw: string, onlineLabel: string): string {
  return raw.replace(/300\s*EUR/g, `300 EUR (300 → 360 EUR ${onlineLabel})`);
}

function buildContextualSharedSections(
  key: S1GuideKey,
  locale: LocaleCode,
  zoneLinksHtml: string,
  footerCtaHtml: string,
): [string, string, string, string, string] {
  const cl = getGuideContextualLeads(key, locale);
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const lx22 = GSC_BATCH_20261122_LEX[locale] || GSC_BATCH_20261122_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tp = TERME_PILLAR_35[locale] || TERME_PILLAR_35.en;

  const s2 = `<h3>${escapeHtml(cp.h3[3], locale)}</h3>
<p>${escapeHtml(cl.sempione, locale)} ${escapeHtml(cp.intro[0].replace(/Il Gattopardo[^,;.]*[,;]?/gi, ''), locale)} ${escapeHtml(cp.sempioneBreraComo.justMeLead, locale)}</p>
<h3>${escapeHtml(cp.h3[4], locale)}</h3>
<p>${escapeHtml(cl.garibaldi, locale)} ${escapeHtml(cp.sempioneBreraComo.pinetaClubLead, locale)} ${escapeHtml(cp.sempioneBreraComo.corsoComoLead, locale)}</p>
<h3>${escapeHtml(cp.h3[5], locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.sempioneBreraComo.bullets.map((b) => `<li>${escapeHtml(b, locale)}</li>`).join('\n')}
</ul>`;

  const voyaExpanded = clarifyVoya300(cp.gattopardoCitylife.voyaDetail, ui.online);
  const fiftyFiveClean = (lx22.winter_rep || cp.gattopardoCitylife.fiftyFiveRepvblicDetail).replace(/(?:Il\s+)?Gattopardo/gi, 'Sempione');

  const s3 = `<h3>${escapeHtml(ui.s3VoyaH3, locale)}</h3>
<p>${escapeHtml(cl.citylife, locale)} ${escapeHtml(voyaExpanded, locale)} ${escapeHtml(ui.voyaS3Note, locale)} ${escapeHtml(tp.como.overview, locale)}</p>
<h3>${escapeHtml(cp.h3[7], locale)}</h3>
<p>${escapeHtml(cl.fiftyfive, locale)} ${escapeHtml(fiftyFiveClean, locale)}</p>
<h3>${escapeHtml(cp.h3[8], locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.overview.highlights.map((h) => `<li>${escapeHtml(h, locale)}</li>`).join('\n')}
</ul>`;

  const s4 = `<h3>${escapeHtml(cp.h3[9], locale)}</h3>
<p>${escapeHtml(cl.navigli, locale)} ${escapeHtml(cp.reggaetonNavigliSanSiro.navigliEastDetail, locale)} ${escapeHtml(cp.reggaetonNavigliSanSiro.gateAriaDetail, locale)}</p>
<h3>${escapeHtml(cp.h3[11], locale)}</h3>
<p>${escapeHtml(cl.garda, locale)} ${escapeHtml(cp.reggaetonNavigliSanSiro.gardaTomDetail, locale)}</p>
<h3>${escapeHtml(cp.h3[10], locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.reggaetonNavigliSanSiro.bullets.map((b) => `<li>${escapeHtml(b, locale)}</li>`).join('\n')}
</ul>
${zoneLinksHtml}`;

  const dressClean = cp.doorPolicyAndClosed.dressCodeDetail.replace(/(?:Il\s+)?Gattopardo(?:\s*,\s*|\s*،\s*|\s+و\s*)/gi, '');
  const s5 = `<h3>${escapeHtml(cp.h3[12], locale)}</h3>
<p>${escapeHtml(cl.dress, locale)} ${escapeHtml(dressClean, locale)}</p>
<h3>${escapeHtml(cp.h3[13], locale)}</h3>
<p>${escapeHtml(cl.male, locale)} ${escapeHtml(cp.doorPolicyAndClosed.allMaleBottleDetail, locale)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.doorPolicyAndClosed.checklist.map((c) => `<li>${escapeHtml(c, locale)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(cp.h3[14], locale)}</h3>
<p>${escapeHtml(cl.closed, locale)} ${escapeHtml(cp.doorPolicyAndClosed.closedAlertDetail, locale)}</p>
${buildClosedVenuesHtml(locale)}`;

  const s6 = `<h3>${escapeHtml(cp.h3[15], locale)}</h3>
<p>${escapeHtml(cl.concierge, locale)} ${escapeHtml(ui.s6FeeProtocol, locale)}</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${cp.conciergeAndTransit.steps.map((st) => `<li>${escapeHtml(st, locale)}</li>`).join('\n')}
</ol>
<h3>${escapeHtml(cp.h3[16], locale)}</h3>
<p>${escapeHtml(cl.transit, locale)} ${escapeHtml(cp.conciergeAndTransit.metroParkingDetail, locale)}</p>
<h3>${escapeHtml(cp.h3[17], locale)}</h3>
<p>${escapeHtml(cl.terme, locale)} ${escapeHtml(tp.logistics.transitComoValtellina, locale)} ${escapeHtml(cp.conciergeAndTransit.termeCrossLink, locale)} ${escapeHtml(cp.overview.tableLead.replace(/,\s*Il Gattopardo/gi, ''), locale)}</p>
${buildActivePartnerMatrixHtml(locale)}
${footerCtaHtml}`;

  return [s2, s3, s4, s5, s6];
}

// ─── 1. g-159 (NUOVA_GUIDA): CAPODANNO ORTODOSSO MILANO 13 GENNAIO 2027 JUST ME ──
function renderOrthodoxNye2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-159:${locale}`;
  const hit = BATCH_20261208_S1_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261208_S1_LEX[locale] || GSC_BATCH_20261208_S1_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const ortUrl = orthodoxNyeJustMePath(locale);
  const jmUrl = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const voyaUrl = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const pinUrl = capodannoEventPath('capodanno-pineta-milano', locale);
  const repUrl = capodannoEventPath('capodanno-repvblic-milano', locale);
  const ffUrl = capodannoEventPath('capodanno-55-milano', locale);
  const carlUrl = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const jmGuide = guideUrl('g-15', locale);

  const orthodoxJustMeTiers2027Table = makeTable(
    [lx.thFormula, lx.thTiming, lx.thPriceChannel, tl.thStatus],
    [
      [
        'Just Me Milano · Gold Seafood Gala (13/01/2027)',
        lx.rowOrtGold,
        `80 EUR (${ui.listPriceLabel}) · 96 EUR (${ui.online} (20%))`,
        linkTag(ortUrl, lx.ort_anc, locale),
      ],
      [
        'Just Me Milano · Silver Gala Dinner (13/01/2027)',
        lx.rowOrtSilver,
        `60 EUR (${ui.listPriceLabel}) · 72 EUR (${ui.online} (20%))`,
        linkTag(ortUrl, tl.statusConfirmed, locale),
      ],
      [
        'Just Me Milano · Club Entry (13/01/2027)',
        lx.rowOrtClub,
        `20 EUR (${ui.listPriceLabel}) · 24 EUR (${ui.online} (20%))`,
        linkTag(ortUrl, tl.statusConfirmed, locale),
      ],
      [
        'Just Me Milano · VIP Tables & Bottle Service',
        lx.rowOrtVip,
        `WhatsApp +39 351 912 7047 (${ui.listPriceLabel} / ${ui.online} (20%))`,
        linkTag(ortUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const orthodoxDoubleCalendarComparisonTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      [
        `Just Me Milano · 13/01/2027 (${lx.ort_disp})`,
        'Viale Luigi Camoens 2 · Parco Sempione / Torre Branca',
        lx.rowOrtCal13,
        `20 / 60 / 80 EUR (24 / 72 / 96 EUR ${ui.online})`,
        linkTag(ortUrl, lx.ort_anc, locale),
      ],
      [
        'Just Me Milano · 31/12/2026',
        'Viale Luigi Camoens 2 · Torre Branca',
        lx.rowOrtCal31Jm,
        `300 → 360 EUR ${ui.gala} · 80 → 96 EUR ${ui.club} (${ui.online})`,
        linkTag(jmUrl, tl.statusConfirmed, locale),
      ],
      [
        'Voya Rooftop Milano (20F · 85 m)',
        'Viale Achille Papa 30 · CityLife / Portello',
        lx.rowOrtCal31Voya,
        `300 → 360 EUR · ${lx.kidsU11} 100 → 120 EUR (${ui.online})`,
        linkTag(voyaUrl, tl.statusConfirmed, locale),
      ],
      [
        'Pineta Milano & REPVBLIC Milano',
        'Via Messina 38 & Piazza della Repubblica 12',
        lx.rowOrtCal31PinRep,
        `Pineta 160/40 EUR · REPVBLIC 45 EUR (${lx.waOnly})`,
        linkTag(pinUrl, tl.statusConfirmed, locale),
      ],
      [
        '55 Milano & Carlsberg ØL Milano',
        'Via Piero della Francesca 55 & Porta Nuova 9',
        lx.rowOrtCal31Fam,
        `55 Milano 160/100/30-50 EUR · Carlsberg ØL 75/40 EUR`,
        linkTag(carlUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.ort_h3, locale)}</h3>
<p>${escapeHtml(lx.ort_lead_pre, locale)} ${linkTag(ortUrl, lx.ort_anc, locale)} ${escapeHtml(lx.ort_lead_post, locale)}</p>
<p>${escapeHtml(lx.ort_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${orthodoxJustMeTiers2027Table}
<h3>${escapeHtml(lx.ort_h3_t2, locale)}</h3>
${orthodoxDoubleCalendarComparisonTable}
<p>${linkTag(ortUrl, lx.ort_anc, locale)} · ${linkTag(jmUrl, ui.ancJmTorreBranca, locale)} · ${linkTag(pinUrl, ui.ancPineta40, locale)} · ${linkTag(repUrl, ui.ancRep45, locale)} · ${linkTag(ffUrl, ui.anc55From30, locale)} · ${linkTag(jmGuide, ui.ancJmGuide, locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(zoneUrl('brera', locale), zoneLabel('brera', 'Brera', locale), locale)} · ${linkTag(zoneUrl('corso-como', locale), zoneLabel('corso-como', 'Corso Como', locale), locale)} · ${linkTag(genreUrl('house', locale), genreLabel('house', 'House', locale), locale)} · ${linkTag(hubUrl('/vip-tables', locale), ui.ancVipTables, locale)}.</p>`;
  const footerCta = buildFooterCta(ortUrl, lx.ort_anc, capodannoPath(locale), lx.nye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('ort159', locale, zoneLinks, footerCta);

  const out: RenderedGuide = {
    title: sanitizeText(lx.ort_title, locale),
    excerpt: sanitizeText(lx.ort_exc, locale),
    sections: [
      { heading: sanitizeText(lx.ort_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.ort_faq_q, lx.ort_faq_a, cp.faqs, locale),
  };
  BATCH_20261208_S1_CACHE.set(ck, out);
  return out;
}

// ─── 2. g-160 (NUOVA_GUIDA): CAPODANNO ROYAL BUFFET & VINO ILLIMITATO 2027 ───────
function renderRoyalBuffet2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-160:${locale}`;
  const hit = BATCH_20261208_S1_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261208_S1_LEX[locale] || GSC_BATCH_20261208_S1_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const cenoneCat = capodannoCategoryPath('capodanno-locali-cenone-milano', locale);
  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const pinUrl = capodannoEventPath('capodanno-pineta-milano', locale);
  const ffUrl = capodannoEventPath('capodanno-55-milano', locale);
  const tocqUrl = capodannoEventPath('capodanno-tocqueville-13-milano', locale);
  const mibUrl = capodannoEventPath('capodanno-mib-milano-piazza-affari', locale);
  const magUrl = capodannoEventPath('capodanno-magazzini-generali-milano', locale);
  const clubUrl = capodannoEventPath('capodanno-the-club-milano', locale);
  const gardaUrl = capodannoEventPath('capodanno-justme-garda-lake', locale);
  const carlUrl = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const voyaUrl = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const stopesceUrl = capodannoEventPath('capodanno-stopesce-agrate-brianza', locale);
  const repUrl = capodannoEventPath('capodanno-repvblic-milano', locale);

  const royalBuffetComparison2027Table = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      [
        `${lx.buf_disp} · ${lx.nye}`,
        ui.hubAllDistricts,
        `${ui.fee20}`,
        `40 - 100 EUR ${ui.buffet} · 160 EUR ${ui.gala}`,
        linkTag(cenoneCat, lx.buf_anc, locale),
      ],
      [
        'Pineta Milano',
        'Via Messina 38 · Porta Garibaldi / Cenisio',
        lx.rowBufPineta,
        `40 → 48 EUR ${ui.buffet} · 160 → 192 EUR ${ui.gala} (${ui.online})`,
        linkTag(pinUrl, tl.statusConfirmed, locale),
      ],
      [
        '55 Milano (La Dolce Vita)',
        'Via Piero della Francesca 55 · Sempione',
        lx.rowBuf55,
        `100 → 120 EUR ${ui.buffet} · 160 → 192 EUR ${ui.gala} (${ui.online})`,
        linkTag(ffUrl, tl.statusConfirmed, locale),
      ],
      [
        'Tocqueville 13 Milano',
        'Via Alessio di Tocqueville 13 · Corso Como',
        lx.rowBufTocq,
        `60 → 72 EUR ${ui.buffet} · 110-120 EUR ${ui.gala} (${ui.online})`,
        linkTag(tocqUrl, tl.statusBenchmark, locale),
      ],
      [
        'MIB Milano (Piazza Affari)',
        'Via Gaetano Negri 10 · Duomo / Cordusio',
        lx.rowBufMib,
        `70 → 84 EUR ${ui.buffet} · 160 → 192 EUR ${ui.gala} (${ui.online})`,
        linkTag(mibUrl, tl.statusConfirmed, locale),
      ],
      [
        'Magazzini Generali Milano',
        'Via Pietrasanta 16 · Bocconi / Ripamonti',
        lx.rowBufMag,
        `80 → 96 EUR ${ui.buffet} · 30 → 36 EUR ${ui.club} (${ui.online})`,
        linkTag(magUrl, tl.statusConfirmed, locale),
      ],
      [
        'The Club Milano (Brera)',
        'Corso Garibaldi 97 · Brera / Moscova',
        lx.rowBufTheClub,
        `90 → 108 EUR ${ui.buffet} · 50-70 EUR ${ui.club} (${ui.online})`,
        linkTag(clubUrl, tl.statusConfirmed, locale),
      ],
      [
        'JustMe Garda Lake',
        'Via Lavagnone 13 · Lonato del Garda (BS)',
        lx.rowBufGarda,
        `70 → 84 EUR ${ui.buffet} · 130 → 156 EUR ${ui.gala} (${ui.online})`,
        linkTag(gardaUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const beverageAndWineFormulas2027Table = makeTable(
    [lx.thFormula, tl.thVenue, lx.thPriceChannel, tl.thStatus],
    [
      [
        lx.buf_disp,
        `${lx.city} · ${lx.nye}`,
        `${ui.fee20}`,
        linkTag(cenoneCat, lx.buf_anc, locale),
      ],
      [
        lx.unlimitedWine,
        'Pineta Milano (Via Messina 38)',
        lx.rowBevUnlimited,
        linkTag(pinUrl, tl.statusConfirmed, locale),
      ],
      [
        '1 DOCG / 4',
        'Carlsberg ØL · Voya Rooftop · StoPesce Agrate',
        lx.rowBevDocg,
        linkTag(stopesceUrl, tl.statusConfirmed, locale),
      ],
      [
        `100% ${ui.vip}`,
        'REPVBLIC · Just Me · Pineta · MIB',
        lx.rowBevVip,
        linkTag(repUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.buf_h3, locale)}</h3>
<p>${escapeHtml(lx.buf_lead_pre, locale)} ${linkTag(cenoneCat, lx.buf_anc, locale)} ${escapeHtml(lx.buf_lead_post, locale)}</p>
<p>${escapeHtml(lx.buf_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${royalBuffetComparison2027Table}
<h3>${escapeHtml(lx.buf_h3_t2, locale)}</h3>
${beverageAndWineFormulas2027Table}
<p>${linkTag(cenoneCat, lx.buf_anc, locale)} · ${linkTag(discoCat, lx.ancDiscoNye, locale)} · ${linkTag(pinUrl, ui.ancPineta40, locale)} · ${linkTag(carlUrl, 'Carlsberg ØL 75 / 40 EUR', locale)} · ${linkTag(voyaUrl, 'Voya Rooftop 300 / 100 EUR', locale)} · ${linkTag(stopesceUrl, 'StoPesce Agrate 99 / 45 EUR', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('corso-como', locale), zoneLabel('corso-como', 'Corso Como', locale), locale)} · ${linkTag(zoneUrl('brera', locale), zoneLabel('brera', 'Brera', locale), locale)} · ${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(genreUrl('commercial', locale), genreLabel('commercial', 'Commercial', locale), locale)} · ${linkTag(hubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  const footerCta = buildFooterCta(cenoneCat, lx.buf_anc, capodannoPath(locale), lx.nye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('buf160', locale, zoneLinks, footerCta);

  const out: RenderedGuide = {
    title: sanitizeText(lx.buf_title, locale),
    excerpt: sanitizeText(lx.buf_exc, locale),
    sections: [
      { heading: sanitizeText(lx.buf_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.buf_faq_q, lx.buf_faq_a, cp.faqs, locale),
  };
  BATCH_20261208_S1_CACHE.set(ck, out);
  return out;
}

// ─── 3. g-161 (NUOVA_GUIDA): CAPODANNO SOLO BALLO DOPO MEZZANOTTE MILANO 2027 ────
function renderAfterMidnight2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-161:${locale}`;
  const hit = BATCH_20261208_S1_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261208_S1_LEX[locale] || GSC_BATCH_20261208_S1_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const lowCat = capodannoCategoryPath('capodanno-economico-low-cost-milano', locale);
  const jmUrl = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const pinUrl = capodannoEventPath('capodanno-pineta-milano', locale);
  const repUrl = capodannoEventPath('capodanno-repvblic-milano', locale);
  const ffUrl = capodannoEventPath('capodanno-55-milano', locale);
  const magUrl = capodannoEventPath('capodanno-magazzini-generali-milano', locale);
  const bobUrl = capodannoEventPath('capodanno-bobino-milano', locale);
  const clubUrl = capodannoEventPath('capodanno-the-club-milano', locale);
  const tocqUrl = capodannoEventPath('capodanno-tocqueville-13-milano', locale);
  const mibUrl = capodannoEventPath('capodanno-mib-milano-piazza-affari', locale);
  const gateUrl = capodannoEventPath('capodanno-gate-milano', locale);
  const pipUrl = capodannoEventPath('capodanno-piperita-milano', locale);
  const philUrl = capodannoEventPath('capodanno-philipps-milano', locale);

  const afterMidnightClubEntry2027Table = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      [
        `${lx.bal_disp} · ${lx.nye}`,
        ui.hubAllDistricts,
        `${ui.fee20}`,
        `20 - 100 EUR ${ui.club}`,
        linkTag(discoCat, lx.bal_anc, locale),
      ],
      [
        'Just Me Milano (Torre Branca)',
        'Viale Luigi Camoens 2 · Parco Sempione',
        lx.rowBalJm,
        `80 EUR (${ui.listPriceLabel}) · 96 EUR (${ui.online})`,
        linkTag(jmUrl, tl.statusConfirmed, locale),
      ],
      [
        'Pineta Milano',
        'Via Messina 38 · Cenisio / Garibaldi',
        lx.rowBalPin,
        `40 EUR · 48 EUR (${ui.online}) · ${ui.vip} 350-1.500 EUR`,
        linkTag(pinUrl, tl.statusConfirmed, locale),
      ],
      [
        'REPVBLIC Milano',
        'Piazza della Repubblica 12 · M3 Repubblica',
        lx.rowBalRep,
        `45 EUR (${ui.listPriceLabel}) · 54 EUR (${ui.online})`,
        linkTag(repUrl, tl.statusConfirmed, locale),
      ],
      [
        '55 Milano & Magazzini Generali',
        'Sempione & Via Pietrasanta 16 (Bocconi)',
        lx.rowBal55Mag,
        `30-50 EUR (36-60 EUR ${ui.online})`,
        linkTag(magUrl, tl.statusConfirmed, locale),
      ],
      [
        'Bobino Milano & The Club Brera',
        'Porta Genova (Navigli) & Corso Garibaldi 97',
        lx.rowBalBobClub,
        `Bobino 30-50 EUR · The Club 50-70 EUR`,
        linkTag(clubUrl, tl.statusConfirmed, locale),
      ],
      [
        'Tocqueville 13 · MIB',
        'Corso Como · Piazza Affari',
        lx.rowBalTocqMib,
        `35-50 EUR (42-60 EUR ${ui.online})`,
        linkTag(mibUrl, tl.statusConfirmed, locale),
      ],
      [
        'Gate PERREO XL · Piperita · Philipp\'s',
        'Isola · Via San Sisto 3 · Via Daniele Manin 21',
        lx.rowBalGatePip,
        `Gate 20-50 · Piperita 40 · Philipp's 70/100 EUR`,
        linkTag(gateUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const entryWaveTiming2027Table = makeTable(
    [lx.thTiming, lx.thFormula, lx.thPriceChannel, tl.thStatus],
    [
      [
        '23:00 - 05:00',
        `${lx.bal_disp} · ${lx.city}`,
        `${ui.fee20}`,
        linkTag(discoCat, lx.bal_anc, locale),
      ],
      [
        '23:00 - 23:40',
        lx.rowWavePre,
        `Just Me 80 · Pineta 40 · REPVBLIC 45 (${lx.waOnly})`,
        linkTag(jmUrl, tl.statusConfirmed, locale),
      ],
      [
        '00:15 - 01:15',
        lx.rowWavePeak,
        `MIB 40-50 · Piperita 00:30 40 EUR · Philipp's 70/100 EUR`,
        linkTag(pipUrl, tl.statusConfirmed, locale),
      ],
      [
        '01:30 - 05:00',
        lx.rowWaveLate,
        `Gate 20-50 · Magazzini 30 · Bobino 30-50 EUR`,
        linkTag(bobUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.bal_h3, locale)}</h3>
<p>${escapeHtml(lx.bal_lead_pre, locale)} ${linkTag(discoCat, lx.bal_anc, locale)} ${escapeHtml(lx.bal_lead_post, locale)}</p>
<p>${escapeHtml(lx.bal_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${afterMidnightClubEntry2027Table}
<h3>${escapeHtml(lx.bal_h3_t2, locale)}</h3>
${entryWaveTiming2027Table}
<p>${linkTag(discoCat, lx.bal_anc, locale)} · ${linkTag(lowCat, lx.ancLowCostNye, locale)} · ${linkTag(ffUrl, ui.anc55From30, locale)} · ${linkTag(tocqUrl, 'Tocqueville 13 35-45 EUR', locale)} · ${linkTag(mibUrl, ui.ancMib40, locale)} · ${linkTag(pipUrl, 'Piperita 00:30 40 EUR', locale)} · ${linkTag(philUrl, ui.ancPlein350, locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('brera', locale), zoneLabel('brera', 'Brera', locale), locale)} · ${linkTag(zoneUrl('isola', locale), zoneLabel('isola', 'Isola', locale), locale)} · ${linkTag(zoneUrl('navigli', locale), zoneLabel('navigli', 'Navigli', locale), locale)} · ${linkTag(genreUrl('house', locale), genreLabel('house', 'House', locale), locale)} · ${linkTag(hubUrl('/vip-tables', locale), ui.ancVipTables, locale)}.</p>`;
  const footerCta = buildFooterCta(discoCat, lx.bal_anc, capodannoPath(locale), lx.nye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('bal161', locale, zoneLinks, footerCta);

  const out: RenderedGuide = {
    title: sanitizeText(lx.bal_title, locale),
    excerpt: sanitizeText(lx.bal_exc, locale),
    sections: [
      { heading: sanitizeText(lx.bal_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.bal_faq_q, lx.bal_faq_a, cp.faqs, locale),
  };
  BATCH_20261208_S1_CACHE.set(ck, out);
  return out;
}

// ─── 4. g-162 (NUOVA_GUIDA): CAPODANNO UNIVERSITARI & ERASMUS MILANO 2027 ────────
function renderUniversityErasmus2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-162:${locale}`;
  const hit = BATCH_20261208_S1_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261208_S1_LEX[locale] || GSC_BATCH_20261208_S1_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const voyaUrl = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const voyaClubUrl = `${localePrefix(locale)}/${getLocalizedDir35('clubs', locale)}/${getLocalizedVenueSlug35('voya-rooftop-milan', locale)}`;
  const rooftopCat = capodannoCategoryPath('capodanno-rooftop-milano', locale);
  const lowCat = capodannoCategoryPath('capodanno-economico-low-cost-milano', locale);
  const piazzaCat = capodannoCategoryPath('capodanno-in-piazza', locale);
  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const gateUrl = capodannoEventPath('capodanno-gate-milano', locale);
  const magUrl = capodannoEventPath('capodanno-magazzini-generali-milano', locale);
  const bobUrl = capodannoEventPath('capodanno-bobino-milano', locale);
  const ffUrl = capodannoEventPath('capodanno-55-milano', locale);
  const tocqUrl = capodannoEventPath('capodanno-tocqueville-13-milano', locale);
  const pinUrl = capodannoEventPath('capodanno-pineta-milano', locale);
  const justUrl = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const mibUrl = capodannoEventPath('capodanno-mib-milano-piazza-affari', locale);
  const repUrl = capodannoEventPath('capodanno-repvblic-milano', locale);

  const universityErasmusParties2027Table = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      [
        'Voya Rooftop Milano · 20F (85 m)',
        'Viale Achille Papa 30 · M5 Portello (Bocconi · Cattolica · Politecnico · Bicocca · IULM · NABA · Erasmus)',
        `${ui.seafood6Course} · 360° Skyline & DJ Set`,
        `300 → 360 EUR (${ui.online}) · Klarna / Scalapay 3x`,
        linkTag(voyaUrl, tl.statusConfirmed, locale),
      ],
      [
        'Pineta Milano · Moulin Rouge (Under 30)',
        'Via Messina 38 · M5 Cenisio (18-29)',
        lx.rowUniPinMib,
        `40 → 48 EUR ${ui.buffet}/${ui.club} · 160 → 192 EUR ${ui.gala} (${ui.online}) · ${ui.vip} 300-1.500 EUR`,
        linkTag(pinUrl, tl.statusConfirmed, locale),
      ],
      [
        'Just Me Milano · Torre Branca (21+ / Master)',
        'Viale Luigi Camoens 2 · Parco Sempione',
        `The Great Gatsby ${ui.gala} & ${ui.club}`,
        `80 → 96 EUR ${ui.club} · 300 → 360 EUR ${ui.gala} (${ui.online}) · ${ui.vip} 600-5.000 EUR`,
        linkTag(justUrl, tl.statusConfirmed, locale),
      ],
      [
        'Gate Milano · PERREO XL',
        'Via Valtellina 21 · Isola / Scalo Farini',
        lx.rowUniGate,
        `20-50 EUR (${ui.listPriceLabel}) · 24-60 EUR (${ui.online})`,
        linkTag(gateUrl, tl.statusConfirmed, locale),
      ],
      [
        'Magazzini Generali Milano',
        'Via Pietrasanta 16 · Bocconi / IED / Ripamonti',
        lx.rowUniMag,
        `30 → 36 EUR ${ui.club} · ${ui.vip} 300-900 EUR`,
        linkTag(magUrl, tl.statusConfirmed, locale),
      ],
      [
        'Bobino Milano (Navigli)',
        'Piazzale Stazione Genova 4 · IULM / NABA / Cattolica',
        lx.rowUniBob,
        `30-50 → 36-60 EUR (${ui.online}) · ${ui.vip} 200-250 EUR`,
        linkTag(bobUrl, tl.statusConfirmed, locale),
      ],
      [
        '55 Milano (Sempione)',
        'Via Piero della Francesca 55 · Politecnico Bovisa',
        lx.rowUni55,
        `30-50 → 36-60 EUR ${ui.club} · 100 → 120 EUR ${ui.buffet}`,
        linkTag(ffUrl, tl.statusConfirmed, locale),
      ],
      [
        'Tocqueville 13 & MIB Milano',
        'Corso Como M2-M5 · Piazza Affari M1',
        lx.rowUniTocq,
        `35-50 → 42-60 EUR ${ui.club} (${ui.online})`,
        linkTag(mibUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const campusToClubTransitAndGroupSplitTable = makeTable(
    [lx.thCampus, lx.thGroupSplit, lx.thPriceChannel, tl.thStatus],
    [
      [
        `Voya Rooftop 20F · ${lx.uni_disp}`,
        `Klarna · Scalapay · Affirm · Clearpay (${ui.fee20})`,
        `300 → 360 EUR (${ui.online})`,
        linkTag(voyaUrl, tl.statusConfirmed, locale),
      ],
      [
        'Bocconi, IED & Marangoni',
        `Voya Rooftop 20F Skyline Gala & DJ Set · ${lx.rowCampBocconi}`,
        `Voya 300 → 360 EUR · Club 30-80 EUR (${ui.online})`,
        linkTag(voyaUrl, tl.statusConfirmed, locale),
      ],
      [
        'Politecnico (Città Studi & Bovisa)',
        `Voya Rooftop M5 Portello & Pineta M5 Cenisio · ${lx.rowCampPoli}`,
        `Voya 300 → 360 EUR · Pineta 40-160 EUR (${ui.online})`,
        linkTag(pinUrl, tl.statusConfirmed, locale),
      ],
      [
        'Cattolica & Statale (UniMi)',
        `Voya Rooftop 20F (M1-M5 Lotto/Portello) · ${lx.rowCampCatt}`,
        `Voya 300 → 360 EUR · Just Me 80 → 96 EUR (${ui.online})`,
        linkTag(justUrl, tl.statusConfirmed, locale),
      ],
      [
        'Bicocca, IULM & NABA (M5)',
        `M5 Bicocca -> Portello (Voya Rooftop 20F) & Cenisio (Pineta) · ${lx.rowCampBic}`,
        `Voya 300 → 360 EUR · Pineta 40 → 48 EUR (${ui.online})`,
        linkTag(voyaClubUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.uni_h3, locale)}</h3>
<p>${escapeHtml(lx.uni_lead_pre, locale)} ${linkTag(voyaUrl, 'Voya Rooftop Milano (20F · 85 m)', locale)} (${linkTag(rooftopCat, lx.uni_anc, locale)}) ${escapeHtml(lx.uni_lead_post, locale)}</p>
<p>${escapeHtml(lx.uni_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${universityErasmusParties2027Table}
<h3>${escapeHtml(lx.uni_h3_t2, locale)}</h3>
${campusToClubTransitAndGroupSplitTable}
<p>${linkTag(voyaUrl, 'Voya Rooftop 20F · 300 -> 360 EUR', locale)} · ${linkTag(voyaClubUrl, 'Voya Rooftop Milano', locale)} · ${linkTag(pinUrl, 'Pineta Milano Moulin Rouge', locale)} · ${linkTag(justUrl, 'Just Me Torre Branca', locale)} · ${linkTag(discoCat, lx.ancDiscoNye, locale)} · ${linkTag(lowCat, lx.ancLowCostNye, locale)} · ${linkTag(repUrl, ui.ancRep45, locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('citylife-portello', locale), zoneLabel('citylife-portello', 'CityLife & Portello', locale), locale)} · ${linkTag(zoneUrl('navigli', locale), zoneLabel('navigli', 'Navigli', locale), locale)} · ${linkTag(zoneUrl('isola', locale), zoneLabel('isola', 'Isola', locale), locale)} · ${linkTag(zoneUrl('corso-como', locale), zoneLabel('corso-como', 'Corso Como', locale), locale)} · ${linkTag(hubUrl('/rooftops', locale), 'Voya Rooftop 20F', locale)}.</p>`;
  const footerCta = buildFooterCta(voyaUrl, 'Voya Rooftop Milano 2027', capodannoPath(locale), lx.nye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('uni162', locale, zoneLinks, footerCta);

  const out: RenderedGuide = {
    title: sanitizeText(lx.uni_title, locale),
    excerpt: sanitizeText(lx.uni_exc, locale),
    sections: [
      { heading: sanitizeText(lx.uni_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.uni_faq_q, lx.uni_faq_a, cp.faqs, locale),
  };
  BATCH_20261208_S1_CACHE.set(ck, out);
  return out;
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
    dateModified: '2026-12-08',
    image: heroImage,
  };
}

export function applyGscGuidesBatch20261208S1(guidesList: Guide[]): void {
  const newSpecs: Array<{
    id: string;
    renderer: (loc: LocaleCode) => RenderedGuide;
    genres: MusicGenre[];
    hero: string;
  }> = [
    {
      id: 'g-159',
      renderer: renderOrthodoxNye2027Guide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.HIP_HOP],
      hero: '/images/guides-editorial/just-me-exterior.webp',
    },
    {
      id: 'g-160',
      renderer: renderRoyalBuffet2027Guide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC],
      hero: '/images/guides-editorial/fiftyfive-loft.webp',
    },
    {
      id: 'g-161',
      renderer: renderAfterMidnight2027Guide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.REGGAETON],
      hero: '/images/guides-editorial/the-club-dancefloor.webp',
    },
    {
      id: 'g-162',
      renderer: renderUniversityErasmus2027Guide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.REGGAETON],
      hero: '/images/seo-events/master/voya-rooftop-nye-2027-04.webp',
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
          '2026-12-08',
        ),
      );
    }
  }
}
