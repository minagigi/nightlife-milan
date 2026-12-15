// 15 dic 2026: voci dei locali uniformate nel CRM (casi presi dagli ordini pagati veri).
import assert from 'node:assert/strict';
import test from 'node:test';
import { canonicalVenuesForItems } from '../lib/crmVenueCanonical';

const one = (venueId: string, venueName: string, title = '', op: { venueName?: string; eventName?: string } | null = null) =>
  canonicalVenuesForItems([{ venueId, venueName, title }], op)[0];

test('Super G: Cortina e Faloria sono lo stesso locale, Cervinia a parte', () => {
  const a = one('club-event', 'SUPER G CORTINA', "Tavolo Super G Faloria, Cortina d'Ampezzo", { venueName: 'SUPER G CORTINA' });
  const b = one('club-event', 'SUPER G FALORIA CORTINA', 'Faloria NYE Dinner & Party - per person', { venueName: 'SUPER G FALORIA CORTINA' });
  const c = one('super-g-cervinia', 'Super G · Meraviglioso Cervinia', 'Super G Cervinia · Dinner & Party');
  assert.equal(a.key, 'super-g-cortina');
  assert.equal(b.key, 'super-g-cortina');
  assert.equal(c.key, 'super-g-cervinia');
});

test("Philipp's: tutte le scritture e il pacchetto Grand Gala vanno a un solo locale", () => {
  const keys = [
    one('club-event', "PHILIPP'S", 'SAINT', { venueName: "PHILIPP'S" }),
    one('club-event', "PHILIPP'S MILANO", 'Cena', { venueName: "PHILIPP'S MILANO" }),
    one('club-event', "Philipp's Milano - The Plein Hotel, Milan - Dinner & table voucher - Saturday 19 December 2026", ''),
    one('club-event', 'Grand Gala Gold package (2 guests each)', 'Grand Gala Gold package (2 guests each)', {
      eventName: "NYE 2027 at Philipp's Milano - Grand Gala Gold x2 (4 guests)",
    }),
  ].map((v) => v.key);
  assert.deepEqual(new Set(keys), new Set(['philipps-milano']));
});

test('Terrazza Duomo 21 e MA.RE (5° piano), Bobino, Carlsberg, Voya uniti', () => {
  assert.equal(one('club-event', 'TERRAZZA DUOMO 21', '').key, 'terrazza-duomo-21');
  assert.equal(one('terrazza-duomo-21', 'Terrazza Duomo 21 · 1° Piano', '', { venueName: 'Terrazza Duomo 21 · 1° Piano' }).key, 'terrazza-duomo-21');
  assert.equal(one('club-event', 'TERRAZZA MA.RE', 'Midnight Toast').key, 'terrazza-duomo-21');
  assert.equal(one('club-event', 'BOBINO', '').key, one('bobino', 'BOBINO LEGENDS @ Bobino Milano', '').key);
  assert.equal(one('club-event', 'CARLSBERG ØL MILANO', '').key, one('club-event', 'Cenone Carlsberg Øl Capodanno (por persona)', '').key);
  assert.equal(one('club-event', 'VOYA', '').key, 'voya');
  assert.equal(one('club-event', 'Cenone di Gala 3 portate - Terrazza Gallia', '').key, 'terrazza-gallia');
  assert.equal(one('club-event', 'Justme Milano', '').key, 'justme');
});

test('riga senza locale prende quello delle altre righe dello stesso ordine', () => {
  const v = canonicalVenuesForItems([
    { venueId: 'club-event', venueName: 'Bottle of Wine · served after midnight', title: 'Bottle of Wine · served after midnight' },
    { venueId: 'club-event', venueName: "New Year's Eve 2027 · Voya Rooftop Milan · Gala Dinner", title: '' },
  ]);
  assert.deepEqual(v.map((x) => x.key), ['voya', 'voya']);
});

test('locale sconosciuto: nome pulito e chiave stabile, mai vuoto', () => {
  const v = one('club-event', 'LOCALE NUOVO', '');
  assert.equal(v.name, 'Locale Nuovo');
  assert.equal(v.key, 'nome-locale-nuovo');
  assert.equal(one('club-event', '', '').name, 'Locale da definire');
});
