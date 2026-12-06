import test from 'node:test';
import assert from 'node:assert/strict';
import { allVenuesIncludingTemporarilyHidden } from '../lib/venuesData';
import { getEnhancedVenueGallery } from '../lib/venueDossiers35';

// Foto che prima riempivano le gallerie corte di qualsiasi locale (6 dic 2026, The Beach mostrava foto di altri club).
const RIEMPITIVI = [
  '/images/venues/gattopardo/gattopardo-interior-01.webp',
  '/images/venues/the-club-milano/the-club-milano-interior-01.webp',
  '/images/venues/play-club-milano/play-club-milano-interior-01.webp',
  '/images/venues/11-clubroom/11-clubroom-interior-01.webp',
  '/images/venues/church-81/church-81-interior-01.webp',
  '/images/venues/ceresio-7/ceresio-7-interior-01.webp',
  '/images/venues/terrazza-21/terrazza-21-interior-01.webp',
  '/images/venues/mib-milano/mib-milano-interior-01.webp',
];

test('Foto & Atmosfera: la galleria di una scheda contiene solo foto del locale stesso', () => {
  assert.ok(allVenuesIncludingTemporarilyHidden.length > 50);
  for (const venue of allVenuesIncludingTemporarilyHidden) {
    const own = new Set([...(venue.gallery || []), ...(venue.image ? [venue.image] : [])]);
    const gallery = getEnhancedVenueGallery(venue);
    for (const src of gallery) {
      if (RIEMPITIVI.includes(src)) {
        assert.ok(own.has(src), `${venue.id} mostra ${src}, che non è una sua foto`);
      }
    }
  }
  const beach = allVenuesIncludingTemporarilyHidden.find((v) => v.id === 'v-the-beach-milano');
  if (beach) {
    for (const src of getEnhancedVenueGallery(beach)) assert.doesNotMatch(src, /gattopardo|the-club-milano|play-club|11-clubroom|church-81/);
  }
});
