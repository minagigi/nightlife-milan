// Correzioni dalla revisione del 6 dic 2026 (punti 1-10). Archivio in memoria, nessun servizio esterno.
// Lo store e il registro dei blocchi passano da un involucro con ganci, per simulare scritture
// concorrenti e letture in errore; cookie, redirect ed email sono finti.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.SMTP_USER;
delete process.env.SMTP_PASS;
delete process.env.RESEND_API_KEY;
delete process.env.STRIPE_SECRET_KEY;
process.env.CRM_SYNC_SECRET = 'segreto-di-prova-solo-per-i-test';

class RedirectSignal extends Error {
  constructor(public url: string) {
    super(`REDIRECT ${url}`);
  }
}

function stubModule(id: string, exports: Record<string, unknown>): void {
  const resolved = require.resolve(id);
  require.cache[resolved] = { id: resolved, filename: resolved, loaded: true, exports, children: [], paths: [] } as unknown as NodeJS.Module;
}

type SinglePassOrder = import('../lib/single-pass/types').SinglePassOrder;
type Summary = import('../lib/single-pass/types').SinglePassOrderSummary;
type Store = typeof import('../lib/single-pass/store');

const hooks: {
  afterWrite?: (pathname: string, value: unknown) => Promise<void> | void;
  readError?: (pathname: string) => boolean;
  readOrder?: (summary: Summary) => Promise<SinglePassOrder | null>;
} = {};
const writes: string[] = [];

const store = require('../lib/single-pass/store') as Store;
stubModule('../lib/single-pass/store', {
  ...store,
  readCrmBlobJson: async (pathname: string) => {
    if (hooks.readError?.(pathname)) throw new Error('lettura fallita (prova)');
    return store.readCrmBlobJson(pathname);
  },
  writeCrmBlobJson: async (pathname: string, value: unknown) => {
    writes.push(pathname);
    await store.writeCrmBlobJson(pathname, value);
    await hooks.afterWrite?.(pathname, value);
  },
  // I profili passano dalla scrittura protetta (22 dic 2026): conta come una scrittura.
  updateCrmBlobJson: async <T>(pathname: string, mutate: (current: T | null) => T | null) => {
    const saved = await store.updateCrmBlobJson<T>(pathname, mutate);
    if (saved !== null) writes.push(pathname);
    return saved;
  },
  listAllOrdersWithStats: (limit?: number, deps?: Parameters<Store['listAllOrdersWithStats']>[1]) =>
    store.listAllOrdersWithStats(limit, hooks.readOrder ? { readOrder: hooks.readOrder } : deps),
});

const realConsent = require('../lib/crmConsent') as typeof import('../lib/crmConsent');
const loadBlocksCalls: Array<{ fresh?: boolean } | undefined> = [];
stubModule('../lib/crmConsent', {
  ...realConsent,
  loadContactBlocks: (opts?: { fresh?: boolean }) => {
    loadBlocksCalls.push(opts);
    return realConsent.loadContactBlocks(opts);
  },
});
const consent = realConsent;

const realEmail = require('../lib/emailTransport') as typeof import('../lib/emailTransport');
const adminEmails: string[] = [];
const customerEmails: string[] = [];
stubModule('../lib/emailTransport', {
  ...realEmail,
  sendDirectAdminEmail: async (message: { to: string }) => {
    adminEmails.push(message.to);
    return { outcome: 'sent', effectiveTo: message.to };
  },
  sendAttendeeEmail: async (message: { to: string }) => {
    customerEmails.push(message.to);
    return { outcome: 'sent', effectiveTo: message.to };
  },
});

stubModule('next/cache', { revalidatePath: () => undefined, revalidateTag: () => undefined });
stubModule('next/navigation', {
  redirect: (url: string) => {
    throw new RedirectSignal(url);
  },
});
stubModule('next/headers', { cookies: async () => ({ get: () => ({ value: 'sessione-di-prova' }) }) });
const realAuth = require('../lib/crmAuthVault') as Record<string, unknown>;
stubModule('../lib/crmAuthVault', {
  ...realAuth,
  requireCrmActionSession: async () => ({ sub: 'test' }),
  verifyActiveNodeCrmSession: async () => ({ sub: 'test' }),
  assertSameOriginRequest: () => true,
});

