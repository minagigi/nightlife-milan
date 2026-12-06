// A.7 (6 dic 2026): il «pagato» visto dal bot fa leggere il link dal gateway (lettura finta nei test),
// al massimo 3 per chiamata; la fase messa a mano non viene scavalcata da un link nuovo.
import assert from 'node:assert/strict';
import test from 'node:test';
import { effectiveLeadStage, listCustomerIndex, readCustomerProfile } from '../lib/crmCustomer360';
import { applyConciergeLeads, updateCustomerPipeline } from '../lib/crmOperations';
import { clearMemoryStoreForTests } from '../lib/single-pass/store';
import type { SinglePassOrder } from '../lib/single-pass/types';

delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.STRIPE_SECRET_KEY;

async function profileByPhone(digits: string) {
  const entry = (await listCustomerIndex()).find((x) => x.phones.includes(digits));
  return entry ? { entry, profile: await readCustomerProfile(entry.id) } : null;
}

test('link pagato: il gateway si legge una volta sola per link, in silenzio', async () => {
  clearMemoryStoreForTests();
  const calls: string[] = [];
  const ingestPaidLink = async (id: string) => {
    calls.push(id);
  };
  const lead = {
    whatsapp: '+39 340 880 0001',
    name: 'Luca',
    stripeLinks: [{ id: 'plink_A1', createdAt: '2026-12-05T10:00:00Z', paidAt: '2026-12-05T11:00:00Z' }],
  };
  const first = await applyConciergeLeads([lead], { ingestPaidLink });
  assert.deepEqual(first, { upserted: 1, skipped: 0, failedPhones: [] });
  assert.deepEqual(calls, ['plink_A1']);
  const saved = await profileByPhone('393408800001');
  assert.equal(saved?.entry.leadStage, 'pagato_da_acquistare');
  assert.ok(saved?.profile?.conciergeLead?.stripeLinks?.[0]?.crmIngestedAt, 'il link è segnato come letto');
  // Il bot rimanda lo stesso lead a ogni giro: nessuna seconda lettura.
  await applyConciergeLeads([lead], { ingestPaidLink });
  assert.deepEqual(calls, ['plink_A1']);
  // Un link senza paidAt non fa leggere nulla.
  await applyConciergeLeads([{ whatsapp: '+39 340 880 0002', stripeLinks: [{ id: 'plink_A2' }] }], { ingestPaidLink });
  assert.deepEqual(calls, ['plink_A1']);
});

test('lettura fallita: il telefono va in failedPhones, upserted non lo conta, al giro dopo si riprova', async () => {
  clearMemoryStoreForTests();
  let fail = true;
  const calls: string[] = [];
  const ingestPaidLink = async (id: string) => {
    calls.push(id);
    if (fail) throw new Error('gateway non raggiungibile');
  };
  const leads = [
    { whatsapp: '+39 340 880 0011', stripeLinks: [{ id: 'plink_B1', paidAt: '2026-12-05T11:00:00Z' }] },
    { whatsapp: '+39 340 880 0012', stripeLinks: [{ id: 'plink_B2' }] },
  ];
  const res = await applyConciergeLeads(leads, { ingestPaidLink });
  assert.equal(res.upserted, 1);
  assert.deepEqual(res.failedPhones, ['393408800011']);
  assert.equal((await profileByPhone('393408800011'))?.profile?.conciergeLead?.stripeLinks?.[0]?.crmIngestedAt, undefined);
  fail = false;
  const retry = await applyConciergeLeads(leads, { ingestPaidLink });
  assert.deepEqual(retry.failedPhones, []);
  assert.equal(retry.upserted, 2);
  assert.deepEqual(calls, ['plink_B1', 'plink_B1']);
});

