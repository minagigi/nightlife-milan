import { cookies } from 'next/headers';
import { hasCrmCookieSession, privateJson } from '@/lib/crmApiAuth';
import { assertSameOriginRequest } from '@/lib/crmAuthVault';
import {
  DOOR_COOKIE,
  INGRESSI_EVENTS,
  checkIn,
  collectTable,
  doorToken,
  findEvent,
  isDoorPin,
  isDoorToken,
  readCode,
  searchDoor,
  undoCheckIn,
} from '@/lib/ingressi';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

// ponytail: freno per istanza; con 10^8 PIN basta, un contatore condiviso serve solo se arrivano attacchi veri
const failures = { count: 0, since: 0 };

/** Porta della serata: PIN, lettura del QR, ricerca per nome. Nessun dato del CRM oltre a nome e tipo di ingresso. */
export async function POST(request: Request) {
  if (!assertSameOriginRequest(request)) return privateJson({ ok: false, error: 'ORIGINE' }, 403);
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (body?.action === 'pin') {
    const now = Date.now();
    if (now - failures.since > 60_000) Object.assign(failures, { count: 0, since: now });
    if (failures.count >= 20) return privateJson({ ok: false, error: 'ATTENDI' }, 429);
    if (!isDoorPin(body.pin)) {
      failures.count += 1;
      await new Promise((r) => setTimeout(r, 600));
      return privateJson({ ok: false, error: 'PIN' }, 401);
    }
    const res = privateJson({ ok: true }, 200);
    res.cookies.set(DOOR_COOKIE, doorToken(), { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 7 * 86_400 });
    return res;
  }
  if (!isDoorToken((await cookies()).get(DOOR_COOKIE)?.value) && !(await hasCrmCookieSession())) {
    return privateJson({ ok: false, error: 'ACCESSO' }, 401);
  }
  try {
    if (body?.action === 'cerca') {
      const event = findEvent(body.event) || INGRESSI_EVENTS[0];
      return privateJson({ ok: true, people: await searchDoor(event, String(body.q || '').slice(0, 80)) }, 200);
    }
    const code = readCode(body?.code);
    if (body?.action === 'incassa') {
      const done = await collectTable(code, body.paid !== false);
      return privateJson({ ok: done, ...(done ? {} : { error: 'TAVOLO' }) }, done ? 200 : 404);
    }
    if (body?.action === 'annulla') {
      await undoCheckIn(code);
      return privateJson({ ok: true }, 200);
    }
    const result = await checkIn(code, String(body?.by || '').slice(0, 40));
    return privateJson({ ok: true, result }, 200);
  } catch (error) {
    console.error('[porta]', error instanceof Error ? error.message : 'errore');
    return privateJson({ ok: false, error: 'RIPROVA' }, 503);
  }
}
