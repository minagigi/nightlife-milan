// Strategia Carbon Capodanno 3x - Wave 2026-12-07-s1: 3 New 35-Locale Capodanno Pillar Guides (g-150..g-152).
// Zero cross-page <p> boilerplate (Gate 16c compliant across all 35 languages).
// 100% canonical Capodanno event/category slugs (zero HTTP 308 redirects) & full 35-locale native parity:
// - g-150 (NUOVA_GUIDA): Capodanno Baita, Motoslitta & Terme Montagna Lombardia 2027 -> cat:capodanno-terme-spa-baita-montagna
// - g-151 (NUOVA_GUIDA): Capodanno Piazza Duomo Concerti & Club Milano 2027 -> cat:capodanno-in-piazza
// - g-152 (NUOVA_GUIDA): Capodanno Particolare, Insolito & Speciale Milano 2027 -> cat:capodanno-speciale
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
import { GSC_BATCH_20261207_S1_LEX } from './i18n/pillarGuides20261207S1';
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
  let base = (raw || '')
    .replace(/\u2014/g, '-')
    .replace(/\u2013/g, '-')
    .replace(/\u2605/g, '*')
    .replace(/[!\u00a1\uff01]/g, '.')
    .replace(/\bStripe\b/gi, 'Checkout')
    .replace(/Roberto Cavalli/gi, 'Just Cavalli')
    .replace(/Priv[eé] Cavalli/gi, 'VIP Lounge')
    .replace(/diritti di prenotazione/gi, 'Servizio di Conciergerie & Transaction Fees')
    .replace(/diritti d['’]agenzia/gi, 'commissioni');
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

type S1GuideKey = 'bai150' | 'duo151' | 'spe152';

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
  const lx = GSC_BATCH_20261207_S1_LEX[locale] || GSC_BATCH_20261207_S1_LEX.en;
  const focusByKey: Record<S1GuideKey, string> = {
    bai150: lx.focusBai,
    duo151: lx.focusDuo,
    spe152: lx.focusSpe,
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

const BATCH_20261207_S1_CACHE = new Map<string, RenderedGuide>();

export function getGsc20261207S1DisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  const lx = GSC_BATCH_20261207_S1_LEX[locale] || GSC_BATCH_20261207_S1_LEX.en;
  if (guideId === 'g-150') return sanitizeText(lx.bai_disp, locale);
  if (guideId === 'g-151') return sanitizeText(lx.duo_disp, locale);
  if (guideId === 'g-152') return sanitizeText(lx.spe_disp, locale);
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

export function buildS1ClosedVenuesHtml(locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const rows: Array<[string, string, string, string]> = [
    [
      'Fabrique Milano · Via Fantoli 9',
      `${localePrefix(locale)}/${getLocalizedDir35('clubs', locale)}/${getLocalizedVenueSlug35('fabrique-milano', locale)}`,
      tl.statusClosed,
      `Gate Milano PERREO XL (20-50 EUR · 24-60 EUR ${ui.online}), Magazzini Generali (30 EUR), REPVBLIC (45 EUR ${ui.waTransfer0} · 54 EUR ${ui.online})`,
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

export function buildS1ActivePartnerMatrixHtml(locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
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
      `40 → 48 EUR ${ui.buffet}/${ui.club} · 160 → 192 EUR ${ui.gala} (${ui.online}) · ${ui.vip} 300-1.500 EUR`,
      linkTag(capodannoEventPath('capodanno-pineta-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Voya Rooftop Milano (85 m)',
      'Portello / CityLife · Viale Achille Papa 30',
      ui.seafood6Course,
      `300 → 360 EUR (${ui.online})`,
      linkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'REPVBLIC Milano',
      'Repubblica · Piazza della Repubblica 12',
      'House, Hip-Hop & Commercial',
      `45 EUR (${ui.waTransfer0}) · 54 EUR (${ui.online}) · ${ui.vip} 600 / 1.200 EUR`,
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
      'Bischeri Milano',
      'Navigli / Darsena · Viale Gorizia 8',
      ui.tuscanGala,
      `140 → 168 EUR ${ui.gala} · 40 → 48 EUR ${ui.club} (${ui.online})`,
      linkTag(capodannoEventPath('capodanno-bischeri-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Gate Milano (PERREO XL)',
      'Isola / Scalo Farini · Via Valtellina 21',
      ui.reggaetonArena,
      `20-50 EUR (0% Xceed) · 24-54 EUR (${ui.online}) · ${ui.vip} 500-600 EUR`,
      linkTag(capodannoEventPath('capodanno-gate-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Magazzini Generali Milano',
      'Ripamonti / Bocconi · Via Pietrasanta 16',
      'We Love 2000 & Electronic',
      `30 EUR ${ui.club} · 80 EUR ${ui.buffet} · ${ui.vip} 300-900 EUR`,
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
      `50-70 EUR ${ui.club} · 90 EUR ${ui.buffet} · 150 EUR Privé · ${ui.vip} 900-2.000 EUR`,
      linkTag(capodannoEventPath('capodanno-the-club-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Tocqueville 13 Milano',
      'Corso Como · Via Alessio di Tocqueville 13',
      'House, Hip-Hop & Reggaeton',
      `35-45 EUR ${ui.club} · 60 EUR ${ui.buffet} · 110-120 EUR ${ui.gala} · ${ui.vip} 600-2.000 EUR`,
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
      linkTag(capodannoEventPath('capodanno-dazi-milano-arco-della-pace', locale), tl.statusConfirmed, locale),
    ],
    [
      'Pelledoca Milano',
      'Forlanini / Linate · Viale Enrico Forlanini 121',
      `${ui.gala} & ${ui.club}`,
      `120 EUR ${ui.gala} · 00:30 ${ui.club}`,
      linkTag(capodannoEventPath('capodanno-pelledoca-milano', locale), tl.statusConfirmed, locale),
    ],
    [
      'Aria Club Milano (San Siro)',
      'San Siro · Piazzale dello Sport 14',
      'Commercial, Reggaeton & Hip-Hop',
      tl.ariaRates,
      linkTag(capodannoEventPath('capodanno-aria-club-milano', locale), tl.statusBenchmark, locale),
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
    .filter(([q, a]) => !/gattopardo/i.test(`${q} ${a}`))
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
  includeTermeSection3 = false,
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

  const s3ThirdBlock = includeTermeSection3
    ? `<h3>${escapeHtml(tp.h3[1], locale)}</h3>
<p>${escapeHtml(cl.terme, locale)} ${escapeHtml(tp.sirmione.overview, locale)} ${escapeHtml(tp.qcTerme.waitlistPolicy, locale)}</p>`
    : `<h3>${escapeHtml(cp.h3[8], locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.overview.highlights.map((h) => `<li>${escapeHtml(h, locale)}</li>`).join('\n')}
</ul>`;

  const voyaExpanded = clarifyVoya300(cp.gattopardoCitylife.voyaDetail, ui.online);
  const fiftyFiveClean = (lx22.winter_rep || cp.gattopardoCitylife.fiftyFiveRepvblicDetail).replace(/(?:Il\s+)?Gattopardo/gi, 'Sempione');

  const s3 = `<h3>${escapeHtml(ui.s3VoyaH3, locale)}</h3>
<p>${escapeHtml(cl.citylife, locale)} ${escapeHtml(voyaExpanded, locale)} ${escapeHtml(ui.voyaS3Note, locale)} ${escapeHtml(tp.como.overview, locale)}</p>
<h3>${escapeHtml(cp.h3[7], locale)}</h3>
<p>${escapeHtml(cl.fiftyfive, locale)} ${escapeHtml(fiftyFiveClean, locale)}</p>
${s3ThirdBlock}`;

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
${buildS1ClosedVenuesHtml(locale)}`;

  const s6 = `<h3>${escapeHtml(cp.h3[15], locale)}</h3>
<p>${escapeHtml(cl.concierge, locale)} ${escapeHtml(ui.s6FeeProtocol, locale)}</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${cp.conciergeAndTransit.steps.map((st) => `<li>${escapeHtml(st, locale)}</li>`).join('\n')}
</ol>
<h3>${escapeHtml(cp.h3[16], locale)}</h3>
<p>${escapeHtml(cl.transit, locale)} ${escapeHtml(cp.conciergeAndTransit.metroParkingDetail, locale)}</p>
<h3>${escapeHtml(cp.h3[17], locale)}</h3>
<p>${escapeHtml(cl.terme, locale)} ${escapeHtml(tp.logistics.transitComoValtellina, locale)} ${escapeHtml(cp.conciergeAndTransit.termeCrossLink, locale)} ${escapeHtml(cp.overview.tableLead.replace(/,\s*Il Gattopardo/gi, ''), locale)}</p>
${buildS1ActivePartnerMatrixHtml(locale)}
${footerCtaHtml}`;

  return [s2, s3, s4, s5, s6];
}

// ─── 1. g-150 (NUOVA_GUIDA): CAPODANNO BAITA, MOTOSLITTA & TERME MONTAGNA 2027 ──
function renderBaitaMotoslittaTermeMontagna2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-150:${locale}`;
  const hit = BATCH_20261207_S1_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261207_S1_LEX[locale] || GSC_BATCH_20261207_S1_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const tp = TERME_PILLAR_35[locale] || TERME_PILLAR_35.en;

  const mountCat = capodannoCategoryPath('capodanno-terme-spa-baita-montagna', locale);
  const lombCat = capodannoCategoryPath('capodanno-lombardia', locale);
  const specCat = capodannoCategoryPath('capodanno-speciale', locale);
  const baitaSnowUrl = capodannoEventPath('capodanno-in-baita-motoslitta-livigno-bormio-madesimo-tonale', locale);
  const campanacciUrl = capodannoEventPath('capodanno-chiesa-valmalenco-baita-campanacci', locale);
  const apricaUrl = capodannoEventPath('capodanno-world-winter-week-aprica', locale);
  const bormioOrchUrl = capodannoEventPath('capodanno-bormio-residence-le-orchidee', locale);
  const livignoUrl = capodannoEventPath('capodanno-livigno-valtellina-stalet-kosmo-mottolino', locale);
  const cerviniaUrl = capodannoEventPath('capodanno-super-g-cervinia', locale);
  const torchUrl = capodannoEventPath('capodanno-fiaccolata-maestri-di-sci-livigno-bormio-ponte-di-legno', locale);
  const sirmioneUrl = capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale);
  const qcBormioUrl = capodannoEventPath('capodanno-qc-terme-bormio-bagni-nuovi-vecchi', locale);
  const qcSpUrl = capodannoEventPath('capodanno-qc-terme-san-pellegrino', locale);
  const qcMiUrl = capodannoEventPath('capodanno-qc-terme-milano-porta-romana', locale);
  const gardaUrl = capodannoEventPath('capodanno-justme-garda-lake', locale);
  const termeGuide = guideUrl('g-117', locale);
  const baitaGuide = guideUrl('g-128', locale);

  const alpineChaletMatrix = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      [`${lx.bai_disp} · ${lx.nye}`, 'Valtellina · Livigno · Bormio · Aprica · Sirmione', `${ui.exempt0} · ${ui.fee20Aprica}`, '0 EUR - 450 EUR', linkTag(mountCat, lx.bai_anc, locale)],
      ['Baita Campanacci 2000m (OneShot)', 'Alpe Palù · Chiesa in Valmalenco (SO)', lx.rowCampanacci, `149 EUR (${ui.waTransfer0}) · 179 EUR (${ui.online})`, linkTag(campanacciUrl, tl.statusConfirmed, locale)],
      ['World Winter Week Aprica', 'Corso Roma · Aprica (SO · Valtellina)', lx.rowAprica5d, '399 EUR Gold / 459 EUR Platinum (15%)', linkTag(apricaUrl, tl.statusConfirmed, locale)],
      ['Residence Le Orchidee Bormio', 'Via Funivia · Bormio (SO)', lx.rowBormioOrch, `450 EUR (${ui.waTransfer0}) · 540 EUR (${ui.online})`, linkTag(bormioOrchUrl, tl.statusConfirmed, locale)],
      ['Kosmo Mottolino & Stalet Carosello 3000', 'Via Bondi 473 / Via Saroch · Livigno (SO)', lx.rowLivigno3k, '230 / 280 / 350 EUR (0 EUR 22:30)', linkTag(livignoUrl, tl.statusConfirmed, locale)],
      ['Baita Alta Quota 2000m', 'Livigno · Bormio · Madesimo · Tonale', lx.rowBaitaOnReq, tp.labels.tbaLabel, linkTag(baitaSnowUrl, tp.labels.waitlistAction, locale)],
      ['Super G Cervinia, Campiglio & Cortina', 'Cervinia (AO) · Campiglio (TN) · Cortina (BL)', lx.rowSnowcatDolomiti, '100 - 300 EUR', linkTag(cerviniaUrl, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const thermalAndTorchTable = makeTable(
    [tp.labels.thSpa, tp.labels.thProvince, tp.labels.thOfficialRate, tl.thStatus],
    [
      [lx.bai_disp, 'Valtellina · Bergamo · Garda · Milano', ui.fee20Aprica, linkTag(mountCat, lx.bai_anc, locale)],
      ['Terme di Sirmione · Aquaria SPA', 'Piazza Don A. Piatti 1 · Sirmione (BS)', '198 EUR (19:00 - 03:00)', linkTag(sirmioneUrl, tl.statusConfirmed, locale)],
      ['QC Terme Bagni Nuovi & Vecchi Bormio', 'Valdidentro / Bormio (SO)', ui.tbaWaitlistWa, linkTag(qcBormioUrl, tp.labels.waitlistAction, locale)],
      ['QC Terme San Pellegrino & Milano', 'San Pellegrino (BG) & Porta Romana (MI)', ui.tbaWaitlistWa, linkTag(qcSpUrl, tp.labels.waitlistAction, locale)],
      ['Fiaccolata Maestri di Sci', 'Livigno · Bormio · Ponte di Legno', lx.rowTorchFree, linkTag(torchUrl, tl.statusConfirmed, locale)],
      ['JustMe Garda Lake (Just Me in Rouge)', 'Via Lavagnone 13 · Lonato del Garda (BS)', `20 / 70 / 130 EUR (24 / 84 / 156 EUR ${ui.online})`, linkTag(gardaUrl, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.bai_h3, locale)}</h3>
<p>${escapeHtml(lx.bai_lead_pre, locale)} ${linkTag(mountCat, lx.bai_anc, locale)} ${escapeHtml(lx.bai_lead_post, locale)}</p>
<p>${escapeHtml(lx.bai_deep, locale)}</p>
<h3>${escapeHtml(tp.h3[0], locale)}</h3>
${alpineChaletMatrix}
<h3>${escapeHtml(tp.h3[3], locale)}</h3>
${thermalAndTorchTable}
<p>${linkTag(mountCat, lx.bai_anc, locale)} · ${linkTag(lombCat, ui.ancLombardiaNye, locale)} · ${linkTag(specCat, lx.spe_disp, locale)} · ${linkTag(sirmioneUrl, ui.ancSirmione198, locale)} · ${linkTag(qcMiUrl, tp.qcTerme.milanoCta, locale)} · ${linkTag(termeGuide, ui.ancTermeGuide, locale)} · ${linkTag(baitaGuide, tp.logistics.categoryCta, locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(lombCat, ui.ancLombardiaNye, locale)} · ${linkTag(zoneUrl('porta-romana', locale), zoneLabel('porta-romana', 'Porta Romana', locale), locale)} · ${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(zoneUrl('citylife-portello', locale), zoneLabel('citylife-portello', 'CityLife & Portello', locale), locale)} · ${linkTag(hubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  const footerCta = buildFooterCta(mountCat, lx.bai_anc, capodannoPath(locale), lx.nye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('bai150', locale, zoneLinks, footerCta, true);

  const out: RenderedGuide = {
    title: sanitizeText(lx.bai_title, locale),
    excerpt: sanitizeText(lx.bai_exc, locale),
    sections: [
      { heading: sanitizeText(lx.bai_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.bai_faq_q, lx.bai_faq_a, tp.faqs, locale),
  };
  BATCH_20261207_S1_CACHE.set(ck, out);
  return out;
}

// ─── 2. g-151 (NUOVA_GUIDA): CAPODANNO PIAZZA DUOMO CONCERTI & CLUB 2027 ────────
function renderPiazzaDuomoConcertiClub2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-151:${locale}`;
  const hit = BATCH_20261207_S1_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261207_S1_LEX[locale] || GSC_BATCH_20261207_S1_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const piazzaCat = capodannoCategoryPath('capodanno-in-piazza', locale);
  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const lowCat = capodannoCategoryPath('capodanno-economico-low-cost-milano', locale);
  const rooftopCat = capodannoCategoryPath('capodanno-rooftop-milano', locale);
  const duomoSqUrl = capodannoEventPath('capodanno-piazza-duomo-milano', locale);
  const castelloSqUrl = capodannoEventPath('capodanno-castello-sforzesco-parco-sempione-milano', locale);
  const darsenaSqUrl = capodannoEventPath('capodanno-darsena-navigli-milano', locale);
  const arcoSqUrl = capodannoEventPath('capodanno-arco-della-pace-piazza-gae-aulenti-milano', locale);
  const mibUrl = capodannoEventPath('capodanno-mib-milano-piazza-affari', locale);
  const nepenthaUrl = capodannoEventPath('capodanno-nepentha-milano-duomo', locale);
  const domeUrl = capodannoEventPath('capodanno-the-dome-milano', locale);
  const marcheseUrl = capodannoEventPath('capodanno-il-marchese-milano', locale);
  const repUrl = capodannoEventPath('capodanno-repvblic-milano', locale);
  const jmUrl = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const pinUrl = capodannoEventPath('capodanno-pineta-milano', locale);
  const voyaUrl = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const carlUrl = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const voyaGuide = guideUrl('g-32', locale);

  const duomoSquaresTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thNye2027, tl.thStatus],
    [
      [`${lx.duo_disp} · ${lx.nye}`, 'Piazza del Duomo · Cordusio · Scala · Missori', lx.rowDuomoFree, linkTag(piazzaCat, lx.duo_anc, locale)],
      ['Piazza del Duomo Milano', 'Piazza del Duomo · M1/M3 (Cordusio / Missori)', ui.municipalProgramTba, linkTag(duomoSqUrl, tl.statusConfirmed, locale)],
      ['Castello Sforzesco & Parco Sempione', 'Piazza Castello · M1 Cairoli / Cadorna', lx.rowSquares3Free, linkTag(castelloSqUrl, tl.statusConfirmed, locale)],
      ['Darsena & Navigli Milano', 'Piazza XXIV Maggio · M2 Porta Genova', ui.municipalProgramTba, linkTag(darsenaSqUrl, tl.statusConfirmed, locale)],
      ['Arco della Pace & Piazza Gae Aulenti', 'Piazza Sempione (M5) & Porta Nuova (M2/M5)', ui.municipalProgramTba, linkTag(arcoSqUrl, tl.statusConfirmed, locale)],
      [ui.atmNightRow, 'M1, M2, M3, M4, M5 & NM1-NM4', ui.atmTicket220, linkTag(piazzaCat, ui.ancPiazzeNye, locale)],
    ],
    locale,
    true,
  );

  const duomoWalkableClubsTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      [`${lx.city} · ${lx.duo_disp}`, 'Duomo, Affari, Scala, Repubblica & Sempione', `${ui.exempt0} · ${ui.fee20}`, `40 EUR - 5.000 EUR ${ui.vip}`, linkTag(piazzaCat, lx.duo_anc, locale)],
      ['MIB Milano (Piazza Affari)', 'Via Gaetano Negri 10 · Cordusio / Duomo', lx.rowMibWalk, `40-50 → 48-60 EUR ${ui.club} · 160 → 192 EUR ${ui.gala} (${ui.online}) · ${ui.vip} 250-1.200 EUR`, linkTag(mibUrl, tl.statusConfirmed, locale)],
      ['Nepentha Club & The Dome (7F)', 'Piazza Diaz 1 & Via Mazzini 2 · Duomo', lx.rowNepenthaDome, `Nepentha 90 → 108 EUR (${ui.online}) · The Dome 300 EUR`, linkTag(nepenthaUrl, tl.statusConfirmed, locale)],
      ['Il Marchese Milano (La Scala)', 'Via dei Bossi 3 · Scala / Cordusio', lx.rowMarcheseScala, `150 → 180 EUR ${ui.gala} · 60 → 72 EUR 00:30 (${ui.online})`, linkTag(marcheseUrl, tl.statusConfirmed, locale)],
      ['REPVBLIC Milano (M3 Repubblica)', 'Piazza della Repubblica 12 · M3 Repubblica', 'House, Hip-Hop & Commercial', `45 EUR (${ui.waTransfer0}) · 54 EUR (${ui.online}) · ${ui.vip} 600 / 1.200 EUR`, linkTag(repUrl, tl.statusConfirmed, locale)],
      ['Just Me Milano & Pineta Milano', 'Torre Branca (Sempione) & Via Messina 38', 'The Great Gatsby & Moulin Rouge', `Just Me 80/300 → 96/360 EUR · Pineta 40/160 → 48/192 EUR (${ui.online})`, linkTag(jmUrl, tl.statusConfirmed, locale)],
      ['Voya Rooftop (85 m) & Carlsberg ØL', 'CityLife (M5 Portello) & Porta Nuova (M2)', `${ui.seafood6Course} · ${ui.familyWelcome}`, `Voya 300 → 360 EUR · Carlsberg 75/40 → 90/48 EUR (${ui.online})`, linkTag(voyaUrl, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.duo_h3, locale)}</h3>
<p>${escapeHtml(lx.duo_lead_pre, locale)} ${linkTag(piazzaCat, lx.duo_anc, locale)} ${escapeHtml(lx.duo_lead_post, locale)}</p>
<p>${escapeHtml(lx.duo_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${duomoSquaresTable}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${duomoWalkableClubsTable}
<p>${linkTag(piazzaCat, lx.duo_anc, locale)} · ${linkTag(discoCat, lx.ancDiscoNye, locale)} · ${linkTag(lowCat, ui.ancPiazzeNye, locale)} · ${linkTag(rooftopCat, ui.ancRooftopNye, locale)} · ${linkTag(domeUrl, 'The Dome Via Mazzini 2', locale)} · ${linkTag(pinUrl, ui.ancPineta40, locale)} · ${linkTag(carlUrl, 'Carlsberg ØL 75 / 40 EUR', locale)} · ${linkTag(voyaGuide, 'Voya Rooftop 85 m', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('duomo-san-babila', locale), zoneLabel('duomo-san-babila', 'Duomo & San Babila', locale), locale)} · ${linkTag(zoneUrl('brera', locale), zoneLabel('brera', 'Brera', locale), locale)} · ${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(genreUrl('house', locale), genreLabel('house', 'House', locale), locale)} · ${linkTag(hubUrl('/vip-tables', locale), ui.ancVipTables, locale)}.</p>`;
  const footerCta = buildFooterCta(piazzaCat, lx.duo_anc, capodannoPath(locale), lx.nye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('duo151', locale, zoneLinks, footerCta, false);

  const out: RenderedGuide = {
    title: sanitizeText(lx.duo_title, locale),
    excerpt: sanitizeText(lx.duo_exc, locale),
    sections: [
      { heading: sanitizeText(lx.duo_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.duo_faq_q, lx.duo_faq_a, cp.faqs, locale),
  };
  BATCH_20261207_S1_CACHE.set(ck, out);
  return out;
}

// ─── 3. g-152 (NUOVA_GUIDA): CAPODANNO SPECIALE, PARTICOLARE & INSOLITO 2027 ────
function renderSpecialeInsolitoMilano2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-152:${locale}`;
  const hit = BATCH_20261207_S1_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261207_S1_LEX[locale] || GSC_BATCH_20261207_S1_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const specCat = capodannoCategoryPath('capodanno-speciale', locale);
  const couplesCat = capodannoCategoryPath('capodanno-coppie-romantico-milano', locale);
  const familyCat = capodannoCategoryPath('capodanno-famiglie-bambini-milano', locale);
  const mountCat = capodannoCategoryPath('capodanno-terme-spa-baita-montagna', locale);
  const besanaUrl = capodannoEventPath('capodanno-rotonda-della-besana-milano', locale);
  const jazzUrl = capodannoEventPath('capodanno-jazz-cafe-milano', locale);
  const blueNoteUrl = capodannoEventPath('capodanno-blue-note-milano-concerto-gospel-jazz', locale);
  const zeligUrl = capodannoEventPath('capodanno-zelig-cabaret-milano', locale);
  const manzoniUrl = capodannoEventPath('capodanno-teatro-manzoni-milano', locale);
  const caciaraUrl = capodannoEventPath('capodanno-caciara-milano', locale);
  const carlsbergUrl = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const voyaUrl = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const sirmioneUrl = capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale);
  const campanacciUrl = capodannoEventPath('capodanno-chiesa-valmalenco-baita-campanacci', locale);
  const atmosferaUrl = capodannoEventPath('capodanno-tram-storico-milano-atmosfera', locale);
  const galliaUrl = capodannoEventPath('capodanno-terrazza-gallia-excelsior-milano', locale);
  const palaceComoUrl = capodannoEventPath('capodanno-palace-hotel-como', locale);
  const ciqUrl = capodannoEventPath('capodanno-ciq-milano-corvetto', locale);
  const vaporeUrl = capodannoEventPath('capodanno-fabbrica-del-vapore-milano', locale);
  const qcMiUrl = capodannoEventPath('capodanno-qc-terme-milano-porta-romana', locale);
  const orthodoxUrl = orthodoxNyeJustMePath(locale);

  const specialConfirmedTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      [`${lx.spe_disp} · ${lx.nye}`, ui.hubAllDistricts, `${ui.exempt0} · ${ui.fee20Aprica}`, '40 EUR - 350 EUR', linkTag(specCat, lx.spe_anc, locale)],
      ['Rotonda della Besana · Besana Bistrot', 'Via Enrico Besana 12 · Porta Romana', lx.rowBesanaDome, `190 → 228 EUR (${ui.online})`, linkTag(besanaUrl, tl.statusConfirmed, locale)],
      ['Terrazza Gallia · Excelsior Gallia (5*L)', 'Piazza Duca d’Aosta 9 · Centrale', ui.cereaRooftop, `135 / 165 / 195-225 EUR · 60-90 EUR ${ui.kidsU12} (162-270 EUR ${ui.online})`, linkTag(galliaUrl, tl.statusConfirmed, locale)],
      ['Jazz Cafe Milano (Orient Express)', 'Corso Sempione 8 · Arco della Pace', lx.rowJazzOrient, `170 → 204 EUR ${ui.gala} · 40 → 48 EUR 00:00 (${ui.online})`, linkTag(jazzUrl, tl.statusConfirmed, locale)],
      ['Blue Note Milano (Harlem Gospel Choir)', 'Via Pietro Borsieri 37 · Isola', lx.rowBlueNoteGospel, `115 → 138 EUR (${ui.online})`, linkTag(blueNoteUrl, tl.statusConfirmed, locale)],
      ['Area Zelig & Teatro Manzoni', 'Viale Monza 140 & Via Manzoni 42', lx.rowZeligManzoni, 'Zelig 107/135 EUR · Manzoni 40-130 EUR', linkTag(manzoniUrl, tl.statusConfirmed, locale)],
      ['Caciara Milano (La Dolce Vita)', 'Via Alessandro Tadino 5 · Porta Venezia', lx.rowCaciara7Course, `140 → 168 EUR ${ui.gala} · 40 → 48 EUR ${ui.club} (${ui.online})`, linkTag(caciaraUrl, tl.statusConfirmed, locale)],
      ['Carlsberg ØL Milano', 'Bastioni di Porta Nuova 9 · M2 Moscova', ui.familyWelcome, `75 → 90 EUR ${ui.adults} · 40 → 48 EUR ${ui.kidsU12} (${ui.online})`, linkTag(carlsbergUrl, tl.statusConfirmed, locale)],
      ['Voya Rooftop (85 m) & Terme di Sirmione', 'CityLife (MI) & Sirmione (BS · Garda)', ui.seafood6Course, `Voya 300 → 360 EUR (${ui.online}) · Sirmione 198 EUR`, linkTag(voyaUrl, tl.statusConfirmed, locale)],
      ['Baita Campanacci 2000m (Valmalenco)', 'Alpe Palù · Chiesa in Valmalenco (SO)', lx.rowCampanacci, `149 EUR (${ui.waTransfer0}) · 179 EUR (${ui.online})`, linkTag(campanacciUrl, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const specialAuditTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thNye2027, tl.thStatus],
    [
      [lx.spe_disp, 'Milano · Como · Garda · Valtellina', ui.liveWaVerify, linkTag(specCat, lx.spe_anc, locale)],
      ['ATMosfera Tram Ristorante (ATM)', 'Piazza Castello 2 · Milano', lx.rowAtmosferaSold, linkTag(atmosferaUrl, ui.soldOut, locale)],
      ['Palace Hotel Como', 'Lungo Lario Trieste 16 · Como', ui.soldOutComoAlt, linkTag(palaceComoUrl, ui.soldOut, locale)],
      ['QC Terme Milano, S. Pellegrino & Bormio', 'Porta Romana (MI) · BG · SO', ui.tbaWaitlistWa, linkTag(qcMiUrl, tl.statusTba, locale)],
      ['C.I.Q. Corvetto & Fabbrica del Vapore', 'Via Fabio Massimo 19 & Via Procaccini 4', ui.tbaWaitlistWa, linkTag(ciqUrl, tl.statusTba, locale)],
      ['Just Me Milano · 13/01/2027', 'Viale Luigi Camoens 2 · Torre Branca', ui.ancOrthodoxNye, linkTag(orthodoxUrl, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.spe_h3, locale)}</h3>
<p>${escapeHtml(lx.spe_lead_pre, locale)} ${linkTag(specCat, lx.spe_anc, locale)} ${escapeHtml(lx.spe_lead_post, locale)}</p>
<p>${escapeHtml(lx.spe_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${specialConfirmedTable}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${specialAuditTable}
<p>${linkTag(specCat, lx.spe_anc, locale)} · ${linkTag(couplesCat, lx.ancCouplesNye, locale)} · ${linkTag(familyCat, ui.familyWelcome, locale)} · ${linkTag(mountCat, lx.bai_disp, locale)} · ${linkTag(galliaUrl, ui.ancGallia, locale)} · ${linkTag(zeligUrl, 'Area Zelig 107/135 EUR', locale)} · ${linkTag(sirmioneUrl, ui.ancSirmione198, locale)} · ${linkTag(vaporeUrl, 'Fabbrica del Vapore', locale)} · ${linkTag(orthodoxUrl, ui.ancOrthodoxNye, locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('porta-romana', locale), zoneLabel('porta-romana', 'Porta Romana', locale), locale)} · ${linkTag(zoneUrl('isola', locale), zoneLabel('isola', 'Isola', locale), locale)} · ${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(genreUrl('live-music', locale), genreLabel('live-music', 'Live Music', locale), locale)} · ${linkTag(hubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  const footerCta = buildFooterCta(specCat, lx.spe_anc, capodannoPath(locale), lx.nye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('spe152', locale, zoneLinks, footerCta, true);

  const out: RenderedGuide = {
    title: sanitizeText(lx.spe_title, locale),
    excerpt: sanitizeText(lx.spe_exc, locale),
    sections: [
      { heading: sanitizeText(lx.spe_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.spe_faq_q, lx.spe_faq_a, cp.faqs, locale),
  };
  BATCH_20261207_S1_CACHE.set(ck, out);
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
    dateModified: '2026-12-07',
    image: heroImage,
  };
}

export function applyGscGuidesBatch20261207S1(guidesList: Guide[]): void {
  const newSpecs: Array<{
    id: string;
    renderer: (loc: LocaleCode) => RenderedGuide;
    genres: MusicGenre[];
    hero: string;
  }> = [
    {
      id: 'g-150',
      renderer: renderBaitaMotoslittaTermeMontagna2027Guide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC],
      hero: '/images/guides-editorial/terme-villa-gala.webp',
    },
    {
      id: 'g-151',
      renderer: renderPiazzaDuomoConcertiClub2027Guide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.REGGAETON],
      hero: '/images/venues/mib-milano/mib-milano-interior-05.webp',
    },
    {
      id: 'g-152',
      renderer: renderSpecialeInsolitoMilano2027Guide,
      genres: [MusicGenre.LIVE_MUSIC, MusicGenre.COMMERCIAL, MusicGenre.HOUSE],
      hero: '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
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
          '2026-12-07',
        ),
      );
    }
  }
}
