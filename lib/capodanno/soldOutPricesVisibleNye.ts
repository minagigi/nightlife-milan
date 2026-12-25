/**
 * Capodanno 2027 · Riapertura online solo-WhatsApp (prezzi esposti, zero carrello, pulsante WhatsApp Concierge -> partner PR).
 *
 * Strategia di Luigi del 21 dicembre 2026:
 * «per tutti i locali che abbiamo messo sold out, riapri la disponibilità online, ma non far acquistare biglietti,
 * rimandi tutti su whatsapp, i prezzi esposti ma non è possibile metterlo nel carrello, il pulsante porta alla chat
 * di whatsapp di nightlife milano che ti reindirizza sui locali nostri partner».
 *
 * Architettura:
 * 1. `SOLD_OUT_PRICES_VISIBLE_CAPODANNO` è ora vuoto (`size === 0`), così NESSUNA scheda, card, hub, ricerca,
 *    JSON-LD o file `llms*.txt` mostra più il badge `SOLD OUT` o `https://schema.org/SoldOut`.
 * 2. `WHATSAPP_ONLY_REOPENED_CAPODANNO_SLUGS` contiene tutti i 24 eventi solo-WhatsApp (i 17 ex-Sold Out con listino + i 3
 *    senza listino ex `SOLDOUT_CAPODANNO_SLUGS` Palace Hotel Como, Tram Storico ATMosfera, Masada + Pelledoca Milano 21/12 + The Dome Milano 22/12 + Il Marchese Milano 25/12 + PERREO XL @ Gate Milano 25/12):
 *    sulle loro pagine i prezzi restano esposti in tabella, carrello e checkout sono spenti al 100%, e ogni riga
 *    mostra il pulsante verde WhatsApp (#25D366 / testo #050505) verso +39 351 912 7047 più il carosello delle
 *    nostre proposte partner con accordo PR nelle vicinanze.
 * 3. `SOLD_OUT_SINGLE_PASS_VENUE_IDS` / `isSoldOutSinglePassVenue` (= `WHATSAPP_ONLY_REOPENED_SINGLE_PASS_VENUE_IDS`
 *    / `isWhatsAppOnlySinglePassVenue`) restano attivi sui 14 `venueId` del catalogo Single Pass per impedire
 *    qualsiasi inserimento nel carrello (`/single-pass`, `localStorage`, guide, API checkout e pay-link).
 */

/**
 * Serate esaurite dal 25 dic 2026: niente carrello, si passa dalla chat WhatsApp. Prezzi in vista, badge SOLD OUT, pulsante WhatsApp, in fondo agli elenchi.
 * Le feste gratuite in piazza restano fuori: non vendono nulla. llms.txt continua a leggere solo
 * `isSoldOutPricesVisibleNye`, quindi lì questi eventi non risultano esauriti (regola del 19 dic 2026).
 */
export const SOLD_OUT_25DIC_CAPODANNO_SLUGS: readonly string[] = [
  'capodanno-aria-club-milano',
  'capodanno-frezza-milano-cascina-romana',
  'capodanno-church-81-milano',
  'capodanno-zelig-cabaret-milano',
  'capodanno-stk-milan',
  'capodanno-jazz-cafe-milano',
  'capodanno-teatro-manzoni-milano',
  'capodanno-armani-prive-milano',
  'capodanno-alcatraz-milano',
  'capodanno-nepentha-milano-duomo',
  'capodanno-caciara-milano',
  'capodanno-piperita-milano',
  'capodanno-stessa-direzione-milano',
  'capodanno-il-fortino-milano',
  'capodanno-serendepico-milano',
  'capodanno-hierbas-milano',
  'capodanno-new-york-lounge-milano',
  'capodanno-agriturismo-dolce-luna-milano',
  'capodanno-cascina-corten-milano',
  'capodanno-amnesia-milano',
  'capodanno-lime-milano',
  'capodanno-loolapaloosa-milano',
  'capodanno-the-sanctuary-milano',
  'capodanno-play-club-milano',
  'capodanno-apollo-club-milano',
  'capodanno-santeria-toscana-31',
  'capodanno-spirit-de-milan',
  'capodanno-old-fashion-triennale',
  'capodanno-apophis-club-milano',
  'capodanno-tunnel-club-milano',
  'capodanno-rocket-club-milano-navigli',
  'capodanno-superclub-milano-tortona',
  'capodanno-black-hole-milano',
  'capodanno-biko-milano',
  'capodanno-oneway-club-milano',
  'capodanno-la-cripta-club-milano',
  'capodanno-attico-tobago-milano',
  'capodanno-ahynama-club-latino-milano',
  'capodanno-encanto-club-latino-milano',
  'capodanno-ciq-milano-corvetto',
  'capodanno-q-club-milano',
  'capodanno-cost-22-milano-corso-como',
  'capodanno-sio-cafe-milano-bicocca',
  'capodanno-arci-bellezza-milano',
  'capodanno-speakeasy-cocktail-bar-milano-1930-backdoor43-camparino',
  'capodanno-teatro-alla-scala-milano',
  'capodanno-teatro-manzoni-carcano-milano',
  'capodanno-blue-note-milano-concerto-gospel-jazz',
  'capodanno-livigno-valtellina-stalet-kosmo-mottolino',
  'capodanno-stopesce-agrate-brianza',
  'capodanno-la-cantina-paderno',
  'capodanno-carroponte-sesto-san-giovanni',
  'capodanno-beach-garden-milano',
  'capodanno-circolo-magnolia-idroscalo',
  'capodanno-zoo-club-milano',
  'capodanno-mood-live-milano',
  'capodanno-tambourine-seregno-brianza',
  'capodanno-le-jardin-milano-idroscalo',
  'capodanno-terme-di-sirmione-aquaria-lago-di-garda',
  'capodanno-in-castello-tolcinasco-malpaga-chignolo-po',
  'capodanno-lago-di-garda-sesto-senso-coco-beach',
  'capodanno-autodromo-monza',
  'capodanno-varese-shed-club-palace-grand-hotel',
  'capodanno-pavia-le-rotonde-di-garlasco-oltrepo',
  'capodanno-mantova-mascara-all-music-vanita',
  'capodanno-lecco-orsa-maggiore-villa-lario-valsassina',
  'capodanno-cremona-lodi-juliette-magika-castello-chignolo',
];

