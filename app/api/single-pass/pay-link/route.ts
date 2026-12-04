import { NextResponse } from 'next/server';
import { localePrefix } from '@/lib/i18n/locales';
import { NO_STORE_HEADERS, checkOriginOrReject, sanitizeSinglePassLocale } from '@/lib/single-pass/apiHelpers';
import { resolveRequestOrigin } from '@/lib/single-pass/auth';
import { CURRENT_TERMS_VERSION } from '@/lib/single-pass/mandateCopy35';
import { getPayLinkSession, isPayLinkSessionId, recordPayLinkAcceptance } from '@/lib/single-pass/payLink';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const rejected = checkOriginOrReject(request);
  if (rejected) return rejected;

  const form = await request.formData().catch(() => null);
  const session = form?.get('session');
  const locale = sanitizeSinglePassLocale(form?.get('locale'));
  if (!isPayLinkSessionId(session)) {
    return NextResponse.json({ error: 'INVALID_SESSION' }, { status: 400, headers: NO_STORE_HEADERS });
  }
  const back = (code?: string) =>
    NextResponse.redirect(
      `${resolveRequestOrigin(request)}${localePrefix(locale)}/checkout/pay/${session}${code ? `?e=${code}` : ''}`,
      { status: 303, headers: NO_STORE_HEADERS },
    );

  if (form?.get('acceptedTerms') !== 'yes' || form?.get('termsVersion') !== CURRENT_TERMS_VERSION) {
    return back('terms');
  }
  const s = await getPayLinkSession(session);
  const hostedUrl = s?.url?.startsWith('https://checkout.stripe.com/') ? s.url : null;
  if (!s || s.status !== 'open' || !(s.clientSecret || hostedUrl)) {
    return back('closed');
  }
  const saved = await recordPayLinkAcceptance(session, {
    at: new Date().toISOString(),
    version: CURRENT_TERMS_VERSION,
    locale,
  });
  // No stored evidence, no payment.
  if (!saved) return back('retry');
  // The page now shows the payment form; hosted URLs only serve links created before 4 December 2026.
  if (s.clientSecret || !hostedUrl) return back();
  return NextResponse.redirect(hostedUrl, { status: 303, headers: NO_STORE_HEADERS });
}
