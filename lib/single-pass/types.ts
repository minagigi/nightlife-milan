import type { LocaleCode } from '@/lib/i18n/locales';

export type SinglePassVenueId =
  | 'gate'
  | 'pineta'
  | 'repvblic'
  | 'justme'
  | 'bischeri'
  | 'bobino'
  | 'voya'
  | 'justme-garda'
  | 'voya-christmas'
  | 'justme-orthodox'
  | 'justme-thanksgiving'
  | 'justme-partenopea'
  | 'terrazza-duomo-21'
  | 'stk-milan'
  | 'radio-rooftop'
  | 'barchetta-como'
  | 'terminus-como'
  | 'atmosfera-tram'
  | 'alcatraz'
  | 'black-hole'
  | 'blue-note'
  | 'jazz-cafe'
  | 'magazzini-generali'
  | 'mib-milano'
  | 'pelledoca'
  | 'the-club'
  | 'the-dome'
  | 'tempio-futuro-perduto'
  | 'teatro-scala'
  | 'teatri-milano'
  | 'teatro-manzoni'
  | 'terme-sirmione'
  | 'le-rotonde'
  | 'mascara-mantova'
  | 'bobadilla'
  | 'coco-beach'
  | 'livigno-kosmo-stalet'
  | 'orsa-maggiore'
  | 'villa-fenaroli'
  | 'sheraton-san-siro'
  | 'mood-live-garden'
  | 'carro-social-club'
  | 'terrazza-gallia'
  | 'the-beach'
  | 'zelig-cabaret'
  | '55-milano'
  | 'tom-milano'
  | 'carlsberg-ol'
  | 'il-gattopardo'
  | 'aprica-world-winter-week'
  | 'noir-lissone'
  | 'nepentha-milano'
  | 'caciara-milano'
  | 'piperita-milano'
  | 'stopesce-agrate'
  | 'la-cantina-paderno'
  | 'farinami-garden'
  | 'money-club-milano'
  | 'autodromo-monza'
  | 'stessa-direzione'
  | 'rotonda-besana'
  | 'il-fortino-milano'
  | 'serendepico-milano'
  | 'hierbas-milano'
  | 'new-york-lounge'
  | 'dolce-luna-milano'
  | 'cascina-corten'
  | 'the-box-courmayeur'
  | 'super-g-campiglio'
  | 'zangola-campiglio'
  | 'super-g-cervinia'
  | 'super-g-cortina'
  | 'bormio-orchidee'
  | 'chiesa-baita-campanacci'
  | 'philipps-milano'
  | 'il-marchese-milano'
  | 'frezza-milano'
  | 'church-81-milano'
  | 'beach-garden-milano'
  | 'le-jardin-milano'
  | 'vita-prive-brescia'
  | 'capogiro-bergamo'
  | 'bolgia-bergamo'
  | 'number-one-brescia'
  | 'tocqueville-13'
  | 'club-event';

export type SinglePassPackageCategory =
  | 'all-night-combo'
  | 'vip-table-share'
  | 'gala-dinner'
  | 'royal-buffet'
  | 'club-entry'
  | 'vip-table-full'
  | 'holiday-special';

export type PriceBreakdown = {
  unitBaseCents: number;
  unitFeeCents: number;
  unitTotalCents: number;
  lineBaseCents: number;
  lineFeeCents: number;
  lineTotalCents: number;
};

export type SinglePassVenueSpec = {
  id: SinglePassVenueId;
  eventSlug: string;
  partner: boolean;
  name: string;
  taglineIt: string;
  taglineEn: string;
  district: string;
  address: string;
  hours: string;
  ageBandLabelIt: string;
  ageBandLabelEn: string;
  recommendedMinAge: number;
  recommendedMaxAge: number;
  strictMaxAge: number | null;
  musicIt: string;
  musicEn: string;
  dressCodeIt: string;
  dressCodeEn: string;
  posterSrc: string;
};