const c360 = require('../lib/crmCustomer360') as typeof import('../lib/crmCustomer360');
const identity = require('../lib/crmIdentity') as typeof import('../lib/crmIdentity');
const ops = require('../lib/crmOperations') as typeof import('../lib/crmOperations');
const fulfillment = require('../lib/crmFulfillment') as typeof import('../lib/crmFulfillment');
const recovery = require('../lib/crmAbandonedRecovery') as typeof import('../lib/crmAbandonedRecovery');
const sync = require('../lib/single-pass/stripeExternalSync') as typeof import('../lib/single-pass/stripeExternalSync');
const listActions = require('../app/(crm)/[locale]/crm/actions') as Record<string, (form: FormData) => Promise<void>>;
const conciergeRoute = require('../app/api/crm/concierge-sync/route') as { POST: (r: Request) => Promise<Response> };

const sha = (value: string) => crypto.createHash('sha256').update(value).digest('hex');

function reset(): void {
  store.clearMemoryStoreForTests();
  store.clearOrderCacheForTests();
  consent.resetContactBlocksCacheForTests();
  hooks.afterWrite = undefined;
  hooks.readError = undefined;
  hooks.readOrder = undefined;
  writes.length = 0;
  loadBlocksCalls.length = 0;
  adminEmails.length = 0;
  customerEmails.length = 0;
}

function order(id: string, over: Partial<SinglePassOrder> = {}): SinglePassOrder {
  return {
    id,
    accessPin: 'ABC123',
    memberId: 'mbr_test',
    status: 'awaiting_payment',
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
    paidAt: null,
    locale: 'it',
    customer: { fullName: 'Marta Neri', email: 'marta.neri@gmail.com', whatsapp: '+393330000011', age: 31, spokenLanguages: ['Italiano'] },
    items: [
      {
        skuId: 'justme-nye-dinner', venueId: 'justme', venueName: 'Just Me Milano', eventSlug: 'capodanno-justme-milano-torre-branca',
        category: 'club-entry', title: 'Gran Cenone', arrivalTime: '20:30', guestsPerUnit: 1, totalGuests: 2,
        unitBaseCents: 25000, unitFeeCents: 5000, unitTotalCents: 30000, feeRate: 0.2, quantity: 2,
        lineBaseCents: 50000, lineFeeCents: 10000, lineTotalCents: 60000, eventDate: '2026-12-31',
      },
    ],
    totalHeadcount: 2, subtotalBaseCents: 50000, feeRate: 0.2, feeCents: 10000, totalCents: 60000,
    currency: 'eur', presentmentCurrency: 'EUR', presentmentSubtotalMinor: 50000, presentmentFeeMinor: 10000,
    presentmentTotalMinor: 60000, fxRate: 1, fxTimestamp: '2026-12-01T10:00:00.000Z',
    stripeSessionId: null, stripePaymentIntentId: null, stripeCheckoutUrl: null, whatsappGroupInviteUrl: null,
    confirmationEmailSentAt: null, emailDeliveryError: null, salesSource: 'website_checkout',
    whatsappGroupStatus: 'scheduled_dec_20',
    ...over,
  } as SinglePassOrder;
}

function person(n: number, createdAt: string): SinglePassOrder {
  return order(`NLM-SP-20261201-REV00${n}`, {
    createdAt,
    updatedAt: createdAt,
    customer: { fullName: `Cliente ${n}`, email: `cliente.rev${n}@gmail.com`, whatsapp: `+39333000002${n}`, age: 30, spokenLanguages: ['Italiano'] },
  });
}

const RUN = new Date('2026-12-01T12:00:00.000Z');
const cycleDeps = () => ({
  sendEmail: (async (msg: { to: string }) => ({ outcome: 'sent' as const, effectiveTo: msg.to })) as never,
  enqueueWhatsapp: (async () => ({ ok: true, id: 'wa_prova' })) as never,
});

// ---------- 1. Blocchi del bot ----------

