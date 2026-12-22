import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { tr } from '@/lib/i18n/t';
import { PAGE_DICT } from '@/lib/i18n/pageDict.generated';
import { VENUE_BOTTLE_LISTS, fillBottleFacts, getVenueBottleList, isOlderThanAYear } from '@/lib/bottleLists';
import { getClubGestionaleMatrix35 } from '@/lib/clubs/gestionaleNiceRates35';

const LOCALES = 'es fr de pt nl ru tr zh ar bg hr cs da et fi el hu ga lv lt mt pl ro sk sl sv no is uk sq sr bs mk'.split(' ');
const page = fs.readFileSync('app/[locale]/bottle-prices/page.tsx', 'utf-8');
const faq = fs.readFileSync('app/[locale]/faq/page.tsx', 'utf-8');

test('ogni testo della pagina bottiglie è tradotto nelle 33 lingue, coi segnaposto', () => {
  const keys = [...page.matchAll(/tr\(locale, '((?:[^'\\]|\\.)*)'/g)].map((m) => m[1].replace(/\\'/g, "'"));
  assert.ok(new Set(keys).size >= 24);
  for (const key of keys) {
    const holes = (key.match(/\{\w+\}/g) ?? []).sort().join();
    for (const l of LOCALES) {
      const v = tr(l, key, '');
      assert.ok((PAGE_DICT[key] as Record<string, string> | undefined)?.[l], `manca ${l}: ${key}`);
      assert.equal((v.match(/\{\w+\}/g) ?? []).sort().join(), holes, `${l}: ${key}`);
      assert.doesNotMatch(fillBottleFacts(v).replace('{date}', '').replace('{n}', ''), /[{}]/);
    }
  }
});

test('nessuna fascia inventata né locale nascosto', () => {
  for (const src of [page, faq]) assert.doesNotMatch(src, /120–200|€180-220|bottleData|Armani Privé hanno|isIt\s*\?\s*'Sì/);
  assert.doesNotMatch(JSON.stringify(VENUE_BOTTLE_LISTS) + page, /Gattopardo|Terrazza (Duomo )?21/i);
});

test('i listini hanno data e prezzi plausibili; quelli vecchi si dichiarano', () => {
  for (const v of VENUE_BOTTLE_LISTS) {
    if (v.bottles.length) assert.ok(v.listDate, v.name);
    for (const r of v.bottles) for (const p of [r.floor, r.prive ?? r.floor].flat()) assert.ok(p >= 80 && p <= 3000, `${v.name} ${r.name}`);
  }
  assert.deepEqual(VENUE_BOTTLE_LISTS.filter((v) => isOlderThanAYear(v.listDate)).map((v) => v.venueId), ['v-pineta', 'v-magazzini', 'v-11clubroom']);
  assert.ok(!VENUE_BOTTLE_LISTS.some((l) => l.venueId === 'v-tom'), 'il listino della sola notte del 31/12 resta nella pagina evento');
});

test('la scheda del club mostra gli stessi prezzi della pagina', () => {
  for (const id of ['v-mibmilano', 'v-theclub', 'v-aria']) {
    assert.equal(getClubGestionaleMatrix35(id, 'it')?.bottleItems.length, getVenueBottleList(id)?.bottles.length);
  }
});
