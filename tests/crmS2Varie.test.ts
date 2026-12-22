// A.10 (6 dic 2026): un controllo per ogni correzione server. Blob in memoria, trasporti finti,
// gateway dei pagamenti simulato con una fetch finta: nessuna chiamata a servizi veri.
import assert from 'node:assert/strict';
import test from 'node:test';

delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.SMTP_USER;
delete process.env.SMTP_PASS;
delete process.env.RESEND_API_KEY;
delete process.env.STRIPE_SECRET_KEY;
delete process.env.EMAIL_LINK_SECRET;
delete process.env.CRM_SYNC_SECRET;
delete process.env.CRON_SECRET;
delete process.env.SINGLE_PASS_AUTH_SECRET;

function stubModule(id: string, exports: Record<string, unknown>): void {
  const resolved = require.resolve(id);
  require.cache[resolved] = { id: resolved, filename: resolved, loaded: true, exports, children: [], paths: [] } as unknown as NodeJS.Module;
}
stubModule('next/headers', { cookies: async () => ({ get: () => undefined }) });

const recovery = require('../lib/crmAbandonedRecovery') as typeof import('../lib/crmAbandonedRecovery');
const consent = require('../lib/crmConsent') as typeof import('../lib/crmConsent');
const c360 = require('../lib/crmCustomer360') as typeof import('../lib/crmCustomer360');
const { crmContactsCsv } = require('../lib/crmExport') as typeof import('../lib/crmExport');
const ops = require('../lib/crmOperations') as typeof import('../lib/crmOperations');
const { profileExtra } = require('../lib/crmProfileExtra') as typeof import('../lib/crmProfileExtra');
const outbox = require('../lib/crmWhatsappOutbox') as typeof import('../lib/crmWhatsappOutbox');
const store = require('../lib/single-pass/store') as typeof import('../lib/single-pass/store');
const stripeSync = require('../lib/single-pass/stripeExternalSync') as typeof import('../lib/single-pass/stripeExternalSync');
const exportRoute = require('../app/(crm)/[locale]/crm/export/route') as { GET: (r: Request) => Promise<Response> };

type Order = import('../lib/single-pass/types').SinglePassOrder;
type OutboxItem = import('../lib/crmWhatsappOutbox').WhatsappOutboxItem;
type Contact = import('../lib/crmModel').CrmContact;

function order(id: string, over: Partial<Order> = {}): Order {
  return {
    id,
    accessPin: 'ABC123',
    memberId: 'mbr_test',
    status: 'awaiting_payment',
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
    paidAt: null,
    locale: 'it',
    customer: { fullName: 'Irene Rosa', email: 'irene.rosa@gmail.com', whatsapp: '+393403330001', age: 30, spokenLanguages: ['Italiano'] },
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
  } as Order;
}

function reset(): void {
  store.clearMemoryStoreForTests();
  store.clearOrderCacheForTests();
}

function fakeEmail() {
  const emails: string[] = [];
  return {
    emails,
    deps: {
      sendEmail: (async (msg: { to: string }) => {
        emails.push(msg.to);
        return { outcome: 'sent' as const, effectiveTo: msg.to };
      }) as never,
    },
  };
}

test('la coda consegna in ordine di creazione', async () => {
  reset();
  const ids: string[] = [];
  for (const n of [1, 2, 3]) {
    const enq = await outbox.enqueueWhatsappOutboxItem({ kind: 'customer_message', toDigits: `39340333010${n}`, device: 'secondo', text: `m${n}`, communicationId: `com_${n}` });
    assert.ok(enq.ok);
    if (enq.ok) ids.push(enq.item.id);
  }
  // Date di creazione inverse rispetto all'ordine dei nomi dei file.
  const sorted = [...ids].sort();
  const stamps = ['2026-12-06T10:00:03.000Z', '2026-12-06T10:00:02.000Z', '2026-12-06T10:00:01.000Z'];
  for (const [i, id] of sorted.entries()) {
    const path = `${outbox.OUTBOX_PREFIX}${id}.json`;
    const item = (await store.readCrmBlobJson<OutboxItem>(path))!;
    await store.writeCrmBlobJson(path, { ...item, createdAt: stamps[i] });
  }
  const leased = await outbox.leaseWhatsappOutbox(10, new Date('2026-12-06T10:01:00.000Z'));
  assert.deepEqual(leased.map((i) => i.id), [...sorted].reverse());
});

