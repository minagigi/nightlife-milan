// A.8 e A.9 (6 dic 2026): rotte del CRM. Con Bearer restano come prima (bot e cron); con la sola
// sessione del browser una GET non ha effetti. wa-open è solo POST. Blob in memoria, sessione finta.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import test from 'node:test';

delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.SMTP_USER;
delete process.env.SMTP_PASS;
delete process.env.RESEND_API_KEY;
delete process.env.STRIPE_SECRET_KEY;
process.env.CRM_SYNC_SECRET = 'segreto-di-prova-solo-per-i-test';
process.env.CRON_SECRET = 'cron-di-prova-solo-per-i-test-00';

function stubModule(id: string, exports: Record<string, unknown>): void {
  const resolved = require.resolve(id);
  require.cache[resolved] = { id: resolved, filename: resolved, loaded: true, exports, children: [], paths: [] } as unknown as NodeJS.Module;
}

// Sessione del browser finta: presente solo quando il test la accende.
let cookieSession = false;
stubModule('next/headers', {
  cookies: async () => ({ get: () => (cookieSession ? { value: 'sessione-di-prova' } : undefined) }),
});
const realAuth = require('../lib/crmAuthVault') as Record<string, unknown>;
stubModule('../lib/crmAuthVault', {
  ...realAuth,
  verifyActiveNodeCrmSession: async (value: string | undefined) => (value === 'sessione-di-prova' ? { sub: 'test' } : null),
  assertSameOriginRequest: () => true,
});

type Handler = (request: Request) => Promise<Response>;
const outboxRoute = require('../app/api/crm/whatsapp-outbox/route') as { GET: Handler; POST: Handler };
const runRoute = require('../app/api/crm/abandoned-recovery/run/route') as { GET: Handler; POST: Handler; maxDuration: number };
const waOpenRoute = require('../app/api/crm/wa-open/route') as { GET: Handler; POST: Handler };
const conciergeRoute = require('../app/api/crm/concierge-sync/route') as { POST: Handler };
const recovery = require('../lib/crmAbandonedRecovery') as typeof import('../lib/crmAbandonedRecovery');
const consent = require('../lib/crmConsent') as typeof import('../lib/crmConsent');
const c360 = require('../lib/crmCustomer360') as typeof import('../lib/crmCustomer360');
const identity = require('../lib/crmIdentity') as typeof import('../lib/crmIdentity');
const outbox = require('../lib/crmWhatsappOutbox') as typeof import('../lib/crmWhatsappOutbox');
const store = require('../lib/single-pass/store') as typeof import('../lib/single-pass/store');

const BEARER = { authorization: 'Bearer segreto-di-prova-solo-per-i-test' };
const BASE = 'http://localhost:3000';

function reset(): void {
  store.clearMemoryStoreForTests();
  store.clearOrderCacheForTests();
  cookieSession = false;
}

async function queued(id: string) {
  return store.readCrmBlobJson<import('../lib/crmWhatsappOutbox').WhatsappOutboxItem>(`${outbox.OUTBOX_PREFIX}${id}.json`);
}

test('coda WhatsApp: GET con Bearer prende in carico, GET con la sola sessione elenca senza toccare', async () => {
  reset();
  const enq = await outbox.enqueueWhatsappOutboxItem({ kind: 'customer_message', toDigits: '393404440001', device: 'secondo', text: 'ciao', communicationId: 'com_r1' });
  assert.ok(enq.ok);
  if (!enq.ok) return;

  const anon = await outboxRoute.GET(new Request(`${BASE}/api/crm/whatsapp-outbox`));
  assert.equal(anon.status, 401);

  cookieSession = true;
  const viewed = await outboxRoute.GET(new Request(`${BASE}/api/crm/whatsapp-outbox`));
  assert.equal(viewed.status, 200);
  const viewedBody = (await viewed.json()) as { readOnly?: boolean; items: Array<{ id: string }> };
  assert.equal(viewedBody.readOnly, true);
  assert.deepEqual(viewedBody.items.map((i) => i.id), [enq.item.id]);
  assert.equal((await queued(enq.item.id))?.status, 'queued', 'guardare la coda non la consuma');
  assert.equal((await queued(enq.item.id))?.attempts, 0);

  cookieSession = false;
  const leased = await outboxRoute.GET(new Request(`${BASE}/api/crm/whatsapp-outbox?limit=5`, { headers: BEARER }));
  assert.equal(leased.status, 200);
  const leasedBody = (await leased.json()) as { readOnly?: boolean; items: Array<{ id: string }> };
  assert.equal(leasedBody.readOnly, undefined);
  assert.deepEqual(leasedBody.items.map((i) => i.id), [enq.item.id]);
  assert.equal((await queued(enq.item.id))?.status, 'processing');

  const done = await outboxRoute.POST(
    new Request(`${BASE}/api/crm/whatsapp-outbox`, {
      method: 'POST',
      headers: { ...BEARER, 'content-type': 'application/json' },
      body: JSON.stringify({ results: [{ id: enq.item.id, outcome: 'sent', providerMessageIds: ['m1'] }] }),
    }),
  );
  assert.deepEqual(await done.json(), { ok: true, completed: 1, deferred: 0, skipped: 0 });
});

