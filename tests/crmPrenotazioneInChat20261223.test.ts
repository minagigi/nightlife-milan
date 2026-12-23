// Luigi, 23 dic 2026: nome vero, numero di persone e chi si aggiunge in scheda per tutte le serate, non solo l'Aston.
// Nomi inventati: il repository è pubblico.
import assert from 'node:assert/strict';
import test from 'node:test';

process.env.CRM_SYNC_SECRET = 'segreto-di-prova-1234567890';
delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.STRIPE_SECRET_KEY;

import { chatBookingView, keepOtherNights, readChatBooking, sameVenue } from '../lib/crmChatBooking';
import { listCustomerIndex, readCustomerProfile, readMergedCustomerProfile, updateCustomerProfile } from '../lib/crmCustomer360';
import { applyConciergeLeads } from '../lib/crmOperations';
import { clearMemoryStoreForTests } from '../lib/single-pass/store';

const PHONE = '393400000021';
const lead = (o: Record<string, unknown> = {}) => applyConciergeLeads([{ whatsapp: PHONE, name: 'Zara 🐺', ...o }]);
async function card(digits = PHONE) {
  const entry = (await listCustomerIndex()).find((x) => x.phones.includes(digits));
  assert.ok(entry);
  return { entry, profile: (await readCustomerProfile(entry.id))! };
}

test('la serata della chat entra in scheda, segue l’ultima e si toglie quando il bot non la manda più', async () => {
  clearMemoryStoreForTests();
  await lead({ lastContactAt: '2026-12-20T20:00+01:00', booking: { venue: 'VOYA', date: '31/12/2026', party: '3', guests: ['Ada Rota', '  '], confirmed: 'si' } });
  assert.deepEqual((await card()).profile.conciergeLead?.booking, { venue: 'VOYA', date: '31/12/2026', party: '3', guests: ['Ada Rota'] });
  await lead({ lastContactAt: '2026-12-21T20:00+01:00', booking: { venue: 'JUST ME', date: '02/01/2027', party: 2, guests: [], confirmed: true } });
  assert.deepEqual((await card()).profile.conciergeLead?.booking, { venue: 'JUST ME', date: '02/01/2027', party: '2', guests: [], confirmed: true });
  assert.deepEqual((await card()).profile.conciergeLead?.otherNights?.map((b) => [b.venue, b.guests]), [['VOYA', ['Ada Rota']]]);
  // Torna a parlare della prima: ogni serata resta una sola volta, con i dati nuovi.
  await lead({ lastContactAt: '2026-12-21T20:30+01:00', booking: { venue: 'Voya Milano', date: '31 dicembre 2026', party: '4', guests: ['Ada Rota', 'Ugo Pini'] } });
  let c = (await card()).profile.conciergeLead;
  assert.deepEqual([c?.booking?.party, c?.otherNights?.map((b) => b.venue)], ['4', ['JUST ME']]);
  await lead({ lastContactAt: '2026-12-21T21:00+01:00' });
  c = (await card()).profile.conciergeLead;
  assert.equal(c?.booking, undefined);
  assert.deepEqual(c?.otherNights?.map((b) => b.venue), ['Voya Milano', 'JUST ME']);
});

test('due numeri sulla stessa scheda: vale la serata della chat più recente', async () => {
  clearMemoryStoreForTests();
  await lead({ lastContactAt: '2026-12-22T10:00+01:00', booking: { venue: 'VOYA', party: '4', guests: [] } });
  await updateCustomerProfile((await card()).entry.id, (p) => void p.phones.push('393400000022'));
  await applyConciergeLeads([{ whatsapp: '393400000022', lastContactAt: '2026-11-02T10:00+01:00', bookingName: 'Lia Conti', booking: { venue: 'PINETA', date: '14/11/2026', party: '9', guests: [], confirmed: true } }]);
  const { profile } = await card();
  assert.equal(profile.conciergeLead?.booking?.venue, 'VOYA');
  assert.deepEqual(profile.conciergeLead?.otherNights?.map((b) => b.venue), ['PINETA']); // non si perde
  assert.equal(profile.fullName, 'Zara 🐺');
});

test('due schede della stessa persona: la serata pagata dall’altra scheda si vede lo stesso', async () => {
  clearMemoryStoreForTests();
  await lead({ lastContactAt: '2026-12-22T10:00+01:00', booking: { venue: 'VOYA', date: '31/12/2026', party: '4', guests: [] } });
  await applyConciergeLeads([{ whatsapp: '393400000023', lastContactAt: '2026-12-02T10:00+01:00', booking: { venue: 'PINETA', date: '26/12/2026', party: '2', guests: ['Ada Rota'] } }]);
  const merged = await readMergedCustomerProfile((await card()).entry.id, [(await card('393400000023')).entry.id]);
  assert.equal(merged?.conciergeLead?.booking?.venue, 'VOYA');
  assert.deepEqual(merged?.conciergeLead?.otherNights?.map((b) => [b.venue, b.guests]), [['PINETA', ['Ada Rota']]]);
});

test('il nome recuperato da una chat vecchia non fa risultare attivo oggi chi è fermo', async () => {
  clearMemoryStoreForTests();
  const at = '2026-11-14T21:30+01:00';
  await lead({ firstContactAt: at, lastContactAt: at });
  await lead({ firstContactAt: at, lastContactAt: at, bookingName: 'Zara Monti' });
  const { entry, profile } = await card();
  assert.equal(entry.fullName, 'Zara Monti');
  assert.equal(profile.activity[0].at, '2026-11-14T20:30:00.000Z');
  assert.equal(entry.lastActivityAt, '2026-11-14T20:30:00.000Z');
});

