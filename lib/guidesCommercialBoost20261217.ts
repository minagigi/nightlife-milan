import type { LocaleCode } from './i18n/localeRegistry';
import { capodannoCategoryPath, capodannoEventPath } from './capodanno/routes';
import { christmasVoyaPath } from './christmas/voya35';
import { orthodoxNyeJustMePath } from './orthodox-nye/justme35';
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
import { GSC_GUIDE_G194_THEMED_LEX } from './i18n/pillarGuide20261217G194';
import { GSC_GUIDE_G195_PHILIPPS_LEX } from './i18n/pillarGuide20261217G195';
import { GSC_GUIDE_G196_JUSTME_LEX } from './i18n/pillarGuide20261217G196';
import { GSC_GUIDE_G197_PINETA_LEX } from './i18n/pillarGuide20261217G197';
import { GSC_GUIDE_G198_TOURISTS_NYE_LEX } from './i18n/pillarGuide20261217G198';
import { GSC_GUIDE_G199_TOURISTS_NIGHTS_LEX } from './i18n/pillarGuide20261217G199';
import { GSC_GUIDE_G200_ULTRAVIO_LEX } from './i18n/pillarGuide20261217G200';
import { GSC_GUIDE_G201_SUPERPARTES_LEX } from './i18n/pillarGuide20261217G201';
import { GSC_GUIDE_G202_THIRTIES_LEX } from './i18n/pillarGuide20261217G202';

export function getCommercialBoost20261217DisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  switch (guideId) {
    case 'g-194':
      return sanitizeOpusText((GSC_GUIDE_G194_THEMED_LEX[locale] || GSC_GUIDE_G194_THEMED_LEX.en).disp, locale);
    case 'g-195':
      return sanitizeOpusText((GSC_GUIDE_G195_PHILIPPS_LEX[locale] || GSC_GUIDE_G195_PHILIPPS_LEX.en).disp, locale);
    case 'g-196':
      return sanitizeOpusText((GSC_GUIDE_G196_JUSTME_LEX[locale] || GSC_GUIDE_G196_JUSTME_LEX.en).disp, locale);
    case 'g-197':
      return sanitizeOpusText((GSC_GUIDE_G197_PINETA_LEX[locale] || GSC_GUIDE_G197_PINETA_LEX.en).disp, locale);
    case 'g-198':
      return sanitizeOpusText((GSC_GUIDE_G198_TOURISTS_NYE_LEX[locale] || GSC_GUIDE_G198_TOURISTS_NYE_LEX.en).disp, locale);
    case 'g-199':
      return sanitizeOpusText((GSC_GUIDE_G199_TOURISTS_NIGHTS_LEX[locale] || GSC_GUIDE_G199_TOURISTS_NIGHTS_LEX.en).disp, locale);
    case 'g-200':
      return sanitizeOpusText((GSC_GUIDE_G200_ULTRAVIO_LEX[locale] || GSC_GUIDE_G200_ULTRAVIO_LEX.en).disp, locale);
    case 'g-201':
      return sanitizeOpusText((GSC_GUIDE_G201_SUPERPARTES_LEX[locale] || GSC_GUIDE_G201_SUPERPARTES_LEX.en).disp, locale);
    case 'g-202':
      return sanitizeOpusText((GSC_GUIDE_G202_THIRTIES_LEX[locale] || GSC_GUIDE_G202_THIRTIES_LEX.en).disp, locale);
    default:
      return null;
  }
}

