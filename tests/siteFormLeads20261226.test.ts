import assert from 'node:assert/strict';
import test from 'node:test';
import type { Ticket } from '../lib/ingressi';
import {
  SITE_FORM, countQr, filterByQr, filterFormLeads, formLeadsCsv, mergeFormLeads, parseLeadFilters, qrLabel, qrLookup, siteFormLeads, summarizeByAd, toListedLead,
} from '../lib/metaLeadsList';

const ASTON = 'Aston x Circle Madison 26-12-2026 · Veloce IT';
const ticket = (code: string, phone: string, name: string, extra: Partial<Ticket> = {}): Ticket => ({
  code, name, sex: 'D', table: '', status: 'valido', phone, referent: name, payment: '', createdAt: '2026-12-26T10:00:00.000Z', ...extra,
});
const meta = (id: string, phone: string, form = ASTON) =>
  toListedLead({ id, created_time: '2026-12-26T09:00:00+0000', ad_id: '120', ad_name: 'DONNE 1', field_data: [{ name: 'full_name', values: ['Meta Prova'] }, { name: 'phone_number', values: [phone] }] }, form);

const site = [
  ticket('A1', '393330000001', 'Alba Prova', { origin: 'sito', party: 3 }),
  ticket('A2', '393330000001', 'Ospite 2 di Alba Prova', { origin: 'sito', party: 3, referent: 'Alba Prova' }),
  ticket('A3', '393330000001', 'Ospite 3 di Alba Prova', { origin: 'sito', party: 3, referent: 'Alba Prova' }),
];

test('una riga per chi si è iscritto dal sito, mai per le ospiti, mai chi ha scritto in chat', () => {
  const leads = siteFormLeads([...site, ticket('B1', '393330000002', 'Chat Prova')]);
  assert.deepEqual(leads.map((l) => [l.name, l.whatsapp, l.people, l.adKey]), [['Alba Prova', '393330000001', '3', SITE_FORM]]);
});

test('annullati dal CRM fuori; se resta solo un’ospite vale il nome di chi si è iscritta', () => {
  const [first, ...guests] = site;
  assert.equal(siteFormLeads(site.map((t) => ({ ...t, status: 'annullato' as const }))).length, 0);
  assert.equal(siteFormLeads([{ ...first, status: 'annullato' }, ...guests])[0].name, 'Alba Prova');
});

test('Meta e sito insieme, dal più recente, col filtro evento e il conteggio per provenienza', () => {
  const all = mergeFormLeads([meta('1', '+393330000009'), meta('2', '+393330000008', 'Altro')], site);
  assert.equal(all[0].adKey, SITE_FORM);
  const aston = filterFormLeads(all, parseLeadFilters({}));
  assert.deepEqual(summarizeByAd(aston).map((a) => [a.key, a.count]).sort(), [['120', 1], [SITE_FORM, 1]]);
  assert.equal(filterFormLeads(all, parseLeadFilters({ a: SITE_FORM })).length, 1);
  assert.equal(filterFormLeads(mergeFormLeads([], site), parseLeadFilters({})).length, 1, 'senza Meta il sito resta');
});

test('stato del QR: telefoni esteri compresi, da pagare non è un QR, altre serate senza stato', () => {
  const lookup = qrLookup(
    [...site, ticket('C1', '3725550001', 'Estonia Prova'), ticket('D1', '393330000004', 'Attesa Prova', { status: 'da_pagare' }), ticket('E1', '393330000005', 'Tolta Prova', { status: 'annullato' })],
    { A2: { at: '2026-12-26T23:30:00.000Z', by: 'porta' } },
  );
  const label = (phone: string, form?: string) => qrLabel(lookup(meta('9', phone, form)));
  assert.equal(label('+393330000001'), 'Entrati 1 di 3');
  assert.equal(label('+3725550001'), 'In lista, 1 QR');
  assert.equal(label('+393330000004'), 'Senza QR');
  assert.equal(label('+393330000005'), 'QR annullato');
  assert.equal(label('+393330000001', 'Altro'), '');
});

test('filtro e conteggio: chi ha compilato due moduli conta una volta', () => {
  const lookup = qrLookup(site, {});
  const all = mergeFormLeads([meta('1', '+393330000001'), meta('2', '+393330000009'), meta('3', '+393330000008', 'Altro')], site);
  assert.deepEqual(countQr(all, lookup), { con: 1, senza: 1 });
  assert.equal(filterByQr(all, 'si', lookup).length, 2);
  assert.deepEqual(filterByQr(all, 'no', lookup).map((l) => l.id), ['2']);
  assert.equal(filterByQr(all, parseLeadFilters({ qr: 'altro' }).qr, lookup).length, 4);
});

test('Excel con persone e QR', () => {
  const csv = formLeadsCsv(siteFormLeads(site), qrLookup(site, {}));
  assert.match(csv, /Modulo;Persone;QR/);
  assert.match(csv, /"3";"In lista, 3 QR"$/);
});
