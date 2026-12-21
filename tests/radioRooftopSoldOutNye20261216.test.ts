import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  getSoldOutPricesVisibleAlternativeSlug,
  isSoldOutPricesVisibleNye,
  isSoldOutSinglePassVenue,
  isWhatsAppOnlyReopenedNye,
} from '@/lib/capodanno/soldOutPricesVisibleNye';
import { buildVoiceNyeCatalog } from '@/lib/voice/nyeCatalog';
import { CAPODANNO_EVENTS } from '@/lib/capodannoEvents';

// Luigi, 21 dic 2026: Radio Rooftop riaperto online solo-WhatsApp (prezzi visibili, carrello spento, redirect WhatsApp -> Voya).
const SLUG = 'capodanno-radio-rooftop-milano';

test('Radio Rooftop Capodanno: riaperto solo-WhatsApp sul sito, checkout spento, alternativa PR Voya', () => {
  assert.equal(isWhatsAppOnlyReopenedNye(SLUG), true);
  assert.equal(isSoldOutPricesVisibleNye(SLUG), false);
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
