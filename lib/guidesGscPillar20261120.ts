import { localePrefix, type LocaleCode } from './i18n/localeRegistry';
import {
  ALL_35_LOCALES,
  getLocalizedGenreSlug35,
  getLocalizedVenueSlug35,
} from './i18n/localizedSlugs35';
import { getLocalizedDir35 } from './i18n/dirTokens35';
import { GUIDE_100_SLUGS_MAP } from './i18n/guideSlugs100Map';
import { TERME_PILLAR_35, type TermeLocalePack } from './i18n/pillarTerme35';
import { getTermeSoldOut20261216Pack } from './i18n/pillarTermeSoldOut20261216';
import { CLUBBING_PILLAR_35, type ClubbingLocalePack } from './i18n/pillarClubbing35';
import {
  GSC_BATCH_20261206_S3_LEX,
  GSC_BATCH_20261206_S3_UI_35,
} from './i18n/pillarGuides20261206S3';
import { capodannoCategoryPath, capodannoEventPath, capodannoPath } from './capodanno/routes';
import { renderVoyaNyeMenuEditorialHtml } from './capodanno/voya35';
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
  let out = raw
    .replace(/\u2014/g, '-')
    .replace(/\u2013/g, '-')
    .replace(/\u2605/g, '*')
    .replace(/[!\u00a1\uff01]/g, '.');
  if (locale === 'ro') {
    out = out
      .replace(/\u015f/g, 'ș')
      .replace(/\u015e/g, 'Ș')
      .replace(/\u0163/g, 'ț')
      .replace(/\u0162/g, 'Ț');
  }
  return out;
}

function clampTermeSeoTitle(raw: string, locale: LocaleCode): string {
  const clean = sanitizeText(raw, locale).replace(/\s+/g, ' ').trim();
  if (clean.length <= 66) return clean;
  const cut = clean.slice(0, 65);
  const sp = cut.lastIndexOf(' ');
  return (sp >= 32 ? cut.slice(0, sp) : cut).replace(/[\s:,;·\-/&+]+$/, '').trim();
}

function clampTermeSeoExcerpt(raw: string, locale: LocaleCode): string {
  let clean = sanitizeText(raw, locale).replace(/\s+/g, ' ').trim();
  if (clean.length <= 162) return clean;
  const cut = clean.slice(0, 159);
  const sp = cut.lastIndexOf(' ');
  clean = (sp >= 95 ? cut.slice(0, sp) : cut).replace(/[\s,;:\-·]+$/, '').trim();
  if (!/[.。؟]$/.test(clean)) clean += '.';
  return clean;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function guideUrl(id: 'g-117' | 'g-118', locale: LocaleCode): string {
  const slug = GUIDE_100_SLUGS_MAP[id]?.[locale] || GUIDE_100_SLUGS_MAP[id]?.en || id;
  return `${localePrefix(locale)}/${getLocalizedDir35('guides', locale)}/${slug}`;
}

function clubUrl(canonicalVenueSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('clubs', locale)}/${getLocalizedVenueSlug35(canonicalVenueSlug, locale)}`;
}

function reggaetonUrl(locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('genres', locale)}/${getLocalizedGenreSlug35('reggaeton', locale)}`;
}

function linkTag(href: string, label: string): string {
  return `<a href="${escapeHtml(href)}" class="underline decoration-current/55 underline-offset-4 hover:opacity-75 transition-opacity">${escapeHtml(sanitizeText(label))}</a>`;
}

// ─── PILLAR g-117: TERME CAPODANNO 2027 ───────────────────────────────────────

