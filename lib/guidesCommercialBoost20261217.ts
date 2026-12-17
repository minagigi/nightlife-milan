import type { LocaleCode } from './i18n/localeRegistry';
import { capodannoCategoryPath, capodannoEventPath } from './capodanno/routes';
import { christmasVoyaPath } from './christmas/voya35';
import { orthodoxNyeJustMePath } from './orthodox-nye/justme35';
import { GSC_BATCH_20261206_S3_UI_35 } from './i18n/pillarGuides20261206S3';
import { COMMERCIAL_BOOST_NAV_35 } from './i18n/commercialBoostNav35_20261217';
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
import { GSC_GUIDE_G162_UNIVERSITY_LEX } from './i18n/pillarGuide20261217G162';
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
    case 'g-162':
      return sanitizeOpusText((GSC_GUIDE_G162_UNIVERSITY_LEX[locale] || GSC_GUIDE_G162_UNIVERSITY_LEX.en).disp, locale);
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

function joinEditorialSentence(intro: string, links: string[], andWord: string): string {
  if (links.length === 0) return '';
  if (links.length === 1) return `<p>${intro}: ${links[0]}.</p>`;
  const head = links.slice(0, -1).join(', ');
  const tail = links[links.length - 1];
  return `<p>${intro}: ${head} ${andWord} ${tail}.</p>`;
}

function dispOf(guideId: string, locale: LocaleCode): string {
  return getCommercialBoost20261217DisplayHeadline(guideId, locale) || 'Capodanno 2027';
}

function renderGuideG194(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G194_THEMED_LEX[locale] || GSC_GUIDE_G194_THEMED_LEX.en;
  const nav = COMMERCIAL_BOOST_NAV_35[locale] || COMMERCIAL_BOOST_NAV_35.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-speciale', locale);
  const crossLinks = joinEditorialSentence(
    nav.cross_intro,
    [
      opusLinkTag(primaryHref, nav.anc_justme, locale),
      opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), nav.anc_philipps, locale),
      opusLinkTag(capodannoEventPath('capodanno-pineta-milano', locale), nav.anc_pineta, locale),
      opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), nav.anc_voya, locale),
      opusLinkTag(opusGuideUrl('g-195', locale), dispOf('g-195', locale), locale),
      opusLinkTag(opusGuideUrl('g-196', locale), dispOf('g-196', locale), locale),
      opusLinkTag(opusGuideUrl('g-197', locale), dispOf('g-197', locale), locale),
    ],
    nav.and_word,
  );
  const zoneLinks = joinEditorialSentence(
    nav.zone_intro,
    [
      opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale),
      opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale),
      opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale),
      opusLinkTag(opusGenreUrl('house', locale), opusGenreLabel('house', 'House', locale), locale),
      opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale),
    ],
    nav.and_word,
  );
  return renderOpusWaveGuide('g-194', lx, primaryHref, secondaryHref, lx.disp, crossLinks, zoneLinks, locale);
}

function renderGuideG195(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G195_PHILIPPS_LEX[locale] || GSC_GUIDE_G195_PHILIPPS_LEX.en;
  const nav = COMMERCIAL_BOOST_NAV_35[locale] || COMMERCIAL_BOOST_NAV_35.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-philipps-milano', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-locali-cenone-milano', locale);
  const crossLinks = joinEditorialSentence(
    nav.cross_intro,
    [
      opusLinkTag(primaryHref, nav.anc_philipps, locale),
      opusLinkTag(opusHubUrl('/clubs/philipps-milano', locale), "Philipp's Milano", locale),
      opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), nav.anc_justme, locale),
      opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), nav.anc_voya, locale),
      opusLinkTag(opusGuideUrl('g-200', locale), dispOf('g-200', locale), locale),
      opusLinkTag(opusGuideUrl('g-202', locale), dispOf('g-202', locale), locale),
    ],
    nav.and_word,
  );
  const zoneLinks = joinEditorialSentence(
    nav.zone_intro,
    [
      opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale),
      opusLinkTag(opusZoneUrl('isola', locale), opusZoneLabel('isola', 'Isola', locale), locale),
      opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale),
      opusLinkTag(opusGenreUrl('house', locale), opusGenreLabel('house', 'House', locale), locale),
      opusLinkTag(opusHubUrl('/vip-tables', locale), nav.anc_viptables, locale),
    ],
    nav.and_word,
  );
  return renderOpusWaveGuide('g-195', lx, primaryHref, secondaryHref, lx.disp, crossLinks, zoneLinks, locale);
}

