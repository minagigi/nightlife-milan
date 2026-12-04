/**
 * Central single-switch registry for venues temporarily hidden from public
 * pages, event calendars, Capodanno 2027 listings, navigation, search,
 * sitemaps, and direct checkout across all 35 enabled locales.
 *
 * Source records, translations, SKUs, and image assets on disk remain intact.
 * To restore a venue, remove its ID from `TEMPORARILY_HIDDEN_VENUE_IDS`.
 */

export const TEMPORARILY_HIDDEN_VENUE_IDS: ReadonlySet<string> = new Set<string>([
  'v-gattopardo',
  'v-terrazza21',
]);

interface HiddenVenueDescriptor {
  readonly venueId: string;
  readonly singlePassVenueIds: readonly string[];
  readonly capodannoSlugs: readonly string[];
  readonly capodannoAliases?: readonly string[];
  readonly guideIds?: readonly string[];
  readonly guideAliases?: readonly string[];
  /** Guide that takes over the old guide URLs of the hidden venue (instead of the guides hub). */
  readonly guideRedirectId?: string;
  readonly guideSlugPattern?: RegExp;
  readonly clubAliases: readonly string[];
  readonly slugSegmentPattern: RegExp;
  readonly namePattern: RegExp;
}

const HIDDEN_VENUE_DESCRIPTORS: Readonly<Record<string, HiddenVenueDescriptor>> = {
  'v-gattopardo': {
    venueId: 'v-gattopardo',
    singlePassVenueIds: ['il-gattopardo'],
    capodannoSlugs: ['capodanno-il-gattopardo-milano'],
    clubAliases: [
      'gattopardo-milano',
      'gattopardo',
      'il-gattopardo',
      'il-gattopardo-milano',
      'il-gattopardo-milan',
    ],
    slugSegmentPattern: /(?:^|-)(?:il-)?gattopardo(?:-|$)/i,
    namePattern: /\bgattopardo\b/i,
  },
  'v-terrazza21': {
    venueId: 'v-terrazza21',
    singlePassVenueIds: ['terrazza-duomo-21'],
    capodannoSlugs: ['capodanno-terrazza-duomo-21'],
    capodannoAliases: [
      'capodanno-terrazza-mare',
      'capodanno-terrazza-mare-milano',
      'new-years-eve-terrazza-mare-2027',
      'new-years-eve-terrazza-duomo-21-milan-2027',
      'capodanno-terrazza-duomo-21-milano-2027',
    ],
    // g-32 is public again (4 Dec 2026) as the "from Piazza Duomo to Voya Rooftop" guide:
    // only its old Terrazza URLs and aliases keep redirecting, now to its new localized slug.
    guideAliases: [
      'g-32',
      'terrazza-duomo-21-milan',
      'terrazza-duomo-21-milano',
      'terrazza-21-milan',
      'terrazza-21-milano',
      'duomo-21',
      'terrazza-mare',
    ],
    guideRedirectId: 'g-32',
    guideSlugPattern: /(?:^|-)(?:terrazza-?21|terrazza-duomo-?21|duomo-?21|terrazza-ma-?re)(?:-|$)/i,
    clubAliases: [
      'terrazza-21',
      'terrazza21',
      'terrazza-duomo-21',
      'terrazza-21-milano',
      'terrazza-duomo-21-milano',
      'terrazza-duomo-21-milan',
      'terrazza-21-milan',
    ],
    slugSegmentPattern: /(?:^|-)(?:terrazza-?21|terrazza-duomo-?21|terrazza-ma-?re|terrazza-mare)(?:-|$)/i,
    namePattern: /\b(?:terrazza\s+(?:duomo\s+)?21|terrazza\s+ma\.?re|duomo\s+21)\b/i,
  },
};

function getActiveDescriptors(): readonly HiddenVenueDescriptor[] {
  const list: HiddenVenueDescriptor[] = [];
  for (const id of TEMPORARILY_HIDDEN_VENUE_IDS) {
    const desc = HIDDEN_VENUE_DESCRIPTORS[id];
    if (desc) list.push(desc);
  }
  return list;
}