test('al massimo 3 letture per chiamata: gli altri tornano in failedPhones', async () => {
  clearMemoryStoreForTests();
  const calls: string[] = [];
  const ingestPaidLink = async (id: string) => {
    calls.push(id);
  };
  const leads = [1, 2, 3, 4, 5].map((n) => ({
    whatsapp: `+39 340 880 002${n}`,
    stripeLinks: [{ id: `plink_C${n}`, paidAt: '2026-12-05T11:00:00Z' }],
  }));
  const res = await applyConciergeLeads(leads, { ingestPaidLink });
  assert.equal(calls.length, 3);
  assert.equal(res.upserted, 3);
  assert.equal(res.failedPhones.length, 2);
  for (const digits of res.failedPhones) assert.match(digits, /^39340880002\d$/, 'sole cifre');
  const next = await applyConciergeLeads(leads, { ingestPaidLink });
  assert.equal(calls.length, 5, 'i due rimasti si leggono al giro dopo');
  assert.deepEqual(next.failedPhones, []);
});

test('una fase messa a mano non viene scavalcata da un link nuovo, solo da un pagamento più recente', async () => {
  clearMemoryStoreForTests();
  const ingestPaidLink = async () => {};
  await applyConciergeLeads([{ whatsapp: '+39 340 880 0031', name: 'Marta' }], { ingestPaidLink });
  const id = (await profileByPhone('393408800031'))!.entry.id;
  await updateCustomerPipeline(id, { leadStage: 'preventivo_inviato' });
  await applyConciergeLeads(
    [{ whatsapp: '+39 340 880 0031', stripeLinks: [{ id: 'plink_D1', createdAt: '2026-12-06T10:00:00Z' }] }],
    { ingestPaidLink },
  );
  let saved = await profileByPhone('393408800031');
  assert.equal(saved?.entry.leadStage, 'preventivo_inviato');
  assert.equal(saved?.entry.leadStageManual, true);
  await applyConciergeLeads(
    [{ whatsapp: '+39 340 880 0031', stripeLinks: [{ id: 'plink_D1', paidAt: '2099-01-01T10:00:00Z' }] }],
    { ingestPaidLink },
  );
  saved = await profileByPhone('393408800031');
  assert.equal(saved?.entry.leadStage, 'pagato_da_acquistare');
  assert.equal(saved?.entry.leadStageManual, false);
});

test('effectiveLeadStage: fase del profilo da «pagato» in su e più recente dell\'ordine vince sull\'ordine non ancora pagato', () => {
  const awaiting = {
    id: 'NLM-CONC-20261205-LEAD01', status: 'awaiting_payment', createdAt: '2026-12-05T10:00:00.000Z', paidAt: null, items: [],
  } as unknown as SinglePassOrder;
  const now = new Date('2026-12-06T12:00:00.000Z');
  assert.equal(
    effectiveLeadStage({ leadStage: 'pagato_da_acquistare', leadStageManual: false, leadStageUpdatedAt: '2026-12-05T11:00:00.000Z' }, [awaiting], now),
    'pagato_da_acquistare',
  );
  // Fase più vecchia dell'ordine: vale l'ordine.
  assert.equal(
    effectiveLeadStage({ leadStage: 'pagato_da_acquistare', leadStageManual: false, leadStageUpdatedAt: '2026-12-04T11:00:00.000Z' }, [awaiting], now),
    'link_stripe_inviato',
  );
  // Fase sotto «pagato»: vale l'ordine.
  assert.equal(
    effectiveLeadStage({ leadStage: 'in_contatto', leadStageManual: false, leadStageUpdatedAt: '2026-12-05T11:00:00.000Z' }, [awaiting], now),
    'link_stripe_inviato',
  );
  // Fase a mano e link nuovo (ordine in attesa creato dopo): resta la fase a mano.
  assert.equal(
    effectiveLeadStage({ leadStage: 'preventivo_inviato', leadStageManual: true, leadStageUpdatedAt: '2026-12-04T09:00:00.000Z' }, [awaiting], now),
    'preventivo_inviato',
  );
});
