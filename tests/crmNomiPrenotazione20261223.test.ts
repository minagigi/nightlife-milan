// Luigi, 23 dic 2026: i nomi dati per la serata Aston vanno anche nella scheda cliente, col numero di persone e
// chi si aggiunge. Nomi inventati: il repository è pubblico.
import assert from 'node:assert/strict';
import test from 'node:test';

process.env.CRM_SYNC_SECRET = 'segreto-di-prova-1234567890';
delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.STRIPE_SECRET_KEY;

import { STAFF_PROFILE_EDIT, listCustomerIndex, readCustomerProfile, updateCustomerProfile } from '../lib/crmCustomer360';
import { applyConciergeLeads, createManualCustomer } from '../lib/crmOperations';
import {
  bookingOf, cancelTicket, findEvent, issueTickets, loadIngressi, readIssueInput, ticketStatusLabel, type Ticket,
} from '../lib/ingressi';
import { clearMemoryStoreForTests, saveOrder } from '../lib/single-pass/store';
import type { SinglePassOrder } from '../lib/single-pass/types';

const PHONE = '393400000001';

async function card(digits = PHONE) {
  const entry = (await listCustomerIndex()).find((x) => x.phones.includes(digits));
  assert.ok(entry, `scheda di ${digits}`);
  return { entry, profile: (await readCustomerProfile(entry.id))! };
}
const lead = (o: Record<string, unknown> = {}) => applyConciergeLeads([{ whatsapp: PHONE, name: 'Zara 🐺', ...o }]);

test('il soprannome diventa nome e cognome, in scheda e nell’elenco, e il vecchio resta nello storico', async () => {
  clearMemoryStoreForTests();
  await lead();
  assert.equal((await card()).entry.fullName, 'Zara 🐺');
  await lead({ bookingName: 'Zara Monti' });
  const { entry, profile } = await card();
  assert.equal(entry.fullName, 'Zara Monti');
  assert.equal(profile.fullName, 'Zara Monti');
  assert.match(profile.activity[0].text, /«Zara 🐺».*«Zara Monti»/);
  // Il bot rimanda lo stesso lead: nessuna riga in più.
  const rows = profile.activity.length;
  await lead({ bookingName: 'Zara Monti' });
  assert.equal((await card()).profile.activity.length, rows);
  // La persona lo corregge ancora.
  await lead({ bookingName: 'Zara Monti Serra' });
  assert.equal((await card()).entry.fullName, 'Zara Monti Serra');
});

test('senza nome della prenotazione, o con una parola sola, la scheda non cambia', async () => {
  clearMemoryStoreForTests();
  await lead({ name: 'Zara' });
  await lead({ name: 'Altro Nome' });
  await lead({ bookingName: 'Momo' });
  const { profile } = await card();
  assert.equal(profile.fullName, 'Zara');
  assert.equal(profile.activity.length, 0);
});

test('dal 24 dicembre salvare solo l’email non blocca il nome', async () => {
  clearMemoryStoreForTests();
  await lead({ name: 'Love Life' });
  await updateCustomerProfile((await card()).entry.id, (p) => {
    p.activity.unshift({ at: '2026-12-24T09:00:00.000Z', kind: 'anagrafica', text: STAFF_PROFILE_EDIT });
  });
  await lead({ bookingName: 'Zara Monti' });
  assert.equal((await card()).profile.fullName, 'Zara Monti');
});

