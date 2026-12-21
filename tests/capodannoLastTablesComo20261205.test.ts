import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import { getCapodannoEventBySlug, SOLDOUT_CAPODANNO_SLUGS } from '../lib/capodannoEvents';
import {
  LAST_TABLES_CAPODANNO,
  LAST_TABLES_NYE_LOCALES,
  getCapodannoLastTables,
  getLastTablesNyeLabel35,
} from '../lib/capodanno/lastTablesNye35';
import {
  getSoldOutPricesVisibleAlternativeSlug,
  isSoldOutPricesVisibleNye,
  isSoldOutSinglePassVenue,
  isWhatsAppOnlyReopenedNye,
} from '../lib/capodanno/soldOutPricesVisibleNye';
import { getVenueIdByEventSlug, SKU_BY_ID } from '../lib/single-pass/catalog';
import { isTemporarilyHiddenCapodannoSlug } from '../lib/temporarilyHiddenVenues';

test('alberghi riaperti solo-WhatsApp dal 21 dic 2026: listino in vista, checkout spento, alternativa PR aperta, niente «ultimi tavoli»', () => {
  for (const slug of [
    'capodanno-hotel-all-inclusive-milano-sheraton-melia-ripamonti',
    'capodanno-hotel-barchetta-excelsior-como',
    'capodanno-albergo-terminus-como',
    'capodanno-como-made-club-villa-erba-palace-hotel',
    'capodanno-in-villa-borromeo-fenaroli-reale',
    'capodanno-franciacorta-number-one-villa-fenaroli',
    'capodanno-terrazza-gallia-excelsior-milano',
    'capodanno-palace-hotel-como',
  ]) {
    const ev = getCapodannoEventBySlug(slug);
    assert.ok(ev, `missing ${slug}`);
    assert.equal(isWhatsAppOnlyReopenedNye(slug), true, slug);
    assert.equal(isSoldOutPricesVisibleNye(slug), false, slug);
    assert.equal(Boolean(ev.soldOutForNye || ev.closedForNye), false, `${slug}: listino e llms.txt restano`);
    assert.equal(getCapodannoLastTables(slug), undefined, slug);
    const venueId = getVenueIdByEventSlug(slug);
    if (venueId) assert.equal(isSoldOutSinglePassVenue(venueId), true, `${slug}: checkout ancora aperto`);
    const alternative = getCapodannoEventBySlug(getSoldOutPricesVisibleAlternativeSlug(slug));
    assert.ok(alternative && !alternative.soldOutForNye && !alternative.closedForNye, `${slug}: alternativa chiusa`);
    assert.equal(isWhatsAppOnlyReopenedNye(alternative.slug), false, `${slug}: alternativa non acquistabile`);
  }
  assert.equal(SOLDOUT_CAPODANNO_SLUGS.size, 0);
  assert.equal(LAST_TABLES_CAPODANNO.size, 0);
  const pay = fs.readFileSync(
    path.join(__dirname, '..', 'app', 'api', 'single-pass', 'orders', '[orderId]', 'pay', 'route.ts'),
    'utf8',
  );
  assert.match(pay, /isSoldOutSinglePassVenue\(item\.venueId\)/);
});

test('last-tables label exists in all 35 locales with the number 3 and no before/after words', () => {
  assert.equal(LAST_TABLES_NYE_LOCALES.length, 35);
  for (const locale of ALL_35_LOCALES) {
    const label = getLastTablesNyeLabel35(locale, 3);
    assert.ok(label.includes('3'), `${locale}: ${label}`);
    assert.ok(!label.includes('{n}'), locale);
    assert.ok(!/(prima|dopo|before|after|antes|avant|vorher|qabel|sula|πριν|før|قبل)/i.test(label), `${locale}: ${label}`);
  }
  assert.equal(getLastTablesNyeLabel35('it', 3), 'Ultimi 3 tavoli al sold out totale');
});

test('detail view and NYE cards render the last-tables badge', () => {
  const detail = fs.readFileSync(path.join(__dirname, '..', 'components', 'CapodannoDetailView.tsx'), 'utf8');
  const cards = fs.readFileSync(path.join(__dirname, '..', 'components', 'CapodannoInteractiveFilter.tsx'), 'utf8');
  assert.match(detail, /data-last-tables-nye=\{lastTablesForNye\}/);
  assert.match(cards, /data-last-tables-nye=\{lastTables\}/);
});

test('Hotel Barchetta Excelsior Como email reconciliation (6 Dec 2026): 20:30 start, no formal dress code, Terrazza 21 stays hidden', () => {
  const barchetta = getCapodannoEventBySlug('capodanno-hotel-barchetta-excelsior-como')!;
  assert.ok(barchetta);
  assert.equal(barchetta.hours, '20:30 – 00:30');
  assert.equal(barchetta.startISO, '2026-12-31T20:30:00+01:00');
  assert.equal(barchetta.endISO, '2027-01-01T00:30:00+01:00');
  assert.match(barchetta.dressCodeIt, /Nessun dress code richiesto/i);
  assert.match(barchetta.dressCodeEn, /No dress code required/i);
  assert.equal(SKU_BY_ID.get('barchetta-como-gala-adult')?.arrivalTime, '20:30');
  assert.equal(SKU_BY_ID.get('barchetta-como-gala-child')?.arrivalTime, '20:30');
  assert.equal(isTemporarilyHiddenCapodannoSlug('capodanno-terrazza-duomo-21'), true);
});