const ACTIVE_DESCRIPTORS: readonly HiddenVenueDescriptor[] = getActiveDescriptors();

const HIDDEN_SINGLE_PASS_IDS: ReadonlySet<string> = new Set<string>(
  ACTIVE_DESCRIPTORS.flatMap((d) => d.singlePassVenueIds),
);

const HIDDEN_CAPODANNO_SLUGS: ReadonlySet<string> = new Set<string>(
  ACTIVE_DESCRIPTORS.flatMap((d) => d.capodannoSlugs),
);

const HIDDEN_CAPODANNO_ALIASES: ReadonlySet<string> = new Set<string>(
  ACTIVE_DESCRIPTORS.flatMap((d) => d.capodannoAliases ?? []),
);

const HIDDEN_GUIDE_IDS: ReadonlySet<string> = new Set<string>(
  ACTIVE_DESCRIPTORS.flatMap((d) => d.guideIds ?? []),
);

const HIDDEN_GUIDE_ALIASES: ReadonlySet<string> = new Set<string>(
  ACTIVE_DESCRIPTORS.flatMap((d) => d.guideAliases ?? []),
);

const HIDDEN_CLUB_ALIASES: ReadonlySet<string> = new Set<string>(
  ACTIVE_DESCRIPTORS.flatMap((d) => d.clubAliases),
);

export function isTemporarilyHiddenVenueId(venueId: string | null | undefined): boolean {
  if (!venueId) return false;
  return TEMPORARILY_HIDDEN_VENUE_IDS.has(venueId.trim());
}

export function isTemporarilyHiddenSinglePassVenueId(
  singlePassVenueId: string | null | undefined,
): boolean {
  if (!singlePassVenueId) return false;
  return HIDDEN_SINGLE_PASS_IDS.has(singlePassVenueId.trim());
}

export function isTemporarilyHiddenCapodannoSlug(slug: string | null | undefined): boolean {
  if (!slug) return false;
  const clean = slug.trim().toLowerCase();
  return HIDDEN_CAPODANNO_SLUGS.has(clean) || HIDDEN_CAPODANNO_ALIASES.has(clean);
}

export function getTemporarilyHiddenCapodannoSlugs(): ReadonlySet<string> {
  return HIDDEN_CAPODANNO_SLUGS;
}

export function getTemporarilyHiddenCapodannoAliases(): ReadonlySet<string> {
  return HIDDEN_CAPODANNO_ALIASES;
}

export function isTemporarilyHiddenGuideId(guideId: string | null | undefined): boolean {
  if (!guideId) return false;
  return HIDDEN_GUIDE_IDS.has(guideId.trim());
}

export function getTemporarilyHiddenGuideIds(): ReadonlySet<string> {
  return HIDDEN_GUIDE_IDS;
}

export function isTemporarilyHiddenGuideSlug(slug: string | null | undefined): boolean {
  if (!slug || ACTIVE_DESCRIPTORS.length === 0) return false;
  const clean = slug.trim().toLowerCase();
  if (!clean) return false;
  if (HIDDEN_GUIDE_IDS.has(clean) || HIDDEN_GUIDE_ALIASES.has(clean)) return true;
  return ACTIVE_DESCRIPTORS.some((d) => d.guideSlugPattern?.test(clean) ?? false);
}

/**
 * Guide that replaces the old guide URL of a temporarily hidden venue, if its
 * descriptor declares one. `null` means the URL falls back to the guides hub.
 */
export function getTemporarilyHiddenGuideRedirectId(slug: string | null | undefined): string | null {
  if (!slug || ACTIVE_DESCRIPTORS.length === 0) return null;
  const clean = slug.trim().toLowerCase();
  if (!clean) return null;
  const match = ACTIVE_DESCRIPTORS.find(
    (d) =>
      (d.guideIds?.includes(clean) ?? false) ||
      (d.guideAliases?.includes(clean) ?? false) ||
      (d.guideSlugPattern?.test(clean) ?? false),
  );
  return match?.guideRedirectId ?? null;
}

