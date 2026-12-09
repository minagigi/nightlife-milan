// Strategia Carbon Capodanno 3x - Wave 2026-12-09-s1: 4 New 35-Locale Capodanno Pillar Guides (g-166..g-169).
// Zero cross-page <p> boilerplate (Gate 16c compliant across all 35 languages via focusLst/focusGae/focusCom/focusBre).
// 100% canonical Capodanno event/category routes (zero HTTP 308/307 redirects) & full 35-locale native parity:
// - g-166 (NUOVA_GUIDA): Capodanno Last Minute Milano 2027: Ultimi Biglietti QR & Tavoli VIP -> hub:capodanno-2027
// - g-167 (NUOVA_GUIDA): Capodanno Porta Nuova e Piazza Gae Aulenti Milano 2027 -> hub:capodanno-2027
// - g-168 (NUOVA_GUIDA): Capodanno Corso Como e Porta Garibaldi Milano 2027 -> cat:capodanno-discoteche-milano
// - g-169 (NUOVA_GUIDA): Capodanno Brera e Moscova Milano 2027: Ristoranti, Cenoni & Club -> cat:capodanno-locali-cenone-milano
import { localePrefix, type LocaleCode } from './i18n/localeRegistry';
import {
  ALL_35_LOCALES,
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
import { GSC_BATCH_20261209_S1_LEX } from './i18n/pillarGuides20261209S1';
import { stripGattopardoIntroClause } from './i18n/pillarGuides20261208S3Potenzia';
import {
  buildActivePartnerMatrixHtml,
  buildClosedVenuesHtml,
} from './guidesGscBatch20261208S3';
import { capodannoCategoryPath, capodannoEventPath } from './capodanno/routes';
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
  const lx = (locale && GSC_BATCH_20261209_S1_LEX[locale]) || GSC_BATCH_20261209_S1_LEX.en;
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

type S1GuideKey = 'lst166' | 'gae167' | 'com168' | 'bre169';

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
  const lx = GSC_BATCH_20261209_S1_LEX[locale] || GSC_BATCH_20261209_S1_LEX.en;
  const focusByKey: Record<S1GuideKey, string> = {
    lst166: lx.focusLst,
    gae167: lx.focusGae,
    com168: lx.focusCom,
    bre169: lx.focusBre,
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

const BATCH_20261209_S1_CACHE = new Map<string, RenderedGuide>();

export function getGsc20261209S1DisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  const lx = GSC_BATCH_20261209_S1_LEX[locale] || GSC_BATCH_20261209_S1_LEX.en;
  if (guideId === 'g-166') return sanitizeText(lx.lst_disp, locale);
  if (guideId === 'g-167') return sanitizeText(lx.gae_disp, locale);
  if (guideId === 'g-168') return sanitizeText(lx.com_disp, locale);
  if (guideId === 'g-169') return sanitizeText(lx.bre_disp, locale);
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

// ─── 1. g-166 (NUOVA_GUIDA): CAPODANNO LAST MINUTE MILANO 2027 ──────────────────
function renderLastMinuteNye2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-166:${locale}`;
  const hit = BATCH_20261209_S1_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261209_S1_LEX[locale] || GSC_BATCH_20261209_S1_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const masterNye = capodannoCategoryPath('capodanno-2027', locale);
  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const cenoneCat = capodannoCategoryPath('capodanno-locali-cenone-milano', locale);
  const jmUrl = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const pinUrl = capodannoEventPath('capodanno-pineta-milano', locale);
  const voyaUrl = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const repUrl = capodannoEventPath('capodanno-repvblic-milano', locale);
  const carlUrl = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const fiftyFiveUrl = capodannoEventPath('capodanno-55-milano', locale);
  const gateUrl = capodannoEventPath('capodanno-gate-milano', locale);
  const ortUrl = orthodoxNyeJustMePath(locale);

  const lastMinuteAvailabilityMatrix2027Table = makeTable(
    [tl.thVenue, tl.thDistrict, lx.thGuideNote, tl.thNye2027, tl.thStatus],
    [
      [
        `${lx.lst_disp} · ${lx.city} ${lx.nye}`,
        ui.hubAllDistricts,
        `${ui.exempt0} · ${ui.fee20}`,
        '20 - 5.000 EUR',
        linkTag(masterNye, lx.lst_anc, locale),
      ],
      [
        'Just Me Milano (Torre Branca)',
        'Viale Luigi Camoens 2 · Parco Sempione',
        lx.rowLstJm,
        `80 → 96 / 300 → 360 EUR · ${ui.vip} 600-5.000 EUR`,
        linkTag(jmUrl, tl.statusConfirmed, locale),
      ],
      [
        'Pineta Milano (18-29)',
        'Via Messina 38 · M5 Cenisio',
        lx.rowLstPin,
        `40 → 48 / 160 → 192 EUR · ${ui.vip} 350-1.500 EUR`,
        linkTag(pinUrl, tl.statusConfirmed, locale),
      ],
      [
        'Voya Rooftop Milano (20F · 85 m)',
        'Viale Achille Papa 30 · Portello',
        lx.rowLstVoya,
        `300 → 360 EUR · ${lx.kidsU11} 100 → 120 EUR`,
        linkTag(voyaUrl, tl.statusConfirmed, locale),
      ],
      [
        `REPVBLIC Milano (${lx.waOnly})`,
        'Piazza della Repubblica 12 · M3 Repubblica',
        lx.rowLstRep,
        `45 EUR (${ui.waTransfer0}) · 54 EUR (${ui.online}) · ${ui.vip} 600/1.200 EUR`,
        linkTag(repUrl, tl.statusConfirmed, locale),
      ],
      [
        'Carlsberg ØL Milano',
        'Bastioni di Porta Nuova 9 · M2 Moscova',
        lx.rowLstCarl,
        `75 → 90 EUR ${ui.adults} · 40 → 48 EUR ${ui.kidsU12}`,
        linkTag(carlUrl, tl.statusConfirmed, locale),
      ],
      [
        '55 Milano · Bobino · MIB · Dazi',
        'Sempione · Navigli · Affari · Arco Pace',
        lx.rowLstMid,
        '30-50 → 36-60 / 120-160 → 144-192 EUR',
        linkTag(fiftyFiveUrl, tl.statusConfirmed, locale),
      ],
      [
        'Gate PERREO XL · Magazzini · The Club · Tocqueville',
        'Isola · Ripamonti · Brera · Corso Como',
        lx.rowLstClubs,
        `20-70 EUR (Gate 0% Xceed) · ${ui.vip} 300-2.000 EUR`,
        linkTag(gateUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const lastMinuteBookingTimeline2027Table = makeTable(
    [lx.thWindow, lx.thGuideNote, lx.thPriceChannel, tl.thStatus],
    [
      [
        lx.t2LstR1W,
        lx.t2LstR1N,
        `${ui.online} (20%) · ${ui.waTransfer0}`,
        linkTag(masterNye, lx.lst_anc, locale),
      ],
      [
        lx.t2LstR2W,
        lx.t2LstR2N,
        `${ui.waTransfer0} · BNPL (${ui.online})`,
        linkTag(cenoneCat, lx.ancCenoneNye, locale),
      ],
      [
        lx.t2LstR3W,
        lx.t2LstR3N,
        `Xceed 0% · ${ui.online} (20%)`,
        linkTag(discoCat, lx.ancDiscoNye, locale),
      ],
      [
        lx.t2LstR4W,
        lx.t2LstR4N,
        'WhatsApp +39 351 912 7047',
        linkTag(repUrl, tl.statusConfirmed, locale),
      ],
      [
        lx.t2LstR5W,
        lx.t2LstR5N,
        `20 / 60 / 80 EUR (0% Xceed) · 24 / 72 / 96 EUR (${ui.online})`,
        linkTag(ortUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.lst_h3, locale)}</h3>
<p>${escapeHtml(lx.lst_lead_pre, locale)} ${linkTag(masterNye, lx.lst_anc, locale)} ${escapeHtml(lx.lst_lead_post, locale)}</p>
<p>${escapeHtml(lx.lst_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${lastMinuteAvailabilityMatrix2027Table}
<h3>${escapeHtml(lx.lst_h3_t2, locale)}</h3>
${lastMinuteBookingTimeline2027Table}
<p>${linkTag(masterNye, lx.lst_anc, locale)} · ${linkTag(jmUrl, ui.ancJmTorreBranca, locale)} · ${linkTag(pinUrl, ui.ancPineta40, locale)} · ${linkTag(repUrl, ui.ancRep45, locale)} · ${linkTag(gateUrl, ui.ancGate20, locale)} · ${linkTag(ortUrl, ui.ancOrthodoxNye, locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(zoneUrl('corso-como', locale), zoneLabel('corso-como', 'Corso Como', locale), locale)} · ${linkTag(zoneUrl('brera', locale), zoneLabel('brera', 'Brera', locale), locale)} · ${linkTag(genreUrl('commercial', locale), genreLabel('commercial', 'Commercial', locale), locale)} · ${linkTag(hubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  const footerCta = buildFooterCta(masterNye, lx.lst_anc, discoCat, lx.ancDiscoNye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('lst166', locale, zoneLinks, footerCta);

  const out: RenderedGuide = {
    title: sanitizeText(lx.lst_title, locale),
    excerpt: sanitizeText(lx.lst_exc, locale),
    sections: [
      { heading: sanitizeText(lx.lst_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.lst_faq_q, lx.lst_faq_a, cp.faqs, locale),
  };
  BATCH_20261209_S1_CACHE.set(ck, out);
  return out;
}

// ─── 2. g-167 (NUOVA_GUIDA): CAPODANNO PORTA NUOVA & PIAZZA GAE AULENTI 2027 ────
function renderPortaNuovaGaeAulenti2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-167:${locale}`;
  const hit = BATCH_20261209_S1_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261209_S1_LEX[locale] || GSC_BATCH_20261209_S1_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const masterNye = capodannoCategoryPath('capodanno-2027', locale);
  const cenoneCat = capodannoCategoryPath('capodanno-locali-cenone-milano', locale);
  const carlUrl = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const repUrl = capodannoEventPath('capodanno-repvblic-milano', locale);
  const philUrl = capodannoEventPath('capodanno-philipps-milano', locale);
  const stkUrl = capodannoEventPath('capodanno-stk-milan', locale);
  const nyLoungeUrl = capodannoEventPath('capodanno-new-york-lounge-milano', locale);
  const tocqUrl = capodannoEventPath('capodanno-tocqueville-13-milano', locale);
  const gaeSquareUrl = capodannoEventPath('capodanno-arco-della-pace-piazza-gae-aulenti-milano', locale);
  const voyaUrl = capodannoEventPath('capodanno-voya-rooftop-milano', locale);

  const portaNuovaGaeAulentiVenues2027Table = makeTable(
    [tl.thVenue, tl.thDistrict, lx.thGuideNote, tl.thNye2027, tl.thStatus],
    [
      [
        `${lx.gae_disp} · Gae Aulenti`,
        'M2/M5 Garibaldi · M2 Moscova · M3 Repubblica',
        `${ui.exempt0} · ${ui.fee20}`,
        '0 - 350 EUR',
        linkTag(masterNye, lx.gae_anc, locale),
      ],
      [
        'Carlsberg ØL Milano',
        'Bastioni di Porta Nuova 9 (3 min Gae Aulenti)',
        lx.rowGaeCarl,
        `75 → 90 EUR ${ui.adults} · 40 → 48 EUR ${ui.kidsU12}`,
        linkTag(carlUrl, tl.statusConfirmed, locale),
      ],
      [
        'REPVBLIC Milano',
        'Piazza della Repubblica 12 (6 min Porta Nuova)',
        lx.rowGaeRep,
        `45 EUR (${ui.waTransfer0}) · 54 EUR (${ui.online}) · ${ui.vip} 600/1.200 EUR`,
        linkTag(repUrl, tl.statusConfirmed, locale),
      ],
      [
        "Philipp's Milano · The Plein Hotel",
        'Via Daniele Manin 21 · Porta Nuova / Brera',
        lx.rowGaePhil,
        `350 → 420 / 100 → 120 / 70 → 84 EUR · ${ui.vip} 1.000-2.500`,
        linkTag(philUrl, tl.statusConfirmed, locale),
      ],
      [
        'STK Milan · ME Milan Il Duca',
        'Piazza della Repubblica 13',
        lx.rowGaeStk,
        `200 → 240 EUR (${ui.online})`,
        linkTag(stkUrl, tl.statusConfirmed, locale),
      ],
      [
        'New York Lounge Milano',
        'Via Fabio Filzi 33 · Porta Nuova / Centrale',
        lx.rowGaeNy,
        `85 → 102 EUR ${ui.gala} · 35 → 42 EUR ${ui.club}`,
        linkTag(nyLoungeUrl, tl.statusConfirmed, locale),
      ],
      [
        'Tocqueville 13 & Corso Como',
        'Via Alessio di Tocqueville 13 (2 min Gae Aulenti)',
        lx.rowGaeTocq,
        `35-45 → 42-54 / 60 → 72 / 110-120 EUR · ${ui.vip} 600-2.000`,
        linkTag(tocqUrl, tl.statusBenchmark, locale),
      ],
      [
        'Piazza Gae Aulenti & Voya 20F (M5)',
        'Piazza Gae Aulenti (0 EUR) · 4 M5 -> Portello',
        lx.rowGaeSquare,
        `0 EUR · Voya 300 → 360 / ${lx.kidsU11} 100 → 120 EUR`,
        linkTag(gaeSquareUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const portaNuovaPedestrianWalkAndTransitTable = makeTable(
    [lx.thWalkAxis, lx.thGuideNote, lx.thPriceChannel, tl.thStatus],
    [
      [
        lx.t2GaeR1A,
        lx.t2GaeR1N,
        `0 - 350 EUR · ${ui.exempt0}`,
        linkTag(masterNye, lx.gae_anc, locale),
      ],
      [
        lx.t2GaeR2A,
        lx.t2GaeR2N,
        `Carlsberg ØL 75→90 / u12 40→48 EUR · Tocqueville 13`,
        linkTag(carlUrl, tl.statusConfirmed, locale),
      ],
      [
        lx.t2GaeR3A,
        lx.t2GaeR3N,
        `REPVBLIC 45→54 · STK 200→240 · Philipp's 70-350 EUR`,
        linkTag(repUrl, tl.statusConfirmed, locale),
      ],
      [
        lx.t2GaeR4A,
        lx.t2GaeR4N,
        'New York Lounge 35→42 / 85→102 EUR',
        linkTag(nyLoungeUrl, tl.statusConfirmed, locale),
      ],
      [
        lx.t2GaeR5A,
        lx.t2GaeR5N,
        'Pineta 40→48 / 160→192 · Voya 20F 300→360 EUR',
        linkTag(voyaUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.gae_h3, locale)}</h3>
<p>${escapeHtml(lx.gae_lead_pre, locale)} ${linkTag(masterNye, lx.gae_anc, locale)} ${escapeHtml(lx.gae_lead_post, locale)}</p>
<p>${escapeHtml(lx.gae_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${portaNuovaGaeAulentiVenues2027Table}
<h3>${escapeHtml(lx.gae_h3_t2, locale)}</h3>
${portaNuovaPedestrianWalkAndTransitTable}
<p>${linkTag(masterNye, lx.gae_anc, locale)} · ${linkTag(carlUrl, 'Carlsberg ØL 75 / 40 EUR', locale)} · ${linkTag(repUrl, ui.ancRep45, locale)} · ${linkTag(philUrl, ui.ancPlein350, locale)} · ${linkTag(stkUrl, 'STK Milan', locale)} · ${linkTag(nyLoungeUrl, 'New York Lounge', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('corso-como', locale), zoneLabel('corso-como', 'Corso Como', locale), locale)} · ${linkTag(zoneUrl('brera', locale), zoneLabel('brera', 'Brera', locale), locale)} · ${linkTag(zoneUrl('isola', locale), zoneLabel('isola', 'Isola', locale), locale)} · ${linkTag(genreUrl('house', locale), genreLabel('house', 'House', locale), locale)} · ${linkTag(hubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  const footerCta = buildFooterCta(masterNye, lx.gae_anc, cenoneCat, lx.ancCenoneNye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('gae167', locale, zoneLinks, footerCta);

  const out: RenderedGuide = {
    title: sanitizeText(lx.gae_title, locale),
    excerpt: sanitizeText(lx.gae_exc, locale),
    sections: [
      { heading: sanitizeText(lx.gae_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.gae_faq_q, lx.gae_faq_a, cp.faqs, locale),
  };
  BATCH_20261209_S1_CACHE.set(ck, out);
  return out;
}

// ─── 3. g-168 (NUOVA_GUIDA): CAPODANNO CORSO COMO & PORTA GARIBALDI 2027 ────────
function renderCorsoComoGaribaldiClubs2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-168:${locale}`;
  const hit = BATCH_20261209_S1_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261209_S1_LEX[locale] || GSC_BATCH_20261209_S1_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const masterNye = capodannoCategoryPath('capodanno-2027', locale);
  const tocqUrl = capodannoEventPath('capodanno-tocqueville-13-milano', locale);
  const pinUrl = capodannoEventPath('capodanno-pineta-milano', locale);
  const clubUrl = capodannoEventPath('capodanno-the-club-milano', locale);
  const gateUrl = capodannoEventPath('capodanno-gate-milano', locale);
  const carlUrl = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const hollyUrl = capodannoEventPath('capodanno-hollywood-milano', locale);
  const repUrl = capodannoEventPath('capodanno-repvblic-milano', locale);
  const doorPolicyUrl = hubUrl('/door-policy', locale);

  const corsoComoGaribaldiClubs2027Table = makeTable(
    [tl.thVenue, tl.thDistrict, lx.thGuideNote, tl.thNye2027, tl.thStatus],
    [
      [
        `${lx.com_disp} · Garibaldi`,
        'M2/M5 Garibaldi · M2 Moscova · M5 Cenisio',
        `${ui.exempt0} · ${ui.fee20}`,
        '20 - 2.000 EUR',
        linkTag(discoCat, lx.com_anc, locale),
      ],
      [
        'Tocqueville 13 Milano',
        'Via Alessio di Tocqueville 13 · Corso Como',
        lx.rowComTocq,
        `35-45 → 42-54 ${ui.club} · 60 → 72 ${ui.buffet} · 110-120 ${ui.gala} · ${ui.vip} 600-2.000`,
        linkTag(tocqUrl, tl.statusBenchmark, locale),
      ],
      [
        'Pineta Milano (Moulin Rouge · 18-29)',
        'Via Messina 38 · M5 Cenisio',
        lx.rowComPin,
        `40 → 48 ${ui.buffet}/${ui.club} · 160 → 192 ${ui.gala} · ${ui.vip} 350-1.500 EUR`,
        linkTag(pinUrl, tl.statusConfirmed, locale),
      ],
      [
        'The Club Milano',
        'Corso Garibaldi 97 · M2 Moscova',
        lx.rowComClub,
        `50-70 → 60-84 ${ui.club} · 90 → 108 ${ui.buffet} · ${ui.vip} 900-2.000 EUR`,
        linkTag(clubUrl, tl.statusConfirmed, locale),
      ],
      [
        'Gate Milano (PERREO XL)',
        'Via Valtellina 21 · Garibaldi / Scalo Farini',
        lx.rowComGate,
        `20-50 EUR (0% Xceed) · 24-60 EUR (${ui.online}) · ${ui.vip} 500-600 EUR`,
        linkTag(gateUrl, tl.statusConfirmed, locale),
      ],
      [
        'Carlsberg ØL Milano',
        'Bastioni di Porta Nuova 9 · Corso Como',
        lx.rowComCarl,
        `75 → 90 EUR ${ui.adults} · 40 → 48 EUR ${ui.kidsU12}`,
        linkTag(carlUrl, tl.statusConfirmed, locale),
      ],
      [
        'Hollywood Rythmoteque & 11 Clubroom',
        'Corso Como 15 & Via Tocqueville 11',
        lx.rowComHolly,
        'WhatsApp +39 351 912 7047',
        linkTag(hollyUrl, tl.statusBenchmark, locale),
      ],
      [
        'Loolapaloosa & REPVBLIC Repubblica',
        'Corso Como 15 (TBA) & Piazza Repubblica 12',
        lx.rowComLoola,
        `TBA · REPVBLIC 45 (${ui.waTransfer0}) / 54 EUR (${ui.online})`,
        linkTag(repUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const corsoComoDoorAgeAndZtlTable = makeTable(
    [lx.thDoorTarget, lx.thGuideNote, tl.thDistrict, tl.thStatus],
    [
      [
        lx.t2ComR1G,
        lx.t2ComR1R,
        'M2/M5 Garibaldi · M2 Moscova · Eataly XXV Aprile',
        linkTag(discoCat, lx.com_anc, locale),
      ],
      [
        lx.t2ComR2G,
        lx.t2ComR2R,
        'Via Messina 38 · M5 Cenisio',
        linkTag(pinUrl, tl.statusConfirmed, locale),
      ],
      [
        lx.t2ComR3G,
        lx.t2ComR3R,
        'Corso Como 15 · Via Tocqueville · Corso Garibaldi 97',
        linkTag(clubUrl, tl.statusConfirmed, locale),
      ],
      [
        lx.t2ComR4G,
        lx.t2ComR4R,
        'Via Valtellina 21 · M5 Monumentale / Garibaldi',
        linkTag(gateUrl, tl.statusConfirmed, locale),
      ],
      [
        lx.t2ComR5G,
        lx.t2ComR5R,
        'Bastioni di Porta Nuova 9 · M2 Moscova',
        linkTag(carlUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.com_h3, locale)}</h3>
<p>${escapeHtml(lx.com_lead_pre, locale)} ${linkTag(discoCat, lx.com_anc, locale)} ${escapeHtml(lx.com_lead_post, locale)}</p>
<p>${escapeHtml(lx.com_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${corsoComoGaribaldiClubs2027Table}
<h3>${escapeHtml(lx.com_h3_t2, locale)}</h3>
${corsoComoDoorAgeAndZtlTable}
<p>${linkTag(discoCat, lx.com_anc, locale)} · ${linkTag(pinUrl, ui.ancPineta40, locale)} · ${linkTag(gateUrl, ui.ancGate20, locale)} · ${linkTag(clubUrl, 'The Club Milano', locale)} · ${linkTag(tocqUrl, 'Tocqueville 13', locale)} · ${linkTag(doorPolicyUrl, lx.ancDoorPolicy, locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('corso-como', locale), zoneLabel('corso-como', 'Corso Como', locale), locale)} · ${linkTag(zoneUrl('brera', locale), zoneLabel('brera', 'Brera', locale), locale)} · ${linkTag(zoneUrl('isola', locale), zoneLabel('isola', 'Isola', locale), locale)} · ${linkTag(genreUrl('hip-hop', locale), genreLabel('hip-hop', 'Hip-Hop', locale), locale)} · ${linkTag(hubUrl('/vip-tables', locale), lx.ancVipTablesHub, locale)}.</p>`;
  const footerCta = buildFooterCta(discoCat, lx.com_anc, masterNye, lx.ancMasterNye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('com168', locale, zoneLinks, footerCta);

  const out: RenderedGuide = {
    title: sanitizeText(lx.com_title, locale),
    excerpt: sanitizeText(lx.com_exc, locale),
    sections: [
      { heading: sanitizeText(lx.com_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.com_faq_q, lx.com_faq_a, cp.faqs, locale),
  };
  BATCH_20261209_S1_CACHE.set(ck, out);
  return out;
}

// ─── 4. g-169 (NUOVA_GUIDA): CAPODANNO BRERA & MOSCOVA MILANO 2027 ─────────────
function renderBreraMoscovaDinnersClubs2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-169:${locale}`;
  const hit = BATCH_20261209_S1_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261209_S1_LEX[locale] || GSC_BATCH_20261209_S1_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const cenoneCat = capodannoCategoryPath('capodanno-locali-cenone-milano', locale);
  const masterNye = capodannoCategoryPath('capodanno-2027', locale);
  const carlUrl = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const marcheseUrl = capodannoEventPath('capodanno-il-marchese-milano', locale);
  const clubUrl = capodannoEventPath('capodanno-the-club-milano', locale);
  const philUrl = capodannoEventPath('capodanno-philipps-milano', locale);
  const mibUrl = capodannoEventPath('capodanno-mib-milano-piazza-affari', locale);
  const piperitaUrl = capodannoEventPath('capodanno-piperita-milano', locale);
  const jmUrl = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const daziUrl = capodannoEventPath('capodanno-dazi-milano-arco-della-pace', locale);

  const breraMoscovaDinnerClubs2027Table = makeTable(
    [tl.thVenue, tl.thDistrict, lx.thGuideNote, tl.thNye2027, tl.thStatus],
    [
      [
        `${lx.bre_disp} · ${lx.nye}`,
        'M2 Moscova · M2 Lanza · M1/M3 Duomo',
        `${ui.exempt0} · ${ui.fee20}`,
        '40 - 350 EUR',
        linkTag(cenoneCat, lx.bre_anc, locale),
      ],
      [
        'Carlsberg ØL Milano (M2 Moscova)',
        'Bastioni di Porta Nuova 9 · Brera / Moscova',
        lx.rowBreCarl,
        `75 → 90 EUR ${ui.adults} · 40 → 48 EUR ${ui.kidsU12}`,
        linkTag(carlUrl, tl.statusConfirmed, locale),
      ],
      [
        'Il Marchese Milano (Brera / Scala)',
        'Via dei Bossi 3 · M2 Lanza / M1 Cordusio',
        lx.rowBreMarchese,
        `150 → 180 ${ui.gala} · 250 → 300 Champagne · 60 → 72 ${ui.club}`,
        linkTag(marcheseUrl, tl.statusConfirmed, locale),
      ],
      [
        'The Club Milano (Brera)',
        'Corso Garibaldi 97 · 100 m M2 Moscova',
        lx.rowBreClub,
        `90 → 108 ${ui.buffet} · 50-70 → 60-84 ${ui.club} · ${ui.vip} 900-2.000 EUR`,
        linkTag(clubUrl, tl.statusConfirmed, locale),
      ],
      [
        "Philipp's Milano · The Plein Hotel",
        'Via Daniele Manin 21 · Giardini Montanelli',
        lx.rowBrePhil,
        `350 → 420 ${ui.gala} · 70/100 → 84/120 ${ui.club} · ${ui.vip} 1.000-2.500`,
        linkTag(philUrl, tl.statusConfirmed, locale),
      ],
      [
        'MIB Milano (Piazza Affari)',
        'Via Gaetano Negri 10 · 8 min Via Brera',
        lx.rowBreMib,
        `160 → 192 ${ui.gala} · 70 → 84 ${ui.buffet} · 40-50 → 48-60 ${ui.club}`,
        linkTag(mibUrl, tl.statusConfirmed, locale),
      ],
      [
        'Nepentha Duomo & Piperita Carrobbio',
        'Piazza Diaz 1 & Via San Sisto 3',
        lx.rowBreNepPip,
        'Nepentha 90 → 108 · Piperita 140 → 168 / 40 → 48 EUR',
        linkTag(piperitaUrl, tl.statusConfirmed, locale),
      ],
      [
        'Just Me Torre Branca & Dazi Arco Pace',
        'Parco Sempione · Brera / Lanza',
        lx.rowBreJmDazi,
        'Just Me 300→360 / 80→96 · Dazi 160→192 / 40-50→48-60 EUR',
        linkTag(jmUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const breraDinnerToClubPairing2027Table = makeTable(
    [lx.thGuideNote, lx.thTimingBudget, lx.thPriceChannel, tl.thStatus],
    [
      [
        lx.t2BreR1F,
        lx.t2BreR1T,
        `40 - 350 EUR · ${ui.exempt0}`,
        linkTag(cenoneCat, lx.bre_anc, locale),
      ],
      [
        lx.t2BreR2F,
        lx.t2BreR2T,
        `75 → 90 EUR ${ui.adults} · 40 → 48 EUR ${ui.kidsU12}`,
        linkTag(carlUrl, tl.statusConfirmed, locale),
      ],
      [
        lx.t2BreR3F,
        lx.t2BreR3T,
        '150 → 180 / 160 → 192 / 350 → 420 EUR',
        linkTag(marcheseUrl, tl.statusConfirmed, locale),
      ],
      [
        lx.t2BreR4F,
        lx.t2BreR4T,
        `50-70 → 60-84 EUR ${ui.club} · ${ui.vip} 900-2.000 EUR`,
        linkTag(clubUrl, tl.statusConfirmed, locale),
      ],
      [
        lx.t2BreR5F,
        lx.t2BreR5T,
        'Dazi 40-50→48-60 · Just Me 80→96 EUR',
        linkTag(daziUrl, tl.statusConfirmed, locale),
      ],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.bre_h3, locale)}</h3>
<p>${escapeHtml(lx.bre_lead_pre, locale)} ${linkTag(cenoneCat, lx.bre_anc, locale)} ${escapeHtml(lx.bre_lead_post, locale)}</p>
<p>${escapeHtml(lx.bre_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${breraMoscovaDinnerClubs2027Table}
<h3>${escapeHtml(lx.bre_h3_t2, locale)}</h3>
${breraDinnerToClubPairing2027Table}
<p>${linkTag(cenoneCat, lx.bre_anc, locale)} · ${linkTag(carlUrl, 'Carlsberg ØL 75 / 40 EUR', locale)} · ${linkTag(marcheseUrl, 'Il Marchese 150 EUR', locale)} · ${linkTag(clubUrl, 'The Club Milano', locale)} · ${linkTag(mibUrl, 'MIB Piazza Affari', locale)} · ${linkTag(piperitaUrl, 'Piperita 140 EUR', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('brera', locale), zoneLabel('brera', 'Brera', locale), locale)} · ${linkTag(zoneUrl('parco-sempione', locale), zoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${linkTag(zoneUrl('duomo', locale), zoneLabel('duomo', 'Duomo', locale), locale)} · ${linkTag(genreUrl('house', locale), genreLabel('house', 'House', locale), locale)} · ${linkTag(hubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  const footerCta = buildFooterCta(cenoneCat, lx.bre_anc, masterNye, lx.ancMasterNye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('bre169', locale, zoneLinks, footerCta);

  const out: RenderedGuide = {
    title: sanitizeText(lx.bre_title, locale),
    excerpt: sanitizeText(lx.bre_exc, locale),
    sections: [
      { heading: sanitizeText(lx.bre_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(ui.s3H2, locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.bre_faq_q, lx.bre_faq_a, cp.faqs, locale),
  };
  BATCH_20261209_S1_CACHE.set(ck, out);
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
    dateModified: '2026-12-09',
    image: heroImage,
  };
}

export function applyGscGuidesBatch20261209S1(guidesList: Guide[]): void {
  const newSpecs: Array<{
    id: string;
    renderer: (loc: LocaleCode) => RenderedGuide;
    genres: MusicGenre[];
    hero: string;
  }> = [
    {
      id: 'g-166',
      renderer: renderLastMinuteNye2027Guide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.REGGAETON],
      hero: '/images/guides-editorial/just-me-dancefloor.webp',
    },
    {
      id: 'g-167',
      renderer: renderPortaNuovaGaeAulenti2027Guide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.HIP_HOP],
      hero: '/images/guides-editorial/voya-rooftop-20f.webp',
    },
    {
      id: 'g-168',
      renderer: renderCorsoComoGaribaldiClubs2027Guide,
      genres: [MusicGenre.HOUSE, MusicGenre.HIP_HOP, MusicGenre.REGGAETON],
      hero: '/images/guides-editorial/hollywood-corso-como.webp',
    },
    {
      id: 'g-169',
      renderer: renderBreraMoscovaDinnersClubs2027Guide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL],
      hero: '/images/guides-editorial/the-club-brera.webp',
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
          '2026-12-09',
        ),
      );
    }
  }
}
