// Autenticazione delle rotte /api/crm/*: sessione CRM (cookie) per l'operatore nel browser,
// Bearer per il PC del Concierge (crm_sync.py). Il middleware non copre /api, quindi ogni rotta chiama qui.
import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { assertSameOriginRequest, verifyActiveNodeCrmSession } from '@/lib/crmAuthVault';
import { CRM_SESSION_COOKIE } from '@/lib/crmSession';

export function crmSyncSecret(): string {
  return ((process.env.CRM_SYNC_SECRET || '').trim() || (process.env.CRON_SECRET || '').trim());
}

export function verifyCrmMachineBearer(request: Request): boolean {
  const secret = crmSyncSecret();
  if (secret.length < 16) return false;
  const header = request.headers.get('authorization') || '';
  if (!header.startsWith('Bearer ')) return false;
  const given = crypto.createHash('sha256').update(header.slice(7).trim()).digest();
  const expected = crypto.createHash('sha256').update(secret).digest();
  return crypto.timingSafeEqual(given, expected);
}

export async function hasCrmCookieSession(): Promise<boolean> {
  const store = await cookies();
  return Boolean(await verifyActiveNodeCrmSession(store.get(CRM_SESSION_COOKIE)?.value));
}

function privateJson(body: unknown, status: number): NextResponse {
  const res = NextResponse.json(body, { status });
  res.headers.set('Cache-Control', 'private, no-store');
  res.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  return res;
}

/** null = autorizzato; altrimenti la risposta di errore da restituire. */
export async function requireCrmApiAccess(
  request: Request,
  opts: { allowMachine: boolean; mutating: boolean },
): Promise<NextResponse | null> {
  if (opts.allowMachine && verifyCrmMachineBearer(request)) return null;
  if (!(await hasCrmCookieSession())) return privateJson({ ok: false, error: 'UNAUTHORIZED' }, 401);
  if (opts.mutating && !assertSameOriginRequest(request)) {
    return privateJson({ ok: false, error: 'ORIGIN_FORBIDDEN' }, 403);
  }
  return null;
}

export { privateJson };
