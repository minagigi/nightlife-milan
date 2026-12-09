import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import { OCTOBER_EVENTS } from '../lib/octoberEvents';
import { getCapodannoEventsByCategory } from '../lib/capodannoEvents';
import {
  CAPODANNO_ONLY_CARD_DAYS,
  isCapodannoOnlyCardSaleISO,
  isCapodannoOnlyCardName,
  stripCapodannoThirdPartyTicketing,
} from '../lib/capodanno/noThirdPartyTickets';
import { isCapodannoInventoryEvent, isXceedOnlyTicketOffer } from '../lib/single-pass/catalog';

// Regola di Luigi del 9 dic 2026: «Per capodanno voglio che l'unico metodo di pagamento e'
// tramite carta dal nostro sito, rimuovere tutti i link xceed per capodanno. Sempre 100% del
// prezzo + 20% fee come per tutti gli altri eventi. Tutti seguono questa regola.»
// Vale per il 31/12-01/01 e per il Capodanno Ortodosso del 13/01/2027. Le serate regolari di
// Pineta, Just Me e Aria restano col loro canale: questo test non le tocca.

const MARCA = /\bxceed/i; // il confine evita «exceeding»

const FILE_DI_CAPODANNO = [
  'lib/capodannoEvents.ts',
  'components/CapodannoDetailView.tsx',
  'components/OrthodoxNyeJustMeDetailView.tsx',
];
const CARTELLE_DI_CAPODANNO = ['lib/capodanno', 'lib/orthodox-nye'];
// l'unico file che puo' nominare il canale di terzi: quello che lo vieta
const AMMESSI = new Set(['lib/capodanno/noThirdPartyTickets.ts']);

function tsSotto(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.posix.join(dir, e.name);
    if (e.isDirectory()) return tsSotto(p);
    return e.name.endsWith('.ts') || e.name.endsWith('.tsx') ? [p] : [];
  });
}

test('i dati e le schede di Capodanno non nominano biglietterie di terzi', () => {
  const files = [
    ...FILE_DI_CAPODANNO,
    ...CARTELLE_DI_CAPODANNO.flatMap(tsSotto),
    ...fs.readdirSync('lib').filter((f) => f.startsWith('venueCapodanno')).map((f) => `lib/${f}`),
  ];
  assert.ok(files.length > 10, 'perimetro vuoto: controllare i percorsi');
  for (const rel of files) {
    if (AMMESSI.has(rel)) continue;
    const testo = fs.readFileSync(rel, 'utf8');
    const righe = testo.split('\n');
    const colpe = righe
      .map((riga, i) => ({ riga, n: i + 1 }))
      .filter(({ riga }) => MARCA.test(riga))
      .map(({ riga, n }) => `${rel}:${n} ${riga.trim().slice(0, 140)}`);
    assert.deepEqual(colpe, [], `biglietteria di terzi in un file di Capodanno:\n${colpe.join('\n')}`);
  }
});

test('nessuna frase di guida mette il canale di terzi su una data di Capodanno', () => {
  const DATA = /capodanno|new\s*year|nochevieja|silvester|r[eé]veillon|nye|31\s*dicembre|december\s*31|31\/12|13\/01|13\s*gennaio|january\s*13/i;
  // le serate regolari degli stessi locali tengono il loro canale: la frase che le nomina resta
  const REGOLARI = /regul|régul|regol|ordinar|gewöhn|normal|weekl|settiman|semanal|hebdomad|wöchent|bežn|bežné|szokásos|standard|7\/7|24\/7|7\s*(?:nights?|notti|noches|nuits|Nächte)|ogni sera|serate|soirées|abende|outside\s+(?:the\s+)?(?:festive|holiday)|fuori dalle festivit|fuera de nochevieja|hors fêtes|außerhalb|стандарт|регуляр|العادية|saison/i;
  const corpora = [
    ...tsSotto('lib/i18n'),
    ...fs.readdirSync('lib').filter((f) => f.startsWith('guides') && f.endsWith('.ts')).map((f) => `lib/${f}`),
  ];
  const colpe: string[] = [];
  for (const rel of corpora) {
    fs.readFileSync(rel, 'utf8').split('\n').forEach((riga, i) => {
      if (!MARCA.test(riga) || riga.trim().startsWith('//')) return;
      for (const frase of riga.split(/(?<=[.!?。؟])\s+|·/)) {
        if (!MARCA.test(frase)) continue;
        if (!DATA.test(frase)) continue;
        if (REGOLARI.test(frase)) continue;
        colpe.push(`${rel}:${i + 1} ${frase.trim().slice(0, 160)}`);
      }
    });
  }
  assert.deepEqual(colpe, [], `promessa di terzi su una data di Capodanno:\n${colpe.join('\n')}`);
});

