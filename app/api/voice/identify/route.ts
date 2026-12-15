import { NextResponse } from 'next/server';
import { createMemoryRateLimiter } from '@/lib/memoryRateLimit';
import { checkOriginOrReject } from '@/lib/single-pass/apiHelpers';
import { makeVoiceWaToken, readVoiceWaToken } from '@/lib/voice/whatsappToken';
import { readVoiceMemory } from '@/lib/voice/crmMemory';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Il cognome arriva durante la chiamata: con numero, nome e cognome si aprono le chiamate precedenti.
const perCall = createMemoryRateLimiter({ windowMs: 3 * 60 * 60 * 1000, maxPerKey: 3 });

export async function POST(request: Request) {
  const rejected = checkOriginOrReject(request);
  if (rejected) return rejected;
  if (!request.headers.get('origin')) return NextResponse.json({ code: 'ORIGIN_FORBIDDEN' }, { status: 403 });
  let body: { token?: string; surname?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ code: 'BAD_REQUEST' }, { status: 400 });
  }
  const caller = readVoiceWaToken(String(body.token || ''));
  if (!caller) return NextResponse.json({ code: 'BAD_TOKEN' }, { status: 403 });
  const surname = String(body.surname || '').replace(/[^\p{L}\s'-]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
  if (surname.length < 2) return NextResponse.json({ code: 'BAD_REQUEST' }, { status: 400 });
  if (!perCall.take(caller.id)) return NextResponse.json({ code: 'VOICE_LIMIT' }, { status: 429 });
  const first = caller.name.split(' ')[0] || caller.name;
  const fullName = `${first} ${surname}`;
  const memory = await readVoiceMemory(caller.digits, fullName).catch(() => '');
  return NextResponse.json(
    { token: makeVoiceWaToken(caller.digits, caller.lang, fullName, caller.call), memory },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
