// Handcrafted 35-locale lexicon for Wave 2026-12-07-s1 (Strategia Carbon Capodanno 3x).
// Feeds the three NEW Capodanno pillar guides g-150, g-151 and g-152 rendered by
// lib/guidesGscBatch20261207S1.ts. Every figure here comes from lib/capodannoEvents.ts
// (official venue rates for December 31, 2026), never from scraping or estimates.
// - g-150 -> cat:capodanno-terme-spa-baita-montagna  (chalet, snowmobile & thermal spa)
// - g-151 -> cat:capodanno-in-piazza                 (Piazza Duomo, squares & walkable clubs)
// - g-152 -> cat:capodanno-speciale                  (unusual & special formats)
// The focusBai / focusDuo / focusSpe sentences are the Gate 16c anti-boilerplate prefix:
// they give each guide its own voice on the five shared sections, so no <p> is ever
// reused verbatim across pages. No em-dash, no star, no exclamation mark and never
// any pre-posed percentage fee label.
import type { LocaleCode } from './localeRegistry';
import { GSC_BATCH_20261207_S1_LEX_B } from './pillarGuides20261207S1B';
import { GSC_BATCH_20261207_S1_LEX_C } from './pillarGuides20261207S1C';

export interface Gsc20261207S1Lexicon {
  /** Short label for New Year 2027, used next to each guide display name in the hub rows. */
  nye: string;
  /** The city name, used in the g-151 hub row. */
  city: string;
  /** Anti-boilerplate prefix sentence for g-150 on the five shared sections. */
  focusBai: string;
  /** Anti-boilerplate prefix sentence for g-151 on the five shared sections. */
  focusDuo: string;
  /** Anti-boilerplate prefix sentence for g-152 on the five shared sections. */
  focusSpe: string;
  /** Anchor text towards the Milan NYE clubs category (g-151 cross-link). */
  ancDiscoNye: string;
  /** Anchor text towards the romantic NYE for couples category (g-152 cross-link). */
  ancCouplesNye: string;

  /** g-150 page title. */
  bai_title: string;
  /** g-150 display headline and short table label. */
  bai_disp: string;
  /** g-150 anchor text towards cat:capodanno-terme-spa-baita-montagna. */
  bai_anc: string;
  /** g-150 section 1 H2. */
  bai_h2: string;
  /** g-150 section 1 first H3. */
  bai_h3: string;
  /** g-150 paragraph 1, text before the money-page link. */
  bai_lead_pre: string;
  /** g-150 paragraph 1, text after the money-page link. */
  bai_lead_post: string;
  /** g-150 paragraph 2. */
  bai_deep: string;
  /** g-150 excerpt. */
  bai_exc: string;
  /** g-150 first FAQ question. */
  bai_faq_q: string;
  /** g-150 first FAQ answer. */
  bai_faq_a: string;

  /** g-151 page title. */
  duo_title: string;
  /** g-151 display headline and short table label. */
  duo_disp: string;
  /** g-151 anchor text towards cat:capodanno-in-piazza. */
  duo_anc: string;
  /** g-151 section 1 H2. */
  duo_h2: string;
  /** g-151 section 1 first H3. */
  duo_h3: string;
  /** g-151 paragraph 1, text before the money-page link. */
  duo_lead_pre: string;
  /** g-151 paragraph 1, text after the money-page link. */
  duo_lead_post: string;
  /** g-151 paragraph 2. */
  duo_deep: string;
  /** g-151 excerpt. */
  duo_exc: string;
  /** g-151 first FAQ question. */
  duo_faq_q: string;
  /** g-151 first FAQ answer. */
  duo_faq_a: string;

  /** g-152 page title. */
  spe_title: string;
  /** g-152 display headline and short table label. */
  spe_disp: string;
  /** g-152 anchor text towards cat:capodanno-speciale. */
  spe_anc: string;
  /** g-152 section 1 H2. */
  spe_h2: string;
  /** g-152 section 1 first H3. */
  spe_h3: string;
  /** g-152 paragraph 1, text before the money-page link. */
  spe_lead_pre: string;
  /** g-152 paragraph 1, text after the money-page link. */
  spe_lead_post: string;
  /** g-152 paragraph 2. */
  spe_deep: string;
  /** g-152 excerpt. */
  spe_exc: string;
  /** g-152 first FAQ question. */
  spe_faq_q: string;
  /** g-152 first FAQ answer. */
  spe_faq_a: string;

  /** g-150 row: Baita Campanacci 2000m, OneShot package (18:45 - 03:00). */
  rowCampanacci: string;
  /** g-150 row: World Winter Week Aprica, 5 days / 4 nights. */
  rowAprica5d: string;
  /** g-150 row: Residence Le Orchidee Bormio, 5 nights Dec 28 - Jan 2. */
  rowBormioOrch: string;
  /** g-150 row: Kosmo Mottolino & Stalet Carosello 3000, Livigno. */
  rowLivigno3k: string;
  /** g-150 row: high-altitude chalet reached by snowmobile, programme not published yet. */
  rowBaitaOnReq: string;
  /** g-150 row: Super G Cervinia snowcat dinner and the Dolomites alternatives. */
  rowSnowcatDolomiti: string;
  /** g-150 row: free ski-instructor torchlight descents. */
  rowTorchFree: string;

  /** g-151 row: the free Milan squares. */
  rowDuomoFree: string;
  /** g-151 row: Castello Sforzesco and Parco Sempione, free entry. */
  rowSquares3Free: string;
  /** g-151 row: MIB Milano, walking distance from the Duomo. */
  rowMibWalk: string;
  /** g-151 row: Nepentha Club and The Dome rooftop. */
  rowNepenthaDome: string;
  /** g-151 row: Il Marchese near La Scala. */
  rowMarcheseScala: string;

  /** g-152 row: Rotonda della Besana gala under the historic dome. */
  rowBesanaDome: string;
  /** g-152 row: Jazz Cafe Orient Express dinner show. */
  rowJazzOrient: string;
  /** g-152 row: Blue Note with the Harlem Gospel Choir. */
  rowBlueNoteGospel: string;
  /** g-152 row: Area Zelig cabaret and Teatro Manzoni. */
  rowZeligManzoni: string;
  /** g-152 row: Caciara seven-course singing dinner show. */
  rowCaciara7Course: string;
  /** g-152 row: ATMosfera historic tram, sold out. */
  rowAtmosferaSold: string;
}

