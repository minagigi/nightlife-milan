// Aston × Circle al Madison Milano (26/27 dicembre 2026) e scheda del Madison.
// Testi in 35 lingue scritti in sessione dal master italiano (FATTI.md della cartella
// EVENTBRITE/nightlifemilan-staff/2026-12-26-aston-madison), uno per file in ./i18n.
// Prezzi, bottiglie, date e slug sono dati fissi: stanno qui, mai nei testi tradotti.
import type { LocaleCode } from '../i18n/localeRegistry';
import enJson from './i18n/en.json';
import itJson from './i18n/it.json';
import esJson from './i18n/es.json';
import frJson from './i18n/fr.json';
import deJson from './i18n/de.json';
import ptJson from './i18n/pt.json';
import nlJson from './i18n/nl.json';
import ruJson from './i18n/ru.json';
import trJson from './i18n/tr.json';
import zhJson from './i18n/zh.json';
import arJson from './i18n/ar.json';
import plJson from './i18n/pl.json';
import roJson from './i18n/ro.json';
import bgJson from './i18n/bg.json';
import hrJson from './i18n/hr.json';
import csJson from './i18n/cs.json';
import daJson from './i18n/da.json';
import etJson from './i18n/et.json';
import fiJson from './i18n/fi.json';
import elJson from './i18n/el.json';
import huJson from './i18n/hu.json';
import gaJson from './i18n/ga.json';
import lvJson from './i18n/lv.json';
import ltJson from './i18n/lt.json';
import mtJson from './i18n/mt.json';
import skJson from './i18n/sk.json';
import slJson from './i18n/sl.json';
import svJson from './i18n/sv.json';
import noJson from './i18n/no.json';
import isJson from './i18n/is.json';
import ukJson from './i18n/uk.json';
import sqJson from './i18n/sq.json';
import srJson from './i18n/sr.json';
import bsJson from './i18n/bs.json';
import mkJson from './i18n/mk.json';

/** Modulo delle donne nella pagina evento, QR e pagina dell'amica (24 dic 2026). */
export type AstonWomenCopy = Record<
  | 'hero_a' | 'hero_b' | 'hero_sub' | 'h2' | 'lead' | 'bottle_t' | 'bottle_p' | 'name' | 'phone' | 'phone_hint' | 'people' | 'submit' | 'sending' | 'legal'
  | 'err_name' | 'err_phone' | 'err_retry' | 'already' | 'full' | 'wa' | 'done' | 'qr_note' | 'bottle_ok' | 'bottle_gone'
  | 'friends_h' | 'friends_p' | 'friend_n' | 'share' | 'copied' | 'missing' | 'share_text'
  | 'f_title' | 'f_lead' | 'f_once' | 'f_submit' | 'f_invalid' | 'wa_text',
  string
> & {
  /** I tre passi sotto il modulo: scrivi, ricevi, entra. */
  steps: [string, string, string];
};