function renderGuideG196(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G196_JUSTME_LEX[locale] || GSC_GUIDE_G196_JUSTME_LEX.en;
  const nav = COMMERCIAL_BOOST_NAV_35[locale] || COMMERCIAL_BOOST_NAV_35.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const secondaryHref = orthodoxNyeJustMePath(locale);
  const crossLinks = joinEditorialSentence(
    nav.cross_intro,
    [
      opusLinkTag(primaryHref, nav.anc_justme, locale),
      opusLinkTag(secondaryHref, nav.anc_justme_orth, locale),
      opusLinkTag(opusHubUrl('/clubs/just-me-milan', locale), 'Just Me Milano', locale),
      opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), nav.anc_philipps, locale),
      opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), nav.anc_voya, locale),
      opusLinkTag(opusGuideUrl('g-202', locale), dispOf('g-202', locale), locale),
    ],
    nav.and_word,
  );
  const zoneLinks = joinEditorialSentence(
    nav.zone_intro,
    [
      opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale),
      opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale),
      opusLinkTag(opusZoneUrl('citylife-portello', locale), opusZoneLabel('citylife-portello', 'CityLife & Portello', locale), locale),
      opusLinkTag(opusGenreUrl('commercial', locale), opusGenreLabel('commercial', 'Commercial', locale), locale),
      opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale),
    ],
    nav.and_word,
  );
  return renderOpusWaveGuide('g-196', lx, primaryHref, secondaryHref, nav.anc_justme_orth, crossLinks, zoneLinks, locale);
}

function renderGuideG197(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G197_PINETA_LEX[locale] || GSC_GUIDE_G197_PINETA_LEX.en;
  const nav = COMMERCIAL_BOOST_NAV_35[locale] || COMMERCIAL_BOOST_NAV_35.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-pineta-milano', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const crossLinks = joinEditorialSentence(
    nav.cross_intro,
    [
      opusLinkTag(primaryHref, nav.anc_pineta, locale),
      opusLinkTag(opusHubUrl('/clubs/pineta-milan', locale), 'Pineta Milano', locale),
      opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), nav.anc_voya, locale),
      opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), nav.anc_justme, locale),
      opusLinkTag(opusGuideUrl('g-194', locale), dispOf('g-194', locale), locale),
      opusLinkTag(opusGuideUrl('g-162', locale), dispOf('g-162', locale), locale),
    ],
    nav.and_word,
  );
  const zoneLinks = joinEditorialSentence(
    nav.zone_intro,
    [
      opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale),
      opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale),
      opusLinkTag(opusZoneUrl('citylife-portello', locale), opusZoneLabel('citylife-portello', 'CityLife & Portello', locale), locale),
      opusLinkTag(opusGenreUrl('reggaeton', locale), opusGenreLabel('reggaeton', 'Reggaeton', locale), locale),
      opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale),
    ],
    nav.and_word,
  );
  return renderOpusWaveGuide('g-197', lx, primaryHref, secondaryHref, lx.disp, crossLinks, zoneLinks, locale);
}

