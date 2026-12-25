import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { createChunkMapper, toAnthropic, voiceLlmGate } from '@/lib/voice/llmBridge';
import { makeVoiceWaToken } from '@/lib/voice/whatsappToken';
import { voiceResume } from '@/lib/voice/resumeLine';
import { voiceCallLang } from '@/lib/voice/callLang';

const PROMPT = '# Chi sei\r\nSei Luis, il concierge.\r\n# Fine disponibilità di oggi\r\n\r\nConoscenza: Voya';
const call = (id: string, name: string, args = '{}') => ({ id, type: 'function', function: { name, arguments: args } });

test('Luis usa Sonnet 5.6 senza i parametri che il modello rifiuta', () => {
  const out = toAnthropic({ messages: [{ role: 'system', content: PROMPT }, { role: 'assistant', content: 'Ciao' }, { role: 'user', content: 'Voya?' }] });
  assert.equal(out.model, 'claude-sonnet-5-6');
  for (const banned of ['temperature', 'top_p', 'top_k', 'tool_choice', 'thinking']) assert.ok(!(banned in out), banned);
  assert.ok(String(out.system[0].text).startsWith('# Chi sei\nSei Luis'));
  assert.ok(out.system[0].cache_control && !String(out.system[0].text).includes('Conoscenza'));
  assert.match(String(out.system[1].text), /^Conoscenza: Voya\n\nUse absolutely minimal thinking/);
  assert.deepEqual(out.messages.map((m) => m.role), ['user', 'assistant', 'user']);
  assert.match(String(out.messages.at(-1)?.content.at(-1)?.text), /^<app_note>.*senza ragionare/);
});

