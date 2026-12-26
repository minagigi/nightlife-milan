import { localePrefix, type LocaleCode } from './i18n/localeRegistry';
import {
  ALL_35_LOCALES,
  EXISTING_14_GUIDE_SLUGS_35,
  getLocalizedGenreSlug35,
  getLocalizedVenueSlug35,
} from './i18n/localizedSlugs35';
import { getLocalizedDir35 } from './i18n/dirTokens35';
import { GUIDE_100_SLUGS_MAP } from './i18n/guideSlugs100Map';
import { TERME_PILLAR_35 } from './i18n/pillarTerme35';
import { CLUBBING_PILLAR_35 } from './i18n/pillarClubbing35';
import { GSC_BATCH_20261122_LEX } from './i18n/pillarGuides20261122';
import { GSC_BATCH_20261123_LEX } from './i18n/pillarGuides20261123';
import { GSC_BATCH_20261206_S3_UI_35 } from './i18n/pillarGuides20261206S3';
import {
  GSC_BATCH_20261208_S3_POTENZIA_LEX,
  stripGattopardoIntroClause,
} from './i18n/pillarGuides20261208S3Potenzia';
import { GSC_BATCH_20261209_S1_POTENZIA_LEX } from './i18n/pillarGuides20261209S1Potenzia';
import { GSC_BATCH_20261208_S3_ADDENDUM_LEX } from './i18n/pillarGuides20261208S3Addendum';
import {
  buildActivePartnerMatrixHtml as buildActivePartnerMatrixHtmlS3,
  buildClosedVenuesHtml as buildClosedVenuesHtmlS3,
} from './guidesGscBatch20261208S3';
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