test('1: senza una lista con almeno un numero valido i blocchi del bot non si toccano', async () => {
  reset();
  await consent.addContactBlock({ phone: '393330000001', level: 'doNotContact', source: 'bot:numeri-mai' });
  await consent.addContactBlock({ phone: '393330000002', level: 'noReminders', source: 'bot:senza-solleciti' });
  writes.length = 0;
  for (const input of [{}, { noReminders: [], doNotContact: [] }, { noReminders: 'x', doNotContact: null }, { doNotContact: ['abc', 12] }]) {
    assert.deepEqual(await ops.applyBotContactBlocks(input), { blockedApplied: 0 });
  }
  assert.deepEqual(writes, [], 'nessuna scrittura');
  assert.equal(await consent.readContactBlockLevel({ phone: '393330000001' }), 'doNotContact');
  assert.equal(await consent.readContactBlockLevel({ phone: '393330000002' }), 'noReminders');

  // Con una lista vera il comportamento resta quello di prima: chi non c'è più perde la fonte del bot.
  assert.deepEqual(await ops.applyBotContactBlocks({ doNotContact: ['393330000001'] }), { blockedApplied: 1 });
  assert.equal(await consent.readContactBlockLevel({ phone: '393330000002' }), 'none');
});

test('1: oltre il tetto i blocchi sono rifiutati per intero; la rotta salva comunque i lead, e prima dei blocchi', async () => {
  reset();
  await consent.addContactBlock({ phone: '393330000001', level: 'doNotContact', source: 'bot:numeri-mai' });
  const tooMany = Array.from({ length: ops.BOT_CONTACT_BLOCKS_MAX + 1 }, (_, i) => `3934${String(i).padStart(8, '0')}`);
  await assert.rejects(
    ops.applyBotContactBlocks({ doNotContact: tooMany }),
    (error: unknown) => error instanceof ops.BotContactBlocksError && error.code === 'BLOCKS_TOO_MANY',
  );
  const post = (body: unknown) =>
    conciergeRoute.POST(
      new Request('http://localhost:3000/api/crm/concierge-sync', {
        method: 'POST',
        headers: { authorization: 'Bearer segreto-di-prova-solo-per-i-test', 'content-type': 'application/json' },
        body: JSON.stringify(body),
      }),
    );
  writes.length = 0;
  const refused = await post({ leads: [{ whatsapp: '+39 333 000 0031', name: 'Nuovo' }], doNotContact: { noReminders: tooMany, doNotContact: [] } });
  assert.equal(refused.status, 200);
  const refusedBody = (await refused.json()) as Record<string, unknown>;
  assert.equal(refusedBody.upserted, 1, 'il lead entra lo stesso');
  assert.equal(refusedBody.blockedError, 'BLOCKS_TOO_MANY');
  assert.equal('blockedApplied' in refusedBody, false);
  assert.equal(writes.some((p) => p.startsWith(consent.CONTACT_BLOCK_PREFIX)), false, 'nessun blocco scritto o tolto');
  assert.equal(await consent.readContactBlockLevel({ phone: '393330000001' }), 'doNotContact', 'il blocco di prima resta');

  writes.length = 0;
  const okRes = await post({ leads: [{ whatsapp: '+39 333 000 0032', name: 'Altro' }], doNotContact: { noReminders: ['393330000033'], doNotContact: ['393330000001'] } });
  const okBody = (await okRes.json()) as Record<string, unknown>;
  assert.equal(okBody.blockedApplied, 2);
  const firstProfile = writes.findIndex((p) => p.startsWith('crm/v1/customers/'));
  const firstBlock = writes.findIndex((p) => p.startsWith(consent.CONTACT_BLOCK_PREFIX));
  assert.ok(firstProfile >= 0 && firstBlock > firstProfile, 'prima i lead, poi i blocchi');
});

// ---------- 2. Blocchi riletti freschi nel recupero ----------

