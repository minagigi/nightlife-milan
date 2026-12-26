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
import { REGGAETON_35_PACKS } from './i18n/reggaetonSeo35';
import { GSC_BATCH_20261122_LEX } from './i18n/pillarGuides20261122';
import { GSC_BATCH_20261206_S3_UI_35 } from './i18n/pillarGuides20261206S3';
import { GSC_BATCH_20261208_S1_POTENZIA_LEX } from './i18n/pillarGuides20261208S1Potenzia';
import { capodannoCategoryPath, capodannoEventPath, capodannoPath } from './capodanno/routes';
import { getAstonMadisonCopy } from './astonMadison/content';
import { astonMadisonEventPath, madisonClubPath } from './astonMadison/paths';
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
    .replace(/[!\u00a1\uff01]/g, '.');
  if (locale === 'ro') {
    base = base
      .replace(/[şŞ]/g, (m) => (m === 'ş' ? 'ș' : 'Ș'))
      .replace(/[ţŢ]/g, (m) => (m === 'ţ' ? 'ț' : 'Ț'));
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

function clarifyVoya300(raw: string, onlineLabel: string): string {
  return (raw || '')
    .replace(/\(\s*300\s*(?:EUR|Euro|€)\s*\)/gi, `(300 → 360 EUR ${onlineLabel})`)
    .replace(
      /(?<![\d\u2013-])300\s*(?:EUR|Euro|€)(?!\s*(?:→|->|\(\s*360))/gi,
      `300 → 360 EUR (${onlineLabel})`,
    );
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

function linkTag(href: string, label: string, locale?: LocaleCode): string {
  return `<a href="${escapeHtml(href, locale)}" class="underline decoration-current/55 underline-offset-4 hover:opacity-75 transition-opacity">${escapeHtml(label, locale)}</a>`;
}

interface RenderedGuide {
  title: string;
  excerpt: string;
  sections: Array<{ heading: string; content: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

const BATCH_CACHE = new Map<string, RenderedGuide>();

export function getGsc20261122DisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  const lx = GSC_BATCH_20261122_LEX[locale] || GSC_BATCH_20261122_LEX.en;
  if (guideId === 'g-119') return sanitizeText(`Reggaeton ${lx.city}`, locale);
  if (guideId === 'g-120') return sanitizeText(`Bormio 2027`, locale);
  if (guideId === 'g-weekly-calendar') return sanitizeText(locale === 'it' ? 'Serate 7/7' : `${lx.city} 7/7`, locale);
  if (guideId === 'g-37') return 'Loolapaloosa 2027';
  if (guideId === 'g-38') return sanitizeText(`Bobino ${lx.city}`, locale);
  return null;
}

function makeTable(headers: string[], rows: string[][], rawLastCol = false, locale?: LocaleCode): string {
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
      linkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), 'JustMe Garda Lake (Lonato / Sirmione)', locale),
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
        `<tr><td class="font-semibold">${venueHtml}</td><td>${escapeHtml(district, locale)}</td><td>${escapeHtml(music, locale)}</td><td>${escapeHtml(dress, locale)}</td><td class="whitespace-nowrap">${escapeHtml(rates, locale)}</td><td class="font-semibold whitespace-nowrap">${escapeHtml(status, locale)}</td></tr>`,
    )
    .join('\n');
  return `<div class="taste-table-scroll"><table class="taste-data-table"><thead><tr><th>${escapeHtml(tl.thVenue, locale)}</th><th>${escapeHtml(tl.thDistrict, locale)}</th><th>${escapeHtml(tl.thMusic, locale)}</th><th>${escapeHtml(tl.thDressCode, locale)}</th><th>${escapeHtml(tl.thRates2027, locale)}</th><th>${escapeHtml(tl.thStatus, locale)}</th></tr></thead><tbody>\n${body}\n</tbody></table></div>`;
}

function buildClosedVenuesHtml(locale: LocaleCode, clarifyVoya = false): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const links = [
    clubUrl('fabrique-milano', locale) /* evento Capodanno ritirato: la scheda ha la nota «chiuso» */,
    clubUrl('ceresio-7-milano', locale),
  ];
  const body = cp.doorPolicyAndClosed.closedRows
    .map(([venue, status, alts], idx) => {
      const cleanAlts = clarifyVoya ? clarifyVoya300(alts, ui.online) : alts;
      return `<tr><td class="font-semibold">${linkTag(links[idx] || capodannoPath(locale), venue, locale)}</td><td>${escapeHtml(status, locale)}</td><td>${escapeHtml(cleanAlts, locale)}</td></tr>`;
    })
    .join('\n');
  return `<div class="taste-table-scroll"><table class="taste-data-table"><thead><tr><th>${escapeHtml(tl.thClosedVenue, locale)}</th><th>${escapeHtml(tl.thClosedStatus, locale)}</th><th>${escapeHtml(tl.thOpenAlt, locale)}</th></tr></thead><tbody>\n${body}\n</tbody></table></div>`;
}

// ─── 1. g-119: SERATE REGGAETON, DEMBOW & PERREO MILANO 2026/2027 ──────────────
function renderReggaetonGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-119:${locale}`;
  const hit = BATCH_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261122_LEX[locale] || GSC_BATCH_20261122_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const rp = REGGAETON_35_PACKS[locale] || REGGAETON_35_PACKS.en;
  const tl = cp.tableLabels;

  const gateNye = capodannoEventPath('capodanno-gate-milano', locale);
  const latinNye = capodannoCategoryPath('capodanno-latino-reggaeton-hiphop-milano', locale);
  const pinetaClub = clubUrl('pineta-milano', locale);
  const pinetaNye = capodannoEventPath('capodanno-pineta-milano', locale);
  const theClubUrl = clubUrl('the-club-milan', locale);
  const theClubNye = capodannoEventPath('capodanno-the-club-milano', locale);
  const tocqUrl = clubUrl('tocqueville-13-milan', locale);
  const hollyUrl = clubUrl('hollywood-milan', locale);
  const justMeUrl = clubUrl('just-me-milan', locale);
  const fiftyFiveUrl = clubUrl('55-milano', locale);
  const repUrl = clubUrl('repvblic-milan', locale);
  const regHub = genreUrl('reggaeton', locale);
  const clubGuide = guideUrl('g-118', locale);
  const calGuide = guideUrl('g-weekly-calendar', locale);

  // Proposta del 26 dicembre 2026 (Luigi, 17/12): Aston × Circle al Madison, prima riga e primo blocco.
  const am = getAstonMadisonCopy(locale).g119;
  const astonHref = astonMadisonEventPath(locale);
  const madisonHref = madisonClubPath(locale);
  const mainTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      ['Aston × Circle @ Madison Milano', am.row_district, am.row_music, `${am.row_weekly} · ${am.row_prices}`, '-', linkTag(astonHref, am.cta_event)],
      ['PERREO XL @ Gate Milano', 'Via Valtellina 21 (Isola / Farini)', 'Reggaeton, Dembow, Latin Tech', '20-30 EUR · VIP 300-500 EUR', '20-50 EUR · VIP 500-600 EUR', linkTag(gateNye, 'WhatsApp +39 351 912 7047')],
      ['Pineta Milano · Noche de Perreo', 'Via Messina 38 (Cenisio M5)', 'Reggaeton, Urban, Singing Dinner', tl.pinetaRates, '40 / 160 EUR · VIP 300-1.500 EUR', linkTag(pinetaClub, tl.statusConfirmed)],
      ['The Club Milano', 'Corso Garibaldi 97 (Moscova M2)', 'Hip-Hop, Reggaeton, Urban Hits', tl.theClubRates, '50-70 EUR · VIP 900-2.000 EUR', linkTag(theClubUrl, tl.statusConfirmed)],
      ['Tocqueville 13', 'Via Alessio di Tocqueville 13', 'Latin Urban, Perreo, Commercial', tl.tocquevilleRates, 'Lady 35 / Man 45 EUR · VIP 600-2.500 EUR', linkTag(tocqUrl, tl.statusConfirmed)],
      ['Hollywood Milano', 'Corso Como 15 (Garibaldi)', 'International Urban, Hip-Hop', tl.hollywoodRates, '50 EUR · VIP 400-1.200 EUR', linkTag(hollyUrl, tl.statusConfirmed)],
      ['Just Me Milano (ex Just Cavalli)', 'Viale Luigi Camoens 2 (Sempione)', 'Open-Format, Urban & House 7/7', tl.justMeRates, '80 / 300 EUR · VIP 600-5.000 EUR', linkTag(justMeUrl, tl.statusConfirmed)],
      ['55 Milano', 'Via Piero della Francesca 55', 'Dinner Show, Urban & Commercial', tl.fiftyFiveRates, '30-160 EUR · VIP 200-350 EUR', linkTag(fiftyFiveUrl, tl.statusConfirmed)],
      ['REPVBLIC Milano', 'Piazza della Repubblica 12', 'Boutique Urban & Vocal House', 'VIP 300 / 600 EUR (WhatsApp)', '45 EUR · VIP 600-1.200 EUR', linkTag(repUrl, tl.statusConfirmed)],
    ],
    true,
  );

  const tierTable = makeTable(
    [tl.thFormula, tl.thWeeklyRef, tl.thNye2027, tl.thDressCode],
    cp.gattopardoCitylife.tierRows,
  );

  const winterNote = lx.winter_aria || cp.reggaetonNavigliSanSiro.gateAriaDetail;
  const repNote = lx.winter_rep || cp.gattopardoCitylife.fiftyFiveRepvblicDetail;

  const s1 = `<h3>${escapeHtml(am.h3)}</h3>