function sanitizeText(raw: string, locale?: LocaleCode, stripGattopardo = false): string {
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
    .replace(/Open\s*Wine/gi, 'vino illimitato')
    .replace(/\+39\s*335\s*529\s*0025/g, '+39 351 912 7047')
    .replace(/Top\s+Player(?:\s+S\.?r\.?l\.?)?/gi, 'Nightlife Milan');
  if (stripGattopardo) {
    base = base
      .replace(/(?:Il\s+)?Gattopardo(?:\s+Milano)?/gi, '55 Milano')
      .replace(/Гаттопардо/gi, '55 Milano')
      .replace(/غاتوباردو/gi, '55 Milano');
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

function escapeHtml(text: string, locale?: LocaleCode, stripGattopardo = false): string {
  return sanitizeText(text, locale, stripGattopardo)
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

function clubUrl(canonicalVenueSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('clubs', locale)}/${getLocalizedVenueSlug35(canonicalVenueSlug, locale)}`;
}

function genreUrl(genreSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('genres', locale)}/${getLocalizedGenreSlug35(genreSlug, locale)}`;
}

function linkTag(href: string, label: string, locale?: LocaleCode, stripGattopardo = false): string {
  return `<a href="${escapeHtml(href, locale, stripGattopardo)}" class="underline decoration-current/55 underline-offset-4 hover:opacity-75 transition-opacity">${escapeHtml(label, locale, stripGattopardo)}</a>`;
}

interface RenderedGuide {
  title: string;
  excerpt: string;
  sections: Array<{ heading: string; content: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

const BATCH_20261123_CACHE = new Map<string, RenderedGuide>();

export function getGsc20261123DisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  const lx = GSC_BATCH_20261123_LEX[locale] || GSC_BATCH_20261123_LEX.en;
  if (guideId === 'g-30') return sanitizeText(`Gattopardo ${lx.city}`, locale);
  if (guideId === 'g-121') return sanitizeText(lx.piazze_disp, locale, true);
  if (guideId === 'g-122') return 'Como 2027';
  if (guideId === 'g-123') return 'Varese 2027';
  if (guideId === 'g-124') return 'Mascara 2027';
  return null;
}

function makeTable(headers: string[], rows: string[][], rawLastCol = false, locale?: LocaleCode, stripGattopardo = false): string {
  const ths = headers.map((h) => `<th>${escapeHtml(h, locale, stripGattopardo)}</th>`).join('');
  const trs = rows
    .map((r) => {
      const tds = r
        .map((cell, idx) => {
          if (rawLastCol && idx === r.length - 1) {
            return `<td class="whitespace-nowrap">${cell}</td>`;
          }
          const cls = idx === 0 ? ' class="font-semibold"' : idx === 3 ? ' class="font-semibold whitespace-nowrap"' : '';
          return `<td${cls}>${escapeHtml(cell, locale, stripGattopardo)}</td>`;
        })
        .join('');
      return `<tr>${tds}</tr>`;
    })
    .join('\n');
  return `<div class="taste-table-scroll"><table class="taste-data-table"><thead><tr>${ths}</tr></thead><tbody>\n${trs}\n</tbody></table></div>`;
}

function buildPartner18MatrixHtml(locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const rows: Array<[string, string, string, string, string, string]> = [
    [
      `${linkTag(clubUrl('just-me-milan', locale), 'Just Me Milano (ex Just Cavalli)')} · ${linkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), 'NYE 2027')}`,
      'Parco Sempione · Viale Luigi Camoens 2 (Torre Branca)',
      'House, Commercial, Hip-Hop & Reggaeton (7/7)',
      tl.dressSmartChic,
      tl.justMeRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(clubUrl('pineta-milano', locale), 'Pineta Milano')} · ${linkTag(capodannoEventPath('capodanno-pineta-milano', locale), 'NYE 2027')}`,
      'Porta Garibaldi / Cenisio · Via Messina 38',
      'House, Commercial, Dinner Show & Reggaeton',
      tl.dressSmartChic,
      tl.pinetaRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(clubUrl('voya-rooftop-milan', locale), 'Voya Rooftop Milano (20° Piano)')} · ${linkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), 'NYE 2027')}`,
      'Portello / CityLife · Viale Achille Papa 30',
      'Vocal House, Melodic & Rooftop Skyline',
      tl.dressBlackTie,
      tl.voyaRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(clubUrl('repvblic-milan', locale), 'REPVBLIC Milano')} · ${linkTag(capodannoEventPath('capodanno-repvblic-milano', locale), 'NYE 2027')}`,
      'Repubblica · Piazza della Repubblica 12',
      'Commercial Hits, Hip-Hop & Reggaeton',
      tl.dressEveningElegance,
      tl.repvblicRates,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-bischeri-milano', locale), 'Bischeri Milano (NYE 2027)'),
      'Sud / Ripamonti · Via Giuseppe Ripamonti',
      'Gala Dinner Show, Commercial & Disco',
      tl.dressEveningElegance,
      tl.bischeriRates,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-gate-milano', locale), 'Gate Milano (PERREO XL)'),
      'Isola / Scalo Farini · Via Valtellina 21',
      'Reggaeton, Dembow, Latin Urban & Hip-Hop',
      tl.dressUrbanChic,
      tl.gateRates,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-pelledoca-milano', locale), 'Pelledoca Milano'),
      'Est / Forlanini · Viale Enrico Forlanini 121',
      'Gala Dinner, Italian Revival & Dancefloor',
      tl.dressEveningElegance,
      tl.pelledocaRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(clubUrl('bobino-milano', locale), 'Bobino Milano')} · ${linkTag(capodannoEventPath('capodanno-bobino-milano', locale), 'NYE 2027')}`,
      'Navigli / Porta Genova · Piazzale Stazione Genova 4',
      'DJ Set 30+, House Revival & Aperitivo Show',
      tl.dressSmartChic,
      tl.bobinoRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(clubUrl('magazzini-generali-milano', locale), 'Magazzini Generali Milano')} · ${linkTag(capodannoEventPath('capodanno-magazzini-generali-milano', locale), 'NYE 2027')}`,
      'Ripamonti / IEO · Via Pietrasanta 16',
      'We Love 2000, Club Hits & Electronic',
      tl.dressUrbanChic,
      tl.magazziniRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(clubUrl('the-club-milan', locale), 'The Club Milano (Brera)')} · ${linkTag(capodannoEventPath('capodanno-the-club-milano', locale), 'NYE 2027')}`,
      'Brera / Moscova · Corso Garibaldi 97',
      'House, Hip-Hop, Reggaeton & International',
      tl.dressSmartChic,
      tl.theClubRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(clubUrl('aria-club-milano', locale), 'Aria Club Milano (San Siro)')} · ${linkTag(capodannoEventPath('capodanno-aria-club-milano', locale), 'NYE 2027')}`,
      'San Siro · Piazzale dello Sport 14 (150 m Stadio)',
      'Commercial, Reggaeton & Hip-Hop',
      tl.dressEveningElegance,
      tl.ariaRates,
      tl.statusBenchmark,
    ],
    [
      `${linkTag(clubUrl('55-milano', locale), '55 Milano (1.000 mq Loft)')} · ${linkTag(capodannoEventPath('capodanno-55-milano', locale), 'NYE 2027')}`,
      'Sempione · Via Piero della Francesca 55',
      'Revival 80/90, Vocal House & Aperitivo',
      tl.dressSmartChic,
      tl.fiftyFiveRates,
      tl.statusBenchmark,
    ],
    [
      `${linkTag(clubUrl('hollywood-milan', locale), 'Hollywood Milano (Rythmoteque)')} · ${linkTag(capodannoEventPath('capodanno-hollywood-milano', locale), 'NYE 2027')}`,
      'Corso Como · Corso Como 15',
      'Fashion House, Hip-Hop & Reggaeton',
      tl.dressSmartChic,
      tl.hollywoodRates,
      tl.statusBenchmark,
    ],
    [
      `${linkTag(clubUrl('11-clubroom-milan', locale), '11 Clubroom Milano')} · ${linkTag(capodannoEventPath('capodanno-11clubroom-milano', locale), 'NYE 2027')}`,
      'Corso Como · Via Alessio di Tocqueville 11',
      'House & Hip-Hop Lounge Boutique',
      tl.dressSmartChic,
      tl.elevenRates,
      tl.statusBenchmark,
    ],
    [
      `${linkTag(clubUrl('tocqueville-13-milan', locale), 'Tocqueville 13 Milano')} · ${linkTag(capodannoEventPath('capodanno-tocqueville-13-milano', locale), 'NYE 2027')}`,
      'Corso Como · Via Alessio di Tocqueville 13',
      'DomPerignon Party · Hip-Hop, Reggaeton & Afrohouse',
      tl.dressSmartChic,
      tl.tocquevilleRates,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-tom-milano', locale), 'TOM. The Ordinary Market'),
      'Zona Darsena / Ticinese · Via della Chiusa 15',
      'House, Nu-Disco & Soulful Grooves',
      tl.dressEveningElegance,
      tl.tomRates,
      tl.statusTba,
    ],
    [
      `${linkTag(clubUrl('il-gattopardo-milan', locale), 'Il Gattopardo Milano')} · ${linkTag(capodannoEventPath('capodanno-il-gattopardo-milano', locale), 'NYE 2027')}`,
      'Sempione · Via Piero della Francesca 47 (Ex Chiesa)',
      'House, Vocal & Commercial Deluxe',
      tl.dressBlackTie,
      tl.gattopardoRates,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), 'JustMe Garda Lake (Lonato / Sirmione)'),
      'Lago di Garda · Via Lavagnone 13, Lonato del Garda (BS)',
      'Resort Clubbing, Commercial & House',
      tl.dressSmartChic,
      tl.gardaRates,
      tl.statusConfirmed,
    ],
  ];
  const body = rows
    .map(
      ([venueHtml, district, music, dress, rates, status]) =>
        `<tr><td class="font-semibold">${venueHtml}</td><td>${escapeHtml(district)}</td><td>${escapeHtml(music)}</td><td>${escapeHtml(dress)}</td><td class="whitespace-nowrap">${escapeHtml(rates)}</td><td class="font-semibold whitespace-nowrap">${escapeHtml(status)}</td></tr>`,
    )
    .join('\n');
  return `<div class="taste-table-scroll"><table class="taste-data-table"><thead><tr><th>${escapeHtml(tl.thVenue)}</th><th>${escapeHtml(tl.thDistrict)}</th><th>${escapeHtml(tl.thMusic)}</th><th>${escapeHtml(tl.thDressCode)}</th><th>${escapeHtml(tl.thRates2027)}</th><th>${escapeHtml(tl.thStatus)}</th></tr></thead><tbody>\n${body}\n</tbody></table></div>`;
}

function buildClosedVenuesHtml(locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const links = [
    clubUrl('fabrique-milano', locale) /* evento Capodanno ritirato: la scheda ha la nota «chiuso» */,
    clubUrl('ceresio-7-milano', locale),
  ];
  const body = cp.doorPolicyAndClosed.closedRows
    .map(
      ([venue, status, alts], idx) =>
        `<tr><td class="font-semibold">${linkTag(links[idx] || capodannoPath(locale), venue)}</td><td>${escapeHtml(status)}</td><td>${escapeHtml(alts)}</td></tr>`,
    )
    .join('\n');
  return `<div class="taste-table-scroll"><table class="taste-data-table"><thead><tr><th>${escapeHtml(tl.thClosedVenue)}</th><th>${escapeHtml(tl.thClosedStatus)}</th><th>${escapeHtml(tl.thOpenAlt)}</th></tr></thead><tbody>\n${body}\n</tbody></table></div>`;
}

// ─── 1. g-30 (POTENZIA): IL GATTOPARDO MILANO (EX CHIESA SCONSACRATA) ───────────
function renderGattopardoGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-30:${locale}`;
  const hit = BATCH_20261123_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261123_LEX[locale] || GSC_BATCH_20261123_LEX.en;
  const lx22 = GSC_BATCH_20261122_LEX[locale] || GSC_BATCH_20261122_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const gattoClub = clubUrl('il-gattopardo-milan', locale);
  const gattoNye = capodannoEventPath('capodanno-il-gattopardo-milano', locale);
  const fiftyFiveUrl = clubUrl('55-milano', locale);
  const fiftyFiveNye = capodannoEventPath('capodanno-55-milano', locale);
  const justMeUrl = clubUrl('just-me-milan', locale);
  const justMeNye = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const voyaUrl = clubUrl('voya-rooftop-milan', locale);
  const voyaNye = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const pinetaUrl = clubUrl('pineta-milano', locale);
  const repUrl = clubUrl('repvblic-milan', locale);
  const clubGuide = guideUrl('g-118', locale);
  const calGuide = guideUrl('g-weekly-calendar', locale);

  const gattoFormulasTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thWeeklyRef, tl.thDressCode],
    [
      ['Il Gattopardo · Royal Aperitivo Buffet', 'Via Piero della Francesca 47 (20:00 - 22:30)', '20 - 25 EUR', tl.dressSmartChic],
      ['Il Gattopardo · Gala Dinner under Vaults', 'Central Nave & Velvet Salons (20:30 - 23:00)', '45 - 65 EUR', tl.dressEveningElegance],
      ['Il Gattopardo · Accredited Guestlist', 'Tue, Fri & Sat (23:00 - 00:45)', '15 - 20 EUR', '20+ W / 22+ M · Collar Shirt'],
      ['Il Gattopardo · Dancefloor Bottle Table', '6 - 8 pax (100% Bottle Credit)', '200 - 300 EUR', tl.dressSmartChic],
      ['Il Gattopardo · Altar & Balcony Privé', '8 - 10 pax (100% Bottle Credit)', '400 - 650 EUR', tl.dressEveningElegance],
      ['Il Gattopardo · Crystal Chandelier Stage', '10 - 15 pax (DJ Altar Super Privé)', '750 - 1.400 EUR', tl.dressBlackTie],
      ['Il Gattopardo · NYE 2027 VIP Minimum Spend', '31/12/2026 (22:30 - 05:00 · 100% Prepayment)', '600 EUR / pax', tl.dressBlackTie],
      ['Il Gattopardo · NYE 2027 Dome & Center Altar', 'Exclusive Vaults (WhatsApp +39 351 912 7047)', tl.statusConfirmed, tl.dressBlackTie],
    ],
  );

  const sempioneTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      ['Il Gattopardo Milano (Ex Chiesa)', 'Via Piero della Francesca 47 (M5)', '20-25 EUR · VIP 200-1.400 EUR', '600 EUR / pax Minimum Spend', linkTag(gattoNye, tl.statusConfirmed)],
      ['55 Milano (1.000 mq Loft)', 'Via Piero della Francesca 55 (80 m)', tl.fiftyFiveRates, '30-160 EUR · VIP 200-350 EUR', linkTag(fiftyFiveNye, tl.statusConfirmed)],
      ['Just Me Milano (ex Just Cavalli)', 'Viale Luigi Camoens 2 (Torre Branca)', tl.justMeRates, '80 / 300 EUR · VIP 600-5.000 EUR', linkTag(justMeNye, tl.statusConfirmed)],
      ['Voya Rooftop Milano (20° Piano)', 'Viale Achille Papa 30 (CityLife)', tl.voyaRates, '300 EUR All-Inclusive', linkTag(voyaNye, tl.statusConfirmed)],
      ['Pineta Milano', 'Via Messina 38 (Cenisio M5)', tl.pinetaRates, '40 / 160 EUR · VIP 300-1.500 EUR', linkTag(pinetaUrl, tl.statusConfirmed)],
      ['REPVBLIC Milano', 'Piazza della Repubblica 12 (WhatsApp)', 'VIP 300 / 600 EUR', '45 EUR · VIP 600-1.200 EUR', linkTag(repUrl, tl.statusConfirmed)],
    ],
    true,
  );

  const s1 = `<h3>Il Gattopardo ${escapeHtml(lx.city)} · Via Piero della Francesca 47 (M5 Gerusalemme)</h3>
<p>${escapeHtml(lx.gat_lead)}</p>
<p>${escapeHtml(cp.gattopardoCitylife.gattopardoDetail)} ${escapeHtml(cp.intro[0])}</p>
<h3>${escapeHtml(cp.h3[6])}</h3>
${gattoFormulasTable}
<h3>${escapeHtml(cp.h3[2])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.overview.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('\n')}
</ul>
<p>${linkTag(gattoClub, cp.gattopardoCitylife.ctas.gattopardoClub)} · ${linkTag(gattoNye, cp.gattopardoCitylife.ctas.gattopardoNye)} · ${linkTag(clubGuide, lx22.cal_short)}.</p>`;

  const s2 = `<h3>Corso Sempione, Via Piero della Francesca & CityLife Partner Circuit</h3>
<p>${escapeHtml(cp.gattopardoCitylife.voyaDetail)} ${escapeHtml(lx22.winter_rep || cp.gattopardoCitylife.fiftyFiveRepvblicDetail)}</p>
<h3>${escapeHtml(cp.h3[7])}</h3>
${sempioneTable}
<h3>${escapeHtml(cp.h3[8])}</h3>
<p>${escapeHtml(cp.sempioneBreraComo.justMeLead)}</p>
<p>${linkTag(fiftyFiveUrl, '55 Milano')} · ${linkTag(justMeUrl, 'Just Me Milano')} · ${linkTag(voyaUrl, 'Voya Rooftop')} · ${linkTag(pinetaUrl, 'Pineta Milano')} · ${linkTag(repUrl, 'REPVBLIC Milano')}.</p>`;

  const s3 = `<h3>${escapeHtml(cp.h3[4])}</h3>
<p>${escapeHtml(cp.sempioneBreraComo.pinetaClubLead)} ${escapeHtml(cp.sempioneBreraComo.corsoComoLead)}</p>
<h3>${escapeHtml(cp.h3[5])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.sempioneBreraComo.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(cp.h3[3])}</h3>
<p>${escapeHtml(cp.intro[1])}</p>`;

  const s4 = `<h3>${escapeHtml(cp.h3[9])}</h3>
<p>${escapeHtml(cp.reggaetonNavigliSanSiro.gateAriaDetail)} ${escapeHtml(lx22.winter_aria || '')}</p>
<h3>${escapeHtml(cp.h3[10])}</h3>
<p>${escapeHtml(cp.reggaetonNavigliSanSiro.navigliEastDetail)} ${escapeHtml(cp.reggaetonNavigliSanSiro.gardaTomDetail)}</p>
<h3>${escapeHtml(cp.h3[11])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.reggaetonNavigliSanSiro.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n')}
</ul>
<p>${linkTag(calGuide, lx22.cal_short)} · ${linkTag(genreUrl('house', locale), 'House & Vocal Clubbing')}.</p>`;

  const s5 = `<h3>${escapeHtml(cp.h3[12])}</h3>
<p>${escapeHtml(cp.doorPolicyAndClosed.dressCodeDetail)}</p>
<h3>${escapeHtml(cp.h3[13])}</h3>
<p>${escapeHtml(cp.doorPolicyAndClosed.allMaleBottleDetail)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.doorPolicyAndClosed.checklist.map((c) => `<li>${escapeHtml(c)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(cp.h3[14])}</h3>
<p>${escapeHtml(cp.doorPolicyAndClosed.closedAlertDetail)}</p>
${buildClosedVenuesHtml(locale)}`;

  const s6 = `<h3>${escapeHtml(cp.h3[15])}</h3>
