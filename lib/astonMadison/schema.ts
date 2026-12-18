// Dati strutturati e galleria SEO della serata Aston × Circle al Madison (26/27 dicembre 2026).
// Modello: scheda Capodanno del Just Me (un'Offer per ogni prezzo, artisti veri, orari reali).
import {
  ASTON_MADISON_END_ISO,
  ASTON_MADISON_PRICES,
  ASTON_MADISON_START_ISO,
  getAstonMadisonCopy,
} from './content';

/**
 * Foto della galleria «Ambienti reali»: le 4 foto Flow rifatte da foto vere del Madison
 * (data/MAPPA-SORGENTI-REALI-GALLERIE.json). `altIndex` punta a `event.img_alt`.
 */
export const ASTON_MADISON_GALLERY = [
  { assetKey: 'madison-milano-consolle-pista-sala-principale', altIndex: 4 },
  { assetKey: 'madison-milano-prive-fontana-oro', altIndex: 1 },
  { assetKey: 'madison-milano-palco-ballerine-ledwall', altIndex: 2 },
  { assetKey: 'madison-milano-photo-booth-sala', altIndex: 3 },
] as const;

export const ASTON_MADISON_GALLERY_KEYS = ASTON_MADISON_GALLERY.map((g) => g.assetKey);

/** Alt localizzato della foto di galleria con quell'assetKey. */
export function astonMadisonGalleryAlt(locale: string, assetKey: string): string | null {
  const item = ASTON_MADISON_GALLERY.find((g) => g.assetKey === assetKey);
  if (!item) return null;
  const alts = getAstonMadisonCopy(locale).event.img_alt;
  return alts[item.altIndex] || null;
}

/** Correzioni allo schema Event generico: orari veri, artisti, un'Offer per ogni formula. */
export function astonMadisonSchemaPatch(locale: string, eventUrl: string): Record<string, unknown> {
  const c = getAstonMadisonCopy(locale).event;
  return {
    startDate: ASTON_MADISON_START_ISO,
    endDate: ASTON_MADISON_END_ISO,
    performer: [
      { '@type': 'Person', name: 'Willy El Coyote', sameAs: ['https://www.instagram.com/djwillyelcoyote/'] },
      { '@type': 'Person', name: 'Racca', sameAs: ['https://www.instagram.com/raccadj/'] },
    ],
    offers: ASTON_MADISON_PRICES.map((row) => ({
      '@type': 'Offer',
      name: c[row.key],
      url: eventUrl,
      price: String(row.eur),
      priceCurrency: 'EUR',
      eligibleQuantity: { '@type': 'QuantitativeValue', value: row.people },
      availability: 'https://schema.org/InStock',
      validFrom: '2026-12-17T00:00:00+01:00',
      validThrough: ASTON_MADISON_START_ISO,
    })),
  };
}