export interface AstonMadisonCopy {
  women: AstonWomenCopy;
  event: {
    title: string; shortDescription: string; seoSummary: string; kicker: string;
    h2_intro: string; intro_p1: string; intro_p2: string;
    h2_lineup: string; lineup_willy: string; lineup_racca: string; lineup_tonino: string; lineup_note: string;
    h2_prices: string; th_formula: string; th_people: string; th_price: string;
    row_donna: string; row_uomo: string; row_pista: string; row_prive: string; row_superprive: string; row_elite: string; row_tonino: string;
    people_one: string; people_n: string; free: string; prices_note: string;
    h2_whatsapp: string; wa_p: string; wa_steps: string[]; wa_cta: string; wa_warning: string;
    h2_bottles: string; bottles_p: string;
    bottles_groups: { champagne: string; tequila: string; vodka: string; gin: string; rum_whisky: string };
    h2_night: string; night_bullets: string[]; h2_info: string; info_bullets: string[];
    h2_gallery: string; gallery_note: string; img_alt: string[];
    h2_venue: string; venue_p: string; venue_cta: string; guide_cta_reggaeton: string; guide_cta_urban: string;
    faq: Array<[string, string]>;
  };
  venue: {
    description: string; dressCode: string; altTextImg: string; insiderTip: string; seoTitle: string; seoDesc: string;
    h2: string; lead: string; h3_rooms: string; rooms_p1: string; rooms_p2: string; h3_fountain: string; fountain_p: string;
    h3_prive: string; prive_p: string; h3_style: string; style_p: string; h3_hours: string; hours_p: string;
    h3_arrive: string; arrive_bullets: string[]; h3_event: string; event_p: string; event_cta: string;
    h3_gallery: string; gallery_alts: string[]; faq: Array<[string, string]>;
  };
  g119: {
    h3: string; p: string; cta_event: string; cta_venue: string; row_district: string; row_music: string;
    row_weekly: string; row_prices: string; faq_q: string; faq_a: string;
  };
  guide: {
    title: string; disp: string; exc: string; days: Record<string, string>;
    h2_s1: string; s1_h3_intro: string; s1_p1: string; s1_p2: string; s1_h3_proposal: string; s1_proposal_p: string;
    s1_proposal_cta: string; s1_venue_cta: string;
    h2_s2: string; s2_p1: string; s2_h3_table: string; th_day: string; th_night: string; th_venue: string; th_music: string;
    rows: Array<{ day: string; night: string; venue: string; slug: string; music: string }>; s2_p2: string;
    h2_s3: string; s3_p1: string; s3_p2: string; s3_p3: string; s3_p3_cta: string; s3_h3_bullets: string; s3_bullets: string[];
    h2_s4: string; s4_p1: string; s4_p2: string; s4_h3_bullets: string; s4_bullets: string[];
    h2_s5: string; s5_p1: string; s5_p2: string; s5_h3_bullets: string; s5_bullets: string[];
    h2_s6: string; s6_p1: string; s6_steps: string[]; s6_p2: string;
    faq: Array<[string, string]>;
  };
}

export const ASTON_MADISON_COPY_35: Record<LocaleCode, AstonMadisonCopy> = {
  en: enJson as unknown as AstonMadisonCopy,
  it: itJson as unknown as AstonMadisonCopy,
  es: esJson as unknown as AstonMadisonCopy,
  fr: frJson as unknown as AstonMadisonCopy,
  de: deJson as unknown as AstonMadisonCopy,
  pt: ptJson as unknown as AstonMadisonCopy,
  nl: nlJson as unknown as AstonMadisonCopy,
  ru: ruJson as unknown as AstonMadisonCopy,
  tr: trJson as unknown as AstonMadisonCopy,
  zh: zhJson as unknown as AstonMadisonCopy,
  ar: arJson as unknown as AstonMadisonCopy,
  pl: plJson as unknown as AstonMadisonCopy,
  ro: roJson as unknown as AstonMadisonCopy,
  bg: bgJson as unknown as AstonMadisonCopy,
  hr: hrJson as unknown as AstonMadisonCopy,
  cs: csJson as unknown as AstonMadisonCopy,
  da: daJson as unknown as AstonMadisonCopy,
  et: etJson as unknown as AstonMadisonCopy,
  fi: fiJson as unknown as AstonMadisonCopy,
  el: elJson as unknown as AstonMadisonCopy,
  hu: huJson as unknown as AstonMadisonCopy,
  ga: gaJson as unknown as AstonMadisonCopy,
  lv: lvJson as unknown as AstonMadisonCopy,
  lt: ltJson as unknown as AstonMadisonCopy,
  mt: mtJson as unknown as AstonMadisonCopy,
  sk: skJson as unknown as AstonMadisonCopy,
  sl: slJson as unknown as AstonMadisonCopy,
  sv: svJson as unknown as AstonMadisonCopy,
  no: noJson as unknown as AstonMadisonCopy,
  is: isJson as unknown as AstonMadisonCopy,
  uk: ukJson as unknown as AstonMadisonCopy,
  sq: sqJson as unknown as AstonMadisonCopy,
  sr: srJson as unknown as AstonMadisonCopy,
  bs: bsJson as unknown as AstonMadisonCopy,
  mk: mkJson as unknown as AstonMadisonCopy,
};

export function getAstonMadisonCopy(locale: string): AstonMadisonCopy {
  return ASTON_MADISON_COPY_35[locale as LocaleCode] || ASTON_MADISON_COPY_35.en;
}

