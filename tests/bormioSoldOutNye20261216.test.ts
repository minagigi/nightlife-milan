import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  getSoldOutPricesVisibleAlternativeSlug,
  isSoldOutPricesVisibleNye,
  isSoldOutSinglePassVenue,
  isWhatsAppOnlyReopenedNye,
} from '@/lib/capodanno/soldOutPricesVisibleNye';
import { buildVoiceNyeCatalog } from '@/lib/voice/nyeCatalog';

// Luigi, 21 dic 2026: riapertura online solo-WhatsApp (prezzi visibili, zero carrello, pulsante WhatsApp -> partner PR).
const BORMIO_NYE = [
  'capodanno-qc-terme-bormio-bagni-nuovi-vecchi',
  'capodanno-bormio-residence-le-orchidee',
  'capodanno-in-baita-motoslitta-livigno-bormio-madesimo-tonale',
];

test('Bormio Capodanno: riaperto online solo-WhatsApp (niente badge sold out), checkout spento, alternative PR aperte fuori Bormio', () => {
  for (const slug of BORMIO_NYE) {
    assert.equal(isWhatsAppOnlyReopenedNye(slug), true, slug);
    assert.equal(isSoldOutPricesVisibleNye(slug), false, slug);
    const alt = getSoldOutPricesVisibleAlternativeSlug(slug);
    assert.ok(!isWhatsAppOnlyReopenedNye(alt), `alternativa aperta per ${slug}`);
    assert.ok(!alt.includes('bormio'), `alternativa fuori Bormio per ${slug}`);
  }
  assert.equal(isSoldOutSinglePassVenue('bormio-orchidee'), true);
});

test('Bormio Capodanno: Luis non lo propone', () => {
  for (const lang of ['it', 'en'] as const) {
    const catalog = buildVoiceNyeCatalog(lang);
    for (const slug of BORMIO_NYE) assert.ok(!catalog.cards.some((c) => c.slug === slug), `${slug} ${lang}`);
    assert.ok(catalog.cards.length > 0);
  }
});
