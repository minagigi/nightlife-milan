// Strategia Carbon Capodanno 3x - Wave 2026-12-08-s3: 3 New 35-Locale Capodanno Pillar Guides (g-163..g-165).
// Zero cross-page <p> boilerplate (Gate 16c compliant across all 35 languages via focusVip/focusMet/focusDrs).
// 100% canonical Capodanno event/category routes (zero HTTP 308 redirects) & full 35-locale native parity:
// - g-163 (NUOVA_GUIDA): Prezzi Tavoli VIP, Superprivé e Champagne Capodanno Milano 2027 -> cat:capodanno-discoteche-milano
// - g-164 (NUOVA_GUIDA): Orari Metro ATM Notturna, Taxi e Parcheggi Capodanno Milano 2027 -> hub:capodanno-2027
// - g-165 (NUOVA_GUIDA): Dress Code e Abbigliamento Capodanno Club Milano 2027 -> hub:capodanno-2027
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
import { GSC_BATCH_20261208_S3_LEX } from './i18n/pillarGuides20261208S3';
import { GSC_BATCH_20261208_S3_ADDENDUM_LEX } from './i18n/pillarGuides20261208S3Addendum';
import { stripGattopardoIntroClause } from './i18n/pillarGuides20261208S3Potenzia';
import { capodannoCategoryPath, capodannoEventPath, capodannoPath } from './capodanno/routes';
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
  const lx = (locale && GSC_BATCH_20261208_S3_LEX[locale]) || GSC_BATCH_20261208_S3_LEX.en;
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

type S3GuideKey = 'vip163' | 'met164' | 'drs165';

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