export type SinglePassSku = {
  id: string;
  venueId: SinglePassVenueId;
  category: SinglePassPackageCategory;
  featured?: boolean;
  titleIt: string;
  titleEn: string;
  descriptionIt: string;
  descriptionEn: string;
  arrivalTime: string;
  basePriceCents: number;
  /** Prezzo a data: fino a untilISO (escluso) vale basePriceCents della fase; dopo l'ultima fase vale basePriceCents dello SKU. */
  priceSchedule?: ReadonlyArray<{ untilISO: string; basePriceCents: number }>;
  /** Fine vendita (escluso): da quel momento lo SKU non si mostra e non si compra più. */
  saleEndsISO?: string;
  feeRate?: number;
  guestsPerUnit: number;
  genderPolicy: 'equal';
  requiresDietary?: boolean;
  dietaryPreset?: string;
  floorGroup?: 'f1' | 'f5';
  tableAddon?: {
    floorGroup: 'f1' | 'f5';
    maxGuestsPerTable: number;
  };
  minQuantityPerOrder?: number;
  maxQuantityPerOrder?: number;
  /** Riservato al listino ufficiale privato sulla scheda evento (escluso dallo storefront /single-pass). */
  venueOfficialOnly?: true;
  eventSlugOverride?: string;
  eventDateLabel?: string;
  venueNameOverride?: string;
  confirmed?: true;
};

export type SinglePassCartItemInput = {
  skuId: string;
  quantity: number;
  channel?: 'single-pass' | 'venue';
  dietaryChoice?: string;
  addedFromPath?: string;
  addedFromTitle?: string;
};

export type SinglePassOrderItem = {
  skuId: string;
  venueId: SinglePassVenueId;
  venueName: string;
  eventSlug: string;
  channel?: 'single-pass' | 'venue';
  category: SinglePassPackageCategory;
  title: string;
  arrivalTime: string;
  dietaryChoice?: string;
  guestsPerUnit: number;
  totalGuests: number;
  addedFromPath?: string;
  addedFromTitle?: string;
  unitBaseCents: number;
  unitFeeCents: number;
  unitTotalCents: number;
  feeRate?: number;
  quantity: number;
  lineBaseCents: number;
  lineFeeCents: number;
  lineTotalCents: number;
  /** Data evento leggibile copiata dallo SKU (es. "31 dicembre 2026"). */
  eventDateLabel?: string;
  /** Data evento normalizzata YYYY-MM-DD quando ricavabile. */
  eventDate?: string;
};

/** Canale di vendita dell'ordine (cosa/come/quando nel CRM). */
export type OrderSalesSource =
  | 'website_checkout'
  | 'whatsapp_concierge_stripe'
  | 'stripe_payment_link'
  | 'stripe_other'
  /** Vendita registrata a mano nel CRM: bonifico incassato da Nightlife Milan (16 dic 2026). */
  | 'bank_transfer_direct'
  /** Vendita registrata a mano nel CRM: il cliente ha pagato su Xceed, l'incasso non passa da noi (16 dic 2026). */
  | 'xceed_external'
  /** Vendita registrata a mano nel CRM: il cliente ha pagato in serata direttamente al locale (16 dic 2026). */
  | 'venue_direct';

/** Stato operativo post-vendita: acquisto biglietto o sola prenotazione al locale. */
export type OrderFulfillmentStatus =
  | 'da_acquistare'
  | 'acquistato_da_inviare'
  | 'inviato_cliente'
  | 'prenotazione_confermata'
  | 'rifiutata_location'
  | 'non_richiesto'
  | 'annullato'
  | 'completato_storico';

export type OrderFulfillmentWorkMode = 'solo_prenotazione' | 'acquisto_completo';

export type OrderFulfillmentSupplier =
  | 'xceed'
  | 'portale_locale'
  | 'referente_locale'
  | 'lista_diretta'
  | 'altro';

/** Stato del saldo economico di Nightlife Milan verso il locale per un ordine incassato. */
export type VenuePayoutStatus = 'to_pay' | 'paid' | 'not_applicable';

export type VenuePartialPayment = {
  id: string;
  /** Importo versato al locale, centesimi EUR. */
  amountCents: number;
  /** Data ISO del versamento. */
  paidAt: string;
  note?: string;
  createdAt: string;
};

