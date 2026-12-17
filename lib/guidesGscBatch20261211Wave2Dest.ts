import type { LocaleCode } from './i18n/localeRegistry';
import { capodannoCategoryPath, capodannoEventPath } from './capodanno/routes';
import { GSC_BATCH_20261206_S3_UI_35 } from './i18n/pillarGuides20261206S3';
import { MusicGenre, type Guide } from './types';
import {
  buildLazyOpusGuide,
  opusGenreLabel,
  opusGenreUrl,
  opusGuideUrl,
  opusHubUrl,
  opusLinkTag,
  opusZoneLabel,
  opusZoneUrl,
  renderOpusWaveGuide,
  sanitizeOpusText,
  type RenderedOpusGuide,
} from './guidesOpusWaveCommon20261211';
import { GSC_GUIDE_G178_LAGODIGARDA_LEX } from './i18n/pillarGuide20261211G178';
import { GSC_GUIDE_G179_COMOLECCOMAGGIORE_LEX } from './i18n/pillarGuide20261211G179';
import { GSC_GUIDE_G180_MONTAGNALOMBARDIA_LEX } from './i18n/pillarGuide20261211G180';
import { GSC_GUIDE_G181_OVER304050REVIVAL_LEX } from './i18n/pillarGuide20261211G181';

export function getGsc20261211Wave2DestDisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  if (guideId === 'g-178') {
    const lx = GSC_GUIDE_G178_LAGODIGARDA_LEX[locale] || GSC_GUIDE_G178_LAGODIGARDA_LEX.en;
    return sanitizeOpusText(lx.disp, locale);
  }
  if (guideId === 'g-179') {
    const lx = GSC_GUIDE_G179_COMOLECCOMAGGIORE_LEX[locale] || GSC_GUIDE_G179_COMOLECCOMAGGIORE_LEX.en;
    return sanitizeOpusText(lx.disp, locale);
  }
  if (guideId === 'g-180') {
    const lx = GSC_GUIDE_G180_MONTAGNALOMBARDIA_LEX[locale] || GSC_GUIDE_G180_MONTAGNALOMBARDIA_LEX.en;
    return sanitizeOpusText(lx.disp, locale);
  }
  if (guideId === 'g-181') {
    const lx = GSC_GUIDE_G181_OVER304050REVIVAL_LEX[locale] || GSC_GUIDE_G181_OVER304050REVIVAL_LEX.en;
    return sanitizeOpusText(lx.disp, locale);
  }
  return null;
}

function renderGuideG178(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G178_LAGODIGARDA_LEX[locale] || GSC_GUIDE_G178_LAGODIGARDA_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-justme-garda-lake', locale);
  const masterHref = capodannoCategoryPath('capodanno-2027', locale);
  const single4050Href = capodannoCategoryPath('capodanno-single-over-40-50-milano', locale);
  const singlePassHref = opusHubUrl('/single-pass', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(single4050Href, 'Single Over 40 & 50', locale)} · ${opusLinkTag(singlePassHref, 'Single Pass 2027', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-55-milano', locale), '55 Milano 100 / 160 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), 'JustMe Garda Lake', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale), 'Terme di Sirmione 198 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-179', locale), 'Lake Como, Lecco & Lake Maggiore NYE 2027', locale)} · ${opusLinkTag(opusGuideUrl('g-171', locale), 'Singles Milan 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale)} · ${opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale)} · ${opusLinkTag(opusGenreUrl('commercial', locale), opusGenreLabel('commercial', 'Commercial', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-178', lx, primaryHref, masterHref, 'Capodanno 2027', crossLinks, zoneLinks, locale);
}

