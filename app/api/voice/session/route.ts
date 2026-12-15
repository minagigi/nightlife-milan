import { NextResponse } from 'next/server';
import { clientIpFromRequest } from '@/lib/clientIp';
import { createMemoryRateLimiter } from '@/lib/memoryRateLimit';
import { checkOriginOrReject } from '@/lib/single-pass/apiHelpers';
import { VOICE_AGENT_ID } from '@/lib/voice/config';
import { buildVoiceNyeCatalog } from '@/lib/voice/nyeCatalog';
import { buildVoiceWeeklyCatalog } from '@/lib/voice/weeklyCatalog';
import { VOICE_BUDGET_SEC, reserveVoiceMinutes, voiceQuotaKeys } from '@/lib/voice/limit';
import { voiceCallLang, voiceGreeting } from '@/lib/voice/callLang';
import { makeVoiceWaToken } from '@/lib/voice/whatsappToken';
import {
  enqueueWhatsappOutboxItem,
  isBlockedWhatsappRecipient,
  normalizeWhatsappDigits,
} from '@/lib/crmWhatsappOutbox';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Limite di Luigi (15 dic notte): 15 minuti ogni 4 ore per persona, contati per numero WhatsApp e per
// IP + dispositivo (lib/voice/limit.ts). Resta anche un freno contro chi chiama a raffica dallo stesso indirizzo.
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
  const ip = clientIpFromRequest(request) || 'unknown';
  if (!perIp.take(ip)) {
    return reply({ code: 'VOICE_LIMIT' }, 429);
  }

  let callLang = 'it';
  let pageLang = 'it';
  let digits = '';
  let fullName = '';
  let device = '';
  try {
    const body = (await request.json()) as { lang?: string; phone?: string; name?: string; device?: string };
    device = String(body?.device || '');
    fullName = String(body?.name || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    pageLang = String(body?.lang || 'it');
    callLang = voiceCallLang(pageLang);
    digits = normalizeWhatsappDigits(body?.phone);
  } catch {
    return reply({ code: 'BAD_REQUEST' }, 400);
  }
  if (fullName.length < 2 || isBlockedWhatsappRecipient(digits)) return reply({ code: 'BAD_PHONE' }, 400);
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
    // I minuti si prenotano solo quando la chiamata può partire davvero; se l'archivio non risponde, la chiamata parte.
    const quota = await reserveVoiceMinutes(voiceQuotaKeys(digits, ip, device)).catch((error) => {
      console.error('[voice] quota store failed', error instanceof Error ? error.name : 'unknown');
      return { ok: true as const, call: '', seconds: VOICE_BUDGET_SEC };
    });
    if (!quota.ok) {
      const code = { blocked: 'VOICE_BLOCKED', daily: 'VOICE_DAILY', quota: 'VOICE_QUOTA' }[quota.reason];
      return reply({ code, retryAt: quota.retryAt }, 429);
    }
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
      greeting: voiceGreeting(pageLang, fullName.split(' ')[0]),
      token: makeVoiceWaToken(digits, callLang, fullName, quota.call),
      maxSeconds: quota.seconds,
      vars: {
        oggi: today,
        listino: text,
        whatsapp: welcome.ok ? 'sì' : 'no',
        nome: fullName,
        minuti_rimasti: String(Math.floor(quota.seconds / 60)),
        listino_settimanale: buildVoiceWeeklyCatalog(lang),
      },
    });
  } catch (error) {
    console.error('[voice] session failed', error instanceof Error ? error.name : 'unknown');
    return reply({ code: 'VOICE_OFF' }, 503);
  }
}
