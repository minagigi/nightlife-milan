/**
 * Capodanno 2027 «The Lights» · Lamborghini Money Club & Restaurant (Money Club Milano),
 * Viale Achille Papa 30, 20149 Milano · 31 dicembre 2026 · DJ Francesco Giglio.
 * Fonte unica: locandina e listino ufficiali (Anthony Arzoni, gruppo Capodanni, 7 dic 2026)
 * e pagina Capodanno di moneyclubmilano.it. Orari e dress code non dichiarati: in aggiornamento.
 * 9 dic 2026, 35 lingue.
 */
import type { LocaleCode } from '@/lib/i18n/localeRegistry';
import type { CapodannoLocalizedEventContent } from '@/lib/capodanno/repvblic35';

export const MONEY_CLUB_NYE_SLUG = 'capodanno-money-club-milano';

export const MONEY_CLUB_NYE_CONTENT_35: Readonly<Record<LocaleCode, CapodannoLocalizedEventContent>> = {
  "en": {
    "title": "New Year’s Eve 2027 at Money Club Milano · The Lights with DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · Thursday, December 31, 2026",
    "description": "New Year’s Eve 2027 “The Lights” at Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30 in the World Join Center (M5 Portello, M1 Lotto), on Thursday, December 31, 2026. Francesco Giglio is on the decks with house and big hits. Four options: served dinner €150 per person, buffet €50 per person, party entry €40 and a table for 8 at €600. A sparkling wine toast at midnight is included for everyone. Times to be confirmed. Pay online on nightlifemilan.com (+20% Concierge Service & Transaction Fees, with Klarna, Scalapay, Affirm and Clearpay) or by 0%-fee bank transfer on WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ set by Francesco Giglio · house and big hits",
    "dressCode": "To be confirmed",
    "priceSummary": "Served dinner €150 · Buffet €50 · Party entry €40 · Table for 8 €600",
    "tiers": [
      {
        "label": "Served dinner",
        "price": "€150 per person",
        "details": "Choice of meat, fish or vegetarian menu. Water included and one bottle of wine for every four guests. Sparkling wine toast at midnight."
      },
      {
        "label": "Buffet",
        "price": "€50 per person",
        "details": "A relaxed, sociable option: one drink included and a flute of sparkling wine for the midnight toast."
      },
      {
        "label": "Party entry",
        "price": "€40 per person",
        "details": "Entry to the party with one drink included and a sparkling wine toast at midnight."
      },
      {
        "label": "Table for 8",
        "price": "€600 per table",
        "details": "Your table for the whole night: the full amount goes on food and drinks of your choice from the menu. Sparkling wine toast at midnight."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Thursday, December 31, 2026 · times to be confirmed",
      "DJ set by Francesco Giglio: house and big hits",
      "Served dinner €150 · Buffet €50 · Entry €40 · Table for 8 €600",
      "Online payment (+20%) or 0%-fee bank transfer on WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Options, prices, menus and DJ from Money Club Milano’s official poster and price list for New Year’s Eve 2027 “The Lights”.",
    "scheduleHeading": "December 31 · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Booking & Payment Terms · Money Club Milano",
    "conditions": [
      "Reservations at Money Club Milano (Viale Achille Papa 30, 20149 Milano) are confirmed with online payment on nightlifemilan.com (+20% Concierge Service & Transaction Fees, with Klarna, Scalapay, Affirm and Clearpay) or by 0%-fee bank transfer on WhatsApp +39 351 912 7047.",
      "Served dinner: add your menu choice (meat, fish or vegetarian) in the order notes or on WhatsApp. For allergies and large tables, message the concierge on WhatsApp +39 351 912 7047.",
      "Arrival times and dress code are still to be confirmed: we publish them as soon as the venue makes them official."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "How much is New Year’s Eve 2027 at Money Club Milano?",
        "a": "Served dinner €150 per person, buffet €50 per person, party entry €40 with one drink, and a table for 8 at €600, all of it spent on food and drinks. Online checkout adds the Concierge Service & Transaction Fees (20%); a bank transfer arranged on WhatsApp +39 351 912 7047 carries no fee."
      },
      {
        "q": "What does the Money Club served dinner include?",
        "a": "A choice of meat, fish or vegetarian menu with a starter, two tasting courses, a main and dessert, water and one bottle of wine for every four guests. At midnight there is cotechino with lentils (meat menu) or lucky lentils (fish and vegetarian), plus the sparkling wine toast."
      },
      {
        "q": "Who is the DJ at The Lights New Year’s Eve?",
        "a": "Francesco Giglio is on the decks, with a DJ set of house and big hits."
      },
      {
        "q": "Where is Money Club and what time does the night start?",
        "a": "At Viale Achille Papa 30, 20149 Milano, in the World Join Center, close to the M5 Portello and M1 Lotto stops. Times for December 31 are still to be confirmed."
      },
      {
        "q": "How does the table for 8 work?",
        "a": "It costs €600 per table and the full amount goes on food and drinks of your choice from the venue’s menu, for the whole night."
      }
    ],
    "menusHeading": "Official New Year’s Eve 2027 Menus · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Meat menu · Served dinner",
        "price": "€150 per person",
        "courses": [
          {
            "course": "Starter",
            "dish": "Potato and leek tart with Grana fondue and crispy speck"
          },
          {
            "course": "First tasting course",
            "dish": "Mushroom and rosemary risotto"
          },
          {
            "course": "Second tasting course",
            "dish": "Little lasagne with white ragù and provola"
          },
          {
            "course": "Main course",
            "dish": "Roast pork neck in red wine with oven-roasted potatoes"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro with mascarpone cream and chocolate shavings"
          },
          {
            "course": "At midnight",
            "dish": "A small taste of cotechino with lentils"
          }
        ],
        "beverages": "Water included and one bottle of wine for every four guests"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Fish menu · Served dinner",
        "price": "€150 per person",
        "courses": [
          {
            "course": "Starter",
            "dish": "Warm seafood salad with potatoes, cuttlefish and fennel with lemon"
          },
          {
            "course": "First tasting course",
            "dish": "Mussel and tomato risotto"
          },
          {
            "course": "Second tasting course",
            "dish": "Paccheri with cod ragù, olives and capers"
          },
          {
            "course": "Main course",
            "dish": "Herb and citrus crusted cod fillet with oven-roasted potatoes and carrots"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro with mascarpone cream and chocolate shavings"
          },
          {
            "course": "At midnight",
            "dish": "Lucky lentils"
          }
        ],
        "beverages": "Water included and one bottle of wine for every four guests"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Vegetarian menu · Served dinner",
        "price": "€150 per person",
        "courses": [
          {
            "course": "Starter",
            "dish": "Potato and leek tart with vegetable-rennet cheese fondue and walnuts"
          },
          {
            "course": "First tasting course",
            "dish": "Mushroom and rosemary risotto"
          },
          {
            "course": "Second tasting course",
            "dish": "Little lasagne with pumpkin, ricotta and sage"
          },
          {
            "course": "Main course",
            "dish": "Lentil and spinach patties on pumpkin cream with oven-roasted potatoes"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro with mascarpone cream and chocolate shavings"
          },
          {
            "course": "At midnight",
            "dish": "Lucky lentils"
          }
        ],
        "beverages": "Water included and one bottle of wine for every four guests"
      }
    ]
  },
  "it": {
    "title": "Capodanno 2027 al Money Club Milano · The Lights con DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · Giovedì 31 dicembre 2026",
    "description": "Capodanno 2027 «The Lights» al Lamborghini Money Club & Restaurant (Money Club Milano), in Viale Achille Papa 30 al World Join Center (M5 Portello, M1 Lotto), giovedì 31 dicembre 2026. In consolle Francesco Giglio con house e grandi successi. Quattro formule: cena servita 150 € a persona, buffet 50 € a persona, ingresso serata 40 € e tavolo per 8 persone 600 €. A mezzanotte brindisi di spumante incluso per tutti. Orari in aggiornamento. Pagamento online su nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, attivi Klarna, Scalapay, Affirm e Clearpay) oppure bonifico bancario a 0% commissioni su WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ set di Francesco Giglio · house e grandi successi",
    "dressCode": "In aggiornamento",
    "priceSummary": "Cena servita 150 € · Buffet 50 € · Ingresso serata 40 € · Tavolo per 8 persone 600 €",
    "tiers": [
      {
        "label": "Cena servita",
        "price": "150 € a persona",
        "details": "Menù a scelta tra carne, pesce e vegetariano. Acqua inclusa e una bottiglia di vino ogni quattro persone. A mezzanotte brindisi di spumante."
      },
      {
        "label": "Buffet",
        "price": "50 € a persona",
        "details": "Formula informale e conviviale: un drink incluso e un flûte di spumante per il brindisi di mezzanotte."
      },
      {
        "label": "Ingresso serata",
        "price": "40 € a persona",
        "details": "Ingresso alla festa con un drink incluso e brindisi di spumante a mezzanotte."
      },
      {
        "label": "Tavolo per 8 persone",
        "price": "600 € a tavolo",
        "details": "Il vostro tavolo per tutta la notte: l’intero importo si usa in consumazioni a scelta dal menù. A mezzanotte brindisi di spumante."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Giovedì 31 dicembre 2026 · orari in aggiornamento",
      "DJ set di Francesco Giglio: house e grandi successi",
      "Cena servita 150 € · Buffet 50 € · Ingresso 40 € · Tavolo per 8 persone 600 €",
      "Pagamento online (+20%) o bonifico a 0% commissioni su WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Formule, prezzi, menù e DJ dalla locandina e dal listino ufficiali del Money Club Milano per il Capodanno 2027 «The Lights».",
    "scheduleHeading": "31 dicembre · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Prenotazione e pagamento · Money Club Milano",
    "conditions": [
      "Prenotazioni al Money Club Milano (Viale Achille Papa 30, 20149 Milano) confermate con pagamento online su nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, attivi Klarna, Scalapay, Affirm e Clearpay) oppure con bonifico bancario a 0% commissioni su WhatsApp +39 351 912 7047.",
      "Cena servita: indica il menù scelto (carne, pesce o vegetariano) nelle note dell’ordine o su WhatsApp. Per allergie e tavolate scrivi al concierge su WhatsApp +39 351 912 7047.",
      "Orari di arrivo e dress code sono in aggiornamento: li pubblichiamo appena il locale li rende ufficiali."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Quanto costa il Capodanno 2027 al Money Club Milano?",
        "a": "Cena servita 150 € a persona, buffet 50 € a persona, ingresso serata 40 € con un drink, tavolo per 8 persone 600 € interamente in consumazioni. Al checkout online si aggiunge il Servizio di Conciergerie & Transaction Fees (20%); con bonifico su WhatsApp +39 351 912 7047 nessuna commissione."
      },
      {
        "q": "Cosa comprende la cena servita del Money Club?",
        "a": "Un menù a scelta tra carne, pesce e vegetariano con antipasto, due assaggi, secondo e dolce, acqua inclusa e una bottiglia di vino ogni quattro persone. A mezzanotte cotechino e lenticchie (menù carne) o lenticchie della fortuna (pesce e vegetariano), più il brindisi di spumante."
      },
      {
        "q": "Chi suona al Capodanno The Lights?",
        "a": "In consolle c’è Francesco Giglio, con un DJ set tra house e grandi successi."
      },
      {
        "q": "Dove si trova il Money Club e a che ora inizia la serata?",
        "a": "In Viale Achille Papa 30, 20149 Milano, al World Join Center, vicino alle fermate M5 Portello e M1 Lotto. Gli orari del 31 dicembre sono in aggiornamento."
      },
      {
        "q": "Come funziona il tavolo per 8 persone?",
        "a": "Costa 600 € a tavolo e l’intero importo si usa in consumazioni a scelta dal menù del locale, per tutta la notte."
      }
    ],
    "menusHeading": "Menù ufficiali del Capodanno 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Menù carne · Cena servita",
        "price": "150 € a persona",
        "courses": [
          {
            "course": "Antipasto",
            "dish": "Tortino di patate e porri con fonduta di Grana e speck croccante"
          },
          {
            "course": "Primo assaggio",
            "dish": "Risotto ai funghi e rosmarino"
          },
          {
            "course": "Secondo assaggio",
            "dish": "Lasagnetta al ragù bianco e provola"
          },
          {
            "course": "Secondo",
            "dish": "Coppa di maiale arrosto al vino rosso con patate al forno"
          },
          {
            "course": "Dolce",
            "dish": "Pandoro con crema al mascarpone e scaglie di cioccolato"
          },
          {
            "course": "A mezzanotte",
            "dish": "Piccolo assaggio di cotechino e lenticchie"
          }
        ],
        "beverages": "Acqua inclusa e una bottiglia di vino ogni quattro persone"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Menù pesce · Cena servita",
        "price": "150 € a persona",
        "courses": [
          {
            "course": "Antipasto",
            "dish": "Insalatina tiepida di mare con patate, seppie e finocchi al limone"
          },
          {
            "course": "Primo assaggio",
            "dish": "Risotto alle cozze e pomodoro"
          },
          {
            "course": "Secondo assaggio",
            "dish": "Paccheri al ragù di merluzzo, olive e capperi"
          },
          {
            "course": "Secondo",
            "dish": "Filetto di merluzzo in crosta di erbe e agrumi con patate al forno e carote"
          },
          {
            "course": "Dolce",
            "dish": "Pandoro con crema al mascarpone e scaglie di cioccolato"
          },
          {
            "course": "A mezzanotte",
            "dish": "Lenticchie della fortuna"
          }
        ],
        "beverages": "Acqua inclusa e una bottiglia di vino ogni quattro persone"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Menù vegetariano · Cena servita",
        "price": "150 € a persona",
        "courses": [
          {
            "course": "Antipasto",
            "dish": "Tortino di patate e porri con fonduta di formaggio a caglio vegetale e noci"
          },
          {
            "course": "Primo assaggio",
            "dish": "Risotto ai funghi e rosmarino"
          },
          {
            "course": "Secondo assaggio",
            "dish": "Lasagnetta di zucca, ricotta e salvia"
          },
          {
            "course": "Secondo",
            "dish": "Polpettine di lenticchie e spinaci su crema di zucca con patate al forno"
          },
          {
            "course": "Dolce",
            "dish": "Pandoro con crema al mascarpone e scaglie di cioccolato"
          },
          {
            "course": "A mezzanotte",
            "dish": "Lenticchie della fortuna"
          }
        ],
        "beverages": "Acqua inclusa e una bottiglia di vino ogni quattro persone"
      }
    ]
  },
  "es": {
    "title": "Nochevieja 2027 en Money Club Milano · The Lights con DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · Jueves 31 de diciembre de 2026",
    "description": "Nochevieja 2027 «The Lights» en Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30, dentro del World Join Center (M5 Portello, M1 Lotto), el jueves 31 de diciembre de 2026. A los platos, Francesco Giglio con house y grandes éxitos. Cuatro opciones: cena servida 150 € por persona, bufé 50 € por persona, entrada a la fiesta 40 € y mesa para 8 personas 600 €. A medianoche, brindis con espumoso incluido para todos. Horarios por confirmar. Reserva confirmada mediante pago online en nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, también con Klarna, Scalapay, Affirm y Clearpay) o transferencia bancaria sin recargo (0%) en WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ set de Francesco Giglio · house y grandes éxitos",
    "dressCode": "Por confirmar",
    "priceSummary": "Cena servida 150 € · Bufé 50 € · Entrada a la fiesta 40 € · Mesa para 8 600 €",
    "tiers": [
      {
        "label": "Cena servida",
        "price": "150 € por persona",
        "details": "Menú a elegir entre carne, pescado o vegetariano. Agua incluida y una botella de vino cada cuatro personas. Brindis con espumoso a medianoche."
      },
      {
        "label": "Bufé",
        "price": "50 € por persona",
        "details": "La opción más informal y para compartir: una consumición incluida y una copa de espumoso para el brindis de medianoche."
      },
      {
        "label": "Entrada a la fiesta",
        "price": "40 € por persona",
        "details": "Acceso a la fiesta con una consumición incluida y brindis con espumoso a medianoche."
      },
      {
        "label": "Mesa para 8",
        "price": "600 € por mesa",
        "details": "Vuestra mesa toda la noche: el importe completo se canjea en comida y bebida a elegir de la carta. Brindis con espumoso a medianoche."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Jueves 31 de diciembre de 2026 · horarios por confirmar",
      "DJ set de Francesco Giglio: house y grandes éxitos",
      "Cena servida 150 € · Bufé 50 € · Entrada 40 € · Mesa para 8 600 €",
      "Pago online (+20%) o transferencia sin recargo (0%) en WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Opciones, precios, menús y DJ tomados del cartel y la tarifa oficiales de Money Club Milano para la Nochevieja 2027 «The Lights».",
    "scheduleHeading": "31 de diciembre · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Condiciones de reserva y pago · Money Club Milano",
    "conditions": [
      "Las reservas en Money Club Milano (Viale Achille Papa 30, 20149 Milano) se confirman mediante pago online en nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, también con Klarna, Scalapay, Affirm y Clearpay) o transferencia bancaria sin recargo (0%) en WhatsApp +39 351 912 7047.",
      "Cena servida: indica tu menú (carne, pescado o vegetariano) en las notas del pedido o por WhatsApp. Para alergias o mesas grandes, escribe al concierge por WhatsApp +39 351 912 7047.",
      "Los horarios de llegada y el dress code están por confirmar: los publicaremos en cuanto el local los haga oficiales."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "¿Cuánto cuesta la Nochevieja 2027 en Money Club Milano?",
        "a": "Cena servida 150 € por persona, bufé 50 € por persona, entrada a la fiesta 40 € con una consumición y mesa para 8 personas 600 €, todo canjeable en consumiciones. En el pago online se añade el Servizio di Conciergerie & Transaction Fees (20%); con transferencia gestionada por WhatsApp +39 351 912 7047 no hay recargo."
      },
      {
        "q": "¿Qué incluye la cena servida de Money Club?",
        "a": "Menú a elegir entre carne, pescado o vegetariano, con entrante, dos primeros de degustación, segundo y postre, agua y una botella de vino cada cuatro personas. A medianoche, cotechino con lentejas (menú de carne) o lentejas de la suerte (pescado y vegetariano), además del brindis con espumoso."
      },
      {
        "q": "¿Quién pincha en la Nochevieja The Lights?",
        "a": "A los platos estará Francesco Giglio, con un DJ set de house y grandes éxitos."
      },
      {
        "q": "¿Dónde está Money Club y a qué hora empieza la noche?",
        "a": "En Viale Achille Papa 30, 20149 Milano, dentro del World Join Center, cerca de las paradas M5 Portello y M1 Lotto. Los horarios del 31 de diciembre están por confirmar."
      },
      {
        "q": "¿Cómo funciona la mesa para 8?",
        "a": "Cuesta 600 € por mesa y el importe completo se canjea en comida y bebida a elegir de la carta del local, durante toda la noche."
      }
    ],
    "menusHeading": "Menús oficiales de Nochevieja 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Menú de carne · Cena servida",
        "price": "150 € por persona",
        "courses": [
          {
            "course": "Entrante",
            "dish": "Pastel de patata y puerro con fondue de Grana y speck crujiente"
          },
          {
            "course": "Primer plato de degustación",
            "dish": "Risotto de setas y romero"
          },
          {
            "course": "Segundo plato de degustación",
            "dish": "Lasañita con ragú blanco y provola"
          },
          {
            "course": "Plato principal",
            "dish": "Aguja de cerdo asada al vino tinto con patatas al horno"
          },
          {
            "course": "Postre",
            "dish": "Pandoro con crema de mascarpone y virutas de chocolate"
          },
          {
            "course": "A medianoche",
            "dish": "Un bocado de cotechino con lentejas"
          }
        ],
        "beverages": "Agua incluida y una botella de vino cada cuatro personas"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Menú de pescado · Cena servida",
        "price": "150 € por persona",
        "courses": [
          {
            "course": "Entrante",
            "dish": "Ensalada templada de mar con patatas, sepia e hinojo al limón"
          },
          {
            "course": "Primer plato de degustación",
            "dish": "Risotto de mejillones y tomate"
          },
          {
            "course": "Segundo plato de degustación",
            "dish": "Paccheri con ragú de bacalao, aceitunas y alcaparras"
          },
          {
            "course": "Plato principal",
            "dish": "Lomo de bacalao en costra de hierbas y cítricos con patatas y zanahorias al horno"
          },
          {
            "course": "Postre",
            "dish": "Pandoro con crema de mascarpone y virutas de chocolate"
          },
          {
            "course": "A medianoche",
            "dish": "Lentejas de la suerte"
          }
        ],
        "beverages": "Agua incluida y una botella de vino cada cuatro personas"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Menú vegetariano · Cena servida",
        "price": "150 € por persona",
        "courses": [
          {
            "course": "Entrante",
            "dish": "Pastel de patata y puerro con fondue de queso de cuajo vegetal y nueces"
          },
          {
            "course": "Primer plato de degustación",
            "dish": "Risotto de setas y romero"
          },
          {
            "course": "Segundo plato de degustación",
            "dish": "Lasañita de calabaza, ricotta y salvia"
          },
          {
            "course": "Plato principal",
            "dish": "Hamburguesitas de lentejas y espinacas sobre crema de calabaza con patatas al horno"
          },
          {
            "course": "Postre",
            "dish": "Pandoro con crema de mascarpone y virutas de chocolate"
          },
          {
            "course": "A medianoche",
            "dish": "Lentejas de la suerte"
          }
        ],
        "beverages": "Agua incluida y una botella de vino cada cuatro personas"
      }
    ]
  },
  "fr": {
    "title": "Réveillon du Nouvel An 2027 au Money Club Milano · The Lights avec DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · Jeudi 31 décembre 2026",
    "description": "Réveillon du Nouvel An 2027 « The Lights » au Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30, au sein du World Join Center (M5 Portello, M1 Lotto), le jeudi 31 décembre 2026. Aux platines, Francesco Giglio entre house et grands tubes. Quatre formules : dîner servi 150 € par personne, buffet 50 € par personne, entrée soirée 40 € et table pour 8 personnes 600 €. À minuit, toast au mousseux offert à tous. Horaires à confirmer. Places bloquées par paiement en ligne sur nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, Klarna/Scalapay/Affirm/Clearpay inclus) ou virement bancaire sans frais (0%) via WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ set de Francesco Giglio · house et grands tubes",
    "dressCode": "À confirmer",
    "priceSummary": "Dîner servi 150 € · Buffet 50 € · Entrée soirée 40 € · Table pour 8 600 €",
    "tiers": [
      {
        "label": "Dîner servi",
        "price": "150 € par personne",
        "details": "Menu au choix : viande, poisson ou végétarien. Eau comprise et une bouteille de vin pour quatre. Toast au mousseux à minuit."
      },
      {
        "label": "Buffet",
        "price": "50 € par personne",
        "details": "La formule conviviale et décontractée : une boisson incluse et une flûte de mousseux pour le toast de minuit."
      },
      {
        "label": "Entrée soirée",
        "price": "40 € par personne",
        "details": "Accès à la soirée avec une boisson incluse et toast au mousseux à minuit."
      },
      {
        "label": "Table pour 8",
        "price": "600 € par table",
        "details": "Votre table pour toute la nuit : la totalité du montant est à consommer en mets et boissons au choix sur la carte. Toast au mousseux à minuit."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Jeudi 31 décembre 2026 · horaires à confirmer",
      "DJ set de Francesco Giglio : house et grands tubes",
      "Dîner servi 150 € · Buffet 50 € · Entrée 40 € · Table pour 8 600 €",
      "Paiement en ligne (+20%) ou virement sans frais (0%) via WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Formules, tarifs, menus et DJ repris de l’affiche et de la grille tarifaire officielles du Money Club Milano pour le Réveillon 2027 « The Lights ».",
    "scheduleHeading": "31 décembre · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Conditions de réservation et de paiement · Money Club Milano",
    "conditions": [
      "Les réservations au Money Club Milano (Viale Achille Papa 30, 20149 Milano) sont confirmées par paiement en ligne sur nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, Klarna/Scalapay/Affirm/Clearpay inclus) ou virement bancaire sans frais (0%) via WhatsApp +39 351 912 7047.",
      "Dîner servi : précisez votre menu (viande, poisson ou végétarien) dans les notes de commande ou sur WhatsApp. Pour les allergies ou les grandes tablées, écrivez au concierge sur WhatsApp +39 351 912 7047.",
      "Les horaires d’arrivée et le dress code restent à confirmer : nous les publions dès que l’établissement les officialise."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Combien coûte le Réveillon 2027 au Money Club Milano ?",
        "a": "Dîner servi 150 € par personne, buffet 50 € par personne, entrée soirée 40 € avec une boisson et table pour 8 personnes 600 €, entièrement à consommer. Le paiement en ligne ajoute le Servizio di Conciergerie & Transaction Fees (20%) ; un virement organisé via WhatsApp +39 351 912 7047 est sans frais."
      },
      {
        "q": "Que comprend le dîner servi du Money Club ?",
        "a": "Un menu au choix (viande, poisson ou végétarien) avec entrée, deux primi en dégustation, plat et dessert, eau et une bouteille de vin pour quatre. À minuit, cotechino aux lentilles (menu viande) ou lentilles porte-bonheur (poisson et végétarien), avec le toast au mousseux."
      },
      {
        "q": "Qui mixe au Réveillon The Lights ?",
        "a": "Francesco Giglio aux platines, avec un DJ set house et grands tubes."
      },
      {
        "q": "Où se trouve le Money Club et à quelle heure commence la soirée ?",
        "a": "Au Viale Achille Papa 30, 20149 Milano, dans le World Join Center, à deux pas des stations M5 Portello et M1 Lotto. Les horaires du 31 décembre restent à confirmer."
      },
      {
        "q": "Comment fonctionne la table pour 8 ?",
        "a": "Elle coûte 600 € par table et la totalité du montant se consomme en mets et boissons au choix sur la carte de l’établissement, toute la nuit."
      }
    ],
    "menusHeading": "Menus officiels du Réveillon 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Menu viande · Dîner servi",
        "price": "150 € par personne",
        "courses": [
          {
            "course": "Entrée",
            "dish": "Flan de pommes de terre et poireaux, fondue de Grana et speck croustillant"
          },
          {
            "course": "Premier primo en dégustation",
            "dish": "Risotto aux champignons et romarin"
          },
          {
            "course": "Second primo en dégustation",
            "dish": "Petite lasagne au ragù blanc et provola"
          },
          {
            "course": "Plat principal",
            "dish": "Échine de porc rôtie au vin rouge, pommes de terre au four"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro, crème au mascarpone et copeaux de chocolat"
          },
          {
            "course": "À minuit",
            "dish": "Une bouchée de cotechino aux lentilles"
          }
        ],
        "beverages": "Eau comprise et une bouteille de vin pour quatre"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Menu poisson · Dîner servi",
        "price": "150 € par personne",
        "courses": [
          {
            "course": "Entrée",
            "dish": "Salade tiède de la mer aux pommes de terre, seiche et fenouil au citron"
          },
          {
            "course": "Premier primo en dégustation",
            "dish": "Risotto aux moules et à la tomate"
          },
          {
            "course": "Second primo en dégustation",
            "dish": "Paccheri au ragù de cabillaud, olives et câpres"
          },
          {
            "course": "Plat principal",
            "dish": "Dos de cabillaud en croûte d’herbes et d’agrumes, pommes de terre et carottes au four"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro, crème au mascarpone et copeaux de chocolat"
          },
          {
            "course": "À minuit",
            "dish": "Lentilles porte-bonheur"
          }
        ],
        "beverages": "Eau comprise et une bouteille de vin pour quatre"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Menu végétarien · Dîner servi",
        "price": "150 € par personne",
        "courses": [
          {
            "course": "Entrée",
            "dish": "Flan de pommes de terre et poireaux, fondue de fromage à présure végétale et noix"
          },
          {
            "course": "Premier primo en dégustation",
            "dish": "Risotto aux champignons et romarin"
          },
          {
            "course": "Second primo en dégustation",
            "dish": "Petite lasagne au potiron, ricotta et sauge"
          },
          {
            "course": "Plat principal",
            "dish": "Galettes de lentilles et épinards sur crème de potiron, pommes de terre au four"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro, crème au mascarpone et copeaux de chocolat"
          },
          {
            "course": "À minuit",
            "dish": "Lentilles porte-bonheur"
          }
        ],
        "beverages": "Eau comprise et une bouteille de vin pour quatre"
      }
    ]
  },
  "de": {
    "title": "Silvester 2027 im Money Club Milano · The Lights mit DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · Donnerstag, 31. Dezember 2026",
    "description": "Silvester 2027 „The Lights“ im Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30 im World Join Center (M5 Portello, M1 Lotto), am Donnerstag, 31. Dezember 2026. Am DJ-Pult steht Francesco Giglio mit House und großen Hits. Vier Optionen: gesetztes Dinner 150 € pro Person, Buffet 50 € pro Person, Party-Eintritt 40 € und Tisch für 8 Personen 600 €. Um Mitternacht gibt es für alle einen Sekt zum Anstoßen. Uhrzeiten folgen. Verbindliche Reservierung per Online-Checkout auf nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees inkl. Klarna, Scalapay, Affirm, Clearpay) oder per Überweisung mit 0% Aufschlag über WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ-Set von Francesco Giglio · House und große Hits",
    "dressCode": "Folgt",
    "priceSummary": "Gesetztes Dinner 150 € · Buffet 50 € · Party-Eintritt 40 € · Tisch für 8 600 €",
    "tiers": [
      {
        "label": "Gesetztes Dinner",
        "price": "150 € pro Person",
        "details": "Menü nach Wahl: Fleisch, Fisch oder vegetarisch. Wasser inklusive und eine Flasche Wein pro vier Gäste. Sekt zum Anstoßen um Mitternacht."
      },
      {
        "label": "Buffet",
        "price": "50 € pro Person",
        "details": "Die lockere, gesellige Variante: ein Getränk inklusive und ein Glas Sekt zum Anstoßen um Mitternacht."
      },
      {
        "label": "Party-Eintritt",
        "price": "40 € pro Person",
        "details": "Eintritt zur Party mit einem Getränk inklusive und Sekt zum Anstoßen um Mitternacht."
      },
      {
        "label": "Tisch für 8",
        "price": "600 € pro Tisch",
        "details": "Ihr Tisch für die ganze Nacht: Der gesamte Betrag wird in Speisen und Getränke nach Wahl von der Karte umgesetzt. Sekt zum Anstoßen um Mitternacht."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Donnerstag, 31. Dezember 2026 · Uhrzeiten folgen",
      "DJ-Set von Francesco Giglio: House und große Hits",
      "Gesetztes Dinner 150 € · Buffet 50 € · Eintritt 40 € · Tisch für 8 600 €",
      "Online-Zahlung (+20%) oder Überweisung mit 0% Aufschlag über WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Optionen, Preise, Menüs und DJ laut offiziellem Plakat und Preisliste des Money Club Milano für Silvester 2027 „The Lights“.",
    "scheduleHeading": "31. Dezember · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Reservierungs- und Zahlungsbedingungen · Money Club Milano",
    "conditions": [
      "Reservierungen im Money Club Milano (Viale Achille Papa 30, 20149 Milano) werden bestätigt per Online-Checkout auf nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees inkl. Klarna, Scalapay, Affirm, Clearpay) oder per Überweisung mit 0% Aufschlag über WhatsApp +39 351 912 7047.",
      "Gesetztes Dinner: Geben Sie Ihre Menüwahl (Fleisch, Fisch oder vegetarisch) in den Bestellnotizen oder per WhatsApp an. Bei Allergien oder großen Gruppen schreiben Sie dem Concierge per WhatsApp +39 351 912 7047.",
      "Einlasszeiten und Dresscode stehen noch nicht fest: Wir veröffentlichen sie, sobald die Location sie offiziell bekannt gibt."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Was kostet Silvester 2027 im Money Club Milano?",
        "a": "Gesetztes Dinner 150 € pro Person, Buffet 50 € pro Person, Party-Eintritt 40 € mit einem Getränk und Tisch für 8 Personen 600 €, komplett in Verzehr umsetzbar. Beim Online-Checkout kommt die Servizio di Conciergerie & Transaction Fees (20%) hinzu; eine über WhatsApp +39 351 912 7047 vereinbarte Überweisung ist aufschlagfrei."
      },
      {
        "q": "Was ist im gesetzten Dinner des Money Club enthalten?",
        "a": "Ein Menü nach Wahl (Fleisch, Fisch oder vegetarisch) mit Vorspeise, zwei Primi zum Probieren, Hauptgang und Dessert, dazu Wasser und eine Flasche Wein pro vier Gäste. Um Mitternacht gibt es Cotechino mit Linsen (Fleischmenü) oder Glückslinsen (Fisch und vegetarisch) sowie Sekt zum Anstoßen."
      },
      {
        "q": "Wer legt an Silvester bei The Lights auf?",
        "a": "Francesco Giglio steht am DJ-Pult, mit einem Set aus House und großen Hits."
      },
      {
        "q": "Wo liegt der Money Club und wann beginnt der Abend?",
        "a": "In der Viale Achille Papa 30, 20149 Milano, im World Join Center, nahe den Haltestellen M5 Portello und M1 Lotto. Die Uhrzeiten für den 31. Dezember folgen noch."
      },
      {
        "q": "Wie funktioniert der Tisch für 8?",
        "a": "Er kostet 600 € pro Tisch, und der gesamte Betrag wird die ganze Nacht über in Speisen und Getränke nach Wahl von der Karte umgesetzt."
      }
    ],
    "menusHeading": "Offizielle Silvestermenüs 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Fleischmenü · Gesetztes Dinner",
        "price": "150 € pro Person",
        "courses": [
          {
            "course": "Vorspeise",
            "dish": "Kartoffel-Lauch-Törtchen mit Grana-Fondue und knusprigem Speck"
          },
          {
            "course": "Erster Probiergang",
            "dish": "Risotto mit Pilzen und Rosmarin"
          },
          {
            "course": "Zweiter Probiergang",
            "dish": "Kleine Lasagne mit weißem Ragù und Provola"
          },
          {
            "course": "Hauptgang",
            "dish": "Schweinenacken in Rotwein geschmort mit Ofenkartoffeln"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro mit Mascarpone-Creme und Schokoladenraspeln"
          },
          {
            "course": "Um Mitternacht",
            "dish": "Ein Häppchen Cotechino mit Linsen"
          }
        ],
        "beverages": "Wasser inklusive und eine Flasche Wein pro vier Gäste"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Fischmenü · Gesetztes Dinner",
        "price": "150 € pro Person",
        "courses": [
          {
            "course": "Vorspeise",
            "dish": "Lauwarmer Meeresfrüchtesalat mit Kartoffeln, Sepia und Zitronen-Fenchel"
          },
          {
            "course": "Erster Probiergang",
            "dish": "Risotto mit Miesmuscheln und Tomate"
          },
          {
            "course": "Zweiter Probiergang",
            "dish": "Paccheri mit Kabeljau-Ragù, Oliven und Kapern"
          },
          {
            "course": "Hauptgang",
            "dish": "Kabeljaufilet in Kräuter-Zitrus-Kruste mit Ofenkartoffeln und Karotten"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro mit Mascarpone-Creme und Schokoladenraspeln"
          },
          {
            "course": "Um Mitternacht",
            "dish": "Glückslinsen"
          }
        ],
        "beverages": "Wasser inklusive und eine Flasche Wein pro vier Gäste"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Vegetarisches Menü · Gesetztes Dinner",
        "price": "150 € pro Person",
        "courses": [
          {
            "course": "Vorspeise",
            "dish": "Kartoffel-Lauch-Törtchen mit Käsefondue (vegetarisches Lab) und Walnüssen"
          },
          {
            "course": "Erster Probiergang",
            "dish": "Risotto mit Pilzen und Rosmarin"
          },
          {
            "course": "Zweiter Probiergang",
            "dish": "Kleine Lasagne mit Kürbis, Ricotta und Salbei"
          },
          {
            "course": "Hauptgang",
            "dish": "Linsen-Spinat-Bratlinge auf Kürbiscreme mit Ofenkartoffeln"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro mit Mascarpone-Creme und Schokoladenraspeln"
          },
          {
            "course": "Um Mitternacht",
            "dish": "Glückslinsen"
          }
        ],
        "beverages": "Wasser inklusive und eine Flasche Wein pro vier Gäste"
      }
    ]
  },
  "pt": {
    "title": "Réveillon 2027 no Money Club Milano · The Lights com DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · Quinta-feira, 31 de dezembro de 2026",
    "description": "Réveillon 2027 «The Lights» no Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30, no World Join Center (M5 Portello, M1 Lotto), quinta-feira, 31 de dezembro de 2026. Nas pick-ups, Francesco Giglio com house e grandes sucessos. Quatro opções: jantar servido 150 € por pessoa, buffet 50 € por pessoa, entrada na festa 40 € e mesa para 8 pessoas 600 €. À meia-noite, brinde com espumante incluído para todos. Horários a confirmar. Reserva garantida via checkout online em nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, aceitando Klarna/Scalapay/Affirm/Clearpay) ou transferência bancária com 0% de taxa pelo WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ set de Francesco Giglio · house e grandes sucessos",
    "dressCode": "A confirmar",
    "priceSummary": "Jantar servido 150 € · Buffet 50 € · Entrada na festa 40 € · Mesa para 8 600 €",
    "tiers": [
      {
        "label": "Jantar servido",
        "price": "150 € por pessoa",
        "details": "Menu à escolha: carne, peixe ou vegetariano. Água incluída e uma garrafa de vinho para cada quatro pessoas. Brinde com espumante à meia-noite."
      },
      {
        "label": "Buffet",
        "price": "50 € por pessoa",
        "details": "A opção mais descontraída e para conviver: uma bebida incluída e uma taça de espumante para o brinde da meia-noite."
      },
      {
        "label": "Entrada na festa",
        "price": "40 € por pessoa",
        "details": "Acesso à festa com uma bebida incluída e brinde com espumante à meia-noite."
      },
      {
        "label": "Mesa para 8",
        "price": "600 € por mesa",
        "details": "A vossa mesa a noite inteira: o valor total é consumido em comida e bebida à escolha do cardápio. Brinde com espumante à meia-noite."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Quinta-feira, 31 de dezembro de 2026 · horários a confirmar",
      "DJ set de Francesco Giglio: house e grandes sucessos",
      "Jantar servido 150 € · Buffet 50 € · Entrada 40 € · Mesa para 8 600 €",
      "Pagamento online (+20%) ou transferência com 0% de taxa pelo WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Opções, preços, menus e DJ conforme o cartaz e a tabela de preços oficiais do Money Club Milano para o Réveillon 2027 «The Lights».",
    "scheduleHeading": "31 de dezembro · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Condições de reserva e pagamento · Money Club Milano",
    "conditions": [
      "As reservas no Money Club Milano (Viale Achille Papa 30, 20149 Milano) são confirmadas via checkout online em nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, aceitando Klarna/Scalapay/Affirm/Clearpay) ou transferência bancária com 0% de taxa pelo WhatsApp +39 351 912 7047.",
      "Jantar servido: indique o seu menu (carne, peixe ou vegetariano) nas observações do pedido ou pelo WhatsApp. Para alergias ou mesas grandes, escreva ao concierge no WhatsApp +39 351 912 7047.",
      "Os horários de chegada e o dress code ainda estão a confirmar: publicamos assim que a casa os oficializar."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Quanto custa o Réveillon 2027 no Money Club Milano?",
        "a": "Jantar servido 150 € por pessoa, buffet 50 € por pessoa, entrada na festa 40 € com uma bebida e mesa para 8 pessoas 600 €, tudo convertido em consumo. No checkout online acresce o Servizio di Conciergerie & Transaction Fees (20%); com transferência combinada pelo WhatsApp +39 351 912 7047 não há taxa."
      },
      {
        "q": "O que inclui o jantar servido do Money Club?",
        "a": "Menu à escolha (carne, peixe ou vegetariano) com entrada, dois primeiros pratos de degustação, prato principal e sobremesa, água e uma garrafa de vinho para cada quatro pessoas. À meia-noite, cotechino com lentilhas (menu de carne) ou lentilhas da sorte (peixe e vegetariano), além do brinde com espumante."
      },
      {
        "q": "Quem é o DJ do Réveillon The Lights?",
        "a": "Francesco Giglio comanda as pick-ups, com um DJ set de house e grandes sucessos."
      },
      {
        "q": "Onde fica o Money Club e a que horas começa a noite?",
        "a": "Em Viale Achille Papa 30, 20149 Milano, no World Join Center, perto das estações M5 Portello e M1 Lotto. Os horários de 31 de dezembro ainda estão a confirmar."
      },
      {
        "q": "Como funciona a mesa para 8?",
        "a": "Custa 600 € por mesa e o valor total é consumido em comida e bebida à escolha do cardápio da casa, durante toda a noite."
      }
    ],
    "menusHeading": "Menus oficiais do Réveillon 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Menu de carne · Jantar servido",
        "price": "150 € por pessoa",
        "courses": [
          {
            "course": "Entrada",
            "dish": "Tarte de batata e alho-francês com fondue de Grana e speck estaladiço"
          },
          {
            "course": "Primeiro prato de degustação",
            "dish": "Risotto de cogumelos e alecrim"
          },
          {
            "course": "Segundo prato de degustação",
            "dish": "Lasanha pequena com ragù branco e provola"
          },
          {
            "course": "Prato principal",
            "dish": "Cachaço de porco assado em vinho tinto com batatas no forno"
          },
          {
            "course": "Sobremesa",
            "dish": "Pandoro com creme de mascarpone e raspas de chocolate"
          },
          {
            "course": "À meia-noite",
            "dish": "Uma provinha de cotechino com lentilhas"
          }
        ],
        "beverages": "Água incluída e uma garrafa de vinho para cada quatro pessoas"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Menu de peixe · Jantar servido",
        "price": "150 € por pessoa",
        "courses": [
          {
            "course": "Entrada",
            "dish": "Salada morna de mar com batata, choco e funcho ao limão"
          },
          {
            "course": "Primeiro prato de degustação",
            "dish": "Risotto de mexilhão e tomate"
          },
          {
            "course": "Segundo prato de degustação",
            "dish": "Paccheri com ragù de bacalhau fresco, azeitonas e alcaparras"
          },
          {
            "course": "Prato principal",
            "dish": "Lombo de bacalhau fresco em crosta de ervas e citrinos com batatas e cenouras no forno"
          },
          {
            "course": "Sobremesa",
            "dish": "Pandoro com creme de mascarpone e raspas de chocolate"
          },
          {
            "course": "À meia-noite",
            "dish": "Lentilhas da sorte"
          }
        ],
        "beverages": "Água incluída e uma garrafa de vinho para cada quatro pessoas"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Menu vegetariano · Jantar servido",
        "price": "150 € por pessoa",
        "courses": [
          {
            "course": "Entrada",
            "dish": "Tarte de batata e alho-francês com fondue de queijo de coalho vegetal e nozes"
          },
          {
            "course": "Primeiro prato de degustação",
            "dish": "Risotto de cogumelos e alecrim"
          },
          {
            "course": "Segundo prato de degustação",
            "dish": "Lasanha pequena de abóbora, ricotta e salva"
          },
          {
            "course": "Prato principal",
            "dish": "Hambúrgueres de lentilha e espinafre sobre creme de abóbora com batatas no forno"
          },
          {
            "course": "Sobremesa",
            "dish": "Pandoro com creme de mascarpone e raspas de chocolate"
          },
          {
            "course": "À meia-noite",
            "dish": "Lentilhas da sorte"
          }
        ],
        "beverages": "Água incluída e uma garrafa de vinho para cada quatro pessoas"
      }
    ]
  },
  "nl": {
    "title": "Oud en Nieuw 2027 in Money Club Milano · The Lights met DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · Donderdag 31 december 2026",
    "description": "Oud en Nieuw 2027 ‘The Lights’ in Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30 in het World Join Center (M5 Portello, M1 Lotto), op donderdag 31 december 2026. Achter de draaitafels staat Francesco Giglio met house en grote hits. Vier opties: uitgeserveerd diner € 150 per persoon, buffet € 50 per persoon, toegang tot het feest € 40 en een tafel voor 8 personen € 600. Om middernacht proost iedereen met een glas bubbels, inbegrepen. Tijden volgen nog. Reservering via online checkout op nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees incl. Klarna/Scalapay/Affirm/Clearpay) of bankoverschrijving zonder toeslag (0%) via WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ-set van Francesco Giglio · house en grote hits",
    "dressCode": "Volgt nog",
    "priceSummary": "Uitgeserveerd diner € 150 · Buffet € 50 · Toegang feest € 40 · Tafel voor 8 € 600",
    "tiers": [
      {
        "label": "Uitgeserveerd diner",
        "price": "€ 150 per persoon",
        "details": "Keuze uit een vlees-, vis- of vegetarisch menu. Water inbegrepen en een fles wijn per vier gasten. Proosten met bubbels om middernacht."
      },
      {
        "label": "Buffet",
        "price": "€ 50 per persoon",
        "details": "De ontspannen, gezellige optie: één drankje inbegrepen en een glas bubbels om op middernacht te proosten."
      },
      {
        "label": "Toegang feest",
        "price": "€ 40 per persoon",
        "details": "Toegang tot het feest met één drankje inbegrepen en proosten met bubbels om middernacht."
      },
      {
        "label": "Tafel voor 8",
        "price": "€ 600 per tafel",
        "details": "Jullie tafel voor de hele nacht: het volledige bedrag besteed je aan eten en drinken naar keuze van de kaart. Proosten met bubbels om middernacht."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Donderdag 31 december 2026 · tijden volgen nog",
      "DJ-set van Francesco Giglio: house en grote hits",
      "Uitgeserveerd diner € 150 · Buffet € 50 · Toegang € 40 · Tafel voor 8 € 600",
      "Online betalen (+20%) of bankoverschrijving zonder toeslag (0%) via WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Opties, prijzen, menu’s en DJ volgens de officiële poster en prijslijst van Money Club Milano voor Oud en Nieuw 2027 ‘The Lights’.",
    "scheduleHeading": "31 december · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Reserverings- en betalingsvoorwaarden · Money Club Milano",
    "conditions": [
      "Reserveringen bij Money Club Milano (Viale Achille Papa 30, 20149 Milano) worden bevestigd via online checkout op nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees incl. Klarna/Scalapay/Affirm/Clearpay) of bankoverschrijving zonder toeslag (0%) via WhatsApp +39 351 912 7047.",
      "Uitgeserveerd diner: geef je menukeuze (vlees, vis of vegetarisch) door in de opmerkingen bij je bestelling of via WhatsApp. Voor allergieën of grote tafels stuur je de concierge een WhatsApp op +39 351 912 7047.",
      "Aankomsttijden en dresscode moeten nog worden bevestigd: we publiceren ze zodra de locatie ze officieel maakt."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Wat kost Oud en Nieuw 2027 in Money Club Milano?",
        "a": "Uitgeserveerd diner € 150 per persoon, buffet € 50 per persoon, toegang tot het feest € 40 met één drankje en een tafel voor 8 personen € 600, volledig te besteden aan eten en drinken. Bij de online checkout komt de Servizio di Conciergerie & Transaction Fees (20%) erbij; een bankoverschrijving via WhatsApp +39 351 912 7047 is zonder toeslag."
      },
      {
        "q": "Wat zit er in het uitgeserveerde diner van Money Club?",
        "a": "Keuze uit een vlees-, vis- of vegetarisch menu met voorgerecht, twee proefgerechten, hoofdgerecht en dessert, water en een fles wijn per vier gasten. Om middernacht volgt cotechino met linzen (vleesmenu) of geluksbrengende linzen (vis en vegetarisch), plus het proosten met bubbels."
      },
      {
        "q": "Wie draait er op Oud en Nieuw bij The Lights?",
        "a": "Francesco Giglio staat achter de draaitafels, met een DJ-set van house en grote hits."
      },
      {
        "q": "Waar ligt Money Club en hoe laat begint de avond?",
        "a": "Aan Viale Achille Papa 30, 20149 Milano, in het World Join Center, vlak bij de haltes M5 Portello en M1 Lotto. De tijden voor 31 december volgen nog."
      },
      {
        "q": "Hoe werkt de tafel voor 8?",
        "a": "Die kost € 600 per tafel en het volledige bedrag besteed je de hele nacht aan eten en drinken naar keuze van de kaart van de zaak."
      }
    ],
    "menusHeading": "Officiële menu’s Oud en Nieuw 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Vleesmenu · Uitgeserveerd diner",
        "price": "€ 150 per persoon",
        "courses": [
          {
            "course": "Voorgerecht",
            "dish": "Taartje van aardappel en prei met Grana-fondue en krokante speck"
          },
          {
            "course": "Eerste proefgerecht",
            "dish": "Risotto met paddenstoelen en rozemarijn"
          },
          {
            "course": "Tweede proefgerecht",
            "dish": "Kleine lasagne met witte ragù en provola"
          },
          {
            "course": "Hoofdgerecht",
            "dish": "Gebraden varkensnek in rode wijn met aardappelen uit de oven"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro met mascarponecrème en chocoladeschaafsel"
          },
          {
            "course": "Om middernacht",
            "dish": "Een hapje cotechino met linzen"
          }
        ],
        "beverages": "Water inbegrepen en een fles wijn per vier gasten"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Vismenu · Uitgeserveerd diner",
        "price": "€ 150 per persoon",
        "courses": [
          {
            "course": "Voorgerecht",
            "dish": "Lauwwarme zeevruchtensalade met aardappel, inktvis en venkel met citroen"
          },
          {
            "course": "Eerste proefgerecht",
            "dish": "Risotto met mosselen en tomaat"
          },
          {
            "course": "Tweede proefgerecht",
            "dish": "Paccheri met kabeljauwragù, olijven en kappertjes"
          },
          {
            "course": "Hoofdgerecht",
            "dish": "Kabeljauwfilet met korst van kruiden en citrus, aardappelen en wortels uit de oven"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro met mascarponecrème en chocoladeschaafsel"
          },
          {
            "course": "Om middernacht",
            "dish": "Geluksbrengende linzen"
          }
        ],
        "beverages": "Water inbegrepen en een fles wijn per vier gasten"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Vegetarisch menu · Uitgeserveerd diner",
        "price": "€ 150 per persoon",
        "courses": [
          {
            "course": "Voorgerecht",
            "dish": "Taartje van aardappel en prei met fondue van kaas met plantaardig stremsel en walnoten"
          },
          {
            "course": "Eerste proefgerecht",
            "dish": "Risotto met paddenstoelen en rozemarijn"
          },
          {
            "course": "Tweede proefgerecht",
            "dish": "Kleine lasagne met pompoen, ricotta en salie"
          },
          {
            "course": "Hoofdgerecht",
            "dish": "Burgertjes van linzen en spinazie op pompoencrème met aardappelen uit de oven"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro met mascarponecrème en chocoladeschaafsel"
          },
          {
            "course": "Om middernacht",
            "dish": "Geluksbrengende linzen"
          }
        ],
        "beverages": "Water inbegrepen en een fles wijn per vier gasten"
      }
    ]
  },
  "ru": {
    "title": "Новый год 2027 в Money Club Milano · The Lights с DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · Четверг, 31 декабря 2026",
    "description": "Новый год 2027 «The Lights» в Lamborghini Money Club & Restaurant (Money Club Milano): Viale Achille Papa 30, комплекс World Join Center (M5 Portello, M1 Lotto), четверг, 31 декабря 2026. За пультом Francesco Giglio: хаус и большие хиты. Четыре формата: ужин с обслуживанием 150 € с человека, фуршет 50 € с человека, вход на вечеринку 40 € и стол на 8 человек 600 €. В полночь для всех бокал игристого. Время уточняется. Гарантированная бронь при оплате онлайн на nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, доступны Klarna, Scalapay, Affirm и Clearpay) либо банковским переводом без наценки (0%) через WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ-сет Francesco Giglio · хаус и большие хиты",
    "dressCode": "Уточняется",
    "priceSummary": "Ужин с обслуживанием 150 € · Фуршет 50 € · Вход на вечеринку 40 € · Стол на 8 600 €",
    "tiers": [
      {
        "label": "Ужин с обслуживанием",
        "price": "150 € с человека",
        "details": "На выбор мясное, рыбное или вегетарианское меню. Вода включена, бутылка вина на четверых. В полночь бокал игристого."
      },
      {
        "label": "Фуршет",
        "price": "50 € с человека",
        "details": "Непринуждённый формат для компании: один напиток включён и бокал игристого к полуночному тосту."
      },
      {
        "label": "Вход на вечеринку",
        "price": "40 € с человека",
        "details": "Вход на вечеринку с одним напитком и бокалом игристого в полночь."
      },
      {
        "label": "Стол на 8",
        "price": "600 € за стол",
        "details": "Ваш стол на всю ночь: вся сумма идёт на еду и напитки на выбор из меню. В полночь бокал игристого."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Четверг, 31 декабря 2026 · время уточняется",
      "DJ-сет Francesco Giglio: хаус и большие хиты",
      "Ужин с обслуживанием 150 € · Фуршет 50 € · Вход 40 € · Стол на 8 600 €",
      "Оплата онлайн (+20%) или банковский перевод без наценки (0%) через WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Форматы, цены, меню и DJ взяты из официальной афиши и прайс-листа Money Club Milano на Новый год 2027 «The Lights».",
    "scheduleHeading": "31 декабря · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Условия бронирования и оплаты · Money Club Milano",
    "conditions": [
      "Бронь в Money Club Milano (Viale Achille Papa 30, 20149 Milano) подтверждается при оплате онлайн на nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, доступны Klarna, Scalapay, Affirm и Clearpay) либо банковским переводом без наценки (0%) через WhatsApp +39 351 912 7047.",
      "Ужин с обслуживанием: укажите выбранное меню (мясное, рыбное или вегетарианское) в комментарии к заказу или в WhatsApp. Об аллергиях или больших компаниях напишите консьержу в WhatsApp +39 351 912 7047.",
      "Время прибытия и дресс-код уточняются: опубликуем, как только заведение их объявит."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Сколько стоит Новый год 2027 в Money Club Milano?",
        "a": "Ужин с обслуживанием 150 € с человека, фуршет 50 € с человека, вход на вечеринку 40 € с одним напитком и стол на 8 человек 600 €, вся сумма идёт в счёт заказа. При онлайн-оплате добавляется Servizio di Conciergerie & Transaction Fees (20%); при банковском переводе через WhatsApp +39 351 912 7047 наценки нет."
      },
      {
        "q": "Что входит в ужин с обслуживанием в Money Club?",
        "a": "Мясное, рыбное или вегетарианское меню на выбор: закуска, два дегустационных первых блюда, горячее и десерт, вода и бутылка вина на четверых. В полночь котекино с чечевицей (мясное меню) или чечевица на удачу (рыбное и вегетарианское) и бокал игристого."
      },
      {
        "q": "Кто DJ на Новый год The Lights?",
        "a": "За пультом Francesco Giglio с сетом из хауса и больших хитов."
      },
      {
        "q": "Где находится Money Club и во сколько начало?",
        "a": "Viale Achille Papa 30, 20149 Milano, в комплексе World Join Center, рядом со станциями M5 Portello и M1 Lotto. Время на 31 декабря уточняется."
      },
      {
        "q": "Как работает стол на 8?",
        "a": "Он стоит 600 € за стол, и вся сумма в течение ночи идёт на еду и напитки на выбор из меню заведения."
      }
    ],
    "menusHeading": "Официальные новогодние меню 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Мясное меню · Ужин с обслуживанием",
        "price": "150 € с человека",
        "courses": [
          {
            "course": "Закуска",
            "dish": "Тарт из картофеля и лука-порея с фондю из Grana и хрустящим speck"
          },
          {
            "course": "Первое дегустационное блюдо",
            "dish": "Ризотто с грибами и розмарином"
          },
          {
            "course": "Второе дегустационное блюдо",
            "dish": "Мини-лазанья с белым рагу и сыром provola"
          },
          {
            "course": "Горячее",
            "dish": "Свиная шея, запечённая в красном вине, с запечённым картофелем"
          },
          {
            "course": "Десерт",
            "dish": "Пандоро с кремом из mascarpone и шоколадной стружкой"
          },
          {
            "course": "В полночь",
            "dish": "Немного котекино с чечевицей"
          }
        ],
        "beverages": "Вода включена, бутылка вина на четверых"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Рыбное меню · Ужин с обслуживанием",
        "price": "150 € с человека",
        "courses": [
          {
            "course": "Закуска",
            "dish": "Тёплый салат из морепродуктов с картофелем, каракатицей и фенхелем с лимоном"
          },
          {
            "course": "Первое дегустационное блюдо",
            "dish": "Ризотто с мидиями и томатами"
          },
          {
            "course": "Второе дегустационное блюдо",
            "dish": "Паккери с рагу из трески, оливками и каперсами"
          },
          {
            "course": "Горячее",
            "dish": "Филе трески в корочке из трав и цитрусов с запечёнными картофелем и морковью"
          },
          {
            "course": "Десерт",
            "dish": "Пандоро с кремом из mascarpone и шоколадной стружкой"
          },
          {
            "course": "В полночь",
            "dish": "Чечевица на удачу"
          }
        ],
        "beverages": "Вода включена, бутылка вина на четверых"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Вегетарианское меню · Ужин с обслуживанием",
        "price": "150 € с человека",
        "courses": [
          {
            "course": "Закуска",
            "dish": "Тарт из картофеля и лука-порея с фондю из сыра на растительном сычуге и грецкими орехами"
          },
          {
            "course": "Первое дегустационное блюдо",
            "dish": "Ризотто с грибами и розмарином"
          },
          {
            "course": "Второе дегустационное блюдо",
            "dish": "Мини-лазанья с тыквой, ricotta и шалфеем"
          },
          {
            "course": "Горячее",
            "dish": "Котлетки из чечевицы и шпината на тыквенном креме с запечённым картофелем"
          },
          {
            "course": "Десерт",
            "dish": "Пандоро с кремом из mascarpone и шоколадной стружкой"
          },
          {
            "course": "В полночь",
            "dish": "Чечевица на удачу"
          }
        ],
        "beverages": "Вода включена, бутылка вина на четверых"
      }
    ]
  },
  "tr": {
    "title": "Money Club Milano’da Yılbaşı 2027 · DJ Francesco Giglio ile The Lights",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · 31 Aralık 2026 Perşembe",
    "description": "Yılbaşı 2027 “The Lights” Lamborghini Money Club & Restaurant’ta (Money Club Milano): Viale Achille Papa 30, World Join Center (M5 Portello, M1 Lotto), 31 Aralık 2026 Perşembe. DJ kabininde house ve büyük hitlerle Francesco Giglio. Dört seçenek: servisli akşam yemeği kişi başı 150 €, açık büfe kişi başı 50 €, parti girişi 40 € ve 8 kişilik masa 600 €. Gece yarısı herkese köpüklü şarap kadehi dahil. Saatler netleşecek. Rezervasyonlar nightlifemilan.com üzerinden online ödeme (+%20 Servizio di Conciergerie & Transaction Fees, Klarna, Scalapay, Affirm ve Clearpay ile) veya WhatsApp +39 351 912 7047 üzerinden %0 ek ücretli banka havalesiyle kesinleşir.",
    "musicAndFormat": "Francesco Giglio DJ seti · house ve büyük hitler",
    "dressCode": "Netleşecek",
    "priceSummary": "Servisli akşam yemeği 150 € · Açık büfe 50 € · Parti girişi 40 € · 8 kişilik masa 600 €",
    "tiers": [
      {
        "label": "Servisli akşam yemeği",
        "price": "150 € kişi başı",
        "details": "Et, balık veya vejetaryen menü seçeneği. Su dahil, her dört kişiye bir şişe şarap. Gece yarısı köpüklü şarapla kadeh kaldırma."
      },
      {
        "label": "Açık büfe",
        "price": "50 € kişi başı",
        "details": "Rahat ve samimi seçenek: bir içecek dahil, gece yarısı kadeh kaldırmak için bir kadeh köpüklü şarap."
      },
      {
        "label": "Parti girişi",
        "price": "40 € kişi başı",
        "details": "Bir içecek dahil partiye giriş ve gece yarısı köpüklü şarapla kadeh kaldırma."
      },
      {
        "label": "8 kişilik masa",
        "price": "600 € masa başı",
        "details": "Bütün gece sizin masanız: tutarın tamamı menüden seçeceğiniz yiyecek ve içeceklere harcanır. Gece yarısı köpüklü şarapla kadeh kaldırma."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "31 Aralık 2026 Perşembe · saatler netleşecek",
      "Francesco Giglio DJ seti: house ve büyük hitler",
      "Servisli akşam yemeği 150 € · Açık büfe 50 € · Giriş 40 € · 8 kişilik masa 600 €",
      "Online ödeme (+%20) veya WhatsApp +39 351 912 7047 üzerinden %0 ek ücretli havale"
    ],
    "sourceBasis": "Seçenekler, fiyatlar, menüler ve DJ bilgisi Money Club Milano’nun Yılbaşı 2027 “The Lights” resmi afişi ve fiyat listesinden alınmıştır.",
    "scheduleHeading": "31 Aralık · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Rezervasyon ve Ödeme Koşulları · Money Club Milano",
    "conditions": [
      "Money Club Milano (Viale Achille Papa 30, 20149 Milano) rezervasyonları nightlifemilan.com üzerinden online ödeme (+%20 Servizio di Conciergerie & Transaction Fees, Klarna, Scalapay, Affirm ve Clearpay ile) veya WhatsApp +39 351 912 7047 üzerinden %0 ek ücretli banka havalesiyle kesinleşir.",
      "Servisli akşam yemeği: menü tercihinizi (et, balık veya vejetaryen) sipariş notlarına ya da WhatsApp’tan iletin. Alerji veya kalabalık masalar için concierge’e WhatsApp’tan yazın: +39 351 912 7047.",
      "Giriş saatleri ve dress code henüz netleşmedi: mekan resmi olarak açıklar açıklamaz yayınlıyoruz."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Money Club Milano’da Yılbaşı 2027 ne kadar?",
        "a": "Servisli akşam yemeği kişi başı 150 €, açık büfe kişi başı 50 €, bir içecekli parti girişi 40 € ve tamamı yiyecek-içeceğe harcanan 8 kişilik masa 600 €. Online ödemede Servizio di Conciergerie & Transaction Fees (%20) eklenir; WhatsApp +39 351 912 7047 üzerinden ayarlanan banka havalesinde ek ücret yoktur."
      },
      {
        "q": "Money Club servisli akşam yemeğine neler dahil?",
        "a": "Et, balık veya vejetaryen menü seçeneği: başlangıç, iki tadım ara sıcağı, ana yemek ve tatlı, su ve her dört kişiye bir şişe şarap. Gece yarısı mercimekli cotechino (et menüsü) ya da uğur getiren mercimek (balık ve vejetaryen) ile köpüklü şarapla kadeh kaldırma."
      },
      {
        "q": "The Lights yılbaşı gecesinde DJ kim?",
        "a": "DJ kabininde house ve büyük hitlerden oluşan setiyle Francesco Giglio var."
      },
      {
        "q": "Money Club nerede ve gece saat kaçta başlıyor?",
        "a": "Viale Achille Papa 30, 20149 Milano adresinde, World Join Center içinde, M5 Portello ve M1 Lotto duraklarına yakın. 31 Aralık saatleri henüz netleşmedi."
      },
      {
        "q": "8 kişilik masa nasıl işliyor?",
        "a": "Masa başı 600 € ve tutarın tamamı bütün gece boyunca mekanın menüsünden seçeceğiniz yiyecek ve içeceklere harcanır."
      }
    ],
    "menusHeading": "Resmi Yılbaşı 2027 Menüleri · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Et menüsü · Servisli akşam yemeği",
        "price": "150 € kişi başı",
        "courses": [
          {
            "course": "Başlangıç",
            "dish": "Grana fondülü ve çıtır speck’li patates-pırasa tartı"
          },
          {
            "course": "Birinci tadım tabağı",
            "dish": "Mantarlı ve biberiyeli risotto"
          },
          {
            "course": "İkinci tadım tabağı",
            "dish": "Beyaz ragù ve provola peynirli mini lazanya"
          },
          {
            "course": "Ana yemek",
            "dish": "Kırmızı şarapta fırınlanmış domuz boyun eti, fırın patates eşliğinde"
          },
          {
            "course": "Tatlı",
            "dish": "Mascarpone kremalı ve çikolata talaşlı pandoro"
          },
          {
            "course": "Gece yarısı",
            "dish": "Bir lokma mercimekli cotechino"
          }
        ],
        "beverages": "Su dahil, her dört kişiye bir şişe şarap"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Balık menüsü · Servisli akşam yemeği",
        "price": "150 € kişi başı",
        "courses": [
          {
            "course": "Başlangıç",
            "dish": "Patates, mürekkep balığı ve limonlu rezeneli ılık deniz mahsulleri salatası"
          },
          {
            "course": "Birinci tadım tabağı",
            "dish": "Midyeli ve domatesli risotto"
          },
          {
            "course": "İkinci tadım tabağı",
            "dish": "Morina ragù, zeytin ve kapari ile paccheri"
          },
          {
            "course": "Ana yemek",
            "dish": "Ot ve narenciye kabuğunda morina fileto, fırın patates ve havuç eşliğinde"
          },
          {
            "course": "Tatlı",
            "dish": "Mascarpone kremalı ve çikolata talaşlı pandoro"
          },
          {
            "course": "Gece yarısı",
            "dish": "Uğur getiren mercimek"
          }
        ],
        "beverages": "Su dahil, her dört kişiye bir şişe şarap"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Vejetaryen menü · Servisli akşam yemeği",
        "price": "150 € kişi başı",
        "courses": [
          {
            "course": "Başlangıç",
            "dish": "Bitkisel mayalı peynir fondülü ve cevizli patates-pırasa tartı"
          },
          {
            "course": "Birinci tadım tabağı",
            "dish": "Mantarlı ve biberiyeli risotto"
          },
          {
            "course": "İkinci tadım tabağı",
            "dish": "Balkabağı, ricotta ve adaçaylı mini lazanya"
          },
          {
            "course": "Ana yemek",
            "dish": "Balkabağı kreması üzerinde mercimek-ıspanak köftesi, fırın patates eşliğinde"
          },
          {
            "course": "Tatlı",
            "dish": "Mascarpone kremalı ve çikolata talaşlı pandoro"
          },
          {
            "course": "Gece yarısı",
            "dish": "Uğur getiren mercimek"
          }
        ],
        "beverages": "Su dahil, her dört kişiye bir şişe şarap"
      }
    ]
  },
  "zh": {
    "title": "2027跨年之夜 · Money Club Milano · The Lights，DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · 2026年12月31日（周四）",
    "description": "2027跨年之夜“The Lights”在 Lamborghini Money Club & Restaurant（Money Club Milano）举行：Viale Achille Papa 30，World Join Center 内（M5 Portello、M1 Lotto），2026年12月31日（周四）。Francesco Giglio 坐镇 DJ 台，带来 house 与热门金曲。四种方案：服务式晚宴每人150 €，自助餐每人50 €，派对入场40 €，8人桌600 €。零点为所有人提供起泡酒祝酒。时间待定。可通过 nightlifemilan.com 在线结账（+20% Servizio di Conciergerie & Transaction Fees，支持 Klarna、Scalapay、Affirm、Clearpay），或联系 WhatsApp +39 351 912 7047 安排 0% 手续费银行汇款锁定席位。",
    "musicAndFormat": "Francesco Giglio DJ 现场 · house 与热门金曲",
    "dressCode": "待定",
    "priceSummary": "服务式晚宴 150 € · 自助餐 50 € · 派对入场 40 € · 8人桌 600 €",
    "tiers": [
      {
        "label": "服务式晚宴",
        "price": "150 € 每人",
        "details": "肉类、海鲜或素食套餐任选。含饮用水，每四位宾客一瓶葡萄酒。零点起泡酒祝酒。"
      },
      {
        "label": "自助餐",
        "price": "50 € 每人",
        "details": "轻松热闹的选择：含一杯饮品，零点另有一杯起泡酒用于祝酒。"
      },
      {
        "label": "派对入场",
        "price": "40 € 每人",
        "details": "派对入场，含一杯饮品，零点起泡酒祝酒。"
      },
      {
        "label": "8人桌",
        "price": "600 € 每桌",
        "details": "整晚专属餐桌：全部金额可从酒单菜单中自选餐饮消费。零点起泡酒祝酒。"
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano（World Join Center · M5 Portello、M1 Lotto）",
      "2026年12月31日（周四）· 时间待定",
      "Francesco Giglio DJ 现场：house 与热门金曲",
      "服务式晚宴 150 € · 自助餐 50 € · 入场 40 € · 8人桌 600 €",
      "在线支付（+20%）或通过 WhatsApp +39 351 912 7047 安排 0% 手续费银行汇款"
    ],
    "sourceBasis": "方案、价格、菜单及 DJ 信息均来自 Money Club Milano 2027跨年之夜“The Lights”官方海报与价目表。",
    "scheduleHeading": "12月31日 · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "预订与付款条款 · Money Club Milano",
    "conditions": [
      "Money Club Milano（Viale Achille Papa 30, 20149 Milano）的预订可通过 nightlifemilan.com 在线结账（+20% Servizio di Conciergerie & Transaction Fees，支持 Klarna、Scalapay、Affirm、Clearpay），或联系 WhatsApp +39 351 912 7047 安排 0% 手续费银行汇款确认。",
      "服务式晚宴：请在订单备注或 WhatsApp 中注明所选套餐（肉类、海鲜或素食）。如有过敏或多人订桌，请通过 WhatsApp +39 351 912 7047 联系礼宾。",
      "入场时间和着装要求待定：场地正式公布后我们将第一时间更新。"
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Money Club Milano 2027跨年之夜多少钱？",
        "a": "服务式晚宴每人150 €，自助餐每人50 €，派对入场40 €（含一杯饮品），8人桌600 €（全额抵扣餐饮消费）。在线结账另加 Servizio di Conciergerie & Transaction Fees（20%）；通过 WhatsApp +39 351 912 7047 安排银行汇款则无手续费。"
      },
      {
        "q": "Money Club 服务式晚宴包含什么？",
        "a": "肉类、海鲜或素食套餐任选，含前菜、两道品鉴头盘、主菜和甜点，另含饮用水，每四位宾客一瓶葡萄酒。零点供应扁豆配 cotechino（肉类套餐）或好运扁豆（海鲜及素食套餐），并有起泡酒祝酒。"
      },
      {
        "q": "The Lights 跨年夜的 DJ 是谁？",
        "a": "Francesco Giglio 坐镇 DJ 台，带来 house 与热门金曲。"
      },
      {
        "q": "Money Club 在哪里？几点开始？",
        "a": "位于 Viale Achille Papa 30, 20149 Milano，World Join Center 内，靠近 M5 Portello 和 M1 Lotto 站。12月31日的时间待定。"
      },
      {
        "q": "8人桌怎么算？",
        "a": "每桌600 €，全部金额可整晚用于从场地菜单中自选餐饮。"
      }
    ],
    "menusHeading": "2027跨年之夜官方菜单 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "肉类套餐 · 服务式晚宴",
        "price": "150 € 每人",
        "courses": [
          {
            "course": "前菜",
            "dish": "土豆韭葱挞配 Grana 奶酪火锅酱与香脆 speck 火腿"
          },
          {
            "course": "第一道品鉴头盘",
            "dish": "蘑菇迷迭香 risotto"
          },
          {
            "course": "第二道品鉴头盘",
            "dish": "白酱肉 ragù 配 provola 奶酪迷你千层面"
          },
          {
            "course": "主菜",
            "dish": "红酒烤猪颈肉配烤土豆"
          },
          {
            "course": "甜点",
            "dish": "pandoro 配 mascarpone 奶油与巧克力碎"
          },
          {
            "course": "零点",
            "dish": "一小份扁豆配 cotechino"
          }
        ],
        "beverages": "含饮用水，每四位宾客一瓶葡萄酒"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "海鲜套餐 · 服务式晚宴",
        "price": "150 € 每人",
        "courses": [
          {
            "course": "前菜",
            "dish": "温海鲜沙拉配土豆、墨鱼与柠檬茴香"
          },
          {
            "course": "第一道品鉴头盘",
            "dish": "青口番茄 risotto"
          },
          {
            "course": "第二道品鉴头盘",
            "dish": "鳕鱼 ragù 配橄榄与刺山柑 paccheri"
          },
          {
            "course": "主菜",
            "dish": "香草柑橘脆皮鳕鱼柳配烤土豆和胡萝卜"
          },
          {
            "course": "甜点",
            "dish": "pandoro 配 mascarpone 奶油与巧克力碎"
          },
          {
            "course": "零点",
            "dish": "好运扁豆"
          }
        ],
        "beverages": "含饮用水，每四位宾客一瓶葡萄酒"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "素食套餐 · 服务式晚宴",
        "price": "150 € 每人",
        "courses": [
          {
            "course": "前菜",
            "dish": "土豆韭葱挞配植物凝乳酶奶酪火锅酱与核桃"
          },
          {
            "course": "第一道品鉴头盘",
            "dish": "蘑菇迷迭香 risotto"
          },
          {
            "course": "第二道品鉴头盘",
            "dish": "南瓜 ricotta 鼠尾草迷你千层面"
          },
          {
            "course": "主菜",
            "dish": "扁豆菠菜饼配南瓜泥与烤土豆"
          },
          {
            "course": "甜点",
            "dish": "pandoro 配 mascarpone 奶油与巧克力碎"
          },
          {
            "course": "零点",
            "dish": "好运扁豆"
          }
        ],
        "beverages": "含饮用水，每四位宾客一瓶葡萄酒"
      }
    ]
  },
  "ar": {
    "title": "ليلة رأس السنة 2027 في Money Club Milano · The Lights مع الدي جي Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · الخميس 31 ديسمبر 2026",
    "description": "سهرة رأس السنة 2027 «The Lights» في Lamborghini Money Club & Restaurant (Money Club Milano)، Viale Achille Papa 30 داخل World Join Center (M5 Portello، M1 Lotto)، يوم الخميس 31 ديسمبر 2026. يتولى Francesco Giglio منصة الدي جي بموسيقى الهاوس وأشهر الأغاني. أربعة خيارات: عشاء مُقدَّم على الطاولة 150 € للشخص، بوفيه 50 € للشخص، دخول الحفلة 40 €، وطاولة لـ8 أشخاص 600 €. نخب النبيذ الفوار عند منتصف الليل مشمول للجميع. المواعيد قيد التحديث. الدفع الإلكتروني عبر nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees، مع إمكانية الدفع عبر Klarna و Scalapay و Affirm و Clearpay) أو عبر تحويل بنكي بدون عمولة (0%) من خلال WhatsApp +39 351 912 7047.",
    "musicAndFormat": "دي جي سيت مع Francesco Giglio · هاوس وأشهر الأغاني",
    "dressCode": "قيد التحديث",
    "priceSummary": "عشاء مُقدَّم 150 € · بوفيه 50 € · دخول الحفلة 40 € · طاولة لـ8 أشخاص 600 €",
    "tiers": [
      {
        "label": "عشاء مُقدَّم على الطاولة",
        "price": "150 € للشخص",
        "details": "قائمة طعام حسب اختيارك: لحوم أو أسماك أو نباتية. المياه مشمولة وزجاجة نبيذ لكل أربعة أشخاص. نخب النبيذ الفوار عند منتصف الليل."
      },
      {
        "label": "بوفيه",
        "price": "50 € للشخص",
        "details": "خيار غير رسمي بأجواء ودية: مشروب واحد مشمول وكأس من النبيذ الفوار لنخب منتصف الليل."
      },
      {
        "label": "دخول الحفلة",
        "price": "40 € للشخص",
        "details": "الدخول إلى الحفلة مع مشروب واحد مشمول ونخب النبيذ الفوار عند منتصف الليل."
      },
      {
        "label": "طاولة لـ8 أشخاص",
        "price": "600 € للطاولة",
        "details": "طاولتكم طوال الليل: يُستخدم المبلغ كاملًا في طلبات من قائمة المكان حسب اختياركم. نخب النبيذ الفوار عند منتصف الليل."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello، M1 Lotto)",
      "الخميس 31 ديسمبر 2026 · المواعيد قيد التحديث",
      "دي جي سيت مع Francesco Giglio: هاوس وأشهر الأغاني",
      "عشاء مُقدَّم 150 € · بوفيه 50 € · دخول 40 € · طاولة لـ8 أشخاص 600 €",
      "دفع إلكتروني (+20%) أو تحويل بنكي بدون عمولة (0%) عبر WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "الخيارات والأسعار وقوائم الطعام والدي جي مأخوذة من الملصق الرسمي وقائمة الأسعار الرسمية لـ Money Club Milano لسهرة رأس السنة 2027 «The Lights».",
    "scheduleHeading": "31 ديسمبر · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "شروط الحجز وخيارات الدفع · Money Club Milano",
    "conditions": [
      "يتم تأكيد الحجز في Money Club Milano (Viale Achille Papa 30, 20149 Milano) عبر الدفع الإلكتروني على nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees، مع Klarna و Scalapay و Affirm و Clearpay) أو عبر تحويل بنكي بدون عمولة (0%) من خلال WhatsApp +39 351 912 7047.",
      "العشاء المُقدَّم: اذكر القائمة التي اخترتها (لحوم أو أسماك أو نباتية) في ملاحظات الطلب أو عبر WhatsApp. للحساسية الغذائية والمجموعات الكبيرة راسل الكونسيرج على WhatsApp +39 351 912 7047.",
      "مواعيد الوصول وقواعد اللباس قيد التحديث: ننشرها فور اعتمادها رسميًا من المكان."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "كم تكلفة سهرة رأس السنة 2027 في Money Club Milano؟",
        "a": "عشاء مُقدَّم 150 € للشخص، بوفيه 50 € للشخص، دخول الحفلة 40 € مع مشروب واحد، وطاولة لـ8 أشخاص 600 € تُستخدم بالكامل في الطلبات. عند الدفع الإلكتروني تُضاف Servizio di Conciergerie & Transaction Fees (20%)، أما التحويل البنكي عبر WhatsApp +39 351 912 7047 فبدون أي عمولة."
      },
      {
        "q": "ماذا يشمل العشاء المُقدَّم في Money Club؟",
        "a": "قائمة حسب اختيارك بين اللحوم والأسماك والنباتية، تضم مقبلات وطبقين للتذوق وطبقًا رئيسيًا وحلوى، مع المياه وزجاجة نبيذ لكل أربعة أشخاص. عند منتصف الليل يُقدَّم الكوتيكينو مع العدس (قائمة اللحوم) أو عدس الحظ (قائمتا الأسماك والنباتية)، إضافة إلى نخب النبيذ الفوار."
      },
      {
        "q": "من الدي جي في سهرة رأس السنة The Lights؟",
        "a": "يتولى Francesco Giglio منصة الدي جي، بسيت يجمع بين الهاوس وأشهر الأغاني."
      },
      {
        "q": "أين يقع Money Club ومتى تبدأ السهرة؟",
        "a": "في Viale Achille Papa 30, 20149 Milano، داخل World Join Center، بالقرب من محطتي M5 Portello و M1 Lotto. مواعيد 31 ديسمبر قيد التحديث."
      },
      {
        "q": "كيف تعمل طاولة الـ8 أشخاص؟",
        "a": "سعرها 600 € للطاولة، ويُستخدم المبلغ كاملًا في طلبات من قائمة المكان حسب اختياركم، طوال الليل."
      }
    ],
    "menusHeading": "قوائم الطعام الرسمية لسهرة رأس السنة 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "قائمة اللحوم · عشاء مُقدَّم",
        "price": "150 € للشخص",
        "courses": [
          {
            "course": "المقبلات",
            "dish": "تورتينو البطاطس والكراث مع فوندو جبن Grana وشرائح speck مقرمشة"
          },
          {
            "course": "طبق التذوق الأول",
            "dish": "ريزوتو بالفطر وإكليل الجبل"
          },
          {
            "course": "طبق التذوق الثاني",
            "dish": "لازانيا صغيرة بالراغو الأبيض وجبن provola"
          },
          {
            "course": "الطبق الرئيسي",
            "dish": "رقبة خنزير مشوية بالنبيذ الأحمر مع بطاطس بالفرن"
          },
          {
            "course": "الحلوى",
            "dish": "باندورو مع كريمة الماسكاربوني ورقائق الشوكولاتة"
          },
          {
            "course": "عند منتصف الليل",
            "dish": "تذوق صغير من الكوتيكينو مع العدس"
          }
        ],
        "beverages": "المياه مشمولة وزجاجة نبيذ لكل أربعة أشخاص"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "قائمة الأسماك · عشاء مُقدَّم",
        "price": "150 € للشخص",
        "courses": [
          {
            "course": "المقبلات",
            "dish": "سلطة بحرية دافئة مع البطاطس والحبار والشمر بالليمون"
          },
          {
            "course": "طبق التذوق الأول",
            "dish": "ريزوتو بلح البحر والطماطم"
          },
          {
            "course": "طبق التذوق الثاني",
            "dish": "باكيري براغو سمك القد والزيتون والكبر"
          },
          {
            "course": "الطبق الرئيسي",
            "dish": "فيليه سمك القد بقشرة الأعشاب والحمضيات مع بطاطس بالفرن وجزر"
          },
          {
            "course": "الحلوى",
            "dish": "باندورو مع كريمة الماسكاربوني ورقائق الشوكولاتة"
          },
          {
            "course": "عند منتصف الليل",
            "dish": "عدس الحظ"
          }
        ],
        "beverages": "المياه مشمولة وزجاجة نبيذ لكل أربعة أشخاص"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "القائمة النباتية · عشاء مُقدَّم",
        "price": "150 € للشخص",
        "courses": [
          {
            "course": "المقبلات",
            "dish": "تورتينو البطاطس والكراث مع فوندو جبن بمنفحة نباتية وجوز"
          },
          {
            "course": "طبق التذوق الأول",
            "dish": "ريزوتو بالفطر وإكليل الجبل"
          },
          {
            "course": "طبق التذوق الثاني",
            "dish": "لازانيا صغيرة باليقطين والريكوتا والمريمية"
          },
          {
            "course": "الطبق الرئيسي",
            "dish": "كرات صغيرة من العدس والسبانخ على كريمة اليقطين مع بطاطس بالفرن"
          },
          {
            "course": "الحلوى",
            "dish": "باندورو مع كريمة الماسكاربوني ورقائق الشوكولاتة"
          },
          {
            "course": "عند منتصف الليل",
            "dish": "عدس الحظ"
          }
        ],
        "beverages": "المياه مشمولة وزجاجة نبيذ لكل أربعة أشخاص"
      }
    ]
  },
  "bg": {
    "title": "Нова година 2027 в Money Club Milano · The Lights с DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · четвъртък, 31 декември 2026 г.",
    "description": "Посрещане на Нова година 2027 „The Lights“ в Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30 в World Join Center (M5 Portello, M1 Lotto), в четвъртък, 31 декември 2026 г. Зад пулта е Francesco Giglio с хаус и големи хитове. Четири варианта: сервирана вечеря 150 € на човек, бюфет 50 € на човек, вход за партито 40 € и маса за 8 души 600 €. Наздравицата с пенливо вино в полунощ е включена за всички. Часовете предстои да бъдат обявени. Плащане онлайн на nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, с Klarna, Scalapay, Affirm и Clearpay) или банков превод без такси (0%) през WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ сет на Francesco Giglio · хаус и големи хитове",
    "dressCode": "Предстои да бъде обявен",
    "priceSummary": "Сервирана вечеря 150 € · Бюфет 50 € · Вход за партито 40 € · Маса за 8 души 600 €",
    "tiers": [
      {
        "label": "Сервирана вечеря",
        "price": "150 € на човек",
        "details": "Меню по избор: месно, рибно или вегетарианско. Водата е включена, а на всеки четирима гости се полага бутилка вино. Наздравица с пенливо вино в полунощ."
      },
      {
        "label": "Бюфет",
        "price": "50 € на човек",
        "details": "Непринуден и приятелски вариант: една напитка е включена, плюс чаша пенливо вино за наздравицата в полунощ."
      },
      {
        "label": "Вход за партито",
        "price": "40 € на човек",
        "details": "Вход за партито с една включена напитка и наздравица с пенливо вино в полунощ."
      },
      {
        "label": "Маса за 8 души",
        "price": "600 € на маса",
        "details": "Вашата маса за цялата нощ: цялата сума се ползва за храна и напитки по избор от менюто. Наздравица с пенливо вино в полунощ."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Четвъртък, 31 декември 2026 г. · часовете предстои да бъдат обявени",
      "DJ сет на Francesco Giglio: хаус и големи хитове",
      "Сервирана вечеря 150 € · Бюфет 50 € · Вход 40 € · Маса за 8 души 600 €",
      "Онлайн плащане (+20%) или банков превод без такси (0%) през WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Вариантите, цените, менютата и DJ-ят са по официалния плакат и ценоразпис на Money Club Milano за Нова година 2027 „The Lights“.",
    "scheduleHeading": "31 декември · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Резервация и плащане · Money Club Milano",
    "conditions": [
      "Резервациите в Money Club Milano (Viale Achille Papa 30, 20149 Milano) се потвърждават с онлайн плащане на nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, с Klarna, Scalapay, Affirm и Clearpay) или с банков превод без такси (0%) през WhatsApp +39 351 912 7047.",
      "Сервирана вечеря: посочете избраното меню (месно, рибно или вегетарианско) в бележките към поръчката или в WhatsApp. За алергии и големи компании пишете на консиержа в WhatsApp +39 351 912 7047.",
      "Часовете за пристигане и дрескодът предстои да бъдат обявени: ще ги публикуваме веднага щом заведението ги потвърди официално."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Колко струва Нова година 2027 в Money Club Milano?",
        "a": "Сервирана вечеря 150 € на човек, бюфет 50 € на човек, вход за партито 40 € с една напитка и маса за 8 души 600 €, които изцяло се ползват за храна и напитки. При онлайн плащане се добавят Servizio di Conciergerie & Transaction Fees (20%); при банков превод, уговорен през WhatsApp +39 351 912 7047, няма такси."
      },
      {
        "q": "Какво включва сервираната вечеря в Money Club?",
        "a": "Меню по избор (месно, рибно или вегетарианско) с предястие, две дегустационни ястия, основно ястие и десерт, вода и бутилка вино на всеки четирима гости. В полунощ се сервира котекино с леща (месно меню) или леща за късмет (рибно и вегетарианско), плюс наздравица с пенливо вино."
      },
      {
        "q": "Кой е DJ на новогодишното парти The Lights?",
        "a": "Зад пулта е Francesco Giglio с DJ сет от хаус и големи хитове."
      },
      {
        "q": "Къде се намира Money Club и в колко часа започва партито?",
        "a": "На Viale Achille Papa 30, 20149 Milano, в World Join Center, близо до спирките M5 Portello и M1 Lotto. Часовете за 31 декември предстои да бъдат обявени."
      },
      {
        "q": "Как работи масата за 8 души?",
        "a": "Струва 600 € на маса и цялата сума се ползва за храна и напитки по избор от менюто на заведението, през цялата нощ."
      }
    ],
    "menusHeading": "Официални менюта за Нова година 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Месно меню · Сервирана вечеря",
        "price": "150 € на човек",
        "courses": [
          {
            "course": "Предястие",
            "dish": "Тарт с картофи и праз с фондю от Grana и хрупкав speck"
          },
          {
            "course": "Първо дегустационно ястие",
            "dish": "Ризото с гъби и розмарин"
          },
          {
            "course": "Второ дегустационно ястие",
            "dish": "Малка лазаня с бяло рагу и provola"
          },
          {
            "course": "Основно ястие",
            "dish": "Печен свински врат в червено вино с картофи на фурна"
          },
          {
            "course": "Десерт",
            "dish": "Пандоро с крем от mascarpone и шоколадови стружки"
          },
          {
            "course": "В полунощ",
            "dish": "Малка порция котекино с леща"
          }
        ],
        "beverages": "Водата е включена, плюс бутилка вино на всеки четирима гости"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Рибно меню · Сервирана вечеря",
        "price": "150 € на човек",
        "courses": [
          {
            "course": "Предястие",
            "dish": "Топла морска салата с картофи, сепия и резене с лимон"
          },
          {
            "course": "Първо дегустационно ястие",
            "dish": "Ризото с миди и домати"
          },
          {
            "course": "Второ дегустационно ястие",
            "dish": "Пакери с рагу от треска, маслини и каперси"
          },
          {
            "course": "Основно ястие",
            "dish": "Филе от треска в коричка от билки и цитруси с картофи на фурна и моркови"
          },
          {
            "course": "Десерт",
            "dish": "Пандоро с крем от mascarpone и шоколадови стружки"
          },
          {
            "course": "В полунощ",
            "dish": "Леща за късмет"
          }
        ],
        "beverages": "Водата е включена, плюс бутилка вино на всеки четирима гости"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Вегетарианско меню · Сервирана вечеря",
        "price": "150 € на човек",
        "courses": [
          {
            "course": "Предястие",
            "dish": "Тарт с картофи и праз с фондю от сирене с растителна мая и орехи"
          },
          {
            "course": "Първо дегустационно ястие",
            "dish": "Ризото с гъби и розмарин"
          },
          {
            "course": "Второ дегустационно ястие",
            "dish": "Малка лазаня с тиква, ricotta и градински чай"
          },
          {
            "course": "Основно ястие",
            "dish": "Кюфтенца от леща и спанак върху крем от тиква с картофи на фурна"
          },
          {
            "course": "Десерт",
            "dish": "Пандоро с крем от mascarpone и шоколадови стружки"
          },
          {
            "course": "В полунощ",
            "dish": "Леща за късмет"
          }
        ],
        "beverages": "Водата е включена, плюс бутилка вино на всеки четирима гости"
      }
    ]
  },
  "hr": {
    "title": "Doček Nove godine 2027 u Money Club Milano · The Lights, DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · četvrtak, 31. prosinca 2026.",
    "description": "Doček Nove godine 2027 „The Lights“ u Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30 u sklopu World Join Center (M5 Portello, M1 Lotto), u četvrtak, 31. prosinca 2026. Za DJ pultom je Francesco Giglio s house glazbom i velikim hitovima. Četiri opcije: servirana večera 150 € po osobi, švedski stol 50 € po osobi, ulaz na zabavu 40 € i stol za 8 osoba 600 €. Ponoćna zdravica s pjenušcem uključena je za sve. Satnica uskoro. Plaćanje online na nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili bankovnom uplatom s 0% naknade na WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ set: Francesco Giglio · house i veliki hitovi",
    "dressCode": "Uskoro",
    "priceSummary": "Servirana večera 150 € · Švedski stol 50 € · Ulaz na zabavu 40 € · Stol za 8 osoba 600 €",
    "tiers": [
      {
        "label": "Servirana večera",
        "price": "150 € po osobi",
        "details": "Meni po izboru: mesni, riblji ili vegetarijanski. Voda je uključena, a na svake četiri osobe ide boca vina. U ponoć zdravica s pjenušcem."
      },
      {
        "label": "Švedski stol",
        "price": "50 € po osobi",
        "details": "Opuštena, druželjubiva opcija: jedno piće uključeno i čaša pjenušca za ponoćnu zdravicu."
      },
      {
        "label": "Ulaz na zabavu",
        "price": "40 € po osobi",
        "details": "Ulaz na zabavu s jednim uključenim pićem i zdravicom s pjenušcem u ponoć."
      },
      {
        "label": "Stol za 8 osoba",
        "price": "600 € po stolu",
        "details": "Vaš stol za cijelu noć: cijeli iznos troši se na hranu i piće po izboru s jelovnika. U ponoć zdravica s pjenušcem."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Četvrtak, 31. prosinca 2026. · satnica uskoro",
      "DJ set: Francesco Giglio, house i veliki hitovi",
      "Servirana večera 150 € · Švedski stol 50 € · Ulaz 40 € · Stol za 8 osoba 600 €",
      "Online plaćanje (+20%) ili bankovna uplata s 0% naknade na WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Opcije, cijene, jelovnici i DJ prema službenom plakatu i cjeniku Money Club Milano za doček Nove godine 2027 „The Lights“.",
    "scheduleHeading": "31. prosinca · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Rezervacija i plaćanje · Money Club Milano",
    "conditions": [
      "Rezervacije u Money Club Milano (Viale Achille Papa 30, 20149 Milano) potvrđuju se online plaćanjem na nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili bankovnom uplatom s 0% naknade na WhatsApp +39 351 912 7047.",
      "Servirana večera: odabrani meni (mesni, riblji ili vegetarijanski) navedite u napomeni uz narudžbu ili na WhatsApp. Za alergije i veća društva javite se conciergeu na WhatsApp +39 351 912 7047.",
      "Vrijeme dolaska i dress code bit će naknadno objavljeni: objavljujemo ih čim ih klub službeno potvrdi."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Koliko košta doček Nove godine 2027 u Money Club Milano?",
        "a": "Servirana večera 150 € po osobi, švedski stol 50 € po osobi, ulaz na zabavu 40 € s jednim pićem i stol za 8 osoba 600 €, koji se u cijelosti troše na hranu i piće. Uz online plaćanje dodaje se Servizio di Conciergerie & Transaction Fees (20%); bankovna uplata dogovorena na WhatsApp +39 351 912 7047 je bez naknade."
      },
      {
        "q": "Što uključuje servirana večera u Money Club?",
        "a": "Meni po izboru (mesni, riblji ili vegetarijanski) s predjelom, dva degustacijska jela, glavnim jelom i desertom, uz vodu i bocu vina na svake četiri osobe. U ponoć slijedi cotechino s lećom (mesni meni) ili leća za sreću (riblji i vegetarijanski), uz zdravicu s pjenušcem."
      },
      {
        "q": "Tko je DJ na dočeku The Lights?",
        "a": "Za pultom je Francesco Giglio, s DJ setom u kojem se izmjenjuju house i veliki hitovi."
      },
      {
        "q": "Gdje se nalazi Money Club i kada počinje večer?",
        "a": "Na adresi Viale Achille Papa 30, 20149 Milano, u sklopu World Join Center, blizu stanica M5 Portello i M1 Lotto. Satnica za 31. prosinca bit će naknadno objavljena."
      },
      {
        "q": "Kako funkcionira stol za 8 osoba?",
        "a": "Stoji 600 € po stolu, a cijeli iznos troši se na hranu i piće po izboru s jelovnika kluba, cijelu noć."
      }
    ],
    "menusHeading": "Službeni jelovnici za doček Nove godine 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Mesni meni · Servirana večera",
        "price": "150 € po osobi",
        "courses": [
          {
            "course": "Predjelo",
            "dish": "Tortica od krumpira i poriluka s fondueom od sira Grana i hrskavim speckom"
          },
          {
            "course": "Prvo degustacijsko jelo",
            "dish": "Rižoto s gljivama i ružmarinom"
          },
          {
            "course": "Drugo degustacijsko jelo",
            "dish": "Mala lazanja s bijelim ragùom i provolom"
          },
          {
            "course": "Glavno jelo",
            "dish": "Pečeni svinjski vrat u crnom vinu s krumpirom iz pećnice"
          },
          {
            "course": "Desert",
            "dish": "Pandoro s kremom od mascarponea i listićima čokolade"
          },
          {
            "course": "U ponoć",
            "dish": "Mali zalogaj cotechina s lećom"
          }
        ],
        "beverages": "Voda uključena i boca vina na svake četiri osobe"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Riblji meni · Servirana večera",
        "price": "150 € po osobi",
        "courses": [
          {
            "course": "Predjelo",
            "dish": "Topla salata od plodova mora s krumpirom, sipom i komoračem na limunu"
          },
          {
            "course": "Prvo degustacijsko jelo",
            "dish": "Rižoto s dagnjama i rajčicom"
          },
          {
            "course": "Drugo degustacijsko jelo",
            "dish": "Paccheri s ragùom od bakalara, maslinama i kaparima"
          },
          {
            "course": "Glavno jelo",
            "dish": "Filet bakalara u korici od začinskog bilja i citrusa s krumpirom iz pećnice i mrkvom"
          },
          {
            "course": "Desert",
            "dish": "Pandoro s kremom od mascarponea i listićima čokolade"
          },
          {
            "course": "U ponoć",
            "dish": "Leća za sreću"
          }
        ],
        "beverages": "Voda uključena i boca vina na svake četiri osobe"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Vegetarijanski meni · Servirana večera",
        "price": "150 € po osobi",
        "courses": [
          {
            "course": "Predjelo",
            "dish": "Tortica od krumpira i poriluka s fondueom od sira s biljnim sirištem i orasima"
          },
          {
            "course": "Prvo degustacijsko jelo",
            "dish": "Rižoto s gljivama i ružmarinom"
          },
          {
            "course": "Drugo degustacijsko jelo",
            "dish": "Mala lazanja s bundevom, ricottom i kaduljom"
          },
          {
            "course": "Glavno jelo",
            "dish": "Okruglice od leće i špinata na kremi od bundeve s krumpirom iz pećnice"
          },
          {
            "course": "Desert",
            "dish": "Pandoro s kremom od mascarponea i listićima čokolade"
          },
          {
            "course": "U ponoć",
            "dish": "Leća za sreću"
          }
        ],
        "beverages": "Voda uključena i boca vina na svake četiri osobe"
      }
    ]
  },
  "cs": {
    "title": "Silvestr 2027 v Money Club Milano · The Lights s DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · čtvrtek 31. prosince 2026",
    "description": "Silvestr 2027 „The Lights“ v Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30 v komplexu World Join Center (M5 Portello, M1 Lotto), ve čtvrtek 31. prosince 2026. Za pultem stojí Francesco Giglio s house a velkými hity. Čtyři varianty: servírovaná večeře 150 € za osobu, raut 50 € za osobu, vstup na párty 40 € a stůl pro 8 osob 600 €. Půlnoční přípitek sektem je v ceně pro všechny. Časy budou upřesněny. Platba online na nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, k dispozici Klarna, Scalapay, Affirm a Clearpay) nebo bezpoplatkovým bankovním převodem (0%) přes WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ set: Francesco Giglio · house a velké hity",
    "dressCode": "Bude upřesněno",
    "priceSummary": "Servírovaná večeře 150 € · Raut 50 € · Vstup na párty 40 € · Stůl pro 8 osob 600 €",
    "tiers": [
      {
        "label": "Servírovaná večeře",
        "price": "150 € za osobu",
        "details": "Menu podle výběru: masové, rybí nebo vegetariánské. Voda v ceně a láhev vína na každé čtyři hosty. O půlnoci přípitek sektem."
      },
      {
        "label": "Raut",
        "price": "50 € za osobu",
        "details": "Neformální a přátelská varianta: jeden nápoj v ceně a sklenka sektu na půlnoční přípitek."
      },
      {
        "label": "Vstup na párty",
        "price": "40 € za osobu",
        "details": "Vstup na párty s jedním nápojem v ceně a přípitkem sektem o půlnoci."
      },
      {
        "label": "Stůl pro 8 osob",
        "price": "600 € za stůl",
        "details": "Váš stůl na celou noc: celá částka se čerpá na jídlo a pití podle výběru z menu. O půlnoci přípitek sektem."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Čtvrtek 31. prosince 2026 · časy budou upřesněny",
      "DJ set: Francesco Giglio, house a velké hity",
      "Servírovaná večeře 150 € · Raut 50 € · Vstup 40 € · Stůl pro 8 osob 600 €",
      "Online platba (+20%) nebo bezpoplatkový bankovní převod (0%) přes WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Varianty, ceny, menu a DJ podle oficiálního plakátu a ceníku Money Club Milano pro Silvestr 2027 „The Lights“.",
    "scheduleHeading": "31. prosince · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Rezervace a platba · Money Club Milano",
    "conditions": [
      "Rezervace v Money Club Milano (Viale Achille Papa 30, 20149 Milano) se potvrzují online platbou na nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, k dispozici Klarna, Scalapay, Affirm a Clearpay) nebo bezpoplatkovým bankovním převodem (0%) přes WhatsApp +39 351 912 7047.",
      "Servírovaná večeře: zvolené menu (masové, rybí nebo vegetariánské) uveďte v poznámce k objednávce nebo na WhatsApp. Kvůli alergiím a větším skupinám napište concierge na WhatsApp +39 351 912 7047.",
      "Časy příchodu a dress code budou upřesněny: zveřejníme je, jakmile je podnik oficiálně potvrdí."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Kolik stojí Silvestr 2027 v Money Club Milano?",
        "a": "Servírovaná večeře 150 € za osobu, raut 50 € za osobu, vstup na párty 40 € s jedním nápojem a stůl pro 8 osob 600 €, které se celé čerpají na jídlo a pití. K online platbě se připočítává Servizio di Conciergerie & Transaction Fees (20%); bankovní převod domluvený přes WhatsApp +39 351 912 7047 je bez poplatku."
      },
      {
        "q": "Co zahrnuje servírovaná večeře v Money Club?",
        "a": "Menu podle výběru (masové, rybí nebo vegetariánské) s předkrmem, dvěma degustačními chody, hlavním chodem a dezertem, vodou a lahví vína na každé čtyři hosty. O půlnoci přijde na řadu cotechino s čočkou (masové menu) nebo čočka pro štěstí (rybí a vegetariánské), k tomu přípitek sektem."
      },
      {
        "q": "Kdo hraje na Silvestru The Lights?",
        "a": "Za pultem stojí Francesco Giglio s DJ setem plným house a velkých hitů."
      },
      {
        "q": "Kde najdu Money Club a kdy večer začíná?",
        "a": "Na adrese Viale Achille Papa 30, 20149 Milano, v komplexu World Join Center, kousek od stanic M5 Portello a M1 Lotto. Časy na 31. prosince budou upřesněny."
      },
      {
        "q": "Jak funguje stůl pro 8 osob?",
        "a": "Stojí 600 € za stůl a celá částka se po celou noc čerpá na jídlo a pití podle výběru z menu podniku."
      }
    ],
    "menusHeading": "Oficiální silvestrovská menu 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Masové menu · Servírovaná večeře",
        "price": "150 € za osobu",
        "courses": [
          {
            "course": "Předkrm",
            "dish": "Bramborovo-pórkový koláček s fondue ze sýra Grana a křupavým speckem"
          },
          {
            "course": "První degustační chod",
            "dish": "Rizoto s houbami a rozmarýnem"
          },
          {
            "course": "Druhý degustační chod",
            "dish": "Malé lasagne s bílým ragú a sýrem provola"
          },
          {
            "course": "Hlavní chod",
            "dish": "Pečená vepřová krkovice na červeném víně s pečenými brambory"
          },
          {
            "course": "Dezert",
            "dish": "Pandoro s mascarpone krémem a čokoládovými hoblinkami"
          },
          {
            "course": "O půlnoci",
            "dish": "Malá ochutnávka cotechina s čočkou"
          }
        ],
        "beverages": "Voda v ceně a láhev vína na každé čtyři hosty"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Rybí menu · Servírovaná večeře",
        "price": "150 € za osobu",
        "courses": [
          {
            "course": "Předkrm",
            "dish": "Teplý salát z plodů moře s bramborami, sépií a fenyklem s citronem"
          },
          {
            "course": "První degustační chod",
            "dish": "Rizoto se slávkami a rajčaty"
          },
          {
            "course": "Druhý degustační chod",
            "dish": "Paccheri s ragú z tresky, olivami a kapary"
          },
          {
            "course": "Hlavní chod",
            "dish": "Filet z tresky v krustě z bylinek a citrusů s pečenými brambory a mrkví"
          },
          {
            "course": "Dezert",
            "dish": "Pandoro s mascarpone krémem a čokoládovými hoblinkami"
          },
          {
            "course": "O půlnoci",
            "dish": "Čočka pro štěstí"
          }
        ],
        "beverages": "Voda v ceně a láhev vína na každé čtyři hosty"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Vegetariánské menu · Servírovaná večeře",
        "price": "150 € za osobu",
        "courses": [
          {
            "course": "Předkrm",
            "dish": "Bramborovo-pórkový koláček s fondue ze sýra s rostlinným syřidlem a vlašskými ořechy"
          },
          {
            "course": "První degustační chod",
            "dish": "Rizoto s houbami a rozmarýnem"
          },
          {
            "course": "Druhý degustační chod",
            "dish": "Malé lasagne s dýní, ricottou a šalvějí"
          },
          {
            "course": "Hlavní chod",
            "dish": "Čočkovo-špenátové karbanátky na dýňovém krému s pečenými brambory"
          },
          {
            "course": "Dezert",
            "dish": "Pandoro s mascarpone krémem a čokoládovými hoblinkami"
          },
          {
            "course": "O půlnoci",
            "dish": "Čočka pro štěstí"
          }
        ],
        "beverages": "Voda v ceně a láhev vína na každé čtyři hosty"
      }
    ]
  },
  "da": {
    "title": "Nytårsaften 2027 på Money Club Milano · The Lights med DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · torsdag den 31. december 2026",
    "description": "Nytårsaften 2027 »The Lights« på Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30 i World Join Center (M5 Portello, M1 Lotto), torsdag den 31. december 2026. Francesco Giglio står bag pulten med house og store hits. Fire muligheder: serveret middag 150 € pr. person, buffet 50 € pr. person, adgang til festen 40 € og bord til 8 personer 600 €. Skålen i mousserende vin ved midnat er inkluderet for alle. Tidspunkter oplyses senere. Betal online på nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, med Klarna, Scalapay, Affirm og Clearpay) eller med 0% bankoverførsel på WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ-sæt med Francesco Giglio · house og store hits",
    "dressCode": "Oplyses senere",
    "priceSummary": "Serveret middag 150 € · Buffet 50 € · Adgang til festen 40 € · Bord til 8 personer 600 €",
    "tiers": [
      {
        "label": "Serveret middag",
        "price": "150 € pr. person",
        "details": "Vælg mellem kød-, fiske- eller vegetarmenu. Vand er inkluderet og en flaske vin pr. fire gæster. Skål i mousserende vin ved midnat."
      },
      {
        "label": "Buffet",
        "price": "50 € pr. person",
        "details": "En afslappet og hyggelig mulighed: en drink inkluderet og et glas mousserende vin til midnatsskålen."
      },
      {
        "label": "Adgang til festen",
        "price": "40 € pr. person",
        "details": "Adgang til festen med en drink inkluderet og skål i mousserende vin ved midnat."
      },
      {
        "label": "Bord til 8 personer",
        "price": "600 € pr. bord",
        "details": "Jeres bord hele natten: hele beløbet bruges på mad og drikke efter eget valg fra menuen. Skål i mousserende vin ved midnat."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Torsdag den 31. december 2026 · tidspunkter oplyses senere",
      "DJ-sæt med Francesco Giglio: house og store hits",
      "Serveret middag 150 € · Buffet 50 € · Adgang 40 € · Bord til 8 personer 600 €",
      "Online betaling (+20%) eller 0% bankoverførsel på WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Muligheder, priser, menuer og DJ er hentet fra den officielle plakat og prisliste fra Money Club Milano til nytårsaften 2027 »The Lights«.",
    "scheduleHeading": "31. december · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Booking og betaling · Money Club Milano",
    "conditions": [
      "Reservationer på Money Club Milano (Viale Achille Papa 30, 20149 Milano) bekræftes via online betaling på nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, med Klarna, Scalapay, Affirm og Clearpay) eller 0% bankoverførsel på WhatsApp +39 351 912 7047.",
      "Serveret middag: skriv den valgte menu (kød, fisk eller vegetar) i ordrebemærkningerne eller på WhatsApp. Ved allergier og store selskaber kan du skrive til concierge på WhatsApp +39 351 912 7047.",
      "Ankomsttider og dresscode oplyses senere: vi offentliggør dem, så snart stedet gør dem officielle."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Hvad koster nytårsaften 2027 på Money Club Milano?",
        "a": "Serveret middag 150 € pr. person, buffet 50 € pr. person, adgang til festen 40 € med en drink og bord til 8 personer 600 €, som alt sammen bruges på mad og drikke. Ved online betaling lægges Servizio di Conciergerie & Transaction Fees (20%) oveni; en bankoverførsel aftalt på WhatsApp +39 351 912 7047 er uden gebyr."
      },
      {
        "q": "Hvad indeholder den serverede middag på Money Club?",
        "a": "En menu efter eget valg (kød, fisk eller vegetar) med forret, to smagsretter, hovedret og dessert, vand og en flaske vin pr. fire gæster. Ved midnat serveres cotechino med linser (kødmenu) eller lykkelinser (fiske- og vegetarmenu) samt skålen i mousserende vin."
      },
      {
        "q": "Hvem er DJ til nytårsfesten The Lights?",
        "a": "Francesco Giglio står bag pulten med et DJ-sæt af house og store hits."
      },
      {
        "q": "Hvor ligger Money Club, og hvornår starter aftenen?",
        "a": "På Viale Achille Papa 30, 20149 Milano, i World Join Center, tæt på stationerne M5 Portello og M1 Lotto. Tidspunkterne for den 31. december oplyses senere."
      },
      {
        "q": "Hvordan fungerer bordet til 8 personer?",
        "a": "Det koster 600 € pr. bord, og hele beløbet bruges på mad og drikke efter eget valg fra stedets menu hele natten."
      }
    ],
    "menusHeading": "Officielle nytårsmenuer 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Kødmenu · Serveret middag",
        "price": "150 € pr. person",
        "courses": [
          {
            "course": "Forret",
            "dish": "Kartoffel- og porretærte med Grana-fondue og sprød speck"
          },
          {
            "course": "Første smagsret",
            "dish": "Svamperisotto med rosmarin"
          },
          {
            "course": "Anden smagsret",
            "dish": "Lille lasagne med hvid ragù og provola"
          },
          {
            "course": "Hovedret",
            "dish": "Ovnstegt svinenakke i rødvin med ovnkartofler"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro med mascarponecreme og chokoladeflager"
          },
          {
            "course": "Ved midnat",
            "dish": "En lille smagsprøve på cotechino med linser"
          }
        ],
        "beverages": "Vand inkluderet og en flaske vin pr. fire gæster"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Fiskemenu · Serveret middag",
        "price": "150 € pr. person",
        "courses": [
          {
            "course": "Forret",
            "dish": "Lun skaldyrssalat med kartofler, blæksprutte og fennikel med citron"
          },
          {
            "course": "Første smagsret",
            "dish": "Risotto med blåmuslinger og tomat"
          },
          {
            "course": "Anden smagsret",
            "dish": "Paccheri med torskeragù, oliven og kapers"
          },
          {
            "course": "Hovedret",
            "dish": "Torskefilet med urte- og citrusskorpe, ovnkartofler og gulerødder"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro med mascarponecreme og chokoladeflager"
          },
          {
            "course": "Ved midnat",
            "dish": "Lykkelinser"
          }
        ],
        "beverages": "Vand inkluderet og en flaske vin pr. fire gæster"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Vegetarmenu · Serveret middag",
        "price": "150 € pr. person",
        "courses": [
          {
            "course": "Forret",
            "dish": "Kartoffel- og porretærte med fondue af ost med vegetabilsk løbe og valnødder"
          },
          {
            "course": "Første smagsret",
            "dish": "Svamperisotto med rosmarin"
          },
          {
            "course": "Anden smagsret",
            "dish": "Lille lasagne med græskar, ricotta og salvie"
          },
          {
            "course": "Hovedret",
            "dish": "Linse- og spinatfrikadeller på græskarcreme med ovnkartofler"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro med mascarponecreme og chokoladeflager"
          },
          {
            "course": "Ved midnat",
            "dish": "Lykkelinser"
          }
        ],
        "beverages": "Vand inkluderet og en flaske vin pr. fire gæster"
      }
    ]
  },
  "et": {
    "title": "Aastavahetus 2027 Money Club Milanos · The Lights, DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · neljapäev, 31. detsember 2026",
    "description": "Aastavahetus 2027 „The Lights“ kohas Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30, World Join Centeris (M5 Portello, M1 Lotto), neljapäeval, 31. detsembril 2026. Puldis on Francesco Giglio, kes mängib house’i ja suuri hitte. Neli valikut: serveeritud õhtusöök 150 € inimese kohta, rootsi laud 50 € inimese kohta, peole sissepääs 40 € ja laud 8 inimesele 600 €. Kesköine vahuveinitoost on kõigile hinna sees. Kellaajad selguvad. Maksa veebis nightlifemilan.com lehel (+20% Servizio di Conciergerie & Transaction Fees, saadaval Klarna, Scalapay, Affirm ja Clearpay) või 0% pangaülekandega WhatsAppis +39 351 912 7047.",
    "musicAndFormat": "DJ-set: Francesco Giglio · house ja suured hitid",
    "dressCode": "Selgub",
    "priceSummary": "Serveeritud õhtusöök 150 € · Rootsi laud 50 € · Peole sissepääs 40 € · Laud 8 inimesele 600 €",
    "tiers": [
      {
        "label": "Serveeritud õhtusöök",
        "price": "150 € inimese kohta",
        "details": "Menüü omal valikul: liha-, kala- või taimetoidumenüü. Vesi on hinna sees ja iga nelja külalise kohta pudel veini. Keskööl vahuveinitoost."
      },
      {
        "label": "Rootsi laud",
        "price": "50 € inimese kohta",
        "details": "Vaba ja seltskondlik valik: üks jook hinna sees ning klaas vahuveini kesköiseks toostiks."
      },
      {
        "label": "Peole sissepääs",
        "price": "40 € inimese kohta",
        "details": "Sissepääs peole, üks jook hinna sees ja keskööl vahuveinitoost."
      },
      {
        "label": "Laud 8 inimesele",
        "price": "600 € laua kohta",
        "details": "Teie laud kogu ööks: kogu summa kasutatakse menüüst valitud söökide ja jookide peale. Keskööl vahuveinitoost."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Neljapäev, 31. detsember 2026 · kellaajad selguvad",
      "DJ-set: Francesco Giglio, house ja suured hitid",
      "Serveeritud õhtusöök 150 € · Rootsi laud 50 € · Sissepääs 40 € · Laud 8 inimesele 600 €",
      "Veebimakse (+20%) või 0% pangaülekanne WhatsAppis +39 351 912 7047"
    ],
    "sourceBasis": "Valikud, hinnad, menüüd ja DJ pärinevad Money Club Milano ametlikult plakatilt ja hinnakirjast aastavahetuse 2027 „The Lights“ kohta.",
    "scheduleHeading": "31. detsember · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Broneerimine ja maksmine · Money Club Milano",
    "conditions": [
      "Broneering kohas Money Club Milano (Viale Achille Papa 30, 20149 Milano) kinnitatakse veebimaksega nightlifemilan.com lehel (+20% Servizio di Conciergerie & Transaction Fees, saadaval Klarna, Scalapay, Affirm ja Clearpay) või 0% pangaülekandega WhatsAppis +39 351 912 7047.",
      "Serveeritud õhtusöök: märgi valitud menüü (liha, kala või taimetoit) tellimuse märkustesse või kirjuta WhatsAppis. Allergiate ja suuremate seltskondade puhul kirjuta concierge’ile WhatsAppis +39 351 912 7047.",
      "Saabumisajad ja dress code selguvad: avaldame need kohe, kui koht need ametlikult kinnitab."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Kui palju maksab aastavahetus 2027 Money Club Milanos?",
        "a": "Serveeritud õhtusöök 150 € inimese kohta, rootsi laud 50 € inimese kohta, peole sissepääs 40 € koos ühe joogiga ja laud 8 inimesele 600 €, mis kulub täies ulatuses söökide ja jookide peale. Veebimaksele lisandub Servizio di Conciergerie & Transaction Fees (20%); WhatsAppis +39 351 912 7047 kokku lepitud pangaülekanne on tasuta."
      },
      {
        "q": "Mida sisaldab Money Clubi serveeritud õhtusöök?",
        "a": "Omal valikul liha-, kala- või taimetoidumenüü: eelroog, kaks degusteerimiskäiku, pearoog ja magustoit, vesi ning pudel veini iga nelja külalise kohta. Keskööl tuleb lauale cotechino läätsedega (lihamenüü) või õnneläätsed (kala- ja taimetoidumenüü) ning vahuveinitoost."
      },
      {
        "q": "Kes on aastavahetuse peo The Lights DJ?",
        "a": "Puldis on Francesco Giglio, kelle DJ-set ühendab house’i ja suuri hitte."
      },
      {
        "q": "Kus asub Money Club ja mis kell õhtu algab?",
        "a": "Aadressil Viale Achille Papa 30, 20149 Milano, World Join Centeris, peatuste M5 Portello ja M1 Lotto lähedal. 31. detsembri kellaajad selguvad."
      },
      {
        "q": "Kuidas toimib laud 8 inimesele?",
        "a": "See maksab 600 € laua kohta ja kogu summa kasutatakse terve öö jooksul koha menüüst valitud söökide ja jookide peale."
      }
    ],
    "menusHeading": "Aastavahetuse 2027 ametlikud menüüd · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Lihamenüü · Serveeritud õhtusöök",
        "price": "150 € inimese kohta",
        "courses": [
          {
            "course": "Eelroog",
            "dish": "Kartuli-porrukook Grana juustu fondüü ja krõbeda speckiga"
          },
          {
            "course": "Esimene degusteerimiskäik",
            "dish": "Seene-rosmariinirisoto"
          },
          {
            "course": "Teine degusteerimiskäik",
            "dish": "Väike lasanje valge ragù ja provolaga"
          },
          {
            "course": "Pearoog",
            "dish": "Punases veinis ahjus küpsetatud seakael ahjukartulitega"
          },
          {
            "course": "Magustoit",
            "dish": "Pandoro mascarpone-kreemi ja šokolaadilaastudega"
          },
          {
            "course": "Keskööl",
            "dish": "Väike maitse cotechino’t läätsedega"
          }
        ],
        "beverages": "Vesi hinna sees ja pudel veini iga nelja külalise kohta"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Kalamenüü · Serveeritud õhtusöök",
        "price": "150 € inimese kohta",
        "courses": [
          {
            "course": "Eelroog",
            "dish": "Soe mereannisalat kartuli, seepia ja sidrunise apteegitilliga"
          },
          {
            "course": "Esimene degusteerimiskäik",
            "dish": "Rannakarbi-tomatirisoto"
          },
          {
            "course": "Teine degusteerimiskäik",
            "dish": "Paccheri tursaragù, oliivide ja kapparitega"
          },
          {
            "course": "Pearoog",
            "dish": "Ürdi- ja tsitruskoorikus tursafilee ahjukartulite ja porganditega"
          },
          {
            "course": "Magustoit",
            "dish": "Pandoro mascarpone-kreemi ja šokolaadilaastudega"
          },
          {
            "course": "Keskööl",
            "dish": "Õnneläätsed"
          }
        ],
        "beverages": "Vesi hinna sees ja pudel veini iga nelja külalise kohta"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Taimetoidumenüü · Serveeritud õhtusöök",
        "price": "150 € inimese kohta",
        "courses": [
          {
            "course": "Eelroog",
            "dish": "Kartuli-porrukook taimse laapega valmistatud juustu fondüü ja kreeka pähklitega"
          },
          {
            "course": "Esimene degusteerimiskäik",
            "dish": "Seene-rosmariinirisoto"
          },
          {
            "course": "Teine degusteerimiskäik",
            "dish": "Väike lasanje kõrvitsa, ricotta ja salveiga"
          },
          {
            "course": "Pearoog",
            "dish": "Läätse-spinatipallikesed kõrvitsakreemil ahjukartulitega"
          },
          {
            "course": "Magustoit",
            "dish": "Pandoro mascarpone-kreemi ja šokolaadilaastudega"
          },
          {
            "course": "Keskööl",
            "dish": "Õnneläätsed"
          }
        ],
        "beverages": "Vesi hinna sees ja pudel veini iga nelja külalise kohta"
      }
    ]
  },
  "fi": {
    "title": "Uudenvuodenaatto 2027 Money Club Milanossa · The Lights, DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · torstai 31.12.2026",
    "description": "Uudenvuodenaatto 2027 ”The Lights” kohteessa Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30, World Join Center (M5 Portello, M1 Lotto), torstaina 31.12.2026. Dj-pöydän takana on Francesco Giglio, joka soittaa housea ja suuria hittejä. Neljä vaihtoehtoa: tarjoiltu illallinen 150 € hengeltä, buffet 50 € hengeltä, sisäänpääsy juhliin 40 € ja pöytä 8 hengelle 600 €. Keskiyön kuohuviinimalja sisältyy kaikille. Ajat tarkentuvat. Maksa verkossa osoitteessa nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, käytössä Klarna, Scalapay, Affirm ja Clearpay) tai kuluttomalla (0%) tilisiirrolla WhatsAppissa +39 351 912 7047.",
    "musicAndFormat": "DJ-setti: Francesco Giglio · housea ja suuria hittejä",
    "dressCode": "Tarkentuu",
    "priceSummary": "Tarjoiltu illallinen 150 € · Buffet 50 € · Sisäänpääsy juhliin 40 € · Pöytä 8 hengelle 600 €",
    "tiers": [
      {
        "label": "Tarjoiltu illallinen",
        "price": "150 € hengeltä",
        "details": "Valitse liha-, kala- tai kasvismenu. Vesi sisältyy, ja jokaista neljää vierasta kohden on pullo viiniä. Keskiyöllä kuohuviinimalja."
      },
      {
        "label": "Buffet",
        "price": "50 € hengeltä",
        "details": "Rento ja seurallinen vaihtoehto: yksi juoma sisältyy sekä lasillinen kuohuviiniä keskiyön maljaan."
      },
      {
        "label": "Sisäänpääsy juhliin",
        "price": "40 € hengeltä",
        "details": "Sisäänpääsy juhliin, yksi juoma ja keskiyön kuohuviinimalja sisältyvät."
      },
      {
        "label": "Pöytä 8 hengelle",
        "price": "600 € pöydältä",
        "details": "Oma pöytä koko yöksi: koko summa käytetään menusta valittuihin ruokiin ja juomiin. Keskiyöllä kuohuviinimalja."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Torstai 31.12.2026 · ajat tarkentuvat",
      "DJ-setti: Francesco Giglio, housea ja suuria hittejä",
      "Tarjoiltu illallinen 150 € · Buffet 50 € · Sisäänpääsy 40 € · Pöytä 8 hengelle 600 €",
      "Verkkomaksu (+20%) tai kuluton (0%) tilisiirto WhatsAppissa +39 351 912 7047"
    ],
    "sourceBasis": "Vaihtoehdot, hinnat, menut ja DJ perustuvat Money Club Milano -klubin viralliseen julisteeseen ja hinnastoon uudenvuodenaatolle 2027 ”The Lights”.",
    "scheduleHeading": "31.12. · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Varaus ja maksu · Money Club Milano",
    "conditions": [
      "Varaukset kohteeseen Money Club Milano (Viale Achille Papa 30, 20149 Milano) vahvistetaan verkkomaksulla osoitteessa nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, käytössä Klarna, Scalapay, Affirm ja Clearpay) tai kuluttomalla (0%) tilisiirrolla WhatsAppissa +39 351 912 7047.",
      "Tarjoiltu illallinen: kerro valitsemasi menu (liha, kala tai kasvis) tilauksen lisätiedoissa tai WhatsAppissa. Allergioista ja isoista seurueista voit kirjoittaa conciergelle WhatsAppissa +39 351 912 7047.",
      "Saapumisajat ja pukeutumiskoodi tarkentuvat: julkaisemme ne heti, kun paikka vahvistaa ne virallisesti."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Paljonko uudenvuodenaatto 2027 maksaa Money Club Milanossa?",
        "a": "Tarjoiltu illallinen 150 € hengeltä, buffet 50 € hengeltä, sisäänpääsy juhliin 40 € yhden juoman kera ja pöytä 8 hengelle 600 €, joka käytetään kokonaan ruokiin ja juomiin. Verkkomaksuun lisätään Servizio di Conciergerie & Transaction Fees (20%); WhatsAppissa +39 351 912 7047 sovittu tilisiirto on kuluton."
      },
      {
        "q": "Mitä Money Clubin tarjoiltu illallinen sisältää?",
        "a": "Valitsemasi liha-, kala- tai kasvismenu: alkuruoka, kaksi maistelulajia, pääruoka ja jälkiruoka, vesi sekä pullo viiniä jokaista neljää vierasta kohden. Keskiyöllä tarjolla on cotechinoa ja linssejä (lihamenu) tai onnenlinssejä (kala- ja kasvismenu) sekä kuohuviinimalja."
      },
      {
        "q": "Kuka soittaa The Lights -uudenvuodenjuhlissa?",
        "a": "Dj-pöydän takana on Francesco Giglio, jonka setti yhdistää housea ja suuria hittejä."
      },
      {
        "q": "Missä Money Club sijaitsee ja mihin aikaan ilta alkaa?",
        "a": "Osoitteessa Viale Achille Papa 30, 20149 Milano, World Join Centerissä, lähellä M5 Portello- ja M1 Lotto -asemia. Aattoillan 31.12. ajat tarkentuvat."
      },
      {
        "q": "Miten 8 hengen pöytä toimii?",
        "a": "Se maksaa 600 € pöydältä, ja koko summa käytetään koko yön aikana paikan menusta valittuihin ruokiin ja juomiin."
      }
    ],
    "menusHeading": "Uudenvuodenaaton 2027 viralliset menut · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Lihamenu · Tarjoiltu illallinen",
        "price": "150 € hengeltä",
        "courses": [
          {
            "course": "Alkuruoka",
            "dish": "Peruna-purjotorttu Grana-juustofonduella ja rapealla speckillä"
          },
          {
            "course": "Ensimmäinen maistelulaji",
            "dish": "Sieni-rosmariinirisotto"
          },
          {
            "course": "Toinen maistelulaji",
            "dish": "Pikkulasagne valkoisella ragùlla ja provolalla"
          },
          {
            "course": "Pääruoka",
            "dish": "Punaviinissä paahdettua porsaanniskaa ja uuniperunoita"
          },
          {
            "course": "Jälkiruoka",
            "dish": "Pandoro mascarpone-kreemillä ja suklaalastuilla"
          },
          {
            "course": "Keskiyöllä",
            "dish": "Pieni maistiainen cotechinoa ja linssejä"
          }
        ],
        "beverages": "Vesi sisältyy, ja jokaista neljää vierasta kohden pullo viiniä"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Kalamenu · Tarjoiltu illallinen",
        "price": "150 € hengeltä",
        "courses": [
          {
            "course": "Alkuruoka",
            "dish": "Lämmin mereneläväsalaatti perunan, seepian ja sitruunaisen fenkolin kera"
          },
          {
            "course": "Ensimmäinen maistelulaji",
            "dish": "Sinisimpukka-tomaattirisotto"
          },
          {
            "course": "Toinen maistelulaji",
            "dish": "Paccheri turskaragùlla, oliiveilla ja kapriksilla"
          },
          {
            "course": "Pääruoka",
            "dish": "Turskafilee yrtti-sitruskuorrutteella, uuniperunoilla ja porkkanoilla"
          },
          {
            "course": "Jälkiruoka",
            "dish": "Pandoro mascarpone-kreemillä ja suklaalastuilla"
          },
          {
            "course": "Keskiyöllä",
            "dish": "Onnenlinssit"
          }
        ],
        "beverages": "Vesi sisältyy, ja jokaista neljää vierasta kohden pullo viiniä"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Kasvismenu · Tarjoiltu illallinen",
        "price": "150 € hengeltä",
        "courses": [
          {
            "course": "Alkuruoka",
            "dish": "Peruna-purjotorttu kasvijuoksuteella valmistetulla juustofonduella ja saksanpähkinöillä"
          },
          {
            "course": "Ensimmäinen maistelulaji",
            "dish": "Sieni-rosmariinirisotto"
          },
          {
            "course": "Toinen maistelulaji",
            "dish": "Pikkulasagne kurpitsalla, ricottalla ja salvialla"
          },
          {
            "course": "Pääruoka",
            "dish": "Linssi-pinaattipyörykät kurpitsakreemillä ja uuniperunoilla"
          },
          {
            "course": "Jälkiruoka",
            "dish": "Pandoro mascarpone-kreemillä ja suklaalastuilla"
          },
          {
            "course": "Keskiyöllä",
            "dish": "Onnenlinssit"
          }
        ],
        "beverages": "Vesi sisältyy, ja jokaista neljää vierasta kohden pullo viiniä"
      }
    ]
  },
  "el": {
    "title": "Πρωτοχρονιά 2027 στο Money Club Milano · The Lights με τον DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · Πέμπτη 31 Δεκεμβρίου 2026",
    "description": "Ρεβεγιόν Πρωτοχρονιάς 2027 «The Lights» στο Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30 στο World Join Center (M5 Portello, M1 Lotto), την Πέμπτη 31 Δεκεμβρίου 2026. Στα decks ο Francesco Giglio με house και μεγάλες επιτυχίες. Τέσσερις επιλογές: σερβιριστό δείπνο 150 € το άτομο, μπουφές 50 € το άτομο, είσοδος στο πάρτι 40 € και τραπέζι για 8 άτομα 600 €. Η πρόποση με αφρώδες κρασί τα μεσάνυχτα περιλαμβάνεται για όλους. Οι ώρες θα ανακοινωθούν. Πληρωμή online στο nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή με τραπεζικό έμβασμα 0% μέσω WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ set από τον Francesco Giglio · house και μεγάλες επιτυχίες",
    "dressCode": "Θα ανακοινωθεί",
    "priceSummary": "Σερβιριστό δείπνο 150 € · Μπουφές 50 € · Είσοδος στο πάρτι 40 € · Τραπέζι για 8 άτομα 600 €",
    "tiers": [
      {
        "label": "Σερβιριστό δείπνο",
        "price": "150 € το άτομο",
        "details": "Μενού της επιλογής σας: κρεατικό, ψαρικό ή χορτοφαγικό. Περιλαμβάνονται νερό και ένα μπουκάλι κρασί ανά τέσσερα άτομα. Πρόποση με αφρώδες κρασί τα μεσάνυχτα."
      },
      {
        "label": "Μπουφές",
        "price": "50 € το άτομο",
        "details": "Χαλαρή και κεφάτη επιλογή: ένα ποτό περιλαμβάνεται, μαζί με ένα ποτήρι αφρώδες κρασί για την πρόποση των μεσάνυχτων."
      },
      {
        "label": "Είσοδος στο πάρτι",
        "price": "40 € το άτομο",
        "details": "Είσοδος στο πάρτι με ένα ποτό και πρόποση με αφρώδες κρασί τα μεσάνυχτα."
      },
      {
        "label": "Τραπέζι για 8 άτομα",
        "price": "600 € το τραπέζι",
        "details": "Το τραπέζι σας για όλη τη νύχτα: ολόκληρο το ποσό αντιστοιχεί σε φαγητό και ποτά της επιλογής σας από το μενού. Πρόποση με αφρώδες κρασί τα μεσάνυχτα."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Πέμπτη 31 Δεκεμβρίου 2026 · οι ώρες θα ανακοινωθούν",
      "DJ set από τον Francesco Giglio: house και μεγάλες επιτυχίες",
      "Σερβιριστό δείπνο 150 € · Μπουφές 50 € · Είσοδος 40 € · Τραπέζι για 8 άτομα 600 €",
      "Πληρωμή online (+20%) ή τραπεζικό έμβασμα 0% μέσω WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Επιλογές, τιμές, μενού και DJ από την επίσημη αφίσα και τον τιμοκατάλογο του Money Club Milano για το ρεβεγιόν Πρωτοχρονιάς 2027 «The Lights».",
    "scheduleHeading": "31 Δεκεμβρίου · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Κράτηση και πληρωμή · Money Club Milano",
    "conditions": [
      "Οι κρατήσεις στο Money Club Milano (Viale Achille Papa 30, 20149 Milano) κατοχυρώνονται με online πληρωμή στο nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή με τραπεζικό έμβασμα 0% μέσω WhatsApp +39 351 912 7047.",
      "Σερβιριστό δείπνο: γράψτε το μενού που επιλέξατε (κρεατικό, ψαρικό ή χορτοφαγικό) στις σημειώσεις της παραγγελίας ή στο WhatsApp. Για αλλεργίες και μεγάλες παρέες στείλτε μήνυμα στον concierge στο WhatsApp +39 351 912 7047.",
      "Οι ώρες άφιξης και το dress code θα ανακοινωθούν: θα τα δημοσιεύσουμε μόλις το μαγαζί τα επιβεβαιώσει επίσημα."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Πόσο κοστίζει το ρεβεγιόν Πρωτοχρονιάς 2027 στο Money Club Milano;",
        "a": "Σερβιριστό δείπνο 150 € το άτομο, μπουφές 50 € το άτομο, είσοδος στο πάρτι 40 € με ένα ποτό και τραπέζι για 8 άτομα 600 €, που αντιστοιχούν εξ ολοκλήρου σε φαγητό και ποτά. Στην online πληρωμή προστίθεται το Servizio di Conciergerie & Transaction Fees (20%). Με τραπεζικό έμβασμα μέσω WhatsApp +39 351 912 7047 δεν υπάρχει καμία χρέωση."
      },
      {
        "q": "Τι περιλαμβάνει το σερβιριστό δείπνο στο Money Club;",
        "a": "Μενού της επιλογής σας (κρεατικό, ψαρικό ή χορτοφαγικό) με ορεκτικό, δύο πιάτα γευσιγνωσίας, κυρίως πιάτο και επιδόρπιο, νερό και ένα μπουκάλι κρασί ανά τέσσερα άτομα. Τα μεσάνυχτα σερβίρεται cotechino με φακές (κρεατικό μενού) ή φακές της τύχης (ψαρικό και χορτοφαγικό), μαζί με την πρόποση με αφρώδες κρασί."
      },
      {
        "q": "Ποιος είναι ο DJ στο ρεβεγιόν The Lights;",
        "a": "Στα decks βρίσκεται ο Francesco Giglio, με ένα DJ set ανάμεσα σε house και μεγάλες επιτυχίες."
      },
      {
        "q": "Πού βρίσκεται το Money Club και τι ώρα ξεκινά η βραδιά;",
        "a": "Στη Viale Achille Papa 30, 20149 Milano, στο World Join Center, κοντά στις στάσεις M5 Portello και M1 Lotto. Οι ώρες για τις 31 Δεκεμβρίου θα ανακοινωθούν."
      },
      {
        "q": "Πώς λειτουργεί το τραπέζι για 8 άτομα;",
        "a": "Κοστίζει 600 € το τραπέζι και ολόκληρο το ποσό αντιστοιχεί σε φαγητό και ποτά της επιλογής σας από το μενού του μαγαζιού, για όλη τη νύχτα."
      }
    ],
    "menusHeading": "Επίσημα μενού για το ρεβεγιόν Πρωτοχρονιάς 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Κρεατικό μενού · Σερβιριστό δείπνο",
        "price": "150 € το άτομο",
        "courses": [
          {
            "course": "Ορεκτικό",
            "dish": "Τάρτα πατάτας και πράσου με φοντί Grana και τραγανό speck"
          },
          {
            "course": "Πρώτο πιάτο γευσιγνωσίας",
            "dish": "Ριζότο με μανιτάρια και δεντρολίβανο"
          },
          {
            "course": "Δεύτερο πιάτο γευσιγνωσίας",
            "dish": "Μικρά λαζάνια με λευκό ραγού και provola"
          },
          {
            "course": "Κυρίως πιάτο",
            "dish": "Χοιρινός σβέρκος ψητός με κόκκινο κρασί και πατάτες φούρνου"
          },
          {
            "course": "Επιδόρπιο",
            "dish": "Pandoro με κρέμα mascarpone και τρίμματα σοκολάτας"
          },
          {
            "course": "Τα μεσάνυχτα",
            "dish": "Μια μικρή γεύση cotechino με φακές"
          }
        ],
        "beverages": "Περιλαμβάνονται νερό και ένα μπουκάλι κρασί ανά τέσσερα άτομα"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Ψαρικό μενού · Σερβιριστό δείπνο",
        "price": "150 € το άτομο",
        "courses": [
          {
            "course": "Ορεκτικό",
            "dish": "Χλιαρή θαλασσινή σαλάτα με πατάτες, σουπιές και μάραθο με λεμόνι"
          },
          {
            "course": "Πρώτο πιάτο γευσιγνωσίας",
            "dish": "Ριζότο με μύδια και ντομάτα"
          },
          {
            "course": "Δεύτερο πιάτο γευσιγνωσίας",
            "dish": "Paccheri με ραγού μπακαλιάρου, ελιές και κάπαρη"
          },
          {
            "course": "Κυρίως πιάτο",
            "dish": "Φιλέτο μπακαλιάρου με κρούστα μυρωδικών και εσπεριδοειδών, πατάτες φούρνου και καρότα"
          },
          {
            "course": "Επιδόρπιο",
            "dish": "Pandoro με κρέμα mascarpone και τρίμματα σοκολάτας"
          },
          {
            "course": "Τα μεσάνυχτα",
            "dish": "Φακές της τύχης"
          }
        ],
        "beverages": "Περιλαμβάνονται νερό και ένα μπουκάλι κρασί ανά τέσσερα άτομα"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Χορτοφαγικό μενού · Σερβιριστό δείπνο",
        "price": "150 € το άτομο",
        "courses": [
          {
            "course": "Ορεκτικό",
            "dish": "Τάρτα πατάτας και πράσου με φοντί τυριού με φυτική πυτιά και καρύδια"
          },
          {
            "course": "Πρώτο πιάτο γευσιγνωσίας",
            "dish": "Ριζότο με μανιτάρια και δεντρολίβανο"
          },
          {
            "course": "Δεύτερο πιάτο γευσιγνωσίας",
            "dish": "Μικρά λαζάνια με κολοκύθα, ricotta και φασκόμηλο"
          },
          {
            "course": "Κυρίως πιάτο",
            "dish": "Κεφτεδάκια φακής και σπανακιού σε κρέμα κολοκύθας με πατάτες φούρνου"
          },
          {
            "course": "Επιδόρπιο",
            "dish": "Pandoro με κρέμα mascarpone και τρίμματα σοκολάτας"
          },
          {
            "course": "Τα μεσάνυχτα",
            "dish": "Φακές της τύχης"
          }
        ],
        "beverages": "Περιλαμβάνονται νερό και ένα μπουκάλι κρασί ανά τέσσερα άτομα"
      }
    ]
  },
  "hu": {
    "title": "Szilveszter 2027 · Money Club Milano · The Lights, DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · 2026. december 31., csütörtök",
    "description": "„The Lights” szilveszter 2027 a Money Club Milano helyszínén, a Lamborghini Money Club & Restaurant klubban: Viale Achille Papa 30, World Join Center (M5 Portello, M1 Lotto), 2026. december 31., csütörtök. A keverőpultnál Francesco Giglio áll, house zenével és nagy slágerekkel. Négy lehetőség: felszolgált vacsora 150 € fejenként, büfé 50 € fejenként, belépő a buliba 40 €, 8 fős asztal 600 €. Éjfélkor mindenkit pezsgős koccintás vár, ez benne van az árban. Az időpontokat később közöljük. Fizetés online a nightlifemilan.com oldalon (+20% Servizio di Conciergerie & Transaction Fees, Klarna, Scalapay, Affirm és Clearpay is elérhető) vagy 0%-os díjú banki utalással WhatsAppon: +39 351 912 7047.",
    "musicAndFormat": "Francesco Giglio DJ szettje · house és nagy slágerek",
    "dressCode": "Később közöljük",
    "priceSummary": "Felszolgált vacsora 150 € · Büfé 50 € · Belépő a buliba 40 € · 8 fős asztal 600 €",
    "tiers": [
      {
        "label": "Felszolgált vacsora",
        "price": "150 € fejenként",
        "details": "Választható húsos, halas vagy vegetáriánus menü. A víz benne van az árban, és négy főre jut egy üveg bor. Éjfélkor pezsgős koccintás."
      },
      {
        "label": "Büfé",
        "price": "50 € fejenként",
        "details": "Kötetlen, barátságos formula: egy ital az árban, az éjféli koccintáshoz pedig egy pohár pezsgő."
      },
      {
        "label": "Belépő a buliba",
        "price": "40 € fejenként",
        "details": "Belépés a buliba egy itallal és éjféli pezsgős koccintással."
      },
      {
        "label": "8 fős asztal",
        "price": "600 € asztalonként",
        "details": "Egész éjjel a tiétek az asztal: a teljes összeget a menüből szabadon választott ételekre és italokra fordíthatjátok. Éjfélkor pezsgős koccintás."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "2026. december 31., csütörtök · az időpontokat később közöljük",
      "Francesco Giglio DJ szettje: house és nagy slágerek",
      "Felszolgált vacsora 150 € · Büfé 50 € · Belépő 40 € · 8 fős asztal 600 €",
      "Online fizetés (+20%) vagy 0%-os díjú banki utalás WhatsAppon: +39 351 912 7047"
    ],
    "sourceBasis": "A formulák, az árak, a menük és a DJ a Money Club Milano hivatalos plakátjáról és árlistájáról származnak („The Lights” szilveszter 2027).",
    "scheduleHeading": "December 31. · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Foglalási és fizetési feltételek · Money Club Milano",
    "conditions": [
      "A Money Club Milano (Viale Achille Papa 30, 20149 Milano) foglalásai online fizetéssel válnak véglegessé a nightlifemilan.com oldalon (+20% Servizio di Conciergerie & Transaction Fees, Klarna, Scalapay, Affirm és Clearpay is elérhető), vagy 0%-os díjú banki utalással WhatsAppon: +39 351 912 7047.",
      "Felszolgált vacsora: a választott menüt (húsos, halas vagy vegetáriánus) írd a rendelés megjegyzésébe, vagy küldd el WhatsAppon. Allergia vagy nagyobb társaság esetén írj a concierge-nek WhatsAppon: +39 351 912 7047.",
      "Az érkezési időpontokat és a dress code-ot később közöljük: amint a hely hivatalossá teszi őket, azonnal közzétesszük."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Mennyibe kerül a Money Club Milano 2027-es szilveszteri bulija?",
        "a": "Felszolgált vacsora 150 € fejenként, büfé 50 € fejenként, belépő a buliba 40 € egy itallal, 8 fős asztal 600 €, amelyet teljes egészében ételre és italra lehet fordítani. Online fizetésnél hozzáadódik a Servizio di Conciergerie & Transaction Fees (20%); a WhatsAppon (+39 351 912 7047) egyeztetett banki utalásnak nincs díja."
      },
      {
        "q": "Mit tartalmaz a Money Club felszolgált vacsorája?",
        "a": "Választható húsos, halas vagy vegetáriánus menü előétellel, két kóstolófogással, főétellel és desszerttel; a víz benne van az árban, és négy főre jut egy üveg bor. Éjfélkor cotechino lencsével (húsos menü) vagy szerencselencse (halas és vegetáriánus menü), és persze pezsgős koccintás."
      },
      {
        "q": "Ki zenél a The Lights szilveszteren?",
        "a": "A keverőpultnál Francesco Giglio áll, house zenét és nagy slágereket játszik."
      },
      {
        "q": "Hol van a Money Club, és mikor kezdődik az este?",
        "a": "Viale Achille Papa 30, 20149 Milano, a World Join Center épületében, az M5 Portello és az M1 Lotto megálló közelében. A december 31-i időpontokat később közöljük."
      },
      {
        "q": "Hogyan működik a 8 fős asztal?",
        "a": "Asztalonként 600 €, és a teljes összeget egész éjjel a hely menüjéből szabadon választott ételekre és italokra lehet fordítani."
      }
    ],
    "menusHeading": "Hivatalos szilveszteri menük 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Húsos menü · Felszolgált vacsora",
        "price": "150 € fejenként",
        "courses": [
          {
            "course": "Előétel",
            "dish": "Burgonyás-póréhagymás tortácska Grana fondüvel és ropogós speckkel"
          },
          {
            "course": "Első kóstoló",
            "dish": "Gombás-rozmaringos risotto"
          },
          {
            "course": "Második kóstoló",
            "dish": "Kis lasagne fehér raguval és provolával"
          },
          {
            "course": "Főétel",
            "dish": "Vörösborban sült sertéstarja sült burgonyával"
          },
          {
            "course": "Desszert",
            "dish": "Pandoro mascarpone-krémmel és csokoládéforgáccsal"
          },
          {
            "course": "Éjfélkor",
            "dish": "Egy kis kóstoló: cotechino lencsével"
          }
        ],
        "beverages": "A víz benne van az árban, és négy főre jut egy üveg bor"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Halas menü · Felszolgált vacsora",
        "price": "150 € fejenként",
        "courses": [
          {
            "course": "Előétel",
            "dish": "Langyos tengeri saláta burgonyával, szépiával és citromos édesköménnyel"
          },
          {
            "course": "Első kóstoló",
            "dish": "Kékkagylós-paradicsomos risotto"
          },
          {
            "course": "Második kóstoló",
            "dish": "Paccheri tőkehalraguval, olívabogyóval és kapribogyóval"
          },
          {
            "course": "Főétel",
            "dish": "Fűszernövényes-citrusos kéregben sült tőkehalfilé sült burgonyával és sárgarépával"
          },
          {
            "course": "Desszert",
            "dish": "Pandoro mascarpone-krémmel és csokoládéforgáccsal"
          },
          {
            "course": "Éjfélkor",
            "dish": "Szerencselencse"
          }
        ],
        "beverages": "A víz benne van az árban, és négy főre jut egy üveg bor"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Vegetáriánus menü · Felszolgált vacsora",
        "price": "150 € fejenként",
        "courses": [
          {
            "course": "Előétel",
            "dish": "Burgonyás-póréhagymás tortácska növényi oltóval készült sajt fondüjével és dióval"
          },
          {
            "course": "Első kóstoló",
            "dish": "Gombás-rozmaringos risotto"
          },
          {
            "course": "Második kóstoló",
            "dish": "Kis lasagne sütőtökkel, ricottával és zsályával"
          },
          {
            "course": "Főétel",
            "dish": "Lencsés-spenótos fasírtgolyók sütőtökkrémen, sült burgonyával"
          },
          {
            "course": "Desszert",
            "dish": "Pandoro mascarpone-krémmel és csokoládéforgáccsal"
          },
          {
            "course": "Éjfélkor",
            "dish": "Szerencselencse"
          }
        ],
        "beverages": "A víz benne van az árban, és négy főre jut egy üveg bor"
      }
    ]
  },
  "ga": {
    "title": "Oíche Chinn Bhliana 2027 ag Money Club Milano · The Lights le DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · Déardaoin, 31 Nollaig 2026",
    "description": "Oíche Chinn Bhliana 2027 “The Lights” ag Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30 sa World Join Center (M5 Portello, M1 Lotto), Déardaoin, 31 Nollaig 2026. Beidh Francesco Giglio ag na deiceanna le house agus mórbhuillí. Ceithre rogha: dinnéar freastalaithe €150 an duine, buifé €50 an duine, cead isteach chuig an gcóisir €40 agus bord do 8 ar €600. Tá tósta fíona súilíneach ag meán oíche san áireamh do chách. Amanna le deimhniú. Íoc ar líne ar nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, le Klarna, Scalapay, Affirm agus Clearpay) nó trí aistriú bainc gan táille (0%) ar WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ set le Francesco Giglio · house agus mórbhuillí",
    "dressCode": "Le deimhniú",
    "priceSummary": "Dinnéar freastalaithe €150 · Buifé €50 · Cead isteach €40 · Bord do 8 €600",
    "tiers": [
      {
        "label": "Dinnéar freastalaithe",
        "price": "€150 an duine",
        "details": "Rogha biachláir: feoil, iasc nó feoilséantach. Uisce san áireamh agus buidéal fíona do gach ceathrar. Tósta fíona súilíneach ag meán oíche."
      },
      {
        "label": "Buifé",
        "price": "€50 an duine",
        "details": "Rogha shocair, shóisialta: deoch amháin san áireamh agus gloine fíona súilíneach don tósta ag meán oíche."
      },
      {
        "label": "Cead isteach chuig an gcóisir",
        "price": "€40 an duine",
        "details": "Cead isteach chuig an gcóisir le deoch amháin san áireamh agus tósta fíona súilíneach ag meán oíche."
      },
      {
        "label": "Bord do 8",
        "price": "€600 an bord",
        "details": "Do bhord féin ar feadh na hoíche: caitear an tsuim iomlán ar bhia agus ar dheochanna de do rogha ón mbiachlár. Tósta fíona súilíneach ag meán oíche."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Déardaoin, 31 Nollaig 2026 · amanna le deimhniú",
      "DJ set le Francesco Giglio: house agus mórbhuillí",
      "Dinnéar freastalaithe €150 · Buifé €50 · Cead isteach €40 · Bord do 8 €600",
      "Íocaíocht ar líne (+20%) nó aistriú bainc gan táille (0%) ar WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Roghanna, praghsanna, biachláir agus DJ ó phóstaer oifigiúil agus ó liosta praghsanna Money Club Milano d’Oíche Chinn Bhliana 2027 “The Lights”.",
    "scheduleHeading": "31 Nollaig · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Coinníollacha Áirithinte agus Íocaíochta · Money Club Milano",
    "conditions": [
      "Deimhnítear áirithintí ag Money Club Milano (Viale Achille Papa 30, 20149 Milano) trí íocaíocht ar líne ar nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, le Klarna, Scalapay, Affirm agus Clearpay) nó trí aistriú bainc gan táille (0%) ar WhatsApp +39 351 912 7047.",
      "Dinnéar freastalaithe: scríobh an biachlár atá uait (feoil, iasc nó feoilséantach) i nótaí an ordaithe nó ar WhatsApp. Maidir le hailléirgí agus grúpaí móra, seol teachtaireacht chuig an concierge ar WhatsApp +39 351 912 7047.",
      "Tá amanna teachta agus an cód gléasta le deimhniú fós: foilseoimid iad a luaithe a dhéanann an t-ionad oifigiúil iad."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Cé mhéad a chosnaíonn Oíche Chinn Bhliana 2027 ag Money Club Milano?",
        "a": "Dinnéar freastalaithe €150 an duine, buifé €50 an duine, cead isteach chuig an gcóisir €40 le deoch amháin, agus bord do 8 ar €600, an tsuim ar fad le caitheamh ar bhia agus ar dheochanna. Cuirtear an Servizio di Conciergerie & Transaction Fees (20%) leis ag an tseiceáil amach ar líne; níl aon táille ar aistriú bainc a shocraítear ar WhatsApp +39 351 912 7047."
      },
      {
        "q": "Cad atá san áireamh sa dinnéar freastalaithe ag Money Club?",
        "a": "Rogha biachláir feola, éisc nó feoilséantaigh le réamhchúrsa, dhá chúrsa blaiseadh, príomhchúrsa agus milseog, uisce agus buidéal fíona do gach ceathrar. Ag meán oíche bíonn cotechino le lintilí (biachlár feola) nó lintilí an ádh (iasc agus feoilséantach), chomh maith leis an tósta fíona súilíneach."
      },
      {
        "q": "Cé hé an DJ ag Oíche Chinn Bhliana The Lights?",
        "a": "Beidh Francesco Giglio ag na deiceanna, le DJ set de house agus mórbhuillí."
      },
      {
        "q": "Cá bhfuil Money Club agus cén t-am a thosaíonn an oíche?",
        "a": "Ag Viale Achille Papa 30, 20149 Milano, sa World Join Center, gar do stadanna M5 Portello agus M1 Lotto. Tá amanna an 31 Nollaig le deimhniú fós."
      },
      {
        "q": "Conas a oibríonn an bord do 8?",
        "a": "Cosnaíonn sé €600 an bord agus caitear an tsuim iomlán ar bhia agus ar dheochanna de do rogha ó bhiachlár an ionaid, ar feadh na hoíche."
      }
    ],
    "menusHeading": "Biachláir Oifigiúla Oíche Chinn Bhliana 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Biachlár feola · Dinnéar freastalaithe",
        "price": "€150 an duine",
        "courses": [
          {
            "course": "Réamhchúrsa",
            "dish": "Toirtín prátaí agus cainneann le fondue Grana agus speck briosc"
          },
          {
            "course": "An chéad chúrsa blaiseadh",
            "dish": "Risotto beacán agus rósmaire"
          },
          {
            "course": "An dara cúrsa blaiseadh",
            "dish": "Lasagne bheag le ragù bán agus provola"
          },
          {
            "course": "Príomhchúrsa",
            "dish": "Muineál muiceola rósta i bhfíon dearg le prátaí rósta"
          },
          {
            "course": "Milseog",
            "dish": "Pandoro le huachtar mascarpone agus slisní seacláide"
          },
          {
            "course": "Ag meán oíche",
            "dish": "Blaiseadh beag de cotechino le lintilí"
          }
        ],
        "beverages": "Uisce san áireamh agus buidéal fíona do gach ceathrar"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Biachlár éisc · Dinnéar freastalaithe",
        "price": "€150 an duine",
        "courses": [
          {
            "course": "Réamhchúrsa",
            "dish": "Sailéad bia mara te le prátaí, cudal agus finéal le líomóid"
          },
          {
            "course": "An chéad chúrsa blaiseadh",
            "dish": "Risotto diúilicíní agus trátaí"
          },
          {
            "course": "An dara cúrsa blaiseadh",
            "dish": "Paccheri le ragù troisc, ológa agus caprais"
          },
          {
            "course": "Príomhchúrsa",
            "dish": "Filléad troisc i gcrústa luibheanna agus citris le prátaí rósta agus cairéid"
          },
          {
            "course": "Milseog",
            "dish": "Pandoro le huachtar mascarpone agus slisní seacláide"
          },
          {
            "course": "Ag meán oíche",
            "dish": "Lintilí an ádh"
          }
        ],
        "beverages": "Uisce san áireamh agus buidéal fíona do gach ceathrar"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Biachlár feoilséantach · Dinnéar freastalaithe",
        "price": "€150 an duine",
        "courses": [
          {
            "course": "Réamhchúrsa",
            "dish": "Toirtín prátaí agus cainneann le fondue cáise ó reinít ghlasraí agus gallchnónna"
          },
          {
            "course": "An chéad chúrsa blaiseadh",
            "dish": "Risotto beacán agus rósmaire"
          },
          {
            "course": "An dara cúrsa blaiseadh",
            "dish": "Lasagne bheag le puimcín, ricotta agus sáiste"
          },
          {
            "course": "Príomhchúrsa",
            "dish": "Pióga beaga lintilí agus spionáiste ar uachtar puimcín le prátaí rósta"
          },
          {
            "course": "Milseog",
            "dish": "Pandoro le huachtar mascarpone agus slisní seacláide"
          },
          {
            "course": "Ag meán oíche",
            "dish": "Lintilí an ádh"
          }
        ],
        "beverages": "Uisce san áireamh agus buidéal fíona do gach ceathrar"
      }
    ]
  },
  "lv": {
    "title": "Vecgada vakars 2027 Money Club Milano · The Lights ar DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · Ceturtdiena, 2026. gada 31. decembris",
    "description": "Vecgada vakars 2027 „The Lights” Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30, World Join Center (M5 Portello, M1 Lotto), ceturtdien, 2026. gada 31. decembrī. Pie DJ pults Francesco Giglio ar house mūziku un lielākajiem hitiem. Četras iespējas: apkalpotas vakariņas 150 € personai, bufete 50 € personai, ieeja ballītē 40 € un galds 8 personām 600 €. Pusnaktī visiem cenā iekļauts tosts ar dzirkstošo vīnu. Laiki tiks precizēti. Maksājiet tiešsaistē nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, pieejami Klarna, Scalapay, Affirm un Clearpay) vai ar bankas pārskaitījumu bez komisijas (0%) WhatsApp +39 351 912 7047.",
    "musicAndFormat": "Francesco Giglio DJ sets · house un lielākie hiti",
    "dressCode": "Tiks precizēts",
    "priceSummary": "Apkalpotas vakariņas 150 € · Bufete 50 € · Ieeja ballītē 40 € · Galds 8 personām 600 €",
    "tiers": [
      {
        "label": "Apkalpotas vakariņas",
        "price": "150 € personai",
        "details": "Izvēle starp gaļas, zivju un veģetāro ēdienkarti. Ūdens iekļauts, un viena vīna pudele uz katriem četriem viesiem. Pusnaktī tosts ar dzirkstošo vīnu."
      },
      {
        "label": "Bufete",
        "price": "50 € personai",
        "details": "Brīvs un draudzīgs formāts: viens dzēriens iekļauts un glāze dzirkstošā vīna pusnakts tostam."
      },
      {
        "label": "Ieeja ballītē",
        "price": "40 € personai",
        "details": "Ieeja ballītē ar vienu iekļautu dzērienu un tostu ar dzirkstošo vīnu pusnaktī."
      },
      {
        "label": "Galds 8 personām",
        "price": "600 € par galdu",
        "details": "Jūsu galds visu nakti: visu summu izmantojat ēdieniem un dzērieniem pēc savas izvēles no ēdienkartes. Pusnaktī tosts ar dzirkstošo vīnu."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Ceturtdiena, 2026. gada 31. decembris · laiki tiks precizēti",
      "Francesco Giglio DJ sets: house un lielākie hiti",
      "Apkalpotas vakariņas 150 € · Bufete 50 € · Ieeja 40 € · Galds 8 personām 600 €",
      "Tiešsaistes maksājums (+20%) vai bankas pārskaitījums bez komisijas (0%) WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Iespējas, cenas, ēdienkartes un DJ no Money Club Milano oficiālā plakāta un cenrāža Vecgada vakaram 2027 „The Lights”.",
    "scheduleHeading": "31. decembris · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Rezervācijas un apmaksas noteikumi · Money Club Milano",
    "conditions": [
      "Rezervācijas Money Club Milano (Viale Achille Papa 30, 20149 Milano) tiek apstiprinātas ar tiešsaistes maksājumu nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, pieejami Klarna, Scalapay, Affirm un Clearpay) vai ar bankas pārskaitījumu bez komisijas (0%) WhatsApp +39 351 912 7047.",
      "Apkalpotas vakariņas: izvēlēto ēdienkarti (gaļas, zivju vai veģetāro) norādiet pasūtījuma piezīmēs vai WhatsApp. Par alerģijām un lielām kompānijām rakstiet konsjeržam WhatsApp +39 351 912 7047.",
      "Ierašanās laiki un dress code vēl tiks precizēti: publicēsim tos, tiklīdz vieta tos oficiāli apstiprinās."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Cik maksā Vecgada vakars 2027 Money Club Milano?",
        "a": "Apkalpotas vakariņas 150 € personai, bufete 50 € personai, ieeja ballītē 40 € ar vienu dzērienu un galds 8 personām 600 €, ko pilnībā var izmantot ēdieniem un dzērieniem. Maksājot tiešsaistē, tiek pieskaitīta Servizio di Conciergerie & Transaction Fees (20%); bankas pārskaitījumam, par ko vienojas WhatsApp +39 351 912 7047, komisijas nav."
      },
      {
        "q": "Kas ietilpst Money Club apkalpotajās vakariņās?",
        "a": "Izvēle starp gaļas, zivju un veģetāro ēdienkarti ar uzkodu, divām degustācijas porcijām, pamatēdienu un desertu, ūdeni un vienu vīna pudeli uz katriem četriem viesiem. Pusnaktī cotechino ar lēcām (gaļas ēdienkarte) vai laimes lēcas (zivju un veģetārā), kā arī tosts ar dzirkstošo vīnu."
      },
      {
        "q": "Kurš spēlēs The Lights Vecgada vakarā?",
        "a": "Pie DJ pults būs Francesco Giglio ar house mūziku un lielākajiem hitiem."
      },
      {
        "q": "Kur atrodas Money Club un cikos sākas vakars?",
        "a": "Viale Achille Papa 30, 20149 Milano, World Join Center, netālu no M5 Portello un M1 Lotto pieturām. 31. decembra laiki vēl tiks precizēti."
      },
      {
        "q": "Kā darbojas galds 8 personām?",
        "a": "Tas maksā 600 € par galdu, un visu summu visas nakts garumā var izmantot ēdieniem un dzērieniem pēc savas izvēles no vietas ēdienkartes."
      }
    ],
    "menusHeading": "Oficiālās Vecgada vakara ēdienkartes 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Gaļas ēdienkarte · Apkalpotas vakariņas",
        "price": "150 € personai",
        "courses": [
          {
            "course": "Uzkoda",
            "dish": "Kartupeļu un puravu sacepums ar Grana siera fondī un kraukšķīgu speck"
          },
          {
            "course": "Pirmā degustācija",
            "dish": "Sēņu un rozmarīna risotto"
          },
          {
            "course": "Otrā degustācija",
            "dish": "Mazā lazanja ar balto ragù un provola sieru"
          },
          {
            "course": "Pamatēdiens",
            "dish": "Sarkanvīnā cepta cūkgaļas kakla daļa ar krāsnī ceptiem kartupeļiem"
          },
          {
            "course": "Deserts",
            "dish": "Pandoro ar mascarpone krēmu un šokolādes skaidiņām"
          },
          {
            "course": "Pusnaktī",
            "dish": "Neliela porcija cotechino ar lēcām"
          }
        ],
        "beverages": "Ūdens iekļauts un viena vīna pudele uz katriem četriem viesiem"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Zivju ēdienkarte · Apkalpotas vakariņas",
        "price": "150 € personai",
        "courses": [
          {
            "course": "Uzkoda",
            "dish": "Silti jūras velšu salāti ar kartupeļiem, sēpijām un fenheli ar citronu"
          },
          {
            "course": "Pirmā degustācija",
            "dish": "Mīdiju un tomātu risotto"
          },
          {
            "course": "Otrā degustācija",
            "dish": "Paccheri ar mencas ragù, olīvām un kaperiem"
          },
          {
            "course": "Pamatēdiens",
            "dish": "Mencas fileja garšaugu un citrusu garozā ar krāsnī ceptiem kartupeļiem un burkāniem"
          },
          {
            "course": "Deserts",
            "dish": "Pandoro ar mascarpone krēmu un šokolādes skaidiņām"
          },
          {
            "course": "Pusnaktī",
            "dish": "Laimes lēcas"
          }
        ],
        "beverages": "Ūdens iekļauts un viena vīna pudele uz katriem četriem viesiem"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Veģetārā ēdienkarte · Apkalpotas vakariņas",
        "price": "150 € personai",
        "courses": [
          {
            "course": "Uzkoda",
            "dish": "Kartupeļu un puravu sacepums ar siera fondī (siers ar augu izcelsmes fermentu) un valriekstiem"
          },
          {
            "course": "Pirmā degustācija",
            "dish": "Sēņu un rozmarīna risotto"
          },
          {
            "course": "Otrā degustācija",
            "dish": "Mazā lazanja ar ķirbi, ricotta un salviju"
          },
          {
            "course": "Pamatēdiens",
            "dish": "Lēcu un spinātu kotletītes uz ķirbju krēma ar krāsnī ceptiem kartupeļiem"
          },
          {
            "course": "Deserts",
            "dish": "Pandoro ar mascarpone krēmu un šokolādes skaidiņām"
          },
          {
            "course": "Pusnaktī",
            "dish": "Laimes lēcas"
          }
        ],
        "beverages": "Ūdens iekļauts un viena vīna pudele uz katriem četriem viesiem"
      }
    ]
  },
  "lt": {
    "title": "Naujųjų metų sutikimas 2027 Money Club Milano · The Lights su DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · Ketvirtadienis, 2026 m. gruodžio 31 d.",
    "description": "Naujųjų metų sutikimas 2027 „The Lights“ Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30, World Join Center (M5 Portello, M1 Lotto), 2026 m. gruodžio 31 d., ketvirtadienį. Prie pulto Francesco Giglio su house muzika ir didžiaisiais hitais. Keturi pasirinkimai: aptarnaujama vakarienė 150 € asmeniui, švediškas stalas 50 € asmeniui, įėjimas į vakarėlį 40 € ir staliukas 8 asmenims už 600 €. Vidurnaktį visiems į kainą įskaičiuotas tostas su putojančiu vynu. Laikas bus patikslintas. Mokėkite internetu nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, galima rinktis Klarna, Scalapay, Affirm ir Clearpay) arba bankiniu pavedimu be mokesčio (0%) per WhatsApp +39 351 912 7047.",
    "musicAndFormat": "Francesco Giglio DJ setas · house ir didieji hitai",
    "dressCode": "Bus patikslinta",
    "priceSummary": "Aptarnaujama vakarienė 150 € · Švediškas stalas 50 € · Įėjimas į vakarėlį 40 € · Staliukas 8 asmenims 600 €",
    "tiers": [
      {
        "label": "Aptarnaujama vakarienė",
        "price": "150 € asmeniui",
        "details": "Galima rinktis mėsos, žuvies arba vegetarišką meniu. Vanduo įskaičiuotas ir vienas vyno butelis keturiems svečiams. Vidurnaktį tostas su putojančiu vynu."
      },
      {
        "label": "Švediškas stalas",
        "price": "50 € asmeniui",
        "details": "Neformalus ir jaukus pasirinkimas: vienas gėrimas įskaičiuotas ir taurė putojančio vyno vidurnakčio tostui."
      },
      {
        "label": "Įėjimas į vakarėlį",
        "price": "40 € asmeniui",
        "details": "Įėjimas į vakarėlį su vienu įskaičiuotu gėrimu ir tostu su putojančiu vynu vidurnaktį."
      },
      {
        "label": "Staliukas 8 asmenims",
        "price": "600 € už staliuką",
        "details": "Jūsų staliukas visai nakčiai: visą sumą skiriate pasirinktiems patiekalams ir gėrimams iš meniu. Vidurnaktį tostas su putojančiu vynu."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Ketvirtadienis, 2026 m. gruodžio 31 d. · laikas bus patikslintas",
      "Francesco Giglio DJ setas: house ir didieji hitai",
      "Aptarnaujama vakarienė 150 € · Švediškas stalas 50 € · Įėjimas 40 € · Staliukas 8 asmenims 600 €",
      "Mokėjimas internetu (+20%) arba bankinis pavedimas be mokesčio (0%) per WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Pasirinkimai, kainos, meniu ir DJ pagal oficialų Money Club Milano plakatą ir kainoraštį Naujųjų metų sutikimui 2027 „The Lights“.",
    "scheduleHeading": "Gruodžio 31 d. · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Rezervavimo ir mokėjimo sąlygos · Money Club Milano",
    "conditions": [
      "Rezervacijos Money Club Milano (Viale Achille Papa 30, 20149 Milano) patvirtinamos apmokant internetu nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, galima rinktis Klarna, Scalapay, Affirm ir Clearpay) arba bankiniu pavedimu be mokesčio (0%) per WhatsApp +39 351 912 7047.",
      "Aptarnaujama vakarienė: pasirinktą meniu (mėsos, žuvies ar vegetarišką) nurodykite užsakymo pastabose arba per WhatsApp. Dėl alergijų ir didelių kompanijų rašykite konsjeržui per WhatsApp +39 351 912 7047.",
      "Atvykimo laikas ir aprangos kodas dar bus patikslinti: paskelbsime juos, kai tik vieta juos oficialiai patvirtins."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Kiek kainuoja Naujųjų metų sutikimas 2027 Money Club Milano?",
        "a": "Aptarnaujama vakarienė 150 € asmeniui, švediškas stalas 50 € asmeniui, įėjimas į vakarėlį 40 € su vienu gėrimu, staliukas 8 asmenims 600 €, kurių visa suma skiriama maistui ir gėrimams. Mokant internetu pridedamas Servizio di Conciergerie & Transaction Fees (20%); bankiniam pavedimui, suderintam per WhatsApp +39 351 912 7047, mokestis netaikomas."
      },
      {
        "q": "Kas įeina į Money Club aptarnaujamą vakarienę?",
        "a": "Pasirinktinai mėsos, žuvies arba vegetariškas meniu: užkandis, du degustaciniai patiekalai, pagrindinis patiekalas ir desertas, vanduo ir vienas vyno butelis keturiems svečiams. Vidurnaktį cotechino su lęšiais (mėsos meniu) arba sėkmės lęšiai (žuvies ir vegetariškas meniu), taip pat tostas su putojančiu vynu."
      },
      {
        "q": "Kas groja The Lights Naujųjų metų vakarėlyje?",
        "a": "Prie pulto Francesco Giglio, jo DJ setas: house muzika ir didieji hitai."
      },
      {
        "q": "Kur yra Money Club ir kada prasideda vakaras?",
        "a": "Viale Achille Papa 30, 20149 Milano, World Join Center, netoli M5 Portello ir M1 Lotto stotelių. Gruodžio 31 d. laikas dar bus patikslintas."
      },
      {
        "q": "Kaip veikia staliukas 8 asmenims?",
        "a": "Jis kainuoja 600 € už staliuką, o visą sumą visą naktį galima išleisti pasirinktiems patiekalams ir gėrimams iš vietos meniu."
      }
    ],
    "menusHeading": "Oficialūs Naujųjų metų sutikimo 2027 meniu · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Mėsos meniu · Aptarnaujama vakarienė",
        "price": "150 € asmeniui",
        "courses": [
          {
            "course": "Užkandis",
            "dish": "Bulvių ir porų apkepėlis su Grana sūrio fondiu ir traškiu speck"
          },
          {
            "course": "Pirmasis degustacinis patiekalas",
            "dish": "Grybų ir rozmarinų risotto"
          },
          {
            "course": "Antrasis degustacinis patiekalas",
            "dish": "Mažoji lazanja su baltuoju ragù ir provola sūriu"
          },
          {
            "course": "Pagrindinis patiekalas",
            "dish": "Raudonajame vyne kepta kiaulienos sprandinė su orkaitėje keptomis bulvėmis"
          },
          {
            "course": "Desertas",
            "dish": "Pandoro su mascarpone kremu ir šokolado drožlėmis"
          },
          {
            "course": "Vidurnaktį",
            "dish": "Truputis cotechino su lęšiais paragauti"
          }
        ],
        "beverages": "Vanduo įskaičiuotas ir vienas vyno butelis keturiems svečiams"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Žuvies meniu · Aptarnaujama vakarienė",
        "price": "150 € asmeniui",
        "courses": [
          {
            "course": "Užkandis",
            "dish": "Šiltos jūros gėrybių salotos su bulvėmis, sepijomis ir pankoliais su citrina"
          },
          {
            "course": "Pirmasis degustacinis patiekalas",
            "dish": "Midijų ir pomidorų risotto"
          },
          {
            "course": "Antrasis degustacinis patiekalas",
            "dish": "Paccheri su menkės ragù, alyvuogėmis ir kaparėliais"
          },
          {
            "course": "Pagrindinis patiekalas",
            "dish": "Menkės filė žolelių ir citrusų plutelėje su orkaitėje keptomis bulvėmis ir morkomis"
          },
          {
            "course": "Desertas",
            "dish": "Pandoro su mascarpone kremu ir šokolado drožlėmis"
          },
          {
            "course": "Vidurnaktį",
            "dish": "Sėkmės lęšiai"
          }
        ],
        "beverages": "Vanduo įskaičiuotas ir vienas vyno butelis keturiems svečiams"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Vegetariškas meniu · Aptarnaujama vakarienė",
        "price": "150 € asmeniui",
        "courses": [
          {
            "course": "Užkandis",
            "dish": "Bulvių ir porų apkepėlis su sūrio (gaminto su augaliniu fermentu) fondiu ir graikiniais riešutais"
          },
          {
            "course": "Pirmasis degustacinis patiekalas",
            "dish": "Grybų ir rozmarinų risotto"
          },
          {
            "course": "Antrasis degustacinis patiekalas",
            "dish": "Mažoji lazanja su moliūgu, ricotta ir šalavijais"
          },
          {
            "course": "Pagrindinis patiekalas",
            "dish": "Lęšių ir špinatų kukuliai ant moliūgų kremo su orkaitėje keptomis bulvėmis"
          },
          {
            "course": "Desertas",
            "dish": "Pandoro su mascarpone kremu ir šokolado drožlėmis"
          },
          {
            "course": "Vidurnaktį",
            "dish": "Sėkmės lęšiai"
          }
        ],
        "beverages": "Vanduo įskaičiuotas ir vienas vyno butelis keturiems svečiams"
      }
    ]
  },
  "mt": {
    "title": "Lejlet l-Ewwel tas-Sena 2027 f’Money Club Milano · The Lights ma’ DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · Il-Ħamis, 31 ta’ Diċembru 2026",
    "description": "Lejlet l-Ewwel tas-Sena 2027 “The Lights” f’Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30 fil-World Join Center (M5 Portello, M1 Lotto), il-Ħamis, 31 ta’ Diċembru 2026. Fuq id-decks hemm Francesco Giglio, b’house u hits kbar. Erba’ għażliet: ikla servuta €150 għal kull persuna, buffet €50 għal kull persuna, dħul għall-festa €40 u mejda għal 8 persuni b’€600. F’nofsillejl hemm tost bl-inbid frizzanti inkluż għal kulħadd. Il-ħinijiet għad iridu jiġu kkonfermati. Ħallas online fuq nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, disponibbli wkoll Klarna, Scalapay, Affirm u Clearpay) jew bi trasferiment bankarju bla tariffa (0%) fuq WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ set ta’ Francesco Giglio · house u hits kbar",
    "dressCode": "Għad irid jiġi kkonfermat",
    "priceSummary": "Ikla servuta €150 · Buffet €50 · Dħul għall-festa €40 · Mejda għal 8 €600",
    "tiers": [
      {
        "label": "Ikla servuta",
        "price": "€150 għal kull persuna",
        "details": "Għażla bejn menu tal-laħam, tal-ħut jew veġetarjan. Ilma inkluż u flixkun inbid għal kull erba’ persuni. Tost bl-inbid frizzanti f’nofsillejl."
      },
      {
        "label": "Buffet",
        "price": "€50 għal kull persuna",
        "details": "Għażla informali u soċjali: xarba waħda inkluża u flute inbid frizzanti għat-tost ta’ nofsillejl."
      },
      {
        "label": "Dħul għall-festa",
        "price": "€40 għal kull persuna",
        "details": "Dħul għall-festa b’xarba waħda inkluża u tost bl-inbid frizzanti f’nofsillejl."
      },
      {
        "label": "Mejda għal 8",
        "price": "€600 għal kull mejda",
        "details": "Il-mejda tiegħek għal-lejl kollu: l-ammont kollu jintuża għal ikel u xorb li tagħżel int mill-menu. Tost bl-inbid frizzanti f’nofsillejl."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Il-Ħamis, 31 ta’ Diċembru 2026 · il-ħinijiet għad iridu jiġu kkonfermati",
      "DJ set ta’ Francesco Giglio: house u hits kbar",
      "Ikla servuta €150 · Buffet €50 · Dħul €40 · Mejda għal 8 €600",
      "Ħlas online (+20%) jew trasferiment bankarju bla tariffa (0%) fuq WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Għażliet, prezzijiet, menus u DJ mill-poster u l-lista tal-prezzijiet uffiċjali ta’ Money Club Milano għal-Lejlet l-Ewwel tas-Sena 2027 “The Lights”.",
    "scheduleHeading": "31 ta’ Diċembru · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Kundizzjonijiet ta’ Booking u Ħlas · Money Club Milano",
    "conditions": [
      "Il-bookings f’Money Club Milano (Viale Achille Papa 30, 20149 Milano) jiġu kkonfermati b’ħlas online fuq nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, disponibbli wkoll Klarna, Scalapay, Affirm u Clearpay) jew bi trasferiment bankarju bla tariffa (0%) fuq WhatsApp +39 351 912 7047.",
      "Ikla servuta: ikteb il-menu li għażilt (laħam, ħut jew veġetarjan) fin-noti tal-ordni jew fuq WhatsApp. Għal allerġiji u gruppi kbar, ikteb lill-concierge fuq WhatsApp +39 351 912 7047.",
      "Il-ħinijiet tal-wasla u d-dress code għad iridu jiġu kkonfermati: nippubblikawhom hekk kif il-post jagħmilhom uffiċjali."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Kemm jiswa l-Lejlet l-Ewwel tas-Sena 2027 f’Money Club Milano?",
        "a": "Ikla servuta €150 għal kull persuna, buffet €50 għal kull persuna, dħul għall-festa €40 b’xarba waħda, u mejda għal 8 b’€600, li jintefqu kollha fuq ikel u xorb. Il-checkout online iżid is-Servizio di Conciergerie & Transaction Fees (20%); trasferiment bankarju miftiehem fuq WhatsApp +39 351 912 7047 m’għandu l-ebda tariffa."
      },
      {
        "q": "X’tinkludi l-ikla servuta ta’ Money Club?",
        "a": "Għażla bejn menu tal-laħam, tal-ħut jew veġetarjan b’antipast, żewġ platti ta’ tidwiq, platt prinċipali u deżerta, ilma u flixkun inbid għal kull erba’ persuni. F’nofsillejl hemm cotechino bl-għads (menu tal-laħam) jew l-għads tax-xorti (ħut u veġetarjan), flimkien mat-tost bl-inbid frizzanti."
      },
      {
        "q": "Min hu d-DJ tal-Lejlet l-Ewwel tas-Sena The Lights?",
        "a": "Fuq id-decks hemm Francesco Giglio, b’DJ set ta’ house u hits kbar."
      },
      {
        "q": "Fejn jinsab Money Club u fi x’ħin jibda l-lejl?",
        "a": "F’Viale Achille Papa 30, 20149 Milano, fil-World Join Center, qrib il-waqfiet M5 Portello u M1 Lotto. Il-ħinijiet tal-31 ta’ Diċembru għad iridu jiġu kkonfermati."
      },
      {
        "q": "Kif taħdem il-mejda għal 8?",
        "a": "Tiswa €600 għal kull mejda u l-ammont kollu jintuża għal ikel u xorb li tagħżel int mill-menu tal-post, għal-lejl kollu."
      }
    ],
    "menusHeading": "Menus Uffiċjali tal-Lejlet l-Ewwel tas-Sena 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Menu tal-laħam · Ikla servuta",
        "price": "€150 għal kull persuna",
        "courses": [
          {
            "course": "Antipast",
            "dish": "Torta tal-patata u l-kurrat b’fondue tal-Grana u speck iqarmeċ"
          },
          {
            "course": "L-ewwel tidwiqa",
            "dish": "Risotto bil-faqqiegħ u r-rosmarino"
          },
          {
            "course": "It-tieni tidwiqa",
            "dish": "Lasagna żgħira b’ragù abjad u provola"
          },
          {
            "course": "Platt prinċipali",
            "dish": "Għonq tal-majjal rrostut fl-inbid aħmar b’patata l-forn"
          },
          {
            "course": "Deżerta",
            "dish": "Pandoro bil-krema tal-mascarpone u laqx taċ-ċikkulata"
          },
          {
            "course": "F’nofsillejl",
            "dish": "Togħma żgħira ta’ cotechino bl-għads"
          }
        ],
        "beverages": "Ilma inkluż u flixkun inbid għal kull erba’ persuni"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Menu tal-ħut · Ikla servuta",
        "price": "€150 għal kull persuna",
        "courses": [
          {
            "course": "Antipast",
            "dish": "Insalata sħuna tal-frott tal-baħar b’patata, siċċ u bużbież bil-lumi"
          },
          {
            "course": "L-ewwel tidwiqa",
            "dish": "Risotto bil-masklu u t-tadam"
          },
          {
            "course": "It-tieni tidwiqa",
            "dish": "Paccheri b’ragù tal-merluzz, żebbuġ u kappar"
          },
          {
            "course": "Platt prinċipali",
            "dish": "Filett tal-merluzz f’qoxra ta’ ħxejjex u ċitru b’patata l-forn u karrotti"
          },
          {
            "course": "Deżerta",
            "dish": "Pandoro bil-krema tal-mascarpone u laqx taċ-ċikkulata"
          },
          {
            "course": "F’nofsillejl",
            "dish": "L-għads tax-xorti"
          }
        ],
        "beverages": "Ilma inkluż u flixkun inbid għal kull erba’ persuni"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Menu veġetarjan · Ikla servuta",
        "price": "€150 għal kull persuna",
        "courses": [
          {
            "course": "Antipast",
            "dish": "Torta tal-patata u l-kurrat b’fondue tal-ġobon magħmul bi tames veġetali u ġewż"
          },
          {
            "course": "L-ewwel tidwiqa",
            "dish": "Risotto bil-faqqiegħ u r-rosmarino"
          },
          {
            "course": "It-tieni tidwiqa",
            "dish": "Lasagna żgħira bil-qara’ aħmar, ricotta u salvja"
          },
          {
            "course": "Platt prinċipali",
            "dish": "Pulpetti tal-għads u l-ispinaċi fuq krema tal-qara’ aħmar b’patata l-forn"
          },
          {
            "course": "Deżerta",
            "dish": "Pandoro bil-krema tal-mascarpone u laqx taċ-ċikkulata"
          },
          {
            "course": "F’nofsillejl",
            "dish": "L-għads tax-xorti"
          }
        ],
        "beverages": "Ilma inkluż u flixkun inbid għal kull erba’ persuni"
      }
    ]
  },
  "pl": {
    "title": "Sylwester 2027 w Money Club Milano · The Lights, gra DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · Czwartek, 31 grudnia 2026",
    "description": "Sylwester 2027 „The Lights” w Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30 w World Join Center (M5 Portello, M1 Lotto), w czwartek 31 grudnia 2026. Za konsoletą Francesco Giglio: house i wielkie przeboje. Cztery opcje: kolacja serwowana 150 € za osobę, bufet 50 € za osobę, wejście na imprezę 40 € i stolik dla 8 osób za 600 €. O północy toast winem musującym dla wszystkich w cenie. Godziny wkrótce. Płatność online na nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, dostępne Klarna, Scalapay, Affirm i Clearpay) lub przelewem bankowym bez prowizji (0%) przez WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ set Francesco Giglio · house i wielkie przeboje",
    "dressCode": "Wkrótce",
    "priceSummary": "Kolacja serwowana 150 € · Bufet 50 € · Wejście na imprezę 40 € · Stolik dla 8 osób 600 €",
    "tiers": [
      {
        "label": "Kolacja serwowana",
        "price": "150 € za osobę",
        "details": "Do wyboru menu mięsne, rybne lub wegetariańskie. Woda w cenie i butelka wina na każde cztery osoby. O północy toast winem musującym."
      },
      {
        "label": "Bufet",
        "price": "50 € za osobę",
        "details": "Luźna, towarzyska formuła: jeden drink w cenie i kieliszek wina musującego do toastu o północy."
      },
      {
        "label": "Wejście na imprezę",
        "price": "40 € za osobę",
        "details": "Wejście na imprezę z jednym drinkiem w cenie i toastem winem musującym o północy."
      },
      {
        "label": "Stolik dla 8 osób",
        "price": "600 € za stolik",
        "details": "Wasz stolik na całą noc: całą kwotę wykorzystujecie na jedzenie i napoje wybrane z karty. O północy toast winem musującym."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Czwartek, 31 grudnia 2026 · godziny wkrótce",
      "DJ set Francesco Giglio: house i wielkie przeboje",
      "Kolacja serwowana 150 € · Bufet 50 € · Wejście 40 € · Stolik dla 8 osób 600 €",
      "Płatność online (+20%) lub przelew bankowy bez prowizji (0%) przez WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Opcje, ceny, menu i DJ na podstawie oficjalnego plakatu i cennika Money Club Milano na Sylwestra 2027 „The Lights”.",
    "scheduleHeading": "31 grudnia · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Warunki rezerwacji i płatności · Money Club Milano",
    "conditions": [
      "Rezerwacje w Money Club Milano (Viale Achille Papa 30, 20149 Milano) potwierdzamy po płatności online na nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, dostępne Klarna, Scalapay, Affirm i Clearpay) lub po przelewie bankowym bez prowizji (0%) przez WhatsApp +39 351 912 7047.",
      "Kolacja serwowana: wybrane menu (mięsne, rybne lub wegetariańskie) wpisz w uwagach do zamówienia lub podaj na WhatsAppie. W sprawie alergii i większych grup napisz do concierge na WhatsApp +39 351 912 7047.",
      "Godziny przyjazdu i dress code podamy wkrótce: opublikujemy je, gdy tylko lokal oficjalnie je potwierdzi."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Ile kosztuje Sylwester 2027 w Money Club Milano?",
        "a": "Kolacja serwowana 150 € za osobę, bufet 50 € za osobę, wejście na imprezę 40 € z jednym drinkiem, stolik dla 8 osób za 600 €, w całości do wykorzystania na jedzenie i napoje. Przy płatności online doliczana jest Servizio di Conciergerie & Transaction Fees (20%); przelew uzgodniony przez WhatsApp +39 351 912 7047 jest bez prowizji."
      },
      {
        "q": "Co obejmuje kolacja serwowana w Money Club?",
        "a": "Menu do wyboru: mięsne, rybne lub wegetariańskie, z przystawką, dwiema degustacjami, daniem głównym i deserem, do tego woda i butelka wina na każde cztery osoby. O północy cotechino z soczewicą (menu mięsne) lub soczewica na szczęście (menu rybne i wegetariańskie) oraz toast winem musującym."
      },
      {
        "q": "Kto gra na Sylwestrze The Lights?",
        "a": "Za konsoletą stanie Francesco Giglio z DJ setem pełnym house’u i wielkich przebojów."
      },
      {
        "q": "Gdzie jest Money Club i o której zaczyna się impreza?",
        "a": "Viale Achille Papa 30, 20149 Milano, w World Join Center, blisko przystanków M5 Portello i M1 Lotto. Godziny na 31 grudnia podamy wkrótce."
      },
      {
        "q": "Jak działa stolik dla 8 osób?",
        "a": "Kosztuje 600 € za stolik, a całą kwotę wykorzystujecie przez całą noc na jedzenie i napoje wybrane z karty lokalu."
      }
    ],
    "menusHeading": "Oficjalne menu sylwestrowe 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Menu mięsne · Kolacja serwowana",
        "price": "150 € za osobę",
        "courses": [
          {
            "course": "Przystawka",
            "dish": "Tarta z ziemniaków i pora z fondue z Grana i chrupiącym speckiem"
          },
          {
            "course": "Pierwsza degustacja",
            "dish": "Risotto z grzybami i rozmarynem"
          },
          {
            "course": "Druga degustacja",
            "dish": "Mała lasagne z białym ragù i provolą"
          },
          {
            "course": "Danie główne",
            "dish": "Karkówka pieczona w czerwonym winie z ziemniakami z pieca"
          },
          {
            "course": "Deser",
            "dish": "Pandoro z kremem mascarpone i wiórkami czekolady"
          },
          {
            "course": "O północy",
            "dish": "Mała porcja cotechino z soczewicą"
          }
        ],
        "beverages": "Woda w cenie i butelka wina na każde cztery osoby"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Menu rybne · Kolacja serwowana",
        "price": "150 € za osobę",
        "courses": [
          {
            "course": "Przystawka",
            "dish": "Ciepła sałatka z owoców morza z ziemniakami, mątwą i koprem włoskim z cytryną"
          },
          {
            "course": "Pierwsza degustacja",
            "dish": "Risotto z mulami i pomidorami"
          },
          {
            "course": "Druga degustacja",
            "dish": "Paccheri z ragù z dorsza, oliwkami i kaparami"
          },
          {
            "course": "Danie główne",
            "dish": "Filet z dorsza w ziołowo-cytrusowej skorupce z ziemniakami z pieca i marchewką"
          },
          {
            "course": "Deser",
            "dish": "Pandoro z kremem mascarpone i wiórkami czekolady"
          },
          {
            "course": "O północy",
            "dish": "Soczewica na szczęście"
          }
        ],
        "beverages": "Woda w cenie i butelka wina na każde cztery osoby"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Menu wegetariańskie · Kolacja serwowana",
        "price": "150 € za osobę",
        "courses": [
          {
            "course": "Przystawka",
            "dish": "Tarta z ziemniaków i pora z fondue z sera na podpuszczce roślinnej i orzechami włoskimi"
          },
          {
            "course": "Pierwsza degustacja",
            "dish": "Risotto z grzybami i rozmarynem"
          },
          {
            "course": "Druga degustacja",
            "dish": "Mała lasagne z dynią, ricottą i szałwią"
          },
          {
            "course": "Danie główne",
            "dish": "Kotleciki z soczewicy i szpinaku na kremie z dyni z ziemniakami z pieca"
          },
          {
            "course": "Deser",
            "dish": "Pandoro z kremem mascarpone i wiórkami czekolady"
          },
          {
            "course": "O północy",
            "dish": "Soczewica na szczęście"
          }
        ],
        "beverages": "Woda w cenie i butelka wina na każde cztery osoby"
      }
    ]
  },
  "ro": {
    "title": "Revelion 2027 la Money Club Milano · The Lights cu DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · Joi, 31 decembrie 2026",
    "description": "Revelion 2027 „The Lights” la Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30, în World Join Center (M5 Portello, M1 Lotto), joi, 31 decembrie 2026. La pupitru, Francesco Giglio, cu house și hituri mari. Patru variante: cină servită 150 € de persoană, bufet 50 € de persoană, intrare la petrecere 40 € și masă pentru 8 persoane la 600 €. La miezul nopții, toast cu vin spumant inclus pentru toți. Orele vor fi anunțate. Plată online pe nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, disponibile Klarna, Scalapay, Affirm și Clearpay) sau transfer bancar cu 0% comision prin WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ set Francesco Giglio · house și hituri mari",
    "dressCode": "Va fi anunțat",
    "priceSummary": "Cină servită 150 € · Bufet 50 € · Intrare la petrecere 40 € · Masă pentru 8 persoane 600 €",
    "tiers": [
      {
        "label": "Cină servită",
        "price": "150 € de persoană",
        "details": "Meniu la alegere: carne, pește sau vegetarian. Apă inclusă și o sticlă de vin la fiecare patru persoane. La miezul nopții, toast cu vin spumant."
      },
      {
        "label": "Bufet",
        "price": "50 € de persoană",
        "details": "Variantă relaxată și prietenoasă: o băutură inclusă și un pahar de vin spumant pentru toastul de la miezul nopții."
      },
      {
        "label": "Intrare la petrecere",
        "price": "40 € de persoană",
        "details": "Intrare la petrecere cu o băutură inclusă și toast cu vin spumant la miezul nopții."
      },
      {
        "label": "Masă pentru 8 persoane",
        "price": "600 € de masă",
        "details": "Masa voastră toată noaptea: întreaga sumă se folosește pe mâncare și băuturi alese din meniu. La miezul nopții, toast cu vin spumant."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Joi, 31 decembrie 2026 · orele vor fi anunțate",
      "DJ set Francesco Giglio: house și hituri mari",
      "Cină servită 150 € · Bufet 50 € · Intrare 40 € · Masă pentru 8 persoane 600 €",
      "Plată online (+20%) sau transfer bancar cu 0% comision prin WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Variantele, prețurile, meniurile și DJ-ul provin din afișul și lista de prețuri oficiale Money Club Milano pentru Revelionul 2027 „The Lights”.",
    "scheduleHeading": "31 decembrie · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Condiții de rezervare și plată · Money Club Milano",
    "conditions": [
      "Rezervările la Money Club Milano (Viale Achille Papa 30, 20149 Milano) se confirmă prin plată online pe nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, disponibile Klarna, Scalapay, Affirm și Clearpay) sau cu transfer bancar cu 0% comision, pe WhatsApp +39 351 912 7047.",
      "Cină servită: menționează meniul ales (carne, pește sau vegetarian) în notele comenzii sau pe WhatsApp. Pentru alergii și grupuri mari, scrie-i concierge-ului pe WhatsApp +39 351 912 7047.",
      "Orele de sosire și dress code-ul vor fi anunțate: le publicăm imediat ce localul le face oficiale."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Cât costă Revelionul 2027 la Money Club Milano?",
        "a": "Cină servită 150 € de persoană, bufet 50 € de persoană, intrare la petrecere 40 € cu o băutură, masă pentru 8 persoane 600 €, cu toată suma folosită pe mâncare și băuturi. La plata online se adaugă Servizio di Conciergerie & Transaction Fees (20%); transferul bancar stabilit pe WhatsApp +39 351 912 7047 nu are comision."
      },
      {
        "q": "Ce include cina servită de la Money Club?",
        "a": "Un meniu la alegere, cu carne, pește sau vegetarian, cu antreu, două preparate de degustare, fel principal și desert, apă și o sticlă de vin la fiecare patru persoane. La miezul nopții, cotechino cu linte (meniul cu carne) sau linte norocoasă (pește și vegetarian), plus toastul cu vin spumant."
      },
      {
        "q": "Cine mixează la Revelionul The Lights?",
        "a": "La pupitru e Francesco Giglio, cu un DJ set de house și hituri mari."
      },
      {
        "q": "Unde este Money Club și la ce oră începe seara?",
        "a": "Pe Viale Achille Papa 30, 20149 Milano, în World Join Center, aproape de stațiile M5 Portello și M1 Lotto. Orele din 31 decembrie vor fi anunțate."
      },
      {
        "q": "Cum funcționează masa pentru 8 persoane?",
        "a": "Costă 600 € de masă, iar întreaga sumă se folosește toată noaptea pe mâncare și băuturi alese din meniul localului."
      }
    ],
    "menusHeading": "Meniurile oficiale de Revelion 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Meniu cu carne · Cină servită",
        "price": "150 € de persoană",
        "courses": [
          {
            "course": "Antreu",
            "dish": "Tartă de cartofi și praz cu fondue de Grana și speck crocant"
          },
          {
            "course": "Prima degustare",
            "dish": "Risotto cu ciuperci și rozmarin"
          },
          {
            "course": "A doua degustare",
            "dish": "Lasagna mică cu ragù alb și provola"
          },
          {
            "course": "Fel principal",
            "dish": "Ceafă de porc friptă în vin roșu, cu cartofi la cuptor"
          },
          {
            "course": "Desert",
            "dish": "Pandoro cu cremă de mascarpone și fulgi de ciocolată"
          },
          {
            "course": "La miezul nopții",
            "dish": "O mică degustare de cotechino cu linte"
          }
        ],
        "beverages": "Apă inclusă și o sticlă de vin la fiecare patru persoane"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Meniu cu pește · Cină servită",
        "price": "150 € de persoană",
        "courses": [
          {
            "course": "Antreu",
            "dish": "Salată caldă de fructe de mare cu cartofi, sepie și fenicul cu lămâie"
          },
          {
            "course": "Prima degustare",
            "dish": "Risotto cu midii și roșii"
          },
          {
            "course": "A doua degustare",
            "dish": "Paccheri cu ragù de cod, măsline și capere"
          },
          {
            "course": "Fel principal",
            "dish": "File de cod în crustă de ierburi și citrice, cu cartofi la cuptor și morcovi"
          },
          {
            "course": "Desert",
            "dish": "Pandoro cu cremă de mascarpone și fulgi de ciocolată"
          },
          {
            "course": "La miezul nopții",
            "dish": "Linte norocoasă"
          }
        ],
        "beverages": "Apă inclusă și o sticlă de vin la fiecare patru persoane"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Meniu vegetarian · Cină servită",
        "price": "150 € de persoană",
        "courses": [
          {
            "course": "Antreu",
            "dish": "Tartă de cartofi și praz cu fondue de brânză cu cheag vegetal și nuci"
          },
          {
            "course": "Prima degustare",
            "dish": "Risotto cu ciuperci și rozmarin"
          },
          {
            "course": "A doua degustare",
            "dish": "Lasagna mică cu dovleac, ricotta și salvie"
          },
          {
            "course": "Fel principal",
            "dish": "Chifteluțe de linte și spanac pe cremă de dovleac, cu cartofi la cuptor"
          },
          {
            "course": "Desert",
            "dish": "Pandoro cu cremă de mascarpone și fulgi de ciocolată"
          },
          {
            "course": "La miezul nopții",
            "dish": "Linte norocoasă"
          }
        ],
        "beverages": "Apă inclusă și o sticlă de vin la fiecare patru persoane"
      }
    ]
  },
  "sk": {
    "title": "Silvester 2027 v Money Club Milano · The Lights, hrá DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · Štvrtok 31. decembra 2026",
    "description": "Silvester 2027 „The Lights“ v Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30 vo World Join Center (M5 Portello, M1 Lotto), štvrtok 31. decembra 2026. Za pultom Francesco Giglio s house hudbou a veľkými hitmi. Štyri možnosti: servírovaná večera 150 € na osobu, bufet 50 € na osobu, vstup na párty 40 € a stôl pre 8 osôb za 600 €. O polnoci prípitok šumivým vínom pre všetkých v cene. Časy upresníme. Platba online na nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, k dispozícii Klarna, Scalapay, Affirm a Clearpay) alebo bankovým prevodom s 0% poplatkom cez WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ set Francesco Giglio · house a veľké hity",
    "dressCode": "Upresníme",
    "priceSummary": "Servírovaná večera 150 € · Bufet 50 € · Vstup na párty 40 € · Stôl pre 8 osôb 600 €",
    "tiers": [
      {
        "label": "Servírovaná večera",
        "price": "150 € na osobu",
        "details": "Na výber mäsové, rybie alebo vegetariánske menu. Voda v cene a fľaša vína na každé štyri osoby. O polnoci prípitok šumivým vínom."
      },
      {
        "label": "Bufet",
        "price": "50 € na osobu",
        "details": "Uvoľnená, spoločenská možnosť: jeden drink v cene a pohár šumivého vína na polnočný prípitok."
      },
      {
        "label": "Vstup na párty",
        "price": "40 € na osobu",
        "details": "Vstup na párty s jedným drinkom v cene a prípitkom šumivým vínom o polnoci."
      },
      {
        "label": "Stôl pre 8 osôb",
        "price": "600 € za stôl",
        "details": "Váš stôl na celú noc: celú sumu miniete na jedlo a nápoje podľa vlastného výberu z menu. O polnoci prípitok šumivým vínom."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Štvrtok 31. decembra 2026 · časy upresníme",
      "DJ set Francesco Giglio: house a veľké hity",
      "Servírovaná večera 150 € · Bufet 50 € · Vstup 40 € · Stôl pre 8 osôb 600 €",
      "Platba online (+20%) alebo bankový prevod s 0% poplatkom cez WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Možnosti, ceny, menu a DJ podľa oficiálneho plagátu a cenníka Money Club Milano na Silvester 2027 „The Lights“.",
    "scheduleHeading": "31. decembra · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Podmienky rezervácie a platby · Money Club Milano",
    "conditions": [
      "Rezervácie v Money Club Milano (Viale Achille Papa 30, 20149 Milano) potvrdzujeme po platbe online na nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, k dispozícii Klarna, Scalapay, Affirm a Clearpay) alebo po bankovom prevode s 0% poplatkom cez WhatsApp +39 351 912 7047.",
      "Servírovaná večera: zvolené menu (mäsové, rybie alebo vegetariánske) uveďte v poznámke k objednávke alebo na WhatsApp. Pri alergiách a väčších skupinách napíšte conciergeovi na WhatsApp +39 351 912 7047.",
      "Časy príchodu a dress code ešte upresníme: zverejníme ich hneď, ako ich podnik oficiálne potvrdí."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Koľko stojí Silvester 2027 v Money Club Milano?",
        "a": "Servírovaná večera 150 € na osobu, bufet 50 € na osobu, vstup na párty 40 € s jedným drinkom a stôl pre 8 osôb za 600 €, pričom celá suma ide na jedlo a nápoje. Pri platbe online sa pripočítava Servizio di Conciergerie & Transaction Fees (20%); bankový prevod dohodnutý cez WhatsApp +39 351 912 7047 je bez poplatku."
      },
      {
        "q": "Čo zahŕňa servírovaná večera v Money Club?",
        "a": "Na výber mäsové, rybie alebo vegetariánske menu s predjedlom, dvoma ochutnávkami, hlavným jedlom a dezertom, voda a fľaša vína na každé štyri osoby. O polnoci cotechino so šošovicou (mäsové menu) alebo šošovica pre šťastie (rybie a vegetariánske menu), k tomu prípitok šumivým vínom."
      },
      {
        "q": "Kto hrá na Silvestri The Lights?",
        "a": "Za pultom bude Francesco Giglio s DJ setom plným house hudby a veľkých hitov."
      },
      {
        "q": "Kde je Money Club a kedy sa večer začína?",
        "a": "Viale Achille Papa 30, 20149 Milano, vo World Join Center, blízko zastávok M5 Portello a M1 Lotto. Časy na 31. decembra ešte upresníme."
      },
      {
        "q": "Ako funguje stôl pre 8 osôb?",
        "a": "Stojí 600 € za stôl a celú sumu môžete počas celej noci minúť na jedlo a nápoje podľa vlastného výberu z menu podniku."
      }
    ],
    "menusHeading": "Oficiálne silvestrovské menu 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Mäsové menu · Servírovaná večera",
        "price": "150 € na osobu",
        "courses": [
          {
            "course": "Predjedlo",
            "dish": "Zemiakovo-pórový koláčik s fondue z Grana a chrumkavým speckom"
          },
          {
            "course": "Prvá ochutnávka",
            "dish": "Risotto s hubami a rozmarínom"
          },
          {
            "course": "Druhá ochutnávka",
            "dish": "Malé lasagne s bielym ragù a provolou"
          },
          {
            "course": "Hlavné jedlo",
            "dish": "Bravčová krkovička pečená na červenom víne s pečenými zemiakmi"
          },
          {
            "course": "Dezert",
            "dish": "Pandoro s mascarpone krémom a čokoládovými hoblinami"
          },
          {
            "course": "O polnoci",
            "dish": "Malá ochutnávka: cotechino so šošovicou"
          }
        ],
        "beverages": "Voda v cene a fľaša vína na každé štyri osoby"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Rybie menu · Servírovaná večera",
        "price": "150 € na osobu",
        "courses": [
          {
            "course": "Predjedlo",
            "dish": "Teplý šalát z morských plodov so zemiakmi, sépiou a feniklom s citrónom"
          },
          {
            "course": "Prvá ochutnávka",
            "dish": "Risotto s mušľami a paradajkami"
          },
          {
            "course": "Druhá ochutnávka",
            "dish": "Paccheri s ragù z tresky, olivami a kaparami"
          },
          {
            "course": "Hlavné jedlo",
            "dish": "Filé z tresky v bylinkovo-citrusovej kôrke s pečenými zemiakmi a mrkvou"
          },
          {
            "course": "Dezert",
            "dish": "Pandoro s mascarpone krémom a čokoládovými hoblinami"
          },
          {
            "course": "O polnoci",
            "dish": "Šošovica pre šťastie"
          }
        ],
        "beverages": "Voda v cene a fľaša vína na každé štyri osoby"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Vegetariánske menu · Servírovaná večera",
        "price": "150 € na osobu",
        "courses": [
          {
            "course": "Predjedlo",
            "dish": "Zemiakovo-pórový koláčik s fondue zo syra s rastlinným syridlom a vlašskými orechmi"
          },
          {
            "course": "Prvá ochutnávka",
            "dish": "Risotto s hubami a rozmarínom"
          },
          {
            "course": "Druhá ochutnávka",
            "dish": "Malé lasagne s tekvicou, ricottou a šalviou"
          },
          {
            "course": "Hlavné jedlo",
            "dish": "Šošovicovo-špenátové fašírky na tekvicovom kréme s pečenými zemiakmi"
          },
          {
            "course": "Dezert",
            "dish": "Pandoro s mascarpone krémom a čokoládovými hoblinami"
          },
          {
            "course": "O polnoci",
            "dish": "Šošovica pre šťastie"
          }
        ],
        "beverages": "Voda v cene a fľaša vína na každé štyri osoby"
      }
    ]
  },
  "sl": {
    "title": "Silvestrovo 2027 v Money Club Milano · The Lights, DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · četrtek, 31. december 2026",
    "description": "Silvestrovo 2027 „The Lights“ v lokalu Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30, v kompleksu World Join Center (M5 Portello, M1 Lotto), v četrtek, 31. decembra 2026. Za mešalno mizo bo Francesco Giglio s house glasbo in velikimi uspešnicami. Štiri možnosti: servirana večerja 150 € na osebo, bife 50 € na osebo, vstop na zabavo 40 € in miza za 8 oseb 600 €. Opolnoči je za vse vključena zdravica s penino. Urnik še ni potrjen. Plačilo na spletu na nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, na voljo Klarna, Scalapay, Affirm in Clearpay) ali bančno nakazilo z 0% provizije prek WhatsAppa +39 351 912 7047.",
    "musicAndFormat": "DJ set: Francesco Giglio · house in velike uspešnice",
    "dressCode": "Še ni potrjen",
    "priceSummary": "Servirana večerja 150 € · Bife 50 € · Vstop na zabavo 40 € · Miza za 8 oseb 600 €",
    "tiers": [
      {
        "label": "Servirana večerja",
        "price": "150 € na osebo",
        "details": "Izbira med mesnim, ribjim in vegetarijanskim menijem. Voda je vključena, na vsake štiri goste pa steklenica vina. Opolnoči zdravica s penino."
      },
      {
        "label": "Bife",
        "price": "50 € na osebo",
        "details": "Sproščena, družabna možnost: ena pijača je vključena, opolnoči pa kozarec penine za zdravico."
      },
      {
        "label": "Vstop na zabavo",
        "price": "40 € na osebo",
        "details": "Vstop na zabavo z eno vključeno pijačo in zdravico s penino opolnoči."
      },
      {
        "label": "Miza za 8 oseb",
        "price": "600 € na mizo",
        "details": "Vaša miza za vso noč: celoten znesek porabite za jedi in pijače po izbiri z menija. Opolnoči zdravica s penino."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Četrtek, 31. december 2026 · urnik še ni potrjen",
      "DJ set: Francesco Giglio, house in velike uspešnice",
      "Servirana večerja 150 € · Bife 50 € · Vstop 40 € · Miza za 8 oseb 600 €",
      "Spletno plačilo (+20%) ali bančno nakazilo z 0% provizije prek WhatsAppa +39 351 912 7047"
    ],
    "sourceBasis": "Možnosti, cene, meniji in DJ so povzeti po uradnem plakatu in ceniku kluba Money Club Milano za silvestrovo 2027 „The Lights“.",
    "scheduleHeading": "31. december · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Rezervacija in plačilo · Money Club Milano",
    "conditions": [
      "Rezervacije v klubu Money Club Milano (Viale Achille Papa 30, 20149 Milano) potrdite s spletnim plačilom na nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, na voljo Klarna, Scalapay, Affirm in Clearpay) ali z bančnim nakazilom z 0% provizije prek WhatsAppa +39 351 912 7047.",
      "Servirana večerja: izbrani meni (mesni, ribji ali vegetarijanski) navedite v opombah k naročilu ali na WhatsAppu. Glede alergij in večjih omizij pišite concierge službi na WhatsApp +39 351 912 7047.",
      "Čas prihoda in dress code še nista potrjena: objavimo ju takoj, ko ju lokal uradno sporoči."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Koliko stane silvestrovo 2027 v Money Club Milano?",
        "a": "Servirana večerja 150 € na osebo, bife 50 € na osebo, vstop na zabavo 40 € z eno pijačo in miza za 8 oseb 600 €, ki jih v celoti porabite za jedi in pijače. Pri spletnem plačilu se doda Servizio di Conciergerie & Transaction Fees (20%), z bančnim nakazilom prek WhatsAppa +39 351 912 7047 pa ni nobene provizije."
      },
      {
        "q": "Kaj vključuje servirana večerja v Money Clubu?",
        "a": "Izbiro med mesnim, ribjim in vegetarijanskim menijem s predjedjo, dvema pokušinama, glavno jedjo in sladico, vodo ter steklenico vina na vsake štiri goste. Opolnoči sledita cotechino z lečo (mesni meni) ali leča za srečo (ribji in vegetarijanski), pa tudi zdravica s penino."
      },
      {
        "q": "Kdo bo igral na silvestrovanju The Lights?",
        "a": "Za mešalno mizo bo Francesco Giglio z DJ setom, v katerem se prepletata house in velike uspešnice."
      },
      {
        "q": "Kje je Money Club in kdaj se zabava začne?",
        "a": "Na naslovu Viale Achille Papa 30, 20149 Milano, v kompleksu World Join Center, blizu postaj M5 Portello in M1 Lotto. Urnik za 31. december še ni potrjen."
      },
      {
        "q": "Kako deluje miza za 8 oseb?",
        "a": "Stane 600 € na mizo, celoten znesek pa vso noč porabljate za jedi in pijače po izbiri z menija lokala."
      }
    ],
    "menusHeading": "Uradni meniji za silvestrovo 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Mesni meni · Servirana večerja",
        "price": "150 € na osebo",
        "courses": [
          {
            "course": "Predjed",
            "dish": "Krompirjeva pita s porom, fondijem iz sira Grana in hrustljavim speckom"
          },
          {
            "course": "Prva pokušina",
            "dish": "Rižota z gobami in rožmarinom"
          },
          {
            "course": "Druga pokušina",
            "dish": "Mala lazanja z belim ragujem in sirom provola"
          },
          {
            "course": "Glavna jed",
            "dish": "Pečena svinjska vratovina v rdečem vinu s pečenim krompirjem"
          },
          {
            "course": "Sladica",
            "dish": "Pandoro s kremo iz mascarponeja in čokoladnimi ostružki"
          },
          {
            "course": "Opolnoči",
            "dish": "Majhna pokušina cotechina z lečo"
          }
        ],
        "beverages": "Voda je vključena, na vsake štiri goste pa steklenica vina"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Ribji meni · Servirana večerja",
        "price": "150 € na osebo",
        "courses": [
          {
            "course": "Predjed",
            "dish": "Topla morska solata s krompirjem, sipo in koromačem z limono"
          },
          {
            "course": "Prva pokušina",
            "dish": "Rižota z dagnjami in paradižnikom"
          },
          {
            "course": "Druga pokušina",
            "dish": "Paccheri z ragujem iz trske, olivami in kaprami"
          },
          {
            "course": "Glavna jed",
            "dish": "File trske v skorjici iz zelišč in citrusov s pečenim krompirjem in korenjem"
          },
          {
            "course": "Sladica",
            "dish": "Pandoro s kremo iz mascarponeja in čokoladnimi ostružki"
          },
          {
            "course": "Opolnoči",
            "dish": "Leča za srečo"
          }
        ],
        "beverages": "Voda je vključena, na vsake štiri goste pa steklenica vina"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Vegetarijanski meni · Servirana večerja",
        "price": "150 € na osebo",
        "courses": [
          {
            "course": "Predjed",
            "dish": "Krompirjeva pita s porom, fondijem iz sira z rastlinskim sirilom in orehi"
          },
          {
            "course": "Prva pokušina",
            "dish": "Rižota z gobami in rožmarinom"
          },
          {
            "course": "Druga pokušina",
            "dish": "Mala lazanja z bučo, ricotto in žajbljem"
          },
          {
            "course": "Glavna jed",
            "dish": "Polpeti iz leče in špinače na bučni kremi s pečenim krompirjem"
          },
          {
            "course": "Sladica",
            "dish": "Pandoro s kremo iz mascarponeja in čokoladnimi ostružki"
          },
          {
            "course": "Opolnoči",
            "dish": "Leča za srečo"
          }
        ],
        "beverages": "Voda je vključena, na vsake štiri goste pa steklenica vina"
      }
    ]
  },
  "sv": {
    "title": "Nyårsafton 2027 på Money Club Milano · The Lights med DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · torsdag 31 december 2026",
    "description": "Nyårsafton 2027 ”The Lights” på Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30 i World Join Center (M5 Portello, M1 Lotto), torsdag 31 december 2026. Francesco Giglio står bakom DJ-båset med house och stora hits. Fyra alternativ: serverad middag 150 € per person, buffé 50 € per person, entré till festen 40 € och bord för 8 personer 600 €. Ett skumpaglas för nyårsskålen vid midnatt ingår för alla. Tiderna bekräftas senare. Betala online på nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, med Klarna, Scalapay, Affirm och Clearpay) eller med avgiftsfri (0%) banköverföring på WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ-set med Francesco Giglio · house och stora hits",
    "dressCode": "Bekräftas senare",
    "priceSummary": "Serverad middag 150 € · Buffé 50 € · Entré till festen 40 € · Bord för 8 personer 600 €",
    "tiers": [
      {
        "label": "Serverad middag",
        "price": "150 € per person",
        "details": "Välj mellan kött-, fisk- och vegetarisk meny. Vatten ingår, liksom en flaska vin per fyra gäster. Skål i mousserande vin vid midnatt."
      },
      {
        "label": "Buffé",
        "price": "50 € per person",
        "details": "Ett avslappnat och socialt alternativ: en drink ingår, och ett glas mousserande vin till midnattsskålen."
      },
      {
        "label": "Entré till festen",
        "price": "40 € per person",
        "details": "Entré till festen med en drink och skål i mousserande vin vid midnatt."
      },
      {
        "label": "Bord för 8 personer",
        "price": "600 € per bord",
        "details": "Ert eget bord hela natten: hela beloppet används till mat och dryck som ni väljer från menyn. Skål i mousserande vin vid midnatt."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Torsdag 31 december 2026 · tiderna bekräftas senare",
      "DJ-set med Francesco Giglio: house och stora hits",
      "Serverad middag 150 € · Buffé 50 € · Entré 40 € · Bord för 8 personer 600 €",
      "Onlinebetalning (+20%) eller avgiftsfri (0%) banköverföring på WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Alternativ, priser, menyer och DJ enligt Money Club Milanos officiella affisch och prislista för nyårsafton 2027 ”The Lights”.",
    "scheduleHeading": "31 december · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Bokning och betalning · Money Club Milano",
    "conditions": [
      "Bokningar på Money Club Milano (Viale Achille Papa 30, 20149 Milano) bekräftas via onlinebetalning på nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, med Klarna, Scalapay, Affirm och Clearpay) eller avgiftsfri (0%) banköverföring på WhatsApp +39 351 912 7047.",
      "Serverad middag: ange vilken meny ni valt (kött, fisk eller vegetarisk) i orderns kommentarsfält eller på WhatsApp. Vid allergier och större sällskap, skriv till conciergen på WhatsApp +39 351 912 7047.",
      "Ankomsttider och klädkod bekräftas senare: vi publicerar dem så snart klubben gör dem officiella."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Vad kostar nyårsafton 2027 på Money Club Milano?",
        "a": "Serverad middag 150 € per person, buffé 50 € per person, entré till festen 40 € med en drink och bord för 8 personer 600 €, som i sin helhet går till mat och dryck. Vid onlinebetalning tillkommer Servizio di Conciergerie & Transaction Fees (20%); banköverföring via WhatsApp +39 351 912 7047 är helt avgiftsfri."
      },
      {
        "q": "Vad ingår i Money Clubs serverade middag?",
        "a": "En valfri kött-, fisk- eller vegetarisk meny med förrätt, två smakrätter, varmrätt och dessert, vatten och en flaska vin per fyra gäster. Vid midnatt serveras cotechino med linser (köttmenyn) eller lyckolinser (fisk- och vegetariska menyn), och så skålar vi i mousserande vin."
      },
      {
        "q": "Vem spelar på nyårsfesten The Lights?",
        "a": "Francesco Giglio står bakom DJ-båset med ett set av house och stora hits."
      },
      {
        "q": "Var ligger Money Club och när börjar kvällen?",
        "a": "På Viale Achille Papa 30, 20149 Milano, i World Join Center, nära stationerna M5 Portello och M1 Lotto. Tiderna för 31 december bekräftas senare."
      },
      {
        "q": "Hur fungerar bordet för 8 personer?",
        "a": "Det kostar 600 € per bord, och hela beloppet används till mat och dryck som ni väljer från klubbens meny, hela natten."
      }
    ],
    "menusHeading": "Officiella menyer för nyårsafton 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Köttmeny · Serverad middag",
        "price": "150 € per person",
        "courses": [
          {
            "course": "Förrätt",
            "dish": "Potatis- och purjolökspaj med Grana-fondue och krispig speck"
          },
          {
            "course": "Första smakrätt",
            "dish": "Svamprisotto med rosmarin"
          },
          {
            "course": "Andra smakrätt",
            "dish": "Liten lasagne med vit ragù och provola"
          },
          {
            "course": "Varmrätt",
            "dish": "Ugnsstekt fläskkarré i rödvin med ugnsrostad potatis"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro med mascarponekräm och chokladflingor"
          },
          {
            "course": "Vid midnatt",
            "dish": "En liten smakbit cotechino med linser"
          }
        ],
        "beverages": "Vatten ingår, liksom en flaska vin per fyra gäster"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Fiskmeny · Serverad middag",
        "price": "150 € per person",
        "courses": [
          {
            "course": "Förrätt",
            "dish": "Ljummen skaldjurssallad med potatis, sepia och fänkål med citron"
          },
          {
            "course": "Första smakrätt",
            "dish": "Risotto med musslor och tomat"
          },
          {
            "course": "Andra smakrätt",
            "dish": "Paccheri med torskragù, oliver och kapris"
          },
          {
            "course": "Varmrätt",
            "dish": "Torskfilé med ört- och citrustäcke, ugnsrostad potatis och morötter"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro med mascarponekräm och chokladflingor"
          },
          {
            "course": "Vid midnatt",
            "dish": "Lyckolinser"
          }
        ],
        "beverages": "Vatten ingår, liksom en flaska vin per fyra gäster"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Vegetarisk meny · Serverad middag",
        "price": "150 € per person",
        "courses": [
          {
            "course": "Förrätt",
            "dish": "Potatis- och purjolökspaj med fondue på ost gjord med vegetabiliskt löpe, och valnötter"
          },
          {
            "course": "Första smakrätt",
            "dish": "Svamprisotto med rosmarin"
          },
          {
            "course": "Andra smakrätt",
            "dish": "Liten lasagne med pumpa, ricotta och salvia"
          },
          {
            "course": "Varmrätt",
            "dish": "Lins- och spenatbullar på pumpakräm med ugnsrostad potatis"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro med mascarponekräm och chokladflingor"
          },
          {
            "course": "Vid midnatt",
            "dish": "Lyckolinser"
          }
        ],
        "beverages": "Vatten ingår, liksom en flaska vin per fyra gäster"
      }
    ]
  },
  "no": {
    "title": "Nyttårsaften 2027 på Money Club Milano · The Lights med DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · torsdag 31. desember 2026",
    "description": "Nyttårsaften 2027 «The Lights» på Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30 i World Join Center (M5 Portello, M1 Lotto), torsdag 31. desember 2026. Francesco Giglio står bak platespillerne med house og store hits. Fire alternativer: servert middag 150 € per person, buffet 50 € per person, inngang til festen 40 € og bord for 8 personer 600 €. En skål i musserende vin ved midnatt er inkludert for alle. Tidspunktene bekreftes senere. Betal på nett på nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, med Klarna, Scalapay, Affirm og Clearpay) eller med 0% bankoverføring på WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ-sett med Francesco Giglio · house og store hits",
    "dressCode": "Bekreftes senere",
    "priceSummary": "Servert middag 150 € · Buffet 50 € · Inngang til festen 40 € · Bord for 8 personer 600 €",
    "tiers": [
      {
        "label": "Servert middag",
        "price": "150 € per person",
        "details": "Velg mellom kjøtt-, fiske- og vegetarmeny. Vann er inkludert, og en flaske vin per fire gjester. Skål i musserende vin ved midnatt."
      },
      {
        "label": "Buffet",
        "price": "50 € per person",
        "details": "Et uformelt og sosialt alternativ: én drink er inkludert, pluss et glass musserende vin til midnattsskålen."
      },
      {
        "label": "Inngang til festen",
        "price": "40 € per person",
        "details": "Inngang til festen med én drink inkludert og skål i musserende vin ved midnatt."
      },
      {
        "label": "Bord for 8 personer",
        "price": "600 € per bord",
        "details": "Deres eget bord hele natten: hele beløpet brukes på mat og drikke dere velger fra menyen. Skål i musserende vin ved midnatt."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Torsdag 31. desember 2026 · tidspunktene bekreftes senere",
      "DJ-sett med Francesco Giglio: house og store hits",
      "Servert middag 150 € · Buffet 50 € · Inngang 40 € · Bord for 8 personer 600 €",
      "Nettbetaling (+20%) eller 0% bankoverføring på WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Alternativer, priser, menyer og DJ hentet fra Money Club Milanos offisielle plakat og prisliste for nyttårsaften 2027 «The Lights».",
    "scheduleHeading": "31. desember · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Reservasjon og betaling · Money Club Milano",
    "conditions": [
      "Reservasjoner på Money Club Milano (Viale Achille Papa 30, 20149 Milano) bekreftes via nettbetaling på nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, med Klarna, Scalapay, Affirm og Clearpay) eller 0% bankoverføring på WhatsApp +39 351 912 7047.",
      "Servert middag: oppgi valgt meny (kjøtt, fisk eller vegetar) i kommentarfeltet på bestillingen eller på WhatsApp. Ved allergier og større selskap, skriv til concierge på WhatsApp +39 351 912 7047.",
      "Ankomsttid og antrekk bekreftes senere: vi publiserer dem så snart utestedet gjør dem offisielle."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Hva koster nyttårsaften 2027 på Money Club Milano?",
        "a": "Servert middag 150 € per person, buffet 50 € per person, inngang til festen 40 € med én drink og bord for 8 personer 600 €, som i sin helhet går til mat og drikke. Ved nettbetaling kommer Servizio di Conciergerie & Transaction Fees (20%) i tillegg; bankoverføring via WhatsApp +39 351 912 7047 er helt uten gebyr."
      },
      {
        "q": "Hva er inkludert i den serverte middagen på Money Club?",
        "a": "Valgfri kjøtt-, fiske- eller vegetarmeny med forrett, to smaksretter, hovedrett og dessert, vann og en flaske vin per fire gjester. Ved midnatt serveres cotechino med linser (kjøttmeny) eller lykkelinser (fiske- og vegetarmeny), i tillegg til skålen i musserende vin."
      },
      {
        "q": "Hvem spiller på nyttårsfesten The Lights?",
        "a": "Francesco Giglio står bak platespillerne med et DJ-sett av house og store hits."
      },
      {
        "q": "Hvor ligger Money Club, og når starter kvelden?",
        "a": "I Viale Achille Papa 30, 20149 Milano, i World Join Center, like ved stasjonene M5 Portello og M1 Lotto. Tidspunktene for 31. desember bekreftes senere."
      },
      {
        "q": "Hvordan fungerer bordet for 8 personer?",
        "a": "Det koster 600 € per bord, og hele beløpet brukes på mat og drikke dere velger fra utestedets meny, hele natten."
      }
    ],
    "menusHeading": "Offisielle menyer for nyttårsaften 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Kjøttmeny · Servert middag",
        "price": "150 € per person",
        "courses": [
          {
            "course": "Forrett",
            "dish": "Potet- og purreterte med Grana-fondue og sprø speck"
          },
          {
            "course": "Første smaksrett",
            "dish": "Risotto med sopp og rosmarin"
          },
          {
            "course": "Andre smaksrett",
            "dish": "Liten lasagne med hvit ragù og provola"
          },
          {
            "course": "Hovedrett",
            "dish": "Ovnsstekt svinenakke i rødvin med ovnsbakte poteter"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro med mascarponekrem og sjokoladeflak"
          },
          {
            "course": "Ved midnatt",
            "dish": "En liten smak av cotechino med linser"
          }
        ],
        "beverages": "Vann er inkludert, og en flaske vin per fire gjester"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Fiskemeny · Servert middag",
        "price": "150 € per person",
        "courses": [
          {
            "course": "Forrett",
            "dish": "Lun sjømatsalat med poteter, blekksprut og fennikel med sitron"
          },
          {
            "course": "Første smaksrett",
            "dish": "Risotto med blåskjell og tomat"
          },
          {
            "course": "Andre smaksrett",
            "dish": "Paccheri med torskeragù, oliven og kapers"
          },
          {
            "course": "Hovedrett",
            "dish": "Torskefilet med urte- og sitrusskorpe, ovnsbakte poteter og gulrøtter"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro med mascarponekrem og sjokoladeflak"
          },
          {
            "course": "Ved midnatt",
            "dish": "Lykkelinser"
          }
        ],
        "beverages": "Vann er inkludert, og en flaske vin per fire gjester"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Vegetarmeny · Servert middag",
        "price": "150 € per person",
        "courses": [
          {
            "course": "Forrett",
            "dish": "Potet- og purreterte med fondue av ost laget med vegetabilsk løpe, og valnøtter"
          },
          {
            "course": "Første smaksrett",
            "dish": "Risotto med sopp og rosmarin"
          },
          {
            "course": "Andre smaksrett",
            "dish": "Liten lasagne med gresskar, ricotta og salvie"
          },
          {
            "course": "Hovedrett",
            "dish": "Linse- og spinatkaker på gresskarkrem med ovnsbakte poteter"
          },
          {
            "course": "Dessert",
            "dish": "Pandoro med mascarponekrem og sjokoladeflak"
          },
          {
            "course": "Ved midnatt",
            "dish": "Lykkelinser"
          }
        ],
        "beverages": "Vann er inkludert, og en flaske vin per fire gjester"
      }
    ]
  },
  "is": {
    "title": "Gamlárskvöld 2027 á Money Club Milano · The Lights með DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · fimmtudagur 31. desember 2026",
    "description": "Gamlárskvöld 2027 „The Lights“ á Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30 í World Join Center (M5 Portello, M1 Lotto), fimmtudaginn 31. desember 2026. Francesco Giglio stendur við plötuspilarana með house-tónlist og stærstu smellina. Fjórir valkostir: kvöldverður með borðþjónustu 150 € á mann, hlaðborð 50 € á mann, aðgangur að veislunni 40 € og borð fyrir 8 á 600 €. Skál í freyðivíni á miðnætti er innifalin fyrir alla. Tímasetningar verða staðfestar síðar. Greiddu á netinu á nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, með Klarna, Scalapay, Affirm og Clearpay) eða með 0% millifærslu á WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ-sett með Francesco Giglio · house og stærstu smellirnir",
    "dressCode": "Verður staðfest síðar",
    "priceSummary": "Kvöldverður með borðþjónustu 150 € · Hlaðborð 50 € · Aðgangur að veislunni 40 € · Borð fyrir 8 á 600 €",
    "tiers": [
      {
        "label": "Kvöldverður með borðþjónustu",
        "price": "150 € á mann",
        "details": "Val um kjöt-, fisk- eða grænmetismatseðil. Vatn er innifalið og ein vínflaska fyrir hverja fjóra gesti. Skál í freyðivíni á miðnætti."
      },
      {
        "label": "Hlaðborð",
        "price": "50 € á mann",
        "details": "Afslappaður og félagslegur kostur: einn drykkur innifalinn og glas af freyðivíni fyrir miðnæturskálina."
      },
      {
        "label": "Aðgangur að veislunni",
        "price": "40 € á mann",
        "details": "Aðgangur að veislunni með einum drykk og skál í freyðivíni á miðnætti."
      },
      {
        "label": "Borð fyrir 8",
        "price": "600 € á borð",
        "details": "Ykkar eigið borð alla nóttina: öll upphæðin fer í mat og drykk að eigin vali af matseðlinum. Skál í freyðivíni á miðnætti."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Fimmtudagur 31. desember 2026 · tímasetningar verða staðfestar síðar",
      "DJ-sett með Francesco Giglio: house og stærstu smellirnir",
      "Kvöldverður 150 € · Hlaðborð 50 € · Aðgangur 40 € · Borð fyrir 8 á 600 €",
      "Netgreiðsla (+20%) eða 0% millifærsla á WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Valkostir, verð, matseðlar og DJ samkvæmt opinberu veggspjaldi og verðskrá Money Club Milano fyrir gamlárskvöld 2027 „The Lights“.",
    "scheduleHeading": "31. desember · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Bókun og greiðsla · Money Club Milano",
    "conditions": [
      "Bókanir á Money Club Milano (Viale Achille Papa 30, 20149 Milano) staðfestast með netgreiðslu á nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, með Klarna, Scalapay, Affirm og Clearpay) eða 0% millifærslu á WhatsApp +39 351 912 7047.",
      "Kvöldverður með borðþjónustu: tilgreindu valinn matseðil (kjöt, fiskur eða grænmeti) í athugasemd með pöntuninni eða á WhatsApp. Vegna ofnæmis og stærri hópa skaltu skrifa til concierge á WhatsApp +39 351 912 7047.",
      "Komutímar og klæðaburður verða staðfestir síðar: við birtum þá um leið og staðurinn gefur þá út."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Hvað kostar gamlárskvöld 2027 á Money Club Milano?",
        "a": "Kvöldverður með borðþjónustu 150 € á mann, hlaðborð 50 € á mann, aðgangur að veislunni 40 € með einum drykk og borð fyrir 8 á 600 €, sem öll fara í mat og drykk. Við netgreiðslu bætist við Servizio di Conciergerie & Transaction Fees (20%); millifærsla í gegnum WhatsApp +39 351 912 7047 er án gjalds."
      },
      {
        "q": "Hvað er innifalið í kvöldverðinum á Money Club?",
        "a": "Val um kjöt-, fisk- eða grænmetismatseðil með forrétti, tveimur smakkréttum, aðalrétti og eftirrétti, vatni og einni vínflösku fyrir hverja fjóra gesti. Á miðnætti er borið fram cotechino með linsubaunum (kjötmatseðill) eða lukkulinsubaunir (fisk- og grænmetismatseðill), auk skálarinnar í freyðivíni."
      },
      {
        "q": "Hver spilar á gamlárskvöldinu The Lights?",
        "a": "Francesco Giglio stendur við plötuspilarana með DJ-sett af house og stærstu smellunum."
      },
      {
        "q": "Hvar er Money Club og hvenær hefst kvöldið?",
        "a": "Á Viale Achille Papa 30, 20149 Milano, í World Join Center, nálægt stöðvunum M5 Portello og M1 Lotto. Tímasetningar fyrir 31. desember verða staðfestar síðar."
      },
      {
        "q": "Hvernig virkar borðið fyrir 8?",
        "a": "Það kostar 600 € á borð og öll upphæðin fer í mat og drykk að eigin vali af matseðli staðarins, alla nóttina."
      }
    ],
    "menusHeading": "Opinberir matseðlar gamlárskvölds 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Kjötmatseðill · Kvöldverður með borðþjónustu",
        "price": "150 € á mann",
        "courses": [
          {
            "course": "Forréttur",
            "dish": "Kartöflu- og blaðlauksbaka með Grana-ostafondú og stökku speck"
          },
          {
            "course": "Fyrsti smakkréttur",
            "dish": "Risotto með sveppum og rósmaríni"
          },
          {
            "course": "Annar smakkréttur",
            "dish": "Lítil lasagna með hvítu ragù og provola"
          },
          {
            "course": "Aðalréttur",
            "dish": "Ofnsteiktur svínahnakki í rauðvíni með ofnbökuðum kartöflum"
          },
          {
            "course": "Eftirréttur",
            "dish": "Pandoro með mascarpone-kremi og súkkulaðispónum"
          },
          {
            "course": "Á miðnætti",
            "dish": "Smá smakk af cotechino með linsubaunum"
          }
        ],
        "beverages": "Vatn innifalið og ein vínflaska fyrir hverja fjóra gesti"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Fiskmatseðill · Kvöldverður með borðþjónustu",
        "price": "150 € á mann",
        "courses": [
          {
            "course": "Forréttur",
            "dish": "Volgt sjávarréttasalat með kartöflum, smokkfiski og fennel með sítrónu"
          },
          {
            "course": "Fyrsti smakkréttur",
            "dish": "Risotto með kræklingi og tómötum"
          },
          {
            "course": "Annar smakkréttur",
            "dish": "Paccheri með þorskragù, ólífum og kapers"
          },
          {
            "course": "Aðalréttur",
            "dish": "Þorskflak í kryddjurta- og sítrushjúp með ofnbökuðum kartöflum og gulrótum"
          },
          {
            "course": "Eftirréttur",
            "dish": "Pandoro með mascarpone-kremi og súkkulaðispónum"
          },
          {
            "course": "Á miðnætti",
            "dish": "Lukkulinsubaunir"
          }
        ],
        "beverages": "Vatn innifalið og ein vínflaska fyrir hverja fjóra gesti"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Grænmetismatseðill · Kvöldverður með borðþjónustu",
        "price": "150 € á mann",
        "courses": [
          {
            "course": "Forréttur",
            "dish": "Kartöflu- og blaðlauksbaka með fondú úr osti með jurtahleypi og valhnetum"
          },
          {
            "course": "Fyrsti smakkréttur",
            "dish": "Risotto með sveppum og rósmaríni"
          },
          {
            "course": "Annar smakkréttur",
            "dish": "Lítil lasagna með graskeri, ricotta og salvíu"
          },
          {
            "course": "Aðalréttur",
            "dish": "Linsubauna- og spínatbollur á graskersmauki með ofnbökuðum kartöflum"
          },
          {
            "course": "Eftirréttur",
            "dish": "Pandoro með mascarpone-kremi og súkkulaðispónum"
          },
          {
            "course": "Á miðnætti",
            "dish": "Lukkulinsubaunir"
          }
        ],
        "beverages": "Vatn innifalið og ein vínflaska fyrir hverja fjóra gesti"
      }
    ]
  },
  "uk": {
    "title": "Новий рік 2027 у Money Club Milano · The Lights із DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · четвер, 31 грудня 2026",
    "description": "Новий рік 2027 «The Lights» у Lamborghini Money Club & Restaurant (Money Club Milano): Viale Achille Papa 30, комплекс World Join Center (M5 Portello, M1 Lotto), четвер, 31 грудня 2026. За пультом Francesco Giglio з хаусом і великими хітами. Чотири формати: вечеря з обслуговуванням 150 € з особи, фуршет 50 € з особи, вхід на вечірку 40 € і стіл на 8 осіб 600 €. Опівночі для всіх тост з ігристим вином. Час уточнюється. Оплата онлайн на nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, доступні Klarna, Scalapay, Affirm і Clearpay) або банківський переказ з 0% комісії через WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ-сет Francesco Giglio · хаус і великі хіти",
    "dressCode": "Уточнюється",
    "priceSummary": "Вечеря з обслуговуванням 150 € · Фуршет 50 € · Вхід на вечірку 40 € · Стіл на 8 осіб 600 €",
    "tiers": [
      {
        "label": "Вечеря з обслуговуванням",
        "price": "150 € з особи",
        "details": "На вибір м’ясне, рибне або вегетаріанське меню. Вода включена, а також пляшка вина на кожних чотирьох гостей. Опівночі тост з ігристим вином."
      },
      {
        "label": "Фуршет",
        "price": "50 € з особи",
        "details": "Невимушений і дружній формат: один напій включено, плюс келих ігристого для опівнічного тосту."
      },
      {
        "label": "Вхід на вечірку",
        "price": "40 € з особи",
        "details": "Вхід на вечірку з одним напоєм і тостом з ігристим вином опівночі."
      },
      {
        "label": "Стіл на 8 осіб",
        "price": "600 € за стіл",
        "details": "Ваш стіл на всю ніч: усю суму можна витратити на страви та напої з меню на ваш вибір. Опівночі тост з ігристим вином."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Четвер, 31 грудня 2026 · час уточнюється",
      "DJ-сет Francesco Giglio: хаус і великі хіти",
      "Вечеря 150 € · Фуршет 50 € · Вхід 40 € · Стіл на 8 осіб 600 €",
      "Онлайн-оплата (+20%) або переказ з 0% комісії через WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Формати, ціни, меню та DJ взято з офіційної афіші й прайсу Money Club Milano на Новий рік 2027 «The Lights».",
    "scheduleHeading": "31 грудня · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Бронювання та оплата · Money Club Milano",
    "conditions": [
      "Бронювання в Money Club Milano (Viale Achille Papa 30, 20149 Milano) підтверджується онлайн-оплатою на nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, доступні Klarna, Scalapay, Affirm і Clearpay) або переказом з 0% комісії через WhatsApp +39 351 912 7047.",
      "Вечеря з обслуговуванням: вкажіть обране меню (м’ясне, рибне чи вегетаріанське) у коментарі до замовлення або в WhatsApp. Щодо алергій і великих компаній пишіть консьєржу в WhatsApp +39 351 912 7047.",
      "Час прибуття й дрес-код уточнюються: опублікуємо їх, щойно заклад зробить їх офіційними."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Скільки коштує Новий рік 2027 у Money Club Milano?",
        "a": "Вечеря з обслуговуванням 150 € з особи, фуршет 50 € з особи, вхід на вечірку 40 € з одним напоєм і стіл на 8 осіб 600 €, які повністю йдуть на страви й напої. При онлайн-оплаті додається Servizio di Conciergerie & Transaction Fees (20%); переказ через WhatsApp +39 351 912 7047 без жодної комісії."
      },
      {
        "q": "Що входить у вечерю з обслуговуванням у Money Club?",
        "a": "Меню на вибір: м’ясне, рибне або вегетаріанське, із закускою, двома дегустаційними стравами, основною стравою й десертом, вода та пляшка вина на кожних чотирьох гостей. Опівночі котекіно із сочевицею (м’ясне меню) або сочевиця на щастя (рибне й вегетаріанське), а також тост з ігристим вином."
      },
      {
        "q": "Хто грає на Новому році The Lights?",
        "a": "За пультом Francesco Giglio з DJ-сетом, де поєднуються хаус і великі хіти."
      },
      {
        "q": "Де розташований Money Club і коли починається вечір?",
        "a": "Viale Achille Papa 30, 20149 Milano, у комплексі World Join Center, поруч зі станціями M5 Portello і M1 Lotto. Час на 31 грудня уточнюється."
      },
      {
        "q": "Як працює стіл на 8 осіб?",
        "a": "Він коштує 600 € за стіл, і всю суму можна витратити протягом ночі на страви та напої з меню закладу на ваш вибір."
      }
    ],
    "menusHeading": "Офіційні новорічні меню 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "М’ясне меню · Вечеря з обслуговуванням",
        "price": "150 € з особи",
        "courses": [
          {
            "course": "Закуска",
            "dish": "Тарт із картоплі та порею з фондю з сиру Грана і хрумким спеком"
          },
          {
            "course": "Перша дегустаційна страва",
            "dish": "Різото з грибами та розмарином"
          },
          {
            "course": "Друга дегустаційна страва",
            "dish": "Міні-лазанья з білим рагу та сиром провола"
          },
          {
            "course": "Основна страва",
            "dish": "Запечена свиняча шийка в червоному вині із запеченою картоплею"
          },
          {
            "course": "Десерт",
            "dish": "Пандоро з кремом із маскарпоне та шоколадною стружкою"
          },
          {
            "course": "Опівночі",
            "dish": "Невелика дегустація котекіно із сочевицею"
          }
        ],
        "beverages": "Вода включена, а також пляшка вина на кожних чотирьох гостей"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Рибне меню · Вечеря з обслуговуванням",
        "price": "150 € з особи",
        "courses": [
          {
            "course": "Закуска",
            "dish": "Теплий салат з морепродуктів із картоплею, каракатицею та фенхелем з лимоном"
          },
          {
            "course": "Перша дегустаційна страва",
            "dish": "Різото з мідіями та томатами"
          },
          {
            "course": "Друга дегустаційна страва",
            "dish": "Пакері з рагу з тріски, оливками та каперсами"
          },
          {
            "course": "Основна страва",
            "dish": "Філе тріски в скоринці з трав і цитрусових із запеченою картоплею та морквою"
          },
          {
            "course": "Десерт",
            "dish": "Пандоро з кремом із маскарпоне та шоколадною стружкою"
          },
          {
            "course": "Опівночі",
            "dish": "Сочевиця на щастя"
          }
        ],
        "beverages": "Вода включена, а також пляшка вина на кожних чотирьох гостей"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Вегетаріанське меню · Вечеря з обслуговуванням",
        "price": "150 € з особи",
        "courses": [
          {
            "course": "Закуска",
            "dish": "Тарт із картоплі та порею з фондю із сиру на рослинному ферменті та волоськими горіхами"
          },
          {
            "course": "Перша дегустаційна страва",
            "dish": "Різото з грибами та розмарином"
          },
          {
            "course": "Друга дегустаційна страва",
            "dish": "Міні-лазанья з гарбузом, рикотою та шавлією"
          },
          {
            "course": "Основна страва",
            "dish": "Котлетки із сочевиці та шпинату на гарбузовому кремі із запеченою картоплею"
          },
          {
            "course": "Десерт",
            "dish": "Пандоро з кремом із маскарпоне та шоколадною стружкою"
          },
          {
            "course": "Опівночі",
            "dish": "Сочевиця на щастя"
          }
        ],
        "beverages": "Вода включена, а також пляшка вина на кожних чотирьох гостей"
      }
    ]
  },
  "sq": {
    "title": "Viti i Ri 2027 në Money Club Milano · The Lights me DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · e enjte, 31 dhjetor 2026",
    "description": "Viti i Ri 2027 «The Lights» në Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30, në World Join Center (M5 Portello, M1 Lotto), të enjten, 31 dhjetor 2026. Në konsolë është Francesco Giglio me muzikë house dhe hitet më të mëdha. Katër opsione: darkë e shërbyer 150 € për person, bufe 50 € për person, hyrje në festë 40 € dhe tavolinë për 8 persona 600 €. Në mesnatë dolli me verë të gazuar e përfshirë për të gjithë. Oraret do të konfirmohen. Pagesë online në nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, me Klarna, Scalapay, Affirm dhe Clearpay) ose transfertë bankare 0% në WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ set me Francesco Giglio · house dhe hitet më të mëdha",
    "dressCode": "Do të konfirmohet",
    "priceSummary": "Darkë e shërbyer 150 € · Bufe 50 € · Hyrje në festë 40 € · Tavolinë për 8 persona 600 €",
    "tiers": [
      {
        "label": "Darkë e shërbyer",
        "price": "150 € për person",
        "details": "Menu sipas zgjedhjes: me mish, me peshk ose vegjetariane. Uji i përfshirë dhe një shishe verë për çdo katër të ftuar. Në mesnatë dolli me verë të gazuar."
      },
      {
        "label": "Bufe",
        "price": "50 € për person",
        "details": "Opsion i shlirë dhe miqësor: një pije e përfshirë dhe një gotë verë të gazuar për dollinë e mesnatës."
      },
      {
        "label": "Hyrje në festë",
        "price": "40 € për person",
        "details": "Hyrje në festë me një pije të përfshirë dhe dolli me verë të gazuar në mesnatë."
      },
      {
        "label": "Tavolinë për 8 persona",
        "price": "600 € për tavolinë",
        "details": "Tavolina juaj për gjithë natën: e gjithë shuma përdoret për ushqime dhe pije sipas zgjedhjes nga menuja. Në mesnatë dolli me verë të gazuar."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "E enjte, 31 dhjetor 2026 · oraret do të konfirmohen",
      "DJ set me Francesco Giglio: house dhe hitet më të mëdha",
      "Darkë e shërbyer 150 € · Bufe 50 € · Hyrje 40 € · Tavolinë për 8 persona 600 €",
      "Pagesë online (+20%) ose transfertë bankare 0% në WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Opsionet, çmimet, menutë dhe DJ-i sipas afishes dhe listës zyrtare të çmimeve të Money Club Milano për Vitin e Ri 2027 «The Lights».",
    "scheduleHeading": "31 dhjetor · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Rezervimi dhe pagesa · Money Club Milano",
    "conditions": [
      "Rezervimet në Money Club Milano (Viale Achille Papa 30, 20149 Milano) konfirmohen me pagesë online në nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, me Klarna, Scalapay, Affirm dhe Clearpay) ose me transfertë bankare 0% në WhatsApp +39 351 912 7047.",
      "Darkë e shërbyer: shkruani menunë e zgjedhur (me mish, me peshk ose vegjetariane) te shënimet e porosisë ose në WhatsApp. Për alergji dhe grupe të mëdha, shkruajini concierge-it në WhatsApp +39 351 912 7047.",
      "Oraret e mbërritjes dhe dress code-i do të konfirmohen: i publikojmë sapo lokali t’i bëjë zyrtare."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Sa kushton Viti i Ri 2027 në Money Club Milano?",
        "a": "Darkë e shërbyer 150 € për person, bufe 50 € për person, hyrje në festë 40 € me një pije dhe tavolinë për 8 persona 600 €, që përdoren të gjitha për ushqime dhe pije. Në pagesën online shtohet Servizio di Conciergerie & Transaction Fees (20%); me transfertë bankare në WhatsApp +39 351 912 7047 nuk ka asnjë komision."
      },
      {
        "q": "Çfarë përfshin darka e shërbyer në Money Club?",
        "a": "Menu sipas zgjedhjes, me mish, me peshk ose vegjetariane, me antipastë, dy shije, pjatë kryesore dhe ëmbëlsirë, ujë dhe një shishe verë për çdo katër të ftuar. Në mesnatë cotechino me thjerrëza (menuja me mish) ose thjerrëzat e fatit (me peshk dhe vegjetariane), si dhe dollia me verë të gazuar."
      },
      {
        "q": "Kush luan në festën e Vitit të Ri The Lights?",
        "a": "Në konsolë është Francesco Giglio, me një DJ set mes house dhe hiteve më të mëdha."
      },
      {
        "q": "Ku ndodhet Money Club dhe në çfarë ore fillon mbrëmja?",
        "a": "Në Viale Achille Papa 30, 20149 Milano, në World Join Center, pranë stacioneve M5 Portello dhe M1 Lotto. Oraret e 31 dhjetorit do të konfirmohen."
      },
      {
        "q": "Si funksionon tavolina për 8 persona?",
        "a": "Kushton 600 € për tavolinë dhe e gjithë shuma përdoret gjatë gjithë natës për ushqime dhe pije sipas zgjedhjes nga menuja e lokalit."
      }
    ],
    "menusHeading": "Menutë zyrtare të Vitit të Ri 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Menu me mish · Darkë e shërbyer",
        "price": "150 € për person",
        "courses": [
          {
            "course": "Antipastë",
            "dish": "Tortë me patate dhe presh me fondu djathi Grana dhe speck krokant"
          },
          {
            "course": "Shija e parë",
            "dish": "Rizoto me kërpudha dhe rozmarinë"
          },
          {
            "course": "Shija e dytë",
            "dish": "Lazanja e vogël me ragù të bardhë dhe provola"
          },
          {
            "course": "Pjata kryesore",
            "dish": "Qafë derri e pjekur në verë të kuqe me patate furre"
          },
          {
            "course": "Ëmbëlsirë",
            "dish": "Pandoro me krem mascarpone dhe ashkla çokollate"
          },
          {
            "course": "Në mesnatë",
            "dish": "Një shije e vogël cotechino me thjerrëza"
          }
        ],
        "beverages": "Uji i përfshirë dhe një shishe verë për çdo katër të ftuar"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Menu me peshk · Darkë e shërbyer",
        "price": "150 € për person",
        "courses": [
          {
            "course": "Antipastë",
            "dish": "Sallatë e ngrohtë deti me patate, sepje dhe finok me limon"
          },
          {
            "course": "Shija e parë",
            "dish": "Rizoto me midhje dhe domate"
          },
          {
            "course": "Shija e dytë",
            "dish": "Paccheri me ragù merluci, ullinj dhe kaperi"
          },
          {
            "course": "Pjata kryesore",
            "dish": "Fileto merluci me kore barishtesh dhe agrumesh, me patate furre dhe karota"
          },
          {
            "course": "Ëmbëlsirë",
            "dish": "Pandoro me krem mascarpone dhe ashkla çokollate"
          },
          {
            "course": "Në mesnatë",
            "dish": "Thjerrëzat e fatit"
          }
        ],
        "beverages": "Uji i përfshirë dhe një shishe verë për çdo katër të ftuar"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Menu vegjetariane · Darkë e shërbyer",
        "price": "150 € për person",
        "courses": [
          {
            "course": "Antipastë",
            "dish": "Tortë me patate dhe presh me fondu djathi me maja bimore dhe arra"
          },
          {
            "course": "Shija e parë",
            "dish": "Rizoto me kërpudha dhe rozmarinë"
          },
          {
            "course": "Shija e dytë",
            "dish": "Lazanja e vogël me kungull, ricotta dhe sherebelë"
          },
          {
            "course": "Pjata kryesore",
            "dish": "Qofte thjerrëzash dhe spinaqi mbi krem kungulli me patate furre"
          },
          {
            "course": "Ëmbëlsirë",
            "dish": "Pandoro me krem mascarpone dhe ashkla çokollate"
          },
          {
            "course": "Në mesnatë",
            "dish": "Thjerrëzat e fatit"
          }
        ],
        "beverages": "Uji i përfshirë dhe një shishe verë për çdo katër të ftuar"
      }
    ]
  },
  "sr": {
    "title": "Дочек Нове године 2027 у Money Club Milano · The Lights, DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · четвртак, 31. децембар 2026.",
    "description": "Дочек Нове године 2027 „The Lights“ у клубу Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30, у комплексу World Join Center (M5 Portello, M1 Lotto), у четвртак, 31. децембра 2026. За пултом је Francesco Giglio, уз хаус и највеће хитове. Четири опције: сервирана вечера 150 € по особи, бифе 50 € по особи, улаз на журку 40 € и сто за 8 особа 600 €. У поноћ је за све укључена здравица уз пенушаво вино. Сатница ће бити потврђена. Онлајн плаћање на nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, уз Klarna, Scalapay, Affirm и Clearpay) или банковна уплата са 0% накнаде на WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ сет: Francesco Giglio · хаус и највећи хитови",
    "dressCode": "Биће потврђен",
    "priceSummary": "Сервирана вечера 150 € · Бифе 50 € · Улаз на журку 40 € · Сто за 8 особа 600 €",
    "tiers": [
      {
        "label": "Сервирана вечера",
        "price": "150 € по особи",
        "details": "Мени по избору: месни, рибљи или вегетаријански. Вода је укључена, као и флаша вина на сваку четворицу гостију. У поноћ здравица уз пенушаво вино."
      },
      {
        "label": "Бифе",
        "price": "50 € по особи",
        "details": "Опуштена и дружељубива варијанта: једно пиће је укључено, уз чашу пенушавог вина за поноћну здравицу."
      },
      {
        "label": "Улаз на журку",
        "price": "40 € по особи",
        "details": "Улаз на журку са једним пићем и здравицом уз пенушаво вино у поноћ."
      },
      {
        "label": "Сто за 8 особа",
        "price": "600 € по столу",
        "details": "Ваш сто за целу ноћ: цео износ трошите на храну и пиће по избору са менија. У поноћ здравица уз пенушаво вино."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Четвртак, 31. децембар 2026. · сатница ће бити потврђена",
      "DJ сет: Francesco Giglio, хаус и највећи хитови",
      "Сервирана вечера 150 € · Бифе 50 € · Улаз 40 € · Сто за 8 особа 600 €",
      "Онлајн плаћање (+20%) или банковна уплата са 0% накнаде на WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Опције, цене, менији и DJ преузети су са званичног плаката и ценовника клуба Money Club Milano за дочек Нове године 2027 „The Lights“.",
    "scheduleHeading": "31. децембар · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Резервација и плаћање · Money Club Milano",
    "conditions": [
      "Резервације у клубу Money Club Milano (Viale Achille Papa 30, 20149 Milano) потврђују се онлајн уплатом на nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, уз Klarna, Scalapay, Affirm и Clearpay) или банковном уплатом са 0% накнаде на WhatsApp +39 351 912 7047.",
      "Сервирана вечера: изабрани мени (месни, рибљи или вегетаријански) наведите у напомени уз поруџбину или на WhatsApp-у. За алергије и веће друштво пишите консијержу на WhatsApp +39 351 912 7047.",
      "Време доласка и дрес-код биће потврђени: објављујемо их чим их клуб званично саопшти."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Колико кошта дочек Нове године 2027 у Money Club Milano?",
        "a": "Сервирана вечера 150 € по особи, бифе 50 € по особи, улаз на журку 40 € са једним пићем и сто за 8 особа 600 €, који се у целости троше на храну и пиће. При онлајн плаћању додаје се Servizio di Conciergerie & Transaction Fees (20%); банковна уплата преко WhatsApp-а +39 351 912 7047 је без икакве накнаде."
      },
      {
        "q": "Шта обухвата сервирана вечера у Money Club-у?",
        "a": "Мени по избору, месни, рибљи или вегетаријански, са предјелом, две дегустације, главним јелом и дезертом, водом и флашом вина на сваку четворицу гостију. У поноћ котекино са сочивом (месни мени) или сочиво за срећу (рибљи и вегетаријански), уз здравицу пенушавим вином."
      },
      {
        "q": "Ко пушта музику на дочеку The Lights?",
        "a": "За пултом је Francesco Giglio, са DJ сетом у ком се смењују хаус и највећи хитови."
      },
      {
        "q": "Где се налази Money Club и када почиње вече?",
        "a": "У Viale Achille Papa 30, 20149 Milano, у комплексу World Join Center, близу станица M5 Portello и M1 Lotto. Сатница за 31. децембар биће потврђена."
      },
      {
        "q": "Како функционише сто за 8 особа?",
        "a": "Кошта 600 € по столу, а цео износ током целе ноћи трошите на храну и пиће по избору са менија клуба."
      }
    ],
    "menusHeading": "Званични менији за дочек Нове године 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Месни мени · Сервирана вечера",
        "price": "150 € по особи",
        "courses": [
          {
            "course": "Предјело",
            "dish": "Пита од кромпира и празилука са фондијем од сира Грана и хрскавим шпеком"
          },
          {
            "course": "Прва дегустација",
            "dish": "Рижото са печуркама и рузмарином"
          },
          {
            "course": "Друга дегустација",
            "dish": "Мала лазања са белим рагуом и сиром провола"
          },
          {
            "course": "Главно јело",
            "dish": "Печени свињски врат у црном вину са печеним кромпиром"
          },
          {
            "course": "Дезерт",
            "dish": "Пандоро са кремом од маскарпонеа и листићима чоколаде"
          },
          {
            "course": "У поноћ",
            "dish": "Мала дегустација котекина са сочивом"
          }
        ],
        "beverages": "Вода је укључена, као и флаша вина на сваку четворицу гостију"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Рибљи мени · Сервирана вечера",
        "price": "150 € по особи",
        "courses": [
          {
            "course": "Предјело",
            "dish": "Топла морска салата са кромпиром, сипом и коморачем уз лимун"
          },
          {
            "course": "Прва дегустација",
            "dish": "Рижото са дагњама и парадајзом"
          },
          {
            "course": "Друга дегустација",
            "dish": "Пакери са рагуом од бакалара, маслинама и капарима"
          },
          {
            "course": "Главно јело",
            "dish": "Филе бакалара у корици од зачинског биља и цитруса са печеним кромпиром и шаргарепом"
          },
          {
            "course": "Дезерт",
            "dish": "Пандоро са кремом од маскарпонеа и листићима чоколаде"
          },
          {
            "course": "У поноћ",
            "dish": "Сочиво за срећу"
          }
        ],
        "beverages": "Вода је укључена, као и флаша вина на сваку четворицу гостију"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Вегетаријански мени · Сервирана вечера",
        "price": "150 € по особи",
        "courses": [
          {
            "course": "Предјело",
            "dish": "Пита од кромпира и празилука са фондијем од сира са биљним сирилом и орасима"
          },
          {
            "course": "Прва дегустација",
            "dish": "Рижото са печуркама и рузмарином"
          },
          {
            "course": "Друга дегустација",
            "dish": "Мала лазања са бундевом, рикотом и жалфијом"
          },
          {
            "course": "Главно јело",
            "dish": "Ћуфтице од сочива и спанаћа на крему од бундеве са печеним кромпиром"
          },
          {
            "course": "Дезерт",
            "dish": "Пандоро са кремом од маскарпонеа и листићима чоколаде"
          },
          {
            "course": "У поноћ",
            "dish": "Сочиво за срећу"
          }
        ],
        "beverages": "Вода је укључена, као и флаша вина на сваку четворицу гостију"
      }
    ]
  },
  "bs": {
    "title": "Doček Nove godine 2027 u Money Club Milano · The Lights, DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · četvrtak, 31. decembar 2026.",
    "description": "Doček Nove godine 2027 „The Lights“ u klubu Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30, u kompleksu World Join Center (M5 Portello, M1 Lotto), u četvrtak, 31. decembra 2026. Za pultom je Francesco Giglio, uz house i najveće hitove. Četiri opcije: servirana večera 150 € po osobi, švedski sto 50 € po osobi, ulaz na žurku 40 € i sto za 8 osoba 600 €. U ponoć je za sve uključena zdravica uz pjenušac. Satnica će biti potvrđena. Online plaćanje na nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili bankovna uplata s 0% provizije na WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ set: Francesco Giglio · house i najveći hitovi",
    "dressCode": "Bit će potvrđen",
    "priceSummary": "Servirana večera 150 € · Švedski sto 50 € · Ulaz na žurku 40 € · Sto za 8 osoba 600 €",
    "tiers": [
      {
        "label": "Servirana večera",
        "price": "150 € po osobi",
        "details": "Meni po izboru: mesni, riblji ili vegetarijanski. Voda je uključena, kao i boca vina na svaka četiri gosta. U ponoć zdravica uz pjenušac."
      },
      {
        "label": "Švedski sto",
        "price": "50 € po osobi",
        "details": "Opuštena i druželjubiva varijanta: jedno piće je uključeno, uz čašu pjenušca za ponoćnu zdravicu."
      },
      {
        "label": "Ulaz na žurku",
        "price": "40 € po osobi",
        "details": "Ulaz na žurku s jednim pićem i zdravicom uz pjenušac u ponoć."
      },
      {
        "label": "Sto za 8 osoba",
        "price": "600 € po stolu",
        "details": "Vaš sto za cijelu noć: cijeli iznos trošite na hranu i piće po izboru s menija. U ponoć zdravica uz pjenušac."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Četvrtak, 31. decembar 2026. · satnica će biti potvrđena",
      "DJ set: Francesco Giglio, house i najveći hitovi",
      "Servirana večera 150 € · Švedski sto 50 € · Ulaz 40 € · Sto za 8 osoba 600 €",
      "Online plaćanje (+20%) ili bankovna uplata s 0% provizije na WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Opcije, cijene, meniji i DJ preuzeti su sa zvaničnog plakata i cjenovnika kluba Money Club Milano za doček Nove godine 2027 „The Lights“.",
    "scheduleHeading": "31. decembar · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Rezervacija i plaćanje · Money Club Milano",
    "conditions": [
      "Rezervacije u klubu Money Club Milano (Viale Achille Papa 30, 20149 Milano) potvrđuju se online plaćanjem na nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili bankovnom uplatom s 0% provizije na WhatsApp +39 351 912 7047.",
      "Servirana večera: odabrani meni (mesni, riblji ili vegetarijanski) navedite u napomeni uz narudžbu ili na WhatsAppu. Za alergije i veća društva pišite konsijeržu na WhatsApp +39 351 912 7047.",
      "Vrijeme dolaska i dress code bit će potvrđeni: objavljujemo ih čim ih klub zvanično saopći."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Koliko košta doček Nove godine 2027 u Money Club Milano?",
        "a": "Servirana večera 150 € po osobi, švedski sto 50 € po osobi, ulaz na žurku 40 € s jednim pićem i sto za 8 osoba 600 €, koji se u cijelosti troše na hranu i piće. Kod online plaćanja dodaje se Servizio di Conciergerie & Transaction Fees (20%); bankovna uplata preko WhatsAppa +39 351 912 7047 je bez ikakve provizije."
      },
      {
        "q": "Šta obuhvata servirana večera u Money Clubu?",
        "a": "Meni po izboru, mesni, riblji ili vegetarijanski, s predjelom, dvije degustacije, glavnim jelom i desertom, vodom i bocom vina na svaka četiri gosta. U ponoć cotechino sa sočivom (mesni meni) ili sočivo za sreću (riblji i vegetarijanski), uz zdravicu pjenušcem."
      },
      {
        "q": "Ko pušta muziku na dočeku The Lights?",
        "a": "Za pultom je Francesco Giglio, s DJ setom u kojem se smjenjuju house i najveći hitovi."
      },
      {
        "q": "Gdje se nalazi Money Club i kada počinje večer?",
        "a": "U Viale Achille Papa 30, 20149 Milano, u kompleksu World Join Center, blizu stanica M5 Portello i M1 Lotto. Satnica za 31. decembar bit će potvrđena."
      },
      {
        "q": "Kako funkcioniše sto za 8 osoba?",
        "a": "Košta 600 € po stolu, a cijeli iznos tokom cijele noći trošite na hranu i piće po izboru s menija kluba."
      }
    ],
    "menusHeading": "Zvanični meniji za doček Nove godine 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Mesni meni · Servirana večera",
        "price": "150 € po osobi",
        "courses": [
          {
            "course": "Predjelo",
            "dish": "Pita od krompira i praziluka s fondijem od sira Grana i hrskavim speckom"
          },
          {
            "course": "Prva degustacija",
            "dish": "Rižoto s gljivama i ruzmarinom"
          },
          {
            "course": "Druga degustacija",
            "dish": "Mala lazanja s bijelim raguom i sirom provola"
          },
          {
            "course": "Glavno jelo",
            "dish": "Pečeni svinjski vrat u crnom vinu s pečenim krompirom"
          },
          {
            "course": "Desert",
            "dish": "Pandoro s kremom od mascarponea i listićima čokolade"
          },
          {
            "course": "U ponoć",
            "dish": "Mala degustacija cotechina sa sočivom"
          }
        ],
        "beverages": "Voda je uključena, kao i boca vina na svaka četiri gosta"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Riblji meni · Servirana večera",
        "price": "150 € po osobi",
        "courses": [
          {
            "course": "Predjelo",
            "dish": "Topla morska salata s krompirom, sipom i komoračem uz limun"
          },
          {
            "course": "Prva degustacija",
            "dish": "Rižoto s dagnjama i paradajzom"
          },
          {
            "course": "Druga degustacija",
            "dish": "Paccheri s raguom od bakalara, maslinama i kaparima"
          },
          {
            "course": "Glavno jelo",
            "dish": "File bakalara u korici od začinskog bilja i citrusa s pečenim krompirom i mrkvom"
          },
          {
            "course": "Desert",
            "dish": "Pandoro s kremom od mascarponea i listićima čokolade"
          },
          {
            "course": "U ponoć",
            "dish": "Sočivo za sreću"
          }
        ],
        "beverages": "Voda je uključena, kao i boca vina na svaka četiri gosta"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Vegetarijanski meni · Servirana večera",
        "price": "150 € po osobi",
        "courses": [
          {
            "course": "Predjelo",
            "dish": "Pita od krompira i praziluka s fondijem od sira s biljnim sirištem i orasima"
          },
          {
            "course": "Prva degustacija",
            "dish": "Rižoto s gljivama i ruzmarinom"
          },
          {
            "course": "Druga degustacija",
            "dish": "Mala lazanja s bundevom, ricottom i žalfijom"
          },
          {
            "course": "Glavno jelo",
            "dish": "Ćufte od sočiva i špinata na kremi od bundeve s pečenim krompirom"
          },
          {
            "course": "Desert",
            "dish": "Pandoro s kremom od mascarponea i listićima čokolade"
          },
          {
            "course": "U ponoć",
            "dish": "Sočivo za sreću"
          }
        ],
        "beverages": "Voda je uključena, kao i boca vina na svaka četiri gosta"
      }
    ]
  },
  "mk": {
    "title": "Дочек на Нова година 2027 во Money Club Milano · The Lights со DJ Francesco Giglio",
    "subtitle": "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano · четврток, 31 декември 2026",
    "description": "Дочек на Нова година 2027 „The Lights“ во Lamborghini Money Club & Restaurant (Money Club Milano), Viale Achille Papa 30, во комплексот World Join Center (M5 Portello, M1 Lotto), во четврток, 31 декември 2026. Зад пултот е Francesco Giglio со хаус и најголеми хитови. Четири опции: сервирана вечера 150 € по лице, шведска маса 50 € по лице, влез на забавата 40 € и маса за 8 лица 600 €. На полноќ за сите е вклучена здравица со пенливо вино. Часовите ќе бидат потврдени. Онлајн плаќање на nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или банкарска уплата со 0% провизија на WhatsApp +39 351 912 7047.",
    "musicAndFormat": "DJ сет: Francesco Giglio · хаус и најголеми хитови",
    "dressCode": "Ќе биде потврден",
    "priceSummary": "Сервирана вечера 150 € · Шведска маса 50 € · Влез на забавата 40 € · Маса за 8 лица 600 €",
    "tiers": [
      {
        "label": "Сервирана вечера",
        "price": "150 € по лице",
        "details": "Мени по избор: месно, рибно или вегетаријанско. Водата е вклучена, како и шише вино на секои четири гости. На полноќ здравица со пенливо вино."
      },
      {
        "label": "Шведска маса",
        "price": "50 € по лице",
        "details": "Опуштена и дружељубива варијанта: вклучен е еден пијалак и чаша пенливо вино за полноќната здравица."
      },
      {
        "label": "Влез на забавата",
        "price": "40 € по лице",
        "details": "Влез на забавата со еден вклучен пијалак и здравица со пенливо вино на полноќ."
      },
      {
        "label": "Маса за 8 лица",
        "price": "600 € по маса",
        "details": "Вашата маса за целата ноќ: целиот износ го трошите на храна и пијалаци по избор од менито. На полноќ здравица со пенливо вино."
      }
    ],
    "highlights": [
      "Lamborghini Money Club & Restaurant · Viale Achille Papa 30, 20149 Milano (World Join Center · M5 Portello, M1 Lotto)",
      "Четврток, 31 декември 2026 · часовите ќе бидат потврдени",
      "DJ сет: Francesco Giglio, хаус и најголеми хитови",
      "Сервирана вечера 150 € · Шведска маса 50 € · Влез 40 € · Маса за 8 лица 600 €",
      "Онлајн плаќање (+20%) или банкарска уплата со 0% провизија на WhatsApp +39 351 912 7047"
    ],
    "sourceBasis": "Опциите, цените, менијата и DJ се преземени од официјалниот плакат и ценовник на Money Club Milano за дочекот на Нова година 2027 „The Lights“.",
    "scheduleHeading": "31 декември · Money Club Milano",
    "schedule": [],
    "conditionsHeading": "Резервација и плаќање · Money Club Milano",
    "conditions": [
      "Резервациите во Money Club Milano (Viale Achille Papa 30, 20149 Milano) се потврдуваат со онлајн наплата на nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или банкарска уплата со 0% провизија на WhatsApp +39 351 912 7047.",
      "Сервирана вечера: наведете го избраното мени (месно, рибно или вегетаријанско) во забелешката кон нарачката или на WhatsApp. За алергии и поголеми друштва пишете му на консиержот на WhatsApp +39 351 912 7047.",
      "Времето на пристигнување и дрес-кодот ќе бидат потврдени: ги објавуваме штом клубот официјално ги соопшти."
    ],
    "offerPricesEur": [
      150,
      50,
      40,
      600
    ],
    "customFaqs": [
      {
        "q": "Колку чини дочекот на Нова година 2027 во Money Club Milano?",
        "a": "Сервирана вечера 150 € по лице, шведска маса 50 € по лице, влез на забавата 40 € со еден пијалак и маса за 8 лица 600 €, кои целосно се трошат на храна и пијалаци. При онлајн плаќање се додава Servizio di Conciergerie & Transaction Fees (20%); банкарската уплата преку WhatsApp +39 351 912 7047 е без никаква провизија."
      },
      {
        "q": "Што вклучува сервираната вечера во Money Club?",
        "a": "Мени по избор, месно, рибно или вегетаријанско, со предјадење, две дегустации, главно јадење и десерт, вода и шише вино на секои четири гости. На полноќ котекино со леќа (месно мени) или леќа за среќа (рибно и вегетаријанско), заедно со здравицата со пенливо вино."
      },
      {
        "q": "Кој пушта музика на дочекот The Lights?",
        "a": "Зад пултот е Francesco Giglio, со DJ сет во кој се менуваат хаус и најголемите хитови."
      },
      {
        "q": "Каде се наоѓа Money Club и кога почнува вечерта?",
        "a": "На Viale Achille Papa 30, 20149 Milano, во комплексот World Join Center, блиску до станиците M5 Portello и M1 Lotto. Часовите за 31 декември ќе бидат потврдени."
      },
      {
        "q": "Како функционира масата за 8 лица?",
        "a": "Чини 600 € по маса, а целиот износ го трошите во текот на целата ноќ на храна и пијалаци по избор од менито на клубот."
      }
    ],
    "menusHeading": "Официјални менија за дочек на Нова година 2027 · Money Club Milano",
    "menus": [
      {
        "id": "money-club-menu-carne-2027",
        "title": "Месно мени · Сервирана вечера",
        "price": "150 € по лице",
        "courses": [
          {
            "course": "Предјадење",
            "dish": "Пита од компир и праз со фонди од сирење Грана и крцкав шпек"
          },
          {
            "course": "Прва дегустација",
            "dish": "Ризото со печурки и рузмарин"
          },
          {
            "course": "Втора дегустација",
            "dish": "Мала лазања со бело рагу и сирење провола"
          },
          {
            "course": "Главно јадење",
            "dish": "Печен свински врат во црвено вино со печени компири"
          },
          {
            "course": "Десерт",
            "dish": "Пандоро со крем од маскарпоне и стругана чоколада"
          },
          {
            "course": "На полноќ",
            "dish": "Мала дегустација котекино со леќа"
          }
        ],
        "beverages": "Водата е вклучена, како и шише вино на секои четири гости"
      },
      {
        "id": "money-club-menu-pesce-2027",
        "title": "Рибно мени · Сервирана вечера",
        "price": "150 € по лице",
        "courses": [
          {
            "course": "Предјадење",
            "dish": "Топла морска салата со компири, сипа и морач со лимон"
          },
          {
            "course": "Прва дегустација",
            "dish": "Ризото со школки и домати"
          },
          {
            "course": "Втора дегустација",
            "dish": "Пакери со рагу од бакалар, маслинки и капари"
          },
          {
            "course": "Главно јадење",
            "dish": "Филе од бакалар во кора од билки и агруми со печени компири и моркови"
          },
          {
            "course": "Десерт",
            "dish": "Пандоро со крем од маскарпоне и стругана чоколада"
          },
          {
            "course": "На полноќ",
            "dish": "Леќа за среќа"
          }
        ],
        "beverages": "Водата е вклучена, како и шише вино на секои четири гости"
      },
      {
        "id": "money-club-menu-vegetariano-2027",
        "title": "Вегетаријанско мени · Сервирана вечера",
        "price": "150 € по лице",
        "courses": [
          {
            "course": "Предјадење",
            "dish": "Пита од компир и праз со фонди од сирење со растително сириште и ореви"
          },
          {
            "course": "Прва дегустација",
            "dish": "Ризото со печурки и рузмарин"
          },
          {
            "course": "Втора дегустација",
            "dish": "Мала лазања со тиква, рикота и жалфија"
          },
          {
            "course": "Главно јадење",
            "dish": "Ќофтиња од леќа и спанаќ на крем од тиква со печени компири"
          },
          {
            "course": "Десерт",
            "dish": "Пандоро со крем од маскарпоне и стругана чоколада"
          },
          {
            "course": "На полноќ",
            "dish": "Леќа за среќа"
          }
        ],
        "beverages": "Водата е вклучена, како и шише вино на секои четири гости"
      }
    ]
  }
};

export function getMoneyClubNyeContent(locale: string): CapodannoLocalizedEventContent {
  return (MONEY_CLUB_NYE_CONTENT_35 as Record<string, CapodannoLocalizedEventContent>)[locale] || MONEY_CLUB_NYE_CONTENT_35.en;
}