<p>${escapeHtml(am.p)}</p>
<p>${linkTag(astonHref, am.cta_event)} · ${linkTag(madisonHref, am.cta_venue)}.</p>
<h3>${escapeHtml( rp.boxTitle )}</h3>
<p>${escapeHtml(cp.reggaetonNavigliSanSiro.gateAriaDetail)} ${escapeHtml(rp.nyeFaqA)}</p>
<p>${escapeHtml(cp.intro[0])} ${escapeHtml(cp.intro[1])}</p>
<h3>${escapeHtml(cp.h3[0])}</h3>
${mainTable}
<h3>${escapeHtml(cp.h3[2])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.reggaetonNavigliSanSiro.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n')}
</ul>
<p>${linkTag(regHub, rp.guideCta)} · ${linkTag(gateNye, rp.nyeCta)} · ${linkTag(latinNye, lx.nye)}.</p>`;

  const s2 = `<h3>${escapeHtml(cp.h3[9])}</h3>
<p>${escapeHtml(cp.sempioneBreraComo.pinetaClubLead)}</p>
<p>${escapeHtml(cp.sempioneBreraComo.corsoComoLead)}</p>
<h3>${escapeHtml(cp.h3[4])}</h3>
<p>${escapeHtml(winterNote)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.sempioneBreraComo.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(cp.h3[5])}</h3>
<p>${linkTag(pinetaClub, cp.sempioneBreraComo.ctas.pinetaClub)} · ${linkTag(pinetaNye, 'Pineta ' + lx.nye)} · ${linkTag(theClubUrl, 'The Club')} · ${linkTag(tocqUrl, 'Tocqueville 13')} · ${linkTag(hollyUrl, 'Hollywood')}.</p>`;

  const s3 = `<h3>${escapeHtml(cp.h3[3])}</h3>
<p>${escapeHtml(cp.sempioneBreraComo.justMeLead)}</p>
<h3>${escapeHtml(cp.h3[7])}</h3>
<p>${escapeHtml(repNote)}</p>
<p>${escapeHtml(cp.gattopardoCitylife.voyaDetail)}</p>
<h3>${escapeHtml(cp.h3[8])}</h3>
${tierTable}
<p>${linkTag(justMeUrl, cp.sempioneBreraComo.ctas.justMeClub)} · ${linkTag(fiftyFiveUrl, '55 Milano')} · ${linkTag(repUrl, 'REPVBLIC Milano')}.</p>`;

  const s4 = `<h3>${escapeHtml(cp.h3[10])}</h3>
<p>${escapeHtml(cp.reggaetonNavigliSanSiro.navigliEastDetail)}</p>
<p>${escapeHtml(cp.reggaetonNavigliSanSiro.gardaTomDetail)}</p>
<h3>${escapeHtml(cp.h3[6])}</h3>
<p>${escapeHtml(cp.gattopardoCitylife.gattopardoDetail)}</p>
<h3>${escapeHtml(cp.h3[11])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.overview.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('\n')}
</ul>
<p>${linkTag(latinNye, rp.nyeCta)} · ${linkTag(clubGuide, lx.reg_short)} · ${linkTag(calGuide, lx.cal_short)}.</p>`;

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
<p>${escapeHtml(cp.overview.tableLead)} ${escapeHtml(cp.overview.venueSpecsSummary)}</p>
${buildPartner18MatrixHtml(locale)}
<p>${linkTag(regHub, rp.clubCta)} · ${linkTag(capodannoPath(locale), cp.conciergeAndTransit.nyeHubCta)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;

  const faqs = [
    { question: sanitizeText(am.faq_q), answer: sanitizeText(am.faq_a) },
    { question: sanitizeText(rp.nyeFaqQ), answer: sanitizeText(rp.nyeFaqA) },
    ...cp.faqs.slice(0, 4).map(([q, a]) => ({ question: sanitizeText(q), answer: sanitizeText(a) })),
  ];

  const out: RenderedGuide = {
    title: sanitizeText(lx.reg_title),
    excerpt: sanitizeText(lx.reg_exc),
    sections: [
      { heading: sanitizeText(`1. ${rp.boxTitle}`), content: s1 },
      { heading: sanitizeText(cp.h2[3]), content: s2 },
      { heading: sanitizeText(cp.h2[1]), content: s3 },
      { heading: sanitizeText(cp.h2[2]), content: s4 },
      { heading: sanitizeText(cp.h2[4]), content: s5 },
      { heading: sanitizeText(cp.h2[5]), content: s6 },
    ],
    faqs,
  };
  BATCH_CACHE.set(ck, out);
  return out;
}

// ─── 2. g-120: CAPODANNO BORMIO, MONTAGNA, VALTELLINA & TERME ALPINE 2027 ──────
function buildBormioPartnerMatrixHtml(locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const lxPot = GSC_BATCH_20261208_S1_POTENZIA_LEX[locale] || GSC_BATCH_20261208_S1_POTENZIA_LEX.en;
  const tl = cp.tableLabels;
  const rows: Array<[string, string, string, string, string, string]> = [
    [
      linkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), 'Just Me Milano (ex Just Cavalli)', locale),
      'Parco Sempione · Viale Luigi Camoens 2 (Torre Branca)',
      `House, Commercial & ${ui.gala} (7/7)`,
      tl.dressSmartChic,
      tl.justMeRates,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-pineta-milano', locale), 'Pineta Milano', locale),
      'Porta Garibaldi / Cenisio · Via Messina 38',
      'House, Commercial, Burlesque & Reggaeton',
      tl.dressSmartChic,
      tl.pinetaRates,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), 'Voya Rooftop Milano (85 m)', locale),
      'Portello / CityLife · Viale Achille Papa 30',
      ui.seafood6Course,
      tl.dressBlackTie,
      clarifyVoya300(tl.voyaRates, ui.online),
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-repvblic-milano', locale), 'REPVBLIC Milano', locale),
      'Repubblica · Piazza della Repubblica 12',
      'House, Hip-Hop & Commercial',
      tl.dressEveningElegance,
      tl.repvblicRates,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-55-milano', locale), '55 Milano (La Dolce Vita)', locale),
      'Sempione · Via Piero della Francesca 55',
      ui.loftDolceVita,
      tl.dressSmartChic,
      tl.fiftyFiveRates,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-carlsberg-ol-milano', locale), 'Carlsberg ØL Milano', locale),
      'Porta Nuova · Bastioni di Porta Nuova 9',
      ui.familyWelcome,
      tl.dressSmartChic,
      `75 → 90 EUR ${ui.adults} · 40 → 48 EUR ${ui.kidsU12} (${ui.online})`,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-stopesce-agrate-brianza', locale), 'StoPesce Agrate Brianza', locale),
      'Agrate Brianza (MB) · Via Archimede 8 (A4)',
      lxPot.stopesceFormat,
      tl.dressSmartChic,
      `99 → 118,80 EUR / 45 → 54 EUR (${ui.online})`,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-piperita-milano', locale), 'Piperita Milano', locale),
      'Carrobbio / Duomo · Via San Sisto 3',
      lxPot.piperitaFormat,
      tl.dressSmartChic,
      `140 → 168 EUR ${ui.gala} · 40 → 48 EUR ${ui.club} (${ui.online})`,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-bischeri-milano', locale), 'Bischeri Milano', locale),
      'Navigli / Darsena · Viale Gorizia 8',
      ui.tuscanGala,
      tl.dressEveningElegance,
      tl.bischeriRates,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-gate-milano', locale), 'Gate Milano (PERREO XL)', locale),
      'Isola / Scalo Farini · Via Valtellina 21',
      ui.reggaetonArena,
      tl.dressUrbanChic,
      tl.gateRates,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-magazzini-generali-milano', locale), 'Magazzini Generali Milano', locale),
      'Ripamonti / Bocconi · Via Pietrasanta 16',
      'We Love 2000 & Electronic',
      tl.dressUrbanChic,
      tl.magazziniRates,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-bobino-milano', locale), 'Bobino Milano', locale),
      'Navigli / Porta Genova · Piazzale Stazione Genova 4',
      'Bobino Legends & Revival',
      tl.dressSmartChic,
      tl.bobinoRates,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-the-club-milano', locale), 'The Club Milano (Brera)', locale),
      'Brera / Moscova · Corso Garibaldi 97',
      'House, Hip-Hop & Reggaeton',
      tl.dressSmartChic,
      tl.theClubRates,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-tocqueville-13-milano', locale), 'Tocqueville 13 Milano', locale),
      'Corso Como · Via Alessio di Tocqueville 13',
      'DomPerignon Party · Hip-Hop, Reggaeton & Afrohouse',
      tl.dressSmartChic,
      tl.tocquevilleRates,
      tl.statusConfirmed,
    ],
    [
      linkTag(capodannoEventPath('capodanno-tom-the-ordinary-market-milano', locale), 'TOM. The Ordinary Market', locale),
      'Darsena / Ticinese · Via Molino delle Armi 16',
      'House, Nu-Disco & Bistro',
      tl.dressEveningElegance,
      tl.tomRates,
      tl.statusTba,
    ],
    [
      linkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), 'JustMe Garda Lake (Lonato / Sirmione)', locale),
      'Lonato del Garda (BS) · Via Lavagnone 13',
      `${ui.gala}, ${ui.buffet} & ${ui.vip}`,
      tl.dressSmartChic,
      tl.gardaRates,
      tl.statusConfirmed,
    ],
  ];
  const body = rows
    .map(
      ([venueHtml, district, music, dress, rates, status]) =>
        `<tr><td class="font-semibold">${venueHtml}</td><td>${escapeHtml(district, locale)}</td><td>${escapeHtml(music, locale)}</td><td>${escapeHtml(dress, locale)}</td><td class="whitespace-nowrap">${escapeHtml(rates, locale)}</td><td class="font-semibold whitespace-nowrap">${escapeHtml(status, locale)}</td></tr>`,
    )
    .join('\n');
  return `<div class="taste-table-scroll"><table class="taste-data-table"><thead><tr><th>${escapeHtml(tl.thVenue, locale)}</th><th>${escapeHtml(tl.thDistrict, locale)}</th><th>${escapeHtml(tl.thMusic, locale)}</th><th>${escapeHtml(tl.thDressCode, locale)}</th><th>${escapeHtml(tl.thRates2027, locale)}</th><th>${escapeHtml(tl.thStatus, locale)}</th></tr></thead><tbody>\n${body}\n</tbody></table></div>`;
}

function renderBormioGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-120:${locale}`;
  const hit = BATCH_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261122_LEX[locale] || GSC_BATCH_20261122_LEX.en;
  const lxPot = GSC_BATCH_20261208_S1_POTENZIA_LEX[locale] || GSC_BATCH_20261208_S1_POTENZIA_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const tp = TERME_PILLAR_35[locale] || TERME_PILLAR_35.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const l = tp.labels;

  const stopesceUrl = capodannoEventPath('capodanno-stopesce-agrate-brianza', locale);
  const piperitaUrl = capodannoEventPath('capodanno-piperita-milano', locale);
  const orchideeUrl = capodannoEventPath('capodanno-bormio-residence-le-orchidee', locale);
  const campanacciUrl = capodannoEventPath('capodanno-chiesa-valmalenco-baita-campanacci', locale);
  const apricaUrl = capodannoEventPath('capodanno-world-winter-week-aprica', locale);
  const livignoUrl = capodannoEventPath('capodanno-livigno-valtellina-stalet-kosmo-mottolino', locale);
  const qcBoUrl = capodannoEventPath('capodanno-qc-terme-bormio-bagni-nuovi-vecchi', locale);
  const qcSpUrl = capodannoEventPath('capodanno-qc-terme-san-pellegrino', locale);
  const qcMiUrl = capodannoEventPath('capodanno-qc-terme-milano-porta-romana', locale);
  const sirmioneUrl = capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale);
  const justMeGardaUrl = capodannoEventPath('capodanno-justme-garda-lake', locale);
  const terminusUrl = capodannoEventPath('capodanno-albergo-terminus-como', locale);
  const barchettaUrl = capodannoEventPath('capodanno-hotel-barchetta-excelsior-como', locale);
  const voyaUrl = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const justMeMiUrl = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const pinetaUrl = capodannoEventPath('capodanno-pineta-milano', locale);
  const termeCatUrl = capodannoCategoryPath('capodanno-terme-spa-baita-montagna', locale);
  const lombardiaCatUrl = capodannoCategoryPath('capodanno-lombardia', locale);
  const termeGuideUrl = guideUrl('g-117', locale);
  const clubGuideUrl = guideUrl('g-118', locale);

  const compTable = makeTable(
    [l.thSpa, l.thProvince, l.thStatus, l.thOfficialRate, l.thIncluded, l.thLink],
    [
      ['QC Terme Bagni Nuovi & Bagni Vecchi', 'Bormio / Valdidentro (SO) · 1.400 m', l.statusTba, l.tbaLabel, l.rowQcBoIncl, linkTag(qcBoUrl, l.waitlistAction, locale)],
      ['Terme di Sirmione · Aquaria Thermal', 'Sirmione (BS) · Piazza Don A. Piatti 1', l.statusConfirmed, '198 EUR', l.rowSirmioneIncl, linkTag(sirmioneUrl, l.bookAction, locale)],
      ['QC Terme San Pellegrino', 'Val Brembana (BG) · Viale Vittoria 53', l.statusTba, l.tbaLabel, l.rowQcSpIncl, linkTag(qcSpUrl, l.waitlistAction, locale)],
      ['QC Termemilano Porta Romana', 'Milano (MI) · P.le Medaglie d\'Oro 2', l.statusTba, l.tbaLabel, l.rowQcMiIncl, linkTag(qcMiUrl, l.waitlistAction, locale)],
      [`JustMe Garda Lake (${ui.club} & ${ui.gala})`, 'Lonato del Garda (BS) · Via Lavagnone 13', l.statusPartner, `25 / 70 / 130 EUR (30 / 84 / 156 EUR ${ui.online})`, tp.garda.highlights.slice(0, 2).join(' · '), linkTag(justMeGardaUrl, l.bookAction, locale)],
      ['Albergo Terminus Como', 'Como (CO) · Lungo Lario Trieste 14', l.statusConfirmed, '240 EUR', l.rowTerminusIncl, linkTag(terminusUrl, l.bookAction, locale)],
      ['Hotel Barchetta Excelsior Como', 'Como (CO) · Piazza Cavour 1', l.statusConfirmed, '175 EUR', l.rowBarchettaIncl, linkTag(barchettaUrl, l.bookAction, locale)],
      ['Voya Rooftop Milano (85 m)', 'Milano (MI) · Viale Achille Papa 30', l.statusPartner, `300 → 360 EUR · ${lxPot.kidsU11} 100 → 120 EUR (${ui.online})`, l.rowVoyaIncl, linkTag(voyaUrl, l.bookAction, locale)],
      ['StoPesce Agrate Brianza (MB)', 'Agrate Brianza (MB) · Via Archimede 8 (A4 / Valtellina)', l.statusConfirmed, `99 → 118,80 EUR / 45 → 54 EUR (${ui.online})`, lxPot.rowStopesceIncl, linkTag(stopesceUrl, l.bookAction, locale)],
    ],
    true,
    locale,
  );

  const bormioBrianzaConfirmed2027Table = makeTable(
    [lxPot.thDest, lxPot.thZone, lxPot.thRates, lxPot.thNote, lxPot.thAction],
    [
      [`StoPesce Agrate Brianza (${lxPot.glutenFreeTag})`, 'Agrate Brianza (MB) · Via Archimede 8 (A4)', `99 → 118,80 EUR / 45 → 54 EUR (${ui.online})`, lxPot.noteStopesce, linkTag(stopesceUrl, l.bookAction, locale)],
      ['QC Terme Bagni Nuovi & Bagni Vecchi Bormio', 'Bormio / Valdidentro (SO)', l.tbaLabel, lxPot.noteQcBormio, linkTag(qcBoUrl, l.waitlistAction, locale)],
      ['Terme di Sirmione · Aquaria Thermal SPA', 'Sirmione (BS) · Piazza Don A. Piatti 1', '198 EUR', lxPot.noteSirmione, linkTag(sirmioneUrl, l.bookAction, locale)],
      [`Residence Le Orchidee Bormio (${lxPot.stay5Nights})`, 'Bormio (SO) · 28/12 - 02/01', `450 → 540 EUR (${ui.online})`, lxPot.noteOrchidee, linkTag(orchideeUrl, l.bookAction, locale)],
      ['Baita Campanacci 2000m · Valmalenco', 'Alpe Palù · Chiesa in Valmalenco (SO)', `149 → 179 EUR (${ui.online})`, lxPot.noteCampanacci, linkTag(campanacciUrl, l.bookAction, locale)],
      [`World Winter Week Aprica (${lxPot.stay5d4n})`, 'Aprica (SO · Valtellina)', '399 / 459 EUR (15%)', lxPot.noteAprica, linkTag(apricaUrl, l.bookAction, locale)],
      ['Kosmo Mottolino & Stalet Carosello 3000', 'Livigno (SO · Alta Valtellina)', '230 / 280 / 350 EUR', lxPot.noteLivigno, linkTag(livignoUrl, l.bookAction, locale)],
    ],
    true,
    locale,
  );

  const schedTable = makeTable(
    [l.thTime, l.thActivity, l.thNotes],
    tp.sirmione.scheduleRows,
    false,
    locale,
  );

  const bormioLead = lx.bormio_lead || tp.qcTerme.bormio;
  const ss38Note = lx.ss38_note || tp.logistics.transitComoValtellina;

  const s1 = `<h3>${escapeHtml(tp.h3[4], locale)}</h3>
<p>${escapeHtml(lxPot.p1Pre, locale)} ${linkTag(stopesceUrl, lxPot.p1Anchor, locale)} ${escapeHtml(lxPot.p1Post, locale)} ${escapeHtml(bormioLead, locale)}</p>
<p>${escapeHtml(tp.qcTerme.bormio, locale)} ${escapeHtml(tp.qcTerme.waitlistPolicy, locale)}</p>
<h3>${escapeHtml(tp.h3[5], locale)}</h3>
${compTable}
<h3>${escapeHtml(lxPot.h3Extra, locale)}</h3>
<p>${escapeHtml(lxPot.ss36Lead, locale)}</p>
${bormioBrianzaConfirmed2027Table}
<h3>${escapeHtml(tp.h3[3], locale)}</h3>
<ol class="list-decimal pl-6 space-y-2 my-4">
${tp.qcTerme.waitlistProtocol.map((st) => `<li>${escapeHtml(st, locale)}</li>`).join('\n')}
</ol>
<p>${linkTag(stopesceUrl, lxPot.bor120_stopesce_anc, locale)} · ${linkTag(qcBoUrl, tp.qcTerme.bormioCta, locale)} · ${linkTag(qcSpUrl, tp.qcTerme.sanPellegrinoCta, locale)} · ${linkTag(qcMiUrl, tp.qcTerme.milanoCta, locale)}.</p>`;

  const s2 = `<h3>${escapeHtml(tp.h3[0], locale)}</h3>
<p>${escapeHtml(tp.intro[0], locale)} ${escapeHtml(tp.intro[1], locale)}</p>
<p>${escapeHtml(tp.sirmione.overview, locale)} ${escapeHtml(tp.sirmione.packageDetail, locale)}</p>
<h3>${escapeHtml(tp.h3[1], locale)}</h3>
${schedTable}
<ul class="list-disc pl-6 space-y-2 my-4">
${tp.sirmione.inclusions.map((inc) => `<li>${escapeHtml(inc, locale)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(tp.h3[2], locale)}</h3>
<p>${escapeHtml(tp.sirmione.ritualsNote, locale)} ${escapeHtml(tp.sirmione.etiquetteNote, locale)}</p>
<p>${linkTag(sirmioneUrl, tp.sirmione.ctaLabel, locale)} · ${linkTag(termeGuideUrl, lx.bor_short, locale)}.</p>`;

  const s3 = `<h3>${escapeHtml(tp.h3[6], locale)}</h3>
