'use client';

import { isAnalyticsAllowed } from './analyticsBotGuard';
import { trackMetaSiteEvent } from './metaPixel';

/**
 * Tracking eventi lato client per Nightlife Milan:
 * 1. Google Analytics 4 (G-89JEXSWX80): per eventi contatti (whatsapp_click,
 *    xceed_click, booking_form_submit) e per l'intero percorso di acquisto
 *    (add_to_cart, view_cart, begin_checkout, add_payment_info, purchase,
 *    cart_abandoned).
 * 2. Contatori interni (/api/track): solo per whatsapp_click, xceed_click e
 *    booking_form_submit (nessuna nuova scrittura Blob sugli eventi carrello).
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const NLM_GA4_ID = 'G-89JEXSWX80';

const PURCHASED_IDS_STORAGE_KEY = 'nlm_ga4_purchased_ids_v1';
const FUNNEL_STATE_STORAGE_KEY = 'nlm_cart_funnel_v1';

let gtagScriptInjected = false;

export function ensureGoogleAnalyticsLoaded(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  // Bot e host di anteprima non caricano GA4 (vedi analyticsBotGuard).
  if (!isAnalyticsAllowed()) return;
  if (!window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer!.push(arguments);
    };
  }
  if (gtagScriptInjected) return;
  if (document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${NLM_GA4_ID}"]`)) {
    gtagScriptInjected = true;
    return;
  }
  gtagScriptInjected = true;
  window.gtag('js', new Date());
  window.gtag('config', NLM_GA4_ID);
  const s = document.createElement('script');
  s.src = `https://www.googletagmanager.com/gtag/js?id=${NLM_GA4_ID}`;
  s.async = true;
  const nonce =
    document.querySelector('meta[name="csp-nonce"]')?.getAttribute('content') ||
    document.querySelector<HTMLScriptElement>('script[nonce]')?.nonce ||
    undefined;
  if (nonce) s.nonce = nonce;
  document.head.appendChild(s);
}

export type AnalyticsEventName =
  | 'pageview'
  | 'whatsapp_click'
  | 'booking_form_submit'
  | 'xceed_click';

export type EcommerceEventName =
  | 'add_to_cart'
  | 'view_cart'
  | 'begin_checkout'
  | 'add_payment_info'
  | 'purchase'
  | 'cart_abandoned';

export interface Ga4EcommerceItem {
  item_id: string;
  item_name: string;
  item_category?: string;
  price: number;
  quantity: number;
}

export interface CartFunnelSnapshot {
  active: boolean;
  stage: 'cart' | 'checkout' | 'payment';
  valueEur: number;
  itemCount: number;
  orderId?: string;
  lastTouchMs: number;
  purchased: boolean;
  abandonedSent: boolean;
}

export function readCartFunnelSnapshot(): CartFunnelSnapshot | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(FUNNEL_STATE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CartFunnelSnapshot>;
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      active: Boolean(parsed.active),
      stage: parsed.stage === 'payment' ? 'payment' : parsed.stage === 'checkout' ? 'checkout' : 'cart',
      valueEur: Number(parsed.valueEur) || 0,
      itemCount: Number(parsed.itemCount) || 0,
      orderId: typeof parsed.orderId === 'string' ? parsed.orderId : undefined,
      lastTouchMs: Number(parsed.lastTouchMs) || Date.now(),
      purchased: Boolean(parsed.purchased),
      abandonedSent: Boolean(parsed.abandonedSent),
    };
  } catch {
    return null;
  }
}

export function writeCartFunnelSnapshot(next: CartFunnelSnapshot | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!next) {
      localStorage.removeItem(FUNNEL_STATE_STORAGE_KEY);
      return;
    }
    localStorage.setItem(FUNNEL_STATE_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
}

function hasPurchaseBeenTracked(orderId: string): boolean {
  if (typeof window === 'undefined' || !orderId) return false;
  try {
    const raw = localStorage.getItem(PURCHASED_IDS_STORAGE_KEY);
    const ids = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(ids) && ids.includes(orderId);
  } catch {
    return false;
  }
}

function markPurchaseTracked(orderId: string): void {
  if (typeof window === 'undefined' || !orderId) return;
  try {
    const raw = localStorage.getItem(PURCHASED_IDS_STORAGE_KEY);
    const prev = raw ? (JSON.parse(raw) as unknown) : [];
    const list = Array.isArray(prev) ? prev.filter((x): x is string => typeof x === 'string') : [];
    if (!list.includes(orderId)) {
      const next = [...list.slice(-49), orderId];
      localStorage.setItem(PURCHASED_IDS_STORAGE_KEY, JSON.stringify(next));
    }
  } catch {
    // ignore storage quota errors
  }
}

export function trackEvent(name: AnalyticsEventName, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === 'undefined') return;
  try {
    if (name !== 'pageview') {
      ensureGoogleAnalyticsLoaded();
      window.gtag?.('event', name, {
        ...params,
        transport_type: 'beacon',
      });
      const place = params.venue || params.event_slug || params.source;
      trackMetaSiteEvent(name, {
        content_category: window.location.pathname.split('/')[2] || 'home',
        ...(place ? { content_name: String(place) } : {}),
      });
    }

    const body = JSON.stringify({ name, params, path: window.location.pathname });
    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/track', body);
    } else {
      fetch('/api/track', { method: 'POST', body, keepalive: true }).catch(() => {});
    }
  } catch {
    // il tracking non deve mai rompere la UI
  }
}

/**
 * Conversioni avanzate (21 dic 2026): email e telefono del cliente passano a gtag
 * come user_data prima del purchase. Google li normalizza e li cifra (SHA-256) nel
 * browser: servono a Google Ads per abbinare l'acquisto al clic sull'annuncio anche
 * quando il cliente paga da un altro browser (link mandato su WhatsApp).
 */