function renderGuideG198(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G198_TOURISTS_NYE_LEX[locale] || GSC_GUIDE_G198_TOURISTS_NYE_LEX.en;
  const nav = COMMERCIAL_BOOST_NAV_35[locale] || COMMERCIAL_BOOST_NAV_35.en;
  const primaryHref = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-2027', locale);
  const crossLinks = joinEditorialSentence(
    nav.cross_intro,
    [
      opusLinkTag(primaryHref, nav.anc_voya, locale),
      opusLinkTag(christmasVoyaPath(locale), nav.anc_voya_xmas, locale),
      opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), nav.anc_justme, locale),
      opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), nav.anc_philipps, locale),
      opusLinkTag(capodannoEventPath('capodanno-carlsberg-ol-milano', locale), nav.anc_carlsberg, locale),
      opusLinkTag(opusGuideUrl('g-199', locale), dispOf('g-199', locale), locale),
    ],
    nav.and_word,
  );
  const zoneLinks = joinEditorialSentence(
    nav.zone_intro,
    [
      opusLinkTag(opusZoneUrl('citylife-portello', locale), opusZoneLabel('citylife-portello', 'CityLife & Portello', locale), locale),
      opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale),
      opusLinkTag(opusZoneUrl('duomo', locale), opusZoneLabel('duomo', 'Duomo', locale), locale),
      opusLinkTag(opusHubUrl('/rooftops', locale), nav.anc_rooftops, locale),
      opusLinkTag(opusHubUrl('/concierge', locale), nav.anc_concierge, locale),
    ],
    nav.and_word,
  );
  return renderOpusWaveGuide('g-198', lx, primaryHref, secondaryHref, lx.disp, crossLinks, zoneLinks, locale);
}

function renderGuideG199(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G199_TOURISTS_NIGHTS_LEX[locale] || GSC_GUIDE_G199_TOURISTS_NIGHTS_LEX.en;
  const nav = COMMERCIAL_BOOST_NAV_35[locale] || COMMERCIAL_BOOST_NAV_35.en;
  const primaryHref = opusHubUrl('/events/international', locale);
  const secondaryHref = opusHubUrl('/rooftops', locale);
  const crossLinks = joinEditorialSentence(
    nav.cross_intro,
    [
      opusLinkTag(primaryHref, nav.anc_intl, locale),
      opusLinkTag(secondaryHref, nav.anc_rooftops, locale),
      opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), nav.anc_voya, locale),
      opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), nav.anc_justme, locale),
      opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), nav.anc_philipps, locale),
      opusLinkTag(capodannoEventPath('capodanno-pineta-milano', locale), nav.anc_pineta, locale),
      opusLinkTag(opusGuideUrl('g-198', locale), dispOf('g-198', locale), locale),
    ],
    nav.and_word,
  );
  const zoneLinks = joinEditorialSentence(
    nav.zone_intro,
    [
      opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale),
      opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale),
      opusLinkTag(opusZoneUrl('citylife-portello', locale), opusZoneLabel('citylife-portello', 'CityLife & Portello', locale), locale),
      opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale),
      opusLinkTag(opusHubUrl('/concierge', locale), nav.anc_concierge, locale),
    ],
    nav.and_word,
  );
  return renderOpusWaveGuide('g-199', lx, primaryHref, secondaryHref, nav.anc_rooftops, crossLinks, zoneLinks, locale);
}

function renderGuideG200(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G200_ULTRAVIO_LEX[locale] || GSC_GUIDE_G200_ULTRAVIO_LEX.en;
  const nav = COMMERCIAL_BOOST_NAV_35[locale] || COMMERCIAL_BOOST_NAV_35.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-philipps-milano', locale);
  const secondaryHref = opusHubUrl('/vip-tables', locale);
  const crossLinks = joinEditorialSentence(
    nav.cross_intro,
    [
      opusLinkTag(primaryHref, nav.anc_philipps, locale),
      opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), nav.anc_justme, locale),
      opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), nav.anc_voya, locale),
      opusLinkTag(capodannoEventPath('capodanno-pineta-milano', locale), nav.anc_pineta, locale),
      opusLinkTag(capodannoEventPath('capodanno-super-g-cortina', locale), nav.anc_cortina, locale),
      opusLinkTag(opusGuideUrl('g-201', locale), dispOf('g-201', locale), locale),
    ],
    nav.and_word,
  );
  const zoneLinks = joinEditorialSentence(
    nav.zone_intro,
    [
      opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale),
      opusLinkTag(opusZoneUrl('isola', locale), opusZoneLabel('isola', 'Isola', locale), locale),
      opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale),
      opusLinkTag(opusZoneUrl('citylife-portello', locale), opusZoneLabel('citylife-portello', 'CityLife & Portello', locale), locale),
      opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale),
    ],
    nav.and_word,
  );
  return renderOpusWaveGuide('g-200', lx, primaryHref, secondaryHref, nav.anc_viptables, crossLinks, zoneLinks, locale);
}

