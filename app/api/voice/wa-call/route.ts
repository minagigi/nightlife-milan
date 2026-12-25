import { NextResponse, after } from 'next/server';
import { verifyCrmMachineBearer } from '@/lib/crmApiAuth';
import { createMemoryRateLimiter } from '@/lib/memoryRateLimit';
import { buildVoiceNyeCatalog } from '@/lib/voice/nyeCatalog';
import { buildVoiceWeeklyCatalog } from '@/lib/voice/weeklyCatalog';
import { reserveVoiceMinutes } from '@/lib/voice/limit';
import { voiceCallLang } from '@/lib/voice/callLang';
import { warmVoiceModel } from '@/lib/voice/warm';
import { makeVoiceWaToken } from '@/lib/voice/whatsappToken';
import { isBlockedWhatsappRecipient, normalizeWhatsappDigits } from '@/lib/crmWhatsappOutbox';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Chiamata WhatsApp in uscita (16 dic): la fa Luis dal numero Nightlife, avviata dal PC del Concierge
// (ponte.py sul Worker) solo verso chi ha già scritto. Qui si prenotano i minuti e si firma il gettone
// che le rotte /api/voice/* già accettano. Nessun messaggio di benvenuto: la chat con il cliente esiste già.
const perPhone = createMemoryRateLimiter({ windowMs: 60 * 60 * 1000, maxPerKey: 4 });

const reply = (body: unknown, status = 200) =>
  NextResponse.json(body, {
    status,
    headers: { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow, noarchive' },
  });

export async function POST(request: Request) {
  if (!verifyCrmMachineBearer(request)) return reply({ code: 'UNAUTHORIZED' }, 401);

  let digits = '';
  let fullName = '';
  let pageLang = 'it';
  try {
    const body = (await request.json()) as { phone?: string; name?: string; lang?: string };
    digits = normalizeWhatsappDigits(body?.phone);
    fullName = String(body?.name || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    pageLang = String(body?.lang || 'it');
  } catch {
    return reply({ code: 'BAD_REQUEST' }, 400);
  }
  if (!digits || isBlockedWhatsappRecipient(digits)) return reply({ code: 'BAD_PHONE' }, 400);
  if (!perPhone.take(digits)) return reply({ code: 'VOICE_LIMIT' }, 429);
  const callLang = voiceCallLang(pageLang);
  const lang: 'it' | 'en' = callLang === 'it' ? 'it' : 'en';

  try {
    const quota = await reserveVoiceMinutes([`p:${digits}`]);
    if (!quota.ok) {
      const code = { blocked: 'VOICE_BLOCKED', daily: 'VOICE_DAILY', quota: 'VOICE_QUOTA' }[quota.reason];
      return reply({ code, retryAt: quota.retryAt }, 429);
    }
    const today = new Intl.DateTimeFormat(lang === 'it' ? 'it-IT' : 'en-GB', {
      dateStyle: 'full',
      timeStyle: 'short',
      timeZone: 'Europe/Rome',
    }).format(new Date());
    after(() => warmVoiceModel(lang));
    const token = makeVoiceWaToken(digits, callLang, fullName || 'Cliente WhatsApp', quota.call);
    return reply({
      lang: callLang,
      token,
      maxSeconds: quota.seconds,
      vars: {
        oggi: today,
        listino: buildVoiceNyeCatalog(lang).text,
        listino_settimanale: buildVoiceWeeklyCatalog(lang),
        whatsapp: 'sì',
        nome: fullName || '(non detto)',
        minuti_rimasti: String(Math.floor(quota.seconds / 60)),
        // Lo legge solo la rotta del modello (/api/voice/llm): col prefisso secret__ non arriva mai a Luis.
        secret__gettone: token,
      },
    });
  } catch (error) {
    console.error('[voice] wa-call failed', error instanceof Error ? error.name : 'unknown');
    return reply({ code: 'VOICE_OFF' }, 503);
  }
}
