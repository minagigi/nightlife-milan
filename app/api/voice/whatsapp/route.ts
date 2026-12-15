import { NextResponse } from 'next/server';
import { createMemoryRateLimiter } from '@/lib/memoryRateLimit';
import { checkOriginOrReject } from '@/lib/single-pass/apiHelpers';
import { enqueueWhatsappOutboxItem } from '@/lib/crmWhatsappOutbox';
import { OWNER_WHATSAPP_DIGITS } from '@/lib/crmFulfillment';
import { buildVoiceNyeCatalog } from '@/lib/voice/nyeCatalog';
import { readVoiceWaToken } from '@/lib/voice/whatsappToken';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Luis manda messaggi solo al numero che il cliente ha scritto prima della chiamata (firmato nel gettone),
// al massimo 8 per chiamata. I link li compone il server dal listino: dal browser arrivano solo gli id.
const perCall = createMemoryRateLimiter({ windowMs: 3 * 60 * 60 * 1000, maxPerKey: 8 });

const reply = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

const plain = (text: unknown, max: number) =>
  String(text || '')
    .replace(/\[[^\]]*\]/g, '')
    .replace(/(https?:\/\/|www\.)\S+/gi, '')
    .replace(/\s+\n/g, '\n')
    .trim()
    .slice(0, max);

export async function POST(request: Request) {
  const rejected = checkOriginOrReject(request);
  if (rejected) return rejected;
  if (!request.headers.get('origin')) return reply({ code: 'ORIGIN_FORBIDDEN' }, 403);

  let body: { token?: string; to?: string; text?: string; slug?: string[] | string };
  try {
    body = await request.json();
  } catch {
    return reply({ code: 'BAD_REQUEST' }, 400);
  }
  const caller = readVoiceWaToken(String(body.token || ''));
  if (!caller) return reply({ code: 'BAD_TOKEN' }, 403);
  if (!perCall.take(caller.id)) return reply({ code: 'VOICE_LIMIT' }, 429);

  const it = caller.lang === 'it';
  const note = plain(body.text, 900);

  if (body.to === 'team') {
    if (!note) return reply({ code: 'BAD_REQUEST' }, 400);
    const sent = await enqueueWhatsappOutboxItem({
      kind: 'ops_alert',
      toDigits: OWNER_WHATSAPP_DIGITS,
      device: 'personale',
      text: `Luis, chiamata dal sito · cliente +${caller.digits}\n${note}\nhttps://wa.me/${caller.digits}`,
    });
    return sent.ok ? reply({ ok: true }) : reply({ code: 'QUEUE' }, 502);
  }

  const { cards } = buildVoiceNyeCatalog(it ? 'it' : 'en');
  const wanted = [body.slug ?? []].flat().map(String).slice(0, 4);
  const picked = wanted.flatMap((s) => cards.find((card) => card.slug === s) ?? []);
  if (!note && !picked.length) return reply({ code: 'BAD_REQUEST' }, 400);
  const origin = 'https://nightlifemilan.com';
  const lines = picked.map((card) => {
    const price = card.from ? `${it ? 'da' : 'from'} ${card.from} € + ${card.fee}% fee` : '';
    return `• ${card.name}${price ? ` — ${price}` : ''}\n${origin}${card.href}`;
  });
  const text = [note, lines.join('\n\n')].filter(Boolean).join('\n\n');
  const sent = await enqueueWhatsappOutboxItem({
    kind: 'customer_message',
    toDigits: caller.digits,
    device: 'secondo',
    text,
  });
  return sent.ok ? reply({ ok: true, sent: picked.map((card) => card.name) }) : reply({ code: 'QUEUE' }, 502);
}
