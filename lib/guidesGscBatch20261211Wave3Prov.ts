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
import { GSC_GUIDE_G182_PAVIACREMONAFRANCIACORTA_LEX } from './i18n/pillarGuide20261211G182';
import { GSC_GUIDE_G183_AGRITURISMOHOTEL_LEX } from './i18n/pillarGuide20261211G183';
import { GSC_GUIDE_G184_NAVIGLIDARSENA_LEX } from './i18n/pillarGuide20261211G184';
import { GSC_GUIDE_G185_LATINOREGGAETON_LEX } from './i18n/pillarGuide20261211G185';

export function getGsc20261211Wave3ProvDisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  if (guideId === 'g-182') {
    const lx = GSC_GUIDE_G182_PAVIACREMONAFRANCIACORTA_LEX[locale] || GSC_GUIDE_G182_PAVIACREMONAFRANCIACORTA_LEX.en;
    return sanitizeOpusText(lx.disp, locale);
  }
  if (guideId === 'g-183') {
    const lx = GSC_GUIDE_G183_AGRITURISMOHOTEL_LEX[locale] || GSC_GUIDE_G183_AGRITURISMOHOTEL_LEX.en;
    return sanitizeOpusText(lx.disp, locale);
  }
  if (guideId === 'g-184') {
    const lx = GSC_GUIDE_G184_NAVIGLIDARSENA_LEX[locale] || GSC_GUIDE_G184_NAVIGLIDARSENA_LEX.en;
    return sanitizeOpusText(lx.disp, locale);
  }
  if (guideId === 'g-185') {
    const lx = GSC_GUIDE_G185_LATINOREGGAETON_LEX[locale] || GSC_GUIDE_G185_LATINOREGGAETON_LEX.en;
    return sanitizeOpusText(lx.disp, locale);
  }
  return null;
}

function renderGuideG182(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G182_PAVIACREMONAFRANCIACORTA_LEX[locale] || GSC_GUIDE_G182_PAVIACREMONAFRANCIACORTA_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoCategoryPath('capodanno-lombardia', locale);
  const masterHref = capodannoCategoryPath('capodanno-2027', locale);
  const single4050Href = capodannoCategoryPath('capodanno-single-over-40-50-milano', locale);
  const singlePassHref = opusHubUrl('/single-pass', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(single4050Href, 'Single Over 40 & 50', locale)} · ${opusLinkTag(singlePassHref, 'Single Pass 2027', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-55-milano', locale), '55 Milano 100 / 160 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), 'JustMe Garda Lake', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale), 'Terme di Sirmione 198 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-183', locale), 'Agriturismo, Farmhouses & Hotel+Dinner Packages 2027', locale)} · ${opusLinkTag(opusGuideUrl('g-171', locale), 'Singles Milan 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale)} · ${opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale)} · ${opusLinkTag(opusGenreUrl('commercial', locale), opusGenreLabel('commercial', 'Commercial', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-182', lx, primaryHref, masterHref, 'Capodanno 2027', crossLinks, zoneLinks, locale);
}

function renderGuideG183(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G183_AGRITURISMOHOTEL_LEX[locale] || GSC_GUIDE_G183_AGRITURISMOHOTEL_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoCategoryPath('capodanno-hotel-5-stelle-ville-castelli', locale);
  const masterHref = capodannoCategoryPath('capodanno-2027', locale);
  const single4050Href = capodannoCategoryPath('capodanno-single-over-40-50-milano', locale);
  const singlePassHref = opusHubUrl('/single-pass', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(single4050Href, 'Single Over 40 & 50', locale)} · ${opusLinkTag(singlePassHref, 'Single Pass 2027', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-55-milano', locale), '55 Milano 100 / 160 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), 'JustMe Garda Lake', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale), 'Terme di Sirmione 198 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-184', locale), 'Navigli, Darsena & Tortona NYE 2027', locale)} · ${opusLinkTag(opusGuideUrl('g-171', locale), 'Singles Milan 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale)} · ${opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale)} · ${opusLinkTag(opusGenreUrl('commercial', locale), opusGenreLabel('commercial', 'Commercial', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-183', lx, primaryHref, masterHref, 'Capodanno 2027', crossLinks, zoneLinks, locale);
}

function renderGuideG184(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G184_NAVIGLIDARSENA_LEX[locale] || GSC_GUIDE_G184_NAVIGLIDARSENA_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoCategoryPath('capodanno-locali-cenone-milano', locale);
  const masterHref = capodannoCategoryPath('capodanno-2027', locale);
  const single4050Href = capodannoCategoryPath('capodanno-single-over-40-50-milano', locale);
  const singlePassHref = opusHubUrl('/single-pass', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(single4050Href, 'Single Over 40 & 50', locale)} · ${opusLinkTag(singlePassHref, 'Single Pass 2027', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-55-milano', locale), '55 Milano 100 / 160 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), 'JustMe Garda Lake', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale), 'Terme di Sirmione 198 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-185', locale), 'Latin, Reggaeton & Hip-Hop NYE Milan 2027', locale)} · ${opusLinkTag(opusGuideUrl('g-171', locale), 'Singles Milan 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale)} · ${opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale)} · ${opusLinkTag(opusGenreUrl('commercial', locale), opusGenreLabel('commercial', 'Commercial', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-184', lx, primaryHref, masterHref, 'Capodanno 2027', crossLinks, zoneLinks, locale);
}

function renderGuideG185(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G185_LATINOREGGAETON_LEX[locale] || GSC_GUIDE_G185_LATINOREGGAETON_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoCategoryPath('capodanno-latino-reggaeton-hiphop-milano', locale);
  const masterHref = capodannoCategoryPath('capodanno-2027', locale);
  const single4050Href = capodannoCategoryPath('capodanno-single-over-40-50-milano', locale);
  const singlePassHref = opusHubUrl('/single-pass', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(single4050Href, 'Single Over 40 & 50', locale)} · ${opusLinkTag(singlePassHref, 'Single Pass 2027', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-55-milano', locale), '55 Milano 100 / 160 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), 'JustMe Garda Lake', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale), 'Terme di Sirmione 198 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-182', locale), 'Pavia, Cremona, Lodi & Franciacorta NYE 2027', locale)} · ${opusLinkTag(opusGuideUrl('g-171', locale), 'Singles Milan 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale)} · ${opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale)} · ${opusLinkTag(opusGenreUrl('commercial', locale), opusGenreLabel('commercial', 'Commercial', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-185', lx, primaryHref, masterHref, 'Capodanno 2027', crossLinks, zoneLinks, locale);
}

export function applyGscGuidesBatch20261211Wave3Prov(guidesList: Guide[]): void {
  const specs = [
    { id: 'g-182', renderer: renderGuideG182, genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC], hero: '/images/venues/editorial/le-rotonde-garlasco-card.webp' },
    { id: 'g-183', renderer: renderGuideG183, genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC], hero: '/images/seo-events/master/agriturismo-dolce-luna-milano-01.webp' },
    { id: 'g-184', renderer: renderGuideG184, genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC], hero: '/images/seo-events/master/bobino-milano-live-01.webp' },
    { id: 'g-185', renderer: renderGuideG185, genres: [MusicGenre.REGGAETON, MusicGenre.HIP_HOP], hero: '/images/seo-events/master/gate-milano.webp' },
  ];
  for (const sp of specs) {
    if (!guidesList.some((g) => g.id === sp.id)) {
      guidesList.push(buildLazyOpusGuide(sp.id, sp.renderer, sp.genres, sp.hero));
    }
  }
}
