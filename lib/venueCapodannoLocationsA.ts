import { MilanZone, VenueCategory, type Venue } from './types';

/**
 * Capodanno 2027, produzione A (6 dic 2026): location reali degli eventi di Capodanno come schede locale.
 * Dati da fonti ufficiali (sito, stampa, mappe); immagini ricreate su Flow dalle foto reali del luogo e approvate
 * dal revisore dedicato. Nessun URL esterno: navigazione con Google Maps a clic e concierge Nightlife Milan.
 */
export const capodannoLocationsVenueBatchA: Venue[] = [
  {
    id: 'v-principe-di-savoia-milano',
    slugs: { en: 'principe-di-savoia-milano', it: 'principe-di-savoia-milano' },
    address: { streetAddress: 'Piazza della Repubblica 17', addressLocality: 'Milano', addressRegion: 'MI', postalCode: '20124', addressCountry: 'IT' },
    category: VenueCategory.LOUNGE_BAR,
    coordinates: { latitude: 45.4801, longitude: 9.1985 },
    zone: MilanZone.PORTA_VENEZIA,
    sameAs: [],
    localizedContent: {
      name: { en: 'Hotel Principe di Savoia', it: 'Hotel Principe di Savoia' },
      description: { en: 'Hotel Principe di Savoia is the five-star Dorchester Collection hotel on Piazza della Repubblica 17, with 301 rooms behind its cream neoclassical façade. Its public spaces are the Acanto restaurant with its red velvet and crystal, the Principe Bar, the garden terrace under the arched windows, the Club 10 spa with a frescoed pool on the top floor and the penthouse terrace looking at the Porta Nuova towers. The hotel closes for a full restoration at the end of December 2026 and Dorchester Collection expects to reopen it in 2029.', it: 'L’Hotel Principe di Savoia è il cinque stelle di Dorchester Collection in Piazza della Repubblica 17: 301 camere dietro la facciata neoclassica color crema. Gli spazi aperti agli ospiti sono il ristorante Acanto, tra velluto rosso e cristalli, il Principe Bar, la terrazza giardino sotto le finestre ad arco, la spa Club 10 con la piscina affrescata all’ultimo piano e la terrazza dell’attico che guarda i grattacieli di Porta Nuova. A fine dicembre 2026 l’hotel chiude per un restauro completo e Dorchester Collection ne prevede la riapertura nel 2029.' },
      dressCode: { en: 'Elegant: jacket for dinner at Acanto and in the bar in the evening.', it: 'Elegante: giacca per la cena all’Acanto e la sera al bar.' },
      altTextImg: { en: 'Hotel Principe di Savoia in Milan, image recreated with AI from real photos of the hotel.', it: 'Hotel Principe di Savoia a Milano, immagine ricreata con IA dalle foto reali dell’hotel.' },
      insiderTip: { en: 'December 2026 is the last month before the restoration: for a last cocktail in the Principe Bar go early in the evening, and arrive by metro, as the Repubblica stop (M3 and the suburban line) is right outside.', it: 'Dicembre 2026 è l’ultimo mese prima del restauro: per un ultimo cocktail al Principe Bar vai a inizio serata e arriva in metro, la fermata Repubblica (M3 e passante) è davanti all’hotel.' },
    },
    image: '/images/venues/editorial/principe-di-savoia-milano-card.webp',
    gallery: ["/images/seo-events/master/principe-di-savoia-milano-01.webp", "/images/seo-events/master/principe-di-savoia-milano-02.webp", "/images/seo-events/master/principe-di-savoia-milano-03.webp", "/images/seo-events/master/principe-di-savoia-milano-04.webp"],
    isManaged: false,
    isPriority: false,
    isFeatured: false,
    priorityScore: 22,
    ageRange: '30-70',
    priceRange: '$$$$',
    tags: ["Luxury Hotel", "Gala Dinner", "Piazza della Repubblica"],
  },
];