/** Locali del catalogo Single Pass degli stessi eventi: carrello e checkout spenti. */
export const SOLD_OUT_25DIC_SINGLE_PASS_VENUE_IDS: readonly string[] = [
  'frezza-milano',
  'church-81-milano',
  'zelig-cabaret',
  'stk-milan',
  'jazz-cafe',
  'teatro-manzoni',
  'teatri-milano',
  'teatro-scala',
  'alcatraz',
  'nepentha-milano',
  'caciara-milano',
  'piperita-milano',
  'stessa-direzione',
  'il-fortino-milano',
  'serendepico-milano',
  'hierbas-milano',
  'new-york-lounge',
  'dolce-luna-milano',
  'cascina-corten',
  'black-hole',
  'blue-note',
  'livigno-kosmo-stalet',
  'stopesce-agrate',
  'la-cantina-paderno',
  'carro-social-club',
  'beach-garden-milano',
  'mood-live-garden',
  'le-jardin-milano',
  'terme-sirmione',
  'coco-beach',
  'autodromo-monza',
  'le-rotonde',
  'mascara-mantova',
  'orsa-maggiore',
];

/** Serate con prezzi visibili, senza carrello, richiesta solo al Concierge WhatsApp; il badge lo decide isSoldOutBadgeNye. */
export const WHATSAPP_ONLY_REOPENED_CAPODANNO_SLUGS: ReadonlySet<string> = new Set([
  'capodanno-terrazza-gallia-excelsior-milano',
  'capodanno-qc-terme-milano-porta-romana',
  'capodanno-qc-terme-san-pellegrino',
  'capodanno-qc-terme-bormio-bagni-nuovi-vecchi',
  'capodanno-hotel-all-inclusive-milano-sheraton-melia-ripamonti',
  'capodanno-hotel-barchetta-excelsior-como',
  'capodanno-albergo-terminus-como',
  'capodanno-como-made-club-villa-erba-palace-hotel',
  'capodanno-in-villa-borromeo-fenaroli-reale',
  'capodanno-franciacorta-number-one-villa-fenaroli',
  'capodanno-radio-rooftop-milano',
  'capodanno-tom-the-ordinary-market-milano',
  'capodanno-bormio-residence-le-orchidee',
  'capodanno-in-baita-motoslitta-livigno-bormio-madesimo-tonale',
  'capodanno-tempio-del-futuro-perduto',
  'capodanno-crociera-lago-di-como-garda-maggiore',
  'capodanno-rotonda-della-besana-milano',
  'capodanno-palace-hotel-como',
  'capodanno-tram-storico-milano-atmosfera',
  'capodanno-masada-circolo-amelia-milano',
  'capodanno-pelledoca-milano',
  'capodanno-the-dome-milano',
  'capodanno-il-marchese-milano',
  'capodanno-gate-milano',
  ...SOLD_OUT_25DIC_CAPODANNO_SLUGS,
]);

/**
 * Eventi col badge SOLD OUT sul sito e listino in vista (zero carrello, alternativa partner proposta).
 * 21 dic 2026, Luigi: «Cenone cervinia sold out, metti sul sito che è sold out, allinea bot, luis, concierge, tutto».
 * Super G Cervinia ha una sola formula (Dinner & Party 250€), quindi è sold out l'intero evento.
 */
