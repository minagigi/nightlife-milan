// Sezione Clienti (Fase 2, 6 dic 2026): righe, ricerca, filtri, ordinamenti, promemoria di ricontatto,
// nuovo cliente, recapito tolto dalla scheda, ritorni sicuri e parità dello Storico con la cronologia di
// prima. Redirect, revalidatePath, cookie e sessione sono finti; archivio in memoria. Dati tutti finti.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.SMTP_USER;
delete process.env.SMTP_PASS;
delete process.env.RESEND_API_KEY;
delete process.env.STRIPE_SECRET_KEY;

class RedirectSignal extends Error {
  constructor(public url: string) {
    super(`REDIRECT ${url}`);
  }
}

function stubModule(id: string, exports: Record<string, unknown>): void {
  const resolved = require.resolve(id);
  require.cache[resolved] = { id: resolved, filename: resolved, loaded: true, exports, children: [], paths: [] } as unknown as NodeJS.Module;
}

stubModule('next/cache', { revalidatePath: () => undefined, revalidateTag: () => undefined });
stubModule('next/navigation', {
  redirect: (url: string) => {
    throw new RedirectSignal(url);
  },
  notFound: () => {
    throw new Error('NOT_FOUND');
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

type Action = (form: FormData) => Promise<void>;
const clientActions = require('../app/(crm)/[locale]/crm/clienti/actions') as Record<string, Action>;
const list = require('../lib/crmClientList') as typeof import('../lib/crmClientList');
const c360 = require('../lib/crmCustomer360') as typeof import('../lib/crmCustomer360');
const diary = require('../lib/crmDiary') as typeof import('../lib/crmDiary');
const params = require('../lib/crmListParams') as typeof import('../lib/crmListParams');
const identity = require('../lib/crmIdentity') as typeof import('../lib/crmIdentity');
const consent = require('../lib/crmConsent') as typeof import('../lib/crmConsent');
const store = require('../lib/single-pass/store') as typeof import('../lib/single-pass/store');
const dates = require('../lib/eventDateParse') as typeof import('../lib/eventDateParse');
type SinglePassOrder = import('../lib/single-pass/types').SinglePassOrder;
type AbandonedCartRecord = import('../lib/single-pass/types').AbandonedCartRecord;
type CrmCustomerProfile = import('../lib/crmCustomer360').CrmCustomerProfile;
type Customer360 = import('../lib/crmCustomer360').Customer360;
type ContactBlocks = import('../lib/crmConsent').ContactBlocks;
type DiaryKind = import('../lib/crmDiary').DiaryKind;
type TimelineEntry = import('../lib/crmCustomer360').TimelineEntry;

// 23:30 UTC del 6 dicembre = 00:30 del 7 dicembre a Roma: «oggi» è il 7.
const NOW = new Date('2026-12-06T23:30:00.000Z');
const TODAY = '2026-12-07';

function form(fields: Record<string, string>): FormData {
  const fd = new FormData();
  for (const [key, value] of Object.entries(fields)) fd.set(key, value);
  return fd;
}

async function run(action: Action, fields: Record<string, string>): Promise<URL> {
  try {
    await action(form(fields));
  } catch (error) {
    if (error instanceof RedirectSignal) return new URL(error.url, 'https://crm.test');
    throw error;
  }
  throw new Error('nessun redirect');
}

function order(id: string, who: { name: string; email: string; phone: string }, over: Partial<SinglePassOrder> = {}): SinglePassOrder {
  return {
    id,
    accessPin: 'ABC123',
    memberId: 'mbr_test',
    status: 'awaiting_payment',
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
    paidAt: null,
    locale: 'it',
    customer: { fullName: who.name, email: who.email, whatsapp: `+${who.phone}`, age: 30, spokenLanguages: ['Italiano'] },
    items: [
      {
        skuId: 'sku-prova', venueId: 'locale-prova', venueName: 'Locale di prova', eventSlug: 'evento-di-prova',
        category: 'club-entry', title: 'Ingresso', arrivalTime: '23:00', guestsPerUnit: 1, totalGuests: 2,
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

function cart(id: string, who: { name: string; email: string; phone: string }, over: Partial<AbandonedCartRecord> = {}): AbandonedCartRecord {
  return {
    cartSessionId: id,
    stage: 'cart',
    createdAt: '2026-11-28T09:00:00.000Z',
    updatedAt: '2026-11-28T09:00:00.000Z',
    convertedOrderId: null,
    clearedAt: null,
    locale: 'it',
    items: order('NLM-X', who).items,
    venueIds: ['voya'],
    channels: ['venue'],
    itemSummary: '2 × Ingresso',
    totalHeadcount: 2,
    subtotalBaseCents: 50000,
    feeCents: 10000,
    totalCents: 60000,
    presentmentCurrency: 'EUR',
    presentmentTotalMinor: 60000,
    customer: { fullName: who.name, email: who.email, whatsapp: `+${who.phone}` } as AbandonedCartRecord['customer'],
    ...over,
  };
}

const ANNA = { name: 'Anna Prova', email: 'anna.prova@example.com', phone: '393330000101' };
const BRUNO = { name: 'Bruno Esempio', email: 'bruno.esempio@example.com', phone: '393330000102' };
const CARLA = { name: 'Carla Finta', email: 'carla.finta@example.com', phone: '393330000103' };
const DARIO = { name: 'Dario Test', email: 'dario.test@example.com', phone: '393330000104' };
const ELSA = { name: 'Elsa Demo', email: 'elsa.demo@example.com', phone: '393330000105' };

const idOf = (who: { email: string; phone: string }) => identity.customerIdForIdentity(who.email, who.phone, 'x');

function profileOf(who: { name: string; email: string; phone: string }, over: Partial<CrmCustomerProfile> = {}): CrmCustomerProfile {
  return {
    ...c360.emptyProfile(idOf(who), '2026-11-20T08:00:00.000Z'),
    fullName: who.name,
    emails: [who.email],
    phones: [who.phone],
    ...over,
  };
}

/** Cinque persone: lead senza acquisti, cliente senza profilo, cliente con profilo, lead perso, bloccato. */
function fixture() {
  const orders = [
    order('NLM-SP-B1', BRUNO, { status: 'paid', paidAt: '2026-12-02T20:00:00.000Z', createdAt: '2026-12-02T19:50:00.000Z' }),
    order('NLM-SP-C1', CARLA, {
      status: 'paid', paidAt: '2026-11-25T18:00:00.000Z', createdAt: '2026-11-25T17:50:00.000Z', totalCents: 120000,
      customer: { fullName: CARLA.name, email: CARLA.email, whatsapp: `+${CARLA.phone}`, age: 30, spokenLanguages: ['English'] },
    }),
  ];
  const carts = [cart('cart-e1', ELSA)];
  const profiles = [
    profileOf(ANNA, { leadStage: 'in_contatto', tags: ['VIP', 'Capodanno'], language: 'en', followUpAt: '2026-12-05', followUpReason: 'Chiedere conferma' , source: 'whatsapp' }),
    profileOf(CARLA, { tags: ['VVIP'], followUpAt: TODAY, followUpReason: 'Tavolo per sabato' }),
    profileOf(DARIO, { leadStage: 'perso', leadStageManual: true, leadStageUpdatedAt: '2026-11-30T10:00:00.000Z', language: 'Português', followUpAt: '2026-12-20', source: 'manuale' }),
  ];
  const index = profiles.map((p) => c360.profileIndexEntry(p));
  const customers = c360.buildCustomer360List(orders, carts, index, NOW);
  const blocks: ContactBlocks = {
    phones: new Map([[ELSA.phone, { kind: 'phone', value: ELSA.phone, sources: [{ source: 'operator', level: 'doNotContact', at: '2026-12-01T10:00:00.000Z' }] }]]),
    emails: new Map(),
  };
  const rows = list.buildClientRows(customers, blocks, TODAY);
  const byId = new Map(customers.map((c) => [c.id, c]));
  const row = (who: { email: string; phone: string }) => {
    const found = rows.find((r) => r.phone === who.phone);
    assert.ok(found, `riga per ${who.email}`);
    return found;
  };
  return { orders, carts, profiles, customers, rows, byId, row };
}

const NO_FILTERS = list.parseClientParams({}).filters;
const filtered = (f: Partial<typeof NO_FILTERS>) => {
  const fx = fixture();
  return list.filterClientRows(fx.rows, fx.byId, { ...NO_FILTERS, ...f }).map((r) => r.name).sort();
};

test('righe da clienti con e senza ordini: fase, lingua, VIP, spesa, acquisti, blocco, promemoria', () => {
  const { rows, row } = fixture();
  assert.equal(rows.length, 5);
  const anna = row(ANNA);
  assert.equal(anna.paidCount, 0);
  assert.equal(anna.spentCents, 0);
  assert.equal(anna.stage, 'in_contatto');
  assert.equal(anna.stageLabel, 'In contatto');
  assert.equal(anna.language, 'en');
  assert.equal(anna.vip, 'vip');
  assert.deepEqual(anna.tags, ['VIP', 'Capodanno']);
  assert.equal(anna.followUpState, 'scaduto');
  assert.equal(anna.followUpReason, 'Chiedere conferma');
  const bruno = row(BRUNO);
  assert.equal(bruno.paidCount, 1);
  assert.equal(bruno.spentCents, 60000);
  assert.equal(bruno.language, 'it', '«Italiano» dell\'ordine diventa «it»');
  assert.equal(bruno.followUpState, 'nessuno');
  assert.equal(bruno.email, BRUNO.email);
  const carla = row(CARLA);
  assert.equal(carla.vip, 'vvip');
  assert.equal(carla.followUpState, 'oggi', 'il 7 dicembre è oggi a Roma anche se a UTC è ancora il 6');
  assert.equal(carla.spentCents, 120000);
  assert.equal(row(DARIO).language, 'pt');
  assert.equal(row(DARIO).followUpState, 'futuro');
  assert.equal(row(ELSA).blocked, 'doNotContact');
  assert.equal(row(BRUNO).blocked, 'none');
});

test('lingua normalizzata: nomi, codici e varianti diventano 2 lettere', () => {
  assert.equal(list.normalizeClientLanguage('Italiano'), 'it');
  assert.equal(list.normalizeClientLanguage('it-IT'), 'it');
  assert.equal(list.normalizeClientLanguage(' EN '), 'en');
  assert.equal(list.normalizeClientLanguage('Français'), 'fr');
  assert.equal(list.normalizeClientLanguage('Polski'), 'pl');
  assert.equal(list.normalizeClientLanguage('Português'), 'pt');
  assert.equal(list.normalizeClientLanguage('Русский'), 'ru');
  assert.equal(list.normalizeClientLanguage(''), '');
  assert.equal(list.normalizeClientLanguage(null), '');
  assert.equal(list.clientLanguageLabel('it'), 'Italiano');
  assert.equal(list.clientLanguageLabel('xx'), 'XX');
});

test('ricerca per nome (parole in qualsiasi ordine), cifre del telefono, email, etichetta e codice ordine', () => {
  assert.deepEqual(filtered({ q: 'prova anna' }), ['Anna Prova']);
  assert.deepEqual(filtered({ q: '333 000 0102' }), ['Bruno Esempio']);
  assert.deepEqual(filtered({ q: '+39 333 0000103' }), ['Carla Finta']);
  assert.deepEqual(filtered({ q: 'dario.test@example.com' }), ['Dario Test']);
  assert.deepEqual(filtered({ q: 'capodanno' }), ['Anna Prova']);
  assert.deepEqual(filtered({ q: 'NLM-SP-C1' }), ['Carla Finta']);
  assert.deepEqual(filtered({ q: 'nessuno-così' }), []);
});

test('ogni filtro da solo e combinati', () => {
  assert.deepEqual(filtered({ fase: 'perso' }), ['Dario Test']);
  assert.deepEqual(filtered({ lingua: 'en' }), ['Anna Prova', 'Carla Finta']);
  assert.deepEqual(filtered({ vip: 'vip' }), ['Anna Prova', 'Carla Finta']);
  assert.deepEqual(filtered({ vip: 'vvip' }), ['Carla Finta']);
  assert.deepEqual(filtered({ vip: 'none' }), ['Bruno Esempio', 'Dario Test', 'Elsa Demo']);
  assert.deepEqual(filtered({ etichetta: 'capodanno' }), ['Anna Prova']);
  assert.deepEqual(filtered({ acquisti: true }), ['Bruno Esempio', 'Carla Finta']);
  assert.deepEqual(filtered({ ricontatto: true }), ['Anna Prova', 'Carla Finta']);
  assert.deepEqual(filtered({ bloccati: true }), ['Elsa Demo']);
  assert.deepEqual(filtered({ acquisti: true, ricontatto: true }), ['Carla Finta']);
  assert.deepEqual(filtered({ lingua: 'en', vip: 'vip', acquisti: true }), ['Carla Finta']);
  assert.deepEqual(filtered({ ricontatto: true, q: 'anna' }), ['Anna Prova']);
  assert.deepEqual(filtered({ bloccati: true, acquisti: true }), []);
});

test('promemoria: stato con la data di Roma, scaduti e di oggi dal più vecchio, conteggio per il diario', () => {
  assert.equal(list.followUpStateOf('2026-12-06', TODAY), 'scaduto');
  assert.equal(list.followUpStateOf(TODAY, TODAY), 'oggi');
  assert.equal(list.followUpStateOf('2026-12-08', TODAY), 'futuro');
  assert.equal(list.followUpStateOf('', TODAY), 'nessuno');
  assert.equal(list.followUpStateOf('domani', TODAY), 'nessuno');
  assert.equal(list.followUpStateOf(TODAY, dates.todayInRome(NOW)), 'oggi');
  const { rows, customers } = fixture();
  assert.deepEqual(list.dueFollowUps(rows).map((r) => r.name), ['Anna Prova', 'Carla Finta']);
  assert.deepEqual(list.countDueFollowUps(customers, TODAY), { due: 2, late: 1 });
  assert.equal(list.followUpLabel('2026-12-12'), '12 dic 2026');
  assert.equal(list.addDaysToDay('2026-12-31', 1), '2027-01-01');
  assert.equal(list.addDaysToDay('2027-03-27', 7), '2027-04-03', 'il cambio dell\'ora non sposta il giorno');
});

test('quattro ordinamenti', () => {
  const { rows } = fixture();
  const names = (ord: import('../lib/crmClientList').ClientSort) => list.sortClientRows(rows, ord).map((r) => r.name);
  assert.deepEqual(names('nome'), ['Anna Prova', 'Bruno Esempio', 'Carla Finta', 'Dario Test', 'Elsa Demo']);
  assert.deepEqual(names('spesa').slice(0, 2), ['Carla Finta', 'Bruno Esempio']);
  assert.deepEqual(names('ricontatto').slice(0, 3), ['Anna Prova', 'Carla Finta', 'Dario Test']);
  const byContact = list.sortClientRows(rows, 'contatto');
  for (let i = 1; i < byContact.length; i += 1) {
    assert.ok((byContact[i - 1].lastContactAt || '') >= (byContact[i].lastContactAt || ''), 'ultimo contatto dal più recente');
  }
  assert.equal(byContact[0].name, 'Bruno Esempio');
});

test('paginazione a 50 per pagina', () => {
  const { rows } = fixture();
  const many = Array.from({ length: 120 }, (_, i) => ({ ...rows[0], id: `riga-${i}` }));
  const last = params.paginateRows(many, 3);
  assert.equal(last.pageCount, 3);
  assert.equal(last.rows.length, 20);
  assert.equal(last.from, 101);
  assert.equal(params.paginateRows(many, 99).page, 3);
});

test('parseClientParams: valori non validi tornano ai predefiniti', () => {
  const bad = list.parseClientParams({ fase: 'boh', ord: 'zzz', p: '-3', vip: 'oro', lingua: '1', acquisti: '0', ricontatto: 'si', bloccati: ['1', '1'], q: ['a', 'b'] });
  assert.deepEqual(bad.filters, { ...NO_FILTERS });
  assert.equal(bad.ord, 'contatto');
  assert.equal(bad.page, 1);
  const good = list.parseClientParams({ fase: 'perso', ord: 'spesa', p: '2', vip: 'vvip', lingua: 'Italiano', etichetta: ' Capodanno ', acquisti: '1', ricontatto: '1', bloccati: '1', q: '  rossi ' });
  assert.deepEqual(good.filters, { q: 'rossi', fase: 'perso', lingua: 'it', vip: 'vvip', etichetta: 'Capodanno', acquisti: true, ricontatto: true, bloccati: true });
  assert.equal(good.ord, 'spesa');
  assert.equal(good.page, 2);
  assert.equal(list.hasActiveClientFilters(NO_FILTERS), false);
  assert.equal(list.hasActiveClientFilters(good.filters), true);
});

test('clientiHref conserva i filtri, toglie esito e nuovo, applica le modifiche', () => {
  const current = new URLSearchParams({ q: 'rossi', fase: 'perso', esito: 'Fatto', nuovo: '1', p: '3' });
  assert.equal(list.clientiHref('/it/crm', current), '/it/crm/clienti?q=rossi&fase=perso&p=3');
  assert.equal(list.clientiHref('/it/crm', current, { p: null }), '/it/crm/clienti?q=rossi&fase=perso');
  assert.equal(list.clientiHref('/crm', current, { p: '4', ord: 'nome' }), '/crm/clienti?q=rossi&fase=perso&p=4&ord=nome');
  assert.equal(list.clientiHref('/it/crm', new URLSearchParams()), '/it/crm/clienti');
  assert.equal(current.get('esito'), 'Fatto', 'i parametri di partenza non cambiano');
});

test('ritorni: safeCrmBackHref e isCrmListHref accettano anche l\'elenco Clienti, nient\'altro', () => {
  for (const ok of ['/it/crm', '/it/crm?vista=paid', '/it/crm/clienti', '/it/crm/clienti?q=rossi&p=2']) {
    assert.equal(params.safeCrmBackHref(ok, '/it/crm'), ok, ok);
    assert.equal(params.isCrmListHref(ok, '/it/crm'), true, ok);
  }
  assert.equal(params.safeCrmBackHref('  /it/crm/clienti  ', '/it/crm'), '/it/crm/clienti');
  assert.equal(params.safeCrmBackHref('/crm/clienti?ord=nome', '/crm'), '/crm/clienti?ord=nome');
  for (const bad of [
    '/it/crmx',
    '/it/crm/clientix',
    '/it/crm/clienti/../customer',
    '/it/crm/customer/c_1',
    '//evil.example',
    '/it/crm?x=//evil.example',
    '/it/crm/clienti?x=//evil.example',
    '/it/crm\\clienti',
    'https://evil.example/it/crm',
    '/it/crm/clienti?a=\u0007',
    `/it/crm?${'a'.repeat(2001)}`,
    '',
  ]) {
    assert.equal(params.safeCrmBackHref(bad, '/it/crm'), null, bad);
  }
  assert.equal(params.safeCrmBackHref(42, '/it/crm'), null);
  assert.equal(params.safeCrmBackHref('/it/crm', '//it/crm'), null);
  assert.equal(params.isCrmListHref(' /it/crm', '/it/crm'), false, 'il predicato non toglie gli spazi');
  assert.equal(params.isCrmClientiHref('/it/crm/clienti?p=2', '/it/crm'), true);
  assert.equal(params.isCrmClientiHref('/it/crm?vista=contacts', '/it/crm'), false);
});

// ---------- Azioni ----------

function reset(): void {
  store.clearMemoryStoreForTests();
  store.clearOrderCacheForTests();
  consent.resetContactBlocksCacheForTests();
  c360.resetCustomerIndexSweepForTests();
}

async function seedProfile(who: { name: string; email: string; phone: string }, over: (p: CrmCustomerProfile) => void = () => undefined) {
  const id = idOf(who);
  await c360.updateCustomerProfile(id, (p) => {
    p.fullName = who.name;
    p.emails = [who.email];
    p.phones = [who.phone];
    p.leadStage = 'in_contatto';
    p.leadStageManual = true;
    p.leadStageUpdatedAt = '2026-12-01T10:00:00.000Z';
    p.tags = ['VIP', 'Capodanno'];
    over(p);
  });
  return id;
}

async function indexEntry(id: string) {
  return (await c360.listCustomerIndex()).find((e) => e.id === id);
}

test('setFollowUpAction: data e motivo, attività «promemoria», fase e tag intatti; ritorno alla scheda', async () => {
  reset();
  const id = await seedProfile(ANNA);
  const url = await run(clientActions.setFollowUpAction, {
    customerId: id, locale: 'it', followUpAt: '2026-12-12', followUpReason: 'Chiedere la conferma', ritorno: 'scheda',
    back: '/it/crm/clienti?q=anna', lingua: 'en',
  });
  assert.equal(url.pathname, `/it/crm/customer/${id}`);
  assert.equal(url.hash, '#riepilogo');
  assert.equal(url.searchParams.get('back'), '/it/crm/clienti?q=anna');
  assert.equal(url.searchParams.get('lingua'), 'en');
  assert.match(url.searchParams.get('esito') || '', /12 dic 2026/);
  const p = await c360.readCustomerProfile(id);
  assert.equal(p?.followUpAt, '2026-12-12');
  assert.equal(p?.followUpReason, 'Chiedere la conferma');
  assert.equal(p?.leadStage, 'in_contatto');
  assert.equal(p?.leadStageManual, true);
  assert.deepEqual(p?.tags, ['VIP', 'Capodanno']);
  assert.equal(p?.activity[0].kind, 'promemoria');
  assert.equal(p?.activity[0].text, 'Ricontattare il 12 dic 2026 · Chiedere la conferma');
  const entry = await indexEntry(id);
  assert.equal(entry?.followUpAt, '2026-12-12');
  assert.equal(entry?.followUpReason, 'Chiedere la conferma');
  assert.ok(entry?.lastActivityAt, 'l\'attività aggiorna l\'ultimo fatto dell\'indice');

  // Il diario mostra il promemoria da solo, senza altro codice.
  const events = diary.buildDiaryEvents({
    orders: [], carts: [], customers: c360.buildCustomer360List([], [], await c360.listCustomerIndex()), profiles: [p as CrmCustomerProfile],
    recoveryState: null, contactBlocks: null, sinceIso: '',
  });
  assert.ok(events.some((e) => e.kind === 'promemoria' && e.text.includes('12 dic 2026')));
});

test('setFollowUpAction: data non valida non scrive nulla', async () => {
  reset();
  const id = await seedProfile(BRUNO);
  const before = await c360.readCustomerProfile(id);
  const url = await run(clientActions.setFollowUpAction, { customerId: id, locale: 'it', followUpAt: 'quando capita', ritorno: 'scheda' });
  assert.match(url.searchParams.get('esito') || '', /non salvato/);
  const after = await c360.readCustomerProfile(id);
  assert.deepEqual(after, before);
  await assert.rejects(() => run(clientActions.setFollowUpAction, { customerId: '../x', locale: 'it', followUpAt: '2026-12-12' }), /Cliente non valido/);
});

test('rinvio a domani e di 7 giorni da oggi a Roma, motivo conservato; ritorno all\'elenco', async () => {
  reset();
  const id = await seedProfile(CARLA, (p) => {
    p.followUpAt = '2026-11-30';
    p.followUpReason = 'Tavolo per sabato';
  });
  const today = dates.todayInRome();
  const url = await run(clientActions.setFollowUpAction, {
    customerId: id, locale: 'it', rinvia: '1', ritorno: 'elenco', back: '/it/crm/clienti?ricontatto=1&ord=ricontatto', followUpReason: 'Tavolo per sabato',
  });
  assert.equal(url.pathname, '/it/crm/clienti');
  assert.equal(url.searchParams.get('ricontatto'), '1');
  assert.equal(url.searchParams.get('ord'), 'ricontatto');
  assert.equal(url.hash, '#da-ricontattare');
  let p = await c360.readCustomerProfile(id);
  assert.equal(p?.followUpAt, list.addDaysToDay(today, 1));
  assert.equal(p?.followUpReason, 'Tavolo per sabato');
  assert.match(p?.activity[0].text || '', /^Promemoria rimandato al .* · Tavolo per sabato$/);

  await run(clientActions.setFollowUpAction, { customerId: id, locale: 'it', rinvia: '7', ritorno: 'elenco' });
  p = await c360.readCustomerProfile(id);
  assert.equal(p?.followUpAt, list.addDaysToDay(today, 7));
  assert.equal(p?.followUpReason, 'Tavolo per sabato');
  assert.equal(p?.leadStage, 'in_contatto');
  assert.deepEqual(p?.tags, ['VIP', 'Capodanno']);
  assert.equal((await indexEntry(id))?.followUpAt, list.addDaysToDay(today, 7));

  // Un ritorno che non è l'elenco Clienti (qui il diario) diventa l'elenco intero: il diario non riceve ?esito=.
  const toDiary = await run(clientActions.setFollowUpAction, { customerId: id, locale: 'it', rinvia: '1', ritorno: 'elenco', back: '/it/crm' });
  assert.equal(toDiary.pathname, '/it/crm/clienti');
  const outside = await run(clientActions.setFollowUpAction, { customerId: id, locale: 'it', rinvia: '1', ritorno: 'elenco', back: 'https://evil.example/it/crm/clienti' });
  assert.equal(outside.origin, 'https://crm.test');
  assert.equal(outside.pathname, '/it/crm/clienti');
});

test('completeFollowUpAction: azzera data e motivo su tutte le schede unite, una sola attività «Promemoria fatto»', async () => {
  reset();
  // Due profili della stessa persona (stessa email): il più vecchio è la scheda principale.
  const shared = { name: 'Fabio Prova', email: 'fabio.prova@example.com', phone: '393330000106' };
  const mainId = await seedProfile(shared, (p) => {
    p.createdAt = '2026-11-01T10:00:00.000Z';
  });
  const otherId = identity.customerIdForIdentity('', '393330000107', 'y');
  await c360.updateCustomerProfile(otherId, (p) => {
    p.createdAt = '2026-11-15T10:00:00.000Z';
    p.emails = [shared.email];
    p.phones = ['393330000107'];
    p.followUpAt = '2026-12-01';
    p.followUpReason = 'Richiamare';
  });
  const before = (await c360.listCustomerIndex()).filter((e) => e.id === mainId || e.id === otherId);
  assert.equal(c360.mergeCustomerIndexEntries(before.sort((a, b) => (a.id === mainId ? -1 : b.id === mainId ? 1 : 0)))?.followUpAt, '2026-12-01');

  const url = await run(clientActions.completeFollowUpAction, { customerId: mainId, locale: 'it', ritorno: 'scheda' });
  assert.equal(url.searchParams.get('esito'), 'Promemoria segnato come fatto');
  const other = await c360.readCustomerProfile(otherId);
  assert.equal(other?.followUpAt, null);
  assert.equal(other?.followUpReason, '');
  assert.equal(other?.activity[0].text, 'Promemoria fatto · Richiamare');
  const main = await c360.readCustomerProfile(mainId);
  assert.equal(main?.activity.some((a) => a.kind === 'promemoria'), false, 'una sola riga, sul profilo che aveva il promemoria');
  assert.equal(main?.leadStage, 'in_contatto');
  assert.deepEqual(main?.tags, ['VIP', 'Capodanno']);
  assert.equal((await indexEntry(otherId))?.followUpAt, null);

  const again = await run(clientActions.completeFollowUpAction, { customerId: mainId, locale: 'it', ritorno: 'scheda' });
  assert.equal(again.searchParams.get('esito'), 'Nessun promemoria da chiudere su questa scheda');
});

test('createClientAction: con recapito apre la scheda col ritorno all\'elenco; senza recapito torna al modulo', async () => {
  reset();
  const ok = await run(clientActions.createClientAction, {
    locale: 'it', fullName: 'Gina Nuova', email: 'Gina.Nuova@Example.com', phone: '', leadStage: 'preventivo_inviato', request: 'Tavolo per 6',
    back: '/it/crm/clienti?q=gina',
  });
  const id = ok.pathname.split('/').pop() || '';
  assert.ok(identity.isCustomerId(id));
  assert.equal(ok.pathname, `/it/crm/customer/${id}`);
  assert.equal(ok.searchParams.get('back'), '/it/crm/clienti?q=gina');
  const p = await c360.readCustomerProfile(id);
  assert.equal(p?.fullName, 'Gina Nuova');
  assert.deepEqual(p?.emails, ['gina.nuova@example.com']);
  assert.equal(p?.leadStage, 'preventivo_inviato');
  assert.equal(p?.source, 'manuale');
  assert.equal(p?.notes[0].text, 'Tavolo per 6');

  const onlyPhone = await run(clientActions.createClientAction, { locale: 'en', fullName: 'Ugo Nuovo', phone: '+39 333 000 0199' });
  assert.match(onlyPhone.pathname, /^\/crm\/customer\//);
  assert.equal(onlyPhone.searchParams.get('back'), '/crm/clienti');

  const countBefore = (await c360.listCustomerIndex()).length;
  const missing = await run(clientActions.createClientAction, { locale: 'it', fullName: 'Senza Recapiti', email: '', phone: '' });
  assert.equal(missing.pathname, '/it/crm/clienti');
  assert.equal(missing.searchParams.get('nuovo'), '1');
  assert.equal(missing.hash, '#nuovo');
  assert.match(missing.searchParams.get('esito') || '', /servono il nome/);
  assert.equal((await c360.listCustomerIndex()).length, countBefore, 'nessun profilo creato');
});

test('removableContacts: solo recapiti salvati sul profilo, assenti da ordini e carrelli, mai l\'ultimo', () => {
  const extra = 'altra.email@example.com';
  const customer = {
    emails: [BRUNO.email, extra],
    phones: [BRUNO.phone, '393330000188'],
    orders: [order('NLM-SP-R1', BRUNO)],
    carts: [cart('cart-r1', { ...BRUNO, email: '', phone: '393330000188' })],
  };
  const rows = list.removableContacts(customer, [{ id: idOf(BRUNO), emails: [BRUNO.email, extra], phones: [BRUNO.phone, '393330000188'] }]);
  const byValue = Object.fromEntries(rows.map((r) => [r.value, r]));
  assert.equal(byValue[extra].removable, true);
  assert.equal(byValue[BRUNO.email].removable, false);
  assert.match(byValue[BRUNO.email].reason, /ordine/);
  assert.equal(byValue['393330000188'].removable, false, 'nel carrello tornerebbe subito');

  const single = list.removableContacts({ emails: [extra], phones: [], orders: [], carts: [] }, [{ id: 'p', emails: [extra], phones: [] }]);
  assert.equal(single[0].removable, false);
  assert.match(single[0].reason, /unico recapito/);

  const linked = list.removableContacts(
    { emails: [extra, ANNA.email], phones: [], orders: [], carts: [] },
    [
      { id: 'p1', emails: [extra, ANNA.email], phones: [] },
      { id: 'p2', emails: [extra], phones: [] },
    ],
  );
  assert.equal(linked.find((r) => r.value === extra)?.removable, false, 'resterebbe una scheda unita senza recapiti');
  assert.equal(linked.find((r) => r.value === ANNA.email)?.removable, true);
});

test('removeContactAction: toglie un recapito salvato a mano, rifiuta quello di un ordine', async () => {
  reset();
  await store.saveOrder(order('NLM-SP-RM1', DARIO, { status: 'paid', paidAt: '2026-12-02T20:00:00.000Z' }));
  const id = await seedProfile(DARIO, (p) => {
    p.emails = [DARIO.email, 'refuso.dario@example.com'];
  });
  const removed = await run(clientActions.removeContactAction, {
    confirmDelete: '1', customerId: id, locale: 'it', kind: 'email', value: 'Refuso.Dario@example.com', back: '/it/crm/clienti',
  });
  assert.equal(removed.hash, '#anagrafica');
  assert.equal(removed.searchParams.get('back'), '/it/crm/clienti');
  assert.match(removed.searchParams.get('esito') || '', /tolto dalla scheda/);
  const p = await c360.readCustomerProfile(id);
  assert.deepEqual(p?.emails, [DARIO.email]);
  assert.equal(p?.activity[0].kind, 'anagrafica');
  assert.deepEqual((await indexEntry(id))?.emails, [DARIO.email]);

  const refused = await run(clientActions.removeContactAction, { customerId: id, locale: 'it', confirmDelete: '1', kind: 'email', value: DARIO.email });
  assert.match(refused.searchParams.get('esito') || '', /non tolto: compare in un ordine/);
  assert.deepEqual((await c360.readCustomerProfile(id))?.emails, [DARIO.email]);

  const unknown = await run(clientActions.removeContactAction, { customerId: id, locale: 'it', confirmDelete: '1', kind: 'phone', value: '+39 333 000 0999' });
  assert.match(unknown.searchParams.get('esito') || '', /non trovato/);
});

test('removeContactAction: l\'unico recapito non si toglie', async () => {
  reset();
  const id = await seedProfile(ELSA, (p) => {
    p.phones = [];
  });
  const url = await run(clientActions.removeContactAction, { customerId: id, locale: 'it', confirmDelete: '1', kind: 'email', value: ELSA.email });
  assert.match(url.searchParams.get('esito') || '', /unico recapito/);
  assert.deepEqual((await c360.readCustomerProfile(id))?.emails, [ELSA.email]);
});

// ---------- Storico della scheda ----------

/** Tipi del diario che rappresentano ogni voce della cronologia di prima; null = doppione dichiarato (§2). */
function diaryKindsFor(entry: TimelineEntry, fromActivity: boolean): DiaryKind[] | null {
  if (fromActivity) {
    if (['pagamento', 'prenotazione', 'rifiuto_location', 'documento'].includes(entry.kind)) return null;
    if (entry.kind === 'lead') return entry.text === 'Lead inserito a mano dal CRM' ? null : ['fase'];
    if (entry.kind === 'stato' || entry.kind === 'modalita') return ['lavorazione'];
    if (entry.kind === 'consensi') return /nessun blocco\s*$/i.test(entry.text) ? ['blocco'] : null;
    if (entry.kind === 'promemoria') return ['promemoria'];
    return ['scheda'];
  }
  const map: Record<string, DiaryKind[]> = {
    lead: ['lead_nuovo'],
    link: ['link_inviato'],
    carrello: ['carrello'],
    ordine: ['ordine_sito', 'link_inviato'],
    pagamento: ['pagamento', 'bonifico'],
    fallito: ['pagamento_fallito'],
    scaduto: ['link_scaduto'],
    biglietto: ['lavorazione'],
    prenotazione: ['lavorazione'],
    rifiuto_location: ['lavorazione'],
    documento: ['documento'],
    rimborso: ['rimborso'],
    nota: ['nota'],
    invio: ['messaggio'],
  };
  if (entry.kind === 'invio' && /\(recovery_/.test(entry.text)) return null;
  const kinds = map[entry.kind];
  assert.ok(kinds, `tipo della cronologia senza corrispondenza: ${entry.kind}`);
  return kinds;
}

test('Storico: ogni voce della cronologia di prima ha il suo fatto nel diario della scheda (tolti i doppioni dichiarati)', () => {
  const who = { name: 'Ivo Storico', email: 'ivo.storico@example.com', phone: '393330000110' };
  const doc = { id: 'doc_1', orderId: 'NLM-SP-S2', customerId: idOf(who), filename: 'biglietti.pdf', contentType: 'application/pdf' as const, sizeBytes: 1000, blobPathname: 'x', uploadedAt: '2026-12-03T09:00:00.000Z' };
  const orders = [
    order('NLM-SP-S1', who, {
      status: 'expired', salesSource: 'stripe_payment_link', createdAt: '2026-11-20T10:00:00.000Z',
      stripe: { linkCreatedAt: '2026-11-20T10:05:00.000Z', expiresAt: '2026-11-21T10:05:00.000Z', paymentLinkId: 'plink_1' },
      paymentFailures: [{ at: '2026-11-20T11:00:00.000Z', message: 'Carta rifiutata', source: 'webhook' }],
    }),
    order('NLM-SP-S2', who, {
      status: 'paid', paidAt: '2026-12-02T20:00:00.000Z', createdAt: '2026-12-02T19:50:00.000Z', documents: [doc],
      stripe: { refundedAt: '2026-12-04T10:00:00.000Z', refundedCents: 10000 },
      fulfillment: { status: 'inviato_cliente', purchasedAt: '2026-12-03', confirmedDoneAt: '2026-12-03T15:00:00.000Z', rejectedByVenueAt: '2026-12-03T16:00:00.000Z', updatedAt: '2026-12-03T16:00:00.000Z' },
    }),
  ];
  const carts = [cart('cart-s1', who)];
  const profile = profileOf(who, {
    source: 'whatsapp',
    conciergeLead: {
      firstContactAt: '2026-11-18T09:00:00.000Z',
      lastContactAt: '2026-12-05T09:00:00.000Z',
      stripeLinks: [{ id: 'plink_senza_ordine', createdAt: '2026-11-19T09:00:00.000Z', product: 'Tavolo', amountCents: 50000 }],
    },
    notes: [{ id: 'n1', at: '2026-12-04T12:00:00.000Z', text: 'Vuole il tavolo vicino al palco' }],
    communications: [
      { id: 'm1', at: '2026-12-03T10:00:00.000Z', channel: 'email', template: 'biglietti', to: who.email, text: 'Ecco i biglietti', documentIds: [], outcome: 'sent' },
      { id: 'm2', at: '2026-11-22T10:00:00.000Z', channel: 'email', template: 'recovery_step_1', to: who.email, text: 'Sollecito', documentIds: [], outcome: 'sent' },
    ],
    activity: [
      { at: '2026-12-05T10:00:00.000Z', kind: 'lead', text: 'Lavorazione lead: in contatto' },
      { at: '2026-12-05T10:01:00.000Z', kind: 'lead', text: 'Lead inserito a mano dal CRM' },
      { at: '2026-12-05T10:02:00.000Z', kind: 'stato', text: 'Stato biglietto: "da acquistare"', orderId: 'NLM-SP-S2' },
      { at: '2026-12-05T10:03:00.000Z', kind: 'modalita', text: 'Ordine impostato come sola prenotazione', orderId: 'NLM-SP-S2' },
      { at: '2026-12-05T10:04:00.000Z', kind: 'consensi', text: 'Contatti consentiti aggiornati: nessun blocco' },
      { at: '2026-12-05T10:05:00.000Z', kind: 'consensi', text: 'Contatti consentiti aggiornati: mai contattare' },
      { at: '2026-12-05T10:06:00.000Z', kind: 'promemoria', text: 'Ricontattare il 12 dic 2026' },
      { at: '2026-12-05T10:07:00.000Z', kind: 'anagrafica', text: 'Anagrafica modificata dallo staff' },
      { at: '2026-12-05T10:08:00.000Z', kind: 'nota_eliminata', text: 'Nota eliminata dallo staff' },
      { at: '2026-12-05T10:09:00.000Z', kind: 'pagamento', text: 'Pagamento registrato', orderId: 'NLM-SP-S2' },
      { at: '2026-12-05T10:10:00.000Z', kind: 'tipo_nuovo', text: 'Fatto di un tipo nuovo' },
    ],
  });
  const customers = c360.buildCustomer360List(orders, carts, [c360.profileIndexEntry(profile)], NOW);
  const customer = customers.find((c) => c.id === profile.id) as Customer360;
  assert.ok(customer, 'un solo cliente con ordini, carrello e profilo');
  assert.equal(customer.orders.length, 2);

  const timeline = c360.buildCustomerTimeline(customer, profile);
  const events = diary.buildDiaryEvents({
    orders: customer.orders, carts: customer.carts, customers: [customer], profiles: [profile],
    recoveryState: null, contactBlocks: null, sinceIso: '', onlyCustomerId: customer.id, includeCardEvents: true,
  });
  assert.ok(timeline.length >= 20);
  let checked = 0;
  for (const entry of timeline) {
    const fromActivity = profile.activity.some((a) => a.at === entry.at && a.text === entry.text && a.kind === entry.kind);
    const kinds = diaryKindsFor(entry, fromActivity);
    if (!kinds) continue;
    // «Nuovo lead» ha una sola fonte: la data della voce d'indice, non il primo contatto.
    const sameDay = entry.kind === 'lead' && !fromActivity ? () => true : (at: string) => diary.diaryDayKey(at) === diary.diaryDayKey(entry.at);
    assert.ok(
      events.some((e) => kinds.includes(e.kind) && sameDay(e.at)),
      `manca nel diario: ${entry.kind} «${entry.text}» (${entry.at})`,
    );
    checked += 1;
  }
  assert.ok(checked >= 18, `voci controllate: ${checked}`);
  assert.ok(events.every((e) => e.customerId === customer.id));
  assert.ok(events.some((e) => e.kind === 'scheda'), 'i fatti «Scheda» compaiono nello Storico');
  for (let i = 1; i < events.length; i += 1) assert.ok(events[i - 1].at >= events[i].at, 'dal più recente');
});

// ---------- Testi ----------

test('pagine e azioni nuove: nessun link tel:', () => {
  const root = path.join(__dirname, '..');
  for (const file of [
    'app/(crm)/[locale]/crm/clienti/page.tsx',
    'app/(crm)/[locale]/crm/clienti/actions.ts',
    'app/(crm)/[locale]/crm/customer/[id]/page.tsx',
    'lib/crmClientList.ts',
    'components/crm/CrmDiaryHome.tsx',
  ]) {
    const source = fs.readFileSync(path.join(root, file), 'utf8');
    assert.equal(/tel:/i.test(source), false, file);
  }
});

test('un recapito che tiene unite due schede o il numero della chat del Concierge non si toglie', () => {
  const shared = '393330000177';
  const rows = list.removableContacts(
    { emails: ['uno@example.com', 'due@example.com'], phones: [shared], orders: [], carts: [] },
    [
      { id: 'pa', emails: ['uno@example.com'], phones: [shared] },
      { id: 'pb', emails: ['due@example.com'], phones: [shared] },
    ],
  );
  const phone = rows.find((r) => r.value === shared)!;
  assert.equal(phone.removable, false);
  assert.match(phone.reason, /più schede/);

  const lead = list.removableContacts(
    { emails: ['tre@example.com'], phones: ['393330000178'], orders: [], carts: [] },
    [{ id: 'pc', emails: ['tre@example.com'], phones: ['393330000178'], fromConcierge: true }],
  );
  const leadPhone = lead.find((r) => r.value === '393330000178')!;
  assert.equal(leadPhone.removable, false);
  assert.match(leadPhone.reason, /Concierge/);
  assert.equal(lead.find((r) => r.value === 'tre@example.com')!.removable, true);
});

test('removeContactAction senza la conferma non toglie nulla', async () => {
  const src = fs.readFileSync(path.join(process.cwd(), 'app/(crm)/[locale]/crm/clienti/actions.ts'), 'utf8');
  assert.match(src, /confirmDelete'\) !== '1'\) finish\(form, id, 'Recapito non tolto: serve la conferma\.'/);
});
