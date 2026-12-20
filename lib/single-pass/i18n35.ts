import { DEFAULT_LOCALE, type LocaleCode } from '@/lib/i18n/localeRegistry';
import type { SinglePassPackageCategory, SinglePassVenueId } from './types';
import {
  SP_PACKS_33,
  localizeSinglePassSku,
  localizeVenueAgeBand,
} from './i18n35Packs';
import { getVoyaKidsPack } from '@/lib/capodanno/voyaKids35';

export { localizeSinglePassSku, localizeVenueAgeBand };

export type SinglePassCopyPack = {
  seoTitle: string;
  seoDescription: string;
  navShopLabel: string;
  navCartLabel: string;
  navAccountLabel: string;
  heroEyebrow: string;
  heroH1: string;
  heroSubtitle: string;
  trustOnlinePayment: string;
  trustEqualPrice: string;
  trustWhatsAppDate: string;
  trustConciergeHost: string;
  filterHeading: string;
  filterAllVenues: string;
  filterAllCategories: string;
  categoryLabels: Record<SinglePassPackageCategory, string>;
  basePriceLabel: string;
  feeLabel: string;
  feeCalculatedAtCheckoutNote: string;
  totalLabel: string;
  arrivalLabel: string;
  guestsLabel: string;
  addToCartCta: string;
  buyNowCta: string;
  addedFeedback: string;
  viewVenueDetails: string;
  howItWorksEyebrow: string;
  howItWorksHeading: string;
  howItWorksSteps: ReadonlyArray<{ title: string; body: string }>;
  drawerTitle: string;
  drawerEmptyTitle: string;
  drawerEmptyBody: string;
  drawerExploreCta: string;
  drawerSubtotalLabel: string;
  drawerCheckoutCta: string;
  drawerCartCta: string;
  drawerAccountCta: string;
  removeItemLabel: string;
  checkoutTitle: string;
  checkoutSubtitle: string;
  stepDetailsLabel: string;
  stepPaymentLabel: string;
  currencySelectorLabel: string;
  fxRateNotice: string;
  eurOriginalLabel: string;
  billingTotalLabel: string;
  chargedInCurrencyLabel: string;
  proceedToPaymentCta: string;
  paySafelyCta: string;
  paymentProcessingLabel: string;
  backToDetailsCta: string;
  formFullName: string;
  formAge: string;
  formCountry: string;
  formWhatsapp: string;
  formWhatsappHint: string;
  formEmail: string;
  formCreateAccountToggle: string;
  formPassword: string;
  formPasswordHint: string;
  formLanguages: string;
  formDietary: string;
  formTermsLabel: string;
  termsPolicyLabel: string;
  privacyPolicyLabel: string;
  refundPolicyLabel: string;
  formPayNowCta: string;
  pinetaUnder30Error: string;
  under18Error: string;
  justme21PlusError: string;
  bischeriAdvisory: string;
  accountTitle: string;
  accountSubtitle: string;
  tabLogin: string;
  tabRegister: string;
  tabOrderLookup: string;
  loginCta: string;
  registerCta: string;
  lookupCta: string;
  orderCodeLabel: string;
  orderIdLabel: string;
  logoutCta: string;
  passStatusPaid: string;
  passStatusPending: string;
  completePaymentCta: string;
  miniGroupHeading: string;
  miniGroupNoticeBody: string;
  miniGroupScheduledBody: string;
  miniGroupActiveBody: string;
  openMiniGroupCta: string;
  updateProfileCta: string;
  viewVoucherCta: string;
  thankYouEyebrow: string;
  thankYouHeading: string;
  thankYouSubtitle: string;
  customerContactsHeading: string;
  venueShortLabels: Partial<Record<SinglePassVenueId, string>>;
  embeddedBannerTitle: string;
  embeddedBannerBody: string;
  embeddedBannerCta: string;
};

const IT_PACK: SinglePassCopyPack = {
  seoTitle: 'Single Pass Capodanno Milano 2027 · Tavoli Condivisi Online',
  seoDescription:
    'Single Pass Capodanno Milano 2027 per chi festeggia da solo: 8 locali confermati per età, acquisto diretto sul sito con pagamento sicuro con carta, mini-gruppo WhatsApp dal 26/12.',
  navShopLabel: 'SINGLE PASS',
  navCartLabel: 'Carrello',
  navAccountLabel: 'Area Riservata',
  heroEyebrow: 'SERVIZIO CONCIERGE E PRENOTAZIONE · CAPODANNO 2027 PER CHI VIENE DA SOLO O IN PICCOLI GRUPPI',
  heroH1: 'Single Pass Capodanno Milano 2027: scegli il locale per età e prenota sul sito',
  heroSubtitle:
    'Vuoi festeggiare il 31 dicembre nei migliori club di Milano ma non hai una compagnia numerosa o vuoi unirti a un tavolo della tua stessa fascia d’età? Scegli tra Gate, Pineta, REPVBLIC, Just Me Torre Branca, Bobino Legends, Voya Rooftop, JustMe Garda e Bischeri Over 50, aggiungi il pacchetto al carrello e completa il pagamento direttamente su Nightlife Milan.',
  trustOnlinePayment:
    'Prezzi di listino del locale, pagamento sicuro con carta direttamente sul sito',
  trustEqualPrice: 'Prezzo identico uomo e donna: nessuna tariffa ridotta o incentivo per genere',
  trustWhatsAppDate: 'Mini-gruppo WhatsApp ufficiale attivo dal 26 dicembre 2026 in poi',
  trustConciergeHost: 'Ingresso coordinato insieme al nostro referente in Lista o Tavolo NIGHTLIFE MILAN',
  filterHeading: 'Filtra per fascia d’età, locale e formula confermata',
  filterAllVenues: 'Tutti i locali confermati',
  filterAllCategories: 'Tutti i pacchetti',
  categoryLabels: {
    'all-night-combo': 'Cena + Tavolo Tutta la Notte',
    'vip-table-share': 'Quota Tavolo VIP Condiviso',
    'vip-table-full': 'Tavolo VIP Intero Riservato',
    'gala-dinner': 'Gran Cenone Servito',
    'royal-buffet': 'Buffet Imperiale',
    'club-entry': 'Ingresso Club Ufficiale',
    'holiday-special': 'Menu Speciale Festivo',
  },
  basePriceLabel: 'Quota del locale (EUR)',
  feeLabel: 'Servizio di Conciergerie & Transaction Fees (20%) · consulenza concierge e pagamento elettronico',
  feeCalculatedAtCheckoutNote: 'Servizio di Conciergerie & Transaction Fees calcolato al checkout',
  totalLabel: 'Totale Finito',
  arrivalLabel: 'Orario ingresso consigliato',
  guestsLabel: 'Ospiti inclusi',
  addToCartCta: 'Aggiungi al Carrello',
  buyNowCta: 'Acquista Ora',
  addedFeedback: 'Aggiunto al carrello',
  viewVenueDetails: 'Scheda locale e dettagli',
  howItWorksEyebrow: 'COME FUNZIONA IL SINGLE PASS NIGHTLIFE MILAN',
  howItWorksHeading: 'Dall’acquisto online al brindisi di mezzanotte senza sentirti mai fuori posto',
  howItWorksSteps: [
    {
      title: '1. Scegli fascia d’età e pacchetto confermato',
      body: 'Ogni locale rispetta un target preciso: PERREO XL al Gate (18–26), Pineta Under 30 tassativo (18–29), REPVBLIC internazionale (22–40), Just Me Luxury (30–49), Voya Rooftop (25–50), JustMe Garda (21+) e Bischeri Navigli (Over 50).',
    },
    {
      title: '2. Paga sul sito in sicurezza nella tua valuta',
      body: 'I prezzi di listino in Euro possono essere pagati direttamente con carta, Apple Pay o Google Pay nella tua valuta locale al tasso di cambio ufficiale del checkout.',
    },
    {
      title: '3. Crea il tuo account e scarica il Pass',
      body: 'Completa la registrazione direttamente nel checkout o accedi alla tua Area Riservata per scaricare subito il codice ordine, il PIN d’ingresso e la ricevuta ufficiale.',
    },
    {
      title: '4. Mini-gruppo WhatsApp dal 26 dicembre 2026',
      body: 'Dal 26 dicembre in poi ti inseriamo nel mini-gruppo WhatsApp del tuo locale e della tua fascia d’età sul numero verificato nell’ordine per entrare insieme.',
    },
  ],
  drawerTitle: 'Il tuo Carrello',
  drawerEmptyTitle: 'Il carrello è vuoto',
  drawerEmptyBody: 'Aggiungi uno dei pacchetti con tariffa ufficiale confermata da qualsiasi scheda evento o dallo shop Single Pass.',
  drawerExploreCta: 'Esplora i pacchetti confermati',
  drawerSubtotalLabel: 'Quota del locale (EUR)',
  drawerCheckoutCta: 'Vai al Checkout',
  drawerCartCta: 'Rivedi Carrello',
  drawerAccountCta: 'Area Riservata',
  removeItemLabel: 'Rimuovi',
  checkoutTitle: 'Checkout Ufficiale · Nightlife Milan',
  checkoutSubtitle:
    'Completa registrazione e pagamento direttamente su nightlifemilan.com senza lasciare il sito. Telefono ed email sono obbligatori per il voucher e i mini-gruppi.',
  stepDetailsLabel: '1. Dati Cliente & Account',
  stepPaymentLabel: '2. Pagamento Crittografato sul Sito',
  currencySelectorLabel: 'Valuta di pagamento al checkout',
  fxRateNotice: 'Prezzo originale in Euro convertito in tempo reale al tasso ufficiale di riferimento',
  eurOriginalLabel: 'Equivalente listino originale (EUR)',
  billingTotalLabel: 'Totale addebitato',
  chargedInCurrencyLabel: 'Importo convertito addebitato',
  proceedToPaymentCta: 'Continua al Pagamento',
  paySafelyCta: 'Completa Ordine in Sicurezza',
  paymentProcessingLabel: 'Conferma pagamento in corso...',
  backToDetailsCta: 'Modifica dati ordine',
  formFullName: 'Nome e Cognome (come su documento)',
  formAge: 'Età al 31/12/2026',
  formCountry: 'Paese di residenza',
  formWhatsapp: 'Numero di Telefono / WhatsApp (es. +39 3...)',
  formWhatsappHint: 'Indispensabile per ricevere il pass, assistenza concierge 24/7 e accedere ai mini-gruppi dal 26/12.',
  formEmail: 'Indirizzo Email per voucher e codice PIN',
  formCreateAccountToggle: 'Crea ora un account per l’Area Riservata (consigliato)',
  formPassword: 'Password Area Riservata (minimo 8 caratteri)',
  formPasswordHint: 'Con la password potrai gestire i tuoi ordini e biglietti in qualsiasi momento dall’Area Riservata.',
  formLanguages: 'Lingue parlate',
  formDietary: 'Preferenze menù (Terra/Mare) o allergie alimentari',
  formTermsLabel:
    'Accetto Termini e Condizioni, Privacy Policy e Politica di Rimborso di nightlifemilan.com, confermo il Servizio di Conciergerie & Transaction Fees (20%) (consulenza concierge e pagamento elettronico) e i requisiti d’età del locale.',
  termsPolicyLabel: 'Termini e Condizioni',
  privacyPolicyLabel: 'Privacy Policy',
  refundPolicyLabel: 'Politica di Rimborso',
  formPayNowCta: 'Procedi al Pagamento sul Sito',
  pinetaUnder30Error:
    'Pineta Milano ammette tassativamente solo pubblico Under 30 (18–29 anni). Per la tua età ti consigliamo Just Me (30–49), REPVBLIC (22–40), Voya Rooftop oppure Bischeri Over 50.',
  under18Error: 'L’acquisto e l’ingresso agli eventi serali in Italia sono riservati ai maggiorenni (18+ anni compiuti).',
  justme21PlusError:
    'JustMe Milano applica selezione 21+ per questa serata speciale: possono prenotare e accedere solo ospiti di età pari o superiore a 21 anni.',
  bischeriAdvisory: 'Per la fascia dai 50 anni in su consigliamo in particolare la tavolata Over 50 di Bischeri Milano oppure Voya Rooftop.',
  accountTitle: 'Area Riservata Clienti · Nightlife Milan',
  accountSubtitle:
    'Registrati, accedi ai tuoi biglietti confermati, controlla gli importi in EUR e valuta pagata e verifica il tuo mini-gruppo WhatsApp.',
  tabLogin: 'Accedi',
  tabRegister: 'Registrati',
  tabOrderLookup: 'Cerca Ordine',
  loginCta: 'Entra nell’Area Riservata',
  registerCta: 'Completa Registrazione',
  lookupCta: 'Trova Ordine',
  orderCodeLabel: 'Codice Ordine (es. NLM-SP-...)',
  orderIdLabel: 'Codice Ordine',
  logoutCta: 'Esci',
  passStatusPaid: 'PAGATO · VOUCHER CONFERMATO',
  passStatusPending: 'IN ATTESA DI PAGAMENTO',
  completePaymentCta: 'Completa Pagamento Ora',
  miniGroupHeading: 'Mini-Gruppo WhatsApp Single Pass',
  miniGroupNoticeBody:
    'Se hai acquistato un Single Pass Capodanno, il mini-gruppo WhatsApp dedicato apre progressivamente dal 26 dicembre 2026 sul tuo numero di telefono salvato.',
  miniGroupScheduledBody:
    'Attivazione dal 26 dicembre 2026 in poi sul numero verificato sopra per il tuo locale e la tua fascia d’età.',
  miniGroupActiveBody:
    'Il tuo mini-gruppo WhatsApp ufficiale è attivo. Clicca per entrare e conoscere gli altri partecipanti.',
  openMiniGroupCta: 'Apri Mini-Gruppo WhatsApp',
  updateProfileCta: 'Aggiorna Contatti e Lingue',
  viewVoucherCta: 'Apri Voucher & Dettagli',
  thankYouEyebrow: 'ORDINE CONFERMATO · NIGHTLIFE MILAN',
  thankYouHeading: 'Grazie, il tuo ordine è confermato',
  thankYouSubtitle:
    'Abbiamo registrato il pagamento sul nostro sistema sicuro e inviato il riepilogo ufficiale alla tua email. Qui sotto trovi tutti i dettagli d’ingresso.',
  customerContactsHeading: 'Dati Cliente & Contatti Registrati',
  venueShortLabels: {
    gate: 'PERREO XL Gate (18–26)',
    pineta: 'Pineta Milano (18–29)',
    repvblic: 'REPVBLIC Milano (22–40)',
    justme: 'Just Me Milano (30–49)',
    bischeri: 'Bischeri Milano (50+)',
    bobino: 'Bobino Legends (Navigli)',
    voya: 'Voya Rooftop 20° Piano',
    'philipps-milano': "Philipp's Milano · The Plein Hotel",
    'justme-garda': 'JustMe Garda Lake',
    'voya-christmas': 'Natale Voya Rooftop (25/12)',
    'justme-orthodox': 'Capodanno Ortodosso Just Me (13/01)',
    'justme-thanksgiving': 'JustMe · Thanksgiving & Vida Loca (26 Nov)',
    'justme-partenopea': 'JustMe · Cena Spettacolo Partenopea (27 Nov)',
    'terrazza-duomo-21': 'Terrazza Duomo 21 & MA.RE (Piazza Duomo)',
    'terrazza-gallia': 'Terrazza Gallia 5★L (7° Piano)',
    'the-beach': 'The Beach Club Milano',
    'zelig-cabaret': 'Area Zelig Cabaret Milano',
    'aprica-world-winter-week': 'World Winter Week Aprica (30/12 - 03/01)',
    'club-event': 'Serata Club Milano',
  },
  embeddedBannerTitle: 'Prenota online accesso, cena o tavolo confermati',
  embeddedBannerBody:
    'Prezzi di listino del locale, pagamento sicuro con carta direttamente sul sito nella tua valuta senza reindirizzamenti esterni.',
  embeddedBannerCta: 'Vedi Shop Single Pass',
};

