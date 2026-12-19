import { NextResponse } from 'next/server';
import { createMemoryRateLimiter } from '@/lib/memoryRateLimit';
import { checkOriginOrReject } from '@/lib/single-pass/apiHelpers';
import { readVoiceWaToken } from '@/lib/voice/whatsappToken';
import { saveVoiceCall } from '@/lib/voice/crmMemory';
import { finishVoiceCall } from '@/lib/voice/limit';
import { enqueueWhatsappOutboxItem } from '@/lib/crmWhatsappOutbox';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Una sola trascrizione per chiamata: il gettone firmato dice numero e nome dichiarati prima di chiamare.
// Qui si ricontano anche i minuti: quelli prenotati all'avvio diventano quelli usati davvero.
const perCall = createMemoryRateLimiter({ windowMs: 3 * 60 * 60 * 1000, maxPerKey: 1 });

export async function POST(request: Request) {
  const rejected = checkOriginOrReject(request);
  if (rejected) return rejected;
  if (!request.headers.get('origin')) return NextResponse.json({ code: 'ORIGIN_FORBIDDEN' }, { status: 403 });
  let body: { token?: string; lines?: Array<{ who?: string; text?: string }> };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ code: 'BAD_REQUEST' }, { status: 400 });
  }
  const caller = readVoiceWaToken(String(body.token || ''));
  if (!caller) return NextResponse.json({ code: 'BAD_TOKEN' }, { status: 403 });
  if (caller.call) {
    await finishVoiceCall(caller.call).catch((error) => {
      console.error('[voice] minutes not recounted', error instanceof Error ? error.name : 'unknown');
    });
  }
  const lines = (Array.isArray(body.lines) ? body.lines : [])
    .slice(0, 400)
    .map((l) => `${l.who === 'luis' ? 'Luis' : 'Cliente'}: ${String(l.text || '').replace(/\[[^\]]*\]\s*/g, '').trim().slice(0, 1000)}`)
    .filter((l) => !/:\s*$/.test(l));
  if (!lines.length) return NextResponse.json({ ok: true, saved: false });
  if (!perCall.take(caller.id)) return NextResponse.json({ code: 'ALREADY_SAVED' }, { status: 409 });
  const id = await saveVoiceCall(caller.digits, caller.name, lines.join('\n')).catch((error) => {
    console.error('[voice] save failed', error instanceof Error ? error.name : 'unknown');
    return null;
  });
  // 19 dic 2026, Luigi: «se ti hanno dato il numero c'è un perché e devi dare le informazioni e seguirlo», sia per le
  // chiamate dal sito sia per quelle su WhatsApp. Il bot sul Worker riceve la trascrizione, manda il riepilogo e i solleciti.
  if (id) await queueCallFollowup(caller.digits, caller.lang, caller.name, lines, id);
  return NextResponse.json({ ok: Boolean(id) }, { status: id ? 200 : 502 });
}

async function queueCallFollowup(digits: string, lang: string, name: string, lines: string[], customerId: string) {
  // Al bot servono la richiesta (inizio) e le decisioni (fine): oltre 3.600 caratteri si tiene testa e coda.
  let transcript = lines.join('\n');
  if (transcript.length > 3600) transcript = `${transcript.slice(0, 1200)}\n[...]\n${transcript.slice(-2400)}`;
  const queued = await enqueueWhatsappOutboxItem({
    kind: 'call_followup',
    toDigits: digits,
    device: 'secondo',
    text: `LINGUA ${lang}\nNOME ${name.replace(/\s+/g, ' ').trim()}\n\n${transcript}`,
    customerId,
  }).catch((error) => ({ ok: false as const, error: error instanceof Error ? error.name : 'unknown' }));
  // «mai contattare» e numeri esclusi restano fuori dalla coda: non è un errore.
  if (!queued.ok && queued.error !== 'do_not_contact') console.error('[voice] follow-up not queued', queued.error);
}
