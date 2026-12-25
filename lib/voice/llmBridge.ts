import crypto from 'node:crypto';

/**
 * Luis parla con Claude Sonnet 5.6 (Luigi, 24 dic 2026). ElevenLabs non lo ha in elenco: chiama la nostra rotta nel
 * formato Chat Completions e qui si traduce verso l'API Messages di Anthropic e ritorno, in streaming.
 */
export const VOICE_LLM_MODEL = 'claude-sonnet-5-6';
const MAX_TOKENS = 2048;
/** Tutto fino a questa riga è uguale per l'intera chiamata: sta in cache. Dopo c'è solo la conoscenza ripescata a ogni turno. */
const STABLE_END = '# Fine disponibilità di oggi';

/**
 * Dati della singola telefonata scritti in mezzo al prompt. Ora e nome diversi facevano rileggere 47.000 token alla prima
 * risposta di ogni chiamata (25 dic 2026, la pausa dopo il saluto): si spostano in fondo e la parte lunga resta uguale per tutti.
 */
const PER_CALL: Array<[RegExp, string, string]> = [
  [/(Adesso è: )([^\n]{4,80}?)(\.\n)/, 'Adesso è', 'vedi «Dati di questa telefonata»'],
  [/(messaggio di benvenuto \()([^)\n]{0,40})(\))/, 'Messaggio di benvenuto già arrivato su WhatsApp', 'vedi «Dati di questa telefonata»'],
  [/(può durare al massimo )(\d{1,3} minuti)(\.)/, 'Durata massima della chiamata', 'i minuti scritti in «Dati di questa telefonata»'],
  [/(Il cliente si chiama )([^\n]{1,90}?)( e l'hai già salutato)/, 'Il cliente si chiama', '(nome in «Dati di questa telefonata»)'],
];

export function splitPerCall(stable: string): { text: string; facts: string } {
  let text = stable;
  const facts: string[] = [];
  for (const [find, label, instead] of PER_CALL) {
    text = text.replace(find, (_all, before: string, value: string, tail: string) => {
      facts.push(`- ${label}: ${value}`);
      return before + instead + tail;
    });
  }
  return { text, facts: facts.length ? `# Dati di questa telefonata\n${facts.join('\n')}` : '' };
}

/** Testo della guida Anthropic per ridurre l'attesa con Sonnet 5.6 (il ragionamento non si può spegnere). */
const FAST =
  'Use absolutely minimal thinking, however long or hard the request is. Go on instinct and reply immediately. Even one line of thinking is a noticeable delay. The one exception is arithmetic that takes several steps: always work that out in your thinking, using only numbers. Your reply should still be complete.';

/** In coda all'ultimo turno: su 20 risposte la prima parola è passata da 0,94 a 0,77 s, i token da 136 a 90. */
const HURRY =
  '<app_note>Il cliente è al telefono e aspetta in silenzio: comincia subito a parlare, senza ragionare prima.</app_note>';

type Obj = Record<string, unknown>;
export type ChatMessage = {
  role?: string;
  content?: unknown;
  tool_calls?: Array<{ id?: string; function?: { name?: string; arguments?: string } }> | null;
  tool_call_id?: string;
};
export type ChatRequest = {
  messages?: ChatMessage[];
  tools?: Array<{ type?: string; function?: { name?: string; description?: string; parameters?: Obj } }>;
};
type Block = Obj & { type: string };
type Turn = { role: 'user' | 'assistant'; content: Block[] };

function plain(content: unknown): string {
  if (typeof content === 'string') return content;
  if (!Array.isArray(content)) return '';
  return content.map((part) => (part && typeof part.text === 'string' ? part.text : '')).join('');
}

function parseArgs(raw: string | undefined): Obj {
  try {
    const value = JSON.parse(raw || '{}');
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

/** ElevenLabs aggiunge campi suoi e `enum: null`: Anthropic rifiuta l'intera richiesta. Passa solo JSON Schema pulito. */
function cleanSchema(schema: Obj): Obj {
  const out: Obj = { type: schema.type || 'string' };
  if (schema.description) out.description = schema.description;
  if (Array.isArray(schema.enum) && schema.enum.length) out.enum = schema.enum;
  if (schema.items && typeof schema.items === 'object') out.items = cleanSchema(schema.items as Obj);
  if (schema.type === 'object') {
    const props = Object.entries((schema.properties || {}) as Record<string, Obj>);
    out.properties = Object.fromEntries(props.map(([name, value]) => [name, cleanSchema(value)]));
    if (Array.isArray(schema.required)) out.required = schema.required.filter((name) => props.some(([key]) => key === name));
  }
  return out;
}

export function toAnthropic(request: ChatRequest) {
  const messages = Array.isArray(request.messages) ? request.messages : [];
  const firstTalk = messages.findIndex((m) => m.role !== 'system' && m.role !== 'developer');
  const head = firstTalk < 0 ? messages.length : firstTalk;
  const prompt = messages.slice(0, head).map((m) => plain(m.content)).join('\n\n').replace(/\r\n/g, '\n');

  const mark = prompt.lastIndexOf(STABLE_END);
  const cut = mark < 0 ? prompt.length : mark + STABLE_END.length;
  const stable = splitPerCall(prompt.slice(0, cut));
  const system: Block[] = [
    { type: 'text', text: stable.text, cache_control: { type: 'ephemeral', ttl: '1h' } },
    // La guida lo vuole in fondo a tutto: prima della conoscenza ripescata pesava meno.
    { type: 'text', text: [stable.facts, prompt.slice(cut).trim(), FAST].filter(Boolean).join('\n\n') },
  ];

  const turns: Turn[] = [];
  const push = (role: Turn['role'], blocks: Block[]) => {
    if (!blocks.length) return;
    const last = turns.at(-1);
    if (last?.role === role) last.content.push(...blocks);
    else turns.push({ role, content: blocks });
  };
  // Ogni strumento chiamato vuole il suo esito nel turno subito dopo: se manca (cliente che interrompe) si scrive noi.
  // L'esito si cerca in tutta la cronologia: se il cliente parla prima che arrivi non va perso (doppio link di pagamento).
  const results = new Map<string, string>();
  for (const m of messages) if (m.role === 'tool' && m.tool_call_id) results.set(m.tool_call_id, plain(m.content).trim() || 'Fatto.');
  for (const m of messages.slice(head)) {
    const text = plain(m.content).trim();
    if (m.role === 'tool') continue;
    if (m.role === 'assistant') {
      const asked: string[] = [];
      const blocks: Block[] = text ? [{ type: 'text', text }] : [];
      for (const callItem of m.tool_calls || []) {
        if (!callItem.id || !callItem.function?.name) continue;
        blocks.push({ type: 'tool_use', id: callItem.id, name: callItem.function.name, input: parseArgs(callItem.function.arguments) });
        asked.push(callItem.id);
      }
      push('assistant', blocks);
      push('user', asked.map((id) => ({ type: 'tool_result', tool_use_id: id, content: results.get(id) ?? 'Esito non ancora arrivato.' })));
    } else if (text) {
      push('user', [{ type: 'text', text: m.role === 'user' ? text : `[Nota di sistema, non detta dal cliente] ${text}` }]);
    }
  }
  if (turns[0]?.role !== 'user') turns.unshift({ role: 'user', content: [{ type: 'text', text: '[Il cliente ha chiamato]' }] });
  if (turns.at(-1)?.role !== 'user') push('user', [{ type: 'text', text: '[Il cliente resta in silenzio]' }]);

  push('user', [{ type: 'text', text: HURRY }]);

  const tools = (request.tools || [])
    .filter((tool) => tool.function?.name)
    .map((tool) => ({
      name: tool.function!.name!,
      description: tool.function!.description || '',
      input_schema: cleanSchema({ ...(tool.function!.parameters || {}), type: 'object' }),
    }));
  return {
    model: VOICE_LLM_MODEL,
    max_tokens: MAX_TOKENS,
    stream: true,
    output_config: { effort: 'low' },
    system,
    messages: turns,
    ...(tools.length ? { tools } : {}),
  };
}

/** Intestazione che manda solo l'agente ElevenLabs: derivata dalla chiave che il sito ha già, il browser non la vede mai. */
export function voiceLlmGate(apiKey: string): string {
  return crypto.createHmac('sha256', apiKey).update('luis-llm-v1').digest('base64url');
}

/** Ultimo pezzo coi conteggi (ElevenLabs li chiede): nelle sue metriche si vede quanto prompt viene dalla cache. */
export function usageChunk(id: string, usage: Obj): Obj {
  const cached = Number(usage.cache_read_input_tokens) || 0;
  const prompt = (Number(usage.input_tokens) || 0) + (Number(usage.cache_creation_input_tokens) || 0) + cached;
  const completion = Number(usage.output_tokens) || 0;
  return {
    id,
    object: 'chat.completion.chunk',
    created: Math.floor(Date.now() / 1000),
    model: VOICE_LLM_MODEL,
    choices: [],
    usage: { prompt_tokens: prompt, completion_tokens: completion, total_tokens: prompt + completion, prompt_tokens_details: { cached_tokens: cached } },
  };
}

/** Traduce gli eventi di Anthropic in pezzi Chat Completions. Uno per risposta: tiene il conto degli strumenti. */
export function createChunkMapper(id: string, created = Math.floor(Date.now() / 1000)) {
  const toolIndex = new Map<number, number>();
  const chunk = (delta: Obj, finish: string | null = null) => ({
    id,
    object: 'chat.completion.chunk',
    created,
    model: VOICE_LLM_MODEL,
    choices: [{ index: 0, delta, finish_reason: finish }],
  });
  return (event: Obj): Obj | null => {
    const index = Number(event.index);
    if (event.type === 'content_block_start') {
      const block = event.content_block as Obj;
      if (block?.type !== 'tool_use') return null;
      toolIndex.set(index, toolIndex.size);
      return chunk({
        tool_calls: [{ index: toolIndex.get(index), id: block.id, type: 'function', function: { name: block.name, arguments: '' } }],
      });
    }
    if (event.type === 'content_block_delta') {
      const delta = event.delta as Obj;
      if (delta?.type === 'text_delta' && delta.text) return chunk({ role: 'assistant', content: delta.text });
      if (delta?.type === 'input_json_delta' && delta.partial_json) {
        return chunk({ tool_calls: [{ index: toolIndex.get(index) ?? 0, function: { arguments: delta.partial_json } }] });
      }
      return null;
    }
    if (event.type === 'message_delta') {
      const stop = (event.delta as Obj)?.stop_reason;
      if (!stop) return null;
      return chunk({}, stop === 'tool_use' ? 'tool_calls' : stop === 'max_tokens' ? 'length' : 'stop');
    }
    return null;
  };
}
