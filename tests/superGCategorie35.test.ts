import test from 'node:test';
import assert from 'node:assert/strict';
import LISTINI from '../lib/superg/listini.json';
import CATEGORIE from '../lib/superg/categorie35.json';
import { enabledLocaleCodes } from '../lib/i18n/locales';
import { superGCategoryName } from '../lib/superGListini';

// Decisione dell'utente del 4 dic 2026: «i nomi cambiano per ogni lingua seo oriented».
test('ogni categoria del listino Super G ha il nome tradotto in tutte le 35 lingue', () => {
  const cat = CATEGORIE as Record<string, Record<string, string>>;
  const names = new Set<string>();
  for (const groups of Object.values(LISTINI as Record<string, { categories: { name: string }[] }[]>)) {
    for (const g of groups) for (const c of g.categories) names.add(c.name);
  }
  assert.equal(enabledLocaleCodes.length, 35);
  for (const name of names) {
    assert.ok(cat[name], `categoria senza traduzioni: ${name}`);
    for (const l of enabledLocaleCodes) {
      assert.ok(cat[name][l]?.trim(), `${name} senza ${l}`);
    }
  }
  assert.equal(superGCategoryName('Primi', 'it') !== 'Primi' || cat.Primi.it === 'Primi', true);
  assert.notEqual(superGCategoryName('Vini rossi', 'en'), 'Vini rossi');
});
