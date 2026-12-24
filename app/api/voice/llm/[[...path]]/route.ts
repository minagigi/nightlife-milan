import crypto from 'node:crypto';
import { createMemoryRateLimiter } from '@/lib/memoryRateLimit';
import { createChunkMapper, toAnthropic, voiceLlmGate, type ChatRequest } from '@/lib/voice/llmBridge';
import { readVoiceWaToken } from '@/lib/voice/whatsappToken';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

// La chiama solo ElevenLabs durante una telefonata: il gettone firmato della chiamata arriva nell'intestazione
// (variabile secret__gettone, mai mostrata al modello). Qualunque errore qui fa subentrare il modello di riserva.
const perCall = createMemoryRateLimiter({ windowMs: 60 * 60 * 1000, maxPerKey: 300 });
const MAX_BODY = 600_000;
/** Oltre questo tempo senza la prima parola è meglio il modello di riserva. */
const FIRST_WORD_MS = 4500;

const fail = (status: number, code: string, detail = '') =>
  Response.json({ error: { message: detail || code, type: code } }, { status, headers: { 'Cache-Control': 'no-store' } });

function fromAgent(request: Request): boolean {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) return false;
  const want = Buffer.from(voiceLlmGate(apiKey));
  const got = Buffer.from(request.headers.get('x-luis-gate') || '');
  return want.length === got.length && crypto.timingSafeEqual(want, got);
}

async function answer(request: Request) {
  const started = Date.now();
  if (!fromAgent(request)) return fail(401, 'BAD_GATE');
  const caller = readVoiceWaToken(request.headers.get('x-voice-token') || '');
  if (!caller) return fail(401, 'BAD_TOKEN');
  if (!perCall.take(caller.id)) return fail(429, 'TOO_MANY');
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return fail(503, 'LLM_OFF');

  const raw = await request.text();
  if (raw.length > MAX_BODY) return fail(413, 'TOO_LARGE');
  let body: ReturnType<typeof toAnthropic>;
  try {
    body = toAnthropic(JSON.parse(raw) as ChatRequest);
  } catch {
    return fail(400, 'BAD_REQUEST');
  }
  if (!String(body.system[0]?.text || '').startsWith('# Chi sei\nSei Luis')) return fail(403, 'NOT_LUIS');

  const abort = new AbortController();
  request.signal.addEventListener('abort', () => abort.abort());
  const timer = setTimeout(() => abort.abort(), FIRST_WORD_MS);
  let upstream: Response;
  try {
    upstream = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify(body),
      signal: abort.signal,
      cache: 'no-store',
    });
  } catch (error) {
    console.error('[voice-llm] unreachable', error instanceof Error ? error.name : 'unknown', Date.now() - started);
    clearTimeout(timer);
    return fail(504, 'LLM_TIMEOUT');
  }
  if (!upstream.ok || !upstream.body) {
    clearTimeout(timer);
    const detail = ((await upstream.json().catch(() => ({}))) as { error?: { type?: string; message?: string } }).error;
    console.error('[voice-llm] refused', upstream.status, detail?.type, String(detail?.message || '').slice(0, 200));
    // Chi arriva qui ha già passato la porta dell'agente: il motivo serve a riparare.
    return fail(502, 'LLM_REFUSED', `${upstream.status} ${detail?.type || ''} ${String(detail?.message || '').slice(0, 200)}`);
  }

  const map = createChunkMapper(`chatcmpl-${crypto.randomUUID()}`);
  const reader = upstream.body.getReader();
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  let buffer = '';
  let first = 0;
  // Dove va il tempo: risposta di Anthropic, prompt letto, ragionamento iniziato. Solo millisecondi.
  const marks: Record<string, number> = { answered: Date.now() - started };
  let usage: Record<string, unknown> = {};
  let stop = '';
  let complete = false;
  /** Legge il prossimo pezzo di Anthropic e lo rende già tradotto; null a flusso finito. */
  const next = async (): Promise<string | null> => {
    const { done, value } = await reader.read();
    if (done) return null;
    buffer += decoder.decode(value, { stream: true });
    const rows = buffer.split('\n');
    buffer = rows.pop() || '';
    let out = '';
    for (const row of rows) {
      if (!row.startsWith('data:')) continue;
      const event = JSON.parse(row.slice(5)) as Record<string, unknown>;
      if (event.type === 'error') throw new Error(`LLM_STREAM ${JSON.stringify(event.error).slice(0, 160)}`);
      if (event.type === 'message_start') usage = (event.message as { usage?: Record<string, unknown> })?.usage || {};
      if (event.type === 'message_delta') stop = String((event.delta as { stop_reason?: string })?.stop_reason || '');
      if (event.type === 'message_stop') complete = true;
      if (event.type === 'message_start') marks.read = Date.now() - started;
      if (event.type === 'content_block_start' && (event.content_block as { type?: string })?.type === 'thinking') marks.thinking ??= Date.now() - started;
      const chunk = map(event);
      if (chunk) out += `data: ${JSON.stringify(chunk)}\n\n`;
    }
    return out;
  };

  // Si risponde 200 solo con la prima parola in mano: prima di allora un guasto passa pulito al modello di riserva.
  let opening = '';
  try {
    while (!opening) {
      const piece = await next();
      if (piece === null) throw new Error('LLM_EMPTY');
      opening = piece;
    }
    // Rifiuto o risposta senza parole né strumenti: per il cliente sarebbe silenzio.
    if (stop && !/"content":|"tool_calls":/.test(opening)) throw new Error(`LLM_EMPTY ${stop}`);
  } catch (error) {
    abort.abort();
    console.error('[voice-llm] no first word', error instanceof Error ? error.message.slice(0, 200) : 'unknown', Date.now() - started);
    return fail(504, 'LLM_NO_WORD');
  } finally {
    clearTimeout(timer);
  }
  first = Date.now() - started;
  const timing = {
    ...marks,
    first,
    in: usage.input_tokens,
    cached: usage.cache_read_input_tokens,
    written: usage.cache_creation_input_tokens,
  };

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(encoder.encode(opening));
    },
    async pull(controller) {
      try {
        let piece = await next();
        while (piece === '') piece = await next();
        if (piece !== null) {
          controller.enqueue(encoder.encode(piece));
          return;
        }
        if (!complete) throw new Error('LLM_CUT');
        controller.enqueue(encoder.encode('data: [DONE]\n\n'));
        controller.close();
        // Solo tempi e conteggi: mai quello che dicono il cliente o Luis.
        console.log(
          '[voice-llm]',
          JSON.stringify({
            ...timing,
            total: Date.now() - started,
            stop,
            turns: body.messages.length,
            sys: body.system.map((b) => String(b.text).length),
          }),
        );
      } catch (error) {
        console.error('[voice-llm] cut', error instanceof Error ? error.message.slice(0, 200) : 'unknown');
        controller.error(error);
      }
    },
    cancel() {
      abort.abort();
    },
  });
  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-store, no-transform',
      'X-Accel-Buffering': 'no',
      'X-Luis-Timing': JSON.stringify(timing),
    },
  });
}

