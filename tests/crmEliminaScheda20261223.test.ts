// «Elimina scheda» (23 dic 2026): si elimina solo una scheda senza ordini né carrelli, scrivendo ELIMINA.
// Redirect, revalidatePath, cookie e sessione sono finti; archivio in memoria. Dati tutti finti.
import assert from 'node:assert/strict';
import test from 'node:test';

delete process.env.BLOB_READ_WRITE_TOKEN;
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

let sessionOk = true;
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
  requireCrmActionSession: async () => {
    if (!sessionOk) throw new Error('UNAUTHORIZED');
    return { sub: 'test' };
  },
});

const realOps = require('../lib/crmOperations') as typeof import('../lib/crmOperations');
let unreadOrders = 0;
let foundInstead: string | null = null;
stubModule('../lib/crmOperations', {
  ...realOps,
  loadCustomer360: async (id: string) => {
    const res = await realOps.loadCustomer360(foundInstead || id);
    return { ...res, workspace: { ...res.workspace, unreadOrders } };
  },
});

const { deleteCustomerCardAction } = require('../app/(crm)/[locale]/crm/clienti/actions') as {
  deleteCustomerCardAction: (form: FormData) => Promise<void>;
};
const c360 = require('../lib/crmCustomer360') as typeof import('../lib/crmCustomer360');
const identity = require('../lib/crmIdentity') as typeof import('../lib/crmIdentity');
const list = require('../lib/crmClientList') as typeof import('../lib/crmClientList');
const store = require('../lib/single-pass/store') as typeof import('../lib/single-pass/store');
type SinglePassOrder = import('../lib/single-pass/types').SinglePassOrder;

async function run(fields: Record<string, string>): Promise<URL> {
  const fd = new FormData();
  for (const [key, value] of Object.entries({ locale: 'it', ...fields })) fd.set(key, value);
  try {
    await deleteCustomerCardAction(fd);
  } catch (error) {
    if (error instanceof RedirectSignal) return new URL(error.url, 'https://crm.test');
    throw error;
  }
  throw new Error('nessun redirect');
}

async function seed(name: string, phone: string, emails: string[] = []): Promise<string> {
  const id = identity.customerIdForIdentity(emails[0], phone, 'x');
  await c360.updateCustomerProfile(id, (p) => {
    p.fullName = name;
    p.phones = [phone];
    p.emails = emails;
    p.source = 'whatsapp';
    p.conciergeLead = { firstContactAt: '2026-12-18T15:00:00.000Z', request: 'Tavolo per 10' };
  });
  return id;
}

const inIndex = async (id: string) => (await c360.listCustomerIndex()).some((c) => c.id === id);
const esito = (url: URL) => url.searchParams.get('esito') || '';

test('elimina la scheda scelta e lascia intatte le altre', async () => {
  store.clearMemoryStoreForTests();
  const target = await seed('Anna Prova', '393330000201');
  const other = await seed('Bruno Esempio', '393330000202');
  const url = await run({ customerId: target, confirmDelete: 'ELIMINA', back: '/it/crm/clienti?q=anna' });
  assert.equal(url.pathname, '/it/crm/clienti');
  assert.equal(url.searchParams.get('q'), 'anna');
  assert.equal(esito(url), 'Scheda eliminata');
  assert.equal(await c360.readCustomerProfile(target), null);
  assert.equal(await inIndex(target), false);
  assert.equal((await c360.readCustomerProfile(other))?.fullName, 'Bruno Esempio');
  assert.equal(await inIndex(other), true);
});

test('senza la parola ELIMINA non cancella nulla', async () => {
  store.clearMemoryStoreForTests();
  const id = await seed('Carla Finta', '393330000203');
  for (const confirmDelete of ['', '1', 'elimina']) {
    assert.match(esito(await run({ customerId: id, confirmDelete })), /scrivi ELIMINA/);
  }
  assert.ok(await c360.readCustomerProfile(id));
  assert.equal(await inIndex(id), true);
});