test('giro di recupero: GET con la sola sessione reindirizza senza eseguire, con Bearer esegue', async () => {
  reset();
  assert.equal(runRoute.maxDuration, 300);
  cookieSession = true;
  const viaBrowser = await runRoute.GET(new Request(`${BASE}/api/crm/abandoned-recovery/run`));
  assert.equal(viaBrowser.status, 303);
  assert.equal(viaBrowser.headers.get('location'), `${BASE}/it/crm?vista=abandoned`);
  assert.equal((await recovery.readAbandonedRecoveryState()).lastRunAt, null, 'nessun giro eseguito');

  cookieSession = false;
  const anon = await runRoute.GET(new Request(`${BASE}/api/crm/abandoned-recovery/run`));
  assert.equal(anon.status, 401);

  const viaBot = await runRoute.GET(new Request(`${BASE}/api/crm/abandoned-recovery/run?trigger=test`, { headers: BEARER }));
  assert.equal(viaBot.status, 200);
  assert.equal(((await viaBot.json()) as { ok: boolean }).ok, true);
  const afterBot = (await recovery.readAbandonedRecoveryState()).lastRunAt;
  assert.ok(afterBot, 'con Bearer il giro parte come prima');

  const viaCron = await runRoute.GET(
    new Request(`${BASE}/api/crm/abandoned-recovery/run`, { headers: { authorization: 'Bearer cron-di-prova-solo-per-i-test-00' } }),
  );
  assert.equal(viaCron.status, 200);
  assert.equal((await recovery.readAbandonedRecoveryState()).lastRunSummary?.trigger, 'vercel_cron');
});

test('wa-open: GET 405, POST da modulo registra l\'apertura; «mai contattare» chiede la conferma', async () => {
  reset();
  const get = await waOpenRoute.GET(new Request(`${BASE}/api/crm/wa-open?to=393404440002&text=ciao`));
  assert.equal(get.status, 405);
  assert.equal(get.headers.get('allow'), 'POST');

  const customerId = identity.customerIdForIdentity('', '393404440002', 'x');
  const form = (extra: Record<string, string> = {}, to = '+39 340 444 0002') => {
    const f = new FormData();
    for (const [k, v] of Object.entries({ customerId, to, text: 'Ciao, ti scrivo per la serata', template: 'libero', ...extra })) f.set(k, v);
    return new Request(`${BASE}/api/crm/wa-open`, { method: 'POST', body: f });
  };
  assert.equal((await waOpenRoute.POST(form())).status, 401, 'senza sessione non passa');

  cookieSession = true;
  const opened = await waOpenRoute.POST(form());
  assert.equal(opened.status, 303);
  const location = opened.headers.get('location') || '';
  assert.match(location, /^https:\/\/wa\.me\/393404440002\?text=Ciao/);
  const profile = await c360.readCustomerProfile(customerId);
  assert.equal(profile?.communications[0]?.channel, 'whatsapp_link');
  assert.equal(profile?.communications[0]?.outcome, 'opened');
  assert.equal(profile?.communications.length, 1);

  await consent.addContactBlock({ phone: '393404440002', level: 'doNotContact', source: 'operator' });
  const refused = await waOpenRoute.POST(form());
  assert.equal(refused.status, 409);
  assert.equal(((await refused.json()) as { error: string }).error, 'DO_NOT_CONTACT');
  assert.equal((await c360.readCustomerProfile(customerId))?.communications.length, 1, 'nessuna apertura registrata');
  const confirmed = await waOpenRoute.POST(form({ confirmBlocked: 'on' }));
  assert.equal(confirmed.status, 303);
  assert.equal((await c360.readCustomerProfile(customerId))?.communications.length, 2);
});