export type OrderFulfillmentDetails = {
  status: OrderFulfillmentStatus;
  workMode?: OrderFulfillmentWorkMode;
  supplier?: OrderFulfillmentSupplier;
  /** PNR, codice biglietto o nome tavolo/lista presso il locale. */
  externalReference?: string;
  /** Costo vivo pagato al locale, in centesimi EUR. */
  supplierCostCents?: number | null;
  /** Stato dedicato del pagamento al locale, indipendente dall'invio conferma al cliente. */
  venuePayoutStatus?: VenuePayoutStatus;
  /** Data/ora ISO in cui la quota è stata saldata al locale. */
  venuePaidAt?: string | null;
  /** Riferimento del pagamento al locale (es. bonifico, Xceed, saldo serata). */
  venuePayoutNote?: string;
  /** Pagamenti parziali (acconti) fatti dall'operatore al locale, 16 dic 2026. */
  venuePartialPayments?: VenuePartialPayment[];
  purchasedAt?: string | null;
  sentToCustomerAt?: string | null;
  confirmedDoneAt?: string | null;
  rejectedByVenueAt?: string | null;
  rejectionEmailSentAt?: string | null;
  rejectionEmailTo?: string | null;
  rejectionEmailError?: string | null;
  rejectionReasonNote?: string;
  operatorNotes?: string;
  /** Conferma automatica al cliente (email + WhatsApp) partita quando il biglietto è stato segnato acquistato. */
  autoDispatchAt?: string | null;
  /** Sigillo per singolo canale: evita doppi invii email se un tentativo precedente aveva fallito solo su WhatsApp. */
  autoDispatchEmailAt?: string | null;
  /** Sigillo per singolo canale: evita doppi invii WhatsApp se un tentativo precedente aveva fallito solo sull'email. */
  autoDispatchWhatsappAt?: string | null;
  /** Lingua usata per la conferma automatica. */
  autoDispatchLang?: string | null;
  /** Perché la conferma automatica non è partita: lo vede l'operatore nella scheda cliente. */
  autoDispatchError?: string | null;
  updatedAt: string;
};

/** Campi operativi modificabili dal CRM (data evento, lista/tavolo, orario, note). */
export type OrderOperationalOverrides = {
  eventDate?: string | null;
  eventName?: string;
  venueName?: string;
  /** Indirizzo civico personalizzato dallo staff per la conferma al cliente (sovrascrive la mappa automatica). */
  venueAddress?: string;
  listOrTableName?: string;
  arrivalTime?: string;
  guestCount?: number;
  notes?: string;
  /** Arrivo all'evento segnato dallo staff. */
  arrival?: { status: 'arrived' | 'no_show'; at: string; by: string } | null;
  updatedAt: string;
};

export type CrmOrderDocumentMeta = {
  id: string;
  orderId: string;
  customerId: string;
  filename: string;
  contentType: 'application/pdf' | 'image/png' | 'image/jpeg' | 'image/webp';
  sizeBytes: number;
  blobPathname: string;
  uploadedAt: string;
};

export type StripeSettlementFeeDetail = {
  type: string;
  amountMinor: number;
  currency: string;
  description?: string | null;
};

/** Dati reali del movimento sul saldo Stripe (balance_transaction) per calcolo esatto fee Stripe e valuta di regolamento. */
export type OrderStripeSettlement = {
  balanceTransactionId: string;
  currency: string;
  grossMinor: number;
  feeMinor: number;
  netMinor: number;
  exchangeRate?: number | null;
  balanceStatus: 'pending' | 'available' | string;
  createdAt?: string | null;
  availableOn?: string | null;
  feeDetails?: StripeSettlementFeeDetail[];
  refundFeeAdjustmentMinor?: number;
  refundCheckedForCents?: number;
  syncedAt: string;
};

export type StripePayoutTransferStatus =
  | 'paid'
  | 'in_transit'
  | 'pending'
  | 'canceled'
  | 'failed';

/** Dati del bonifico / trasferimento Stripe verso il conto bancario o la carta collegata. */
export type OrderStripePayout = {
  payoutId: string;
  status: StripePayoutTransferStatus;
  payoutAmountMinor: number;
  currency: string;
  createdAt?: string | null;
  arrivalDate: string;
  method?: string | null;
  automatic?: boolean;
  destinationId?: string | null;
  destinationType?: 'bank_account' | 'card' | string | null;
  destinationBankName?: string | null;
  destinationLast4?: string | null;
  destinationLabel?: string | null;
  syncedAt: string;
};

/** Movimento del saldo Stripe dentro un bonifico che non è un incasso (rimborso, rettifica, costo Stripe…). */
export type StripePayoutOtherTransaction = {
  id: string;
  type: string;
  netMinor: number;
  feeMinor: number;
  description?: string | null;
};

