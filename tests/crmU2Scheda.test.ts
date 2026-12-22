// Fase U2 (6 dic 2026): azioni della scheda 360. Bonifico con nonce e conferma, invii verso un «mai
// contattare», contatti consentiti, recapiti in comune, arrivo all'evento, ospiti e preferenze,
// conferme di eliminazione, caricamento documenti e ritorno con `back` e lingua conservati.
// Cookie, revalidatePath e redirect di Next sono finti; archivio in memoria, nessun servizio esterno.
import assert from 'node:assert/strict';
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
type BankState = import('../app/(crm)/[locale]/crm/customer/actions').BankTransferFormState;
const customerActions = require('../app/(crm)/[locale]/crm/customer/actions') as Record<string, Action> & {
  recordBankTransferFormAction: (prev: BankState, form: FormData) => Promise<BankState>;
};
const extraActions = require('../app/(crm)/[locale]/crm/customer/profile-extra-actions') as Record<string, Action>;
const listActions = require('../app/(crm)/[locale]/crm/actions') as Record<string, Action>;
const uploadRoute = require('../app/api/crm/documents/upload/route') as { POST: (r: Request) => Promise<Response> };
const sections = require('../app/(crm)/[locale]/crm/customer/[id]/CustomerContactSections') as typeof import('../app/(crm)/[locale]/crm/customer/[id]/CustomerContactSections');
const recovery = require('../lib/crmAbandonedRecovery') as typeof import('../lib/crmAbandonedRecovery');
const consent = require('../lib/crmConsent') as typeof import('../lib/crmConsent');
const c360 = require('../lib/crmCustomer360') as typeof import('../lib/crmCustomer360');
const ops = require('../lib/crmOperations') as typeof import('../lib/crmOperations');
const extra = require('../lib/crmProfileExtra') as typeof import('../lib/crmProfileExtra');
const store = require('../lib/single-pass/store') as typeof import('../lib/single-pass/store');
type SinglePassOrder = import('../lib/single-pass/types').SinglePassOrder;

function form(fields: Record<string, string>): FormData {
  const fd = new FormData();
  for (const [key, value] of Object.entries(fields)) fd.set(key, value);
  return fd;
}