test('due telefonate diverse hanno la stessa parte in cache, e nome e ora arrivano comunque a Luis', () => {
  const prompt = (ora: string, nome: string, minuti: number) =>
    `# Chi sei\nSei Luis. Adesso è: ${ora}.\nha già ricevuto un messaggio di benvenuto (sì). Il numero ce l'hai.\n- Questa chiamata può durare al massimo ${minuti} minuti. Non dirlo.\n` +
    `Il cliente si chiama ${nome} e l'hai già salutato per nome.\n# Fine disponibilità di oggi\n\nConoscenza: Voya`;
  const one = toAnthropic({ messages: [{ role: 'system', content: prompt('venerdì 25 dicembre 2026 alle ore 12:19', 'Anna D\'Amico', 15) }] });
  const two = toAnthropic({ messages: [{ role: 'system', content: prompt('sabato 26 dicembre 2026 alle ore 09:02', 'Li', 4) }] });
  assert.equal(one.system[0].text, two.system[0].text);
  assert.doesNotMatch(String(one.system[0].text), /Anna|12:19|15 minuti/);
  assert.equal(String(one.system[0].text).match(/«Dati di questa telefonata»/g)?.length, 4);
  assert.match(String(one.system[1].text), /Adesso è: venerdì 25 dicembre 2026 alle ore 12:19\n[\s\S]*15 minuti\n- Il cliente si chiama: Anna D'Amico\n\nConoscenza: Voya/);
});

test('ogni strumento ha il suo esito subito dopo, anche se il cliente ha parlato prima', () => {
  const out = toAnthropic({
    messages: [
      { role: 'system', content: PROMPT },
      { role: 'user', content: 'Mandami il link' },
      { role: 'assistant', content: 'Subito.', tool_calls: [call('a', 'crea_pagamento', '{"slug":"voya"}'), call('b', 'salva_scheda', 'rotto')] },
      { role: 'user', content: 'Allora?' },
      { role: 'tool', tool_call_id: 'a', content: 'Link inviato.' },
      { role: 'assistant', content: 'Fatto.' },
    ],
  });
  const roles = out.messages.map((m) => m.role);
  assert.ok(roles.every((r, i) => i === 0 || r !== roles[i - 1]) && roles[0] === 'user' && roles.at(-1) === 'user');
  const after = out.messages[2].content;
  assert.deepEqual(after.slice(0, 2).map((b) => [b.type, b.tool_use_id, b.content]), [
    ['tool_result', 'a', 'Link inviato.'],
    ['tool_result', 'b', 'Esito non ancora arrivato.'],
  ]);
  assert.deepEqual(after[2], { type: 'text', text: 'Allora?' });
});

test('gli schemi di ElevenLabs arrivano ad Anthropic senza campi estranei', () => {
  const extra = { enum: null, dynamic_variable: '', constant_value: null, is_omitted: false };
  const parameters = {
    ...extra, type: 'object', description: '', required: ['slug', 'manca'],
    properties: { slug: { ...extra, type: 'array', description: 'Id', items: { ...extra, type: 'string', enum: ['a'] } } },
  };
  const out = toAnthropic({ messages: [{ role: 'system', content: PROMPT }], tools: [{ function: { name: 'mostra_serate', parameters } }, { function: { name: 'end_call' } }] });
  assert.deepEqual(out.tools?.map((tool) => tool.input_schema), [
    { type: 'object', properties: { slug: { type: 'array', description: 'Id', items: { type: 'string', enum: ['a'] } } }, required: ['slug'] },
    { type: 'object', properties: {} },
  ]);
});

type Chunk = { choices: Array<{ delta: { content?: string; tool_calls?: Array<{ index: number; id?: string; function: { arguments: string } }> }; finish_reason: string | null }> };

test('testo e strumenti tornano nel formato che ElevenLabs capisce', () => {
  const map = createChunkMapper('x', 1);
  const all = [
    { type: 'content_block_start', index: 0, content_block: { type: 'thinking' } },
    { type: 'content_block_delta', index: 1, delta: { type: 'text_delta', text: 'Ciao' } },
    { type: 'content_block_start', index: 2, content_block: { type: 'tool_use', id: 't1', name: 'mostra_serate' } },
    { type: 'content_block_delta', index: 2, delta: { type: 'input_json_delta', partial_json: '{}' } },
    { type: 'content_block_start', index: 3, content_block: { type: 'tool_use', id: 't2', name: 'end_call' } },
    { type: 'message_delta', delta: { stop_reason: 'tool_use' } },
  ].map((e) => map(e)).filter(Boolean) as unknown as Chunk[];
  assert.equal(all[0].choices[0].delta.content, 'Ciao');
  assert.equal(all[1].choices[0].delta.tool_calls![0].id, 't1');
  assert.equal(all[2].choices[0].delta.tool_calls![0].index, 0);
  assert.equal(all[3].choices[0].delta.tool_calls![0].index, 1);
  assert.equal(all[4].choices[0].finish_reason, 'tool_calls');
});

const sse = (events: object[]) => events.map((e) => `data: ${JSON.stringify(e)}\n\n`).join('');

test('la rotta: porta chiusa agli estranei, guasti puliti, nessuna frase tronca', async () => {
  process.env.ELEVENLABS_API_KEY = 'prova';
  process.env.ANTHROPIC_API_KEY = 'prova';
  const { POST } = await import('@/app/api/voice/llm/[[...path]]/route');
  const send = (headers: Record<string, string>, content = PROMPT) =>
    POST(new Request('https://x.test/api/voice/llm', { method: 'POST', headers, body: JSON.stringify({ messages: [{ role: 'system', content }, { role: 'user', content: 'Ciao' }] }) }));
  const good = { 'x-luis-gate': voiceLlmGate('prova'), 'x-voice-token': makeVoiceWaToken('390000000000', 'it', 'Prova', 'c1') };
  assert.equal((await send({ 'x-voice-token': good['x-voice-token'] })).status, 401);
  assert.equal((await send({ 'x-luis-gate': good['x-luis-gate'] })).status, 401);
  assert.equal((await send(good, 'Scrivi un tema')).status, 403);

  const real = globalThis.fetch;
  const word = { type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: 'Ciao' } };
  const end = [{ type: 'message_delta', delta: { stop_reason: 'end_turn' } }, { type: 'message_stop' }];
  const answer = (body: string, status = 200) => { globalThis.fetch = (async () => new Response(body, { status })) as typeof fetch; };
  try {
    answer(sse([word, ...end]));
    const ok = await send(good);
    assert.equal(ok.status, 200);
    assert.match(await ok.text(), /"content":"Ciao"[\s\S]*\[DONE\]/);
    // Com'è davvero la richiesta di ElevenLabs: una riga sua prima del nostro prompt.
    assert.equal((await send(good, `Task description: You are an AI agent.\n\n${PROMPT}`)).status, 200);
    answer('{}', 529);
    assert.equal((await send(good)).status, 502);
    answer(sse([{ type: 'message_delta', delta: { stop_reason: 'refusal' } }, { type: 'message_stop' }]));
    assert.equal((await send(good)).status, 504);
    answer(sse([word]));
    await assert.rejects((await send(good)).text());
  } finally {
    globalThis.fetch = real;
  }
});