export const ASTON_MADISON_EVENT_ID = 'e-aston-madison-2026-12-26';
export const MADISON_VENUE_ID = 'v-madison';
export const MADISON_CANONICAL_SLUG = 'madison-milano';
export const ASTON_MADISON_EVENT_SLUG_EN = 'aston-circle-madison-urban-reggaeton-26-12-2026';
export const ASTON_MADISON_EVENT_SLUG_IT = 'aston-circle-madison-milano-urban-reggaeton-26-12-2026';
export const ASTON_MADISON_START_ISO = '2026-12-27T00:00:00+01:00';
export const ASTON_MADISON_END_ISO = '2026-12-27T05:00:00+01:00';
export const ASTON_MADISON_WA_NUMBER = '393519127047';

export const ASTON_MADISON_IMAGES = {
  poster: '/images/events/aston-madison-2026/aston-circle-madison-milano-26-dicembre-locandina.webp',
  gallery: [
    '/images/events/aston-madison-2026/aston-circle-madison-milano-prive-fontana-oro.webp',
    '/images/events/aston-madison-2026/aston-circle-madison-milano-ballerine-palco.webp',
    '/images/events/aston-madison-2026/aston-circle-madison-milano-photo-booth-gta-vi.webp',
    '/images/events/aston-madison-2026/aston-circle-madison-milano-consolle-pista.webp',
  ],
} as const;

/** Listino della serata (FATTI.md, Luigi 17/12/2026). */
export const ASTON_MADISON_PRICES = [
  { key: 'row_donna', people: 1, eur: 0 },
  { key: 'row_uomo', people: 1, eur: 15 },
  { key: 'row_pista', people: 5, eur: 250 },
  { key: 'row_prive', people: 6, eur: 600 },
  { key: 'row_superprive', people: 6, eur: 900 },
  { key: 'row_elite', people: 10, eur: 3000 },
  { key: 'row_tonino', people: 15, eur: 10000 },
] as const;

/** Aston Bottle List, listino della serata del 21 dic 2026. */
export const ASTON_MADISON_BOTTLES: Array<{ group: 'champagne' | 'tequila' | 'vodka' | 'gin' | 'rum_whisky'; name: string; eur: number }> = [
  { group: 'champagne', name: 'Moët', eur: 250 },
  { group: 'champagne', name: 'Moët Ice', eur: 300 },
  { group: 'champagne', name: 'Moët Ice Magnum', eur: 650 },
  { group: 'champagne', name: 'Moët N.I.R.', eur: 350 },
  { group: 'champagne', name: 'Moët N.I.R. Magnum', eur: 750 },
  { group: 'champagne', name: 'Armand de Brignac', eur: 700 },
  { group: 'champagne', name: 'Cristal', eur: 700 },
  { group: 'champagne', name: 'Dom Pérignon', eur: 600 },
  { group: 'champagne', name: 'Dom Pérignon Luminous', eur: 700 },
  { group: 'champagne', name: 'Dom Pérignon Luminous Rosé', eur: 1000 },
  { group: 'tequila', name: 'Don Julio Blanco', eur: 300 },
  { group: 'tequila', name: 'Don Julio Reposado', eur: 350 },
  { group: 'tequila', name: 'Clase Azul Reposado', eur: 1000 },
  { group: 'vodka', name: 'Grey Goose 0,7 L', eur: 300 },
  { group: 'vodka', name: 'Grey Goose 1,75 L', eur: 650 },
  { group: 'vodka', name: 'Grey Goose 3 L', eur: 1500 },
  { group: 'vodka', name: 'Grey Goose 6 L', eur: 3000 },
  { group: 'vodka', name: 'Eristoff 1 L', eur: 250 },
  { group: 'gin', name: 'Bombay Sapphire', eur: 300 },
  { group: 'gin', name: 'Gin Mare', eur: 300 },
  { group: 'gin', name: "Hendrick's", eur: 300 },
  { group: 'rum_whisky', name: 'Brugal Extra Viejo', eur: 300 },
  { group: 'rum_whisky', name: 'Havana 7', eur: 300 },
  { group: 'rum_whisky', name: "Jack Daniel's", eur: 300 },
];

export function astonMadisonLocalizedField(pick: (c: AstonMadisonCopy) => string): { en: string } & Record<string, string> {
  const out: Record<string, string> = {};
  for (const [loc, copy] of Object.entries(ASTON_MADISON_COPY_35)) out[loc] = pick(copy);
  return out as { en: string } & Record<string, string>;
}