export const GSC_BATCH_20261207_S1_LEX: Record<LocaleCode, Gsc20261207S1Lexicon> = {
  en: {
    nye: "New Year 2027",
    city: "Milan",
    focusBai: "Read from the mountain side of this New Year: you come down from a chalet or a thermal pool and the Milan night is the drive home.",
    focusDuo: "Read from the square side of this New Year: the countdown is outdoors and the club has to be within walking distance of it.",
    focusSpe: "Read from the unusual side of this New Year: a dinner show, a gospel concert or a cabaret stage comes first and the dance floor second.",
    ancDiscoNye: "New Year 2027 clubs in Milan",
    ancCouplesNye: "romantic New Year 2027 for couples",

    bai_title: "Mountain Chalet, Snowmobile & Thermal Spa NYE Lombardy 2027",
    bai_disp: "Chalet, Snowmobile & Thermal Spa New Year in the Mountains",
    bai_anc: "mountain chalet, snowmobile and thermal spa New Year 2027",
    bai_h2: "Chalets at 2,000 m, Snowmobiles and Thermal Pools: Every Confirmed Rate for December 31, 2026",
    bai_h3: "Where the Mountain New Year Is Already Signed Off in Lombardy",
    bai_lead_pre: "Four Lombardy valleys have already closed their December 31 and published a figure: Valmalenco, Livigno, Bormio and Aprica. Cableway times, snowmobile transfers and thermal closing hours all sit on one page,",
    bai_lead_post: "and this guide reads them against the Milan night you drive back to on January 1.",
    bai_deep: "The spread is wide on purpose. A torchlight descent by the ski instructors costs nothing, the Baita Campanacci package at 2,000 m is 149 EUR with the cableway both ways included, the Sirmione thermal New Year is 198 EUR with the pools open until 03:00, five days at World Winter Week Aprica are 399 EUR Gold / 459 EUR Platinum with Concierge Service & Transaction Fees (15%), and a five-night apartment in Bormio next to the Stelvio lifts is 450 EUR per person. Where a hut has not published its December 31 programme, the row says so and the Concierge puts you on the waiting list instead of guessing a price.",
    bai_exc: "Confirmed mountain New Year 2027 in Lombardy: 2,000 m chalets, Aprica 399/459 EUR, Bormio 450 EUR and Sirmione thermal pools until 03:00.",
    bai_faq_q: "What does a chalet or thermal New Year 2027 in the Lombardy mountains actually cost?",
    bai_faq_a: "From nothing to 459 EUR per person, and the gap is the format rather than the altitude. The ski instructors' torchlight descents in Livigno, Bormio and Ponte di Legno are free public events. Baita Campanacci at 2,000 m in Valmalenco is 149 EUR with the Snow Eagle cableway both ways, unlimited spritz, singing dinner with unlimited wine and the party. The Sirmione thermal New Year is 198 EUR with pools and saunas until 03:00. Livigno runs from a free party at 22:30 to 350 EUR at 3,000 m. Five days and four nights in Aprica are 399 EUR Gold / 459 EUR Platinum with Concierge Service & Transaction Fees (15%) on online checkout, and five nights in Bormio are 450 EUR. A bank transfer agreed on WhatsApp pays the venue price with nothing added, while direct online checkout applies Concierge Service & Transaction Fees (20%).",

    duo_title: "Piazza Duomo Milan NYE 2027: Free Concert, Squares & Afterparties",
    duo_disp: "Piazza Duomo, the Free Squares & the Walkable Clubs",
    duo_anc: "New Year 2027 in the Milan squares",
    duo_h2: "The Free Squares and the Clubs You Can Reach on Foot from the Duomo",
    duo_h3: "Piazza del Duomo, Castello, Darsena and Arco della Pace on December 31",
    duo_lead_pre: "Four Milan squares open for free on December 31 and the city publishes its programme late every year. Instead of waiting for it, this page starts from what is already signed and timed,",
    duo_lead_post: "then measures each club by how far it is from the countdown you have just left.",
    duo_deep: "The sequence that works is square first, club after midnight. Piazza del Duomo, Piazza Castello with Parco Sempione, the Darsena and Arco della Pace with Piazza Gae Aulenti all cost nothing and all sit on the M1, M2, M3 or M5. From the Duomo, MIB in Via Gaetano Negri 10 and Nepentha in Piazza Diaz 1 are a short walk, The Dome is seven floors up in Via Mazzini 2 facing the cathedral, Il Marchese is behind La Scala in Via dei Bossi 3, and REPVBLIC is three M3 stops away. After-midnight entry starts at 40 EUR and a seated gala dinner at 150 EUR.",
    duo_exc: "Piazza del Duomo and Milan's three other free squares on Dec 31, 2026, night metro service and walkable clubs with official rates.",
    duo_faq_q: "Is there a free concert in Piazza del Duomo for New Year 2027, and where do you go after midnight?",
    duo_faq_a: "The square is free and open, but the December 31, 2026 programme of concerts, fireworks and the rules on glass and firecrackers comes out with the city calendar, which is why this page marks it as announced later rather than inventing a line-up. For after midnight the nearest confirmed rooms are MIB in Via Gaetano Negri 10 at 40 EUR after 00:00 or 160 EUR for the seated dinner, Nepentha in Piazza Diaz 1 at 90 EUR for dinner and club, Il Marchese in Via dei Bossi 3 at 60 EUR from 00:30, and REPVBLIC at 45 EUR by bank transfer, three M3 stops from the Duomo. The M1 to M5 lines and the NM1 to NM4 night buses run through the night on a 2,20 EUR ticket.",

    spe_title: "Unusual & Special New Year's Eve Milan 2027: 16 Unique Formats",
    spe_disp: "The Special, Unusual and Different New Year in Milan",
    spe_anc: "special and unusual New Year 2027 in Milan",
    spe_h2: "Sixteen Ways to Spend December 31 That Are Not a Club Night",
    spe_h3: "Dinner Shows, Gospel, Cabaret, Rooftops and Thermal Pools: What Is Confirmed",
    spe_lead_pre: "A gala dinner under an 18th-century dome, a gospel choir, a two-act cabaret, a tram that is already fully booked: the formats on this page have a programme and a time rather than only a dance floor,",
    spe_lead_post: "and every row says whether the venue has confirmed, is still deciding or has sold out.",
    spe_deep: "The confirmed end is the useful one. Rotonda della Besana serves a gala dinner under the historic dome from 20:30 at 190 EUR, Blue Note hosts the Harlem Gospel Choir at 115 EUR with the opening act at 21:00, Area Zelig puts a two-act cabaret on stage at 22:15 at 107 or 135 EUR, Vincenzo Salemme plays Teatro Manzoni at 17:00 and 21:30 from 40 to 130 EUR, Caciara runs a seven-course singing dinner show from 21:00 at 140 EUR, and Terrazza Gallia goes from 135 to 225 EUR with a reduced rate for children. The ATMosfera historic tram is sold out for both seatings and the page sends you to the central alternatives instead.",
    spe_exc: "Sixteen unusual New Year 2027 formats in Milan: historic domes, Harlem Gospel Choir, cabaret, rooftops, thermal spas and a 2,000 m chalet.",
    spe_faq_q: "What is the most unusual thing you can actually book in Milan for New Year 2027?",
    spe_faq_a: "The six confirmed ones worth deciding on early. The Harlem Gospel Choir at Blue Note in Via Pietro Borsieri 37 is 115 EUR with a drink, the midnight toast and the lottery at 23:00. Rotonda della Besana serves dinner under the dome in Via Enrico Besana 12 at 190 EUR with one wine every two guests. Jazz Cafe in Corso Sempione 8 runs an Orient Express dinner show at 170 EUR with an R de Ruinart toast, or 40 EUR after midnight. Area Zelig in Viale Monza 140 is 107 EUR in the tribuna and 135 EUR in the stalls for the 22:15 show. Caciara in Via Alessandro Tadino 5 is a seven-course singing show at 140 EUR. Baita Campanacci at 2,000 m in Valmalenco is 149 EUR with the cableway included. ATMosfera, the historic tram restaurant, is sold out for both seatings.",

    rowCampanacci: "Snow Eagle cableway both ways, unlimited spritz, singing dinner with unlimited wine and party, ages 18-25 (18:45 - 03:00)",
    rowAprica5d: "5 days and 4 nights for ages 18-26, 50 km of linked slopes, free slope apres-ski, nightly WWW parties, free January 1 entry at Charlie Disco Club, Concierge Service & Transaction Fees (15%)",
    rowBormioOrch: "5 nights from December 28 to January 2, apartment bed for 2 to 8 guests next to the Stelvio lifts and the thermal baths",
    rowLivigno3k: "Kosmo gourmet dinner with I Paipers live at 20:00, Stalet New Year buffet, celebration at 3,000 m and free party from 22:30",
    rowBaitaOnReq: "The huts and snowmobile operators in Livigno, Bormio, Madesimo and Tonale have not published their December 31 programme yet",
    rowSnowcatDolomiti: "Snowcat ride up from the Cretaz cableway, special menu, DJ set and midnight champagne under the Matterhorn from 19:30",
    rowTorchFree: "Free public torchlight descent by the ski instructors, times and meeting points announced by the town halls, ski schools and tourist offices",

    rowDuomoFree: "Free access to the square; concerts, fireworks and the rules on glass and firecrackers are announced with the city calendar",
    rowSquares3Free: "Free entry at Piazza Castello and Parco Sempione, M1 Cairoli and Cadorna at the gates, programme with the city calendar",
    rowMibWalk: "A short walk from Piazza del Duomo, piano bar by Kent Funk at 20:30 and house or hip-hop DJ set from 23:30, 18+",
    rowNepenthaDome: "Nepentha serves a gala dinner and club night in Piazza Diaz, The Dome dines a la carte seven floors up facing the cathedral",
    rowMarcheseScala: "Gala dinner in the marble halls behind La Scala, DJ set and live performance from 00:01 until 03:00",

    rowBesanaDome: "Gala dinner under the historic dome with one wine every two guests, live music and DJ set (20:30 - 03:30)",
    rowJazzOrient: "Orient Express dinner show with an R de Ruinart midnight toast, then the club with Anyma Blue and Michel Corradi",
    rowBlueNoteGospel: "Harlem Gospel Choir live, Pepe and Pancho Ragonese Duo opening at 21:00 and the New Year lottery at 23:00",
    rowZeligManzoni: "Two-act live cabaret at 22:15 with panettone and a sparkling toast, and Vincenzo Salemme at Teatro Manzoni at 17:00 and 21:30",
    rowCaciara7Course: "Seven-course singing dinner show with live performance and DJ set, La Dolce Vita theme (21:00 - 04:00)",
    rowAtmosferaSold: "Both dinner seatings aboard the historic tram are fully booked; central alternatives are Bischeri 140 EUR, Bobino 120 EUR and Blue Note 115 EUR",
  },

  it: {
    nye: "Capodanno 2027",
    city: "Milano",
    focusBai: "Qui si legge il Capodanno dal lato della montagna: scendi da una baita o dalle terme e la notte di Milano è il rientro.",
    focusDuo: "Qui si legge il Capodanno dal lato della piazza: il conto alla rovescia è all'aperto e il club deve stare a piedi da lì.",
    focusSpe: "Qui si legge il Capodanno dal lato insolito: prima un cenone spettacolo, un concerto gospel o un palco di cabaret, la pista dopo.",
    ancDiscoNye: "discoteche di Capodanno 2027 a Milano",
    ancCouplesNye: "Capodanno 2027 romantico per coppie",

    bai_title: "Capodanno in Baita, Motoslitta e Terme in Montagna Lombardia 2027",
    bai_disp: "Capodanno in Baita, Motoslitta e Terme in Montagna",
    bai_anc: "Capodanno 2027 in baita, motoslitta e terme in montagna",
    bai_h2: "Baite a 2.000 metri, motoslitte e piscine termali: tutte le tariffe confermate per il 31 dicembre 2026",
    bai_h3: "Dove il Capodanno in montagna in Lombardia è già chiuso",
    bai_lead_pre: "Quattro valli lombarde hanno già chiuso il loro 31 dicembre con una cifra pubblicata: Valmalenco, Livigno, Bormio e Aprica. Orari della funivia, trasferimenti in motoslitta e chiusura delle terme stanno su una pagina sola,",
    bai_lead_post: "e questa guida li legge accanto alla notte di Milano in cui rientri il 1° gennaio.",
    bai_deep: "La forbice è larga per scelta. La fiaccolata dei maestri di sci non costa niente, il pacchetto di Baita Campanacci a 2.000 metri è 149 euro con la funivia andata e ritorno compresa, il Capodanno termale di Sirmione è 198 euro con le piscine aperte fino alle 03:00, i cinque giorni della World Winter Week ad Aprica sono 399 euro Gold / 459 euro Platinum con Servizio di Conciergerie & Transaction Fees (15%) e cinque notti in appartamento a Bormio accanto agli impianti dello Stelvio sono 450 euro a persona. Dove un rifugio non ha ancora pubblicato il programma del 31 dicembre la riga lo dice, e il Concierge ti mette in lista d'attesa invece di tirare a indovinare un prezzo.",
    bai_exc: "Capodanno 2027 in montagna confermato in Lombardia: baite a 2.000 m, Aprica 399/459 euro, Bormio 450 euro e terme di Sirmione fino alle 03:00.",
    bai_faq_q: "Quanto costa davvero un Capodanno 2027 in baita o alle terme in montagna in Lombardia?",
    bai_faq_a: "Da zero a 459 euro a persona, e la differenza la fa il formato più dell'altitudine. Le fiaccolate dei maestri di sci a Livigno, Bormio e Ponte di Legno sono eventi pubblici gratuiti. Baita Campanacci a 2.000 metri in Valmalenco è 149 euro con la funivia Snow Eagle andata e ritorno, spritz illimitato, cenone cantato con vino illimitato e festa. Il Capodanno termale di Sirmione è 198 euro con piscine e saune fino alle 03:00. Livigno va dalla festa gratuita dalle 22:30 ai 350 euro a 3.000 metri. Cinque giorni e quattro notti ad Aprica sono 399 euro Gold / 459 euro Platinum con Servizio di Conciergerie & Transaction Fees (15%) sul pagamento online, mentre cinque notti a Bormio sono 450 euro. Con il bonifico concordato su WhatsApp paghi il prezzo del locale senza nulla in più, mentre il pagamento diretto sul sito applica Servizio di Conciergerie & Transaction Fees (20%).",

    duo_title: "Capodanno Piazza Duomo Milano 2027: Concerto, Piazze e Afterparty",
    duo_disp: "Capodanno in Piazza Duomo, piazze gratis e club a piedi",
    duo_anc: "Capodanno 2027 nelle piazze di Milano",
    duo_h2: "Le piazze gratuite e i club che raggiungi a piedi dal Duomo",
    duo_h3: "Piazza del Duomo, Castello, Darsena e Arco della Pace il 31 dicembre",
    duo_lead_pre: "Quattro piazze di Milano aprono gratis il 31 dicembre e il Comune pubblica il programma sempre tardi. Invece di aspettarlo, questa pagina parte da ciò che è già firmato e messo a orario,",
    duo_lead_post: "e poi misura ogni club da quanto dista dal conto alla rovescia che hai appena lasciato.",
    duo_deep: "La sequenza che funziona è piazza prima, club dopo mezzanotte. Piazza del Duomo, Piazza Castello con il Parco Sempione, la Darsena e l'Arco della Pace con Piazza Gae Aulenti non costano niente e stanno tutte sulla M1, M2, M3 o M5. Dal Duomo, il MIB in Via Gaetano Negri 10 e il Nepentha in Piazza Diaz 1 sono a pochi passi, The Dome sta al settimo piano di Via Mazzini 2 davanti alla cattedrale, Il Marchese è dietro la Scala in Via dei Bossi 3 e il REPVBLIC è a tre fermate di M3. L'ingresso dopo mezzanotte parte da 40 euro e il cenone servito da 150 euro.",
    duo_exc: "Piazza del Duomo e le altre tre piazze gratuite di Milano il 31/12/2026, metro notturna e club a piedi con tutte le tariffe ufficiali.",
    duo_faq_q: "C'è un concerto gratis in Piazza del Duomo per il Capodanno 2027 e dove si va dopo mezzanotte?",
    duo_faq_a: "La piazza è gratuita e aperta, ma il programma del 31 dicembre 2026 con concerti, fuochi e le ordinanze su vetro e botti esce col calendario del Comune: per questo la pagina lo segna come da annunciare invece di inventare una scaletta. Per il dopo mezzanotte le sale confermate più vicine sono il MIB in Via Gaetano Negri 10 a 40 euro dopo le 00:00 o 160 euro col cenone servito, il Nepentha in Piazza Diaz 1 a 90 euro tra cena e club, Il Marchese in Via dei Bossi 3 a 60 euro dalle 00:30 e il REPVBLIC a 45 euro con bonifico, tre fermate di M3 dal Duomo. Le linee da M1 a M5 e i bus notturni da NM1 a NM4 restano in servizio tutta la notte con il biglietto da 2,20 euro.",

    spe_title: "Capodanno Particolare e Insolito a Milano 2027: 16 Format Speciali",
    spe_disp: "Capodanno speciale, insolito e diverso a Milano",
    spe_anc: "Capodanno 2027 speciale e insolito a Milano",
    spe_h2: "Sedici modi di passare il 31 dicembre che non sono una serata in discoteca",
    spe_h3: "Cenoni spettacolo, gospel, cabaret, terrazze panoramiche e terme: cosa è confermato",
    spe_lead_pre: "Un cenone di gala sotto una cupola del Settecento, un coro gospel, un cabaret in due tempi, un tram già tutto esaurito: i format di questa pagina hanno un programma e un orario, non solo una pista,",
    spe_lead_post: "e ogni riga dice se il locale ha confermato, sta ancora decidendo o ha esaurito i posti.",
    spe_deep: "La parte utile è quella confermata. La Rotonda della Besana serve il cenone di gala sotto la cupola storica dalle 20:30 a 190 euro, il Blue Note porta l'Harlem Gospel Choir a 115 euro con l'apertura alle 21:00, l'Area Zelig mette in scena il cabaret in due tempi alle 22:15 a 107 o 135 euro, Vincenzo Salemme è al Teatro Manzoni alle 17:00 e alle 21:30 da 40 a 130 euro, la Caciara fa il cenone spettacolo da sette portate dalle 21:00 a 140 euro e la Terrazza Gallia va da 135 a 225 euro con la tariffa ridotta per i bambini. Il tram storico ATMosfera è esaurito in entrambi i turni e la pagina ti manda sulle alternative in centro.",
    spe_exc: "Sedici format di Capodanno 2027 insoliti a Milano: cupole storiche, Harlem Gospel Choir, cabaret, terrazze, terme e baita a 2.000 metri.",
    spe_faq_q: "Qual è la cosa più insolita che si può davvero prenotare a Milano per il Capodanno 2027?",
    spe_faq_a: "Le sei confermate su cui vale la pena prendere una decisione presto. L'Harlem Gospel Choir al Blue Note in Via Pietro Borsieri 37 è 115 euro con una consumazione, il brindisi di mezzanotte e la lotteria alle 23:00. La Rotonda della Besana serve il cenone sotto la cupola in Via Enrico Besana 12 a 190 euro con un vino ogni due ospiti. Il Jazz Cafe in Corso Sempione 8 fa la cena spettacolo Orient Express a 170 euro con il brindisi R de Ruinart, oppure 40 euro dopo mezzanotte. L'Area Zelig in Viale Monza 140 è 107 euro in tribuna e 135 euro in platea per lo spettacolo delle 22:15. La Caciara in Via Alessandro Tadino 5 è un cenone cantato da sette portate a 140 euro. Baita Campanacci a 2.000 metri in Valmalenco è 149 euro con la funivia compresa. ATMosfera, il tram ristorante storico, è esaurito in entrambi i turni.",

    rowCampanacci: "Funivia Snow Eagle andata e ritorno, spritz illimitato, cenone cantato con vino illimitato e festa, 18-25 anni (18:45 - 03:00)",
    rowAprica5d: "5 giorni e 4 notti per 18-26 anni, 50 km di piste collegate, après-ski gratuiti in pista, feste serali WWW, ingresso gratis il 1° gennaio al Charlie Disco Club, Servizio di Conciergerie & Transaction Fees (15%)",
    rowBormioOrch: "5 notti dal 28 dicembre al 2 gennaio, posto letto in appartamento da 2 a 8 persone accanto agli impianti dello Stelvio e alle terme",
    rowLivigno3k: "Cenone gourmet Kosmo con I Paipers dal vivo alle 20:00, buffet di Capodanno allo Stalet, veglione a 3.000 metri e festa gratuita dalle 22:30",
    rowBaitaOnReq: "Rifugi e operatori di motoslitte a Livigno, Bormio, Madesimo e al Tonale non hanno ancora pubblicato il programma del 31 dicembre",
    rowSnowcatDolomiti: "Salita in gatto delle nevi dalla funivia Cretaz, menu speciale, DJ set e champagne di mezzanotte sotto il Cervino dalle 19:30",
    rowTorchFree: "Fiaccolata pubblica e gratuita dei maestri di sci, orari e punti di ritrovo annunciati da Comuni, scuole di sci e uffici turistici",

    rowDuomoFree: "Accesso libero alla piazza; concerti, fuochi e le ordinanze su vetro e botti li annuncia il calendario del Comune",
    rowSquares3Free: "Ingresso libero a Piazza Castello e al Parco Sempione, M1 Cairoli e Cadorna davanti ai cancelli, programma col calendario del Comune",
    rowMibWalk: "A pochi passi da Piazza del Duomo, piano bar di Kent Funk alle 20:30 e DJ set house e hip hop dalle 23:30, 18+",
    rowNepenthaDome: "Il Nepentha serve cenone e serata club in Piazza Diaz, The Dome cena alla carta al settimo piano davanti alla cattedrale",
    rowMarcheseScala: "Cenone di gala nei saloni in marmo dietro la Scala, DJ set ed esibizione dal vivo dalle 00:01 fino alle 03:00",

    rowBesanaDome: "Cenone di gala sotto la cupola storica con un vino ogni due ospiti, musica dal vivo e DJ set (20:30 - 03:30)",
    rowJazzOrient: "Cena spettacolo Orient Express con brindisi R de Ruinart a mezzanotte, poi club con Anyma Blue e Michel Corradi",
    rowBlueNoteGospel: "Harlem Gospel Choir dal vivo, apertura di Pepe e Pancho Ragonese Duo alle 21:00 e grande lotteria alle 23:00",
    rowZeligManzoni: "Cabaret dal vivo in due tempi alle 22:15 con panettone e brindisi, e Vincenzo Salemme al Teatro Manzoni alle 17:00 e alle 21:30",
    rowCaciara7Course: "Cenone spettacolo cantato da sette portate con spettacolo dal vivo e DJ set, tema La Dolce Vita (21:00 - 04:00)",
    rowAtmosferaSold: "Entrambi i turni del cenone sul tram storico sono al completo; alternative in centro Bischeri 140 euro, Bobino 120 euro e Blue Note 115 euro",
  },

  es: {
    nye: "Nochevieja 2027",
    city: "Milán",
    focusBai: "Aquí la Nochevieja se lee desde la montaña: bajas de una cabaña o de las termas y la noche de Milán es la vuelta a casa.",
    focusDuo: "Aquí la Nochevieja se lee desde la plaza: la cuenta atrás es al aire libre y el club tiene que quedar a pie de ella.",
    focusSpe: "Aquí la Nochevieja se lee desde lo insólito: primero una cena espectáculo, un concierto gospel o un escenario de cabaré, y después la pista.",
    ancDiscoNye: "discotecas de Nochevieja 2027 en Milán",
    ancCouplesNye: "Nochevieja 2027 romántica para parejas",

    bai_title: "Nochevieja en Cabaña, Moto de Nieve y Termas Lombardía 2027",
    bai_disp: "Nochevieja en cabaña, moto de nieve y termas de montaña",
    bai_anc: "Nochevieja 2027 en cabaña, moto de nieve y termas de montaña",
    bai_h2: "Cabañas a 2.000 metros, motos de nieve y piscinas termales: todas las tarifas confirmadas del 31 de diciembre de 2026",
    bai_h3: "Dónde la Nochevieja de montaña en Lombardía ya está cerrada",
    bai_lead_pre: "Cuatro valles lombardos ya han cerrado su 31 de diciembre con una cifra publicada: Valmalenco, Livigno, Bormio y Aprica. Horarios del teleférico, traslados en moto de nieve y cierre de las termas están en una sola página,",
    bai_lead_post: "y esta guía los lee junto a la noche de Milán a la que vuelves el 1 de enero.",
    bai_deep: "La horquilla es amplia a propósito. La bajada de antorchas de los maestros de esquí no cuesta nada, el paquete de Baita Campanacci a 2.000 metros son 149 euros con el teleférico de ida y vuelta incluido, la Nochevieja termal de Sirmione son 198 euros con las piscinas abiertas hasta las 03:00, los cinco días de World Winter Week en Aprica son 399 euros Gold / 459 euros Platinum con Servicio de Conciergerie y comisiones de transacción (15%) y cinco noches en apartamento en Bormio junto a los remontes del Stelvio son 450 euros por persona. Donde un refugio todavía no ha publicado el programa del 31 de diciembre la fila lo dice, y el Concierge te pone en lista de espera en lugar de adivinar un precio.",
    bai_exc: "Nochevieja 2027 de montaña confirmada en Lombardía: cabañas a 2.000 m, Aprica 399/459 euros, Bormio 450 euros y termas de Sirmione hasta 03:00.",
    bai_faq_q: "¿Cuánto cuesta de verdad una Nochevieja 2027 en cabaña o en las termas de montaña en Lombardía?",
    bai_faq_a: "De cero a 459 euros por persona, y la diferencia la marca el formato más que la altitud. Las bajadas de antorchas de los maestros de esquí en Livigno, Bormio y Ponte di Legno son eventos públicos gratuitos. Baita Campanacci a 2.000 metros en Valmalenco son 149 euros con el teleférico Snow Eagle de ida y vuelta, spritz ilimitado, cena cantada con vino libre y fiesta. La Nochevieja termal de Sirmione son 198 euros con piscinas y saunas hasta las 03:00. Livigno va desde la fiesta gratis a las 22:30 hasta los 350 euros a 3.000 metros. Cinco días y cuatro noches en Aprica son 399 euros Gold / 459 euros Platinum con Servicio de Conciergerie y comisiones de transacción (15%) en pago web, y cinco noches en Bormio 450 euros. Con la transferencia acordada por WhatsApp pagas el precio del local sin recargo, mientras que el pago directo en el portal incluye Servicio de Conciergerie y comisiones de transacción (20%).",

    duo_title: "Nochevieja Piazza Duomo Milán 2027: Concierto y Clubes Afterparty",
    duo_disp: "Nochevieja en Piazza Duomo, plazas gratis y clubes a pie",
    duo_anc: "Nochevieja 2027 en las plazas de Milán",
    duo_h2: "Las plazas gratuitas y los clubes a los que llegas a pie desde el Duomo",
    duo_h3: "Piazza del Duomo, Castello, Darsena y Arco della Pace el 31 de diciembre",
    duo_lead_pre: "Cuatro plazas de Milán abren gratis el 31 de diciembre y el Ayuntamiento publica el programa siempre tarde. En lugar de esperarlo, esta página parte de lo que ya está firmado y con hora,",
    duo_lead_post: "y luego mide cada club por lo que dista de la cuenta atrás que acabas de dejar.",
    duo_deep: "La secuencia que funciona es plaza primero, club después de medianoche. Piazza del Duomo, Piazza Castello con el Parco Sempione, la Darsena y el Arco della Pace con Piazza Gae Aulenti no cuestan nada y están todas en la M1, M2, M3 o M5. Desde el Duomo, el MIB en Via Gaetano Negri 10 y el Nepentha en Piazza Diaz 1 quedan a pocos pasos, The Dome está en la séptima planta de Via Mazzini 2 frente a la catedral, Il Marchese está detrás de la Scala en Via dei Bossi 3 y el REPVBLIC a tres paradas de M3. La entrada después de medianoche arranca en 40 euros y la cena servida en 150 euros.",
    duo_exc: "Piazza del Duomo y las otras tres plazas gratuitas de Milán el 31/12/2026, metro nocturno y clubes a pie con sus tarifas oficiales.",
    duo_faq_q: "¿Hay concierto gratis en Piazza del Duomo para la Nochevieja 2027 y adónde se va después de medianoche?",
    duo_faq_a: "La plaza es gratuita y abierta, pero el programa del 31 de diciembre de 2026 con conciertos, fuegos y las ordenanzas sobre vidrio y petardos sale con el calendario del Ayuntamiento: por eso la página lo marca como pendiente de anuncio en vez de inventar un cartel. Para después de medianoche las salas confirmadas más cercanas son el MIB en Via Gaetano Negri 10 a 40 euros después de las 00:00 o 160 euros con la cena servida, el Nepentha en Piazza Diaz 1 a 90 euros entre cena y club, Il Marchese en Via dei Bossi 3 a 60 euros desde las 00:30 y el REPVBLIC a 45 euros con transferencia, a tres paradas de M3 del Duomo. Las líneas de M1 a M5 y los autobuses nocturnos de NM1 a NM4 siguen en servicio toda la noche con el billete de 2,20 euros.",

    spe_title: "Nochevieja Especial e Inusual en Milán 2027: 16 Planes Únicos",
    spe_disp: "Nochevieja especial, insólita y distinta en Milán",
    spe_anc: "Nochevieja 2027 especial e insólita en Milán",
    spe_h2: "Dieciséis formas de pasar el 31 de diciembre que no son una noche de discoteca",
    spe_h3: "Cenas espectáculo, gospel, cabaré, azoteas y termas: qué está confirmado",
    spe_lead_pre: "Una cena de gala bajo una cúpula del siglo XVIII, un coro gospel, un cabaré en dos actos, un tranvía ya agotado: los planes de esta página tienen programa y hora, no solo una pista,",
    spe_lead_post: "y cada fila dice si el local ha confirmado, sigue decidiendo o está agotado.",
    spe_deep: "La parte útil es la confirmada. La Rotonda della Besana sirve la cena de gala bajo la cúpula histórica desde las 20:30 por 190 euros, el Blue Note trae al Harlem Gospel Choir por 115 euros con la apertura a las 21:00, el Area Zelig pone en escena el cabaré en dos actos a las 22:15 por 107 o 135 euros, Vincenzo Salemme actúa en el Teatro Manzoni a las 17:00 y a las 21:30 de 40 a 130 euros, la Caciara hace la cena espectáculo de siete platos desde las 21:00 por 140 euros y la Terrazza Gallia va de 135 a 225 euros con tarifa reducida para niños. El tranvía histórico ATMosfera está agotado en los dos turnos y la página te envía a las alternativas del centro.",
    spe_exc: "Dieciséis planes de Nochevieja 2027 insólitos en Milán: cúpulas históricas, Harlem Gospel Choir, cabaré, azoteas, termas y cabaña a 2.000 m.",
    spe_faq_q: "¿Qué es lo más insólito que se puede reservar de verdad en Milán para la Nochevieja 2027?",
    spe_faq_a: "Los seis confirmados sobre los que conviene tomar una decisión pronto. El Harlem Gospel Choir en el Blue Note de Via Pietro Borsieri 37 son 115 euros con una copa, el brindis de medianoche y la lotería a las 23:00. La Rotonda della Besana sirve la cena bajo la cúpula en Via Enrico Besana 12 por 190 euros con un vino cada dos comensales. El Jazz Cafe de Corso Sempione 8 hace la cena espectáculo Orient Express por 170 euros con brindis R de Ruinart, o 40 euros después de medianoche. El Area Zelig de Viale Monza 140 son 107 euros en tribuna y 135 euros en platea para el espectáculo de las 22:15. La Caciara de Via Alessandro Tadino 5 es una cena cantada de siete platos por 140 euros. Baita Campanacci a 2.000 metros en Valmalenco son 149 euros con el teleférico incluido. ATMosfera, el tranvía restaurante histórico, está agotado en los dos turnos.",

    rowCampanacci: "Teleférico Snow Eagle ida y vuelta, spritz ilimitado, cena cantada con vino libre y fiesta, 18-25 años (18:45 - 03:00)",
    rowAprica5d: "5 días y 4 noches para 18-26 años, 50 km de pistas conectadas, fiestas de tarde gratis en pista, fiestas WWW cada noche, entrada gratis el 1 de enero en Charlie Disco Club, Servicio de Conciergerie y comisiones de transacción (15%)",
    rowBormioOrch: "5 noches del 28 de diciembre al 2 de enero, plaza en apartamento de 2 a 8 personas junto a los remontes del Stelvio y las termas",
    rowLivigno3k: "Cena gourmet Kosmo con I Paipers en directo a las 20:00, bufé de Nochevieja en el Stalet, gala a 3.000 metros y fiesta gratis desde las 22:30",
    rowBaitaOnReq: "Los refugios y los operadores de motos de nieve de Livigno, Bormio, Madesimo y Tonale aún no han publicado el programa del 31 de diciembre",
    rowSnowcatDolomiti: "Subida en máquina pisanieves desde el teleférico Cretaz, menú especial, sesión DJ y champán de medianoche bajo el Cervino desde las 19:30",
    rowTorchFree: "Bajada de antorchas pública y gratuita de los maestros de esquí, horarios y puntos de encuentro los anuncian ayuntamientos, escuelas de esquí y oficinas de turismo",

    rowDuomoFree: "Acceso libre a la plaza; conciertos, fuegos y las normas sobre vidrio y petardos los anuncia el calendario del Ayuntamiento",
    rowSquares3Free: "Entrada libre en Piazza Castello y el Parco Sempione, M1 Cairoli y Cadorna en las puertas, programa con el calendario municipal",
    rowMibWalk: "A pocos pasos de Piazza del Duomo, piano bar de Kent Funk a las 20:30 y sesión DJ house y hip hop desde las 23:30, 18+",
    rowNepenthaDome: "El Nepentha sirve cena de gala y noche de club en Piazza Diaz, The Dome cena a la carta en la séptima planta frente a la catedral",
    rowMarcheseScala: "Cena de gala en los salones de mármol detrás de la Scala, sesión DJ y actuación en directo desde las 00:01 hasta las 03:00",

    rowBesanaDome: "Cena de gala bajo la cúpula histórica con un vino cada dos comensales, música en directo y sesión DJ (20:30 - 03:30)",
    rowJazzOrient: "Cena espectáculo Orient Express con brindis R de Ruinart a medianoche, luego club con Anyma Blue y Michel Corradi",
    rowBlueNoteGospel: "Harlem Gospel Choir en directo, apertura de Pepe y Pancho Ragonese Duo a las 21:00 y gran lotería a las 23:00",
    rowZeligManzoni: "Cabaré en directo en dos actos a las 22:15 con panettone y brindis, y Vincenzo Salemme en el Teatro Manzoni a las 17:00 y a las 21:30",
    rowCaciara7Course: "Cena espectáculo cantada de siete platos con actuación en directo y sesión DJ, tema La Dolce Vita (21:00 - 04:00)",
    rowAtmosferaSold: "Los dos turnos de la cena en el tranvía histórico están completos; alternativas en el centro Bischeri 140 euros, Bobino 120 euros y Blue Note 115 euros",
  },

  fr: {
    nye: "Nouvel An 2027",
    city: "Milan",
    focusBai: "Ici le Nouvel An se lit côté montagne : tu redescends d'un chalet ou des thermes et la nuit milanaise, c'est le retour.",
    focusDuo: "Ici le Nouvel An se lit côté place : le décompte se fait dehors et le club doit rester à pied de là.",
    focusSpe: "Ici le Nouvel An se lit côté insolite : d'abord un dîner spectacle, un concert gospel ou une scène de cabaret, la piste ensuite.",
    ancDiscoNye: "clubs du Nouvel An 2027 à Milan",
    ancCouplesNye: "Nouvel An 2027 romantique en couple",

    bai_title: "Nouvel An en Chalet, Motoneige et Thermes en Lombardie 2027",
    bai_disp: "Nouvel An en chalet, motoneige et thermes en montagne",
    bai_anc: "Nouvel An 2027 en chalet, motoneige et thermes en montagne",
    bai_h2: "Chalets à 2 000 mètres, motoneiges et bassins thermaux : tous les tarifs confirmés du 31 décembre 2026",
    bai_h3: "Où le Nouvel An en montagne en Lombardie est déjà bouclé",
    bai_lead_pre: "Quatre vallées lombardes ont déjà bouclé leur 31 décembre avec un prix publié : Valmalenco, Livigno, Bormio et Aprica. Horaires du téléphérique, transferts en motoneige et fermeture des thermes tiennent sur une seule page,",
    bai_lead_post: "et ce guide les lit à côté de la nuit milanaise où tu rentres le 1er janvier.",
    bai_deep: "L'écart est large volontairement. La descente aux flambeaux des moniteurs de ski ne coûte rien, le forfait de la Baita Campanacci à 2 000 mètres est à 149 euros téléphérique aller-retour compris, le Nouvel An thermal de Sirmione est à 198 euros avec les bassins ouverts jusqu'à 03:00, les cinq jours de la World Winter Week à Aprica sont à 399 euros Gold / 459 euros Platinum avec Service de Conciergerie et frais de transaction (15 %) et cinq nuits en appartement à Bormio, près des remontées du Stelvio, sont à 450 euros par personne. Là où un refuge n'a pas encore publié son programme du 31 décembre, la ligne le dit, et le Concierge te met sur liste d'attente au lieu de deviner un prix.",
    bai_exc: "Nouvel An 2027 en montagne confirmé en Lombardie : chalets à 2 000 m, Aprica 399/459 euros, Bormio 450 euros et thermes de Sirmione jusqu'à 03:00.",
    bai_faq_q: "Combien coûte vraiment un Nouvel An 2027 en chalet ou aux thermes en montagne en Lombardie ?",
    bai_faq_a: "De zéro à 459 euros par personne, et c'est le format qui fait l'écart, plus que l'altitude. Les descentes aux flambeaux des moniteurs de ski à Livigno, Bormio et Ponte di Legno sont des événements publics gratuits. La Baita Campanacci à 2 000 mètres en Valmalenco est à 149 euros avec le téléphérique Snow Eagle aller-retour, spritz à volonté, dîner chanté vin à volonté et soirée. Le Nouvel An thermal de Sirmione est à 198 euros avec bassins et saunas jusqu'à 03:00. Livigno va de la soirée gratuite à 22:30 aux 350 euros à 3 000 mètres. Cinq jours et quatre nuits à Aprica sont à 399 euros Gold / 459 euros Platinum avec Service de Conciergerie et frais de transaction (15 %) au paiement en ligne, et cinq nuits à Bormio à 450 euros. Avec le virement convenu sur WhatsApp, tu paies le prix de l'établissement sans supplément, tandis que le paiement direct sur le site applique Service de Conciergerie et frais de transaction (20 %).",

    duo_title: "Nouvel An Piazza Duomo Milan 2027 : Concert et Clubs à Pied",
    duo_disp: "Nouvel An Piazza Duomo, places gratuites et clubs à pied",
    duo_anc: "Nouvel An 2027 sur les places de Milan",
    duo_h2: "Les places gratuites et les clubs que tu rejoins à pied depuis le Duomo",
    duo_h3: "Piazza del Duomo, Castello, Darsena et Arco della Pace le 31 décembre",
    duo_lead_pre: "Quatre places de Milan ouvrent gratuitement le 31 décembre et la ville publie son programme toujours tard. Plutôt que de l'attendre, cette page part de ce qui est déjà signé et horodaté,",
    duo_lead_post: "puis mesure chaque club à sa distance du décompte que tu viens de quitter.",
    duo_deep: "La séquence qui marche, c'est la place d'abord, le club après minuit. Piazza del Duomo, Piazza Castello avec le Parco Sempione, la Darsena et l'Arco della Pace avec la Piazza Gae Aulenti ne coûtent rien et se trouvent toutes sur la M1, M2, M3 ou M5. Depuis le Duomo, le MIB au 10 Via Gaetano Negri et le Nepentha au 1 Piazza Diaz sont à quelques pas, The Dome occupe le septième étage du 2 Via Mazzini face à la cathédrale, Il Marchese se cache derrière la Scala au 3 Via dei Bossi et le REPVBLIC est à trois stations de M3. L'entrée après minuit démarre à 40 euros et le dîner servi à 150 euros.",
    duo_exc: "Piazza del Duomo et les trois autres places gratuites de Milan le 31/12/2026, métro de nuit et clubs à pied avec leurs tarifs officiels.",
    duo_faq_q: "Y a-t-il un concert gratuit Piazza del Duomo pour le Nouvel An 2027, et où aller après minuit ?",
    duo_faq_a: "La place est gratuite et ouverte, mais le programme du 31 décembre 2026, concerts, feux et arrêtés sur le verre et les pétards, sort avec le calendrier municipal : d'où la mention à annoncer plutôt qu'une affiche inventée. Pour l'après-minuit, les salles confirmées les plus proches sont le MIB au 10 Via Gaetano Negri à 40 euros après 00:00 ou 160 euros avec le dîner servi, le Nepentha au 1 Piazza Diaz à 90 euros dîner et club compris, Il Marchese au 3 Via dei Bossi à 60 euros dès 00:30, et le REPVBLIC à 45 euros par virement, à trois stations de M3 du Duomo. Les lignes M1 à M5 et les bus de nuit NM1 à NM4 roulent toute la nuit avec le ticket à 2,20 euros.",

    spe_title: "Nouvel An Insolite et Original à Milan 2027 : 16 Formats Spéciaux",
    spe_disp: "Nouvel An spécial, insolite et différent à Milan",
    spe_anc: "Nouvel An 2027 spécial et insolite à Milan",
    spe_h2: "Seize façons de passer le 31 décembre qui ne sont pas une soirée en club",
    spe_h3: "Dîners spectacles, gospel, cabaret, terrasses panoramiques et thermes : ce qui est confirmé",
    spe_lead_pre: "Un dîner de gala sous une coupole du XVIIIe siècle, un chœur gospel, un cabaret en deux actes, un tramway déjà complet : les formats de cette page ont un programme et une heure, pas seulement une piste,",
    spe_lead_post: "et chaque ligne dit si la salle a confirmé, hésite encore ou affiche complet.",
    spe_deep: "La partie utile, c'est le confirmé. La Rotonda della Besana sert le dîner de gala sous la coupole historique dès 20:30 à 190 euros, le Blue Note accueille le Harlem Gospel Choir à 115 euros avec la première partie à 21:00, l'Area Zelig met le cabaret en deux actes à l'affiche à 22:15 pour 107 ou 135 euros, Vincenzo Salemme joue au Teatro Manzoni à 17:00 et 21:30 de 40 à 130 euros, la Caciara propose le dîner spectacle sept plats dès 21:00 à 140 euros et la Terrazza Gallia va de 135 à 225 euros avec un tarif réduit pour les enfants. Le tramway historique ATMosfera est complet sur les deux services et la page t'envoie vers les alternatives du centre.",
    spe_exc: "Seize formats de Nouvel An 2027 insolites à Milan : coupoles historiques, Harlem Gospel Choir, cabaret, terrasses, thermes et chalet à 2 000 m.",
    spe_faq_q: "Quelle est la chose la plus insolite que l'on puisse réellement réserver à Milan pour le Nouvel An 2027 ?",
    spe_faq_a: "Les six confirmées sur lesquelles il vaut mieux prendre une décision tôt. Le Harlem Gospel Choir au Blue Note, 37 Via Pietro Borsieri, est à 115 euros avec une boisson, la coupe de minuit et la loterie à 23:00. La Rotonda della Besana sert le dîner sous la coupole au 12 Via Enrico Besana à 190 euros avec un vin pour deux convives. Le Jazz Cafe, 8 Corso Sempione, propose le dîner spectacle Orient Express à 170 euros avec une coupe R de Ruinart, ou 40 euros après minuit. L'Area Zelig, 140 Viale Monza, est à 107 euros en tribune et 135 euros en parterre pour le spectacle de 22:15. La Caciara, 5 Via Alessandro Tadino, c'est un dîner chanté sept plats à 140 euros. La Baita Campanacci à 2 000 mètres en Valmalenco est à 149 euros téléphérique compris. ATMosfera, le tramway restaurant historique, est complet sur les deux services.",

    rowCampanacci: "Téléphérique Snow Eagle aller-retour, spritz à volonté, dîner chanté vin à volonté et soirée, 18-25 ans (18:45 - 03:00)",
    rowAprica5d: "5 jours et 4 nuits pour les 18-26 ans, 50 km de pistes reliées, après-ski gratuits sur les pistes, soirées WWW chaque soir, entrée gratuite le 1er janvier au Charlie Disco Club, Service de Conciergerie et frais de transaction (15 %)",
    rowBormioOrch: "5 nuits du 28 décembre au 2 janvier, place en appartement de 2 à 8 personnes à côté des remontées du Stelvio et des thermes",
    rowLivigno3k: "Dîner gourmet Kosmo avec I Paipers sur scène à 20:00, buffet du Nouvel An au Stalet, réveillon à 3 000 mètres et soirée gratuite dès 22:30",
    rowBaitaOnReq: "Les refuges et les loueurs de motoneiges de Livigno, Bormio, Madesimo et du Tonale n'ont pas encore publié leur programme du 31 décembre",
    rowSnowcatDolomiti: "Montée en dameuse depuis le téléphérique Cretaz, menu spécial, DJ set et champagne de minuit sous le Cervin dès 19:30",
    rowTorchFree: "Descente aux flambeaux publique et gratuite des moniteurs de ski, horaires et points de rendez-vous annoncés par les mairies, les écoles de ski et les offices de tourisme",

    rowDuomoFree: "Accès libre à la place ; concerts, feux et arrêtés sur le verre et les pétards sont annoncés par le calendrier municipal",
    rowSquares3Free: "Entrée libre à Piazza Castello et au Parco Sempione, M1 Cairoli et Cadorna aux portes, programme avec le calendrier municipal",
    rowMibWalk: "À quelques pas de la Piazza del Duomo, piano bar de Kent Funk à 20:30 et DJ set house et hip hop dès 23:30, 18+",
    rowNepenthaDome: "Le Nepentha sert dîner de gala et soirée club Piazza Diaz, The Dome dîne à la carte au septième étage face à la cathédrale",
    rowMarcheseScala: "Dîner de gala dans les salons de marbre derrière la Scala, DJ set et spectacle sur scène de 00:01 jusqu'à 03:00",

    rowBesanaDome: "Dîner de gala sous la coupole historique avec un vin pour deux convives, musique sur scène et DJ set (20:30 - 03:30)",
    rowJazzOrient: "Dîner spectacle Orient Express avec coupe R de Ruinart à minuit, puis club avec Anyma Blue et Michel Corradi",
    rowBlueNoteGospel: "Harlem Gospel Choir sur scène, première partie de Pepe et Pancho Ragonese Duo à 21:00 et grande loterie à 23:00",
    rowZeligManzoni: "Cabaret sur scène en deux actes à 22:15 avec panettone et coupe pétillante, et Vincenzo Salemme au Teatro Manzoni à 17:00 et 21:30",
    rowCaciara7Course: "Dîner spectacle chanté sept plats avec spectacle sur scène et DJ set, thème La Dolce Vita (21:00 - 04:00)",
    rowAtmosferaSold: "Les deux services du dîner à bord du tramway historique sont complets ; alternatives au centre : Bischeri 140 euros, Bobino 120 euros et Blue Note 115 euros",
  },

  de: {
    nye: "Silvester 2027",
    city: "Mailand",
    focusBai: "Hier wird Silvester von der Bergseite gelesen: Du kommst von einer Hütte oder aus der Therme herunter, und die Mailänder Nacht ist der Rückweg.",
    focusDuo: "Hier wird Silvester von der Platzseite gelesen: Der Countdown ist draußen, und der Club muss zu Fuß davon erreichbar sein.",
    focusSpe: "Hier wird Silvester von der ungewöhnlichen Seite gelesen: zuerst ein Dinner mit Show, ein Gospelkonzert oder eine Kabarettbühne, die Tanzfläche danach.",
    ancDiscoNye: "Silvester-Clubs 2027 in Mailand",
    ancCouplesNye: "romantisches Silvester 2027 für Paare",

    bai_title: "Silvester Berghütte, Motorschlitten & Thermen Lombardei 2027",
    bai_disp: "Silvester in der Berghütte, mit Motorschlitten und Therme",
    bai_anc: "Silvester 2027 in Berghütte, mit Motorschlitten und Therme",
    bai_h2: "Hütten auf 2.000 Metern, Motorschlitten und Thermalbecken: alle bestätigten Preise für den 31. Dezember 2026",
    bai_h3: "Wo das Bergsilvester in der Lombardei schon feststeht",
    bai_lead_pre: "Vier lombardische Täler haben ihren 31. Dezember mit einem veröffentlichten Preis abgeschlossen: Valmalenco, Livigno, Bormio und Aprica. Seilbahnzeiten, Motorschlitten-Transfers und Thermenschluss stehen auf einer einzigen Seite,",
    bai_lead_post: "und dieser Ratgeber liest sie neben der Mailänder Nacht, in die du am 1. Januar zurückfährst.",
    bai_deep: "Die Spanne ist absichtlich groß. Die Fackelabfahrt der Skilehrer kostet nichts, das Paket der Baita Campanacci auf 2.000 Metern liegt bei 149 Euro inklusive Seilbahn hin und zurück, das Thermalsilvester in Sirmione bei 198 Euro mit Becken bis 03:00, fünf Tage bei der World Winter Week in Aprica kosten 399 Euro Gold / 459 Euro Platinum mit Concierge-Service und Transaktionsgebühren (15 %), und fünf Nächte in einer Wohnung in Bormio neben den Stelvio-Liften kosten 450 Euro pro Person. Wo eine Hütte ihr Programm für den 31. Dezember noch nicht veröffentlicht hat, sagt die Zeile das, und der Concierge setzt dich auf die Warteliste, statt einen Preis zu raten.",
    bai_exc: "Bestätigtes Bergsilvester 2027 in der Lombardei: Hütten auf 2.000 m, Aprica 399/459 Euro, Bormio 450 Euro und Therme Sirmione bis 03:00.",
    bai_faq_q: "Was kostet ein Silvester 2027 in der Berghütte oder in der Therme in der Lombardei wirklich?",
    bai_faq_a: "Von null bis 459 Euro pro Person, und den Unterschied macht das Format, nicht die Höhe. Die Fackelabfahrten der Skilehrer in Livigno, Bormio und Ponte di Legno sind kostenlose öffentliche Veranstaltungen. Die Baita Campanacci auf 2.000 Metern im Valmalenco kostet 149 Euro mit der Snow-Eagle-Seilbahn hin und zurück, unbegrenztem Spritz, gesungenem Dinner mit unbegrenztem Wein und Feier. Das Thermalsilvester in Sirmione kostet 198 Euro mit Becken und Saunen bis 03:00. Livigno reicht von der kostenlosen Feier ab 22:30 bis zu 350 Euro auf 3.000 Metern. Fünf Tage und vier Nächte in Aprica kosten 399 Euro Gold / 459 Euro Platinum mit Concierge-Service und Transaktionsgebühren (15 %) bei Online-Zahlung, fünf Nächte in Bormio 450 Euro. Mit der per WhatsApp vereinbarten Überweisung zahlst du den Hauspreis ohne Zuschlag, während die Direktzahlung auf der Seite Concierge-Service und Transaktionsgebühren (20 %) einschließt.",

    duo_title: "Silvester Piazza Duomo Mailand 2027: Konzert & Clubs zu Fuß",
    duo_disp: "Silvester an der Piazza Duomo, freie Plätze und Clubs zu Fuß",
    duo_anc: "Silvester 2027 auf den Plätzen von Mailand",
    duo_h2: "Die kostenlosen Plätze und die Clubs, die du vom Duomo zu Fuß erreichst",
    duo_h3: "Piazza del Duomo, Castello, Darsena und Arco della Pace am 31. Dezember",
    duo_lead_pre: "Vier Mailänder Plätze öffnen am 31. Dezember kostenlos, und die Stadt veröffentlicht ihr Programm jedes Jahr spät. Statt darauf zu warten, startet diese Seite bei dem, was schon unterschrieben und terminiert ist,",
    duo_lead_post: "und misst dann jeden Club daran, wie weit er vom gerade verlassenen Countdown entfernt ist.",
    duo_deep: "Die Reihenfolge, die funktioniert, heißt Platz zuerst, Club nach Mitternacht. Piazza del Duomo, Piazza Castello mit dem Parco Sempione, die Darsena und der Arco della Pace mit der Piazza Gae Aulenti kosten nichts und liegen alle an der M1, M2, M3 oder M5. Vom Duomo sind das MIB in der Via Gaetano Negri 10 und das Nepentha an der Piazza Diaz 1 wenige Schritte entfernt, The Dome sitzt im siebten Stock der Via Mazzini 2 gegenüber dem Dom, Il Marchese liegt hinter der Scala in der Via dei Bossi 3 und das REPVBLIC drei M3-Stationen weiter. Der Eintritt nach Mitternacht beginnt bei 40 Euro, das servierte Galadinner bei 150 Euro.",
    duo_exc: "Piazza del Duomo und die drei anderen freien Mailänder Plätze am 31.12.2026, Nachtmetro und Clubs zu Fuß mit allen offiziellen Preisen.",
    duo_faq_q: "Gibt es zu Silvester 2027 ein Gratiskonzert auf der Piazza del Duomo, und wohin geht es nach Mitternacht?",
    duo_faq_a: "Der Platz ist kostenlos und offen, doch das Programm für den 31. Dezember 2026 mit Konzerten, Feuerwerk und den Auflagen zu Glas und Böllern kommt mit dem Stadtkalender: deshalb steht hier noch nicht angekündigt statt eines erfundenen Programms. Für die Zeit nach Mitternacht sind die nächsten bestätigten Säle das MIB in der Via Gaetano Negri 10 mit 40 Euro nach 00:00 oder 160 Euro für das servierte Dinner, das Nepentha an der Piazza Diaz 1 mit 90 Euro für Dinner und Club, Il Marchese in der Via dei Bossi 3 mit 60 Euro ab 00:30 und das REPVBLIC mit 45 Euro per Überweisung, drei M3-Stationen vom Duomo. Die Linien M1 bis M5 und die Nachtbusse NM1 bis NM4 fahren die ganze Nacht mit dem Ticket zu 2,20 Euro.",

    spe_title: "Besonderes & Ungewöhnliches Silvester Mailand 2027: 16 Formate",
    spe_disp: "Besonderes, ungewöhnliches und anderes Silvester in Mailand",
    spe_anc: "besonderes und ungewöhnliches Silvester 2027 in Mailand",
    spe_h2: "Sechzehn Arten, den 31. Dezember zu verbringen, die kein Clubabend sind",
    spe_h3: "Dinnershows, Gospel, Kabarett, Dachterrassen und Thermen: was bestätigt ist",
    spe_lead_pre: "Ein Galadinner unter einer Kuppel aus dem 18. Jahrhundert, ein Gospelchor, ein Kabarett in zwei Akten, eine Tram, die schon ausverkauft ist: die Formate dieser Seite haben Programm und Uhrzeit, nicht nur eine Tanzfläche,",
    spe_lead_post: "und jede Zeile sagt, ob das Haus bestätigt hat, noch entscheidet oder ausverkauft ist.",
    spe_deep: "Der nützliche Teil ist der bestätigte. Die Rotonda della Besana serviert das Galadinner unter der historischen Kuppel ab 20:30 für 190 Euro, das Blue Note holt den Harlem Gospel Choir für 115 Euro mit Vorprogramm um 21:00, das Area Zelig bringt das Kabarett in zwei Akten um 22:15 für 107 oder 135 Euro auf die Bühne, Vincenzo Salemme spielt im Teatro Manzoni um 17:00 und 21:30 für 40 bis 130 Euro, die Caciara fährt die Sieben-Gänge-Dinnershow ab 21:00 für 140 Euro auf, und die Terrazza Gallia reicht von 135 bis 225 Euro mit reduziertem Kinderpreis. Die historische Tram ATMosfera ist in beiden Schichten ausverkauft, und die Seite schickt dich zu den Alternativen im Zentrum.",
    spe_exc: "Sechzehn ungewöhnliche Silvesterformate 2027 in Mailand: historische Kuppeln, Harlem Gospel Choir, Kabarett, Dachterrassen, Thermen und 2.000-m-Hütte.",
    spe_faq_q: "Was ist das Ungewöhnlichste, das man in Mailand für Silvester 2027 wirklich buchen kann?",
    spe_faq_a: "Die sechs bestätigten Abende, für die man früh eine Entscheidung treffen sollte. Der Harlem Gospel Choir im Blue Note in der Via Pietro Borsieri 37 kostet 115 Euro mit einem Getränk, dem Mitternachtsanstoß und der Verlosung um 23:00. Die Rotonda della Besana serviert das Dinner unter der Kuppel in der Via Enrico Besana 12 für 190 Euro mit einer Flasche Wein je zwei Gästen. Das Jazz Cafe am Corso Sempione 8 fährt die Dinnershow Orient Express für 170 Euro mit R-de-Ruinart-Anstoß auf, oder 40 Euro nach Mitternacht. Das Area Zelig am Viale Monza 140 kostet 107 Euro auf der Tribüne und 135 Euro im Parkett für die Vorstellung um 22:15. Die Caciara in der Via Alessandro Tadino 5 ist eine gesungene Sieben-Gänge-Show für 140 Euro. Die Baita Campanacci auf 2.000 Metern im Valmalenco kostet 149 Euro inklusive Seilbahn. ATMosfera, das historische Tram-Restaurant, ist in beiden Schichten ausverkauft.",

    rowCampanacci: "Snow-Eagle-Seilbahn hin und zurück, unbegrenzter Spritz, gesungenes Dinner mit unbegrenztem Wein und Feier, 18-25 Jahre (18:45 - 03:00)",
    rowAprica5d: "5 Tage und 4 Nächte für 18- bis 26-Jährige, 50 km verbundene Pisten, kostenlose Après-Ski auf der Piste, WWW-Abendpartys, freier Eintritt am 1. Januar im Charlie Disco Club, Concierge-Service und Transaktionsgebühren (15 %)",
    rowBormioOrch: "5 Nächte vom 28. Dezember bis 2. Januar, Bettplatz in einer Wohnung für 2 bis 8 Gäste neben den Stelvio-Liften und den Thermen",
    rowLivigno3k: "Kosmo-Gourmetdinner mit I Paipers live um 20:00, Silvesterbuffet im Stalet, Feier auf 3.000 Metern und freier Eintritt ab 22:30",
    rowBaitaOnReq: "Die Hütten und Motorschlitten-Anbieter in Livigno, Bormio, Madesimo und am Tonale haben ihr Programm für den 31. Dezember noch nicht veröffentlicht",
    rowSnowcatDolomiti: "Auffahrt mit der Pistenraupe von der Seilbahn Cretaz, Spezialmenü, DJ-Set und Mitternachtschampagner unter dem Matterhorn ab 19:30",
    rowTorchFree: "Kostenlose öffentliche Fackelabfahrt der Skilehrer, Zeiten und Treffpunkte geben Gemeinden, Skischulen und Tourismusbüros bekannt",

    rowDuomoFree: "Freier Zugang zum Platz; Konzerte, Feuerwerk und die Auflagen zu Glas und Böllern kündigt der Stadtkalender an",
    rowSquares3Free: "Freier Eintritt an der Piazza Castello und im Parco Sempione, M1 Cairoli und Cadorna an den Toren, Programm mit dem Stadtkalender",
    rowMibWalk: "Wenige Schritte von der Piazza del Duomo, Pianobar von Kent Funk um 20:30 und House- oder Hip-Hop-DJ-Set ab 23:30, 18+",
    rowNepenthaDome: "Das Nepentha serviert Galadinner und Clubnacht an der Piazza Diaz, The Dome speist à la carte im siebten Stock gegenüber dem Dom",
    rowMarcheseScala: "Galadinner in den Marmorsälen hinter der Scala, DJ-Set und Live-Auftritt von 00:01 bis 03:00",

    rowBesanaDome: "Galadinner unter der historischen Kuppel mit einem Wein je zwei Gästen, Livemusik und DJ-Set (20:30 - 03:30)",
    rowJazzOrient: "Dinnershow Orient Express mit R-de-Ruinart-Anstoß um Mitternacht, danach Club mit Anyma Blue und Michel Corradi",
    rowBlueNoteGospel: "Harlem Gospel Choir live, Vorprogramm von Pepe und Pancho Ragonese Duo um 21:00 und große Verlosung um 23:00",
    rowZeligManzoni: "Live-Kabarett in zwei Akten um 22:15 mit Panettone und Sekt-Anstoß, und Vincenzo Salemme im Teatro Manzoni um 17:00 und 21:30",
    rowCaciara7Course: "Gesungene Sieben-Gänge-Dinnershow mit Live-Auftritt und DJ-Set, Thema La Dolce Vita (21:00 - 04:00)",
    rowAtmosferaSold: "Beide Dinner-Schichten in der historischen Tram sind ausgebucht; Alternativen im Zentrum sind Bischeri 140 Euro, Bobino 120 Euro und Blue Note 115 Euro",
  },

  pt: {
    nye: "Réveillon 2027",
    city: "Milão",
    focusBai: "Aqui o Réveillon lê-se pelo lado da montanha: desces de um chalé ou das termas e a noite de Milão é o regresso.",
    focusDuo: "Aqui o Réveillon lê-se pelo lado da praça: a contagem decrescente é ao ar livre e o clube tem de ficar a pé dali.",
    focusSpe: "Aqui o Réveillon lê-se pelo lado insólito: primeiro um jantar espetáculo, um concerto gospel ou um palco de cabaré, a pista depois.",
    ancDiscoNye: "discotecas de Réveillon 2027 em Milão",
    ancCouplesNye: "Réveillon 2027 romântico para casais",

    bai_title: "Réveillon em Chalé, Motoneve e Termas na Montanha Lombardia 2027",
    bai_disp: "Réveillon em chalé, motoneve e termas na montanha",
    bai_anc: "Réveillon 2027 em chalé, motoneve e termas na montanha",
    bai_h2: "Chalés a 2.000 metros, motoneves e piscinas termais: todas as tarifas confirmadas para 31 de dezembro de 2026",
    bai_h3: "Onde o Réveillon de montanha na Lombardia já está fechado",
    bai_lead_pre: "Quatro vales da Lombardia já fecharam o seu 31 de dezembro com um valor publicado: Valmalenco, Livigno, Bormio e Aprica. Horários do teleférico, transferes de motoneve e fecho das termas estão numa só página,",
    bai_lead_post: "e este guia lê-os ao lado da noite de Milão para onde regressas a 1 de janeiro.",
    bai_deep: "A amplitude é grande de propósito. A descida de archotes dos monitores de esqui não custa nada, o pacote da Baita Campanacci a 2.000 metros são 149 euros com teleférico de ida e volta incluído, o Réveillon termal de Sirmione são 198 euros com as piscinas abertas até às 03:00, os cinco dias da World Winter Week em Aprica são 399 euros Gold / 459 euros Platinum com Serviço de Conciergerie e taxas de transação (15%) e cinco noites em apartamento em Bormio, junto aos teleféricos do Stelvio, são 450 euros por pessoa. Onde um refúgio ainda não publicou o programa de 31 de dezembro, a linha di-lo, e o Concierge põe-te em lista de espera em vez de adivinhar um preço.",
    bai_exc: "Réveillon 2027 de montanha confirmado na Lombardia: chalés a 2.000 m, Aprica 399/459 euros, Bormio 450 euros e termas de Sirmione até às 03:00.",
    bai_faq_q: "Quanto custa realmente um Réveillon 2027 em chalé ou nas termas de montanha na Lombardia?",
    bai_faq_a: "De zero a 459 euros por pessoa, e a diferença está no formato mais do que na altitude. As descidas de archotes dos monitores de esqui em Livigno, Bormio e Ponte di Legno são eventos públicos gratuitos. A Baita Campanacci a 2.000 metros em Valmalenco são 149 euros com o teleférico Snow Eagle de ida e volta, spritz ilimitado, jantar cantado com vinho livre e festa. O Réveillon termal de Sirmione são 198 euros com piscinas e saunas até às 03:00. Livigno vai da festa gratuita às 22:30 aos 350 euros a 3.000 metros. Cinco dias e quatro noites em Aprica são 399 euros Gold / 459 euros Platinum com Serviço de Conciergerie e taxas de transação (15%) no pagamento online, e cinco noites em Bormio 450 euros. Com a transferência combinada no WhatsApp pagas o preço da casa sem acréscimo, enquanto o pagamento direto no portal aplica Serviço de Conciergerie e taxas de transação (20%).",

    duo_title: "Réveillon Piazza Duomo Milão 2027: Concerto, Praças e Clubes",
    duo_disp: "Réveillon na Piazza Duomo, praças gratuitas e clubes a pé",
    duo_anc: "Réveillon 2027 nas praças de Milão",
    duo_h2: "As praças gratuitas e os clubes a que chegas a pé desde o Duomo",
    duo_h3: "Piazza del Duomo, Castello, Darsena e Arco della Pace a 31 de dezembro",
    duo_lead_pre: "Quatro praças de Milão abrem de graça a 31 de dezembro e a câmara publica o programa sempre tarde. Em vez de o esperar, esta página parte do que já está assinado e com hora marcada,",
    duo_lead_post: "e depois mede cada clube pela distância à contagem decrescente que acabaste de deixar.",
    duo_deep: "A sequência que funciona é praça primeiro, clube depois da meia-noite. Piazza del Duomo, Piazza Castello com o Parco Sempione, a Darsena e o Arco della Pace com a Piazza Gae Aulenti não custam nada e estão todas na M1, M2, M3 ou M5. Do Duomo, o MIB na Via Gaetano Negri 10 e o Nepentha na Piazza Diaz 1 ficam a poucos passos, o The Dome está no sétimo piso da Via Mazzini 2 em frente à catedral, o Il Marchese fica atrás da Scala na Via dei Bossi 3 e o REPVBLIC a três estações de M3. A entrada depois da meia-noite começa nos 40 euros e o jantar servido nos 150 euros.",
    duo_exc: "Piazza del Duomo e as outras três praças gratuitas de Milão a 31/12/2026, metro noturno e clubes a pé com todas as tarifas oficiais.",
    duo_faq_q: "Há concerto gratuito na Piazza del Duomo no Réveillon 2027 e para onde se vai depois da meia-noite?",
    duo_faq_a: "A praça é gratuita e aberta, mas o programa de 31 de dezembro de 2026, com concertos, fogo e as regras sobre vidro e petardos, sai com o calendário da câmara: por isso a página marca-o como a anunciar em vez de inventar um cartaz. Para depois da meia-noite as salas confirmadas mais próximas são o MIB na Via Gaetano Negri 10 a 40 euros depois das 00:00 ou 160 euros com jantar servido, o Nepentha na Piazza Diaz 1 a 90 euros entre jantar e clube, o Il Marchese na Via dei Bossi 3 a 60 euros a partir das 00:30 e o REPVBLIC a 45 euros por transferência, a três estações de M3 do Duomo. As linhas M1 a M5 e os autocarros noturnos NM1 a NM4 circulam toda a noite com o bilhete de 2,20 euros.",

    spe_title: "Réveillon Especial e Inusitado em Milão 2027: 16 Formatos Únicos",
    spe_disp: "Réveillon especial, insólito e diferente em Milão",
    spe_anc: "Réveillon 2027 especial e insólito em Milão",
    spe_h2: "Dezesseis maneiras de passar 31 de dezembro que não são uma noite de discoteca",
    spe_h3: "Jantares espetáculo, gospel, cabaré, terraços panorâmicos e termas: o que está confirmado",
    spe_lead_pre: "Um jantar de gala sob uma cúpula do século XVIII, um coro gospel, um cabaré em dois atos, um elétrico já esgotado: os formatos desta página têm programa e hora, não só uma pista,",
    spe_lead_post: "e cada linha diz se a casa confirmou, ainda está a decidir ou está esgotada.",
    spe_deep: "A parte útil é a confirmada. A Rotonda della Besana serve o jantar de gala sob a cúpula histórica desde as 20:30 por 190 euros, o Blue Note traz o Harlem Gospel Choir por 115 euros com a abertura às 21:00, a Area Zelig põe em cena o cabaré em dois atos às 22:15 por 107 ou 135 euros, Vincenzo Salemme atua no Teatro Manzoni às 17:00 e às 21:30 de 40 a 130 euros, a Caciara faz o jantar espetáculo de sete pratos desde as 21:00 por 140 euros e a Terrazza Gallia vai de 135 a 225 euros com tarifa reduzida para crianças. O elétrico histórico ATMosfera está esgotado nos dois turnos e a página envia-te para as alternativas do centro.",
    spe_exc: "Dezesseis formatos de Réveillon 2027 insólitos em Milão: cúpulas históricas, Harlem Gospel Choir, cabaré, terraços, termas e chalé a 2.000 m.",
    spe_faq_q: "Qual é a coisa mais insólita que se pode realmente reservar em Milão para o Réveillon 2027?",
    spe_faq_a: "As seis confirmadas sobre as quais vale a pena tomar uma decisão cedo. O Harlem Gospel Choir no Blue Note da Via Pietro Borsieri 37 são 115 euros com uma bebida, o brinde da meia-noite e a lotaria às 23:00. A Rotonda della Besana serve o jantar sob a cúpula na Via Enrico Besana 12 por 190 euros com um vinho por cada dois convidados. O Jazz Cafe do Corso Sempione 8 faz o jantar espetáculo Orient Express por 170 euros com brinde R de Ruinart, ou 40 euros depois da meia-noite. A Area Zelig do Viale Monza 140 são 107 euros na bancada e 135 euros na plateia para o espetáculo das 22:15. A Caciara da Via Alessandro Tadino 5 é um jantar cantado de sete pratos por 140 euros. A Baita Campanacci a 2.000 metros em Valmalenco são 149 euros com o teleférico incluído. O ATMosfera, o elétrico restaurante histórico, está esgotado nos dois turnos.",

    rowCampanacci: "Teleférico Snow Eagle ida e volta, spritz ilimitado, jantar cantado com vinho livre e festa, 18-25 anos (18:45 - 03:00)",
    rowAprica5d: "5 dias e 4 noites para 18-26 anos, 50 km de pistas ligadas, festas de tarde gratuitas na pista, festas WWW todas as noites, entrada gratuita a 1 de janeiro no Charlie Disco Club, Serviço de Conciergerie e taxas de transação (15%)",
    rowBormioOrch: "5 noites de 28 de dezembro a 2 de janeiro, lugar em apartamento de 2 a 8 pessoas junto aos teleféricos do Stelvio e às termas",
    rowLivigno3k: "Jantar gourmet Kosmo com I Paipers ao vivo às 20:00, buffet de Réveillon no Stalet, festa a 3.000 metros e entrada gratuita a partir das 22:30",
    rowBaitaOnReq: "Os refúgios e os operadores de motoneve de Livigno, Bormio, Madesimo e Tonale ainda não publicaram o programa de 31 de dezembro",
    rowSnowcatDolomiti: "Subida em pisa-neves desde o teleférico Cretaz, menu especial, atuação de DJ e champanhe da meia-noite sob o Cervino a partir das 19:30",
    rowTorchFree: "Descida de archotes pública e gratuita dos monitores de esqui, horários e pontos de encontro anunciados pelas câmaras, escolas de esqui e postos de turismo",

    rowDuomoFree: "Acesso livre à praça; concertos, fogo e as regras sobre vidro e petardos são anunciados pelo calendário da câmara",
    rowSquares3Free: "Entrada livre na Piazza Castello e no Parco Sempione, M1 Cairoli e Cadorna às portas, programa com o calendário da câmara",
    rowMibWalk: "A poucos passos da Piazza del Duomo, piano bar de Kent Funk às 20:30 e atuação de DJ house e hip hop a partir das 23:30, 18+",
    rowNepenthaDome: "O Nepentha serve jantar de gala e noite de clube na Piazza Diaz, o The Dome janta à carta no sétimo piso em frente à catedral",
    rowMarcheseScala: "Jantar de gala nos salões de mármore atrás da Scala, atuação de DJ e música ao vivo das 00:01 até às 03:00",

    rowBesanaDome: "Jantar de gala sob a cúpula histórica com um vinho por cada dois convidados, música ao vivo e atuação de DJ (20:30 - 03:30)",
    rowJazzOrient: "Jantar espetáculo Orient Express com brinde R de Ruinart à meia-noite, depois clube com Anyma Blue e Michel Corradi",
    rowBlueNoteGospel: "Harlem Gospel Choir ao vivo, abertura de Pepe e Pancho Ragonese Duo às 21:00 e grande lotaria às 23:00",
    rowZeligManzoni: "Cabaré ao vivo em dois atos às 22:15 com panettone e brinde, e Vincenzo Salemme no Teatro Manzoni às 17:00 e às 21:30",
    rowCaciara7Course: "Jantar espetáculo cantado de sete pratos com espetáculo ao vivo e DJ, tema La Dolce Vita (21:00 - 04:00)",
    rowAtmosferaSold: "Os dois turnos do jantar no elétrico histórico estão completos; alternativas no centro Bischeri 140 euros, Bobino 120 euros e Blue Note 115 euros",
  },

  nl: {
    nye: "Oud en Nieuw 2027",
    city: "Milaan",
    focusBai: "Hier lees je oudjaar vanaf de bergkant: je komt van een berghut of uit de thermen en de Milanese nacht is de terugweg.",
    focusDuo: "Hier lees je oudjaar vanaf de pleinkant: de aftelling is buiten en de club moet daar lopend vandaan liggen.",
    focusSpe: "Hier lees je oudjaar vanaf de ongewone kant: eerst een dinnershow, een gospelconcert of een cabaretpodium, de dansvloer daarna.",
    ancDiscoNye: "clubs met Oud en Nieuw 2027 in Milaan",
    ancCouplesNye: "romantisch Oud en Nieuw 2027 voor koppels",

    bai_title: "Oud en Nieuw Berghut, Sneeuwscooter & Thermen Lombardije 2027",
    bai_disp: "Oud en Nieuw in de berghut, met sneeuwscooter en thermen",
    bai_anc: "Oud en Nieuw 2027 in berghut, met sneeuwscooter en thermen",
    bai_h2: "Berghutten op 2.000 meter, sneeuwscooters en thermale baden: alle bevestigde tarieven voor 31 december 2026",
    bai_h3: "Waar het bergoudjaar in Lombardije al vastligt",
    bai_lead_pre: "Vier Lombardische valleien hebben hun 31 december al afgerond met een gepubliceerd bedrag: Valmalenco, Livigno, Bormio en Aprica. Kabelbaantijden, sneeuwscootertransfers en sluitingstijden van de thermen staan op één pagina,",
    bai_lead_post: "en deze gids leest ze naast de Milanese nacht waarheen je op 1 januari terugrijdt.",
    bai_deep: "De spreiding is bewust groot. De fakkeltocht van de skileraren kost niets, het pakket van Baita Campanacci op 2.000 meter is 149 euro met de kabelbaan heen en terug, het thermale oudjaar in Sirmione is 198 euro met baden open tot 03:00, vijf dagen tijdens World Winter Week in Aprica zijn 399 euro Gold / 459 euro Platinum met Conciergeservice en transactiekosten (15%) en vijf nachten in een appartement in Bormio naast de Stelvio-liften kosten 450 euro per persoon. Waar een berghut het programma van 31 december nog niet heeft gepubliceerd, zegt de regel dat, en de Concierge zet je op de wachtlijst in plaats van een prijs te gokken.",
    bai_exc: "Bevestigd bergoudjaar 2027 in Lombardije: berghutten op 2.000 m, Aprica 399/459 euro, Bormio 450 euro en thermen van Sirmione tot 03:00.",
    bai_faq_q: "Wat kost Oud en Nieuw 2027 in een berghut of bij de thermen in de bergen van Lombardije echt?",
    bai_faq_a: "Van nul tot 459 euro per persoon, en het verschil zit in de opzet eerder dan in de hoogte. De fakkeltochten van de skileraren in Livigno, Bormio en Ponte di Legno zijn gratis openbare evenementen. Baita Campanacci op 2.000 meter in Valmalenco is 149 euro met de Snow Eagle-kabelbaan heen en terug, onbeperkte spritz, gezongen diner met onbeperkte wijn en feest. Het thermale oudjaar in Sirmione is 198 euro met baden en sauna tot 03:00. Livigno gaat van een gratis feest vanaf 22:30 tot 350 euro op 3.000 meter. Vijf dagen en vier nachten in Aprica zijn 399 euro Gold / 459 euro Platinum met Conciergeservice en transactiekosten (15%) bij online betaling, vijf nachten in Bormio 450 euro. Met de via WhatsApp afgesproken overschrijving betaal je de huisprijs zonder opslag, terwijl directe betaling op de site Conciergeservice en transactiekosten (20%) omvat.",

    duo_title: "Oud en Nieuw Piazza Duomo Milaan 2027: Concert, Pleinen & Clubs",
    duo_disp: "Oud en Nieuw op Piazza Duomo, gratis pleinen en clubs te voet",
    duo_anc: "Oud en Nieuw 2027 op de pleinen van Milaan",
    duo_h2: "De gratis pleinen en de clubs die je te voet vanaf de Duomo bereikt",
    duo_h3: "Piazza del Duomo, Castello, Darsena en Arco della Pace op 31 december",
    duo_lead_pre: "Vier Milanese pleinen gaan op 31 december gratis open en de stad publiceert haar programma elk jaar laat. In plaats van daarop te wachten begint deze pagina bij wat al ondertekend en op tijd gezet is,",
    duo_lead_post: "en meet daarna elke club op de afstand tot de aftelling die je net verlaten hebt.",
    duo_deep: "De volgorde die werkt is plein eerst, club na middernacht. Piazza del Duomo, Piazza Castello met het Parco Sempione, de Darsena en de Arco della Pace met Piazza Gae Aulenti kosten niets en liggen allemaal aan de M1, M2, M3 of M5. Vanaf de Duomo liggen MIB in Via Gaetano Negri 10 en Nepentha op Piazza Diaz 1 op een paar minuten lopen, The Dome zit zeven etages hoog in Via Mazzini 2 tegenover de kathedraal, Il Marchese ligt achter de Scala in Via dei Bossi 3 en REPVBLIC is drie M3-haltes verder. Toegang na middernacht begint bij 40 euro en het geserveerde galadiner bij 150 euro.",
    duo_exc: "Piazza del Duomo en de drie andere gratis pleinen van Milaan op 31/12/2026, nachtmetro en clubs op loopafstand met alle officiële tarieven.",
    duo_faq_q: "Is er met Oud en Nieuw 2027 een gratis concert op Piazza del Duomo, en waar ga je heen na middernacht?",
    duo_faq_a: "Het plein is gratis en open, maar het programma van 31 december 2026 met concerten, vuurwerk en de regels over glas en knallers komt met de stadsagenda: daarom staat hier nog aan te kondigen in plaats van een verzonnen programma. Voor na middernacht zijn de dichtstbijzijnde bevestigde zalen MIB in Via Gaetano Negri 10 voor 40 euro na 00:00 of 160 euro met geserveerd diner, Nepentha op Piazza Diaz 1 voor 90 euro voor diner en club, Il Marchese in Via dei Bossi 3 voor 60 euro vanaf 00:30, en REPVBLIC voor 45 euro per overschrijving, drie M3-haltes van de Duomo. De lijnen M1 tot M5 en de nachtbussen NM1 tot NM4 rijden de hele nacht met een kaartje van 2,20 euro.",

    spe_title: "Bijzonder en Origineel Oud en Nieuw Milaan 2027: 16 Formats",
    spe_disp: "Bijzonder, ongewoon en anders Oud en Nieuw in Milaan",
    spe_anc: "bijzonder en ongewoon Oud en Nieuw 2027 in Milaan",
    spe_h2: "Zestien manieren om 31 december door te brengen die geen clubavond zijn",
    spe_h3: "Dinnershows, gospel, cabaret, dakterrassen en thermen: wat bevestigd is",
    spe_lead_pre: "Een galadiner onder een achttiende-eeuwse koepel, een gospelkoor, een cabaret in twee bedrijven, een tram die al is uitverkocht: de formats op deze pagina hebben een programma en een tijd, niet alleen een dansvloer,",
    spe_lead_post: "en elke regel zegt of de zaal bevestigd heeft, nog beslist of uitverkocht is.",
    spe_deep: "Het bevestigde deel is het nuttige. Rotonda della Besana serveert het galadiner onder de historische koepel vanaf 20:30 voor 190 euro, Blue Note haalt het Harlem Gospel Choir voor 115 euro met het voorprogramma om 21:00, Area Zelig zet het cabaret in twee bedrijven om 22:15 op de planken voor 107 of 135 euro, Vincenzo Salemme speelt in Teatro Manzoni om 17:00 en 21:30 voor 40 tot 130 euro, Caciara doet de zevengangen dinnershow vanaf 21:00 voor 140 euro en Terrazza Gallia gaat van 135 tot 225 euro met een kindertarief. De historische tram ATMosfera is in beide zittingen uitverkocht en de pagina stuurt je naar de alternatieven in het centrum.",
    spe_exc: "Zestien bijzondere formats voor Oud en Nieuw 2027 in Milaan: koepels, Harlem Gospel Choir, cabaret, dakterrassen, thermen en berghut op 2.000 m.",
    spe_faq_q: "Wat is het meest ongewone dat je in Milaan echt kunt boeken voor Oud en Nieuw 2027?",
    spe_faq_a: "De zes bevestigde avonden waarover je vroeg moet beslissen. Het Harlem Gospel Choir in Blue Note in Via Pietro Borsieri 37 is 115 euro met een drankje, de toost om middernacht en de loterij om 23:00. Rotonda della Besana serveert het diner onder de koepel in Via Enrico Besana 12 voor 190 euro met een wijn per twee gasten. Jazz Cafe in Corso Sempione 8 doet de Orient Express-dinnershow voor 170 euro met een R de Ruinart-toost, of 40 euro na middernacht. Area Zelig in Viale Monza 140 is 107 euro op de tribune en 135 euro in de zaal voor de voorstelling van 22:15. Caciara in Via Alessandro Tadino 5 is een gezongen zevengangenshow voor 140 euro. Baita Campanacci op 2.000 meter in Valmalenco is 149 euro met de kabelbaan erbij. ATMosfera, het historische tramrestaurant, is in beide zittingen uitverkocht.",

    rowCampanacci: "Snow Eagle-kabelbaan heen en terug, onbeperkte spritz, gezongen diner met onbeperkte wijn en feest, 18-25 jaar (18:45 - 03:00)",
    rowAprica5d: "5 dagen en 4 nachten voor 18- tot 26-jarigen, 50 km verbonden pistes, gratis après-ski op de piste, elke avond WWW-feest, gratis entree op 1 januari in Charlie Disco Club, Conciergeservice en transactiekosten (15%)",
    rowBormioOrch: "5 nachten van 28 december tot 2 januari, bed in een appartement voor 2 tot 8 gasten naast de Stelvio-liften en de thermen",
    rowLivigno3k: "Kosmo gourmetdiner met I Paipers live om 20:00, oudejaarsbuffet in Stalet, viering op 3.000 meter en gratis feest vanaf 22:30",
    rowBaitaOnReq: "De berghutten en sneeuwscooterverhuurders in Livigno, Bormio, Madesimo en Tonale hebben hun programma van 31 december nog niet gepubliceerd",
    rowSnowcatDolomiti: "Opstijgen met de pistenbully vanaf de Cretaz-kabelbaan, speciaal menu, DJ-set en champagne om middernacht onder de Matterhorn vanaf 19:30",
    rowTorchFree: "Gratis openbare fakkeltocht van de skileraren, tijden en verzamelpunten worden aangekondigd door gemeenten, skischolen en toeristenbureaus",

    rowDuomoFree: "Vrije toegang tot het plein; concerten, vuurwerk en de regels over glas en knallers kondigt de stadsagenda aan",
    rowSquares3Free: "Gratis entree op Piazza Castello en in het Parco Sempione, M1 Cairoli en Cadorna bij de poorten, programma met de stadsagenda",
    rowMibWalk: "Een paar minuten lopen van Piazza del Duomo, pianobar van Kent Funk om 20:30 en house- of hiphop-DJ-set vanaf 23:30, 18+",
    rowNepenthaDome: "Nepentha serveert galadiner en clubnacht op Piazza Diaz, The Dome dineert van de kaart zeven etages hoog tegenover de kathedraal",
    rowMarcheseScala: "Galadiner in de marmeren zalen achter de Scala, DJ-set en liveoptreden van 00:01 tot 03:00",

    rowBesanaDome: "Galadiner onder de historische koepel met een wijn per twee gasten, livemuziek en DJ-set (20:30 - 03:30)",
    rowJazzOrient: "Orient Express-dinnershow met R de Ruinart-toost om middernacht, daarna club met Anyma Blue en Michel Corradi",
    rowBlueNoteGospel: "Harlem Gospel Choir live, voorprogramma van Pepe en Pancho Ragonese Duo om 21:00 en grote loterij om 23:00",
    rowZeligManzoni: "Live cabaret in twee bedrijven om 22:15 met panettone en een toost, en Vincenzo Salemme in Teatro Manzoni om 17:00 en 21:30",
    rowCaciara7Course: "Gezongen zevengangen dinnershow met liveoptreden en DJ-set, thema La Dolce Vita (21:00 - 04:00)",
    rowAtmosferaSold: "Beide dinerzittingen in de historische tram zijn volgeboekt; alternatieven in het centrum zijn Bischeri 140 euro, Bobino 120 euro en Blue Note 115 euro",
  },

  ru: {
    nye: "Новый год 2027",
    city: "Милан",
    focusBai: "Здесь Новый год читается со стороны гор: ты спускаешься из шале или из термальных купален, а миланская ночь - это дорога домой.",
    focusDuo: "Здесь Новый год читается со стороны площади: отсчёт идёт под открытым небом, и клуб должен быть в пешей доступности от него.",
    focusSpe: "Здесь Новый год читается со стороны необычного: сначала ужин-шоу, госпел-концерт или сцена кабаре, танцпол потом.",
    ancDiscoNye: "клубы на Новый год 2027 в Милане",
    ancCouplesNye: "романтический Новый год 2027 для пар",

    bai_title: "Новый год в шале, на снегоходе и в термах, Ломбардия 2027",
    bai_disp: "Новый год в шале, на снегоходе и в горных термах",
    bai_anc: "Новый год 2027 в шале, на снегоходе и в горных термах",
    bai_h2: "Шале на 2000 метрах, снегоходы и термальные бассейны: все подтверждённые цены на 31 декабря 2026",
    bai_h3: "Где горный Новый год в Ломбардии уже закрыт",
    bai_lead_pre: "Четыре ломбардские долины уже закрыли своё 31 декабря с опубликованной ценой: Вальмаленко, Ливиньо, Бормио и Априка. Расписание подъёмника, трансферы на снегоходах и время закрытия терм собраны на одной странице,",
    bai_lead_post: "и этот гид читает их рядом с миланской ночью, в которую ты возвращаешься 1 января.",
    bai_deep: "Разброс широкий намеренно. Факельный спуск инструкторов не стоит ничего, пакет Baita Campanacci на 2000 метрах - 149 евро с подъёмником туда и обратно, термальный Новый год в Сирмионе - 198 евро с бассейнами до 03:00, пять дней World Winter Week в Априке стоят 399 евро Gold / 459 евро Platinum с Сервисом консьержа и комиссиями за транзакцию (15%), а пять ночей в апартаментах в Бормио рядом с подъёмниками Стельвио - 450 евро с человека. Там, где приют ещё не опубликовал программу на 31 декабря, строка говорит об этом прямо, и Консьерж ставит тебя в лист ожидания, а не угадывает цену.",
    bai_exc: "Подтверждённый горный Новый год 2027 в Ломбардии: шале на 2000 м, Априка 399/459 евро, Бормио 450 евро и термы Сирмионе до 03:00.",
    bai_faq_q: "Сколько на самом деле стоит Новый год 2027 в шале или в горных термах Ломбардии?",
    bai_faq_a: "От нуля до 459 евро с человека, и разницу делает формат, а не высота. Факельные спуски инструкторов в Ливиньо, Бормио и Понте-ди-Леньо - бесплатные публичные события. Baita Campanacci на 2000 метрах в Вальмаленко стоит 149 евро с канатной дорогой Snow Eagle туда и обратно, безлимитным спритцем, ужином с живым пением и вином без ограничений и вечеринкой. Термальный Новый год в Сирмионе - 198 евро с бассейнами и саунами до 03:00. Ливиньо идёт от бесплатной вечеринки с 22:30 до 350 евро на 3000 метрах. Пять дней и четыре ночи в Априке стоят 399 евро Gold / 459 евро Platinum с Сервисом консьержа и комиссиями за транзакцию (15%) при онлайн-оплате, а пять ночей в Бормио - 450 евро. При переводе, согласованном в WhatsApp, ты платишь цену заведения без надбавок, а прямая оплата на сайте включает Сервис консьержа и комиссии за транзакцию (20%).",

    duo_title: "Новый год на Пьяцца Дуомо в Милане 2027: площади и клубы",
    duo_disp: "Новый год на Пьяцца Дуомо, бесплатные площади и клубы пешком",
    duo_anc: "Новый год 2027 на площадях Милана",
    duo_h2: "Бесплатные площади и клубы, до которых дойдёшь пешком от Дуомо",
    duo_h3: "Пьяцца Дуомо, Кастелло, Дарсена и Арко делла Паче 31 декабря",
    duo_lead_pre: "Четыре миланские площади открываются бесплатно 31 декабря, а городская программа выходит поздно каждый год. Вместо того чтобы её ждать, эта страница начинается с того, что уже подписано и расписано по часам,",
    duo_lead_post: "а затем измеряет каждый клуб по расстоянию до отсчёта, который ты только что покинул.",
    duo_deep: "Работающая последовательность такая: сначала площадь, клуб после полуночи. Пьяцца Дуомо, Пьяцца Кастелло с парком Семпионе, Дарсена и Арко делла Паче с Пьяцца Гае Ауленти не стоят ничего и стоят на линиях M1, M2, M3 или M5. От Дуомо до MIB на Via Gaetano Negri 10 и Nepentha на Piazza Diaz 1 несколько минут пешком, The Dome находится на седьмом этаже на Via Mazzini 2 напротив собора, Il Marchese спрятан за Ла Скала на Via dei Bossi 3, а REPVBLIC в трёх остановках M3. Вход после полуночи начинается с 40 евро, подаваемый гала-ужин - со 150 евро.",
    duo_exc: "Пьяцца Дуомо и три другие бесплатные площади Милана 31.12.2026, ночное метро и клубы в пешей доступности с официальными ценами.",
    duo_faq_q: "Будет ли бесплатный концерт на Пьяцца Дуомо на Новый год 2027 и куда идти после полуночи?",
    duo_faq_a: "Площадь бесплатна и открыта, но программа 31 декабря 2026 с концертами, фейерверками и правилами о стекле и петардах выходит с городским календарём: поэтому страница помечает её как ожидающую объявления, а не придумывает состав. После полуночи ближайшие подтверждённые залы - MIB на Via Gaetano Negri 10 за 40 евро после 00:00 или 160 евро с подаваемым ужином, Nepentha на Piazza Diaz 1 за 90 евро за ужин и клуб, Il Marchese на Via dei Bossi 3 за 60 евро с 00:30 и REPVBLIC за 45 евро по переводу, в трёх остановках M3 от Дуомо. Линии с M1 по M5 и ночные автобусы с NM1 по NM4 работают всю ночь по билету за 2,20 евро.",

    spe_title: "Необычный и особый Новый год в Милане 2027: 16 форматов",
    spe_disp: "Особый, необычный и другой Новый год в Милане",
    spe_anc: "особый и необычный Новый год 2027 в Милане",
    spe_h2: "Шестнадцать способов провести 31 декабря, которые не являются клубной ночью",
    spe_h3: "Ужины-шоу, госпел, кабаре, панорамные крыши и термы: что подтверждено",
    spe_lead_pre: "Гала-ужин под куполом XVIII века, госпел-хор, кабаре в двух действиях, трамвай, который уже распродан: у форматов этой страницы есть программа и время, а не только танцпол,",
    spe_lead_post: "и каждая строка говорит, подтвердило ли заведение, ещё решает или уже распродано.",
    spe_deep: "Полезная часть - подтверждённая. Rotonda della Besana подаёт гала-ужин под историческим куполом с 20:30 за 190 евро, Blue Note привозит Harlem Gospel Choir за 115 евро с разогревом в 21:00, Area Zelig ставит кабаре в двух действиях в 22:15 за 107 или 135 евро, Винченцо Салемме играет в Teatro Manzoni в 17:00 и 21:30 от 40 до 130 евро, Caciara даёт ужин-шоу из семи блюд с 21:00 за 140 евро, а Terrazza Gallia идёт от 135 до 225 евро со сниженной детской ценой. Исторический трамвай ATMosfera распродан в обе смены, и страница отправляет тебя к альтернативам в центре.",
    spe_exc: "Шестнадцать необычных форматов Нового года 2027 в Милане: исторические купола, Harlem Gospel Choir, кабаре, крыши, термы и шале на 2000 м.",
    spe_faq_q: "Что самое необычное можно действительно забронировать в Милане на Новый год 2027?",
    spe_faq_a: "Шесть подтверждённых программ, по которым стоит решить заранее. Harlem Gospel Choir в Blue Note на Via Pietro Borsieri 37 - 115 евро с напитком, тостом в полночь и лотереей в 23:00. Rotonda della Besana подаёт ужин под куполом на Via Enrico Besana 12 за 190 евро с одной бутылкой вина на двух гостей. Jazz Cafe на Corso Sempione 8 даёт ужин-шоу Orient Express за 170 евро с тостом R de Ruinart или 40 евро после полуночи. Area Zelig на Viale Monza 140 - 107 евро на трибуне и 135 евро в партере на шоу в 22:15. Caciara на Via Alessandro Tadino 5 - поющее шоу из семи блюд за 140 евро. Baita Campanacci на 2000 метрах в Вальмаленко - 149 евро с подъёмником. ATMosfera, исторический трамвай-ресторан, распродан в обе смены.",

    rowCampanacci: "Канатная дорога Snow Eagle туда и обратно, безлимитный спритц, ужин с живым пением и вином без ограничений и вечеринка, 18-25 лет (18:45 - 03:00)",
    rowAprica5d: "5 дней и 4 ночи для 18-26 лет, 50 км связанных трасс, бесплатные дневные вечеринки на склоне, вечерние WWW-вечеринки, бесплатный вход 1 января в Charlie Disco Club, Сервис консьержа и комиссии за транзакцию (15%)",
    rowBormioOrch: "5 ночей с 28 декабря по 2 января, место в апартаментах на 2-8 человек рядом с подъёмниками Стельвио и термами",
    rowLivigno3k: "Гурме-ужин Kosmo с группой I Paipers в 20:00, новогодний буфет в Stalet, встреча на высоте 3000 метров и бесплатная вечеринка с 22:30",
    rowBaitaOnReq: "Приюты и операторы снегоходов в Ливиньо, Бормио, Мадезимо и на Тонале ещё не опубликовали программу 31 декабря",
    rowSnowcatDolomiti: "Подъём на ратраке от канатной дороги Cretaz, специальное меню, диджей-сет и шампанское в полночь под Маттерхорном с 19:30",
    rowTorchFree: "Бесплатный публичный факельный спуск инструкторов, время и точки сбора объявляют муниципалитеты, горнолыжные школы и туристические офисы",

    rowDuomoFree: "Свободный вход на площадь; концерты, фейерверки и правила о стекле и петардах объявляет городской календарь",
    rowSquares3Free: "Свободный вход на Пьяцца Кастелло и в парк Семпионе, M1 Cairoli и Cadorna у входов, программа с городским календарём",
    rowMibWalk: "В нескольких минутах пешком от Пьяцца Дуомо, пиано-бар Kent Funk в 20:30 и хаус или хип-хоп диджей-сет с 23:30, 18+",
    rowNepenthaDome: "Nepentha подаёт гала-ужин и клубную ночь на Piazza Diaz, The Dome предлагает ужин по меню на седьмом этаже напротив собора",
    rowMarcheseScala: "Гала-ужин в мраморных залах за Ла Скала, диджей-сет и живое выступление с 00:01 до 03:00",

    rowBesanaDome: "Гала-ужин под историческим куполом с одной бутылкой вина на двух гостей, живая музыка и диджей-сет (20:30 - 03:30)",
    rowJazzOrient: "Ужин-шоу Orient Express с тостом R de Ruinart в полночь, затем клуб с Anyma Blue и Michel Corradi",
    rowBlueNoteGospel: "Harlem Gospel Choir живьём, разогрев Pepe и Pancho Ragonese Duo в 21:00 и большая лотерея в 23:00",
    rowZeligManzoni: "Живое кабаре в двух действиях в 22:15 с панеттоне и игристым тостом, и Винченцо Салемме в Teatro Manzoni в 17:00 и 21:30",
    rowCaciara7Course: "Поющий ужин-шоу из семи блюд с живым выступлением и диджей-сетом, тема La Dolce Vita (21:00 - 04:00)",
    rowAtmosferaSold: "Обе смены ужина в историческом трамвае полностью забронированы; альтернативы в центре - Bischeri 140 евро, Bobino 120 евро и Blue Note 115 евро",
  },

  tr: {
    nye: "Yılbaşı 2027",
    city: "Milano",
    focusBai: "Burada yılbaşı dağ tarafından okunuyor: bir dağ evinden ya da termalden iniyorsun ve Milano gecesi dönüş yolu oluyor.",
    focusDuo: "Burada yılbaşı meydan tarafından okunuyor: geri sayım açık havada ve kulübün oradan yürüme mesafesinde olması gerekiyor.",
    focusSpe: "Burada yılbaşı sıra dışı taraftan okunuyor: önce gösterili bir akşam yemeği, bir gospel konseri ya da bir kabare sahnesi, dans pisti sonra.",
    ancDiscoNye: "Milano 2027 yılbaşı kulüpleri",
    ancCouplesNye: "çiftler için romantik 2027 yılbaşı",

    bai_title: "Yılbaşı Dağ Evi, Kar Motoru ve Termal Spa Lombardiya 2027",
    bai_disp: "Dağ evinde, kar motorunda ve termalde yılbaşı",
    bai_anc: "2027 yılbaşı dağ evi, kar motoru ve termal spa",
    bai_h2: "2.000 metrede dağ evleri, kar motorları ve termal havuzlar: 31 Aralık 2026 için onaylanmış tüm fiyatlar",
    bai_h3: "Lombardiya'da dağ yılbaşısının çoktan kesinleştiği yerler",
    bai_lead_pre: "Lombardiya'nın dört vadisi 31 Aralık'ı yayınlanmış bir fiyatla çoktan kapattı: Valmalenco, Livigno, Bormio ve Aprica. Teleferik saatleri, kar motoru transferleri ve termal kapanış saatleri tek sayfada,",
    bai_lead_post: "ve bu rehber onları 1 Ocak'ta döndüğün Milano gecesinin yanında okuyor.",
    bai_deep: "Aralık bilinçli olarak geniş. Kayak hocalarının meşaleli inişi hiçbir şeye mal olmuyor, 2.000 metredeki Baita Campanacci paketi gidiş dönüş teleferik dahil 149 euro, Sirmione'deki termal yılbaşı havuzlar 03:00'e kadar açık olmak üzere 198 euro, Aprica'daki beş günlük World Winter Week Concierge Hizmeti ve işlem ücretleri (%15) ile 399 euro Gold / 459 euro Platinum, Bormio'da Stelvio tesislerinin yanındaki apartmanda beş gece ise kişi başı 450 euro. Bir dağ evinin 31 Aralık programını yayınlamadığı yerde satır bunu söylüyor ve Concierge fiyat tahmin etmek yerine seni bekleme listesine alıyor.",
    bai_exc: "Lombardiya'da onaylı 2027 dağ yılbaşısı: 2.000 m dağ evleri, Aprica 399/459 euro, Bormio 450 euro ve 03:00'e kadar Sirmione termal havuzları.",
    bai_faq_q: "Lombardiya dağlarında dağ evinde ya da termalde 2027 yılbaşı gerçekte ne kadar tutuyor?",
    bai_faq_a: "Sıfırdan kişi başı 459 euroya kadar ve farkı yükseklikten çok programın yapısı yaratıyor. Livigno, Bormio ve Ponte di Legno'daki kayak hocalarının meşaleli inişleri ücretsiz kamusal etkinlikler. Valmalenco'da 2.000 metredeki Baita Campanacci, gidiş dönüş Snow Eagle teleferiği, sınırsız spritz, sınırsız şaraplı şarkılı akşam yemeği ve eğlence ile 149 euro. Sirmione termal yılbaşısı havuz ve saunalar 03:00'e kadar olmak üzere 198 euro. Livigno 22:30'dan itibaren ücretsiz partiden 3.000 metredeki 350 euroluk geceye kadar uzanıyor. Aprica'da beş gün dört gece çevrim içi ödemede Concierge Hizmeti ve işlem ücretleri (%15) ile 399 euro Gold / 459 euro Platinum, Bormio'da beş gece 450 euro. WhatsApp üzerinden anlaşılan havale ile mekanın fiyatını hiçbir ek olmadan ödüyorsun; sitedeki doğrudan ödeme ise Concierge Hizmeti ve işlem ücretlerini (%20) içeriyor.",

    duo_title: "Piazza Duomo Milano Yılbaşı 2027: Konser, Meydanlar ve Kulüpler",
    duo_disp: "Piazza Duomo'da yılbaşı, ücretsiz meydanlar ve yürüme mesafesindeki kulüpler",
    duo_anc: "Milano meydanlarında 2027 yılbaşı",
    duo_h2: "Ücretsiz meydanlar ve Duomo'dan yürüyerek varabileceğin kulüpler",
    duo_h3: "31 Aralık'ta Piazza del Duomo, Castello, Darsena ve Arco della Pace",
    duo_lead_pre: "Milano'nun dört meydanı 31 Aralık'ta ücretsiz açılıyor ve belediye programını her yıl geç yayınlıyor. Onu beklemek yerine bu sayfa çoktan imzalanmış ve saate bağlanmış olandan başlıyor,",
    duo_lead_post: "sonra her kulübü az önce bıraktığın geri sayıma olan uzaklığıyla ölçüyor.",
    duo_deep: "İşe yarayan sıra şu: önce meydan, gece yarısından sonra kulüp. Piazza del Duomo, Parco Sempione ile Piazza Castello, Darsena ve Piazza Gae Aulenti ile Arco della Pace hiçbir şeye mal olmuyor ve hepsi M1, M2, M3 ya da M5 üzerinde. Duomo'dan Via Gaetano Negri 10'daki MIB ve Piazza Diaz 1'deki Nepentha birkaç adım, The Dome katedralin karşısında Via Mazzini 2'nin yedinci katında, Il Marchese Scala'nın arkasında Via dei Bossi 3'te, REPVBLIC ise üç M3 durağı ötede. Gece yarısından sonra giriş 40 eurodan, masada servis edilen gala yemeği 150 eurodan başlıyor.",
    duo_exc: "31 Aralık 2026'da Piazza del Duomo ve Milano'nun diğer üç ücretsiz meydanı, gece metrosu ve yürüme mesafesindeki kulüplerin resmi fiyatları.",
    duo_faq_q: "2027 yılbaşında Piazza del Duomo'da ücretsiz konser var mı ve gece yarısından sonra nereye gidiliyor?",
    duo_faq_a: "Meydan ücretsiz ve açık, ama 31 Aralık 2026'nın konser, havai fişek ve cam ile maytap kuralları içeren programı belediye takvimiyle çıkıyor: bu yüzden sayfa uydurma bir kadro yazmak yerine sonra açıklanacak diyor. Gece yarısından sonrası için en yakın onaylı salonlar Via Gaetano Negri 10'daki MIB 00:00 sonrası 40 euro ya da servis edilen yemekle 160 euro, Piazza Diaz 1'deki Nepentha yemek ve kulüp için 90 euro, Via dei Bossi 3'teki Il Marchese 00:30'dan itibaren 60 euro ve Duomo'dan üç M3 durağı ötedeki REPVBLIC havale ile 45 euro. M1'den M5'e hatlar ve NM1'den NM4'e gece otobüsleri 2,20 euroluk biletle bütün gece çalışıyor.",

    spe_title: "Özel ve Sıra Dışı Yılbaşı Milano 2027: 16 Farklı Format",
    spe_disp: "Milano'da özel, sıra dışı ve farklı yılbaşı",
    spe_anc: "Milano'da özel ve sıra dışı 2027 yılbaşı",
    spe_h2: "31 Aralık'ı geçirmenin kulüp gecesi olmayan on altı yolu",
    spe_h3: "Gösterili yemekler, gospel, kabare, teraslar ve termaller: ne onaylandı",
    spe_lead_pre: "On sekizinci yüzyıl kubbesi altında bir gala yemeği, bir gospel korosu, iki perdelik bir kabare, bileti çoktan tükenmiş bir tramvay: bu sayfadaki formatların yalnızca bir dans pisti değil, programı ve saati var,",
    spe_lead_post: "ve her satır mekanın onayladığını, hâlâ karar verdiğini ya da tükendiğini söylüyor.",
    spe_deep: "İşe yarayan kısım onaylanmış olan. Rotonda della Besana tarihi kubbe altında gala yemeğini 20:30'dan itibaren 190 euroya veriyor, Blue Note Harlem Gospel Choir'ı 21:00 açılışıyla 115 euroya getiriyor, Area Zelig iki perdelik kabareyi 22:15'te 107 ya da 135 euroya sahneye koyuyor, Vincenzo Salemme Teatro Manzoni'de 17:00 ve 21:30'da 40 ile 130 euro arasında oynuyor, Caciara yedi kaplık gösterili yemeği 21:00'den itibaren 140 euroya çıkarıyor ve Terrazza Gallia çocuk indirimiyle 135 ile 225 euro arasında gidiyor. Tarihi tramvay ATMosfera iki serviste de tükendi ve sayfa seni merkezdeki alternatiflere gönderiyor.",
    spe_exc: "Milano'da 2027 için on altı farklı yılbaşı formatı: tarihi kubbeler, Harlem Gospel Choir, kabare, panoramik teraslar, termaller ve 2.000 m dağ evi.",
    spe_faq_q: "Milano'da 2027 yılbaşı için gerçekten ayırtılabilecek en sıra dışı şey nedir?",
    spe_faq_a: "Erken karar vermeye değer altı onaylı seçenek. Via Pietro Borsieri 37'deki Blue Note'ta Harlem Gospel Choir bir içecek, gece yarısı kadehi ve 23:00'teki çekilişle 115 euro. Rotonda della Besana Via Enrico Besana 12'de kubbe altında yemeği iki kişiye bir şarapla 190 euroya veriyor. Corso Sempione 8'deki Jazz Cafe Orient Express gösterili yemeğini R de Ruinart kadehiyle 170 euroya, gece yarısından sonra girişi 40 euroya sunuyor. Viale Monza 140'taki Area Zelig 22:15 gösterisi için tribünde 107 euro, salonda 135 euro. Via Alessandro Tadino 5'teki Caciara yedi kaplık şarkılı bir gösteri, 140 euro. Valmalenco'da 2.000 metredeki Baita Campanacci teleferik dahil 149 euro. Tarihi tramvay restoranı ATMosfera iki serviste de tükendi.",

    rowCampanacci: "Gidiş dönüş Snow Eagle teleferiği, sınırsız spritz, sınırsız şaraplı şarkılı akşam yemeği ve eğlence, 18-25 yaş (18:45 - 03:00)",
    rowAprica5d: "18-26 yaş için 5 gün 4 gece, 50 km bağlantılı pist, pistte ücretsiz gündüz eğlenceleri, her akşam WWW partileri, 1 Ocak'ta Charlie Disco Club'a ücretsiz giriş, Concierge Hizmeti ve işlem ücretleri (%15)",
    rowBormioOrch: "28 Aralık - 2 Ocak arası 5 gece, Stelvio tesisleri ve termallerin yanında 2-8 kişilik apartmanda yatak",
    rowLivigno3k: "20:00'de I Paipers canlı ile Kosmo gurme yemeği, Stalet'te yılbaşı açık büfesi, 3.000 metrede kutlama ve 22:30'dan itibaren ücretsiz eğlence",
    rowBaitaOnReq: "Livigno, Bormio, Madesimo ve Tonale'deki dağ evleri ile kar motoru işletmecileri 31 Aralık programını henüz yayınlamadı",
    rowSnowcatDolomiti: "Cretaz teleferiğinden paletli kar aracıyla çıkış, özel menü, DJ performansı ve 19:30'dan itibaren Matterhorn altında gece yarısı şampanyası",
    rowTorchFree: "Kayak hocalarının ücretsiz kamusal meşaleli inişi, saatleri ve buluşma noktalarını belediyeler, kayak okulları ve turizm ofisleri duyuruyor",

    rowDuomoFree: "Meydana serbest giriş; konserleri, havai fişekleri ve cam ile maytap kurallarını belediye takvimi duyuruyor",
    rowSquares3Free: "Piazza Castello ve Parco Sempione'ye ücretsiz giriş, kapılarda M1 Cairoli ve Cadorna, program belediye takvimiyle",
    rowMibWalk: "Piazza del Duomo'dan birkaç adım, 20:30'da Kent Funk piyano bar ve 23:30'dan itibaren house ya da hip-hop DJ performansı, 18+",
    rowNepenthaDome: "Nepentha Piazza Diaz'da gala yemeği ve kulüp gecesi veriyor, The Dome katedralin karşısında yedinci katta menüden akşam yemeği sunuyor",
    rowMarcheseScala: "Scala'nın arkasındaki mermer salonlarda gala yemeği, 00:01'den 03:00'e DJ performansı ve canlı sahne",

    rowBesanaDome: "Tarihi kubbe altında gala yemeği, iki kişiye bir şarap, canlı müzik ve DJ performansı (20:30 - 03:30)",
    rowJazzOrient: "Gece yarısı R de Ruinart kadehiyle Orient Express gösterili yemeği, ardından Anyma Blue ve Michel Corradi ile kulüp",
    rowBlueNoteGospel: "Harlem Gospel Choir canlı, 21:00'de Pepe ve Pancho Ragonese Duo açılışı ve 23:00'te büyük çekiliş",
    rowZeligManzoni: "22:15'te panettone ve kadehle iki perdelik canlı kabare, ayrıca 17:00 ve 21:30'da Teatro Manzoni'de Vincenzo Salemme",
    rowCaciara7Course: "Canlı sahne ve DJ performansı ile yedi kaplık şarkılı gösterili yemek, La Dolce Vita teması (21:00 - 04:00)",
    rowAtmosferaSold: "Tarihi tramvaydaki iki yemek servisi de tamamen dolu; merkezdeki alternatifler Bischeri 140 euro, Bobino 120 euro ve Blue Note 115 euro",
  },

  zh: {
    nye: "2027 跨年",
    city: "米兰",
    focusBai: "这一页从山里读跨年：你从木屋或温泉下来，米兰的夜晚只是回程。",
    focusDuo: "这一页从广场读跨年：倒数在露天进行，俱乐部必须走得到。",
    focusSpe: "这一页从反常处读跨年：先是一场晚宴演出、一场福音音乐会或一个卡巴莱舞台，舞池排在后面。",
    ancDiscoNye: "米兰 2027 跨年俱乐部",
    ancCouplesNye: "情侣 2027 浪漫跨年",

    bai_title: "伦巴第 2027 雪山木屋、雪地摩托与温泉跨年指南",
    bai_disp: "雪山木屋、雪地摩托与温泉跨年",
    bai_anc: "2027 雪山木屋、雪地摩托与温泉跨年",
    bai_h2: "海拔 2000 米的木屋、雪地摩托与温泉池：2026 年 12 月 31 日全部已确认的价格",
    bai_h3: "伦巴第哪些山区跨年已经定下来了",
    bai_lead_pre: "伦巴第有四条山谷已经把 12 月 31 日定下并公布了价格：瓦尔马伦科、利维尼奥、博尔米奥和阿普里卡。缆车时刻、雪地摩托接送和温泉收场时间都集中在一个页面上，",
    bai_lead_post: "这份指南把它们和你 1 月 1 日返回的米兰夜晚放在一起读。",
    bai_deep: "价差故意拉得很大。滑雪教练的火把下山不收钱，海拔 2000 米的 Baita Campanacci 套餐含往返缆车是 149 欧元，锡尔米奥内的温泉跨年 198 欧元、池子开到凌晨三点，阿普里卡五天四晚的 World Winter Week 为 Gold 399 欧元 / Platinum 459 欧元并适用礼宾服务与交易费 (15%)，博尔米奥紧邻斯泰尔维奥缆车的公寓五晚是每人 450 欧元。凡是山间旅舍还没公布 12 月 31 日安排的，表格里就直接写明，礼宾会把你放进等候名单，而不是猜一个价格。",
    bai_exc: "伦巴第与邻近阿尔卑斯山全部已确认的 2027 山区跨年方案：乘缆车或雪地摩托抵达的 2000 米木屋、阿普里卡 399/459 欧元行程、博尔米奥五晚住宿、锡尔米奥内开至凌晨三点的温泉池，以及雪道免费火把滑降。",
    bai_faq_q: "在伦巴第山区过 2027 跨年，住木屋或泡温泉实际要花多少钱？",
    bai_faq_a: "从零到每人 459 欧元，差别来自形式而不是海拔。利维尼奥、博尔米奥和蓬泰迪莱尼奥的滑雪教练火把下山是免费的公共活动。瓦尔马伦科海拔 2000 米的 Baita Campanacci 是 149 欧元，含 Snow Eagle 往返缆车、无限量开胃酒、带现场演唱和无限量葡萄酒的晚宴以及派对。锡尔米奥内的温泉跨年 198 欧元，泳池和桑拿开到凌晨三点。利维尼奥从 22:30 起的免费派对到 3000 米高处的 350 欧元。阿普里卡五天四晚为 Gold 399 欧元 / Platinum 459 欧元，在线结账适用礼宾服务与交易费 (15%)，博尔米奥公寓五晚 450 欧元。通过 WhatsApp 约定的银行转账只付场地原价，网站直接结账则包含礼宾服务与交易费 (20%)。",

    duo_title: "米兰主教座堂广场 2027 跨年：音乐会、广场与跨年后派对",
    duo_disp: "主教座堂广场跨年、免费广场与步行可达的俱乐部",
    duo_anc: "米兰广场 2027 跨年",
    duo_h2: "免费的广场，以及从主教座堂步行可达的俱乐部",
    duo_h3: "12 月 31 日的主教座堂广场、城堡、码头区与和平门",
    duo_lead_pre: "米兰有四个广场在 12 月 31 日免费开放，而市政府每年公布节目都很晚。这一页不等它，而是从已经签好、已经排进时刻表的部分开始，",
    duo_lead_post: "再按每家俱乐部离你刚离开的倒数现场有多远来排序。",
    duo_deep: "行得通的顺序是先广场，午夜后再进俱乐部。主教座堂广场、城堡广场连森皮奥内公园、码头区，以及和平门连盖·奥伦蒂广场都不收钱，而且全都在 M1、M2、M3 或 M5 线上。从主教座堂出发，Via Gaetano Negri 10 的 MIB 和 Piazza Diaz 1 的 Nepentha 只有几步路，The Dome 在 Via Mazzini 2 七层正对大教堂，Il Marchese 在斯卡拉歌剧院后面的 Via dei Bossi 3，REPVBLIC 则是 M3 线三站。午夜后入场从 40 欧元起，入座式晚宴从 150 欧元起。",
    duo_exc: "2026 年 12 月 31 日米兰主教座堂广场与另外三座免费开放的市民广场、通宵运行的地铁与夜班公交线路，以及从午夜倒数现场步行或乘几站地铁即可直达的全部俱乐部与官方确认价格。",
    duo_faq_q: "2027 跨年主教座堂广场有免费音乐会吗，午夜之后去哪里？",
    duo_faq_a: "广场免费开放，但 2026 年 12 月 31 日的音乐会、烟火以及关于玻璃瓶和爆竹的规定要随市政日历公布：所以这一页标的是尚待公布，而不是编一份演出名单。午夜之后最近的已确认场地是 Via Gaetano Negri 10 的 MIB，00:00 之后 40 欧元，入座晚宴 160 欧元；Piazza Diaz 1 的 Nepentha 晚宴加俱乐部 90 欧元；Via dei Bossi 3 的 Il Marchese 自 00:30 起 60 欧元；离主教座堂三站 M3 的 REPVBLIC 转账 45 欧元。M1 到 M5 线和 NM1 到 NM4 夜班车通宵运行，票价 2,20 欧元。",

    spe_title: "米兰 2027 特别与另类跨年：16 种独特跨年玩法",
    spe_disp: "米兰特别、另类、与众不同的跨年",
    spe_anc: "米兰 2027 特别与另类跨年",
    spe_h2: "十六种不是夜店之夜的 12 月 31 日过法",
    spe_h3: "晚宴演出、福音、卡巴莱、全景天台与温泉：哪些已确认",
    spe_lead_pre: "十八世纪穹顶下的晚宴、一支福音合唱团、两幕的卡巴莱、一辆已经售罄的电车：这一页上的玩法都有节目和时间，而不只是一块舞池，",
    spe_lead_post: "每一行都写明场地是已确认、仍在决定还是已售罄。",
    spe_deep: "有用的是已确认那一端。Rotonda della Besana 在历史穹顶下 20:30 起上晚宴，190 欧元；Blue Note 请来 Harlem Gospel Choir，115 欧元，21:00 暖场；Area Zelig 在 22:15 上两幕卡巴莱，看台 107 欧元、池座 135 欧元；Vincenzo Salemme 在 Teatro Manzoni 17:00 和 21:30 演出，40 到 130 欧元；Caciara 从 21:00 起上七道菜的晚宴演出，140 欧元；Terrazza Gallia 从 135 到 225 欧元，儿童另有优惠价。历史电车 ATMosfera 两轮都已售罄，这一页会把你引向市中心的替代方案。",
    spe_exc: "米兰十六种不同于普通夜店之夜的 2027 跨年玩法：历史穹顶下的晚宴、Harlem Gospel Choir 福音合唱、卡巴莱与戏剧、全景天台、温泉池与 2000 米山间木屋，附官方票价与预订状态。",
    spe_faq_q: "在米兰过 2027 跨年，真正能订到的最另类的安排是什么？",
    spe_faq_a: "六个值得早做决定的已确认项目。Via Pietro Borsieri 37 的 Blue Note 带来 Harlem Gospel Choir，115 欧元含一杯饮品、午夜祝酒和 23:00 的抽奖。Via Enrico Besana 12 的 Rotonda della Besana 在穹顶下上晚宴，190 欧元，每两位客人一瓶葡萄酒。Corso Sempione 8 的 Jazz Cafe 上 Orient Express 主题晚宴演出，170 欧元含 R de Ruinart 祝酒，午夜后入场 40 欧元。Viale Monza 140 的 Area Zelig 22:15 演出，看台 107 欧元、池座 135 欧元。Via Alessandro Tadino 5 的 Caciara 是七道菜的演唱晚宴，140 欧元。瓦尔马伦科海拔 2000 米的 Baita Campanacci 含缆车 149 欧元。历史电车餐厅 ATMosfera 两轮都已售罄。",

    rowCampanacci: "Snow Eagle 缆车往返、无限量开胃酒、带现场演唱和无限量葡萄酒的晚宴与派对，18-25 岁（18:45 - 03:00）",
    rowAprica5d: "面向 18-26 岁的 5 天 4 晚，50 公里相连雪道，雪道免费午后派对，每晚 WWW 派对，1 月 1 日免费进 Charlie Disco Club，礼宾服务与交易费 (15%)",
    rowBormioOrch: "12 月 28 日至 1 月 2 日 5 晚，紧邻斯泰尔维奥缆车和温泉的 2 至 8 人公寓床位",
    rowLivigno3k: "20:00 Kosmo 精致晚宴配 I Paipers 现场演出，Stalet 跨年自助餐，3000 米高处跨年晚宴，22:30 起免费派对",
    rowBaitaOnReq: "利维尼奥、博尔米奥、马德西莫和托纳莱的山间旅舍与雪地摩托运营方还没公布 12 月 31 日的安排",
    rowSnowcatDolomiti: "从 Cretaz 缆车乘压雪车上山，特别菜单、DJ 演出，19:30 起在马特洪峰下午夜香槟",
    rowTorchFree: "滑雪教练的免费公共火把下山，时间和集合点由市镇、滑雪学校和旅游局公布",

    rowDuomoFree: "广场自由进入；音乐会、烟火以及玻璃瓶和爆竹的规定由市政日历公布",
    rowSquares3Free: "城堡广场和森皮奥内公园免费进入，门口就是 M1 Cairoli 和 Cadorna 站，节目随市政日历公布",
    rowMibWalk: "距主教座堂广场几步路，20:30 Kent Funk 钢琴吧，23:30 起浩室与嘻哈 DJ 演出，18 岁以上",
    rowNepenthaDome: "Nepentha 在迪亚兹广场供应晚宴加俱乐部之夜，The Dome 在正对大教堂的七层提供单点晚宴",
    rowMarcheseScala: "斯卡拉歌剧院后方大理石厅里的晚宴，00:01 至 03:00 DJ 演出与现场表演",

    rowBesanaDome: "历史穹顶下的晚宴，每两位客人一瓶葡萄酒，现场音乐与 DJ 演出（20:30 - 03:30）",
    rowJazzOrient: "Orient Express 主题晚宴演出，午夜 R de Ruinart 祝酒，随后 Anyma Blue 与 Michel Corradi 的俱乐部时段",
    rowBlueNoteGospel: "Harlem Gospel Choir 现场演出，21:00 Pepe 与 Pancho Ragonese Duo 暖场，23:00 大抽奖",
    rowZeligManzoni: "22:15 两幕现场卡巴莱，配潘妮朵尼和起泡酒祝酒；Teatro Manzoni 17:00 和 21:30 的 Vincenzo Salemme",
    rowCaciara7Course: "七道菜的演唱晚宴演出，含现场表演与 DJ 演出，主题 La Dolce Vita（21:00 - 04:00）",
    rowAtmosferaSold: "历史电车上的两轮晚宴都已订满；市中心替代方案为 Bischeri 140 欧元、Bobino 120 欧元和 Blue Note 115 欧元",
  },

  ar: {
    nye: "رأس السنة 2027",
    city: "ميلانو",
    focusBai: "هنا تُقرأ ليلة رأس السنة من جهة الجبل: تنزل من كوخ جبلي أو من الحمّامات الحارة، وليلة ميلانو هي طريق العودة.",
    focusDuo: "هنا تُقرأ ليلة رأس السنة من جهة الساحة: العدّ التنازلي في الهواء الطلق، والنادي يجب أن يكون على مسافة مشي منه.",
    focusSpe: "هنا تُقرأ ليلة رأس السنة من جهتها غير المعتادة: أولاً عشاء مع عرض، أو حفل غوسبل، أو مسرح كباريه، وحلبة الرقص بعد ذلك.",
    ancDiscoNye: "نوادي رأس السنة 2027 في ميلانو",
    ancCouplesNye: "رأس السنة 2027 الرومانسي للأزواج",

    bai_title: "رأس السنة 2027 في كوخ جبلي ودراجة ثلج وحمامات لومباردي",
    bai_disp: "رأس السنة في كوخ جبلي ودرّاجة ثلج وحمّامات حارة",
    bai_anc: "رأس السنة 2027 في كوخ جبلي ودرّاجة ثلج وحمّامات حارة",
    bai_h2: "أكواخ على ارتفاع 2000 متر ودرّاجات ثلج وأحواض حارة: كل الأسعار المؤكدة لـ 31 ديسمبر 2026",
    bai_h3: "حيث حُسم رأس السنة الجبلي في لومباردي بالفعل",
    bai_lead_pre: "أربعة وديان في لومباردي أغلقت ليلة 31 ديسمبر بسعر معلن: فالمالينكو وليفينيو وبورميو وأبريكا. مواعيد التلفريك ونقل درّاجات الثلج وساعة إغلاق الحمّامات كلها في صفحة واحدة،",
    bai_lead_post: "وهذا الدليل يقرأها إلى جانب ليلة ميلانو التي تعود إليها في 1 يناير.",
    bai_deep: "الفارق واسع بشكل مقصود. نزول المشاعل مع مدرّبي التزلج لا يكلّف شيئاً، وباقة Baita Campanacci على ارتفاع 2000 متر هي 149 يورو مع التلفريك ذهاباً وإياباً، ورأس السنة الحرارية في سيرميوني 198 يورو مع أحواض مفتوحة حتى الثالثة صباحاً، وخمسة أيام World Winter Week في أبريكا هي 399 يورو Gold / 459 يورو Platinum مع خدمة الكونسيرج ورسوم المعاملات (15%)، وخمس ليالٍ في شقة في بورميو بجانب مصاعد ستيلفيو 450 يورو للشخص. وحين لا يكون الملجأ قد نشر برنامج 31 ديسمبر بعد، فالصف يقول ذلك، ويضعك الكونسيرج على قائمة الانتظار بدل تخمين سعر.",
    bai_exc: "رأس السنة 2027 الجبلي المؤكد في لومباردي: أكواخ على 2000 م، أبريكا 399/459 يورو، بورميو 450 يورو وحمامات سيرميوني الحارة حتى 03:00.",
    bai_faq_q: "كم يكلّف فعلاً رأس السنة 2027 في كوخ جبلي أو في الحمّامات الحارة في جبال لومباردي؟",
    bai_faq_a: "من الصفر إلى 459 يورو للشخص، والفارق يصنعه الشكل أكثر من الارتفاع. نزول المشاعل مع مدرّبي التزلج في ليفينيو وبورميو وبونتي دي لينيو أحداث عامة مجانية. Baita Campanacci على 2000 متر في فالمالينكو بـ 149 يورو مع تلفريك Snow Eagle ذهاباً وإياباً وسبريتز مفتوح وعشاء مُغنّى مع نبيذ بلا حدود وحفلة. رأس السنة الحرارية في سيرميوني 198 يورو مع أحواض وساونا حتى الثالثة صباحاً. ليفينيو تبدأ من حفلة مجانية من 22:30 وتصل إلى 350 يورو على ارتفاع 3000 متر. خمسة أيام وأربع ليالٍ في أبريكا هي 399 يورو Gold / 459 يورو Platinum مع خدمة الكونسيرج ورسوم المعاملات (15%) عند الدفع عبر الإنترنت، وخمس ليالٍ في بورميو 450 يورو. مع الحوالة المتفق عليها على واتساب تدفع سعر المكان دون زيادة، بينما يشمل الدفع المباشر على الموقع خدمة الكونسيرج ورسوم المعاملات (20%).",

    duo_title: "رأس السنة ساحة الدومو ميلانو 2027: ساحات ونوادي قريبة",
    duo_disp: "رأس السنة في ساحة الدومو والساحات المجانية والنوادي سيراً",
    duo_anc: "رأس السنة 2027 في ساحات ميلانو",
    duo_h2: "الساحات المجانية والنوادي التي تصلها سيراً من الدومو",
    duo_h3: "ساحة الدومو والقلعة والدارسينا وقوس السلام في 31 ديسمبر",
    duo_lead_pre: "أربع ساحات في ميلانو تفتح مجاناً في 31 ديسمبر، والبلدية تنشر برنامجها متأخراً كل عام. وبدل انتظاره، تبدأ هذه الصفحة من المؤكد والمُوقّت فعلاً،",
    duo_lead_post: "ثم تقيس كل نادٍ بمدى قربه من العدّ التنازلي الذي تركته قبل قليل.",
    duo_deep: "التسلسل الذي ينجح هو الساحة أولاً والنادي بعد منتصف الليل. ساحة الدومو، وساحة القلعة مع حديقة سيمبيوني، والدارسينا، وقوس السلام مع ساحة غاي أولينتي، كلها بلا تكلفة وكلها على خطوط M1 أو M2 أو M3 أو M5. من الدومو، MIB في Via Gaetano Negri 10 وNepentha في Piazza Diaz 1 على بُعد خطوات، وThe Dome في الطابق السابع من Via Mazzini 2 مقابل الكاتدرائية، وIl Marchese خلف سكالا في Via dei Bossi 3، وREPVBLIC على ثلاث محطات بخط M3. الدخول بعد منتصف الليل يبدأ من 40 يورو، وعشاء الغالا على الطاولة من 150 يورو.",
    duo_exc: "ساحة الدومو والساحات الثلاث المجانية الأخرى في ميلانو يوم 31/12/2026، خدمة المترو الليلية وكل النوادي القريبة سيراً بأسعارها الرسمية.",
    duo_faq_q: "هل هناك حفل مجاني في ساحة الدومو لرأس السنة 2027، وإلى أين تذهب بعد منتصف الليل؟",
    duo_faq_a: "الساحة مجانية ومفتوحة، لكن برنامج 31 ديسمبر 2026 بحفلاته وألعابه النارية وقواعد الزجاج والمفرقعات يصدر مع تقويم البلدية: لهذا تضع الصفحة علامة بانتظار الإعلان بدل اختراع قائمة فنانين. ولما بعد منتصف الليل، أقرب القاعات المؤكدة هي MIB في Via Gaetano Negri 10 بـ 40 يورو بعد منتصف الليل أو 160 يورو مع العشاء على الطاولة، وNepentha في Piazza Diaz 1 بـ 90 يورو بين العشاء والنادي، وIl Marchese في Via dei Bossi 3 بـ 60 يورو من 00:30، وREPVBLIC بـ 45 يورو بالحوالة على ثلاث محطات M3 من الدومو. خطوط M1 إلى M5 وباصات الليل NM1 إلى NM4 تعمل طول الليل بتذكرة 2,20 يورو.",

    spe_title: "رأس السنة المميز وغير التقليدي في ميلانو 2027: 16 صيغة",
    spe_disp: "رأس السنة المميّز وغير المعتاد والمختلف في ميلانو",
    spe_anc: "رأس السنة 2027 المميّز وغير التقليدي في ميلانو",
    spe_h2: "ست عشرة طريقة لتمضية 31 ديسمبر ليست ليلة في نادٍ",
    spe_h3: "عشاء مع عرض وغوسبل وكباريه وأسطح وحمّامات حارة: ما هو مؤكد",
    spe_lead_pre: "عشاء غالا تحت قبة من القرن الثامن عشر، وجوقة غوسبل، وكباريه من فصلين، وترام نفدت تذاكره بالفعل: صيغ هذه الصفحة لها برنامج وتوقيت، لا حلبة رقص فقط،",
    spe_lead_post: "وكل صف يقول إن كان المكان قد أكّد، أو ما زال يقرّر، أو نفدت مقاعده.",
    spe_deep: "الجزء المفيد هو المؤكد. Rotonda della Besana تقدّم عشاء الغالا تحت القبة التاريخية من 20:30 بـ 190 يورو، وBlue Note يستضيف Harlem Gospel Choir بـ 115 يورو مع الافتتاح في 21:00، وArea Zelig يضع الكباريه من فصلين على المسرح في 22:15 بـ 107 أو 135 يورو، وفينتشينزو ساليمي يقدّم عرضه في Teatro Manzoni في 17:00 و21:30 من 40 إلى 130 يورو، وCaciara تقدّم عشاء العرض من سبعة أطباق من 21:00 بـ 140 يورو، وTerrazza Gallia من 135 إلى 225 يورو بسعر مخفّض للأطفال. ترام ATMosfera التاريخي نفدت مقاعده في الجلستين، والصفحة تحوّلك إلى بدائل وسط المدينة.",
    spe_exc: "ست عشرة صيغة غير تقليدية لرأس السنة 2027 في ميلانو: قباب تاريخية، Harlem Gospel Choir، كباريه، أسطح بانورامية، حمامات حارة وكوخ على 2000 م.",
    spe_faq_q: "ما أكثر شيء غير تقليدي يمكن حجزه فعلاً في ميلانو لرأس السنة 2027؟",
    spe_faq_a: "الستة المؤكدة التي يُفضّل حسمها مبكراً. Harlem Gospel Choir في Blue Note في Via Pietro Borsieri 37 بـ 115 يورو مع مشروب ونخب منتصف الليل والقرعة في 23:00. Rotonda della Besana تقدّم العشاء تحت القبة في Via Enrico Besana 12 بـ 190 يورو مع نبيذ لكل ضيفين. Jazz Cafe في Corso Sempione 8 يقدّم عشاء عرض Orient Express بـ 170 يورو مع نخب R de Ruinart، أو 40 يورو بعد منتصف الليل. Area Zelig في Viale Monza 140 بـ 107 يورو في المدرج و135 يورو في الصالة لعرض 22:15. Caciara في Via Alessandro Tadino 5 عشاء مُغنّى من سبعة أطباق بـ 140 يورو. Baita Campanacci على 2000 متر في فالمالينكو بـ 149 يورو مع التلفريك. وATMosfera، ترام المطعم التاريخي، نفدت مقاعده في الجلستين.",

    rowCampanacci: "تلفريك Snow Eagle ذهاباً وإياباً، سبريتز بلا حدود، عشاء مُغنّى مع نبيذ بلا حدود وحفلة، 18-25 سنة (18:45 - 03:00)",
    rowAprica5d: "5 أيام و4 ليالٍ لأعمار 18-26، 50 كم من المنحدرات المتصلة، حفلات نهارية مجانية على المنحدر، حفلات WWW كل مساء، دخول مجاني في 1 يناير إلى Charlie Disco Club، خدمة الكونسيرج ورسوم المعاملات (15%)",
    rowBormioOrch: "5 ليالٍ من 28 ديسمبر إلى 2 يناير، سرير في شقة من 2 إلى 8 أشخاص بجانب مصاعد ستيلفيو والحمّامات الحارة",
    rowLivigno3k: "عشاء Kosmo الفاخر مع I Paipers حياً في 20:00، بوفيه رأس السنة في Stalet، سهرة على ارتفاع 3000 متر وحفلة مجانية من 22:30",
    rowBaitaOnReq: "الملاجئ ومشغّلو درّاجات الثلج في ليفينيو وبورميو ومادزيمو والتونالي لم ينشروا بعد برنامج 31 ديسمبر",
    rowSnowcatDolomiti: "صعود بجرّافة الثلج من تلفريك Cretaz، قائمة خاصة، منسّق موسيقى وشامبانيا منتصف الليل تحت الماترهورن من 19:30",
    rowTorchFree: "نزول مشاعل عام ومجاني مع مدرّبي التزلج، المواعيد ونقاط اللقاء تعلنها البلديات ومدارس التزلج ومكاتب السياحة",

    rowDuomoFree: "دخول حر إلى الساحة؛ الحفلات والألعاب النارية وقواعد الزجاج والمفرقعات يعلنها تقويم البلدية",
    rowSquares3Free: "دخول مجاني إلى ساحة القلعة وحديقة سيمبيوني، M1 كايرولي وكادورنا عند البوابات، البرنامج مع تقويم البلدية",
    rowMibWalk: "على بُعد خطوات من ساحة الدومو، بيانو بار مع Kent Funk في 20:30 ومنسّق موسيقى هاوس وهيب هوب من 23:30، 18+",
    rowNepenthaDome: "Nepentha يقدّم عشاء غالا وليلة نادٍ في ساحة دياز، وThe Dome يقدّم عشاء من القائمة في الطابق السابع مقابل الكاتدرائية",
    rowMarcheseScala: "عشاء غالا في القاعات الرخامية خلف سكالا، منسّق موسيقى وعرض حي من 00:01 حتى 03:00",

    rowBesanaDome: "عشاء غالا تحت القبة التاريخية مع نبيذ لكل ضيفين، موسيقى حية ومنسّق موسيقى (20:30 - 03:30)",
    rowJazzOrient: "عشاء عرض Orient Express مع نخب R de Ruinart في منتصف الليل، ثم النادي مع Anyma Blue وMichel Corradi",
    rowBlueNoteGospel: "Harlem Gospel Choir حياً، افتتاح Pepe وPancho Ragonese Duo في 21:00 والقرعة الكبرى في 23:00",
    rowZeligManzoni: "كباريه حي من فصلين في 22:15 مع بانيتوني ونخب فوار، وفينتشينزو ساليمي في Teatro Manzoni في 17:00 و21:30",
    rowCaciara7Course: "عشاء عرض مُغنّى من سبعة أطباق مع عرض حي ومنسّق موسيقى، بموضوع La Dolce Vita (21:00 - 04:00)",
    rowAtmosferaSold: "جلستا العشاء على الترام التاريخي محجوزتان بالكامل؛ البدائل في الوسط هي Bischeri 140 يورو وBobino 120 يورو وBlue Note 115 يورو",
  },

  ...GSC_BATCH_20261207_S1_LEX_B,
  ...GSC_BATCH_20261207_S1_LEX_C,
};
