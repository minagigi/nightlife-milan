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
  {
    id: 'v-sheraton-milan-san-siro',
    slugs: { en: 'sheraton-milan-san-siro', it: 'sheraton-milan-san-siro' },
    address: { streetAddress: 'Via Caldera 3', addressLocality: 'Milano', addressRegion: 'MI', postalCode: '20153', addressCountry: 'IT' },
    category: VenueCategory.LOUNGE_BAR,
    coordinates: { latitude: 45.4727, longitude: 9.1047 },
    zone: MilanZone.CITY_LIFE,
    sameAs: [],
    localizedContent: {
      name: { en: 'Sheraton Milan San Siro', it: 'Sheraton Milan San Siro' },
      description: { en: 'Sheraton Milan San Siro is the Marriott hotel in Via Caldera 3, in the green west side of Milan near San Siro. Its spaces for an evening out are El Patio del Gaucho, the Argentine steakhouse that carries the name of Javier Zanetti, with red walls, a wine cabinet and globe chandeliers, the Magnolia hall with its glass walls and ring lights, the pool bar, the lobby lounge and a terraced garden used in the warm months. The New Year’s Eve listing that points here also names Meliá and Ripamonti in its title: check which hotel your package refers to before booking.', it: 'Lo Sheraton Milan San Siro è l’hotel Marriott in Via Caldera 3, nel lato ovest e verde di Milano vicino a San Siro. Per una serata ci sono El Patio del Gaucho, la steakhouse argentina che porta il nome di Javier Zanetti, con pareti rosse, cantina a vista e lampadari a sfere, la sala Magnolia con le vetrate e le luci ad anello, il bar della piscina, la lounge della hall e un giardino terrazzato che si usa nella bella stagione. L’evento di Capodanno collegato cita nel titolo anche Meliá e Ripamonti: prima di prenotare controlla a quale hotel si riferisce il pacchetto.' },
      dressCode: { en: 'Smart elegant: jacket welcome for the gala dinner.', it: 'Elegante ma comodo: la giacca è gradita per la cena di gala.' },
      altTextImg: { en: 'Sheraton Milan San Siro, image recreated with AI from real photos of the hotel.', it: 'Sheraton Milan San Siro, immagine ricreata con IA dalle foto reali dell’hotel.' },
      insiderTip: { en: 'The hotel is far from the centre, so plan the way back after midnight: book a taxi in advance or take a room for the night. El Patio del Gaucho also serves brunch at the weekend.', it: 'L’hotel è lontano dal centro, quindi pensa prima al ritorno dopo mezzanotte: prenota un taxi in anticipo o prendi una camera per la notte. El Patio del Gaucho fa anche il brunch nel weekend.' },
    },
    image: '/images/venues/editorial/sheraton-milan-san-siro-card.webp',
    gallery: ["/images/seo-events/master/sheraton-milan-san-siro-01.webp", "/images/seo-events/master/sheraton-milan-san-siro-02.webp", "/images/seo-events/master/sheraton-milan-san-siro-03.webp", "/images/seo-events/master/sheraton-milan-san-siro-04.webp"],
    isManaged: false,
    isPriority: false,
    isFeatured: false,
    priorityScore: 20,
    ageRange: '30-65',
    priceRange: '$$$',
    tags: ["Hotel", "Gala Dinner", "Argentine Steakhouse"],
  },
];
