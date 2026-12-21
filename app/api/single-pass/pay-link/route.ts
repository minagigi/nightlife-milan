import { NextResponse } from 'next/server';
import { NO_STORE_HEADERS, checkOriginOrReject, sanitizeSinglePassLocale } from '@/lib/single-pass/apiHelpers';
import { CURRENT_TERMS_VERSION } from '@/lib/single-pass/mandateCopy35';
import { isExSoldOut3112PayLinkSession } from '@/lib/capodanno/soldOutPricesVisibleNye';
import {
  getPayLinkSession,
  isPayLinkSessionId,
  readPayLinkCustomer,
  recordPayLinkAcceptance,
} from '@/lib/single-pass/payLink';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE_HEADERS });

export async function POST(request: Request) {
  const rejected = checkOriginOrReject(request);
  if (rejected) return rejected;

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const session = body?.session;
  if (!isPayLinkSessionId(session)) return json({ error: 'INVALID_SESSION' }, 400);
  if (body?.acceptedTerms !== 'yes' || body?.termsVersion !== CURRENT_TERMS_VERSION) {
    return json({ error: 'TERMS' }, 400);
  }
  const { customer, invalid } = readPayLinkCustomer(body.details);
  if (invalid.length) return json({ error: 'FIELDS', fields: invalid }, 400);

  const s = await getPayLinkSession(session);
  const hostedUrl = s?.url?.startsWith('https://checkout.stripe.com/') ? s.url : null;
  if (!s || s.status !== 'open' || !(s.clientSecret || hostedUrl)) return json({ error: 'CLOSED' }, 409);
  if (isExSoldOut3112PayLinkSession(s.metadata, s.lines)) {
    return json({ error: 'CLOSED' }, 409);
  }

  const saved = await recordPayLinkAcceptance(
    session,
    {
      at: new Date().toISOString(),
      version: CURRENT_TERMS_VERSION,
      locale: sanitizeSinglePassLocale(body.locale),
    },
    customer,
  );
  // No stored evidence, no payment.
  if (!saved) return json({ error: 'RETRY' }, 502);
  // Hosted URLs only serve links created before 4 December 2026.
  return json(s.clientSecret ? { clientSecret: s.clientSecret } : { url: hostedUrl });
}
