import test from 'node:test';
import assert from 'node:assert/strict';

delete process.env.BLOB_READ_WRITE_TOKEN;

import { clearMemoryStoreForTests } from '@/lib/single-pass/store';
import {
  VOICE_BLOCK_MS,
  VOICE_WINDOW_MS,
  finishVoiceCall,
  markVoiceTimeWaster,
  reserveVoiceMinutes,
  voiceQuotaKeys,
} from '@/lib/voice/limit';
import { buildVoiceWeeklyCatalog } from '@/lib/voice/weeklyCatalog';
import { buildVoiceNyeCatalog } from '@/lib/voice/nyeCatalog';

const T0 = Date.parse('2026-12-20T20:00:00Z');
const S = 1000;

test('limite 15 min / 4 h: 900 prenotati, 600 contati, poi 300, poi rifiuto fino a inizio + 4 h', async () => {
  clearMemoryStoreForTests();
  const keys = voiceQuotaKeys('393330000001', '1.2.3.4', 'dev-a');
  const first = await reserveVoiceMinutes(keys, T0);
  assert.equal(first.ok, true);
  if (!first.ok) return;
  assert.equal(first.seconds, 900);
  assert.equal(await finishVoiceCall(first.call, T0 + 600 * S), 600);
  // Una seconda chiusura non riconta.
  assert.equal(await finishVoiceCall(first.call, T0 + 800 * S), null);

  const second = await reserveVoiceMinutes(keys, T0 + 700 * S);
  assert.equal(second.ok, true);
  if (!second.ok) return;
  assert.equal(second.seconds, 300);
  assert.equal(await finishVoiceCall(second.call, T0 + 2000 * S), 300);

  const third = await reserveVoiceMinutes(keys, T0 + 2100 * S);
  assert.equal(third.ok, false);
  if (third.ok) return;
  assert.equal(third.reason, 'quota');
  assert.equal(third.retryAt, T0 + VOICE_WINDOW_MS);

  // Dopo 4 ore dalla prima chiamata tornano liberi i suoi 600 secondi.
  const later = await reserveVoiceMinutes(keys, T0 + VOICE_WINDOW_MS + S);
  assert.equal(later.ok, true);
  if (later.ok) assert.equal(later.seconds, 600);
});

test('stesso IP e dispositivo con un altro numero: bloccato', async () => {
  clearMemoryStoreForTests();
  const a = await reserveVoiceMinutes(voiceQuotaKeys('393330000002', '5.6.7.8', 'dev-b'), T0);
  assert.equal(a.ok, true);
  const b = await reserveVoiceMinutes(voiceQuotaKeys('393330000003', '5.6.7.8', 'dev-b'), T0 + 10 * S);
  assert.equal(b.ok, false);
  if (!b.ok) assert.equal(b.reason, 'quota');
  // Stesso IP ma altro dispositivo: passa.
  const c = await reserveVoiceMinutes(voiceQuotaKeys('393330000004', '5.6.7.8', 'dev-c'), T0 + 20 * S);
  assert.equal(c.ok, true);
});

test('perditempo: il primo si segna, il secondo blocca 24 ore', async () => {
  clearMemoryStoreForTests();
  const keys = voiceQuotaKeys('393330000005', '9.9.9.9', 'dev-d');
  const one = await reserveVoiceMinutes(keys, T0);
  assert.equal(one.ok, true);
  if (!one.ok) return;
  assert.deepEqual(await markVoiceTimeWaster(one.call, T0 + 30 * S), { blocked: false });
  // Segnare due volte la stessa chiamata non conta doppio.
  assert.deepEqual(await markVoiceTimeWaster(one.call, T0 + 31 * S), { blocked: false });
  await finishVoiceCall(one.call, T0 + 60 * S);

  const two = await reserveVoiceMinutes(keys, T0 + 120 * S);
  assert.equal(two.ok, true);
  if (!two.ok) return;
  const at = T0 + 150 * S;
  assert.deepEqual(await markVoiceTimeWaster(two.call, at), { blocked: true });
  await finishVoiceCall(two.call, T0 + 180 * S);

  const three = await reserveVoiceMinutes(keys, T0 + 300 * S);
  assert.equal(three.ok, false);
  if (!three.ok) {
    assert.equal(three.reason, 'blocked');
    assert.equal(three.retryAt, at + VOICE_BLOCK_MS);
  }
  const after = await reserveVoiceMinutes(keys, at + VOICE_BLOCK_MS + S);
  assert.equal(after.ok, true);
});

test('listini per Luis: settimanale senza teatri, Capodanno con gli id delle formule', () => {
  for (const lang of ['it', 'en'] as const) {
    const weekly = buildVoiceWeeklyCatalog(lang, new Date(T0));
    assert.ok(weekly.length > 200, `listino settimanale ${lang} vuoto`);
    assert.doesNotMatch(weekly, /teatr|scala|zelig/i);
    const nye = buildVoiceNyeCatalog(lang, T0 - 10 * 24 * 3600 * S);
    assert.ok(nye.cards.length > 0, `listino Capodanno ${lang} vuoto`);
    assert.match(nye.text, /\{[A-Za-z0-9_.:-]+\} = /);
  }
});
