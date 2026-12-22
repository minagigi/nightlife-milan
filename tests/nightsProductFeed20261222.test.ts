import assert from 'node:assert/strict';
import test from 'node:test';
import { buildMerchantFeedItems, renderMerchantFeedXml } from '../lib/googleMerchantFeed';
import { buildCapodannoCatalogItems, buildNightsFeedItems, firstEuro, weeklyPrice } from '../lib/nightsProductFeed';
import { resolveCatalogSku } from '../lib/single-pass/catalog';

const NOW = Date.parse('2026-12-22T19:00:00+01:00');
const items = buildNightsFeedItems(NOW);

test('serate: id unici, prezzo, foto e link in ogni riga', () => {
  assert.ok(items.length > 300);
  assert.equal(new Set(items.map((i) => i.id)).size, items.length);
  for (const i of items) {
    assert.ok(i.priceCents >= 500, i.id);
    assert.match(i.link, /^https:\/\/nightlifemilan\.com\/it\//);
    assert.match(i.imageLink, /^https:\/\//);
    assert.ok(i.id.length <= 100 && i.title.length <= 150);
  }
});

test('i due cataloghi non si sovrappongono: nessun Capodanno nelle serate', () => {
  const nye = new Set(buildMerchantFeedItems(NOW).map((i) => i.id));
  assert.equal(items.some((i) => nye.has(i.id)), false);
  assert.equal(items.some((i) => /capodanno|new year.?s eve|· gio 31 dic/i.test(i.title)), false);
});

test('gli id venduti online sono quelli del carrello', () => {
  const sold = items.filter((i) => i.id.startsWith('xceed:'));
  assert.ok(sold.length > 50);
  for (const i of sold) assert.ok(resolveCatalogSku(i.id, NOW), i.id);
});

test('esclusi Open Wine, Terrazza 21 e 55 Milano fuori dal sabato', () => {
  assert.equal(items.some((i) => /open\s*wine|terrazza (duomo )?21|ma\.re/i.test(`${i.title} ${i.description}`)), false);
  const fiftyFive = items.filter((i) => i.venueId === '55milano');
  assert.ok(fiftyFive.length > 0);
  assert.ok(fiftyFive.every((i) => /· sab |ogni sabato/.test(i.title)));
});

test('prezzi settimanali: fee sul venduto, cocktail al prezzo del locale, coperto ignorato', () => {
  assert.equal(firstEuro('From €1,500'), 1500);
  assert.equal(firstEuro('Upon request'), 0);
  assert.equal(weeklyPrice({ club: 'From €20', tables: '' })?.cents, 2400);
  assert.equal(weeklyPrice({ club: 'Lounge', tables: '', aperitif: 'Cocktails from €18' })?.cents, 1800);
  assert.equal(weeklyPrice({ club: 'x', tables: 'Club €350 (5 pax)', aperitif: 'cover €10' })?.cents, 42000);
  assert.equal(weeklyPrice({ club: 'x', tables: 'on request' }), null);
});

test('XML valido con gruppo per serata', () => {
  const xml = renderMerchantFeedXml(items.slice(0, 3), NOW, 'it', 'Serate');
  assert.match(xml, /Nightlife Milan – Serate/);
  assert.equal((xml.match(/<g:item_group_id>/g) || []).length, 3);
});

test('catalogo Capodanno: pacchetti del sito più Super G e Pre-NYE The Box, senza doppioni', () => {
  const base = buildMerchantFeedItems(NOW);
  const all = buildCapodannoCatalogItems(NOW);
  const extra = all.slice(base.length);
  assert.equal(new Set(all.map((i) => i.id)).size, all.length);
  assert.ok(extra.some((i) => /Super G Courmayeur/.test(i.title)));
  assert.ok(extra.some((i) => i.eventSlug === 'alessandro-thebox-20261230'));
  assert.ok(extra.every((i) => /Super G|The Box/.test(i.title)));
  const nights = new Set(items.map((i) => i.id));
  assert.equal(all.some((i) => nights.has(i.id)), false);
});