test('riquadro: prenotazione solo se confermata o pagata per quel giorno, se no richiesta', () => {
  const b = { venue: 'VOYA', event: 'CAPODANNO', date: '31/12/2026', party: '4', guests: ['Ada Rota', 'ZARA MONTI'] };
  const v = chatBookingView(b, 'Zara Monti', []);
  assert.deepEqual([v.title, v.guests, v.missing, v.where], ['Richiesta per 4 persone', ['Ada Rota'], 2, 'VOYA · CAPODANNO · 31/12/2026']);
  const paid = (venue: string, date: string | null) => chatBookingView(b, 'Zara Monti', [{ venue, date }]).title;
  assert.equal(paid('VOYA Milano', '2026-11-14'), 'Richiesta per 4 persone'); // stesso locale, altra sera
  assert.equal(paid('Just Me Milano', '2026-12-31'), 'Richiesta per 4 persone'); // stessa sera, altro locale
  assert.equal(paid('VOYA Milano', '2026-12-31'), 'Prenotazione per 4 persone');
  assert.equal(paid('VOYA Milano', null), 'Prenotazione per 4 persone'); // ordine senza giorno: solo a Capodanno
  assert.equal(chatBookingView({ ...b, date: '14/11/2026' }, 'Zara Monti', [{ venue: 'VOYA', date: null }]).confirmed, false);
  assert.equal(chatBookingView({ ...b, confirmed: true }, 'Zara Monti', []).title, 'Prenotazione per 4 persone');
  assert.equal(chatBookingView({ guests: [], party: '2' }, 'Zara Monti', [{ venue: 'VOYA', date: null }]).confirmed, false); // locale non detto
});

test('in lista per 2, chiede per 6: la prenotazione resta finché non è in lista per 6', () => {
  const night = (party: string, confirmed: boolean) => ({ venue: 'VOYA', date: '31/12/2026', party, guests: [], confirmed });
  const ids = (l: { party?: string }[]) => l.map((b) => b.party);
  assert.deepEqual(ids(keepOtherNights({ booking: night('2', true) }, night('6', false))), ['2']);
  assert.deepEqual(ids(keepOtherNights({ booking: night('6', false), otherNights: [night('2', true)] }, night('6', true))), []);
  assert.deepEqual(ids(keepOtherNights({ booking: night('2', true), otherNights: [night('2', true)] }, undefined)), ['2']); // lotto ripetuto
});

test('riquadro: chi ha scritto non è chi ha pagato', () => {
  const v = chatBookingView({ name: 'Zara Monti', party: '2', guests: ['Ada Rota', 'Ugo Pini'] }, 'Ada Rota', []);
  assert.deepEqual([v.holder, v.guests, v.title], ['Zara Monti', ['Ada Rota', 'Ugo Pini'], 'Richiesta per 2 persone']);
});

test('stesso locale scritto in modi diversi, locali diversi della stessa catena', () => {
  assert.ok(sameVenue('TERRAZZA DUOMO 21', 'Terrazza Duomo 21 · 1° Piano'));
  assert.ok(sameVenue('JUST ME', 'Just Me Milano · Torre Branca'));
  assert.ok(sameVenue('CARLSBERG ØL MILANO', 'Carlsberg Øl'));
  assert.ok(!sameVenue('SUPER G CORTINA', 'Super G Cervinia'));
  assert.ok(!sameVenue('', 'Voya Milano'));
  assert.ok(!sameVenue('MILANO', 'Voya Milano'));
});

test('riquadro: numeri detti a parole, da soli, o meno dei nomi', () => {
  const title = (party: string, guests: string[] = []) => chatBookingView({ party, guests }, 'Zara Monti', []).title;
  assert.equal(title('1'), 'Richiesta per 1 persona');
  assert.equal(title('4-5'), 'Richiesta per 4-5 persone');
  assert.equal(title('4 o 6'), 'Richiesta per 4 o 6 persone');
  assert.equal(title('8 adulti, 1 bambino'), 'Richiesta per 8 adulti, 1 bambino');
  assert.equal(title('2', ['Ada Rota', 'Ugo Pini']), 'Richiesta per 2 persone'); // prenota per altri due
  assert.equal(chatBookingView({ party: '2', guests: ['Ada Rota', 'Ugo Pini'] }, 'Zara Monti', []).missing, 0);
  assert.equal(title('2', ['Ada Rota', 'Ugo Pini', 'Ivo Galli']), 'Richiesta per 3 persone');
  assert.equal(title('', ['Ada Rota']), 'Richiesta per almeno 2 persone');
});

test('dal bot si accettano solo dati puliti', () => {
  assert.equal(readChatBooking(undefined), undefined);
  assert.equal(readChatBooking({ venue: 'VOYA', guests: [] }), undefined);
  assert.equal(readChatBooking(['x']), undefined);
  assert.deepEqual(readChatBooking({ name: ' Zara  Monti', party: ' 2\n', guests: [null, { a: 1 }, 'Ada\tRota'] }), { name: 'Zara Monti', party: '2', guests: ['Ada Rota'] });
});