interface TermeRendered {
  title: string;
  excerpt: string;
  sections: Array<{ heading: string; content: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

const TERME_RENDER_CACHE = new Map<string, TermeRendered>();

function renderTermeGuide(locale: LocaleCode): TermeRendered {
  const cached = TERME_RENDER_CACHE.get(locale);
  if (cached) return cached;

  const p: TermeLocalePack = TERME_PILLAR_35[locale] || TERME_PILLAR_35.en;
  const so16 = getTermeSoldOut20261216Pack(locale);
  const lxS3 = GSC_BATCH_20261206_S3_LEX[locale] || GSC_BATCH_20261206_S3_LEX.en;
  const uiS3 = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const sirmioneUrl = capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale);
  const qcMiUrl = capodannoEventPath('capodanno-qc-terme-milano-porta-romana', locale);
  const qcSpUrl = capodannoEventPath('capodanno-qc-terme-san-pellegrino', locale);
  const qcBoUrl = capodannoEventPath('capodanno-qc-terme-bormio-bagni-nuovi-vecchi', locale);
  const apricaUrl = capodannoEventPath('capodanno-world-winter-week-aprica', locale);
  const livignoUrl = capodannoEventPath('capodanno-livigno-valtellina-stalet-kosmo-mottolino', locale);
  const leccoUrl = capodannoEventPath('capodanno-lecco-orsa-maggiore-villa-lario-valsassina', locale);
  const bormioOrchideeUrl = capodannoEventPath('capodanno-bormio-residence-le-orchidee', locale);
  const baitaMotoslittaUrl = capodannoEventPath('capodanno-in-baita-motoslitta-livigno-bormio-madesimo-tonale', locale);
  const bobinoUrl = capodannoEventPath('capodanno-bobino-milano', locale);
  const justMeGardaUrl = capodannoEventPath('capodanno-justme-garda-lake', locale);
  const numberOneUrl = capodannoEventPath('capodanno-number-one-brescia', locale);
  const carlsbergUrl = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const terminusUrl = capodannoEventPath('capodanno-albergo-terminus-como', locale);
  const barchettaUrl = capodannoEventPath('capodanno-hotel-barchetta-excelsior-como', locale);
  const palaceComoUrl = capodannoEventPath('capodanno-palace-hotel-como', locale);
  const voyaUrl = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const justMeMiUrl = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const pinetaUrl = capodannoEventPath('capodanno-pineta-milano', locale);
  const termeCatUrl = capodannoCategoryPath('capodanno-terme-spa-baita-montagna', locale);
  const nyeHubUrl = capodannoPath(locale);
  const clubGuideUrl = guideUrl('g-118', locale);

  const l = p.labels;
  const st = (txt: string) => sanitizeText(txt, locale);

  const comparisonRows: Array<[string, string, string, string, string, string]> = [
    [
      'Terme di Sirmione · Thermal SPA New Year',
      'Sirmione (BS) · Piazza Don A. Piatti 1',
      l.statusConfirmed,
      `198 EUR (${uiS3.listPriceLabel}) · (20%) ${uiS3.online}`,
      l.rowSirmioneIncl,
      linkTag(sirmioneUrl, l.bookAction),
    ],
    [
      'World Winter Week Aprica (5d / 4n + Charlie Disco Club)',
      'Aprica (SO) · Valtellina',
      l.statusConfirmed,
      `399-419 EUR (${uiS3.listPriceLabel}) · (15%) ${uiS3.online}`,
      so16.rowApricaIncl,
      linkTag(apricaUrl, l.bookAction),
    ],
    [
      'Livigno (Stalet, Kosmo, Mottolino) & Super G Alpi',
      'Livigno (SO) · Campiglio · Cortina · Courmayeur',
      l.statusConfirmed,
      `70-350 EUR · ${uiS3.vip} 3.000 / 2.000 EUR (20%) ${uiS3.online}`,
      so16.rowLivignoIncl,
      linkTag(livignoUrl, l.bookAction),
    ],
    [
      'Orsa Maggiore Lecco (Lungolago Lario)',
      'Lecco (LC) · Via Lungo Lario Piave 5',
      l.statusConfirmed,
      `100-140 EUR (${uiS3.listPriceLabel}) · (20%) ${uiS3.online}`,
      so16.rowLeccoIncl,
      linkTag(leccoUrl, l.bookAction),
    ],
    [
      'Voya Rooftop Milano (20F · 85 m · CityLife)',
      'Milano (MI) · Viale Achille Papa 30',
      l.statusConfirmed,
      `300 -> 360 EUR (${uiS3.online})`,
      l.rowVoyaIncl,
      linkTag(voyaUrl, l.bookAction),
    ],
    [
      'JustMe Milano (Torre Branca)',
      'Milano (MI) · Viale Luigi Camoens 2',
      l.statusPartner,
      `80 / 300 EUR (96 / 360 EUR ${uiS3.online})`,
      l.rowJustMeMiIncl,
      linkTag(justMeMiUrl, p.milanAlts.justMeCta),
    ],
    [
      'Pineta Milano & Bobino Navigli',
      'Milano (MI) · Via Messina 38 & P.le Stazione Genova 4',
      l.statusPartner,
      `Pineta 40/160 -> 48/192 EUR · Bobino 120 -> 144 EUR (${uiS3.online})`,
      l.rowPinetaIncl,
      linkTag(bobinoUrl, l.bookAction),
    ],
    [
      'Number One Disco Franciacorta',
      'Corte Franca (BS) · Via Provinciale 1/B',
      l.statusConfirmed,
      `140 EUR (${uiS3.listPriceLabel}) · (20%) ${uiS3.online}`,
      so16.rowNumberOneIncl,
      linkTag(numberOneUrl, lxS3.qct_anc),
    ],
    [
      'JustMe Garda Lake · Just Me in Rouge',
      'Lonato del Garda (BS) · Via Lavagnone 13',
      l.statusPartner,
      `130 / 70 / 25 EUR (156 / 84 / 30 EUR ${uiS3.online})`,
      p.garda.justMeDetail,
      linkTag(justMeGardaUrl, p.garda.ctaLabel),
    ],
    [
      'QC Terme Milano Porta Romana',
      'Milano (MI) · Piazzale Medaglie d\'Oro 2',
      l.statusSoldOut,
      so16.soldOutDec9Label,
      so16.rowQcSoldOutIncl,
      linkTag(sirmioneUrl, so16.seeOpenAltAction),
    ],
    [
      'QC Terme San Pellegrino',
      'San Pellegrino Terme (BG) · Viale della Vittoria 53',
      l.statusSoldOut,
      so16.soldOutDec9Label,
      so16.rowQcSoldOutIncl,
      linkTag(sirmioneUrl, so16.seeOpenAltAction),
    ],
    [
      'QC Terme Bagni Nuovi & Bagni Vecchi Bormio',
      'Valdidentro / Bormio (SO) · Via Bagni Nuovi 7',
      l.statusSoldOut,
      so16.soldOutDec9Label,
      so16.rowQcSoldOutIncl,
      linkTag(sirmioneUrl, so16.seeOpenAltAction),
    ],
    [
      'Bormio Residence Le Orchidee & Baita Chalet dei Rododendri',
      'Bormio (SO) · Alta Valtellina',
      l.statusSoldOut,
      so16.soldOutDec16Label,
      so16.rowBormioSoldOutIncl,
      linkTag(apricaUrl, so16.seeOpenAltAction),
    ],
    [
      'Hotel Barchetta Excelsior, Albergo Terminus & Palace Como',
      'Como (CO) · Piazza Cavour 1 & Lungo Lario Trieste 14-16',
      l.statusSoldOut,
      so16.soldOutDec13Label,
      so16.rowHotelsSoldOutIncl,
      linkTag(leccoUrl, so16.seeOpenAltAction),
    ],
    [
      'Villa Fenaroli, Sheraton San Siro, Gallia, Radio Rooftop & TOM',
      'Milano & Franciacorta (BS)',
      l.statusSoldOut,
      so16.soldOutDec16Label,
      so16.rowHotelsSoldOutIncl,
      linkTag(voyaUrl, so16.seeOpenAltAction),
    ],
  ];

  const comparisonTable = `<div class="taste-table-scroll"><table class="taste-data-table">
<thead><tr><th>${escapeHtml(st(l.thSpa))}</th><th>${escapeHtml(st(l.thProvince))}</th><th>${escapeHtml(st(l.thStatus))}</th><th>${escapeHtml(st(l.thOfficialRate))}</th><th>${escapeHtml(st(l.thIncluded))}</th><th>${escapeHtml(st(l.thLink))}</th></tr></thead>
<tbody>
${comparisonRows
  .map(
    ([spa, prov, status, rate, incl, action]) =>
      `<tr><td class="font-semibold">${escapeHtml(st(spa))}</td><td>${escapeHtml(st(prov))}</td><td>${escapeHtml(st(status))}</td><td class="font-semibold whitespace-nowrap">${escapeHtml(st(rate))}</td><td>${escapeHtml(st(incl))}</td><td class="whitespace-nowrap">${action}</td></tr>`,
  )
  .join('\n')}
</tbody></table></div>`;

  const scheduleTable = `<div class="taste-table-scroll"><table class="taste-data-table">
<thead><tr><th>${escapeHtml(st(l.thTime))}</th><th>${escapeHtml(st(l.thActivity))}</th><th>${escapeHtml(st(l.thNotes))}</th></tr></thead>
<tbody>
${p.sirmione.scheduleRows
  .map(
    ([time, act, note]) =>
      `<tr><td class="font-semibold whitespace-nowrap">${escapeHtml(st(time))}</td><td>${escapeHtml(st(act))}</td><td>${escapeHtml(st(note))}</td></tr>`,
  )
  .join('\n')}
</tbody></table></div>`;

  const qcFranciacortaRows: Array<[string, string, string, string]> = [
    [
      'Terme di Sirmione · Thermal SPA New Year',
      'Sirmione (BS) · Lago di Garda',
      `198 EUR (19:00-03:00 · (20%) ${uiS3.online})`,
      linkTag(sirmioneUrl, l.bookAction),
    ],
    [
      'World Winter Week Aprica & Livigno / Super G Alpi',
      'Aprica & Livigno (SO)',
      `Aprica 399-419 EUR (15%) · Livigno & Super G ${uiS3.vip} 3.000/2.000 EUR (20%)`,
      linkTag(apricaUrl, l.bookAction),
    ],
    [
      'Orsa Maggiore Lecco & JustMe Garda Lake',
      'Lecco (LC) & Lonato del Garda (BS)',
      `Lecco 100-140 EUR · Garda 130 / 70 / 25 EUR ((20%) ${uiS3.online})`,
      linkTag(leccoUrl, l.bookAction),
    ],
    [
      `Number One Disco Franciacorta (${lxS3.nye})`,
      'Corte Franca (BS) · Franciacorta',
      so16.rowNumberOneIncl,
      linkTag(numberOneUrl, lxS3.qct_anc),
    ],
    [
      uiS3.carlsbergVoyaTitle,
      'Milano · Porta Nuova & CityLife',
      `Carlsberg 75/40 -> 90/48 EUR (${uiS3.online}) · Voya 300 -> 360 EUR (${uiS3.online})`,
      linkTag(carlsbergUrl, l.bookAction),
    ],
    [
      'QC Terme (Milano · San Pellegrino · Bormio) & Bormio Chalets',
      'Milano · Bergamo · Valtellina',
      `${l.statusSoldOut} · ${so16.soldOutDec16Label}`,
      linkTag(sirmioneUrl, so16.seeOpenAltAction),
    ],
  ];

  const qcFranciacortaTable = `<div class="taste-table-scroll"><table class="taste-data-table">
<thead><tr><th>${escapeHtml(st(l.thSpa))}</th><th>${escapeHtml(st(l.thProvince))}</th><th>${escapeHtml(st(l.thOfficialRate))}</th><th>${escapeHtml(st(l.thLink))}</th></tr></thead>
<tbody>
${qcFranciacortaRows
  .map(
    ([venue, prov, rate, action]) =>
      `<tr><td class="font-semibold">${escapeHtml(st(venue))}</td><td>${escapeHtml(st(prov))}</td><td>${escapeHtml(st(rate))}</td><td class="whitespace-nowrap">${action}</td></tr>`,
  )
  .join('\n')}
</tbody></table></div>`;

  const s1 = `<h3>${escapeHtml(st(so16.h3_bulletin))}</h3>
<p>${escapeHtml(st(so16.s1_p1))} ${linkTag(sirmioneUrl, p.sirmione.ctaLabel)} · ${linkTag(apricaUrl, 'World Winter Week Aprica (15%)')} · ${linkTag(livignoUrl, 'Livigno & Super G Alpi')} · ${linkTag(leccoUrl, 'Orsa Maggiore Lecco')} · ${linkTag(justMeGardaUrl, p.garda.ctaLabel)} · ${linkTag(voyaUrl, 'Voya Rooftop Milano (300 -> 360 EUR)')} · ${linkTag(numberOneUrl, lxS3.qct_anc)}.</p>
<p>${escapeHtml(st(so16.s1_p2))}</p>
<h3>${escapeHtml(st(p.h3[1]))}</h3>
${comparisonTable}
<h3>${escapeHtml(st(p.h3[2]))}</h3>
<p>${escapeHtml(st(p.sirmione.overview))} ${linkTag(sirmioneUrl, p.sirmione.ctaLabel)} · ${linkTag(termeCatUrl, p.logistics.categoryCta)}.</p>
<h3>${escapeHtml(st(lxS3.qct_h3_extra))}</h3>
<p>${escapeHtml(st(lxS3.qct_fee_note))}</p>
${qcFranciacortaTable}`;

  const s2 = `<h3>${escapeHtml(st(p.h3[3]))}</h3>
<p>${escapeHtml(st(p.sirmione.overview))} (${escapeHtml(st(so16.h3_bulletin))}).</p>
<p>${escapeHtml(st(p.sirmione.packageDetail))} · ${linkTag(sirmioneUrl, p.sirmione.ctaLabel)}.</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${p.sirmione.inclusions.map((item) => `<li>${escapeHtml(st(item))}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(st(p.h3[4]))}</h3>
<p>${escapeHtml(st(p.sirmione.ritualsNote))} (${escapeHtml(st(so16.seeOpenAltAction))}: 198 EUR).</p>
${scheduleTable}
<h3>${escapeHtml(st(p.h3[5]))}</h3>
<p>${escapeHtml(st(p.sirmione.etiquetteNote))} · ${escapeHtml(st(so16.rowNumberOneIncl))}.</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${p.sirmione.packingList.map((item) => `<li>${escapeHtml(st(item))}</li>`).join('\n')}
</ul>
<p>${linkTag(sirmioneUrl, p.sirmione.ctaLabel)} · ${linkTag(justMeGardaUrl, p.garda.ctaLabel)} · ${linkTag(numberOneUrl, lxS3.qct_anc)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">WhatsApp +39 351 912 7047</a>.</p>`;

  const s3 = `<h3>${escapeHtml(st(so16.h3_s3_1))}</h3>
<p>${escapeHtml(st(so16.s3_p1))} ${linkTag(qcMiUrl, `QC Terme Milano (${l.statusSoldOut})`)} · ${linkTag(qcSpUrl, `QC Terme San Pellegrino (${l.statusSoldOut})`)} · ${linkTag(qcBoUrl, `QC Terme Bormio (${l.statusSoldOut})`)}.</p>
<h3>${escapeHtml(st(so16.h3_s3_2))}</h3>
<p>${escapeHtml(st(so16.s3_p2))} ${linkTag(bormioOrchideeUrl, `Bormio Le Orchidee (${l.statusSoldOut})`)} · ${linkTag(baitaMotoslittaUrl, `Chalet dei Rododendri (${l.statusSoldOut})`)}.</p>
<h3>${escapeHtml(st(so16.h3_s3_3))}</h3>
<ol class="list-decimal pl-6 space-y-2 my-4">
${so16.s3_steps.map((step) => `<li>${escapeHtml(st(step))}</li>`).join('\n')}
</ol>
<p>${linkTag(sirmioneUrl, p.sirmione.ctaLabel)} · ${linkTag(apricaUrl, 'World Winter Week Aprica')} · ${linkTag(livignoUrl, 'Capodanno Livigno & Super G Alpi')}.</p>`;

  const s4 = `<h3>${escapeHtml(st(p.h3[9]))}</h3>
<p>${escapeHtml(st(p.garda.pairingLogic))} · ${linkTag(sirmioneUrl, p.sirmione.ctaLabel)} & ${linkTag(justMeGardaUrl, p.garda.ctaLabel)}.</p>
<h3>${escapeHtml(st(p.h3[10]))}</h3>
<p>${escapeHtml(st(p.garda.justMeDetail))} (${escapeHtml(st(so16.rowLeccoIncl))}).</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${p.garda.highlights.map((item) => `<li>${escapeHtml(st(item))}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(st(p.h3[11]))}</h3>
<p>${escapeHtml(st(p.garda.transferNote))} · ${linkTag(leccoUrl, 'Orsa Maggiore Lecco')}.</p>
<p>${linkTag(justMeGardaUrl, p.garda.ctaLabel)} · ${linkTag(sirmioneUrl, p.sirmione.ctaLabel)}.</p>`;

  const s5 = `<h3>${escapeHtml(st(so16.h3_s5_1))}</h3>
<p>${escapeHtml(st(so16.s5_p1))} ${linkTag(leccoUrl, 'Orsa Maggiore Lecco')} · ${linkTag(terminusUrl, `Terminus Como (${l.statusSoldOut})`)} · ${linkTag(barchettaUrl, `Barchetta Como (${l.statusSoldOut})`)} · ${linkTag(palaceComoUrl, `Palace Hotel Como (${l.statusSoldOut})`)}.</p>
<h3>${escapeHtml(st(so16.h3_s5_2))}</h3>
<p>${escapeHtml(st(so16.s5_p2))} ${escapeHtml(st(uiS3.voyaS3Note))} ${linkTag(voyaUrl, 'Voya Rooftop Milano (300 -> 360 EUR)')} · ${linkTag(bobinoUrl, 'Bobino Milano Legends')}.</p>
<h3>${escapeHtml(st(p.h3[14]))}</h3>
<p>${escapeHtml(st(p.milanAlts.justMePineta))} · ${linkTag(justMeMiUrl, p.milanAlts.justMeCta)} & ${linkTag(pinetaUrl, p.milanAlts.pinetaCta)}.</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${so16.s5_highlights.map((item) => `<li>${escapeHtml(st(item))}</li>`).join('\n')}
</ul>
<p>${linkTag(voyaUrl, 'Voya Rooftop Milano')} · ${linkTag(bobinoUrl, 'Bobino Milano')} · ${linkTag(leccoUrl, 'Orsa Maggiore Lecco')} · ${linkTag(justMeMiUrl, p.milanAlts.justMeCta)} · ${linkTag(pinetaUrl, p.milanAlts.pinetaCta)} · ${linkTag(clubGuideUrl, p.milanAlts.clubGuideCta)}.</p>`;

  const updatedBookingSteps = [so16.s6_step1, ...p.logistics.bookingSteps.slice(1)];
  const s6 = `<h3>${escapeHtml(st(p.h3[15]))}</h3>
<p>${escapeHtml(st(p.logistics.bookingProtocol))} (${escapeHtml(st(so16.s6_step1))}).</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${updatedBookingSteps.map((step) => `<li>${escapeHtml(st(step))}</li>`).join('\n')}
</ol>
<h3>${escapeHtml(st(p.h3[16]))}</h3>
<p>${escapeHtml(st(p.logistics.transitSirmione))} · ${linkTag(sirmioneUrl, p.sirmione.ctaLabel)}.</p>
<p>${escapeHtml(st(p.logistics.transitComoValtellina))} (${escapeHtml(st(so16.rowApricaIncl))}).</p>
<h3>${escapeHtml(st(p.h3[17]))}</h3>
<p>${escapeHtml(st(p.logistics.hubLinkNote))} · ${escapeHtml(st(so16.rowLivignoIncl))}.</p>
<p>${linkTag(nyeHubUrl, p.logistics.categoryCta)} · ${linkTag(termeCatUrl, p.sirmione.ctaLabel)} · ${linkTag(clubGuideUrl, p.milanAlts.clubGuideCta)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(st(p.logistics.whatsappCta))}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;

