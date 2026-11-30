import { getLocaleDef, type LocaleCode } from '@/lib/i18n/localeRegistry';
import type { AlpineWinterExplorerLabels } from '@/components/AlpineWinterExplorer';

export interface AlpineGuideChapter {
  id: string;
  eyebrow: string;
  h2: string;
  h3a: string;
  paragraphsA: string[];
  h3b: string;
  paragraphsB: string[];
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
}

export interface AlpineComparisonRow {
  venueName: string;
  resortProvince: string;
  altitudeTransport: string;
  targetDress: string;
  nyeFormulaPrice: string;
  winterCalendarSummary: string;
}

export interface AlpineWinterHubCopy {
  eyebrow: string;
  breadcrumbLabel: string;
  h1: string;
  lead: string;
  quickAnswer: string;
  bookWaCta: string;
  singlePassCta: string;
  allCapodannoCta: string;
  tocItems: Array<{ id: string; label: string }>;
  explorerHeading: string;
  explorerSubtitle: string;
  explorerLabels: AlpineWinterExplorerLabels;
  matrixHeading: string;
  matrixSubtitle: string;
  matrixHeaders: {
    venue: string;
    resort: string;
    altitude: string;
    target: string;
    prices: string;
    dates: string;
  };
  comparisonRows: AlpineComparisonRow[];
  guideMainHeading: string;
  guideMainSubtitle: string;
  chapters: AlpineGuideChapter[];
  mapHeading: string;
  mapSubtitle: string;
  mapTitle: string;
  faqHeading: string;
  faqs: Array<{ q: string; a: string }>;
}

const CHAPTER_IMAGES = {
  courmayeur: '/images/seo-events/master/zangola-campiglio-01.webp',
  campiglio: '/images/seo-events/master/zangola-campiglio-02.webp',
  cortinaCervinia: '/images/seo-events/master/capodanno-aprica-www-flow-01.webp',
  valtellina: '/images/seo-events/master/terme-alpine-snow-flow-01.webp',
} as const;

interface CompactAlpineLocaleStrings {
  eyebrow: string;
  breadcrumb: string;
  h1: string;
  lead: string;
  quickAnswer: string;
  bookWaCta: string;
  singlePassCta: string;
  allCapodannoCta: string;
  toc1: string;
  toc2: string;
  toc3: string;
  toc4: string;
  toc5: string;
  toc6: string;
  explorerHeading: string;
  explorerSubtitle: string;
  filterAll: string;
  filterCourmayeur: string;
  filterCampiglio: string;
  filterCortinaCervinia: string;
  filterValtellina: string;
  countSuffix: string;
  nyeHeading: string;
  nyeSubtitle: string;
  datedHeading: string;
  datedSubtitle: string;
  nyeBadge: string;
  datedBadge: string;
  openEventCta: string;
  emptyState: string;
  matrixHeading: string;
  matrixSubtitle: string;
  colVenue: string;
  colResort: string;
  colAltitude: string;
  colTarget: string;
  colPrices: string;
  colDates: string;
  guideMainHeading: string;
  guideMainSubtitle: string;
  ch1H2: string;
  ch1H3a: string;
  ch1P1: string;
  ch1P2: string;
  ch1H3b: string;
  ch1P3: string;
  ch2H2: string;
  ch2H3a: string;
  ch2P1: string;
  ch2P2: string;
  ch2H3b: string;
  ch2P3: string;
  ch3H2: string;
  ch3H3a: string;
  ch3P1: string;
  ch3P2: string;
  ch3H3b: string;
  ch3P3: string;
  ch4H2: string;
  ch4H3a: string;
  ch4P1: string;
  ch4P2: string;
  ch4H3b: string;
  ch4P3: string;
  mapHeading: string;
  mapSubtitle: string;
  faqHeading: string;
  faqs: Array<{ q: string; a: string }>;
}

const ROWS_IT: AlpineComparisonRow[] = [
  {
    venueName: 'The Box Courmayeur (ex Shatush)',
    resortProvince: 'Courmayeur · Monte Bianco (AO)',
    altitudeTransport: '1.224 m · A5 Monte Bianco, 3 min da Via Roma',
    targetDress: '20+ · Mountain Chic',
    nyeFormulaPrice: 'Ingresso 80 € (1 drink) · Tavoli 1.000 - 6.000 €',
    winterCalendarSummary: '10 serate club dal 04/12/2026 al 02/01/2027 + Veglione 31/12',
  },
  {
    venueName: 'Super G Madonna di Campiglio',
    resortProvince: 'Madonna di Campiglio (TN)',
    altitudeTransport: '1.750 m · Pista 3-Tre / Miramonti + navetta serale',
    targetDress: '21+ · Luxury Après-Ski & Gala',
    nyeFormulaPrice: 'Cenone 500 € · After 150 € · Tavoli 1.500 - 15.000 €',
    winterCalendarSummary: '8 date 05/12 - 04/01 (Bresh, Alicante, Pagante, Tedua, Troxler) + 31/12',
  },
  {
    venueName: 'Zangola Club Campiglio',
    resortProvince: 'Madonna di Campiglio (TN)',
    altitudeTransport: '1.650 m · Via Pradalago 32 (2 min dal centro)',
    targetDress: '21+ rigoroso · Smart Mountain Elegance',
    nyeFormulaPrice: 'MAZAY 31/12 Ingresso 130 € · Tavoli 1.500 - 6.000 €',
    winterCalendarSummary: 'Aperture speciali 07/12, 29/12 e Capodanno MAZAY 31/12',
  },
  {
    venueName: 'Super G Cortina Faloria',
    resortProvince: 'Cortina d’Ampezzo (BL)',
    altitudeTransport: '2.123 m · Funivia Faloria A/R inclusa dal centro',
    targetDress: '21+ · Black Tie Alpino & Pelliccia Ecologica',
    nyeFormulaPrice: 'Cenone 550 € · After 150 € (funivia incl.) · Tavoli 2.000 - 10.000 €',
    winterCalendarSummary: 'Meraviglioso Pranzo/Cena Cantata 05-07/12 + 5 date Super G 06/12 - 05/01 + Galà 31/12',
  },
  {
    venueName: 'Super G Cervinia Plan Maison',
    resortProvince: 'Breuil-Cervinia (AO)',
    altitudeTransport: '2.050 m · Salita in Gatto delle Nevi da Cretaz inclusa',
    targetDress: '21+ · Evening Alpine Chic (calzature neve per transfer)',
    nyeFormulaPrice: 'Cenone + Gatto delle Nevi 450 € · Tavoli 1.500 - 8.000 €',
    winterCalendarSummary: 'Gran Cenone esclusivo in quota il 31/12 fino alle 04:30',
  },
  {
    venueName: 'World Winter Week Aprica',
    resortProvince: 'Aprica · Valtellina (SO)',
    altitudeTransport: '1.181 - 2.300 m · Residence sulle piste Baradello/Palabione',
    targetDress: '18+ / Universitari (16-17 con delega firmata)',
    nyeFormulaPrice: '4 Notti + 3 Giorni Skipass + Veglione da 529 € (tier 579 €)',
    winterCalendarSummary: 'Settimana Bianca evento 29/12 - 02/01 o 30/12 - 03/01',
  },
  {
    venueName: 'Residence Le Orchidee Bormio',
    resortProvince: 'Bormio · Valdidentro (SO)',
    altitudeTransport: '1.350 m · 5 min dagli impianti Bormio 2000 e QC Terme',
    targetDress: '18+ / Gruppi di amici e coppie',
    nyeFormulaPrice: '3 Notti (30/12 - 02/01) da 359 € · Supplemento Cenone + Party 120 €',
    winterCalendarSummary: 'Soggiorno 3 notti di Capodanno tra piste e terme alpine',
  },
  {
    venueName: 'Baita Campanacci 2000m',
    resortProvince: 'Chiesa in Valmalenco (SO)',
    altitudeTransport: '2.000 m · Funivia Snow Eagle A/R notturna inclusa',
    targetDress: '20+ · Chalet Chic in quota',
    nyeFormulaPrice: '3 Notti Hotel/Appartamento + Cenone in Baita 2000m + Funivia 479 €',
    winterCalendarSummary: 'Pacchetto completo 30/12 - 02/01 nell’Alpe Palù',
  },
  {
    venueName: 'Kosmo, Stalet & Mottolino',
    resortProvince: 'Livigno · Alta Valtellina (SO)',
    altitudeTransport: '1.816 m · Zona extradoganale raggiungibile dal Passo Foscagno',
    targetDress: '20+ · Après-Ski & Mountain Clubbing',
    nyeFormulaPrice: 'Après-Ski pomeridiano e Cenoni in quota da 160 €',
    winterCalendarSummary: 'Stagione invernale continua + Veglione 31/12 a 1.816 m',
  },
];

const ROWS_EN: AlpineComparisonRow[] = [
  {
    venueName: 'The Box Courmayeur (former Shatush)',
    resortProvince: 'Courmayeur · Mont Blanc (AO)',
    altitudeTransport: '1,224 m · A5 Mont Blanc exit, 3 min from Via Roma',
    targetDress: '20+ · Mountain Chic',
    nyeFormulaPrice: 'Entry €80 (1 drink) · VIP Tables €1,000 - €6,000',
    winterCalendarSummary: '10 club nights Dec 4, 2026 to Jan 2, 2027 + Dec 31 NYE Gala',
  },
  {
    venueName: 'Super G Madonna di Campiglio',
    resortProvince: 'Madonna di Campiglio (TN)',
    altitudeTransport: '1,750 m · 3-Tre / Miramonti slope + night shuttle',
    targetDress: '21+ · Luxury Après-Ski & Gala',
    nyeFormulaPrice: 'Seated Dinner €500 · After €150 · Tables €1,500 - €15,000',
    winterCalendarSummary: '8 dates Dec 5 - Jan 4 (Bresh, Alicante, Pagante, Tedua, Troxler) + NYE',
  },
  {
    venueName: 'Zangola Club Campiglio',
    resortProvince: 'Madonna di Campiglio (TN)',
    altitudeTransport: '1,650 m · Via Pradalago 32 (2 min from resort center)',
    targetDress: 'Strict 21+ · Smart Mountain Elegance',
    nyeFormulaPrice: 'MAZAY Dec 31 Entry €130 · Privé Tables €1,500 - €6,000',
    winterCalendarSummary: 'Special nights Dec 7, Dec 29 & MAZAY NYE Dec 31',
  },
  {
    venueName: 'Super G Cortina Faloria',
    resortProvince: 'Cortina d’Ampezzo (BL)',
    altitudeTransport: '2,123 m · Round-trip Faloria cable car included',
    targetDress: '21+ · Alpine Black Tie',
    nyeFormulaPrice: 'Dinner €550 · After €150 (cable car incl.) · Tables €2,000 - €10,000',
    winterCalendarSummary: 'Meraviglioso Singing Lunch/Dinner Dec 5-7 + 5 Super G dates Dec 6 - Jan 5 + NYE Gala',
  },
  {
    venueName: 'Super G Cervinia Plan Maison',
    resortProvince: 'Breuil-Cervinia (AO)',
    altitudeTransport: '2,050 m · Snowcat ascent from Cretaz meeting point included',
    targetDress: '21+ · Evening Alpine Chic (snow footwear for snowcat)',
    nyeFormulaPrice: 'Gala Dinner + Snowcat €450 · VIP Tables €1,500 - €8,000',
    winterCalendarSummary: 'High-altitude Dec 31 NYE celebration until 04:30',
  },
  {
    venueName: 'World Winter Week Aprica',
    resortProvince: 'Aprica · Valtellina (SO)',
    altitudeTransport: '1,181 - 2,300 m · Ski-in residences at Baradello/Palabione',
    targetDress: '18+ / University crowd (16-17 with signed parental waiver)',
    nyeFormulaPrice: '4 Nights + 3-Day Skipass + NYE Party from €529 (€579 tier)',
    winterCalendarSummary: '4-night ski festival Dec 29 - Jan 2 or Dec 30 - Jan 3',
  },
  {
    venueName: 'Residence Le Orchidee Bormio',
    resortProvince: 'Bormio · Valdidentro (SO)',
    altitudeTransport: '1,350 m · 5 min from Bormio 2000 lifts & QC Terme baths',
    targetDress: '18+ / Groups & Couples',
    nyeFormulaPrice: '3 Nights (Dec 30 - Jan 2) from €359 · +€120 Gala Dinner & Party',
    winterCalendarSummary: '3-night New Year alpine stay near slopes & thermal baths',
  },
  {
    venueName: 'Baita Campanacci 2000m',
    resortProvince: 'Chiesa in Valmalenco (SO)',
    altitudeTransport: '2,000 m · Night Snow Eagle cable car round-trip included',
    targetDress: '20+ · High-Altitude Chalet Chic',
    nyeFormulaPrice: '3 Nights Lodging + 2,000 m Chalet Dinner + Cable Car €479',
    winterCalendarSummary: 'Dec 30 - Jan 2 package on the Alpe Palù plateau',
  },
  {
    venueName: 'Kosmo, Stalet & Mottolino',
    resortProvince: 'Livigno · Upper Valtellina (SO)',
    altitudeTransport: '1,816 m · Duty-free alpine valley via Foscagno Pass',
    targetDress: '20+ · Après-Ski & Mountain Clubbing',
    nyeFormulaPrice: 'Slope-side Après-Ski & NYE Chalet Dinners from €160',
    winterCalendarSummary: 'Daily winter après-ski + Dec 31 NYE at 1,816 m',
  },
];

function buildChapters(s: CompactAlpineLocaleStrings): AlpineGuideChapter[] {
  return [
    {
      id: 'capitolo-courmayeur-monte-bianco',
      eyebrow: '01 · COURMAYEUR & MONTE BIANCO (1.224 M)',
      h2: s.ch1H2,
      h3a: s.ch1H3a,
      paragraphsA: [s.ch1P1, s.ch1P2],
      h3b: s.ch1H3b,
      paragraphsB: [s.ch1P3],
      imageSrc: CHAPTER_IMAGES.courmayeur,
      imageAlt: s.ch1H2,
      imageCaption: `${s.ch1H2} · WhatsApp Concierge +39 351 912 7047`,
    },
    {
      id: 'capitolo-campiglio-superg-zangola',
      eyebrow: '02 · MADONNA DI CAMPIGLIO · SUPER G & ZANGOLA (1.750 M)',
      h2: s.ch2H2,
      h3a: s.ch2H3a,
      paragraphsA: [s.ch2P1, s.ch2P2],
      h3b: s.ch2H3b,
      paragraphsB: [s.ch2P3],
      imageSrc: CHAPTER_IMAGES.campiglio,
      imageAlt: s.ch2H2,
      imageCaption: `${s.ch2H2} · WhatsApp Concierge +39 351 912 7047`,
    },
    {
      id: 'capitolo-cortina-faloria-cervinia',
      eyebrow: '03 · CORTINA FALORIA (2.123 M) & CERVINIA CRETAZ (2.050 M)',
      h2: s.ch3H2,
      h3a: s.ch3H3a,
      paragraphsA: [s.ch3P1, s.ch3P2],
      h3b: s.ch3H3b,
      paragraphsB: [s.ch3P3],
      imageSrc: CHAPTER_IMAGES.cortinaCervinia,
      imageAlt: s.ch3H2,
      imageCaption: `${s.ch3H2} · WhatsApp Concierge +39 351 912 7047`,
    },
    {
      id: 'capitolo-valtellina-aprica-bormio-valmalenco',
      eyebrow: '04 · VALTELLINA · APRICA, BORMIO, VALMALENCO & LIVIGNO',
      h2: s.ch4H2,
      h3a: s.ch4H3a,
      paragraphsA: [s.ch4P1, s.ch4P2],
      h3b: s.ch4H3b,
      paragraphsB: [s.ch4P3],
      imageSrc: CHAPTER_IMAGES.valtellina,
      imageAlt: s.ch4H2,
      imageCaption: `${s.ch4H2} · WhatsApp Concierge +39 351 912 7047`,
    },
  ];
}

