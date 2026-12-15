import type { LocaleCode } from '@/lib/i18n/localeRegistry';
import { EXPANSION_SEEDS_35, type ExpansionLocaleSeed } from './expansion4Seeds35';

/**
 * Exact priority order requested by the user (1 -> 2 -> 3 -> 4):
 *  1. Solo Traveler
 *  2. Capodanno per Single (Tavoli Condivisi per Cena e Serata)
 *  3. Capodanno per Luna di Miele (Milano + Montagna + Brescia + Bergamo)
 *  4. Tavoli Social Table (in 2 persone: sia Amici che Coppie)
 */
export const PRIORITY_4_NYE_SEGMENTS = [
  'capodanno-solo-traveler-milano',
  'capodanno-single-milano',
  'capodanno-luna-di-miele-milano',
  'capodanno-social-table-milano',
] as const;

export type Priority4NyeSegmentId = (typeof PRIORITY_4_NYE_SEGMENTS)[number];

export const EXPANSION_3_NEW_CATEGORY_IDS = [
  'capodanno-solo-traveler-milano',
  'capodanno-luna-di-miele-milano',
  'capodanno-social-table-milano',
] as const;

export type Expansion3NewCategoryId = (typeof EXPANSION_3_NEW_CATEGORY_IDS)[number];

export type HoneymoonTerritoryKey = 'milano' | 'montagna' | 'brescia' | 'bergamo';

export const HONEYMOON_4_TERRITORY_SLUGS: Readonly<Record<HoneymoonTerritoryKey, readonly string[]>> = {
  milano: [
    'capodanno-voya-rooftop-milano',
    'capodanno-justme-milano-torre-branca',
    'capodanno-philipps-milano',
    'capodanno-the-dome-milano',
    'capodanno-rotonda-della-besana-milano',
    'capodanno-il-marchese-milano',
    'capodanno-bischeri-milano',
    'capodanno-hotel-all-inclusive-milano-sheraton-melia-ripamonti',
    'capodanno-blue-note-milano-concerto-gospel-jazz',
    'capodanno-teatro-alla-scala-milano',
    'capodanno-speakeasy-cocktail-bar-milano-1930-backdoor43-camparino',
    'capodanno-qc-terme-milano-porta-romana',
  ],
  montagna: [
    'capodanno-super-g-madonna-di-campiglio',
    'capodanno-super-g-cortina',
    'capodanno-super-g-cervinia',
    'capodanno-the-box-courmayeur',
    'capodanno-zangola-club-madonna-di-campiglio',
    'capodanno-chiesa-valmalenco-baita-campanacci',
    'capodanno-bormio-residence-le-orchidee',
    'capodanno-world-winter-week-aprica',
    'capodanno-livigno-valtellina-stalet-kosmo-mottolino',
    'capodanno-in-baita-motoslitta-livigno-bormio-madesimo-tonale',
    'capodanno-qc-terme-bormio-bagni-nuovi-vecchi',
  ],
  brescia: [
    'capodanno-terme-di-sirmione-aquaria-lago-di-garda',
    'capodanno-justme-garda-lake',
    'capodanno-vita-prive-brescia',
    'capodanno-qi-clubbing-brescia',
    'capodanno-number-one-brescia',
    'capodanno-lago-di-garda-sesto-senso-coco-beach',
  ],
  bergamo: [
    'capodanno-bergamo-setai-club-bobadilla',
    'capodanno-bergamo-bolgia-osio-sopra',
    'capodanno-setai-club-bergamo',
    'capodanno-capogiro-curno-bergamo',
    'capodanno-hype-club-cortenuova-bergamo',
    'capodanno-qc-terme-san-pellegrino',
    'capodanno-zero-club-bergamo',
    'capodanno-tiky-klub-seriate-bergamo',
  ],
};

export const HONEYMOON_ALL_ELIGIBLE_SLUGS: ReadonlySet<string> = new Set<string>([
  ...HONEYMOON_4_TERRITORY_SLUGS.milano,
  ...HONEYMOON_4_TERRITORY_SLUGS.montagna,
  ...HONEYMOON_4_TERRITORY_SLUGS.brescia,
  ...HONEYMOON_4_TERRITORY_SLUGS.bergamo,
]);

export const SOLO_TRAVELER_CURATED_SLUGS: ReadonlySet<string> = new Set<string>([
  'capodanno-justme-milano-torre-branca',
  'capodanno-pineta-milano',
  'capodanno-voya-rooftop-milano',
  'capodanno-repvblic-milano',
  'capodanno-55-milano',
  'capodanno-magazzini-generali-milano',
  'capodanno-bobino-milano',
  'capodanno-the-club-milano',
  'capodanno-tocqueville-13-milano',
  'capodanno-tom-the-ordinary-market-milano',
  'capodanno-mib-milano-piazza-affari',
  'capodanno-bischeri-milano',
  'capodanno-gate-milano',
  'capodanno-pelledoca-milano',
  'capodanno-aria-club-milano',
  'capodanno-hollywood-milano',
  'capodanno-11clubroom-milano',
  'capodanno-world-winter-week-aprica',
  'capodanno-the-box-courmayeur',
  'capodanno-super-g-madonna-di-campiglio',
  'capodanno-super-g-cortina',
  'capodanno-super-g-cervinia',
  'capodanno-justme-garda-lake',
]);

