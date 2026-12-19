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
import { PARTNER_GUIDE_G204_VOYA_LEX } from './i18n/partnerAvailableBoost20261219G204';
import { PARTNER_GUIDE_G205_PLEIN_LEX } from './i18n/partnerAvailableBoost20261219G205';
import { PARTNER_GUIDE_G206_JUSTME3_LEX } from './i18n/partnerAvailableBoost20261219G206';
import { PARTNER_GUIDE_G207_AVAILABLE_LEX } from './i18n/partnerAvailableBoost20261219G207';
import { PARTNER_GUIDE_G208_TOCQ_CORSO_COMO_LEX } from './i18n/partnerAvailableBoost20261219G208';
import { PARTNER_GUIDE_G209_55_BOBINO_MIB_LEX } from './i18n/partnerAvailableBoost20261219G209';

export const PARTNER_AVAILABLE_20261219_IDS = [
  'g-204',
  'g-205',
  'g-206',
  'g-207',
  'g-208',
  'g-209',
] as const;

export function getPartnerAvailable20261219DisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  switch (guideId) {
    case 'g-204':
      return sanitizeOpusText((PARTNER_GUIDE_G204_VOYA_LEX[locale] || PARTNER_GUIDE_G204_VOYA_LEX.en).disp, locale);
    case 'g-205':
      return sanitizeOpusText((PARTNER_GUIDE_G205_PLEIN_LEX[locale] || PARTNER_GUIDE_G205_PLEIN_LEX.en).disp, locale);
    case 'g-206':
      return sanitizeOpusText((PARTNER_GUIDE_G206_JUSTME3_LEX[locale] || PARTNER_GUIDE_G206_JUSTME3_LEX.en).disp, locale);
    case 'g-207':
      return sanitizeOpusText((PARTNER_GUIDE_G207_AVAILABLE_LEX[locale] || PARTNER_GUIDE_G207_AVAILABLE_LEX.en).disp, locale);
    case 'g-208':
      return sanitizeOpusText(
        (PARTNER_GUIDE_G208_TOCQ_CORSO_COMO_LEX[locale] || PARTNER_GUIDE_G208_TOCQ_CORSO_COMO_LEX.en).disp,
        locale,
      );
    case 'g-209':
      return sanitizeOpusText(
        (PARTNER_GUIDE_G209_55_BOBINO_MIB_LEX[locale] || PARTNER_GUIDE_G209_55_BOBINO_MIB_LEX.en).disp,
        locale,
      );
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
  return getPartnerAvailable20261219DisplayHeadline(guideId, locale) || 'Capodanno 2027';
}

function renderGuideG204(locale: LocaleCode): RenderedOpusGuide {
  const lx = PARTNER_GUIDE_G204_VOYA_LEX[locale] || PARTNER_GUIDE_G204_VOYA_LEX.en;
  const nav = COMMERCIAL_BOOST_NAV_35[locale] || COMMERCIAL_BOOST_NAV_35.en;
  const primaryHref = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-rooftop-milano', locale);
  const crossLinks = joinEditorialSentence(
    nav.cross_intro,
    [
      opusLinkTag(primaryHref, nav.anc_voya, locale),
      opusLinkTag(christmasVoyaPath(locale), nav.anc_voya_xmas, locale),
      opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), nav.anc_justme, locale),
      opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), nav.anc_philipps, locale),
      opusLinkTag(opusGuideUrl('g-207', locale), dispOf('g-207', locale), locale),
    ],
    nav.and_word,
  );
  const zoneLinks = joinEditorialSentence(
    nav.zone_intro,
    [
      opusLinkTag(opusZoneUrl('citylife-portello', locale), opusZoneLabel('citylife-portello', 'CityLife & Portello', locale), locale),
      opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale),
      opusLinkTag(opusHubUrl('/rooftops', locale), nav.anc_rooftops, locale),
      opusLinkTag(opusHubUrl('/concierge', locale), nav.anc_concierge, locale),
    ],
    nav.and_word,
  );
  return renderOpusWaveGuide('g-204', lx, primaryHref, secondaryHref, nav.anc_rooftops, crossLinks, zoneLinks, locale);
}