function renderGuideG179(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G179_COMOLECCOMAGGIORE_LEX[locale] || GSC_GUIDE_G179_COMOLECCOMAGGIORE_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoCategoryPath('capodanno-lombardia', locale);
  const masterHref = capodannoCategoryPath('capodanno-2027', locale);
  const single4050Href = capodannoCategoryPath('capodanno-single-over-40-50-milano', locale);
  const singlePassHref = opusHubUrl('/single-pass', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(single4050Href, 'Single Over 40 & 50', locale)} · ${opusLinkTag(singlePassHref, 'Single Pass 2027', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-55-milano', locale), '55 Milano 100 / 160 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), 'JustMe Garda Lake', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale), 'Terme di Sirmione 198 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-180', locale), 'Lombardy Alps NYE 2027', locale)} · ${opusLinkTag(opusGuideUrl('g-171', locale), 'Singles Milan 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale)} · ${opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale)} · ${opusLinkTag(opusGenreUrl('commercial', locale), opusGenreLabel('commercial', 'Commercial', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-179', lx, primaryHref, masterHref, 'Capodanno 2027', crossLinks, zoneLinks, locale);
}

function renderGuideG180(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G180_MONTAGNALOMBARDIA_LEX[locale] || GSC_GUIDE_G180_MONTAGNALOMBARDIA_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoCategoryPath('capodanno-terme-spa-baita-montagna', locale);
  const masterHref = capodannoCategoryPath('capodanno-2027', locale);
  const single4050Href = capodannoCategoryPath('capodanno-single-over-40-50-milano', locale);
  const singlePassHref = opusHubUrl('/single-pass', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(single4050Href, 'Single Over 40 & 50', locale)} · ${opusLinkTag(singlePassHref, 'Single Pass 2027', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-55-milano', locale), '55 Milano 100 / 160 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), 'JustMe Garda Lake', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale), 'Terme di Sirmione 198 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-181', locale), 'Over 30, 40 & 50 NYE Milan 2027', locale)} · ${opusLinkTag(opusGuideUrl('g-171', locale), 'Singles Milan 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale)} · ${opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale)} · ${opusLinkTag(opusGenreUrl('commercial', locale), opusGenreLabel('commercial', 'Commercial', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-180', lx, primaryHref, masterHref, 'Capodanno 2027', crossLinks, zoneLinks, locale);
}

function renderGuideG181(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G181_OVER304050REVIVAL_LEX[locale] || GSC_GUIDE_G181_OVER304050REVIVAL_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoCategoryPath('capodanno-over-30-40-milano', locale);
  const masterHref = capodannoCategoryPath('capodanno-2027', locale);
  const single4050Href = capodannoCategoryPath('capodanno-single-over-40-50-milano', locale);
  const singlePassHref = opusHubUrl('/single-pass', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), 'Just Me Torre Branca 300 / 80 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), "Philipp's Plein Hotel 350 / 70 EUR", locale)} · ${opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), 'Voya Rooftop 20F 300 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-55-milano', locale), '55 Milano 100 / 160 EUR', locale)} · ${opusLinkTag(single4050Href, 'Single Over 40 & 50', locale)} · ${opusLinkTag(singlePassHref, 'Single Pass 2027', locale)} · ${opusLinkTag(opusGuideUrl('g-202', locale), "30s NYE Just Me & Philipp's", locale)} · ${opusLinkTag(opusGuideUrl('g-171', locale), 'Singles Milan 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale)} · ${opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale)} · ${opusLinkTag(opusGenreUrl('commercial', locale), opusGenreLabel('commercial', 'Commercial', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-181', lx, primaryHref, masterHref, 'Capodanno 2027', crossLinks, zoneLinks, locale);
}

export function applyGscGuidesBatch20261211Wave2Dest(guidesList: Guide[]): void {
  const specs = [
    { id: 'g-178', renderer: renderGuideG178, genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC], hero: '/images/seo-events/master/terme-sirmione-03.webp' },
    { id: 'g-179', renderer: renderGuideG179, genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC], hero: '/images/seo-events/master/barchetta-como-real-01.webp' },
    { id: 'g-180', renderer: renderGuideG180, genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC], hero: '/images/seo-events/master/chalet-dei-rododendri-bormio-01.webp' },
    { id: 'g-181', renderer: renderGuideG181, genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC], hero: '/images/seo-events/master/fiftyfive-milano-dj-01.webp' },
  ];
  for (const sp of specs) {
    if (!guidesList.some((g) => g.id === sp.id)) {
      guidesList.push(buildLazyOpusGuide(sp.id, sp.renderer, sp.genres, sp.hero));
    }
  }
}