const EN_PACK: SinglePassCopyPack = {
  seoTitle: 'Milan New Year’s Eve 2027 Single Pass · Direct Online Storefront',
  seoDescription:
    'Milan NYE 2027 Single Pass concierge and booking service: 8 confirmed venues by age bracket, official venue list prices with secure on-site card payment, WhatsApp groups from Dec 26.',
  navShopLabel: 'SINGLE PASS',
  navCartLabel: 'Cart',
  navAccountLabel: 'Account',
  heroEyebrow: 'CONCIERGE & BOOKING SERVICE · NYE 2027 FOR SOLO GUESTS & SMALL GROUPS',
  heroH1: 'Milan NYE 2027 Single Pass: pick your venue by age and book directly on-site',
  heroSubtitle:
    'Celebrating New Year’s Eve solo or in a duo without booking an entire private booth? Select from Gate, Pineta Under 30, REPVBLIC, Just Me Torre Branca, Bobino Legends, Voya Rooftop, JustMe Garda Lake, and Bischeri Over 50, add your package to the cart, and check out seamlessly on nightlifemilan.com in your preferred currency.',
  trustOnlinePayment:
    'Official venue list prices, secure card payment directly on site',
  trustEqualPrice: 'Identical male and female pricing: zero gender discounts or price differences',
  trustWhatsAppDate: 'Official WhatsApp mini-groups open progressively from December 26, 2026',
  trustConciergeHost: 'Priority coordinated entry under Lista / Tavolo NIGHTLIFE MILAN',
  filterHeading: 'Filter by age bracket, venue and confirmed package',
  filterAllVenues: 'All Confirmed Venues',
  filterAllCategories: 'All Packages',
  categoryLabels: {
    'all-night-combo': 'All-Night Dinner + Table Share',
    'vip-table-share': 'Shared VIP Table Quota',
    'vip-table-full': 'Full Private VIP Table',
    'gala-dinner': 'Served Gala Dinner',
    'royal-buffet': 'Social Royal Buffet',
    'club-entry': 'Official Club Entry',
    'holiday-special': 'Holiday Special Menu',
  },
  basePriceLabel: 'Venue price (EUR)',
  feeLabel: 'Concierge Service & Transaction Fees (20%) · concierge & electronic payment',
  feeCalculatedAtCheckoutNote: 'Concierge Service & Transaction Fees calculated at checkout',
  totalLabel: 'Order Total',
  arrivalLabel: 'Recommended arrival',
  guestsLabel: 'Guests covered',
  addToCartCta: 'Add to Cart',
  buyNowCta: 'Buy Now',
  addedFeedback: 'Added to cart',
  viewVenueDetails: 'Venue details and full guide',
  howItWorksEyebrow: 'HOW NIGHTLIFE MILAN SINGLE PASS WORKS',
  howItWorksHeading: 'From direct on-site checkout to midnight toast without arriving alone',
  howItWorksSteps: [
    {
      title: '1. Choose a confirmed venue for your age band',
      body: 'PERREO XL @ Gate covers 18–26, Pineta enforces strict Under 30 (18–29), REPVBLIC hosts 22–40 international guests, Just Me leads 30–49 luxury, Voya Rooftop brings skyline dining, JustMe Garda offers lakefront glamour, and Bischeri welcomes Over 50.',
    },
    {
      title: '2. Pay safely on site in your preferred currency',
      body: 'Official Euro venue prices can be paid directly by card, Apple Pay, or Google Pay in your selected currency at official reference exchange rates shown at checkout.',
    },
    {
      title: '3. Register your account and access instant digital passes',
      body: 'Create your Reserved Area account directly during checkout or sign in later to access your Order PIN, itemized receipt, and digital admission pass.',
    },
    {
      title: '4. Official WhatsApp mini-group from December 26',
      body: 'Starting December 26 onwards, our concierge connects verified Single Pass holders per venue and age band on WhatsApp so guests arrive together.',
    },
  ],
  drawerTitle: 'Your Shopping Cart',
  drawerEmptyTitle: 'Your cart is empty',
  drawerEmptyBody: 'Add any confirmed-price Single Pass, Gala Dinner, or Club Ticket from eligible event pages or our storefront.',
  drawerExploreCta: 'Browse Confirmed Packages',
  drawerSubtotalLabel: 'Venue price (EUR)',
  drawerCheckoutCta: 'Go to Checkout',
  drawerCartCta: 'View Full Cart',
  drawerAccountCta: 'Reserved Area',
  removeItemLabel: 'Remove',
  checkoutTitle: 'Secure On-Site Checkout · Nightlife Milan',
  checkoutSubtitle:
    'Register your account and pay directly inside nightlifemilan.com in your preferred currency. Phone number and email are required for guestlist matching.',
  stepDetailsLabel: '1. Guest Details & Registration',
  stepPaymentLabel: '2. Encrypted On-Site Payment',
  currencySelectorLabel: 'Checkout currency',
  fxRateNotice: 'Original Euro total converted live using the reference exchange rate shown below',
  eurOriginalLabel: 'Original Euro value (EUR)',
  billingTotalLabel: 'Amount due at checkout',
  chargedInCurrencyLabel: 'Converted amount billed',
  proceedToPaymentCta: 'Continue to Payment',
  paySafelyCta: 'Complete Secure Order',
  paymentProcessingLabel: 'Confirming payment...',
  backToDetailsCta: 'Edit guest details',
  formFullName: 'Full Name (as shown on ID)',
  formAge: 'Age on Dec 31, 2026',
  formCountry: 'Country of Residence',
  formWhatsapp: 'Mobile / WhatsApp Number (with prefix, e.g. +39 3...)',
  formWhatsappHint: 'Used for digital voucher delivery, 24/7 concierge support, and Dec 26 mini-groups.',
  formEmail: 'Email Address (for digital voucher & PIN)',
  formCreateAccountToggle: 'Register my Reserved Area account now (recommended)',
  formPassword: 'Account Password (minimum 8 characters)',
  formPasswordHint: 'Used to manage all bookings and download passes inside your Reserved Area.',
  formLanguages: 'Spoken Languages',
  formDietary: 'Menu selection (Land/Sea) or dietary notes',
  formTermsLabel:
    'I accept the Terms & Conditions, Privacy Policy, and Refund Policy of nightlifemilan.com, acknowledge the Concierge Service & Transaction Fees (20%) (concierge & electronic payment), and confirm venue age requirements.',
  termsPolicyLabel: 'Terms & Conditions',
  privacyPolicyLabel: 'Privacy Policy',
  refundPolicyLabel: 'Refund Policy',
  formPayNowCta: 'Continue to On-Site Payment',
  pinetaUnder30Error:
    'Pineta Milano strictly admits Under 30 guests only (ages 18–29). For ages 30+, please select Just Me (30–49), REPVBLIC (22–40), Voya Rooftop, or Bischeri Over 50.',
  under18Error: 'Online ticket purchases and nightlife admissions strictly require guests to be 18 years or older.',
  justme21PlusError:
    'JustMe Milano strictly enforces a 21+ age policy for this special event: online bookings require guests to be at least 21 years old.',
  bischeriAdvisory: 'For guests aged 50 and above, Bischeri Navigli Over 50 Social Table and Voya Rooftop provide the ideal peer atmosphere.',
  accountTitle: 'Customer Reserved Area · Nightlife Milan',
  accountSubtitle:
    'Register an account, sign in to view paid digital passes, inspect EUR and local currency totals, and check December 26 WhatsApp group status.',
  tabLogin: 'Sign In',
  tabRegister: 'Register',
  tabOrderLookup: 'Find Order',
  loginCta: 'Sign In to Account',
  registerCta: 'Create Account',
  lookupCta: 'Lookup Order',
  orderCodeLabel: 'Order Reference (e.g. NLM-SP-...)',
  orderIdLabel: 'Order Reference',
  logoutCta: 'Sign Out',
  passStatusPaid: 'PAID · PASS CONFIRMED',
  passStatusPending: 'AWAITING PAYMENT',
  completePaymentCta: 'Pay Now On-Site',
  miniGroupHeading: 'Official WhatsApp Mini-Group Status',
  miniGroupNoticeBody:
    'For New Year’s Eve Single Pass orders, dedicated WhatsApp mini-groups launch progressively from December 26, 2026 using your registered phone number.',
  miniGroupScheduledBody:
    'Activates from December 26, 2026 onwards on the phone number saved on this order.',
  miniGroupActiveBody:
    'Your official WhatsApp mini-group is ready. Open the link to meet your venue group.',
  openMiniGroupCta: 'Join WhatsApp Group',
  updateProfileCta: 'Save Phone & Languages',
  viewVoucherCta: 'Open Order Voucher',
  thankYouEyebrow: 'ORDER CONFIRMED · NIGHTLIFE MILAN',
  thankYouHeading: 'Thank you, your booking is confirmed',
  thankYouSubtitle:
    'Your on-site payment has been verified and your digital confirmation has been dispatched by email. Keep your PIN and Order Reference below.',
  customerContactsHeading: 'Registered Customer & Contacts',
  venueShortLabels: {
    gate: 'PERREO XL Gate (18–26)',
    pineta: 'Pineta Under 30 (18–29)',
    repvblic: 'REPVBLIC Intl (22–40)',
    justme: 'Just Me Luxury (30–49)',
    bischeri: 'Bischeri Over 50 (50+)',
    bobino: 'Bobino Legends (Navigli)',
    voya: 'Voya Rooftop 20th Floor',
    'justme-garda': 'JustMe Garda Lake',
    'voya-christmas': 'Voya Christmas Menu (Dec 25)',
    'justme-orthodox': 'Just Me Orthodox NYE (Jan 13)',
    'justme-thanksgiving': 'JustMe · Thanksgiving & Vida Loca (Nov 26)',
    'justme-partenopea': 'JustMe · Cena Spettacolo Partenopea (Nov 27)',
    'terrazza-duomo-21': 'Terrazza Duomo 21 & MA.RE (Piazza Duomo)',
    'terrazza-gallia': 'Terrazza Gallia 5★L (7th Floor)',
    'the-beach': 'The Beach Club Milano',
    'zelig-cabaret': 'Area Zelig Cabaret Milan',
    'aprica-world-winter-week': 'World Winter Week Aprica (Dec 30 - Jan 3)',
    'club-event': 'Milan Official Club Event',
  },
  embeddedBannerTitle: 'Book confirmed packages and reservations online',
  embeddedBannerBody:
    'Official venue list prices, secure card payment directly on nightlifemilan.com in your preferred currency.',
  embeddedBannerCta: 'Explore Single Pass Shop',
};

