import assert from 'node:assert/strict';
import test from 'node:test';
import type { Ticket } from '../lib/ingressi';
import { INGRESSI_EVENTS, listPath } from '../lib/ingressi';
import { buildCustomerData, metaEventsBody } from '../lib/metaCapi';
import { CRM_STATE_PATH, buildCrmEvent, crmStages, runCrmEvents } from '../lib/metaCrmEvents';
import type { FormLead } from '../lib/metaLeads';
import { readCrmBlobJson, writeCrmBlobJson } from '../lib/single-pass/store';

const T = (h: number) => new Date(Date.UTC(2026, 11, 26, h)).toISOString();
const ms = (h: number) => Date.parse(T(h));
const lead = { at: T(10), user: buildCustomerData({ whatsapp: '393330000001', fullName: 'Anna Prova' }) };
const ticket = (over: Partial<Ticket> = {}): Ticket => ({
  code: 'AMAAAAAAAAAA', name: 'Anna Prova', sex: 'D', table: '', status: 'valido', phone: '3330000001', referent: '', payment: '', createdAt: T(11), ...over,
});
const form = (id: string, over: Partial<FormLead> = {}): FormLead => ({
  id, createdAt: T(10), formName: 'M', name: 'Anna Prova', whatsapp: '393330000001', email: 'anna@example.com', request: '', people: '', participants: '', adName: '', tags: [], ...over,
});

test('fasi: lista, pagamento e ingresso dopo il contatto', () => {
  const s = crmStages(lead, [ticket({ cash: T(13) })], { AMAAAAAAAAAA: { at: T(12), by: 'x' } }, [], ms(14));
  assert.deepEqual(s, { 'Nuovo lead': ms(10) + 1000, 'In lista': ms(11), Venuto: ms(12), Pagato: ms(13) });
});

test('non contano: invito senza risposta, annullati, altri numeri, numeri vuoti, fatti precedenti al modulo', () => {
  const only = { 'Nuovo lead': ms(10) + 1000 };
  for (const t of [ticket({ invite: true }), ticket({ status: 'annullato' }), ticket({ phone: '3330000009' }), ticket({ phone: '' }), ticket({ createdAt: T(9) })])
    assert.deepEqual(crmStages(lead, [t], {}, [{ phones: lead.user.ph, at: T(8) }], ms(14)), only);
});

test('invito confermato dopo il controllo precedente: vale l\'ora in cui lo si vede', () => {
  assert.equal(crmStages(lead, [ticket()], {}, [], ms(14), ms(13))['In lista'], ms(14));
  assert.equal(crmStages(lead, [ticket()], { AMAAAAAAAAAA: { at: T(12), by: 'x' } }, [], ms(14), ms(13))['In lista'], ms(12));
});

test('formato di Meta: 17 cifre intatte, scritte come numero, mai Purchase', () => {
  const e = buildCrmEvent('12345678901234567', { ...lead, sent: [] }, 'In lista', ms(11));
  assert.match(metaEventsBody([e]), /"lead_id":12345678901234567[,}]/);
  assert.equal(e.action_source, 'system_generated');
  assert.deepEqual(e.custom_data, { event_source: 'crm', lead_event_source: 'Nightlife Milan CRM' });
  assert.equal(e.event_id, 'crm.12345678901234567.in-lista');
  assert.ok(!metaEventsBody([e]).includes('393330000001'));
});

async function withMeta(reply: (names: string[], ids: string[]) => Response, run: (calls: string[][]) => Promise<void>) {
  const original = globalThis.fetch;
  const env = { t: process.env.META_CAPI_TOKEN, v: process.env.VERCEL_ENV };
  const calls: string[][] = [];
  process.env.META_CAPI_TOKEN = 'segreto-di-prova';
  process.env.VERCEL_ENV = 'production';
  globalThis.fetch = (async (_url: RequestInfo | URL, init?: RequestInit) => {
    const body = String(init?.body);
    const names = [...body.matchAll(/"event_name":"([^"]+)"/g)].map((m) => m[1]);
    calls.push(names);
    return reply(names, [...body.matchAll(/"lead_id":(\d+)/g)].map((m) => m[1]));
  }) as typeof fetch;
  try {
    await run(calls);
  } finally {
    globalThis.fetch = original;
    if (env.t === undefined) delete process.env.META_CAPI_TOKEN; else process.env.META_CAPI_TOKEN = env.t;
    if (env.v === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = env.v;
  }
}
const reset = async (tickets: Ticket[] = []) => {
  await writeCrmBlobJson(CRM_STATE_PATH, { checkedAt: '', leads: {} });
  await writeCrmBlobJson(listPath(INGRESSI_EVENTS[0]), { tickets });
};
const ID = '123456789012345';

test('ogni fase parte una volta sola e nello stato non restano dati leggibili', async () => {
  await reset();
  await withMeta(() => Response.json({}), async (calls) => {
    assert.deepEqual(await runCrmEvents([form(ID)], ms(11)), { sent: 1, rejected: 0, pending: 0 });
    await writeCrmBlobJson(listPath(INGRESSI_EVENTS[0]), { tickets: [ticket({ createdAt: T(12) })] });
    assert.equal((await runCrmEvents([form(ID)], ms(11) + 60_000)).sent, 0);
    assert.equal((await runCrmEvents([form(ID)], ms(13))).sent, 1);
    assert.equal((await runCrmEvents([form(ID)], ms(14))).sent, 0);
    assert.deepEqual(calls, [['Nuovo lead'], ['In lista']]);
  });
  const saved = JSON.stringify(await readCrmBlobJson(CRM_STATE_PATH));
  assert.ok(!/393330000001|anna/i.test(saved));
});

test('un contatto respinto non ferma gli altri e non si ripete', async () => {
  await reset();
  const bad = '999999999999999';
  await withMeta(
    (_n, ids) => (ids.includes(bad) ? Response.json({ error: { code: 100 } }, { status: 400 }) : Response.json({})),
    async (calls) => {
      assert.deepEqual(await runCrmEvents([form(bad), form(ID), form('77')], ms(11)), { sent: 1, rejected: 1, pending: 0 });
      const n = calls.length;
      assert.deepEqual(await runCrmEvents([form(bad), form(ID)], ms(13)), { sent: 0, rejected: 0, pending: 0 });
      assert.equal(calls.length, n);
    },
  );
});

test('token scaduto: una sola chiamata, si riprova al giro dopo', async () => {
  await reset();
  await withMeta(() => Response.json({ error: { code: 190 } }, { status: 401 }), async (calls) => {
    assert.deepEqual(await runCrmEvents([form(ID), form('123456789012346')], ms(11)), { sent: 0, rejected: 0, pending: 2 });
    assert.equal(calls.length, 1);
  });
  await withMeta(() => Response.json({}), async () => {
    assert.equal((await runCrmEvents([], ms(12))).sent, 2);
  });
});

test('fuori produzione non parte nulla', async () => {
  delete process.env.META_CAPI_TOKEN;
  assert.deepEqual(await runCrmEvents([form(ID)], ms(11)), { sent: 0, rejected: 0, pending: 0 });
});
