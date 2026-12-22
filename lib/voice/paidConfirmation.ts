import { createCrmBlobJsonIfAbsent, getOrderById } from '@/lib/single-pass/store';
import { sendAttendeeEmail } from '@/lib/emailTransport';
import { enqueueWhatsappOutboxItem, normalizeWhatsappDigits } from '@/lib/crmWhatsappOutbox';
import { OWNER_WHATSAPP_DIGITS } from '@/lib/crmFulfillment';
import { formatEurFromCents } from '@/lib/single-pass/catalog';
import { orderChatDigits } from '@/lib/single-pass/stripeExternalSales';
import type { SinglePassOrder } from '@/lib/single-pass/types';

/** Marca dei link creati da Luis in chiamata: solo questi ricevono la conferma da qui (il bot conferma i suoi). */
export const VOICE_PAY_CHANNEL = 'chiamata_sito';

export const VOICE_FEE_NOTE = {
  it: 'Compenso riservato al servizio di conciergerie: consulenza personale, gestione della prenotazione e transazione. Non costituisce un acconto né un credito da spendere nel locale.',
  en: 'This fee is solely for our concierge service: personal advice, booking management and payment processing. It is neither a deposit nor credit to spend at the venue.',
} as const;

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] as string);

export function buildVoicePaidText(order: SinglePassOrder): { subject: string; text: string } {
  const it = order.locale === 'it';
  const eur = (cents: number) => formatEurFromCents(cents, it ? 'it' : 'en');
  const first = (order.customer.fullName || '').split(' ')[0];
  const items = order.items.map((i) => `• ${i.venueName}: ${i.title} × ${i.quantity}`);
  const text = it
    ? [
        `Ciao ${first}, pagamento ricevuto: grazie!`,
        `Ordine ${order.id}`,
        '',
        ...items,
        `Totale pagato: ${eur(order.totalCents)}`,
        '',
        VOICE_FEE_NOTE.it,
        '',
        'Il team ti scrive su WhatsApp con i dettagli per l’ingresso. Ti consigliamo di arrivare 30 minuti prima dell’orario indicato.',
        'Per qualsiasi cosa scrivici su WhatsApp: +39 351 912 7047.',
      ]
    : [
        `Hi ${first}, payment received: thank you!`,
        `Order ${order.id}`,
        '',
        ...items,
        `Total paid: ${eur(order.totalCents)}`,
        '',
        VOICE_FEE_NOTE.en,
        '',
        'The team will message you on WhatsApp with the entry details. Please arrive 30 minutes before the time on your booking.',
        'For anything else, message us on WhatsApp: +39 351 912 7047.',
      ];
  return {
    subject: it ? `Pagamento ricevuto · ${order.id}` : `Payment received · ${order.id}`,
    text: text.join('\n'),
  };
}

/** Dopo il pagamento di un link creato da Luis: conferma per email e su WhatsApp, una volta sola, e avviso a Luigi. */
export async function sendVoicePaidConfirmation(orderId: string): Promise<boolean> {
  const order = await getOrderById(orderId);
  if (!order || order.status !== 'paid') return false;
  if (!(await createCrmBlobJsonIfAbsent(`voice/v1/paid-confirm/${order.id}.json`, { at: new Date().toISOString() }))) {
    return false;
  }
  const { subject, text } = buildVoicePaidText(order);
  if (order.customer.email) {
    await sendAttendeeEmail({
      to: order.customer.email,
      subject,
      text,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5">${esc(text).replace(/\n/g, '<br>')}</div>`,
      from: 'Nightlife Milan <concierge@nightlifemilan.com>',
      replyTo: 'concierge@nightlifemilan.com',
      idempotencyKey: `voice-paid-${order.id}`,
    }).catch(() => null);
  }
  // La conferma torna nella chat o al numero della chiamata, come scritto nella pagina di ringraziamento.
  const digits = normalizeWhatsappDigits(orderChatDigits(order) || order.customer.whatsapp);
  if (digits) {
    await enqueueWhatsappOutboxItem({ kind: 'customer_message', toDigits: digits, device: 'secondo', text, orderId: order.id }).catch(
      () => null,
    );
  }
  // Il bot non conosce i link di Luis: l'avviso a Luigi parte da qui.
  await enqueueWhatsappOutboxItem({
    kind: 'ops_alert',
    toDigits: OWNER_WHATSAPP_DIGITS,
    device: 'personale',
    text: `Luis ha venduto in chiamata · ${order.id}\n${order.items.map((i) => `${i.venueName}: ${i.title} × ${i.quantity}`).join('\n')}\nTotale ${formatEurFromCents(order.totalCents, 'it')} · cliente +${digits}`,
    orderId: order.id,
  }).catch(() => null);
  return true;
}
