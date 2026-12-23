// Vendite Stripe esterne al checkout del sito (link Concierge WhatsApp, Payment Link, altri incassi):
// trasformazione deterministica di Checkout Session / PaymentIntent / Charge in SinglePassOrder.
// Funzioni pure: nessuna chiamata di rete qui (la lettura da Stripe sta in stripeExternalSync.ts).
import crypto from 'node:crypto';
import { normalizeSpokenLanguageToIso } from '@/lib/crmMessageTemplates';
import { parseEventDateToIso } from '@/lib/eventDateParse';
import type { LocaleCode } from '@/lib/i18n/locales';
import { minorUnitsToDisplayNumber } from './currency';
import { NLM_CRM_MIN_ORDER_ISO, NLM_CRM_MIN_ORDER_UNIX, isCrmExcludedMetadata, isNonNightlifeSaleText } from './store';
import type {
  OrderSalesSource,
  OrderStripeDetails,
  OrderStripeSettlement,
  SinglePassOrder,
  SinglePassOrderItem,
  SinglePassOrderStatus,
  StripeSettlementFeeDetail,
} from './types';

export { NLM_CRM_MIN_ORDER_ISO, NLM_CRM_MIN_ORDER_UNIX };

export type StripeBalanceTransactionLike = {
  id: string;
  amount?: number;
  fee?: number;
  net?: number;
  currency?: string;
  exchange_rate?: number | null;
  status?: string;
  created?: number;
  available_on?: number;
  fee_details?: Array<{
    type?: string;
    amount?: number;
    currency?: string;
    description?: string | null;
  }> | null;
};

export type StripeChargeLike = {
  id: string;
  created?: number;
  paid?: boolean;
  status?: string;
  amount?: number;
  amount_refunded?: number;
  refunded?: boolean;
  currency?: string;
  receipt_url?: string | null;
  payment_intent?: string | null;
  balance_transaction?: string | StripeBalanceTransactionLike | null;
  billing_details?: {
    email?: string | null;
    name?: string | null;
    phone?: string | null;
    address?: { country?: string | null } | null;
  } | null;
  payment_method_details?: {
    type?: string;
    card?: {
      brand?: string | null;
      last4?: string | null;
      country?: string | null;
      wallet?: { type?: string | null } | null;
    } | null;
  } | null;
  failure_message?: string | null;
};

export type StripePaymentIntentLike = {
  id: string;
  created?: number;
  status?: string;
  amount?: number;
  amount_received?: number;
  currency?: string;
  description?: string | null;
  livemode?: boolean;
  customer?: string | { id?: string } | null;
  receipt_email?: string | null;
  metadata?: Record<string, string>;
  latest_charge?: string | StripeChargeLike | null;
  last_payment_error?: {
    code?: string;
    decline_code?: string;
    type?: string;
    message?: string;
  } | null;
};

export type StripeLineItemLike = {
  description?: string | null;
  quantity?: number | null;
  amount_total?: number;
  amount_subtotal?: number;
  currency?: string;
  price?: {
    unit_amount?: number | null;
    product?: string | { name?: string; metadata?: Record<string, string> } | null;
  } | null;
};

export type StripeCheckoutSessionLike = {
  id: string;
  created?: number;
  expires_at?: number | null;
  status?: 'open' | 'complete' | 'expired' | string | null;
  payment_status?: 'paid' | 'unpaid' | 'no_payment_required' | string;
  amount_total?: number | null;
  currency?: string | null;
  currency_conversion?: {
    amount_total?: number | null;
    source_currency?: string | null;
    fx_rate?: string | null;
  } | null;
  client_reference_id?: string | null;
  customer?: string | { id?: string } | null;
  customer_email?: string | null;
  customer_details?: {
    email?: string | null;
    name?: string | null;
    phone?: string | null;
    address?: { country?: string | null } | null;
  } | null;
  metadata?: Record<string, string> | null;
  payment_intent?: string | StripePaymentIntentLike | null;
  payment_link?: string | { id?: string; url?: string; metadata?: Record<string, string> } | null;
  url?: string | null;
  livemode?: boolean;
  locale?: string | null;
  line_items?: { data?: StripeLineItemLike[] } | null;
  custom_fields?: Array<{
    key?: string;
    label?: { custom?: string | null } | null;
    text?: { value?: string | null } | null;
    dropdown?: { value?: string | null; options?: Array<{ label?: string; value?: string }> } | null;
    numeric?: { value?: string | null } | null;
  }> | null;
};

export type StripePaymentLinkLike = {
  id: string;
  url?: string | null;
  active?: boolean;
  livemode?: boolean;
  metadata?: Record<string, string> | null;
  line_items?: { data?: StripeLineItemLike[] } | null;
};