export const SOCIAL_TABLE_DUO_CURATED_SLUGS: ReadonlySet<string> = new Set<string>([
  'capodanno-justme-milano-torre-branca',
  'capodanno-pineta-milano',
  'capodanno-voya-rooftop-milano',
  'capodanno-repvblic-milano',
  'capodanno-55-milano',
  'capodanno-carlsberg-ol-milano',
  'capodanno-magazzini-generali-milano',
  'capodanno-bobino-milano',
  'capodanno-tom-the-ordinary-market-milano',
  'capodanno-mib-milano-piazza-affari',
  'capodanno-bischeri-milano',
  'capodanno-gate-milano',
  'capodanno-pelledoca-milano',
  'capodanno-il-marchese-milano',
  'capodanno-frezza-milano-cascina-romana',
  'capodanno-church-81-milano',
  'capodanno-jazz-cafe-milano',
  'capodanno-the-beach-milano',
  'capodanno-capogiro-curno-bergamo',
  'capodanno-bergamo-setai-club-bobadilla',
  'capodanno-vita-prive-brescia',
  'capodanno-qi-clubbing-brescia',
  'capodanno-justme-garda-lake',
]);

export function isPriority4NyeSegment(slug: string): slug is Priority4NyeSegmentId {
  return (PRIORITY_4_NYE_SEGMENTS as readonly string[]).includes(slug);
}

export function isExpansion3NewCategory(slug: string): slug is Expansion3NewCategoryId {
  return (EXPANSION_3_NEW_CATEGORY_IDS as readonly string[]).includes(slug);
}

export function getExpansionSeed35(locale: string): ExpansionLocaleSeed {
  const code = (locale in EXPANSION_SEEDS_35 ? locale : 'en') as LocaleCode;
  return EXPANSION_SEEDS_35[code];
}

export function getExpansionCategorySlug35(
  catId: Expansion3NewCategoryId,
  locale: string,
): string {
  const seed = getExpansionSeed35(locale);
  if (catId === 'capodanno-solo-traveler-milano') return seed.slugSolo;
  if (catId === 'capodanno-luna-di-miele-milano') return seed.slugHoneymoon;
  return seed.slugSocial;
}

export interface Priority4SegmentMeta {
  shortLabel: string;
  badge: string;
  seoTitle: string;
  h1: string;
  subtitle: string;
  quickAnswer: string;
  cardHook: string;
  faqs: ReadonlyArray<{ q: string; a: string }>;
}

export function getPriority4SegmentMeta35(
  catId: Priority4NyeSegmentId,
  locale: string,
): Priority4SegmentMeta {
  const s = getExpansionSeed35(locale);
  if (catId === 'capodanno-solo-traveler-milano') {
    return {
      shortLabel: s.soloShort,
      badge: s.soloBadge,
      seoTitle: s.soloSeoTitle,
      h1: s.soloH1,
      subtitle: s.soloSub,
      quickAnswer: `${s.soloDoorBody} ${s.soloAgeBody}`,
      cardHook: s.soloCardHook,
      faqs: [
        { q: s.soloFaq1[0], a: s.soloFaq1[1] },
        { q: s.soloFaq2[0], a: s.soloFaq2[1] },
        { q: `${s.soloShort} · ${s.feeFaq[0]}`, a: `${s.soloH1} · ${s.feeFaq[1]}` },
      ],
    };
  }
  if (catId === 'capodanno-single-milano') {
    return {
      shortLabel: s.singleShort,
      badge: s.singleBadge,
      seoTitle: s.singleSeoTitle,
      h1: s.singleH1,
      subtitle: s.singleSub,
      quickAnswer: `${s.singleDinnerBody} ${s.singleNightBody}`,
      cardHook: s.singleCardHook,
      faqs: [
        { q: s.singleFaq1[0], a: s.singleFaq1[1] },
        { q: s.singleFaq2[0], a: s.singleFaq2[1] },
        { q: `${s.singleShort} · ${s.feeFaq[0]}`, a: `${s.singleH1} · ${s.feeFaq[1]}` },
      ],
    };
  }
  if (catId === 'capodanno-luna-di-miele-milano') {
    return {
      shortLabel: s.honeyShort,
      badge: s.honeyBadge,
      seoTitle: s.honeySeoTitle,
      h1: s.honeyH1,
      subtitle: s.honeySub,
      quickAnswer: `${s.terrMilanBody} ${s.terrBresciaBody}`,
      cardHook: s.honeyCardHook,
      faqs: [
        { q: s.honeyFaq1[0], a: s.honeyFaq1[1] },
        { q: s.honeyFaq2[0], a: s.honeyFaq2[1] },
        { q: `${s.honeyShort} · ${s.feeFaq[0]}`, a: `${s.honeyH1} · ${s.feeFaq[1]}` },
      ],
    };
  }
  return {
    shortLabel: s.socialShort,
    badge: s.socialBadge,
    seoTitle: s.socialSeoTitle,
    h1: s.socialH1,
    subtitle: s.socialSub,
    quickAnswer: `${s.socialFriendsBody} ${s.socialCouplesBody}`,
    cardHook: s.socialCardHook,
    faqs: [
      { q: s.socialFaq1[0], a: s.socialFaq1[1] },
      { q: s.socialFaq2[0], a: s.socialFaq2[1] },
      { q: `${s.socialShort} · ${s.feeFaq[0]}`, a: `${s.socialH1} · ${s.feeFaq[1]}` },
    ],
  };
}
