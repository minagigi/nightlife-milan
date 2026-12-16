import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  getSoldOutPricesVisibleAlternativeSlug,
  isSoldOutPricesVisibleNye,
  isSoldOutSinglePassVenue,
} from '@/lib/capodanno/soldOutPricesVisibleNye';
import { buildVoiceNyeCatalog } from '@/lib/voice/nyeCatalog';
import { buildVoiceWeeklyCatalog } from '@/lib/voice/weeklyCatalog';

// Luigi, 16 dic 2026: «metti il TOM come sold out», «sold out sito bot concierge telefono».
const SLUG = 'capodanno-tom-the-ordinary-market-milano';

test('TOM Capodanno: sold out sul sito, checkout spento, alternativa Bobino', () => {
  assert.equal(isSoldOutPricesVisibleNye(SLUG), true);
  assert.equal(isSoldOutSinglePassVenue('tom-milano'), true);
  assert.equal(getSoldOutPricesVisibleAlternativeSlug(SLUG), 'capodanno-bobino-milano');
});

test('TOM Capodanno: Luis non lo propone per il 31/12 in nessuna lingua', () => {
  for (const lang of ['it', 'en'] as const) {
    const catalog = buildVoiceNyeCatalog(lang);
    assert.ok(!catalog.cards.some((c) => c.slug === SLUG), `card ${lang}`);
    assert.ok(catalog.cards.length > 0, `catalogo ${lang} non vuoto`);
  }
});

test('TOM giovedì: resta nel listino settimanale con la nota del 31/12', () => {
  const now = new Date(2026, 11, 16);
  const it = buildVoiceWeeklyCatalog('it', now).split('\n').filter((r) => /\bTOM\b/i.test(r));
  const en = buildVoiceWeeklyCatalog('en', now).split('\n').filter((r) => /\bTOM\b/i.test(r));
  assert.ok(it.length > 0 && en.length > 0, 'serata del TOM ancora in vendita');
  assert.ok(it.some((r) => r.startsWith('giovedì') && r.includes('il 31/12 no')), it.join(' / '));
  assert.ok(en.some((r) => r.startsWith('Thursday') && r.includes('not on Dec 31')), en.join(' / '));
});
