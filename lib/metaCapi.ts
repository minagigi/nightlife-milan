import crypto from 'node:crypto';
import { after } from 'next/server';
import type { SinglePassOrder } from '@/lib/single-pass/types';
import { META_PIXEL_ID, cleanFbCookie, type MetaCustomData } from '@/lib/metaShared';

/**
 * API Conversions di Meta e vendite offline verso GA4 (22 dic 2026).
 * Segreti solo nelle variabili di Vercel: META_CAPI_TOKEN e GA4_API_SECRET. Senza, non parte nulla.
 */
const GRAPH_VERSION = 'v25.0';
const GA4_MEASUREMENT_ID = 'G-89JEXSWX80';
const SITE_ORIGIN = 'https://nightlifemilan.com';
const TIMEOUT_MS = 4000;
const HOUR_MS = 3_600_000;
/** Meta scarta i doppioni (stesso nome e id) per 48 ore: oltre le 47 non si rimanda nulla. */
export const PURCHASE_WINDOW_MS = 47 * HOUR_MS;
/** Limite di Meta per la data di un evento. */
export const MANUAL_SALE_WINDOW_MS = 7 * 24 * HOUR_MS - HOUR_MS;

export type MetaServerEvent = {
  event_name: string;
  event_time: number;
  event_id: string;
  action_source: 'website' | 'chat' | 'system_generated';
  event_source_url?: string;
  user_data: Record<string, string | string[]>;
  custom_data?: MetaCustomData & { order_id?: string; event_source?: 'crm'; lead_event_source?: string };
};

export const sha256 = (value: string): string => crypto.createHash('sha256').update(value).digest('hex');

export function normalizeEmail(raw?: string | null): string {
  const email = (raw || '').trim().toLowerCase();
  // «.local» è il segnaposto degli incassi Stripe senza email.
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && !email.endsWith('.local') ? email : '';
}

/** Solo cifre con prefisso internazionale, senza + né 00. */
export function normalizePhone(raw?: string | null): string {
  const digits = (raw || '').replace(/\D/g, '').replace(/^00/, '');
  return digits.length >= 8 && digits.length <= 15 ? digits : '';
}

const normalizeName = (raw: string): string => raw.toLowerCase().replace(/[^\p{L}\p{M}]/gu, '');

export function buildCustomerData(customer: {
  email?: string;
  whatsapp?: string;
  fullName?: string;
}): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  const email = normalizeEmail(customer.email);
  const phone = normalizePhone(customer.whatsapp);
  const names = (customer.fullName || '').trim().split(/\s+/).map(normalizeName).filter(Boolean);
  if (email) out.em = [sha256(email)];
  if (phone) out.ph = [sha256(phone)];
  if (names[0]) out.fn = [sha256(names[0])];
  if (names.length > 1) out.ln = [sha256(names.slice(1).join(''))];
  return out;
}

export { cleanFbCookie };

export type MetaSendResult = { ok: boolean; status: number; code?: number };

/** `lead_id` va scritto come numero, ma 17 cifre superano gli interi sicuri di JavaScript: si toglie solo l'apice. */
export const metaEventsBody = (events: MetaServerEvent[]): string =>
  JSON.stringify({ data: events }).replace(/"lead_id":"(\d{15,17})"/g, '"lead_id":$1');