test('2: il giro di recupero e il ricontrollo della coda rileggono i blocchi senza copia in memoria', async () => {
  reset();
  await recovery.writeAbandonedRecoveryState(recovery.emptyRecoveryStateDoc('2026-12-01T10:00:00.000Z'));
  await store.saveOrder(person(1, '2026-12-01T10:30:00.000Z'));
  const res = await recovery.runAbandonedRecoveryCycle({ now: RUN, trigger: 'test', deps: cycleDeps() });
  assert.equal(res.ok, true);
  assert.ok(loadBlocksCalls.length >= 1);
  assert.ok(loadBlocksCalls.every((o) => o?.fresh === true), 'giro: fresh');

  loadBlocksCalls.length = 0;
  const skip = recovery.createRecoveryOutboxSkipCheck();
  const item = {
    id: 'wa_rev_1', kind: 'abandoned_recovery', toDigits: '393330000021', device: 'secondo', text: 'x', attachments: [],
    status: 'queued', attempts: 0, createdAt: '2026-12-01T12:00:00.000Z',
  } as unknown as import('../lib/crmWhatsappOutbox').WhatsappOutboxItem;
  assert.equal(await skip(item), null);
  assert.deepEqual(loadBlocksCalls, [{ fresh: true }], 'ricontrollo della coda: fresh');
});

// ---------- 3. Scritture del registro verificate ----------

test('3: una fonte coperta da una scrittura concorrente viene riapplicata', async () => {
  reset();
  const blockPath = consent.contactBlockPath('phone', '393330000041');
  const operator = { source: 'operator', level: 'noReminders', at: '2026-12-01T00:00:00.000Z' };
  let clobbers = 0;
  hooks.afterWrite = async (pathname) => {
    if (pathname !== blockPath || clobbers >= 1) return;
    clobbers += 1;
    // Un'altra istanza salva la sua versione letta prima: la fonte appena scritta sparisce.
    await store.writeCrmBlobJson(blockPath, { kind: 'phone', value: '393330000041', sources: [operator] });
  };
  await consent.addContactBlock({ phone: '393330000041', level: 'doNotContact', source: 'bot:numeri-mai' });
  const doc = await store.readCrmBlobJson<import('../lib/crmConsent').ContactBlockDoc>(blockPath);
  assert.deepEqual(doc?.sources.map((s) => s.source).sort(), ['bot:numeri-mai', 'operator']);
  assert.equal(writes.filter((p) => p === blockPath).length, 2, 'una riapplicazione');
});

test('3: una fonte tolta e rimessa da una scrittura concorrente viene tolta di nuovo', async () => {
  reset();
  const blockPath = consent.contactBlockPath('phone', '393330000042');
  await consent.addContactBlock({ phone: '393330000042', level: 'noReminders', source: 'operator' });
  await consent.addContactBlock({ phone: '393330000042', level: 'noReminders', source: 'bot:senza-solleciti' });
  const stale = await store.readCrmBlobJson<import('../lib/crmConsent').ContactBlockDoc>(blockPath);
  let clobbers = 0;
  hooks.afterWrite = async (pathname) => {
    if (pathname !== blockPath || clobbers >= 1) return;
    clobbers += 1;
    await store.writeCrmBlobJson(blockPath, stale);
  };
  await consent.removeContactBlock({ phone: '393330000042', source: 'bot:senza-solleciti' });
  const doc = await store.readCrmBlobJson<import('../lib/crmConsent').ContactBlockDoc>(blockPath);
  assert.deepEqual(doc?.sources.map((s) => s.source), ['operator']);
});

test('3: dopo tre tentativi coperti la scrittura si ferma con un errore', async () => {
  reset();
  const blockPath = consent.contactBlockPath('phone', '393330000043');
  hooks.afterWrite = async (pathname) => {
    if (pathname === blockPath) await store.writeCrmBlobJson(blockPath, { kind: 'phone', value: '393330000043', sources: [] });
  };
  await assert.rejects(consent.addContactBlock({ phone: '393330000043', level: 'doNotContact', source: 'operator' }), /Blocco non registrato/);
  assert.equal(writes.filter((p) => p === blockPath).length, 3, 'massimo 3 tentativi');
});

// ---------- 4. Voce orfana dell'indice ----------