export const SINGLE_PASS_COPY_35: Readonly<Record<LocaleCode, SinglePassCopyPack>> = {
  en: EN_PACK,
  it: IT_PACK,
  ...(SP_PACKS_33 as Record<Exclude<LocaleCode, 'en' | 'it'>, SinglePassCopyPack>),
};

export function getSinglePassCopy(locale: string): SinglePassCopyPack {
  return (
    (SINGLE_PASS_COPY_35 as Record<string, SinglePassCopyPack>)[locale] ||
    SINGLE_PASS_COPY_35[DEFAULT_LOCALE]
  );
}

const FEE_DETAIL_BY_LOCALE_35: Record<LocaleCode, string> = {
  en: 'concierge & electronic payment',
  it: 'consulenza concierge e pagamento elettronico',
  es: 'asesoría concierge y pago electrónico',
  fr: 'conseil conciergerie et paiement électronique',
  de: 'Concierge-Beratung & elektronische Zahlung',
  pt: 'consultoria concierge e pagamento eletrónico',
  nl: 'conciërge-advies en elektronische betaling',
  ru: 'консьерж-поддержка и электронная оплата',
  tr: 'concierge danışmanlığı ve elektronik ödeme',
  zh: '礼宾咨询与电子支付服务',
  ar: 'استشارة الكونسيرج والدفع الإلكتروني',
  bg: 'консиерж съдействие и електронно плащане',
  hr: 'concierge savjetovanje i elektroničko plaćanje',
  cs: 'concierge poradenství a elektronická platba',
  da: 'concierge-rådgivning og elektronisk betaling',
  et: 'concierge-nõustamine ja elektrooniline makse',
  fi: 'concierge-neuvonta ja sähköinen maksu',
  el: 'συμβουλευτική concierge και ηλεκτρονική πληρωμή',
  hu: 'concierge tanácsadás és elektronikus fizetés',
  ga: 'comhairle concierge agus íocaíocht leictreonach',
  lv: 'konsjerža konsultācija un elektroniskais maksājums',
  lt: 'konsjeržo konsultacija ir elektroninis mokėjimas',
  mt: 'konsulenza concierge u pagament elettroniku',
  pl: 'doradztwo concierge i płatność elektroniczna',
  ro: 'consultanță concierge și plată electronică',
  sk: 'concierge poradenstvo a elektronická platba',
  sl: 'concierge svetovanje in elektronsko plačilo',
  sv: 'concierge-rådgivning och elektronisk betalning',
  no: 'concierge-rådgivning og elektronisk betaling',
  is: 'concierge-ráðgjöf og rafræn greiðsla',
  uk: 'консьєрж-підтримка та електронна оплата',
  sq: 'këshillim concierge dhe pagesë elektronike',
  sr: 'concierge savetovanje i elektronsko plaćanje',
  bs: 'concierge savjetovanje i elektronsko plaćanje',
  mk: 'консиерж советување и електронско плаќање',
};

export const CONCIERGE_FEES_HEAD_35: Record<LocaleCode, string> = {
  en: 'Concierge Service & Transaction Fees',
  it: 'Servizio di Conciergerie & Transaction Fees',
  es: 'Servicio de Conciergerie y Transaction Fees',
  fr: 'Service de Conciergerie & Transaction Fees',
  de: 'Concierge-Service & Transaction Fees',
  pt: 'Serviço de Concierge e Transaction Fees',
  nl: 'Conciërgeservice & Transaction Fees',
  ru: 'Сервис консьержа и Transaction Fees',
  tr: 'Concierge Hizmeti ve Transaction Fees',
  zh: '礼宾服务与电子交易费 (Transaction Fees)',
  ar: 'خدمة الكونسيرج ورسوم المعاملات (Transaction Fees)',
  bg: 'Консиерж услуга и Transaction Fees',
  hr: 'Concierge usluga i Transaction Fees',
  cs: 'Concierge služba a Transaction Fees',
  da: 'Concierge-service & Transaction Fees',
  et: 'Concierge-teenus ja Transaction Fees',
  fi: 'Concierge-palvelu ja Transaction Fees',
  el: 'Υπηρεσία Concierge & Transaction Fees',
  hu: 'Concierge-szolgáltatás és Transaction Fees',
  ga: 'Seirbhís Concierge & Transaction Fees',
  lv: 'Konsjerža serviss un Transaction Fees',
  lt: 'Konsjeržo paslauga ir Transaction Fees',
  mt: 'Servizz ta’ Concierge u Transaction Fees',
  pl: 'Usługa Concierge i Transaction Fees',
  ro: 'Serviciu de Concierge & Transaction Fees',
  sk: 'Concierge služba a Transaction Fees',
  sl: 'Storitev Concierge in Transaction Fees',
  sv: 'Conciergeservice & Transaction Fees',
  no: 'Conciergeservice & Transaction Fees',
  is: 'Concierge-þjónusta og Transaction Fees',
  uk: 'Консьєрж-сервіс та Transaction Fees',
  sq: 'Shërbimi Concierge & Transaction Fees',
  sr: 'Concierge usluga i Transaction Fees',
  bs: 'Concierge usluga i Transaction Fees',
  mk: 'Консиерж услуга и Transaction Fees',
};

