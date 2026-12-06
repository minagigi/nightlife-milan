import type { OctoberEventRecord } from '@/lib/october-events/types';
import { FOTO_MASTER_BOCCIATE } from '@/lib/capodanno/fotoBocciate';

/**
 * Foto del locale giusto sui soli casi approvati dall'utente (3 dic 2026). Nessun'altra
 * pagina passa di qui: ogni estensione si concorda prima.
 */
type AssetKeys = [string, string, string, string];

/** Foto vere di Aria Club Milano, le stesse delle serate datate. */
const ARIA_ASSET_KEYS: AssetKeys = [
  'aria-club-milano-interior-01',
  'aria-club-milano-buffet-01',
  'aria-club-milano-bar-01',
  'aria-club-milano-garden-01',
];

/** Foto vere di Just Me Milano, le stesse delle altre serate. */
const JUSTME_ASSET_KEYS: AssetKeys = [
  'just-me-milano-torre-branca-01',
  'just-me-milano-cena-01',
  'just-me-milano-prive-01',
  'just-me-milano-party-01',
];

/**
 * Foto vere di Signorvino Navigli rifatte con Flow (3 dic 2026, richiesta dell'utente).
 * Ordine secondo le etichette: esterno, sala, brindisi, spettacolo.
 */
const SIGNORVINO_ASSET_KEYS: AssetKeys = [
  'signorvino-navigli-04',
  'signorvino-navigli-03',
  'signorvino-navigli-01',
  'signorvino-navigli-02',
];

const PLAY_CLUB_ASSET_KEYS: AssetKeys = [
  'play-club-milano-interior-01',
  'play-club-milano-interior-03',
  'play-club-milano-interior-05',
  'play-club-milano-interior-07',
];

const TOM_ASSET_KEYS: AssetKeys = ['tom-milano-01', 'tom-milano-02', 'tom-milano-03', 'tom-milano-04'];

const WEEKLY_ASSET_KEYS: Readonly<Record<string, AssetKeys>> = {
  aria: ARIA_ASSET_KEYS,
  playclub: PLAY_CLUB_ASSET_KEYS,
  tom: TOM_ASSET_KEYS,
};

/** Nessuna foto affidabile di questi locali: meglio nessuna galleria che un altro locale. */
const WEEKLY_HIDDEN = new Set([
  'loolapaloosa',
  'dock22',
  'the-roof-milano',
  'terrazza-aperol-milano',
  'innocenti-evasioni-terrazza-triennale',
]);
const DATED_HIDDEN_VENUES = new Set([
  'v-museoscienza',
  'v-museo-duomo',
  'v-planetario',
]);

export interface VenuePhotoOptions {
  customAssetKeys?: readonly string[];
  hideGallery?: boolean;
}

export function weeklyVenuePhotos(weekly: { clubSlug: string }): VenuePhotoOptions {
  if (WEEKLY_HIDDEN.has(weekly.clubSlug)) return { hideGallery: true };
  const keys = WEEKLY_ASSET_KEYS[weekly.clubSlug];
  if (!keys) return {};
  // Le foto bocciate dal revisore (6 dic 2026) non tornano online nemmeno sulle settimanali.
  const customAssetKeys = keys.filter((key) => !FOTO_MASTER_BOCCIATE.has(key));
  return customAssetKeys.length > 0 ? { customAssetKeys } : { hideGallery: true };
}

export function datedVenuePhotos(
  event: Pick<OctoberEventRecord, 'id' | 'venue' | 'startISO' | 'officialName'>,
): VenuePhotoOptions {
  if (DATED_HIDDEN_VENUES.has(event.venue.id)) return { hideGallery: true };
  if (event.venue.id === 'v-signorvino-navigli') return { customAssetKeys: SIGNORVINO_ASSET_KEYS };
  // Lo slug con «2027» prendeva le foto di Capodanno anche sulle serate successive.
  if (event.venue.id === 'v-justme' && event.startISO.startsWith('2027-') && !/capodanno/i.test(event.officialName)) {
    return { customAssetKeys: JUSTME_ASSET_KEYS };
  }
  return {};
}
