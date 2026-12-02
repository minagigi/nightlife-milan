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
]);

interface HiddenVenueDescriptor {
  readonly venueId: string;
  readonly singlePassVenueIds: readonly string[];
  readonly capodannoSlugs: readonly string[];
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
  return HIDDEN_CAPODANNO_SLUGS.has(slug.trim().toLowerCase());
}

export function getTemporarilyHiddenCapodannoSlugs(): ReadonlySet<string> {
  return HIDDEN_CAPODANNO_SLUGS;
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
  if (HIDDEN_CAPODANNO_SLUGS.has(clean)) return true;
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
 * Dynamically removes "and Il Gattopardo" (across all 35 localized conjunctions)
 * from the V01 partnerClubs subtitle when `v-gattopardo` is temporarily hidden.
 */
export function cleanPartnerClubsSubtitle35(subtitle: string): string {
  if (!TEMPORARILY_HIDDEN_VENUE_IDS.has('v-gattopardo') || !subtitle) return subtitle;
  return subtitle.replace(/Terrazza Duomo 21\s+\S+\s+Il Gattopardo([.。])/gu, 'Terrazza Duomo 21$1');
}