export function isTemporarilyHiddenClubSlug(slug: string | null | undefined): boolean {
  if (!slug || ACTIVE_DESCRIPTORS.length === 0) return false;
  const clean = slug.trim().toLowerCase();
  if (!clean) return false;
  if (HIDDEN_CLUB_ALIASES.has(clean)) return true;
  return ACTIVE_DESCRIPTORS.some((d) => d.slugSegmentPattern.test(clean));
}

export function isTemporarilyHiddenVenueName(name: string | null | undefined): boolean {
  if (!name || ACTIVE_DESCRIPTORS.length === 0) return false;
  return ACTIVE_DESCRIPTORS.some((d) => d.namePattern.test(name));
}

export function isTemporarilyHiddenEventSlug(slug: string | null | undefined): boolean {
  if (!slug || ACTIVE_DESCRIPTORS.length === 0) return false;
  const clean = slug.trim().toLowerCase();
  if (!clean) return false;
  if (HIDDEN_CAPODANNO_SLUGS.has(clean) || HIDDEN_CAPODANNO_ALIASES.has(clean)) return true;
  return ACTIVE_DESCRIPTORS.some((d) => d.slugSegmentPattern.test(clean));
}

export function isTemporarilyHiddenEventRecord(
  record:
    | {
        id?: string | null;
        venueId?: string | null;
        clubSlug?: string | null;
        venue?: { id?: string | null; name?: string | null } | null;
      }
    | null
    | undefined,
): boolean {
  if (!record || ACTIVE_DESCRIPTORS.length === 0) return false;
  if (record.venueId && isTemporarilyHiddenVenueId(record.venueId)) return true;
  if (record.venue?.id && isTemporarilyHiddenVenueId(record.venue.id)) return true;
  if (record.clubSlug && isTemporarilyHiddenClubSlug(record.clubSlug)) return true;
  if (record.venue?.name && isTemporarilyHiddenVenueName(record.venue.name)) return true;
  if (record.id && isTemporarilyHiddenEventSlug(record.id)) return true;
  return false;
}

/**
 * Dynamically removes "Terrazza Duomo 21" and "Il Gattopardo" (across all 35 localized
 * conjunctions and punctuation scripts) from the V01 partnerClubs subtitle when hidden.
 */
export function cleanPartnerClubsSubtitle35(subtitle: string): string {
  if (!subtitle) return subtitle;
  let out = subtitle;
  if (TEMPORARILY_HIDDEN_VENUE_IDS.has('v-gattopardo')) {
    out = out.replace(/Terrazza Duomo 21\s+\S+\s+Il Gattopardo([.。])/gu, 'Terrazza Duomo 21$1');
  }
  if (TEMPORARILY_HIDDEN_VENUE_IDS.has('v-terrazza21')) {
    out = out
      .replace(/[,，、،]\s*[^,，、،.。)]*?Terrazza Duomo 21([.。])/gu, '$1')
      .replace(/Terrazza Duomo 21\s+\S+\s+(?=Il Gattopardo)/gu, '');
  }
  return out;
}

const TERRAZZA21_MENTION_SOURCE =
  '(?:Terrazza\\s*(?:Duomo\\s*)?21(?!\\d)|Duomo\\s*21(?!\\d)|Terrazza\\s*MA\\.?RE(?!\\p{L})|\\bMA\\.RE\\b)';