<p>${escapeHtml(tp.garda.pairingLogic, locale)}</p>
<h3>${escapeHtml(tp.h3[7], locale)}</h3>
<p>${escapeHtml(tp.garda.justMeDetail, locale)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${tp.garda.highlights.map((h) => `<li>${escapeHtml(h, locale)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(tp.h3[8], locale)}</h3>
<p>${escapeHtml(tp.garda.transferNote, locale)}</p>
<p>${linkTag(justMeGardaUrl, tp.garda.ctaLabel, locale)} · ${linkTag(lombardiaCatUrl, lx.nye, locale)}.</p>`;

  const s4 = `<h3>${escapeHtml(tp.h3[9], locale)}</h3>
<p>${escapeHtml(tp.como.overview, locale)} ${escapeHtml(tp.como.terminus, locale)}</p>
<h3>${escapeHtml(tp.h3[10], locale)}</h3>
<p>${escapeHtml(tp.como.barchetta, locale)} ${escapeHtml(tp.como.palaceNote, locale)}</p>
<h3>${escapeHtml(tp.h3[11], locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${tp.como.highlights.map((h) => `<li>${escapeHtml(h, locale)}</li>`).join('\n')}
</ul>
<p>${linkTag(terminusUrl, tp.como.terminusCta, locale)} · ${linkTag(barchettaUrl, tp.como.barchettaCta, locale)} · ${linkTag(termeCatUrl, tp.logistics.categoryCta, locale)}.</p>`;

  const milanAltHighlights = tp.milanAlts.highlights.map((h) => {
    if (/zero agency surcharge/i.test(h)) {
      return ui.s6FeeProtocol;
    }
    return clarifyVoya300(h, ui.online);
  });

  const s5 = `<h3>${escapeHtml(clarifyVoya300(tp.h3[12], ui.online), locale)}</h3>
<p>${escapeHtml(tp.milanAlts.overview, locale)} ${escapeHtml(clarifyVoya300(tp.milanAlts.voya, ui.online), locale)} ${escapeHtml(ui.voyaS3Note, locale)}</p>
<h3>${escapeHtml(tp.h3[13], locale)}</h3>
<p>${escapeHtml(clarifyVoya300(tp.milanAlts.justMePineta, ui.online), locale)} ${escapeHtml(lxPot.bor120_s5_stopesce_piperita, locale)}</p>
<h3>${escapeHtml(tp.h3[14], locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${milanAltHighlights.map((h) => `<li>${escapeHtml(h, locale)}</li>`).join('\n')}
</ul>
${buildClosedVenuesHtml(locale, true)}
<p>${linkTag(voyaUrl, clarifyVoya300(tp.milanAlts.voyaCta, ui.online), locale)} · ${linkTag(justMeMiUrl, tp.milanAlts.justMeCta, locale)} · ${linkTag(pinetaUrl, tp.milanAlts.pinetaCta, locale)} · ${linkTag(stopesceUrl, lxPot.bor120_stopesce_anc, locale)} · ${linkTag(piperitaUrl, lxPot.bor120_piperita_anc, locale)} · ${linkTag(clubGuideUrl, tp.milanAlts.clubGuideCta, locale)}.</p>`;

  const s6 = `<h3>${escapeHtml(tp.h3[15], locale)}</h3>
<p>${escapeHtml(tp.logistics.bookingProtocol, locale)} ${escapeHtml(ui.s6FeeProtocol, locale)}</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${tp.logistics.bookingSteps.map((st) => `<li>${escapeHtml(st, locale)}</li>`).join('\n')}
</ol>
<h3>${escapeHtml(tp.h3[16], locale)}</h3>
<p>${escapeHtml(ss38Note, locale)} ${escapeHtml(tp.logistics.transitSirmione, locale)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${tp.sirmione.packingList.map((pk) => `<li>${escapeHtml(pk, locale)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(tp.h3[17], locale)}</h3>
<p>${escapeHtml(tp.logistics.hubLinkNote, locale)} ${escapeHtml(cp.overview.tableLead.replace(/,\s*Il Gattopardo/gi, ''), locale)}</p>
${buildBormioPartnerMatrixHtml(locale)}
<p>${linkTag(capodannoPath(locale), tp.logistics.categoryCta, locale)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(tp.logistics.whatsappCta, locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;

  const out: RenderedGuide = {
    title: sanitizeText(lx.bor_title, locale),
    excerpt: sanitizeText(lx.bor_exc, locale),
    sections: [
      { heading: sanitizeText(tp.h2[1], locale), content: s1 },
      { heading: sanitizeText(tp.h2[0], locale), content: s2 },
      { heading: sanitizeText(tp.h2[2], locale), content: s3 },
      { heading: sanitizeText(tp.h2[3], locale), content: s4 },
      { heading: sanitizeText(clarifyVoya300(tp.h2[4], ui.online), locale), content: s5 },
      { heading: sanitizeText(tp.h2[5], locale), content: s6 },
    ],
    faqs: tp.faqs.slice(0, 6).map(([q, a]) => ({ question: sanitizeText(q, locale), answer: sanitizeText(a, locale) })),
  };
  BATCH_CACHE.set(ck, out);
  return out;
}

// ─── 3. g-weekly-calendar: CALENDARIO SETTIMANALE LUN-DOM MILANO 2026/2027 ─────
function renderWeeklyCalendarGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-weekly-calendar:${locale}`;
  const hit = BATCH_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261122_LEX[locale] || GSC_BATCH_20261122_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const justMeUrl = clubUrl('just-me-milan', locale);
  const pinetaUrl = clubUrl('pineta-milano', locale);
  const voyaUrl = clubUrl('voya-rooftop-milan', locale);
  const repUrl = clubUrl('repvblic-milan', locale);
  const fiftyFiveUrl = clubUrl('55-milano', locale);
  const theClubUrl = clubUrl('the-club-milan', locale);
  const hollyUrl = clubUrl('hollywood-milan', locale);
  const tocqUrl = clubUrl('tocqueville-13-milan', locale);
  const gattoUrl = clubUrl('il-gattopardo-milan', locale);
  const bobinoGuide = guideUrl('g-38', locale);
  const loolaGuide = guideUrl('g-37', locale);
  const regGuide = guideUrl('g-119', locale);
  const clubGuide = guideUrl('g-118', locale);
  const gateNye = capodannoEventPath('capodanno-gate-milano', locale);

  const weekTable = makeTable(
    [lx.mon + ' - ' + lx.sun, tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thStatus],
    [
      [lx.mon, 'Just Me Milano (7/7) · Hollywood', 'Parco Sempione · Corso Como', 'Aperitivo 20 EUR · VIP 320 EUR', linkTag(justMeUrl, tl.statusConfirmed)],
      [lx.tue, 'The Club · Tocqueville 13 · Loolapaloosa · Just Me', 'Brera / Moscova · Corso Como', '15-25 EUR · VIP 250-320 EUR', linkTag(theClubUrl, tl.statusConfirmed)],
      [lx.wed, 'Bobino · The Club · Hollywood · Just Me', 'Navigli M2 · Moscova · Sempione', '18-25 EUR · VIP 180-320 EUR', linkTag(bobinoGuide, tl.statusConfirmed)],
      [lx.thu, '55 Milano · REPVBLIC · Pineta · Just Me', 'Sempione · Repubblica · Cenisio', '20-35 EUR · VIP 250-600 EUR', linkTag(fiftyFiveUrl, tl.statusConfirmed)],
      [lx.fri, 'Pineta · Voya 20F · Il Gattopardo · Just Me · REPVBLIC', 'Garibaldi · CityLife · Sempione', '20-50 EUR · VIP 300-1.500 EUR', linkTag(pinetaUrl, tl.statusConfirmed)],
      [lx.sat, 'Just Me · Pineta · Gate Perreo XL · Voya · 55 · Bobino', 'Tutta Milano (18 Partner)', '20-50 EUR · VIP 300-2.500 EUR', linkTag(gateNye, 'WhatsApp +39 351 912 7047')],
      [lx.sun, 'Just Me Sunday · Bobino · 55 Milano · Loolapaloosa', 'Sempione · Navigli · Corso Como', '15-25 EUR · VIP 200-320 EUR', linkTag(loolaGuide, tl.statusConfirmed)],
    ],
    true,
  );

  const tierTable = makeTable(
    [tl.thFormula, tl.thWeeklyRef, tl.thNye2027, tl.thDressCode],
    cp.gattopardoCitylife.tierRows,
  );

  const s1 = `<h3>${escapeHtml(cp.h3[0])}</h3>
<p>${escapeHtml(cp.intro[0])} ${escapeHtml(cp.intro[1])}</p>
<p>${escapeHtml(cp.overview.tableLead)} ${escapeHtml(cp.overview.venueSpecsSummary)}</p>
<h3>${escapeHtml(cp.h3[1])}</h3>
${weekTable}
<h3>${escapeHtml(cp.h3[2])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.overview.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('\n')}
</ul>
<p>${linkTag(clubGuide, lx.cal_short)} · ${linkTag(regGuide, lx.reg_short)}.</p>`;

  const s2 = `<h3>${escapeHtml(cp.h3[3])}</h3>
<p>${escapeHtml(cp.sempioneBreraComo.justMeLead)}</p>
<h3>${escapeHtml(cp.h3[4])}</h3>
<p>${escapeHtml(cp.sempioneBreraComo.corsoComoLead)}</p>
<h3>${escapeHtml(cp.h3[5])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.sempioneBreraComo.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n')}
</ul>
<p>${linkTag(justMeUrl, 'Just Me 7/7')} · ${linkTag(theClubUrl, 'The Club')} · ${linkTag(tocqUrl, 'Tocqueville 13')} · ${linkTag(hollyUrl, 'Hollywood')} · ${linkTag(loolaGuide, 'Loolapaloosa')}.</p>`;

  const s3 = `<h3>${escapeHtml(cp.h3[6])}</h3>
<p>${escapeHtml(cp.gattopardoCitylife.gattopardoDetail)}</p>
<h3>${escapeHtml(cp.h3[7])}</h3>
<p>${escapeHtml(cp.gattopardoCitylife.voyaDetail)} ${escapeHtml(lx.winter_rep || cp.gattopardoCitylife.fiftyFiveRepvblicDetail)}</p>
<h3>${escapeHtml(cp.h3[8])}</h3>
${tierTable}
<p>${linkTag(pinetaUrl, 'Pineta Milano')} · ${linkTag(voyaUrl, 'Voya Rooftop')} · ${linkTag(repUrl, 'REPVBLIC')} · ${linkTag(fiftyFiveUrl, '55 Milano')} · ${linkTag(gattoUrl, 'Il Gattopardo')}.</p>`;

  const s4 = `<h3>${escapeHtml(cp.h3[9])}</h3>
<p>${escapeHtml(cp.reggaetonNavigliSanSiro.gateAriaDetail)} ${escapeHtml(lx.winter_aria || '')}</p>
<h3>${escapeHtml(cp.h3[10])}</h3>
<p>${escapeHtml(cp.reggaetonNavigliSanSiro.navigliEastDetail)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.reggaetonNavigliSanSiro.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(cp.h3[11])}</h3>
<p>${escapeHtml(cp.reggaetonNavigliSanSiro.gardaTomDetail)}</p>
<p>${linkTag(bobinoGuide, 'Bobino Milano')} · ${linkTag(regGuide, lx.reg_short)}.</p>`;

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
    title: sanitizeText(lx.cal_title),
    excerpt: sanitizeText(lx.cal_exc),
    sections: [
      { heading: sanitizeText(`1. ${lx.mon} - ${lx.sun}: ${lx.city} 2026/2027`), content: s1 },
      { heading: sanitizeText(cp.h2[1]), content: s2 },
      { heading: sanitizeText(cp.h2[2]), content: s3 },
      { heading: sanitizeText(cp.h2[3]), content: s4 },
      { heading: sanitizeText(cp.h2[4]), content: s5 },
      { heading: sanitizeText(cp.h2[5]), content: s6 },
    ],
    faqs: cp.faqs.slice(0, 6).map(([q, a]) => ({ question: sanitizeText(q), answer: sanitizeText(a) })),
  };
  BATCH_CACHE.set(ck, out);
  return out;
}

// ─── 4. g-37: LOOLAPALOOSA MILANO CORSO COMO 15 & CIRCUITO GARIBALDI ───────────
function renderLoolapaloosaGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-37:${locale}`;
  const hit = BATCH_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261122_LEX[locale] || GSC_BATCH_20261122_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const hollyUrl = clubUrl('hollywood-milan', locale);
  const tocqUrl = clubUrl('tocqueville-13-milan', locale);
  const theClubUrl = clubUrl('the-club-milan', locale);
  const elevenUrl = clubUrl('11-clubroom-milan', locale);
  const pinetaUrl = clubUrl('pineta-milano', locale);
  const voyaUrl = clubUrl('voya-rooftop-milan', locale);
  const justMeUrl = clubUrl('just-me-milan', locale);
  const calGuide = guideUrl('g-weekly-calendar', locale);
  const clubGuide = guideUrl('g-118', locale);

  const loolaTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thWeeklyRef, tl.thDressCode],
    [
      ['Loolapaloosa · Sunset Aperitivo', 'Corso Como 15 (19:00 - 22:30)', '15 - 20 EUR', 'Smart Casual'],
      ['Loolapaloosa · Evening Entry', 'Corso Como 15 (23:00 - 04:30)', '15 - 20 EUR', 'Smart Casual 20+'],
      ['Loolapaloosa · Dancefloor VIP Table', '6 - 8 pax (100% Bottle Credit)', '200 - 250 EUR', 'Collared Shirt / Chic'],
      ['Loolapaloosa · Central Party Privé', '8 - 10 pax (100% Bottle Credit)', '350 - 500 EUR', 'Smart Evening'],
      ['Loolapaloosa · Bar & DJ Console VIP', '10 - 15 pax (100% Bottle Credit)', '600 - 1.000 EUR', 'VIP Fast-Track'],
    ],
  );

  const circuitTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      ['Hollywood Milano', 'Corso Como 15 (10 m)', tl.hollywoodRates, '50 EUR · VIP 400-1.200 EUR', linkTag(hollyUrl, tl.statusConfirmed)],
      ['Tocqueville 13', 'Via Tocqueville 13 (120 m)', tl.tocquevilleRates, 'Lady 35 / Man 45 EUR · VIP 600-2.500 EUR', linkTag(tocqUrl, tl.statusConfirmed)],
      ['11 Clubroom Milano', 'Via Tocqueville 11 (110 m)', '20-30 EUR · VIP 300-800 EUR', '50 EUR · VIP 500-1.200 EUR', linkTag(elevenUrl, tl.statusConfirmed)],
      ['The Club Milano', 'Corso Garibaldi 97 (450 m)', tl.theClubRates, '50-70 EUR · VIP 900-2.000 EUR', linkTag(theClubUrl, tl.statusConfirmed)],
      ['Pineta Milano', 'Via Messina 38 (M5 Cenisio)', tl.pinetaRates, '40 / 160 EUR · VIP 300-1.500 EUR', linkTag(pinetaUrl, tl.statusConfirmed)],
      ['Voya Rooftop 20F', 'Viale Achille Papa 30 (M5)', tl.voyaRates, '300 EUR All-Inclusive', linkTag(voyaUrl, tl.statusConfirmed)],
    ],
    true,
  );

  const loolaLead = lx.loola_lead || cp.sempioneBreraComo.corsoComoLead;

  const s1 = `<h3>Loolapaloosa Milano · Corso Como 15 (${escapeHtml(lx.tue)} - ${escapeHtml(lx.sun)})</h3>
<p>${escapeHtml(loolaLead)} ${escapeHtml(cp.sempioneBreraComo.corsoComoLead)}</p>
<p>${escapeHtml(cp.intro[0])} ${escapeHtml(cp.intro[1])}</p>
<h3>${escapeHtml(cp.h3[0])}</h3>
${loolaTable}
<h3>${escapeHtml(cp.h3[2])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.sempioneBreraComo.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n')}
</ul>`;

  const s2 = `<h3>Corso Como & Porta Garibaldi Partner Circuit</h3>
<p>${escapeHtml(cp.sempioneBreraComo.pinetaClubLead)}</p>
<h3>${escapeHtml(cp.h3[1])}</h3>
${circuitTable}
<h3>${escapeHtml(cp.h3[3])}</h3>
<p>${escapeHtml(cp.sempioneBreraComo.justMeLead)}</p>
<p>${linkTag(hollyUrl, 'Hollywood')} · ${linkTag(tocqUrl, 'Tocqueville 13')} · ${linkTag(elevenUrl, '11 Clubroom')} · ${linkTag(theClubUrl, 'The Club')} · ${linkTag(justMeUrl, 'Just Me')}.</p>`;

  const s3 = `<h3>${escapeHtml(cp.h3[6])}</h3>
<p>${escapeHtml(cp.gattopardoCitylife.voyaDetail)} ${escapeHtml(lx.winter_rep || cp.gattopardoCitylife.fiftyFiveRepvblicDetail)}</p>
<h3>${escapeHtml(cp.h3[7])}</h3>
<p>${escapeHtml(cp.gattopardoCitylife.gattopardoDetail)}</p>
<h3>${escapeHtml(cp.h3[8])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.overview.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('\n')}
</ul>
<p>${linkTag(pinetaUrl, 'Pineta Milano')} · ${linkTag(voyaUrl, 'Voya Rooftop')} · ${linkTag(calGuide, lx.cal_short)}.</p>`;

  const s4 = `<h3>${escapeHtml(cp.h3[9])}</h3>
<p>${escapeHtml(cp.reggaetonNavigliSanSiro.gateAriaDetail)}</p>
<h3>${escapeHtml(cp.h3[10])}</h3>
<p>${escapeHtml(cp.reggaetonNavigliSanSiro.navigliEastDetail)} ${escapeHtml(cp.reggaetonNavigliSanSiro.gardaTomDetail)}</p>
<h3>${escapeHtml(cp.h3[11])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.reggaetonNavigliSanSiro.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n')}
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
<p>${escapeHtml(cp.overview.tableLead)} ${escapeHtml(cp.overview.venueSpecsSummary)}</p>
${buildPartner18MatrixHtml(locale)}
<p>${linkTag(clubGuide, lx.loo_short)} · ${linkTag(capodannoPath(locale), cp.conciergeAndTransit.nyeHubCta)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;

  const out: RenderedGuide = {
    title: sanitizeText(lx.loo_title),
    excerpt: sanitizeText(lx.loo_exc),
    sections: [
      { heading: sanitizeText(`1. Loolapaloosa Corso Como 15 · ${lx.city}`), content: s1 },
      { heading: sanitizeText(cp.h2[1]), content: s2 },
      { heading: sanitizeText(cp.h2[2]), content: s3 },
      { heading: sanitizeText(cp.h2[3]), content: s4 },
      { heading: sanitizeText(cp.h2[4]), content: s5 },
      { heading: sanitizeText(cp.h2[5]), content: s6 },
    ],
    faqs: cp.faqs.slice(0, 6).map(([q, a]) => ({ question: sanitizeText(q), answer: sanitizeText(a) })),
  };
  BATCH_CACHE.set(ck, out);
  return out;
}

// ─── 5. g-38: BOBINO MILANO NAVIGLI (PIAZZALE STAZIONE GENOVA 4) ───────────────
function renderBobinoGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-38:${locale}`;
  const hit = BATCH_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261122_LEX[locale] || GSC_BATCH_20261122_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const bobinoNye = capodannoEventPath('capodanno-bobino-milano', locale);
  const bischeriNye = capodannoEventPath('capodanno-bischeri-milano', locale);
  const magazziniNye = capodannoEventPath('capodanno-magazzini-generali-milano', locale);
  const fiftyFiveUrl = clubUrl('55-milano', locale);
  const justMeUrl = clubUrl('just-me-milan', locale);
  const pinetaUrl = clubUrl('pineta-milano', locale);
  const voyaUrl = clubUrl('voya-rooftop-milan', locale);
  const calGuide = guideUrl('g-weekly-calendar', locale);
  const clubGuide = guideUrl('g-118', locale);

  const bobinoTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thWeeklyRef, tl.thDressCode],
    [
      ['Bobino · Gourmet Aperitivo Buffet', 'P.le Stazione Genova 4 (19:00 - 22:30)', '18 - 25 EUR', 'Smart Casual 22+'],
      ['Bobino · Evening Club Entry', 'Indoor Salon & Garden (22:30 - 03:30)', '15 - 20 EUR', 'Smart Casual 22+'],
      ['Bobino · Dancefloor Bottle Table', '6 - 8 pax (100% Bottle Credit)', '180 - 250 EUR', 'Collared Shirt / Chic'],
      ['Bobino · Indoor / Winter Garden Privé', '8 - 12 pax (100% Bottle Credit)', '300 - 500 EUR', 'Adult Evening 25+'],
      ['Bobino · Exclusive Terrace VIP Zone', '12 - 20 pax (100% Bottle Credit)', '600 - 1.000 EUR', 'VIP Fast-Track'],
    ],
  );

  const southWestTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      ['Bobino Milano (Partner #9)', 'P.le Stazione Genova 4 (M2)', '18-25 EUR · VIP 180-500 EUR', 'NYE Gala & Party Partner', linkTag(bobinoNye, tl.statusConfirmed)],
      ['Bischeri Milano (Partner #6)', 'Navigli / Conchetta', 'Dinner Show & Wine Gala', 'NYE Dinner Show Partner', linkTag(bischeriNye, tl.statusConfirmed)],
      ['Magazzini Generali (Partner #8)', 'Via Pietrasanta 16 (Porta Romana)', '20-35 EUR · VIP 300-800 EUR', 'NYE Arena Clubbing', linkTag(magazziniNye, tl.statusConfirmed)],
      ['55 Milano (Partner #13)', 'Via Piero della Francesca 55', tl.fiftyFiveRates, '30-160 EUR · VIP 200-350 EUR', linkTag(fiftyFiveUrl, tl.statusConfirmed)],
      ['Just Me Milano (Partner #1)', 'Viale Luigi Camoens 2 (Sempione)', tl.justMeRates, '80 / 300 EUR · VIP 600-5.000 EUR', linkTag(justMeUrl, tl.statusConfirmed)],
      ['Voya Rooftop 20F (Partner #3)', 'Viale Achille Papa 30 (CityLife)', tl.voyaRates, '300 EUR All-Inclusive', linkTag(voyaUrl, tl.statusConfirmed)],
    ],
    true,
  );

  const bobLead = lx.bobino_lead || cp.reggaetonNavigliSanSiro.navigliEastDetail;

  const s1 = `<h3>Bobino Milano · Piazzale Stazione Genova 4 (${escapeHtml(lx.wed)} - ${escapeHtml(lx.sun)})</h3>
<p>${escapeHtml(bobLead)} ${escapeHtml(cp.reggaetonNavigliSanSiro.navigliEastDetail)}</p>
<p>${escapeHtml(cp.intro[0])} ${escapeHtml(cp.intro[1])}</p>
<h3>${escapeHtml(cp.h3[0])}</h3>
${bobinoTable}
<h3>${escapeHtml(cp.h3[10])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.reggaetonNavigliSanSiro.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n')}
</ul>
<p>${linkTag(bobinoNye, 'Bobino ' + lx.nye)} · ${linkTag(clubGuide, lx.bob_short)}.</p>`;

  const s2 = `<h3>Navigli, Tortona & Porta Genova Partner Network</h3>
<p>${escapeHtml(cp.reggaetonNavigliSanSiro.gardaTomDetail)}</p>
<h3>${escapeHtml(cp.h3[1])}</h3>
${southWestTable}
<h3>${escapeHtml(cp.h3[11])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.overview.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('\n')}
</ul>
<p>${linkTag(bischeriNye, 'Bischeri')} · ${linkTag(magazziniNye, 'Magazzini Generali')} · ${linkTag(fiftyFiveUrl, '55 Milano')} · ${linkTag(calGuide, lx.cal_short)}.</p>`;

  const s3 = `<h3>${escapeHtml(cp.h3[3])}</h3>
<p>${escapeHtml(cp.sempioneBreraComo.justMeLead)} ${escapeHtml(cp.sempioneBreraComo.pinetaClubLead)}</p>
<h3>${escapeHtml(cp.h3[6])}</h3>
<p>${escapeHtml(cp.gattopardoCitylife.gattopardoDetail)}</p>
<h3>${escapeHtml(cp.h3[7])}</h3>
<p>${escapeHtml(cp.gattopardoCitylife.voyaDetail)} ${escapeHtml(lx.winter_rep || cp.gattopardoCitylife.fiftyFiveRepvblicDetail)}</p>
<p>${linkTag(justMeUrl, 'Just Me')} · ${linkTag(pinetaUrl, 'Pineta')} · ${linkTag(voyaUrl, 'Voya Rooftop')}.</p>`;

  const s4 = `<h3>${escapeHtml(cp.h3[4])}</h3>
<p>${escapeHtml(cp.sempioneBreraComo.corsoComoLead)} ${escapeHtml(cp.reggaetonNavigliSanSiro.gateAriaDetail)}</p>
<h3>${escapeHtml(cp.h3[5])}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.sempioneBreraComo.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(cp.h3[9])}</h3>
<p>${escapeHtml(lx.winter_aria || cp.overview.tableLead)}</p>`;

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
<p>${linkTag(bobinoNye, cp.reggaetonNavigliSanSiro.ctas.bobinoNye)} · ${linkTag(capodannoPath(locale), cp.conciergeAndTransit.nyeHubCta)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;

  const out: RenderedGuide = {
    title: sanitizeText(lx.bob_title),
    excerpt: sanitizeText(lx.bob_exc),
    sections: [
      { heading: sanitizeText(`1. Bobino Milano Navigli · Porta Genova M2`), content: s1 },
      { heading: sanitizeText(cp.h2[3]), content: s2 },
      { heading: sanitizeText(cp.h2[2]), content: s3 },
      { heading: sanitizeText(cp.h2[1]), content: s4 },
      { heading: sanitizeText(cp.h2[4]), content: s5 },
      { heading: sanitizeText(cp.h2[5]), content: s6 },
    ],
    faqs: cp.faqs.slice(0, 6).map(([q, a]) => ({ question: sanitizeText(q), answer: sanitizeText(a) })),
  };
  BATCH_CACHE.set(ck, out);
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
    dateModified: id === 'g-120' ? '2026-12-08' : '2026-11-22',
    image: heroImage,
  };
}

