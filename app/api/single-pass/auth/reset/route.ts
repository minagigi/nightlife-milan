import { checkOriginOrReject, jsonError, jsonOk } from '@/lib/single-pass/apiHelpers';
import { applySessionCookie, createSessionToken, hashPassword, readPasswordResetToken } from '@/lib/single-pass/auth';
import { getMemberByEmail, saveMember } from '@/lib/single-pass/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const originReject = checkOriginOrReject(request);
  if (originReject) return originReject;
  const body = (await request.json().catch(() => null)) as { token?: string; password?: string } | null;
  const password = String(body?.password || '').trim();
  if (password.length < 8 || password.length > 200) return jsonError('Invalid password', 'INVALID_PASSWORD', 400);
  const reset = readPasswordResetToken(body?.token);
  const member = reset ? await getMemberByEmail(reset.email) : null;
  if (!reset || !member || !reset.matches(member.passwordHash)) {
    return jsonError('Link invalid or expired', 'UNAUTHORIZED', 401);
  }
  const { salt, hash } = hashPassword(password);
  await saveMember({ ...member, passwordSalt: salt, passwordHash: hash, updatedAt: new Date().toISOString() });
  const response = jsonOk({ email: member.email });
  applySessionCookie(response, createSessionToken(member.email, member.id));
  return response;
}