function renderGuideG201(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G201_SUPERPARTES_LEX[locale] || GSC_GUIDE_G201_SUPERPARTES_LEX.en;
  const nav = COMMERCIAL_BOOST_NAV_35[locale] || COMMERCIAL_BOOST_NAV_35.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = opusHubUrl('/concierge', locale);
  const secondaryHref = opusHubUrl('/vip-concierge', locale);
  const crossLinks = joinEditorialSentence(
    nav.cross_intro,
    [
      opusLinkTag(primaryHref, nav.anc_concierge, locale),
      opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), nav.anc_voya, locale),
      opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), nav.anc_philipps, locale),
      opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), nav.anc_justme, locale),
      opusLinkTag(capodannoEventPath('capodanno-pineta-milano', locale), nav.anc_pineta, locale),
      opusLinkTag(capodannoEventPath('capodanno-carlsberg-ol-milano', locale), nav.anc_carlsberg, locale),
    ],
    nav.and_word,
  );
  const zoneLinks = joinEditorialSentence(
    nav.zone_intro,
    [
      opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale),
      opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale),
      opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale),
      opusLinkTag(opusZoneUrl('citylife-portello', locale), opusZoneLabel('citylife-portello', 'CityLife & Portello', locale), locale),
      opusLinkTag(secondaryHref, ui.ancVipConcierge, locale),
    ],
    nav.and_word,
  );
  return renderOpusWaveGuide('g-201', lx, primaryHref, secondaryHref, nav.anc_concierge, crossLinks, zoneLinks, locale);
}

function renderGuideG202(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G202_THIRTIES_LEX[locale] || GSC_GUIDE_G202_THIRTIES_LEX.en;
  const nav = COMMERCIAL_BOOST_NAV_35[locale] || COMMERCIAL_BOOST_NAV_35.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-over-30-40-milano', locale);
  const crossLinks = joinEditorialSentence(
    nav.cross_intro,
    [
      opusLinkTag(primaryHref, nav.anc_justme, locale),
      opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), nav.anc_philipps, locale),
      opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), nav.anc_voya, locale),
      opusLinkTag(capodannoEventPath('capodanno-55-milano', locale), nav.anc_55, locale),
      opusLinkTag(opusHubUrl('/single-pass', locale), nav.anc_singlepass, locale),
      opusLinkTag(opusGuideUrl('g-195', locale), dispOf('g-195', locale), locale),
    ],
    nav.and_word,
  );
  const zoneLinks = joinEditorialSentence(
    nav.zone_intro,
    [
      opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale),
      opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale),
      opusLinkTag(opusZoneUrl('isola', locale), opusZoneLabel('isola', 'Isola', locale), locale),
      opusLinkTag(opusGenreUrl('house', locale), opusGenreLabel('house', 'House', locale), locale),
      opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale),
    ],
    nav.and_word,
  );
  return renderOpusWaveGuide('g-202', lx, primaryHref, secondaryHref, lx.disp, crossLinks, zoneLinks, locale);
}

