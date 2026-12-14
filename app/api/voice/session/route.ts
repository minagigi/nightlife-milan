import { NextResponse } from 'next/server';
import { clientIpFromRequest } from '@/lib/clientIp';
import { createMemoryRateLimiter } from '@/lib/memoryRateLimit';
import { checkOriginOrReject } from '@/lib/single-pass/apiHelpers';
import { VOICE_AGENT_ID } from '@/lib/voice/config';
import { buildVoiceNyeCatalog } from '@/lib/voice/nyeCatalog';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Ogni chiamata costa crediti ElevenLabs. Questi limiti valgono per singola istanza; il tetto
// assoluto (chiamate al giorno, chiamate insieme, durata) è impostato sull'agente.
const HOUR = 60 * 60 * 1000;
const perIp = createMemoryRateLimiter({ windowMs: HOUR, maxPerKey: 6 });
const perInstance = createMemoryRateLimiter({ windowMs: HOUR, maxPerKey: 40, maxKeys: 1 });

const reply = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: Request) {
  const rejected = checkOriginOrReject(request);
  if (rejected) return rejected;
  // I browser mandano sempre Origin su una POST: senza, è uno script che consumerebbe crediti.
  if (!request.headers.get('origin')) return reply({ code: 'ORIGIN_FORBIDDEN' }, 403);

  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) return reply({ code: 'VOICE_OFF' }, 503);
  if (!perIp.take(clientIpFromRequest(request) || 'unknown') || !perInstance.take('all')) {
    return reply({ code: 'VOICE_LIMIT' }, 429);
  }

  let lang: 'it' | 'en' = 'it';
  try {
    if (((await request.json()) as { lang?: string })?.lang === 'en') lang = 'en';
  } catch {
    return reply({ code: 'BAD_REQUEST' }, 400);
  }

  try {
    const signed = await fetch(
      `https://api.elevenlabs.io/v1/convai/conversation/get-signed-url?agent_id=${VOICE_AGENT_ID}`,
      { headers: { 'xi-api-key': key }, cache: 'no-store', signal: AbortSignal.timeout(8000) },
    );
    if (!signed.ok) {
      console.error('[voice] signed url refused', signed.status);
      return reply({ code: 'VOICE_OFF' }, 503);
    }
    const { signed_url: url } = (await signed.json()) as { signed_url?: string };
    if (!url) return reply({ code: 'VOICE_OFF' }, 503);
    const { cards, text } = buildVoiceNyeCatalog(lang);
    const today = new Intl.DateTimeFormat(lang === 'it' ? 'it-IT' : 'en-GB', {
      dateStyle: 'full',
      timeStyle: 'short',
      timeZone: 'Europe/Rome',
    }).format(new Date());
    return reply({ url, cards, vars: { oggi: today, listino: text } });
  } catch (error) {
    console.error('[voice] session failed', error instanceof Error ? error.name : 'unknown');
    return reply({ code: 'VOICE_OFF' }, 503);
  }
}
