import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  getSoldOutPricesVisibleAlternativeSlug,
  isSoldOutPricesVisibleNye,
  isSoldOutSinglePassVenue,
} from '@/lib/capodanno/soldOutPricesVisibleNye';
import { buildVoiceNyeCatalog } from '@/lib/voice/nyeCatalog';

// Luigi, 16 dic 2026: Bormio, le disponibilità per noi sono terminate: «dichiara sold out».
const BORMIO_NYE = [
  'capodanno-qc-terme-bormio-bagni-nuovi-vecchi',
  'capodanno-bormio-residence-le-orchidee',
  'capodanno-in-baita-motoslitta-livigno-bormio-madesimo-tonale',
];

test('Bormio Capodanno: tutti sold out sul sito, checkout spento, alternative aperte', () => {
  for (const slug of BORMIO_NYE) {
    assert.equal(isSoldOutPricesVisibleNye(slug), true, slug);
    const alt = getSoldOutPricesVisibleAlternativeSlug(slug);
    assert.ok(!isSoldOutPricesVisibleNye(alt), `alternativa aperta per ${slug}`);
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
