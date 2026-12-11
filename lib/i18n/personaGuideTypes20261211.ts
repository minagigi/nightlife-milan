// Shared TypeScript contract for the 2026-12-11 Persona & Monza Capodanno 2027 Pillar Wave:
// - g-170: Capodanno Famiglie & Bambini Milano 2027 (First priority requested by user)
// - g-171: Capodanno Single & Chi e da Solo Milano 2027 (+ Solo Traveler angle)
// - g-172: Capodanno Romantico & Coppie Milano e Lombardia 2027
// - g-173: Capodanno Monza, Brianza & Gran Gala in Autodromo 2027
// - g-143 (POTENZIA): Cosa Fare a Milano a Capodanno 2027 - Viaggiatori & Solo Travelers
// Rules enforced:
// 1. Zero em-dash, zero exclamation marks, zero stars, zero Romanian cedillas.
// 2. Capodanno 2026-12-09 rule: online card checkout only with (20%) Concierge Service & Transaction Fees;
//    only card payment on nightlifemilan.com or official payment link on WhatsApp.
// 3. ZERO occurrences of removed/takedown venues (Arco della Pace removed venue, Via Piero della Francesca 47 removed venue,
//    Terrazza Duomo 21, MA.RE, Teatro Lirico Giorgio Gaber, Teatro Nazionale, Stage Entertainment, Roberto Cavalli).

import type { LocaleCode } from './localeRegistry';

export const PERSONA_WAVE_LOCALES_A = [
  'en', 'it', 'es', 'fr', 'de', 'pt', 'nl', 'ru', 'tr', 'zh', 'ar', 'pl',
] as const;

export const PERSONA_WAVE_LOCALES_B = [
  'ro', 'bg', 'hr', 'cs', 'da', 'et', 'fi', 'el', 'hu', 'ga', 'lv', 'lt',
] as const;

export const PERSONA_WAVE_LOCALES_C = [
  'mt', 'sk', 'sl', 'sv', 'no', 'is', 'uk', 'sq', 'sr', 'bs', 'mk',
] as const;

export type PersonaLocaleA = (typeof PERSONA_WAVE_LOCALES_A)[number];
export type PersonaLocaleB = (typeof PERSONA_WAVE_LOCALES_B)[number];
export type PersonaLocaleC = (typeof PERSONA_WAVE_LOCALES_C)[number];

/**
 * Row in Table 1 (Venue & Formula Matrix):
 * - venueLabel: Display name of the venue/hub row
 * - district: Verified street address & metro/area
 * - formulaNote: Localized highlights (e.g. kids menu details, social table format, 6-course skyline dinner, Autodromo tiers)
 * - priceSummary: Verified EUR prices (no raw "+20%" token, use "(20%)" or list price + online card checkout label)
 * - targetKind: 'primary' | 'event' | 'category' | 'orthodox'
 * - targetSlug: canonical Capodanno event slug or category id (ignored for 'primary' and 'orthodox')
 * - anchorLabel?: optional localized anchor text (defaults to statusConfirmed when omitted, or primary anc for 'primary')
 */
export interface PersonaTable1Row {
  venueLabel: string;
  district: string;
  formulaNote: string;
  priceSummary: string;
  targetKind: 'primary' | 'event' | 'category' | 'orthodox';
  targetSlug: string;
  anchorLabel?: string;
}

/**
 * Row in Table 2 (Decision / Schedule / Age / Logistics Matrix):
 * - col1: Profile / Time Window / Age Band / Route
 * - col2: Practical guidance & verified details
 * - col3: Budget & card checkout note (online card checkout only)
 * - targetKind: 'primary' | 'event' | 'category' | 'orthodox'
 * - targetSlug: canonical Capodanno event slug or category id
 * - anchorLabel?: optional localized anchor text
 */
export interface PersonaTable2Row {
  col1: string;
  col2: string;
  col3: string;
  targetKind: 'primary' | 'event' | 'category' | 'orthodox';
  targetSlug: string;
  anchorLabel?: string;
}

export interface SinglePersonaGuideLexicon {
  /** SEO guide.title (STRICTLY 24..62 chars, no trailing prepositions/conjunctions) */
  title: string;
  /** Compact Hero display headline (STRICTLY <= 24 chars, <= 2 lines) */
  disp: string;
  /** Meta description / excerpt base (STRICTLY 95..152 chars before withWhatsApp) */
  exc: string;
  /** Localized anchor text for the primary money route (linked in paragraph 1 and both tables of section 1) */
  primaryAnc: string;
  /** Distinct contextual lens (>= 14 words in native language; for zh include spaced tokens/numbers) prepended to shared sections to guarantee 0 cross-page <p> >= 320 boilerplate */
  focus: string;
  /** Section 1 H2 heading */
  h2_s1: string;
  /** Section 1 opening H3 */
  h3_s1_intro: string;
  /** Section 1 Table 1 H3 */
  h3_s1_t1: string;
  /** Section 1 Table 2 H3 */
  h3_s1_t2: string;
  /** Opening paragraph part before primaryAnc link */
  lead_pre: string;
  /** Opening paragraph part after primaryAnc link */
  lead_post: string;
  /** Second rich vertical paragraph in Section 1 (>= 70 words; for zh include spaced tokens so total guide words >= 2100) */
  deep_p2: string;
  /** Third rich vertical paragraph in Section 1 (>= 60 words covering practical logistics, honest sold-out/TBA notes, transport) */
  deep_p3: string;
  /** Table 1 column 3 header (e.g. Formula & Kids Menu / Social Table Format / Romantic Highlights / Gala Tiers) */
  thT1Formula: string;
  /** Table 2 headers: [col1Header, col2Header, col3Header] (col 4 uses standard status/booking header) */
  thT2: [string, string, string];
  /** At least 6 verified rows in Table 1; row 0 MUST have targetKind: 'primary' */
  t1Rows: PersonaTable1Row[];
  /** At least 5 verified rows in Table 2; row 0 MUST have targetKind: 'primary' */
  t2Rows: PersonaTable2Row[];
  /** Two vertical native FAQs specific to this persona/territory (prepended to 4 clean base FAQs = 6 total FAQs, pure text answers) */
  faq1_q: string;
  faq1_a: string;
  faq2_q: string;
  faq2_a: string;
}

export type PersonaGuideLexiconMap = Record<LocaleCode, SinglePersonaGuideLexicon>;
