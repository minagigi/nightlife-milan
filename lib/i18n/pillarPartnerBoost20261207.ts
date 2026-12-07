// Merged 35-locale handcrafted native lexicon for Partner Boost 2026-12-07:
// - New pillar g-153: Super G All 4 Alpine Locations (Cortina, Madonna di Campiglio + Zangola, Courmayeur, Cervinia) NYE 2027, Menus & 1,000 EUR VIP Tables
// - Full >= 2,100-word 6-section expansion of g-87: Panoramic Rooftops NYE 2027 Milan (Voya 20th Floor #1, The Dome, Terrazza Gallia SOLD OUT, Ceresio 7 Closed)
// - 100% additive 35-locale upgrades for g-126 (Philipp's), g-15 + g-147 (Just Me 3 dates), g-16 (Pineta), g-125 (Carlsberg OL Family),
//   g-18 + g-32 (Voya 2026/2027), and g-137 (Techno & Electronic Clubbing NYE 2027).
import type { LocaleCode } from './localeRegistry';
import { ALL_35_LOCALES } from './localizedSlugs35';
import {
  PARTNER_BOOST_20261207_LEX_A,
  type PartnerBoostLexicon35,
} from './pillarPartnerBoost20261207A';
import { PARTNER_BOOST_20261207_LEX_B } from './pillarPartnerBoost20261207B';
import { PARTNER_BOOST_20261207_LEX_C } from './pillarPartnerBoost20261207C';

export type { PartnerBoostLexicon35 };

export const PARTNER_BOOST_20261207_LEX: Record<LocaleCode, PartnerBoostLexicon35> = {
  ...PARTNER_BOOST_20261207_LEX_A,
  ...PARTNER_BOOST_20261207_LEX_B,
  ...PARTNER_BOOST_20261207_LEX_C,
};

export const PARTNER_BOOST_G153_SLUGS_35: Record<LocaleCode, string> = ALL_35_LOCALES.reduce(
  (acc, loc) => {
    acc[loc] = PARTNER_BOOST_20261207_LEX[loc].sg_slug;
    return acc;
  },
  {} as Record<LocaleCode, string>,
);