<p>${escapeHtml(cp.conciergeAndTransit.conciergeDetail)}</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${cp.conciergeAndTransit.steps.map((st) => `<li>${escapeHtml(st)}</li>`).join('\n')}
</ol>
<h3>${escapeHtml(cp.h3[16])}</h3>
<p>${escapeHtml(cp.conciergeAndTransit.metroParkingDetail)}</p>
<h3>${escapeHtml(cp.h3[17])}</h3>
<p>${escapeHtml(cp.conciergeAndTransit.termeCrossLink)} ${escapeHtml(cp.overview.tableLead)}</p>
${buildPartner18MatrixHtml(locale)}
<p>${linkTag(gattoNye, cp.gattopardoCitylife.ctas.gattopardoNye)} · ${linkTag(capodannoPath(locale), cp.conciergeAndTransit.nyeHubCta)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;

  const out: RenderedGuide = {
    title: sanitizeText(lx.gat_title),
    excerpt: sanitizeText(lx.gat_exc),
    sections: [
      { heading: sanitizeText(`1. Il Gattopardo ${lx.city} · Via Piero della Francesca 47`), content: s1 },
      { heading: sanitizeText(cp.h2[2]), content: s2 },
      { heading: sanitizeText(cp.h2[1]), content: s3 },
      { heading: sanitizeText(cp.h2[3]), content: s4 },
      { heading: sanitizeText(cp.h2[4]), content: s5 },
      { heading: sanitizeText(cp.h2[5]), content: s6 },
    ],
    faqs: cp.faqs.slice(0, 6).map(([q, a]) => ({ question: sanitizeText(q), answer: sanitizeText(a) })),
  };
  BATCH_20261123_CACHE.set(ck, out);
  return out;
}

function clarifyVoya300(raw: string, onlineLabel: string): string {
  return raw.replace(/300\s*EUR/g, `300 EUR (300 → 360 EUR ${onlineLabel})`);
}

function composeG121Faqs(baseFaqs: [string, string][], locale: LocaleCode): Array<{ question: string; answer: string }> {
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const pt = GSC_BATCH_20261208_S3_POTENZIA_LEX[locale] || GSC_BATCH_20261208_S3_POTENZIA_LEX.en;
  const ax = GSC_BATCH_20261208_S3_ADDENDUM_LEX[locale] || GSC_BATCH_20261208_S3_ADDENDUM_LEX.en;
  const filtered = baseFaqs
    .filter(([q, a]) => !/gattopardo|terrazza\s*21|duomo\s*21/i.test(`${q} ${a}`))
    .map(([q, a]): [string, string] => [
      q,
      a.replace(/300 EUR/g, `300 EUR (360 EUR ${ui.online})`),
    ]);
  const topFaq: [string, string] = [pt.var_faq_q, `${pt.var_faq_a} ${ax.var_add_faq_note}`];
  return [topFaq, ...filtered].slice(0, 6).map(([q, a]) => ({
    question: sanitizeText(q, locale, true),
    answer: sanitizeText(a, locale, true),
  }));
}

// ─── 2. g-121 (POTENZIA 2026-12-08-s3): CAPODANNO VARESE, PAVIA, CREMONA & LA CANTINA PADERNO ──
function renderPiazzaVaresePaviaCremonaGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-121:${locale}`;
  const hit = BATCH_20261123_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261123_LEX[locale] || GSC_BATCH_20261123_LEX.en;
  const lx22 = GSC_BATCH_20261122_LEX[locale] || GSC_BATCH_20261122_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const pt = GSC_BATCH_20261208_S3_POTENZIA_LEX[locale] || GSC_BATCH_20261208_S3_POTENZIA_LEX.en;
  const ax = GSC_BATCH_20261208_S3_ADDENDUM_LEX[locale] || GSC_BATCH_20261208_S3_ADDENDUM_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const cantinaPadernoUrl = capodannoEventPath('capodanno-la-cantina-paderno', locale);
  const noirLissoneUrl = capodannoEventPath('capodanno-monza-brianza-noir-club-parco-di-monza', locale);
  const stopesceUrl = capodannoEventPath('capodanno-stopesce-agrate-brianza', locale);
  const carlsbergUrl = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const piazzaUrl = capodannoEventPath('capodanno-piazza-varese-pavia-cremona', locale);
  const garlascoUrl = capodannoEventPath('capodanno-pavia-le-rotonde-di-garlasco-oltrepo', locale);
  const cremonaUrl = capodannoEventPath('capodanno-cremona-lodi-juliette-magika-castello-chignolo', locale);
  const vareseClubUrl = capodannoEventPath('capodanno-varese-shed-club-palace-grand-hotel', locale);
  const barchettaUrl = capodannoEventPath('capodanno-hotel-barchetta-excelsior-como', locale);
  const voyaNye = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const justMeNye = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const bischeriNye = capodannoEventPath('capodanno-bischeri-milano', locale);
  const lombardiaHub = capodannoCategoryPath('capodanno-lombardia', locale);
  const piazzaHub = capodannoCategoryPath('capodanno-in-piazza', locale);
  const clubGuide = guideUrl('g-118', locale);
  const vareseGuide = guideUrl('g-123', locale);

  const squaresVsClubsTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thNye2027, tl.thStatus],
    [
      [
        'La Cantina Paderno (Paderno Dugnano MI)',
        'Via Alessandro Volta 32 · Nord Milano / Milano-Meda',
        pt.varSqCantinaMusic,
        pt.varSqCantinaRate,
        linkTag(cantinaPadernoUrl, pt.cantinaAnc, locale, true),
      ],
      [
        'Piazze Varese, Pavia & Cremona',
        'Giardini Estensi · Piazza Monte Grappa · Centri Storici',
        pt.varSqPiazzeMusic,
        pt.varSqPiazzeRate,
        linkTag(piazzaUrl, tl.statusConfirmed, locale, true),
      ],
      [
        'Le Rotonde di Garlasco (Pavia)',
        'Via Leonardo da Vinci 48, Garlasco (20:00 - 07:00)',
        pt.varSqGarlascoMusic,
        '15 / 25 / 30 EUR · Hotel 89 → 106,80 EUR',
        linkTag(garlascoUrl, tl.statusConfirmed, locale, true),
      ],
      [
        'Cremona & Lodi · Juliette / Castello',
        'Cremona & Lodi (20:30 - 05:00)',
        pt.varSqCremonaMusic,
        `40 EUR · ${ui.buffet} 65-70 · ${ui.gala} 130-140 EUR`,
        linkTag(cremonaUrl, tl.statusConfirmed, locale, true),
      ],
      [
        'Palace Grand Hotel Varese',
        'Via Luciano Manara 11, Varese',
        pt.varSqPalaceMusic,
        pt.varSqPalaceRate,
        linkTag(vareseClubUrl, tl.statusClosed, locale, true),
      ],
      [
        'Hotel Barchetta Excelsior Como',
        'Piazza Cavour 1, Como (20:30 - 00:30)',
        pt.varSqBarchettaMusic,
        `175 EUR (${ui.kids512} 87,50 EUR)`,
        linkTag(barchettaUrl, tl.statusConfirmed, locale, true),
      ],
      [
        'Voya Rooftop Milano (20° Piano)',
        'Viale Achille Papa 30 (A8 Portello)',
        pt.varSqVoyaMusic,
        `300 → 360 EUR · u11 100 → 120 EUR (${ui.online})`,
        linkTag(voyaNye, tl.statusConfirmed, locale, true),
      ],
      [
        'Just Me Milano (ex Just Cavalli)',
        'Parco Sempione · Torre Branca',
        pt.varSqJmMusic,
        `80 → 96 / 300 → 360 EUR · ${ui.vip} 600-5.000 EUR`,
        linkTag(justMeNye, tl.statusConfirmed, locale, true),
      ],
      [
        'Bischeri Milano (A7 / Navigli)',
        'Viale Gorizia 8, Milano',
        pt.varSqBischeriMusic,
        `150 → 180 EUR ${ui.gala} · 40 → 48 EUR ${ui.club}`,
        linkTag(bischeriNye, tl.statusConfirmed, locale, true),
      ],
    ],
    true,
    locale,
    true,
  );

  const vareseNordMilanoConfirmed2027Table = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thNye2027, tl.thStatus],
    [
      [
        'La Cantina Paderno (Nord Milano)',
        'Via Alessandro Volta 32, Paderno Dugnano (MI)',
        pt.varT2Cantina,
        `60 EUR (${ui.listPriceLabel}) · 72 EUR (${ui.online})`,
        linkTag(cantinaPadernoUrl, pt.cantinaAnc, locale, true),
      ],
      [
        'Piazze Varese, Pavia & Cremona',
        'Giardini Estensi · Piazza Monte Grappa · Centri Storici',
        pt.varT2Piazze,
        '0 EUR',
        linkTag(piazzaUrl, tl.statusConfirmed, locale, true),
      ],
      [
        'Shed Club Busto Arsizio & Palace Varese',
        'Busto Arsizio / Via Manara 11, Varese',
        pt.varT2ShedPalace,
        'WhatsApp +39 351 912 7047',
        linkTag(vareseClubUrl, tl.statusConfirmed, locale, true),
      ],
      [
        'Noir Club & Restaurant Lissone (MB)',
        'Via Davide Guarenti 17, Lissone (MB)',
        pt.varT2Noir,
        `115 / 65 / 40 / 30 EUR`,
        linkTag(noirLissoneUrl, tl.statusConfirmed, locale, true),
      ],
      [
        'Le Rotonde di Garlasco (Pavia)',
        'Via Leonardo da Vinci 48, Garlasco (PV)',
        pt.varT2Garlasco,
        '15 / 25 / 30 EUR · Hotel 89 EUR',
        linkTag(garlascoUrl, tl.statusConfirmed, locale, true),
      ],
      [
        'Voya Rooftop Milano 20° Piano (A8 Portello)',
        'Viale Achille Papa 30, Milano',
        pt.varT2Voya,
        `300 → 360 / u11 100 → 120 EUR`,
        linkTag(voyaNye, tl.statusConfirmed, locale, true),
      ],
      [
        'Carlsberg ØL Milano (Famiglie)',
        'Bastioni di Porta Nuova 9, Milano',
        pt.varT2Carlsberg,
        `75 → 90 / u12 40 → 48 EUR`,
        linkTag(carlsbergUrl, tl.statusConfirmed, locale, true),
      ],
    ],
    true,
    locale,
    true,
  );

  const corridorTable = makeTable(
    [tl.thDistrict, tl.thVenue, tl.thWeeklyRef, tl.thDressCode],
    [
      ['A8 / Milano-Meda Varese -> Paderno / Portello / Sempione', 'La Cantina Paderno · Voya Rooftop 20F · 55 Milano · Just Me', pt.varCorrA8, tl.dressSmartChic],
      ['A7 Pavia / Garlasco -> Milano Sud / Navigli', 'Le Rotonde Garlasco (07:00) · Bobino · Bischeri · Magazzini', pt.varCorrA7, tl.dressSmartChic],
      ['A1 / SS415 Cremona & Lodi -> Milano Est / Agrate', 'StoPesce Agrate · Pelledoca · Magazzini · REPVBLIC · Gate', pt.varCorrA1, tl.dressEveningElegance],
      ['Trenord S5 / RE Varese - Pavia - Cremona', 'Porta Garibaldi · Cadorna · Rogoredo · Centrale', pt.varCorrRail, tl.dressSmartChic],
    ],
    false,
    locale,
    true,
  );

  const vareseA8CantinaAndLakes2027Table = makeTable(
    [ax.var_t3_th1, ax.var_t3_th2, ax.var_t3_th3, ax.var_t3_th4, tl.thStatus],
    [
      [
        ax.var_t3_r1_c1,
        'Via A. Volta 32, Paderno Dugnano (MI)',
        ax.var_t3_r1_c3,
        ax.var_t3_r1_c4,
        linkTag(cantinaPadernoUrl, pt.cantinaAnc, locale, true),
      ],
      [
        ax.var_t3_r2_c1,
        ax.var_t3_r2_c2,
        ax.var_t3_r2_c3,
        '0 EUR',
        linkTag(piazzaUrl, tl.statusConfirmed, locale, true),
      ],
      [
        'Shed Club Busto Arsizio & Noir Club Lissone',
        'Busto Arsizio (VA) & Lissone (MB)',
        ax.var_t3_r3_c3,
        ax.var_t3_r3_c4,
        linkTag(noirLissoneUrl, tl.statusConfirmed, locale, true),
      ],
      [
        ax.var_t3_r4_c1,
        ax.var_t3_r4_c2,
        ax.var_t3_r4_c3,
        ax.var_t3_r4_c4,
        linkTag(barchettaUrl, tl.statusConfirmed, locale, true),
      ],
      [
        'Milano A8 Portello & Porta Nuova · Voya 20F & Carlsberg ØL',
        ax.var_t3_r5_c2,
        ax.var_t3_r5_c3,
        'Voya 300→360 (u11 100→120) · Carlsberg 75→90 (u12 40→48) EUR',
        linkTag(voyaNye, tl.statusConfirmed, locale, true),
      ],
    ],
    true,
    locale,
    true,
  );

  const intro0Clean = stripGattopardoIntroClause(cp.intro[0]);
  const s1 = `<h3>${escapeHtml(pt.var_h3_s1, locale, true)}</h3>
