import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

process.env.CRM_SYNC_SECRET = 'segreto-di-prova-1234567890';
delete process.env.BLOB_READ_WRITE_TOKEN;

import jsQRImport from 'jsqr';
import { bottleGroups, cancelTicket, checkIn, findEvent, issueTickets, loadIngressi, peopleTotals, readIssueInput, womenCount, womenLimits } from '../lib/ingressi';
import { guestPass, holderToken, nameGuest, readFullName, readHolder, readMobile, readWomenInput, registerWomen, womenOpen, womenPasses, womenStatus, type WomenInput } from '../lib/ingressiDonne';
import { isMetaSensitivePath } from '../lib/metaShared';
import { DOOR_URL, QR_BOX, qrMatrix } from '../lib/qr';
import { clearMemoryStoreForTests } from '../lib/single-pass/store';

const jsQR = ((jsQRImport as unknown as { default?: typeof jsQRImport }).default ?? jsQRImport) as typeof jsQRImport;
const event = findEvent('prova')!;
let last = 0;
const women = (people: number, o: Partial<WomenInput> = {}): WomenInput => ({ name: 'Anna Bianchi', phone: `39333000${String(++last).padStart(4, '0')}`, people, lang: 'it', ...o });
test.beforeEach(() => clearMemoryStoreForTests());

test('registrazione: QR suo e uno per amica, segnati dal sito, nella sua lingua', async () => {
  const input = women(3, { lang: 'ar' });
  const { outcome, tickets } = await registerWomen(event, input);
  assert.equal(outcome, 'nuova');
  assert.deepEqual(tickets.map((t) => [t.sex, t.status, t.origin, t.lang, t.party, t.bottle, t.phone]), Array(3).fill(['D', 'valido', 'sito', 'ar', 3, undefined, input.phone]));
  assert.equal(new Set(tickets.map((t) => t.code)).size, 3);
  const passes = womenPasses(tickets, tickets[0].code)!;
  assert.deepEqual([passes.name, passes.bottle, passes.friends.map((f) => f.name)], ['Anna Bianchi', false, ['', '']]);
  assert.deepEqual([peopleTotals(tickets).totale, peopleTotals(tickets).senzaNome], [3, 2]);
});

test('stesso numero due volte: mai doppioni, e i QR solo a chi ha il cookie firmato', async () => {
  const input = women(2);
  const first = await registerWomen(event, input);
  const code = first.tickets[0].code;
  const stranger = await registerWomen(event, { ...input, name: 'Altra Persona', people: 6 });
  assert.deepEqual(stranger, { outcome: 'gia', tickets: [] });
  const other = await registerWomen(event, women(1));
  const wrong = await registerWomen(event, input, other.tickets.at(-1)!.code);
  assert.deepEqual(wrong, { outcome: 'gia', tickets: [] });
  const back = await registerWomen(event, input, code);
  assert.equal(back.outcome, 'mia');
  assert.deepEqual(womenPasses(back.tickets, code), womenPasses(first.tickets, code));
  assert.equal((await loadIngressi(event)).tickets.length, 3);
  assert.equal(readHolder(holderToken(code)), code);
  assert.equal(readHolder(code), '');
  assert.equal(readHolder(`${code}.${holderToken(other.tickets.at(-1)!.code).split('.')[1]}`), '');
  assert.equal(readHolder(undefined), '');
});

test('l’amica scrive il nome una volta sola', async () => {
  const { tickets } = await registerWomen(event, women(2));
  const friend = tickets[1].code;
  assert.deepEqual(await guestPass(friend), { code: friend, name: '', from: 'Anna', bottle: false, eventId: 'prova' });
  assert.equal(await nameGuest(friend, 'Giulia Verdi'), 'ok');
  assert.equal(await nameGuest(friend, 'Sara Neri'), 'gia');
  assert.equal(await nameGuest(tickets[0].code, 'Sara Neri'), 'gia');
  assert.equal((await guestPass(friend))?.name, 'Giulia Verdi');
  assert.equal((await checkIn(friend, '')).name, 'Giulia Verdi');
  await cancelTicket(friend);
  assert.equal(await guestPass(friend), null);
  assert.equal(await nameGuest(friend, 'Sara Neri'), 'sconosciuto');
  // un biglietto di WhatsApp non si apre dal link delle amiche
  const [wa] = await issueTickets(event, readIssueInput({ phone: '393339999999', people: [{ name: 'Lia Neri', sex: 'D' }] })!);
  assert.equal(await guestPass(wa.code), null);
});

