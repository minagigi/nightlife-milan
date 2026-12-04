import { resolveStripeCredentials } from './stripe';

const API = 'https://api.stripe.com/v1/checkout/sessions';
const SESSION_RE = /^cs_(?:live|test)_[A-Za-z0-9]{10,200}$/;

export type PayLinkSession = {
  id: string;
  url: string | null;
  /** Set for sessions paid inside the site; release it only after acceptance. */
  clientSecret: string | null;
  acceptedVersion: string | null;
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
    clientSecret: s.ui_mode === 'embedded' && typeof s.client_secret === 'string' ? s.client_secret : null,
    acceptedVersion: s.metadata.terms_accepted_at ? s.metadata.terms_version || null : null,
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

/** Acceptance is stored on the Stripe session before its URL is released. */
export async function recordPayLinkAcceptance(
  id: string,
  evidence: { at: string; version: string; locale: string },
): Promise<boolean> {
  const creds = await resolveStripeCredentials();
  if (!creds || !isPayLinkSessionId(id)) return false;
  const body = new URLSearchParams({
    'metadata[terms_accepted_at]': evidence.at,
    'metadata[terms_version]': evidence.version,
    'metadata[terms_locale]': evidence.locale,
  });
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