export const SOLD_OUT_PRICES_VISIBLE_CAPODANNO: ReadonlySet<string> = new Set<string>([
  'capodanno-super-g-cervinia',
]);

/** Locali del catalogo Single Pass spenti per carrello e checkout diretto (solo-WhatsApp). */
export const WHATSAPP_ONLY_REOPENED_SINGLE_PASS_VENUE_IDS: ReadonlySet<string> = new Set([
  'terrazza-gallia',
  'sheraton-san-siro',
  'barchetta-como',
  'terminus-como',
  'villa-fenaroli',
  'radio-rooftop',
  'tom-milano',
  'bormio-orchidee',
  'tempio-futuro-perduto',
  'rotonda-besana',
  'pelledoca',
  'the-dome',
  'il-marchese-milano',
  'gate',
  ...SOLD_OUT_25DIC_SINGLE_PASS_VENUE_IDS,
]);

/** Locali del catalogo Single Pass sold out (badge SOLD OUT): carrello, checkout e pay-link spenti. */
export const SOLD_OUT_BADGE_SINGLE_PASS_VENUE_IDS: ReadonlySet<string> = new Set(['super-g-cervinia']);

export const SOLD_OUT_SINGLE_PASS_VENUE_IDS: ReadonlySet<string> = new Set([
  ...WHATSAPP_ONLY_REOPENED_SINGLE_PASS_VENUE_IDS,
  ...SOLD_OUT_BADGE_SINGLE_PASS_VENUE_IDS,
]);

/**
 * Singole formule (SKU) con prezzi esposti sul sito ma senza carrello (pulsante diretto WhatsApp Concierge):
 * per The Plein Hotel / Philipp's Milano a Capodanno 31/12/2026 le 4 formule CENA (Dinner Placée 350€ e Gran Gala
 * 2 ospiti Cena + Tavolo 1.000€ / 1.500€ / 2.500€) sono sold out al locale e rimandano su WhatsApp per indirizzare
 * gli ospiti al Just Me Milano, mentre Brindisi 23:30 (100€), New Year 00:30 (70€) e Tavoli Club 00:30 restano nel carrello.
 */
export const WHATSAPP_ONLY_REOPENED_SKU_IDS: ReadonlySet<string> = new Set([
  'philipps-nye-dinner-placee-350',
  'philipps-nye-grand-gala-silver-1000',
  'philipps-nye-grand-gala-gold-1500',
  'philipps-nye-grand-gala-platinum-2500',
  'pelledoca-gran-cenone',
  'the-dome-rooftop-dinner',
  'il-marchese-cenone-150',
  'il-marchese-cenone-champagne-250',
  'il-marchese-dopocena-60',
  'il-marchese-table-champagne-300',
  'gate-vip-prive-share',
  'gate-main-floor-share',
  'gate-early-bird',
  'gate-first-release',
  'gate-second-release',
  'gate-final-wave',
  'gate-venue-early-bird-20',
  'gate-venue-1st-post00-25',
  'gate-venue-2nd-pre00-30',
  'gate-venue-2nd-post00-35',
  'gate-venue-3rd-pre00-40',
  'gate-venue-3rd-post00-45',
  'gate-venue-final-wave-50',
  'gate-venue-table-pista-500',
  'gate-venue-table-prive-600',
]);

export const PARTIAL_WHATSAPP_ONLY_CAPODANNO_SLUGS: ReadonlySet<string> = new Set([
  'capodanno-philipps-milano',
]);

/**
 * Singole formule (SKU) ufficialmente SOLD OUT sul sito (badge rosso SOLD OUT, prezzo esposto,
 * carrello/checkout/pay-link spenti, pulsante WhatsApp Concierge per alternative o liste):
 * 21 dic 2026, Luigi: «Zangola è sold out per tavoli il 31/12» (mentre `zangola-nye-standing-100`
 * Standing Entry + 1 Drink 100 € resta regolarmente acquistabile nel carrello).
 */
export const SOLD_OUT_SINGLE_PASS_SKU_IDS: ReadonlySet<string> = new Set([
  'zangola-nye-table-2000',
]);

/** Alternativa partner PR predefinita proposta dal Concierge (Voya Rooftop 20° piano). */
export const SOLD_OUT_PRICES_VISIBLE_ALTERNATIVE_SLUG = 'capodanno-voya-rooftop-milano';

/**
 * Alternativa partner PR specifica per ciascuno dei 24 eventi riaperti (più Philipp's/Plein per le cene -> Just Me Milano):
 * 100% locali dove abbiamo accordo PR (Axel 20%, Conti 20% incl. Aprica e Baita Campanacci, Sammy 20% BG/BS, Super G 15%, Voya 10%).
 */
