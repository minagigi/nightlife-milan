// Gestione post-vendita: "devo acquistare il biglietto" -> "acquistato, da inviare" -> "inviato al cliente".
// Avviso operativo (email staff + WhatsApp titolare) solo alla vera transizione a pagato, mai in backfill.
import { sendDirectAdminEmail } from '@/lib/emailTransport';
import { daysUntilEvent } from '@/lib/eventDateParse';
import { customerIdForOrder } from '@/lib/crmIdentity';
import { enqueueWhatsappOutboxItem } from '@/lib/crmWhatsappOutbox';
import { createCrmBlobJsonIfAbsent, saveOrder } from '@/lib/single-pass/store';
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
  non_richiesto: { label: 'Nessun acquisto necessario', tone: 'muted' },
  annullato: { label: 'Annullato o rimborsato', tone: 'muted' },
  completato_storico: { label: 'Evento passato, archiviato', tone: 'muted' },
};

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
  if (order.status === 'cancelled' && order.paidAt) return 'annullato';
  if (order.status !== 'paid') return null;
  if (order.fulfillment?.status) return order.fulfillment.status;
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
  const subject = `🔴 [ACQUISTARE BIGLIETTO] ${order.customer.fullName} — ${orderHeadline(order)} (${formatEur(order.totalCents)})`;
  const date = orderEventDate(order) || 'data da confermare';
  const channel =
    order.salesSource === 'whatsapp_concierge_stripe'
      ? 'Link Stripe del Concierge WhatsApp'
      : order.salesSource === 'stripe_payment_link'
        ? 'Payment Link Stripe'
        : order.salesSource === 'stripe_other'
          ? 'Pagamento Stripe'
          : 'Checkout del sito';
  const lines = order.items.map((i) => `${i.quantity} x ${i.title} (${i.venueName})`);
  const text = [
    `Nuova vendita pagata: va acquistato il biglietto o confermata la prenotazione al locale.`,
    ``,
    `Cliente: ${order.customer.fullName}`,
    `WhatsApp: ${order.customer.whatsapp || '-'}`,
    `Email: ${order.customer.email.endsWith('.local') ? '-' : order.customer.email}`,
    `Evento: ${orderHeadline(order)} · ${date}`,
    `Persone: ${order.totalHeadcount}`,
    `Cosa: ${lines.join('; ')}`,
    `Totale incassato: ${formatEur(order.totalCents)} (quota ${formatEur(order.subtotalBaseCents)} + servizio ${formatEur(order.feeCents)})`,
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
  opts: { silentBackfill?: boolean; now?: Date } = {},
): Promise<SinglePassOrder> {
  const now = opts.now || new Date();
  const nowIso = now.toISOString();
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
