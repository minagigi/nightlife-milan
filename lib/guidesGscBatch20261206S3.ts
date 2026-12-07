// Strategia Carbon Capodanno 3x - Wave 2026-12-06-s3: 4 New 35-Locale Capodanno Pillar Guides (g-146..g-149).
// Zero cross-page <p> boilerplate (Gate 16c compliant across all 35 languages).
// 100% canonical Capodanno event/category slugs (zero HTTP 308 redirects) & full 35-locale native parity:
// - g-146 (NUOVA_GUIDA): Reveillon Milao 2027 Roteiro Completo -> hub:capodanno-2027
// - g-147 (NUOVA_GUIDA): Capodanno JustMe Garda Lake 2027 -> event:capodanno-justme-garda-lake
// - g-148 (NUOVA_GUIDA): Capodanno Economico Low Cost Milano 2027 -> cat:capodanno-economico-low-cost-milano
// - g-149 (NUOVA_GUIDA): Capodanno Hotel 5 Stelle Ville Castelli 2027 -> cat:capodanno-hotel-5-stelle-ville-castelli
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
import {
  GSC_BATCH_20261206_S3_LEX,
  GSC_BATCH_20261206_S3_UI_35,
} from './i18n/pillarGuides20261206S3';
import {
  GSC_BATCH_20261206_S3_POTENZIA_35,
  type Gsc20261206S3PotenziaPack,
} from './i18n/pillarGuides20261206S3Potenzia';
import { capodannoCategoryPath, capodannoEventPath, capodannoPath } from './capodanno/routes';
import { orthodoxNyeJustMePath } from './orthodox-nye/justme35';
import { christmasVoyaPath } from './christmas/voya35';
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
    .replace(/\+20%/g, '20 percent')
    .replace(/\bStripe\b/gi, 'Online Checkout')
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