function renderGuideG194(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G194_THEMED_LEX[locale] || GSC_GUIDE_G194_THEMED_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-speciale', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), "Philipp's Plein Couture 350 / 70 EUR", locale)} · ${opusLinkTag(capodannoEventPath('capodanno-pineta-milano', locale), 'Pineta Moulin Rouge 160 / 40 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), 'Voya Rooftop 20F 300 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-195', locale), "Philipp's Dinner Show", locale)} · ${opusLinkTag(opusGuideUrl('g-196', locale), 'Just Me Gatsby 2027', locale)} · ${opusLinkTag(opusGuideUrl('g-197', locale), 'Pineta Moulin Rouge 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale)} · ${opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale)} · ${opusLinkTag(opusGenreUrl('house', locale), opusGenreLabel('house', 'House', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-194', lx, primaryHref, secondaryHref, 'Themed NYE 2027', crossLinks, zoneLinks, locale);
}

function renderGuideG195(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G195_PHILIPPS_LEX[locale] || GSC_GUIDE_G195_PHILIPPS_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-philipps-milano', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-locali-cenone-milano', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(opusHubUrl('/clubs/philipps-milano', locale), "Philipp's Milano Club", locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), 'Just Me 300 / 80 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), 'Voya Rooftop 20F 300 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-200', locale), 'Ultra-VIP 10k 2027', locale)} · ${opusLinkTag(opusGuideUrl('g-202', locale), '30s Just Me & Philipp\'s', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale)} · ${opusLinkTag(opusZoneUrl('brera', locale), opusZoneLabel('brera', 'Brera', locale), locale)} · ${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusGenreUrl('house', locale), opusGenreLabel('house', 'House', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-tables', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-195', lx, primaryHref, secondaryHref, "Philipp's Dinner Show", crossLinks, zoneLinks, locale);
}

function renderGuideG196(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G196_JUSTME_LEX[locale] || GSC_GUIDE_G196_JUSTME_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const secondaryHref = orthodoxNyeJustMePath(locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(secondaryHref, '13.01.2027 Just Me', locale)} · ${opusLinkTag(opusHubUrl('/clubs/just-me-milan', locale), 'Just Me Milano 7/7', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), "Philipp's Plein Hotel", locale)} · ${opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), 'Voya Rooftop 20F', locale)} · ${opusLinkTag(opusGuideUrl('g-202', locale), '30s NYE 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale)} · ${opusLinkTag(opusZoneUrl('citylife-portello', locale), opusZoneLabel('citylife-portello', 'CityLife & Portello', locale), locale)} · ${opusLinkTag(opusGenreUrl('commercial', locale), opusGenreLabel('commercial', 'Commercial', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-196', lx, primaryHref, secondaryHref, '13.01.2027 Just Me', crossLinks, zoneLinks, locale);
}