test('fuori fascia il sollecito non si accoda: il passo si rimanda', async () => {
  reset();
  await recovery.writeAbandonedRecoveryState(recovery.emptyRecoveryStateDoc('2026-12-01T10:00:00.000Z'));
  const o = await store.saveOrder(order('NLM-SP-20261201-FASC01'));
  const t = fakeEmail();
  // 20:00 a Milano: email ancora in fascia, WhatsApp no. Il passo intero aspetta.
  const night = await recovery.runAbandonedRecoveryCycle({ now: new Date('2026-12-01T19:00:00.000Z'), trigger: 'test', deps: t.deps });
  assert.equal(night.ok, true);
  assert.deepEqual(t.emails, []);
  assert.equal((await store.listCrmBlobPaths(outbox.OUTBOX_PREFIX, 100)).length, 0);
  assert.equal((await recovery.readAbandonedRecoveryState()).records[recovery.targetKeyForOrder(o.id)], undefined);
  const day = await recovery.runAbandonedRecoveryCycle({ now: new Date('2026-12-02T10:00:00.000Z'), trigger: 'test', deps: t.deps });
  assert.equal(day.summary.whatsappQueued, 1);
  assert.deepEqual(t.emails, ['irene.rosa@gmail.com']);
});

test('disiscrizione: i link vecchi col ripiego restano validi; senza segreto l\'email del passo si salta e il giro continua', async () => {
  reset();
  assert.equal(recovery.recoveryUnsubscribeSecretConfigured(), false);
  const oldLink = new URL(recovery.buildRecoveryUnsubscribeUrl('Irene.Rosa@gmail.com', 'it', 'https://nightlifemilan.com'));
  assert.equal(oldLink.searchParams.get('m'), 'fb');
  assert.equal(recovery.verifyFallbackUnsubscribeSig(oldLink.searchParams.get('c') || '', oldLink.searchParams.get('t') || ''), true);
  assert.equal(recovery.verifyFallbackUnsubscribeSig('abn:altra@gmail.com', oldLink.searchParams.get('t') || ''), false);

  await recovery.writeAbandonedRecoveryState(recovery.emptyRecoveryStateDoc('2026-12-01T10:00:00.000Z'));
  const o = await store.saveOrder(order('NLM-SP-20261201-FIRM01'));
  const t = fakeEmail();
  // Trasporto «vero» solo di nome: l'invio passa comunque dal trasporto finto del test.
  process.env.RESEND_API_KEY = 're_finta_solo_per_il_test';
  try {
    const res = await recovery.runAbandonedRecoveryCycle({ now: new Date('2026-12-01T12:00:00.000Z'), trigger: 'test', deps: t.deps });
    assert.equal(res.ok, true);
    assert.deepEqual(t.emails, [], 'nessuna email senza link firmato');
    assert.equal(res.summary.whatsappQueued, 1, 'il giro non si ferma');
    const step = (await recovery.readAbandonedRecoveryState()).records[recovery.targetKeyForOrder(o.id)]?.steps.step_1_1h;
    assert.equal(step?.emailOutcome, 'failed');
    assert.match(step?.emailError || '', /segreto/);
    // Col segreto presente il link è firmato in modo pieno e, passata l'attesa tra un invio e l'altro,
    // riparte la sola email di quel passo.
    process.env.EMAIL_LINK_SECRET = 'segreto-link-di-prova';
    assert.equal(recovery.recoveryUnsubscribeSecretConfigured(), true);
    assert.equal(new URL(recovery.buildRecoveryUnsubscribeUrl('irene.rosa@gmail.com', 'it')).searchParams.get('m'), null);
    await recovery.runAbandonedRecoveryCycle({ now: new Date('2026-12-02T08:30:00.000Z'), trigger: 'test', deps: t.deps });
    assert.deepEqual(t.emails, ['irene.rosa@gmail.com']);
    assert.equal((await store.listCrmBlobPaths(outbox.OUTBOX_PREFIX, 100)).length, 1, 'il WhatsApp non riparte');
  } finally {
    delete process.env.RESEND_API_KEY;
    delete process.env.EMAIL_LINK_SECRET;
  }
});

