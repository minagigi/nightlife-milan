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
import { GSC_GUIDE_G190_BISCHERI_LEX } from './i18n/pillarGuide20261216G190';
import { GSC_GUIDE_G191_BLUENOTE_LEX } from './i18n/pillarGuide20261216G191';
import { GSC_GUIDE_G192_BERGAMOBRESCIA_LEX } from './i18n/pillarGuide20261216G192';
import { GSC_GUIDE_G193_SUPERCLUB_LEX } from './i18n/pillarGuide20261216G193';

export function getGsc20261216DisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  if (guideId === 'g-190') {
    const lx = GSC_GUIDE_G190_BISCHERI_LEX[locale] || GSC_GUIDE_G190_BISCHERI_LEX.en;
    return sanitizeOpusText(lx.disp, locale);
  }
  if (guideId === 'g-191') {
    const lx = GSC_GUIDE_G191_BLUENOTE_LEX[locale] || GSC_GUIDE_G191_BLUENOTE_LEX.en;
    return sanitizeOpusText(lx.disp, locale);
  }
  if (guideId === 'g-192') {
    const lx = GSC_GUIDE_G192_BERGAMOBRESCIA_LEX[locale] || GSC_GUIDE_G192_BERGAMOBRESCIA_LEX.en;
    return sanitizeOpusText(lx.disp, locale);
  }
  if (guideId === 'g-193') {
    const lx = GSC_GUIDE_G193_SUPERCLUB_LEX[locale] || GSC_GUIDE_G193_SUPERCLUB_LEX.en;
    return sanitizeOpusText(lx.disp, locale);
  }
  return null;
}

function renderGuideG190(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G190_BISCHERI_LEX[locale] || GSC_GUIDE_G190_BISCHERI_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-bischeri-milano', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-2027', locale);
  const singlePassHref = opusHubUrl('/single-pass', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(capodannoEventPath('capodanno-bobino-milano', locale), 'Bobino Legends 120 / 40 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-55-milano', locale), '55 Milano 100 / 160 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-voya-rooftop-milano', locale), 'Voya Rooftop 300 EUR', locale)} · ${opusLinkTag(singlePassHref, 'Single Pass 2027', locale)} · ${opusLinkTag(opusGuideUrl('g-184', locale), 'Navigli & Darsena 2027', locale)} · ${opusLinkTag(opusGuideUrl('g-191', locale), 'Blue Note & Live Show 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale)} · ${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('citylife-portello', locale), opusZoneLabel('citylife-portello', 'CityLife & Portello', locale), locale)} · ${opusLinkTag(opusGenreUrl('commercial', locale), opusGenreLabel('commercial', 'Commercial', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-190', lx, primaryHref, secondaryHref, 'Capodanno 2027', crossLinks, zoneLinks, locale);
}

function renderGuideG191(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G191_BLUENOTE_LEX[locale] || GSC_GUIDE_G191_BLUENOTE_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-blue-note-milano-concerto-gospel-jazz', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-cena-spettacolo-milano', locale);
  const dinnerShowHref = capodannoCategoryPath('capodanno-locali-cenone-milano', locale);
  const singlePassHref = opusHubUrl('/single-pass', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(dinnerShowHref, 'Dinner Show 2027', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-bobino-milano', locale), 'Bobino Legends 120 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-55-milano', locale), '55 Milano 160 EUR', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-milano-torre-branca', locale), 'Just Me 300 / 80 EUR', locale)} · ${opusLinkTag(singlePassHref, 'Single Pass 2027', locale)} · ${opusLinkTag(opusGuideUrl('g-190', locale), 'I Bischeri Navigli 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('isola', locale), opusZoneLabel('isola', 'Isola', locale), locale)} · ${opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale)} · ${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusGenreUrl('live-music', locale), opusGenreLabel('live-music', 'Live Music', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-191', lx, primaryHref, secondaryHref, 'Capodanno Dinner Show 2027', crossLinks, zoneLinks, locale);
}