export function formatFeeLabel35(locale: string, feeRate: number, _isMixed = false): string {
  const head =
    (CONCIERGE_FEES_HEAD_35 as Record<string, string>)[locale] ||
    CONCIERGE_FEES_HEAD_35[DEFAULT_LOCALE];
  const detail =
    (FEE_DETAIL_BY_LOCALE_35 as Record<string, string>)[locale] ||
    FEE_DETAIL_BY_LOCALE_35[DEFAULT_LOCALE];
  const pct = Math.max(0, Math.round(feeRate * 100));
  if (pct <= 0) {
    return `${head} (0%) · ${detail}`;
  }
  return `${head} (${pct}%) · ${detail}`;
}

export function formatFeeLabelNoPct35(locale: string): string {
  const head =
    (CONCIERGE_FEES_HEAD_35 as Record<string, string>)[locale] ||
    CONCIERGE_FEES_HEAD_35[DEFAULT_LOCALE];
  const detail =
    (FEE_DETAIL_BY_LOCALE_35 as Record<string, string>)[locale] ||
    FEE_DETAIL_BY_LOCALE_35[DEFAULT_LOCALE];
  return `${head} · ${detail}`;
}

export function formatCheckoutFeeNote35(locale: string, _feeRate = 0.2): string {
  const copy = getSinglePassCopy(locale);
  return copy.feeCalculatedAtCheckoutNote.replace(/\s*\(\d+%\)/g, '');
}

export function formatTermsLabel35(
  locale: string,
  feeRate = 0.2,
  hasTerrazzaDuomo21 = false,
): string {
  const pct = Math.max(0, Math.round(feeRate * 100));
  const base = hasTerrazzaDuomo21
    ? getTerrazzaCheckoutUi35(locale).termsNotice20
    : getSinglePassCopy(locale).formTermsLabel;
  return base.replace(/20%/g, `${pct}%`);
}

const APRICA_ADDON_BADGE_35: Record<LocaleCode, string> = {
  it: 'Supplemento pacchetto Aprica (4 notti)',
  en: 'Aprica package supplement (4 nights)',
  es: 'Suplemento paquete Aprica (4 noches)',
  fr: 'Supplément forfait Aprica (4 nuits)',
  de: 'Aprica-Paketzuschlag (4 Nächte)',
  pt: 'Suplemento pacote Aprica (4 noites)',
  nl: 'Toeslag Aprica-pakket (4 nachten)',
  ru: 'Доплата к пакету Aprica (4 ночи)',
  tr: 'Aprica paket eklentisi (4 gece)',
  zh: 'Aprica 套餐附加项（4晚）',
  ar: 'إضافة باقة أبريكا (4 ليالٍ)',
  bg: 'Добавка към пакет Aprica (4 нощувки)',
  hr: 'Dodatak paketu Aprica (4 noćenja)',
  cs: 'Příplatek k balíčku Aprica (4 noci)',
  da: 'Tillæg til Aprica-pakke (4 nætter)',
  et: 'Aprica paketi lisateenus (4 ööd)',
  fi: 'Aprica-paketin lisäpalvelu (4 yötä)',
  el: 'Πρόσθετη παροχή πακέτου Aprica (4 διανυκτερεύσεις)',
  hu: 'Aprica csomagkiegészítő (4 éj)',
  ga: 'Forlíonadh pacáiste Aprica (4 oíche)',
  lv: 'Aprica komplekta papildinājums (4 naktis)',
  lt: 'Aprica paketo priedas (4 naktys)',
  mt: 'Suppliment tal-pakkett Aprica (4 iljieli)',
  pl: 'Dodatek do pakietu Aprica (4 noce)',
  ro: 'Supliment pachet Aprica (4 nopți)',
  sk: 'Príplatok k balíku Aprica (4 noci)',
  sl: 'Dodatek k paketu Aprica (4 nočitve)',
  sv: 'Tillägg Aprica-paket (4 nätter)',
  no: 'Tillegg Aprica-pakke (4 netter)',
  is: 'Viðbót við Aprica-pakka (4 nætur)',
  uk: 'Доплата до пакета Aprica (4 ночі)',
  sq: 'Shtesë pakete Aprica (4 net)',
  sr: 'Dodatak paketu Aprica (4 noćenja)',
  bs: 'Dodatak paketu Aprica (4 noćenja)',
  mk: 'Додаток за пакет Aprica (4 ноќевања)',
};

export function formatZeroGuestAddonBadge35(
  locale: string,
  venueId?: string,
  category?: SinglePassPackageCategory,
): string {
  if (venueId === 'aprica-world-winter-week') {
    return (
      (APRICA_ADDON_BADGE_35 as Record<string, string>)[locale] ||
      APRICA_ADDON_BADGE_35[DEFAULT_LOCALE]
    );
  }
  if (category === 'vip-table-full' && venueId !== 'terrazza-duomo-21') {
    return getSinglePassCopy(locale).categoryLabels['vip-table-full'];
  }
  return getTerrazzaCheckoutUi35(locale).tableAddonBadge;
}

type ApricaValidationCopy = {
  halfBoardRequiresHotel: string;
  halfBoardMaxExceeded: string;
  busRequiresPackage: string;
  busMaxExceeded: string;
};

const APRICA_VALIDATION_COPY_IT: ApricaValidationCopy = {
  halfBoardRequiresHotel:
    'Il Supplemento Mezza Pensione Hotel (+60€) richiede almeno 1 Pacchetto Hotel Gold B&B o Hotel Platinum B&B nel carrello.',
  halfBoardMaxExceeded:
    'Il numero di Supplementi Mezza Pensione Hotel non può superare il numero di quote Hotel B&B selezionate nel carrello.',
  busRequiresPackage:
    'Il Supplemento Viaggio in Pullman A/R (+50€) richiede almeno 1 pacchetto base Aprica (Appartamento o Hotel B&B) nel carrello.',
  busMaxExceeded:
    'Il numero di posti Pullman A/R non può superare il totale dei partecipanti con pacchetto base Aprica nel carrello.',
};

const APRICA_VALIDATION_COPY_EN: ApricaValidationCopy = {
  halfBoardRequiresHotel:
    'The Hotel Half-Board Supplement (+€60) requires at least 1 Gold Hotel B&B or Platinum Hotel B&B package in your cart.',
  halfBoardMaxExceeded:
    'The number of Hotel Half-Board supplements cannot exceed the number of Hotel B&B guests selected in your cart.',
  busRequiresPackage:
    'The Round-Trip Coach Supplement (+€50) requires at least 1 base Aprica package (Apartment or Hotel B&B) in your cart.',
  busMaxExceeded:
    'The number of Round-Trip Coach seats cannot exceed the total number of base Aprica package guests in your cart.',
};

const APRICA_VALIDATION_OVERRIDES: Partial<Record<LocaleCode, ApricaValidationCopy>> = {
  es: {
    halfBoardRequiresHotel:
      'El Suplemento de Media Pensión Hotel (+60€) requiere al menos 1 paquete Hotel Gold B&B o Hotel Platinum B&B en el carrito.',
    halfBoardMaxExceeded:
      'La cantidad de suplementos de Media Pensión no puede superar el número de plazas de Hotel B&B en el carrito.',
    busRequiresPackage:
      'El Suplemento de Autobús A/R (+50€) requiere al menos 1 paquete base de Aprica (Apartamento u Hotel B&B) en el carrito.',
    busMaxExceeded:
      'El número de plazas de Autobús A/R no puede superar el total de paquetes base de Aprica en el carrito.',
  },
  fr: {
    halfBoardRequiresHotel:
      'Le Supplément Demi-Pension Hôtel (+60€) nécessite au moins 1 forfait Hôtel Gold B&B ou Hôtel Platinum B&B dans le panier.',
    halfBoardMaxExceeded:
      'Le nombre de suppléments Demi-Pension ne peut pas dépasser le nombre de places Hôtel B&B sélectionnées.',
    busRequiresPackage:
      'Le Supplément Bus A/R (+50€) nécessite au moins 1 forfait de base Aprica (Appartement ou Hôtel B&B) dans le panier.',
    busMaxExceeded:
      'Le nombre de places Bus A/R ne peut pas dépasser le total des forfaits Aprica sélectionnés dans le panier.',
  },
  de: {
    halfBoardRequiresHotel:
      'Der Zuschlag Hotel-Halbpension (+60€) erfordert mindestens 1 Paket Hotel Gold B&B oder Hotel Platinum B&B im Warenkorb.',
    halfBoardMaxExceeded:
      'Die Anzahl der Halbpensions-Zuschläge darf die Anzahl der gewählten Hotel-B&B-Plätze nicht überschreiten.',
    busRequiresPackage:
      'Der Zuschlag Hin- & Rückfahrt im Reisebus (+50€) erfordert mindestens 1 Aprica-Basispaket (Apartment oder Hotel B&B) im Warenkorb.',
    busMaxExceeded:
      'Die Anzahl der Busplätze darf die Gesamtzahl der gebuchten Aprica-Basispakete im Warenkorb nicht überschreiten.',
  },
};