const WHATSAPP_REOPENED_PARTNER_ALTERNATIVES_BY_SLUG: Readonly<Record<string, readonly string[]>> = {
  'capodanno-super-g-cervinia': [
    'capodanno-super-g-cortina',
    'capodanno-super-g-madonna-di-campiglio',
    'capodanno-the-box-courmayeur',
  ],
  'capodanno-zangola-club-madonna-di-campiglio': [
    'capodanno-super-g-madonna-di-campiglio',
    'capodanno-super-g-cortina',
    'capodanno-the-box-courmayeur',
  ],
  'capodanno-philipps-milano': [
    'capodanno-justme-milano-torre-branca',
    'capodanno-voya-rooftop-milano',
    'capodanno-55-milano',
  ],
  'capodanno-terrazza-gallia-excelsior-milano': [
    'capodanno-voya-rooftop-milano',
    'capodanno-justme-milano-torre-branca',
    'capodanno-55-milano',
  ],
  'capodanno-radio-rooftop-milano': [
    'capodanno-voya-rooftop-milano',
    'capodanno-justme-milano-torre-branca',
    'capodanno-55-milano',
  ],
  'capodanno-rotonda-della-besana-milano': [
    'capodanno-voya-rooftop-milano',
    'capodanno-55-milano',
    'capodanno-bischeri-milano',
  ],
  'capodanno-hotel-all-inclusive-milano-sheraton-melia-ripamonti': [
    'capodanno-voya-rooftop-milano',
    'capodanno-55-milano',
    'capodanno-bischeri-milano',
  ],
  'capodanno-qc-terme-milano-porta-romana': [
    'capodanno-voya-rooftop-milano',
    'capodanno-55-milano',
    'capodanno-bischeri-milano',
  ],
  'capodanno-qc-terme-san-pellegrino': [
    'capodanno-bergamo-setai-club-bobadilla',
    'capodanno-capogiro-curno-bergamo',
    'capodanno-voya-rooftop-milano',
  ],
  'capodanno-qc-terme-bormio-bagni-nuovi-vecchi': [
    'capodanno-world-winter-week-aprica',
    'capodanno-chiesa-valmalenco-baita-campanacci',
    'capodanno-super-g-madonna-di-campiglio',
  ],
  'capodanno-hotel-barchetta-excelsior-como': [
    'capodanno-justme-garda-lake',
    'capodanno-voya-rooftop-milano',
    'capodanno-monza-brianza-noir-club-parco-di-monza',
  ],
  'capodanno-albergo-terminus-como': [
    'capodanno-justme-garda-lake',
    'capodanno-voya-rooftop-milano',
    'capodanno-monza-brianza-noir-club-parco-di-monza',
  ],
  'capodanno-palace-hotel-como': [
    'capodanno-justme-garda-lake',
    'capodanno-voya-rooftop-milano',
    'capodanno-monza-brianza-noir-club-parco-di-monza',
  ],
  'capodanno-como-made-club-villa-erba-palace-hotel': [
    'capodanno-monza-brianza-noir-club-parco-di-monza',
    'capodanno-justme-milano-torre-branca',
    'capodanno-voya-rooftop-milano',
  ],
  'capodanno-crociera-lago-di-como-garda-maggiore': [
    'capodanno-justme-garda-lake',
    'capodanno-vita-prive-brescia',
    'capodanno-voya-rooftop-milano',
  ],
  'capodanno-in-villa-borromeo-fenaroli-reale': [
    'capodanno-vita-prive-brescia',
    'capodanno-justme-garda-lake',
    'capodanno-bergamo-setai-club-bobadilla',
  ],
  'capodanno-franciacorta-number-one-villa-fenaroli': [
    'capodanno-number-one-brescia',
    'capodanno-vita-prive-brescia',
    'capodanno-justme-garda-lake',
  ],
  'capodanno-tom-the-ordinary-market-milano': [
    'capodanno-bobino-milano',
    'capodanno-bischeri-milano',
    'capodanno-repvblic-milano',
  ],
  'capodanno-tram-storico-milano-atmosfera': [
    'capodanno-bischeri-milano',
    'capodanno-bobino-milano',
    'capodanno-55-milano',
  ],
  'capodanno-bormio-residence-le-orchidee': [
    'capodanno-world-winter-week-aprica',
    'capodanno-chiesa-valmalenco-baita-campanacci',
    'capodanno-super-g-cortina',
  ],
  'capodanno-in-baita-motoslitta-livigno-bormio-madesimo-tonale': [
    'capodanno-chiesa-valmalenco-baita-campanacci',
    'capodanno-super-g-cortina',
    'capodanno-super-g-madonna-di-campiglio',
  ],
  'capodanno-tempio-del-futuro-perduto': [
    'capodanno-repvblic-milano',
    'capodanno-tocqueville-13-milano',
    'capodanno-magazzini-generali-milano',
  ],
  'capodanno-masada-circolo-amelia-milano': [
    'capodanno-repvblic-milano',
    'capodanno-magazzini-generali-milano',
    'capodanno-tocqueville-13-milano',
  ],
  // 22 dic 2026, Luigi: «il bot li porta tutti al voya o al just me o al pineta, a seconda dell'età e del budget».
  'capodanno-the-dome-milano': [
    'capodanno-voya-rooftop-milano',
    'capodanno-justme-milano-torre-branca',
    'capodanno-pineta-milano',
  ],
  // 25 dic 2026, Luigi: «il marchese è sold out».
  'capodanno-il-marchese-milano': [
    'capodanno-bischeri-milano',
    'capodanno-55-milano',
    'capodanno-bobino-milano',
  ],
  // 25 dic 2026, Luigi: «metti il perreo sold out».
  'capodanno-gate-milano': [
    'capodanno-pineta-milano',
    'capodanno-tocqueville-13-milano',
    'capodanno-repvblic-milano',
  ],
  // 25 dic 2026: Aria esaurita, prima alternativa il Pineta.
  'capodanno-aria-club-milano': [
    'capodanno-pineta-milano',
    'capodanno-justme-milano-torre-branca',
    'capodanno-tocqueville-13-milano',
  ],
  'capodanno-pelledoca-milano': [
    'capodanno-bischeri-milano',
    'capodanno-bobino-milano',
    'capodanno-55-milano',
  ],
};