test('venti gruppi con bottiglia, contati insieme a WhatsApp, anche in contemporanea', async () => {
  assert.equal((await registerWomen(event, women(4))).tickets[0].bottle, undefined);
  await Promise.all(Array.from({ length: 24 }, () => registerWomen(event, women(5))));
  let { tickets, entries } = await loadIngressi(event);
  assert.deepEqual(bottleGroups(tickets, entries).map((g) => g.group), Array.from({ length: 20 }, (_, i) => i + 1));
  assert.ok(bottleGroups(tickets, entries).every((g) => g.guests.length === 5));
  assert.deepEqual(womenLimits(event, tickets), { donneMax: 1000, donne: 124, gruppiMax: 20, gruppi: 20 });
  assert.deepEqual(await womenStatus(event), { open: true, bottles: false });
  const wa = readIssueInput({ phone: '393338888888', party: 6, bottle: true, people: [{ name: 'Eva Riva', sex: 'D' }] })!;
  assert.equal((await issueTickets(event, wa))[0].bottle, undefined);
  // annullato un gruppo intero, il suo tavolo torna libero e va al gruppo di WhatsApp
  for (const t of tickets.filter((x) => x.bottle === 7)) await cancelTicket(t.code);
  assert.equal((await issueTickets(event, wa))[0].bottle, 7);
  assert.equal((await issueTickets(event, wa))[0].bottle, 7);
  ({ tickets, entries } = await loadIngressi(event));
  const group = bottleGroups(tickets, entries)[0];
  await checkIn(group.guests[0].code, '');
  assert.deepEqual((await checkIn(group.guests[1].code, '')).bottle, { group: 1, people: 5, inside: 1 });
  // la bottiglia chiesta da un gruppo piccolo non passa
  assert.equal((await issueTickets(event, readIssueInput({ phone: '393337777777', party: 4, bottle: true, people: [{ name: 'Ada Riva', sex: 'D' }] })!))[0].bottle, undefined);
});

test('tetto delle donne: oltre 1.000 non esce nessun QR', async () => {
  for (let i = 0; i < 50; i++) await registerWomen(event, women(i === 49 ? 19 : 20));
  assert.equal(womenCount((await loadIngressi(event)).tickets), 999);
  assert.deepEqual(await registerWomen(event, women(2)), { outcome: 'pieno', tickets: [] });
  assert.equal((await registerWomen(event, women(1))).outcome, 'nuova');
  assert.equal((await womenStatus(event)).open, false);
});

test('i nomi scritti in chat prendono i QR già dati dal sito', async () => {
  const input = women(3);
  const { tickets } = await registerWomen(event, input);
  const say = (people: { name: string; sex: string }[]) => issueTickets(event, readIssueInput({ phone: input.phone, referent: 'Anna', people })!);
  const out = await say([{ name: 'Anna', sex: 'D' }, { name: 'Giulia Verdi', sex: 'D' }]);
  assert.deepEqual(out.map((t) => [t.code, t.name, t.origin]), [[tickets[0].code, 'Anna Bianchi', 'sito'], [tickets[1].code, 'Giulia Verdi', 'sito']]);
  await say([{ name: 'Giulia Verdi', sex: 'D' }]);
  await say([{ name: 'Marco Riva', sex: 'U' }]);
  const all = (await loadIngressi(event)).tickets;
  assert.deepEqual(all.map((t) => t.sex), ['D', 'D', 'D', 'U']);
  assert.equal(all[2].name, 'Ospite 3 di Anna Bianchi');
});

