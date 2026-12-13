import type { LocaleCode } from './localeRegistry';

export const PRIVATE_CONCIERGE_GUIDE_ID = 'g-186' as const;

export const PRIVATE_CONCIERGE_GROUP1_LOCALES = [
  'es', 'fr', 'de', 'pt', 'nl', 'ru', 'tr', 'zh', 'ar', 'pl', 'ro',
] as const;

export const PRIVATE_CONCIERGE_GROUP2_LOCALES = [
  'bg', 'hr', 'cs', 'da', 'et', 'fi', 'el', 'hu', 'ga', 'lv', 'lt',
] as const;

export const PRIVATE_CONCIERGE_GROUP3_LOCALES = [
  'mt', 'sk', 'sl', 'sv', 'no', 'is', 'uk', 'sq', 'sr', 'bs', 'mk',
] as const;

export type PrivateConciergeGroup1Locale = (typeof PRIVATE_CONCIERGE_GROUP1_LOCALES)[number];
export type PrivateConciergeGroup2Locale = (typeof PRIVATE_CONCIERGE_GROUP2_LOCALES)[number];
export type PrivateConciergeGroup3Locale = (typeof PRIVATE_CONCIERGE_GROUP3_LOCALES)[number];

export interface PrivateConciergeTableSpec {
  headers: [string, string, string, string];
  rows: Array<[string, string, string, string]>;
}

export interface PrivateConciergeSectionSpec {
  h2: string;
  h3_1: string;
  p1: string;
  p2: string;
  h3_2: string;
  p3: string;
  p4: string;
  h3_3: string;
  p5: string;
  bullets: [string, string, string, string];
  table?: PrivateConciergeTableSpec;
}

export interface PrivateConciergeFaqSpec {
  question: string;
  answer: string;
}

export interface PrivateConciergeGuideLocalePack {
  /** Raw SEO title (24..43 chars so "${title} | Nightlife Milan" stays <= 62 chars without truncation) */
  title: string;
  /** Compact editorial display headline (<= 26 chars) */
  displayHeadline: string;
  /** Raw meta excerpt (75..104 chars so withWhatsApp(excerpt, locale) stays 105..158 chars without truncation) */
  excerpt: string;
  /** Category eyebrow for /guides card */
  categoryLabel: string;
  /** Read time label for /guides card */
  readTimeLabel: string;
  /** Highlight badge for /guides card */
  badgeLabel: string;
  /** Primary anchor label to /concierge hub */
  conciergeHubAnchor: string;
  /** Secondary anchor label to /vip-tables hub */
  vipTablesAnchor: string;
  /** Tertiary anchor label to /clubs hub */
  clubsHubAnchor: string;
  /** Closing editorial CTA line before WhatsApp & email links */
  closingCtaLead: string;
  /** 6 full editorial chapters (each has 3 H3s = 18 H3s total; sections 0, 1, 4 carry comparative tables = 3 tables total) */
  sections: [
    PrivateConciergeSectionSpec,
    PrivateConciergeSectionSpec,
    PrivateConciergeSectionSpec,
    PrivateConciergeSectionSpec,
    PrivateConciergeSectionSpec,
    PrivateConciergeSectionSpec,
  ];
  /** 6 dedicated FAQs */
  faqs: [
    PrivateConciergeFaqSpec,
    PrivateConciergeFaqSpec,
    PrivateConciergeFaqSpec,
    PrivateConciergeFaqSpec,
    PrivateConciergeFaqSpec,
    PrivateConciergeFaqSpec,
  ];
}

export const PRIVATE_CONCIERGE_GUIDE_SLUGS_35: Record<LocaleCode, string> = {
  en: 'private-event-nightlife-concierge-milan-guide-luis',
  it: 'guida-concierge-privato-eventi-ristoranti-tavoli-vip-milano',
  es: 'guia-concierge-privado-eventos-restaurantes-mesas-vip-milan',
  fr: 'guide-conciergerie-privee-evenements-restaurants-tables-vip-milan',
  de: 'private-event-concierge-mailand-restaurants-vip-tische-ratgeber',
  pt: 'guia-concierge-privado-eventos-restaurantes-mesas-vip-milao',
  nl: 'prive-evenementen-nightlife-concierge-milaan-vip-tafels-gids',
  ru: 'gid-chastnyj-konsjerzh-meroprijatija-restorany-vip-stoly-milan',
  tr: 'milano-ozel-etkinlik-restoran-vip-masa-concierge-rehberi',
  zh: 'milan-siren-huodong-canting-vip-kazuo-libin-zhinan',
  ar: 'dalil-concierge-khas-faaliyat-mataim-tawilat-vip-milano',
  bg: 'patevoditel-chasten-konsierzh-sabitija-restoranti-vip-masi-milano',
  hr: 'vodic-privatni-concierge-dogadanja-restorani-vip-stolovi-milano',
  cs: 'pruvodce-soukromy-concierge-akce-restaurace-vip-stoly-milan',
  da: 'privat-event-nightlife-concierge-milano-restauranter-vip-borde-guide',
  et: 'privaatne-urituste-concierge-milano-restoranid-vip-lauad-teejuht',
  fi: 'yksityinen-tapahtuma-concierge-milano-ravintolat-vip-poydat-opas',
  el: 'odigos-idiotikos-concierge-ekdiloseon-estiatoria-vip-trapezia-milano',
  hu: 'privat-rendezveny-concierge-milano-ettermek-vip-asztalok-utmutato',
  ga: 'treoir-concierge-priobhaideach-imeachtai-bialanna-tablai-vip-milano',
  lv: 'privats-pasakumu-konsjerzs-milana-restorani-vip-galdini-celvedis',
  lt: 'privatus-renginiu-konsjerzas-milanas-restoranai-vip-staliukai-gidas',
  mt: 'gwida-concierge-privat-avvenimenti-ristoranti-imwejjed-vip-milan',
  pl: 'przewodnik-prywatny-concierge-wydarzenia-restauracje-stoliki-vip-mediolan',
  ro: 'ghid-concierge-privat-evenimente-restaurante-mese-vip-milano',
  sk: 'sprievodca-sukromny-concierge-podujatia-restauracie-vip-stoly-milano',
  sl: 'vodnik-zasebni-concierge-dogodki-restavracije-vip-mize-milano',
  sv: 'privat-event-nightlife-concierge-milano-restauranger-vip-bord-guide',
  no: 'privat-event-nightlife-concierge-milano-restauranter-vip-bord-guide',
  is: 'einka-vidburda-concierge-milano-veitingastadir-vip-bord-handbok',
  uk: 'putivnyk-pryvatnyj-konsjerzh-podiyi-restorany-vip-stoly-milan',
  sq: 'udhezues-concierge-privat-evente-restorante-tavolina-vip-milano',
  sr: 'vodic-privatni-concierge-dogadjaji-restorani-vip-stolovi-u-milanu',
  bs: 'vodic-privatni-concierge-dogadjaji-restorani-vip-stolovi-milano',
  mk: 'vodic-privaten-konsierzh-nastani-restorani-vip-masi-milano',
};