const CARLSBERG_KIDS_VALIDATION_35: Record<LocaleCode, string> = {
  en: 'The Kids up to 12 years rate (€40) at Carlsberg Øl Milano requires at least 1 Adult Seated Dinner ticket (€75) in your cart.',
  it: 'La quota Bambini fino a 12 anni (40 €) da Carlsberg Øl Milano richiede almeno 1 quota Adulti Cenone Servito (75 €) nel carrello.',
  es: 'La tarifa Niños hasta 12 años (40 €) en Carlsberg Øl Milán requiere al menos 1 entrada de Adulto Cena Servida (75 €) en el carrito.',
  fr: 'Le tarif Enfants jusqu’à 12 ans (40 €) chez Carlsberg Øl Milan nécessite au moins 1 place Adulte Dîner Servi (75 €) dans le panier.',
  de: 'Der Kindertarif bis 12 Jahre (40 €) im Carlsberg Øl Mailand erfordert mindestens 1 Erwachsenen-Ticket (75 €) im Warenkorb.',
  pt: 'A tarifa Crianças até 12 anos (40 €) no Carlsberg Øl Milão requer pelo menos 1 lugar de Adulto Ceia Servida (75 €) no carrinho.',
  nl: 'Het kindertarief t/m 12 jaar (40 €) bij Carlsberg Øl Milaan vereist minimaal 1 volwassenenticket (75 €) in je winkelwagen.',
  ru: 'Детский тариф до 12 лет (40 €) в Carlsberg Øl Милан требует наличия в корзине минимум 1 взрослого билета на ужин (75 €).',
  tr: 'Carlsberg Øl Milano 12 yaşa kadar çocuk tarifesi (40 €) için sepette en az 1 Yetişkin Yılbaşı Yemeği bileti (75 €) bulunmalıdır.',
  zh: 'Carlsberg Øl 米兰 12岁及以下儿童票（40 €）需与至少 1 张成人跨年晚宴票（75 €）一同预订。',
  ar: 'تذكرة الأطفال حتى 12 سنة (40 €) في Carlsberg Øl ميلانو تتطلب وجود تذكرة بالغ واحدة على الأقل (75 €) في السلة.',
  bg: 'Детската тарифа до 12 г. (40 €) в Carlsberg Øl Милано изисква поне 1 куверт за възрастен (75 €) в количката.',
  hr: 'Dječja ulaznica do 12 godina (40 €) u Carlsberg Øl Milano zahtijeva barem 1 ulaznicu za odrasle (75 €) u košarici.',
  cs: 'Dětská sazba do 12 let (40 €) v Carlsberg Øl Milán vyžaduje v košíku alespoň 1 vstupenku pro dospělého (75 €).',
  da: 'Børnetaksten op til 12 år (40 €) hos Carlsberg Øl Milano kræver mindst 1 voksenbillet (75 €) i kurven.',
  et: 'Kuni 12-aastase lapse pilet (40 €) restoranis Carlsberg Øl Milano eeldab ostukorvis vähemalt 1 täiskasvanu piletit (75 €).',
  fi: 'Enintään 12-vuotiaan lapsen lippu (40 €) Carlsberg Øl Milanossa edellyttää vähintään 1 aikuisen illallislippua (75 €) ostoskorissa.',
  el: 'Το παιδικό εισιτήριο έως 12 ετών (40 €) στο Carlsberg Øl Μιλάνο απαιτεί τουλάχιστον 1 εισιτήριο ενήλικα (75 €) στο καλάθι.',
  hu: 'A 12 éves korig érvényes gyermekjegy (40 €) a Carlsberg Øl Milánóba legalább 1 felnőtt vacsorajegyet (75 €) igényel a kosárban.',
  ga: 'Teastaíonn ar a laghad 1 ticéad duine fásta (75 €) sa chairt le ticéad páiste suas go 12 bhliain (40 €) ag Carlsberg Øl Milano.',
  lv: 'Bērnu biļetei līdz 12 gadiem (40 €) restorānā Carlsberg Øl Milāna grozā nepieciešama vismaz 1 pieaugušo biļete (75 €).',
  lt: 'Vaiko iki 12 m. bilietui (40 €) restorane Carlsberg Øl Milanas krepšelyje būtinas bent 1 suaugusiojo bilietas (75 €).',
  mt: "Il-biljett tat-tfal sa 12-il sena (40 €) f'Carlsberg Øl Milan jeħtieġ mill-inqas biljett wieħed tal-adulti (75 €) fil-karrettun.",
  pl: 'Bilet dziecięcy do 12 lat (40 €) w Carlsberg Øl Mediolan wymaga dodania do koszyka co najmniej 1 biletu dla osoby dorosłej (75 €).',
  ro: 'Biletul pentru copii până la 12 ani (40 €) la Carlsberg Øl Milano necesită cel puțin 1 bilet pentru adulți (75 €) în coș.',
  sk: 'Detský lístok do 12 rokov (40 €) v Carlsberg Øl Miláno vyžaduje v košíku aspoň 1 lístok pre dospelú osobu (75 €).',
  sl: 'Otroška vstopnica do 12 let (40 €) v Carlsberg Øl Milano zahteva vsaj 1 vstopnico za odrasle (75 €) v košarici.',
  sv: 'Barnbiljetten upp till 12 år (40 €) på Carlsberg Øl Milano kräver minst 1 vuxenbiljett (75 €) i varukorgen.',
  no: 'Barnebilletten opptil 12 år (40 €) hos Carlsberg Øl Milano krever minst 1 voksenbillett (75 €) i handlekurven.',
  is: 'Barnamiði allt að 12 ára (40 €) á Carlsberg Øl Mílanó krefst að minnsta kosti 1 fullorðinsmiða (75 €) í körfunni.',
  uk: 'Дитячий квиток до 12 років (40 €) у Carlsberg Øl Мілан потребує щонайменше 1 дорослого квитка (75 €) у кошику.',
  sq: 'Bileta për fëmijë deri në 12 vjeç (40 €) te Carlsberg Øl Milano kërkon të paktën 1 biletë për të rritur (75 €) në shportë.',
  sr: 'Dečja karta do 12 godina (40 €) u Carlsberg Øl Milano zahteva najmanje 1 kartu za odrasle (75 €) u korpi.',
  bs: 'Dječija karta do 12 godina (40 €) u Carlsberg Øl Milano zahtijeva najmanje 1 kartu za odrasle (75 €) u korpi.',
  mk: 'Детскиот билет до 12 години (40 €) во Carlsberg Øl Милано бара најмалку 1 билет за возрасен (75 €) во кошничката.',
};

const MIN_QUANTITY_VALIDATION_35: Record<LocaleCode, string> = {
  en: 'This private table dinner formula requires at least 2 guests per order. If you are attending solo, select the separate Single Pass section on the event page.',
  it: 'Questa formula cena al tavolo privato richiede almeno 2 ospiti per ordine. Se partecipi da solo, scegli la sezione separata Single Pass nella pagina dell’evento.',
  es: 'Esta fórmula de cena en mesa privada requiere al menos 2 asistentes por pedido. Si asistes solo, elige la sección separada Single Pass en la página del evento.',
  fr: 'Cette formule dîner en table privée requiert au moins 2 convives par commande. Si vous venez seul, choisissez la section séparée Single Pass sur la page de l’événement.',
  de: 'Diese Gala-Dinner-Formel am privaten Tisch erfordert mindestens 2 Gäste pro Bestellung. Wenn Sie allein teilnehmen, wählen Sie den separaten Single-Pass-Bereich auf der Eventseite.',
  pt: 'Esta fórmula de ceia em mesa privada requer pelo menos 2 convidados por pedido. Se participa sozinho, escolha a secção separada Single Pass na página do evento.',
  nl: 'Deze dinerformule aan een privétafel vereist minimaal 2 gasten per bestelling. Kom je alleen, kies dan de aparte Single Pass-sectie op de evenementpagina.',
  ru: 'Эта формула гала-ужина за отдельным столом требует минимум 2 гостей в заказе. Если вы идёте один, выберите отдельный раздел Single Pass на странице события.',
  tr: 'Özel masada gala yemeği formülü sipariş başına en az 2 misafir gerektirir. Tek başınıza katılıyorsanız etkinlik sayfasındaki ayrı Single Pass bölümünü seçin.',
  zh: '此私人餐桌跨年晚宴套餐每单至少需预订 2 位宾客。若您独自参加，请在活动页面选择独立的 Single Pass 专区。',
  ar: 'تتطلب باقة العشاء على طاولة خاصة ضيفين على الأقل لكل طلب. إذا كنت تحضر بمفردك، اختر قسم Single Pass المنفصل في صفحة الفعالية.',
  bg: 'Тази формула за гала вечеря на самостоятелна маса изисква поне 2 гости в поръчката. Ако сте сами, изберете отделния раздел Single Pass на страницата на събитието.',
  hr: 'Ova formula svečane večere za privatnim stolom zahtijeva najmanje 2 gosta po narudžbi. Ako dolazite sami, odaberite zasebni odjeljak Single Pass na stranici događaja.',
  cs: 'Tato varianta slavnostní večeře u soukromého stolu vyžaduje alespoň 2 hosty v objednávce. Pokud jdete sami, zvolte samostatnou sekci Single Pass na stránce akce.',
  da: 'Denne gallamiddag ved privat bord kræver mindst 2 gæster pr. bestilling. Deltager du alene, kan du vælge den separate Single Pass-sektion på eventsiden.',
  et: 'See privaatse lauaga galaõhtusöögi pakett nõuab vähemalt 2 külalist tellimuse kohta. Kui osaled üksi, vali ürituse lehel eraldi Single Passi jaotis.',
  fi: 'Tämä yksityispöydän gaalaillallinen edellyttää vähintään 2 vierasta tilausta kohden. Jos osallistut yksin, valitse tapahtumasivun erillinen Single Pass -osio.',
  el: 'Αυτή η φόρμουλα επίσημου δείπνου σε ιδιωτικό τραπέζι απαιτεί τουλάχιστον 2 άτομα ανά παραγγελία. Αν συμμετέχετε μόνοι, επιλέξτε την ξεχωριστή ενότητα Single Pass στη σελίδα της εκδήλωσης.',
  hu: 'Ez a privát asztalos gálavacsora-csomag rendelésenként legalább 2 vendéget igényel. Ha egyedül érkezik, válassza az eseményoldal különálló Single Pass szekcióját.',
  ga: 'Teastaíonn ar a laghad 2 aoi in aghaidh an ordaithe don dinnéar mór seo ag bord príobháideach. Má tá tú ag freastal i d’aonar, roghnaigh an rannóg leithleach Single Pass ar leathanach na hócáide.',
  lv: 'Šai svētku vakariņu formulai pie privāta galdiņa nepieciešami vismaz 2 viesi pasūtījumā. Ja apmeklējat viens, izvēlieties atsevišķo Single Pass sadaļu pasākuma lapā.',
  lt: 'Šiam šventinės vakarienės prie privataus staliuko paketui reikia bent 2 svečių užsakyme. Jei dalyvaujate vienas, renginio puslapyje pasirinkite atskirą „Single Pass“ skiltį.',
  mt: 'Din il-formula ta’ ikla gala f’mejda privata teħtieġ mill-inqas 2 mistednin f’kull ordni. Jekk qed tattendi waħdek, agħżel it-taqsima separata Single Pass fil-paġna tal-avveniment.',
  pl: 'Ta formuła kolacji galowej przy prywatnym stoliku wymaga co najmniej 2 gości w zamówieniu. Jeśli wybierasz się solo, wybierz osobną sekcję Single Pass na stronie wydarzenia.',
  ro: 'Această formulă de cină festivă la masă privată necesită cel puțin 2 oaspeți pe comandă. Dacă participi singur, alege secțiunea separată Single Pass din pagina evenimentului.',
  sk: 'Táto formula slávnostnej večere pri súkromnom stole vyžaduje aspoň 2 hostí v objednávke. Ak idete sami, vyberte samostatnú sekciu Single Pass na stránke podujatia.',
  sl: 'Ta paket slavnostne večerje za zasebno mizo zahteva najmanj 2 gosta na naročilo. Če prihajate sami, na strani dogodka izberite ločeni razdelek Single Pass.',
  sv: 'Denna galamiddag vid privat bord kräver minst 2 gäster per beställning. Deltar du ensam väljer du den separata Single Pass-sektionen på eventsidan.',
  no: 'Denne gallamiddagen ved privat bord krever minst 2 gjester per bestilling. Deltar du alene, velger du den separate Single Pass-seksjonen på arrangementssiden.',
  is: 'Þessi hátíðarkvöldverður við einkaborð krefst að minnsta kosti 2 gesta í hverri pöntun. Ef þú mætir ein(n) skaltu velja sérstaka Single Pass-hlutann á viðburðarsíðunni.',
  uk: 'Ця формула гала-вечері за окремим столиком потребує щонайменше 2 гостей у замовленні. Якщо ви йдете самі, оберіть окремий розділ Single Pass на сторінці події.',
  sq: 'Kjo formulë darke gala në tavolinë private kërkon të paktën 2 të ftuar për porosi. Nëse merrni pjesë vetëm, zgjidhni seksionin e veçantë Single Pass në faqen e eventit.',
  sr: 'Ova formula svečane večere za privatnim stolom zahteva najmanje 2 gosta po porudžbini. Ako dolazite sami, izaberite posebni odeljak Single Pass na stranici događaja.',
  bs: 'Ova formula svečane večere za privatnim stolom zahtijeva najmanje 2 gosta po narudžbi. Ako dolazite sami, odaberite posebni odjeljak Single Pass na stranici događaja.',
  mk: 'Оваа формула за гала вечера на приватна маса бара најмалку 2 гости по нарачка. Ако доаѓате сами, изберете го посебниот оддел Single Pass на страницата на настанот.',
};

