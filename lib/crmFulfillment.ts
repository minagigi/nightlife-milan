// Gestione post-vendita: "devo acquistare il biglietto" -> "acquistato, da inviare" -> "inviato al cliente".
// Avviso operativo (email staff + WhatsApp titolare) solo alla vera transizione a pagato, mai in backfill.
import { sendDirectAdminEmail } from '@/lib/emailTransport';
import { daysUntilEvent } from '@/lib/eventDateParse';
import { customerIdForOrder } from '@/lib/crmIdentity';
import { enqueueWhatsappOutboxItem } from '@/lib/crmWhatsappOutbox';
import { scheduleMetaPurchase } from '@/lib/metaCapi';
import { createCrmBlobJsonIfAbsent, saveOrder } from '@/lib/single-pass/store';
import { formatMinorCurrency } from '@/lib/single-pass/currency';
import type {
  OrderFulfillmentDetails,
  OrderFulfillmentStatus,
  OrderFulfillmentSupplier,
  SinglePassOrder,
} from '@/lib/single-pass/types';

export const OPS_ALERT_EMAILS = ['minagigi@gmail.com', 'staff@nightlifemilan.com'] as const;
export const OWNER_WHATSAPP_DIGITS = '393884314964';
const OPS_ALERT_PREFIX = 'crm/v1/ops-alerts/';
const HISTORIC_WITHOUT_DATE_DAYS = 45;
const ALERT_MAX_AGE_MS = 48 * 60 * 60 * 1000;

export const FULFILLMENT_LABELS: Record<OrderFulfillmentStatus, { label: string; tone: string }> = {
  da_acquistare: { label: 'Biglietto da acquistare', tone: 'urgent' },
  acquistato_da_inviare: { label: 'Acquistato, da inviare al cliente', tone: 'warn' },
  inviato_cliente: { label: 'Inviato al cliente', tone: 'ok' },
  prenotazione_confermata: { label: 'Prenotazione confermata (lavoro fatto)', tone: 'ok' },
  rifiutata_location: { label: 'Rifiutata dalla location e rimborsata', tone: 'urgent' },
  non_richiesto: { label: 'Nessun acquisto necessario', tone: 'muted' },
  annullato: { label: 'Annullato o rimborsato', tone: 'muted' },
  completato_storico: { label: 'Evento passato, archiviato', tone: 'muted' },
};

const HOLIDAY_OR_FULL_EVENT_RE =
  /\b(?:capodanno|31\s*[/.-]\s*12|31\s+dicembre|new\s*year|\bnye\b|silvester|r[eé]veillon|nochevieja|natale|25\s*[/.-]\s*12|25\s+dicembre|christmas|cenone|gran\s+gal[aà]|single\s*pass|world\s+winter\s+week)\b/i;

const FULL_TICKET_DINNER_TABLE_RE =
  /\b(?:bigliett[oi]|tickets?|billets?|entradas?|prevendit[ae]|spending\s+budget|minimum\s+spend(?:ing)?|bronze|silver|gold|super\s*priv[eé]|bottigli[ae]|bottles?|cena\s+completa|cena\s+servita|cena\s+cantata|royal\s+buffet|all[- ]night|dinner\s+plac[eé]e)\b/i;

