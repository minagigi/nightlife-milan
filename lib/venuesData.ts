import { rooftopVenueBatch } from './venueRooftopBatch';
import { capodannoLocationsVenueBatchA } from './venueCapodannoLocationsA';
import { superClubVenueBatch } from './venueSuperClubBatch';
import { capodannoLocationVenueBatchB } from './venueCapodannoLocationBatchB';
import { bergamoBresciaVenueBatch } from './bergamo-brescia/clubsSeed';
import { isTemporarilyHiddenVenueId } from './temporarilyHiddenVenues';
import { Venue, MilanZone, VenueCategory } from './types';

const ALL_RAW_VENUES_DATA: Venue[] = [
  {
    id: "v-justme",
    slugs: { en: "just-me-milano", it: "just-me-milano" },
    address: {
      streetAddress: "Viale Luigi Camoens, 2",
      addressLocality: "Milano",
      postalCode: "20121",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4746, longitude: 9.1729 },
    category: VenueCategory.CLUB,
    zone: MilanZone.SEMPIONE,
    sameAs: ["https://instagram.com/justmemilano"],
    localizedContent: {
      name: { en: "Just Me", it: "Just Me" },
      description: {
        en: "Designed by Italo Rota, Just Me sits beneath the Torre Branca in Sempione. Fashion crowd, house and commercial sets, velvet and steel. The door reads the room: arrive in a small, sharp group.",
        it: "Firmato Italo Rota, il Just Me è sotto la Torre Branca, in Sempione. Crowd fashion, house e commerciale, velluto e acciaio. La selezione legge la sala: presentati in un gruppo piccolo e curato."
      },
      dressCode: { en: "Strictly Elegant: No sneakers, no casual, fashion-forward only", it: "Rigorosamente Elegante: No sneakers, no casual, solo moda" },
      altTextImg: { en: "Just Me Milan nightclub Italo Rota design Torre Branca Sempione VIP tables", it: "Just Me Milano discoteca design Italo Rota Torre Branca Sempione tavoli VIP" },
      insiderTip: { en: "Ask for Privé Branca: you dance directly under the tower's lit steel pillars. It fills first during Fashion Week.", it: "Chiedi il Privé Branca: balli sotto i pilastri d'acciaio illuminati della torre. Si riempie per primo durante la Fashion Week." }
    },
    image: "/images/venues/just-me-milano/just-me-milano-torre-branca-01.webp",
    gallery: [
      "/images/venues/just-me-milano/just-me-milano-torre-branca-01.webp",
      "/images/venues/just-me-milano/just-me-milano-lounge-01.webp",
      "/images/venues/just-me-milano/just-me-milano-buffet-01.webp",
      "/images/venues/just-me-milano/just-me-milano-interior-01.webp",
      "/images/venues/just-me-milano/just-me-milano-interior-02.webp",
      "/images/venues/just-me-milano/just-me-milano-interior-03.webp",
    ],
    isManaged: true,
    isPriority: true,
    isFeatured: true,
    priorityScore: 100,
    ageRange: "25-45",
    priceRange: "$$$",
    tags: ["Luxury", "Fashion", "House"]
  },
  {
    id: "v-voya",
    slugs: { en: "voya-rooftop-milan", it: "voya-rooftop-milan" },
    address: {
      streetAddress: "Viale Achille Papa, 30",
      addressLocality: "Milano",
      postalCode: "20149",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4893, longitude: 9.1510 },
    category: VenueCategory.ROOFTOP,
    zone: MilanZone.CITY_LIFE,
    sameAs: ["https://instagram.com/voyarooftop", "https://voyarooftop.com"],
    localizedContent: {
      name: { en: "Voya Rooftop", it: "Voya Rooftop" },
      description: {
        en: "Twentieth floor of Torre WJC in Portello, facing the CityLife skyscrapers. Floor-to-ceiling glass walls frame the Milan skyline while sunset aperitivo flows into panoramic dinner and late-night DJ sets. Official Voya Experience Gift Cards available (€100 Aperitif Experience, €150 Classic Dinner Experience for two, €250 Signature Dinner Experience for two, valid 6 months).",
        it: "Ventesimo piano della Torre WJC al Portello, di fronte ai grattacieli di CityLife. Le vetrate a tutta altezza incorniciano lo skyline di Milano mentre l'aperitivo al tramonto sfuma nella cena panoramica e nel DJ set notturno. Disponibili le Gift Card ufficiali Voya Experience (100 € Aperitivo Experience, 150 € Classic Dinner Experience per due, 250 € Signature Dinner Experience per due, validità 6 mesi)."
      },
      dressCode: { en: "Smart Elegant: No sportswear, no shorts", it: "Smart Elegant: No abbigliamento sportivo" },
      altTextImg: { en: "Voya Rooftop Milan skyline view from 20th floor at night", it: "Vista skyline di Milano dal Voya Rooftop al 20° piano" },
      insiderTip: { en: "Go for sunset, stay for the night. Window tables go first: book a day ahead.", it: "Vai al tramonto, resta per la notte. I tavoli sulla vetrata vanno via subito: prenota con un giorno di anticipo." }
    },
    image: "/images/voya-rooftop-milan.webp",
    isManaged: true,
    isPriority: true,
    isFeatured: true,
    priorityScore: 80,
    ageRange: "28-45",
    priceRange: "$$$",
    tags: ["20th Floor", "Skyline View", "Lounge"],
    gallery: [
      "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-01.webp",
      "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-02.webp",
      "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-03.webp",
      "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-04.webp",
      "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-05.webp",
      "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-06.webp",
      "/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-07.webp",
    ]
  },
  {
    id: "v-pineta",
    slugs: { en: "pineta-club-milano", it: "pineta-club-milano" },
    address: {
      streetAddress: "Via Messina, 38",
      addressLocality: "Milano",
      postalCode: "20154",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4856, longitude: 9.1726 },
    category: VenueCategory.CLUB,
    zone: MilanZone.CORSO_COMO,
    sameAs: ["https://instagram.com/pinetamilano"],
    localizedContent: {
      name: { en: "Pineta Club", it: "Pineta Club" },
      description: {
        en: "Corso Como's singing aperitivo. Long shared tables, buffet from 19:30, everyone on their feet by midnight. Reggaeton and commercial, zero pretension.",
        it: "L'aperitivo cantato di Corso Como. Tavoli lunghi condivisi, buffet dalle 19:30, tutti in piedi entro mezzanotte. Reggaeton e commerciale, zero pretese."
      },
      dressCode: { en: "Chic & Fashion: No sportswear, no sneakers", it: "Chic e Fashion: No sportswear, no sneakers" },
      altTextImg: { en: "Pineta Club Milan aperitivo cantato Via Messina 38 Corso Como nightclub", it: "Aperitivo Cantato Pineta Club Milano Via Messina 38 Corso Como" },
      insiderTip: { en: "Come for the buffet at 19:30 to claim a table: by 22:00 it's standing room only.", it: "Arriva al buffet delle 19:30 per prendere il tavolo: alle 22:00 si sta solo in piedi." }
    },
    image: "/images/venues/pineta-milano/pineta-milano-ingresso-01.webp",
    isManaged: true,
    isPriority: true,
    isFeatured: true,
    priorityScore: 95,
    ageRange: "25-45",
    priceRange: "$$$",
    tags: ["Singing Aperitivo", "Chic", "Commercial"],
    gallery: [
      "/images/venues/pineta-milano/pineta-milano-ingresso-01.webp",
      "/images/venues/pineta-milano/pineta-milano-lounge-01.webp",
      "/images/venues/pineta-milano/pineta-milano-party-01.webp",
      "/images/venues/pineta-milano/pineta-milano-interior-01.webp",
      "/images/venues/pineta-milano/pineta-milano-interior-02.webp",
      "/images/venues/pineta-milano/pineta-milano-interior-03.webp",
    ]
  },
  {
    id: "v-playclub",
    slugs: { en: "play-club-milano", it: "play-club-milano" },
    address: {
      streetAddress: "Viale Monte Grappa, 14",
      addressLocality: "Milano",
      postalCode: "20124",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4800, longitude: 9.1895 },
    category: VenueCategory.CLUB,
    zone: MilanZone.CORSO_COMO,
    sameAs: ["https://instagram.com/playclubmilano"],
    localizedContent: {
      name: { en: "Play Club", it: "Play Club" },
      description: {
        en: "Hip-hop, afrobeats, a younger crowd that knows the words. Fashion streetwear, not stiff.",
        it: "Hip-hop, afrobeats, un pubblico giovane che canta ogni parola. Streetwear curato, niente rigidità."
      },
      dressCode: { en: "Urban Chic", it: "Urban Chic" },
      altTextImg: { en: "Play Club Dancefloor", it: "Pista da ballo del Play Club" },
      insiderTip: { en: "Clean fashion sneakers are fine here: leave the gym kit at home.", it: "Le sneakers fashion pulite vanno bene: lascia a casa il completo da palestra." }
    },
    image: "/images/play-club-milano.webp",
    isManaged: true,
    isPriority: true,
    isFeatured: false,
    priorityScore: 40,
    ageRange: "22-35",
    priceRange: "$$",
    tags: ["Urban", "Afrobeats", "Hip-Hop"],
    gallery: [
      "/images/venues/play-club-milano/play-club-milano-interior-01.webp",
      "/images/venues/play-club-milano/play-club-milano-interior-02.webp",
      "/images/venues/play-club-milano/play-club-milano-interior-03.webp",
      "/images/venues/play-club-milano/play-club-milano-interior-04.webp",
      "/images/venues/play-club-milano/play-club-milano-interior-05.webp",
      "/images/venues/play-club-milano/play-club-milano-interior-06.webp",
      "/images/venues/play-club-milano/play-club-milano-interior-07.webp",
    ]
  },
  {
    id: "v-55milano",
    slugs: { en: "55-milano", it: "55-milano" },
    address: {
      streetAddress: "Via Piero della Francesca, 55",
      addressLocality: "Milano",
      postalCode: "20154",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4830, longitude: 9.1670 },
    category: VenueCategory.CLUB,
    zone: MilanZone.SEMPIONE,
    sameAs: ["https://instagram.com/55milano"],
    localizedContent: {
      name: { en: "55 Milano", it: "55 Milano" },
      description: {
        en: "Apericena done properly: pay for the drink, eat until you're done. The room slides from dinner into party without a break.",
        it: "L'apericena fatta bene: paghi il drink e mangi finché vuoi. La sala scivola dalla cena al party senza pause."
      },
      dressCode: { en: "Smart Casual", it: "Smart Casual" },
      altTextImg: { en: "55 Milano Terrace", it: "Terrazza del 55 Milano" },
      insiderTip: { en: "Treat it as dinner, not a snack. Tables near the DJ get loud after 23:00.", it: "Trattalo come una cena, non uno spuntino. I tavoli vicino al DJ si scaldano dopo le 23:00." }
    },
    image: "/images/55-milano.webp",
    isManaged: true,
    isPriority: true,
    isFeatured: true,
    priorityScore: 85,
    ageRange: "25-40",
    priceRange: "$$",
    tags: ["Apericena", "Stage", "Terrace"],
    gallery: [
      "/images/venues/55-milano/55-milano-interior-01.webp",
      "/images/venues/55-milano/55-milano-interior-02.webp",
      "/images/venues/55-milano/55-milano-interior-03.webp",
      "/images/venues/55-milano/55-milano-interior-04.webp",
      "/images/venues/55-milano/55-milano-interior-05.webp",
      "/images/venues/55-milano/55-milano-interior-06.webp",
      "/images/venues/55-milano/55-milano-interior-07.webp",
      "/images/venues/55-milano/55-milano-friday-dinner-show-01.webp",
      "/images/venues/55-milano/55-milano-saturday-the-wall-01.webp",
      "/images/venues/55-milano/55-milano-sunday-royal-apericena-01.webp",
    ]
  },
  {
    id: "v-repvblic",
    slugs: { en: "repvblic-milano", it: "repvblic-milano" },
    address: {
      streetAddress: "Piazza della Repubblica, 12",
      addressLocality: "Milano",
      postalCode: "20124",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4779, longitude: 9.1965 },
    category: VenueCategory.CLUB,
    zone: MilanZone.PORTA_VENEZIA,
    sameAs: ["https://instagram.com/repvblicmilano"],
    localizedContent: {
      name: { en: "REPVBLIC Milano", it: "REPVBLIC Milano" },
      description: {
        en: "Indoor international club at Piazza della Repubblica 12: Tuesday Tech House (HOME x CLUB APÉRO), Thursday Hip-Hop & Reggaeton (BURAKA x MOVIDA), Friday & Saturday Tech House, Sunday Hip-Hop & Trap (DEMON TIME). Tables from €300 (5 pax Dancefloor) and €600 (10–12 pax Privé) — booked exclusively via WhatsApp.",
        it: "Club indoor internazionale in Piazza della Repubblica 12: Martedì Tech House (HOME x CLUB APÉRO), Giovedì Hip-Hop & Reggaeton (BURAKA x MOVIDA), Venerdì e Sabato Tech House, Domenica Hip-Hop & Trap (DEMON TIME). Tavoli da 300 € (5 pers. Pista) e 600 € (10–12 pers. Privè) — prenotazione solo via WhatsApp."
      },
      dressCode: { en: "Elevated & Stylish", it: "Look curato & Fashion" },
      altTextImg: { en: "REPVBLIC Milano Piazza della Repubblica 12", it: "REPVBLIC Milano Piazza della Repubblica 12" },
      insiderTip: { en: "Regular weekly nights (Tue/Thu/Fri/Sat/Sun): Dancefloor tables from €300 (5 guests), Privé from €600 (10–12 guests). Booking exclusively via WhatsApp +39 351 912 7047 (no online ticket links). Confirmed NYE 2027: Early Bird €45, Dancefloor €600, Privé €1,200.", it: "Serate regolari (Mar/Gio/Ven/Sab/Dom): Tavolo Pista da 300 € (5 pers.), Privè da 600 € (10–12 pers.). Prenotazione esclusivamente via WhatsApp +39 351 912 7047 (nessun link acquisto biglietto). Capodanno 2027 confermato: Early Bird 45 €, Dancefloor 600 €, Privè 1.200 €." }
    },
    image: "/images/repvblic-milano.webp",
    isManaged: true,
    isPriority: true,
    isFeatured: true,
    priorityScore: 75,
    ageRange: "21-40",
    priceRange: "$$",
    tags: ["Tech House", "Hip-Hop", "Indoor Club"],
    gallery: [
      "/images/venues/repvblic-milano/repvblic-milano-interior-01.webp",
      "/images/venues/repvblic-milano/repvblic-milano-interior-02.webp",
      "/images/venues/repvblic-milano/repvblic-milano-interior-03.webp",
      "/images/venues/repvblic-milano/repvblic-milano-interior-04.webp",
      "/images/venues/repvblic-milano/repvblic-milano-interior-05.webp",
      "/images/venues/repvblic-milano/repvblic-milano-interior-06.webp",
      "/images/venues/repvblic-milano/repvblic-milano-interior-07.webp",
    ]
  },
  {
    id: "v-11clubroom",
    slugs: { en: "11-clubroom", it: "11-clubroom" },
    address: {
      streetAddress: "Via de Tocqueville, 11",
      addressLocality: "Milano",
      postalCode: "20154",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4815, longitude: 9.1870 },
    category: VenueCategory.CLUB,
    zone: MilanZone.CORSO_COMO,
    sameAs: ["https://instagram.com/11clubroom"],
    localizedContent: {
      name: { en: "11 Clubroom", it: "11 Clubroom" },
      description: {
        en: "Small room, sharp crowd. Low light, marble bar, the kind of night where you know half the floor by 1:00.",
        it: "Sala piccola, crowd selezionato. Luce bassa, bar in marmo, il tipo di notte in cui all'1:00 conosci metà della pista."
      },
      dressCode: { en: "Elegant & Urban", it: "Elegante e Urbano" },
      altTextImg: { en: "11 Clubroom Interior", it: "Interno dell'11 Clubroom" },
      insiderTip: { en: "Intimacy is the draw: a table here goes a long way.", it: "L'intimità è il punto forte: qui un tavolo fa la differenza." }
    },
    image: "/images/11-clubroom-milan.webp",
    isManaged: true,
    isPriority: true,
    isFeatured: false,
    priorityScore: 40,
    ageRange: "22-40",
    priceRange: "$$$",
    tags: ["Corso Como", "Urban", "Elite"],
    gallery: [
      "/images/venues/11-clubroom/11-clubroom-interior-01.webp",
      "/images/venues/11-clubroom/11-clubroom-interior-02.webp",
      "/images/venues/11-clubroom/11-clubroom-interior-03.webp",
      "/images/venues/11-clubroom/11-clubroom-interior-04.webp",
      "/images/venues/11-clubroom/11-clubroom-interior-05.webp",
      "/images/venues/11-clubroom/11-clubroom-interior-06.webp",
      "/images/venues/11-clubroom/11-clubroom-interior-07.webp",
    ]
  },
  {
    id: "v-church81",
    slugs: { en: "church-81", it: "church-81" },
    address: {
      streetAddress: "Via della Chiesa Rossa, 81",
      addressLocality: "Milano",
      postalCode: "20142",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4320, longitude: 9.1750 },
    category: VenueCategory.CLUB,
    zone: MilanZone.NAVIGLI,
    sameAs: ["https://instagram.com/church81milano"],
    localizedContent: {
      name: { en: "Church 81", it: "Church 81" },
      description: {
        en: "Cathedral proportions, club intent. Tall arches, bottle service under the vault, a room built for an entrance.",
        it: "Proporzioni da cattedrale, anima da club. Archi alti, bottle service sotto la volta, una sala fatta per l'ingresso."
      },
      dressCode: { en: "Avant-Garde & Fashion", it: "Avant-Garde e Fashion" },
      altTextImg: { en: "Church 81 Architecture", it: "Architettura del Church 81" },
      insiderTip: { en: "A table under the arches is the seat in the house: ask for it.", it: "Un tavolo sotto gli archi è il posto migliore: chiedilo." }
    },
    image: "/images/church-81-milano.webp",
    isManaged: true,
    isPriority: true,
    isFeatured: false,
    priorityScore: 40,
    ageRange: "25-45",
    priceRange: "$$$",
    tags: ["Deep House", "Fashion", "Unique"],
    gallery: [
      "/images/venues/church-81/church-81-interior-01.webp",
      "/images/venues/church-81/church-81-interior-02.webp",
      "/images/venues/church-81/church-81-interior-03.webp",
      "/images/venues/church-81/church-81-interior-04.webp",
      "/images/venues/church-81/church-81-interior-05.webp",
      "/images/venues/church-81/church-81-interior-06.webp",
      "/images/venues/church-81/church-81-interior-07.webp",
    ]
  },
  {
    id: "v-mibmilano",
    slugs: { en: "mib-milano", it: "mib-milano" },
    address: {
      streetAddress: "Via Gaetano Negri, 10",
      addressLocality: "Milano",
      postalCode: "20123",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4645, longitude: 9.1830 },
    category: VenueCategory.CLUB,
    zone: MilanZone.CENTRO_STORICO,
    sameAs: ["https://instagram.com/mibmilano"],
    localizedContent: {
      name: { en: "MIB Milano", it: "MIB Milano" },
      description: {
        en: "Piazza Affari dinner-show and clubbing landmark (Via Gaetano Negri 10, 300 m from Duomo; ZTL Mon-Fri until 19:30, plus a double private lounge for 80-100 guests). Thursday: Aperitivo €15 (1 drink + buffet) or €20 (Open Wine + buffet + table until 23:00), list €1 before 01:00 then €15W/€20M, tables Pista €180 x6 / Privé €250 x6. Friday & Saturday: Aperitivo €15 / €25 (2 drinks + table) / €35 (private buffet + table; bottles Spumante €60, Bellavista €100, Spirits €120), Served Singing Dinner €50 (3 courses) or €60 (4 courses, Seafood/Meat/Veg, 1 wine per 3 guests), Club Tables Pista €200 x6 / Privé €300 x5 (Moët €250-€300, Belvedere/Grey Goose/Ciroc €300-€320, Dom Pérignon €600, Cristal/Armand €700, Don Julio 1942 €800, Clase Azul €1,000).",
        it: "Punto di riferimento in Piazza Affari tra Cena Cantata e clubbing (Via Gaetano Negri 10, a 300 m dal Duomo; ZTL lun-ven fino alle 19:30, più doppia saletta privata da 80-100 ospiti). Giovedì: Aperitivo 15 € (1 drink + buffet) o 20 € (Open Wine + buffet + tavolo fino alle 23:00), lista 1 € entro le 01:00 poi 15 € Donna / 20 € Uomo, tavoli Pista 180 € x6 / Privé 250 € x6. Venerdì e Sabato: Aperitivo 15 € / 25 € (2 drink + tavolo) / 35 € (buffet privato + tavolo; bottiglie Spumante 60 €, Bellavista 100 €, Superalcolico 120 €), Cena Servita Cantata 50 € (3 portate) o 60 € (4 portate Mare/Terra/Veg, 1 vino ogni 3 ospiti), Tavoli Club Pista 200 € x6 / Privé 300 € x5 (Moët 250-300 €, Belvedere/Grey Goose/Ciroc 300-320 €, Dom Pérignon 600 €, Cristal/Armand 700 €, Don Julio 1942 800 €, Clase Azul 1.000 €)."
      },
      dressCode: { en: "Business Elegant", it: "Business Elegant" },
      altTextImg: { en: "MIB Milano Dinner Show", it: "Cena Spettacolo al MIB Milano" },
      insiderTip: { en: "Mind the Piazza Affari ZTL active Mon-Fri until 19:30; book the €50/€60 Singing Dinner or €200/€300 after-dinner bottle tables via WhatsApp (+39 351 912 7047).", it: "Attenzione alla ZTL di Piazza Affari attiva lun-ven fino alle 19:30; prenota la Cena Cantata da 50/60 € o i tavoli club da 200/300 € su WhatsApp (+39 351 912 7047)." }
    },
    image: "/images/mib-milano.webp",
    isManaged: true,
    isPriority: true,
    isFeatured: false,
    priorityScore: 40,
    ageRange: "25-45",
    priceRange: "$$$",
    tags: ["Business", "Dinner Show", "Elite"],
    gallery: [
      "/images/venues/mib-milano/mib-milano-interior-01.webp",
      "/images/venues/mib-milano/mib-milano-interior-02.webp",
      "/images/venues/mib-milano/mib-milano-interior-03.webp",
      "/images/venues/mib-milano/mib-milano-interior-04.webp",
      "/images/venues/mib-milano/mib-milano-interior-05.webp",
      "/images/venues/mib-milano/mib-milano-interior-06.webp",
      "/images/venues/mib-milano/mib-milano-interior-07.webp",
    ]
  },
  {
    id: "v-dazi",
    slugs: { en: "dazi-milano", it: "dazi-milano" },
    address: {
      streetAddress: "Piazza Sempione, 1",
      addressLocality: "Milano",
      postalCode: "20145",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4759, longitude: 9.1724 },
    category: VenueCategory.CLUB,
    zone: MilanZone.ARCO_DELLA_PACE,
    sameAs: ["https://instagram.com/dazimilano", "https://dazimilano.com"],
    localizedContent: {
      name: { en: "Dazi Milano", it: "Dazi Milano" },
      description: {
        en: "Set inside the historic neoclassical tollhouse right next to Arco della Pace on Piazza Sempione 1. Gourmet restaurant, signature mixology cocktail bar, and late-night Dinner Show & DJ sets under monumental stone arches.",
        it: "Ospitato nello storico casello daziario neoclassico accanto all'Arco della Pace in Piazza Sempione 1. Ristorante gourmet, mixology cocktail bar d'autore e serate Dinner Show & DJ set sotto le volte monumentali."
      },
      dressCode: { en: "Smart Elegant: Curated evening attire", it: "Smart Elegant: Abbigliamento serale curato" },
      altTextImg: { en: "Dazi Milano neoclassical tollhouse Piazza Sempione 1 Arco della Pace dinner show and cocktail bar", it: "Dazi Milano casello daziario neoclassico Piazza Sempione 1 Arco della Pace cena spettacolo e cocktail bar" },
      insiderTip: { en: "Book a terrace or glass-hall table facing Arco della Pace at sunset, then stay as the dining room transforms into a DJ lounge until 03:00.", it: "Prenota un tavolo vista Arco della Pace al tramonto e resta per il passaggio dalla cena gourmet al DJ set fino alle 03:00." }
    },
    image: "/images/dazi-milano.webp",
    isManaged: true,
    isPriority: true,
    isFeatured: false,
    priorityScore: 55,
    ageRange: "24-45",
    priceRange: "$$$",
    tags: ["Dinner Show", "Mixology", "Arco della Pace"],
    gallery: [
      "/images/venues/dazi-milano/dazi-milano-interior-01.webp",
      "/images/venues/dazi-milano/dazi-milano-interior-02.webp",
      "/images/venues/dazi-milano/dazi-milano-interior-03.webp",
      "/images/venues/dazi-milano/dazi-milano-interior-04.webp",
      "/images/venues/dazi-milano/dazi-milano-interior-05.webp",
      "/images/venues/dazi-milano/dazi-milano-interior-06.webp",
    ]
  },
  {
    id: "v-gattopardo",
    slugs: { en: "gattopardo-milano", it: "gattopardo-milano" },
    address: {
      streetAddress: "Via Piero della Francesca, 47",
      addressLocality: "Milano",
      postalCode: "20154",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4830, longitude: 9.1680 },
    category: VenueCategory.CLUB,
    zone: MilanZone.SEMPIONE,
    sameAs: ["https://instagram.com/ilgattopardomilano"],
    localizedContent: {
      name: { en: "Gattopardo", it: "Gattopardo" },
      description: {
        en: "A deconsecrated church on Via Piero della Francesca, now Milan's most composed club. Stone arches, warm light, tables under the vault. Chic crowd, real selection at the door.",
        it: "Una chiesa sconsacrata in Via Piero della Francesca, oggi il club più composto di Milano. Archi di pietra, luce calda, tavoli sotto la volta. Crowd chic, selezione vera all'ingresso."
      },
      dressCode: { en: "Strictly Elegant (Collar required for men)", it: "Rigorosamente Elegante (Camicia obbligatoria per gli uomini)" },
      altTextImg: { en: "Gattopardo Chandelier", it: "Lampadario del Gattopardo" },
      insiderTip: { en: "Dress the part: this is the one room where elegance isn't optional.", it: "Vestiti all'altezza: è l'unica sala dove l'eleganza non è opzionale." }
    },
    image: "/images/gattopardo-milano.webp",
    isManaged: true,
    isPriority: true,
    isFeatured: false,
    priorityScore: 40,
    ageRange: "25-50",
    priceRange: "$$$",
    tags: ["Church Club", "Elite", "Classic"],
    gallery: [
      "/images/venues/gattopardo/gattopardo-interior-01.webp",
      "/images/venues/gattopardo/gattopardo-interior-02.webp",
      "/images/venues/gattopardo/gattopardo-interior-03.webp",
      "/images/venues/gattopardo/gattopardo-interior-04.webp",
      "/images/venues/gattopardo/gattopardo-interior-05.webp",
      "/images/venues/gattopardo/gattopardo-interior-06.webp",
      "/images/venues/gattopardo/gattopardo-interior-07.webp",
    ]
  },
  {
    id: "v-terrazza21",
    slugs: { en: "terrazza-21", it: "terrazza-21" },
    address: {
      streetAddress: "Piazza del Duomo, 21",
      addressLocality: "Milano",
      postalCode: "20121",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4642, longitude: 9.1900 },
    category: VenueCategory.LOUNGE_BAR,
    zone: MilanZone.CENTRO_STORICO,
    sameAs: ["https://instagram.com/terrazzaduomo21"],
    localizedContent: {
      name: { en: "Terrazza 21", it: "Terrazza 21" },
      description: {
        en: "A rooftop terrace facing the Duomo spires. Cocktails at eye level with the cathedral, then the night carries on inside.",
        it: "Una terrazza affacciata sulle guglie del Duomo. Cocktail all'altezza della cattedrale, poi la notte continua dentro."
      },
      dressCode: { en: "Smart Casual", it: "Smart Casual" },
      altTextImg: { en: "Terrazza 21 Duomo View", it: "Vista Duomo dalla Terrazza 21" },
      insiderTip: { en: "Come before dark for the Duomo light, stay for the after.", it: "Arriva prima del buio per la luce sul Duomo, resta per il dopo." }
    },
    image: "/images/terrazza-duomo-21.webp",
    isManaged: true,
    isPriority: true,
    isFeatured: false,
    priorityScore: 40,
    ageRange: "25-50",
    priceRange: "$$$",
    tags: ["Duomo View", "Lounge", "Aperitivo"],
    gallery: [
      "/images/venues/terrazza-21/terrazza-21-interior-01.webp",
      "/images/venues/terrazza-21/terrazza-21-interior-02.webp",
      "/images/venues/terrazza-21/terrazza-21-interior-03.webp",
      "/images/venues/terrazza-21/terrazza-21-interior-04.webp",
      "/images/venues/terrazza-21/terrazza-21-interior-05.webp",
      "/images/venues/terrazza-21/terrazza-21-interior-06.webp",
      "/images/venues/terrazza-21/terrazza-21-interior-07.webp",
    ]
  },
  {
    id: "v-magazzini",
    slugs: { en: "magazzini-generali-milano", it: "magazzini-generali-milano" },
    address: {
      streetAddress: "Via Pietrasanta, 16",
      addressLocality: "Milano",
      postalCode: "20141",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4468, longitude: 9.1990 },
    category: VenueCategory.CLUB,
    zone: MilanZone.NAVIGLI,
    sameAs: ["https://instagram.com/magazzinigenerali"],
    localizedContent: {
      name: { en: "Magazzini Generali", it: "Magazzini Generali" },
      description: {
        en: "A historic freight warehouse, two floors, two moods: live music below, techno above. One of the few rooms in Milan with real history in the walls.",
        it: "Un magazzino merci storico, due piani, due anime: live music sotto, techno sopra. Una delle poche sale di Milano con storia vera nei muri."
      },
      dressCode: { en: "Dark & Edgy", it: "Scuro ed Edgy" },
      altTextImg: { en: "Magazzini Generali Club Interior", it: "Interno del Magazzini Generali" },
      insiderTip: { en: "Check which floor your night is on before you go: they program independently.", it: "Controlla su quale piano è la tua serata prima di uscire: i due piani programmano in modo indipendente." }
    },
    image: "/images/magazzini-generali-milano.webp",
    isPriority: false,
    isFeatured: false,
    priorityScore: 30,
    ageRange: "20-40",
    priceRange: "$$",
    tags: ["Techno", "Underground", "Warehouse"],
    gallery: [
      "/images/venues/magazzini-generali/magazzini-generali-interior-01.webp",
      "/images/venues/magazzini-generali/magazzini-generali-interior-02.webp",
      "/images/venues/magazzini-generali/magazzini-generali-interior-03.webp",
      "/images/venues/magazzini-generali/magazzini-generali-interior-04.webp",
      "/images/venues/magazzini-generali/magazzini-generali-interior-05.webp",
      "/images/venues/magazzini-generali/magazzini-generali-interior-06.webp",
      "/images/venues/magazzini-generali/magazzini-generali-interior-07.webp",
    ]
  },
  {
    id: "v-armani-prive",
    slugs: { en: "armani-prive-milano", it: "armani-prive-milano" },
    address: {
      streetAddress: "Via Pisoni, 1",
      addressLocality: "Milano",
      postalCode: "20121",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4705, longitude: 9.1952 },
    category: VenueCategory.CLUB,
    zone: MilanZone.BRERA,
    sameAs: ["https://instagram.com/armaniprive"],
    localizedContent: {
      name: { en: "Armani Privé", it: "Armani Privé" },
      description: {
        en: "In the fashion district on Via Gastone Pisoni. Spare, dark, exact. The most selective door in Milan and the crowd to match.",
        it: "Nel quadrilatero della moda, in Via Gastone Pisoni. Essenziale, scuro, preciso. La porta più selettiva di Milano e un pubblico all'altezza."
      },
      dressCode: { en: "Strictly Elegant & Fashion-Forward", it: "Rigorosamente Elegante e Fashion" },
      altTextImg: { en: "Armani Privé Club Interior", it: "Interno dell'Armani Privé" },
      insiderTip: { en: "Black tie reads better than logos here. Tables are the only way in on big nights.", it: "Qui il black tie funziona meglio dei loghi. Nelle grandi serate il tavolo è l'unico modo per entrare." }
    },
    image: "/images/armani-prive-milano.webp",
    isManaged: false,
    isPriority: false,
    isFeatured: false,
    priorityScore: 35,
    ageRange: "25-50",
    priceRange: "$$$$",
    tags: ["Luxury", "Fashion", "Exclusive"],
    gallery: [
      "/images/venues/armani-prive-milano/armani-prive-milano-interior-01.webp",
      "/images/venues/armani-prive-milano/armani-prive-milano-interior-02.webp",
      "/images/venues/armani-prive-milano/armani-prive-milano-interior-03.webp",
      "/images/venues/armani-prive-milano/armani-prive-milano-interior-04.webp",
      "/images/venues/armani-prive-milano/armani-prive-milano-interior-05.webp",
      "/images/venues/armani-prive-milano/armani-prive-milano-interior-06.webp",
      "/images/venues/armani-prive-milano/armani-prive-milano-interior-07.webp",
    ]
  },
  {
    id: "v-volt",
    slugs: { en: "volt-club-milano", it: "volt-club-milano" },
    address: {
      streetAddress: "Via Molino delle Armi, 16",
      addressLocality: "Milano",
      postalCode: "20123",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4566, longitude: 9.1835 },
    category: VenueCategory.CLUB,
    zone: MilanZone.NAVIGLI,
    sameAs: ["https://instagram.com/voltmilano"],
    localizedContent: {
      name: { en: "Volt", it: "Volt" },
      description: {
        en: "Underground techno, no posing. Concrete, low light, a sound system built for the floor. Berlin energy on a Milan night.",
        it: "Techno underground, niente posa. Cemento, luce bassa, un impianto pensato per la pista. Energia berlinese in una notte milanese."
      },
      dressCode: { en: "All Black Preferred", it: "Preferibilmente Total Black" },
      altTextImg: { en: "Volt Club Dancefloor", it: "Pista da ballo del Volt" },
      insiderTip: { en: "All black, comfortable shoes. The night peaks well after 2:00.", it: "Total black, scarpe comode. La notte esplode ben dopo le 2:00." }
    },
    image: "/images/volt-club-milano.webp",
    isPriority: false,
    isFeatured: false,
    priorityScore: 30,
    ageRange: "22-40",
    priceRange: "$$$",
    tags: ["Techno", "Minimalist", "Electronic"],
    gallery: [
      "/images/venues/volt-club-milano/volt-club-milano-interior-01.webp",
      "/images/venues/volt-club-milano/volt-club-milano-interior-02.webp",
      "/images/venues/volt-club-milano/volt-club-milano-interior-03.webp",
      "/images/venues/volt-club-milano/volt-club-milano-interior-04.webp",
      "/images/venues/volt-club-milano/volt-club-milano-interior-05.webp",
      "/images/venues/volt-club-milano/volt-club-milano-interior-06.webp",
      "/images/venues/volt-club-milano/volt-club-milano-interior-07.webp",
    ]
  },
  {
    id: "v-hollywood",
    slugs: { en: "hollywood-club-milano", it: "hollywood-club-milano" },
    address: {
      streetAddress: "Corso Como, 15",
      addressLocality: "Milano",
      postalCode: "20154",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4815, longitude: 9.1855 },
    category: VenueCategory.CLUB,
    zone: MilanZone.CORSO_COMO,
    sameAs: ["https://instagram.com/hollywoodmilano"],
    localizedContent: {
      name: { en: "Hollywood", it: "Hollywood" },
      description: {
        en: "A Corso Como institution that has outlasted every trend. Glamour, gilt, and a crowd that spans generations.",
        it: "Un'istituzione di Corso Como che è sopravvissuta a ogni moda. Glamour, dorature e un pubblico che attraversa le generazioni."
      },
      dressCode: { en: "Glamour & Trendy", it: "Glamour e Trendy" },
      altTextImg: { en: "Hollywood Club Milan", it: "Club Hollywood Milano" },
      insiderTip: { en: "It's a classic for a reason: dress sharp and lean into it.", it: "È un classico per un motivo: vestiti bene e assecondalo." }
    },
    image: "/images/hollywood-milano.webp",
    isPriority: false,
    isFeatured: false,
    priorityScore: 30,
    ageRange: "22-40",
    priceRange: "$$$",
    tags: ["Iconic", "Commercial", "Glamour"],
    gallery: [
      "/images/venues/hollywood/hollywood-interior-01.webp",
      "/images/venues/hollywood/hollywood-interior-02.webp",
      "/images/venues/hollywood/hollywood-interior-03.webp",
      "/images/venues/hollywood/hollywood-interior-04.webp",
      "/images/venues/hollywood/hollywood-interior-05.webp",
      "/images/venues/hollywood/hollywood-interior-06.webp",
      "/images/venues/hollywood/hollywood-interior-07.webp",
    ]
  },
  {
    id: "v-apollo",
    slugs: { en: "apollo-club-milano", it: "apollo-club-milano" },
    address: {
      streetAddress: "Via Giosue Borsi, 9",
      addressLocality: "Milano",
      postalCode: "20143",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4508, longitude: 9.1878 },
    category: VenueCategory.CLUB,
    zone: MilanZone.NAVIGLI,
    sameAs: ["https://instagram.com/apollomilano"],
    localizedContent: {
      name: { en: "Apollo", it: "Apollo" },
      description: {
        en: "Navigli, on Via Giosuè Borsi. A retro-design cocktail bar that turns into a club. Indie and house, low ceilings, real bartending.",
        it: "Navigli, in Via Giosuè Borsi. Un cocktail bar dal design retrò che si trasforma in club. Indie e house, soffitti bassi, miscelazione vera."
      },
      dressCode: { en: "Alternative & Eclectic", it: "Alternativo ed Eclettico" },
      altTextImg: { en: "Apollo Club Milan", it: "Club Apollo Milano" },
      insiderTip: { en: "Start at the bar before the floor fills: the cocktails are the point.", it: "Inizia al bancone prima che si riempia la pista: i cocktail sono il punto." }
    },
    image: "/images/apollo-club-milano.webp",
    isPriority: false,
    isFeatured: false,
    priorityScore: 25,
    ageRange: "20-35",
    priceRange: "$$",
    tags: ["Indie", "Alternative", "Retro"],
    gallery: [
      "/images/venues/apollo-milano/apollo-milano-interior-01.webp",
      "/images/venues/apollo-milano/apollo-milano-interior-02.webp",
      "/images/venues/apollo-milano/apollo-milano-interior-03.webp",
      "/images/venues/apollo-milano/apollo-milano-interior-04.webp",
      "/images/venues/apollo-milano/apollo-milano-interior-05.webp",
      "/images/venues/apollo-milano/apollo-milano-interior-06.webp",
      "/images/venues/apollo-milano/apollo-milano-interior-07.webp",
    ]
  },
  {
    id: "v-ceresio-7",
    slugs: { en: "ceresio-7-milano", it: "ceresio-7-milano" },
    address: {
      streetAddress: "Via Ceresio, 7",
      addressLocality: "Milano",
      postalCode: "20154",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4838, longitude: 9.1775 },
    category: VenueCategory.ROOFTOP,
    zone: MilanZone.ISOLA,
    sameAs: ["https://instagram.com/ceresio7"],
    localizedContent: {
      name: { en: "Ceresio 7", it: "Ceresio 7" },
      description: {
        en: "Dsquared2's rooftop on Via Ceresio. Two pools, two bars, the skyline at dusk. Aperitivo with the city at your feet.",
        it: "Il rooftop di Dsquared2 in Via Ceresio. Due piscine, due bar, lo skyline all'imbrunire. Aperitivo con la città ai piedi."
      },
      dressCode: { en: "Smart Elegant", it: "Smart Elegant" },
      altTextImg: { en: "Ceresio 7 Rooftop Pool", it: "Piscina sul Tetto del Ceresio 7" },
      insiderTip: { en: "Sunset by the pool bar is the move. Reserve: it's tight in summer.", it: "Il tramonto al pool bar è la mossa giusta. Prenota: d'estate è pieno." }
    },
    image: "/images/ceresio-7-milano.webp",
    isManaged: false,
    isPriority: false,
    isFeatured: false,
    priorityScore: 35,
    ageRange: "25-50",
    priceRange: "$$$",
    tags: ["Rooftop", "Pool", "Aperitivo"],
    gallery: [
      "/images/venues/ceresio-7/ceresio-7-interior-01.webp",
      "/images/venues/ceresio-7/ceresio-7-interior-02.webp",
      "/images/venues/ceresio-7/ceresio-7-interior-03.webp",
      "/images/venues/ceresio-7/ceresio-7-interior-04.webp",
      "/images/venues/ceresio-7/ceresio-7-interior-05.webp",
      "/images/venues/ceresio-7/ceresio-7-interior-06.webp",
      "/images/venues/ceresio-7/ceresio-7-interior-07.webp",
    ]
  },
  {
    id: "v-theclub",
    slugs: { en: "the-club-milano", it: "the-club-milano" },
    address: {
      streetAddress: "Corso Garibaldi, 97",
      addressLocality: "Milano",
      postalCode: "20121",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4760, longitude: 9.1840 },
    category: VenueCategory.CLUB,
    zone: MilanZone.BRERA,
    sameAs: ["https://instagram.com/theclubmilano"],
    localizedContent: {
      name: { en: "The Club", it: "The Club" },
      description: {
        en: "Brera flagship club open Wednesday to Sunday (23:30-05:00, Corso Garibaldi 97): ONE TWO (Wed), ATLANTA (Thu), FIRST CLASS (Fri), GIRLS REPUBLIC (Sat), and SUPERBE (Sun). Official VIP tables: Pista €200 x6, Console Gold €220 x6, Privé White €600 x12, Super Privé on request. Bottle list: Smirnoff €200, Moët / Ciroc / Belvedere / Grey Goose / Hendrick's / Tanqueray 10 €250 (Gold/Privé +€50), Moët Ice / Gin Mare / Don Julio Blanco €300, Ruinart BdB / Don Julio Reposado €400, Dom Pérignon €600, Cristal / Armand de Brignac €700, Don Julio 1942 €800, Clase Azul Reposado €1,000.",
        it: "Storico club di riferimento a Brera aperto da mercoledì a domenica (23:30-05:00, Corso Garibaldi 97): ONE TWO (mer), ATLANTA (gio), FIRST CLASS (ven), GIRLS REPUBLIC (sab) e SUPERBE (dom). Tavoli VIP ufficiali: Pista 200 € x6, Console Gold 220 € x6, Privé White 600 € x12, Super Privé su richiesta. Listino bottiglie: Smirnoff 200 €, Moët / Ciroc / Belvedere / Grey Goose / Hendrick's / Tanqueray 10 250 € (Gold/Privé +50 €), Moët Ice / Gin Mare / Don Julio Blanco 300 €, Ruinart BdB / Don Julio Reposado 400 €, Dom Pérignon 600 €, Cristal / Armand de Brignac 700 €, Don Julio 1942 800 €, Clase Azul Reposado 1.000 €."
      },
      dressCode: { en: "Trendy & Clubwear", it: "Trendy e Clubwear" },
      altTextImg: { en: "The Club Dancefloor", it: "Pista da ballo del The Club" },
      insiderTip: { en: "Best booked as a group of 6 at Pista (€200) or Console Gold (€220), or 12 at Privé White (€600) via WhatsApp (+39 351 912 7047).", it: "Perfetto in gruppo da 6 con tavolo Pista (200 €) o Console Gold (220 €), oppure in 12 al Privé White (600 €) su WhatsApp (+39 351 912 7047)." }
    },
    image: "/images/the-club-milano.webp",
    isManaged: true,
    isPriority: true,
    isFeatured: false,
    priorityScore: 40,
    ageRange: "18-35",
    priceRange: "$$",
    tags: ["Iconic", "Commercial", "Brera"],
    gallery: [
      "/images/venues/the-club-milano/the-club-milano-interior-01.webp",
      "/images/venues/the-club-milano/the-club-milano-interior-02.webp",
      "/images/venues/the-club-milano/the-club-milano-interior-03.webp",
      "/images/venues/the-club-milano/the-club-milano-interior-04.webp",
      "/images/venues/the-club-milano/the-club-milano-interior-05.webp",
      "/images/venues/the-club-milano/the-club-milano-interior-06.webp",
      "/images/venues/the-club-milano/the-club-milano-interior-07.webp",
    ]
  },
  {
    id: "v-aria",
    slugs: { en: "aria-club-milano", it: "aria-club-milano" },
    address: {
      streetAddress: "Piazzale dello Sport, 14",
      addressLocality: "Milano",
      postalCode: "20151",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4700, longitude: 9.1250 },
    category: VenueCategory.CLUB,
    zone: MilanZone.CITY_LIFE,
    sameAs: ["https://instagram.com/ariaclubmilano"],
    localizedContent: {
      name: { en: "Aria Club Milano", it: "Aria Club Milano" },
      description: {
        en: "Summer open-air club near San Siro (regular public season May–September; closed for regular winter clubbing except special events such as NYE, while its heated indoor Sala Privata remains bookable all winter for private corporate events, graduations, and birthdays). Summer tables & bottles: Dance Floor €200 x6, Privé Aria €500 x10, Privé DJ €600 x10 (Lamborghini Brut/Smirnoff/Tanqueray €200, Moët/Grey Goose/Belvedere/Hendrick's €250, Don Julio Blanco €300, Dom Pérignon €550, Cristal €650, Don Julio 1942 €750, Armand €850, Clase Azul €900; Privé +€50, Super Privé +€100).",
        it: "Club estivo open-air vicino a San Siro (stagione pubblica regolare maggio–settembre; chiuso per le serate regolari invernali salvo eventi speciali come Capodanno, mentre la Sala Privata interna riscaldata resta prenotabile tutto l'inverno per eventi privati aziendali, lauree e compleanni). Tavoli e bottiglie estivi: Pista 200 € x6, Privé Aria 500 € x10, Privé DJ 600 € x10 (Lamborghini Brut/Smirnoff/Tanqueray 200 €, Moët/Grey Goose/Belvedere/Hendrick's 250 €, Don Julio Blanco 300 €, Dom Pérignon 550 €, Cristal 650 €, Don Julio 1942 750 €, Armand 850 €, Clase Azul 900 €; Privé +50 €, Super Privé +100 €)."
      },
      dressCode: { en: "Smart Elegant: No sportswear, no sneakers", it: "Smart Elegant: No abbigliamento sportivo, no sneakers" },
      altTextImg: { en: "Aria Club Milano interior dancefloor San Siro nightclub", it: "Aria Club Milano interno pista da ballo San Siro discoteca" },
      insiderTip: { en: "Open-air summer venue (May–Sep); during winter, inquire on WhatsApp (+39 351 912 7047) to rent the indoor Sala Privata exclusively for private parties, graduations, or corporate events, or book club nights at Just Me Milano, Pineta, 55 Milano, Voya Rooftop, or REPVBLIC.", it: "Location estiva all'aperto (maggio–settembre); durante l'inverno scrivici su WhatsApp (+39 351 912 7047) per affittare in esclusiva la Sala Privata interna per feste private, lauree o eventi aziendali, oppure prenota le serate al Just Me Milano, Pineta, 55 Milano, Voya Rooftop o REPVBLIC." }
    },
    image: "/images/venues/aria-club-milano/aria-club-milano-interior-01.webp",
    gallery: [
      "/images/venues/aria-club-milano/aria-club-milano-interior-01.webp",
      "/images/venues/aria-club-milano/aria-club-milano-interior-02.webp",
      "/images/venues/aria-club-milano/aria-club-milano-buffet-01.webp",
      "/images/venues/aria-club-milano/aria-club-milano-bar-01.webp",
      "/images/venues/aria-club-milano/aria-club-milano-buffet-02.webp",
      "/images/venues/aria-club-milano/aria-club-milano-garden-01.webp",
      "/images/venues/aria-club-milano/aria-club-milano-sala-privata-01.webp",
      "/images/venues/aria-club-milano/aria-club-milano-sign-01.webp",
    ],
    isManaged: true,
    isPriority: true,
    isFeatured: true,
    priorityScore: 90,
    ageRange: "22-40",
    priceRange: "$$",
    tags: ["Aperitivo Buffet", "EDM", "Hits", "Dance Floor Tables"]
  }
,
  {
    id: "v-tocqueville",
    slugs: { en: "tocqueville-13-milano", it: "tocqueville-13-milano" },
    address: {
      streetAddress: "Via Alessio di Tocqueville, 13",
      addressLocality: "Milano",
      postalCode: "20154",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4818, longitude: 9.1871 },
    category: VenueCategory.CLUB,
    zone: MilanZone.CORSO_COMO,
    sameAs: ["https://instagram.com/tocqueville13"],
    localizedContent: {
      name: { en: "Tocqueville 13", it: "Tocqueville 13" },
      description: {
        en: "Historical two-story club in the heart of Corso Como featuring an upscale Dinner Show restaurant and a high-energy urban, reggaeton, and house dancefloor with LED ceiling.",
        it: "Storico club su due livelli nel cuore di Corso Como con ristorante Dinner Show al piano superiore e pista ad alta energia urban, reggaeton e house con soffitto LED immersivo."
      },
      dressCode: { en: "Trendy Glamour & Smart Chic", it: "Trendy Glamour e Smart Chic" },
      altTextImg: { en: "Tocqueville 13 Corso Como Milan VIP tables and dinner show", it: "Tocqueville 13 Corso Como Milano tavoli VIP e dinner show" },
      insiderTip: { en: "Book the Friday or Saturday Dinner Show to keep your table as the room converts into a full nightclub at midnight.", it: "Prenota il Dinner Show del venerdì o sabato per mantenere la tua base tavolo quando a mezzanotte la sala diventa discoteca." }
    },
    image: "/images/seo-events/master/tocqueville-13.webp",
    gallery: [
      "/images/seo-events/master/tocqueville-13.webp",
      "/images/seo-events/master/tocqueville-13-02.webp",
      "/images/seo-events/master/tocqueville-13-03.webp",
      "/images/seo-events/master/tocqueville-13-04.webp",
    ],
    isManaged: true,
    isPriority: false,
    isFeatured: false,
    priorityScore: 38,
    ageRange: "21-38",
    priceRange: "$$",
    tags: ["Corso Como", "Dinner Show", "Reggaeton"]
  },
  {
    id: "v-alcatraz",
    slugs: { en: "alcatraz-milano", it: "alcatraz-milano" },
    address: {
      streetAddress: "Via Valtellina, 25",
      addressLocality: "Milano",
      postalCode: "20159",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4939, longitude: 9.1806 },
    category: VenueCategory.LIVE_MUSIC_VENUE,
    zone: MilanZone.ISOLA,
    sameAs: ["https://instagram.com/alcatrazmilano"],
    localizedContent: {
      name: { en: "Alcatraz Milano", it: "Alcatraz Milano" },
      description: {
        en: "Milan's largest multi-room arena in Zona Farini / Isola. Live concerts until 23:00 followed by a massive 3-room Friday and Saturday party (Commercial/90s-2000s, Reggaeton, Rock/DJ set).",
        it: "La più grande arena multi-sala di Milano in Zona Farini / Isola. Concerti live fino alle 23:00 seguiti dal leggendario party del venerdì e sabato su 3 piste (Commerciale/90-2000, Reggaeton, Rock)."
      },
      dressCode: { en: "Smart Casual / Theme Night", it: "Casual Curato / Tema Evento" },
      altTextImg: { en: "Alcatraz Milano mega club 3 dancefloors", it: "Alcatraz Milano mega club 3 piste da ballo" },
      insiderTip: { en: "Ideal for large university groups, graduation parties, Halloween, and New Year's Eve: book the elevated VIP balcony overlooking the main stage.", it: "Ideale per grandi gruppi universitari, feste di laurea, Halloween e Capodanno: prenota la balconata VIP rialzata sul palco centrale." }
    },
    image: "/images/seo-events/master/alcatraz-milano.webp",
    gallery: [
      "/images/seo-events/master/alcatraz-milano.webp",
      "/images/seo-events/master/v-alcatraz-2.webp",
      "/images/seo-events/master/alcatraz-milano-03.webp",
      "/images/seo-events/master/alcatraz-milano-04.webp",
    ],
    isManaged: true,
    isPriority: false,
    isFeatured: false,
    priorityScore: 36,
    ageRange: "18-35",
    priceRange: "$",
    tags: ["3 Dancefloors", "Mega Club", "University"]
  },
  {
    id: "v-fabrique",
    slugs: { en: "fabrique-milano", it: "fabrique-milano" },
    address: {
      streetAddress: "Via Gaudenzio Fantoli, 9",
      addressLocality: "Milano",
      postalCode: "20138",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4557, longitude: 9.2405 },
    category: VenueCategory.LIVE_MUSIC_VENUE,
    zone: MilanZone.RIPAMONTI,
    sameAs: ["https://instagram.com/fabriquemilano"],
    localizedContent: {
      name: { en: "Fabrique Milano", it: "Fabrique Milano" },
      description: {
        en: "Post-industrial warehouse in the Mecenate district hosting international electronic festivals, world-touring DJs, and high-production club showcases.",
        it: "Warehouse post-industriale nel distretto Mecenate che ospita festival internazionali di musica elettronica, superstar DJ mondiali e grandi format urban."
      },
      dressCode: { en: "Clubwear & Contemporary Streetwear", it: "Clubwear & Streetwear Contemporaneo" },
      altTextImg: { en: "Fabrique Milano warehouse electronic festival", it: "Fabrique Milano warehouse festival elettronico" },
      insiderTip: { en: "Reserve the elevated VIP ring to enjoy international headliners with dedicated bottle service and private bar access.", it: "Prenota il ring VIP rialzato per goderti gli headliner internazionali con bottle service dedicato e bar privato." }
    },
    image: "/images/seo-events/master/fabrique-milano.webp",
    gallery: [
      "/images/seo-events/master/fabrique-milano.webp",
      "/images/seo-events/master/v-fabrique-2.webp",
      "/images/seo-events/master/fabrique-milano-03.webp",
      "/images/seo-events/master/fabrique-milano-04.webp",
    ],
    isManaged: true,
    isPriority: false,
    isFeatured: false,
    priorityScore: 34,
    ageRange: "18-38",
    priceRange: "$",
    tags: ["Warehouse", "Electronic", "Live Arena"]
  },
  {
    id: "v-amnesia",
    slugs: { en: "amnesia-milano", it: "amnesia-milano" },
    address: {
      streetAddress: "Via Alfonso Gatto (ang. Viale Forlanini)",
      addressLocality: "Milano",
      postalCode: "20134",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4619, longitude: 9.2558 },
    category: VenueCategory.CLUB,
    zone: MilanZone.RIPAMONTI,
    sameAs: ["https://instagram.com/amnesiamilano"],
    localizedContent: {
      name: { en: "Amnesia Milano", it: "Amnesia Milano" },
      description: {
        en: "Milan's premier temple of Tech-House, Melodic Techno, and international DJ culture for over twenty years, featuring a custom L-Acoustics sound system and immersive LED wall.",
        it: "Il tempio milanese della Tech-House, Melodic Techno e dei grandi guest DJ internazionali da oltre vent'anni, con impianto L-Acoustics e LED wall immersivo."
      },
      dressCode: { en: "Total Black / Contemporary Clubwear", it: "Total Black / Clubwear Contemporaneo" },
      altTextImg: { en: "Amnesia Milano techno and house club", it: "Amnesia Milano club techno e house" },
      insiderTip: { en: "The Backstage Console Privé puts you directly behind the world's top Techno and Tech-House selectors.", it: "Il Privé Console Backstage ti posiziona esattamente dietro i migliori DJ Techno e Tech-House del mondo." }
    },
    image: "/images/seo-events/master/amnesia-milano.webp",
    gallery: [
      "/images/seo-events/master/amnesia-milano.webp",
      "/images/seo-events/master/v-amnesia-2.webp",
      "/images/seo-events/master/amnesia-milano-03.webp",
      "/images/seo-events/master/amnesia-milano-04.webp",
    ],
    isManaged: true,
    isPriority: false,
    isFeatured: false,
    priorityScore: 33,
    ageRange: "21-38",
    priceRange: "$$",
    tags: ["Tech House", "Techno", "International DJs"]
  },
  {
    id: "v-philipps",
    slugs: { en: "philipps-milano", it: "philipps-plein-milano-tavoli-vip" },
    address: {
      streetAddress: "Via Daniele Manin, 21",
      addressLocality: "Milano",
      postalCode: "20121",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4743, longitude: 9.1966 },
    category: VenueCategory.CLUB,
    zone: MilanZone.BRERA,
    sameAs: [],
    localizedContent: {
      name: { en: "Philipp's Milano", it: "Philipp's Milano" },
      description: {
        en: "Created by designer Philipp Plein inside historic Palazzo Melzi d'Eril (The Plein Hotel, Via Daniele Manin 21), Philipp's Milano unites the À la Carte restaurant by Executive Chefs Eduardo Moles and Alberto Perelli (€10 cover, €35 Dinner Show cover with live The Philipp's Show), an ultra-glamorous midnight club until 04:30, and confirmed NYE 2027 packages (€70 New Year, €100 Brindisi, €350 Dinner Placée, €1,000-€2,500 Gran Gala, €1,000-€10,000 VIP Club Tables).",
        it: "Creato dallo stilista Philipp Plein nello storico Palazzo Melzi d'Eril (The Plein Hotel, Via Daniele Manin 21), il Philipp's Milano unisce il ristorante À la Carte degli Executive Chef Eduardo Moles e Alberto Perelli (coperto 10€, coperto Dinner Show 35€ con spettacolo live The Philipp's Show), il luxury club di mezzanotte fino alle 04:30 e le formule ufficiali di Capodanno 2027 (New Year 70€, Brindisi 100€, Dinner Placée 350€, Gran Gala 1.000€-2.500€, Tavoli Club 1.000€-10.000€)."
      },
      dressCode: { en: "Haute Couture & Strictly Elegant: Collared shirt, blazer and dress shoes mandatory for men", it: "Haute Couture e Rigorosamente Elegante: Camicia, blazer e scarpe eleganti obbligatori per l'uomo" },
      altTextImg: { en: "Philipp's Milano The Plein Hotel restaurant dinner show and luxury VIP nightclub", it: "Philipp's Milano The Plein Hotel ristorante dinner show e luxury club tavoli VIP" },
      insiderTip: { en: "Reserve the 20:00 Dinner Show table (live performance starts at 21:45) to transition effortlessly into the midnight club inside The Plein Hotel without waiting at the velvet rope.", it: "Prenota il tavolo Dinner Show delle 20:00 (spettacolo live dalle 21:45) per vivere la transizione diretta nel club di mezzanotte dentro The Plein Hotel senza coda all'ingresso." }
    },
    image: "/images/venues/philipps-milano/philipps-milano-01.webp",
    gallery: [
      "/images/venues/philipps-milano/philipps-milano-01.webp",
      "/images/venues/philipps-milano/philipps-milano-02.webp",
      "/images/venues/philipps-milano/philipps-milano-03.webp",
      "/images/venues/philipps-milano/philipps-milano-04.webp",
      "/images/venues/philipps-milano/philipps-milano-05.webp",
      "/images/venues/philipps-milano/philipps-milano-06.webp"
    ],
    isManaged: false,
    isPriority: false,
    isFeatured: true,
    priorityScore: 68,
    ageRange: "25-45",
    priceRange: "$$$$",
    tags: ["Dinner Show", "Luxury Fashion", "VIP Tables"]
  },
  {
    id: "v-carlsbergol",
    slugs: { en: "carlsberg-ol-milano", it: "carlsberg-ol-milano-tavoli-vip" },
    address: {
      streetAddress: "Bastioni di Porta Nuova, 9",
      addressLocality: "Milano",
      postalCode: "20121",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4807, longitude: 9.1898 },
    category: VenueCategory.CLUB,
    zone: MilanZone.CORSO_COMO,
    sameAs: ["https://www.instagram.com/carlsbergol_milano/"],
    localizedContent: {
      name: { en: "Carlsberg Øl Milano", it: "Carlsberg Øl Milano" },
      description: {
        en: "Carlsberg Øl Milano sits beneath historic brick vaults at Bastioni di Porta Nuova 9, steps from Corso Como and Piazza Gae Aulenti. A spacious restaurant, craft brewery, and live singing dinner venue hosting convivial group tables, live music shows, and late-night DJ sets.",
        it: "Il Carlsberg Øl Milano sorge sotto le storiche volte in mattoni di Bastioni di Porta Nuova 9, a pochi passi da Corso Como e Piazza Gae Aulenti. Ristorante scenografico, birreria storica e locale con cena cantata dal vivo, ideale per grandi tavolate, feste private e DJ set fino a tardi."
      },
      dressCode: { en: "Smart Casual & Evening Chic", it: "Smart Casual curato per cena e serata" },
      altTextImg: { en: "Carlsberg Øl Milano Bastioni di Porta Nuova brick vaults dinner show and club", it: "Carlsberg Øl Milano Bastioni di Porta Nuova volte in mattoni cena cantata e tavoli" },
      insiderTip: { en: "Book the central vaulted hall tables for the best view of the live singing dinner show before the DJ set starts.", it: "Prenota i tavoli nella sala centrale sotto le volte in mattoni per vivere al meglio la cena cantata prima del DJ set." }
    },
    image: "/images/events/cards-4x5/partner-clubs/carlsberg-ol-milano.webp",
    gallery: [
      "/images/seo-events/master/carlsberg-ol-01.webp",
      "/images/seo-events/master/carlsberg-ol-02.webp",
      "/images/seo-events/master/carlsberg-ol-03.webp",
      "/images/seo-events/master/carlsberg-ol-04.webp",
      "/images/guides-editorial/carlsberg-ol-stage-candles.webp"
    ],
    isManaged: true,
    isPriority: false,
    isFeatured: false,
    priorityScore: 88,
    ageRange: "20-45",
    priceRange: "$$",
    tags: ["Singing Dinner", "Porta Nuova", "Live Show & DJ"]
  },
  {
    id: "v-tom",
    slugs: { en: "tom-the-ordinary-market-milano", it: "tom-the-ordinary-market-milano-tavoli-vip" },
    address: {
      streetAddress: "Via Molino delle Armi, 16",
      addressLocality: "Milano",
      postalCode: "20123",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4567, longitude: 9.1834 },
    category: VenueCategory.CLUB,
    zone: MilanZone.NAVIGLI,
    sameAs: ["https://www.instagram.com/theordinarymarket/"],
    localizedContent: {
      name: { en: "TOM. The Ordinary Market", it: "TOM. The Ordinary Market" },
      description: {
        en: "Located at Via Molino delle Armi 16 between Milan's historic center and Navigli, TOM. The Ordinary Market is a multi-level design restaurant, cocktail bar, and sound club blending contemporary dining, signature mixology, and vibrant house & commercial DJ nights.",
        it: "Situato in Via Molino delle Armi 16 tra il centro storico e i Navigli, TOM. The Ordinary Market è un ristorante di design su più livelli, cocktail bar d'autore e sound club che fonde cucina contemporanea, alta miscelazione e serate DJ set House e Commercial."
      },
      dressCode: { en: "Smart Chic: Collared shirt or tailored evening attire recommended", it: "Smart Chic: Camicia o outfit serale curato consigliato" },
      altTextImg: { en: "TOM. The Ordinary Market Milan Via Molino delle Armi restaurant cocktail bar and sound club", it: "TOM. The Ordinary Market Milano Via Molino delle Armi ristorante cocktail bar e sound club" },
      insiderTip: { en: "Reserve a dinner table at 21:00 to keep your spot seamlessly as the lights dim and the sound club takes over at midnight.", it: "Prenota il tavolo cena delle 21:00 per mantenere la postazione riservata quando le luci si abbassano e parte il sound club di mezzanotte." }
    },
    image: "/images/events/cards-4x5/partner-clubs/tom-the-ordinary-market-milano.webp",
    gallery: [
      "/images/seo-events/master/tom-milano-01.webp",
      "/images/seo-events/master/tom-milano-02.webp",
      "/images/seo-events/master/tom-milano-03.webp",
      "/images/seo-events/master/tom-milano-04.webp",
      "/images/guides-editorial/tom-milano-dinner.webp"
    ],
    isManaged: true,
    isPriority: false,
    isFeatured: false,
    priorityScore: 86,
    ageRange: "22-42",
    priceRange: "$$$",
    tags: ["Dinner & Club", "Mixology", "VIP Tables"]
  },
  {
    id: "v-bischeri",
    slugs: { en: "bischeri-milano", it: "bischeri-milano-tavoli-vip" },
    address: {
      streetAddress: "Viale Gorizia, 8",
      addressLocality: "Milano",
      postalCode: "20144",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4529, longitude: 9.1755 },
    category: VenueCategory.CLUB,
    zone: MilanZone.NAVIGLI,
    sameAs: ["https://www.instagram.com/ibischerimilano/"],
    localizedContent: {
      name: { en: "I Bischeri Milano", it: "I Bischeri Milano" },
      description: {
        en: "Overlooking the Darsena at Viale Gorizia 8 in Navigli, I Bischeri Milano pairs authentic Tuscan steakhouse & seafood dining with high-energy Italian singing dinners, premium wine cellars, and convivial DJ party nights until late.",
        it: "Affacciato sulla Darsena in Viale Gorizia 8 sui Navigli, I Bischeri Milano unisce l'autentica cucina toscana di carne e mare alle travolgenti cene cantate italiane, cantina vini pregiati e party con DJ set fino a tarda notte."
      },
      dressCode: { en: "Smart Elegant & Dinner Chic", it: "Smart Elegant e abbigliamento curato da cena spettacolo" },
      altTextImg: { en: "I Bischeri Milano Viale Gorizia 8 Darsena Tuscan singing dinner show and party", it: "I Bischeri Milano Viale Gorizia 8 Darsena cena cantata toscana e tavoli" },
      insiderTip: { en: "Ideal for birthdays, graduations, and New Year's Eve groups seeking seated Italian dining that turns into a full singing party.", it: "Perfetto per compleanni, lauree e gruppi di Capodanno che cercano una vera cena servita capace di trasformarsi in festa cantata." }
    },
    image: "/images/events/cards-4x5/partner-clubs/bischeri-milano.webp",
    gallery: [
      "/images/seo-events/master/bischeri-milano-01.webp",
      "/images/seo-events/master/bischeri-milano-02.webp",
      "/images/seo-events/master/bischeri-milano-03.webp",
      "/images/seo-events/master/bischeri-milano-04.webp",
      "/images/guides-editorial/bischeri-dinner.webp",
      "/images/guides-editorial/bischeri-gala.webp"
    ],
    isManaged: true,
    isPriority: false,
    isFeatured: false,
    priorityScore: 84,
    ageRange: "22-45",
    priceRange: "$$$",
    tags: ["Cena Cantata", "Navigli Darsena", "Dinner Party"]
  },
  {
    id: "v-gate",
    slugs: { en: "gate-milano", it: "gate-milano-tavoli-vip" },
    address: {
      streetAddress: "Via Valtellina, 21",
      addressLocality: "Milano",
      postalCode: "20159",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4934, longitude: 9.1812 },
    category: VenueCategory.CLUB,
    zone: MilanZone.ISOLA,
    sameAs: ["https://www.instagram.com/gatemilano/"],
    localizedContent: {
      name: { en: "Gate Milano", it: "Gate Milano" },
      description: {
        en: "Set inside the Scalo Farini industrial district at Via Valtellina 21 (Isola / Porta Nuova), Gate Milano is a high-impact club arena equipped with custom light installations and concert-grade sound, hosting PERREO XL Reggaeton fiestas, Techno showcases, and international live acts.",
        it: "Immerso nel distretto post-industriale dello Scalo Farini in Via Valtellina 21 (Isola / Porta Nuova), il Gate Milano è un club arena ad alto impatto scenografico con installazioni luminose e impianto da concerto, casa dei format Reggaeton PERREO XL, showcase Techno e live internazionali."
      },
      dressCode: { en: "Urban Clubwear & Smart Street Style (valid physical ID required)", it: "Urban Clubwear e Street Style curato (documento fisico obbligatorio)" },
      altTextImg: { en: "Gate Milano Via Valtellina 21 Isola club dancefloor lighting and VIP tables", it: "Gate Milano Via Valtellina 21 Isola discoteca impianto luci e tavoli VIP" },
      insiderTip: { en: "Secure Xceed early-bird tickets or reserve a raised Stage Privé table on WhatsApp +39 351 912 7047 to skip the Via Valtellina queue.", it: "Blocca le prevendite Xceed o prenota un Tavolo Privé Palco su WhatsApp +39 351 912 7047 per saltare la coda di Via Valtellina." }
    },
    image: "/images/events/cards-4x5/partner-clubs/gate-milano.webp",
    gallery: [
      "/images/seo-events/master/gate-milano.webp",
      "/images/seo-events/master/gate-s02-architecture.webp",
      "/images/seo-events/master/gate-s03-sound-dancefloor.webp",
      "/images/seo-events/master/gate-s04-tickets-aperitivo.webp",
      "/images/seo-events/master/gate-s05-vip-table-bottle.webp",
      "/images/seo-events/master/gate-s07-getting-there-exterior.webp"
    ],
    isManaged: true,
    isPriority: false,
    isFeatured: false,
    priorityScore: 83,
    ageRange: "18-35",
    priceRange: "$$",
    tags: ["Reggaeton & Urban", "Techno Arena", "Isola Farini"]
  },
  {
    id: "v-pelledoca",
    slugs: { en: "pelledoca-milano", it: "pelledoca-milano-tavoli-vip" },
    address: {
      streetAddress: "Viale Enrico Forlanini, 121",
      addressLocality: "Milano",
      postalCode: "20134",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4622, longitude: 9.2618 },
    category: VenueCategory.CLUB,
    zone: MilanZone.LAMBRATE,
    sameAs: ["https://www.instagram.com/pelledocamilano/", "https://www.pelledoca.com"],
    localizedContent: {
      name: { en: "Pelledoca Milano", it: "Pelledoca Milano" },
      description: {
        en: "Surrounded by greenery at Viale Enrico Forlanini 121 near Linate and Idroscalo Park, Pelledoca Milano Music & Food is Milan's historic dinner-and-dance institution, famous for celebratory singing dinners, summer garden nights, and commercial house clubbing until 04:30.",
        it: "Immerso nel verde di Viale Enrico Forlanini 121 tra Parco Forlanini, Linate e Idroscalo, il Pelledoca Milano Music & Food è lo storico music restaurant e club milanese celebre per la cena cantata animata, il giardino estivo e la discoteca House e Commerciale fino alle 04:30."
      },
      dressCode: { en: "Smart Elegant: Shirt recommended for men, no athletic wear", it: "Smart Elegant: Camicia consigliata per l'uomo, no abbigliamento sportivo" },
      altTextImg: { en: "Pelledoca Milano Viale Forlanini 121 music restaurant singing dinner and club", it: "Pelledoca Milano Viale Forlanini 121 music restaurant cena cantata e discoteca" },
      insiderTip: { en: "Convenient parking right along Viale Forlanini 121 and direct M4 Blu metro access make Pelledoca effortless for large dinner-show groups.", it: "Il comodo parcheggio su Viale Forlanini 121 e la linea M4 Blu rendono il Pelledoca comodissimo per grandi tavolate di cena cantata e compleanni." }
    },
    image: "/images/events/cards-4x5/partner-clubs/pelledoca-milano.webp",
    gallery: [
      "/images/seo-events/master/pelledoca-milano.webp",
      "/images/seo-events/master/pelledoca-milano-02.webp",
      "/images/seo-events/master/pelledoca-milano-03.webp",
      "/images/seo-events/master/pelledoca-milano-04.webp"
    ],
    isManaged: true,
    isPriority: false,
    isFeatured: false,
    priorityScore: 82,
    ageRange: "23-45",
    priceRange: "$$",
    tags: ["Music Restaurant", "Cena Cantata", "Clubbing"]
  },
  {
    id: "v-justme-garda",
    slugs: { en: "justme-garda-lake", it: "justme-garda-lake-lago-di-garda-tavoli-vip" },
    address: {
      streetAddress: "Via Lavagnone, 13",
      addressLocality: "Lonato del Garda",
      addressRegion: "BS",
      postalCode: "25017",
      addressCountry: "IT"
    },
    coordinates: { latitude: 45.4484, longitude: 10.5186 },
    category: VenueCategory.CLUB,
    zone: MilanZone.SEMPIONE,
    sameAs: ["https://www.instagram.com/justmegardalake/"],
    localizedContent: {
      name: { en: "JustMe Garda Lake", it: "JustMe Garda Lake" },
      description: {
        en: "Located at Via Lavagnone 13 in Lonato del Garda (BS), minutes from Desenzano and Sirmione on Lake Garda, JustMe Garda Lake brings Roberto Cavalli hospitality to northern Italy's premier lake resort with theatrical Singing Dinner Shows, luxury VIP bottle service, and flagship events like Just Me in Rouge New Year's Eve 2027.",
        it: "Situato in Via Lavagnone 13 a Lonato del Garda (BS), a pochi minuti da Desenzano e Sirmione sul Lago di Garda, il JustMe Garda Lake firma l'ospitalità luxury del gruppo Just Me sul Benaco tra Dinner Show cantati scenografici, Tavoli VIP con bottle service e grandi eventi come il Capodanno 2027 Just Me in Rouge."
      },
      dressCode: { en: "Strictly Glamorous & Elegant: Shirt/blazer for men, evening chic", it: "Rigorosamente Elegante e Glamour: Camicia/blazer per l'uomo, abito curato" },
      altTextImg: { en: "JustMe Garda Lake Lonato del Garda luxury dinner show and VIP nightclub", it: "JustMe Garda Lake Lonato del Garda Lago di Garda dinner show e discoteca VIP" },
      insiderTip: { en: "Exit the A4 motorway at Desenzano del Garda (5 minutes by car to Via Lavagnone 13) and reserve online via Xceed or WhatsApp +39 351 912 7047.", it: "Esci al casello A4 Desenzano del Garda (a 5 minuti d'auto da Via Lavagnone 13) e prenota tramite link ufficiale Xceed o su WhatsApp +39 351 912 7047." }
    },
    image: "/images/events/cards-4x5/partner-clubs/justme-garda-lake.webp",
    gallery: [
      "/images/seo-events/master/justme-garda-01.webp",
      "/images/seo-events/master/justme-garda-02.webp",
      "/images/seo-events/master/justme-garda-03.webp",
      "/images/seo-events/master/justme-garda-04.webp"
    ],
    isManaged: true,
    isPriority: false,
    isFeatured: false,
    priorityScore: 78,
    ageRange: "21-45",
    priceRange: "$$$",
    tags: ["Lake Garda Flagship", "Dinner Show", "VIP Tables"]
  }
];

