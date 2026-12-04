import { enqueueWhatsappOutboxItem } from '@/lib/crmWhatsappOutbox';
import { localePrefix } from '@/lib/i18n/locales';
import { formatEurFromCents } from './catalog';
import { formatMinorCurrency } from './currency';
import { fillCopy, getCustomerCopy35 } from './customerCopy35';
import { getMandateCopy35 } from './mandateCopy35';
import { createCrmBlobJsonIfAbsent, deleteCrmBlob } from './store';
import type { SinglePassOrder } from './types';

export function buildWhatsappReceipt(
  order: SinglePassOrder,
  baseUrl = (process.env.APP_URL || 'https://nightlifemilan.com').replace(/\/+$/, ''),
): string {
  const c = getCustomerCopy35(order.locale);
  const m = getMandateCopy35(order.locale);
  const eur = (cents: number) => formatEurFromCents(cents, order.locale);
  const paid =
    order.presentmentCurrency && order.presentmentCurrency !== 'EUR'
      ? formatMinorCurrency(order.presentmentTotalMinor, order.presentmentCurrency, order.locale)
      : eur(order.totalCents);
  return [
    fillCopy(c.waReceipt, { name: order.customer.fullName.split(' ')[0], total: paid, order: order.id }),
    '',
    ...order.items.map((i) => `• ${i.venueName}: ${i.title} × ${i.quantity} · ${i.arrivalTime} · ${eur(i.lineBaseCents)}`),
    '',
    `${m.venuePriceLabel}: ${eur(order.subtotalBaseCents)}`,
    `${m.bookingFeeLabel}: ${eur(order.feeCents)}`,
    `${m.totalLabel}: ${eur(order.totalCents)}`,
    `${c.pin}: ${order.accessPin}`,
    '',
    `${c.waArea} ${baseUrl}${localePrefix(order.locale)}/account?tab=forgot`,
    '',
    c.changeNotice,
  ].join('\n');
}

/**
 * Website purchases only: concierge links already get email and PDF from the WhatsApp concierge.
 * The marker makes webhook and return page queue one message between them.
 */
export async function queueWhatsappReceipt(order: SinglePassOrder): Promise<string | null> {
  if ((order.salesSource || 'website_checkout') !== 'website_checkout') return null;
  // Orders paid before this feature never get a late message.
  if (!order.paidAt || Date.now() - Date.parse(order.paidAt) > 24 * 3600_000) return null;
  const at = new Date().toISOString();
  const marker = `crm/v1/whatsapp-receipt/${order.id}.json`;
  if (!(await createCrmBlobJsonIfAbsent(marker, { orderId: order.id, at }))) return at;
  const queued = await enqueueWhatsappOutboxItem({
    kind: 'customer_message',
    toDigits: order.customer.whatsapp,
    device: 'secondo',
    text: buildWhatsappReceipt(order),
    orderId: order.id,
  }).catch(async (error) => {
    await deleteCrmBlob(marker).catch(() => {});
    throw error;
  });
  return queued.ok ? at : null;
}