const RESERVATION_ONLY_ITEM_RE =
  /\b(?:(?:booking|concierge|reservation|service|agency)\s*fee|servizio\s+(?:di\s+)?concierg(?:e|erie)?(?:\s*(?:&|e)\s*booking)?|quota\s+(?:di\s+)?prenotazione|solo\s+prenotazione|tavolo\s+d['’]appoggio|prenotazione\s+(?:aperitivo|cena|ristorante|tavolo)|(?:table|dinner|aperitivo|restaurant|vip\s+table|guest\s*list)\s+(?:reservation|booking)|pay(?:ment)?\s+at\s+(?:the\s+)?(?:venue|club|restaurant|table|door)|pagamento\s+(?:al\s+locale|in\s+loco|al\s+tavolo|alla\s+cassa))\b/i;

const ONLINE_FEE_ONLY_META_RE =
  /online\s+pagat[ea]\s+solo\s+l[ea]\s+fee|only\s+(?:the\s+)?fees?\s+paid\s+online|(?:budget|cena|tavolo|dinner|table)[^.]{0,90}\bda\s+pagare\s+al\s+locale\b/i;

/**
 * Riconosce gli ordini in cui dobbiamo solo fare la prenotazione al locale (avendo incassato
 * unicamente booking/concierge fee, senza biglietti, cena completa o tavolo completo).
 */
export function isReservationOnlyOrder(order: SinglePassOrder): boolean {
  const explicitCost = order.fulfillment?.supplierCostCents;
  if (typeof explicitCost === 'number' && Number.isFinite(explicitCost) && explicitCost > 0) {
    return false;
  }

  const mode = order.fulfillment?.workMode;
  if (mode === 'solo_prenotazione') return true;
  if (mode === 'acquisto_completo') return false;
  if (
    order.fulfillment?.status === 'prenotazione_confermata' ||
    order.fulfillment?.status === 'rifiutata_location'
  ) {
    return true;
  }

  const meta = order.stripe?.metadata || {};
  if (meta.solo_prenotazione === 'true') return true;
  if (meta.solo_prenotazione === 'false') return false;

  if (order.id.startsWith('NLM-SP-') || (!order.salesSource || order.salesSource === 'website_checkout')) {
    return false;
  }

  if (meta.capodanno === 'true' || orderEventDate(order) === '2026-12-31') {
    return false;
  }

  // Se l'ordine esterno ha già `subtotalBaseCents === 0` e `feeCents > 0` (tutte le righe Stripe erano fee,
  // es. Luboš Garabik «CENA 2 + TAVOLO GOLD» con sole fee pagate online), è puro guadagno a 0 € verso il locale
  // anche se il titolo cita il tavolo Gold/Silver/Bronze da pagare in loco.
  if (order.subtotalBaseCents === 0 && order.feeCents > 0) {
    return true;
  }

  const combinedText = [
    meta.evento || '',
    meta.prodotto || '',
    meta.prenotazione_da_fare || '',
    order.operational?.eventName || '',
    ...order.items.map((i) => `${i.title} ${i.venueName}`),
  ].join(' ');

  if (HOLIDAY_OR_FULL_EVENT_RE.test(combinedText)) {
    return false;
  }

  if (ONLINE_FEE_ONLY_META_RE.test(meta.prenotazione_da_fare || '') || ONLINE_FEE_ONLY_META_RE.test(combinedText)) {
    return true;
  }

  if (FULL_TICKET_DINNER_TABLE_RE.test(combinedText)) {
    return false;
  }

  const effectiveGuests = Math.max(1, order.totalHeadcount || 1);
  const allItemsReservationFee =
    order.items.length > 0 &&
    order.items.every((item) => {
      const perGuestCents = Math.round(
        item.lineTotalCents / Math.max(effectiveGuests, item.totalGuests || 1, item.quantity || 1),
      );
      return RESERVATION_ONLY_ITEM_RE.test(item.title) && (item.unitTotalCents <= 15_000 || perGuestCents <= 10_000);
    });
  if (allItemsReservationFee) return true;

  if (
    (meta.prenotazione_fissa === 'true' || Boolean(meta.prenotazione_da_fare)) &&
    order.items.every((item) => {
      const perGuestCents = Math.round(
        item.lineTotalCents / Math.max(effectiveGuests, item.totalGuests || 1, item.quantity || 1),
      );
      return item.unitTotalCents <= 10_000 || perGuestCents <= 10_000;
    })
  ) {
    return true;
  }

  if (order.subtotalBaseCents === 0 && order.feeCents > 0) {
    return true;
  }

  return false;
}

export function fulfillmentBadgeForOrder(
  order: SinglePassOrder,
  status: OrderFulfillmentStatus | null,
): { label: string; tone: string } | null {
  if (!status) return null;
  if (status === 'da_acquistare' && isReservationOnlyOrder(order)) {
    return { label: 'Prenotazione da fare al locale', tone: 'urgent' };
  }
  return FULFILLMENT_LABELS[status];
}

export const SUPPLIER_LABELS: Record<OrderFulfillmentSupplier, string> = {
  xceed: 'Xceed',
  portale_locale: 'Portale del locale',
  referente_locale: 'Referente del locale',
  lista_diretta: 'Lista diretta',
  altro: 'Altro',
};

export function orderEventDate(order: SinglePassOrder): string | null {
  return order.operational?.eventDate || order.eventDate || order.items.find((i) => i.eventDate)?.eventDate || null;
}

/** Stato operativo effettivo, anche per ordini pagati prima che esistesse il campo. */
export function effectiveFulfillmentStatus(
  order: SinglePassOrder,
  now: Date = new Date(),
): OrderFulfillmentStatus | null {
  if (order.status === 'cancelled' && order.paidAt) {
    return order.fulfillment?.status === 'rifiutata_location' ? 'rifiutata_location' : 'annullato';
  }
  if (order.status !== 'paid') return null;
  if (order.fulfillment?.status) {
    // Un "da acquistare" rimasto aperto dopo la serata non è più urgente: la serata è passata.
    if (order.fulfillment.status === 'da_acquistare') {
      const past = daysUntilEvent(orderEventDate(order), now);
      if (past !== null && past < -1) return 'completato_storico';
    }
    return order.fulfillment.status;
  }
  const days = daysUntilEvent(orderEventDate(order), now);
  if (days !== null) return days < 0 ? 'completato_storico' : 'da_acquistare';
  const paidMs = Date.parse(order.paidAt || order.createdAt) || now.getTime();
  return now.getTime() - paidMs > HISTORIC_WITHOUT_DATE_DAYS * 86_400_000 ? 'completato_storico' : 'da_acquistare';
}

export function netMarginCents(order: SinglePassOrder): number | null {
  const cost = order.fulfillment?.supplierCostCents;
  if (typeof cost !== 'number') return null;
  return order.totalCents - (order.stripe?.refundedCents || 0) - cost;
}

export {
  VENUE_PAYOUT_LABELS,
  allocateOrderVenuePayoutItems,
  effectiveOrderAgencyFeeCents,
  netCollectedOrderCents,
  resolveOrderVenuePayout,
  summarizeVenuePayouts,
  type AllocatedVenuePayoutItem,
  type OrderVenuePayoutResolution,
  type VenuePayoutAmountSource,
  type VenuePayoutBreakdownRow,
  type VenuePayoutSummary,
} from '@/lib/crmVenuePayout';

export {
  DEFAULT_STRIPE_DESTINATIONS_BY_CURRENCY,
  NIGHTLIFE_STRIPE_ACCOUNT_ID,
  computeStripeFeeEurCents,
  formatPayoutDestinationLabel,
  formatRomeDateFromIso,
  formatSettlementMinorCurrency,
  isDirectBankTransferWithoutStripe,
  isFeeLedgerEligibleOrder,
  isTransferredOrMaturedLifecycle,
  matchesFeeEarningsSubFilter,
  resolveOrderFeeEarnings,
  summarizeFeeEarnings,
  type CurrencySettlementBreakdown,
  type FeeEarningsSubFilter,
  type FeeEarningsSummary,
  type FeeOrderKind,
  type FeePayoutBatchRow,
  type OrderFeeEarningsRow,
  type OrderTransferResolution,
  type StripeFeeSource,
  type StripeTransferLifecycle,
} from '@/lib/crmFeeEarnings';

export function isOpsAlertSuppressed(
  order: SinglePassOrder,
  opts: { silentBackfill?: boolean; now?: Date } = {},
): boolean {
  const now = opts.now || new Date();
  if (opts.silentBackfill) return true;
  if (order.stripe?.livemode === false && process.env.NODE_ENV === 'production') return true;
  const days = daysUntilEvent(orderEventDate(order), now);
  if (days !== null && days < 0) return true;
  const paidMs = Date.parse(order.paidAt || '') || now.getTime();
  return now.getTime() - paidMs > ALERT_MAX_AGE_MS;
}

function formatEur(cents: number): string {
  return new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(cents / 100);
}

/**
 * 15 dic 2026: importi di un ordine per lo staff. Se il cliente ha pagato in un'altra valuta
 * (es. GBP dal Concierge) si mostrano prima gli importi originali e poi il controvalore in euro:
 * «£1.200,00 (≈ 1.403,40 €)», «quota £1.000,00 + servizio £200,00».
 */
export function orderAmountTextsIt(order: SinglePassOrder): {
  foreign: boolean;
  total: string;
  base: string;
  fee: string | null;
  zero: string;
} {
  const cur = String(order.presentmentCurrency || 'EUR').toUpperCase();
  const presTotal = Number(order.presentmentTotalMinor) || 0;
  if (cur !== 'EUR' && presTotal > 0) {
    const presFee = Math.max(0, Number(order.presentmentFeeMinor) || 0);
    const presBase =
      Number(order.presentmentSubtotalMinor) > 0 && Number(order.presentmentSubtotalMinor) + presFee === presTotal
        ? Number(order.presentmentSubtotalMinor)
        : Math.max(0, presTotal - presFee);
    return {
      foreign: true,
      total: `${formatMinorCurrency(presTotal, cur, 'it')} (≈ ${formatEur(order.totalCents)})`,
      base: formatMinorCurrency(presBase, cur, 'it'),
      fee: presFee > 0 ? formatMinorCurrency(presFee, cur, 'it') : null,
      zero: formatMinorCurrency(0, cur, 'it'),
    };
  }
  return {
    foreign: false,
    total: formatEur(order.totalCents),
    base: formatEur(order.subtotalBaseCents),
    fee: order.feeCents ? formatEur(order.feeCents) : null,
    zero: formatEur(0),
  };
}

export function orderHeadline(order: SinglePassOrder): string {
  const venue = order.operational?.venueName || order.items[0]?.venueName || 'Locale';
  const event = order.operational?.eventName || order.items[0]?.title || '';
  return event && event !== venue ? `${venue} / ${event}` : venue;
}

export function buildOpsAlertEmail(order: SinglePassOrder, customerUrl: string): {
  subject: string;
  html: string;
  text: string;
} {
  const subject = `🔴 [ACQUISTARE BIGLIETTO] ${order.customer.fullName} — ${orderHeadline(order)} (${orderAmountTextsIt(order).total})`;
  const date = orderEventDate(order) || 'data da confermare';
  const channel =
    order.salesSource === 'whatsapp_concierge_stripe'
      ? 'Link Stripe del Concierge WhatsApp'
      : order.salesSource === 'stripe_payment_link'
        ? 'Link di pagamento Stripe'
        : order.salesSource === 'stripe_other'
          ? 'Pagamento Stripe'
          : order.salesSource === 'bank_transfer_direct'
            ? 'Bonifico'
            : order.salesSource === 'xceed_external'
              ? 'Xceed'
              : order.salesSource === 'venue_direct'
                ? 'Pagato al locale'
                : 'Checkout del sito';
  const lines = order.items.map((i) => `${i.quantity} x ${i.title} (${i.venueName})`);
  const amounts = orderAmountTextsIt(order);
  const text = [
    `Nuova vendita pagata: va acquistato il biglietto o confermata la prenotazione al locale.`,
    ``,
    `Cliente: ${order.customer.fullName}`,
    `WhatsApp: ${order.customer.whatsapp || '-'}`,
    `Email: ${order.customer.email.endsWith('.local') ? '-' : order.customer.email}`,
    `Evento: ${orderHeadline(order)} · ${date}`,
    `Persone: ${order.totalHeadcount}`,
    `Cosa: ${lines.join('; ')}`,
    `Totale incassato: ${amounts.total} (quota ${amounts.base} + servizio ${amounts.fee || amounts.zero})`,
    `Canale: ${channel}`,
    `Ordine: ${order.id}`,
    ``,
    `Scheda cliente: ${customerUrl}`,
  ].join('\n');
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.55;color:#0A0A0C">${text
    .split('\n')
    .map((l) => (l ? `<p style="margin:0 0 6px">${l.replace(/</g, '&lt;')}</p>` : '<br>'))
    .join('')}<p><a href="${customerUrl}" style="display:inline-block;background:#D9381E;color:#FFFFFF;padding:12px 18px;text-decoration:none;font-weight:bold">Apri la scheda cliente</a></p></div>`;
  return { subject, html, text };
}

function siteOrigin(): string {
  return (process.env.APP_URL || 'https://nightlifemilan.com').replace(/\/+$/, '');
}

/**
 * Da chiamare quando un ordine diventa pagato. Imposta lo stato operativo e, se la vendita
 * è nuova e non in backfill, manda l'avviso una sola volta (marker atomico su Blob).
 */
export async function onOrderPaid(
  order: SinglePassOrder,
  opts: { silentBackfill?: boolean; skipMeta?: boolean; now?: Date } = {},
): Promise<SinglePassOrder> {
  const now = opts.now || new Date();
  const nowIso = now.toISOString();
  // Anche in modalità silenziosa: il bot registra così i pagamenti dei suoi link. I doppioni li ferma
  // Meta (stesso event_id entro 48 ore) e buildPurchaseEvent scarta gli incassi più vecchi di 47 ore.
  if (!opts.skipMeta) await scheduleMetaPurchase(order, now);
  let current = order;
  if (!current.fulfillment) {
    const status = effectiveFulfillmentStatus(current, now) || 'da_acquistare';
    const fulfillment: OrderFulfillmentDetails = { status, updatedAt: nowIso };
    current = await saveOrder({ ...current, fulfillment, updatedAt: nowIso });
  }
  if (current.opsAlertAt || current.fulfillment?.status !== 'da_acquistare') return current;
  if (isOpsAlertSuppressed(current, opts)) return current;

  const claimed = await createCrmBlobJsonIfAbsent(`${OPS_ALERT_PREFIX}${current.id}.json`, {
    orderId: current.id,
    at: nowIso,
  });
  if (!claimed) return current;

  const customerUrl = `${siteOrigin()}/it/crm/customer/${customerIdForOrder(current)}`;
  const mail = buildOpsAlertEmail(current, customerUrl);
  for (const to of OPS_ALERT_EMAILS) {
    await sendDirectAdminEmail({ to, ...mail, idempotencyKey: `ops-alert-${current.id}-${to}` });
  }
  // Il bot WhatsApp avvisa già il titolare quando incassa un suo link: niente doppio messaggio.
  if (current.salesSource !== 'whatsapp_concierge_stripe') {
    await enqueueWhatsappOutboxItem({
      kind: 'ops_alert',
      toDigits: OWNER_WHATSAPP_DIGITS,
      device: 'personale',
      text: `${mail.subject}\n${orderEventDate(current) || 'data da confermare'} · ${current.totalHeadcount} persone\n${customerUrl}`,
      orderId: current.id,
      customerId: customerIdForOrder(current),
    });
  }
  return saveOrder({ ...current, opsAlertAt: nowIso, updatedAt: nowIso });
}