export type StripeIndexedPayoutRecord = OrderStripePayout & {
  balanceTransactionIds: string[];
  chargeIds: string[];
  /** Somma dei netti degli incassi (charge/payment) contenuti nel bonifico, valuta del bonifico. */
  chargesNetMinor?: number;
  /** Movimenti non di incasso contenuti nel bonifico (17 dic 2026: per far tornare il CRM col conto al centesimo). */
  otherTransactions?: StripePayoutOtherTransaction[];
  /** Costo trattenuto da Stripe per il bonifico stesso (es. bonifico istantaneo su carta). */
  payoutFeeMinor?: number;
};

export type StripePayoutsSnapshot = {
  version: 1;
  accountId: string | null;
  payoutReadPermitted: boolean;
  scheduleInterval: string | null;
  scheduleDelayDays: number | null;
  defaultDestinationsByCurrency: Record<string, string>;
  payouts: StripeIndexedPayoutRecord[];
  syncedAt: string;
};

/** Riga Stripe "come è stato venduto" per ordini esterni al checkout del sito e regolamento contabile. */
export type OrderStripeDetails = {
  checkoutSessionId?: string | null;
  paymentIntentId?: string | null;
  paymentLinkId?: string | null;
  chargeId?: string | null;
  customerId?: string | null;
  receiptUrl?: string | null;
  dashboardUrl?: string | null;
  /** Testo naturale: "Visa •••• 4242 (IT)", "Apple Pay (Mastercard •••• 1111)", "Klarna". */
  paymentMethodLabel?: string | null;
  paymentMethodType?: string | null;
  linkCreatedAt?: string | null;
  linkUrl?: string | null;
  expiresAt?: string | null;
  refundId?: string | null;
  refundedCents?: number;
  refundedAt?: string | null;
  livemode?: boolean;
  metadata?: Record<string, string>;
  customFields?: Array<{ label: string; value: string }>;
  settlement?: OrderStripeSettlement | null;
  payout?: OrderStripePayout | null;
};

export type SinglePassOrderStatus =
  | 'awaiting_payment'
  | 'payment_failed'
  | 'paid'
  | 'cancelled'
  | 'expired';

export type PaymentFailureRecord = {
  at: string;
  code?: string;
  declineCode?: string;
  type?: string;
  message: string;
  paymentIntentId?: string | null;
  source: 'client_confirm' | 'checkout_init' | 'webhook' | 'gateway_sync';
};

export type WhatsappMiniGroupStatus =
  | 'scheduled_dec_20'
  | 'invited'
  | 'active';

export type SinglePassCustomerInfo = {
  fullName: string;
  email: string;
  whatsapp: string;
  age: number;
  country?: string;
  spokenLanguages: string[];
  dietaryNotes?: string;
};

export type OrderAttribution = {
  firstLandingPath: string;
  firstLandingAt: string;
  initialReferrer: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  clickId?: string;
  addedFromPaths: string[];
  checkoutPath: string;
  journeyPaths: string[];
  ipCountry?: string;
  ipCity?: string;
  /** Impronta dell'IP del browser, scritta solo dal server (mai dal client). */
  clientIpHash?: string;
  /** Cookie del pixel Meta, letti solo dal server al checkout: servono all'API Conversions. */
  fbp?: string;
  /** Global Privacy Control attivo al checkout: niente invio a Meta. */
  metaOptOut?: boolean;
  fbc?: string;
  userAgent?: string;
  deviceType?: 'mobile' | 'desktop';
  browserLanguage?: string;
};