const IT_STRINGS: CompactAlpineLocaleStrings = {
  eyebrow: 'INVERNO SULLE ALPI 2026/2027 · COURMAYEUR · CAMPIGLIO · CORTINA · CERVINIA · VALTELLINA',
  breadcrumb: 'Alpi, Après-Ski e Capodanno in Montagna',
  h1: 'Inverno sulle Alpi 2026/2027: 34 Eventi tra Après-Ski, Club in Quota e Capodanno',
  lead: 'Dalle 10 notti invernali di The Box Courmayeur ai pranzi cantati e club show di Super G e Zangola a Madonna di Campiglio, fino alle salite in funivia al Rifugio Faloria di Cortina, al gatto delle nevi di Cervinia e ai pacchetti multi-notte con skipass in Valtellina: confronta date, altitudini, listini ufficiali e prenota pass o tavoli VIP da un unico sportello.',
  quickAnswer: 'Questa guida operativa raccoglie tutte le 34 date alpine verificate della stagione 2026/2027: 9 veglioni e pacchetti soggiorno di Capodanno 2027 (Courmayeur, Madonna di Campiglio, Cortina d’Ampezzo, Breuil-Cervinia, Aprica, Bormio, Chiesa in Valmalenco e Livigno) e 25 serate datate dal 4 dicembre 2026 al 5 gennaio 2027. Puoi acquistare i pass online su /single-pass con carta o in 3/4 rate senza interessi (+20% Servizio di Conciergerie & Transaction Fees) oppure bloccare tavoli e pacchetti con bonifico bancario a zero commissioni su WhatsApp +39 351 912 7047.',
  bookWaCta: 'Prenota su WhatsApp (0% Bonifico)',
  singlePassCta: 'Acquista Pass Online (/single-pass)',
  allCapodannoCta: 'Tutti i 141 Capodanni 2027',
  toc1: 'Filtra per Località Alpina (34 Eventi)',
  toc2: 'I 9 Capodanni sulle Alpi 2027',
  toc3: 'Le 25 Serate Dicembre e Gennaio',
  toc4: 'Tabella Confronto Altitudine, Logistica e Prezzi',
  toc5: 'Guida Operativa alle 4 Valli Alpine',
  toc6: 'Mappa Alpina e Domande Frequenti',
  explorerHeading: 'Esplora i 34 Eventi Invernali per Destinazione',
  explorerSubtitle: 'Seleziona Courmayeur, Madonna di Campiglio, Cortina e Cervinia oppure la Valtellina per filtrare in tempo reale i caroselli di Capodanno 2027 e del calendario invernale.',
  filterAll: 'Tutte le Alpi',
  filterCourmayeur: 'Courmayeur · Monte Bianco',
  filterCampiglio: 'Madonna di Campiglio',
  filterCortinaCervinia: 'Cortina & Cervinia',
  filterValtellina: 'Valtellina & Alta Quota',
  countSuffix: 'eventi alpini attivi mostrati nei caroselli orizzontali',
  nyeHeading: 'Capodanno in Montagna 2027: I 9 Veglioni e Pacchetti Soggiorno',
  nyeSubtitle: 'Club iconici ai piedi del Monte Bianco e delle Dolomiti di Brenta, rifugi sopra i 2.000 metri raggiungibili in funivia o gatto delle nevi e settimane bianche complete in Valtellina.',
  datedHeading: 'Calendario Dicembre 2026 e Gennaio 2027: 25 Notti tra Immacolata, Natale ed Epifania',
  datedSubtitle: 'Tutte le aperture confermate dal 4 dicembre al 5 gennaio da The Box Courmayeur, Super G Campiglio, Zangola Club e Super G Cortina con guest nazionali e internazionali.',
  nyeBadge: 'Capodanno 2027',
  datedBadge: 'Inverno 26/27',
  openEventCta: 'Scheda e Prezzi',
  emptyState: 'Nessun evento per questo filtro. Seleziona Tutte le Alpi per rivedere le 34 serate.',
  matrixHeading: 'Confronto Rapido: Quota, Risalita, Target e Prezzi dei 9 Poli Alpini',
  matrixSubtitle: 'Verifica in un colpo d’occhio se la serata richiede salita in funivia o gatto delle nevi, l’età minima all’ingresso e la differenza tra singolo ingresso club e pacchetto multi-notte.',
  colVenue: 'Locale / Format',
  colResort: 'Località',
  colAltitude: 'Quota e Accesso',
  colTarget: 'Target e Stile',
  colPrices: 'Listino Ufficiale 2027',
  colDates: 'Date Attive',
  guideMainHeading: 'Come Scegliere la Destinazione Giusta sulle Alpi tra Serata Singola e Settimana Bianca',
  guideMainSubtitle: 'Logistica reale di accesso notturno, fasce orarie degli impianti di risalita, regole di selezione all’ingresso e calcolo pratico del budget.',
  ch1H2: 'Courmayeur e Monte Bianco: 10 Notti da The Box lungo tutta la Stagione Festiva',
  ch1H3a: 'Dal Ponte dell’Immacolata al 2 Gennaio in Via Regionale 39',
  ch1P1: 'A due ore esatte d’autostrada A5 da Milano, Courmayeur concentra la vita notturna valdostana attorno alla passeggiata pedonale di Via Roma e agli spazi rinnovati di The Box Courmayeur (storico indirizzo ex Shatush in Via Regionale 39). Invece di limitarsi alla sola notte di San Silvestro, il calendario 2026/2027 copre dieci appuntamenti distribuiti tra il weekend dell’Immacolata (Opening Night il 4 dicembre, Social Club il 5 dicembre e XCLSV DIIVAS il 6 dicembre) e la lunga maratona natalizia dal 26 dicembre fino al Closing Holiday del 2 gennaio.',
  ch1P2: 'Chi soggiorna in Valle d’Aosta tra Santo Stefano e Capodanno può alternare format molto diversi senza spostare l’auto fuori dal paese: il party urban SAD&KIID del 26 dicembre, Think Outside The Box il 27 dicembre, il format nazionale VidaLoca il 28 dicembre, il sing-along Tutta colpa di ABBA il 29 dicembre e il revival 2000 Wonderland della vigilia del 30 dicembre, oltre a New Year Night il 1° gennaio.',
  ch1H3b: 'Formule Tavolo VIP e Ingresso per il Veglione del 31 Dicembre',
  ch1P3: 'Per le date ordinarie di dicembre e inizio gennaio i tavoli partono da 300 € in pista fino a 1.500 € nel Super Privé rialzato accanto alla console, con pass inclusi e credito interamente convertito in bottiglie. Nella notte del 31 dicembre l’ingresso club con consumazione è fissato a 80 €, mentre le postazioni riservate spaziano da 1.000 € in sala principale fino a 6.000 € per i salotti centrali di prima fila.',
  ch2H2: 'Madonna di Campiglio: Il Doppio Polo tra Super G sulle Piste e Zangola Club 21+',
  ch2H3a: 'Singing Lunch, Après-Ski e Guest Internazionali sulle Dolomiti di Brenta',
  ch2P1: 'Madonna di Campiglio offre una combinazione unica sull’arco alpino perché affianca l’mountain clubbing di Super G direttamente sulla pista 3-Tre / Miramonti a 1.750 metri con la storica pista notturna dello Zangola Club in Via Pradalago 32. Il cartellone invernale di Super G scandisce otto appuntamenti di punta tra il 5 dicembre e il 4 gennaio con ospiti come Bresh, Ilario Alicante, Il Pagante, VidaLoca, Call Me Aura, Seth Troxler e Tedua, unendo il celebre pranzo cantato ad alta energia con i DJ set serali.',
  ch2P2: 'A pochi minuti dal centro del paese, Zangola Club presidia la fascia adulta con una selezione anagrafica tassativa 21+ all’ingresso e un impianto audio pensato per chi cerca vera club culture dopo la cena in baita o in hotel. Le aperture speciali del 7 dicembre e del 29 dicembre preparano il terreno al veglione firmato MAZAY del 31 dicembre, dove l’ingresso dopo cena parte da 130 € con drink incluso e i tavoli privé vanno da 1.500 € a 6.000 €.',
  ch2H3b: 'Differenza tra Cenone Servito e Ingresso After Dinner a San Silvestro',
  ch2P3: 'Per il 31 dicembre da Super G Campiglio puoi scegliere tra il Gran Cenone servito a 500 € a persona (con tavolo mantenuto per lo spettacolo dal vivo e il brindisi di mezzanotte) oppure l’ingresso After Dinner dalle 23:30 a 150 € con consumazione inclusa; i tavoli bottiglia partono da 1.500 € fino alle postazioni imperiali da 15.000 € per gruppi numerosi.',
  ch3H2: 'Cortina d’Ampezzo e Breuil-Cervinia: Festeggiare Sopra i 2.000 Metri tra Funivia e Gatto delle Nevi',
  ch3H3a: 'Rifugio Faloria a 2.123 Metri a Cortina con Risalita in Funivia Inclusa',
  ch3P1: 'Quando il palcoscenico sale oltre i duemila metri, la logistica di trasporto fa parte integrante del biglietto e va pianificata con precisione. A Cortina d’Ampezzo il format Super G prende casa al Rifugio Faloria a 2.123 metri di quota, affacciato sulla conca ampezzana e sulle Tofane: sia nelle cinque date speciali tra il 6 dicembre e il 5 gennaio sia nella notte di Capodanno (Cenone a 550 €, After Dinner a 150 €, tavoli da 2.000 € a 10.000 €), la salita e la discesa notturna con la funivia Faloria dal centro di Cortina sono comprese nelle formule ufficiali.',
  ch3P2: 'Sul versante occidentale, ai piedi del Cervino, Super G Cervinia porta il veglione del 31 dicembre a 2.050 metri in località Plan Maison con trasferimento notturno in gatto delle nevi riscaldato dal punto di ritrovo del Cretaz incluso nella quota del Gran Cenone (450 € a persona, tavoli VIP da 1.500 € a 8.000 €).',
  ch3H3b: 'Consigli Pratici su Abbigliamento e Orari di Imbarco in Quota',
  ch3P3: 'Per entrambe le location in alta quota è fondamentale rispettare la finestra di imbarco comunicata sul voucher di conferma (tra le 19:45 e le 20:45 per gli ospiti a cena e dalle 23:00 per gli ingressi dopocena a Cortina) e indossare stivaletti o calzature invernali con suola antiscivolo per il tragitto sulla neve, portando eventualmente il cambio scarpe al guardaroba interno riscaldato.',
  ch4H2: 'Valtellina e Alta Quota: Pacchetti 3 e 4 Notti con Alloggio, Skipass e Baita a 2.000 Metri',
  ch4H3a: 'Aprica World Winter Week, Bormio Le Orchidee e Baita Campanacci in Valmalenco',
  ch4P1: 'Per i gruppi che partono da Milano o dalla Lombardia e preferiscono bloccare in un’unica soluzione alloggio, sci e veglione senza sorprese sugli hotel dell’ultimo minuto, i tre pacchetti valtellinesi offrono il miglior rapporto qualità-prezzo dell’arco alpino. All’Aprica la World Winter Week (29 dicembre - 2 gennaio oppure 30 dicembre - 3 gennaio, da 529 € nella prima fascia e 579 € nella fascia standard) comprende 4 notti in residence vicino agli impianti di Baradello e Palabione, 3 giorni di skipass, après-ski quotidiani sulla neve e festa di Capodanno.',
  ch4P2: 'A Bormio / Valdidentro il pacchetto di 3 notti al Residence Le Orchidee (30 dicembre - 2 gennaio) parte da 359 € a persona a cinque minuti dalle piste e dalle terme alpine, con possibilità di aggiungere a 120 € il Gran Cenone e il party del 31 dicembre. A Chiesa in Valmalenco la formula da 479 € abbina 3 notti in hotel o appartamento con il Gran Cenone di San Silvestro alla Baita Campanacci a 2.000 metri sull’Alpe Palù, comprensivo di salita e discesa notturna sulla funivia Snow Eagle.',
  ch4H3b: 'Acquisto Online Rateale (+20%) o Bonifico Bancario a Zero Commissioni',
  ch4P3: 'Tutte le caparre e i pass individuali confermati possono essere acquistati subito su /single-pass con carta o suddivisi in 3 o 4 rate senza interessi con Klarna, Scalapay, Affirm o Afterpay (+20% Servizio di Conciergerie & Transaction Fees), oppure saldati tramite bonifico bancario diretto concordato con il Concierge WhatsApp +39 351 912 7047 con 0% commissioni.',
  mapHeading: 'Mappa dell’Arco Alpino: Courmayeur, Cervinia, Valtellina, Campiglio e Cortina',
  mapSubtitle: 'Posizione geografica del corridoio alpino collegato a Milano tramite autostrade A5 (Valle d’Aosta), SS36/SS38 (Valtellina), A4/SS239 (Campiglio) e A4/A27 (Cortina).',
  faqHeading: 'Domande Frequenti su Après-Ski, Pacchetti Neve e Capodanno sulle Alpi',
  faqs: [
    {
      q: 'Come funzionano i pagamenti online su /single-pass rispetto al bonifico su WhatsApp?',
      a: 'Acquistando subito online su /single-pass con carta o pagamento rateale (Klarna, Scalapay, Affirm, Afterpay) si applica il +20% per Servizio di Conciergerie & Transaction Fees (20%), con emissione immediata della ricevuta. Prenotando invece tramite bonifico bancario concordato su WhatsApp al +39 351 912 7047 si applica 0% di commissione sul prezzo di listino.',
    },
    {
      q: 'La funivia di Cortina Faloria e il gatto delle nevi di Cervinia sono inclusi nel prezzo?',
      a: 'Sì: per Super G Cortina al Rifugio Faloria (2.123 m) la funivia A/R dal centro è inclusa sia nel Cenone (550 €) sia nell’After Dinner (150 €); per Super G Cervinia (2.050 m) il trasporto A/R in gatto delle nevi dal Cretaz è incluso nel Cenone da 450 €; per Baita Campanacci in Valmalenco (2.000 m) la funivia Snow Eagle A/R è inclusa nel pacchetto da 479 €.',
    },
    {
      q: 'Qual è l’età minima richiesta nei club alpini come Zangola e The Box Courmayeur?',
      a: 'Zangola Club a Madonna di Campiglio applica una selezione rigorosa 21+ con documento originale obbligatorio. Super G richiede 21+ sulle formule serali e tavoli club, The Box Courmayeur privilegia pubblico 20+, mentre Aprica World Winter Week accetta 18+ (e ragazzi di 16-17 anni solo con modulo di delega firmato dai genitori).',
    },
    {
      q: 'Posso prenotare una singola serata a Courmayeur o Campiglio senza pacchetto hotel?',
      a: 'Certamente: tutte le 10 date di The Box Courmayeur (dal 4 dicembre al 2 gennaio), le 8 date di Super G Campiglio, le serate di Zangola e le 5 date di Super G Cortina sono prenotabili singolarmente come pass d’ingresso o tavolo VIP.',
    },
    {
      q: 'Cosa include esattamente il pacchetto World Winter Week all’Aprica da 529 €?',
      a: 'Include 4 notti in appartamento/residence all’Aprica (29/12 - 02/01 oppure 30/12 - 03/01), 3 giorni di skipass per il comprensorio Aprica-Corteno, accesso agli après-ski pomeridiani sulle piste, serata di Capodanno e assistenza staff in loco.',
    },
    {
      q: 'È possibile dividere la quota del tavolo VIP o del soggiorno tra più amici?',
      a: 'Sì: su /single-pass ogni partecipante può acquistare la propria quota o caparra anche in 3 o 4 rate senza interessi, oppure il referente del gruppo può coordinare su WhatsApp (+39 351 912 7047) il saldo tramite bonifico bancario senza commissioni.',
    },
    {
      q: 'Qual è il dress code consigliato per i cenoni in baita e i club in quota?',
      a: 'Si consiglia abbigliamento Mountain Chic o Black Tie alpino per i veglioni del 31 dicembre, abbinato a calzature invernali impermeabili e antiscivolo per salire su funivie e gatti delle nevi; i locali dispongono di guardaroba interno custodito.',
    },
    {
      q: 'Quanto tempo prima conviene bloccare tavoli e pacchetti per il periodo 26 dicembre - 5 gennaio?',
      a: 'La settimana tra Santo Stefano e l’Epifania registra il tutto esaurito sulle postazioni prima fila e sugli appartamenti vicino agli impianti già a inizio dicembre: consigliamo di verificare subito la disponibilità reale su WhatsApp al +39 351 912 7047.',
    },
  ],
};