/** PROVVISORIO (24 dic 2026): alla copia di prova l'errore si dice a voce, con la forma della richiesta e mai i valori. */
export async function POST(request: Request) {
  if (request.headers.get('x-luis-prova') !== '1') return answer(request);
  const copy = request.clone();
  const res = await answer(request);
  if (res.ok) return res;
  const why = await res.text();
  const raw = await copy.text();
  let shape = 'non JSON';
  try {
    const body = JSON.parse(raw);
    shape = JSON.stringify({
      keys: Object.keys(body),
      messages: (body.messages || []).slice(0, 6).map((m: { role?: string; content?: unknown }) => [
        m.role,
        typeof m.content,
        String(typeof m.content === 'string' ? m.content : JSON.stringify(m.content)).slice(0, 40),
      ]),
      tool: JSON.stringify(body.tools?.[0] || null).slice(0, 300),
      last: JSON.stringify(body.tools?.at?.(-1) || null).slice(0, 500),
    });
  } catch {}
  const heads = `gate ${(request.headers.get('x-luis-gate') || '').length} token ${(request.headers.get('x-voice-token') || '').length}`;
  const say = { id: 'prova', object: 'chat.completion.chunk', created: 1, model: 'prova', choices: [{ index: 0, delta: { role: 'assistant', content: `ERRORE ${res.status} ${why} ${heads} len ${raw.length} ${shape}` }, finish_reason: null }] };
  return new Response(`data: ${JSON.stringify(say)}\n\ndata: ${JSON.stringify({ ...say, choices: [{ index: 0, delta: {}, finish_reason: 'stop' }] })}\n\ndata: [DONE]\n\n`, { headers: { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-store' } });
}
