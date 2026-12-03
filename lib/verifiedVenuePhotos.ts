import type { OctoberEventRecord } from '@/lib/october-events/types';

/**
 * Foto del locale giusto su tre casi segnalati (ordine dell'utente, 3 dic 2026): le
 * settimanali di Aria, le serate di Signorvino Navigli e Just Me del 14 gennaio 2027.
 * Nessun'altra pagina passa di qui: ogni estensione si concorda prima.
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

/** Thursday Night del 14 gennaio 2027: lo slug con «2027» prendeva le foto di Capodanno. */
const JUSTME_14_JANUARY_ID = '252712';
const SIGNORVINO_VENUE_ID = 'v-signorvino-navigli';

export function weeklyVenuePhotoKeys(weekly: { clubSlug: string }): AssetKeys | null {
  return weekly.clubSlug === 'aria' ? ARIA_ASSET_KEYS : null;
}

export function datedVenuePhotos(
  event: Pick<OctoberEventRecord, 'id' | 'venue'>,
): { customAssetKeys?: AssetKeys; hideGallery?: boolean } {
  // Di Signorvino Navigli non abbiamo ancora foto vere: meglio nessuna galleria che un altro locale.
  if (event.venue.id === SIGNORVINO_VENUE_ID) return { hideGallery: true };
  if (event.venue.id === 'v-justme' && event.id === JUSTME_14_JANUARY_ID) {
    return { customAssetKeys: JUSTME_ASSET_KEYS };
  }
  return {};
}
