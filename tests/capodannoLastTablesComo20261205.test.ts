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

test('Como lake hotels: last 3 tables before total sell-out (5 Dec 2026)', () => {
  for (const slug of ['capodanno-hotel-barchetta-excelsior-como', 'capodanno-albergo-terminus-como']) {
    const ev = getCapodannoEventBySlug(slug);
    assert.ok(ev, `missing ${slug}`);
    assert.equal(Boolean(ev.soldOutForNye || ev.closedForNye), false, `${slug} must stay on sale`);
    assert.equal(getCapodannoLastTables(slug), 3);
  }
  assert.equal(SOLDOUT_CAPODANNO_SLUGS.has('capodanno-palace-hotel-como'), true);
  assert.equal(getCapodannoLastTables('capodanno-palace-hotel-como'), undefined);
  for (const n of LAST_TABLES_CAPODANNO.values()) assert.equal(n, 3);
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
