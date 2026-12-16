import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  getSoldOutPricesVisibleAlternativeSlug,
  isSoldOutPricesVisibleNye,
  isSoldOutSinglePassVenue,
} from '@/lib/capodanno/soldOutPricesVisibleNye';
import { buildVoiceNyeCatalog } from '@/lib/voice/nyeCatalog';
import { CAPODANNO_EVENTS } from '@/lib/capodannoEvents';

// Luigi, 16 dic 2026: «metti sold out il capodanno a radio rooftop e come non disponibile,
// sia su sito che su bot che su concierge».
const SLUG = 'capodanno-radio-rooftop-milano';

test('Radio Rooftop Capodanno: sold out sul sito, checkout spento, alternativa Voya', () => {
  assert.equal(isSoldOutPricesVisibleNye(SLUG), true);
  assert.equal(isSoldOutSinglePassVenue('radio-rooftop'), true);
  assert.equal(getSoldOutPricesVisibleAlternativeSlug(SLUG), 'capodanno-voya-rooftop-milano');
});

test('Radio Rooftop Capodanno: Luis non lo propone in nessuna lingua', () => {
  for (const lang of ['it', 'en'] as const) {
    const catalog = buildVoiceNyeCatalog(lang);
    assert.ok(!catalog.cards.some((c) => c.slug === SLUG), `card ${lang}`);
    assert.ok(!/radio rooftop/i.test(catalog.text), `testo ${lang}`);
    assert.ok(catalog.cards.length > 0, `catalogo ${lang} non vuoto`);
  }
});

test('Le guide Capodanno rooftop non danno più Radio Rooftop tra gli aperti', () => {
  const texts = CAPODANNO_EVENTS.map((e) => `${e.descriptionIt} ${e.descriptionEn}`).join(' ');
  assert.ok(!/rooftop panoramici \(Terrazza Duomo 21, Radio Rooftop/.test(texts));
});