export async function postMetaEvents(events: MetaServerEvent[], attempts = 3): Promise<MetaSendResult> {
  const token = (process.env.META_CAPI_TOKEN || '').trim();
  let last: MetaSendResult = { ok: false, status: 0 };
  // Solo in produzione: le anteprime di Vercel non devono contare vendite.
  if (!token || !events.length || process.env.VERCEL_ENV !== 'production') return last;
  const body = metaEventsBody(events);
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      const res = await fetch(`https://graph.facebook.com/${GRAPH_VERSION}/${META_PIXEL_ID}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (res.ok) return { ok: true, status: res.status };
      const err = (await res.json().catch(() => null)) as { error?: { code?: number; error_subcode?: number } } | null;
      // Solo codici: il testo dell'errore può contenere dati dell'evento.
      console.error('[meta-capi]', events[0].event_name, res.status, err?.error?.code, err?.error?.error_subcode);
      last = { ok: false, status: res.status, code: err?.error?.code };
      if (res.status < 500) return last;
    } catch (error) {
      last = { ok: false, status: 0 };
      console.error('[meta-capi]', events[0].event_name, error instanceof Error ? error.name : 'unknown');
    }
  }
  return last;
}

export const sendMetaEvents = async (events: MetaServerEvent[]): Promise<boolean> => (await postMetaEvents(events)).ok;

/** Costruisce il Purchase di un ordine pagato, o null se non va mandato. Funzione pura. */
export function buildPurchaseEvent(
  order: SinglePassOrder,
  opts: { now?: Date; manual?: boolean } = {},
): MetaServerEvent | null {
  const nowMs = (opts.now || new Date()).getTime();
  const paidMs = Date.parse(order.paidAt || '');
  if (order.status !== 'paid' || !Number.isFinite(paidMs) || !(order.totalCents > 0)) return null;
  if (nowMs - paidMs > (opts.manual ? MANUAL_SALE_WINDOW_MS : PURCHASE_WINDOW_MS)) return null;

  const attr = order.attribution;
  if (attr?.metaOptOut || order.stripe?.livemode === false) return null;
  const fromSite = order.id.startsWith('NLM-SP-') && !opts.manual;
  const userData: Record<string, string | string[]> = {
    ...buildCustomerData(order.customer),
    external_id: [sha256(order.memberId)],
  };
  // Lo user agent è tagliato a 200 caratteri sull'ordine: se è intero si manda, altrimenti no.
  const ua = attr?.userAgent && attr.userAgent.length < 200 ? attr.userAgent : '';
  const country = attr?.ipCountry?.trim().toLowerCase();
  if (country && /^[a-z]{2}$/.test(country)) userData.country = [sha256(country)];
  const fbp = cleanFbCookie(attr?.fbp);
  const fbc = cleanFbCookie(attr?.fbc);
  if (fbp) userData.fbp = fbp;
  if (fbc) userData.fbc = fbc;
  // Meta vuole lo user agent per gli eventi «website».
  const website = fromSite && Boolean(ua);
  if (website) userData.client_user_agent = ua;

  return {
    event_name: 'Purchase',
    event_time: Math.floor(Math.min(paidMs, nowMs) / 1000),
    event_id: `purchase.${order.id}`,
    action_source: website
      ? 'website'
      : order.salesSource === 'whatsapp_concierge_stripe'
        ? 'chat'
        : 'system_generated',
    ...(website ? { event_source_url: `${SITE_ORIGIN}/${order.locale}/checkout` } : {}),
    user_data: userData,
    custom_data: {
      value: Number((order.totalCents / 100).toFixed(2)),
      currency: 'EUR',
      order_id: order.id,
      content_type: 'product',
      content_ids: order.items.map((i) => i.skuId),
      contents: order.items.map((i) => ({
        id: i.skuId,
        quantity: i.quantity || 1,
        item_price: Number(((i.unitTotalCents || 0) / 100).toFixed(2)),
      })),
      num_items: order.items.reduce((n, i) => n + (i.quantity || 1), 0),
    },
  };
}

/** Purchase a Meta. Non lancia mai: un errore di tracciamento non deve toccare l'ordine. */
export async function sendMetaPurchase(
  order: SinglePassOrder,
  opts: { now?: Date; manual?: boolean } = {},
): Promise<boolean> {
  try {
    const event = buildPurchaseEvent(order, opts);
    return event ? await sendMetaEvents([event]) : false;
  } catch {
    return false;
  }
}

/** Come sendMetaPurchase, ma dopo la risposta al cliente: il pagamento non aspetta Meta. */
export async function scheduleMetaPurchase(order: SinglePassOrder, now: Date): Promise<void> {
  const run = () => sendMetaPurchase(order, { now });
  try {
    after(run);
  } catch {
    // Fuori da una richiesta (script, test) after() non esiste.
    await run();
  }
}

/** Vendita registrata a mano nel CRM -> GA4 `offline_purchase` (mai `purchase`: quello è solo del sito). */
export async function sendGa4OfflinePurchase(order: SinglePassOrder, now: Date = new Date()): Promise<boolean> {
  try {
    const secret = (process.env.GA4_API_SECRET || '').trim();
    const paidMs = Date.parse(order.paidAt || '');
    // Measurement Protocol accetta eventi fino a 72 ore prima.
    if (!secret || process.env.VERCEL_ENV !== 'production' || !Number.isFinite(paidMs) || now.getTime() - paidMs > 71 * HOUR_MS) return false;
    const seed = sha256(order.memberId);
    const email = normalizeEmail(order.customer.email);
    const phone = normalizePhone(order.customer.whatsapp);
    const res = await fetch(
      `https://www.google-analytics.com/mp/collect?measurement_id=${GA4_MEASUREMENT_ID}&api_secret=${encodeURIComponent(secret)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(TIMEOUT_MS),
        body: JSON.stringify({
          client_id: `${parseInt(seed.slice(0, 8), 16)}.${parseInt(seed.slice(8, 16), 16)}`,
          timestamp_micros: Math.min(paidMs, now.getTime()) * 1000,
          ...(email || phone
            ? {
                user_data: {
                  ...(email ? { sha256_email_address: [sha256(email)] } : {}),
                  ...(phone ? { sha256_phone_number: [sha256(`+${phone}`)] } : {}),
                },
              }
            : {}),
          events: [
            {
              name: 'offline_purchase',
              params: {
                transaction_id: order.id,
                currency: 'EUR',
                value: Number((order.totalCents / 100).toFixed(2)),
                sale_channel: order.externalSale?.channel || 'crm',
                engagement_time_msec: 1,
              },
            },
          ],
        }),
      },
    );
    return res.ok;
  } catch {
    return false;
  }
}
