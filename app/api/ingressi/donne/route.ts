import { cookies } from 'next/headers';
import { clientIpFromRequest } from '@/lib/clientIp';
import { privateJson } from '@/lib/crmApiAuth';
import { assertSameOriginRequest } from '@/lib/crmAuthVault';
import { loadIngressi, readCode } from '@/lib/ingressi';
import {
  WOMEN_COOKIE, guestPass, holderToken, nameGuest, readFullName, readHolder, readWomenInput, registerWomen, womenEvent, womenOpen, womenPasses, womenStatus,
} from '@/lib/ingressiDonne';
import { createMemoryRateLimiter } from '@/lib/memoryRateLimit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

// Larghi per connessione: con la rete mobile molte ragazze escono dallo stesso indirizzo.
const perIp = createMemoryRateLimiter({ windowMs: 10 * 60_000, maxPerKey: 20 });
const perIpLight = createMemoryRateLimiter({ windowMs: 10 * 60_000, maxPerKey: 120 });
const instance = createMemoryRateLimiter({ windowMs: 60_000, maxPerKey: 240, maxKeys: 1 });

/** Solo se il modulo è aperto e se ci sono ancora tavoli con bottiglia: nessun nome, uguale per tutti. */
export async function GET(request: Request) {
  const event = womenEvent(new URL(request.url).searchParams.get('e'));
  if (!event) return privateJson({ ok: false, error: 'EVENTO' }, 404);
  try {
    return Response.json({ ok: true, ...(await womenStatus(event)) }, { headers: { 'Cache-Control': 'public, max-age=0, s-maxage=20' } });
  } catch {
    return privateJson({ ok: false, error: 'RIPROVA' }, 503);
  }
}

export async function POST(request: Request) {
  if (!assertSameOriginRequest(request)) return privateJson({ ok: false, error: 'ORIGINE' }, 403);
  const text = await request.text();
  let body: Record<string, unknown> | null = null;
  try {
    body = text.length <= 2000 ? JSON.parse(text) : null;
  } catch {
    body = null;
  }
  if (!body || typeof body !== 'object') return privateJson({ ok: false, error: 'DATI' }, 400);
  const ip = clientIpFromRequest(request) || 'sconosciuto';
  const register = body.action === 'registra';
  if (!(register ? perIp : perIpLight).take(ip) || !instance.take('tutte')) return privateJson({ ok: false, error: 'ATTENDI' }, 429);
  try {
    if (body.action === 'nome') {
      const name = readFullName(body.name);
      if (!name) return privateJson({ ok: false, error: 'NOME' }, 400);
      const code = readCode(body.code);
      if ((await nameGuest(code, name)) === 'sconosciuto') return privateJson({ ok: false, error: 'CODICE' }, 404);
      // Se il nome c'era già (due tocchi, o link aperto da un'altra persona) vale quello scritto per primo.
      return privateJson({ ok: true, name: (await guestPass(code))?.name || name }, 200);
    }
    const event = womenEvent(body.event);
    if (!event) return privateJson({ ok: false, error: 'EVENTO' }, 404);
    const holder = readHolder((await cookies()).get(WOMEN_COOKIE)?.value);
    if (body.action === 'mie') {
      const passes = holder.startsWith(event.prefix) ? womenPasses((await loadIngressi(event)).tickets, holder) : null;
      return privateJson({ ok: Boolean(passes), passes }, 200);
    }
    if (!register) return privateJson({ ok: false, error: 'DATI' }, 400);
    // Campo invisibile: lo riempiono solo i programmi automatici.
    if (body.website) return privateJson({ ok: false, error: 'DATI' }, 400);
    if (!womenOpen(event)) return privateJson({ ok: false, error: 'CHIUSO' }, 409);
    const input = readWomenInput(body);
    if (typeof input === 'string') return privateJson({ ok: false, error: input }, 400);
    const { outcome, tickets } = await registerWomen(event, input, holder);
    if (outcome === 'gia' || outcome === 'pieno') return privateJson({ ok: false, error: outcome === 'gia' ? 'GIA_IN_LISTA' : 'PIENO' }, 409);
    const code = outcome === 'mia' ? holder : tickets.find((t) => t.phone === input.phone)?.code || '';
    const res = privateJson({ ok: true, isNew: outcome === 'nuova', passes: womenPasses(tickets, code) }, 200);
    const token = holderToken(code);
    if (token) {
      res.cookies.set(WOMEN_COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/api/ingressi/donne', maxAge: 7 * 86_400 });
    }
    return res;
  } catch (error) {
    console.error('[donne]', error instanceof Error ? error.message : 'errore');
    return privateJson({ ok: false, error: 'RIPROVA' }, 503);
  }
}