test('link di pagamento del gateway: tutte le pagine con starting_after, al massimo 10', async () => {
  reset();
  const realFetch = globalThis.fetch;
  process.env.STRIPE_SECRET_KEY = 'sk_test_finta_solo_per_il_test';
  const linkCalls: string[] = [];
  let endless = false;
  globalThis.fetch = (async (input: unknown) => {
    const url = String(input);
    if (!url.startsWith('https://api.stripe.com/v1/')) throw new Error(`chiamata non prevista: ${url}`);
    const path = url.slice('https://api.stripe.com/v1/'.length);
    let body: unknown = { data: [], has_more: false };
    if (path.startsWith('payment_links?')) {
      linkCalls.push(path);
      const after = new URLSearchParams(path.split('?')[1]).get('starting_after');
      if (endless) body = { data: [{ id: `plink_p${linkCalls.length}`, active: true, metadata: {} }], has_more: true };
      else if (!after) body = { data: [{ id: 'plink_p1', active: true, metadata: {} }], has_more: true };
      else body = { data: [{ id: 'plink_p2', active: true, metadata: {} }], has_more: false };
    }
    return new Response(JSON.stringify(body), { status: 200, headers: { 'content-type': 'application/json' } });
  }) as typeof fetch;
  try {
    const summary = await stripeSync.syncAllStripeSales({ silentBackfill: true, maxPages: 1 });
    assert.equal(summary.ok, true);
    assert.equal(linkCalls.length, 2);
    assert.equal(new URLSearchParams(linkCalls[0].split('?')[1]).get('starting_after'), null);
    assert.equal(new URLSearchParams(linkCalls[1].split('?')[1]).get('starting_after'), 'plink_p1');
    linkCalls.length = 0;
    endless = true;
    await stripeSync.syncAllStripeSales({ silentBackfill: true, maxPages: 1 });
    assert.equal(linkCalls.length, 10, 'mai più di 10 pagine');
  } finally {
    globalThis.fetch = realFetch;
    delete process.env.STRIPE_SECRET_KEY;
  }
});

test('invio manuale: «mai contattare» rifiutato senza conferma, «senza solleciti» non blocca', async () => {
  reset();
  const o = await store.saveOrder(order('NLM-SP-20261201-MANU01'));
  const customerId = ops.customerIdForOrder(o);
  const input = { customerId, orderId: o.id, channel: 'whatsapp' as const, template: 'libero', subject: '', body: 'Ciao Irene', docIds: [], markSent: false };
  await consent.addContactBlock({ phone: '393403330001', level: 'noReminders', source: 'bot:senza-solleciti' });
  const quiet = await ops.sendCustomerCommunication(input);
  assert.equal(quiet.ok, true);
  assert.equal(quiet.outcome, 'queued');

  await consent.addContactBlock({ phone: '393403330001', level: 'doNotContact', source: 'operator' });
  const refused = await ops.sendCustomerCommunication(input);
  assert.equal(refused.ok, false);
  assert.equal(refused.needsConfirmBlocked, true);
  assert.match(refused.error || '', /mai contattare/);
  assert.equal((await store.listCrmBlobPaths(outbox.OUTBOX_PREFIX, 100)).length, 1, 'niente di nuovo in coda');
  const confirmed = await ops.sendCustomerCommunication({ ...input, confirmBlocked: true });
  assert.equal(confirmed.ok, true);
  assert.equal((await store.listCrmBlobPaths(outbox.OUTBOX_PREFIX, 100)).length, 2);
});

test('consensi dalla scheda: scritti solo nel registro, per tutti i recapiti della persona', async () => {
  reset();
  const o = await store.saveOrder(order('NLM-SP-20261201-CONS01'));
  const customerId = ops.customerIdForOrder(o);
  await consent.addContactBlock({ phone: '393403330001', level: 'noReminders', source: 'bot:senza-solleciti' });

  assert.deepEqual(await ops.setCustomerContactBlock(customerId, { noEmail: true }), { ok: true });
  let view = await ops.getCustomerContactBlock(customerId);
  assert.equal(view?.noEmail, true);
  assert.equal(view?.noWhatsapp, false);
  assert.equal(view?.doNotContact, false);
  assert.equal(await consent.readContactBlockLevel({ email: 'irene.rosa@gmail.com' }), 'noReminders');

  await ops.setCustomerContactBlock(customerId, { doNotContact: true, note: 'ha chiesto di non essere più cercata' });
  view = await ops.getCustomerContactBlock(customerId);
  assert.equal(view?.doNotContact, true);
  assert.equal(view?.level, 'doNotContact');
  assert.equal(view?.note, 'ha chiesto di non essere più cercata');
  assert.equal(await consent.readContactBlockLevel({ phone: '+39 340 333 0001' }), 'doNotContact');
  assert.equal(await consent.readContactBlockLevel({ email: 'irene.rosa@gmail.com' }), 'doNotContact');

  await ops.setCustomerContactBlock(customerId, {});
  view = await ops.getCustomerContactBlock(customerId);
  assert.equal(view?.noEmail, false);
  assert.equal(view?.doNotContact, false);
  assert.equal(view?.level, 'noReminders', 'la fonte del bot resta');
  assert.deepEqual(view?.contacts.find((c) => c.kind === 'phone')?.sources.map((s) => s.source), ['bot:senza-solleciti']);
  const profile = JSON.stringify(await c360.readCustomerProfile(customerId));
  assert.doesNotMatch(profile, /doNotContact|noReminders|noEmail/, 'nessun campo consensi sul profilo');
  assert.equal(await ops.getCustomerContactBlock('cust_inesistente000000'), null);
});

