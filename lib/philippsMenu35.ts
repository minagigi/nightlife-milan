import type { LocaleCode } from '@/lib/i18n/localeRegistry';

export interface PhilippsMenuUiPack {
  tocLabel: string;
  eyebrow: string;
  heading: string;
  lead: string;
  coverRestLabel: string;
  coverShowLabel: string;
  waterLabel: string;
  enhancementsLabel: string;
  enhancementsValue: string;
  sheetsHeading: string;
  sheetsSub: string;
  bookDinnerCta: string;
  bookNyeCta: string;
}

export interface PhilippsMenuItem {
  name: string;
  price: string;
  descIt: string;
  descEn: string;
}

export interface PhilippsMenuSection {
  id: string;
  titleIt: string;
  titleEn: string;
  noteIt: string;
  noteEn: string;
  items: readonly PhilippsMenuItem[];
}

export const PHILIPPS_MENU_SHEET_IMAGES_4X5: readonly [string, string] = [
  '/images/venues/philipps-milano/philipps-menu-autunno-inverno-2026-p1.webp',
  '/images/venues/philipps-milano/philipps-menu-autunno-inverno-2026-p2.webp',
] as const;

export const PHILIPPS_MENU_SECTIONS_2026: readonly PhilippsMenuSection[] = [
  {
    "id": "special-show",
    "titleIt": "PHILIPP'S SPECIAL SHOW",
    "titleEn": "PHILIPP'S SPECIAL SHOW",
    "noteIt": "Portate scenografiche servite con rituale al tavolo",
    "noteEn": "Theatrical signature creations served tableside",
    "items": [
      {
        "name": "50gr. Philipp's Golden Crunch",
        "price": "250 €",
        "descIt": "Patate croccanti con sale rosa dell'Himalaya, caviale e scaglie di oro 24K",
        "descEn": "Crispy potatoes with Himalaya pink salt, caviar and 24K gold flakes"
      },
      {
        "name": "24K Tomahawk Extreme (per 2 persone)",
        "price": "600 €",
        "descIt": "Tomahawk di Wagyu con oro 24K, patate alla brace, funghi shiitake di Yamagata e spinaci",
        "descEn": "Wagyu Tomahawk with 24K gold, grilled potatoes, Yamagata shiitake mushrooms and spinach (for 2 guests)"
      },
      {
        "name": "The Pizza · Maddly In Love",
        "price": "1.400 €",
        "descIt": "Dom Pérignon 2015, Wagyu e tartufo",
        "descEn": "Dom Pérignon 2015, Wagyu and truffle"
      },
      {
        "name": "Samurai Katana Special · Imperial Shrimp Roll",
        "price": "210 €",
        "descIt": "Roll di gamberi con oro 24K",
        "descEn": "Shrimp roll finished with 24K gold"
      },
      {
        "name": "Sushi Station · Sukaru Ba Tokyo Drift Show",
        "price": "600 €",
        "descIt": "Mix scenografico di sashimi, nigiri e special rolls",
        "descEn": "Showpiece selection of sashimi, nigiri and special rolls"
      }
    ]
  },
  {
    "id": "to-share",
    "titleIt": "DA CONDIVIDERE",
    "titleEn": "TO SHARE",
    "noteIt": "Crudi di mare, Wagyu e sfizi d'autore al centro tavola",
    "noteEn": "Raw seafood plateau, Wagyu signatures and luxury bites to share",
    "items": [
      {
        "name": "Plateau Royal",
        "price": "240 €",
        "descIt": "Crostacei, molluschi, carpacci e salse in abbinamento (anche singoli con gratinatura: Ostriche Amélie 12€ al pz · Gambero rosso di Mazara 15€ al pz · Scampi 15€ al pz)",
        "descEn": "Crustaceans, molluscs, carpacci and pairing sauces (single gratin options: Amélie oysters €12/pc · Mazara red prawn €15/pc · Langoustine €15/pc)"
      },
      {
        "name": "Black Angus On Fire",
        "price": "24 €",
        "descIt": "Arrosticini di Black Angus",
        "descEn": "Chargrilled Black Angus skewers"
      },
      {
        "name": "Imperial Lobster Roll",
        "price": "25 € / pz",
        "descIt": "Pane al burro tostato con astice, maionese, erba cipollina e caviale italiano",
        "descEn": "Toasted buttered brioche roll with lobster, mayonnaise, chives and Italian caviar (per piece)"
      },
      {
        "name": "Pink Crunchy Prawns",
        "price": "40 €",
        "descIt": "Mazzancolle in tempura, salsa rosa al Cognac, cuore di lattuga e polveri di crostacei",
        "descEn": "Tempura king prawns, Cognac-infused cocktail sauce, lettuce heart and crustacean dust"
      },
      {
        "name": "Wagyu Brisaola Deluxe",
        "price": "60 €",
        "descIt": "Bresaola di Wagyu con tartufo nero",
        "descEn": "Cured Wagyu bresaola with black truffle"
      },
      {
        "name": "Wagyu Sandwich BBQ",
        "price": "25 € / pz",
        "descIt": "Pane al burro tostato con Wagyu sfilacciato e maionese al barbecue",
        "descEn": "Toasted buttered bread with shredded Wagyu and BBQ mayonnaise (per piece)"
      }
    ]
  },
  {
    "id": "appetizer",
    "titleIt": "ANTIPASTI",
    "titleEn": "APPETIZER",
    "noteIt": "Classici contemporanei di terra e di mare",
    "noteEn": "Contemporary land and sea starters",
    "items": [
      {
        "name": "Philipp's Tartare",
        "price": "34 €",
        "descIt": "Tartare di manzo, chips di riso soffiato",
        "descEn": "Hand-cut beef tartare with puffed rice chips"
      },
      {
        "name": "Emerald Crystal Avocado",
        "price": "20 €",
        "descIt": "Avocado, tuorlo e lime",
        "descEn": "Avocado, egg yolk and fresh lime"
      },
      {
        "name": "Vitello Tonnato Deluxe",
        "price": "44 €",
        "descIt": "Filetto di vitello, ventresca di tonno sott'olio, salsa tonnata e capperi di Salina",
        "descEn": "Veal fillet, olive-oil tuna belly, tonnato sauce and Salina capers"
      },
      {
        "name": "Autumn Scallop",
        "price": "35 €",
        "descIt": "Capesante scottate, crema di porcini, funghi pioppini saltati e beurre blanc",
        "descEn": "Seared scallops, porcini cream, sautéed pioppini mushrooms and beurre blanc"
      },
      {
        "name": "Ocean Ceviche",
        "price": "33 €",
        "descIt": "Tartare di branzino e ombrina, latte di cocco, estratto di sedano e lamelle di bottarga",
        "descEn": "Sea bass and croaker tartare, coconut milk, celery extract and thin slices of bottarga"
      }
    ]
  },
  {
    "id": "first-courses",
    "titleIt": "PRIMI PIATTI",
    "titleEn": "FIRST COURSES",
    "noteIt": "Risotti, paste fresche all'uovo e fregola all'astice",
    "noteEn": "Signature risotto, handmade pasta and lobster fregola",
    "items": [
      {
        "name": "Risotto 24K",
        "price": "40 €",
        "descIt": "Risotto allo zafferano italiano e oro 24K",
        "descEn": "Italian saffron risotto finished with 24K gold"
      },
      {
        "name": "Red Mazara",
        "price": "45 €",
        "descIt": "Tagliolini all'uovo, tartare di gambero rosso, stracciatella, limone candito e timo al limone",
        "descEn": "Egg tagliolini, Mazara red shrimp tartare, stracciatella, candied lemon and lemon thyme"
      },
      {
        "name": "Armonia Tricolore",
        "price": "28 €",
        "descIt": "Spaghetti con pomodoro fresco bio, burrata e basilico",
        "descEn": "Spaghetti with organic fresh tomato, burrata cheese and basil"
      },
      {
        "name": "Autunno Sublime",
        "price": "38 €",
        "descIt": "Gnocchi piastrati, crema di zucca, castagne, parmigiano e ragù di croquillage",
        "descEn": "Pan-seared gnocchi with pumpkin cream, chestnuts, Parmesan and shellfish ragù"
      },
      {
        "name": "Wagyu Ravioli Essence",
        "price": "48 €",
        "descIt": "Ravioli di Wagyu, latte di parmigiano e tartufo",
        "descEn": "Wagyu beef ravioli with Parmesan cream and truffle"
      },
      {
        "name": "Paella Porto Cervo",
        "price": "48 €",
        "descIt": "Paella di fregola con astice e basilico fresco",
        "descEn": "Sardinian fregola paella with lobster and fresh basil"
      }
    ]
  },
  {
    "id": "from-the-sea",
    "titleIt": "DAL MARE",
    "titleEn": "FROM THE SEA",
    "noteIt": "Grandi secondi di pesce d'alta cucina",
    "noteEn": "Haute-cuisine seafood main courses",
    "items": [
      {
        "name": "Amatriciana Monkfish (consigliato min. 2 persone)",
        "price": "140 €",
        "descIt": "Wellington di rana pescatrice all'Amatriciana (consigliato per minimo 2 ospiti)",
        "descEn": "Monkfish Wellington, Amatriciana-style (recommended for min. 2 guests)"
      },
      {
        "name": "Black Pearl",
        "price": "52 €",
        "descIt": "Black cod marinato al miso, pak choi glassato e salsa Champagne",
        "descEn": "Miso-marinated black cod, glazed pak choi and Champagne sauce"
      },
      {
        "name": "Seabass Signature",
        "price": "55 €",
        "descIt": "Trancio di branzino alla plancia, salsa alla mugnaia, ketchup di carota e radicchio glassato",
        "descEn": "Grilled seabass fillet with mugnaia sauce, carrot ketchup and glazed radicchio"
      }
    ]
  },
  {
    "id": "from-the-land",
    "titleIt": "DALLA TERRA",
    "titleEn": "FROM THE LAND",
    "noteIt": "Tradizione milanese e grandi carni",
    "noteEn": "Milanese heritage and signature meat mains",
    "items": [
      {
        "name": "La Milanese",
        "price": "55 €",
        "descIt": "Costoletta di vitello alla milanese con rucola, scaglie di Grana Padano e pomodorini",
        "descEn": "Milanese-style breaded veal cutlet with arugula, Grana Padano shavings and cherry tomatoes"
      },
      {
        "name": "Chicken Symphony",
        "price": "40 €",
        "descIt": "Pollo ripieno al tartufo nero con salsa alla cacciatora e carciofo fritto",
        "descEn": "Chicken stuffed with black truffle, cacciatora sauce and crispy fried artichoke"
      },
      {
        "name": "Red Wine Veal",
        "price": "45 €",
        "descIt": "Guancia di vitello brasata al vino rosso e purè di patate",
        "descEn": "Red-wine braised veal cheek with creamy mashed potatoes"
      }
    ]
  },
  {
    "id": "josper-selection",
    "titleIt": "SELEZIONE AL JOSPER",
    "titleEn": "JOSPER CHARCOAL SELECTION",
    "noteIt": "Cottura spagnola al carbone ad alte temperature per croccantezza esterna e cuore succoso",
    "noteEn": "High-temperature Spanish charcoal oven cuts with crisp crust and juicy center",
    "items": [
      {
        "name": "Rib Eye 300g ca.",
        "price": "60 €",
        "descIt": "Rib Eye 300g ca. cotto al carbone Josper",
        "descEn": "Josper charcoal-grilled Rib Eye (approx. 300g)"
      },
      {
        "name": "Filetto di Manzo 200g ca.",
        "price": "48 €",
        "descIt": "Filetto di manzo 200g ca. al carbone Josper",
        "descEn": "Josper charcoal-grilled Beef Tenderloin (approx. 200g)"
      },
      {
        "name": "Agnello alle Erbe (consigliato per 2 persone)",
        "price": "78 €",
        "descIt": "Carré di agnello affumicato in crosta di erbe aromatiche (consigliato per 2 ospiti)",
        "descEn": "Herb-crusted smoked rack of lamb (recommended for 2 guests)"
      },
      {
        "name": "Tomahawk 1,2 Kg ca. (consigliato per 2 persone)",
        "price": "360 €",
        "descIt": "Tomahawk monumentale da 1,2 Kg ca. cotto al Josper (consigliato per 2 ospiti)",
        "descEn": "Josper charcoal-grilled Tomahawk steak approx. 1.2 Kg (recommended for 2 guests)"
      }
    ]
  },
  {
    "id": "sushi-and-rolls",
    "titleIt": "SUSHI STATION & CLASSIC ROLLS (8 PZ)",
    "titleEn": "SUSHI STATION & CLASSIC ROLLS (8 PCS)",
    "noteIt": "Crudi giapponesi, nigiri d'autore e roll da 8 pezzi",
    "noteEn": "Chef's sashimi, signature nigiri and 8-piece uramaki rolls",
    "items": [
      {
        "name": "Yama Edamame",
        "price": "10 €",
        "descIt": "Edamame al sale Maldon",
        "descEn": "Steamed edamame with Maldon sea salt"
      },
      {
        "name": "Hattori Hanzō Salmon Tartare",
        "price": "30 €",
        "descIt": "Tartare di salmone, cipollotto e caviale di soia",
        "descEn": "Salmon tartare, spring onion and soy caviar"
      },
      {
        "name": "Niji Sashimi Mix (14 pz)",
        "price": "40 €",
        "descIt": "Assortimento di sashimi dello chef (14 pezzi)",
        "descEn": "Chef's 14-piece sashimi platter"
      },
      {
        "name": "Sukaru Ba Nigiri Special (10 pz)",
        "price": "40 €",
        "descIt": "Nigiri di tonno, branzino, salmone, scampi e gambero rosso (10 pezzi)",
        "descEn": "10-piece nigiri selection: tuna, sea bass, salmon, langoustine and red shrimp"
      },
      {
        "name": "Salmon Avocado Roll Edition (8 pz)",
        "price": "24 €",
        "descIt": "Salmone e avocado, ricoperto con salmone marinato con salsa nikiri e cremoso",
        "descEn": "Salmon and avocado roll topped with nikiri-marinated salmon and cream"
      },
      {
        "name": "Crunchy Prawns Tempura & Lobster Symphony (8 pz)",
        "price": "32 €",
        "descIt": "Gamberi in tempura, avocado, salsa teriyaki, tartare d'astice, spicy e pasta kataifi",
        "descEn": "Tempura shrimp, avocado, teriyaki sauce, lobster tartare, spicy mayo and crispy kataifi"
      },
      {
        "name": "Tuna Roll (8 pz)",
        "price": "30 €",
        "descIt": "Tonno, spicy maionese, ricoperto con tartare di tonno",
        "descEn": "Tuna and spicy mayonnaise roll topped with fresh tuna tartare"
      }
    ]
  },
  {
    "id": "side-orders",
    "titleIt": "CONTORNI",
    "titleEn": "SIDE ORDERS",
    "noteIt": "Accompagnamenti espressi dalla cucina e dalla brace",
    "noteEn": "Seasonal sides from the kitchen and charcoal grill",
    "items": [
      {
        "name": "Patata Brava",
        "price": "15 €",
        "descIt": "Patate croccanti in salsa brava",
        "descEn": "Crispy brava potatoes"
      },
      {
        "name": "Carciofi Saltati",
        "price": "15 €",
        "descIt": "Spicchi di carciofi saltati in padella",
        "descEn": "Pan-sautéed artichokes"
      },
      {
        "name": "Broccoletti alla Brace",
        "price": "15 €",
        "descIt": "Broccoletti grigliati sulla brace viva",
        "descEn": "Chargrilled broccolini"
      },
      {
        "name": "Philipp's Purè",
        "price": "15 €",
        "descIt": "Purè di patate affumicato",
        "descEn": "Philipp's signature smoked mashed potatoes"
      },
      {
        "name": "Mix di Verdure Saltate",
        "price": "28 €",
        "descIt": "Selezione di verdure fresche di stagione saltate",
        "descEn": "Sautéed seasonal mixed vegetables"
      }
    ]
  }
];

