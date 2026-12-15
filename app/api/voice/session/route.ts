import { NextResponse } from 'next/server';
import { clientIpFromRequest } from '@/lib/clientIp';
import { createMemoryRateLimiter } from '@/lib/memoryRateLimit';
import { checkOriginOrReject } from '@/lib/single-pass/apiHelpers';
import { VOICE_AGENT_ID } from '@/lib/voice/config';
import { buildVoiceNyeCatalog } from '@/lib/voice/nyeCatalog';
import { voiceCallLang, voiceGreeting } from '@/lib/voice/callLang';
import { makeVoiceWaToken } from '@/lib/voice/whatsappToken';
import { readVoiceMemory } from '@/lib/voice/crmMemory';
import {
  enqueueWhatsappOutboxItem,
  isBlockedWhatsappRecipient,
  normalizeWhatsappDigits,
} from '@/lib/crmWhatsappOutbox';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Nessun tetto di chiamate al giorno (Luigi, 15 dic). Resta solo un freno contro chi chiama a raffica
// dallo stesso indirizzo, che nessun cliente vero raggiunge.
const perIp = createMemoryRateLimiter({ windowMs: 60 * 60 * 1000, maxPerKey: 30 });
// Lo stesso numero WhatsApp non riceve più di 6 messaggi di benvenuto l'ora, chiunque lo scriva.
const perPhone = createMemoryRateLimiter({ windowMs: 60 * 60 * 1000, maxPerKey: 6 });

const WELCOME = {
  it: 'Ciao, sono Luis, il Digital Concierge di Nightlife Milan. Stiamo parlando dal sito: qui ti scrivo le serate e i link di cui parliamo, così li ritrovi con calma. Per qualsiasi cosa il team ti risponde su questo numero.',
  en: 'Hi, this is Luis, the Nightlife Milan Digital Concierge. We’re talking on the website: I’ll send the nights and links we discuss here, so you can find them later. The team answers on this number for anything else.',
};

const reply = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: Request) {
  const rejected = checkOriginOrReject(request);
  if (rejected) return rejected;
  // I browser mandano sempre Origin su una POST: senza, è uno script che consumerebbe crediti.
  if (!request.headers.get('origin')) return reply({ code: 'ORIGIN_FORBIDDEN' }, 403);

  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) return reply({ code: 'VOICE_OFF' }, 503);
  if (!perIp.take(clientIpFromRequest(request) || 'unknown')) {
    return reply({ code: 'VOICE_LIMIT' }, 429);
  }

  let callLang = 'it';
  let digits = '';
  let fullName = '';
  try {
    const body = (await request.json()) as { lang?: string; phone?: string; name?: string };
    fullName = String(body?.name || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    callLang = voiceCallLang(String(body?.lang || 'it'));
    digits = normalizeWhatsappDigits(body?.phone);
  } catch {
    return reply({ code: 'BAD_REQUEST' }, 400);
  }
  if (fullName.split(' ').length < 2 || isBlockedWhatsappRecipient(digits)) return reply({ code: 'BAD_PHONE' }, 400);
  if (!perPhone.take(digits)) return reply({ code: 'VOICE_LIMIT' }, 429);
  const lang: 'it' | 'en' = callLang === 'it' ? 'it' : 'en';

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
    const welcome = await enqueueWhatsappOutboxItem({
      kind: 'customer_message',
      toDigits: digits,
      device: 'secondo',
      text: WELCOME[lang],
    }).catch(() => ({ ok: false as const, error: 'queue' }));
    if (!welcome.ok) console.error('[voice] welcome not queued', welcome.error);
    return reply({
      url,
      cards,
      lang: callLang,
      greeting: voiceGreeting(callLang),
      token: makeVoiceWaToken(digits, callLang, fullName),
      vars: {
        oggi: today,
        listino: text,
        whatsapp: welcome.ok ? 'sì' : 'no',
        nome: fullName,
        memoria: (await readVoiceMemory(digits, fullName).catch(() => '')) || '(nessuna)',
      },
    });
  } catch (error) {
    console.error('[voice] session failed', error instanceof Error ? error.name : 'unknown');
    return reply({ code: 'VOICE_OFF' }, 503);
  }
}