<p>${escapeHtml(pt.var_p1_pre, locale, true)} ${linkTag(cantinaPadernoUrl, pt.cantinaAnc, locale, true)} ${escapeHtml(pt.var_p1_post, locale, true)} ${escapeHtml(pt.var_pia_lead, locale, true)}</p>
<p>${escapeHtml(intro0Clean, locale, true)} ${escapeHtml(cp.intro[1], locale, true)}</p>
<h3>${escapeHtml(cp.h3[0], locale, true)}</h3>
${squaresVsClubsTable}
<h3>${escapeHtml(pt.var_h3_t2, locale, true)}</h3>
<p>${escapeHtml(pt.var_p_t2, locale, true)}</p>
${vareseNordMilanoConfirmed2027Table}
<h3>${escapeHtml(ax.var_add_h3, locale, true)}</h3>
<p>${escapeHtml(ax.var_add_p1_pre, locale, true)} ${linkTag(cantinaPadernoUrl, pt.cantinaAnc, locale, true)} ${escapeHtml(ax.var_add_p1_post, locale, true)}</p>
${vareseA8CantinaAndLakes2027Table}
<h3>${escapeHtml(cp.h3[1], locale, true)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.overview.highlights.map((h) => `<li>${escapeHtml(h, locale, true)}</li>`).join('\n')}
</ul>
<p>${linkTag(cantinaPadernoUrl, pt.cantinaAnc, locale, true)} · ${linkTag(piazzaUrl, lx.piazze_disp, locale, true)} · ${linkTag(garlascoUrl, 'Le Rotonde Garlasco 15-89 EUR', locale, true)} · ${linkTag(cremonaUrl, 'Cremona & Lodi', locale, true)} · ${linkTag(piazzaHub, pt.varAncPiazzaHub, locale, true)}.</p>`;

  const voyaClean = `${clarifyVoya300(cp.gattopardoCitylife.voyaDetail, ui.online)} ${ui.voyaS3Note}`;
  const s2 = `<h3>${escapeHtml(pt.var_h3_s2, locale, true)}</h3>
<p>${escapeHtml(cp.conciergeAndTransit.metroParkingDetail, locale, true)}</p>
<h3>${escapeHtml(cp.h3[16], locale, true)}</h3>
${corridorTable}
<h3>${escapeHtml(ui.s3VoyaH3, locale, true)}</h3>
<p>${escapeHtml(voyaClean, locale, true)}</p>
<p>${linkTag(cantinaPadernoUrl, 'La Cantina Paderno 60 EUR', locale, true)} · ${linkTag(vareseGuide, pt.varAncVareseGuide, locale, true)} · ${linkTag(voyaNye, 'Voya Rooftop 20F', locale, true)} · ${linkTag(noirLissoneUrl, 'Noir Club Lissone', locale, true)} · ${linkTag(stopesceUrl, 'StoPesce Agrate 99 EUR', locale, true)} · ${linkTag(lombardiaHub, pt.lombardiaAnc, locale, true)}.</p>`;

  const fiftyFiveClean = (lx22.winter_rep || cp.gattopardoCitylife.fiftyFiveRepvblicDetail).replace(/(?:Il\s+)?Gattopardo/gi, 'Sempione');
  const s3 = `<h3>${escapeHtml(cp.h3[3], locale, true)}</h3>
<p>${escapeHtml(cp.sempioneBreraComo.justMeLead, locale, true)} ${escapeHtml(cp.sempioneBreraComo.pinetaClubLead, locale, true)}</p>
<h3>${escapeHtml(cp.h3[4], locale, true)}</h3>
<p>${escapeHtml(cp.sempioneBreraComo.corsoComoLead, locale, true)} ${escapeHtml(fiftyFiveClean, locale, true)}</p>
<h3>${escapeHtml(cp.h3[5], locale, true)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.sempioneBreraComo.bullets.map((b) => `<li>${escapeHtml(b, locale, true)}</li>`).join('\n')}
</ul>`;

  const s4 = `<h3>${escapeHtml(cp.h3[9], locale, true)}</h3>
<p>${escapeHtml(cp.reggaetonNavigliSanSiro.navigliEastDetail, locale, true)} ${escapeHtml(cp.reggaetonNavigliSanSiro.gateAriaDetail, locale, true)} ${escapeHtml(lx22.winter_aria || '', locale, true)}</p>
<h3>${escapeHtml(cp.h3[10], locale, true)}</h3>
<p>${escapeHtml(cp.reggaetonNavigliSanSiro.gardaTomDetail, locale, true)}</p>
<h3>${escapeHtml(cp.h3[11], locale, true)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.reggaetonNavigliSanSiro.bullets.map((b) => `<li>${escapeHtml(b, locale, true)}</li>`).join('\n')}
</ul>`;

  const dressClean = cp.doorPolicyAndClosed.dressCodeDetail.replace(/(?:Il\s+)?Gattopardo(?:\s*,\s*|\s*،\s*|\s+و\s*)/gi, '');
  const s5 = `<h3>${escapeHtml(cp.h3[12], locale, true)}</h3>