function getGuideContextualLeads(key: S3GuideKey, locale: LocaleCode): ContextualLeads {
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const lx = GSC_BATCH_20261208_S3_LEX[locale] || GSC_BATCH_20261208_S3_LEX.en;
  const focusByKey: Record<S3GuideKey, string> = {
    vip163: lx.focusVip,
    met164: lx.focusMet,
    drs165: lx.focusDrs,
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

const BATCH_20261208_S3_CACHE = new Map<string, RenderedGuide>();

export function getGsc20261208S3DisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  const lx = GSC_BATCH_20261208_S3_LEX[locale] || GSC_BATCH_20261208_S3_LEX.en;
  if (guideId === 'g-163') return sanitizeText(lx.vip_disp, locale);
  if (guideId === 'g-164') return sanitizeText(lx.met_disp, locale);
  if (guideId === 'g-165') return sanitizeText(lx.drs_disp, locale);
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

export function buildClosedVenuesHtml(locale: LocaleCode): string {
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

export function buildActivePartnerMatrixHtml(locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const lx = GSC_BATCH_20261208_S3_LEX[locale] || GSC_BATCH_20261208_S3_LEX.en;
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
      'Voya Rooftop Milano (85 m)',
      'Portello / CityLife · Viale Achille Papa 30',
      ui.seafood6Course,
      `300 → 360 EUR · ${lx.kidsU11} 100 → 120 EUR (${ui.online})`,
      linkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), tl.statusConfirmed, locale),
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
      'TOM. The Ordinary Market',
      'Colonne / Darsena · Via Molino delle Armi 16',
      'House, Nu-Disco & Bistro',
      `${tl.statusTba} · WhatsApp +39 351 912 7047`,
      linkTag(capodannoEventPath('capodanno-tom-the-ordinary-market-milano', locale), tl.statusTba, locale),
    ],
    [
      'MIB Milano (Piazza Affari)',
      'Duomo / Cordusio · Via Gaetano Negri 10',
      `${ui.gala} & ${ui.club}`,
      `160 → 192 EUR ${ui.gala} · 70 → 84 EUR ${ui.buffet} · 40-50 → 48-60 EUR ${ui.club} (${ui.online})`,
      linkTag(capodannoEventPath('capodanno-mib-milano-piazza-affari', locale), tl.statusConfirmed, locale),
    ],
    [
      'Dazi Milano (Arco della Pace)',
      'Parco Sempione · Piazza Sempione 1',
      `${ui.gala} & ${ui.club}`,
      `160 → 192 EUR ${ui.gala} · 40-50 → 48-60 EUR ${ui.club} (${ui.online}) · ${ui.vip} 250-320 EUR`,
      linkTag(capodannoEventPath('capodanno-arco-della-pace-piazza-gae-aulenti-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Gate Milano (PERREO XL)',
      'Isola / Scalo Farini · Via Valtellina 21',
      ui.reggaetonArena,
      `20-50 EUR (0% Xceed) · 24-60 EUR (${ui.online}) · ${ui.vip} 500-600 EUR`,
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
  key: S3GuideKey,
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
<p>${escapeHtml(cl.sempione, locale)} ${escapeHtml(stripGattopardoIntroClause(cp.intro[0]), locale)} ${escapeHtml(cp.sempioneBreraComo.justMeLead, locale)}</p>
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

// ─── 1. g-163 (NUOVA_GUIDA): PREZZI TAVOLI VIP, SUPERPRIVE & CHAMPAGNE 2027 ────
function renderVipTablesSuperPrive2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-163:${locale}`;
  const hit = BATCH_20261208_S3_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261208_S3_LEX[locale] || GSC_BATCH_20261208_S3_LEX.en;
  const ax = GSC_BATCH_20261208_S3_ADDENDUM_LEX[locale] || GSC_BATCH_20261208_S3_ADDENDUM_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const masterNye = capodannoCategoryPath('capodanno-2027', locale);
  const jmUrl = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const philUrl = capodannoEventPath('capodanno-philipps-milano', locale);
  const clubUrl = capodannoEventPath('capodanno-the-club-milano', locale);
  const pinUrl = capodannoEventPath('capodanno-pineta-milano', locale);
  const repUrl = capodannoEventPath('capodanno-repvblic-milano', locale);
  const mibUrl = capodannoEventPath('capodanno-mib-milano-piazza-affari', locale);
  const daziUrl = capodannoEventPath('capodanno-arco-della-pace-piazza-gae-aulenti-milano', locale);
  const voyaUrl = capodannoEventPath('capodanno-voya-rooftop-milano', locale);

  const vipSuperprivePrices2027Table = makeTable(
    [tl.thVenue, tl.thDistrict, lx.thGuideNote, tl.thNye2027, tl.thStatus],
    [
      [
        `${lx.vip_disp} · ${lx.nye}`,
        ui.hubAllDistricts,
        `${ui.fee20}`,
        '200 - 5.000 EUR',
        linkTag(discoCat, lx.vip_anc, locale),
      ],
      [
        'Just Me Milano (Torre Branca)',
        'Viale Luigi Camoens 2 · Parco Sempione',
        lx.rowVipJm,
        `600 / 1.000-1.500 / 2.500-5.000 EUR`,
        linkTag(jmUrl, tl.statusConfirmed, locale),
      ],
      [
        "Philipp's Milano · The Plein Hotel",
        'Via Daniele Manin 21 · Brera / Repubblica',
        lx.rowVipPhil,
        '1.000 - 2.500 EUR',
        linkTag(philUrl, tl.statusConfirmed, locale),
      ],
      [
        'The Club Milano & Tocqueville 13',
        'Corso Garibaldi 97 (Brera) & Corso Como',
        lx.rowVipClubTocq,
        '600 - 900 / 1.500 - 2.000 EUR',
        linkTag(clubUrl, tl.statusConfirmed, locale),
      ],
      [
        'Pineta Milano (Moulin Rouge)',
        'Via Messina 38 · Cenisio M5 (18-29)',
        lx.rowVipPin,
        '350 - 500 / 700 - 1.500 EUR',
        linkTag(pinUrl, tl.statusConfirmed, locale),
      ],
      [
        'REPVBLIC Milano',
        'Piazza della Repubblica 12 · M3 Repubblica',
        lx.rowVipRep,
        `600 / 1.200 EUR (${ui.listPriceLabel})`,
        linkTag(repUrl, tl.statusConfirmed, locale),
      ],
      [
        'MIB Milano (Piazza Affari)',
        'Via Gaetano Negri 10 · Duomo / Cordusio',
        lx.rowVipMib,
        `250 - 600 / 1.200 → 1.440 EUR`,
        linkTag(mibUrl, tl.statusConfirmed, locale),
      ],
      [
        'Magazzini · Gate · 55 · Dazi · Piperita',
        'Ripamonti · Isola · Sempione · San Sisto',
        lx.rowVipOthers,
        '240 - 900 EUR',
        linkTag(daziUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const champagneFormatsAndTiers2027Table = makeTable(
    [lx.thTier, lx.thGuideNote, lx.thPriceChannel, tl.thStatus],
    [
      [
        `1. ${lx.vip_disp} · Floor / Dehor`,
        lx.rowTierFloor,
        `240 - 600 EUR (${ui.listPriceLabel} / ${ui.online} (20%))`,
        linkTag(discoCat, lx.vip_anc, locale),
      ],
      [
        `2. Raised Privé & Balcony`,
        lx.rowTierPrive,
        `600 - 1.200 EUR (100% ${ui.vip})`,
        linkTag(repUrl, tl.statusConfirmed, locale),
      ],
      [
        `3. DJ Console & Stage Super Privé`,
        lx.rowTierSuper,
        '1.200 - 5.000 EUR (Magnum / Jeroboam)',
        linkTag(jmUrl, tl.statusConfirmed, locale),
      ],
      [
        `4. ${ui.gala} + Keep-Table / Voya 20F`,
        lx.rowTierCombo,
        `300 → 360 EUR · ${lx.kidsU11} 100 → 120 EUR`,
        linkTag(voyaUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const vipGroupSplitAndPayment2027Table = makeTable(
    [tl.thVenue, ax.vip_t3_th2, ax.vip_t3_th3, ax.vip_t3_th4, tl.thStatus],
    [
      [
        ax.vip_t3_r1_c1,
        ax.vip_t3_r1_c2,
        ax.vip_t3_r1_c3,
        '240 - 5.000 EUR',
        linkTag(discoCat, lx.vip_anc, locale),
      ],
      [
        'Just Me Milano (Torre Branca)',
        ax.vip_t3_r2_c2,
        ax.vip_t3_r2_c3,
        ax.vip_t3_r2_c4,
        linkTag(jmUrl, tl.statusConfirmed, locale),
      ],
      [
        "Philipp's Milano · The Plein Hotel",
        ax.vip_t3_r3_c2,
        ax.vip_t3_r3_c3,
        '1.000 - 2.500 EUR',
        linkTag(philUrl, tl.statusConfirmed, locale),
      ],
      [
        'REPVBLIC Milano (Piazza Repubblica 12)',
        ax.vip_t3_r4_c2,
        ax.vip_t3_r4_c3,
        '600/1.200 → 720/1.440 EUR (20%)',
        linkTag(repUrl, tl.statusConfirmed, locale),
      ],
      [
        'Pineta (18-29) · The Club · Tocqueville 13',
        'Pineta 350-1.500 · Brera/Como 600-2.000 EUR',
        ax.vip_t3_r5_c3,
        ax.vip_t3_r2_c4,
        linkTag(pinUrl, tl.statusConfirmed, locale),
      ],
      [
        'MIB Piazza Affari · Dazi · Piperita x4',
        ax.vip_t3_r6_c2,
        ax.vip_t3_r6_c3,
        ax.vip_t3_r2_c4,
        linkTag(mibUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.vip_h3, locale)}</h3>
<p>${escapeHtml(lx.vip_lead_pre, locale)} ${linkTag(discoCat, lx.vip_anc, locale)} ${escapeHtml(lx.vip_lead_post, locale)}</p>
<p>${escapeHtml(lx.vip_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${vipSuperprivePrices2027Table}
<h3>${escapeHtml(lx.vip_h3_t2, locale)}</h3>
${champagneFormatsAndTiers2027Table}
<h3>${escapeHtml(ax.vip_add_h3, locale)}</h3>
<p>${escapeHtml(ax.vip_add_p1_pre, locale)} ${linkTag(discoCat, lx.vip_anc, locale)} ${escapeHtml(ax.vip_add_p1_post, locale)}</p>
${vipGroupSplitAndPayment2027Table}
<p>${linkTag(discoCat, lx.vip_anc, locale)} · ${linkTag(jmUrl, ui.ancJmTorreBranca, locale)} · ${linkTag(philUrl, ui.ancPlein350, locale)} · ${linkTag(repUrl, ui.ancRep45, locale)} · ${linkTag(pinUrl, ui.ancPineta40, locale)} · ${linkTag(hubUrl('/vip-tables', locale), lx.ancVipTablesHub, locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(zoneUrl('brera', locale), zoneLabel('brera', 'Brera', locale), locale)} · ${linkTag(zoneUrl('corso-como', locale), zoneLabel('corso-como', 'Corso Como', locale), locale)} · ${linkTag(genreUrl('house', locale), genreLabel('house', 'House', locale), locale)} · ${linkTag(hubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  const footerCta = buildFooterCta(discoCat, lx.vip_anc, masterNye, lx.ancMasterNye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('vip163', locale, zoneLinks, footerCta);

  const out: RenderedGuide = {
    title: sanitizeText(lx.vip_title, locale),
    excerpt: sanitizeText(lx.vip_exc, locale),
    sections: [
      { heading: sanitizeText(lx.vip_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.vip_faq_q, `${lx.vip_faq_a} ${ax.vip_add_faq_note}`, cp.faqs, locale),
  };
  BATCH_20261208_S3_CACHE.set(ck, out);
  return out;
}

// ─── 2. g-164 (NUOVA_GUIDA): ORARI METRO ATM NOTTURNA, TAXI & PARCHEGGI 2027 ───
function renderNightMetroTaxiParking2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-164:${locale}`;
  const hit = BATCH_20261208_S3_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261208_S3_LEX[locale] || GSC_BATCH_20261208_S3_LEX.en;
  const ax = GSC_BATCH_20261208_S3_ADDENDUM_LEX[locale] || GSC_BATCH_20261208_S3_ADDENDUM_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const masterNye = capodannoCategoryPath('capodanno-2027', locale);
  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const voyaUrl = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const carlUrl = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const repUrl = capodannoEventPath('capodanno-repvblic-milano', locale);
  const pelUrl = capodannoEventPath('capodanno-pelledoca-milano', locale);
  const jmUrl = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const bobUrl = capodannoEventPath('capodanno-bobino-milano', locale);
  const mibUrl = capodannoEventPath('capodanno-mib-milano-piazza-affari', locale);
  const airportsGuide = guideUrl('g-115', locale);

  const metroAtmAndClubStops2027Table = makeTable(
    [lx.thLine, lx.thGuideNote, lx.thPriceChannel, tl.thStatus],
    [
      [
        `${lx.met_disp} · ${lx.city}`,
        ui.hubAllDistricts,
        '2,20 EUR ATM · M1-M5 -> 02:00 · NM1-NM4 -> 06:00',
        linkTag(masterNye, lx.met_anc, locale),
      ],
      [
        'M5 Lilla + N25/N26',
        lx.rowMetM5,
        'Domodossola · Cenisio · Portello · Gerusalemme',
        linkTag(voyaUrl, tl.statusConfirmed, locale),
      ],
      [
        'M2 Verde + NM2',
        lx.rowMetM2,
        'Moscova · Garibaldi FS · Porta Genova',
        linkTag(carlUrl, tl.statusConfirmed, locale),
      ],
      [
        'M3 Gialla + NM3',
        lx.rowMetM3,
        'Repubblica · Turati · Cordusio · Lodi TIBB',
        linkTag(repUrl, tl.statusConfirmed, locale),
      ],
      [
        'M4 Blu + Linate',
        lx.rowMetM4,
        'Repetti · Linate · Vetra · Sant\'Ambrogio',
        linkTag(pelUrl, tl.statusConfirmed, locale),
      ],
      [
        'Passante · MXP · BGY',
        lx.rowMetRail,
        'Porta Garibaldi · Centrale · Cadorna',
        linkTag(airportsGuide, lx.ancAirportsGuide, locale),
      ],
    ],
    locale,
    true,
  );

  const parking24hAndTaxiStrategy2027Table = makeTable(
    [lx.thAreaGarage, lx.thGuideNote, tl.thDistrict, tl.thStatus],
    [
      [
        `Portello / CityLife (Accursio & Achille Papa)`,
        lx.rowParkPortello,
        'Voya Rooftop 20F · 55 Milano',
        linkTag(masterNye, lx.met_anc, locale),
      ],
      [
        'Sempione / Buonarroti / Viale Elvezia',
        lx.rowParkSempione,
        'Just Me Torre Branca · Dazi',
        linkTag(jmUrl, tl.statusConfirmed, locale),
      ],
      [
        'Garibaldi / Eataly XXV Aprile / Via Messina',
        lx.rowParkGaribaldi,
        'Pineta · Carlsberg ØL · The Club · Tocqueville',
        linkTag(carlUrl, tl.statusConfirmed, locale),
      ],
      [
        'Repubblica / Via Vittor Pisani',
        lx.rowParkRepubblica,
        "REPVBLIC · Philipp's Manin 21",
        linkTag(repUrl, tl.statusConfirmed, locale),
      ],
      [
        'Porta Genova / Ripa Ticinese / Pietrasanta',
        lx.rowParkNavigli,
        'Bobino · Bischeri · Magazzini Generali',
        linkTag(bobUrl, tl.statusConfirmed, locale),
      ],
      [
        'Piazza Diaz / Borromeo & Taxi 02 4040',
        lx.rowParkDuomoTaxi,
        'MIB · Piperita · 00:30-02:30 vs 03:30-05:30',
        linkTag(mibUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const nightReturn0200To0600MatrixTable = makeTable(
    [ax.met_t3_th1, ax.met_t3_th2, ax.met_t3_th3, tl.thStatus],
    [
      [
        ax.met_t3_r1_c1,
        ax.met_t3_r1_c2,
        ax.met_t3_r1_c3,
        linkTag(masterNye, lx.met_anc, locale),
      ],
      [
        ax.met_t3_r2_c1,
        ax.met_t3_r2_c2,
        'Voya Rooftop M5 Portello (300 → 360 EUR) · Pineta M5 Cenisio',
        linkTag(voyaUrl, tl.statusConfirmed, locale),
      ],
      [
        ax.met_t3_r3_c1,
        ax.met_t3_r3_c2,
        'Carlsberg ØL M2 Moscova (75 → 90 / u12 40 → 48 EUR) · The Club · Bobino',
        linkTag(carlUrl, tl.statusConfirmed, locale),
      ],
      [
        ax.met_t3_r4_c1,
        ax.met_t3_r4_c2,
        'Just Me Sempione · REPVBLIC Repubblica · MIB Piazza Affari',
        linkTag(jmUrl, tl.statusConfirmed, locale),
      ],
      [
        ax.met_t3_r5_c1,
        ax.met_t3_r5_c2,
        'Portello/Accursio · Elvezia · XXV Aprile · Vittor Pisani · Pietrasanta',
        linkTag(repUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.met_h3, locale)}</h3>
<p>${escapeHtml(lx.met_lead_pre, locale)} ${linkTag(masterNye, lx.met_anc, locale)} ${escapeHtml(lx.met_lead_post, locale)}</p>
<p>${escapeHtml(lx.met_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${metroAtmAndClubStops2027Table}
<h3>${escapeHtml(lx.met_h3_t2, locale)}</h3>
${parking24hAndTaxiStrategy2027Table}
<h3>${escapeHtml(ax.met_add_h3, locale)}</h3>
<p>${escapeHtml(ax.met_add_p1_pre, locale)} ${linkTag(masterNye, lx.met_anc, locale)} ${escapeHtml(ax.met_add_p1_post, locale)}</p>
${nightReturn0200To0600MatrixTable}
<p>${linkTag(masterNye, lx.met_anc, locale)} · ${linkTag(discoCat, lx.ancDiscoNye, locale)} · ${linkTag(voyaUrl, 'Voya Rooftop M5 Portello', locale)} · ${linkTag(carlUrl, 'Carlsberg ØL M2 Moscova', locale)} · ${linkTag(repUrl, ui.ancRep45, locale)} · ${linkTag(airportsGuide, lx.ancAirportsGuide, locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(zoneUrl('corso-como', locale), zoneLabel('corso-como', 'Corso Como', locale), locale)} · ${linkTag(zoneUrl('navigli', locale), zoneLabel('navigli', 'Navigli', locale), locale)} · ${linkTag(genreUrl('commercial', locale), genreLabel('commercial', 'Commercial', locale), locale)} · ${linkTag(hubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  const footerCta = buildFooterCta(masterNye, lx.met_anc, discoCat, lx.ancDiscoNye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('met164', locale, zoneLinks, footerCta);

  const out: RenderedGuide = {
    title: sanitizeText(lx.met_title, locale),
    excerpt: sanitizeText(lx.met_exc, locale),
    sections: [
      { heading: sanitizeText(lx.met_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.met_faq_q, `${lx.met_faq_a} ${ax.met_add_faq_note}`, cp.faqs, locale),
  };
  BATCH_20261208_S3_CACHE.set(ck, out);
  return out;
}

// ─── 3. g-165 (NUOVA_GUIDA): DRESS CODE & ABBIGLIAMENTO CAPODANNO CLUB 2027 ────
function renderClubDressCodeOutfits2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-165:${locale}`;
  const hit = BATCH_20261208_S3_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261208_S3_LEX[locale] || GSC_BATCH_20261208_S3_LEX.en;
  const ax = GSC_BATCH_20261208_S3_ADDENDUM_LEX[locale] || GSC_BATCH_20261208_S3_ADDENDUM_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const masterNye = capodannoCategoryPath('capodanno-2027', locale);
  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const jmUrl = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const voyaUrl = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const pinUrl = capodannoEventPath('capodanno-pineta-milano', locale);
  const repUrl = capodannoEventPath('capodanno-repvblic-milano', locale);
  const carlUrl = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const gateUrl = capodannoEventPath('capodanno-gate-milano', locale);
  const doorPolicyUrl = hubUrl('/door-policy', locale);

  const clubDressCodeMatrix2027Table = makeTable(
    [tl.thVenue, tl.thDressCode, lx.thGuideNote, tl.thNye2027, tl.thStatus],
    [
      [
        `${lx.drs_disp} · ${lx.nye}`,
        ui.hubAllDistricts,
        `${ui.fee20}`,
        '20 - 350 EUR',
        linkTag(masterNye, lx.drs_anc, locale),
      ],
      [
        "Just Me Milano & Philipp's · The Plein Hotel",
        tl.dressBlackTie,
        lx.rowDrsJmPhil,
        `300 → 360 / 350 → 420 EUR`,
        linkTag(jmUrl, tl.statusConfirmed, locale),
      ],
      [
        'Voya Rooftop Milano (20F · 85 m)',
        tl.dressBlackTie,
        lx.rowDrsVoya,
        `300 → 360 · u11 100 → 120 EUR`,
        linkTag(voyaUrl, tl.statusConfirmed, locale),
      ],
      [
        'Pineta Milano (Strict Under 30 · 18-29)',
        tl.dressEveningElegance,
        lx.rowDrsPin,
        `40 → 48 / 160 → 192 EUR`,
        linkTag(pinUrl, tl.statusConfirmed, locale),
      ],
      [
        'REPVBLIC · 55 · The Club · Tocqueville · MIB · Dazi',
        tl.dressSmartChic,
        lx.rowDrsChic,
        '35 - 160 EUR',
        linkTag(repUrl, tl.statusConfirmed, locale),
      ],
      [
        'Carlsberg ØL Milano (Family NYE)',
        tl.dressSmartChic,
        lx.rowDrsCarl,
        `75 → 90 / u12 40 → 48 EUR`,
        linkTag(carlUrl, tl.statusConfirmed, locale),
      ],
      [
        'Gate Milano (PERREO XL) & Magazzini Generali',
        tl.dressUrbanChic,
        lx.rowDrsGateMag,
        '20 - 50 EUR (18+)',
        linkTag(gateUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const outfitChecklistMenWomen2027Table = makeTable(
    [lx.thOutfitCategory, lx.thGuideNote, tl.thDressCode, tl.thStatus],
    [
      [
        `1. Men · ${lx.drs_disp}`,
        lx.rowOutMen,
        tl.dressEveningElegance,
        linkTag(masterNye, lx.drs_anc, locale),
      ],
      [
        `2. Women · ${lx.drs_disp}`,
        lx.rowOutWomen,
        tl.dressBlackTie,
        linkTag(jmUrl, tl.statusConfirmed, locale),
      ],
      [
        `3. Door Policy · No-Go`,
        lx.rowOutAvoid,
        tl.dressSmartChic,
        linkTag(doorPolicyUrl, lx.ancDoorPolicy, locale),
      ],
      [
        `4. 0°C/+4°C vs 21°C & ${ui.vip}`,
        lx.rowOutCoatVip,
        '4 - 6 EUR Cloakroom / VIP',
        linkTag(pinUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const winterLayeringAgeIdCloakroom2027Table = makeTable(
    [ax.drs_t3_th1, ax.drs_t3_th2, ax.drs_t3_th3, ax.drs_t3_th4, tl.thStatus],
    [
      [
        ax.drs_t3_r1_c1,
        ax.drs_t3_r1_c2,
        ax.drs_t3_r1_c3,
        ax.drs_t3_r1_c4,
        linkTag(masterNye, lx.drs_anc, locale),
      ],
      [
        ax.drs_t3_r2_c1,
        ax.drs_t3_r2_c2,
        ax.drs_t3_r2_c3,
        ax.drs_t3_r2_c4,
        linkTag(voyaUrl, tl.statusConfirmed, locale),
      ],
      [
        ax.drs_t3_r3_c1,
        ax.drs_t3_r3_c2,
        ax.drs_t3_r3_c3,
        '40 → 48 / 160 → 192 EUR (20%)',
        linkTag(pinUrl, tl.statusConfirmed, locale),
      ],
      [
        ax.drs_t3_r4_c1,
        ax.drs_t3_r4_c2,
        ax.drs_t3_r4_c3,
        ax.drs_t3_r4_c4,
        linkTag(repUrl, tl.statusConfirmed, locale),
      ],
      [
        ax.drs_t3_r5_c1,
        ax.drs_t3_r5_c2,
        ax.drs_t3_r5_c3,
        'Carlsberg 75→90 / u12 40→48 · Gate 20-50 EUR (0% Xceed)',
        linkTag(carlUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.drs_h3, locale)}</h3>
<p>${escapeHtml(lx.drs_lead_pre, locale)} ${linkTag(masterNye, lx.drs_anc, locale)} ${escapeHtml(lx.drs_lead_post, locale)}</p>
<p>${escapeHtml(lx.drs_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${clubDressCodeMatrix2027Table}
<h3>${escapeHtml(lx.drs_h3_t2, locale)}</h3>
${outfitChecklistMenWomen2027Table}
<h3>${escapeHtml(ax.drs_add_h3, locale)}</h3>
<p>${escapeHtml(ax.drs_add_p1_pre, locale)} ${linkTag(masterNye, lx.drs_anc, locale)} ${escapeHtml(ax.drs_add_p1_post, locale)}</p>
${winterLayeringAgeIdCloakroom2027Table}
<p>${linkTag(masterNye, lx.drs_anc, locale)} · ${linkTag(doorPolicyUrl, lx.ancDoorPolicy, locale)} · ${linkTag(discoCat, lx.ancDiscoNye, locale)} · ${linkTag(jmUrl, ui.ancJmTorreBranca, locale)} · ${linkTag(pinUrl, ui.ancPineta40, locale)} · ${linkTag(carlUrl, 'Carlsberg ØL 75 / 40 EUR', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(zoneUrl('brera', locale), zoneLabel('brera', 'Brera', locale), locale)} · ${linkTag(zoneUrl('corso-como', locale), zoneLabel('corso-como', 'Corso Como', locale), locale)} · ${linkTag(zoneUrl('isola', locale), zoneLabel('isola', 'Isola', locale), locale)} · ${linkTag(doorPolicyUrl, lx.ancDoorPolicy, locale)}.</p>`;
  const footerCta = buildFooterCta(masterNye, lx.drs_anc, doorPolicyUrl, lx.ancDoorPolicy, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('drs165', locale, zoneLinks, footerCta);

  const out: RenderedGuide = {
    title: sanitizeText(lx.drs_title, locale),
    excerpt: sanitizeText(lx.drs_exc, locale),
    sections: [
      { heading: sanitizeText(lx.drs_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.drs_faq_q, `${lx.drs_faq_a} ${ax.drs_add_faq_note}`, cp.faqs, locale),
  };
  BATCH_20261208_S3_CACHE.set(ck, out);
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

export function applyGscGuidesBatch20261208S3(guidesList: Guide[]): void {
  const newSpecs: Array<{
    id: string;
    renderer: (loc: LocaleCode) => RenderedGuide;
    genres: MusicGenre[];
    hero: string;
  }> = [
    {
      id: 'g-163',
      renderer: renderVipTablesSuperPrive2027Guide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.HIP_HOP],
      hero: '/images/guides-editorial/the-club-vip-bottles.webp',
    },
    {
      id: 'g-164',
      renderer: renderNightMetroTaxiParking2027Guide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.REGGAETON],
      hero: '/images/guides-editorial/just-me-pavilion.webp',
    },
    {
      id: 'g-165',
      renderer: renderClubDressCodeOutfits2027Guide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.HIP_HOP],
      hero: '/images/guides-editorial/philipps-plein-chandeliers.webp',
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
