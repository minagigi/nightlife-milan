import type { LocaleCode } from '@/lib/i18n/localeRegistry';
import type {
  CapodannoEventTier,
  CapodannoLocalizedEventContent,
  CapodannoMenuCard,
  CapodannoScheduleStep,
} from '@/lib/capodanno/repvblic35';

const CARLSBERG_ADDR = 'Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano';
const CARLSBERG_MENU_IMG = '/images/events/capodanno-2027-menus/carlsberg-ol-nye-2027-menu-cenone-75.webp';

interface CarlsbergPack {
  nyeTitle: string;
  milano: string;
  dec31: string;
  title: string;
  sub: string;
  desc: string;
  music: string;
  dress: string;
  priceSum: string;
  tierLabel: string;
  tierPrice: string;
  tierDesc: string;
  kidsTierLabel: string;
  kidsTierPrice: string;
  kidsTierDesc: string;
  kidsMenuTitle: string;
  kidsCourseLabels: [string, string, string, string];
  kidsDishes: [string, string, string, string];
  kidsMenuNote: string;
  highlights: [string, string, string, string];
  source: string;
  steps: [string, string, string, string];
  menuTitle: string;
  menuBev: string;
  courseLabels: [string, string, string, string, string];
  dishes: [string, string, string, string, string];
  faqs: [
    [string, string],
    [string, string],
    [string, string],
    [string, string],
  ];
  scheduleHeading: string;
  menusHeading: string;
  conditionsHeading: string;
}

const CARLSBERG_35: Record<LocaleCode, CarlsbergPack> = {
  "en": {
    "nyeTitle": "Family NYE 2027",
    "milano": "Milan",
    "dec31": "Thursday, December 31, 2026",
    "title": "Carlsberg Øl Milan Family NYE 2027 · Seated Dinner & Sing-Along (€75 Adults · €40 Kids U12)",
    "sub": "Carlsberg Øl Milan · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Adults €75 · Kids up to 12 €40 · Family-Friendly",
    "desc": "Welcome 2027 with the whole family beneath the spacious historic brick vaults of Carlsberg Øl Milan at Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como, a 5-minute walk from M2 Moscova and M2/M5 Porta Garibaldi). Your table stays reserved all evening with official verified rates of €75 per adult and €40 for children up to 12 years old: a four-course served New Year's Eve dinner paired with a joyful live Italian Cena Cantata sing-along show that parents, grandparents, children, and teens enjoy together. The €75 adult rate includes mineral water, espresso, 1 bottle of Vino Nobile di Montepulciano or Vermentino di Gallura per 4 adults, midnight prosecco toast, traditional cotechino with lentils, and a DJ set until 03:00. Kids get their own menu: a slice of pizza to start, pasta with tomato sauce, breaded cutlet with chips, and drinks. Message us on WhatsApp at +39 351 912 7047 to arrange comfortable family tables and high chairs.",
    "music": "Joyful Live Italian Sing-Along Dinner (Cena Cantata) for All Ages · Midnight Countdown & DJ Set until 03:00",
    "dress": "Smart Festive Evening Attire for Adults, Teens & Kids",
    "priceSum": "Adults €75 · Kids up to 12 years €40 with kids' menu · Seated Family Dinner + Wine (1 bottle / 4 adults) + Sing-Along Show + DJ Set",
    "tierLabel": "Adults · Family & Group Seated NYE Dinner + Sing-Along Show + DJ Set (from 20:30)",
    "tierPrice": "€75 per adult",
    "tierDesc": "Reserved table all night with a full four-course served dinner (seafood and land starter trio, Carnaroli risotto with porcini mushrooms and saffron pistils, lava-stone beef ribeye with baby potatoes, pandoro tiramisù with chocolate drops), mineral water, coffee, 1 bottle of Vino Nobile di Montepulciano or Vermentino di Gallura per 4 adults, midnight prosecco toast with cotechino and lentils, and DJ set. Children up to 12 have the €40 kids' menu; family tables and high chairs arranged via WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Kids up to 12 · Kids' Menu + Seat at Your Family Table (from 20:30)",
    "kidsTierPrice": "€40 per child (up to 12 yrs)",
    "kidsTierDesc": "Rate for children up to and including 12 years old, with a seat at your family table all evening (20:30 – 03:00). Kids' menu: a slice of pizza to start, pasta with tomato sauce, breaded cutlet with chips, and drinks. Then the live Cena Cantata sing-along and midnight with the family. For high chairs, allergies or intolerances, message us on WhatsApp at +39 351 912 7047.",
    "highlights": [
      "Welcoming New Year's Eve for families, children, and teens at Bastioni di Porta Nuova 9 with your table kept all night",
      "Verified official rates: €75 per adult (4 served courses, water, coffee, wine 1/4, midnight lentils) and €40 for children up to 12 years old",
      "Includes 1 bottle of Montepulciano red or Vermentino white wine per 4 adults plus midnight prosecco toast",
      "€40 kids' menu for children up to 12 (a slice of pizza, pasta with tomato sauce, breaded cutlet with chips, and drinks); family tables and high chairs via WhatsApp +39 351 912 7047"
    ],
    "source": "Confirmed official Carlsberg Øl Milan Family NYE 2027 menu and rate card (Bastioni di Porta Nuova 9, Dec 31, 2026, 20:30–03:00): €75 per adult seated dinner (1 wine bottle per 4 adults, water, coffee, midnight prosecco and lentils) and €40 for children up to 12 years old with a kids' menu (a slice of pizza, pasta with tomato sauce, breaded cutlet with chips, and drinks), with family-friendly Cena Cantata and DJ set. Family tables and high chairs via WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Doors open at Bastioni di Porta Nuova 9 and comfortable seating at your reserved family table",
      "21:00 Four-course served New Year's Eve dinner with live joyful Cena Cantata music for all generations",
      "00:00 Family midnight countdown, prosecco toast for adults, and traditional cotechino with lentils",
      "00:30 – 03:00 Festive New Year's Eve DJ set while keeping your reserved table as a comfortable base"
    ],
    "menuTitle": "Official Family NYE 2027 Dinner Menu · Sing-Along & DJ Set (€75)",
    "menuBev": "Included in the €75 adult rate: mineral water, coffee, 1 bottle of Vino Nobile di Montepulciano or Vermentino di Gallura per 4 adults, plus a midnight prosecco flute for adults with cotechino and lentils. Children up to 12 have their own kids' menu at €40.",
    "courseLabels": [
      "Starter",
      "First Course",
      "Main Course",
      "Dessert",
      "Midnight Tradition"
    ],
    "dishes": [
      "Venetian-style gratinated scallops, Patanegra potato croquettes on skewers, and Parmigiano basket with puntarelle, burrata, and Cantabrian anchovies",
      "Carnaroli risotto with porcini mushrooms and whole saffron pistils",
      "Lava-stone beef ribeye with chimichurri sauce and roasted baby potatoes",
      "Holiday pandoro tiramisù with dark chocolate drops",
      "Traditional midnight cotechino sausage with lucky lentils and a prosecco toast"
    ],
    "faqs": [
      [
        "Why is Carlsberg Øl Milan a great choice for families on New Year's Eve?",
        "The spacious vaulted dining halls let parents, children, and teens keep their own comfortable table all evening, pairing a proper seated Italian dinner with a cheerful sing-along atmosphere before the midnight toast."
      ],
      [
        "How much is it for adults and children up to 12, and what's on the kids' menu?",
        "The venue's official verified rates are €75 per adult and €40 for children up to 12 years old inclusive. The children's rate includes the kids' menu: a slice of pizza to start, pasta with tomato sauce, breaded cutlet with chips, and drinks. Message us first on WhatsApp at +39 351 912 7047 and we'll seat the whole family together and set up high chairs; let us know about any allergies or intolerances too."
      ],
      [
        "What is included in the €75 per person ticket?",
        "It includes your reserved table from 20:30, four served courses, mineral water, coffee, 1 bottle of Montepulciano or Vermentino wine per 4 adults, midnight prosecco and lentils, the live Cena Cantata show, and the DJ set until 03:00."
      ],
      [
        "How easy is it to reach with kids or strollers, and how do we book?",
        "Carlsberg Øl is at Bastioni di Porta Nuova 9 next to Piazza XXV Aprile and Corso Como, 5 minutes on foot from M2 Moscova, M2/M5 Porta Garibaldi, and nearby garages. Write to WhatsApp +39 351 912 7047 to reserve."
      ]
    ],
    "scheduleHeading": "Family NYE 2027 Evening Schedule",
    "menusHeading": "Official Menus: €75 Adult Dinner and €40 Kids' Menu",
    "conditionsHeading": "Family Comfort, Inclusions & Porta Nuova Access",
    "kidsMenuTitle": "Kids' Menu up to 12 Years (€40)",
    "kidsCourseLabels": [
      "Starter",
      "First Course",
      "Main Course",
      "Drinks"
    ],
    "kidsDishes": [
      "A slice of pizza",
      "Pasta with tomato sauce",
      "Breaded cutlet with chips",
      "Drinks included"
    ],
    "kidsMenuNote": "The kids' menu is included in the €40 rate for children up to 12. For high chairs, allergies or intolerances, message us on WhatsApp at +39 351 912 7047."
  },
  "it": {
    "nyeTitle": "Capodanno 2027",
    "milano": "Milano",
    "dec31": "Giovedì 31 Dicembre 2026",
    "title": "Capodanno 2027 per Famiglie da Carlsberg Øl Milano · Cenone e Cena Cantata (75 € · Bimbi 40 €)",
    "sub": "Carlsberg Øl Milano · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Adulti 75 € · Bambini fino a 12 anni 40 €",
    "desc": "Festeggia il 31 dicembre 2026 con tutta la famiglia da Carlsberg Øl Milano, nelle ampie sale storiche con volte in mattoni dei Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como, a 5 minuti a piedi da M2 Moscova e M2/M5 Porta Garibaldi). Il tavolo resta riservato per l'intera serata con listino ufficiale verificato di 75 € per gli adulti e 40 € per i bambini fino a 12 anni, accompagnato da una Cena Cantata allegra e adatta a genitori, nonni, bambini e ragazzi, vino incluso per gli adulti (1 bottiglia di Vino Nobile di Montepulciano o Vermentino di Gallura ogni 4 adulti), acqua, caffè, brindisi di mezzanotte con prosecco, cotechino con lenticchie e DJ set fino alle 03:00. I bambini hanno il loro menù: un pezzo di pizza come antipasto, pasta al pomodoro, cotoletta con patatine e bevande. Scrivici su WhatsApp al +39 351 912 7047 per organizzare tavolate famiglia comode e seggioloni.",
    "music": "Cena Cantata dal vivo allegra per grandi, bambini e ragazzi · Countdown di mezzanotte e DJ Set fino alle 03:00",
    "dress": "Elegante comodo di San Silvestro per adulti, ragazzi e bambini",
    "priceSum": "Adulti 75 € · Bambini fino a 12 anni 40 € con menù bambini · Cenone servito + Vino (1 ogni 4 adulti) + Cena Cantata per famiglie + DJ Set",
    "tierLabel": "Adulti · Cenone Servito per Famiglie e Gruppi + Cena Cantata + DJ Set (dalle 20:30)",
    "tierPrice": "75 € a persona",
    "tierDesc": "Tavolo riservato tutta la sera con menù completo servito di quattro portate (antipasto di mare e terra, risotto Carnaroli ai porcini e zafferano, ribeye di manzo alla pietra lavica con patate novelle, tiramisù al pandoro con gocce di cioccolato), acque minerali, caffè, 1 bottiglia di Vino Nobile di Montepulciano o Vermentino di Gallura ogni 4 adulti, cotechino con lenticchie, flûte di prosecco a mezzanotte e DJ set. Per i bambini fino a 12 anni c'è il menù bambini a 40 €; tavolate famiglia e seggioloni su WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Bambini fino a 12 anni · Menù Bambini + Posto al Tavolo di Famiglia (dalle 20:30)",
    "kidsTierPrice": "40 € a bambino (fino a 12 anni)",
    "kidsTierDesc": "Quota per i bambini fino a 12 anni inclusi, con posto al tavolo della famiglia per tutta la serata (20:30 – 03:00). Menù bambini: un pezzo di pizza come antipasto, pasta al pomodoro, cotoletta con patatine e bevande. Poi Cena Cantata dal vivo e mezzanotte in famiglia. Per seggioloni, allergie o intolleranze scrivici su WhatsApp al +39 351 912 7047.",
    "highlights": [
      "Capodanno accogliente per famiglie, bambini e ragazzi nei Bastioni di Porta Nuova 9 con tavolo riservato tutta la notte",
      "Listino ufficiale verificato: 75 € per gli adulti (4 portate servite, acqua, caffè, vino 1/4 e lenticchie) e 40 € per i bambini fino a 12 anni",
      "Vino Nobile di Montepulciano o Vermentino di Gallura incluso (1 bottiglia ogni 4 adulti) e flûte di prosecco a mezzanotte",
      "Menù bambini a 40 € fino a 12 anni (un pezzo di pizza, pasta al pomodoro, cotoletta con patatine e bevande); tavolate famiglia e seggioloni su WhatsApp +39 351 912 7047"
    ],
    "source": "Menù e listino ufficiali confermati Carlsberg Øl Milano (Bastioni di Porta Nuova 9, 31 dicembre 2026 ore 20:30–03:00): Cenone servito + Cena Cantata e DJ Set a 75 € per gli adulti (con 1 bottiglia di vino ogni 4 adulti, acqua, caffè, cotechino con lenticchie e prosecco) e 40 € per i bambini fino a 12 anni con menù bambini (un pezzo di pizza, pasta al pomodoro, cotoletta con patatine e bevande). Tavolate famiglia e seggioloni su WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Apertura ingressi nei Bastioni di Porta Nuova 9 e sistemazione comoda ai tavoli riservati per famiglie e gruppi",
      "21:00 Cenone servito di San Silvestro accompagnato dalla Cena Cantata dal vivo per grandi e ragazzi",
      "00:00 Conto alla rovescia di mezzanotte in famiglia, brindisi con prosecco e cotechino con lenticchie",
      "00:30 – 03:00 Musica e DJ set di Capodanno con il proprio tavolo sempre a disposizione"
    ],
    "menuTitle": "Menù Ufficiale Cenone di Capodanno · Famiglie e Cena Cantata (75 €)",
    "menuBev": "Inclusi nella quota adulti di 75 €: acque minerali, caffè, 1 bottiglia ogni 4 adulti di Vino Nobile di Montepulciano o Vermentino di Gallura e flûte di prosecco per il brindisi a mezzanotte con cotechino e lenticchie. Per i bambini fino a 12 anni c'è il menù bambini a 40 €.",
    "courseLabels": [
      "Antipasto",
      "Primo Piatto",
      "Secondo e Contorno",
      "Dolce",
      "Tradizione di Mezzanotte"
    ],
    "dishes": [
      "Capesante gratinate alla veneziana, crocchette di patate al Patanegra su stecco e cestino di Parmigiano con puntarelle, burrata e acciughe del Cantabrico",
      "Risotto Carnaroli con funghi porcini e zafferano con i suoi pistilli",
      "Ribeye di manzo alla pietra lavica con salsa chimichurri e patate novelle al forno",
      "Tiramisù al pandoro con gocce di cioccolato fondente",
      "Cotechino della tradizione con lenticchie di buon augurio e flûte di prosecco per il brindisi"
    ],
    "faqs": [
      [
        "Perché il Capodanno da Carlsberg Øl Milano è adatto alle famiglie con bambini e ragazzi?",
        "Le sale spaziose dei Bastioni di Porta Nuova permettono di restare seduti comodamente al proprio tavolo per tutta la serata, unendo il cenone servito a una Cena Cantata festosa e mai eccessiva, apprezzata sia dai genitori sia dai figli."
      ],
      [
        "Quanto costa per adulti e bambini fino a 12 anni, e cosa c'è nel menù bambini?",
        "Il listino ufficiale verificato prevede 75 € per gli adulti e 40 € per i bambini fino a 12 anni inclusi. La quota bambini comprende il menù bambini: un pezzo di pizza come antipasto, pasta al pomodoro, cotoletta con patatine e bevande. Scrivendoci prima su WhatsApp al +39 351 912 7047 mettiamo la famiglia allo stesso tavolo e prepariamo i seggioloni; segnalaci anche allergie o intolleranze."
      ],
      [
        "Cosa comprende nel dettaglio la quota di 75 € a persona?",
        "Comprende il tavolo riservato dalle 20:30, le quattro portate servite, acque minerali, caffè, 1 bottiglia di Montepulciano o Vermentino ogni 4 adulti, cotechino con lenticchie, brindisi di mezzanotte, Cena Cantata dal vivo e DJ set fino alle 03:00."
      ],
      [
        "Come si arriva comodamente con la famiglia e dove si prenota?",
        "Il locale è in Bastioni di Porta Nuova 9 (angolo Piazza XXV Aprile / Corso Como), a 5 minuti a piedi da M2 Moscova, M2/M5 Porta Garibaldi e parcheggi di Porta Nuova. Prenotazioni dirette su WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Programma Orario Capodanno 2027 per Famiglie",
    "menusHeading": "Menù Ufficiali: Cenone Adulti 75 € e Menù Bambini 40 €",
    "conditionsHeading": "Accoglienza Famiglie, Inclusioni e Logistica Porta Nuova",
    "kidsMenuTitle": "Menù Bambini fino a 12 anni (40 €)",
    "kidsCourseLabels": [
      "Antipasto",
      "Primo",
      "Secondo",
      "Bevande"
    ],
    "kidsDishes": [
      "Un pezzo di pizza",
      "Pasta al pomodoro",
      "Cotoletta con patatine",
      "Bevande incluse"
    ],
    "kidsMenuNote": "Il menù bambini è compreso nella quota di 40 € per i bambini fino a 12 anni. Per seggioloni, allergie o intolleranze scrivici su WhatsApp al +39 351 912 7047."
  },
  "es": {
    "nyeTitle": "Nochevieja Familiar 2027",
    "milano": "Milán",
    "dec31": "Jueves 31 de diciembre de 2026",
    "title": "Nochevieja 2027 para Familias en Carlsberg Øl Milán · Cena Cantada y DJ (75 € · Niños 40 €)",
    "sub": "Carlsberg Øl Milán · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Adultos 75 € · Niños hasta 12 años 40 €",
    "desc": "Despide el 31 de diciembre de 2026 en familia en los amplios salones abovedados de ladrillo visto de Carlsberg Øl Milán, en Bastioni di Porta Nuova 9 (zona Porta Nuova / Corso Como, a 5 minutos a pie del metro M2 Moscova y M2/M5 Porta Garibaldi). La mesa permanece reservada toda la velada con tarifas oficiales verificadas de 75 € por adulto y 40 € para niños de hasta 12 años: cena servida, alegre Cena Cantada en directo pensada para padres, niños y adolescentes, agua mineral, café, 1 botella de vino Montepulciano o Vermentino cada 4 adultos, brindis de medianoche con prosecco, lentejas tradicionales con cotechino y sesión de DJ hasta las 03:00. Los niños tienen su propio menú: un trozo de pizza de entrante, pasta con tomate, escalope empanado con patatas fritas y bebidas. Escríbenos por WhatsApp al +39 351 912 7047 para organizar mesas familiares amplias y tronas.",
    "music": "Cena Cantada italiana en directo alegre para adultos, niños y jóvenes · Campanadas y DJ Set hasta las 03:00",
    "dress": "Elegante cómodo de Nochevieja para adultos, jóvenes y niños",
    "priceSum": "Adultos 75 € · Niños hasta 12 años 40 € con menú infantil · Cena servida + Vino (1 cada 4 adultos) + Cena Cantada familiar + DJ Set",
    "tierLabel": "Adultos · Cena de Nochevieja para Familias y Grupos + Cena Cantada + DJ Set (desde las 20:30)",
    "tierPrice": "75 € por adulto",
    "tierDesc": "Mesa reservada toda la noche con menú completo servido de cuatro pases (entrante triple de mar y tierra, risotto Carnaroli con boletus y azafrán en hebras, lomo alto ribeye a la piedra volcánica con patatas nuevas, tiramisú de pandoro con pepitas de chocolate), agua mineral, café, 1 botella de Vino Nobile di Montepulciano o Vermentino di Gallura cada 4 adultos, cotechino con lentejas, copa de prosecco a medianoche y DJ set. Para los niños de hasta 12 años, menú infantil a 40 €; mesas familiares y tronas por WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Niños hasta 12 años · Menú Infantil + Asiento en la Mesa Familiar (desde las 20:30)",
    "kidsTierPrice": "40 € por niño (hasta 12 años)",
    "kidsTierDesc": "Tarifa para niños de hasta 12 años inclusive, con asiento en la mesa de la familia toda la noche (20:30 – 03:00). Menú infantil: un trozo de pizza de entrante, pasta con tomate, escalope empanado con patatas fritas y bebidas. Después, Cena Cantada en directo y la medianoche en familia. Para tronas, alergias o intolerancias, escríbenos por WhatsApp al +39 351 912 7047.",
    "highlights": [
      "Nochevieja cómoda y acogedora para familias con niños y adolescentes en Bastioni di Porta Nuova 9 con mesa toda la noche",
      "Tarifas oficiales verificadas: 75 € por adulto (4 platos servidos, agua, café, vino 1/4 y lentejas) y 40 € para niños de hasta 12 años",
      "Incluye 1 botella de vino Montepulciano o Vermentino cada 4 adultos y brindis con prosecco a medianoche",
      "Menú infantil a 40 € hasta 12 años (un trozo de pizza, pasta con tomate, escalope empanado con patatas fritas y bebidas); mesas familiares y tronas por WhatsApp +39 351 912 7047"
    ],
    "source": "Menú y tarifas oficiales confirmados de Carlsberg Øl Milán (Bastioni di Porta Nuova 9, 31 de diciembre de 2026, 20:30–03:00): cena servida familiar con Cena Cantada y DJ set por 75 € adultos (1 botella de vino cada 4 adultos, agua, café, prosecco y lentejas) y 40 € niños hasta 12 años con menú infantil (un trozo de pizza, pasta con tomate, escalope empanado con patatas fritas y bebidas). Mesas familiares y tronas por WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Apertura de puertas en Bastioni di Porta Nuova 9 y acomodación tranquila en las mesas familiares reservadas",
      "21:00 Cena servida de cuatro platos acompañada por la música en directo de la Cena Cantada",
      "00:00 Cuenta atrás de medianoche en familia, brindis con prosecco y tradicional cotechino con lentejas",
      "00:30 – 03:00 Fiesta de Año Nuevo con DJ set conservando vuestra mesa durante toda la noche"
    ],
    "menuTitle": "Menú Oficial de Nochevieja 2027 · Familias y Cena Cantada (75 €)",
    "menuBev": "Incluido en la tarifa de adulto de 75 €: agua mineral, café, 1 botella de Vino Nobile di Montepulciano o Vermentino di Gallura cada 4 adultos y copa de prosecco a medianoche con cotechino y lentejas. Los niños de hasta 12 años tienen su propio menú infantil a 40 €.",
    "courseLabels": [
      "Entrante",
      "Primer Plato",
      "Plato Principal",
      "Postre",
      "Tradición de Medianoche"
    ],
    "dishes": [
      "Vieiras gratinadas a la veneciana, croquetas de patata y jamón Patanegra en brocheta y cestita de Parmigiano con puntarelle, burrata y anchoas del Cantábrico",
      "Risotto Carnaroli con setas porcini y pistilos de azafrán",
      "Ribeye de ternera a la piedra volcánica con salsa chimichurri y patatas nuevas asadas",
      "Tiramisú de pandoro navideño con gotas de chocolate negro",
      "Cotechino tradicional con lentejas de la suerte y copa de prosecco para brindar"
    ],
    "faqs": [
      [
        "¿Por qué Carlsberg Øl Milán es buena opción para pasar la Nochevieja con niños y adolescentes?",
        "Sus salones amplios permiten que toda la familia conserve su propia mesa cómoda durante toda la noche, combinando una cena servida completa con música italiana alegre y participativa apta para todas las edades."
      ],
      [
        "¿Cuánto cuesta para adultos y niños de hasta 12 años, y qué incluye el menú infantil?",
        "Las tarifas oficiales verificadas del local son 75 € por adulto y 40 € para niños de hasta 12 años inclusive. La tarifa infantil incluye el menú infantil: un trozo de pizza de entrante, pasta con tomate, escalope empanado con patatas fritas y bebidas. Si nos escribes antes por WhatsApp al +39 351 912 7047, sentamos a toda la familia en la misma mesa y preparamos las tronas; avísanos también de alergias o intolerancias."
      ],
      [
        "¿Qué incluye exactamente la entrada de 75 € por persona?",
        "Incluye mesa reservada desde las 20:30, menú servido de cuatro pases, agua, café, 1 botella de vino Montepulciano o Vermentino cada 4 adultos, lentejas y prosecco a medianoche, espectáculo Cena Cantada y DJ set hasta las 03:00."
      ],
      [
        "¿Cómo llegar fácilmente en familia y cómo reservar mesa?",
        "El restaurante está en Bastioni di Porta Nuova 9 (junto a Piazza XXV Aprile y Corso Como), a 5 minutos a pie de M2 Moscova, M2/M5 Porta Garibaldi y aparcamientos cercanos. Reserva oficial por WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Horario de Nochevieja 2027 para Familias",
    "menusHeading": "Menús Oficiales: Cena de Adultos 75 € y Menú Infantil 40 €",
    "conditionsHeading": "Comodidad Familiar, Qué Incluye y Acceso a Porta Nuova",
    "kidsMenuTitle": "Menú Infantil hasta 12 años (40 €)",
    "kidsCourseLabels": [
      "Entrante",
      "Primer Plato",
      "Plato Principal",
      "Bebidas"
    ],
    "kidsDishes": [
      "Un trozo de pizza",
      "Pasta con tomate",
      "Escalope empanado con patatas fritas",
      "Bebidas incluidas"
    ],
    "kidsMenuNote": "El menú infantil está incluido en la tarifa de 40 € para niños de hasta 12 años. Para tronas, alergias o intolerancias, escríbenos por WhatsApp al +39 351 912 7047."
  },
  "fr": {
    "nyeTitle": "Réveillon en Famille 2027",
    "milano": "Milan",
    "dec31": "Jeudi 31 décembre 2026",
    "title": "Réveillon 2027 en Famille chez Carlsberg Øl Milan · Dîner Chantant et DJ (75 € · Enfants 40 €)",
    "sub": "Carlsberg Øl Milan · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20h30 – 03h00 · Adultes 75 € · Enfants jusqu’à 12 ans 40 €",
    "desc": "Fêtez le passage en 2027 avec toute votre famille sous les grandes voûtes historiques en briques de Carlsberg Øl Milan, au Bastioni di Porta Nuova 9 (quartier Porta Nuova / Corso Como, à 5 minutes à pied des métros M2 Moscova et M2/M5 Porta Garibaldi). Votre table reste réservée toute la soirée aux tarifs officiels vérifiés de 75 € par adulte et 40 € pour les enfants jusqu’à 12 ans : dîner servi à table, ambiance joyeuse de Cena Cantata en live appréciée des parents comme des enfants et adolescents, eau minérale, café, 1 bouteille de Vino Nobile di Montepulciano ou Vermentino di Gallura pour 4 adultes, coupe de prosecco à minuit, cotechino aux lentilles porte-bonheur et DJ set jusqu’à 03h00. Les enfants ont leur propre menu : une part de pizza en entrée, des pâtes à la sauce tomate, une escalope panée avec des frites et les boissons. Écrivez-nous sur WhatsApp au +39 351 912 7047 pour organiser de belles tablées familiales et des chaises hautes.",
    "music": "Cena Cantata italienne live conviviale pour parents, enfants et ados · Décompte de minuit et DJ Set jusqu'à 03h00",
    "dress": "Tenue de fête élégante et confortable pour adultes et enfants",
    "priceSum": "Adultes 75 € · Enfants jusqu’à 12 ans 40 € avec menu enfant · Dîner servi + Vin (1 bouteille / 4 adultes) + Cena Cantata familiale + DJ Set",
    "tierLabel": "Adultes · Dîner du Réveillon en Famille + Cena Cantata + DJ Set (dès 20h30)",
    "tierPrice": "75 € par adulte",
    "tierDesc": "Table réservée toute la soirée avec menu servi complet en quatre temps (trio d'entrées terre et mer, risotto Carnaroli aux cèpes et pistils de safran, entrecôte ribeye sur pierre de lave et pommes de terre nouvelles, tiramisù au pandoro et pépites de chocolat), eaux minérales, café, 1 bouteille de Montepulciano ou Vermentino pour 4 adultes, coupe de prosecco et lentilles à minuit, puis DJ set. Pour les enfants jusqu’à 12 ans, menu enfant à 40 € ; tablées familiales et chaises hautes via WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Enfants jusqu’à 12 ans · Menu Enfant + Place à la Table Familiale (dès 20h30)",
    "kidsTierPrice": "40 € par enfant (jusqu’à 12 ans)",
    "kidsTierDesc": "Tarif pour les enfants jusqu’à 12 ans inclus, avec une place à votre table familiale toute la soirée (20h30 – 03h00). Menu enfant : une part de pizza en entrée, des pâtes à la sauce tomate, une escalope panée avec des frites et les boissons. Ensuite, Cena Cantata en live et passage à minuit en famille. Pour les chaises hautes, allergies ou intolérances, écrivez-nous sur WhatsApp au +39 351 912 7047.",
    "highlights": [
      "Réveillon chaleureux pour familles, enfants et adolescents au Bastioni di Porta Nuova 9 avec table gardée toute la nuit",
      "Tarifs officiels vérifiés : 75 € par adulte (4 plats servis, eau, café, vin 1/4 et lentilles) et 40 € pour les enfants jusqu’à 12 ans",
      "1 bouteille de vin Montepulciano ou Vermentino incluse pour 4 adultes ainsi que la coupe de prosecco à minuit",
      "Menu enfant à 40 € jusqu’à 12 ans (une part de pizza, pâtes à la sauce tomate, escalope panée et frites, boissons) ; tablées familiales et chaises hautes via WhatsApp +39 351 912 7047"
    ],
    "source": "Menu et tarifs officiels confirmés Carlsberg Øl Milan (Bastioni di Porta Nuova 9, 31 décembre 2026 de 20h30 à 03h00) : dîner servi familial avec Cena Cantata et DJ set à 75 € par adulte (1 bouteille de vin pour 4 adultes, eau, café, prosecco et lentilles) et 40 € par enfant jusqu’à 12 ans avec menu enfant (une part de pizza, pâtes à la sauce tomate, escalope panée et frites, boissons). Tablées familiales et chaises hautes sur WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Accueil au Bastioni di Porta Nuova 9 et installation confortable aux tables familiales réservées",
      "21:00 Dîner de la Saint-Sylvestre servi à table au rythme convivial de la Cena Cantata en direct",
      "00:00 Décompte de minuit en famille, toast au prosecco pour les adultes et cotechino aux lentilles",
      "00:30 – 03:00 Soirée dansante avec DJ set tout en conservant votre table pour la famille"
    ],
    "menuTitle": "Menu Officiel Réveillon 2027 · Familles et Cena Cantata (75 €)",
    "menuBev": "Inclus dans le tarif adulte de 75 € : eaux minérales, café, 1 bouteille de Vino Nobile di Montepulciano ou Vermentino di Gallura pour 4 adultes et coupe de prosecco à minuit avec cotechino et lentilles. Les enfants jusqu’à 12 ans ont leur menu enfant à 40 €.",
    "courseLabels": [
      "Entrée",
      "Premier Plat",
      "Plat Principal",
      "Dessert",
      "Tradition de Minuit"
    ],
    "dishes": [
      "Noix de Saint-Jacques gratinées à la vénitienne, croquettes de pomme de terre au jambon Patanegra et panier de Parmigiano aux puntarelle, burrata et anchois de Cantabrie",
      "Risotto Carnaroli aux cèpes et pistils entiers de safran",
      "Ribeye de bœuf cuit sur pierre de lave, sauce chimichurri et pommes de terre nouvelles rôties",
      "Tiramisù au pandoro de Noël et éclats de chocolat noir",
      "Cotechino traditionnel aux lentilles du Nouvel An et coupe de prosecco pour le toast"
    ],
    "faqs": [
      [
        "Pourquoi Carlsberg Øl Milan convient-il particulièrement aux familles le soir du 31 décembre ?",
        "Les vastes salles voûtées offrent de l'espace et une vraie table réservée du début à la fin de la soirée, associant un repas servi de qualité à une ambiance chantante festive où parents, enfants et ados se sentent à l'aise."
      ],
      [
        "Combien coûte la soirée pour les adultes et les enfants jusqu’à 12 ans, et que comprend le menu enfant ?",
        "Les tarifs officiels vérifiés sont de 75 € par adulte et 40 € pour les enfants jusqu’à 12 ans inclus. Le tarif enfant comprend le menu enfant : une part de pizza en entrée, des pâtes à la sauce tomate, une escalope panée avec des frites et les boissons. Écrivez-nous à l’avance sur WhatsApp au +39 351 912 7047 : nous installons toute la famille à la même table et prévoyons les chaises hautes. Signalez-nous aussi les allergies ou intolérances."
      ],
      [
        "Que comprend exactement la formule à 75 € par personne ?",
        "Elle comprend votre table réservée dès 20h30, les quatre plats servis, l'eau, le café, 1 bouteille de vin Montepulciano ou Vermentino pour 4 adultes, le toast et les lentilles de minuit, la Cena Cantata live et le DJ set jusqu'à 03h00."
      ],
      [
        "Comment venir facilement en famille et réserver sa table ?",
        "L'établissement se situe Bastioni di Porta Nuova 9, tout près de Piazza XXV Aprile et Corso Como, à 5 minutes à pied des métros M2 Moscova et M2/M5 Porta Garibaldi. Réservation directe sur WhatsApp au +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Programme de la Soirée Familles 2027",
    "menusHeading": "Menus Officiels : Dîner Adulte à 75 € et Menu Enfant à 40 €",
    "conditionsHeading": "Accueil des Familles, Prestations et Accès Porta Nuova",
    "kidsMenuTitle": "Menu Enfant jusqu’à 12 ans (40 €)",
    "kidsCourseLabels": [
      "Entrée",
      "Premier Plat",
      "Plat Principal",
      "Boissons"
    ],
    "kidsDishes": [
      "Une part de pizza",
      "Pâtes à la sauce tomate",
      "Escalope panée et frites",
      "Boissons comprises"
    ],
    "kidsMenuNote": "Le menu enfant est compris dans le tarif de 40 € pour les enfants jusqu’à 12 ans. Pour les chaises hautes, allergies ou intolérances, écrivez-nous sur WhatsApp au +39 351 912 7047."
  },
  "de": {
    "nyeTitle": "Familiensilvester 2027",
    "milano": "Mailand",
    "dec31": "Donnerstag, 31. Dezember 2026",
    "title": "Silvester 2027 für Familien im Carlsberg Øl Mailand · Menü, Cena Cantata & DJ (75 € · Kinder 40 €)",
    "sub": "Carlsberg Øl Mailand · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Erwachsene 75 € · Kinder bis 12 J. 40 €",
    "desc": "Feiern Sie den 31. Dezember 2026 gemeinsam mit der ganzen Familie unter den weitläufigen historischen Backsteingewölben des Carlsberg Øl Mailand in den Bastioni di Porta Nuova 9 (Viertel Porta Nuova / Corso Como, 5 Gehminuten von M2 Moscova und M2/M5 Porta Garibaldi). Ihr Tisch bleibt den ganzen Abend für Sie reserviert: Zu den offiziell bestätigten Preisen von 75 € für Erwachsene und 40 € für Kinder bis einschließlich 12 Jahre erwarten Sie ein serviertes Silvestermenü, eine fröhliche italienische Cena Cantata mit Live-Musik für Eltern, Kinder und Jugendliche, Mineralwasser, Kaffee, 1 Flasche Vino Nobile di Montepulciano oder Vermentino di Gallura je 4 Erwachsene, Prosecco-Anstoß und Linsen mit Cotechino um Mitternacht sowie ein DJ-Set bis 03:00 Uhr. Für die Kinder gibt es ein eigenes Menü: ein Stück Pizza als Vorspeise, Nudeln mit Tomatensoße, Schnitzel mit Pommes und Getränke. Schreiben Sie uns per WhatsApp unter +39 351 912 7047 für gemütliche Familientafeln und Kinderhochstühle.",
    "music": "Fröhliche italienische Live-Cena-Cantata für Eltern, Kinder & Jugendliche · Mitternachts-Countdown & DJ-Set bis 03:00",
    "dress": "Festlich-bequeme Abendgarderobe für Erwachsene, Jugendliche und Kinder",
    "priceSum": "Erwachsene 75 € · Kinder bis 12 Jahre 40 € mit Kindermenü · Serviertes Menü + Wein (1 Fl. / 4 Erw.) + Familien-Cena-Cantata + DJ-Set",
    "tierLabel": "Erwachsene · Serviertes Silvestermenü für Familien & Gruppen + Cena Cantata + DJ-Set (ab 20:30)",
    "tierPrice": "75 € pro Erwachsenem",
    "tierDesc": "Fester Sitzplatz am reservierten Tisch für den gesamten Abend mit serviertem Vier-Gänge-Menü (dreiteilige Vorspeise, Carnaroli-Risotto mit Steinpilzen und Safranfäden, Rinder-Ribeye vom Lavastein mit jungen Kartoffeln, Pandoro-Tiramisù mit Schokotropfen), Wasser, Kaffee, 1 Flasche Montepulciano- oder Vermentino-Wein je 4 Erwachsene, Mitternachts-Prosecco mit Cotechino und Linsen sowie DJ-Set. Für Kinder bis 12 Jahre gibt es das Kindermenü für 40 €; Familientische und Hochstühle über WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Kinder bis 12 Jahre · Kindermenü + Platz am Familientisch (ab 20:30)",
    "kidsTierPrice": "40 € pro Kind (bis 12 Jahre)",
    "kidsTierDesc": "Tarif für Kinder bis einschließlich 12 Jahre, mit Sitzplatz am Familientisch für den ganzen Abend (20:30 – 03:00). Kindermenü: ein Stück Pizza als Vorspeise, Nudeln mit Tomatensoße, Schnitzel mit Pommes und Getränke. Danach Cena Cantata live und Mitternacht mit der ganzen Familie. Für Hochstühle, Allergien oder Unverträglichkeiten schreiben Sie uns per WhatsApp unter +39 351 912 7047.",
    "highlights": [
      "Herzliches, entspanntes Silvester für Familien mit Kindern und Teenagern in den Bastioni di Porta Nuova 9 mit eigenem Tisch",
      "Bestätigte offizielle Preise: 75 € pro Erwachsenem (4 servierte Gänge, Wasser, Kaffee, Wein 1/4, Mitternachtslinsen) und 40 € für Kinder bis 12 Jahre",
      "1 Flasche Vino Nobile di Montepulciano oder Vermentino di Gallura je 4 Erwachsene sowie Prosecco um Mitternacht inklusive",
      "Kindermenü für 40 € bis 12 Jahre (ein Stück Pizza, Nudeln mit Tomatensoße, Schnitzel mit Pommes und Getränke); Familientische und Hochstühle über WhatsApp +39 351 912 7047"
    ],
    "source": "Offiziell bestätigte Speise- und Preiskarte Carlsberg Øl Mailand (Bastioni di Porta Nuova 9, 31. Dezember 2026, 20:30–03:00): serviertes Familiensilvester mit Cena Cantata und DJ-Set zu 75 € für Erwachsene (inkl. 1 Flasche Wein je 4 Erwachsene, Wasser, Kaffee, Prosecco und Linsen) sowie 40 € für Kinder bis 12 Jahre mit Kindermenü (ein Stück Pizza, Nudeln mit Tomatensoße, Schnitzel mit Pommes und Getränke). Familientafeln und Hochstühle per WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Einlass in den Bastioni di Porta Nuova 9 und entspanntes Platznehmen an den reservierten Familientischen",
      "21:00 Serviertes Vier-Gänge-Silvestermenü begleitet von fröhlicher italienischer Live-Cena-Cantata",
      "00:00 Gemeinsamer Familien-Countdown, Prosecco-Anstoß für Erwachsene und traditioneller Cotechino mit Linsen",
      "00:30 – 03:00 Neujahrsfeier mit DJ-Set, während Ihr Tisch als ruhiger Rückzugsort erhalten bleibt"
    ],
    "menuTitle": "Offizielles Familiensilvester-Menü 2027 · Cena Cantata & DJ-Set (75 €)",
    "menuBev": "Im Erwachsenenpreis von 75 € enthalten: Mineralwasser, Kaffee, 1 Flasche Vino Nobile di Montepulciano oder Vermentino di Gallura je 4 Erwachsene sowie ein Glas Prosecco um Mitternacht zu Cotechino und Linsen. Für Kinder bis 12 Jahre gibt es das Kindermenü für 40 €.",
    "courseLabels": [
      "Vorspeise",
      "Erster Gang",
      "Hauptgang",
      "Dessert",
      "Mitternachtstradition"
    ],
    "dishes": [
      "Nach venezianischer Art gratinierte Jakobsmuscheln, Patanegra-Kartoffelkroketten am Spieß sowie Parmigiano-Körbchen mit Puntarelle, Burrata und kantabrischen Sardellen",
      "Carnaroli-Risotto mit Steinpilzen und echten Safranfäden",
      "Auf Lavastein gegrilltes Rinder-Ribeye mit Chimichurri-Sauce und jungen Ofenkartoffeln",
      "Weihnachtliches Pandoro-Tiramisù mit Zartbitterschokoladentropfen",
      "Traditioneller Cotechino mit Glückslinsen und Prosecco-Flûte zum Neujahrsgruß"
    ],
    "faqs": [
      [
        "Warum eignet sich das Carlsberg Øl Mailand besonders gut für Familien an Silvester?",
        "Die großzügigen Gewölbesäle bieten viel Platz am eigenen Tisch für den gesamten Abend und verbinden ein ruhiges, serviertes Essen mit fröhlicher italienischer Live-Musik, bei der sich Eltern wie Kinder wohlfühlen."
      ],
      [
        "Was kostet der Abend für Erwachsene und Kinder bis 12 Jahre, und was gibt es im Kindermenü?",
        "Die offiziell bestätigten Tarife betragen 75 € für Erwachsene und 40 € für Kinder bis einschließlich 12 Jahre. Im Kinderpreis ist das Kindermenü enthalten: ein Stück Pizza als Vorspeise, Nudeln mit Tomatensoße, Schnitzel mit Pommes und Getränke. Schreiben Sie uns vorab per WhatsApp unter +39 351 912 7047, dann setzen wir die ganze Familie an einen Tisch und stellen Hochstühle bereit. Geben Sie uns dabei auch Allergien oder Unverträglichkeiten durch."
      ],
      [
        "Was ist im Ticketpreis von 75 € pro Person alles inbegriffen?",
        "Inbegriffen sind der reservierte Tisch ab 20:30 Uhr, vier servierte Gänge, Wasser, Kaffee, 1 Flasche Montepulciano- oder Vermentino-Wein je 4 Erwachsene, Mitternachts-Prosecco und Linsen, die Live-Cena-Cantata und das DJ-Set bis 03:00 Uhr."
      ],
      [
        "Wie erreicht man das Lokal bequem mit Kindern und wie reserviert man?",
        "Das Restaurant liegt in den Bastioni di Porta Nuova 9 direkt an der Piazza XXV Aprile / Corso Como, 5 Gehminuten von M2 Moscova, M2/M5 Porta Garibaldi und Parkhäusern entfernt. Reservierung über WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Zeitplan Familiensilvester 2027",
    "menusHeading": "Offizielle Menüs: Silvestermenü für Erwachsene 75 € und Kindermenü 40 €",
    "conditionsHeading": "Familienservice, Leistungen & Anfahrt Porta Nuova",
    "kidsMenuTitle": "Kindermenü bis 12 Jahre (40 €)",
    "kidsCourseLabels": [
      "Vorspeise",
      "Erster Gang",
      "Hauptgang",
      "Getränke"
    ],
    "kidsDishes": [
      "Ein Stück Pizza",
      "Nudeln mit Tomatensoße",
      "Schnitzel mit Pommes",
      "Getränke inklusive"
    ],
    "kidsMenuNote": "Das Kindermenü ist im Preis von 40 € für Kinder bis 12 Jahre enthalten. Für Hochstühle, Allergien oder Unverträglichkeiten schreiben Sie uns per WhatsApp unter +39 351 912 7047."
  },
  "pt": {
    "nyeTitle": "Réveillon em Família 2027",
    "milano": "Milão",
    "dec31": "Quinta-feira, 31 de dezembro de 2026",
    "title": "Réveillon 2027 para Famílias no Carlsberg Øl Milão · Ceia Cantada e DJ (75 € · Crianças 40 €)",
    "sub": "Carlsberg Øl Milão · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Adultos 75 € · Crianças até 12 anos 40 €",
    "desc": "Comemore a virada para 2027 com toda a família nos amplos salões históricos em abóbadas de tijolos do Carlsberg Øl Milão, em Bastioni di Porta Nuova 9 (região de Porta Nuova / Corso Como, a 5 minutos a pé das estações M2 Moscova e M2/M5 Porta Garibaldi). A mesa fica reservada a noite inteira pelas tarifas oficiais verificadas de 75 € por adulto e 40 € para crianças de até 12 anos, reunindo ceia servida, Cena Cantata ao vivo alegre e acolhedora para pais, avós, crianças e adolescentes, água mineral, café, 1 garrafa de vinho Vino Nobile di Montepulciano ou Vermentino di Gallura a cada 4 adultos, brinde de meia-noite com prosecco, lentilhas com cotechino e DJ set até as 03:00. As crianças têm o próprio cardápio: uma fatia de pizza de entrada, macarrão ao molho de tomate, filé à milanesa com batata frita e bebidas. Chame no WhatsApp +39 351 912 7047 para organizar mesas familiares espaçosas e cadeirões infantis.",
    "music": "Cena Cantata italiana ao vivo para pais, crianças e jovens · Contagem regressiva e DJ Set até 03:00",
    "dress": "Traje festivo confortável de Ano-Novo para adultos e crianças",
    "priceSum": "Adultos 75 € · Crianças até 12 anos 40 € com cardápio infantil · Ceia servida + Vinho (1 garrafa / 4 adultos) + Cena Cantata familiar + DJ Set",
    "tierLabel": "Adultos · Ceia Servida para Famílias e Grupos + Cena Cantata + DJ Set (a partir das 20:30)",
    "tierPrice": "75 € por adulto",
    "tierDesc": "Mesa reservada durante toda a noite com menu completo servido em quatro pratos (trio de entradas mar e terra, risoto Carnaroli com cogumelos porcini e pistilos de açafrão, ribeye bovino na pedra vulcânica com batatas novas, tiramisù de pandoro com gotas de chocolate), água, café, 1 garrafa de Montepulciano ou Vermentino a cada 4 adultos, prosecco e lentilhas à meia-noite e DJ set. Para crianças de até 12 anos, cardápio infantil de 40 €; mesas para famílias e cadeirões pelo WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Crianças até 12 anos · Cardápio Infantil + Lugar na Mesa da Família (a partir das 20:30)",
    "kidsTierPrice": "40 € por criança (até 12 anos)",
    "kidsTierDesc": "Tarifa para crianças de até 12 anos inclusive, com lugar na mesa da família durante toda a noite (20:30 – 03:00). Cardápio infantil: uma fatia de pizza de entrada, macarrão ao molho de tomate, filé à milanesa com batata frita e bebidas. Depois, Cena Cantata ao vivo e a meia-noite em família. Para cadeirões, alergias ou intolerâncias, chame no WhatsApp +39 351 912 7047.",
    "highlights": [
      "Virada de ano acolhedora para famílias com crianças e adolescentes em Bastioni di Porta Nuova 9 com mesa a noite toda",
      "Tarifas oficiais verificadas: 75 € por adulto (4 pratos servidos, água, café, vinho 1/4 e lentilhas) e 40 € para crianças de até 12 anos",
      "Inclui 1 garrafa de vinho Montepulciano ou Vermentino a cada 4 adultos e taça de prosecco no brinde da virada",
      "Cardápio infantil de 40 € para crianças até 12 anos (uma fatia de pizza, macarrão ao molho de tomate, filé à milanesa com batata frita e bebidas); mesas familiares e cadeirões pelo WhatsApp +39 351 912 7047"
    ],
    "source": "Cardápio e tarifas oficiais confirmados do Carlsberg Øl Milão (Bastioni di Porta Nuova 9, 31 de dezembro de 2026, 20:30–03:00): ceia servida para famílias com Cena Cantata e DJ set por 75 € adultos (1 garrafa de vinho a cada 4 adultos, água, café, prosecco e lentilhas) e 40 € crianças até 12 anos com cardápio infantil (uma fatia de pizza, macarrão ao molho de tomate, filé à milanesa com batata frita e bebidas). Mesas familiares e cadeirões via WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Abertura da casa em Bastioni di Porta Nuova 9 e acomodação tranquila nas mesas familiares reservadas",
      "21:00 Ceia servida de quatro etapas acompanhada pelo clima musical alegre da Cena Cantata ao vivo",
      "00:00 Contagem regressiva em família, brinde com prosecco para os adultos e tradicional cotechino com lentilhas",
      "00:30 – 03:00 Festa de Ano-Novo com DJ set mantendo a mesa reservada para o conforto da família"
    ],
    "menuTitle": "Menu Oficial de Réveillon 2027 · Famílias e Cena Cantata (75 €)",
    "menuBev": "Incluso no valor adulto de 75 €: água mineral, café, 1 garrafa de Vino Nobile di Montepulciano ou Vermentino di Gallura a cada 4 adultos e taça de prosecco à meia-noite com cotechino e lentilhas. As crianças de até 12 anos têm o próprio cardápio infantil de 40 €.",
    "courseLabels": [
      "Entrada",
      "Primeiro Prato",
      "Prato Principal",
      "Sobremesa",
      "Tradição da Meia-Noite"
    ],
    "dishes": [
      "Vieiras gratinadas à veneziana, croquetes de batata com presunto Patanegra no espeto e cestinha de Parmigiano com puntarelle, burrata e anchovas do Cantábrico",
      "Risoto Carnaroli com cogumelos porcini e pistilos de açafrão",
      "Ribeye bovino grelhado na pedra vulcânica com molho chimichurri e batatinhas assadas",
      "Tiramisù de pandoro natalino com gotas de chocolate meio amargo",
      "Cotechino tradicional italiano com lentilhas de boa sorte e taça de prosecco para brindar"
    ],
    "faqs": [
      [
        "Por que o Carlsberg Øl Milão funciona tão bem para famílias com crianças e adolescentes no Réveillon?",
        "Os salões amplos garantem mesa própria e confortável durante toda a noite, combinando jantar servido de verdade com música ao vivo descontraída em que pais e filhos aproveitam juntos sem aperto."
      ],
      [
        "Quanto custa para adultos e crianças até 12 anos, e o que tem no cardápio infantil?",
        "As tarifas oficiais verificadas da casa são 75 € por adulto e 40 € para crianças de até 12 anos inclusive. A tarifa infantil inclui o cardápio infantil: uma fatia de pizza de entrada, macarrão ao molho de tomate, filé à milanesa com batata frita e bebidas. Avisando antes pelo WhatsApp +39 351 912 7047, colocamos toda a família na mesma mesa e preparamos os cadeirões; conte também se há alergias ou intolerâncias."
      ],
      [
        "O que está incluído no valor de 75 € por pessoa?",
        "Inclui mesa reservada desde as 20:30, ceia servida em quatro etapas, água, café, 1 garrafa de vinho Montepulciano ou Vermentino a cada 4 adultos, lentilhas e prosecco à meia-noite, Cena Cantata ao vivo e DJ set até as 03:00."
      ],
      [
        "Como chegar facilmente com a família e confirmar a reserva?",
        "O restaurante fica em Bastioni di Porta Nuova 9, ao lado da Piazza XXV Aprile e Corso Como, a 5 minutos a pé do metrô M2 Moscova e M2/M5 Porta Garibaldi. Reserve diretamente pelo WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Programação de Réveillon 2027 para Famílias",
    "menusHeading": "Menus Oficiais: Ceia Adulto 75 € e Cardápio Infantil 40 €",
    "conditionsHeading": "Estrutura Familiar, O Que Inclui e Acesso Porta Nuova",
    "kidsMenuTitle": "Cardápio Infantil até 12 anos (40 €)",
    "kidsCourseLabels": [
      "Entrada",
      "Primeiro Prato",
      "Prato Principal",
      "Bebidas"
    ],
    "kidsDishes": [
      "Uma fatia de pizza",
      "Macarrão ao molho de tomate",
      "Filé à milanesa com batata frita",
      "Bebidas incluídas"
    ],
    "kidsMenuNote": "O cardápio infantil está incluído na tarifa de 40 € para crianças de até 12 anos. Para cadeirões, alergias ou intolerâncias, chame no WhatsApp +39 351 912 7047."
  },
  "nl": {
    "nyeTitle": "Familie Oud & Nieuw 2027",
    "milano": "Milaan",
    "dec31": "Donderdag 31 december 2026",
    "title": "Oud & Nieuw 2027 voor Gezinnen bij Carlsberg Øl Milaan · Diner, Cena Cantata & DJ (75 € · Kids 40 €)",
    "sub": "Carlsberg Øl Milaan · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Volwassenen 75 € · Kinderen t/m 12 jaar 40 €",
    "desc": "Vier oudejaarsavond 2026 samen met het hele gezin onder de ruime historische bakstenen gewelven van Carlsberg Øl Milaan aan Bastioni di Porta Nuova 9 (wijk Porta Nuova / Corso Como, op 5 minuten lopen van metro M2 Moscova en M2/M5 Porta Garibaldi). Jullie eigen tafel blijft de hele avond gereserveerd tegen de officieel bevestigde tarieven van 75 € per volwassene en 40 € voor kinderen t/m 12 jaar: een uitgeserveerd diner, een vrolijke Italiaanse Cena Cantata met livemuziek voor ouders, kinderen en tieners, mineraalwater, koffie, 1 fles Vino Nobile di Montepulciano of Vermentino di Gallura per 4 volwassenen, prosecco en traditionele linzen met cotechino om middernacht en een DJ-set tot 03:00 uur. De kinderen krijgen hun eigen menu: een stukje pizza vooraf, pasta met tomatensaus, schnitzel met friet en drinken. Stuur een bericht via WhatsApp naar +39 351 912 7047 voor ruime familietafels en kinderstoelen.",
    "music": "Vrolijke live Cena Cantata voor ouders, kinderen en tieners · Aftellen om middernacht & DJ-set tot 03:00",
    "dress": "Feestelijk en comfortabel voor volwassenen, tieners en kinderen",
    "priceSum": "Volwassenen 75 € · Kinderen t/m 12 jaar 40 € met kindermenu · Uitgeserveerd diner + Wijn (1 fles / 4 volw.) + Familie Cena Cantata + DJ-set",
    "tierLabel": "Volwassenen · Uitgeserveerd Oudejaarsdiner voor Gezinnen & Groepen + Cena Cantata + DJ-Set (vanaf 20:30)",
    "tierPrice": "75 € per volwassene",
    "tierDesc": "Eigen gereserveerde tafel voor de hele avond met vier uitgeserveerde gangen (drievoudig voorgerecht, Carnaroli-risotto met eekhoorntjesbrood en saffraan, runderribeye van de lavasteen met krieltjes, pandoro-tiramisù met chocoladedruppels), water, koffie, 1 fles Montepulciano- of Vermentino-wijn per 4 volwassenen, prosecco met cotechino en linzen om middernacht en DJ-set. Voor kinderen t/m 12 jaar is er het kindermenu van 40 €; familietafels en kinderstoelen af te stemmen via WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Kinderen t/m 12 jaar · Kindermenu + Plek aan de Familietafel (vanaf 20:30)",
    "kidsTierPrice": "40 € per kind (t/m 12 jaar)",
    "kidsTierDesc": "Tarief voor kinderen tot en met 12 jaar, met een eigen plek aan jullie familietafel voor de hele avond (20:30 – 03:00). Kindermenu: een stukje pizza vooraf, pasta met tomatensaus, schnitzel met friet en drinken. Daarna live Cena Cantata en middernacht met het hele gezin. Stuur voor kinderstoelen, allergieën of intoleranties een bericht via WhatsApp naar +39 351 912 7047.",
    "highlights": [
      "Gastvrij Oud & Nieuw voor gezinnen met kinderen en tieners aan Bastioni di Porta Nuova 9 met een vaste tafel de hele avond",
      "Officieel bevestigde tarieven: 75 € per volwassene (4 uitgeserveerde gangen, water, koffie, wijn 1/4 en linzen) en 40 € voor kinderen t/m 12 jaar",
      "Inclusief 1 fles Montepulciano- of Vermentino-wijn per 4 volwassenen en een glas prosecco bij de jaarwisseling",
      "Kindermenu van 40 € voor kinderen t/m 12 jaar (een stukje pizza, pasta met tomatensaus, schnitzel met friet en drinken); familietafels en kinderstoelen via WhatsApp +39 351 912 7047"
    ],
    "source": "Officieel bevestigd menu en tarieven 2027 van Carlsberg Øl Milaan (Bastioni di Porta Nuova 9, 31 december 2026, 20:30–03:00): uitgeserveerd familiediner met Cena Cantata en DJ-set voor 75 € per volwassene (incl. 1 fles wijn per 4 volwassenen, water, koffie, prosecco en linzen) en 40 € voor kinderen t/m 12 jaar met kindermenu (een stukje pizza, pasta met tomatensaus, schnitzel met friet en drinken). Familietafels en kinderstoelen via WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Ontvangst aan Bastioni di Porta Nuova 9 en rustig plaatsnemen aan jullie gereserveerde familietafel",
      "21:00 Uitgeserveerd viergangendiner met gezellige Italiaanse Cena Cantata livemuziek voor jong en oud",
      "00:00 Samen aftellen naar middernacht, proosten met prosecco en traditionele cotechino met linzen",
      "00:30 – 03:00 Nieuwjaarsfeest met DJ-set terwijl jullie eigen tafel de hele nacht beschikbaar blijft"
    ],
    "menuTitle": "Officieel Familie Oudejaarsmenu 2027 · Cena Cantata & DJ-Set (75 €)",
    "menuBev": "Inbegrepen bij het volwassenentarief van 75 €: mineraalwater, koffie, 1 fles Vino Nobile di Montepulciano of Vermentino di Gallura per 4 volwassenen en een glas prosecco om middernacht met cotechino en linzen. Kinderen t/m 12 jaar krijgen het kindermenu voor 40 €.",
    "courseLabels": [
      "Voorgerecht",
      "Tussengerecht",
      "Hoofdgerecht",
      "Nagerecht",
      "Middernachttraditie"
    ],
    "dishes": [
      "Venetiaans gegratineerde sint-jakobsschelpen, aardappelkroketjes met Patanegra op een prikker en een Parmigiano-mandje met puntarelle, burrata en Cantabrische ansjovis",
      "Carnaroli-risotto met eekhoorntjesbrood en echte saffraandraadjes",
      "Op lavasteen gegrilde runderribeye met chimichurri en geroosterde nieuwe aardappeltjes",
      "Feestelijke pandoro-tiramisù met pure chocoladedruppels",
      "Traditionele cotechino met gelukslinzen en een glas prosecco om te proosten"
    ],
    "faqs": [
      [
        "Waarom past Carlsberg Øl Milaan zo goed bij gezinnen op oudejaarsavond?",
        "De ruime zalen met bakstenen gewelven bieden volop plek aan jullie eigen vaste tafel voor de hele avond, met een rustig uitgeserveerd diner en vrolijke Italiaanse meezingmuziek voor alle leeftijden."
      ],
      [
        "Wat kost het voor volwassenen en kinderen t/m 12 jaar, en wat staat er op het kindermenu?",
        "De officieel geverifieerde tarieven bedragen 75 € per volwassene en 40 € voor kinderen tot en met 12 jaar. Bij het kindertarief hoort het kindermenu: een stukje pizza vooraf, pasta met tomatensaus, schnitzel met friet en drinken. Stuur vooraf een bericht naar WhatsApp +39 351 912 7047, dan zetten wij het hele gezin aan één tafel en zorgen we voor kinderstoelen. Laat ons ook weten of er allergieën of intoleranties zijn."
      ],
      [
        "Wat zit er precies inbegrepen bij de prijs van 75 € per persoon?",
        "Je krijgt een gereserveerde tafel vanaf 20:30 uur, vier uitgeserveerde gangen, water, koffie, 1 fles Montepulciano of Vermentino per 4 volwassenen, prosecco en linzen om middernacht, de live Cena Cantata en de DJ-set tot 03:00 uur."
      ],
      [
        "Hoe bereik je het restaurant makkelijk met kinderen en hoe reserveer je?",
        "Carlsberg Øl ligt aan Bastioni di Porta Nuova 9 vlak bij Piazza XXV Aprile en Corso Como, op 5 minuten wandelen van metro M2 Moscova en M2/M5 Porta Garibaldi. Reserveren gaat rechtstreeks via WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Programma Familie Oud & Nieuw 2027",
    "menusHeading": "Officiële Menu's: Diner Volwassenen 75 € en Kindermenu 40 €",
    "conditionsHeading": "Gezinscomfort, Wat is Inbegrepen & Bereikbaarheid",
    "kidsMenuTitle": "Kindermenu t/m 12 jaar (40 €)",
    "kidsCourseLabels": [
      "Voorgerecht",
      "Tussengerecht",
      "Hoofdgerecht",
      "Drinken"
    ],
    "kidsDishes": [
      "Een stukje pizza",
      "Pasta met tomatensaus",
      "Schnitzel met friet",
      "Drinken inbegrepen"
    ],
    "kidsMenuNote": "Het kindermenu is inbegrepen bij het tarief van 40 € voor kinderen t/m 12 jaar. Stuur voor kinderstoelen, allergieën of intoleranties een bericht via WhatsApp naar +39 351 912 7047."
  },
  "ru": {
    "nyeTitle": "Семейный Новый год 2027",
    "milano": "Милан",
    "dec31": "Четверг, 31 декабря 2026 года",
    "title": "Семейный Новый год 2027 в Carlsberg Øl Милан · Ужин, Cena Cantata и DJ (75 € · Дети 40 €)",
    "sub": "Carlsberg Øl Милан · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Взрослые 75 € · Дети до 12 лет 40 €",
    "desc": "Встретьте 2027 год всей семьёй в просторных залах со старинными кирпичными сводами ресторана Carlsberg Øl в Милане по адресу Bastioni di Porta Nuova 9 (район Porta Nuova / Corso Como, 5 минут пешком от метро M2 Moscova и M2/M5 Porta Garibaldi). Ваш стол остаётся за вами на весь вечер по официальным подтверждённым тарифам 75 € для взрослых и 40 € для детей до 12 лет включительно: праздничный ужин с обслуживанием за столом, тёплая музыкальная программа Cena Cantata для родителей, детей и подростков, минеральная вода, кофе, 1 бутылка вина Vino Nobile di Montepulciano или Vermentino di Gallura на каждых 4 взрослых, полуночный бокал просекко, традиционный котекино с чечевицей и DJ-сет до 03:00. У детей своё меню: кусочек пиццы на закуску, паста с томатным соусом, шницель с картофелем фри и напитки. Напишите нам в WhatsApp +39 351 912 7047, чтобы подготовить удобный семейный стол и детские стульчики.",
    "music": "Живая итальянская программа Cena Cantata для родителей, детей и подростков · Бой курантов и DJ-сет до 03:00",
    "dress": "Нарядный и удобный вечерний стиль для взрослых и детей",
    "priceSum": "Взрослые 75 € · Дети до 12 лет 40 € с детским меню · Ужин с подачей + Вино (1 бут. / 4 взр.) + Семейная Cena Cantata + DJ-сет",
    "tierLabel": "Взрослые · Семейный новогодний ужин с подачей + Cena Cantata + DJ-сет (с 20:30)",
    "tierPrice": "75 € за взрослого",
    "tierDesc": "Закреплённый стол на всю ночь и полный ужин из четырёх перемен (трио закусок из морепродуктов и мясных деликатесов, ризотто Карнароли с белыми грибами и шафраном, стейк рибай на лавовом камне с молодым картофелем, тирамису из пандоро с каплями шоколада), вода, кофе, 1 бутылка вина Montepulciano или Vermentino на 4 взрослых, просекко и чечевица с котекино в полночь, затем DJ-сет. Для детей до 12 лет детское меню за 40 €; семейная рассадка и детские стульчики по запросу в WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Дети до 12 лет · Детское меню + место за семейным столом (с 20:30)",
    "kidsTierPrice": "40 € за ребёнка (до 12 лет)",
    "kidsTierDesc": "Тариф для детей до 12 лет включительно, с местом за вашим семейным столом на весь вечер (20:30 – 03:00). Детское меню: кусочек пиццы на закуску, паста с томатным соусом, шницель с картофелем фри и напитки. Потом живая Cena Cantata и встреча Нового года всей семьёй. Если нужен детский стульчик или есть аллергия либо непереносимость, напишите нам в WhatsApp +39 351 912 7047.",
    "highlights": [
      "Уютная новогодняя ночь для семей с детьми и подростками на Bastioni di Porta Nuova 9 с собственным столом до конца вечера",
      "Официальные тарифы: 75 € для взрослых (4 подачи ужина, вода, кофе, вино 1/4, чечевица) и 40 € для детей до 12 лет включительно",
      "Включена 1 бутылка вина Montepulciano или Vermentino на каждых 4 взрослых и бокал просекко в полночь",
      "Детское меню за 40 € для детей до 12 лет (кусочек пиццы, паста с томатным соусом, шницель с картофелем фри и напитки); семейные столы и детские стульчики через WhatsApp +39 351 912 7047"
    ],
    "source": "Официально подтверждённое меню и прайс Carlsberg Øl Милан (Bastioni di Porta Nuova 9, 31 декабря 2026, 20:30–03:00): семейный ужин с подачей, программой Cena Cantata и DJ-сетом по тарифу 75 € для взрослых (1 бутылка вина на 4 взрослых, вода, кофе, просекко и чечевица) и 40 € для детей до 12 лет с детским меню (кусочек пиццы, паста с томатным соусом, шницель с картофелем фри и напитки). Семейные столы и стульчики через WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Сбор гостей на Bastioni di Porta Nuova 9 и спокойная рассадка за забронированными семейными столами",
      "21:00 Праздничный ужин из четырёх блюд под весёлые живые итальянские песни Cena Cantata",
      "00:00 Встреча полуночи всей семьёй, тост с просекко для взрослых и традиционный котекино с чечевицей",
      "00:30 – 03:00 Новогодний DJ-сет с сохранением вашего семейного стола на весь вечер"
    ],
    "menuTitle": "Официальное семейное меню Нового года 2027 · Cena Cantata и DJ (75 €)",
    "menuBev": "В тариф взрослого 75 € входят: минеральная вода, кофе, 1 бутылка Vino Nobile di Montepulciano или Vermentino di Gallura на каждых 4 взрослых и бокал просекко в полночь с котекино и чечевицей. Для детей до 12 лет есть своё детское меню за 40 €.",
    "courseLabels": [
      "Закуска",
      "Первое блюдо",
      "Основное блюдо",
      "Десерт",
      "Полуночная традиция"
    ],
    "dishes": [
      "Запечённые гребешки по-венециански, картофельные крокеты с хамоном Патанегра на шпажке и корзиночка из пармезана с пунтарелле, бурратой и кантабрийскими анчоусами",
      "Ризотто Карнароли с белыми грибами и тычинками шафрана",
      "Говяжий рибай на лавовом камне с соусом чимичурри и запечённым молодым картофелем",
      "Праздничный тирамису на основе пандоро с каплями тёмного шоколада",
      "Традиционный новогодний котекино с чечевицей на удачу и бокал просекко для тоста"
    ],
    "faqs": [
      [
        "Почему Carlsberg Øl в Милане отлично подходит для встречи Нового года с детьми и подростками?",
        "В просторных сводчатых залах за вашей семьёй весь вечер закреплён удобный стол, а дружелюбный музыкальный формат Cena Cantata одинаково радует и взрослых, и детей без клубной тесноты."
      ],
      [
        "Сколько стоит вечер для взрослых и детей до 12 лет и что входит в детское меню?",
        "Официально подтверждённые тарифы ресторана составляют 75 € для взрослых и 40 € для детей до 12 лет включительно. В детский тариф входит детское меню: кусочек пиццы на закуску, паста с томатным соусом, шницель с картофелем фри и напитки. Напишите заранее в WhatsApp +39 351 912 7047, и мы посадим всю семью за один стол и подготовим детские стульчики. Сообщите нам также об аллергии или непереносимости."
      ],
      [
        "Что именно входит в билет за 75 € с человека?",
        "Входят стол с 20:30 на весь вечер, четыре подачи ужина, вода, кофе, 1 бутылка вина Montepulciano или Vermentino на 4 взрослых, полуночное просекко с чечевицей, живое шоу Cena Cantata и DJ-сет до 03:00."
      ],
      [
        "Как удобно добраться с семьёй и забронировать стол?",
        "Ресторан расположен по адресу Bastioni di Porta Nuova 9 рядом с Piazza XXV Aprile и Corso Como, в 5 минутах ходьбы от метро M2 Moscova и M2/M5 Porta Garibaldi. Бронирование в WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Расписание семейного Нового года 2027",
    "menusHeading": "Официальные меню: ужин для взрослых 75 € и детское меню 40 €",
    "conditionsHeading": "Удобства для семей, что включено и как добраться",
    "kidsMenuTitle": "Детское меню до 12 лет (40 €)",
    "kidsCourseLabels": [
      "Закуска",
      "Первое блюдо",
      "Основное блюдо",
      "Напитки"
    ],
    "kidsDishes": [
      "Кусочек пиццы",
      "Паста с томатным соусом",
      "Шницель с картофелем фри",
      "Напитки включены"
    ],
    "kidsMenuNote": "Детское меню входит в тариф 40 € для детей до 12 лет. Если нужен детский стульчик или есть аллергия либо непереносимость, напишите нам в WhatsApp +39 351 912 7047."
  },
  "tr": {
    "nyeTitle": "Ailece Yılbaşı 2027",
    "milano": "Milano",
    "dec31": "31 Aralık 2026 Perşembe",
    "title": "Carlsberg Øl Milano Aile Yılbaşı 2027 · Servisli Yemek, Cena Cantata ve DJ (75 € · Çocuk 40 €)",
    "sub": "Carlsberg Øl Milano · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Yetişkin 75 € · 12 yaşa kadar çocuk 40 €",
    "desc": "2027 yılını tüm ailenizle birlikte Carlsberg Øl Milano'nun Bastioni di Porta Nuova 9 adresindeki geniş tarihi tuğla tonozlu salonlarında karşılayın (Porta Nuova / Corso Como bölgesi, M2 Moscova ve M2/M5 Porta Garibaldi metrolarına yürüyerek 5 dakika). Doğrulanmış resmî yetişkin 75 € ve 12 yaşına kadar çocuklar için 40 € tarifeleriyle masanız gece boyunca size ayrılır: servisli yılbaşı yemeği, ebeveynlerin, çocukların ve gençlerin keyifle katılabileceği neşeli canlı İtalyan Cena Cantata müzik programı, su, kahve, her 4 yetişkine 1 şişe Vino Nobile di Montepulciano veya Vermentino di Gallura şarabı, gece yarısı prosecco ikramı, geleneksel mercimekli cotechino ve 03:00'e kadar DJ performansı dahildir. Çocuklar için ayrı bir menü var: başlangıç olarak bir dilim pizza, domates soslu makarna, patates kızartmalı şinitzel ve içecekler. Rahat aile masaları ve mama sandalyeleri için WhatsApp +39 351 912 7047 hattımıza yazabilirsiniz.",
    "music": "Yetişkinler, çocuklar ve gençler için neşeli canlı Cena Cantata · Gece yarısı geri sayımı ve 03:00'e kadar DJ Set",
    "dress": "Yetişkinler ve çocuklar için şık ve rahat yılbaşı kıyafeti",
    "priceSum": "Yetişkin 75 € · 12 yaşa kadar çocuk 40 € (çocuk menüsü dahil) · Servisli yemek + Şarap (4 yetişkine 1 şişe) + Aile dostu Cena Cantata + DJ Set",
    "tierLabel": "Yetişkinler · Aileler ve Gruplar İçin Servisli Yılbaşı Yemeği + Cena Cantata + DJ Set (20:30'dan itibaren)",
    "tierPrice": "Yetişkin başı 75 €",
    "tierDesc": "Gece boyu ayrılmış masa ve dört aşamalı servisli menü (deniz ve kara başlangıç üçlemesi, porcini mantarlı ve safranlı Carnaroli risotto, lav taşında dana ribeye ve taze fırın patates, çikolata damlalı pandoro tiramisù), su, kahve, her 4 yetişkine 1 şişe Montepulciano veya Vermentino şarap, gece yarısı prosecco ve mercimekli cotechino ile DJ set. 12 yaşa kadar çocuklar için 40 € çocuk menüsü; aile masası düzeni ve mama sandalyesi için WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "12 Yaşa Kadar Çocuklar · Çocuk Menüsü + Aile Masasında Yer (20:30'dan itibaren)",
    "kidsTierPrice": "Çocuk başı 40 € (12 yaşa kadar)",
    "kidsTierDesc": "12 yaş ve altı çocuklar için tarife: gece boyunca (20:30 – 03:00) aile masasında çocuğunuza ayrılmış bir yer. Çocuk menüsü: başlangıç olarak bir dilim pizza, domates soslu makarna, patates kızartmalı şinitzel ve içecekler. Ardından canlı Cena Cantata ve ailece gece yarısı kutlaması. Mama sandalyesi, alerji veya gıda intoleransı için WhatsApp +39 351 912 7047 üzerinden bize yazabilirsiniz.",
    "highlights": [
      "Bastioni di Porta Nuova 9'da çocuklu ve gençli aileler için gece boyu sabit masalı sıcak yılbaşı kutlaması",
      "Doğrulanmış resmî fiyatlar: yetişkin kişi başı 75 € (4 servisli menü, su, kahve, 4 kişiye 1 şarap, mercimek) ve 12 yaşa kadar çocuklar 40 €",
      "Her 4 yetişkine 1 şişe Montepulciano veya Vermentino şarap ve gece yarısı prosecco kadehi fiyata dahildir",
      "12 yaşa kadar çocuklar için 40 € çocuk menüsü (bir dilim pizza, domates soslu makarna, patates kızartmalı şinitzel ve içecekler); aile masaları ve mama sandalyesi için WhatsApp +39 351 912 7047"
    ],
    "source": "Carlsberg Øl Milano onaylı resmî 2027 yılbaşı menüsü ve fiyat listesi (Bastioni di Porta Nuova 9, 31 Aralık 2026, 20:30–03:00): yetişkin 75 € (her 4 yetişkine 1 şişe şarap, su, kahve, prosecco ve mercimek) ve 12 yaşına kadar çocuklar 40 € (çocuk menüsü: bir dilim pizza, domates soslu makarna, patates kızartmalı şinitzel ve içecekler), aile dostu Cena Cantata ve DJ set dahil. Aile masaları ve mama sandalyesi: WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Bastioni di Porta Nuova 9 kapı açılışı ve ayrılmış aile masalarına rahat yerleşme",
      "21:00 Canlı ve neşeli Cena Cantata şarkıları eşliğinde dört servisli yılbaşı akşam yemeği",
      "00:00 Ailece yeni yıl geri sayımı, yetişkinler için prosecco kadehi ve geleneksel mercimekli cotechino",
      "00:30 – 03:00 Masanız tüm gece ailenize ayrılmış kalırken DJ setiyle yeni yıl eğlencesi"
    ],
    "menuTitle": "Resmî 2027 Aile Yılbaşı Menüsü · Cena Cantata ve DJ Set (75 €)",
    "menuBev": "75 € yetişkin fiyatına dahil olanlar: su, kahve, her 4 yetişkin için 1 şişe Vino Nobile di Montepulciano veya Vermentino di Gallura şarabı ve gece yarısı cotechino ile mercimek eşliğinde prosecco kadehi. 12 yaşına kadar çocuklara 40 € çocuk menüsü sunulur.",
    "courseLabels": [
      "Başlangıç",
      "Birinci Tabak",
      "Ana Yemek",
      "Tatlı",
      "Gece Yarısı Geleneği"
    ],
    "dishes": [
      "Venedik usulü gratine deniz tarağı, şişte Patanegra jambonlu patates kroket ve puntarelle, burrata ile Kantabria hamsili Parmigiano sepeti",
      "Porcini mantarlı ve gerçek safran lifli Carnaroli risotto",
      "Chimichurri soslu ve fırınlanmış taze patatesli lav taşında dana ribeye",
      "Bitter çikolata damlalı yılbaşı pandoro tiramisù",
      "Yeni yıl bereketi için geleneksel mercimekli cotechino ve kutlama için prosecco kadehi"
    ],
    "faqs": [
      [
        "Carlsberg Øl Milano yılbaşı gecesi çocuklu aileler için neden rahat bir seçimdir?",
        "Geniş tonozlu salonlarda ailenizin masası gece boyunca sabit kalır; özenli masa servisi ile hem anne babaların hem çocukların keyif alacağı samimi canlı İtalyan müzikleri bir arada sunulur."
      ],
      [
        "Yetişkinler ve 12 yaşa kadar çocuklar için ücret ne kadar, çocuk menüsünde neler var?",
        "Mekânın doğrulanmış resmî tarifesi yetişkinler için 75 €, 12 yaşına kadar (dahil) çocuklar için 40 €’dur. Çocuk tarifesine çocuk menüsü dahildir: başlangıç olarak bir dilim pizza, domates soslu makarna, patates kızartmalı şinitzel ve içecekler. Önceden WhatsApp +39 351 912 7047 üzerinden yazarsanız tüm aileyi aynı masaya oturtur, mama sandalyelerini hazırlarız. Alerji veya gıda intoleransı varsa onu da bildirin."
      ],
      [
        "Kişi başı 75 € paketine tam olarak neler dahildir?",
        "Saat 20:30'dan itibaren ayrılmış masa, dört servisli yemek, su, kahve, her 4 yetişkine 1 şişe Montepulciano veya Vermentino şarap, gece yarısı prosecco ve mercimek, canlı Cena Cantata ve 03:00'e kadar DJ set dahildir."
      ],
      [
        "Ailece ulaşım nasıldır ve masa rezervasyonu nasıl yapılır?",
        "Restoran Piazza XXV Aprile ve Corso Como'nun hemen yanında, Bastioni di Porta Nuova 9 adresindedir; M2 Moscova ve M2/M5 Porta Garibaldi duraklarına 5 dakika yürüme mesafesindedir. Rezervasyon: WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "2027 Aile Yılbaşı Program Akışı",
    "menusHeading": "Resmî Menüler: 75 € Yetişkin Yılbaşı Yemeği ve 40 € Çocuk Menüsü",
    "conditionsHeading": "Aile Konforu, Pakete Dahil Olanlar ve Porta Nuova Ulaşımı",
    "kidsMenuTitle": "12 Yaşa Kadar Çocuk Menüsü (40 €)",
    "kidsCourseLabels": [
      "Başlangıç",
      "Birinci Tabak",
      "Ana Yemek",
      "İçecekler"
    ],
    "kidsDishes": [
      "Bir dilim pizza",
      "Domates soslu makarna",
      "Patates kızartmalı şinitzel",
      "İçecekler dahil"
    ],
    "kidsMenuNote": "Çocuk menüsü, 12 yaşa kadar çocuklar için 40 € tarifeye dahildir. Mama sandalyesi, alerji veya gıda intoleransı için WhatsApp +39 351 912 7047 üzerinden bize yazabilirsiniz."
  },
  "zh": {
    "nyeTitle": "2027 家庭跨年夜",
    "milano": "米兰",
    "dec31": "2026年12月31日 星期四",
    "title": "米兰 Carlsberg Øl 2027 家庭跨年晚宴 · 意式欢唱与 DJ 派对 (成人 75 € · 儿童 40 €)",
    "sub": "Carlsberg Øl 米兰 · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · 成人 75 € · 12岁及以下儿童 40 €",
    "desc": "2026年12月31日，携全家人走进米兰 Bastioni di Porta Nuova 9（Porta Nuova / Corso Como 核心街区，步行5分钟可达地铁 M2 Moscova 与 M2/M5 Porta Garibaldi 站）的 Carlsberg Øl 历史红砖拱顶大厅，共迎 2027 新年。官方核实票价为成人每位 75 €、12岁及以下儿童每位 40 €，整晚保留专属餐桌：包含位上跨年晚宴、老少皆宜的意大利现场欢唱表演（Cena Cantata）、矿泉水、意式咖啡、每 4 位成人包含 1 瓶 Vino Nobile di Montepulciano 红酒或 Vermentino di Gallura 白酒、午夜起泡酒祝酒与传统吉祥扁豆香肠，以及持续至 03:00 的跨年 DJ 音乐。儿童有专属菜单：前菜一块披萨、番茄意面、炸肉排配薯条及饮品。欢迎通过 WhatsApp +39 351 912 7047 联系我们，提前安排宽敞家庭拼桌与儿童高脚椅。",
    "music": "适合父母、儿童与青少年的意式现场欢唱晚宴 (Cena Cantata) · 午夜倒数与 DJ 派对至 03:00",
    "dress": "适合成人与儿童的节日优雅舒适着装",
    "priceSum": "成人每位 75 € · 12岁及以下儿童每位 40 €（含儿童菜单）· 位上晚宴 + 葡萄酒（每4位成人1瓶）+ 家庭欢唱秀 + DJ 派对",
    "tierLabel": "成人票 · 家庭及团体四道式跨年晚宴 + 意式欢唱秀 + DJ 派对（20:30 入场）",
    "tierPrice": "成人每位 75 €",
    "tierDesc": "整晚专属座位与四道式位上菜单（海陆三拼前菜、牛肝菌藏红花卡纳罗利烩饭、火山石烤肉眼牛排配小土豆、圣诞潘多洛提拉米苏配黑巧粒），含矿泉水、咖啡、每 4 位成人 1 瓶 Montepulciano 或 Vermentino 葡萄酒、午夜起泡酒配传统扁豆香肠及 DJ 派对。12岁及以下儿童享用 40 € 儿童菜单；家庭桌位排布与儿童餐椅可通过 WhatsApp +39 351 912 7047 提前沟通。",
    "kidsTierLabel": "12岁及以下儿童票 · 儿童菜单 + 家庭桌预留座位（20:30 入场）",
    "kidsTierPrice": "儿童每位 40 €（12岁及以下）",
    "kidsTierDesc": "适用于 12 岁及以下儿童，20:30 至 03:00 整晚在家庭餐桌保留座位。儿童菜单：前菜一块披萨、番茄意面、炸肉排配薯条及饮品。随后与家人一起欣赏现场 Cena Cantata 欢唱，共度午夜跨年。如需儿童高脚椅，或有过敏、食物不耐受情况，请通过 WhatsApp +39 351 912 7047 联系我们。",
    "highlights": [
      "位于 Bastioni di Porta Nuova 9 的宽敞拱顶餐厅，整晚保留餐桌，适合父母携儿童与青少年安心跨年",
      "官方核实票价：成人每位 75 €（含四道位上正餐、水、咖啡、每4人1瓶酒及午夜扁豆），12岁及以下儿童每位 40 €",
      "每 4 位成人含 1 瓶 Montepulciano 红酒或 Vermentino 白酒，外加午夜成人起泡酒祝酒",
      "12岁及以下儿童 40 € 儿童菜单（一块披萨、番茄意面、炸肉排配薯条及饮品）；家庭大桌与儿童高脚椅可通过 WhatsApp +39 351 912 7047 预订"
    ],
    "source": "Carlsberg Øl 米兰 2027 跨年夜官方确认菜单与价格（Bastioni di Porta Nuova 9，2026年12月31日 20:30–03:00）：成人每位 75 €（含每4位成人1瓶葡萄酒、水、咖啡、午夜起泡酒与扁豆），12岁及以下儿童每位 40 €（含儿童菜单：一块披萨、番茄意面、炸肉排配薯条及饮品），配 Cena Cantata 欢唱及 DJ 派对。家庭排桌与儿童座椅请联系 WhatsApp +39 351 912 7047。",
    "steps": [
      "20:30 Bastioni di Porta Nuova 9 开门迎宾，家庭宾客从容入座预订餐桌",
      "21:00 享用四道式跨年晚宴，伴随轻松热闹的现场意式合唱互动",
      "00:00 全家共同迎新年倒数，成人举杯起泡酒并品尝传统扁豆配香肠",
      "00:30 – 03:00 新年 DJ 音乐派对，整晚保留自家餐桌方便休息交流"
    ],
    "menuTitle": "2027 官方家庭跨年菜单 · 意式欢唱与 DJ 派对 (75 €)",
    "menuBev": "75 € 成人票价已含：矿泉水、咖啡、每 4 位成人 1 瓶 Vino Nobile di Montepulciano 或 Vermentino di Gallura 葡萄酒，以及午夜成人起泡酒配扁豆香肠。12岁及以下儿童享用 40 € 儿童菜单。",
    "courseLabels": [
      "前菜",
      "第一道主食",
      "主菜与配菜",
      "甜点",
      "午夜传统"
    ],
    "dishes": [
      "威尼斯风味焗扇贝、伊比利亚黑猪火腿土豆可乐饼串，配菊苣、布拉塔奶酪与坎塔布里亚凤尾鱼帕玛森干酪篮",
      "牛肝菌配整根藏红花雌蕊卡纳罗利意式烩饭",
      "火山石炙烤肉眼牛排配阿根廷青酱与烤小土豆",
      "节日潘多洛蛋糕提拉米苏配黑巧克力豆",
      "意大利跨年传统吉祥扁豆炖香肠配起泡酒祝酒"
    ],
    "faqs": [
      [
        "为什么米兰 Carlsberg Øl 非常适合带孩子和青少年一起跨年？",
        "餐厅拥有宽敞舒适的砖拱大厅，全家人整晚拥有固定座位，既能悠闲品尝四道式热菜，又能融入温馨欢快的意大利现场合唱氛围。"
      ],
      [
        "成人与12岁及以下儿童的票价分别是多少？儿童菜单包含什么？",
        "场地官方核实价格为成人每位 75 €，12岁及以下儿童每位 40 €。儿童票价包含儿童菜单：前菜一块披萨、番茄意面、炸肉排配薯条及饮品。预订前通过 WhatsApp +39 351 912 7047 告知我们，我们会安排全家同桌并准备儿童高脚椅；如有过敏或食物不耐受，也请一并告知。"
      ],
      [
        "每位 75 € 的费用具体包含哪些内容？",
        "包含 20:30 起整晚预留座位、四道位上菜品、水、咖啡、每 4 位成人 1 瓶葡萄酒、午夜起泡酒与扁豆香肠、现场欢唱演出及至 03:00 的 DJ 派对。"
      ],
      [
        "带家人前往交通方便吗？如何预订？",
        "餐厅位于 Bastioni di Porta Nuova 9，毗邻 Piazza XXV Aprile 与 Corso Como，距离地铁 M2 Moscova 站和 M2/M5 Porta Garibaldi 站仅步行 5 分钟。请发消息至 WhatsApp +39 351 912 7047 预订。"
      ]
    ],
    "scheduleHeading": "2027 家庭跨年夜时间安排",
    "menusHeading": "官方菜单：成人跨年晚宴 75 € 与儿童菜单 40 €",
    "conditionsHeading": "家庭接待服务、费用包含与 Porta Nuova 交通",
    "kidsMenuTitle": "12岁及以下儿童菜单（40 €）",
    "kidsCourseLabels": [
      "前菜",
      "第一道主食",
      "主菜",
      "饮品"
    ],
    "kidsDishes": [
      "一块披萨",
      "番茄意面",
      "炸肉排配薯条",
      "含饮品"
    ],
    "kidsMenuNote": "儿童菜单已包含在 12 岁及以下儿童 40 € 的票价中。如需儿童高脚椅，或有过敏、食物不耐受情况，请通过 WhatsApp +39 351 912 7047 联系我们。"
  },
  "ar": {
    "nyeTitle": "رأس السنة للعائلات 2027",
    "milano": "ميلانو",
    "dec31": "الخميس 31 ديسمبر 2026",
    "title": "رأس السنة 2027 للعائلات في Carlsberg Øl ميلانو · عشاء وغناء حي ودي جي (75 € · الأطفال 40 €)",
    "sub": "Carlsberg Øl ميلانو · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · الكبار 75 € · الأطفال حتى 12 سنة 40 €",
    "desc": "استقبلوا عام 2027 مع جميع أفراد العائلة تحت الأقبية التاريخية الفسيحة في مطعم Carlsberg Øl ميلانو في عنوان Bastioni di Porta Nuova 9 (منطقة Porta Nuova / Corso Como، على بُعد 5 دقائق سيراً من محطتي مترو M2 Moscova وM2/M5 Porta Garibaldi). تبقى طاولتكم محجوزة لكم طوال السهرة بالأسعار الرسمية المؤكدة البالغة 75 € للبالغين و40 € للأطفال حتى سن 12 عاماً، وتشمل عشاءً يُقدَّم على الطاولة، وأجواء غنائية إيطالية حية ومبهجة (Cena Cantata) تناسب الآباء والأطفال واليافعين، ومياهاً معدنية وقهوة، وزجاجة نبيذ لكل 4 بالغين، ونخب منتصف الليل مع العدس الإيطالي التقليدي، يليه دي جي حتى الساعة 03:00. للأطفال قائمتهم الخاصة: قطعة بيتزا كمقبلات، باستا بصلصة الطماطم، إسكالوب بانيه مع بطاطس مقلية، ومشروبات. تواصلوا معنا عبر واتساب +39 351 912 7047 لترتيب طاولات عائلية مريحة وكراسي أطفال.",
    "music": "عشاء غنائي إيطالي حي ومبهج يناسب الكبار والأطفال واليافعين · عد تنازلي عند منتصف الليل ودي جي حتى 03:00",
    "dress": "إطلالة سهرة أنيقة ومريحة للكبار والصغار",
    "priceSum": "البالغون 75 € · الأطفال حتى 12 سنة 40 € مع قائمة الأطفال · عشاء كامل + نبيذ (زجاجة لكل 4 بالغين) + سهرة عائلية غنائية + دي جي",
    "tierLabel": "البالغون · عشاء رأس السنة للعائلات والمجموعات + Cena Cantata + دي جي (من 20:30)",
    "tierPrice": "75 € للبالغ",
    "tierDesc": "طاولة محجوزة طوال الليل مع قائمة عشاء من أربعة أطباق تُقدَّم على الطاولة (تشكيلة مقبلات بحرية وبرية، ريزوتو كارنارولي بالفطر البري والزعفران، ستيك ريب آي مشوي على حجر الحمم مع بطاطس صغيرة، وتيراميسو الباندورو بقطع الشوكولاتة)، مع الماء والقهوة وزجاجة نبيذ لكل 4 بالغين، وعدس تقليدي ونخب بروسيكو للكبار عند منتصف الليل وحفل دي جي. وللأطفال حتى 12 سنة قائمة الأطفال بسعر 40 €؛ ترتيب الطاولات العائلية وكراسي الأطفال عبر واتساب +39 351 912 7047.",
    "kidsTierLabel": "الأطفال حتى 12 سنة · قائمة الأطفال + مقعد على طاولة العائلة (من 20:30)",
    "kidsTierPrice": "40 € للطفل (حتى 12 سنة)",
    "kidsTierDesc": "سعر الأطفال حتى عمر 12 سنة ضمناً، مع مقعد على طاولة العائلة طوال السهرة (20:30 – 03:00). قائمة الأطفال: قطعة بيتزا كمقبلات، باستا بصلصة الطماطم، إسكالوب بانيه مع بطاطس مقلية، ومشروبات. ثم عرض الغناء الحي Cena Cantata ومنتصف الليل مع العائلة. لكراسي الأطفال أو الحساسية أو عدم تحمّل بعض الأطعمة راسلونا عبر واتساب على +39 351 912 7047.",
    "highlights": [
      "سهرة رأس سنة دافئة ومريحة للعائلات والأطفال واليافعين في Bastioni di Porta Nuova 9 مع الاحتفاظ بالطاولة طوال السهرة",
      "أسعار رسمية مؤكدة: 75 € للبالغين (4 أطباق كاملة وماء وقهوة وضيافة منتصف الليل) و40 € للأطفال حتى سن 12 عاماً",
      "يشمل زجاجة نبيذ Montepulciano أو Vermentino لكل 4 بالغين مع كأس بروسيكو للكبار عند منتصف الليل",
      "قائمة أطفال بسعر 40 € حتى 12 سنة (قطعة بيتزا، باستا بصلصة الطماطم، إسكالوب بانيه مع بطاطس مقلية، ومشروبات)؛ طاولات عائلية وكراسي أطفال عبر واتساب +39 351 912 7047"
    ],
    "source": "القائمة والأسعار الرسمية المؤكدة لمطعم Carlsberg Øl ميلانو (Bastioni di Porta Nuova 9، 31 ديسمبر 2026، 20:30–03:00): عشاء عائلي مع عرض Cena Cantata ودي جي بسعر 75 € للبالغين (شامل الماء والقهوة وزجاجة نبيذ لكل 4 بالغين ونخب منتصف الليل) و40 € للأطفال حتى 12 سنة مع قائمة الأطفال (قطعة بيتزا، باستا بصلصة الطماطم، إسكالوب بانيه مع بطاطس مقلية، ومشروبات). تنسيق الطاولات العائلية وكراسي الأطفال عبر واتساب +39 351 912 7047.",
    "steps": [
      "20:30 فتح الأبواب في Bastioni di Porta Nuova 9 والجلوس المريح على الطاولات العائلية المحجوزة",
      "21:00 بدء عشاء رأس السنة المكون من أربعة أطباق على أنغام الغناء الإيطالي الحي المبهج",
      "00:00 العد التنازلي العائلي لمنتصف الليل وتقديم الطبق الإيطالي التقليدي ونخب العام الجديد",
      "00:30 – 03:00 أجواء احتفالية مع دي جي مع بقاء طاولتكم تحت تصرف العائلة طوال السهرة"
    ],
    "menuTitle": "القائمة الرسمية لرأس السنة 2027 للعائلات · غناء حي ودي جي (75 €)",
    "menuBev": "يشمل سعر البالغين 75 €: المياه المعدنية والقهوة وزجاجة نبيذ Vino Nobile di Montepulciano أو Vermentino di Gallura لكل 4 بالغين مع كأس بروسيكو للكبار عند منتصف الليل. وللأطفال حتى 12 سنة قائمة خاصة بهم بسعر 40 €.",
    "courseLabels": [
      "المقبلات",
      "الطبق الأول",
      "الطبق الرئيسي",
      "التحلية",
      "تقليد منتصف الليل"
    ],
    "dishes": [
      "محار إسكالوب غراتان على الطريقة الفينيسية، وكروكيت البطاطس على سيخ مع سلة جبن بارميجيانو وهندباء وبوراتا وأنشوجة كانتابريا",
      "ريزوتو كارنارولي مع فطر بورتشيني وخيوط الزعفران الطبيعي",
      "ستيك ريب آي بقري مشوي على حجر الحمم البركانية مع صلصة تشيميتشوري وبطاطس صغيرة محمصة",
      "تيراميسو باندورو الأعياد مع حبيبات الشوكولاتة الداكنة",
      "طبق العدس الإيطالي التقليدي ليلة رأس السنة مع نخب منتصف الليل"
    ],
    "faqs": [
      [
        "لماذا يُعد Carlsberg Øl ميلانو خياراً مناسباً للعائلات مع الأطفال واليافعين في ليلة رأس السنة؟",
        "تتيح القاعات الواسعة ذات الأقبية الحجرية جلوس العائلة براحة تامة على طاولتها طوال السهرة، مع الجمع بين عشاء متكامل يُقدَّم على الطاولة وموسيقى حية مبهجة تناسب جميع الأعمار."
      ],
      [
        "كم السعر للبالغين وللأطفال حتى 12 سنة، وماذا تتضمن قائمة الأطفال؟",
        "الأسعار الرسمية المعتمدة من المطعم هي 75 € للبالغين و40 € للأطفال حتى سن 12 عاماً ضمناً. يشمل سعر الأطفال قائمة الأطفال: قطعة بيتزا كمقبلات، باستا بصلصة الطماطم، إسكالوب بانيه مع بطاطس مقلية، ومشروبات. راسلونا مسبقاً عبر واتساب +39 351 912 7047 لنجمع العائلة على طاولة واحدة ونجهّز كراسي الأطفال، وأخبرونا أيضاً بأي حساسية أو عدم تحمّل غذائي."
      ],
      [
        "ماذا يشمل سعر 75 € للشخص بالتحديد؟",
        "يشمل الطاولة المحجوزة من الساعة 20:30، وأربعة أطباق رئيسية متتالية، والماء والقهوة، وزجاجة نبيذ لكل 4 بالغين، وضيافة منتصف الليل، والغناء الحي Cena Cantata، وحفل الدي جي حتى 03:00."
      ],
      [
        "كيف يمكن الوصول بسهولة مع العائلة وكيف يتم تأكيد الحجز؟",
        "يقع المطعم في Bastioni di Porta Nuova 9 بجوار ساحة XXV Aprile وشارع Corso Como، على بُعد 5 دقائق سيراً من مترو M2 Moscova وPorta Garibaldi. للحجز المباشر راسلونا على واتساب +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "برنامج سهرة رأس السنة للعائلات 2027",
    "menusHeading": "القوائم الرسمية: عشاء البالغين 75 € وقائمة الأطفال 40 €",
    "conditionsHeading": "راحة العائلات والمزايا المشمولة والوصول إلى Porta Nuova",
    "kidsMenuTitle": "قائمة الأطفال حتى 12 سنة (40 €)",
    "kidsCourseLabels": [
      "المقبلات",
      "الطبق الأول",
      "الطبق الرئيسي",
      "المشروبات"
    ],
    "kidsDishes": [
      "قطعة بيتزا",
      "باستا بصلصة الطماطم",
      "إسكالوب بانيه مع بطاطس مقلية",
      "المشروبات مشمولة"
    ],
    "kidsMenuNote": "قائمة الأطفال مشمولة في سعر 40 € للأطفال حتى 12 سنة. لكراسي الأطفال أو الحساسية أو عدم تحمّل بعض الأطعمة راسلونا عبر واتساب على +39 351 912 7047."
  },
  "bg": {
    "nyeTitle": "Семейна Нова година 2027",
    "milano": "Милано",
    "dec31": "Четвъртък, 31 декември 2026 г.",
    "title": "Семейна Нова година 2027 в Carlsberg Øl Милано · Вечеря, Cena Cantata и DJ (75 € · Деца 40 €)",
    "sub": "Carlsberg Øl Милано · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Възрастни 75 € · Деца до 12 г. 40 €",
    "desc": "Посрещнете 2027 година с цялото семейство под просторните тухлени сводове на Carlsberg Øl Милано на Bastioni di Porta Nuova 9 (квартал Porta Nuova / Corso Como, на 5 минути пеша от метростанции M2 Moscova и M2/M5 Porta Garibaldi). Масата остава резервирана за вас през цялата вечер при официално потвърдени цени от 75 € за възрастен и 40 € за деца до 12 години включително: сервирана празнична вечеря, весела италианска музикална програма на живо Cena Cantata за родители, деца и тийнейджъри, минерална вода, кафе, 1 бутилка вино Vino Nobile di Montepulciano или Vermentino di Gallura на всеки 4 възрастни, полунощна чаша просеко, традиционно котекино с леща и DJ сет до 03:00 ч. Децата имат свое меню: парче пица за предястие, паста с доматен сос, панирано шницелче с пържени картофки и напитки. Пишете ни в WhatsApp на +39 351 912 7047 за удобни семейни маси и детски столчета.",
    "music": "Весела италианска Cena Cantata на живо за родители, деца и младежи · Новогодишно броене и DJ сет до 03:00",
    "dress": "Елегантно и удобно празнично облекло за възрастни и деца",
    "priceSum": "Възрастни 75 € · Деца до 12 г. 40 € с детско меню · Сервирана вечеря + Вино (1 бут. / 4 възрастни) + Семейна Cena Cantata + DJ сет",
    "tierLabel": "Възрастни · Семейна сервирана новогодишна вечеря + Cena Cantata + DJ сет (от 20:30)",
    "tierPrice": "75 € за възрастен",
    "tierDesc": "Запазена маса за цялата нощ с четиристепенно сервирано меню (тройно предястие, ризото Карнароли с манатарки и шафран, телешки рибай на вулканичен камък с пресни картофи, празнично тирамису с пандоро и шоколадови капки), вода, кафе, 1 бутилка вино Montepulciano или Vermentino на 4 възрастни, просеко и леща с котекино в полунощ, плюс DJ сет. За децата до 12 г. има детско меню за 40 €; семейни маси и детски столчета чрез WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Деца до 12 години · Детско меню + Място на семейната маса (от 20:30)",
    "kidsTierPrice": "40 € за дете (до 12 г.)",
    "kidsTierDesc": "Цена за деца до 12-годишна възраст включително, с място на семейната маса за цялата вечер (20:30 – 03:00). Детско меню: парче пица за предястие, паста с доматен сос, панирано шницелче с пържени картофки и напитки. След това Cena Cantata на живо и посрещане на полунощ със семейството. За детски столчета, алергии или непоносимост ни пишете в WhatsApp на +39 351 912 7047.",
    "highlights": [
      "Топла и спокойна Нова година за семейства с деца и тийнейджъри на Bastioni di Porta Nuova 9 със запазена маса цяла вечер",
      "Потвърдени официални цени: 75 € за възрастни (4 сервирани ястия, вода, кафе, вино 1/4 и леща) и 40 € за деца до 12 години",
      "Включена 1 бутилка вино Montepulciano или Vermentino на всеки 4 възрастни и чаша просеко за новогодишната наздравица",
      "Детско меню за 40 € за деца до 12 г. (парче пица, паста с доматен сос, панирано шницелче с пържени картофки и напитки); семейни маси и детски столчета чрез WhatsApp +39 351 912 7047"
    ],
    "source": "Официално потвърдено меню и ценова листа 2027 на Carlsberg Øl Милано (Bastioni di Porta Nuova 9, 31 декември 2026, 20:30–03:00): сервирана семейна вечеря с Cena Cantata и DJ сет на цена 75 € за възрастни (1 бутилка вино на 4 възрастни, вода, кафе, просеко и леща) и 40 € за деца до 12 г. с детско меню (парче пица, паста с доматен сос, панирано шницелче с пържени картофки и напитки). Семейни маси и детски столчета чрез WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Отваряне на вратите на Bastioni di Porta Nuova 9 и удобно настаняване на резервираните семейни маси",
      "21:00 Четиристепенна празнична вечеря с живи италиански песни Cena Cantata за всички поколения",
      "00:00 Семейно обратно броене в полунощ, наздравица с просеко за възрастните и котекино с леща за късмет",
      "00:30 – 03:00 Новогодишно парти с DJ сет, докато семейната ви маса остава на ваше разположение"
    ],
    "menuTitle": "Официално семейно меню Нова година 2027 · Cena Cantata и DJ (75 €)",
    "menuBev": "В цената за възрастни от 75 € са включени: минерална вода, кафе, 1 бутилка Vino Nobile di Montepulciano или Vermentino di Gallura на всеки 4 възрастни и чаша просеко в полунощ с котекино и леща. За децата до 12 г. има детско меню за 40 €.",
    "courseLabels": [
      "Предястие",
      "Първо ястие",
      "Основно ястие",
      "Десерт",
      "Полунощна традиция"
    ],
    "dishes": [
      "Гратинирани миди Сен Жак по венециански, картофени крокети с шунка Патанегра на шишче и кошничка от Пармиджано с пунтареле, бурата и аншоа от Кантабрия",
      "Ризото Карнароли с манатарки и истински шафранови тичинки",
      "Телешки рибай на вулканичен камък със сос чимичури и печени пресни картофки",
      "Коледно тирамису с пандоро и капки черен шоколад",
      "Традиционно италианско котекино с леща за късмет и чаша просеко за наздравица"
    ],
    "faqs": [
      [
        "Защо Carlsberg Øl Милано е подходящ избор за семейства с деца в новогодишната нощ?",
        "Широките сводести зали осигуряват спокойствие и собствена маса за цялата вечер, съчетавайки истинска сервирана вечеря с ведра музика на живо без клубна блъсканица."
      ],
      [
        "Колко струва за възрастни и за деца до 12 години и какво включва детското меню?",
        "Официално потвърдените цени на заведението са 75 € за възрастни и 40 € за деца до 12 години включително. Детската цена включва детското меню: парче пица за предястие, паста с доматен сос, панирано шницелче с пържени картофки и напитки. Пишете ни предварително в WhatsApp на +39 351 912 7047 и ще сложим цялото семейство на една маса и ще приготвим детски столчета; кажете ни и за алергии или непоносимост към храни."
      ],
      [
        "Какво точно включва кувертът от 75 € на човек?",
        "Включва резервирана маса от 20:30 ч., четири сервирани ястия, вода, кафе, 1 бутилка вино Montepulciano или Vermentino на 4 възрастни, просеко и леща в полунощ, програмата Cena Cantata и DJ сет до 03:00 ч."
      ],
      [
        "Как се стига удобно със семейството и как да резервираме?",
        "Ресторантът се намира на Bastioni di Porta Nuova 9 до Piazza XXV Aprile и Corso Como, на 5 минути пеша от метро M2 Moscova и M2/M5 Porta Garibaldi. Резервации в WhatsApp: +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Програма за Семейна Нова година 2027",
    "menusHeading": "Официални менюта: Празнична вечеря за възрастни 75 € и Детско меню 40 €",
    "conditionsHeading": "Удобства за семейства, включени услуги и локация",
    "kidsMenuTitle": "Детско меню за деца до 12 години (40 €)",
    "kidsCourseLabels": [
      "Предястие",
      "Първо ястие",
      "Основно ястие",
      "Напитки"
    ],
    "kidsDishes": [
      "Парче пица",
      "Паста с доматен сос",
      "Панирано шницелче с пържени картофки",
      "Напитки (включени)"
    ],
    "kidsMenuNote": "Детското меню е включено в цената от 40 € за деца до 12 години. За детски столчета, алергии или непоносимост ни пишете в WhatsApp на +39 351 912 7047."
  },
  "hr": {
    "nyeTitle": "Obiteljski doček 2027.",
    "milano": "Milano",
    "dec31": "Četvrtak, 31. prosinca 2026.",
    "title": "Obiteljski doček Nove godine 2027. u Carlsberg Øl Milano · Večera, Cena Cantata i DJ (75 € · Djeca 40 €)",
    "sub": "Carlsberg Øl Milano · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Odrasli 75 € · Djeca do 12 god. 40 €",
    "desc": "Dočekajte 2027. godinu s cijelom obitelji pod prostranim povijesnim svodovima od opeke restorana Carlsberg Øl Milano na adresi Bastioni di Porta Nuova 9 (četvrt Porta Nuova / Corso Como, 5 minuta pješice od postaja podzemne željeznice M2 Moscova i M2/M5 Porta Garibaldi). Vaš stol ostaje rezerviran cijelu večer po službeno potvrđenim cijenama od 75 € za odrasle i 40 € za djecu do navršenih 12 godina: svečana poslužena večera, vesela talijanska glazbena večer uživo Cena Cantata prilagođena roditeljima, djeci i tinejdžerima, mineralna voda, kava, 1 boca vina Vino Nobile di Montepulciano ili Vermentino di Gallura na svake 4 odrasle osobe, ponoćni pjenušac prosecco, tradicionalni cotechino s lećom i DJ set do 03:00. Djeca imaju svoj jelovnik: komad pizze za predjelo, tjestenina s umakom od rajčice, pohani odrezak s pomfritom i piće. Javite nam se na WhatsApp +39 351 912 7047 za udoban raspored obiteljskih stolova i dječje sjedalice.",
    "music": "Vesela talijanska Cena Cantata uživo za roditelje, djecu i mlade · Ponoćno odbrojavanje i DJ set do 03:00",
    "dress": "Svečano i udobno novogodišnje odijevanje za odrasle i djecu",
    "priceSum": "Odrasli 75 € · Djeca do 12 god. 40 € uz dječji jelovnik · Poslužena večera + Vino (1 boca / 4 odraslih) + Obiteljska Cena Cantata + DJ set",
    "tierLabel": "Odrasli · Obiteljska poslužena novogodišnja večera + Cena Cantata + DJ set (od 20:30)",
    "tierPrice": "75 € po odrasloj osobi",
    "tierDesc": "Rezervirani stol cijelu noć uz posluženi jelovnik u četiri slijeda (trostruko predjelo mora i kopna, Carnaroli rižoto s vrganjima i nitima šafrana, juneći ribeye s vulkanskog kamena s mladim krumpirom, blagdanski pandoro tiramisù s kapljicama čokolade), vodu, kavu, 1 bocu vina Montepulciano ili Vermentino na 4 odrasle osobe, ponoćni prosecco uz cotechino i leću te DJ set. Za djecu do 12 godina tu je dječji jelovnik od 40 €; obiteljski stolovi i hranilice dogovaraju se putem WhatsAppa +39 351 912 7047.",
    "kidsTierLabel": "Djeca do 12 godina · Dječji jelovnik + Mjesto za obiteljskim stolom (od 20:30)",
    "kidsTierPrice": "40 € po djetetu (do 12 god.)",
    "kidsTierDesc": "Cijena za djecu do uključivo 12 godina, s mjestom za obiteljskim stolom cijelu večer (20:30 – 03:00). Dječji jelovnik: komad pizze za predjelo, tjestenina s umakom od rajčice, pohani odrezak s pomfritom i piće. Zatim Cena Cantata uživo i ponoć s obitelji. Za hranilice, alergije ili intolerancije javite nam se na WhatsApp +39 351 912 7047.",
    "highlights": [
      "Ugodan i topao doček Nove godine za obitelji s djecom i tinejdžerima na Bastioni di Porta Nuova 9 uz vlastiti stol cijelu večer",
      "Službeno potvrđene cijene: 75 € za odrasle (4 poslužena slijeda, voda, kava, vino 1/4, ponoćna leća) i 40 € za djecu do 12 godina",
      "Uključena 1 boca vina Montepulciano ili Vermentino na svake 4 odrasle osobe te čaša prosecca u ponoć",
      "Dječji jelovnik od 40 € za djecu do 12 godina (komad pizze, tjestenina s umakom od rajčice, pohani odrezak s pomfritom i piće); obiteljski stolovi i hranilice putem WhatsAppa +39 351 912 7047"
    ],
    "source": "Službeno potvrđeni jelovnik i cjenik za 2027. restorana Carlsberg Øl Milano (Bastioni di Porta Nuova 9, 31. prosinca 2026., 20:30–03:00): obiteljska poslužena večera uz program Cena Cantata i DJ set po cijeni od 75 € za odrasle (1 boca vina na 4 odrasle osobe, voda, kava, prosecco i leća) te 40 € za djecu do 12 godina uz dječji jelovnik (komad pizze, tjestenina s umakom od rajčice, pohani odrezak s pomfritom i piće). Obiteljski stolovi i sjedalice putem WhatsAppa +39 351 912 7047.",
    "steps": [
      "20:30 Otvaranje vrata na adresi Bastioni di Porta Nuova 9 i udoban smještaj za rezervirane obiteljske stolove",
      "21:00 Svečana poslužena večera u četiri slijeda uz radosnu talijansku glazbu uživo Cena Cantata",
      "00:00 Zajedničko obiteljsko odbrojavanje u ponoć, zdravica proseccom za odrasle i tradicionalni cotechino s lećom",
      "00:30 – 03:00 Novogodišnja proslava uz DJ set dok vaš obiteljski stol ostaje rezerviran do kraja večeri"
    ],
    "menuTitle": "Službeni obiteljski novogodišnji jelovnik 2027. · Cena Cantata i DJ (75 €)",
    "menuBev": "U cijenu za odrasle od 75 € uključeno je: mineralna voda, kava, 1 boca vina Vino Nobile di Montepulciano ili Vermentino di Gallura na svake 4 odrasle osobe te čaša prosecca u ponoć uz cotechino i leću. Za djecu do 12 godina tu je dječji jelovnik od 40 €.",
    "courseLabels": [
      "Predjelo",
      "Prvi slijed",
      "Glavno jelo",
      "Desert",
      "Ponoćna tradicija"
    ],
    "dishes": [
      "Jakobove kapice gratinirane na venecijanski način, kroketi od krumpira i pršuta Patanegra na štapiću te košarica od Parmigiana s radičem puntarelle, burratom i kantabrijskim inćunima",
      "Carnaroli rižoto s vrganjima i cijelim nitima šafrana",
      "Juneći ribeye pečen na vulkanskom kamenu uz umak chimichurri i pečeni mladi krumpir",
      "Blagdanski tiramisù od pandora s kapljicama tamne čokolade",
      "Tradicionalni novogodišnji cotechino sa sretnom lećom i čašom prosecca za zdravicu"
    ],
    "faqs": [
      [
        "Zašto je Carlsberg Øl Milano odličan izbor za obitelji s djecom u novogodišnjoj noći?",
        "Prostrane dvorane sa svodovima omogućuju da cijela obitelj cijelu večer ima vlastiti udoban stol, spajajući mirnu posluženu večeru i veselu talijansku pjesmu u kojoj uživaju sve generacije."
      ],
      [
        "Koliko stoji večer za odrasle i djecu do 12 godina i što je na dječjem jelovniku?",
        "Službeno potvrđene cijene lokala iznose 75 € za odrasle i 40 € za djecu do uključivo 12 godina. Cijena za djecu uključuje dječji jelovnik: komad pizze za predjelo, tjestenina s umakom od rajčice, pohani odrezak s pomfritom i piće. Javite nam se unaprijed na WhatsApp +39 351 912 7047 pa ćemo cijelu obitelj smjestiti za isti stol i pripremiti hranilice; javite nam i ako postoje alergije ili intolerancije."
      ],
      [
        "Što je sve uključeno u cijenu od 75 € po osobi?",
        "Uključeni su rezervirani stol od 20:30, četiri poslužena slijeda, voda, kava, 1 boca vina Montepulciano ili Vermentino na 4 odrasle osobe, ponoćni prosecco i leća, glazbeni program Cena Cantata i DJ set do 03:00."
      ],
      [
        "Kako jednostavno doći s obitelji i rezervirati stol?",
        "Restoran se nalazi na Bastioni di Porta Nuova 9 uz Piazzu XXV Aprile i Corso Como, 5 minuta hoda od metroa M2 Moscova i M2/M5 Porta Garibaldi te javnih garaža. Rezervacije na WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Raspored obiteljskog dočeka 2027.",
    "menusHeading": "Službeni jelovnici: Večera za odrasle 75 € i Dječji jelovnik 40 €",
    "conditionsHeading": "Pogodnosti za obitelji, što je uključeno i dolazak",
    "kidsMenuTitle": "Dječji jelovnik za djecu do 12 godina (40 €)",
    "kidsCourseLabels": [
      "Predjelo",
      "Prvi slijed",
      "Glavno jelo",
      "Pića"
    ],
    "kidsDishes": [
      "Komad pizze",
      "Tjestenina s umakom od rajčice",
      "Pohani odrezak s pomfritom",
      "Piće uključeno"
    ],
    "kidsMenuNote": "Dječji jelovnik uključen je u cijenu od 40 € za djecu do 12 godina. Za hranilice, alergije ili intolerancije javite nam se na WhatsApp +39 351 912 7047."
  },
  "cs": {
    "nyeTitle": "Rodinný Silvestr 2027",
    "milano": "Milán",
    "dec31": "Čtvrtek 31. prosince 2026",
    "title": "Rodinný Silvestr 2027 v Carlsberg Øl Milán · Večeře, Cena Cantata a DJ (75 € · Děti 40 €)",
    "sub": "Carlsberg Øl Milán · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Dospělí 75 € · Děti do 12 let 40 €",
    "desc": "Oslavte 31. prosinec 2026 s celou rodinou pod prostornými historickými cihlovými klenbami restaurace Carlsberg Øl Milán na adrese Bastioni di Porta Nuova 9 (čtvrť Porta Nuova / Corso Como, 5 minut pěšky od stanic metra M2 Moscova a M2/M5 Porta Garibaldi). Váš stůl zůstává rezervovaný po celý večer za oficiálně potvrzené ceny 75 € za dospělého a 40 € pro děti do 12 let včetně: čeká vás servírovaná silvestrovská večeře, veselá italská hudební show Cena Cantata vhodná pro rodiče, děti i dospívající, minerální voda, káva, 1 láhev vína Vino Nobile di Montepulciano nebo Vermentino di Gallura na každé 4 dospělé, půlnoční přípitek proseccem, tradiční cotechino s čočkou a DJ set až do 03:00. Děti mají vlastní menu: kousek pizzy jako předkrm, těstoviny s rajčatovou omáčkou, smažený řízek s hranolky a nápoje. Napište nám na WhatsApp +39 351 912 7047 a rádi připravíme pohodlné rodinné stoly a dětské židličky.",
    "music": "Veselá živá italská Cena Cantata pro rodiče, děti i mládež · Půlnoční odpočet a DJ set do 03:00",
    "dress": "Slavnostní a pohodlné silvestrovské oblečení pro dospělé i děti",
    "priceSum": "Dospělí 75 € · Děti do 12 let 40 € s dětským menu · Servírovaná večeře + Víno (1 láhev / 4 dospělí) + Rodinná Cena Cantata + DJ set",
    "tierLabel": "Dospělí · Rodinná servírovaná silvestrovská večeře + Cena Cantata + DJ set (od 20:30)",
    "tierPrice": "75 € za dospělého",
    "tierDesc": "Vlastní rezervovaný stůl po celou noc se čtyřchodovým servírovaným menu (trojitý předkrm darů moře a pevniny, rizoto Carnaroli s hříbky a šafránem, hovězí ribeye z lávového kamene s novými bramborami, sváteční pandoro tiramisù s čokoládovými kapkami), vodou, kávou, 1 lahví vína Montepulciano nebo Vermentino na 4 dospělé, půlnočním proseccem s čočkou a cotechinem a DJ setem. Pro děti do 12 let je dětské menu za 40 €; rodinné uspořádání stolů a dětské židličky přes WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Děti do 12 let · Dětské menu + Místo u rodinného stolu (od 20:30)",
    "kidsTierPrice": "40 € za dítě (do 12 let)",
    "kidsTierDesc": "Cena pro děti do 12 let včetně, s místem u rodinného stolu po celý večer (20:30 – 03:00). Dětské menu: kousek pizzy jako předkrm, těstoviny s rajčatovou omáčkou, smažený řízek s hranolky a nápoje. Potom živá Cena Cantata a půlnoc s rodinou. Ohledně dětských židliček, alergií nebo intolerancí nám napište na WhatsApp +39 351 912 7047.",
    "highlights": [
      "Příjemný a klidný Silvestr pro rodiny s dětmi a teenagery na Bastioni di Porta Nuova 9 s vlastním stolem po celý večer",
      "Potvrzené oficiální ceny: 75 € za dospělého (4 servírované chody, voda, káva, víno 1/4, půlnoční čočka) a 40 € pro děti do 12 let",
      "V ceně 1 láhev vína Montepulciano nebo Vermentino na každé 4 dospělé a sklenka prosecca o půlnoci",
      "Dětské menu za 40 € pro děti do 12 let (kousek pizzy, těstoviny s rajčatovou omáčkou, smažený řízek s hranolky a nápoje); rodinné stoly a dětské židličky přes WhatsApp +39 351 912 7047"
    ],
    "source": "Oficiálně potvrzené menu a ceník 2027 Carlsberg Øl Milán (Bastioni di Porta Nuova 9, 31. prosince 2026, 20:30–03:00): rodinná servírovaná večeře s programem Cena Cantata a DJ setem za 75 € pro dospělé (1 láhev vína na 4 dospělé, voda, káva, prosecco a čočka) a 40 € pro děti do 12 let s dětským menu (kousek pizzy, těstoviny s rajčatovou omáčkou, smažený řízek s hranolky a nápoje). Rodinné stoly a židličky přes WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Otevření podniku na Bastioni di Porta Nuova 9 a pohodlné usazení u rezervovaných rodinných stolů",
      "21:00 Čtyřchodová servírovaná silvestrovská večeře za doprovodu živých italských písní Cena Cantata",
      "00:00 Společný rodinný odpočet půlnoci, přípitek proseccem pro dospělé a tradiční cotechino s čočkou",
      "00:30 – 03:00 Novoroční oslava s DJ setem se zachováním vašeho rodinného stolu až do konce"
    ],
    "menuTitle": "Oficiální rodinné silvestrovské menu 2027 · Cena Cantata a DJ (75 €)",
    "menuBev": "V ceně pro dospělé 75 € je zahrnuto: minerální voda, káva, 1 láhev vína Vino Nobile di Montepulciano nebo Vermentino di Gallura na každé 4 dospělé a sklenka prosecca o půlnoci s cotechinem a čočkou. Děti do 12 let mají vlastní dětské menu za 40 €.",
    "courseLabels": [
      "Předkrm",
      "První chod",
      "Hlavní chod",
      "Dezert",
      "Půlnoční tradice"
    ],
    "dishes": [
      "Gratinované hřebenatek po benátsku, bramborové krokety se šunkou Patanegra na špejli a parmazánový košíček s čekankou puntarelle, burratou a kantabrijskými ančovičkami",
      "Rizoto Carnaroli s pravými hříbky a bliznami šafránu",
      "Hovězí ribeye grilovaný na lávovém kameni s omáčkou chimichurri a pečenými novými bramborami",
      "Sváteční tiramisù z vánočního pandora s kapkami hořké čokolády",
      "Tradiční novoroční klobása cotechino s čočkou pro štěstí a sklenka prosecca na přípitek"
    ],
    "faqs": [
      [
        "Proč je Carlsberg Øl Milán skvělou volbou pro rodiny s dětmi na Silvestra?",
        "Rozlehlé klenuté sály nabízejí dostatek místa a vlastní stůl po celý večer, takže si rodiče i děti v klidu vychutnají servírovanou večeři i přátelskou živou italskou hudbu."
      ],
      [
        "Kolik to stojí pro dospělé a děti do 12 let a co obsahuje dětské menu?",
        "Oficiálně ověřené sazby podniku činí 75 € za dospělého a 40 € pro děti do 12 let včetně. Dětská cena zahrnuje dětské menu: kousek pizzy jako předkrm, těstoviny s rajčatovou omáčkou, smažený řízek s hranolky a nápoje. Napište nám předem na WhatsApp +39 351 912 7047, posadíme celou rodinu k jednomu stolu a připravíme dětské židličky; dejte nám vědět i o případných alergiích nebo intolerancích."
      ],
      [
        "Co přesně zahrnuje vstupenka za 75 € na osobu?",
        "Zahrnuje rezervovaný stůl od 20:30, čtyři servírované chody, vodu, kávu, 1 láhev vína Montepulciano nebo Vermentino na 4 dospělé, půlnoční prosecco a čočku, živou Cena Cantata a DJ set do 03:00."
      ],
      [
        "Jak se sem s rodinou snadno dostaneme a kde rezervovat stůl?",
        "Restaurace sídlí na Bastioni di Porta Nuova 9 hned u Piazza XXV Aprile a Corso Como, 5 minut chůze od metra M2 Moscova a M2/M5 Porta Garibaldi. Rezervace na WhatsAppu +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Harmonogram rodinného Silvestra 2027",
    "menusHeading": "Oficiální menu: Silvestrovská večeře pro dospělé 75 € a Dětské menu 40 €",
    "conditionsHeading": "Zázemí pro rodiny, co je v ceně a doprava",
    "kidsMenuTitle": "Dětské menu pro děti do 12 let (40 €)",
    "kidsCourseLabels": [
      "Předkrm",
      "První chod",
      "Hlavní chod",
      "Nápoje"
    ],
    "kidsDishes": [
      "Kousek pizzy",
      "Těstoviny s rajčatovou omáčkou",
      "Smažený řízek s hranolky",
      "Nápoje v ceně"
    ],
    "kidsMenuNote": "Dětské menu je zahrnuto v ceně 40 € pro děti do 12 let. Ohledně dětských židliček, alergií nebo intolerancí nám napište na WhatsApp +39 351 912 7047."
  },
  "da": {
    "nyeTitle": "Familienytår 2027",
    "milano": "Milano",
    "dec31": "Torsdag den 31. december 2026",
    "title": "Nytårsaften 2027 for Familier hos Carlsberg Øl Milano · Middag, Cena Cantata & DJ (75 € · Børn 40 €)",
    "sub": "Carlsberg Øl Milano · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Voksne 75 € · Børn op til 12 år 40 €",
    "desc": "Fejr overgangen til 2027 med hele familien under de rummelige historiske murstenshvælvinger hos Carlsberg Øl Milano på Bastioni di Porta Nuova 9 (kvarteret Porta Nuova / Corso Como, 5 minutters gang fra metrostationerne M2 Moscova og M2/M5 Porta Garibaldi). Jeres bord er reserveret hele aftenen til de officielt bekræftede priser på 75 € pr. voksen og 40 € for børn op til og med 12 år: serveret nytårsmiddag, festlig italiensk Cena Cantata med livemusik i øjenhøjde for både forældre, børn og teenagere, mineralvand, kaffe, 1 flaske Vino Nobile di Montepulciano eller Vermentino di Gallura pr. 4 voksne, midnatsbobler med prosecco, traditionel cotechino med linser samt DJ-set frem til kl. 03:00. Børnene får deres egen menu: et stykke pizza som forret, pasta med tomatsauce, paneret schnitzel med pommes frites og drikkevarer. Skriv til os på WhatsApp +39 351 912 7047 for gode familieborde og højstole.",
    "music": "Glad italiensk Cena Cantata-livemusik for forældre, børn og unge · Midnatsnedtælling & DJ-set til 03:00",
    "dress": "Festligt og behageligt nytårstøj for både voksne og børn",
    "priceSum": "Voksne 75 € · Børn op til 12 år 40 € med børnemenu · Serveret middag + Vin (1 flaske / 4 voksne) + Familie-Cena Cantata + DJ-set",
    "tierLabel": "Voksne · Serveret Nytårsmiddag for Familier & Grupper + Cena Cantata + DJ-Set (fra 20:30)",
    "tierPrice": "75 € pr. voksen",
    "tierDesc": "Eget reserveret bord hele natten med fireretters bordserveret menu (tredelt forret fra hav og land, Carnaroli-risotto med karljohansvampe og safran, okse-ribeye stegt på lavasten med nye kartofler, pandoro-tiramisù med chokoladedråber), vand, kaffe, 1 flaske Montepulciano- eller Vermentino-vin pr. 4 voksne, prosecco og linser ved midnat samt DJ-set. Børn op til 12 år får børnemenuen til 40 €; familieborde og højstole aftales via WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Børn op til 12 år · Børnemenu + Plads ved Familiebordet (fra 20:30)",
    "kidsTierPrice": "40 € pr. barn (op til 12 år)",
    "kidsTierDesc": "Pris for børn til og med 12 år, med plads ved familiebordet hele aftenen (20:30 – 03:00). Børnemenu: et stykke pizza som forret, pasta med tomatsauce, paneret schnitzel med pommes frites og drikkevarer. Derefter live Cena Cantata og midnat med familien. Skriv til os på WhatsApp +39 351 912 7047 om højstole, allergier eller intolerancer.",
    "highlights": [
      "Tryg og hyggelig nytårsaften for familier med børn og teenagere på Bastioni di Porta Nuova 9 med eget bord hele natten",
      "Officielt bekræftede priser: 75 € pr. voksen (4 serverede retter, vand, kaffe, vin 1/4 og midnatslinser) og 40 € for børn op til 12 år",
      "Inkluderer 1 flaske Montepulciano- eller Vermentino-vin pr. 4 voksne samt et glas prosecco ved midnat",
      "Børnemenu til 40 € for børn op til 12 år (et stykke pizza, pasta med tomatsauce, paneret schnitzel med pommes frites og drikkevarer); familieborde og højstole via WhatsApp +39 351 912 7047"
    ],
    "source": "Officielt bekræftet 2027-menu og prisliste for Carlsberg Øl Milano (Bastioni di Porta Nuova 9, 31. december 2026 kl. 20:30–03:00): serveret familienytår med Cena Cantata og DJ-set til 75 € pr. voksen (inkl. 1 flaske vin pr. 4 voksne, vand, kaffe, prosecco og linser) og 40 € for børn op til 12 år med børnemenu (et stykke pizza, pasta med tomatsauce, paneret schnitzel med pommes frites og drikkevarer). Familieborde og højstole via WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Dørene åbner på Bastioni di Porta Nuova 9 med rolig ankomst til jeres reserverede familiebord",
      "21:00 Fireretters serveret nytårsmiddag ledsaget af festlig italiensk Cena Cantata-fællessang",
      "00:00 Fælles nedtælling ved midnat, prosecco-skål for de voksne og traditionel cotechino med linser",
      "00:30 – 03:00 Nytårsfest med DJ-set, mens familien beholder sit eget bord hele aftenen"
    ],
    "menuTitle": "Officiel Familienytårsmenu 2027 · Cena Cantata & DJ-Set (75 €)",
    "menuBev": "Inkluderet i voksenprisen på 75 €: mineralvand, kaffe, 1 flaske Vino Nobile di Montepulciano eller Vermentino di Gallura pr. 4 voksne samt et glas prosecco ved midnat med cotechino og linser. Børn op til 12 år får deres egen børnemenu til 40 €.",
    "courseLabels": [
      "Forret",
      "Første ret",
      "Hovedret",
      "Dessert",
      "Midnatstradition"
    ],
    "dishes": [
      "Venetiansk gratinerede kammuslinger, kartoffelkroketter med Patanegra-skinke på spyd og Parmigiano-kurv med puntarelle, burrata og cantabriske ansjoser",
      "Carnaroli-risotto med karljohansvampe og ægte safrantråde",
      "Okse-ribeye grillet på lavasten med chimichurri-sauce og ovnbagte nye kartofler",
      "Juleinspireret pandoro-tiramisù med mørke chokoladedråber",
      "Traditionel cotechino med lykkebringende nytårslinser og et glas prosecco"
    ],
    "faqs": [
      [
        "Hvorfor passer Carlsberg Øl Milano så godt til børnefamilier nytårsaften?",
        "De store hvælvede sale giver god plads omkring jeres eget faste bord hele aftenen, så både børn, unge og voksne kan nyde bordserveret mad og livlig italiensk musik i trygge rammer."
      ],
      [
        "Hvad koster det for voksne og børn op til 12 år, og hvad er der på børnemenuen?",
        "Stedets officielt bekræftede priser er 75 € pr. voksen og 40 € for børn til og med 12 år. Børneprisen inkluderer børnemenuen: et stykke pizza som forret, pasta med tomatsauce, paneret schnitzel med pommes frites og drikkevarer. Skriv til os på WhatsApp +39 351 912 7047 i forvejen, så sætter vi hele familien ved samme bord og stiller højstole frem; fortæl os også om eventuelle allergier eller intolerancer."
      ],
      [
        "Hvad dækker kuvertprisen på 75 € pr. person?",
        "Den dækker reserveret bord fra kl. 20:30, fire serverede retter, vand, kaffe, 1 flaske Montepulciano eller Vermentino pr. 4 voksne, midnatsprosecco og linser, live Cena Cantata samt DJ-set til kl. 03:00."
      ],
      [
        "Hvordan kommer man nemt frem med familien, og hvordan bestiller man bord?",
        "Restauranten ligger på Bastioni di Porta Nuova 9 lige ved Piazza XXV Aprile og Corso Como, 5 minutters gang fra metro M2 Moscova og M2/M5 Porta Garibaldi. Book direkte på WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Program for Familienytår 2027",
    "menusHeading": "Officielle menuer: Nytårsmiddag for voksne 75 € og børnemenu 40 €",
    "conditionsHeading": "Familieforhold, Inkluderet i Prisen & Transport",
    "kidsMenuTitle": "Børnemenu for børn op til 12 år (40 €)",
    "kidsCourseLabels": [
      "Forret",
      "Første ret",
      "Hovedret",
      "Drikkevarer"
    ],
    "kidsDishes": [
      "Et stykke pizza",
      "Pasta med tomatsauce",
      "Paneret schnitzel med pommes frites",
      "Drikkevarer inkluderet"
    ],
    "kidsMenuNote": "Børnemenuen er inkluderet i prisen på 40 € for børn op til 12 år. Skriv til os på WhatsApp +39 351 912 7047 om højstole, allergier eller intolerancer."
  },
  "et": {
    "nyeTitle": "Pere aastavahetus 2027",
    "milano": "Milano",
    "dec31": "Neljapäev, 31. detsember 2026",
    "title": "Pere aastavahetus 2027 restoranis Carlsberg Øl Milano · Õhtusöök, Cena Cantata ja DJ (75 € · Lapsed 40 €)",
    "sub": "Carlsberg Øl Milano · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Täiskasvanud 75 € · Lapsed kuni 12 a 40 €",
    "desc": "Võtke 2027. aasta vastu kogu perega Carlsberg Øl Milano avarates ajalooliste telliskivivõlvidega saalides aadressil Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como piirkond, 5-minutilise jalutuskäigu kaugusel M2 Moscova ja M2/M5 Porta Garibaldi metroojaamadest). Teie laud jääb broneerituks kogu õhtuks ametlikult kinnitatud hindadega 75 € täiskasvanule ja 40 € kuni 12-aastastele lastele: hinnas on lauda serveeritud pidulik õhtusöök, rõõmsameelne elava muusikaga Itaalia Cena Cantata nii vanematele, lastele kui ka teismelistele, mineraalvesi, kohv, 1 pudel Vino Nobile di Montepulciano või Vermentino di Gallura veini iga 4 täiskasvanu kohta, kesköine prosecco, traditsiooniline cotechino läätsedega ja DJ-sett kuni kella 03:00-ni. Lastel on oma menüü: eelroaks tükk pitsat, pasta tomatikastmega, paneeritud šnitsel friikartulitega ja joogid. Kirjutage meile WhatsAppis +39 351 912 7047 mugavate perelaudade ja lastetoolide kokkuleppimiseks.",
    "music": "Rõõmus elav Itaalia Cena Cantata vanematele, lastele ja noortele · Kesköine loendus ja DJ-sett kuni 03:00",
    "dress": "Pidulik ja mugav aastavahetuse riietus täiskasvanutele ning lastele",
    "priceSum": "Täiskasvanud 75 € · Lapsed kuni 12 a 40 € koos lastemenüüga · Serveeritud õhtusöök + Vein (1 pdl / 4 täiskasvanut) + Pere Cena Cantata + DJ",
    "tierLabel": "Täiskasvanud · Perede ja gruppide serveeritud aastavahetuse õhtusöök + Cena Cantata + DJ-sett (alates 20:30)",
    "tierPrice": "75 € täiskasvanu kohta",
    "tierDesc": "Reserveeritud laud kogu ööks koos neljakäigulise serveeritud menüüga (mere- ja maa-eelroogade kolmik, Carnaroli risoto puravike ja safraniga, laavakivil küpsetatud veise-ribeye värske kartuliga, pandoro-tiramisù šokolaaditükikestega), vee, kohvi, 1 pudeli Montepulciano või Vermentino veiniga 4 täiskasvanu kohta, kesköise prosecco ja läätsede ning DJ-setiga. Kuni 12-aastastele lastele on lastemenüü hinnaga 40 €; perelauad ja söögitoolid WhatsAppi +39 351 912 7047 kaudu.",
    "kidsTierLabel": "Lapsed kuni 12 a · Lastemenüü + Koht perelauas (alates 20:30)",
    "kidsTierPrice": "40 € lapse kohta (kuni 12 a)",
    "kidsTierDesc": "Hind kuni 12-aastastele (k.a) lastele koos istekohaga perelauas kogu õhtuks (20:30 – 03:00). Lastemenüü: eelroaks tükk pitsat, pasta tomatikastmega, paneeritud šnitsel friikartulitega ja joogid. Seejärel elav Cena Cantata ja kesköö koos perega. Lastetoolide, allergiate või toidutalumatuse asjus kirjutage meile WhatsAppis +39 351 912 7047.",
    "highlights": [
      "Soe ja mugav aastavahetus lastega peredele aadressil Bastioni di Porta Nuova 9 koos kindla lauaga kogu õhtuks",
      "Kinnitatud ametlikud hinnad: 75 € täiskasvanu kohta (4 serveeritud käiku, vesi, kohv, vein 1/4 ja õnneläätsed) ning 40 € kuni 12-aastastele lastele",
      "Hinnas 1 pudel Montepulciano või Vermentino veini iga 4 täiskasvanu kohta ja kesköine prosecco tervitusjook",
      "Lastemenüü 40 € kuni 12-aastastele (tükk pitsat, pasta tomatikastmega, paneeritud šnitsel friikartulitega ja joogid); perelauad ja lastetoolid WhatsAppis +39 351 912 7047"
    ],
    "source": "Carlsberg Øl Milano ametlikult kinnitatud 2027. aasta menüü ja hinnakiri (Bastioni di Porta Nuova 9, 31. detsember 2026 kell 20:30–03:00): peresõbralik serveeritud õhtusöök koos Cena Cantata ja DJ-setiga hinnaga 75 € täiskasvanule (1 pudel veini 4 täiskasvanu kohta, vesi, kohv, prosecco ja läätsed) ning 40 € kuni 12-aastastele lastele koos lastemenüüga (tükk pitsat, pasta tomatikastmega, paneeritud šnitsel friikartulitega ja joogid). Perelauad ja lastetoolid WhatsAppis +39 351 912 7047.",
    "steps": [
      "20:30 Uste avamine aadressil Bastioni di Porta Nuova 9 ja mugav istumine broneeritud perelaudadesse",
      "21:00 Neljakäiguline serveeritud vana-aasta õhtusöök elava ja kaasahaarava Itaalia Cena Cantata saatel",
      "00:00 Ühine uue aasta vastuvõtmine, täiskasvanute prosecco-tost ja traditsiooniline cotechino läätsedega",
      "00:30 – 03:00 Uusaastapidu DJ-muusikaga, kus pere laud jääb kogu ööks teie kasutusse"
    ],
    "menuTitle": "Ametlik pere aastavahetuse menüü 2027 · Cena Cantata ja DJ (75 €)",
    "menuBev": "75 € täiskasvanuhinna sees: mineraalvesi, kohv, 1 pudel Vino Nobile di Montepulciano või Vermentino di Gallura veini iga 4 täiskasvanu kohta ning kesköine prosecco cotechino ja läätsedega. Kuni 12-aastastel lastel on oma lastemenüü hinnaga 40 €.",
    "courseLabels": [
      "Eelroog",
      "Esimene käik",
      "Pearoog",
      "Magustoit",
      "Kesköö traditsioon"
    ],
    "dishes": [
      "Veneetsia moodi gratineeritud kammkarbid, Patanegra singiga kartulikroketid vardas ja Parmigiano korvike puntarelle, burrata ning Kantaabria anšoovistega",
      "Carnaroli risoto puravike ja ehtsate safraniniitidega",
      "Laavakivil grillitud veise-ribeye chimichurri kastme ja röstitud värskete kartulitega",
      "Pühadehõnguline pandoro-tiramisù tumeda šokolaadi tilkadega",
      "Traditsiooniline cotechino õnneläätsedega ja klaas proseccot uue aasta tervituseks"
    ],
    "faqs": [
      [
        "Miks sobib Carlsberg Øl Milano hästi laste ja noortega peredele vana-aastaõhtuks?",
        "Avarad võlvsaalid tagavad kogu perele rahuliku oma laua terveks õhtuks, ühendades korraliku teenindusega õhtusöögi ja rõõmsa Itaalia elava muusika."
      ],
      [
        "Kui palju see maksab täiskasvanutele ja kuni 12-aastastele lastele ning mis on lastemenüüs?",
        "Restorani ametlikult kinnitatud hinnad on 75 € täiskasvanule ja 40 € kuni 12-aastastele (k.a) lastele. Lastehinna sees on lastemenüü: eelroaks tükk pitsat, pasta tomatikastmega, paneeritud šnitsel friikartulitega ja joogid. Kirjutage meile aegsasti WhatsAppis +39 351 912 7047, siis paneme kogu pere ühte lauda ja seame lastetoolid valmis; andke teada ka allergiatest või toidutalumatusest."
      ],
      [
        "Mis täpselt kuulub 75 € hinna sisse?",
        "Hind sisaldab lauda alates 20:30, nelja serveeritud käiku, vett, kohvi, 1 pudelit Montepulciano või Vermentino veini 4 täiskasvanu kohta, kesköist proseccot ja läätsi, elavat Cena Cantatat ja DJ-setti kuni 03:00-ni."
      ],
      [
        "Kuidas perega mugavalt kohale tulla ja lauda broneerida?",
        "Restoran asub Bastioni di Porta Nuova 9, Piazza XXV Aprile ja Corso Como kõrval, 5 minuti jalutuskäigu kaugusel M2 Moscova ja M2/M5 Porta Garibaldi metroost. Broneerimine WhatsAppis +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Pere aastavahetuse 2027 ajakava",
    "menusHeading": "Ametlikud menüüd: täiskasvanute pidulik õhtusöök 75 € ja lastemenüü 40 €",
    "conditionsHeading": "Peremugavused, hinnas sisalduv ja Porta Nuova asukoht",
    "kidsMenuTitle": "Lastemenüü kuni 12-aastastele (40 €)",
    "kidsCourseLabels": [
      "Eelroog",
      "Esimene käik",
      "Pearoog",
      "Joogid"
    ],
    "kidsDishes": [
      "Tükk pitsat",
      "Pasta tomatikastmega",
      "Paneeritud šnitsel friikartulitega",
      "Joogid hinna sees"
    ],
    "kidsMenuNote": "Lastemenüü sisaldub kuni 12-aastaste laste 40 € hinnas. Lastetoolide, allergiate või toidutalumatuse asjus kirjutage meile WhatsAppis +39 351 912 7047."
  },
  "fi": {
    "nyeTitle": "Perheen uusivuosi 2027",
    "milano": "Milano",
    "dec31": "Torstai 31. joulukuuta 2026",
    "title": "Perheystävällinen uusivuosi 2027 Carlsberg Øl Milanossa · Illallinen, Cena Cantata & DJ (75 € · Lapset 40 €)",
    "sub": "Carlsberg Øl Milano · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Aikuiset 75 € · Lapset 12 v asti 40 €",
    "desc": "Juhli vuodenvaihdetta 2027 koko perheen voimin Carlsberg Øl Milanon tilavissa historiallisissa tiiliholvisaleissa osoitteessa Bastioni di Porta Nuova 9 (Porta Nuovan / Corso Comon alue, 5 minuutin kävelymatka M2 Moscova- ja M2/M5 Porta Garibaldi -metroasemilta). Oma pöytä pysyy varattuna seurueellenne koko illan virallisesti vahvistetuilla hinnoilla 75 € aikuiselta ja 40 € enintään 12-vuotiailta lapsilta: luvassa on pöytiin tarjoiltu juhlaillallinen, hyväntuulinen italialainen Cena Cantata -lauluilta vanhemmille, lapsille ja nuorille, kivennäisvesi, kahvi, 1 pullo Vino Nobile di Montepulciano- tai Vermentino di Gallura -viiniä jokaista 4 aikuista kohden, keskiyön prosecco-malja, perinteinen cotechino linsseineen sekä DJ-musiikkia klo 03:00 asti. Lapsille on oma menu: alkuruoaksi pala pizzaa, pastaa tomaattikastikkeella, leivitetty leike ja ranskalaiset sekä juomat. Viestitä meille WhatsAppissa +39 351 912 7047, niin järjestämme väljät perhepöydät ja syöttötuolit.",
    "music": "Iloinen italialainen live-Cena Cantata vanhemmille, lapsille ja nuorille · Keskiyön lähtölaskenta & DJ klo 03:00 asti",
    "dress": "Juhlava ja mukava uudenvuoden pukeutuminen aikuisille ja lapsille",
    "priceSum": "Aikuiset 75 € · Lapset 12 ikävuoteen asti 40 € sis. lastenmenun · Tarjoiltu illallinen + Viini (1 plo / 4 aikuista) + Perheiden Cena Cantata + DJ",
    "tierLabel": "Aikuiset · Perheiden ja ryhmien tarjoiltu uudenvuoden illallinen + Cena Cantata + DJ-setti (klo 20:30 alkaen)",
    "tierPrice": "75 € / aikuinen",
    "tierDesc": "Oma varattu pöytä koko illaksi ja neljän ruokalajin pöytiin tarjoiltu menu (meren ja maan alkuruokatrio, Carnaroli-risotto herkkutateilla ja sahramilla, laavakivellä paistettu naudan ribeye varhaisperunoilla, pandoro-tiramisù suklaapisaroilla), vesi, kahvi, 1 pullo Montepulciano- tai Vermentino-viiniä 4 aikuista kohden, keskiyön prosecco ja linssit sekä DJ-setti. Enintään 12-vuotiaille lapsille on 40 €:n lastenmenu; perhepöydät ja syöttötuolit WhatsAppista +39 351 912 7047.",
    "kidsTierLabel": "Lapset 12 ikävuoteen asti · Lastenmenu + Oma paikka perhepöydässä (klo 20:30 alkaen)",
    "kidsTierPrice": "40 € / lapsi (enintään 12 v)",
    "kidsTierDesc": "Hinta enintään 12-vuotiaille lapsille, ja paikka perheen pöydässä koko illaksi (20:30 – 03:00). Lastenmenu: alkuruoaksi pala pizzaa, pastaa tomaattikastikkeella, leivitetty leike ja ranskalaiset sekä juomat. Sen jälkeen live-Cena Cantata ja keskiyö perheen kanssa. Syöttötuoleista, allergioista tai ruoka-aineintoleransseista voit laittaa viestiä WhatsAppiin +39 351 912 7047.",
    "highlights": [
      "Lämminhenkinen ja vaivaton uudenvuodenaatto lapsiperheille osoitteessa Bastioni di Porta Nuova 9 omassa pöydässä koko illan",
      "Vahvistetut viralliset hinnat: 75 € aikuiselta (4 tarjoiltua ruokalajia, vesi, kahvi, viini 1/4 ja linssit) ja 40 € enintään 12-vuotiailta lapsilta",
      "Hintaan kuuluu 1 pullo Montepulciano- tai Vermentino-viiniä 4 aikuista kohden sekä keskiyön prosecco-malja",
      "Lastenmenu 40 € enintään 12-vuotiaille (pala pizzaa, pastaa tomaattikastikkeella, leivitetty leike ja ranskalaiset sekä juomat); perhepöydät ja syöttötuolit WhatsAppista +39 351 912 7047"
    ],
    "source": "Carlsberg Øl Milanon vahvistettu virallinen 2027 uudenvuoden menu ja hinnasto (Bastioni di Porta Nuova 9, 31.12.2026 klo 20:30–03:00): perheystävällinen tarjoiltu illallinen, Cena Cantata ja DJ-setti hintaan 75 € aikuiselta (sis. 1 viinipullon 4 aikuista kohden, veden, kahvin, proseccon ja linssit) ja 40 € enintään 12-vuotiailta lapsilta, sisältäen lastenmenun (pala pizzaa, pastaa tomaattikastikkeella, leivitetty leike ja ranskalaiset sekä juomat). Perhepöydät ja syöttötuolit WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Ovet avautuvat osoitteessa Bastioni di Porta Nuova 9 ja rauhallinen asettuminen varattuihin perhepöytiin",
      "21:00 Neljän ruokalajin tarjoiltu juhlaillallinen elävän italialaisen Cena Cantata -musiikin säestyksellä",
      "00:00 Koko perheen yhteinen vuodenvaihteen laskenta, aikuisten prosecco-malja ja cotechino linssien kera",
      "00:30 – 03:00 Uudenvuoden juhlat ja DJ-setti oman perhepöydän säilyessä käytössänne loppuun asti"
    ],
    "menuTitle": "Virallinen perheiden uudenvuoden menu 2027 · Cena Cantata & DJ (75 €)",
    "menuBev": "75 € aikuishintaan sisältyy: kivennäisvesi, kahvi, 1 pullo Vino Nobile di Montepulciano- tai Vermentino di Gallura -viiniä jokaista 4 aikuista kohden sekä keskiyön prosecco-lasillinen cotechinon ja linssien kera. Enintään 12-vuotiaille lapsille on oma lastenmenu hintaan 40 €.",
    "courseLabels": [
      "Alkuruoka",
      "Ensimmäinen ruokalaji",
      "Pääruoka",
      "Jälkiruoka",
      "Keskiyön perinne"
    ],
    "dishes": [
      "Venetsialaiseen tapaan gratinoidut kampasimpukat, Patanegra-perunakroketit vartaassa ja Parmigiano-kori puntarellen, burratan sekä Kantabrian sardellien kera",
      "Carnaroli-risotto herkkutateilla ja aidoilla sahraminluoteilla",
      "Laavakivellä grillattu naudan ribeye chimichurri-kastikkeen ja paahdettujen varhaisperunoiden kera",
      "Juhlava pandoro-tiramisù tummilla suklaapisaroilla",
      "Perinteinen italialainen cotechino onnenlinsseillä ja lasillinen proseccoa maljannostoon"
    ],
    "faqs": [
      [
        "Miksi Carlsberg Øl Milano sopii erityisen hyvin lapsiperheille uudenvuodenaattona?",
        "Avarat holvisalit takaavat koko perheelle oman rauhallisen pöydän koko illaksi, ja pöytiin tarjoiltu illallinen yhdistyy iloiseen italialaiseen yhteislauluun ilman yökerhoruuhkaa."
      ],
      [
        "Paljonko ilta maksaa aikuisilta ja enintään 12-vuotiailta lapsilta, ja mitä lastenmenuun kuuluu?",
        "Ravintolan virallisesti vahvistetut hinnat ovat 75 € aikuiselta ja 40 € enintään 12-vuotiaalta lapselta. Lasten hintaan sisältyy lastenmenu: alkuruoaksi pala pizzaa, pastaa tomaattikastikkeella, leivitetty leike ja ranskalaiset sekä juomat. Laita meille etukäteen viestiä WhatsAppiin +39 351 912 7047, niin istutamme koko perheen samaan pöytään ja varaamme syöttötuolit; kerro samalla myös mahdollisista allergioista tai intoleransseista."
      ],
      [
        "Mitä kaikkea 75 € henkilöhintaan sisältyy?",
        "Hintaan kuuluvat varattu pöytä klo 20:30 alkaen, neljä tarjoiltua ruokalajia, vesi, kahvi, 1 pullo Montepulciano- tai Vermentino-viiniä 4 aikuista kohden, keskiyön prosecco ja linssit, live-Cena Cantata sekä DJ klo 03:00 saakka."
      ],
      [
        "Miten paikalle pääsee helposti perheen kanssa ja kuinka varaus tehdään?",
        "Ravintola sijaitsee osoitteessa Bastioni di Porta Nuova 9 aivan Piazza XXV Aprilen ja Corso Comon vieressä, 5 minuutin kävelymatkan päässä M2 Moscova- ja M2/M5 Porta Garibaldi -asemista. Varaa WhatsAppissa +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Perheiden uudenvuoden 2027 aikataulu",
    "menusHeading": "Viralliset menut: aikuisten uudenvuodenillallinen 75 € ja lastenmenu 40 €",
    "conditionsHeading": "Perhepalvelut, hintaan sisältyvät edut & saapuminen",
    "kidsMenuTitle": "Lastenmenu enintään 12-vuotiaille (40 €)",
    "kidsCourseLabels": [
      "Alkuruoka",
      "Ensimmäinen ruokalaji",
      "Pääruoka",
      "Juomat"
    ],
    "kidsDishes": [
      "Pala pizzaa",
      "Pastaa tomaattikastikkeella",
      "Leivitetty leike ja ranskalaiset",
      "Juomat sisältyvät"
    ],
    "kidsMenuNote": "Lastenmenu sisältyy enintään 12-vuotiaiden lasten 40 €:n hintaan. Syöttötuoleista, allergioista tai ruoka-aineintoleransseista voit laittaa viestiä WhatsAppiin +39 351 912 7047."
  },
  "el": {
    "nyeTitle": "Οικογενειακή Πρωτοχρονιά 2027",
    "milano": "Μιλάνο",
    "dec31": "Πέμπτη 31 Δεκεμβρίου 2026",
    "title": "Οικογενειακό Ρεβεγιόν 2027 στο Carlsberg Øl Μιλάνο · Δείπνο, Cena Cantata & DJ (75 € · Παιδιά 40 €)",
    "sub": "Carlsberg Øl Μιλάνο · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Ενήλικες 75 € · Παιδιά έως 12 ετών 40 €",
    "desc": "Υποδεχθείτε το 2027 με όλη την οικογένεια κάτω από τις ευρύχωρες ιστορικές τούβλινες καμάρες του Carlsberg Øl Μιλάνο στην οδό Bastioni di Porta Nuova 9 (περιοχή Porta Nuova / Corso Como, 5 λεπτά με τα πόδια από τους σταθμούς μετρό M2 Moscova και M2/M5 Porta Garibaldi). Το τραπέζι σας παραμένει κρατημένο για όλη τη βραδιά στις επίσημα επιβεβαιωμένες τιμές των 75 € ανά ενήλικα και 40 € για παιδιά έως 12 ετών: περιλαμβάνει σερβιριστό εορταστικό δείπνο, χαρούμενη ζωντανή ιταλική μουσική βραδιά Cena Cantata για γονείς, παιδιά και εφήβους, μεταλλικό νερό, καφέ, 1 φιάλη κρασί Vino Nobile di Montepulciano ή Vermentino di Gallura ανά 4 ενήλικες, πρόποση με prosecco τα μεσάνυχτα, παραδοσιακό cotechino με φακές και DJ set έως τις 03:00. Τα παιδιά έχουν το δικό τους μενού: ένα κομμάτι πίτσα για ορεκτικό, μακαρόνια με σάλτσα ντομάτας, σνίτσελ πανέ με πατάτες τηγανητές και ποτά. Στείλτε μας μήνυμα στο WhatsApp +39 351 912 7047 για άνετα οικογενειακά τραπέζια και παιδικά καρεκλάκια.",
    "music": "Χαρούμενη ζωντανή ιταλική Cena Cantata για γονείς, παιδιά και εφήβους · Αντίστροφη μέτρηση & DJ set έως τις 03:00",
    "dress": "Κομψό και άνετο γιορτινό ντύσιμο για ενήλικες και παιδιά",
    "priceSum": "Ενήλικες 75 € · Παιδιά έως 12 ετών 40 € με παιδικό μενού · Σερβιριστό δείπνο + Κρασί (1 φιάλη / 4 ενήλικες) + Οικογενειακή Cena Cantata + DJ",
    "tierLabel": "Ενήλικες · Οικογενειακό Σερβιριστό Ρεβεγιόν Πρωτοχρονιάς + Cena Cantata + DJ Set (από 20:30)",
    "tierPrice": "75 € ανά ενήλικα",
    "tierDesc": "Κρατημένο τραπέζι για όλη τη νύχτα με πλήρες σερβιριστό μενού τεσσάρων σταδίων (τριπλό ορεκτικό θαλασσινών και αλλαντικών, ριζότο Carnaroli με μανιτάρια porcini και κρόκο Κοζάνης/σαφράν, μοσχαρίσιο ribeye στη λάβα με φρέσκες πατάτες, γιορτινό τιραμισού pandoro με σταγόνες σοκολάτας), νερό, καφέ, 1 φιάλη κρασί Montepulciano ή Vermentino ανά 4 ενήλικες, prosecco και φακές τα μεσάνυχτα, καθώς και DJ set. Για παιδιά έως 12 ετών υπάρχει το παιδικό μενού των 40 €· οικογενειακή διάταξη τραπεζιών και παιδικά καρεκλάκια μέσω WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Παιδιά έως 12 ετών · Παιδικό Μενού + Θέση στο Οικογενειακό Τραπέζι (από 20:30)",
    "kidsTierPrice": "40 € ανά παιδί (έως 12 ετών)",
    "kidsTierDesc": "Τιμή για παιδιά έως και 12 ετών, με θέση στο οικογενειακό τραπέζι για όλη τη βραδιά (20:30 – 03:00). Παιδικό μενού: ένα κομμάτι πίτσα για ορεκτικό, μακαρόνια με σάλτσα ντομάτας, σνίτσελ πανέ με πατάτες τηγανητές και ποτά. Μετά, ζωντανή Cena Cantata και αλλαγή του χρόνου με την οικογένεια. Για παιδικά καρεκλάκια, αλλεργίες ή δυσανεξίες στείλτε μας μήνυμα στο WhatsApp +39 351 912 7047.",
    "highlights": [
      "Φιλόξενο και άνετο ρεβεγιόν για οικογένειες με παιδιά και εφήβους στη Bastioni di Porta Nuova 9 με δικό σας τραπέζι όλο το βράδυ",
      "Επιβεβαιωμένες επίσημες τιμές: 75 € ανά ενήλικα (4 σερβιριστά πιάτα, νερό, καφές, κρασί 1/4, φακές) και 40 € για παιδιά έως 12 ετών",
      "Περιλαμβάνεται 1 φιάλη κρασί Montepulciano ή Vermentino ανά 4 ενήλικες και ποτήρι prosecco στην αλλαγή του χρόνου",
      "Παιδικό μενού 40 € για παιδιά έως 12 ετών (ένα κομμάτι πίτσα, μακαρόνια με σάλτσα ντομάτας, σνίτσελ πανέ με πατάτες τηγανητές και ποτά)· οικογενειακά τραπέζια και παιδικά καρεκλάκια μέσω WhatsApp +39 351 912 7047"
    ],
    "source": "Επίσημα επιβεβαιωμένο μενού και τιμοκατάλογος 2027 του Carlsberg Øl Μιλάνο (Bastioni di Porta Nuova 9, 31 Δεκεμβρίου 2026, 20:30–03:00): οικογενειακό σερβιριστό δείπνο με Cena Cantata και DJ set στα 75 € ανά ενήλικα (1 φιάλη κρασί ανά 4 ενήλικες, νερό, καφέ, prosecco και φακές) και 40 € για παιδιά έως 12 ετών με παιδικό μενού (ένα κομμάτι πίτσα, μακαρόνια με σάλτσα ντομάτας, σνίτσελ πανέ με πατάτες τηγανητές και ποτά). Οικογενειακά τραπέζια και παιδικά καρεκλάκια στο WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Άνοιγμα θυρών στη Bastioni di Porta Nuova 9 και άνετη τακτοποίηση στα κρατημένα οικογενειακά τραπέζια",
      "21:00 Σερβιριστό δείπνο τεσσάρων πιάτων με ζωντανά ιταλικά τραγούδια Cena Cantata για μικρούς και μεγάλους",
      "00:00 Οικογενειακή αντίστροφη μέτρηση, πρόποση με prosecco για τους ενήλικες και παραδοσιακό cotechino με φακές",
      "00:30 – 03:00 Πρωτοχρονιάτικη γιορτή με DJ set διατηρώντας το οικογενειακό σας τραπέζι όλη τη βραδιά"
    ],
    "menuTitle": "Επίσημο Οικογενειακό Μενού Πρωτοχρονιάς 2027 · Cena Cantata & DJ (75 €)",
    "menuBev": "Στην τιμή ενηλίκων των 75 € περιλαμβάνονται: μεταλλικό νερό, καφές, 1 φιάλη Vino Nobile di Montepulciano ή Vermentino di Gallura ανά 4 ενήλικες και ποτήρι prosecco τα μεσάνυχτα με cotechino και φακές. Τα παιδιά έως 12 ετών έχουν το δικό τους παιδικό μενού στα 40 €.",
    "courseLabels": [
      "Ορεκτικό",
      "Πρώτο Πιάτο",
      "Κυρίως Πιάτο",
      "Επιδόρπιο",
      "Παράδοση Μεσονυχτίων"
    ],
    "dishes": [
      "Χτένια ογκρατέν αλά βενετσιάνα, κροκέτες πατάτας με ζαμπόν Patanegra σε ξυλάκι και καλαθάκι παρμεζάνας με puntarelle, burrata και αντζούγιες Κανταβρίας",
      "Ριζότο Carnaroli με βασιλομανίταρα porcini και στήμονες σαφράν",
      "Μοσχαρίσιο ribeye ψημένο σε πέτρα λάβας με σάλτσα chimichurri και ψητές φρέσκες πατάτες",
      "Γιορτινό τιραμισού με χριστουγεννιάτικο pandoro και σταγόνες μαύρης σοκολάτας",
      "Παραδοσιακό ιταλικό cotechino με φακές καλοτυχίας και ποτήρι prosecco για την πρόποση"
    ],
    "faqs": [
      [
        "Γιατί το Carlsberg Øl Μιλάνο ταιριάζει ιδιαίτερα σε οικογένειες με παιδιά την παραμονή Πρωτοχρονιάς;",
        "Οι άνετες θολωτές αίθουσες εξασφαλίζουν δικό σας σταθερό τραπέζι για όλη τη βραδιά, συνδυάζοντας προσεγμένο σερβιριστό φαγητό με ζωντανή χαρούμενη μουσική χωρίς συνωστισμό."
      ],
      [
        "Πόσο κοστίζει για ενήλικες και παιδιά έως 12 ετών και τι περιλαμβάνει το παιδικό μενού;",
        "Οι επίσημα επιβεβαιωμένες τιμές του καταστήματος είναι 75 € ανά ενήλικα και 40 € για παιδιά έως και 12 ετών. Η παιδική τιμή περιλαμβάνει το παιδικό μενού: ένα κομμάτι πίτσα για ορεκτικό, μακαρόνια με σάλτσα ντομάτας, σνίτσελ πανέ με πατάτες τηγανητές και ποτά. Στείλτε μας από πριν μήνυμα στο WhatsApp +39 351 912 7047 για να καθίσει όλη η οικογένεια στο ίδιο τραπέζι και να ετοιμάσουμε παιδικά καρεκλάκια· πείτε μας επίσης για τυχόν αλλεργίες ή δυσανεξίες."
      ],
      [
        "Τι ακριβώς περιλαμβάνει η τιμή των 75 € ανά άτομο;",
        "Περιλαμβάνει κρατημένο τραπέζι από τις 20:30, τέσσερα σερβιριστά πιάτα, νερό, καφέ, 1 φιάλη κρασί Montepulciano ή Vermentino ανά 4 ενήλικες, prosecco και φακές τα μεσάνυχτα, ζωντανή Cena Cantata και DJ set έως τις 03:00."
      ],
      [
        "Πώς θα φτάσουμε εύκολα με την οικογένεια και πώς γίνεται η κράτηση;",
        "Το εστιατόριο βρίσκεται στη Bastioni di Porta Nuova 9 δίπλα στην Piazza XXV Aprile και το Corso Como, 5 λεπτά με τα πόδια από το μετρό M2 Moscova και M2/M5 Porta Garibaldi. Κρατήσεις στο WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Πρόγραμμα Οικογενειακού Ρεβεγιόν 2027",
    "menusHeading": "Επίσημα Μενού: Δείπνο Ενηλίκων 75 € και Παιδικό Μενού 40 €",
    "conditionsHeading": "Παροχές για Οικογένειες & Πρόσβαση στην Porta Nuova",
    "kidsMenuTitle": "Παιδικό Μενού για παιδιά έως 12 ετών (40 €)",
    "kidsCourseLabels": [
      "Ορεκτικό",
      "Πρώτο Πιάτο",
      "Κυρίως Πιάτο",
      "Ποτά"
    ],
    "kidsDishes": [
      "Ένα κομμάτι πίτσα",
      "Μακαρόνια με σάλτσα ντομάτας",
      "Σνίτσελ πανέ με πατάτες τηγανητές",
      "Τα ποτά περιλαμβάνονται"
    ],
    "kidsMenuNote": "Το παιδικό μενού περιλαμβάνεται στην τιμή των 40 € για παιδιά έως 12 ετών. Για παιδικά καρεκλάκια, αλλεργίες ή δυσανεξίες στείλτε μας μήνυμα στο WhatsApp +39 351 912 7047."
  },
  "hu": {
    "nyeTitle": "Családi Szilveszter 2027",
    "milano": "Milánó",
    "dec31": "2026. december 31., csütörtök",
    "title": "Családi Szilveszter 2027 a Carlsberg Øl Milánóban · Vacsora, Cena Cantata és DJ (75 € · Gyermek 40 €)",
    "sub": "Carlsberg Øl Milánó · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Felnőtt 75 € · Gyermek 12 éves korig 40 €",
    "desc": "Köszöntse a 2027-es új évet az egész családdal a Carlsberg Øl Milánó tágas, történelmi téglaboltozatos termeiben, a Bastioni di Porta Nuova 9 szám alatt (Porta Nuova / Corso Como negyed, 5 perc sétára az M2 Moscova és az M2/M5 Porta Garibaldi metróállomásoktól). Asztaluk egész estére foglalt marad a hivatalosan megerősített 75 € felnőtt és 40 € gyermek (12 éves korig) árakon: felszolgált ünnepi vacsora, szülőknek, gyerekeknek és kamaszoknak egyaránt élvezetes élő olasz Cena Cantata műsor, ásványvíz, kávé, 4 felnőttenként 1 üveg Vino Nobile di Montepulciano vagy Vermentino di Gallura bor, éjfélkor prosecco koccintás, hagyományos lencse cotechinóval, majd DJ-szett 03:00 óráig. A gyerekeknek saját menü jár: előételnek egy szelet pizza, paradicsomszószos tészta, rántott hús hasábburgonyával és italok. Írjon nekünk WhatsAppon a +39 351 912 7047 számon kényelmes családi asztalok és etetőszékek egyeztetéséhez.",
    "music": "Vidám élő olasz Cena Cantata szülőknek, gyerekeknek és tiniknek · Éjféli visszaszámlálás és DJ-szett 03:00-ig",
    "dress": "Elegáns és kényelmes ünnepi viselet felnőtteknek és gyerekeknek",
    "priceSum": "Felnőttek 75 € · Gyermekek 12 éves korig 40 € gyermekmenüvel · Felszolgált vacsora + Bor (4 felnőttenként 1 üveg) + Családi Cena Cantata + DJ",
    "tierLabel": "Felnőttek · Családi és csoportos felszolgált szilveszteri vacsora + Cena Cantata + DJ-szett (20:30-tól)",
    "tierPrice": "75 € / felnőtt",
    "tierDesc": "Saját foglalt asztal egész éjszakára négyfogásos felszolgált menüvel (háromrészes tengeri és szárazföldi előétel, vargányás és sáfrányos Carnaroli rizottó, lávakövön sült marha ribeye újburgonyával, csokoládécseppes pandoro tiramisù), vízzel, kávéval, 4 felnőttenként 1 üveg Montepulciano vagy Vermentino borral, éjféli proseccóval és lencsével, valamint DJ-szettel. 12 éves korig a gyerekeknek 40 €-s gyermekmenü jár; családi asztalelrendezés és etetőszék a +39 351 912 7047 WhatsApp-számon kérhető.",
    "kidsTierLabel": "Gyermekek 12 éves korig · Gyermekmenü + hely a családi asztalnál (20:30-tól)",
    "kidsTierPrice": "40 € / gyermek (12 éves korig)",
    "kidsTierDesc": "Gyermekár 12 éves korig (a 12 éveseket is beleértve), hellyel a családi asztalnál egész estére (20:30 – 03:00). Gyermekmenü: előételnek egy szelet pizza, paradicsomszószos tészta, rántott hús hasábburgonyával és italok. Utána élő Cena Cantata és éjfél a családdal. Etetőszékkel, ételallergiával vagy -intoleranciával kapcsolatban írjon nekünk WhatsAppon a +39 351 912 7047 számon.",
    "highlights": [
      "Barátságos, kényelmes szilveszter gyerekes családoknak a Bastioni di Porta Nuova 9 alatt, egész este saját asztallal",
      "Megerősített hivatalos árak: felnőtteknek 75 € (4 felszolgált fogás, víz, kávé, bor 1/4, éjféli lencse) és 12 éves korig gyermekeknek 40 €",
      "4 felnőttenként 1 üveg Montepulciano vagy Vermentino bor, valamint éjféli prosecco koccintás az árban",
      "40 €-s gyermekmenü 12 éves korig (egy szelet pizza, paradicsomszószos tészta, rántott hús hasábburgonyával és italok); családi asztalok és etetőszékek WhatsAppon: +39 351 912 7047"
    ],
    "source": "A Carlsberg Øl Milánó hivatalosan visszaigazolt 2027-es menüje és árlistája (Bastioni di Porta Nuova 9, 2026. december 31., 20:30–03:00): családbarát felszolgált vacsora Cena Cantata műsorral és DJ-szettel felnőtteknek 75 € (4 felnőttenként 1 üveg borral, vízzel, kávéval, proseccóval és lencsével), gyermekeknek 12 éves korig 40 € gyermekmenüvel (egy szelet pizza, paradicsomszószos tészta, rántott hús hasábburgonyával és italok). Családi asztalok és etetőszékek: WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Kapunyitás a Bastioni di Porta Nuova 9 alatt és kényelmes helyfoglalás a lefoglalt családi asztaloknál",
      "21:00 Négyfogásos felszolgált szilveszteri vacsora élő, jó hangulatú olasz Cena Cantata dalokkal",
      "00:00 Közös családi visszaszámlálás éjfélkor, prosecco a felnőtteknek és hagyományos cotechino lencsével",
      "00:30 – 03:00 Újévi ünneplés DJ-szettel úgy, hogy a család asztala végig megmarad"
    ],
    "menuTitle": "Hivatalos Családi Szilveszteri Menü 2027 · Cena Cantata és DJ (75 €)",
    "menuBev": "A 75 €-s felnőtt ár tartalmazza: ásványvíz, kávé, 4 felnőttenként 1 üveg Vino Nobile di Montepulciano vagy Vermentino di Gallura bor, valamint éjfélkor egy pohár prosecco cotechinóval és lencsével. A gyerekeknek 12 éves korig saját gyermekmenü jár 40 €-ért.",
    "courseLabels": [
      "Előétel",
      "Első fogás",
      "Főétel",
      "Desszert",
      "Éjféli hagyomány"
    ],
    "dishes": [
      "Velencei módra gratinírozott Szent Jakab-kagyló, Patanegra sonkás burgonyakrokett nyárson és Parmigiano kosárka puntarellével, burratával és kantábriai szardellával",
      "Carnaroli rizottó erdei vargányával és valódi sáfránybibével",
      "Lávakövön sült marha ribeye chimichurri mártással és sült újburgonyával",
      "Ünnepi pandoro tiramisù étcsokoládé-cseppekkel",
      "Hagyományos olasz cotechino szerencsehozó újévi lencsével és egy pohár proseccóval"
    ],
    "faqs": [
      [
        "Miért ideális választás a Carlsberg Øl Milánó gyerekes és kamaszos családoknak szilveszterkor?",
        "A tágas boltozatos termekben a család egész este saját, kényelmes asztalnál ülhet, ahol a felszolgált ünnepi vacsora és a barátságos élő olasz zene zsúfoltság nélkül élvezhető."
      ],
      [
        "Mennyibe kerül felnőtteknek és 12 éves korig a gyerekeknek, és mi van a gyermekmenüben?",
        "Az étterem hivatalosan megerősített díja felnőtteknek 75 €, gyermekeknek 12 éves korig pedig 40 €. A gyermekár tartalmazza a gyermekmenüt: előételnek egy szelet pizza, paradicsomszószos tészta, rántott hús hasábburgonyával és italok. Ha előre ír nekünk WhatsAppon a +39 351 912 7047 számon, a családot egy asztalhoz ültetjük és etetőszéket készítünk elő; az esetleges ételallergiát vagy -intoleranciát is jelezze."
      ],
      [
        "Mit tartalmaz pontosan a fejenkénti 75 €-s ár?",
        "Tartalmazza a foglalt asztalt 20:30-tól, a négy felszolgált fogást, a vizet és kávét, 4 felnőttenként 1 üveg Montepulciano vagy Vermentino bort, az éjféli proseccót és lencsét, az élő Cena Cantatát és a DJ-szettet 03:00-ig."
      ],
      [
        "Hogyan közelíthető meg könnyen családdal, és hogyan lehet foglalni?",
        "Az étterem a Bastioni di Porta Nuova 9 alatt található a Piazza XXV Aprile és a Corso Como mellett, 5 perc sétára az M2 Moscova és az M2/M5 Porta Garibaldi metrótól. Foglalás: WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Családi Szilveszter 2027 Programterv",
    "menusHeading": "Hivatalos menük: 75 €-s felnőtt vacsora és 40 €-s gyermekmenü",
    "conditionsHeading": "Családbarát Szolgáltatások, Tartalom és Megközelítés",
    "kidsMenuTitle": "Gyermekmenü 12 éves korig (40 €)",
    "kidsCourseLabels": [
      "Előétel",
      "Első fogás",
      "Főétel",
      "Italok"
    ],
    "kidsDishes": [
      "Egy szelet pizza",
      "Paradicsomszószos tészta",
      "Rántott hús hasábburgonyával",
      "Italok az árban"
    ],
    "kidsMenuNote": "A gyermekmenü benne van a 12 éves korig érvényes 40 €-s gyermekárban. Etetőszékkel, ételallergiával vagy -intoleranciával kapcsolatban írjon nekünk WhatsAppon a +39 351 912 7047 számon."
  },
  "ga": {
    "nyeTitle": "Oíche Chinn Bliana Teaghlaigh 2027",
    "milano": "Milano",
    "dec31": "Déardaoin, 31 Nollaig 2026",
    "title": "Oíche Chinn Bliana 2027 do Theaghlaigh ag Carlsberg Øl Milano · Dinnéar, Cena Cantata & DJ (75 € · Páistí 40 €)",
    "sub": "Carlsberg Øl Milano · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Daoine fásta 75 € · Páistí suas go 12 bhliain 40 €",
    "desc": "Cuir fáilte roimh 2027 leis an teaghlach ar fad faoi na boghtaí stairiúla brící i Carlsberg Øl Milano ag Bastioni di Porta Nuova 9 (ceantar Porta Nuova / Corso Como, siúlóid 5 nóiméad ó stáisiúin mheitreo M2 Moscova agus M2/M5 Porta Garibaldi). Fanann do bhord in áirithe don oíche ar fad ar na rátaí oifigiúla deimhnithe de 75 € do dhaoine fásta agus 40 € do pháistí suas go 12 bhliain d’aois: dinnéar seirbheáilte ag an mbord, ceol beo meidhreach Iodálach Cena Cantata do thuismitheoirí, páistí agus déagóirí, uisce mianraí, caife, 1 bhuidéal fíona Vino Nobile di Montepulciano nó Vermentino di Gallura in aghaidh gach 4 dhuine fásta, gloine prosecco ag meán oíche le cotechino agus linteoga, chomh maith le seit DJ go dtí 03:00. Tá a mbiachlár féin ag na páistí: slisín píotsa mar réamhchúrsa, pasta le hanlann trátaí, gríscín i mbrioscbhruar le sceallóga, agus deochanna. Seol teachtaireacht chugainn ar WhatsApp +39 351 912 7047 chun boird chompordacha teaghlaigh agus cathaoireacha arda a shocrú.",
    "music": "Ceol beo meidhreach Cena Cantata do thuismitheoirí, páistí agus déagóirí · Comhaireamh síos & DJ go dtí 03:00",
    "dress": "Feisteas galánta compordach Oíche Chinn Bliana do dhaoine fásta agus do pháistí",
    "priceSum": "Daoine fásta 75 € · Páistí suas go 12 bhliain 40 € le biachlár páistí · Dinnéar seirbheáilte + Fíon (1 bhuidéal / 4 dhuine fásta) + Cena Cantata + DJ",
    "tierLabel": "Daoine Fásta · Dinnéar Oíche Chinn Bliana do Theaghlaigh & Grúpaí + Cena Cantata + Seit DJ (ó 20:30)",
    "tierPrice": "75 € an duine fásta",
    "tierDesc": "Bord curtha in áirithe don oíche ar fad le biachlár ceithre chúrsa (tríréad réamhchúrsa mara agus tíre, risotto Carnaroli le beacáin porcini agus cróch, ribeye mairteola ar chloch laibhe le prátaí nua, tiramisù pandoro le braonta seacláide), uisce, caife, 1 bhuidéal fíona Montepulciano nó Vermentino in aghaidh 4 dhuine fásta, prosecco agus linteoga ag meán oíche, agus DJ. Tá an biachlár páistí 40 € ann do pháistí suas go 12 bhliain; boird theaghlaigh agus cathaoireacha arda trí WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Páistí suas go 12 bhliain · Biachlár Páistí + Suíochán ag Bord an Teaghlaigh (ó 20:30)",
    "kidsTierPrice": "40 € an páiste (suas go 12 bhliain)",
    "kidsTierDesc": "Ráta do pháistí suas go 12 bhliain d’aois san áireamh, le suíochán ag bord bhur dteaghlaigh don oíche ar fad (20:30 – 03:00). Biachlár páistí: slisín píotsa mar réamhchúrsa, pasta le hanlann trátaí, gríscín i mbrioscbhruar le sceallóga, agus deochanna. Ina dhiaidh sin, Cena Cantata beo agus meán oíche leis an teaghlach. Maidir le cathaoireacha arda, ailléirgí nó éadulaingtí, seol teachtaireacht chugainn ar WhatsApp +39 351 912 7047.",
    "highlights": [
      "Oíche Chinn Bliana fháilteach do theaghlaigh le páistí agus déagóirí ag Bastioni di Porta Nuova 9 le bord don oíche go léir",
      "Rátaí oifigiúla deimhnithe: 75 € an duine fásta (4 chúrsa seirbheáilte, uisce, caife, fíon 1/4, linteoga) agus 40 € do pháistí suas go 12 bhliain",
      "1 bhuidéal fíona Montepulciano nó Vermentino san áireamh do gach 4 dhuine fásta móide prosecco ag meán oíche",
      "Biachlár páistí 40 € do pháistí suas go 12 bhliain (slisín píotsa, pasta le hanlann trátaí, gríscín i mbrioscbhruar le sceallóga, agus deochanna); boird theaghlaigh agus cathaoireacha arda trí WhatsApp +39 351 912 7047"
    ],
    "source": "Biachlár agus rátaí oifigiúla deimhnithe 2027 Carlsberg Øl Milano (Bastioni di Porta Nuova 9, 31 Nollaig 2026, 20:30–03:00): dinnéar teaghlaigh le Cena Cantata agus seit DJ ar 75 € do dhaoine fásta (1 bhuidéal fíona do gach 4 dhuine fásta, uisce, caife, prosecco agus linteoga) agus 40 € do pháistí suas go 12 bhliain le biachlár páistí (slisín píotsa, pasta le hanlann trátaí, gríscín i mbrioscbhruar le sceallóga, agus deochanna). Boird theaghlaigh agus cathaoireacha arda trí WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Doirse ar oscailt ag Bastioni di Porta Nuova 9 agus suí compordach ag na boird theaghlaigh in áirithe",
      "21:00 Dinnéar ceithre chúrsa Oíche Chinn Bliana in éineacht le hamhráin bheo Cena Cantata",
      "00:00 Comhaireamh síos meán oíche le chéile, sláinte prosecco do dhaoine fásta agus cotechino le linteoga",
      "00:30 – 03:00 Ceiliúradh na Bliana Nua le DJ fad is a fhanann bord an teaghlaigh agaibh"
    ],
    "menuTitle": "Biachlár Oifigiúil Teaghlaigh Oíche Chinn Bliana 2027 · Cena Cantata & DJ (75 €)",
    "menuBev": "San áireamh sa ráta 75 € do dhaoine fásta: uisce mianraí, caife, 1 bhuidéal Vino Nobile di Montepulciano nó Vermentino di Gallura in aghaidh gach 4 dhuine fásta, agus gloine prosecco ag meán oíche le cotechino agus linteoga. Tá a mbiachlár féin ag páistí suas go 12 bhliain ar 40 €.",
    "courseLabels": [
      "Réamhchúrsa",
      "An Chéad Chúrsa",
      "Príomhchúrsa",
      "Milseog",
      "Traidisiún Mheán Oíche"
    ],
    "dishes": [
      "Muiríní gratin ar nós na Veinéise, croquettes prátaí Patanegra ar bhior agus ciseán Parmigiano le puntarelle, burrata agus ainseabhaithe Chantabria",
      "Risotto Carnaroli le beacáin porcini agus snáithíní cróich",
      "Ribeye mairteola ar chloch laibhe le hanlann chimichurri agus prátaí nua rósta",
      "Tiramisù pandoro Nollag le braonta seacláide dorcha",
      "Cotechino traidisiúnta na Bliana Nua le linteoga an áidh agus gloine prosecco"
    ],
    "faqs": [
      [
        "Cén fáth a bhfuil Carlsberg Øl Milano oiriúnach do theaghlaigh le páistí Oíche Chinn Bliana?",
        "Tugann na hallaí fairsinge boghtacha spás compordach ag bhur mbord féin ar feadh na hoíche, le dinnéar ceart seirbheáilte agus atmaisféar ceoil cairdiúil do gach aois."
      ],
      [
        "Cé mhéad a chosnaíonn sé do dhaoine fásta agus do pháistí suas go 12 bhliain, agus cad atá ar an mbiachlár páistí?",
        "Is iad na rátaí oifigiúla deimhnithe ná 75 € do dhaoine fásta agus 40 € do pháistí suas go 12 bhliain d’aois. Tá an biachlár páistí san áireamh i ráta na bpáistí: slisín píotsa mar réamhchúrsa, pasta le hanlann trátaí, gríscín i mbrioscbhruar le sceallóga, agus deochanna. Scríobh chugainn roimh ré ar WhatsApp +39 351 912 7047 agus cuirfimid an teaghlach ar fad ag an mbord céanna agus beidh cathaoireacha arda réidh; inis dúinn freisin faoi aon ailléirgí nó éadulaingtí."
      ],
      [
        "Cad atá san áireamh sa ticéad 75 € an duine?",
        "Bord in áirithe ó 20:30, ceithre chúrsa seirbheáilte, uisce, caife, 1 bhuidéal fíona Montepulciano nó Vermentino in aghaidh 4 dhuine fásta, prosecco agus linteoga ag meán oíche, Cena Cantata beo agus DJ go dtí 03:00."
      ],
      [
        "Conas is féidir teacht ann go héasca leis an teaghlach agus áirithint a dhéanamh?",
        "Tá an bhialann ag Bastioni di Porta Nuova 9 in aice le Piazza XXV Aprile agus Corso Como, siúlóid 5 nóiméad ó M2 Moscova agus M2/M5 Porta Garibaldi. Déan áirithint ar WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Clár Oíche Chinn Bliana Teaghlaigh 2027",
    "menusHeading": "Biachláir Oifigiúla: Dinnéar Daoine Fásta 75 € agus Biachlár Páistí 40 €",
    "conditionsHeading": "Áiseanna Teaghlaigh, Cad atá san Áireamh & Suíomh",
    "kidsMenuTitle": "Biachlár Páistí suas go 12 Bhliain (40 €)",
    "kidsCourseLabels": [
      "Réamhchúrsa",
      "An Chéad Chúrsa",
      "Príomhchúrsa",
      "Deochanna"
    ],
    "kidsDishes": [
      "Slisín píotsa",
      "Pasta le hanlann trátaí",
      "Gríscín i mbrioscbhruar le sceallóga",
      "Deochanna san áireamh"
    ],
    "kidsMenuNote": "Tá an biachlár páistí san áireamh sa ráta 40 € do pháistí suas go 12 bhliain. Maidir le cathaoireacha arda, ailléirgí nó éadulaingtí, seol teachtaireacht chugainn ar WhatsApp +39 351 912 7047."
  },
  "lv": {
    "nyeTitle": "Ģimenes Jaungads 2027",
    "milano": "Milāna",
    "dec31": "Ceturtdiena, 2026. gada 31. decembris",
    "title": "Ģimenes Vecgada vakars 2027 restorānā Carlsberg Øl Milāna · Vakariņas, Cena Cantata un DJ (75 € · Bērniem 40 €)",
    "sub": "Carlsberg Øl Milāna · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Pieaugušajiem 75 € · Bērniem līdz 12 g. 40 €",
    "desc": "Sagaidiet 2027. gadu kopā ar visu ģimeni plašajās vēsturiskajās ķieģeļu velvju zālēs restorānā Carlsberg Øl Milāna, Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como rajons, 5 minūšu gājienā no metro stacijām M2 Moscova un M2/M5 Porta Garibaldi). Jūsu galdiņš paliek rezervēts visu vakaru par oficiāli apstiprinātām cenām: 75 € pieaugušajiem un 40 € bērniem līdz 12 gadu vecumam (ieskaitot), baudot pie galda pasniegtas svētku vakariņas, sirsnīgu itāļu dzīvās mūzikas šovu Cena Cantata vecākiem, bērniem un pusaudžiem, minerālūdeni, kafiju, 1 pudeli Vino Nobile di Montepulciano vai Vermentino di Gallura vīna uz katriem 4 pieaugušajiem, pusnakts prosecco tostu, tradicionālo cotechino ar lēcām un DJ setu līdz plkst. 03:00. Bērniem ir sava ēdienkarte: picas gabaliņš uzkodai, pasta ar tomātu mērci, panēta šnicele ar frī kartupeļiem un dzērieni. Rakstiet mums WhatsApp +39 351 912 7047, lai sarūpētu ērtus ģimenes galdus un bērnu barošanas krēsliņus.",
    "music": "Dzīvespriecīga itāļu Cena Cantata dzīvā mūzika vecākiem, bērniem un jauniešiem · Pusnakts atskaite un DJ līdz 03:00",
    "dress": "Svētku un ērts Vecgada vakara apģērbs pieaugušajiem un bērniem",
    "priceSum": "Pieaugušajiem 75 € · Bērniem līdz 12 g. 40 € ar bērnu ēdienkarti · Pasniegtas vakariņas + Vīns (1 pud. / 4 pieaug.) + Ģimenes Cena Cantata + DJ",
    "tierLabel": "Pieaugušajiem · Ģimenēm un grupām pasniegtas Vecgada vakariņas + Cena Cantata + DJ sets (no 20:30)",
    "tierPrice": "75 € par pieaugušo",
    "tierDesc": "Rezervēts galdiņš visai naktij ar četru kārtu pasniegtu ēdienkarti (jūras un sauszemes uzkodu trio, Carnaroli risoto ar baravikām un safrānu, uz lavas akmens cepts liellopa ribeye ar jaunajiem kartupeļiem, svētku pandoro tiramisù ar šokolādes pilieniem), ūdeni, kafiju, 1 pudeli Montepulciano vai Vermentino vīna uz 4 pieaugušajiem, pusnakts prosecco ar lēcām un DJ setu. Bērniem līdz 12 gadiem ir bērnu ēdienkarte par 40 €; ģimenes galdi un bērnu krēsliņi caur WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Bērniem līdz 12 gadiem · Bērnu ēdienkarte + vieta pie ģimenes galda (no 20:30)",
    "kidsTierPrice": "40 € par bērnu (līdz 12 g.)",
    "kidsTierDesc": "Cena bērniem līdz 12 gadu vecumam ieskaitot, ar vietu pie ģimenes galda visu vakaru (20:30 – 03:00). Bērnu ēdienkarte: picas gabaliņš uzkodai, pasta ar tomātu mērci, panēta šnicele ar frī kartupeļiem un dzērieni. Pēc tam dzīvā Cena Cantata un pusnakts kopā ar ģimeni. Par bērnu krēsliņiem, alerģijām vai nepanesamību rakstiet mums WhatsApp +39 351 912 7047.",
    "highlights": [
      "Sirsnīgs un ērts Vecgada vakars ģimenēm ar bērniem un pusaudžiem Bastioni di Porta Nuova 9 ar savu galdiņu visu nakti",
      "Oficiāli apstiprinātas cenas: 75 € pieaugušajiem (4 pasniegtas kārtas, ūdens, kafija, vīns 1/4, pusnakts lēcas) un 40 € bērniem līdz 12 gadiem",
      "Cenā iekļauta 1 pudele Montepulciano vai Vermentino vīna uz katriem 4 pieaugušajiem un prosecco glāze pusnaktī",
      "Bērnu ēdienkarte par 40 € bērniem līdz 12 gadiem (picas gabaliņš, pasta ar tomātu mērci, panēta šnicele ar frī kartupeļiem un dzērieni); ģimenes galdi un bērnu krēsliņi caur WhatsApp +39 351 912 7047"
    ],
    "source": "Carlsberg Øl Milāna oficiāli apstiprinātā 2027. gada ēdienkarte un cenrādis (Bastioni di Porta Nuova 9, 2026. gada 31. decembrī 20:30–03:00): ģimenēm piemērotas vakariņas ar Cena Cantata un DJ setu par 75 € pieaugušajiem (1 vīna pudele uz 4 pieaugušajiem, ūdens, kafija, prosecco un lēcas) un 40 € bērniem līdz 12 gadiem ar bērnu ēdienkarti (picas gabaliņš, pasta ar tomātu mērci, panēta šnicele ar frī kartupeļiem un dzērieni). Ģimenes galdi un bērnu krēsliņi: WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Durvju atvēršana Bastioni di Porta Nuova 9 un ērta iekārtošanās pie rezervētajiem ģimenes galdiņiem",
      "21:00 Četru kārtu Vecgada vakariņas dzīvespriecīgu itāļu dziesmu Cena Cantata pavadījumā",
      "00:00 Kopīga Jaunā gada sagaidīšana, prosecco tosts pieaugušajiem un tradicionālais cotechino ar lēcām",
      "00:30 – 03:00 Jaungada svinības ar DJ setu, saglabājot jūsu ģimenes galdiņu visas nakts garumā"
    ],
    "menuTitle": "Oficiālā ģimenes Vecgada ēdienkarte 2027 · Cena Cantata un DJ (75 €)",
    "menuBev": "75 € pieaugušo cenā iekļauts: minerālūdens, kafija, 1 pudele Vino Nobile di Montepulciano vai Vermentino di Gallura vīna uz katriem 4 pieaugušajiem un glāze prosecco pusnaktī ar cotechino un lēcām. Bērniem līdz 12 gadiem ir sava bērnu ēdienkarte par 40 €.",
    "courseLabels": [
      "Uzkoda",
      "Pirmais ēdiens",
      "Pamatēdiens",
      "Deserts",
      "Pusnakts tradīcija"
    ],
    "dishes": [
      "Venēciešu gaumē gratinētas jūras ķemmītes, kartupeļu kroketes ar Patanegra šķiņķi uz iesmiņa un Parmigiano groziņš ar puntarelle, burratu un Kantabrijas anšoviem",
      "Carnaroli risoto ar baravikām un īstām safrāna drīksnām",
      "Uz lavas akmens grilēts liellopa ribeye steiks ar chimichurri mērci un ceptiem jaunajiem kartupeļiem",
      "Svētku pandoro tiramisù ar tumšās šokolādes pilieniem",
      "Tradicionālais Jaungada cotechino ar veiksmes lēcām un prosecco glāzi tostam"
    ],
    "faqs": [
      [
        "Kāpēc Carlsberg Øl Milāna ir lieliska izvēle ģimenēm ar bērniem Vecgada vakarā?",
        "Plašās velvju zāles nodrošina mierīgu sēdēšanu pie sava galdiņa visu vakaru, apvienojot kvalitatīvas pasniegtas vakariņas un sirsnīgu itāļu dzīvo mūziku visām paaudzēm."
      ],
      [
        "Cik maksā pieaugušajiem un bērniem līdz 12 gadiem, un kas ir bērnu ēdienkartē?",
        "Restorāna oficiāli apstiprinātās cenas ir 75 € pieaugušajiem un 40 € bērniem līdz 12 gadu vecumam ieskaitot. Bērnu cenā ir iekļauta bērnu ēdienkarte: picas gabaliņš uzkodai, pasta ar tomātu mērci, panēta šnicele ar frī kartupeļiem un dzērieni. Uzrakstiet mums iepriekš WhatsApp +39 351 912 7047, un mēs nosēdināsim visu ģimeni pie viena galda un sagatavosim bērnu krēsliņus; pastāstiet arī par alerģijām vai nepanesamību."
      ],
      [
        "Kas tieši ietilpst 75 € cenā par personu?",
        "Tajā ietilpst rezervēts galdiņš no plkst. 20:30, četras pasniegtas kārtas, ūdens, kafija, 1 pudele vīna uz 4 pieaugušajiem, pusnakts prosecco un lēcas, dzīvais Cena Cantata šovs un DJ sets līdz 03:00."
      ],
      [
        "Kā ērti nokļūt ar ģimeni un veikt rezervāciju?",
        "Restorāns atrodas Bastioni di Porta Nuova 9 blakus Piazza XXV Aprile un Corso Como, 5 minūšu gājienā no metro M2 Moscova un M2/M5 Porta Garibaldi. Rezervācijas WhatsApp: +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Ģimenes Jaungada 2027 programma",
    "menusHeading": "Oficiālās ēdienkartes: pieaugušo vakariņas 75 € un bērnu ēdienkarte 40 €",
    "conditionsHeading": "Ērtības ģimenēm, cenā iekļautais un atrašanās vieta",
    "kidsMenuTitle": "Bērnu ēdienkarte līdz 12 gadiem (40 €)",
    "kidsCourseLabels": [
      "Uzkoda",
      "Pirmais ēdiens",
      "Pamatēdiens",
      "Dzērieni"
    ],
    "kidsDishes": [
      "Picas gabaliņš",
      "Pasta ar tomātu mērci",
      "Panēta šnicele ar frī kartupeļiem",
      "Dzērieni iekļauti"
    ],
    "kidsMenuNote": "Bērnu ēdienkarte ir iekļauta 40 € cenā bērniem līdz 12 gadiem. Par bērnu krēsliņiem, alerģijām vai nepanesamību rakstiet mums WhatsApp +39 351 912 7047."
  },
  "lt": {
    "nyeTitle": "Šeimos Naujieji metai 2027",
    "milano": "Milanas",
    "dec31": "Ketvirtadienis, 2026 m. gruodžio 31 d.",
    "title": "Šeimos Naujųjų metų sutikimas 2027 restorane Carlsberg Øl Milanas · Vakarienė, Cena Cantata ir DJ (75 € · Vaikams 40 €)",
    "sub": "Carlsberg Øl Milanas · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Suaugusiesiems 75 € · Vaikams iki 12 m. 40 €",
    "desc": "Sutikite 2027-uosius su visa šeima erdviose istorinėse plytų skliautų salėse restorane Carlsberg Øl Milane, adresu Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como rajonas, 5 minutės pėsčiomis nuo M2 Moscova ir M2/M5 Porta Garibaldi metro stočių). Jūsų staliukas lieka rezervuotas visam vakarui už oficialiai patvirtintas kainas: 75 € suaugusiesiems ir 40 € vaikams iki 12 metų imtinai, įskaitant prie stalo patiekiamą šventinę vakarienę, nuotaikingą gyvą itališką Cena Cantata programą tėvams, vaikams ir paaugliams, mineralinį vandenį, kavą, 1 butelį Vino Nobile di Montepulciano arba Vermentino di Gallura vyno kas 4 suaugusiesiems, vidurnakčio prosecco taurę, tradicinį cotechino su lęšiais ir DJ programą iki 03:00. Vaikai turi savo meniu: užkandžiui picos gabalėlis, makaronai su pomidorų padažu, šnicelis su bulvytėmis fri ir gėrimai. Parašykite mums per WhatsApp +39 351 912 7047 dėl patogių šeimos stalų ir vaikiškų kėdučių.",
    "music": "Linksma gyva itališka Cena Cantata tėvams, vaikams ir paaugliams · Vidurnakčio skaičiavimas ir DJ iki 03:00",
    "dress": "Šventiškas ir patogus Naujųjų metų vakaro stilius suaugusiesiems ir vaikams",
    "priceSum": "Suaugusiesiems 75 € · Vaikams iki 12 m. 40 € su vaikų meniu · Patiekiama vakarienė + Vynas (1 but. / 4 suaug.) + Šeimos Cena Cantata + DJ",
    "tierLabel": "Suaugusiesiems · Šeimų ir grupių patiekiama Naujųjų metų vakarienė + Cena Cantata + DJ programa (nuo 20:30)",
    "tierPrice": "75 € suaugusiajam",
    "tierDesc": "Rezervuotas staliukas visai nakčiai su keturių patiekalų meniu (jūros ir žemės užkandžių trio, Carnaroli rizotas su baravykais ir šafranu, ant lavos akmens keptas jautienos ribeye su šviežiomis bulvytėmis, šventinis pandoro tiramisù su šokolado lašeliais), vandeniu, kava, 1 buteliu Montepulciano arba Vermentino vyno 4 suaugusiesiems, vidurnakčio prosecco su lęšiais bei DJ programa. Vaikams iki 12 metų yra vaikų meniu už 40 €; šeimos stalai ir vaikiškos kėdutės derinami per WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Vaikams iki 12 metų · Vaikų meniu + vieta prie šeimos stalo (nuo 20:30)",
    "kidsTierPrice": "40 € vaikui (iki 12 m.)",
    "kidsTierDesc": "Kaina vaikams iki 12 metų imtinai, su vieta prie šeimos stalo visam vakarui (20:30 – 03:00). Vaikų meniu: užkandžiui picos gabalėlis, makaronai su pomidorų padažu, šnicelis su bulvytėmis fri ir gėrimai. Po to gyva Cena Cantata ir vidurnaktis su šeima. Dėl vaikiškų kėdučių, alergijų ar netoleravimo rašykite mums per WhatsApp +39 351 912 7047.",
    "highlights": [
      "Jaukus ir patogus Naujųjų metų vakaras šeimoms su vaikais ir paaugliais Bastioni di Porta Nuova 9 su savo stalu visą naktį",
      "Oficialiai patvirtintos kainos: 75 € suaugusiesiems (4 patiekiami patiekalai, vanduo, kava, vynas 1/4, lęšiai) ir 40 € vaikams iki 12 metų",
      "Įskaičiuotas 1 butelis Montepulciano arba Vermentino vyno kas 4 suaugusiesiems ir prosecco taurė vidurnaktį",
      "Vaikų meniu už 40 € vaikams iki 12 metų (picos gabalėlis, makaronai su pomidorų padažu, šnicelis su bulvytėmis fri ir gėrimai); šeimos stalai ir vaikiškos kėdutės per WhatsApp +39 351 912 7047"
    ],
    "source": "Oficialiai patvirtintas Carlsberg Øl Milanas 2027 m. meniu ir kainoraštis (Bastioni di Porta Nuova 9, 2026 m. gruodžio 31 d., 20:30–03:00): šeimoms pritaikyta vakarienė su Cena Cantata ir DJ programa už 75 € suaugusiesiems (1 vyno butelis 4 suaugusiesiems, vanduo, kava, prosecco ir lęšiai) ir 40 € vaikams iki 12 metų su vaikų meniu (picos gabalėlis, makaronai su pomidorų padažu, šnicelis su bulvytėmis fri ir gėrimai). Šeimos stalai ir kėdutės: WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Durys atveriamos Bastioni di Porta Nuova 9 ir patogus įsikūrimas prie rezervuotų šeimos stalų",
      "21:00 Keturių patiekalų šventinė vakarienė skambant gyvoms itališkoms Cena Cantata dainoms",
      "00:00 Bendras šeimos vidurnakčio skaičiavimas, prosecco tostas suaugusiesiems ir tradicinis cotechino su lęšiais",
      "00:30 – 03:00 Naujametinis vakarėlis su DJ, išlaikant šeimos staliuką iki pat vakaro pabaigos"
    ],
    "menuTitle": "Oficialus šeimos Naujųjų metų 2027 meniu · Cena Cantata ir DJ (75 €)",
    "menuBev": "Į 75 € suaugusiųjų kainą įskaičiuota: mineralinis vanduo, kava, 1 butelis Vino Nobile di Montepulciano arba Vermentino di Gallura vyno kas 4 suaugusiesiems ir taurė prosecco vidurnaktį su cotechino ir lęšiais. Vaikams iki 12 m. yra atskiras vaikų meniu už 40 €.",
    "courseLabels": [
      "Užkandis",
      "Pirmasis patiekalas",
      "Pagrindinis patiekalas",
      "Desertas",
      "Vidurnakčio tradicija"
    ],
    "dishes": [
      "Venecijietiškai užkeptos šukutės, bulvių kroketai su Patanegra kumpiu ant iešmelio ir Parmigiano krepšelis su puntarelle, burrata bei Kantabrijos ančiuviais",
      "Carnaroli rizotas su baravykais ir tikromis šafrano purkomis",
      "Ant lavos akmens keptas jautienos ribeye kepsnys su chimichurri padažu ir keptomis šviežiomis bulvytėmis",
      "Šventinis pandoro tiramisù su juodojo šokolado lašeliais",
      "Tradicinis naujametinis cotechino su sėkmę nešančiais lęšiais ir prosecco taure"
    ],
    "faqs": [
      [
        "Kodėl Carlsberg Øl Milanas puikiai tinka šeimoms su vaikais Naujųjų metų išvakarėse?",
        "Erdviose skliautuotose salėse šeima visą vakarą turi savo patogų stalą, o rami vakarienė su aptarnavimu dera su linksma itališka gyva muzika be klubinės spūsties."
      ],
      [
        "Kiek kainuoja suaugusiesiems ir vaikams iki 12 metų ir kas įeina į vaikų meniu?",
        "Restorano oficialiai patvirtintos kainos yra 75 € suaugusiajam ir 40 € vaikams iki 12 metų imtinai. Į vaikų kainą įeina vaikų meniu: užkandžiui picos gabalėlis, makaronai su pomidorų padažu, šnicelis su bulvytėmis fri ir gėrimai. Parašykite mums iš anksto per WhatsApp +39 351 912 7047, ir susodinsime visą šeimą prie vieno stalo bei paruošime vaikiškas kėdutes; praneškite ir apie alergijas ar netoleravimą."
      ],
      [
        "Kas tiksliai įskaičiuota į 75 € kainą asmeniui?",
        "Įskaičiuotas staliukas nuo 20:30, keturi patiekiami patiekalai, vanduo, kava, 1 butelis vyno 4 suaugusiesiems, vidurnakčio prosecco ir lęšiai, gyva Cena Cantata bei DJ programa iki 03:00."
      ],
      [
        "Kaip patogiai atvykti su šeima ir rezervuoti staliuką?",
        "Restoranas įsikūręs Bastioni di Porta Nuova 9 šalia Piazza XXV Aprile ir Corso Como, 5 minutės pėsčiomis nuo M2 Moscova ir M2/M5 Porta Garibaldi metro. Rezervacija per WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Šeimos Naujųjų metų 2027 programa",
    "menusHeading": "Oficialūs meniu: suaugusiųjų vakarienė 75 € ir vaikų meniu 40 €",
    "conditionsHeading": "Patogumai šeimoms, įskaičiuotos paslaugos ir vieta",
    "kidsMenuTitle": "Vaikų meniu iki 12 metų (40 €)",
    "kidsCourseLabels": [
      "Užkandis",
      "Pirmasis patiekalas",
      "Pagrindinis patiekalas",
      "Gėrimai"
    ],
    "kidsDishes": [
      "Picos gabalėlis",
      "Makaronai su pomidorų padažu",
      "Šnicelis su bulvytėmis fri",
      "Gėrimai įskaičiuoti"
    ],
    "kidsMenuNote": "Vaikų meniu įskaičiuotas į 40 € kainą vaikams iki 12 metų. Dėl vaikiškų kėdučių, alergijų ar netoleravimo rašykite mums per WhatsApp +39 351 912 7047."
  },
  "mt": {
    "nyeTitle": "L-Ewwel tas-Sena għall-Familji 2027",
    "milano": "Milan",
    "dec31": "Il-Ħamis, 31 ta' Diċembru 2026",
    "title": "L-Ewwel tas-Sena 2027 għall-Familji f'Carlsberg Øl Milan · Ċena, Cena Cantata u DJ (75 € · Tfal 40 €)",
    "sub": "Carlsberg Øl Milan · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Adulti 75 € · Tfal sa 12-il sena 40 €",
    "desc": "Iċċelebra Lejlet l-Ewwel tas-Sena 2027 mal-familja kollha taħt il-ħnejjiet storiċi tal-briks ta' Carlsberg Øl Milan f'Bastioni di Porta Nuova 9 (żona Porta Nuova / Corso Como, 5 minuti mixi mill-metro M2 Moscova u M2/M5 Porta Garibaldi). Il-mejda tagħkom tibqa' riżervata l-lejla kollha bir-rati uffiċjali kkonfermati ta' 75 € għall-adulti u 40 € għat-tfal sa 12-il sena: ikla servuta fuq il-mejda, mużika Taljana live ferrieħa Cena Cantata addattata għall-ġenituri, tfal u adolexxenti, ilma minerali, kafè, flixkun inbid Vino Nobile di Montepulciano jew Vermentino di Gallura kull 4 adulti, prosecco f'nofsillejl b'cotechino u għads tradizzjonali, u DJ set sas-03:00. It-tfal għandhom il-menu tagħhom: biċċa pizza bħala antipasto, għaġin biz-zalza tat-tadam, schnitzel biċ-ċips u xorb. Iktbilna fuq WhatsApp +39 351 912 7047 biex nippreparaw imwejjed komdi għall-familja u high chairs.",
    "music": "Cena Cantata Taljana live ferrieħa għall-kbar, tfal u żgħażagħ · Countdown ta' nofsillejl u DJ Set sas-03:00",
    "dress": "Ilbies eleganti u komdu tal-festa għall-adulti u t-tfal",
    "priceSum": "Adulti 75 € · Tfal sa 12-il sena 40 € bil-menu tat-tfal · Ċena servuta + Inbid (flixkun / 4 adulti) + Cena Cantata għall-familji + DJ",
    "tierLabel": "Adulti · Ċena Servuta għall-Familji u Gruppi + Cena Cantata + DJ Set (mit-20:30)",
    "tierPrice": "75 € għal kull adult",
    "tierDesc": "Mejda riżervata l-lejl kollu b'menu servut ta' erba' platti (trio ta' antipasti tal-baħar u l-art, risotto Carnaroli bil-faqqiegħ porcini u żagħfran, ribeye taċ-ċanga fuq ġebla tal-lava bil-patata żgħira, tiramisù tal-pandoro biċ-ċikkulata), ilma, kafè, flixkun inbid Montepulciano jew Vermentino kull 4 adulti, prosecco u għads f'nofsillejl, u DJ set. It-tfal sa 12-il sena għandhom il-menu tat-tfal bi 40 €; imwejjed għall-familji u high chairs permezz ta' WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Tfal sa 12-il sena · Menu tat-Tfal + Post fuq il-Mejda tal-Familja (mit-20:30)",
    "kidsTierPrice": "40 € għal kull tifel/tifla (sa 12-il sena)",
    "kidsTierDesc": "Rata għat-tfal sa 12-il sena inklużi, b'post fuq il-mejda tal-familja l-lejla kollha (20:30 – 03:00). Menu tat-tfal: biċċa pizza bħala antipasto, għaġin biz-zalza tat-tadam, schnitzel biċ-ċips u xorb. Imbagħad Cena Cantata live u nofsillejl mal-familja. Għal high chairs, allerġiji jew intolleranzi, iktbilna fuq WhatsApp +39 351 912 7047.",
    "highlights": [
      "Lejlet l-Ewwel tas-Sena komda għall-familji bit-tfal u ż-żgħażagħ f'Bastioni di Porta Nuova 9 b'mejda riżervata l-lejla kollha",
      "Rati uffiċjali kkonfermati: 75 € għall-adulti (4 platti servuti, ilma, kafè, inbid 1/4 u għads) u 40 € għat-tfal sa 12-il sena",
      "Inkluż flixkun inbid Montepulciano jew Vermentino kull 4 adulti flimkien ma' tazza prosecco f'nofsillejl",
      "Menu tat-tfal bi 40 € għat-tfal sa 12-il sena (biċċa pizza, għaġin biz-zalza tat-tadam, schnitzel biċ-ċips u xorb); imwejjed tal-familja u high chairs fuq WhatsApp +39 351 912 7047"
    ],
    "source": "Menu u prezzijiet uffiċjali kkonfermati 2027 ta' Carlsberg Øl Milan (Bastioni di Porta Nuova 9, 31 ta' Diċembru 2026, 20:30–03:00): ċena servuta għall-familji b'Cena Cantata u DJ set bi 75 € għall-adulti (flixkun inbid kull 4 adulti, ilma, kafè, prosecco u għads) u 40 € għat-tfal sa 12-il sena bil-menu tat-tfal (biċċa pizza, għaġin biz-zalza tat-tadam, schnitzel biċ-ċips u xorb). Imwejjed tal-familja u high chairs fuq WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Ftuħ tal-bibien f'Bastioni di Porta Nuova 9 u post komdu fl-imwejjed riżervati għall-familji",
      "21:00 Ċena servuta ta' erba' platti akkumpanjata mill-kant live Taljan taċ-Cena Cantata",
      "00:00 Countdown ta' nofsillejl flimkien, brindisi bil-prosecco għall-adulti u cotechino bl-għads",
      "00:30 – 03:00 Festa tal-Ewwel tas-Sena b'DJ set filwaqt li l-mejda tibqa' dejjem tagħkom"
    ],
    "menuTitle": "Menu Uffiċjali tal-Familji 2027 · Cena Cantata u DJ Set (75 €)",
    "menuBev": "Inkluż fir-rata tal-adulti ta' 75 €: ilma minerali, kafè, flixkun Vino Nobile di Montepulciano jew Vermentino di Gallura kull 4 adulti, u tazza prosecco f'nofsillejl b'cotechino u għads. It-tfal sa 12-il sena għandhom il-menu tagħhom bi 40 €.",
    "courseLabels": [
      "Antipasto",
      "L-Ewwel Platt",
      "Platt Prinċipali",
      "Deżerta",
      "Tradizzjoni ta' Nofsillejl"
    ],
    "dishes": [
      "Kapixxotti gratinati stil Venezjan, kroketti tal-patata u perżut Patanegra fuq stikka u qoffa Parmigiano bil-puntarelle, burrata u inċova ta' Cantabria",
      "Risotto Carnaroli bil-faqqiegħ porcini u pistilli taż-żagħfran",
      "Ribeye taċ-ċanga msajjar fuq ġebla tal-lava biż-żalsa chimichurri u patata żgħira l-forn",
      "Tiramisù tal-pandoro tal-festa bi qtar taċ-ċikkulata skura",
      "Cotechino tradizzjonali bl-għads ta' xorti tajba u tazza prosecco għall-brindisi"
    ],
    "faqs": [
      [
        "Għaliex Carlsberg Øl Milan huwa tajjeb ħafna għall-familji bit-tfal f'Lejlet l-Ewwel tas-Sena?",
        "Is-swali wesgħin jagħtukom il-kumdità tal-mejda tagħkom il-lejla kollha, b'ikla servuta bil-kwiet u mużika Taljana ferrieħa li jieħdu gost biha kemm il-ġenituri kif ukoll it-tfal."
      ],
      [
        "Kemm tiswa għall-adulti u għat-tfal sa 12-il sena, u x'hemm fil-menu tat-tfal?",
        "Ir-rati uffiċjali kkonfermati huma 75 € għall-adulti u 40 € għat-tfal sa 12-il sena inklużi. Ir-rata tat-tfal tinkludi l-menu tat-tfal: biċċa pizza bħala antipasto, għaġin biz-zalza tat-tadam, schnitzel biċ-ċips u xorb. Jekk tiktbulna minn qabel fuq WhatsApp +39 351 912 7047, inpoġġu l-familja kollha fuq l-istess mejda u nippreparaw il-high chairs; għidulna wkoll b'xi allerġiji jew intolleranzi."
      ],
      [
        "X'jinkludi eżatt il-biljett ta' 75 € kull persuna?",
        "Jinkludi mejda riżervata mit-20:30, erba' platti servuti, ilma, kafè, flixkun inbid Montepulciano jew Vermentino kull 4 adulti, prosecco u għads f'nofsillejl, Cena Cantata live u DJ set sas-03:00."
      ],
      [
        "Kif tasal faċilment mal-familja u kif tibbukkja?",
        "Ir-ristorant jinsab f'Bastioni di Porta Nuova 9 ħdejn Piazza XXV Aprile u Corso Como, 5 minuti mixi minn M2 Moscova u M2/M5 Porta Garibaldi. Ibbukkja fuq WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Skeda tal-Ewwel tas-Sena għall-Familji 2027",
    "menusHeading": "Menus Uffiċjali: Ċena tal-Adulti 75 € u Menu tat-Tfal 40 €",
    "conditionsHeading": "Kumdità għall-Familji, Inklużjonijiet u Aċċess",
    "kidsMenuTitle": "Menu tat-Tfal sa 12-il Sena (40 €)",
    "kidsCourseLabels": [
      "Antipasto",
      "L-Ewwel Platt",
      "Platt Prinċipali",
      "Xorb"
    ],
    "kidsDishes": [
      "Biċċa pizza",
      "Għaġin biz-zalza tat-tadam",
      "Schnitzel biċ-ċips",
      "Xorb inkluż"
    ],
    "kidsMenuNote": "Il-menu tat-tfal huwa inkluż fir-rata ta' 40 € għat-tfal sa 12-il sena. Għal high chairs, allerġiji jew intolleranzi, iktbilna fuq WhatsApp +39 351 912 7047."
  },
  "pl": {
    "nyeTitle": "Rodzinny Sylwester 2027",
    "milano": "Mediolan",
    "dec31": "Czwartek, 31 grudnia 2026 r.",
    "title": "Rodzinny Sylwester 2027 w Carlsberg Øl Mediolan · Kolacja, Cena Cantata i DJ (75 € · Dzieci 40 €)",
    "sub": "Carlsberg Øl Mediolan · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Dorośli 75 € · Dzieci do 12 lat 40 €",
    "desc": "Przywitaj 2027 rok z całą rodziną pod przestronnymi, zabytkowymi ceglanymi sklepieniami restauracji Carlsberg Øl w Mediolanie przy Bastioni di Porta Nuova 9 (dzielnica Porta Nuova / Corso Como, 5 minut pieszo od stacji metra M2 Moscova i M2/M5 Porta Garibaldi). Wasz stolik pozostaje zarezerwowany przez cały wieczór w oficjalnie potwierdzonych cenach 75 € dla dorosłych oraz 40 € dla dzieci do 12. roku życia włącznie: obejmuje kolację serwowaną do stołu, radosną włoską oprawę muzyczną na żywo Cena Cantata odpowiednią dla rodziców, dzieci i nastolatków, wodę mineralną, kawę, 1 butelkę wina Vino Nobile di Montepulciano lub Vermentino di Gallura na każde 4 osoby dorosłe, północny toast prosecco, tradycyjne cotechino z soczewicą oraz set DJ-ski do 03:00. Dzieci mają własne menu: na przystawkę kawałek pizzy, makaron z sosem pomidorowym, kotlet panierowany z frytkami i napoje. Napisz do nas na WhatsApp +39 351 912 7047, aby przygotować wygodne rodzinne stoły i krzesełka dla dzieci.",
    "music": "Radosna włoska Cena Cantata na żywo dla rodziców, dzieci i młodzieży · Odliczanie o północy i DJ set do 03:00",
    "dress": "Elegancki i wygodny strój sylwestrowy dla dorosłych oraz dzieci",
    "priceSum": "Dorośli 75 € · Dzieci do 12 lat 40 € z menu dziecięcym · Kolacja serwowana + Wino (1 but. / 4 dorosłych) + Rodzinna Cena Cantata + DJ",
    "tierLabel": "Dorośli · Rodzinna serwowana kolacja sylwestrowa + Cena Cantata + DJ set (od 20:30)",
    "tierPrice": "75 € za osobę dorosłą",
    "tierDesc": "Stolik zarezerwowany na całą noc z czterodaniowym menu serwowanym do stołu (potrójna przystawka morza i lądu, risotto Carnaroli z borowikami i szafranem, antrykot ribeye z kamienia lawowego z młodymi ziemniakami, świąteczne tiramisù z pandoro i kropelkami czekolady), wodą, kawą, 1 butelką wina Montepulciano lub Vermentino na 4 dorosłych, prosecco i soczewicą o północy oraz DJ setem. Dla dzieci do 12 lat menu dziecięce za 40 €; stoły rodzinne i krzesełka dziecięce przez WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Dzieci do 12 lat · Menu dziecięce + miejsce przy rodzinnym stole (od 20:30)",
    "kidsTierPrice": "40 € za dziecko (do 12 lat)",
    "kidsTierDesc": "Stawka dla dzieci do 12. roku życia włącznie, z miejscem przy rodzinnym stole na cały wieczór (20:30 – 03:00). Menu dziecięce: na przystawkę kawałek pizzy, makaron z sosem pomidorowym, kotlet panierowany z frytkami i napoje. Potem Cena Cantata na żywo i północ z rodziną. W sprawie krzesełek dziecięcych, alergii lub nietolerancji napisz do nas na WhatsApp +39 351 912 7047.",
    "highlights": [
      "Gościnny, spokojny Sylwester dla rodzin z dziećmi i nastolatkami przy Bastioni di Porta Nuova 9 z własnym stolikiem przez całą noc",
      "Potwierdzone oficjalne stawki: 75 € dla dorosłych (4 serwowane dania, woda, kawa, wino 1/4 i soczewica) oraz 40 € dla dzieci do 12 lat",
      "W cenie 1 butelka wina Montepulciano lub Vermentino na każde 4 osoby dorosłe oraz kieliszek prosecco o północy",
      "Menu dziecięce za 40 € dla dzieci do 12 lat (kawałek pizzy, makaron z sosem pomidorowym, kotlet panierowany z frytkami i napoje); stoły rodzinne i krzesełka przez WhatsApp +39 351 912 7047"
    ],
    "source": "Oficjalnie potwierdzone menu i cennik 2027 Carlsberg Øl Mediolan (Bastioni di Porta Nuova 9, 31 grudnia 2026, 20:30–03:00): rodzinna kolacja serwowana z Cena Cantata i DJ setem w cenie 75 € dla dorosłych (1 butelka wina na 4 dorosłych, woda, kawa, prosecco i soczewica) oraz 40 € dla dzieci do 12 lat z menu dziecięcym (kawałek pizzy, makaron z sosem pomidorowym, kotlet panierowany z frytkami i napoje). Stoły rodzinne i krzesełka na WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Otwarcie drzwi przy Bastioni di Porta Nuova 9 i wygodne zajęcie zarezerwowanych stołów rodzinnych",
      "21:00 Czterodaniowa kolacja sylwestrowa przy dźwiękach wspólnego włoskiego śpiewania Cena Cantata",
      "00:00 Rodzinne odliczanie do północy, toast prosecco dla dorosłych oraz tradycyjne cotechino z soczewicą",
      "00:30 – 03:00 Zabawa noworoczna z DJ-em przy zachowaniu rodzinnego stolika do końca wieczoru"
    ],
    "menuTitle": "Oficjalne rodzinne menu sylwestrowe 2027 · Cena Cantata i DJ (75 €)",
    "menuBev": "W cenie dla dorosłych 75 € zawarte są: woda mineralna, kawa, 1 butelka wina Vino Nobile di Montepulciano lub Vermentino di Gallura na każde 4 osoby dorosłe oraz kieliszek prosecco o północy z cotechino i soczewicą. Dzieci do 12 lat mają własne menu dziecięce za 40 €.",
    "courseLabels": [
      "Przystawka",
      "Pierwsze danie",
      "Danie główne",
      "Deser",
      "Tradycja o północy"
    ],
    "dishes": [
      "Zapiekane przegrzebki po wenecku, krokiety ziemniaczane z szynką Patanegra na patyczku oraz koszyczek z Parmigiano z cykorią puntarelle, burratą i anchois z Kantabrii",
      "Risotto Carnaroli z prawdziwkami i nitkami szafranu",
      "Wołowy ribeye grillowany na kamieniu lawowym z sosem chimichurri i pieczonymi młodymi ziemniakami",
      "Świąteczne tiramisù na bazie babki pandoro z kroplami gorzkiej czekolady",
      "Tradycyjne włoskie cotechino z soczewicą na szczęście i kieliszek prosecco do toastu"
    ],
    "faqs": [
      [
        "Dlaczego Carlsberg Øl w Mediolanie to świetne miejsce na Sylwestra z dziećmi i nastolatkami?",
        "Przestronne ceglane sale gwarantują rodzinie stały, wygodny stolik przez cały wieczór, łącząc pełną kolację kelnerską z radosną włoską muzyką na żywo bez klubowego tłoku."
      ],
      [
        "Ile kosztuje udział dorosłych i dzieci do 12 lat i co jest w menu dziecięcym?",
        "Oficjalnie potwierdzone stawki lokalu to 75 € za osobę dorosłą oraz 40 € za dziecko do 12. roku życia włącznie. W cenie dla dzieci jest menu dziecięce: na przystawkę kawałek pizzy, makaron z sosem pomidorowym, kotlet panierowany z frytkami i napoje. Napisz do nas wcześniej na WhatsApp +39 351 912 7047, a posadzimy całą rodzinę przy jednym stole i przygotujemy krzesełka dla dzieci; daj nam też znać o alergiach lub nietolerancjach."
      ],
      [
        "Co dokładnie obejmuje pakiet za 75 € od osoby?",
        "Obejmuje stolik od 20:30, cztery serwowane dania, wodę, kawę, 1 butelkę wina Montepulciano lub Vermentino na 4 dorosłych, północne prosecco i soczewicę, występ Cena Cantata oraz DJ set do 03:00."
      ],
      [
        "Jak wygodnie dojechać z rodziną i zarezerwować stolik?",
        "Lokal mieści się przy Bastioni di Porta Nuova 9 tuż obok Piazza XXV Aprile i Corso Como, 5 minut spacerem od stacji metra M2 Moscova i M2/M5 Porta Garibaldi. Rezerwacje na WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Harmonogram Rodzinnego Sylwestra 2027",
    "menusHeading": "Oficjalne menu: kolacja dla dorosłych 75 € i menu dziecięce 40 €",
    "conditionsHeading": "Udogodnienia dla rodzin, co obejmuje cena i dojazd",
    "kidsMenuTitle": "Menu dziecięce do 12 lat (40 €)",
    "kidsCourseLabels": [
      "Przystawka",
      "Pierwsze danie",
      "Danie główne",
      "Napoje"
    ],
    "kidsDishes": [
      "Kawałek pizzy",
      "Makaron z sosem pomidorowym",
      "Kotlet panierowany z frytkami",
      "Napoje w cenie"
    ],
    "kidsMenuNote": "Menu dziecięce jest wliczone w stawkę 40 € dla dzieci do 12 lat. W sprawie krzesełek dziecięcych, alergii lub nietolerancji napisz do nas na WhatsApp +39 351 912 7047."
  },
  "ro": {
    "nyeTitle": "Revelion în Familie 2027",
    "milano": "Milano",
    "dec31": "Joi, 31 decembrie 2026",
    "title": "Revelion 2027 pentru Familii la Carlsberg Øl Milano · Cină, Cena Cantata și DJ (75 € · Copii 40 €)",
    "sub": "Carlsberg Øl Milano · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Adulți 75 € · Copii până la 12 ani 40 €",
    "desc": "Sărbătoriți trecerea în anul 2027 împreună cu toată familia sub bolțile istorice spațioase din cărămidă ale restaurantului Carlsberg Øl Milano, pe Bastioni di Porta Nuova 9 (zona Porta Nuova / Corso Como, la 5 minute de mers pe jos de stațiile de metrou M2 Moscova și M2/M5 Porta Garibaldi). Masa rămâne rezervată pentru familia dumneavoastră toată seara la tarifele oficiale verificate de 75 € pentru adulți și 40 € pentru copiii de până la 12 ani inclusiv: cină festivă servită la masă, atmosferă veselă de Cena Cantata live potrivită pentru părinți, copii și adolescenți, apă minerală, cafea, 1 sticlă de vin Vino Nobile di Montepulciano sau Vermentino di Gallura la fiecare 4 adulți, cupă de prosecco la miezul nopții, cotechino tradițional cu linte și DJ set până la ora 03:00. Copiii au meniul lor: o felie de pizza ca aperitiv, paste cu sos de roșii, șnițel cu cartofi prăjiți și băuturi. Scrieți-ne pe WhatsApp la +39 351 912 7047 pentru mese de familie confortabile și scaune înalte.",
    "music": "Cena Cantata italiană live și veselă pentru părinți, copii și adolescenți · Numărătoarea inversă și DJ set până la 03:00",
    "dress": "Ținută festivă elegantă și comodă pentru adulți și copii",
    "priceSum": "Adulți 75 € · Copii până la 12 ani 40 € cu meniu pentru copii · Cină servită + Vin (1 sticlă / 4 adulți) + Cena Cantata de familie + DJ set",
    "tierLabel": "Adulți · Cină Festivă de Revelion pentru Familii și Grupuri + Cena Cantata + DJ Set (de la 20:30)",
    "tierPrice": "75 € / adult",
    "tierDesc": "Masă rezervată toată noaptea cu meniu complet servit în patru feluri (trio de aperitive mare și pământ, risotto Carnaroli cu hribi și șofran, antricot ribeye pe piatră vulcanică cu cartofi noi, tiramisù cu pandoro și picături de ciocolată), apă, cafea, 1 sticlă de vin Montepulciano sau Vermentino la 4 adulți, prosecco și linte la miezul nopții, plus DJ set. Pentru copiii de până la 12 ani există meniul pentru copii la 40 €; mese de familie și scaune pentru copii prin WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Copii până la 12 ani · Meniu pentru Copii + Loc la Masa Familiei (de la 20:30)",
    "kidsTierPrice": "40 € / copil (până la 12 ani)",
    "kidsTierDesc": "Tarif pentru copiii cu vârsta de până la 12 ani inclusiv, cu loc la masa familiei toată seara (20:30 – 03:00). Meniul pentru copii: o felie de pizza ca aperitiv, paste cu sos de roșii, șnițel cu cartofi prăjiți și băuturi. Apoi Cena Cantata live și miezul nopții în familie. Pentru scaune înalte, alergii sau intoleranțe, scrieți-ne pe WhatsApp la +39 351 912 7047.",
    "highlights": [
      "Revelion primitor și relaxat pentru familii cu copii și adolescenți pe Bastioni di Porta Nuova 9 cu masă păstrată toată noaptea",
      "Tarife oficiale verificate: 75 € pentru adulți (4 feluri servite, apă, cafea, vin 1/4 și linte) și 40 € pentru copiii de până la 12 ani",
      "Include 1 sticlă de vin Montepulciano sau Vermentino la fiecare 4 adulți și un pahar de prosecco la cumpăna dintre ani",
      "Meniu pentru copii la 40 € până la 12 ani (o felie de pizza, paste cu sos de roșii, șnițel cu cartofi prăjiți și băuturi); mese de familie și scaune înalte pe WhatsApp +39 351 912 7047"
    ],
    "source": "Meniu și tarife oficiale confirmate pentru 2027 la Carlsberg Øl Milano (Bastioni di Porta Nuova 9, 31 decembrie 2026, 20:30–03:00): cină festivă de familie cu Cena Cantata și DJ set la 75 € pentru adulți (1 sticlă de vin la 4 adulți, apă, cafea, prosecco și linte) și 40 € pentru copii până la 12 ani cu meniu pentru copii (o felie de pizza, paste cu sos de roșii, șnițel cu cartofi prăjiți și băuturi). Mese de familie și scaune înalte pe WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Deschiderea accesului pe Bastioni di Porta Nuova 9 și așezarea confortabilă la mesele rezervate pentru familii",
      "21:00 Cină festivă în patru feluri însoțită de muzica italiană live Cena Cantata pentru toate vârstele",
      "00:00 Numărătoarea inversă în familie, toast cu prosecco pentru adulți și tradiționalul cotechino cu linte",
      "00:30 – 03:00 Petrecere de Anul Nou cu DJ set păstrând masa familiei disponibilă toată noaptea"
    ],
    "menuTitle": "Meniu Oficial de Revelion 2027 pentru Familii · Cena Cantata și DJ (75 €)",
    "menuBev": "Inclus în tariful pentru adulți de 75 €: apă minerală, cafea, 1 sticlă de Vino Nobile di Montepulciano sau Vermentino di Gallura la fiecare 4 adulți și cupă de prosecco la miezul nopții alături de cotechino și linte. Copiii de până la 12 ani au propriul meniu, la 40 €.",
    "courseLabels": [
      "Aperitiv",
      "Primul fel",
      "Felul principal",
      "Desert",
      "Tradiția de la miezul nopții"
    ],
    "dishes": [
      "Scoici Saint-Jacques gratinate în stil venețian, crochete de cartofi cu jambon Patanegra pe frigăruie și coșuleț de Parmigiano cu puntarelle, burrata și anșoa de Cantabria",
      "Risotto Carnaroli cu hribi și stamine întregi de șofran",
      "Ribeye de vită gătit pe piatră vulcanică cu sos chimichurri și cartofi noi rumeniți la cuptor",
      "Tiramisù festiv din pandoro cu picături de ciocolată neagră",
      "Cotechino tradițional italian cu linte aducătoare de noroc și cupă de prosecco pentru toast"
    ],
    "faqs": [
      [
        "De ce este Carlsberg Øl Milano o alegere excelentă pentru familiile cu copii și adolescenți de Revelion?",
        "Sălile largi cu bolți din cărămidă oferă spațiu și propria masă rezervată pe tot parcursul serii, îmbinând o cină servită liniștită cu muzică italiană live plină de bună dispoziție."
      ],
      [
        "Cât costă pentru adulți și pentru copiii de până la 12 ani și ce conține meniul pentru copii?",
        "Tarifele oficiale verificate ale localului sunt de 75 € pentru adulți și 40 € pentru copiii de până la 12 ani inclusiv. Tariful pentru copii include meniul pentru copii: o felie de pizza ca aperitiv, paste cu sos de roșii, șnițel cu cartofi prăjiți și băuturi. Scrieți-ne din timp pe WhatsApp la +39 351 912 7047 și așezăm toată familia la aceeași masă și pregătim scaunele înalte; anunțați-ne și eventualele alergii sau intoleranțe."
      ],
      [
        "Ce include mai exact pachetul de 75 € de persoană?",
        "Include masa rezervată de la 20:30, patru feluri servite, apă, cafea, 1 sticlă de vin Montepulciano sau Vermentino la 4 adulți, prosecco și linte la miezul nopții, programul live Cena Cantata și DJ set până la 03:00."
      ],
      [
        "Cum ajungem ușor cu familia și cum rezervăm masa?",
        "Restaurantul se află pe Bastioni di Porta Nuova 9 lângă Piazza XXV Aprile și Corso Como, la 5 minute pe jos de metroul M2 Moscova și M2/M5 Porta Garibaldi. Rezervări directe pe WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Programul Revelionului de Familie 2027",
    "menusHeading": "Meniuri Oficiale: Cina pentru Adulți 75 € și Meniul pentru Copii 40 €",
    "conditionsHeading": "Confort pentru Familii, Ce Include și Acces Porta Nuova",
    "kidsMenuTitle": "Meniu pentru Copii până la 12 ani (40 €)",
    "kidsCourseLabels": [
      "Aperitiv",
      "Primul fel",
      "Felul principal",
      "Băuturi"
    ],
    "kidsDishes": [
      "O felie de pizza",
      "Paste cu sos de roșii",
      "Șnițel cu cartofi prăjiți",
      "Băuturi incluse"
    ],
    "kidsMenuNote": "Meniul pentru copii este inclus în tariful de 40 € pentru copiii de până la 12 ani. Pentru scaune înalte, alergii sau intoleranțe, scrieți-ne pe WhatsApp la +39 351 912 7047."
  },
  "sk": {
    "nyeTitle": "Rodinný Silvester 2027",
    "milano": "Miláno",
    "dec31": "Štvrtok 31. decembra 2026",
    "title": "Rodinný Silvester 2027 v Carlsberg Øl Miláno · Večera, Cena Cantata a DJ (75 € · Deti 40 €)",
    "sub": "Carlsberg Øl Miláno · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Dospelí 75 € · Deti do 12 rokov 40 €",
    "desc": "Privítajte rok 2027 s celou rodinou pod priestrannými historickými tehlovými klenbami reštaurácie Carlsberg Øl Miláno na adrese Bastioni di Porta Nuova 9 (štvrť Porta Nuova / Corso Como, len 5 minút pešo od staníc metra M2 Moscova a M2/M5 Porta Garibaldi). Váš stôl zostáva rezervovaný počas celého večera za oficiálne potvrdené ceny 75 € na dospelú osobu a 40 € pre deti do 12 rokov vrátane: čaká vás servírovaná silvestrovská večera, veselá živá talianska hudobná atmosféra Cena Cantata pre rodičov, deti aj tínedžerov, minerálna voda, káva, 1 fľaša vína Vino Nobile di Montepulciano alebo Vermentino di Gallura na každých 4 dospelých, polnočný prípitok proseccom, tradičné cotechino so šošovicou a DJ set až do 03:00. Deti majú vlastné menu: na predjedlo kúsok pizze, cestoviny s paradajkovou omáčkou, vyprážaný rezeň s hranolčekmi a nápoje. Napíšte nám na WhatsApp +39 351 912 7047 a pripravíme pohodlné rodinné stoly aj detské stoličky.",
    "music": "Veselá živá talianska Cena Cantata pre rodičov, deti a tínedžerov · Polnočné odpočítavanie a DJ set do 03:00",
    "dress": "Slávnostné a pohodlné silvestrovské oblečenie pre dospelých aj deti",
    "priceSum": "Dospelí 75 € · Deti do 12 rokov 40 € s detským menu · Servírovaná večera + Víno (1 fľaša / 4 dospelí) + Rodinná Cena Cantata + DJ",
    "tierLabel": "Dospelí · Rodinná servírovaná silvestrovská večera + Cena Cantata + DJ set (od 20:30)",
    "tierPrice": "75 € za dospelého",
    "tierDesc": "Vlastný rezervovaný stôl po celú noc so štvorchodovým servírovaným jedálnym lístkom (trojité predjedlo darov mora a pevniny, rizoto Carnaroli s dubákmi a šafranom, hovädzí ribeye z lávového kameňa s mladými zemiakmi, sviatočné pandoro tiramisù s kúskami čokolády), vodou, kávou, 1 fľašou vína Montepulciano alebo Vermentino na 4 dospelých, polnočným proseccom so šošovicou a DJ setom. Pre deti do 12 rokov je detské menu za 40 €; rodinné sedenie a detské stoličky cez WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Deti do 12 rokov · Detské menu + miesto pri rodinnom stole (od 20:30)",
    "kidsTierPrice": "40 € za dieťa (do 12 rokov)",
    "kidsTierDesc": "Cena pre deti do 12 rokov vrátane, s miestom pri rodinnom stole na celý večer (20:30 – 03:00). Detské menu: na predjedlo kúsok pizze, cestoviny s paradajkovou omáčkou, vyprážaný rezeň s hranolčekmi a nápoje. Potom živá Cena Cantata a polnoc s rodinou. Kvôli detským stoličkám, alergiám alebo intoleranciám nám napíšte na WhatsApp +39 351 912 7047.",
    "highlights": [
      "Príjemný a pokojný Silvester pre rodiny s deťmi a tínedžermi na Bastioni di Porta Nuova 9 s vlastným stolom po celú noc",
      "Potvrdené oficiálne sadzby: 75 € na dospelého (4 servírované chody, voda, káva, víno 1/4 a polnočná šošovica) a 40 € pre deti do 12 rokov",
      "V cene je 1 fľaša vína Montepulciano alebo Vermentino na každých 4 dospelých a pohár prosecca o polnoci",
      "Detské menu za 40 € pre deti do 12 rokov (kúsok pizze, cestoviny s paradajkovou omáčkou, vyprážaný rezeň s hranolčekmi a nápoje); rodinné stoly a detské stoličky cez WhatsApp +39 351 912 7047"
    ],
    "source": "Oficiálne potvrdený jedálny lístok a cenník 2027 Carlsberg Øl Miláno (Bastioni di Porta Nuova 9, 31. decembra 2026, 20:30–03:00): rodinná servírovaná večera s programom Cena Cantata a DJ setom za 75 € pre dospelých (1 fľaša vína na 4 dospelých, voda, káva, prosecco a šošovica) a 40 € pre deti do 12 rokov s detským menu (kúsok pizze, cestoviny s paradajkovou omáčkou, vyprážaný rezeň s hranolčekmi a nápoje). Rodinné stoly a detské stoličky cez WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Otvorenie podniku na Bastioni di Porta Nuova 9 a pohodlné usadenie pri rezervovaných rodinných stoloch",
      "21:00 Štvorchodová servírovaná silvestrovská večera so živými talianskymi piesňami Cena Cantata",
      "00:00 Spoločné rodinné odpočítavanie polnoci, prípitok proseccom pre dospelých a tradičné cotechino so šošovicou",
      "00:30 – 03:00 Novoročná zábava s DJ setom, pričom váš rodinný stôl vám zostáva k dispozícii celý večer"
    ],
    "menuTitle": "Oficiálny rodinný silvestrovský jedálny lístok 2027 · Cena Cantata a DJ (75 €)",
    "menuBev": "V cene pre dospelých 75 € je zahrnuté: minerálna voda, káva, 1 fľaša vína Vino Nobile di Montepulciano alebo Vermentino di Gallura na každých 4 dospelých a pohár prosecca o polnoci s cotechino a šošovicou. Deti do 12 rokov majú vlastné detské menu za 40 €.",
    "courseLabels": [
      "Predjedlo",
      "Prvý chod",
      "Hlavný chod",
      "Dezert",
      "Polnočná tradícia"
    ],
    "dishes": [
      "Gratinované hrebenatky na benátsky spôsob, zemiakové krokety so šunkou Patanegra na špajli a parmezánový košíček s čakankou puntarelle, burratou a kantábrijskými sardelami",
      "Rizoto Carnaroli s dubákmi a pravými nitkami šafranu",
      "Hovädzí ribeye grilovaný na lávovom kameni s omáčkou chimichurri a pečenými mladými zemiakmi",
      "Sviatočné tiramisù z vianočného koláča pandoro s kvapkami horkej čokolády",
      "Tradičné novoročné cotechino so šošovicou pre šťastie a pohár prosecca na prípitok"
    ],
    "faqs": [
      [
        "Prečo je Carlsberg Øl Miláno výbornou voľbou pre rodiny s deťmi na Silvestra?",
        "Priestranné klenbové sály zaručujú rodine vlastný pohodlný stôl počas celého večera a spájajú poctivú servírovanú večeru s priateľskou živou talianskou hudbou."
      ],
      [
        "Koľko to stojí pre dospelých a deti do 12 rokov a čo obsahuje detské menu?",
        "Oficiálne overené ceny podniku sú 75 € za dospelú osobu a 40 € pre deti do 12 rokov vrátane. V detskej cene je zahrnuté detské menu: na predjedlo kúsok pizze, cestoviny s paradajkovou omáčkou, vyprážaný rezeň s hranolčekmi a nápoje. Napíšte nám vopred na WhatsApp +39 351 912 7047 a celú rodinu posadíme k jednému stolu a pripravíme detské stoličky; dajte nám vedieť aj o alergiách či intoleranciách."
      ],
      [
        "Čo všetko zahŕňa suma 75 € na osobu?",
        "Zahŕňa rezervovaný stôl od 20:30, štyri servírované chody, vodu, kávu, 1 fľašu vína Montepulciano alebo Vermentino na 4 dospelých, polnočné prosecco a šošovicu, živú Cena Cantata a DJ set do 03:00."
      ],
      [
        "Ako sa sem ľahko dostaneme s rodinou a ako rezervovať stôl?",
        "Reštaurácia sa nachádza na Bastioni di Porta Nuova 9 hneď vedľa Piazza XXV Aprile a Corso Como, iba 5 minút pešo od metra M2 Moscova a M2/M5 Porta Garibaldi. Rezervácie cez WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Program rodinného Silvestra 2027",
    "menusHeading": "Oficiálne menu: večera pre dospelých za 75 € a detské menu za 40 €",
    "conditionsHeading": "Zázemie pre rodiny, čo je v cene a dostupnosť",
    "kidsMenuTitle": "Detské menu do 12 rokov (40 €)",
    "kidsCourseLabels": [
      "Predjedlo",
      "Prvý chod",
      "Hlavný chod",
      "Nápoje"
    ],
    "kidsDishes": [
      "Kúsok pizze",
      "Cestoviny s paradajkovou omáčkou",
      "Vyprážaný rezeň s hranolčekmi",
      "Nápoje v cene"
    ],
    "kidsMenuNote": "Detské menu je zahrnuté v cene 40 € pre deti do 12 rokov. Kvôli detským stoličkám, alergiám alebo intoleranciám nám napíšte na WhatsApp +39 351 912 7047."
  },
  "sl": {
    "nyeTitle": "Družinsko silvestrovanje 2027",
    "milano": "Milano",
    "dec31": "Četrtek, 31. december 2026",
    "title": "Družinsko silvestrovanje 2027 v Carlsberg Øl Milano · Večerja, Cena Cantata in DJ (75 € · Otroci 40 €)",
    "sub": "Carlsberg Øl Milano · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Odrasli 75 € · Otroci do 12 let 40 €",
    "desc": "Pričakajte leto 2027 z vso družino pod prostornimi zgodovinskimi opečnatimi oboki restavracije Carlsberg Øl Milano na Bastioni di Porta Nuova 9 (četrt Porta Nuova / Corso Como, 5 minut hoje od postaj podzemne železnice M2 Moscova in M2/M5 Porta Garibaldi). Vaša miza ostane rezervirana ves večer po uradno potrjenih cenah 75 € za odrasle in 40 € za otroke do vključno 12. leta: čaka vas postrežena silvestrska večerja, vesela italijanska glasbena spremljava v živo Cena Cantata za starše, otroke in najstnike, mineralna voda, kava, 1 steklenica vina Vino Nobile di Montepulciano ali Vermentino di Gallura na vsake 4 odrasle, polnočni prosecco, tradicionalni cotechino z lečo in DJ set do 03:00. Otroci imajo svoj meni: kos pice za predjed, testenine s paradižnikovo omako, panirani zrezek s pomfrijem in pijačo. Pišite nam na WhatsApp +39 351 912 7047 za udobne družinske mize in otroške stolčke.",
    "music": "Vesela italijanska Cena Cantata v živo za starše, otroke in najstnike · Polnočno odštevanje in DJ set do 03:00",
    "dress": "Urejeno in udobno praznično oblačilo za odrasle ter otroke",
    "priceSum": "Odrasli 75 € · Otroci do 12 let 40 € z otroškim menijem · Postrežena večerja + Vino (1 stekl. / 4 odrasle) + Družinska Cena Cantata + DJ",
    "tierLabel": "Odrasli · Družinska postrežena silvestrska večerja + Cena Cantata + DJ set (od 20:30)",
    "tierPrice": "75 € na odraslo osebo",
    "tierDesc": "Rezervirana miza vso noč s štirihodnim postreženim menijem (trojni morsko-mesni krožnik predjedi, rižota Carnaroli z jurčki in žafranom, goveji ribeye z vulkanskega kamna z mladim krompirjem, praznični pandoro tiramisù s čokoladnimi kapljicami), vodo, kavo, 1 steklenico vina Montepulciano ali Vermentino na 4 odrasle, polnočnim proseccom in lečo ter DJ setom. Za otroke do 12 let je otroški meni za 40 €; družinske mize in otroški stolčki prek WhatsAppa +39 351 912 7047.",
    "kidsTierLabel": "Otroci do 12 let · Otroški meni + sedež pri družinski mizi (od 20:30)",
    "kidsTierPrice": "40 € na otroka (do 12 let)",
    "kidsTierDesc": "Cena za otroke do vključno 12. leta s sedežem pri družinski mizi ves večer (20:30 – 03:00). Otroški meni: kos pice za predjed, testenine s paradižnikovo omako, panirani zrezek s pomfrijem in pijača. Nato živa Cena Cantata in polnoč z družino. Za otroške stolčke, alergije ali preobčutljivost na hrano nam pišite na WhatsApp +39 351 912 7047.",
    "highlights": [
      "Sproščeno in toplo silvestrovanje za družine z otroki in najstniki na Bastioni di Porta Nuova 9 z lastno mizo vso noč",
      "Potrjene uradne cene: 75 € na odraslo osebo (4 postreženi hodi, voda, kava, vino 1/4 in polnočna leča) ter 40 € za otroke do 12 let",
      "Vključena 1 steklenica vina Montepulciano ali Vermentino na vsake 4 odrasle ter kozarec prosecca ob polnoči",
      "Otroški meni za 40 € za otroke do 12 let (kos pice, testenine s paradižnikovo omako, panirani zrezek s pomfrijem in pijača); družinske mize in otroški stolčki na WhatsAppu +39 351 912 7047"
    ],
    "source": "Uradno potrjen silvestrski meni in cenik 2027 Carlsberg Øl Milano (Bastioni di Porta Nuova 9, 31. december 2026, 20:30–03:00): družinska postrežena večerja s programom Cena Cantata in DJ setom po ceni 75 € za odrasle (1 steklenica vina na 4 odrasle, voda, kava, prosecco in leča) ter 40 € za otroke do 12 let z otroškim menijem (kos pice, testenine s paradižnikovo omako, panirani zrezek s pomfrijem in pijača). Družinske mize in stolčki na WhatsAppu +39 351 912 7047.",
    "steps": [
      "20:30 Odprtje vrat na Bastioni di Porta Nuova 9 in udobna namestitev pri rezerviranih družinskih mizah",
      "21:00 Štirihodna postrežena silvestrska večerja ob živahnih italijanskih pesmih Cena Cantata",
      "00:00 Skupno družinsko odštevanje ob polnoči, zdravica s proseccom za odrasle in tradicionalni cotechino z lečo",
      "00:30 – 03:00 Novoletno praznovanje z DJ setom, medtem ko vaša družinska miza ostaja na voljo ves večer"
    ],
    "menuTitle": "Uradni družinski silvestrski meni 2027 · Cena Cantata in DJ (75 €)",
    "menuBev": "V ceno za odrasle 75 € je vključeno: mineralna voda, kava, 1 steklenica vina Vino Nobile di Montepulciano ali Vermentino di Gallura na vsake 4 odrasle ter kozarec prosecca ob polnoči s cotechino klobaso in lečo. Za otroke do 12 let je na voljo otroški meni za 40 €.",
    "courseLabels": [
      "Predjed",
      "Prvi hod",
      "Glavna jed",
      "Sladica",
      "Polnočna tradicija"
    ],
    "dishes": [
      "Gratinirane pokrovače po beneško, krompirjevi kroketi s pršutom Patanegra na palčki in košarica Parmigiana s cikorijo puntarelle, burrato in kantabrijskimi sardoni",
      "Rižota Carnaroli z jurčki in celimi žafranovimi nitkami",
      "Goveji ribeye z vulkanskega kamna z omako chimichurri in pečenim mladim krompirjem",
      "Praznični tiramisù iz pandora s kapljicami temne čokolade",
      "Tradicionalni novoletni cotechino z lečo za srečo in kozarec prosecca za zdravico"
    ],
    "faqs": [
      [
        "Zakaj je Carlsberg Øl Milano odlična izbira za družine z otroki na silvestrovo?",
        "Prostorne dvorane z oboki zagotavljajo družini lastno udobno mizo ves večer ter združujejo mirno postreženo večerjo in prijetno italijansko glasbo v živo brez gneče."
      ],
      [
        "Koliko stane za odrasle in otroke do 12 let in kaj je na otroškem meniju?",
        "Uradno potrjene cene lokala znašajo 75 € za odrasle in 40 € za otroke do vključno 12. leta. V ceno za otroke je vključen otroški meni: kos pice za predjed, testenine s paradižnikovo omako, panirani zrezek s pomfrijem in pijača. Če nam prej pišete na WhatsApp +39 351 912 7047, posedemo vso družino za isto mizo in pripravimo otroške stolčke; sporočite nam tudi morebitne alergije ali preobčutljivost na hrano."
      ],
      [
        "Kaj natančno vključuje cena 75 € na osebo?",
        "Vključuje rezervirano mizo od 20:30, štiri postrežene hode, vodo, kavo, 1 steklenico vina Montepulciano ali Vermentino na 4 odrasle, polnočni prosecco in lečo, živo Cena Cantata ter DJ set do 03:00."
      ],
      [
        "Kako preprosto priti z družino in rezervirati mizo?",
        "Restavracija je na naslovu Bastioni di Porta Nuova 9 tik ob Piazza XXV Aprile in Corso Como, 5 minut hoje od postaj M2 Moscova in M2/M5 Porta Garibaldi. Rezervacije prek WhatsAppa +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Urnik družinskega silvestrovanja 2027",
    "menusHeading": "Uradna menija: silvestrska večerja za odrasle 75 € in otroški meni 40 €",
    "conditionsHeading": "Ugodnosti za družine, kaj je vključeno in dostop",
    "kidsMenuTitle": "Otroški meni do 12 let (40 €)",
    "kidsCourseLabels": [
      "Predjed",
      "Prvi hod",
      "Glavna jed",
      "Pijača"
    ],
    "kidsDishes": [
      "Kos pice",
      "Testenine s paradižnikovo omako",
      "Panirani zrezek s pomfrijem",
      "Pijača vključena"
    ],
    "kidsMenuNote": "Otroški meni je vključen v ceno 40 € za otroke do 12 let. Za otroške stolčke, alergije ali preobčutljivost na hrano nam pišite na WhatsApp +39 351 912 7047."
  },
  "sv": {
    "nyeTitle": "Familjenyår 2027",
    "milano": "Milano",
    "dec31": "Torsdag 31 december 2026",
    "title": "Nyårsafton 2027 för Familjer på Carlsberg Øl Milano · Middag, Cena Cantata & DJ (75 € · Barn 40 €)",
    "sub": "Carlsberg Øl Milano · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Vuxna 75 € · Barn upp till 12 år 40 €",
    "desc": "Fira in 2027 med hela familjen under de rymliga historiska tegelvalven på Carlsberg Øl Milano vid Bastioni di Porta Nuova 9 (kvarteren Porta Nuova / Corso Como, 5 minuters promenad från tunnelbanestationerna M2 Moscova och M2/M5 Porta Garibaldi). Ert bord är reserverat hela kvällen till de officiellt bekräftade priserna 75 € per vuxen och 40 € för barn upp till och med 12 år: bordsserverad nyårsmiddag, glad italiensk Cena Cantata med livemusik för både föräldrar, barn och tonåringar, mineralvatten, kaffe, 1 flaska Vino Nobile di Montepulciano eller Vermentino di Gallura per 4 vuxna, prosecco vid tolvslaget, traditionell cotechino med linser samt DJ-set fram till kl. 03:00. Barnen har en egen meny: en bit pizza som förrätt, pasta med tomatsås, panerad schnitzel med pommes och dryck. Skriv till oss på WhatsApp +39 351 912 7047 för rymliga familjebord och barnstolar.",
    "music": "Glad italiensk Cena Cantata live för föräldrar, barn och tonåringar · Tolvslagsfirande & DJ-set till 03:00",
    "dress": "Festlig och bekväm nyårsklädsel för vuxna och barn",
    "priceSum": "Vuxna 75 € · Barn upp till 12 år 40 € med barnmeny · Bordsserverad middag + Vin (1 flaska / 4 vuxna) + Familje-Cena Cantata + DJ",
    "tierLabel": "Vuxna · Bordsserverad Nyårsmiddag för Familjer & Sällskap + Cena Cantata + DJ-Set (från 20:30)",
    "tierPrice": "75 € per vuxen",
    "tierDesc": "Eget reserverat bord hela natten med fyrarätters serverad meny (förrättstrio från hav och land, Carnaroli-risotto med karljohan och saffran, nötytterfilé/ribeye på lavasten med färskpotatis, pandoro-tiramisù med chokladdroppar), vatten, kaffe, 1 flaska Montepulciano- eller Vermentino-vin per 4 vuxna, prosecco och linser vid midnatt samt DJ-set. För barn upp till 12 år finns barnmenyn för 40 €; familjebord och barnstolar bokas via WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Barn upp till 12 år · Barnmeny + Plats vid Familjebordet (från 20:30)",
    "kidsTierPrice": "40 € per barn (upp till 12 år)",
    "kidsTierDesc": "Pris för barn upp till och med 12 år, med plats vid familjens bord hela kvällen (20:30 – 03:00). Barnmeny: en bit pizza som förrätt, pasta med tomatsås, panerad schnitzel med pommes och dryck. Sedan Cena Cantata med livemusik och tolvslaget med familjen. För barnstolar, allergier eller intoleranser, skriv till oss på WhatsApp +39 351 912 7047.",
    "highlights": [
      "Välkomnande och trygg nyårsafton för barnfamiljer på Bastioni di Porta Nuova 9 med eget bord hela kvällen",
      "Bekräftade officiella priser: 75 € per vuxen (4 serverade rätter, vatten, kaffe, vin 1/4 och nyårslinser) samt 40 € för barn upp till 12 år",
      "Inkluderar 1 flaska Montepulciano- eller Vermentino-vin per 4 vuxna samt ett glas prosecco vid tolvslaget",
      "Barnmeny för 40 € för barn upp till 12 år (en bit pizza, pasta med tomatsås, panerad schnitzel med pommes och dryck); familjebord och barnstolar via WhatsApp +39 351 912 7047"
    ],
    "source": "Officiellt bekräftad 2027-meny och prislista för Carlsberg Øl Milano (Bastioni di Porta Nuova 9, 31 december 2026 kl. 20:30–03:00): bordsserverat familjenyår med Cena Cantata och DJ-set till 75 € per vuxen (inkl. 1 flaska vin per 4 vuxna, vatten, kaffe, prosecco och linser) och 40 € för barn upp till 12 år med barnmeny (en bit pizza, pasta med tomatsås, panerad schnitzel med pommes och dryck). Familjebord och barnstolar via WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Dörrarna öppnas på Bastioni di Porta Nuova 9 med lugn ankomst till era reserverade familjebord",
      "21:00 Fyrarätters serverad nyårsmiddag till tonerna av glada italienska allsångslåtar (Cena Cantata)",
      "00:00 Gemensam nedräkning till tolvslaget, prosecco-skål för vuxna och traditionell cotechino med linser",
      "00:30 – 03:00 Nyårsfest med DJ-set medan familjens bord står kvar hela natten"
    ],
    "menuTitle": "Officiell Familjenyårsmeny 2027 · Cena Cantata & DJ-Set (75 €)",
    "menuBev": "Ingår i vuxenpriset på 75 €: mineralvatten, kaffe, 1 flaska Vino Nobile di Montepulciano eller Vermentino di Gallura per 4 vuxna samt ett glas prosecco vid tolvslaget med cotechino och linser. Barn upp till 12 år har en egen barnmeny för 40 €.",
    "courseLabels": [
      "Förrätt",
      "Första rätt",
      "Huvudrätt",
      "Efterrätt",
      "Midnattstradition"
    ],
    "dishes": [
      "Venetianskt gratinerade pilgrimsmusslor, potatiskroketter med Patanegra-skinka på spett och Parmigiano-korg med puntarelle, burrata och kantabrisk ansjovis",
      "Carnaroli-risotto med karljohanssvamp och äkta saffranspistiller",
      "Grillad nötrevbensstek ribeye på lavasten med chimichurrisås och ugnsrostad färskpotatis",
      "Julig pandoro-tiramisù med mörka chokladdroppar",
      "Traditionell cotechino med lyckobringande linser och ett glas prosecco vid midnatt"
    ],
    "faqs": [
      [
        "Varför passar Carlsberg Øl Milano så bra för familjer med barn och tonåringar på nyårsafton?",
        "De rymliga tegelvalvssalarna ger hela familjen en egen bekväm bordsplats hela kvällen, med lugn bordsservering och festlig italiensk livemusik som uppskattas över generationsgränserna."
      ],
      [
        "Vad kostar det för vuxna och barn upp till 12 år, och vad står på barnmenyn?",
        "Restaurangens officiellt verifierade priser är 75 € per vuxen och 40 € för barn till och med 12 år. I barnpriset ingår barnmenyn: en bit pizza som förrätt, pasta med tomatsås, panerad schnitzel med pommes och dryck. Hör av er på WhatsApp +39 351 912 7047 i förväg så placerar vi hela familjen vid samma bord och ordnar barnstolar; berätta också om eventuella allergier eller intoleranser."
      ],
      [
        "Vad ingår i kuvertpriset på 75 € per person?",
        "Det inkluderar reserverat bord från kl. 20:30, fyra serverade rätter, vatten, kaffe, 1 flaska Montepulciano eller Vermentino per 4 vuxna, prosecco och linser vid midnatt, live Cena Cantata och DJ-set till kl. 03:00."
      ],
      [
        "Hur tar man sig enkelt dit med familjen och hur bokar man?",
        "Carlsberg Øl ligger på Bastioni di Porta Nuova 9 intill Piazza XXV Aprile och Corso Como, 5 minuters promenad från tunnelbana M2 Moscova och M2/M5 Porta Garibaldi. Boka via WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Tidsschema för Familjenyår 2027",
    "menusHeading": "Officiella menyer: nyårsmiddag för vuxna 75 € och barnmeny 40 €",
    "conditionsHeading": "Familjeservice, Vad som Ingår & Läge vid Porta Nuova",
    "kidsMenuTitle": "Barnmeny upp till 12 år (40 €)",
    "kidsCourseLabels": [
      "Förrätt",
      "Första rätt",
      "Huvudrätt",
      "Dryck"
    ],
    "kidsDishes": [
      "En bit pizza",
      "Pasta med tomatsås",
      "Panerad schnitzel med pommes",
      "Dryck ingår"
    ],
    "kidsMenuNote": "Barnmenyn ingår i priset på 40 € för barn upp till 12 år. För barnstolar, allergier eller intoleranser, skriv till oss på WhatsApp +39 351 912 7047."
  },
  "no": {
    "nyeTitle": "Familienyttår 2027",
    "milano": "Milano",
    "dec31": "Torsdag 31. desember 2026",
    "title": "Nyttårsaften 2027 for Familier hos Carlsberg Øl Milano · Middag, Cena Cantata & DJ (75 € · Barn 40 €)",
    "sub": "Carlsberg Øl Milano · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Voksne 75 € · Barn opptil 12 år 40 €",
    "desc": "Feir inngangen til 2027 sammen med hele familien under de romslige historiske mursteinshvelvene hos Carlsberg Øl Milano i Bastioni di Porta Nuova 9 (området Porta Nuova / Corso Como, 5 minutters gange fra T-banestasjonene M2 Moscova og M2/M5 Porta Garibaldi). Bordet deres står reservert hele kvelden til de offisielt bekreftede prisene på 75 € per voksen og 40 € for barn til og med 12 år: bordservert nyttårsmiddag, livlig italiensk Cena Cantata med livemusikk som passer både foreldre, barn og tenåringer, mineralvann, kaffe, 1 flaske Vino Nobile di Montepulciano eller Vermentino di Gallura per 4 voksne, prosecco ved midnatt, tradisjonell cotechino med linser samt DJ-set frem til kl. 03:00. Barna har sin egen meny: et stykke pizza som forrett, pasta med tomatsaus, panert schnitzel med pommes frites og drikke. Send oss en melding på WhatsApp +39 351 912 7047 for gode familiebord og barnestoler.",
    "music": "Hyggelig italiensk Cena Cantata-livemusikk for foreldre, barn og tenåringer · Midnattsnedtelling & DJ-set til 03:00",
    "dress": "Pent og behagelig nyttårsantrekk for både voksne og barn",
    "priceSum": "Voksne 75 € · Barn opptil 12 år 40 € med barnemeny · Bordservert middag + Vin (1 flaske / 4 voksne) + Familie-Cena Cantata + DJ",
    "tierLabel": "Voksne · Bordservert Nyttårsmiddag for Familier & Grupper + Cena Cantata + DJ-Set (fra 20:30)",
    "tierPrice": "75 € per voksen",
    "tierDesc": "Eget reservert bord hele natten med fireretters bordservert meny (tredelt forrett fra hav og land, Carnaroli-risotto med steinsopp og safran, okse-ribeye stekt på lavastein med nypoteter, pandoro-tiramisù med sjokoladedråper), vann, kaffe, 1 flaske Montepulciano- eller Vermentino-vin per 4 voksne, prosecco og linser ved midnatt samt DJ-set. For barn opptil 12 år er det barnemeny til 40 €; familiebord og barnestoler avtales via WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Barn opptil 12 år · Barnemeny + Plass ved Familiebordet (fra 20:30)",
    "kidsTierPrice": "40 € per barn (opptil 12 år)",
    "kidsTierDesc": "Pris for barn til og med 12 år, med plass ved familiebordet hele kvelden (20:30 – 03:00). Barnemeny: et stykke pizza som forrett, pasta med tomatsaus, panert schnitzel med pommes frites og drikke. Deretter Cena Cantata med livemusikk og midnatt sammen med familien. For barnestoler, allergier eller intoleranser, send oss en melding på WhatsApp +39 351 912 7047.",
    "highlights": [
      "Trygg og trivelig nyttårsfeiring for barnefamilier i Bastioni di Porta Nuova 9 med eget bord hele kvelden",
      "Bekreftede offisielle priser: 75 € per voksen (4 serverte retter, vann, kaffe, vin 1/4 og midnattslinser) og 40 € for barn opptil 12 år",
      "Inkluderer 1 flaske Montepulciano- eller Vermentino-vin per 4 voksne samt et glass prosecco ved midnatt",
      "Barnemeny til 40 € for barn opptil 12 år (et stykke pizza, pasta med tomatsaus, panert schnitzel med pommes frites og drikke); familiebord og barnestoler via WhatsApp +39 351 912 7047"
    ],
    "source": "Offisielt bekreftet 2027-meny og prisliste for Carlsberg Øl Milano (Bastioni di Porta Nuova 9, 31. desember 2026 kl. 20:30–03:00): bordservert familienyttår med Cena Cantata og DJ-set til 75 € per voksen (inkl. 1 flaske vin per 4 voksne, vann, kaffe, prosecco og linser) og 40 € for barn opptil 12 år med barnemeny (et stykke pizza, pasta med tomatsaus, panert schnitzel med pommes frites og drikke). Familiebord og barnestoler via WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Dørene åpner i Bastioni di Porta Nuova 9 og rolig innsjekk ved reserverte familiebord",
      "21:00 Fireretters servert nyttårsmiddag akkompagnert av glade italienske Cena Cantata-sanger",
      "00:00 Felles nedtelling ved midnatt, prosecco-skål for de voksne og tradisjonell cotechino med linser",
      "00:30 – 03:00 Nyttårsfest med DJ-set mens familien beholder sitt eget bord hele natten"
    ],
    "menuTitle": "Offisiell Familienyttårsmeny 2027 · Cena Cantata & DJ-Set (75 €)",
    "menuBev": "Inkludert i voksenprisen på 75 €: mineralvann, kaffe, 1 flaske Vino Nobile di Montepulciano eller Vermentino di Gallura per 4 voksne samt et glass prosecco ved midnatt med cotechino og linser. Barn opptil 12 år har egen barnemeny til 40 €.",
    "courseLabels": [
      "Forrett",
      "Første rett",
      "Hovedrett",
      "Dessert",
      "Midnattstradisjon"
    ],
    "dishes": [
      "Venetiansk gratinerte kamskjell, potetkroketter med Patanegra-skinke på spyd og Parmigiano-kurv med puntarelle, burrata og kantabriske ansjos",
      "Carnaroli-risotto med steinsopp og ekte safrantråder",
      "Okse-ribeye grillet på lavastein med chimichurrisaus og ovnsbakte nypoteter",
      "Juleinspirert pandoro-tiramisù med mørke sjokoladedråper",
      "Tradisjonell cotechino med lykkebringende linser og et glass prosecco til midnattsskålen"
    ],
    "faqs": [
      [
        "Hvorfor passer Carlsberg Øl Milano så godt for familier med barn på nyttårsaften?",
        "De romslige hvelvede salene gir familien et fast og behagelig bord hele kvelden, med skikkelig bordservering og hyggelig italiensk livemusikk uten nattklubbtrengsel."
      ],
      [
        "Hva koster det for voksne og barn opptil 12 år, og hva står på barnemenyen?",
        "Stedets offisielt bekreftede priser er 75 € per voksen og 40 € for barn til og med 12 år. Barneprisen inkluderer barnemenyen: et stykke pizza som forrett, pasta med tomatsaus, panert schnitzel med pommes frites og drikke. Send oss en melding på WhatsApp +39 351 912 7047 på forhånd, så setter vi hele familien ved samme bord og ordner barnestoler; si også fra om eventuelle allergier eller intoleranser."
      ],
      [
        "Hva er inkludert i prisen på 75 € per person?",
        "Den dekker reservert bord fra kl. 20:30, fire serverte retter, vann, kaffe, 1 flaske Montepulciano eller Vermentino per 4 voksne, prosecco og linser ved midnatt, live Cena Cantata og DJ-set til kl. 03:00."
      ],
      [
        "Hvordan kommer man seg enkelt dit med familien, og hvordan bestiller man?",
        "Restauranten ligger i Bastioni di Porta Nuova 9 like ved Piazza XXV Aprile og Corso Como, 5 minutters gange fra metro M2 Moscova og M2/M5 Porta Garibaldi. Bestill på WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Tidsskjema for Familienyttår 2027",
    "menusHeading": "Offisielle menyer: nyttårsmiddag for voksne 75 € og barnemeny 40 €",
    "conditionsHeading": "Familiekomfort, Inkludert i Prisen & Beliggenhet",
    "kidsMenuTitle": "Barnemeny for barn opptil 12 år (40 €)",
    "kidsCourseLabels": [
      "Forrett",
      "Første rett",
      "Hovedrett",
      "Drikke"
    ],
    "kidsDishes": [
      "Et stykke pizza",
      "Pasta med tomatsaus",
      "Panert schnitzel med pommes frites",
      "Drikke inkludert"
    ],
    "kidsMenuNote": "Barnemenyen er inkludert i prisen på 40 € for barn opptil 12 år. For barnestoler, allergier eller intoleranser, send oss en melding på WhatsApp +39 351 912 7047."
  },
  "is": {
    "nyeTitle": "Fjölskylduáramót 2027",
    "milano": "Mílanó",
    "dec31": "Fimmtudaginn 31. desember 2026",
    "title": "Áramótakvöld 2027 fyrir Fjölskyldur á Carlsberg Øl Mílanó · Kvöldverður, Cena Cantata & DJ (75 € · Börn 40 €)",
    "sub": "Carlsberg Øl Mílanó · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Fullorðnir 75 € · Börn allt að 12 ára 40 €",
    "desc": "Fagnið komu ársins 2027 með allri fjölskyldunni undir rúmgóðum sögulegum múrsteinshvelfingum Carlsberg Øl Mílanó við Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como hverfið, 5 mínútna gangur frá M2 Moscova og M2/M5 Porta Garibaldi neðanjarðarlestarstöðvunum). Borðið ykkar er frátekið allt kvöldið á staðfestu opinberu verði, 75 € fyrir fullorðna og 40 € fyrir börn allt að 12 ára aldri: þjónaður hátíðarkvöldverður, lífleg ítölsk Cena Cantata lifandi tónlist fyrir foreldra, börn og unglinga, sódavatn, kaffi, 1 flaska af Vino Nobile di Montepulciano eða Vermentino di Gallura víni á hverja 4 fullorðna, prosecco á miðnætti, hefðbundið cotechino með linsubaunum og plötusnúður til kl. 03:00. Börnin fá eigin matseðil: pítsusneið í forrétt, pasta með tómatsósu, raspaðan snitsel með frönskum kartöflum og drykki. Sendið okkur skilaboð á WhatsApp +39 351 912 7047 til að skipuleggja þægileg fjölskylduborð og barnastóla.",
    "music": "Lífleg ítölsk Cena Cantata lifandi tónlist fyrir foreldra, börn og unglinga · Miðnæturniðurtalning & DJ til 03:00",
    "dress": "Snyrtilegur og þægilegur hátíðarklæðnaður fyrir fullorðna og börn",
    "priceSum": "Fullorðnir 75 € · Börn allt að 12 ára 40 € með barnamatseðli · Þjónaður kvöldverður + Vín (1 flaska / 4 fullorðnir) + Fjölskyldu-Cena Cantata + DJ",
    "tierLabel": "Fullorðnir · Þjónaður áramótakvöldverður fyrir fjölskyldur & hópa + Cena Cantata + DJ-sett (frá 20:30)",
    "tierPrice": "75 € á fullorðinn",
    "tierDesc": "Frátekið borð allt kvöldið með fjögurra rétta þjónuðum matseðli (þrískiptur forréttur af sjó og landi, Carnaroli-risotto með karljóhannsveppum og saffrani, nautasteik ribeye af hraunsteini með nýjum kartöflum, pandoro-tiramisù með súkkulaðidropum), vatni, kaffi, 1 flösku af Montepulciano- eða Vermentino-víni á 4 fullorðna, prosecco og linsubaunum á miðnætti auk DJ-setts. Fyrir börn allt að 12 ára er barnamatseðill á 40 €; fjölskylduborð og barnastólar í gegnum WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Börn allt að 12 ára · Barnamatseðill + sæti við fjölskylduborðið (frá 20:30)",
    "kidsTierPrice": "40 € á barn (allt að 12 ára)",
    "kidsTierDesc": "Verð fyrir börn til og með 12 ára aldurs, með sæti við fjölskylduborðið allt kvöldið (20:30 – 03:00). Barnamatseðill: pítsusneið í forrétt, pasta með tómatsósu, raspaður snitsel með frönskum kartöflum og drykkir. Síðan lifandi Cena Cantata og miðnætti með fjölskyldunni. Sendið okkur skilaboð á WhatsApp +39 351 912 7047 vegna barnastóla, ofnæmis eða óþols.",
    "highlights": [
      "Hlýlegt og þægilegt gamlárskvöld fyrir barnafjölskyldur við Bastioni di Porta Nuova 9 með eigið borð allt kvöldið",
      "Staðfest opinber verð: 75 € fyrir fullorðna (4 þjónaðir réttir, vatn, kaffi, vín 1/4 og linsubaunir) og 40 € fyrir börn allt að 12 ára",
      "Innifalin 1 flaska af Montepulciano- eða Vermentino-víni á hverja 4 fullorðna auk prosecco-glass á miðnætti",
      "Barnamatseðill á 40 € fyrir börn allt að 12 ára (pítsusneið, pasta með tómatsósu, raspaður snitsel með frönskum kartöflum og drykkir); fjölskylduborð og barnastólar á WhatsApp +39 351 912 7047"
    ],
    "source": "Staðfestur opinber 2027 matseðill og verðskrá Carlsberg Øl Mílanó (Bastioni di Porta Nuova 9, 31. desember 2026 kl. 20:30–03:00): fjölskylduvænn kvöldverður með Cena Cantata og DJ-setti á 75 € fyrir fullorðna (1 vínflaska á 4 fullorðna, vatn, kaffi, prosecco og linsubaunir) og 40 € fyrir börn allt að 12 ára með barnamatseðli (pítsusneið, pasta með tómatsósu, raspaður snitsel með frönskum kartöflum og drykkir). Fjölskylduborð og barnastólar í gegnum WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Húsið opnar við Bastioni di Porta Nuova 9 og sest er í rólegheitum við frátekin fjölskylduborð",
      "21:00 Fjögurra rétta þjónaður áramótakvöldverður undir glöðum ítölskum Cena Cantata söngvum",
      "00:00 Sameiginleg niðurtalning á miðnætti, prosecco-skál fyrir fullorðna og hefðbundið cotechino með linsubaunum",
      "00:30 – 03:00 Nýársfagnaður með plötusnúð á meðan borð fjölskyldunnar helst áfram frátekið"
    ],
    "menuTitle": "Opinber fjölskyldumatseðill áramóta 2027 · Cena Cantata & DJ (75 €)",
    "menuBev": "Innifalið í 75 € fullorðinsverðinu: sódavatn, kaffi, 1 flaska af Vino Nobile di Montepulciano eða Vermentino di Gallura á hverja 4 fullorðna og prosecco-glas á miðnætti með cotechino og linsubaunum. Börn allt að 12 ára fá eigin barnamatseðil á 40 €.",
    "courseLabels": [
      "Forréttur",
      "Fyrsti réttur",
      "Aðalréttur",
      "Eftirréttur",
      "Miðnæturhefð"
    ],
    "dishes": [
      "Gratíneraður hörpudiskur að feneyskum hætti, kartöflukrókettur með Patanegra-skinku á spjóti og Parmigiano-karfa með puntarelle, burrata og ansjósum frá Kantabríu",
      "Carnaroli-risotto með karljóhannsveppum og ekta saffranþráðum",
      "Nauta-ribeye grillað á hraunsteini með chimichurri-sósu og ofnbökuðum nýjum kartöflum",
      "Hátíðlegt pandoro-tiramisù með dökkum súkkulaðidropum",
      "Hefðbundið ítalskt cotechino með heillalinsubaunum og prosecco-glasi til að skála"
    ],
    "faqs": [
      [
        "Af hverju hentar Carlsberg Øl Mílanó svona vel fyrir barnafjölskyldur á gamlárskvöld?",
        "Rúmgóðir hvelfdir salir tryggja fjölskyldunni fast og þægilegt borð allt kvöldið þar sem borðþjónusta og glaðvær ítölsk tónlist fara vel saman án næturklúbbaþrengsla."
      ],
      [
        "Hvað kostar fyrir fullorðna og börn allt að 12 ára, og hvað er á barnamatseðlinum?",
        "Staðfest opinber verð staðarins eru 75 € fyrir fullorðna og 40 € fyrir börn til og með 12 ára aldurs. Barnaverðið innifelur barnamatseðilinn: pítsusneið í forrétt, pasta með tómatsósu, raspaðan snitsel með frönskum kartöflum og drykki. Sendið okkur skilaboð á WhatsApp +39 351 912 7047 fyrir fram og við sjáum til þess að fjölskyldan sitji saman við eitt borð og útbúum barnastóla; látið okkur líka vita af ofnæmi eða óþoli."
      ],
      [
        "Hvað er innifalið í 75 € verðinu á mann?",
        "Innifalið er frátekið borð frá kl. 20:30, fjórir þjónaðir réttir, vatn, kaffi, 1 vínflaska á 4 fullorðna, prosecco og linsubaunir á miðnætti, lifandi Cena Cantata og DJ til kl. 03:00."
      ],
      [
        "Hvernig er best að komast þangað með fjölskylduna og hvernig bókar maður?",
        "Veitingastaðurinn er við Bastioni di Porta Nuova 9 rétt hjá Piazza XXV Aprile og Corso Como, í 5 mínútna göngufæri frá M2 Moscova og M2/M5 Porta Garibaldi. Bókið á WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Dagskrá fjölskylduáramóta 2027",
    "menusHeading": "Opinberir matseðlar: hátíðarkvöldverður fullorðinna 75 € og barnamatseðill 40 €",
    "conditionsHeading": "Þægindi fyrir fjölskyldur, innifalið & staðsetning",
    "kidsMenuTitle": "Barnamatseðill fyrir börn allt að 12 ára (40 €)",
    "kidsCourseLabels": [
      "Forréttur",
      "Fyrsti réttur",
      "Aðalréttur",
      "Drykkir"
    ],
    "kidsDishes": [
      "Pítsusneið",
      "Pasta með tómatsósu",
      "Raspaður snitsel með frönskum kartöflum",
      "Drykkir innifaldir"
    ],
    "kidsMenuNote": "Barnamatseðillinn er innifalinn í 40 € verðinu fyrir börn allt að 12 ára. Sendið okkur skilaboð á WhatsApp +39 351 912 7047 vegna barnastóla, ofnæmis eða óþols."
  },
  "uk": {
    "nyeTitle": "Сімейний Новий рік 2027",
    "milano": "Мілан",
    "dec31": "Четвер, 31 грудня 2026 року",
    "title": "Сімейний Новий рік 2027 у Carlsberg Øl Мілан · Вечеря, Cena Cantata та DJ (75 € · Діти 40 €)",
    "sub": "Carlsberg Øl Мілан · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Дорослі 75 € · Діти до 12 років 40 €",
    "desc": "Зустріньте 2027 рік усією родиною в просторих історичних залах із цегляними склепіннями ресторану Carlsberg Øl у Мілані за адресою Bastioni di Porta Nuova 9 (район Porta Nuova / Corso Como, 5 хвилин пішки від станцій метро M2 Moscova та M2/M5 Porta Garibaldi). Ваш столик залишається заброньованим на весь вечір за офіційно підтвердженими тарифами 75 € для дорослих і 40 € для дітей віком до 12 років включно: святкова вечеря з подачею до столу, тепла жива італійська музична програма Cena Cantata для батьків, дітей і підлітків, мінеральна вода, кава, 1 пляшка вина Vino Nobile di Montepulciano або Vermentino di Gallura на кожні 4 дорослих, келих просеко опівночі, традиційне котекіно з сочевицею та DJ-сет до 03:00. Для дітей є окреме меню: шматочок піци на закуску, паста з томатним соусом, шніцель з картоплею фрі та напої. Напишіть нам у WhatsApp +39 351 912 7047, щоб підготувати зручні сімейні столи та дитячі стільчики.",
    "music": "Радісна жива італійська Cena Cantata для батьків, дітей і підлітків · Опівнічний відлік та DJ-сет до 03:00",
    "dress": "Святковий і зручний вечірній одяг для дорослих та дітей",
    "priceSum": "Дорослі 75 € · Діти до 12 років 40 € з дитячим меню · Сервірована вечеря + Вино (1 пл. / 4 дорослих) + Сімейна Cena Cantata + DJ",
    "tierLabel": "Дорослі · Сімейна новорічна вечеря з подачею + Cena Cantata + DJ-сет (з 20:30)",
    "tierPrice": "75 € за дорослого",
    "tierDesc": "Закріплений столик на всю ніч із чотиристравним меню (тріо морських і м'ясних закусок, ризото Карнаролі з білими грибами та шафраном, яловичий рібай на лавовому камені з молодою картоплею, святкове тирамісу з пандоро та краплями шоколаду), водою, кавою, 1 пляшкою вина Montepulciano або Vermentino на 4 дорослих, просеко і сочевицею опівночі та DJ-сетом. Для дітей до 12 років є дитяче меню за 40 €; сімейні столи й дитячі стільчики через WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Діти до 12 років · Дитяче меню + місце за сімейним столом (з 20:30)",
    "kidsTierPrice": "40 € за дитину (до 12 років)",
    "kidsTierDesc": "Тариф для дітей віком до 12 років включно з місцем за вашим родинним столом на весь вечір (20:30 – 03:00). Дитяче меню: шматочок піци на закуску, паста з томатним соусом, шніцель з картоплею фрі та напої. Далі жива Cena Cantata і зустріч опівночі всією родиною. Щодо дитячих стільчиків, алергій чи харчової непереносимості пишіть нам у WhatsApp +39 351 912 7047.",
    "highlights": [
      "Затишна новорічна ніч для родин із дітьми та підлітками на Bastioni di Porta Nuova 9 зі своїм столиком до кінця свята",
      "Підтверджені офіційні тарифи: 75 € для дорослих (4 подачі страв, вода, кава, вино 1/4 та сочевиця) і 40 € для дітей до 12 років",
      "У вартість входить 1 пляшка вина Montepulciano або Vermentino на кожні 4 дорослих та келих просеко опівночі",
      "Дитяче меню за 40 € для дітей до 12 років (шматочок піци, паста з томатним соусом, шніцель з картоплею фрі та напої); родинні столи й дитячі стільчики у WhatsApp +39 351 912 7047"
    ],
    "source": "Офіційно підтверджене меню та прайс 2027 Carlsberg Øl Мілан (Bastioni di Porta Nuova 9, 31 грудня 2026, 20:30–03:00): сімейна вечеря з подачею, програмою Cena Cantata та DJ-сетом за ціною 75 € для дорослих (1 пляшка вина на 4 дорослих, вода, кава, просеко і сочевиця) та 40 € для дітей до 12 років із дитячим меню (шматочок піци, паста з томатним соусом, шніцель з картоплею фрі та напої). Родинні столи та стільчики через WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Відкриття дверей на Bastioni di Porta Nuova 9 та спокійне розміщення за заброньованими сімейними столами",
      "21:00 Святкова вечеря з чотирьох страв під супровід живих італійських пісень Cena Cantata",
      "00:00 Спільна зустріч Нового року, тост із просеко для дорослих і традиційне котекіно з сочевицею",
      "00:30 – 03:00 Новорічна вечірка з DJ-сетом зі збереженням вашого родинного столу на всю ніч"
    ],
    "menuTitle": "Офіційне сімейне новорічне меню 2027 · Cena Cantata та DJ (75 €)",
    "menuBev": "У дорослий тариф 75 € входять: мінеральна вода, кава, 1 пляшка Vino Nobile di Montepulciano або Vermentino di Gallura на кожні 4 дорослих і келих просеко опівночі з котекіно та сочевицею. Для дітей до 12 років є дитяче меню за 40 €.",
    "courseLabels": [
      "Закуска",
      "Перша страва",
      "Основна страва",
      "Десерт",
      "Опівнічна традиція"
    ],
    "dishes": [
      "Запечені морські гребінці по-венеційськи, картопляні крокети з шинкою Патанегра на шпажці та кошик із Парміджано з пунтареле, буратою і кантабрійськими анчоусами",
      "Ризото Карнаролі з білими грибами та тичинками шафрану",
      "Яловичий рібай на лавовому камені з соусом чимічурі та запеченою молодою картоплею",
      "Святкове тирамісу з різдвяного пандоро з краплями чорного шоколаду",
      "Традиційне італійське котекіно з сочевицею на щастя та келих просеко для тосту"
    ],
    "faqs": [
      [
        "Чому Carlsberg Øl у Мілані чудово підходить для святкування Нового року з дітьми?",
        "Просторі склепінчасті зали дають родині власний зручний стіл на весь вечір, поєднуючи спокійну сервіровану вечерю та щиру італійську живу музику без клубної тісняви."
      ],
      [
        "Скільки коштує для дорослих і дітей до 12 років і що входить у дитяче меню?",
        "Офіційно підтверджені тарифи закладу становлять 75 € для дорослих та 40 € для дітей віком до 12 років включно. У дитячий тариф входить дитяче меню: шматочок піци на закуску, паста з томатним соусом, шніцель з картоплею фрі та напої. Напишіть нам заздалегідь у WhatsApp +39 351 912 7047, і ми посадимо всю родину за один стіл та підготуємо дитячі стільчики; повідомте нам також про алергії чи харчову непереносимість."
      ],
      [
        "Що саме входить у вартість 75 € з особи?",
        "Входять столик із 20:30, чотири подачі вечері, вода, кава, 1 пляшка вина Montepulciano або Vermentino на 4 дорослих, опівнічне просеко з сочевицею, жива Cena Cantata та DJ-сет до 03:00."
      ],
      [
        "Як зручно дістатися з родиною та забронювати столик?",
        "Ресторан розташований на Bastioni di Porta Nuova 9 поруч із Piazza XXV Aprile та Corso Como, за 5 хвилин пішки від метро M2 Moscova та M2/M5 Porta Garibaldi. Бронювання у WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Розклад сімейного Нового року 2027",
    "menusHeading": "Офіційні меню: святкова вечеря для дорослих 75 € і дитяче меню 40 €",
    "conditionsHeading": "Зручності для родин, що входить у ціну та локація",
    "kidsMenuTitle": "Дитяче меню для дітей до 12 років (40 €)",
    "kidsCourseLabels": [
      "Закуска",
      "Перша страва",
      "Основна страва",
      "Напої"
    ],
    "kidsDishes": [
      "Шматочок піци",
      "Паста з томатним соусом",
      "Шніцель з картоплею фрі",
      "Напої включено"
    ],
    "kidsMenuNote": "Дитяче меню входить у тариф 40 € для дітей до 12 років. Щодо дитячих стільчиків, алергій чи харчової непереносимості пишіть нам у WhatsApp +39 351 912 7047."
  },
  "sq": {
    "nyeTitle": "Viti i Ri Familjar 2027",
    "milano": "Milano",
    "dec31": "E enjte, 31 dhjetor 2026",
    "title": "Viti i Ri 2027 për Familje te Carlsberg Øl Milano · Darkë, Cena Cantata & DJ (75 € · Fëmijët 40 €)",
    "sub": "Carlsberg Øl Milano · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Të rriturit 75 € · Fëmijët deri 12 vjeç 40 €",
    "desc": "Pritni vitin 2027 me gjithë familjen nën harqet e bollshme historike me tulla të Carlsberg Øl Milano në Bastioni di Porta Nuova 9 (zona Porta Nuova / Corso Como, 5 minuta në këmbë nga stacionet e metrosë M2 Moscova dhe M2/M5 Porta Garibaldi). Tavolina juaj mbetet e rezervuar gjatë gjithë mbrëmjes me tarifat zyrtare të verifikuara prej 75 € për të rritur dhe 40 € për fëmijët deri në 12 vjeç: darkë festive e shërbyer në tavolinë, atmosferë e gëzueshme live Cena Cantata për prindër, fëmijë dhe adoleshentë, ujë mineral, kafe, 1 shishe verë Vino Nobile di Montepulciano ose Vermentino di Gallura për çdo 4 të rritur, gotë prosecco në mesnatë, cotechino tradicional me thjerrëza dhe DJ set deri në orën 03:00. Fëmijët kanë menunë e tyre: një copë pica si antipastë, makarona me salcë domate, kotoletë e panuar me patate të skuqura dhe pije. Na shkruani në WhatsApp +39 351 912 7047 për të rregulluar tavolina familjare të rehatshme dhe karrige për fëmijë.",
    "music": "Cena Cantata italiane live e gëzueshme për prindër, fëmijë dhe të rinj · Numërimi i mesnatës & DJ Set deri në 03:00",
    "dress": "Veshje festive elegante dhe e rehatshme për të rritur dhe fëmijë",
    "priceSum": "Të rriturit 75 € · Fëmijët deri në 12 vjeç 40 € me menu për fëmijë · Darkë e shërbyer + Verë (1 shishe / 4 të rritur) + Cena Cantata familjare + DJ",
    "tierLabel": "Të rriturit · Darkë Viti të Ri për Familje & Grupe + Cena Cantata + DJ Set (nga ora 20:30)",
    "tierPrice": "75 € për të rritur",
    "tierDesc": "Tavolinë e rezervuar gjithë natën me menu të plotë me katër pjata (antipastë treshe deti dhe toke, rizoto Carnaroli me kërpudha porcini dhe shafran, ribeye viçi në gur llave me patate të reja, tiramisù me pandoro dhe pika çokollate), ujë, kafe, 1 shishe verë Montepulciano ose Vermentino për 4 të rritur, prosecco dhe thjerrëza në mesnatë, si dhe DJ set. Për fëmijët deri në 12 vjeç ka menu për fëmijë me 40 €; tavolinat familjare dhe karriget për foshnja koordinohen në WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Fëmijët deri në 12 vjeç · Menu për Fëmijë + Vend në Tavolinën Familjare (nga ora 20:30)",
    "kidsTierPrice": "40 € për fëmijë (deri 12 vjeç)",
    "kidsTierDesc": "Tarifa për fëmijët deri në moshën 12 vjeç përfshirë, me vend në tavolinën familjare gjatë gjithë mbrëmjes (20:30 – 03:00). Menuja për fëmijë: një copë pica si antipastë, makarona me salcë domate, kotoletë e panuar me patate të skuqura dhe pije. Më pas Cena Cantata live dhe mesnata me familjen. Për karrige fëmijësh, alergji ose intoleranca na shkruani në WhatsApp +39 351 912 7047.",
    "highlights": [
      "Mbrëmje mikpritëse e Vitit të Ri për familje me fëmijë dhe adoleshentë në Bastioni di Porta Nuova 9 me tavolinë gjithë natën",
      "Tarifa zyrtare të konfirmuara: 75 € për të rritur (4 pjata të shërbyera, ujë, kafe, verë 1/4, thjerrëza) dhe 40 € për fëmijët deri në 12 vjeç",
      "Përfshihet 1 shishe verë Montepulciano ose Vermentino për çdo 4 të rritur dhe gotë prosecco në ndërrimin e viteve",
      "Menu për fëmijë me 40 € deri në 12 vjeç (një copë pica, makarona me salcë domate, kotoletë e panuar me patate të skuqura dhe pije); tavolina familjare dhe karrige fëmijësh në WhatsApp +39 351 912 7047"
    ],
    "source": "Menuja dhe çmimet zyrtare të konfirmuara 2027 të Carlsberg Øl Milano (Bastioni di Porta Nuova 9, 31 dhjetor 2026, 20:30–03:00): darkë e shërbyer familjare me Cena Cantata dhe DJ set me 75 € për të rritur (1 shishe verë për 4 të rritur, ujë, kafe, prosecco dhe thjerrëza) dhe 40 € për fëmijët deri në 12 vjeç me menu për fëmijë (një copë pica, makarona me salcë domate, kotoletë e panuar me patate të skuqura dhe pije). Tavolina familjare dhe karrige fëmijësh në WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Hapja e dyerve në Bastioni di Porta Nuova 9 dhe akomodimi i qetë në tavolinat familjare të rezervuara",
      "21:00 Darka festive me katër pjata e shoqëruar nga këngët italiane live të Cena Cantata",
      "00:00 Numërimi së bashku në mesnatë, dolli me prosecco për të rriturit dhe cotechino tradicional me thjerrëza",
      "00:30 – 03:00 Festë e Vitit të Ri me DJ set duke mbajtur tavolinën tuaj familjare gjatë gjithë natës"
    ],
    "menuTitle": "Menuja Zyrtare Familjare e Vitit të Ri 2027 · Cena Cantata & DJ (75 €)",
    "menuBev": "Përfshirë në çmimin e të rriturve prej 75 €: ujë mineral, kafe, 1 shishe Vino Nobile di Montepulciano ose Vermentino di Gallura për çdo 4 të rritur dhe gotë prosecco në mesnatë me cotechino dhe thjerrëza. Për fëmijët deri në 12 vjeç ka menu për fëmijë me 40 €.",
    "courseLabels": [
      "Antipastë",
      "Pjata e Parë",
      "Pjata Kryesore",
      "Ëmbëlsirë",
      "Tradita e Mesnatës"
    ],
    "dishes": [
      "Guaska deti të gratinuara sipas mënyrës veneciane, kroketa patatesh me proshutë Patanegra në shkop dhe shportë Parmigiano me puntarelle, burrata dhe açuge të Kantabrisë",
      "Rizoto Carnaroli me kërpudha porcini dhe fije shafrani",
      "Ribeye viçi i pjekur në gur llave me salcë chimichurri dhe patate të reja furre",
      "Tiramisù festiv me pandoro dhe pika çokollate të zezë",
      "Cotechino tradicional italian me thjerrëza mbarësie dhe gotë prosecco për dolli"
    ],
    "faqs": [
      [
        "Pse Carlsberg Øl Milano është zgjedhje shumë e mirë për familjet me fëmijë natën e Vitit të Ri?",
        "Sallat e mëdha me harqe u japin familjeve rehatinë e tavolinës së tyre gjatë gjithë mbrëmjes, duke bashkuar darkën e shërbyer me muzikë live të gëzueshme për çdo moshë."
      ],
      [
        "Sa kushton për të rriturit dhe fëmijët deri në 12 vjeç, dhe çfarë përfshin menuja për fëmijë?",
        "Tarifat zyrtare të konfirmuara të lokalit janë 75 € për të rritur dhe 40 € për fëmijët deri në 12 vjeç përfshirë. Tarifa për fëmijë përfshin menunë për fëmijë: një copë pica si antipastë, makarona me salcë domate, kotoletë e panuar me patate të skuqura dhe pije. Na shkruani paraprakisht në WhatsApp +39 351 912 7047 dhe e ulim gjithë familjen në të njëjtën tavolinë e përgatisim karriget për fëmijë; na njoftoni edhe për alergji ose intoleranca."
      ],
      [
        "Çfarë përfshihet saktësisht në biletën 75 € për person?",
        "Përfshin tavolinën e rezervuar nga ora 20:30, katër pjata të shërbyera, ujë, kafe, 1 shishe verë Montepulciano ose Vermentino për 4 të rritur, prosecco dhe thjerrëza në mesnatë, Cena Cantata live dhe DJ set deri në 03:00."
      ],
      [
        "Si arrihet lehtë me familjen dhe si bëhet rezervimi?",
        "Restoranti ndodhet në Bastioni di Porta Nuova 9 pranë Piazza XXV Aprile dhe Corso Como, 5 minuta në këmbë nga metroja M2 Moscova dhe M2/M5 Porta Garibaldi. Rezervoni në WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Programi i Vitit të Ri Familjar 2027",
    "menusHeading": "Menutë Zyrtare: Darka e të Rriturve 75 € dhe Menuja për Fëmijë 40 €",
    "conditionsHeading": "Komoditeti Familjar, Përfshirjet & Vendndodhja",
    "kidsMenuTitle": "Menu për Fëmijë deri në 12 vjeç (40 €)",
    "kidsCourseLabels": [
      "Antipastë",
      "Pjata e Parë",
      "Pjata Kryesore",
      "Pije"
    ],
    "kidsDishes": [
      "Një copë pica",
      "Makarona me salcë domate",
      "Kotoletë e panuar me patate të skuqura",
      "Pijet të përfshira"
    ],
    "kidsMenuNote": "Menuja për fëmijë përfshihet në tarifën prej 40 € për fëmijët deri në 12 vjeç. Për karrige fëmijësh, alergji ose intoleranca na shkruani në WhatsApp +39 351 912 7047."
  },
  "sr": {
    "nyeTitle": "Porodični doček 2027.",
    "milano": "Milano",
    "dec31": "Četvrtak, 31. decembar 2026.",
    "title": "Porodični doček Nove godine 2027. u Carlsberg Øl Milano · Večera, Cena Cantata i DJ (75 € · Deca 40 €)",
    "sub": "Carlsberg Øl Milano · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Odrasli 75 € · Deca do 12 god. 40 €",
    "desc": "Dočekajte 2027. godinu sa celom porodicom pod prostranim istorijskim svodovima od opeke restorana Carlsberg Øl Milano na adresi Bastioni di Porta Nuova 9 (četvrt Porta Nuova / Corso Como, 5 minuta hoda od stanica metroa M2 Moscova i M2/M5 Porta Garibaldi). Vaš sto ostaje rezervisan tokom cele večeri po zvanično potvrđenim cenama od 75 € za odrasle i 40 € za decu uzrasta do 12 godina: poslužena svečana večera, vesela italijanska muzika uživo Cena Cantata prilagođena roditeljima, deci i tinejdžerima, mineralna voda, kafa, 1 flaša vina Vino Nobile di Montepulciano ili Vermentino di Gallura na svake 4 odrasle osobe, ponoćni prosecco, tradicionalni cotechino sa sočivom i DJ set do 03:00. Deca imaju svoj meni: parče pice za predjelo, pasta sa paradajz sosom, pohovana šnicla sa pomfritom i piće. Pišite nam na WhatsApp +39 351 912 7047 za udobne porodične stolove i stolice za bebe.",
    "music": "Vesela italijanska Cena Cantata uživo za roditelje, decu i tinejdžere · Ponoćno odbrojavanje i DJ set do 03:00",
    "dress": "Elegantno i udobno novogodišnje odevanje za odrasle i decu",
    "priceSum": "Odrasli 75 € · Deca do 12 god. 40 € sa dečjim menijem · Poslužena večera + Vino (1 flaša / 4 odraslih) + Porodična Cena Cantata + DJ",
    "tierLabel": "Odrasli · Porodična poslužena novogodišnja večera + Cena Cantata + DJ set (od 20:30)",
    "tierPrice": "75 € po odrasloj osobi",
    "tierDesc": "Rezervisan sto celu noć uz posluženi meni u četiri sleda (trostruko predjelo mora i kopna, Carnaroli rižoto sa vrganjima i šafranom, goveđi ribeye sa vulkanskog kamena sa mladim krompirom, praznični pandoro tiramisù sa komadićima čokolade), vodu, kafu, 1 flašu vina Montepulciano ili Vermentino na 4 odrasle osobe, ponoćni prosecco i sočivo sa cotechino kobasicom, kao i DJ set. Za decu do 12 godina tu je dečji meni od 40 €; porodični stolovi i dečje stolice dogovaraju se preko WhatsAppa +39 351 912 7047.",
    "kidsTierLabel": "Deca do 12 godina · Dečji meni + mesto za porodičnim stolom (od 20:30)",
    "kidsTierPrice": "40 € po detetu (do 12 god.)",
    "kidsTierDesc": "Cena za decu uzrasta do zaključno 12 godina, uz mesto za porodičnim stolom cele večeri (20:30 – 03:00). Dečji meni: parče pice za predjelo, pasta sa paradajz sosom, pohovana šnicla sa pomfritom i piće. Zatim Cena Cantata uživo i ponoć sa porodicom. Za hranilice, alergije ili intolerancije pišite nam na WhatsApp +39 351 912 7047.",
    "highlights": [
      "Topao i opušten doček Nove godine za porodice sa decom i tinejdžerima na Bastioni di Porta Nuova 9 uz sopstveni sto celu noć",
      "Zvanično potvrđene cene: 75 € za odrasle (4 poslužena jela, voda, kafa, vino 1/4, ponoćno sočivo) i 40 € za decu do 12 godina",
      "Uključena 1 flaša vina Montepulciano ili Vermentino na svake 4 odrasle osobe i čaša prosecca u ponoć",
      "Dečji meni od 40 € za decu do 12 godina (parče pice, pasta sa paradajz sosom, pohovana šnicla sa pomfritom i piće); porodični stolovi i hranilice na WhatsAppu +39 351 912 7047"
    ],
    "source": "Zvanično potvrđen meni i cenovnik za 2027. restorana Carlsberg Øl Milano (Bastioni di Porta Nuova 9, 31. decembar 2026., 20:30–03:00): porodična poslužena večera uz Cena Cantata i DJ set po ceni od 75 € za odrasle (1 flaša vina na 4 odrasle osobe, voda, kafa, prosecco i sočivo) i 40 € za decu do 12 godina sa dečjim menijem (parče pice, pasta sa paradajz sosom, pohovana šnicla sa pomfritom i piće). Porodični stolovi i hranilice putem WhatsAppa +39 351 912 7047.",
    "steps": [
      "20:30 Otvaranje vrata na Bastioni di Porta Nuova 9 i udoban smeštaj za rezervisane porodične stolove",
      "21:00 Svečana poslužena večera u četiri sleda uz radosne italijanske pesme uživo Cena Cantata",
      "00:00 Zajedničko porodično odbrojavanje u ponoć, zdravica proseccom za odrasle i tradicionalni cotechino sa sočivom",
      "00:30 – 03:00 Novogodišnja žurka uz DJ set dok vaš porodični sto ostaje na raspolaganju cele noći"
    ],
    "menuTitle": "Zvanični porodični novogodišnji meni 2027. · Cena Cantata i DJ (75 €)",
    "menuBev": "U cenu za odrasle od 75 € uključeno je: mineralna voda, kafa, 1 flaša vina Vino Nobile di Montepulciano ili Vermentino di Gallura na svake 4 odrasle osobe i čaša prosecca u ponoć uz cotechino i sočivo. Za decu do 12 godina tu je dečji meni od 40 €.",
    "courseLabels": [
      "Predjelo",
      "Prvo jelo",
      "Glavno jelo",
      "Desert",
      "Ponoćna tradicija"
    ],
    "dishes": [
      "Gratinirane jakobove kapice na venecijanski način, kroketi od krompira sa šunkom Patanegra na štapiću i korpica od parmezana sa cikorijom puntarelle, buratom i kantabrijskim inćunima",
      "Carnaroli rižoto sa vrganjima i nitima pravog šafrana",
      "Goveđi ribeye pečen na vulkanskom kamenu sa sosom chimichurri i pečenim mladim krompirom",
      "Praznični tiramisù sa božićnim kolačem pandoro i kapljicama crne čokolade",
      "Tradicionalni novogodišnji cotechino sa sočivom za sreću i čašom prosecca za zdravicu"
    ],
    "faqs": [
      [
        "Zašto je Carlsberg Øl Milano odličan izbor za porodice sa decom u novogodišnjoj noći?",
        "Prostrane sale pod svodovima obezbeđuju porodici sopstveni udoban sto tokom cele večeri, spajajući mirnu posluženu večeru i veselu italijansku živu muziku za sve generacije."
      ],
      [
        "Koliko košta za odrasle i decu do 12 godina i šta sadrži dečji meni?",
        "Zvanično potvrđene cene restorana iznose 75 € za odrasle i 40 € za decu uzrasta do zaključno 12 godina. Cena za decu obuhvata dečji meni: parče pice za predjelo, pasta sa paradajz sosom, pohovana šnicla sa pomfritom i piće. Pišite nam unapred na WhatsApp +39 351 912 7047 i smestićemo celu porodicu za isti sto i pripremiti hranilice; javite nam i za eventualne alergije ili intolerancije."
      ],
      [
        "Šta tačno obuhvata karta od 75 € po osobi?",
        "Obuhvata rezervisan sto od 20:30, četiri poslužena jela, vodu, kafu, 1 flašu vina Montepulciano ili Vermentino na 4 odrasle osobe, ponoćni prosecco i sočivo, živu Cena Cantata i DJ set do 03:00."
      ],
      [
        "Kako lako stići sa porodicom i rezervisati sto?",
        "Restoran se nalazi na adresi Bastioni di Porta Nuova 9 pored Piazza XXV Aprile i Corso Como, 5 minuta hoda od metroa M2 Moscova i M2/M5 Porta Garibaldi. Rezervacije na WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Raspored porodičnog dočeka 2027.",
    "menusHeading": "Zvanični meniji: novogodišnja večera za odrasle 75 € i dečji meni 40 €",
    "conditionsHeading": "Pogodnosti za porodice, šta je uključeno i lokacija",
    "kidsMenuTitle": "Dečji meni do 12 godina (40 €)",
    "kidsCourseLabels": [
      "Predjelo",
      "Prvo jelo",
      "Glavno jelo",
      "Piće"
    ],
    "kidsDishes": [
      "Parče pice",
      "Pasta sa paradajz sosom",
      "Pohovana šnicla sa pomfritom",
      "Piće uključeno"
    ],
    "kidsMenuNote": "Dečji meni je uključen u cenu od 40 € za decu do 12 godina. Za hranilice, alergije ili intolerancije pišite nam na WhatsApp +39 351 912 7047."
  },
  "bs": {
    "nyeTitle": "Porodični doček 2027.",
    "milano": "Milano",
    "dec31": "Četvrtak, 31. decembar 2026.",
    "title": "Porodični doček Nove godine 2027. u Carlsberg Øl Milano · Večera, Cena Cantata i DJ (75 € · Djeca 40 €)",
    "sub": "Carlsberg Øl Milano · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Odrasli 75 € · Djeca do 12 god. 40 €",
    "desc": "Dočekajte 2027. godinu sa cijelom porodicom pod prostranim historijskim svodovima od cigle restorana Carlsberg Øl Milano na adresi Bastioni di Porta Nuova 9 (četvrt Porta Nuova / Corso Como, 5 minuta pješice od stanica metroa M2 Moscova i M2/M5 Porta Garibaldi). Vaš sto ostaje rezervisan cijelu večer po zvanično potvrđenim cijenama od 75 € za odrasle i 40 € za djecu uzrasta do 12 godina: svečana poslužena večera, vesela italijanska muzika uživo Cena Cantata prilagođena roditeljima, djeci i tinejdžerima, mineralna voda, kafa, 1 flaša vina Vino Nobile di Montepulciano ili Vermentino di Gallura na svake 4 odrasle osobe, ponoćni prosecco, tradicionalni cotechino sa lećom i DJ set do 03:00. Djeca imaju svoj jelovnik: komad pice za predjelo, tjestenina sa paradajz sosom, pohovana šnicla sa pomfritom i piće. Pišite nam na WhatsApp +39 351 912 7047 za udobne porodične stolove i dječije hranilice.",
    "music": "Vesela italijanska Cena Cantata uživo za roditelje, djecu i tinejdžere · Ponoćno odbrojavanje i DJ set do 03:00",
    "dress": "Svečano i udobno novogodišnje odijevanje za odrasle i djecu",
    "priceSum": "Odrasli 75 € · Djeca do 12 god. 40 € sa dječijim jelovnikom · Poslužena večera + Vino (1 flaša / 4 odraslih) + Porodična Cena Cantata + DJ",
    "tierLabel": "Odrasli · Porodična poslužena novogodišnja večera + Cena Cantata + DJ set (od 20:30)",
    "tierPrice": "75 € po odrasloj osobi",
    "tierDesc": "Rezervisan sto cijelu noć uz posluženi jelovnik u četiri slijeda (trostruko predjelo mora i kopna, Carnaroli rižoto sa vrganjima i šafranom, juneći ribeye sa vulkanskog kamena sa mladim krompirom, praznični pandoro tiramisù sa kapljicama čokolade), vodu, kafu, 1 flašu vina Montepulciano ili Vermentino na 4 odrasle osobe, ponoćni prosecco i leću uz cotechino te DJ set. Za djecu do 12 godina tu je dječiji jelovnik od 40 €; porodični stolovi i hranilice dogovaraju se putem WhatsAppa +39 351 912 7047.",
    "kidsTierLabel": "Djeca do 12 godina · Dječiji jelovnik + mjesto za porodičnim stolom (od 20:30)",
    "kidsTierPrice": "40 € po djetetu (do 12 god.)",
    "kidsTierDesc": "Cijena za djecu uzrasta do zaključno 12 godina, uz mjesto za porodičnim stolom cijelu večer (20:30 – 03:00). Dječiji jelovnik: komad pice za predjelo, tjestenina sa paradajz sosom, pohovana šnicla sa pomfritom i piće. Zatim Cena Cantata uživo i ponoć s porodicom. Za hranilice, alergije ili intolerancije pišite nam na WhatsApp +39 351 912 7047.",
    "highlights": [
      "Ugodan i topao doček Nove godine za porodice sa djecom i tinejdžerima na Bastioni di Porta Nuova 9 uz vlastiti sto cijelu noć",
      "Zvanično potvrđene cijene: 75 € za odrasle (4 poslužena slijeda, voda, kafa, vino 1/4, ponoćna leća) i 40 € za djecu do 12 godina",
      "Uključena 1 flaša vina Montepulciano ili Vermentino na svake 4 odrasle osobe i čaša prosecca u ponoć",
      "Dječiji jelovnik od 40 € za djecu do 12 godina (komad pice, tjestenina sa paradajz sosom, pohovana šnicla sa pomfritom i piće); porodični stolovi i dječije stolice na WhatsAppu +39 351 912 7047"
    ],
    "source": "Zvanično potvrđeni jelovnik i cjenovnik za 2027. restorana Carlsberg Øl Milano (Bastioni di Porta Nuova 9, 31. decembar 2026., 20:30–03:00): porodična poslužena večera uz Cena Cantata i DJ set po cijeni od 75 € za odrasle (1 flaša vina na 4 odrasle osobe, voda, kafa, prosecco i leća) i 40 € za djecu do 12 godina sa dječijim jelovnikom (komad pice, tjestenina sa paradajz sosom, pohovana šnicla sa pomfritom i piće). Porodični stolovi i hranilice putem WhatsAppa +39 351 912 7047.",
    "steps": [
      "20:30 Otvaranje vrata na Bastioni di Porta Nuova 9 i udoban smještaj za rezervisane porodične stolove",
      "21:00 Svečana poslužena večera u četiri slijeda uz vesele italijanske pjesme uživo Cena Cantata",
      "00:00 Zajedničko porodično odbrojavanje u ponoć, zdravica proseccom za odrasle i tradicionalni cotechino sa lećom",
      "00:30 – 03:00 Novogodišnje slavlje uz DJ set dok vaš porodični sto ostaje rezervisan cijelu večer"
    ],
    "menuTitle": "Zvanični porodični novogodišnji jelovnik 2027. · Cena Cantata i DJ (75 €)",
    "menuBev": "U cijenu za odrasle od 75 € uključeno je: mineralna voda, kafa, 1 flaša vina Vino Nobile di Montepulciano ili Vermentino di Gallura na svake 4 odrasle osobe i čaša prosecca u ponoć uz cotechino i leću. Za djecu do 12 godina tu je dječiji jelovnik od 40 €.",
    "courseLabels": [
      "Predjelo",
      "Prvo jelo",
      "Glavno jelo",
      "Desert",
      "Ponoćna tradicija"
    ],
    "dishes": [
      "Gratinirane jakobove kapice na venecijanski način, kroketi od krompira sa pršutom Patanegra na štapiću i korpica od Parmigiana sa cikorijom puntarelle, burratom i kantabrijskim inćunima",
      "Carnaroli rižoto sa vrganjima i nitima pravog šafrana",
      "Juneći ribeye pečen na vulkanskom kamenu uz sos chimichurri i pečeni mladi krompir",
      "Praznični tiramisù od pandora sa kapljicama tamne čokolade",
      "Tradicionalni novogodišnji cotechino sa lećom za sreću i čašom prosecca za zdravicu"
    ],
    "faqs": [
      [
        "Zašto je Carlsberg Øl Milano odličan izbor za porodice sa djecom u novogodišnjoj noći?",
        "Prostrane dvorane sa svodovima omogućavaju porodici vlastiti udoban sto tokom cijele večeri, spajajući mirnu posluženu večeru i veselu italijansku muziku uživo bez klupske gužve."
      ],
      [
        "Koliko košta za odrasle i djecu do 12 godina i šta sadrži dječiji jelovnik?",
        "Zvanično potvrđene cijene restorana iznose 75 € za odrasle i 40 € za djecu uzrasta do zaključno 12 godina. Cijena za djecu obuhvata dječiji jelovnik: komad pice za predjelo, tjestenina sa paradajz sosom, pohovana šnicla sa pomfritom i piće. Javite nam se unaprijed na WhatsApp +39 351 912 7047 i smjestit ćemo cijelu porodicu za isti sto i pripremiti hranilice; javite nam i eventualne alergije ili intolerancije."
      ],
      [
        "Šta je sve uključeno u cijenu od 75 € po osobi?",
        "Uključeni su rezervisan sto od 20:30, četiri poslužena slijeda, voda, kafa, 1 flaša vina Montepulciano ili Vermentino na 4 odrasle osobe, ponoćni prosecco i leća, živa Cena Cantata i DJ set do 03:00."
      ],
      [
        "Kako jednostavno doći sa porodicom i rezervisati sto?",
        "Restoran se nalazi na Bastioni di Porta Nuova 9 pored Piazza XXV Aprile i Corso Como, 5 minuta pješice od metroa M2 Moscova i M2/M5 Porta Garibaldi. Rezervacije na WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Raspored porodičnog dočeka 2027.",
    "menusHeading": "Zvanični jelovnici: novogodišnja večera za odrasle 75 € i dječiji jelovnik 40 €",
    "conditionsHeading": "Pogodnosti za porodice, šta je uključeno i lokacija",
    "kidsMenuTitle": "Dječiji jelovnik do 12 godina (40 €)",
    "kidsCourseLabels": [
      "Predjelo",
      "Prvo jelo",
      "Glavno jelo",
      "Piće"
    ],
    "kidsDishes": [
      "Komad pice",
      "Tjestenina sa paradajz sosom",
      "Pohovana šnicla sa pomfritom",
      "Piće uključeno"
    ],
    "kidsMenuNote": "Dječiji jelovnik je uključen u cijenu od 40 € za djecu do 12 godina. Za hranilice, alergije ili intolerancije pišite nam na WhatsApp +39 351 912 7047."
  },
  "mk": {
    "nyeTitle": "Семејна Нова година 2027",
    "milano": "Милано",
    "dec31": "Четврток, 31 декември 2026 г.",
    "title": "Семејна Нова година 2027 во Carlsberg Øl Милано · Вечера, Cena Cantata и DJ (75 € · Деца 40 €)",
    "sub": "Carlsberg Øl Милано · Bastioni di Porta Nuova 9 (Porta Nuova / Corso Como), 20121 Milano · 20:30 – 03:00 · Возрасни 75 € · Деца до 12 год. 40 €",
    "desc": "Дочекајте ја 2027 година со целото семејство под пространите историски сводови од тула на ресторанот Carlsberg Øl Милано на Bastioni di Porta Nuova 9 (кварт Porta Nuova / Corso Como, на 5 минути пеш од метро-станиците M2 Moscova и M2/M5 Porta Garibaldi). Вашата маса останува резервирана цела вечер по официјално потврдени цени од 75 € за возрасни и 40 € за деца до 12 години вклучително: свечена сервирана вечера, весела италијанска музика во живо Cena Cantata за родители, деца и тинејџери, минерална вода, кафе, 1 шише вино Vino Nobile di Montepulciano или Vermentino di Gallura на секои 4 возрасни, полноќно просеко, традиционално котекино со леќа и DJ сет до 03:00 ч. Децата имаат свое мени: парче пица како предјадење, паста со доматен сос, похован шницел со помфрит и пијалаци. Пишете ни на WhatsApp +39 351 912 7047 за удобни семејни маси и детски столчиња.",
    "music": "Весела италијанска Cena Cantata во живо за родители, деца и млади · Полноќно одбројување и DJ сет до 03:00",
    "dress": "Елегантна и удобна празнична облека за возрасни и деца",
    "priceSum": "Возрасни 75 € · Деца до 12 год. 40 € со детско мени · Сервирана вечера + Вино (1 шише / 4 возрасни) + Семејна Cena Cantata + DJ",
    "tierLabel": "Возрасни · Семејна сервирана новогодишна вечера + Cena Cantata + DJ сет (од 20:30)",
    "tierPrice": "75 € за возрасен",
    "tierDesc": "Резервирана маса цела ноќ со сервирано мени во четири следа (тројно предјадење од море и копно, рижото Карнароли со вргањ и шафран, говедски рибај од вулкански камен со млади компирчиња, празнично пандоро тирамису со чоколадни капки), вода, кафе, 1 шише вино Montepulciano или Vermentino на 4 возрасни, полноќно просеко со леќа и DJ сет. За деца до 12 години има детско мени од 40 €; семејни маси и столчиња за бебиња преку WhatsApp +39 351 912 7047.",
    "kidsTierLabel": "Деца до 12 години · Детско мени + место на семејната маса (од 20:30)",
    "kidsTierPrice": "40 € за дете (до 12 год.)",
    "kidsTierDesc": "Цена за деца до 12-годишна возраст вклучително, со место на семејната маса цела вечер (20:30 – 03:00). Детско мени: парче пица како предјадење, паста со доматен сос, похован шницел со помфрит и пијалаци. Потоа Cena Cantata во живо и полноќ со семејството. За детски столчиња, алергии или нетолеранција на храна пишете ни на WhatsApp +39 351 912 7047.",
    "highlights": [
      "Топол и удобен новогодишен дочек за семејства со деца и тинејџери на Bastioni di Porta Nuova 9 со сопствена маса цела вечер",
      "Потврдени официјални цени: 75 € за возрасни (4 сервирани јадења, вода, кафе, вино 1/4 и полноќна леќа) и 40 € за деца до 12 години",
      "Вклучено 1 шише вино Montepulciano или Vermentino на секои 4 возрасни и чаша просеко на полноќ",
      "Детско мени од 40 € за деца до 12 години (парче пица, паста со доматен сос, похован шницел со помфрит и пијалаци); семејни маси и детски столчиња на WhatsApp +39 351 912 7047"
    ],
    "source": "Официјално потврдено мени и ценовник за 2027 на Carlsberg Øl Милано (Bastioni di Porta Nuova 9, 31 декември 2026, 20:30–03:00): семејна сервирана вечера со Cena Cantata и DJ сет по цена од 75 € за возрасни (1 шише вино на 4 возрасни, вода, кафе, просеко и леќа) и 40 € за деца до 12 години со детско мени (парче пица, паста со доматен сос, похован шницел со помфрит и пијалаци). Семејни маси и детски столчиња на WhatsApp +39 351 912 7047.",
    "steps": [
      "20:30 Отворање на вратите на Bastioni di Porta Nuova 9 и удобно сместување на резервираните семејни маси",
      "21:00 Свечена сервирана вечера во четири следа со весели италијански песни во живо Cena Cantata",
      "00:00 Заедничко семејно одбројување на полноќ, здравица со просеко за возрасните и традиционално котекино со леќа",
      "00:30 – 03:00 Новогодишна забава со DJ сет додека вашата семејна маса останува слободна за вас цела ноќ"
    ],
    "menuTitle": "Официјално семејно новогодишно мени 2027 · Cena Cantata и DJ (75 €)",
    "menuBev": "Во цената за возрасни од 75 € се вклучени: минерална вода, кафе, 1 шише вино Vino Nobile di Montepulciano или Vermentino di Gallura на секои 4 возрасни и чаша просеко на полноќ со котекино и леќа. За деца до 12 години има детско мени од 40 €.",
    "courseLabels": [
      "Предјадење",
      "Прво јадење",
      "Главно јадење",
      "Десерт",
      "Полноќна традиција"
    ],
    "dishes": [
      "Гратинирани школки Сен Жак на венецијански начин, крокети од компир со пршута Патанегра на стапче и кошничка од Пармиџано со цикорија пунтареле, бурата и кантабриски инчуни",
      "Рижото Карнароли со вргањ и вистински нишки шафран",
      "Говедски рибај печен на вулкански камен со чимичури сос и печени млади компирчиња",
      "Празнично тирамису од пандоро со капки темно чоколадо",
      "Традиционално италијанско котекино со новогодишна леќа за бериќет и чаша просеко за здравица"
    ],
    "faqs": [
      [
        "Зошто Carlsberg Øl Милано е одличен избор за семејства со деца за Нова година?",
        "Пространите сводести сали му овозможуваат на семејството своја удобна маса во текот на целата вечер, спојувајќи мирна сервирана вечера и весела италијанска музика во живо за сите генерации."
      ],
      [
        "Колку чини за возрасни и деца до 12 години и што има во детското мени?",
        "Официјално потврдените цени на ресторанот изнесуваат 75 € за возрасни и 40 € за деца до 12-годишна возраст вклучително. Цената за деца го вклучува детското мени: парче пица како предјадење, паста со доматен сос, похован шницел со помфрит и пијалаци. Пишете ни однапред на WhatsApp +39 351 912 7047 и ќе го сместиме целото семејство на иста маса и ќе подготвиме детски столчиња; известете нè и за евентуални алергии или нетолеранција на храна."
      ],
      [
        "Што точно е вклучено во цената од 75 € по лице?",
        "Вклучена е резервирана маса од 20:30, четири сервирани јадења, вода, кафе, 1 шише вино Montepulciano или Vermentino на 4 возрасни, полноќно просеко и леќа, жива Cena Cantata и DJ сет до 03:00."
      ],
      [
        "Како лесно да се стигне со семејството и како се резервира маса?",
        "Ресторанот се наоѓа на Bastioni di Porta Nuova 9 веднаш до Piazza XXV Aprile и Corso Como, на 5 минути пеш од метро M2 Moscova и M2/M5 Porta Garibaldi. Резервации на WhatsApp +39 351 912 7047."
      ]
    ],
    "scheduleHeading": "Програма за Семејна Нова година 2027",
    "menusHeading": "Официјални менија: новогодишна вечера за возрасни 75 € и детско мени 40 €",
    "conditionsHeading": "Погодности за семејства, што е вклучено и локација",
    "kidsMenuTitle": "Детско мени до 12 години (40 €)",
    "kidsCourseLabels": [
      "Предјадење",
      "Прво јадење",
      "Главно јадење",
      "Пијалаци"
    ],
    "kidsDishes": [
      "Парче пица",
      "Паста со доматен сос",
      "Похован шницел со помфрит",
      "Пијалаци вклучени"
    ],
    "kidsMenuNote": "Детското мени е вклучено во цената од 40 € за деца до 12 години. За детски столчиња, алергии или нетолеранција на храна пишете ни на WhatsApp +39 351 912 7047."
  }
};

export function getCarlsbergOlNyeContent(locale: string): CapodannoLocalizedEventContent {
  const code = (locale in CARLSBERG_35 ? locale : 'en') as LocaleCode;
  const p = CARLSBERG_35[code];
  const tiers: CapodannoEventTier[] = [
    { label: p.tierLabel, price: p.tierPrice, details: p.tierDesc },
    { label: p.kidsTierLabel, price: p.kidsTierPrice, details: p.kidsTierDesc },
  ];
  const schedule: CapodannoScheduleStep[] = ['20:30', '21:00', '00:00', '00:30 – 03:00'].map((time, idx) => ({
    time,
    label: p.steps[idx].replace(/^\d{2}[:h]\d{2}(?:\s*[–-]\s*\d{2}[:h]\d{2})?\s*/, ''),
  }));
  const menus: CapodannoMenuCard[] = [
    {
      id: 'carlsberg-ol-cenone-75',
      title: p.menuTitle,
      price: p.tierPrice,
      subtitle: `${CARLSBERG_ADDR} · ${p.dec31}`,
      courses: p.courseLabels.map((course, idx) => ({ course, dish: p.dishes[idx] })),
      beverages: p.menuBev,
      imageSrc: CARLSBERG_MENU_IMG,
      imageAlt: p.menuTitle,
    },
    {
      id: 'carlsberg-ol-menu-bambini-40',
      title: p.kidsMenuTitle,
      price: p.kidsTierPrice,
      subtitle: `${CARLSBERG_ADDR} · ${p.dec31}`,
      courses: p.kidsCourseLabels.map((course, idx) => ({ course, dish: p.kidsDishes[idx] })),
      beverages: p.kidsMenuNote,
    },
  ];
  return {
    title: p.title,
    subtitle: p.sub,
    description: p.desc,
    musicAndFormat: p.music,
    dressCode: p.dress,
    priceSummary: p.priceSum,
    tiers,
    highlights: p.highlights,
    sourceBasis: p.source,
    scheduleHeading: p.scheduleHeading,
    schedule,
    menusHeading: p.menusHeading,
    menus,
    conditionsHeading: p.conditionsHeading,
    conditions: p.highlights,
    offerPricesEur: [75, 40],
    customFaqs: p.faqs.map(([q, a]) => ({ q, a })),
  };
}
