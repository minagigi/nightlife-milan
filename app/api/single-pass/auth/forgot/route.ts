import { checkOriginOrReject, isValidEmail, jsonError, jsonOk, sanitizeSinglePassLocale } from '@/lib/single-pass/apiHelpers';
import { memberFromOrders, sendAccessEmail } from '@/lib/single-pass/accountAccess';
import { normalizeEmail } from '@/lib/single-pass/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

/** Same answer whether the email is known or not. */
export async function POST(request: Request) {
  const originReject = checkOriginOrReject(request);
  if (originReject) return originReject;
  const body = (await request.json().catch(() => null)) as { email?: string; locale?: string } | null;
  const email = normalizeEmail(String(body?.email || ''));
  if (!isValidEmail(email)) return jsonError('Invalid email', 'INVALID_EMAIL', 400);
  try {
    const member = await memberFromOrders(email);
    if (member && !(await sendAccessEmail(member, sanitizeSinglePassLocale(body?.locale)))) {
      return jsonError('Email not sent', 'INTERNAL_ERROR', 502);
    }
  } catch {
    return jsonError('Email not sent', 'INTERNAL_ERROR', 502);
  }
  return jsonOk({ sent: true });
}
