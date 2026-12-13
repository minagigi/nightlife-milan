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
import { GSC_GUIDE_G174_SINGLE4050_LEX } from './i18n/pillarGuide20261211G174';
import { GSC_GUIDE_G175_SINGLEGARDAMONTAGNA_LEX } from './i18n/pillarGuide20261211G175';
import { GSC_GUIDE_G176_SINGLESOCIALPASS_LEX } from './i18n/pillarGuide20261211G176';
import { GSC_GUIDE_G177_LOCALSINGLE365_LEX } from './i18n/pillarGuide20261211G177';

export function getGsc20261211Wave1SingleDisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  if (guideId === 'g-174') {
    const lx = GSC_GUIDE_G174_SINGLE4050_LEX[locale] || GSC_GUIDE_G174_SINGLE4050_LEX.en;
    return sanitizeOpusText(lx.disp, locale);
  }
  if (guideId === 'g-175') {
    const lx = GSC_GUIDE_G175_SINGLEGARDAMONTAGNA_LEX[locale] || GSC_GUIDE_G175_SINGLEGARDAMONTAGNA_LEX.en;
    return sanitizeOpusText(lx.disp, locale);
  }
  if (guideId === 'g-176') {
    const lx = GSC_GUIDE_G176_SINGLESOCIALPASS_LEX[locale] || GSC_GUIDE_G176_SINGLESOCIALPASS_LEX.en;
    return sanitizeOpusText(lx.disp, locale);
  }
  if (guideId === 'g-177') {
    const lx = GSC_GUIDE_G177_LOCALSINGLE365_LEX[locale] || GSC_GUIDE_G177_LOCALSINGLE365_LEX.en;
    return sanitizeOpusText(lx.disp, locale);
  }
  return null;
}

function renderGuideG174(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G174_SINGLE4050_LEX[locale] || GSC_GUIDE_G174_SINGLE4050_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoCategoryPath('capodanno-single-over-40-50-milano', locale);
  const masterHref = capodannoCategoryPath('capodanno-2027', locale);
  const single4050Href = capodannoCategoryPath('capodanno-single-over-40-50-milano', locale);
  const singlePassHref = opusHubUrl('/single-pass', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(single4050Href, 'Single Over 40 & 50', locale)} · ${opusLinkTag(singlePassHref, 'Single Pass 2027', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-55-milano', locale), '55 Milano 100 / 160 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), 'JustMe Garda Lake', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale), 'Terme di Sirmione 198 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-175', locale), 'Singles NYE Escapes 2027', locale)} · ${opusLinkTag(opusGuideUrl('g-171', locale), 'Singles Milan 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale)} · ${opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale)} · ${opusLinkTag(opusGenreUrl('commercial', locale), opusGenreLabel('commercial', 'Commercial', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-174', lx, primaryHref, masterHref, 'Capodanno 2027', crossLinks, zoneLinks, locale);
}

function renderGuideG175(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G175_SINGLEGARDAMONTAGNA_LEX[locale] || GSC_GUIDE_G175_SINGLEGARDAMONTAGNA_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-justme-garda-lake', locale);
  const masterHref = capodannoCategoryPath('capodanno-2027', locale);
  const single4050Href = capodannoCategoryPath('capodanno-single-over-40-50-milano', locale);
  const singlePassHref = opusHubUrl('/single-pass', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(single4050Href, 'Single Over 40 & 50', locale)} · ${opusLinkTag(singlePassHref, 'Single Pass 2027', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-55-milano', locale), '55 Milano 100 / 160 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), 'JustMe Garda Lake', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale), 'Terme di Sirmione 198 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-176', locale), 'Singles Shared Tables & WhatsApp Mini-Groups 2027', locale)} · ${opusLinkTag(opusGuideUrl('g-171', locale), 'Singles Milan 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale)} · ${opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale)} · ${opusLinkTag(opusGenreUrl('commercial', locale), opusGenreLabel('commercial', 'Commercial', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-175', lx, primaryHref, masterHref, 'Capodanno 2027', crossLinks, zoneLinks, locale);
}

function renderGuideG176(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G176_SINGLESOCIALPASS_LEX[locale] || GSC_GUIDE_G176_SINGLESOCIALPASS_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = opusHubUrl('/single-pass', locale);
  const masterHref = capodannoCategoryPath('capodanno-2027', locale);
  const single4050Href = capodannoCategoryPath('capodanno-single-over-40-50-milano', locale);
  const singlePassHref = opusHubUrl('/single-pass', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(single4050Href, 'Single Over 40 & 50', locale)} · ${opusLinkTag(singlePassHref, 'Single Pass 2027', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-55-milano', locale), '55 Milano 100 / 160 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), 'JustMe Garda Lake', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale), 'Terme di Sirmione 198 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-177', locale), 'Milan Singles Bars, Clubs & Events', locale)} · ${opusLinkTag(opusGuideUrl('g-171', locale), 'Singles Milan 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale)} · ${opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale)} · ${opusLinkTag(opusGenreUrl('commercial', locale), opusGenreLabel('commercial', 'Commercial', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-176', lx, primaryHref, masterHref, 'Capodanno 2027', crossLinks, zoneLinks, locale);
}

function renderGuideG177(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G177_LOCALSINGLE365_LEX[locale] || GSC_GUIDE_G177_LOCALSINGLE365_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = opusHubUrl('/single-pass', locale);
  const masterHref = capodannoCategoryPath('capodanno-2027', locale);
  const single4050Href = capodannoCategoryPath('capodanno-single-over-40-50-milano', locale);
  const singlePassHref = opusHubUrl('/single-pass', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(single4050Href, 'Single Over 40 & 50', locale)} · ${opusLinkTag(singlePassHref, 'Single Pass 2027', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-55-milano', locale), '55 Milano 100 / 160 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), 'JustMe Garda Lake', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale), 'Terme di Sirmione 198 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-174', locale), 'Singles Over 40 & 50 NYE 2027', locale)} · ${opusLinkTag(opusGuideUrl('g-171', locale), 'Singles Milan 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale)} · ${opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale)} · ${opusLinkTag(opusGenreUrl('commercial', locale), opusGenreLabel('commercial', 'Commercial', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-177', lx, primaryHref, masterHref, 'Capodanno 2027', crossLinks, zoneLinks, locale);
}

export function applyGscGuidesBatch20261211Wave1Single(guidesList: Guide[]): void {
  const specs = [
    { id: 'g-174', renderer: renderGuideG174, genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC], hero: '/images/seo-events/master/fiftyfive-milano-cena-01.webp' },
    { id: 'g-175', renderer: renderGuideG175, genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC], hero: '/images/seo-events/master/terme-sirmione-02.webp' },
    { id: 'g-176', renderer: renderGuideG176, genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC], hero: '/images/seo-events/master/repvblic-gallery-01-v1.webp' },
    { id: 'g-177', renderer: renderGuideG177, genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC], hero: '/images/guides-editorial/just-me-pavilion.webp' },
  ];
  for (const sp of specs) {
    if (!guidesList.some((g) => g.id === sp.id)) {
      guidesList.push(buildLazyOpusGuide(sp.id, sp.renderer, sp.genres, sp.hero));
    }
  }
}