const existingIds = new Set(ALL_RAW_VENUES_DATA.map((v) => v.id));
for (const extra of [...rooftopVenueBatch, ...capodannoLocationsVenueBatchA, ...superClubVenueBatch, ...bergamoBresciaVenueBatch, ...capodannoLocationVenueBatchB]) {
  if (!existingIds.has(extra.id)) {
    ALL_RAW_VENUES_DATA.push(extra);
    existingIds.add(extra.id);
  }
}

const OFFICIAL_PARTNER_IDS = new Set<string>([
  'v-justme',
  'v-pineta',
  'v-voya',
  'v-repvblic',
  'v-55milano',
  'v-magazzini',
  'v-bobino',
  'v-theclub',
  'v-carlsbergol',
  'v-tocqueville',
  'v-tom',
  'v-mibmilano',
  'v-dazi',
  'v-bischeri',
  'v-gate',
  'v-pelledoca',
  'v-aria',
  'v-hollywood',
  'v-11clubroom',
  'v-gattopardo',
  'v-justme-garda',
]);

for (const v of ALL_RAW_VENUES_DATA) {
  if (OFFICIAL_PARTNER_IDS.has(v.id)) {
    v.isManaged = true;
  }
}

const EXACT_VENUE_PRIORITY_SCORES: Record<string, number> = {
  'v-justme': 1000,
  'v-pineta': 990,
  'v-aria': 980,
  'v-55milano': 970,
  'v-voya': 960,
  'v-repvblic': 950,
};

for (const v of ALL_RAW_VENUES_DATA) {
  const exactScore = EXACT_VENUE_PRIORITY_SCORES[v.id];
  if (exactScore !== undefined) {
    v.priorityScore = exactScore;
    v.isPriority = true;
    v.isFeatured = true;
  } else {
    v.isPriority = false;
    if (v.priorityScore >= 900) {
      v.priorityScore = 500;
    }
  }
}

ALL_RAW_VENUES_DATA.sort((a, b) => {
  const rankA = EXACT_VENUE_PRIORITY_SCORES[a.id] ?? -1;
  const rankB = EXACT_VENUE_PRIORITY_SCORES[b.id] ?? -1;
  if (rankA !== rankB) return rankB - rankA;
  if (b.priorityScore !== a.priorityScore) return b.priorityScore - a.priorityScore;
  return a.localizedContent.name.en.localeCompare(b.localizedContent.name.en);
});

export const allVenuesIncludingTemporarilyHidden: readonly Venue[] = ALL_RAW_VENUES_DATA;

export const venuesData: Venue[] = ALL_RAW_VENUES_DATA.filter(
  (v) => !isTemporarilyHiddenVenueId(v.id),
);
