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

test('uomo che paga all’ingresso: QR subito, in cassa alla porta, e il pagamento online lo salda', async () => {
  const p = { phone: '393330000009', referent: 'Vaibhav Sharma' };
  const man = { name: 'Vaibhav Sharma', sex: 'U' };
  const [wait] = await issueTickets(event, input({ ...p, people: [man] }));
  assert.equal(wait.status, 'da_pagare');
  const [t] = await issueTickets(event, input({ ...p, party: 3, people: [{ ...man, door: true }] }));
  assert.deepEqual([t.code, t.status, t.door, t.party], [wait.code, 'valido', true, 3]);
  const [eva] = await issueTickets(event, input({ ...p, party: 4, people: [{ name: 'Eva Riva', sex: 'D', door: true }] }));
  assert.equal(eva.door, undefined);
  const mine = async () => (await loadIngressi(event)).tickets.filter((x) => x.phone === p.phone);
  assert.deepEqual((await mine()).map((x) => x.party), [4, 4]);
  // ripetuta senza `door` il QR già dato resta valido
  assert.equal((await issueTickets(event, input({ ...p, people: [man] })))[0].door, true);
  const { tickets, entries } = await loadIngressi(event);
  assert.equal(ingressiStats(tickets, entries).allaPorta.attesi, 1);
  const inside = await checkIn(t.code, '', new Date('2026-12-27T02:00:00+01:00'));
  assert.deepEqual([inside.outcome, inside.door, inside.late], ['entra', true, false]);
  await undoCheckIn(t.code);
  const [paid] = await issueTickets(event, input({ ...p, people: [man], payment: 'cs_9', seats: 1 }));
  assert.deepEqual([paid.code, paid.door, paid.payment, paid.party], [t.code, undefined, 'cs_9', 4]);
  assert.equal((await issueTickets(event, input({ ...p, people: [{ ...man, door: true }] })))[0].door, undefined);
  assert.equal((await checkIn(t.code, '', night)).door, false);
});

test('due uomini, uno alla porta: il pagamento copre chi ha pagato; il solo numero non rifà gli annullati', async () => {
  const p = { phone: '393330000010', referent: 'Luca Gallo' };
  const marco = { name: 'Marco Riva', sex: 'U', door: true };
  const luca = { name: 'Luca Gallo', sex: 'U' };
  await issueTickets(event, input({ ...p, party: 3, people: [luca, marco] }));
  const paid = await issueTickets(event, input({ ...p, people: [marco, luca], payment: 'cs_10', seats: 1 }));
  assert.equal(paid.find((t) => t.name === 'Luca Gallo')?.payment, 'cs_10');
  assert.deepEqual([paid.find((t) => t.name === 'Marco Riva')?.payment, paid.find((t) => t.name === 'Marco Riva')?.door], ['', true]);
  assert.ok(paid.every((t) => t.party === 3));
  // chi paga ha un altro nome: prima chi aspetta, poi chi paga alla porta
  const q = { phone: '393330000011' };
  await issueTickets(event, input({ ...q, people: [marco, luca] }));
  const other = await issueTickets(event, input({ ...q, referent: 'Zio Paperone', people: [{ name: 'Marco Riva', sex: 'U' }, luca], payment: 'cs_11', seats: 1 }));
  assert.equal(other.find((t) => t.payment)?.name, 'Luca Gallo');
  await cancelTicket(paid.find((t) => t.name === 'Marco Riva')!.code);
  assert.deepEqual(await issueTickets(event, input({ ...p, people: [], party: 5 })), []);
  const mine = (await loadIngressi(event)).tickets.filter((t) => t.phone === p.phone);
  assert.deepEqual(mine.map((t) => [t.status, t.party]), [['valido', 5], ['annullato', 5]]);
  const more = await issueTickets(event, input({ ...p, referent: 'Ivo Sala', people: [marco, { name: 'Ivo Sala', sex: 'U' }], payment: 'cs_12', seats: 1 }));
  assert.deepEqual(more.map((t) => t.name), ['Ivo Sala']);
  // sesso corretto in donna: niente più cassa
  const a = { phone: '393330000012' };
  await issueTickets(event, input({ ...a, people: [{ name: 'Andrea Neri', sex: 'U', door: true }] }));
  assert.equal((await issueTickets(event, input({ ...a, people: [{ name: 'Andrea Neri', sex: 'D' }] })))[0].door, undefined);
});
