import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { isSoldOutPricesVisibleNye } from '@/lib/capodanno/soldOutPricesVisibleNye';
import { buildCachedPageCspHeader, buildVoiceCallCspHeader } from '@/lib/csp';
import { getOfficialVenueSkus, getVenueIdByEventSlug } from '@/lib/single-pass/catalog';
import { VOICE_TEST_SLUG, isVoiceCallPath } from '@/lib/voice/config';
import { buildVoiceNyeCatalog } from '@/lib/voice/nyeCatalog';

const NOW = Date.parse('2026-12-14T20:00:00+01:00');

test('Alex propone solo serate di Milano che il checkout vende davvero', () => {
  for (const lang of ['it', 'en'] as const) {
    const { cards, text } = buildVoiceNyeCatalog(lang, NOW);
    assert.ok(cards.length >= 10, `${cards.length} serate`);
    for (const card of cards) {
      assert.ok(!isSoldOutPricesVisibleNye(card.slug), card.slug);
      assert.ok(!/teatr|scala|zelig|black-hole|ortodosso/i.test(card.slug), card.slug);
      const prices = getOfficialVenueSkus(getVenueIdByEventSlug(card.slug)!).map((s) => s.basePriceCents / 100);
      assert.ok(prices.includes(card.from), `${card.slug}: ${card.from} non è nel listino`);
      assert.ok(text.includes(`[${card.slug}]`));
      assert.match(card.href, lang === 'it' ? /^\/it\// : /^\/(?!it\/)/);
    }
    assert.ok(!/undefined|NaN|\bnull\b/.test(text));
  }
});

test('dopo Capodanno il listino si svuota', () => {
  assert.equal(buildVoiceNyeCatalog('it', Date.parse('2027-01-02T12:00:00+01:00')).cards.length, 0);
});

test('ElevenLabs e microfono sono ammessi solo sulla pagina della chiamata', () => {
  assert.ok(isVoiceCallPath(`/it/${VOICE_TEST_SLUG}`) && isVoiceCallPath(`/${VOICE_TEST_SLUG}`));
  assert.ok(!isVoiceCallPath('/it/checkout') && !isVoiceCallPath('/it'));
  assert.match(buildVoiceCallCspHeader(), /connect-src 'self' https:\/\/\*\.elevenlabs\.io wss:\/\/\*\.elevenlabs\.io/);
  assert.ok(!buildCachedPageCspHeader().includes('elevenlabs'));
  const config = readFileSync('next.config.ts', 'utf8');
  assert.ok(config.includes(`/${VOICE_TEST_SLUG}`));
  assert.ok(config.indexOf('microphone=(self)') > config.indexOf('microphone=()'));
});

test('la pagina pubblica della chiamata ha la CSP della voce (16 dic, caso Sammy)', async () => {
  const { VOICE_CALL_SLUG } = await import('@/lib/voice/callLink');
  for (const path of [`/${VOICE_CALL_SLUG}`, `/it/${VOICE_CALL_SLUG}`, `/en/${VOICE_CALL_SLUG}/`, '/it/prova-alex-k7m4x']) {
    assert.ok(isVoiceCallPath(path), path);
  }
  assert.ok(!isVoiceCallPath('/it/capodanno'));
});