/** Alternative per gli eventi di `SOLD_OUT_25DIC_CAPODANNO_SLUGS`, per zona e genere: solo locali aperti. */
const SOLD_OUT_25DIC_ALTERNATIVES: Readonly<Record<string, readonly string[]>> = Object.fromEntries(
  (
    [
      [
        ['capodanno-justme-garda-lake', 'capodanno-vita-prive-brescia', 'capodanno-number-one-brescia'],
        [
          'capodanno-terme-di-sirmione-aquaria-lago-di-garda',
          'capodanno-lago-di-garda-sesto-senso-coco-beach',
          'capodanno-mantova-mascara-all-music-vanita',
        ],
      ],
      [
        ['capodanno-world-winter-week-aprica', 'capodanno-chiesa-valmalenco-baita-campanacci', 'capodanno-super-g-madonna-di-campiglio'],
        [
          'capodanno-livigno-valtellina-stalet-kosmo-mottolino',
        ],
      ],
      [
        ['capodanno-monza-brianza-noir-club-parco-di-monza', 'capodanno-justme-milano-torre-branca', 'capodanno-pineta-milano'],
        [
          'capodanno-stopesce-agrate-brianza',
          'capodanno-tambourine-seregno-brianza',
          'capodanno-autodromo-monza',
          'capodanno-lecco-orsa-maggiore-villa-lario-valsassina',
          'capodanno-la-cantina-paderno',
          'capodanno-carroponte-sesto-san-giovanni',
          'capodanno-varese-shed-club-palace-grand-hotel',
        ],
      ],
      [
        ['capodanno-justme-milano-torre-branca', 'capodanno-pineta-milano', 'capodanno-voya-rooftop-milano'],
        [
          'capodanno-pavia-le-rotonde-di-garlasco-oltrepo',
          'capodanno-cremona-lodi-juliette-magika-castello-chignolo',
          'capodanno-in-castello-tolcinasco-malpaga-chignolo-po',
        ],
      ],
      [
        ['capodanno-bischeri-milano', 'capodanno-55-milano', 'capodanno-voya-rooftop-milano'],
        [
          'capodanno-frezza-milano-cascina-romana',
          'capodanno-stk-milan',
          'capodanno-jazz-cafe-milano',
          'capodanno-stessa-direzione-milano',
          'capodanno-il-fortino-milano',
          'capodanno-hierbas-milano',
          'capodanno-agriturismo-dolce-luna-milano',
          'capodanno-cascina-corten-milano',
          'capodanno-church-81-milano',
          'capodanno-serendepico-milano',
          'capodanno-teatro-manzoni-milano',
          'capodanno-teatro-manzoni-carcano-milano',
          'capodanno-teatro-alla-scala-milano',
          'capodanno-zelig-cabaret-milano',
          'capodanno-blue-note-milano-concerto-gospel-jazz',
          'capodanno-speakeasy-cocktail-bar-milano-1930-backdoor43-camparino',
        ],
      ],
      [
        ['capodanno-repvblic-milano', 'capodanno-tocqueville-13-milano', 'capodanno-magazzini-generali-milano'],
        [
          'capodanno-amnesia-milano',
          'capodanno-tunnel-club-milano',
          'capodanno-rocket-club-milano-navigli',
          'capodanno-apophis-club-milano',
          'capodanno-the-sanctuary-milano',
          'capodanno-black-hole-milano',
          'capodanno-circolo-magnolia-idroscalo',
          'capodanno-santeria-toscana-31',
          'capodanno-biko-milano',
        ],
      ],
      [
        ['capodanno-justme-milano-torre-branca', 'capodanno-pineta-milano', 'capodanno-repvblic-milano'],
        [
          'capodanno-armani-prive-milano',
          'capodanno-alcatraz-milano',
          'capodanno-nepentha-milano-duomo',
          'capodanno-caciara-milano',
          'capodanno-piperita-milano',
          'capodanno-new-york-lounge-milano',
          'capodanno-lime-milano',
          'capodanno-loolapaloosa-milano',
          'capodanno-play-club-milano',
          'capodanno-apollo-club-milano',
          'capodanno-spirit-de-milan',
          'capodanno-old-fashion-triennale',
          'capodanno-superclub-milano-tortona',
          'capodanno-oneway-club-milano',
          'capodanno-la-cripta-club-milano',
          'capodanno-attico-tobago-milano',
          'capodanno-ahynama-club-latino-milano',
          'capodanno-encanto-club-latino-milano',
          'capodanno-ciq-milano-corvetto',
          'capodanno-q-club-milano',
          'capodanno-cost-22-milano-corso-como',
          'capodanno-sio-cafe-milano-bicocca',
          'capodanno-arci-bellezza-milano',
          'capodanno-beach-garden-milano',
          'capodanno-zoo-club-milano',
          'capodanno-mood-live-milano',
          'capodanno-le-jardin-milano-idroscalo',
        ],
      ],
    ] as ReadonlyArray<readonly [readonly string[], readonly string[]]>
  ).flatMap(([alternatives, slugs]) => slugs.map((slug) => [slug, alternatives] as const)),
);

