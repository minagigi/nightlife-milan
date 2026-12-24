import assert from 'node:assert/strict';
import test from 'node:test';
import { emptyProfile } from '../lib/crmCustomer360';
import { applyFormLead, fetchFormLeads, fetchLiveLeads, parseMetaLead, syncMetaLeads } from '../lib/metaLeads';

const FORM = 'Aston x Circle Madison 26-12-2026 · Lista e biglietti IT';
const row = {
  id: '900',
  created_time: '2026-12-23T10:00:00+0000',
  ad_name: 'N1 Amiche',
  field_data: [
    { name: 'richiesta', values: ['lista'] },
    { name: 'persone', values: ['3'] },
    { name: 'partecipanti', values: ['Anna Prova,  Bea Prova, Carla Prova'] },
    { name: 'email', values: ['Anna@Example.com'] },
    { name: 'full_name', values: ['Anna Prova'] },
    { name: 'phone_number', values: ['+393330000001'] },
  ],
};

test('il modulo diventa un contatto con persone e nomi', () => {
  const l = parseMetaLead(row, FORM);
  assert.equal(l.whatsapp, '393330000001');
  assert.equal(l.email, 'anna@example.com');
  assert.equal(l.request, 'Ingresso in lista');
  assert.equal(l.people, '3');
  assert.equal(l.participants, 'Anna Prova, Bea Prova, Carla Prova');
  assert.deepEqual(l.tags, ['Interessato', 'Modulo Meta', 'Aston Madison 26/12']);
});

test('modulo in un\'altra lingua o senza campi: nessun errore', () => {
  const l = parseMetaLead({ id: '1', created_time: 'x' }, 'Altro');
  assert.equal(l.whatsapp, '');
  assert.equal(l.name, '');
  assert.deepEqual(l.tags, ['Interessato', 'Modulo Meta']);
});

test('salvato due volte resta uno solo; la fase non torna indietro', () => {
  const p = emptyProfile('c-x');
  const l = parseMetaLead(row, FORM);
  applyFormLead(p, l);
  applyFormLead(p, l);
  assert.equal(p.notes.length, 1);
  assert.equal(p.tags.length, 3);
  assert.equal(p.leadStage, 'nuovo_lead');
  assert.match(p.notes[0].text, /Partecipanti: Anna Prova/);
  p.leadStage = 'pagato_da_acquistare';
  p.fullName = 'Nome Vero';
  applyFormLead(p, { ...l, id: '901' });
  assert.equal(p.leadStage, 'pagato_da_acquistare');
  assert.equal(p.fullName, 'Nome Vero');
  assert.equal(p.notes.length, 2);
});

test('lettura da Meta: più pagine, token solo nell\'intestazione', async () => {
  const urls: string[] = [];
  const original = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    urls.push(url);
    assert.match(String((init?.headers as Record<string, string>).Authorization), /^Bearer /);
    if (url.includes('/leadgen_forms')) return Response.json({ data: [{ id: '55', name: FORM }] });
    if (url.includes('/55/leads'))
      return url.includes('after=')
        ? Response.json({ data: [{ ...row, id: '902' }] })
        : Response.json({ data: [row], paging: { next: 'x', cursors: { after: 'AA' } } });
    return Response.json({ access_token: 'pagina' });
  }) as typeof fetch;
  try {
    const leads = await fetchFormLeads('segreto-di-prova', 0);
    assert.deepEqual(leads.map((l) => l.id), ['900', '902']);
    assert.ok(urls.every((u) => !u.includes('segreto-di-prova') && !u.includes('access_token=')));
  } finally {
    globalThis.fetch = original;
  }
});

test('senza token non si legge nulla', async () => {
  delete process.env.META_LEADS_TOKEN;
  assert.deepEqual(await syncMetaLeads(), { configured: false, read: 0, saved: 0, skipped: 0, failed: 0, leads: [] });
});

test('moduli corti tradotti: nome, telefono ed email in ogni lingua', () => {
  const forms: [string, string, string][] = [
    ['correo_electrónico', 'nombre_y_apellidos', 'número_de_teléfono'],
    ['email_address', 'full_name', 'phone_number'],
    ['e-mail', 'nome_e_cognome', 'numero_di_telefono'],
  ];
  for (const [email, name, phone] of forms) {
    const l = parseMetaLead(
      { id: '2', created_time: row.created_time, field_data: [
        { name: email, values: ['a@example.com'] }, { name, values: ['Anna Prova'] }, { name: phone, values: ['+393330000001'] },
      ] },
      'Aston x Circle Madison 26-12-2026 · Veloce',
    );
    assert.deepEqual([l.email, l.name, l.whatsapp], ['a@example.com', 'Anna Prova', '393330000001']);
    assert.ok(l.tags.includes('Aston Madison 26/12'));
  }
});

test('lettura veloce: moduli turiste una volta al minuto, un loro errore non ferma quello italiano', async () => {
  const original = globalThis.fetch;
  const urls: string[] = [];
  process.env.META_LEADS_TOKEN = 'segreto-di-prova';
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = String(input);
    urls.push(url);
    if (!url.includes('/leads')) return Response.json({ access_token: 'pagina' });
    if (url.includes('/1489507196694238/')) return Response.json({ data: [{ ...row, id: '910' }] });
    if (url.includes('/1546206020723412/')) return Response.json({ error: { code: 4 } }, { status: 400 });
    return Response.json({ data: [row, { ...row, id: '903', field_data: [{ name: 'phone_number', values: ['12'] }] }] });
  }) as typeof fetch;
  try {
    const first = await fetchLiveLeads();
    const second = await fetchLiveLeads();
    assert.deepEqual(first.leads.map((l) => l.id), ['900', '910']);
    assert.match(first.leads[1].formName, /Veloce EN$/);
    assert.deepEqual(second.leads.map((l) => l.id), ['900']);
    assert.equal(urls.length, 5);
    await fetchLiveLeads(Date.now() + 61_000);
    assert.equal(urls.length, 8);
    assert.ok(urls.every((u) => !u.includes('segreto-di-prova')));
  } finally {
    globalThis.fetch = original;
    delete process.env.META_LEADS_TOKEN;
  }
});
