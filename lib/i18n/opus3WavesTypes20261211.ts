// Shared TypeScript contract for the 2026-12-11 Capodanno 2027 3-Wave Opus Orchestration (g-174..g-185):
// - Wave 1 (Singles Dominance): g-174 (Over 40/50), g-175 (Garda/Alps/Terme), g-176 (Single Pass WhatsApp), g-177 (Singles Bars 365 + NYE)
// - Wave 2 (Destinations & Over): g-178 (Lake Garda/Desenzano/Sirmione), g-179 (Como/Lecco/Maggiore), g-180 (Lombardy Alps), g-181 (Over 30/40/50 Revival)
// - Wave 3 (Provinces, Hotel/Agriturismo, Navigli & Latin): g-182 (Pavia/Cremona/Lodi/Franciacorta), g-183 (Agriturismo/Hotel+Room), g-184 (Navigli/Darsena), g-185 (Latin/Reggaeton/Hip-Hop)
// Enforces 100% bespoke <p> paragraphs across Sections 1..6 (zero Gate 16c <p> >= 320 collisions across 185 guides x 35 locales),
// Dec 9-11 card-only NYE checkout rule with (20%) Concierge Service & Transaction Fees ((15%) only on Aprica), zero takedown venues.

import type { LocaleCode } from './localeRegistry';

export const OPUS_WAVE_LOCALES_A = [
  'en', 'it', 'es', 'fr', 'de', 'pt', 'nl', 'ru', 'tr', 'zh', 'ar', 'pl',
] as const;

export const OPUS_WAVE_LOCALES_B = [
  'ro', 'bg', 'hr', 'cs', 'da', 'et', 'fi', 'el', 'hu', 'ga', 'lv', 'lt',
] as const;

export const OPUS_WAVE_LOCALES_C = [
  'mt', 'sk', 'sl', 'sv', 'no', 'is', 'uk', 'sq', 'sr', 'bs', 'mk',
] as const;

export type OpusLocaleA = (typeof OPUS_WAVE_LOCALES_A)[number];
export type OpusLocaleB = (typeof OPUS_WAVE_LOCALES_B)[number];
export type OpusLocaleC = (typeof OPUS_WAVE_LOCALES_C)[number];

export interface OpusTable1Row {
  venueLabel: string;
  district: string;
  formulaNote: string;
  priceSummary: string;
  targetKind: 'primary' | 'event' | 'category' | 'orthodox';
  targetSlug: string;
  anchorLabel?: string;
}

export interface OpusTable2Row {
  col1: string;
  col2: string;
  col3: string;
  targetKind: 'primary' | 'event' | 'category' | 'orthodox';
  targetSlug: string;
  anchorLabel?: string;
}

export interface OpusWaveGuideLexicon {
  /** SEO guide.title (24..62 chars, no trailing prepositions) */
  title: string;
  /** Compact Hero display headline (<= 24 chars) */
  disp: string;
  /** Meta description / excerpt base (95..155 chars) */
  exc: string;
  /** Localized anchor text for the primary money route */
  primaryAnc: string;
  /** Section 1: Vertical Opening + 2 Data Matrices */
  h2_s1: string;
  h3_s1_intro: string;
  lead_pre: string;
  lead_post: string;
  deep_p2: string;
  deep_p3: string;
  h3_s1_t1: string;
  thT1Formula: string;
  t1Rows: OpusTable1Row[];
  h3_s1_t2: string;
  thT2: [string, string, string];
  t2Rows: OpusTable2Row[];
  /** Section 2: Bespoke Vertical Deep-Dive Part 1 */
  h2_s2: string;
  h3_s2_1: string;
  s2_p1: string;
  h3_s2_2: string;
  s2_p2: string;
  h3_s2_3: string;
  s2_bullets: string[];
  /** Section 3: Bespoke Vertical Deep-Dive Part 2 */
  h2_s3: string;
  h3_s3_1: string;
  s3_p1: string;
  h3_s3_2: string;
  s3_p2: string;
  h3_s3_3: string;
  s3_bullets: string[];
  /** Section 4: Bespoke Vertical Territory / Formats / Comparison */
  h2_s4: string;
  h3_s4_1: string;
  s4_p1: string;
  h3_s4_2: string;
  s4_p2: string;
  h3_s4_3: string;
  s4_bullets: string[];
  /** Section 5 & 6 Bespoke Vertical Paragraphs (Dress Code, Etiquette, Card Checkout & Real Transport) */
  s5_p1: string;
  s5_p2: string;
  s6_p1: string;
  s6_p2: string;
  /** Optional clean-structure overrides (1 single price table, bespoke Sec 5/6 & 6 bespoke FAQs, zero generic matrix) */
  omitTable2?: boolean;
  omitGenericPartnerMatrix?: boolean;
  h2_s5?: string;
  h3_s5_1?: string;
  h3_s5_2?: string;
  h3_s5_3?: string;
  s5_p3?: string;
  s5_bullets?: string[];
  h2_s6?: string;
  h3_s6_1?: string;
  h3_s6_2?: string;
  h3_s6_3?: string;
  s6_p3?: string;
  s6_steps?: string[];
  s6_bullets?: string[];
  logisticsHeaders?: [string, string, string, string];
  logisticsRows?: Array<[string, string, string, string]>;
  /** Bespoke Vertical FAQs (faq1..3 required; faq4..6 optional override so 0 generic clubbing FAQs leak) */
  faq1_q: string;
  faq1_a: string;
  faq2_q: string;
  faq2_a: string;
  faq3_q: string;
  faq3_a: string;
  faq4_q?: string;
  faq4_a?: string;
  faq5_q?: string;
  faq5_a?: string;
  faq6_q?: string;
  faq6_a?: string;
}

export type OpusWaveGuideLexiconMap = Record<LocaleCode, OpusWaveGuideLexicon>;
