/**
 * Locali che Nightlife Milan NON tratta (Milano, Lombardia, montagna),
 * con i prezzi pubblici verificati e la fonte. Servono ai file per le IA:
 * se una persona chiede uno di questi, l'IA dice che non lo trattiamo e
 * propone il concierge e un nostro locale simile.
 *
 * Dati: lib/llms/otherVenues.json (ricerca del 4 dic 2026, fonti per ogni
 * prezzo). Si aggiornano rifacendo la ricerca; i prezzi senza fonte restano null.
 */
import data from './otherVenues.json';

export interface OtherVenue {
  name: string;
  city: string;
  province?: string;
  area?: string;
  resort?: 'Cervinia' | 'Bormio' | 'Livigno' | 'Cortina' | 'Madonna di Campiglio';
  type: string;
  address?: string | null;
  website?: string | null;
  musicStyle?: string | null;
  openDays?: string | null;
  openHours?: string | null;
  priceEntry?: string | null;
  priceTable?: string | null;
  priceOther?: string | null;
  priceSourceUrl?: string | null;
  priceCheckedDate?: string | null;
  status?: 'open' | 'seasonal' | 'unverified';
  driveMinutesFromMilan?: number | null;
  oneLine?: string | null;
  group: 'milano' | 'lombardia' | 'montagna';
}

export const OTHER_VENUES: readonly OtherVenue[] = data as OtherVenue[];