const TERRAZZA21_MENTION_RE = new RegExp(TERRAZZA21_MENTION_SOURCE, 'iu');
const TERRAZZA21_HREF_RE = /href="[^"]*(?:terrazza-?(?:duomo-?)?21|duomo-?21(?!\d)|terrazza-ma-?re)[^"]*"/gi;

/**
 * Guide-only safety net. Guide sources no longer name Terrazza Duomo 21; if a mention
 * slips back in, the sentence keeps its structure and the mention becomes Voya Rooftop
 * (dropped from lists that already name Voya, together with its own parenthetical details).
 * Kept apart from `scrubTerrazza21Mentions`, which Capodanno pages share.
 */
export function scrubTerrazza21GuideText(input: string, voyaHref: string): string {
  if (!input || !TEMPORARILY_HIDDEN_VENUE_IDS.has('v-terrazza21')) return input;
  const hasMention = TERRAZZA21_MENTION_RE.test(input);
  let s = input.replace(TERRAZZA21_HREF_RE, `href="${voyaHref}"`);
  if (!hasMention) return s;
  const mention = `${TERRAZZA21_MENTION_SOURCE}(?:\\s*\\([^()<>]*\\))?`;
  // Table rows that belong to the hidden venue carry its own prices: drop the whole row.
  s = s.replace(
    new RegExp(`<tr\\b[^>]*>\\s*<t[dh]\\b[^>]*>(?:(?!</t[dh]>)[\\s\\S])*${TERRAZZA21_MENTION_SOURCE}(?:(?!</tr>)[\\s\\S])*</tr>`, 'giu'),
    '',
  );
  // Lists that already name Voya: drop the mention with one separator.
  s = s.replace(/[^<>]+/gu, (textNode) => {
    if (!TERRAZZA21_MENTION_RE.test(textNode)) return textNode;
    let node = textNode;
    if (/\bVoya\b/u.test(node)) {
      node = node
        .replace(new RegExp(`\\s*[,，、،·/|]\\s*${mention}`, 'giu'), '')
        .replace(new RegExp(`${mention}\\s*[,，、،·/|]\\s*`, 'giu'), '');
    }
    return node.replace(new RegExp(mention, 'giu'), 'Voya Rooftop');
  });
  return s;
}

/**
 * Images with neutral file names that actually show Terrazza Duomo 21 (checked by eye and
 * by dHash on 4 Dec 2026): no public guide may use them while the venue is hidden.
 */
export const TERRAZZA21_LOOKALIKE_SRCS: ReadonlySet<string> = new Set<string>([
  '/images/pillars/zone-inline-09-b.webp',
  '/images/pillars/zone-inline-09-c.webp',
  '/images/pillars/zone-inline-11-c.webp',
  '/images/pillars/zone-inline-12-a.webp',
  '/images/pillars/zone-09.webp',
  '/images/pillars/zone-12.webp',
  '/images/zones/zone-porta-romana.webp',
  '/images/seo-events/master/capodanno-piazza-duomo-flow-01.webp',
  '/images/seo-events/master/live-club-trezzo.webp',
  '/images/seo-events/master/loolapaloosa-milano.webp',
]);

/**
 * Deterministically strips any residual mention of Terrazza Duomo 21 / Terrazza 21 /
 * Duomo 21 / Terrazza MA.RE from localized prose, lists, badges, or HTML fragments
 * across all 35 languages when `v-terrazza21` is hidden.
 */
export function scrubTerrazza21Mentions(input: string): string {
  if (!input || !TEMPORARILY_HIDDEN_VENUE_IDS.has('v-terrazza21')) return input;
  if (!/terrazza\s*(?:duomo\s*)?21|duomo\s*21|terrazza\s*ma\.?re|ma\.re/i.test(input)) {
    return input;
  }
  let s = input;
  // 1. Strip HTML anchor tags wrapping Terrazza Duomo 21 / Terrazza 21 / MA.RE (+ adjacent separator)
  s = s.replace(/\s*·\s*<a\b[^>]*>[^<]*(?:Terrazza\s*(?:Duomo\s*)?21|Duomo\s*21|Terrazza\s*MA\.?RE)[^<]*<\/a>/giu, '');
  s = s.replace(/<a\b[^>]*>[^<]*(?:Terrazza\s*(?:Duomo\s*)?21|Duomo\s*21|Terrazza\s*MA\.?RE)[^<]*<\/a>\s*·\s*/giu, '');
  s = s.replace(/<a\b[^>]*>[^<]*(?:Terrazza\s*(?:Duomo\s*)?21|Duomo\s*21|Terrazza\s*MA\.?RE)[^<]*<\/a>/giu, 'MIB Milano');
  // 2. Strip HTML table rows <tr>...</tr> whose cells mention Terrazza Duomo 21 / Terrazza MA.RE
  s = s.replace(/<tr\b[^>]*>(?:(?!<\/tr>)[\s\S])*(?:Terrazza\s*(?:Duomo\s*)?21|Terrazza\s*MA\.?RE)(?:(?!<\/tr>)[\s\S])*<\/tr>/giu, '');
  // 3. Replace compound Terrazza Duomo 21 & Terrazza MA.RE (+ optional parenthetical details) in prose
  s = s.replace(
    /[,，、،]\s*(?:la\s+|the\s+)?Terrazza\s+Duomo\s+21(?:\s*(?:&|e|and|y|et|und|\/|\+|и|و)\s*(?:la\s+)?Terrazza\s+MA\.?RE(?:\s+5F)?)?(?:\s*\([^)]*\))?(?:\s+(?:e|and|y|et|und)\s+Terrazza\s+MA\.?RE(?:\s*\([^)]*\))?)?/giu,
    '',
  );
  s = s.replace(
    /(?:Terrazza\s+Duomo\s+21(?:\s*(?:&|e|and|y|et|und|\/|\+|и|و)\s*Terrazza\s+MA\.?RE)?|Terrazza\s+MA\.?RE|Terrazza\s+21|Duomo\s+21)(?:\s*\([^)]*\))?\s*(?:·|•)\s*/giu,
    '',
  );
  s = s.replace(
    /\s*(?:·|•)\s*(?:Terrazza\s+Duomo\s+21(?:\s*(?:&|e|and|y|et|und|\/|\+|и|و)\s*Terrazza\s+MA\.?RE)?|Terrazza\s+MA\.?RE(?:\s*2-Michelin\s*\(\d+\))?|Terrazza\s+21|Duomo\s+21)(?:\s*\([^)]*\))?/giu,
    '',
  );
  // 4. Replace slash/comma list items & remaining standalone mentions with MIB Milano / Radio Rooftop contextually
  s = s.replace(/\s*\/\s*Duomo\s+21\b/giu, '');
  s = s.replace(/\bDuomo\s+21\s*\/\s*/giu, '');
  s = s.replace(/[,，、،]\s*(?:Terrazza\s+Duomo\s+21|Terrazza\s+21|Duomo\s+21|Terrazza\s+MA\.?RE)(?:\s*\([^)]*\))?/giu, '');
  s = s.replace(/\s+(?:و|и|및|と|和)\s*(?:Terrazza\s+Duomo\s+21|Terrazza\s+21|Duomo\s+21|Terrazza\s*MA\.?RE)/giu, '');
  s = s.replace(/\bTerrazza\s+Duomo\s+21\s*(?:&|e|and|y|et|und|\/)\s*(?:Terrazza\s+)?MA\.?RE\b/giu, 'Radio Rooftop Milano');
  s = s.replace(/\bTerrazza\s+Duomo\s+21\b/giu, 'Radio Rooftop Milano');
  s = s.replace(/\bTerrazza\s+MA\.?RE\b/giu, 'Radio Rooftop Milano');
  s = s.replace(/\bMA\.RE\b/gu, 'Radio Rooftop');
  s = s.replace(/\bTerrazza\s+21\b/giu, 'Radio Rooftop Milano');
  s = s.replace(/\bDuomo\s+21\b/giu, 'MIB Milano');
  // Tidy double spaces or orphan punctuation
  s = s
    .replace(/\(\s*[,;·]\s*/gu, '(')
    .replace(/\s*[,;·]\s*\)/gu, ')')
    .replace(/\(\s*\)/gu, '')
    .replace(/ {2,}/gu, ' ');
  return s;
}
