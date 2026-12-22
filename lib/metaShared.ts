/**
 * Pixel Meta di nightlifemilan.com (22 dic 2026): parti comuni a browser e server.
 * Pixel nel Business Manager «Axel MilanoDisco», account pubblicitario «Nightlife Milan».
 */
export const META_PIXEL_ID = '1530072455683852';

/** Eventi che il browser può specchiare sul server. Purchase non c'è: parte solo dal server. */
export const META_MIRRORED_EVENTS = [
  'Contact',
  'Lead',
  'XceedClick',
  'AddToCart',
  'ViewCart',
  'InitiateCheckout',
  'AddPaymentInfo',
] as const;
export type MetaMirroredEvent = (typeof META_MIRRORED_EVENTS)[number];

const STANDARD_EVENTS: ReadonlySet<string> = new Set([
  'Contact',
  'Lead',
  'AddToCart',
  'InitiateCheckout',
  'AddPaymentInfo',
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
  /(^|\/)(thank-you|account|crm|analytics|checkout\/pay|booking\/success)(\/|$)/i;
const SAFE_QUERY_RE = /^(utm_[a-z_]+|fbclid|gclid|gbraid|wbraid|gad_source|gad_campaignid|srsltid|ttclid)$/i;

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