test('4: una voce in indice senza file si scarta e si toglie; ferma il giro solo la lettura in errore', async () => {
  reset();
  await recovery.writeAbandonedRecoveryState(recovery.emptyRecoveryStateDoc('2026-12-01T10:00:00.000Z'));
  const good = person(1, '2026-12-01T10:30:00.000Z');
  const orphan = person(2, '2026-12-01T10:20:00.000Z');
  await store.saveOrder(good);
  await store.saveOrder(orphan);
  await store.deleteCrmBlob(store.orderStorageKey(orphan.id));
  store.clearOrderCacheForTests();
  assert.ok((await store.readIndexedOrderSummariesOnly()).some((s) => s.id === orphan.id), "l'indice elenca ancora l'orfana");

  const stats = await store.listAllOrdersWithStats(100);
  assert.equal(stats.failedReads, 0, 'file assente non è una lettura fallita');
  assert.deepEqual(stats.orders.map((x) => x.id), [good.id]);
  assert.deepEqual((await store.readIndexedOrderSummariesOnly()).map((s) => s.id), [good.id], "voce tolta dall'indice");

  const ran = await recovery.runAbandonedRecoveryCycle({ now: RUN, trigger: 'test', deps: cycleDeps() });
  assert.equal(ran.ok, true, "l'orfana non blocca il giro");
  assert.equal(ran.aborted, undefined);

  // Lettura che lancia un'eccezione: conta come fallita, il giro non parte e l'indice non si tocca.
  hooks.readOrder = async (summary) => {
    if (summary.id === good.id) throw new Error('archivio non raggiungibile (prova)');
    return store.getOrderById(summary.id);
  };
  const failed = await store.listAllOrdersWithStats(100, { readOrder: hooks.readOrder });
  assert.equal(failed.failedReads, 1);
  assert.deepEqual((await store.readIndexedOrderSummariesOnly()).map((s) => s.id), [good.id]);
  const aborted = await recovery.runAbandonedRecoveryCycle({ now: new Date('2026-12-01T13:00:00.000Z'), trigger: 'test', deps: cycleDeps() });
  assert.equal(aborted.ok, false);
  assert.equal(aborted.aborted, 'order_read_failed');
  assert.equal(aborted.failedReads, 1);
  assert.match((await recovery.readAbandonedRecoveryState()).lastRunWarning || '', /non eseguito: 1 ordine non leggibile/);
});

// ---------- 5. Giro manuale annullato ----------

test('5: il giro manuale annullato torna con un esito suo e un messaggio chiaro', async () => {
  reset();
  await recovery.writeAbandonedRecoveryState(recovery.emptyRecoveryStateDoc('2026-12-01T10:00:00.000Z'));
  await store.saveOrder(person(1, '2026-12-01T10:30:00.000Z'));
  hooks.readOrder = async () => {
    throw new Error('archivio non raggiungibile (prova)');
  };
  const fd = new FormData();
  fd.set('locale', 'it');
  fd.set('vista', 'abandoned');
  let url: URL | null = null;
  try {
    await listActions.runAbandonedRecoveryNowAction(fd);
  } catch (error) {
    if (!(error instanceof RedirectSignal)) throw error;
    url = new URL(error.url, 'https://crm.test');
  }
  assert.ok(url);
  const flowrun = url.searchParams.get('flowrun') || '';
  assert.equal(flowrun, 'annullato:order_read_failed:1');
  assert.equal(
    recovery.abortedRecoveryRunNotice(flowrun),
    "Giro non eseguito: un ordine non è stato letto dall'archivio. Nessun messaggio inviato; riprova tra qualche minuto.",
  );
  assert.match(recovery.abortedRecoveryRunNotice('annullato:order_read_failed:3'), /^Giro non eseguito: 3 ordini non sono stati letti/);
  assert.match(recovery.abortedRecoveryRunNotice('annullato:altro'), /^Giro non eseguito: /);
  assert.equal(recovery.abortedRecoveryRunNotice('ok:1:1:1:0:0:0'), '');
  assert.equal(recovery.abortedRecoveryRunNotice('locked'), '');
});

// ---------- 6. Avviso allo staff per un ordine già pagato ----------