test('concierge-sync: i blocchi del bot entrano nel registro, estesi alle email della persona, anche con leads vuoto', async () => {
  reset();
  await store.saveOrder({
    id: 'NLM-SP-20261201-ROT001', accessPin: 'ABC123', memberId: 'mbr_test', status: 'expired',
    createdAt: '2026-12-01T10:00:00.000Z', updatedAt: '2026-12-01T10:00:00.000Z', paidAt: null, locale: 'it',
    customer: { fullName: 'Elena Gialli', email: 'elena.gialli@gmail.com', whatsapp: '+393404440010', age: 30, spokenLanguages: ['Italiano'] },
    items: [], totalHeadcount: 2, subtotalBaseCents: 50000, feeRate: 0.2, feeCents: 10000, totalCents: 60000,
    currency: 'eur', salesSource: 'website_checkout',
  } as never);
  await consent.addContactBlock({ phone: '393404440011', level: 'noReminders', source: 'operator' });
  // Semina di prova (hash di un numero finto): i blocchi del bot non la toccano.
  consent.setContactBlockSeedHashesForTests([crypto.createHash('sha256').update('393330000001').digest('hex')], []);
  const post = (body: unknown, headers: Record<string, string> = BEARER) =>
    conciergeRoute.POST(
      new Request(`${BASE}/api/crm/concierge-sync`, { method: 'POST', headers: { ...headers, 'content-type': 'application/json' }, body: JSON.stringify(body) }),
    );

  assert.equal((await post({ leads: [] }, {})).status, 401);

  const first = await post({
    leads: [],
    doNotContact: { noReminders: ['+39 340 444 0010', '393404440011'], doNotContact: ['393404440012'] },
  });
  assert.equal(first.status, 200);
  const firstBody = (await first.json()) as { ok: boolean; received: number; blockedApplied: number; failedPhones: string[] };
  assert.equal(firstBody.ok, true);
  assert.equal(firstBody.received, 0);
  assert.equal(firstBody.blockedApplied, 3);
  assert.deepEqual(firstBody.failedPhones, []);
  let blocks = await consent.loadContactBlocks({ fresh: true });
  assert.equal(consent.blockLevel(blocks, { phone: '393404440010' }), 'noReminders');
  assert.equal(consent.blockLevel(blocks, { email: 'elena.gialli@gmail.com' }), 'noReminders', 'esteso all\'email dello stesso gruppo');
  assert.equal(consent.blockLevel(blocks, { phone: '393404440012' }), 'doNotContact');
  assert.deepEqual(consent.blockSources(blocks, { phone: '393404440012' }).map((s) => s.source), ['bot:numeri-mai']);

  // Al giro dopo il bot non manda più il primo e il terzo numero: perdono la sola fonte del bot.
  const second = await post({ leads: [], doNotContact: { noReminders: ['393404440011'], doNotContact: [] } });
  assert.equal(((await second.json()) as { blockedApplied: number }).blockedApplied, 1);
  blocks = await consent.loadContactBlocks({ fresh: true });
  assert.equal(consent.blockLevel(blocks, { phone: '393404440010' }), 'none');
  assert.equal(consent.blockLevel(blocks, { email: 'elena.gialli@gmail.com' }), 'none');
  assert.equal(consent.blockLevel(blocks, { phone: '393404440012' }), 'none');
  assert.deepEqual(
    consent.blockSources(blocks, { phone: '393404440011' }).map((s) => s.source).sort(),
    ['bot:senza-solleciti', 'operator'],
  );
  assert.equal(consent.blockLevel(blocks, { phone: '393330000001' }), 'doNotContact', 'la semina non si tocca');

  // Senza il campo doNotContact la chiamata è quella di prima: i blocchi restano dove sono.
  const plain = await post({ leads: [{ whatsapp: '+39 340 444 0020', name: 'Nuovo' }] });
  const plainBody = (await plain.json()) as Record<string, unknown>;
  assert.equal(plainBody.upserted, 1);
  assert.equal('blockedApplied' in plainBody, false);
  assert.equal(consent.blockLevel(await consent.loadContactBlocks({ fresh: true }), { phone: '393404440011' }), 'noReminders');
});