function renderGuideG205(locale: LocaleCode): RenderedOpusGuide {
  const lx = PARTNER_GUIDE_G205_PLEIN_LEX[locale] || PARTNER_GUIDE_G205_PLEIN_LEX.en;
  const nav = COMMERCIAL_BOOST_NAV_35[locale] || COMMERCIAL_BOOST_NAV_35.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-philipps-milano', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-locali-cenone-milano', locale);
  const crossLinks = joinEditorialSentence(
    nav.cross_intro,
    [
      opusLinkTag(primaryHref, nav.anc_philipps, locale),
      opusLinkTag(opusHubUrl('/clubs/philipps-milano', locale), "Philipp's Milano · The Plein Hotel", locale),
      opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), nav.anc_justme, locale),
      opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), nav.anc_voya, locale),
      opusLinkTag(opusGuideUrl('g-208', locale), dispOf('g-208', locale), locale),
    ],
    nav.and_word,
  );
  const zoneLinks = joinEditorialSentence(
    nav.zone_intro,
    [
      opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale),
      opusLinkTag(opusZoneUrl('brera', locale), opusZoneLabel('brera', 'Brera', locale), locale),
      opusLinkTag(opusGenreUrl('house', locale), opusGenreLabel('house', 'House', locale), locale),
      opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale),
    ],
    nav.and_word,
  );
  return renderOpusWaveGuide('g-205', lx, primaryHref, secondaryHref, nav.anc_viptables, crossLinks, zoneLinks, locale);
}

function renderGuideG206(locale: LocaleCode): RenderedOpusGuide {
  const lx = PARTNER_GUIDE_G206_JUSTME3_LEX[locale] || PARTNER_GUIDE_G206_JUSTME3_LEX.en;
  const nav = COMMERCIAL_BOOST_NAV_35[locale] || COMMERCIAL_BOOST_NAV_35.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const secondaryHref = capodannoEventPath('capodanno-justme-garda-lake', locale);
  const crossLinks = joinEditorialSentence(
    nav.cross_intro,
    [
      opusLinkTag(primaryHref, nav.anc_justme, locale),
      opusLinkTag(secondaryHref, 'JustMe Garda Lake (31/12)', locale),
      opusLinkTag(orthodoxNyeJustMePath(locale), nav.anc_justme_orth, locale),
      opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), nav.anc_philipps, locale),
      opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), nav.anc_voya, locale),
    ],
    nav.and_word,
  );
  const zoneLinks = joinEditorialSentence(
    nav.zone_intro,
    [
      opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale),
      opusLinkTag(opusHubUrl('/clubs/just-me-milan', locale), 'Just Me Milano', locale),
      opusLinkTag(opusHubUrl('/vip-tables', locale), nav.anc_viptables, locale),
      opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale),
    ],
    nav.and_word,
  );
  return renderOpusWaveGuide('g-206', lx, primaryHref, secondaryHref, 'JustMe Garda Lake', crossLinks, zoneLinks, locale);
}

function renderGuideG207(locale: LocaleCode): RenderedOpusGuide {
  const lx = PARTNER_GUIDE_G207_AVAILABLE_LEX[locale] || PARTNER_GUIDE_G207_AVAILABLE_LEX.en;
  const nav = COMMERCIAL_BOOST_NAV_35[locale] || COMMERCIAL_BOOST_NAV_35.en;
  const primaryHref = capodannoCategoryPath('capodanno-2027', locale);
  const secondaryHref = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const crossLinks = joinEditorialSentence(
    nav.cross_intro,
    [
      opusLinkTag(secondaryHref, nav.anc_justme, locale),
      opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), nav.anc_voya, locale),
      opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), nav.anc_philipps, locale),
      opusLinkTag(capodannoEventPath('capodanno-tocqueville-13-milano', locale), 'Tocqueville 13 (DomPerignon Party)', locale),
      opusLinkTag(opusGuideUrl('g-204', locale), dispOf('g-204', locale), locale),
    ],
    nav.and_word,
  );
  const zoneLinks = joinEditorialSentence(
    nav.zone_intro,
    [
      opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale),
      opusLinkTag(opusZoneUrl('citylife-portello', locale), opusZoneLabel('citylife-portello', 'CityLife & Portello', locale), locale),
      opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale),
      opusLinkTag(opusHubUrl('/concierge', locale), nav.anc_concierge, locale),
    ],
    nav.and_word,
  );
  return renderOpusWaveGuide('g-207', lx, primaryHref, secondaryHref, nav.anc_justme, crossLinks, zoneLinks, locale);
}