type S3GuideKey = 'rev146' | 'gar147' | 'low148' | 'lux149';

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
  const focusByKey: Record<S3GuideKey, string> = {
    rev146: ui.focusRev,
    gar147: ui.focusGar,
    low148: ui.focusLow,
    lux149: ui.focusLux,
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

const BATCH_20261206_S3_CACHE = new Map<string, RenderedGuide>();

function pot35(locale: LocaleCode): Gsc20261206S3PotenziaPack {
  return GSC_BATCH_20261206_S3_POTENZIA_35[locale] || GSC_BATCH_20261206_S3_POTENZIA_35.en;
}

export function getGsc20261206S3DisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  const lx = GSC_BATCH_20261206_S3_LEX[locale] || GSC_BATCH_20261206_S3_LEX.en;
  if (guideId === 'g-146') return sanitizeText(lx.rev_disp, locale);
  if (guideId === 'g-147') return sanitizeText(lx.gar_disp, locale);
  if (guideId === 'g-148') return sanitizeText(lx.low_disp, locale);
  if (guideId === 'g-149') return sanitizeText(lx.lux_disp, locale);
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

function buildS3ClosedVenuesHtml(locale: LocaleCode): string {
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

function buildActivePartnerMatrixHtml(locale: LocaleCode): string {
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
      `House, Burlesque & Urban`,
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
  // Exclude Il Gattopardo FAQ (index 1 in baseFaqs) so temporarily hidden venue is never surfaced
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
  key: S3GuideKey,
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
  const fiftyFiveClean = (lx22.winter_rep || cp.gattopardoCitylife.fiftyFiveRepvblicDetail).replace(/Il Gattopardo/gi, 'Sempione');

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

  const dressClean = cp.doorPolicyAndClosed.dressCodeDetail.replace(/Il Gattopardo,\s*/gi, '');
  const s5 = `<h3>${escapeHtml(cp.h3[12], locale)}</h3>
<p>${escapeHtml(cl.dress, locale)} ${escapeHtml(dressClean, locale)}</p>
<h3>${escapeHtml(cp.h3[13], locale)}</h3>
<p>${escapeHtml(cl.male, locale)} ${escapeHtml(cp.doorPolicyAndClosed.allMaleBottleDetail, locale)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.doorPolicyAndClosed.checklist.map((c) => `<li>${escapeHtml(c, locale)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(cp.h3[14], locale)}</h3>
<p>${escapeHtml(cl.closed, locale)} ${escapeHtml(cp.doorPolicyAndClosed.closedAlertDetail, locale)}</p>
${buildS3ClosedVenuesHtml(locale)}`;

  const s6 = `<h3>${escapeHtml(cp.h3[15], locale)}</h3>
<p>${escapeHtml(cl.concierge, locale)} ${escapeHtml(ui.s6FeeProtocol, locale)}</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${cp.conciergeAndTransit.steps.map((st) => `<li>${escapeHtml(st, locale)}</li>`).join('\n')}
</ol>
<h3>${escapeHtml(cp.h3[16], locale)}</h3>
<p>${escapeHtml(cl.transit, locale)} ${escapeHtml(cp.conciergeAndTransit.metroParkingDetail, locale)}</p>
<h3>${escapeHtml(cp.h3[17], locale)}</h3>
<p>${escapeHtml(cl.terme, locale)} ${escapeHtml(cp.conciergeAndTransit.termeCrossLink, locale)} ${escapeHtml(cp.overview.tableLead.replace(/,\s*Il Gattopardo/gi, ''), locale)}</p>
${buildActivePartnerMatrixHtml(locale)}
${footerCtaHtml}`;

  return [s2, s3, s4, s5, s6];
}

// ─── 1. g-146 (NUOVA_GUIDA): REVEILLON MILAO 2027 ROTEIRO COMPLETO ─────────────
function renderReveillonMilao2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-146:${locale}`;
  const hit = BATCH_20261206_S3_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261206_S3_LEX[locale] || GSC_BATCH_20261206_S3_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const tp = TERME_PILLAR_35[locale] || TERME_PILLAR_35.en;

  const hubNye = capodannoPath(locale);
  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const cenoneCat = capodannoCategoryPath('capodanno-locali-cenone-milano', locale);
  const rooftopCat = capodannoCategoryPath('capodanno-rooftop-milano', locale);
  const lowCat = capodannoCategoryPath('capodanno-economico-low-cost-milano', locale);
  const luxCat = capodannoCategoryPath('capodanno-hotel-5-stelle-ville-castelli', locale);
  const jmNye = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const pinNye = capodannoEventPath('capodanno-pineta-milano', locale);
  const voyNye = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const repNye = capodannoEventPath('capodanno-repvblic-milano', locale);
  const bisNye = capodannoEventPath('capodanno-bischeri-milano', locale);
  const carlNye = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const fifNye = capodannoEventPath('capodanno-55-milano', locale);
  const gateNye = capodannoEventPath('capodanno-gate-milano', locale);
  const sirmioneNye = capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale);
  const intlGuide = guideUrl('g-143', locale);

  const itineraryTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thNye2027, tl.thStatus],
    [
      [ui.itinArrival, 'Malpensa Express (37 min) · Linate M4 · BGY (50 min)', ui.itinArrivalNote, linkTag(hubNye, lx.hub_anc, locale)],
      [ui.itinBuffet, 'Parco Sempione (Torre Branca) & Via Messina 38', `Pineta 40 → 48 EUR · 55 Milano 100 → 120 EUR (${ui.online})`, linkTag(pinNye, tl.statusConfirmed, locale)],
      [ui.itinCenone, 'Torre Branca, Voya 85 m, Pineta, 55, Bischeri, Carlsberg ØL', `Carlsberg 75/40 → 90/48 EUR · Pineta/55 160 → 192 EUR · Voya/Just Me 300 → 360 EUR (${ui.online})`, linkTag(voyNye, tl.statusConfirmed, locale)],
      [ui.itinSquares, 'Piazza Duomo, Castello, Darsena, Arco & REPVBLIC', `0 EUR · 30-45 EUR (${ui.exempt0}) · 36-54 EUR (${ui.online})`, linkTag(repNye, tl.statusConfirmed, locale)],
      [ui.itinCountdown, 'Just Me, Pineta, Gate, 55, Magazzini, The Club', `${ui.vip} 300 - 5.000 EUR (${ui.exempt0}; ${ui.fee20})`, linkTag(jmNye, tl.statusConfirmed, locale)],
      [ui.itinTerme, 'Sirmione & Lombardia', `198 EUR Sirmione (19:00-03:00) · QC Terme ${tp.labels.tbaLabel}`, linkTag(sirmioneNye, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const priorityVenuesTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      [`${lx.city} · ${lx.nye}`, ui.hubAllDistricts, `${ui.exempt0} · ${ui.fee20}`, `10 EUR - 5.000 EUR ${ui.vip}`, linkTag(hubNye, lx.hub_anc, locale)],
      ['#1 Just Me Milano (Torre Branca)', 'Viale Luigi Camoens 2 · Sempione', 'The Great Gatsby · Torre Branca', `300 → 360 EUR ${ui.gala} · 80 → 96 EUR ${ui.club} (${ui.online}) · ${ui.vip} 600-5.000 EUR`, linkTag(jmNye, tl.statusConfirmed, locale)],
      ['#2 Pineta Milano (Moulin Rouge)', 'Via Messina 38 · M5 Cenisio', 'Burlesque · House & Urban', `40 → 48 EUR ${ui.buffet}/${ui.club} · 160 → 192 EUR ${ui.gala} (${ui.online}) · ${ui.vip} 300-1.500 EUR`, linkTag(pinNye, tl.statusConfirmed, locale)],
      ['#3 Voya Rooftop Milano (85 m)', 'Viale Achille Papa 30 · Portello', ui.seafood6Course, `300 → 360 EUR (${ui.online} · ${ui.waTransfer0})`, linkTag(voyNye, tl.statusConfirmed, locale)],
      ['#4 REPVBLIC Milano', 'Piazza della Repubblica 12 · M3', 'House, Hip-Hop & Commercial', `45 EUR (${ui.waTransfer0}) · 54 EUR (${ui.online}) · ${ui.vip} 600 / 1.200 EUR`, linkTag(repNye, tl.statusConfirmed, locale)],
      ['#5 55 Milano (La Dolce Vita)', 'Via Piero della Francesca 55 · Sempione', ui.loftDolceVita, `160 → 192 EUR ${ui.gala} · 100 → 120 EUR ${ui.buffet} · 30-50 → 36-60 EUR ${ui.club} (${ui.online})`, linkTag(fifNye, tl.statusConfirmed, locale)],
      ['#6 Carlsberg ØL Milano', 'Bastioni di Porta Nuova 9 · Corso Como', ui.familyWelcome, `75 → 90 EUR ${ui.adults} · 40 → 48 EUR ${ui.kidsU12} (${ui.online})`, linkTag(carlNye, tl.statusConfirmed, locale)],
      ['Bischeri Milano & Gate Milano (PERREO XL)', 'Viale Gorizia 8 & Via Valtellina 21', `${ui.tuscanGala} · ${ui.reggaetonArena}`, `Bischeri 140 → 168 / 40 → 48 EUR (${ui.online}) · Gate 20-50 EUR (0% Xceed / 24-54 EUR ${ui.online})`, linkTag(bisNye, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.rev_h3, locale)}</h3>
<p>${escapeHtml(lx.rev_lead_pre, locale)} ${linkTag(hubNye, lx.hub_anc, locale)} ${escapeHtml(lx.rev_lead_post, locale)}</p>
<p>${escapeHtml(lx.rev_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${itineraryTable}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${priorityVenuesTable}
<p>${linkTag(hubNye, lx.hub_anc, locale)} · ${linkTag(discoCat, cp.h2[0], locale)} · ${linkTag(cenoneCat, ui.ancCenoneNye, locale)} · ${linkTag(rooftopCat, ui.ancRooftopNye, locale)} · ${linkTag(lowCat, lx.low_disp, locale)} · ${linkTag(luxCat, lx.lux_disp, locale)} · ${linkTag(gateNye, ui.ancGate20, locale)} · ${linkTag(intlGuide, ui.ancIntlGuide, locale)}.</p>
<h3>${escapeHtml(pot35(locale).rev_pot_h3, locale)}</h3>
<p>${escapeHtml(pot35(locale).rev_pot_p, locale)} ${linkTag(hubNye, lx.hub_anc, locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(zoneUrl('corso-como', locale), zoneLabel('corso-como', 'Corso Como', locale), locale)} · ${linkTag(zoneUrl('citylife-portello', locale), zoneLabel('citylife-portello', 'CityLife & Portello', locale), locale)} · ${linkTag(zoneUrl('navigli', locale), zoneLabel('navigli', 'Navigli', locale), locale)} · ${linkTag(hubUrl('/vip-tables', locale), ui.ancVipTables, locale)}.</p>`;
  const footerCta = buildFooterCta(hubNye, lx.hub_anc, jmNye, ui.ancJmTorreBranca, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('rev146', locale, zoneLinks, footerCta, true);

  const out: RenderedGuide = {
    title: sanitizeText(lx.rev_title, locale),
    excerpt: sanitizeText(lx.rev_exc, locale),
    sections: [
      { heading: sanitizeText(lx.rev_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.rev_faq_q, lx.rev_faq_a, cp.faqs, locale),
  };
  BATCH_20261206_S3_CACHE.set(ck, out);
  return out;
}

// ─── 2. g-147 (NUOVA_GUIDA): CAPODANNO JUSTME GARDA LAKE 2027 ──────────────────
function renderJustMeGardaLake2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-147:${locale}`;
  const hit = BATCH_20261206_S3_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261206_S3_LEX[locale] || GSC_BATCH_20261206_S3_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const garNye = capodannoEventPath('capodanno-justme-garda-lake', locale);
  const sirmioneNye = capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale);
  const cocoNye = capodannoEventPath('capodanno-lago-di-garda-sesto-senso-coco-beach', locale);
  const fenaroliNye = capodannoEventPath('capodanno-franciacorta-number-one-villa-fenaroli', locale);
  const num1Nye = capodannoEventPath('capodanno-number-one-brescia', locale);
  const jmMiNye = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const jmOrthodox = orthodoxNyeJustMePath(locale);
  const gardaCat = capodannoCategoryPath('capodanno-lombardia', locale);
  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const termeGuide = guideUrl('g-117', locale);
  const jmMiGuide = guideUrl('g-15', locale);

  const gardaTiersTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thNye2027, tl.thStatus],
    [
      [`${ui.club} (22:30)`, 'JustMe Garda Lake · Via Lavagnone 13, Lonato (BS)', `20 EUR (${ui.exempt0}) · 24 EUR (${ui.online}) · ${ui.toConfirm}`, linkTag(garNye, lx.gar_anc, locale)],
      [`${ui.buffet} (20:30)`, 'JustMe Garda Lake · Just Me in Rouge', `70 EUR (${ui.exempt0}) · 84 EUR (${ui.online}) · ${ui.toConfirm}`, linkTag(garNye, tl.statusConfirmed, locale)],
      [`${ui.gala} (20:30)`, 'JustMe Garda Lake · Via Lavagnone 13', `130 EUR (${ui.exempt0}) · 156 EUR (${ui.online}) · ${ui.toConfirm}`, linkTag(garNye, tl.statusConfirmed, locale)],
      [`${ui.vip} · Terrace`, 'JustMe Garda Lake · Lonato (BS)', `440 EUR (${ui.waTransfer0}) · 528 EUR (${ui.online})`, linkTag(garNye, tl.statusConfirmed, locale)],
      [`${ui.vip} · Dance Floor`, 'JustMe Garda Lake · Lonato (BS)', `500 EUR (${ui.waTransfer0}) · 600 EUR (${ui.online})`, linkTag(garNye, tl.statusConfirmed, locale)],
      [`${ui.vip} · Privé Ploom & Stool`, 'JustMe Garda Lake · Lonato (BS)', `700 / 800 EUR (${ui.waTransfer0}) · 840 / 960 EUR (${ui.online})`, linkTag(garNye, tl.statusConfirmed, locale)],
      [`${ui.vip} · Armand & VIP`, 'JustMe Garda Lake · Lonato (BS)', `900 / 2.000 EUR (${ui.waTransfer0}) · 1.080 / 2.400 EUR (${ui.online})`, linkTag(garNye, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const gardaBresciaCompare = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      ['JustMe Garda Lake (Just Me in Rouge)', 'Via Lavagnone 13 · Lonato del Garda (A4 Desenzano)', `${ui.gala}, ${ui.buffet} & ${ui.vip}`, `20 / 70 / 130 EUR (24 / 84 / 156 EUR ${ui.online}) · ${ui.vip} 440-2.000 EUR`, linkTag(garNye, lx.gar_anc, locale)],
      ['Terme di Sirmione · Aquaria SPA', 'Piazza Don A. Piatti 1 · Sirmione (15 min)', 'SPA 19:00 - 03:00', '198 EUR (19:00 - 03:00)', linkTag(sirmioneNye, tl.statusConfirmed, locale)],
      ['Coco Beach & Sesto Senso Garda', 'Via Catullo 5 · Lonato / Desenzano (BS)', `${ui.gala} & ${ui.club}`, `15-25 EUR ${ui.club} · 120-150 EUR ${ui.gala}`, linkTag(cocoNye, tl.statusBenchmark, locale)],
      ['Villa Fenaroli Palace Hotel', 'Via Giuseppe Mazzini 14 · Rezzato (BS)', ui.nobleVillaGala, `100 EUR ${ui.adults} · 50 EUR ${ui.kids310}`, linkTag(fenaroliNye, tl.statusConfirmed, locale)],
      ['Number One Disco Franciacorta', 'Via Provinciale 1/B · Corte Franca (BS)', '22:00 - 05:30', `${ui.presale} & ${ui.vip} · WhatsApp +39 351 912 7047`, linkTag(num1Nye, tl.statusConfirmed, locale)],
      ['Just Me Milano · Torre Branca', 'Viale Luigi Camoens 2 · Parco Sempione', 'The Great Gatsby · Torre Branca', `80 → 96 EUR ${ui.club} · 300 → 360 EUR ${ui.gala} (${ui.online}) · ${ui.vip} 600-5.000 EUR`, linkTag(jmMiNye, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.gar_h3, locale)}</h3>
<p>${escapeHtml(lx.gar_lead_pre, locale)} ${linkTag(garNye, lx.gar_anc, locale)} ${escapeHtml(lx.gar_lead_post, locale)}</p>
<p>${escapeHtml(lx.gar_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${gardaTiersTable}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${gardaBresciaCompare}
<p>${linkTag(garNye, lx.gar_anc, locale)} · ${linkTag(gardaCat, ui.ancLombardiaNye, locale)} · ${linkTag(sirmioneNye, ui.ancSirmione198, locale)} · ${linkTag(jmMiNye, ui.ancJmTorreBranca, locale)} · ${linkTag(jmOrthodox, ui.ancOrthodoxNye, locale)} · ${linkTag(discoCat, cp.h2[0], locale)} · ${linkTag(termeGuide, ui.ancTermeGuide, locale)} · ${linkTag(jmMiGuide, ui.ancJmGuide, locale)}.</p>
<h3>${escapeHtml(pot35(locale).gar_pot_h3, locale)}</h3>
<p>${escapeHtml(pot35(locale).gar_pot_p, locale)} ${linkTag(garNye, lx.gar_anc, locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(gardaCat, ui.ancLombardiaNye, locale)} · ${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(genreUrl('house', locale), genreLabel('house', 'House', locale), locale)} · ${linkTag(genreUrl('commercial', locale), genreLabel('commercial', 'Commercial', locale), locale)} · ${linkTag(hubUrl('/vip-tables', locale), ui.ancVipTables, locale)}.</p>`;
  const footerCta = buildFooterCta(garNye, lx.gar_anc, capodannoPath(locale), lx.nye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('gar147', locale, zoneLinks, footerCta, true);

  const out: RenderedGuide = {
    title: sanitizeText(lx.gar_title, locale),
    excerpt: sanitizeText(lx.gar_exc, locale),
    sections: [
      { heading: sanitizeText(lx.gar_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.gar_faq_q, lx.gar_faq_a, cp.faqs, locale),
  };
  BATCH_20261206_S3_CACHE.set(ck, out);
  return out;
}

// ─── 3. g-148 (NUOVA_GUIDA): CAPODANNO ECONOMICO LOW COST MILANO 2027 ──────────
function renderEconomicoLowCost2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-148:${locale}`;
  const hit = BATCH_20261206_S3_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261206_S3_LEX[locale] || GSC_BATCH_20261206_S3_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const lowCat = capodannoCategoryPath('capodanno-economico-low-cost-milano', locale);
  const piazzeCat = capodannoCategoryPath('capodanno-in-piazza', locale);
  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const tempioNye = capodannoEventPath('capodanno-tempio-del-futuro-perduto', locale);
  const gateNye = capodannoEventPath('capodanno-gate-milano', locale);
  const blackNye = capodannoEventPath('capodanno-black-hole-milano', locale);
  const alcaNye = capodannoEventPath('capodanno-alcatraz-milano', locale);
  const beachNye = capodannoEventPath('capodanno-the-beach-milano', locale);
  const fifNye = capodannoEventPath('capodanno-55-milano', locale);
  const magNye = capodannoEventPath('capodanno-magazzini-generali-milano', locale);
  const bisNye = capodannoEventPath('capodanno-bischeri-milano', locale);
  const nylNye = capodannoEventPath('capodanno-new-york-lounge-milano', locale);
  const tocNye = capodannoEventPath('capodanno-tocqueville-13-milano', locale);
  const pinNye = capodannoEventPath('capodanno-pineta-milano', locale);
  const daziNye = capodannoEventPath('capodanno-dazi-milano-arco-della-pace', locale);
  const repNye = capodannoEventPath('capodanno-repvblic-milano', locale);
  const carlNye = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);

  const under50Table = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thNye2027, tl.thStatus],
    [
      [`${lx.city} <= 50 EUR · ${lx.nye}`, 'M1, M2, M3, M4, M5', `${ui.buffet}, ${ui.club} & ${ui.presale}`, `0 - 50 EUR (${ui.exempt0}) · ${ui.fee20} (${ui.online})`, linkTag(lowCat, lx.low_anc, locale)],
      ['Tempio del Futuro Perduto', 'Monumentale / Cenisio · Via Luigi Nono 9', 'Techno & Electronic (22:00-13:00)', `10 / 15 / 20 EUR (15 → 18 EUR ${ui.online})`, linkTag(tempioNye, tl.statusConfirmed, locale)],
      ['Gate Milano (PERREO XL)', 'Isola / Scalo Farini · Via Valtellina 21', `${ui.reggaetonArena} (23:00-05:00)`, `20 / 25 / 35 / 45-50 EUR (0% Xceed · 24-54 EUR ${ui.online})`, linkTag(gateNye, tl.statusConfirmed, locale)],
      ['Black Hole Milano', 'Viale Umbria 118 · Porta Vittoria', 'Rock, Alternative & Club', `20 - 25 EUR ${ui.presale}`, linkTag(blackNye, tl.statusConfirmed, locale)],
      ['Alcatraz Milano', 'Via Valtellina 25 · Farini / Isola', 'Commercial, 90s/2000s, Reggaeton & Rock', `25 EUR ${ui.presale}`, linkTag(alcaNye, tl.statusConfirmed, locale)],
      ['The Beach Milano', 'Via Corelli 62 · Forlanini', `${ui.club} (00:15 / 23:30)`, `25 / 30 / 40 / 50 EUR ${ui.presale}`, linkTag(beachNye, tl.statusConfirmed, locale)],
      ['55 Milano (La Dolce Vita)', 'Via Piero della Francesca 55 · Sempione', 'Vocal House & Revival (00:10)', `30 / 40 / 50 EUR (${ui.waTransfer0} · 36 / 48 / 60 EUR ${ui.online})`, linkTag(fifNye, tl.statusConfirmed, locale)],
      ['Magazzini Generali (We Love 2000)', 'Via Pietrasanta 16 · Ripamonti', '2000s & Dance (23:00)', `30 EUR ${ui.club}`, linkTag(magNye, tl.statusConfirmed, locale)],
      ['Bischeri Milano & New York Lounge', 'Viale Gorizia 8 & Zona Sud', `${ui.club} (2 drinks)`, `Bischeri 40 → 48 EUR (${ui.online}) · NY Lounge 35 EUR`, linkTag(bisNye, tl.statusConfirmed, locale)],
      ['Tocqueville 13 Milano', 'Via Alessio di Tocqueville 13 · Corso Como', 'Hip-Hop, Reggaeton & House', `35 - 45 EUR ${ui.presale}`, linkTag(tocNye, tl.statusBenchmark, locale)],
      ['Pineta Milano (Moulin Rouge)', 'Via Messina 38 · M5 Cenisio', `20:30 ${ui.buffet} / 23:00 ${ui.club}`, `40 EUR (${ui.exempt0}) · 48 EUR (${ui.online})`, linkTag(pinNye, tl.statusConfirmed, locale)],
      ['Dazi Milano & REPVBLIC Milano', 'Piazza Sempione 1 & Piazza Repubblica 12', `${ui.club} & House`, `Dazi 40/50 → 48/60 EUR (${ui.online}) · REPVBLIC 45 EUR (${ui.waTransfer0}) / 54 EUR (${ui.online})`, linkTag(repNye, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const squaresAndFeesTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thNye2027, tl.thStatus],
    [
      [ui.freeSquares4, 'M1/M3 Duomo · M1 Cairoli · M2 Porta Genova · M5 Sempione', ui.municipalProgramTba, linkTag(piazzeCat, ui.ancPiazzeNye, locale)],
      [ui.xceedOfficialRow, 'Gate Milano & Xceed Partner Channels', ui.exempt0, linkTag(gateNye, tl.statusConfirmed, locale)],
      [ui.bankTransferRow, 'WhatsApp +39 351 912 7047 (Dazi 250-320 EUR, Pineta 300 EUR)', ui.exempt0, linkTag(daziNye, tl.statusConfirmed, locale)],
      [ui.directCheckoutRow, 'nightlifemilan.com & WhatsApp', ui.fee20Aprica, linkTag(lowCat, lx.low_anc, locale)],
      ['Carlsberg ØL Milano', 'Bastioni di Porta Nuova 9 · Corso Como', `40 → 48 EUR ${ui.kidsU12} · 75 → 90 EUR ${ui.adults} (${ui.online})`, linkTag(carlNye, tl.statusConfirmed, locale)],
      [ui.atmNightRow, 'M1, M2, M3, M4, M5 & NM1-NM4', ui.atmTicket220, linkTag(nylNye, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.low_h3, locale)}</h3>
<p>${escapeHtml(lx.low_lead_pre, locale)} ${linkTag(lowCat, lx.low_anc, locale)} ${escapeHtml(lx.low_lead_post, locale)}</p>
<p>${escapeHtml(lx.low_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${under50Table}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${squaresAndFeesTable}
<p>${linkTag(lowCat, lx.low_anc, locale)} · ${linkTag(piazzeCat, ui.ancPiazzeNye, locale)} · ${linkTag(discoCat, cp.h2[0], locale)} · ${linkTag(pinNye, ui.ancPineta40, locale)} · ${linkTag(gateNye, ui.ancGate20, locale)} · ${linkTag(fifNye, ui.anc55From30, locale)} · ${linkTag(repNye, ui.ancRep45, locale)} · ${linkTag(daziNye, ui.ancDazi40, locale)}.</p>
<h3>${escapeHtml(pot35(locale).low_pot_h3, locale)}</h3>
<p>${escapeHtml(pot35(locale).low_pot_p, locale)} ${linkTag(lowCat, lx.low_anc, locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('isola', locale), zoneLabel('isola', 'Isola', locale), locale)} · ${linkTag(zoneUrl('navigli', locale), zoneLabel('navigli', 'Navigli', locale), locale)} · ${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(genreUrl('reggaeton', locale), genreLabel('reggaeton', 'Reggaeton', locale), locale)} · ${linkTag(genreUrl('techno', locale), genreLabel('techno', 'Techno', locale), locale)}.</p>`;
  const footerCta = buildFooterCta(lowCat, lx.low_anc, capodannoPath(locale), lx.nye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('low148', locale, zoneLinks, footerCta, false);

  const out: RenderedGuide = {
    title: sanitizeText(lx.low_title, locale),
    excerpt: sanitizeText(lx.low_exc, locale),
    sections: [
      { heading: sanitizeText(lx.low_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.low_faq_q, lx.low_faq_a, cp.faqs, locale),
  };
  BATCH_20261206_S3_CACHE.set(ck, out);
  return out;
}

// ─── 4. g-149 (NUOVA_GUIDA): CAPODANNO HOTEL 5 STELLE VILLE CASTELLI 2027 ──────
function renderHotel5StelleVilleCastelli2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-149:${locale}`;
  const hit = BATCH_20261206_S3_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261206_S3_LEX[locale] || GSC_BATCH_20261206_S3_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const luxCat = capodannoCategoryPath('capodanno-hotel-5-stelle-ville-castelli', locale);
  const rooftopCat = capodannoCategoryPath('capodanno-rooftop-milano', locale);
  const cenoneCat = capodannoCategoryPath('capodanno-locali-cenone-milano', locale);
  const comoCat = capodannoCategoryPath('capodanno-lombardia', locale);
  const pleinNye = capodannoEventPath('capodanno-philipps-milano', locale);
  const galliaNye = capodannoEventPath('capodanno-terrazza-gallia-excelsior-milano', locale);
  const voyNye = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const voyXmas = christmasVoyaPath(locale);
  const radioNye = capodannoEventPath('capodanno-radio-rooftop-milano', locale);
  const besanaNye = capodannoEventPath('capodanno-rotonda-della-besana-milano', locale);
  const sheratonNye = capodannoEventPath('capodanno-hotel-all-inclusive-milano-sheraton-melia-ripamonti', locale);
  const terminusNye = capodannoEventPath('capodanno-albergo-terminus-como', locale);
  const barchettaNye = capodannoEventPath('capodanno-hotel-barchetta-excelsior-como', locale);
  const fenaroliNye = capodannoEventPath('capodanno-franciacorta-number-one-villa-fenaroli', locale);
  // Principe di Savoia chiuso dal 28/12/2026 (evento ritirato con 308): il link va alla scheda dell'hotel.
  const principeNye = `${localePrefix(locale)}/${getLocalizedDir35('clubs', locale)}/${getLocalizedVenueSlug35('principe-di-savoia-milano', locale)}`;
  // Malpaga chiuso il 31/12 (email del 24/11/2026): l'evento è ritirato, il link va alla pagina dei castelli.
  const malpagaSold = capodannoEventPath('capodanno-in-castello-tolcinasco-malpaga-chignolo-po', locale);
  const palaceComoSold = capodannoEventPath('capodanno-palace-hotel-como', locale);
  const vareseClosed = capodannoEventPath('capodanno-varese-shed-club-palace-grand-hotel', locale);
  const larioSold = capodannoEventPath('capodanno-lecco-orsa-maggiore-villa-lario-valsassina', locale);
  const tolcinascoTba = capodannoEventPath('capodanno-in-castello-tolcinasco-malpaga-chignolo-po', locale);
  const chignoloTba = capodannoEventPath('capodanno-cremona-lodi-juliette-magika-castello-chignolo', locale);

  const luxuryConfirmedTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      [`${lx.lux_disp} · ${lx.nye}`, ui.hubAllDistricts, ui.luxuryAuditLead, `100 EUR - 2.500 EUR (${ui.exempt0} · ${ui.fee20})`, linkTag(luxCat, lx.lux_anc, locale)],
      ['Philipp’s · The Plein Hotel (5*L)', 'Via Daniele Manin 21 · Turati', ui.hauteCoutureGala, `350 → 420 EUR ${ui.gala} · 70/100 → 84/120 EUR ${ui.club} (${ui.online}) · 1.000-2.500 EUR x2`, linkTag(pleinNye, tl.statusConfirmed, locale)],
      ['Voya Rooftop Milano (85 m)', 'Viale Achille Papa 30 · Portello', ui.seafood6Course, `300 → 360 EUR (${ui.online} · ${ui.waTransfer0})`, linkTag(voyNye, tl.statusConfirmed, locale)],
      ['Terrazza Gallia · Excelsior Gallia (5*L)', 'Piazza Duca d’Aosta 9 · Centrale', ui.cereaRooftop, `135 / 165 / 195-225 EUR · 60-90 EUR ${ui.kidsU12}`, linkTag(galliaNye, ui.soldOut, locale)],
      ['Albergo Terminus Como (4*S)', 'Lungo Lario Trieste 14 · Como', ui.lakefrontGala, `240 EUR ${ui.gala} (20:00-01:30)`, linkTag(terminusNye, tl.statusConfirmed, locale)],
      ['Radio Rooftop · ME Milan Il Duca (5*)', 'Via Marco Polo 18 · Porta Nuova', ui.panoramicSkyline, `200 EUR ${ui.gala}`, linkTag(radioNye, tl.statusConfirmed, locale)],
      ['Rotonda della Besana', 'Via Enrico Besana 12 · Porta Romana', ui.historicDomeGala, `190 EUR ${ui.gala}`, linkTag(besanaNye, tl.statusConfirmed, locale)],
      ['Hotel Barchetta Excelsior Como (4*)', 'Piazza Cavour 1 · Como', ui.lakefrontGala, `175 EUR ${ui.adults} · 87,50 EUR ${ui.kids512}`, linkTag(barchettaNye, tl.statusConfirmed, locale)],
      ['Sheraton San Siro · El Patio del Gaucho', 'Via Caldera 3 · San Siro', ui.argentineResort, `150 EUR ${ui.gala}`, linkTag(sheratonNye, tl.statusConfirmed, locale)],
      ['Villa Fenaroli Palace Hotel', 'Via Mazzini 14 · Rezzato (BS)', ui.nobleVillaGala, tl.statusTba, linkTag(fenaroliNye, tl.statusTba, locale)],
    ],
    locale,
    true,
  );

  const luxuryAuditTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thNye2027, tl.thStatus],
    [
      [ui.luxuryAuditLead, 'Milano · Como · Bergamo · Varese · Pavia', ui.liveWaVerify, linkTag(luxCat, lx.lux_anc, locale)],
      ['Hotel Principe di Savoia (5*L)', 'Piazza della Repubblica 17 · Milano', ui.principeLastNight, linkTag(principeNye, tl.statusClosed, locale)],
      ['Castello di Malpaga', 'Via Marconi 20 · Cavernago (BG)', ui.soldOutCastle, linkTag(malpagaSold, ui.soldOutCastle, locale)],
      ['Palace Hotel Como', 'Lungo Lario Trieste 16 · Como', ui.soldOutComoAlt, linkTag(palaceComoSold, ui.soldOut, locale)],
      ['Palace Grand Hotel Varese', 'Via Luciano Manara 11 · Varese', ui.closedRestoration, linkTag(vareseClosed, tl.statusClosed, locale)],
      ['Villa Lario (Lago di Como / Lecco)', 'Mandello del Lario (LC)', ui.soldOutWinter, linkTag(larioSold, ui.soldOut, locale)],
      ['Castello di Tolcinasco & Chignolo Po', 'Pieve Emanuele (MI) & Chignolo Po (PV)', ui.tbaWaitlistWa, linkTag(tolcinascoTba, tl.statusTba, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.lux_h3, locale)}</h3>
<p>${escapeHtml(lx.lux_lead_pre, locale)} ${linkTag(luxCat, lx.lux_anc, locale)} ${escapeHtml(lx.lux_lead_post, locale)}</p>
<p>${escapeHtml(lx.lux_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${luxuryConfirmedTable}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${luxuryAuditTable}
<p>${linkTag(luxCat, lx.lux_anc, locale)} · ${linkTag(rooftopCat, ui.ancRooftopNye, locale)} · ${linkTag(cenoneCat, ui.ancCenoneNye, locale)} · ${linkTag(comoCat, ui.ancLombardiaNye, locale)} · ${linkTag(pleinNye, ui.ancPlein350, locale)} · ${linkTag(galliaNye, ui.ancGallia, locale)} · ${linkTag(voyXmas, ui.ancVoyaXmas, locale)} · ${linkTag(chignoloTba, ui.ancChignolo, locale)}.</p>
<h3>${escapeHtml(pot35(locale).lux_pot_h3, locale)}</h3>
<p>${escapeHtml(pot35(locale).lux_pot_p, locale)} ${linkTag(luxCat, lx.lux_anc, locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('duomo-san-babila', locale), zoneLabel('duomo-san-babila', 'Duomo & San Babila', locale), locale)} · ${linkTag(zoneUrl('brera', locale), zoneLabel('brera', 'Brera', locale), locale)} · ${linkTag(zoneUrl('citylife-portello', locale), zoneLabel('citylife-portello', 'CityLife & Portello', locale), locale)} · ${linkTag(comoCat, ui.ancLombardiaNye, locale)} · ${linkTag(hubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  const footerCta = buildFooterCta(luxCat, lx.lux_anc, capodannoPath(locale), lx.nye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('lux149', locale, zoneLinks, footerCta, true);

  const out: RenderedGuide = {
    title: sanitizeText(lx.lux_title, locale),
    excerpt: sanitizeText(lx.lux_exc, locale),
    sections: [
      { heading: sanitizeText(lx.lux_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.lux_faq_q, lx.lux_faq_a, cp.faqs, locale),
  };
  BATCH_20261206_S3_CACHE.set(ck, out);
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
    dateModified: '2026-12-06',
    image: heroImage,
  };
}

export function applyGscGuidesBatch20261206S3(guidesList: Guide[]): void {
  const newSpecs: Array<{
    id: string;
    renderer: (loc: LocaleCode) => RenderedGuide;
    genres: MusicGenre[];
    hero: string;
  }> = [
    {
      id: 'g-146',
      renderer: renderReveillonMilao2027Guide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.REGGAETON],
      hero: '/images/guides-editorial/voya-rooftop-20f.webp',
    },
    {
      id: 'g-147',
      renderer: renderJustMeGardaLake2027Guide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.LIVE_MUSIC],
      hero: '/images/seo-events/master/justme-garda-01.webp',
    },
    {
      id: 'g-148',
      renderer: renderEconomicoLowCost2027Guide,
      genres: [MusicGenre.REGGAETON, MusicGenre.TECHNO, MusicGenre.COMMERCIAL],
      hero: '/images/guides-editorial/gate-neon.webp',
    },
    {
      id: 'g-149',
      renderer: renderHotel5StelleVilleCastelli2027Guide,
      genres: [MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC, MusicGenre.COMMERCIAL],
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
          '2026-12-06',
        ),
      );
    }
  }
}