test('separare due persone unite da un telefono condiviso, e annullare', async () => {
  reset();
  await store.saveOrder(order('NLM-SP-20261201-SEP001', { customer: { fullName: 'Anna Uno', email: 'anna.uno@gmail.com', whatsapp: '+393403330050', age: 30, spokenLanguages: ['Italiano'] } } as Partial<Order>));
  await store.saveOrder(order('NLM-SP-20261201-SEP002', { customer: { fullName: 'Bea Due', email: 'bea.due@gmail.com', whatsapp: '+393403330050', age: 30, spokenLanguages: ['Italiano'] } } as Partial<Order>));
  assert.equal((await ops.loadCrmWorkspace()).customers.length, 1);
  assert.equal(await c360.separateSharedContact('telefono'), false, 'token non valido rifiutato');
  assert.equal(await c360.separateSharedContact(c360.identityToken('phone', '+39 340 333 0050')), true);
  assert.deepEqual([...(await c360.loadNoMergeTokens())], ['p:393403330050']);
  const split = (await ops.loadCrmWorkspace()).customers;
  assert.equal(split.length, 2);
  assert.deepEqual(split.map((c) => c.emails[0]).sort(), ['anna.uno@gmail.com', 'bea.due@gmail.com']);
  assert.notEqual(split[0].id, split[1].id);
  assert.equal(await c360.undoSeparateSharedContact('p:393403330050'), true);
  assert.equal((await ops.loadCrmWorkspace()).customers.length, 1);
});

test('lista e pipeline: tag, VIP, ricontatto e fase a mano letti da tutti i profili del gruppo', () => {
  const o = order('NLM-SP-20261201-GRUP01');
  const base = { fullName: '', updatedAt: '2026-12-01T10:00:00.000Z', createdAt: '2026-12-01T10:00:00.000Z' };
  const profiles = [
    { ...base, id: 'cust_aaaaaaaaaaaaaaaa', emails: ['irene.rosa@gmail.com'], phones: [], tags: ['tavolo'] },
    {
      ...base, id: 'cust_bbbbbbbbbbbbbbbb', emails: [], phones: ['393403330001'], tags: ['VIP'],
      followUpAt: '2026-12-10', followUpReason: 'richiamare per il tavolo',
      leadStage: 'ricontattare', leadStageManual: true, leadStageUpdatedAt: '2026-12-05T10:00:00.000Z',
    },
  ] as never;
  const list = c360.buildCustomer360List([o], [], profiles, new Date('2026-12-06T12:00:00.000Z'));
  assert.equal(list.length, 1);
  assert.deepEqual([...(list[0].profile?.tags || [])].sort(), ['VIP', 'tavolo']);
  assert.equal(list[0].profile?.followUpAt, '2026-12-10');
  assert.equal(list[0].leadStage, 'ricontattare');
});

test('arrivo all\'evento: arrivato, non presentato, tolto', async () => {
  reset();
  const o = await store.saveOrder(order('NLM-SP-20261201-ARRI01', { status: 'paid', paidAt: '2026-12-01T10:05:00.000Z' }));
  const arrived = await ops.setOrderArrival(o.id, 'arrived', 'Luigi');
  assert.equal(arrived?.operational?.arrival?.status, 'arrived');
  assert.equal(arrived?.operational?.arrival?.by, 'Luigi');
  assert.ok(arrived?.operational?.arrival?.at);
  assert.equal((await ops.setOrderArrival(o.id, 'no_show'))?.operational?.arrival?.status, 'no_show');
  assert.equal(await ops.setOrderArrival(o.id, 'forse' as never), null);
  assert.equal((await store.getOrderById(o.id))?.operational?.arrival?.status, 'no_show');
  assert.equal((await ops.setOrderArrival(o.id, null))?.operational?.arrival, null);
  assert.equal(await ops.setOrderArrival('NLM-SP-20261201-NONC01', 'arrived'), null);
});