const ADDON_REQUIRES_BASE_35: Record<LocaleCode, string> = {
  it: 'Questo supplemento è riservato a chi ha già una cena, un ingresso o un pacchetto dello stesso locale: aggiungilo al carrello. Se hai già prenotato, scrivici su WhatsApp.',
  en: 'This supplement is only for guests who have a dinner, entry or package at the same venue: add one to your cart. If you have already booked, message us on WhatsApp.',
  es: 'Este suplemento es solo para quien tiene una cena, una entrada o un paquete en el mismo local: añádelo al carrito. Si ya has reservado, escríbenos por WhatsApp.',
  fr: 'Ce supplément est réservé aux clients ayant un dîner, une entrée ou un forfait dans le même établissement : ajoutez-en un au panier. Si vous avez déjà réservé, écrivez-nous sur WhatsApp.',
  de: 'Dieser Zusatz gilt nur für Gäste mit Dinner, Eintritt oder Paket in derselben Location: Bitte legen Sie eines davon in den Warenkorb. Wenn Sie schon gebucht haben, schreiben Sie uns auf WhatsApp.',
  pt: 'Este suplemento é só para quem tem um jantar, uma entrada ou um pacote no mesmo espaço: adicione um ao carrinho. Se já reservou, escreva-nos por WhatsApp.',
  nl: 'Deze toeslag is alleen voor gasten met een diner, entree of pakket bij dezelfde locatie: voeg er een toe aan je winkelwagen. Heb je al geboekt, stuur ons dan een WhatsApp-bericht.',
  ru: 'Эта доплата доступна только гостям с ужином, входным билетом или пакетом в том же заведении: добавьте один из них в корзину. Если вы уже забронировали, напишите нам в WhatsApp.',
  tr: 'Bu ek hizmet yalnızca aynı mekânda yemeği, girişi veya paketi olan misafirler içindir: sepetinize birini ekleyin. Zaten rezervasyon yaptıysanız bize WhatsApp’tan yazın.',
  zh: '此附加项目仅供已预订同一场所晚宴、门票或套餐的宾客选购，请先将其中一项加入购物车。如您已预订，请通过 WhatsApp 联系我们。',
  ar: 'هذه الإضافة مخصصة لمن لديه عشاء أو تذكرة دخول أو باقة في المكان نفسه: أضف أحدها إلى السلة. إذا كنت قد حجزت بالفعل، راسلنا على واتساب.',
  bg: 'Тази добавка е само за гости с вечеря, вход или пакет в същото заведение: добавете едно от тях в количката. Ако вече имате резервация, пишете ни в WhatsApp.',
  hr: 'Ovaj dodatak namijenjen je samo gostima koji imaju večeru, ulaznicu ili paket u istom klubu: dodajte jedno od toga u košaricu. Ako ste već rezervirali, pišite nam na WhatsApp.',
  cs: 'Tento příplatek je jen pro hosty, kteří mají večeři, vstup nebo balíček ve stejném podniku: přidejte jej do košíku. Pokud už máte rezervaci, napište nám na WhatsApp.',
  da: 'Dette tillæg er kun for gæster med middag, entré eller pakke samme sted: læg en af dem i kurven. Har du allerede booket, så skriv til os på WhatsApp.',
  et: 'See lisa on ainult külalistele, kellel on samas kohas õhtusöök, pääse või pakett: lisa üks neist ostukorvi. Kui oled juba broneerinud, kirjuta meile WhatsAppis.',
  fi: 'Tämä lisä on vain vieraille, joilla on illallinen, sisäänpääsy tai paketti samassa paikassa: lisää jokin niistä ostoskoriin. Jos olet jo varannut, lähetä meille viesti WhatsAppissa.',
  el: 'Αυτό το συμπλήρωμα ισχύει μόνο για όσους έχουν δείπνο, είσοδο ή πακέτο στον ίδιο χώρο: προσθέστε ένα στο καλάθι. Αν έχετε ήδη κάνει κράτηση, στείλτε μας μήνυμα στο WhatsApp.',
  hu: 'Ez a kiegészítő csak azoknak szól, akiknek vacsorájuk, belépőjük vagy csomagjuk van ugyanazon a helyszínen: tegyen egyet a kosárba. Ha már foglalt, írjon nekünk WhatsAppon.',
  ga: 'Níl an breiseán seo ach d’aíonna a bhfuil dinnéar, ticéad iontrála nó pacáiste acu san ionad céanna: cuir ceann acu sa chiseán. Má tá áirithint déanta agat cheana, scríobh chugainn ar WhatsApp.',
  lv: 'Šī piemaksa paredzēta tikai viesiem, kuriem tajā pašā vietā ir vakariņas, ieeja vai pakete: pievienojiet kādu no tām grozam. Ja jau esat rezervējis, rakstiet mums WhatsApp.',
  lt: 'Šis priedas skirtas tik svečiams, turintiems vakarienę, įėjimą ar paketą toje pačioje vietoje: įdėkite vieną iš jų į krepšelį. Jei jau rezervavote, parašykite mums per „WhatsApp“.',
  mt: 'Dan is-suppliment huwa biss għal min għandu ikla, dħul jew pakkett fl-istess post: żid wieħed minnhom mal-basket. Jekk diġà bbukkjajt, iktbilna fuq WhatsApp.',
  pl: 'Ten dodatek jest tylko dla gości, którzy mają kolację, wstęp lub pakiet w tym samym lokalu: dodaj jedno z nich do koszyka. Jeśli masz już rezerwację, napisz do nas na WhatsApp.',
  ro: 'Acest supliment este doar pentru cei care au o cină, o intrare sau un pachet în același local: adaugă una dintre ele în coș. Dacă ai rezervat deja, scrie-ne pe WhatsApp.',
  sk: 'Tento príplatok je len pre hostí, ktorí majú večeru, vstup alebo balík v tom istom podniku: pridajte jedno z nich do košíka. Ak už máte rezerváciu, napíšte nám na WhatsApp.',
  sl: 'Ta dodatek je samo za goste, ki imajo večerjo, vstopnico ali paket v istem lokalu: dodajte eno od tega v košarico. Če ste že rezervirali, nam pišite na WhatsApp.',
  sv: 'Det här tillägget är bara för gäster med middag, entré eller paket på samma ställe: lägg till något av dem i varukorgen. Har du redan bokat, skriv till oss på WhatsApp.',
  no: 'Dette tillegget er bare for gjester med middag, inngang eller pakke på samme sted: legg en av dem i handlekurven. Har du allerede bestilt, skriv til oss på WhatsApp.',
  is: 'Þessi viðbót er aðeins fyrir gesti sem eiga kvöldverð, aðgang eða pakka á sama stað: bættu einu af því í körfuna. Ef þú hefur þegar bókað skaltu skrifa okkur á WhatsApp.',
  uk: 'Ця доплата лише для гостей, які мають вечерю, вхід або пакет у тому самому закладі: додайте щось із цього до кошика. Якщо ви вже забронювали, напишіть нам у WhatsApp.',
  sq: 'Kjo shtesë është vetëm për ata që kanë një darkë, hyrje ose paketë në të njëjtin lokal: shtoni njërën në shportë. Nëse keni rezervuar tashmë, na shkruani në WhatsApp.',
  sr: 'Ovaj dodatak je samo za goste koji imaju večeru, ulaznicu ili paket u istom klubu: dodajte jedno od toga u korpu. Ako ste već rezervisali, pišite nam na WhatsApp.',
  bs: 'Ovaj dodatak je samo za goste koji imaju večeru, ulaznicu ili paket u istom klubu: dodajte jedno od toga u korpu. Ako ste već rezervisali, pišite nam na WhatsApp.',
  mk: 'Овој додаток е само за гости што имаат вечера, влез или пакет во истиот клуб: додајте едно од нив во кошничката. Ако веќе резервиравте, пишете ни на WhatsApp.',
};

