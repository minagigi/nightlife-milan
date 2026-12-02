import { getAlpineNavAndHomeCopy35 } from '@/lib/alpine-winter/navCopy35';
import {
  CAPODANNO_CATEGORY_IDS,
  capodannoCategoryPath,
  capodannoNavigation,
  capodannoPath,
} from '@/lib/capodanno/routes';
import { editorialValue, type EditorialFields } from '@/lib/editorialPresentation';
import { headerMenuFromFields, resolveMenuItems, type HeaderMenu } from '@/lib/editorialMenus';
import { halloweenNavigation, halloweenPath } from '@/lib/halloween/routes';
import { getChrome } from '@/lib/i18n/chrome';
import { localePrefix as urlLocalePrefix, type LocaleCode } from '@/lib/i18n/localeRegistry';
import { localizeInternalHref } from '@/lib/i18n/localizedSlugs35';
import { getV01SiteCopy } from '@/lib/i18n/v01SiteCopy35';
import { getMfwBookingLabel } from '@/lib/mfw/bookingLabels';
import { getClubInformationContactLabel } from '@/lib/clubOperationalStatus';
import { getSinglePassCopy } from '@/lib/single-pass/i18n35';
import { isTemporarilyHiddenClubSlug } from '@/lib/temporarilyHiddenVenues';

export type HeaderNavItem = {
  id: string;
  label: string;
  name: string;
  href: string;
  match: string;
  gold?: boolean;
};

export type HeaderFeaturedClubItem = {
  name: string;
  zone: string;
  slug: string;
  href: string;
};

export type HeaderResolvedNav = {
  capodannoHref: string;
  capodannoLabel: string;
  singlePassHref: string;
  accountHref: string;
  cartHref: string;
  eventsHref: string;
  clubsHref: string;
  sanSiroHref: string;
  guidesHref: string;
  vipHref: string;
  zonesHref: string;
  alpsHubHref: string;
  bgBsHubHref: string;
  mfwHref: string;
  mfwBookingLabel: string;
  clubInfoContactLabel: string;
  navShopLabel: string;
  navAccountLabel: string;
  navCartLabel: string;
  navLinks: HeaderNavItem[];
  mobileExtraLinks: HeaderNavItem[];
  featuredClubs: HeaderFeaturedClubItem[];
};

const BASE_FEATURED_CLUBS = ([
  { name: 'Just Me Milano', zone: 'Parco Sempione · Torre Branca', slug: 'just-me-milano' },
  { name: 'Pineta Milano', zone: 'Porta Garibaldi · Via Messina 38', slug: 'pineta-club-milano' },
  { name: 'Voya Rooftop', zone: 'Portello Skyline · 20° Piano', slug: 'voya-rooftop-milan' },
  { name: 'REPVBLIC Milano', zone: 'Piazza della Repubblica 12', slug: 'repvblic-milano' },
  { name: '55 Milano', zone: 'Sempione · Via Piero della Francesca 55', slug: '55-milano' },
  { name: 'Carlsberg Øl Milano', zone: 'Porta Nuova · Bastioni 9', slug: 'carlsberg-ol-milano' },
  { name: 'Magazzini Generali', zone: 'Porta Romana · Via Pietrasanta 16', slug: 'magazzini-generali-milano' },
  { name: 'Bobino Milano', zone: 'Navigli · Porta Genova', slug: 'bobino-milano' },
  { name: 'The Club Milano', zone: 'Brera · Corso Garibaldi 97', slug: 'the-club-milano' },
  { name: 'Tocqueville 13', zone: 'Corso Como · Via Tocqueville 13', slug: 'tocqueville-13-milano' },
  { name: 'TOM. The Ordinary Market', zone: 'Centro / Navigli · Via Molino 16', slug: 'tom-the-ordinary-market-milano' },
  { name: 'MIB Milano', zone: 'Duomo · Piazza Affari', slug: 'mib-milano' },
  { name: 'Dazi Milano', zone: 'Arco della Pace · Piazza Sempione 1', slug: 'dazi-milano' },
  { name: 'I Bischeri Milano', zone: 'Darsena / Navigli · Viale Gorizia 8', slug: 'bischeri-milano' },
  { name: 'Gate Milano', zone: 'Isola / Farini · Via Valtellina 21', slug: 'gate-milano' },
  { name: 'Pelledoca Milano', zone: 'Forlanini · Viale Forlanini 121', slug: 'pelledoca-milano' },
  { name: 'Aria Club Milano', zone: 'San Siro · Piazzale dello Sport 14', slug: 'aria-club-milano' },
  { name: 'Hollywood Milano', zone: 'Corso Como 15', slug: 'hollywood-club-milano' },
  { name: '11Clubroom', zone: 'Corso Como · Via Tocqueville 11', slug: '11-clubroom' },
  { name: 'Il Gattopardo', zone: 'Sempione · Ex Chiesa', slug: 'gattopardo-milano' },
  { name: 'JustMe Garda Lake', zone: 'Lago di Garda · Lonato del Garda', slug: 'justme-garda-lake' },
  { name: 'Terrazza Duomo 21', zone: 'Piazza del Duomo 21', slug: 'terrazza-21' },
] as const).filter((club) => !isTemporarilyHiddenClubSlug(club.slug));

