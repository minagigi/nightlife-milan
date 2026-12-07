import type { LocaleCode } from '@/lib/i18n/localeRegistry';
import { EXPANSION_LOCALES_TIER_A } from './expansion4LocalesTierA';
import { EXPANSION_LOCALES_TIER_B1 } from './expansion4LocalesTierB1';
import { EXPANSION_LOCALES_TIER_B2 } from './expansion4LocalesTierB2';

export interface ExpansionLocaleSeed {
  // Localized lowercase ASCII URL slugs for the 3 brand-new categories
  slugSolo: string;
  slugHoneymoon: string;
  slugSocial: string;

  // Short labels & badges for the 4 priority segments (1 -> 2 -> 3 -> 4)
  soloShort: string;
  soloBadge: string;
  singleShort: string;
  singleBadge: string;
  honeyShort: string;
  honeyBadge: string;
  socialShort: string;
  socialBadge: string;

  // SEO Titles (<= 60 chars, zero dangling prepositions)
  soloSeoTitle: string;
  singleSeoTitle: string;
  honeySeoTitle: string;
  socialSeoTitle: string;

  // H1 headings
  soloH1: string;
  singleH1: string;
  honeyH1: string;
  socialH1: string;

  // Above-the-fold subtitles (also used to build bounded 110-162 char meta descriptions)
  soloSub: string;
  singleSub: string;
  honeySub: string;
  socialSub: string;

  // Priority 4 Spotlight Banner & Storefront Quick Bar
  bannerEyebrow: string;
  bannerHeading: string;
  bannerSub: string;
  openHubCta: string;
  soloCardHook: string;
  singleCardHook: string;
  honeyCardHook: string;
  socialCardHook: string;
  storeBarEyebrow: string;
  storeBarHeading: string;
  duoQtyBadge: string;
  privateTableBadge: string;

  // Section headings & native building phrases for the 4 distinct editorial guides (zero English fallback!)
  guideTocLabel: string;
  territoriesTocLabel: string;
  soloGuideH2: string;
  soloDoorH3: string;
  soloDoorBody: string;
  soloAgeH3: string;
  soloAgeBody: string;
  soloPayH3: string;
  soloPayBody: string;

  singleGuideH2: string;
  singleDinnerH3: string;
  singleDinnerBody: string;
  singleNightH3: string;
  singleNightBody: string;
  singleGroupH3: string;
  singleGroupBody: string;

  honeyTerritoriesH2: string;
  honeyTerritoriesSub: string;
  terrMilanTitle: string;
  terrMilanBody: string;
  terrMountainTitle: string;
  terrMountainBody: string;
  terrBresciaTitle: string;
  terrBresciaBody: string;
  terrBergamoTitle: string;
  terrBergamoBody: string;
  honeyConciergeH2: string;
  honeyPrivateH3: string;
  honeyPrivateBody: string;
  honeyRouteH3: string;
  honeyRouteBody: string;

  socialGuideH2: string;
  socialFriendsH3: string;
  socialFriendsBody: string;
  socialCouplesH3: string;
  socialCouplesBody: string;
  socialCostH3: string;
  socialCostBody: string;

  // Tailored FAQ pairs per segment (3 bespoke + 1 payment/concierge FAQ in native language)
  soloFaq1: [string, string];
  soloFaq2: [string, string];
  singleFaq1: [string, string];
  singleFaq2: [string, string];
  honeyFaq1: [string, string];
  honeyFaq2: [string, string];
  socialFaq1: [string, string];
  socialFaq2: [string, string];
  feeFaq: [string, string];
}

