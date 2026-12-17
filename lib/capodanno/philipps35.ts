import type { LocaleCode } from '@/lib/i18n/localeRegistry';
import type { CapodannoLocalizedEventContent } from '@/lib/capodanno/repvblic35';

export const PHILIPPS_NYE_MENU_IMAGES_4X5: readonly [string, string, string] = [
  "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
  "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
  "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp"
] as const;

const PHILIPPS_NYE_35: Readonly<Record<LocaleCode, CapodannoLocalizedEventContent>> = {
  "en": {
    "title": "Philipp's Milan NYE 2027 (The Plein Hotel): €350 Dinner Placée, Packages from €70 & VIP Tables",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Porta Nuova / Brera, Milan) · Dec 31, 2026 (20:00 - 05:00 · 25+)",
    "description": "Celebrate New Year's Eve 2027 at Philipp's Milan inside the five-star The Plein Hotel (Palazzo Melzi d'Eril, Via Daniele Manin 21, facing Giardini Montanelli) on Thursday, December 31, 2026 from 20:00 to 05:00 (minimum entry age 25+, strictly Elegant attire). All 12 official packages confirmed: New Year Formula €70 (entry from 00:30 with 1 drink of choice), Brindisi Formula €100 (entry from 23:30 with Champagne flûte + 1 drink of choice), Dinner Placée €350 per person (suggested arrival 20:00, dinner starts 20:45 by Executive Chefs Eduardo Moles and Alberto Perelli with Dom Pérignon Vintage 2018 welcome flûte and live The Philipp's Show from 21:30), 2-Guest Gran Gala Formula (Dinner + Club Table: Silver €1,000 with 1 bottle of Moët & Chandon, Gold €1,500 with 1 bottle of Dom Pérignon, Platinum €2,500 with 1 Magnum of Dom Pérignon), and Club Table Formula from 00:30 with 100% minimum spend convertible into bottles chosen à la carte (€400 entry-level bottle: Basic 4p €1,000, Premium 4p €1,500, Classic 8p €2,000, Deluxe 8p €3,000, VIP Stage 4p €5,000, VIP Stage 8p €10,000). Reservations are confirmed exclusively upon full payment via encrypted checkout on nightlifemilan.com (+20% Concierge Service & Transaction Fees, supporting Klarna, Scalapay, Affirm, and Clearpay) or via WhatsApp Concierge +39 351 912 7047 with an official card payment link.",
    "musicAndFormat": "The Philipp's Show Live Dinner Performance (from 21:30) & Luxury Vocal House, Afro-House, Hip-Hop & R&B Club (00:00 - 05:00)",
    "dressCode": "Strictly Elegant Evening Attire · Minimum entry age: 25 years (collared shirt, blazer, and dress shoes mandatory for men)",
    "priceSummary": "New Year €70 (00:30, 1 drink) · Brindisi €100 (23:30, Flûte + 1 drink) · Dinner Placée €350 · 2p Gran Gala €1,000 / €1,500 / €2,500 · Club Tables €1,000 - €10,000",
    "tiers": [
      {
        "label": "New Year Formula · After-Midnight Club Entry + 1 Drink (from 00:30)",
        "price": "€70",
        "details": "Official NYE party entry from 00:30 until 05:00 including 1 drink of your choice (minimum age 25+, elegant attire). Direct online checkout (+20% Concierge Service & Transaction Fees) or WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Champagne Flûte + 1 Drink & Club (from 23:30)",
        "price": "€100",
        "details": "Entry from 23:30 including a Champagne flûte for the midnight toast + 1 drink of your choice and clubbing until 05:00 (25+). Direct online checkout (+20% Concierge Service & Transaction Fees) or WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Seated NYE Gala Dinner & Show (20:00 / 20:45)",
        "price": "€350",
        "details": "Seated NYE tasting menu by Executive Chefs Eduardo Moles and Alberto Perelli (suggested arrival 20:00, dinner starts 20:45, live The Philipp's Show from 21:30): Dom Pérignon Vintage 2018 welcome flûte + 4 amuse-bouches, Crab cake & Italian caviar, Langoustine risotto, Wagyu black-truffle ravioli, Lobster with bergamot bouillabaisse, Artisanal panettone, and late-night Cotechino with lentils (other beverages à la carte)."
      },
      {
        "label": "Gran Gala Formula · Silver (2 Guests · Dinner + Moët & Chandon Club Table)",
        "price": "€1,000 (for 2 guests)",
        "details": "Complete 2-guest package: NYE Gala Dinner (20:00 arrival / 20:45 start) with live show + reserved Club Table including 1 bottle of Moët & Chandon."
      },
      {
        "label": "Gran Gala Formula · Gold (2 Guests · Dinner + Dom Pérignon Club Table)",
        "price": "€1,500 (for 2 guests)",
        "details": "Upgraded 2-guest package: NYE Gala Dinner (20:00 arrival / 20:45 start) + reserved Gold Club Table including 1 bottle of Dom Pérignon."
      },
      {
        "label": "Gran Gala Formula · Platinum (2 Guests · Dinner + Magnum Dom Pérignon Table)",
        "price": "€2,500 (for 2 guests)",
        "details": "Flagship 2-guest couture package: front-row NYE Gala Dinner + reserved Platinum Club Table including 1 Magnum bottle of Dom Pérignon."
      },
      {
        "label": "Club Table Formula · Basic Table (up to 4 guests · from 00:30)",
        "price": "€1,000 (max 4 guests)",
        "details": "After-dinner VIP club table from 00:30 to 05:00 for up to 4 guests, with 100% minimum spend convertible into bottles chosen à la carte (entry-level bottle €400)."
      },
      {
        "label": "Club Table Formula · Premium Table (up to 4 guests · from 00:30)",
        "price": "€1,500 (max 4 guests)",
        "details": "Premium VIP table from 00:30 to 05:00 for up to 4 guests, 100% convertible into bottles chosen à la carte (entry-level bottle €400)."
      },
      {
        "label": "Club Table Formula · Classic Table (up to 8 guests · from 00:30)",
        "price": "€2,000 (max 8 guests)",
        "details": "Classic VIP table from 00:30 to 05:00 for up to 8 guests, 100% convertible into bottles chosen à la carte (entry-level bottle €400)."
      },
      {
        "label": "Club Table Formula · Deluxe Table (up to 8 guests · from 00:30)",
        "price": "€3,000 (max 8 guests)",
        "details": "Deluxe VIP booth from 00:30 to 05:00 for up to 8 guests in a high-visibility zone, 100% convertible into bottles chosen à la carte (entry-level bottle €400)."
      },
      {
        "label": "Club Table Formula · VIP Stage (up to 4 guests · from 00:30)",
        "price": "€5,000 (max 4 guests)",
        "details": "Stage-side Super VIP booth beside the DJ console from 00:30 to 05:00 for up to 4 guests, 100% convertible into bottles chosen à la carte."
      },
      {
        "label": "Club Table Formula · VIP Stage (up to 8 guests · from 00:30)",
        "price": "€10,000 (max 8 guests)",
        "details": "Flagship Super VIP Stage booth beside the DJ console from 00:30 to 05:00 for up to 8 guests, 100% convertible into bottles chosen à la carte."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milan (25+)",
      "Thursday, December 31, 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year €70 (00:30, 1 drink) · Brindisi €100 (23:30, Flûte + 1 drink) · Dinner Placée €350 · 2p Gran Gala €1,000 / €1,500 / €2,500 · Club Tables €1,000 - €10,000",
      "Reservations at Philipp's Milan (Via Daniele Manin 21) are confirmed exclusively upon full payment through our encrypted checkout on nightlifemilan.com (+20% Concierge Service & Transaction Fees, including Klarna, Scalapay, Affirm, and Clearpay) or via WhatsApp Concierge +39 351 912 7047 with an official card payment link."
    ],
    "sourceBasis": "Official Philipp's Milan NYE 2027 Brochure (Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year €70 (00:30, 1 drink) · Brindisi €100 (23:30, Flûte + 1 drink) · Dinner Placée €350 · 2p Gran Gala €1,000 / €1,500 / €2,500 · Club Tables €1,000 - €10,000. Reservations at Philipp's Milan (Via Daniele Manin 21) are confirmed exclusively upon full payment through our encrypted checkout on nightlifemilan.com (+20% Concierge Service & Transaction Fees, including Klarna, Scalapay, Affirm, and Clearpay) or via WhatsApp Concierge +39 351 912 7047 with an official card payment link.",
    "scheduleHeading": "Official December 31 Schedule · Philipp's Milan",
    "schedule": [
      {
        "time": "20:00",
        "label": "Suggested arrival for Dinner Placée (€350) & 2-Guest Gran Gala · Dom Pérignon Vintage 2018 welcome flûte & 4 amuse-bouches"
      },
      {
        "time": "20:45",
        "label": "NYE Gala Dinner service begins by Executive Chefs Eduardo Moles and Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show: live vocalists and choreographed dinner performance"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (€100 · Champagne flûte + 1 drink of choice) arrival"
      },
      {
        "time": "00:00",
        "label": "2027 Midnight Countdown Toast & Philipp's Club opening"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (€70 · 1 drink), Club Table Formula (€1,000 - €10,000 convertible à la carte, €400 entry bottle) & late-night Cotechino with lentils"
      }
    ],
    "menusHeading": "Official NYE 2027 Gala Menu & Package Boards (€350 Dinner Placée)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · €350 per person (The Philipp's Show)",
        "price": "€350",
        "subtitle": "Created by Executive Chefs Eduardo Moles and Alberto Perelli · Arrival 20:00 · Dinner 20:45 · Minimum Age 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Created by Executive Chefs Eduardo Moles and Alberto Perelli · Dom Pérignon Vintage 2018 welcome flûte included (other beverages à la carte)"
          },
          {
            "course": "DINNER & SHOW SCHEDULE",
            "dish": "Suggested arrival 20:00 (8:00 pm) · Dinner starts 20:45 (8:45 pm) · Live dinner performance The Philipp's Show from 21:30 (9:30 pm)"
          },
          {
            "course": "DRESS CODE & MINIMUM AGE",
            "dish": "Strictly Elegant attire required · Minimum entry age: 25 years (dietary requirements or allergies must be reported by December 15, 2026)"
          }
        ],
        "beverages": "Dom Pérignon Vintage 2018 welcome flûte included; additional beverages are chosen à la carte for Dinner Placée. 2-Guest Gran Gala packages also include your Club Table bottle (Moët & Chandon for Silver, Dom Pérignon for Gold, Dom Pérignon Magnum for Platinum). EU allergens 1-14 listed on menu; please report dietary needs by December 15, 2026.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · €350 per person (The Philipp's Show) · Philipp's Milan"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Official New Year's Eve 2027 Tasting Menu",
        "price": "€350 (per person)",
        "subtitle": "Dom Pérignon Vintage 2018 Welcome + 4 Amuse-Bouches, Starter, 3 Main Dishes, Artisanal Panettone & Late-Night Lentils",
        "courses": [
          {
            "course": "WELCOME",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun with smoked salmon and guacamole (1,3,4,7,12) · Veal mondeghili with saffron mayonnaise (1,3,5,7,12) · Parmesan puff and truffle (1,3,7) · Sour cream macaron, candied lemon and Italian caviar (3,4,7,12)"
          },
          {
            "course": "STARTER",
            "dish": "Crab cake, sea lettuce and Italian caviar (1,2,3,4,7,8)"
          },
          {
            "course": "MAIN DISHES",
            "dish": "Langoustine risotto, lemon and rosemary (2,7,9,12) · Wagyu ravioli, black truffle, whipped butter and Parmesan (1,3,7,9) · Lobster, potato mille-feuille and bergamot bouillabaisse (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Our handmade artisanal panettone with its creams (1,3,7,8)"
          },
          {
            "course": "LATE AT NIGHT",
            "dish": "Traditional cotechino with lentils (7,8,12)"
          }
        ],
        "beverages": "Dom Pérignon Vintage 2018 welcome flûte included; additional beverages are chosen à la carte for Dinner Placée. 2-Guest Gran Gala packages also include your Club Table bottle (Moët & Chandon for Silver, Dom Pérignon for Gold, Dom Pérignon Magnum for Platinum). EU allergens 1-14 listed on menu; please report dietary needs by December 15, 2026.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Official New Year's Eve 2027 Tasting Menu · Philipp's Milan"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Official Gran Gala, Brindisi, New Year & Club Table Formulas",
        "price": "€70 - €10,000",
        "subtitle": "2-Guest Gran Gala (Moët / Dom Pérignon / Magnum) · Brindisi €100 (23:30) · New Year €70 (00:30) · Club Tables 00:30 (€400 entry bottle)",
        "courses": [
          {
            "course": "GRAN GALA FORMULA (2 GUESTS)",
            "dish": "Silver €1,000 (Dinner + Club Table with 1 bottle of Moët & Chandon) · Gold €1,500 (Dinner + Club Table with 1 bottle of Dom Pérignon) · Platinum €2,500 (Dinner + Club Table with 1 Magnum of Dom Pérignon)"
          },
          {
            "course": "BRINDISI (23:30) & NEW YEAR (00:30)",
            "dish": "Brindisi Formula €100 per person (entry from 23:30, Champagne flûte + 1 drink of choice) · New Year Formula €70 per person (entry from 00:30, 1 drink of choice)"
          },
          {
            "course": "CLUB TABLE FORMULA (FROM 00:30)",
            "dish": "Minimum spend 100% convertible into bottles chosen à la carte (entry-level bottle €400): Basic 4p €1,000 · Premium 4p €1,500 · Classic 8p €2,000 · Deluxe 8p €3,000 · VIP Stage 4p €5,000 · VIP Stage 8p €10,000"
          }
        ],
        "beverages": "Reservations at Philipp's Milan (Via Daniele Manin 21) are confirmed exclusively upon full payment through our encrypted checkout on nightlifemilan.com (+20% Concierge Service & Transaction Fees, including Klarna, Scalapay, Affirm, and Clearpay) or via WhatsApp Concierge +39 351 912 7047 with an official card payment link.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Official Gran Gala, Brindisi, New Year & Club Table Formulas · Philipp's Milan"
      }
    ],
    "conditionsHeading": "Entry (25+), Booking & Payment Conditions · Philipp's Milan",
    "conditions": [
      "Reservations at Philipp's Milan (Via Daniele Manin 21) are confirmed exclusively upon full payment through our encrypted checkout on nightlifemilan.com (+20% Concierge Service & Transaction Fees, including Klarna, Scalapay, Affirm, and Clearpay) or via WhatsApp Concierge +39 351 912 7047 with an official card payment link.",
      "Minimum age 25+, Elegant dress code & dinner punctuality: entry requires elegant evening attire and a minimum age of 25. For dinner guests (suggested arrival 20:00, dinner starts 20:45), late arrivals cannot be guaranteed availability of all courses on the menu.",
      "Allergies by December 15 & cancellation policy: any dietary requirements, intolerances, or allergies must be reported no later than December 15, 2026 in the checkout notes or via WhatsApp +39 351 912 7047. Confirmed bookings are non-refundable in the event of cancellation."
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "What are the official NYE 2027 prices and packages at Philipp's Milan?",
        "a": "For December 31, 2026 at Philipp's Milan (Via Daniele Manin 21, minimum age 25+): New Year Formula €70 (from 00:30 with 1 drink), Brindisi Formula €100 (from 23:30 with Champagne flûte + 1 drink), Dinner Placée €350 per person (20:00 arrival / 20:45 start with Dom Pérignon Vintage 2018 welcome flûte and The Philipp's Show), 2-Guest Gran Gala (Dinner + Club Table: Silver €1,000 with Moët & Chandon, Gold €1,500 with Dom Pérignon, Platinum €2,500 with Magnum Dom Pérignon), and Club Tables from 00:30 convertible à la carte (Basic 4p €1,000, Premium 4p €1,500, Classic 8p €2,000, Deluxe 8p €3,000, VIP Stage 4p €5,000, VIP Stage 8p €10,000; entry bottle €400)."
      },
      {
        "q": "What is on the official NYE 2027 menu at Philipp's Milan?",
        "a": "Created by Executive Chefs Eduardo Moles and Alberto Perelli, the menu opens with a Flûte of Dom Pérignon Vintage 2018, smoked salmon & guacamole mini bun, veal mondeghili with saffron mayo, Parmesan truffle puff, and sour cream macaron with Italian caviar; Starter of Crab cake with sea lettuce and Italian caviar; Main Dishes of Langoustine risotto with lemon & rosemary, Wagyu ravioli with black truffle, and Lobster with potato mille-feuille & bergamot bouillabaisse; Artisanal handmade panettone with creams; and late-night Cotechino with lentils."
      },
      {
        "q": "How do booking and payment work for Philipp's Milan?",
        "a": "Reservations are confirmed exclusively upon full prepayment via encrypted online checkout on nightlifemilan.com (+20% Concierge Service & Transaction Fees, supporting Klarna, Scalapay, Affirm, and Clearpay) or via WhatsApp Concierge +39 351 912 7047 with a secure card payment link."
      },
      {
        "q": "What are the minimum age, dress code, and dietary deadline rules?",
        "a": "Minimum entry age is 25 years and strictly Elegant attire is required (collared shirt, blazer, and dress shoes for men). Any food allergies or intolerances must be communicated by December 15, 2026. Late arrivals after 20:45 cannot be guaranteed all menu courses; confirmed bookings are non-refundable."
      },
      {
        "q": "How much is the cover charge and À la Carte Menu on regular nights at Philipp's Restaurant?",
        "a": "For Autumn/Winter 2026, standard restaurant cover is €10 and Dinner Show cover is €35 (75 cl water €10). Starters run €20-€44, first courses €28-€48, sea & land mains €40-€140, Josper grill €48-€360, Sushi & Rolls €10-€40, and Special Show creations €210-€1,400."
      }
    ]
  },
  "it": {
    "title": "Capodanno 2027 Philipp's Milano (The Plein Hotel): Dinner Placée 350€, Formule da 70€ & Tavoli VIP",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Porta Nuova / Brera, Milano) · 31 dicembre 2026 (20:00 - 05:00 · 25+)",
    "description": "Capodanno 2027 al Philipp's Milano dentro The Plein Hotel (Palazzo Melzi d'Eril, Via Daniele Manin 21, di fronte ai Giardini Montanelli tra Porta Nuova e Brera) giovedì 31 dicembre 2026 dalle 20:00 alle 05:00 (età minima 25 anni, dress code Elegante). Tutte le 12 formule ufficiali confermate: New Year Formula 70€ (ingresso dalle 00:30 con 1 drink a scelta), Brindisi Formula 100€ (ingresso dalle 23:30 con Flûte di Champagne + 1 drink a scelta), Dinner Placée 350€ a persona (arrivo 20:00, inizio cena 20:45 con menù degustazione degli Executive Chef Eduardo Moles e Alberto Perelli, Flûte Dom Pérignon Vintage 2018 di benvenuto e spettacolo live The Philipp's Show dalle 21:30), Gran Gala Formula per 2 persone (Cena + Tavolo Club riservato: Silver 1.000€ con 1 bottiglia di Moët & Chandon, Gold 1.500€ con 1 bottiglia di Dom Pérignon, Platinum 2.500€ con 1 Magnum di Dom Pérignon) e Tavolo Club Formula dalle 00:30 con spesa minima interamente convertibile à la carte (bottiglia entry level 400€: Basic 4p 1.000€, Premium 4p 1.500€, Classic 8p 2.000€, Deluxe 8p 3.000€, VIP Stage 4p 5.000€, VIP Stage 8p 10.000€). Prenotazione confermata esclusivamente al saldo integrale tramite checkout sicuro su nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, anche con Klarna, Scalapay, Affirm e Clearpay) oppure tramite Concierge WhatsApp +39 351 912 7047 con link ufficiale di pagamento con carta.",
    "musicAndFormat": "The Philipp's Show Dinner Show Live (dalle 21:30) e Luxury Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Elegante obbligatorio · Età minima per l'accesso: 25 anni (camicia, blazer e scarpe eleganti obbligatori per l'uomo)",
    "priceSummary": "New Year 70€ (00:30, 1 drink) · Brindisi 100€ (23:30, Flûte + 1 drink) · Dinner Placée 350€ · Gran Gala 2p 1.000€ / 1.500€ / 2.500€ · Tavoli Club 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Ingresso Party Dopocena + 1 Drink (dalle 00:30)",
        "price": "70 €",
        "details": "Ingresso ufficiale dalle 00:30 alle 05:00 con 1 drink a scelta incluso (età minima 25 anni, dress code elegante). Acquisto diretto al checkout (+20% Servizio di Conciergerie & Transaction Fees) o via Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Flûte di Champagne + 1 Drink & Club (dalle 23:30)",
        "price": "100 €",
        "details": "Ingresso dalle 23:30 con Flûte di Champagne per il brindisi di mezzanotte + 1 drink a scelta e serata club fino alle 05:00 (25+). Acquisto diretto al checkout (+20% Servizio di Conciergerie & Transaction Fees) o via Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Cenone NYE & The Philipp's Show (20:00 / 20:45)",
        "price": "350 €",
        "details": "Cenone servito a cura degli Executive Chef Eduardo Moles e Alberto Perelli (arrivo consigliato 20:00, inizio cena 20:45, spettacolo live The Philipp's Show dalle 21:30): Welcome Flûte Dom Pérignon Vintage 2018 + 4 finger, Crab cake e caviale italiano, Risotto scampi, Raviolo di Wagyu al tartufo nero, Astice alla bouillabaisse al bergamotto, Panettone artigianale e Cotechino con lenticchie a tarda notte (altre bevande à la carte)."
      },
      {
        "label": "Gran Gala Formula · Silver (2 Ospiti · Cena + Tavolo Club Moët & Chandon)",
        "price": "1.000 € (per 2 ospiti)",
        "details": "Pacchetto completo per 2 persone: Cenone NYE (arrivo 20:00, inizio 20:45) con The Philipp's Show + Tavolo Club riservato con 1 bottiglia di Moët & Chandon inclusa."
      },
      {
        "label": "Gran Gala Formula · Gold (2 Ospiti · Cena + Tavolo Club Dom Pérignon)",
        "price": "1.500 € (per 2 ospiti)",
        "details": "Pacchetto superiore per 2 persone: Cenone NYE (arrivo 20:00, inizio 20:45) + Tavolo Club Gold riservato con 1 bottiglia di Dom Pérignon inclusa."
      },
      {
        "label": "Gran Gala Formula · Platinum (2 Ospiti · Cena + Tavolo Club Magnum Dom Pérignon)",
        "price": "2.500 € (per 2 ospiti)",
        "details": "Pacchetto ammiraglio per 2 persone: Cenone NYE in prima fila + Tavolo Club Platinum riservato con 1 bottiglia Magnum di Dom Pérignon inclusa."
      },
      {
        "label": "Tavolo Club Formula · Basic Table (fino a 4 ospiti · dalle 00:30)",
        "price": "1.000 € (max 4 ospiti)",
        "details": "Tavolo riservato dopo cena dalle 00:30 alle 05:00 per massimo 4 persone, con spesa minima interamente convertibile in bottiglie scelte à la carte (bottiglia entry level 400 €)."
      },
      {
        "label": "Tavolo Club Formula · Premium Table (fino a 4 ospiti · dalle 00:30)",
        "price": "1.500 € (max 4 ospiti)",
        "details": "Tavolo Premium dalle 00:30 alle 05:00 per massimo 4 persone, interamente convertibile in bottiglie scelte à la carte (bottiglia entry level 400 €)."
      },
      {
        "label": "Tavolo Club Formula · Classic Table (fino a 8 ospiti · dalle 00:30)",
        "price": "2.000 € (max 8 ospiti)",
        "details": "Tavolo Classic dalle 00:30 alle 05:00 per gruppi fino a 8 persone, interamente convertibile in bottiglie scelte à la carte (bottiglia entry level 400 €)."
      },
      {
        "label": "Tavolo Club Formula · Deluxe Table (fino a 8 ospiti · dalle 00:30)",
        "price": "3.000 € (max 8 ospiti)",
        "details": "Tavolo Deluxe dalle 00:30 alle 05:00 per gruppi fino a 8 persone in area rialzata, 100% convertibile in bottiglie à la carte (bottiglia entry level 400 €)."
      },
      {
        "label": "Tavolo Club Formula · VIP Stage (fino a 4 ospiti · dalle 00:30)",
        "price": "5.000 € (max 4 ospiti)",
        "details": "Postazione Super VIP Stage accanto alla console DJ dalle 00:30 alle 05:00 per massimo 4 persone, 100% convertibile in bottiglie à la carte."
      },
      {
        "label": "Tavolo Club Formula · VIP Stage (fino a 8 ospiti · dalle 00:30)",
        "price": "10.000 € (max 8 ospiti)",
        "details": "Tavolo ammiraglio Super VIP Stage accanto alla console DJ dalle 00:30 alle 05:00 per gruppi fino a 8 persone, 100% convertibile in bottiglie à la carte."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milano (25+)",
      "Giovedì 31 dicembre 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30, 1 drink) · Brindisi 100€ (23:30, Flûte + 1 drink) · Dinner Placée 350€ · Gran Gala 2p 1.000€ / 1.500€ / 2.500€ · Tavoli Club 1.000€ - 10.000€",
      "La prenotazione al Philipp's Milano (Via Daniele Manin 21) è confermata esclusivamente al saldo integrale tramite checkout online su nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm e Afterpay/Clearpay) oppure tramite Concierge WhatsApp +39 351 912 7047 con link di pagamento sicuro con carta."
    ],
    "sourceBasis": "Brochure ufficiale Capodanno 2027 Philipp's Milano (Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30, 1 drink) · Brindisi 100€ (23:30, Flûte + 1 drink) · Dinner Placée 350€ · Gran Gala 2p 1.000€ / 1.500€ / 2.500€ · Tavoli Club 1.000€ - 10.000€. La prenotazione al Philipp's Milano (Via Daniele Manin 21) è confermata esclusivamente al saldo integrale tramite checkout online su nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm e Afterpay/Clearpay) oppure tramite Concierge WhatsApp +39 351 912 7047 con link di pagamento sicuro con carta.",
    "scheduleHeading": "Programma Ufficiale 31 Dicembre · Philipp's Milano",
    "schedule": [
      {
        "time": "20:00",
        "label": "Arrivo consigliato ospiti Dinner Placée (350€) e Gran Gala (2p) · Welcome con Flûte Dom Pérignon Vintage 2018 e 4 amuse-bouche"
      },
      {
        "time": "20:45",
        "label": "Inizio Cenone di Capodanno firmato dagli Executive Chef Eduardo Moles e Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show: spettacolo vocale e coreografico dal vivo durante la cena"
      },
      {
        "time": "23:30",
        "label": "Ingresso ospiti Brindisi Formula (100€ · Flûte di Champagne + 1 drink a scelta)"
      },
      {
        "time": "00:00",
        "label": "Conto alla rovescia di Mezzanotte 2027 e apertura Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "Ingresso New Year Formula (70€ · 1 drink), Tavoli Club (1.000€ - 10.000€ convertibili à la carte, bottiglia base 400€) e Cotechino con lenticchie a tarda notte"
      }
    ],
    "menusHeading": "Menù Ufficiale Capodanno 2027 & Tavole Formule (350 € Dinner Placée)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € a persona (The Philipp's Show)",
        "price": "350 €",
        "subtitle": "A cura degli Executive Chef Eduardo Moles e Alberto Perelli · Arrivo 20:00 · Inizio cena 20:45 · Età 25+",
        "courses": [
          {
            "course": "CHEF & CUCINA",
            "dish": "A cura degli Executive Chef Eduardo Moles e Alberto Perelli · Flûte Dom Pérignon Vintage 2018 di benvenuto incluso (altre bevande à la carte)"
          },
          {
            "course": "ORARI CENA & SHOW",
            "dish": "Arrivo consigliato ore 20:00 · Inizio cena ore 20:45 · Durante la cena spettacolo dal vivo The Philipp's Show (dalle 21:30)"
          },
          {
            "course": "DRESS CODE & ETÀ MINIMA",
            "dish": "Abbigliamento Elegante obbligatorio · Età minima per l'accesso: 25 anni (intolleranze alimentari da comunicare entro il 15 dicembre 2026)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 incluso nel benvenuto; altre bevande non incluse nella Dinner Placée (da scegliere à la carte). Nelle formule Gran Gala per 2 persone è inclusa anche la bottiglia al Tavolo Club (Moët & Chandon su Silver, Dom Pérignon su Gold, Magnum Dom Pérignon su Platinum). Allergeni UE 1-14 indicati su ogni portata; intolleranze da comunicare entro il 15 dicembre 2026.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € a persona (The Philipp's Show) · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Menù di Gala Capodanno 2027 · Percorso Completo",
        "price": "350 € (a persona)",
        "subtitle": "Welcome Dom Pérignon Vintage 2018 + 4 Amuse-Bouche, Antipasto, 3 Portate Principali, Dessert & Cotechino a tarda notte",
        "courses": [
          {
            "course": "CALICE DI BENVENUTO & AMUSE-BOUCHE · WELCOME",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun con salmone affumicato e guacamole (1,3,4,7,12) · Mondeghili di vitello e maionese allo zafferano (1,3,5,7,12) · Bignè al parmigiano e tartufo (1,3,7) · Macaron panna acida, limone candito e caviale italiano (3,4,7,12)"
          },
          {
            "course": "ANTIPASTO · STARTER",
            "dish": "Crab cake, lattuga di mare e caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "PORTATE PRINCIPALI · MAIN DISHES",
            "dish": "Risotto scampi, limone e rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato e parmigiano (1,3,7,9) · Astice, millefoglie di patate e bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DOLCE · DESSERT",
            "dish": "Panettone artigianale di nostra produzione e le sue creme (1,3,7,8)"
          },
          {
            "course": "A TARDA NOTTE",
            "dish": "Cotechino e lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 incluso nel benvenuto; altre bevande non incluse nella Dinner Placée (da scegliere à la carte). Nelle formule Gran Gala per 2 persone è inclusa anche la bottiglia al Tavolo Club (Moët & Chandon su Silver, Dom Pérignon su Gold, Magnum Dom Pérignon su Platinum). Allergeni UE 1-14 indicati su ogni portata; intolleranze da comunicare entro il 15 dicembre 2026.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Menù di Gala Capodanno 2027 · Percorso Completo · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Riepilogo Ufficiale Formule Gran Gala, Brindisi, New Year & Tavoli Club",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala 2p (Moët / Dom Pérignon / Magnum) · Brindisi 100€ (23:30) · New Year 70€ (00:30) · Tavoli Club 00:30 (bottiglia base 400€)",
        "courses": [
          {
            "course": "GRAN GALA FORMULA (2 PERSONE)",
            "dish": "Silver 1.000 € (Cena + Tavolo Club con 1 bottiglia di Moët & Chandon) · Gold 1.500 € (Cena + Tavolo Club con 1 bottiglia di Dom Pérignon) · Platinum 2.500 € (Cena + Tavolo Club con 1 bottiglia Magnum di Dom Pérignon)"
          },
          {
            "course": "BRINDISI (23:30) & NEW YEAR (00:30)",
            "dish": "Brindisi Formula 100 € a persona (ingresso dalle 23:30, Flûte di Champagne + 1 drink a scelta) · New Year Formula 70 € a persona (ingresso dalle 00:30, 1 drink a scelta)"
          },
          {
            "course": "TAVOLO CLUB FORMULA (DALLE 00:30)",
            "dish": "Spesa minima interamente convertibile in bottiglie à la carte (bottiglia entry level 400 €): Basic 4p 1.000 € · Premium 4p 1.500 € · Classic 8p 2.000 € · Deluxe 8p 3.000 € · VIP Stage 4p 5.000 € · VIP Stage 8p 10.000 €"
          }
        ],
        "beverages": "La prenotazione al Philipp's Milano (Via Daniele Manin 21) è confermata esclusivamente al saldo integrale tramite checkout online su nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm e Afterpay/Clearpay) oppure tramite Concierge WhatsApp +39 351 912 7047 con link di pagamento sicuro con carta.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Riepilogo Ufficiale Formule Gran Gala, Brindisi, New Year & Tavoli Club · Philipp's Milano"
      }
    ],
    "conditionsHeading": "Condizioni di Accesso (25+), Prenotazione e Pagamento · Philipp's Milano",
    "conditions": [
      "La prenotazione al Philipp's Milano (Via Daniele Manin 21) è confermata esclusivamente al saldo integrale tramite checkout online su nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm e Afterpay/Clearpay) oppure tramite Concierge WhatsApp +39 351 912 7047 con link di pagamento sicuro con carta.",
      "Età minima 25 anni, dress code Elegante e puntualità cena: l'accesso è riservato ai maggiori di 25 anni con abbigliamento elegante. Per le formule con cena (arrivo consigliato ore 20:00, inizio cena ore 20:45), in caso di ritardo non è garantita la disponibilità di tutte le portate del menù.",
      "Allergie entro il 15 dicembre e politica di cancellazione: eventuali esigenze alimentari, intolleranze o allergie vanno comunicate entro e non oltre il 15 dicembre 2026 nelle note d'ordine o su WhatsApp +39 351 912 7047. In caso di annullamento da parte del cliente non è previsto rimborso."
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Quali sono i prezzi e le formule ufficiali di Capodanno 2027 al Philipp's Milano?",
        "a": "Per giovedì 31 dicembre 2026 al Philipp's Milano (Via Daniele Manin 21, età minima 25 anni): New Year Formula 70€ (dalle 00:30 con 1 drink), Brindisi Formula 100€ (dalle 23:30 con Flûte di Champagne + 1 drink), Dinner Placée 350€ a persona (arrivo 20:00, cena 20:45 con Flûte Dom Pérignon Vintage 2018 di benvenuto e The Philipp's Show), Gran Gala per 2 persone (Cena + Tavolo Club: Silver 1.000€ con Moët & Chandon, Gold 1.500€ con Dom Pérignon, Platinum 2.500€ con Magnum Dom Pérignon) e Tavoli Club dalle 00:30 convertibili à la carte (Basic 4p 1.000€, Premium 4p 1.500€, Classic 8p 2.000€, Deluxe 8p 3.000€, VIP Stage 4p 5.000€, VIP Stage 8p 10.000€; bottiglia base 400€)."
      },
      {
        "q": "Qual è il menù completo del Cenone di Capodanno 2027 al Philipp's Milano?",
        "a": "Il menù degli Executive Chef Eduardo Moles e Alberto Perelli prevede: Welcome con Flûte Dom Pérignon Vintage 2018, mini bun salmone e guacamole, mondeghili di vitello allo zafferano, bignè parmigiano e tartufo, macaron panna acida limone candito e caviale italiano; Starter Crab cake con lattuga di mare e caviale italiano; Main Dishes con Risotto scampi limone e rosmarino, Raviolo di Wagyu al tartufo nero e Astice con millefoglie di patate e bouillabaisse al bergamotto; Panettone artigianale con le sue creme e, a tarda notte, Cotechino e lenticchie."
      },
      {
        "q": "Come funzionano prenotazione e pagamento per il Philipp's Milano?",
        "a": "La prenotazione è confermata esclusivamente al saldo integrale tramite il checkout sicuro di nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, anche con Klarna, Scalapay, Affirm e Clearpay) oppure tramite Concierge WhatsApp +39 351 912 7047 con link sicuro di pagamento elettronico."
      },
      {
        "q": "Qual è l'età minima, il dress code e entro quando segnalare allergie o intolleranze?",
        "a": "L'età minima per l'accesso è di 25 anni ed è obbligatorio un abbigliamento Elegante (camicia, blazer e scarpe eleganti per l'uomo). Eventuali allergie o intolleranze vanno comunicate entro il 15 dicembre 2026 nelle note d'ordine o via WhatsApp +39 351 912 7047. In caso di ritardo rispetto alle 20:45 non è garantita l'uscita di tutte le portate; nessun rimborso in caso di annullamento."
      },
      {
        "q": "Quanto costano il coperto e il menù à la carte nelle serate ordinarie del Ristorante Philipp's?",
        "a": "Nel menù Autunno/Inverno 2026 il coperto ristorante è 10€ e il coperto con Dinner Show è 35€ (acqua 75 cl 10€). Antipasti 20€-44€, primi 28€-48€, secondi di mare e terra 40€-140€, griglia Josper 48€-360€, Sushi & Rolls 10€-40€ e piatti Special Show da 210€ a 1.400€."
      }
    ]
  },
  "es": {
    "title": "Nochevieja 2027 Philipp's Milán (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milán) · Jueves 31 de diciembre de 2026 (20:00 - 05:00 · 25+)",
    "description": "Nochevieja 2027 @ Philipp's Milán (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milán · 25+) · Jueves 31 de diciembre de 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (para 2 personas) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047.",
    "musicAndFormat": "Cena Espectáculo The Philipp's Show en vivo (21:30 - 00:00) y Luxury Club House, Afro-House, Hip-Hop y R&B (00:00 - 05:00)",
    "dressCode": "Alta Costura y Etiqueta de Noche (camisa, blazer y zapatos de vestir obligatorios para caballeros) · 25+",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (para 2 personas) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Entrada Fiesta Post-Medianoche + 1 Drink",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milán). Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Brindis de Medianoche y Club (23:30 · Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milán). Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Cena Servida en el Restaurante Philipp's (20:00 / 20:45)",
        "price": "350 € (por persona)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Puntualidad en la cena: en caso de llegada tardía, la cocina no puede garantizar la disponibilidad de todos los platos del menú; se ruega máxima puntualidad a las 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Cena de Gala + Mesa Club + Moët & Chandon (para 2 personas)",
        "price": "1.000 € (para 2 personas)",
        "details": "20:00 / 20:45 - 05:00 · Cena de Gala + Mesa Club + 1 Moët & Chandon (para 2 personas). Puntualidad en la cena: en caso de llegada tardía, la cocina no puede garantizar la disponibilidad de todos los platos del menú; se ruega máxima puntualidad a las 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Cena de Gala + Mesa Club + Dom Pérignon (para 2 personas)",
        "price": "1.500 € (para 2 personas)",
        "details": "20:00 / 20:45 - 05:00 · Cena de Gala + Mesa Club + 1 Dom Pérignon (para 2 personas). Puntualidad en la cena: en caso de llegada tardía, la cocina no puede garantizar la disponibilidad de todos los platos del menú; se ruega máxima puntualidad a las 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Cena de Gala + Mesa Club + Magnum Dom Pérignon (para 2 personas)",
        "price": "2.500 € (para 2 personas)",
        "details": "20:00 / 20:45 - 05:00 · Cena de Gala + Mesa Club + 1 Magnum Dom Pérignon (para 2 personas). Puntualidad en la cena: en caso de llegada tardía, la cocina no puede garantizar la disponibilidad de todos los platos del menú; se ruega máxima puntualidad a las 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Mesa VIP Club (máx. 4 personas · 00:30)",
        "price": "1.000 € (máx. 4 personas)",
        "details": "00:30 - 05:00 · Basic (máx. 4 personas) · 100% à la carte (400 €+). Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Premium Table · Mesa VIP Club (máx. 4 personas · 00:30)",
        "price": "1.500 € (máx. 4 personas)",
        "details": "00:30 - 05:00 · Premium (máx. 4 personas) · 100% à la carte (400 €+). Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Classic Table · Mesa VIP Club (máx. 8 personas · 00:30)",
        "price": "2.000 € (máx. 8 personas)",
        "details": "00:30 - 05:00 · Classic (máx. 8 personas) · 100% à la carte (400 €+). Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Mesa VIP Club (máx. 8 personas · 00:30)",
        "price": "3.000 € (máx. 8 personas)",
        "details": "00:30 - 05:00 · Deluxe (máx. 8 personas) · 100% à la carte (400 €+). Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Mesa VIP Club (máx. 4 personas · 00:30)",
        "price": "5.000 € (máx. 4 personas)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (máx. 4 personas) · 100% à la carte. Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Mesa VIP Club (máx. 8 personas · 00:30)",
        "price": "10.000 € (máx. 8 personas)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (máx. 8 personas) · 100% à la carte. Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milán (25+)",
      "Jueves 31 de diciembre de 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (para 2 personas) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milán (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (para 2 personas) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047.",
    "scheduleHeading": "Programa del 31 de Diciembre · Philipp's Milán",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (para 2 personas)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Menú Oficial de Nochevieja 2027 y Fórmulas (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € por persona",
        "price": "350 € (por persona)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € por persona · Philipp's Milán"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Menú Degustación Nochevieja 2027 · Chefs Eduardo Moles y Alberto Perelli",
        "price": "350 € (por persona)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "BIENVENIDA",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "ENTRANTE",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "PLATOS PRINCIPALES",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "DE MADRUGADA",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (para 2 personas): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Menú Degustación Nochevieja 2027 · Chefs Eduardo Moles y Alberto Perelli · Philipp's Milán"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Fórmulas Oficiales Gran Gala, Brindisi, New Year y Mesas Club",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (para 2 personas) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (para 2 personas)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (máx. 4 personas) · Premium 1.500 € (máx. 4 personas) · Classic 2.000 € (máx. 8 personas) · Deluxe 3.000 € (máx. 8 personas) · VIP Stage 5.000 € (máx. 4 personas) / 10.000 € (máx. 8 personas) · Entry bottle 400 €"
          }
        ],
        "beverages": "Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Fórmulas Oficiales Gran Gala, Brindisi, New Year y Mesas Club · Philipp's Milán"
      }
    ],
    "conditionsHeading": "Condiciones de Reserva y Pago Online · Philipp's Milán",
    "conditions": [
      "Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047.",
      "Puntualidad en la cena: en caso de llegada tardía, la cocina no puede garantizar la disponibilidad de todos los platos del menú; se ruega máxima puntualidad a las 20:00 / 20:45.",
      "Política de cancelación y alergias: las reservas confirmadas no son reembolsables en caso de anulación del cliente. Indica alergias o intolerancias al reservar o por WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "¿Cuáles son los precios oficiales de Nochevieja 2027 en Philipp's Milán?",
        "a": "Philipp's Milán (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (para 2 personas) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "¿Cómo se reserva y se paga en Philipp's Milán (The Plein Hotel)?",
        "a": "Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047. Política de cancelación y alergias: las reservas confirmadas no son reembolsables en caso de anulación del cliente. Indica alergias o intolerancias al reservar o por WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "¿Cuánto cuesta cenar a la carta y el cubierto de The Philipp's Show?",
        "a": "Cubierto Restaurante: 10 € · Cubierto con Dinner Show (The Philipp's Show): 35 € · Agua San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "fr": {
    "title": "Réveillon du Nouvel An 2027 Philipp's Milan (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milan) · Jeudi 31 décembre 2026 (20:00 - 05:00 · 25+)",
    "description": "Réveillon du Nouvel An 2027 @ Philipp's Milan (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milan · 25+) · Jeudi 31 décembre 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pour 2 convives) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047.",
    "musicAndFormat": "Dîner-Spectacle Live The Philipp's Show (21:30 - 00:00) et Luxury Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture et Tenue de Soirée Élégante (chemise, blazer et chaussures habillées obligatoires pour les hommes) · 25+",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pour 2 convives) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Entrée Soirée Après-Minuit + 1 Drink",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milan). Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Coupe de Minuit et Club (23:30 · Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milan). Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Dîner Servi au Restaurant Philipp's (20:00 / 20:45)",
        "price": "350 € (par personne)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Ponctualité pour le dîner : en cas d'arrivée tardive, la cuisine ne peut garantir la disponibilité de tous les plats du menu ; merci d'arriver à l'heure à 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Dîner de Gala + Table Club + Moët & Chandon (pour 2 convives)",
        "price": "1.000 € (pour 2 convives)",
        "details": "20:00 / 20:45 - 05:00 · Dîner de Gala + Table Club + 1 Moët & Chandon (pour 2 convives). Ponctualité pour le dîner : en cas d'arrivée tardive, la cuisine ne peut garantir la disponibilité de tous les plats du menu ; merci d'arriver à l'heure à 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Dîner de Gala + Table Club + Dom Pérignon (pour 2 convives)",
        "price": "1.500 € (pour 2 convives)",
        "details": "20:00 / 20:45 - 05:00 · Dîner de Gala + Table Club + 1 Dom Pérignon (pour 2 convives). Ponctualité pour le dîner : en cas d'arrivée tardive, la cuisine ne peut garantir la disponibilité de tous les plats du menu ; merci d'arriver à l'heure à 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Dîner de Gala + Table Club + Magnum Dom Pérignon (pour 2 convives)",
        "price": "2.500 € (pour 2 convives)",
        "details": "20:00 / 20:45 - 05:00 · Dîner de Gala + Table Club + 1 Magnum Dom Pérignon (pour 2 convives). Ponctualité pour le dîner : en cas d'arrivée tardive, la cuisine ne peut garantir la disponibilité de tous les plats du menu ; merci d'arriver à l'heure à 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Table VIP Club (max. 4 convives · 00:30)",
        "price": "1.000 € (max. 4 convives)",
        "details": "00:30 - 05:00 · Basic (max. 4 convives) · 100% à la carte (400 €+). Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Premium Table · Table VIP Club (max. 4 convives · 00:30)",
        "price": "1.500 € (max. 4 convives)",
        "details": "00:30 - 05:00 · Premium (max. 4 convives) · 100% à la carte (400 €+). Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Classic Table · Table VIP Club (max. 8 convives · 00:30)",
        "price": "2.000 € (max. 8 convives)",
        "details": "00:30 - 05:00 · Classic (max. 8 convives) · 100% à la carte (400 €+). Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Table VIP Club (max. 8 convives · 00:30)",
        "price": "3.000 € (max. 8 convives)",
        "details": "00:30 - 05:00 · Deluxe (max. 8 convives) · 100% à la carte (400 €+). Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Table VIP Club (max. 4 convives · 00:30)",
        "price": "5.000 € (max. 4 convives)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (max. 4 convives) · 100% à la carte. Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Table VIP Club (max. 8 convives · 00:30)",
        "price": "10.000 € (max. 8 convives)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (max. 8 convives) · 100% à la carte. Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milan (25+)",
      "Jeudi 31 décembre 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pour 2 convives) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milan (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pour 2 convives) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047.",
    "scheduleHeading": "Programme du 31 Décembre · Philipp's Milan",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (pour 2 convives)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Menu Officiel du Réveillon 2027 & Formules (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € par personne",
        "price": "350 € (par personne)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € par personne · Philipp's Milan"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Menu Gastronomique du Nouvel An 2027 · Chefs Eduardo Moles & Alberto Perelli",
        "price": "350 € (par personne)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "ACCUEIL CHAMPAGNE",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "ENTRÉE",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "PLATS PRINCIPAUX",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "TARD DANS LA NUIT",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (pour 2 convives): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Menu Gastronomique du Nouvel An 2027 · Chefs Eduardo Moles & Alberto Perelli · Philipp's Milan"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Formules Officielles Gran Gala, Brindisi, New Year & Tables Club",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (pour 2 convives) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (pour 2 convives)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (max. 4 convives) · Premium 1.500 € (max. 4 convives) · Classic 2.000 € (max. 8 convives) · Deluxe 3.000 € (max. 8 convives) · VIP Stage 5.000 € (max. 4 convives) / 10.000 € (max. 8 convives) · Entry bottle 400 €"
          }
        ],
        "beverages": "Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Formules Officielles Gran Gala, Brindisi, New Year & Tables Club · Philipp's Milan"
      }
    ],
    "conditionsHeading": "Conditions de Réservation et Paiement · Philipp's Milan",
    "conditions": [
      "Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047.",
      "Ponctualité pour le dîner : en cas d'arrivée tardive, la cuisine ne peut garantir la disponibilité de tous les plats du menu ; merci d'arriver à l'heure à 20:00 / 20:45.",
      "Annulation et allergies : toute réservation confirmée est non remboursable en cas d'annulation par le client. Signalez vos allergies ou intolérances au checkout ou sur WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Quels sont les tarifs officiels du Nouvel An 2027 chez Philipp's Milan ?",
        "a": "Philipp's Milan (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pour 2 convives) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Comment réserver et régler sa soirée chez Philipp's Milan (The Plein Hotel) ?",
        "a": "Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047. Annulation et allergies : toute réservation confirmée est non remboursable en cas d'annulation par le client. Signalez vos allergies ou intolérances au checkout ou sur WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Quel est le prix du couvert et de la carte au restaurant Philipp's ?",
        "a": "Couvert Restaurant: 10 € · Couvert avec Dinner Show (The Philipp's Show): 35 € · Eau San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "de": {
    "title": "Silvester 2027 Philipp's Mailand (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Mailand) · Donnerstag, 31. Dezember 2026 (20:00 - 05:00 · 25+)",
    "description": "Silvester 2027 @ Philipp's Mailand (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Mailand · 25+) · Donnerstag, 31. Dezember 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (für 2 Gäste) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt.",
    "musicAndFormat": "The Philipp's Show Live-Dinnershow (21:30 - 00:00) & Luxury Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegante Abendgarderobe (Hemd, Sakko und Lederschuhe für Herren Pflicht) · 25+",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (für 2 Gäste) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Club-Eintritt nach Mitternacht + 1 Drink",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Mailand). Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt."
      },
      {
        "label": "Brindisi Formula · Mitternachtsanstoß & Club (23:30 · Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Mailand). Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt."
      },
      {
        "label": "Dinner Placée Formula · Gesetztes Silvesterdinner im Restaurant (20:00 / 20:45)",
        "price": "350 € (pro Person)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Pünktlichkeit zum Dinner: Bei verspäteter Ankunft kann die Küche nicht alle Gänge des Menüs garantieren; bitte erscheinen Sie pünktlich um 20:00 / 20:45 Uhr."
      },
      {
        "label": "Gran Gala Silver · Galadinner + Club-Tisch + Moët & Chandon (für 2 Gäste)",
        "price": "1.000 € (für 2 Gäste)",
        "details": "20:00 / 20:45 - 05:00 · Galadinner + Club-Tisch + 1 Moët & Chandon (für 2 Gäste). Pünktlichkeit zum Dinner: Bei verspäteter Ankunft kann die Küche nicht alle Gänge des Menüs garantieren; bitte erscheinen Sie pünktlich um 20:00 / 20:45 Uhr."
      },
      {
        "label": "Gran Gala Gold · Galadinner + Club-Tisch + Dom Pérignon (für 2 Gäste)",
        "price": "1.500 € (für 2 Gäste)",
        "details": "20:00 / 20:45 - 05:00 · Galadinner + Club-Tisch + 1 Dom Pérignon (für 2 Gäste). Pünktlichkeit zum Dinner: Bei verspäteter Ankunft kann die Küche nicht alle Gänge des Menüs garantieren; bitte erscheinen Sie pünktlich um 20:00 / 20:45 Uhr."
      },
      {
        "label": "Gran Gala Platinum · Galadinner + Club-Tisch + Magnum Dom Pérignon (für 2 Gäste)",
        "price": "2.500 € (für 2 Gäste)",
        "details": "20:00 / 20:45 - 05:00 · Galadinner + Club-Tisch + 1 Magnum Dom Pérignon (für 2 Gäste). Pünktlichkeit zum Dinner: Bei verspäteter Ankunft kann die Küche nicht alle Gänge des Menüs garantieren; bitte erscheinen Sie pünktlich um 20:00 / 20:45 Uhr."
      },
      {
        "label": "Basic Table · VIP-Clubtisch (max. 4 Gäste · 00:30)",
        "price": "1.000 € (max. 4 Gäste)",
        "details": "00:30 - 05:00 · Basic (max. 4 Gäste) · 100% à la carte (400 €+). Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt."
      },
      {
        "label": "Premium Table · VIP-Clubtisch (max. 4 Gäste · 00:30)",
        "price": "1.500 € (max. 4 Gäste)",
        "details": "00:30 - 05:00 · Premium (max. 4 Gäste) · 100% à la carte (400 €+). Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt."
      },
      {
        "label": "Classic Table · VIP-Clubtisch (max. 8 Gäste · 00:30)",
        "price": "2.000 € (max. 8 Gäste)",
        "details": "00:30 - 05:00 · Classic (max. 8 Gäste) · 100% à la carte (400 €+). Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt."
      },
      {
        "label": "Deluxe Table · VIP-Clubtisch (max. 8 Gäste · 00:30)",
        "price": "3.000 € (max. 8 Gäste)",
        "details": "00:30 - 05:00 · Deluxe (max. 8 Gäste) · 100% à la carte (400 €+). Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt."
      },
      {
        "label": "VIP Stage · VIP-Clubtisch (max. 4 Gäste · 00:30)",
        "price": "5.000 € (max. 4 Gäste)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (max. 4 Gäste) · 100% à la carte. Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt."
      },
      {
        "label": "VIP Stage · VIP-Clubtisch (max. 8 Gäste · 00:30)",
        "price": "10.000 € (max. 8 Gäste)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (max. 8 Gäste) · 100% à la carte. Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Mailand (25+)",
      "Donnerstag, 31. Dezember 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (für 2 Gäste) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt."
    ],
    "sourceBasis": "Philipp's Mailand (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (für 2 Gäste) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt.",
    "scheduleHeading": "Programm am 31. Dezember · Philipp's Mailand",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (für 2 Gäste)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Offizielles Silvestermenü 2027 & Pakete (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € pro Person",
        "price": "350 € (pro Person)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € pro Person · Philipp's Mailand"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Silvester-Galamenü 2027 · Executive Chefs Eduardo Moles & Alberto Perelli",
        "price": "350 € (pro Person)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "EMPFANG",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "VORSPEISE",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "HAUPTGÄNGE",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "SPÄT IN DER NACHT",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (für 2 Gäste): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Silvester-Galamenü 2027 · Executive Chefs Eduardo Moles & Alberto Perelli · Philipp's Mailand"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Offizielle Formeln Gran Gala, Brindisi, New Year & Club-Tische",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (für 2 Gäste) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (für 2 Gäste)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (max. 4 Gäste) · Premium 1.500 € (max. 4 Gäste) · Classic 2.000 € (max. 8 Gäste) · Deluxe 3.000 € (max. 8 Gäste) · VIP Stage 5.000 € (max. 4 Gäste) / 10.000 € (max. 8 Gäste) · Entry bottle 400 €"
          }
        ],
        "beverages": "Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Offizielle Formeln Gran Gala, Brindisi, New Year & Club-Tische · Philipp's Mailand"
      }
    ],
    "conditionsHeading": "Buchungs- und Zahlungsbedingungen · Philipp's Mailand",
    "conditions": [
      "Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt.",
      "Pünktlichkeit zum Dinner: Bei verspäteter Ankunft kann die Küche nicht alle Gänge des Menüs garantieren; bitte erscheinen Sie pünktlich um 20:00 / 20:45 Uhr.",
      "Stornierung und Allergien: Bestätigte Buchungen sind bei Stornierung durch den Gast nicht erstattungsfähig. Bitte teilen Sie Allergien oder Unverträglichkeiten im Checkout oder per WhatsApp +39 351 912 7047 mit. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Was kostet Silvester 2027 im Philipp's Mailand (The Plein Hotel)?",
        "a": "Philipp's Mailand (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (für 2 Gäste) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Wie funktionieren Buchung und Kartenzahlung im Philipp's Mailand?",
        "a": "Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt. Stornierung und Allergien: Bestätigte Buchungen sind bei Stornierung durch den Gast nicht erstattungsfähig. Bitte teilen Sie Allergien oder Unverträglichkeiten im Checkout oder per WhatsApp +39 351 912 7047 mit. (15/12/2026 · 25+)"
      },
      {
        "q": "Wie hoch sind Gedeck und À-la-carte-Preise bei The Philipp's Show?",
        "a": "Gedeck Restaurant: 10 € · Gedeck mit Dinner Show (The Philipp's Show): 35 € · Wasser San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "pt": {
    "title": "Réveillon 2027 Philipp's Milão (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milão) · Quinta-feira, 31 de dezembro de 2026 (20:00 - 05:00 · 25+)",
    "description": "Réveillon 2027 @ Philipp's Milão (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milão · 25+) · Quinta-feira, 31 de dezembro de 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (para 2 pessoas) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047.",
    "musicAndFormat": "Jantar-Espetáculo The Philipp's Show ao vivo (21:30 - 00:00) e Luxury Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Alta-Costura e Traje de Gala (camisa, blazer e calçado social obrigatórios para homens) · 25+",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (para 2 pessoas) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Entrada Festa Pós-Meia-Noite + 1 Drink",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milão). Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Brinde da Meia-Noite e Club (23:30 · Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milão). Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Jantar Servido no Restaurante Philipp's (20:00 / 20:45)",
        "price": "350 € (por pessoa)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Pontualidade no jantar: em caso de atraso, a cozinha não garante a disponibilidade de todos os pratos do menu; recomenda-se chegada pontual às 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Ceia de Gala + Mesa Club + Moët & Chandon (para 2 pessoas)",
        "price": "1.000 € (para 2 pessoas)",
        "details": "20:00 / 20:45 - 05:00 · Ceia de Gala + Mesa Club + 1 Moët & Chandon (para 2 pessoas). Pontualidade no jantar: em caso de atraso, a cozinha não garante a disponibilidade de todos os pratos do menu; recomenda-se chegada pontual às 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Ceia de Gala + Mesa Club + Dom Pérignon (para 2 pessoas)",
        "price": "1.500 € (para 2 pessoas)",
        "details": "20:00 / 20:45 - 05:00 · Ceia de Gala + Mesa Club + 1 Dom Pérignon (para 2 pessoas). Pontualidade no jantar: em caso de atraso, a cozinha não garante a disponibilidade de todos os pratos do menu; recomenda-se chegada pontual às 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Ceia de Gala + Mesa Club + Magnum Dom Pérignon (para 2 pessoas)",
        "price": "2.500 € (para 2 pessoas)",
        "details": "20:00 / 20:45 - 05:00 · Ceia de Gala + Mesa Club + 1 Magnum Dom Pérignon (para 2 pessoas). Pontualidade no jantar: em caso de atraso, a cozinha não garante a disponibilidade de todos os pratos do menu; recomenda-se chegada pontual às 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Mesa VIP Club (máx. 4 pessoas · 00:30)",
        "price": "1.000 € (máx. 4 pessoas)",
        "details": "00:30 - 05:00 · Basic (máx. 4 pessoas) · 100% à la carte (400 €+). Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Premium Table · Mesa VIP Club (máx. 4 pessoas · 00:30)",
        "price": "1.500 € (máx. 4 pessoas)",
        "details": "00:30 - 05:00 · Premium (máx. 4 pessoas) · 100% à la carte (400 €+). Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Classic Table · Mesa VIP Club (máx. 8 pessoas · 00:30)",
        "price": "2.000 € (máx. 8 pessoas)",
        "details": "00:30 - 05:00 · Classic (máx. 8 pessoas) · 100% à la carte (400 €+). Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Mesa VIP Club (máx. 8 pessoas · 00:30)",
        "price": "3.000 € (máx. 8 pessoas)",
        "details": "00:30 - 05:00 · Deluxe (máx. 8 pessoas) · 100% à la carte (400 €+). Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Mesa VIP Club (máx. 4 pessoas · 00:30)",
        "price": "5.000 € (máx. 4 pessoas)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (máx. 4 pessoas) · 100% à la carte. Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Mesa VIP Club (máx. 8 pessoas · 00:30)",
        "price": "10.000 € (máx. 8 pessoas)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (máx. 8 pessoas) · 100% à la carte. Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milão (25+)",
      "Quinta-feira, 31 de dezembro de 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (para 2 pessoas) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milão (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (para 2 pessoas) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047.",
    "scheduleHeading": "Programa de 31 de Dezembro · Philipp's Milão",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (para 2 pessoas)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Menu Oficial de Réveillon 2027 e Fórmulas (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € por pessoa",
        "price": "350 € (por pessoa)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € por pessoa · Philipp's Milão"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Menu de Gala Réveillon 2027 · Chefs Eduardo Moles e Alberto Perelli",
        "price": "350 € (por pessoa)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "BOAS-VINDAS",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "ENTRADA",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "PRATOS PRINCIPAIS",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "DE MADRUGADA",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (para 2 pessoas): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Menu de Gala Réveillon 2027 · Chefs Eduardo Moles e Alberto Perelli · Philipp's Milão"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Fórmulas Oficiais Gran Gala, Brindisi, New Year e Mesas Club",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (para 2 pessoas) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (para 2 pessoas)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (máx. 4 pessoas) · Premium 1.500 € (máx. 4 pessoas) · Classic 2.000 € (máx. 8 pessoas) · Deluxe 3.000 € (máx. 8 pessoas) · VIP Stage 5.000 € (máx. 4 pessoas) / 10.000 € (máx. 8 pessoas) · Entry bottle 400 €"
          }
        ],
        "beverages": "Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Fórmulas Oficiais Gran Gala, Brindisi, New Year e Mesas Club · Philipp's Milão"
      }
    ],
    "conditionsHeading": "Condições de Reserva e Pagamento · Philipp's Milão",
    "conditions": [
      "Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047.",
      "Pontualidade no jantar: em caso de atraso, a cozinha não garante a disponibilidade de todos os pratos do menu; recomenda-se chegada pontual às 20:00 / 20:45.",
      "Cancelamento e alergias: reservas confirmadas não são reembolsáveis em caso de desistência. Indique alergias ou intolerâncias no pedido ou pelo WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Quais são os preços oficiais de Réveillon 2027 no Philipp's Milão?",
        "a": "Philipp's Milão (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (para 2 pessoas) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Como funcionam a reserva e o pagamento online no Philipp's Milão?",
        "a": "Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047. Cancelamento e alergias: reservas confirmadas não são reembolsáveis em caso de desistência. Indique alergias ou intolerâncias no pedido ou pelo WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Quanto custa jantar à la carte e o couvert do The Philipp's Show?",
        "a": "Couvert Restaurante: 10 € · Couvert com Dinner Show (The Philipp's Show): 35 € · Água San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "nl": {
    "title": "Oud en Nieuw 2027 Philipp's Milaan (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milaan) · Donderdag 31 december 2026 (20:00 - 05:00 · 25+)",
    "description": "Oud en Nieuw 2027 @ Philipp's Milaan (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milaan · 25+) · Donderdag 31 december 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (voor 2 gasten) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milaan",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (voor 2 gasten) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Clubentree vanaf 00:30 (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milaan). Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Middernachttoast & Club vanaf 23:30 (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milaan). Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Uitgeserveerd Diner (20:00 / 20:45)",
        "price": "350 € (per persoon)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Kom op tijd om 20:00 / 20:45 uur voor het diner: bij verlate aankomst kan de keuken niet alle gangen van het menu garanderen."
      },
      {
        "label": "Gran Gala Silver · Galadiner + Clubtafel + Moët & Chandon (voor 2 gasten)",
        "price": "1.000 € (voor 2 gasten)",
        "details": "20:00 / 20:45 - 05:00 · Galadiner + Clubtafel + 1 Moët & Chandon (voor 2 gasten). Kom op tijd om 20:00 / 20:45 uur voor het diner: bij verlate aankomst kan de keuken niet alle gangen van het menu garanderen."
      },
      {
        "label": "Gran Gala Gold · Galadiner + Clubtafel + Dom Pérignon (voor 2 gasten)",
        "price": "1.500 € (voor 2 gasten)",
        "details": "20:00 / 20:45 - 05:00 · Galadiner + Clubtafel + 1 Dom Pérignon (voor 2 gasten). Kom op tijd om 20:00 / 20:45 uur voor het diner: bij verlate aankomst kan de keuken niet alle gangen van het menu garanderen."
      },
      {
        "label": "Gran Gala Platinum · Galadiner + Clubtafel + Magnum Dom Pérignon (voor 2 gasten)",
        "price": "2.500 € (voor 2 gasten)",
        "details": "20:00 / 20:45 - 05:00 · Galadiner + Clubtafel + 1 Magnum Dom Pérignon (voor 2 gasten). Kom op tijd om 20:00 / 20:45 uur voor het diner: bij verlate aankomst kan de keuken niet alle gangen van het menu garanderen."
      },
      {
        "label": "Basic Table · Gereserveerde VIP-Clubtafel (max. 4 gasten · 00:30)",
        "price": "1.000 € (max. 4 gasten)",
        "details": "00:30 - 05:00 · Basic (max. 4 gasten) · 100% à la carte (400 €+). Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Gereserveerde VIP-Clubtafel (max. 4 gasten · 00:30)",
        "price": "1.500 € (max. 4 gasten)",
        "details": "00:30 - 05:00 · Premium (max. 4 gasten) · 100% à la carte (400 €+). Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Gereserveerde VIP-Clubtafel (max. 8 gasten · 00:30)",
        "price": "2.000 € (max. 8 gasten)",
        "details": "00:30 - 05:00 · Classic (max. 8 gasten) · 100% à la carte (400 €+). Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Gereserveerde VIP-Clubtafel (max. 8 gasten · 00:30)",
        "price": "3.000 € (max. 8 gasten)",
        "details": "00:30 - 05:00 · Deluxe (max. 8 gasten) · 100% à la carte (400 €+). Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Gereserveerde VIP-Clubtafel (max. 4 gasten · 00:30)",
        "price": "5.000 € (max. 4 gasten)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (max. 4 gasten) · 100% à la carte. Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Gereserveerde VIP-Clubtafel (max. 8 gasten · 00:30)",
        "price": "10.000 € (max. 8 gasten)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (max. 8 gasten) · 100% à la carte. Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milaan (25+)",
      "Donderdag 31 december 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (voor 2 gasten) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milaan (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (voor 2 gasten) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Programma 31 December · Philipp's Milaan",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (voor 2 gasten)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Officieel Oud & Nieuw 2027 Menu & Formules (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € per persoon",
        "price": "350 € (per persoon)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € per persoon · Philipp's Milaan"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Oud & Nieuw 2027 Galamenu · Chefs Eduardo Moles & Alberto Perelli",
        "price": "350 € (per persoon)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "WELKOMST",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "VOORGERECHT",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "HOOFDGERECHTEN",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "LAAT IN DE NACHT",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (voor 2 gasten): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Oud & Nieuw 2027 Galamenu · Chefs Eduardo Moles & Alberto Perelli · Philipp's Milaan"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Officiële Formules Gran Gala, Brindisi, New Year & Clubtafels",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (voor 2 gasten) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (voor 2 gasten)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (max. 4 gasten) · Premium 1.500 € (max. 4 gasten) · Classic 2.000 € (max. 8 gasten) · Deluxe 3.000 € (max. 8 gasten) · VIP Stage 5.000 € (max. 4 gasten) / 10.000 € (max. 8 gasten) · Entry bottle 400 €"
          }
        ],
        "beverages": "Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Officiële Formules Gran Gala, Brindisi, New Year & Clubtafels · Philipp's Milaan"
      }
    ],
    "conditionsHeading": "Boekings- en Betaalvoorwaarden",
    "conditions": [
      "Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047.",
      "Kom op tijd om 20:00 / 20:45 uur voor het diner: bij verlate aankomst kan de keuken niet alle gangen van het menu garanderen.",
      "Bevestigde boekingen zijn niet restitueerbaar bij annulering door de gast. Geef allergieën door in de checkout of via WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Wat zijn de officiële Oud en Nieuw 2027 prijzen bij Philipp's Milaan?",
        "a": "Philipp's Milaan (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (voor 2 gasten) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Hoe werken reservering en online betaling bij Philipp's Milaan?",
        "a": "Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047. Bevestigde boekingen zijn niet restitueerbaar bij annulering door de gast. Geef allergieën door in de checkout of via WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Wat kosten het couvert en het à-la-cartemenu bij The Philipp's Show?",
        "a": "Couvert Restaurant: 10 € · Couvert met Dinner Show (The Philipp's Show): 35 € · San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "ru": {
    "title": "Новый год 2027 Philipp's Милан (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Милан) · Четверг, 31 декабря 2026 (20:00 - 05:00 · 25+)",
    "description": "Новый год 2027 @ Philipp's Милан (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Милан · 25+) · Четверг, 31 декабря 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (на 2 персоны) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Милан",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (на 2 персоны) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Вход на вечеринку с 00:30 (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Милан). Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Полуночный тост и клуб с 23:30 (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Милан). Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Ужин по посадке (20:00 / 20:45)",
        "price": "350 € (за человека)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Пунктуальность к ужину: при опоздании кухня не может гарантировать подачу всех блюд меню; просим прибывать к 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Гала-ужин + Клубный стол + Moët & Chandon (на 2 персоны)",
        "price": "1.000 € (на 2 персоны)",
        "details": "20:00 / 20:45 - 05:00 · Гала-ужин + Клубный стол + 1 Moët & Chandon (на 2 персоны). Пунктуальность к ужину: при опоздании кухня не может гарантировать подачу всех блюд меню; просим прибывать к 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Гала-ужин + Клубный стол + Dom Pérignon (на 2 персоны)",
        "price": "1.500 € (на 2 персоны)",
        "details": "20:00 / 20:45 - 05:00 · Гала-ужин + Клубный стол + 1 Dom Pérignon (на 2 персоны). Пунктуальность к ужину: при опоздании кухня не может гарантировать подачу всех блюд меню; просим прибывать к 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Гала-ужин + Клубный стол + Magnum Dom Pérignon (на 2 персоны)",
        "price": "2.500 € (на 2 персоны)",
        "details": "20:00 / 20:45 - 05:00 · Гала-ужин + Клубный стол + 1 Magnum Dom Pérignon (на 2 персоны). Пунктуальность к ужину: при опоздании кухня не может гарантировать подачу всех блюд меню; просим прибывать к 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Резерв VIP-стола в клубе (до 4 гостей · 00:30)",
        "price": "1.000 € (до 4 гостей)",
        "details": "00:30 - 05:00 · Basic (до 4 гостей) · 100% à la carte (400 €+). Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Резерв VIP-стола в клубе (до 4 гостей · 00:30)",
        "price": "1.500 € (до 4 гостей)",
        "details": "00:30 - 05:00 · Premium (до 4 гостей) · 100% à la carte (400 €+). Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Резерв VIP-стола в клубе (до 8 гостей · 00:30)",
        "price": "2.000 € (до 8 гостей)",
        "details": "00:30 - 05:00 · Classic (до 8 гостей) · 100% à la carte (400 €+). Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Резерв VIP-стола в клубе (до 8 гостей · 00:30)",
        "price": "3.000 € (до 8 гостей)",
        "details": "00:30 - 05:00 · Deluxe (до 8 гостей) · 100% à la carte (400 €+). Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Резерв VIP-стола в клубе (до 4 гостей · 00:30)",
        "price": "5.000 € (до 4 гостей)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (до 4 гостей) · 100% à la carte. Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Резерв VIP-стола в клубе (до 8 гостей · 00:30)",
        "price": "10.000 € (до 8 гостей)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (до 8 гостей) · 100% à la carte. Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Милан (25+)",
      "Четверг, 31 декабря 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (на 2 персоны) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Милан (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (на 2 персоны) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Программа 31 декабря · Philipp's Милан",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (на 2 персоны)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Официальное новогоднее меню 2027 и пакеты (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € за человека",
        "price": "350 € (за человека)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € за человека · Philipp's Милан"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Новогоднее гала-меню 2027 · Шеф-повара Эдуардо Молес и Альберто Перелли",
        "price": "350 € (за человека)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "ПРИВЕТСТВИЕ",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "ЗАКУСКА",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "ОСНОВНЫЕ БЛЮДА",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "ПОЗДНЕЙ НОЧЬЮ",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (на 2 персоны): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Новогоднее гала-меню 2027 · Шеф-повара Эдуардо Молес и Альберто Перелли · Philipp's Милан"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Официальные пакеты Gran Gala, Brindisi, New Year и столы в клубе",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (на 2 персоны) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (на 2 персоны)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (до 4 гостей) · Premium 1.500 € (до 4 гостей) · Classic 2.000 € (до 8 гостей) · Deluxe 3.000 € (до 8 гостей) · VIP Stage 5.000 € (до 4 гостей) / 10.000 € (до 8 гостей) · Entry bottle 400 €"
          }
        ],
        "beverages": "Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Официальные пакеты Gran Gala, Brindisi, New Year и столы в клубе · Philipp's Милан"
      }
    ],
    "conditionsHeading": "Условия бронирования и оплаты",
    "conditions": [
      "Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047.",
      "Пунктуальность к ужину: при опоздании кухня не может гарантировать подачу всех блюд меню; просим прибывать к 20:00 / 20:45.",
      "Подтвержденные бронирования не подлежат возврату при отмене гостем. Сообщите об аллергиях при оформлении заказа или в WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Каковы официальные цены на Новый год 2027 в Philipp's Милан?",
        "a": "Philipp's Милан (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (на 2 персоны) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Как забронировать и оплатить вечер в Philipp's Милан?",
        "a": "Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047. Подтвержденные бронирования не подлежат возврату при отмене гостем. Сообщите об аллергиях при оформлении заказа или в WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Сколько стоит вход (coperto) и ужин à la carte на The Philipp's Show?",
        "a": "Сервисный сбор ресторана (Coperto): 10 € · Сервисный сбор с Dinner Show (The Philipp's Show): 35 € · Вода San Pellegrino / Panna 75 мл: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "tr": {
    "title": "Yılbaşı 2027 Philipp's Milano (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milano) · 31 Aralık 2026 Perşembe (20:00 - 05:00 · 25+)",
    "description": "Yılbaşı 2027 @ Philipp's Milano (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milano · 25+) · 31 Aralık 2026 Perşembe (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 kişilik) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milano",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 kişilik) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · 00:30 Sonrası Kulüp Girişi (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milano). Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır."
      },
      {
        "label": "Brindisi Formula · 23:30 Gece Yarısı Kadehi ve Kulüp (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milano). Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır."
      },
      {
        "label": "Dinner Placée Formula · Oturmalı Yılbaşı Yemeği (20:00 / 20:45)",
        "price": "350 € (kişi başı)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Akşam yemeği için dakiklik: geç varışlarda mutfak tüm menü tabaklarının servisini garanti edemez; lütfen saat 20:00 / 20:45'de zamanında geliniz."
      },
      {
        "label": "Gran Gala Silver · Gala Yemeği + Kulüp Masası + Moët & Chandon (2 kişilik)",
        "price": "1.000 € (2 kişilik)",
        "details": "20:00 / 20:45 - 05:00 · Gala Yemeği + Kulüp Masası + 1 Moët & Chandon (2 kişilik). Akşam yemeği için dakiklik: geç varışlarda mutfak tüm menü tabaklarının servisini garanti edemez; lütfen saat 20:00 / 20:45'de zamanında geliniz."
      },
      {
        "label": "Gran Gala Gold · Gala Yemeği + Kulüp Masası + Dom Pérignon (2 kişilik)",
        "price": "1.500 € (2 kişilik)",
        "details": "20:00 / 20:45 - 05:00 · Gala Yemeği + Kulüp Masası + 1 Dom Pérignon (2 kişilik). Akşam yemeği için dakiklik: geç varışlarda mutfak tüm menü tabaklarının servisini garanti edemez; lütfen saat 20:00 / 20:45'de zamanında geliniz."
      },
      {
        "label": "Gran Gala Platinum · Gala Yemeği + Kulüp Masası + Magnum Dom Pérignon (2 kişilik)",
        "price": "2.500 € (2 kişilik)",
        "details": "20:00 / 20:45 - 05:00 · Gala Yemeği + Kulüp Masası + 1 Magnum Dom Pérignon (2 kişilik). Akşam yemeği için dakiklik: geç varışlarda mutfak tüm menü tabaklarının servisini garanti edemez; lütfen saat 20:00 / 20:45'de zamanında geliniz."
      },
      {
        "label": "Basic Table · Rezerve VIP Kulüp Masası (maks. 4 kişi · 00:30)",
        "price": "1.000 € (maks. 4 kişi)",
        "details": "00:30 - 05:00 · Basic (maks. 4 kişi) · 100% à la carte (400 €+). Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır."
      },
      {
        "label": "Premium Table · Rezerve VIP Kulüp Masası (maks. 4 kişi · 00:30)",
        "price": "1.500 € (maks. 4 kişi)",
        "details": "00:30 - 05:00 · Premium (maks. 4 kişi) · 100% à la carte (400 €+). Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır."
      },
      {
        "label": "Classic Table · Rezerve VIP Kulüp Masası (maks. 8 kişi · 00:30)",
        "price": "2.000 € (maks. 8 kişi)",
        "details": "00:30 - 05:00 · Classic (maks. 8 kişi) · 100% à la carte (400 €+). Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır."
      },
      {
        "label": "Deluxe Table · Rezerve VIP Kulüp Masası (maks. 8 kişi · 00:30)",
        "price": "3.000 € (maks. 8 kişi)",
        "details": "00:30 - 05:00 · Deluxe (maks. 8 kişi) · 100% à la carte (400 €+). Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır."
      },
      {
        "label": "VIP Stage · Rezerve VIP Kulüp Masası (maks. 4 kişi · 00:30)",
        "price": "5.000 € (maks. 4 kişi)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (maks. 4 kişi) · 100% à la carte. Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır."
      },
      {
        "label": "VIP Stage · Rezerve VIP Kulüp Masası (maks. 8 kişi · 00:30)",
        "price": "10.000 € (maks. 8 kişi)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (maks. 8 kişi) · 100% à la carte. Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milano (25+)",
      "31 Aralık 2026 Perşembe · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 kişilik) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır."
    ],
    "sourceBasis": "Philipp's Milano (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 kişilik) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır.",
    "scheduleHeading": "31 Aralık Programı · Philipp's Milano",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (2 kişilik)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "2027 Resmi Yılbaşı Gala Menüsü ve Paketler (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · Kişi başı 350 €",
        "price": "350 € (kişi başı)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · Kişi başı 350 € · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "2027 Yılbaşı Gala Menüsü · Şefler Eduardo Moles & Alberto Perelli",
        "price": "350 € (kişi başı)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "KARŞILAMA",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "BAŞLANGIÇ",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "ANA YEMEKLER",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "GECE YARISINDAN SONRA",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (2 kişilik): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "2027 Yılbaşı Gala Menüsü · Şefler Eduardo Moles & Alberto Perelli · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Gran Gala, Brindisi, New Year ve Kulüp Masası Paketleri",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (2 kişilik) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (2 kişilik)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (maks. 4 kişi) · Premium 1.500 € (maks. 4 kişi) · Classic 2.000 € (maks. 8 kişi) · Deluxe 3.000 € (maks. 8 kişi) · VIP Stage 5.000 € (maks. 4 kişi) / 10.000 € (maks. 8 kişi) · Entry bottle 400 €"
          }
        ],
        "beverages": "Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Gran Gala, Brindisi, New Year ve Kulüp Masası Paketleri · Philipp's Milano"
      }
    ],
    "conditionsHeading": "Rezervasyon ve Ödeme Koşulları",
    "conditions": [
      "Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır.",
      "Akşam yemeği için dakiklik: geç varışlarda mutfak tüm menü tabaklarının servisini garanti edemez; lütfen saat 20:00 / 20:45'de zamanında geliniz.",
      "Onaylanan rezervasyonlarda iptal durumunda iade yapılmaz. Alerji ve gıda hassasiyetlerinizi sipariş notunda veya WhatsApp +39 351 912 7047 hattında belirtebilirsiniz. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Philipp's Milano 2027 Yılbaşı fiyatları nelerdir?",
        "a": "Philipp's Milano (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 kişilik) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Philipp's Milano rezervasyon ve online kart ödemesi nasıl yapılır?",
        "a": "Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır. Onaylanan rezervasyonlarda iptal durumunda iade yapılmaz. Alerji ve gıda hassasiyetlerinizi sipariş notunda veya WhatsApp +39 351 912 7047 hattında belirtebilirsiniz. (15/12/2026 · 25+)"
      },
      {
        "q": "The Philipp's Show kuver ve alakart menü fiyatları ne kadar?",
        "a": "Restoran Kuver: 10 € · Dinner Show Kuver (The Philipp's Show): 35 € · San Pellegrino / Panna Su 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "zh": {
    "title": "2027跨年之夜 Philipp's 米兰 (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (米兰) · 2026年12月31日（周四） (20:00 - 05:00 · 25+)",
    "description": "2027跨年之夜 @ Philipp's 米兰 (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 米兰 · 25+) · 2026年12月31日（周四） (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (双人套票) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, 米兰",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (双人套票) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · 00:30后跨年派对入场 (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (米兰). 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。"
      },
      {
        "label": "Brindisi Formula · 23:30午夜香槟祝酒及俱乐部派对 (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (米兰). 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。"
      },
      {
        "label": "Dinner Placée Formula · 餐厅晚宴席位（礼宾部预订） (20:00 / 20:45)",
        "price": "350 € (每人)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. 晚宴准时须知：如迟到入场，厨房无法保证供应菜单上的全部菜品，请于 20:00 / 20:45 准时抵达以享完整体验。"
      },
      {
        "label": "Gran Gala Silver · 晚宴 + 俱乐部卡座双人套票 + Moët & Chandon (双人套票)",
        "price": "1.000 € (双人套票)",
        "details": "20:00 / 20:45 - 05:00 · 晚宴 + 俱乐部卡座双人套票 + 1 Moët & Chandon (双人套票). 晚宴准时须知：如迟到入场，厨房无法保证供应菜单上的全部菜品，请于 20:00 / 20:45 准时抵达以享完整体验。"
      },
      {
        "label": "Gran Gala Gold · 晚宴 + 俱乐部卡座双人套票 + Dom Pérignon (双人套票)",
        "price": "1.500 € (双人套票)",
        "details": "20:00 / 20:45 - 05:00 · 晚宴 + 俱乐部卡座双人套票 + 1 Dom Pérignon (双人套票). 晚宴准时须知：如迟到入场，厨房无法保证供应菜单上的全部菜品，请于 20:00 / 20:45 准时抵达以享完整体验。"
      },
      {
        "label": "Gran Gala Platinum · 晚宴 + 俱乐部卡座双人套票 + Magnum Dom Pérignon (双人套票)",
        "price": "2.500 € (双人套票)",
        "details": "20:00 / 20:45 - 05:00 · 晚宴 + 俱乐部卡座双人套票 + 1 Magnum Dom Pérignon (双人套票). 晚宴准时须知：如迟到入场，厨房无法保证供应菜单上的全部菜品，请于 20:00 / 20:45 准时抵达以享完整体验。"
      },
      {
        "label": "Basic Table · 俱乐部VIP专属卡座 (最多4位宾客 · 00:30)",
        "price": "1.000 € (最多4位宾客)",
        "details": "00:30 - 05:00 · Basic (最多4位宾客) · 100% à la carte (400 €+). 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。"
      },
      {
        "label": "Premium Table · 俱乐部VIP专属卡座 (最多4位宾客 · 00:30)",
        "price": "1.500 € (最多4位宾客)",
        "details": "00:30 - 05:00 · Premium (最多4位宾客) · 100% à la carte (400 €+). 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。"
      },
      {
        "label": "Classic Table · 俱乐部VIP专属卡座 (最多8位宾客 · 00:30)",
        "price": "2.000 € (最多8位宾客)",
        "details": "00:30 - 05:00 · Classic (最多8位宾客) · 100% à la carte (400 €+). 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。"
      },
      {
        "label": "Deluxe Table · 俱乐部VIP专属卡座 (最多8位宾客 · 00:30)",
        "price": "3.000 € (最多8位宾客)",
        "details": "00:30 - 05:00 · Deluxe (最多8位宾客) · 100% à la carte (400 €+). 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。"
      },
      {
        "label": "VIP Stage · 俱乐部VIP专属卡座 (最多4位宾客 · 00:30)",
        "price": "5.000 € (最多4位宾客)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (最多4位宾客) · 100% à la carte. 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。"
      },
      {
        "label": "VIP Stage · 俱乐部VIP专属卡座 (最多8位宾客 · 00:30)",
        "price": "10.000 € (最多8位宾客)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (最多8位宾客) · 100% à la carte. 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。"
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 米兰 (25+)",
      "2026年12月31日（周四） · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (双人套票) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。"
    ],
    "sourceBasis": "Philipp's 米兰 (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (双人套票) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。",
    "scheduleHeading": "12月31日跨年流程 · Philipp's米兰",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (双人套票)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "2027跨年官方晚宴菜单与套票详情（Dinner Placée 350 €）",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée 晚宴席位 · 每人 350 €",
        "price": "350 € (每人)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée 晚宴席位 · 每人 350 € · Philipp's 米兰"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "2027跨年主厨晚宴菜单 · 主厨 Eduardo Moles 与 Alberto Perelli",
        "price": "350 € (每人)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "迎宾香槟与小食",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "前菜",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "主菜（三道式）",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "午夜传统美食",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (双人套票): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "2027跨年主厨晚宴菜单 · 主厨 Eduardo Moles 与 Alberto Perelli · Philipp's 米兰"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Gran Gala、午夜香槟、跨年派对与俱乐部VIP卡座官方价格",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (双人套票) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (双人套票)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (最多4位宾客) · Premium 1.500 € (最多4位宾客) · Classic 2.000 € (最多8位宾客) · Deluxe 3.000 € (最多8位宾客) · VIP Stage 5.000 € (最多4位宾客) / 10.000 € (最多8位宾客) · Entry bottle 400 €"
          }
        ],
        "beverages": "预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Gran Gala、午夜香槟、跨年派对与俱乐部VIP卡座官方价格 · Philipp's 米兰"
      }
    ],
    "conditionsHeading": "预订与线上支付条款",
    "conditions": [
      "预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。",
      "晚宴准时须知：如迟到入场，厨房无法保证供应菜单上的全部菜品，请于 20:00 / 20:45 准时抵达以享完整体验。",
      "预订一经确认，若因客人原因取消恕不退款。如有食物过敏或忌口，请在结账备注或通过 WhatsApp +39 351 912 7047 告知。 (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Philipp's米兰2027跨年之夜官方价格是多少？",
        "a": "Philipp's 米兰 (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (双人套票) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "如何在Philipp's米兰预订并完成线上支付？",
        "a": "预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。 预订一经确认，若因客人原因取消恕不退款。如有食物过敏或忌口，请在结账备注或通过 WhatsApp +39 351 912 7047 告知。 (15/12/2026 · 25+)"
      },
      {
        "q": "The Philipp's Show席位费与单点菜单价格是多少？",
        "a": "餐厅席位费 (Coperto): 10 € · 晚宴秀席位费 (Dinner Show) (The Philipp's Show): 35 € · 圣培露 / 普娜矿泉水 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "ar": {
    "title": "رأس السنة 2027 Philipp's ميلانو (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (ميلانو) · الخميس 31 ديسمبر 2026 (20:00 - 05:00 · 25+)",
    "description": "رأس السنة 2027 @ Philipp's ميلانو (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 ميلانو · 25+) · الخميس 31 ديسمبر 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (لشخصين) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, ميلانو",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (لشخصين) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · دخول الحفل بعد منتصف الليل (00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (ميلانو). يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · نخب منتصف الليل والنادي (23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (ميلانو). يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · عشاء فاخر في المطعم (حجز الكونسيرج) (20:00 / 20:45)",
        "price": "350 € (للشخص)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. الالتزام بموعد العشاء: في حال التأخر عن الساعة 20:00 / 20:45 لا يضمن المطبخ توفر جميع أطباق القائمة."
      },
      {
        "label": "Gran Gala Silver · عشاء غالا + طاولة نادي + Moët & Chandon (لشخصين)",
        "price": "1.000 € (لشخصين)",
        "details": "20:00 / 20:45 - 05:00 · عشاء غالا + طاولة نادي + 1 Moët & Chandon (لشخصين). الالتزام بموعد العشاء: في حال التأخر عن الساعة 20:00 / 20:45 لا يضمن المطبخ توفر جميع أطباق القائمة."
      },
      {
        "label": "Gran Gala Gold · عشاء غالا + طاولة نادي + Dom Pérignon (لشخصين)",
        "price": "1.500 € (لشخصين)",
        "details": "20:00 / 20:45 - 05:00 · عشاء غالا + طاولة نادي + 1 Dom Pérignon (لشخصين). الالتزام بموعد العشاء: في حال التأخر عن الساعة 20:00 / 20:45 لا يضمن المطبخ توفر جميع أطباق القائمة."
      },
      {
        "label": "Gran Gala Platinum · عشاء غالا + طاولة نادي + Magnum Dom Pérignon (لشخصين)",
        "price": "2.500 € (لشخصين)",
        "details": "20:00 / 20:45 - 05:00 · عشاء غالا + طاولة نادي + 1 Magnum Dom Pérignon (لشخصين). الالتزام بموعد العشاء: في حال التأخر عن الساعة 20:00 / 20:45 لا يضمن المطبخ توفر جميع أطباق القائمة."
      },
      {
        "label": "Basic Table · طاولة VIP محجوزة في النادي (حتى 4 ضيوف · 00:30)",
        "price": "1.000 € (حتى 4 ضيوف)",
        "details": "00:30 - 05:00 · Basic (حتى 4 ضيوف) · 100% à la carte (400 €+). يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047."
      },
      {
        "label": "Premium Table · طاولة VIP محجوزة في النادي (حتى 4 ضيوف · 00:30)",
        "price": "1.500 € (حتى 4 ضيوف)",
        "details": "00:30 - 05:00 · Premium (حتى 4 ضيوف) · 100% à la carte (400 €+). يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047."
      },
      {
        "label": "Classic Table · طاولة VIP محجوزة في النادي (حتى 8 ضيوف · 00:30)",
        "price": "2.000 € (حتى 8 ضيوف)",
        "details": "00:30 - 05:00 · Classic (حتى 8 ضيوف) · 100% à la carte (400 €+). يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · طاولة VIP محجوزة في النادي (حتى 8 ضيوف · 00:30)",
        "price": "3.000 € (حتى 8 ضيوف)",
        "details": "00:30 - 05:00 · Deluxe (حتى 8 ضيوف) · 100% à la carte (400 €+). يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047."
      },
      {
        "label": "VIP Stage · طاولة VIP محجوزة في النادي (حتى 4 ضيوف · 00:30)",
        "price": "5.000 € (حتى 4 ضيوف)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (حتى 4 ضيوف) · 100% à la carte. يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047."
      },
      {
        "label": "VIP Stage · طاولة VIP محجوزة في النادي (حتى 8 ضيوف · 00:30)",
        "price": "10.000 € (حتى 8 ضيوف)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (حتى 8 ضيوف) · 100% à la carte. يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 ميلانو (25+)",
      "الخميس 31 ديسمبر 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (لشخصين) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's ميلانو (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (لشخصين) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047.",
    "scheduleHeading": "برنامج ليلة 31 ديسمبر · Philipp's ميلانو",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (لشخصين)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "قائمة عشاء رأس السنة 2027 الرسمية والباقات (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "باقة Dinner Placée · 350 € للشخص",
        "price": "350 € (للشخص)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "باقة Dinner Placée · 350 € للشخص · Philipp's ميلانو"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "قائمة عشاء غالا رأس السنة 2027 · الشيف إدواردو موليس وألبرتو بيريلي",
        "price": "350 € (للشخص)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "الترحيب",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "المقبلات",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "الأطباق الرئيسية",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "آخر الليل",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (لشخصين): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "قائمة عشاء غالا رأس السنة 2027 · الشيف إدواردو موليس وألبرتو بيريلي · Philipp's ميلانو"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "الباقات الرسمية Gran Gala وBrindisi وNew Year وطاولات النادي",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (لشخصين) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (لشخصين)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (حتى 4 ضيوف) · Premium 1.500 € (حتى 4 ضيوف) · Classic 2.000 € (حتى 8 ضيوف) · Deluxe 3.000 € (حتى 8 ضيوف) · VIP Stage 5.000 € (حتى 4 ضيوف) / 10.000 € (حتى 8 ضيوف) · Entry bottle 400 €"
          }
        ],
        "beverages": "يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "الباقات الرسمية Gran Gala وBrindisi وNew Year وطاولات النادي · Philipp's ميلانو"
      }
    ],
    "conditionsHeading": "شروط الحجز والدفع الإلكتروني",
    "conditions": [
      "يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047.",
      "الالتزام بموعد العشاء: في حال التأخر عن الساعة 20:00 / 20:45 لا يضمن المطبخ توفر جميع أطباق القائمة.",
      "الحجوزات المؤكدة غير قابلة للاسترداد عند الإلغاء من قِبل الضيف. يرجى إبلاغنا بأي حساسية غذائية عند الطلب أو عبر واتساب +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "ما هي أسعار رأس السنة 2027 الرسمية في Philipp's ميلانو؟",
        "a": "Philipp's ميلانو (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (لشخصين) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "كيف يتم الحجز والدفع الإلكتروني في Philipp's ميلانو؟",
        "a": "يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047. الحجوزات المؤكدة غير قابلة للاسترداد عند الإلغاء من قِبل الضيف. يرجى إبلاغنا بأي حساسية غذائية عند الطلب أو عبر واتساب +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "كم تبلغ رسوم عرض العشاء وأسعار القائمة في مطعم Philipp's؟",
        "a": "رسوم الطاولة في المطعم: 10 € · رسوم الطاولة مع عرض العشاء (The Philipp's Show): 35 € · مياه سان بيليغرينو / بانا 75 سل: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "bg": {
    "title": "Нова година 2027 Philipp's Милано (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Милано) · Четвъртък, 31 декември 2026 г. (20:00 - 05:00 · 25+)",
    "description": "Нова година 2027 @ Philipp's Милано (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Милано · 25+) · Четвъртък, 31 декември 2026 г. (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (за 2 гости) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Милано",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (за 2 гости) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Вход за парти след 00:30 ч. (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Милано). Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Наздравица в полунощ и клуб (23:30 ч.) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Милано). Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Вечеря в ресторанта (20:00 / 20:45)",
        "price": "350 € (на човек)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Точност за вечерята: при закъснение кухнята не може да гарантира всички ястия от менюто; моля, пристигнете навреме в 20:00 / 20:45 ч."
      },
      {
        "label": "Gran Gala Silver · Гала вечеря + Клубна маса + Moët & Chandon (за 2 гости)",
        "price": "1.000 € (за 2 гости)",
        "details": "20:00 / 20:45 - 05:00 · Гала вечеря + Клубна маса + 1 Moët & Chandon (за 2 гости). Точност за вечерята: при закъснение кухнята не може да гарантира всички ястия от менюто; моля, пристигнете навреме в 20:00 / 20:45 ч."
      },
      {
        "label": "Gran Gala Gold · Гала вечеря + Клубна маса + Dom Pérignon (за 2 гости)",
        "price": "1.500 € (за 2 гости)",
        "details": "20:00 / 20:45 - 05:00 · Гала вечеря + Клубна маса + 1 Dom Pérignon (за 2 гости). Точност за вечерята: при закъснение кухнята не може да гарантира всички ястия от менюто; моля, пристигнете навреме в 20:00 / 20:45 ч."
      },
      {
        "label": "Gran Gala Platinum · Гала вечеря + Клубна маса + Magnum Dom Pérignon (за 2 гости)",
        "price": "2.500 € (за 2 гости)",
        "details": "20:00 / 20:45 - 05:00 · Гала вечеря + Клубна маса + 1 Magnum Dom Pérignon (за 2 гости). Точност за вечерята: при закъснение кухнята не може да гарантира всички ястия от менюто; моля, пристигнете навреме в 20:00 / 20:45 ч."
      },
      {
        "label": "Basic Table · Резервирана VIP маса в клуба (до 4 гости · 00:30)",
        "price": "1.000 € (до 4 гости)",
        "details": "00:30 - 05:00 · Basic (до 4 гости) · 100% à la carte (400 €+). Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Резервирана VIP маса в клуба (до 4 гости · 00:30)",
        "price": "1.500 € (до 4 гости)",
        "details": "00:30 - 05:00 · Premium (до 4 гости) · 100% à la carte (400 €+). Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Резервирана VIP маса в клуба (до 8 гости · 00:30)",
        "price": "2.000 € (до 8 гости)",
        "details": "00:30 - 05:00 · Classic (до 8 гости) · 100% à la carte (400 €+). Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Резервирана VIP маса в клуба (до 8 гости · 00:30)",
        "price": "3.000 € (до 8 гости)",
        "details": "00:30 - 05:00 · Deluxe (до 8 гости) · 100% à la carte (400 €+). Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Резервирана VIP маса в клуба (до 4 гости · 00:30)",
        "price": "5.000 € (до 4 гости)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (до 4 гости) · 100% à la carte. Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Резервирана VIP маса в клуба (до 8 гости · 00:30)",
        "price": "10.000 € (до 8 гости)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (до 8 гости) · 100% à la carte. Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Милано (25+)",
      "Четвъртък, 31 декември 2026 г. · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (за 2 гости) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Милано (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (за 2 гости) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Програма за 31 декември · Philipp's Милано",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (за 2 гости)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Официално новогодишно меню 2027 и пакети (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € на човек",
        "price": "350 € (на човек)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € на човек · Philipp's Милано"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Новогодишно гала меню 2027 · Шеф Едуардо Молес и Алберто Перели",
        "price": "350 € (на човек)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "ДОБРЕ ДОШЛИ",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "ПРЕДЯСТИЕ",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "ОСНОВНИ ЯСТИЯ",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "КЪСНО ПРЕЗ НОЩТА",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (за 2 гости): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Новогодишно гала меню 2027 · Шеф Едуардо Молес и Алберто Перели · Philipp's Милано"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Официални формули Gran Gala, Brindisi, New Year и клубни маси",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (за 2 гости) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (за 2 гости)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (до 4 гости) · Premium 1.500 € (до 4 гости) · Classic 2.000 € (до 8 гости) · Deluxe 3.000 € (до 8 гости) · VIP Stage 5.000 € (до 4 гости) / 10.000 € (до 8 гости) · Entry bottle 400 €"
          }
        ],
        "beverages": "Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Официални формули Gran Gala, Brindisi, New Year и клубни маси · Philipp's Милано"
      }
    ],
    "conditionsHeading": "Условия за резервация и плащане",
    "conditions": [
      "Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047.",
      "Точност за вечерята: при закъснение кухнята не може да гарантира всички ястия от менюто; моля, пристигнете навреме в 20:00 / 20:45 ч.",
      "Потвърдените резервации не подлежат на възстановяване при отказ от клиента. Споделете за алергии в поръчката или на WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Какви са официалните цени за Нова година 2027 във Philipp's Милано?",
        "a": "Philipp's Милано (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (за 2 гости) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Как се резервира и плаща онлайн във Philipp's Милано?",
        "a": "Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047. Потвърдените резервации не подлежат на възстановяване при отказ от клиента. Споделете за алергии в поръчката или на WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Колко струва кувертът и менюто à la carte за The Philipp's Show?",
        "a": "Куверт Ресторант: 10 € · Куверт с Dinner Show (The Philipp's Show): 35 € · Вода San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "hr": {
    "title": "Doček Nove godine 2027 Philipp's Milano (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milano) · Četvrtak, 31. prosinca 2026. (20:00 - 05:00 · 25+)",
    "description": "Doček Nove godine 2027 @ Philipp's Milano (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milano · 25+) · Četvrtak, 31. prosinca 2026. (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milano",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Ulaz na party nakon 00:30 (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milano). Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Ponoćna zdravica i klub (od 23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milano). Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Svečana večera u restoranu (20:00 / 20:45)",
        "price": "350 € (po osobi)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Točnost za večeru: u slučaju kasnog dolaska kuhinja ne može jamčiti dostupnost svih jela s jelovnika; molimo dođite točno u 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Gala večera + Klub stol + Moët & Chandon (za 2 gosta)",
        "price": "1.000 € (za 2 gosta)",
        "details": "20:00 / 20:45 - 05:00 · Gala večera + Klub stol + 1 Moët & Chandon (za 2 gosta). Točnost za večeru: u slučaju kasnog dolaska kuhinja ne može jamčiti dostupnost svih jela s jelovnika; molimo dođite točno u 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Gala večera + Klub stol + Dom Pérignon (za 2 gosta)",
        "price": "1.500 € (za 2 gosta)",
        "details": "20:00 / 20:45 - 05:00 · Gala večera + Klub stol + 1 Dom Pérignon (za 2 gosta). Točnost za večeru: u slučaju kasnog dolaska kuhinja ne može jamčiti dostupnost svih jela s jelovnika; molimo dođite točno u 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Gala večera + Klub stol + Magnum Dom Pérignon (za 2 gosta)",
        "price": "2.500 € (za 2 gosta)",
        "details": "20:00 / 20:45 - 05:00 · Gala večera + Klub stol + 1 Magnum Dom Pérignon (za 2 gosta). Točnost za večeru: u slučaju kasnog dolaska kuhinja ne može jamčiti dostupnost svih jela s jelovnika; molimo dođite točno u 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Rezervirani VIP stol u klubu (maks. 4 gosta · 00:30)",
        "price": "1.000 € (maks. 4 gosta)",
        "details": "00:30 - 05:00 · Basic (maks. 4 gosta) · 100% à la carte (400 €+). Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047."
      },
      {
        "label": "Premium Table · Rezervirani VIP stol u klubu (maks. 4 gosta · 00:30)",
        "price": "1.500 € (maks. 4 gosta)",
        "details": "00:30 - 05:00 · Premium (maks. 4 gosta) · 100% à la carte (400 €+). Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047."
      },
      {
        "label": "Classic Table · Rezervirani VIP stol u klubu (maks. 8 gostiju · 00:30)",
        "price": "2.000 € (maks. 8 gostiju)",
        "details": "00:30 - 05:00 · Classic (maks. 8 gostiju) · 100% à la carte (400 €+). Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Rezervirani VIP stol u klubu (maks. 8 gostiju · 00:30)",
        "price": "3.000 € (maks. 8 gostiju)",
        "details": "00:30 - 05:00 · Deluxe (maks. 8 gostiju) · 100% à la carte (400 €+). Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezervirani VIP stol u klubu (maks. 4 gosta · 00:30)",
        "price": "5.000 € (maks. 4 gosta)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (maks. 4 gosta) · 100% à la carte. Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezervirani VIP stol u klubu (maks. 8 gostiju · 00:30)",
        "price": "10.000 € (maks. 8 gostiju)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (maks. 8 gostiju) · 100% à la carte. Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milano (25+)",
      "Četvrtak, 31. prosinca 2026. · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milano (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047.",
    "scheduleHeading": "Program 31. prosinca · Philipp's Milano",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (za 2 gosta)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Službeni novogodišnji jelovnik 2027 i paketi (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € po osobi",
        "price": "350 € (po osobi)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € po osobi · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Novogodišnji gala jelovnik 2027 · Chefovi Eduardo Moles i Alberto Perelli",
        "price": "350 € (po osobi)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "DOBRODOŠLICA",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "PREDJELO",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "GLAVNA JELA",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "KASNO U NOĆ",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (za 2 gosta): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Novogodišnji gala jelovnik 2027 · Chefovi Eduardo Moles i Alberto Perelli · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Službene formule Gran Gala, Brindisi, New Year i VIP stolovi",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (za 2 gosta) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (za 2 gosta)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (maks. 4 gosta) · Premium 1.500 € (maks. 4 gosta) · Classic 2.000 € (maks. 8 gostiju) · Deluxe 3.000 € (maks. 8 gostiju) · VIP Stage 5.000 € (maks. 4 gosta) / 10.000 € (maks. 8 gostiju) · Entry bottle 400 €"
          }
        ],
        "beverages": "Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Službene formule Gran Gala, Brindisi, New Year i VIP stolovi · Philipp's Milano"
      }
    ],
    "conditionsHeading": "Uvjeti rezervacije i online plaćanja",
    "conditions": [
      "Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047.",
      "Točnost za večeru: u slučaju kasnog dolaska kuhinja ne može jamčiti dostupnost svih jela s jelovnika; molimo dođite točno u 20:00 / 20:45.",
      "Potvrđene rezervacije su nepovratne u slučaju otkazivanja od strane gosta. Alergije navedite pri kupnji ili na WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Koje su službene cijene za Doček 2027 u Philipp's Milano?",
        "a": "Philipp's Milano (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Kako funkcioniraju rezervacija i kartično plaćanje u Philipp's Milano?",
        "a": "Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047. Potvrđene rezervacije su nepovratne u slučaju otkazivanja od strane gosta. Alergije navedite pri kupnji ili na WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Koliko iznosi couvert za The Philipp's Show i cijene jelovnika?",
        "a": "Couvert restorana: 10 € · Couvert uz Dinner Show (The Philipp's Show): 35 € · Voda San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "cs": {
    "title": "Silvestr 2027 Philipp's Milán (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milán) · Čtvrtek 31. prosince 2026 (20:00 - 05:00 · 25+)",
    "description": "Silvestr 2027 @ Philipp's Milán (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milán · 25+) · Čtvrtek 31. prosince 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pro 2 hosty) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milán",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pro 2 hosty) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Vstup na party po půlnoci (00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milán). Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Půlnoční přípitek a klub (od 23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milán). Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Servírovaná večeře v restauraci (20:00 / 20:45)",
        "price": "350 € (za osobu)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Dochvilnost na večeři: při pozdním příchodu nemůže kuchyně zaručit všechna jídla z menu; doražte prosím včas ve 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Galavečeře + Klubový stůl + Moët & Chandon (pro 2 hosty)",
        "price": "1.000 € (pro 2 hosty)",
        "details": "20:00 / 20:45 - 05:00 · Galavečeře + Klubový stůl + 1 Moët & Chandon (pro 2 hosty). Dochvilnost na večeři: při pozdním příchodu nemůže kuchyně zaručit všechna jídla z menu; doražte prosím včas ve 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Galavečeře + Klubový stůl + Dom Pérignon (pro 2 hosty)",
        "price": "1.500 € (pro 2 hosty)",
        "details": "20:00 / 20:45 - 05:00 · Galavečeře + Klubový stůl + 1 Dom Pérignon (pro 2 hosty). Dochvilnost na večeři: při pozdním příchodu nemůže kuchyně zaručit všechna jídla z menu; doražte prosím včas ve 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Galavečeře + Klubový stůl + Magnum Dom Pérignon (pro 2 hosty)",
        "price": "2.500 € (pro 2 hosty)",
        "details": "20:00 / 20:45 - 05:00 · Galavečeře + Klubový stůl + 1 Magnum Dom Pérignon (pro 2 hosty). Dochvilnost na večeři: při pozdním příchodu nemůže kuchyně zaručit všechna jídla z menu; doražte prosím včas ve 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Rezervovaný VIP stůl v klubu (max. 4 hosté · 00:30)",
        "price": "1.000 € (max. 4 hosté)",
        "details": "00:30 - 05:00 · Basic (max. 4 hosté) · 100% à la carte (400 €+). Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Rezervovaný VIP stůl v klubu (max. 4 hosté · 00:30)",
        "price": "1.500 € (max. 4 hosté)",
        "details": "00:30 - 05:00 · Premium (max. 4 hosté) · 100% à la carte (400 €+). Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Rezervovaný VIP stůl v klubu (max. 8 hostů · 00:30)",
        "price": "2.000 € (max. 8 hostů)",
        "details": "00:30 - 05:00 · Classic (max. 8 hostů) · 100% à la carte (400 €+). Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Rezervovaný VIP stůl v klubu (max. 8 hostů · 00:30)",
        "price": "3.000 € (max. 8 hostů)",
        "details": "00:30 - 05:00 · Deluxe (max. 8 hostů) · 100% à la carte (400 €+). Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezervovaný VIP stůl v klubu (max. 4 hosté · 00:30)",
        "price": "5.000 € (max. 4 hosté)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (max. 4 hosté) · 100% à la carte. Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezervovaný VIP stůl v klubu (max. 8 hostů · 00:30)",
        "price": "10.000 € (max. 8 hostů)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (max. 8 hostů) · 100% à la carte. Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milán (25+)",
      "Čtvrtek 31. prosince 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pro 2 hosty) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milán (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pro 2 hosty) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Program 31. prosince · Philipp's Milán",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (pro 2 hosty)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Oficiální silvestrovské menu 2027 a balíčky (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € za osobu",
        "price": "350 € (za osobu)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € za osobu · Philipp's Milán"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Silvestrovské galamenu 2027 · Šéfkuchaři Eduardo Moles a Alberto Perelli",
        "price": "350 € (za osobu)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "UVÍTÁNÍ",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "PŘEDKRM",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "HLAVNÍ CHODY",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "POZDĚ V NOCI",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (pro 2 hosty): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Silvestrovské galamenu 2027 · Šéfkuchaři Eduardo Moles a Alberto Perelli · Philipp's Milán"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Oficiální balíčky Gran Gala, Brindisi, New Year a klubové stoly",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (pro 2 hosty) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (pro 2 hosty)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (max. 4 hosté) · Premium 1.500 € (max. 4 hosté) · Classic 2.000 € (max. 8 hostů) · Deluxe 3.000 € (max. 8 hostů) · VIP Stage 5.000 € (max. 4 hosté) / 10.000 € (max. 8 hostů) · Entry bottle 400 €"
          }
        ],
        "beverages": "Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Oficiální balíčky Gran Gala, Brindisi, New Year a klubové stoly · Philipp's Milán"
      }
    ],
    "conditionsHeading": "Podmínky rezervace a online platby",
    "conditions": [
      "Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047.",
      "Dochvilnost na večeři: při pozdním příchodu nemůže kuchyně zaručit všechna jídla z menu; doražte prosím včas ve 20:00 / 20:45.",
      "Potvrzené rezervace jsou při zrušení ze strany hosta nevratné. Alergie uveďte v objednávce nebo na WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Jaké jsou oficiální ceny na Silvestra 2027 v Philipp's Milán?",
        "a": "Philipp's Milán (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pro 2 hosty) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Jak probíhá rezervace a online platba kartou v Philipp's Milán?",
        "a": "Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047. Potvrzené rezervace jsou při zrušení ze strany hosta nevratné. Alergie uveďte v objednávce nebo na WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Kolik stojí couvert na The Philipp's Show a jídla z menu à la carte?",
        "a": "Couvert restaurace: 10 € · Couvert s Dinner Show (The Philipp's Show): 35 € · Voda San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "da": {
    "title": "Nytårsaften 2027 Philipp's Milano (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milano) · Torsdag den 31. december 2026 (20:00 - 05:00 · 25+)",
    "description": "Nytårsaften 2027 @ Philipp's Milano (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milano · 25+) · Torsdag den 31. december 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (for 2 gæster) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milano",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (for 2 gæster) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Natklub-entré fra kl. 00:30 (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milano). Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Midnatsskål & Klub fra kl. 23:30 (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milano). Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Serveret middag i restauranten (20:00 / 20:45)",
        "price": "350 € (pr. person)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Mød præcist kl. 20:00 / 20:45 til middagen: ved sen ankomst kan køkkenet ikke garantere alle retter på menuen."
      },
      {
        "label": "Gran Gala Silver · Gallamiddag + Klubbord + Moët & Chandon (for 2 gæster)",
        "price": "1.000 € (for 2 gæster)",
        "details": "20:00 / 20:45 - 05:00 · Gallamiddag + Klubbord + 1 Moët & Chandon (for 2 gæster). Mød præcist kl. 20:00 / 20:45 til middagen: ved sen ankomst kan køkkenet ikke garantere alle retter på menuen."
      },
      {
        "label": "Gran Gala Gold · Gallamiddag + Klubbord + Dom Pérignon (for 2 gæster)",
        "price": "1.500 € (for 2 gæster)",
        "details": "20:00 / 20:45 - 05:00 · Gallamiddag + Klubbord + 1 Dom Pérignon (for 2 gæster). Mød præcist kl. 20:00 / 20:45 til middagen: ved sen ankomst kan køkkenet ikke garantere alle retter på menuen."
      },
      {
        "label": "Gran Gala Platinum · Gallamiddag + Klubbord + Magnum Dom Pérignon (for 2 gæster)",
        "price": "2.500 € (for 2 gæster)",
        "details": "20:00 / 20:45 - 05:00 · Gallamiddag + Klubbord + 1 Magnum Dom Pérignon (for 2 gæster). Mød præcist kl. 20:00 / 20:45 til middagen: ved sen ankomst kan køkkenet ikke garantere alle retter på menuen."
      },
      {
        "label": "Basic Table · Reserveret VIP-bord i klubben (maks. 4 gæster · 00:30)",
        "price": "1.000 € (maks. 4 gæster)",
        "details": "00:30 - 05:00 · Basic (maks. 4 gæster) · 100% à la carte (400 €+). Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Reserveret VIP-bord i klubben (maks. 4 gæster · 00:30)",
        "price": "1.500 € (maks. 4 gæster)",
        "details": "00:30 - 05:00 · Premium (maks. 4 gæster) · 100% à la carte (400 €+). Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Reserveret VIP-bord i klubben (maks. 8 gæster · 00:30)",
        "price": "2.000 € (maks. 8 gæster)",
        "details": "00:30 - 05:00 · Classic (maks. 8 gæster) · 100% à la carte (400 €+). Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Reserveret VIP-bord i klubben (maks. 8 gæster · 00:30)",
        "price": "3.000 € (maks. 8 gæster)",
        "details": "00:30 - 05:00 · Deluxe (maks. 8 gæster) · 100% à la carte (400 €+). Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Reserveret VIP-bord i klubben (maks. 4 gæster · 00:30)",
        "price": "5.000 € (maks. 4 gæster)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (maks. 4 gæster) · 100% à la carte. Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Reserveret VIP-bord i klubben (maks. 8 gæster · 00:30)",
        "price": "10.000 € (maks. 8 gæster)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (maks. 8 gæster) · 100% à la carte. Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milano (25+)",
      "Torsdag den 31. december 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (for 2 gæster) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milano (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (for 2 gæster) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Program 31. december · Philipp's Milano",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (for 2 gæster)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Officiel Nytårsmenu 2027 & Pakker (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € pr. person",
        "price": "350 € (pr. person)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € pr. person · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Nytårs-gallamenu 2027 · Køkkenchefer Eduardo Moles & Alberto Perelli",
        "price": "350 € (pr. person)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "VELKOMST",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "FORRET",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "HOVEDRETTER",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "SENT PÅ NATTEN",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (for 2 gæster): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Nytårs-gallamenu 2027 · Køkkenchefer Eduardo Moles & Alberto Perelli · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Officielle pakker Gran Gala, Brindisi, New Year & Klubborde",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (for 2 gæster) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (for 2 gæster)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (maks. 4 gæster) · Premium 1.500 € (maks. 4 gæster) · Classic 2.000 € (maks. 8 gæster) · Deluxe 3.000 € (maks. 8 gæster) · VIP Stage 5.000 € (maks. 4 gæster) / 10.000 € (maks. 8 gæster) · Entry bottle 400 €"
          }
        ],
        "beverages": "Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Officielle pakker Gran Gala, Brindisi, New Year & Klubborde · Philipp's Milano"
      }
    ],
    "conditionsHeading": "Booking- og betalingsbetingelser",
    "conditions": [
      "Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047.",
      "Mød præcist kl. 20:00 / 20:45 til middagen: ved sen ankomst kan køkkenet ikke garantere alle retter på menuen.",
      "Bekræftede bookinger refunderes ikke ved afbestilling. Oplys allergier ved bestilling eller på WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Hvad er priserne til Nytårsaften 2027 på Philipp's Milano?",
        "a": "Philipp's Milano (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (for 2 gæster) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Hvordan booker og betaler man online på Philipp's Milano?",
        "a": "Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047. Bekræftede bookinger refunderes ikke ved afbestilling. Oplys allergier ved bestilling eller på WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Hvad koster kuvert og à la carte-menu til The Philipp's Show?",
        "a": "Kuvertpris Restaurant: 10 € · Kuvertpris med Dinner Show (The Philipp's Show): 35 € · San Pellegrino / Panna vand 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "et": {
    "title": "Aastavahetus 2027 Philipp's Milano (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milano) · Neljapäev, 31. detsember 2026 (20:00 - 05:00 · 25+)",
    "description": "Aastavahetus 2027 @ Philipp's Milano (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milano · 25+) · Neljapäev, 31. detsember 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 külalisele) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milano",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 külalisele) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Klubipääse pärast südaööd (00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milano). Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu."
      },
      {
        "label": "Brindisi Formula · Südaöö tervitusjook ja klubi (23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milano). Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu."
      },
      {
        "label": "Dinner Placée Formula · Õhtusöök restoranis (20:00 / 20:45)",
        "price": "350 € (inimese kohta)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Õhtusöögi täpsus: hilinemise korral ei saa köök tagada kõigi menüüroogade saadavust; palume saabuda kell 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Galaõhtusöök + Klubilaua pakett + Moët & Chandon (2 külalisele)",
        "price": "1.000 € (2 külalisele)",
        "details": "20:00 / 20:45 - 05:00 · Galaõhtusöök + Klubilaua pakett + 1 Moët & Chandon (2 külalisele). Õhtusöögi täpsus: hilinemise korral ei saa köök tagada kõigi menüüroogade saadavust; palume saabuda kell 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Galaõhtusöök + Klubilaua pakett + Dom Pérignon (2 külalisele)",
        "price": "1.500 € (2 külalisele)",
        "details": "20:00 / 20:45 - 05:00 · Galaõhtusöök + Klubilaua pakett + 1 Dom Pérignon (2 külalisele). Õhtusöögi täpsus: hilinemise korral ei saa köök tagada kõigi menüüroogade saadavust; palume saabuda kell 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Galaõhtusöök + Klubilaua pakett + Magnum Dom Pérignon (2 külalisele)",
        "price": "2.500 € (2 külalisele)",
        "details": "20:00 / 20:45 - 05:00 · Galaõhtusöök + Klubilaua pakett + 1 Magnum Dom Pérignon (2 külalisele). Õhtusöögi täpsus: hilinemise korral ei saa köök tagada kõigi menüüroogade saadavust; palume saabuda kell 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Reserveeritud VIP-laud klubis (kuni 4 külalist · 00:30)",
        "price": "1.000 € (kuni 4 külalist)",
        "details": "00:30 - 05:00 · Basic (kuni 4 külalist) · 100% à la carte (400 €+). Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu."
      },
      {
        "label": "Premium Table · Reserveeritud VIP-laud klubis (kuni 4 külalist · 00:30)",
        "price": "1.500 € (kuni 4 külalist)",
        "details": "00:30 - 05:00 · Premium (kuni 4 külalist) · 100% à la carte (400 €+). Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu."
      },
      {
        "label": "Classic Table · Reserveeritud VIP-laud klubis (kuni 8 külalist · 00:30)",
        "price": "2.000 € (kuni 8 külalist)",
        "details": "00:30 - 05:00 · Classic (kuni 8 külalist) · 100% à la carte (400 €+). Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu."
      },
      {
        "label": "Deluxe Table · Reserveeritud VIP-laud klubis (kuni 8 külalist · 00:30)",
        "price": "3.000 € (kuni 8 külalist)",
        "details": "00:30 - 05:00 · Deluxe (kuni 8 külalist) · 100% à la carte (400 €+). Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu."
      },
      {
        "label": "VIP Stage · Reserveeritud VIP-laud klubis (kuni 4 külalist · 00:30)",
        "price": "5.000 € (kuni 4 külalist)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (kuni 4 külalist) · 100% à la carte. Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu."
      },
      {
        "label": "VIP Stage · Reserveeritud VIP-laud klubis (kuni 8 külalist · 00:30)",
        "price": "10.000 € (kuni 8 külalist)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (kuni 8 külalist) · 100% à la carte. Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milano (25+)",
      "Neljapäev, 31. detsember 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 külalisele) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu."
    ],
    "sourceBasis": "Philipp's Milano (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 külalisele) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu.",
    "scheduleHeading": "31. detsembri ajakava · Philipp's Milano",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (2 külalisele)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Ametlik aastavahetuse 2027 menüü ja paketid (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € inimese kohta",
        "price": "350 € (inimese kohta)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € inimese kohta · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Aastavahetuse 2027 galamenüü · Peakokad Eduardo Moles ja Alberto Perelli",
        "price": "350 € (inimese kohta)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "TERVITUS",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "EELROOG",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "PEAROAD",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "HILISÕHTUL",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (2 külalisele): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Aastavahetuse 2027 galamenüü · Peakokad Eduardo Moles ja Alberto Perelli · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Ametlikud paketid Gran Gala, Brindisi, New Year ja klubilauad",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (2 külalisele) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (2 külalisele)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (kuni 4 külalist) · Premium 1.500 € (kuni 4 külalist) · Classic 2.000 € (kuni 8 külalist) · Deluxe 3.000 € (kuni 8 külalist) · VIP Stage 5.000 € (kuni 4 külalist) / 10.000 € (kuni 8 külalist) · Entry bottle 400 €"
          }
        ],
        "beverages": "Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Ametlikud paketid Gran Gala, Brindisi, New Year ja klubilauad · Philipp's Milano"
      }
    ],
    "conditionsHeading": "Broneerimise ja maksmise tingimused",
    "conditions": [
      "Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu.",
      "Õhtusöögi täpsus: hilinemise korral ei saa köök tagada kõigi menüüroogade saadavust; palume saabuda kell 20:00 / 20:45.",
      "Kinnitatud broneeringuid tühistamise korral ei tagastata. Toiduallergiatest teatage tellimusel või WhatsAppis +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Millised on Philipp's Milano aastavahetuse 2027 ametlikud hinnad?",
        "a": "Philipp's Milano (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 külalisele) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Kuidas toimub broneerimine ja kaardimakse Philipp's Milanos?",
        "a": "Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu. Kinnitatud broneeringuid tühistamise korral ei tagastata. Toiduallergiatest teatage tellimusel või WhatsAppis +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Kui palju maksab The Philipp's Show katustasu ja à la carte menüü?",
        "a": "Restorani katustasu: 10 € · Katustasu koos Dinner Show'ga (The Philipp's Show): 35 € · San Pellegrino / Panna vesi 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "fi": {
    "title": "Uusivuosi 2027 Philipp's Milano (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milano) · Torstai 31. joulukuuta 2026 (20:00 - 05:00 · 25+)",
    "description": "Uusivuosi 2027 @ Philipp's Milano (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milano · 25+) · Torstai 31. joulukuuta 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 hengelle) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milano",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 hengelle) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Klubisisäänpääsy klo 00:30 alkaen (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milano). Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä."
      },
      {
        "label": "Brindisi Formula · Keskiyön malja & Klubi klo 23:30 (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milano). Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä."
      },
      {
        "label": "Dinner Placée Formula · Pöytiintarjoiltu illallinen (20:00 / 20:45)",
        "price": "350 € (henkilöltä)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Saavu ajoissa klo 20:00 / 20:45 illalliselle: myöhästyessä keittiö ei voi taata kaikkien menun annosten saatavuutta."
      },
      {
        "label": "Gran Gala Silver · Gaalaillallinen + Klubipöytä + Moët & Chandon (2 hengelle)",
        "price": "1.000 € (2 hengelle)",
        "details": "20:00 / 20:45 - 05:00 · Gaalaillallinen + Klubipöytä + 1 Moët & Chandon (2 hengelle). Saavu ajoissa klo 20:00 / 20:45 illalliselle: myöhästyessä keittiö ei voi taata kaikkien menun annosten saatavuutta."
      },
      {
        "label": "Gran Gala Gold · Gaalaillallinen + Klubipöytä + Dom Pérignon (2 hengelle)",
        "price": "1.500 € (2 hengelle)",
        "details": "20:00 / 20:45 - 05:00 · Gaalaillallinen + Klubipöytä + 1 Dom Pérignon (2 hengelle). Saavu ajoissa klo 20:00 / 20:45 illalliselle: myöhästyessä keittiö ei voi taata kaikkien menun annosten saatavuutta."
      },
      {
        "label": "Gran Gala Platinum · Gaalaillallinen + Klubipöytä + Magnum Dom Pérignon (2 hengelle)",
        "price": "2.500 € (2 hengelle)",
        "details": "20:00 / 20:45 - 05:00 · Gaalaillallinen + Klubipöytä + 1 Magnum Dom Pérignon (2 hengelle). Saavu ajoissa klo 20:00 / 20:45 illalliselle: myöhästyessä keittiö ei voi taata kaikkien menun annosten saatavuutta."
      },
      {
        "label": "Basic Table · Varattu VIP-klubipöytä (enint. 4 vierasta · 00:30)",
        "price": "1.000 € (enint. 4 vierasta)",
        "details": "00:30 - 05:00 · Basic (enint. 4 vierasta) · 100% à la carte (400 €+). Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä."
      },
      {
        "label": "Premium Table · Varattu VIP-klubipöytä (enint. 4 vierasta · 00:30)",
        "price": "1.500 € (enint. 4 vierasta)",
        "details": "00:30 - 05:00 · Premium (enint. 4 vierasta) · 100% à la carte (400 €+). Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä."
      },
      {
        "label": "Classic Table · Varattu VIP-klubipöytä (enint. 8 vierasta · 00:30)",
        "price": "2.000 € (enint. 8 vierasta)",
        "details": "00:30 - 05:00 · Classic (enint. 8 vierasta) · 100% à la carte (400 €+). Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä."
      },
      {
        "label": "Deluxe Table · Varattu VIP-klubipöytä (enint. 8 vierasta · 00:30)",
        "price": "3.000 € (enint. 8 vierasta)",
        "details": "00:30 - 05:00 · Deluxe (enint. 8 vierasta) · 100% à la carte (400 €+). Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä."
      },
      {
        "label": "VIP Stage · Varattu VIP-klubipöytä (enint. 4 vierasta · 00:30)",
        "price": "5.000 € (enint. 4 vierasta)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (enint. 4 vierasta) · 100% à la carte. Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä."
      },
      {
        "label": "VIP Stage · Varattu VIP-klubipöytä (enint. 8 vierasta · 00:30)",
        "price": "10.000 € (enint. 8 vierasta)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (enint. 8 vierasta) · 100% à la carte. Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milano (25+)",
      "Torstai 31. joulukuuta 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 hengelle) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä."
    ],
    "sourceBasis": "Philipp's Milano (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 hengelle) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä.",
    "scheduleHeading": "31. joulukuuta ohjelma · Philipp's Milano",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (2 hengelle)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Virallinen uudenvuoden 2027 gaalamenu ja paketit (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € henkilöltä",
        "price": "350 € (henkilöltä)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € henkilöltä · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Uudenvuoden 2027 gaalamenu · Keittiömestarit Eduardo Moles & Alberto Perelli",
        "price": "350 € (henkilöltä)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "TERVETULIAINEN",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "ALKURUOKA",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "PÄÄRUOAT",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "MYÖHÄÄN YÖLLÄ",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (2 hengelle): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Uudenvuoden 2027 gaalamenu · Keittiömestarit Eduardo Moles & Alberto Perelli · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Viralliset paketit Gran Gala, Brindisi, New Year ja klubipöydät",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (2 hengelle) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (2 hengelle)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (enint. 4 vierasta) · Premium 1.500 € (enint. 4 vierasta) · Classic 2.000 € (enint. 8 vierasta) · Deluxe 3.000 € (enint. 8 vierasta) · VIP Stage 5.000 € (enint. 4 vierasta) / 10.000 € (enint. 8 vierasta) · Entry bottle 400 €"
          }
        ],
        "beverages": "Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Viralliset paketit Gran Gala, Brindisi, New Year ja klubipöydät · Philipp's Milano"
      }
    ],
    "conditionsHeading": "Varaus- ja maksuehdot",
    "conditions": [
      "Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä.",
      "Saavu ajoissa klo 20:00 / 20:45 illalliselle: myöhästyessä keittiö ei voi taata kaikkien menun annosten saatavuutta.",
      "Vahvistettuja varauksia ei palauteta peruutuksen yhteydessä. Ilmoita allergiat kassalla tai WhatsAppissa +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Mitkä ovat Philipp's Milanon uudenvuoden 2027 viralliset hinnat?",
        "a": "Philipp's Milano (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 hengelle) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Miten varaus ja verkkomaksu toimivat Philipp's Milanossa?",
        "a": "Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä. Vahvistettuja varauksia ei palauteta peruutuksen yhteydessä. Ilmoita allergiat kassalla tai WhatsAppissa +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Paljonko The Philipp's Show -kattausmaksu ja à la carte -annokset maksavat?",
        "a": "Ravintolan kattausmaksu: 10 € · Kattausmaksu Dinner Show'lla (The Philipp's Show): 35 € · San Pellegrino / Panna vesi 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "el": {
    "title": "Πρωτοχρονιά 2027 Philipp's Μιλάνο (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Μιλάνο) · Πέμπτη 31 Δεκεμβρίου 2026 (20:00 - 05:00 · 25+)",
    "description": "Πρωτοχρονιά 2027 @ Philipp's Μιλάνο (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Μιλάνο · 25+) · Πέμπτη 31 Δεκεμβρίου 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (για 2 άτομα) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Μιλάνο",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (για 2 άτομα) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Είσοδος στο πάρτι μετά τις 00:30 (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Μιλάνο). Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Πρόποση Μεσονυκτίου & Club (23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Μιλάνο). Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Δείπνο στο εστιατόριο (20:00 / 20:45)",
        "price": "350 € (ανά άτομο)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Συνέπεια προσέλευσης: σε περίπτωση καθυστερημένης άφιξης η κουζίνα δεν εγγυάται τη διαθεσιμότητα όλων των πιάτων· παρακαλούμε προσέλθετε στις 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Δείπνο Gala + Τραπέζι Club + Moët & Chandon (για 2 άτομα)",
        "price": "1.000 € (για 2 άτομα)",
        "details": "20:00 / 20:45 - 05:00 · Δείπνο Gala + Τραπέζι Club + 1 Moët & Chandon (για 2 άτομα). Συνέπεια προσέλευσης: σε περίπτωση καθυστερημένης άφιξης η κουζίνα δεν εγγυάται τη διαθεσιμότητα όλων των πιάτων· παρακαλούμε προσέλθετε στις 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Δείπνο Gala + Τραπέζι Club + Dom Pérignon (για 2 άτομα)",
        "price": "1.500 € (για 2 άτομα)",
        "details": "20:00 / 20:45 - 05:00 · Δείπνο Gala + Τραπέζι Club + 1 Dom Pérignon (για 2 άτομα). Συνέπεια προσέλευσης: σε περίπτωση καθυστερημένης άφιξης η κουζίνα δεν εγγυάται τη διαθεσιμότητα όλων των πιάτων· παρακαλούμε προσέλθετε στις 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Δείπνο Gala + Τραπέζι Club + Magnum Dom Pérignon (για 2 άτομα)",
        "price": "2.500 € (για 2 άτομα)",
        "details": "20:00 / 20:45 - 05:00 · Δείπνο Gala + Τραπέζι Club + 1 Magnum Dom Pérignon (για 2 άτομα). Συνέπεια προσέλευσης: σε περίπτωση καθυστερημένης άφιξης η κουζίνα δεν εγγυάται τη διαθεσιμότητα όλων των πιάτων· παρακαλούμε προσέλθετε στις 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Κρατημένο VIP Τραπέζι Club (έως 4 άτομα · 00:30)",
        "price": "1.000 € (έως 4 άτομα)",
        "details": "00:30 - 05:00 · Basic (έως 4 άτομα) · 100% à la carte (400 €+). Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Κρατημένο VIP Τραπέζι Club (έως 4 άτομα · 00:30)",
        "price": "1.500 € (έως 4 άτομα)",
        "details": "00:30 - 05:00 · Premium (έως 4 άτομα) · 100% à la carte (400 €+). Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Κρατημένο VIP Τραπέζι Club (έως 8 άτομα · 00:30)",
        "price": "2.000 € (έως 8 άτομα)",
        "details": "00:30 - 05:00 · Classic (έως 8 άτομα) · 100% à la carte (400 €+). Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Κρατημένο VIP Τραπέζι Club (έως 8 άτομα · 00:30)",
        "price": "3.000 € (έως 8 άτομα)",
        "details": "00:30 - 05:00 · Deluxe (έως 8 άτομα) · 100% à la carte (400 €+). Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Κρατημένο VIP Τραπέζι Club (έως 4 άτομα · 00:30)",
        "price": "5.000 € (έως 4 άτομα)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (έως 4 άτομα) · 100% à la carte. Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Κρατημένο VIP Τραπέζι Club (έως 8 άτομα · 00:30)",
        "price": "10.000 € (έως 8 άτομα)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (έως 8 άτομα) · 100% à la carte. Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Μιλάνο (25+)",
      "Πέμπτη 31 Δεκεμβρίου 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (για 2 άτομα) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Μιλάνο (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (για 2 άτομα) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Πρόγραμμα 31 Δεκεμβρίου · Philipp's Μιλάνο",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (για 2 άτομα)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Επίσημο Μενού Πρωτοχρονιάς 2027 & Πακέτα (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € ανά άτομο",
        "price": "350 € (ανά άτομο)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € ανά άτομο · Philipp's Μιλάνο"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Γκαλά Μενού Πρωτοχρονιάς 2027 · Chefs Eduardo Moles & Alberto Perelli",
        "price": "350 € (ανά άτομο)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "ΚΑΛΩΣΟΡΙΣΜΑ",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "ΟΡΕΚΤΙΚΟ",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "ΚΥΡΙΩΣ ΠΙΑΤΑ",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "ΑΡΓΑ ΤΗ ΝΥΧΤΑ",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (για 2 άτομα): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Γκαλά Μενού Πρωτοχρονιάς 2027 · Chefs Eduardo Moles & Alberto Perelli · Philipp's Μιλάνο"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Επίσημες Φόρμουλες Gran Gala, Brindisi, New Year & Τραπέζια Club",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (για 2 άτομα) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (για 2 άτομα)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (έως 4 άτομα) · Premium 1.500 € (έως 4 άτομα) · Classic 2.000 € (έως 8 άτομα) · Deluxe 3.000 € (έως 8 άτομα) · VIP Stage 5.000 € (έως 4 άτομα) / 10.000 € (έως 8 άτομα) · Entry bottle 400 €"
          }
        ],
        "beverages": "Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Επίσημες Φόρμουλες Gran Gala, Brindisi, New Year & Τραπέζια Club · Philipp's Μιλάνο"
      }
    ],
    "conditionsHeading": "Όροι Κράτησης και Ηλεκτρονικής Πληρωμής",
    "conditions": [
      "Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047.",
      "Συνέπεια προσέλευσης: σε περίπτωση καθυστερημένης άφιξης η κουζίνα δεν εγγυάται τη διαθεσιμότητα όλων των πιάτων· παρακαλούμε προσέλθετε στις 20:00 / 20:45.",
      "Οι επιβεβαιωμένες κρατήσεις δεν επιστρέφονται σε περίπτωση ακύρωσης. Δηλώστε τυχόν αλλεργίες στην παραγγελία ή στο WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Ποιες είναι οι επίσημες τιμές Πρωτοχρονιάς 2027 στο Philipp's Μιλάνο;",
        "a": "Philipp's Μιλάνο (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (για 2 άτομα) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Πώς γίνεται η κράτηση και η ηλεκτρονική πληρωμή στο Philipp's Μιλάνο;",
        "a": "Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047. Οι επιβεβαιωμένες κρατήσεις δεν επιστρέφονται σε περίπτωση ακύρωσης. Δηλώστε τυχόν αλλεργίες στην παραγγελία ή στο WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Πόσο κοστίζει το κουβέρ του The Philipp's Show και το μενού à la carte;",
        "a": "Κουβέρ Εστιατορίου: 10 € · Κουβέρ με Dinner Show (The Philipp's Show): 35 € · Νερό San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "hu": {
    "title": "Szilveszter 2027 Philipp's Milánó (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milánó) · 2026. december 31., csütörtök (20:00 - 05:00 · 25+)",
    "description": "Szilveszter 2027 @ Philipp's Milánó (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milánó · 25+) · 2026. december 31., csütörtök (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 vendég részére) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milánó",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 vendég részére) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Éjfél utáni klubbelépő (00:30-tól) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milánó). A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül."
      },
      {
        "label": "Brindisi Formula · Éjféli koccintás és klub (23:30-től) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milánó). A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül."
      },
      {
        "label": "Dinner Placée Formula · Ültetett vacsora az étteremben (20:00 / 20:45)",
        "price": "350 € (főre)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Pontosság a vacsorához: késés esetén a konyha nem tudja garantálni a menü minden fogását; kérjük, érkezzen pontosan 20:00 / 20:45 órára."
      },
      {
        "label": "Gran Gala Silver · Gálavacsora + Klubasztal + Moët & Chandon (2 vendég részére)",
        "price": "1.000 € (2 vendég részére)",
        "details": "20:00 / 20:45 - 05:00 · Gálavacsora + Klubasztal + 1 Moët & Chandon (2 vendég részére). Pontosság a vacsorához: késés esetén a konyha nem tudja garantálni a menü minden fogását; kérjük, érkezzen pontosan 20:00 / 20:45 órára."
      },
      {
        "label": "Gran Gala Gold · Gálavacsora + Klubasztal + Dom Pérignon (2 vendég részére)",
        "price": "1.500 € (2 vendég részére)",
        "details": "20:00 / 20:45 - 05:00 · Gálavacsora + Klubasztal + 1 Dom Pérignon (2 vendég részére). Pontosság a vacsorához: késés esetén a konyha nem tudja garantálni a menü minden fogását; kérjük, érkezzen pontosan 20:00 / 20:45 órára."
      },
      {
        "label": "Gran Gala Platinum · Gálavacsora + Klubasztal + Magnum Dom Pérignon (2 vendég részére)",
        "price": "2.500 € (2 vendég részére)",
        "details": "20:00 / 20:45 - 05:00 · Gálavacsora + Klubasztal + 1 Magnum Dom Pérignon (2 vendég részére). Pontosság a vacsorához: késés esetén a konyha nem tudja garantálni a menü minden fogását; kérjük, érkezzen pontosan 20:00 / 20:45 órára."
      },
      {
        "label": "Basic Table · Foglalt VIP klubasztal (max. 4 vendég · 00:30)",
        "price": "1.000 € (max. 4 vendég)",
        "details": "00:30 - 05:00 · Basic (max. 4 vendég) · 100% à la carte (400 €+). A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül."
      },
      {
        "label": "Premium Table · Foglalt VIP klubasztal (max. 4 vendég · 00:30)",
        "price": "1.500 € (max. 4 vendég)",
        "details": "00:30 - 05:00 · Premium (max. 4 vendég) · 100% à la carte (400 €+). A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül."
      },
      {
        "label": "Classic Table · Foglalt VIP klubasztal (max. 8 vendég · 00:30)",
        "price": "2.000 € (max. 8 vendég)",
        "details": "00:30 - 05:00 · Classic (max. 8 vendég) · 100% à la carte (400 €+). A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül."
      },
      {
        "label": "Deluxe Table · Foglalt VIP klubasztal (max. 8 vendég · 00:30)",
        "price": "3.000 € (max. 8 vendég)",
        "details": "00:30 - 05:00 · Deluxe (max. 8 vendég) · 100% à la carte (400 €+). A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül."
      },
      {
        "label": "VIP Stage · Foglalt VIP klubasztal (max. 4 vendég · 00:30)",
        "price": "5.000 € (max. 4 vendég)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (max. 4 vendég) · 100% à la carte. A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül."
      },
      {
        "label": "VIP Stage · Foglalt VIP klubasztal (max. 8 vendég · 00:30)",
        "price": "10.000 € (max. 8 vendég)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (max. 8 vendég) · 100% à la carte. A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milánó (25+)",
      "2026. december 31., csütörtök · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 vendég részére) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül."
    ],
    "sourceBasis": "Philipp's Milánó (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 vendég részére) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül.",
    "scheduleHeading": "December 31-i program · Philipp's Milánó",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (2 vendég részére)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Hivatalos Szilveszteri Menü 2027 és Csomagok (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € főre",
        "price": "350 € (főre)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € főre · Philipp's Milánó"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Szilveszteri Gálamenü 2027 · Eduardo Moles és Alberto Perelli séfek",
        "price": "350 € (főre)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "ÜDVÖZLŐ FALATOK",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "ELŐÉTEL",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "FŐÉTELEK",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "KÉSŐ ÉJJEL",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (2 vendég részére): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Szilveszteri Gálamenü 2027 · Eduardo Moles és Alberto Perelli séfek · Philipp's Milánó"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Hivatalos Gran Gala, Brindisi, New Year és Klubasztal csomagok",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (2 vendég részére) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (2 vendég részére)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (max. 4 vendég) · Premium 1.500 € (max. 4 vendég) · Classic 2.000 € (max. 8 vendég) · Deluxe 3.000 € (max. 8 vendég) · VIP Stage 5.000 € (max. 4 vendég) / 10.000 € (max. 8 vendég) · Entry bottle 400 €"
          }
        ],
        "beverages": "A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Hivatalos Gran Gala, Brindisi, New Year és Klubasztal csomagok · Philipp's Milánó"
      }
    ],
    "conditionsHeading": "Foglalási és online fizetési feltételek",
    "conditions": [
      "A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül.",
      "Pontosság a vacsorához: késés esetén a konyha nem tudja garantálni a menü minden fogását; kérjük, érkezzen pontosan 20:00 / 20:45 órára.",
      "A visszaigazolt foglalások lemondás esetén nem téríthetők vissza. Az ételallergiákat jelezze a megjegyzésben vagy WhatsAppon (+39 351 912 7047). (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Mik a hivatalos Szilveszter 2027 árak a Philipp's Milánóban?",
        "a": "Philipp's Milánó (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 vendég részére) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Hogyan működik a foglalás és az online kártyás fizetés a Philipp's Milánóban?",
        "a": "A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül. A visszaigazolt foglalások lemondás esetén nem téríthetők vissza. Az ételallergiákat jelezze a megjegyzésben vagy WhatsAppon (+39 351 912 7047). (15/12/2026 · 25+)"
      },
      {
        "q": "Mennyibe kerül a The Philipp's Show terítékdíja és az à la carte étlap?",
        "a": "Éttermi terítékdíj (Coperto): 10 € · Terítékdíj Dinner Show-val (The Philipp's Show): 35 € · San Pellegrino / Panna víz 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "ga": {
    "title": "Oíche Chinn Bhliana 2027 Philipp's Milano (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milano) · Déardaoin, 31 Nollaig 2026 (20:00 - 05:00 · 25+)",
    "description": "Oíche Chinn Bhliana 2027 @ Philipp's Milano (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milano · 25+) · Déardaoin, 31 Nollaig 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (do 2 aoi) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milano",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (do 2 aoi) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Cead Isteach tar éis Meán Oíche (00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milano). Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Sláinte Mheán Oíche & Club (23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milano). Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Dinnéar Suíte sa Bhialann (20:00 / 20:45)",
        "price": "350 € (an duine)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Bí in am ag 20:00 / 20:45 don dinnéar: i gcás teacht déanach ní féidir leis an gcistin gach cúrsa ar an mbiachlár a chinntiú."
      },
      {
        "label": "Gran Gala Silver · Dinnéar Mór + Bord Club + Moët & Chandon (do 2 aoi)",
        "price": "1.000 € (do 2 aoi)",
        "details": "20:00 / 20:45 - 05:00 · Dinnéar Mór + Bord Club + 1 Moët & Chandon (do 2 aoi). Bí in am ag 20:00 / 20:45 don dinnéar: i gcás teacht déanach ní féidir leis an gcistin gach cúrsa ar an mbiachlár a chinntiú."
      },
      {
        "label": "Gran Gala Gold · Dinnéar Mór + Bord Club + Dom Pérignon (do 2 aoi)",
        "price": "1.500 € (do 2 aoi)",
        "details": "20:00 / 20:45 - 05:00 · Dinnéar Mór + Bord Club + 1 Dom Pérignon (do 2 aoi). Bí in am ag 20:00 / 20:45 don dinnéar: i gcás teacht déanach ní féidir leis an gcistin gach cúrsa ar an mbiachlár a chinntiú."
      },
      {
        "label": "Gran Gala Platinum · Dinnéar Mór + Bord Club + Magnum Dom Pérignon (do 2 aoi)",
        "price": "2.500 € (do 2 aoi)",
        "details": "20:00 / 20:45 - 05:00 · Dinnéar Mór + Bord Club + 1 Magnum Dom Pérignon (do 2 aoi). Bí in am ag 20:00 / 20:45 don dinnéar: i gcás teacht déanach ní féidir leis an gcistin gach cúrsa ar an mbiachlár a chinntiú."
      },
      {
        "label": "Basic Table · Bord VIP Club in Áirithe (uas. 4 aoi · 00:30)",
        "price": "1.000 € (uas. 4 aoi)",
        "details": "00:30 - 05:00 · Basic (uas. 4 aoi) · 100% à la carte (400 €+). Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Bord VIP Club in Áirithe (uas. 4 aoi · 00:30)",
        "price": "1.500 € (uas. 4 aoi)",
        "details": "00:30 - 05:00 · Premium (uas. 4 aoi) · 100% à la carte (400 €+). Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Bord VIP Club in Áirithe (uas. 8 n-aoi · 00:30)",
        "price": "2.000 € (uas. 8 n-aoi)",
        "details": "00:30 - 05:00 · Classic (uas. 8 n-aoi) · 100% à la carte (400 €+). Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Bord VIP Club in Áirithe (uas. 8 n-aoi · 00:30)",
        "price": "3.000 € (uas. 8 n-aoi)",
        "details": "00:30 - 05:00 · Deluxe (uas. 8 n-aoi) · 100% à la carte (400 €+). Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Bord VIP Club in Áirithe (uas. 4 aoi · 00:30)",
        "price": "5.000 € (uas. 4 aoi)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (uas. 4 aoi) · 100% à la carte. Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Bord VIP Club in Áirithe (uas. 8 n-aoi · 00:30)",
        "price": "10.000 € (uas. 8 n-aoi)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (uas. 8 n-aoi) · 100% à la carte. Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milano (25+)",
      "Déardaoin, 31 Nollaig 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (do 2 aoi) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milano (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (do 2 aoi) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Clár na hOíche 31 Nollaig · Philipp's Milano",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (do 2 aoi)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Biachlár Oifigiúil Oíche Chinn Bhliana 2027 & Pacáistí (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € an duine",
        "price": "350 € (an duine)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € an duine · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Biachlár Mór 2027 · Príomhchócairí Eduardo Moles & Alberto Perelli",
        "price": "350 € (an duine)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "FÁILTE",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "RÉAMHCHÚRSA",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "PRÍOMHCHÚRSAÍ",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "DÉANACH SAN OÍCHE",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (do 2 aoi): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Biachlár Mór 2027 · Príomhchócairí Eduardo Moles & Alberto Perelli · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Pacáistí Oifigiúla Gran Gala, Brindisi, New Year & Boird Chlub",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (do 2 aoi) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (do 2 aoi)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (uas. 4 aoi) · Premium 1.500 € (uas. 4 aoi) · Classic 2.000 € (uas. 8 n-aoi) · Deluxe 3.000 € (uas. 8 n-aoi) · VIP Stage 5.000 € (uas. 4 aoi) / 10.000 € (uas. 8 n-aoi) · Entry bottle 400 €"
          }
        ],
        "beverages": "Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Pacáistí Oifigiúla Gran Gala, Brindisi, New Year & Boird Chlub · Philipp's Milano"
      }
    ],
    "conditionsHeading": "Coinníollacha Áirithinte agus Íocaíochta",
    "conditions": [
      "Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047.",
      "Bí in am ag 20:00 / 20:45 don dinnéar: i gcás teacht déanach ní féidir leis an gcistin gach cúrsa ar an mbiachlár a chinntiú.",
      "Níl áirithintí deimhnithe in-aisíoctha má chuireann an t-aoi ar ceal iad. Cuir ailléirgí in iúl ag an tseiceáil amach nó ar WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Cad iad na praghsanna oifigiúla d'Oíche Chinn Bhliana 2027 ag Philipp's Milano?",
        "a": "Philipp's Milano (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (do 2 aoi) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Conas a dhéantar áirithint agus íocaíocht ar líne ag Philipp's Milano?",
        "a": "Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047. Níl áirithintí deimhnithe in-aisíoctha má chuireann an t-aoi ar ceal iad. Cuir ailléirgí in iúl ag an tseiceáil amach nó ar WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Cé mhéad a chosnaíonn táille The Philipp's Show agus an biachlár à la carte?",
        "a": "Táille Bhoird Bialainne: 10 € · Táille Bhoird le Dinner Show (The Philipp's Show): 35 € · Uisce San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "lv": {
    "title": "Jaunais gads 2027 Philipp's Milāna (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milāna) · Ceturtdiena, 2026. gada 31. decembris (20:00 - 05:00 · 25+)",
    "description": "Jaunais gads 2027 @ Philipp's Milāna (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milāna · 25+) · Ceturtdiena, 2026. gada 31. decembris (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 viesiem) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milāna",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 viesiem) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Ieeja klubā pēc pusnakts (no 00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milāna). Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Pusnakts tosts un klubs (no 23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milāna). Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Vakariņas restorānā (20:00 / 20:45)",
        "price": "350 € (par personu)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Precizitāte vakariņām: kavēšanās gadījumā virtuve nevar garantēt visus ēdienkartes ēdienus; lūdzam ierasties plkst. 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Gala vakariņas + Kluba galdiņš + Moët & Chandon (2 viesiem)",
        "price": "1.000 € (2 viesiem)",
        "details": "20:00 / 20:45 - 05:00 · Gala vakariņas + Kluba galdiņš + 1 Moët & Chandon (2 viesiem). Precizitāte vakariņām: kavēšanās gadījumā virtuve nevar garantēt visus ēdienkartes ēdienus; lūdzam ierasties plkst. 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Gala vakariņas + Kluba galdiņš + Dom Pérignon (2 viesiem)",
        "price": "1.500 € (2 viesiem)",
        "details": "20:00 / 20:45 - 05:00 · Gala vakariņas + Kluba galdiņš + 1 Dom Pérignon (2 viesiem). Precizitāte vakariņām: kavēšanās gadījumā virtuve nevar garantēt visus ēdienkartes ēdienus; lūdzam ierasties plkst. 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Gala vakariņas + Kluba galdiņš + Magnum Dom Pérignon (2 viesiem)",
        "price": "2.500 € (2 viesiem)",
        "details": "20:00 / 20:45 - 05:00 · Gala vakariņas + Kluba galdiņš + 1 Magnum Dom Pérignon (2 viesiem). Precizitāte vakariņām: kavēšanās gadījumā virtuve nevar garantēt visus ēdienkartes ēdienus; lūdzam ierasties plkst. 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Rezervēts VIP galdiņš klubā (līdz 4 viesiem · 00:30)",
        "price": "1.000 € (līdz 4 viesiem)",
        "details": "00:30 - 05:00 · Basic (līdz 4 viesiem) · 100% à la carte (400 €+). Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Rezervēts VIP galdiņš klubā (līdz 4 viesiem · 00:30)",
        "price": "1.500 € (līdz 4 viesiem)",
        "details": "00:30 - 05:00 · Premium (līdz 4 viesiem) · 100% à la carte (400 €+). Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Rezervēts VIP galdiņš klubā (līdz 8 viesiem · 00:30)",
        "price": "2.000 € (līdz 8 viesiem)",
        "details": "00:30 - 05:00 · Classic (līdz 8 viesiem) · 100% à la carte (400 €+). Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Rezervēts VIP galdiņš klubā (līdz 8 viesiem · 00:30)",
        "price": "3.000 € (līdz 8 viesiem)",
        "details": "00:30 - 05:00 · Deluxe (līdz 8 viesiem) · 100% à la carte (400 €+). Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezervēts VIP galdiņš klubā (līdz 4 viesiem · 00:30)",
        "price": "5.000 € (līdz 4 viesiem)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (līdz 4 viesiem) · 100% à la carte. Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezervēts VIP galdiņš klubā (līdz 8 viesiem · 00:30)",
        "price": "10.000 € (līdz 8 viesiem)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (līdz 8 viesiem) · 100% à la carte. Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milāna (25+)",
      "Ceturtdiena, 2026. gada 31. decembris · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 viesiem) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milāna (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 viesiem) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "31. decembra programma · Philipp's Milāna",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (2 viesiem)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Oficiālā Jaunā gada 2027 ēdienkarte un paketes (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € par personu",
        "price": "350 € (par personu)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € par personu · Philipp's Milāna"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Jaunā gada 2027 gala ēdienkarte · Šefpavāri Eduardo Moles un Alberto Perelli",
        "price": "350 € (par personu)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "SAGAIDĪŠANA",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "UZKODA",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "PAMATĒDIENI",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "VĒLU NAKTĪ",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (2 viesiem): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Jaunā gada 2027 gala ēdienkarte · Šefpavāri Eduardo Moles un Alberto Perelli · Philipp's Milāna"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Oficiālās formulas Gran Gala, Brindisi, New Year un kluba galdiņi",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (2 viesiem) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (2 viesiem)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (līdz 4 viesiem) · Premium 1.500 € (līdz 4 viesiem) · Classic 2.000 € (līdz 8 viesiem) · Deluxe 3.000 € (līdz 8 viesiem) · VIP Stage 5.000 € (līdz 4 viesiem) / 10.000 € (līdz 8 viesiem) · Entry bottle 400 €"
          }
        ],
        "beverages": "Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Oficiālās formulas Gran Gala, Brindisi, New Year un kluba galdiņi · Philipp's Milāna"
      }
    ],
    "conditionsHeading": "Rezervācijas un tiešsaistes maksājuma noteikumi",
    "conditions": [
      "Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047.",
      "Precizitāte vakariņām: kavēšanās gadījumā virtuve nevar garantēt visus ēdienkartes ēdienus; lūdzam ierasties plkst. 20:00 / 20:45.",
      "Apstiprinātās rezervācijas atcelšanas gadījumā netiek atmaksātas. Par alerģijām paziņojiet pasūtījumā vai WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Kādas ir oficiālās Jaunā gada 2027 cenas Philipp's Milāna?",
        "a": "Philipp's Milāna (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 viesiem) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Kā notiek rezervācija un tiešsaistes maksājums Philipp's Milāna?",
        "a": "Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047. Apstiprinātās rezervācijas atcelšanas gadījumā netiek atmaksātas. Par alerģijām paziņojiet pasūtījumā vai WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Cik maksā The Philipp's Show klājums un à la carte ēdienkarte?",
        "a": "Restorāna galda klājums: 10 € · Galda klājums ar Dinner Show (The Philipp's Show): 35 € · San Pellegrino / Panna ūdens 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "lt": {
    "title": "Naujieji metai 2027 Philipp's Milanas (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milanas) · Ketvirtadienis, 2026 m. gruodžio 31 d. (20:00 - 05:00 · 25+)",
    "description": "Naujieji metai 2027 @ Philipp's Milanas (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milanas · 25+) · Ketvirtadienis, 2026 m. gruodžio 31 d. (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 svečiams) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milanas",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 svečiams) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Įėjimas į klubą po vidurnakčio (00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milanas). Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Vidurnakčio tostas ir klubas (23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milanas). Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Vakarienė restorane (20:00 / 20:45)",
        "price": "350 € (asmeniui)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Vakarienės punktualumas: pavėlavus virtuvė negali garantuoti visų meniu patiekalų, todėl prašome atvykti 20:00 / 20:45 val."
      },
      {
        "label": "Gran Gala Silver · Gala vakarienė + Klubo staliukas + Moët & Chandon (2 svečiams)",
        "price": "1.000 € (2 svečiams)",
        "details": "20:00 / 20:45 - 05:00 · Gala vakarienė + Klubo staliukas + 1 Moët & Chandon (2 svečiams). Vakarienės punktualumas: pavėlavus virtuvė negali garantuoti visų meniu patiekalų, todėl prašome atvykti 20:00 / 20:45 val."
      },
      {
        "label": "Gran Gala Gold · Gala vakarienė + Klubo staliukas + Dom Pérignon (2 svečiams)",
        "price": "1.500 € (2 svečiams)",
        "details": "20:00 / 20:45 - 05:00 · Gala vakarienė + Klubo staliukas + 1 Dom Pérignon (2 svečiams). Vakarienės punktualumas: pavėlavus virtuvė negali garantuoti visų meniu patiekalų, todėl prašome atvykti 20:00 / 20:45 val."
      },
      {
        "label": "Gran Gala Platinum · Gala vakarienė + Klubo staliukas + Magnum Dom Pérignon (2 svečiams)",
        "price": "2.500 € (2 svečiams)",
        "details": "20:00 / 20:45 - 05:00 · Gala vakarienė + Klubo staliukas + 1 Magnum Dom Pérignon (2 svečiams). Vakarienės punktualumas: pavėlavus virtuvė negali garantuoti visų meniu patiekalų, todėl prašome atvykti 20:00 / 20:45 val."
      },
      {
        "label": "Basic Table · Rezervuotas VIP klubo staliukas (iki 4 svečių · 00:30)",
        "price": "1.000 € (iki 4 svečių)",
        "details": "00:30 - 05:00 · Basic (iki 4 svečių) · 100% à la carte (400 €+). Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Rezervuotas VIP klubo staliukas (iki 4 svečių · 00:30)",
        "price": "1.500 € (iki 4 svečių)",
        "details": "00:30 - 05:00 · Premium (iki 4 svečių) · 100% à la carte (400 €+). Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Rezervuotas VIP klubo staliukas (iki 8 svečių · 00:30)",
        "price": "2.000 € (iki 8 svečių)",
        "details": "00:30 - 05:00 · Classic (iki 8 svečių) · 100% à la carte (400 €+). Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Rezervuotas VIP klubo staliukas (iki 8 svečių · 00:30)",
        "price": "3.000 € (iki 8 svečių)",
        "details": "00:30 - 05:00 · Deluxe (iki 8 svečių) · 100% à la carte (400 €+). Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezervuotas VIP klubo staliukas (iki 4 svečių · 00:30)",
        "price": "5.000 € (iki 4 svečių)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (iki 4 svečių) · 100% à la carte. Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezervuotas VIP klubo staliukas (iki 8 svečių · 00:30)",
        "price": "10.000 € (iki 8 svečių)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (iki 8 svečių) · 100% à la carte. Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milanas (25+)",
      "Ketvirtadienis, 2026 m. gruodžio 31 d. · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 svečiams) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milanas (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 svečiams) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Gruodžio 31 d. programa · Philipp's Milanas",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (2 svečiams)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Oficialus Naujųjų metų 2027 meniu ir paketai (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € asmeniui",
        "price": "350 € (asmeniui)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € asmeniui · Philipp's Milanas"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Naujųjų metų 2027 gala meniu · Šefai Eduardo Moles ir Alberto Perelli",
        "price": "350 € (asmeniui)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "PASITIKIMAS",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "UŽKANDIS",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "PAGRINDINIAI PATIEKALAI",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "VĖLAI NAKTĮ",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (2 svečiams): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Naujųjų metų 2027 gala meniu · Šefai Eduardo Moles ir Alberto Perelli · Philipp's Milanas"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Oficialūs paketai Gran Gala, Brindisi, New Year ir klubo staliukai",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (2 svečiams) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (2 svečiams)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (iki 4 svečių) · Premium 1.500 € (iki 4 svečių) · Classic 2.000 € (iki 8 svečių) · Deluxe 3.000 € (iki 8 svečių) · VIP Stage 5.000 € (iki 4 svečių) / 10.000 € (iki 8 svečių) · Entry bottle 400 €"
          }
        ],
        "beverages": "Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Oficialūs paketai Gran Gala, Brindisi, New Year ir klubo staliukai · Philipp's Milanas"
      }
    ],
    "conditionsHeading": "Rezervacijos ir mokėjimo internetu sąlygos",
    "conditions": [
      "Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047.",
      "Vakarienės punktualumas: pavėlavus virtuvė negali garantuoti visų meniu patiekalų, todėl prašome atvykti 20:00 / 20:45 val.",
      "Patvirtintos rezervacijos atšaukimo atveju negrąžinamos. Apie alergijas praneškite užsakymo metu arba per WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Kokios yra oficialios Naujųjų metų 2027 kainos Philipp's Milanas?",
        "a": "Philipp's Milanas (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (2 svečiams) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Kaip rezervuoti ir atsiskaityti internetu Philipp's Milanas?",
        "a": "Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047. Patvirtintos rezervacijos atšaukimo atveju negrąžinamos. Apie alergijas praneškite užsakymo metu arba per WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Kiek kainuoja The Philipp's Show mokestis ir à la carte patiekalai?",
        "a": "Restorano stalo mokestis: 10 € · Stalo mokestis su Dinner Show (The Philipp's Show): 35 € · San Pellegrino / Panna vanduo 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "mt": {
    "title": "L-Ewwel tas-Sena 2027 Philipp's Milan (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milan) · Il-Ħamis, 31 ta' Diċembru 2026 (20:00 - 05:00 · 25+)",
    "description": "L-Ewwel tas-Sena 2027 @ Philipp's Milan (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milan · 25+) · Il-Ħamis, 31 ta' Diċembru 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (għal 2 mistednin) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milan",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (għal 2 mistednin) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Dħul fil-Klabb wara nofsillejl (00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milan). Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Toast ta' Nofsillejl u Klabb (23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milan). Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Ikla fir-Ristorant (20:00 / 20:45)",
        "price": "350 € (kull persuna)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Puntwalità għall-ikla: f'każ ta' dewmien il-kċina ma tistax tiggarantixxi l-platti kollha tal-menu; jekk jogħġbok wasal fil-ħin fit-20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Ikla Gala + Mejda Klabb + Moët & Chandon (għal 2 mistednin)",
        "price": "1.000 € (għal 2 mistednin)",
        "details": "20:00 / 20:45 - 05:00 · Ikla Gala + Mejda Klabb + 1 Moët & Chandon (għal 2 mistednin). Puntwalità għall-ikla: f'każ ta' dewmien il-kċina ma tistax tiggarantixxi l-platti kollha tal-menu; jekk jogħġbok wasal fil-ħin fit-20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Ikla Gala + Mejda Klabb + Dom Pérignon (għal 2 mistednin)",
        "price": "1.500 € (għal 2 mistednin)",
        "details": "20:00 / 20:45 - 05:00 · Ikla Gala + Mejda Klabb + 1 Dom Pérignon (għal 2 mistednin). Puntwalità għall-ikla: f'każ ta' dewmien il-kċina ma tistax tiggarantixxi l-platti kollha tal-menu; jekk jogħġbok wasal fil-ħin fit-20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Ikla Gala + Mejda Klabb + Magnum Dom Pérignon (għal 2 mistednin)",
        "price": "2.500 € (għal 2 mistednin)",
        "details": "20:00 / 20:45 - 05:00 · Ikla Gala + Mejda Klabb + 1 Magnum Dom Pérignon (għal 2 mistednin). Puntwalità għall-ikla: f'każ ta' dewmien il-kċina ma tistax tiggarantixxi l-platti kollha tal-menu; jekk jogħġbok wasal fil-ħin fit-20:00 / 20:45."
      },
      {
        "label": "Basic Table · Mejda VIP Riservata fil-Klabb (mass. 4 mistednin · 00:30)",
        "price": "1.000 € (mass. 4 mistednin)",
        "details": "00:30 - 05:00 · Basic (mass. 4 mistednin) · 100% à la carte (400 €+). Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Mejda VIP Riservata fil-Klabb (mass. 4 mistednin · 00:30)",
        "price": "1.500 € (mass. 4 mistednin)",
        "details": "00:30 - 05:00 · Premium (mass. 4 mistednin) · 100% à la carte (400 €+). Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Mejda VIP Riservata fil-Klabb (mass. 8 mistednin · 00:30)",
        "price": "2.000 € (mass. 8 mistednin)",
        "details": "00:30 - 05:00 · Classic (mass. 8 mistednin) · 100% à la carte (400 €+). Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Mejda VIP Riservata fil-Klabb (mass. 8 mistednin · 00:30)",
        "price": "3.000 € (mass. 8 mistednin)",
        "details": "00:30 - 05:00 · Deluxe (mass. 8 mistednin) · 100% à la carte (400 €+). Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Mejda VIP Riservata fil-Klabb (mass. 4 mistednin · 00:30)",
        "price": "5.000 € (mass. 4 mistednin)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (mass. 4 mistednin) · 100% à la carte. Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Mejda VIP Riservata fil-Klabb (mass. 8 mistednin · 00:30)",
        "price": "10.000 € (mass. 8 mistednin)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (mass. 8 mistednin) · 100% à la carte. Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milan (25+)",
      "Il-Ħamis, 31 ta' Diċembru 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (għal 2 mistednin) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milan (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (għal 2 mistednin) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Programm tal-31 ta' Diċembru · Philipp's Milan",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (għal 2 mistednin)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Menu Uffiċjali tal-Ewwel tas-Sena 2027 u Pakketti (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € kull persuna",
        "price": "350 € (kull persuna)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € kull persuna · Philipp's Milan"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Menu Gala 2027 · Chefs Eduardo Moles u Alberto Perelli",
        "price": "350 € (kull persuna)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "MERĦBA",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "ANTIPAST",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "PLATT PRINĊIPALI",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "TARD BIL-LEJL",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (għal 2 mistednin): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Menu Gala 2027 · Chefs Eduardo Moles u Alberto Perelli · Philipp's Milan"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Pakketti Uffiċjali Gran Gala, Brindisi, New Year u Imwejjed Klabb",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (għal 2 mistednin) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (għal 2 mistednin)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (mass. 4 mistednin) · Premium 1.500 € (mass. 4 mistednin) · Classic 2.000 € (mass. 8 mistednin) · Deluxe 3.000 € (mass. 8 mistednin) · VIP Stage 5.000 € (mass. 4 mistednin) / 10.000 € (mass. 8 mistednin) · Entry bottle 400 €"
          }
        ],
        "beverages": "Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Pakketti Uffiċjali Gran Gala, Brindisi, New Year u Imwejjed Klabb · Philipp's Milan"
      }
    ],
    "conditionsHeading": "Kundizzjonijiet ta' Prenotazzjoni u Ħlas Online",
    "conditions": [
      "Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047.",
      "Puntwalità għall-ikla: f'każ ta' dewmien il-kċina ma tistax tiggarantixxi l-platti kollha tal-menu; jekk jogħġbok wasal fil-ħin fit-20:00 / 20:45.",
      "Prenotazzjonijiet ikkonfermati ma jitħallsux lura f'każ ta' kanċellazzjoni. Indika kull allerġija fin-noti jew fuq WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "X'inhuma l-prezzijiet uffiċjali għall-Ewwel tas-Sena 2027 f'Philipp's Milan?",
        "a": "Philipp's Milan (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (għal 2 mistednin) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Kif taħdem il-prenotazzjoni u l-ħlas online f'Philipp's Milan?",
        "a": "Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047. Prenotazzjonijiet ikkonfermati ma jitħallsux lura f'każ ta' kanċellazzjoni. Indika kull allerġija fin-noti jew fuq WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Kemm jiswa l-coperto ta' The Philipp's Show u l-menu à la carte?",
        "a": "Coperto tar-Ristorant: 10 € · Coperto ma' Dinner Show (The Philipp's Show): 35 € · Ilma San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "pl": {
    "title": "Sylwester 2027 Philipp's Mediolan (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Mediolan) · Czwartek, 31 grudnia 2026 r. (20:00 - 05:00 · 25+)",
    "description": "Sylwester 2027 @ Philipp's Mediolan (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Mediolan · 25+) · Czwartek, 31 grudnia 2026 r. (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (dla 2 gości) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Mediolan",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (dla 2 gości) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Wstęp do klubu po północy (od 00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Mediolan). Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Toast o północy i klub (od 23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Mediolan). Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Kolacja zasiadana w restauracji (20:00 / 20:45)",
        "price": "350 € (za osobę)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Punktualność na kolacji: w razie spóźnienia kuchnia nie gwarantuje dostępności wszystkich dań z menu; prosimy o przybycie o 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Kolacja Galowa + Stolik w Klubie + Moët & Chandon (dla 2 gości)",
        "price": "1.000 € (dla 2 gości)",
        "details": "20:00 / 20:45 - 05:00 · Kolacja Galowa + Stolik w Klubie + 1 Moët & Chandon (dla 2 gości). Punktualność na kolacji: w razie spóźnienia kuchnia nie gwarantuje dostępności wszystkich dań z menu; prosimy o przybycie o 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Kolacja Galowa + Stolik w Klubie + Dom Pérignon (dla 2 gości)",
        "price": "1.500 € (dla 2 gości)",
        "details": "20:00 / 20:45 - 05:00 · Kolacja Galowa + Stolik w Klubie + 1 Dom Pérignon (dla 2 gości). Punktualność na kolacji: w razie spóźnienia kuchnia nie gwarantuje dostępności wszystkich dań z menu; prosimy o przybycie o 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Kolacja Galowa + Stolik w Klubie + Magnum Dom Pérignon (dla 2 gości)",
        "price": "2.500 € (dla 2 gości)",
        "details": "20:00 / 20:45 - 05:00 · Kolacja Galowa + Stolik w Klubie + 1 Magnum Dom Pérignon (dla 2 gości). Punktualność na kolacji: w razie spóźnienia kuchnia nie gwarantuje dostępności wszystkich dań z menu; prosimy o przybycie o 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Rezerwowany stolik VIP w klubie (maks. 4 gości · 00:30)",
        "price": "1.000 € (maks. 4 gości)",
        "details": "00:30 - 05:00 · Basic (maks. 4 gości) · 100% à la carte (400 €+). Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Rezerwowany stolik VIP w klubie (maks. 4 gości · 00:30)",
        "price": "1.500 € (maks. 4 gości)",
        "details": "00:30 - 05:00 · Premium (maks. 4 gości) · 100% à la carte (400 €+). Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Rezerwowany stolik VIP w klubie (maks. 8 gości · 00:30)",
        "price": "2.000 € (maks. 8 gości)",
        "details": "00:30 - 05:00 · Classic (maks. 8 gości) · 100% à la carte (400 €+). Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Rezerwowany stolik VIP w klubie (maks. 8 gości · 00:30)",
        "price": "3.000 € (maks. 8 gości)",
        "details": "00:30 - 05:00 · Deluxe (maks. 8 gości) · 100% à la carte (400 €+). Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezerwowany stolik VIP w klubie (maks. 4 gości · 00:30)",
        "price": "5.000 € (maks. 4 gości)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (maks. 4 gości) · 100% à la carte. Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezerwowany stolik VIP w klubie (maks. 8 gości · 00:30)",
        "price": "10.000 € (maks. 8 gości)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (maks. 8 gości) · 100% à la carte. Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Mediolan (25+)",
      "Czwartek, 31 grudnia 2026 r. · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (dla 2 gości) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Mediolan (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (dla 2 gości) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Program 31 grudnia · Philipp's Mediolan",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (dla 2 gości)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Oficjalne Menu Sylwestrowe 2027 i Pakiety (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € za osobę",
        "price": "350 € (za osobę)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € za osobę · Philipp's Mediolan"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Menu Galowe Sylwester 2027 · Szefowie Eduardo Moles i Alberto Perelli",
        "price": "350 € (za osobę)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "POWITANIE",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "PRZYSTAWKA",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "DANIA GŁÓWNE",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "PÓŹNĄ NOCĄ",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (dla 2 gości): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Menu Galowe Sylwester 2027 · Szefowie Eduardo Moles i Alberto Perelli · Philipp's Mediolan"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Oficjalne formuły Gran Gala, Brindisi, New Year i stoliki klubowe",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (dla 2 gości) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (dla 2 gości)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (maks. 4 gości) · Premium 1.500 € (maks. 4 gości) · Classic 2.000 € (maks. 8 gości) · Deluxe 3.000 € (maks. 8 gości) · VIP Stage 5.000 € (maks. 4 gości) / 10.000 € (maks. 8 gości) · Entry bottle 400 €"
          }
        ],
        "beverages": "Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Oficjalne formuły Gran Gala, Brindisi, New Year i stoliki klubowe · Philipp's Mediolan"
      }
    ],
    "conditionsHeading": "Warunki rezerwacji i płatności online",
    "conditions": [
      "Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047.",
      "Punktualność na kolacji: w razie spóźnienia kuchnia nie gwarantuje dostępności wszystkich dań z menu; prosimy o przybycie o 20:00 / 20:45.",
      "Potwierdzone rezerwacje są bezzwrotne w przypadku rezygnacji gościa. Alergie pokarmowe zgłoś w zamówieniu lub na WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Jakie są oficjalne ceny na Sylwestra 2027 w Philipp's Mediolan?",
        "a": "Philipp's Mediolan (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (dla 2 gości) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Jak działa rezerwacja i płatność kartą online w Philipp's Mediolan?",
        "a": "Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047. Potwierdzone rezerwacje są bezzwrotne w przypadku rezygnacji gościa. Alergie pokarmowe zgłoś w zamówieniu lub na WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Ile kosztuje coperto na The Philipp's Show oraz dania z karty?",
        "a": "Nakrycie restauracyjne (Coperto): 10 € · Nakrycie z Dinner Show (The Philipp's Show): 35 € · Woda San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "ro": {
    "title": "Revelion 2027 Philipp's Milano (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milano) · Joi, 31 decembrie 2026 (20:00 - 05:00 · 25+)",
    "description": "Revelion 2027 @ Philipp's Milano (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milano · 25+) · Joi, 31 decembrie 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pentru 2 oaspeți) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milano",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pentru 2 oaspeți) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Intrare Party după Miezul Nopții (00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milano). Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Șampanie la Miezul Nopții & Club (23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milano). Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Cină Servită la Restaurant (20:00 / 20:45)",
        "price": "350 € (de persoană)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Punctualitate la cină: în caz de întârziere, bucătăria nu poate garanta disponibilitatea tuturor preparatelor din meniu; vă rugăm să sosiți la ora 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Cină Festivă + Masă Club + Moët & Chandon (pentru 2 oaspeți)",
        "price": "1.000 € (pentru 2 oaspeți)",
        "details": "20:00 / 20:45 - 05:00 · Cină Festivă + Masă Club + 1 Moët & Chandon (pentru 2 oaspeți). Punctualitate la cină: în caz de întârziere, bucătăria nu poate garanta disponibilitatea tuturor preparatelor din meniu; vă rugăm să sosiți la ora 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Cină Festivă + Masă Club + Dom Pérignon (pentru 2 oaspeți)",
        "price": "1.500 € (pentru 2 oaspeți)",
        "details": "20:00 / 20:45 - 05:00 · Cină Festivă + Masă Club + 1 Dom Pérignon (pentru 2 oaspeți). Punctualitate la cină: în caz de întârziere, bucătăria nu poate garanta disponibilitatea tuturor preparatelor din meniu; vă rugăm să sosiți la ora 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Cină Festivă + Masă Club + Magnum Dom Pérignon (pentru 2 oaspeți)",
        "price": "2.500 € (pentru 2 oaspeți)",
        "details": "20:00 / 20:45 - 05:00 · Cină Festivă + Masă Club + 1 Magnum Dom Pérignon (pentru 2 oaspeți). Punctualitate la cină: în caz de întârziere, bucătăria nu poate garanta disponibilitatea tuturor preparatelor din meniu; vă rugăm să sosiți la ora 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Masă VIP Rezervată în Club (max. 4 oaspeți · 00:30)",
        "price": "1.000 € (max. 4 oaspeți)",
        "details": "00:30 - 05:00 · Basic (max. 4 oaspeți) · 100% à la carte (400 €+). Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Premium Table · Masă VIP Rezervată în Club (max. 4 oaspeți · 00:30)",
        "price": "1.500 € (max. 4 oaspeți)",
        "details": "00:30 - 05:00 · Premium (max. 4 oaspeți) · 100% à la carte (400 €+). Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Classic Table · Masă VIP Rezervată în Club (max. 8 oaspeți · 00:30)",
        "price": "2.000 € (max. 8 oaspeți)",
        "details": "00:30 - 05:00 · Classic (max. 8 oaspeți) · 100% à la carte (400 €+). Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Masă VIP Rezervată în Club (max. 8 oaspeți · 00:30)",
        "price": "3.000 € (max. 8 oaspeți)",
        "details": "00:30 - 05:00 · Deluxe (max. 8 oaspeți) · 100% à la carte (400 €+). Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Masă VIP Rezervată în Club (max. 4 oaspeți · 00:30)",
        "price": "5.000 € (max. 4 oaspeți)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (max. 4 oaspeți) · 100% à la carte. Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Masă VIP Rezervată în Club (max. 8 oaspeți · 00:30)",
        "price": "10.000 € (max. 8 oaspeți)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (max. 8 oaspeți) · 100% à la carte. Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milano (25+)",
      "Joi, 31 decembrie 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pentru 2 oaspeți) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milano (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pentru 2 oaspeți) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047.",
    "scheduleHeading": "Program 31 decembrie · Philipp's Milano",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (pentru 2 oaspeți)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Meniul Oficial de Revelion 2027 & Pachete (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € de persoană",
        "price": "350 € (de persoană)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € de persoană · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Meniu Festiv Revelion 2027 · Chefs Eduardo Moles și Alberto Perelli",
        "price": "350 € (de persoană)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "BUN VENIT",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "ANTREU",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "FELURI PRINCIPALE",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "TÂRZIU ÎN NOAPTE",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (pentru 2 oaspeți): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Meniu Festiv Revelion 2027 · Chefs Eduardo Moles și Alberto Perelli · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Formule Oficiale Gran Gala, Brindisi, New Year și Mese Club",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (pentru 2 oaspeți) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (pentru 2 oaspeți)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (max. 4 oaspeți) · Premium 1.500 € (max. 4 oaspeți) · Classic 2.000 € (max. 8 oaspeți) · Deluxe 3.000 € (max. 8 oaspeți) · VIP Stage 5.000 € (max. 4 oaspeți) / 10.000 € (max. 8 oaspeți) · Entry bottle 400 €"
          }
        ],
        "beverages": "Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Formule Oficiale Gran Gala, Brindisi, New Year și Mese Club · Philipp's Milano"
      }
    ],
    "conditionsHeading": "Condiții de rezervare și plată online",
    "conditions": [
      "Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047.",
      "Punctualitate la cină: în caz de întârziere, bucătăria nu poate garanta disponibilitatea tuturor preparatelor din meniu; vă rugăm să sosiți la ora 20:00 / 20:45.",
      "Rezervările confirmate sunt nerambursabile în caz de anulare din partea clientului. Menționați alergiile alimentare în comandă sau pe WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Care sunt prețurile oficiale de Revelion 2027 la Philipp's Milano?",
        "a": "Philipp's Milano (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pentru 2 oaspeți) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Cum funcționează rezervarea și plata online cu cardul la Philipp's Milano?",
        "a": "Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047. Rezervările confirmate sunt nerambursabile în caz de anulare din partea clientului. Menționați alergiile alimentare în comandă sau pe WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Cât costă coperto pentru The Philipp's Show și preparatele à la carte?",
        "a": "Coperto Restaurant: 10 € · Coperto cu Dinner Show (The Philipp's Show): 35 € · Apă San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "sk": {
    "title": "Silvester 2027 Philipp's Miláno (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Miláno) · Štvrtok 31. decembra 2026 (20:00 - 05:00 · 25+)",
    "description": "Silvester 2027 @ Philipp's Miláno (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Miláno · 25+) · Štvrtok 31. decembra 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pre 2 hostí) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Miláno",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pre 2 hostí) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Vstup na párty po polnoci (od 00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Miláno). Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Polnočný prípitok a klub (od 23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Miláno). Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Servírovaná večera v reštaurácii (20:00 / 20:45)",
        "price": "350 € (na osobu)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Dochvíľnosť na večeru: pri neskorom príchode kuchyňa nevie zaručiť všetky chody z menu; príďte prosím načas o 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Galavečera + Klubový stôl + Moët & Chandon (pre 2 hostí)",
        "price": "1.000 € (pre 2 hostí)",
        "details": "20:00 / 20:45 - 05:00 · Galavečera + Klubový stôl + 1 Moët & Chandon (pre 2 hostí). Dochvíľnosť na večeru: pri neskorom príchode kuchyňa nevie zaručiť všetky chody z menu; príďte prosím načas o 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Galavečera + Klubový stôl + Dom Pérignon (pre 2 hostí)",
        "price": "1.500 € (pre 2 hostí)",
        "details": "20:00 / 20:45 - 05:00 · Galavečera + Klubový stôl + 1 Dom Pérignon (pre 2 hostí). Dochvíľnosť na večeru: pri neskorom príchode kuchyňa nevie zaručiť všetky chody z menu; príďte prosím načas o 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Galavečera + Klubový stôl + Magnum Dom Pérignon (pre 2 hostí)",
        "price": "2.500 € (pre 2 hostí)",
        "details": "20:00 / 20:45 - 05:00 · Galavečera + Klubový stôl + 1 Magnum Dom Pérignon (pre 2 hostí). Dochvíľnosť na večeru: pri neskorom príchode kuchyňa nevie zaručiť všetky chody z menu; príďte prosím načas o 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Rezervovaný VIP stôl v klube (max. 4 hostia · 00:30)",
        "price": "1.000 € (max. 4 hostia)",
        "details": "00:30 - 05:00 · Basic (max. 4 hostia) · 100% à la carte (400 €+). Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Rezervovaný VIP stôl v klube (max. 4 hostia · 00:30)",
        "price": "1.500 € (max. 4 hostia)",
        "details": "00:30 - 05:00 · Premium (max. 4 hostia) · 100% à la carte (400 €+). Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Rezervovaný VIP stôl v klube (max. 8 hostí · 00:30)",
        "price": "2.000 € (max. 8 hostí)",
        "details": "00:30 - 05:00 · Classic (max. 8 hostí) · 100% à la carte (400 €+). Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Rezervovaný VIP stôl v klube (max. 8 hostí · 00:30)",
        "price": "3.000 € (max. 8 hostí)",
        "details": "00:30 - 05:00 · Deluxe (max. 8 hostí) · 100% à la carte (400 €+). Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezervovaný VIP stôl v klube (max. 4 hostia · 00:30)",
        "price": "5.000 € (max. 4 hostia)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (max. 4 hostia) · 100% à la carte. Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezervovaný VIP stôl v klube (max. 8 hostí · 00:30)",
        "price": "10.000 € (max. 8 hostí)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (max. 8 hostí) · 100% à la carte. Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Miláno (25+)",
      "Štvrtok 31. decembra 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pre 2 hostí) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Miláno (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pre 2 hostí) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Program 31. decembra · Philipp's Miláno",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (pre 2 hostí)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Oficiálne silvestrovské menu 2027 a balíčky (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € na osobu",
        "price": "350 € (na osobu)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € na osobu · Philipp's Miláno"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Silvestrovské galamenu 2027 · Šéfkuchári Eduardo Moles a Alberto Perelli",
        "price": "350 € (na osobu)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "PRIVÍTANIE",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "PREDJEDLO",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "HLAVNÉ CHODY",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "NESKORO V NOCI",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (pre 2 hostí): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Silvestrovské galamenu 2027 · Šéfkuchári Eduardo Moles a Alberto Perelli · Philipp's Miláno"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Oficiálne balíčky Gran Gala, Brindisi, New Year a klubové stoly",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (pre 2 hostí) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (pre 2 hostí)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (max. 4 hostia) · Premium 1.500 € (max. 4 hostia) · Classic 2.000 € (max. 8 hostí) · Deluxe 3.000 € (max. 8 hostí) · VIP Stage 5.000 € (max. 4 hostia) / 10.000 € (max. 8 hostí) · Entry bottle 400 €"
          }
        ],
        "beverages": "Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Oficiálne balíčky Gran Gala, Brindisi, New Year a klubové stoly · Philipp's Miláno"
      }
    ],
    "conditionsHeading": "Podmienky rezervácie a online platby",
    "conditions": [
      "Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047.",
      "Dochvíľnosť na večeru: pri neskorom príchode kuchyňa nevie zaručiť všetky chody z menu; príďte prosím načas o 20:00 / 20:45.",
      "Potvrdené rezervácie sú pri zrušení hosťom nevratné. Alergie uveďte v objednávke alebo na WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Aké sú oficiálne ceny na Silvestra 2027 v Philipp's Miláno?",
        "a": "Philipp's Miláno (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (pre 2 hostí) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Ako prebieha rezervácia a online platba kartou v Philipp's Miláno?",
        "a": "Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047. Potvrdené rezervácie sú pri zrušení hosťom nevratné. Alergie uveďte v objednávke alebo na WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Koľko stojí couvert na The Philipp's Show a jedlá à la carte?",
        "a": "Couvert reštaurácie: 10 € · Couvert s Dinner Show (The Philipp's Show): 35 € · Voda San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "sl": {
    "title": "Silvestrovanje 2027 Philipp's Milano (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milano) · Četrtek, 31. december 2026 (20:00 - 05:00 · 25+)",
    "description": "Silvestrovanje 2027 @ Philipp's Milano (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milano · 25+) · Četrtek, 31. december 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milano",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Vstop v klub po polnoči (od 00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milano). Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Polnočna zdravica in klub (od 23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milano). Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Postrežena večerja v restavraciji (20:00 / 20:45)",
        "price": "350 € (na osebo)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Točnost za večerjo: ob poznem prihodu kuhinja ne more zagotoviti vseh jedi z menija; prosimo za točen prihod ob 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Gala večerja + Klubska miza + Moët & Chandon (za 2 gosta)",
        "price": "1.000 € (za 2 gosta)",
        "details": "20:00 / 20:45 - 05:00 · Gala večerja + Klubska miza + 1 Moët & Chandon (za 2 gosta). Točnost za večerjo: ob poznem prihodu kuhinja ne more zagotoviti vseh jedi z menija; prosimo za točen prihod ob 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Gala večerja + Klubska miza + Dom Pérignon (za 2 gosta)",
        "price": "1.500 € (za 2 gosta)",
        "details": "20:00 / 20:45 - 05:00 · Gala večerja + Klubska miza + 1 Dom Pérignon (za 2 gosta). Točnost za večerjo: ob poznem prihodu kuhinja ne more zagotoviti vseh jedi z menija; prosimo za točen prihod ob 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Gala večerja + Klubska miza + Magnum Dom Pérignon (za 2 gosta)",
        "price": "2.500 € (za 2 gosta)",
        "details": "20:00 / 20:45 - 05:00 · Gala večerja + Klubska miza + 1 Magnum Dom Pérignon (za 2 gosta). Točnost za večerjo: ob poznem prihodu kuhinja ne more zagotoviti vseh jedi z menija; prosimo za točen prihod ob 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Rezervirana VIP miza v klubu (največ 4 gostje · 00:30)",
        "price": "1.000 € (največ 4 gostje)",
        "details": "00:30 - 05:00 · Basic (največ 4 gostje) · 100% à la carte (400 €+). Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Rezervirana VIP miza v klubu (največ 4 gostje · 00:30)",
        "price": "1.500 € (največ 4 gostje)",
        "details": "00:30 - 05:00 · Premium (največ 4 gostje) · 100% à la carte (400 €+). Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Rezervirana VIP miza v klubu (največ 8 gostov · 00:30)",
        "price": "2.000 € (največ 8 gostov)",
        "details": "00:30 - 05:00 · Classic (največ 8 gostov) · 100% à la carte (400 €+). Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Rezervirana VIP miza v klubu (največ 8 gostov · 00:30)",
        "price": "3.000 € (največ 8 gostov)",
        "details": "00:30 - 05:00 · Deluxe (največ 8 gostov) · 100% à la carte (400 €+). Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezervirana VIP miza v klubu (največ 4 gostje · 00:30)",
        "price": "5.000 € (največ 4 gostje)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (največ 4 gostje) · 100% à la carte. Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezervirana VIP miza v klubu (največ 8 gostov · 00:30)",
        "price": "10.000 € (največ 8 gostov)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (največ 8 gostov) · 100% à la carte. Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milano (25+)",
      "Četrtek, 31. december 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milano (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Program 31. decembra · Philipp's Milano",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (za 2 gosta)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Uradni silvestrski jedilnik 2027 in paketi (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € na osebo",
        "price": "350 € (na osebo)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € na osebo · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Silvestrski gala jedilnik 2027 · Chefa Eduardo Moles in Alberto Perelli",
        "price": "350 € (na osebo)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "DOBRODOŠLICA",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "PREDJED",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "GLAVNE JEDI",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "POZNO PONOČI",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (za 2 gosta): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Silvestrski gala jedilnik 2027 · Chefa Eduardo Moles in Alberto Perelli · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Uradne formule Gran Gala, Brindisi, New Year in klubske mize",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (za 2 gosta) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (za 2 gosta)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (največ 4 gostje) · Premium 1.500 € (največ 4 gostje) · Classic 2.000 € (največ 8 gostov) · Deluxe 3.000 € (največ 8 gostov) · VIP Stage 5.000 € (največ 4 gostje) / 10.000 € (največ 8 gostov) · Entry bottle 400 €"
          }
        ],
        "beverages": "Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Uradne formule Gran Gala, Brindisi, New Year in klubske mize · Philipp's Milano"
      }
    ],
    "conditionsHeading": "Pogoji rezervacije in spletnega plačila",
    "conditions": [
      "Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047.",
      "Točnost za večerjo: ob poznem prihodu kuhinja ne more zagotoviti vseh jedi z menija; prosimo za točen prihod ob 20:00 / 20:45.",
      "Potrjene rezervacije ob odpovedi gosta niso vračljive. Alergije sporočite ob naročilu ali na WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Kakšne so uradne cene za Silvestrovanje 2027 v Philipp's Milano?",
        "a": "Philipp's Milano (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Kako potekata rezervacija in spletno plačilo v Philipp's Milano?",
        "a": "Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047. Potrjene rezervacije ob odpovedi gosta niso vračljive. Alergije sporočite ob naročilu ali na WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Koliko stane pogrinjek za The Philipp's Show in jedi po naročilu?",
        "a": "Pogrinjek v restavraciji: 10 € · Pogrinjek z Dinner Showom (The Philipp's Show): 35 € · Voda San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "sv": {
    "title": "Nyårsafton 2027 Philipp's Milano (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milano) · Torsdag 31 december 2026 (20:00 - 05:00 · 25+)",
    "description": "Nyårsafton 2027 @ Philipp's Milano (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milano · 25+) · Torsdag 31 december 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (för 2 gäster) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milano",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (för 2 gäster) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Klubbentré efter midnatt (från 00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milano). Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Midnattsskål & Klubb (från 23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milano). Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Serverad middag i restaurangen (20:00 / 20:45)",
        "price": "350 € (per person)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Kom i tid kl. 20:00 / 20:45 till middagen: vid sen ankomst kan köket inte garantera samtliga rätter på menyn."
      },
      {
        "label": "Gran Gala Silver · Galamiddag + Klubbord + Moët & Chandon (för 2 gäster)",
        "price": "1.000 € (för 2 gäster)",
        "details": "20:00 / 20:45 - 05:00 · Galamiddag + Klubbord + 1 Moët & Chandon (för 2 gäster). Kom i tid kl. 20:00 / 20:45 till middagen: vid sen ankomst kan köket inte garantera samtliga rätter på menyn."
      },
      {
        "label": "Gran Gala Gold · Galamiddag + Klubbord + Dom Pérignon (för 2 gäster)",
        "price": "1.500 € (för 2 gäster)",
        "details": "20:00 / 20:45 - 05:00 · Galamiddag + Klubbord + 1 Dom Pérignon (för 2 gäster). Kom i tid kl. 20:00 / 20:45 till middagen: vid sen ankomst kan köket inte garantera samtliga rätter på menyn."
      },
      {
        "label": "Gran Gala Platinum · Galamiddag + Klubbord + Magnum Dom Pérignon (för 2 gäster)",
        "price": "2.500 € (för 2 gäster)",
        "details": "20:00 / 20:45 - 05:00 · Galamiddag + Klubbord + 1 Magnum Dom Pérignon (för 2 gäster). Kom i tid kl. 20:00 / 20:45 till middagen: vid sen ankomst kan köket inte garantera samtliga rätter på menyn."
      },
      {
        "label": "Basic Table · Reserverat VIP-bord i klubben (max 4 gäster · 00:30)",
        "price": "1.000 € (max 4 gäster)",
        "details": "00:30 - 05:00 · Basic (max 4 gäster) · 100% à la carte (400 €+). Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Reserverat VIP-bord i klubben (max 4 gäster · 00:30)",
        "price": "1.500 € (max 4 gäster)",
        "details": "00:30 - 05:00 · Premium (max 4 gäster) · 100% à la carte (400 €+). Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Reserverat VIP-bord i klubben (max 8 gäster · 00:30)",
        "price": "2.000 € (max 8 gäster)",
        "details": "00:30 - 05:00 · Classic (max 8 gäster) · 100% à la carte (400 €+). Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Reserverat VIP-bord i klubben (max 8 gäster · 00:30)",
        "price": "3.000 € (max 8 gäster)",
        "details": "00:30 - 05:00 · Deluxe (max 8 gäster) · 100% à la carte (400 €+). Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Reserverat VIP-bord i klubben (max 4 gäster · 00:30)",
        "price": "5.000 € (max 4 gäster)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (max 4 gäster) · 100% à la carte. Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Reserverat VIP-bord i klubben (max 8 gäster · 00:30)",
        "price": "10.000 € (max 8 gäster)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (max 8 gäster) · 100% à la carte. Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milano (25+)",
      "Torsdag 31 december 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (för 2 gäster) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milano (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (för 2 gäster) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Program 31 december · Philipp's Milano",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (för 2 gäster)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Officiell Nyårsmeny 2027 & Paket (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € per person",
        "price": "350 € (per person)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € per person · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Nyårs-galameny 2027 · Köksmästare Eduardo Moles & Alberto Perelli",
        "price": "350 € (per person)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "VÄLKOMST",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "FÖRRÄTT",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "HUVUDRÄTTER",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "SENT PÅ NATTEN",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (för 2 gäster): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Nyårs-galameny 2027 · Köksmästare Eduardo Moles & Alberto Perelli · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Officiella paket Gran Gala, Brindisi, New Year & Klubbord",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (för 2 gäster) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (för 2 gäster)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (max 4 gäster) · Premium 1.500 € (max 4 gäster) · Classic 2.000 € (max 8 gäster) · Deluxe 3.000 € (max 8 gäster) · VIP Stage 5.000 € (max 4 gäster) / 10.000 € (max 8 gäster) · Entry bottle 400 €"
          }
        ],
        "beverages": "Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Officiella paket Gran Gala, Brindisi, New Year & Klubbord · Philipp's Milano"
      }
    ],
    "conditionsHeading": "Boknings- och betalningsvillkor",
    "conditions": [
      "Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047.",
      "Kom i tid kl. 20:00 / 20:45 till middagen: vid sen ankomst kan köket inte garantera samtliga rätter på menyn.",
      "Bekräftade bokningar återbetalas ej vid avbokning. Meddela allergier i kassan eller på WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Vilka är de officiella priserna för Nyårsafton 2027 på Philipp's Milano?",
        "a": "Philipp's Milano (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (för 2 gäster) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Hur bokar och betalar man online på Philipp's Milano?",
        "a": "Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047. Bekräftade bokningar återbetalas ej vid avbokning. Meddela allergier i kassan eller på WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Vad kostar kuvertavgiften för The Philipp's Show och à la carte-menyn?",
        "a": "Kuvertavgift Restaurang: 10 € · Kuvertavgift med Dinner Show (The Philipp's Show): 35 € · San Pellegrino / Panna vatten 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "no": {
    "title": "Nyttårsaften 2027 Philipp's Milano (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milano) · Torsdag 31. desember 2026 (20:00 - 05:00 · 25+)",
    "description": "Nyttårsaften 2027 @ Philipp's Milano (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milano · 25+) · Torsdag 31. desember 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (for 2 gjester) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milano",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (for 2 gjester) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Klubbinngang etter midnatt (fra 00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milano). Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Midnattsskål & Klubb (fra 23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milano). Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Servert middag i restauranten (20:00 / 20:45)",
        "price": "350 € (per person)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Møt presis kl. 20:00 / 20:45 til middagen: ved sen ankomst kan kjøkkenet ikke garantere alle retter på menyen."
      },
      {
        "label": "Gran Gala Silver · Gallamiddag + Klubbord + Moët & Chandon (for 2 gjester)",
        "price": "1.000 € (for 2 gjester)",
        "details": "20:00 / 20:45 - 05:00 · Gallamiddag + Klubbord + 1 Moët & Chandon (for 2 gjester). Møt presis kl. 20:00 / 20:45 til middagen: ved sen ankomst kan kjøkkenet ikke garantere alle retter på menyen."
      },
      {
        "label": "Gran Gala Gold · Gallamiddag + Klubbord + Dom Pérignon (for 2 gjester)",
        "price": "1.500 € (for 2 gjester)",
        "details": "20:00 / 20:45 - 05:00 · Gallamiddag + Klubbord + 1 Dom Pérignon (for 2 gjester). Møt presis kl. 20:00 / 20:45 til middagen: ved sen ankomst kan kjøkkenet ikke garantere alle retter på menyen."
      },
      {
        "label": "Gran Gala Platinum · Gallamiddag + Klubbord + Magnum Dom Pérignon (for 2 gjester)",
        "price": "2.500 € (for 2 gjester)",
        "details": "20:00 / 20:45 - 05:00 · Gallamiddag + Klubbord + 1 Magnum Dom Pérignon (for 2 gjester). Møt presis kl. 20:00 / 20:45 til middagen: ved sen ankomst kan kjøkkenet ikke garantere alle retter på menyen."
      },
      {
        "label": "Basic Table · Reservert VIP-bord i klubben (maks 4 gjester · 00:30)",
        "price": "1.000 € (maks 4 gjester)",
        "details": "00:30 - 05:00 · Basic (maks 4 gjester) · 100% à la carte (400 €+). Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Reservert VIP-bord i klubben (maks 4 gjester · 00:30)",
        "price": "1.500 € (maks 4 gjester)",
        "details": "00:30 - 05:00 · Premium (maks 4 gjester) · 100% à la carte (400 €+). Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Reservert VIP-bord i klubben (maks 8 gjester · 00:30)",
        "price": "2.000 € (maks 8 gjester)",
        "details": "00:30 - 05:00 · Classic (maks 8 gjester) · 100% à la carte (400 €+). Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Reservert VIP-bord i klubben (maks 8 gjester · 00:30)",
        "price": "3.000 € (maks 8 gjester)",
        "details": "00:30 - 05:00 · Deluxe (maks 8 gjester) · 100% à la carte (400 €+). Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Reservert VIP-bord i klubben (maks 4 gjester · 00:30)",
        "price": "5.000 € (maks 4 gjester)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (maks 4 gjester) · 100% à la carte. Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Reservert VIP-bord i klubben (maks 8 gjester · 00:30)",
        "price": "10.000 € (maks 8 gjester)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (maks 8 gjester) · 100% à la carte. Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milano (25+)",
      "Torsdag 31. desember 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (for 2 gjester) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milano (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (for 2 gjester) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Program 31. desember · Philipp's Milano",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (for 2 gjester)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Offisiell Nyttårsmeny 2027 & Pakker (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € per person",
        "price": "350 € (per person)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € per person · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Nyttårs-gallameny 2027 · Kjøkkensjefer Eduardo Moles & Alberto Perelli",
        "price": "350 € (per person)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "VELKOMST",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "FORRETT",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "HOVEDRETTER",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "SENT PÅ NATTEN",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (for 2 gjester): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Nyttårs-gallameny 2027 · Kjøkkensjefer Eduardo Moles & Alberto Perelli · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Offisielle pakker Gran Gala, Brindisi, New Year & Klubbord",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (for 2 gjester) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (for 2 gjester)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (maks 4 gjester) · Premium 1.500 € (maks 4 gjester) · Classic 2.000 € (maks 8 gjester) · Deluxe 3.000 € (maks 8 gjester) · VIP Stage 5.000 € (maks 4 gjester) / 10.000 € (maks 8 gjester) · Entry bottle 400 €"
          }
        ],
        "beverages": "Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Offisielle pakker Gran Gala, Brindisi, New Year & Klubbord · Philipp's Milano"
      }
    ],
    "conditionsHeading": "Bestillings- og betalingsvilkår",
    "conditions": [
      "Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047.",
      "Møt presis kl. 20:00 / 20:45 til middagen: ved sen ankomst kan kjøkkenet ikke garantere alle retter på menyen.",
      "Bekreftede bestillinger refunderes ikke ved avbestilling. Oppgi allergier ved bestilling eller på WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Hva er de offisielle prisene for Nyttårsaften 2027 på Philipp's Milano?",
        "a": "Philipp's Milano (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (for 2 gjester) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Hvordan bestiller og betaler man på nett hos Philipp's Milano?",
        "a": "Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047. Bekreftede bestillinger refunderes ikke ved avbestilling. Oppgi allergier ved bestilling eller på WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Hva koster kuvert og à la carte-meny på The Philipp's Show?",
        "a": "Kuvertpris Restaurant: 10 € · Kuvertpris med Dinner Show (The Philipp's Show): 35 € · San Pellegrino / Panna vann 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "is": {
    "title": "Gamlárskvöld 2027 Philipp's Mílanó (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Mílanó) · Fimmtudaginn 31. desember 2026 (20:00 - 05:00 · 25+)",
    "description": "Gamlárskvöld 2027 @ Philipp's Mílanó (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Mílanó · 25+) · Fimmtudaginn 31. desember 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (fyrir 2 gesti) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Mílanó",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (fyrir 2 gesti) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Aðgangur í klúbb eftir miðnætti (00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Mílanó). Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Miðnætursskál & Klúbbur (23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Mílanó). Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Kvöldverður á veitingastað (20:00 / 20:45)",
        "price": "350 € (á mann)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Stundvísi í kvöldverð: ef komið er of seint getur eldhúsið ekki tryggt alla rétti á matseðli; vinsamlegast mætið kl. 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Hátíðarkvöldverður + Klúbbborð + Moët & Chandon (fyrir 2 gesti)",
        "price": "1.000 € (fyrir 2 gesti)",
        "details": "20:00 / 20:45 - 05:00 · Hátíðarkvöldverður + Klúbbborð + 1 Moët & Chandon (fyrir 2 gesti). Stundvísi í kvöldverð: ef komið er of seint getur eldhúsið ekki tryggt alla rétti á matseðli; vinsamlegast mætið kl. 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Hátíðarkvöldverður + Klúbbborð + Dom Pérignon (fyrir 2 gesti)",
        "price": "1.500 € (fyrir 2 gesti)",
        "details": "20:00 / 20:45 - 05:00 · Hátíðarkvöldverður + Klúbbborð + 1 Dom Pérignon (fyrir 2 gesti). Stundvísi í kvöldverð: ef komið er of seint getur eldhúsið ekki tryggt alla rétti á matseðli; vinsamlegast mætið kl. 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Hátíðarkvöldverður + Klúbbborð + Magnum Dom Pérignon (fyrir 2 gesti)",
        "price": "2.500 € (fyrir 2 gesti)",
        "details": "20:00 / 20:45 - 05:00 · Hátíðarkvöldverður + Klúbbborð + 1 Magnum Dom Pérignon (fyrir 2 gesti). Stundvísi í kvöldverð: ef komið er of seint getur eldhúsið ekki tryggt alla rétti á matseðli; vinsamlegast mætið kl. 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Frátekið VIP-borð í klúbbnum (hám. 4 gestir · 00:30)",
        "price": "1.000 € (hám. 4 gestir)",
        "details": "00:30 - 05:00 · Basic (hám. 4 gestir) · 100% à la carte (400 €+). Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Frátekið VIP-borð í klúbbnum (hám. 4 gestir · 00:30)",
        "price": "1.500 € (hám. 4 gestir)",
        "details": "00:30 - 05:00 · Premium (hám. 4 gestir) · 100% à la carte (400 €+). Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Frátekið VIP-borð í klúbbnum (hám. 8 gestir · 00:30)",
        "price": "2.000 € (hám. 8 gestir)",
        "details": "00:30 - 05:00 · Classic (hám. 8 gestir) · 100% à la carte (400 €+). Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Frátekið VIP-borð í klúbbnum (hám. 8 gestir · 00:30)",
        "price": "3.000 € (hám. 8 gestir)",
        "details": "00:30 - 05:00 · Deluxe (hám. 8 gestir) · 100% à la carte (400 €+). Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Frátekið VIP-borð í klúbbnum (hám. 4 gestir · 00:30)",
        "price": "5.000 € (hám. 4 gestir)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (hám. 4 gestir) · 100% à la carte. Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Frátekið VIP-borð í klúbbnum (hám. 8 gestir · 00:30)",
        "price": "10.000 € (hám. 8 gestir)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (hám. 8 gestir) · 100% à la carte. Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Mílanó (25+)",
      "Fimmtudaginn 31. desember 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (fyrir 2 gesti) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Mílanó (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (fyrir 2 gesti) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Dagskrá 31. desember · Philipp's Mílanó",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (fyrir 2 gesti)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Opinber Gamlársmatseðill 2027 og Pakkar (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € á mann",
        "price": "350 € (á mann)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € á mann · Philipp's Mílanó"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Hátíðarmatseðill 2027 · Yfirkokkar Eduardo Moles og Alberto Perelli",
        "price": "350 € (á mann)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "FORDRYKKUR",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "FORRÉTTUR",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "AÐALRÉTTIR",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "SEINT UM NÓTT",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (fyrir 2 gesti): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Hátíðarmatseðill 2027 · Yfirkokkar Eduardo Moles og Alberto Perelli · Philipp's Mílanó"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Opinberir pakkar Gran Gala, Brindisi, New Year og Klúbbborð",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (fyrir 2 gesti) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (fyrir 2 gesti)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (hám. 4 gestir) · Premium 1.500 € (hám. 4 gestir) · Classic 2.000 € (hám. 8 gestir) · Deluxe 3.000 € (hám. 8 gestir) · VIP Stage 5.000 € (hám. 4 gestir) / 10.000 € (hám. 8 gestir) · Entry bottle 400 €"
          }
        ],
        "beverages": "Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Opinberir pakkar Gran Gala, Brindisi, New Year og Klúbbborð · Philipp's Mílanó"
      }
    ],
    "conditionsHeading": "Bókunar- og greiðsluskilmálar",
    "conditions": [
      "Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047.",
      "Stundvísi í kvöldverð: ef komið er of seint getur eldhúsið ekki tryggt alla rétti á matseðli; vinsamlegast mætið kl. 20:00 / 20:45.",
      "Staðfestar bókanir fást ekki endurgreiddar við afbókun. Tilkynnið ofnæmi við pöntun eða á WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Hver eru opinber verð fyrir Gamlárskvöld 2027 á Philipp's Mílanó?",
        "a": "Philipp's Mílanó (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (fyrir 2 gesti) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Hvernig virkar bókun og kortagreiðsla á Philipp's Mílanó?",
        "a": "Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047. Staðfestar bókanir fást ekki endurgreiddar við afbókun. Tilkynnið ofnæmi við pöntun eða á WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Hvað kostar borðgjald á The Philipp's Show og réttir af matseðli?",
        "a": "Borðgjald veitingastaðar: 10 € · Borðgjald með Dinner Show (The Philipp's Show): 35 € · San Pellegrino / Panna vatn 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "uk": {
    "title": "Новий рік 2027 Philipp's Мілан (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Мілан) · Четвер, 31 грудня 2026 р. (20:00 - 05:00 · 25+)",
    "description": "Новий рік 2027 @ Philipp's Мілан (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Мілан · 25+) · Четвер, 31 грудня 2026 р. (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (на 2 гостей) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Мілан",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (на 2 гостей) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Вхід на вечірку після 00:30 (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Мілан). Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Опівнічний тост і клуб (з 23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Мілан). Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Вечеря в ресторані (20:00 / 20:45)",
        "price": "350 € (за особу)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Пунктуальність на вечерю: у разі запізнення кухня не може гарантувати наявність усіх страв меню; просимо прибувати о 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Гала-вечеря + Клубний стіл + Moët & Chandon (на 2 гостей)",
        "price": "1.000 € (на 2 гостей)",
        "details": "20:00 / 20:45 - 05:00 · Гала-вечеря + Клубний стіл + 1 Moët & Chandon (на 2 гостей). Пунктуальність на вечерю: у разі запізнення кухня не може гарантувати наявність усіх страв меню; просимо прибувати о 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Гала-вечеря + Клубний стіл + Dom Pérignon (на 2 гостей)",
        "price": "1.500 € (на 2 гостей)",
        "details": "20:00 / 20:45 - 05:00 · Гала-вечеря + Клубний стіл + 1 Dom Pérignon (на 2 гостей). Пунктуальність на вечерю: у разі запізнення кухня не може гарантувати наявність усіх страв меню; просимо прибувати о 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Гала-вечеря + Клубний стіл + Magnum Dom Pérignon (на 2 гостей)",
        "price": "2.500 € (на 2 гостей)",
        "details": "20:00 / 20:45 - 05:00 · Гала-вечеря + Клубний стіл + 1 Magnum Dom Pérignon (на 2 гостей). Пунктуальність на вечерю: у разі запізнення кухня не може гарантувати наявність усіх страв меню; просимо прибувати о 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Резерв VIP-столу в клубі (до 4 гостей · 00:30)",
        "price": "1.000 € (до 4 гостей)",
        "details": "00:30 - 05:00 · Basic (до 4 гостей) · 100% à la carte (400 €+). Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Резерв VIP-столу в клубі (до 4 гостей · 00:30)",
        "price": "1.500 € (до 4 гостей)",
        "details": "00:30 - 05:00 · Premium (до 4 гостей) · 100% à la carte (400 €+). Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Резерв VIP-столу в клубі (до 8 гостей · 00:30)",
        "price": "2.000 € (до 8 гостей)",
        "details": "00:30 - 05:00 · Classic (до 8 гостей) · 100% à la carte (400 €+). Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Резерв VIP-столу в клубі (до 8 гостей · 00:30)",
        "price": "3.000 € (до 8 гостей)",
        "details": "00:30 - 05:00 · Deluxe (до 8 гостей) · 100% à la carte (400 €+). Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Резерв VIP-столу в клубі (до 4 гостей · 00:30)",
        "price": "5.000 € (до 4 гостей)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (до 4 гостей) · 100% à la carte. Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Резерв VIP-столу в клубі (до 8 гостей · 00:30)",
        "price": "10.000 € (до 8 гостей)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (до 8 гостей) · 100% à la carte. Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Мілан (25+)",
      "Четвер, 31 грудня 2026 р. · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (на 2 гостей) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Мілан (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (на 2 гостей) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Програма 31 грудня · Philipp's Мілан",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (на 2 гостей)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Офіційне новорічне меню 2027 та пакети (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € за особу",
        "price": "350 € (за особу)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € за особу · Philipp's Мілан"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Новорічне гала-меню 2027 · Шеф-кухарі Едуардо Молес та Альберто Переллі",
        "price": "350 € (за особу)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "ВІТАННЯ",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "ЗАКУСКА",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "ОСНОВНІ СТРАВИ",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "ПІЗНО ВНОЧІ",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (на 2 гостей): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Новорічне гала-меню 2027 · Шеф-кухарі Едуардо Молес та Альберто Переллі · Philipp's Мілан"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Офіційні формули Gran Gala, Brindisi, New Year та клубні столи",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (на 2 гостей) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (на 2 гостей)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (до 4 гостей) · Premium 1.500 € (до 4 гостей) · Classic 2.000 € (до 8 гостей) · Deluxe 3.000 € (до 8 гостей) · VIP Stage 5.000 € (до 4 гостей) / 10.000 € (до 8 гостей) · Entry bottle 400 €"
          }
        ],
        "beverages": "Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Офіційні формули Gran Gala, Brindisi, New Year та клубні столи · Philipp's Мілан"
      }
    ],
    "conditionsHeading": "Умови бронювання та онлайн-оплати",
    "conditions": [
      "Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047.",
      "Пунктуальність на вечерю: у разі запізнення кухня не може гарантувати наявність усіх страв меню; просимо прибувати о 20:00 / 20:45.",
      "Підтверджені бронювання не повертаються у разі скасування гостем. Повідомте про алергії у замовленні або у WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Які офіційні ціни на Новий рік 2027 у Philipp's Мілан?",
        "a": "Philipp's Мілан (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (на 2 гостей) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Як забронювати та оплатити онлайн у Philipp's Мілан?",
        "a": "Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047. Підтверджені бронювання не повертаються у разі скасування гостем. Повідомте про алергії у замовленні або у WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Скільки коштує coperto на The Philipp's Show та страви à la carte?",
        "a": "Сервісний збір ресторану (Coperto): 10 € · Сервісний збір з Dinner Show (The Philipp's Show): 35 € · Вода San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "sq": {
    "title": "Viti i Ri 2027 Philipp's Milano (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milano) · E enjte, 31 dhjetor 2026 (20:00 - 05:00 · 25+)",
    "description": "Viti i Ri 2027 @ Philipp's Milano (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milano · 25+) · E enjte, 31 dhjetor 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (për 2 të ftuar) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milano",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (për 2 të ftuar) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Hyrje në Klub pas Mesnate (00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milano). Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Dolli e Mesnatës & Klub (23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milano). Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Darkë e Shërbyer në Restorant (20:00 / 20:45)",
        "price": "350 € (për person)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Përpikmëria për darkën: në rast vonese kuzhina nuk mund të garantojë të gjitha pjatat e menusë; ju lutemi paraqituni në orën 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Darkë Gala + Tavolinë Klubi + Moët & Chandon (për 2 të ftuar)",
        "price": "1.000 € (për 2 të ftuar)",
        "details": "20:00 / 20:45 - 05:00 · Darkë Gala + Tavolinë Klubi + 1 Moët & Chandon (për 2 të ftuar). Përpikmëria për darkën: në rast vonese kuzhina nuk mund të garantojë të gjitha pjatat e menusë; ju lutemi paraqituni në orën 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Darkë Gala + Tavolinë Klubi + Dom Pérignon (për 2 të ftuar)",
        "price": "1.500 € (për 2 të ftuar)",
        "details": "20:00 / 20:45 - 05:00 · Darkë Gala + Tavolinë Klubi + 1 Dom Pérignon (për 2 të ftuar). Përpikmëria për darkën: në rast vonese kuzhina nuk mund të garantojë të gjitha pjatat e menusë; ju lutemi paraqituni në orën 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Darkë Gala + Tavolinë Klubi + Magnum Dom Pérignon (për 2 të ftuar)",
        "price": "2.500 € (për 2 të ftuar)",
        "details": "20:00 / 20:45 - 05:00 · Darkë Gala + Tavolinë Klubi + 1 Magnum Dom Pérignon (për 2 të ftuar). Përpikmëria për darkën: në rast vonese kuzhina nuk mund të garantojë të gjitha pjatat e menusë; ju lutemi paraqituni në orën 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Tavolinë VIP e Rezervuar në Klub (maks. 4 të ftuar · 00:30)",
        "price": "1.000 € (maks. 4 të ftuar)",
        "details": "00:30 - 05:00 · Basic (maks. 4 të ftuar) · 100% à la carte (400 €+). Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Tavolinë VIP e Rezervuar në Klub (maks. 4 të ftuar · 00:30)",
        "price": "1.500 € (maks. 4 të ftuar)",
        "details": "00:30 - 05:00 · Premium (maks. 4 të ftuar) · 100% à la carte (400 €+). Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Tavolinë VIP e Rezervuar në Klub (maks. 8 të ftuar · 00:30)",
        "price": "2.000 € (maks. 8 të ftuar)",
        "details": "00:30 - 05:00 · Classic (maks. 8 të ftuar) · 100% à la carte (400 €+). Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Tavolinë VIP e Rezervuar në Klub (maks. 8 të ftuar · 00:30)",
        "price": "3.000 € (maks. 8 të ftuar)",
        "details": "00:30 - 05:00 · Deluxe (maks. 8 të ftuar) · 100% à la carte (400 €+). Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Tavolinë VIP e Rezervuar në Klub (maks. 4 të ftuar · 00:30)",
        "price": "5.000 € (maks. 4 të ftuar)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (maks. 4 të ftuar) · 100% à la carte. Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Tavolinë VIP e Rezervuar në Klub (maks. 8 të ftuar · 00:30)",
        "price": "10.000 € (maks. 8 të ftuar)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (maks. 8 të ftuar) · 100% à la carte. Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milano (25+)",
      "E enjte, 31 dhjetor 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (për 2 të ftuar) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milano (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (për 2 të ftuar) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Programi i 31 Dhjetorit · Philipp's Milano",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (për 2 të ftuar)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Menuja Zyrtare e Vitit të Ri 2027 & Paketat (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € për person",
        "price": "350 € (për person)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € për person · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Menuja Gala e Vitit të Ri 2027 · Shefat Eduardo Moles & Alberto Perelli",
        "price": "350 € (për person)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "MIRËSEARDHJA",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "ANTIPASTA",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "PJATAT KRYESORE",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "VONË NË MESNATË",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (për 2 të ftuar): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Menuja Gala e Vitit të Ri 2027 · Shefat Eduardo Moles & Alberto Perelli · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Formulat Zyrtare Gran Gala, Brindisi, New Year & Tavolinat e Klubit",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (për 2 të ftuar) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (për 2 të ftuar)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (maks. 4 të ftuar) · Premium 1.500 € (maks. 4 të ftuar) · Classic 2.000 € (maks. 8 të ftuar) · Deluxe 3.000 € (maks. 8 të ftuar) · VIP Stage 5.000 € (maks. 4 të ftuar) / 10.000 € (maks. 8 të ftuar) · Entry bottle 400 €"
          }
        ],
        "beverages": "Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Formulat Zyrtare Gran Gala, Brindisi, New Year & Tavolinat e Klubit · Philipp's Milano"
      }
    ],
    "conditionsHeading": "Kushtet e Rezervimit dhe Pagesës Online",
    "conditions": [
      "Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047.",
      "Përpikmëria për darkën: në rast vonese kuzhina nuk mund të garantojë të gjitha pjatat e menusë; ju lutemi paraqituni në orën 20:00 / 20:45.",
      "Rezervimet e konfirmuara janë të parimbursueshme në rast anulimi nga klienti. Njoftoni alergjitë ushqimore në porosi ose në WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Cilat janë çmimet zyrtare të Vitit të Ri 2027 në Philipp's Milano?",
        "a": "Philipp's Milano (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (për 2 të ftuar) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Si funksionon rezervimi dhe pagesa online në Philipp's Milano?",
        "a": "Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047. Rezervimet e konfirmuara janë të parimbursueshme në rast anulimi nga klienti. Njoftoni alergjitë ushqimore në porosi ose në WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Sa kushton kuverta e The Philipp's Show dhe menuja à la carte?",
        "a": "Kuverta e Restorantit: 10 € · Kuverta me Dinner Show (The Philipp's Show): 35 € · Ujë San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "sr": {
    "title": "Doček Nove godine 2027 Philipp's Milano (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milano) · Četvrtak, 31. decembar 2026. (20:00 - 05:00 · 25+)",
    "description": "Doček Nove godine 2027 @ Philipp's Milano (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milano · 25+) · Četvrtak, 31. decembar 2026. (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milano",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Ulaz u klub posle ponoći (od 00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milano). Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Ponoćna zdravica i klub (od 23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milano). Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Svečana večera u restoranu (20:00 / 20:45)",
        "price": "350 € (po osobi)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa menija; molimo dođite tačno u 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Gala večera + Klub sto + Moët & Chandon (za 2 gosta)",
        "price": "1.000 € (za 2 gosta)",
        "details": "20:00 / 20:45 - 05:00 · Gala večera + Klub sto + 1 Moët & Chandon (za 2 gosta). Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa menija; molimo dođite tačno u 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Gala večera + Klub sto + Dom Pérignon (za 2 gosta)",
        "price": "1.500 € (za 2 gosta)",
        "details": "20:00 / 20:45 - 05:00 · Gala večera + Klub sto + 1 Dom Pérignon (za 2 gosta). Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa menija; molimo dođite tačno u 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Gala večera + Klub sto + Magnum Dom Pérignon (za 2 gosta)",
        "price": "2.500 € (za 2 gosta)",
        "details": "20:00 / 20:45 - 05:00 · Gala večera + Klub sto + 1 Magnum Dom Pérignon (za 2 gosta). Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa menija; molimo dođite tačno u 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Rezervisan VIP sto u klubu (maks. 4 gosta · 00:30)",
        "price": "1.000 € (maks. 4 gosta)",
        "details": "00:30 - 05:00 · Basic (maks. 4 gosta) · 100% à la carte (400 €+). Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047."
      },
      {
        "label": "Premium Table · Rezervisan VIP sto u klubu (maks. 4 gosta · 00:30)",
        "price": "1.500 € (maks. 4 gosta)",
        "details": "00:30 - 05:00 · Premium (maks. 4 gosta) · 100% à la carte (400 €+). Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047."
      },
      {
        "label": "Classic Table · Rezervisan VIP sto u klubu (maks. 8 gostiju · 00:30)",
        "price": "2.000 € (maks. 8 gostiju)",
        "details": "00:30 - 05:00 · Classic (maks. 8 gostiju) · 100% à la carte (400 €+). Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Rezervisan VIP sto u klubu (maks. 8 gostiju · 00:30)",
        "price": "3.000 € (maks. 8 gostiju)",
        "details": "00:30 - 05:00 · Deluxe (maks. 8 gostiju) · 100% à la carte (400 €+). Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezervisan VIP sto u klubu (maks. 4 gosta · 00:30)",
        "price": "5.000 € (maks. 4 gosta)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (maks. 4 gosta) · 100% à la carte. Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezervisan VIP sto u klubu (maks. 8 gostiju · 00:30)",
        "price": "10.000 € (maks. 8 gostiju)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (maks. 8 gostiju) · 100% à la carte. Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milano (25+)",
      "Četvrtak, 31. decembar 2026. · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milano (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047.",
    "scheduleHeading": "Program 31. decembra · Philipp's Milano",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (za 2 gosta)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Zvanični novogodišnji meni 2027 i paketi (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € po osobi",
        "price": "350 € (po osobi)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € po osobi · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Novogodišnji gala meni 2027 · Šefovi Eduardo Moles i Alberto Pereli",
        "price": "350 € (po osobi)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "DOBRODOŠLICA",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "PREDJELO",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "GLAVNA JELA",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "KASNO U NOĆ",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (za 2 gosta): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Novogodišnji gala meni 2027 · Šefovi Eduardo Moles i Alberto Pereli · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Zvanične formule Gran Gala, Brindisi, New Year i klupski stolovi",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (za 2 gosta) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (za 2 gosta)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (maks. 4 gosta) · Premium 1.500 € (maks. 4 gosta) · Classic 2.000 € (maks. 8 gostiju) · Deluxe 3.000 € (maks. 8 gostiju) · VIP Stage 5.000 € (maks. 4 gosta) / 10.000 € (maks. 8 gostiju) · Entry bottle 400 €"
          }
        ],
        "beverages": "Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Zvanične formule Gran Gala, Brindisi, New Year i klupski stolovi · Philipp's Milano"
      }
    ],
    "conditionsHeading": "Uslovi rezervacije i online plaćanja",
    "conditions": [
      "Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047.",
      "Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa menija; molimo dođite tačno u 20:00 / 20:45.",
      "Potvrđene rezervacije su nepovratne u slučaju otkazivanja. Alergije prijavite u napomeni porudžbine ili na WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Koje su zvanične cene za Doček 2027 u Philipp's Milano?",
        "a": "Philipp's Milano (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Kako funkcionišu rezervacija i online plaćanje u Philipp's Milano?",
        "a": "Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047. Potvrđene rezervacije su nepovratne u slučaju otkazivanja. Alergije prijavite u napomeni porudžbine ili na WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Koliko košta kuver za The Philipp's Show i jela sa menija?",
        "a": "Kuver restorana: 10 € · Kuver uz Dinner Show (The Philipp's Show): 35 € · Voda San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "bs": {
    "title": "Doček Nove godine 2027 Philipp's Milano (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Milano) · Četvrtak, 31. decembar 2026. (20:00 - 05:00 · 25+)",
    "description": "Doček Nove godine 2027 @ Philipp's Milano (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Milano · 25+) · Četvrtak, 31. decembar 2026. (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Milano",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Ulaz u klub poslije ponoći (od 00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Milano). Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Ponoćna zdravica i klub (od 23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Milano). Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Svečana večera u restoranu (20:00 / 20:45)",
        "price": "350 € (po osobi)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa jelovnika; molimo dođite tačno u 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Silver · Gala večera + Klub sto + Moët & Chandon (za 2 gosta)",
        "price": "1.000 € (za 2 gosta)",
        "details": "20:00 / 20:45 - 05:00 · Gala večera + Klub sto + 1 Moët & Chandon (za 2 gosta). Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa jelovnika; molimo dođite tačno u 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Gold · Gala večera + Klub sto + Dom Pérignon (za 2 gosta)",
        "price": "1.500 € (za 2 gosta)",
        "details": "20:00 / 20:45 - 05:00 · Gala večera + Klub sto + 1 Dom Pérignon (za 2 gosta). Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa jelovnika; molimo dođite tačno u 20:00 / 20:45."
      },
      {
        "label": "Gran Gala Platinum · Gala večera + Klub sto + Magnum Dom Pérignon (za 2 gosta)",
        "price": "2.500 € (za 2 gosta)",
        "details": "20:00 / 20:45 - 05:00 · Gala večera + Klub sto + 1 Magnum Dom Pérignon (za 2 gosta). Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa jelovnika; molimo dođite tačno u 20:00 / 20:45."
      },
      {
        "label": "Basic Table · Rezervisan VIP sto u klubu (maks. 4 gosta · 00:30)",
        "price": "1.000 € (maks. 4 gosta)",
        "details": "00:30 - 05:00 · Basic (maks. 4 gosta) · 100% à la carte (400 €+). Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047."
      },
      {
        "label": "Premium Table · Rezervisan VIP sto u klubu (maks. 4 gosta · 00:30)",
        "price": "1.500 € (maks. 4 gosta)",
        "details": "00:30 - 05:00 · Premium (maks. 4 gosta) · 100% à la carte (400 €+). Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047."
      },
      {
        "label": "Classic Table · Rezervisan VIP sto u klubu (maks. 8 gostiju · 00:30)",
        "price": "2.000 € (maks. 8 gostiju)",
        "details": "00:30 - 05:00 · Classic (maks. 8 gostiju) · 100% à la carte (400 €+). Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Rezervisan VIP sto u klubu (maks. 8 gostiju · 00:30)",
        "price": "3.000 € (maks. 8 gostiju)",
        "details": "00:30 - 05:00 · Deluxe (maks. 8 gostiju) · 100% à la carte (400 €+). Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezervisan VIP sto u klubu (maks. 4 gosta · 00:30)",
        "price": "5.000 € (maks. 4 gosta)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (maks. 4 gosta) · 100% à la carte. Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Rezervisan VIP sto u klubu (maks. 8 gostiju · 00:30)",
        "price": "10.000 € (maks. 8 gostiju)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (maks. 8 gostiju) · 100% à la carte. Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Milano (25+)",
      "Četvrtak, 31. decembar 2026. · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Milano (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047.",
    "scheduleHeading": "Program 31. decembra · Philipp's Milano",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (za 2 gosta)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Zvanični novogodišnji jelovnik 2027 i paketi (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € po osobi",
        "price": "350 € (po osobi)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € po osobi · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Novogodišnji gala jelovnik 2027 · Chefovi Eduardo Moles i Alberto Perelli",
        "price": "350 € (po osobi)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "DOBRODOŠLICA",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "PREDJELO",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "GLAVNA JELA",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "KASNO U NOĆ",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (za 2 gosta): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Novogodišnji gala jelovnik 2027 · Chefovi Eduardo Moles i Alberto Perelli · Philipp's Milano"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Zvanične formule Gran Gala, Brindisi, New Year i klupski stolovi",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (za 2 gosta) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (za 2 gosta)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (maks. 4 gosta) · Premium 1.500 € (maks. 4 gosta) · Classic 2.000 € (maks. 8 gostiju) · Deluxe 3.000 € (maks. 8 gostiju) · VIP Stage 5.000 € (maks. 4 gosta) / 10.000 € (maks. 8 gostiju) · Entry bottle 400 €"
          }
        ],
        "beverages": "Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Zvanične formule Gran Gala, Brindisi, New Year i klupski stolovi · Philipp's Milano"
      }
    ],
    "conditionsHeading": "Uslovi rezervacije i online plaćanja",
    "conditions": [
      "Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047.",
      "Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa jelovnika; molimo dođite tačno u 20:00 / 20:45.",
      "Potvrđene rezervacije su nepovratne u slučaju otkazivanja. Alergije navedite pri narudžbi ili na WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Koje su zvanične cijene za Doček 2027 u Philipp's Milano?",
        "a": "Philipp's Milano (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (za 2 gosta) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Kako funkcionišu rezervacija i online plaćanje u Philipp's Milano?",
        "a": "Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047. Potvrđene rezervacije su nepovratne u slučaju otkazivanja. Alergije navedite pri narudžbi ili na WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Koliko iznosi kuver za The Philipp's Show i cijene jelovnika?",
        "a": "Kuver restorana: 10 € · Kuver uz Dinner Show (The Philipp's Show): 35 € · Voda San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  },
  "mk": {
    "title": "Дочек на Нова година 2027 Philipp's Милано (The Plein Hotel) · 70€ - 10.000€ (Dinner Placée 350€)",
    "subtitle": "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21 (Милано) · Четврток, 31 декември 2026 (20:00 - 05:00 · 25+)",
    "description": "Дочек на Нова година 2027 @ Philipp's Милано (The Plein Hotel, Palazzo Melzi d'Eril, Via Daniele Manin 21, 20121 Милано · 25+) · Четврток, 31 декември 2026 (20:00 - 05:00). New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (за 2 гости) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Executive Chefs Eduardo Moles & Alberto Perelli (Dom Pérignon Vintage 2018, Wagyu, Astice, Caviale) & The Philipp's Show. Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047.",
    "musicAndFormat": "The Philipp's Show (21:30 - 00:00) & Philipp's Club House, Afro-House, Hip-Hop & R&B (00:00 - 05:00)",
    "dressCode": "Haute Couture & Elegant · 25+ · Via Daniele Manin 21, Милано",
    "priceSummary": "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (за 2 гости) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
    "tiers": [
      {
        "label": "New Year Formula · Влез во клуб по полноќ (од 00:30) (1 Drink)",
        "price": "70 €",
        "details": "00:30 - 05:00 · 1 drink · 25+ · Via Daniele Manin 21 (Милано). Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Brindisi Formula · Полноќна наздравица и клуб (од 23:30) (Champagne flûte + 1 Drink)",
        "price": "100 €",
        "details": "23:30 - 05:00 · Champagne flûte + 1 drink · 25+ · The Plein Hotel (Милано). Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Dinner Placée Formula · Свечена вечера во ресторан (20:00 / 20:45)",
        "price": "350 € (по лице)",
        "details": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Точност за вечерата: во случај на доцнење кујната не може да ги гарантира сите јадења од менито; ве молиме пристигнете во 20:00 / 20:45 часот."
      },
      {
        "label": "Gran Gala Silver · Гала вечера + Клуб маса + Moët & Chandon (за 2 гости)",
        "price": "1.000 € (за 2 гости)",
        "details": "20:00 / 20:45 - 05:00 · Гала вечера + Клуб маса + 1 Moët & Chandon (за 2 гости). Точност за вечерата: во случај на доцнење кујната не може да ги гарантира сите јадења од менито; ве молиме пристигнете во 20:00 / 20:45 часот."
      },
      {
        "label": "Gran Gala Gold · Гала вечера + Клуб маса + Dom Pérignon (за 2 гости)",
        "price": "1.500 € (за 2 гости)",
        "details": "20:00 / 20:45 - 05:00 · Гала вечера + Клуб маса + 1 Dom Pérignon (за 2 гости). Точност за вечерата: во случај на доцнење кујната не може да ги гарантира сите јадења од менито; ве молиме пристигнете во 20:00 / 20:45 часот."
      },
      {
        "label": "Gran Gala Platinum · Гала вечера + Клуб маса + Magnum Dom Pérignon (за 2 гости)",
        "price": "2.500 € (за 2 гости)",
        "details": "20:00 / 20:45 - 05:00 · Гала вечера + Клуб маса + 1 Magnum Dom Pérignon (за 2 гости). Точност за вечерата: во случај на доцнење кујната не може да ги гарантира сите јадења од менито; ве молиме пристигнете во 20:00 / 20:45 часот."
      },
      {
        "label": "Basic Table · Резервирана VIP маса во клуб (макс. 4 гости · 00:30)",
        "price": "1.000 € (макс. 4 гости)",
        "details": "00:30 - 05:00 · Basic (макс. 4 гости) · 100% à la carte (400 €+). Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Premium Table · Резервирана VIP маса во клуб (макс. 4 гости · 00:30)",
        "price": "1.500 € (макс. 4 гости)",
        "details": "00:30 - 05:00 · Premium (макс. 4 гости) · 100% à la carte (400 €+). Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Classic Table · Резервирана VIP маса во клуб (макс. 8 гости · 00:30)",
        "price": "2.000 € (макс. 8 гости)",
        "details": "00:30 - 05:00 · Classic (макс. 8 гости) · 100% à la carte (400 €+). Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "Deluxe Table · Резервирана VIP маса во клуб (макс. 8 гости · 00:30)",
        "price": "3.000 € (макс. 8 гости)",
        "details": "00:30 - 05:00 · Deluxe (макс. 8 гости) · 100% à la carte (400 €+). Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Резервирана VIP маса во клуб (макс. 4 гости · 00:30)",
        "price": "5.000 € (макс. 4 гости)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (макс. 4 гости) · 100% à la carte. Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047."
      },
      {
        "label": "VIP Stage · Резервирана VIP маса во клуб (макс. 8 гости · 00:30)",
        "price": "10.000 € (макс. 8 гости)",
        "details": "00:30 - 05:00 · VIP Stage DJ Console (макс. 8 гости) · 100% à la carte. Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047."
      }
    ],
    "highlights": [
      "Philipp's Restaurant & Club · The Plein Hotel, Via Daniele Manin 21, 20121 Милано (25+)",
      "Четврток, 31 декември 2026 · 20:00 / 20:45 Dinner · 21:30 Show · 23:30 Brindisi · 00:00 - 05:00 Club",
      "New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (за 2 гости) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€",
      "Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047."
    ],
    "sourceBasis": "Philipp's Милано (The Plein Hotel, Via Daniele Manin 21 · 20:00 - 05:00 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (за 2 гости) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€. Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047.",
    "scheduleHeading": "Програма за 31 декември · Philipp's Милано",
    "schedule": [
      {
        "time": "20:00",
        "label": "Welcome Flûte Dom Pérignon Vintage 2018 · Dinner Placée (350 €) & Gran Gala (за 2 гости)"
      },
      {
        "time": "20:45",
        "label": "Gala Menu · Executive Chefs Eduardo Moles & Alberto Perelli"
      },
      {
        "time": "21:30",
        "label": "The Philipp's Show · Palazzo Melzi d'Eril"
      },
      {
        "time": "23:30",
        "label": "Brindisi Formula (100 €) · Champagne flûte + 1 Drink"
      },
      {
        "time": "00:00",
        "label": "Midnight Countdown 2027 & Philipp's Club"
      },
      {
        "time": "00:30 - 05:00",
        "label": "New Year Formula (70 € · 1 Drink), VIP Club Tables (1.000 € - 10.000 € · entry bottle 400 €) & Cotechino"
      }
    ],
    "menusHeading": "Официјално новогодишно мени 2027 и пакети (Dinner Placée 350 €)",
    "menus": [
      {
        "id": "philipps-nye-2027-p1-dinner-placee",
        "title": "Dinner Placée Formula · 350 € по лице",
        "price": "350 € (по лице)",
        "subtitle": "Executive Chefs Eduardo Moles & Alberto Perelli · 20:00 / 20:45 · The Philipp's Show (21:30) · 25+",
        "courses": [
          {
            "course": "EXECUTIVE CHEFS",
            "dish": "Eduardo Moles & Alberto Perelli · Flûte Dom Pérignon Vintage 2018 (à la carte)"
          },
          {
            "course": "20:00 / 20:45 / 21:30",
            "dish": "20:00 Welcome · 20:45 Dinner Placée · 21:30 The Philipp's Show · 25+"
          }
        ],
        "beverages": "Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p1-dinner-placee.webp",
        "imageAlt": "Dinner Placée Formula · 350 € по лице · Philipp's Милано"
      },
      {
        "id": "philipps-nye-2027-p2-gala-menu",
        "title": "Новогодишно гала мени 2027 · Шефови Едуардо Молес и Алберто Перели",
        "price": "350 € (по лице)",
        "subtitle": "Dom Pérignon Vintage 2018 · Crab Cake & Caviar · Scampi Risotto · Wagyu Ravioli · Astice · Panettone · Cotechino",
        "courses": [
          {
            "course": "ДОБРЕДОЈДЕ",
            "dish": "Flûte Dom Pérignon Vintage 2018 · Mini bun salmone & guacamole (1,3,4,7,12) · Mondeghili di vitello & zafferano (1,3,5,7,12) · Bignè parmigiano & tartufo (1,3,7) · Macaron limone candito & caviale italiano (3,4,7,12)"
          },
          {
            "course": "ПРЕДЈАДЕЊЕ",
            "dish": "Crab cake, lattuga di mare & caviale italiano (1,2,3,4,7,8)"
          },
          {
            "course": "ГЛАВНИ ЈАДЕЊА",
            "dish": "Risotto scampi, limone & rosmarino (2,7,9,12) · Raviolo di Wagyu, tartufo nero, burro montato & parmigiano (1,3,7,9) · Astice, millefoglie di patate & bouillabaisse al bergamotto (2,3,7,9,12)"
          },
          {
            "course": "DESSERT",
            "dish": "Panettone artigianale Philipp's & creme (1,3,7,8)"
          },
          {
            "course": "ДОЦНА ВО НОЌТА",
            "dish": "Cotechino & lenticchie (7,8,12)"
          }
        ],
        "beverages": "Flûte Dom Pérignon Vintage 2018 · À la carte · Gran Gala (за 2 гости): Moët & Chandon (Silver 1.000 €) / Dom Pérignon (Gold 1.500 €) / Magnum Dom Pérignon (Platinum 2.500 €).",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p2-portate.webp",
        "imageAlt": "Новогодишно гала мени 2027 · Шефови Едуардо Молес и Алберто Перели · Philipp's Милано"
      },
      {
        "id": "philipps-nye-2027-p3-formule",
        "title": "Официјални формули Gran Gala, Brindisi, New Year и клуб маси",
        "price": "70 € - 10.000 €",
        "subtitle": "Gran Gala (за 2 гости) 1.000€-2.500€ · Brindisi 100€ (23:30) · New Year 70€ (00:30) · VIP Club 00:30 (400€+)",
        "courses": [
          {
            "course": "GRAN GALA (за 2 гости)",
            "dish": "Silver 1.000 € (Moët & Chandon) · Gold 1.500 € (Dom Pérignon) · Platinum 2.500 € (Magnum Dom Pérignon)"
          },
          {
            "course": "BRINDISI & NEW YEAR",
            "dish": "Brindisi 100 € (23:30 · Champagne flûte + 1 drink) · New Year 70 € (00:30 · 1 drink)"
          },
          {
            "course": "CLUB TABLE (00:30)",
            "dish": "Basic 1.000 € (макс. 4 гости) · Premium 1.500 € (макс. 4 гости) · Classic 2.000 € (макс. 8 гости) · Deluxe 3.000 € (макс. 8 гости) · VIP Stage 5.000 € (макс. 4 гости) / 10.000 € (макс. 8 гости) · Entry bottle 400 €"
          }
        ],
        "beverages": "Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047.",
        "imageSrc": "/images/events/capodanno-2027-menus/philipps-nye-2027-menu-p3-formule.webp",
        "imageAlt": "Официјални формули Gran Gala, Brindisi, New Year и клуб маси · Philipp's Милано"
      }
    ],
    "conditionsHeading": "Услови за резервација и онлајн плаќање",
    "conditions": [
      "Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047.",
      "Точност за вечерата: во случај на доцнење кујната не може да ги гарантира сите јадења од менито; ве молиме пристигнете во 20:00 / 20:45 часот.",
      "Потврдените резервации се неповратни при откажување од страна на гостинот. Пријавете алергии во нарачката или на WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
    ],
    "offerPricesEur": [
      70,
      100,
      350,
      1000,
      1500,
      2000,
      2500,
      3000,
      5000,
      10000
    ],
    "customFaqs": [
      {
        "q": "Кои се официјалните цени за Нова година 2027 во Philipp's Милано?",
        "a": "Philipp's Милано (Via Daniele Manin 21, 31/12/2026 · 25+): New Year 70€ (00:30) · Brindisi 100€ (23:30) · Dinner Placée 350€ · Gran Gala (за 2 гости) 1.000€ / 1.500€ / 2.500€ · VIP Club (00:30) 1.000€ - 10.000€."
      },
      {
        "q": "Како функционира резервацијата и онлајн плаќањето во Philipp's Милано?",
        "a": "Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047. Потврдените резервации се неповратни при откажување од страна на гостинот. Пријавете алергии во нарачката или на WhatsApp +39 351 912 7047. (15/12/2026 · 25+)"
      },
      {
        "q": "Колку чини кувертот за The Philipp's Show и јадењата од менито?",
        "a": "Куверт во ресторан: 10 € · Куверт со Dinner Show (The Philipp's Show): 35 € · Вода San Pellegrino / Panna 75 cl: 10 € · À la carte: 20 € - 140 € (Special Show: 210 € - 1.400 €)."
      }
    ]
  }
};

const PHILIPPS_SKUS_35: Readonly<Record<LocaleCode, Readonly<Record<string, { title: string; description: string }>>>> = {
  "en": {
    "philipps-nye-new-year-70": {
      "title": "New Year Formula · After-Midnight Club Entry + 1 Drink (from 00:30)",
      "description": "Official NYE party entry from 00:30 until 05:00 including 1 drink of your choice (minimum age 25+, elegant attire). Direct online checkout (+20% Concierge Service & Transaction Fees) or WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Brindisi Formula · Champagne Flûte + 1 Drink & Club (from 23:30)",
      "description": "Entry from 23:30 including a Champagne flûte for the midnight toast + 1 drink of your choice and clubbing until 05:00 (25+). Direct online checkout (+20% Concierge Service & Transaction Fees) or WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Dinner Placée Formula · Seated NYE Gala Dinner & Show (20:00 / 20:45)",
      "description": "Seated NYE tasting menu by Executive Chefs Eduardo Moles and Alberto Perelli (suggested arrival 20:00, dinner starts 20:45, live The Philipp's Show from 21:30): Dom Pérignon Vintage 2018 welcome flûte + 4 amuse-bouches, Crab cake & Italian caviar, Langoustine risotto, Wagyu black-truffle ravioli, Lobster with bergamot bouillabaisse, Artisanal panettone, and late-night Cotechino with lentils (other beverages à la carte)."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Gran Gala Formula · Silver (2 Guests · Dinner + Moët & Chandon Club Table)",
      "description": "Complete 2-guest package: NYE Gala Dinner (20:00 arrival / 20:45 start) with live show + reserved Club Table including 1 bottle of Moët & Chandon."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Gran Gala Formula · Gold (2 Guests · Dinner + Dom Pérignon Club Table)",
      "description": "Upgraded 2-guest package: NYE Gala Dinner (20:00 arrival / 20:45 start) + reserved Gold Club Table including 1 bottle of Dom Pérignon."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Gran Gala Formula · Platinum (2 Guests · Dinner + Magnum Dom Pérignon Table)",
      "description": "Flagship 2-guest couture package: front-row NYE Gala Dinner + reserved Platinum Club Table including 1 Magnum bottle of Dom Pérignon."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "Club Table Formula · Basic Table (up to 4 guests · from 00:30)",
      "description": "After-dinner VIP club table from 00:30 to 05:00 for up to 4 guests, with 100% minimum spend convertible into bottles chosen à la carte (entry-level bottle €400)."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "Club Table Formula · Premium Table (up to 4 guests · from 00:30)",
      "description": "Premium VIP table from 00:30 to 05:00 for up to 4 guests, 100% convertible into bottles chosen à la carte (entry-level bottle €400)."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "Club Table Formula · Classic Table (up to 8 guests · from 00:30)",
      "description": "Classic VIP table from 00:30 to 05:00 for up to 8 guests, 100% convertible into bottles chosen à la carte (entry-level bottle €400)."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "Club Table Formula · Deluxe Table (up to 8 guests · from 00:30)",
      "description": "Deluxe VIP booth from 00:30 to 05:00 for up to 8 guests in a high-visibility zone, 100% convertible into bottles chosen à la carte (entry-level bottle €400)."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "Club Table Formula · VIP Stage (up to 4 guests · from 00:30)",
      "description": "Stage-side Super VIP booth beside the DJ console from 00:30 to 05:00 for up to 4 guests, 100% convertible into bottles chosen à la carte."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "Club Table Formula · VIP Stage (up to 8 guests · from 00:30)",
      "description": "Flagship Super VIP Stage booth beside the DJ console from 00:30 to 05:00 for up to 8 guests, 100% convertible into bottles chosen à la carte."
    }
  },
  "it": {
    "philipps-nye-new-year-70": {
      "title": "Ingresso Dopocena · Ingresso Party Dopocena + 1 Consumazione (dalle 00:30)",
      "description": "Ingresso ufficiale dalle 00:30 alle 05:00 con 1 drink a scelta incluso (età minima 25 anni, dress code elegante). Acquisto diretto al checkout (+20% Servizio di Conciergerie & Transaction Fees) o via Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Formula Brindisi · Flûte di Champagne + 1 Consumazione & Club (dalle 23:30)",
      "description": "Ingresso dalle 23:30 con Flûte di Champagne per il brindisi di mezzanotte + 1 Consumazione a scelta e serata club fino alle 05:00 (25+). Acquisto diretto al checkout (+20% Servizio di Conciergerie & Transaction Fees) o via Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Gran Cenone Servito · Cenone NYE & The Philipp's Show (20:00 / 20:45)",
      "description": "Cenone servito a cura degli Executive Chef Eduardo Moles e Alberto Perelli (arrivo consigliato 20:00, inizio cena 20:45, spettacolo live The Philipp's Show dalle 21:30): Welcome Flûte Dom Pérignon Vintage 2018 + 4 finger, Crab cake e caviale italiano, Risotto scampi, Raviolo di Wagyu al tartufo nero, Astice alla bouillabaisse al bergamotto, Panettone artigianale e Cotechino con lenticchie a tarda notte (altre bevande à la carte)."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Gran Galà · Silver (2 Ospiti · Cena + Tavolo Club Moët & Chandon)",
      "description": "Pacchetto completo per 2 persone: Cenone NYE (arrivo 20:00, inizio 20:45) con The Philipp's Show + Tavolo Club riservato con 1 bottiglia di Moët & Chandon inclusa."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Gran Galà · Gold (2 Ospiti · Cena + Tavolo Club Dom Pérignon)",
      "description": "Pacchetto superiore per 2 persone: Cenone NYE (arrivo 20:00, inizio 20:45) + Tavolo Club Gold riservato con 1 bottiglia di Dom Pérignon inclusa."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Gran Galà · Platinum (2 Ospiti · Cena + Tavolo Club Magnum Dom Pérignon)",
      "description": "Pacchetto ammiraglio per 2 persone: Cenone NYE in prima fila + Tavolo Club Platinum riservato con 1 bottiglia Magnum di Dom Pérignon inclusa."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "Tavolo Club Formula · Basic Table (fino a 4 ospiti · dalle 00:30)",
      "description": "Tavolo riservato dopo cena dalle 00:30 alle 05:00 per massimo 4 persone, con spesa minima interamente convertibile in bottiglie scelte à la carte (bottiglia entry level 400 €)."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "Tavolo Club Formula · Premium Table (fino a 4 ospiti · dalle 00:30)",
      "description": "Tavolo Premium dalle 00:30 alle 05:00 per massimo 4 persone, interamente convertibile in bottiglie scelte à la carte (bottiglia entry level 400 €)."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "Tavolo Club Formula · Classic Table (fino a 8 ospiti · dalle 00:30)",
      "description": "Tavolo Classic dalle 00:30 alle 05:00 per gruppi fino a 8 persone, interamente convertibile in bottiglie scelte à la carte (bottiglia entry level 400 €)."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "Tavolo Club Formula · Deluxe Table (fino a 8 ospiti · dalle 00:30)",
      "description": "Tavolo Deluxe dalle 00:30 alle 05:00 per gruppi fino a 8 persone in area rialzata, 100% convertibile in bottiglie à la carte (bottiglia entry level 400 €)."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "Tavolo Club Formula · VIP Stage (fino a 4 ospiti · dalle 00:30)",
      "description": "Postazione Super VIP Stage accanto alla console DJ dalle 00:30 alle 05:00 per massimo 4 persone, 100% convertibile in bottiglie à la carte."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "Tavolo Club Formula · VIP Stage (fino a 8 ospiti · dalle 00:30)",
      "description": "Tavolo ammiraglio Super VIP Stage accanto alla console DJ dalle 00:30 alle 05:00 per gruppi fino a 8 persone, 100% convertibile in bottiglie à la carte."
    }
  },
  "es": {
    "philipps-nye-new-year-70": {
      "title": "Entrada Nochevieja · Entrada Fiesta Post-Medianoche + 1 Copa",
      "description": "00:30 - 05:00 · 1 Copa · 25+ · Via Daniele Manin 21 (Milán). Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Fórmula Brindis · Brindis de Medianoche y Club (23:30 · Copa de Champán + 1 Copa)",
      "description": "23:30 - 05:00 · Copa de Champán + 1 Copa · 25+ · The Plein Hotel (Milán). Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Cena de Gala Servida · Cena Servida en el Restaurante Philipp's (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Puntualidad en la cena: en caso de llegada tardía, la cocina no puede garantizar la disponibilidad de todos los platos del menú; se ruega máxima puntualidad a las 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Gran Gala Silver · Cena de Gala + Mesa Club + Moët & Chandon (para 2 personas)",
      "description": "20:00 / 20:45 - 05:00 · Cena de Gala + Mesa Club + 1 Moët & Chandon (para 2 personas). Puntualidad en la cena: en caso de llegada tardía, la cocina no puede garantizar la disponibilidad de todos los platos del menú; se ruega máxima puntualidad a las 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Gran Gala Gold · Cena de Gala + Mesa Club + Dom Pérignon (para 2 personas)",
      "description": "20:00 / 20:45 - 05:00 · Cena de Gala + Mesa Club + 1 Dom Pérignon (para 2 personas). Puntualidad en la cena: en caso de llegada tardía, la cocina no puede garantizar la disponibilidad de todos los platos del menú; se ruega máxima puntualidad a las 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Gran Gala Platinum · Cena de Gala + Mesa Club + Magnum Dom Pérignon (para 2 personas)",
      "description": "20:00 / 20:45 - 05:00 · Cena de Gala + Mesa Club + 1 Magnum Dom Pérignon (para 2 personas). Puntualidad en la cena: en caso de llegada tardía, la cocina no puede garantizar la disponibilidad de todos los platos del menú; se ruega máxima puntualidad a las 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "Mesa VIP Club Basic · Mesa VIP Club (máx. 4 personas · 00:30)",
      "description": "00:30 - 05:00 · Basic (máx. 4 personas) · 100% à la carte (400 €+). Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "Mesa VIP Club Premium · Mesa VIP Club (máx. 4 personas · 00:30)",
      "description": "00:30 - 05:00 · Premium (máx. 4 personas) · 100% à la carte (400 €+). Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "Mesa VIP Club Classic · Mesa VIP Club (máx. 8 personas · 00:30)",
      "description": "00:30 - 05:00 · Classic (máx. 8 personas) · 100% à la carte (400 €+). Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "Mesa VIP Club Deluxe · Mesa VIP Club (máx. 8 personas · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (máx. 8 personas) · 100% à la carte (400 €+). Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "Escenario VIP · Mesa VIP Club (máx. 4 personas · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (máx. 4 personas) · 100% à la carte. Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "Escenario VIP · Mesa VIP Club (máx. 8 personas · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (máx. 8 personas) · 100% à la carte. Reserva confirmada exclusivamente mediante pago íntegro en el checkout seguro de nightlifemilan.com (+20% Servizio di Conciergerie & Transaction Fees, con Klarna, Scalapay, Affirm y Clearpay) o mediante enlace seguro de pago con tarjeta enviado por el Concierge WhatsApp +39 351 912 7047."
    }
  },
  "fr": {
    "philipps-nye-new-year-70": {
      "title": "Entrée Soirée · Entrée Soirée Après-Minuit + 1 Boisson",
      "description": "00:30 - 05:00 · 1 Boisson · 25+ · Via Daniele Manin 21 (Milan). Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Formule Toast Minuit · Coupe de Minuit et Club (23:30 · Coupe de Champagne + 1 Boisson)",
      "description": "23:30 - 05:00 · Coupe de Champagne + 1 Boisson · 25+ · The Plein Hotel (Milan). Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Dîner de Gala Servi · Dîner Servi au Restaurant Philipp's (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Ponctualité pour le dîner : en cas d'arrivée tardive, la cuisine ne peut garantir la disponibilité de tous les plats du menu ; merci d'arriver à l'heure à 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Grand Gala Silver · Dîner de Gala + Table Club + Moët & Chandon (pour 2 convives)",
      "description": "20:00 / 20:45 - 05:00 · Dîner de Gala + Table Club + 1 Moët & Chandon (pour 2 convives). Ponctualité pour le dîner : en cas d'arrivée tardive, la cuisine ne peut garantir la disponibilité de tous les plats du menu ; merci d'arriver à l'heure à 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Grand Gala Gold · Dîner de Gala + Table Club + Dom Pérignon (pour 2 convives)",
      "description": "20:00 / 20:45 - 05:00 · Dîner de Gala + Table Club + 1 Dom Pérignon (pour 2 convives). Ponctualité pour le dîner : en cas d'arrivée tardive, la cuisine ne peut garantir la disponibilité de tous les plats du menu ; merci d'arriver à l'heure à 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Grand Gala Platinum · Dîner de Gala + Table Club + Magnum Dom Pérignon (pour 2 convives)",
      "description": "20:00 / 20:45 - 05:00 · Dîner de Gala + Table Club + 1 Magnum Dom Pérignon (pour 2 convives). Ponctualité pour le dîner : en cas d'arrivée tardive, la cuisine ne peut garantir la disponibilité de tous les plats du menu ; merci d'arriver à l'heure à 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "Table VIP Club Basic · Table VIP Club (max. 4 convives · 00:30)",
      "description": "00:30 - 05:00 · Basic (max. 4 convives) · 100% à la carte (400 €+). Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "Table VIP Club Premium · Table VIP Club (max. 4 convives · 00:30)",
      "description": "00:30 - 05:00 · Premium (max. 4 convives) · 100% à la carte (400 €+). Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "Table VIP Club Classic · Table VIP Club (max. 8 convives · 00:30)",
      "description": "00:30 - 05:00 · Classic (max. 8 convives) · 100% à la carte (400 €+). Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "Table VIP Club Deluxe · Table VIP Club (max. 8 convives · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (max. 8 convives) · 100% à la carte (400 €+). Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "Scène VIP · Table VIP Club (max. 4 convives · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (max. 4 convives) · 100% à la carte. Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "Scène VIP · Table VIP Club (max. 8 convives · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (max. 8 convives) · 100% à la carte. Réservation confirmée uniquement après règlement intégral via le checkout sécurisé sur nightlifemilan.com (+20% Service de Conciergerie & Transaction Fees, éligible Klarna, Scalapay, Affirm et Clearpay) ou par lien sécurisé de paiement par carte auprès du Concierge WhatsApp +39 351 912 7047."
    }
  },
  "de": {
    "philipps-nye-new-year-70": {
      "title": "Silvester-Clubeintritt · Club-Eintritt nach Mitternacht + 1 Getränk",
      "description": "00:30 - 05:00 · 1 Getränk · 25+ · Via Daniele Manin 21 (Mailand). Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt."
    },
    "philipps-nye-brindisi-100": {
      "title": "Mitternachtsanstoß · Mitternachtsanstoß & Club (23:30 · Champagnerglas + 1 Getränk)",
      "description": "23:30 - 05:00 · Champagnerglas + 1 Getränk · 25+ · The Plein Hotel (Mailand). Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Serviertes Galadinner · Gesetztes Silvesterdinner im Restaurant (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Pünktlichkeit zum Dinner: Bei verspäteter Ankunft kann die Küche nicht alle Gänge des Menüs garantieren; bitte erscheinen Sie pünktlich um 20:00 / 20:45 Uhr."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Große Gala Silver · Galadinner + Club-Tisch + Moët & Chandon (für 2 Gäste)",
      "description": "20:00 / 20:45 - 05:00 · Galadinner + Club-Tisch + 1 Moët & Chandon (für 2 Gäste). Pünktlichkeit zum Dinner: Bei verspäteter Ankunft kann die Küche nicht alle Gänge des Menüs garantieren; bitte erscheinen Sie pünktlich um 20:00 / 20:45 Uhr."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Große Gala Gold · Galadinner + Club-Tisch + Dom Pérignon (für 2 Gäste)",
      "description": "20:00 / 20:45 - 05:00 · Galadinner + Club-Tisch + 1 Dom Pérignon (für 2 Gäste). Pünktlichkeit zum Dinner: Bei verspäteter Ankunft kann die Küche nicht alle Gänge des Menüs garantieren; bitte erscheinen Sie pünktlich um 20:00 / 20:45 Uhr."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Große Gala Platinum · Galadinner + Club-Tisch + Magnum Dom Pérignon (für 2 Gäste)",
      "description": "20:00 / 20:45 - 05:00 · Galadinner + Club-Tisch + 1 Magnum Dom Pérignon (für 2 Gäste). Pünktlichkeit zum Dinner: Bei verspäteter Ankunft kann die Küche nicht alle Gänge des Menüs garantieren; bitte erscheinen Sie pünktlich um 20:00 / 20:45 Uhr."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP-Clubtisch Basic · VIP-Clubtisch (max. 4 Gäste · 00:30)",
      "description": "00:30 - 05:00 · Basic (max. 4 Gäste) · 100% à la carte (400 €+). Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP-Clubtisch Premium · VIP-Clubtisch (max. 4 Gäste · 00:30)",
      "description": "00:30 - 05:00 · Premium (max. 4 Gäste) · 100% à la carte (400 €+). Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP-Clubtisch Classic · VIP-Clubtisch (max. 8 Gäste · 00:30)",
      "description": "00:30 - 05:00 · Classic (max. 8 Gäste) · 100% à la carte (400 €+). Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP-Clubtisch Deluxe · VIP-Clubtisch (max. 8 Gäste · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (max. 8 Gäste) · 100% à la carte (400 €+). Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP-Bühne · VIP-Clubtisch (max. 4 Gäste · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (max. 4 Gäste) · 100% à la carte. Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP-Bühne · VIP-Clubtisch (max. 8 Gäste · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (max. 8 Gäste) · 100% à la carte. Die Reservierung wird ausschließlich nach vollständiger Zahlung über den sicheren Online-Checkout auf nightlifemilan.com (+20% Concierge-Service & Transaction Fees, inkl. Klarna, Scalapay, Affirm und Clearpay) oder über einen sicheren Kartenzahlungslink des WhatsApp Concierge +39 351 912 7047 bestätigt."
    }
  },
  "pt": {
    "philipps-nye-new-year-70": {
      "title": "Entrada Réveillon · Entrada Festa Pós-Meia-Noite + 1 Bebida",
      "description": "00:30 - 05:00 · 1 Bebida · 25+ · Via Daniele Manin 21 (Milão). Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Fórmula Brinde · Brinde da Meia-Noite e Club (23:30 · Taça de Champanhe + 1 Bebida)",
      "description": "23:30 - 05:00 · Taça de Champanhe + 1 Bebida · 25+ · The Plein Hotel (Milão). Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Ceia de Gala Servida · Jantar Servido no Restaurante Philipp's (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Pontualidade no jantar: em caso de atraso, a cozinha não garante a disponibilidade de todos os pratos do menu; recomenda-se chegada pontual às 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Grande Gala Silver · Ceia de Gala + Mesa Club + Moët & Chandon (para 2 pessoas)",
      "description": "20:00 / 20:45 - 05:00 · Ceia de Gala + Mesa Club + 1 Moët & Chandon (para 2 pessoas). Pontualidade no jantar: em caso de atraso, a cozinha não garante a disponibilidade de todos os pratos do menu; recomenda-se chegada pontual às 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Grande Gala Gold · Ceia de Gala + Mesa Club + Dom Pérignon (para 2 pessoas)",
      "description": "20:00 / 20:45 - 05:00 · Ceia de Gala + Mesa Club + 1 Dom Pérignon (para 2 pessoas). Pontualidade no jantar: em caso de atraso, a cozinha não garante a disponibilidade de todos os pratos do menu; recomenda-se chegada pontual às 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Grande Gala Platinum · Ceia de Gala + Mesa Club + Magnum Dom Pérignon (para 2 pessoas)",
      "description": "20:00 / 20:45 - 05:00 · Ceia de Gala + Mesa Club + 1 Magnum Dom Pérignon (para 2 pessoas). Pontualidade no jantar: em caso de atraso, a cozinha não garante a disponibilidade de todos os pratos do menu; recomenda-se chegada pontual às 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "Mesa VIP Club Basic · Mesa VIP Club (máx. 4 pessoas · 00:30)",
      "description": "00:30 - 05:00 · Basic (máx. 4 pessoas) · 100% à la carte (400 €+). Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "Mesa VIP Club Premium · Mesa VIP Club (máx. 4 pessoas · 00:30)",
      "description": "00:30 - 05:00 · Premium (máx. 4 pessoas) · 100% à la carte (400 €+). Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "Mesa VIP Club Classic · Mesa VIP Club (máx. 8 pessoas · 00:30)",
      "description": "00:30 - 05:00 · Classic (máx. 8 pessoas) · 100% à la carte (400 €+). Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "Mesa VIP Club Deluxe · Mesa VIP Club (máx. 8 pessoas · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (máx. 8 pessoas) · 100% à la carte (400 €+). Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "Palco VIP · Mesa VIP Club (máx. 4 pessoas · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (máx. 4 pessoas) · 100% à la carte. Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "Palco VIP · Mesa VIP Club (máx. 8 pessoas · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (máx. 8 pessoas) · 100% à la carte. Reserva confirmada exclusivamente mediante pagamento integral no checkout seguro de nightlifemilan.com (+20% Serviço de Concierge e Transaction Fees, com Klarna, Scalapay, Affirm e Clearpay) ou por link seguro de pagamento com cartão enviado pelo Concierge WhatsApp +39 351 912 7047."
    }
  },
  "nl": {
    "philipps-nye-new-year-70": {
      "title": "Oudjaarsavond Entree · Clubentree vanaf 00:30 (1 Drankje)",
      "description": "00:30 - 05:00 · 1 Drankje · 25+ · Via Daniele Manin 21 (Milaan). Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Middernachttoast · Middernachttoast & Club vanaf 23:30 (Glas Champagne + 1 Drankje)",
      "description": "23:30 - 05:00 · Glas Champagne + 1 Drankje · 25+ · The Plein Hotel (Milaan). Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Geserveerd Galadiner · Uitgeserveerd Diner (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Kom op tijd om 20:00 / 20:45 uur voor het diner: bij verlate aankomst kan de keuken niet alle gangen van het menu garanderen."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Groot Gala Silver · Galadiner + Clubtafel + Moët & Chandon (voor 2 gasten)",
      "description": "20:00 / 20:45 - 05:00 · Galadiner + Clubtafel + 1 Moët & Chandon (voor 2 gasten). Kom op tijd om 20:00 / 20:45 uur voor het diner: bij verlate aankomst kan de keuken niet alle gangen van het menu garanderen."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Groot Gala Gold · Galadiner + Clubtafel + Dom Pérignon (voor 2 gasten)",
      "description": "20:00 / 20:45 - 05:00 · Galadiner + Clubtafel + 1 Dom Pérignon (voor 2 gasten). Kom op tijd om 20:00 / 20:45 uur voor het diner: bij verlate aankomst kan de keuken niet alle gangen van het menu garanderen."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Groot Gala Platinum · Galadiner + Clubtafel + Magnum Dom Pérignon (voor 2 gasten)",
      "description": "20:00 / 20:45 - 05:00 · Galadiner + Clubtafel + 1 Magnum Dom Pérignon (voor 2 gasten). Kom op tijd om 20:00 / 20:45 uur voor het diner: bij verlate aankomst kan de keuken niet alle gangen van het menu garanderen."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP-Clubtafel Basic · Gereserveerde VIP-Clubtafel (max. 4 gasten · 00:30)",
      "description": "00:30 - 05:00 · Basic (max. 4 gasten) · 100% à la carte (400 €+). Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP-Clubtafel Premium · Gereserveerde VIP-Clubtafel (max. 4 gasten · 00:30)",
      "description": "00:30 - 05:00 · Premium (max. 4 gasten) · 100% à la carte (400 €+). Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP-Clubtafel Classic · Gereserveerde VIP-Clubtafel (max. 8 gasten · 00:30)",
      "description": "00:30 - 05:00 · Classic (max. 8 gasten) · 100% à la carte (400 €+). Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP-Clubtafel Deluxe · Gereserveerde VIP-Clubtafel (max. 8 gasten · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (max. 8 gasten) · 100% à la carte (400 €+). Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP-Podium · Gereserveerde VIP-Clubtafel (max. 4 gasten · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (max. 4 gasten) · 100% à la carte. Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP-Podium · Gereserveerde VIP-Clubtafel (max. 8 gasten · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (max. 8 gasten) · 100% à la carte. Reserveringen worden uitsluitend bevestigd na volledige betaling via de beveiligde online checkout op nightlifemilan.com (+20% Conciërgeservice & Transaction Fees, inclusief Klarna, Scalapay, Affirm en Clearpay) of via een beveiligde betaallink per kaart van onze WhatsApp Concierge +39 351 912 7047."
    }
  },
  "ru": {
    "philipps-nye-new-year-70": {
      "title": "Ночной вход · Вход на вечеринку с 00:30 (1 напиток)",
      "description": "00:30 - 05:00 · 1 напиток · 25+ · Via Daniele Manin 21 (Милан). Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Полуночный тост · Полуночный тост и клуб с 23:30 (Бокал шампанского + 1 напиток)",
      "description": "23:30 - 05:00 · Бокал шампанского + 1 напиток · 25+ · The Plein Hotel (Милан). Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Сервированный гала-ужин · Ужин по посадке (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Пунктуальность к ужину: при опоздании кухня не может гарантировать подачу всех блюд меню; просим прибывать к 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Гранд-Гала Silver · Гала-ужин + Клубный стол + Moët & Chandon (на 2 персоны)",
      "description": "20:00 / 20:45 - 05:00 · Гала-ужин + Клубный стол + 1 Moët & Chandon (на 2 персоны). Пунктуальность к ужину: при опоздании кухня не может гарантировать подачу всех блюд меню; просим прибывать к 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Гранд-Гала Gold · Гала-ужин + Клубный стол + Dom Pérignon (на 2 персоны)",
      "description": "20:00 / 20:45 - 05:00 · Гала-ужин + Клубный стол + 1 Dom Pérignon (на 2 персоны). Пунктуальность к ужину: при опоздании кухня не может гарантировать подачу всех блюд меню; просим прибывать к 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Гранд-Гала Platinum · Гала-ужин + Клубный стол + Magnum Dom Pérignon (на 2 персоны)",
      "description": "20:00 / 20:45 - 05:00 · Гала-ужин + Клубный стол + 1 Magnum Dom Pérignon (на 2 персоны). Пунктуальность к ужину: при опоздании кухня не может гарантировать подачу всех блюд меню; просим прибывать к 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP-стол в клубе Basic · Резерв VIP-стола в клубе (до 4 гостей · 00:30)",
      "description": "00:30 - 05:00 · Basic (до 4 гостей) · 100% à la carte (400 €+). Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP-стол в клубе Premium · Резерв VIP-стола в клубе (до 4 гостей · 00:30)",
      "description": "00:30 - 05:00 · Premium (до 4 гостей) · 100% à la carte (400 €+). Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP-стол в клубе Classic · Резерв VIP-стола в клубе (до 8 гостей · 00:30)",
      "description": "00:30 - 05:00 · Classic (до 8 гостей) · 100% à la carte (400 €+). Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP-стол в клубе Deluxe · Резерв VIP-стола в клубе (до 8 гостей · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (до 8 гостей) · 100% à la carte (400 €+). Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP-сцена · Резерв VIP-стола в клубе (до 4 гостей · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (до 4 гостей) · 100% à la carte. Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP-сцена · Резерв VIP-стола в клубе (до 8 гостей · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (до 8 гостей) · 100% à la carte. Бронирование подтверждается исключительно после полной оплаты через защищенный онлайн-чекаут на nightlifemilan.com (+20% Сервис консьержа и Transaction Fees, включая Klarna, Scalapay, Affirm и Clearpay) либо по защищенной ссылке для оплаты картой через WhatsApp Concierge +39 351 912 7047."
    }
  },
  "tr": {
    "philipps-nye-new-year-70": {
      "title": "Gece Kulübü Girişi · 00:30 Sonrası Kulüp Girişi (1 İçecek)",
      "description": "00:30 - 05:00 · 1 İçecek · 25+ · Via Daniele Manin 21 (Milano). Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır."
    },
    "philipps-nye-brindisi-100": {
      "title": "Gece Yarısı Kadehi · 23:30 Gece Yarısı Kadehi ve Kulüp (Şampanya Kadehi + 1 İçecek)",
      "description": "23:30 - 05:00 · Şampanya Kadehi + 1 İçecek · 25+ · The Plein Hotel (Milano). Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Servisli Gala Yemeği · Oturmalı Yılbaşı Yemeği (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Akşam yemeği için dakiklik: geç varışlarda mutfak tüm menü tabaklarının servisini garanti edemez; lütfen saat 20:00 / 20:45'de zamanında geliniz."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Büyük Gala Silver · Gala Yemeği + Kulüp Masası + Moët & Chandon (2 kişilik)",
      "description": "20:00 / 20:45 - 05:00 · Gala Yemeği + Kulüp Masası + 1 Moët & Chandon (2 kişilik). Akşam yemeği için dakiklik: geç varışlarda mutfak tüm menü tabaklarının servisini garanti edemez; lütfen saat 20:00 / 20:45'de zamanında geliniz."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Büyük Gala Gold · Gala Yemeği + Kulüp Masası + Dom Pérignon (2 kişilik)",
      "description": "20:00 / 20:45 - 05:00 · Gala Yemeği + Kulüp Masası + 1 Dom Pérignon (2 kişilik). Akşam yemeği için dakiklik: geç varışlarda mutfak tüm menü tabaklarının servisini garanti edemez; lütfen saat 20:00 / 20:45'de zamanında geliniz."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Büyük Gala Platinum · Gala Yemeği + Kulüp Masası + Magnum Dom Pérignon (2 kişilik)",
      "description": "20:00 / 20:45 - 05:00 · Gala Yemeği + Kulüp Masası + 1 Magnum Dom Pérignon (2 kişilik). Akşam yemeği için dakiklik: geç varışlarda mutfak tüm menü tabaklarının servisini garanti edemez; lütfen saat 20:00 / 20:45'de zamanında geliniz."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP Kulüp Masası Basic · Rezerve VIP Kulüp Masası (maks. 4 kişi · 00:30)",
      "description": "00:30 - 05:00 · Basic (maks. 4 kişi) · 100% à la carte (400 €+). Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP Kulüp Masası Premium · Rezerve VIP Kulüp Masası (maks. 4 kişi · 00:30)",
      "description": "00:30 - 05:00 · Premium (maks. 4 kişi) · 100% à la carte (400 €+). Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP Kulüp Masası Classic · Rezerve VIP Kulüp Masası (maks. 8 kişi · 00:30)",
      "description": "00:30 - 05:00 · Classic (maks. 8 kişi) · 100% à la carte (400 €+). Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP Kulüp Masası Deluxe · Rezerve VIP Kulüp Masası (maks. 8 kişi · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (maks. 8 kişi) · 100% à la carte (400 €+). Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP Sahne · Rezerve VIP Kulüp Masası (maks. 4 kişi · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (maks. 4 kişi) · 100% à la carte. Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP Sahne · Rezerve VIP Kulüp Masası (maks. 8 kişi · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (maks. 8 kişi) · 100% à la carte. Rezervasyonlar yalnızca nightlifemilan.com üzerindeki güvenli online ödeme (+20% Concierge Hizmeti ve Transaction Fees; Klarna, Scalapay, Affirm ve Clearpay destekli) veya WhatsApp Concierge +39 351 912 7047 üzerinden gönderilen güvenli kart ödeme bağlantısı ile tam ödeme yapıldığında onaylanır."
    }
  },
  "zh": {
    "philipps-nye-new-year-70": {
      "title": "午夜派对入场 · 00:30后跨年派对入场 (含 1 杯饮品)",
      "description": "00:30 - 05:00 · 含 1 杯饮品 · 25+ · Via Daniele Manin 21 (米兰). 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。"
    },
    "philipps-nye-brindisi-100": {
      "title": "零点香槟祝酒 · 23:30午夜香槟祝酒及俱乐部派对 (香槟祝酒 + 1 杯饮品)",
      "description": "23:30 - 05:00 · 香槟祝酒 + 1 杯饮品 · 25+ · The Plein Hotel (米兰). 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。"
    },
    "philipps-nye-dinner-placee-350": {
      "title": "多道式入座晚宴 · 餐厅晚宴席位（礼宾部预订） (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. 晚宴准时须知：如迟到入场，厨房无法保证供应菜单上的全部菜品，请于 20:00 / 20:45 准时抵达以享完整体验。"
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "尊享晚宴卡座联票 Silver · 晚宴 + 俱乐部卡座双人套票 + Moët & Chandon (双人套票)",
      "description": "20:00 / 20:45 - 05:00 · 晚宴 + 俱乐部卡座双人套票 + 1 Moët & Chandon (双人套票). 晚宴准时须知：如迟到入场，厨房无法保证供应菜单上的全部菜品，请于 20:00 / 20:45 准时抵达以享完整体验。"
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "尊享晚宴卡座联票 Gold · 晚宴 + 俱乐部卡座双人套票 + Dom Pérignon (双人套票)",
      "description": "20:00 / 20:45 - 05:00 · 晚宴 + 俱乐部卡座双人套票 + 1 Dom Pérignon (双人套票). 晚宴准时须知：如迟到入场，厨房无法保证供应菜单上的全部菜品，请于 20:00 / 20:45 准时抵达以享完整体验。"
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "尊享晚宴卡座联票 Platinum · 晚宴 + 俱乐部卡座双人套票 + Magnum Dom Pérignon (双人套票)",
      "description": "20:00 / 20:45 - 05:00 · 晚宴 + 俱乐部卡座双人套票 + 1 Magnum Dom Pérignon (双人套票). 晚宴准时须知：如迟到入场，厨房无法保证供应菜单上的全部菜品，请于 20:00 / 20:45 准时抵达以享完整体验。"
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "俱乐部 VIP 卡座 Basic · 俱乐部VIP专属卡座 (最多4位宾客 · 00:30)",
      "description": "00:30 - 05:00 · Basic (最多4位宾客) · 100% à la carte (400 €+). 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。"
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "俱乐部 VIP 卡座 Premium · 俱乐部VIP专属卡座 (最多4位宾客 · 00:30)",
      "description": "00:30 - 05:00 · Premium (最多4位宾客) · 100% à la carte (400 €+). 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。"
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "俱乐部 VIP 卡座 Classic · 俱乐部VIP专属卡座 (最多8位宾客 · 00:30)",
      "description": "00:30 - 05:00 · Classic (最多8位宾客) · 100% à la carte (400 €+). 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。"
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "俱乐部 VIP 卡座 Deluxe · 俱乐部VIP专属卡座 (最多8位宾客 · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (最多8位宾客) · 100% à la carte (400 €+). 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。"
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "主舞台 VIP 卡座 · 俱乐部VIP专属卡座 (最多4位宾客 · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (最多4位宾客) · 100% à la carte. 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。"
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "主舞台 VIP 卡座 · 俱乐部VIP专属卡座 (最多8位宾客 · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (最多8位宾客) · 100% à la carte. 预订仅在全额付款后确认：可通过 nightlifemilan.com 安全在线结账（+20% 礼宾服务与电子交易费 Transaction Fees，支持 Klarna、Scalapay、Affirm 与 Clearpay），或联系 WhatsApp 礼宾部 +39 351 912 7047 获取安全银行卡支付链接。"
    }
  },
  "ar": {
    "philipps-nye-new-year-70": {
      "title": "دخول السهرة الليلية · دخول الحفل بعد منتصف الليل (00:30) (مشروب واحد)",
      "description": "00:30 - 05:00 · مشروب واحد · 25+ · Via Daniele Manin 21 (ميلانو). يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "باقة نخب منتصف الليل · نخب منتصف الليل والنادي (23:30) (كأس شمبانيا + مشروب واحد)",
      "description": "23:30 - 05:00 · كأس شمبانيا + مشروب واحد · 25+ · The Plein Hotel (ميلانو). يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "عشاء غالا فاخر على الطاولة · عشاء فاخر في المطعم (حجز الكونسيرج) (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. الالتزام بموعد العشاء: في حال التأخر عن الساعة 20:00 / 20:45 لا يضمن المطبخ توفر جميع أطباق القائمة."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "غران غالا Silver · عشاء غالا + طاولة نادي + Moët & Chandon (لشخصين)",
      "description": "20:00 / 20:45 - 05:00 · عشاء غالا + طاولة نادي + 1 Moët & Chandon (لشخصين). الالتزام بموعد العشاء: في حال التأخر عن الساعة 20:00 / 20:45 لا يضمن المطبخ توفر جميع أطباق القائمة."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "غران غالا Gold · عشاء غالا + طاولة نادي + Dom Pérignon (لشخصين)",
      "description": "20:00 / 20:45 - 05:00 · عشاء غالا + طاولة نادي + 1 Dom Pérignon (لشخصين). الالتزام بموعد العشاء: في حال التأخر عن الساعة 20:00 / 20:45 لا يضمن المطبخ توفر جميع أطباق القائمة."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "غران غالا Platinum · عشاء غالا + طاولة نادي + Magnum Dom Pérignon (لشخصين)",
      "description": "20:00 / 20:45 - 05:00 · عشاء غالا + طاولة نادي + 1 Magnum Dom Pérignon (لشخصين). الالتزام بموعد العشاء: في حال التأخر عن الساعة 20:00 / 20:45 لا يضمن المطبخ توفر جميع أطباق القائمة."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "طاولة VIP في النادي Basic · طاولة VIP محجوزة في النادي (حتى 4 ضيوف · 00:30)",
      "description": "00:30 - 05:00 · Basic (حتى 4 ضيوف) · 100% à la carte (400 €+). يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "طاولة VIP في النادي Premium · طاولة VIP محجوزة في النادي (حتى 4 ضيوف · 00:30)",
      "description": "00:30 - 05:00 · Premium (حتى 4 ضيوف) · 100% à la carte (400 €+). يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "طاولة VIP في النادي Classic · طاولة VIP محجوزة في النادي (حتى 8 ضيوف · 00:30)",
      "description": "00:30 - 05:00 · Classic (حتى 8 ضيوف) · 100% à la carte (400 €+). يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "طاولة VIP في النادي Deluxe · طاولة VIP محجوزة في النادي (حتى 8 ضيوف · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (حتى 8 ضيوف) · 100% à la carte (400 €+). يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "منصة VIP · طاولة VIP محجوزة في النادي (حتى 4 ضيوف · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (حتى 4 ضيوف) · 100% à la carte. يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "منصة VIP · طاولة VIP محجوزة في النادي (حتى 8 ضيوف · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (حتى 8 ضيوف) · 100% à la carte. يتم تأكيد الحجز حصرياً بعد السداد الكامل عبر الدفع الإلكتروني الآمن على موقع nightlifemilan.com (+20% خدمة الكونسيرج ورسوم المعاملات Transaction Fees مع خيارات التقسيط Klarna وScalapay وAffirm وClearpay) أو عبر رابط دفع آمن بالبطاقة من خلال كونسيرج واتساب +39 351 912 7047."
    }
  },
  "bg": {
    "philipps-nye-new-year-70": {
      "title": "Нощен вход · Вход за парти след 00:30 ч. (1 напитка)",
      "description": "00:30 - 05:00 · 1 напитка · 25+ · Via Daniele Manin 21 (Милано). Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Среднощен тост · Наздравица в полунощ и клуб (23:30 ч.) (Чаша шампанско + 1 напитка)",
      "description": "23:30 - 05:00 · Чаша шампанско + 1 напитка · 25+ · The Plein Hotel (Милано). Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Сервирана гала вечеря · Вечеря в ресторанта (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Точност за вечерята: при закъснение кухнята не може да гарантира всички ястия от менюто; моля, пристигнете навреме в 20:00 / 20:45 ч."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Гранд Гала Silver · Гала вечеря + Клубна маса + Moët & Chandon (за 2 гости)",
      "description": "20:00 / 20:45 - 05:00 · Гала вечеря + Клубна маса + 1 Moët & Chandon (за 2 гости). Точност за вечерята: при закъснение кухнята не може да гарантира всички ястия от менюто; моля, пристигнете навреме в 20:00 / 20:45 ч."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Гранд Гала Gold · Гала вечеря + Клубна маса + Dom Pérignon (за 2 гости)",
      "description": "20:00 / 20:45 - 05:00 · Гала вечеря + Клубна маса + 1 Dom Pérignon (за 2 гости). Точност за вечерята: при закъснение кухнята не може да гарантира всички ястия от менюто; моля, пристигнете навреме в 20:00 / 20:45 ч."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Гранд Гала Platinum · Гала вечеря + Клубна маса + Magnum Dom Pérignon (за 2 гости)",
      "description": "20:00 / 20:45 - 05:00 · Гала вечеря + Клубна маса + 1 Magnum Dom Pérignon (за 2 гости). Точност за вечерята: при закъснение кухнята не може да гарантира всички ястия от менюто; моля, пристигнете навреме в 20:00 / 20:45 ч."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP маса в клуба Basic · Резервирана VIP маса в клуба (до 4 гости · 00:30)",
      "description": "00:30 - 05:00 · Basic (до 4 гости) · 100% à la carte (400 €+). Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP маса в клуба Premium · Резервирана VIP маса в клуба (до 4 гости · 00:30)",
      "description": "00:30 - 05:00 · Premium (до 4 гости) · 100% à la carte (400 €+). Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP маса в клуба Classic · Резервирана VIP маса в клуба (до 8 гости · 00:30)",
      "description": "00:30 - 05:00 · Classic (до 8 гости) · 100% à la carte (400 €+). Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP маса в клуба Deluxe · Резервирана VIP маса в клуба (до 8 гости · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (до 8 гости) · 100% à la carte (400 €+). Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP сцена · Резервирана VIP маса в клуба (до 4 гости · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (до 4 гости) · 100% à la carte. Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP сцена · Резервирана VIP маса в клуба (до 8 гости · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (до 8 гости) · 100% à la carte. Резервацията се потвърждава само след пълно плащане през защитения онлайн чекаут на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, включително Klarna, Scalapay, Affirm и Clearpay) или чрез защитен линк за плащане с карта от WhatsApp Concierge +39 351 912 7047."
    }
  },
  "hr": {
    "philipps-nye-new-year-70": {
      "title": "Noćni ulaz · Ulaz na party nakon 00:30 (1 piće)",
      "description": "00:30 - 05:00 · 1 piće · 25+ · Via Daniele Manin 21 (Milano). Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Ponoćna zdravica · Ponoćna zdravica i klub (od 23:30) (Čaša šampanjca + 1 piće)",
      "description": "23:30 - 05:00 · Čaša šampanjca + 1 piće · 25+ · The Plein Hotel (Milano). Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Poslužena svečana večera · Svečana večera u restoranu (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Točnost za večeru: u slučaju kasnog dolaska kuhinja ne može jamčiti dostupnost svih jela s jelovnika; molimo dođite točno u 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Velika Gala Silver · Gala večera + Klub stol + Moët & Chandon (za 2 gosta)",
      "description": "20:00 / 20:45 - 05:00 · Gala večera + Klub stol + 1 Moët & Chandon (za 2 gosta). Točnost za večeru: u slučaju kasnog dolaska kuhinja ne može jamčiti dostupnost svih jela s jelovnika; molimo dođite točno u 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Velika Gala Gold · Gala večera + Klub stol + Dom Pérignon (za 2 gosta)",
      "description": "20:00 / 20:45 - 05:00 · Gala večera + Klub stol + 1 Dom Pérignon (za 2 gosta). Točnost za večeru: u slučaju kasnog dolaska kuhinja ne može jamčiti dostupnost svih jela s jelovnika; molimo dođite točno u 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Velika Gala Platinum · Gala večera + Klub stol + Magnum Dom Pérignon (za 2 gosta)",
      "description": "20:00 / 20:45 - 05:00 · Gala večera + Klub stol + 1 Magnum Dom Pérignon (za 2 gosta). Točnost za večeru: u slučaju kasnog dolaska kuhinja ne može jamčiti dostupnost svih jela s jelovnika; molimo dođite točno u 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP klupski stol Basic · Rezervirani VIP stol u klubu (maks. 4 gosta · 00:30)",
      "description": "00:30 - 05:00 · Basic (maks. 4 gosta) · 100% à la carte (400 €+). Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP klupski stol Premium · Rezervirani VIP stol u klubu (maks. 4 gosta · 00:30)",
      "description": "00:30 - 05:00 · Premium (maks. 4 gosta) · 100% à la carte (400 €+). Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP klupski stol Classic · Rezervirani VIP stol u klubu (maks. 8 gostiju · 00:30)",
      "description": "00:30 - 05:00 · Classic (maks. 8 gostiju) · 100% à la carte (400 €+). Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP klupski stol Deluxe · Rezervirani VIP stol u klubu (maks. 8 gostiju · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (maks. 8 gostiju) · 100% à la carte (400 €+). Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP pozornica · Rezervirani VIP stol u klubu (maks. 4 gosta · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (maks. 4 gosta) · 100% à la carte. Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP pozornica · Rezervirani VIP stol u klubu (maks. 8 gostiju · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (maks. 8 gostiju) · 100% à la carte. Rezervacija je potvrđena isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurne poveznice za kartično plaćanje preko WhatsApp Conciergea +39 351 912 7047."
    }
  },
  "cs": {
    "philipps-nye-new-year-70": {
      "title": "Noční vstup · Vstup na party po půlnoci (00:30) (1 nápoj)",
      "description": "00:30 - 05:00 · 1 nápoj · 25+ · Via Daniele Manin 21 (Milán). Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Půlnoční přípitek · Půlnoční přípitek a klub (od 23:30) (Sklenka šampaňského + 1 nápoj)",
      "description": "23:30 - 05:00 · Sklenka šampaňského + 1 nápoj · 25+ · The Plein Hotel (Milán). Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Servírovaná galavečeře · Servírovaná večeře v restauraci (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Dochvilnost na večeři: při pozdním příchodu nemůže kuchyně zaručit všechna jídla z menu; doražte prosím včas ve 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Velká Gala Silver · Galavečeře + Klubový stůl + Moët & Chandon (pro 2 hosty)",
      "description": "20:00 / 20:45 - 05:00 · Galavečeře + Klubový stůl + 1 Moët & Chandon (pro 2 hosty). Dochvilnost na večeři: při pozdním příchodu nemůže kuchyně zaručit všechna jídla z menu; doražte prosím včas ve 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Velká Gala Gold · Galavečeře + Klubový stůl + Dom Pérignon (pro 2 hosty)",
      "description": "20:00 / 20:45 - 05:00 · Galavečeře + Klubový stůl + 1 Dom Pérignon (pro 2 hosty). Dochvilnost na večeři: při pozdním příchodu nemůže kuchyně zaručit všechna jídla z menu; doražte prosím včas ve 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Velká Gala Platinum · Galavečeře + Klubový stůl + Magnum Dom Pérignon (pro 2 hosty)",
      "description": "20:00 / 20:45 - 05:00 · Galavečeře + Klubový stůl + 1 Magnum Dom Pérignon (pro 2 hosty). Dochvilnost na večeři: při pozdním příchodu nemůže kuchyně zaručit všechna jídla z menu; doražte prosím včas ve 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP klubový stůl Basic · Rezervovaný VIP stůl v klubu (max. 4 hosté · 00:30)",
      "description": "00:30 - 05:00 · Basic (max. 4 hosté) · 100% à la carte (400 €+). Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP klubový stůl Premium · Rezervovaný VIP stůl v klubu (max. 4 hosté · 00:30)",
      "description": "00:30 - 05:00 · Premium (max. 4 hosté) · 100% à la carte (400 €+). Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP klubový stůl Classic · Rezervovaný VIP stůl v klubu (max. 8 hostů · 00:30)",
      "description": "00:30 - 05:00 · Classic (max. 8 hostů) · 100% à la carte (400 €+). Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP klubový stůl Deluxe · Rezervovaný VIP stůl v klubu (max. 8 hostů · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (max. 8 hostů) · 100% à la carte (400 €+). Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP pódium · Rezervovaný VIP stůl v klubu (max. 4 hosté · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (max. 4 hosté) · 100% à la carte. Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP pódium · Rezervovaný VIP stůl v klubu (max. 8 hostů · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (max. 8 hostů) · 100% à la carte. Rezervace je potvrzena výhradně po plné úhradě přes zabezpečenou online pokladnu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, včetně Klarna, Scalapay, Affirm a Clearpay) nebo přes zabezpečený platební odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    }
  },
  "da": {
    "philipps-nye-new-year-70": {
      "title": "Natklub-entré · Natklub-entré fra kl. 00:30 (1 genstand)",
      "description": "00:30 - 05:00 · 1 genstand · 25+ · Via Daniele Manin 21 (Milano). Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Midnatsskål · Midnatsskål & Klub fra kl. 23:30 (Glas champagne + 1 genstand)",
      "description": "23:30 - 05:00 · Glas champagne + 1 genstand · 25+ · The Plein Hotel (Milano). Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Serveret gallamiddag · Serveret middag i restauranten (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Mød præcist kl. 20:00 / 20:45 til middagen: ved sen ankomst kan køkkenet ikke garantere alle retter på menuen."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Stor Galla Silver · Gallamiddag + Klubbord + Moët & Chandon (for 2 gæster)",
      "description": "20:00 / 20:45 - 05:00 · Gallamiddag + Klubbord + 1 Moët & Chandon (for 2 gæster). Mød præcist kl. 20:00 / 20:45 til middagen: ved sen ankomst kan køkkenet ikke garantere alle retter på menuen."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Stor Galla Gold · Gallamiddag + Klubbord + Dom Pérignon (for 2 gæster)",
      "description": "20:00 / 20:45 - 05:00 · Gallamiddag + Klubbord + 1 Dom Pérignon (for 2 gæster). Mød præcist kl. 20:00 / 20:45 til middagen: ved sen ankomst kan køkkenet ikke garantere alle retter på menuen."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Stor Galla Platinum · Gallamiddag + Klubbord + Magnum Dom Pérignon (for 2 gæster)",
      "description": "20:00 / 20:45 - 05:00 · Gallamiddag + Klubbord + 1 Magnum Dom Pérignon (for 2 gæster). Mød præcist kl. 20:00 / 20:45 til middagen: ved sen ankomst kan køkkenet ikke garantere alle retter på menuen."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP-klubbord Basic · Reserveret VIP-bord i klubben (maks. 4 gæster · 00:30)",
      "description": "00:30 - 05:00 · Basic (maks. 4 gæster) · 100% à la carte (400 €+). Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP-klubbord Premium · Reserveret VIP-bord i klubben (maks. 4 gæster · 00:30)",
      "description": "00:30 - 05:00 · Premium (maks. 4 gæster) · 100% à la carte (400 €+). Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP-klubbord Classic · Reserveret VIP-bord i klubben (maks. 8 gæster · 00:30)",
      "description": "00:30 - 05:00 · Classic (maks. 8 gæster) · 100% à la carte (400 €+). Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP-klubbord Deluxe · Reserveret VIP-bord i klubben (maks. 8 gæster · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (maks. 8 gæster) · 100% à la carte (400 €+). Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP-scene · Reserveret VIP-bord i klubben (maks. 4 gæster · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (maks. 4 gæster) · 100% à la carte. Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP-scene · Reserveret VIP-bord i klubben (maks. 8 gæster · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (maks. 8 gæster) · 100% à la carte. Reservation bekræftes udelukkende ved fuld betaling via sikker online checkout på nightlifemilan.com (+20% Concierge-service & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikkert kortbetalingslink fra WhatsApp Concierge +39 351 912 7047."
    }
  },
  "et": {
    "philipps-nye-new-year-70": {
      "title": "Ööklubi pääse · Klubipääse pärast südaööd (00:30) (1 jook)",
      "description": "00:30 - 05:00 · 1 jook · 25+ · Via Daniele Manin 21 (Milano). Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu."
    },
    "philipps-nye-brindisi-100": {
      "title": "Kesköö tervitusjook · Südaöö tervitusjook ja klubi (23:30) (Klaas šampanjat + 1 jook)",
      "description": "23:30 - 05:00 · Klaas šampanjat + 1 jook · 25+ · The Plein Hotel (Milano). Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Serveeritud galaõhtusöök · Õhtusöök restoranis (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Õhtusöögi täpsus: hilinemise korral ei saa köök tagada kõigi menüüroogade saadavust; palume saabuda kell 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Suur Gala Silver · Galaõhtusöök + Klubilaua pakett + Moët & Chandon (2 külalisele)",
      "description": "20:00 / 20:45 - 05:00 · Galaõhtusöök + Klubilaua pakett + 1 Moët & Chandon (2 külalisele). Õhtusöögi täpsus: hilinemise korral ei saa köök tagada kõigi menüüroogade saadavust; palume saabuda kell 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Suur Gala Gold · Galaõhtusöök + Klubilaua pakett + Dom Pérignon (2 külalisele)",
      "description": "20:00 / 20:45 - 05:00 · Galaõhtusöök + Klubilaua pakett + 1 Dom Pérignon (2 külalisele). Õhtusöögi täpsus: hilinemise korral ei saa köök tagada kõigi menüüroogade saadavust; palume saabuda kell 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Suur Gala Platinum · Galaõhtusöök + Klubilaua pakett + Magnum Dom Pérignon (2 külalisele)",
      "description": "20:00 / 20:45 - 05:00 · Galaõhtusöök + Klubilaua pakett + 1 Magnum Dom Pérignon (2 külalisele). Õhtusöögi täpsus: hilinemise korral ei saa köök tagada kõigi menüüroogade saadavust; palume saabuda kell 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP-klubilaua pakett Basic · Reserveeritud VIP-laud klubis (kuni 4 külalist · 00:30)",
      "description": "00:30 - 05:00 · Basic (kuni 4 külalist) · 100% à la carte (400 €+). Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP-klubilaua pakett Premium · Reserveeritud VIP-laud klubis (kuni 4 külalist · 00:30)",
      "description": "00:30 - 05:00 · Premium (kuni 4 külalist) · 100% à la carte (400 €+). Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP-klubilaua pakett Classic · Reserveeritud VIP-laud klubis (kuni 8 külalist · 00:30)",
      "description": "00:30 - 05:00 · Classic (kuni 8 külalist) · 100% à la carte (400 €+). Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP-klubilaua pakett Deluxe · Reserveeritud VIP-laud klubis (kuni 8 külalist · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (kuni 8 külalist) · 100% à la carte (400 €+). Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP-lava · Reserveeritud VIP-laud klubis (kuni 4 külalist · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (kuni 4 külalist) · 100% à la carte. Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP-lava · Reserveeritud VIP-laud klubis (kuni 8 külalist · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (kuni 8 külalist) · 100% à la carte. Broneering kinnitatakse üksnes pärast täielikku tasumist nightlifemilan.com turvalises e-poes (+20% Concierge-teenus ja Transaction Fees, sh Klarna, Scalapay, Affirm ja Clearpay) või WhatsApp Concierge'i +39 351 912 7047 turvalise kaardimakselingi kaudu."
    }
  },
  "fi": {
    "philipps-nye-new-year-70": {
      "title": "Yökerhon sisäänpääsy · Klubisisäänpääsy klo 00:30 alkaen (1 juoma)",
      "description": "00:30 - 05:00 · 1 juoma · 25+ · Via Daniele Manin 21 (Milano). Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä."
    },
    "philipps-nye-brindisi-100": {
      "title": "Keskiyön malja · Keskiyön malja & Klubi klo 23:30 (Samppanjalasi + 1 juoma)",
      "description": "23:30 - 05:00 · Samppanjalasi + 1 juoma · 25+ · The Plein Hotel (Milano). Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Pöytiin tarjoiltu juhlaillallinen · Pöytiintarjoiltu illallinen (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Saavu ajoissa klo 20:00 / 20:45 illalliselle: myöhästyessä keittiö ei voi taata kaikkien menun annosten saatavuutta."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Suuri Gaala Silver · Gaalaillallinen + Klubipöytä + Moët & Chandon (2 hengelle)",
      "description": "20:00 / 20:45 - 05:00 · Gaalaillallinen + Klubipöytä + 1 Moët & Chandon (2 hengelle). Saavu ajoissa klo 20:00 / 20:45 illalliselle: myöhästyessä keittiö ei voi taata kaikkien menun annosten saatavuutta."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Suuri Gaala Gold · Gaalaillallinen + Klubipöytä + Dom Pérignon (2 hengelle)",
      "description": "20:00 / 20:45 - 05:00 · Gaalaillallinen + Klubipöytä + 1 Dom Pérignon (2 hengelle). Saavu ajoissa klo 20:00 / 20:45 illalliselle: myöhästyessä keittiö ei voi taata kaikkien menun annosten saatavuutta."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Suuri Gaala Platinum · Gaalaillallinen + Klubipöytä + Magnum Dom Pérignon (2 hengelle)",
      "description": "20:00 / 20:45 - 05:00 · Gaalaillallinen + Klubipöytä + 1 Magnum Dom Pérignon (2 hengelle). Saavu ajoissa klo 20:00 / 20:45 illalliselle: myöhästyessä keittiö ei voi taata kaikkien menun annosten saatavuutta."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP-klubipöytä Basic · Varattu VIP-klubipöytä (enint. 4 vierasta · 00:30)",
      "description": "00:30 - 05:00 · Basic (enint. 4 vierasta) · 100% à la carte (400 €+). Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP-klubipöytä Premium · Varattu VIP-klubipöytä (enint. 4 vierasta · 00:30)",
      "description": "00:30 - 05:00 · Premium (enint. 4 vierasta) · 100% à la carte (400 €+). Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP-klubipöytä Classic · Varattu VIP-klubipöytä (enint. 8 vierasta · 00:30)",
      "description": "00:30 - 05:00 · Classic (enint. 8 vierasta) · 100% à la carte (400 €+). Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP-klubipöytä Deluxe · Varattu VIP-klubipöytä (enint. 8 vierasta · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (enint. 8 vierasta) · 100% à la carte (400 €+). Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP-lava · Varattu VIP-klubipöytä (enint. 4 vierasta · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (enint. 4 vierasta) · 100% à la carte. Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP-lava · Varattu VIP-klubipöytä (enint. 8 vierasta · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (enint. 8 vierasta) · 100% à la carte. Varaus vahvistetaan vain täyden maksun jälkeen nightlifemilan.com-sivuston suojatussa verkkokassassa (+20% Concierge-palvelu ja Transaction Fees, mukana Klarna, Scalapay, Affirm ja Clearpay) tai WhatsApp Conciergen +39 351 912 7047 lähettämällä suojatulla korttimaksulinkillä."
    }
  },
  "el": {
    "philipps-nye-new-year-70": {
      "title": "Νυχτερινή Είσοδος · Είσοδος στο πάρτι μετά τις 00:30 (1 ποτό)",
      "description": "00:30 - 05:00 · 1 ποτό · 25+ · Via Daniele Manin 21 (Μιλάνο). Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Πρόποση Μεσανύχτων · Πρόποση Μεσονυκτίου & Club (23:30) (Ποτήρι σαμπάνιας + 1 ποτό)",
      "description": "23:30 - 05:00 · Ποτήρι σαμπάνιας + 1 ποτό · 25+ · The Plein Hotel (Μιλάνο). Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Σερβιριστό Δείπνο Γκαλά · Δείπνο στο εστιατόριο (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Συνέπεια προσέλευσης: σε περίπτωση καθυστερημένης άφιξης η κουζίνα δεν εγγυάται τη διαθεσιμότητα όλων των πιάτων· παρακαλούμε προσέλθετε στις 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Μεγάλο Γκαλά Silver · Δείπνο Gala + Τραπέζι Club + Moët & Chandon (για 2 άτομα)",
      "description": "20:00 / 20:45 - 05:00 · Δείπνο Gala + Τραπέζι Club + 1 Moët & Chandon (για 2 άτομα). Συνέπεια προσέλευσης: σε περίπτωση καθυστερημένης άφιξης η κουζίνα δεν εγγυάται τη διαθεσιμότητα όλων των πιάτων· παρακαλούμε προσέλθετε στις 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Μεγάλο Γκαλά Gold · Δείπνο Gala + Τραπέζι Club + Dom Pérignon (για 2 άτομα)",
      "description": "20:00 / 20:45 - 05:00 · Δείπνο Gala + Τραπέζι Club + 1 Dom Pérignon (για 2 άτομα). Συνέπεια προσέλευσης: σε περίπτωση καθυστερημένης άφιξης η κουζίνα δεν εγγυάται τη διαθεσιμότητα όλων των πιάτων· παρακαλούμε προσέλθετε στις 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Μεγάλο Γκαλά Platinum · Δείπνο Gala + Τραπέζι Club + Magnum Dom Pérignon (για 2 άτομα)",
      "description": "20:00 / 20:45 - 05:00 · Δείπνο Gala + Τραπέζι Club + 1 Magnum Dom Pérignon (για 2 άτομα). Συνέπεια προσέλευσης: σε περίπτωση καθυστερημένης άφιξης η κουζίνα δεν εγγυάται τη διαθεσιμότητα όλων των πιάτων· παρακαλούμε προσέλθετε στις 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "Τραπέζι VIP Κλαμπ Basic · Κρατημένο VIP Τραπέζι Club (έως 4 άτομα · 00:30)",
      "description": "00:30 - 05:00 · Basic (έως 4 άτομα) · 100% à la carte (400 €+). Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "Τραπέζι VIP Κλαμπ Premium · Κρατημένο VIP Τραπέζι Club (έως 4 άτομα · 00:30)",
      "description": "00:30 - 05:00 · Premium (έως 4 άτομα) · 100% à la carte (400 €+). Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "Τραπέζι VIP Κλαμπ Classic · Κρατημένο VIP Τραπέζι Club (έως 8 άτομα · 00:30)",
      "description": "00:30 - 05:00 · Classic (έως 8 άτομα) · 100% à la carte (400 €+). Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "Τραπέζι VIP Κλαμπ Deluxe · Κρατημένο VIP Τραπέζι Club (έως 8 άτομα · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (έως 8 άτομα) · 100% à la carte (400 €+). Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "Σκηνή VIP · Κρατημένο VIP Τραπέζι Club (έως 4 άτομα · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (έως 4 άτομα) · 100% à la carte. Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "Σκηνή VIP · Κρατημένο VIP Τραπέζι Club (έως 8 άτομα · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (έως 8 άτομα) · 100% à la carte. Η κράτηση επιβεβαιώνεται αποκλειστικά με πλήρη εξόφληση μέσω ασφαλούς ηλεκτρονικού checkout στο nightlifemilan.com (+20% Υπηρεσία Concierge & Transaction Fees, με Klarna, Scalapay, Affirm και Clearpay) ή μέσω ασφαλούς συνδέσμου πληρωμής με κάρτα από το WhatsApp Concierge +39 351 912 7047."
    }
  },
  "hu": {
    "philipps-nye-new-year-70": {
      "title": "Éjszakai belépő · Éjfél utáni klubbelépő (00:30-tól) (1 ital)",
      "description": "00:30 - 05:00 · 1 ital · 25+ · Via Daniele Manin 21 (Milánó). A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül."
    },
    "philipps-nye-brindisi-100": {
      "title": "Éjféli koccintás · Éjféli koccintás és klub (23:30-től) (Pohár pezsgő + 1 ital)",
      "description": "23:30 - 05:00 · Pohár pezsgő + 1 ital · 25+ · The Plein Hotel (Milánó). A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Felszolgált gálavacsora · Ültetett vacsora az étteremben (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Pontosság a vacsorához: késés esetén a konyha nem tudja garantálni a menü minden fogását; kérjük, érkezzen pontosan 20:00 / 20:45 órára."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Nagy Gála Silver · Gálavacsora + Klubasztal + Moët & Chandon (2 vendég részére)",
      "description": "20:00 / 20:45 - 05:00 · Gálavacsora + Klubasztal + 1 Moët & Chandon (2 vendég részére). Pontosság a vacsorához: késés esetén a konyha nem tudja garantálni a menü minden fogását; kérjük, érkezzen pontosan 20:00 / 20:45 órára."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Nagy Gála Gold · Gálavacsora + Klubasztal + Dom Pérignon (2 vendég részére)",
      "description": "20:00 / 20:45 - 05:00 · Gálavacsora + Klubasztal + 1 Dom Pérignon (2 vendég részére). Pontosság a vacsorához: késés esetén a konyha nem tudja garantálni a menü minden fogását; kérjük, érkezzen pontosan 20:00 / 20:45 órára."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Nagy Gála Platinum · Gálavacsora + Klubasztal + Magnum Dom Pérignon (2 vendég részére)",
      "description": "20:00 / 20:45 - 05:00 · Gálavacsora + Klubasztal + 1 Magnum Dom Pérignon (2 vendég részére). Pontosság a vacsorához: késés esetén a konyha nem tudja garantálni a menü minden fogását; kérjük, érkezzen pontosan 20:00 / 20:45 órára."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP klubasztal Basic · Foglalt VIP klubasztal (max. 4 vendég · 00:30)",
      "description": "00:30 - 05:00 · Basic (max. 4 vendég) · 100% à la carte (400 €+). A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP klubasztal Premium · Foglalt VIP klubasztal (max. 4 vendég · 00:30)",
      "description": "00:30 - 05:00 · Premium (max. 4 vendég) · 100% à la carte (400 €+). A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP klubasztal Classic · Foglalt VIP klubasztal (max. 8 vendég · 00:30)",
      "description": "00:30 - 05:00 · Classic (max. 8 vendég) · 100% à la carte (400 €+). A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP klubasztal Deluxe · Foglalt VIP klubasztal (max. 8 vendég · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (max. 8 vendég) · 100% à la carte (400 €+). A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP színpad · Foglalt VIP klubasztal (max. 4 vendég · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (max. 4 vendég) · 100% à la carte. A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP színpad · Foglalt VIP klubasztal (max. 8 vendég · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (max. 8 vendég) · 100% à la carte. A foglalás kizárólag a teljes összeg kiegyenlítésével válik véglegessé a nightlifemilan.com biztonságos online pénztárában (+20% Concierge-szolgáltatás és Transaction Fees, Klarna, Scalapay, Affirm és Clearpay lehetőséggel) vagy a WhatsApp Concierge (+39 351 912 7047) biztonságos kártyás fizetési linkjén keresztül."
    }
  },
  "ga": {
    "philipps-nye-new-year-70": {
      "title": "Cead Isteach Oíche · Cead Isteach tar éis Meán Oíche (00:30) (1 deoch)",
      "description": "00:30 - 05:00 · 1 deoch · 25+ · Via Daniele Manin 21 (Milano). Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Sláinte Mheán Oíche · Sláinte Mheán Oíche & Club (23:30) (Gloine seaimpéin + 1 deoch)",
      "description": "23:30 - 05:00 · Gloine seaimpéin + 1 deoch · 25+ · The Plein Hotel (Milano). Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Dinnéar Mór ag an mBord · Dinnéar Suíte sa Bhialann (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Bí in am ag 20:00 / 20:45 don dinnéar: i gcás teacht déanach ní féidir leis an gcistin gach cúrsa ar an mbiachlár a chinntiú."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Mór-Ghala Silver · Dinnéar Mór + Bord Club + Moët & Chandon (do 2 aoi)",
      "description": "20:00 / 20:45 - 05:00 · Dinnéar Mór + Bord Club + 1 Moët & Chandon (do 2 aoi). Bí in am ag 20:00 / 20:45 don dinnéar: i gcás teacht déanach ní féidir leis an gcistin gach cúrsa ar an mbiachlár a chinntiú."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Mór-Ghala Gold · Dinnéar Mór + Bord Club + Dom Pérignon (do 2 aoi)",
      "description": "20:00 / 20:45 - 05:00 · Dinnéar Mór + Bord Club + 1 Dom Pérignon (do 2 aoi). Bí in am ag 20:00 / 20:45 don dinnéar: i gcás teacht déanach ní féidir leis an gcistin gach cúrsa ar an mbiachlár a chinntiú."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Mór-Ghala Platinum · Dinnéar Mór + Bord Club + Magnum Dom Pérignon (do 2 aoi)",
      "description": "20:00 / 20:45 - 05:00 · Dinnéar Mór + Bord Club + 1 Magnum Dom Pérignon (do 2 aoi). Bí in am ag 20:00 / 20:45 don dinnéar: i gcás teacht déanach ní féidir leis an gcistin gach cúrsa ar an mbiachlár a chinntiú."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "Bord VIP Club Basic · Bord VIP Club in Áirithe (uas. 4 aoi · 00:30)",
      "description": "00:30 - 05:00 · Basic (uas. 4 aoi) · 100% à la carte (400 €+). Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "Bord VIP Club Premium · Bord VIP Club in Áirithe (uas. 4 aoi · 00:30)",
      "description": "00:30 - 05:00 · Premium (uas. 4 aoi) · 100% à la carte (400 €+). Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "Bord VIP Club Classic · Bord VIP Club in Áirithe (uas. 8 n-aoi · 00:30)",
      "description": "00:30 - 05:00 · Classic (uas. 8 n-aoi) · 100% à la carte (400 €+). Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "Bord VIP Club Deluxe · Bord VIP Club in Áirithe (uas. 8 n-aoi · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (uas. 8 n-aoi) · 100% à la carte (400 €+). Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "Stáitse VIP · Bord VIP Club in Áirithe (uas. 4 aoi · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (uas. 4 aoi) · 100% à la carte. Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "Stáitse VIP · Bord VIP Club in Áirithe (uas. 8 n-aoi · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (uas. 8 n-aoi) · 100% à la carte. Deimhnítear áirithintí go heisiach tar éis íocaíocht iomlán ar nightlifemilan.com (+20% Seirbhís Concierge & Transaction Fees, lena n-áirítear Klarna, Scalapay, Affirm agus Clearpay) nó trí nasc slán íocaíochta cárta ó WhatsApp Concierge +39 351 912 7047."
    }
  },
  "lv": {
    "philipps-nye-new-year-70": {
      "title": "Nakts ieeja · Ieeja klubā pēc pusnakts (no 00:30) (1 dzēriens)",
      "description": "00:30 - 05:00 · 1 dzēriens · 25+ · Via Daniele Manin 21 (Milāna). Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Pusnakts tosts · Pusnakts tosts un klubs (no 23:30) (Šampanieša glāze + 1 dzēriens)",
      "description": "23:30 - 05:00 · Šampanieša glāze + 1 dzēriens · 25+ · The Plein Hotel (Milāna). Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Pasniegtas svinīgās vakariņas · Vakariņas restorānā (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Precizitāte vakariņām: kavēšanās gadījumā virtuve nevar garantēt visus ēdienkartes ēdienus; lūdzam ierasties plkst. 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Lielā Gala Silver · Gala vakariņas + Kluba galdiņš + Moët & Chandon (2 viesiem)",
      "description": "20:00 / 20:45 - 05:00 · Gala vakariņas + Kluba galdiņš + 1 Moët & Chandon (2 viesiem). Precizitāte vakariņām: kavēšanās gadījumā virtuve nevar garantēt visus ēdienkartes ēdienus; lūdzam ierasties plkst. 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Lielā Gala Gold · Gala vakariņas + Kluba galdiņš + Dom Pérignon (2 viesiem)",
      "description": "20:00 / 20:45 - 05:00 · Gala vakariņas + Kluba galdiņš + 1 Dom Pérignon (2 viesiem). Precizitāte vakariņām: kavēšanās gadījumā virtuve nevar garantēt visus ēdienkartes ēdienus; lūdzam ierasties plkst. 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Lielā Gala Platinum · Gala vakariņas + Kluba galdiņš + Magnum Dom Pérignon (2 viesiem)",
      "description": "20:00 / 20:45 - 05:00 · Gala vakariņas + Kluba galdiņš + 1 Magnum Dom Pérignon (2 viesiem). Precizitāte vakariņām: kavēšanās gadījumā virtuve nevar garantēt visus ēdienkartes ēdienus; lūdzam ierasties plkst. 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP kluba galdiņš Basic · Rezervēts VIP galdiņš klubā (līdz 4 viesiem · 00:30)",
      "description": "00:30 - 05:00 · Basic (līdz 4 viesiem) · 100% à la carte (400 €+). Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP kluba galdiņš Premium · Rezervēts VIP galdiņš klubā (līdz 4 viesiem · 00:30)",
      "description": "00:30 - 05:00 · Premium (līdz 4 viesiem) · 100% à la carte (400 €+). Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP kluba galdiņš Classic · Rezervēts VIP galdiņš klubā (līdz 8 viesiem · 00:30)",
      "description": "00:30 - 05:00 · Classic (līdz 8 viesiem) · 100% à la carte (400 €+). Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP kluba galdiņš Deluxe · Rezervēts VIP galdiņš klubā (līdz 8 viesiem · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (līdz 8 viesiem) · 100% à la carte (400 €+). Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP skatuve · Rezervēts VIP galdiņš klubā (līdz 4 viesiem · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (līdz 4 viesiem) · 100% à la carte. Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP skatuve · Rezervēts VIP galdiņš klubā (līdz 8 viesiem · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (līdz 8 viesiem) · 100% à la carte. Rezervācija tiek apstiprināta tikai pēc pilnas apmaksas nightlifemilan.com drošajā tiešsaistes kasē (+20% Konsjerža serviss un Transaction Fees, tostarp Klarna, Scalapay, Affirm un Clearpay) vai ar drošu kartes maksājuma saiti no WhatsApp Concierge +39 351 912 7047."
    }
  },
  "lt": {
    "philipps-nye-new-year-70": {
      "title": "Naktinis įėjimas · Įėjimas į klubą po vidurnakčio (00:30) (1 gėrimas)",
      "description": "00:30 - 05:00 · 1 gėrimas · 25+ · Via Daniele Manin 21 (Milanas). Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Vidurnakčio tostas · Vidurnakčio tostas ir klubas (23:30) (Šampano taurė + 1 gėrimas)",
      "description": "23:30 - 05:00 · Šampano taurė + 1 gėrimas · 25+ · The Plein Hotel (Milanas). Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Patiekiama šventinė vakarienė · Vakarienė restorane (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Vakarienės punktualumas: pavėlavus virtuvė negali garantuoti visų meniu patiekalų, todėl prašome atvykti 20:00 / 20:45 val."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Didžioji Gala Silver · Gala vakarienė + Klubo staliukas + Moët & Chandon (2 svečiams)",
      "description": "20:00 / 20:45 - 05:00 · Gala vakarienė + Klubo staliukas + 1 Moët & Chandon (2 svečiams). Vakarienės punktualumas: pavėlavus virtuvė negali garantuoti visų meniu patiekalų, todėl prašome atvykti 20:00 / 20:45 val."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Didžioji Gala Gold · Gala vakarienė + Klubo staliukas + Dom Pérignon (2 svečiams)",
      "description": "20:00 / 20:45 - 05:00 · Gala vakarienė + Klubo staliukas + 1 Dom Pérignon (2 svečiams). Vakarienės punktualumas: pavėlavus virtuvė negali garantuoti visų meniu patiekalų, todėl prašome atvykti 20:00 / 20:45 val."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Didžioji Gala Platinum · Gala vakarienė + Klubo staliukas + Magnum Dom Pérignon (2 svečiams)",
      "description": "20:00 / 20:45 - 05:00 · Gala vakarienė + Klubo staliukas + 1 Magnum Dom Pérignon (2 svečiams). Vakarienės punktualumas: pavėlavus virtuvė negali garantuoti visų meniu patiekalų, todėl prašome atvykti 20:00 / 20:45 val."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP klubo staliukas Basic · Rezervuotas VIP klubo staliukas (iki 4 svečių · 00:30)",
      "description": "00:30 - 05:00 · Basic (iki 4 svečių) · 100% à la carte (400 €+). Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP klubo staliukas Premium · Rezervuotas VIP klubo staliukas (iki 4 svečių · 00:30)",
      "description": "00:30 - 05:00 · Premium (iki 4 svečių) · 100% à la carte (400 €+). Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP klubo staliukas Classic · Rezervuotas VIP klubo staliukas (iki 8 svečių · 00:30)",
      "description": "00:30 - 05:00 · Classic (iki 8 svečių) · 100% à la carte (400 €+). Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP klubo staliukas Deluxe · Rezervuotas VIP klubo staliukas (iki 8 svečių · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (iki 8 svečių) · 100% à la carte (400 €+). Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP scena · Rezervuotas VIP klubo staliukas (iki 4 svečių · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (iki 4 svečių) · 100% à la carte. Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP scena · Rezervuotas VIP klubo staliukas (iki 8 svečių · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (iki 8 svečių) · 100% à la carte. Rezervacija patvirtinama tik visiškai apmokėjus saugioje nightlifemilan.com el. parduotuvėje (+20% Konsjeržo paslauga ir Transaction Fees, įskaitant Klarna, Scalapay, Affirm ir Clearpay) arba per saugią mokėjimo kortele nuorodą iš WhatsApp Concierge +39 351 912 7047."
    }
  },
  "mt": {
    "philipps-nye-new-year-70": {
      "title": "Dħul ta’ Billejl · Dħul fil-Klabb wara nofsillejl (00:30) (1 xarba)",
      "description": "00:30 - 05:00 · 1 xarba · 25+ · Via Daniele Manin 21 (Milan). Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Xarba ta’ Nofsillejl · Toast ta' Nofsillejl u Klabb (23:30) (Tazza xampanja + 1 xarba)",
      "description": "23:30 - 05:00 · Tazza xampanja + 1 xarba · 25+ · The Plein Hotel (Milan). Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Ċena Gala Servuta · Ikla fir-Ristorant (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Puntwalità għall-ikla: f'każ ta' dewmien il-kċina ma tistax tiggarantixxi l-platti kollha tal-menu; jekk jogħġbok wasal fil-ħin fit-20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Gran Gala Silver · Ikla Gala + Mejda Klabb + Moët & Chandon (għal 2 mistednin)",
      "description": "20:00 / 20:45 - 05:00 · Ikla Gala + Mejda Klabb + 1 Moët & Chandon (għal 2 mistednin). Puntwalità għall-ikla: f'każ ta' dewmien il-kċina ma tistax tiggarantixxi l-platti kollha tal-menu; jekk jogħġbok wasal fil-ħin fit-20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Gran Gala Gold · Ikla Gala + Mejda Klabb + Dom Pérignon (għal 2 mistednin)",
      "description": "20:00 / 20:45 - 05:00 · Ikla Gala + Mejda Klabb + 1 Dom Pérignon (għal 2 mistednin). Puntwalità għall-ikla: f'każ ta' dewmien il-kċina ma tistax tiggarantixxi l-platti kollha tal-menu; jekk jogħġbok wasal fil-ħin fit-20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Gran Gala Platinum · Ikla Gala + Mejda Klabb + Magnum Dom Pérignon (għal 2 mistednin)",
      "description": "20:00 / 20:45 - 05:00 · Ikla Gala + Mejda Klabb + 1 Magnum Dom Pérignon (għal 2 mistednin). Puntwalità għall-ikla: f'każ ta' dewmien il-kċina ma tistax tiggarantixxi l-platti kollha tal-menu; jekk jogħġbok wasal fil-ħin fit-20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "Mejda VIP Klabb Basic · Mejda VIP Riservata fil-Klabb (mass. 4 mistednin · 00:30)",
      "description": "00:30 - 05:00 · Basic (mass. 4 mistednin) · 100% à la carte (400 €+). Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "Mejda VIP Klabb Premium · Mejda VIP Riservata fil-Klabb (mass. 4 mistednin · 00:30)",
      "description": "00:30 - 05:00 · Premium (mass. 4 mistednin) · 100% à la carte (400 €+). Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "Mejda VIP Klabb Classic · Mejda VIP Riservata fil-Klabb (mass. 8 mistednin · 00:30)",
      "description": "00:30 - 05:00 · Classic (mass. 8 mistednin) · 100% à la carte (400 €+). Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "Mejda VIP Klabb Deluxe · Mejda VIP Riservata fil-Klabb (mass. 8 mistednin · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (mass. 8 mistednin) · 100% à la carte (400 €+). Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "Palk VIP · Mejda VIP Riservata fil-Klabb (mass. 4 mistednin · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (mass. 4 mistednin) · 100% à la carte. Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "Palk VIP · Mejda VIP Riservata fil-Klabb (mass. 8 mistednin · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (mass. 8 mistednin) · 100% à la carte. Il-prenotazzjoni tiġi kkonfermata biss wara ħlas sħiħ permezz taċ-checkout sigur fuq nightlifemilan.com (+20% Servizz ta' Concierge u Transaction Fees, inklużi Klarna, Scalapay, Affirm u Clearpay) jew permezz ta' link sigur għall-ħlas bil-kard mingħand il-WhatsApp Concierge +39 351 912 7047."
    }
  },
  "pl": {
    "philipps-nye-new-year-70": {
      "title": "Wejście Nocne · Wstęp do klubu po północy (od 00:30) (1 napój)",
      "description": "00:30 - 05:00 · 1 napój · 25+ · Via Daniele Manin 21 (Mediolan). Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Pakiet Toast Północny · Toast o północy i klub (od 23:30) (Kieliszek szampana + 1 napój)",
      "description": "23:30 - 05:00 · Kieliszek szampana + 1 napój · 25+ · The Plein Hotel (Mediolan). Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Serwowana Kolacja Galowa · Kolacja zasiadana w restauracji (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Punktualność na kolacji: w razie spóźnienia kuchnia nie gwarantuje dostępności wszystkich dań z menu; prosimy o przybycie o 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Wielka Gala Silver · Kolacja Galowa + Stolik w Klubie + Moët & Chandon (dla 2 gości)",
      "description": "20:00 / 20:45 - 05:00 · Kolacja Galowa + Stolik w Klubie + 1 Moët & Chandon (dla 2 gości). Punktualność na kolacji: w razie spóźnienia kuchnia nie gwarantuje dostępności wszystkich dań z menu; prosimy o przybycie o 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Wielka Gala Gold · Kolacja Galowa + Stolik w Klubie + Dom Pérignon (dla 2 gości)",
      "description": "20:00 / 20:45 - 05:00 · Kolacja Galowa + Stolik w Klubie + 1 Dom Pérignon (dla 2 gości). Punktualność na kolacji: w razie spóźnienia kuchnia nie gwarantuje dostępności wszystkich dań z menu; prosimy o przybycie o 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Wielka Gala Platinum · Kolacja Galowa + Stolik w Klubie + Magnum Dom Pérignon (dla 2 gości)",
      "description": "20:00 / 20:45 - 05:00 · Kolacja Galowa + Stolik w Klubie + 1 Magnum Dom Pérignon (dla 2 gości). Punktualność na kolacji: w razie spóźnienia kuchnia nie gwarantuje dostępności wszystkich dań z menu; prosimy o przybycie o 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "Stolik VIP w Klubie Basic · Rezerwowany stolik VIP w klubie (maks. 4 gości · 00:30)",
      "description": "00:30 - 05:00 · Basic (maks. 4 gości) · 100% à la carte (400 €+). Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "Stolik VIP w Klubie Premium · Rezerwowany stolik VIP w klubie (maks. 4 gości · 00:30)",
      "description": "00:30 - 05:00 · Premium (maks. 4 gości) · 100% à la carte (400 €+). Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "Stolik VIP w Klubie Classic · Rezerwowany stolik VIP w klubie (maks. 8 gości · 00:30)",
      "description": "00:30 - 05:00 · Classic (maks. 8 gości) · 100% à la carte (400 €+). Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "Stolik VIP w Klubie Deluxe · Rezerwowany stolik VIP w klubie (maks. 8 gości · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (maks. 8 gości) · 100% à la carte (400 €+). Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "Scena VIP · Rezerwowany stolik VIP w klubie (maks. 4 gości · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (maks. 4 gości) · 100% à la carte. Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "Scena VIP · Rezerwowany stolik VIP w klubie (maks. 8 gości · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (maks. 8 gości) · 100% à la carte. Rezerwacja jest potwierdzana wyłącznie po pełnej opłacie przez bezpieczny checkout online na nightlifemilan.com (+20% Usługa Concierge i Transaction Fees, w tym Klarna, Scalapay, Affirm i Clearpay) lub przez bezpieczny link do płatności kartą od WhatsApp Concierge +39 351 912 7047."
    }
  },
  "ro": {
    "philipps-nye-new-year-70": {
      "title": "Intrare Club · Intrare Party după Miezul Nopții (00:30) (1 băutură)",
      "description": "00:30 - 05:00 · 1 băutură · 25+ · Via Daniele Manin 21 (Milano). Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Pachet Toast Miezul Nopții · Șampanie la Miezul Nopții & Club (23:30) (Cupă de șampanie + 1 băutură)",
      "description": "23:30 - 05:00 · Cupă de șampanie + 1 băutură · 25+ · The Plein Hotel (Milano). Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Cină Festivă Servită · Cină Servită la Restaurant (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Punctualitate la cină: în caz de întârziere, bucătăria nu poate garanta disponibilitatea tuturor preparatelor din meniu; vă rugăm să sosiți la ora 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Marele Gala Silver · Cină Festivă + Masă Club + Moët & Chandon (pentru 2 oaspeți)",
      "description": "20:00 / 20:45 - 05:00 · Cină Festivă + Masă Club + 1 Moët & Chandon (pentru 2 oaspeți). Punctualitate la cină: în caz de întârziere, bucătăria nu poate garanta disponibilitatea tuturor preparatelor din meniu; vă rugăm să sosiți la ora 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Marele Gala Gold · Cină Festivă + Masă Club + Dom Pérignon (pentru 2 oaspeți)",
      "description": "20:00 / 20:45 - 05:00 · Cină Festivă + Masă Club + 1 Dom Pérignon (pentru 2 oaspeți). Punctualitate la cină: în caz de întârziere, bucătăria nu poate garanta disponibilitatea tuturor preparatelor din meniu; vă rugăm să sosiți la ora 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Marele Gala Platinum · Cină Festivă + Masă Club + Magnum Dom Pérignon (pentru 2 oaspeți)",
      "description": "20:00 / 20:45 - 05:00 · Cină Festivă + Masă Club + 1 Magnum Dom Pérignon (pentru 2 oaspeți). Punctualitate la cină: în caz de întârziere, bucătăria nu poate garanta disponibilitatea tuturor preparatelor din meniu; vă rugăm să sosiți la ora 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "Masă VIP Club Basic · Masă VIP Rezervată în Club (max. 4 oaspeți · 00:30)",
      "description": "00:30 - 05:00 · Basic (max. 4 oaspeți) · 100% à la carte (400 €+). Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "Masă VIP Club Premium · Masă VIP Rezervată în Club (max. 4 oaspeți · 00:30)",
      "description": "00:30 - 05:00 · Premium (max. 4 oaspeți) · 100% à la carte (400 €+). Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "Masă VIP Club Classic · Masă VIP Rezervată în Club (max. 8 oaspeți · 00:30)",
      "description": "00:30 - 05:00 · Classic (max. 8 oaspeți) · 100% à la carte (400 €+). Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "Masă VIP Club Deluxe · Masă VIP Rezervată în Club (max. 8 oaspeți · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (max. 8 oaspeți) · 100% à la carte (400 €+). Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "Scenă VIP · Masă VIP Rezervată în Club (max. 4 oaspeți · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (max. 4 oaspeți) · 100% à la carte. Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "Scenă VIP · Masă VIP Rezervată în Club (max. 8 oaspeți · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (max. 8 oaspeți) · 100% à la carte. Rezervarea este confirmată exclusiv după plata integrală prin checkout-ul securizat de pe nightlifemilan.com (+20% Serviciu de Concierge & Transaction Fees, inclusiv Klarna, Scalapay, Affirm și Clearpay) sau prin link securizat de plată cu cardul transmis de Concierge WhatsApp +39 351 912 7047."
    }
  },
  "sk": {
    "philipps-nye-new-year-70": {
      "title": "Nočný vstup · Vstup na párty po polnoci (od 00:30) (1 nápoj)",
      "description": "00:30 - 05:00 · 1 nápoj · 25+ · Via Daniele Manin 21 (Miláno). Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Polnočný prípitok · Polnočný prípitok a klub (od 23:30) (Pohár šampanského + 1 nápoj)",
      "description": "23:30 - 05:00 · Pohár šampanského + 1 nápoj · 25+ · The Plein Hotel (Miláno). Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Servírovaná galavečera · Servírovaná večera v reštaurácii (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Dochvíľnosť na večeru: pri neskorom príchode kuchyňa nevie zaručiť všetky chody z menu; príďte prosím načas o 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Veľká Gala Silver · Galavečera + Klubový stôl + Moët & Chandon (pre 2 hostí)",
      "description": "20:00 / 20:45 - 05:00 · Galavečera + Klubový stôl + 1 Moët & Chandon (pre 2 hostí). Dochvíľnosť na večeru: pri neskorom príchode kuchyňa nevie zaručiť všetky chody z menu; príďte prosím načas o 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Veľká Gala Gold · Galavečera + Klubový stôl + Dom Pérignon (pre 2 hostí)",
      "description": "20:00 / 20:45 - 05:00 · Galavečera + Klubový stôl + 1 Dom Pérignon (pre 2 hostí). Dochvíľnosť na večeru: pri neskorom príchode kuchyňa nevie zaručiť všetky chody z menu; príďte prosím načas o 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Veľká Gala Platinum · Galavečera + Klubový stôl + Magnum Dom Pérignon (pre 2 hostí)",
      "description": "20:00 / 20:45 - 05:00 · Galavečera + Klubový stôl + 1 Magnum Dom Pérignon (pre 2 hostí). Dochvíľnosť na večeru: pri neskorom príchode kuchyňa nevie zaručiť všetky chody z menu; príďte prosím načas o 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP klubový stôl Basic · Rezervovaný VIP stôl v klube (max. 4 hostia · 00:30)",
      "description": "00:30 - 05:00 · Basic (max. 4 hostia) · 100% à la carte (400 €+). Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP klubový stôl Premium · Rezervovaný VIP stôl v klube (max. 4 hostia · 00:30)",
      "description": "00:30 - 05:00 · Premium (max. 4 hostia) · 100% à la carte (400 €+). Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP klubový stôl Classic · Rezervovaný VIP stôl v klube (max. 8 hostí · 00:30)",
      "description": "00:30 - 05:00 · Classic (max. 8 hostí) · 100% à la carte (400 €+). Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP klubový stôl Deluxe · Rezervovaný VIP stôl v klube (max. 8 hostí · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (max. 8 hostí) · 100% à la carte (400 €+). Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP pódium · Rezervovaný VIP stôl v klube (max. 4 hostia · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (max. 4 hostia) · 100% à la carte. Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP pódium · Rezervovaný VIP stôl v klube (max. 8 hostí · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (max. 8 hostí) · 100% à la carte. Rezervácia je potvrdená výlučne po plnej úhrade cez zabezpečenú online pokladňu na nightlifemilan.com (+20% Concierge služba a Transaction Fees, vrátane Klarna, Scalapay, Affirm a Clearpay) alebo cez zabezpečený platobný odkaz kartou od WhatsApp Concierge +39 351 912 7047."
    }
  },
  "sl": {
    "philipps-nye-new-year-70": {
      "title": "Nočni vstop · Vstop v klub po polnoči (od 00:30) (1 pijača)",
      "description": "00:30 - 05:00 · 1 pijača · 25+ · Via Daniele Manin 21 (Milano). Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Polnočna zdravica · Polnočna zdravica in klub (od 23:30) (Kozarec šampanjca + 1 pijača)",
      "description": "23:30 - 05:00 · Kozarec šampanjca + 1 pijača · 25+ · The Plein Hotel (Milano). Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Strežena slavnostna večerja · Postrežena večerja v restavraciji (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Točnost za večerjo: ob poznem prihodu kuhinja ne more zagotoviti vseh jedi z menija; prosimo za točen prihod ob 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Velika Gala Silver · Gala večerja + Klubska miza + Moët & Chandon (za 2 gosta)",
      "description": "20:00 / 20:45 - 05:00 · Gala večerja + Klubska miza + 1 Moët & Chandon (za 2 gosta). Točnost za večerjo: ob poznem prihodu kuhinja ne more zagotoviti vseh jedi z menija; prosimo za točen prihod ob 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Velika Gala Gold · Gala večerja + Klubska miza + Dom Pérignon (za 2 gosta)",
      "description": "20:00 / 20:45 - 05:00 · Gala večerja + Klubska miza + 1 Dom Pérignon (za 2 gosta). Točnost za večerjo: ob poznem prihodu kuhinja ne more zagotoviti vseh jedi z menija; prosimo za točen prihod ob 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Velika Gala Platinum · Gala večerja + Klubska miza + Magnum Dom Pérignon (za 2 gosta)",
      "description": "20:00 / 20:45 - 05:00 · Gala večerja + Klubska miza + 1 Magnum Dom Pérignon (za 2 gosta). Točnost za večerjo: ob poznem prihodu kuhinja ne more zagotoviti vseh jedi z menija; prosimo za točen prihod ob 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP klubska miza Basic · Rezervirana VIP miza v klubu (največ 4 gostje · 00:30)",
      "description": "00:30 - 05:00 · Basic (največ 4 gostje) · 100% à la carte (400 €+). Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP klubska miza Premium · Rezervirana VIP miza v klubu (največ 4 gostje · 00:30)",
      "description": "00:30 - 05:00 · Premium (največ 4 gostje) · 100% à la carte (400 €+). Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP klubska miza Classic · Rezervirana VIP miza v klubu (največ 8 gostov · 00:30)",
      "description": "00:30 - 05:00 · Classic (največ 8 gostov) · 100% à la carte (400 €+). Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP klubska miza Deluxe · Rezervirana VIP miza v klubu (največ 8 gostov · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (največ 8 gostov) · 100% à la carte (400 €+). Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP oder · Rezervirana VIP miza v klubu (največ 4 gostje · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (največ 4 gostje) · 100% à la carte. Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP oder · Rezervirana VIP miza v klubu (največ 8 gostov · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (največ 8 gostov) · 100% à la carte. Rezervacija je potrjena izključno po celotnem plačilu prek varne spletne blagajne na nightlifemilan.com (+20% Storitev Concierge in Transaction Fees, vključno s Klarna, Scalapay, Affirm in Clearpay) ali prek varne povezave za plačilo s kartico pri WhatsApp Concierge +39 351 912 7047."
    }
  },
  "sv": {
    "philipps-nye-new-year-70": {
      "title": "Nattklubbsentré · Klubbentré efter midnatt (från 00:30) (1 dryck)",
      "description": "00:30 - 05:00 · 1 dryck · 25+ · Via Daniele Manin 21 (Milano). Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Tolvslagsskål · Midnattsskål & Klubb (från 23:30) (Glas champagne + 1 dryck)",
      "description": "23:30 - 05:00 · Glas champagne + 1 dryck · 25+ · The Plein Hotel (Milano). Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Bordsserverad galamiddag · Serverad middag i restaurangen (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Kom i tid kl. 20:00 / 20:45 till middagen: vid sen ankomst kan köket inte garantera samtliga rätter på menyn."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Stora Galan Silver · Galamiddag + Klubbord + Moët & Chandon (för 2 gäster)",
      "description": "20:00 / 20:45 - 05:00 · Galamiddag + Klubbord + 1 Moët & Chandon (för 2 gäster). Kom i tid kl. 20:00 / 20:45 till middagen: vid sen ankomst kan köket inte garantera samtliga rätter på menyn."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Stora Galan Gold · Galamiddag + Klubbord + Dom Pérignon (för 2 gäster)",
      "description": "20:00 / 20:45 - 05:00 · Galamiddag + Klubbord + 1 Dom Pérignon (för 2 gäster). Kom i tid kl. 20:00 / 20:45 till middagen: vid sen ankomst kan köket inte garantera samtliga rätter på menyn."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Stora Galan Platinum · Galamiddag + Klubbord + Magnum Dom Pérignon (för 2 gäster)",
      "description": "20:00 / 20:45 - 05:00 · Galamiddag + Klubbord + 1 Magnum Dom Pérignon (för 2 gäster). Kom i tid kl. 20:00 / 20:45 till middagen: vid sen ankomst kan köket inte garantera samtliga rätter på menyn."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP-klubbord Basic · Reserverat VIP-bord i klubben (max 4 gäster · 00:30)",
      "description": "00:30 - 05:00 · Basic (max 4 gäster) · 100% à la carte (400 €+). Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP-klubbord Premium · Reserverat VIP-bord i klubben (max 4 gäster · 00:30)",
      "description": "00:30 - 05:00 · Premium (max 4 gäster) · 100% à la carte (400 €+). Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP-klubbord Classic · Reserverat VIP-bord i klubben (max 8 gäster · 00:30)",
      "description": "00:30 - 05:00 · Classic (max 8 gäster) · 100% à la carte (400 €+). Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP-klubbord Deluxe · Reserverat VIP-bord i klubben (max 8 gäster · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (max 8 gäster) · 100% à la carte (400 €+). Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP-scen · Reserverat VIP-bord i klubben (max 4 gäster · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (max 4 gäster) · 100% à la carte. Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP-scen · Reserverat VIP-bord i klubben (max 8 gäster · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (max 8 gäster) · 100% à la carte. Bokningen bekräftas endast efter full betalning via säker onlinekassa på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm och Clearpay) eller via säker kortbetalningslänk från WhatsApp Concierge +39 351 912 7047."
    }
  },
  "no": {
    "philipps-nye-new-year-70": {
      "title": "Nattklubbinngang · Klubbinngang etter midnatt (fra 00:30) (1 drikke)",
      "description": "00:30 - 05:00 · 1 drikke · 25+ · Via Daniele Manin 21 (Milano). Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Midnattsskål · Midnattsskål & Klubb (fra 23:30) (Glass champagne + 1 drikke)",
      "description": "23:30 - 05:00 · Glass champagne + 1 drikke · 25+ · The Plein Hotel (Milano). Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Bordservert gallamiddag · Servert middag i restauranten (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Møt presis kl. 20:00 / 20:45 til middagen: ved sen ankomst kan kjøkkenet ikke garantere alle retter på menyen."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Store Galla Silver · Gallamiddag + Klubbord + Moët & Chandon (for 2 gjester)",
      "description": "20:00 / 20:45 - 05:00 · Gallamiddag + Klubbord + 1 Moët & Chandon (for 2 gjester). Møt presis kl. 20:00 / 20:45 til middagen: ved sen ankomst kan kjøkkenet ikke garantere alle retter på menyen."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Store Galla Gold · Gallamiddag + Klubbord + Dom Pérignon (for 2 gjester)",
      "description": "20:00 / 20:45 - 05:00 · Gallamiddag + Klubbord + 1 Dom Pérignon (for 2 gjester). Møt presis kl. 20:00 / 20:45 til middagen: ved sen ankomst kan kjøkkenet ikke garantere alle retter på menyen."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Store Galla Platinum · Gallamiddag + Klubbord + Magnum Dom Pérignon (for 2 gjester)",
      "description": "20:00 / 20:45 - 05:00 · Gallamiddag + Klubbord + 1 Magnum Dom Pérignon (for 2 gjester). Møt presis kl. 20:00 / 20:45 til middagen: ved sen ankomst kan kjøkkenet ikke garantere alle retter på menyen."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP-klubbord Basic · Reservert VIP-bord i klubben (maks 4 gjester · 00:30)",
      "description": "00:30 - 05:00 · Basic (maks 4 gjester) · 100% à la carte (400 €+). Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP-klubbord Premium · Reservert VIP-bord i klubben (maks 4 gjester · 00:30)",
      "description": "00:30 - 05:00 · Premium (maks 4 gjester) · 100% à la carte (400 €+). Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP-klubbord Classic · Reservert VIP-bord i klubben (maks 8 gjester · 00:30)",
      "description": "00:30 - 05:00 · Classic (maks 8 gjester) · 100% à la carte (400 €+). Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP-klubbord Deluxe · Reservert VIP-bord i klubben (maks 8 gjester · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (maks 8 gjester) · 100% à la carte (400 €+). Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP-scene · Reservert VIP-bord i klubben (maks 4 gjester · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (maks 4 gjester) · 100% à la carte. Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP-scene · Reservert VIP-bord i klubben (maks 8 gjester · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (maks 8 gjester) · 100% à la carte. Bestillingen bekreftes kun ved full betaling i sikker nettkasse på nightlifemilan.com (+20% Conciergeservice & Transaction Fees, inkl. Klarna, Scalapay, Affirm og Clearpay) eller via sikker kortbetalingslenke fra WhatsApp Concierge +39 351 912 7047."
    }
  },
  "is": {
    "philipps-nye-new-year-70": {
      "title": "Næturaðgangur · Aðgangur í klúbb eftir miðnætti (00:30) (1 drykkur)",
      "description": "00:30 - 05:00 · 1 drykkur · 25+ · Via Daniele Manin 21 (Mílanó). Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Miðnæturskál · Miðnætursskál & Klúbbur (23:30) (Kampavínsglas + 1 drykkur)",
      "description": "23:30 - 05:00 · Kampavínsglas + 1 drykkur · 25+ · The Plein Hotel (Mílanó). Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Borðþjónaður hátíðarkvöldverður · Kvöldverður á veitingastað (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Stundvísi í kvöldverð: ef komið er of seint getur eldhúsið ekki tryggt alla rétti á matseðli; vinsamlegast mætið kl. 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Stóra Gala Silver · Hátíðarkvöldverður + Klúbbborð + Moët & Chandon (fyrir 2 gesti)",
      "description": "20:00 / 20:45 - 05:00 · Hátíðarkvöldverður + Klúbbborð + 1 Moët & Chandon (fyrir 2 gesti). Stundvísi í kvöldverð: ef komið er of seint getur eldhúsið ekki tryggt alla rétti á matseðli; vinsamlegast mætið kl. 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Stóra Gala Gold · Hátíðarkvöldverður + Klúbbborð + Dom Pérignon (fyrir 2 gesti)",
      "description": "20:00 / 20:45 - 05:00 · Hátíðarkvöldverður + Klúbbborð + 1 Dom Pérignon (fyrir 2 gesti). Stundvísi í kvöldverð: ef komið er of seint getur eldhúsið ekki tryggt alla rétti á matseðli; vinsamlegast mætið kl. 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Stóra Gala Platinum · Hátíðarkvöldverður + Klúbbborð + Magnum Dom Pérignon (fyrir 2 gesti)",
      "description": "20:00 / 20:45 - 05:00 · Hátíðarkvöldverður + Klúbbborð + 1 Magnum Dom Pérignon (fyrir 2 gesti). Stundvísi í kvöldverð: ef komið er of seint getur eldhúsið ekki tryggt alla rétti á matseðli; vinsamlegast mætið kl. 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP-klúbbborð Basic · Frátekið VIP-borð í klúbbnum (hám. 4 gestir · 00:30)",
      "description": "00:30 - 05:00 · Basic (hám. 4 gestir) · 100% à la carte (400 €+). Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP-klúbbborð Premium · Frátekið VIP-borð í klúbbnum (hám. 4 gestir · 00:30)",
      "description": "00:30 - 05:00 · Premium (hám. 4 gestir) · 100% à la carte (400 €+). Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP-klúbbborð Classic · Frátekið VIP-borð í klúbbnum (hám. 8 gestir · 00:30)",
      "description": "00:30 - 05:00 · Classic (hám. 8 gestir) · 100% à la carte (400 €+). Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP-klúbbborð Deluxe · Frátekið VIP-borð í klúbbnum (hám. 8 gestir · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (hám. 8 gestir) · 100% à la carte (400 €+). Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP-svið · Frátekið VIP-borð í klúbbnum (hám. 4 gestir · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (hám. 4 gestir) · 100% à la carte. Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP-svið · Frátekið VIP-borð í klúbbnum (hám. 8 gestir · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (hám. 8 gestir) · 100% à la carte. Bókun er eingöngu staðfest eftir fulla greiðslu í öruggri netgreiðslu á nightlifemilan.com (+20% Concierge-þjónusta og Transaction Fees, þ.m.t. Klarna, Scalapay, Affirm og Clearpay) eða með öruggum kortagreiðsluhlekk frá WhatsApp Concierge +39 351 912 7047."
    }
  },
  "uk": {
    "philipps-nye-new-year-70": {
      "title": "Нічний вхід · Вхід на вечірку після 00:30 (1 напій)",
      "description": "00:30 - 05:00 · 1 напій · 25+ · Via Daniele Manin 21 (Мілан). Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Опівнічний тост · Опівнічний тост і клуб (з 23:30) (Келих шампанського + 1 напій)",
      "description": "23:30 - 05:00 · Келих шампанського + 1 напій · 25+ · The Plein Hotel (Мілан). Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Сервірована гала-вечеря · Вечеря в ресторані (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Пунктуальність на вечерю: у разі запізнення кухня не може гарантувати наявність усіх страв меню; просимо прибувати о 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Гранд-Гала Silver · Гала-вечеря + Клубний стіл + Moët & Chandon (на 2 гостей)",
      "description": "20:00 / 20:45 - 05:00 · Гала-вечеря + Клубний стіл + 1 Moët & Chandon (на 2 гостей). Пунктуальність на вечерю: у разі запізнення кухня не може гарантувати наявність усіх страв меню; просимо прибувати о 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Гранд-Гала Gold · Гала-вечеря + Клубний стіл + Dom Pérignon (на 2 гостей)",
      "description": "20:00 / 20:45 - 05:00 · Гала-вечеря + Клубний стіл + 1 Dom Pérignon (на 2 гостей). Пунктуальність на вечерю: у разі запізнення кухня не може гарантувати наявність усіх страв меню; просимо прибувати о 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Гранд-Гала Platinum · Гала-вечеря + Клубний стіл + Magnum Dom Pérignon (на 2 гостей)",
      "description": "20:00 / 20:45 - 05:00 · Гала-вечеря + Клубний стіл + 1 Magnum Dom Pérignon (на 2 гостей). Пунктуальність на вечерю: у разі запізнення кухня не може гарантувати наявність усіх страв меню; просимо прибувати о 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP-стіл у клубі Basic · Резерв VIP-столу в клубі (до 4 гостей · 00:30)",
      "description": "00:30 - 05:00 · Basic (до 4 гостей) · 100% à la carte (400 €+). Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP-стіл у клубі Premium · Резерв VIP-столу в клубі (до 4 гостей · 00:30)",
      "description": "00:30 - 05:00 · Premium (до 4 гостей) · 100% à la carte (400 €+). Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP-стіл у клубі Classic · Резерв VIP-столу в клубі (до 8 гостей · 00:30)",
      "description": "00:30 - 05:00 · Classic (до 8 гостей) · 100% à la carte (400 €+). Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP-стіл у клубі Deluxe · Резерв VIP-столу в клубі (до 8 гостей · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (до 8 гостей) · 100% à la carte (400 €+). Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP-сцена · Резерв VIP-столу в клубі (до 4 гостей · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (до 4 гостей) · 100% à la carte. Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP-сцена · Резерв VIP-столу в клубі (до 8 гостей · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (до 8 гостей) · 100% à la carte. Бронювання підтверджується виключно після повної оплати через захищений онлайн-чекаут на nightlifemilan.com (+20% Консьєрж-сервіс та Transaction Fees, включно з Klarna, Scalapay, Affirm і Clearpay) або за захищеним посиланням для оплати карткою від WhatsApp Concierge +39 351 912 7047."
    }
  },
  "sq": {
    "philipps-nye-new-year-70": {
      "title": "Hyrje Nate · Hyrje në Klub pas Mesnate (00:30) (1 pije)",
      "description": "00:30 - 05:00 · 1 pije · 25+ · Via Daniele Manin 21 (Milano). Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Dolli e Mesnatës · Dolli e Mesnatës & Klub (23:30) (Gotë shampanje + 1 pije)",
      "description": "23:30 - 05:00 · Gotë shampanje + 1 pije · 25+ · The Plein Hotel (Milano). Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Darkë Gala e Shërbyer · Darkë e Shërbyer në Restorant (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Përpikmëria për darkën: në rast vonese kuzhina nuk mund të garantojë të gjitha pjatat e menusë; ju lutemi paraqituni në orën 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Gran Gala Silver · Darkë Gala + Tavolinë Klubi + Moët & Chandon (për 2 të ftuar)",
      "description": "20:00 / 20:45 - 05:00 · Darkë Gala + Tavolinë Klubi + 1 Moët & Chandon (për 2 të ftuar). Përpikmëria për darkën: në rast vonese kuzhina nuk mund të garantojë të gjitha pjatat e menusë; ju lutemi paraqituni në orën 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Gran Gala Gold · Darkë Gala + Tavolinë Klubi + Dom Pérignon (për 2 të ftuar)",
      "description": "20:00 / 20:45 - 05:00 · Darkë Gala + Tavolinë Klubi + 1 Dom Pérignon (për 2 të ftuar). Përpikmëria për darkën: në rast vonese kuzhina nuk mund të garantojë të gjitha pjatat e menusë; ju lutemi paraqituni në orën 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Gran Gala Platinum · Darkë Gala + Tavolinë Klubi + Magnum Dom Pérignon (për 2 të ftuar)",
      "description": "20:00 / 20:45 - 05:00 · Darkë Gala + Tavolinë Klubi + 1 Magnum Dom Pérignon (për 2 të ftuar). Përpikmëria për darkën: në rast vonese kuzhina nuk mund të garantojë të gjitha pjatat e menusë; ju lutemi paraqituni në orën 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "Tavolinë VIP Klubi Basic · Tavolinë VIP e Rezervuar në Klub (maks. 4 të ftuar · 00:30)",
      "description": "00:30 - 05:00 · Basic (maks. 4 të ftuar) · 100% à la carte (400 €+). Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "Tavolinë VIP Klubi Premium · Tavolinë VIP e Rezervuar në Klub (maks. 4 të ftuar · 00:30)",
      "description": "00:30 - 05:00 · Premium (maks. 4 të ftuar) · 100% à la carte (400 €+). Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "Tavolinë VIP Klubi Classic · Tavolinë VIP e Rezervuar në Klub (maks. 8 të ftuar · 00:30)",
      "description": "00:30 - 05:00 · Classic (maks. 8 të ftuar) · 100% à la carte (400 €+). Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "Tavolinë VIP Klubi Deluxe · Tavolinë VIP e Rezervuar në Klub (maks. 8 të ftuar · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (maks. 8 të ftuar) · 100% à la carte (400 €+). Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "Skena VIP · Tavolinë VIP e Rezervuar në Klub (maks. 4 të ftuar · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (maks. 4 të ftuar) · 100% à la carte. Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "Skena VIP · Tavolinë VIP e Rezervuar në Klub (maks. 8 të ftuar · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (maks. 8 të ftuar) · 100% à la carte. Rezervimi konfirmohet vetëm pas pagesës së plotë përmes arkës së sigurt online në nightlifemilan.com (+20% Shërbimi Concierge & Transaction Fees, përfshirë Klarna, Scalapay, Affirm dhe Clearpay) ose me link të sigurt pagese me kartë nga WhatsApp Concierge +39 351 912 7047."
    }
  },
  "sr": {
    "philipps-nye-new-year-70": {
      "title": "Noćni ulaz · Ulaz u klub posle ponoći (od 00:30) (1 piće)",
      "description": "00:30 - 05:00 · 1 piće · 25+ · Via Daniele Manin 21 (Milano). Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Ponoćna zdravica · Ponoćna zdravica i klub (od 23:30) (Čaša šampanjca + 1 piće)",
      "description": "23:30 - 05:00 · Čaša šampanjca + 1 piće · 25+ · The Plein Hotel (Milano). Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Poslužena svečana večera · Svečana večera u restoranu (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa menija; molimo dođite tačno u 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Gran Gala Silver · Gala večera + Klub sto + Moët & Chandon (za 2 gosta)",
      "description": "20:00 / 20:45 - 05:00 · Gala večera + Klub sto + 1 Moët & Chandon (za 2 gosta). Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa menija; molimo dođite tačno u 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Gran Gala Gold · Gala večera + Klub sto + Dom Pérignon (za 2 gosta)",
      "description": "20:00 / 20:45 - 05:00 · Gala večera + Klub sto + 1 Dom Pérignon (za 2 gosta). Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa menija; molimo dođite tačno u 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Gran Gala Platinum · Gala večera + Klub sto + Magnum Dom Pérignon (za 2 gosta)",
      "description": "20:00 / 20:45 - 05:00 · Gala večera + Klub sto + 1 Magnum Dom Pérignon (za 2 gosta). Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa menija; molimo dođite tačno u 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP klupski sto Basic · Rezervisan VIP sto u klubu (maks. 4 gosta · 00:30)",
      "description": "00:30 - 05:00 · Basic (maks. 4 gosta) · 100% à la carte (400 €+). Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP klupski sto Premium · Rezervisan VIP sto u klubu (maks. 4 gosta · 00:30)",
      "description": "00:30 - 05:00 · Premium (maks. 4 gosta) · 100% à la carte (400 €+). Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP klupski sto Classic · Rezervisan VIP sto u klubu (maks. 8 gostiju · 00:30)",
      "description": "00:30 - 05:00 · Classic (maks. 8 gostiju) · 100% à la carte (400 €+). Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP klupski sto Deluxe · Rezervisan VIP sto u klubu (maks. 8 gostiju · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (maks. 8 gostiju) · 100% à la carte (400 €+). Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP bina · Rezervisan VIP sto u klubu (maks. 4 gosta · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (maks. 4 gosta) · 100% à la carte. Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP bina · Rezervisan VIP sto u klubu (maks. 8 gostiju · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (maks. 8 gostiju) · 100% à la carte. Rezervacija se potvrđuje isključivo nakon celokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za plaćanje karticom preko WhatsApp Concierge tima +39 351 912 7047."
    }
  },
  "bs": {
    "philipps-nye-new-year-70": {
      "title": "Noćni ulaz · Ulaz u klub poslije ponoći (od 00:30) (1 piće)",
      "description": "00:30 - 05:00 · 1 piće · 25+ · Via Daniele Manin 21 (Milano). Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Ponoćna zdravica · Ponoćna zdravica i klub (od 23:30) (Čaša šampanjca + 1 piće)",
      "description": "23:30 - 05:00 · Čaša šampanjca + 1 piće · 25+ · The Plein Hotel (Milano). Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Poslužena svečana večera · Svečana večera u restoranu (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa jelovnika; molimo dođite tačno u 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Gran Gala Silver · Gala večera + Klub sto + Moët & Chandon (za 2 gosta)",
      "description": "20:00 / 20:45 - 05:00 · Gala večera + Klub sto + 1 Moët & Chandon (za 2 gosta). Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa jelovnika; molimo dođite tačno u 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Gran Gala Gold · Gala večera + Klub sto + Dom Pérignon (za 2 gosta)",
      "description": "20:00 / 20:45 - 05:00 · Gala večera + Klub sto + 1 Dom Pérignon (za 2 gosta). Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa jelovnika; molimo dođite tačno u 20:00 / 20:45."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Gran Gala Platinum · Gala večera + Klub sto + Magnum Dom Pérignon (za 2 gosta)",
      "description": "20:00 / 20:45 - 05:00 · Gala večera + Klub sto + 1 Magnum Dom Pérignon (za 2 gosta). Tačnost za večeru: u slučaju kašnjenja kuhinja ne može garantovati sva jela sa jelovnika; molimo dođite tačno u 20:00 / 20:45."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "VIP klupski sto Basic · Rezervisan VIP sto u klubu (maks. 4 gosta · 00:30)",
      "description": "00:30 - 05:00 · Basic (maks. 4 gosta) · 100% à la carte (400 €+). Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "VIP klupski sto Premium · Rezervisan VIP sto u klubu (maks. 4 gosta · 00:30)",
      "description": "00:30 - 05:00 · Premium (maks. 4 gosta) · 100% à la carte (400 €+). Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "VIP klupski sto Classic · Rezervisan VIP sto u klubu (maks. 8 gostiju · 00:30)",
      "description": "00:30 - 05:00 · Classic (maks. 8 gostiju) · 100% à la carte (400 €+). Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "VIP klupski sto Deluxe · Rezervisan VIP sto u klubu (maks. 8 gostiju · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (maks. 8 gostiju) · 100% à la carte (400 €+). Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "VIP bina · Rezervisan VIP sto u klubu (maks. 4 gosta · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (maks. 4 gosta) · 100% à la carte. Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "VIP bina · Rezervisan VIP sto u klubu (maks. 8 gostiju · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (maks. 8 gostiju) · 100% à la carte. Rezervacija se potvrđuje isključivo nakon cjelokupne uplate putem sigurne online naplate na nightlifemilan.com (+20% Concierge usluga i Transaction Fees, uz Klarna, Scalapay, Affirm i Clearpay) ili putem sigurnog linka za kartično plaćanje preko WhatsApp Concierge tima +39 351 912 7047."
    }
  },
  "mk": {
    "philipps-nye-new-year-70": {
      "title": "Ноќен влез · Влез во клуб по полноќ (од 00:30) (1 пијалак)",
      "description": "00:30 - 05:00 · 1 пијалак · 25+ · Via Daniele Manin 21 (Милано). Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-brindisi-100": {
      "title": "Полноќна наздравица · Полноќна наздравица и клуб (од 23:30) (Чаша шампањ + 1 пијалак)",
      "description": "23:30 - 05:00 · Чаша шампањ + 1 пијалак · 25+ · The Plein Hotel (Милано). Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-dinner-placee-350": {
      "title": "Свечена сервирана вечера · Свечена вечера во ресторан (20:00 / 20:45)",
      "description": "20:00 Welcome Flûte Dom Pérignon Vintage 2018 · 20:45 Gala Menu (Chefs Eduardo Moles & Alberto Perelli) · 21:30 The Philipp's Show. Точност за вечерата: во случај на доцнење кујната не може да ги гарантира сите јадења од менито; ве молиме пристигнете во 20:00 / 20:45 часот."
    },
    "philipps-nye-grand-gala-silver-1000": {
      "title": "Гран Гала Silver · Гала вечера + Клуб маса + Moët & Chandon (за 2 гости)",
      "description": "20:00 / 20:45 - 05:00 · Гала вечера + Клуб маса + 1 Moët & Chandon (за 2 гости). Точност за вечерата: во случај на доцнење кујната не може да ги гарантира сите јадења од менито; ве молиме пристигнете во 20:00 / 20:45 часот."
    },
    "philipps-nye-grand-gala-gold-1500": {
      "title": "Гран Гала Gold · Гала вечера + Клуб маса + Dom Pérignon (за 2 гости)",
      "description": "20:00 / 20:45 - 05:00 · Гала вечера + Клуб маса + 1 Dom Pérignon (за 2 гости). Точност за вечерата: во случај на доцнење кујната не може да ги гарантира сите јадења од менито; ве молиме пристигнете во 20:00 / 20:45 часот."
    },
    "philipps-nye-grand-gala-platinum-2500": {
      "title": "Гран Гала Platinum · Гала вечера + Клуб маса + Magnum Dom Pérignon (за 2 гости)",
      "description": "20:00 / 20:45 - 05:00 · Гала вечера + Клуб маса + 1 Magnum Dom Pérignon (за 2 гости). Точност за вечерата: во случај на доцнење кујната не може да ги гарантира сите јадења од менито; ве молиме пристигнете во 20:00 / 20:45 часот."
    },
    "philipps-nye-table-basic-4p-1000": {
      "title": "ВИП клупска маса Basic · Резервирана VIP маса во клуб (макс. 4 гости · 00:30)",
      "description": "00:30 - 05:00 · Basic (макс. 4 гости) · 100% à la carte (400 €+). Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-premium-4p-1500": {
      "title": "ВИП клупска маса Premium · Резервирана VIP маса во клуб (макс. 4 гости · 00:30)",
      "description": "00:30 - 05:00 · Premium (макс. 4 гости) · 100% à la carte (400 €+). Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-classic-8p-2000": {
      "title": "ВИП клупска маса Classic · Резервирана VIP маса во клуб (макс. 8 гости · 00:30)",
      "description": "00:30 - 05:00 · Classic (макс. 8 гости) · 100% à la carte (400 €+). Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-deluxe-8p-3000": {
      "title": "ВИП клупска маса Deluxe · Резервирана VIP маса во клуб (макс. 8 гости · 00:30)",
      "description": "00:30 - 05:00 · Deluxe (макс. 8 гости) · 100% à la carte (400 €+). Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-4p-5000": {
      "title": "ВИП бина · Резервирана VIP маса во клуб (макс. 4 гости · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (макс. 4 гости) · 100% à la carte. Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047."
    },
    "philipps-nye-table-vip-stage-8p-10000": {
      "title": "ВИП бина · Резервирана VIP маса во клуб (макс. 8 гости · 00:30)",
      "description": "00:30 - 05:00 · VIP Stage DJ Console (макс. 8 гости) · 100% à la carte. Резервацијата се потврдува исклучиво по целосна уплата преку безбедната онлајн наплата на nightlifemilan.com (+20% Консиерж услуга и Transaction Fees, со Klarna, Scalapay, Affirm и Clearpay) или преку безбеден линк за плаќање со картичка од WhatsApp Concierge +39 351 912 7047."
    }
  }
};

export function getPhilippsNyeContent(locale: string): CapodannoLocalizedEventContent {
  const key = (locale in PHILIPPS_NYE_35 ? locale : 'en') as LocaleCode;
  return PHILIPPS_NYE_35[key];
}

export function getPhilippsSkuLocalized35(
  skuId: string,
  locale: string,
): { title: string; description: string } | null {
  const key = (locale in PHILIPPS_SKUS_35 ? locale : 'en') as LocaleCode;
  return PHILIPPS_SKUS_35[key]?.[skuId] || null;
}
