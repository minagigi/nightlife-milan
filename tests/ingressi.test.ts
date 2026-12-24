import assert from 'node:assert/strict';
import test from 'node:test';

process.env.CRM_SYNC_SECRET = 'segreto-di-prova-1234567890';
delete process.env.BLOB_READ_WRITE_TOKEN;

import {
  cancelTicket, checkIn, collectTable, doorPin, doorToken, findEvent, ingressiStats, isDoorPin, isDoorToken,
  issueTickets, loadIngressi, paysAtDoor, peopleTotals, readCode, readIssueInput, searchDoor, setTable, tableBookings, tableDue,
  tableInfo, undoCheckIn, type Ticket,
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

test('invito a chi tace: un QR solo per numero, neutro alla porta, e chi risponde non si conta due volte', async () => {
  const mine = async (phone: string) => (await loadIngressi(event)).tickets.filter((x) => x.phone === phone && x.status !== 'annullato');
  const invite = (phone: string, name: string, sex = '') => issueTickets(event, input({ phone, referent: name, invite: true, people: [{ name, sex, door: sex !== 'D' }] }));
  const z = { phone: '393340000001', referent: 'Zineb' };
  const [a] = await invite(z.phone, 'Zineb');
  assert.deepEqual([a.status, a.sex, a.door, a.invite], ['valido', '', true, true]);
  assert.equal((await invite(z.phone, 'Zineb'))[0].code, a.code);
  const neutral = await checkIn(a.code, '', night);
  assert.deepEqual([neutral.outcome, neutral.door, neutral.sex, neutral.late], ['entra', true, '', false]);
  await undoCheckIn(a.code);
  // risponde solo coi nomi delle amiche: il suo QR resta suo
  await issueTickets(event, input({ ...z, party: 3, people: [{ name: 'Sofia Neri', sex: 'D' }] }));
  assert.deepEqual((await mine(z.phone)).map((t) => [t.name, t.invite, t.party]), [['Zineb', undefined, 3], ['Sofia Neri', undefined, 3]]);
  assert.deepEqual(await invite(z.phone, 'Zineb'), []);
  // nome completato o corretto: stesso codice, sesso noto, niente cassa per la donna
  const y = { phone: '393340000002', referent: 'Andre' };
  const [b] = await invite(y.phone, 'Andre');
  const [full] = await issueTickets(event, input({ ...y, people: [{ name: 'Andrea Riva', sex: 'D' }] }));
  assert.deepEqual([full.code, full.name, full.sex, full.door], [b.code, 'Andrea Riva', 'D', undefined]);
  const m = { phone: '393340000003', referent: 'Momo' };
  const [c] = await invite(m.phone, 'Momo');
  const [ali] = await issueTickets(event, input({ ...m, people: [{ name: 'Mohamed Ali', sex: 'U', door: true, replaces: 'momo' }] }));
  assert.deepEqual([ali.code, ali.name, ali.door, (await mine(m.phone)).length], [c.code, 'Mohamed Ali', true, 1]);
  // stesso cognome, altra persona: due biglietti diversi
  const s = { phone: '393340000004', referent: 'Simone Conti' };
  const [d] = await invite(s.phone, 'Simone Conti');
  const [bro] = await issueTickets(event, input({ ...s, people: [{ name: 'Luca Conti', sex: 'U' }] }));
  assert.notEqual(bro.code, d.code);
  // compra due ingressi col solo nome dell'amico: coperto anche lui, nessun «Ospite» in più
  await issueTickets(event, input({ ...s, people: [{ name: 'Luca Conti', sex: 'U' }], payment: 'cs_20', seats: 2 }));
  assert.deepEqual((await mine(s.phone)).map((t) => [t.name, t.payment, t.door]), [['Simone Conti', 'cs_20', undefined], ['Luca Conti', 'cs_20', undefined]]);
  // invito da un'inserzione per donne, ma è un uomo: alla porta paga
  const w = { phone: '393340000005', referent: 'Noa Sala' };
  await invite(w.phone, 'Noa Sala', 'D');
  assert.equal((await issueTickets(event, input({ ...w, people: [{ name: 'Noa Sala', sex: 'U' }] })))[0].door, true);
  // già in lista dal telefono di un'amica, o annullata nel CRM: nessun invito
  assert.deepEqual(await invite('393340000006', 'Sofia Neri'), []);
  await cancelTicket(a.code);
  assert.deepEqual(await invite(z.phone, 'Zineb'), []);
  assert.equal(readIssueInput({ phone: '393340000007', invite: true, people: [{ name: 'Al Bo', sex: 'U' }] }), null);
});

test('un «Ospite» già pagato prende il nome vero senza un secondo QR da pagare', async () => {
  const p = { phone: '393340000010', referent: 'Luca Gallo' };
  const paid = await issueTickets(event, input({ ...p, people: [{ name: 'Luca Gallo', sex: 'U' }], payment: 'cs_30', seats: 2 }));
  const [marco] = await issueTickets(event, input({ ...p, people: [{ name: 'Marco Riva', sex: 'U', door: true }] }));
  assert.deepEqual([marco.code, marco.name, marco.payment, marco.door], [paid[1].code, 'Marco Riva', 'cs_30', undefined]);
  const [eva] = await issueTickets(event, input({ ...p, people: [{ name: 'Ivo Sala', sex: 'U', door: true }] }));
  assert.deepEqual([eva.payment, eva.door], ['', true]);
});

test('totale persone: il maggiore tra persone dette e nomi, inviti a parte, annullati fuori', () => {
  const t = (phone: string, o: Partial<Ticket> = {}) => ({ code: phone, name: 'x', sex: 'U', table: '', status: 'valido', phone, referent: '', payment: '', createdAt: '', ...o }) as Ticket;
  const list = [t('1', { party: 4 }), t('1', { party: 4 }), t('2', { party: 1 }), t('2', { party: 1 }), t('3', { invite: true, sex: '', door: true }), t('4', { status: 'annullato', party: 9 }), t('5', { status: 'da_pagare' })];
  assert.deepEqual(peopleTotals(list), { totale: 8, confermate: 7, invitate: 1, senzaNome: 2, prenotazioni: 4 });
  const s = ingressiStats(list, {});
  assert.deepEqual([s.totale.attesi, s.uomini.attesi, s.daDefinire.attesi, s.daPagare], [5, 4, 1, 1]);
});

/* ---------- 24 dic 2026: tavoli prenotati in chat, si pagano al locale ---------- */

test('tavolo non pagato: QR a tutti, ingresso compreso, si incassa una volta sola', async () => {
  const p = { phone: '393330000101', referent: 'Ada Prova' };
  const t = await issueTickets(event, input({ ...p, table: 'Tavolo Pista', party: 5, people: [{ name: 'Ada Prova', sex: 'D' }, { name: 'Ivo Prova', sex: 'U', door: true }] }));
  assert.ok(t.every((x) => x.status === 'valido' && x.table === 'Tavolo Pista' && !x.payment && tableDue(x) && !paysAtDoor(x)));
  const late = new Date('2026-12-27T01:30:00+01:00');
  const ada = await checkIn(t[0].code, 'porta', late);
  assert.equal(ada.outcome, 'entra');
  assert.equal(ada.late, false);
  assert.deepEqual(ada.tableDue, { eur: 250, seats: 5, inside: 0 });
  assert.equal(await collectTable(t[0].code, true), true);
  const ivo = await checkIn(t[1].code, 'porta', late);
  assert.equal(ivo.tableDue, undefined);
  assert.equal(ivo.door, false);
  // Il nome che arriva dopo si siede allo stesso tavolo, già incassato.
  const [leo] = await issueTickets(event, input({ ...p, people: [{ name: 'Leo Prova', sex: 'U', door: true }] }));
  assert.equal(leo.table, 'Tavolo Pista');
  assert.equal(tableDue(leo), false);
});

test('dalla lista al tavolo: stessi codici, invito compreso; tolto il tavolo ognuno torna com’era', async () => {
  const p = { phone: '393330000102', referent: 'Gil Prova' };
  const list = await issueTickets(event, input({ ...p, people: [{ name: 'Gil Prova', sex: 'U', door: true }, { name: 'Eva Prova', sex: 'D' }] }));
  const seated = await issueTickets(event, input({ ...p, people: [], table: 'Tavolo Privé' }));
  assert.deepEqual(seated.map((t) => t.code).sort(), list.map((t) => t.code).sort());
  assert.ok(seated.every((t) => t.table === 'Tavolo Privé'));
  await setTable(event, p.phone, '');
  const after = (await loadIngressi(event)).tickets.filter((t) => t.phone === p.phone);
  assert.deepEqual(after.map((t) => [t.sex, Boolean(t.door), t.table]), [['U', true, ''], ['D', false, '']]);
  await issueTickets(event, input({ phone: '393330000103', referent: 'Noa', invite: true, people: [{ name: 'Noa', sex: '', door: true }] }));
  const [noa] = await issueTickets(event, input({ phone: '393330000103', referent: 'Noa', people: [], table: 'Tavolo Pista' }));
  assert.equal(noa.table, 'Tavolo Pista');
  assert.equal(noa.invite, undefined);
});

test('oltre i posti si resta in lista, Tavolo Tonino uno solo, tavolo online intatto', async () => {
  const seven = Array.from({ length: 7 }, (_, i) => ({ name: `Persona Prova${'abcdefg'[i]}`, sex: 'U', door: true }));
  const t = await issueTickets(event, input({ phone: '393330000104', referent: 'Persona', people: seven, table: 'Tavolo Pista' }));
  assert.equal(t.filter((x) => x.table).length, 5);
  assert.equal(t.filter(paysAtDoor).length, 2);
  await setTable(event, '393330000104', 'Tavolo Tonino');
  await assert.rejects(setTable(event, '393330000102', 'Tavolo Tonino'), /TAVOLO_OCCUPATO/);
  await assert.rejects(setTable(event, '393330000102', 'Tavolo Inventato'), /TAVOLO/);
  await issueTickets(event, input({ phone: '393330000105', referent: 'Pia Prova', people: [{ name: 'Pia Prova', sex: 'D' }], payment: 'cs_tav', seats: 5, table: 'Tavolo Pista' }));
  await issueTickets(event, input({ phone: '393330000105', referent: 'Pia Prova', people: [{ name: 'Zoe Prova', sex: 'D' }], table: 'Tavolo Elite' }));
  const pia = (await loadIngressi(event)).tickets.filter((x) => x.phone === '393330000105');
  assert.ok(pia.every((x) => x.table !== 'Tavolo Elite'));
  assert.deepEqual(tableInfo(event, '2 × Tavolo Pista'), { eur: 500, seats: 10, single: false });
  assert.equal(tableInfo(event, '2 × Tavolo Tonino'), null);
  const { tickets, entries } = await loadIngressi(event);
  const rows = tableBookings(event, tickets, entries);
  assert.equal(rows.find((r) => r.phone === '393330000105')?.state, 'pagato_online');
  assert.equal(rows.find((r) => r.phone === '393330000104')?.eur, 10000);
  assert.equal(rows.find((r) => r.phone === '393330000101')?.state, 'incassato');
});
