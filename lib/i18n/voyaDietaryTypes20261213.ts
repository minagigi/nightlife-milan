// Types for the 2026-12-13 Voya Rooftop Capodanno 2027 Exclusive Dietary Pillar Guides (g-187..g-189)
import type { LocaleCode } from './localeRegistry';

export type VoyaLocaleA = 'en' | 'it' | 'es' | 'fr' | 'de' | 'pt' | 'nl' | 'ru' | 'tr' | 'zh' | 'ar' | 'pl';
export type VoyaLocaleB = 'ro' | 'bg' | 'hr' | 'cs' | 'da' | 'et' | 'fi' | 'el' | 'hu' | 'ga' | 'lv' | 'lt';
export type VoyaLocaleC = 'mt' | 'sk' | 'sl' | 'sv' | 'no' | 'is' | 'uk' | 'sq' | 'sr' | 'bs' | 'mk';

export interface VoyaCourseAdaptationRow {
  courseName: string;
  officialDish: string;
  adaptedCertifiedDish: string;
  protocolNote: string;
}

export interface VoyaLogisticsRow {
  aspect: string;
  details: string;
  priceOrRule: string;
}

export interface VoyaDietaryGuideLexicon {
  title: string;
  disp: string;
  exc: string;
  primaryAnc: string;
  clubAnc: string;
  hubAnc: string;
  h2_s1: string;
  h3_s1_intro: string;
  lead_pre: string;
  lead_post: string;
  deep_p2: string;
  deep_p3: string;
  h3_s1_t1: string;
  thT1: [string, string, string, string];
  t1Rows: VoyaCourseAdaptationRow[];
  h3_s1_t2: string;
  thT2: [string, string, string];
  t2Rows: VoyaLogisticsRow[];
  h2_s2: string;
  h3_s2_1: string;
  s2_p1: string;
  h3_s2_2: string;
  s2_p2: string;
  h3_s2_3: string;
  s2_bullets: string[];
  h2_s3: string;
  h3_s3_1: string;
  s3_p1: string;
  h3_s3_2: string;
  s3_p2: string;
  h3_s3_3: string;
  s3_bullets: string[];
  h2_s4: string;
  h3_s4_1: string;
  s4_p1: string;
  h3_s4_2: string;
  s4_p2: string;
  h3_s4_3: string;
  s4_bullets: string[];
  h2_s5: string;
  h3_s5_1: string;
  s5_p1: string;
  h3_s5_2: string;
  s5_p2: string;
  h3_s5_3: string;
  s5_bullets: string[];
  h2_s6: string;
  h3_s6_1: string;
  s6_p1: string;
  h3_s6_2: string;
  s6_p2: string;
  h3_s6_3: string;
  s6_bullets: string[];
  faq1_q: string;
  faq1_a: string;
  faq2_q: string;
  faq2_a: string;
  faq3_q: string;
  faq3_a: string;
  faq4_q: string;
  faq4_a: string;
  faq5_q: string;
  faq5_a: string;
  faq6_q: string;
  faq6_a: string;
}

export type VoyaDietaryGuideLexiconMap = Record<LocaleCode, VoyaDietaryGuideLexicon>;