test('un nome scritto dallo staff non si sostituisce, nemmeno nelle schede vecchie: se è una parola sola si completa', async () => {
  clearMemoryStoreForTests();
  await createManualCustomer({ fullName: 'Ugo', phone: PHONE });
  await lead({ bookingName: 'Lia Conti' });
  assert.equal((await card()).profile.fullName, 'Ugo');
  await lead({ bookingName: 'Ugo Pini' });
  assert.equal((await card()).profile.fullName, 'Ugo Pini');
  await lead({ bookingName: 'Ugo Pini Serra' });
  assert.equal((await card()).profile.fullName, 'Ugo Pini');

  // Scheda WhatsApp di prima del 24 dicembre, nome messo dallo staff con «Nuovo lead».
  clearMemoryStoreForTests();
  await lead({ name: '' });
  await updateCustomerProfile((await card()).entry.id, (p) => {
    p.fullName = 'Ugo Vecchio';
    p.activity.unshift({ at: '2026-12-10T09:00:00.000Z', kind: 'lead', text: 'Lead inserito a mano dal CRM' });
  });
  await lead({ bookingName: 'Ugo Pini' });
  assert.equal((await card()).profile.fullName, 'Ugo Vecchio');

  clearMemoryStoreForTests();
  await lead({ name: 'Ugo Vecchio' });
  await updateCustomerProfile((await card()).entry.id, (p) => {
    p.activity.unshift({ at: '2026-12-20T09:00:00.000Z', kind: 'anagrafica', text: STAFF_PROFILE_EDIT });
  });
  await lead({ bookingName: 'Ugo Pini' });
  assert.equal((await card()).profile.fullName, 'Ugo Vecchio');
});

test('il nome detto al telefono con Luis è del cliente: per la prenotazione lo cambia', async () => {
  clearMemoryStoreForTests();
  await createManualCustomer({ fullName: 'Zara Zeta', phone: PHONE, nameBy: 'cliente' });
  await lead({ bookingName: 'Zara Monti' });
  assert.equal((await card()).profile.fullName, 'Zara Monti');
});

test('il nome scritto al pagamento si completa ma non si sostituisce: è quello delle conferme', async () => {
  clearMemoryStoreForTests();
  const order = {
    id: 'NLM-PROVA-0001', status: 'paid', createdAt: '2026-12-10T10:00:00.000Z', paidAt: '2026-12-10T10:01:00.000Z',
    updatedAt: '2026-12-10T10:01:00.000Z', items: [], subtotalBaseCents: 0, feeCents: 0, totalCents: 0, feeRate: 0.2, totalHeadcount: 1,
    presentmentCurrency: 'EUR', presentmentTotalMinor: 0,
    customer: { fullName: 'Ivo Galli', email: 'ivo@example.com', whatsapp: `+${PHONE}`, age: 30, spokenLanguages: ['it'] },
  } as unknown as SinglePassOrder;
  await saveOrder(order);
  await lead({ name: 'Ivone 🐺' });
  await lead({ bookingName: 'Lia Conti' });
  assert.equal((await card()).profile.fullName, 'Ivone 🐺');
  await lead({ bookingName: 'Ivo Maria Galli' });
  assert.equal((await card()).profile.fullName, 'Ivo Maria Galli');
  await lead({ bookingName: 'Lia Conti' });
  assert.equal((await card()).profile.fullName, 'Ivo Maria Galli');
});

test('un link del Concierge non pagato porta il soprannome e non blocca il nome vero; una volta pagato sì', async () => {
  const link = (paidAt: string | null) => ({
    id: 'NLM-CONC-20261223-PROVA1', status: paidAt ? 'paid' : 'pending_payment', createdAt: '2026-12-23T10:00:00.000Z', paidAt,
    updatedAt: '2026-12-23T10:00:00.000Z', items: [], subtotalBaseCents: 0, feeCents: 0, totalCents: 0, feeRate: 0.2, totalHeadcount: 2,
    presentmentCurrency: 'EUR', presentmentTotalMinor: 0, salesSource: 'whatsapp_concierge_stripe',
    customer: { fullName: 'Lupo di notte', email: 'lupo@example.com', whatsapp: `+${PHONE}`, age: 0, spokenLanguages: ['it'] },
  }) as unknown as SinglePassOrder;
  for (const [paidAt, expected] of [[null, 'Zara Monti'], ['2026-12-23T10:05:00.000Z', 'Lupo di notte']] as const) {
    clearMemoryStoreForTests();
    await saveOrder(link(paidAt));
    await lead({ name: 'Lupo di notte' });
    await lead({ bookingName: 'Zara Monti' });
    assert.equal((await card()).profile.fullName, expected);
  }
});

test('due numeri sulla stessa scheda: il nome lo cambia solo quello che lo ha dato', async () => {
  clearMemoryStoreForTests();
  await lead({ bookingName: 'Zara Monti' });
  await updateCustomerProfile((await card()).entry.id, (p) => void p.phones.push('393400000002'));
  await applyConciergeLeads([{ whatsapp: '393400000002', bookingName: 'Lia Conti' }]);
  assert.equal((await card()).profile.fullName, 'Zara Monti');
});

