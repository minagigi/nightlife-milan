/**
 * Capodanno in Autodromo 2027 · Gran Gala di Capodanno · Autodromo Nazionale Monza, Hospitality Building
 * (Via Santa Maria delle Selve 17, 20853 Biassono MB) · 31 dicembre 2026, 19:30 – 04:30.
 * Fonte unica: D:\nightlife milan\eventi-esterni\capodanno-autodromo-2027\DATI.md (scheda evento ufficiale, 9 dic 2026).
 * Prezzi a persona: early bird fino al 12/12/2026 23:59 (170 / 70 / 55 €), dal 13/12/2026 00:00 Europe/Rome
 * prezzo pieno (180 / 90 / 65 €), sempre + 20% Servizio di Conciergerie & Transaction Fees al checkout con carta.
 * Mai il logo dell'Autodromo, mai biglietterie di terzi, mai il numero dell'organizzatore. 35 lingue.
 */
import type { LocaleCode } from '@/lib/i18n/localeRegistry';
import type { CapodannoLocalizedEventContent } from '@/lib/capodanno/repvblic35';

export const AUTODROMO_MONZA_NYE_SLUG = 'capodanno-autodromo-monza';

/** Fine early bird: 12/12/2026 23:59:59 Europe/Rome (CET, +01:00). Dal 13/12 00:00 vale il prezzo pieno. */
export const AUTODROMO_EARLY_BIRD_END_ISO = '2026-12-13T00:00:00+01:00';
const EARLY_BIRD_END_MS = Date.parse(AUTODROMO_EARLY_BIRD_END_ISO);

/** Prezzi ufficiali a persona (commissioni escluse) nell'ordine: Gran Cenone & Party, Brindisi & Party, Party con drink. */
export const AUTODROMO_EARLY_BIRD_PRICES_EUR: readonly [number, number, number] = [170, 70, 55];
export const AUTODROMO_FULL_PRICES_EUR: readonly [number, number, number] = [180, 90, 65];

export function isAutodromoEarlyBird(nowMs: number = Date.now()): boolean {
  return nowMs < EARLY_BIRD_END_MS;
}

export function getAutodromoPricesEur(nowMs: number = Date.now()): readonly [number, number, number] {
  return isAutodromoEarlyBird(nowMs) ? AUTODROMO_EARLY_BIRD_PRICES_EUR : AUTODROMO_FULL_PRICES_EUR;
}

export function getAutodromoPriceFromEur(nowMs: number = Date.now()): number {
  return Math.min(...getAutodromoPricesEur(nowMs));
}

type AutodromoRawPack = {
  title: string;
  subtitle: string;
  descriptionTpl: string;
  musicAndFormat: string;
  dressCode: string;
  sourceBasis: string;
  tiers: Array<{ label: string; short: string; details: string }>;
  priceTpl: string;
  amountTpl: string;
  ebTpl: string;
  ebNote: string;
  highlights: string[];
  scheduleHeading: string;
  schedule: Array<{ time: string; label: string }>;
  conditionsHeading: string;
  conditions: string[];
  menusHeading: string;
  menu: { title: string; courses: Array<{ course: string; dish: string }>; beverages: string };
  faqs: Array<{ q: string; a: string }>;
  shots: [string, string, string, string];
};

export const AUTODROMO_MONZA_NYE_RAW_35: Readonly<Record<LocaleCode, AutodromoRawPack>> = {
  "en": {
    "title": "New Year’s Eve at the Autodromo 2027 in Monza · New Year’s Grand Gala at Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · Thursday, December 31, 2026, from 7:30 pm",
    "descriptionTpl": "Capodanno in Autodromo 2027, the second edition of the New Year’s Grand Gala, at the Hospitality Building of Autodromo Nazionale Monza, inside Monza Park about 15 km from Milan, on Thursday, December 31, 2026. On the first floor from 7:30 pm, a served gala dinner with a show; on the second floor from 11 pm, the toast, an indoor midnight countdown and a party until 4 am with Nuel b2b Trevor, Andrea Scaranna and Twenty Six on two stages, curated by Pictura × GetBusy. The windows look out over the starting grid with the Midnight Club cars. Three options per person: {PRICES}.{EB} Any ticket gets you into both floors. Pay by card on nightlifemilan.com (+20% Concierge Service & Transaction Fees, with Klarna, Scalapay, Affirm and Clearpay), also via a payment link on WhatsApp +39 351 912 7047. Tables and lounges with bottle service on request.",
    "musicAndFormat": "Gala dinner with a show, then a party on two stages · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · curated by Pictura × GetBusy",
    "dressCode": "Elegant · door selection · adults only (18+)",
    "sourceBasis": "Programme, menu, line-up and prices from the organisers’ official event sheet for Capodanno in Autodromo 2027 (December 2026).",
    "tiers": [
      {
        "label": "Gala Dinner with Show & Party",
        "short": "Gala Dinner & Party",
        "details": "From 7:30 pm on the first floor: served gala dinner with a show, still and sparkling water, coffee, one bottle of wine for every two guests and one drink. Lentils and cotechino at midnight, then the party on the second floor."
      },
      {
        "label": "New Year’s Toast & Party",
        "short": "Toast & Party",
        "details": "From 11 pm on the second floor: one drink, a flute of sparkling wine, panettone, lentils and cotechino at midnight, an indoor countdown and the party until the end of the night."
      },
      {
        "label": "New Year’s Party with One Drink",
        "short": "Party with a drink",
        "details": "From 12:30 am: entry to the party with guest DJs and performers on two stages and one drink included."
      }
    ],
    "priceTpl": "€{n} per person",
    "amountTpl": "€{n}",
    "ebTpl": "early bird until December 12, then €{n}",
    "ebNote": " Early bird prices until December 12, 2026 at 11:59 pm; from December 13 {P1}, {P2} and {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, first and second floor · Via Santa Maria delle Selve 17, 20853 Biassono (MB), inside Monza Park",
      "Thursday, December 31, 2026 · dinner from 7:30 pm, toast from 11 pm, party from 12:30 am to 4 am",
      "View from the windows over the starting grid with the Midnight Club cars (on display from 6 pm to 11 pm)",
      "Line-up: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · party curated by Pictura × GetBusy",
      "{PRICES} · pay by card (+20%) or via a link on WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "December 31 programme · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Gates open: Midnight Club cars on display on the starting grid (until 11 pm)"
      },
      {
        "time": "19:30",
        "label": "First floor: served gala dinner with a show"
      },
      {
        "time": "22:00",
        "label": "DJ set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Second floor: toast with a drink, a flute of sparkling wine and panettone"
      },
      {
        "time": "00:00",
        "label": "Indoor midnight countdown, lentils and cotechino"
      },
      {
        "time": "00:30",
        "label": "Party on two stages: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six until 4 am"
      },
      {
        "time": "04:30",
        "label": "End of the event"
      }
    ],
    "conditionsHeading": "Booking & payment · Capodanno in Autodromo 2027",
    "conditions": [
      "Places are confirmed only with card payment on nightlifemilan.com (+20% Concierge Service & Transaction Fees, with Klarna, Scalapay, Affirm and Clearpay) or with the Concierge’s payment link on WhatsApp +39 351 912 7047.",
      "Tickets are personal and arrive by email or text message: show them on your smartphone at the entrance. Adults only, elegant dress code and door selection.",
      "Vegetarian, gluten-free and lactose-free menus are available: message us about allergies and intolerances before the night and we pass them on to the organisers.",
      "Tables and lounges with bottle service on the second floor on request via WhatsApp +39 351 912 7047. On-site parking a few steps from the Hospitality Building (€10 at the venue). Fireworks and firecrackers are not allowed in Monza Park."
    ],
    "menusHeading": "Gala Dinner menu · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Served gala dinner",
      "courses": [
        {
          "course": "Starter",
          "dish": "Seared king prawn salad, pea and avocado guacamole, crunchy mixed leaves, confit cherry tomatoes and drops of basil"
        },
        {
          "course": "First course",
          "dish": "San Massimo reserve Carnaroli risotto, crusco pepper and smoked burrata, caper and green olive tapenade"
        },
        {
          "course": "First course",
          "dish": "Calamarata pasta with prawn carbonara, salted pistachio and crunchy ’nduja"
        },
        {
          "course": "Main course",
          "dish": "Slow-cooked tender Irish beef, Refosco wine reduction and milk potato tart"
        },
        {
          "course": "Dessert",
          "dish": "Soft artisan panettone cake with limoncello-scented mascarpone cream"
        },
        {
          "course": "At midnight",
          "dish": "Lentils and cotechino"
        }
      ],
      "beverages": "Still and sparkling water, espresso, one bottle of wine for every two guests"
    },
    "faqs": [
      {
        "q": "How much is New Year’s Eve at the Autodromo 2027 in Monza?",
        "a": "Three options per person: {PRICES}.{EB} Card checkout adds the Concierge Service & Transaction Fees (20%); the same applies to payment links on WhatsApp +39 351 912 7047. Tables and lounges on request."
      },
      {
        "q": "Where is it and how do I get there?",
        "a": "At the Hospitality Building of Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), inside Monza Park, about 15 km north of Milan. Enter through the Porta Santa Maria delle Selve gate on the Biassono side; on-site parking is a few steps away (€10 at the venue)."
      },
      {
        "q": "With a party ticket can I also go to the dinner floor?",
        "a": "Yes: any ticket gets you into both floors and you can move freely between them. The served dinner is on the first floor from 7:30 pm, the toast and party on the second floor."
      },
      {
        "q": "Who is playing and until what time?",
        "a": "Nuel b2b Trevor at 10 pm, Andrea Scaranna from 12:30 am and Twenty Six from 2 am to 4 am, with performers on two stages; the party is curated by Pictura × GetBusy. The event ends at 4:30 am."
      },
      {
        "q": "What is on the Gala Dinner menu?",
        "a": "Five served courses: seared king prawn salad, Carnaroli risotto with crusco pepper and smoked burrata, calamarata pasta with prawn carbonara, slow-cooked Irish beef with Refosco reduction and a panettone cake with mascarpone cream. Lentils and cotechino at midnight. Vegetarian, gluten-free and lactose-free menus are available."
      },
      {
        "q": "Is there a dress code? Where can I stay?",
        "a": "Elegant dress code, adults only, door selection. Hotels nearby: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) and AS Hotel Monza (viale Lombardia 76), all in Monza."
      }
    ],
    "shots": [
      "Served New Year’s gala dinner at the Hospitality Building of Autodromo Nazionale Monza",
      "Midnight toast overlooking the Monza starting grid",
      "New Year’s Eve party on two stages at Autodromo Nazionale Monza",
      "Guests in elegant winter outfits by the Midnight Club cars on the starting grid"
    ]
  },
  "it": {
    "title": "Capodanno in Autodromo 2027 a Monza · Gran Gala di Capodanno all'Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · giovedì 31 dicembre 2026, dalle 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, seconda edizione del Gran Gala di Capodanno, all'Hospitality Building dell'Autodromo Nazionale Monza, nel Parco di Monza a circa 15 km da Milano, giovedì 31 dicembre 2026. Al primo piano dalle 19:30 il Gran Cenone di gala servito al tavolo con spettacolo; al secondo piano dalle 23:00 brindisi, countdown di mezzanotte al coperto e party fino alle 04:00 con Nuel b2b Trevor, Andrea Scaranna e Twenty Six su due stage, a cura di Pictura × GetBusy. Dalle vetrate si vede la griglia di partenza con le auto del Midnight Club. Tre formule a persona: {PRICES}.{EB} Con qualunque biglietto si entra in entrambi i piani. Pagamento con carta su nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, attivi Klarna, Scalapay, Affirm e Clearpay), anche con link di pagamento su WhatsApp +39 351 912 7047. Tavoli e salotti con servizio bottiglia su richiesta.",
    "musicAndFormat": "Gran Cenone con spettacolo, poi party su due stage · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · a cura di Pictura × GetBusy",
    "dressCode": "Elegante · selezione all'ingresso · solo maggiorenni (18+)",
    "sourceBasis": "Programma, menu, line up e prezzi dalla scheda evento ufficiale dell'organizzazione del Capodanno in Autodromo 2027 (dicembre 2026).",
    "tiers": [
      {
        "label": "Gran Cenone con spettacolo & Party",
        "short": "Gran Cenone & Party",
        "details": "Dalle 19:30 al primo piano: cena di gala servita al tavolo con spettacolo, acqua naturale e frizzante, caffè, una bottiglia di vino ogni due ospiti e un drink. A mezzanotte lenticchie e cotechino, poi il party al secondo piano."
      },
      {
        "label": "Brindisi e Party di Capodanno",
        "short": "Brindisi & Party",
        "details": "Dalle 23:00 al secondo piano: un drink, flûte di spumante, panettone, lenticchie e cotechino a mezzanotte, countdown al coperto e party fino a fine festa."
      },
      {
        "label": "Party di Capodanno con una consumazione",
        "short": "Party con drink",
        "details": "Dalle 00:30: ingresso al party con guest DJ e performer su due stage e un drink incluso."
      }
    ],
    "priceTpl": "{n} € a persona",
    "amountTpl": "{n} €",
    "ebTpl": "early bird fino al 12 dicembre, poi {n} €",
    "ebNote": " Prezzi early bird fino al 12 dicembre 2026 alle 23:59; dal 13 dicembre {P1}, {P2} e {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, primo e secondo piano · Via Santa Maria delle Selve 17, 20853 Biassono (MB), nel Parco di Monza",
      "Giovedì 31 dicembre 2026 · cena dalle 19:30, brindisi dalle 23:00, party dalle 00:30 alle 04:00",
      "Vista dalle vetrate sulla griglia di partenza con le auto del Midnight Club (esposizione dalle 18:00 alle 23:00)",
      "Line up: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · party a cura di Pictura × GetBusy",
      "{PRICES} · pagamento con carta (+20%) o link su WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Programma del 31 dicembre · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Apertura cancelli: esposizione delle auto del Midnight Club sulla griglia di partenza (fino alle 23:00)"
      },
      {
        "time": "19:30",
        "label": "Primo piano: Gran Cenone di gala servito al tavolo con spettacolo"
      },
      {
        "time": "22:00",
        "label": "DJ set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Secondo piano: brindisi con drink, flûte di spumante e panettone"
      },
      {
        "time": "00:00",
        "label": "Countdown di mezzanotte al coperto, lenticchie e cotechino"
      },
      {
        "time": "00:30",
        "label": "Party su due stage: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six fino alle 04:00"
      },
      {
        "time": "04:30",
        "label": "Fine evento"
      }
    ],
    "conditionsHeading": "Prenotazione e pagamento · Capodanno in Autodromo 2027",
    "conditions": [
      "I posti si confermano solo con pagamento con carta su nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, attivi Klarna, Scalapay, Affirm e Clearpay) o con il link di pagamento del Concierge su WhatsApp +39 351 912 7047.",
      "Il biglietto è nominativo e arriva via e-mail o SMS: si mostra dallo smartphone all'ingresso. Solo maggiorenni, dress code elegante e selezione all'ingresso.",
      "Menu vegetariano, senza glutine e senza lattosio disponibili: scrivici allergie e intolleranze prima della serata e le giriamo noi all'organizzazione.",
      "Tavoli e salotti con servizio bottiglia al secondo piano su richiesta via WhatsApp +39 351 912 7047. Parcheggio interno a pochi passi dall'Hospitality Building (10 € in loco). Vietati fuochi d'artificio e petardi nel Parco di Monza."
    ],
    "menusHeading": "Menu del Gran Cenone · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Gran Cenone di gala servito al tavolo",
      "courses": [
        {
          "course": "Antipasto",
          "dish": "Insalata di gamberoni scottati, guacamole di piselli e avocado, misticanza croccante, pomodorini confit e gocce di basilico"
        },
        {
          "course": "Primo",
          "dish": "Risotto Carnaroli riserva San Massimo, peperone crusco e burrata affumicata, tapenade di capperi e olive verdi"
        },
        {
          "course": "Primo",
          "dish": "Calamarata alla carbonara di mazzancolle, pistacchio salato e croccante alla 'nduja"
        },
        {
          "course": "Secondo",
          "dish": "Morbido di manzo irlandese a bassa temperatura, riduzione al Refosco e tortino di patate al latte"
        },
        {
          "course": "Dolce",
          "dish": "Tortino morbido di panettone artigianale, crema al mascarpone al profumo di limoncello"
        },
        {
          "course": "A mezzanotte",
          "dish": "Lenticchie e cotechino"
        }
      ],
      "beverages": "Acqua naturale e frizzante, caffè espresso, una bottiglia di vino ogni due ospiti"
    },
    "faqs": [
      {
        "q": "Quanto costa il Capodanno in Autodromo 2027 a Monza?",
        "a": "Tre formule a persona: {PRICES}.{EB} Al checkout con carta si aggiunge il Servizio di Conciergerie & Transaction Fees (20%); lo stesso vale per i link di pagamento su WhatsApp +39 351 912 7047. Tavoli e salotti su richiesta."
      },
      {
        "q": "Dove si svolge e come si arriva?",
        "a": "All'Hospitality Building dell'Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), dentro il Parco di Monza, a circa 15 km a nord di Milano. Si entra dalla Porta Santa Maria delle Selve, lato Biassono; il parcheggio interno è a pochi passi (10 € in loco)."
      },
      {
        "q": "Con il biglietto del party posso salire anche al piano della cena?",
        "a": "Sì: con qualunque biglietto si entra in entrambi i piani e ci si sposta liberamente. La cena servita è al primo piano dalle 19:30, brindisi e party al secondo piano."
      },
      {
        "q": "Chi suona e fino a che ora?",
        "a": "Nuel b2b Trevor alle 22:00, Andrea Scaranna dalle 00:30 e Twenty Six dalle 02:00 alle 04:00, con performer su due stage; il party è curato da Pictura × GetBusy. L'evento termina alle 04:30."
      },
      {
        "q": "Cosa si mangia al Gran Cenone?",
        "a": "Cinque momenti serviti al tavolo: insalata di gamberoni scottati, risotto Carnaroli con peperone crusco e burrata affumicata, calamarata alla carbonara di mazzancolle, morbido di manzo irlandese al Refosco e tortino di panettone con crema al mascarpone. A mezzanotte lenticchie e cotechino. Ci sono menu vegetariano, senza glutine e senza lattosio."
      },
      {
        "q": "C'è un dress code? Dove si può dormire?",
        "a": "Dress code elegante, solo maggiorenni, selezione all'ingresso. Per dormire vicino: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) e AS Hotel Monza (viale Lombardia 76), tutti a Monza."
      }
    ],
    "shots": [
      "Gran Cenone di gala servito al tavolo all'Hospitality Building dell'Autodromo Nazionale Monza",
      "Brindisi di mezzanotte con vista sulla griglia di partenza di Monza",
      "Party di Capodanno su due stage all'Autodromo Nazionale Monza",
      "Ospiti in abito elegante invernale davanti alle auto del Midnight Club sulla griglia di partenza"
    ]
  },
  "es": {
    "title": "Nochevieja en el Autodromo 2027 de Monza · Gran Gala de Fin de Año en el Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · jueves 31 de diciembre de 2026, desde las 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, segunda edición de la Gran Gala de Fin de Año, en el Hospitality Building del Autodromo Nazionale Monza, dentro del Parque de Monza, a unos 15 km de Milán, el jueves 31 de diciembre de 2026. En la primera planta, desde las 19:30, la Gran Cena de Gala servida en mesa con espectáculo; en la segunda planta, desde las 23:00, brindis, cuenta atrás de medianoche a cubierto y fiesta hasta las 04:00 con Nuel b2b Trevor, Andrea Scaranna y Twenty Six en dos escenarios, a cargo de Pictura × GetBusy. Desde los ventanales se ve la parrilla de salida con los coches del Midnight Club. Tres fórmulas por persona: {PRICES}.{EB} Con cualquier entrada se accede a las dos plantas. Pago con tarjeta en nightlifemilan.com (+20% Servicio Concierge y Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay), también con enlace de pago por WhatsApp +39 351 912 7047. Mesas y salones con servicio de botella bajo petición.",
    "musicAndFormat": "Gran Cena con espectáculo y después fiesta en dos escenarios · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · a cargo de Pictura × GetBusy",
    "dressCode": "Elegante · selección en la entrada · solo mayores de edad (18+)",
    "sourceBasis": "Programa, menú, cartel y precios de la ficha oficial del evento de la organización de Capodanno in Autodromo 2027 (diciembre de 2026).",
    "tiers": [
      {
        "label": "Gran Cena con espectáculo y Fiesta",
        "short": "Gran Cena y Fiesta",
        "details": "Desde las 19:30 en la primera planta: cena de gala servida en mesa con espectáculo, agua con y sin gas, café, una botella de vino por cada dos invitados y una copa. A medianoche lentejas y cotechino, y después la fiesta en la segunda planta."
      },
      {
        "label": "Brindis y Fiesta de Nochevieja",
        "short": "Brindis y Fiesta",
        "details": "Desde las 23:00 en la segunda planta: una copa, una flauta de espumoso, panettone, lentejas y cotechino a medianoche, cuenta atrás a cubierto y fiesta hasta el final."
      },
      {
        "label": "Fiesta de Nochevieja con una consumición",
        "short": "Fiesta con copa",
        "details": "Desde las 00:30: entrada a la fiesta con DJ invitados y performers en dos escenarios y una copa incluida."
      }
    ],
    "priceTpl": "{n} € por persona",
    "amountTpl": "{n} €",
    "ebTpl": "early bird hasta el 12 de diciembre, después {n} €",
    "ebNote": " Precios early bird hasta el 12 de diciembre de 2026 a las 23:59; desde el 13 de diciembre {P1}, {P2} y {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, primera y segunda planta · Via Santa Maria delle Selve 17, 20853 Biassono (MB), dentro del Parque de Monza",
      "Jueves 31 de diciembre de 2026 · cena desde las 19:30, brindis desde las 23:00, fiesta de 00:30 a 04:00",
      "Vistas desde los ventanales a la parrilla de salida con los coches del Midnight Club (exposición de 18:00 a 23:00)",
      "Cartel: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · fiesta a cargo de Pictura × GetBusy",
      "{PRICES} · pago con tarjeta (+20%) o con enlace por WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Programa del 31 de diciembre · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Apertura de puertas: exposición de los coches del Midnight Club en la parrilla de salida (hasta las 23:00)"
      },
      {
        "time": "19:30",
        "label": "Primera planta: Gran Cena de gala servida en mesa con espectáculo"
      },
      {
        "time": "22:00",
        "label": "DJ set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Segunda planta: brindis con una copa, flauta de espumoso y panettone"
      },
      {
        "time": "00:00",
        "label": "Cuenta atrás de medianoche a cubierto, lentejas y cotechino"
      },
      {
        "time": "00:30",
        "label": "Fiesta en dos escenarios: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six hasta las 04:00"
      },
      {
        "time": "04:30",
        "label": "Fin del evento"
      }
    ],
    "conditionsHeading": "Reserva y pago · Capodanno in Autodromo 2027",
    "conditions": [
      "Las plazas solo se confirman con el pago con tarjeta en nightlifemilan.com (+20% Servicio Concierge y Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o con el enlace de pago del Concierge por WhatsApp +39 351 912 7047.",
      "La entrada es nominativa y llega por correo electrónico o SMS: se muestra desde el smartphone en el acceso. Solo mayores de edad, código de vestimenta elegante y selección en la entrada.",
      "Hay menú vegetariano, sin gluten y sin lactosa: escríbenos tus alergias e intolerancias antes de la velada y nosotros se las pasamos a la organización.",
      "Mesas y salones con servicio de botella en la segunda planta bajo petición por WhatsApp +39 351 912 7047. Aparcamiento interior a pocos pasos del Hospitality Building (10 € en el lugar). Prohibidos los fuegos artificiales y los petardos en el Parque de Monza."
    ],
    "menusHeading": "Menú de la Gran Cena · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Gran Cena de gala servida en mesa",
      "courses": [
        {
          "course": "Entrante",
          "dish": "Ensalada de langostinos gigantes salteados, guacamole de guisantes y aguacate, mezclum crujiente, tomatitos confitados y gotas de albahaca"
        },
        {
          "course": "Primer plato",
          "dish": "Risotto Carnaroli reserva San Massimo, pimiento crusco y burrata ahumada, tapenade de alcaparras y aceitunas verdes"
        },
        {
          "course": "Primer plato",
          "dish": "Calamarata a la carbonara de langostinos, pistacho salado y crujiente de 'nduja"
        },
        {
          "course": "Segundo plato",
          "dish": "Ternera irlandesa tierna cocinada a baja temperatura, reducción de Refosco y pastelito de patata a la leche"
        },
        {
          "course": "Postre",
          "dish": "Pastelito suave de panettone artesanal, crema de mascarpone con aroma de limoncello"
        },
        {
          "course": "A medianoche",
          "dish": "Lentejas y cotechino"
        }
      ],
      "beverages": "Agua con y sin gas, café espresso, una botella de vino por cada dos invitados"
    },
    "faqs": [
      {
        "q": "¿Cuánto cuesta la Nochevieja en el Autodromo 2027 de Monza?",
        "a": "Tres fórmulas por persona: {PRICES}.{EB} Al pagar con tarjeta se añade el Servicio Concierge y Transaction Fees (20%); lo mismo vale para los enlaces de pago por WhatsApp +39 351 912 7047. Mesas y salones bajo petición."
      },
      {
        "q": "¿Dónde es y cómo se llega?",
        "a": "En el Hospitality Building del Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), dentro del Parque de Monza, a unos 15 km al norte de Milán. Se entra por la Porta Santa Maria delle Selve, en el lado de Biassono; el aparcamiento interior está a pocos pasos (10 € en el lugar)."
      },
      {
        "q": "Con la entrada de la fiesta, ¿puedo subir también a la planta de la cena?",
        "a": "Sí: con cualquier entrada se accede a las dos plantas y se puede circular libremente. La cena servida es en la primera planta desde las 19:30; el brindis y la fiesta, en la segunda."
      },
      {
        "q": "¿Quién pincha y hasta qué hora?",
        "a": "Nuel b2b Trevor a las 22:00, Andrea Scaranna desde las 00:30 y Twenty Six de 02:00 a 04:00, con performers en dos escenarios; la fiesta corre a cargo de Pictura × GetBusy. El evento termina a las 04:30."
      },
      {
        "q": "¿Qué se cena en la Gran Cena?",
        "a": "Cinco momentos servidos en mesa: ensalada de langostinos gigantes salteados, risotto Carnaroli con pimiento crusco y burrata ahumada, calamarata a la carbonara de langostinos, ternera irlandesa tierna al Refosco y pastelito de panettone con crema de mascarpone. A medianoche, lentejas y cotechino. Hay menú vegetariano, sin gluten y sin lactosa."
      },
      {
        "q": "¿Hay código de vestimenta? ¿Dónde se puede dormir?",
        "a": "Código de vestimenta elegante, solo mayores de edad, selección en la entrada. Para alojarse cerca: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) y AS Hotel Monza (viale Lombardia 76), todos en Monza."
      }
    ],
    "shots": [
      "Gran Cena de gala servida en mesa en el Hospitality Building del Autodromo Nazionale Monza",
      "Brindis de medianoche con vistas a la parrilla de salida de Monza",
      "Fiesta de Nochevieja en dos escenarios en el Autodromo Nazionale Monza",
      "Invitados con elegante ropa de invierno ante los coches del Midnight Club en la parrilla de salida"
    ]
  },
  "fr": {
    "title": "Réveillon du Nouvel An à l'Autodromo 2027 de Monza · Grand Gala du Nouvel An à l'Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · jeudi 31 décembre 2026, à partir de 19h30",
    "descriptionTpl": "Capodanno in Autodromo 2027, deuxième édition du Grand Gala du Nouvel An, à l'Hospitality Building de l'Autodromo Nazionale Monza, dans le Parc de Monza, à environ 15 km de Milan, le jeudi 31 décembre 2026. Au premier étage dès 19h30, le Grand Dîner de gala servi à table avec spectacle ; au deuxième étage dès 23h00, toast, compte à rebours de minuit à l'intérieur et soirée jusqu'à 4h00 avec Nuel b2b Trevor, Andrea Scaranna et Twenty Six sur deux scènes, signée Pictura × GetBusy. Les baies vitrées donnent sur la grille de départ avec les voitures du Midnight Club. Trois formules par personne : {PRICES}.{EB} Quel que soit le billet, l'accès aux deux étages est inclus. Paiement par carte sur nightlifemilan.com (+20% Service Concierge & Transaction Fees, avec Klarna, Scalapay, Affirm et Clearpay), également par lien de paiement sur WhatsApp +39 351 912 7047. Tables et salons avec service bouteille sur demande.",
    "musicAndFormat": "Grand Dîner avec spectacle, puis soirée sur deux scènes · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · signée Pictura × GetBusy",
    "dressCode": "Élégant · sélection à l'entrée · réservé aux majeurs (18+)",
    "sourceBasis": "Programme, menu, line-up et tarifs issus de la fiche officielle de l'événement par l'organisation de Capodanno in Autodromo 2027 (décembre 2026).",
    "tiers": [
      {
        "label": "Grand Dîner avec spectacle & Soirée",
        "short": "Grand Dîner & Soirée",
        "details": "Dès 19h30 au premier étage : dîner de gala servi à table avec spectacle, eau plate et gazeuse, café, une bouteille de vin pour deux convives et un verre. À minuit lentilles et cotechino, puis la soirée au deuxième étage."
      },
      {
        "label": "Toast et Soirée du Nouvel An",
        "short": "Toast & Soirée",
        "details": "Dès 23h00 au deuxième étage : un verre, une flûte de mousseux, du panettone, lentilles et cotechino à minuit, compte à rebours à l'intérieur et soirée jusqu'à la fin."
      },
      {
        "label": "Soirée du Nouvel An avec une consommation",
        "short": "Soirée avec verre",
        "details": "Dès 00h30 : entrée à la soirée avec DJ invités et performers sur deux scènes et un verre inclus."
      }
    ],
    "priceTpl": "{n} € par personne",
    "amountTpl": "{n} €",
    "ebTpl": "early bird jusqu'au 12 décembre, puis {n} €",
    "ebNote": " Tarifs early bird jusqu'au 12 décembre 2026 à 23h59 ; à partir du 13 décembre {P1}, {P2} et {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, premier et deuxième étages · Via Santa Maria delle Selve 17, 20853 Biassono (MB), dans le Parc de Monza",
      "Jeudi 31 décembre 2026 · dîner dès 19h30, toast dès 23h00, soirée de 0h30 à 4h00",
      "Vue depuis les baies vitrées sur la grille de départ avec les voitures du Midnight Club (exposition de 18h00 à 23h00)",
      "Line-up : Nuel b2b Trevor, Andrea Scaranna, Twenty Six · soirée signée Pictura × GetBusy",
      "{PRICES} · paiement par carte (+20%) ou par lien sur WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Programme du 31 décembre · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Ouverture des portes : exposition des voitures du Midnight Club sur la grille de départ (jusqu'à 23h00)"
      },
      {
        "time": "19:30",
        "label": "Premier étage : Grand Dîner de gala servi à table avec spectacle"
      },
      {
        "time": "22:00",
        "label": "DJ set : Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Deuxième étage : toast avec un verre, une flûte de mousseux et du panettone"
      },
      {
        "time": "00:00",
        "label": "Compte à rebours de minuit à l'intérieur, lentilles et cotechino"
      },
      {
        "time": "00:30",
        "label": "Soirée sur deux scènes : Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six jusqu'à 4h00"
      },
      {
        "time": "04:30",
        "label": "Fin de l'événement"
      }
    ],
    "conditionsHeading": "Réservation et paiement · Capodanno in Autodromo 2027",
    "conditions": [
      "Les places ne sont confirmées que par un paiement par carte sur nightlifemilan.com (+20% Service Concierge & Transaction Fees, avec Klarna, Scalapay, Affirm et Clearpay) ou avec le lien de paiement du Concierge sur WhatsApp +39 351 912 7047.",
      "Le billet est nominatif et arrive par e-mail ou SMS : on le présente sur son smartphone à l'entrée. Réservé aux majeurs, dress code élégant et sélection à l'entrée.",
      "Menus végétarien, sans gluten et sans lactose disponibles : indiquez-nous vos allergies et intolérances avant la soirée et nous les transmettons à l'organisation.",
      "Tables et salons avec service bouteille au deuxième étage sur demande via WhatsApp +39 351 912 7047. Parking intérieur à quelques pas de l'Hospitality Building (10 € sur place). Feux d'artifice et pétards interdits dans le Parc de Monza."
    ],
    "menusHeading": "Menu du Grand Dîner · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Grand Dîner de gala servi à table",
      "courses": [
        {
          "course": "Entrée",
          "dish": "Salade de gambas snackées, guacamole de petits pois et avocat, mesclun croquant, tomates cerises confites et gouttes de basilic"
        },
        {
          "course": "Premier plat",
          "dish": "Risotto Carnaroli réserve San Massimo, poivron crusco et burrata fumée, tapenade de câpres et d'olives vertes"
        },
        {
          "course": "Premier plat",
          "dish": "Calamarata à la carbonara de gambas, pistache salée et croustillant de 'nduja"
        },
        {
          "course": "Plat",
          "dish": "Bœuf irlandais fondant cuit à basse température, réduction au Refosco et tartelette de pommes de terre au lait"
        },
        {
          "course": "Dessert",
          "dish": "Moelleux de panettone artisanal, crème au mascarpone parfumée au limoncello"
        },
        {
          "course": "À minuit",
          "dish": "Lentilles et cotechino"
        }
      ],
      "beverages": "Eau plate et gazeuse, café espresso, une bouteille de vin pour deux convives"
    },
    "faqs": [
      {
        "q": "Combien coûte le Réveillon à l'Autodromo 2027 de Monza ?",
        "a": "Trois formules par personne : {PRICES}.{EB} Lors du paiement par carte, le Service Concierge & Transaction Fees (20%) est ajouté ; il en va de même pour les liens de paiement sur WhatsApp +39 351 912 7047. Tables et salons sur demande."
      },
      {
        "q": "Où se déroule-t-il et comment s'y rendre ?",
        "a": "À l'Hospitality Building de l'Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), dans le Parc de Monza, à environ 15 km au nord de Milan. On entre par la Porta Santa Maria delle Selve, côté Biassono ; le parking intérieur est à quelques pas (10 € sur place)."
      },
      {
        "q": "Avec le billet soirée, puis-je aussi monter à l'étage du dîner ?",
        "a": "Oui : tous les billets donnent accès aux deux étages et on circule librement. Le dîner servi a lieu au premier étage dès 19h30, le toast et la soirée au deuxième étage."
      },
      {
        "q": "Qui joue et jusqu'à quelle heure ?",
        "a": "Nuel b2b Trevor à 22h00, Andrea Scaranna dès 0h30 et Twenty Six de 2h00 à 4h00, avec des performers sur deux scènes ; la soirée est signée Pictura × GetBusy. L'événement se termine à 4h30."
      },
      {
        "q": "Que mange-t-on au Grand Dîner ?",
        "a": "Cinq temps servis à table : salade de gambas snackées, risotto Carnaroli au poivron crusco et à la burrata fumée, calamarata à la carbonara de gambas, bœuf irlandais fondant au Refosco et moelleux de panettone à la crème au mascarpone. À minuit, lentilles et cotechino. Menus végétarien, sans gluten et sans lactose disponibles."
      },
      {
        "q": "Y a-t-il un dress code ? Où dormir ?",
        "a": "Dress code élégant, réservé aux majeurs, sélection à l'entrée. Pour dormir à proximité : Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) et AS Hotel Monza (viale Lombardia 76), tous à Monza."
      }
    ],
    "shots": [
      "Grand Dîner de gala servi à table à l'Hospitality Building de l'Autodromo Nazionale Monza",
      "Toast de minuit avec vue sur la grille de départ de Monza",
      "Soirée du Nouvel An sur deux scènes à l'Autodromo Nazionale Monza",
      "Invités en tenue d'hiver élégante devant les voitures du Midnight Club sur la grille de départ"
    ]
  },
  "de": {
    "title": "Silvester im Autodromo 2027 in Monza · Großes Silvester-Gala im Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · Donnerstag, 31. Dezember 2026, ab 19:30 Uhr",
    "descriptionTpl": "Capodanno in Autodromo 2027, die zweite Ausgabe der großen Silvester-Gala, im Hospitality Building des Autodromo Nazionale Monza, im Parco di Monza, rund 15 km von Mailand entfernt, am Donnerstag, 31. Dezember 2026. Im ersten Stock ab 19:30 Uhr das große Gala-Dinner am Tisch serviert, mit Show; im zweiten Stock ab 23:00 Uhr Anstoßen, Mitternachts-Countdown im Warmen und Party bis 04:00 Uhr mit Nuel b2b Trevor, Andrea Scaranna und Twenty Six auf zwei Stages, präsentiert von Pictura × GetBusy. Durch die Panoramafenster blickt man auf die Startaufstellung mit den Autos des Midnight Club. Drei Optionen pro Person: {PRICES}.{EB} Mit jedem Ticket haben Sie Zutritt zu beiden Etagen. Zahlung per Karte auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, mit Klarna, Scalapay, Affirm und Clearpay), auch per Zahlungslink über WhatsApp +39 351 912 7047. Tische und Lounges mit Flaschenservice auf Anfrage.",
    "musicAndFormat": "Großes Gala-Dinner mit Show, danach Party auf zwei Stages · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · präsentiert von Pictura × GetBusy",
    "dressCode": "Elegant · Einlasskontrolle mit Auswahl · nur für Volljährige (18+)",
    "sourceBasis": "Programm, Menü, Line-up und Preise aus dem offiziellen Veranstaltungsblatt der Organisatoren von Capodanno in Autodromo 2027 (Dezember 2026).",
    "tiers": [
      {
        "label": "Großes Gala-Dinner mit Show & Party",
        "short": "Gala-Dinner & Party",
        "details": "Ab 19:30 Uhr im ersten Stock: am Tisch serviertes Gala-Dinner mit Show, stilles und sprudelndes Wasser, Kaffee, eine Flasche Wein für je zwei Gäste und ein Getränk. Um Mitternacht Linsen und Cotechino, danach die Party im zweiten Stock."
      },
      {
        "label": "Silvester-Anstoßen & Party",
        "short": "Anstoßen & Party",
        "details": "Ab 23:00 Uhr im zweiten Stock: ein Getränk, ein Glas Schaumwein, Panettone, Linsen und Cotechino um Mitternacht, Countdown im Warmen und Party bis zum Schluss."
      },
      {
        "label": "Silvesterparty mit einem Getränk",
        "short": "Party mit Getränk",
        "details": "Ab 00:30 Uhr: Eintritt zur Party mit Gast-DJs und Performern auf zwei Stages, ein Getränk inklusive."
      }
    ],
    "priceTpl": "{n} € pro Person",
    "amountTpl": "{n} €",
    "ebTpl": "Early Bird bis 12. Dezember, danach {n} €",
    "ebNote": " Early-Bird-Preise bis 12. Dezember 2026, 23:59 Uhr; ab 13. Dezember {P1}, {P2} und {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, erster und zweiter Stock · Via Santa Maria delle Selve 17, 20853 Biassono (MB), im Parco di Monza",
      "Donnerstag, 31. Dezember 2026 · Dinner ab 19:30 Uhr, Anstoßen ab 23:00 Uhr, Party von 00:30 bis 04:00 Uhr",
      "Blick aus den Panoramafenstern auf die Startaufstellung mit den Autos des Midnight Club (Ausstellung von 18:00 bis 23:00 Uhr)",
      "Line-up: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · Party präsentiert von Pictura × GetBusy",
      "{PRICES} · Zahlung per Karte (+20%) oder per Link über WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Programm am 31. Dezember · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Einlass: Ausstellung der Autos des Midnight Club auf der Startaufstellung (bis 23:00 Uhr)"
      },
      {
        "time": "19:30",
        "label": "Erster Stock: am Tisch serviertes Gala-Dinner mit Show"
      },
      {
        "time": "22:00",
        "label": "DJ-Set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Zweiter Stock: Anstoßen mit einem Getränk, einem Glas Schaumwein und Panettone"
      },
      {
        "time": "00:00",
        "label": "Mitternachts-Countdown im Warmen, Linsen und Cotechino"
      },
      {
        "time": "00:30",
        "label": "Party auf zwei Stages: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six bis 04:00 Uhr"
      },
      {
        "time": "04:30",
        "label": "Ende der Veranstaltung"
      }
    ],
    "conditionsHeading": "Buchung und Zahlung · Capodanno in Autodromo 2027",
    "conditions": [
      "Plätze sind nur mit Kartenzahlung auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, mit Klarna, Scalapay, Affirm und Clearpay) oder mit dem Zahlungslink des Concierge über WhatsApp +39 351 912 7047 bestätigt.",
      "Das Ticket ist personalisiert und kommt per E-Mail oder SMS: Es wird am Eingang auf dem Smartphone vorgezeigt. Nur für Volljährige, eleganter Dresscode und Einlasskontrolle mit Auswahl.",
      "Vegetarisches, glutenfreies und laktosefreies Menü auf Anfrage: Schreiben Sie uns Allergien und Unverträglichkeiten vor dem Abend, wir leiten sie an die Organisatoren weiter.",
      "Tische und Lounges mit Flaschenservice im zweiten Stock auf Anfrage über WhatsApp +39 351 912 7047. Parkplatz auf dem Gelände nur wenige Schritte vom Hospitality Building entfernt (10 € vor Ort). Feuerwerk und Knallkörper sind im Parco di Monza verboten."
    ],
    "menusHeading": "Menü des Gala-Dinners · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Am Tisch serviertes Gala-Dinner",
      "courses": [
        {
          "course": "Vorspeise",
          "dish": "Salat mit kurz gebratenen Riesengarnelen, Erbsen-Avocado-Guacamole, knackigem Blattsalat, confierten Kirschtomaten und Basilikumtropfen"
        },
        {
          "course": "Erster Gang",
          "dish": "Carnaroli-Risotto Riserva San Massimo, Peperone crusco und geräucherte Burrata, Tapenade aus Kapern und grünen Oliven"
        },
        {
          "course": "Erster Gang",
          "dish": "Calamarata mit Garnelen-Carbonara, gesalzenen Pistazien und knuspriger 'nduja"
        },
        {
          "course": "Hauptgang",
          "dish": "Zartes irisches Rind, bei niedriger Temperatur gegart, mit Refosco-Reduktion und Kartoffeltörtchen in Milch"
        },
        {
          "course": "Dessert",
          "dish": "Weiches Törtchen aus handwerklichem Panettone, Mascarpone-Creme mit Limoncello-Aroma"
        },
        {
          "course": "Um Mitternacht",
          "dish": "Linsen und Cotechino"
        }
      ],
      "beverages": "Stilles und sprudelndes Wasser, Espresso, eine Flasche Wein für je zwei Gäste"
    },
    "faqs": [
      {
        "q": "Was kostet Silvester im Autodromo 2027 in Monza?",
        "a": "Drei Optionen pro Person: {PRICES}.{EB} Bei der Kartenzahlung kommen der Concierge-Service & Transaction Fees (20%) hinzu; dasselbe gilt für Zahlungslinks über WhatsApp +39 351 912 7047. Tische und Lounges auf Anfrage."
      },
      {
        "q": "Wo findet es statt und wie kommt man hin?",
        "a": "Im Hospitality Building des Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), im Parco di Monza, rund 15 km nördlich von Mailand. Der Zugang erfolgt über die Porta Santa Maria delle Selve auf der Seite von Biassono; der Parkplatz auf dem Gelände liegt nur wenige Schritte entfernt (10 € vor Ort)."
      },
      {
        "q": "Kann ich mit dem Party-Ticket auch in den Dinner-Stock?",
        "a": "Ja: Mit jedem Ticket haben Sie Zutritt zu beiden Etagen und können sich frei bewegen. Das servierte Dinner findet ab 19:30 Uhr im ersten Stock statt, Anstoßen und Party im zweiten Stock."
      },
      {
        "q": "Wer legt auf und bis wann?",
        "a": "Nuel b2b Trevor um 22:00 Uhr, Andrea Scaranna ab 00:30 Uhr und Twenty Six von 02:00 bis 04:00 Uhr, mit Performern auf zwei Stages; die Party wird von Pictura × GetBusy präsentiert. Die Veranstaltung endet um 04:30 Uhr."
      },
      {
        "q": "Was gibt es beim Gala-Dinner zu essen?",
        "a": "Fünf am Tisch servierte Gänge: Salat mit kurz gebratenen Riesengarnelen, Carnaroli-Risotto mit Peperone crusco und geräucherter Burrata, Calamarata mit Garnelen-Carbonara, zartes irisches Rind mit Refosco-Reduktion und Panettone-Törtchen mit Mascarpone-Creme. Um Mitternacht Linsen und Cotechino. Vegetarisches, glutenfreies und laktosefreies Menü auf Anfrage."
      },
      {
        "q": "Gibt es einen Dresscode? Wo kann man übernachten?",
        "a": "Eleganter Dresscode, nur für Volljährige, Einlasskontrolle mit Auswahl. Übernachten können Sie in der Nähe im Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) und AS Hotel Monza (viale Lombardia 76), alle in Monza."
      }
    ],
    "shots": [
      "Am Tisch serviertes Gala-Dinner im Hospitality Building des Autodromo Nazionale Monza",
      "Anstoßen um Mitternacht mit Blick auf die Startaufstellung von Monza",
      "Silvesterparty auf zwei Stages im Autodromo Nazionale Monza",
      "Gäste in eleganter Winterkleidung vor den Autos des Midnight Club auf der Startaufstellung"
    ]
  },
  "pt": {
    "title": "Passagem de Ano no Autodromo 2027 em Monza · Grande Gala de Ano Novo no Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · quinta-feira, 31 de dezembro de 2026, a partir das 19h30",
    "descriptionTpl": "Capodanno in Autodromo 2027, segunda edição da Grande Gala de Ano Novo, no Hospitality Building do Autodromo Nazionale Monza, dentro do Parque de Monza, a cerca de 15 km de Milão, na quinta-feira, 31 de dezembro de 2026. No primeiro andar, a partir das 19h30, o Grande Jantar de gala servido à mesa com espetáculo; no segundo andar, a partir das 23h00, brinde, contagem decrescente da meia-noite em espaço interior e festa até às 04h00 com Nuel b2b Trevor, Andrea Scaranna e Twenty Six em dois palcos, com curadoria de Pictura × GetBusy. Das janelas vê-se a grelha de partida com os carros do Midnight Club. Três opções por pessoa: {PRICES}.{EB} Com qualquer bilhete tem acesso aos dois andares. Pagamento com cartão em nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay), também com link de pagamento por WhatsApp +39 351 912 7047. Mesas e salões com serviço de garrafa a pedido.",
    "musicAndFormat": "Grande Jantar com espetáculo, depois festa em dois palcos · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · com curadoria de Pictura × GetBusy",
    "dressCode": "Elegante · seleção à entrada · apenas maiores de idade (18+)",
    "sourceBasis": "Programa, menu, cartaz e preços da ficha oficial do evento da organização do Capodanno in Autodromo 2027 (dezembro de 2026).",
    "tiers": [
      {
        "label": "Grande Jantar com espetáculo e Festa",
        "short": "Grande Jantar e Festa",
        "details": "A partir das 19h30 no primeiro andar: jantar de gala servido à mesa com espetáculo, água sem gás e com gás, café, uma garrafa de vinho por cada dois convidados e uma bebida. À meia-noite lentilhas e cotechino, depois a festa no segundo andar."
      },
      {
        "label": "Brinde e Festa de Ano Novo",
        "short": "Brinde e Festa",
        "details": "A partir das 23h00 no segundo andar: uma bebida, uma flute de espumante, panettone, lentilhas e cotechino à meia-noite, contagem decrescente em espaço interior e festa até ao fim."
      },
      {
        "label": "Festa de Ano Novo com uma bebida",
        "short": "Festa com bebida",
        "details": "A partir das 00h30: entrada na festa com DJs convidados e performers em dois palcos e uma bebida incluída."
      }
    ],
    "priceTpl": "{n} € por pessoa",
    "amountTpl": "{n} €",
    "ebTpl": "early bird até 12 de dezembro, depois {n} €",
    "ebNote": " Preços early bird até 12 de dezembro de 2026 às 23h59; a partir de 13 de dezembro {P1}, {P2} e {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, primeiro e segundo andares · Via Santa Maria delle Selve 17, 20853 Biassono (MB), dentro do Parque de Monza",
      "Quinta-feira, 31 de dezembro de 2026 · jantar a partir das 19h30, brinde a partir das 23h00, festa das 00h30 às 04h00",
      "Vista das janelas para a grelha de partida com os carros do Midnight Club (exposição das 18h00 às 23h00)",
      "Cartaz: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · festa com curadoria de Pictura × GetBusy",
      "{PRICES} · pagamento com cartão (+20%) ou com link por WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Programa de 31 de dezembro · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Abertura das portas: exposição dos carros do Midnight Club na grelha de partida (até às 23h00)"
      },
      {
        "time": "19:30",
        "label": "Primeiro andar: Grande Jantar de gala servido à mesa com espetáculo"
      },
      {
        "time": "22:00",
        "label": "DJ set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Segundo andar: brinde com uma bebida, uma flute de espumante e panettone"
      },
      {
        "time": "00:00",
        "label": "Contagem decrescente da meia-noite em espaço interior, lentilhas e cotechino"
      },
      {
        "time": "00:30",
        "label": "Festa em dois palcos: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six até às 04h00"
      },
      {
        "time": "04:30",
        "label": "Fim do evento"
      }
    ],
    "conditionsHeading": "Reserva e pagamento · Capodanno in Autodromo 2027",
    "conditions": [
      "Os lugares só ficam confirmados com pagamento por cartão em nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou com o link de pagamento do Concierge por WhatsApp +39 351 912 7047.",
      "O bilhete é nominal e chega por e-mail ou SMS: mostra-se no smartphone à entrada. Apenas maiores de idade, dress code elegante e seleção à entrada.",
      "Menu vegetariano, sem glúten e sem lactose disponível: escreva-nos as suas alergias e intolerâncias antes da noite e nós transmitimo-las à organização.",
      "Mesas e salões com serviço de garrafa no segundo andar a pedido por WhatsApp +39 351 912 7047. Estacionamento interno a poucos passos do Hospitality Building (10 € no local). É proibido o uso de fogo de artifício e petardos no Parque de Monza."
    ],
    "menusHeading": "Menu do Grande Jantar · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Grande Jantar de gala servido à mesa",
      "courses": [
        {
          "course": "Entrada",
          "dish": "Salada de gambões salteados, guacamole de ervilhas e abacate, mistura de folhas crocantes, tomate-cereja confitado e gotas de manjericão"
        },
        {
          "course": "Primeiro prato",
          "dish": "Risotto Carnaroli reserva San Massimo, pimento crusco e burrata fumada, tapenade de alcaparras e azeitonas verdes"
        },
        {
          "course": "Primeiro prato",
          "dish": "Calamarata à carbonara de gambas, pistácio salgado e crocante de 'nduja"
        },
        {
          "course": "Prato principal",
          "dish": "Vaca irlandesa macia cozinhada a baixa temperatura, redução de Refosco e tortinha de batata ao leite"
        },
        {
          "course": "Sobremesa",
          "dish": "Tortinha macia de panettone artesanal, creme de mascarpone aromatizado com limoncello"
        },
        {
          "course": "À meia-noite",
          "dish": "Lentilhas e cotechino"
        }
      ],
      "beverages": "Água sem gás e com gás, café expresso, uma garrafa de vinho por cada dois convidados"
    },
    "faqs": [
      {
        "q": "Quanto custa a Passagem de Ano no Autodromo 2027 em Monza?",
        "a": "Três opções por pessoa: {PRICES}.{EB} No pagamento com cartão acresce o Serviço de Concierge e Transaction Fees (20%); o mesmo vale para os links de pagamento por WhatsApp +39 351 912 7047. Mesas e salões a pedido."
      },
      {
        "q": "Onde se realiza e como se chega?",
        "a": "No Hospitality Building do Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), dentro do Parque de Monza, a cerca de 15 km a norte de Milão. Entra-se pela Porta Santa Maria delle Selve, do lado de Biassono; o estacionamento interno fica a poucos passos (10 € no local)."
      },
      {
        "q": "Com o bilhete da festa posso subir também ao andar do jantar?",
        "a": "Sim: com qualquer bilhete tem acesso aos dois andares e pode circular livremente. O jantar servido é no primeiro andar a partir das 19h30; o brinde e a festa são no segundo andar."
      },
      {
        "q": "Quem toca e até que horas?",
        "a": "Nuel b2b Trevor às 22h00, Andrea Scaranna a partir das 00h30 e Twenty Six das 02h00 às 04h00, com performers em dois palcos; a festa tem curadoria de Pictura × GetBusy. O evento termina às 04h30."
      },
      {
        "q": "O que se come no Grande Jantar?",
        "a": "Cinco momentos servidos à mesa: salada de gambões salteados, risotto Carnaroli com pimento crusco e burrata fumada, calamarata à carbonara de gambas, vaca irlandesa macia ao Refosco e tortinha de panettone com creme de mascarpone. À meia-noite, lentilhas e cotechino. Há menu vegetariano, sem glúten e sem lactose."
      },
      {
        "q": "Há dress code? Onde se pode dormir?",
        "a": "Dress code elegante, apenas maiores de idade, seleção à entrada. Para ficar perto: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) e AS Hotel Monza (viale Lombardia 76), todos em Monza."
      }
    ],
    "shots": [
      "Grande Jantar de gala servido à mesa no Hospitality Building do Autodromo Nazionale Monza",
      "Brinde da meia-noite com vista para a grelha de partida de Monza",
      "Festa de Passagem de Ano em dois palcos no Autodromo Nazionale Monza",
      "Convidados com elegante traje de inverno junto aos carros do Midnight Club na grelha de partida"
    ]
  },
  "nl": {
    "title": "Oudejaarsavond in het Autodromo 2027 in Monza · Groot Nieuwjaarsgala in het Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · donderdag 31 december 2026, vanaf 19:30 uur",
    "descriptionTpl": "Capodanno in Autodromo 2027, de tweede editie van het Grote Nieuwjaarsgala, in het Hospitality Building van het Autodromo Nazionale Monza, in het Parco di Monza op ongeveer 15 km van Milaan, op donderdag 31 december 2026. Op de eerste verdieping vanaf 19:30 uur het grote galadiner aan tafel geserveerd, met show; op de tweede verdieping vanaf 23:00 uur de toost, de aftelling naar middernacht binnen en een feest tot 04:00 uur met Nuel b2b Trevor, Andrea Scaranna en Twenty Six op twee stages, verzorgd door Pictura × GetBusy. Vanuit de ramen kijk je uit op de startopstelling met de auto's van de Midnight Club. Drie opties per persoon: {PRICES}.{EB} Met elk ticket heb je toegang tot beide verdiepingen. Betaling met kaart op nightlifemilan.com (+20% Concierge Service & Transaction Fees, met Klarna, Scalapay, Affirm en Clearpay), ook met een betaallink via WhatsApp +39 351 912 7047. Tafels en lounges met flessenservice op aanvraag.",
    "musicAndFormat": "Groot diner met show, daarna feest op twee stages · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · verzorgd door Pictura × GetBusy",
    "dressCode": "Elegant · selectie aan de deur · alleen voor meerderjarigen (18+)",
    "sourceBasis": "Programma, menu, line-up en prijzen uit het officiële evenementenblad van de organisatie van Capodanno in Autodromo 2027 (december 2026).",
    "tiers": [
      {
        "label": "Groot diner met show & feest",
        "short": "Groot diner & feest",
        "details": "Vanaf 19:30 uur op de eerste verdieping: galadiner aan tafel geserveerd met show, plat en bruisend water, koffie, één fles wijn per twee gasten en een drankje. Om middernacht linzen en cotechino, daarna het feest op de tweede verdieping."
      },
      {
        "label": "Nieuwjaarstoost & feest",
        "short": "Toost & feest",
        "details": "Vanaf 23:00 uur op de tweede verdieping: een drankje, een flûte mousserende wijn, panettone, om middernacht linzen en cotechino, aftelling binnen en feest tot het einde."
      },
      {
        "label": "Nieuwjaarsfeest met één drankje",
        "short": "Feest met drankje",
        "details": "Vanaf 00:30 uur: toegang tot het feest met gast-dj's en performers op twee stages en één drankje inbegrepen."
      }
    ],
    "priceTpl": "€ {n} per persoon",
    "amountTpl": "€ {n}",
    "ebTpl": "early bird tot 12 december, daarna € {n}",
    "ebNote": " Early-birdprijzen tot 12 december 2026 om 23:59 uur; vanaf 13 december {P1}, {P2} en {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, eerste en tweede verdieping · Via Santa Maria delle Selve 17, 20853 Biassono (MB), in het Parco di Monza",
      "Donderdag 31 december 2026 · diner vanaf 19:30 uur, toost vanaf 23:00 uur, feest van 00:30 tot 04:00 uur",
      "Uitzicht vanuit de ramen op de startopstelling met de auto's van de Midnight Club (tentoongesteld van 18:00 tot 23:00 uur)",
      "Line-up: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · feest verzorgd door Pictura × GetBusy",
      "{PRICES} · betaling met kaart (+20%) of via een link op WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Programma van 31 december · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Poorten open: tentoonstelling van de auto's van de Midnight Club op de startopstelling (tot 23:00 uur)"
      },
      {
        "time": "19:30",
        "label": "Eerste verdieping: groot galadiner aan tafel geserveerd, met show"
      },
      {
        "time": "22:00",
        "label": "Dj-set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Tweede verdieping: toost met een drankje, een flûte mousserende wijn en panettone"
      },
      {
        "time": "00:00",
        "label": "Aftelling naar middernacht binnen, linzen en cotechino"
      },
      {
        "time": "00:30",
        "label": "Feest op twee stages: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six tot 04:00 uur"
      },
      {
        "time": "04:30",
        "label": "Einde van het evenement"
      }
    ],
    "conditionsHeading": "Boeking en betaling · Capodanno in Autodromo 2027",
    "conditions": [
      "Plaatsen zijn pas bevestigd na betaling met kaart op nightlifemilan.com (+20% Concierge Service & Transaction Fees, met Klarna, Scalapay, Affirm en Clearpay) of met de betaallink van de Concierge via WhatsApp +39 351 912 7047.",
      "Het ticket staat op naam en komt per e-mail of sms: toon het bij de ingang op je smartphone. Alleen voor meerderjarigen, elegante dresscode en selectie aan de deur.",
      "Vegetarisch, glutenvrij en lactosevrij menu beschikbaar: laat ons voor de avond weten welke allergieën en intoleranties je hebt, dan geven wij die door aan de organisatie.",
      "Tafels en lounges met flessenservice op de tweede verdieping op aanvraag via WhatsApp +39 351 912 7047. Parkeerplaats op het terrein op een paar stappen van het Hospitality Building (€ 10 ter plaatse). Vuurwerk en knalvuurwerk zijn verboden in het Parco di Monza."
    ],
    "menusHeading": "Menu van het grote diner · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Groot galadiner aan tafel geserveerd",
      "courses": [
        {
          "course": "Voorgerecht",
          "dish": "Salade van aangebraden reuzengarnalen, guacamole van erwten en avocado, krokante sla, geconfijte kerstomaatjes en druppels basilicum"
        },
        {
          "course": "Eerste gang",
          "dish": "Risotto van Carnaroli riserva San Massimo, peperone crusco en gerookte burrata, tapenade van kappertjes en groene olijven"
        },
        {
          "course": "Eerste gang",
          "dish": "Calamarata met garnalencarbonara, gezouten pistache en krokante 'nduja"
        },
        {
          "course": "Hoofdgerecht",
          "dish": "Mals Iers rundvlees op lage temperatuur gegaard, reductie van Refosco en aardappeltaartje met melk"
        },
        {
          "course": "Dessert",
          "dish": "Zacht taartje van ambachtelijke panettone, mascarponecrème met een vleugje limoncello"
        },
        {
          "course": "Om middernacht",
          "dish": "Linzen en cotechino"
        }
      ],
      "beverages": "Plat en bruisend water, espresso, één fles wijn per twee gasten"
    },
    "faqs": [
      {
        "q": "Wat kost Oudejaarsavond in het Autodromo 2027 in Monza?",
        "a": "Drie opties per persoon: {PRICES}.{EB} Bij het afrekenen met kaart komen de Concierge Service & Transaction Fees (20%) erbij; hetzelfde geldt voor betaallinks via WhatsApp +39 351 912 7047. Tafels en lounges op aanvraag."
      },
      {
        "q": "Waar vindt het plaats en hoe kom ik er?",
        "a": "In het Hospitality Building van het Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), in het Parco di Monza, ongeveer 15 km ten noorden van Milaan. Je gaat naar binnen via de Porta Santa Maria delle Selve aan de kant van Biassono; de parkeerplaats op het terrein ligt op een paar stappen (€ 10 ter plaatse)."
      },
      {
        "q": "Kan ik met het feestticket ook naar de verdieping van het diner?",
        "a": "Ja: met elk ticket heb je toegang tot beide verdiepingen en kun je vrij heen en weer lopen. Het geserveerde diner is op de eerste verdieping vanaf 19:30 uur, de toost en het feest op de tweede verdieping."
      },
      {
        "q": "Wie draait er en tot hoe laat?",
        "a": "Nuel b2b Trevor om 22:00 uur, Andrea Scaranna vanaf 00:30 uur en Twenty Six van 02:00 tot 04:00 uur, met performers op twee stages; het feest wordt verzorgd door Pictura × GetBusy. Het evenement eindigt om 04:30 uur."
      },
      {
        "q": "Wat eten we bij het grote diner?",
        "a": "Vijf gangen aan tafel geserveerd: salade van aangebraden reuzengarnalen, Carnaroli-risotto met peperone crusco en gerookte burrata, calamarata met garnalencarbonara, mals Iers rundvlees met Refosco-reductie en een taartje van panettone met mascarponecrème. Om middernacht linzen en cotechino. Er zijn vegetarische, glutenvrije en lactosevrije menu's."
      },
      {
        "q": "Is er een dresscode? Waar kan ik overnachten?",
        "a": "Elegante dresscode, alleen voor meerderjarigen, selectie aan de deur. Overnachten in de buurt kan in Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) en AS Hotel Monza (viale Lombardia 76), allemaal in Monza."
      }
    ],
    "shots": [
      "Groot galadiner aan tafel geserveerd in het Hospitality Building van het Autodromo Nazionale Monza",
      "Middernachttoost met uitzicht op de startopstelling van Monza",
      "Nieuwjaarsfeest op twee stages in het Autodromo Nazionale Monza",
      "Gasten in elegante winterkleding bij de auto's van de Midnight Club op de startopstelling"
    ]
  },
  "ru": {
    "title": "Новый год в Autodromo 2027 в Монце · Большой новогодний гала-вечер в Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · четверг, 31 декабря 2026, с 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, второе издание Большого новогоднего гала-вечера, в Hospitality Building на Autodromo Nazionale Monza, в Парке Монцы, примерно в 15 км от Милана, в четверг, 31 декабря 2026 года. На первом этаже с 19:30 гала-ужин с подачей к столу и шоу-программой; на втором этаже с 23:00 тост, новогодний отсчёт в помещении и вечеринка до 04:00 с Nuel b2b Trevor, Andrea Scaranna и Twenty Six на двух сценах, организатор Pictura × GetBusy. Из панорамных окон виден стартовый ряд с автомобилями Midnight Club. Три варианта на одного человека: {PRICES}.{EB} С любым билетом доступны оба этажа. Оплата картой на nightlifemilan.com (+20% Консьерж-сервис и Transaction Fees, доступны Klarna, Scalapay, Affirm и Clearpay), а также по ссылке на оплату в WhatsApp +39 351 912 7047. Столы и лаунж-зоны с бутылочным сервисом по запросу.",
    "musicAndFormat": "Гала-ужин с шоу, затем вечеринка на двух сценах · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · организатор Pictura × GetBusy",
    "dressCode": "Элегантный · отбор на входе · только для совершеннолетних (18+)",
    "sourceBasis": "Программа, меню, лайн-ап и цены взяты из официальной карточки мероприятия от организаторов Capodanno in Autodromo 2027 (декабрь 2026).",
    "tiers": [
      {
        "label": "Гала-ужин с шоу и вечеринка",
        "short": "Гала-ужин и вечеринка",
        "details": "С 19:30 на первом этаже: гала-ужин с подачей к столу и шоу-программой, вода с газом и без газа, кофе, бутылка вина на двух гостей и один напиток. В полночь чечевица и котекино, затем вечеринка на втором этаже."
      },
      {
        "label": "Новогодний тост и вечеринка",
        "short": "Тост и вечеринка",
        "details": "С 23:00 на втором этаже: один напиток, бокал игристого, панеттоне, в полночь чечевица и котекино, отсчёт в помещении и вечеринка до самого конца."
      },
      {
        "label": "Новогодняя вечеринка с одним напитком",
        "short": "Вечеринка с напитком",
        "details": "С 00:30: вход на вечеринку с приглашёнными диджеями и перформерами на двух сценах, один напиток включён."
      }
    ],
    "priceTpl": "{n} € с человека",
    "amountTpl": "{n} €",
    "ebTpl": "early bird до 12 декабря, затем {n} €",
    "ebNote": " Цены early bird действуют до 12 декабря 2026 года до 23:59; с 13 декабря {P1}, {P2} и {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, первый и второй этажи · Via Santa Maria delle Selve 17, 20853 Biassono (MB), в Парке Монцы",
      "Четверг, 31 декабря 2026 · ужин с 19:30, тост с 23:00, вечеринка с 00:30 до 04:00",
      "Вид из панорамных окон на стартовый ряд с автомобилями Midnight Club (выставка с 18:00 до 23:00)",
      "Лайн-ап: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · вечеринка от Pictura × GetBusy",
      "{PRICES} · оплата картой (+20%) или по ссылке в WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Программа 31 декабря · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Открытие ворот: выставка автомобилей Midnight Club на стартовом ряду (до 23:00)"
      },
      {
        "time": "19:30",
        "label": "Первый этаж: гала-ужин с подачей к столу и шоу-программой"
      },
      {
        "time": "22:00",
        "label": "DJ-сет: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Второй этаж: тост с напитком, бокалом игристого и панеттоне"
      },
      {
        "time": "00:00",
        "label": "Новогодний отсчёт в помещении, чечевица и котекино"
      },
      {
        "time": "00:30",
        "label": "Вечеринка на двух сценах: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six до 04:00"
      },
      {
        "time": "04:30",
        "label": "Окончание мероприятия"
      }
    ],
    "conditionsHeading": "Бронирование и оплата · Capodanno in Autodromo 2027",
    "conditions": [
      "Места подтверждаются только после оплаты картой на nightlifemilan.com (+20% Консьерж-сервис и Transaction Fees, доступны Klarna, Scalapay, Affirm и Clearpay) или по ссылке на оплату от консьержа в WhatsApp +39 351 912 7047.",
      "Билет именной и приходит по электронной почте или в SMS: на входе его показывают на экране смартфона. Только для совершеннолетних, элегантный дресс-код и отбор на входе.",
      "Доступно вегетарианское меню, меню без глютена и без лактозы: напишите нам об аллергиях и непереносимости до вечера, мы передадим их организаторам.",
      "Столы и лаунж-зоны с бутылочным сервисом на втором этаже по запросу в WhatsApp +39 351 912 7047. Внутренняя парковка в нескольких шагах от Hospitality Building (10 € на месте). Фейерверки и петарды в Парке Монцы запрещены."
    ],
    "menusHeading": "Меню гала-ужина · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Гала-ужин с подачей к столу",
      "courses": [
        {
          "course": "Закуска",
          "dish": "Салат из обжаренных королевских креветок, гуакамоле из зелёного горошка и авокадо, хрустящий микс салатов, конфи из помидоров черри и капли базилика"
        },
        {
          "course": "Первое горячее",
          "dish": "Ризотто из риса Carnaroli riserva San Massimo, перец crusco и копчёная burrata, тапенад из каперсов и зелёных оливок"
        },
        {
          "course": "Первое горячее",
          "dish": "Calamarata в карбонаре из креветок, солёная фисташка и хрустящая 'nduja"
        },
        {
          "course": "Основное блюдо",
          "dish": "Нежная ирландская говядина низкотемпературного приготовления, редукция из Refosco и картофельный тортино на молоке"
        },
        {
          "course": "Десерт",
          "dish": "Мягкий тортино из ремесленного панеттоне, крем из mascarpone с ароматом limoncello"
        },
        {
          "course": "В полночь",
          "dish": "Чечевица и котекино"
        }
      ],
      "beverages": "Вода с газом и без газа, эспрессо, бутылка вина на двух гостей"
    },
    "faqs": [
      {
        "q": "Сколько стоит Новый год в Autodromo 2027 в Монце?",
        "a": "Три варианта на одного человека: {PRICES}.{EB} При оплате картой добавляется Консьерж-сервис и Transaction Fees (20%); то же относится к ссылкам на оплату в WhatsApp +39 351 912 7047. Столы и лаунж-зоны по запросу."
      },
      {
        "q": "Где проходит мероприятие и как добраться?",
        "a": "В Hospitality Building на Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), в Парке Монцы, примерно в 15 км к северу от Милана. Вход через Porta Santa Maria delle Selve со стороны Биассоно; внутренняя парковка находится в нескольких шагах (10 € на месте)."
      },
      {
        "q": "Можно ли с билетом на вечеринку подняться и на этаж с ужином?",
        "a": "Да: с любым билетом доступны оба этажа, между ними можно свободно перемещаться. Ужин с подачей к столу проходит на первом этаже с 19:30, тост и вечеринка на втором этаже."
      },
      {
        "q": "Кто выступает и до какого часа?",
        "a": "Nuel b2b Trevor в 22:00, Andrea Scaranna с 00:30 и Twenty Six с 02:00 до 04:00, перформеры на двух сценах; вечеринку организует Pictura × GetBusy. Мероприятие заканчивается в 04:30."
      },
      {
        "q": "Что подают на гала-ужине?",
        "a": "Пять перемен блюд с подачей к столу: салат из обжаренных королевских креветок, ризотто Carnaroli с перцем crusco и копчёной burrata, calamarata в карбонаре из креветок, нежная ирландская говядина с редукцией из Refosco и тортино из панеттоне с кремом из mascarpone. В полночь чечевица и котекино. Доступно вегетарианское меню, меню без глютена и без лактозы."
      },
      {
        "q": "Есть ли дресс-код? Где можно остановиться на ночь?",
        "a": "Элегантный дресс-код, только для совершеннолетних, отбор на входе. Переночевать поблизости можно в Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) и AS Hotel Monza (viale Lombardia 76), все в Монце."
      }
    ],
    "shots": [
      "Гала-ужин с подачей к столу в Hospitality Building на Autodromo Nazionale Monza",
      "Полуночный тост с видом на стартовый ряд Монцы",
      "Новогодняя вечеринка на двух сценах в Autodromo Nazionale Monza",
      "Гости в элегантной зимней одежде у автомобилей Midnight Club на стартовом ряду"
    ]
  },
  "tr": {
    "title": "Yılbaşı Gecesi Autodromo 2027 Monza · Autodromo Nazionale Monza'da Büyük Yılbaşı Galası",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · 31 Aralık 2026 Perşembe, 19:30'dan itibaren",
    "descriptionTpl": "Capodanno in Autodromo 2027, Büyük Yılbaşı Galası'nın ikinci edisyonu, Milano'ya yaklaşık 15 km uzaklıktaki Monza Parkı içinde, Autodromo Nazionale Monza'nın Hospitality Building'inde, 31 Aralık 2026 Perşembe günü. Birinci katta 19:30'dan itibaren masaya servis edilen Büyük Gala Yemeği ve gösteri; ikinci katta 23:00'ten itibaren kadeh kaldırma, kapalı alanda gece yarısı geri sayımı ve iki sahnede Nuel b2b Trevor, Andrea Scaranna ve Twenty Six ile 04:00'e kadar parti, organizasyon Pictura × GetBusy. Panoramik pencerelerden Midnight Club araçlarıyla birlikte start gridi görünür. Kişi başı üç seçenek: {PRICES}.{EB} Her biletle iki kata da girilir. nightlifemilan.com üzerinden kartla ödeme (+20% Concierge Hizmeti ve Transaction Fees, Klarna, Scalapay, Affirm ve Clearpay geçerli), ayrıca WhatsApp +39 351 912 7047 üzerinden ödeme bağlantısıyla da yapılabilir. Şişe servisli masalar ve lounge alanları talep üzerine.",
    "musicAndFormat": "Gösterili Büyük Gala Yemeği, ardından iki sahnede parti · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · organizasyon Pictura × GetBusy",
    "dressCode": "Şık · girişte seçim · yalnızca 18 yaş üstü (18+)",
    "sourceBasis": "Program, menü, line-up ve fiyatlar, Capodanno in Autodromo 2027 organizasyonunun resmi etkinlik sayfasından alınmıştır (Aralık 2026).",
    "tiers": [
      {
        "label": "Gösterili Büyük Gala Yemeği ve Parti",
        "short": "Gala Yemeği ve Parti",
        "details": "19:30'dan itibaren birinci katta: masaya servis edilen gösterili gala yemeği, sade ve gazlı su, kahve, iki misafire bir şişe şarap ve bir içecek. Gece yarısı mercimek ve cotechino, ardından ikinci katta parti."
      },
      {
        "label": "Yılbaşı Kadehi ve Parti",
        "short": "Kadeh ve Parti",
        "details": "23:00'ten itibaren ikinci katta: bir içecek, bir flüt köpüklü şarap, panettone, gece yarısı mercimek ve cotechino, kapalı alanda geri sayım ve gece sonuna kadar parti."
      },
      {
        "label": "Bir İçecekli Yılbaşı Partisi",
        "short": "İçecekli Parti",
        "details": "00:30'dan itibaren: konuk DJ'ler ve performanslarla iki sahnede parti girişi, bir içecek dahil."
      }
    ],
    "priceTpl": "kişi başı {n} €",
    "amountTpl": "{n} €",
    "ebTpl": "erken rezervasyon (early bird) 12 Aralık'a kadar, sonrasında {n} €",
    "ebNote": " Early bird fiyatları 12 Aralık 2026 saat 23:59'a kadar geçerlidir; 13 Aralık'tan itibaren {P1}, {P2} ve {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, birinci ve ikinci kat · Via Santa Maria delle Selve 17, 20853 Biassono (MB), Monza Parkı içinde",
      "31 Aralık 2026 Perşembe · yemek 19:30'dan, kadeh kaldırma 23:00'ten, parti 00:30 ile 04:00 arası",
      "Pencerelerden Midnight Club araçlarıyla birlikte start gridi manzarası (sergi 18:00 ile 23:00 arası)",
      "Line-up: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · organizasyon Pictura × GetBusy",
      "{PRICES} · kartla ödeme (+20%) veya WhatsApp +39 351 912 7047 üzerinden bağlantıyla"
    ],
    "scheduleHeading": "31 Aralık programı · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Kapılar açılır: Midnight Club araçlarının start gridinde sergisi (23:00'e kadar)"
      },
      {
        "time": "19:30",
        "label": "Birinci kat: masaya servis edilen, gösterili Büyük Gala Yemeği"
      },
      {
        "time": "22:00",
        "label": "DJ seti: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "İkinci kat: bir içecek, bir flüt köpüklü şarap ve panettone ile kadeh kaldırma"
      },
      {
        "time": "00:00",
        "label": "Kapalı alanda gece yarısı geri sayımı, mercimek ve cotechino"
      },
      {
        "time": "00:30",
        "label": "İki sahnede parti: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six, 04:00'e kadar"
      },
      {
        "time": "04:30",
        "label": "Etkinliğin sonu"
      }
    ],
    "conditionsHeading": "Rezervasyon ve ödeme · Capodanno in Autodromo 2027",
    "conditions": [
      "Yerler yalnızca nightlifemilan.com üzerinden kartla ödeme (+20% Concierge Hizmeti ve Transaction Fees, Klarna, Scalapay, Affirm ve Clearpay geçerli) veya Concierge'in WhatsApp +39 351 912 7047 üzerinden gönderdiği ödeme bağlantısıyla onaylanır.",
      "Bilet kişiye özeldir ve e-posta ya da SMS ile gelir: girişte akıllı telefondan gösterilir. Yalnızca 18 yaş üstü, şık kıyafet kuralı ve girişte seçim uygulanır.",
      "Vejetaryen, glutensiz ve laktozsuz menü mevcuttur: alerji ve intolerans durumlarınızı geceden önce bize yazın, biz organizasyona iletelim.",
      "İkinci katta şişe servisli masalar ve lounge alanları, WhatsApp +39 351 912 7047 üzerinden talep üzerine. Hospitality Building'e birkaç adım mesafede iç otopark (yerinde 10 €). Monza Parkı'nda havai fişek ve kıvılcımlı patlayıcılar yasaktır."
    ],
    "menusHeading": "Büyük Gala Yemeği menüsü · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Masaya servis edilen Büyük Gala Yemeği",
      "courses": [
        {
          "course": "Başlangıç",
          "dish": "Kızartılmış jumbo karides salatası, bezelye ve avokado guakamole, çıtır karışık yeşillikler, konfit çeri domates ve fesleğen damlaları"
        },
        {
          "course": "Birinci yemek",
          "dish": "Carnaroli riserva San Massimo pirinçli risotto, crusco biber ve füme burrata, kapari ve yeşil zeytin tapenade"
        },
        {
          "course": "Birinci yemek",
          "dish": "Karides carbonaralı calamarata, tuzlu antep fıstığı ve çıtır 'nduja"
        },
        {
          "course": "Ana yemek",
          "dish": "Düşük ısıda pişirilmiş yumuşacık İrlanda dana eti, Refosco redüksiyonu ve sütlü patates tortino"
        },
        {
          "course": "Tatlı",
          "dish": "El yapımı panettone'den yumuşak tortino, limoncello kokulu mascarpone kreması"
        },
        {
          "course": "Gece yarısı",
          "dish": "Mercimek ve cotechino"
        }
      ],
      "beverages": "Sade ve gazlı su, espresso, iki misafire bir şişe şarap"
    },
    "faqs": [
      {
        "q": "Autodromo 2027 Monza yılbaşı gecesi ne kadar?",
        "a": "Kişi başı üç seçenek: {PRICES}.{EB} Kartla ödemede Concierge Hizmeti ve Transaction Fees (20%) eklenir; WhatsApp +39 351 912 7047 üzerinden gönderilen ödeme bağlantıları için de aynısı geçerlidir. Masalar ve lounge alanları talep üzerine."
      },
      {
        "q": "Nerede yapılıyor ve oraya nasıl gidilir?",
        "a": "Autodromo Nazionale Monza'nın Hospitality Building'inde, Via Santa Maria delle Selve 17, 20853 Biassono (MB), Monza Parkı içinde, Milano'nun yaklaşık 15 km kuzeyinde. Giriş Biassono tarafındaki Porta Santa Maria delle Selve'den yapılır; iç otopark birkaç adım mesafededir (yerinde 10 €)."
      },
      {
        "q": "Parti biletiyle yemek katına da çıkabilir miyim?",
        "a": "Evet: her biletle iki kata da girilir ve katlar arasında serbestçe dolaşılır. Servisli yemek birinci katta 19:30'da, kadeh kaldırma ve parti ikinci katta."
      },
      {
        "q": "Kimler çalıyor ve saat kaça kadar?",
        "a": "22:00'de Nuel b2b Trevor, 00:30'dan itibaren Andrea Scaranna ve 02:00 ile 04:00 arasında Twenty Six, iki sahnede performanslarla; parti organizasyonu Pictura × GetBusy'ye ait. Etkinlik 04:30'da sona erer."
      },
      {
        "q": "Büyük Gala Yemeği'nde ne yenir?",
        "a": "Masaya servis edilen beş aşama: kızartılmış jumbo karides salatası, crusco biber ve füme burrata ile Carnaroli risotto, karides carbonaralı calamarata, Refosco redüksiyonlu yumuşacık İrlanda dana eti ve mascarpone kremalı panettone tortino. Gece yarısı mercimek ve cotechino. Vejetaryen, glutensiz ve laktozsuz menü mevcuttur."
      },
      {
        "q": "Kıyafet kuralı var mı? Nerede konaklanabilir?",
        "a": "Şık kıyafet kuralı, yalnızca 18 yaş üstü, girişte seçim. Yakında konaklamak için: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) ve AS Hotel Monza (viale Lombardia 76), hepsi Monza'da."
      }
    ],
    "shots": [
      "Autodromo Nazionale Monza Hospitality Building'inde masaya servis edilen Büyük Gala Yemeği",
      "Monza start gridi manzarasıyla gece yarısı kadeh kaldırma",
      "Autodromo Nazionale Monza'da iki sahnede yılbaşı partisi",
      "Start gridinde Midnight Club araçlarının önünde şık kış kıyafetli misafirler"
    ]
  },
  "zh": {
    "title": "跨年夜 Autodromo 2027 蒙扎 · Autodromo Nazionale Monza 跨年盛典晚会",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · 2026年12月31日(星期四),19:30 起",
    "descriptionTpl": "Capodanno in Autodromo 2027,跨年盛典晚会第二届,将于2026年12月31日(星期四)在 Autodromo Nazionale Monza 的 Hospitality Building 举行,地处蒙扎公园内,距米兰约15公里。一楼19:30起为桌边服务的跨年盛宴晚餐并配有演出;二楼23:00起举杯庆祝、室内午夜倒数,并在两个舞台上由 Nuel b2b Trevor、Andrea Scaranna 和 Twenty Six 带来直至04:00的派对,由 Pictura × GetBusy 策划。透过落地窗可俯瞰发车区,Midnight Club 的车辆停列其间。每人三种方案:{PRICES}.{EB} 持任意门票均可进入两个楼层。可在 nightlifemilan.com 刷卡支付(另加20%礼宾服务费及交易手续费,支持 Klarna、Scalapay、Affirm 和 Clearpay),也可通过 WhatsApp +39 351 912 7047 获取付款链接支付。餐桌与沙发区含酒水瓶装服务,可按需预订。",
    "musicAndFormat": "盛宴晚餐配演出,随后两个舞台派对 · Nuel b2b Trevor、Andrea Scaranna、Twenty Six · 由 Pictura × GetBusy 策划",
    "dressCode": "着装优雅 · 入场筛选 · 仅限成年人(18+)",
    "sourceBasis": "节目、菜单、阵容与价格均来自 Capodanno in Autodromo 2027 主办方的官方活动页面(2026年12月)。",
    "tiers": [
      {
        "label": "盛宴晚餐配演出及派对",
        "short": "盛宴晚餐及派对",
        "details": "19:30起在一楼:桌边服务的跨年盛宴晚餐并配演出,含静止水与气泡水、咖啡、每两位宾客一瓶葡萄酒,以及一杯饮品。午夜供应扁豆和 cotechino,随后前往二楼参加派对。"
      },
      {
        "label": "跨年举杯及派对",
        "short": "举杯及派对",
        "details": "23:00起在二楼:一杯饮品、一杯起泡酒、panettone,午夜供应扁豆和 cotechino,室内倒数,派对持续至结束。"
      },
      {
        "label": "跨年派对含一杯饮品",
        "short": "派对含饮品",
        "details": "00:30起:进入派对,两个舞台由特邀 DJ 和表演者带来精彩演出,含一杯饮品。"
      }
    ],
    "priceTpl": "每人 {n} 欧元",
    "amountTpl": "{n} 欧元",
    "ebTpl": "早鸟价至12月12日,之后 {n} 欧元",
    "ebNote": " 早鸟价截止至2026年12月12日23:59;12月13日起 {P1}、{P2} 和 {P3}。",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building,一楼和二楼 · Via Santa Maria delle Selve 17, 20853 Biassono (MB),位于蒙扎公园内",
      "2026年12月31日(星期四) · 晚餐19:30起,举杯23:00起,派对00:30至04:00",
      "透过落地窗俯瞰发车区与 Midnight Club 车辆(展出时间18:00至23:00)",
      "阵容:Nuel b2b Trevor、Andrea Scaranna、Twenty Six · 派对由 Pictura × GetBusy 策划",
      "{PRICES} · 刷卡支付(+20%)或通过 WhatsApp +39 351 912 7047 获取链接支付"
    ],
    "scheduleHeading": "12月31日节目安排 · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "开门入场:Midnight Club 车辆在发车区展出(至23:00)"
      },
      {
        "time": "19:30",
        "label": "一楼:桌边服务的跨年盛宴晚餐,配演出"
      },
      {
        "time": "22:00",
        "label": "DJ 表演:Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "二楼:举杯庆祝,含一杯饮品、一杯起泡酒和 panettone"
      },
      {
        "time": "00:00",
        "label": "室内午夜倒数,扁豆和 cotechino"
      },
      {
        "time": "00:30",
        "label": "两个舞台派对:Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six 演出至04:00"
      },
      {
        "time": "04:30",
        "label": "活动结束"
      }
    ],
    "conditionsHeading": "预订与支付 · Capodanno in Autodromo 2027",
    "conditions": [
      "座位仅在 nightlifemilan.com 刷卡支付(另加20%礼宾服务费及交易手续费,支持 Klarna、Scalapay、Affirm 和 Clearpay)后,或通过 WhatsApp +39 351 912 7047 使用礼宾专员发送的付款链接支付后方可确认。",
      "门票为实名制,将通过电子邮件或短信发送:入场时出示手机上的电子票即可。仅限成年人,着装优雅,入场时设有筛选。",
      "提供素食、无麸质和无乳糖菜单:请在活动前将过敏和不耐受情况告知我们,我们会转达给主办方。",
      "二楼餐桌与沙发区含酒水瓶装服务,可通过 WhatsApp +39 351 912 7047 按需预订。园内停车场距 Hospitality Building 仅几步之遥(现场收费10欧元)。蒙扎公园内禁止燃放烟花和爆竹。"
    ],
    "menusHeading": "盛宴晚餐菜单 · Capodanno in Autodromo 2027",
    "menu": {
      "title": "桌边服务的跨年盛宴晚餐",
      "courses": [
        {
          "course": "前菜",
          "dish": "香煎大虾沙拉,豌豆牛油果鳄梨酱,脆嫩混合生菜,油封小番茄与罗勒露"
        },
        {
          "course": "第一道主食",
          "dish": "San Massimo 珍藏 Carnaroli 米烩饭,crusco 辣椒与烟熏 burrata,刺山柑与青橄榄酱"
        },
        {
          "course": "第一道主食",
          "dish": "鲜虾卡邦尼 calamarata 面,咸味开心果与酥脆 'nduja"
        },
        {
          "course": "主菜",
          "dish": "低温烹制的嫩滑爱尔兰牛肉,Refosco 红酒浓缩汁与牛奶土豆小挞"
        },
        {
          "course": "甜点",
          "dish": "手工 panettone 软心小挞,带 limoncello 香气的 mascarpone 奶油"
        },
        {
          "course": "午夜",
          "dish": "扁豆和 cotechino"
        }
      ],
      "beverages": "静止水与气泡水,浓缩咖啡,每两位宾客一瓶葡萄酒"
    },
    "faqs": [
      {
        "q": "蒙扎 Autodromo 2027 跨年夜的价格是多少?",
        "a": "每人三种方案:{PRICES}.{EB} 刷卡结账时需另加礼宾服务费及交易手续费(20%);通过 WhatsApp +39 351 912 7047 获取的付款链接同样适用。餐桌与沙发区可按需预订。"
      },
      {
        "q": "活动在哪里举行,怎么去?",
        "a": "活动在 Autodromo Nazionale Monza 的 Hospitality Building 举行,地址为 Via Santa Maria delle Selve 17, 20853 Biassono (MB),位于蒙扎公园内,距米兰以北约15公里。请从 Biassono 一侧的 Porta Santa Maria delle Selve 入园;园内停车场仅几步之遥(现场收费10欧元)。"
      },
      {
        "q": "持派对门票可以上到晚餐楼层吗?",
        "a": "可以:持任意门票均可进入两个楼层,并可自由往来。桌边服务的晚餐在一楼,19:30开始;举杯和派对在二楼。"
      },
      {
        "q": "谁来演出,到几点结束?",
        "a": "22:00 Nuel b2b Trevor,00:30起 Andrea Scaranna,02:00至04:00 Twenty Six,两个舞台均有表演者助阵;派对由 Pictura × GetBusy 策划。活动于04:30结束。"
      },
      {
        "q": "盛宴晚餐有什么菜?",
        "a": "桌边服务的五道菜:香煎大虾沙拉、crusco 辣椒与烟熏 burrata Carnaroli 米烩饭、鲜虾卡邦尼 calamarata 面、Refosco 红酒汁嫩滑爱尔兰牛肉,以及配 mascarpone 奶油的 panettone 小挞。午夜供应扁豆和 cotechino。提供素食、无麸质和无乳糖菜单。"
      },
      {
        "q": "有着装要求吗?可以住在哪里?",
        "a": "着装优雅,仅限成年人,入场时设有筛选。附近住宿:Hotel de la Ville(viale Regina Margherita di Savoia 15)、Helios Hotel(viale Elvezia 4)和 AS Hotel Monza(viale Lombardia 76),均位于蒙扎。"
      }
    ],
    "shots": [
      "Autodromo Nazionale Monza 的 Hospitality Building 内桌边服务的跨年盛宴晚餐",
      "俯瞰蒙扎发车区的午夜举杯",
      "Autodromo Nazionale Monza 两个舞台的跨年派对",
      "身着优雅冬装的宾客站在发车区的 Midnight Club 车辆前"
    ]
  },
  "ar": {
    "title": "ليلة رأس السنة في Autodromo 2027 في Monza · حفل رأس السنة الكبير في Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · الخميس 31 ديسمبر 2026، من الساعة 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027، النسخة الثانية من حفل رأس السنة الكبير، في Hospitality Building داخل Autodromo Nazionale Monza، في حديقة Monza على بعد نحو 15 كم من ميلانو، يوم الخميس 31 ديسمبر 2026. في الطابق الأول من الساعة 19:30 عشاء غالا فاخر يُقدَّم على الطاولة مع عرض فني؛ وفي الطابق الثاني من الساعة 23:00 نخب رأس السنة، والعدّ التنازلي لمنتصف الليل في أجواء داخلية، وحفلة حتى الساعة 04:00 مع Nuel b2b Trevor وAndrea Scaranna وTwenty Six على مسرحين، بتنظيم Pictura × GetBusy. من النوافذ الزجاجية تُطلّ على خط الانطلاق وسيارات Midnight Club. ثلاث باقات للشخص الواحد: {PRICES}.{EB} تتيح لك أي تذكرة دخول الطابقين. الدفع بالبطاقة على nightlifemilan.com (+20% رسوم خدمة الكونسيرج والمعاملات، مع إمكانية الدفع عبر Klarna وScalapay وAffirm وClearpay)، وكذلك عبر رابط دفع على واتساب +39 351 912 7047. الطاولات والصالونات مع خدمة الزجاجات عند الطلب.",
    "musicAndFormat": "عشاء غالا مع عرض فني، ثم حفلة على مسرحين · Nuel b2b Trevor وAndrea Scaranna وTwenty Six · بتنظيم Pictura × GetBusy",
    "dressCode": "أنيق · انتقاء عند الدخول · للبالغين فقط (+18)",
    "sourceBasis": "البرنامج والقائمة وأسماء الفنانين والأسعار من صفحة الفعالية الرسمية لمنظمي Capodanno in Autodromo 2027 (ديسمبر 2026).",
    "tiers": [
      {
        "label": "عشاء الغالا مع عرض فني وحفلة",
        "short": "عشاء الغالا والحفلة",
        "details": "من الساعة 19:30 في الطابق الأول: عشاء غالا يُقدَّم على الطاولة مع عرض فني، وماء عادي وفوّار، وقهوة، وزجاجة نبيذ لكل ضيفين، ومشروب واحد. عند منتصف الليل العدس مع الكوتيكينو، ثم الحفلة في الطابق الثاني."
      },
      {
        "label": "نخب رأس السنة والحفلة",
        "short": "النخب والحفلة",
        "details": "من الساعة 23:00 في الطابق الثاني: مشروب واحد، وكأس من النبيذ الفوّار، وبانيتوني، والعدس مع الكوتيكينو عند منتصف الليل، وعدّ تنازلي في الداخل، وحفلة حتى نهاية السهرة."
      },
      {
        "label": "حفلة رأس السنة مع مشروب واحد",
        "short": "حفلة مع مشروب",
        "details": "من الساعة 00:30: دخول الحفلة مع دي جي ضيف وفنانين على مسرحين ومشروب واحد مشمول."
      }
    ],
    "priceTpl": "{n} يورو للشخص الواحد",
    "amountTpl": "{n} يورو",
    "ebTpl": "الحجز المبكر حتى 12 ديسمبر، ثم {n} يورو",
    "ebNote": " أسعار الحجز المبكر سارية حتى 12 ديسمبر 2026 الساعة 23:59؛ ابتداءً من 13 ديسمبر {P1} و{P2} و{P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building، الطابقان الأول والثاني · Via Santa Maria delle Selve 17, 20853 Biassono (MB)، داخل حديقة Monza",
      "الخميس 31 ديسمبر 2026 · العشاء من 19:30، والنخب من 23:00، والحفلة من 00:30 حتى 04:00",
      "إطلالة من النوافذ الزجاجية على خط الانطلاق وسيارات Midnight Club (معروضة من 18:00 حتى 23:00)",
      "الفنانون: Nuel b2b Trevor وAndrea Scaranna وTwenty Six · الحفلة بتنظيم Pictura × GetBusy",
      "{PRICES} · الدفع بالبطاقة (+20%) أو عبر رابط على واتساب +39 351 912 7047"
    ],
    "scheduleHeading": "برنامج 31 ديسمبر · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "فتح الأبواب: عرض سيارات Midnight Club على خط الانطلاق (حتى 23:00)"
      },
      {
        "time": "19:30",
        "label": "الطابق الأول: عشاء غالا فاخر يُقدَّم على الطاولة مع عرض فني"
      },
      {
        "time": "22:00",
        "label": "عرض دي جي: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "الطابق الثاني: نخب مع مشروب وكأس من النبيذ الفوّار وبانيتوني"
      },
      {
        "time": "00:00",
        "label": "العدّ التنازلي لمنتصف الليل في الداخل، والعدس مع الكوتيكينو"
      },
      {
        "time": "00:30",
        "label": "حفلة على مسرحين: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six حتى الساعة 04:00"
      },
      {
        "time": "04:30",
        "label": "نهاية الفعالية"
      }
    ],
    "conditionsHeading": "الحجز والدفع · Capodanno in Autodromo 2027",
    "conditions": [
      "لا يتم تأكيد الأماكن إلا بالدفع بالبطاقة على nightlifemilan.com (+20% رسوم خدمة الكونسيرج والمعاملات، مع إمكانية الدفع عبر Klarna وScalapay وAffirm وClearpay) أو عبر رابط الدفع الذي يرسله الكونسيرج على واتساب +39 351 912 7047.",
      "التذكرة باسم صاحبها وتصلك عبر البريد الإلكتروني أو رسالة نصية: تُعرض من الهاتف الذكي عند المدخل. للبالغين فقط، مع قواعد لباس أنيقة وانتقاء عند الدخول.",
      "تتوفر قوائم نباتية وخالية من الغلوتين وخالية من اللاكتوز: أرسل لنا الحساسية وعدم التحمل الغذائي قبل الأمسية ونحن نوصلها إلى المنظمين.",
      "الطاولات والصالونات مع خدمة الزجاجات في الطابق الثاني عند الطلب عبر واتساب +39 351 912 7047. موقف سيارات داخلي على بعد خطوات من Hospitality Building (10 يورو في الموقع). يُمنع إطلاق الألعاب النارية والمفرقعات في حديقة Monza."
    ],
    "menusHeading": "قائمة عشاء الغالا · Capodanno in Autodromo 2027",
    "menu": {
      "title": "عشاء غالا فاخر يُقدَّم على الطاولة",
      "courses": [
        {
          "course": "مقبلات",
          "dish": "سلطة جمبري كبير مشوي بسرعة، مع غواكامولي البازلاء والأفوكادو، وخضار ورقية مقرمشة، وطماطم كرزية كونفي، وقطرات من الريحان"
        },
        {
          "course": "طبق أول",
          "dish": "ريزوتو كارنارولي ريزيرفا سان ماسيمو مع فلفل كروسكو وجبنة بوراتا مدخنة، وتابيناد الكبر والزيتون الأخضر"
        },
        {
          "course": "طبق أول",
          "dish": "معكرونة calamarata بكاربونارا الجمبري، مع فستق مملّح وقرمشة 'nduja"
        },
        {
          "course": "طبق رئيسي",
          "dish": "لحم بقر أيرلندي طري مطهو ببطء على حرارة منخفضة، مع صلصة مختزلة من نبيذ Refosco وتورتينو بطاطس بالحليب"
        },
        {
          "course": "حلوى",
          "dish": "تورتينو طري من بانيتوني حرفي، مع كريمة ماسكاربوني بنكهة ليمونتشيلّو"
        },
        {
          "course": "عند منتصف الليل",
          "dish": "العدس مع الكوتيكينو"
        }
      ],
      "beverages": "ماء عادي وفوّار، وقهوة إسبريسو، وزجاجة نبيذ لكل ضيفين"
    },
    "faqs": [
      {
        "q": "كم تبلغ تكلفة ليلة رأس السنة في Autodromo 2027 في Monza؟",
        "a": "ثلاث باقات للشخص الواحد: {PRICES}.{EB} عند الدفع بالبطاقة تُضاف رسوم خدمة الكونسيرج والمعاملات (20%)، وينطبق الأمر نفسه على روابط الدفع عبر واتساب +39 351 912 7047. الطاولات والصالونات عند الطلب."
      },
      {
        "q": "أين تُقام الفعالية وكيف أصل إليها؟",
        "a": "في Hospitality Building داخل Autodromo Nazionale Monza، Via Santa Maria delle Selve 17, 20853 Biassono (MB)، في حديقة Monza، على بعد نحو 15 كم شمال ميلانو. يكون الدخول من Porta Santa Maria delle Selve في جهة Biassono؛ وموقف السيارات الداخلي على بعد خطوات (10 يورو في الموقع)."
      },
      {
        "q": "هل أستطيع بتذكرة الحفلة الصعود أيضًا إلى طابق العشاء؟",
        "a": "نعم: أي تذكرة تتيح لك دخول الطابقين والتنقل بينهما بحرية. العشاء المقدَّم على الطاولة في الطابق الأول من الساعة 19:30، والنخب والحفلة في الطابق الثاني."
      },
      {
        "q": "من سيحيي الحفلة وحتى أي ساعة؟",
        "a": "Nuel b2b Trevor عند الساعة 22:00، وAndrea Scaranna من 00:30، وTwenty Six من 02:00 حتى 04:00، مع فنانين على مسرحين؛ والحفلة بتنظيم Pictura × GetBusy. تنتهي الفعالية في الساعة 04:30."
      },
      {
        "q": "ماذا يتضمن عشاء الغالا؟",
        "a": "خمس محطات تُقدَّم على الطاولة: سلطة جمبري كبير مشوي بسرعة، وريزوتو كارنارولي مع فلفل كروسكو وبوراتا مدخنة، وcalamarata بكاربونارا الجمبري، ولحم بقر أيرلندي طري بصلصة Refosco، وتورتينو بانيتوني مع كريمة ماسكاربوني. وعند منتصف الليل العدس مع الكوتيكينو. تتوفر قوائم نباتية وخالية من الغلوتين وخالية من اللاكتوز."
      },
      {
        "q": "هل هناك قواعد للباس؟ وأين يمكن المبيت؟",
        "a": "قواعد لباس أنيقة، للبالغين فقط، مع انتقاء عند الدخول. للإقامة بالقرب: Hotel de la Ville (viale Regina Margherita di Savoia 15) وHelios Hotel (viale Elvezia 4) وAS Hotel Monza (viale Lombardia 76)، وكلها في Monza."
      }
    ],
    "shots": [
      "عشاء غالا فاخر يُقدَّم على الطاولة في Hospitality Building داخل Autodromo Nazionale Monza",
      "نخب منتصف الليل مع إطلالة على خط الانطلاق في Monza",
      "حفلة رأس السنة على مسرحين في Autodromo Nazionale Monza",
      "ضيوف بأزياء شتوية أنيقة أمام سيارات Midnight Club على خط الانطلاق"
    ]
  },
  "bg": {
    "title": "Нова година в Autodromo 2027 в Monza · Голямо новогодишно гала в Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · четвъртък, 31 декември 2026 г., от 19:30 ч.",
    "descriptionTpl": "Capodanno in Autodromo 2027, второто издание на Голямото новогодишно гала, в Hospitality Building на Autodromo Nazionale Monza, в парка Monza, на около 15 км от Милано, в четвъртък, 31 декември 2026 г. На първия етаж от 19:30 ч. гала вечеря със сервиране на масата и шоу програма; на втория етаж от 23:00 ч. наздравица, посрещане на полунощ на закрито и парти до 04:00 ч. с Nuel b2b Trevor, Andrea Scaranna и Twenty Six на две сцени, в организация на Pictura × GetBusy. От панорамните прозорци се открива гледка към стартовата права с автомобилите на Midnight Club. Три пакета на човек: {PRICES}.{EB} С всеки билет имате достъп до двата етажа. Плащане с карта на nightlifemilan.com (+20% Concierge услуга и такси за транзакции, налични са Klarna, Scalapay, Affirm и Clearpay), както и чрез линк за плащане в WhatsApp +39 351 912 7047. Маси и салони с бутилкова услуга по заявка.",
    "musicAndFormat": "Гала вечеря с шоу, след това парти на две сцени · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · в организация на Pictura × GetBusy",
    "dressCode": "Елегантно облекло · селекция на входа · само за пълнолетни (18+)",
    "sourceBasis": "Програма, меню, изпълнители и цени от официалната страница на събитието от организаторите на Capodanno in Autodromo 2027 (декември 2026 г.).",
    "tiers": [
      {
        "label": "Гала вечеря с шоу и парти",
        "short": "Гала вечеря и парти",
        "details": "От 19:30 ч. на първия етаж: гала вечеря със сервиране на масата и шоу, натурална и газирана вода, кафе, една бутилка вино на двама гости и една напитка. В полунощ леща и котекино, след това парти на втория етаж."
      },
      {
        "label": "Новогодишна наздравица и парти",
        "short": "Наздравица и парти",
        "details": "От 23:00 ч. на втория етаж: една напитка, чаша пенливо вино, панетоне, леща и котекино в полунощ, обратно броене на закрито и парти до края на нощта."
      },
      {
        "label": "Новогодишно парти с една напитка",
        "short": "Парти с напитка",
        "details": "От 00:30 ч.: вход за партито с гост диджеи и изпълнители на две сцени и една включена напитка."
      }
    ],
    "priceTpl": "{n} € на човек",
    "amountTpl": "{n} €",
    "ebTpl": "ранна резервация до 12 декември, след това {n} €",
    "ebNote": " Цени за ранна резервация до 12 декември 2026 г. включително до 23:59 ч.; от 13 декември {P1}, {P2} и {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, първи и втори етаж · Via Santa Maria delle Selve 17, 20853 Biassono (MB), в парка Monza",
      "Четвъртък, 31 декември 2026 г. · вечеря от 19:30 ч., наздравица от 23:00 ч., парти от 00:30 до 04:00 ч.",
      "Гледка от прозорците към стартовата права с автомобилите на Midnight Club (изложени от 18:00 до 23:00 ч.)",
      "Изпълнители: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · парти в организация на Pictura × GetBusy",
      "{PRICES} · плащане с карта (+20%) или чрез линк в WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Програма за 31 декември · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Отваряне на портите: изложба на автомобилите на Midnight Club на стартовата права (до 23:00 ч.)"
      },
      {
        "time": "19:30",
        "label": "Първи етаж: гала вечеря със сервиране на масата и шоу"
      },
      {
        "time": "22:00",
        "label": "Диджей сет: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Втори етаж: наздравица с напитка, чаша пенливо вино и панетоне"
      },
      {
        "time": "00:00",
        "label": "Обратно броене за полунощ на закрито, леща и котекино"
      },
      {
        "time": "00:30",
        "label": "Парти на две сцени: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six до 04:00 ч."
      },
      {
        "time": "04:30",
        "label": "Край на събитието"
      }
    ],
    "conditionsHeading": "Резервация и плащане · Capodanno in Autodromo 2027",
    "conditions": [
      "Местата се потвърждават само с плащане с карта на nightlifemilan.com (+20% Concierge услуга и такси за транзакции, налични са Klarna, Scalapay, Affirm и Clearpay) или чрез линка за плащане от Concierge в WhatsApp +39 351 912 7047.",
      "Билетът е именен и пристига по имейл или SMS: показва се от смартфона на входа. Само за пълнолетни, елегантен дрескод и селекция на входа.",
      "Налични са вегетарианско меню, меню без глутен и без лактоза: пишете ни за алергии и непоносимости преди вечерта и ние ще ги предадем на организаторите.",
      "Маси и салони с бутилкова услуга на втория етаж по заявка в WhatsApp +39 351 912 7047. Вътрешен паркинг на няколко крачки от Hospitality Building (10 € на място). В парка Monza са забранени фойерверки и петарди."
    ],
    "menusHeading": "Меню на гала вечерята · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Гала вечеря със сервиране на масата",
      "courses": [
        {
          "course": "Предястие",
          "dish": "Салата с запечени скариди, гуакамоле от грах и авокадо, хрускава микс салата, конфитирани чери домати и капки босилек"
        },
        {
          "course": "Първо ястие",
          "dish": "Ризото Carnaroli резерва San Massimo с чушка peperone crusco и пушена burrata, тапенада от каперси и зелени маслини"
        },
        {
          "course": "Първо ястие",
          "dish": "Calamarata с карбонара от скариди, солени шамфъстъци и хрупкава 'nduja"
        },
        {
          "course": "Основно ястие",
          "dish": "Нежно ирландско говеждо, приготвено на ниска температура, с редукция от Refosco и картофено тортино с мляко"
        },
        {
          "course": "Десерт",
          "dish": "Меко тортино от занаятчийско панетоне с крем от mascarpone с аромат на limoncello"
        },
        {
          "course": "В полунощ",
          "dish": "Леща и котекино"
        }
      ],
      "beverages": "Натурална и газирана вода, еспресо, една бутилка вино на двама гости"
    },
    "faqs": [
      {
        "q": "Колко струва Новата година в Autodromo 2027 в Monza?",
        "a": "Три пакета на човек: {PRICES}.{EB} При плащане с карта се добавя Concierge услугата и таксите за транзакции (20%); същото важи и за линковете за плащане в WhatsApp +39 351 912 7047. Маси и салони по заявка."
      },
      {
        "q": "Къде се провежда и как се стига дотам?",
        "a": "В Hospitality Building на Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), в парка Monza, на около 15 км северно от Милано. Входът е през Porta Santa Maria delle Selve, откъм Biassono; вътрешният паркинг е на няколко крачки (10 € на място)."
      },
      {
        "q": "Мога ли с билет за партито да се кача и на етажа с вечерята?",
        "a": "Да: с всеки билет имате достъп до двата етажа и се движите свободно между тях. Сервираната вечеря е на първия етаж от 19:30 ч., наздравицата и партито са на втория етаж."
      },
      {
        "q": "Кой свири и до колко часа?",
        "a": "Nuel b2b Trevor в 22:00 ч., Andrea Scaranna от 00:30 ч. и Twenty Six от 02:00 до 04:00 ч., с изпълнители на две сцени; партито е в организация на Pictura × GetBusy. Събитието приключва в 04:30 ч."
      },
      {
        "q": "Какво включва гала вечерята?",
        "a": "Пет поднасяния на масата: салата с запечени скариди, ризото Carnaroli с чушка peperone crusco и пушена burrata, calamarata с карбонара от скариди, нежно ирландско говеждо с Refosco и тортино от панетоне с крем от mascarpone. В полунощ леща и котекино. Налични са вегетарианско меню, меню без глутен и без лактоза."
      },
      {
        "q": "Има ли дрескод? Къде може да се пренощува?",
        "a": "Елегантен дрескод, само за пълнолетни, селекция на входа. За пренощуване наблизо: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) и AS Hotel Monza (viale Lombardia 76), всички в Monza."
      }
    ],
    "shots": [
      "Гала вечеря със сервиране на масата в Hospitality Building на Autodromo Nazionale Monza",
      "Полунощна наздравица с гледка към стартовата права на Monza",
      "Новогодишно парти на две сцени в Autodromo Nazionale Monza",
      "Гости в елегантно зимно облекло пред автомобилите на Midnight Club на стартовата права"
    ]
  },
  "hr": {
    "title": "Doček Nove godine u Autodromo 2027, Monza · Veliki novogodišnji gala u Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · četvrtak, 31. prosinca 2026., od 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, drugo izdanje Velikog novogodišnjeg gala događanja, u Hospitality Buildingu na Autodromo Nazionale Monza, u parku Monza, oko 15 km od Milana, u četvrtak, 31. prosinca 2026. Na prvom katu od 19:30 svečana gala večera poslužena za stolom uz show program; na drugom katu od 23:00 zdravica, odbrojavanje do ponoći u zatvorenom i party do 04:00 uz Nuel b2b Trevor, Andrea Scaranna i Twenty Six na dvije pozornice, u organizaciji Pictura × GetBusy. Kroz staklene stijene pruža se pogled na startnu rešetku s automobilima Midnight Cluba. Tri paketa po osobi: {PRICES}.{EB} Svaka ulaznica vrijedi za oba kata. Plaćanje karticom na nightlifemilan.com (+20% Concierge usluga i naknade za transakcije, dostupni su Klarna, Scalapay, Affirm i Clearpay), također putem poveznice za plaćanje na WhatsAppu +39 351 912 7047. Stolovi i saloni s uslugom boca na upit.",
    "musicAndFormat": "Gala večera uz show program, zatim party na dvije pozornice · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · u organizaciji Pictura × GetBusy",
    "dressCode": "Elegantno · selekcija na ulazu · samo za punoljetne (18+)",
    "sourceBasis": "Program, jelovnik, line-up i cijene preuzeti sa službene stranice događaja organizatora Capodanno in Autodromo 2027 (prosinac 2026.).",
    "tiers": [
      {
        "label": "Gala večera sa showom i party",
        "short": "Gala večera i party",
        "details": "Od 19:30 na prvom katu: svečana gala večera poslužena za stolom uz show program, negazirana i gazirana voda, kava, boca vina na dvoje gostiju i jedno piće. U ponoć leća i cotechino, zatim party na drugom katu."
      },
      {
        "label": "Novogodišnja zdravica i party",
        "short": "Zdravica i party",
        "details": "Od 23:00 na drugom katu: jedno piće, čaša pjenušca, panettone, leća i cotechino u ponoć, odbrojavanje u zatvorenom i party do kraja večeri."
      },
      {
        "label": "Novogodišnji party s jednim pićem",
        "short": "Party s pićem",
        "details": "Od 00:30: ulaz na party s gostujućim DJ-evima i izvođačima na dvije pozornice te jedno piće u cijeni."
      }
    ],
    "priceTpl": "{n} € po osobi",
    "amountTpl": "{n} €",
    "ebTpl": "early bird do 12. prosinca, zatim {n} €",
    "ebNote": " Early bird cijene vrijede do 12. prosinca 2026. u 23:59; od 13. prosinca {P1}, {P2} i {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, prvi i drugi kat · Via Santa Maria delle Selve 17, 20853 Biassono (MB), u parku Monza",
      "Četvrtak, 31. prosinca 2026. · večera od 19:30, zdravica od 23:00, party od 00:30 do 04:00",
      "Pogled kroz staklene stijene na startnu rešetku s automobilima Midnight Cluba (izloženi od 18:00 do 23:00)",
      "Line-up: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · party u organizaciji Pictura × GetBusy",
      "{PRICES} · plaćanje karticom (+20%) ili poveznicom na WhatsAppu +39 351 912 7047"
    ],
    "scheduleHeading": "Program 31. prosinca · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Otvaranje vrata: izložba automobila Midnight Cluba na startnoj rešetci (do 23:00)"
      },
      {
        "time": "19:30",
        "label": "Prvi kat: svečana gala večera poslužena za stolom uz show program"
      },
      {
        "time": "22:00",
        "label": "DJ set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Drugi kat: zdravica s pićem, čašom pjenušca i panettoneom"
      },
      {
        "time": "00:00",
        "label": "Odbrojavanje do ponoći u zatvorenom, leća i cotechino"
      },
      {
        "time": "00:30",
        "label": "Party na dvije pozornice: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six do 04:00"
      },
      {
        "time": "04:30",
        "label": "Kraj događanja"
      }
    ],
    "conditionsHeading": "Rezervacija i plaćanje · Capodanno in Autodromo 2027",
    "conditions": [
      "Mjesta se potvrđuju samo plaćanjem karticom na nightlifemilan.com (+20% Concierge usluga i naknade za transakcije, dostupni su Klarna, Scalapay, Affirm i Clearpay) ili putem poveznice za plaćanje koju šalje Concierge na WhatsAppu +39 351 912 7047.",
      "Ulaznica je imenska i stiže e-poštom ili SMS-om: na ulazu se pokazuje na pametnom telefonu. Samo za punoljetne, elegantan dress code i selekcija na ulazu.",
      "Dostupni su vegetarijanski jelovnik te jelovnik bez glutena i bez laktoze: javite nam alergije i intolerancije prije večeri, a mi ćemo ih proslijediti organizatorima.",
      "Stolovi i saloni s uslugom boca na drugom katu na upit putem WhatsAppa +39 351 912 7047. Interni parking na nekoliko koraka od Hospitality Buildinga (10 € na licu mjesta). U parku Monza zabranjeni su vatromet i petarde."
    ],
    "menusHeading": "Jelovnik gala večere · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Svečana gala večera poslužena za stolom",
      "courses": [
        {
          "course": "Predjelo",
          "dish": "Salata od kratko ispečenih velikih kozica, guacamole od graška i avokada, hrskava miješana salata, confit cherry rajčice i kapi bosiljka"
        },
        {
          "course": "Prvo jelo",
          "dish": "Rižoto Carnaroli riserva San Massimo s papričicom crusco i dimljenom burratom, tapenada od kapara i zelenih maslina"
        },
        {
          "course": "Prvo jelo",
          "dish": "Calamarata s carbonarom od kozica, slani pistacij i hrskava 'nduja"
        },
        {
          "course": "Glavno jelo",
          "dish": "Nježna irska govedina pripremljena na niskoj temperaturi, redukcija od vina Refosco i tortino od krumpira s mlijekom"
        },
        {
          "course": "Desert",
          "dish": "Mekani tortino od domaćeg panettonea s kremom od mascarponea s notom limoncella"
        },
        {
          "course": "U ponoć",
          "dish": "Leća i cotechino"
        }
      ],
      "beverages": "Negazirana i gazirana voda, espresso, boca vina na dvoje gostiju"
    },
    "faqs": [
      {
        "q": "Koliko košta doček Nove godine u Autodromo 2027, Monza?",
        "a": "Tri paketa po osobi: {PRICES}.{EB} Pri plaćanju karticom dodaje se Concierge usluga i naknade za transakcije (20%); isto vrijedi i za poveznice za plaćanje na WhatsAppu +39 351 912 7047. Stolovi i saloni na upit."
      },
      {
        "q": "Gdje se održava i kako doći?",
        "a": "U Hospitality Buildingu na Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), unutar parka Monza, oko 15 km sjeverno od Milana. Ulazi se na Porta Santa Maria delle Selve, sa strane Biassona; interni parking je na nekoliko koraka (10 € na licu mjesta)."
      },
      {
        "q": "Mogu li s ulaznicom za party otići i na kat s večerom?",
        "a": "Da: svaka ulaznica vrijedi za oba kata i među njima se možete slobodno kretati. Poslužena večera je na prvom katu od 19:30, zdravica i party na drugom katu."
      },
      {
        "q": "Tko svira i do kada?",
        "a": "Nuel b2b Trevor u 22:00, Andrea Scaranna od 00:30 i Twenty Six od 02:00 do 04:00, uz izvođače na dvije pozornice; party je u organizaciji Pictura × GetBusy. Događanje završava u 04:30."
      },
      {
        "q": "Što se jede na gala večeri?",
        "a": "Pet slijedova posluženih za stolom: salata od kratko ispečenih velikih kozica, rižoto Carnaroli s papričicom crusco i dimljenom burratom, calamarata s carbonarom od kozica, nježna irska govedina s Refoscom i tortino od panettonea s kremom od mascarponea. U ponoć leća i cotechino. Dostupni su vegetarijanski jelovnik te jelovnik bez glutena i bez laktoze."
      },
      {
        "q": "Postoji li dress code? Gdje se može prenoćiti?",
        "a": "Elegantan dress code, samo za punoljetne, selekcija na ulazu. Za smještaj u blizini: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) i AS Hotel Monza (viale Lombardia 76), svi u Monzi."
      }
    ],
    "shots": [
      "Svečana gala večera poslužena za stolom u Hospitality Buildingu na Autodromo Nazionale Monza",
      "Ponoćna zdravica s pogledom na startnu rešetku u Monzi",
      "Novogodišnji party na dvije pozornice u Autodromo Nazionale Monza",
      "Gosti u elegantnoj zimskoj odjeći pred automobilima Midnight Cluba na startnoj rešetci"
    ]
  },
  "cs": {
    "title": "Silvestr v Autodromo 2027, Monza · Velká silvestrovská gala v Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · čtvrtek 31. prosince 2026, od 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, druhý ročník Velké silvestrovské gala, v Hospitality Building Autodromo Nazionale Monza, v parku Monza zhruba 15 km od Milána, ve čtvrtek 31. prosince 2026. V prvním patře od 19:30 slavnostní galavečeře servírovaná ke stolu s programem; ve druhém patře od 23:00 přípitek, odpočet půlnoci uvnitř a párty do 04:00 s Nuel b2b Trevor, Andrea Scaranna a Twenty Six na dvou stagích, pod taktovkou Pictura × GetBusy. Z prosklených oken je vidět na startovní rošt s vozy Midnight Club. Tři varianty na osobu: {PRICES}.{EB} S jakoukoli vstupenkou vstoupíte do obou pater. Platba kartou na nightlifemilan.com (+20 % Concierge služba a transakční poplatky, k dispozici Klarna, Scalapay, Affirm a Clearpay), také přes platební odkaz na WhatsAppu +39 351 912 7047. Stoly a salonky s bottle servisem na vyžádání.",
    "musicAndFormat": "Galavečeře s programem, poté párty na dvou stagích · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · pod taktovkou Pictura × GetBusy",
    "dressCode": "Elegantní · výběr u vstupu · pouze od 18 let",
    "sourceBasis": "Program, menu, line-up a ceny z oficiální stránky akce pořadatelů Capodanno in Autodromo 2027 (prosinec 2026).",
    "tiers": [
      {
        "label": "Galavečeře s programem a párty",
        "short": "Galavečeře a párty",
        "details": "Od 19:30 v prvním patře: slavnostní galavečeře servírovaná ke stolu s programem, neperlivá i perlivá voda, káva, láhev vína na dva hosty a jeden drink. O půlnoci čočka a cotechino, poté párty ve druhém patře."
      },
      {
        "label": "Silvestrovský přípitek a párty",
        "short": "Přípitek a párty",
        "details": "Od 23:00 ve druhém patře: jeden drink, sklenka sektu, panettone, o půlnoci čočka a cotechino, odpočet uvnitř a párty do konce večera."
      },
      {
        "label": "Silvestrovská párty s jedním drinkem",
        "short": "Párty s drinkem",
        "details": "Od 00:30: vstup na párty s hostujícími DJ a performery na dvou stagích a jeden drink v ceně."
      }
    ],
    "priceTpl": "{n} € za osobu",
    "amountTpl": "{n} €",
    "ebTpl": "early bird do 12. prosince, poté {n} €",
    "ebNote": " Ceny early bird platí do 12. prosince 2026 do 23:59; od 13. prosince {P1}, {P2} a {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, první a druhé patro · Via Santa Maria delle Selve 17, 20853 Biassono (MB), v parku Monza",
      "Čtvrtek 31. prosince 2026 · večeře od 19:30, přípitek od 23:00, párty od 00:30 do 04:00",
      "Výhled z oken na startovní rošt s vozy Midnight Club (vystavena od 18:00 do 23:00)",
      "Line-up: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · párty pod taktovkou Pictura × GetBusy",
      "{PRICES} · platba kartou (+20 %) nebo odkazem na WhatsAppu +39 351 912 7047"
    ],
    "scheduleHeading": "Program 31. prosince · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Otevření bran: výstava vozů Midnight Club na startovním roštu (do 23:00)"
      },
      {
        "time": "19:30",
        "label": "První patro: slavnostní galavečeře servírovaná ke stolu s programem"
      },
      {
        "time": "22:00",
        "label": "DJ set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Druhé patro: přípitek s drinkem, sklenkou sektu a panettone"
      },
      {
        "time": "00:00",
        "label": "Odpočet půlnoci uvnitř, čočka a cotechino"
      },
      {
        "time": "00:30",
        "label": "Párty na dvou stagích: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six do 04:00"
      },
      {
        "time": "04:30",
        "label": "Konec akce"
      }
    ],
    "conditionsHeading": "Rezervace a platba · Capodanno in Autodromo 2027",
    "conditions": [
      "Místa se potvrzují pouze platbou kartou na nightlifemilan.com (+20 % Concierge služba a transakční poplatky, k dispozici Klarna, Scalapay, Affirm a Clearpay) nebo platebním odkazem od Concierge na WhatsAppu +39 351 912 7047.",
      "Vstupenka je jmenná a přijde e-mailem nebo SMS: u vstupu se ukazuje na chytrém telefonu. Pouze od 18 let, elegantní dress code a výběr u vstupu.",
      "K dispozici je vegetariánské menu, menu bez lepku a bez laktózy: napište nám alergie a intolerance před večerem a my je předáme pořadatelům.",
      "Stoly a salonky s bottle servisem ve druhém patře na vyžádání přes WhatsApp +39 351 912 7047. Vnitřní parkoviště pár kroků od Hospitality Building (10 € na místě). V parku Monza je zakázán ohňostroj i petardy."
    ],
    "menusHeading": "Menu galavečeře · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Slavnostní galavečeře servírovaná ke stolu",
      "courses": [
        {
          "course": "Předkrm",
          "dish": "Salát z krátce opečených velkých krevet, guacamole z hrášku a avokáda, křupavý mix listových salátů, konfitovaná cherry rajčátka a kapky bazalky"
        },
        {
          "course": "První chod",
          "dish": "Rizoto Carnaroli riserva San Massimo se sušenou paprikou crusco a uzenou burratou, tapenáda z kaparů a zelených oliv"
        },
        {
          "course": "První chod",
          "dish": "Calamarata s krevetovou carbonarou, solenými pistáciemi a křupavou 'nduja"
        },
        {
          "course": "Hlavní chod",
          "dish": "Jemné irské hovězí vařené při nízké teplotě, redukce z vína Refosco a bramborové tortino na mléce"
        },
        {
          "course": "Dezert",
          "dish": "Měkké tortino z řemeslného panettone s krémem z mascarpone s vůní limoncella"
        },
        {
          "course": "O půlnoci",
          "dish": "Čočka a cotechino"
        }
      ],
      "beverages": "Neperlivá i perlivá voda, espresso, láhev vína na dva hosty"
    },
    "faqs": [
      {
        "q": "Kolik stojí Silvestr v Autodromo 2027, Monza?",
        "a": "Tři varianty na osobu: {PRICES}.{EB} Při platbě kartou se připočítává Concierge služba a transakční poplatky (20 %); totéž platí pro platební odkazy na WhatsAppu +39 351 912 7047. Stoly a salonky na vyžádání."
      },
      {
        "q": "Kde se akce koná a jak se tam dostanu?",
        "a": "V Hospitality Building Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), uvnitř parku Monza, zhruba 15 km severně od Milána. Vstupuje se bránou Porta Santa Maria delle Selve ze strany od Biassono; vnitřní parkoviště je pár kroků od budovy (10 € na místě)."
      },
      {
        "q": "Mohu se vstupenkou na párty vyjít i do patra s večeří?",
        "a": "Ano: s jakoukoli vstupenkou vstoupíte do obou pater a můžete se mezi nimi volně pohybovat. Servírovaná večeře je v prvním patře od 19:30, přípitek a párty ve druhém patře."
      },
      {
        "q": "Kdo hraje a do kolika?",
        "a": "Nuel b2b Trevor ve 22:00, Andrea Scaranna od 00:30 a Twenty Six od 02:00 do 04:00, s performery na dvou stagích; párty je pod taktovkou Pictura × GetBusy. Akce končí v 04:30."
      },
      {
        "q": "Co se podává na galavečeři?",
        "a": "Pět chodů servírovaných ke stolu: salát z krátce opečených velkých krevet, rizoto Carnaroli s paprikou crusco a uzenou burratou, calamarata s krevetovou carbonarou, jemné irské hovězí s Refosco a tortino z panettone s krémem z mascarpone. O půlnoci čočka a cotechino. K dispozici je vegetariánské menu, menu bez lepku a bez laktózy."
      },
      {
        "q": "Platí dress code? Kde se dá přespat?",
        "a": "Elegantní dress code, pouze od 18 let, výběr u vstupu. Ubytování poblíž: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) a AS Hotel Monza (viale Lombardia 76), všechny v Monze."
      }
    ],
    "shots": [
      "Slavnostní galavečeře servírovaná ke stolu v Hospitality Building Autodromo Nazionale Monza",
      "Půlnoční přípitek s výhledem na startovní rošt v Monze",
      "Silvestrovská párty na dvou stagích v Autodromo Nazionale Monza",
      "Hosté v elegantním zimním oblečení před vozy Midnight Club na startovním roštu"
    ]
  },
  "da": {
    "title": "Nytårsaften i Autodromo 2027, Monza · Stor nytårsgalla på Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · torsdag den 31. december 2026, fra kl. 19.30",
    "descriptionTpl": "Capodanno in Autodromo 2027, anden udgave af den store nytårsgalla, i Hospitality Building på Autodromo Nazionale Monza, i Monza Park cirka 15 km fra Milano, torsdag den 31. december 2026. På 1. sal fra kl. 19.30 en serveret galamiddag ved bordet med show; på 2. sal fra kl. 23.00 skål, nedtælling til midnat indendørs og fest til kl. 04.00 med Nuel b2b Trevor, Andrea Scaranna og Twenty Six på to scener, arrangeret af Pictura × GetBusy. Fra vinduerne er der udsigt over startgitteret med Midnight Club-bilerne. Tre pakker pr. person: {PRICES}.{EB} Med en hvilken som helst billet har du adgang til begge etager. Betaling med kort på nightlifemilan.com (+20 % Concierge-service og transaktionsgebyrer, Klarna, Scalapay, Affirm og Clearpay kan bruges), også via betalingslink på WhatsApp +39 351 912 7047. Borde og lounges med flaskeservice på forespørgsel.",
    "musicAndFormat": "Galamiddag med show, derefter fest på to scener · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · arrangeret af Pictura × GetBusy",
    "dressCode": "Elegant · udvælgelse ved indgangen · kun for voksne (18+)",
    "sourceBasis": "Program, menu, line-up og priser fra arrangørernes officielle eventside for Capodanno in Autodromo 2027 (december 2026).",
    "tiers": [
      {
        "label": "Galamiddag med show og fest",
        "short": "Galamiddag og fest",
        "details": "Fra kl. 19.30 på 1. sal: serveret galamiddag ved bordet med show, vand med og uden brus, kaffe, én flaske vin pr. to gæster og en drink. Ved midnat linser og cotechino, derefter fest på 2. sal."
      },
      {
        "label": "Nytårsskål og fest",
        "short": "Skål og fest",
        "details": "Fra kl. 23.00 på 2. sal: en drink, et glas mousserende vin, panettone, linser og cotechino ved midnat, nedtælling indendørs og fest til aftenens afslutning."
      },
      {
        "label": "Nytårsfest med én drink",
        "short": "Fest med drink",
        "details": "Fra kl. 00.30: adgang til festen med gæste-DJ'er og performere på to scener og en drink inkluderet."
      }
    ],
    "priceTpl": "{n} € pr. person",
    "amountTpl": "{n} €",
    "ebTpl": "early bird til og med 12. december, derefter {n} €",
    "ebNote": " Early bird-priser til og med den 12. december 2026 kl. 23.59; fra den 13. december {P1}, {P2} og {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, 1. og 2. sal · Via Santa Maria delle Selve 17, 20853 Biassono (MB), i Monza Park",
      "Torsdag den 31. december 2026 · middag fra kl. 19.30, skål fra kl. 23.00, fest fra kl. 00.30 til kl. 04.00",
      "Udsigt fra vinduerne over startgitteret med Midnight Club-bilerne (udstillet fra kl. 18.00 til kl. 23.00)",
      "Line-up: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · fest arrangeret af Pictura × GetBusy",
      "{PRICES} · betaling med kort (+20 %) eller via link på WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Program for den 31. december · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Dørene åbner: udstilling af Midnight Club-bilerne på startgitteret (til kl. 23.00)"
      },
      {
        "time": "19:30",
        "label": "1. sal: serveret galamiddag ved bordet med show"
      },
      {
        "time": "22:00",
        "label": "DJ-set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "2. sal: skål med en drink, et glas mousserende vin og panettone"
      },
      {
        "time": "00:00",
        "label": "Nedtælling til midnat indendørs, linser og cotechino"
      },
      {
        "time": "00:30",
        "label": "Fest på to scener: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six til kl. 04.00"
      },
      {
        "time": "04:30",
        "label": "Arrangementet slutter"
      }
    ],
    "conditionsHeading": "Booking og betaling · Capodanno in Autodromo 2027",
    "conditions": [
      "Pladserne bekræftes kun ved betaling med kort på nightlifemilan.com (+20 % Concierge-service og transaktionsgebyrer, Klarna, Scalapay, Affirm og Clearpay kan bruges) eller med Conciergens betalingslink på WhatsApp +39 351 912 7047.",
      "Billetten er personlig og sendes pr. e-mail eller sms: den vises på smartphonen ved indgangen. Kun for voksne, elegant dresscode og udvælgelse ved indgangen.",
      "Vegetarisk menu samt menu uden gluten og uden laktose er tilgængelige: skriv til os om allergier og intolerancer inden aftenen, så videregiver vi dem til arrangørerne.",
      "Borde og lounges med flaskeservice på 2. sal på forespørgsel via WhatsApp +39 351 912 7047. Intern parkering få skridt fra Hospitality Building (10 € på stedet). Fyrværkeri og nytårsknallerter er forbudt i Monza Park."
    ],
    "menusHeading": "Menu til galamiddagen · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Serveret galamiddag ved bordet",
      "courses": [
        {
          "course": "Forret",
          "dish": "Salat med kort stegte store rejer, guacamole af ærter og avocado, sprød blandet salat, confiterede cherrytomater og dråber af basilikum"
        },
        {
          "course": "Første ret",
          "dish": "Carnaroli-risotto riserva San Massimo med peperone crusco og røget burrata, tapenade af kapers og grønne oliven"
        },
        {
          "course": "Første ret",
          "dish": "Calamarata med rejecarbonara, saltede pistacienødder og sprød 'nduja"
        },
        {
          "course": "Hovedret",
          "dish": "Mørt irsk oksekød tilberedt ved lav temperatur, reduktion af Refosco og kartoffeltortino med mælk"
        },
        {
          "course": "Dessert",
          "dish": "Blød tortino af håndværksmæssig panettone med mascarponecreme og duft af limoncello"
        },
        {
          "course": "Ved midnat",
          "dish": "Linser og cotechino"
        }
      ],
      "beverages": "Vand med og uden brus, espresso, én flaske vin pr. to gæster"
    },
    "faqs": [
      {
        "q": "Hvad koster nytårsaften i Autodromo 2027, Monza?",
        "a": "Tre pakker pr. person: {PRICES}.{EB} Ved betaling med kort tilføjes Concierge-service og transaktionsgebyrer (20 %); det samme gælder betalingslinks på WhatsApp +39 351 912 7047. Borde og lounges på forespørgsel."
      },
      {
        "q": "Hvor foregår det, og hvordan kommer man derhen?",
        "a": "I Hospitality Building på Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), inde i Monza Park, cirka 15 km nord for Milano. Man kommer ind gennem Porta Santa Maria delle Selve på Biassono-siden; den interne parkering ligger få skridt væk (10 € på stedet)."
      },
      {
        "q": "Kan jeg med en festbillet også gå op på etagen med middagen?",
        "a": "Ja: med en hvilken som helst billet har du adgang til begge etager og kan frit bevæge dig mellem dem. Den serverede middag er på 1. sal fra kl. 19.30, skål og fest på 2. sal."
      },
      {
        "q": "Hvem spiller, og til hvilket tidspunkt?",
        "a": "Nuel b2b Trevor kl. 22.00, Andrea Scaranna fra kl. 00.30 og Twenty Six fra kl. 02.00 til kl. 04.00, med performere på to scener; festen er arrangeret af Pictura × GetBusy. Arrangementet slutter kl. 04.30."
      },
      {
        "q": "Hvad bliver der serveret til galamiddagen?",
        "a": "Fem retter serveret ved bordet: salat med kort stegte store rejer, Carnaroli-risotto med peperone crusco og røget burrata, calamarata med rejecarbonara, mørt irsk oksekød med Refosco og panettone-tortino med mascarponecreme. Ved midnat linser og cotechino. Vegetarisk menu samt menu uden gluten og uden laktose er tilgængelige."
      },
      {
        "q": "Er der dresscode? Hvor kan man overnatte?",
        "a": "Elegant dresscode, kun for voksne, udvælgelse ved indgangen. Overnatning i nærheden: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) og AS Hotel Monza (viale Lombardia 76), alle i Monza."
      }
    ],
    "shots": [
      "Serveret galamiddag ved bordet i Hospitality Building på Autodromo Nazionale Monza",
      "Midnatsskål med udsigt over startgitteret i Monza",
      "Nytårsfest på to scener på Autodromo Nazionale Monza",
      "Gæster i elegant vintertøj foran Midnight Club-bilerne på startgitteret"
    ]
  },
  "et": {
    "title": "Vana-aasta õhtu Autodromo 2027, Monza · Suur vana-aasta gala: Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · neljapäev, 31. detsember 2026, alates 19.30",
    "descriptionTpl": "Capodanno in Autodromo 2027, suure vana-aasta gala teine väljaanne, Hospitality Buildingus Autodromo Nazionale Monza territooriumil, Monza pargis umbes 15 km Milanost, neljapäeval, 31. detsembril 2026. Esimesel korrusel alates 19.30 lauas serveeritud pidulik galaõhtusöök koos etendusega; teisel korrusel alates 23.00 tähtpäevatoost, kesköö loendus sees ja pidu kuni 04.00 koos esinejatega Nuel b2b Trevor, Andrea Scaranna ja Twenty Six kahel laval, korraldajaks Pictura × GetBusy. Akendest avaneb vaade stardiruudustikule koos Midnight Clubi autodega. Kolm paketti inimese kohta: {PRICES}.{EB} Iga piletiga pääseb mõlemale korrusele. Tasumine kaardiga lehel nightlifemilan.com (+20% Concierge-teenus ja tehingutasud, saadaval on Klarna, Scalapay, Affirm ja Clearpay), samuti makselingiga WhatsAppis +39 351 912 7047. Lauad ja lounge'id pudeliteenindusega soovi korral.",
    "musicAndFormat": "Galaõhtusöök koos etendusega, seejärel pidu kahel laval · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · korraldaja Pictura × GetBusy",
    "dressCode": "Elegantne · sissepääsu valik · ainult täisealistele (18+)",
    "sourceBasis": "Kava, menüü, esinejad ja hinnad Capodanno in Autodromo 2027 korraldajate ametlikult ürituse lehelt (detsember 2026).",
    "tiers": [
      {
        "label": "Galaõhtusöök etenduse ja peoga",
        "short": "Galaõhtusöök ja pidu",
        "details": "Alates 19.30 esimesel korrusel: lauas serveeritud pidulik galaõhtusöök koos etendusega, gaseerimata ja gaseeritud vesi, kohv, pudel veini iga kahe külalise kohta ja üks jook. Keskööl läätsed ja cotechino, seejärel pidu teisel korrusel."
      },
      {
        "label": "Aastavahetuse toost ja pidu",
        "short": "Toost ja pidu",
        "details": "Alates 23.00 teisel korrusel: üks jook, klaas vahuveini, panettone, keskööl läätsed ja cotechino, loendus sees ja pidu õhtu lõpuni."
      },
      {
        "label": "Aastavahetuse pidu ühe joogiga",
        "short": "Pidu joogiga",
        "details": "Alates 00.30: sissepääs peole, külalis-DJ-d ja esinejad kahel laval ning üks jook hinna sees."
      }
    ],
    "priceTpl": "{n} € inimese kohta",
    "amountTpl": "{n} €",
    "ebTpl": "early bird kuni 12. detsembrini, seejärel {n} €",
    "ebNote": " Early bird hinnad kehtivad kuni 12. detsembrini 2026 kell 23.59; alates 13. detsembrist {P1}, {P2} ja {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, esimene ja teine korrus · Via Santa Maria delle Selve 17, 20853 Biassono (MB), Monza pargis",
      "Neljapäev, 31. detsember 2026 · õhtusöök alates 19.30, toost alates 23.00, pidu 00.30 kuni 04.00",
      "Vaade akendest stardiruudustikule koos Midnight Clubi autodega (väljas kell 18.00 kuni 23.00)",
      "Esinejad: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · pidu korraldab Pictura × GetBusy",
      "{PRICES} · tasumine kaardiga (+20%) või lingiga WhatsAppis +39 351 912 7047"
    ],
    "scheduleHeading": "31. detsembri kava · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Väravad avatakse: Midnight Clubi autode näitus stardiruudustikul (kuni 23.00)"
      },
      {
        "time": "19:30",
        "label": "Esimene korrus: lauas serveeritud pidulik galaõhtusöök koos etendusega"
      },
      {
        "time": "22:00",
        "label": "DJ-set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Teine korrus: toost joogiga, klaas vahuveini ja panettone"
      },
      {
        "time": "00:00",
        "label": "Kesköö loendus sees, läätsed ja cotechino"
      },
      {
        "time": "00:30",
        "label": "Pidu kahel laval: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six kuni 04.00"
      },
      {
        "time": "04:30",
        "label": "Ürituse lõpp"
      }
    ],
    "conditionsHeading": "Broneerimine ja tasumine · Capodanno in Autodromo 2027",
    "conditions": [
      "Kohad kinnitatakse ainult kaardimaksega lehel nightlifemilan.com (+20% Concierge-teenus ja tehingutasud, saadaval on Klarna, Scalapay, Affirm ja Clearpay) või Concierge'i makslingiga WhatsAppis +39 351 912 7047.",
      "Pilet on nimeline ja saabub e-posti või SMS-iga: sissepääsul näidatakse seda nutitelefonist. Ainult täisealistele, elegantne riietuskood ja sissepääsu valik.",
      "Saadaval on taimetoitlase menüü ning gluteeni- ja laktoosivaba menüü: kirjuta meile allergiatest ja talumatustest enne õhtut ning anname need korraldajatele edasi.",
      "Lauad ja lounge'id pudeliteenindusega teisel korrusel soovi korral WhatsAppi kaudu +39 351 912 7047. Sisemine parkla mõne sammu kaugusel Hospitality Buildingust (10 € kohapeal). Monza pargis on ilutulestik ja petardid keelatud."
    ],
    "menusHeading": "Galaõhtusöögi menüü · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Lauas serveeritud pidulik galaõhtusöök",
      "courses": [
        {
          "course": "Eelroog",
          "dish": "Kiirelt praetud suurte krevettide salat, herne-avokaado guacamole, krõbe salatisegu, confit kirsstomatid ja basiilikupiisad"
        },
        {
          "course": "Esimene käik",
          "dish": "Carnaroli riserva San Massimo risoto peperone crusco ja suitsutatud burrataga, kappari-rohelise oliivi tapenaad"
        },
        {
          "course": "Esimene käik",
          "dish": "Calamarata krevetikarbonaaraga, soolatud pistaatsiad ja krõbe 'nduja"
        },
        {
          "course": "Pearoog",
          "dish": "Madalal temperatuuril küpsetatud õrn Iiri veiseliha, Refosco veini redutseering ja piimaga kartulitortino"
        },
        {
          "course": "Magustoit",
          "dish": "Pehme käsitööpanettone tortino limoncello aroomiga mascarpone kreemiga"
        },
        {
          "course": "Keskööl",
          "dish": "Läätsed ja cotechino"
        }
      ],
      "beverages": "Gaseerimata ja gaseeritud vesi, espresso, pudel veini iga kahe külalise kohta"
    },
    "faqs": [
      {
        "q": "Kui palju maksab vana-aasta õhtu Autodromo 2027, Monza?",
        "a": "Kolm paketti inimese kohta: {PRICES}.{EB} Kaardiga tasumisel lisandub Concierge-teenus ja tehingutasud (20%); sama kehtib maksetele lingi kaudu WhatsAppis +39 351 912 7047. Lauad ja lounge'id soovi korral."
      },
      {
        "q": "Kus see toimub ja kuidas kohale saada?",
        "a": "Hospitality Buildingus Autodromo Nazionale Monza territooriumil, Via Santa Maria delle Selve 17, 20853 Biassono (MB), Monza pargis, umbes 15 km Milanost põhja pool. Sisse minnakse Porta Santa Maria delle Selve värava kaudu Biassono poolelt; sisemine parkla on mõne sammu kaugusel (10 € kohapeal)."
      },
      {
        "q": "Kas peopiletiga pääseb ka õhtusöögi korrusele?",
        "a": "Jah: iga piletiga pääseb mõlemale korrusele ja nende vahel saab vabalt liikuda. Serveeritud õhtusöök on esimesel korrusel alates 19.30, toost ja pidu teisel korrusel."
      },
      {
        "q": "Kes esinevad ja mis ajani?",
        "a": "Nuel b2b Trevor kell 22.00, Andrea Scaranna alates 00.30 ja Twenty Six 02.00 kuni 04.00, esinejad kahel laval; peo korraldab Pictura × GetBusy. Üritus lõpeb kell 04.30."
      },
      {
        "q": "Mida galaõhtusöögil pakutakse?",
        "a": "Viis lauas serveeritud käiku: kiirelt praetud suurte krevettide salat, Carnaroli risoto peperone crusco ja suitsutatud burrataga, calamarata krevetikarbonaaraga, õrn Iiri veiseliha Refoscoga ning panettone tortino mascarpone kreemiga. Keskööl läätsed ja cotechino. Saadaval on taimetoitlase menüü ning gluteeni- ja laktoosivaba menüü."
      },
      {
        "q": "Kas on riietuskood? Kus saab ööbida?",
        "a": "Elegantne riietuskood, ainult täisealistele, sissepääsu valik. Ööbimiseks lähedal: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) ja AS Hotel Monza (viale Lombardia 76), kõik Monzas."
      }
    ],
    "shots": [
      "Lauas serveeritud pidulik galaõhtusöök Hospitality Buildingus Autodromo Nazionale Monza territooriumil",
      "Südaöötoost vaatega Monza stardiruudustikule",
      "Aastavahetuse pidu kahel laval Autodromo Nazionale Monza territooriumil",
      "Elegantsetes talveriietes külalised Midnight Clubi autode ees stardiruudustikul"
    ]
  },
  "fi": {
    "title": "Uudenvuodenaatto Autodromo 2027, Monza · Suuri uudenvuoden gaala, Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · torstaina 31. joulukuuta 2026 klo 19.30 alkaen",
    "descriptionTpl": "Capodanno in Autodromo 2027, suuren uudenvuoden gaalan toinen toteutus, Hospitality Buildingissa Autodromo Nazionale Monza -radan alueella, Monza Parkissa noin 15 km:n päässä Milanosta, torstaina 31. joulukuuta 2026. Ensimmäisessä kerroksessa klo 19.30 alkaen pöytiin tarjoiltu juhlava gaalaillallinen ja esitys; toisessa kerroksessa klo 23.00 alkaen malja, keskiyön lähtölaskenta sisätiloissa ja bileet klo 04.00 asti, esiintyjinä Nuel b2b Trevor, Andrea Scaranna ja Twenty Six kahdella lavalla, järjestäjänä Pictura × GetBusy. Ikkunoista avautuu näkymä lähtöruudukolle ja Midnight Clubin autoille. Kolme vaihtoehtoa henkilöä kohti: {PRICES}.{EB} Mikä tahansa lippu oikeuttaa pääsyyn molempiin kerroksiin. Maksu kortilla osoitteessa nightlifemilan.com (+20 % Concierge-palvelu- ja tapahtumamaksut, käytettävissä Klarna, Scalapay, Affirm ja Clearpay), myös maksulinkillä WhatsAppissa +39 351 912 7047. Pöydät ja loungepaikat pullopalvelulla pyynnöstä.",
    "musicAndFormat": "Gaalaillallinen ja esitys, sen jälkeen bileet kahdella lavalla · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · järjestäjänä Pictura × GetBusy",
    "dressCode": "Tyylikäs · valinta sisäänkäynnillä · vain täysi-ikäisille (18+)",
    "sourceBasis": "Ohjelma, menu, esiintyjät ja hinnat Capodanno in Autodromo 2027 -tapahtuman järjestäjien viralliselta tapahtumasivulta (joulukuu 2026).",
    "tiers": [
      {
        "label": "Gaalaillallinen, esitys ja bileet",
        "short": "Gaalaillallinen ja bileet",
        "details": "Klo 19.30 alkaen ensimmäisessä kerroksessa: pöytiin tarjoiltu juhlava gaalaillallinen ja esitys, hiilihappoton ja hiilihappopitoinen vesi, kahvi, pullo viiniä kahta vierasta kohti ja yksi juoma. Keskiyöllä linssejä ja cotechinoa, sen jälkeen bileet toisessa kerroksessa."
      },
      {
        "label": "Uudenvuoden malja ja bileet",
        "short": "Malja ja bileet",
        "details": "Klo 23.00 alkaen toisessa kerroksessa: yksi juoma, lasillinen kuohuviiniä, panettone, keskiyöllä linssejä ja cotechinoa, lähtölaskenta sisätiloissa ja bileet illan loppuun asti."
      },
      {
        "label": "Uudenvuoden bileet ja yksi juoma",
        "short": "Bileet ja juoma",
        "details": "Klo 00.30 alkaen: pääsy bileisiin, vieras-DJ:t ja esiintyjät kahdella lavalla sekä yksi juoma hintaan sisältyen."
      }
    ],
    "priceTpl": "{n} € / henkilö",
    "amountTpl": "{n} €",
    "ebTpl": "early bird 12. joulukuuta asti, sen jälkeen {n} €",
    "ebNote": " Early bird -hinnat voimassa 12. joulukuuta 2026 klo 23.59 asti; 13. joulukuuta alkaen {P1}, {P2} ja {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, ensimmäinen ja toinen kerros · Via Santa Maria delle Selve 17, 20853 Biassono (MB), Monza Parkissa",
      "Torstai 31. joulukuuta 2026 · illallinen klo 19.30 alkaen, malja klo 23.00 alkaen, bileet klo 00.30 - 04.00",
      "Näkymä ikkunoista lähtöruudukolle ja Midnight Clubin autoille (esillä klo 18.00 - 23.00)",
      "Esiintyjät: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · bileiden järjestäjä Pictura × GetBusy",
      "{PRICES} · maksu kortilla (+20 %) tai linkillä WhatsAppissa +39 351 912 7047"
    ],
    "scheduleHeading": "31. joulukuuta ohjelma · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Ovet aukeavat: Midnight Clubin autojen näyttely lähtöruudukolla (klo 23.00 asti)"
      },
      {
        "time": "19:30",
        "label": "Ensimmäinen kerros: pöytiin tarjoiltu juhlava gaalaillallinen ja esitys"
      },
      {
        "time": "22:00",
        "label": "DJ-setti: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Toinen kerros: malja juomalla, lasillinen kuohuviiniä ja panettone"
      },
      {
        "time": "00:00",
        "label": "Keskiyön lähtölaskenta sisätiloissa, linssejä ja cotechinoa"
      },
      {
        "time": "00:30",
        "label": "Bileet kahdella lavalla: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six klo 04.00 asti"
      },
      {
        "time": "04:30",
        "label": "Tapahtuman loppu"
      }
    ],
    "conditionsHeading": "Varaus ja maksu · Capodanno in Autodromo 2027",
    "conditions": [
      "Paikat vahvistetaan vain korttimaksulla osoitteessa nightlifemilan.com (+20 % Concierge-palvelu- ja tapahtumamaksut, käytettävissä Klarna, Scalapay, Affirm ja Clearpay) tai Conciergen lähettämällä maksulinkillä WhatsAppissa +39 351 912 7047.",
      "Lippu on nimikohtainen ja saapuu sähköpostilla tai tekstiviestillä: se näytetään älypuhelimesta sisäänkäynnillä. Vain täysi-ikäisille, tyylikäs pukukoodi ja valinta sisäänkäynnillä.",
      "Saatavilla on kasvisruokalista sekä gluteeniton ja laktoositon menu: kerro meille allergioista ja intoleransseista ennen iltaa, niin välitämme tiedot järjestäjille.",
      "Pöydät ja loungepaikat pullopalvelulla toisessa kerroksessa pyynnöstä WhatsAppin kautta +39 351 912 7047. Sisäpysäköinti muutaman askeleen päässä Hospitality Buildingista (10 € paikan päällä). Ilotulitteet ja paukkupommit ovat kiellettyjä Monza Parkissa."
    ],
    "menusHeading": "Gaalaillallisen menu · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Pöytiin tarjoiltu juhlava gaalaillallinen",
      "courses": [
        {
          "course": "Alkuruoka",
          "dish": "Pikaisesti paistettujen jättikatkarapujen salaatti, herne-avokadoguacamole, rapea salaattisekoitus, confit-kirsikkatomaatit ja basilikapisarat"
        },
        {
          "course": "Ensimmäinen ruokalaji",
          "dish": "Carnaroli riserva San Massimo -risotto, peperone crusco ja savustettu burrata, kapris-vihreäoliivitapenadi"
        },
        {
          "course": "Ensimmäinen ruokalaji",
          "dish": "Calamarata katkarapukarbonaralla, suolatut pistaasit ja rapea 'nduja"
        },
        {
          "course": "Pääruoka",
          "dish": "Matalassa lämpötilassa kypsennetty mureaa irlantilaista häränlihaa, Refosco-viinireduktio ja maitoperunatortino"
        },
        {
          "course": "Jälkiruoka",
          "dish": "Pehmeä käsityöpanettonetortino ja limoncello-tuoksuinen mascarponekerma"
        },
        {
          "course": "Keskiyöllä",
          "dish": "Linssejä ja cotechinoa"
        }
      ],
      "beverages": "Hiilihappoton ja hiilihappopitoinen vesi, espresso, pullo viiniä kahta vierasta kohti"
    },
    "faqs": [
      {
        "q": "Paljonko uudenvuodenaatto Autodromo 2027, Monza maksaa?",
        "a": "Kolme vaihtoehtoa henkilöä kohti: {PRICES}.{EB} Korttimaksussa lisätään Concierge-palvelu- ja tapahtumamaksut (20 %); sama koskee maksulinkkejä WhatsAppissa +39 351 912 7047. Pöydät ja loungepaikat pyynnöstä."
      },
      {
        "q": "Missä tapahtuma järjestetään ja miten sinne pääsee?",
        "a": "Hospitality Buildingissa Autodromo Nazionale Monza -radan alueella, Via Santa Maria delle Selve 17, 20853 Biassono (MB), Monza Parkin sisällä, noin 15 km Milanosta pohjoiseen. Sisään mennään Porta Santa Maria delle Selve -portista Biassonon puolelta; sisäpysäköinti on muutaman askeleen päässä (10 € paikan päällä)."
      },
      {
        "q": "Pääsenkö bilelipulla myös illallisen kerrokseen?",
        "a": "Kyllä: mikä tahansa lippu oikeuttaa pääsyyn molempiin kerroksiin, ja niiden välillä voi liikkua vapaasti. Tarjoiltu illallinen on ensimmäisessä kerroksessa klo 19.30 alkaen, malja ja bileet toisessa kerroksessa."
      },
      {
        "q": "Ketkä esiintyvät ja mihin asti?",
        "a": "Nuel b2b Trevor klo 22.00, Andrea Scaranna klo 00.30 alkaen ja Twenty Six klo 02.00 - 04.00, esiintyjiä kahdella lavalla; bileiden järjestäjä on Pictura × GetBusy. Tapahtuma päättyy klo 04.30."
      },
      {
        "q": "Mitä gaalaillallisella tarjoillaan?",
        "a": "Viisi pöytiin tarjoiltua ruokalajia: pikaisesti paistettujen jättikatkarapujen salaatti, Carnaroli-risotto peperone cruscolla ja savustetulla burratalla, calamarata katkarapukarbonaralla, mureaa irlantilaista häränlihaa Refosco-reduktiolla sekä panettonetortino mascarponekermalla. Keskiyöllä linssejä ja cotechinoa. Saatavilla on kasvisruokalista sekä gluteeniton ja laktoositon menu."
      },
      {
        "q": "Onko pukukoodia? Missä voi yöpyä?",
        "a": "Tyylikäs pukukoodi, vain täysi-ikäisille, valinta sisäänkäynnillä. Yöpymiseen lähellä: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) ja AS Hotel Monza (viale Lombardia 76), kaikki Monzassa."
      }
    ],
    "shots": [
      "Pöytiin tarjoiltu juhlava gaalaillallinen Hospitality Buildingissa Autodromo Nazionale Monza -radan alueella",
      "Keskiyön malja ja näkymä Monzan lähtöruudukolle",
      "Uudenvuodenaaton bileet kahdella lavalla Autodromo Nazionale Monza -radan alueella",
      "Tyylikkäisiin talvivaatteisiin pukeutuneita vieraita Midnight Clubin autojen edessä lähtöruudukolla"
    ]
  },
  "el": {
    "title": "Πρωτοχρονιά στο Autodromo 2027, Monza · Μεγάλο Γκαλά Πρωτοχρονιάς στο Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · Πέμπτη 31 Δεκεμβρίου 2026, από τις 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, η δεύτερη διοργάνωση του Μεγάλου Γκαλά Πρωτοχρονιάς, στο Hospitality Building του Autodromo Nazionale Monza, μέσα στο πάρκο Monza, περίπου 15 χλμ. από το Μιλάνο, την Πέμπτη 31 Δεκεμβρίου 2026. Στον πρώτο όροφο από τις 19:30 επίσημο δείπνο γκαλά με σερβίρισμα στο τραπέζι και show· στον δεύτερο όροφο από τις 23:00 πρόποση, αντίστροφη μέτρηση του μεσονυχτίου σε εσωτερικό χώρο και πάρτι έως τις 04:00 με τους Nuel b2b Trevor, Andrea Scaranna και Twenty Six σε δύο σκηνές, σε διοργάνωση Pictura × GetBusy. Από τα τζάμια η θέα ανοίγεται στη γραμμή εκκίνησης με τα αυτοκίνητα του Midnight Club. Τρία πακέτα ανά άτομο: {PRICES}.{EB} Με οποιοδήποτε εισιτήριο έχετε πρόσβαση και στους δύο ορόφους. Πληρωμή με κάρτα στο nightlifemilan.com (+20% Υπηρεσία Concierge & Τέλη Συναλλαγής, διαθέσιμα Klarna, Scalapay, Affirm και Clearpay), καθώς και με σύνδεσμο πληρωμής στο WhatsApp +39 351 912 7047. Τραπέζια και σαλόνια με bottle service κατόπιν αιτήματος.",
    "musicAndFormat": "Δείπνο γκαλά με show, έπειτα πάρτι σε δύο σκηνές · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · σε διοργάνωση Pictura × GetBusy",
    "dressCode": "Κομψό · επιλογή στην είσοδο · μόνο για ενήλικες (18+)",
    "sourceBasis": "Πρόγραμμα, μενού, line-up και τιμές από την επίσημη σελίδα της εκδήλωσης των διοργανωτών του Capodanno in Autodromo 2027 (Δεκέμβριος 2026).",
    "tiers": [
      {
        "label": "Δείπνο γκαλά με show & πάρτι",
        "short": "Δείπνο γκαλά & πάρτι",
        "details": "Από τις 19:30 στον πρώτο όροφο: επίσημο δείπνο γκαλά με σερβίρισμα στο τραπέζι και show, νερό φυσικό και ανθρακούχο, καφές, ένα μπουκάλι κρασί για κάθε δύο καλεσμένους και ένα ποτό. Τα μεσάνυχτα φακές και cotechino, έπειτα πάρτι στον δεύτερο όροφο."
      },
      {
        "label": "Πρωτοχρονιάτικη πρόποση & πάρτι",
        "short": "Πρόποση & πάρτι",
        "details": "Από τις 23:00 στον δεύτερο όροφο: ένα ποτό, ένα ποτήρι αφρώδες κρασί, panettone, φακές και cotechino τα μεσάνυχτα, αντίστροφη μέτρηση σε εσωτερικό χώρο και πάρτι μέχρι το τέλος της βραδιάς."
      },
      {
        "label": "Πρωτοχρονιάτικο πάρτι με ένα ποτό",
        "short": "Πάρτι με ποτό",
        "details": "Από τις 00:30: είσοδος στο πάρτι με guest DJ και performers σε δύο σκηνές και ένα ποτό συμπεριλαμβάνεται."
      }
    ],
    "priceTpl": "{n} € ανά άτομο",
    "amountTpl": "{n} €",
    "ebTpl": "early bird έως τις 12 Δεκεμβρίου, έπειτα {n} €",
    "ebNote": " Τιμές early bird έως τις 12 Δεκεμβρίου 2026 στις 23:59· από τις 13 Δεκεμβρίου {P1}, {P2} και {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, πρώτος και δεύτερος όροφος · Via Santa Maria delle Selve 17, 20853 Biassono (MB), μέσα στο πάρκο Monza",
      "Πέμπτη 31 Δεκεμβρίου 2026 · δείπνο από τις 19:30, πρόποση από τις 23:00, πάρτι από τις 00:30 έως τις 04:00",
      "Θέα από τα τζάμια στη γραμμή εκκίνησης με τα αυτοκίνητα του Midnight Club (σε έκθεση από τις 18:00 έως τις 23:00)",
      "Line-up: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · πάρτι σε διοργάνωση Pictura × GetBusy",
      "{PRICES} · πληρωμή με κάρτα (+20%) ή με σύνδεσμο στο WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Πρόγραμμα 31 Δεκεμβρίου · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Άνοιγμα πυλών: έκθεση των αυτοκινήτων του Midnight Club στη γραμμή εκκίνησης (έως τις 23:00)"
      },
      {
        "time": "19:30",
        "label": "Πρώτος όροφος: επίσημο δείπνο γκαλά με σερβίρισμα στο τραπέζι και show"
      },
      {
        "time": "22:00",
        "label": "DJ set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Δεύτερος όροφος: πρόποση με ποτό, ποτήρι αφρώδες κρασί και panettone"
      },
      {
        "time": "00:00",
        "label": "Αντίστροφη μέτρηση του μεσονυχτίου σε εσωτερικό χώρο, φακές και cotechino"
      },
      {
        "time": "00:30",
        "label": "Πάρτι σε δύο σκηνές: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six έως τις 04:00"
      },
      {
        "time": "04:30",
        "label": "Λήξη της εκδήλωσης"
      }
    ],
    "conditionsHeading": "Κράτηση και πληρωμή · Capodanno in Autodromo 2027",
    "conditions": [
      "Οι θέσεις επιβεβαιώνονται μόνο με πληρωμή με κάρτα στο nightlifemilan.com (+20% Υπηρεσία Concierge & Τέλη Συναλλαγής, διαθέσιμα Klarna, Scalapay, Affirm και Clearpay) ή με τον σύνδεσμο πληρωμής του Concierge στο WhatsApp +39 351 912 7047.",
      "Το εισιτήριο είναι ονομαστικό και φτάνει με e-mail ή SMS: εμφανίζεται από το smartphone στην είσοδο. Μόνο για ενήλικες, κομψό dress code και επιλογή στην είσοδο.",
      "Διατίθενται χορτοφαγικό μενού, μενού χωρίς γλουτένη και χωρίς λακτόζη: γράψτε μας για αλλεργίες και δυσανεξίες πριν από τη βραδιά και θα τις μεταφέρουμε στους διοργανωτές.",
      "Τραπέζια και σαλόνια με bottle service στον δεύτερο όροφο κατόπιν αιτήματος μέσω WhatsApp +39 351 912 7047. Εσωτερικό πάρκινγκ λίγα βήματα από το Hospitality Building (10 € επιτόπου). Απαγορεύονται τα πυροτεχνήματα και τα βαρελότα στο πάρκο Monza."
    ],
    "menusHeading": "Μενού του δείπνου γκαλά · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Επίσημο δείπνο γκαλά με σερβίρισμα στο τραπέζι",
      "courses": [
        {
          "course": "Ορεκτικό",
          "dish": "Σαλάτα με σοτέ γαρίδες, γκουακαμόλε από αρακά και αβοκάντο, τραγανή σαλάτα μιξ, ντοματίνια κονφί και σταγόνες βασιλικού"
        },
        {
          "course": "Πρώτο πιάτο",
          "dish": "Ριζότο Carnaroli riserva San Massimo με πιπεριά peperone crusco και καπνιστή burrata, ταπενάδα από κάπαρη και πράσινες ελιές"
        },
        {
          "course": "Πρώτο πιάτο",
          "dish": "Calamarata με καρμπονάρα γαρίδας, αλατισμένο φιστίκι και τραγανή 'nduja"
        },
        {
          "course": "Κυρίως πιάτο",
          "dish": "Τρυφερό ιρλανδικό βοδινό σε χαμηλή θερμοκρασία, ρεντουξιόν κρασιού Refosco και τορτίνο πατάτας με γάλα"
        },
        {
          "course": "Επιδόρπιο",
          "dish": "Μαλακό τορτίνο από χειροποίητο panettone με κρέμα mascarpone με άρωμα limoncello"
        },
        {
          "course": "Τα μεσάνυχτα",
          "dish": "Φακές και cotechino"
        }
      ],
      "beverages": "Νερό φυσικό και ανθρακούχο, εσπρέσο, ένα μπουκάλι κρασί για κάθε δύο καλεσμένους"
    },
    "faqs": [
      {
        "q": "Πόσο κοστίζει η Πρωτοχρονιά στο Autodromo 2027, Monza;",
        "a": "Τρία πακέτα ανά άτομο: {PRICES}.{EB} Στην πληρωμή με κάρτα προστίθεται η Υπηρεσία Concierge & Τέλη Συναλλαγής (20%)· το ίδιο ισχύει για τους συνδέσμους πληρωμής στο WhatsApp +39 351 912 7047. Τραπέζια και σαλόνια κατόπιν αιτήματος."
      },
      {
        "q": "Πού διεξάγεται και πώς φτάνω;",
        "a": "Στο Hospitality Building του Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), μέσα στο πάρκο Monza, περίπου 15 χλμ. βόρεια του Μιλάνου. Η είσοδος γίνεται από την Porta Santa Maria delle Selve, από την πλευρά του Biassono· το εσωτερικό πάρκινγκ βρίσκεται λίγα βήματα μακριά (10 € επιτόπου)."
      },
      {
        "q": "Με το εισιτήριο για το πάρτι μπορώ να ανέβω και στον όροφο του δείπνου;",
        "a": "Ναι: με οποιοδήποτε εισιτήριο έχετε πρόσβαση και στους δύο ορόφους και μετακινείστε ελεύθερα. Το δείπνο με σερβίρισμα είναι στον πρώτο όροφο από τις 19:30, η πρόποση και το πάρτι στον δεύτερο όροφο."
      },
      {
        "q": "Ποιοι παίζουν και μέχρι τι ώρα;",
        "a": "Οι Nuel b2b Trevor στις 22:00, ο Andrea Scaranna από τις 00:30 και οι Twenty Six από τις 02:00 έως τις 04:00, με performers σε δύο σκηνές· το πάρτι διοργανώνεται από τους Pictura × GetBusy. Η εκδήλωση ολοκληρώνεται στις 04:30."
      },
      {
        "q": "Τι περιλαμβάνει το δείπνο γκαλά;",
        "a": "Πέντε πιάτα με σερβίρισμα στο τραπέζι: σαλάτα με σοτέ γαρίδες, ριζότο Carnaroli με peperone crusco και καπνιστή burrata, calamarata με καρμπονάρα γαρίδας, τρυφερό ιρλανδικό βοδινό με Refosco και τορτίνο από panettone με κρέμα mascarpone. Τα μεσάνυχτα φακές και cotechino. Διατίθενται χορτοφαγικό μενού, μενού χωρίς γλουτένη και χωρίς λακτόζη."
      },
      {
        "q": "Υπάρχει dress code; Πού μπορώ να διανυκτερεύσω;",
        "a": "Κομψό dress code, μόνο για ενήλικες, επιλογή στην είσοδο. Για διαμονή κοντά: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) και AS Hotel Monza (viale Lombardia 76), όλα στη Monza."
      }
    ],
    "shots": [
      "Επίσημο δείπνο γκαλά με σερβίρισμα στο τραπέζι στο Hospitality Building του Autodromo Nazionale Monza",
      "Μεσονύχτια πρόποση με θέα στη γραμμή εκκίνησης της Monza",
      "Πρωτοχρονιάτικο πάρτι σε δύο σκηνές στο Autodromo Nazionale Monza",
      "Καλεσμένοι με κομψά χειμερινά ρούχα μπροστά στα αυτοκίνητα του Midnight Club στη γραμμή εκκίνησης"
    ]
  },
  "hu": {
    "title": "Szilveszter az Autodromo 2027 rendezvényen Monzában · Szilveszteri nagygála az Autodromo Nazionale Monza területén",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · 2026. december 31., csütörtök, 19:30-tól",
    "descriptionTpl": "Capodanno in Autodromo 2027, a szilveszteri nagygála második kiadása az Autodromo Nazionale Monza Hospitality Building épületében, a Monzai Parkban, Milánótól mintegy 15 km-re, 2026. december 31-én, csütörtökön. Az első emeleten 19:30-tól felszolgált gálavacsora műsorral; a második emeleten 23:00-tól pohárköszöntő, fedett éjféli visszaszámlálás és hajnali 4-ig tartó party Nuel b2b Trevor, Andrea Scaranna és Twenty Six fellépésével, két színpadon, a Pictura × GetBusy szervezésében. Az ablakokból a rajtrácsra látni, a Midnight Club autóival. Három lehetőség személyenként: {PRICES}.{EB} Bármelyik jegy mindkét emeletre belépést ad. Fizetés bankkártyával a nightlifemilan.com oldalon (+20% concierge szolgáltatási és tranzakciós díj, Klarna, Scalapay, Affirm és Clearpay is elérhető), valamint fizetési linkkel WhatsAppon a +39 351 912 7047 számon. Asztalok és lounge-ok palackszervizzel kérésre.",
    "musicAndFormat": "Gálavacsora műsorral, majd party két színpadon · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · a Pictura × GetBusy szervezésében",
    "dressCode": "Elegáns öltözet · válogatás a bejáratnál · csak felnőtteknek (18+)",
    "sourceBasis": "A program, az étlap, a fellépők és az árak a szervezők hivatalos eseményismertetőjéből származnak a Capodanno in Autodromo 2027 eseményhez (2026. december).",
    "tiers": [
      {
        "label": "Gálavacsora műsorral és party",
        "short": "Gálavacsora és party",
        "details": "19:30-tól az első emeleten: felszolgált gálavacsora műsorral, szénsavas és szénsavmentes víz, kávé, két vendégenként egy üveg bor és egy ital. Éjfélkor lencse és cotechino, majd party a második emeleten."
      },
      {
        "label": "Szilveszteri pohárköszöntő és party",
        "short": "Pohárköszöntő és party",
        "details": "23:00-tól a második emeleten: egy ital, egy pohár pezsgő, panettone, éjfélkor lencse és cotechino, fedett éjféli visszaszámlálás és party az éjszaka végéig."
      },
      {
        "label": "Szilveszteri party egy itallal",
        "short": "Party egy itallal",
        "details": "0:30-tól: belépés a partira vendég DJ-kkel és fellépőkkel két színpadon, egy itallal."
      }
    ],
    "priceTpl": "{n} € / fő",
    "amountTpl": "{n} €",
    "ebTpl": "early bird december 12-ig, utána {n} €",
    "ebNote": " Early bird árak 2026. december 12-én 23:59-ig; december 13-tól {P1}, {P2} és {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, első és második emelet · Via Santa Maria delle Selve 17, 20853 Biassono (MB), a Monzai Parkban",
      "2026. december 31., csütörtök · vacsora 19:30-tól, pohárköszöntő 23:00-tól, party 0:30-tól 4:00-ig",
      "Kilátás az ablakokból a rajtrácsra, a Midnight Club autóival (18:00 és 23:00 között megtekinthetők)",
      "Fellépők: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · a partit a Pictura × GetBusy szervezi",
      "{PRICES} · fizetés bankkártyával (+20%) vagy WhatsApp-linken a +39 351 912 7047 számon"
    ],
    "scheduleHeading": "December 31-i program · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Kapunyitás: a Midnight Club autóinak kiállítása a rajtrácson (23:00-ig)"
      },
      {
        "time": "19:30",
        "label": "Első emelet: felszolgált gálavacsora műsorral"
      },
      {
        "time": "22:00",
        "label": "DJ-set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Második emelet: pohárköszöntő itallal, egy pohár pezsgővel és panettonéval"
      },
      {
        "time": "00:00",
        "label": "Fedett éjféli visszaszámlálás, lencse és cotechino"
      },
      {
        "time": "00:30",
        "label": "Party két színpadon: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six hajnali 4-ig"
      },
      {
        "time": "04:30",
        "label": "Az esemény vége"
      }
    ],
    "conditionsHeading": "Foglalás és fizetés · Capodanno in Autodromo 2027",
    "conditions": [
      "A helyek kizárólag bankkártyás fizetéssel erősíthetők meg a nightlifemilan.com oldalon (+20% concierge szolgáltatási és tranzakciós díj, Klarna, Scalapay, Affirm és Clearpay is elérhető), vagy a Concierge fizetési linkjével WhatsAppon a +39 351 912 7047 számon.",
      "A jegyek névre szólnak, e-mailben vagy SMS-ben érkeznek: a bejáratnál okostelefonon kell felmutatni őket. Csak felnőtteknek, elegáns öltözet, válogatás a bejáratnál.",
      "Vegetáriánus, gluténmentes és laktózmentes menü is kapható: az allergiákat és intoleranciákat az est előtt jelezd nekünk üzenetben, mi továbbítjuk a szervezőknek.",
      "Asztalok és lounge-ok palackszervizzel a második emeleten kérésre, WhatsAppon a +39 351 912 7047 számon. Saját parkoló a Hospitality Building közelében (10 € a helyszínen). A Monzai Parkban tilos a tűzijáték és a petárda."
    ],
    "menusHeading": "Gálavacsora étlap · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Felszolgált gálavacsora",
      "courses": [
        {
          "course": "Előétel",
          "dish": "Pirított királyrák saláta, borsós avokádó guacamole, ropogós vegyes saláta, konfitált koktélparadicsom és bazsalikomcseppek"
        },
        {
          "course": "Első fogás",
          "dish": "San Massimo reserve Carnaroli rizottó crusco paprikával és füstölt burrátával, kapribogyós-zöldolajbogyós tapenád"
        },
        {
          "course": "Első fogás",
          "dish": "Calamarata tészta garnélás carbonarával, sós pisztáciával és ropogós 'nduját"
        },
        {
          "course": "Főétel",
          "dish": "Lassan sült, omlós ír marhahús Refosco borredukcióval és tejes burgonyatortával"
        },
        {
          "course": "Desszert",
          "dish": "Puha, kézműves panettone-torta limoncellós mascarponekrémmel"
        },
        {
          "course": "Éjfélkor",
          "dish": "Lencse és cotechino"
        }
      ],
      "beverages": "Szénsavas és szénsavmentes víz, eszpresszó, két vendégenként egy üveg bor"
    },
    "faqs": [
      {
        "q": "Mennyibe kerül a szilveszter az Autodromo 2027 rendezvényen Monzában?",
        "a": "Három lehetőség személyenként: {PRICES}.{EB} Bankkártyás fizetésnél hozzáadódik a concierge szolgáltatási és tranzakciós díj (20%); ugyanez vonatkozik a WhatsApp fizetési linkekre a +39 351 912 7047 számon. Asztalok és lounge-ok kérésre."
      },
      {
        "q": "Hol van, és hogyan lehet odajutni?",
        "a": "Az Autodromo Nazionale Monza Hospitality Building épületében, Via Santa Maria delle Selve 17, 20853 Biassono (MB), a Monzai Parkban, Milánótól mintegy 15 km-re északra. A Biassono felőli Porta Santa Maria delle Selve kapun át lehet bejutni; a helyszíni parkoló pár lépésre van (10 € a helyszínen)."
      },
      {
        "q": "Party jeggyel a vacsorás emeletre is felmehetek?",
        "a": "Igen: bármelyik jegy mindkét emeletre belépést ad, és szabadon járhatsz közöttük. A felszolgált vacsora az első emeleten van 19:30-tól, a pohárköszöntő és a party a második emeleten."
      },
      {
        "q": "Ki lép fel, és meddig tart?",
        "a": "Nuel b2b Trevor 22:00-kor, Andrea Scaranna 0:30-tól, Twenty Six 2:00-tól 4:00-ig, fellépőkkel két színpadon; a partit a Pictura × GetBusy szervezi. Az esemény 4:30-kor ér véget."
      },
      {
        "q": "Mi szerepel a gálavacsora étlapján?",
        "a": "Öt felszolgált fogás: pirított királyrák saláta, Carnaroli rizottó crusco paprikával és füstölt burrátával, calamarata tészta garnélás carbonarával, lassan sült ír marhahús Refosco redukcióval és panettone-torta mascarponekrémmel. Éjfélkor lencse és cotechino. Vegetáriánus, gluténmentes és laktózmentes menü is kapható."
      },
      {
        "q": "Van öltözködési előírás? Hol szállhatok meg?",
        "a": "Elegáns öltözet, csak felnőtteknek, válogatás a bejáratnál. Közeli szállodák: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) és AS Hotel Monza (viale Lombardia 76), mind Monzában."
      }
    ],
    "shots": [
      "Felszolgált szilveszteri gálavacsora az Autodromo Nazionale Monza Hospitality Building épületében",
      "Éjféli pohárköszöntő a monzai rajtrácsra néző ablakoknál",
      "Szilveszteri party két színpadon az Autodromo Nazionale Monza területén",
      "Elegáns téli ruhás vendégek a Midnight Club autói mellett a rajtrácson"
    ]
  },
  "ga": {
    "title": "Oíche Chinn Bliana ag an Autodromo 2027 i Monza · Mórghála na hOíche Chinn Bliana ag Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · Déardaoin, 31 Nollaig 2026, ó 19:30 ar aghaidh",
    "descriptionTpl": "Capodanno in Autodromo 2027, an dara heagrán de Mhórghála na hOíche Chinn Bliana, ag Hospitality Building Autodromo Nazionale Monza, laistigh de Pháirc Monza thart ar 15 km ó Milano, Déardaoin, 31 Nollaig 2026. Ar an gcéad urlár ó 19:30 ar aghaidh, dinnéar gála a sheirbheáiltear ag an mbord le seó; ar an dara hurlár ó 23:00, an tósta, comhaireamh anuas meán oíche istigh agus cóisir go dtí 04:00 le Nuel b2b Trevor, Andrea Scaranna agus Twenty Six ar dhá stáitse, curtha le chéile ag Pictura × GetBusy. Tá radharc ón bhfuinneoga ar an ngríd tosaigh agus ar charranna Midnight Club. Trí rogha an duine: {PRICES}.{EB} Faigheann gach ticéad isteach thú ar an dá urlár. Íoc le cárta ar nightlifemilan.com (+20% Táillí Seirbhíse Concierge agus Idirbhirt, le Klarna, Scalapay, Affirm agus Clearpay), nó trí nasc íocaíochta ar WhatsApp ar +39 351 912 7047. Boird agus lóinséirí le seirbhís buidéal ar iarratas.",
    "musicAndFormat": "Dinnéar gála le seó, ansin cóisir ar dhá stáitse · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · curtha le chéile ag Pictura × GetBusy",
    "dressCode": "Gúna galánta · roghnúchán ag an doras · daoine fásta amháin (18+)",
    "sourceBasis": "Clár, biachlár, line-up agus praghsanna as bileog oifigiúil an imeachta ón lucht eagraithe do Capodanno in Autodromo 2027 (Nollaig 2026).",
    "tiers": [
      {
        "label": "Dinnéar Gála le Seó agus Cóisir",
        "short": "Dinnéar Gála agus Cóisir",
        "details": "Ó 19:30 ar an gcéad urlár: dinnéar gála a sheirbheáiltear ag an mbord le seó, uisce gan gás agus uisce mianraí le gás, caifé, buidéal fíona do gach beirt aíonna agus deoch amháin. Lintilí agus cotechino ag meán oíche, ansin an chóisir ar an dara hurlár."
      },
      {
        "label": "Tósta na hOíche Chinn Bliana agus Cóisir",
        "short": "Tósta agus Cóisir",
        "details": "Ó 23:00 ar an dara hurlár: deoch amháin, fliúit fíona gheal, panettone, lintilí agus cotechino ag meán oíche, comhaireamh anuas istigh agus an chóisir go deireadh na hoíche."
      },
      {
        "label": "Cóisir na hOíche Chinn Bliana le Deoch Amháin",
        "short": "Cóisir le deoch",
        "details": "Ó 00:30: isteach sa chóisir le DJanna agus taibheoirí aoi ar dhá stáitse agus deoch amháin san áireamh."
      }
    ],
    "priceTpl": "€{n} an duine",
    "amountTpl": "€{n}",
    "ebTpl": "praghas luathcheannaigh go dtí 12 Nollaig, ansin €{n}",
    "ebNote": " Praghsanna luathcheannaigh go dtí 12 Nollaig 2026 ag 23:59; ón 13 Nollaig {P1}, {P2} agus {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, an chéad urlár agus an dara hurlár · Via Santa Maria delle Selve 17, 20853 Biassono (MB), laistigh de Pháirc Monza",
      "Déardaoin, 31 Nollaig 2026 · dinnéar ó 19:30, tósta ó 23:00, cóisir ó 00:30 go 04:00",
      "Radharc ó na fuinneoga ar an ngríd tosaigh le carranna Midnight Club (ar taispeáint ó 18:00 go 23:00)",
      "Line-up: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · cóisir curtha le chéile ag Pictura × GetBusy",
      "{PRICES} · íoc le cárta (+20%) nó trí nasc ar WhatsApp ar +39 351 912 7047"
    ],
    "scheduleHeading": "Clár 31 Nollaig · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Doirse ar oscailt: carranna Midnight Club ar taispeáint ar an ngríd tosaigh (go 23:00)"
      },
      {
        "time": "19:30",
        "label": "An chéad urlár: dinnéar gála a sheirbheáiltear ag an mbord le seó"
      },
      {
        "time": "22:00",
        "label": "Seit DJ: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "An dara hurlár: tósta le deoch, fliúit fíona gheal agus panettone"
      },
      {
        "time": "00:00",
        "label": "Comhaireamh anuas meán oíche istigh, lintilí agus cotechino"
      },
      {
        "time": "00:30",
        "label": "Cóisir ar dhá stáitse: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six go dtí 04:00"
      },
      {
        "time": "04:30",
        "label": "Deireadh an imeachta"
      }
    ],
    "conditionsHeading": "Áirithint agus íocaíocht · Capodanno in Autodromo 2027",
    "conditions": [
      "Deimhnítear áiteanna le híocaíocht cárta ar nightlifemilan.com amháin (+20% Táillí Seirbhíse Concierge agus Idirbhirt, le Klarna, Scalapay, Affirm agus Clearpay) nó le nasc íocaíochta an Concierge ar WhatsApp ar +39 351 912 7047.",
      "Is pearsanta iad na ticéid agus tagann siad trí ríomhphost nó téacsphost: taispeáin ar do ghuthán cliste ag an mbealach isteach iad. Daoine fásta amháin, gúna galánta agus roghnúchán ag an doras.",
      "Tá biachláir veigeatacha, gan glútan agus gan lachtós ar fáil: seol teachtaireacht chugainn faoi ailléirgí agus doghnímh roimh an oíche agus cuirfimid chuig an lucht eagraithe iad.",
      "Boird agus lóinséirí le seirbhís buidéal ar an dara hurlár ar iarratas trí WhatsApp ar +39 351 912 7047. Páirceáil ar an láthair cúpla coiscéim ón Hospitality Building (€10 ag an ionad). Ní cheadaítear tinte ealaíne ná piléir i bPáirc Monza."
    ],
    "menusHeading": "Biachlár an Dinnéir Gála · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Dinnéar gála a sheirbheáiltear ag an mbord",
      "courses": [
        {
          "course": "Tosaitheoir",
          "dish": "Sailéad cloicheán rí-ghiobail rósta, guacamole pise agus abhcóide, duilleoga measctha briosca, trátaí silíní confit agus braonta basil"
        },
        {
          "course": "An chéad chúrsa",
          "dish": "Rísotto Carnaroli San Massimo reserve le piobar crusco agus burrata deataithe, tapenade gheapair agus ológ glas"
        },
        {
          "course": "An chéad chúrsa",
          "dish": "Pasta calamarata le carbonara cloicheán, pistachio saillte agus 'nduja briosc"
        },
        {
          "course": "An príomhchúrsa",
          "dish": "Mairteoil Éireannach bog a chócaráiltear go mall, laghdú fíona Refosco agus tarta prátaí bainne"
        },
        {
          "course": "Milseog",
          "dish": "Cáca panettone ceardlainne boga le uachtar mascarpone limoncello"
        },
        {
          "course": "Ag meán oíche",
          "dish": "Lintilí agus cotechino"
        }
      ],
      "beverages": "Uisce gan gás agus uisce mianraí le gás, espresso, buidéal fíona do gach beirt aíonna"
    },
    "faqs": [
      {
        "q": "Cé mhéad atá Oíche Chinn Bliana ag an Autodromo 2027 i Monza?",
        "a": "Trí rogha an duine: {PRICES}.{EB} Cuirtear na Táillí Seirbhíse Concierge agus Idirbhirt (20%) leis ag seiceáil amach le cárta; baineann an rud céanna le naisc íocaíochta ar WhatsApp ar +39 351 912 7047. Boird agus lóinséirí ar iarratas."
      },
      {
        "q": "Cá bhfuil sé agus conas a shroichim é?",
        "a": "Ag Hospitality Building Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), laistigh de Pháirc Monza, thart ar 15 km ó thuaidh de Milano. Téigh isteach tríd an ngeata Porta Santa Maria delle Selve ar thaobh Biassono; tá páirceáil ar an láthair cúpla coiscéim uaidh (€10 ag an ionad)."
      },
      {
        "q": "Le ticéad cóisire an féidir liom dul chuig an urlár dinnéir freisin?",
        "a": "Is féidir: faigheann gach ticéad isteach thú ar an dá urlár agus is féidir leat bogadh go saor eatarthu. Tá an dinnéar a sheirbheáiltear ar an gcéad urlár ó 19:30, an tósta agus an chóisir ar an dara hurlár."
      },
      {
        "q": "Cé atá ag seinm agus go dtí cén t-am?",
        "a": "Nuel b2b Trevor ag 22:00, Andrea Scaranna ó 00:30 agus Twenty Six ó 02:00 go 04:00, le taibheoirí ar dhá stáitse; tá an chóisir curtha le chéile ag Pictura × GetBusy. Críochnaíonn an t-imeacht ag 04:30."
      },
      {
        "q": "Cad atá ar bhiachlár an Dinnéir Gála?",
        "a": "Cúig chúrsa a sheirbheáiltear ag an mbord: sailéad cloicheán rí-ghiobail rósta, rísotto Carnaroli le piobar crusco agus burrata deataithe, pasta calamarata le carbonara cloicheán, mairteoil Éireannach a chócaráiltear go mall le laghdú Refosco agus cáca panettone le uachtar mascarpone. Lintilí agus cotechino ag meán oíche. Tá biachláir veigeatacha, gan glútan agus gan lachtós ar fáil."
      },
      {
        "q": "An bhfuil cód gúnaí ann? Cá bhfuil sé ar mo chumas fanacht?",
        "a": "Gúna galánta, daoine fásta amháin, roghnúchán ag an doras. Óstáin in aice láimhe: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) agus AS Hotel Monza (viale Lombardia 76), gach ceann acu i Monza."
      }
    ],
    "shots": [
      "Dinnéar gála na hOíche Chinn Bliana a sheirbheáiltear ag an mbord i Hospitality Building Autodromo Nazionale Monza",
      "Tósta meán oíche le radharc ar ghríd tosaigh Monza",
      "Cóisir na hOíche Chinn Bliana ar dhá stáitse ag Autodromo Nazionale Monza",
      "Aíonna in éadaí galánta geimhridh le carranna Midnight Club ar an ngríd tosaigh"
    ]
  },
  "lv": {
    "title": "Vecgada vakars Autodromo 2027 Monzā · Lielā vecgada gala Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · 2026. gada 31. decembrī, ceturtdien, no plkst. 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, Lielās vecgada galas otrais izdevums Autodromo Nazionale Monza Hospitality Building ēkā, Monzas parka teritorijā aptuveni 15 km no Milānas, 2026. gada 31. decembrī, ceturtdien. Pirmajā stāvā no plkst. 19:30 galda apkalpošanas gala vakariņas ar šovu; otrajā stāvā no plkst. 23:00 tosts, atpakaļskaitīšana līdz pusnaktij telpās un ballīte līdz pat 4:00 ar Nuel b2b Trevor, Andrea Scaranna un Twenty Six divās skatuvēs, ko veido Pictura × GetBusy. No logiem paveras skats uz starta režģi ar Midnight Club automašīnām. Trīs iespējas uz cilvēku: {PRICES}.{EB} Jebkura biļete dod ieeju abos stāvos. Maksājiet ar karti vietnē nightlifemilan.com (+20% Concierge pakalpojuma un darījuma maksa, pieejami Klarna, Scalapay, Affirm un Clearpay) vai ar maksājuma saiti WhatsApp tālrunī +39 351 912 7047. Galdiņi un lounge zonas ar pudeļu servisu pēc pieprasījuma.",
    "musicAndFormat": "Gala vakariņas ar šovu, pēc tam ballīte divās skatuvēs · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · veido Pictura × GetBusy",
    "dressCode": "Elegants apģērbs · atlase pie ieejas · tikai pieaugušajiem (18+)",
    "sourceBasis": "Programma, ēdienkarte, izpildītāji un cenas no organizatoru oficiālās pasākuma lapas Capodanno in Autodromo 2027 (2026. gada decembris).",
    "tiers": [
      {
        "label": "Gala vakariņas ar šovu un ballīte",
        "short": "Gala vakariņas un ballīte",
        "details": "No plkst. 19:30 pirmajā stāvā: galda apkalpošanas gala vakariņas ar šovu, negāzēts un gāzēts ūdens, kafija, viena vīna pudele uz katriem diviem viesiem un viens dzēriens. Pusnaktī lēcas un cotechino, pēc tam ballīte otrajā stāvā."
      },
      {
        "label": "Vecgada tosts un ballīte",
        "short": "Tosts un ballīte",
        "details": "No plkst. 23:00 otrajā stāvā: viens dzēriens, glāze dzirkstošā vīna, panettone, pusnaktī lēcas un cotechino, atpakaļskaitīšana telpās un ballīte līdz nakts beigām."
      },
      {
        "label": "Vecgada ballīte ar vienu dzērienu",
        "short": "Ballīte ar dzērienu",
        "details": "No plkst. 0:30: ieeja ballītē ar viesu DJ un izpildītājiem divās skatuvēs, viens dzēriens iekļauts."
      }
    ],
    "priceTpl": "{n} € uz cilvēku",
    "amountTpl": "{n} €",
    "ebTpl": "agrā rezervēšana līdz 12. decembrim, pēc tam {n} €",
    "ebNote": " Agrās rezervēšanas cenas līdz 2026. gada 12. decembrim plkst. 23:59; no 13. decembra {P1}, {P2} un {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, pirmais un otrais stāvs · Via Santa Maria delle Selve 17, 20853 Biassono (MB), Monzas parka teritorijā",
      "2026. gada 31. decembris, ceturtdiena · vakariņas no plkst. 19:30, tosts no plkst. 23:00, ballīte no plkst. 0:30 līdz 4:00",
      "Skats no logiem uz starta režģi ar Midnight Club automašīnām (apskatāmas no plkst. 18:00 līdz 23:00)",
      "Programma: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · ballīti veido Pictura × GetBusy",
      "{PRICES} · maksājiet ar karti (+20%) vai ar saiti WhatsApp tālrunī +39 351 912 7047"
    ],
    "scheduleHeading": "31. decembra programma · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Vārti atveras: Midnight Club automašīnu izstāde uz starta režģa (līdz plkst. 23:00)"
      },
      {
        "time": "19:30",
        "label": "Pirmais stāvs: galda apkalpošanas gala vakariņas ar šovu"
      },
      {
        "time": "22:00",
        "label": "DJ sets: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Otrais stāvs: tosts ar dzērienu, glāzi dzirkstošā vīna un panettone"
      },
      {
        "time": "00:00",
        "label": "Atpakaļskaitīšana līdz pusnaktij telpās, lēcas un cotechino"
      },
      {
        "time": "00:30",
        "label": "Ballīte divās skatuvēs: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six līdz plkst. 4:00"
      },
      {
        "time": "04:30",
        "label": "Pasākuma beigas"
      }
    ],
    "conditionsHeading": "Rezervēšana un apmaksa · Capodanno in Autodromo 2027",
    "conditions": [
      "Vietas tiek apstiprinātas tikai ar maksājumu ar karti vietnē nightlifemilan.com (+20% Concierge pakalpojuma un darījuma maksa, pieejami Klarna, Scalapay, Affirm un Clearpay) vai ar Concierge maksājuma saiti WhatsApp tālrunī +39 351 912 7047.",
      "Biļetes ir personiskas un tiek nosūtītas pa e-pastu vai SMS: pie ieejas uzrādiet tās viedtālrunī. Tikai pieaugušajiem, elegants apģērbs un atlase pie ieejas.",
      "Pieejamas vegetāras, bezglutēna un bezlaktozes ēdienkartes: pirms vakara dodiet mums ziņu par alerģijām un nepanesamību, un mēs to nodosim organizatoriem.",
      "Galdiņi un lounge zonas ar pudeļu servisu otrajā stāvā pēc pieprasījuma ar WhatsApp starpniecību +39 351 912 7047. Stāvvieta uz vietas dažu soļu attālumā no Hospitality Building (10 € uz vietas). Monzas parkā uguņošana un petardes nav atļautas."
    ],
    "menusHeading": "Gala vakariņu ēdienkarte · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Galda apkalpošanas gala vakariņas",
      "courses": [
        {
          "course": "Uzkoda",
          "dish": "Apbrieztu karaliskās garneles salāti, zirņu un avokado guakamole, kraukšķīgi salātu lapu maisījums, konfitēti ķirštomāti un baziliku pilieni"
        },
        {
          "course": "Pirmais ēdiens",
          "dish": "San Massimo reserve Carnaroli rīsu rizoto ar crusco papriku un kūpinātu burrata, kaperu un zaļo olīvu tapenāde"
        },
        {
          "course": "Pirmais ēdiens",
          "dish": "Calamarata makaroni ar garneļu karbonāru, sāļiem pistācijām un kraukšķīgu 'nduja"
        },
        {
          "course": "Pamatēdiens",
          "dish": "Lēni gatavota maiga Īrijas liellopa gaļa, Refosco vīna mērce un piena kartupeļu tarte"
        },
        {
          "course": "Deserts",
          "dish": "Mīksta amatnieciskā panettone kūka ar limoncello aromatizētu mascarpone krēmu"
        },
        {
          "course": "Pusnaktī",
          "dish": "Lēcas un cotechino"
        }
      ],
      "beverages": "Negāzēts un gāzēts ūdens, espresso, viena vīna pudele uz katriem diviem viesiem"
    },
    "faqs": [
      {
        "q": "Cik maksā vecgada vakars Autodromo 2027 Monzā?",
        "a": "Trīs iespējas uz cilvēku: {PRICES}.{EB} Maksājot ar karti, tiek pieskaitīta Concierge pakalpojuma un darījuma maksa (20%); tas pats attiecas uz maksājuma saitēm WhatsApp tālrunī +39 351 912 7047. Galdiņi un lounge zonas pēc pieprasījuma."
      },
      {
        "q": "Kur tas notiek un kā tur nokļūt?",
        "a": "Autodromo Nazionale Monza Hospitality Building ēkā, Via Santa Maria delle Selve 17, 20853 Biassono (MB), Monzas parka teritorijā, aptuveni 15 km uz ziemeļiem no Milānas. Ieeja pa vārtiem Porta Santa Maria delle Selve Biassono pusē; stāvvieta uz vietas ir dažu soļu attālumā (10 € uz vietas)."
      },
      {
        "q": "Vai ar ballītes biļeti varu apmeklēt arī vakariņu stāvu?",
        "a": "Jā: jebkura biļete dod ieeju abos stāvos, un starp tiem var brīvi pārvietoties. Galda apkalpošanas vakariņas notiek pirmajā stāvā no plkst. 19:30, tosts un ballīte otrajā stāvā."
      },
      {
        "q": "Kas spēlēs un cikos viss beidzas?",
        "a": "Nuel b2b Trevor plkst. 22:00, Andrea Scaranna no plkst. 0:30 un Twenty Six no plkst. 2:00 līdz 4:00, kopā ar izpildītājiem divās skatuvēs; ballīti veido Pictura × GetBusy. Pasākums beidzas plkst. 4:30."
      },
      {
        "q": "Kas ir Gala vakariņu ēdienkartē?",
        "a": "Pieci galda apkalpošanas ēdieni: apbrieztu karaliskās garneles salāti, Carnaroli rizoto ar crusco papriku un kūpinātu burrata, calamarata makaroni ar garneļu karbonāru, lēni gatavota Īrijas liellopa gaļa ar Refosco mērci un panettone kūka ar mascarpone krēmu. Pusnaktī lēcas un cotechino. Pieejamas vegetāras, bezglutēna un bezlaktozes ēdienkartes."
      },
      {
        "q": "Vai ir apģērba kods? Kur var apmesties?",
        "a": "Elegants apģērbs, tikai pieaugušajiem, atlase pie ieejas. Tuvumā esošas viesnīcas: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) un AS Hotel Monza (viale Lombardia 76), visas Monzā."
      }
    ],
    "shots": [
      "Galda apkalpošanas vecgada gala vakariņas Autodromo Nazionale Monza Hospitality Building ēkā",
      "Pusnakts tosts ar skatu uz Monzas starta režģi",
      "Vecgada ballīte divās skatuvēs Autodromo Nazionale Monza",
      "Viesi elegantos ziemas tērpos pie Midnight Club automašīnām uz starta režģa"
    ]
  },
  "lt": {
    "title": "Naujųjų metų sutikimas Autodromo 2027 Monzoje · Didžioji Naujųjų metų gala Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · 2026 m. gruodžio 31 d., ketvirtadienis, nuo 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, antrasis Didžiosios Naujųjų metų galos leidimas Autodromo Nazionale Monza Hospitality Building pastate, Monzos parko teritorijoje, maždaug už 15 km nuo Milano, 2026 m. gruodžio 31 d., ketvirtadienį. Pirmame aukšte nuo 19:30 patiekiama gala vakarienė su šou; antrame aukšte nuo 23:00 tostas, atgalinis skaičiavimas iki vidurnakčio patalpose ir vakarėlis iki 4:00 su Nuel b2b Trevor, Andrea Scaranna ir Twenty Six dviejose scenose, kurį rengia Pictura × GetBusy. Pro langus matosi starto linija su Midnight Club automobiliais. Trys pasirinkimai asmeniui: {PRICES}.{EB} Bet kuris bilietas leidžia patekti į abu aukštus. Mokėkite kortele nightlifemilan.com (+20% Concierge paslaugos ir operacijos mokestis, galimi Klarna, Scalapay, Affirm ir Clearpay) arba mokėjimo nuoroda per WhatsApp +39 351 912 7047. Staliukai ir lounge zonos su butelių aptarnavimu pagal užklausą.",
    "musicAndFormat": "Gala vakarienė su šou, o po jos vakarėlis dviejose scenose · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · rengia Pictura × GetBusy",
    "dressCode": "Elegantiškas aprangos kodas · atranka prie durų · tik pilnamečiams (18+)",
    "sourceBasis": "Programa, meniu, atlikėjai ir kainos paimti iš oficialaus organizatorių renginio aprašo Capodanno in Autodromo 2027 (2026 m. gruodis).",
    "tiers": [
      {
        "label": "Gala vakarienė su šou ir vakarėlis",
        "short": "Gala vakarienė ir vakarėlis",
        "details": "Nuo 19:30 pirmame aukšte: patiekiama gala vakarienė su šou, negazuotas ir gazuotas vanduo, kava, vienas butelis vyno kiekvieniems dviem svečiams ir vienas gėrimas. Vidurnaktį lęšiai ir cotechino, vėliau vakarėlis antrame aukšte."
      },
      {
        "label": "Naujųjų metų tostas ir vakarėlis",
        "short": "Tostas ir vakarėlis",
        "details": "Nuo 23:00 antrame aukšte: vienas gėrimas, taurė putojančio vyno, panettone, vidurnaktį lęšiai ir cotechino, atgalinis skaičiavimas patalpose ir vakarėlis iki nakties pabaigos."
      },
      {
        "label": "Naujųjų metų vakarėlis su vienu gėrimu",
        "short": "Vakarėlis su gėrimu",
        "details": "Nuo 0:30: įėjimas į vakarėlį su svečiais DJ ir atlikėjais dviejose scenose, įskaičiuotas vienas gėrimas."
      }
    ],
    "priceTpl": "{n} € asmeniui",
    "amountTpl": "{n} €",
    "ebTpl": "ankstyvoji kaina iki gruodžio 12 d., vėliau {n} €",
    "ebNote": " Ankstyvosios kainos galioja iki 2026 m. gruodžio 12 d. 23:59; nuo gruodžio 13 d. {P1}, {P2} ir {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, pirmas ir antras aukštas · Via Santa Maria delle Selve 17, 20853 Biassono (MB), Monzos parko teritorijoje",
      "2026 m. gruodžio 31 d., ketvirtadienis · vakarienė nuo 19:30, tostas nuo 23:00, vakarėlis nuo 0:30 iki 4:00",
      "Vaizdas pro langus į starto liniją su Midnight Club automobiliais (apžiūrai nuo 18:00 iki 23:00)",
      "Programa: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · vakarėlį rengia Pictura × GetBusy",
      "{PRICES} · mokėkite kortele (+20%) arba nuoroda per WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Gruodžio 31 d. programa · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Vartai atidaromi: Midnight Club automobilių paroda ant starto linijos (iki 23:00)"
      },
      {
        "time": "19:30",
        "label": "Pirmas aukštas: patiekiama gala vakarienė su šou"
      },
      {
        "time": "22:00",
        "label": "DJ setas: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Antras aukštas: tostas su gėrimu, taure putojančio vyno ir panettone"
      },
      {
        "time": "00:00",
        "label": "Atgalinis skaičiavimas iki vidurnakčio patalpose, lęšiai ir cotechino"
      },
      {
        "time": "00:30",
        "label": "Vakarėlis dviejose scenose: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six iki 4:00"
      },
      {
        "time": "04:30",
        "label": "Renginio pabaiga"
      }
    ],
    "conditionsHeading": "Rezervacija ir apmokėjimas · Capodanno in Autodromo 2027",
    "conditions": [
      "Vietos patvirtinamos tik sumokėjus kortele nightlifemilan.com (+20% Concierge paslaugos ir operacijos mokestis, galimi Klarna, Scalapay, Affirm ir Clearpay) arba naudojant Concierge mokėjimo nuorodą per WhatsApp +39 351 912 7047.",
      "Bilietai yra asmeniniai ir atkeliauja el. paštu arba SMS žinute: prie įėjimo parodykite juos išmaniajame telefone. Tik pilnamečiams, elegantiškas aprangos kodas ir atranka prie durų.",
      "Galimi vegetariški, be glitimo ir be laktozės meniu: prieš vakarą parašykite mums apie alergijas ir netoleravimą, ir mes perduosime organizatoriams.",
      "Staliukai ir lounge zonos su butelių aptarnavimu antrame aukšte pagal užklausą per WhatsApp +39 351 912 7047. Automobilių stovėjimo aikštelė vietoje, per kelis žingsnius nuo Hospitality Building (10 € vietoje). Monzos parke fejerverkai ir petardos draudžiami."
    ],
    "menusHeading": "Gala vakarienės meniu · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Patiekiama gala vakarienė",
      "courses": [
        {
          "course": "Užkandis",
          "dish": "Apkepintų karališkųjų krevečių salotos, žirnelių ir avokadų guakamolė, traškus lapinių salotų mišinys, konfituoti vyšniniai pomidorai ir bazilikų lašai"
        },
        {
          "course": "Pirmas patiekalas",
          "dish": "San Massimo reserve Carnaroli ryžių rizotas su crusco paprika ir rūkytu burrata, kaparėlių ir žaliųjų alyvuogių tapenada"
        },
        {
          "course": "Pirmas patiekalas",
          "dish": "Calamarata makaronai su krevečių carbonara, sūdytomis pistacijomis ir traškia 'nduja"
        },
        {
          "course": "Pagrindinis patiekalas",
          "dish": "Lėtai troškinta minkšta airiška jautiena, Refosco vyno padažas ir pieninių bulvių tarta"
        },
        {
          "course": "Desertas",
          "dish": "Minkštas amatininkiškas panettone pyragas su limoncello kvapo mascarpone kremu"
        },
        {
          "course": "Vidurnaktį",
          "dish": "Lęšiai ir cotechino"
        }
      ],
      "beverages": "Negazuotas ir gazuotas vanduo, espresso, vienas butelis vyno kiekvieniems dviem svečiams"
    },
    "faqs": [
      {
        "q": "Kiek kainuoja Naujųjų metų sutikimas Autodromo 2027 Monzoje?",
        "a": "Trys pasirinkimai asmeniui: {PRICES}.{EB} Mokant kortele pridedamas Concierge paslaugos ir operacijos mokestis (20%); tas pats taikoma mokėjimo nuorodoms per WhatsApp +39 351 912 7047. Staliukai ir lounge zonos pagal užklausą."
      },
      {
        "q": "Kur vyksta renginys ir kaip ten nuvykti?",
        "a": "Autodromo Nazionale Monza Hospitality Building pastate, Via Santa Maria delle Selve 17, 20853 Biassono (MB), Monzos parko teritorijoje, maždaug 15 km į šiaurę nuo Milano. Įvažiuokite pro vartus Porta Santa Maria delle Selve Biassono pusėje; automobilių stovėjimo aikštelė vietoje yra už kelių žingsnių (10 € vietoje)."
      },
      {
        "q": "Ar su vakarėlio bilietu galiu apsilankyti ir vakarienės aukšte?",
        "a": "Taip: bet kuris bilietas leidžia patekti į abu aukštus ir laisvai tarp jų vaikščioti. Patiekiama vakarienė vyksta pirmame aukšte nuo 19:30, tostas ir vakarėlis antrame aukšte."
      },
      {
        "q": "Kas groja ir iki kada?",
        "a": "Nuel b2b Trevor 22:00, Andrea Scaranna nuo 0:30 ir Twenty Six nuo 2:00 iki 4:00, kartu su atlikėjais dviejose scenose; vakarėlį rengia Pictura × GetBusy. Renginys baigiasi 4:30."
      },
      {
        "q": "Kas įtraukta į Gala vakarienės meniu?",
        "a": "Penki patiekiami patiekalai: apkepintų karališkųjų krevečių salotos, Carnaroli rizotas su crusco paprika ir rūkytu burrata, calamarata makaronai su krevečių carbonara, lėtai troškinta airiška jautiena su Refosco padažu ir panettone pyragas su mascarpone kremu. Vidurnaktį lęšiai ir cotechino. Galimi vegetariški, be glitimo ir be laktozės meniu."
      },
      {
        "q": "Ar yra aprangos kodas? Kur galima apsistoti?",
        "a": "Elegantiškas aprangos kodas, tik pilnamečiams, atranka prie durų. Netoliese esantys viešbučiai: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) ir AS Hotel Monza (viale Lombardia 76), visi Monzoje."
      }
    ],
    "shots": [
      "Patiekiama Naujųjų metų gala vakarienė Autodromo Nazionale Monza Hospitality Building pastate",
      "Vidurnakčio tostas su vaizdu į Monzos starto liniją",
      "Naujųjų metų vakarėlis dviejose scenose Autodromo Nazionale Monza",
      "Svečiai elegantiškais žieminiais drabužiais prie Midnight Club automobilių ant starto linijos"
    ]
  },
  "mt": {
    "title": "Lejlet is-Sena l-Ġdida fl-Autodromo 2027 f'Monza · Gala Kbira tas-Sena l-Ġdida fl-Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · il-Ħamis, 31 ta' Diċembru 2026, minn 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, it-tieni edizzjoni tal-Gala Kbira tas-Sena l-Ġdida, fl-Hospitality Building tal-Autodromo Nazionale Monza, ġewwa l-Park ta' Monza madwar 15 km minn Milan, il-Ħamis, 31 ta' Diċembru 2026. Fl-ewwel sular minn 19:30, pranzu ta' gala servut mal-mejda b'wirja; fit-tieni sular minn 23:00, it-tost, countdown ta' nofsillejl ġewwa u ċelebrazzjoni sal-04:00 ma' Nuel b2b Trevor, Andrea Scaranna u Twenty Six fuq żewġ stages, ikkurata minn Pictura × GetBusy. It-twieqi jagħtu fuq il-griglia tal-bidu bil-karozzi tal-Midnight Club. Tliet għażliet għal kull persuna: {PRICES}.{EB} Kull biljett jagħtik aċċess għaż-żewġ sulari. Ħallas bil-karta fuq nightlifemilan.com (+20% Ħlas tas-Servizz Concierge u tat-Tranżazzjoni, b'Klarna, Scalapay, Affirm u Clearpay), jew permezz ta' link tal-ħlas fuq WhatsApp fuq +39 351 912 7047. Imwejjed u lounges bis-servizz tal-fliexken fuq talba.",
    "musicAndFormat": "Pranzu ta' gala b'wirja, imbagħad ċelebrazzjoni fuq żewġ stages · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · ikkurata minn Pictura × GetBusy",
    "dressCode": "Elegant · għażla fil-bieb · għall-adulti biss (18+)",
    "sourceBasis": "Programm, menu, line-up u prezzijiet mill-iskeda uffiċjali tal-avveniment tal-organizzaturi għal Capodanno in Autodromo 2027 (Diċembru 2026).",
    "tiers": [
      {
        "label": "Pranzu ta' Gala b'Wirja u Ċelebrazzjoni",
        "short": "Pranzu ta' Gala u Ċelebrazzjoni",
        "details": "Minn 19:30 fl-ewwel sular: pranzu ta' gala servut mal-mejda b'wirja, ilma ċatt u bil-gass, kafè, flixkun inbid għal kull żewġ mistednin u xarba waħda. Għadas u cotechino f'nofsillejl, imbagħad iċ-ċelebrazzjoni fit-tieni sular."
      },
      {
        "label": "Tost tas-Sena l-Ġdida u Ċelebrazzjoni",
        "short": "Tost u Ċelebrazzjoni",
        "details": "Minn 23:00 fit-tieni sular: xarba waħda, flute ta' inbid sparkling, panettone, għadas u cotechino f'nofsillejl, countdown ġewwa u ċ-ċelebrazzjoni sa tmiem il-lejl."
      },
      {
        "label": "Ċelebrazzjoni tas-Sena l-Ġdida b'Xarba Waħda",
        "short": "Ċelebrazzjoni b'xarba",
        "details": "Minn 00:30: dħul għaċ-ċelebrazzjoni b'DJs mistiedna u performers fuq żewġ stages, b'xarba waħda inkluża."
      }
    ],
    "priceTpl": "€{n} għal kull persuna",
    "amountTpl": "€{n}",
    "ebTpl": "early bird sat-12 ta' Diċembru, imbagħad €{n}",
    "ebNote": " Prezzijiet early bird sat-12 ta' Diċembru 2026 fil-23:59; mit-13 ta' Diċembru {P1}, {P2} u {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, l-ewwel u t-tieni sular · Via Santa Maria delle Selve 17, 20853 Biassono (MB), ġewwa l-Park ta' Monza",
      "Il-Ħamis, 31 ta' Diċembru 2026 · pranzu minn 19:30, tost minn 23:00, ċelebrazzjoni minn 00:30 sa 04:00",
      "Veduta mit-twieqi fuq il-griglia tal-bidu bil-karozzi tal-Midnight Club (esposti minn 18:00 sa 23:00)",
      "Line-up: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · ċelebrazzjoni ikkurata minn Pictura × GetBusy",
      "{PRICES} · ħallas bil-karta (+20%) jew permezz ta' link fuq WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Programm tal-31 ta' Diċembru · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Il-bibien jinfetħu: karozzi tal-Midnight Club esposti fuq il-griglia tal-bidu (sa 23:00)"
      },
      {
        "time": "19:30",
        "label": "L-ewwel sular: pranzu ta' gala servut mal-mejda b'wirja"
      },
      {
        "time": "22:00",
        "label": "DJ set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "It-tieni sular: tost b'xarba, flute ta' inbid sparkling u panettone"
      },
      {
        "time": "00:00",
        "label": "Countdown ta' nofsillejl ġewwa, għadas u cotechino"
      },
      {
        "time": "00:30",
        "label": "Ċelebrazzjoni fuq żewġ stages: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six sal-04:00"
      },
      {
        "time": "04:30",
        "label": "Tmiem l-avveniment"
      }
    ],
    "conditionsHeading": "Prenotazzjoni u ħlas · Capodanno in Autodromo 2027",
    "conditions": [
      "Il-postijiet jiġu kkonfermati biss bi ħlas bil-karta fuq nightlifemilan.com (+20% Ħlas tas-Servizz Concierge u tat-Tranżazzjoni, b'Klarna, Scalapay, Affirm u Clearpay) jew bil-link tal-ħlas tal-Concierge fuq WhatsApp fuq +39 351 912 7047.",
      "Il-biljetti huma personali u jaslu bl-email jew bl-SMS: uriehom mill-smartphone fid-dħul. Għall-adulti biss, dress code elegant u għażla fil-bieb.",
      "Menus vegetarjani, mingħajr gluten u mingħajr lattożju huma disponibbli: ibgħatilna messaġġ dwar allerġiji u intolleranzi qabel il-lejla u aħna ngħadduhom lill-organizzaturi.",
      "Imwejjed u lounges bis-servizz tal-fliexken fit-tieni sular fuq talba permezz ta' WhatsApp fuq +39 351 912 7047. Parkeġġ fuq il-post ftit passi mill-Hospitality Building (€10 fuq il-post). Ma jistgħux jintużaw logħob tan-nar u petardi fil-Park ta' Monza."
    ],
    "menusHeading": "Menu tal-Pranzu ta' Gala · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Pranzu ta' gala servut mal-mejda",
      "courses": [
        {
          "course": "Antipast",
          "dish": "Insalata ta' gambli kbar mixwija, guacamole tal-piżelli u l-avokado, weraq imħallat u qarmeċ, tadam taċ-ċirasa konfit u qtar tal-bażilku"
        },
        {
          "course": "L-ewwel platt",
          "dish": "Risotto Carnaroli San Massimo reserve bil-bżar crusco u burrata affumikata, tapenade tal-kappar u taż-żebbuġ aħdar"
        },
        {
          "course": "L-ewwel platt",
          "dish": "Pasta calamarata b'carbonara tal-gambli, pistaċċi mmellħa u 'nduja qarmiċ"
        },
        {
          "course": "Il-platt prinċipali",
          "dish": "Ċanga Irlandiża tenera msajra bil-mod, riduzzjoni ta' inbid Refosco u torta tal-patata bil-ħalib"
        },
        {
          "course": "Deżerta",
          "dish": "Kejk artiġjanali artab tal-panettone b'krema mascarpone bit-togħma tal-limoncello"
        },
        {
          "course": "F'nofsillejl",
          "dish": "Għadas u cotechino"
        }
      ],
      "beverages": "Ilma ċatt u bil-gass, espresso, flixkun inbid għal kull żewġ mistednin"
    },
    "faqs": [
      {
        "q": "Kemm tiswa Lejlet is-Sena l-Ġdida fl-Autodromo 2027 f'Monza?",
        "a": "Tliet għażliet għal kull persuna: {PRICES}.{EB} Meta tħallas bil-karta jiżdied il-Ħlas tas-Servizz Concierge u tat-Tranżazzjoni (20%); l-istess japplika għal-links tal-ħlas fuq WhatsApp fuq +39 351 912 7047. Imwejjed u lounges fuq talba."
      },
      {
        "q": "Fejn qiegħed u kif nasal hemm?",
        "a": "Fl-Hospitality Building tal-Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), ġewwa l-Park ta' Monza, madwar 15 km fit-tramuntana ta' Milan. Id-dħul huwa mill-bieb Porta Santa Maria delle Selve fuq in-naħa ta' Biassono; il-parkeġġ fuq il-post huwa ftit passi 'l bogħod (€10 fuq il-post)."
      },
      {
        "q": "B'biljett taċ-ċelebrazzjoni nista' mmur ukoll fis-sular tal-pranzu?",
        "a": "Iva: kull biljett jagħtik aċċess għaż-żewġ sulari u tista' timxi liberament bejniethom. Il-pranzu servut mal-mejda huwa fl-ewwel sular minn 19:30, it-tost u ċ-ċelebrazzjoni fit-tieni sular."
      },
      {
        "q": "Min se jkun qed jdoqq u sa liema ħin?",
        "a": "Nuel b2b Trevor fil-22:00, Andrea Scaranna minn 00:30 u Twenty Six minn 02:00 sa 04:00, b'performers fuq żewġ stages; iċ-ċelebrazzjoni hija ikkurata minn Pictura × GetBusy. L-avveniment jintemm fil-04:30."
      },
      {
        "q": "X'hemm fil-menu tal-Pranzu ta' Gala?",
        "a": "Ħames platti servuti mal-mejda: insalata ta' gambli kbar mixwija, risotto Carnaroli bil-bżar crusco u burrata affumikata, pasta calamarata b'carbonara tal-gambli, ċanga Irlandiża msajra bil-mod bir-riduzzjoni ta' Refosco u kejk tal-panettone b'krema mascarpone. Għadas u cotechino f'nofsillejl. Menus vegetarjani, mingħajr gluten u mingħajr lattożju huma disponibbli."
      },
      {
        "q": "Hemm dress code? Fejn nista' noqgħod?",
        "a": "Dress code elegant, għall-adulti biss, għażla fil-bieb. Lukandi fil-qrib: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) u AS Hotel Monza (viale Lombardia 76), kollha f'Monza."
      }
    ],
    "shots": [
      "Pranzu ta' gala tas-Sena l-Ġdida servut mal-mejda fl-Hospitality Building tal-Autodromo Nazionale Monza",
      "Tost ta' nofsillejl b'veduta fuq il-griglia tal-bidu ta' Monza",
      "Ċelebrazzjoni tas-Sena l-Ġdida fuq żewġ stages fl-Autodromo Nazionale Monza",
      "Mistednin b'ilbies elegant tax-xitwa ħdejn il-karozzi tal-Midnight Club fuq il-griglia tal-bidu"
    ]
  },
  "pl": {
    "title": "Sylwester w Autodromo 2027 w Monzy · Wielka Gala Sylwestrowa na Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · czwartek, 31 grudnia 2026, od 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, druga edycja Wielkiej Gali Sylwestrowej, w Hospitality Building toru Autodromo Nazionale Monza, na terenie Parku w Monzy, około 15 km od Mediolanu, w czwartek 31 grudnia 2026. Na pierwszym piętrze od 19:30 uroczysta kolacja serwowana do stołu z pokazem; na drugim piętrze od 23:00 toast, odliczanie do północy w środku i impreza do 4:00 z Nuel b2b Trevor, Andrea Scaranna i Twenty Six na dwóch scenach, pod kuratelą Pictura × GetBusy. Z okien widać linię startową z samochodami Midnight Club. Trzy opcje na osobę: {PRICES}.{EB} Każdy bilet daje wstęp na oba piętra. Zapłać kartą na nightlifemilan.com (+20% opłaty za usługę Concierge i transakcję, dostępne Klarna, Scalapay, Affirm i Clearpay) lub przez link do płatności na WhatsAppie pod numerem +39 351 912 7047. Stoliki i lounge z obsługą butelkową na życzenie.",
    "musicAndFormat": "Uroczysta kolacja z pokazem, potem impreza na dwóch scenach · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · pod kuratelą Pictura × GetBusy",
    "dressCode": "Elegancki strój · selekcja przy wejściu · tylko dla dorosłych (18+)",
    "sourceBasis": "Program, menu, line-up i ceny z oficjalnej karty wydarzenia od organizatorów dla Capodanno in Autodromo 2027 (grudzień 2026).",
    "tiers": [
      {
        "label": "Uroczysta kolacja z pokazem i impreza",
        "short": "Kolacja i impreza",
        "details": "Od 19:30 na pierwszym piętrze: uroczysta kolacja serwowana do stołu z pokazem, woda niegazowana i gazowana, kawa, butelka wina na każdych dwóch gości i jeden drink. O północy soczewica i cotechino, potem impreza na drugim piętrze."
      },
      {
        "label": "Sylwestrowy toast i impreza",
        "short": "Toast i impreza",
        "details": "Od 23:00 na drugim piętrze: jeden drink, lampka wina musującego, panettone, o północy soczewica i cotechino, odliczanie w środku i impreza do końca nocy."
      },
      {
        "label": "Sylwestrowa impreza z jednym drinkiem",
        "short": "Impreza z drinkiem",
        "details": "Od 0:30: wstęp na imprezę z gościnnymi DJ-ami i artystami na dwóch scenach, jeden drink w cenie."
      }
    ],
    "priceTpl": "{n} € za osobę",
    "amountTpl": "{n} €",
    "ebTpl": "cena early bird do 12 grudnia, potem {n} €",
    "ebNote": " Ceny early bird do 12 grudnia 2026 do godz. 23:59; od 13 grudnia {P1}, {P2} i {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, pierwsze i drugie piętro · Via Santa Maria delle Selve 17, 20853 Biassono (MB), na terenie Parku w Monzy",
      "Czwartek, 31 grudnia 2026 · kolacja od 19:30, toast od 23:00, impreza od 0:30 do 4:00",
      "Widok z okien na linię startową z samochodami Midnight Club (wystawa od 18:00 do 23:00)",
      "Line-up: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · impreza pod kuratelą Pictura × GetBusy",
      "{PRICES} · płatność kartą (+20%) lub przez link na WhatsAppie pod numerem +39 351 912 7047"
    ],
    "scheduleHeading": "Program 31 grudnia · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Otwarcie bram: wystawa samochodów Midnight Club na linii startowej (do 23:00)"
      },
      {
        "time": "19:30",
        "label": "Pierwsze piętro: uroczysta kolacja serwowana do stołu z pokazem"
      },
      {
        "time": "22:00",
        "label": "DJ set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Drugie piętro: toast z drinkiem, lampką wina musującego i panettone"
      },
      {
        "time": "00:00",
        "label": "Odliczanie do północy w środku, soczewica i cotechino"
      },
      {
        "time": "00:30",
        "label": "Impreza na dwóch scenach: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six do 4:00"
      },
      {
        "time": "04:30",
        "label": "Koniec wydarzenia"
      }
    ],
    "conditionsHeading": "Rezerwacja i płatność · Capodanno in Autodromo 2027",
    "conditions": [
      "Miejsca są potwierdzane wyłącznie po opłaceniu kartą na nightlifemilan.com (+20% opłaty za usługę Concierge i transakcję, dostępne Klarna, Scalapay, Affirm i Clearpay) lub przez link do płatności od Concierge na WhatsAppie pod numerem +39 351 912 7047.",
      "Bilety są imienne i przychodzą e-mailem lub SMS-em: okaż je na smartfonie przy wejściu. Tylko dla dorosłych, elegancki dress code i selekcja przy wejściu.",
      "Dostępne są menu wegetariańskie, bezglutenowe i bezlaktozowe: napisz do nas o alergiach i nietolerancjach przed wieczorem, a przekażemy je organizatorom.",
      "Stoliki i lounge z obsługą butelkową na drugim piętrze na życzenie przez WhatsApp pod numerem +39 351 912 7047. Parking na miejscu kilka kroków od Hospitality Building (10 € na miejscu). W Parku w Monzy obowiązuje zakaz fajerwerków i petard."
    ],
    "menusHeading": "Menu uroczystej kolacji · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Uroczysta kolacja serwowana do stołu",
      "courses": [
        {
          "course": "Przystawka",
          "dish": "Sałatka z obsmażonych krewetek królewskich, guacamole z groszku i awokado, chrupiące liście sałat, konfitowane pomidorki koktajlowe i krople bazylii"
        },
        {
          "course": "Pierwsze danie",
          "dish": "Risotto Carnaroli San Massimo reserve z papryką crusco i wędzoną burratą, tapenada z kaparów i zielonych oliwek"
        },
        {
          "course": "Pierwsze danie",
          "dish": "Makaron calamarata z carbonarą z krewetek, solonymi pistacjami i chrupiącą 'ndują"
        },
        {
          "course": "Danie główne",
          "dish": "Powoli duszona, krucha irlandzka wołowina, redukcja z wina Refosco i tarta z ziemniaków na mleku"
        },
        {
          "course": "Deser",
          "dish": "Miękkie rzemieślnicze ciasto panettone z kremem mascarpone o zapachu limoncello"
        },
        {
          "course": "O północy",
          "dish": "Soczewica i cotechino"
        }
      ],
      "beverages": "Woda niegazowana i gazowana, espresso, butelka wina na każdych dwóch gości"
    },
    "faqs": [
      {
        "q": "Ile kosztuje Sylwester w Autodromo 2027 w Monzy?",
        "a": "Trzy opcje na osobę: {PRICES}.{EB} Przy płatności kartą doliczana jest opłata za usługę Concierge i transakcję (20%); to samo dotyczy linków do płatności na WhatsAppie pod numerem +39 351 912 7047. Stoliki i lounge na życzenie."
      },
      {
        "q": "Gdzie to jest i jak dojechać?",
        "a": "W Hospitality Building toru Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), na terenie Parku w Monzy, około 15 km na północ od Mediolanu. Wjazd bramą Porta Santa Maria delle Selve od strony Biassono; parking na miejscu jest kilka kroków dalej (10 € na miejscu)."
      },
      {
        "q": "Czy z biletem na imprezę mogę wejść także na piętro z kolacją?",
        "a": "Tak: każdy bilet daje wstęp na oba piętra i można swobodnie się między nimi przemieszczać. Kolacja serwowana do stołu odbywa się na pierwszym piętrze od 19:30, toast i impreza na drugim piętrze."
      },
      {
        "q": "Kto zagra i do której?",
        "a": "Nuel b2b Trevor o 22:00, Andrea Scaranna od 0:30 i Twenty Six od 2:00 do 4:00, z artystami na dwóch scenach; imprezę przygotowuje Pictura × GetBusy. Wydarzenie kończy się o 4:30."
      },
      {
        "q": "Co znajduje się w menu uroczystej kolacji?",
        "a": "Pięć dań serwowanych do stołu: sałatka z obsmażonych krewetek królewskich, risotto Carnaroli z papryką crusco i wędzoną burratą, makaron calamarata z carbonarą z krewetek, powoli duszona irlandzka wołowina z redukcją Refosco i ciasto panettone z kremem mascarpone. O północy soczewica i cotechino. Dostępne są menu wegetariańskie, bezglutenowe i bezlaktozowe."
      },
      {
        "q": "Czy obowiązuje dress code? Gdzie można się zatrzymać?",
        "a": "Elegancki dress code, tylko dla dorosłych, selekcja przy wejściu. Hotele w pobliżu: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) i AS Hotel Monza (viale Lombardia 76), wszystkie w Monzy."
      }
    ],
    "shots": [
      "Sylwestrowa uroczysta kolacja serwowana do stołu w Hospitality Building toru Autodromo Nazionale Monza",
      "Północny toast z widokiem na linię startową w Monzy",
      "Sylwestrowa impreza na dwóch scenach na Autodromo Nazionale Monza",
      "Goście w eleganckich zimowych strojach przy samochodach Midnight Club na linii startowej"
    ]
  },
  "ro": {
    "title": "Revelion la Autodromo 2027 în Monza · Marea Gală de Revelion la Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · joi, 31 decembrie 2026, de la 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, a doua ediție a Marii Gale de Revelion, la Hospitality Building din Autodromo Nazionale Monza, în Parcul Monza, la aproximativ 15 km de Milano, joi, 31 decembrie 2026. La primul etaj, de la 19:30, cină de gală servită la masă, cu spectacol; la etajul al doilea, de la 23:00, toast, numărătoare inversă de miezul nopții în interior și petrecere până la 4:00 cu Nuel b2b Trevor, Andrea Scaranna și Twenty Six pe două scene, organizată de Pictura × GetBusy. Ferestrele dau spre linia de start, cu mașinile Midnight Club. Trei variante pe persoană: {PRICES}.{EB} Orice bilet îți oferă acces la ambele etaje. Plătești cu cardul pe nightlifemilan.com (+20% taxe de serviciu Concierge și de tranzacție, cu Klarna, Scalapay, Affirm și Clearpay) sau printr-un link de plată pe WhatsApp la +39 351 912 7047. Mese și lounge-uri cu servire la sticlă, la cerere.",
    "musicAndFormat": "Cină de gală cu spectacol, apoi petrecere pe două scene · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · organizată de Pictura × GetBusy",
    "dressCode": "Elegant · selecție la intrare · doar pentru adulți (18+)",
    "sourceBasis": "Program, meniu, line-up și prețuri din fișa oficială a evenimentului, de la organizatori, pentru Capodanno in Autodromo 2027 (decembrie 2026).",
    "tiers": [
      {
        "label": "Cină de gală cu spectacol și petrecere",
        "short": "Cină de gală și petrecere",
        "details": "De la 19:30, la primul etaj: cină de gală servită la masă, cu spectacol, apă plată și minerală, cafea, o sticlă de vin la fiecare doi invitați și o băutură. La miezul nopții linte și cotechino, apoi petrecerea la etajul al doilea."
      },
      {
        "label": "Toast de Revelion și petrecere",
        "short": "Toast și petrecere",
        "details": "De la 23:00, la etajul al doilea: o băutură, un pahar de vin spumant, panettone, la miezul nopții linte și cotechino, numărătoare inversă în interior și petrecere până la sfârșitul nopții."
      },
      {
        "label": "Petrecere de Revelion cu o băutură",
        "short": "Petrecere cu o băutură",
        "details": "De la 0:30: intrare la petrecere cu DJ invitați și artiști pe două scene, cu o băutură inclusă."
      }
    ],
    "priceTpl": "{n} € de persoană",
    "amountTpl": "{n} €",
    "ebTpl": "early bird până pe 12 decembrie, apoi {n} €",
    "ebNote": " Prețuri early bird până pe 12 decembrie 2026, ora 23:59; de la 13 decembrie {P1}, {P2} și {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, primul și al doilea etaj · Via Santa Maria delle Selve 17, 20853 Biassono (MB), în Parcul Monza",
      "Joi, 31 decembrie 2026 · cina de la 19:30, toastul de la 23:00, petrecerea de la 0:30 până la 4:00",
      "Priveliște de la ferestre spre linia de start, cu mașinile Midnight Club (expuse între 18:00 și 23:00)",
      "Line-up: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · petrecere organizată de Pictura × GetBusy",
      "{PRICES} · plată cu cardul (+20%) sau printr-un link pe WhatsApp la +39 351 912 7047"
    ],
    "scheduleHeading": "Programul din 31 decembrie · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Se deschid porțile: expoziție cu mașinile Midnight Club pe linia de start (până la 23:00)"
      },
      {
        "time": "19:30",
        "label": "Primul etaj: cină de gală servită la masă, cu spectacol"
      },
      {
        "time": "22:00",
        "label": "DJ set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Etajul al doilea: toast cu o băutură, un pahar de vin spumant și panettone"
      },
      {
        "time": "00:00",
        "label": "Numărătoare inversă de miezul nopții în interior, linte și cotechino"
      },
      {
        "time": "00:30",
        "label": "Petrecere pe două scene: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six până la 4:00"
      },
      {
        "time": "04:30",
        "label": "Sfârșitul evenimentului"
      }
    ],
    "conditionsHeading": "Rezervare și plată · Capodanno in Autodromo 2027",
    "conditions": [
      "Locurile se confirmă doar cu plata cu cardul pe nightlifemilan.com (+20% taxe de serviciu Concierge și de tranzacție, cu Klarna, Scalapay, Affirm și Clearpay) sau cu linkul de plată al Concierge-ului pe WhatsApp la +39 351 912 7047.",
      "Biletele sunt nominale și ajung pe e-mail sau prin SMS: se arată de pe smartphone la intrare. Doar adulți, dress code elegant și selecție la intrare.",
      "Sunt disponibile meniuri vegetariene, fără gluten și fără lactoză: scrie-ne despre alergii și intoleranțe înainte de seară și le transmitem organizatorilor.",
      "Mese și lounge-uri cu servire la sticlă la etajul al doilea, la cerere, pe WhatsApp la +39 351 912 7047. Parcare în incintă, la câțiva pași de Hospitality Building (10 € la fața locului). În Parcul Monza sunt interzise artificiile și petardele."
    ],
    "menusHeading": "Meniul cinei de gală · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Cină de gală servită la masă",
      "courses": [
        {
          "course": "Aperitiv",
          "dish": "Salată cu creveți regali rumeniți, guacamole de mazăre și avocado, frunze mixte crocante, roșii cherry confiate și picături de busuioc"
        },
        {
          "course": "Felul întâi",
          "dish": "Risotto Carnaroli San Massimo reserve cu ardei crusco și burrata afumată, tapenadă de capere și măsline verzi"
        },
        {
          "course": "Felul întâi",
          "dish": "Paste calamarata cu carbonara de creveți, fistic sărat și 'nduja crocantă"
        },
        {
          "course": "Felul principal",
          "dish": "Vită irlandeză fragedă, gătită lent, reducere de vin Refosco și tartă de cartofi cu lapte"
        },
        {
          "course": "Desert",
          "dish": "Prăjitură moale artizanală cu panettone și cremă de mascarpone cu aromă de limoncello"
        },
        {
          "course": "La miezul nopții",
          "dish": "Linte și cotechino"
        }
      ],
      "beverages": "Apă plată și minerală, espresso, o sticlă de vin la fiecare doi invitați"
    },
    "faqs": [
      {
        "q": "Cât costă Revelionul la Autodromo 2027 în Monza?",
        "a": "Trei variante pe persoană: {PRICES}.{EB} La plata cu cardul se adaugă taxele de serviciu Concierge și de tranzacție (20%); același lucru se aplică linkurilor de plată pe WhatsApp la +39 351 912 7047. Mese și lounge-uri la cerere."
      },
      {
        "q": "Unde are loc și cum ajung?",
        "a": "La Hospitality Building din Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), în Parcul Monza, la aproximativ 15 km nord de Milano. Se intră pe poarta Porta Santa Maria delle Selve, dinspre Biassono; parcarea din incintă este la câțiva pași (10 € la fața locului)."
      },
      {
        "q": "Cu biletul de petrecere pot merge și la etajul cu cina?",
        "a": "Da: orice bilet îți oferă acces la ambele etaje și poți circula liber între ele. Cina servită la masă are loc la primul etaj de la 19:30, iar toastul și petrecerea la etajul al doilea."
      },
      {
        "q": "Cine cântă și până la ce oră?",
        "a": "Nuel b2b Trevor la 22:00, Andrea Scaranna de la 0:30 și Twenty Six de la 2:00 până la 4:00, cu artiști pe două scene; petrecerea este organizată de Pictura × GetBusy. Evenimentul se încheie la 4:30."
      },
      {
        "q": "Ce include meniul cinei de gală?",
        "a": "Cinci feluri servite la masă: salată cu creveți regali rumeniți, risotto Carnaroli cu ardei crusco și burrata afumată, paste calamarata cu carbonara de creveți, vită irlandeză gătită lent cu reducere de Refosco și prăjitură panettone cu cremă de mascarpone. La miezul nopții linte și cotechino. Sunt disponibile meniuri vegetariene, fără gluten și fără lactoză."
      },
      {
        "q": "Există dress code? Unde pot sta?",
        "a": "Dress code elegant, doar adulți, selecție la intrare. Hoteluri în apropiere: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) și AS Hotel Monza (viale Lombardia 76), toate în Monza."
      }
    ],
    "shots": [
      "Cină de gală de Revelion servită la masă la Hospitality Building din Autodromo Nazionale Monza",
      "Toast de miezul nopții, cu priveliște spre linia de start din Monza",
      "Petrecere de Revelion pe două scene la Autodromo Nazionale Monza",
      "Invitați în ținute elegante de iarnă lângă mașinile Midnight Club de pe linia de start"
    ]
  },
  "sk": {
    "title": "Silvester v Autodromo 2027 v Monze · Veľká silvestrovská gala na Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · štvrtok 31. decembra 2026, od 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, druhý ročník Veľkej silvestrovskej galy, v Hospitality Building areálu Autodromo Nazionale Monza, v parku Monza približne 15 km od Milána, vo štvrtok 31. decembra 2026. Na prvom poschodí od 19:30 slávnostná večera servírovaná k stolu so show; na druhom poschodí od 23:00 prípitok, odpočítavanie do polnoci vo vnútri a párty do 4:00 s Nuel b2b Trevor, Andrea Scaranna a Twenty Six na dvoch pódiách, pod kuratelou Pictura × GetBusy. Z okien je výhľad na štartovú rovinu s autami Midnight Club. Tri možnosti na osobu: {PRICES}.{EB} Každá vstupenka umožňuje vstup na obe poschodia. Zaplatiť môžete kartou na nightlifemilan.com (+20% poplatky za službu Concierge a transakciu, k dispozícii Klarna, Scalapay, Affirm a Clearpay) alebo cez platobný odkaz na WhatsAppe na čísle +39 351 912 7047. Stoly a lounge zóny s fľašovým servisom na požiadanie.",
    "musicAndFormat": "Slávnostná večera so show, potom párty na dvoch pódiách · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · pod kuratelou Pictura × GetBusy",
    "dressCode": "Elegantný outfit · výber pri vstupe · len pre dospelých (18+)",
    "sourceBasis": "Program, menu, line-up a ceny z oficiálneho informačného listu podujatia od organizátorov pre Capodanno in Autodromo 2027 (december 2026).",
    "tiers": [
      {
        "label": "Slávnostná večera so show a párty",
        "short": "Večera a párty",
        "details": "Od 19:30 na prvom poschodí: slávnostná večera servírovaná k stolu so show, neperlivá a perlivá voda, káva, fľaša vína na každých dvoch hostí a jeden drink. O polnoci šošovica a cotechino, potom párty na druhom poschodí."
      },
      {
        "label": "Silvestrovský prípitok a párty",
        "short": "Prípitok a párty",
        "details": "Od 23:00 na druhom poschodí: jeden drink, pohár sektu, panettone, o polnoci šošovica a cotechino, odpočítavanie vo vnútri a párty do konca noci."
      },
      {
        "label": "Silvestrovská párty s jedným drinkom",
        "short": "Párty s drinkom",
        "details": "Od 0:30: vstup na párty s hosťujúcimi DJ-mi a interpretmi na dvoch pódiách, jeden drink v cene."
      }
    ],
    "priceTpl": "{n} € na osobu",
    "amountTpl": "{n} €",
    "ebTpl": "early bird do 12. decembra, potom {n} €",
    "ebNote": " Ceny early bird do 12. decembra 2026 do 23:59; od 13. decembra {P1}, {P2} a {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, prvé a druhé poschodie · Via Santa Maria delle Selve 17, 20853 Biassono (MB), v parku Monza",
      "Štvrtok 31. decembra 2026 · večera od 19:30, prípitok od 23:00, párty od 0:30 do 4:00",
      "Výhľad z okien na štartovú rovinu s autami Midnight Club (vystavené od 18:00 do 23:00)",
      "Line-up: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · párty pod kuratelou Pictura × GetBusy",
      "{PRICES} · platba kartou (+20%) alebo cez odkaz na WhatsAppe na čísle +39 351 912 7047"
    ],
    "scheduleHeading": "Program 31. decembra · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Otvorenie brán: výstava áut Midnight Club na štartovej rovine (do 23:00)"
      },
      {
        "time": "19:30",
        "label": "Prvé poschodie: slávnostná večera servírovaná k stolu so show"
      },
      {
        "time": "22:00",
        "label": "DJ set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Druhé poschodie: prípitok s drinkom, pohárom sektu a panettone"
      },
      {
        "time": "00:00",
        "label": "Odpočítavanie do polnoci vo vnútri, šošovica a cotechino"
      },
      {
        "time": "00:30",
        "label": "Párty na dvoch pódiách: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six do 4:00"
      },
      {
        "time": "04:30",
        "label": "Koniec podujatia"
      }
    ],
    "conditionsHeading": "Rezervácia a platba · Capodanno in Autodromo 2027",
    "conditions": [
      "Miesta sa potvrdzujú iba platbou kartou na nightlifemilan.com (+20% poplatky za službu Concierge a transakciu, k dispozícii Klarna, Scalapay, Affirm a Clearpay) alebo platobným odkazom od Concierge na WhatsAppe na čísle +39 351 912 7047.",
      "Vstupenky sú osobné a prídu e-mailom alebo SMS správou: pri vstupe ich ukážte na smartfóne. Len pre dospelých, elegantný dress code a výber pri vstupe.",
      "K dispozícii sú vegetariánske, bezlepkové a bezlaktózové menu: napíšte nám o alergiách a intoleranciách pred večerom a odovzdáme ich organizátorom.",
      "Stoly a lounge zóny s fľašovým servisom na druhom poschodí na požiadanie cez WhatsApp na čísle +39 351 912 7047. Parkovanie priamo v areáli pár krokov od Hospitality Building (10 € na mieste). V parku Monza sú zakázané ohňostroje a petardy."
    ],
    "menusHeading": "Menu slávnostnej večere · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Slávnostná večera servírovaná k stolu",
      "courses": [
        {
          "course": "Predjedlo",
          "dish": "Šalát s opečenými kráľovskými krevetami, hrášková a avokádová guacamole, chrumkavý mix listov, konfitované cherry paradajky a kvapky bazalky"
        },
        {
          "course": "Prvý chod",
          "dish": "Rizoto Carnaroli San Massimo reserve s papričkou crusco a údenou burratou, tapenáda z kaparov a zelených olív"
        },
        {
          "course": "Prvý chod",
          "dish": "Cestoviny calamarata s krevetovou carbonarou, solenými pistáciami a chrumkavou 'nduja"
        },
        {
          "course": "Hlavný chod",
          "dish": "Pomaly varené jemné írske hovädzie, redukcia z vína Refosco a mliečny zemiakový koláč"
        },
        {
          "course": "Dezert",
          "dish": "Mäkký remeselný koláč panettone s mascarpone krémom s vôňou limoncella"
        },
        {
          "course": "O polnoci",
          "dish": "Šošovica a cotechino"
        }
      ],
      "beverages": "Neperlivá a perlivá voda, espresso, fľaša vína na každých dvoch hostí"
    },
    "faqs": [
      {
        "q": "Koľko stojí Silvester v Autodromo 2027 v Monze?",
        "a": "Tri možnosti na osobu: {PRICES}.{EB} Pri platbe kartou sa pripočítajú poplatky za službu Concierge a transakciu (20%); to isté platí pre platobné odkazy na WhatsAppe na čísle +39 351 912 7047. Stoly a lounge zóny na požiadanie."
      },
      {
        "q": "Kde to je a ako sa tam dostanem?",
        "a": "V Hospitality Building areálu Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), v parku Monza, približne 15 km severne od Milána. Vjazd je cez bránu Porta Santa Maria delle Selve zo strany Biassono; parkovisko v areáli je pár krokov odtiaľ (10 € na mieste)."
      },
      {
        "q": "Môžem sa so vstupenkou na párty dostať aj na poschodie s večerou?",
        "a": "Áno: každá vstupenka umožňuje vstup na obe poschodia a môžete sa medzi nimi voľne pohybovať. Servírovaná večera je na prvom poschodí od 19:30, prípitok a párty na druhom poschodí."
      },
      {
        "q": "Kto bude hrať a dokedy?",
        "a": "Nuel b2b Trevor o 22:00, Andrea Scaranna od 0:30 a Twenty Six od 2:00 do 4:00, s interpretmi na dvoch pódiách; párty je pod kuratelou Pictura × GetBusy. Podujatie sa končí o 4:30."
      },
      {
        "q": "Čo obsahuje menu slávnostnej večere?",
        "a": "Päť chodov servírovaných k stolu: šalát s opečenými kráľovskými krevetami, rizoto Carnaroli s papričkou crusco a údenou burratou, cestoviny calamarata s krevetovou carbonarou, pomaly varené írske hovädzie s redukciou Refosco a koláč panettone s mascarpone krémom. O polnoci šošovica a cotechino. K dispozícii sú vegetariánske, bezlepkové a bezlaktózové menu."
      },
      {
        "q": "Platí dress code? Kde sa môžem ubytovať?",
        "a": "Elegantný dress code, len pre dospelých, výber pri vstupe. Hotely v okolí: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) a AS Hotel Monza (viale Lombardia 76), všetky v Monze."
      }
    ],
    "shots": [
      "Silvestrovská slávnostná večera servírovaná k stolu v Hospitality Building areálu Autodromo Nazionale Monza",
      "Polnočný prípitok s výhľadom na štartovú rovinu v Monze",
      "Silvestrovská párty na dvoch pódiách na Autodromo Nazionale Monza",
      "Hostia v elegantných zimných outfitoch pri autách Midnight Club na štartovej rovine"
    ]
  },
  "sl": {
    "title": "Silvestrovo na Autodromu 2027 v Monzi · Veliki silvestrski gala na Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · četrtek, 31. december 2026, od 19.30",
    "descriptionTpl": "Capodanno in Autodromo 2027, druga izdaja velikega silvestrskega gala večera, v Hospitality Buildingu dirkališča Autodromo Nazionale Monza, v parku Monza, približno 15 km od Milana, v četrtek, 31. decembra 2026. V prvem nadstropju od 19.30 postrežena gala večerja s predstavo; v drugem nadstropju od 23.00 nazdravljanje, silvestrsko odštevanje v zaprtem prostoru in zabava do 4. ure zjutraj z Nuel b2b Trevor, Andrea Scaranna in Twenty Six na dveh odrih, pod okriljem Pictura × GetBusy. Skozi okna se odpira pogled na štartno vrsto z avtomobili Midnight Club. Tri možnosti na osebo: {PRICES}.{EB} Z vsako vstopnico imate dostop do obeh nadstropij. Plačilo s kartico na nightlifemilan.com (+20 % storitev concierge in transakcijski stroški, na voljo Klarna, Scalapay, Affirm in Clearpay), tudi s plačilno povezavo prek WhatsAppa na +39 351 912 7047. Mize in salone s steklenično strežbo organiziramo na zahtevo.",
    "musicAndFormat": "Gala večerja s predstavo, nato zabava na dveh odrih · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · pod okriljem Pictura × GetBusy",
    "dressCode": "Elegantno · izbor na vhodu · samo za polnoletne (18+)",
    "sourceBasis": "Program, jedilnik, nastopajoči in cene iz uradne dogodkovne predstavitve organizatorja prireditve Capodanno in Autodromo 2027 (december 2026).",
    "tiers": [
      {
        "label": "Gala večerja s predstavo in zabava",
        "short": "Gala večerja in zabava",
        "details": "Od 19.30 v prvem nadstropju: postrežena gala večerja s predstavo, negazirana in gazirana voda, kava, steklenica vina na vsaki dve osebi in ena pijača. Ob polnoči leča in cotechino, nato zabava v drugem nadstropju."
      },
      {
        "label": "Silvestrska nazdravitev in zabava",
        "short": "Nazdravitev in zabava",
        "details": "Od 23.00 v drugem nadstropju: ena pijača, kozarec penine, panettone, ob polnoči leča in cotechino, odštevanje v zaprtem prostoru in zabava do konca noči."
      },
      {
        "label": "Silvestrska zabava z eno pijačo",
        "short": "Zabava s pijačo",
        "details": "Od 0.30: vstop na zabavo z gostujočimi DJ-ji in nastopajočimi na dveh odrih, ena pijača vključena."
      }
    ],
    "priceTpl": "{n} € na osebo",
    "amountTpl": "{n} €",
    "ebTpl": "early bird do 12. decembra, nato {n} €",
    "ebNote": " Cene early bird veljajo do 12. decembra 2026 do 23.59; od 13. decembra {P1}, {P2} in {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, prvo in drugo nadstropje · Via Santa Maria delle Selve 17, 20853 Biassono (MB), v parku Monza",
      "Četrtek, 31. december 2026 · večerja od 19.30, nazdravitev od 23.00, zabava od 0.30 do 4.00",
      "Pogled z oken na štartno vrsto z avtomobili Midnight Club (na ogled od 18.00 do 23.00)",
      "Nastopajoči: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · zabava pod okriljem Pictura × GetBusy",
      "{PRICES} · plačilo s kartico (+20 %) ali prek povezave na WhatsAppu +39 351 912 7047"
    ],
    "scheduleHeading": "Program 31. decembra · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Odprtje vrat: razstava avtomobilov Midnight Club na štartni vrsti (do 23.00)"
      },
      {
        "time": "19:30",
        "label": "Prvo nadstropje: postrežena gala večerja s predstavo"
      },
      {
        "time": "22:00",
        "label": "DJ set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Drugo nadstropje: nazdravitev s pijačo, kozarcem penine in panettonejem"
      },
      {
        "time": "00:00",
        "label": "Polnočno odštevanje v zaprtem prostoru, leča in cotechino"
      },
      {
        "time": "00:30",
        "label": "Zabava na dveh odrih: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six do 4.00"
      },
      {
        "time": "04:30",
        "label": "Konec dogodka"
      }
    ],
    "conditionsHeading": "Rezervacija in plačilo · Capodanno in Autodromo 2027",
    "conditions": [
      "Mesta so potrjena šele s plačilom s kartico na nightlifemilan.com (+20 % storitev concierge in transakcijski stroški, na voljo Klarna, Scalapay, Affirm in Clearpay) ali s plačilno povezavo concierge službe prek WhatsAppa na +39 351 912 7047.",
      "Vstopnica je osebna in prispe po e-pošti ali SMS-u: ob vhodu jo pokažete na pametnem telefonu. Samo za polnoletne, elegantna oblačila in izbor na vhodu.",
      "Na voljo so vegetarijanski jedilniki ter jedilniki brez glutena in brez laktoze: pred večerom nam sporočite alergije in intolerance, mi pa jih posredujemo organizatorju.",
      "Mize in salone s steklenično strežbo v drugem nadstropju na zahtevo prek WhatsAppa na +39 351 912 7047. Parkirišče na prizorišču je nekaj korakov od Hospitality Buildinga (10 € na kraju samem). V parku Monza so ognjemeti in petarde prepovedani."
    ],
    "menusHeading": "Jedilnik gala večerje · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Postrežena gala večerja",
      "courses": [
        {
          "course": "Predjed",
          "dish": "Solata s popečenimi kraljevimi kozicami, guacamole iz graška in avokada, hrustljava mešana solata, konfiriran češnjev paradižnik in kapljice bazilike"
        },
        {
          "course": "Prva jed",
          "dish": "Rižota Carnaroli riserva San Massimo s crusco papriko in dimljeno burrato, tapenada iz kaper in zelenih oliv"
        },
        {
          "course": "Prva jed",
          "dish": "Calamarata s kozicami v karbonarni omaki, slani pistacijev drobljenec in hrustljava 'nduja"
        },
        {
          "course": "Glavna jed",
          "dish": "Počasi kuhano nežno irsko goveje meso, redukcija iz vina Refosco in krompirjeva tortica z mlekom"
        },
        {
          "course": "Sladica",
          "dish": "Mehka tortica iz obrtniškega panettoneja s kremo iz mascarponeja z vonjem po limoncellu"
        },
        {
          "course": "Ob polnoči",
          "dish": "Leča in cotechino"
        }
      ],
      "beverages": "Negazirana in gazirana voda, espresso, steklenica vina na vsaki dve osebi"
    },
    "faqs": [
      {
        "q": "Koliko stane silvestrovo na Autodromu 2027 v Monzi?",
        "a": "Tri možnosti na osebo: {PRICES}.{EB} Pri plačilu s kartico se doda storitev concierge in transakcijski stroški (20 %); enako velja za plačilne povezave prek WhatsAppa na +39 351 912 7047. Mize in saloni na zahtevo."
      },
      {
        "q": "Kje je prizorišče in kako pridem tja?",
        "a": "V Hospitality Buildingu dirkališča Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), v parku Monza, približno 15 km severno od Milana. Vstop je skozi Porta Santa Maria delle Selve na strani Biassona; parkirišče na prizorišču je nekaj korakov stran (10 € na kraju samem)."
      },
      {
        "q": "Ali lahko z vstopnico za zabavo pridem tudi v nadstropje z večerjo?",
        "a": "Da: z vsako vstopnico imate dostop do obeh nadstropij in se lahko prosto selite med njima. Postrežena večerja je v prvem nadstropju od 19.30, nazdravitev in zabava v drugem nadstropju."
      },
      {
        "q": "Kdo nastopa in do kdaj?",
        "a": "Nuel b2b Trevor ob 22.00, Andrea Scaranna od 0.30 in Twenty Six od 2.00 do 4.00, z nastopajočimi na dveh odrih; zabavo pripravlja Pictura × GetBusy. Dogodek se konča ob 4.30."
      },
      {
        "q": "Kaj je na jedilniku gala večerje?",
        "a": "Pet postreženih jedi: solata s popečenimi kraljevimi kozicami, rižota Carnaroli s crusco papriko in dimljeno burrato, calamarata s kozicami v karbonarni omaki, počasi kuhano irsko goveje meso z redukcijo Refosco in tortica iz panettoneja s kremo iz mascarponeja. Ob polnoči leča in cotechino. Na voljo so vegetarijanski jedilniki ter jedilniki brez glutena in brez laktoze."
      },
      {
        "q": "Ali je predpisana obleka? Kje lahko prenočim?",
        "a": "Elegantna oblačila, samo za polnoletne, izbor na vhodu. Hoteli v bližini: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) in AS Hotel Monza (viale Lombardia 76), vsi v Monzi."
      }
    ],
    "shots": [
      "Postrežena silvestrska gala večerja v Hospitality Buildingu dirkališča Autodromo Nazionale Monza",
      "Polnočna nazdravitev s pogledom na štartno vrsto v Monzi",
      "Silvestrska zabava na dveh odrih na Autodromo Nazionale Monza",
      "Gostje v elegantnih zimskih oblačilih pred avtomobili Midnight Club na štartni vrsti"
    ]
  },
  "sv": {
    "title": "Nyårsafton på Autodromo 2027 i Monza · Stor nyårsgala på Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · torsdag 31 december 2026, från kl. 19.30",
    "descriptionTpl": "Capodanno in Autodromo 2027, andra upplagan av den stora nyårsgalan, i Hospitality Building på Autodromo Nazionale Monza, i Monzaparken cirka 15 km från Milano, torsdag 31 december 2026. På första våningen serveras från kl. 19.30 en galamiddag vid bordet med show; på andra våningen från kl. 23.00 skål, nedräkning till midnatt inomhus och fest till kl. 04.00 med Nuel b2b Trevor, Andrea Scaranna och Twenty Six på två scener, i regi av Pictura × GetBusy. Från fönstren ser man ut över startgriden med Midnight Clubs bilar. Tre alternativ per person: {PRICES}.{EB} Med alla biljetter kommer du in på båda våningarna. Betala med kort på nightlifemilan.com (+20 % Conciergeservice och transaktionsavgifter, med Klarna, Scalapay, Affirm och Clearpay), även via betallänk på WhatsApp +39 351 912 7047. Bord och loungeplatser med flaskservering på förfrågan.",
    "musicAndFormat": "Galamiddag med show, sedan fest på två scener · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · i regi av Pictura × GetBusy",
    "dressCode": "Elegant klädsel · urval i dörren · endast för vuxna (18+)",
    "sourceBasis": "Program, meny, artister och priser från arrangörens officiella eventblad för Capodanno in Autodromo 2027 (december 2026).",
    "tiers": [
      {
        "label": "Galamiddag med show och fest",
        "short": "Galamiddag och fest",
        "details": "Från kl. 19.30 på första våningen: serverad galamiddag med show, vatten med och utan kolsyra, kaffe, en flaska vin per två gäster och en drink. Vid midnatt linser och cotechino, därefter fest på andra våningen."
      },
      {
        "label": "Nyårsskål och fest",
        "short": "Skål och fest",
        "details": "Från kl. 23.00 på andra våningen: en drink, ett glas mousserande vin, panettone, linser och cotechino vid midnatt, nedräkning inomhus och fest till natten är slut."
      },
      {
        "label": "Nyårsfest med en drink",
        "short": "Fest med drink",
        "details": "Från kl. 00.30: inträde till festen med gäst-DJ:s och artister på två scener, en drink ingår."
      }
    ],
    "priceTpl": "{n} € per person",
    "amountTpl": "{n} €",
    "ebTpl": "early bird till 12 december, därefter {n} €",
    "ebNote": " Early bird-priser till 12 december 2026 kl. 23.59; från 13 december {P1}, {P2} och {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, första och andra våningen · Via Santa Maria delle Selve 17, 20853 Biassono (MB), i Monzaparken",
      "Torsdag 31 december 2026 · middag från kl. 19.30, skål från kl. 23.00, fest från kl. 00.30 till 04.00",
      "Utsikt från fönstren över startgriden med Midnight Clubs bilar (utställning kl. 18.00 till 23.00)",
      "Artister: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · festen i regi av Pictura × GetBusy",
      "{PRICES} · betala med kort (+20 %) eller via länk på WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Program 31 december · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Portarna öppnar: Midnight Clubs bilar ställs ut på startgriden (till kl. 23.00)"
      },
      {
        "time": "19:30",
        "label": "Första våningen: serverad galamiddag med show"
      },
      {
        "time": "22:00",
        "label": "DJ-set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Andra våningen: skål med drink, ett glas mousserande vin och panettone"
      },
      {
        "time": "00:00",
        "label": "Nedräkning till midnatt inomhus, linser och cotechino"
      },
      {
        "time": "00:30",
        "label": "Fest på två scener: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six till kl. 04.00"
      },
      {
        "time": "04:30",
        "label": "Evenemanget slutar"
      }
    ],
    "conditionsHeading": "Bokning och betalning · Capodanno in Autodromo 2027",
    "conditions": [
      "Platserna bekräftas först när du har betalat med kort på nightlifemilan.com (+20 % Conciergeservice och transaktionsavgifter, med Klarna, Scalapay, Affirm och Clearpay) eller via Conciergens betallänk på WhatsApp +39 351 912 7047.",
      "Biljetten är personlig och skickas via e-post eller sms: visa den på smartphonen i entrén. Endast för vuxna, elegant klädsel och urval i dörren.",
      "Vegetarisk, glutenfri och laktosfri meny finns: skriv till oss om allergier och intoleranser före kvällen så för vi dem vidare till arrangören.",
      "Bord och loungeplatser med flaskservering på andra våningen på förfrågan via WhatsApp +39 351 912 7047. Parkering på området några steg från Hospitality Building (10 € på plats). Fyrverkerier och smällare är förbjudna i Monzaparken."
    ],
    "menusHeading": "Meny för galamiddagen · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Serverad galamiddag",
      "courses": [
        {
          "course": "Förrätt",
          "dish": "Sallad med stekt kungsräka, guacamole på ärtor och avokado, knaprig bladsallad, konfiterade körsbärstomater och droppar av basilika"
        },
        {
          "course": "Första rätt",
          "dish": "Carnarolirisotto reserva San Massimo med crusco-paprika och rökt burrata, tapenad på kapris och gröna oliver"
        },
        {
          "course": "Första rätt",
          "dish": "Calamarata med räkor i carbonarasås, saltad pistage och knaprig 'nduja"
        },
        {
          "course": "Varmrätt",
          "dish": "Långsamt tillagad mör irländsk nötkött, reduktion på Refosco och potatistartlett på mjölk"
        },
        {
          "course": "Dessert",
          "dish": "Len tårta på hantverksmässig panettone med mascarponekräm doftande av limoncello"
        },
        {
          "course": "Vid midnatt",
          "dish": "Linser och cotechino"
        }
      ],
      "beverages": "Vatten med och utan kolsyra, espresso, en flaska vin per två gäster"
    },
    "faqs": [
      {
        "q": "Vad kostar nyårsafton på Autodromo 2027 i Monza?",
        "a": "Tre alternativ per person: {PRICES}.{EB} Vid kortbetalning tillkommer Conciergeservice och transaktionsavgifter (20 %); detsamma gäller betallänkar på WhatsApp +39 351 912 7047. Bord och loungeplatser på förfrågan."
      },
      {
        "q": "Var ligger det och hur tar jag mig dit?",
        "a": "I Hospitality Building på Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), inne i Monzaparken, cirka 15 km norr om Milano. Man kommer in genom Porta Santa Maria delle Selve på Biassonosidan; parkeringen på området ligger några steg bort (10 € på plats)."
      },
      {
        "q": "Kan jag med en festbiljett också gå till våningen med middagen?",
        "a": "Ja: med alla biljetter kommer du in på båda våningarna och kan röra dig fritt mellan dem. Den serverade middagen hålls på första våningen från kl. 19.30, skålen och festen på andra våningen."
      },
      {
        "q": "Vem spelar och till vilken tid?",
        "a": "Nuel b2b Trevor kl. 22.00, Andrea Scaranna från kl. 00.30 och Twenty Six från kl. 02.00 till 04.00, med artister på två scener; festen är i regi av Pictura × GetBusy. Evenemanget slutar kl. 04.30."
      },
      {
        "q": "Vad serveras på galamiddagen?",
        "a": "Fem serverade rätter: sallad med stekt kungsräka, Carnarolirisotto med crusco-paprika och rökt burrata, calamarata med räkor i carbonarasås, långsamt tillagat irländskt nötkött med Refosco-reduktion och en panettonetårta med mascarponekräm. Vid midnatt linser och cotechino. Vegetarisk, glutenfri och laktosfri meny finns."
      },
      {
        "q": "Finns det en klädkod? Var kan jag övernatta?",
        "a": "Elegant klädsel, endast för vuxna, urval i dörren. Hotell i närheten: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) och AS Hotel Monza (viale Lombardia 76), alla i Monza."
      }
    ],
    "shots": [
      "Serverad nyårsgalamiddag i Hospitality Building på Autodromo Nazionale Monza",
      "Skål vid midnatt med utsikt över startgriden i Monza",
      "Nyårsfest på två scener på Autodromo Nazionale Monza",
      "Gäster i eleganta vinterkläder framför Midnight Clubs bilar på startgriden"
    ]
  },
  "no": {
    "title": "Nyttårsaften på Autodromo 2027 i Monza · Stor nyttårsgalla på Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · torsdag 31. desember 2026, fra kl. 19.30",
    "descriptionTpl": "Capodanno in Autodromo 2027, andre utgave av den store nyttårsgallaen, i Hospitality Building på Autodromo Nazionale Monza, i Monzaparken omtrent 15 km fra Milano, torsdag 31. desember 2026. I første etasje serveres det fra kl. 19.30 en gallamiddag ved bordet med show; i andre etasje fra kl. 23.00 skål, nedtelling til midnatt innendørs og fest til kl. 04.00 med Nuel b2b Trevor, Andrea Scaranna og Twenty Six på to scener, i regi av Pictura × GetBusy. Fra vinduene ser du ut over startoppstillingen med bilene fra Midnight Club. Tre alternativer per person: {PRICES}.{EB} Alle billetter gir tilgang til begge etasjene. Betal med kort på nightlifemilan.com (+20 % Conciergeservice og transaksjonsgebyrer, med Klarna, Scalapay, Affirm og Clearpay), også via betalingslenke på WhatsApp +39 351 912 7047. Bord og loungeplasser med flaskeservering på forespørsel.",
    "musicAndFormat": "Gallamiddag med show, deretter fest på to scener · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · i regi av Pictura × GetBusy",
    "dressCode": "Elegant antrekk · utvalg i døra · kun for voksne (18+)",
    "sourceBasis": "Program, meny, artister og priser fra arrangørens offisielle eventark for Capodanno in Autodromo 2027 (desember 2026).",
    "tiers": [
      {
        "label": "Gallamiddag med show og fest",
        "short": "Gallamiddag og fest",
        "details": "Fra kl. 19.30 i første etasje: servert gallamiddag med show, vann med og uten kullsyre, kaffe, én flaske vin per to gjester og én drink. Ved midnatt linser og cotechino, deretter fest i andre etasje."
      },
      {
        "label": "Nyttårsskål og fest",
        "short": "Skål og fest",
        "details": "Fra kl. 23.00 i andre etasje: én drink, et glass musserende vin, panettone, linser og cotechino ved midnatt, nedtelling innendørs og fest til natten er over."
      },
      {
        "label": "Nyttårsfest med én drink",
        "short": "Fest med drink",
        "details": "Fra kl. 00.30: inngang til festen med gjeste-DJ-er og artister på to scener, én drink inkludert."
      }
    ],
    "priceTpl": "{n} € per person",
    "amountTpl": "{n} €",
    "ebTpl": "early bird til 12. desember, deretter {n} €",
    "ebNote": " Early bird-priser til 12. desember 2026 kl. 23.59; fra 13. desember {P1}, {P2} og {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, første og andre etasje · Via Santa Maria delle Selve 17, 20853 Biassono (MB), i Monzaparken",
      "Torsdag 31. desember 2026 · middag fra kl. 19.30, skål fra kl. 23.00, fest fra kl. 00.30 til 04.00",
      "Utsikt fra vinduene over startoppstillingen med bilene fra Midnight Club (utstilt fra kl. 18.00 til 23.00)",
      "Artister: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · festen i regi av Pictura × GetBusy",
      "{PRICES} · betal med kort (+20 %) eller via lenke på WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Program 31. desember · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Portene åpner: bilene fra Midnight Club utstilt på startoppstillingen (til kl. 23.00)"
      },
      {
        "time": "19:30",
        "label": "Første etasje: servert gallamiddag med show"
      },
      {
        "time": "22:00",
        "label": "DJ-sett: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Andre etasje: skål med drink, et glass musserende vin og panettone"
      },
      {
        "time": "00:00",
        "label": "Nedtelling til midnatt innendørs, linser og cotechino"
      },
      {
        "time": "00:30",
        "label": "Fest på to scener: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six til kl. 04.00"
      },
      {
        "time": "04:30",
        "label": "Arrangementet slutter"
      }
    ],
    "conditionsHeading": "Booking og betaling · Capodanno in Autodromo 2027",
    "conditions": [
      "Plassene bekreftes først når du har betalt med kort på nightlifemilan.com (+20 % Conciergeservice og transaksjonsgebyrer, med Klarna, Scalapay, Affirm og Clearpay) eller via betalingslenken fra Concierge på WhatsApp +39 351 912 7047.",
      "Billetten er personlig og kommer på e-post eller SMS: vis den på smarttelefonen i inngangen. Kun for voksne, elegant antrekk og utvalg i døra.",
      "Vegetarisk, glutenfri og laktosefri meny er tilgjengelig: send oss allergier og intoleranser før kvelden, så sender vi dem videre til arrangøren.",
      "Bord og loungeplasser med flaskeservering i andre etasje på forespørsel via WhatsApp +39 351 912 7047. Parkering på området få skritt fra Hospitality Building (10 € på stedet). Fyrverkeri og knallerter er forbudt i Monzaparken."
    ],
    "menusHeading": "Meny for gallamiddagen · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Servert gallamiddag",
      "courses": [
        {
          "course": "Forrett",
          "dish": "Salat med stekte kongereker, guacamole av erter og avokado, sprø bladsalat, konfiterte cherrytomater og dråper av basilikum"
        },
        {
          "course": "Første rett",
          "dish": "Carnaroli-risotto riserva San Massimo med crusco-paprika og røkt burrata, tapenade av kapers og grønne oliven"
        },
        {
          "course": "Første rett",
          "dish": "Calamarata med reker i carbonarasaus, saltet pistasj og sprø 'nduja"
        },
        {
          "course": "Hovedrett",
          "dish": "Langtidsstekt mør irsk biff, reduksjon av Refosco og potetterte på melk"
        },
        {
          "course": "Dessert",
          "dish": "Myk kake av håndlaget panettone med mascarponekrem med duft av limoncello"
        },
        {
          "course": "Ved midnatt",
          "dish": "Linser og cotechino"
        }
      ],
      "beverages": "Vann med og uten kullsyre, espresso, én flaske vin per to gjester"
    },
    "faqs": [
      {
        "q": "Hva koster nyttårsaften på Autodromo 2027 i Monza?",
        "a": "Tre alternativer per person: {PRICES}.{EB} Ved kortbetaling kommer Conciergeservice og transaksjonsgebyrer (20 %) i tillegg; det samme gjelder betalingslenker på WhatsApp +39 351 912 7047. Bord og loungeplasser på forespørsel."
      },
      {
        "q": "Hvor er det, og hvordan kommer jeg dit?",
        "a": "I Hospitality Building på Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), inne i Monzaparken, omtrent 15 km nord for Milano. Man kommer inn gjennom Porta Santa Maria delle Selve på Biassono-siden; parkeringen på området ligger få skritt unna (10 € på stedet)."
      },
      {
        "q": "Kan jeg med festbillett også gå til etasjen med middagen?",
        "a": "Ja: alle billetter gir tilgang til begge etasjene, og du kan bevege deg fritt mellom dem. Den serverte middagen er i første etasje fra kl. 19.30, skål og fest i andre etasje."
      },
      {
        "q": "Hvem spiller, og til hvilken tid?",
        "a": "Nuel b2b Trevor kl. 22.00, Andrea Scaranna fra kl. 00.30 og Twenty Six fra kl. 02.00 til 04.00, med artister på to scener; festen er i regi av Pictura × GetBusy. Arrangementet slutter kl. 04.30."
      },
      {
        "q": "Hva står på menyen til gallamiddagen?",
        "a": "Fem serverte retter: salat med stekte kongereker, Carnaroli-risotto med crusco-paprika og røkt burrata, calamarata med reker i carbonarasaus, langtidsstekt irsk biff med Refosco-reduksjon og panettonekake med mascarponekrem. Ved midnatt linser og cotechino. Vegetarisk, glutenfri og laktosefri meny er tilgjengelig."
      },
      {
        "q": "Er det en kleskode? Hvor kan jeg overnatte?",
        "a": "Elegant kleskode, kun for voksne, utvalg i døra. Hoteller i nærheten: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) og AS Hotel Monza (viale Lombardia 76), alle i Monza."
      }
    ],
    "shots": [
      "Servert nyttårsgallamiddag i Hospitality Building på Autodromo Nazionale Monza",
      "Skål ved midnatt med utsikt over startoppstillingen i Monza",
      "Nyttårsfest på to scener på Autodromo Nazionale Monza",
      "Gjester i elegante vinterantrekk foran bilene fra Midnight Club på startoppstillingen"
    ]
  },
  "is": {
    "title": "Gamlárskvöld á Autodromo 2027 í Monza · Glæsilegt gamlárskvöldsgala á Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · fimmtudagur 31. desember 2026, frá kl. 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, önnur útgáfa glæsilega gamlárskvöldsgalans, í Hospitality Building á Autodromo Nazionale Monza, í Monza-garðinum um 15 km frá Mílanó, fimmtudaginn 31. desember 2026. Á fyrstu hæð er frá kl. 19:30 borinn fram hátíðarkvöldverður við borð með sýningu; á annarri hæð frá kl. 23:00 skál, niðurtalning til miðnættis innandyra og veisla til kl. 4:00 með Nuel b2b Trevor, Andrea Scaranna og Twenty Six á tveimur sviðum, í umsjón Pictura × GetBusy. Úr gluggunum sést yfir ráslínuna með bílum Midnight Club. Þrír valkostir á mann: {PRICES}.{EB} Með öllum miðum kemstu inn á báðar hæðirnar. Greiðsla með korti á nightlifemilan.com (+20% Concierge-þjónusta og færslugjöld, með Klarna, Scalapay, Affirm og Clearpay), einnig með greiðsluhlekk á WhatsApp +39 351 912 7047. Borð og setustofur með flöskuþjónustu eftir beiðni.",
    "musicAndFormat": "Hátíðarkvöldverður með sýningu, síðan veisla á tveimur sviðum · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · í umsjón Pictura × GetBusy",
    "dressCode": "Fínn klæðnaður · val við dyrnar · aðeins fyrir fullorðna (18+)",
    "sourceBasis": "Dagskrá, matseðill, flytjendur og verð úr opinberu viðburðarblaði skipuleggjenda Capodanno in Autodromo 2027 (desember 2026).",
    "tiers": [
      {
        "label": "Hátíðarkvöldverður með sýningu og veisla",
        "short": "Hátíðarkvöldverður og veisla",
        "details": "Frá kl. 19:30 á fyrstu hæð: borinn fram hátíðarkvöldverður með sýningu, vatn með og án kolsýru, kaffi, ein vínflaska á hverja tvo gesti og einn drykkur. Á miðnætti linsubaunir og cotechino, síðan veisla á annarri hæð."
      },
      {
        "label": "Nýársskál og veisla",
        "short": "Skál og veisla",
        "details": "Frá kl. 23:00 á annarri hæð: einn drykkur, glas af freyðivíni, panettone, linsubaunir og cotechino á miðnætti, niðurtalning innandyra og veisla fram á nótt."
      },
      {
        "label": "Nýársveisla með einum drykk",
        "short": "Veisla með drykk",
        "details": "Frá kl. 00:30: aðgangur að veislunni með gestaplötusnúðum og flytjendum á tveimur sviðum, einn drykkur innifalinn."
      }
    ],
    "priceTpl": "{n} € á mann",
    "amountTpl": "{n} €",
    "ebTpl": "early bird til 12. desember, síðan {n} €",
    "ebNote": " Early bird verð gilda til 12. desember 2026 kl. 23:59; frá 13. desember {P1}, {P2} og {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, fyrsta og önnur hæð · Via Santa Maria delle Selve 17, 20853 Biassono (MB), í Monza-garðinum",
      "Fimmtudagur 31. desember 2026 · kvöldverður frá kl. 19:30, skál frá kl. 23:00, veisla frá kl. 00:30 til 4:00",
      "Útsýni úr gluggunum yfir ráslínuna með bílum Midnight Club (til sýnis frá kl. 18:00 til 23:00)",
      "Flytjendur: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · veislan í umsjón Pictura × GetBusy",
      "{PRICES} · greiðsla með korti (+20%) eða með hlekk á WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Dagskrá 31. desember · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Hliðin opnuð: bílar Midnight Club til sýnis á ráslínunni (til kl. 23:00)"
      },
      {
        "time": "19:30",
        "label": "Fyrsta hæð: borinn fram hátíðarkvöldverður með sýningu"
      },
      {
        "time": "22:00",
        "label": "DJ-sett: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Önnur hæð: skál með drykk, glasi af freyðivíni og panettone"
      },
      {
        "time": "00:00",
        "label": "Niðurtalning til miðnættis innandyra, linsubaunir og cotechino"
      },
      {
        "time": "00:30",
        "label": "Veisla á tveimur sviðum: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six til kl. 4:00"
      },
      {
        "time": "04:30",
        "label": "Viðburðinum lýkur"
      }
    ],
    "conditionsHeading": "Bókun og greiðsla · Capodanno in Autodromo 2027",
    "conditions": [
      "Sæti eru aðeins staðfest með kortagreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og færslugjöld, með Klarna, Scalapay, Affirm og Clearpay) eða með greiðsluhlekk frá Concierge á WhatsApp +39 351 912 7047.",
      "Miðinn er persónulegur og berst með tölvupósti eða SMS: sýndu hann í snjallsímanum við innganginn. Aðeins fyrir fullorðna, fínn klæðnaður og val við dyrnar.",
      "Grænmetis-, glútenlausir og laktósalausir matseðlar eru í boði: sendu okkur upplýsingar um ofnæmi og óþol fyrir kvöldið og við komum þeim áfram til skipuleggjenda.",
      "Borð og setustofur með flöskuþjónustu á annarri hæð eftir beiðni á WhatsApp +39 351 912 7047. Bílastæði á svæðinu í nokkurra skrefa fjarlægð frá Hospitality Building (10 € á staðnum). Flugeldar og kínverjar eru bannaðir í Monza-garðinum."
    ],
    "menusHeading": "Matseðill hátíðarkvöldverðarins · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Borinn fram hátíðarkvöldverður",
      "courses": [
        {
          "course": "Forréttur",
          "dish": "Salat með snöggsteiktum risarækjum, guacamole úr baunum og avókadó, stökkt blandað salat, confit kirsuberjatómatar og basilíkudropar"
        },
        {
          "course": "Fyrri aðalréttur",
          "dish": "Carnaroli-risotto riserva San Massimo með crusco-papriku og reyktu burrata, tapenade úr kapers og grænum ólífum"
        },
        {
          "course": "Fyrri aðalréttur",
          "dish": "Calamarata með rækjum í carbonara-sósu, söltuðum pistasíum og stökku 'nduja"
        },
        {
          "course": "Aðalréttur",
          "dish": "Hægeldað meyrt írskt nautakjöt, Refosco-vínsósa og kartöflubaka með mjólk"
        },
        {
          "course": "Eftirréttur",
          "dish": "Mjúk terta úr handgerðu panettone með mascarpone-rjóma með limoncello-ilm"
        },
        {
          "course": "Á miðnætti",
          "dish": "Linsubaunir og cotechino"
        }
      ],
      "beverages": "Vatn með og án kolsýru, espresso, ein vínflaska á hverja tvo gesti"
    },
    "faqs": [
      {
        "q": "Hvað kostar gamlárskvöld á Autodromo 2027 í Monza?",
        "a": "Þrír valkostir á mann: {PRICES}.{EB} Við kortagreiðslu bætast við Concierge-þjónusta og færslugjöld (20%); það sama gildir um greiðsluhlekki á WhatsApp +39 351 912 7047. Borð og setustofur eftir beiðni."
      },
      {
        "q": "Hvar er þetta og hvernig kemst ég þangað?",
        "a": "Í Hospitality Building á Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), inni í Monza-garðinum, um 15 km norðan við Mílanó. Gengið er inn um Porta Santa Maria delle Selve Biassono-megin; bílastæði á svæðinu eru í nokkurra skrefa fjarlægð (10 € á staðnum)."
      },
      {
        "q": "Kemst ég á hæðina með kvöldverðinum ef ég er með veislumiða?",
        "a": "Já: með öllum miðum kemstu inn á báðar hæðirnar og getur farið frjálslega á milli. Borinn fram kvöldverður er á fyrstu hæð frá kl. 19:30, skál og veisla á annarri hæð."
      },
      {
        "q": "Hverjir spila og til hvenær?",
        "a": "Nuel b2b Trevor kl. 22:00, Andrea Scaranna frá kl. 00:30 og Twenty Six frá kl. 02:00 til 4:00, með flytjendum á tveimur sviðum; veislan er í umsjón Pictura × GetBusy. Viðburðinum lýkur kl. 04:30."
      },
      {
        "q": "Hvað er á matseðli hátíðarkvöldverðarins?",
        "a": "Fimm réttir bornir fram við borð: salat með snöggsteiktum risarækjum, Carnaroli-risotto með crusco-papriku og reyktu burrata, calamarata með rækjum í carbonara-sósu, hægeldað írskt nautakjöt með Refosco-sósu og panettone-terta með mascarpone-rjóma. Á miðnætti linsubaunir og cotechino. Grænmetis-, glútenlausir og laktósalausir matseðlar eru í boði."
      },
      {
        "q": "Er klæðaburður? Hvar get ég gist?",
        "a": "Fínn klæðnaður, aðeins fyrir fullorðna, val við dyrnar. Hótel í grenndinni: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) og AS Hotel Monza (viale Lombardia 76), öll í Monza."
      }
    ],
    "shots": [
      "Borinn fram gamlárskvöldsverður í Hospitality Building á Autodromo Nazionale Monza",
      "Skál á miðnætti með útsýni yfir ráslínuna í Monza",
      "Gamlárskvöldsveisla á tveimur sviðum á Autodromo Nazionale Monza",
      "Gestir í fínum vetrarfatnaði fyrir framan bíla Midnight Club á ráslínunni"
    ]
  },
  "uk": {
    "title": "Зустріч Нового року на Autodromo 2027 у Monza · Гранд-гала Нового року на Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · четвер, 31 грудня 2026 року, з 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, друге видання гранд-гала Нового року, в Hospitality Building на Autodromo Nazionale Monza, у парку Monza приблизно за 15 км від Мілана, у четвер, 31 грудня 2026 року. На першому поверсі з 19:30 гала-вечеря з обслуговуванням за столом і шоу; на другому поверсі з 23:00 тост, зворотний відлік до опівночі в приміщенні та вечірка до 4:00 з Nuel b2b Trevor, Andrea Scaranna і Twenty Six на двох сценах, за організації Pictura × GetBusy. З вікон відкривається вид на стартову решітку з автомобілями Midnight Club. Три формати на особу: {PRICES}.{EB} З будь-яким квитком можна потрапити на обидва поверхи. Оплата карткою на nightlifemilan.com (+20% Concierge-сервіс і комісії за транзакції, доступні Klarna, Scalapay, Affirm і Clearpay), також за посиланням на оплату у WhatsApp +39 351 912 7047. Столи та лаунж-зони з обслуговуванням пляшками за запитом.",
    "musicAndFormat": "Гала-вечеря з шоу, потім вечірка на двох сценах · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · за організації Pictura × GetBusy",
    "dressCode": "Елегантний одяг · відбір на вході · лише для повнолітніх (18+)",
    "sourceBasis": "Програма, меню, лайн-ап і ціни з офіційної афіші організаторів Capodanno in Autodromo 2027 (грудень 2026 року).",
    "tiers": [
      {
        "label": "Гала-вечеря з шоу та вечірка",
        "short": "Гала-вечеря і вечірка",
        "details": "З 19:30 на першому поверсі: гала-вечеря з обслуговуванням за столом і шоу, вода з газом і без газу, кава, пляшка вина на двох гостей і один напій. Опівночі сочевиця та cotechino, потім вечірка на другому поверсі."
      },
      {
        "label": "Новорічний тост і вечірка",
        "short": "Тост і вечірка",
        "details": "З 23:00 на другому поверсі: один напій, келих ігристого, panettone, сочевиця та cotechino опівночі, зворотний відлік у приміщенні та вечірка до кінця ночі."
      },
      {
        "label": "Новорічна вечірка з одним напоєм",
        "short": "Вечірка з напоєм",
        "details": "З 00:30: вхід на вечірку з гостьовими діджеями та виконавцями на двох сценах, один напій включено."
      }
    ],
    "priceTpl": "{n} € з особи",
    "amountTpl": "{n} €",
    "ebTpl": "early bird до 12 грудня, потім {n} €",
    "ebNote": " Ціни early bird діють до 12 грудня 2026 року до 23:59; з 13 грудня {P1}, {P2} і {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, перший і другий поверхи · Via Santa Maria delle Selve 17, 20853 Biassono (MB), у парку Monza",
      "Четвер, 31 грудня 2026 року · вечеря з 19:30, тост з 23:00, вечірка з 00:30 до 4:00",
      "Вид з вікон на стартову решітку з автомобілями Midnight Club (виставка з 18:00 до 23:00)",
      "Лайн-ап: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · вечірка за організації Pictura × GetBusy",
      "{PRICES} · оплата карткою (+20%) або за посиланням у WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Програма 31 грудня · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Відкриття воріт: виставка автомобілів Midnight Club на стартовій решітці (до 23:00)"
      },
      {
        "time": "19:30",
        "label": "Перший поверх: гала-вечеря з обслуговуванням за столом і шоу"
      },
      {
        "time": "22:00",
        "label": "DJ-сет: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Другий поверх: тост з напоєм, келихом ігристого та panettone"
      },
      {
        "time": "00:00",
        "label": "Зворотний відлік до опівночі в приміщенні, сочевиця та cotechino"
      },
      {
        "time": "00:30",
        "label": "Вечірка на двох сценах: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six до 4:00"
      },
      {
        "time": "04:30",
        "label": "Завершення події"
      }
    ],
    "conditionsHeading": "Бронювання та оплата · Capodanno in Autodromo 2027",
    "conditions": [
      "Місця підтверджуються лише після оплати карткою на nightlifemilan.com (+20% Concierge-сервіс і комісії за транзакції, доступні Klarna, Scalapay, Affirm і Clearpay) або за посиланням на оплату від Concierge у WhatsApp +39 351 912 7047.",
      "Квиток іменний і надходить електронною поштою або в SMS: покажіть його зі смартфона на вході. Лише для повнолітніх, елегантний дрес-код і відбір на вході.",
      "Доступні вегетаріанське меню, меню без глютену та без лактози: напишіть нам про алергії та непереносимість до вечора, і ми передамо їх організаторам.",
      "Столи та лаунж-зони з обслуговуванням пляшками на другому поверсі за запитом у WhatsApp +39 351 912 7047. Парковка на території за кілька кроків від Hospitality Building (10 € на місці). Феєрверки та петарди в парку Monza заборонені."
    ],
    "menusHeading": "Меню гала-вечері · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Гала-вечеря з обслуговуванням за столом",
      "courses": [
        {
          "course": "Закуска",
          "dish": "Салат з обсмаженими королівськими креветками, гуакамоле з гороху й авокадо, хрусткий мікс салатів, конфіровані помідори черрі та краплі базиліка"
        },
        {
          "course": "Перша страва",
          "dish": "Різото Carnaroli riserva San Massimo з перцем crusco та копченою burrata, тапенада з каперсів і зелених оливок"
        },
        {
          "course": "Перша страва",
          "dish": "Calamarata з креветками в соусі карбонара, солоними фісташками та хрусткою 'nduja"
        },
        {
          "course": "Основна страва",
          "dish": "Ніжна ірландська яловичина повільного приготування, редукція з Refosco і тарт з картоплі на молоці"
        },
        {
          "course": "Десерт",
          "dish": "М'який пиріг з ремісничого panettone з кремом маскарпоне з ароматом limoncello"
        },
        {
          "course": "Опівночі",
          "dish": "Сочевиця та cotechino"
        }
      ],
      "beverages": "Вода з газом і без газу, еспресо, пляшка вина на двох гостей"
    },
    "faqs": [
      {
        "q": "Скільки коштує зустріч Нового року на Autodromo 2027 у Monza?",
        "a": "Три формати на особу: {PRICES}.{EB} Під час оплати карткою додається Concierge-сервіс і комісії за транзакції (20%); те саме стосується посилань на оплату у WhatsApp +39 351 912 7047. Столи та лаунж-зони за запитом."
      },
      {
        "q": "Де це відбувається і як дістатися?",
        "a": "В Hospitality Building на Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), всередині парку Monza, приблизно за 15 км на північ від Мілана. Вхід через Porta Santa Maria delle Selve з боку Biassono; парковка на території за кілька кроків (10 € на місці)."
      },
      {
        "q": "Чи можна з квитком на вечірку піднятися й на поверх з вечерею?",
        "a": "Так: з будь-яким квитком можна потрапити на обидва поверхи й вільно переходити між ними. Вечеря з обслуговуванням за столом на першому поверсі з 19:30, тост і вечірка на другому поверсі."
      },
      {
        "q": "Хто виступає і до котрої години?",
        "a": "Nuel b2b Trevor о 22:00, Andrea Scaranna з 00:30 і Twenty Six з 02:00 до 4:00, з виконавцями на двох сценах; вечірку організовує Pictura × GetBusy. Подія завершується о 04:30."
      },
      {
        "q": "Що подають на гала-вечері?",
        "a": "П'ять страв з обслуговуванням за столом: салат з обсмаженими королівськими креветками, різото Carnaroli з перцем crusco та копченою burrata, calamarata з креветками в соусі карбонара, ірландська яловичина повільного приготування з редукцією Refosco і пиріг з panettone з кремом маскарпоне. Опівночі сочевиця та cotechino. Доступні вегетаріанське меню, меню без глютену та без лактози."
      },
      {
        "q": "Чи є дрес-код? Де можна переночувати?",
        "a": "Елегантний дрес-код, лише для повнолітніх, відбір на вході. Готелі поруч: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) та AS Hotel Monza (viale Lombardia 76), усі в Monza."
      }
    ],
    "shots": [
      "Новорічна гала-вечеря з обслуговуванням за столом в Hospitality Building на Autodromo Nazionale Monza",
      "Опівнічний тост з видом на стартову решітку в Monza",
      "Новорічна вечірка на двох сценах на Autodromo Nazionale Monza",
      "Гості в елегантному зимовому вбранні біля автомобілів Midnight Club на стартовій решітці"
    ]
  },
  "sq": {
    "title": "Pritja e Vitit të Ri në Autodromo 2027 në Monza · Gala e madhe e Vitit të Ri në Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · e enjte, 31 dhjetor 2026, nga ora 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, edicioni i dytë i galës së madhe të Vitit të Ri, në Hospitality Building të Autodromo Nazionale Monza, brenda Parkut të Monzës, rreth 15 km nga Milano, të enjten më 31 dhjetor 2026. Në katin e parë nga ora 19:30 darka e galasë e shërbyer në tavolinë me shfaqje; në katin e dytë nga ora 23:00 dolli, numërimi mbrapsht i mesnatës brenda dhe festë deri në ora 4:00 me Nuel b2b Trevor, Andrea Scaranna dhe Twenty Six në dy skena, nën kujdesin e Pictura × GetBusy. Nga dritaret shihet linja e nisjes me makinat e Midnight Club. Tri opsione për person: {PRICES}.{EB} Me çdo biletë hyhet në të dy katet. Pagesa me kartë në nightlifemilan.com (+20% Shërbimi Concierge & tarifat e transaksionit, me Klarna, Scalapay, Affirm dhe Clearpay), edhe me lidhje pagese në WhatsApp +39 351 912 7047. Tavolina dhe salla lounge me shërbim shishesh me kërkesë.",
    "musicAndFormat": "Darkë gala me shfaqje, pastaj festë në dy skena · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · nën kujdesin e Pictura × GetBusy",
    "dressCode": "Elegant · përzgjedhje në hyrje · vetëm për të rritur (18+)",
    "sourceBasis": "Programi, menuja, lineup-i dhe çmimet nga fleta zyrtare e eventit të organizatorëve të Capodanno in Autodromo 2027 (dhjetor 2026).",
    "tiers": [
      {
        "label": "Darkë Gala me shfaqje dhe festë",
        "short": "Darkë Gala & festë",
        "details": "Nga ora 19:30 në katin e parë: darkë gala e shërbyer në tavolinë me shfaqje, ujë natyral dhe me gaz, kafe, një shishe verë për çdo dy mysafirë dhe një pije. Në mesnatë thjerrëza dhe cotechino, pastaj festa në katin e dytë."
      },
      {
        "label": "Dolli e Vitit të Ri dhe festë",
        "short": "Dolli & festë",
        "details": "Nga ora 23:00 në katin e dytë: një pije, një flaut me shampanjë të shkumëzuar, panettone, thjerrëza dhe cotechino në mesnatë, numërim mbrapsht brenda dhe festë deri në fund të natës."
      },
      {
        "label": "Festë e Vitit të Ri me një pije",
        "short": "Festë me pije",
        "details": "Nga ora 00:30: hyrje në festë me DJ mysafirë dhe interpretues në dy skena, një pije e përfshirë."
      }
    ],
    "priceTpl": "{n} € për person",
    "amountTpl": "{n} €",
    "ebTpl": "early bird deri më 12 dhjetor, pastaj {n} €",
    "ebNote": " Çmimet early bird deri më 12 dhjetor 2026 në ora 23:59; nga 13 dhjetori {P1}, {P2} dhe {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, kati i parë dhe i dytë · Via Santa Maria delle Selve 17, 20853 Biassono (MB), brenda Parkut të Monzës",
      "E enjte, 31 dhjetor 2026 · darka nga ora 19:30, dollia nga ora 23:00, festa nga ora 00:30 deri në 4:00",
      "Pamje nga dritaret drejt linjës së nisjes me makinat e Midnight Club (të ekspozuara nga ora 18:00 deri në 23:00)",
      "Lineup: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · festa nën kujdesin e Pictura × GetBusy",
      "{PRICES} · pagesë me kartë (+20%) ose me lidhje në WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Programi i 31 dhjetorit · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Hapen portat: ekspozitë e makinave të Midnight Club në linjën e nisjes (deri në ora 23:00)"
      },
      {
        "time": "19:30",
        "label": "Kati i parë: darkë gala e shërbyer në tavolinë me shfaqje"
      },
      {
        "time": "22:00",
        "label": "DJ set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Kati i dytë: dolli me një pije, flaut shampanjë të shkumëzuar dhe panettone"
      },
      {
        "time": "00:00",
        "label": "Numërimi mbrapsht i mesnatës brenda, thjerrëza dhe cotechino"
      },
      {
        "time": "00:30",
        "label": "Festë në dy skena: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six deri në ora 4:00"
      },
      {
        "time": "04:30",
        "label": "Fundi i eventit"
      }
    ],
    "conditionsHeading": "Rezervimi dhe pagesa · Capodanno in Autodromo 2027",
    "conditions": [
      "Vendet konfirmohen vetëm me pagesë me kartë në nightlifemilan.com (+20% Shërbimi Concierge & tarifat e transaksionit, me Klarna, Scalapay, Affirm dhe Clearpay) ose me lidhjen e pagesës nga Concierge në WhatsApp +39 351 912 7047.",
      "Bileta është nominale dhe vjen me email ose SMS: shfaqeni nga smartfoni në hyrje. Vetëm për të rritur, veshje elegante dhe përzgjedhje në hyrje.",
      "Ofrohen menu vegjetariane, pa gluten dhe pa laktozë: na shkruani për alergjitë dhe intolerancat përpara natës dhe ua përcjellim organizatorëve.",
      "Tavolina dhe salla lounge me shërbim shishesh në katin e dytë me kërkesë në WhatsApp +39 351 912 7047. Parkim brenda zonës, disa hapa nga Hospitality Building (10 € në vend). Në Parkun e Monzës janë të ndaluara fishekzjarret dhe petardat."
    ],
    "menusHeading": "Menuja e Darkës Gala · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Darkë gala e shërbyer në tavolinë",
      "courses": [
        {
          "course": "Antipastë",
          "dish": "Sallatë me karkaleca mbretërore të skuqura shkurt, guacamole me bizele dhe avokado, sallatë e përzier krokante, domate qershi confit dhe pika borziloku"
        },
        {
          "course": "Pjata e parë",
          "dish": "Rizoto Carnaroli riserva San Massimo me spec crusco dhe burrata të tymosur, tapenadë me kaperi dhe ullinj të gjelbër"
        },
        {
          "course": "Pjata e parë",
          "dish": "Calamarata me karkaleca në salcë carbonara, fëstëkë të kripur dhe 'nduja krokante"
        },
        {
          "course": "Pjata kryesore",
          "dish": "Mish viçi irlandez i butë i gatuar ngadalë, reduktim me verë Refosco dhe tartë patatesh me qumësht"
        },
        {
          "course": "Ëmbëlsirë",
          "dish": "Tortë e butë me panettone artizanal dhe krem mascarpone me aromë limoncello"
        },
        {
          "course": "Në mesnatë",
          "dish": "Thjerrëza dhe cotechino"
        }
      ],
      "beverages": "Ujë natyral dhe me gaz, espresso, një shishe verë për çdo dy mysafirë"
    },
    "faqs": [
      {
        "q": "Sa kushton Pritja e Vitit të Ri në Autodromo 2027 në Monza?",
        "a": "Tri opsione për person: {PRICES}.{EB} Në pagesën me kartë shtohet Shërbimi Concierge & tarifat e transaksionit (20%); e njëjta gjë vlen për lidhjet e pagesës në WhatsApp +39 351 912 7047. Tavolina dhe salla lounge me kërkesë."
      },
      {
        "q": "Ku zhvillohet dhe si arrihet?",
        "a": "Në Hospitality Building të Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), brenda Parkut të Monzës, rreth 15 km në veri të Milanos. Hyhet nga Porta Santa Maria delle Selve, nga ana e Biassonos; parkimi brenda zonës është disa hapa larg (10 € në vend)."
      },
      {
        "q": "Me biletën e festës mund të ngjitem edhe në katin e darkës?",
        "a": "Po: me çdo biletë hyhet në të dy katet dhe lëvizet lirisht mes tyre. Darka e shërbyer është në katin e parë nga ora 19:30, dollia dhe festa në katin e dytë."
      },
      {
        "q": "Kush performon dhe deri në çfarë ore?",
        "a": "Nuel b2b Trevor në orën 22:00, Andrea Scaranna nga ora 00:30 dhe Twenty Six nga ora 02:00 deri në 4:00, me interpretues në dy skena; festën e kujdeset Pictura × GetBusy. Eventi përfundon në orën 04:30."
      },
      {
        "q": "Çfarë përmban menuja e Darkës Gala?",
        "a": "Pesë pjata të shërbyera në tavolinë: sallatë me karkaleca mbretërore të skuqura shkurt, rizoto Carnaroli me spec crusco dhe burrata të tymosur, calamarata me karkaleca në salcë carbonara, mish viçi irlandez i gatuar ngadalë me reduktim Refosco dhe tortë panettone me krem mascarpone. Në mesnatë thjerrëza dhe cotechino. Ofrohen menu vegjetariane, pa gluten dhe pa laktozë."
      },
      {
        "q": "A ka kod veshjeje? Ku mund të qëndroj?",
        "a": "Kod veshjeje elegant, vetëm për të rritur, përzgjedhje në hyrje. Hotele afër: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) dhe AS Hotel Monza (viale Lombardia 76), të gjitha në Monza."
      }
    ],
    "shots": [
      "Darkë gala e Vitit të Ri e shërbyer në tavolinë në Hospitality Building të Autodromo Nazionale Monza",
      "Dolli në mesnatë me pamje nga linja e nisjes në Monza",
      "Festa e Vitit të Ri në dy skena në Autodromo Nazionale Monza",
      "Mysafirë me veshje elegante dimërore para makinave të Midnight Club në linjën e nisjes"
    ]
  },
  "sr": {
    "title": "Doček Nove godine na Autodromu 2027 u Monzi · Veliki novogodišnji gala na Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · četvrtak, 31. decembar 2026, od 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, drugo izdanje velikog novogodišnjeg gala večera, u Hospitality Buildingu Autodromo Nazionale Monza, u parku Monza, oko 15 km od Milana, u četvrtak, 31. decembra 2026. Na prvom spratu od 19:30 gala večera služena za stolom uz predstavu; na drugom spratu od 23:00 nazdravljanje, odbrojavanje do ponoći u zatvorenom prostoru i žurka do 4:00 uz Nuel b2b Trevor, Andrea Scaranna i Twenty Six na dve bine, u organizaciji Pictura × GetBusy. Sa prozora se vidi startna linija sa automobilima Midnight Club. Tri opcije po osobi: {PRICES}.{EB} Sa svakom ulaznicom ulazi se na oba sprata. Plaćanje karticom na nightlifemilan.com (+20% Concierge usluga i troškovi transakcije, uz Klarna, Scalapay, Affirm i Clearpay), takođe preko linka za plaćanje na WhatsAppu +39 351 912 7047. Stolovi i lounge zone sa posluživanjem flaša na zahtev.",
    "musicAndFormat": "Gala večera uz predstavu, zatim žurka na dve bine · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · u organizaciji Pictura × GetBusy",
    "dressCode": "Elegantno · selekcija na ulazu · samo za punoletne (18+)",
    "sourceBasis": "Program, meni, nastupajući i cene iz zvanične najave organizatora događaja Capodanno in Autodromo 2027 (decembar 2026).",
    "tiers": [
      {
        "label": "Gala večera uz predstavu i žurka",
        "short": "Gala večera i žurka",
        "details": "Od 19:30 na prvom spratu: gala večera služena za stolom uz predstavu, negazirana i gazirana voda, kafa, flaša vina na svaka dva gosta i jedno piće. U ponoć sočivo i cotechino, zatim žurka na drugom spratu."
      },
      {
        "label": "Novogodišnje nazdravljanje i žurka",
        "short": "Nazdravljanje i žurka",
        "details": "Od 23:00 na drugom spratu: jedno piće, čaša penušavog vina, panettone, sočivo i cotechino u ponoć, odbrojavanje u zatvorenom prostoru i žurka do kraja noći."
      },
      {
        "label": "Novogodišnja žurka sa jednim pićem",
        "short": "Žurka sa pićem",
        "details": "Od 00:30: ulaz na žurku uz gostujuće DJ-eve i izvođače na dve bine, jedno piće uključeno."
      }
    ],
    "priceTpl": "{n} € po osobi",
    "amountTpl": "{n} €",
    "ebTpl": "early bird do 12. decembra, zatim {n} €",
    "ebNote": " Early bird cene važe do 12. decembra 2026. do 23:59; od 13. decembra {P1}, {P2} i {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, prvi i drugi sprat · Via Santa Maria delle Selve 17, 20853 Biassono (MB), u parku Monza",
      "Četvrtak, 31. decembar 2026. · večera od 19:30, nazdravljanje od 23:00, žurka od 00:30 do 4:00",
      "Pogled sa prozora na startnu liniju sa automobilima Midnight Club (izložba od 18:00 do 23:00)",
      "Nastupaju: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · žurka u organizaciji Pictura × GetBusy",
      "{PRICES} · plaćanje karticom (+20%) ili preko linka na WhatsAppu +39 351 912 7047"
    ],
    "scheduleHeading": "Program 31. decembra · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Otvaranje kapija: izložba automobila Midnight Club na startnoj liniji (do 23:00)"
      },
      {
        "time": "19:30",
        "label": "Prvi sprat: gala večera služena za stolom uz predstavu"
      },
      {
        "time": "22:00",
        "label": "DJ set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Drugi sprat: nazdravljanje uz piće, čašu penušavog vina i panettone"
      },
      {
        "time": "00:00",
        "label": "Odbrojavanje do ponoći u zatvorenom prostoru, sočivo i cotechino"
      },
      {
        "time": "00:30",
        "label": "Žurka na dve bine: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six do 4:00"
      },
      {
        "time": "04:30",
        "label": "Kraj događaja"
      }
    ],
    "conditionsHeading": "Rezervacija i plaćanje · Capodanno in Autodromo 2027",
    "conditions": [
      "Mesta se potvrđuju samo plaćanjem karticom na nightlifemilan.com (+20% Concierge usluga i troškovi transakcije, uz Klarna, Scalapay, Affirm i Clearpay) ili preko linka za plaćanje Concierge službe na WhatsAppu +39 351 912 7047.",
      "Ulaznica je lična i stiže putem e-pošte ili SMS-a: na ulazu se pokazuje sa pametnog telefona. Samo za punoletne, elegantan dress code i selekcija na ulazu.",
      "Dostupni su vegetarijanski meniji, meniji bez glutena i bez laktoze: pošaljite nam alergije i netolerancije pre večeri, a mi ih prosleđujemo organizatoru.",
      "Stolovi i lounge zone sa posluživanjem flaša na drugom spratu na zahtev preko WhatsAppa na +39 351 912 7047. Parking u krugu kompleksa na nekoliko koraka od Hospitality Buildinga (10 € na licu mesta). U parku Monza zabranjeni su vatromet i petarde."
    ],
    "menusHeading": "Meni gala večere · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Gala večera služena za stolom",
      "courses": [
        {
          "course": "Predjelo",
          "dish": "Salata sa kratko pečenim kraljevskim škampima, guacamole od graška i avokada, hrskava mešana salata, konfitirani čeri paradajz i kapi bosiljka"
        },
        {
          "course": "Prvo jelo",
          "dish": "Rižoto Carnaroli riserva San Massimo sa crusco paprikom i dimljenom burratom, tapenada od kapra i zelenih maslina"
        },
        {
          "course": "Prvo jelo",
          "dish": "Calamarata sa škampima u karbonara sosu, slanim pistaćima i hrskavom 'nduja"
        },
        {
          "course": "Glavno jelo",
          "dish": "Sporo kuvano nežno irsko juneće meso, redukcija od vina Refosco i tart od krompira sa mlekom"
        },
        {
          "course": "Desert",
          "dish": "Mekana torta od zanatskog panettonea sa kremom od mascarponea sa mirisom limoncella"
        },
        {
          "course": "U ponoć",
          "dish": "Sočivo i cotechino"
        }
      ],
      "beverages": "Negazirana i gazirana voda, espreso, flaša vina na svaka dva gosta"
    },
    "faqs": [
      {
        "q": "Koliko košta doček Nove godine na Autodromu 2027 u Monzi?",
        "a": "Tri opcije po osobi: {PRICES}.{EB} Pri plaćanju karticom dodaju se Concierge usluga i troškovi transakcije (20%); isto važi za linkove za plaćanje na WhatsAppu +39 351 912 7047. Stolovi i lounge zone na zahtev."
      },
      {
        "q": "Gde se održava i kako doći?",
        "a": "U Hospitality Buildingu Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), unutar parka Monza, oko 15 km severno od Milana. Ulazi se kroz Porta Santa Maria delle Selve, sa strane Biassona; parking u krugu kompleksa je na nekoliko koraka (10 € na licu mesta)."
      },
      {
        "q": "Mogu li sa ulaznicom za žurku da odem i na sprat sa večerom?",
        "a": "Da: sa svakom ulaznicom ulazi se na oba sprata i može se slobodno prelaziti sa jednog na drugi. Služena večera je na prvom spratu od 19:30, nazdravljanje i žurka na drugom spratu."
      },
      {
        "q": "Ko nastupa i do kada?",
        "a": "Nuel b2b Trevor u 22:00, Andrea Scaranna od 00:30 i Twenty Six od 02:00 do 4:00, uz izvođače na dve bine; žurku organizuje Pictura × GetBusy. Događaj se završava u 04:30."
      },
      {
        "q": "Šta je na meniju gala večere?",
        "a": "Pet služenih jela: salata sa kratko pečenim kraljevskim škampima, rižoto Carnaroli sa crusco paprikom i dimljenom burratom, calamarata sa škampima u karbonara sosu, sporo kuvano irsko juneće meso sa redukcijom od Refosca i torta od panettonea sa kremom od mascarponea. U ponoć sočivo i cotechino. Dostupni su vegetarijanski meniji, meniji bez glutena i bez laktoze."
      },
      {
        "q": "Postoji li dress code? Gde mogu da prenoćim?",
        "a": "Elegantan dress code, samo za punoletne, selekcija na ulazu. Hoteli u blizini: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) i AS Hotel Monza (viale Lombardia 76), svi u Monzi."
      }
    ],
    "shots": [
      "Novogodišnja gala večera služena za stolom u Hospitality Buildingu Autodromo Nazionale Monza",
      "Ponoćno nazdravljanje sa pogledom na startnu liniju u Monzi",
      "Novogodišnja žurka na dve bine na Autodromo Nazionale Monza",
      "Gosti u elegantnoj zimskoj odeći ispred automobila Midnight Club na startnoj liniji"
    ]
  },
  "bs": {
    "title": "Doček Nove godine na Autodromu 2027 u Monzi · Veliki novogodišnji gala na Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · četvrtak, 31. decembar 2026, od 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, drugo izdanje velike novogodišnje gala večeri, u Hospitality Buildingu Autodromo Nazionale Monza, u parku Monza, oko 15 km od Milana, u četvrtak, 31. decembra 2026. Na prvom spratu od 19:30 gala večera posluživana za stolom uz predstavu; na drugom spratu od 23:00 zdravica, odbrojavanje do ponoći u zatvorenom prostoru i žurka do 4:00 uz Nuel b2b Trevor, Andrea Scaranna i Twenty Six na dvije scene, u organizaciji Pictura × GetBusy. Kroz prozore se vidi startna linija s automobilima Midnight Club. Tri opcije po osobi: {PRICES}.{EB} Sa svakom ulaznicom ulazi se na oba sprata. Plaćanje karticom na nightlifemilan.com (+20% Concierge usluga i troškovi transakcije, uz Klarna, Scalapay, Affirm i Clearpay), također putem linka za plaćanje na WhatsAppu +39 351 912 7047. Stolovi i lounge zone s posluživanjem flaša na zahtjev.",
    "musicAndFormat": "Gala večera uz predstavu, zatim žurka na dvije scene · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · u organizaciji Pictura × GetBusy",
    "dressCode": "Elegantno · selekcija na ulazu · samo za punoljetne (18+)",
    "sourceBasis": "Program, meni, izvođači i cijene iz službene najave organizatora događaja Capodanno in Autodromo 2027 (decembar 2026).",
    "tiers": [
      {
        "label": "Gala večera uz predstavu i žurka",
        "short": "Gala večera i žurka",
        "details": "Od 19:30 na prvom spratu: gala večera posluživana za stolom uz predstavu, negazirana i gazirana voda, kafa, flaša vina na svaka dva gosta i jedno piće. U ponoć sočivo i cotechino, zatim žurka na drugom spratu."
      },
      {
        "label": "Novogodišnja zdravica i žurka",
        "short": "Zdravica i žurka",
        "details": "Od 23:00 na drugom spratu: jedno piće, čaša pjenušavog vina, panettone, sočivo i cotechino u ponoć, odbrojavanje u zatvorenom prostoru i žurka do kraja noći."
      },
      {
        "label": "Novogodišnja žurka s jednim pićem",
        "short": "Žurka s pićem",
        "details": "Od 00:30: ulaz na žurku uz gostujuće DJ-eve i izvođače na dvije scene, jedno piće uključeno."
      }
    ],
    "priceTpl": "{n} € po osobi",
    "amountTpl": "{n} €",
    "ebTpl": "early bird do 12. decembra, zatim {n} €",
    "ebNote": " Early bird cijene važe do 12. decembra 2026. do 23:59; od 13. decembra {P1}, {P2} i {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, prvi i drugi sprat · Via Santa Maria delle Selve 17, 20853 Biassono (MB), u parku Monza",
      "Četvrtak, 31. decembar 2026. · večera od 19:30, zdravica od 23:00, žurka od 00:30 do 4:00",
      "Pogled s prozora na startnu liniju s automobilima Midnight Club (izložba od 18:00 do 23:00)",
      "Nastupaju: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · žurka u organizaciji Pictura × GetBusy",
      "{PRICES} · plaćanje karticom (+20%) ili putem linka na WhatsAppu +39 351 912 7047"
    ],
    "scheduleHeading": "Program 31. decembra · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Otvaranje kapija: izložba automobila Midnight Club na startnoj liniji (do 23:00)"
      },
      {
        "time": "19:30",
        "label": "Prvi sprat: gala večera posluživana za stolom uz predstavu"
      },
      {
        "time": "22:00",
        "label": "DJ set: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Drugi sprat: zdravica uz piće, čašu pjenušavog vina i panettone"
      },
      {
        "time": "00:00",
        "label": "Odbrojavanje do ponoći u zatvorenom prostoru, sočivo i cotechino"
      },
      {
        "time": "00:30",
        "label": "Žurka na dvije scene: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six do 4:00"
      },
      {
        "time": "04:30",
        "label": "Kraj događaja"
      }
    ],
    "conditionsHeading": "Rezervacija i plaćanje · Capodanno in Autodromo 2027",
    "conditions": [
      "Mjesta se potvrđuju samo plaćanjem karticom na nightlifemilan.com (+20% Concierge usluga i troškovi transakcije, uz Klarna, Scalapay, Affirm i Clearpay) ili putem linka za plaćanje Concierge službe na WhatsAppu +39 351 912 7047.",
      "Ulaznica je lična i stiže putem e-pošte ili SMS-a: na ulazu se pokazuje s pametnog telefona. Samo za punoljetne, elegantan dress code i selekcija na ulazu.",
      "Dostupni su vegetarijanski meniji, meniji bez glutena i bez laktoze: pošaljite nam alergije i netolerancije prije večeri, a mi ih prosljeđujemo organizatoru.",
      "Stolovi i lounge zone s posluživanjem flaša na drugom spratu na zahtjev putem WhatsAppa na +39 351 912 7047. Parking u krugu kompleksa nekoliko koraka od Hospitality Buildinga (10 € na licu mjesta). U parku Monza zabranjeni su vatromet i petarde."
    ],
    "menusHeading": "Meni gala večere · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Gala večera posluživana za stolom",
      "courses": [
        {
          "course": "Predjelo",
          "dish": "Salata s kratko pečenim kraljevskim škampima, guacamole od graška i avokada, hrskava miješana salata, konfitirani čeri paradajz i kapi bosiljka"
        },
        {
          "course": "Prvo jelo",
          "dish": "Rižoto Carnaroli riserva San Massimo s crusco paprikom i dimljenom burratom, tapenada od kapara i zelenih maslina"
        },
        {
          "course": "Prvo jelo",
          "dish": "Calamarata sa škampima u karbonara umaku, slanim pistaćima i hrskavom 'nduja"
        },
        {
          "course": "Glavno jelo",
          "dish": "Sporo kuhano nježno irsko goveđe meso, redukcija od vina Refosco i tart od krompira s mlijekom"
        },
        {
          "course": "Desert",
          "dish": "Mekana torta od zanatskog panettonea s kremom od mascarponea s mirisom limoncella"
        },
        {
          "course": "U ponoć",
          "dish": "Sočivo i cotechino"
        }
      ],
      "beverages": "Negazirana i gazirana voda, espresso, flaša vina na svaka dva gosta"
    },
    "faqs": [
      {
        "q": "Koliko košta doček Nove godine na Autodromu 2027 u Monzi?",
        "a": "Tri opcije po osobi: {PRICES}.{EB} Pri plaćanju karticom dodaju se Concierge usluga i troškovi transakcije (20%); isto vrijedi za linkove za plaćanje na WhatsAppu +39 351 912 7047. Stolovi i lounge zone na zahtjev."
      },
      {
        "q": "Gdje se održava i kako doći?",
        "a": "U Hospitality Buildingu Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), unutar parka Monza, oko 15 km sjeverno od Milana. Ulazi se kroz Porta Santa Maria delle Selve, sa strane Biassona; parking u krugu kompleksa je nekoliko koraka dalje (10 € na licu mjesta)."
      },
      {
        "q": "Mogu li s ulaznicom za žurku otići i na sprat s večerom?",
        "a": "Da: sa svakom ulaznicom ulazi se na oba sprata i može se slobodno prelaziti s jednog na drugi. Posluživana večera je na prvom spratu od 19:30, zdravica i žurka na drugom spratu."
      },
      {
        "q": "Ko nastupa i do kada?",
        "a": "Nuel b2b Trevor u 22:00, Andrea Scaranna od 00:30 i Twenty Six od 02:00 do 4:00, uz izvođače na dvije scene; žurku organizuje Pictura × GetBusy. Događaj se završava u 04:30."
      },
      {
        "q": "Šta je na meniju gala večere?",
        "a": "Pet posluživanih jela: salata s kratko pečenim kraljevskim škampima, rižoto Carnaroli s crusco paprikom i dimljenom burratom, calamarata sa škampima u karbonara umaku, sporo kuhano irsko goveđe meso s redukcijom od Refosca i torta od panettonea s kremom od mascarponea. U ponoć sočivo i cotechino. Dostupni su vegetarijanski meniji, meniji bez glutena i bez laktoze."
      },
      {
        "q": "Postoji li dress code? Gdje mogu prenoćiti?",
        "a": "Elegantan dress code, samo za punoljetne, selekcija na ulazu. Hoteli u blizini: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) i AS Hotel Monza (viale Lombardia 76), svi u Monzi."
      }
    ],
    "shots": [
      "Novogodišnja gala večera posluživana za stolom u Hospitality Buildingu Autodromo Nazionale Monza",
      "Ponoćna zdravica s pogledom na startnu liniju u Monzi",
      "Novogodišnja žurka na dvije scene na Autodromo Nazionale Monza",
      "Gosti u elegantnoj zimskoj odjeći ispred automobila Midnight Club na startnoj liniji"
    ]
  },
  "mk": {
    "title": "Пречек на Нова Година на Autodromo 2027 во Monza · Големата новогодишна гала на Autodromo Nazionale Monza",
    "subtitle": "Hospitality Building · Via Santa Maria delle Selve 17, 20853 Biassono (MB) · четврток, 31 декември 2026, од 19:30",
    "descriptionTpl": "Capodanno in Autodromo 2027, второто издание на големата новогодишна гала, во Hospitality Building на Autodromo Nazionale Monza, во паркот Monza, на околу 15 км од Милано, во четврток, 31 декември 2026. На првиот кат од 19:30 гала вечера сервирана на маса со претстава; на вториот кат од 23:00 наздравување, одбројување до полноќ во затворен простор и забава до 4:00 со Nuel b2b Trevor, Andrea Scaranna и Twenty Six на две сцени, во организација на Pictura × GetBusy. Од прозорците се гледа стартната линија со автомобилите на Midnight Club. Три опции по лице: {PRICES}.{EB} Со секоја влезница се влегува на двата ката. Плаќање со картичка на nightlifemilan.com (+20% Concierge услуга и трансакциски трошоци, со Klarna, Scalapay, Affirm и Clearpay), исто така преку линк за плаќање на WhatsApp +39 351 912 7047. Маси и лаунџ-простори со послужување шишиња на барање.",
    "musicAndFormat": "Гала вечера со претстава, потоа забава на две сцени · Nuel b2b Trevor, Andrea Scaranna, Twenty Six · во организација на Pictura × GetBusy",
    "dressCode": "Елегантно · селекција на влез · само за полнолетни (18+)",
    "sourceBasis": "Програма, мени, изведувачи и цени од официјалната најава на организаторите на Capodanno in Autodromo 2027 (декември 2026).",
    "tiers": [
      {
        "label": "Гала вечера со претстава и забава",
        "short": "Гала вечера и забава",
        "details": "Од 19:30 на првиот кат: гала вечера сервирана на маса со претстава, обична и газирана вода, кафе, шише вино на секои двајца гости и еден пијалок. Во полноќ леќа и cotechino, потоа забава на вториот кат."
      },
      {
        "label": "Новогодишно наздравување и забава",
        "short": "Наздравување и забава",
        "details": "Од 23:00 на вториот кат: еден пијалок, чаша пенливо вино, panettone, леќа и cotechino во полноќ, одбројување во затворен простор и забава до крајот на ноќта."
      },
      {
        "label": "Новогодишна забава со еден пијалок",
        "short": "Забава со пијалок",
        "details": "Од 00:30: влез на забавата со гостински ДЈ-еви и изведувачи на две сцени, еден пијалок вклучено."
      }
    ],
    "priceTpl": "{n} € по лице",
    "amountTpl": "{n} €",
    "ebTpl": "early bird до 12 декември, потоа {n} €",
    "ebNote": " Early bird цените важат до 12 декември 2026 до 23:59; од 13 декември {P1}, {P2} и {P3}.",
    "highlights": [
      "Autodromo Nazionale Monza · Hospitality Building, прв и втор кат · Via Santa Maria delle Selve 17, 20853 Biassono (MB), во паркот Monza",
      "Четврток, 31 декември 2026 · вечера од 19:30, наздравување од 23:00, забава од 00:30 до 4:00",
      "Поглед од прозорците кон стартната линија со автомобилите на Midnight Club (изложба од 18:00 до 23:00)",
      "Изведувачи: Nuel b2b Trevor, Andrea Scaranna, Twenty Six · забавата во организација на Pictura × GetBusy",
      "{PRICES} · плаќање со картичка (+20%) или преку линк на WhatsApp +39 351 912 7047"
    ],
    "scheduleHeading": "Програма за 31 декември · Autodromo Nazionale Monza",
    "schedule": [
      {
        "time": "18:00",
        "label": "Отворање на портите: изложба на автомобилите на Midnight Club на стартната линија (до 23:00)"
      },
      {
        "time": "19:30",
        "label": "Прв кат: гала вечера сервирана на маса со претстава"
      },
      {
        "time": "22:00",
        "label": "DJ сет: Nuel b2b Trevor"
      },
      {
        "time": "23:00",
        "label": "Втор кат: наздравување со пијалок, чаша пенливо вино и panettone"
      },
      {
        "time": "00:00",
        "label": "Одбројување до полноќ во затворен простор, леќа и cotechino"
      },
      {
        "time": "00:30",
        "label": "Забава на две сцени: Andrea Scaranna"
      },
      {
        "time": "02:00",
        "label": "Twenty Six до 4:00"
      },
      {
        "time": "04:30",
        "label": "Крај на настанот"
      }
    ],
    "conditionsHeading": "Резервација и плаќање · Capodanno in Autodromo 2027",
    "conditions": [
      "Местата се потврдуваат само со плаќање со картичка на nightlifemilan.com (+20% Concierge услуга и трансакциски трошоци, со Klarna, Scalapay, Affirm и Clearpay) или преку линкот за плаќање од Concierge на WhatsApp +39 351 912 7047.",
      "Влезницата е лична и пристигнува по е-пошта или SMS: се покажува од паметниот телефон на влезот. Само за полнолетни, елегантен дрес-код и селекција на влез.",
      "Достапни се вегетаријански менија, менија без глутен и без лактоза: испратете ни ги алергиите и нетолеранциите пред вечерта, а ние ги проследуваме до организаторите.",
      "Маси и лаунџ-простори со послужување шишиња на вториот кат на барање преку WhatsApp на +39 351 912 7047. Паркинг во склопот на неколку чекори од Hospitality Building (10 € на самото место). Огнометот и петардите се забранети во паркот Monza."
    ],
    "menusHeading": "Мени на гала вечерата · Capodanno in Autodromo 2027",
    "menu": {
      "title": "Гала вечера сервирана на маса",
      "courses": [
        {
          "course": "Предјадење",
          "dish": "Салата со кратко запечени крал-ракчиња, гвакамоле од грашок и авокадо, хрскава мешана салата, конфитирани чери домати и капки босилек"
        },
        {
          "course": "Прво јадење",
          "dish": "Ризото Carnaroli riserva San Massimo со пиперка crusco и димена burrata, тапенада од капери и зелени маслинки"
        },
        {
          "course": "Прво јадење",
          "dish": "Calamarata со ракчиња во карбонара сос, солени фустаци и хрскава 'nduja"
        },
        {
          "course": "Главно јадење",
          "dish": "Бавно готвено нежно ирско говедско месо, редукција од вино Refosco и тарт од компири со млеко"
        },
        {
          "course": "Десерт",
          "dish": "Мека торта од занаетчиски panettone со крем од mascarpone со арома на limoncello"
        },
        {
          "course": "Во полноќ",
          "dish": "Леќа и cotechino"
        }
      ],
      "beverages": "Обична и газирана вода, еспресо, шише вино на секои двајца гости"
    },
    "faqs": [
      {
        "q": "Колку чини пречекот на Нова Година на Autodromo 2027 во Monza?",
        "a": "Три опции по лице: {PRICES}.{EB} Кај плаќањето со картичка се додава Concierge услуга и трансакциски трошоци (20%); исто важи и за линковите за плаќање на WhatsApp +39 351 912 7047. Маси и лаунџ-простори на барање."
      },
      {
        "q": "Каде се одржува и како се стигнува?",
        "a": "Во Hospitality Building на Autodromo Nazionale Monza, Via Santa Maria delle Selve 17, 20853 Biassono (MB), во паркот Monza, на околу 15 км северно од Милано. Се влегува низ Porta Santa Maria delle Selve, од страната на Biassono; паркингот во склопот е на неколку чекори (10 € на самото место)."
      },
      {
        "q": "Може ли со влезница за забавата да одам и на катот со вечерата?",
        "a": "Да: со секоја влезница се влегува на двата ката и слободно се движите меѓу нив. Сервираната вечера е на првиот кат од 19:30, наздравувањето и забавата на вториот кат."
      },
      {
        "q": "Кој настапува и до кога?",
        "a": "Nuel b2b Trevor во 22:00, Andrea Scaranna од 00:30 и Twenty Six од 02:00 до 4:00, со изведувачи на две сцени; забавата е во организација на Pictura × GetBusy. Настанот завршува во 04:30."
      },
      {
        "q": "Што има во менито на гала вечерата?",
        "a": "Пет јадења сервирани на маса: салата со кратко запечени крал-ракчиња, ризото Carnaroli со пиперка crusco и димена burrata, calamarata со ракчиња во карбонара сос, бавно готвено ирско говедско месо со редукција од Refosco и торта од panettone со крем од mascarpone. Во полноќ леќа и cotechino. Достапни се вегетаријански менија, менија без глутен и без лактоза."
      },
      {
        "q": "Има ли дрес-код? Каде може да се преспие?",
        "a": "Елегантен дрес-код, само за полнолетни, селекција на влез. Хотели во близина: Hotel de la Ville (viale Regina Margherita di Savoia 15), Helios Hotel (viale Elvezia 4) и AS Hotel Monza (viale Lombardia 76), сите во Monza."
      }
    ],
    "shots": [
      "Новогодишна гала вечера сервирана на маса во Hospitality Building на Autodromo Nazionale Monza",
      "Полноќно наздравување со поглед кон стартната линија во Monza",
      "Новогодишна забава на две сцени на Autodromo Nazionale Monza",
      "Гости во елегантна зимска облека пред автомобилите на Midnight Club на стартната линија"
    ]
  }
} as unknown as Readonly<Record<LocaleCode, AutodromoRawPack>>;

function fill(tpl: string, n: number): string {
  return tpl.replace('{n}', String(n));
}

export function getAutodromoMonzaNyeContent(locale: string, nowMs: number = Date.now()): CapodannoLocalizedEventContent {
  const raw = AUTODROMO_MONZA_NYE_RAW_35[locale as LocaleCode] || AUTODROMO_MONZA_NYE_RAW_35.en;
  const early = isAutodromoEarlyBird(nowMs);
  const prices = getAutodromoPricesEur(nowMs);
  const pricesList = raw.tiers.map((t, i) => `${t.short} ${fill(raw.amountTpl, prices[i])}`).join(' · ');
  const eb = early
    ? raw.ebNote
        .replace('{P1}', fill(raw.amountTpl, AUTODROMO_FULL_PRICES_EUR[0]))
        .replace('{P2}', fill(raw.amountTpl, AUTODROMO_FULL_PRICES_EUR[1]))
        .replace('{P3}', fill(raw.amountTpl, AUTODROMO_FULL_PRICES_EUR[2]))
    : '';
  const sub = (s: string) => s.split('{PRICES}').join(pricesList).split('{EB}').join(eb);
  return {
    title: raw.title,
    subtitle: raw.subtitle,
    description: sub(raw.descriptionTpl),
    musicAndFormat: raw.musicAndFormat,
    dressCode: raw.dressCode,
    priceSummary: pricesList,
    tiers: raw.tiers.map((t, i) => ({
      label: t.label,
      price: early
        ? `${fill(raw.priceTpl, prices[i])} · ${fill(raw.ebTpl, AUTODROMO_FULL_PRICES_EUR[i])}`
        : fill(raw.priceTpl, prices[i]),
      details: t.details,
    })),
    highlights: raw.highlights.map(sub),
    sourceBasis: raw.sourceBasis,
    scheduleHeading: raw.scheduleHeading,
    schedule: raw.schedule.map((s) => ({ time: s.time, label: s.label })),
    conditionsHeading: raw.conditionsHeading,
    conditions: [...raw.conditions],
    offerPricesEur: [...prices],
    customFaqs: raw.faqs.map((f) => ({ q: f.q, a: sub(f.a) })),
    menusHeading: raw.menusHeading,
    menus: [
      {
        id: 'autodromo-monza-gran-cenone-2027',
        title: raw.menu.title,
        price: early
          ? `${fill(raw.priceTpl, prices[0])} · ${fill(raw.ebTpl, AUTODROMO_FULL_PRICES_EUR[0])}`
          : fill(raw.priceTpl, prices[0]),
        courses: raw.menu.courses.map((c) => ({ course: c.course, dish: c.dish })),
        beverages: raw.menu.beverages,
      },
    ],
    shots: raw.shots,
  };
}