async function run(action: Action, fields: Record<string, string>): Promise<URL | null> {
  try {
    await action(form(fields));
    return null;
  } catch (error) {
    if (error instanceof RedirectSignal) return new URL(error.url, 'https://crm.test');
    throw error;
  }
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
    customer: { fullName: 'Marta Neri', email: 'marta.neri@gmail.com', whatsapp: '+393405550011', age: 31, spokenLanguages: ['Italiano'] },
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

function reset(): void {
  store.clearMemoryStoreForTests();
  store.clearOrderCacheForTests();
  consent.resetContactBlocksCacheForTests();
}

async function customerOf(orderId: string) {
  const ws = await ops.loadCrmWorkspace();
  const found = ws.customers.find((c) => c.orders.some((o) => o.id === orderId));
  assert.ok(found, `scheda per ${orderId}`);
  return found;
}

test('bonifico dal modulo: avviso con conferma, poi registrazione; stesso nonce due volte = una sola riga', async () => {
  reset();
  await store.saveOrder(order('NLM-SP-U2BON1'));
  const c = await customerOf('NLM-SP-U2BON1');
  const fields = {
    customerId: c.id, locale: 'it', orderId: 'NLM-SP-U2BON1', kind: 'saldo', amount: '500,00',
    receivedAt: '2026-12-02', note: 'CRO 123', nonce: 'nonce-u2-uno', back: '/it/crm?vista=paid', lingua: 'en',
  };

  const state = await customerActions.recordBankTransferFormAction(null, form(fields));
  assert.equal(state?.needsConfirm, 'saldo_diverso_dal_residuo');
  assert.deepEqual(state?.values, { kind: 'saldo', amount: '500,00', receivedAt: '2026-12-02', note: 'CRO 123' });
  assert.equal((await store.getOrderById('NLM-SP-U2BON1'))?.status, 'awaiting_payment', 'senza conferma non registra');

  let url: URL | null = null;
  try {
    await customerActions.recordBankTransferFormAction(state, form({ ...fields, confirm: 'on' }));
  } catch (error) {
    if (!(error instanceof RedirectSignal)) throw error;
    url = new URL(error.url, 'https://crm.test');
  }
  assert.ok(url, 'con la conferma registra e torna alla scheda');
  assert.equal(url.pathname, `/it/crm/customer/${c.id}`);
  assert.equal(url.searchParams.get('back'), '/it/crm?vista=paid');
  assert.equal(url.searchParams.get('lingua'), 'en');
  assert.match(url.searchParams.get('esito') || '', /registrato/);
  assert.equal(url.hash, '#ordine-NLM-SP-U2BON1');

  const again = await run(customerActions.recordBankTransferAction, { ...fields, confirm: 'on' });
  assert.match(again?.searchParams.get('esito') || '', /già registrato/);
  const saved = await store.getOrderById('NLM-SP-U2BON1');
  assert.equal(saved?.status, 'paid');
  assert.equal(saved?.bankTransfer?.history?.length, 1, 'il doppio invio non crea una seconda riga');
  assert.equal(saved?.bankTransfer?.totalReceivedCents, 50000);
});

test('contatti consentiti: «mai contattare» finisce nel registro e gli invii chiedono la conferma', async () => {
  reset();
  await store.saveOrder(order('NLM-SP-U2BLK1', { status: 'paid', paidAt: '2026-12-01T11:00:00.000Z' }));
  const c = await customerOf('NLM-SP-U2BLK1');
  const base = { customerId: c.id, locale: 'pt-br', back: '/pt-br/crm?coda=pipeline' };

  const saved = await run(customerActions.saveContactBlockAction, { ...base, doNotContact: 'on', note: 'Lo ha chiesto al telefono' });
  assert.equal(saved?.pathname, `/pt-br/crm/customer/${c.id}`, 'lingua lunga accettata nel ritorno');
  assert.equal(saved?.searchParams.get('back'), '/pt-br/crm?coda=pipeline');
  assert.equal(saved?.hash, '#contatti-consentiti');
  assert.equal(await consent.readContactBlockLevel({ phone: '393405550011' }), 'doNotContact');
  assert.equal(await consent.readContactBlockLevel({ email: 'marta.neri@gmail.com' }), 'doNotContact');

  const view = await sections.loadContactBlockView(await customerOf('NLM-SP-U2BLK1'));
  assert.deepEqual(view, await ops.getCustomerContactBlock(c.id), 'la vista della scheda coincide con quella del server');
  assert.equal(view?.doNotContact, true);
  assert.equal(view?.note, 'Lo ha chiesto al telefono');

  const send = { ...base, orderId: 'NLM-SP-U2BLK1', template: 'libero', subject: 'Prova', body: 'Ciao', channel: 'whatsapp' };
  const refused = await run(customerActions.sendCommunicationAction, send);
  assert.match(refused?.searchParams.get('esito') || '', /mai contattare/);
  const confirmed = await run(customerActions.sendCommunicationAction, { ...send, confirmBlocked: 'on' });
  assert.match(confirmed?.searchParams.get('esito') || '', /in coda/, 'con la conferma il messaggio di servizio parte');

  // Fonte del bot sullo stesso numero: togliere il blocco dell'operatore non la tocca.
  await consent.addContactBlock({ phone: '393405550011', level: 'noReminders', source: 'bot:senza-solleciti' });
  await run(customerActions.saveContactBlockAction, { ...base, noEmail: 'on' });
  const after = await sections.loadContactBlockView(await customerOf('NLM-SP-U2BLK1'));
  assert.equal(after?.doNotContact, false);
  assert.equal(after?.noEmail, true);
  assert.equal(after?.noWhatsapp, false);
  assert.equal(after?.level, 'noReminders');
  const phone = after?.contacts.find((x) => x.kind === 'phone');
  assert.deepEqual(phone?.sources.map((s) => s.source), ['bot:senza-solleciti']);
});

test('recapiti in comune: la stessa email con due numeri si separa e si riunisce', async () => {
  reset();
  await store.saveOrder(order('NLM-SP-U2SHA1', { customer: { fullName: 'Anna Rossi', email: 'ufficio@studio-rossi.it', whatsapp: '+393406660001', age: 40, spokenLanguages: ['Italiano'] } }));
  await store.saveOrder(order('NLM-SP-U2SHA2', { createdAt: '2026-12-02T10:00:00.000Z', customer: { fullName: 'Bruno Verdi', email: 'ufficio@studio-rossi.it', whatsapp: '+393406660002', age: 45, spokenLanguages: ['Italiano'] } }));
  const merged = await customerOf('NLM-SP-U2SHA1');
  assert.equal(merged.orders.length, 2, "un'email in comune unisce le due persone");
  const shared = sections.sharedContactsOf(merged, new Set());
  assert.deepEqual(shared.map((s) => s.token), ['e:ufficio@studio-rossi.it']);
  assert.equal(shared[0].separated, false);
  assert.equal(shared[0].seenWith.length, 2);

  const stray = await run(customerActions.separateSharedContactAction, { customerId: merged.id, locale: 'it', token: 'e:altro@esempio.it', mode: 'separate' });
  assert.match(stray?.searchParams.get('esito') || '', /non trovato/);
  assert.equal((await c360.loadNoMergeTokens()).size, 0);

  const done = await run(customerActions.separateSharedContactAction, { customerId: merged.id, locale: 'it', token: 'e:ufficio@studio-rossi.it', mode: 'separate' });
  assert.ok(done);
  assert.ok((await c360.loadNoMergeTokens()).has('e:ufficio@studio-rossi.it'));
  const anna = await customerOf('NLM-SP-U2SHA1');
  const bruno = await customerOf('NLM-SP-U2SHA2');
  assert.notEqual(anna.id, bruno.id, 'dopo la separazione sono due schede');
  assert.ok([anna.id, bruno.id].some((id) => done.pathname === `/it/crm/customer/${id}`), 'il ritorno apre una scheda che esiste');
  assert.equal(sections.sharedContactsOf(anna, await c360.loadNoMergeTokens())[0]?.separated, true, 'sulla scheda resta «Annulla»');

  await run(customerActions.separateSharedContactAction, { customerId: anna.id, locale: 'it', token: 'e:ufficio@studio-rossi.it', mode: 'undo' });
  assert.equal((await c360.loadNoMergeTokens()).size, 0);
  assert.equal((await customerOf('NLM-SP-U2SHA1')).orders.length, 2, 'annullando tornano unite');
});

test('arrivo all\'evento, ospiti e preferenze', async () => {
  reset();
  await store.saveOrder(order('NLM-SP-U2ARR1', { status: 'paid', paidAt: '2026-12-01T11:00:00.000Z' }));
  const c = await customerOf('NLM-SP-U2ARR1');
  const base = { customerId: c.id, locale: 'en', orderId: 'NLM-SP-U2ARR1' };

  const arrived = await run(customerActions.setOrderArrivalAction, { ...base, arrival: 'arrived' });
  assert.equal(arrived?.pathname, `/crm/customer/${c.id}`, 'inglese senza prefisso');
  assert.equal((await store.getOrderById('NLM-SP-U2ARR1'))?.operational?.arrival?.status, 'arrived');
  await run(customerActions.setOrderArrivalAction, { ...base, arrival: 'no_show' });
  assert.equal((await store.getOrderById('NLM-SP-U2ARR1'))?.operational?.arrival?.status, 'no_show');
  await run(customerActions.setOrderArrivalAction, { ...base, arrival: '' });
  assert.equal((await store.getOrderById('NLM-SP-U2ARR1'))?.operational?.arrival ?? null, null);

  const prefs = await run(extraActions.saveCustomerPreferencesAction, {
    customerId: c.id, locale: 'zh-cn', lingua: 'fr', guests: 'Di solito in 4, con Anna', prefVenue: 'Just Me', prefTable: 'Vicino alla consolle',
    prefBottles: 'Belvedere', prefNotes: 'Niente gin',
  });
  assert.equal(prefs?.pathname, `/zh-cn/crm/customer/${c.id}`);
  assert.equal(prefs?.searchParams.get('lingua'), 'fr');
  const read = extra.profileExtra(await c360.readCustomerProfile(c.id));
  assert.equal(read.guests, 'Di solito in 4, con Anna');
  assert.deepEqual(read.preferences, { venue: 'Just Me', table: 'Vicino alla consolle', bottles: 'Belvedere', notes: 'Niente gin' });
});

test('nota e documento si eliminano solo con la conferma; il caricamento conserva back e lingua', async () => {
  reset();
  await store.saveOrder(order('NLM-SP-U2DOC1', { status: 'paid', paidAt: '2026-12-01T11:00:00.000Z' }));
  const c = await customerOf('NLM-SP-U2DOC1');
  const base = { customerId: c.id, locale: 'it' };

  await run(customerActions.addCustomerNoteAction, { ...base, note: 'Vuole il tavolo 12' });
  const noteId = (await c360.readCustomerProfile(c.id))?.notes[0]?.id || '';
  assert.ok(noteId);
  const kept = await run(customerActions.deleteCustomerNoteAction, { ...base, noteId });
  assert.match(kept?.searchParams.get('esito') || '', /serve la conferma/);
  assert.equal((await c360.readCustomerProfile(c.id))?.notes.length, 1);
  await run(customerActions.deleteCustomerNoteAction, { ...base, noteId, confirmDelete: '1' });
  assert.equal((await c360.readCustomerProfile(c.id))?.notes.length, 0);

  const upload = (files: File[], fields: Record<string, string>) => {
    const fd = form({ customerId: c.id, orderId: 'NLM-SP-U2DOC1', ...fields });
    for (const f of files) fd.append('files', f);
    return uploadRoute.POST(new Request('http://localhost:3000/api/crm/documents/upload', { method: 'POST', body: fd }));
  };
  const pdf = (name: string) => new File([Buffer.from('%PDF-1.4\n%prova\n')], name, { type: 'application/pdf' });
  const ok = await upload([pdf('biglietto.pdf')], { locale: 'en', back: '/crm?vista=paid', lingua: 'de' });
  assert.equal(ok.status, 303);
  const okUrl = new URL(ok.headers.get('location') || '');
  assert.equal(okUrl.pathname, `/crm/customer/${c.id}`, 'stesso schema di lingua delle azioni');
  assert.equal(okUrl.searchParams.get('upload'), 'ok:1');
  assert.equal(okUrl.searchParams.get('back'), '/crm?vista=paid');
  assert.equal(okUrl.searchParams.get('lingua'), 'de');
  assert.equal(okUrl.hash, '#ordine-NLM-SP-U2DOC1');

  const bad = await upload([pdf('due.pdf'), new File([Buffer.from('non è un documento')], 'nota.txt')], { locale: 'it', back: 'https://esempio.it/' });
  const badUrl = new URL(bad.headers.get('location') || '');
  assert.equal(badUrl.searchParams.get('upload'), 'err:1:1');
  assert.equal(badUrl.searchParams.get('back'), null, 'un ritorno fuori dal CRM viene scartato');

  const docs = (await store.getOrderById('NLM-SP-U2DOC1'))?.documents || [];
  assert.equal(docs.length, 2);
  const noConfirm = await run(customerActions.deleteDocumentAction, { ...base, docId: docs[0].id });
  assert.match(noConfirm?.searchParams.get('esito') || '', /serve la conferma/);
  assert.equal((await store.getOrderById('NLM-SP-U2DOC1'))?.documents?.length, 2);
  await run(customerActions.deleteDocumentAction, { ...base, docId: docs[0].id, confirmDelete: '1' });
  assert.equal((await store.getOrderById('NLM-SP-U2DOC1'))?.documents?.length, 1);
});

test('pausa del recupero durante un giro: l\'operatore riceve «recupero-non-salvato» e nulla cambia', async () => {
  reset();
  await store.saveOrder(order('NLM-SP-U2REC1'));
  const key = recovery.targetKeyForOrder('NLM-SP-U2REC1');
  const token = await recovery.acquireRecoveryLock(new Date());
  assert.ok(token);
  const paused = await run(listActions.toggleRecoveryFlowPauseAction, { targetKey: key, paused: '1', locale: 'it', back: '/it/crm?vista=abandoned' });
  assert.equal(paused?.searchParams.get('esito'), 'recupero-non-salvato');
  assert.equal(paused?.searchParams.get('vista'), 'abandoned');
  const marked = await run(listActions.markCheckoutUnrecoverableAction, { targetKey: key, mark: '1', locale: 'it' });
  assert.equal(marked?.searchParams.get('esito'), 'recupero-non-salvato');
  assert.equal((await recovery.readAbandonedRecoveryState()).records[key]?.paused ?? false, false);
  await recovery.releaseRecoveryLock(token as string);
  const ok = await run(listActions.toggleRecoveryFlowPauseAction, { targetKey: key, paused: '1', locale: 'it' });
  assert.equal(ok?.searchParams.get('esito'), 'recupero-in-pausa');
  assert.equal((await recovery.readAbandonedRecoveryState()).records[key]?.paused, true);
});