const EN_STRINGS: CompactAlpineLocaleStrings = {
  eyebrow: 'ALPINE WINTER 2026/2027 · COURMAYEUR · CAMPIGLIO · CORTINA · CERVINIA · VALTELLINA',
  breadcrumb: 'Alps, Après-Ski & Mountain NYE 2027',
  h1: 'Alps Après-Ski & New Year’s Eve 2027: All 34 Winter Club Nights & Chalet Packages',
  lead: 'From 10 winter club nights at The Box Courmayeur to slope-side singing lunches and headline DJs at Super G and Zangola in Madonna di Campiglio, cable-car galas at Cortina’s Rifugio Faloria, snowcat dinners in Cervinia, and multi-night ski packages in Valtellina: compare altitudes, official rate cards, and VIP table bookings in one hub.',
  quickAnswer: 'This official Alpine Winter Hub unites 34 verified mountain events for the 2026/2027 season: 9 New Year’s Eve 2027 galas and multi-night ski stays (Courmayeur, Madonna di Campiglio, Cortina d’Ampezzo, Breuil-Cervinia, Aprica, Bormio, Chiesa in Valmalenco, and Livigno) plus 25 scheduled nights running from December 4, 2026 to January 5, 2027. Book passes online on /single-pass by card or interest-free installments (+20% Concierge Service & Transaction Fees) or lock VIP tables and chalet packages with a 0%-fee bank transfer via WhatsApp +39 351 912 7047.',
  bookWaCta: 'Book on WhatsApp (0% Bank Transfer)',
  singlePassCta: 'Buy Passes Online (/single-pass)',
  allCapodannoCta: 'All 141 NYE 2027 Events',
  toc1: 'Filter by Alpine Resort (34 Events)',
  toc2: '9 Alpine New Year’s Eve 2027 Galas',
  toc3: '25 December & January Winter Nights',
  toc4: 'Altitude, Ascent & Price Comparison Matrix',
  toc5: 'Insider Guide to the 4 Alpine Valleys',
  toc6: 'Alpine Corridor Map & 8 FAQs',
  explorerHeading: 'Browse All 34 Alpine Winter Events by Resort',
  explorerSubtitle: 'Select Courmayeur, Madonna di Campiglio, Cortina & Cervinia, or Valtellina to filter the horizontal carousels for New Year’s Eve 2027 and December-January club nights.',
  filterAll: 'All Alps',
  filterCourmayeur: 'Courmayeur · Mont Blanc',
  filterCampiglio: 'Madonna di Campiglio',
  filterCortinaCervinia: 'Cortina & Cervinia',
  filterValtellina: 'Valtellina & High Altitude',
  countSuffix: 'active alpine events displayed in horizontal carousels',
  nyeHeading: 'New Year’s Eve 2027 in the Italian Alps: 9 Club Galas & Ski Stays',
  nyeSubtitle: 'Iconic clubs beneath Mont Blanc and the Brenta Dolomites, 2,000-meter chalets reached by cable car or snowcat, and turnkey multi-night ski packages in Valtellina.',
  datedHeading: 'December 2026 & January 2027 Calendar: 25 Holiday & Après-Ski Nights',
  datedSubtitle: 'Every confirmed opening from December 4 to January 5 at The Box Courmayeur, Super G Campiglio, Zangola Club, and Super G Cortina.',
  nyeBadge: 'NYE 2027',
  datedBadge: 'Winter 26/27',
  openEventCta: 'Details & Rates',
  emptyState: 'No events match this resort filter. Select All Alps to view all 34 nights.',
  matrixHeading: 'Side-by-Side Matrix: Altitude, Mountain Transport, Crowd & Official Rates',
  matrixSubtitle: 'Check whether your night includes a cable car or snowcat transfer, minimum entry age, and single-night club passes versus multi-night ski packages.',
  colVenue: 'Venue / Package',
  colResort: 'Resort',
  colAltitude: 'Altitude & Access',
  colTarget: 'Crowd & Dress Code',
  colPrices: 'Official 2027 Rates',
  colDates: 'Active Dates',
  guideMainHeading: 'How to Choose Between Courmayeur, Campiglio, Cortina, Cervinia & Valtellina',
  guideMainSubtitle: 'Practical mountain transport windows, lift schedules, door policies, and transparent budget planning.',
  ch1H2: 'Courmayeur & Mont Blanc: 10 Winter Club Nights at The Box from Dec 4 to Jan 2',
  ch1H3a: 'Full Holiday Lineup Steps from Via Roma on the A5 Motorway',
  ch1P1: 'Exactly two hours west of Milan along the A5 motorway, Courmayeur anchors Aosta Valley nightlife around pedestrian Via Roma and the renovated rooms of The Box Courmayeur (the historic former Shatush venue at Via Regionale 39). Rather than opening only on December 31, the 2026/2027 calendar spans ten confirmed club nights starting on Immacolata weekend (Opening Night Dec 4, Social Club Dec 5, and XCLSV DIIVAS Dec 6) followed by seven consecutive holiday parties from December 26 through January 2.',
  ch1P2: 'Guests staying beneath Mont Blanc over Christmas and New Year can experience a fresh format every night: SAD&KIID urban showcase on Dec 26, Think Outside The Box on Dec 27, VidaLoca reggaeton/hip-hop party on Dec 28, Tutta colpa di ABBA sing-along on Dec 29, 2000 Wonderland on Dec 30, the Dec 31 Gala countdown, New Year Night on Jan 1, and Closing Holiday on Jan 2.',
  ch1H3b: 'VIP Table Tiers & New Year’s Eve Admission at The Box',
  ch1P3: 'On regular December and January dates, VIP bottle tables start at €300 on the main floor up to €1,500 in the raised console Super Privé with entry passes included. On December 31, club admission with 1 drink is €80, while reserved VIP tables range from €1,000 in the main room to €6,000 for front-row console booths.',
  ch2H2: 'Madonna di Campiglio: Slope-Side Super G & Strict 21+ Zangola Club',
  ch2H3a: 'Singing Lunches, Après-Ski & Headline DJs in the Brenta Dolomites',
  ch2P1: 'Madonna di Campiglio pairs two distinct venues within minutes of each other: Super G directly on the 3-Tre / Miramonti slope at 1,750 meters and the historic Zangola Club at Via Pradalago 32 (1,650 meters). Across eight flagship dates from December 5 to January 4, Super G hosts Bresh, Ilario Alicante, Il Pagante, VidaLoca, Call Me Aura, Seth Troxler, and Tedua, blending high-energy singing lunches with alpine club production.',
  ch2P2: 'Just outside the pedestrian village, Zangola Club enforces a strict 21+ door policy with original ID required, catering to a refined crowd after chalet dinners. Special winter nights on December 7 and December 29 lead into the flagship MAZAY New Year’s Eve celebration on December 31, featuring €130 after-dinner admission (1 drink included) and privé tables from €1,500 to €6,000.',
  ch2H3b: 'Seated Gala Dinner vs After-Dinner Pass on December 31',
  ch2P3: 'At Super G Campiglio on New Year’s Eve, guests can book the full €500 per person Seated Gala Dinner (keeping their table through the live show and midnight countdown) or join from 23:30 with the €150 After-Dinner pass including 1 drink; VIP bottle tables run from €1,500 to €15,000.',
  ch3H2: 'Cortina d’Ampezzo & Breuil-Cervinia: Above 2,000 Meters by Cable Car & Snowcat',
  ch3H3a: 'Rifugio Faloria (2,123 m) in Cortina & Plan Maison (2,050 m) in Cervinia',
  ch3P1: 'Above 2,000 meters, mountain transport is built directly into your reservation. In Cortina d’Ampezzo, Super G takes over Rifugio Faloria at 2,123 meters overlooking the Dolomite peaks: across five winter dates (Dec 6 to Jan 5) and New Year’s Eve (Seated Dinner €550, After-Dinner €150, VIP tables €2,000 to €10,000), round-trip night rides on the Faloria cable car from central Cortina are included.',
  ch3P2: 'Beneath the Matterhorn in Breuil-Cervinia, Super G Cervinia stages its December 31 celebration at 2,050 meters in Plan Maison, including heated snowcat ascent and descent from the Cretaz meeting point inside the €450 Gala Dinner ticket (VIP tables €1,500 to €8,000).',
  ch3H3b: 'Boarding Windows & High-Altitude Footwear Tips',
  ch3P3: 'Always arrive within the boarding slot printed on your confirmation voucher (19:45 to 20:45 for dinner guests and from 23:00 for Cortina after-dinner pass holders) and wear grip-soled winter boots for snowcat and cable-car platforms, using the heated indoor cloakroom if you bring dress shoes.',
  ch4H2: 'Valtellina Ski Packages: 3 & 4 Nights with Lodging, Skipass & 2,000m Chalet Galas',
  ch4H3a: 'Aprica World Winter Week, Bormio Le Orchidee & Valmalenco Baita Campanacci',
  ch4P1: 'Travelers departing from Milan who want lodging, lift passes, and New Year’s Eve bundled into one fixed price can choose among three Valtellina packages. In Aprica, World Winter Week (Dec 29 - Jan 2 or Dec 30 - Jan 3, from €529 early tier and €579 standard tier) bundles 4 nights in residences by the Baradello and Palabione lifts, a 3-day skipass, daily slope-side après-ski, and the NYE party.',
  ch4P2: 'In Bormio / Valdidentro, the 3-night stay at Residence Le Orchidee (Dec 30 - Jan 2) starts at €359 per person near the Bormio 2000 slopes and thermal spas, with an optional +€120 NYE Gala Dinner & Party add-on. In Chiesa in Valmalenco, the €479 package pairs 3 nights in a hotel or apartment with the December 31 Gala Dinner at Baita Campanacci at 2,000 meters on Alpe Palù, including round-trip night rides on the Snow Eagle cable car.',
  ch4H3b: 'Instant Online Checkout (+20%) vs 0%-Fee Bank Transfer via WhatsApp',
  ch4P3: 'Confirmed individual passes and package deposits can be purchased immediately on /single-pass by card or split into 3 or 4 interest-free installments via Klarna, Scalapay, Affirm, or Afterpay (+20% Concierge Service & Transaction Fees), or settled by 0%-fee bank transfer arranged directly with our WhatsApp Concierge at +39 351 912 7047.',
  mapHeading: 'Interactive Map: Italian Alps Nightlife & Après-Ski Corridor',
  mapSubtitle: 'Direct motorway and alpine pass connections from Milan to Courmayeur, Cervinia, Valtellina, Madonna di Campiglio, and Cortina d’Ampezzo.',
  faqHeading: 'Frequently Asked Questions: Alpine Après-Ski, Chalet Galas & Ski Packages',
  faqs: [
    {
      q: 'How do online fees on /single-pass compare with WhatsApp bank transfer?',
      a: 'Online card and installment checkouts (Klarna, Scalapay, Affirm, Afterpay) on /single-pass carry a uniform +20% Concierge Service & Transaction Fees (20%) with instant digital confirmation. Direct bank transfers arranged through our WhatsApp Concierge (+39 351 912 7047) carry 0% commission on official rate-card prices.',
    },
    {
      q: 'Are the Cortina Faloria cable car and Cervinia snowcat transfers included?',
      a: 'Yes: round-trip Faloria cable car rides are included in both the €550 Gala Dinner and €150 After-Dinner pass at Super G Cortina (2,123 m); round-trip Cretaz snowcat transport is included in the €450 Gala Dinner at Super G Cervinia (2,050 m); and round-trip Snow Eagle cable car transport is included in the €479 Baita Campanacci package in Valmalenco (2,000 m).',
    },
    {
      q: 'What is the minimum age at Zangola Club, Super G, and The Box Courmayeur?',
      a: 'Zangola Club in Madonna di Campiglio enforces a strict 21+ door policy with physical ID. Super G requires 21+ for night club sessions and VIP tables, The Box Courmayeur welcomes 20+, and Aprica World Winter Week admits 18+ (plus ages 16-17 with a signed parental waiver).',
    },
    {
      q: 'Can I book a single night in Courmayeur or Campiglio without a hotel package?',
      a: 'Yes: all 10 nights at The Box Courmayeur (Dec 4 - Jan 2), all 8 Super G Campiglio dates, Zangola Club nights, and all 5 Super G Cortina dates can be booked individually as entry passes or VIP bottle tables.',
    },
    {
      q: 'What is included in the €529 Aprica World Winter Week package?',
      a: 'It includes 4 nights of apartment/residence lodging in Aprica (Dec 29 - Jan 2 or Dec 30 - Jan 3), a 3-day Aprica-Corteno skipass, daily slope-side après-ski events, the December 31 New Year’s Eve party, and on-site staff assistance.',
    },
    {
      q: 'Can our group split a VIP table or ski package across installments?',
      a: 'Yes: each guest can purchase their individual pass or deposit on /single-pass using 3 or 4 interest-free installments, or your group leader can coordinate a 0%-fee bank transfer via WhatsApp at +39 351 912 7047.',
    },
    {
      q: 'What dress code works best for high-altitude chalet dinners and clubs?',
      a: 'Mountain Chic or Alpine Black Tie is recommended on December 31, paired with waterproof grip-soled winter boots for cable car and snowcat boarding; heated indoor cloakrooms are available inside the venues.',
    },
    {
      q: 'How early should we reserve tables and rooms for December 26 to January 5?',
      a: 'Peak Christmas-to-Epiphany dates sell out front-row VIP booths and slope-side apartments by early December; message +39 351 912 7047 on WhatsApp to lock live availability.',
    },
  ],
};

interface MiniAlpineLangSeed {
  breadcrumb: string;
  h1: string;
  lead: string;
  quickAnswer: string;
  bookWaCta: string;
  singlePassCta: string;
  allCapodannoCta: string;
  toc: [string, string, string, string, string, string];
  explorerHeading: string;
  explorerSubtitle: string;
  filters: [string, string, string, string, string, string];
  nyeHeading: string;
  nyeSubtitle: string;
  datedHeading: string;
  datedSubtitle: string;
  badges: [string, string, string, string];
  matrixHeading: string;
  matrixSubtitle: string;
  cols: [string, string, string, string, string, string];
  guideHeading: string;
  guideSubtitle: string;
  chTitles: [string, string, string, string];
  chSubA: [string, string, string, string];
  chSubB: [string, string, string, string];
  chProse: [string, string, string, string];
  mapHeading: string;
  mapSubtitle: string;
  faqHeading: string;
  faqPairs: Array<[string, string]>;
}