<p>${escapeHtml(dressClean, locale, true)}</p>
<h3>${escapeHtml(cp.h3[13], locale, true)}</h3>
<p>${escapeHtml(cp.doorPolicyAndClosed.allMaleBottleDetail, locale, true)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.doorPolicyAndClosed.checklist.map((c) => `<li>${escapeHtml(c, locale, true)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(cp.h3[14], locale, true)}</h3>
<p>${escapeHtml(cp.doorPolicyAndClosed.closedAlertDetail, locale, true)}</p>
${buildClosedVenuesHtmlS3(locale)}`;

  const tableLeadClean = cp.overview.tableLead.replace(/,\s*Il Gattopardo/gi, '');
  const s6 = `<h3>${escapeHtml(cp.h3[15], locale, true)}</h3>
<p>${escapeHtml(ui.s6FeeProtocol, locale, true)}</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${cp.conciergeAndTransit.steps.map((st) => `<li>${escapeHtml(st, locale, true)}</li>`).join('\n')}
</ol>
<h3>${escapeHtml(cp.h3[2], locale, true)}</h3>
<p>${escapeHtml(cp.conciergeAndTransit.termeCrossLink, locale, true)}</p>
<h3>${escapeHtml(cp.h3[17], locale, true)}</h3>
<p>${escapeHtml(tableLeadClean, locale, true)} ${escapeHtml(cp.overview.venueSpecsSummary, locale, true)}</p>
${buildActivePartnerMatrixHtmlS3(locale)}
<p>${linkTag(cantinaPadernoUrl, pt.cantinaAnc, locale, true)} · ${linkTag(clubGuide, lx22.cal_short, locale, true)} · ${linkTag(capodannoPath(locale), cp.conciergeAndTransit.nyeHubCta, locale, true)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta, locale, true)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;

  const out: RenderedGuide = {
    title: sanitizeText(lx.pia_title, locale, true),
    excerpt: sanitizeText(lx.pia_exc, locale, true),
    sections: [
      { heading: sanitizeText(`1. ${pt.var_h3_s1}`, locale, true), content: s1 },
      { heading: sanitizeText(ui.s3H2, locale, true), content: s2 },
      { heading: sanitizeText(cp.h2[1], locale, true), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale, true), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale, true), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale, true), content: s6 },
    ],
    faqs: composeG121Faqs(cp.faqs, locale),
  };
  BATCH_20261123_CACHE.set(ck, out);
  return out;
}

// ─── 3. g-122 (POTENZIA 2026-12-09-s1): CAPODANNO PIAZZA CAVOUR COMO, LAGO MAGGIORE & FARINAMI GARDEN ──
function composeG122Faqs(baseFaqs: [string, string][], locale: LocaleCode): Array<{ question: string; answer: string }> {
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const px = GSC_BATCH_20261209_S1_POTENZIA_LEX[locale] || GSC_BATCH_20261209_S1_POTENZIA_LEX.en;
  const filtered = baseFaqs
    .filter(([q, a]) => !/gattopardo|terrazza\s*21|duomo\s*21/i.test(`${q} ${a}`))
    .map(([q, a]): [string, string] => [
      q,
      clarifyVoya300(a, ui.online),
    ]);
  const topFaq: [string, string] = [px.com_faq1_q, px.com_faq1_a];
  return [topFaq, ...filtered].slice(0, 6).map(([q, a]) => ({
    question: sanitizeText(q, locale, true),
    answer: sanitizeText(a, locale, true),
  }));
}

function renderPiazzaCavourComoGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-122:${locale}`;
  const hit = BATCH_20261123_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261123_LEX[locale] || GSC_BATCH_20261123_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const px = GSC_BATCH_20261209_S1_POTENZIA_LEX[locale] || GSC_BATCH_20261209_S1_POTENZIA_LEX.en;
  const tp = TERME_PILLAR_35[locale] || TERME_PILLAR_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const l = tp.labels;

  const farinamiUrl = capodannoEventPath('capodanno-farinami-garden-sesto-san-giovanni', locale);
  const carlsbergUrl = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const cavourUrl = capodannoEventPath('capodanno-piazza-cavour-como-fuochi-lago', locale);
  const barchettaUrl = capodannoEventPath('capodanno-hotel-barchetta-excelsior-como', locale);
  const terminusUrl = capodannoEventPath('capodanno-albergo-terminus-como', locale);
  const palaceComoUrl = capodannoEventPath('capodanno-palace-hotel-como', locale);
  const crocieraUrl = capodannoEventPath('capodanno-crociera-lago-di-como-garda-maggiore', locale);
  const sirmioneUrl = capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale);
  const qcMiUrl = capodannoEventPath('capodanno-qc-terme-milano-porta-romana', locale);
  const qcSpUrl = capodannoEventPath('capodanno-qc-terme-san-pellegrino', locale);
  const qcBoUrl = capodannoEventPath('capodanno-qc-terme-bormio-bagni-nuovi-vecchi', locale);
  const justMeGardaUrl = capodannoEventPath('capodanno-justme-garda-lake', locale);
  const voyaUrl = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const justMeMiUrl = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const pinetaUrl = capodannoEventPath('capodanno-pineta-milano', locale);
  const termeGuideUrl = guideUrl('g-117', locale);
  const bormioGuideUrl = guideUrl('g-120', locale);
  const clubGuideUrl = guideUrl('g-118', locale);

  const comoMatrix = makeTable(
    [l.thSpa, l.thProvince, l.thStatus, l.thOfficialRate, l.thIncluded, l.thLink],
    [
      [px.rowCavourName, px.rowCavourProv, l.statusConfirmed, '0 EUR', px.rowCavourIncl, linkTag(cavourUrl, l.bookAction, locale, true)],
      ['Hotel Barchetta Excelsior Como', 'Como (CO) · Piazza Cavour 1 (20:30 - 00:30)', l.statusConfirmed, `175 EUR (${ui.kids512} 87,50 EUR)`, l.rowBarchettaIncl, linkTag(barchettaUrl, l.bookAction, locale, true)],
      ['Albergo Terminus · Bar delle Terme', 'Como (CO) · Lungo Lario Trieste 14 (20:00 - 01:30)', l.statusConfirmed, '240 EUR', l.rowTerminusIncl, linkTag(terminusUrl, l.bookAction, locale, true)],
      ['Palace Hotel Como', 'Como (CO) · Lungo Lario Trieste 16', l.statusSoldOut, l.soldOutLabel, l.rowPalaceIncl, linkTag(palaceComoUrl, l.soldOutLabel, locale, true)],
      [px.rowCrocieraName, px.rowCrocieraProv, l.statusConfirmed, px.rowCrocieraRate, px.rowCrocieraIncl, linkTag(crocieraUrl, l.bookAction, locale, true)],
      ['Terme di Sirmione · Aquaria Thermal', px.rowSirmioneProv, l.statusConfirmed, '198 EUR', l.rowSirmioneIncl, linkTag(sirmioneUrl, l.bookAction, locale, true)],
      ['QC Terme (Milano / S. Pellegrino / Bormio)', px.rowQcProv, l.statusTba, l.tbaLabel, l.rowQcMiIncl, linkTag(qcMiUrl, l.waitlistAction, locale, true)],
      ['Voya Rooftop Milano (20° Piano)', px.rowVoyaProv, l.statusPartner, `300 → 360 EUR · u11 100 → 120 EUR (${ui.online})`, l.rowVoyaIncl, linkTag(voyaUrl, l.bookAction, locale, true)],
      ['Farinami Garden · Sesto San Giovanni', 'Sesto San Giovanni (MI) · Via Nino Bixio 1 (M1 Sesto Rondò)', l.statusConfirmed, `120 EUR (${ui.listPriceLabel}) · 144 EUR (${ui.online})`, px.rowFarinamiIncl, linkTag(farinamiUrl, px.farinamiAnc, locale, true)],
    ],
    true,
    locale,
    true,
  );

  const maggioreComoFarinami2027Table = makeTable(
    [l.thSpa, px.thT2Zone, px.thT2Formula, px.thT2Price, l.thLink],
    [
      [
        'Farinami Garden Sesto San Giovanni',
        'Via Nino Bixio 1, Sesto San Giovanni (MI) · M1 Sesto Rondò',
        px.t2FarinamiFormula,
        `120 EUR (${ui.listPriceLabel}) · 144 EUR (${ui.online})`,
        linkTag(farinamiUrl, px.farinamiAnc, locale, true),
      ],
      [
        px.t2MaggioreName,
        px.t2MaggioreLoc,
        px.t2MaggioreFormula,
        px.rowCrocieraRate,
        linkTag(crocieraUrl, l.bookAction, locale, true),
      ],
      [
        'Como · Hotel Barchetta & Albergo Terminus',
        'Piazza Cavour 1 & Lungo Lario Trieste 14, Como',
        px.t2ComoFormula,
        `175 EUR (${ui.kids512} 87,50) · 240 EUR`,
        linkTag(barchettaUrl, l.bookAction, locale, true),
      ],
      [
        'Carlsberg ØL Milano',
        'Bastioni di Porta Nuova 9, Milano (M2 Garibaldi/Moscova)',
        px.t2CarlsbergFormula,
        `75 → 90 EUR · ${ui.kidsU12} 40 → 48 EUR (${ui.online})`,
        linkTag(carlsbergUrl, l.bookAction, locale, true),
      ],
      [
        'Voya Rooftop Milano (20° Piano · 85 m)',
        'Viale Achille Papa 30, Milano (A8/A9 Portello)',
        px.t2VoyaFormula,
        `300 → 360 EUR · u11 100 → 120 EUR (${ui.online})`,
        linkTag(voyaUrl, l.bookAction, locale, true),
      ],
      [
        'Lago di Garda · Terme di Sirmione & JustMe Garda',
        'Sirmione & Lonato del Garda (BS)',
        px.t2GardaFormula,
        `Sirmione 198 EUR · JustMe 25/70/130 → 30/84/156 EUR`,
        linkTag(sirmioneUrl, l.bookAction, locale, true),
      ],
    ],
    true,
    locale,
    true,
  );

  const schedTable = makeTable(
    [l.thTime, l.thActivity, l.thNotes],
    tp.sirmione.scheduleRows,
    false,
    locale,
    true,
  );

  const s1 = `<h3>Piazza Cavour Como & Lungo Lario Trieste · ${escapeHtml(lx.nye, locale, true)}</h3>
<p>${escapeHtml(lx.com_lead, locale, true)} ${escapeHtml(px.com_p1_pre, locale, true)} ${linkTag(farinamiUrl, px.farinamiAnc, locale, true)} ${escapeHtml(px.com_p1_post, locale, true)}</p>
<p>${escapeHtml(tp.como.overview, locale, true)} ${escapeHtml(tp.como.barchetta, locale, true)} ${escapeHtml(tp.como.terminus, locale, true)}</p>
<h3>${escapeHtml(tp.h3[9], locale, true)}</h3>
${comoMatrix}
<h3>${escapeHtml(px.com_add_h3, locale, true)}</h3>
<p>${escapeHtml(px.com_add_p_pre, locale, true)} ${linkTag(farinamiUrl, px.farinamiAnc, locale, true)} ${escapeHtml(px.com_add_p_post, locale, true)}</p>
${maggioreComoFarinami2027Table}
<h3>${escapeHtml(tp.h3[10], locale, true)}</h3>
<p>${escapeHtml(tp.como.palaceNote, locale, true)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${tp.como.highlights.map((h) => `<li>${escapeHtml(h, locale, true)}</li>`).join('\n')}
</ul>
<p>${linkTag(farinamiUrl, px.farinamiAnc, locale, true)} · ${linkTag(cavourUrl, px.ancCavour, locale, true)} · ${linkTag(barchettaUrl, tp.como.barchettaCta, locale, true)} · ${linkTag(terminusUrl, tp.como.terminusCta, locale, true)}.</p>`;

  const s2 = `<h3>${escapeHtml(tp.h3[0], locale, true)}</h3>
<p>${escapeHtml(tp.intro[0], locale, true)} ${escapeHtml(tp.intro[1], locale, true)}</p>
<p>${escapeHtml(tp.sirmione.overview, locale, true)} ${escapeHtml(tp.sirmione.packageDetail, locale, true)}</p>
<h3>${escapeHtml(tp.h3[1], locale, true)}</h3>
${schedTable}
<ul class="list-disc pl-6 space-y-2 my-4">
${tp.sirmione.inclusions.map((inc) => `<li>${escapeHtml(inc, locale, true)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(tp.h3[2], locale, true)}</h3>
<p>${escapeHtml(tp.sirmione.ritualsNote, locale, true)} ${escapeHtml(tp.sirmione.etiquetteNote, locale, true)}</p>
<p>${linkTag(sirmioneUrl, tp.sirmione.ctaLabel, locale, true)} · ${linkTag(termeGuideUrl, px.ancSirmione, locale, true)} · ${linkTag(bormioGuideUrl, px.ancBormio, locale, true)}.</p>`;

  const s3 = `<h3>${escapeHtml(tp.h3[3], locale, true)}</h3>
<p>${escapeHtml(tp.qcTerme.waitlistPolicy, locale, true)} ${escapeHtml(tp.qcTerme.milano, locale, true)} ${escapeHtml(tp.qcTerme.sanPellegrino, locale, true)}</p>
<h3>${escapeHtml(tp.h3[4], locale, true)}</h3>
<p>${escapeHtml(tp.qcTerme.bormio, locale, true)}</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${tp.qcTerme.waitlistProtocol.map((st) => `<li>${escapeHtml(st, locale, true)}</li>`).join('\n')}
</ol>
<h3>${escapeHtml(tp.h3[6], locale, true)}</h3>
<p>${escapeHtml(tp.garda.pairingLogic, locale, true)} ${escapeHtml(tp.garda.justMeDetail, locale, true)}</p>
<p>${linkTag(qcMiUrl, tp.qcTerme.milanoCta, locale, true)} · ${linkTag(qcSpUrl, tp.qcTerme.sanPellegrinoCta, locale, true)} · ${linkTag(qcBoUrl, tp.qcTerme.bormioCta, locale, true)} · ${linkTag(justMeGardaUrl, tp.garda.ctaLabel, locale, true)}.</p>`;

  const voyaS4Clean = `${clarifyVoya300(tp.milanAlts.voya, ui.online)} ${ui.voyaS3Note}`;
  const milanHighlightsClean = tp.milanAlts.highlights.map((h) =>
    /zero\s+agency\s+surcharge/i.test(h) ? ui.s6FeeProtocol : h,
  );
  const s4 = `<h3>${escapeHtml(tp.h3[12], locale, true)}</h3>
<p>${escapeHtml(tp.milanAlts.overview, locale, true)} ${escapeHtml(voyaS4Clean, locale, true)}</p>
<h3>${escapeHtml(tp.h3[13], locale, true)}</h3>
<p>${escapeHtml(tp.milanAlts.justMePineta, locale, true)} ${escapeHtml(px.com_s4_farinami_carlsberg, locale, true)}</p>
<h3>${escapeHtml(tp.h3[14], locale, true)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${milanHighlightsClean.map((h) => `<li>${escapeHtml(h, locale, true)}</li>`).join('\n')}
</ul>
<p>${linkTag(farinamiUrl, px.farinamiAnc, locale, true)} · ${linkTag(carlsbergUrl, px.ancCarlsberg, locale, true)} · ${linkTag(voyaUrl, tp.milanAlts.voyaCta, locale, true)} · ${linkTag(justMeMiUrl, tp.milanAlts.justMeCta, locale, true)} · ${linkTag(pinetaUrl, tp.milanAlts.pinetaCta, locale, true)} · ${linkTag(clubGuideUrl, tp.milanAlts.clubGuideCta, locale, true)}.</p>`;

  const dressClean = cp.doorPolicyAndClosed.dressCodeDetail.replace(/(?:Il\s+)?Gattopardo(?:\s*,\s*|\s*،\s*|\s+و\s*)/gi, '');
  const s5 = `<h3>${escapeHtml(cp.h3[12], locale, true)}</h3>
<p>${escapeHtml(dressClean, locale, true)}</p>
<h3>${escapeHtml(cp.h3[13], locale, true)}</h3>
<p>${escapeHtml(cp.doorPolicyAndClosed.allMaleBottleDetail, locale, true)}</p>
<h3>${escapeHtml(cp.h3[14], locale, true)}</h3>
<p>${escapeHtml(cp.doorPolicyAndClosed.closedAlertDetail, locale, true)}</p>
${buildClosedVenuesHtmlS3(locale)}`;

  const tableLeadClean = cp.overview.tableLead.replace(/,\s*Il Gattopardo/gi, '');
  const s6 = `<h3>${escapeHtml(tp.h3[15], locale, true)}</h3>
<p>${escapeHtml(tp.logistics.bookingProtocol, locale, true)} ${escapeHtml(ui.s6FeeProtocol, locale, true)}</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${tp.logistics.bookingSteps.map((st) => `<li>${escapeHtml(st, locale, true)}</li>`).join('\n')}
</ol>
<h3>${escapeHtml(tp.h3[16], locale, true)}</h3>
<p>${escapeHtml(tp.logistics.transitComoValtellina, locale, true)} ${escapeHtml(tp.logistics.transitSirmione, locale, true)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${tp.sirmione.packingList.map((pk) => `<li>${escapeHtml(pk, locale, true)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(tp.h3[17], locale, true)}</h3>
<p>${escapeHtml(tp.logistics.hubLinkNote, locale, true)} ${escapeHtml(tableLeadClean, locale, true)}</p>
${buildActivePartnerMatrixHtmlS3(locale)}
<p>${linkTag(farinamiUrl, px.farinamiAnc, locale, true)} · ${linkTag(capodannoPath(locale), tp.logistics.categoryCta, locale, true)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(tp.logistics.whatsappCta, locale, true)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;

  const out: RenderedGuide = {
    title: sanitizeText(lx.com_title, locale, true),
    excerpt: sanitizeText(lx.com_exc, locale, true),
    sections: [
      { heading: sanitizeText(tp.h2[3], locale, true), content: s1 },
      { heading: sanitizeText(tp.h2[0], locale, true), content: s2 },
      { heading: sanitizeText(tp.h2[1], locale, true), content: s3 },
      { heading: sanitizeText(tp.h2[4], locale, true), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale, true), content: s5 },
      { heading: sanitizeText(tp.h2[5], locale, true), content: s6 },
    ],
    faqs: composeG122Faqs(tp.faqs, locale),
  };
  BATCH_20261123_CACHE.set(ck, out);
  return out;
}

// ─── 4. g-123: CAPODANNO VARESE SHED CLUB & PALACE GRAND HOTEL 2027 ─────────────
function renderVareseShedPalaceGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-123:${locale}`;
  const hit = BATCH_20261123_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261123_LEX[locale] || GSC_BATCH_20261123_LEX.en;
  const lx22 = GSC_BATCH_20261122_LEX[locale] || GSC_BATCH_20261122_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tp = TERME_PILLAR_35[locale] || TERME_PILLAR_35.en;
  const tl = cp.tableLabels;

  const vareseStatusUrl = capodannoEventPath('capodanno-varese-shed-club-palace-grand-hotel', locale);
  const palaceVareseUrl = capodannoEventPath('capodanno-varese-shed-club-palace-grand-hotel', locale);
  const piazzaVareseUrl = capodannoEventPath('capodanno-piazza-varese-pavia-cremona', locale);
  const barchettaUrl = capodannoEventPath('capodanno-hotel-barchetta-excelsior-como', locale);
  const terminusUrl = capodannoEventPath('capodanno-albergo-terminus-como', locale);
  const voyaNye = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const gattoNye = capodannoEventPath('capodanno-il-gattopardo-milano', locale);
  const justMeNye = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const fiftyFiveNye = capodannoEventPath('capodanno-55-milano', locale);
  const pinetaNye = capodannoEventPath('capodanno-pineta-milano', locale);
  const gateNye = capodannoEventPath('capodanno-gate-milano', locale);
  const piazzaGuide = guideUrl('g-121', locale);
  const comoGuide = guideUrl('g-122', locale);
  const gattoGuide = guideUrl('g-30', locale);

  const vareseStatusTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thNye2027, tl.thStatus],
    [
      ['Palace Grand Hotel Varese', 'Via Luciano Manara 11, Varese (Colle Campigli)', 'Closed for Major Restoration until May 2027', '0 EUR (Closed)', linkTag(palaceVareseUrl, tl.statusClosed)],
      ['Shed Club Busto Arsizio', 'Busto Arsizio (VA) · A8 Castellanza / Busto', 'Dinner Show & Clubbing Program Pending', 'TBA (WhatsApp Waitlist)', linkTag(vareseStatusUrl, tl.statusTba)],
      ['Piazza Varese Countdown', 'Centro Storico Varese (21:00 - 02:30)', 'Free Public Outdoor Midnight Countdown', '0 EUR (Free Entry)', linkTag(piazzaVareseUrl, tl.statusConfirmed)],
      ['Hotel Barchetta Excelsior Como', 'Piazza Cavour 1, Como (30 min A8/A9)', '5-Course DOCG Gala + Lake Fireworks', '175 EUR Confirmed', linkTag(barchettaUrl, tl.statusConfirmed)],
      ['Albergo Terminus Como', 'Lungo Lario Trieste 14, Como', 'Liberty Palace Tasting Gala + Terrace', '240 EUR Confirmed', linkTag(terminusUrl, tl.statusConfirmed)],
      ['Voya Rooftop Milano (20° Piano)', 'Viale Achille Papa 30 (First A8 Exit Portello)', 'Skyline Gala & Open-Bar Clubbing', '300 EUR Partner', linkTag(voyaNye, tl.statusConfirmed)],
      ['Il Gattopardo Milano', 'Via Piero della Francesca 47 (Sempione)', 'Deconsecrated Church VIP Bottle Tables', '600 EUR / pax Partner', linkTag(gattoNye, tl.statusConfirmed)],
      ['Just Me Milano (ex Just Cavalli)', 'Parco Sempione · Torre Branca', 'Great Gatsby Gala & VIP Clubbing', '80 / 300 EUR · VIP 600-5.000 EUR', linkTag(justMeNye, tl.statusConfirmed)],
      ['55 Milano (Sempione Loft)', 'Via Piero della Francesca 55', 'Royal Buffet, Dinner & Revival Club', '30 - 160 EUR · VIP 200-350 EUR', linkTag(fiftyFiveNye, tl.statusConfirmed)],
    ],
    true,
  );

  const tierTable = makeTable(
    [tl.thFormula, tl.thWeeklyRef, tl.thNye2027, tl.thDressCode],
    cp.gattopardoCitylife.tierRows,
  );

  const s1 = `<h3>Varese & Busto Arsizio · Palace Grand Hotel & Shed Club 2027</h3>
<p>${escapeHtml(lx.var_lead)}</p>
<p>${escapeHtml(cp.intro[0])} ${escapeHtml(cp.intro[1])}</p>
<h3>${escapeHtml(cp.h3[0])}</h3>
${vareseStatusTable}
<h3>${escapeHtml(cp.h3[1])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.overview.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('\n')}
</ul>
<p>${linkTag(vareseStatusUrl, 'Varese & Shed Club Status')} · ${linkTag(palaceVareseUrl, 'Palace Grand Hotel Notice')} · ${linkTag(piazzaGuide, lx.piazze_disp)}.</p>`;

  const s2 = `<h3>Lake Como Liberty & Waterfront Galas (30 Min from Varese via A9)</h3>
<p>${escapeHtml(tp.como.overview)} ${escapeHtml(tp.como.barchetta)} ${escapeHtml(tp.como.terminus)}</p>
<h3>${escapeHtml(tp.h3[10])}</h3>
<p>${escapeHtml(tp.como.palaceNote)}</p>
<h3>${escapeHtml(tp.h3[11])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${tp.como.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('\n')}
</ul>
<p>${linkTag(comoGuide, 'Como Piazza Cavour 2027')} · ${linkTag(barchettaUrl, tp.como.barchettaCta)} · ${linkTag(terminusUrl, tp.como.terminusCta)}.</p>`;

  const s3 = `<h3>Direct A8 Autostrada dei Laghi Arrival: Portello, CityLife & Sempione</h3>
<p>${escapeHtml(cp.gattopardoCitylife.voyaDetail)} ${escapeHtml(cp.gattopardoCitylife.gattopardoDetail)}</p>
<h3>${escapeHtml(cp.h3[7])}</h3>
<p>${escapeHtml(cp.sempioneBreraComo.justMeLead)} ${escapeHtml(lx22.winter_rep || cp.gattopardoCitylife.fiftyFiveRepvblicDetail)}</p>
<h3>${escapeHtml(cp.h3[8])}</h3>
${tierTable}
<p>${linkTag(voyaNye, 'Voya Rooftop 300 EUR')} · ${linkTag(gattoGuide, 'Il Gattopardo Milano')} · ${linkTag(justMeNye, 'Just Me NYE 2027')} · ${linkTag(fiftyFiveNye, '55 Milano')} · ${linkTag(pinetaNye, 'Pineta Milano')}.</p>`;

  const s4 = `<h3>${escapeHtml(cp.h3[4])}</h3>
<p>${escapeHtml(cp.sempioneBreraComo.corsoComoLead)} ${escapeHtml(cp.reggaetonNavigliSanSiro.gateAriaDetail)} ${escapeHtml(lx22.winter_aria || '')}</p>
<h3>${escapeHtml(cp.h3[10])}</h3>
<p>${escapeHtml(cp.reggaetonNavigliSanSiro.navigliEastDetail)} ${escapeHtml(cp.reggaetonNavigliSanSiro.gardaTomDetail)}</p>
<h3>${escapeHtml(cp.h3[5])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.sempioneBreraComo.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n')}
</ul>
<p>${linkTag(gateNye, 'Gate Milano PERREO XL')} · ${linkTag(guideUrl('g-119', locale), lx22.reg_short)}.</p>`;

  const s5 = `<h3>${escapeHtml(cp.h3[12])}</h3>
<p>${escapeHtml(cp.doorPolicyAndClosed.dressCodeDetail)}</p>
<h3>${escapeHtml(cp.h3[13])}</h3>
<p>${escapeHtml(cp.doorPolicyAndClosed.allMaleBottleDetail)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.doorPolicyAndClosed.checklist.map((c) => `<li>${escapeHtml(c)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(cp.h3[14])}</h3>
<p>${escapeHtml(cp.doorPolicyAndClosed.closedAlertDetail)}</p>
${buildClosedVenuesHtml(locale)}`;

  const s6 = `<h3>${escapeHtml(cp.h3[15])}</h3>
<p>${escapeHtml(cp.conciergeAndTransit.conciergeDetail)}</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${cp.conciergeAndTransit.steps.map((st) => `<li>${escapeHtml(st)}</li>`).join('\n')}
</ol>
<h3>${escapeHtml(cp.h3[16])}</h3>
<p>${escapeHtml(cp.conciergeAndTransit.metroParkingDetail)}</p>
<h3>${escapeHtml(cp.h3[17])}</h3>
<p>${escapeHtml(cp.conciergeAndTransit.termeCrossLink)} ${escapeHtml(cp.overview.tableLead)}</p>
${buildPartner18MatrixHtml(locale)}
<p>${linkTag(capodannoPath(locale), cp.conciergeAndTransit.nyeHubCta)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;

  const out: RenderedGuide = {
    title: sanitizeText(lx.var_title),
    excerpt: sanitizeText(lx.var_exc),
    sections: [
      { heading: sanitizeText(`1. Varese & Busto Arsizio · Shed Club & Palace 2027`), content: s1 },
      { heading: sanitizeText(tp.h2[3]), content: s2 },
      { heading: sanitizeText(cp.h2[2]), content: s3 },
      { heading: sanitizeText(cp.h2[1]), content: s4 },
      { heading: sanitizeText(cp.h2[4]), content: s5 },
      { heading: sanitizeText(cp.h2[5]), content: s6 },
    ],
    faqs: cp.faqs.slice(0, 6).map(([q, a]) => ({ question: sanitizeText(q), answer: sanitizeText(a) })),
  };
  BATCH_20261123_CACHE.set(ck, out);
  return out;
}

// ─── 5. g-124: CAPODANNO MANTOVA MASCARA ALL MUSIC, SALA VANITA & MILANO 2027 ──
function renderMantovaMascaraVanitaGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-124:${locale}`;
  const hit = BATCH_20261123_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261123_LEX[locale] || GSC_BATCH_20261123_LEX.en;
  const lx22 = GSC_BATCH_20261122_LEX[locale] || GSC_BATCH_20261122_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tp = TERME_PILLAR_35[locale] || TERME_PILLAR_35.en;
  const tl = cp.tableLabels;

  const mascaraUrl = capodannoEventPath('capodanno-mantova-mascara-all-music-vanita', locale);
  const sordelloUrl = capodannoEventPath('capodanno-piazza-sordello-mantova-fuochi-laghi', locale);
  const sirmioneUrl = capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale);
  const justMeGardaUrl = capodannoEventPath('capodanno-justme-garda-lake', locale);
  const cocoGardaUrl = capodannoEventPath('capodanno-lago-di-garda-sesto-senso-coco-beach', locale);
  const fenaroliUrl = capodannoEventPath('capodanno-in-villa-borromeo-fenaroli-reale', locale);
  // evento Circus/Art Club ritirato con 308: il link va alla scheda del Circus, che mostra la nota «chiuso»
  const bresciaClosedUrl = clubUrl('circus-beatclub-brescia', locale);
  const gateNye = capodannoEventPath('capodanno-gate-milano', locale);
  const pinetaNye = capodannoEventPath('capodanno-pineta-milano', locale);
  const justMeNye = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const pelledocaNye = capodannoEventPath('capodanno-pelledoca-milano', locale);
  const regGuide = guideUrl('g-119', locale);
  const termeGuide = guideUrl('g-117', locale);
  const clubGuide = guideUrl('g-118', locale);

  const mascaraTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thNye2027, tl.thDressCode],
    [
      ['Mascara · Gran Cenone + Live Show Sara Alice', 'Viale della Favorita 17, Mantova (Reserved Table)', '95 EUR (1 Drink + Coat Check)', tl.dressEveningElegance],
      ['Mascara · Pizza Menu + Live Show Sara Alice', 'Reserved Table in Chosen Room (20:00 - 05:00)', '75 EUR (1 Drink + Coat Check)', tl.dressSmartChic],
      ['Mascara · Gran Buffet + Reserved Table', 'Buffet + Bubbly + Panettone + 1 Drink + Coat Check', '50 EUR Confirmed', tl.dressSmartChic],
      ['Mascara · Walk-In Entry (Before 23:00)', 'Buffet + Midnight Sparkling Toast', '35 EUR Walk-In', tl.dressSmartChic],
      ['Mascara · Walk-In Entry (After 23:00 / After 00:00)', 'Panettone + Bubbly (25 EUR) / 1 Drink (20 EUR)', '25 EUR / 20 EUR', tl.dressSmartChic],
      ['4 Open Music Rooms · Sala Vanità (Besame)', 'Sala Live (I Rodigini) · Sala Diva (70-2000) · Sala Lemon (Latin)', '20:00 - 05:00 Multi-Room', tl.dressSmartChic],
      ['Piazza Sordello Mantova & Lakeside Fireworks', 'Centro Storico Mantova (21:00 - 02:30)', '0 EUR (Free Public Square)', tl.dressSmartChic],
    ],
  );

  const gardaMilanBridgeTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thNye2027, tl.thStatus],
    [
      ['Mascara All Music (4 Rooms + Sala Vanità)', 'Mantova (MN) · Viale della Favorita 17', 'Live, Revival, Besame Urban & Latin', '20-35 / 50 / 75 / 95 EUR', linkTag(mascaraUrl, tl.statusConfirmed)],
      ['Terme di Sirmione · Aquaria Thermal', 'Sirmione (BS) · 40 min from Mantova', 'Thermal Pools until 03:00 + DJ Set', '198 EUR Confirmed', linkTag(sirmioneUrl, tl.statusConfirmed)],
      ['JustMe Garda Lake (Official Partner)', 'Lonato del Garda (BS) · Via Lavagnone 13', 'Resort Gala Dinner & Clubbing', tl.gardaRates, linkTag(justMeGardaUrl, tl.statusConfirmed)],
      ['Coco Beach Club Lago di Garda', 'Lonato del Garda (BS)', 'Dinner Show & Mainroom Party', '15 - 25 EUR · Dinner 120-150 EUR', linkTag(cocoGardaUrl, tl.statusConfirmed)],
      ['Villa Fenaroli Palace Hotel', 'Rezzato (BS) · Franciacorta Corridor', 'Period Villa Gala Dinner + DJ Set', '100 EUR (50 EUR Kids 3-10y)', linkTag(fenaroliUrl, tl.statusConfirmed)],
      ['Circus Beatclub Brescia', 'Brescia (BS) · Official Status', 'Closed on December 31, 2026', '0 EUR (Closed)', linkTag(bresciaClosedUrl, tl.statusClosed)],
      ['Gate Milano · PERREO XL', 'Isola / Scalo Farini, Milano', 'Reggaeton, Dembow & Urban Arena', tl.gateRates, linkTag(gateNye, 'WhatsApp +39 351 912 7047')],
      ['Pineta Milano & Pelledoca Milano', 'Garibaldi & Forlanini, Milano', 'Singing Dinner Show & Multi-Genre', '40 - 160 EUR · VIP 300-1.500 EUR', linkTag(pinetaNye, tl.statusConfirmed)],
    ],
    true,
  );

  const s1 = `<h3>Mascara All Music Mantova · 4 Rooms & Sala Vanità (${escapeHtml(lx.nye)})</h3>
<p>${escapeHtml(lx.man_lead)}</p>
<p>${escapeHtml(cp.intro[0])} ${escapeHtml(cp.intro[1])}</p>
<h3>${escapeHtml(cp.h3[0])}</h3>
${mascaraTable}
<h3>${escapeHtml(cp.h3[1])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.reggaetonNavigliSanSiro.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n')}
</ul>
<p>${linkTag(mascaraUrl, 'Mascara All Music Mantova 2027')} · ${linkTag(sordelloUrl, 'Piazza Sordello Mantova 0 EUR')} · ${linkTag(regGuide, lx22.reg_short)}.</p>`;

  const s2 = `<h3>Mantova, Lake Garda & Brescia Corridor (35-45 Min via A22 / A4)</h3>
<p>${escapeHtml(tp.sirmione.overview)} ${escapeHtml(tp.garda.pairingLogic)} ${escapeHtml(tp.garda.justMeDetail)}</p>
<h3>${escapeHtml(tp.h3[7])}</h3>
${gardaMilanBridgeTable}
<h3>${escapeHtml(tp.h3[8])}</h3>
<p>${escapeHtml(tp.garda.transferNote)}</p>
<p>${linkTag(sirmioneUrl, tp.sirmione.ctaLabel)} · ${linkTag(justMeGardaUrl, tp.garda.ctaLabel)} · ${linkTag(termeGuide, 'Terme & Lago di Garda 2027')}.</p>`;

  const s3 = `<h3>${escapeHtml(cp.h3[3])}</h3>
<p>${escapeHtml(cp.sempioneBreraComo.justMeLead)} ${escapeHtml(cp.sempioneBreraComo.pinetaClubLead)}</p>
<h3>${escapeHtml(cp.h3[4])}</h3>
<p>${escapeHtml(cp.sempioneBreraComo.corsoComoLead)} ${escapeHtml(lx22.winter_rep || cp.gattopardoCitylife.fiftyFiveRepvblicDetail)}</p>
<h3>${escapeHtml(cp.h3[5])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.sempioneBreraComo.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n')}
</ul>
<p>${linkTag(justMeNye, 'Just Me Milano')} · ${linkTag(pinetaNye, 'Pineta Milano')} · ${linkTag(pelledocaNye, 'Pelledoca Milano')} · ${linkTag(gateNye, 'Gate Milano')}.</p>`;

  const s4 = `<h3>${escapeHtml(cp.h3[6])}</h3>
<p>${escapeHtml(cp.gattopardoCitylife.gattopardoDetail)} ${escapeHtml(cp.gattopardoCitylife.voyaDetail)}</p>
<h3>${escapeHtml(cp.h3[9])}</h3>
<p>${escapeHtml(cp.reggaetonNavigliSanSiro.navigliEastDetail)} ${escapeHtml(lx22.winter_aria || cp.reggaetonNavigliSanSiro.gateAriaDetail)}</p>
<h3>${escapeHtml(cp.h3[11])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.overview.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('\n')}
</ul>`;

  const s5 = `<h3>${escapeHtml(cp.h3[12])}</h3>
<p>${escapeHtml(cp.doorPolicyAndClosed.dressCodeDetail)}</p>
<h3>${escapeHtml(cp.h3[13])}</h3>
<p>${escapeHtml(cp.doorPolicyAndClosed.allMaleBottleDetail)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.doorPolicyAndClosed.checklist.map((c) => `<li>${escapeHtml(c)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(cp.h3[14])}</h3>
<p>${escapeHtml(cp.doorPolicyAndClosed.closedAlertDetail)}</p>
${buildClosedVenuesHtml(locale)}`;

  const s6 = `<h3>${escapeHtml(cp.h3[15])}</h3>
<p>${escapeHtml(cp.conciergeAndTransit.conciergeDetail)}</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${cp.conciergeAndTransit.steps.map((st) => `<li>${escapeHtml(st)}</li>`).join('\n')}
</ol>
<h3>${escapeHtml(cp.h3[16])}</h3>
<p>${escapeHtml(cp.conciergeAndTransit.metroParkingDetail)}</p>
<h3>${escapeHtml(cp.h3[17])}</h3>
<p>${escapeHtml(cp.conciergeAndTransit.termeCrossLink)} ${escapeHtml(cp.overview.tableLead)}</p>
${buildPartner18MatrixHtml(locale)}
<p>${linkTag(clubGuide, lx22.cal_short)} · ${linkTag(capodannoPath(locale), cp.conciergeAndTransit.nyeHubCta)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;

  const out: RenderedGuide = {
    title: sanitizeText(lx.man_title),
    excerpt: sanitizeText(lx.man_exc),
    sections: [
      { heading: sanitizeText(`1. Mascara All Music Mantova · 4 Rooms & Sala Vanità`), content: s1 },
      { heading: sanitizeText(tp.h2[2]), content: s2 },
      { heading: sanitizeText(cp.h2[1]), content: s3 },
      { heading: sanitizeText(cp.h2[2]), content: s4 },
      { heading: sanitizeText(cp.h2[4]), content: s5 },
      { heading: sanitizeText(cp.h2[5]), content: s6 },
    ],
    faqs: cp.faqs.slice(0, 6).map(([q, a]) => ({ question: sanitizeText(q), answer: sanitizeText(a) })),
  };
  BATCH_20261123_CACHE.set(ck, out);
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
    dateModified: id === 'g-122' ? '2026-12-09' : id === 'g-121' ? '2026-12-08' : '2026-11-23',
    image: heroImage,
  };
}

export function applyGscGuidesBatch20261123(guidesList: Guide[]): void {
  // 1. Potenzia in-place g-30 (Il Gattopardo Milano) preservando tutti i suoi 35 slug canonici
  const idx30 = guidesList.findIndex((g) => g.id === 'g-30');
  if (idx30 !== -1) {
    const existing = guidesList[idx30];
    const fallbackMap = GUIDE_100_SLUGS_MAP['g-30'];
    const mergedSlugs = { ...(fallbackMap || {}), ...(existing.slugs || {}) } as Record<LocaleCode, string>;
    guidesList[idx30] = buildLazyGuide(
      'g-30',
      mergedSlugs,
      renderGattopardoGuide,
      [MusicGenre.HOUSE, MusicGenre.COMMERCIAL],
      '/images/guides-editorial/gattopardo-nave.webp',
      existing.datePublished || '2026-10-01',
    );
  }

  // 2. Aggiungi le 4 nuove guide Pillar g-121, g-122, g-123, g-124 se non gia presenti
  const newGuides: Array<{
    id: string;
    renderer: (loc: LocaleCode) => RenderedGuide;
    genres: MusicGenre[];
    hero: string;
  }> = [
    {
      id: 'g-121',
      renderer: renderPiazzaVaresePaviaCremonaGuide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE],
      hero: '/images/guides-editorial/bischeri-gala.webp',
    },
    {
      id: 'g-122',
      renderer: renderPiazzaCavourComoGuide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE],
      hero: '/images/guides-editorial/palace-como-fireworks.webp',
    },
    {
      id: 'g-123',
      renderer: renderVareseShedPalaceGuide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL],
      hero: '/images/guides-editorial/terme-villa-gala.webp',
    },
    {
      id: 'g-124',
      renderer: renderMantovaMascaraVanitaGuide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.REGGAETON, MusicGenre.HOUSE],
      hero: '/images/guides-editorial/aria-dancefloor.webp',
    },
  ];

  for (const ng of newGuides) {
    if (!guidesList.some((g) => g.id === ng.id)) {
      guidesList.push(
        buildLazyGuide(
          ng.id,
          GUIDE_100_SLUGS_MAP[ng.id] as Record<LocaleCode, string>,
          ng.renderer,
          ng.genres,
          ng.hero,
          '2026-11-23',
        ),
      );
    }
  }
}
