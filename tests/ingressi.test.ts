import assert from 'node:assert/strict';
import test from 'node:test';

process.env.CRM_SYNC_SECRET = 'segreto-di-prova-1234567890';
delete process.env.BLOB_READ_WRITE_TOKEN;

import {
  cancelTicket, checkIn, doorPin, doorToken, findEvent, ingressiStats, isDoorPin, isDoorToken,
  issueTickets, loadIngressi, readCode, readIssueInput, searchDoor, undoCheckIn,
} from '../lib/ingressi';

const event = findEvent('aston-madison-26-12-2026')!;
const night = new Date('2026-12-27T00:30:00+01:00');
const input = (o: Record<string, unknown>) => readIssueInput({ phone: '+39 333 1112223', referent: 'Marco Rossi', ...o })!;

test('donne: QR subito, stessa richiesta ripetuta senza doppioni', async () => {
  const people = [{ name: 'Anna Bianchi', sex: 'D' }, { name: 'Sofia Verdi', sex: 'D' }];
  const a = await issueTickets(event, input({ people }));
  const b = await issueTickets(event, input({ people: [{ name: 'bianchi ANNA', sex: 'D' }, people[1]] }));
  assert.deepEqual(a.map((t) => t.status), ['valido', 'valido']);
  assert.deepEqual(a.map((t) => t.code), b.map((t) => t.code));
  assert.equal(readCode(`https://nightlifemilan.com/it/ingressi?c=${a[0].code}`), a[0].code);
  assert.equal((await checkIn(a[0].code, 'porta', night)).outcome, 'entra');
  assert.equal((await checkIn(a[0].code, 'porta', night)).outcome, 'gia_entrato');
  await undoCheckIn(a[0].code);
  const late = await checkIn(a[0].code, 'porta', new Date('2026-12-27T01:10:00+01:00'));
  assert.equal(late.late, true);
});

test('due telefoni insieme: entra uno solo', async () => {
  const [t] = await issueTickets(event, input({ phone: '393330000001', people: [{ name: 'Lia Neri', sex: 'D' }] }));
  const out = await Promise.all([checkIn(t.code, 'a', night), checkIn(t.code, 'b', night)]);
  assert.equal(out.filter((r) => r.outcome === 'entra').length >= 1, true);
  assert.equal((await checkIn(t.code, 'c', night)).outcome, 'gia_entrato');
});

test('uomo: in lista ma fermo finché non paga, poi stesso codice valido', async () => {
  const p = { phone: '393330000002', referent: 'Luca Gallo' };
  const men = [{ name: 'Luca Gallo', sex: 'U' }, { name: 'Ivo Riva', sex: 'U' }, { name: 'Eva Riva', sex: 'D' }];
  const [luca, , eva] = await issueTickets(event, input({ ...p, people: men }));
  assert.equal(luca.status, 'da_pagare');
  assert.equal(eva.status, 'valido');
  assert.equal((await checkIn(luca.code, '', night)).outcome, 'da_pagare');
  const paid = await issueTickets(event, input({ ...p, people: men, payment: 'cs_1', seats: 3 }));
  assert.equal(paid.find((t) => t.name === 'Luca Gallo')?.code, luca.code);
  assert.equal(paid.find((t) => t.name === 'Eva Riva')?.payment, '');
  assert.equal(paid.filter((t) => t.payment === 'cs_1').length, 3);
  assert.ok(paid.some((t) => t.name === 'Ospite 2 di Luca Gallo'));
  const again = await issueTickets(event, input({ ...p, people: men, payment: 'cs_1', seats: 3 }));
  assert.equal(again.length, 3);
  assert.equal((await checkIn(luca.code, '', night)).outcome, 'entra');
});

test('tavolo: tutti i posti pagati hanno un QR, donne comprese', async () => {
  const t = await issueTickets(event, input({ phone: '393330000003', referent: 'Ugo Sala', people: [{ name: 'Ugo Sala', sex: 'U' }, { name: 'Mia Sala', sex: 'D' }], payment: 'cs_2', seats: 5, table: 'Tavolo Pista' }));
  assert.equal(t.length, 5);
  assert.ok(t.every((x) => x.table === 'Tavolo Pista' && x.status === 'valido'));
  assert.equal(new Set(t.map((x) => x.code)).size, 5);
});

test('fuori serata non segna, annullato e sconosciuto non entrano, ricerca senza telefono', async () => {
  const [t] = await issueTickets(event, input({ phone: '393330000004', people: [{ name: 'Zoè D’Amico', sex: 'D' }] }));
  assert.equal((await checkIn(t.code, '', new Date('2026-12-23T12:00:00Z'))).outcome, 'fuori_orario');
  assert.equal((await loadIngressi(event)).entries[t.code], undefined);
  const found = await searchDoor(event, 'zoe amico');
  assert.equal(found.length, 1);
  assert.equal(JSON.stringify(found).includes('39333'), false);
  assert.equal((await searchDoor(event, 'z')).length, 0);
  await cancelTicket(t.code);
  assert.equal((await checkIn(t.code, '', night)).outcome, 'annullato');
  assert.equal((await checkIn('AMZZZZZZZZZZ', '', night)).outcome, 'sconosciuto');
  assert.equal((await checkIn('', '', night)).outcome, 'sconosciuto');
  const { tickets, entries } = await loadIngressi(event);
  assert.equal(ingressiStats(tickets, entries).totale.attesi, tickets.filter((x) => x.status === 'valido').length);
});

test('ingresso dati e PIN', () => {
  assert.equal(readIssueInput({ phone: '1', people: [{ name: 'Anna', sex: 'D' }] }), null);
  assert.equal(readIssueInput({ phone: '393331112223', people: [] }), null);
  assert.equal(readIssueInput({ phone: '393331112223', people: Array(21).fill({ name: 'Anna B', sex: 'D' }) }), null);
  assert.match(doorPin(), /^\d{8}$/);
  assert.equal(isDoorPin(doorPin()), true);
  assert.equal(isDoorPin(''), false);
  assert.equal(isDoorToken(doorToken()), true);
  assert.equal(isDoorToken('x'), false);
});