function renderGuideG192(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G192_BERGAMOBRESCIA_LEX[locale] || GSC_GUIDE_G192_BERGAMOBRESCIA_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-vita-prive-brescia', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-lombardia', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(secondaryHref, 'Lombardia 2027', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-number-one-brescia', locale), 'Number One Brescia', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-bergamo-bolgia-osio-sopra', locale), 'Bolgia Bergamo', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-justme-garda-lake', locale), 'JustMe Garda Lake', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', locale), 'Terme di Sirmione 198 EUR', locale)} · ${opusLinkTag(opusGuideUrl('g-142', locale), 'Bergamo 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('parco-sempione', locale), opusZoneLabel('parco-sempione', 'Parco Sempione', locale), locale)} · ${opusLinkTag(opusZoneUrl('corso-como', locale), opusZoneLabel('corso-como', 'Corso Como', locale), locale)} · ${opusLinkTag(opusZoneUrl('porta-nuova', locale), opusZoneLabel('porta-nuova', 'Porta Nuova', locale), locale)} · ${opusLinkTag(opusGenreUrl('commercial', locale), opusGenreLabel('commercial', 'Commercial', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-192', lx, primaryHref, secondaryHref, 'Capodanno Lombardia 2027', crossLinks, zoneLinks, locale);
}

function renderGuideG193(locale: LocaleCode): RenderedOpusGuide {
  const lx = GSC_GUIDE_G193_SUPERCLUB_LEX[locale] || GSC_GUIDE_G193_SUPERCLUB_LEX.en;
  const ui = GSC_BATCH_20261206_S3_UI_35[locale] || GSC_BATCH_20261206_S3_UI_35.en;
  const primaryHref = capodannoEventPath('capodanno-superclub-milano-tortona', locale);
  const secondaryHref = capodannoCategoryPath('capodanno-techno-elettronica-milano', locale);
  const crossLinks = `<p>${opusLinkTag(primaryHref, lx.primaryAnc, locale)} · ${opusLinkTag(secondaryHref, 'Techno & Electronic 2027', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-tunnel-club-milano', locale), 'Tunnel Club Centrale', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-rocket-club-milano-navigli', locale), 'Rocket Club Navigli', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-tocqueville-13-milano', locale), 'Tocqueville 13 Milano', locale)} · ${opusLinkTag(capodannoEventPath('capodanno-magazzini-generali-milano', locale), 'Magazzini Generali', locale)} · ${opusLinkTag(opusGuideUrl('g-137', locale), 'Electronic NYE 2027', locale)}.</p>`;
  const zoneLinks = `<p>${opusLinkTag(opusZoneUrl('tortona', locale), opusZoneLabel('tortona', 'Tortona', locale), locale)} · ${opusLinkTag(opusZoneUrl('centrale', locale), opusZoneLabel('centrale', 'Centrale', locale), locale)} · ${opusLinkTag(opusZoneUrl('navigli', locale), opusZoneLabel('navigli', 'Navigli', locale), locale)} · ${opusLinkTag(opusGenreUrl('techno', locale), opusGenreLabel('techno', 'Techno', locale), locale)} · ${opusLinkTag(opusHubUrl('/vip-concierge', locale), ui.ancVipConcierge, locale)}.</p>`;
  return renderOpusWaveGuide('g-193', lx, primaryHref, secondaryHref, 'Techno & Electronic 2027', crossLinks, zoneLinks, locale);
}

export function applyGscGuidesBatch20261216(guidesList: Guide[]): void {
  const specs = [
    {
      id: 'g-190',
      renderer: renderGuideG190,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.LIVE_MUSIC, MusicGenre.HOUSE],
      hero: '/images/seo-events/master/bischeri-milano-03.webp',
    },
    {
      id: 'g-191',
      renderer: renderGuideG191,
      genres: [MusicGenre.LIVE_MUSIC, MusicGenre.COMMERCIAL, MusicGenre.HOUSE],
      hero: '/images/seo-events/master/blue-note-milano.webp',
    },
    {
      id: 'g-192',
      renderer: renderGuideG192,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.TECHNO],
      hero: '/images/seo-events/master/vitaprive-01.webp',
    },
    {
      id: 'g-193',
      renderer: renderGuideG193,
      genres: [MusicGenre.TECHNO, MusicGenre.HOUSE, MusicGenre.INDIE],
      hero: '/images/seo-events/master/super-club-milano-01.webp',
    },
  ];
  for (const sp of specs) {
    if (!guidesList.some((g) => g.id === sp.id)) {
      const guide = buildLazyOpusGuide(sp.id, sp.renderer, sp.genres, sp.hero);
      guide.datePublished = '2026-12-16';
      guide.dateModified = '2026-12-16';
      guidesList.push(guide);
    }
  }
}
