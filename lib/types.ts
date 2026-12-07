import type { LocaleCode } from './i18n/locales';

// Enums for Taxonomies
export enum MusicGenre {
  TECHNO = 'TECHNO',
  HOUSE = 'HOUSE',
  HIP_HOP = 'HIP_HOP',
  REGGAETON = 'REGGAETON',
  COMMERCIAL = 'COMMERCIAL',
  EDM = 'EDM',
  LIVE_MUSIC = 'LIVE_MUSIC',
  INDIE = 'INDIE',
}

export enum MilanZone {
  NAVIGLI = 'NAVIGLI',
  BRERA = 'BRERA',
  ISOLA = 'ISOLA',
  SEMPIONE = 'SEMPIONE',
  PORTA_VENEZIA = 'PORTA_VENEZIA',
  CORSO_COMO = 'CORSO_COMO',
  TORTONA = 'TORTONA',
  CITY_LIFE = 'CITY_LIFE',
  CENTRO_STORICO = 'CENTRO_STORICO',
  ARCO_DELLA_PACE = 'ARCO_DELLA_PACE',
  RIPAMONTI = 'RIPAMONTI',
  NOLO = 'NOLO',
  PORTA_ROMANA = 'PORTA_ROMANA',
  LAMBRATE = 'LAMBRATE',
}

export enum VenueCategory {
  CLUB = 'CLUB',
  LOUNGE_BAR = 'LOUNGE_BAR',
  LIVE_MUSIC_VENUE = 'LIVE_MUSIC_VENUE',
  ROOFTOP = 'ROOFTOP',
  SPEAKEASY = 'SPEAKEASY',
}

// Localized Content Type - generalizzato a tutti i locali del registry
// (lib/i18n/locales.ts). Retrocompatibile con gli oggetti {en, it} esistenti:
// ogni lingua diversa da 'en' è opzionale, fallback a 'en' se mancante.
export type LocalizedString = { en: string } & Partial<Record<Exclude<LocaleCode, 'en'>, string>>;

export interface Zone {
  id: MilanZone;
  name: string;
  vibe: string;
  description: LocalizedString;
  image: string;
  stats: string;
  slug: string;
  tags: string[];
  metaTitle: LocalizedString;
  metaDescription: LocalizedString;
}

// Data Models
export interface Venue {
  id: string;
  slugs: LocalizedString;
  address: {
    streetAddress: string;
    addressLocality: string;
    postalCode: string;
    addressRegion?: string;
    addressCountry: 'IT';
  };
  coordinates: {
    latitude: number;
    longitude: number;
  };
  category: VenueCategory;
  zone: MilanZone;
  sameAs: string[]; // URLs to social media or official website
  localizedContent: {
    name: LocalizedString;
    description: LocalizedString;
    dressCode: LocalizedString;
    altTextImg: LocalizedString;
    insiderTip?: LocalizedString;
  };
  image?: string; // URL to main image
  gallery?: string[]; // Array of high-quality images for the venue
  isManaged?: boolean;
  isPriority?: boolean;
  isTrending?: boolean;
  priorityScore: number;
  isFeatured: boolean;
  ageRange?: string;
  priceRange?: string;
  tags?: string[];
  entryDifficulty?: 'Easy' | 'Medium' | 'Hard' | 'Exclusive';
  /**
   * Luogo pubblico (piazza, castello, parco): la scheda non mostra tavoli VIP, listini, pacchetti,
   * prenotazioni né offerte nel JSON-LD. Va di pari passo con `publicPlace: true` nella base slug
   * di lib/i18n/localizedSlugs35.ts (slug localizzato senza il token tavoli-vip).
   */
  isPublicPlace?: boolean;
  /**
   * Credito della foto di copertina quando è di terzi con licenza che chiede l'attribuzione (es. Wikimedia
   * Commons CC BY-SA): mostrato come didascalia sotto la cover e ripetuto in localizedContent.altTextImg.
   * Le foto in pubblico dominio non lo hanno. `modificata`: foto ritagliata da noi (indicazione delle modifiche chiesta dalla licenza).
   */
  credito?: {
    autore: string;
    licenza: string;
    licenzaUrl: string;
    fonteUrl: string;
    modificata?: boolean;
  };
}

export interface Performer {
  id: string;
  name: string; // Names usually don't need translation, but bio does
  type: 'Person' | 'PerformingGroup';
  sameAs: string[]; // URLs to Spotify, Soundcloud, Instagram, etc.
  localizedContent: {
    bio: LocalizedString;
  };
  image?: string;
}

export interface Event {
  id: string;
  venueId: string;
  performerId?: string; // Optional, some events might just be regular club nights
  genre: MusicGenre[];
  dateISO: string; // ISO 8601 format (e.g., "2024-12-31T23:00:00+01:00")
  endDateISO?: string;
  updatedAt?: string;
  pricing: {
    // null = nessun prezzo reale confermato (es. eventi Eventbrite: il ticket
    // pubblicato lì è sempre un RSVP gratuito di comodo, il pagamento reale
    // avviene alla porta/via WhatsApp - non è mai il prezzo vero dell'evento).
    // Non mostrare "Gratis" per null: nascondere il prezzo piuttosto che
    // inventarlo o affermare erroneamente che l'ingresso è gratuito.
    entry: number | null;
    currency: 'EUR';
    tableMinSpend: number | null;
  };
  localizedContent: {
    title: LocalizedString;
    shortDescription: LocalizedString;
    slug: LocalizedString;
  };
  image?: string;
  xceedUrl?: string;
  isSpecial?: boolean;
  isTrending?: boolean;
}

export interface FAQ {
  question: LocalizedString;
  answer: LocalizedString;
}

export interface GuideSection {
  id: string;
  heading: LocalizedString;
  content: LocalizedString; // HTML content
}

export interface Guide {
  id: string;
  slugs: LocalizedString;
  title: LocalizedString;
  excerpt: LocalizedString;
  sections: GuideSection[];
  faqs?: FAQ[];
  relatedGenres?: MusicGenre[];
  author: string;
  datePublished: string;
  dateModified: string;
  image?: string;
}
