import crypto from 'node:crypto';
import { readCrmBlobJson, writeCrmBlobJson } from '@/lib/single-pass/store';
import type { toAnthropic } from '@/lib/voice/llmBridge';

/**
 * Istruzioni di Luis già pronte da Anthropic prima che il cliente parli (Luigi, 25 dic 2026: «non ci devono essere pause»).
 * La rotta del modello conserva l'ultima parte comune (strumenti e prompt, nessun dato del cliente); quando parte una
 * telefonata la si rimanda con max_tokens 0, mentre squilla e mentre Luis saluta.
 */
type Body = ReturnType<typeof toAnthropic>;
type Shared = Pick<Body, 'model' | 'output_config' | 'tools'> & { system: Body['system'] };
type Stored = { hash: string; at: number; body: Shared };

const path = (lang: string) => `voice/v1/warm/${lang === 'it' ? 'it' : 'en'}.json`;
const saved = new Map<string, string>();

export async function rememberVoicePrefix(lang: string, body: Body): Promise<void> {
  const shared: Shared = { model: body.model, output_config: body.output_config, system: body.system.slice(0, 1), tools: body.tools };
  const hash = crypto.createHash('sha256').update(JSON.stringify(shared)).digest('hex');
  if (saved.get(path(lang)) === hash) return;
  try {
    const old = await readCrmBlobJson<Stored>(path(lang));
    if (old?.hash !== hash) await writeCrmBlobJson(path(lang), { hash, at: Date.now(), body: shared } satisfies Stored);
    saved.set(path(lang), hash);
  } catch (error) {
    console.error('[voice-warm] not saved', error instanceof Error ? error.name : 'unknown');
  }
}

export async function warmVoiceModel(lang: string): Promise<Record<string, unknown> | null> {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return null;
  const started = Date.now();
  try {
    const stored = await readCrmBlobJson<Stored>(path(lang));
    if (!stored) return null;
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ ...stored.body, max_tokens: 0, messages: [{ role: 'user', content: 'Pronto' }] }),
      signal: AbortSignal.timeout(15_000),
      cache: 'no-store',
    });
    const out = (await response.json().catch(() => ({}))) as { usage?: Record<string, unknown>; error?: { message?: string } };
    const result = {
      status: response.status,
      ms: Date.now() - started,
      cached: out.usage?.cache_read_input_tokens,
      written: out.usage?.cache_creation_input_tokens,
      error: String(out.error?.message || '').slice(0, 160),
    };
    console.log('[voice-warm]', JSON.stringify(result));
    return result;
  } catch (error) {
    console.error('[voice-warm] failed', error instanceof Error ? error.name : 'unknown');
    return null;
  }
}
