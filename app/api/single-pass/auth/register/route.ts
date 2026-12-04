import crypto from 'node:crypto';
import {
  checkOriginOrReject,
  isValidEmail,
  isValidWhatsapp,
  jsonError,
  jsonOk,
  sanitizeSinglePassLocale,
  sanitizeWhatsapp,
} from '@/lib/single-pass/apiHelpers';
import { sendAccessEmail } from '@/lib/single-pass/accountAccess';
import { getMemberByEmail, normalizeEmail, saveMember } from '@/lib/single-pass/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const originReject = checkOriginOrReject(request);
  if (originReject) return originReject;

  let body: {
    fullName?: string;
    email?: string;
    whatsapp?: string;
    age?: number | string;
    locale?: string;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return jsonError('Invalid JSON payload', 'INVALID_JSON', 400);
  }

  const fullName = String(body.fullName || '').trim().slice(0, 120);
  const email = normalizeEmail(String(body.email || ''));
  const whatsapp = sanitizeWhatsapp(String(body.whatsapp || ''));
  const age = Number(body.age);

  const fieldErrors: Partial<Record<'fullName' | 'age' | 'whatsapp' | 'email', string>> = {};
  if (!fullName || fullName.length < 2) fieldErrors.fullName = 'INVALID_FULL_NAME';
  if (!Number.isFinite(age) || age < 18 || age > 99) fieldErrors.age = 'UNDER_18';
  if (!isValidWhatsapp(whatsapp)) fieldErrors.whatsapp = 'INVALID_WHATSAPP';
  if (!isValidEmail(email)) fieldErrors.email = 'INVALID_EMAIL';

  if (Object.keys(fieldErrors).length > 0) {
    const firstField = Object.keys(fieldErrors)[0] as keyof typeof fieldErrors;
    if (fieldErrors.fullName || fieldErrors.email || fieldErrors.whatsapp) {
      return jsonError(
        'Valid full name, email and WhatsApp number are required',
        'INVALID_CUSTOMER_DATA',
        400,
        { field: firstField, fieldErrors },
      );
    }
    return jsonError('Minimum age 18 is required', 'UNDER_18', 400, { field: 'age', fieldErrors });
  }

  // The email is unproven until its link is opened: no password, no session and no changes to an existing profile here.
  const nowIso = new Date().toISOString();
  const member =
    (await getMemberByEmail(email)) ||
    (await saveMember({
      id: `mbr_${crypto.randomBytes(6).toString('hex')}`,
      email,
      fullName,
      whatsapp,
      age,
      spokenLanguages: [],
      orderIds: [],
      createdAt: nowIso,
      updatedAt: nowIso,
    }));
  if (!(await sendAccessEmail(member, sanitizeSinglePassLocale(body.locale)).catch(() => false))) {
    return jsonError('Email not sent', 'INTERNAL_ERROR', 502);
  }
  return jsonOk({ sent: true });
}