// 4 dic 2026 + 13 dic 2026: righe fee/prenotazione («Booking fee», «Reservation fee», «Fee cena», «Fee tavolo post cena», «Prenotazione cena (30 € a persona)», nota fissa `nota_fee.py`) vanno sempre in feeCents e mai nella quota locale.
const FEE_LINE_RE =
  /concierg|(?:booking|reservation|transaction|service|agency)\s*fee|servizio\s+di\s+concierg|commission|\bfee\s+(?:per\s+|di\s+|for\s+)?(?:la\s+|il\s+)?(?:cena|tavolo|post\s*cena|prenotazione|ingresso|lista|dinner|table|after\s*dinner|reservation|booking)\b|\b(?:cena|tavolo|prenotazione|dinner|table)\s+fee\b|\bquota\s+(?:di\s+)?prenotazione\b/i;
const PURE_FEE_DISCLAIMER_RE =
  /\bneither\s+a\s+deposit\s+nor\s+credit\b|\bnon\s+costituisce\s+un\s+acconto\s+n[eé]\s+un\s+credito\b|\bnie\s+je\s+z[aá]lohou\s+ani\s+kreditom\b/i;
const RESERVATION_FEE_ROW_RE =
  /\bprenotazione\s+(?:cena|tavolo|aperitivo|ristorante|lista)\b|\b(?:dinner|table|aperitivo|restaurant)\s+(?:reservation|booking)\b/i;
const VENUE_SPEND_ROW_RE =
  /\b(?:cenone|gran\s+gal[aà]|spending\s+budget|minimum\s+spend(?:ing)?|bottigli[ae]|bottles?|bigliett[oi]|tickets?)\b/i;
const HOLIDAY_META_RE =
  /\b(?:capodanno|31\s*[/.-]\s*12|new\s*year|\bnye\b|silvester|r[eé]veillon|nochevieja|natale|25\s*[/.-]\s*12|christmas)\b/i;
const LANGUAGE_CODE_RE = /^[a-z]{2}(?:-[a-z]{2})?$/i;

const LANGUAGE_NAMES: Record<string, string> = {
  it: 'Italiano', en: 'English', fr: 'Français', de: 'Deutsch', es: 'Español', pt: 'Português',
  nl: 'Nederlands', ru: 'Русский', zh: '中文', ar: 'العربية', pl: 'Polski', ro: 'Română',
};

const SUPPORTED_ORDER_LOCALES = new Set(['it', 'en', 'fr', 'de', 'es', 'pt']);

/**
 * Software venduto a terzi sullo stesso conto (23 dic 2026). Sta qui e non nel filtro degli ordini salvati,
 * perché quello cancella: una riga scambiata per errore si recupera con una nuova sincronizzazione.
 */
const SOFTWARE_SERVICE_RE = /\bai\s+(?:sales\s+)?agent\b|\bagente\s+(?:di\s+vendita|ia|whatsapp)\b|\bchatbot\b/i;

export function idOf(value: string | { id?: string } | null | undefined): string | null {
  if (!value) return null;
  return typeof value === 'string' ? value : value.id || null;
}

function isoFromUnix(sec: number | null | undefined): string | null {
  return typeof sec === 'number' && sec > 0 ? new Date(sec * 1000).toISOString() : null;
}