function renderGuideG197(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G197_PINETA_LEX[locale] || GSC_GUIDE_G197_PINETA_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-pineta-milano', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(opusHubUrl('/clubs/pineta-milan', locale), 'Pineta Milano', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), 'Voya Rooftop 20F (M5)', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), 'Just Me 300 / 80 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-194', locale), 'Themed NYE 2027', locale)} · ${opusLinkTag(opusGuideUrl('g-162', locale), 'University & Voya 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale)} · ${opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale)} · ${opusLinkTag(opusZoneUrl('citylife-portello', locale), opusZoneLabel('citylife-portello', 'CityLife & Portello', locale), locale)} · ${opusLinkTag(opusGenreUrl('reggaeton', locale), opusGenreLabel('reggaeton', 'Reggaeton', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-197', lx, primaryHref, secondaryHref, 'Pineta Moulin Rouge', crossLinks, zoneLinks, locale);
}

function renderGuideG198(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G198_TOURISTS_NYE_LEX[locale] || GSC_GUIDE_G198_TOURISTS_NYE_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-2027', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(christmasVoyaPath(locale), '25.12 Voya Rooftop 100 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), 'Just Me Torre Branca', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), "Philipp's Plein Hotel", locale)} · ${opusLinkTag(capodannoEventPath('capodanno-carlsberg-ol-milano', locale), 'Carlsberg ØL 75 / 40 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-199', locale), 'Milan Tourist Nights', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('citylife-portello', locale), opusZoneLabel('citylife-portello', 'CityLife & Portello', locale), locale)} · ${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('duomo', locale), opusZoneLabel('duomo', 'Duomo', locale), locale)} · ${opusLinkTag(opusHubUrl('/rooftops', locale), 'Voya Rooftop 20F', locale)} · ${opusLinkTag(opusHubUrl('/concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-198', lx, primaryHref, secondaryHref, 'Capodanno 2027', crossLinks, zoneLinks, locale);
}

function renderGuideG199(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G199_TOURISTS_NIGHTS_LEX[locale] || GSC_GUIDE_G199_TOURISTS_NIGHTS_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = opusHubUrl('/events/international', locale);
  const secondaryHref = opusHubUrl('/rooftops', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(secondaryHref, 'Voya Rooftop 20F', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), 'Voya 31.12 300 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), 'Just Me Torre Branca', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), "Philipp's Dinner Show", locale)} · ${opusLinkTag(capodannoEventPath('capodanno-pineta-milano', locale), 'Pineta Milano', locale)} · ${opusLinkTag(opusGuideUrl('g-198', locale), 'Holiday Tourists NYE', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale)} · ${opusLinkTag(opusZoneUrl('citylife-portello', locale), opusZoneLabel('citylife-portello', 'CityLife & Portello', locale), locale)} · ${opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale)} · ${opusLinkTag(opusHubUrl('/concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-199', lx, primaryHref, secondaryHref, 'Voya Rooftop 20F', crossLinks, zoneLinks, locale);
}

function renderGuideG200(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G200_ULTRAVIO_LEX[locale] || GSC_GUIDE_G200_ULTRAVIO_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-philipps-milano', locale);
  const secondaryHref = opusHubUrl('/vip-tables', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), 'Just Me Super Privé 5.000 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), 'Voya Rooftop 20F (85 m)', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-pineta-milano', locale), 'Pineta Console 1.500 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-201', locale), 'Super Partes Concierge', locale)} · ${opusLinkTag(opusGuideUrl('g-186', locale), 'Desk Luis', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale)} · ${opusLinkTag(opusZoneUrl('brera', locale), opusZoneLabel('brera', 'Brera', locale), locale)} · ${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('citylife-portello', locale), opusZoneLabel('citylife-portello', 'CityLife & Portello', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-200', lx, primaryHref, secondaryHref, 'Ultra-VIP 10k', crossLinks, zoneLinks, locale);
}

function renderGuideG201(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G201_SUPERPARTES_LEX[locale] || GSC_GUIDE_G201_SUPERPARTES_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = opusHubUrl('/concierge', locale);
  const secondaryHref = opusHubUrl('/vip-concierge', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), 'Voya Rooftop 20F 300 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), "Philipp's Plein Hotel 350 EUR", locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), 'Just Me 300 / 80 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-pineta-milano', locale), 'Pineta 160 / 40 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-carlsberg-ol-milano', locale), 'Carlsberg ØL 75 / 40 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-186', locale), 'Luis Concierge', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('duomo', locale), opusZoneLabel('duomo', 'Duomo', locale), locale)} · ${opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale)} · ${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('citylife-portello', locale), opusZoneLabel('citylife-portello', 'CityLife & Portello', locale), locale)} · ${opusLinkTag(secondaryHref, ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-201', lx, primaryHref, secondaryHref, 'Super Partes Concierge', crossLinks, zoneLinks, locale);
}

function renderGuideG202(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G202_THIRTIES_LEX[locale] || GSC_GUIDE_G202_THIRTIES_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-over-30-40-milano', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), "Philipp's Plein Hotel 350 / 70 EUR", locale)} · ${opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), 'Voya Rooftop 20F 300 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-55-milano', locale), '55 Milano 160 / 100 EUR', locale)} · ${opusLinkTag(opusHubUrl('/single-pass', locale), 'Single Pass 30s', locale)} · ${opusLinkTag(opusGuideUrl('g-181', locale), 'Over 30 & 40 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale)} · ${opusLinkTag(opusZoneUrl('brera', locale), opusZoneLabel('brera', 'Brera', locale), locale)} · ${opusLinkTag(opusGenreUrl('house', locale), opusGenreLabel('house', 'House', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-202', lx, primaryHref, secondaryHref, '30s & Over 30 2027', crossLinks, zoneLinks, locale);
}

export function applyCommercialBoostGuides20261217(guidesList: Guide[]): void {
  const specs = [
    {
      id: 'g-194',
      renderer: renderGuideG194,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.LIVE_MUSIC],
      hero: '/images/guides-editorial/just-me-vip-table.webp',
    },
    {
      id: 'g-195',
      renderer: renderGuideG195,
      genres: [MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC, MusicGenre.COMMERCIAL],
      hero: '/images/guides-editorial/philipps-plein-bottle-parade.webp',
    },
    {
      id: 'g-196',
      renderer: renderGuideG196,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.HIP_HOP],
      hero: '/images/seo-events/master/capodanno-justme-milano-torre-branca.webp',
    },
    {
      id: 'g-197',
      renderer: renderGuideG197,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.REGGAETON, MusicGenre.HOUSE],
      hero: '/images/guides-editorial/pineta-dancefloor.webp',
    },
    {
      id: 'g-198',
      renderer: renderGuideG198,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.LIVE_MUSIC],
      hero: '/images/seo-events/master/voya-rooftop-nye-2027-05.webp',
    },
    {
      id: 'g-199',
      renderer: renderGuideG199,
      genres: [MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC, MusicGenre.COMMERCIAL],
      hero: '/images/pillars/intent-international-02.webp',
    },
    {
      id: 'g-200',
      renderer: renderGuideG200,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.HIP_HOP],
      hero: '/images/guides-editorial/philipps-plein-chandeliers.webp',
    },
    {
      id: 'g-201',
      renderer: renderGuideG201,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.LIVE_MUSIC],
      hero: '/images/pillars/concierge-hero.webp',
    },
    {
      id: 'g-202',
      renderer: renderGuideG202,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.LIVE_MUSIC],
      hero: '/images/pillars/intent-21plus-02.webp',
    },
  ];
  for (const sp of specs) {
    if (!guidesList.some((g) => g.id === sp.id)) {
      const guide = buildLazyOpusGuide(sp.id, sp.renderer, sp.genres, sp.hero);
      guide.datePublished = '2026-12-17';
      guide.dateModified = '2026-12-17';
      guidesList.push(guide);
    }
  }
}