test('6: ordine già pagato in silenzio, poi il pagamento arriva dal webhook: avviso allo staff una volta, nulla al cliente', async () => {
  reset();
  process.env.STRIPE_SECRET_KEY = 'sk_live_test_dummy_key_for_unit_tests';
  const nowSec = Math.floor(Date.now() / 1000);
  const futureDate = new Date(Date.now() + 10 * 86_400_000).toISOString().slice(0, 10);
  const session = (id: string) => ({
    id,
    created: nowSec - 600,
    expires_at: nowSec + 80_000,
    status: 'complete',
    payment_status: 'paid',
    amount_total: 72_000,
    currency: 'eur',
    livemode: true,
    locale: 'it',
    url: null,
    customer_details: { email: 'mario.rossi@example.com', name: 'Mario Rossi', phone: '+39 333 000 0061', address: { country: 'IT' } },
    metadata: {
      whatsapp: '393330000061', cliente: 'Mario', prodotto: 'Tavolo VIP Just Me Capodanno', source: 'whatsapp_concierge',
      locale: 'Just Me Milano', evento: 'Capodanno 2027', data_evento: futureDate, persone: '6', lingua: 'it',
    },
    payment_intent: {
      id: 'pi_rev_001', created: nowSec - 300, status: 'succeeded', amount: 72_000, currency: 'eur',
      metadata: { whatsapp: '393330000061' },
      latest_charge: { id: 'ch_rev_001', created: nowSec - 300, receipt_url: 'https://pay.stripe.com/receipts/test', payment_method_details: { type: 'card', card: { brand: 'visa', last4: '4242', country: 'IT' } } },
    },
    line_items: {
      data: [
        { description: 'Tavolo VIP Just Me Capodanno', quantity: 1, amount_total: 60_000, price: { product: { name: 'Tavolo VIP Just Me Capodanno' } } },
        { description: 'Servizio di Conciergerie & Transaction Fees (20%)', quantity: 1, amount_total: 12_000, price: { product: { name: 'Servizio di Conciergerie & Transaction Fees (20%)' } } },
      ],
    },
  });
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input: string | URL | Request) => {
    const url = String(input instanceof Request ? input.url : input);
    if (!url.startsWith('https://api.stripe.com/v1/checkout/sessions/')) throw new Error(`Chiamata esterna non prevista: ${url}`);
    const id = decodeURIComponent(url.split('/checkout/sessions/')[1].split('?')[0]);
    return new Response(JSON.stringify(session(id)), { status: 200 });
  }) as typeof fetch;
  try {
    const silent = await sync.ingestCheckoutSession('cs_live_rev_001', { silentBackfill: true });
    assert.equal(silent.becamePaid, true);
    assert.equal((await store.getOrderById(silent.orderId!))?.opsAlertAt ?? null, null, 'lettura silenziosa: nessun avviso');
    const silentAgain = await sync.ingestCheckoutSession('cs_live_rev_001', { silentBackfill: true });
    assert.equal(silentAgain.action, 'unchanged');
    assert.deepEqual(adminEmails, [], 'in silenzio resta in silenzio');

    const live = await sync.ingestCheckoutSession('cs_live_rev_001');
    assert.equal(live.action, 'unchanged');
    assert.equal(live.becamePaid, false);
    assert.ok((await store.getOrderById(silent.orderId!))?.opsAlertAt, 'avviso allo staff registrato');
    assert.deepEqual([...adminEmails].sort(), [...fulfillment.OPS_ALERT_EMAILS].sort());

    await sync.ingestCheckoutSession('cs_live_rev_001');
    assert.equal(adminEmails.length, fulfillment.OPS_ALERT_EMAILS.length, 'una volta sola');
    assert.deepEqual(customerEmails, [], 'nessuna email al cliente');
    const queued = await store.listCrmBlobPaths('crm/v1/whatsapp-outbox/');
    assert.deepEqual(queued, [], 'nessun WhatsApp al cliente');
  } finally {
    globalThis.fetch = originalFetch;
    delete process.env.STRIPE_SECRET_KEY;
  }
});

// ---------- 7. «Non è la stessa persona» con il profilo che contiene i due telefoni ----------