export function resolveSeasonalHeaderLinks(items: HeaderMenu['primary'], locale: string): HeaderNavItem[] {
  return resolveMenuItems(items, locale).map((item) => {
    const seasonal =
      item.id === 'mfw'
        ? {
            ...item,
            label: halloweenNavigation(locale).menuLabel,
            href: halloweenPath(locale),
            match: halloweenPath(locale),
          }
        : item;
    return { ...seasonal, name: seasonal.label };
  });
}

export function buildHeaderResolvedNav(
  currentLocale: string,
  editorialFields: EditorialFields = {},
): HeaderResolvedNav {
  const loc = currentLocale as LocaleCode;
  const lp = urlLocalePrefix(currentLocale);
  const defaultChrome = getChrome(currentLocale);
  const t = {
    clubs: editorialValue(editorialFields, 'header.clubs', defaultChrome.clubs),
    calendar: editorialValue(editorialFields, 'header.calendar', defaultChrome.calendar),
    zones: editorialValue(editorialFields, 'header.zones', defaultChrome.zones),
    guides: editorialValue(editorialFields, 'header.guides', defaultChrome.guides),
    vipTables: editorialValue(editorialFields, 'header.vipTables', defaultChrome.vipTables),
    bottlePrices: editorialValue(editorialFields, 'header.bottlePrices', defaultChrome.bottlePrices),
  };

  const defaultMenu: HeaderMenu = {
    version: 1,
    primary: [
      { id: 'clubs', label: t.clubs },
      { id: 'events', label: t.calendar },
      { id: 'mfw', label: halloweenNavigation(currentLocale).menuLabel },
      { id: 'zones', label: t.zones },
      { id: 'guides', label: t.guides },
      { id: 'vip', label: t.vipTables },
    ],
    mobileExtra: [
      { id: 'aperitivo', label: 'APERITIVO' },
      { id: 'bottles', label: t.bottlePrices },
      { id: 'doorPolicy', label: 'DRESS CODE' },
      { id: 'faq', label: 'FAQ' },
    ],
  };

  const menu = headerMenuFromFields(editorialFields, defaultMenu);
  const rawNavLinks = resolveSeasonalHeaderLinks(menu.primary, currentLocale);
  const halloweenHref = halloweenPath(currentLocale);
  const capodannoHref = capodannoPath(currentLocale);
  const capodannoLabel = `${capodannoNavigation(currentLocale).menuLabel} 2027`;
  const spCopy = getSinglePassCopy(currentLocale);
  const singlePassHref = localizeInternalHref(`${lp}/single-pass`, loc);
  const accountHref = localizeInternalHref(`${lp}/account`, loc);
  const cartHref = localizeInternalHref(`${lp}/cart`, loc);
  const eventsHref = localizeInternalHref(`${lp}/events`, loc);
  const clubsHref = localizeInternalHref(`${lp}/clubs`, loc);
  const sanSiroHref = localizeInternalHref(`${lp}/football-afterparties`, loc);
  const guidesHref = localizeInternalHref(`${lp}/guides`, loc);
  const vipHref = localizeInternalHref(`${lp}/vip-tables`, loc);
  const zonesHref = localizeInternalHref(`${lp}/zones`, loc);
  const alpsHubHref = localizeInternalHref(`${lp}/alps-apres-ski`, loc);
  const bgBsHubHref = localizeInternalHref(`${lp}/bergamo-brescia`, loc);
  const mfwHref = localizeInternalHref(`${lp}/milan-fashion-week`, loc);
  const weeklyHref = localizeInternalHref(`${lp}/events/this-week`, loc);
  const alpineNav = getAlpineNavAndHomeCopy35(currentLocale);
  const v01 = getV01SiteCopy(currentLocale);

  const navLinks: HeaderNavItem[] = (() => {
    const filtered = rawNavLinks.filter(
      (item) => item.href !== halloweenHref && item.href !== capodannoHref && item.id !== 'mfw',
    );
    const seasonalPair: HeaderNavItem[] = [
      {
        id: 'events',
        label: capodannoLabel,
        name: capodannoLabel,
        href: capodannoHref,
        match: capodannoHref,
        gold: true,
      },
      {
        id: 'events',
        label: spCopy.navShopLabel,
        name: spCopy.navShopLabel,
        href: singlePassHref,
        match: singlePassHref,
        gold: true,
      },
      {
        id: 'events',
        label: 'SAN SIRO',
        name: 'SAN SIRO',
        href: sanSiroHref,
        match: sanSiroHref,
        gold: false,
      },
    ];
    const eventsIdx = filtered.findIndex((item) => item.id === 'events');
    if (eventsIdx !== -1) {
      filtered.splice(eventsIdx + 1, 0, ...seasonalPair);
      return filtered;
    }
    return [...seasonalPair, ...filtered];
  })();

  const mobileExtraLinks: HeaderNavItem[] = [
    {
      id: 'events',
      label: v01.settimana.titleBefore + v01.settimana.titleAccent,
      name: v01.settimana.titleBefore + v01.settimana.titleAccent,
      href: weeklyHref,
      match: weeklyHref,
      gold: false,
    },
    {
      id: 'events',
      label: alpineNav.mobileAlpsLabel,
      name: alpineNav.mobileAlpsLabel,
      href: alpsHubHref,
      match: alpsHubHref,
      gold: true,
    },
    {
      id: 'clubs',
      label: alpineNav.mobileBgBsLabel,
      name: alpineNav.mobileBgBsLabel,
      href: bgBsHubHref,
      match: bgBsHubHref,
      gold: false,
    },
    ...resolveSeasonalHeaderLinks(menu.mobileExtra, currentLocale).filter(
      (item) => item.href !== halloweenHref && item.href !== capodannoHref && item.id !== 'mfw',
    ),
  ];

  const featuredClubs: HeaderFeaturedClubItem[] = BASE_FEATURED_CLUBS.map((club) => ({
    name: club.name,
    zone: club.zone,
    slug: club.slug,
    href: localizeInternalHref(`${lp}/clubs/${club.slug}`, loc),
  }));

  return {
    capodannoHref,
    capodannoLabel,
    singlePassHref,
    accountHref,
    cartHref,
    eventsHref,
    clubsHref,
    sanSiroHref,
    guidesHref,
    vipHref,
    zonesHref,
    alpsHubHref,
    bgBsHubHref,
    mfwHref,
    mfwBookingLabel: getMfwBookingLabel(currentLocale),
    clubInfoContactLabel: getClubInformationContactLabel(currentLocale),
    navShopLabel: spCopy.navShopLabel,
    navAccountLabel: spCopy.navAccountLabel,
    navCartLabel: spCopy.navCartLabel,
    navLinks,
    mobileExtraLinks,
    featuredClubs,
  };
}

export function buildCapodannoCategorySlugsForLocale(currentLocale: string): string[] {
  const out = new Set<string>(CAPODANNO_CATEGORY_IDS);
  for (const catId of CAPODANNO_CATEGORY_IDS) {
    const path = capodannoCategoryPath(catId, currentLocale);
    const leaf = path.split('/').filter(Boolean).pop();
    if (leaf) out.add(decodeURIComponent(leaf));
  }
  return Array.from(out);
}