export function formatCartValidationError35(locale: string, errorCode: string): string {
  if (errorCode === 'ADDON_REQUIRES_BASE') {
    return (ADDON_REQUIRES_BASE_35 as Record<string, string | undefined>)[locale] || ADDON_REQUIRES_BASE_35.en;
  }
  if (errorCode === 'MIN_QUANTITY_NOT_MET' || errorCode.startsWith('MIN_QUANTITY_NOT_MET:')) {
    return (
      (MIN_QUANTITY_VALIDATION_35 as Record<string, string | undefined>)[locale] ||
      MIN_QUANTITY_VALIDATION_35.en
    );
  }
  if (errorCode === 'VOYA_KIDS_REQUIRES_ADULT') {
    return getVoyaKidsPack(locale).cartError;
  }
  if (errorCode === 'CARLSBERG_KIDS_REQUIRES_ADULT') {
    return (
      (CARLSBERG_KIDS_VALIDATION_35 as Record<string, string | undefined>)[locale] ||
      CARLSBERG_KIDS_VALIDATION_35.en
    );
  }
  const terrazzaUi = getTerrazzaCheckoutUi35(locale);
  if (errorCode === 'TABLE_REQUIRES_FORMULA') {
    return terrazzaUi.tableRequiresFormulaError;
  }
  if (errorCode === 'TABLE_MAX_GUESTS_EXCEEDED') {
    return terrazzaUi.tableMaxGuestsExceededError;
  }
  const apricaCopy =
    locale === 'it'
      ? APRICA_VALIDATION_COPY_IT
      : (APRICA_VALIDATION_OVERRIDES as Record<string, ApricaValidationCopy | undefined>)[locale] ||
        APRICA_VALIDATION_COPY_EN;
  if (errorCode === 'APRICA_HALF_BOARD_REQUIRES_HOTEL') {
    return apricaCopy.halfBoardRequiresHotel;
  }
  if (errorCode === 'APRICA_HALF_BOARD_MAX_EXCEEDED') {
    return apricaCopy.halfBoardMaxExceeded;
  }
  if (errorCode === 'APRICA_BUS_REQUIRES_PACKAGE') {
    return apricaCopy.busRequiresPackage;
  }
  if (errorCode === 'APRICA_BUS_MAX_EXCEEDED') {
    return apricaCopy.busMaxExceeded;
  }
  return terrazzaUi.tableMaxGuestsExceededError;
}

export type TerrazzaCheckoutUiPack = {
  tableAddonBadge: string;
  tableRequiresFormulaError: string;
  tableMaxGuestsExceededError: string;
  allergiesLabel: string;
  allergiesHint: string;
  allergiesPlaceholder: string;
  noAllergiesQuickFill: string;
  allergiesRequiredError: string;
  termsNotice20: string;
  confirmationRefundNotice: string;
  entryCheckpointNotice: string;
};

const TERRAZZA_UI_EN: TerrazzaCheckoutUiPack = {
  tableAddonBadge: 'Terrace table add-on (bottles included)',
  tableRequiresFormulaError:
    'Every terrace table or private terrace must be paired with at least 1 per-person formula on the same floor (1st Floor or 5th Floor MA.RE).',
  tableMaxGuestsExceededError:
    'Selected per-person formulas exceed the maximum guest capacity of your terrace table (4 guests per terrace table, 8 guests per private terrace). Add another table or adjust guest count.',
  allergiesLabel: 'Allergies and dietary notes (optional)',
  allergiesHint:
    'Optional for Terrazza Duomo 21 and Terrazza MA.RE bookings. Leave blank if none, or share by December 28, 2026.',
  allergiesPlaceholder: 'Specify allergies/intolerances if any (optional)',
  noAllergiesQuickFill: 'No allergies or intolerances',
  allergiesRequiredError: '',
  termsNotice20:
    'I accept the Terms & Conditions, Privacy Policy, and Refund Policy of nightlifemilan.com, acknowledge the Concierge Service & Transaction Fees (20%) (concierge & electronic payment), and accept official venue rules.',
  confirmationRefundNotice:
    'Booking confirmed by Nightlife Milan after verifying availability with the venue; if the package is no longer available, full refund.',
  entryCheckpointNotice:
    'Access via Via Silvio Pellico 2 (Piazza del Duomo 21). Piazza Duomo has 9 security checkpoints manned by authorities on December 31: arrive at least 45 minutes early. Optional dietary notes can be updated until December 28.',
};

const TERRAZZA_UI_IT: TerrazzaCheckoutUiPack = {
  tableAddonBadge: 'Supplemento tavolo terrazza (bottiglie incluse)',
  tableRequiresFormulaError:
    'Ogni tavolo in terrazza o terrazzino privato deve essere abbinato ad almeno 1 formula a persona dello stesso piano (1° Piano oppure 5° Piano MA.RE).',
  tableMaxGuestsExceededError:
    'Le formule a persona selezionate superano la capienza massima del tavolo in terrazza (max 4 ospiti per tavolo, max 8 ospiti per terrazzino privato). Aggiungi un altro tavolo o regola il numero di ospiti.',
  allergiesLabel: 'Allergie e intolleranze alimentari',
  allergiesHint:
    'Campo facoltativo per Terrazza Duomo 21 e Terrazza MA.RE. Lascia vuoto se non ne hai, oppure segnala entro il 28 dicembre 2026.',
  allergiesPlaceholder: 'Indica eventuali allergie/intolleranze solo se presenti (facoltativo)',
  noAllergiesQuickFill: 'Nessuna allergia o intolleranza',
  allergiesRequiredError: '',
  termsNotice20:
    'Accetto Termini e Condizioni, Privacy Policy e Politica di Rimborso di nightlifemilan.com, confermo il Servizio di Conciergerie & Transaction Fees (20%) (consulenza concierge e pagamento elettronico) e le condizioni ufficiali del locale.',
  confirmationRefundNotice:
    'Prenotazione confermata da Nightlife Milan dopo la verifica della disponibilità col locale; se il pacchetto non è più disponibile, rimborso completo.',
  entryCheckpointNotice:
    'Ingresso da Via Silvio Pellico 2 (Piazza del Duomo 21). In Piazza Duomo saranno presenti 9 varchi presidiati dalle forze dell’ordine: presentarsi con almeno 45 minuti di anticipo. Eventuali preferenze o allergie facoltative si possono comunicare entro il 28 dicembre.',
};