const PHILIPPS_MENU_UI_35: Readonly<Record<LocaleCode, PhilippsMenuUiPack>> = {
  "en": {
    "tocLabel": "Restaurant & Show Menu",
    "eyebrow": "PHILIPP'S RESTAURANT · AUTUMN / WINTER 2026",
    "heading": "À la Carte Menu & The Philipp's Show (Executive Chefs Eduardo Moles & Alberto Perelli)",
    "lead": "From 20:00 Palazzo Melzi d'Eril welcomes guests for fine dining curated by Executive Chefs Eduardo Moles and Alberto Perelli and the live performance The Philipp's Show (plus the €350 NYE 2027 Dinner Placée on December 31). Explore every dish and verified price from the Autumn/Winter 2026 menu.",
    "coverRestLabel": "Restaurant Cover Charge",
    "coverShowLabel": "Dinner Show Cover Charge",
    "waterLabel": "San Pellegrino / Panna Water 75 cl (0.75 L)",
    "enhancementsLabel": "Signature Dish Enhancements",
    "enhancementsValue": "Black Truffle €7/g · White Truffle €15/g · Caviar 50g (with blinis & crème fraîche) €160",
    "sheetsHeading": "Official À la Carte Menu Plates (Click to Zoom)",
    "sheetsSub": "Browse both official 4:5 high-resolution menu pages from Philipp's Restaurant Milan.",
    "bookDinnerCta": "Book Restaurant or Dinner Show Table on WhatsApp",
    "bookNyeCta": "Explore NYE 2027 Packages (€70 - €10,000)"
  },
  "it": {
    "tocLabel": "Menù Ristorante & Show",
    "eyebrow": "RISTORANTE PHILIPP'S · AUTUNNO / INVERNO 2026",
    "heading": "Menù À la Carte & The Philipp's Show (Executive Chef Eduardo Moles & Alberto Perelli)",
    "lead": "Dalle 20:00 Palazzo Melzi d'Eril accoglie gli ospiti per la cucina degli Executive Chef Eduardo Moles e Alberto Perelli e per lo spettacolo dal vivo The Philipp's Show (e il 31 dicembre per la Dinner Placée di Capodanno a 350€). Qui trovi tutte le portate e i prezzi ufficiali della stagione Autunno/Inverno 2026.",
    "coverRestLabel": "Coperto Ristorante",
    "coverShowLabel": "Coperto con Dinner Show",
    "waterLabel": "Acqua San Pellegrino / Panna 75 cl (0,75 l)",
    "enhancementsLabel": "Supplementi Pregiati al Piatto",
    "enhancementsValue": "Tartufo Nero 7€/g · Tartufo Bianco 15€/g · Caviale 50g (con blinis e crème fraîche) 160€",
    "sheetsHeading": "Tavole Ufficiali del Menù À la Carte (Clicca per Ingrandire)",
    "sheetsSub": "Sfoglia le 2 pagine ufficiali in alta definizione 4:5 del Ristorante Philipp's Milano.",
    "bookDinnerCta": "Prenota Tavolo Ristorante o Dinner Show su WhatsApp",
    "bookNyeCta": "Vai ai Pacchetti Capodanno 2027 (70€ - 10.000€)"
  },
  "es": {
    "tocLabel": "Carta Restaurante y Show",
    "eyebrow": "PHILIPP'S RESTAURANT · MILÁN · 2026",
    "heading": "Carta Otoño/Invierno 2026 y The Philipp's Show (Executive Chefs Eduardo Moles & Alberto Perelli)",
    "lead": "The Plein Hotel (Via Daniele Manin 21, Milán) · Executive Chefs Eduardo Moles & Alberto Perelli (20:00) & The Philipp's Show (21:30). Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047.",
    "coverRestLabel": "Cubierto Restaurante",
    "coverShowLabel": "Cubierto con Dinner Show",
    "waterLabel": "Agua San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Suplementos Gourmet",
    "enhancementsValue": "Trufa Negra 7€/g · Trufa Blanca 15€/g · Caviar 50g (con blinis y crème fraîche) 160€",
    "sheetsHeading": "Páginas Oficiales de la Carta (Haz clic para ampliar)",
    "sheetsSub": "Philipp's Milán · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Reservar Mesa Restaurante o Dinner Show por WhatsApp",
    "bookNyeCta": "Ver Paquetes Nochevieja 2027 (desde 70€)"
  },
  "fr": {
    "tocLabel": "Carte Restaurant & Show",
    "eyebrow": "PHILIPP'S RESTAURANT · MILAN · 2026",
    "heading": "Carte Automne/Hiver 2026 & The Philipp's Show (Executive Chefs Eduardo Moles & Alberto Perelli)",
    "lead": "The Plein Hotel (Via Daniele Manin 21, Milan) · Executive Chefs Eduardo Moles & Alberto Perelli (20:00) & The Philipp's Show (21:30). Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047.",
    "coverRestLabel": "Couvert Restaurant",
    "coverShowLabel": "Couvert avec Dinner Show",
    "waterLabel": "Eau San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Suppléments d'Exception",
    "enhancementsValue": "Truffe Noire 7€/g · Truffe Blanche 15€/g · Caviar 50g (blinis et crème fraîche) 160€",
    "sheetsHeading": "Planches Officielles de la Carte (Cliquez pour agrandir)",
    "sheetsSub": "Philipp's Milan · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Réserver Restaurant ou Dinner Show sur WhatsApp",
    "bookNyeCta": "Voir les Formules Nouvel An 2027 (dès 70€)"
  },
  "de": {
    "tocLabel": "Speisekarte & Dinner Show",
    "eyebrow": "PHILIPP'S RESTAURANT · MAILAND · 2026",
    "heading": "À-la-carte-Menü Herbst/Winter 2026 & The Philipp's Show (Executive Chefs Eduardo Moles & Alberto Perelli)",
    "lead": "The Plein Hotel (Via Daniele Manin 21, Mailand) · Executive Chefs Eduardo Moles & Alberto Perelli (20:00) & The Philipp's Show (21:30). Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt.",
    "coverRestLabel": "Gedeck Restaurant",
    "coverShowLabel": "Gedeck mit Dinner Show",
    "waterLabel": "Wasser San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Edle Verfeinerungen",
    "enhancementsValue": "Schwarzer Trüffel 7€/g · Weißer Trüffel 15€/g · Kaviar 50g (mit Blinis & Crème fraîche) 160€",
    "sheetsHeading": "Offizielle Speisekarten-Tafeln (Zum Vergrößern klicken)",
    "sheetsSub": "Philipp's Mailand · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Restaurant oder Dinner Show per WhatsApp reservieren",
    "bookNyeCta": "Silvesterpakete 2027 ansehen (ab 70€)"
  },
  "pt": {
    "tocLabel": "Menu Restaurante e Show",
    "eyebrow": "PHILIPP'S RESTAURANT · MILÃO · 2026",
    "heading": "Menu À la Carte Outono/Inverno 2026 & The Philipp's Show (Executive Chefs Eduardo Moles & Alberto Perelli)",
    "lead": "The Plein Hotel (Via Daniele Manin 21, Milão) · Executive Chefs Eduardo Moles & Alberto Perelli (20:00) & The Philipp's Show (21:30). Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047.",
    "coverRestLabel": "Couvert Restaurante",
    "coverShowLabel": "Couvert com Dinner Show",
    "waterLabel": "Água San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Suplementos Especiais",
    "enhancementsValue": "Trufa Negra 7€/g · Trufa Branca 15€/g · Caviar 50g (com blinis e crème fraîche) 160€",
    "sheetsHeading": "Páginas Oficiais do Menu (Clique para ampliar)",
    "sheetsSub": "Philipp's Milão · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Reservar Restaurante ou Dinner Show no WhatsApp",
    "bookNyeCta": "Ver Pacotes Réveillon 2027 (desde 70€)"
  },
  "nl": {
    "tocLabel": "Restaurant & Show Menu",
    "eyebrow": "PHILIPP'S RESTAURANT · MILAAN · 2026",
    "heading": "Philipp's Milaan · Restaurant & Show Menu (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Vanaf 20:00 uur verwelkomt Palazzo Melzi d'Eril (The Plein Hotel, Via Daniele Manin 21) gasten voor verfijnde gerechten van Executive Chefs Eduardo Moles & Alberto Perelli en om 21:45 uur voor The Philipp's Show.",
    "coverRestLabel": "Couvert Restaurant",
    "coverShowLabel": "Couvert met Dinner Show",
    "waterLabel": "San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Truffel & Kaviaar Extra's",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Officiële Menukaarten (Klik om te vergroten)",
    "sheetsSub": "Philipp's Milaan · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Reserveer Restaurant of Dinner Show via WhatsApp",
    "bookNyeCta": "Bekijk Oud & Nieuw 2027 Pakketten (vanaf 70€)"
  },
  "ru": {
    "tocLabel": "Меню Ресторана и Шоу",
    "eyebrow": "PHILIPP'S RESTAURANT · МИЛАН · 2026",
    "heading": "Philipp's Милан · Меню Ресторана и Шоу (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "С 20:00 дворец Palazzo Melzi d'Eril (The Plein Hotel, Via Daniele Manin 21) открывает двери ресторана шеф-повара Эдуардо Молеса и Альберто Перелли, а в 21:45 начинается живое шоу The Philipp's Show.",
    "coverRestLabel": "Сервисный сбор ресторана (Coperto)",
    "coverShowLabel": "Сервисный сбор с Dinner Show",
    "waterLabel": "Вода San Pellegrino / Panna 75 мл",
    "enhancementsLabel": "Трюфель и черная икра",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Официальные листы меню (нажмите для увеличения)",
    "sheetsSub": "Philipp's Милан · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Забронировать ресторан или Dinner Show в WhatsApp",
    "bookNyeCta": "Пакеты на Новый год 2027 (от 70€)"
  },
  "tr": {
    "tocLabel": "Restoran ve Şov Menüsü",
    "eyebrow": "PHILIPP'S RESTAURANT · MILANO · 2026",
    "heading": "Philipp's Milano · Restoran ve Şov Menüsü (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Saat 20:00'den itibaren Palazzo Melzi d'Eril (The Plein Hotel, Via Daniele Manin 21), Şef Eduardo Moles & Alberto Perelli'nin mutfağı ve 21:45'te başlayan canlı The Philipp's Show ile konuklarını ağırlıyor.",
    "coverRestLabel": "Restoran Kuver",
    "coverShowLabel": "Dinner Show Kuver",
    "waterLabel": "San Pellegrino / Panna Su 75 cl",
    "enhancementsLabel": "Trüf ve Havyar Ekstraları",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Resmi Menü Sayfaları (Büyütmek için tıklayın)",
    "sheetsSub": "Philipp's Milano · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "WhatsApp ile Restoran veya Dinner Show Rezervasyonu",
    "bookNyeCta": "2027 Yılbaşı Paketlerini Gör (70€'dan)"
  },
  "zh": {
    "tocLabel": "餐厅单点菜单与晚宴秀",
    "eyebrow": "PHILIPP'S RESTAURANT · 米兰 · 2026",
    "heading": "Philipp's 米兰 · 餐厅单点菜单与晚宴秀 (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "每晚 20:00 起，The Plein Hotel（Via Daniele Manin 21）呈献行政总厨 Eduardo Moles & Alberto Perelli 主理的高定料理，并于 21:45 上演 The Philipp's Show 现场晚宴秀。",
    "coverRestLabel": "餐厅席位费 (Coperto)",
    "coverShowLabel": "晚宴秀席位费 (Dinner Show)",
    "waterLabel": "圣培露 / 普娜矿泉水 75 cl",
    "enhancementsLabel": "黑松露、白松露与鱼子酱加配",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "官方高清菜单图册（点击放大）",
    "sheetsSub": "Philipp's 米兰 · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "通过 WhatsApp 预订餐厅或晚宴秀",
    "bookNyeCta": "查看2027跨年套票（70€起）"
  },
  "ar": {
    "tocLabel": "قائمة المطعم وعرض العشاء",
    "eyebrow": "PHILIPP'S RESTAURANT · ميلانو · 2026",
    "heading": "Philipp's ميلانو · قائمة المطعم وعرض العشاء (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "اعتباراً من الساعة 20:00 يستقبل مطعم Philipp's داخل فندق The Plein Hotel (Via Daniele Manin 21) الضيوف لقائمة الشيف إدواردو موليس وألبرتو بيريلي وعرض The Philipp's Show الحي عند الساعة 21:45.",
    "coverRestLabel": "رسوم الطاولة في المطعم",
    "coverShowLabel": "رسوم الطاولة مع عرض العشاء",
    "waterLabel": "مياه سان بيليغرينو / بانا 75 سل",
    "enhancementsLabel": "إضافات الكمأة والكافيار",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "صفحات القائمة الرسمية (اضغط للتكبير)",
    "sheetsSub": "Philipp's ميلانو · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "احجز طاولة المطعم أو عرض العشاء عبر واتساب",
    "bookNyeCta": "باقات رأس السنة 2027 (من 70€)"
  },
  "bg": {
    "tocLabel": "Меню Ресторант и Шоу",
    "eyebrow": "PHILIPP'S RESTAURANT · МИЛАНО · 2026",
    "heading": "Philipp's Милано · Меню Ресторант и Шоу (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "От 20:00 ч. ресторант Philipp's в The Plein Hotel (Via Daniele Manin 21) поднася авторската кухня на шеф Эдуардо Молеса и Альберто Перелли и шоуто на живо The Philipp's Show в 21:45 ч.",
    "coverRestLabel": "Куверт Ресторант",
    "coverShowLabel": "Куверт с Dinner Show",
    "waterLabel": "Вода San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Добавки трюфел и хайвер",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Официални страници на менюто (кликнете за увеличение)",
    "sheetsSub": "Philipp's Милано · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Резервирайте ресторант или Dinner Show в WhatsApp",
    "bookNyeCta": "Вижте пакетите за Нова година 2027 (от 70€)"
  },
  "hr": {
    "tocLabel": "Jelovnik Restorana i Show",
    "eyebrow": "PHILIPP'S RESTAURANT · MILANO · 2026",
    "heading": "Philipp's Milano · Jelovnik Restorana i Show (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Od 20:00 restoran Philipp's u hotelu The Plein Hotel (Via Daniele Manin 21) spaja visoku kuhinju chefa Eduarda Molesa i Alberta Perellija i scenski nastup The Philipp's Show u 21:45.",
    "coverRestLabel": "Couvert restorana",
    "coverShowLabel": "Couvert uz Dinner Show",
    "waterLabel": "Voda San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Dodaci tartufa i kavijara",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Službene stranice jelovnika (kliknite za povećanje)",
    "sheetsSub": "Philipp's Milano · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Rezervirajte restoran ili Dinner Show na WhatsAppu",
    "bookNyeCta": "Pogledajte pakete za Doček 2027 (od 70€)"
  },
  "cs": {
    "tocLabel": "Menu Restaurace a Show",
    "eyebrow": "PHILIPP'S RESTAURANT · MILÁN · 2026",
    "heading": "Philipp's Milán · Menu Restaurace a Show (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Od 20:00 zve restaurace Philipp's v hotelu The Plein Hotel (Via Daniele Manin 21) na autorskou kuchyni šéfkuchaře Eduarda Molese a Alberta Perelliho a živou show The Philipp's Show od 21:45.",
    "coverRestLabel": "Couvert restaurace",
    "coverShowLabel": "Couvert s Dinner Show",
    "waterLabel": "Voda San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Lanýže a kaviár k pokrmům",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Oficiální listy menu (klikněte pro zvětšení)",
    "sheetsSub": "Philipp's Milán · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Rezervovat restauraci nebo Dinner Show přes WhatsApp",
    "bookNyeCta": "Balíčky na Silvestr 2027 (od 70€)"
  },
  "da": {
    "tocLabel": "Restaurant- & Showmenu",
    "eyebrow": "PHILIPP'S RESTAURANT · MILANO · 2026",
    "heading": "Philipp's Milano · Restaurant- & Showmenu (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Fra kl. 20:00 byder Philipp's i The Plein Hotel (Via Daniele Manin 21) på køkken af Executive Chefs Eduardo Moles & Alberto Perelli efterfulgt af liveshowet The Philipp's Show kl. 21:45.",
    "coverRestLabel": "Kuvertpris Restaurant",
    "coverShowLabel": "Kuvertpris med Dinner Show",
    "waterLabel": "San Pellegrino / Panna vand 75 cl",
    "enhancementsLabel": "Trøffel & Kaviar tilvalg",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Officielle menukort (klik for at forstørre)",
    "sheetsSub": "Philipp's Milano · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Book restaurant eller Dinner Show på WhatsApp",
    "bookNyeCta": "Se Nytårspakker 2027 (fra 70€)"
  },
  "et": {
    "tocLabel": "Restorani ja Show Menüü",
    "eyebrow": "PHILIPP'S RESTAURANT · MILANO · 2026",
    "heading": "Philipp's Milano · Restorani ja Show Menüü (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Alates kella 20:00 ootab The Plein Hotelis (Via Daniele Manin 21) peakokk Eduardo Moles & Alberto Perelli köök ja kell 21:45 elav lavashow The Philipp's Show.",
    "coverRestLabel": "Restorani katustasu",
    "coverShowLabel": "Katustasu koos Dinner Show'ga",
    "waterLabel": "San Pellegrino / Panna vesi 75 cl",
    "enhancementsLabel": "Trühvli ja kaaviari lisandid",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Ametlikud menüülehed (klõpsa suurendamiseks)",
    "sheetsSub": "Philipp's Milano · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Broneeri restoran või Dinner Show WhatsAppis",
    "bookNyeCta": "Vaata Aastavahetuse 2027 pakette (al 70€)"
  },
  "fi": {
    "tocLabel": "Ravintolan & Shown Menu",
    "eyebrow": "PHILIPP'S RESTAURANT · MILANO · 2026",
    "heading": "Philipp's Milano · Ravintolan & Shown Menu (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Klo 20:00 alkaen The Plein Hotelin (Via Daniele Manin 21) ravintola tarjoaa keittiömestari Eduardo Molesin ja Alberto Perellin annoksia ja klo 21:45 alkaa live-esitys The Philipp's Show.",
    "coverRestLabel": "Ravintolan kattausmaksu",
    "coverShowLabel": "Kattausmaksu Dinner Show'lla",
    "waterLabel": "San Pellegrino / Panna vesi 75 cl",
    "enhancementsLabel": "Tryffeli- ja kaviaarilisät",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Viralliset menulehdet (klikkaa suurentaaksesi)",
    "sheetsSub": "Philipp's Milano · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Varaa ravintola tai Dinner Show WhatsAppissa",
    "bookNyeCta": "Katso Uudenvuoden 2027 paketit (alk. 70€)"
  },
  "el": {
    "tocLabel": "Μενού Εστιατορίου & Show",
    "eyebrow": "PHILIPP'S RESTAURANT · ΜΙΛΆΝΟ · 2026",
    "heading": "Philipp's Μιλάνο · Μενού Εστιατορίου & Show (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Από τις 20:00 το εστιατόριο Philipp's στο The Plein Hotel (Via Daniele Manin 21) σερβίρει δημιουργίες του Executive Chefs Eduardo Moles & Alberto Perelli με ζωντανό σόου The Philipp's Show στις 21:45.",
    "coverRestLabel": "Κουβέρ Εστιατορίου",
    "coverShowLabel": "Κουβέρ με Dinner Show",
    "waterLabel": "Νερό San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Επιλογές Τρούφας & Χαβιαριού",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Επίσημες Σελίδες Μενού (Κάντε κλικ για μεγέθυνση)",
    "sheetsSub": "Philipp's Μιλάνο · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Κράτηση Εστιατορίου ή Dinner Show στο WhatsApp",
    "bookNyeCta": "Πακέτα Πρωτοχρονιάς 2027 (από 70€)"
  },
  "hu": {
    "tocLabel": "Étlap és Dinner Show",
    "eyebrow": "PHILIPP'S RESTAURANT · MILÁNÓ · 2026",
    "heading": "Philipp's Milánó · Étlap és Dinner Show (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "20:00 órától a The Plein Hotelben (Via Daniele Manin 21) Eduardo Moles & Alberto Perelli séf konyhája és 21:45-től a The Philipp's Show élő műsora várja a vendégeket.",
    "coverRestLabel": "Éttermi terítékdíj (Coperto)",
    "coverShowLabel": "Terítékdíj Dinner Show-val",
    "waterLabel": "San Pellegrino / Panna víz 75 cl",
    "enhancementsLabel": "Szarvasgomba és kaviár kiegészítők",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Hivatalos étlapoldalak (Kattintson a nagyításhoz)",
    "sheetsSub": "Philipp's Milánó · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Étterem vagy Dinner Show foglalás WhatsAppon",
    "bookNyeCta": "Szilveszter 2027 csomagok (70€-tól)"
  },
  "ga": {
    "tocLabel": "Biachlár Bialainne & Seó",
    "eyebrow": "PHILIPP'S RESTAURANT · MILANO · 2026",
    "heading": "Philipp's Milano · Biachlár Bialainne & Seó (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Ó 20:00 cuireann bialann Philipp's in The Plein Hotel (Via Daniele Manin 21) cócaireacht an Phríomhchócaire Eduardo Moles & Alberto Perelli agus seó beo The Philipp's Show ag 21:45 i láthair.",
    "coverRestLabel": "Táille Bhoird Bialainne",
    "coverShowLabel": "Táille Bhoird le Dinner Show",
    "waterLabel": "Uisce San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Strufail & Caibhiar Breise",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Leathanaigh Oifigiúla an Bhiachláir (Cliceáil le méadú)",
    "sheetsSub": "Philipp's Milano · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Cuir Bialann nó Dinner Show in Áirithe ar WhatsApp",
    "bookNyeCta": "Pacáistí Oíche Chinn Bhliana 2027 (ó 70€)"
  },
  "lv": {
    "tocLabel": "Restorāna un Šova Ēdienkarte",
    "eyebrow": "PHILIPP'S RESTAURANT · MILĀNA · 2026",
    "heading": "Philipp's Milāna · Restorāna un Šova Ēdienkarte (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "No plkst. 20:00 The Plein Hotel (Via Daniele Manin 21) restorānā tiek pasniegta šefpavāra Roberto Konti virtuve un plkst. 21:45 sākas dzīvais šovs The Philipp's Show.",
    "coverRestLabel": "Restorāna galda klājums",
    "coverShowLabel": "Galda klājums ar Dinner Show",
    "waterLabel": "San Pellegrino / Panna ūdens 75 cl",
    "enhancementsLabel": "Trifeļu un ikru papildinājumi",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Oficiālās ēdienkartes lapas (klikšķiniet, lai palielinātu)",
    "sheetsSub": "Philipp's Milāna · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Rezervēt restorānu vai Dinner Show WhatsApp",
    "bookNyeCta": "Jaunā gada 2027 paketes (no 70€)"
  },
  "lt": {
    "tocLabel": "Restorano ir Šou Meniu",
    "eyebrow": "PHILIPP'S RESTAURANT · MILANAS · 2026",
    "heading": "Philipp's Milanas · Restorano ir Šou Meniu (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Nuo 20:00 val. The Plein Hotel (Via Daniele Manin 21) restorane tiekiami šefo Eduardo Moles & Alberto Perelli patiekalai, o 21:45 val. prasideda gyvas pasirodymas The Philipp's Show.",
    "coverRestLabel": "Restorano stalo mokestis",
    "coverShowLabel": "Stalo mokestis su Dinner Show",
    "waterLabel": "San Pellegrino / Panna vanduo 75 cl",
    "enhancementsLabel": "Trumų ir ikrų priedai",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Oficialūs meniu lapai (spustelėkite padidinti)",
    "sheetsSub": "Philipp's Milanas · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Rezervuoti restoraną ar Dinner Show per WhatsApp",
    "bookNyeCta": "Naujųjų metų 2027 paketai (nuo 70€)"
  },
  "mt": {
    "tocLabel": "Menu tar-Ristorant u Show",
    "eyebrow": "PHILIPP'S RESTAURANT · MILAN · 2026",
    "heading": "Philipp's Milan · Menu tar-Ristorant u Show (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Mit-20:00 ir-ristorant Philipp's ġewwa The Plein Hotel (Via Daniele Manin 21) joffri l-kċina tax-Executive Chefs Eduardo Moles & Alberto Perelli u l-ispettaklu live The Philipp's Show fil-21:45.",
    "coverRestLabel": "Coperto tar-Ristorant",
    "coverShowLabel": "Coperto ma' Dinner Show",
    "waterLabel": "Ilma San Pellegrino / Panna 75 cl",
    "enhancementsLabel": " Żidiet ta' Tartuf u Kavjar",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Paġni Uffiċjali tal-Menu (Ikklikkja biex tkabbar)",
    "sheetsSub": "Philipp's Milan · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Ibbukkja Ristorant jew Dinner Show fuq WhatsApp",
    "bookNyeCta": "Pakketti L-Ewwel tas-Sena 2027 (minn 70€)"
  },
  "pl": {
    "tocLabel": "Menu Restauracji i Show",
    "eyebrow": "PHILIPP'S RESTAURANT · MEDIOLAN · 2026",
    "heading": "Philipp's Mediolan · Menu Restauracji i Show (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Od 20:00 restauracja Philipp's w hotelu The Plein Hotel (Via Daniele Manin 21) serwuje autorską kuchnię szefa Eduardo Molesa i Alberto Perellego oraz widowisko na żywo The Philipp's Show o 21:45.",
    "coverRestLabel": "Nakrycie restauracyjne (Coperto)",
    "coverShowLabel": "Nakrycie z Dinner Show",
    "waterLabel": "Woda San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Dodatki trufli i kawioru",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Oficjalne karty menu (kliknij, aby powiększyć)",
    "sheetsSub": "Philipp's Mediolan · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Zarezerwuj restaurację lub Dinner Show na WhatsApp",
    "bookNyeCta": "Pakiety Sylwester 2027 (od 70€)"
  },
  "ro": {
    "tocLabel": "Meniu Restaurant & Show",
    "eyebrow": "PHILIPP'S RESTAURANT · MILANO · 2026",
    "heading": "Philipp's Milano · Meniu Restaurant & Show (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "De la ora 20:00, restaurantul Philipp's din The Plein Hotel (Via Daniele Manin 21) îmbină bucătăria semnată de Executive Chefs Eduardo Moles & Alberto Perelli cu spectacolul live The Philipp's Show de la 21:45.",
    "coverRestLabel": "Coperto Restaurant",
    "coverShowLabel": "Coperto cu Dinner Show",
    "waterLabel": "Apă San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Suplimente Trufe și Caviar",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Paginile Oficiale ale Meniului (Click pentru mărire)",
    "sheetsSub": "Philipp's Milano · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Rezervă Restaurant sau Dinner Show pe WhatsApp",
    "bookNyeCta": "Vezi Pachetele Revelion 2027 (de la 70€)"
  },
  "sk": {
    "tocLabel": "Menu Reštaurácie a Show",
    "eyebrow": "PHILIPP'S RESTAURANT · MILÁNO · 2026",
    "heading": "Philipp's Miláno · Menu Reštaurácie a Show (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Od 20:00 ponúka reštaurácia Philipp's v hoteli The Plein Hotel (Via Daniele Manin 21) kuchyňu šéfkuchára Eduarda Molese a Alberta Perelliho a živú show The Philipp's Show o 21:45.",
    "coverRestLabel": "Couvert reštaurácie",
    "coverShowLabel": "Couvert s Dinner Show",
    "waterLabel": "Voda San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Hľuzovky a kaviár k jedlám",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Oficiálne strany menu (kliknite pre zväčšenie)",
    "sheetsSub": "Philipp's Miláno · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Rezervovať reštauráciu alebo Dinner Show cez WhatsApp",
    "bookNyeCta": "Balíčky Silvester 2027 (od 70€)"
  },
  "sl": {
    "tocLabel": "Jedilnik Restavracije in Show",
    "eyebrow": "PHILIPP'S RESTAURANT · MILANO · 2026",
    "heading": "Philipp's Milano · Jedilnik Restavracije in Show (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Od 20:00 restavracija Philipp's v hotelu The Plein Hotel (Via Daniele Manin 21) združuje kulinariko chefa Eduarda Molesa i Alberta Perellija in nastop v živo The Philipp's Show ob 21:45.",
    "coverRestLabel": "Pogrinjek v restavraciji",
    "coverShowLabel": "Pogrinjek z Dinner Showom",
    "waterLabel": "Voda San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Dodatki tartufov in kaviarja",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Uradne strani jedilnika (kliknite za povečavo)",
    "sheetsSub": "Philipp's Milano · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Rezervirajte restavracijo ali Dinner Show na WhatsApp",
    "bookNyeCta": "Paketi za Silvestrovanje 2027 (od 70€)"
  },
  "sv": {
    "tocLabel": "Restaurang- & Showmeny",
    "eyebrow": "PHILIPP'S RESTAURANT · MILANO · 2026",
    "heading": "Philipp's Milano · Restaurang- & Showmeny (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Från kl. 20:00 bjuder restaurang Philipp's i The Plein Hotel (Via Daniele Manin 21) på rätter av köksmästare Eduardo Moles & Alberto Perelli och liveshowen The Philipp's Show kl. 21:45.",
    "coverRestLabel": "Kuvertavgift Restaurang",
    "coverShowLabel": "Kuvertavgift med Dinner Show",
    "waterLabel": "San Pellegrino / Panna vatten 75 cl",
    "enhancementsLabel": "Tryffel & Kaviar tillval",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Officiella menysidor (klicka för att förstora)",
    "sheetsSub": "Philipp's Milano · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Boka restaurang eller Dinner Show via WhatsApp",
    "bookNyeCta": "Se Nyårspaket 2027 (från 70€)"
  },
  "no": {
    "tocLabel": "Restaurant- og Showmeny",
    "eyebrow": "PHILIPP'S RESTAURANT · MILANO · 2026",
    "heading": "Philipp's Milano · Restaurant- og Showmeny (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Fra kl. 20:00 serverer Philipp's i The Plein Hotel (Via Daniele Manin 21) retter signert kjøkkensjef Eduardo Moles & Alberto Perelli etterfulgt av liveshowet The Philipp's Show kl. 21:45.",
    "coverRestLabel": "Kuvertpris Restaurant",
    "coverShowLabel": "Kuvertpris med Dinner Show",
    "waterLabel": "San Pellegrino / Panna vann 75 cl",
    "enhancementsLabel": "Trøffel & Kaviar tillegg",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Offisielle menysider (klikk for å forstørre)",
    "sheetsSub": "Philipp's Milano · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Bestill restaurant eller Dinner Show på WhatsApp",
    "bookNyeCta": "Se Nyttårspakker 2027 (fra 70€)"
  },
  "is": {
    "tocLabel": "Matseðill og Sýning",
    "eyebrow": "PHILIPP'S RESTAURANT · MÍLANÓ · 2026",
    "heading": "Philipp's Mílanó · Matseðill og Sýning (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Frá kl. 20:00 býður veitingastaðurinn Philipp's á The Plein Hotel (Via Daniele Manin 21) upp á matargerð Eduardo Moles & Alberto Perelli yfirkokks og lifandi sýningu The Philipp's Show kl. 21:45.",
    "coverRestLabel": "Borðgjald veitingastaðar",
    "coverShowLabel": "Borðgjald með Dinner Show",
    "waterLabel": "San Pellegrino / Panna vatn 75 cl",
    "enhancementsLabel": "Trufflu- og kavíarviðbætur",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Opinberar síður matseðils (smellið til að stækka)",
    "sheetsSub": "Philipp's Mílanó · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Bóka veitingastað eða Dinner Show á WhatsApp",
    "bookNyeCta": "Skoða Gamlárspakka 2027 (frá 70€)"
  },
  "uk": {
    "tocLabel": "Меню Ресторану та Шоу",
    "eyebrow": "PHILIPP'S RESTAURANT · МІЛАН · 2026",
    "heading": "Philipp's Мілан · Меню Ресторану та Шоу (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "З 20:00 ресторан Philipp's у готелі The Plein Hotel (Via Daniele Manin 21) презентує кухню шеф-кухаря Едуардо Молеса та Альберто Переллі та живе шоу The Philipp's Show о 21:45.",
    "coverRestLabel": "Сервісний збір ресторану (Coperto)",
    "coverShowLabel": "Сервісний збір з Dinner Show",
    "waterLabel": "Вода San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Трюфель та чорна ікра",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Офіційні сторінки меню (натисніть для збільшення)",
    "sheetsSub": "Philipp's Мілан · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Забронювати ресторан або Dinner Show у WhatsApp",
    "bookNyeCta": "Пакети на Новий рік 2027 (від 70€)"
  },
  "sq": {
    "tocLabel": "Menuja e Restorantit & Show",
    "eyebrow": "PHILIPP'S RESTAURANT · MILANO · 2026",
    "heading": "Philipp's Milano · Menuja e Restorantit & Show (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Nga ora 20:00 restoranti Philipp's brenda The Plein Hotel (Via Daniele Manin 21) sjell kuzhinën e Shefit Eduardo Moles & Alberto Perelli dhe spektaklin live The Philipp's Show në orën 21:45.",
    "coverRestLabel": "Kuverta e Restorantit",
    "coverShowLabel": "Kuverta me Dinner Show",
    "waterLabel": "Ujë San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Shtesa Tartufi & Kaviari",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Faqet Zyrtare të Menusë (Klikoni për zmadhim)",
    "sheetsSub": "Philipp's Milano · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Rezervoni Restorantin ose Dinner Show në WhatsApp",
    "bookNyeCta": "Paketat e Vitit të Ri 2027 (nga 70€)"
  },
  "sr": {
    "tocLabel": "Meni Restorana i Show",
    "eyebrow": "PHILIPP'S RESTAURANT · MILANO · 2026",
    "heading": "Philipp's Milano · Meni Restorana i Show (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Od 20:00 restoran Philipp's u hotelu The Plein Hotel (Via Daniele Manin 21) spaja kuhinju šefa Eduarda Molesa i Alberta Perelija i nastup uživo The Philipp's Show u 21:45.",
    "coverRestLabel": "Kuver restorana",
    "coverShowLabel": "Kuver uz Dinner Show",
    "waterLabel": "Voda San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Dodaci tartufa i kavijara",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Zvanične stranice menija (kliknite za uvećanje)",
    "sheetsSub": "Philipp's Milano · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Rezervišite restoran ili Dinner Show na WhatsApp",
    "bookNyeCta": "Paketi za Doček 2027 (od 70€)"
  },
  "bs": {
    "tocLabel": "Jelovnik Restorana i Show",
    "eyebrow": "PHILIPP'S RESTAURANT · MILANO · 2026",
    "heading": "Philipp's Milano · Jelovnik Restorana i Show (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Od 20:00 restoran Philipp's u hotelu The Plein Hotel (Via Daniele Manin 21) nudi kuhinju chefa Eduarda Molesa i Alberta Perellija i scenski nastup uživo The Philipp's Show u 21:45.",
    "coverRestLabel": "Kuver restorana",
    "coverShowLabel": "Kuver uz Dinner Show",
    "waterLabel": "Voda San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Dodaci tartufa i kavijara",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Zvanične stranice jelovnika (kliknite za uvećanje)",
    "sheetsSub": "Philipp's Milano · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Rezervišite restoran ili Dinner Show na WhatsApp",
    "bookNyeCta": "Paketi za Doček 2027 (od 70€)"
  },
  "mk": {
    "tocLabel": "Мени на Ресторанот и Шоу",
    "eyebrow": "PHILIPP'S RESTAURANT · МИЛАНО · 2026",
    "heading": "Philipp's Милано · Мени на Ресторанот и Шоу (Chefs Eduardo Moles & Alberto Perelli · 2026)",
    "lead": "Од 20:00 часот ресторанот Philipp's во The Plein Hotel (Via Daniele Manin 21) ја нуди кујната на шеф Эдуардо Молеса и Альберто Перелли и шоуто во живо The Philipp's Show во 21:45 часот.",
    "coverRestLabel": "Куверт во ресторан",
    "coverShowLabel": "Куверт со Dinner Show",
    "waterLabel": "Вода San Pellegrino / Panna 75 cl",
    "enhancementsLabel": "Додатоци тартуфи и кавијар",
    "enhancementsValue": "7€/g · 15€/g · Caviar 50g 160€",
    "sheetsHeading": "Официјални страници на менито (кликнете за зголемување)",
    "sheetsSub": "Philipp's Милано · Via Daniele Manin 21 (1080x1350 4:5)",
    "bookDinnerCta": "Резервирајте ресторан или Dinner Show на WhatsApp",
    "bookNyeCta": "Пакети за Нова година 2027 (од 70€)"
  }
};

export function getPhilippsMenuUi35(locale: string): PhilippsMenuUiPack {
  const key = (locale in PHILIPPS_MENU_UI_35 ? locale : 'en') as LocaleCode;
  return PHILIPPS_MENU_UI_35[key];
}