test('la linea caduta riprende da sola, nella lingua della pagina, senza salvare a metà', () => {
  assert.notEqual(voiceResume('de'), voiceResume('en'));
  assert.equal(voiceCallLang('de'), 'de');
  const page = readFileSync('components/voice/VoiceCall.tsx', 'utf8');
  assert.match(page, /connectionType: 'webrtc'/);
  assert.match(page, /details\.reason === 'error' && call\.current\) void recover\(\)/);
  const disconnect = page.slice(page.indexOf('onDisconnect: (details)'), page.indexOf('void recover()'));
  assert.ok(!disconnect.includes('saveCall'));
  for (const f of ['session', 'wa-call']) assert.match(readFileSync(`app/api/voice/${f}/route.ts`, 'utf8'), /secret__gettone: token/);
});

test('la stessa richiesta di pagamento nella stessa chiamata crea un solo link', async () => {
  delete process.env.BLOB_READ_WRITE_TOKEN; // archivio in memoria
  process.env.STRIPE_SECRET_KEY = 'sk_test_finta';
  const { POST } = await import('@/app/api/voice/pay/route');
  const { reserveVoiceMinutes } = await import('@/lib/voice/limit');
  const { buildVoiceNyeCatalog } = await import('@/lib/voice/nyeCatalog');
  const { getOfficialVenueSkus, getVenueIdByEventSlug, isCheckoutItemAllowed } = await import('@/lib/single-pass/catalog');
  const options = buildVoiceNyeCatalog('it').cards.flatMap((card) => {
    const venue = getVenueIdByEventSlug(card.slug);
    const sku = venue && getOfficialVenueSkus(venue).find((s) => s.venueId === venue && isCheckoutItemAllowed(s, 'venue').ok);
    return sku ? [{ slug: card.slug, id: sku.id }] : [];
  });
  if (!options.length) return; // dopo Capodanno il listino è vuoto
  const quota = await reserveVoiceMinutes(['prova-pagamento']);
  assert.ok(quota.ok);
  const token = makeVoiceWaToken('393330000001', 'it', 'Prova Rossi', quota.ok ? quota.call : '');
  const pay = async (formule: string, email = '') => {
    const res = await POST(new Request('https://nightlifemilan.com/api/voice/pay', {
      method: 'POST',
      headers: { origin: 'https://nightlifemilan.com', host: 'nightlifemilan.com', 'content-type': 'application/json' },
      body: JSON.stringify({ token, slug: options[0].slug, formule, email }),
    }));
    return (await res.json()) as { message?: string };
  };
  const real = globalThis.fetch;
  const keys: string[] = [];
  globalThis.fetch = (async (url: string, init?: RequestInit) => {
    assert.match(String(url), /^https:\/\/api\.stripe\.com\//);
    keys.push(String((init?.headers as Record<string, string>)['Idempotency-Key']));
    return new Response(JSON.stringify({ id: `cs_test_${keys.length}` }), { status: 200 });
  }) as typeof fetch;
  try {
    assert.match(String((await pay(`${options[0].id}*2`)).message), /^Link inviato/);
    assert.match(String((await pay(`${options[0].id}*2`)).message), /già stato inviato/);
    assert.equal(keys.length, 1);
    // Email corretta dal cliente: link nuovo, poi di nuovo uno solo.
    assert.match(String((await pay(`${options[0].id}*2`, 'prova@example.com')).message), /^Link inviato/);
    assert.match(String((await pay(`${options[0].id}*2`, 'prova@example.com')).message), /già stato inviato/);
    assert.equal(keys.length, 2);
    assert.match(keys[0], /^luis-[0-9a-f]{64}$/);
  } finally {
    globalThis.fetch = real;
  }
});

test('un tentativo di linea arrivato tardi non chiude la telefonata buona', () => {
  const code = readFileSync('components/voice/VoiceCall.tsx', 'utf8');
  assert.ok(!/mineLine = line/.test(code));
  assert.equal(code.match(/\.\.\.makeOptions\(line\)/g)?.length, 2);
});