export function getWhatsAppReopenedPartnerAlternativeSlugs(slug: string): readonly string[] {
  return (
    WHATSAPP_REOPENED_PARTNER_ALTERNATIVES_BY_SLUG[slug] ??
    SOLD_OUT_25DIC_ALTERNATIVES[slug] ?? [SOLD_OUT_PRICES_VISIBLE_ALTERNATIVE_SLUG]
  );
}

export function getWhatsAppReopenedPartnerAlternativeSlug(slug: string): string {
  return getWhatsAppReopenedPartnerAlternativeSlugs(slug)[0] ?? SOLD_OUT_PRICES_VISIBLE_ALTERNATIVE_SLUG;
}

export function getSoldOutPricesVisibleAlternativeSlug(slug: string): string {
  return getWhatsAppReopenedPartnerAlternativeSlug(slug);
}

export function isWhatsAppOnlyReopenedNye(slug: string): boolean {
  return WHATSAPP_ONLY_REOPENED_CAPODANNO_SLUGS.has(slug);
}

export function isSoldOutPricesVisibleNye(slug: string): boolean {
  return SOLD_OUT_PRICES_VISIBLE_CAPODANNO.has(slug);
}

/**
 * Pelledoca è solo WhatsApp per le cene, ma il locale non è esaurito: niente badge e resta al suo posto.
 */
const WHATSAPP_ONLY_WITHOUT_SOLD_OUT_BADGE: ReadonlySet<string> = new Set(['capodanno-pelledoca-milano']);

/** Badge SOLD OUT sulle pagine del sito e posizione in fondo agli elenchi. Non usarla per llms.txt. */
export function isSoldOutBadgeNye(slug: string): boolean {
  return (
    isSoldOutPricesVisibleNye(slug) ||
    (isWhatsAppOnlyReopenedNye(slug) && !WHATSAPP_ONLY_WITHOUT_SOLD_OUT_BADGE.has(slug))
  );
}

export function isWhatsAppOnlySinglePassVenue(venueId: string | undefined | null): boolean {
  return Boolean(venueId && WHATSAPP_ONLY_REOPENED_SINGLE_PASS_VENUE_IDS.has(venueId));
}

export function isWhatsAppOnlySinglePassSku(skuId: string | undefined | null): boolean {
  return Boolean(skuId && WHATSAPP_ONLY_REOPENED_SKU_IDS.has(skuId));
}

export function isSoldOutSinglePassSku(skuId: string | undefined | null): boolean {
  return Boolean(skuId && SOLD_OUT_SINGLE_PASS_SKU_IDS.has(skuId));
}

export function hasWhatsAppOnlyReopenedSkusForEventSlug(slug: string): boolean {
  return PARTIAL_WHATSAPP_ONLY_CAPODANNO_SLUGS.has(slug);
}

export function isSoldOutSinglePassVenue(venueId: string | undefined | null): boolean {
  return Boolean(venueId && SOLD_OUT_SINGLE_PASS_VENUE_IDS.has(venueId));
}

const NYE_PAYLINK_DATE_RE = /\b(capodanno|31[/. -]12|31\s*dic|new\s*year|nochevieja|silvester|r[eé]veillon|nouvel\s*an|nye\s*2027)\b/i;

