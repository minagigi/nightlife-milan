import { MilanZone, VenueCategory, type Venue } from './types';

/**
 * Schede location dei Capodanno 2027 (lotto B, dicembre 2026): ogni evento Capodanno
 * ha la sua location come scheda. Dati da sito ufficiale, Google Maps e Instagram;
 * immagini ricreate su Flow da foto reali dello stesso ambiente e approvate dal revisore.
 */

const master = (key: string, n: number): string[] =>
  Array.from({ length: n }, (_, i) => `/images/seo-events/master/${key}-${String(i + 1).padStart(2, '0')}.webp`);

const ALL_B: Venue[] = [
  {
    id: 'v-teatro-alla-scala-milano',
    slugs: { en: 'teatro-alla-scala-milano', it: 'teatro-alla-scala-milano' },
    address: { streetAddress: 'Via Filodrammatici, 2 (Piazza della Scala)', addressLocality: 'Milano', addressRegion: 'MI', postalCode: '20121', addressCountry: 'IT' },
    category: VenueCategory.LIVE_MUSIC_VENUE,
    coordinates: { latitude: 45.4674, longitude: 9.1895 },
    zone: MilanZone.CENTRO_STORICO,
    sameAs: ['https://www.teatroallascala.org'],
    localizedContent: {
      name: { en: 'Teatro alla Scala', it: 'Teatro alla Scala' },
      description: {
        en: 'Teatro alla Scala is Milan’s opera house, opened on 3 August 1778 with Salieri’s “Europa riconosciuta”. The neoclassical façade faces Piazza della Scala and Palazzo Marino, a few steps from the Galleria Vittorio Emanuele II. Inside, the horseshoe hall with stalls, four tiers of boxes and two galleries seats about 2,030 people under the great chandelier, and the foyer opens onto the colonnade and the theatre bar.',
        it: 'Il Teatro alla Scala è il teatro d’opera di Milano, inaugurato il 3 agosto 1778 con «Europa riconosciuta» di Salieri. La facciata neoclassica guarda Piazza della Scala e Palazzo Marino, a pochi passi dalla Galleria Vittorio Emanuele II. Dentro, la sala a ferro di cavallo con platea, quattro ordini di palchi e due gallerie conta circa 2.030 posti sotto il grande lampadario; il foyer si apre sul colonnato e sul bar del teatro.',
      },
      dressCode: {
        en: 'Elegant: dark suit or evening dress for the stalls and boxes; smart for the galleries.',
        it: 'Elegante: abito scuro o abito da sera in platea e nei palchi; curato in galleria.',
      },
      altTextImg: {
        en: 'Teatro alla Scala in Milan, façade on Piazza della Scala and red-and-gold hall, image recreated with AI from real photos of the theatre.',
        it: 'Teatro alla Scala di Milano, facciata su Piazza della Scala e sala rossa e oro, immagine ricreata con IA dalle foto reali del teatro.',
      },
      insiderTip: {
        en: 'Box office in Largo Ghiringhelli 1; check the official calendar for the evening of 31 December before planning, then walk two minutes to Piazza del Duomo for midnight. M1 and M3 Duomo are the nearest stops.',
        it: 'Biglietteria in Largo Ghiringhelli 1; controlla il calendario ufficiale della sera del 31 dicembre prima di organizzarti, poi in due minuti a piedi sei in Piazza del Duomo per la mezzanotte. Le fermate più vicine sono M1 e M3 Duomo.',
      },
    },
    image: '/images/venues/editorial/teatro-alla-scala-milano-card.webp',
    gallery: [
      '/images/seo-events/master/teatro-alla-scala-02.webp',
      '/images/seo-events/master/teatro-alla-scala-03.webp',
      '/images/seo-events/master/teatro-alla-scala-04.webp',
    ],
    isManaged: false,
    isPriority: false,
    isFeatured: false,
    priorityScore: 20,
    ageRange: '25-70',
    priceRange: '$$$$',
    tags: ['Theatre', 'Opera', 'Historic'],
  },
  {
    id: 'v-teatro-manzoni-milano',
    slugs: { en: 'teatro-manzoni-milano', it: 'teatro-manzoni-milano' },
    address: { streetAddress: 'Via Alessandro Manzoni, 42', addressLocality: 'Milano', addressRegion: 'MI', postalCode: '20121', addressCountry: 'IT' },
    category: VenueCategory.LIVE_MUSIC_VENUE,
    coordinates: { latitude: 45.471, longitude: 9.1955 },
    zone: MilanZone.CENTRO_STORICO,
    sameAs: ['https://www.teatromanzoni.it', 'https://www.instagram.com/teatro_manzoni/'],
    localizedContent: {
      name: { en: 'Teatro Manzoni', it: 'Teatro Manzoni' },
      description: {
        en: 'Teatro Manzoni is the comedy and prose theatre at Via Manzoni 42, between Montenapoleone and Piazza Cavour, with about 850 seats in the stalls and boxes. The 400 m² atrium looks onto Galleria Manzoni and the foyer hosts the Manzoni Cafe bar. On 31 December 2026 Vincenzo Salemme plays “...e fuori nevica!” at 17:00 and 21:30, with a toast with the company after the late show.',
        it: 'Il Teatro Manzoni è il teatro di prosa e commedia di Via Manzoni 42, tra Montenapoleone e Piazza Cavour, con circa 850 posti tra platea e palchi. L’atrio di 400 m² si affaccia sulla Galleria Manzoni e nel foyer c’è il bar Manzoni Cafe. Il 31 dicembre 2026 Vincenzo Salemme porta in scena «...e fuori nevica!» alle 17:00 e alle 21:30, con il brindisi insieme alla compagnia dopo la replica della sera.',
      },
      dressCode: {
        en: 'Smart elegant for the New Year’s Eve show and dinner.',
        it: 'Elegante curato per lo spettacolo e la cena di Capodanno.',
      },
      altTextImg: {
        en: 'Teatro Manzoni in Milan, red hall and foyer, image recreated with AI from real photos of the theatre.',
        it: 'Teatro Manzoni di Milano, sala rossa e foyer, immagine ricreata con IA dalle foto reali del teatro.',
      },
      insiderTip: {
        en: 'For the 21:30 show the foyer serves a New Year’s Eve dinner at €100 per person with lentils and cotechino at midnight: booking is required. The partner garage in Piazza Meda costs €5 in the listed time slots; M3 Montenapoleone is a 3-minute walk.',
        it: 'Con la replica delle 21:30 il foyer serve la cena di Capodanno a 100 € a persona, con cotechino e lenticchie a mezzanotte: la prenotazione è obbligatoria. L’autorimessa convenzionata di Piazza Meda costa 5 € nelle fasce indicate; la M3 Montenapoleone è a 3 minuti a piedi.',
      },
    },
    image: '/images/venues/editorial/teatro-manzoni-milano-card.webp',
    gallery: master('teatro-manzoni', 5),
    isManaged: false,
    isPriority: false,
    isFeatured: false,
    priorityScore: 18,
    ageRange: '25-70',
    priceRange: '$$$',
    tags: ['Theatre', 'Comedy', 'New Year Dinner'],
  },
  {
    id: 'v-teatro-carcano-milano',
    slugs: { en: 'teatro-carcano-milano', it: 'teatro-carcano-milano' },
    address: { streetAddress: 'Corso di Porta Romana, 63', addressLocality: 'Milano', addressRegion: 'MI', postalCode: '20122', addressCountry: 'IT' },
    category: VenueCategory.LIVE_MUSIC_VENUE,
    coordinates: { latitude: 45.4558, longitude: 9.1985 },
    zone: MilanZone.PORTA_ROMANA,
    sameAs: ['https://www.teatrocarcano.com', 'https://www.instagram.com/teatrocarcano/'],
    localizedContent: {
      name: { en: 'Teatro Carcano', it: 'Teatro Carcano' },
      description: {
        en: 'Teatro Carcano stands at Corso di Porta Romana 63, on the site of the former convent of San Lazzaro, in a building by the architect Luigi Canonica protected since 1987. The sign at the entrance reads “Lo spettacolo a Milano dal 1805”. The hall has stalls and a gallery facing a deep stage, and the foyer bar opens one hour before each show. Artistic direction 2026/27: Lella Costa and Serena Sinigaglia.',
        it: 'Il Teatro Carcano è in Corso di Porta Romana 63, sul sito dell’ex convento di San Lazzaro, in un edificio dell’architetto Luigi Canonica tutelato dal 1987. L’insegna all’ingresso dice «Lo spettacolo a Milano dal 1805». La sala ha platea e galleria davanti a un palcoscenico profondo e il bar del foyer apre un’ora prima di ogni spettacolo. Direzione artistica 2026/27: Lella Costa e Serena Sinigaglia.',
      },
      dressCode: {
        en: 'Smart casual; elegant for the New Year’s Eve evening.',
        it: 'Smart casual; elegante per la serata di Capodanno.',
      },
      altTextImg: {
        en: 'Teatro Carcano in Milan, hall and entrance on Corso di Porta Romana, image recreated with AI from real photos of the theatre.',
        it: 'Teatro Carcano di Milano, sala e ingresso su Corso di Porta Romana, immagine ricreata con IA dalle foto reali del teatro.',
      },
      insiderTip: {
        en: 'MM3 Crocetta and MM4 Sforza-Policlinico are a short walk away, as are trams 16 and 24; the partner car park is in Via Calderon de la Barca. Check the official calendar for the 31 December programme.',
        it: 'MM3 Crocetta e MM4 Sforza-Policlinico sono a pochi passi, come i tram 16 e 24; il parcheggio convenzionato è in Via Calderon de la Barca. Controlla sul calendario ufficiale il programma del 31 dicembre.',
      },
    },
    image: '/images/venues/editorial/teatro-carcano-milano-card.webp',
    gallery: master('teatro-carcano', 3),
    isManaged: false,
    isPriority: false,
    isFeatured: false,
    priorityScore: 14,
    ageRange: '25-70',
    priceRange: '$$',
    tags: ['Theatre', 'Historic', 'Porta Romana'],
  },
  {
    id: 'v-zelig-cabaret-milano',
    slugs: { en: 'zelig-cabaret-milano', it: 'zelig-cabaret-milano' },
    address: { streetAddress: 'Viale Monza, 140', addressLocality: 'Milano', addressRegion: 'MI', postalCode: '20127', addressCountry: 'IT' },
    category: VenueCategory.LIVE_MUSIC_VENUE,
    coordinates: { latitude: 45.5045, longitude: 9.2232 },
    zone: MilanZone.NOLO,
    sameAs: ['https://areazelig.it/', 'https://www.instagram.com/areazelig/'],
    localizedContent: {
      name: { en: 'Area Zelig (Zelig Cabaret)', it: 'Area Zelig (Zelig Cabaret)' },
      description: {
        en: 'Area Zelig is the cabaret club in Viale Monza 140 where Zelig was born: it opened on 12 May 1986 in the rooms of an old cooperative club and took over the role of the Derby Club in Milan’s comedy scene. The hall has small tables facing the stage and LED wall, with a bar and foyer at the entrance. New Year’s Eve starts at 22:15 with the comedians on stage until midnight and the toast with them.',
        it: 'Area Zelig è il cabaret di Viale Monza 140 dove è nato Zelig: aperto il 12 maggio 1986 nei locali di un vecchio circolo cooperativo, ha raccolto l’eredità del Derby Club nella comicità milanese. La sala ha i tavolini davanti al palco e al ledwall, con bar e foyer all’ingresso. Il Capodanno comincia alle 22:15 con i comici sul palco fino alla mezzanotte e il brindisi insieme a loro.',
      },
      dressCode: {
        en: 'Casual to smart casual; festive for New Year’s Eve.',
        it: 'Casual o smart casual; un tocco di festa per Capodanno.',
      },
      altTextImg: {
        en: 'Area Zelig cabaret in Milan, stage and tables, image recreated with AI from real photos of the venue.',
        it: 'Cabaret Area Zelig di Milano, palco e tavolini, immagine ricreata con IA dalle foto reali del locale.',
      },
      insiderTip: {
        en: 'Use areazelig.it without “www”: the www address belongs to another company. On show nights the box office opens at 20:15; M1 Gorla is the nearest stop.',
        it: 'Usa areazelig.it senza «www»: l’indirizzo con www è di un’altra azienda. Nelle sere di spettacolo la biglietteria apre alle 20:15; la fermata più vicina è M1 Gorla.',
      },
    },
    image: '/images/venues/editorial/zelig-cabaret-milano-card.webp',
    gallery: master('zelig-cabaret', 4),
    isManaged: false,
    isPriority: false,
    isFeatured: false,
    priorityScore: 14,
    ageRange: '25-65',
    priceRange: '$$',
    tags: ['Cabaret', 'Comedy', 'Live Show'],
  },
  {
    id: 'v-qc-terme-milano',
    slugs: { en: 'qc-terme-milano', it: 'qc-terme-milano' },
    address: { streetAddress: 'Piazzale Medaglie d’Oro, 2 (angolo Via Filippetti)', addressLocality: 'Milano', addressRegion: 'MI', postalCode: '20135', addressCountry: 'IT' },
    category: VenueCategory.LOUNGE_BAR,
    coordinates: { latitude: 45.451738, longitude: 9.201689 },
    zone: MilanZone.PORTA_ROMANA,
    sameAs: ['https://www.qcterme.com/destinations/milano/qc-spa-milano'],
    localizedContent: {
      name: { en: 'QC Terme Milano', it: 'QC Terme Milano' },
      description: {
        en: 'QC Terme Milano is the city spa at Piazzale Medaglie d’Oro 2, opened in 2007 in an Art Nouveau complex at Porta Romana. It has 3,098 m² inside and a 1,500 m² garden with hot tubs enclosed by the 16th-century Spanish walls. Its signature spaces include the bio-sauna inside a vintage yellow ATM tram, the Underwater Museum pool with crystal walls over archaeological remains and the two-floor Forest of Wonders.',
        it: 'QC Terme Milano è la spa urbana di Piazzale Medaglie d’Oro 2, aperta nel 2007 in un complesso Liberty a Porta Romana. Ha 3.098 m² interni e un giardino di 1.500 m² con vasche idromassaggio racchiuso dalle mura spagnole del Cinquecento. Tra gli spazi più noti ci sono la biosauna dentro un tram giallo ATM d’epoca, la vasca Underwater Museum con pareti di cristallo sui resti archeologici e il bosco incantato su due piani.',
      },
      dressCode: {
        en: 'Bathrobe, slippers and towels provided; bring your own swimsuit.',
        it: 'Accappatoio, ciabatte e teli forniti; porta il tuo costume.',
      },
      altTextImg: {
        en: 'QC Terme Milano, outdoor pools by the Spanish walls and the tram sauna, image recreated with AI from real photos of the spa.',
        it: 'QC Terme Milano, vasche esterne lungo le mura spagnole e il tram sauna, immagine ricreata con IA dalle foto reali della spa.',
      },
      insiderTip: {
        en: 'Book ahead for the evening slots: the aperitivo in a bathrobe is included and the outdoor pools steam under the lit Spanish walls. Tram 9 and M3 Porta Romana stop a few steps away.',
        it: 'Prenota in anticipo le fasce serali: l’aperitivo in accappatoio è incluso e le vasche esterne fumano sotto le mura spagnole illuminate. Tram 9 e M3 Porta Romana fermano a pochi passi.',
      },
    },
    image: '/images/venues/editorial/qc-terme-milano-card.webp',
    gallery: [
      '/images/seo-events/master/qc-terme-milano-01.webp',
      '/images/seo-events/master/qc-terme-milano-02.webp',
      '/images/seo-events/master/qc-terme-milano-03.webp',
    ],
    isManaged: false,
    isPriority: false,
    isFeatured: false,
    priorityScore: 16,
    ageRange: '25-65',
    priceRange: '$$$',
    tags: ['Spa', 'Wellness', 'Porta Romana'],
  },
  {
    id: 'v-the-beach-milano',
    slugs: { en: 'the-beach-milano', it: 'the-beach-milano' },
    address: { streetAddress: 'Via Arcangelo Corelli, 62 (ingresso da Via Privata Taverna)', addressLocality: 'Milano', addressRegion: 'MI', postalCode: '20134', addressCountry: 'IT' },
    category: VenueCategory.CLUB,
    coordinates: { latitude: 45.462, longitude: 9.238 },
    zone: MilanZone.LAMBRATE,
    sameAs: ['https://www.thebeachmilano.it/', 'https://www.instagram.com/thebeachclubmilano/'],
    localizedContent: {
      name: { en: 'The Beach Milano', it: 'The Beach Milano' },
      description: {
        en: 'The Beach Milano is a club and restaurant in Via Corelli 62, in the Ortica area, on Milan’s nightlife scene for over twenty years. It has two indoor rooms, the MainRoom with LED wall, private areas and two bars where the Crazy Dinner runs every Friday and Saturday, and the all-black BlackRoom, plus a garden with palm trees, DJ booth and three bars. The restaurant seats over 500 guests.',
        it: 'The Beach Milano è un club con ristorante in Via Corelli 62, zona Ortica, nella nightlife milanese da oltre vent’anni. Ha due sale interne, la MainRoom con ledwall, aree privé e due bar dove ogni venerdì e sabato c’è la Crazy Dinner, e la BlackRoom tutta nera, più un giardino con palme, consolle e tre bar. Il ristorante supera i 500 coperti.',
      },
      dressCode: {
        en: 'Smart casual to elegant; no sportswear on event nights.',
        it: 'Da smart casual a elegante; niente abbigliamento sportivo nelle serate evento.',
      },
      altTextImg: {
        en: 'The Beach Milano club, MainRoom and garden with palm trees, image recreated with AI from real photos of the venue.',
        it: 'Club The Beach Milano, MainRoom e giardino con palme, immagine ricreata con IA dalle foto reali del locale.',
      },
      insiderTip: {
        en: 'The entrance is from Via Privata Taverna, with a large private car park for guests. For New Year’s Eve book the dinner in the MainRoom to keep your table for the party after midnight.',
        it: 'L’ingresso è da Via Privata Taverna, con un ampio parcheggio privato per i clienti. Per Capodanno prenota la cena in MainRoom: il tavolo resta tuo anche per la festa dopo mezzanotte.',
      },
    },
    image: '/images/venues/editorial/the-beach-milano-card.webp',
    gallery: master('the-beach-milano', 5),
    isManaged: false,
    isPriority: false,
    isFeatured: false,
    priorityScore: 18,
    ageRange: '22-45',
    priceRange: '$$$',
    tags: ['Club', 'Dinner Show', 'Garden'],
  },
  {
    id: 'v-stk-milan',
    slugs: { en: 'stk-milan', it: 'stk-milan' },
    address: { streetAddress: 'Piazza della Repubblica, 13 (ME Milan Il Duca)', addressLocality: 'Milano', addressRegion: 'MI', postalCode: '20124', addressCountry: 'IT' },
    category: VenueCategory.LOUNGE_BAR,
    coordinates: { latitude: 45.4803, longitude: 9.1983 },
    zone: MilanZone.PORTA_VENEZIA,
    sameAs: ['https://stksteakhouse.com/en-us/location/milan/'],
    localizedContent: {
      name: { en: 'STK Milan', it: 'STK Milano' },
      description: {
        en: 'STK Milan is the modern steakhouse and lounge inside the ME Milan Il Duca hotel, Piazza della Repubblica 13. The main room has velvet banquettes and a long bar lit in violet, with a resident DJ through dinner; private rooms with a long table sit behind the glass wall with the STK logo. Open every day from 19:00 to 01:00, with a Wine Spectator Award of Excellence since 2022.',
        it: 'STK Milano è la steakhouse moderna con lounge dentro l’hotel ME Milan Il Duca, in Piazza della Repubblica 13. La sala principale ha divanetti in velluto e un lungo bancone illuminato di viola, con il DJ resident durante la cena; le sale private con tavolo lungo stanno dietro la vetrata col logo STK. Apre tutti i giorni dalle 19:00 all’01:00 e ha il Wine Spectator Award of Excellence dal 2022.',
      },
      dressCode: {
        en: 'Smart elegant.',
        it: 'Elegante curato.',
      },
      altTextImg: {
        en: 'STK Milan steakhouse and lounge, violet-lit bar and dining room, image recreated with AI from real photos of the venue.',
        it: 'Steakhouse e lounge STK Milano, bancone con luci viola e sala, immagine ricreata con IA dalle foto reali del locale.',
      },
      insiderTip: {
        en: 'M3 Repubblica is right outside. After dinner the hotel’s 10th-floor rooftop is a separate venue: book both if you want the skyline at midnight.',
        it: 'La M3 Repubblica è davanti all’ingresso. Dopo cena il rooftop al 10° piano dello stesso hotel è un locale a parte: prenota entrambi se vuoi lo skyline a mezzanotte.',
      },
    },
    image: '/images/venues/editorial/stk-milan-card.webp',
    gallery: master('stk-milan', 5),
    isManaged: false,
    isPriority: false,
    isFeatured: false,
    priorityScore: 16,
    ageRange: '25-55',
    priceRange: '$$$$',
    tags: ['Steakhouse', 'Lounge', 'DJ Dinner'],
  },
  {
    id: 'v-atmosfera-tram-ristorante-milano',
    slugs: { en: 'atmosfera-tram-ristorante-milano', it: 'atmosfera-tram-ristorante-milano' },
    address: { streetAddress: 'Piazza Castello, 2 (angolo Via Luca Beltrami, punto di partenza)', addressLocality: 'Milano', addressRegion: 'MI', postalCode: '20121', addressCountry: 'IT' },
    category: VenueCategory.LOUNGE_BAR,
    coordinates: { latitude: 45.4695, longitude: 9.183 },
    zone: MilanZone.SEMPIONE,
    sameAs: ['https://atmosfera.atm.it/'],
    localizedContent: {
      name: { en: 'ATMosfera, restaurant tram', it: 'ATMosfera, tram ristorante' },
      description: {
        en: 'ATMosfera is ATM’s restaurant tram: two restored 1920s “Carrelli” trams with teak benches and 24 seats each, with the chef cooking on board. Dinner lasts 2 to 2.5 hours on a loop that starts and ends at the Castello Sforzesco, passing La Scala, the Galleria, the Duomo, the Arco della Pace, Porta Nuova and the Navigli. Five-course menu with sparkling wine, wine and coffee at €90 per person.',
        it: 'ATMosfera è il tram ristorante di ATM: due tram «Carrelli» degli anni Venti restaurati, con panche in teak e 24 posti ciascuno e lo chef che cucina a bordo. La cena dura da 2 a 2 ore e mezza su un giro che parte e torna al Castello Sforzesco passando per la Scala, la Galleria, il Duomo, l’Arco della Pace, Porta Nuova e i Navigli. Menù di cinque portate con spumante, vino e caffè a 90 € a persona.',
      },
      dressCode: {
        en: 'Smart casual; bring a coat for boarding in Piazza Castello.',
        it: 'Smart casual; un cappotto per l’imbarco in Piazza Castello.',
      },
      altTextImg: {
        en: 'ATMosfera vintage restaurant tram in Milan, teak dining car lit at night, image recreated with AI from real photos of the tram.',
        it: 'Tram ristorante storico ATMosfera a Milano, vagone in teak illuminato di sera, immagine ricreata con IA dalle foto reali del tram.',
      },
      insiderTip: {
        en: 'Booking is online only, in even numbers and up to 8 people; above 8 you book the whole tram. Be at Piazza Castello 2 fifteen minutes before departure (20:00 for ATMosfera 1, 20:30 for ATMosfera 2); M1 Cairoli is the nearest stop.',
        it: 'Si prenota solo online, a coppie e fino a 8 persone; oltre 8 si prenota il tram intero. Presentati in Piazza Castello 2 quindici minuti prima della partenza (20:00 per ATMosfera 1, 20:30 per ATMosfera 2); la fermata più vicina è M1 Cairoli.',
      },
    },
    image: '/images/venues/editorial/atmosfera-tram-ristorante-milano-card.webp',
    gallery: master('atmosfera-tram', 4),
    isManaged: false,
    isPriority: false,
    isFeatured: false,
    priorityScore: 14,
    ageRange: '25-70',
    priceRange: '$$$',
    tags: ['Vintage Tram', 'Dinner', 'City Tour'],
  },
  {
    id: 'v-camparino-in-galleria-milano',
    slugs: { en: 'camparino-in-galleria-milano', it: 'camparino-in-galleria-milano' },
    address: { streetAddress: 'Piazza del Duomo, 21 (Galleria Vittorio Emanuele II)', addressLocality: 'Milano', addressRegion: 'MI', postalCode: '20121', addressCountry: 'IT' },
    category: VenueCategory.LOUNGE_BAR,
    coordinates: { latitude: 45.4656, longitude: 9.19 },
    zone: MilanZone.CENTRO_STORICO,
    sameAs: ['https://www.camparino.com/'],
    localizedContent: {
      name: { en: 'Camparino in Galleria', it: 'Camparino in Galleria' },
      description: {
        en: 'Camparino in Galleria is the historic Campari bar on the corner of the Galleria Vittorio Emanuele II and Piazza del Duomo, opened in 1915 where Gaspare Campari had started his café in 1867. The ground-floor Art Nouveau counter, restored by Lissoni Associati in 2019, faces the Duomo; upstairs the bar room has a wall of Campari bottles and marble tables.',
        it: 'Camparino in Galleria è il bar storico di Campari all’angolo tra la Galleria Vittorio Emanuele II e Piazza del Duomo, aperto nel 1915 dove Gaspare Campari aveva avviato il suo caffè nel 1867. Il bancone Liberty del piano terra, restaurato da Lissoni Associati nel 2019, guarda il Duomo; al piano di sopra la sala bar ha la parete di bottiglie Campari e i tavolini in marmo.',
      },
      dressCode: {
        en: 'Smart casual by day, smart elegant in the evening.',
        it: 'Smart casual di giorno, elegante curato la sera.',
      },
      altTextImg: {
        en: 'Camparino in Galleria in Milan, Art Nouveau bar facing the Duomo, image recreated with AI from real photos of the bar.',
        it: 'Camparino in Galleria a Milano, bar Liberty davanti al Duomo, immagine ricreata con IA dalle foto reali del bar.',
      },
      insiderTip: {
        en: 'Order a Campari Seltz standing at the ground-floor counter, with the Duomo façade outside the windows; for a seated cocktail upstairs book on camparino.com. M1 and M3 Duomo are a one-minute walk.',
        it: 'Ordina un Campari Seltz in piedi al bancone del piano terra, con la facciata del Duomo oltre le vetrine; per un cocktail seduti al piano di sopra prenota su camparino.com. M1 e M3 Duomo sono a un minuto a piedi.',
      },
    },
    image: '/images/venues/editorial/camparino-in-galleria-milano-card.webp',
    gallery: master('camparino-galleria', 4),
    isManaged: false,
    isPriority: false,
    isFeatured: false,
    priorityScore: 18,
    ageRange: '25-70',
    priceRange: '$$$',
    tags: ['Historic Bar', 'Cocktail Bar', 'Duomo View'],
  },
];

void MilanZone;
void VenueCategory;

/** Schede online: entrano solo quando copertina e almeno 3 foto di galleria hanno l'OK del revisore. */
export const CAPODANNO_LOCATION_B_PUBBLICATE: ReadonlySet<string> = new Set<string>([
  'v-qc-terme-milano',
  'v-teatro-alla-scala-milano',
]);

/** Voci scritte ma non ancora online (immagini in revisione): niente scheda, niente specifiche. */
export const CAPODANNO_LOCATION_B_IN_ATTESA: ReadonlySet<string> = new Set(
  ALL_B.map((v) => v.id).filter((id) => !CAPODANNO_LOCATION_B_PUBBLICATE.has(id)),
);

export const capodannoLocationVenueBatchB: Venue[] = ALL_B.filter((v) => CAPODANNO_LOCATION_B_PUBBLICATE.has(v.id));
