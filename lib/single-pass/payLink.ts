import { resolveStripeCredentials } from './stripe';

const API = 'https://api.stripe.com/v1/checkout/sessions';
const SESSION_RE = /^cs_(?:live|test)_[A-Za-z0-9]{10,200}$/;

export type PayLinkSession = {
  id: string;
  url: string | null;
  /** Set for sessions paid inside the site; the page charges it only after acceptance is stored. */
  clientSecret: string | null;
  paid: boolean;
  paymentMethods: string[];
  /** Where the receipt goes, known once paid. */
  email: string;
  /** Booking and customer data the concierge already has. */
  metadata: Record<string, string>;
  status: 'open' | 'complete' | 'expired';
  currency: string;
  amountTotal: number;
  lines: { name: string; description: string; quantity: number; amount: number }[];
};

export function isPayLinkSessionId(id: unknown): id is string {
  return typeof id === 'string' && SESSION_RE.test(id);
}

/** Only sessions created by the WhatsApp concierge may be opened from this page. */
export async function getPayLinkSession(id: string): Promise<PayLinkSession | null> {
  if (!isPayLinkSessionId(id)) return null;
  const creds = await resolveStripeCredentials();
  if (!creds) return null;
  const res = await fetch(
    `${API}/${id}?expand[]=line_items&expand[]=line_items.data.price.product`,
    { headers: { Authorization: `Bearer ${creds.secretKey}` }, cache: 'no-store' },
  );
  if (!res.ok) return null;
  const s = await res.json();
  if (s?.metadata?.source !== 'whatsapp_concierge') return null;
  return {
    id: s.id,
    url: typeof s.url === 'string' ? s.url : null,
    clientSecret:
      s.ui_mode === 'custom' && typeof s.client_secret === 'string'
        ? s.client_secret
        : null,
    paid: s.payment_status === 'paid',
    paymentMethods: Array.isArray(s.payment_method_types) ? s.payment_method_types : [],
    email: s.customer_details?.email || s.metadata.email || '',
    metadata: s.metadata,
    status: s.status,
    currency: String(s.currency || 'eur').toUpperCase(),
    amountTotal: Number(s.amount_total || 0),
    lines: (s.line_items?.data || []).map(
      (li: {
        description?: string;
        quantity?: number;
        amount_total?: number;
        price?: { product?: { name?: string; description?: string } };
      }) => ({
        name: li.price?.product?.name || li.description || '',
        description: li.price?.product?.description || '',
        quantity: li.quantity || 1,
        amount: li.amount_total || 0,
      }),
    ),
  };
}

const clip = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

/** Countries where addresses usually have no postal code. */
const NO_POSTCODE = new Set('AE AG AO AW BO BS BZ CW FJ GH HK IE JM KE KW MO PA QA SC UG'.split(' '));

export type PayLinkCustomer = Record<
  'fullName' | 'age' | 'country' | 'whatsapp' | 'email' | 'address' | 'postcode' | 'city' | 'taxId' | 'notes',
  string
>;

export function readPayLinkCustomer(raw: unknown): { customer: PayLinkCustomer; invalid: string[] } {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const customer: PayLinkCustomer = {
    fullName: clip(r.fullName, 120),
    age: clip(r.age, 3),
    country: clip(r.country, 2).toUpperCase(),
    whatsapp: clip(r.whatsapp, 30),
    email: clip(r.email, 200),
    address: clip(r.address, 300),
    postcode: clip(r.postcode, 20),
    city: clip(r.city, 100),
    taxId: clip(r.taxId, 40),
    notes: clip(r.notes, 450),
  };
  const age = Number(customer.age);
  const digits = customer.whatsapp.replace(/\D/g, '').length;
  const bad: Record<string, boolean> = {
    fullName: customer.fullName.length < 2,
    age: !/^\d{2}$/.test(customer.age) || age < 18,
    country: !/^[A-Z]{2}$/.test(customer.country),
    whatsapp: digits < 7 || digits > 18,
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(customer.email),
    address: customer.address.length < 3,
    postcode: customer.postcode.length < 2 && !NO_POSTCODE.has(customer.country),
    city: customer.city.length < 2,
  };
  return { customer, invalid: Object.keys(bad).filter((k) => bad[k]) };
}

/** Metadata names shared with the WhatsApp concierge and the CRM; "whatsapp" stays the chat number. */
const customerMetadata = (c: PayLinkCustomer): Record<string, string> => ({
  cliente: c.fullName,
  eta: c.age,
  paese: c.country,
  telefono: c.whatsapp,
  email: c.email,
  indirizzo_fatturazione: c.address,
  cap: c.postcode,
  citta: c.city,
  codice_fiscale: c.taxId,
  note: c.notes,
});

/** Acceptance is stored on the payment session before its URL or secret is released. */
export async function recordPayLinkAcceptance(
  id: string,
  evidence: { at: string; version: string; locale: string },
  customer?: PayLinkCustomer,
): Promise<boolean> {
  const creds = await resolveStripeCredentials();
  if (!creds || !isPayLinkSessionId(id)) return false;
  const body = new URLSearchParams({
    'metadata[terms_accepted_at]': evidence.at,
    'metadata[terms_version]': evidence.version,
    'metadata[terms_locale]': evidence.locale,
  });
  for (const [k, v] of Object.entries(customer ? customerMetadata(customer) : {})) body.set(`metadata[${k}]`, v);
  const res = await fetch(`${API}/${id}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${creds.secretKey}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body,
  });
  if (!res.ok) return false;
  const saved = await res.json();
  return saved?.metadata?.terms_accepted_at === evidence.at;
}