  const mergedFaqs: Array<[string, string]> = [
    so16.faq1,
    so16.faq2,
    p.faqs[2],
    p.faqs[3],
    so16.faq5,
    so16.faq6,
  ];

  const rendered: TermeRendered = {
    title: clampTermeSeoTitle(so16.title, locale),
    excerpt: clampTermeSeoExcerpt(so16.excerpt, locale),
    sections: [
      { heading: st(so16.h2_s1), content: s1 },
      { heading: st(p.h2[0]), content: s2 },
      { heading: st(so16.h2_s3), content: s3 },
      { heading: st(p.h2[2]), content: s4 },
      { heading: st(so16.h2_s5), content: s5 },
      { heading: st(p.h2[5]), content: s6 },
    ],
    faqs: mergedFaqs.map(([q, a]) => ({
      question: st(q),
      answer: st(a),
    })),
  };

  TERME_RENDER_CACHE.set(locale, rendered);
  return rendered;
}

// ─── PILLAR g-118: CLUBBING, DISCOTECHE & 18 PARTNER AXEL 2026/2027 ────────────

interface ClubbingRendered {
  title: string;
  excerpt: string;
  sections: Array<{ heading: string; content: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

const CLUBBING_RENDER_CACHE = new Map<string, ClubbingRendered>();

function renderClubbingGuide(locale: LocaleCode): ClubbingRendered {
  const cached = CLUBBING_RENDER_CACHE.get(locale);
  if (cached) return cached;

  const p: ClubbingLocalePack = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = p.tableLabels;

  // NYE 2027 URLs (18 partner venues + 3 closed venues)
  const justMeNyeUrl = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const pinetaNyeUrl = capodannoEventPath('capodanno-pineta-milano', locale);
  const voyaNyeUrl = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const repvblicNyeUrl = capodannoEventPath('capodanno-repvblic-milano', locale);
  const bischeriNyeUrl = capodannoEventPath('capodanno-bischeri-milano', locale);
  const gateNyeUrl = capodannoEventPath('capodanno-gate-milano', locale);
  const pelledocaNyeUrl = capodannoEventPath('capodanno-pelledoca-milano', locale);
  const bobinoNyeUrl = capodannoEventPath('capodanno-bobino-milano', locale);
  const magazziniNyeUrl = capodannoEventPath('capodanno-magazzini-generali-milano', locale);
  const theClubNyeUrl = capodannoEventPath('capodanno-the-club-milano', locale);
  const ariaNyeUrl = capodannoEventPath('capodanno-aria-club-milano', locale);
  const fiftyFiveNyeUrl = capodannoEventPath('capodanno-55-milano', locale);
  const carlsbergNyeUrl = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const hollywoodNyeUrl = capodannoEventPath('capodanno-hollywood-milano', locale);
  const elevenNyeUrl = capodannoEventPath('capodanno-11clubroom-milano', locale);
  const tocquevilleNyeUrl = capodannoEventPath('capodanno-tocqueville-13-milano', locale);
  const tomNyeUrl = capodannoEventPath('capodanno-tom-the-ordinary-market-milano', locale);
  const gattopardoNyeUrl = capodannoEventPath('capodanno-il-gattopardo-milano', locale);
  const gardaNyeUrl = capodannoEventPath('capodanno-justme-garda-lake', locale);

  const fabriqueNyeUrl = clubUrl('fabrique-milano', locale) /* evento Capodanno ritirato: la scheda ha la nota «chiuso» */;
  const ceresioNyeUrl = clubUrl('ceresio-7-milano', locale);

  // Canonical /clubs/ pages
  const justMeClubUrl = clubUrl('just-me-milano', locale);
  const pinetaClubUrl = clubUrl('pineta-club-milano', locale);
  const ariaClubUrl = clubUrl('aria-club-milano', locale);
  const voyaClubUrl = clubUrl('voya-rooftop-milan', locale);
  const fiftyFiveClubUrl = clubUrl('55-milano', locale);
  const carlsbergClubUrl = clubUrl('carlsberg-ol-milano', locale);
  const repvblicClubUrl = clubUrl('repvblic-milano', locale);
  const tocquevilleClubUrl = clubUrl('tocqueville-13-milano', locale);
  const hollywoodClubUrl = clubUrl('hollywood-club-milano', locale);
  const theClubClubUrl = clubUrl('the-club-milano', locale);
  const elevenClubUrl = clubUrl('11-clubroom', locale);
  const gattopardoClubUrl = clubUrl('gattopardo-milano', locale);
  const magazziniClubUrl = clubUrl('magazzini-generali-milano', locale);
  const bobinoClubUrl = clubUrl('bobino-milano', locale);

  const reggaetonHubUrl = reggaetonUrl(locale);
  const nyeHubUrl = capodannoPath(locale);
  const termeGuideUrl = guideUrl('g-117', locale);

  const partnerRows: Array<[string, string, string, string, string, string]> = [
    [
      `${linkTag(justMeClubUrl, 'Just Me Milano (ex Just Cavalli)')} · ${linkTag(justMeNyeUrl, 'NYE 2027')}`,
      'Parco Sempione · Viale Luigi Camoens 2 (Torre Branca)',
      'House, Commercial, Hip-Hop & Reggaeton (7/7)',
      tl.dressSmartChic,
      tl.justMeRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(pinetaClubUrl, 'Pineta Milano')} · ${linkTag(pinetaNyeUrl, 'NYE 2027')}`,
      'Porta Garibaldi / Cenisio · Via Messina 38',
      'House, Commercial, Dinner Show & Reggaeton',
      tl.dressSmartChic,
      tl.pinetaRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(voyaClubUrl, 'Voya Rooftop Milano (20° Piano)')} · ${linkTag(voyaNyeUrl, 'NYE 2027')}`,
      'Portello / CityLife · Viale Achille Papa 30',
      'Vocal House, Melodic & Rooftop Skyline',
      tl.dressBlackTie,
      tl.voyaRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(repvblicClubUrl, 'REPVBLIC Milano')} · ${linkTag(repvblicNyeUrl, 'NYE 2027')}`,
      'Repubblica · Piazza della Repubblica 12',
      'Commercial Hits, Hip-Hop & Reggaeton',
      tl.dressEveningElegance,
      tl.repvblicRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(fiftyFiveClubUrl, '55 Milano (1.000 mq Loft)')} · ${linkTag(fiftyFiveNyeUrl, 'NYE 2027')}`,
      'Sempione · Via Piero della Francesca 55',
      'Revival 80/90, Vocal House & Aperitivo',
      tl.dressSmartChic,
      tl.fiftyFiveRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(carlsbergClubUrl, 'Carlsberg Øl Milano (Capodanno per Famiglie)')} · ${linkTag(carlsbergNyeUrl, 'NYE 2027')}`,
      'Porta Nuova · Bastioni di Porta Nuova 9',
      'Family Gala Dinner, Live Show & DJ Set',
      tl.dressSmartChic,
      '75 EUR · Kids U12 40 EUR',
      tl.statusConfirmed,
    ],
    [
      `${linkTag(magazziniClubUrl, 'Magazzini Generali Milano')} · ${linkTag(magazziniNyeUrl, 'NYE 2027')}`,
      'Ripamonti / IEO · Via Pietrasanta 16',
      'We Love 2000, Club Hits & Electronic',
      tl.dressUrbanChic,
      tl.magazziniRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(bobinoClubUrl, 'Bobino Milano')} · ${linkTag(bobinoNyeUrl, 'NYE 2027')}`,
      'Navigli / Porta Genova · Piazzale Stazione Genova 4',
      'DJ Set 30+, House Revival & Aperitivo Show',
      tl.dressSmartChic,
      tl.bobinoRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(theClubClubUrl, 'The Club Milano (Brera)')} · ${linkTag(theClubNyeUrl, 'NYE 2027')}`,
      'Brera / Moscova · Corso Garibaldi 97',
      'House, Hip-Hop, Reggaeton & International',
      tl.dressSmartChic,
      tl.theClubRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(bischeriNyeUrl, 'Bischeri Milano (NYE 2027)')}`,
      'Sud / Ripamonti · Via Giuseppe Ripamonti',
      'Gala Dinner Show, Commercial & Disco',
      tl.dressEveningElegance,
      tl.bischeriRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(gateNyeUrl, 'Gate Milano (PERREO XL)')}`,
      'Isola / Scalo Farini · Via Valtellina 21',
      'Reggaeton, Dembow, Latin Urban & Hip-Hop',
      tl.dressUrbanChic,
      tl.gateRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(pelledocaNyeUrl, 'Pelledoca Milano')}`,
      'Est / Forlanini · Viale Enrico Forlanini 121',
      'Gala Dinner, Italian Revival & Dancefloor',
      tl.dressEveningElegance,
      tl.pelledocaRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(ariaClubUrl, 'Aria Club Milano (San Siro)')} · ${linkTag(ariaNyeUrl, 'NYE 2027')}`,
      'San Siro · Piazzale dello Sport 14 (150 m Stadio)',
      'Commercial, Reggaeton & Hip-Hop',
      tl.dressEveningElegance,
      tl.ariaRates,
      tl.statusBenchmark,
    ],
    [
      `${linkTag(hollywoodClubUrl, 'Hollywood Milano (Rythmoteque)')} · ${linkTag(hollywoodNyeUrl, 'NYE 2027')}`,
      'Corso Como · Corso Como 15',
      'Fashion House, Hip-Hop & Reggaeton',
      tl.dressSmartChic,
      tl.hollywoodRates,
      tl.statusBenchmark,
    ],
    [
      `${linkTag(elevenClubUrl, '11 Clubroom Milano')} · ${linkTag(elevenNyeUrl, 'NYE 2027')}`,
      'Corso Como · Via Alessio di Tocqueville 11',
      'House & Hip-Hop Lounge Boutique',
      tl.dressSmartChic,
      tl.elevenRates,
      tl.statusBenchmark,
    ],
    [
      `${linkTag(tocquevilleClubUrl, 'Tocqueville 13 Milano')} · ${linkTag(tocquevilleNyeUrl, 'NYE 2027')}`,
      'Corso Como · Via Alessio di Tocqueville 13',
      'DomPerignon Party · Hip-Hop, Reggaeton & Afrohouse',
      tl.dressSmartChic,
      tl.tocquevilleRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(tomNyeUrl, 'TOM. The Ordinary Market')}`,
      'Zona Darsena / Ticinese · Via della Chiusa 15',
      'House, Nu-Disco & Soulful Grooves',
      tl.dressEveningElegance,
      tl.tomRates,
      tl.statusTba,
    ],
    [
      `${linkTag(gattopardoClubUrl, 'Il Gattopardo Milano')} · ${linkTag(gattopardoNyeUrl, 'NYE 2027')}`,
      'Sempione · Via Piero della Francesca 47 (Ex Chiesa)',
      'House, Vocal & Commercial Deluxe',
      tl.dressBlackTie,
      tl.gattopardoRates,
      tl.statusConfirmed,
    ],
    [
      `${linkTag(gardaNyeUrl, 'JustMe Garda Lake (Lonato / Sirmione)')}`,
      'Lago di Garda · Via Lavagnone 13, Lonato del Garda (BS)',
      'Resort Clubbing, Commercial & House',
      tl.dressSmartChic,
      tl.gardaRates,
      tl.statusConfirmed,
    ],
  ];

  const partnerMatrixTable = `<div class="taste-table-scroll"><table class="taste-data-table">
<thead><tr><th>${escapeHtml(tl.thVenue)}</th><th>${escapeHtml(tl.thDistrict)}</th><th>${escapeHtml(tl.thMusic)}</th><th>${escapeHtml(tl.thDressCode)}</th><th>${escapeHtml(tl.thRates2027)}</th><th>${escapeHtml(tl.thStatus)}</th></tr></thead>
<tbody>
${partnerRows
  .map(
    ([venueHtml, district, music, dress, rates, status]) =>
      `<tr><td class="font-semibold">${venueHtml}</td><td>${escapeHtml(sanitizeText(district))}</td><td>${escapeHtml(sanitizeText(music))}</td><td>${escapeHtml(sanitizeText(dress))}</td><td class="whitespace-nowrap">${escapeHtml(sanitizeText(rates))}</td><td class="font-semibold whitespace-nowrap">${escapeHtml(sanitizeText(status))}</td></tr>`,
  )
  .join('\n')}
</tbody></table></div>`;

  const tierTable = `<div class="taste-table-scroll"><table class="taste-data-table">
<thead><tr><th>${escapeHtml(tl.thFormula)}</th><th>${escapeHtml(tl.thWeeklyRef)}</th><th>${escapeHtml(tl.thNye2027)}</th><th>${escapeHtml(tl.thRates2027)}</th></tr></thead>
<tbody>
${p.gattopardoCitylife.tierRows
  .map(
    ([club, style, weekly, nye]) =>
      `<tr><td class="font-semibold">${escapeHtml(sanitizeText(club))}</td><td>${escapeHtml(sanitizeText(style))}</td><td>${escapeHtml(sanitizeText(weekly))}</td><td>${escapeHtml(sanitizeText(nye))}</td></tr>`,
  )
  .join('\n')}
</tbody></table></div>`;

  const closedLinks = [
    fabriqueNyeUrl,
    ceresioNyeUrl,
  ];

  const closedTable = `<div class="taste-table-scroll"><table class="taste-data-table">
<thead><tr><th>${escapeHtml(tl.thClosedVenue)}</th><th>${escapeHtml(tl.thClosedStatus)}</th><th>${escapeHtml(tl.thOpenAlt)}</th></tr></thead>
<tbody>
${p.doorPolicyAndClosed.closedRows
  .map(
    ([venue, status, alts], idx) =>
      `<tr><td class="font-semibold">${linkTag(closedLinks[idx] || nyeHubUrl, venue)}</td><td>${escapeHtml(sanitizeText(status))}</td><td>${escapeHtml(sanitizeText(alts))}</td></tr>`,
  )
  .join('\n')}
</tbody></table></div>`;

  const s1 = `<h3>${escapeHtml(sanitizeText(p.h3[0]))}</h3>
<p>${escapeHtml(sanitizeText(p.intro[0]))}</p>
<p>${escapeHtml(sanitizeText(p.intro[1]))}</p>
<p>${escapeHtml(sanitizeText(p.overview.tableLead))}</p>
${partnerMatrixTable}
<h3>${escapeHtml(sanitizeText(p.h3[1]))}</h3>
<p>${escapeHtml(sanitizeText(p.overview.venueSpecsSummary))}</p>
<h3>${escapeHtml(sanitizeText(p.h3[2]))}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${p.overview.highlights.map((item) => `<li>${escapeHtml(sanitizeText(item))}</li>`).join('\n')}
</ul>`;

  const s2 = `<h3>${escapeHtml(sanitizeText(p.h3[3]))}</h3>
<p>${escapeHtml(sanitizeText(p.sempioneBreraComo.justMeLead))}</p>
<p>${linkTag(justMeClubUrl, p.sempioneBreraComo.ctas.justMeClub)} · ${linkTag(justMeNyeUrl, p.sempioneBreraComo.ctas.justMeNye)}.</p>
<h3>${escapeHtml(sanitizeText(p.h3[4]))}</h3>
<p>${escapeHtml(sanitizeText(p.sempioneBreraComo.pinetaClubLead))}</p>
<p>${escapeHtml(sanitizeText(p.sempioneBreraComo.corsoComoLead))}</p>
<h3>${escapeHtml(sanitizeText(p.h3[5]))}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${p.sempioneBreraComo.bullets.map((b) => `<li>${escapeHtml(sanitizeText(b))}</li>`).join('\n')}
</ul>
<p>${linkTag(pinetaClubUrl, p.sempioneBreraComo.ctas.pinetaClub)} · ${linkTag(theClubNyeUrl, p.sempioneBreraComo.ctas.theClubNye)} · ${linkTag(hollywoodNyeUrl, p.sempioneBreraComo.ctas.hollywoodNye)} · ${linkTag(tocquevilleNyeUrl, p.sempioneBreraComo.ctas.tocquevilleNye)} · ${linkTag(elevenClubUrl, '11 Clubroom Milano')}.</p>`;

  const s3 = `<h3>${escapeHtml(sanitizeText(p.h3[6]))}</h3>
<p>${escapeHtml(sanitizeText(p.gattopardoCitylife.gattopardoDetail))}</p>
<p>${linkTag(gattopardoClubUrl, p.gattopardoCitylife.ctas.gattopardoClub)} · ${linkTag(gattopardoNyeUrl, p.gattopardoCitylife.ctas.gattopardoNye)}.</p>
<h3>${escapeHtml(sanitizeText(p.h3[7]))}</h3>
<p>${escapeHtml(sanitizeText(p.gattopardoCitylife.voyaDetail))}</p>
${renderVoyaNyeMenuEditorialHtml(locale)}
<p>${escapeHtml(sanitizeText(p.gattopardoCitylife.fiftyFiveRepvblicDetail))}</p>
<h3>${escapeHtml(sanitizeText(p.h3[8]))}</h3>
${tierTable}
<p>${linkTag(voyaClubUrl, p.gattopardoCitylife.ctas.voyaClub)} · ${linkTag(repvblicNyeUrl, p.gattopardoCitylife.ctas.repvblicNye)} · ${linkTag(fiftyFiveNyeUrl, p.gattopardoCitylife.ctas.fiftyFiveNye)}.</p>`;

  const s4 = `<h3>${escapeHtml(sanitizeText(p.h3[9]))}</h3>
<p>${escapeHtml(sanitizeText(p.reggaetonNavigliSanSiro.gateAriaDetail))}</p>
<p>${linkTag(reggaetonHubUrl, p.reggaetonNavigliSanSiro.ctas.reggaetonHub)} · ${linkTag(gateNyeUrl, p.reggaetonNavigliSanSiro.ctas.gateNye)} · ${linkTag(ariaClubUrl, p.reggaetonNavigliSanSiro.ctas.ariaClub)}.</p>
<h3>${escapeHtml(sanitizeText(p.h3[10]))}</h3>
<p>${escapeHtml(sanitizeText(p.reggaetonNavigliSanSiro.navigliEastDetail))}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${p.reggaetonNavigliSanSiro.bullets.map((b) => `<li>${escapeHtml(sanitizeText(b))}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(sanitizeText(p.h3[11]))}</h3>
<p>${escapeHtml(sanitizeText(p.reggaetonNavigliSanSiro.gardaTomDetail))}</p>
<p>${linkTag(bobinoNyeUrl, p.reggaetonNavigliSanSiro.ctas.bobinoNye)} · ${linkTag(magazziniNyeUrl, p.reggaetonNavigliSanSiro.ctas.magazziniNye)} · ${linkTag(tomNyeUrl, 'TOM. The Ordinary Market (TBA)')} · ${linkTag(gardaNyeUrl, p.reggaetonNavigliSanSiro.ctas.gardaNye)}.</p>`;

  const s5 = `<h3>${escapeHtml(sanitizeText(p.h3[12]))}</h3>