test('chi ha un ordine resta, anche scrivendo ELIMINA', async () => {
  store.clearMemoryStoreForTests();
  const id = await seed('Dario Test', '393330000204', ['dario.test@example.com']);
  await store.saveOrder({
    id: 'NLM-SP-EL1', accessPin: 'ABC123', memberId: 'mbr_test', status: 'awaiting_payment', paidAt: null, locale: 'it',
    createdAt: '2026-12-01T10:00:00.000Z', updatedAt: '2026-12-01T10:00:00.000Z',
    customer: { fullName: 'Dario Test', email: 'dario.test@example.com', whatsapp: '+393330000204', age: 30, spokenLanguages: ['Italiano'] },
    items: [], totalHeadcount: 0, subtotalBaseCents: 0, feeRate: 0.2, feeCents: 0, totalCents: 0, currency: 'eur',
    stripeSessionId: null, stripePaymentIntentId: null, stripeCheckoutUrl: null, salesSource: 'website_checkout',
  } as unknown as SinglePassOrder);
  assert.match(esito(await run({ customerId: id, confirmDelete: 'ELIMINA' })), /non eliminata: compare in un ordine/);
  assert.ok(await c360.readCustomerProfile(id));
});

test('un ordine non letto o presente solo nell\'indice ferma la cancellazione', async () => {
  store.clearMemoryStoreForTests();
  const id = await seed('Gina Prova', '393330000207');
  unreadOrders = 1;
  assert.match(esito(await run({ customerId: id, confirmDelete: 'ELIMINA' })), /non si è letto/);
  unreadOrders = 0;
  await store.writeCrmBlobJson('single-pass/v1/orders-index.json', {
    orders: [{ id: 'NLM-SP-EL2', createdAt: '2026-12-01T10:00:00.000Z', email: '', whatsapp: '+39 333 000 0207' }],
  });
  assert.match(esito(await run({ customerId: id, confirmDelete: 'ELIMINA' })), /compare in un ordine/);
  assert.ok(await c360.readCustomerProfile(id));
});

test('scheda già eliminata altrove e trovata un\'altra persona: non si tocca', async () => {
  store.clearMemoryStoreForTests();
  const other = await seed('Lea Esempio', '393330000209');
  foundInstead = other;
  assert.match(esito(await run({ customerId: 'cust_00000000000000aa', confirmDelete: 'ELIMINA' })), /è cambiata/);
  foundInstead = null;
  assert.ok(await c360.readCustomerProfile(other));
});

test('schede unite: non si elimina nessuna, potrebbe esserci dentro un\'altra persona', async () => {
  store.clearMemoryStoreForTests();
  const byPhone = await seed('Elsa Demo', '393330000205');
  const byEmail = await seed('Elsa Demo', '393330000205', ['elsa.demo@example.com']);
  assert.notEqual(byPhone, byEmail);
  assert.match(esito(await run({ customerId: byPhone, confirmDelete: 'ELIMINA' })), /^Scheda non eliminata: (è unita|la scheda è cambiata)/);
  assert.ok(await c360.readCustomerProfile(byPhone));
  assert.ok(await c360.readCustomerProfile(byEmail));
});

test('chi ha ricevuto un link di pagamento dal Concierge resta', async () => {
  store.clearMemoryStoreForTests();
  const id = await seed('Ivo Finto', '393330000208');
  await c360.updateCustomerProfile(id, (p) => {
    p.conciergeLead = { ...p.conciergeLead, stripeLinks: [{ id: 'plink_prova' }] };
  });
  assert.match(esito(await run({ customerId: id, confirmDelete: 'ELIMINA' })), /link di pagamento/);
  assert.ok(await c360.readCustomerProfile(id));
});

test('codice non valido, scheda inesistente o sessione assente: nessuna cancellazione', async () => {
  store.clearMemoryStoreForTests();
  const id = await seed('Fabio Prova', '393330000206');
  await assert.rejects(run({ customerId: '../orders/x', confirmDelete: 'ELIMINA' }), /Cliente non valido/);
  assert.match(esito(await run({ customerId: 'cust_0000000000000000', confirmDelete: 'ELIMINA' })), /non c’è una scheda/);
  sessionOk = false;
  await assert.rejects(run({ customerId: id, confirmDelete: 'ELIMINA' }), /UNAUTHORIZED/);
  sessionOk = true;
  assert.ok(await c360.readCustomerProfile(id));
});

test('cardRemovalBlock: carrello e contatto senza scheda bloccano', () => {
  const profile = {} as never;
  assert.equal(list.cardRemovalBlock({ orders: [], carts: [], profile, profileIds: ['a'] }, [{}]), '');
  assert.match(list.cardRemovalBlock({ orders: [], carts: [{} as never], profile }, [{}]), /carrello/);
  assert.match(list.cardRemovalBlock({ orders: [], carts: [], profile: null }, []), /scheda salvata/);
  assert.match(list.cardRemovalBlock({ orders: [], carts: [], profile, profileIds: ['a', 'b'] }, [{}]), /unita/);
});
