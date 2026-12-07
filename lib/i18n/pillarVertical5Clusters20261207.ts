// Aggregated 35-locale native lexicon & slug registry for Vertical 5 Clusters 2026-12-07 (g-154..g-158).
// Covers all 35 real locales in ALL_35_LOCALES (Part A + Part B + Part C), zero English fallback.
import { type LocaleCode } from './localeRegistry';
import { ALL_35_LOCALES } from './localizedSlugs35';
import {
  VERTICAL_5CLUSTERS_20261207_LEX_A,
  type Vertical5ClustersLexicon35,
  type VerticalGuideClusterCopy,
} from './pillarVertical5Clusters20261207A';
import { VERTICAL_5CLUSTERS_20261207_LEX_B } from './pillarVertical5Clusters20261207B';
import { VERTICAL_5CLUSTERS_20261207_LEX_C } from './pillarVertical5Clusters20261207C';

export type { Vertical5ClustersLexicon35, VerticalGuideClusterCopy };

export type Vertical5ClusterGuideId = 'g-154' | 'g-155' | 'g-156' | 'g-157' | 'g-158';

export const VERTICAL_5CLUSTERS_GUIDE_IDS: readonly Vertical5ClusterGuideId[] = [
  'g-154',
  'g-155',
  'g-156',
  'g-157',
  'g-158',
] as const;

export const VERTICAL_5CLUSTERS_20261207_LEX: Record<LocaleCode, Vertical5ClustersLexicon35> = {
  ...VERTICAL_5CLUSTERS_20261207_LEX_A,
  ...VERTICAL_5CLUSTERS_20261207_LEX_B,
  ...VERTICAL_5CLUSTERS_20261207_LEX_C,
};

function buildSlugMap(
  pick: (lex: Vertical5ClustersLexicon35) => VerticalGuideClusterCopy,
): Record<LocaleCode, string> {
  const out = {} as Record<LocaleCode, string>;
  for (const loc of ALL_35_LOCALES) {
    out[loc] = pick(VERTICAL_5CLUSTERS_20261207_LEX[loc]).slug;
  }
  return out;
}

export const VERTICAL_5CLUSTERS_SLUGS_35: Record<Vertical5ClusterGuideId, Record<LocaleCode, string>> = {
  'g-154': buildSlugMap((l) => l.g154),
  'g-155': buildSlugMap((l) => l.g155),
  'g-156': buildSlugMap((l) => l.g156),
  'g-157': buildSlugMap((l) => l.g157),
  'g-158': buildSlugMap((l) => l.g158),
};