test('dati del modulo', () => {
  const ok = { name: ' Anna  Bianchi ', phone: '+39 333 000 1234', people: 2, lang: 'it' };
  assert.deepEqual(readWomenInput(ok), { name: 'Anna Bianchi', phone: '393330001234', people: 2, lang: 'it' });
  assert.equal(readWomenInput({ ...ok, name: 'Anna' }), 'NOME');
  assert.equal(readWomenInput({ ...ok, phone: '12' }), 'TELEFONO');
  for (const people of [0, 21, 1.5, 'x', undefined]) assert.equal(readWomenInput({ ...ok, people }), 'PERSONE');
  assert.equal((readWomenInput({ ...ok, lang: 'xx' }) as WomenInput).lang, 'it');
  assert.equal(readMobile('333 000 1234'), '393330001234');
  assert.equal(readMobile('+39 +39 333 000 1234'), '393330001234');
  assert.equal(readMobile('0039 333 000 1234'), '393330001234');
  assert.equal(readMobile('+44 7400 123456'), '447400123456');
  assert.equal(readMobile('+39 02 1234567'), '');
  assert.equal(readFullName('王芳'), '王芳');
  assert.equal(readFullName("Zoè D'Amico"), "Zoè D'Amico");
  for (const bad of ['Anna 2', 'http://x.it a', '<b>Anna</b> B', '', null]) assert.equal(readFullName(bad), '');
  const aston = findEvent('aston-madison-26-12-2026')!;
  assert.equal(womenOpen(aston, new Date('2026-12-27T00:59:00+01:00')), true);
  assert.equal(womenOpen(aston, new Date('2026-12-27T01:00:00+01:00')), false);
  assert.equal(isMetaSensitivePath('/it/ingressi/AMABCDEFGHJK'), true);
});

test('il QR disegnato dal sito si legge come quello della porta', () => {
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  for (let n = 0; n < 40; n++) {
    const text = `${DOOR_URL}AM${Array.from({ length: 10 }, (_, i) => alphabet[(n * 7 + i * i * 3 + n * i) % 31]).join('')}`;
    const m = qrMatrix(text);
    const scale = 4;
    const side = QR_BOX * scale;
    const px = new Uint8ClampedArray(side * side * 4).fill(255);
    m.forEach((row, r) => row.forEach((dark, c) => {
      if (!dark) return;
      for (let y = 0; y < scale; y++) for (let x = 0; x < scale; x++) px.fill(0, (((r + 4) * scale + y) * side + (c + 4) * scale + x) * 4, (((r + 4) * scale + y) * side + (c + 4) * scale + x) * 4 + 3);
    }));
    assert.equal(jsQR(px, side, side)?.data, text);
  }
});

test('modulo e pagina dell’amica in 35 lingue, senza più «solo su WhatsApp» per le donne', () => {
  const dir = path.join(process.cwd(), 'lib/astonMadison/i18n');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
  assert.equal(files.length, 35);
  const read = (f: string) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  const keys = Object.keys(read('it.json').women);
  const titles = new Set<string>();
  for (const f of files) {
    const d = read(f);
    assert.deepEqual(Object.keys(d.women), keys, f);
    for (const k of keys) {
      const want = k === 'done' || k === 'f_title' ? ['{name}'] : k === 'friend_n' ? ['{n}'] : [];
      // «steps» sono i tre passi sotto il modulo: valgono le stesse regole, uno per uno.
      const texts: string[] = [d.women[k]].flat();
      assert.equal(texts.length, k === 'steps' ? 3 : 1, `${f} ${k}`);
      for (const text of texts) {
        assert.ok(text.trim() && !text.includes('—'), `${f} ${k}`);
        assert.deepEqual(text.match(/\{\w+\}/g) || [], want, `${f} ${k}`);
      }
    }
    const line = d.event.shortDescription.slice(-35);
    for (const text of [d.event.seoSummary, d.g119.p, d.g119.faq_a, d.guide.s1_proposal_p, d.guide.s6_p1, d.venue.event_p]) assert.ok(text.endsWith(line), f);
    titles.add(d.women.h2);
  }
  assert.equal(titles.size, 35);
});
