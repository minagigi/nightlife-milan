/**
 * Pixel Meta di nightlifemilan.com (22 dic 2026): parti comuni a browser e server.
 * Pixel nel Business Manager «Axel MilanoDisco», account pubblicitario «Nightlife Milan».
 */
export const META_PIXEL_ID = '1530072455683852';

/**
 * Eventi che il browser può specchiare sul server.
 * Purchase delle vendite parte solo dal server; dal browser è ammesso solo sulle pagine lista (isMetaListPath).
 */
export const META_MIRRORED_EVENTS = [
  'PageView',
  'Contact',
  'Lead',
  'XceedClick',
  'AddToCart',
  'ViewCart',
  'InitiateCheckout',
  'AddPaymentInfo',
  'Purchase',
] as const;
export type MetaMirroredEvent = (typeof META_MIRRORED_EVENTS)[number];

const STANDARD_EVENTS: ReadonlySet<string> = new Set([
  'PageView',
  'Contact',
  'Lead',
  'AddToCart',
  'InitiateCheckout',
  'AddPaymentInfo',
  'Purchase',
]);
export const isStandardMetaEvent = (name: string): boolean => STANDARD_EVENTS.has(name);

/** Nome evento del sito (GA4) -> evento Meta. purchase è escluso di proposito. */
export const META_EVENT_BY_SITE_EVENT: Readonly<Record<string, MetaMirroredEvent>> = {
  whatsapp_click: 'Contact',
  booking_form_submit: 'Lead',
  xceed_click: 'XceedClick',
  add_to_cart: 'AddToCart',
  view_cart: 'ViewCart',
  begin_checkout: 'InitiateCheckout',
  add_payment_info: 'AddPaymentInfo',
};

/**
 * Pagine evento dove mettersi in lista è la conversione delle campagne (Luigi, 25 dic 2026):
 * modulo compilato o clic su WhatsApp mandano a Meta Purchase, Lead e Contact insieme, una volta a persona.
 * Purchase vale 0 €: è un'iscrizione, non un incasso, e non deve gonfiare le vendite vere.
 */
const LIST_PATH_RE = /\/aston-circle-madison-[^/]*26-12-2026[^/]*\/?$/;
export const META_LIST_KEY = 'aston-26-12-2026';
export const META_LIST_EVENTS = ['Purchase', 'Lead', 'Contact'] as const satisfies readonly MetaMirroredEvent[];
export const isMetaListPath = (pathname: string): boolean => LIST_PATH_RE.test(pathname || '');
export const isMetaListSignup = (siteEvent: string, pathname: string): boolean =>
  (siteEvent === 'booking_form_submit' || siteEvent === 'whatsapp_click') && isMetaListPath(pathname);
export const metaListPurchaseData = (): MetaCustomData => ({
  value: 0,
  currency: 'EUR',
  content_name: 'Lista Aston 26/12/2026',
  content_category: 'lista',
});

export type MetaCustomData = {
  value?: number;
  currency?: string;
  num_items?: number;
  content_type?: 'product';
  content_ids?: string[];
  contents?: { id: string; quantity: number; item_price: number }[];
  content_name?: string;
  content_category?: string;
};

const SENSITIVE_PATH_RE =
  /(^|\/)(thank-you|account|crm|ingressi|analytics|checkout\/pay|booking\/success)(\/|$)/i;
const SAFE_QUERY_RE = /^(utm_[a-z_]+|fbclid|gclid|gbraid|wbraid|gad_source|gad_campaignid|srsltid|ttclid|_gl|(campaign|adset|ad)_id|placement|site_source_name|igshid|igsh|mibextid)$/i;

/** I cookie _fbp e _fbc durano 90 giorni, come quelli scritti da fbq. */
export const META_COOKIE_MAX_AGE = 90 * 24 * 60 * 60;
const FB_COOKIE_RE = /^fb\.\d\.\d{10,16}\.[A-Za-z0-9_-]{1,500}(\.[A-Za-z0-9_-]{1,20})?$/;
export function cleanFbCookie(raw?: string | null): string | undefined {
  return raw && FB_COOKIE_RE.test(raw) ? raw : undefined;
}

/**
 * Valore di _fbc per un arrivo da un'inserzione Meta, o undefined se non c'è nulla da scrivere.
 * Stesso clic = stesso valore (la data è quella del primo arrivo). fbclid va tenuto com'è, maiuscole comprese.
 */
export function buildFbc(search: string, current: string | undefined, nowMs: number): string | undefined {
  const fbclid = new URLSearchParams(search || '').get('fbclid');
  if (!fbclid || cleanFbCookie(current)?.split('.')[3] === fbclid) return undefined;
  return cleanFbCookie(`fb.1.${nowMs}.${fbclid}`);
}

/** Pagine il cui indirizzo può contenere id ordine o segreti di pagamento: fbq non deve vederle. */
export function isMetaSensitivePath(pathname: string): boolean {
  return SENSITIVE_PATH_RE.test(pathname || '');
}

/** true se fbq può leggere l'indirizzo così com'è (fbq manda a Meta l'URL completo). */
export function isMetaBrowserSafeUrl(pathname: string, search: string): boolean {
  if (isMetaSensitivePath(pathname)) return false;
  for (const key of new URLSearchParams(search || '').keys()) {
    if (!SAFE_QUERY_RE.test(key)) return false;
  }
  return true;
}

/** fbq manda anche la pagina di provenienza: se è una nostra pagina con id ordine, il browser non invia. */
export function isMetaSafeReferrer(referrer: string, hostname: string): boolean {
  if (!referrer) return true;
  try {
    const url = new URL(referrer);
    return url.hostname !== hostname || isMetaBrowserSafeUrl(url.pathname, url.search);
  } catch {
    return false;
  }
}
