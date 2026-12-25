import { NextResponse, after } from 'next/server';
import { clientIpFromRequest } from '@/lib/clientIp';
import { createMemoryRateLimiter } from '@/lib/memoryRateLimit';
import { checkOriginOrReject } from '@/lib/single-pass/apiHelpers';
import { VOICE_AGENT_ID } from '@/lib/voice/config';
import { buildVoiceNyeCatalog } from '@/lib/voice/nyeCatalog';
import { buildVoiceWeeklyCatalog } from '@/lib/voice/weeklyCatalog';
import { VOICE_BUDGET_SEC, readVoiceCall, reserveVoiceMinutes, voiceQuotaKeys } from '@/lib/voice/limit';
import { voiceCallLang, voiceGreeting } from '@/lib/voice/callLang';
import { voiceResume } from '@/lib/voice/resumeLine';
import { warmVoiceModel } from '@/lib/voice/warm';
import { makeVoiceWaToken, readVoiceWaToken } from '@/lib/voice/whatsappToken';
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

// Riprese della stessa telefonata dopo una caduta di linea: poche per gettone.
const perResume = createMemoryRateLimiter({ windowMs: 60 * 60 * 1000, maxPerKey: 6 });

const WELCOME = {
  it: 'Ciao, sono Luis, il Digital Concierge di Nightlife Milan. Stiamo parlando dal sito: qui ti scrivo le serate e i link di cui parliamo, così li ritrovi con calma. Per qualsiasi cosa il team ti risponde su questo numero.',
  en: 'Hi, this is Luis, the Nightlife Milan Digital Concierge. We’re talking on the website: I’ll send the nights and links we discuss here, so you can find them later. The team answers on this number for anything else.',
};

const reply = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

/**
 * Accessi monouso alla telefonata. WebRTC regge i cambi di rete del telefono (Wi-Fi ↔ 5G); l'indirizzo websocket
 * resta come seconda strada per le reti che bloccano WebRTC.
 */
async function openLine(key: string): Promise<{ url: string; rtc: string } | null> {
  const ask = async (path: string) => {
    const response = await fetch(`https://api.elevenlabs.io/v1/convai/conversation/${path}?agent_id=${VOICE_AGENT_ID}`, {
      headers: { 'xi-api-key': key },
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`${path} ${response.status}`);
    return (await response.json()) as { signed_url?: string; token?: string };
  };
  const [signed, rtc] = await Promise.allSettled([ask('get-signed-url'), ask('token')]);
  for (const line of [signed, rtc]) {
    if (line.status === 'rejected') console.error('[voice] line refused', String(line.reason).slice(0, 80));
  }
  const url = (signed.status === 'fulfilled' && signed.value.signed_url) || '';
  const token = (rtc.status === 'fulfilled' && rtc.value.token) || '';
  return url || token ? { url, rtc: token } : null;
}

const callVars = (lang: 'it' | 'en', text: string, name: string, seconds: number, whatsapp: boolean, token: string) => ({
  oggi: new Intl.DateTimeFormat(lang === 'it' ? 'it-IT' : 'en-GB', {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: 'Europe/Rome',
  }).format(new Date()),
  listino: text,
  whatsapp: whatsapp ? 'sì' : 'no',
  nome: name,
  minuti_rimasti: String(Math.floor(seconds / 60)),
  listino_settimanale: buildVoiceWeeklyCatalog(lang),
  // Lo legge solo la rotta del modello (/api/voice/llm): col prefisso secret__ non arriva mai a Luis.
  secret__gettone: token,
});

/** Linea caduta a metà: stessa telefonata, stesso gettone, stessi minuti. Nessun nuovo messaggio di benvenuto. */
async function resumeCall(token: string, pageLang: string, key: string) {
  const caller = readVoiceWaToken(token);
  if (!caller) return reply({ code: 'BAD_TOKEN' }, 403);
  if (!perResume.take(caller.id)) return reply({ code: 'VOICE_LIMIT' }, 429);
  const [record, line] = await Promise.all([readVoiceCall(caller.call).catch(() => null), openLine(key)]);
  if (record?.ended) return reply({ code: 'VOICE_ENDED' }, 409);
  if (!line) return reply({ code: 'VOICE_OFF' }, 503);
  const seconds = record ? record.reserved - Math.ceil((Date.now() - record.at) / 1000) : VOICE_BUDGET_SEC;
  if (seconds < 20) return reply({ code: 'VOICE_ENDED' }, 409);
  const lang: 'it' | 'en' = caller.lang === 'it' ? 'it' : 'en';
  return reply({
    ...line,
    lang: caller.lang,
    greeting: voiceResume(pageLang),
    token,
    vars: callVars(lang, buildVoiceNyeCatalog(lang).text, caller.name, seconds, true, token),
  });
}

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
  let resume = '';
  try {
    const body = (await request.json()) as {
      lang?: string;
      phone?: string;
      name?: string;
      device?: string;
      resume?: string;
    };
    resume = String(body?.resume || '');
    device = String(body?.device || '');
    fullName = String(body?.name || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    pageLang = String(body?.lang || 'it');
    callLang = voiceCallLang(pageLang);
    digits = normalizeWhatsappDigits(body?.phone);
  } catch {
    return reply({ code: 'BAD_REQUEST' }, 400);
  }
  if (resume) {
    return resumeCall(resume, pageLang, key).catch((error) => {
      console.error('[voice] resume failed', error instanceof Error ? error.name : 'unknown');
      return reply({ code: 'VOICE_OFF' }, 503);
    });
  }
  if (fullName.length < 2 || isBlockedWhatsappRecipient(digits)) return reply({ code: 'BAD_PHONE' }, 400);
  if (!perPhone.take(digits)) return reply({ code: 'VOICE_LIMIT' }, 429);
  const lang: 'it' | 'en' = callLang === 'it' ? 'it' : 'en';

  try {
    const line = await openLine(key);
    if (!line) return reply({ code: 'VOICE_OFF' }, 503);
    // I minuti si prenotano solo quando la chiamata può partire davvero; se l'archivio non risponde, la chiamata parte.
    const quota = await reserveVoiceMinutes(voiceQuotaKeys(digits, ip, device)).catch((error) => {
      console.error('[voice] quota store failed', error instanceof Error ? error.name : 'unknown');
      return { ok: true as const, call: '', seconds: VOICE_BUDGET_SEC };
    });
    if (!quota.ok) {
      const code = { blocked: 'VOICE_BLOCKED', daily: 'VOICE_DAILY', quota: 'VOICE_QUOTA' }[quota.reason];
      return reply({ code, retryAt: quota.retryAt }, 429);
    }
    after(() => warmVoiceModel(lang));
    const { cards, text } = buildVoiceNyeCatalog(lang);
    const welcome = await enqueueWhatsappOutboxItem({
      kind: 'customer_message',
      toDigits: digits,
      device: 'secondo',
      text: WELCOME[lang],
    }).catch(() => ({ ok: false as const, error: 'queue' }));
    if (!welcome.ok) console.error('[voice] welcome not queued', welcome.error);
    const token = makeVoiceWaToken(digits, callLang, fullName, quota.call);
    return reply({
      ...line,
      cards,
      lang: callLang,
      greeting: voiceGreeting(pageLang, fullName.split(' ')[0]),
      token,
      maxSeconds: quota.seconds,
      vars: callVars(lang, text, fullName, quota.seconds, welcome.ok, token),
    });
  } catch (error) {
    console.error('[voice] session failed', error instanceof Error ? error.name : 'unknown');
    return reply({ code: 'VOICE_OFF' }, 503);
  }
}