function cap(text: string): string {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

/** Metodo di pagamento leggibile da `payment_method_details`. */
export function describePaymentMethod(charge: StripeChargeLike | null | undefined): {
  label: string | null;
  type: string | null;
} {
  const pmd = charge?.payment_method_details;
  if (!pmd?.type) return { label: null, type: null };
  if (pmd.type === 'card' && pmd.card) {
    const brand = pmd.card.brand ? cap(pmd.card.brand === 'amex' ? 'American Express' : pmd.card.brand) : 'Carta';
    const cardText = `${brand}${pmd.card.last4 ? ` •••• ${pmd.card.last4}` : ''}${pmd.card.country ? ` (${pmd.card.country})` : ''}`;
    const wallet = pmd.card.wallet?.type;
    if (wallet === 'apple_pay') return { label: `Apple Pay · ${cardText}`, type: 'apple_pay' };
    if (wallet === 'google_pay') return { label: `Google Pay · ${cardText}`, type: 'google_pay' };
    if (wallet === 'link') return { label: `Link · ${cardText}`, type: 'link' };
    return { label: cardText, type: 'card' };
  }
  const named: Record<string, string> = {
    klarna: 'Klarna',
    afterpay_clearpay: 'Afterpay / Clearpay',
    affirm: 'Affirm',
    paypal: 'PayPal',
    link: 'Link',
    revolut_pay: 'Revolut Pay',
    amazon_pay: 'Amazon Pay',
    sepa_debit: 'Addebito SEPA',
    bancontact: 'Bancontact',
    ideal: 'iDEAL',
    eps: 'EPS',
    giropay: 'giropay',
    sofort: 'Sofort',
    mobilepay: 'MobilePay',
    satispay: 'Satispay',
    alipay: 'Alipay',
    wechat_pay: 'WeChat Pay',
    customer_balance: 'Bonifico bancario',
  };
  return { label: named[pmd.type] || cap(pmd.type.replace(/_/g, ' ')), type: pmd.type };
}

/** ID ordine deterministico per vendite Stripe esterne: stesso oggetto Stripe = stesso ordine. */
export function externalOrderId(source: OrderSalesSource, canonicalStripeId: string, createdSec?: number): string {
  const prefix = source === 'whatsapp_concierge_stripe' ? 'NLM-CONC' : 'NLM-STRP';
  const date = new Date((createdSec && createdSec > 0 ? createdSec : 0) * 1000 || Date.now())
    .toISOString()
    .slice(0, 10)
    .replace(/-/g, '');
  const hash = crypto.createHash('sha256').update(canonicalStripeId).digest('hex').slice(0, 6).toUpperCase();
  return `${prefix}-${date}-${hash}`;
}

export function resolveSalesSource(
  metadata: Record<string, string>,
  paymentLinkId: string | null,
): OrderSalesSource {
  if (metadata.source === 'whatsapp_concierge' || metadata.whatsapp) return 'whatsapp_concierge_stripe';
  if (paymentLinkId) return 'stripe_payment_link';
  return 'stripe_other';
}

function inferGuestsFromText(text: string): number | null {
  const pax = text.match(/\b(\d{1,2})\s*(?:persone|persona|guests?|pax|ospiti|people)\b/i);
  if (pax) return Number(pax[1]);
  const mult = text.match(/(?:^|\s)[x×]\s*(\d{1,2})\b/i);
  if (mult) return Number(mult[1]);
  return null;
}

function lineName(item: StripeLineItemLike): string {
  const product = item.price?.product;
  const fromProduct = product && typeof product !== 'string' ? product.name || '' : '';
  return (fromProduct || item.description || 'Prenotazione Nightlife Milan').trim();
}

/** Converte importi della valuta presentata in centesimi EUR, residuo all'ultima riga. */
function scaleToEur(amounts: number[], eurTotal: number, presentmentTotal: number): number[] {
  if (presentmentTotal <= 0 || amounts.length === 0) return amounts.map(() => 0);
  const scaled = amounts.map((a) => Math.round((a * eurTotal) / presentmentTotal));
  const diff = eurTotal - scaled.reduce((s, v) => s + v, 0);
  scaled[scaled.length - 1] += diff;
  return scaled;
}

function readCustomFields(session: StripeCheckoutSessionLike | null): Array<{ label: string; value: string }> {
  return (session?.custom_fields || [])
    .map((f) => {
      const value = f.text?.value || f.numeric?.value || f.dropdown?.value || '';
      return { label: f.label?.custom || f.key || 'Campo', value: String(value || '').trim() };
    })
    .filter((f) => f.value);
}

type BuildInput = {
  session?: StripeCheckoutSessionLike | null;
  paymentIntent?: StripePaymentIntentLike | null;
  charge?: StripeChargeLike | null;
  paymentLink?: StripePaymentLinkLike | null;
  nowIso?: string;
  /**
   * 15 dic 2026: cambio BCE «1 unità della valuta presentata = X EUR» del giorno del pagamento,
   * letto da stripeExternalSync quando Stripe non dà né `currency_conversion` né l'importo in EUR
   * della balance transaction. Senza, un incasso in GBP finiva salvato come centesimi EUR.
   */
  fxToEur?: number | null;
};

/** Converte un importo in unità minime della valuta presentata in centesimi EUR. */
function presentmentMinorToEurCents(minor: number, currency: string, fxToEur: number): number {
  return Math.round(minorUnitsToDisplayNumber(minor, currency) * fxToEur * 100);
}

/** Valuta presentata per 1 EUR (stessa convenzione del checkout del sito e di Stripe `fx_rate`). */
function presentmentPerEur(presentmentMinor: number, currency: string, eurCents: number): number {
  if (presentmentMinor <= 0 || eurCents <= 0) return 1;
  const rate = minorUnitsToDisplayNumber(presentmentMinor, currency) / (eurCents / 100);
  return Number.isFinite(rate) && rate > 0 ? Math.round(rate * 1e6) / 1e6 : 1;
}

/** Importo lordo in EUR della balance transaction, se Stripe ha già convertito l'incasso in euro. */
function settledEurFromCharge(charge: StripeChargeLike | null): number | null {
  const btx = charge?.balance_transaction;
  if (!btx || typeof btx !== 'object') return null;
  if (String(btx.currency || '').toLowerCase() !== 'eur') return null;
  return typeof btx.amount === 'number' && btx.amount > 0 ? Math.round(btx.amount) : null;
}

function resolveStatus(input: BuildInput, charge: StripeChargeLike | null): SinglePassOrderStatus {
  const { session, paymentIntent: pi } = input;
  if (charge?.refunded) return 'cancelled';
  if (pi?.status === 'succeeded' || session?.payment_status === 'paid') return 'paid';
  if (session?.payment_status === 'no_payment_required' && session.status === 'complete') return 'paid';
  if (pi?.status === 'canceled') return 'cancelled';
  if (session?.status === 'expired') return 'expired';
  if (pi?.last_payment_error) return 'payment_failed';
  return 'awaiting_payment';
}

/** Telefono scritto al checkout, solo se ha il prefisso internazionale: senza prefisso non è affidabile. */
function internationalPhoneDigits(raw: string | null | undefined): string {
  const clean = (raw || '').trim();
  if (!/^(\+|00)/.test(clean)) return '';
  const digits = clean.replace(/\D/g, '').replace(/^00/, '');
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : '';
}

/**
 * Numero del cliente sull'ordine. `metadata.whatsapp` è la chat da cui è nato il link, `metadata.telefono`
 * è quello scritto da chi paga: se è di un'altra persona vale il suo, altrimenti due amici che pagano
 * dalla stessa chat finiscono in una scheda sola. Solo a pagamento fatto: su un link ancora aperto resta
 * la chat, così solleciti e blocchi continuano a guardare il numero giusto.
 */
export function resolveExternalOrderPhone(
  metadata: Record<string, string>,
  paid: boolean,
  stripePhone?: string | null,
): string {
  const chat = (metadata.whatsapp || '').replace(/\D/g, '');
  if (!chat) return (stripePhone || '').trim();
  const own = paid ? internationalPhoneDigits(metadata.telefono) : '';
  return own && own.slice(-9) !== chat.slice(-9) ? `+${own}` : `+${chat}`;
}

/** Chat WhatsApp da cui è nato il link dell'ordine (può essere di un'altra persona); vuota se non c'è. */
export function orderChatDigits(order: Pick<SinglePassOrder, 'stripe'>): string {
  return (order.stripe?.metadata?.whatsapp || '').replace(/\D/g, '');
}

/**
 * Costruisce l'ordine CRM da oggetti Stripe già espansi. Restituisce null se non c'è nulla
 * da registrare (es. sessione del checkout del sito, che ha già il suo ordine).
 */
export function buildExternalOrderFromStripe(input: BuildInput): SinglePassOrder | null {
  const session = input.session || null;
  const pi =
    input.paymentIntent ||
    (session && typeof session.payment_intent === 'object' ? session.payment_intent : null);
  const charge =
    input.charge || (pi && typeof pi.latest_charge === 'object' ? pi.latest_charge : null) || null;
  const plinkObj: Partial<StripePaymentLinkLike> | null =
    input.paymentLink ||
    (session && session.payment_link && typeof session.payment_link === 'object'
      ? (session.payment_link as Partial<StripePaymentLinkLike>)
      : null);
  const paymentLinkId = idOf(session?.payment_link as string | { id?: string } | null) || plinkObj?.id || null;

  const metadata: Record<string, string> = {
    ...(plinkObj?.metadata || {}),
    ...(pi?.metadata || {}),
    ...(session?.metadata || {}),
  };
  if (metadata.order_id?.startsWith('NLM-SP-') || session?.client_reference_id?.startsWith('NLM-SP-')) {
    return null;
  }

  const canonicalId = paymentLinkId || session?.id || pi?.id;
  if (!canonicalId) return null;
  const effectiveSec = Math.max(session?.created || 0, pi?.created || 0, charge?.created || 0);
  if (effectiveSec > 0 && effectiveSec < NLM_CRM_MIN_ORDER_UNIX) {
    return null;
  }
  const source = resolveSalesSource(metadata, paymentLinkId);
  const createdSec = session?.created || pi?.created || charge?.created || 0;
  const orderId = externalOrderId(source, canonicalId, createdSec);
  const nowIso = input.nowIso || new Date().toISOString();

  // Righe e importi
  const rawLines = session?.line_items?.data?.length
    ? session.line_items.data
    : plinkObj?.line_items?.data?.length
      ? plinkObj.line_items.data
      : [];
  // Servizi venduti a terzi (pubblicità, sponsorizzazioni) o link marcati crm=escludi: fuori dal CRM.
  const saleTexts = [
    metadata.evento,
    metadata.prodotto,
    metadata.servizio,
    pi?.description,
    ...rawLines.map((l) => lineName(l)),
  ];
  if (
    isCrmExcludedMetadata(metadata) ||
    isNonNightlifeSaleText(...saleTexts) ||
    saleTexts.some((t) => Boolean(t) && SOFTWARE_SERVICE_RE.test(String(t)))
  ) {
    return null;
  }
  const presentmentCurrency = (
    session?.currency || pi?.currency || charge?.currency || rawLines[0]?.currency || 'eur'
  ).toUpperCase();
  const presentmentTotal =
    session?.amount_total ?? pi?.amount_received ?? pi?.amount ??
    rawLines.reduce((s, l) => s + (l.amount_total || 0), 0);
  const conversion = session?.currency_conversion;
  const convertedFromEur =
    conversion?.source_currency?.toLowerCase() === 'eur' && typeof conversion.amount_total === 'number';
  // Ordine di affidabilità per l'importo in euro di un incasso in valuta estera: conversione Stripe
  // del Checkout, importo EUR scritto dal bot, lordo EUR della balance transaction, cambio BCE del
  // giorno passato dal sync. Solo se mancano tutti resta l'importo presentato (comportamento storico).
  const metaEurTotal = Number(metadata.eur_total_cents) || 0;
  const settledEur = presentmentCurrency === 'EUR' ? null : settledEurFromCharge(charge);
  const fxToEur =
    typeof input.fxToEur === 'number' && Number.isFinite(input.fxToEur) && input.fxToEur > 0 ? input.fxToEur : null;
  let eurTotal: number;
  let eurKnown = true;
  if (convertedFromEur) eurTotal = Number(conversion!.amount_total);
  else if (presentmentCurrency === 'EUR') eurTotal = presentmentTotal;
  else if (metaEurTotal > 0) eurTotal = metaEurTotal;
  else if (settledEur) eurTotal = settledEur;
  else if (fxToEur) eurTotal = presentmentMinorToEurCents(presentmentTotal, presentmentCurrency, fxToEur);
  else {
    eurTotal = presentmentTotal;
    eurKnown = false;
  }

  const linePresentment = rawLines.map((l) => l.amount_total ?? l.amount_subtotal ?? 0);
  const lineEur =
    presentmentCurrency === 'EUR' && !convertedFromEur
      ? linePresentment
      : scaleToEur(linePresentment, eurTotal, linePresentment.reduce((s, v) => s + v, 0));
  const isFeeLine = (line: StripeLineItemLike, eurAmount: number): boolean => {
    const name = lineName(line);
    const unitEur = Math.round(eurAmount / Math.max(1, line.quantity || 1));
    const isReservationFeeRow =
      !isHolidayMeta &&
      unitEur <= 10_000 &&
      RESERVATION_FEE_ROW_RE.test(name) &&
      !VENUE_SPEND_ROW_RE.test(name);
    return FEE_LINE_RE.test(name) || PURE_FEE_DISCLAIMER_RE.test((line.description || '').trim()) || isReservationFeeRow;
  };

  const venueFromMeta =
    metadata.locale && !LANGUAGE_CODE_RE.test(metadata.locale) ? metadata.locale.trim() : '';
  const eventName = (metadata.evento || metadata.prodotto || '').trim();
  const eventDate =
    parseEventDateToIso(metadata.data_evento, new Date((createdSec || Date.now() / 1000) * 1000)) ||
    parseEventDateToIso(eventName, new Date((createdSec || Date.now() / 1000) * 1000));
  const guests = Number.parseInt(metadata.persone || '', 10);

  const isHolidayMeta =
    metadata.capodanno === 'true' ||
    eventDate === '2026-12-31' ||
    HOLIDAY_META_RE.test(`${eventName} ${metadata.data_evento || ''}`);

  const items: SinglePassOrderItem[] = [];
  let baseCents = 0;
  let feeCents = 0;
  let presentmentFeeMinor = 0;
  rawLines.forEach((line, idx) => {
    const name = lineName(line);
    const eur = lineEur[idx] || 0;
    const qty = Math.max(1, line.quantity || 1);
    if (isFeeLine(line, eur)) {
      feeCents += eur;
      presentmentFeeMinor += linePresentment[idx] || 0;
      return;
    }
    baseCents += eur;
    items.push({
      skuId: `stripe-line-${idx + 1}`,
      venueId: 'club-event',
      venueName: venueFromMeta || name,
      eventSlug: 'concierge',
      category: 'club-entry',
      title: name,
      arrivalTime: metadata.orario || '',
      guestsPerUnit: 1,
      totalGuests: qty,
      unitBaseCents: Math.round(eur / qty),
      unitFeeCents: 0,
      unitTotalCents: Math.round(eur / qty),
      feeRate: 0,
      quantity: qty,
      lineBaseCents: eur,
      lineFeeCents: 0,
      lineTotalCents: eur,
      ...(eventDate ? { eventDate } : {}),
      ...(metadata.data_evento ? { eventDateLabel: metadata.data_evento.slice(0, 120) } : {}),
    });
  });

  if (items.length === 0) {
    const firstRawName = rawLines[0] ? lineName(rawLines[0]) : '';
    const title = (eventName || firstRawName || pi?.description || 'Pagamento Stripe').trim();
    const isFeeOnlyLines = rawLines.length > 0 && feeCents > 0 && baseCents === 0;
    const total = isFeeOnlyLines ? feeCents : rawLines.length ? baseCents : eurTotal;
    if (!isFeeOnlyLines) baseCents = total;
    const itemQty = Number.isFinite(guests) && guests > 0 ? guests : Math.max(1, rawLines[0]?.quantity || 1);
    items.push({
      skuId: 'stripe-payment',
      venueId: 'club-event',
      venueName: venueFromMeta || title,
      eventSlug: 'concierge',
      category: 'club-entry',
      title,
      arrivalTime: metadata.orario || '',
      guestsPerUnit: 1,
      totalGuests: itemQty,
      unitBaseCents: isFeeOnlyLines ? 0 : total,
      unitFeeCents: isFeeOnlyLines ? Math.round(total / Math.max(1, rawLines[0]?.quantity || 1)) : 0,
      unitTotalCents: Math.round(total / Math.max(1, rawLines[0]?.quantity || 1)),
      feeRate: 0,
      quantity: Math.max(1, rawLines[0]?.quantity || 1),
      lineBaseCents: isFeeOnlyLines ? 0 : total,
      lineFeeCents: isFeeOnlyLines ? total : 0,
      lineTotalCents: total,
      ...(eventDate ? { eventDate } : {}),
    });
  }

  const feeRate = feeCents > 0 && baseCents > 0 ? Math.round((feeCents / baseCents) * 100) / 100 : 0;
  const inferredGuests = inferGuestsFromText(eventName || items[0]?.title || '');
  const headcount =
    Number.isFinite(guests) && guests > 0
      ? guests
      : inferredGuests && inferredGuests > 0 && items.length === 1 && items[0].quantity === 1
        ? inferredGuests
        : items.reduce((s, i) => s + i.totalGuests, 0);

  // Cliente
  const details = session?.customer_details || null;
  const billing = charge?.billing_details || null;
  const customFields = readCustomFields(session);
  const nameField = customFields.find((f) => /nome|name|nom/i.test(f.label));
  const fullName =
    (details?.name || billing?.name || nameField?.value || metadata.cliente || metadata.customer_name || '').trim() ||
    'Cliente Stripe';
  const realEmail = (details?.email || session?.customer_email || billing?.email || pi?.receipt_email || '').trim();
  const email = realEmail || `no-email-${orderId.toLowerCase()}@concierge.nightlifemilan.local`;
  const status = resolveStatus(input, charge);
  const whatsapp = resolveExternalOrderPhone(
    metadata,
    status === 'paid' || Boolean(charge?.refunded),
    details?.phone || billing?.phone,
  );
  const country = (details?.address?.country || billing?.address?.country || '').toUpperCase() || undefined;
  const normalizedMetaLang = normalizeSpokenLanguageToIso(metadata.lingua);
  const languageRaw = (
    normalizedMetaLang ||
    (metadata.locale && LANGUAGE_CODE_RE.test(metadata.locale) ? metadata.locale : '') ||
    session?.locale ||
    'it'
  ).slice(0, 2).toLowerCase();
  const locale = (SUPPORTED_ORDER_LOCALES.has(languageRaw) ? languageRaw : 'en') as LocaleCode;

  const method = describePaymentMethod(charge);
  const livemode = Boolean(session?.livemode ?? pi?.livemode ?? true);
  const piId = pi?.id || idOf(session?.payment_intent as string | null) || null;
  const paidAt = status === 'paid' ? isoFromUnix(charge?.created) || isoFromUnix(pi?.created) || nowIso : null;

  const stripeSettlement = parseStripeBalanceTransaction(charge?.balance_transaction, nowIso);

  const stripe: OrderStripeDetails = {
    checkoutSessionId: session?.id || null,
    paymentIntentId: piId,
    paymentLinkId,
    chargeId: charge?.id || null,
    customerId: idOf(session?.customer as string | null) || idOf(pi?.customer as string | null),
    receiptUrl: charge?.receipt_url || null,
    dashboardUrl: piId
      ? `https://dashboard.stripe.com/${livemode ? '' : 'test/'}payments/${piId}`
      : session?.id
        ? `https://dashboard.stripe.com/${livemode ? '' : 'test/'}checkout/sessions/${session.id}`
        : null,
    paymentMethodLabel: method.label,
    paymentMethodType: method.type,
    linkCreatedAt: isoFromUnix(session?.created) || isoFromUnix(pi?.created),
    linkUrl: session?.url || plinkObj?.url || null,
    expiresAt: isoFromUnix(session?.expires_at),
    refundedCents: charge?.amount_refunded || 0,
    refundedAt: charge?.refunded ? nowIso : null,
    livemode,
    metadata: Object.fromEntries(Object.entries(metadata).map(([k, v]) => [k, String(v).slice(0, 450)])),
    ...(customFields.length ? { customFields } : {}),
    ...(stripeSettlement ? { settlement: stripeSettlement } : {}),
  };

  return {
    id: orderId,
    accessPin: crypto.createHash('sha256').update(orderId).digest('hex').slice(0, 6).toUpperCase(),
    memberId: `mbr_ext_${crypto.createHash('sha256').update(realEmail || whatsapp || orderId).digest('hex').slice(0, 12)}`,
    status,
    createdAt: isoFromUnix(createdSec) || nowIso,
    updatedAt: nowIso,
    paidAt,
    locale,
    customer: {
      fullName: fullName.slice(0, 120),
      email,
      whatsapp,
      age: Number.parseInt(metadata.eta || '', 10) || 0,
      ...(country ? { country } : {}),
      spokenLanguages: [LANGUAGE_NAMES[languageRaw] || languageRaw.toUpperCase()],
      ...(metadata.note ? { dietaryNotes: metadata.note.slice(0, 450) } : {}),
    },
    items,
    totalHeadcount: headcount,
    subtotalBaseCents: baseCents,
    feeRate,
    feeCents,
    totalCents: baseCents + feeCents,
    currency: 'eur',
    presentmentCurrency,
    presentmentSubtotalMinor: Math.max(0, presentmentTotal - presentmentFeeMinor),
    presentmentFeeMinor,
    presentmentTotalMinor: presentmentTotal,
    fxRate:
      presentmentCurrency === 'EUR'
        ? 1
        : convertedFromEur && conversion?.fx_rate && Number(conversion.fx_rate) > 0
          ? Number(conversion.fx_rate)
          : eurKnown
            ? presentmentPerEur(presentmentTotal, presentmentCurrency, eurTotal)
            : 1,
    fxTimestamp: nowIso,
    stripeSessionId: session?.id || null,
    stripePaymentIntentId: piId,
    stripeCheckoutUrl: session?.url || plinkObj?.url || null,
    whatsappGroupStatus: 'scheduled_dec_20',
    whatsappGroupInviteUrl: null,
    confirmationEmailSentAt: 'skipped_external_stripe',
    emailDeliveryError: null,
    staffEmailSentAt: null,
    staffEmailError: null,
    ...(status === 'payment_failed' && pi?.last_payment_error
      ? {
          failedAt: isoFromUnix(pi.created) || nowIso,
          lastPaymentError: {
            at: isoFromUnix(pi.created) || nowIso,
            code: pi.last_payment_error.code,
            declineCode: pi.last_payment_error.decline_code,
            type: pi.last_payment_error.type,
            message: (pi.last_payment_error.message || 'Pagamento rifiutato').slice(0, 240),
            paymentIntentId: piId,
            source: 'gateway_sync' as const,
          },
        }
      : {}),
    salesSource: source,
    eventDate: eventDate || null,
    feeIncludedInLineItems: feeCents === 0,
    stripe,
    ...(venueFromMeta || eventName
      ? {
          operational: {
            ...(venueFromMeta ? { venueName: venueFromMeta } : {}),
            ...(eventName ? { eventName } : {}),
            ...(eventDate ? { eventDate } : {}),
            updatedAt: nowIso,
          },
        }
      : {}),
  };
}

/**
 * Unisce l'ordine ricostruito da Stripe con quello già salvato: Stripe aggiorna stato, importi e
 * pagamento; i campi di lavoro del CRM (biglietto, documenti, campi operativi, note, anagrafica
 * corretta a mano) restano quelli dell'operatore.
 */
/**
 * Peso dello stato quando più oggetti Stripe (le sessioni di uno stesso Payment Link) portano allo
 * stesso ordine: pagato > rimborsato > in attesa > annullato > fallito > scaduto.
 */
function externalStatusWeight(order: SinglePassOrder): number {
  if (order.status === 'paid') return 5;
  if (order.status === 'cancelled' && (order.paidAt || (order.stripe?.refundedCents || 0) > 0)) return 4;
  if (order.status === 'awaiting_payment') return 3;
  if (order.status === 'cancelled') return 2;
  if (order.status === 'payment_failed') return 1;
  return 0;
}

function sameStripeObject(existing: SinglePassOrder, fresh: SinglePassOrder): boolean {
  const a = existing.stripe;
  const b = fresh.stripe;
  if (!a || !b) return false;
  return Boolean(
    (b.checkoutSessionId && b.checkoutSessionId === a.checkoutSessionId) ||
      (b.paymentIntentId && b.paymentIntentId === a.paymentIntentId) ||
      (b.chargeId && b.chargeId === a.chargeId),
  );
}

/**
 * Vero se la lettura `fresh` viene da un altro oggetto Stripe (un'altra sessione dello stesso link)
 * e non deve sovrascrivere l'ordine: lo stato più avanzato vince sempre, a parità resta quello già
 * salvato. Così la sincronizzazione dà lo stesso risultato in qualunque ordine legga le sessioni
 * (prima un link con una sessione rimborsata e una scaduta cambiava stato a ogni clic).
 * Lo stesso oggetto Stripe passa sempre: pagato → rimborsato, aperto → scaduto restano possibili.
 */
export function shouldIgnoreOtherStripeObject(existing: SinglePassOrder | null, fresh: SinglePassOrder): boolean {
  if (!existing) return false;
  if (sameStripeObject(existing, fresh)) return false;
  const hasStripeObject = Boolean(
    existing.stripe?.checkoutSessionId || existing.stripe?.paymentIntentId || existing.stripe?.chargeId,
  );
  const wExisting = externalStatusWeight(existing);
  const wFresh = externalStatusWeight(fresh);
  if (wFresh > wExisting) return false;
  if (wFresh < wExisting) return true;
  // Stesso peso: un link mai aperto (nessuna sessione salvata) prende la prima sessione; poi resta fermo.
  return hasStripeObject;
}

export function mergeExternalOrder(existing: SinglePassOrder | null, fresh: SinglePassOrder): SinglePassOrder {
  if (!existing) return fresh;
  const keepPaid = existing.status === 'paid' && fresh.status !== 'cancelled';
  const keepAccounting = Boolean(existing.accountingEditedAt);
  return {
    ...fresh,
    accessPin: existing.accessPin,
    memberId: existing.memberId,
    createdAt: existing.createdAt < fresh.createdAt ? existing.createdAt : fresh.createdAt,
    status: keepPaid ? 'paid' : fresh.status,
    paidAt: existing.paidAt || fresh.paidAt,
    customer: existing.customerEditedAt ? existing.customer : fresh.customer,
    ...(existing.customerEditedAt ? { customerEditedAt: existing.customerEditedAt } : {}),
    ...(keepAccounting
      ? {
          items: existing.items,
          subtotalBaseCents: existing.subtotalBaseCents,
          feeCents: existing.feeCents,
          feeRate: existing.feeRate,
          totalCents: existing.totalCents,
          feeIncludedInLineItems: existing.feeIncludedInLineItems,
          accountingEditedAt: existing.accountingEditedAt,
        }
      : {}),
    eventDate: existing.operational?.eventDate ?? existing.eventDate ?? fresh.eventDate,
    fulfillment: existing.fulfillment,
    operational: existing.operational || fresh.operational,
    documents: existing.documents,
    bankTransfer: existing.bankTransfer,
    opsAlertAt: existing.opsAlertAt,
    whatsappGroupStatus: existing.whatsappGroupStatus,
    whatsappGroupInviteUrl: existing.whatsappGroupInviteUrl,
    stripe: {
      ...existing.stripe,
      ...fresh.stripe,
      refundId: fresh.stripe?.refundId || existing.stripe?.refundId || null,
      refundedAt: existing.stripe?.refundedAt || fresh.stripe?.refundedAt || null,
      refundedCents: Math.max(existing.stripe?.refundedCents || 0, fresh.stripe?.refundedCents || 0),
      paymentMethodLabel: fresh.stripe?.paymentMethodLabel || existing.stripe?.paymentMethodLabel || null,
      receiptUrl: fresh.stripe?.receiptUrl || existing.stripe?.receiptUrl || null,
      checkoutSessionId: fresh.stripe?.checkoutSessionId || existing.stripe?.checkoutSessionId || null,
      paymentIntentId: fresh.stripe?.paymentIntentId || existing.stripe?.paymentIntentId || null,
      chargeId: fresh.stripe?.chargeId || existing.stripe?.chargeId || null,
      settlement: fresh.stripe?.settlement
        ? {
            ...(existing.stripe?.settlement?.refundFeeAdjustmentMinor !== undefined &&
            fresh.stripe.settlement.refundFeeAdjustmentMinor === undefined
              ? {
                  refundFeeAdjustmentMinor: existing.stripe.settlement.refundFeeAdjustmentMinor,
                  refundCheckedForCents: existing.stripe.settlement.refundCheckedForCents,
                }
              : {}),
            ...fresh.stripe.settlement,
          }
        : existing.stripe?.settlement || null,
      payout: fresh.stripe?.payout || existing.stripe?.payout || null,
    },
  };
}

export function parseStripeBalanceTransaction(
  btx: string | StripeBalanceTransactionLike | null | undefined,
  nowIso = new Date().toISOString(),
): OrderStripeSettlement | null {
  if (!btx || typeof btx !== 'object' || !btx.id) return null;
  const currency = String(btx.currency || 'eur').trim().toLowerCase();
  const grossMinor = typeof btx.amount === 'number' && Number.isFinite(btx.amount) ? Math.round(btx.amount) : 0;
  const feeMinor = typeof btx.fee === 'number' && Number.isFinite(btx.fee) ? Math.round(btx.fee) : 0;
  const netMinor =
    typeof btx.net === 'number' && Number.isFinite(btx.net) ? Math.round(btx.net) : grossMinor - feeMinor;
  const exchangeRate =
    typeof btx.exchange_rate === 'number' && Number.isFinite(btx.exchange_rate) && btx.exchange_rate > 0
      ? btx.exchange_rate
      : null;
  const feeDetails: StripeSettlementFeeDetail[] = Array.isArray(btx.fee_details)
    ? btx.fee_details
        .filter((fd) => fd && typeof fd.amount === 'number')
        .map((fd) => ({
          type: String(fd.type || 'stripe_fee'),
          amountMinor: Math.round(fd.amount || 0),
          currency: String(fd.currency || currency).toLowerCase(),
          ...(fd.description ? { description: String(fd.description).slice(0, 160) } : {}),
        }))
    : [];

  return {
    balanceTransactionId: String(btx.id),
    currency,
    grossMinor,
    feeMinor,
    netMinor,
    exchangeRate,
    balanceStatus: String(btx.status || 'pending'),
    createdAt: typeof btx.created === 'number' && btx.created > 0 ? new Date(btx.created * 1000).toISOString() : null,
    availableOn:
      typeof btx.available_on === 'number' && btx.available_on > 0
        ? new Date(btx.available_on * 1000).toISOString()
        : null,
    ...(feeDetails.length > 0 ? { feeDetails } : {}),
    syncedAt: nowIso,
  };
}
