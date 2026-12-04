import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  BG_BS_LISTINI,
  BG_BS_LISTINO_LOCALES,
  CAPOGIRO_DECEMBER_2026,
  bgBsListinoSummary,
  getBgBsListinoCopy35,
} from '../lib/bergamo-brescia/listini';
import { enabledLocaleCodes } from '../lib/i18n/localeRegistry';

const items = (id: keyof typeof BG_BS_LISTINI) => (BG_BS_LISTINI[id] || []).flatMap((g) => g.categories.flatMap((c) => c.items));
const price = (id: keyof typeof BG_BS_LISTINI, name: string) => items(id).find((i) => i.name === name)?.price;

test('listini BG/BS: copia in tutte le lingue del sito', () => {
  for (const l of enabledLocaleCodes) assert.ok(BG_BS_LISTINO_LOCALES.includes(l), `manca la lingua ${l}`);
  for (const l of BG_BS_LISTINO_LOCALES) {
    const c = getBgBsListinoCopy35(l);
    assert.ok(c.heading.includes('{venue}'), l);
    assert.ok(c.pass.includes('{n}'), l);
  }
});

test('Capogiro: prezzi dal messaggio del 3/12/2026', () => {
  const cap = items('v-capogiro-bergamo');
  assert.deepEqual(cap.map((i) => [i.key, i.price]), [['dinnerNight', 65], ['man', 20], ['woman', 15], ['tableMin', 390]]);
});

test('Setai: listino tavoli del sabato, inverno 2026', () => {
  const s = items('v-setai-bergamo');
  assert.equal(s.length, 63);
  assert.equal(price('v-setai-bergamo', 'Prosecco'), 70);
  assert.equal(price('v-setai-bergamo', 'Moët & Chandon 6 L'), 1400);
  assert.equal(price('v-setai-bergamo', 'Grey Goose 6 L'), 1300);
  assert.ok(s.every((i) => i.price > 0));
});

test('Number One: listino bottiglie Winter Season 2026-2027', () => {
  assert.equal(items('v-number-one-brescia').length, 42);
  assert.equal(price('v-number-one-brescia', 'Moët Brut'), 140);
  assert.equal(price('v-number-one-brescia', 'Belvedere Mathusalem 6 L'), 1300);
  assert.equal(price('v-number-one-brescia', 'Dom Pérignon Magnum'), 1000);
});

test('programma Capogiro di dicembre e sintesi llms', () => {
  assert.equal(CAPOGIRO_DECEMBER_2026.length, 12);
  assert.equal(CAPOGIRO_DECEMBER_2026.at(-1)?.capogiro, 'Capodanno a Rio');
  assert.match(bgBsListinoSummary('v-capogiro-bergamo', 'it') || '', /Ingresso uomo con drink €20/);
  assert.match(bgBsListinoSummary('v-setai-bergamo', 'en') || '', /€70–€1,400/);
});

test('Capogiro: niente «ingressi inclusi» sui tavoli in nessuna lingua', async () => {
  const { bgBsGroupLabel } = await import('../lib/bergamo-brescia/listini');
  const g = (BG_BS_LISTINI['v-capogiro-bergamo'] || []).find((x) => x.key === 'tables')!;
  for (const l of BG_BS_LISTINO_LOCALES) {
    const lab = bgBsGroupLabel(g, getBgBsListinoCopy35(l));
    assert.ok(!/[（(]/.test(lab), `${l}: ${lab}`);
  }
  assert.equal(bgBsGroupLabel(g, getBgBsListinoCopy35('it')), 'Tavoli con bottiglia');
});

test('Setai: listino solo sulle serate del sabato', async () => {
  const { getBgBsListinoForNight } = await import('../lib/bergamo-brescia/listini');
  assert.ok(getBgBsListinoForNight('v-setai-bergamo', 'saturday'));
  assert.equal(getBgBsListinoForNight('v-setai-bergamo', 'friday'), null);
  assert.equal(getBgBsListinoForNight('v-setai-bergamo', undefined), null);
  assert.ok(getBgBsListinoForNight('v-capogiro-bergamo', 'friday'));
  assert.ok(getBgBsListinoForNight('v-number-one-brescia', undefined));
});