const TERRAZZA_UI_OVERRIDES: Partial<Record<LocaleCode, Partial<TerrazzaCheckoutUiPack>>> = {
  es: {
    tableAddonBadge: 'Suplemento mesa terraza (botellas incluidas)',
    tableRequiresFormulaError:
      'Cada mesa en terraza o terraza privada debe combinarse con al menos 1 fórmula por persona de la misma planta (1ª Planta o 5ª Planta MA.RE).',
    tableMaxGuestsExceededError:
      'Las fórmulas por persona superan la capacidad máxima de la mesa (máx. 4 personas por mesa, máx. 8 por terraza privada).',
    allergiesLabel: 'Alergias e intolerancias alimentarias',
    noAllergiesQuickFill: 'Sin alergias ni intolerancias',
    allergiesRequiredError: '',
    confirmationRefundNotice:
      'Reserva confirmada por Nightlife Milan tras verificar la disponibilidad con el local; si el paquete ya no está disponible, reembolso completo.',
    entryCheckpointNotice:
      'Acceso por Via Silvio Pellico 2 (Piazza del Duomo 21). Hay 9 controles de acceso en Piazza Duomo: llegar al menos 45 minutos antes. Preferencias alimentarias opcionales hasta el 28 de diciembre.',
  },
  fr: {
    tableAddonBadge: 'Supplément table terrasse (bouteilles incluses)',
    tableRequiresFormulaError:
      'Chaque table en terrasse ou terrasse privée doit être associée à au moins 1 formule par personne du même étage (1er étage ou 5e étage MA.RE).',
    tableMaxGuestsExceededError:
      'Les formules par personne dépassent la capacité maximale de la table (max 4 personnes par table, max 8 pour la terrasse privée).',
    allergiesLabel: 'Allergies et intolérances alimentaires',
    noAllergiesQuickFill: 'Aucune allergie ni intolérance',
    allergiesRequiredError: '',
    confirmationRefundNotice:
      'Réservation confirmée par Nightlife Milan après vérification de la disponibilité auprès du lieu ; si la formule n’est plus disponible, remboursement intégral.',
    entryCheckpointNotice:
      'Entrée par Via Silvio Pellico 2 (Piazza del Duomo 21). 9 points de contrôle sécurisés sur la Piazza Duomo : arrivez au moins 45 minutes en avance. Notes alimentaires facultatives jusqu’au 28 décembre.',
  },
  de: {
    tableAddonBadge: 'Terrassentisch-Zuschlag (Flaschen inklusive)',
    tableRequiresFormulaError:
      'Jeder Terrassentisch oder die private Terrasse muss mit mindestens 1 Personen-Paket derselben Etage (1. OG oder 5. OG MA.RE) kombiniert werden.',
    tableMaxGuestsExceededError:
      'Die gewählten Personen-Pakete überschreiten die maximale Tischkapazität (max. 4 Gäste pro Terrassentisch, max. 8 für die private Terrasse).',
    allergiesLabel: 'Allergien und Unverträglichkeiten',
    noAllergiesQuickFill: 'Keine Allergien oder Unverträglichkeiten',
    allergiesRequiredError: '',
    confirmationRefundNotice:
      'Buchung von Nightlife Milan nach Verfügbarkeitsprüfung mit dem Lokal bestätigt; ist das Paket nicht mehr verfügbar, erfolgt eine vollständige Rückerstattung.',
    entryCheckpointNotice:
      'Zugang über Via Silvio Pellico 2 (Piazza del Duomo 21). Auf der Piazza Duomo gibt es 9 Sicherheitskontrollen: bitte mindestens 45 Minuten früher erscheinen. Optionale Ernährungshinweise bis 28. Dezember.',
  },
  pt: {
    tableAddonBadge: 'Suplemento mesa terraço (garrafas incluídas)',
    noAllergiesQuickFill: 'Sem alergias ou intolerâncias',
    confirmationRefundNotice:
      'Reserva confirmada pela Nightlife Milan após verificação de disponibilidade com o espaço; se o pacote já não estiver disponível, reembolso total.',
  },
  nl: {
    tableAddonBadge: 'Terrastafel toeslag (flessen inbegrepen)',
    noAllergiesQuickFill: 'Geen allergieën of intoleranties',
    confirmationRefundNotice:
      'Reservering bevestigd door Nightlife Milan na controle van de beschikbaarheid bij de locatie; indien het pakket niet meer beschikbaar is, volledige terugbetaling.',
  },
  ru: {
    tableAddonBadge: 'Доплата за стол на террасе (бутылки включены)',
    noAllergiesQuickFill: 'Нет аллергии и непереносимости',
    confirmationRefundNotice:
      'Бронирование подтверждается Nightlife Milan после проверки наличия мест с площадкой; если пакет больше недоступен, полный возврат средств.',
  },
  tr: {
    tableAddonBadge: 'Teras masası ek paketi (şişeler dahil)',
    noAllergiesQuickFill: 'Alerji veya intolerans yok',
    confirmationRefundNotice:
      'Rezervasyon mekanla müsaitlik doğrulandıktan sonra Nightlife Milan tarafından onaylanır; paket artık mevcut değilse tam iade yapılır.',
  },
  zh: {
    tableAddonBadge: '露台桌位附加项（含酒水）',
    noAllergiesQuickFill: '无食物过敏或不耐受',
    confirmationRefundNotice:
      'Nightlife Milan 在与场地确认余位后确认预订；如套餐已售罄，将提供全额退款。',
  },
  ar: {
    tableAddonBadge: 'إضافة طاولة التراس (تشمل الزجاجات)',
    noAllergiesQuickFill: 'لا توجد حساسية أو عدم تحمل غذائي',
    confirmationRefundNotice:
      'يتم تأكيد الحجز من قبل Nightlife Milan بعد التحقق من التوفر مع المكان؛ وفي حال عدم توفر الباقة يتم استرداد المبلغ بالكامل.',
  },
  pl: {
    noAllergiesQuickFill: 'Brak alergii i nietolerancji',
    confirmationRefundNotice:
      'Rezerwacja potwierdzana przez Nightlife Milan po sprawdzeniu dostępności w lokalu; jeśli pakiet nie jest już dostępny, pełny zwrot kosztów.',
  },
  ro: {
    noAllergiesQuickFill: 'Fără alergii sau intoleranțe',
    confirmationRefundNotice:
      'Rezervare confirmată de Nightlife Milan după verificarea disponibilității cu localul; dacă pachetul nu mai este disponibil, rambursare integrală.',
  },
  el: {
    noAllergiesQuickFill: 'Καμία αλλεργία ή δυσανεξία',
    confirmationRefundNotice:
      'Η κράτηση επιβεβαιώνεται από το Nightlife Milan μετά από έλεγχο διαθεσιμότητας με τον χώρο. Εάν το πακέτο δεν είναι πλέον διαθέσιμο, γίνεται πλήρης επιστροφή χρημάτων.',
  },
  uk: {
    noAllergiesQuickFill: 'Немає алергії або непереносимості',
    confirmationRefundNotice:
      'Бронювання підтверджується Nightlife Milan після перевірки наявності місць із закладом; якщо пакет більше недоступний, повне повернення коштів.',
  },
  sv: {
    noAllergiesQuickFill: 'Inga allergier eller intoleranser',
    confirmationRefundNotice:
      'Bokningen bekräftas av Nightlife Milan efter tillgänglighetskontroll med lokalen; om paketet inte längre är tillgängligt ges full återbetalning.',
  },
  no: {
    noAllergiesQuickFill: 'Ingen allergier eller intoleranser',
    confirmationRefundNotice:
      'Bestillingen bekreftes av Nightlife Milan etter kontroll av tilgjengelighet hos stedet; hvis pakken ikke lenger er tilgjengelig, gis full refusjon.',
  },
  da: {
    noAllergiesQuickFill: 'Ingen allergier eller intolerancer',
    confirmationRefundNotice:
      'Bookingen bekræftes af Nightlife Milan efter tjek af tilgængelighed hos stedet; hvis pakken ikke længere er tilgængelig, fuld refusion.',
  },
  fi: {
    noAllergiesQuickFill: 'Ei allergioita tai yliherkkyyksiä',
    confirmationRefundNotice:
      'Nightlife Milan vahvistaa varauksen tarkistettuaan saatavuuden paikan kanssa; jos paketti ei ole enää saatavilla, täysi hyvitys.',
  },
  cs: {
    noAllergiesQuickFill: 'Žádné alergie ani intolerance',
    confirmationRefundNotice:
      'Rezervaci potvrzuje Nightlife Milan po ověření dostupnosti s podnikem; pokud balíček již není dostupný, plná refundace.',
  },
  sk: {
    noAllergiesQuickFill: 'Žiadne alergie ani intolerancie',
    confirmationRefundNotice:
      'Rezerváciu potvrdzuje Nightlife Milan po overení dostupnosti s podnikom; ak balíček už nie je dostupný, plná refundácia.',
  },
  hu: {
    noAllergiesQuickFill: 'Nincs ételallergia vagy intolerancia',
    confirmationRefundNotice:
      'A foglalást a Nightlife Milan a helyszínnel való egyeztetés után erősíti meg; ha a csomag már nem elérhető, teljes visszatérítés jár.',
  },
  bg: {
    noAllergiesQuickFill: 'Без алергии или непоносимости',
    confirmationRefundNotice:
      'Резервацията се потвърждава от Nightlife Milan след проверка на наличността със заведението; ако пакетът вече не е наличен, пълно възстановяване на сумата.',
  },
  hr: {
    noAllergiesQuickFill: 'Bez alergija ili intolerancija',
    confirmationRefundNotice:
      'Rezervaciju potvrđuje Nightlife Milan nakon provjere raspoloživosti s lokalom; ako paket više nije dostupan, puni povrat novca.',
  },
  sl: {
    noAllergiesQuickFill: 'Brez alergij ali intoleranc',
    confirmationRefundNotice:
      'Rezervacijo potrdi Nightlife Milan po preverjanju razpoložljivosti pri lokalu; če paket ni več na voljo, sledi celotno vračilo.',
  },
  sr: {
    noAllergiesQuickFill: 'Nema alergija ni intolerancija',
    confirmationRefundNotice:
      'Rezervaciju potvrđuje Nightlife Milan nakon provere raspoloživosti sa lokalom; ako paket više nije dostupan, pun povraćaj novca.',
  },
  bs: {
    noAllergiesQuickFill: 'Nema alergija ni intolerancija',
    confirmationRefundNotice:
      'Rezervaciju potvrđuje Nightlife Milan nakon provjere raspoloživosti sa lokalom; ako paket više nije dostupan, puni povrat novca.',
  },
  mk: {
    noAllergiesQuickFill: 'Нема алергии или нетолеранции',
    confirmationRefundNotice:
      'Резервацијата ја потврдува Nightlife Milan по проверка на достапноста со локалот; ако пакетот веќе не е достапен, целосно враќање на средствата.',
  },
  sq: {
    noAllergiesQuickFill: 'Asnjë alergji ose intolerancë',
    confirmationRefundNotice:
      'Rezervimi konfirmohet nga Nightlife Milan pas verifikimit të disponueshmërisë me lokalin; nëse paketa nuk është më e disponueshme, rimbursim i plotë.',
  },
  et: {
    noAllergiesQuickFill: 'Allergiaid ja talumatusi ei ole',
    confirmationRefundNotice:
      'Nightlife Milan kinnitab broneeringu pärast saadavuse kontrollimist kohaga; kui pakett ei ole enam saadaval, tagastatakse kogu summa.',
  },
  lv: {
    noAllergiesQuickFill: 'Nav alerģiju vai nepanesību',
    confirmationRefundNotice:
      'Nightlife Milan apstiprina rezervāciju pēc pieejamības pārbaudes ar norises vietu; ja komplekts vairs nav pieejams, pilna atmaksa.',
  },
  lt: {
    noAllergiesQuickFill: 'Alergijų ar netoleravimo nėra',
    confirmationRefundNotice:
      'Nightlife Milan patvirtina rezervaciją patikrinus užimtumą su vieta; jei paketo nebėra, grąžinama visa suma.',
  },
  ga: {
    noAllergiesQuickFill: 'Gan ailléirgí ná éadulaingt',
    confirmationRefundNotice:
      'Deimhníonn Nightlife Milan an áirithint tar éis infhaighteacht a sheiceáil leis an ionad; mura bhfuil an pacáiste ar fáil a thuilleadh, aisíocaíocht iomlán.',
  },
  mt: {
    noAllergiesQuickFill: 'Ebda allerġija jew intolleranza',
    confirmationRefundNotice:
      'Il-prenotazzjoni tiġi kkonfermata minn Nightlife Milan wara verifika tad-disponibbiltà mal-post; jekk il-pakkett ma jkunx aktar disponibbli, rifużjoni sħiħa.',
  },
  is: {
    noAllergiesQuickFill: 'Engin ofnæmi eða óþol',
    confirmationRefundNotice:
      'Nightlife Milan staðfestir bókun eftir athugun á framboði hjá staðnum; ef pakkinn er ekki lengur í boði er full endurgreiðsla veitt.',
  },
};

export function getTerrazzaCheckoutUi35(locale: string): TerrazzaCheckoutUiPack {
  if (locale === 'it') return TERRAZZA_UI_IT;
  if (locale === 'en') return TERRAZZA_UI_EN;
  const ov = (TERRAZZA_UI_OVERRIDES as Record<string, Partial<TerrazzaCheckoutUiPack>>)[locale];
  return ov ? { ...TERRAZZA_UI_EN, ...ov } : TERRAZZA_UI_EN;
}

export { CHECKOUT_UX_COPY_35, getCheckoutUxCopy, type CheckoutUxCopy } from './checkoutUx35';