test('7: separata l\'email in comune, il profilo con i due telefoni non riunisce le due persone', async () => {
  reset();
  const X = 'ufficio@studio-prova.it';
  const PA = '393330000071';
  const PB = '393330000072';
  const orders = [
    { id: 'NLM-SP-REV7A', email: X, whatsapp: `+${PA}`, createdAt: '2026-12-01T10:00:00.000Z' },
    { id: 'NLM-SP-REV7B', email: X, whatsapp: `+${PB}`, createdAt: '2026-12-02T10:00:00.000Z' },
  ];
  // Profilo salvato quando le due persone erano una scheda sola: ID dall'email, dentro i due telefoni.
  const profiles = [{ id: identity.customerIdForIdentity(X, '', ''), emails: [X], phones: [PA, PB], createdAt: '2026-12-01T10:05:00.000Z' }];
  const groups = async () => c360.groupCustomerIdentities(orders, [], profiles, await c360.loadNoMergeTokens());

  assert.equal((await groups()).length, 1, 'prima: una scheda');
  assert.equal(await c360.separateSharedContact(c360.identityToken('email', X)), true);
  const split = await groups();
  assert.equal(split.length, 2, 'dopo: due schede');
  assert.deepEqual(split.map((g) => g.orderIds).sort(), [['NLM-SP-REV7A'], ['NLM-SP-REV7B']]);
  assert.equal(split.filter((g) => g.profileIds.length === 1).length, 1, 'il profilo resta con una sola delle due');
  assert.equal(split.find((g) => g.orderIds[0] === 'NLM-SP-REV7B')?.phones.includes(PA), false);

  assert.equal(await c360.undoSeparateSharedContact(c360.identityToken('email', X)), true);
  assert.equal((await groups()).length, 1, 'annullando tornano unite');

  // Profilo nato dal telefono di una delle due: resta con quella persona.
  const tokens = new Set([c360.identityToken('email', X)]);
  const byPhone = [{ id: identity.customerIdForIdentity('', PB, ''), emails: [X], phones: [PA, PB], createdAt: '2026-12-01T10:05:00.000Z' }];
  const own = c360.groupCustomerIdentities(orders, [], byPhone, tokens);
  assert.equal(own.length, 2);
  assert.deepEqual(own.find((g) => g.profileIds.length === 1)?.orderIds, ['NLM-SP-REV7B']);
  // Un profilo che non contiene recapiti separati si unisce come sempre.
  const other = [{ id: identity.customerIdForIdentity('', PA, ''), emails: [], phones: [PA, '393330000079'], createdAt: '2026-12-01T10:05:00.000Z' }];
  const plain = c360.groupCustomerIdentities(
    [...orders, { id: 'NLM-SP-REV7C', email: 'terza@studio-prova.it', whatsapp: '+393330000079', createdAt: '2026-12-03T10:00:00.000Z' }],
    [],
    other,
    tokens,
  );
  assert.deepEqual(plain.find((g) => g.profileIds.length === 1)?.orderIds.sort(), ['NLM-SP-REV7A', 'NLM-SP-REV7C']);
});

// ---------- 8. Lettura dei token «non è la stessa persona» ----------

test('8: un errore di lettura dei recapiti separati sale; un file assente vale nessun token', async () => {
  reset();
  assert.equal((await c360.loadNoMergeTokens()).size, 0);
  await c360.separateSharedContact('e:ufficio@studio-prova.it');
  assert.deepEqual([...(await c360.loadNoMergeTokens())], ['e:ufficio@studio-prova.it']);

  hooks.readError = (pathname) => pathname.startsWith('crm/v1/identity/no-merge/');
  await assert.rejects(c360.loadNoMergeTokens(), /non leggibile/);
  hooks.readError = undefined;

  // File elencato ma senza contenuto valido: nessun token, nessun errore.
  const [tokenPath] = await store.listCrmBlobPaths('crm/v1/identity/no-merge/', 10);
  await store.writeCrmBlobJson(tokenPath, {});
  assert.equal((await c360.loadNoMergeTokens()).size, 0);
});

// ---------- 9. Bonifico: marker del nonce senza riga ----------