<p>${escapeHtml(sanitizeText(p.doorPolicyAndClosed.dressCodeDetail))}</p>
<h3>${escapeHtml(sanitizeText(p.h3[13]))}</h3>
<p>${escapeHtml(sanitizeText(p.doorPolicyAndClosed.allMaleBottleDetail))}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${p.doorPolicyAndClosed.checklist.map((c) => `<li>${escapeHtml(sanitizeText(c))}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(sanitizeText(p.h3[14]))}</h3>
<p>${escapeHtml(sanitizeText(p.doorPolicyAndClosed.closedAlertDetail))}</p>
${closedTable}
<p>${linkTag(fabriqueNyeUrl, p.doorPolicyAndClosed.fabriqueNyeCta)} · ${linkTag(ceresioNyeUrl, p.doorPolicyAndClosed.ceresioNyeCta)}.</p>`;

  const s6 = `<h3>${escapeHtml(sanitizeText(p.h3[15]))}</h3>
<p>${escapeHtml(sanitizeText(p.conciergeAndTransit.conciergeDetail))}</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${p.conciergeAndTransit.steps.map((step) => `<li>${escapeHtml(sanitizeText(step))}</li>`).join('\n')}
</ol>
<h3>${escapeHtml(sanitizeText(p.h3[16]))}</h3>
<p>${escapeHtml(sanitizeText(p.conciergeAndTransit.metroParkingDetail))}</p>
<h3>${escapeHtml(sanitizeText(p.h3[17]))}</h3>
<p>${escapeHtml(sanitizeText(p.conciergeAndTransit.termeCrossLink))}</p>
<p>${linkTag(nyeHubUrl, p.conciergeAndTransit.nyeHubCta)} · ${linkTag(termeGuideUrl, p.conciergeAndTransit.termeGuideCta)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(sanitizeText(p.conciergeAndTransit.whatsappCta))}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;

  const rendered: ClubbingRendered = {
    title: sanitizeText(p.title),
    excerpt: sanitizeText(p.excerpt),
    sections: [
      { heading: sanitizeText(p.h2[0]), content: s1 },
      { heading: sanitizeText(p.h2[1]), content: s2 },
      { heading: sanitizeText(p.h2[2]), content: s3 },
      { heading: sanitizeText(p.h2[3]), content: s4 },
      { heading: sanitizeText(p.h2[4]), content: s5 },
      { heading: sanitizeText(p.h2[5]), content: s6 },
    ],
    faqs: p.faqs.map(([q, a]) => ({
      question: sanitizeText(q),
      answer: sanitizeText(a),
    })),
  };

  CLUBBING_RENDER_CACHE.set(locale, rendered);
  return rendered;
}

function buildTermeGuide(): Guide {
  const sections: GuideSection[] = [0, 1, 2, 3, 4, 5].map((idx) => ({
    id: `g-117-sec-${idx + 1}`,
    heading: createLazyLocalizedString((loc) => renderTermeGuide(loc).sections[idx].heading),
    content: createLazyLocalizedString((loc) => renderTermeGuide(loc).sections[idx].content),
  }));

  const faqs: FAQ[] = [0, 1, 2, 3, 4, 5].map((idx) => ({
    question: createLazyLocalizedString((loc) => renderTermeGuide(loc).faqs[idx].question),
    answer: createLazyLocalizedString((loc) => renderTermeGuide(loc).faqs[idx].answer),
  }));

  return {
    id: 'g-117',
    slugs: { ...(GUIDE_100_SLUGS_MAP['g-117'] as Record<LocaleCode, string>) },
    title: createLazyLocalizedString((loc) => renderTermeGuide(loc).title),
    excerpt: createLazyLocalizedString((loc) => renderTermeGuide(loc).excerpt),
    sections,
    faqs,
    relatedGenres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE],
    author: 'Nightlife Milan Editorial Desk',
    datePublished: '2026-11-20',
    dateModified: '2026-12-16',
    image: '/images/venues/editorial/qc-terme-milano-card.webp',
  };
}

function buildClubbingGuide(): Guide {
  const sections: GuideSection[] = [0, 1, 2, 3, 4, 5].map((idx) => ({
    id: `g-118-sec-${idx + 1}`,
    heading: createLazyLocalizedString((loc) => renderClubbingGuide(loc).sections[idx].heading),
    content: createLazyLocalizedString((loc) => renderClubbingGuide(loc).sections[idx].content),
  }));

  const faqs: FAQ[] = [0, 1, 2, 3, 4, 5].map((idx) => ({
    question: createLazyLocalizedString((loc) => renderClubbingGuide(loc).faqs[idx].question),
    answer: createLazyLocalizedString((loc) => renderClubbingGuide(loc).faqs[idx].answer),
  }));

  return {
    id: 'g-118',
    slugs: { ...(GUIDE_100_SLUGS_MAP['g-118'] as Record<LocaleCode, string>) },
    title: createLazyLocalizedString((loc) => renderClubbingGuide(loc).title),
    excerpt: createLazyLocalizedString((loc) => renderClubbingGuide(loc).excerpt),
    sections,
    faqs,
    relatedGenres: [
      MusicGenre.HOUSE,
      MusicGenre.COMMERCIAL,
      MusicGenre.REGGAETON,
      MusicGenre.HIP_HOP,
    ],
    author: 'Nightlife Milan Editorial Desk',
    datePublished: '2026-11-20',
    dateModified: '2026-11-20',
    image: '/images/seo-events/master/capodanno-justme-milano-torre-branca.webp',
  };
}

export const PILLAR_HEADLINE_35: Record<'g-117' | 'g-118', Record<LocaleCode, string>> = {
  'g-117': {
    en: 'Thermal Spa NYE 2027',
    it: 'Terme Capodanno 2027',
    es: 'Termas Nochevieja 2027',
    fr: 'Thermes Nouvel An 2027',
    de: 'Thermen Silvester 2027',
    pt: 'Termas Réveillon 2027',
    nl: 'Thermen & Oudjaar 2027',
    ru: 'Термы и Новый год 2027',
    tr: 'Termal ve Yılbaşı 2027',
    zh: '米兰温泉与2027跨年指南',
    ar: 'السبا ورأس السنة 2027',
    bg: 'Терми Нова година 2027',
    hr: 'Terme Nova godina 2027',
    cs: 'Lázně a Silvestr 2027',
    da: 'Kurbade og Nytår 2027',
    et: 'Termid ja Uusaasta 2027',
    fi: 'Kylpylät Uusivuosi 2027',
    el: 'Θέρμες Πρωτοχρονιά 2027',
    hu: 'Termál Szilveszter 2027',
    ga: 'Spánna Oíche Chinn 2027',
    lv: 'Termas un Jaungads 2027',
    lt: 'Termos ir Naujieji 2027',
    mt: 'Terme Ewwel Sena 2027',
    pl: 'Termy i Sylwester 2027',
    ro: 'Terme și Revelion 2027',
    sk: 'Kúpele a Silvester 2027',
    sl: 'Terme Silvestrovo 2027',
    sv: 'Kurbad och Nyår 2027',
    no: 'Termalbad Nyttår 2027',
    is: 'Böð og áramót 2027',
    uk: 'Терми і Новий рік 2027',
    sq: 'Terme e Viti i Ri 2027',
    sr: 'Terme Nova godina 2027',
    bs: 'Terme Nova godina 2027',
    mk: 'Терми Нова година 2027',
  },
  'g-118': {
    en: 'Milan Partner Clubs & VIP 2027',
    it: 'Discoteche Partner Milano 2027',
    es: 'Clubs Asociados y VIP Milán 2027',
    fr: 'Clubs Partenaires Milan 2027',
    de: 'Partnerclubs & VIP Mailand 2027',
    pt: 'Clubes Parceiros Milão VIP 2027',
    nl: 'Partnerclubs & VIP Milaan 2027',
    ru: 'Клубы-партнеры и VIP Милан 2027',
    tr: 'Milano Partner Kulüpler VIP 2027',
    zh: '米兰18家合作夜店VIP指南2027',
    ar: 'أندية ميلانو الشريكة VIP 2027',
    bg: 'Партньорски клубове Милано 2027',
    hr: 'Partnerski klubovi Milano 2027',
    cs: 'Partnerské kluby Milán VIP 2027',
    da: 'Partnerklubber & VIP Milano 2027',
    et: 'Milano partnerklubid ja VIP 2027',
    fi: 'Kumppaniklubit ja VIP Milano 2027',
    el: 'Συνεργαζόμενα Κλαμπ Μιλάνο 2027',
    hu: 'Milánói partnerklubok VIP 2027',
    ga: 'Clubanna Milano agus VIP 2027',
    lv: 'Milānas partnerklubi un VIP 2027',
    lt: 'Milano partnerių klubai VIP 2027',
    mt: 'Klabbs Sħab u VIP Milan 2027',
    pl: 'Kluby partnerskie Mediolan 2027',
    ro: 'Cluburi Partenere Milano 2027',
    sk: 'Partnerské kluby Miláno VIP 2027',
    sl: 'Partnerski klubi Milano 2027',
    sv: 'Partnerklubbar & VIP Milano 2027',
    no: 'Partnerklubber & VIP Milano 2027',
    is: 'Samstarfsklúbbar Mílanó 2027',
    uk: 'Партнерські клуби Мілан 2027',
    sq: 'Klubet Partnere dhe VIP 2027',
    sr: 'Partnerski klubovi Milano 2027',
    bs: 'Partnerski klubovi Milano 2027',
    mk: 'Партнерски клубови Милано 2027',
  },
};

export function getPillarDisplayHeadline(
  guideId: 'g-117' | 'g-118',
  locale: LocaleCode,
): string {
  return PILLAR_HEADLINE_35[guideId]?.[locale] || PILLAR_HEADLINE_35[guideId]?.en || '';
}

export const GSC_PILLAR_GUIDES_20261120: Guide[] = [
  buildTermeGuide(),
  buildClubbingGuide(),
];
