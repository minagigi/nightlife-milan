import { canonicalPageUrl } from '@/lib/i18n/locales';

// Metadati di licenza immagine richiesti da Google (rapporto "Image metadata"
// in Search Console): creditText, creator, copyrightNotice, license e
// acquireLicensePage. Senza license/acquireLicensePage/copyrightNotice ogni
// ImageObject che già espone creditText viene segnalato come WARNING.
// La pagina di licenza è la clausola "Image Rights" dei Termini, nella lingua
// della pagina (slug localizzati reali, nessun redirect).

const IMAGE_LICENSE_ORIGIN = 'https://nightlifemilan.com';

/** Ancora della clausola sui diritti d'immagine dentro la pagina Termini. */
export const IMAGE_LICENSE_ANCHOR = 'image-license';

export function imageLicensePageUrl(locale?: string): string {
  const base = canonicalPageUrl(IMAGE_LICENSE_ORIGIN, locale || 'en', '/terms');
  return `${base}#${IMAGE_LICENSE_ANCHOR}`;
}

export type ImageRightsFields = {
  creditText: string;
  creator: { '@type': 'Organization'; name: string; url: string };
  copyrightNotice: string;
  copyrightHolder: { '@type': 'Organization'; name: string; url: string };
  license: string;
  acquireLicensePage: string;
};

/** Blocco da espandere in ogni nodo JSON-LD `ImageObject` di contenuto. */
export function imageRightsFields(locale?: string): ImageRightsFields {
  const licensePage = imageLicensePageUrl(locale);
  return {
    creditText: 'Nightlife Milan',
    creator: { '@type': 'Organization', name: 'Nightlife Milan', url: IMAGE_LICENSE_ORIGIN },
    copyrightNotice: '© Magister Mida LLC · Nightlife Milan',
    copyrightHolder: { '@type': 'Organization', name: 'Magister Mida LLC', url: IMAGE_LICENSE_ORIGIN },
    license: licensePage,
    acquireLicensePage: licensePage,
  };
}