export type SinglePassOrder = {
  id: string;
  accessPin: string;
  memberId: string;
  status: SinglePassOrderStatus;
  createdAt: string;
  updatedAt: string;
  paidAt: string | null;
  locale: LocaleCode;
  customer: SinglePassCustomerInfo;
  items: SinglePassOrderItem[];
  totalHeadcount: number;
  subtotalBaseCents: number;
  feeRate: number;
  feeCents: number;
  totalCents: number;
  currency: 'eur';
  presentmentCurrency: string;
  presentmentSubtotalMinor: number;
  presentmentFeeMinor: number;
  presentmentTotalMinor: number;
  fxRate: number;
  fxTimestamp: string;
  stripeSessionId: string | null;
  stripePaymentIntentId: string | null;
  stripeCheckoutUrl: string | null;
  whatsappGroupStatus: WhatsappMiniGroupStatus;
  whatsappGroupInviteUrl: string | null;
  attribution?: OrderAttribution;
  confirmationEmailSentAt: string | null;
  emailDeliveryError: string | null;
  whatsappReceiptQueuedAt?: string | null;
  staffEmailSentAt?: string | null;
  staffEmailError?: string | null;
  failedAt?: string | null;
  paymentAttempts?: number;
  lastPaymentError?: PaymentFailureRecord | null;
  paymentFailures?: PaymentFailureRecord[];
  cartSessionId?: string | null;
  salesSource?: OrderSalesSource;
  /** Data evento YYYY-MM-DD (dalla prima riga o dal campo operativo). */
  eventDate?: string | null;
  /** true quando il prezzo Stripe include già il servizio senza riga fee separata. */
  feeIncludedInLineItems?: boolean;
  stripe?: OrderStripeDetails;
  fulfillment?: OrderFulfillmentDetails;
  operational?: OrderOperationalOverrides;
  documents?: CrmOrderDocumentMeta[];
  /** Ora in cui sono partiti avviso staff e WhatsApp titolare "da acquistare". */
  opsAlertAt?: string | null;
  /** Anagrafica corretta a mano nel CRM: la sincronizzazione Stripe non la sovrascrive. */
  customerEditedAt?: string | null;
  /** Ripartizione contabile (quota locale vs commissioni) corretta nel CRM: la sincronizzazione Stripe non la sovrascrive. */
  accountingEditedAt?: string | null;
  /** Data e ora ISO 8601 UTC di accettazione espressa del mandato e dei Termini al checkout. */
  termsAcceptedAt?: string | null;
  /** Versione dei Termini e Condizioni accettati dal cliente (es. '2026-12-02'). */
  termsVersion?: string | null;
  /** Pagamento registrato a mano dallo staff (bonifico): l'ordine è pagato anche senza Stripe. */
  bankTransfer?: OrderBankTransfer | null;
  /** Vendita fuori dal checkout e da Stripe, registrata a mano nel CRM (bonifico, Xceed o pagato al locale). */
  externalSale?: OrderExternalSale | null;
};

/** Vendita fuori dal sito: chi ha incassato decide quote al locale, fee e commissioni. */
export type OrderExternalSale = {
  channel: 'bonifico' | 'xceed' | 'locale';
  /** nightlife = i soldi sono arrivati a noi (poi si paga il locale); terzi = ha incassato Xceed o il locale. */
  collectedBy: 'nightlife' | 'terzi';
  /** Solo se ha incassato il locale: prima dell'evento (bonifico al locale, Xceed) o in serata. */
  venuePaidWhen?: 'prima' | 'serata';
  recordedAt: string;
  note?: string | null;
};

export type OrderBankTransfer = {
  /** acconto = incassata solo una parte (es. 50% tavolo), saldo = incassato tutto. */
  kind: 'acconto' | 'saldo';
  /** Importo incassato con questo bonifico (centesimi di euro). */
  amountCents: number;
  /** Totale incassato con bonifici fino a ora (centesimi). */
  totalReceivedCents: number;
  /** Quanto resta da incassare (0 quando è saldato). */
  balanceDueCents: number;
  receivedAt: string;
  recordedAt: string;
  note?: string | null;
  history?: Array<{ kind: 'acconto' | 'saldo'; amountCents: number; receivedAt: string; recordedAt: string; note?: string | null }>;
};

export type SinglePassMember = {
  id: string;
  email: string;
  fullName: string;
  whatsapp: string;
  age: number;
  country?: string;
  spokenLanguages: string[];
  dietaryNotes?: string;
  passwordSalt?: string;
  passwordHash?: string;
  orderIds: string[];
  createdAt: string;
  updatedAt: string;
};

