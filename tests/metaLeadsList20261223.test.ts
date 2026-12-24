import assert from 'node:assert/strict';
import test from 'node:test';
import { GET } from '../app/api/crm/meta-leads/route';
import { softCrmHref } from '../lib/crmSoftNav';
import { NO_AD, filterFormLeads, formLeadsCsv, listFormLeads, parseLeadFilters, summarizeByAd, toListedLead } from '../lib/metaLeadsList';

const ASTON = 'Aston x Circle Madison 26-12-2026 · Veloce IT';
const row = (id: string, extra: object = {}) => ({
  id,
  created_time: `2026-12-23T0${id}:00:00+0000`,
  ad_id: '120',
  ad_name: 'BOSS H2',
  campaign_name: '3 BOSS',
  adset_name: 'Milano',
  platform: 'ig',
  field_data: [{ name: 'full_name', values: ['Àlba Prova'] }, { name: 'phone_number', values: ['+393330000001'] }],
  ...extra,
});

function mockMeta(leads: (url: string) => Response) {
  const original = globalThis.fetch;
  process.env.META_LEADS_TOKEN = 'segreto-di-prova';
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const url = String(input);
    assert.ok(!url.includes('segreto-di-prova'));
    if (url.includes('/leadgen_forms')) return Response.json({ data: [{ id: '55', name: ASTON }, { id: '56', name: 'Altro' }] });
    if (url.includes('/leads')) return leads(url);
    return Response.json({ access_token: 'pagina' });
  }) as typeof fetch;
  return () => {
    globalThis.fetch = original;
    delete process.env.META_LEADS_TOKEN;
  };
}

test('ogni contatto porta inserzione, campagna e piattaforma, dal più recente', async () => {
  const restore = mockMeta((url) => Response.json({ data: url.includes('/55/') ? [row('1'), row('2')] : [] }));
  try {
    const r = await listFormLeads();
    assert.equal(r.incomplete, false);
    assert.deepEqual(r.leads.map((l) => l.id), ['2', '1']);
    assert.deepEqual([r.leads[0].adName, r.leads[0].campaignName, r.leads[0].platform], ['BOSS H2', '3 BOSS', 'Instagram']);
  } finally {
    restore();
  }
});

test('un modulo non letto si segnala, non sparisce', async () => {
  const restore = mockMeta((url) =>
    url.includes('/55/') ? Response.json({ data: [row('1')] }) : Response.json({ error: { code: 1 } }, { status: 500 }),
  );
  try {
    const r = await listFormLeads();
    assert.equal(r.incomplete, true);
    assert.equal(r.leads.length, 1);
  } finally {
    restore();
  }
});

test('conteggio per inserzione e filtri, anche senza inserzione', () => {
  const leads = [
    toListedLead(row('1'), ASTON),
    toListedLead(row('2'), ASTON),
    toListedLead(row('3', { ad_id: undefined, ad_name: undefined, campaign_name: undefined }), ASTON),
    toListedLead(row('4', { ad_id: '121' }), 'Altro'),
  ];
  const aston = filterFormLeads(leads, parseLeadFilters({}));
  assert.deepEqual(summarizeByAd(aston).map((a) => [a.key, a.count]), [['120', 2], [NO_AD, 1]]);
  assert.deepEqual(filterFormLeads(leads, parseLeadFilters({ a: NO_AD })).map((l) => l.id), ['3']);
  assert.equal(filterFormLeads(leads, parseLeadFilters({ e: 'tutti' })).length, 4);
  assert.equal(filterFormLeads(leads, parseLeadFilters({ q: 'alba' })).length, 3);
  assert.equal(filterFormLeads(leads, parseLeadFilters({ q: '333 0000' })).length, 3);
  assert.equal(filterFormLeads(leads, parseLeadFilters({ q: 'nessuno' })).length, 0);
});

test('CSV: nessuna formula nelle celle', () => {
  const lead = toListedLead(row('1', { field_data: [{ name: 'full_name', values: ['=1+1'] }] }), ASTON);
  assert.match(formLeadsCsv([lead]), /"'=1\+1"/);
});

test('CSV chiuso anche a chi ha solo la chiave della macchina', async () => {
  const res = await GET(new Request('https://nightlifemilan.com/api/crm/meta-leads', { headers: { authorization: 'Bearer x' } })).catch(() => null);
  assert.ok(!res || res.status === 401);
});

test('la pagina si apre con la navigazione veloce', () => {
  assert.equal(softCrmHref('/it/crm/ingressi?v=lead&a=120', 'https://nightlifemilan.com/it/crm'), '/it/crm/ingressi?v=lead&a=120');
});