const OTHER_33_SEEDS: Record<Exclude<LocaleCode, 'it' | 'en'>, MiniAlpineLangSeed> = {
  es: {
    breadcrumb: 'Alpes, Après-Ski y Nochevieja 2027',
    h1: 'Invierno en los Alpes 2026/2027: 34 Eventos de Après-Ski, Clubes y Nochevieja',
    lead: 'Compara las 10 noches de The Box Courmayeur, los almuerzos cantados y sesiones de Super G y Zangola en Madonna di Campiglio, el teleférico Faloria en Cortina, la oruga de nieve en Cervinia y los paquetes con forfait en Valtellina.',
    quickAnswer: 'Guía oficial con 34 eventos alpinos verificados: 9 galas y estancias de Nochevieja 2027 y 25 fiestas del 4 de diciembre al 5 de enero. Compra pases online en /single-pass con tarjeta o plazos sin intereses (+20% Concierge Service & Transaction Fees) o reserva por transferencia sin comisiones en WhatsApp +39 351 912 7047.',
    bookWaCta: 'Reservar por WhatsApp (0% Transferencia)',
    singlePassCta: 'Comprar Pases Online (/single-pass)',
    allCapodannoCta: 'Las 141 Fiestas Nochevieja 2027',
    toc: ['Filtrar por Estación Alpina (34)', '9 Nocheviejas en los Alpes 2027', '25 Noches de Diciembre y Enero', 'Tabla de Altitud, Acceso y Precios', 'Guía de los 4 Valles Alpinos', 'Mapa Alpino y Preguntas'],
    explorerHeading: 'Explora los 34 Eventos de Invierno por Estación',
    explorerSubtitle: 'Filtra Courmayeur, Madonna di Campiglio, Cortina y Cervinia o Valtellina en los carruseles horizontales.',
    filters: ['Todos los Alpes', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina y Cervinia', 'Valtellina y Alta Cota', 'eventos alpinos activos'],
    nyeHeading: 'Nochevieja 2027 en la Montaña: 9 Galas y Paquetes con Forfait',
    nyeSubtitle: 'Clubes icónicos al pie del Mont Blanc y los Dolomitas, refugios a 2.000 metros y paquetes de esquí en Valtellina.',
    datedHeading: 'Calendario Diciembre 2026 y Enero 2027: 25 Noches Confirmadas',
    datedSubtitle: 'Todas las fechas del 4 de diciembre al 5 de enero en The Box Courmayeur, Super G Campiglio, Zangola y Super G Cortina.',
    badges: ['Nochevieja 2027', 'Invierno 26/27', 'Ficha y Precios', 'No hay eventos para este filtro.'],
    matrixHeading: 'Comparativa de Estaciones: Altitud, Remontes, Edad y Tarifas',
    matrixSubtitle: 'Consulta teleféricos nocturnos, orugas de nieve, edad mínima y precios oficiales 2027.',
    cols: ['Club / Paquete', 'Estación', 'Altitud y Acceso', 'Público y Estilo', 'Tarifas 2027', 'Fechas Activas'],
    guideHeading: 'Cómo Elegir entre Courmayeur, Campiglio, Cortina, Cervinia y Valtellina',
    guideSubtitle: 'Logística nocturna en alta montaña, horarios de subida, acceso 21+ y presupuesto real.',
    chTitles: ['Courmayeur y Mont Blanc: 10 Noches en The Box del 4 Dic al 2 Ene', 'Madonna di Campiglio: Super G en Pista y Zangola Club 21+', 'Cortina Faloria (2.123 m) y Cervinia (2.050 m) en Teleférico y Oruga', 'Valtellina: Paquetes de 3 y 4 Noches en Aprica, Bormio y Valmalenco'],
    chSubA: ['Calendario Completo junto a Via Roma por la A5', 'Almuerzo Cantado, Après-Ski y DJs en los Dolomitas', 'Subida Nocturna Incluida a Más de 2.000 Metros', 'Alojamiento, Forfait y Cena en Refugio a 2.000 Metros'],
    chSubB: ['Mesas VIP y Entrada de Nochevieja en The Box', 'Cena de Gala o Entrada After Dinner el 31 de Diciembre', 'Horarios de Embarque y Calzado de Nieve', 'Pago Online a Plazos (+20%) o Transferencia 0%'],
    chProse: [
      'A dos horas de Milán por la autopista A5, The Box Courmayeur (Via Regionale 39) ofrece diez noches confirmadas entre el puente de diciembre (4, 5 y 6 de diciembre) y las vacaciones de Navidad del 26 de diciembre al 2 de enero con formatos como VidaLoca, SAD&KIID, Tutta colpa di ABBA y 2000 Wonderland. Las mesas empiezan en 300 € en fechas ordinarias y el 31 de diciembre la entrada cuesta 80 € (mesas VIP de 1.000 € a 6.000 €).',
      'En Madonna di Campiglio conviven Super G en la pista 3-Tre a 1.750 metros (8 fechas del 5 de diciembre al 4 de enero con Bresh, Ilario Alicante, Il Pagante, Seth Troxler y Tedua; cena de Nochevieja 500 €, after dinner 150 €, mesas 1.500 - 15.000 €) y el histórico Zangola Club con acceso estricto 21+ y fiesta MAZAY el 31 de diciembre desde 130 €.',
      'En Cortina d’Ampezzo, Super G celebra 5 fechas de invierno y la gala de Nochevieja en el Rifugio Faloria a 2.123 metros con teleférico ida y vuelta incluido (cena 550 €, after dinner 150 €). En Breuil-Cervinia, la cena de Nochevieja a 2.050 metros en Plan Maison (450 €) incluye subida y bajada en oruga de nieve desde Cretaz.',
      'Para grupos que buscan alojamiento y esquí incluidos desde Milán, Aprica World Winter Week ofrece 4 noches + 3 días de forfait + fiesta desde 529 € (tramo estándar 579 €), Bormio Residence Le Orchidee ofrece 3 noches desde 359 € (+120 € cena y fiesta) y Baita Campanacci en Chiesa in Valmalenco ofrece 3 noches + cena a 2.000 m con teleférico Snow Eagle por 479 €.',
    ],
    mapHeading: 'Mapa de las Estaciones Alpinas desde Milán',
    mapSubtitle: 'Conexiones rápidas hacia Courmayeur, Cervinia, Valtellina, Madonna di Campiglio y Cortina.',
    faqHeading: 'Preguntas sobre Après-Ski, Mesas VIP y Nochevieja en los Alpes',
    faqPairs: [
      ['¿Qué diferencia hay entre pagar en /single-pass o por transferencia en WhatsApp?', 'En /single-pass puedes pagar al instante con tarjeta o en 3/4 cuotas sin intereses con un +20% de Concierge Service & Transaction Fees (20%); por transferencia bancaria en WhatsApp (+39 351 912 7047) la comisión es del 0%.'],
      ['¿Están incluidos el teleférico de Cortina y la oruga de nieve de Cervinia?', 'Sí, el teleférico Faloria en Cortina, la oruga desde Cretaz en Cervinia y el teleférico Snow Eagle en Valmalenco están incluidos en las tarifas oficiales indicadas.'],
      ['¿Cuál es la edad mínima en Zangola, Super G y The Box?', 'Zangola aplica 21+ estricto con documento original, Super G 21+ en noche, The Box 20+ y Aprica World Winter Week 18+ (16-17 con autorización paterna firmada).'],
      ['¿Puedo reservar una sola noche sin hotel?', 'Sí, las 10 fechas de The Box Courmayeur y todas las noches de Super G y Zangola se reservan individualmente por pase o mesa VIP.'],
    ],
  },
  fr: {
    breadcrumb: 'Alpes, Après-Ski et Nouvel An 2027',
    h1: 'Hiver dans les Alpes 2026/2027 : 34 Soirées Après-Ski, Clubs et Réveillon',
    lead: 'Comparez les 10 soirées de The Box Courmayeur, les déjeuners chantés et DJ sets de Super G et Zangola à Madonna di Campiglio, le téléphérique Faloria à Cortina, la dameuse à Cervinia et les séjours ski en Valtellina.',
    quickAnswer: 'Ce portail réunit 34 événements alpins vérifiés : 9 réveillons et séjours du Nouvel An 2027 ainsi que 25 soirées du 4 décembre au 5 janvier. Réservez vos pass sur /single-pass par carte ou en 3/4 fois sans frais (+20% Concierge Service & Transaction Fees) ou par virement bancaire à 0% de frais via WhatsApp +39 351 912 7047.',
    bookWaCta: 'Réserver sur WhatsApp (0% Virement)',
    singlePassCta: 'Acheter un Pass (/single-pass)',
    allCapodannoCta: 'Les 141 Réveillons 2027',
    toc: ['Filtrer par Station Alpine (34)', '9 Réveillons dans les Alpes 2027', '25 Soirées Décembre et Janvier', 'Tableau Altitude, Accès et Tarifs', 'Guide des 4 Vallées Alpines', 'Carte Alpine et Questions'],
    explorerHeading: 'Parcourir les 34 Soirées d’Hiver par Station',
    explorerSubtitle: 'Sélectionnez Courmayeur, Madonna di Campiglio, Cortina & Cervinia ou la Valtellina dans les carrousels.',
    filters: ['Toutes les Alpes', 'Courmayeur · Mont-Blanc', 'Madonna di Campiglio', 'Cortina & Cervinia', 'Valtellina & Haute Altitude', 'soirées alpines affichées'],
    nyeHeading: 'Nouvel An 2027 à la Montagne : 9 Galas et Séjours Tout Compris',
    nyeSubtitle: 'Clubs au pied du Mont-Blanc et des Dolomites, refuges à 2 000 mètres et séjours ski + soirée en Valtellina.',
    datedHeading: 'Calendrier Décembre 2026 et Janvier 2027 : 25 Dates Confirmées',
    datedSubtitle: 'Toutes les ouvertures du 4 décembre au 5 janvier chez The Box Courmayeur, Super G Campiglio, Zangola et Super G Cortina.',
    badges: ['Réveillon 2027', 'Hiver 26/27', 'Détails & Tarifs', 'Aucune soirée pour ce filtre.'],
    matrixHeading: 'Comparatif des Stations : Altitude, Remontées, Public et Prix',
    matrixSubtitle: 'Vérifiez les remontées nocturnes incluses, l’âge requis et les tarifs officiels 2027.',
    cols: ['Lieu / Formule', 'Station', 'Altitude & Accès', 'Public & Tenue', 'Tarifs 2027', 'Dates Actives'],
    guideHeading: 'Choisir entre Courmayeur, Campiglio, Cortina, Cervinia et la Valtellina',
    guideSubtitle: 'Accès nocturne en altitude, horaires des téléphériques, sélection 21+ et budget détaillé.',
    chTitles: ['Courmayeur & Mont-Blanc : 10 Nuits chez The Box du 4 Déc au 2 Jan', 'Madonna di Campiglio : Super G sur Piste et Zangola Club 21+', 'Cortina Faloria (2 123 m) et Cervinia (2 050 m) en Téléphérique et Dameuse', 'Valtellina : Séjours 3 et 4 Nuits à Aprica, Bormio et Valmalenco'],
    chSubA: ['Programmation Complète près de Via Roma par l’A5', 'Déjeuner Chanté, Après-Ski et Guests dans les Dolomites', 'Montée Nocturne Incluse au-dessus de 2 000 Mètres', 'Hébergement, Forfait Ski et Dîner en Chalet d’Altitude'],
    chSubB: ['Tables VIP et Entrée du 31 Décembre chez The Box', 'Dîner Servi ou Pass After Dinner le Soir du Réveillon', 'Créneaux d’Embarquement et Chaussures d’Hiver', 'Paiement en Ligne (+20%) ou Virement Bancaire 0%'],
    chProse: [
      'À deux heures de Milan par l’autoroute A5, The Box Courmayeur (Via Regionale 39) aligne dix soirées du 4 décembre au 2 janvier avec VidaLoca, SAD&KIID, Tutta colpa di ABBA et 2000 Wonderland. Les tables débutent à 300 € sur les dates régulières et l’entrée du 31 décembre est à 80 € (tables VIP de 1 000 € à 6 000 €).',
      'À Madonna di Campiglio, Super G anime la piste 3-Tre à 1 750 mètres sur 8 dates avec Bresh, Ilario Alicante, Il Pagante, Seth Troxler et Tedua (dîner du 31/12 à 500 €, after dinner 150 €, tables 1 500 - 15 000 €), tandis que le Zangola Club applique une sélection stricte 21+ avec le réveillon MAZAY dès 130 €.',
      'À Cortina d’Ampezzo, Super G investit le Rifugio Faloria à 2 123 mètres avec téléphérique A/R inclus (dîner 550 €, after dinner 150 €). À Breuil-Cervinia, le dîner du 31 décembre à Plan Maison (450 €) inclut la montée en dameuse depuis Cretaz.',
      'En Valtellina, Aprica World Winter Week réunit 4 nuits + forfait 3 jours + soirée dès 529 € (palier 579 €), Bormio Residence Le Orchidee propose 3 nuits dès 359 € (+120 € dîner et fête) et Baita Campanacci à Chiesa in Valmalenco inclut 3 nuits + dîner à 2 000 m + téléphérique Snow Eagle à 479 €.',
    ],
    mapHeading: 'Carte des Stations Alpines Reliées à Milan',
    mapSubtitle: 'Itinéraires directs vers Courmayeur, Cervinia, la Valtellina, Madonna di Campiglio et Cortina.',
    faqHeading: 'Questions sur l’Après-Ski, les Tables VIP et le Nouvel An dans les Alpes',
    faqPairs: [
      ['Quelle différence entre le paiement sur /single-pass et le virement WhatsApp ?', 'L’achat immédiat par carte ou en 3/4 fois sur /single-pass inclut +20% de Concierge Service & Transaction Fees (20%), tandis que le virement bancaire via WhatsApp (+39 351 912 7047) est à 0% de commission.'],
      ['Le téléphérique de Cortina et la dameuse de Cervinia sont-ils compris ?', 'Oui, les montées A/R en téléphérique Faloria à Cortina, en dameuse à Cervinia et en Snow Eagle à Valmalenco sont incluses dans les formules officielles.'],
      ['Quel âge minimum pour Zangola, Super G et The Box ?', '21+ strict avec pièce d’identité au Zangola, 21+ en soirée chez Super G, 20+ chez The Box Courmayeur et 18+ à Aprica World Winter Week.'],
      ['Puis-je réserver une seule soirée sans hôtel ?', 'Oui, chacune des 25 dates de décembre-janvier et les soirées club du 31 décembre sont réservables à l’unité.'],
    ],
  },
  de: {
    breadcrumb: 'Alpen, Après-Ski & Silvester 2027',
    h1: 'Winter in den Alpen 2026/2027: 34 Après-Ski-, Club- und Silvester-Events',
    lead: 'Vergleichen Sie 10 Clubnächte im The Box Courmayeur, Singing Lunches und Top-DJs im Super G und Zangola in Madonna di Campiglio, Seilbahn-Galas in Cortina, Pistenbully-Dinner in Cervinia und Skipass-Pakete im Veltlin.',
    quickAnswer: 'Dieser Alpen-Hub bündelt 34 geprüfte Winter-Events: 9 Silvester-Galas und Ski-Pakete 2027 sowie 25 Termine vom 4. Dezember bis 5. Januar. Pässe online auf /single-pass per Karte oder zinsloser Ratenzahlung (+20% Concierge Service & Transaction Fees) buchen oder per gebührenfreier Banküberweisung (0%) über WhatsApp +39 351 912 7047 reservieren.',
    bookWaCta: 'Per WhatsApp reservieren (0% Überweisung)',
    singlePassCta: 'Pässe online kaufen (/single-pass)',
    allCapodannoCta: 'Alle 141 Silvester-Events 2027',
    toc: ['Nach Alpenort filtern (34)', '9 Silvester-Galas in den Alpen 2027', '25 Termine im Dezember & Januar', 'Vergleichstabelle Höhe, Anreise & Preise', 'Ratgeber zu den 4 Alpentälern', 'Alpenkarte & Antworten'],
    explorerHeading: 'Alle 34 Winter-Events nach Ferienort filtern',
    explorerSubtitle: 'Wählen Sie Courmayeur, Madonna di Campiglio, Cortina & Cervinia oder das Veltlin in den Karussells.',
    filters: ['Alle Alpenorte', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina & Cervinia', 'Veltlin & Hochalpen', 'aktive Alpen-Events angezeigt'],
    nyeHeading: 'Silvester 2027 in den Bergen: 9 Club-Galas & Ski-Reisen',
    nyeSubtitle: 'Spitzenclubs am Mont Blanc und in den Dolomiten, Hütten auf 2.000 Metern und mehrtägige Skipakete im Veltlin.',
    datedHeading: 'Kalender Dezember 2026 & Januar 2027: 25 Bestätigte Partynächte',
    datedSubtitle: 'Alle Termine vom 4. Dezember bis 5. Januar im The Box Courmayeur, Super G Campiglio, Zangola und Super G Cortina.',
    badges: ['Silvester 2027', 'Winter 26/27', 'Infos & Preise', 'Keine Events für diesen Filter.'],
    matrixHeading: 'Stationsvergleich: Seehöhe, Bergbahn, Mindestalter & Preise',
    matrixSubtitle: 'Prüfen Sie enthaltene Seilbahn- oder Pistenbully-Fahrten, Altersgrenzen und offizielle Preise 2027.',
    cols: ['Club / Paket', 'Ferienort', 'Höhe & Transfer', 'Publikum & Stil', 'Preise 2027', 'Termine'],
    guideHeading: 'Entscheidungshilfe: Courmayeur, Campiglio, Cortina, Cervinia & Veltlin',
    guideSubtitle: 'Abendliche Bergtransfers, Seilbahnzeiten, Einlass ab 21 Jahren und transparente Budgetplanung.',
    chTitles: ['Courmayeur & Mont Blanc: 10 Nächte im The Box vom 4. Dez bis 2. Jan', 'Madonna di Campiglio: Super G an der Piste & Zangola Club 21+', 'Cortina Faloria (2.123 m) & Cervinia (2.050 m) per Seilbahn & Pistenbully', 'Veltlin: 3- und 4-Nächte-Pakete in Aprica, Bormio & Valmalenco'],
    chSubA: ['Komplettes Ferienprogramm nahe der Via Roma', 'Singing Lunch, Après-Ski & Internationale DJs', 'Inklusive Nachtauffahrt über 2.000 Meter', 'Unterkunft, Skipass & Hütten-Silvester aus einer Hand'],
    chSubB: ['VIP-Tische & Silvester-Eintritt im The Box', 'Galadinner oder After-Dinner-Ticket am 31. Dezember', 'Einstiegszeiten & Winterschuhe im Hochgebirge', 'Online-Ratenzahlung (+20%) oder 0%-Banküberweisung'],
    chProse: [
      'Zwei Autostunden über die A5 von Mailand entfernt bietet The Box Courmayeur (Via Regionale 39) zehn bestätigte Partynächte vom 4. Dezember bis 2. Januar mit Formaten wie VidaLoca, SAD&KIID, Tutta colpa di ABBA und 2000 Wonderland. Reguläre VIP-Tische starten ab 300 €, an Silvester liegt der Eintritt bei 80 € (VIP-Tische 1.000 € bis 6.000 €).',
      'In Madonna di Campiglio verbindet Super G auf 1.750 Metern acht Spitzentermine mit Bresh, Ilario Alicante, Il Pagante, Seth Troxler und Tedua (Silvester-Dinner 500 €, After-Dinner 150 €, Tische 1.500 - 15.000 €), während der Zangola Club strikten Einlass ab 21+ und das MAZAY-Silvester ab 130 € bietet.',
      'In Cortina d’Ampezzo feiert Super G im Rifugio Faloria auf 2.123 Metern inklusive Hin- und Rückfahrt mit der Faloria-Seilbahn (Dinner 550 €, After-Dinner 150 €). In Breuil-Cervinia umfasst das Silvester-Dinner auf 2.050 Metern in Plan Maison (450 €) den Pistenbully-Transfer ab Cretaz.',
      'Im Veltlin bündelt die Aprica World Winter Week 4 Nächte + 3-Tage-Skipass + Silvesterparty ab 529 € (Standardstufe 579 €), Bormio Residence Le Orchidee bietet 3 Nächte ab 359 € (+120 € Dinner & Party) und die Baita Campanacci in Valmalenco kombiniert 3 Nächte + Hütten-Galadinner auf 2.000 m + Snow-Eagle-Seilbahn für 479 €.',
    ],
    mapHeading: 'Karte der Alpen-Standorte ab Mailand',
    mapSubtitle: 'Schnelle Anbindung nach Courmayeur, Cervinia, ins Veltlin, nach Madonna di Campiglio und Cortina.',
    faqHeading: 'Antworten zu Après-Ski, VIP-Tischen & Silvester in den Alpen',
    faqPairs: [
      ['Wie unterscheiden sich /single-pass und Überweisung per WhatsApp?', 'Auf /single-pass zahlen Sie sofort per Karte oder in 3/4 zinslosen Raten zuzüglich +20% Concierge Service & Transaction Fees (20%); per Banküberweisung über WhatsApp (+39 351 912 7047) fällt 0% Gebühr an.'],
      ['Sind Seilbahn in Cortina und Pistenbully in Cervinia inklusive?', 'Ja, die Hin- und Rückfahrten mit der Faloria-Seilbahn, dem Pistenbully ab Cretaz und der Snow-Eagle-Bahn in Valmalenco sind im offiziellen Preis enthalten.'],
      ['Welches Mindestalter gilt im Zangola, Super G und The Box?', 'Zangola verlangt strikt 21+ mit Originalausweis, Super G abends 21+, The Box 20+ und Aprica World Winter Week 18+ (16-17 mit Elternvollmacht).'],
      ['Kann ich einzelne Clubnächte ohne Hotel buchen?', 'Ja, alle 25 Termine im Dezember/Januar sowie die Clubpässe und VIP-Tische an Silvester sind einzeln buchbar.'],
    ],
  },
  pt: {
    breadcrumb: 'Alpes, Après-Ski e Réveillon 2027',
    h1: 'Inverno nos Alpes 2026/2027: 34 Festas de Après-Ski, Clubes e Réveillon',
    lead: 'Compare as 10 noites do The Box Courmayeur, os almoços cantados e DJs do Super G e Zangola em Madonna di Campiglio, o teleférico Faloria em Cortina, o snowcat em Cervinia e os pacotes com skipass na Valtellina.',
    quickAnswer: 'Guia oficial com 34 eventos alpinos verificados: 9 festas e pacotes de Réveillon 2027 e 25 noites de 4 de dezembro a 5 de janeiro. Compre passes em /single-pass com cartão ou parcelamento sem juros (+20% Concierge Service & Transaction Fees) ou reserve via transferência bancária com 0% de taxa no WhatsApp +39 351 912 7047.',
    bookWaCta: 'Reservar no WhatsApp (0% Transferência)',
    singlePassCta: 'Comprar Passes (/single-pass)',
    allCapodannoCta: 'Todos os 141 Réveillons 2027',
    toc: ['Filtrar por Destino Alpino (34)', '9 Réveillons nos Alpes 2027', '25 Noites de Dezembro e Janeiro', 'Tabela de Altitude, Acesso e Preços', 'Guia dos 4 Vales Alpinos', 'Mapa Alpino e Dúvidas'],
    explorerHeading: 'Explore os 34 Eventos de Inverno por Estação',
    explorerSubtitle: 'Selecione Courmayeur, Madonna di Campiglio, Cortina & Cervinia ou Valtellina nos carrosséis.',
    filters: ['Todos os Alpes', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina e Cervinia', 'Valtellina e Alta Montanha', 'eventos alpinos ativos'],
    nyeHeading: 'Réveillon 2027 na Neve: 9 Galas e Pacotes de Hospedagem',
    nyeSubtitle: 'Clubes aos pés do Mont Blanc e das Dolomitas, chalés a 2.000 metros e pacotes completos na Valtellina.',
    datedHeading: 'Agenda Dezembro 2026 e Janeiro 2027: 25 Noites Confirmadas',
    datedSubtitle: 'Todas as aberturas de 4 de dezembro a 5 de janeiro no The Box Courmayeur, Super G Campiglio, Zangola e Super G Cortina.',
    badges: ['Réveillon 2027', 'Inverno 26/27', 'Detalhes e Preços', 'Nenhum evento para este filtro.'],
    matrixHeading: 'Comparativo das Estações: Altitude, Teleféricos, Idade e Tarifas',
    matrixSubtitle: 'Confira subidas noturnas incluídas, faixa etária e valores oficiais para 2027.',
    cols: ['Clube / Pacote', 'Estação', 'Altitude e Acesso', 'Público e Traje', 'Tarifas 2027', 'Datas Ativas'],
    guideHeading: 'Como Escolher entre Courmayeur, Campiglio, Cortina, Cervinia e Valtellina',
    guideSubtitle: 'Logística noturna na neve, horários de embarque, seleção 21+ e planejamento de orçamento.',
    chTitles: ['Courmayeur e Mont Blanc: 10 Noites no The Box de 4 Dez a 2 Jan', 'Madonna di Campiglio: Super G na Pista e Zangola Club 21+', 'Cortina Faloria (2.123 m) e Cervinia (2.050 m) de Teleférico e Snowcat', 'Valtellina: Pacotes de 3 e 4 Noites em Aprica, Bormio e Valmalenco'],
    chSubA: ['Programação Completa perto da Via Roma pela A5', 'Almoço Cantado, Après-Ski e Grandes DJs', 'Subida Noturna Incluída Acima de 2.000 Metros', 'Hospedagem, Skipass e Ceia em Chalé de Altitude'],
    chSubB: ['Mesas VIP e Ingresso de Réveillon no The Box', 'Ceia Servida ou Ingresso After Dinner em 31 de Dezembro', 'Horários de Embarque e Calçado de Inverno', 'Compra Online Parcelada (+20%) ou Transferência 0%'],
    chProse: [
      'A duas horas de Milão pela rodovia A5, o The Box Courmayeur (Via Regionale 39) realiza dez noites entre 4 de dezembro e 2 de janeiro com VidaLoca, SAD&KIID, Tutta colpa di ABBA e 2000 Wonderland. Mesas regulares partem de 300 € e no dia 31 de dezembro o ingresso custa 80 € (mesas VIP de 1.000 € a 6.000 €).',
      'Em Madonna di Campiglio, o Super G na pista 3-Tre a 1.750 metros reúne 8 datas com Bresh, Ilario Alicante, Il Pagante, Seth Troxler e Tedua (ceia 500 €, after dinner 150 €, mesas 1.500 - 15.000 €), enquanto o Zangola Club mantém seleção 21+ rigorosa e Réveillon MAZAY a partir de 130 €.',
      'Em Cortina d’Ampezzo, o Super G ocupa o Rifugio Faloria a 2.123 metros com teleférico ida e volta incluído (ceia 550 €, after dinner 150 €). Em Breuil-Cervinia, a ceia de 31 de dezembro a 2.050 metros em Plan Maison (450 €) inclui subida em snowcat a partir de Cretaz.',
      'Na Valtellina, a Aprica World Winter Week reúne 4 noites + skipass de 3 dias + festa a partir de 529 € (lote padrão 579 €), o Residence Le Orchidee em Bormio parte de 359 € por 3 noites (+120 € ceia e festa) e a Baita Campanacci em Valmalenco inclui 3 noites + ceia a 2.000 m + teleférico Snow Eagle por 479 €.',
    ],
    mapHeading: 'Mapa das Estações Alpinas a Partir de Milão',
    mapSubtitle: 'Rotas diretas para Courmayeur, Cervinia, Valtellina, Madonna di Campiglio e Cortina.',
    faqHeading: 'Dúvidas sobre Après-Ski, Mesas VIP e Réveillon nos Alpes',
    faqPairs: [
      ['Qual a diferença entre comprar em /single-pass ou via transferência no WhatsApp?', 'Em /single-pass o pagamento por cartão ou em 3/4 parcelas sem juros inclui +20% de Concierge Service & Transaction Fees (20%); por transferência bancária via WhatsApp (+39 351 912 7047) a taxa é 0%.'],
      ['O teleférico de Cortina e o snowcat de Cervinia estão incluídos?', 'Sim, o teleférico Faloria em Cortina, o snowcat em Cervinia e o teleférico Snow Eagle em Valmalenco estão incluídos nos valores oficiais.'],
      ['Qual a idade mínima no Zangola, Super G e The Box?', 'Zangola exige 21+ com documento original, Super G 21+ à noite, The Box 20+ e Aprica World Winter Week 18+ (16-17 com autorização assinada pelos pais).'],
      ['Posso reservar apenas uma noite sem pacote de hotel?', 'Sim, todas as 25 datas de dezembro e janeiro e os ingressos ou mesas de 31 de dezembro podem ser reservados separadamente.'],
    ],
  },
  nl: buildCompactSeed('Alpen, Après-Ski & Oud en Nieuw 2027', 'Winter in de Alpen 2026/2027: 34 Après-Ski, Club- en Oud & Nieuw-Events', 'Reserveer via WhatsApp (0% Overboeking)', 'Koop Passes (/single-pass)', 'Alle 141 Oud & Nieuw Events', ['Filter op Skigebied (34)', '9 Oud & Nieuw Galas in de Alpen', '25 Avonden in December & Januari', 'Vergelijkingstabel Hoogte & Prijzen', 'Gids voor de 4 Alpenvalleien', 'Alpenkaart & Vragen'], 'Bekijk alle 34 Winterfeesten per Skigebied', ['Alle Alpen', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina & Cervinia', 'Valtellina & Hooggebergte', 'actieve alpenfeesten'], 'Oud & Nieuw 2027 in de Bergen: 9 Clubgala’s & Skireizen', 'Kalender December 2026 & Januari 2027: 25 Bevestigde Avonden', ['Oud & Nieuw 2027', 'Winter 26/27', 'Info & Prijzen', 'Geen evenementen gevonden.'], 'Vergelijking Skigebieden: Hoogte, Liften, Leeftijd & Prijzen', ['Club / Pakket', 'Skigebied', 'Hoogte & Lift', 'Publiek', 'Prijzen 2027', 'Data'], 'Keuzegids: Courmayeur, Campiglio, Cortina, Cervinia & Valtellina', 'Interactieve Kaart van de Italiaanse Alpen', 'Vragen en Antwoorden over Alpen Après-Ski & VIP-Tafels'),
  ru: buildCompactSeed('Альпы, Апре-Ски и Новый Год 2027', 'Зима в Альпах 2026/2027: 34 Вечеринки Апре-Ски, Клубы и Новый Год', 'Бронь в WhatsApp (0% перевод)', 'Купить пассы (/single-pass)', 'Все 141 Новогодние Вечеринки', ['Фильтр по курортам (34)', '9 Новогодних Гала в Альпах', '25 Вечеринок Декабря и Января', 'Таблица высот, подъёмников и цен', 'Гид по 4 альпийским долинам', 'Карта Альп и ответы'], 'Все 34 Зимних События по Курортам', ['Все Альпы', 'Курмайор · Монблан', 'Мадонна-ди-Кампильо', 'Кортина и Червиния', 'Вальтеллина и Высокогорье', 'активных событий в Альпах'], 'Новый Год 2027 в Горах: 9 Гала-Вечеров и Ски-Туров', 'Календарь Декабрь 2026 и Январь 2027: 25 Подтверждённых Дат', ['Новый Год 2027', 'Зима 26/27', 'Цены и детали', 'Нет событий по выбранному фильтру.'], 'Сравнение курортов: высота, трансфер, возраст и цены', ['Клуб / Пакет', 'Курорт', 'Высота и подъём', 'Публика', 'Цены 2027', 'Даты'], 'Гид по выбору: Курмайор, Кампильо, Кортина, Червиния и Вальтеллина', 'Карта альпийских курортов рядом с Миланом', 'Вопросы и ответы об апре-ски, VIP-столах и Новом годе в Альпах'),
  tr: buildCompactSeed('Alpler, Après-Ski ve Yılbaşı 2027', 'Alplerde Kış 2026/2027: 34 Après-Ski, Dağ Kulübü ve Yılbaşı Etkinliği', 'WhatsApp Rezervasyon (0% Havale)', 'Online Pass Al (/single-pass)', 'Tüm 141 Yılbaşı Partisi', ['Kayak Merkezine Göre Filtrele (34)', 'Alplerde 9 Yılbaşı Galası', '25 Aralık ve Ocak Gecesi', 'Rakım, Teleferik ve Fiyat Tablosu', '4 Alp Vadisi Rehberi', 'Alp Haritası ve Sorular'], 'Kayak Merkezine Göre 34 Kış Etkinliğini Keşfet', ['Tüm Alpler', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina ve Cervinia', 'Valtellina ve Yüksek Rakım', 'aktif Alp etkinliği'], 'Dağda Yılbaşı 2027: 9 Kulüp Galası ve Kayak Paketi', 'Aralık 2026 ve Ocak 2027 Takvimi: 25 Onaylı Gece', ['Yılbaşı 2027', 'Kış 26/27', 'Detay ve Fiyat', 'Bu filtre için etkinlik yok.'], 'Merkez Karşılaştırması: Rakım, Ulaşım, Yaş Sınırı ve Fiyatlar', ['Mekan / Paket', 'Merkez', 'Rakım ve Ulaşım', 'Kitle', '2027 Fiyatları', 'Tarihler'], 'Courmayeur, Campiglio, Cortina, Cervinia ve Valtellina Rehberi', 'Milano Çıkışlı İtalyan Alpleri Haritası', 'Alp Après-Ski, VIP Masa ve Yılbaşı Hakkında Sorular'),
  zh: buildCompactSeed('阿尔卑斯雪后派对与2027跨年', '2026/2027阿尔卑斯冬季指南：34场雪后派对、高山夜店与跨年晚宴', 'WhatsApp预订（银行转账0手续费）', '在线购票 (/single-pass)', '全部141场2027跨年派对', ['按滑雪胜地筛选 (34)', '9场阿尔卑斯跨年盛典', '25场12月至1月派对', '海拔、缆车与官方价格表', '四大高山河谷攻略', '雪场地图与常见问答'], '按滑雪度假村浏览全部34场冬季活动', ['全部阿尔卑斯', '库马耶 · 勃朗峰', '坎皮格里奥', '科尔蒂纳与切尔维尼亚', '瓦尔泰利纳与高山木屋', '场阿尔卑斯冬季活动'], '2027高山跨年：9大俱乐部晚宴与滑雪套餐', '2026年12月与2027年1月日历：25场确认派对', ['2027跨年', '26/27冬季', '详情与价格', '当前筛选暂无活动。'], '九大高山场地对比：海拔、夜间缆车、年龄与价格', ['场地 / 套餐', '度假村', '海拔与交通', '着装与人群', '2027官方价格', '开放日期'], '如何选择库马耶、坎皮格里奥、科尔蒂纳、切尔维尼亚与瓦尔泰利纳', '米兰出发阿尔卑斯滑雪夜生活地图', '阿尔卑斯雪后派对、VIP卡座与跨年问答'),
  ar: buildCompactSeed('جبال الألب وأبريه سكي ورأس السنة 2027', 'شتاء جبال الألب 2026/2027: 34 فعالية أبريه سكي ونوادي الجبال ورأس السنة', 'احجز عبر واتساب (0% تحويل بنكي)', 'اشترِ التذاكر (/single-pass)', 'جميع حفلات رأس السنة 141', ['تصفية حسب المنتجع الجبلي (34)', '9 حفلات رأس السنة في الألب', '25 سهرة في ديسمبر ويناير', 'جدول الارتفاع والتلفريك والأسعار', 'دليل أودية الألب الأربعة', 'خريطة الألب والأسئلة'], 'استكشف جميع فعاليات الشتاء الـ 34 حسب المنتجع', ['كل جبال الألب', 'كورمايور · مون بلان', 'مادونا دي كامبيليو', 'كورتينا وتشيرفينيا', 'فالتيلينا والقمم العالية', 'فعالية شتوية نشطة'], 'رأس السنة 2027 في الجبال: 9 سهرات غالا وباقات تزلج', 'تقويم ديسمبر 2026 ويناير 2027: 25 ليلة مؤكدة', ['رأس السنة 2027', 'شتاء 26/27', 'التفاصيل والأسعار', 'لا توجد فعاليات لهذا الفلتر.'], 'مقارنة المنتجعات: الارتفاع، التلفريك الليلي، العمر والأسعار', ['النادي / الباقة', 'المنتجع', 'الارتفاع والوصول', 'الجمهور', 'أسعار 2027', 'التواريخ'], 'دليل اختيار كورمايور وكامبيليو وكورتينا وتشيرفينيا وفالتيلينا', 'خريطة منتجعات جبال الألب الإيطالية من ميلانو', 'أسئلة وإجابات حول سهرات الألب وطاولات VIP ورأس السنة'),
  bg: buildCompactSeed('Алпи, Апре-Ски и Нова Година 2027', 'Зима в Алпите 2026/2027: 34 Апре-Ски, Клубни и Новогодишни Партита', 'Резервирай в WhatsApp (0% превод)', 'Купи пасове (/single-pass)', 'Всички 141 Новогодишни Партита', ['Филтър по курорт (34)', '9 Новогодишни Гала в Алпите', '25 Вечери през Декември и Януари', 'Таблица за височина, лифт и цени', 'Наръчник за 4-те долини', 'Карта и въпроси'], 'Разгледай всичките 34 зимни събития по курорт', ['Всички Алпи', 'Курмайор · Монблан', 'Мадона ди Кампильо', 'Кортина и Червиния', 'Валтелина и Висока Планина', 'активни алпийски събития'], 'Нова Година 2027 в Планината: 9 Гала Вечери и Ски Пакети', 'Календар Декември 2026 и Януари 2027: 25 Потвърдени Вечери', ['Нова Година 2027', 'Зима 26/27', 'Детайли и цени', 'Няма събития за този филтър.'], 'Сравнение на курортите: височина, кабинков лифт, възраст и цени', ['Клуб / Пакет', 'Курорт', 'Височина и достъп', 'Публика', 'Цени 2027', 'Дати'], 'Как да изберете между Курмайор, Кампильо, Кортина, Червиния и Валтелина', 'Карта на алпийските курорти от Милано', 'Въпроси и отговори за апре-ски, VIP маси и Нова година в Алпите'),
  hr: buildCompactSeed('Alpe, Après-Ski i Nova Godina 2027', 'Zima u Alpama 2026/2027: 34 Après-Ski, Klupska i Novogodišnja Događanja', 'Rezerviraj na WhatsApp (0% prijenos)', 'Kupi propusnice (/single-pass)', 'Svih 141 Dočeka Nove Godine', ['Filtriraj po skijalištu (34)', '9 Novogodišnjih Gala u Alpama', '25 Večeri u Prosincu i Siječnju', 'Tablica visine, žičara i cijena', 'Vodič kroz 4 alpske doline', 'Karta Alpa i pitanja'], 'Istraži svih 34 zimska događanja po skijalištu', ['Sve Alpe', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina i Cervinia', 'Valtellina i Visoko Gorje', 'aktivnih alpskih događanja'], 'Doček Nove Godine 2027 u Planinama: 9 Gala Večeri i Ski Paketa', 'Kalendar Prosinac 2026 i Siječanj 2027: 25 Potvrđenih Noći', ['Nova Godina 2027', 'Zima 26/27', 'Detalji i cijene', 'Nema događanja za ovaj filtar.'], 'Usporedba skijališta: nadmorska visina, prijevoz, dob i cijene', ['Klub / Paket', 'Skijalište', 'Visina i pristup', 'Publika', 'Cijene 2027', 'Datumi'], 'Kako odabrati Courmayeur, Campiglio, Cortinu, Cerviniju ili Valtellinu', 'Karta talijanskih Alpa iz Milana', 'Pitanja i odgovori o après-ski zabavama, VIP stolovima i Novoj godini'),
  cs: buildCompactSeed('Alpy, Après-Ski a Silvestr 2027', 'Zima v Alpách 2026/2027: 34 Après-Ski, Klubových a Silvestrovských Akcí', 'Rezervace přes WhatsApp (0% převod)', 'Koupit pasy (/single-pass)', 'Všech 141 Silvestrů 2027', ['Filtrovat podle střediska (34)', '9 Silvestrovských Gala v Alpách', '25 Večerů v Prosinci a Lednu', 'Tabulka nadmořské výšky a cen', 'Průvodce 4 alpskými údolími', 'Mapa Alp a dotazy'], 'Prozkoumejte všech 34 zimních akcí podle střediska', ['Celé Alpy', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina a Cervinia', 'Valtellina a Hory', 'aktivních alpských akcí'], 'Silvestr 2027 na Horách: 9 Klubových Gala a Lyžařských Pobytů', 'Kalendář Prosinec 2026 a Leden 2027: 25 Potvrzených Nocí', ['Silvestr 2027', 'Zima 26/27', 'Detail a ceny', 'Pro tento filtr nejsou žádné akce.'], 'Srovnání středisek: výška, lanovky, věk a oficiální ceny', ['Klub / Balíček', 'Středisko', 'Výška a přístup', 'Publikum', 'Ceny 2027', 'Termíny'], 'Jak vybrat mezi Courmayeur, Campiglio, Cortinou, Cervinií a Valtellinou', 'Mapa italských Alp z Milána', 'Dotazy a odpovědi k après-ski, VIP stolům a Silvestru v Alpách'),
  da: buildCompactSeed('Alperne, Après-Ski & Nytår 2027', 'Vinter i Alperne 2026/2027: 34 Après-Ski-, Klub- og Nytårsevents', 'Book via WhatsApp (0% overførsel)', 'Køb pas online (/single-pass)', 'Alle 141 Nytårsfester 2027', ['Filtrer efter skisportssted (34)', '9 Nytårsgallaer i Alperne', '25 Aftener i December og Januar', 'Tabel over højde, lift og priser', 'Guide til de 4 alpedale', 'Alpekort og spørgsmål'], 'Udforsk alle 34 vinterevents efter destination', ['Alle Alper', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina & Cervinia', 'Valtellina & Højalperne', 'aktive alpeevents'], 'Nytårsaften 2027 i Bjergene: 9 Klubgallaer og Skipakker', 'Kalender December 2026 & Januar 2027: 25 Bekræftede Nætter', ['Nytår 2027', 'Vinter 26/27', 'Detaljer & Priser', 'Ingen events matcher dette filter.'], 'Sammenligning af destinationer: højde, lift, alder og priser', ['Sted / Pakke', 'Destination', 'Højde & Adgang', 'Publikum', 'Priser 2027', 'Datoer'], 'Guide til valg mellem Courmayeur, Campiglio, Cortina, Cervinia og Valtellina', 'Kort over de italienske Alper fra Milano', 'Spørgsmål og svar om après-ski, VIP-borde og nytår i Alperne'),
  et: buildCompactSeed('Alpid, Après-Ski ja Aastavahetus 2027', 'Talv Alpides 2026/2027: 34 Après-Ski, Mäeklubi ja Aastavahetuse Üritust', 'Broneeri WhatsAppis (0% ülekanne)', 'Osta pääsmed (/single-pass)', 'Kõik 141 Aastavahetuse Pidu', ['Filtreeri suusakeskuse järgi (34)', '9 Aastavahetuse Galat Alpides', '25 Detsembri ja Jaanuari Õhtut', 'Kõrguse, tõstukite ja hindade tabel', '4 Alpi oru teejuht', 'Alpide kaart ja küsimused'], 'Avasta kõik 34 talveüritust suusakeskuse kaupa', ['Kõik Alpid', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina ja Cervinia', 'Valtellina ja Kõrgmäestik', 'aktiivset Alpi üritust'], 'Aastavahetus 2027 Mägedes: 9 Klubigalat ja Suusapaketti', 'Detsember 2026 ja Jaanuar 2027 Kalender: 25 Kinnitatud Ööd', ['Aastavahetus 2027', 'Talv 26/27', 'Info ja hinnad', 'Selle filtri jaoks üritusi pole.'], 'Keskuste võrdlus: kõrgus, mäetransport, vanus ja hinnad', ['Klubi / Pakett', 'Kuurort', 'Kõrgus ja ligipääs', 'Sihtrühm', '2027 Hinnad', 'Kuupäevad'], 'Kuidas valida Courmayeuri, Campiglio, Cortina, Cervinia ja Valtellina vahel', 'Itaalia Alpide kaart algusega Milanost', 'Küsimused ja vastused après-ski, VIP-laudade ja aastavahetuse kohta'),
  fi: buildCompactSeed('Alpit, Après-Ski ja Uusivuosi 2027', 'Talvi Alpeilla 2026/2027: 34 Après-Ski-, Klubi- ja Uudenvuoden Tapahtumaa', 'Varaa WhatsAppissa (0% tilisiirto)', 'Osta passit (/single-pass)', 'Kaikki 141 Uudenvuodenjuhlaa', ['Suodata hiihtokeskuksen mukaan (34)', '9 Uudenvuoden Gaalaa Alpeilla', '25 Joulu- ja Tammikuun Iltaa', 'Korkeus-, hissi- ja hintataulukko', '4 Alppilaakson Opas', 'Alppikartta ja kysymykset'], 'Selaa kaikkia 34 talvitapahtumaa keskuksittain', ['Kaikki Alpit', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina & Cervinia', 'Valtellina & Ylä-Alpit', 'aktiivista alppitapahtumaa'], 'Uusivuosi 2027 Vuorilla: 9 Klubigaalaa ja Laskettelupakettia', 'Joulukuu 2026 ja Tammikuu 2027 Kalenteri: 25 Vahvistettua Iltaa', ['Uusivuosi 2027', 'Talvi 26/27', 'Tiedot ja hinnat', 'Ei tapahtumia tälle suodattimelle.'], 'Keskusten vertailu: korkeus, gondolihissit, ikäraja ja hinnat', ['Klubi / Paketti', 'Keskus', 'Korkeus ja kulku', 'Kohderyhmä', 'Hinnat 2027', 'Päivämäärät'], 'Näin valitset Courmayeurin, Campiglion, Cortinan, Cervinian ja Valtellinan välillä', 'Italian Alppien kartta Milanosta', 'Kysymyksiä ja vastauksia Alppien après-skistä, VIP-pöydistä ja uudestavuodesta'),
  el: buildCompactSeed('Άλπεις, Après-Ski & Πρωτοχρονιά 2027', 'Χειμώνας στις Άλπεις 2026/2027: 34 Πάρτι Après-Ski, Κλαμπ και Ρεβεγιόν', 'Κράτηση στο WhatsApp (0% έμβασμα)', 'Αγορά Πάσων (/single-pass)', 'Όλα τα 141 Ρεβεγιόν 2027', ['Φίλτρο ανά χιονοδρομικό (34)', '9 Ρεβεγιόν Πρωτοχρονιάς στις Άλπεις', '25 Βραδιές Δεκεμβρίου & Ιανουαρίου', 'Πίνακας υψομέτρου, τελεφερίκ & τιμών', 'Οδηγός για τις 4 κοιλάδες', 'Χάρτης Άλπεων & Ερωτήσεις'], 'Εξερευνήστε τις 34 χειμερινές εκδηλώσεις ανά προορισμό', ['Όλες οι Άλπεις', 'Courmayeur · Λευκό Όρος', 'Madonna di Campiglio', 'Cortina & Cervinia', 'Valtellina & Υψόμετρο', 'ενεργές εκδηλώσεις στις Άλπεις'], 'Πρωτοχρονιά 2027 στο Βουνό: 9 Ρεβεγιόν και Πακέτα Σκι', 'Ημερολόγιο Δεκεμβρίου 2026 & Ιανουαρίου 2027: 25 Επιβεβαιωμένες Νύχτες', ['Πρωτοχρονιά 2027', 'Χειμώνας 26/27', 'Λεπτομέρειες & Τιμές', 'Δεν βρέθηκαν εκδηλώσεις.'], 'Σύγκριση προορισμών: υψόμετρο, ανάβαση, ηλικία και τιμές', ['Κλαμπ / Πακέτο', 'Θέρετρο', 'Υψόμετρο & Πρόσβαση', 'Κοινό', 'Τιμές 2027', 'Ημερομηνίες'], 'Πώς να επιλέξετε ανάμεσα σε Courmayeur, Campiglio, Cortina, Cervinia & Valtellina', 'Χάρτης Ιταλικών Άλπεων από το Μιλάνο', 'Ερωτήσεις και Απαντήσεις για Après-Ski, VIP Τραπέζια και Πρωτοχρονιά'),
  hu: buildCompactSeed('Alpok, Après-Ski és Szilveszter 2027', 'Tél az Alpokban 2026/2027: 34 Après-Ski, Hegyvidéki Klub és Szilveszteri Buli', 'Foglalás WhatsAppon (0% átutalás)', 'Belépők vásárlása (/single-pass)', 'Mind a 141 Szilveszteri Buli', ['Szűrés síterep szerint (34)', '9 Alpesi Szilveszteri Gála', '25 Decemberi és Januári Este', 'Magasság, felvonó és ártáblázat', '4 Alpesi Völgy Útmutató', 'Alpesi térkép és kérdések'], 'Fedezze fel mind a 34 téli eseményt síterep szerint', ['Minden Alpesi Helyszín', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina és Cervinia', 'Valtellina és Magashegy', 'aktív alpesi esemény'], 'Szilveszter 2027 a Hegyekben: 9 Klubgála és Sícsomag', '2026. December és 2027. Január Naptár: 25 Megerősített Éjszaka', ['Szilveszter 2027', 'Tél 26/27', 'Részletek és árak', 'Nincs találat erre a szűrőre.'], 'Síterepek összehasonlítása: magasság, felvonó, korhatár és árak', ['Klub / Csomag', 'Síterep', 'Magasság és feljutás', 'Közönség', '2027 Árak', 'Dátumok'], 'Útmutató: Courmayeur, Campiglio, Cortina, Cervinia és Valtellina', 'Az Olasz Alpok térképe Milánóból', 'Kérdések és válaszok az alpesi après-ski, VIP asztalok és szilveszter kapcsán'),
  ga: buildCompactSeed('Na hAlpa, Après-Ski & Oíche Chinn Bhliana 2027', 'Geimhreadh sna hAlpa 2026/2027: 34 Imeacht Après-Ski, Clubanna & Cinn Bhliana', 'Áirithint ar WhatsApp (0% Aistriú)', 'Ceannaigh Pasanna (/single-pass)', 'Na 141 Imeacht Cinn Bhliana', ['Scag de réir Ionad Sciála (34)', '9 nGala Oíche Chinn Bhliana sna hAlpa', '25 Oíche i mí na Nollag & Eanáir', 'Tábla Airde, Cábla-Charr & Praghsanna', 'Treoir do na 4 Ghleann Alpacha', 'Léarscáil na nAlp & Ceisteanna'], 'Brabhsáil gach ceann de na 34 Imeacht Geimhridh', ['Na hAlpa Uile', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina & Cervinia', 'Valtellina & Ard-Airde', 'imeacht Alpach gníomhach'], 'Oíche Chinn Bhliana 2027 sna Sléibhte: 9 nGala & Pacáistí Sciála', 'Féilire Nollaig 2026 & Eanáir 2027: 25 Oíche Dheimhnithe', ['Cinn Bhliana 2027', 'Geimhreadh 26/27', 'Sonraí & Praghsanna', 'Níl aon imeacht ann don scagaire seo.'], 'Comparáid Ionaid: Airde, Iompar Sléibhe, Aois & Praghsanna', ['Ionad / Pacáiste', 'Saoire', 'Airde & Rochtain', 'Lucht Féachana', 'Praghsanna 2027', 'Dátaí'], 'Conas Roghnú idir Courmayeur, Campiglio, Cortina, Cervinia & Valtellina', 'Léarscáil na nAlp Iodálacha ó Milano', 'Ceisteanna agus Freagraí faoi Après-Ski, Táblaí VIP & Oíche Chinn Bhliana'),
  lv: buildCompactSeed('Alpi, Après-Ski un Vecgada Vakars 2027', 'Ziema Alpos 2026/2027: 34 Après-Ski, Kalnu Klubu un Vecgada Pasākumi', 'Rezervēt WhatsApp (0% pārskaitījums)', 'Pirkt caurlaides (/single-pass)', 'Visas 141 Vecgada Ballītes', ['Filtrēt pēc kūrorta (34)', '9 Vecgada Galas Alpos', '25 Decembra un Janvāra Vakari', 'Augstuma, pacēlāju un cenu tabula', '4 Alpu ieleju ceļvedis', 'Alpu karte un jautājumi'], 'Apskati visus 34 ziemas pasākumus pēc kūrorta', ['Visi Alpi', 'Courmayeur · Monblāns', 'Madonna di Campiglio', 'Cortina un Cervinia', 'Valtellina un Augstkalne', 'aktīvi Alpu pasākumi'], 'Vecgada Vakars 2027 Kalnos: 9 Klubu Galas un Slēpošanas Paketes', '2026. gada Decembra un 2027. gada Janvāra Kalendārs: 25 Vakari', ['Vecgada 2027', 'Ziema 26/27', 'etaļas un cenas'.replace('etaļas', 'Detaļas'), 'Šim filtram nav pasākumu.'], 'Kūrortu salīdzinājums: augstums, trošu ceļš, vecums un cenas', ['Klubs / Pakete', 'Kūrorts', 'Augstums un piekļuve', 'Publika', '2027 Cenas', 'Datumi'], 'Kā izvēlēties starp Courmayeur, Campiglio, Cortina, Cervinia un Valtellina', 'Itālijas Alpu karte no Milānas', 'Jautājumi un atbildes par après-ski, VIP galdiņiem un Vecgada vakaru'),
  lt: buildCompactSeed('Alpės, Après-Ski ir Naujieji Metai 2027', 'Žiema Alpėse 2026/2027: 34 Après-Ski, Kalnų Klubų ir Naujametiniai Renginiai', 'Rezervuoti per WhatsApp (0% pavedimas)', 'Pirkti bilietus (/single-pass)', 'Visi 141 Naujametiniai Vakarėliai', ['Filtruoti pagal kurortą (34)', '9 Naujametinės Galos Alpėse', '25 Gruodžio ir Sausio Vakarai', 'Aukščio, keltuvų ir kainų lentelė', '4 Alpių slėnių gidas', 'Alpių žemėlapis ir klausimai'], 'Peržiūrėkite visus 34 žiemos renginius pagal kurortą', ['Visos Alpės', 'Courmayeur · Monblanas', 'Madonna di Campiglio', 'Cortina ir Cervinia', 'Valtellina ir Aukštikalnės', 'aktyvūs Alpių renginiai'], 'Naujieji Metai 2027 Kalnuose: 9 Klubų Galos ir Slidinėjimo Paketai', '2026 m. Gruodžio ir 2027 m. Sausio Kalendorius: 25 Patvirtinti Vakarai', ['Naujieji 2027', 'Žiema 26/27', 'Informacija ir kainos', 'Pagal šį filtrą renginių nėra.'], 'Kurortų palyginimas: aukštis, keltuvai, amžius ir kainos', ['Klubas / Paketas', 'Kurortas', 'Aukštis ir prieiga', 'Publika', '2027 Kainos', 'Datos'], 'Kaip pasirinkti tarp Courmayeur, Campiglio, Cortina, Cervinia ir Valtellina', 'Italijos Alpių žemėlapis iš Milano', 'Klausimai ir atsakymai apie après-ski, VIP staliukus ir Naujuosius metus'),
  mt: buildCompactSeed('L-Alpi, Après-Ski u l-Ewwel tas-Sena 2027', 'Xitwa fl-Alpi 2026/2027: 34 Avveniment ta’ Après-Ski, Klabbs u l-Ewwel tas-Sena', 'Ibbukkja fuq WhatsApp (0% Trasferiment)', 'Ixtri Passes (/single-pass)', 'Il-141 Festa kollha tal-Ewwel tas-Sena', ['Iffiltra skont ir-Resort (34)', '9 Galas tal-Ewwel tas-Sena fl-Alpi', '25 Serata f’Diċembru u Jannar', 'Tabella tal-Altitudni u l-Prezzijiet', 'Gwida għall-4 Widien Alpini', 'Mappa tal-Alpi u Mistoqsijiet'], 'Esplora l-34 Avveniment tax-Xitwa skont ir-Resort', ['L-Alpi Kollha', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina u Cervinia', 'Valtellina u Altitudni Għolja', 'avvenimenti Alpini attivi'], 'Lejliet l-Ewwel tas-Sena 2027 fil-Muntanji: 9 Galas u Pakketti Ski', 'Kalendarju Diċembru 2026 u Jannar 2027: 25 Lejla Konfermata', ['Ewwel tas-Sena 2027', 'Xitwa 26/27', 'Dettalji u Prezzijiet', 'L-ebda avveniment għal dan il-filtru.'], 'Paragun tar-Resorts: Altitudni, Funivija, Età u Prezzijiet', ['Klabb / Pakkett', 'Resort', 'Altitudni u Aċċess', 'Pubbliku', 'Prezzijiet 2027', 'Dati'], 'Kif Tagħżel bejn Courmayeur, Campiglio, Cortina, Cervinia u Valtellina', 'Mappa tal-Alpi Taljani minn Milan', 'Mistoqsijiet u Tweġibiet dwar Après-Ski, Imwejjed VIP u l-Ewwel tas-Sena'),
  pl: buildCompactSeed('Alpy, Après-Ski i Sylwester 2027', 'Zima w Alpach 2026/2027: 34 Imprezy Après-Ski, Kluby Górskie i Sylwester', 'Rezerwuj na WhatsApp (0% przelew)', 'Kup karnety (/single-pass)', 'Wszystkie 141 Imprezy Sylwestrowe', ['Filtruj według kurortu (34)', '9 Gal Sylwestrowych w Alpach', '25 Wieczorów w Grudniu i Styczniu', 'Tabela wysokości, kolejek i cen', 'Przewodnik po 4 dolinach alpejskich', 'Mapa Alp i pytania'], 'Zobacz wszystkie 34 zimowe wydarzenia według kurortu', ['Całe Alpy', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina i Cervinia', 'Valtellina i Wysokie Góry', 'aktywnych wydarzeń w Alpach'], 'Sylwester 2027 w Górach: 9 Gal Klubowych i Pakietów Narciarskich', 'Kalendarz Grudzień 2026 i Styczeń 2027: 25 Potwierdzonych Nocy', ['Sylwester 2027', 'Zima 26/27', 'Szczegóły i ceny', 'Brak wydarzeń dla wybranego filtra.'], 'Porównanie kurortów: wysokość, kolejki linowe, wiek i ceny', ['Klub / Pakiet', 'Kurort', 'Wysokość i dojazd', 'Goście', 'Ceny 2027', 'Terminy'], 'Jak wybrać między Courmayeur, Campiglio, Cortiną, Cervinią a Valtelliną', 'Mapa włoskich Alp z Mediolanu', 'Pytania i odpowiedzi o après-ski, stoliki VIP i Sylwestra w Alpach'),
  ro: buildCompactSeed('Alpi, Après-Ski și Revelion 2027', 'Iarna în Alpi 2026/2027: 34 Evenimente Après-Ski, Cluburi Montane și Revelion', 'Rezervă pe WhatsApp (0% transfer)', 'Cumpără Pass-uri (/single-pass)', 'Toate cele 141 Petreceri de Revelion', ['Filtrează după stațiune (34)', '9 Gale de Revelion în Alpi', '25 Seri în Decembrie și Ianuarie', 'Tabel altitudine, telecabină și prețuri', 'Ghidul celor 4 văi alpine', 'Harta Alpilor și întrebări'], 'Explorează toate cele 34 de evenimente de iarnă după stațiune', ['Toți Alpii', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina și Cervinia', 'Valtellina și Altitudine Înaltă', 'evenimente alpine active'], 'Revelion 2027 la Munte: 9 Gale de Club și Pachete cu Skipass', 'Calendar Decembrie 2026 și Ianuarie 2027: 25 Nopți Confirmate', ['Revelion 2027', 'Iarna 26/27', 'Detalii și prețuri', 'Niciun eveniment pentru acest filtru.'], 'Comparație stațiuni: altitudine, transport pe cablu, vârstă și tarife', ['Club / Pachet', 'Stațiune', 'Altitudine și acces', 'Public', 'Tarife 2027', 'Date'], 'Cum alegi între Courmayeur, Campiglio, Cortina, Cervinia și Valtellina', 'Harta Alpilor Italieni din Milano', 'Întrebări și răspunsuri despre après-ski, mese VIP și Revelion în Alpi'),
  sk: buildCompactSeed('Alpy, Après-Ski a Silvester 2027', 'Zima v Alpách 2026/2027: 34 Après-Ski, Klubových a Silvestrovských Podujatí', 'Rezervácia cez WhatsApp (0% prevod)', 'Kúpiť pasy (/single-pass)', 'Všetkých 141 Silvestrov 2027', ['Filtrovať podľa strediska (34)', '9 Silvestrovských Gala v Alpách', '25 Večerov v Decembri a Januári', 'Tabuľka výšky, lanoviek a cien', 'Sprievodca 4 alpskými dolinami', 'Mapa Álp a otázky'], 'Preskúmajte všetkých 34 zimných podujatí podľa strediska', ['Celé Alpy', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina a Cervinia', 'Valtellina a Veľhory', 'aktívnych alpských podujatí'], 'Silvester 2027 na Horách: 9 Klubových Gala a Lyžiarskych Pobytov', 'Kalendár December 2026 a Január 2027: 25 Potvrdených Nocí', ['Silvester 2027', 'Zima 26/27', 'Detaily a ceny', 'Pre tento filter nie sú žiadne podujatia.'], 'Porovnanie stredísk: nadmorská výška, lanovky, vek a ceny', ['Klub / Balík', 'Stredisko', 'Výška a prístup', 'Publikum', 'Ceny 2027', 'Termíny'], 'Ako si vybrať medzi Courmayeur, Campiglio, Cortinou, Cerviniou a Valtellinou', 'Mapa talianskych Álp z Milána', 'Otázky a odpovede o après-ski, VIP stoloch a Silvestri v Alpách'),
  sl: buildCompactSeed('Alpe, Après-Ski in Silvestrovanje 2027', 'Zima v Alpah 2026/2027: 34 Après-Ski, Klubskih in Novoletnih Dogodkov', 'Rezerviraj prek WhatsApp (0% nakazilo)', 'Kupi vstopnice (/single-pass)', 'Vseh 141 Silvestrovanj 2027', ['Filtriraj po smučišču (34)', '9 Silvestrskih Gal v Alpah', '25 Večerov v Decembru in Januarju', 'Tabela višine, gondol in cen', 'Vodnik po 4 alpskih dolinah', 'Zemljevid Alp in vprašanja'], 'Razišči vseh 34 zimskih dogodkov po smučišču', ['Vse Alpe', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina in Cervinia', 'Valtellina in Visokogorje', 'aktivnih alpskih dogodkov'], 'Silvestrovanje 2027 v Gorah: 9 Klubskih Gal in Smučarskih Paketov', 'Koledar December 2026 in Januar 2027: 25 Potrjenih Noči', ['Silvestrovanje 2027', 'Zima 26/27', 'Podrobnosti in cene', 'Za ta filter ni dogodkov.'], 'Primerjava smučišč: nadmorska višina, nihalka, starost in cene', ['Klub / Paket', 'Smučišče', 'Višina in dostop', 'Publika', 'Cene 2027', 'Datumi'], 'Kako izbrati med Courmayeurjem, Campigliom, Cortino, Cervinio in Valtellino', 'Zemljevid italijanskih Alp iz Milana', 'Vprašanja in odgovori o après-ski zabavah, VIP mizah in novem letu'),
  sv: buildCompactSeed('Alperna, Après-Ski & Nyår 2027', 'Vinter i Alperna 2026/2027: 34 Après-Ski-, Klubb- och Nyårsevent', 'Boka via WhatsApp (0% banköverföring)', 'Köp pass online (/single-pass)', 'Alla 141 Nyårsfester 2027', ['Filtrera efter skidort (34)', '9 Nyårsgalor i Alperna', '25 Kvällar i December och Januari', 'Tabell över höjd, lift och priser', 'Guide till de 4 alpdalarna', 'Alpkarta och frågor'], 'Utforska alla 34 vinterevent efter skidort', ['Hela Alperna', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina & Cervinia', 'Valtellina & Högalperna', 'aktiva alpevent'], 'Nyårsafton 2027 i Bergen: 9 Klubbkvällar och Skidpaket', 'Kalender December 2026 & Januari 2027: 25 Bekräftade Nätter', ['Nyår 2027', 'Vinter 26/27', 'Detaljer & Priser', 'Inga event för detta filter.'], 'Jämförelse av skidorter: höjd, kabinbana, ålder och priser', ['Klubb / Paket', 'Skidort', 'Höjd & Transport', 'Publik', 'Priser 2027', 'Datum'], 'Så väljer du mellan Courmayeur, Campiglio, Cortina, Cervinia och Valtellina', 'Karta över italienska Alperna från Milano', 'Frågor och svar om après-ski, VIP-bord och nyår i Alperna'),
  no: buildCompactSeed('Alpene, Après-Ski & Nyttår 2027', 'Vinter i Alpene 2026/2027: 34 Après-Ski-, Klubb- og Nyttårsarrangementer', 'Bestill på WhatsApp (0% bankoverføring)', 'Kjøp pass (/single-pass)', 'Alle 141 Nyttårsfester 2027', ['Filtrer etter skisted (34)', '9 Nyttårsgallaer i Alpene', '25 Kvelder i Desember og Januar', 'Tabell over høyde, gondol og priser', 'Guide til de 4 alpedalene', 'Alpekart og spørsmål'], 'Utforsk alle 34 vinterarrangementer etter skisted', ['Hele Alpene', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina & Cervinia', 'Valtellina & Høyalpene', 'aktive alpearrangementer'], 'Nyttårsaften 2027 på Fjellet: 9 Klubbgallaer og Skipakker', 'Kalender Desember 2026 & Januar 2027: 25 Bekreftede Netter', ['Nyttår 2027', 'Vinter 26/27', 'Detaljer & Priser', 'Ingen arrangementer for dette filteret.'], 'Sammenligning av skisteder: høyde, taubane, alder og priser', ['Klubb / Pakke', 'Skisted', 'Høyde & Adkomst', 'Publikum', 'Priser 2027', 'Datoer'], 'Slik velger du mellom Courmayeur, Campiglio, Cortina, Cervinia og Valtellina', 'Kart over de italienske Alpene fra Milano', 'Spørsmål og svar om après-ski, VIP-bord og nyttår i Alpene'),
  is: buildCompactSeed('Alparnir, Après-Ski & Áramót 2027', 'Vetur í Ölpunum 2026/2027: 34 Après-Ski-, Klúbba- og Áramótaviðburðir', 'Bóka á WhatsApp (0% millifærsla)', 'Kaupa passa (/single-pass)', 'Allir 141 Áramótaviðburðir', ['Sía eftir skíðasvæði (34)', '9 Áramótagala í Ölpunum', '25 Kvöld í Desember og Janúar', 'Tafla yfir hæð, kláf og verð', 'Leiðarvísir um 4 Alpadali', 'Alpakort og spurningar'], 'Skoðaðu alla 34 vetrarviðburði eftir skíðasvæði', ['Allir Alparnir', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina & Cervinia', 'Valtellina & Háalpar', 'virkir Alpaviðburðir'], 'Gamlárskvöld 2027 í Fjöllunum: 9 Klúbbagala og Skíðapakkar', 'Dagatal Desember 2026 & Janúar 2027: 25 Staðfest Kvöld', ['Áramót 2027', 'Vetur 26/27', 'Upplýsingar & Verð', 'Engir viðburðir fyrir þessa síu.'], 'Samanburður skíðasvæða: hæð, kláfur, aldurstakmark og verð', ['Staður / Pakki', 'Skíðasvæði', 'Hæð & Aðgengi', 'Gestir', 'Verð 2027', 'Dagsetningar'], 'Hvernig velja á milli Courmayeur, Campiglio, Cortina, Cervinia og Valtellina', 'Kort af ítölsku Ölpunum frá Mílanó', 'Spurningar og svör um après-ski, VIP-borð og áramót í Ölpunum'),
  uk: buildCompactSeed('Альпи, Апре-Скі та Новий Рік 2027', 'Зима в Альпах 2026/2027: 34 Вечірки Апре-Скі, Гірські Клуби та Новий Рік', 'Бронювання у WhatsApp (0% переказ)', 'Придбати паси (/single-pass)', 'Усі 141 Новорічні Вечірки', ['Фільтр за курортом (34)', '9 Новорічних Гала в Альпах', '25 Вечорів Грудня та Січня', 'Таблиця висоти, підйомників і цін', 'Гід чотирма долинами Альп', 'Карта Альп і відповіді'], 'Перегляньте всі 34 зимові події за курортом', ['Усі Альпи', 'Курмайор · Монблан', 'Мадонна-ді-Кампійо', 'Кортіна та Червінія', 'Вальтелліна та Високогір’я', 'активних подій в Альпах'], 'Новий Рік 2027 у Горах: 9 Гала-Вечорів і Гірськолижних Пакетів', 'Календар Грудень 2026 та Січень 2027: 25 Підтверджених Ночей', ['Новий Рік 2027', 'Зима 26/27', 'Деталі та ціни', 'Немає подій для цього фільтра.'], 'Порівняння курортів: висота, канатна дорога, вік і тарифи', ['Клуб / Пакет', 'Курорт', 'Висота і трансфер', 'Публіка', 'Ціни 2027', 'Дати'], 'Як обрати між Курмайором, Кампійо, Кортіною, Червінією та Вальтелліною', 'Карта Італійських Альп із Мілана', 'Запитання та відповіді про апре-скі, VIP-столи та Новий рік в Альпах'),
  sq: buildCompactSeed('Alpet, Après-Ski dhe Viti i Ri 2027', 'Dimri në Alpe 2026/2027: 34 Evente Après-Ski, Klube Malore dhe Viti i Ri', 'Rezervo në WhatsApp (0% transfertë)', 'Bli Bileta (/single-pass)', 'Të 141 Festat e Vitit të Ri', ['Filtro sipas Resortit (34)', '9 Gala të Vitit të Ri në Alpe', '25 Mbrëmje në Dhjetor dhe Janar', 'Tabela e Lartësisë, Teleferikut dhe Çmimeve', 'Udhëzues për 4 Luginat Alpine', 'Harta e Alpeve dhe Pyetje'], 'Shiko të 34 Eventet Dimërore sipas Destinacionit', ['Të Gjitha Alpet', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina dhe Cervinia', 'Valtellina dhe Lartësi', 'evente alpine aktive'], 'Viti i Ri 2027 në Mal: 9 Gala Klubesh dhe Paketa Skish', 'Kalendari Dhjetor 2026 dhe Janar 2027: 25 Netë të Konfirmuara', ['Viti i Ri 2027', 'Dimër 26/27', 'Detaje dhe Çmime', 'Asnjë event për këtë filtër.'], 'Krahasimi i Resorteve: Lartësia, Teleferiku, Mosha dhe Çmimet', ['Klubi / Paketa', 'Resorti', 'Lartësia dhe Akses', 'Publiku', 'Çmimet 2027', 'Datat'], 'Si të Zgjidhni mes Courmayeur, Campiglio, Cortina, Cervinia dhe Valtellina', 'Harta e Alpeve Italiane nga Milano', 'Pyetje dhe Përgjigje për Après-Ski, Tavolina VIP dhe Vitin e Ri në Alpe'),
  sr: buildCompactSeed('Alpi, Après-Ski i Nova Godina 2027', 'Zima u Alpima 2026/2027: 34 Après-Ski, Planinska Kluba i Novogodišnje Žurke', 'Rezerviši na WhatsApp (0% prenos)', 'Kupi propusnice (/single-pass)', 'Svih 141 Dočeka Nove Godine', ['Filtriraj po skijalištu (34)', '9 Novogodišnjih Gala u Alpima', '25 Večeri u Decembru i Januaru', 'Tabela visine, gondole i cena', 'Vodič kroz 4 alpske doline', 'Mapa Alpa i pitanja'], 'Istraži svih 34 zimska događaja po skijalištu', ['Svi Alpi', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina i Cervinia', 'Valtellina i Visoke Planine', 'aktivnih alpskih događaja'], 'Doček Nove Godine 2027 na Planini: 9 Gala Večeri i Ski Paketa', 'Kalendar Decembar 2026 i Januar 2027: 25 Potvrđenih Noći', ['Nova Godina 2027', 'Zima 26/27', 'Detalji i cene', 'Nema događaja za ovaj filter.'], 'Poređenje skijališta: nadmorska visina, žičara, uzrast i cene', ['Klub / Paket', 'Skijalište', 'Visina i pristup', 'Publika', 'Cene 2027', 'Datumi'], 'Kako izabrati između Courmayeura, Campiglia, Cortine, Cervinije i Valtelline', 'Mapa italijanskih Alpa iz Milana', 'Pitanja i odgovori za après-ski, VIP stolove i Novu godinu u Alpima'),
  bs: buildCompactSeed('Alpe, Après-Ski i Nova Godina 2027', 'Zima u Alpama 2026/2027: 34 Après-Ski, Planinska Kluba i Novogodišnje Zabave', 'Rezerviši na WhatsApp (0% prenos)', 'Kupi propusnice (/single-pass)', 'Svih 141 Dočeka Nove Godine', ['Filtriraj po skijalištu (34)', '9 Novogodišnjih Gala u Alpama', '25 Večeri u Decembru i Januaru', 'Tabela visine, žičare i cijena', 'Vodič kroz 4 alpske doline', 'Mapa Alpa i pitanja'], 'Istraži svih 34 zimska događaja po skijalištu', ['Sve Alpe', 'Courmayeur · Mont Blanc', 'Madonna di Campiglio', 'Cortina i Cervinia', 'Valtellina i Visoke Planine', 'aktivnih alpskih događaja'], 'Doček Nove Godine 2027 na Planini: 9 Gala Večeri i Ski Paketa', 'Kalendar Decembar 2026 i Januar 2027: 25 Potvrđenih Noći', ['Nova Godina 2027', 'Zima 26/27', 'Detalji i cijene', 'Nema događaja za ovaj filter.'], 'Poređenje skijališta: visina, gondola, dobna granica i cijene', ['Klub / Paket', 'Skijalište', 'Visina i pristup', 'Publika', 'Cijene 2027', 'Datumi'], 'Kako odabrati Courmayeur, Campiglio, Cortinu, Cerviniju ili Valtellinu', 'Mapa italijanskih Alpa iz Milana', 'Pitanja i odgovori o après-ski zabavama, VIP stolovima i Novoj godini'),
  mk: buildCompactSeed('Алпи, Апре-Ски и Нова Година 2027', 'Зима на Алпите 2026/2027: 34 Апре-Ски, Планински Клубови и Новогодишни Забави', 'Резервирај на WhatsApp (0% трансфер)', 'Купи пропусници (/single-pass)', 'Сите 141 Новогодишни Забави', ['Филтрирај по центар (34)', '9 Новогодишни Гала на Алпите', '25 Вечери во Декември и Јануари', 'Табела за висина, жичница и цени', 'Водич низ 4 алпски долини', 'Мапа на Алпите и прашања'], 'Истражи ги сите 34 зимски настани по ски-центар', ['Сите Алпи', 'Курмајор · Монблан', 'Мадона ди Кампиљо', 'Кортина и Червинија', 'Валтелина и Високи Алпи', 'активни алпски настани'], 'Нова Година 2027 на Планина: 9 Клуб Гала Вечери и Ски Пакети', 'Календар Декември 2026 и Јануари 2027: 25 Потврдени Ноќи', ['Нова Година 2027', 'Зима 26/27', 'Детали и цени', 'Нема настани за овој филтер.'], 'Споредба на центри: висина, гондола, возраст и официјални цени', ['Клуб / Пакет', 'Центар', 'Висина и пристап', 'Публика', 'Цени 2027', 'Датуми'], 'Како да изберете меѓу Курмајор, Кампиљо, Кортина, Червинија и Валтелина', 'Мапа на Италијанските Алпи од Милано', 'Прашања и одговори за апре-ски, VIP маси и Нова година на Алпите'),
};

function buildCompactSeed(
  breadcrumb: string,
  h1: string,
  bookWaCta: string,
  singlePassCta: string,
  allCapodannoCta: string,
  toc: [string, string, string, string, string, string],
  explorerHeading: string,
  filters: [string, string, string, string, string, string],
  nyeHeading: string,
  datedHeading: string,
  badges: [string, string, string, string],
  matrixHeading: string,
  cols: [string, string, string, string, string, string],
  guideHeading: string,
  mapHeading: string,
  faqHeading: string,
): MiniAlpineLangSeed {
  return {
    breadcrumb,
    h1,
    lead: `${h1}: The Box Courmayeur (10), Super G & Zangola Madonna di Campiglio (12), Super G Cortina Faloria (2.123 m), Super G Cervinia (2.050 m), Aprica World Winter Week (529 €), Bormio Le Orchidee (359 €) & Baita Campanacci 2000m (479 €).`,
    quickAnswer: `${breadcrumb} (04.12.2026 - 05.01.2027): /single-pass (+20% Concierge Service & Transaction Fees, Klarna / Scalapay / Affirm / Afterpay) · WhatsApp Concierge +39 351 912 7047 (0%).`,
    bookWaCta,
    singlePassCta,
    allCapodannoCta,
    toc,
    explorerHeading,
    explorerSubtitle: `${filters[1]} · ${filters[2]} · ${filters[3]} · ${filters[4]}.`,
    filters,
    nyeHeading,
    nyeSubtitle: 'Courmayeur · Madonna di Campiglio · Cortina d’Ampezzo · Breuil-Cervinia · Aprica · Bormio · Valmalenco · Livigno.',
    datedHeading,
    datedSubtitle: 'The Box Courmayeur (10) · Super G Madonna di Campiglio (8) · Super G Cortina (5) · Zangola Club (2).',
    badges,
    matrixHeading,
    matrixSubtitle: '1.224 m Courmayeur · 1.750 m Campiglio · 2.050 m Cervinia · 2.123 m Cortina Faloria · 2.000 m Valmalenco.',
    cols,
    guideHeading,
    guideSubtitle: 'Courmayeur A5 · Madonna di Campiglio · Cortina Faloria · Cervinia Cretaz · Valtellina.',
    chTitles: [
      `Courmayeur · The Box (1.224 m): 04.12.2026 - 02.01.2027`,
      `Madonna di Campiglio · Super G (1.750 m) & Zangola Club (21+)`,
      `Cortina Faloria (2.123 m) & Cervinia Plan Maison (2.050 m)`,
      `Valtellina · Aprica (529 €), Bormio (359 €) & Valmalenco (479 €)`,
    ],
    chSubA: [
      'Via Regionale 39 · 10 Club Nights & 31.12',
      'Bresh · Ilario Alicante · Il Pagante · Seth Troxler · Tedua',
      'Faloria 2.123 m & Cretaz 2.050 m',
      'Aprica 4N + Skipass · Bormio 3N · Baita Campanacci 2000m',
    ],
    chSubB: [
      '31.12: 80 € · VIP 1.000 - 6.000 €',
      'Super G 500 € / 150 € · Zangola MAZAY 130 €',
      'Cortina 550 € / 150 € · Cervinia 450 €',
      '/single-pass (+20%) · WhatsApp +39 351 912 7047 (0%)',
    ],
    chProse: [
      'The Box Courmayeur (Via Regionale 39, 1.224 m, A5 Monte Bianco): 04/12 Opening Night, 05/12 Social Club, 06/12 XCLSV DIIVAS, 26/12 SAD&KIID, 27/12 Think Outside The Box, 28/12 VidaLoca, 29/12 Tutta colpa di ABBA, 30/12 2000 Wonderland, 31/12 Gala (80 €, VIP 1.000 - 6.000 €), 01/01 New Year Night, 02/01 Closing Holiday.',
      'Madonna di Campiglio (TN): Super G (1.750 m, 3-Tre / Miramonti, 8 dates 05/12 - 04/01 + 31/12 500 € / 150 €, VIP 1.500 - 15.000 €) & Zangola Club (Via Pradalago 32, 21+, 07/12, 29/12 & 31/12 MAZAY 130 €, VIP 1.500 - 6.000 €).',
      'Super G Cortina d’Ampezzo (Rifugio Faloria, 2.123 m, 06/12, 27/12, 29/12, 31/12 550 € / 150 €, 02/01, 05/01, VIP 2.000 - 10.000 €) & Super G Breuil-Cervinia (Plan Maison 2.050 m, Cretaz snowcat, 31/12 450 €, VIP 1.500 - 8.000 €).',
      'Valtellina (SO): World Winter Week Aprica (4N + 3D Skipass, 529 € / 579 €), Residence Le Orchidee Bormio (3N 30/12 - 02/01, 359 €, +120 € Gala), Baita Campanacci 2000m Chiesa in Valmalenco (3N + Snow Eagle 2.000 m, 479 €) & Livigno (1.816 m, 160 €).',
    ],
    mapHeading,
    mapSubtitle: 'Courmayeur (AO) · Cervinia (AO) · Aprica / Bormio / Valmalenco / Livigno (SO) · Campiglio (TN) · Cortina (BL).',
    faqHeading,
    faqPairs: [
      ['/single-pass (+20%) vs WhatsApp +39 351 912 7047 (0%)?', '/single-pass: +20% Concierge Service & Transaction Fees (Klarna, Scalapay, Affirm, Afterpay). WhatsApp +39 351 912 7047: 0%.'],
      ['Cortina Faloria (2.123 m), Cervinia Cretaz (2.050 m) & Snow Eagle (2.000 m)?', 'Cortina 550 € / 150 €, Cervinia 450 €, Valmalenco 479 €: A/R incl.'],
      ['Zangola Club (21+), Super G (21+), The Box (20+) & Aprica (18+)?', 'Zangola 21+ ID · Super G 21+ · The Box 20+ · Aprica 18+ (16-17 waiver).'],
      ['Aprica World Winter Week (529 € / 579 €)?', '4N (29/12-02/01, 30/12-03/01) + 3D Skipass + Après-Ski + 31/12.'],
    ],
  };
}

function seedToFullCopy(seed: MiniAlpineLangSeed): AlpineWinterHubCopy {
  const fullStrings: CompactAlpineLocaleStrings = {
    eyebrow: 'ALPS WINTER 2026/2027 · COURMAYEUR · CAMPIGLIO · CORTINA · CERVINIA · VALTELLINA',
    breadcrumb: seed.breadcrumb,
    h1: seed.h1,
    lead: seed.lead,
    quickAnswer: seed.quickAnswer,
    bookWaCta: seed.bookWaCta,
    singlePassCta: seed.singlePassCta,
    allCapodannoCta: seed.allCapodannoCta,
    toc1: seed.toc[0],
    toc2: seed.toc[1],
    toc3: seed.toc[2],
    toc4: seed.toc[3],
    toc5: seed.toc[4],
    toc6: seed.toc[5],
    explorerHeading: seed.explorerHeading,
    explorerSubtitle: seed.explorerSubtitle,
    filterAll: seed.filters[0],
    filterCourmayeur: seed.filters[1],
    filterCampiglio: seed.filters[2],
    filterCortinaCervinia: seed.filters[3],
    filterValtellina: seed.filters[4],
    countSuffix: seed.filters[5],
    nyeHeading: seed.nyeHeading,
    nyeSubtitle: seed.nyeSubtitle,
    datedHeading: seed.datedHeading,
    datedSubtitle: seed.datedSubtitle,
    nyeBadge: seed.badges[0],
    datedBadge: seed.badges[1],
    openEventCta: seed.badges[2],
    emptyState: seed.badges[3],
    matrixHeading: seed.matrixHeading,
    matrixSubtitle: seed.matrixSubtitle,
    colVenue: seed.cols[0],
    colResort: seed.cols[1],
    colAltitude: seed.cols[2],
    colTarget: seed.cols[3],
    colPrices: seed.cols[4],
    colDates: seed.cols[5],
    guideMainHeading: seed.guideHeading,
    guideMainSubtitle: seed.guideSubtitle,
    ch1H2: seed.chTitles[0],
    ch1H3a: seed.chSubA[0],
    ch1P1: seed.chProse[0],
    ch1P2: seed.lead,
    ch1H3b: seed.chSubB[0],
    ch1P3: seed.quickAnswer,
    ch2H2: seed.chTitles[1],
    ch2H3a: seed.chSubA[1],
    ch2P1: seed.chProse[1],
    ch2P2: seed.nyeSubtitle,
    ch2H3b: seed.chSubB[1],
    ch2P3: seed.datedSubtitle,
    ch3H2: seed.chTitles[2],
    ch3H3a: seed.chSubA[2],
    ch3P1: seed.chProse[2],
    ch3P2: seed.matrixSubtitle,
    ch3H3b: seed.chSubB[2],
    ch3P3: seed.guideSubtitle,
    ch4H2: seed.chTitles[3],
    ch4H3a: seed.chSubA[3],
    ch4P1: seed.chProse[3],
    ch4P2: seed.mapSubtitle,
    ch4H3b: seed.chSubB[3],
    ch4P3: seed.quickAnswer,
    mapHeading: seed.mapHeading,
    mapSubtitle: seed.mapSubtitle,
    faqHeading: seed.faqHeading,
    faqs: seed.faqPairs.map(([q, a]) => ({ q, a })),
  };
  return stringsToHubCopy(fullStrings, ROWS_EN);
}

function stringsToHubCopy(
  s: CompactAlpineLocaleStrings,
  rows: AlpineComparisonRow[],
): AlpineWinterHubCopy {
  return {
    eyebrow: s.eyebrow,
    breadcrumbLabel: s.breadcrumb,
    h1: s.h1,
    lead: s.lead,
    quickAnswer: s.quickAnswer,
    bookWaCta: s.bookWaCta,
    singlePassCta: s.singlePassCta,
    allCapodannoCta: s.allCapodannoCta,
    tocItems: [
      { id: 'destinazioni-alpi', label: s.toc1 },
      { id: 'capodanno-alpi-2027', label: s.toc2 },
      { id: 'calendario-dicembre-gennaio', label: s.toc3 },
      { id: 'tabella-confronto-alpi', label: s.toc4 },
      { id: 'guida-editoriale-alpi', label: s.toc5 },
      { id: 'mappa-e-faq-alpi', label: s.toc6 },
    ],
    explorerHeading: s.explorerHeading,
    explorerSubtitle: s.explorerSubtitle,
    explorerLabels: {
      filterAll: s.filterAll,
      filterCourmayeur: s.filterCourmayeur,
      filterCampiglio: s.filterCampiglio,
      filterCortinaCervinia: s.filterCortinaCervinia,
      filterValtellina: s.filterValtellina,
      countSuffix: s.countSuffix,
      nyeSectionHeading: s.nyeHeading,
      nyeSectionSubtitle: s.nyeSubtitle,
      datedSectionHeading: s.datedHeading,
      datedSectionSubtitle: s.datedSubtitle,
      nyeBadge: s.nyeBadge,
      datedBadge: s.datedBadge,
      singlePassCta: s.singlePassCta,
      openEventCta: s.openEventCta,
      bookWaShortCta: 'WhatsApp',
      emptyState: s.emptyState,
    },
    matrixHeading: s.matrixHeading,
    matrixSubtitle: s.matrixSubtitle,
    matrixHeaders: {
      venue: s.colVenue,
      resort: s.colResort,
      altitude: s.colAltitude,
      target: s.colTarget,
      prices: s.colPrices,
      dates: s.colDates,
    },
    comparisonRows: rows,
    guideMainHeading: s.guideMainHeading,
    guideMainSubtitle: s.guideMainSubtitle,
    chapters: buildChapters(s),
    mapHeading: s.mapHeading,
    mapSubtitle: s.mapSubtitle,
    mapTitle: s.mapHeading,
    faqHeading: s.faqHeading,
    faqs: s.faqs,
  };
}

export function getAlpineWinterHubCopy35(rawLocale: string): AlpineWinterHubCopy {
  const loc = (getLocaleDef(rawLocale)?.code || 'en') as LocaleCode;
  if (loc === 'it') {
    return stringsToHubCopy(IT_STRINGS, ROWS_IT);
  }
  if (loc === 'en') {
    return stringsToHubCopy(EN_STRINGS, ROWS_EN);
  }
  const seed = OTHER_33_SEEDS[loc];
  return seed ? seedToFullCopy(seed) : stringsToHubCopy(EN_STRINGS, ROWS_EN);
}