const t = (o: Partial<Ticket>): Ticket => ({
  code: `AM${Math.random()}`, name: 'Zara Monti', sex: 'D', table: '', status: 'valido', phone: PHONE, referent: '', payment: '',
  createdAt: '2026-12-23T10:00:00.000Z', ...o,
});

test('in scheda: chi ha prenotato per primo, chi si aggiunge, quante persone sono e quanti nomi mancano', () => {
  const list = [
    t({ name: 'Lia Conti', party: 4 }), t({ party: 4 }), t({ name: 'Ada Rota', status: 'annullato' }),
    t({ name: 'Ospite 2 di Zara Monti', sex: '', payment: 'cs_1' }), t({ name: 'Ugo Pini', phone: '393409999999' }),
  ];
  const b = bookingOf(list, ['+39 340 000 0001'], 'monti zara')!;
  assert.deepEqual(b.guests.map((g) => g.name), ['Zara Monti', 'Lia Conti']);
  assert.deepEqual([b.people, b.missing, b.invitedOnly], [4, 2, false]);
  assert.equal(bookingOf(list, ['393401111111'], 'Zara Monti'), null);
  assert.equal(bookingOf(list, [''], 'Zara Monti'), null);
  assert.equal(bookingOf([t({ status: 'annullato' })], [PHONE], 'Zara Monti'), null);
  assert.equal(bookingOf([t({ invite: true })], [PHONE], 'Zara Monti')!.invitedOnly, true);
  // Più nomi di quante persone aveva detto: vale il numero dei nomi.
  assert.equal(bookingOf([t({ party: 1 }), t({ name: 'Lia Conti', party: 1 })], [PHONE], '')!.people, 2);
});

test('chi lo staff annulla non è un nome che manca; un numero detto dopo vale intero', async () => {
  clearMemoryStoreForTests();
  const event = findEvent('aston-madison-26-12-2026')!;
  const send = (names: string[], party?: number) =>
    issueTickets(event, readIssueInput({ phone: PHONE, party, people: names.map((name) => ({ name, sex: 'D' })) })!);
  const now = async () => {
    const b = bookingOf((await loadIngressi(event)).tickets, [PHONE], 'Zara Monti')!;
    return [b.people, b.missing];
  };
  await send(['Zara Monti', 'Lia Conti'], 3);
  assert.deepEqual(await now(), [3, 1]);
  const lia = (await loadIngressi(event)).tickets.find((x) => x.name === 'Lia Conti')!;
  await cancelTicket(lia.code);
  assert.deepEqual(await now(), [2, 1]);
  await cancelTicket(lia.code); // un secondo clic non toglie altre persone
  assert.deepEqual(await now(), [2, 1]);
  await send([], 4);
  assert.deepEqual(await now(), [4, 3]);
});

test('invito e nome completo con «al posto di: -»: una persona sola, non due', async () => {
  clearMemoryStoreForTests();
  const event = findEvent('aston-madison-26-12-2026')!;
  const issue = (o: Record<string, unknown>) => issueTickets(event, readIssueInput({ phone: PHONE, ...o })!);
  await issue({ invite: true, people: [{ name: 'Zineb', sex: '', door: true }] });
  await issue({ people: [{ name: 'Zineb Prova', sex: 'D', replaces: '-' }] });
  const live = (await loadIngressi(event)).tickets.filter((x) => x.status !== 'annullato');
  assert.deepEqual(live.map((x) => x.name), ['Zineb Prova']);
});

test('stato del biglietto come nella pagina degli ingressi', () => {
  assert.equal(ticketStatusLabel(t({})), 'Atteso');
  assert.equal(ticketStatusLabel(t({ door: true })), 'Paga all’ingresso');
  assert.equal(ticketStatusLabel(t({ door: true, invite: true })), 'Invitato, non ha risposto');
  assert.equal(ticketStatusLabel(t({ status: 'da_pagare' })), 'Da pagare');
  assert.equal(ticketStatusLabel(t({ door: true }), { at: '2026-12-26T23:30:00.000Z', by: 'porta' }), 'Entrato alle 00:30');
});
