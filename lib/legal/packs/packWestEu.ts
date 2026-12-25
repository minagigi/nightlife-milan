import { BOOKING_FEE_35 } from '../bookingFee35';
import {
  LEGAL_ADDRESS_FULL,
  LEGAL_CONCIERGE_EMAIL,
  LEGAL_EIN_CODE,
  LEGAL_WHATSAPP_PHONE,
  type LegalLocaleBundle,
} from '../legalTypes';

export type WestEuLocale = 'it' | 'en' | 'es' | 'fr' | 'de' | 'pt' | 'nl';

export const PACK_WEST_EU: Record<WestEuLocale, LegalLocaleBundle> = {
  it: {
    eyebrow: 'DOCUMENTAZIONE LEGALE · MAGISTER MIDA LLC',
    updatedLabel: 'Ultimo aggiornamento: 4 dicembre 2026',
    brandOwnershipNotice: `Il marchio Nightlife Milan (nightlifemilan.com) è di proprietà di Magister Mida LLC, EIN ${LEGAL_EIN_CODE}, con sede in ${LEGAL_ADDRESS_FULL}. Servizio di concierge e assistenza alla prenotazione.`,
    corporateBlockTitle: 'Dati societari e contatti',
    entityLabel: 'Società titolare del marchio',
    entityTypeLabel: 'Società a responsabilità limitata (USA)',
    einLabel: 'Identificativo federale USA (EIN)',
    officeLabel: 'Indirizzo legale e amministrativo',
    contactLabel: 'Contatti ufficiali Concierge',
    crossLinksLabel: 'Documenti legali collegati',
    navLabels: {
      terms: 'Termini e Condizioni',
      privacy: 'Informativa sulla Privacy',
      cookies: 'Cookie Policy',
      refund: 'Politica di Rimborso',
    },
    metaDescriptions: {
      terms: `Termini e Condizioni di Nightlife Milan (Magister Mida LLC, EIN ${LEGAL_EIN_CODE}): natura del servizio di concierge, incarico di acquisto in nome e per conto del cliente e regole dei locali.`,
      privacy: `Informativa sul trattamento dei dati personali di Nightlife Milan. Titolare del trattamento: Magister Mida LLC, ${LEGAL_ADDRESS_FULL}.`,
      cookies: `Informativa sui cookie di Nightlife Milan. Titolare del trattamento: Magister Mida LLC, ${LEGAL_ADDRESS_FULL}.`,
      refund: `Politica di rimborso per gli incarichi di prenotazione e acquisto gestiti da Magister Mida LLC (Nightlife Milan).`,
    },
    termsSections: [
      {
        id: 'scope-and-age',
        heading: '1. Ambito di applicazione e requisiti di età',
        paragraphs: [
          `I presenti Termini e Condizioni disciplinano l'accesso a nightlifemilan.com e il conferimento degli incarichi di concierge e assistenza alla prenotazione a Magister Mida LLC (EIN ${LEGAL_EIN_CODE}), con indirizzo in ${LEGAL_ADDRESS_FULL}.`,
          `Il conferimento di un incarico sul sito e l'accesso agli eventi serali in Italia sono riservati esclusivamente a utenti maggiorenni (almeno 18 anni compiuti, oppure 21+ o specifiche fasce anagrafiche ove espressamente previsto dal singolo locale prima del pagamento).`,
        ],
      },
      {
        id: 'service-nature-mandate',
        heading: '2. Natura del servizio e incarico di acquisto',
        paragraphs: [
          `2.1 Nightlife Milan è il marchio con cui Magister Mida LLC, società a responsabilità limitata (USA), offre un servizio di concierge e assistenza alla prenotazione. Magister Mida LLC non organizza gli eventi e non gestisce i locali.`,
          `2.2 Con l'acquisto di un servizio sul sito (accesso, aperitivo, cena o tavolo), il cliente incarica Nightlife Milan (brand di Magister Mida LLC) di acquistare il biglietto o effettuare la prenotazione in suo nome e per suo conto, presso la biglietteria ufficiale o il canale di prenotazione autorizzato del locale selezionato.`,
          `2.3 Il contratto relativo a ingresso, consumazioni, cena, tavolo ed evento si conclude tra il cliente e il locale o l'organizzatore. Il contratto con Magister Mida LLC riguarda il servizio di concierge, del quale la società resta responsabile.`,
          `2.4 Prima del pagamento sono indicati separatamente: (a) il prezzo del locale o della biglietteria, comprese le sue eventuali commissioni; (b) il corrispettivo del servizio di concierge («Servizio di Conciergerie & Transaction Fees»); (c) il totale. La somma di cui alla lettera (a) è ricevuta per eseguire l'acquisto per conto del cliente ed è destinata al locale o alla biglietteria, senza ricarico.`,
          `2.5 Il cliente riceve: (a) il biglietto o la conferma, con la ricevuta, il documento fiscale o la fattura, ove prevista, emessi dal locale, dall'organizzatore o dalla biglietteria per la loro prestazione; (b) separatamente, la fattura di Magister Mida LLC per il solo servizio di concierge.`,
          `2.6 Se il locale non prevede un biglietto, il servizio consiste nella prenotazione. Il cliente riceve la conferma e la fattura del servizio di concierge; le consumazioni si pagano al locale, salvo diversa indicazione prima dell'acquisto.`,
          `2.7 Restano salvi i diritti inderogabili del consumatore.`,
        ],
      },
      {
        id: 'mandate-execution-payments',
        heading: '3. Conferimento dell’incarico, trasparenza importi e pagamenti',
        paragraphs: [
          `Il conferimento dell'incarico sul sito richiede la selezione espressa e non preimpostata dell'apposita casella di accettazione prima del pagamento. Per ciascun incarico vengono registrati data, ora e versione dei Termini accettati.`,
          `Tutti gli importi sono esposti in Euro (EUR), con possibilità di pagamento elettronico crittografato sul sito anche nella valuta scelta dal cliente al tasso di cambio indicato nel riepilogo prima della conferma.`,
        ],
      },
      {
        id: 'venue-rules-admission',
        heading: '4. Regole dei locali, selezione all’ingresso e condotta',
        paragraphs: [
          `L'accesso al locale e la fruizione di evento, cena o tavolo restano disciplinati dalle condizioni e dal regolamento interno del locale o dell'organizzatore, inclusi il controllo di un documento d'identità valido in originale, il rispetto dell'età richiesta, il codice di abbigliamento (dress code) e le norme di sicurezza pubblica.`,
          `Il personale di sicurezza del locale mantiene piena autonomia nell'escludere soggetti sprovvisti di documento idoneo, non conformi ai requisiti comunicati prima dell'incarico o in stato di alterazione.`,
        ],
      },
      {
        id: 'cancellations-refunds-reference',
        heading: '5. Annullamenti, indisponibilità e rinvio alla Politica di Rimborso',
        paragraphs: [
          `Qualora al momento dell'esecuzione dell'incarico la formula richiesta non risulti più disponibile presso il locale o la biglietteria ufficiale, Magister Mida LLC dispone il rimborso integrale del 100% delle somme versate, compresa la fee «Servizio di Conciergerie & Transaction Fees», sullo stesso metodo di pagamento.`,
          `Per ogni altra ipotesi di annullamento, riprogrammazione o rinuncia si applica quanto stabilito nella Politica di Rimborso parte integrante dei presenti Termini.`,
        ],
      },
      {
        id: 'image-license',
        heading: '6. Proprietà intellettuale e licenza d’uso delle immagini',
        paragraphs: [
          `I testi editoriali, il software, il marchio Nightlife Milan e le fotografie pubblicate su nightlifemilan.com sono di titolarità o in licenza di Magister Mida LLC e non possono essere riprodotti o ridistribuiti a fini commerciali senza preventiva autorizzazione scritta rilasciata tramite ${LEGAL_CONCIERGE_EMAIL}.`,
        ],
      },
      {
        id: 'governing-law-consumers',
        heading: '7. Legge applicabile, reclami e tutela del consumatore',
        paragraphs: [
          `Per qualsiasi comunicazione o reclamo relativo al servizio di concierge è attivo il supporto diretto all'indirizzo ${LEGAL_CONCIERGE_EMAIL} e su WhatsApp al numero ${LEGAL_WHATSAPP_PHONE}.`,
          BOOKING_FEE_35.it.l,
        ],
      },
    ],
    privacySections: [
      {
        id: 'privacy-controller',
        heading: '1. Titolare del trattamento',
        paragraphs: [
          `Il titolare del trattamento è Magister Mida LLC, 447 Broadway, 2nd Floor #2242, New York, NY 10013, USA, proprietaria del marchio Nightlife Milan. Contatto: concierge@nightlifemilan.com.`,
        ],
      },
      {
        id: 'privacy-data-purposes',
        heading: '2. Categorie di dati trattati e basi giuridiche',
        paragraphs: [
          `Trattiamo i dati forniti volontariamente dal cliente per eseguire l'incarico di concierge e prenotazione: nome e cognome, età, Paese di residenza, indirizzo email, recapito telefonico/WhatsApp, lingue parlate, eventuali note alimentari facoltative comunicate dall'ospite e codici identificativi dell'incarico.`,
          `Il trattamento avviene ai sensi dell'art. 6, par. 1, lett. b) GDPR (esecuzione del contratto di mandato/concierge e misure precontrattuali), lett. c) GDPR (obblighi contabili e fiscali) e lett. f) GDPR (sicurezza informatica e prevenzione frodi).`,
        ],
      },
      {
        id: 'privacy-recipients-venues',
        heading: '3. Comunicazione dei dati ai locali e fornitori tecnici',
        paragraphs: [
          `Per eseguire l'incarico, i dati necessari sono comunicati al locale, all'organizzatore o alla biglietteria scelti dal cliente, che li trattano secondo le proprie informative.`,
          `I pagamenti elettronici sono elaborati tramite fornitori certificati PCI-DSS Livello 1 senza memorizzazione dei numeri completi di carta sui nostri server. Non vendiamo né cediamo mai dati personali a broker pubblicitari.`,
        ],
      },
      {
        id: 'privacy-retention-rights',
        heading: '4. Conservazione, trasferimenti e diritti dell’interessato',
        paragraphs: [
          `I dati relativi agli incarichi sono conservati per il tempo necessario all'esecuzione del servizio e all'adempimento degli obblighi civilistici e fiscali; eventuali trasferimenti verso gli Stati Uniti avvengono con garanzie adeguate ai sensi del Capo V del GDPR.`,
          `L'interessato può esercitare in ogni momento i diritti di accesso, rettifica, cancellazione, limitazione, portabilità e opposizione scrivendo a ${LEGAL_CONCIERGE_EMAIL}, fatto salvo il diritto di proporre reclamo all'Autorità Garante per la protezione dei dati personali.`,
        ],
      },
    ],
    cookiesSections: [
      {
        id: 'cookies-controller',
        heading: '1. Titolare del trattamento e ambito della Cookie Policy',
        paragraphs: [
          `Il titolare del trattamento è Magister Mida LLC, 447 Broadway, 2nd Floor #2242, New York, NY 10013, USA, proprietaria del marchio Nightlife Milan. Contatto: concierge@nightlifemilan.com.`,
          `Per eseguire l'incarico, i dati necessari sono comunicati al locale, all'organizzatore o alla biglietteria scelti dal cliente, che li trattano secondo le proprie informative.`,
        ],
      },
      {
        id: 'cookies-technical',
        heading: '2. Cookie tecnici strettamente necessari e assenza di profilazione',
        paragraphs: [
          `Il sito nightlifemilan.com utilizza esclusivamente cookie tecnici e archiviazione locale strettamente necessari al funzionamento: mantenimento della lingua e della valuta selezionate, gestione del carrello, autenticazione dell'Area Riservata e sicurezza anti-frode durante il pagamento elettronico.`,
          `Non vengono installati cookie di profilazione pubblicitaria di terze parti né banner invasivi di tracciamento cross-site.`,
        ],
      },
      {
        id: 'cookies-management',
        heading: '3. Misurazione aggregata e gestione tramite browser',
        paragraphs: [
          `La misurazione statistica del traffico avviene in forma aggregata per garantire stabilità e prestazioni delle pagine. L'utente può cancellare o bloccare i cookie dalle impostazioni del proprio browser in qualsiasi momento; la disattivazione dei soli cookie tecnici può limitare il funzionamento del carrello e dell'Area Riservata.`,
        ],
      },
    ],
    refundSections: [
      {
        id: 'refund-scope-mandate',
        heading: '1. Ambito e incarichi gestiti da Magister Mida LLC',
        paragraphs: [
          `La presente Politica di Rimborso disciplina tutti gli incarichi gestiti da Magister Mida LLC tramite il sito nightlifemilan.com e il servizio di concierge Nightlife Milan.`,
          `Al biglietto o alla prenotazione si applicano le condizioni del locale o della biglietteria mostrate prima dell'acquisto. Il rimborso della fee «Servizio di Conciergerie & Transaction Fees» è regolato separatamente dai presenti Termini. Se l'evento è annullato dal locale e non riprogrammato, resta il rimborso integrale già previsto, compresa la fee «Servizio di Conciergerie & Transaction Fees». Restano salvi i diritti di legge del consumatore.`,
        ],
      },
      {
        id: 'refund-cancellation-unavailability',
        heading: '2. Evento annullato dal locale o indisponibilità originaria',
        paragraphs: [
          `Se l'evento viene annullato dal locale o dall'organizzatore e non viene riprogrammato, oppure qualora il biglietto o il tavolo richiesto risulti esaurito prima del perfezionamento presso la biglietteria o il locale, il cliente riceve il rimborso integrale del 100% dell'importo pagato, compresa la fee «Servizio di Conciergerie & Transaction Fees», sullo stesso metodo di pagamento utilizzato.`,
        ],
      },
      {
        id: 'refund-withdrawal-venue-rules',
        heading: '3. Rinuncia del cliente, no-show e disciplina della fee «Servizio di Conciergerie & Transaction Fees»',
        paragraphs: [
          `Ai sensi dell'art. 59, comma 1, lett. n) del Codice del Consumo e dell'art. 16, lett. l) della Direttiva 2011/83/UE, alle prestazioni riguardanti il tempo libero con data o periodo di esecuzione specifici si applicano le condizioni di modifica o annullamento del locale o della biglietteria mostrate prima dell'acquisto.`,
          `Una volta che Magister Mida LLC ha eseguito l'incarico di acquisto o prenotazione in nome e per conto del cliente, la fee «Servizio di Conciergerie & Transaction Fees» remunera il servizio di concierge già prestato e non è rimborsabile in caso di rinuncia volontaria, mancata presentazione (no-show) o diniego d'ingresso per mancato rispetto dei requisiti del locale (età, documento o dress code), salvo il caso di evento annullato dal locale e non riprogrammato e salvi i diritti inderogabili del consumatore.`,
        ],
      },
      {
        id: 'refund-request-procedure',
        heading: '4. Modalità di richiesta e tempi di accredito',
        paragraphs: [
          `Per inviare una richiesta di verifica o rimborso è sufficiente scrivere a ${LEGAL_CONCIERGE_EMAIL} o contattare il Concierge WhatsApp al numero ${LEGAL_WHATSAPP_PHONE} indicando il codice dell'incarico (es. NLM-SP-...). I rimborsi approvati sono disposti entro 5–10 giorni lavorativi sul medesimo strumento di pagamento.`,
        ],
      },
    ],
  },

  en: {
    eyebrow: 'OFFICIAL LEGAL DOCUMENTATION · MAGISTER MIDA LLC',
    updatedLabel: 'Last updated: December 4, 2026',
    brandOwnershipNotice: `The Nightlife Milan trademark (nightlifemilan.com) is owned by Magister Mida LLC, EIN ${LEGAL_EIN_CODE}, with office at ${LEGAL_ADDRESS_FULL}. Concierge and booking assistance service.`,
    corporateBlockTitle: 'Corporate Identity & Contacts',
    entityLabel: 'Trademark Owner & Operating Entity',
    entityTypeLabel: 'Limited Liability Company (USA)',
    einLabel: 'US Federal Tax Identification (EIN)',
    officeLabel: 'Legal & Administrative Address',
    contactLabel: 'Official Concierge Contacts',
    crossLinksLabel: 'Related Legal Policies',
    navLabels: {
      terms: 'Terms & Conditions',
      privacy: 'Privacy Policy',
      cookies: 'Cookie Policy',
      refund: 'Refund Policy',
    },
    metaDescriptions: {
      terms: `Nightlife Milan Terms & Conditions (Magister Mida LLC, EIN ${LEGAL_EIN_CODE}): concierge service nature, purchase mandate in the client's name and on the client's behalf, and venue rules.`,
      privacy: `Nightlife Milan Privacy Policy. Data Controller: Magister Mida LLC, ${LEGAL_ADDRESS_FULL}.`,
      cookies: `Nightlife Milan Cookie Policy. Data Controller: Magister Mida LLC, ${LEGAL_ADDRESS_FULL}.`,
      refund: `Refund Policy governing purchase and booking mandates handled by Magister Mida LLC (Nightlife Milan).`,
    },
    termsSections: [
      {
        id: 'scope-and-age',
        heading: '1. Scope of Application and Age Requirements',
        paragraphs: [
          `These Terms & Conditions govern access to nightlifemilan.com and the appointment of Magister Mida LLC (EIN ${LEGAL_EIN_CODE}, ${LEGAL_ADDRESS_FULL}) for concierge and booking assistance services.`,
          `Appointing our concierge on this website and entering evening nightlife venues in Italy is strictly reserved for adults aged 18 or older (or 21+ and dedicated age brackets where expressly indicated by the selected venue prior to payment).`,
        ],
      },
      {
        id: 'service-nature-mandate',
        heading: '2. Nature of the Service and Purchase Mandate',
        paragraphs: [
          `2.1 Nightlife Milan is the brand under which Magister Mida LLC, a limited liability company (USA), provides a concierge and booking assistance service. Magister Mida LLC does not organize the events and does not operate the venues.`,
          `2.2 By purchasing a service on the website (admission, aperitivo, dinner, or table), the client instructs and authorizes Nightlife Milan (a brand of Magister Mida LLC) to purchase the ticket or place the reservation in the client's name and on the client's behalf through the official box office or authorized booking channel of the selected venue.`,
          `2.3 The contract governing admission, drinks, dinner, table service, and the event itself is concluded directly between the client and the venue or event organizer. The contract with Magister Mida LLC covers solely the concierge service, for which the company remains responsible.`,
          `2.4 Prior to payment, the following amounts are displayed separately: (a) the venue or box-office price, including any applicable box-office fees; (b) the consideration for the concierge service (“Concierge Service & Transaction Fees”); (c) the total amount. The sum under point (a) is collected to execute the purchase on the client's behalf and is remitted to the venue or box office without markup.`,
          `2.5 The client receives: (a) the ticket or booking confirmation, together with the receipt, fiscal document, or invoice, where applicable, issued by the venue, organizer, or box office for its service; (b) separately, the invoice issued by Magister Mida LLC solely for the concierge service.`,
          `2.6 Where the venue does not issue a ticket, the service consists of placing the reservation. The client receives the booking confirmation and Magister Mida LLC's invoice for the concierge service; food and beverages are paid directly at the venue unless expressly stated otherwise prior to purchase.`,
          `2.7 Mandatory statutory consumer rights remain unaffected.`,
        ],
      },
      {
        id: 'mandate-execution-payments',
        heading: '3. Mandate Conferral, Transparent Breakdown and Payments',
        paragraphs: [
          `Conferring a mandate at checkout requires actively ticking a mandatory, non-preselected acceptance checkbox before payment. The exact date, time, and version of the accepted Terms are recorded with the mandate.`,
          `All base and fee amounts are stated in Euros (EUR), with optional encrypted electronic settlement in the client's selected currency at the exchange rate displayed before confirmation.`,
        ],
      },
      {
        id: 'venue-rules-admission',
        heading: '4. Venue Admission Rules, Door Policy and Conduct',
        paragraphs: [
          `Venue entry and attendance at the event, dinner, or VIP table remain governed by the venue's or organizer's house rules, including valid original photo ID verification, age requirements, dress code, and public safety regulations.`,
          `Venue management and licensed door security retain authority to refuse entry to guests lacking valid ID, failing to meet disclosed venue rules, or exhibiting disorderly conduct.`,
        ],
      },
      {
        id: 'cancellations-refunds-reference',
        heading: '5. Cancellations, Unavailability and Refund Policy',
        paragraphs: [
          `If the requested formula is no longer available from the venue or official box office when executing the mandate, Magister Mida LLC issues a full 100% refund of all sums paid, including the fee “Concierge Service & Transaction Fees”, to the original payment method.`,
          `All other cancellation, rescheduling, and refund terms are governed by our Refund Policy, which forms an integral part of these Terms.`,
        ],
      },
      {
        id: 'image-license',
        heading: '6. Intellectual Property and Image Licensing',
        paragraphs: [
          `Editorial copy, software, the Nightlife Milan trademark, and original venue photography published on nightlifemilan.com are owned by or licensed to Magister Mida LLC and may not be reproduced or redistributed commercially without prior written license obtained via ${LEGAL_CONCIERGE_EMAIL}.`,
        ],
      },
      {
        id: 'governing-law-consumers',
        heading: '7. Governing Law, Support and Consumer Protection',
        paragraphs: [
          `For any inquiry or complaint regarding our concierge service, clients may contact ${LEGAL_CONCIERGE_EMAIL} or WhatsApp ${LEGAL_WHATSAPP_PHONE}.`,
          BOOKING_FEE_35.en.l,
        ],
      },
    ],
    privacySections: [
      {
        id: 'privacy-controller',
        heading: '1. Data Controller Identity',
        paragraphs: [
          `The data controller is Magister Mida LLC, 447 Broadway, 2nd Floor #2242, New York, NY 10013, USA, owner of the Nightlife Milan trademark. Contact: concierge@nightlifemilan.com.`,
        ],
      },
      {
        id: 'privacy-data-purposes',
        heading: '2. Personal Data Processed and Legal Bases',
        paragraphs: [
          `We process personal data provided by the client to perform the concierge and booking mandate: full name, age, country of residence, email address, phone/WhatsApp number, spoken languages, optional dietary notes, and mandate reference codes.`,
          `Processing is carried out under GDPR Art. 6(1)(b) (performance of the concierge mandate), Art. 6(1)(c) (accounting and tax compliance), and Art. 6(1)(f) (security and fraud prevention).`,
        ],
      },
      {
        id: 'privacy-recipients-venues',
        heading: '3. Data Disclosure to Venues and Technical Processors',
        paragraphs: [
          `To carry out the mandate, the necessary data are disclosed to the venue, organizer, or box office chosen by the client, which process them in accordance with their own privacy notices.`,
          `Electronic payments are processed by PCI-DSS Level 1 certified payment processors without storing raw card numbers on our servers. We never sell personal data to third parties.`,
        ],
      },
      {
        id: 'privacy-retention-rights',
        heading: '4. Data Retention, Transfers and Data Subject Rights',
        paragraphs: [
          `Mandate records are retained for the period necessary to fulfill the service and statutory accounting obligations; any cross-border transfers to the United States rely on appropriate safeguards under Chapter V of the GDPR.`,
          `Data subjects may exercise their rights of access, rectification, erasure, restriction, portability, and objection at any time by writing to ${LEGAL_CONCIERGE_EMAIL}, without prejudice to the right to lodge a complaint with the competent supervisory authority.`,
        ],
      },
    ],
    cookiesSections: [
      {
        id: 'cookies-controller',
        heading: '1. Data Controller and Scope',
        paragraphs: [
          `The data controller is Magister Mida LLC, 447 Broadway, 2nd Floor #2242, New York, NY 10013, USA, owner of the Nightlife Milan trademark. Contact: concierge@nightlifemilan.com.`,
          `To carry out the mandate, the necessary data are disclosed to the venue, organizer, or box office chosen by the client, which process them in accordance with their own privacy notices.`,
        ],
      },
      {
        id: 'cookies-technical',
        heading: '2. Strictly Necessary Technical Cookies and Zero Ad Profiling',
        paragraphs: [
          `nightlifemilan.com uses strictly necessary technical cookies and local storage required for core functionality: language and currency preferences, shopping cart state, Reserved Area session authentication, and payment fraud prevention.`,
          `We do not deploy third-party behavioral advertising pixels or intrusive cross-site tracking walls.`,
        ],
      },
      {
        id: 'cookies-management',
        heading: '3. Aggregate Measurement and Browser Controls',
        paragraphs: [
          `Traffic analytics are collected in aggregate form to maintain site reliability and speed. Users may clear or block cookies through their browser settings at any time, noting that blocking strictly necessary storage may affect cart and account sessions.`,
        ],
      },
    ],
    refundSections: [
      {
        id: 'refund-scope-mandate',
        heading: '1. Scope and Mandates Handled by Magister Mida LLC',
        paragraphs: [
          `This Refund Policy applies to all mandates handled by Magister Mida LLC through nightlifemilan.com and the Nightlife Milan concierge service.`,
          `The conditions of the venue or box office displayed prior to purchase apply to the ticket or reservation. Refund of the fee “Concierge Service & Transaction Fees” is governed separately by these Terms. If the event is cancelled by the venue and not rescheduled, the full refund already provided for remains in place, including the fee “Concierge Service & Transaction Fees”. Statutory consumer rights remain unaffected.`,
        ],
      },
      {
        id: 'refund-cancellation-unavailability',
        heading: '2. Event Cancellation by the Venue or Initial Unavailability',
        paragraphs: [
          `If an event is cancelled by the venue or organizer and not rescheduled, or if the requested ticket or table allocation proves unavailable when executing the mandate, the client receives a full 100% refund of the total amount paid, including the fee “Concierge Service & Transaction Fees”, credited to the original payment method.`,
        ],
      },
      {
        id: 'refund-withdrawal-venue-rules',
        heading: '3. Client Cancellation, No-Show and Fee Rules (“Concierge Service & Transaction Fees”)',
        paragraphs: [
          `Pursuant to Directive 2011/83/EU Art. 16(l) and Italian Consumer Code Art. 59(1)(n) regarding leisure services scheduled for a specific date, any voluntary change or cancellation of the ticket or reservation is subject to the venue or box-office rules disclosed prior to purchase.`,
          `Once Magister Mida LLC has executed the purchase or booking mandate on the client's behalf, the fee “Concierge Service & Transaction Fees” remunerates the completed concierge service and is non-refundable in case of voluntary cancellation, no-show, or denied admission due to failure to meet venue requirements (ID, age, or dress code), except where the event is cancelled by the venue and not rescheduled and without prejudice to mandatory statutory consumer rights.`,
        ],
      },
      {
        id: 'refund-request-procedure',
        heading: '4. How to Submit a Refund Request',
        paragraphs: [
          `To submit an assistance or refund request, email ${LEGAL_CONCIERGE_EMAIL} or message WhatsApp ${LEGAL_WHATSAPP_PHONE} quoting your mandate code (e.g., NLM-SP-...). Approved refunds are processed within 5–10 business days to the original payment instrument.`,
        ],
      },
    ],
  },

  es: {
    eyebrow: 'DOCUMENTACIÓN LEGAL · MAGISTER MIDA LLC',
    updatedLabel: 'Última actualización: 4 de diciembre de 2026',
    brandOwnershipNotice: `La marca Nightlife Milan (nightlifemilan.com) es propiedad de Magister Mida LLC, EIN ${LEGAL_EIN_CODE}, con domicilio en ${LEGAL_ADDRESS_FULL}. Servicio de concierge y asistencia en reservas.`,
    corporateBlockTitle: 'Datos societarios y contacto',
    entityLabel: 'Sociedad titular de la marca',
    entityTypeLabel: 'Sociedad de responsabilidad limitada (EE. UU.)',
    einLabel: 'Identificación fiscal federal de EE. UU. (EIN)',
    officeLabel: 'Domicilio legal y administrativo',
    contactLabel: 'Contacto oficial de Concierge',
    crossLinksLabel: 'Documentos legales relacionados',
    navLabels: {
      terms: 'Términos y Condiciones',
      privacy: 'Política de Privacidad',
      cookies: 'Política de Cookies',
      refund: 'Política de Reembolso',
    },
    metaDescriptions: {
      terms: `Términos y Condiciones de Nightlife Milan (Magister Mida LLC, EIN ${LEGAL_EIN_CODE}): naturaleza del servicio de concierge y encargo de compra en nombre y por cuenta del cliente.`,
      privacy: `Política de Privacidad de Nightlife Milan. Responsable del tratamiento: Magister Mida LLC, ${LEGAL_ADDRESS_FULL}.`,
      cookies: `Política de Cookies de Nightlife Milan. Responsable del tratamiento: Magister Mida LLC, ${LEGAL_ADDRESS_FULL}.`,
      refund: `Política de Reembolso aplicable a los encargos gestionados por Magister Mida LLC (Nightlife Milan).`,
    },
    termsSections: [
      {
        id: 'scope-and-age',
        heading: '1. Ámbito de aplicación y requisitos de edad',
        paragraphs: [
          `Los presentes Términos y Condiciones regulan el uso de nightlifemilan.com y el otorgamiento de encargos de concierge y asistencia en reservas a Magister Mida LLC (EIN ${LEGAL_EIN_CODE}, ${LEGAL_ADDRESS_FULL}).`,
          `El encargo de servicios en el sitio y el acceso a locales nocturnos en Italia están reservados exclusivamente a mayores de 18 años (o mayores de 21 años y franjas específicas cuando el local así lo indique antes del pago).`,
        ],
      },
      {
        id: 'service-nature-mandate',
        heading: '2. Naturaleza del servicio y encargo de compra',
        paragraphs: [
          `2.1 Nightlife Milan es la marca bajo la cual Magister Mida LLC, sociedad de responsabilidad limitada (USA), ofrece un servicio de concierge y asistencia en reservas. Magister Mida LLC no organiza los eventos ni gestiona los locales.`,
          `2.2 Al adquirir un servicio en el sitio web (acceso, aperitivo, cena o mesa), el cliente encarga y apodera a Nightlife Milan (marca de Magister Mida LLC) para comprar la entrada o efectuar la reserva en su nombre y por su cuenta en la taquilla oficial o en el canal de reserva autorizado del local seleccionado.`,
          `2.3 El contrato relativo al acceso, consumiciones, cena, mesa y evento se celebra directamente entre el cliente y el local o el organizador. El contrato con Magister Mida LLC tiene por objeto el servicio de concierge, del cual la sociedad sigue siendo responsable.`,
          `2.4 Antes del pago se indican por separado: (a) el precio del local o de la taquilla, incluidas sus eventuales comisiones; (b) la contraprestación por el servicio de concierge («Servicio de Conciergerie y Transaction Fees»); (c) el total. El importe de la letra (a) se recibe para ejecutar la compra por cuenta del cliente y se destina íntegramente al local o a la taquilla, sin sobreprecio.`,
          `2.5 El cliente recibe: (a) la entrada o la confirmación, junto con el recibo, comprobante fiscal o factura, cuando proceda, emitidos por el local, el organizador o la taquilla por su prestación; (b) por separado, la factura de Magister Mida LLC únicamente por el servicio de concierge.`,
          `2.6 Si el local no prevé emisión de entrada, el servicio consiste en la reserva. El cliente recibe la confirmación y la factura del servicio de concierge; las consumiciones se abonan en el local, salvo indicación distinta antes de la compra.`,
          `2.7 Quedan a salvo los derechos irrenunciables del consumidor.`,
        ],
      },
      {
        id: 'mandate-execution-payments',
        heading: '3. Otorgamiento del encargo, desglose transparente y pagos',
        paragraphs: [
          `El otorgamiento del encargo exige marcar expresamente una casilla obligatoria no preseleccionada antes del pago. En cada encargo se registran la fecha, la hora y la versión de los Términos aceptados.`,
          `Todos los importes se expresan en euros (EUR), pudiendo abonarse mediante pago electrónico cifrado en la divisa elegida según el tipo de cambio mostrado antes de confirmar.`,
        ],
      },
      {
        id: 'venue-rules-admission',
        heading: '4. Normas de admisión del local y conducta',
        paragraphs: [
          `El ingreso al local y el disfrute del evento, cena o mesa se rigen por las condiciones del local u organizador, incluida la presentación de documento de identidad original vigente, edad mínima, código de vestimenta y normas de seguridad.`,
          `La seguridad del local conserva plena facultad para denegar el acceso en caso de incumplimiento de los requisitos informados o comportamiento inadecuado.`,
        ],
      },
      {
        id: 'cancellations-refunds-reference',
        heading: '5. Cancelaciones, falta de disponibilidad y Política de Reembolso',
        paragraphs: [
          `Si al ejecutar el encargo el cupo solicitado hubiera quedado agotado en el local o taquilla oficial, Magister Mida LLC efectuará el reembolso íntegro del 100%, incluida la tarifa «Servicio de Conciergerie y Transaction Fees», en el mismo medio de pago.`,
          `En los demás supuestos rige la Política de Reembolso que forma parte integrante de estos Términos.`,
        ],
      },
      {
        id: 'image-license',
        heading: '6. Propiedad intelectual y licencia de imágenes',
        paragraphs: [
          `Los textos, el código, la marca Nightlife Milan y las fotografías publicadas en nightlifemilan.com pertenecen a Magister Mida LLC o se utilizan bajo licencia, quedando prohibida su reproducción comercial sin autorización escrita solicitada en ${LEGAL_CONCIERGE_EMAIL}.`,
        ],
      },
      {
        id: 'governing-law-consumers',
        heading: '7. Legislación aplicable y protección del consumidor',
        paragraphs: [
          `Para consultas o reclamaciones sobre el servicio de concierge está disponible el correo ${LEGAL_CONCIERGE_EMAIL} y WhatsApp ${LEGAL_WHATSAPP_PHONE}.`,
          BOOKING_FEE_35.es.l,
        ],
      },
    ],
    privacySections: [
      {
        id: 'privacy-controller',
        heading: '1. Responsable del tratamiento',
        paragraphs: [
          `El responsable del tratamiento es Magister Mida LLC, 447 Broadway, 2nd Floor #2242, New York, NY 10013, USA, propietaria de la marca Nightlife Milan. Contacto: concierge@nightlifemilan.com.`,
        ],
      },
      {
        id: 'privacy-data-purposes',
        heading: '2. Datos tratados y base jurídica',
        paragraphs: [
          `Tratamos los datos facilitados para ejecutar el encargo de concierge: nombre y apellidos, edad, país de residencia, correo electrónico, teléfono/WhatsApp, idiomas hablados, notas alimentarias opcionales y código de encargo, conforme al art. 6.1.b, c y f del RGPD.`,
        ],
      },
      {
        id: 'privacy-recipients-venues',
        heading: '3. Comunicación de datos a locales y proveedores técnicos',
        paragraphs: [
          `Para ejecutar el encargo, los datos necesarios se comunican al local, al organizador o a la taquilla elegidos por el cliente, quienes los tratan conforme a sus propias políticas de privacidad.`,
          `Los pagos electrónicos se procesan mediante pasarelas certificadas PCI-DSS Nivel 1 sin almacenar datos completos de tarjeta ni vender datos personales a terceros.`,
        ],
      },
      {
        id: 'privacy-retention-rights',
        heading: '4. Conservación, transferencias internacionales y derechos',
        paragraphs: [
          `Los datos se conservan durante el plazo necesario para cumplir el encargo y las obligaciones legales aplicables, amparando las transferencias a EE. UU. en garantías adecuadas del Capítulo V del RGPD. Puede ejercer sus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a ${LEGAL_CONCIERGE_EMAIL}.`,
        ],
      },
    ],
    cookiesSections: [
      {
        id: 'cookies-controller',
        heading: '1. Responsable del tratamiento y alcance',
        paragraphs: [
          `El responsable del tratamiento es Magister Mida LLC, 447 Broadway, 2nd Floor #2242, New York, NY 10013, USA, propietaria de la marca Nightlife Milan. Contacto: concierge@nightlifemilan.com.`,
          `Para ejecutar el encargo, los datos necesarios se comunican al local, al organizador o a la taquilla elegidos por el cliente, quienes los tratan conforme a sus propias políticas de privacidad.`,
        ],
      },
      {
        id: 'cookies-technical',
        heading: '2. Cookies técnicas estrictamente necesarias',
        paragraphs: [
          `nightlifemilan.com emplea únicamente cookies técnicas y almacenamiento local indispensables para el idioma, la divisa, el carrito, el Área Reservada y la seguridad antifraude en pagos, sin píxeles publicitarios de terceros.`,
        ],
      },
      {
        id: 'cookies-management',
        heading: '3. Medición agregada y gestión desde el navegador',
        paragraphs: [
          `Las estadísticas de uso se recopilan de forma agregada. El usuario puede eliminar o bloquear las cookies desde los ajustes de su navegador en cualquier momento.`,
        ],
      },
    ],
    refundSections: [
      {
        id: 'refund-scope-mandate',
        heading: '1. Ámbito y encargos gestionados por Magister Mida LLC',
        paragraphs: [
          `La presente Política de Reembolso regula los encargos gestionados por Magister Mida LLC a través de nightlifemilan.com.`,
          `A la entrada o a la reserva se aplican las condiciones del local o de la taquilla mostradas antes de la compra. El reembolso de la tarifa «Servicio de Conciergerie y Transaction Fees» se regula por separado en los presentes Términos. Si el evento es cancelado por el local y no se reprograma, se mantiene el reembolso íntegro ya previsto, incluida la tarifa «Servicio de Conciergerie y Transaction Fees». Quedan a salvo los derechos legales del consumidor.`,
        ],
      },
      {
        id: 'refund-cancellation-unavailability',
        heading: '2. Evento cancelado por el local o falta de disponibilidad inicial',
        paragraphs: [
          `Si el local u organizador cancela el evento sin reprogramarlo, o si no hubiera disponibilidad al tramitar el encargo, se reembolsa el 100% del importe abonado, incluida la tarifa «Servicio de Conciergerie y Transaction Fees», en el mismo método de pago.`,
        ],
      },
      {
        id: 'refund-withdrawal-venue-rules',
        heading: '3. Desistimiento en servicios con fecha específica y tarifa «Servicio de Conciergerie y Transaction Fees»',
        paragraphs: [
          `Conforme al art. 16.l de la Directiva 2011/83/UE sobre servicios de esparcimiento con fecha concreta, cualquier cambio o cancelación voluntaria queda sujeto a las condiciones del local o taquilla mostradas antes de la compra. Una vez ejecutado el encargo por Magister Mida LLC, la tarifa «Servicio de Conciergerie y Transaction Fees» remunera el servicio de concierge prestado y no es reembolsable por cancelación voluntaria, no presentación o denegación de acceso imputable al cliente, salvo cancelación del evento sin reprogramación y dejando a salvo los derechos legales del consumidor.`,
        ],
      },
      {
        id: 'refund-request-procedure',
        heading: '4. Solicitud de reembolso y plazos',
        paragraphs: [
          `Las solicitudes deben enviarse a ${LEGAL_CONCIERGE_EMAIL} o por WhatsApp al ${LEGAL_WHATSAPP_PHONE} indicando el código del encargo; los reembolsos aprobados se abonan en un plazo de 5 a 10 días hábiles.`,
        ],
      },
    ],
  },

  fr: {
    eyebrow: 'DOCUMENTATION JURIDIQUE · MAGISTER MIDA LLC',
    updatedLabel: 'Dernière mise à jour : 4 décembre 2026',
    brandOwnershipNotice: `La marque Nightlife Milan (nightlifemilan.com) appartient à Magister Mida LLC, EIN ${LEGAL_EIN_CODE}, sise ${LEGAL_ADDRESS_FULL}. Service de conciergerie et d’assistance à la réservation.`,
    corporateBlockTitle: 'Mentions sociales et contact',
    entityLabel: 'Société titulaire de la marque',
    entityTypeLabel: 'Société à responsabilité limitée (USA)',
    einLabel: 'Identifiant fiscal fédéral américain (EIN)',
    officeLabel: 'Adresse légale et administrative',
    contactLabel: 'Contact officiel Conciergerie',
    crossLinksLabel: 'Documents juridiques associés',
    navLabels: {
      terms: 'Conditions Générales',
      privacy: 'Politique de Confidentialité',
      cookies: 'Politique relative aux Cookies',
      refund: 'Politique de Remboursement',
    },
    metaDescriptions: {
      terms: `Conditions Générales de Nightlife Milan (Magister Mida LLC, EIN ${LEGAL_EIN_CODE}) : service de conciergerie et mandat d’achat au nom et pour le compte du client.`,
      privacy: `Politique de Confidentialité de Nightlife Milan. Responsable du traitement : Magister Mida LLC, ${LEGAL_ADDRESS_FULL}.`,
      cookies: `Politique relative aux Cookies de Nightlife Milan. Responsable du traitement : Magister Mida LLC, ${LEGAL_ADDRESS_FULL}.`,
      refund: `Politique de Remboursement applicable aux mandats gérés par Magister Mida LLC (Nightlife Milan).`,
    },
    termsSections: [
      {
        id: 'scope-and-age',
        heading: '1. Objet et conditions d’âge',
        paragraphs: [
          `Les présentes Conditions Générales régissent l’utilisation du site nightlifemilan.com et les mandats de conciergerie confiés à Magister Mida LLC (EIN ${LEGAL_EIN_CODE}, ${LEGAL_ADDRESS_FULL}).`,
          `La passation d’un mandat et l’accès aux établissements de nuit en Italie sont strictement réservés aux personnes majeures d’au moins 18 ans (ou 21 ans et tranches d’âge spécifiques lorsqu’elles sont indiquées avant le paiement).`,
        ],
      },
      {
        id: 'service-nature-mandate',
        heading: '2. Nature du service et mandat d’achat',
        paragraphs: [
          `2.1 Nightlife Milan est la marque sous laquelle Magister Mida LLC, société à responsabilité limitée (USA), propose un service de conciergerie et d’assistance à la réservation. Magister Mida LLC n’organise pas les événements et n’exploite pas les établissements.`,
          `2.2 En achetant une prestation sur le site (entrée, apéritif, dîner ou table), le client donne mandat à Nightlife Milan (marque de Magister Mida LLC) d’acheter le billet ou d’effectuer la réservation en son nom et pour son compte auprès de la billetterie officielle ou du canal de réservation autorisé de l’établissement choisi.`,
          `2.3 Le contrat portant sur l’entrée, les consommations, le dîner, la table et l’événement est conclu directement entre le client et l’établissement ou l’organisateur. Le contrat conclu avec Magister Mida LLC porte sur le service de conciergerie, dont la société demeure responsable.`,
          `2.4 Avant le paiement sont indiqués séparément : (a) le prix de l’établissement ou de la billetterie, y compris ses éventuels frais ; (b) la rémunération du service de conciergerie (« Service de Conciergerie & Transaction Fees ») ; (c) le total. La somme visée au point (a) est perçue pour exécuter l’achat pour le compte du client et est intégralement destinée à l’établissement ou à la billetterie, sans majoration.`,
          `2.5 Le client reçoit : (a) le billet ou la confirmation, accompagnés du reçu, du justificatif fiscal ou de la facture, lorsqu’elle est prévue, émis par l’établissement, l’organisateur ou la billetterie au titre de leur prestation ; (b) séparément, la facture de Magister Mida LLC portant uniquement sur le service de conciergerie.`,
          `2.6 Lorsque l’établissement ne prévoit pas de billet, la prestation consiste en la réservation. Le client reçoit la confirmation ainsi que la facture du service de conciergerie ; les consommations se règlent directement auprès de l’établissement, sauf indication contraire avant l’achat.`,
          `2.7 Demeurent réservés les droits impératifs du consommateur.`,
        ],
      },
      {
        id: 'mandate-execution-payments',
        heading: '3. Octroi du mandat, détail des montants et paiement',
        paragraphs: [
          `La validation d’un mandat requiert le cochage explicite d’une case obligatoire non pré-cochée avant le paiement. La date, l’heure et la version des Conditions acceptées sont enregistrées.`,
          `Tous les montants de référence sont indiqués en euros (EUR), avec possibilité de règlement électronique chiffré dans la devise choisie au taux affiché avant validation.`,
        ],
      },
      {
        id: 'venue-rules-admission',
        heading: '4. Règlement intérieur de l’établissement et admission',
        paragraphs: [
          `L’accès à l’établissement et le déroulement de la soirée demeurent soumis au règlement intérieur de l’établissement ou de l’organisateur (pièce d’identité originale en cours de validité, âge requis, tenue vestimentaire et consignes de sécurité).`,
          `La direction et le service de sécurité de l’établissement conservent le droit de refuser l’accès à toute personne ne respectant pas ces exigences.`,
        ],
      },
      {
        id: 'cancellations-refunds-reference',
        heading: '5. Annulations, indisponibilité et Politique de Remboursement',
        paragraphs: [
          `Si la formule demandée n’est plus disponible auprès de l’établissement ou de la billetterie lors de l’exécution du mandat, Magister Mida LLC procède au remboursement intégral à 100 %, frais « Service de Conciergerie & Transaction Fees » inclus, sur le moyen de paiement initial.`,
          `Les autres cas d’annulation ou de remboursement sont régis par la Politique de Remboursement faisant partie intégrante des présentes.`,
        ],
      },
      {
        id: 'image-license',
        heading: '6. Propriété intellectuelle et licence d’utilisation des images',
        paragraphs: [
          `Les textes, le code, la marque Nightlife Milan et les photographies publiées sur nightlifemilan.com appartiennent à Magister Mida LLC ou font l’objet d’une licence et ne peuvent être reproduits à des fins commerciales sans accord écrit préalable demandé à ${LEGAL_CONCIERGE_EMAIL}.`,
        ],
      },
      {
        id: 'governing-law-consumers',
        heading: '7. Droit applicable et protection du consommateur',
        paragraphs: [
          `Toute demande ou réclamation relative au service de conciergerie peut être adressée à ${LEGAL_CONCIERGE_EMAIL} ou sur WhatsApp au ${LEGAL_WHATSAPP_PHONE}.`,
          BOOKING_FEE_35.fr.l,
        ],
      },
    ],
    privacySections: [
      {
        id: 'privacy-controller',
        heading: '1. Responsable du traitement',
        paragraphs: [
          `Le responsable du traitement est Magister Mida LLC, 447 Broadway, 2nd Floor #2242, New York, NY 10013, USA, propriétaire de la marque Nightlife Milan. Contact : concierge@nightlifemilan.com.`,
        ],
      },
      {
        id: 'privacy-data-purposes',
        heading: '2. Données collectées et bases légales',
        paragraphs: [
          `Nous traitons les données nécessaires à l’exécution du mandat de conciergerie : nom complet, âge, pays de résidence, adresse e-mail, numéro de téléphone/WhatsApp, langues parlées, notes alimentaires facultatives et références du mandat, sur le fondement de l’article 6(1)(b), (c) et (f) du RGPD.`,
        ],
      },
      {
        id: 'privacy-recipients-venues',
        heading: '3. Transmission des données aux établissements et sous-traitants techniques',
        paragraphs: [
          `Pour exécuter le mandat, les données nécessaires sont communiquées à l’établissement, à l’organisateur ou à la billetterie choisis par le client, qui les traitent conformément à leurs propres politiques de confidentialité.`,
          `Les paiements électroniques sont traités par des prestataires certifiés PCI-DSS Niveau 1 sans stockage des numéros complets de carte bancaire ni revente de données personnelles.`,
        ],
      },
      {
        id: 'privacy-retention-rights',
        heading: '4. Conservation, transferts internationaux et droits des personnes',
        paragraphs: [
          `Les données sont conservées pour la durée nécessaire au service et aux obligations comptables légales ; les transferts vers les États-Unis reposent sur les garanties prévues au Chapitre V du RGPD. Vous pouvez exercer vos droits d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité auprès de ${LEGAL_CONCIERGE_EMAIL}.`,
        ],
      },
    ],
    cookiesSections: [
      {
        id: 'cookies-controller',
        heading: '1. Responsable du traitement et champ d’application',
        paragraphs: [
          `Le responsable du traitement est Magister Mida LLC, 447 Broadway, 2nd Floor #2242, New York, NY 10013, USA, propriétaire de la marque Nightlife Milan. Contact : concierge@nightlifemilan.com.`,
          `Pour exécuter le mandat, les données nécessaires sont communiquées à l’établissement, à l’organisateur ou à la billetterie choisis par le client, qui les traitent conformément à leurs propres politiques de confidentialité.`,
        ],
      },
      {
        id: 'cookies-technical',
        heading: '2. Cookies techniques strictement nécessaires',
        paragraphs: [
          `Le site nightlifemilan.com utilise exclusivement des traceurs techniques et un stockage local strictement nécessaires (langue, devise, panier, session Espace Réservé et sécurité antifraude du paiement), sans traceurs publicitaires tiers.`,
        ],
      },
      {
        id: 'cookies-management',
        heading: '3. Mesure d’audience agrégée et paramètres du navigateur',
        paragraphs: [
          `Les mesures de fréquentation sont agrégées. Vous pouvez supprimer ou bloquer les cookies à tout moment depuis les réglages de votre navigateur.`,
        ],
      },
    ],
    refundSections: [
      {
        id: 'refund-scope-mandate',
        heading: '1. Champ d’application et mandats gérés par Magister Mida LLC',
        paragraphs: [
          `La présente Politique de Remboursement régit les mandats gérés par Magister Mida LLC via nightlifemilan.com.`,
          `Au billet ou à la réservation s’appliquent les conditions de l’établissement ou de la billetterie affichées avant l’achat. Le remboursement des frais « Service de Conciergerie & Transaction Fees » est régi séparément par les présentes Conditions. Si l’événement est annulé par l’établissement et non reprogrammé, le remboursement intégral déjà prévu demeure acquis, y compris les frais « Service de Conciergerie & Transaction Fees ». Les droits légaux du consommateur demeurent réservés.`,
        ],
      },
      {
        id: 'refund-cancellation-unavailability',
        heading: '2. Annulation de l’événement par l’établissement ou indisponibilité initiale',
        paragraphs: [
          `En cas d’annulation de l’événement par l’établissement sans report, ou d’indisponibilité constatée lors de l’exécution du mandat, le client bénéficie d’un remboursement intégral de 100 % des sommes versées, frais « Service de Conciergerie & Transaction Fees » inclus, sur le moyen de paiement d’origine.`,
        ],
      },
      {
        id: 'refund-withdrawal-venue-rules',
        heading: '3. Renonciation du client, non-présentation et régime des frais « Service de Conciergerie & Transaction Fees »',
        paragraphs: [
          `Conformément à l’article 16, point l), de la Directive 2011/83/UE applicable aux prestations de loisirs à date déterminée, toute demande volontaire de modification ou d’annulation du billet ou de la réservation relève des conditions de l’établissement ou de la billetterie indiquées avant l’achat. Une fois le mandat exécuté par Magister Mida LLC, les frais « Service de Conciergerie & Transaction Fees » rémunèrent le service de conciergerie accompli et ne sont pas remboursables en cas de désistement volontaire, non-présentation (no-show) ou refus d’admission imputable au client, sauf annulation non reprogrammée de l’événement et sous réserve des droits légaux du consommateur.`,
        ],
      },
      {
        id: 'refund-request-procedure',
        heading: '4. Modalités de demande et délais de remboursement',
        paragraphs: [
          `Toute demande de remboursement s’effectue par e-mail à ${LEGAL_CONCIERGE_EMAIL} ou via WhatsApp au ${LEGAL_WHATSAPP_PHONE} en précisant la référence du mandat ; les remboursements validés sont crédités sous 5 à 10 jours ouvrés.`,
        ],
      },
    ],
  },

  de: {
    eyebrow: 'RECHTLICHE DOKUMENTATION · MAGISTER MIDA LLC',
    updatedLabel: 'Stand: 4. Dezember 2026',
    brandOwnershipNotice: `Die Marke Nightlife Milan (nightlifemilan.com) ist Eigentum der Magister Mida LLC, EIN ${LEGAL_EIN_CODE}, mit Sitz in ${LEGAL_ADDRESS_FULL}. Concierge-Service und Buchungsunterstützung.`,
    corporateBlockTitle: 'Unternehmensangaben und Kontakt',
    entityLabel: 'Markeninhaberin und Betreibergesellschaft',
    entityTypeLabel: 'Gesellschaft mit beschränkter Haftung (USA)',
    einLabel: 'US-Bundesarbeitgebernummer (EIN)',
    officeLabel: 'Geschäfts- und Zustellanschrift',
    contactLabel: 'Offizieller Concierge-Kontakt',
    crossLinksLabel: 'Weitere Rechtstexte',
    navLabels: {
      terms: 'Allgemeine Geschäftsbedingungen',
      privacy: 'Datenschutzerklärung',
      cookies: 'Cookie-Richtlinie',
      refund: 'Erstattungsrichtlinie',
    },
    metaDescriptions: {
      terms: `Allgemeine Geschäftsbedingungen von Nightlife Milan (Magister Mida LLC, EIN ${LEGAL_EIN_CODE}): Concierge-Service und Kaufauftrag im Namen und auf Rechnung des Kunden.`,
      privacy: `Datenschutzerklärung von Nightlife Milan. Verantwortlicher: Magister Mida LLC, ${LEGAL_ADDRESS_FULL}.`,
      cookies: `Cookie-Richtlinie von Nightlife Milan. Verantwortlicher: Magister Mida LLC, ${LEGAL_ADDRESS_FULL}.`,
      refund: `Erstattungsrichtlinie für von Magister Mida LLC (Nightlife Milan) betreute Aufträge.`,
    },
    termsSections: [
      {
        id: 'scope-and-age',
        heading: '1. Geltungsbereich und Altersvoraussetzungen',
        paragraphs: [
          `Diese Allgemeinen Geschäftsbedingungen regeln die Nutzung von nightlifemilan.com sowie die Erteilung von Concierge- und Buchungsaufträgen an die Magister Mida LLC (EIN ${LEGAL_EIN_CODE}, ${LEGAL_ADDRESS_FULL}).`,
          `Die Auftragserteilung und der Zutritt zu Abendveranstaltungen in Italien sind ausschließlich volljährigen Personen ab 18 Jahren vorbehalten (bzw. ab 21 Jahren oder gemäß den vor Zahlung ausgewiesenen Altersvorgaben des jeweiligen Lokals).`,
        ],
      },
      {
        id: 'service-nature-mandate',
        heading: '2. Art der Dienstleistung und Kaufauftrag',
        paragraphs: [
          `2.1 Nightlife Milan ist die Marke, unter der die Magister Mida LLC, eine Gesellschaft mit beschränkter Haftung (USA), einen Concierge-Service und Unterstützung bei Reservierungen anbietet. Magister Mida LLC veranstaltet keine Events und betreibt keine Lokale.`,
          `2.2 Mit dem Erwerb einer Leistung auf der Website (Eintritt, Aperitivo, Dinner oder Tisch) beauftragt und bevollmächtigt der Kunde Nightlife Milan (Marke der Magister Mida LLC), das Ticket oder die Reservierung in seinem Namen und für seine Rechnung bei der offiziellen Vorverkaufsstelle oder über den autorisierten Buchungskanal des gewählten Lokals zu erwerben bzw. vorzunehmen.`,
          `2.3 Der Vertrag über Eintritt, Getränke, Dinner, Tisch und Veranstaltung kommt unmittelbar zwischen dem Kunden und dem Lokal oder Veranstalter zustande. Der Vertrag mit der Magister Mida LLC betrifft ausschließlich den Concierge-Service, für den die Gesellschaft verantwortlich bleibt.`,
          `2.4 Vor der Zahlung werden getrennt ausgewiesen: (a) der Preis des Lokals oder der Vorverkaufsstelle einschließlich etwaiger eigener Gebühren; (b) die Vergütung für den Concierge-Service („Concierge-Service & Transaction Fees“); (c) der Gesamtbetrag. Der Betrag gemäß Buchstabe (a) wird zur Ausführung des Kaufs für Rechnung des Kunden entgegengenommen und ohne Aufschlag an das Lokal oder die Vorverkaufsstelle weitergeleitet.`,
          `2.5 Der Kunde erhält: (a) das Ticket oder die Bestätigung samt Quittung, Steuerbeleg oder Rechnung, sofern vorgesehen, ausgestellt vom Lokal, Veranstalter oder der Vorverkaufsstelle für deren Leistung; (b) gesondert die Rechnung der Magister Mida LLC ausschließlich für den Concierge-Service.`,
          `2.6 Sieht das Lokal kein Ticket vor, besteht die Leistung in der Reservierung. Der Kunde erhält die Bestätigung sowie die Rechnung über den Concierge-Service; Speisen und Getränke werden vor Ort im Lokal bezahlt, sofern vor dem Kauf nichts anderes angegeben ist.`,
          `2.7 Zwingende gesetzliche Verbraucherrechte bleiben unberührt.`,
        ],
      },
      {
        id: 'mandate-execution-payments',
        heading: '3. Auftragserteilung, Preistransparenz und Zahlung',
        paragraphs: [
          `Die Auftragserteilung im Checkout setzt das aktive Setzen eines nicht vorausgewählten Pflichtkästchens vor der Zahlung voraus. Datum, Uhrzeit und Version der akzeptierten Bedingungen werden gespeichert.`,
          `Alle Beträge lauten auf Euro (EUR) und können verschlüsselt auch in der gewählten Fremdwährung zum vor Abschluss angezeigten Wechselkurs beglichen werden.`,
        ],
      },
      {
        id: 'venue-rules-admission',
        heading: '4. Hausrecht des Lokals, Einlasskriterien und Verhalten',
        paragraphs: [
          `Einlass und Veranstaltungsbesuch unterliegen den Bedingungen und dem Hausrecht des jeweiligen Lokals bzw. Veranstalters, einschließlich gültigem Original-Lichtbildausweis, Mindestalter, Dresscode und Sicherheitsvorschriften.`,
          `Das Sicherheitspersonal des Lokals ist berechtigt, Gästen bei Nichterfüllung dieser Vorgaben den Zutritt zu verweigern.`,
        ],
      },
      {
        id: 'cancellations-refunds-reference',
        heading: '5. Stornierungen, Nichtverfügbarkeit und Erstattungsrichtlinie',
        paragraphs: [
          `Sollte das gewählte Kontingent bei Auftragsausführung im Lokal oder an der offiziellen Kasse nicht mehr verfügbar sein, erstattet Magister Mida LLC 100 % des gezahlten Gesamtbetrags einschließlich der Gebühr „Concierge-Service & Transaction Fees“ auf das ursprüngliche Zahlungsmittel zurück.`,
          `Im Übrigen gilt die Erstattungsrichtlinie als integraler Bestandteil dieser Bedingungen.`,
        ],
      },
      {
        id: 'image-license',
        heading: '6. Geistiges Eigentum und Bildnutzungslizenzen',
        paragraphs: [
          `Texte, Software, die Marke Nightlife Milan und sämtliche auf nightlifemilan.com veröffentlichten Fotografien stehen im Eigentum oder unter Lizenz der Magister Mida LLC und dürfen ohne vorherige schriftliche Genehmigung über ${LEGAL_CONCIERGE_EMAIL} nicht gewerblich genutzt werden.`,
        ],
      },
      {
        id: 'governing-law-consumers',
        heading: '7. Anwendbares Recht und Verbraucherschutz',
        paragraphs: [
          `Für Rückfragen oder Beschwerden zum Concierge-Service stehen ${LEGAL_CONCIERGE_EMAIL} und WhatsApp ${LEGAL_WHATSAPP_PHONE} zur Verfügung.`,
          BOOKING_FEE_35.de.l,
        ],
      },
    ],
    privacySections: [
      {
        id: 'privacy-controller',
        heading: '1. Verantwortlicher für die Datenverarbeitung',
        paragraphs: [
          `Verantwortlicher für die Datenverarbeitung ist die Magister Mida LLC, 447 Broadway, 2nd Floor #2242, New York, NY 10013, USA, Inhaberin der Marke Nightlife Milan. Kontakt: concierge@nightlifemilan.com.`,
        ],
      },
      {
        id: 'privacy-data-purposes',
        heading: '2. Verarbeitete Daten und Rechtsgrundlagen',
        paragraphs: [
          `Zur Durchführung des Concierge- und Buchungsauftrags verarbeiten wir Vor- und Nachname, Alter, Wohnsitzland, E-Mail-Adresse, Telefon-/WhatsApp-Nummer, gesprochene Sprachen, optionale Ernährungshinweise sowie Auftragsreferenzen gemäß Art. 6 Abs. 1 lit. b, c und f DSGVO.`,
        ],
      },
      {
        id: 'privacy-recipients-venues',
        heading: '3. Datenweitergabe an Lokale und technische Dienstleister',
        paragraphs: [
          `Zur Ausführung des Auftrags werden die erforderlichen Daten an das vom Kunden gewählte Lokal, den Veranstalter oder die Vorverkaufsstelle übermittelt, die diese gemäß ihren eigenen Datenschutzhinweisen verarbeiten.`,
          `Elektronische Zahlungen erfolgen über PCI-DSS-Level-1-zertifizierte Zahlungsdienstleister ohne Speicherung vollständiger Kartendaten auf unseren Servern und ohne Datenverkauf an Dritte.`,
        ],
      },
      {
        id: 'privacy-retention-rights',
        heading: '4. Speicherdauer, Drittlandübermittlung und Betroffenenrechte',
        paragraphs: [
          `Auftragsdaten werden für die Dauer der Vertragsabwicklung und gesetzlicher Aufbewahrungspflichten gespeichert; Übermittlungen in die USA stützen sich auf geeignete Garantien nach Kapitel V DSGVO. Betroffene können ihre Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch jederzeit unter ${LEGAL_CONCIERGE_EMAIL} geltend machen.`,
        ],
      },
    ],
    cookiesSections: [
      {
        id: 'cookies-controller',
        heading: '1. Verantwortlicher und Geltungsbereich',
        paragraphs: [
          `Verantwortlicher für die Datenverarbeitung ist die Magister Mida LLC, 447 Broadway, 2nd Floor #2242, New York, NY 10013, USA, Inhaberin der Marke Nightlife Milan. Kontakt: concierge@nightlifemilan.com.`,
          `Zur Ausführung des Auftrags werden die erforderlichen Daten an das vom Kunden gewählte Lokal, den Veranstalter oder die Vorverkaufsstelle übermittelt, die diese gemäß ihren eigenen Datenschutzhinweisen verarbeiten.`,
        ],
      },
      {
        id: 'cookies-technical',
        heading: '2. Technisch notwendige Cookies ohne Werbe-Tracking',
        paragraphs: [
          `nightlifemilan.com setzt ausschließlich technisch erforderliche Cookies und lokalen Speicher für Sprach- und Währungsauswahl, Warenkorb, Kundenbereich und Zahlungssicherheit ein; Drittanbieter-Werbetracker kommen nicht zum Einsatz.`,
        ],
      },
      {
        id: 'cookies-management',
        heading: '3. Aggregierte Reichweitenmessung und Browsereinstellungen',
        paragraphs: [
          `Nutzungsstatistiken werden ausschließlich aggregiert erhoben. Cookies können jederzeit über die Einstellungen Ihres Browsers gelöscht oder blockiert werden.`,
        ],
      },
    ],
    refundSections: [
      {
        id: 'refund-scope-mandate',
        heading: '1. Geltungsbereich und von Magister Mida LLC betreute Aufträge',
        paragraphs: [
          `Diese Erstattungsrichtlinie gilt für sämtliche von Magister Mida LLC über nightlifemilan.com betreuten Aufträge.`,
          `Für das Ticket oder die Reservierung gelten die vor dem Kauf angezeigten Bedingungen des Lokals oder der Vorverkaufsstelle. Die Erstattung der Gebühr „Concierge-Service & Transaction Fees“ wird in diesen Bedingungen gesondert geregelt. Wird die Veranstaltung vom Lokal abgesagt und nicht neu angesetzt, bleibt es bei der bereits vorgesehenen vollständigen Rückerstattung einschließlich der Gebühr „Concierge-Service & Transaction Fees“. Gesetzliche Verbraucherrechte bleiben unberührt.`,
        ],
      },
      {
        id: 'refund-cancellation-unavailability',
        heading: '2. Veranstaltungsabsage durch das Lokal oder anfängliche Nichtverfügbarkeit',
        paragraphs: [
          `Wird die Veranstaltung vom Lokal oder Veranstalter ersatzlos abgesagt oder ist das gewünschte Paket bei Auftragsausführung ausgebucht, erhält der Kunde eine vollständige Rückerstattung von 100 % einschließlich der Gebühr „Concierge-Service & Transaction Fees“ auf das ursprüngliche Zahlungsmittel.`,
        ],
      },
      {
        id: 'refund-withdrawal-venue-rules',
        heading: '3. Kundenstornierung, Nichterscheinen (No-Show) und Gebühr „Concierge-Service & Transaction Fees“',
        paragraphs: [
          `Gemäß Art. 16 lit. l der Richtlinie 2011/83/EU für termingebundene Freizeitdienstleistungen richten sich freiwillige Umbuchungen oder Stornierungen des Tickets bzw. der Reservierung nach den vor dem Kauf angezeigten Bedingungen des Lokals oder der Vorverkaufsstelle. Nach Ausführung des Auftrags durch Magister Mida LLC vergütet die Gebühr „Concierge-Service & Transaction Fees“ die erbrachte Concierge-Leistung und ist bei freiwilligem Rücktritt, Nichterscheinen oder berechtigter Einlassverweigerung nicht erstattungsfähig, außer bei ersatzloser Veranstaltungsabsage durch das Lokal und unbeschadet zwingender Verbraucherrechte.`,
        ],
      },
      {
        id: 'refund-request-procedure',
        heading: '4. Einreichung von Erstattungsanfragen',
        paragraphs: [
          `Erstattungsanfragen richten Sie bitte unter Angabe des Auftragscodes an ${LEGAL_CONCIERGE_EMAIL} oder per WhatsApp an ${LEGAL_WHATSAPP_PHONE}; genehmigte Rückzahlungen erfolgen innerhalb von 5–10 Werktagen.`,
        ],
      },
    ],
  },

  pt: {
    eyebrow: 'DOCUMENTAÇÃO LEGAL · MAGISTER MIDA LLC',
    updatedLabel: 'Última atualização: 4 de dezembro de 2026',
    brandOwnershipNotice: `A marca Nightlife Milan (nightlifemilan.com) é propriedade da Magister Mida LLC, EIN ${LEGAL_EIN_CODE}, com sede em ${LEGAL_ADDRESS_FULL}. Serviço de concierge e assistência à reserva.`,
    corporateBlockTitle: 'Identificação societária e contactos',
    entityLabel: 'Sociedade titular da marca',
    entityTypeLabel: 'Sociedade de responsabilidade limitada (EUA)',
    einLabel: 'Número de identificação fiscal federal dos EUA (EIN)',
    officeLabel: 'Morada legal e administrativa',
    contactLabel: 'Contacto oficial de Concierge',
    crossLinksLabel: 'Documentos legais relacionados',
    navLabels: {
      terms: 'Termos e Condições',
      privacy: 'Política de Privacidade',
      cookies: 'Política de Cookies',
      refund: 'Política de Reembolso',
    },
    metaDescriptions: {
      terms: `Termos e Condições da Nightlife Milan (Magister Mida LLC, EIN ${LEGAL_EIN_CODE}): serviço de concierge e mandato de compra em nome e por conta do cliente.`,
      privacy: `Política de Privacidade da Nightlife Milan. Responsável pelo tratamento: Magister Mida LLC, ${LEGAL_ADDRESS_FULL}.`,
      cookies: `Política de Cookies da Nightlife Milan. Responsável pelo tratamento: Magister Mida LLC, ${LEGAL_ADDRESS_FULL}.`,
      refund: `Política de Reembolso aplicável aos mandatos geridos pela Magister Mida LLC (Nightlife Milan).`,
    },
    termsSections: [
      {
        id: 'scope-and-age',
        heading: '1. Âmbito de aplicação e requisitos de idade',
        paragraphs: [
          `Os presentes Termos e Condições regulam a utilização de nightlifemilan.com e a atribuição de mandatos de concierge e assistência à reserva à Magister Mida LLC (EIN ${LEGAL_EIN_CODE}, ${LEGAL_ADDRESS_FULL}).`,
          `O pedido no site e a entrada em eventos noturnos em Itália destinam-se exclusivamente a maiores de 18 anos (ou 21+ e faixas etárias específicas quando indicadas pelo espaço antes do pagamento).`,
        ],
      },
      {
        id: 'service-nature-mandate',
        heading: '2. Natureza do serviço e mandato de compra',
        paragraphs: [
          `2.1 Nightlife Milan é a marca sob a qual a Magister Mida LLC, sociedade de responsabilidade limitada (USA), presta um serviço de concierge e assistência à reserva. A Magister Mida LLC não organiza os eventos nem explora os estabelecimentos.`,
          `2.2 Com a aquisição de um serviço no site (acesso, aperitivo, jantar ou mesa), o cliente mandata a Nightlife Milan (marca da Magister Mida LLC) para adquirir o bilhete ou efetuar a reserva em seu nome e por sua conta, junto da bilheteira oficial ou do canal de reserva autorizado do estabelecimento selecionado.`,
          `2.3 O contrato relativo à entrada, consumos, jantar, mesa e evento celebra-se entre o cliente e o estabelecimento ou organizador. O contrato com a Magister Mida LLC respeita ao serviço de concierge, pelo qual a sociedade permanece responsável.`,
          `2.4 Antes do pagamento são indicados separadamente: (a) o preço do estabelecimento ou da bilheteira, incluindo eventuais comissões próprias; (b) a remuneração do serviço de concierge («Serviço de Concierge e Transaction Fees»); (c) o total. O montante da alínea (a) é recebido para executar a compra por conta do cliente e destina-se ao estabelecimento ou à bilheteira, sem margem adicional.`,
          `2.5 O cliente recebe: (a) o bilhete ou a confirmação, com o recibo, documento fiscal ou fatura, quando aplicável, emitidos pelo estabelecimento, organizador ou bilheteira pela respetiva prestação; (b) separadamente, a fatura da Magister Mida LLC apenas pelo serviço de concierge.`,
          `2.6 Se o estabelecimento não previr bilhete, o serviço consiste na reserva. O cliente recebe a confirmação e a fatura do serviço de concierge; os consumos são pagos no estabelecimento, salvo indicação diversa antes da compra.`,
          `2.7 Ficam salvaguardados os direitos imperativos do consumidor.`,
        ],
      },
      {
        id: 'mandate-execution-payments',
        heading: '3. Conferência do mandato, transparência de valores e pagamento',
        paragraphs: [
          `A validação do mandato no checkout requer a seleção expressa de uma caixa obrigatória não pré-selecionada antes do pagamento, ficando registadas a data, a hora e a versão dos Termos aceites.`,
          `Todos os valores são expressos em euros (EUR), podendo ser liquidados na moeda escolhida pelo cliente à taxa apresentada antes da confirmação.`,
        ],
      },
      {
        id: 'venue-rules-admission',
        heading: '4. Regras de admissão do estabelecimento e conduta',
        paragraphs: [
          `O acesso ao espaço e a participação no evento regem-se pelas normas internas do estabelecimento ou organizador, incluindo apresentação de documento de identificação original válido, idade mínima, dress code e regras de segurança.`,
          `A equipa de segurança do local reserva-se o direito de recusar a entrada em caso de incumprimento dos requisitos informados.`,
        ],
      },
      {
        id: 'cancellations-refunds-reference',
        heading: '5. Cancelamentos, indisponibilidade e Política de Reembolso',
        paragraphs: [
          `Caso a opção solicitada já não esteja disponível junto do estabelecimento ou bilheteira oficial no momento da execução do mandato, a Magister Mida LLC procede ao reembolso integral de 100%, incluindo a taxa «Serviço de Concierge e Transaction Fees», no mesmo método de pagamento.`,
          `Nos restantes casos aplica-se a Política de Reembolso parte integrante destes Termos.`,
        ],
      },
      {
        id: 'image-license',
        heading: '6. Propriedade intelectual e licença de imagens',
        paragraphs: [
          `Os textos, o software, a marca Nightlife Milan e as fotografias publicadas em nightlifemilan.com são titularidade ou objeto de licença da Magister Mida LLC, sendo vedada a reprodução comercial sem autorização escrita através de ${LEGAL_CONCIERGE_EMAIL}.`,
        ],
      },
      {
        id: 'governing-law-consumers',
        heading: '7. Lei aplicável e proteção do consumidor',
        paragraphs: [
          `Para qualquer questão sobre o serviço de concierge, contacte ${LEGAL_CONCIERGE_EMAIL} ou o WhatsApp ${LEGAL_WHATSAPP_PHONE}.`,
          BOOKING_FEE_35.pt.l,
        ],
      },
    ],
    privacySections: [
      {
        id: 'privacy-controller',
        heading: '1. Responsável pelo tratamento',
        paragraphs: [
          `O responsável pelo tratamento é a Magister Mida LLC, 447 Broadway, 2nd Floor #2242, New York, NY 10013, USA, proprietária da marca Nightlife Milan. Contacto: concierge@nightlifemilan.com.`,
        ],
      },
      {
        id: 'privacy-data-purposes',
        heading: '2. Dados pessoais tratados e fundamentos jurídicos',
        paragraphs: [
          `Tratamos os dados necessários à execução do mandato de concierge (nome completo, idade, país, e-mail, telefone/WhatsApp, idiomas falados, notas alimentares opcionais e código do mandato) nos termos do art. 6.º, n.º 1, alíneas b), c) e f) do RGPD.`,
        ],
      },
      {
        id: 'privacy-recipients-venues',
        heading: '3. Comunicação de dados aos estabelecimentos e subcontratantes técnicos',
        paragraphs: [
          `Para executar o mandato, os dados necessários são comunicados ao estabelecimento, ao organizador ou à bilheteira escolhidos pelo cliente, que os tratam segundo as suas próprias políticas de privacidade.`,
          `Os pagamentos eletrónicos são processados por operadores certificados PCI-DSS Nível 1 sem armazenamento de números completos de cartão nem venda de dados pessoais.`,
        ],
      },
      {
        id: 'privacy-retention-rights',
        heading: '4. Conservação, transferências e direitos dos titulares',
        paragraphs: [
          `Os dados são conservados pelo período necessário ao serviço e às obrigações legais, com garantias adequadas ao abrigo do Capítulo V do RGPD para transferências para os EUA. Pode exercer os seus direitos escrevendo para ${LEGAL_CONCIERGE_EMAIL}.`,
        ],
      },
    ],
    cookiesSections: [
      {
        id: 'cookies-controller',
        heading: '1. Responsável pelo tratamento e âmbito',
        paragraphs: [
          `O responsável pelo tratamento é a Magister Mida LLC, 447 Broadway, 2nd Floor #2242, New York, NY 10013, USA, proprietária da marca Nightlife Milan. Contacto: concierge@nightlifemilan.com.`,
          `Para executar o mandato, os dados necessários são comunicados ao estabelecimento, ao organizador ou à bilheteira escolhidos pelo cliente, que os tratam segundo as suas próprias políticas de privacidade.`,
        ],
      },
      {
        id: 'cookies-technical',
        heading: '2. Cookies técnicos estritamente necessários',
        paragraphs: [
          `O site nightlifemilan.com utiliza apenas cookies técnicos e armazenamento local indispensáveis ao idioma, moeda, carrinho, Área Reservada e segurança antifraude, sem píxeis publicitários de terceiros.`,
        ],
      },
      {
        id: 'cookies-management',
        heading: '3. Medição agregada e gestão no navegador',
        paragraphs: [
          `As métricas de tráfego são recolhidas de forma agregada. O utilizador pode apagar ou bloquear cookies nas definições do navegador a qualquer momento.`,
        ],
      },
    ],
    refundSections: [
      {
        id: 'refund-scope-mandate',
        heading: '1. Âmbito e mandatos geridos pela Magister Mida LLC',
        paragraphs: [
          `A presente Política de Reembolso aplica-se aos mandatos geridos pela Magister Mida LLC através de nightlifemilan.com.`,
          `Ao bilhete ou à reserva aplicam-se as condições do estabelecimento ou da bilheteira apresentadas antes da compra. O reembolso da taxa «Serviço de Concierge e Transaction Fees» é regulado separadamente pelos presentes Termos. Se o evento for cancelado pelo estabelecimento e não for reagendado, mantém-se o reembolso integral já previsto, incluindo a taxa «Serviço de Concierge e Transaction Fees». Ficam salvaguardados os direitos legais do consumidor.`,
        ],
      },
      {
        id: 'refund-cancellation-unavailability',
        heading: '2. Cancelamento do evento pelo estabelecimento ou indisponibilidade inicial',
        paragraphs: [
          `Se o evento for cancelado pelo estabelecimento sem reagendamento, ou em caso de indisponibilidade aquando da execução do mandato, o cliente recebe o reembolso integral de 100%, incluindo a taxa «Serviço de Concierge e Transaction Fees», no método de pagamento original.`,
        ],
      },
      {
        id: 'refund-withdrawal-venue-rules',
        heading: '3. Desistência do cliente, não comparência e taxa «Serviço de Concierge e Transaction Fees»',
        paragraphs: [
          `Nos termos do art. 16.º, alínea l), da Diretiva 2011/83/UE relativa a serviços de lazer com data específica, alterações ou cancelamentos voluntários regem-se pelas condições do estabelecimento ou bilheteira indicadas antes da compra. Executado o mandato pela Magister Mida LLC, a taxa «Serviço de Concierge e Transaction Fees» remunera o serviço de concierge prestado e não é reembolsável em caso de desistência voluntária, não comparência (no-show) ou recusa de entrada imputável ao cliente, salvo cancelamento não reagendado do evento e sem prejuízo dos direitos legais do consumidor.`,
        ],
      },
      {
        id: 'refund-request-procedure',
        heading: '4. Pedidos de reembolso e prazos',
        paragraphs: [
          `Os pedidos devem ser enviados para ${LEGAL_CONCIERGE_EMAIL} ou WhatsApp ${LEGAL_WHATSAPP_PHONE} indicando o código do mandato; os reembolsos aprovados são processados em 5 a 10 dias úteis.`,
        ],
      },
    ],
  },

  nl: {
    eyebrow: 'JURIDISCHE DOCUMENTATIE · MAGISTER MIDA LLC',
    updatedLabel: 'Laatst bijgewerkt: 4 december 2026',
    brandOwnershipNotice: `Het merk Nightlife Milan (nightlifemilan.com) is eigendom van Magister Mida LLC, EIN ${LEGAL_EIN_CODE}, gevestigd te ${LEGAL_ADDRESS_FULL}. Conciërgeservice en ondersteuning bij reserveringen.`,
    corporateBlockTitle: 'Bedrijfsgegevens en contact',
    entityLabel: 'Merkhouder en uitvoerende vennootschap',
    entityTypeLabel: 'Vennootschap met beperkte aansprakelijkheid (USA)',
    einLabel: 'Amerikaans federaal fiscaal nummer (EIN)',
    officeLabel: 'Juridisch en administratief adres',
    contactLabel: 'Officieel Concierge-contact',
    crossLinksLabel: 'Gerelateerde juridische documenten',
    navLabels: {
      terms: 'Algemene Voorwaarden',
      privacy: 'Privacybeleid',
      cookies: 'Cookiebeleid',
      refund: 'Restitutiebeleid',
    },
    metaDescriptions: {
      terms: `Algemene Voorwaarden van Nightlife Milan (Magister Mida LLC, EIN ${LEGAL_EIN_CODE}): conciërgeservice en lastgeving tot aankoop op naam en voor rekening van de klant.`,
      privacy: `Privacybeleid van Nightlife Milan. Verwerkingsverantwoordelijke: Magister Mida LLC, ${LEGAL_ADDRESS_FULL}.`,
      cookies: `Cookiebeleid van Nightlife Milan. Verwerkingsverantwoordelijke: Magister Mida LLC, ${LEGAL_ADDRESS_FULL}.`,
      refund: `Restitutiebeleid voor opdrachten beheerd door Magister Mida LLC (Nightlife Milan).`,
    },
    termsSections: [
      {
        id: 'scope-and-age',
        heading: '1. Toepassingsgebied en leeftijdsvereisten',
        paragraphs: [
          `Deze Algemene Voorwaarden zijn van toepassing op het gebruik van nightlifemilan.com en het verstrekken van conciërge- en reserveringsopdrachten aan Magister Mida LLC (EIN ${LEGAL_EIN_CODE}, ${LEGAL_ADDRESS_FULL}).`,
          `Het verstrekken van een opdracht op de website en de toegang tot uitgaansgelegenheden in Italië zijn uitsluitend voorbehouden aan meerderjarigen vanaf 18 jaar (of 21+ en specifieke leeftijdscategorieën indien vooraf door de locatie vermeld).`,
        ],
      },
      {
        id: 'service-nature-mandate',
        heading: '2. Aard van de dienst en aankoopopdracht (lastgeving)',
        paragraphs: [
          `2.1 Nightlife Milan is het merk waaronder Magister Mida LLC, een vennootschap met beperkte aansprakelijkheid (USA), een conciërgeservice en ondersteuning bij reserveringen aanbiedt. Magister Mida LLC organiseert geen evenementen en exploiteert geen locaties.`,
          `2.2 Door een dienst op de website af te nemen (toegang, aperitivo, diner of tafel) geeft de klant opdracht en volmacht aan Nightlife Milan (merk van Magister Mida LLC) om op zijn naam en voor zijn rekening het ticket te kopen of de reservering te plaatsen bij het officiële ticketkantoor of het geautoriseerde reserveringskanaal van de gekozen locatie.`,
          `2.3 De overeenkomst met betrekking tot toegang, consumpties, diner, tafel en evenement komt rechtstreeks tot stand tussen de klant en de locatie of organisator. De overeenkomst met Magister Mida LLC betreft uitsluitend de conciërgeservice, waarvoor de vennootschap verantwoordelijk blijft.`,
          `2.4 Vóór betaling worden afzonderlijk vermeld: (a) de prijs van de locatie of het ticketkantoor, inclusief eventuele eigen kosten; (b) de vergoeding voor de conciërgeservice (“Conciërgeservice & Transaction Fees”); (c) het totaalbedrag. Het bedrag onder (a) wordt ontvangen om de aankoop voor rekening van de klant uit te voeren en is zonder opslag bestemd voor de locatie of het ticketkantoor.`,
          `2.5 De klant ontvangt: (a) het ticket of de bevestiging, met het betalingsbewijs, fiscaal document of de factuur, indien van toepassing, uitgereikt door de locatie, organisator of het ticketkantoor voor hun prestatie; (b) afzonderlijk de factuur van Magister Mida LLC uitsluitend voor de conciërgeservice.`,
          `2.6 Indien de locatie geen ticket uitgeeft, bestaat de dienst uit de reservering. De klant ontvangt de bevestiging en de factuur voor de conciërgeservice; consumpties worden ter plaatse aan de locatie voldaan, tenzij vóór aankoop anders is aangegeven.`,
          `2.7 Dwingendrechtelijke consumentenrechten blijven onverlet.`,
        ],
      },
      {
        id: 'mandate-execution-payments',
        heading: '3. Opdrachtverstrekking, prijsspecificatie en betaling',
        paragraphs: [
          `Het verstrekken van een opdracht in de checkout vereist het actief aanvinken van een niet-vooraf aangevinkt verplicht selectievakje vóór betaling. Datum, tijdstip en versie van de geaccepteerde Voorwaarden worden vastgelegd.`,
          `Alle bedragen luiden in euro (EUR) en kunnen versleuteld worden voldaan in de gekozen valuta tegen de vooraf getoonde wisselkoers.`,
        ],
      },
      {
        id: 'venue-rules-admission',
        heading: '4. Huisregels van de locatie en toegangsbeleid',
        paragraphs: [
          `Toegang tot de locatie valt onder het huisreglement van de locatie of organisator, waaronder controle van een geldig origineel identiteitsbewijs, minimumleeftijd, dresscode en veiligheidsvoorschriften.`,
          `Het beveiligingspersoneel van de locatie behoudt het recht om toegang te weigeren bij niet-naleving van deze voorwaarden.`,
        ],
      },
      {
        id: 'cancellations-refunds-reference',
        heading: '5. Annuleringen, onbeschikbaarheid en Restitutiebeleid',
        paragraphs: [
          `Indien het gekozen arrangement bij uitvoering van de opdracht niet langer beschikbaar blijkt bij de locatie of het officiële ticketkantoor, betaalt Magister Mida LLC 100% van het betaalde bedrag, inclusief de fee “Conciërgeservice & Transaction Fees”, terug via dezelfde betaalmethode.`,
          `Voor overige situaties geldt het Restitutiebeleid dat integraal deel uitmaakt van deze Voorwaarden.`,
        ],
      },
      {
        id: 'image-license',
        heading: '6. Intellectuele eigendom en beeldlicenties',
        paragraphs: [
          `Teksten, software, het merk Nightlife Milan en foto’s op nightlifemilan.com zijn eigendom van of in licentie gegeven aan Magister Mida LLC en mogen niet commercieel worden verveelvoudigd zonder schriftelijke toestemming via ${LEGAL_CONCIERGE_EMAIL}.`,
        ],
      },
      {
        id: 'governing-law-consumers',
        heading: '7. Toepasselijk recht en consumentenbescherming',
        paragraphs: [
          `Voor vragen of klachten over de conciërgeservice kunt u contact opnemen via ${LEGAL_CONCIERGE_EMAIL} of WhatsApp ${LEGAL_WHATSAPP_PHONE}.`,
          BOOKING_FEE_35.nl.l,
        ],
      },
    ],
    privacySections: [
      {
        id: 'privacy-controller',
        heading: '1. Verwerkingsverantwoordelijke',
        paragraphs: [
          `De verwerkingsverantwoordelijke is Magister Mida LLC, 447 Broadway, 2nd Floor #2242, New York, NY 10013, USA, eigenaar van het merk Nightlife Milan. Contact: concierge@nightlifemilan.com.`,
        ],
      },
      {
        id: 'privacy-data-purposes',
        heading: '2. Verwerkte persoonsgegevens en rechtsgrondslag',
        paragraphs: [
          `Wij verwerken de gegevens die nodig zijn voor het uitvoeren van de conciërge-opdracht (volledige naam, leeftijd, woonland, e-mailadres, telefoon-/WhatsApp-nummer, gesproken talen, optionele dieetwensen en opdrachtcode) op grond van art. 6 lid 1 sub b, c en f AVG.`,
        ],
      },
      {
        id: 'privacy-recipients-venues',
        heading: '3. Doorgifte aan locaties en technische dienstverleners',
        paragraphs: [
          `Om de opdracht uit te voeren worden de noodzakelijke gegevens verstrekt aan de door de klant gekozen locatie, organisator of het ticketkantoor, die deze verwerken volgens hun eigen privacyverklaringen.`,
          `Elektronische betalingen verlopen via PCI-DSS Level 1 gecertificeerde betaaldienstverleners zonder opslag van volledige kaartnummers en zonder verkoop van persoonsgegevens.`,
        ],
      },
      {
        id: 'privacy-retention-rights',
        heading: '4. Bewaartermijn, internationale doorgifte en rechten',
        paragraphs: [
          `Gegevens worden bewaard zolang nodig voor de uitvoering van de opdracht en wettelijke bewaarplichten, met passende waarborgen onder Hoofdstuk V AVG voor doorgiften naar de VS. U kunt uw AVG-rechten uitoefenen via ${LEGAL_CONCIERGE_EMAIL}.`,
        ],
      },
    ],
    cookiesSections: [
      {
        id: 'cookies-controller',
        heading: '1. Verwerkingsverantwoordelijke en reikwijdte',
        paragraphs: [
          `De verwerkingsverantwoordelijke is Magister Mida LLC, 447 Broadway, 2nd Floor #2242, New York, NY 10013, USA, eigenaar van het merk Nightlife Milan. Contact: concierge@nightlifemilan.com.`,
          `Om de opdracht uit te voeren worden de noodzakelijke gegevens verstrekt aan de door de klant gekozen locatie, organisator of het ticketkantoor, die deze verwerken volgens hun eigen privacyverklaringen.`,
        ],
      },
      {
        id: 'cookies-technical',
        heading: '2. Strikt noodzakelijke technische cookies',
        paragraphs: [
          `nightlifemilan.com gebruikt uitsluitend strikt noodzakelijke technische cookies en lokale opslag voor taal, valuta, winkelwagen, gereserveerde klantzone en fraudepreventie bij betalingen, zonder advertentietrackers van derden.`,
        ],
      },
      {
        id: 'cookies-management',
        heading: '3. Geaggregeerde statistieken en browserbeheer',
        paragraphs: [
          `Verkeersmetingen gebeuren geaggregeerd. U kunt cookies op elk moment wissen of blokkeren via uw browserinstellingen.`,
        ],
      },
    ],
    refundSections: [
      {
        id: 'refund-scope-mandate',
        heading: '1. Toepassingsgebied en opdrachten beheerd door Magister Mida LLC',
        paragraphs: [
          `Dit Restitutiebeleid is van toepassing op alle opdrachten beheerd door Magister Mida LLC via nightlifemilan.com.`,
          `Op het ticket of de reservering zijn de vóór aankoop getoonde voorwaarden van de locatie of het ticketkantoor van toepassing. De terugbetaling van de fee “Conciërgeservice & Transaction Fees” wordt afzonderlijk geregeld in deze Voorwaarden. Indien het evenement door de locatie wordt geannuleerd en niet wordt verplaatst, blijft de reeds voorziene volledige terugbetaling gelden, inclusief de fee “Conciërgeservice & Transaction Fees”. De wettelijke rechten van de consument blijven onverlet.`,
        ],
      },
      {
        id: 'refund-cancellation-unavailability',
        heading: '2. Annulering door de locatie of aanvankelijke onbeschikbaarheid',
        paragraphs: [
          `Wanneer het evenement door de locatie zonder nieuwe datum wordt geannuleerd, of bij onbeschikbaarheid tijdens de uitvoering van de opdracht, ontvangt de klant een volledige terugbetaling van 100%, inclusief de fee “Conciërgeservice & Transaction Fees”, via dezelfde betaalmethode.`,
        ],
      },
      {
        id: 'refund-withdrawal-venue-rules',
        heading: '3. Annulering door de klant, no-show en fee “Conciërgeservice & Transaction Fees”',
        paragraphs: [
          `Overeenkomstig art. 16 sub l van Richtlijn 2011/83/EU voor vrijetijdsdiensten op een specifieke datum gelden voor vrijwillige wijzigingen of annuleringen de vóór aankoop getoonde voorwaarden van de locatie of het ticketkantoor. Zodra Magister Mida LLC de opdracht heeft uitgevoerd, vormt de fee “Conciërgeservice & Transaction Fees” de vergoeding voor de geleverde conciërgeservice en wordt deze niet gerestitueerd bij vrijwillige annulering, no-show of toegangsweigering wegens het niet naleven van locatievoorwaarden, behoudens niet-verplaatste annulering van het evenement en onverminderd dwingendrechtelijke consumentenrechten.`,
        ],
      },
      {
        id: 'refund-request-procedure',
        heading: '4. Restitutieverzoeken indienen',
        paragraphs: [
          `Verzoeken kunnen onder vermelding van de opdrachtcode worden gericht aan ${LEGAL_CONCIERGE_EMAIL} of WhatsApp ${LEGAL_WHATSAPP_PHONE}; goedgekeurde terugbetalingen worden binnen 5–10 werkdagen verwerkt.`,
        ],
      },
    ],
  },
};