export const EXPANSION_SEEDS_35: Readonly<Record<LocaleCode, ExpansionLocaleSeed>> = {
  it: {
    slugSolo: 'capodanno-solo-traveler-viaggiatori-milano-2027',
    slugHoneymoon: 'capodanno-luna-di-miele-milano-montagna-brescia-bergamo-2027',
    slugSocial: 'capodanno-social-table-tavoli-condivisi-coppie-amici-milano-2027',
    soloShort: 'Solo Traveler & Viaggiatori',
    soloBadge: '1 · SOLO TRAVELER',
    singleShort: 'Per Single (Tavoli Condivisi)',
    singleBadge: '2 · SINGLE CENA & SERATA',
    honeyShort: 'Luna di Miele (Milano, Alpi, BS, BG)',
    honeyBadge: '3 · LUNA DI MIELE',
    socialShort: 'Social Table in 2 (Amici & Coppie)',
    socialBadge: '4 · SOCIAL TABLE 2X',
    soloSeoTitle: 'Capodanno Solo Traveler Milano 2027: Club e Pass Ufficiali',
    singleSeoTitle: 'Capodanno per Single Milano 2027: Tavoli Condivisi e Cena',
    honeySeoTitle: 'Capodanno Luna di Miele 2027: Milano, Montagna, BS e BG',
    socialSeoTitle: 'Social Table Capodanno Milano 2027: Tavoli per Coppie e 2',
    soloH1: 'Capodanno Solo Traveler a Milano e Alpi 2027: Ingresso Garantito, Club Internazionali e Mini-Gruppo',
    singleH1: 'Capodanno per Single a Milano 2027: Tavoli Condivisi per Cena Cantata, Cenone e Tavolo VIP Serata',
    honeyH1: 'Capodanno in Luna di Miele 2027: Tavoli Privati a Due tra Milano, Montagna, Brescia e Bergamo',
    socialH1: 'Tavoli Social Table Capodanno 2027: Festeggia in 2 (Amici o Coppie) in Tavoli Condivisi Selezionati',
    soloSub: 'Viaggi da solo a Milano o sulle Alpi il 31 dicembre 2026: voucher nominale verificato alla porta, accoglienza internazionale in inglese, mini-gruppo WhatsApp dal 20 dicembre e pagamento multivaluta.',
    singleSub: 'Tavoli condivisi organizzati per fascia d’età omogenea sia per il Gran Cenone e la Cena Cantata sia per il Tavolo VIP della serata nei club partner di Milano, con mini-gruppo WhatsApp dal 20 dicembre.',
    honeySub: 'Viaggio di nozze di San Silvestro con tavolo privato garantito per due tra Milano (Voya Rooftop 20° piano e Just Me), Montagna (Campiglio, Cortina, Cervinia, Courmayeur, Aprica, Bormio), Brescia (Sirmione Garda e Franciacorta) e Bergamo.',
    socialSub: 'Siete in 2 amici o una coppia socievole e volete festeggiare insieme ad altre persone affini senza pagare un intero tavolo VIP da 10 posti: prenotate 2 quote in Social Table per cena e serata.',
    bannerEyebrow: 'PERCORSI SU MISURA CAPODANNO 2027 · IN ORDINE DI SCELTA',
    bannerHeading: 'Viaggi da solo, cerchi tavolo single, sei in luna di miele o siete in 2?',
    bannerSub: 'Quattro format costruiti sui dubbi reali del 31 dicembre: dall’ingresso garantito per chi arriva in città da solo ai tavoli condivisi cena e serata, fino ai viaggi di nozze tra Milano, Alpi, Brescia e Bergamo e ai Social Table per coppie e duetti di amici.',
    openHubCta: 'Apri percorso e locali',
    soloCardHook: 'Voucher nominale anti-rimbalzo alla selezione, staff anglofono, pagamento multivaluta e mini-gruppo internazionale WhatsApp dal 20/12.',
    singleCardHook: 'Tavoli condivisi per fascia d’età sia a cena (Cenone, Cena Cantata, Royal Buffet) sia al tavolo VIP dopocena nei club partner.',
    honeyCardHook: 'Tavolo privato garantito per due sposi tra skyline di Milano (Voya 20° piano), chalet Super G e Valmalenco, Terme di Sirmione/Franciacorta e Bergamo.',
    socialCardHook: 'Formula Duo 2 quote per due amici o una coppia che vogliono condividere tavolo VIP o cena spettacolo con altri duetti della stessa età.',
    storeBarEyebrow: 'SELEZIONE RAPIDA PER FORMATO · CAPODANNO 2027',
    storeBarHeading: 'Scegli la tua situazione per filtrare subito quote e tavoli',
    duoQtyBadge: '2 QUOTE NEL CARRELLO (DUO)',
    privateTableBadge: 'TAVOLO PRIVATO A DUE GARANTITO',
    guideTocLabel: 'Guida Operativa & Regole Ingresso',
    territoriesTocLabel: 'I 4 Territori Luna di Miele (MI · Alpi · BS · BG)',
    soloGuideH2: 'Come funziona il Capodanno Solo Traveler a Milano senza rischi alla porta',
    soloDoorH3: '1. Ingresso garantito per chi si presenta da solo alla selezione',
    soloDoorBody: 'La notte del 31 dicembre molti club milanesi respingono alla cassa chi arriva da solo senza prenotazione nominale. Con il Single Pass o i biglietti ufficiali verificati su Just Me Torre Branca (30-49 anni), REPVBLIC (22-40 internazionale), Pineta (18-29), 55 Milano, Bobino, Voya Rooftop, TOM e Gate entri con codice ordine nominale e referente Nightlife Milan all’ingresso.',
    soloAgeH3: '2. Pubblico internazionale, mini-gruppo WhatsApp dal 20 dicembre e trasporti',
    soloAgeBody: 'Dal 20 dicembre 2026 attiviamo i mini-gruppi WhatsApp divisi per locale e fascia d’età così conosci altri viaggiatori internazionali prima ancora di arrivare al club. Tutti i locali partner in città sono serviti dalle linee metro M1, M2, M5 e dai bus notturni ATM.',
    soloPayH3: '3. Pagamento online multivaluta, rateizzazione BNPL e condizioni trasparenti',
    soloPayBody: 'Paghi direttamente online in EUR, USD, GBP o CHF anche a rate con Klarna, Scalapay, Affirm e Afterpay. Sugli acquisti tramite checkout del sito o link Concierge WhatsApp si applica il +20% Servizio di Conciergerie & Transaction Fees (15% sul pacchetto 5 giorni World Winter Week Aprica; nessun costo aggiuntivo tramite link affiliato Xceed o bonifico bancario).',
    singleGuideH2: 'Tavoli Condivisi per Single: Cena Conviviale e Tavolo VIP per Fascia d’Età',
    singleDinnerH3: '1. Tavoli condivisi per Gran Cenone, Cena Cantata e Royal Buffet dalle 20:30',
    singleDinnerBody: 'Niente sale anonime o etichette imbarazzanti: ti siedi a una vera tavolata conviviale nei locali simbolo della notte milanese (Pineta Cena Cantata Under 30, Just Me Gran Galà 30-49, Voya Rooftop 25-50, Bobino Legends, 55 Milano, Carlsberg Øl e Bischeri Over 50), composta dal nostro Concierge unendo ospiti della tua stessa fascia anagrafica.',
    singleNightH3: '2. Quota Tavolo VIP condiviso per la serata e il brindisi di mezzanotte',
    singleNightBody: 'Se preferisci arrivare dalle 23:00, puoi acquistare la singola quota in Tavolo VIP Condiviso con bottle service incluso e bracciale privé (REPVBLIC, Just Me, Pineta, Gate PERREO XL, Bobino, MIB e Dazi), saltando la fila esterna e avendo una base riservata tutta la notte.',
    singleGroupH3: '3. Prezzo identico uomo e donna e coordinamento dal 20 dicembre',
    singleGroupBody: 'Tutte le quote tavolo condiviso mantengono la stessa tariffa per uomo e donna per garantire equilibrio reale e qualità del pubblico. Dal 20 dicembre ti inseriamo nel mini-gruppo WhatsApp ufficiale del tuo tavolo per rompere il ghiaccio prima del 31 dicembre.',
    honeyTerritoriesH2: 'Luna di Miele di Capodanno sui 4 Territori: Milano, Montagna, Brescia e Bergamo',
    honeyTerritoriesSub: 'Ogni coppia in viaggio di nozze ha il tavolo privato a due riservato o la propria esperienza esclusiva verificata: esplora i caroselli dedicati alle quattro destinazioni.',
    terrMilanTitle: '1. Milano: Skyline al 20° Piano, Torre Branca e Gran Galà a Due',
    terrMilanBody: 'Al primo posto per gli sposi Voya Rooftop al 20° piano (85 metri d’altezza sullo skyline di Milano, menu di gala a 6 portate a 300€ a persona + 20% Servizio di Conciergerie & Transaction Fees con tavolo panoramico riservato a due), affiancato da Just Me sotto la Torre Branca, The Dome, Rotonda della Besana, Il Marchese, Blue Note Gospel Gala e Teatro alla Scala.',
    terrMountainTitle: '2. Montagna e Alpi: Campiglio, Cortina, Cervinia, Courmayeur, Aprica e Valtellina',
    terrMountainBody: 'Per un viaggio di nozze sulla neve trovi i cenoni e club ad alta quota firmati Super G (Madonna di Campiglio 1.750 m, Cortina 2.123 m, Cervinia 2.050 m), The Box Courmayeur e Zangola Campiglio, la salita in gatto delle nevi alla Baita Campanacci in Valmalenco (2.000 m), Bormio Residence Le Orchidee e lista prioritaria QC Terme Bormio, i rifugi in motoslitta a Livigno e il pacchetto 5 notti World Winter Week Aprica (15% fee contrattuale).',
    terrBresciaTitle: '3. Brescia, Lago di Garda e Franciacorta: Terme a Mezzanotte, Ville e Bollicine',
    terrBresciaBody: 'Tra le colline delle bollicine DOCG e il Garda puoi brindare in accappatoio nelle piscine termali fumanti di Terme di Sirmione · SPA & Thermal Garden (tariffa ufficiale confermata 198€ a persona fino alle 03:00 con musica dal vivo e countdown in acqua), oppure scegliere il Gran Galà di JustMe Garda Lake a Lonato, le dimore storiche della Franciacorta (Coco Beach Garda, Number One Corte Franca) e il dinner show di Qi Clubbing a Erbusco.',
    terrBergamoTitle: '4. Bergamo, Città Alta e Prealpi: Dimore Eleganti, Dinner Show e Terme Orobiche',
    terrBergamoBody: 'A soli 45 minuti da Milano puoi abbinare il fascino medievale delle Mura Venete UNESCO di Bergamo Alta ai grandi galà con cena servita e spettacolo della provincia bergamasca (Bobadilla e Setai Club Orio al Serio, Capogiro Dinner Show a Curno) oppure iscriverti su WhatsApp alla lista prioritaria per il Capodanno termale a QC Terme San Pellegrino in Val Brembana.',
    honeyConciergeH2: 'Garanzia Tavolo Privato a Due e Concierge Viaggio di Nozze',
    honeyPrivateH3: '1. Mai inseriti in tavolate condivise con sconosciuti',
    honeyPrivateBody: 'Molti cenoni di San Silvestro accorpano le coppie in tavoli rotondi da 10 persone senza avvisare. Prenotando tramite il nostro Concierge Luna di Miele su WhatsApp +39 351 912 7047 ricevi conferma scritta del tavolo privato riservato esclusivamente a voi due e puoi richiedere bottiglie di Champagne millesimato o Franciacorta al tavolo.',
    honeyRouteH3: '2. Itinerario combinato Città + Neve + Terme con unico referente',
    honeyRouteBody: 'Possiamo coordinare in un’unica assistenza la notte del 31 dicembre su Voya Rooftop o alle Terme di Sirmione insieme alle serate après-ski e club tra Courmayeur, Madonna di Campiglio, Cortina, Bergamo e Brescia tra il 28 dicembre e il 6 gennaio.',
    socialGuideH2: 'Social Table in 2 Persone: la Formula Duo per Coppie Socievoli e Amici',
    socialFriendsH3: '1. Siete 2 amici o 2 amiche e volete un vero Tavolo VIP senza spendere 1.200€',
    socialFriendsBody: 'Nei top club di Milano un tavolo privé intero richiede un minimale da 600€ a 1.500€ pensato per 6-10 persone. Scegliendo la modalità Social Table Duo (2 quote) entrate in due nello stesso Tavolo VIP condiviso o nella stessa tavolata di Cena Cantata, seduti insieme dal primo minuto accanto ad altri duetti della vostra età.',
    socialCouplesH3: '2. Siete una coppia che a Capodanno vuole fare festa in compagnia',
    socialCouplesBody: 'Non tutte le coppie cercano la cena silenziosa a lume di candela: se siete fidanzati o giovani sposi e preferite cantare, brindare e conoscere altre coppie brillanti tra i 25 e i 45 anni (da Just Me, Pineta, Voya Rooftop, 55 Milano, Bobino, REPVBLIC o Capogiro Bergamo), acquistate 2 posti contigui nel Social Table della vostra fascia anagrafica.',
    socialCostH3: '3. Posti vicini garantiti per chi acquista 2 quote nello stesso ordine',
    socialCostBody: 'Acquistando le 2 quote in un unico checkout (o segnalando i due nominativi su WhatsApp +39 351 912 7047) il sistema assegna automaticamente entrambi i posti allo stesso tavolo e vi inserisce insieme nel mini-gruppo WhatsApp ufficiale attivo dal 20 dicembre.',
    soloFaq1: [
      'Posso entrare da solo in una discoteca di Milano a Capodanno senza rischiare di essere rimbalzato?',
      'Sì: acquistando in anticipo un pacchetto Single Pass o una prevendita nominale verificata per Just Me, Pineta, REPVBLIC, Voya Rooftop, 55 Milano, Bobino, TOM o Gate hai ingresso certificato rispettando il dress code del locale e l’assistenza del nostro referente alla porta.'
    ],
    soloFaq2: [
      'In che lingua comunicano lo staff e i mini-gruppi per i Solo Traveler?',
      'Il nostro Concierge su WhatsApp +39 351 912 7047 assiste in italiano, inglese e nelle principali lingue internazionali, e i mini-gruppi attivi dal 20 dicembre per i viaggiatori esteri sono coordinati anche in inglese.'
    ],
    singleFaq1: [
      'Come vengono composti i tavoli condivisi per single tra cena e serata?',
      'Dividiamo i tavoli rigorosamente per fascia d’età compatibile (18-26 Gate, 18-29 Pineta, 22-40 REPVBLIC/55/Bobino, 25-50 Voya, 30-49 Just Me, Over 50 Bischeri), bilanciando gli ospiti sia per il cenone servito o buffet sia per il tavolo VIP dopocena.'
    ],
    singleFaq2: [
      'Quando conosco le altre persone del mio tavolo condiviso?',
      'Dal 20 dicembre 2026 apriamo il mini-gruppo WhatsApp ufficiale riservato agli iscritti verificati del tuo stesso locale e della tua fascia d’età, così arrivate ed entrate già insieme il 31 dicembre.'
    ],
    honeyFaq1: [
      'Per la Luna di Miele il tavolo del cenone è garantito privato solo per due persone?',
      'Sì: a differenza dei pacchetti Social Table, tutte le prenotazioni Luna di Miele gestite col nostro Concierge su Voya Rooftop 20° piano, Just Me, hotel 5 stelle, chalet alpini e ristoranti tra Milano, Montagna, Brescia e Bergamo prevedono tavolo privato riservato a due.'
    ],
    honeyFaq2: [
      'Quali mete fuori Milano posso prenotare per un viaggio di nozze di Capodanno?',
      'Puoi scegliere tra Montagna e Alpi (Super G Campiglio/Cortina/Cervinia, Courmayeur, Aprica, Bormio, Baita Campanacci Valmalenco, Livigno), Brescia (Terme di Sirmione sul Garda a 198€ fino alle 03:00, JustMe Garda, Franciacorta) e Bergamo (Bobadilla/Setai, Capogiro e lista San Pellegrino).'
    ],
    socialFaq1: [
      'Siamo in 2 (una coppia o due amici): restiamo seduti allo stesso tavolo tutta la sera?',
      'Certamente. Selezionando la modalità Social Table Duo (2 quote nello stesso ordine) entrambi i posti vengono assegnati allo stesso tavolo condiviso di cena o privé VIP insieme ad altre coppie e duetti della stessa età.'
    ],
    socialFaq2: [
      'Conviene di più il Social Table in 2 rispetto a un tavolo VIP privato?',
      'Sì: invece di coprire in due l’intero minimale di un tavolo privé da 600€-1.500€, pagate esclusivamente le vostre 2 quote individuali con bottiglie o cenone già inclusi.'
    ],
    feeFaq: [
      'Come funzionano pagamenti, rate Klarna/Scalapay e Servizio di Conciergerie?',
      'Sugli acquisti tramite checkout interno di nightlifemilan.com (con Carta, Apple Pay, Google Pay, Klarna, Scalapay, Affirm e Afterpay) o tramite link di pagamento Concierge WhatsApp si applica il +20% Servizio di Conciergerie & Transaction Fees (15% solo per World Winter Week Aprica). Nessun costo aggiuntivo acquistando tramite link affiliato Xceed o bonifico bancario concordato su WhatsApp +39 351 912 7047.'
    ],
  },
  en: {
    slugSolo: 'new-years-eve-solo-traveler-milan-2027',
    slugHoneymoon: 'new-years-eve-honeymoon-milan-alps-brescia-bergamo-2027',
    slugSocial: 'new-years-eve-social-table-couples-friends-milan-2027',
    soloShort: 'Solo Travelers & Visitors',
    soloBadge: '1 · SOLO TRAVELER',
    singleShort: 'For Singles (Shared Tables)',
    singleBadge: '2 · SINGLES DINNER & VIP',
    honeyShort: 'Honeymoon (Milan, Alps, BS, BG)',
    honeyBadge: '3 · HONEYMOON NYE',
    socialShort: 'Social Table for 2 (Couples & Duos)',
    socialBadge: '4 · SOCIAL TABLE 2X',
    soloSeoTitle: 'Milan NYE 2027 Solo Traveler: Guaranteed Clubs & VIP Pass',
    singleSeoTitle: 'Singles NYE Milan 2027: Shared Dinner & VIP Club Tables',
    honeySeoTitle: 'NYE Honeymoon 2027: Milan, Italian Alps, Brescia & Bergamo',
    socialSeoTitle: 'NYE Social Tables Milan 2027: Shared VIP for Couples & Duos',
    soloH1: 'New Year’s Eve 2027 in Milan for Solo Travelers: Guaranteed Door Entry, International Crowd & Host',
    singleH1: 'Singles New Year’s Eve in Milan 2027: Age-Matched Shared Gala Dinners & Shared VIP Club Tables',
    honeyH1: 'New Year’s Eve Honeymoon 2027: Private Tables for Two Across Milan, the Alps, Brescia & Bergamo',
    socialH1: 'New Year’s Eve Social Tables 2027: Celebrate as a Duo (Friends or Couples) at Shared VIP Tables',
    soloSub: 'Visiting Milan or the Italian Alps alone on December 31, 2026: verified named voucher for smooth club door entry, English-speaking international crowd, WhatsApp mini-group from Dec 20, and multi-currency checkout.',
    singleSub: 'Age-matched shared tables for both Served Gala Dinners / Singing Dinner Shows and Shared VIP Bottle-Service Tables inside Milan’s flagship partner clubs, with official WhatsApp mini-groups active from Dec 20.',
    honeySub: 'Celebrate your winter honeymoon on Dec 31 with a guaranteed private table for two across Milan (Voya Rooftop 20th floor & Just Me), the Alps (Campiglio, Cortina, Cervinia, Courmayeur, Aprica, Bormio), Brescia (Sirmione Spa & Franciacorta), and Bergamo.',
    socialSub: 'Traveling as 2 friends or a sociable couple and want to party with like-minded people without paying €1,200 for a full 10-seat VIP table: book 2 contiguous seats at a curated Social Table.',
    bannerEyebrow: 'TAILORED NYE 2027 EXPERIENCES · ORDERED BY PRIORITY',
    bannerHeading: 'Traveling solo, single looking for a shared table, on your honeymoon, or a duo of 2?',
    bannerSub: 'Four dedicated New Year’s Eve paths built around real December 31st needs: guaranteed solo-visitor entry, age-matched shared dinner and VIP night tables, private honeymoon galas across Milan, the Alps, Brescia and Bergamo, plus Duo Social Tables for pairs of friends and couples.',
    openHubCta: 'Explore venues & packages',
    soloCardHook: 'Named door-verified pass so solo visitors never get turned away, English-speaking hosts, multi-currency checkout, and Dec 20 WhatsApp group.',
    singleCardHook: 'Age-banded shared tables for both Gala Dinner / Singing Dinner Show and post-dinner VIP bottle service at Milan’s top partner clubs.',
    honeyCardHook: 'Guaranteed private table for two newlyweds across Milan rooftops (Voya 20th floor), Alpine chalets (Super G, Valmalenco), Sirmione Thermal Spa/Franciacorta, and Bergamo.',
    socialCardHook: 'Duo 2-seat booking for two friends or a sociable couple wanting to share a lively dinner or VIP club table with other age-matched duos.',
    storeBarEyebrow: 'QUICK FORMAT SELECTOR · NYE 2027',
    storeBarHeading: 'Pick your party size and style to filter packages instantly',
    duoQtyBadge: '2 SEATS ADDED (DUO)',
    privateTableBadge: 'PRIVATE TABLE FOR TWO GUARANTEED',
    guideTocLabel: 'Concierge Guide & Door Rules',
    territoriesTocLabel: '4 Honeymoon Territories (Milan · Alps · Brescia · Bergamo)',
    soloGuideH2: 'How Solo Travelers Celebrate New Year’s Eve in Milan Without Door Stress',
    soloDoorH3: '1. Guaranteed door clearance when arriving alone on December 31st',
    soloDoorBody: 'On New Year’s Eve, Milanese club doormen routinely turn away unbooked solo walk-ins. Booking an official Single Pass or verified named ticket for Just Me Torre Branca (ages 30-49), REPVBLIC (22-40 international crowd), Pineta (18-29), 55 Milano, Bobino, Voya Rooftop, TOM, or Gate secures your named entry PIN and meeting point with our host.',
    soloAgeH3: '2. English-speaking crowd, December 20 WhatsApp mini-group & metro access',
    soloAgeBody: 'Starting December 20, 2026, every verified solo guest joins the official WhatsApp mini-group for their chosen venue and age band so you meet fellow international travelers before stepping inside. Central partner venues connect directly via M1, M2, M5 metro lines and ATM night buses.',
    soloPayH3: '3. Multi-currency payment, BNPL installments & transparent fee policy',
    soloPayBody: 'Pay online in EUR, USD, GBP, or CHF with Card, Apple Pay, Google Pay, Klarna, Affirm, Afterpay/Clearpay, or Scalapay. Checkout purchases on nightlifemilan.com and WhatsApp Concierge payment links carry a +20% Concierge Service & Transaction Fees (+15% on the 5-day Aprica World Winter Week package; no extra fee via official Xceed affiliate links or agreed bank transfer).',
    singleGuideH2: 'Singles Shared Tables in Milan: Seated Dinner & VIP Bottle Service by Age Band',
    singleDinnerH3: '1. Shared Gala Dinners, Singing Dinner Shows & Royal Buffets from 20:30',
    singleDinnerBody: 'Forget awkward speed-dating halls: take your seat at an authentic convivial dinner table inside Milan’s most sought-after clubs (Pineta Under-30 Singing Dinner, Just Me Torre Branca Luxury Gala 30-49, Voya Rooftop 25-50, Bobino Legends, 55 Milano, Carlsberg Øl, and Bischeri Over 50), curated by homogeneous age brackets.',
    singleNightH3: '2. Shared VIP Bottle-Service Tables for the midnight countdown & club party',
    singleNightBody: 'Prefer joining from 23:00 onwards? Book an individual Shared VIP Table spot with premium bottle credit and privé wristband included (REPVBLIC, Just Me, Pineta, Gate PERREO XL, Bobino, MIB, and Dazi), skipping the outdoor queue with a reserved lounge base until dawn.',
    singleGroupH3: '3. Identical pricing for men and women plus pre-party WhatsApp introductions',
    singleGroupBody: 'Every shared table package enforces equal pricing for men and women to keep the crowd balanced and natural. From December 20 onwards you enter your venue’s verified WhatsApp mini-group to break the ice ahead of NYE.',
    honeyTerritoriesH2: 'New Year’s Eve Honeymoon Across 4 Destinations: Milan, Alps, Brescia & Bergamo',
    honeyTerritoriesSub: 'Every honeymoon couple enjoys a guaranteed private table for two or verified luxury alpine/thermal experience across four connected Northern Italian territories.',
    terrMilanTitle: '1. Milan Skyline Rooftops, Torre Branca & Five-Star Candlelit Galas',
    terrMilanBody: 'Led by Voya Rooftop on the 20th floor (85 meters above the Milan skyline, 6-course gala menu at €300 per person + 20% Concierge Service & Transaction Fees with a guaranteed panoramic table for two), alongside Just Me beneath Torre Branca, The Dome, Rotonda della Besana, Il Marchese, Blue Note Gospel Gala, and Teatro alla Scala.',
    terrMountainTitle: '2. Italian Alps & Mountain Resorts: Campiglio, Cortina, Cervinia, Courmayeur, Aprica & Bormio',
    terrMountainBody: 'Extend your winter honeymoon to the snow with high-altitude galas and après-ski clubs at Super G (Madonna di Campiglio 1,750m, Cortina 2,123m, Cervinia 2,050m), The Box Courmayeur and Zangola Campiglio, snowcat dinner at Baita Campanacci in Valmalenco (2,000m), Bormio Residence Le Orchidee & QC Terme Bormio waitlist, snowmobile chalets in Livigno, and the 5-night World Winter Week Aprica resort package (15% contractual fee).',
    terrBresciaTitle: '3. Brescia, Lake Garda & Franciacorta Wine Country: Midnight Thermal Spa & Historic Villas',
    terrBresciaBody: 'Toast midnight in steaming outdoor thermal waters on Lake Garda at Terme di Sirmione · SPA & Thermal Garden (confirmed official rate €198 per guest until 03:00 with live music, saunas, and poolside countdown), celebrate at JustMe Garda Lake in Lonato, or dine amid Franciacorta’s sparkling-wine estates (Coco Beach Garda, Number One Corte Franca, and Qi Clubbing Erbusco).',
    terrBergamoTitle: '4. Bergamo, Medieval Città Alta & Orobie Prealps: Mansions, Dinner Shows & Thermal Valleys',
    terrBergamoBody: 'Just 45 minutes from Milan, pair UNESCO-listed Venetian walls in Bergamo’s upper town (Città Alta) with upscale gala dinner-shows across Bergamo province (Bobadilla and Setai Club Orio al Serio, Capogiro Dinner Show in Curno) or join our priority WhatsApp waitlist for QC Terme San Pellegrino in Val Brembana.',
    honeyConciergeH2: 'Guaranteed Private Table for Two & Multi-Stop Honeymoon Concierge',
    honeyPrivateH3: '1. Never merged into large communal banquet tables',
    honeyPrivateBody: 'Many Italian New Year’s Eve galas quietly seat couples at 10-person shared rounds. Booking through our Honeymoon Desk on WhatsApp +39 351 912 7047 guarantees a private table for two in writing, with optional vintage Champagne or Franciacorta bottle pre-ordering.',
    honeyRouteH3: '2. Combine Milan + Lake Garda / Franciacorta + Alps with one English-speaking desk',
    honeyRouteBody: 'We coordinate your December 31st gala in Milan or Sirmione together with post-New Year alpine tables in Courmayeur, Madonna di Campiglio, Cortina, Bergamo, or Brescia between December 28 and January 6.',
    socialGuideH2: 'Social Tables for Duos (2 Guests): Made for Pairs of Friends & Sociable Couples',
    socialFriendsH3: '1. Two friends wanting full VIP table service without a €1,200 minimum spend',
    socialFriendsBody: 'A private VIP table on NYE in Milan normally requires €600 to €1,500 minimum spend built for 6 to 10 people. Selecting Social Table Duo (2 seats) lets two friends step right into a prime Shared VIP Table or Singing Dinner table, seated side by side among other duos in your exact age bracket.',
    socialCouplesH3: '2. Couples who want high-energy celebration and new friends on New Year’s Eve',
    socialCouplesBody: 'Not every couple wants a quiet whisper-only restaurant: if you and your partner want to sing, toast, and party alongside upbeat couples aged 25 to 45 (at Just Me, Pineta, Voya Rooftop, 55 Milano, Bobino, REPVBLIC, or Capogiro Bergamo), book 2 contiguous seats at an age-matched Social Table.',
    socialCostH3: '3. Guaranteed side-by-side seating when booking 2 spots in one order',
    socialCostBody: 'Adding 2 seats in a single checkout (or confirming both names via WhatsApp +39 351 912 7047) locks both of you onto the exact same table and places you together inside the venue’s December 20 WhatsApp mini-group.',
    soloFaq1: [
      'Can I enter a top Milan nightclub alone on New Year’s Eve without getting rejected at the door?',
      'Yes. With a pre-booked Single Pass or verified named ticket for Just Me, Pineta, REPVBLIC, Voya Rooftop, 55 Milano, Bobino, TOM, or Gate, your admission is pre-authorized under your name and coordinated at the entrance by our host.'
    ],
    soloFaq2: [
      'Are the WhatsApp mini-groups and Concierge hosted in English for international solo travelers?',
      'Yes. Our WhatsApp Concierge (+39 351 912 7047) assists fluently in English and major international languages, and the December 20 mini-groups welcome international solo guests in English.'
    ],
    singleFaq1: [
      'How do you match singles across shared dinner tables and shared VIP club tables?',
      'Tables are grouped strictly by compatible age bands (18-26 Gate, 18-29 Pineta, 22-40 REPVBLIC/55/Bobino, 25-50 Voya, 30-49 Just Me, 50+ Bischeri) for both 20:30 seated dinners/buffets and 23:00 VIP bottle-service tables.'
    ],
    singleFaq2: [
      'When do I meet the other guests at my shared table?',
      'From December 20, 2026 onwards we open the official WhatsApp mini-group for verified guests of your specific club and age bracket so everyone connects and arrives together on NYE.'
    ],
    honeyFaq1: [
      'Is a private table for two guaranteed if we book for our honeymoon?',
      'Yes. Unlike Social Table packages, every Honeymoon booking confirmed via our WhatsApp Concierge at Voya Rooftop 20th floor, Just Me, 5-star hotels, alpine chalets, and partner venues across Milan, the Alps, Brescia, and Bergamo guarantees a private table for two.'
    ],
    honeyFaq2: [
      'Which destinations outside Milan can we include in our New Year’s Eve honeymoon?',
      'You can book verified Dec 31st experiences in the Alps (Super G Campiglio/Cortina/Cervinia, Courmayeur, Aprica, Bormio, Baita Campanacci Valmalenco, Livigno), Brescia (Terme di Sirmione on Lake Garda at €198 until 03:00, JustMe Garda, Franciacorta), and Bergamo (Bobadilla/Setai, Capogiro, San Pellegrino waitlist).'
    ],
    socialFaq1: [
      'We are 2 people (a couple or two friends): are we guaranteed to sit together at the Social Table?',
      'Yes. Choosing the Social Table Duo option (2 seats in the same checkout order) assigns both seats together at the same convivial dinner or shared VIP table alongside other age-matched couples and pairs of friends.'
    ],
    socialFaq2: [
      'How much do two people save with a Social Table compared to a private VIP table?',
      'Instead of covering a €600 to €1,500 full-table minimum spend between just two people, you pay only your 2 individual per-person shares with dinner or bottle service already included.'
    ],
    feeFaq: [
      'How do multi-currency payments, Klarna/Affirm installments, and Concierge fees work?',
      'Direct website checkouts on nightlifemilan.com (Card, Apple Pay, Google Pay, Klarna, Affirm, Afterpay/Clearpay, Scalapay) and WhatsApp Concierge payment links include a +20% Concierge Service & Transaction Fees (+15% on World Winter Week Aprica). No extra fee applies when purchasing via official Xceed affiliate links or agreed bank transfer on WhatsApp +39 351 912 7047.'
    ],
  },
  ...EXPANSION_LOCALES_TIER_A,
  ...EXPANSION_LOCALES_TIER_B1,
  ...EXPANSION_LOCALES_TIER_B2,
};