function renderGuideG162(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G162_UNIVERSITY_LEX[locale] || GSC_GUIDE_G162_UNIVERSITY_LEX.en;
  const nav = COMMERCIAL_BOOST_NAV_35[locale] || COMMERCIAL_BOOST_NAV_35.en;
  const primaryHref = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-rooftop-milano', locale);
  const crossLinks = joinEditorialSentence(
    nav.cross_intro,
    [
      opusLinkTag(primaryHref, nav.anc_voya, locale),
      opusLinkTag(capodannoEventPath('capodanno-pineta-milano', locale), nav.anc_pineta, locale),
      opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), nav.anc_justme, locale),
      opusLinkTag(capodannoEventPath('capodanno-bobino-milano', locale), nav.anc_bobino, locale),
      opusLinkTag(opusHubUrl('/single-pass', locale), nav.anc_singlepass, locale),
      opusLinkTag(opusGuideUrl('g-197', locale), dispOf('g-197', locale), locale),
    ],
    nav.and_word,
  );
  const zoneLinks = joinEditorialSentence(
    nav.zone_intro,
    [
      opusLinkTag(opusZoneUrl('citylife-portello', locale), opusZoneLabel('citylife-portello', 'CityLife & Portello', locale), locale),
      opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale),
      opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale),
      opusLinkTag(opusHubUrl('/rooftops', locale), nav.anc_rooftops, locale),
      opusLinkTag(opusHubUrl('/concierge', locale), nav.anc_concierge, locale),
    ],
    nav.and_word,
  );
  return renderOpusWaveGuide('g-162', lx, primaryHref, secondaryHref, nav.anc_rooftops, crossLinks, zoneLinks, locale);
}

export function applyCommercialBoostGuides20261217(guidesList: Guide[]): void {
  const specs = [
    {
      id: 'g-162',
      renderer: renderGuideG162,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.REGGAETON],
      hero: '/images/seo-events/master/voya-rooftop-nye-2027-04.webp',
      datePublished: '2026-12-08',
    },
    {
      id: 'g-194',
      renderer: renderGuideG194,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.LIVE_MUSIC],
      hero: '/images/guides-editorial/just-me-vip-table.webp',
      datePublished: '2026-12-17',
    },
    {
      id: 'g-195',
      renderer: renderGuideG195,
      genres: [MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC, MusicGenre.COMMERCIAL],
      hero: '/images/guides-editorial/philipps-plein-bottle-parade.webp',
      datePublished: '2026-12-17',
    },
    {
      id: 'g-196',
      renderer: renderGuideG196,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.HIP_HOP],
      hero: '/images/seo-events/master/capodanno-justme-milano-torre-branca.webp',
      datePublished: '2026-12-17',
    },
    {
      id: 'g-197',
      renderer: renderGuideG197,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.REGGAETON, MusicGenre.HOUSE],
      hero: '/images/guides-editorial/pineta-dancefloor.webp',
      datePublished: '2026-12-17',
    },
    {
      id: 'g-198',
      renderer: renderGuideG198,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.LIVE_MUSIC],
      hero: '/images/seo-events/master/voya-rooftop-nye-2027-05.webp',
      datePublished: '2026-12-17',
    },
    {
      id: 'g-199',
      renderer: renderGuideG199,
      genres: [MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC, MusicGenre.COMMERCIAL],
      hero: '/images/pillars/intent-international-02.webp',
      datePublished: '2026-12-17',
    },
    {
      id: 'g-200',
      renderer: renderGuideG200,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.HIP_HOP],
      hero: '/images/guides-editorial/philipps-plein-chandeliers.webp',
      datePublished: '2026-12-17',
    },
    {
      id: 'g-201',
      renderer: renderGuideG201,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.LIVE_MUSIC],
      hero: '/images/pillars/concierge-hero.webp',
      datePublished: '2026-12-17',
    },
    {
      id: 'g-202',
      renderer: renderGuideG202,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.LIVE_MUSIC],
      hero: '/images/pillars/intent-21plus-02.webp',
      datePublished: '2026-12-17',
    },
  ];
  for (const sp of specs) {
    if (!guidesList.some((g) => g.id === sp.id)) {
      const guide = buildLazyOpusGuide(sp.id, sp.renderer, sp.genres, sp.hero);
      guide.datePublished = sp.datePublished;
      guide.dateModified = '2026-12-17';
      guidesList.push(guide);
    }
  }
}