function renderGuideG208(locale: LocaleCode): RenderedOpusGuide {
  const lx = PARTNER_GUIDE_G208_TOCQ_CORSO_COMO_LEX[locale] || PARTNER_GUIDE_G208_TOCQ_CORSO_COMO_LEX.en;
  const nav = COMMERCIAL_BOOST_NAV_35[locale] || COMMERCIAL_BOOST_NAV_35.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-tocqueville-13-milano', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const crossLinks = joinEditorialSentence(
    nav.cross_intro,
    [
      opusLinkTag(primaryHref, 'Tocqueville 13 (DomPerignon Party)', locale),
      opusLinkTag(capodannoEventPath('capodanno-philipps-milano', locale), nav.anc_philipps, locale),
      opusLinkTag(capodannoEventPath('capodanno-repvblic-milano', locale), 'REPVBLIC Milano', locale),
      opusLinkTag(capodannoEventPath('capodanno-the-club-milano', locale), 'The Club Milano', locale),
      opusLinkTag(opusGuideUrl('g-205', locale), dispOf('g-205', locale), locale),
    ],
    nav.and_word,
  );
  const zoneLinks = joinEditorialSentence(
    nav.zone_intro,
    [
      opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale),
      opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale),
      opusLinkTag(opusGenreUrl('hip-hop', locale), opusGenreLabel('hip-hop', 'Hip-Hop', locale), locale),
      opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale),
    ],
    nav.and_word,
  );
  return renderOpusWaveGuide('g-208', lx, primaryHref, secondaryHref, nav.anc_viptables, crossLinks, zoneLinks, locale);
}

function renderGuideG209(locale: LocaleCode): RenderedOpusGuide {
  const lx = PARTNER_GUIDE_G209_55_BOBINO_MIB_LEX[locale] || PARTNER_GUIDE_G209_55_BOBINO_MIB_LEX.en;
  const nav = COMMERCIAL_BOOST_NAV_35[locale] || COMMERCIAL_BOOST_NAV_35.en;
  const primaryHref = capodannoEventPath('capodanno-55-milano', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-locali-cenone-milano', locale);
  const crossLinks = joinEditorialSentence(
    nav.cross_intro,
    [
      opusLinkTag(primaryHref, nav.anc_55, locale),
      opusLinkTag(capodannoEventPath('capodanno-bobino-milano', locale), nav.anc_bobino, locale),
      opusLinkTag(capodannoEventPath('capodanno-mib-milano-piazza-affari', locale), 'MIB Piazza Affari', locale),
      opusLinkTag(capodannoEventPath('capodanno-bischeri-milano', locale), 'I Bischeri Navigli', locale),
      opusLinkTag(capodannoEventPath('capodanno-magazzini-generali-milano', locale), 'Magazzini Generali', locale),
      opusLinkTag(capodannoEventPath('capodanno-gate-milano', locale), 'Gate Milano (PERREO XL)', locale),
    ],
    nav.and_word,
  );
  const zoneLinks = joinEditorialSentence(
    nav.zone_intro,
    [
      opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale),
      opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale),
      opusLinkTag(opusZoneUrl('duomo', locale), opusZoneLabel('duomo', 'Duomo', locale), locale),
      opusLinkTag(opusHubUrl('/single-pass', locale), nav.anc_singlepass, locale),
    ],
    nav.and_word,
  );
  return renderOpusWaveGuide('g-209', lx, primaryHref, secondaryHref, nav.anc_bobino, crossLinks, zoneLinks, locale);
}

export function applyPartnerAvailableGuides20261219(guidesList: Guide[]): void {
  const specs = [
    {
      id: 'g-204',
      renderer: renderGuideG204,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.LIVE_MUSIC],
      hero: '/images/seo-events/master/voya-rooftop-nye-2027-06.webp',
      datePublished: '2026-12-19',
    },
    {
      id: 'g-205',
      renderer: renderGuideG205,
      genres: [MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC, MusicGenre.COMMERCIAL],
      hero: '/images/guides-editorial/philipps-plein-terrace-statue.webp',
      datePublished: '2026-12-19',
    },
    {
      id: 'g-206',
      renderer: renderGuideG206,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.HIP_HOP],
      hero: '/images/seo-events/master/capodanno-justme-gatsby-01.webp',
      datePublished: '2026-12-19',
    },
    {
      id: 'g-207',
      renderer: renderGuideG207,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.LIVE_MUSIC],
      hero: '/images/seo-events/master/voya-rooftop-milan-20f-01.webp',
      datePublished: '2026-12-19',
    },
    {
      id: 'g-208',
      renderer: renderGuideG208,
      genres: [MusicGenre.HIP_HOP, MusicGenre.HOUSE, MusicGenre.COMMERCIAL],
      hero: '/images/seo-events/master/tocqueville-13-04.webp',
      datePublished: '2026-12-19',
    },
    {
      id: 'g-209',
      renderer: renderGuideG209,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.REGGAETON],
      hero: '/images/seo-events/master/bobino-milano-cena-01.webp',
      datePublished: '2026-12-19',
    },
  ];
  for (const sp of specs) {
    if (!guidesList.some((g) => g.id === sp.id)) {
      const guide = buildLazyOpusGuide(sp.id, sp.renderer, sp.genres, sp.hero);
      guide.datePublished = sp.datePublished;
      guide.dateModified = '2026-12-19';
      guidesList.push(guide);
    }
  }
}