export type SinglePassOrderSummary = {
  id: string;
  email: string;
  fullName: string;
  whatsapp: string;
  /** Chat da cui è nato il link, solo se diversa dal numero del cliente. */
  chatWhatsapp?: string;
  age: number;
  country?: string;
  spokenLanguages: string[];
  venueIds: SinglePassVenueId[];
  channels?: Array<'single-pass' | 'venue'>;
  itemSummary: string;
  totalHeadcount?: number;
  subtotalBaseCents: number;
  feeCents: number;
  totalCents: number;
  presentmentCurrency?: string;
  presentmentTotalMinor?: number;
  fxRate?: number;
  firstLandingPath?: string;
  addedFromPaths?: string[];
  initialReferrer?: string;
  utmSource?: string;
  utmCampaign?: string;
  status: SinglePassOrderStatus;
  whatsappGroupStatus: WhatsappMiniGroupStatus;
  whatsappGroupInviteUrl: string | null;
  createdAt: string;
  paidAt: string | null;
  failedAt?: string | null;
  paymentAttempts?: number;
  lastPaymentError?: PaymentFailureRecord | null;
  cartSessionId?: string | null;
  salesSource?: OrderSalesSource;
  eventDate?: string | null;
  stripeSessionId?: string | null;
  stripePaymentIntentId?: string | null;
  fulfillmentStatus?: OrderFulfillmentStatus;
  termsAcceptedAt?: string | null;
  termsVersion?: string | null;
  /** Ultima modifica dell'ordine: permette di riusare la copia in memoria se non è cambiato. */
  updatedAt?: string;
};

export type CartDraftCustomer = {
  fullName?: string;
  email?: string;
  whatsapp?: string;
  age?: number;
  country?: string;
};

export type AbandonedCartRecord = {
  cartSessionId: string;
  stage: 'cart' | 'checkout_form';
  createdAt: string;
  updatedAt: string;
  convertedOrderId: string | null;
  clearedAt: string | null;
  locale: LocaleCode;
  items: SinglePassOrderItem[];
  venueIds: SinglePassVenueId[];
  channels: Array<'single-pass' | 'venue'>;
  itemSummary: string;
  totalHeadcount: number;
  subtotalBaseCents: number;
  feeCents: number;
  totalCents: number;
  presentmentCurrency: string;
  presentmentTotalMinor: number;
  customer?: CartDraftCustomer;
  lastValidationError?: string | null;
  attribution?: Partial<OrderAttribution>;
};

export type StripeVaultConfig = {
  secretKey: string;
  webhookSecret: string;
  accountId: string;
  livemode: boolean;
  webhookEndpointId?: string;
  updatedAt: string;
};

export type StripeCredentialStatus = {
  configured: boolean;
  source: 'env' | 'vault' | 'none';
  accountId: string | null;
  livemode: boolean | null;
  maskedKey: string | null;
  webhookConfigured: boolean;
};

export type CheckoutFieldKey =
  | 'fullName'
  | 'email'
  | 'whatsapp'
  | 'age'
  | 'country'
  | 'password'
  | 'acceptedTerms'
  | 'cart';

export type SinglePassApiErrorCode =
  | 'ORIGIN_FORBIDDEN'
  | 'INVALID_JSON'
  | 'EMPTY_CART'
  | 'INVALID_SKU'
  | 'VENUE_BOOKING_EXTERNAL_ONLY'
  | 'VENUE_DIRECT_CHECKOUT_DISABLED'
  | 'INVALID_CUSTOMER_DATA'
  | 'INVALID_FULL_NAME'
  | 'INVALID_EMAIL'
  | 'INVALID_WHATSAPP'
  | 'INVALID_COUNTRY'
  | 'UNDER_18'
  | 'UNDER_21_JUSTME'
  | 'PINETA_STRICT_UNDER_30'
  | 'TABLE_REQUIRES_FORMULA'
  | 'TABLE_MAX_GUESTS_EXCEEDED'
  | 'APRICA_HALF_BOARD_REQUIRES_HOTEL'
  | 'APRICA_HALF_BOARD_MAX_EXCEEDED'
  | 'APRICA_BUS_REQUIRES_PACKAGE'
  | 'APRICA_BUS_MAX_EXCEEDED'
  | 'CARLSBERG_KIDS_REQUIRES_ADULT'
  | 'VOYA_KIDS_REQUIRES_ADULT'
  | 'MIN_QUANTITY_NOT_MET'
  | 'ADDON_REQUIRES_BASE'
  | 'DIETARY_NOTES_REQUIRED'
  | 'TERMS_REQUIRED'
  | 'INVALID_PASSWORD'
  | 'INVALID_CREDENTIALS'
  | 'TOO_MANY_ATTEMPTS'
  | 'ORDER_NOT_FOUND'
  | 'UNAUTHORIZED'
  | 'PAYMENT_SESSION_ERROR'
  | 'PAYMENT_NOT_CONFIRMED'
  | 'INVALID_CART_SESSION'
  | 'PAYLOAD_TOO_LARGE'
  | 'INTERNAL_ERROR';