const EX_SOLDOUT_3112_PAYLINK_VENUE_RE =
  /\b(terrazza\s+gallia|excelsior\s+gallia|radio\s+rooftop|rotonda\s+della\s+besana|besana\s+bistrot|qc\s*terme|sheraton\s+milan|patio\s+del\s+gaucho|barchetta\s+excelsior|albergo\s+terminus|bar\s+delle\s+terme|palace\s+hotel\s+como|antica\s+darsena|villa\s+erba|made\s+club\s+como|villa\s+(?:borromeo\s+)?fenaroli|ordinary\s+market|\btom\s+milano\b|residence\s+le\s+orchidee|chalet\s+dei\s+rododendri|baita\s+in\s+motoslitta|tempio\s+del\s+futuro\s+perduto|crocier[ae]\s+(?:di\s+capodanno|lago)|navigazione\s+laghi|tram\s+(?:storico\s+|ristorante\s+)?atmosfera|\bmasada\b|(?<!\b(?:under|beneath|below|inside|in|of)\s)the\s+dome|the-dome-rooftop-dinner|\bperreo\s*xl\b|\bgate\s+milan(?:o)?\b|\bgate-venue-|\bil[-\s]+marchese\b|capodanno-the-dome-milano|super[-\s]*g[-\s]+(?:meraviglioso\s+)?cervinia|superg-cervinia|super-g-cervinia)\b/i;