test('profilo: ospiti abituali e preferenze', () => {
  const extra = profileExtra({ guests: ' Marco e Sara ', preferences: { venue: 'Just Me', table: ' ', bottles: 'Belvedere' }, tags: [] } as never);
  assert.equal(extra.guests, 'Marco e Sara');
  assert.deepEqual(extra.preferences, { venue: 'Just Me', table: undefined, bottles: 'Belvedere', notes: undefined });
  assert.equal(profileExtra({ tags: [] } as never).preferences, undefined);
});

test('export contatti: predefinito come prima più il telefono; «tutti» aggiunge lead e acquirenti; bloccati sempre fuori', async () => {
  reset();
  const contact = (name: string, email: string, phone: string | null, status: string): Contact =>
    ({
      id: email, name, firstName: null, lastName: null, email, phone, preferredLocale: 'it',
      firstSeenAt: '', lastSeenAt: '',
      emailMarketing: { status, source: 'eventbrite', updatedAt: null },
      whatsappMarketing: { status: 'not_opted_in', source: 'eventbrite', updatedAt: null },
      tags: [], notes: '',
      stats: { events: 1, tickets: 2, checkIns: 0, firstEventAt: null, lastEventAt: null, venues: ['Just Me'], locales: ['it'] },
    }) as never;
  const contacts = [
    contact('Si Consenso', 'si@gmail.com', '+39 340 333 0061', 'opted_in'),
    contact('No Consenso', 'no@gmail.com', null, 'not_opted_in'),
    contact('Bloccata', 'bloccata@gmail.com', null, 'opted_in'),
    contact('Vip Consenso', 'vip@gmail.com', null, 'opted_in'),
  ];
  const customer = (fullName: string, emails: string[], phones: string[], tags: string[] = []) =>
    ({ fullName, emails, phones, language: 'Italiano', profile: { tags } }) as never;
  const customers = [
    customer('Lead WhatsApp', [], ['393403330062']),
    customer('Lead Bloccato', [], ['393403330063']),
    customer('Vip Consenso', ['vip@gmail.com'], [], ['VIP']),
  ];
  await consent.addContactBlock({ email: 'bloccata@gmail.com', level: 'noReminders', source: 'unsubscribe-link' });
  await consent.addContactBlock({ phone: '393403330063', level: 'doNotContact', source: 'operator' });
  const blocks = await consent.loadContactBlocks({ fresh: true });
  const rows = (csv: string) => csv.replace(/^﻿/, '').trim().split('\r\n');

  const plain = rows(crmContactsCsv(contacts, { blocks, customers }));
  assert.match(plain[0], /"email_marketing_status","phone"$/);
  assert.equal(plain.length, 3, 'solo chi ha il consenso, senza la bloccata');
  assert.match(plain[1], /"si@gmail\.com".*"opted_in","'\+39 340 333 0061"$/);
  assert.doesNotMatch(plain.join('\n'), /no@gmail\.com|bloccata@gmail\.com|Lead WhatsApp/);

  const all = rows(crmContactsCsv(contacts, { blocks, customers, all: true })).join('\n');
  assert.match(all, /no@gmail\.com.*"not_opted_in"/);
  assert.match(all, /"Lead WhatsApp","".*"not_opted_in","393403330062"/);
  assert.doesNotMatch(all, /bloccata@gmail\.com|Lead Bloccato|393403330063/);

  const onlyNot = rows(crmContactsCsv(contacts, { blocks, customers, all: true, marketing: 'not_opted_in' })).join('\n');
  assert.doesNotMatch(onlyNot, /si@gmail\.com/);
  assert.match(onlyNot, /no@gmail\.com/);
  const vip = rows(crmContactsCsv(contacts, { blocks, customers, vip: 'vip' }));
  assert.equal(vip.length, 2);
  assert.match(vip[1], /vip@gmail\.com/);

  const denied = await exportRoute.GET(new Request('http://localhost:3000/it/crm/export?tutti=1'));
  assert.equal(denied.status, 401);
  assert.equal(await denied.text(), 'Accesso al CRM richiesto: entra nel CRM e riprova.');
});