export function setEnhancedConversionUserData(data: { email?: string; phone?: string }): void {
  if (typeof window === 'undefined') return;
  try {
    const email = (data.email || '').trim().toLowerCase();
    const digits = (data.phone || '').replace(/[^\d+]/g, '');
    const phone = digits ? (digits.startsWith('+') ? digits : `+${digits}`) : '';
    const userData: Record<string, string> = {};
    if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) userData.email = email;
    if (/^\+\d{8,15}$/.test(phone)) userData.phone_number = phone;
    if (!Object.keys(userData).length) return;
    ensureGoogleAnalyticsLoaded();
    window.gtag?.('set', 'user_data', userData);
  } catch {
    // il tracking non deve mai rompere la UI
  }
}

export function trackEcommerceEvent(
  name: EcommerceEventName,
  payload: {
    value: number;
    currency?: string;
    transaction_id?: string;
    payment_type?: string;
    order_id?: string;
    abandon_stage?: string;
    item_count?: number;
    items?: Ga4EcommerceItem[];
  },
): void {
  if (typeof window === 'undefined') return;
  try {
    if (name === 'purchase') {
      const txId = (payload.transaction_id || '').trim();
      if (!txId || hasPurchaseBeenTracked(txId)) return;
      markPurchaseTracked(txId);
    }
    ensureGoogleAnalyticsLoaded();
    window.gtag?.('event', name, {
      currency: payload.currency || 'EUR',
      value: Number((Number(payload.value) || 0).toFixed(2)),
      ...(payload.transaction_id ? { transaction_id: payload.transaction_id } : {}),
      ...(payload.payment_type ? { payment_type: payload.payment_type } : {}),
      ...(payload.order_id ? { order_id: payload.order_id } : {}),
      ...(payload.abandon_stage ? { abandon_stage: payload.abandon_stage } : {}),
      ...(typeof payload.item_count === 'number' ? { item_count: payload.item_count } : {}),
      ...(payload.items ? { items: payload.items } : {}),
      transport_type: 'beacon',
    });
    // Meta: purchase non è nella mappa, parte dal server quando l'ordine risulta pagato.
    trackMetaSiteEvent(name, {
      value: Number((Number(payload.value) || 0).toFixed(2)),
      currency: payload.currency || 'EUR',
      ...(typeof payload.item_count === 'number' ? { num_items: payload.item_count } : {}),
      ...(payload.items?.length
        ? {
            content_type: 'product' as const,
            content_ids: payload.items.map((i) => i.item_id),
            contents: payload.items.map((i) => ({ id: i.item_id, quantity: i.quantity, item_price: i.price })),
          }
        : {}),
    });
  } catch {
    // il tracking non deve mai rompere la UI
  }
}

/**
 * Passi intermedi del checkout (17 dic 2026). Prima di questi eventi tra
 * begin_checkout e add_payment_info non c'era niente: add_payment_info parte solo
 * quando l'ordine è già creato con carta completa, quindi non si vedeva dove si
 * fermavano i clienti.
 * - checkout_form_start: primo campo toccato nel checkout (una volta per carrello e sessione).
 * - checkout_pay_click: clic su «Completa ordine».
 * - checkout_blocked: invio fermato; reason = fields | card | api | network | empty_cart,
 *   fields = campi da correggere separati da virgola, code = codice errore API o carta.
 */
export type CheckoutStepEventName = 'checkout_form_start' | 'checkout_pay_click' | 'checkout_blocked';

export function trackCheckoutStep(
  name: CheckoutStepEventName,
  params: {
    value?: number;
    item_count?: number;
    reason?: 'fields' | 'card' | 'api' | 'network' | 'empty_cart';
    fields?: string;
    code?: string;
  } = {},
): void {
  if (typeof window === 'undefined') return;
  try {
    ensureGoogleAnalyticsLoaded();
    window.gtag?.('event', name, {
      currency: 'EUR',
      ...(typeof params.value === 'number' ? { value: Number(params.value.toFixed(2)) } : {}),
      ...(typeof params.item_count === 'number' ? { item_count: params.item_count } : {}),
      ...(params.reason ? { reason: params.reason } : {}),
      ...(params.fields ? { fields: params.fields.slice(0, 100) } : {}),
      ...(params.code ? { code: String(params.code).slice(0, 60) } : {}),
      transport_type: 'beacon',
    });
  } catch {
    // il tracking non deve mai rompere la UI
  }
}

const BEGIN_CHECKOUT_SENT_KEY = 'nlm_ga4_begin_checkout_sigs_v1';

/**
 * begin_checkout una volta per sessione e per contenuto del carrello: prima partiva a
 * ogni apertura della pagina (217 eventi da 87 utenti in 28 giorni).
 */
export function shouldSendBeginCheckout(signature: string): boolean {
  if (typeof window === 'undefined' || !signature) return false;
  try {
    const raw = sessionStorage.getItem(BEGIN_CHECKOUT_SENT_KEY);
    const list = raw ? (JSON.parse(raw) as unknown) : [];
    const sigs = Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string') : [];
    if (sigs.includes(signature)) return false;
    sessionStorage.setItem(BEGIN_CHECKOUT_SENT_KEY, JSON.stringify([...sigs.slice(-19), signature]));
    return true;
  } catch {
    return true;
  }
}