test('ogni evento Capodanno in catalogo si vende solo con carta sul nostro sito', () => {
  const nye = OCTOBER_EVENTS.filter((ev) => isCapodannoInventoryEvent(ev));
  assert.ok(nye.length > 0);
  for (const ev of nye) {
    assert.equal(ev.affiliateUrl, null, `${ev.id}: link di terzi ancora presente`);
    assert.notEqual(ev.affiliateStatus, 'verified', `${ev.id}: canale di terzi ancora verificato`);
    for (const offer of ev.offers) {
      assert.equal(offer.url ?? null, null, `${ev.id}: offerta con link esterno`);
      assert.equal(isXceedOnlyTicketOffer(ev, offer), false, `${ev.id}: offerta spostata su terzi`);
    }
  }
});

test('le date di Capodanno sono riconosciute, la coda della notte compresa', () => {
  assert.deepEqual([...CAPODANNO_ONLY_CARD_DAYS], ['2026-12-31', '2027-01-13']);
  assert.equal(isCapodannoOnlyCardSaleISO('2026-12-31T22:00:00+01:00'), true);
  assert.equal(isCapodannoOnlyCardSaleISO('2027-01-01T03:00:00+01:00'), true);
  assert.equal(isCapodannoOnlyCardSaleISO('2027-01-13T19:30:00+01:00'), true);
  assert.equal(isCapodannoOnlyCardSaleISO('2027-01-14T04:00:00+01:00'), true);
  // la serata del 1 gennaio e le serate regolari restano fuori
  assert.equal(isCapodannoOnlyCardSaleISO('2027-01-01T23:00:00+01:00'), false);
  assert.equal(isCapodannoOnlyCardSaleISO('2026-12-20T23:00:00+01:00'), false);
  assert.equal(isCapodannoOnlyCardName('capodanno-pineta-milano'), true);
  assert.equal(isCapodannoOnlyCardName('pineta-milano-sabato'), false);
});

test('il cron che riscrive l inventario non puo rimettere il link', () => {
  const importato = {
    startISO: '2026-12-31T21:00:00+01:00',
    affiliateUrl: 'https://xceed.me/it/milano/event/0000?channel=nightlifemilan-1',
    affiliateStatus: 'verified' as const,
    offers: [{ url: 'https://xceed.me/it/milano/event/0000' }, { url: null }],
  };
  const pulito = stripCapodannoThirdPartyTicketing(importato);
  assert.equal(pulito.affiliateUrl, null);
  assert.equal(pulito.affiliateStatus, 'unavailable');
  assert.deepEqual(pulito.offers.map((o) => o.url), [null, null]);
  // una serata regolare non viene toccata
  const regolare = { ...importato, startISO: '2026-12-20T23:00:00+01:00' };
  assert.equal(stripCapodannoThirdPartyTicketing(regolare).affiliateUrl, importato.affiliateUrl);
});

test('le schede Capodanno pubblicate non contengono link di terzi', () => {
  const eventi = getCapodannoEventsByCategory();
  assert.ok(eventi.length > 20);
  for (const ev of eventi) {
    const testo = JSON.stringify(ev);
    assert.equal(MARCA.test(testo), false, `${ev.slug}: biglietteria di terzi nella scheda`);
    assert.equal(/xceed\.me/i.test(testo), false, `${ev.slug}: link di terzi nella scheda`);
  }
});