const PHILIPPS_PLEIN_PAYLINK_VENUE_RE = /\b(philipp['’]?s|plein\s+hotel|\bplein\b|la\s+jungle)\b/i;
const PHILIPPS_PLEIN_NYE_DINNER_RE =
  /\b(philipps-nye-dinner-placee-350|philipps-nye-grand-gala-(?:silver-1000|gold-1500|platinum-2500)|dinner\s*plac[eé]e|gran(?:d)?\s*gala|cenone|\bcena\b|\bdinner\b)\b/i;
const PHILIPPS_PLEIN_AFTER_DINNER_ONLY_RE = /\b(after[-\s]*dinner|dopocena|post[-\s]*cena)\b/i;

const PELLEDOCA_PAYLINK_VENUE_RE = /\bpelledoca\b/i;
const PELLEDOCA_AFTER_DINNER_TOKEN_RE = /\b(after[-\s]*dinner|dopocena|post[-\s]*cena)\b/gi;
const PELLEDOCA_AFTER_DINNER_RE =
  /\b(after[-\s]*dinner|dopocena|post[-\s]*cena|00[:.]30|tavol[oi]\s+(?:club|discoteca|pista|priv[eé])|(?:club|discoteca|vip|dancefloor|priv[eé])\s+tables?)\b/i;
const PELLEDOCA_NYE_DINNER_RE =
  /\b(pelledoca-gran-cenone|gran(?:d)?\s*(?:cenone|gala)|gala\s*dinner|cenone|\bcena\b|\bdinner\b|men[uù]\s*fisso|mare\s*(?:e|\/|&)\s*terra|20[:.]30)\b/i;

const ZANGOLA_PAYLINK_VENUE_RE = /\b(zangola|zangola-campiglio|v-zangola-campiglio)\b/i;
const ZANGOLA_NEGATED_TABLE_RE = /\b(?:senza|no|without|hors|ohne|sin)\s+(?:tavol[oi]|tables?|mesas?|tische?)\b/gi;
const ZANGOLA_NYE_TABLE_RE =
  /\b(zangola-nye-table-2000|private\s+table|vip\s+(?:bottle\s+)?table|tavol[oi]|tables?|priv[eé])\b/i;

const CAMPIGLIO_SUPERG_PAYLINK_RE =
  /\b(super[-\s]*g[-\s]+(?:meraviglioso\s+)?(?:madonna\s+di\s+)?campiglio|superg-campiglio|super-g-campiglio|v-super-g-campiglio|\bcampiglio\b)\b/i;
const CAMPIGLIO_BALCONY_SOLDOUT_DATE_RE =
  /\b(2026[-/.]12[-/.](?:28|30|31)|(?:28|30|31)[/. -]12(?:[/. -]2026)?|(?:28|30|31)\s*(?:dic(?:embre)?|dec(?:ember)?)|dec(?:ember)?\s*(?:28|30|31))\b/i;

const COURMAYEUR_SUPERG_PAYLINK_RE =
  /\b(super[-\s]*g[-\s]+courmayeur|superg-courmayeur|v-super-g-courmayeur)\b/i;
const COURMAYEUR_3012_DATE_RE =
  /\b(2026[-/.]12[-/.]30|30[/. -]12(?:[/. -]2026)?|30\s*(?:dic(?:embre)?|dec(?:ember)?)|dec(?:ember)?\s*30)\b/i;
const COURMAYEUR_0101_DATE_RE =
  /\b(2027[-/.]0?1[-/.]0?1|0?1[/. -]0?1[/. -]2027|0?1\s*(?:gen(?:naio)?|jan(?:uary)?)|jan(?:uary)?\s*0?1)\b/i;

/**
 * Blocca l'incasso tardivo su vecchie sessioni Stripe `cs_...` rimaste aperte (<24h)
 * per uno dei 24 eventi Capodanno 31/12 riaperti solo-WhatsApp, per Super G Cervinia cenone 31/12,
 * per i tavoli Zangola Club del 31/12 (lasciando aperto lo Standing Entry 100 €), per il
 * Balcony Privé del Super G Madonna di Campiglio del 28/12, 30/12 e 31/12 (lasciando aperti
 * Arena Privé 1.200 € e Dine & Dance 300 €), per le zone tavolo Super G Courmayeur esaurite
 * (Happiness Zone 30/12, Smile Zone 01/01), per Pelledoca cena 31/12 e per le 4 formule CENA
 * al Philipp's / The Plein Hotel.
 */
export function isExSoldOut3112PayLinkSession(
  metadata: Record<string, string> | undefined | null,
  lines: ReadonlyArray<{ name?: string; description?: string }> | undefined | null,
): boolean {
  const metaVals = Object.values(metadata || {}).join(' ');
  const lineVals = (lines || []).map((l) => `${l.name || ''} ${l.description || ''}`).join(' ');
  const full = `${metaVals} ${lineVals}`;
  const isNye =
    metadata?.capodanno === 'true' ||
    metadata?.capodanno === '1' ||
    NYE_PAYLINK_DATE_RE.test(full);

  // Super G Madonna di Campiglio: solo il Privé Balcony (800 €) è sold out il 28/12, 30/12 e 31/12
  // (Arena Privé 1.200 € e Dine & Dance 300 € restano disponibili).
  if (
    CAMPIGLIO_SUPERG_PAYLINK_RE.test(full) &&
    !ZANGOLA_PAYLINK_VENUE_RE.test(full) &&
    /\bbalcony\b/i.test(full) &&
    (isNye || CAMPIGLIO_BALCONY_SOLDOUT_DATE_RE.test(full))
  ) {
    return true;
  }

  // Super G Courmayeur: Happiness Zone sold out il 30/12 e Smile Zone sold out il 01/01 su SevenRooms.
  if (COURMAYEUR_SUPERG_PAYLINK_RE.test(full)) {
    if (/\bhappiness\s+zone\b/i.test(full) && COURMAYEUR_3012_DATE_RE.test(full)) {
      return true;
    }
    if (/\bsmile\s+zone\b/i.test(full) && COURMAYEUR_0101_DATE_RE.test(full)) {
      return true;
    }
  }

  if (!isNye) return false;
  if (EX_SOLDOUT_3112_PAYLINK_VENUE_RE.test(full)) return true;

  // Zangola Club 31/12: tavoli VIP 2.000 € sold out, Standing Entry 100 € aperto.
  if (ZANGOLA_PAYLINK_VENUE_RE.test(full)) {
    if (/\bzangola-nye-table-2000\b/i.test(full)) return true;
    const cleanedZangola = full.replace(ZANGOLA_NEGATED_TABLE_RE, ' ');
    const prod = (metadata?.prodotto || '').trim();
    if (
      (/\bzangola-nye-standing-100\b/i.test(full) ||
        /^(?:biglietto|ingresso|ticket|standing)$/i.test(prod)) &&
      !ZANGOLA_NYE_TABLE_RE.test(cleanedZangola)
    ) {
      return false;
    }
    if (ZANGOLA_NYE_TABLE_RE.test(cleanedZangola)) return true;
  }

  if (PHILIPPS_PLEIN_PAYLINK_VENUE_RE.test(full)) {
    const cleaned = full.replace(PHILIPPS_PLEIN_AFTER_DINNER_ONLY_RE, ' ');
    if (PHILIPPS_PLEIN_NYE_DINNER_RE.test(cleaned)) return true;
  }
  if (PELLEDOCA_PAYLINK_VENUE_RE.test(full)) {
    const cleanedLines = lineVals.replace(PELLEDOCA_AFTER_DINNER_TOKEN_RE, ' ');
    const cleanedMeta = metaVals.replace(PELLEDOCA_AFTER_DINNER_TOKEN_RE, ' ');
    if (
      PELLEDOCA_AFTER_DINNER_RE.test(lineVals) &&
      !PELLEDOCA_NYE_DINNER_RE.test(cleanedLines) &&
      !PELLEDOCA_NYE_DINNER_RE.test(cleanedMeta)
    ) {
      return false;
    }
    return true;
  }
  return false;
}