test('9: un marker del nonce rimasto senza riga non blocca la registrazione; con la riga è un doppione', async () => {
  reset();
  const o = await store.saveOrder(order('NLM-SP-20261201-REV901'));
  const nonce = 'modulo-rev-9';
  const marker = `crm/v1/bank-transfer-nonce/${sha(`${o.id}|${nonce}`)}.json`;
  // Marker di un invio di ieri mai arrivato all'ordine (salvataggio fallito e marker non tolto).
  await store.writeCrmBlobJson(marker, { orderId: o.id, at: '2026-12-05T09:00:00.000Z' });
  const input = { customerId: ops.customerIdForOrder(o), orderId: o.id, kind: 'acconto' as const, amountCents: 20000, nonce, now: new Date('2026-12-06T12:00:00.000Z') };

  const first = await ops.recordBankTransferPayment(input);
  assert.equal(first.ok && !first.duplicate, true, 'senza riga si registra');
  let saved = await store.getOrderById(o.id);
  assert.equal(saved?.status, 'paid');
  assert.equal(saved?.bankTransfer?.history?.length, 1);

  const second = await ops.recordBankTransferPayment(input);
  assert.equal(second.ok && second.duplicate, true, 'con la riga è un doppione');
  saved = await store.getOrderById(o.id);
  assert.equal(saved?.bankTransfer?.history?.length, 1);
  assert.equal(saved?.bankTransfer?.totalReceivedCents, 20000);
});

// ---------- 10. Semina per hash ----------

test('10: la semina vale per hash, senza valore in chiaro e senza file nel registro', async () => {
  reset();
  consent.setContactBlockSeedHashesForTests([sha('393330000001'), sha('38640000002')], [sha('prova.semina@example.com')]);
  try {
    const blocks = await consent.loadContactBlocks({ fresh: true });
    assert.equal(blocks.phones.size + blocks.emails.size, 0, 'nessun documento creato');
    assert.deepEqual(await store.listCrmBlobPaths(consent.CONTACT_BLOCK_PREFIX, 10), []);
    for (const phone of ['393330000001', '+39 333 000 0001', '333 000 0001', '0038640000002']) {
      assert.equal(consent.blockLevel(blocks, { phone }), 'doNotContact', phone);
      assert.equal(await consent.readContactBlockLevel({ phone }), 'doNotContact', phone);
    }
    assert.equal(consent.blockLevel(blocks, { email: ' Prova.Semina@Example.com ' }), 'doNotContact');
    assert.equal(await consent.readContactBlockLevel({ email: 'prova.semina@example.com' }), 'doNotContact');
    assert.deepEqual(consent.blockSources(blocks, { phone: '393330000001' }).map((s) => s.source), ['seed']);
    assert.deepEqual((await consent.readContactBlockSources({ phone: '393330000001' })).map((s) => s.source), ['seed']);
    assert.equal(consent.blockLevel(blocks, { phone: '393330000009' }), 'none');
    assert.equal(consent.blockLevel(blocks, { email: 'altra@example.com' }), 'none');

    // Le fonti altrui si aggiungono e si tolgono, la semina resta.
    await consent.addContactBlock({ phone: '393330000001', level: 'noReminders', source: 'operator' });
    await consent.removeContactBlock({ phone: '393330000001', source: 'operator' });
    assert.equal(consent.blockLevel(await consent.loadContactBlocks({ fresh: true }), { phone: '393330000001' }), 'doNotContact');
  } finally {
    consent.setContactBlockSeedHashesForTests([], []);
  }
});

test('10: nel registro dei blocchi non ci sono recapiti in chiaro', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'lib', 'crmConsent.ts'), 'utf8');
  assert.equal(/['"`]\+?\d{8,15}['"`]/.test(src), false, 'nessun numero di telefono tra virgolette');
  assert.equal(/['"`][^'"`\s]+@[^'"`\s]+\.[a-z]{2,}['"`]/i.test(src), false, 'nessuna email tra virgolette');
  assert.equal((src.match(/'[a-f0-9]{64}'/g) || []).length, 4, 'tre telefoni e una email, solo come SHA-256');
});
