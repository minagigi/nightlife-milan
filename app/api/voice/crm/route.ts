import { NextResponse } from 'next/server';
import { createMemoryRateLimiter } from '@/lib/memoryRateLimit';
import { checkOriginOrReject } from '@/lib/single-pass/apiHelpers';
import { saveVoiceCard, type VoiceCrmCard } from '@/lib/voice/crmMemory';
import { markVoiceTimeWaster } from '@/lib/voice/limit';
import { readVoiceWaToken } from '@/lib/voice/whatsappToken';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Scheda CRM riempita da Luis durante la chiamata (salva_scheda) e segnalazione dei perditempo (segna_perditempo).
const perCall = createMemoryRateLimiter({ windowMs: 3 * 60 * 60 * 1000, maxPerKey: 10 });

const reply = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: Request) {
  const rejected = checkOriginOrReject(request);
  if (rejected) return rejected;
  if (!request.headers.get('origin')) return reply({ code: 'ORIGIN_FORBIDDEN' }, 403);
  let body: VoiceCrmCard & { token?: string; perditempo?: boolean | string };
  try {
    body = await request.json();
  } catch {
    return reply({ code: 'BAD_REQUEST' }, 400);
  }
  const caller = readVoiceWaToken(String(body.token || ''));
  if (!caller) return reply({ code: 'BAD_TOKEN' }, 403);
  if (!perCall.take(caller.id)) return reply({ code: 'VOICE_LIMIT' }, 429);
  const wasted = body.perditempo === true || body.perditempo === 'true';
  const card: VoiceCrmCard = {
    serata: body.serata,
    interessi: body.interessi,
    budget: body.budget,
    persone: body.persone,
    eta: body.eta,
    esito: wasted ? 'perditempo' : body.esito,
    motivo: body.motivo,
  };
  const id = await saveVoiceCard(caller.digits, caller.name, caller.call, card).catch((error) => {
    console.error('[voice] card failed', error instanceof Error ? error.name : 'unknown');
    return null;
  });
  if (!wasted) {
    return id ? reply({ ok: true, message: 'Scheda salvata.' }) : reply({ code: 'CRM', message: 'Scheda non salvata.' }, 502);
  }
  const strike = await markVoiceTimeWaster(caller.call).catch(() => null);
  return reply({
    ok: true,
    blocked: Boolean(strike?.blocked),
    message:
      'Segnalato. Saluta con cortesia, ricorda che il team risponde su WhatsApp e chiudi subito la chiamata con end_call.',
  });
}