export function applyGscGuidesBatch20261122(guidesList: Guide[]): void {
  // 1. Potenzia in-place g-weekly-calendar, g-37 e g-38 preservando i loro 35 slug canonici
  const upgrades: Array<{
    id: string;
    renderer: (loc: LocaleCode) => RenderedGuide;
    genres: MusicGenre[];
    hero: string;
  }> = [
    {
      id: 'g-weekly-calendar',
      renderer: renderWeeklyCalendarGuide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.REGGAETON, MusicGenre.HIP_HOP],
      hero: '/images/guides-editorial/just-me-dancefloor.webp',
    },
    {
      id: 'g-37',
      renderer: renderLoolapaloosaGuide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.REGGAETON],
      hero: '/images/guides-editorial/hollywood-corso-como.webp',
    },
    {
      id: 'g-38',
      renderer: renderBobinoGuide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE],
      hero: '/images/guides-editorial/apollo-navigli.webp',
    },
  ];

  for (const up of upgrades) {
    const idx = guidesList.findIndex((g) => g.id === up.id);
    if (idx !== -1) {
      const existing = guidesList[idx];
      const fallbackMap = GUIDE_100_SLUGS_MAP[up.id] || EXISTING_14_GUIDE_SLUGS_35[up.id];
      const mergedSlugs = { ...(fallbackMap || {}), ...(existing.slugs || {}) } as Record<LocaleCode, string>;
      guidesList[idx] = buildLazyGuide(
        up.id,
        mergedSlugs,
        up.renderer,
        up.genres,
        up.hero,
        existing.datePublished || '2026-10-01',
      );
    }
  }

  // 2. Aggiungi le 2 nuove guide Pillar g-119 e g-120 se non gia presenti
  if (!guidesList.some((g) => g.id === 'g-119')) {
    guidesList.push(
      buildLazyGuide(
        'g-119',
        GUIDE_100_SLUGS_MAP['g-119'] as Record<LocaleCode, string>,
        renderReggaetonGuide,
        [MusicGenre.REGGAETON, MusicGenre.HIP_HOP, MusicGenre.COMMERCIAL],
        '/images/guides-editorial/gate-neon.webp',
        '2026-11-22',
      ),
    );
  }
  if (!guidesList.some((g) => g.id === 'g-120')) {
    guidesList.push(
      buildLazyGuide(
        'g-120',
        GUIDE_100_SLUGS_MAP['g-120'] as Record<LocaleCode, string>,
        renderBormioGuide,
        [MusicGenre.COMMERCIAL, MusicGenre.HOUSE],
        '/images/venues/editorial/chalet-dei-rododendri-bormio-card.webp',
        '2026-11-22',
      ),
    );
  }
}
