// Fase U1 (6 dic 2026): eliminazioni protette e riscontro ?esito= delle azioni della lista CRM e di Single Pass.
// Le azioni server usano cookie, revalidatePath e redirect di Next: qui sono sostituiti da finti,
// così si prova la regola vera (archivio in memoria) senza richiesta HTTP e senza servizi esterni.
import assert from 'node:assert/strict';
import test from 'node:test';
import { readAbandonedRecoveryState, targetKeyForOrder } from '../lib/crmAbandonedRecovery';
import {
  clearMemoryStoreForTests,
  getCartDraftById,
  getOrderById,
  saveOrder,
  upsertCartDraft,
} from '../lib/single-pass/store';
import type { AbandonedCartRecord, SinglePassOrder } from '../lib/single-pass/types';

class RedirectSignal extends Error {
  constructor(public url: string) {
    super(`REDIRECT ${url}`);
  }
}

function stubModule(id: string, exports: Record<string, unknown>): void {
  const resolved = require.resolve(id);
  require.cache[resolved] = {
    id: resolved,
    filename: resolved,
    loaded: true,
    exports,
    children: [],
    paths: [],
  } as unknown as NodeJS.Module;
}

stubModule('next/cache', { revalidatePath: () => undefined, revalidateTag: () => undefined });
stubModule('next/navigation', {
  redirect: (url: string) => {
    throw new RedirectSignal(url);
  },
});
const realAuth = require('../lib/crmAuthVault') as Record<string, unknown>;
stubModule('../lib/crmAuthVault', { ...realAuth, requireCrmActionSession: async () => ({ sub: 'test' }) });

type Action = (form: FormData) => Promise<void>;
const listActions = require('../app/(crm)/[locale]/crm/actions') as Record<string, Action>;
const singlePassActions = require('../app/(crm)/[locale]/crm/single-pass/actions') as Record<string, Action>;

function form(fields: Record<string, string>): FormData {
  const fd = new FormData();
  for (const [key, value] of Object.entries(fields)) fd.set(key, value);
  return fd;
}

/** Esegue l'azione e restituisce l'indirizzo del redirect (null se l'azione non reindirizza). */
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
    customer: {
      fullName: 'Giulia Verdi',
      email: 'giulia.verdi@gmail.com',
      whatsapp: '+393401230000',
      age: 30,
      spokenLanguages: ['Italiano'],
    },
    items: [
      {
        skuId: 'justme-nye-dinner',
        venueId: 'justme',
        venueName: 'Just Me Milano',
        eventSlug: 'capodanno-justme-milano-torre-branca',
        category: 'club-entry',
        title: 'Gran Cenone',
        arrivalTime: '20:30',
        guestsPerUnit: 1,
        totalGuests: 2,
        unitBaseCents: 25000,
        unitFeeCents: 5000,
        unitTotalCents: 30000,
        feeRate: 0.2,
        quantity: 2,
        lineBaseCents: 50000,
        lineFeeCents: 10000,
        lineTotalCents: 60000,
        eventDate: '2026-12-31',
      },
    ],
    totalHeadcount: 2,
    subtotalBaseCents: 50000,
    feeRate: 0.2,
    feeCents: 10000,
    totalCents: 60000,
    currency: 'eur',
    presentmentCurrency: 'EUR',
    presentmentSubtotalMinor: 50000,
    presentmentFeeMinor: 10000,
    presentmentTotalMinor: 60000,
    fxRate: 1,
    fxTimestamp: '2026-12-01T10:00:00.000Z',
    stripeSessionId: null,
    stripePaymentIntentId: null,
    stripeCheckoutUrl: null,
    whatsappGroupInviteUrl: null,
    confirmationEmailSentAt: null,
    emailDeliveryError: null,
    salesSource: 'website_checkout',
    whatsappGroupStatus: 'scheduled_dec_20',
    ...over,
  } as SinglePassOrder;
}

const CART_ID = 'a'.repeat(32);

function cart(): AbandonedCartRecord {
  const base = order('NLM-SP-CARTBASE');
  return {
    cartSessionId: CART_ID,
    stage: 'cart',
    createdAt: '2026-12-05T10:00:00.000Z',
    updatedAt: '2026-12-05T10:00:00.000Z',
    convertedOrderId: null,
    clearedAt: null,
    locale: 'it',
    items: base.items,
    venueIds: ['justme'],
    channels: ['venue'],
    itemSummary: 'Just Me Milano (Gran Cenone x2)',
    totalHeadcount: 2,
    subtotalBaseCents: 50000,
    feeCents: 10000,
    totalCents: 60000,
    presentmentCurrency: 'EUR',
    presentmentTotalMinor: 60000,
  } as AbandonedCartRecord;
}

const BACK = '/it/crm?vista=paid&q=verdi&p=2';

test('lista: un ordine pagato si elimina solo scrivendo ELIMINA, e si torna ai filtri', async () => {
  clearMemoryStoreForTests();
  await saveOrder(order('NLM-SP-PAID0001', { status: 'paid', paidAt: '2026-12-02T10:00:00.000Z' }));

  const refused = await run(listActions.deleteCrmOrderAction, { orderId: 'NLM-SP-PAID0001', locale: 'it', back: BACK });
  assert.ok(refused);
  assert.equal(refused.pathname, '/it/crm');
  assert.equal(refused.searchParams.get('esito'), 'elimina-serve-conferma');
  assert.equal(refused.searchParams.get('vista'), 'paid');
  assert.equal(refused.searchParams.get('q'), 'verdi');
  assert.equal(refused.searchParams.get('p'), '2');
  assert.ok(await getOrderById('NLM-SP-PAID0001'), 'ordine pagato ancora presente');

  const wrongWord = await run(listActions.deleteCrmOrderAction, {
    orderId: 'NLM-SP-PAID0001',
    locale: 'it',
    back: BACK,
    confirmPaid: 'elimina',
  });
  assert.equal(wrongWord?.searchParams.get('esito'), 'elimina-serve-conferma');
  assert.ok(await getOrderById('NLM-SP-PAID0001'));

  const done = await run(listActions.deleteCrmOrderAction, {
    orderId: 'NLM-SP-PAID0001',
    locale: 'it',
    back: BACK,
    confirmPaid: 'ELIMINA',
  });
  assert.equal(done?.searchParams.get('esito'), 'ordine-eliminato');
  assert.equal(done?.searchParams.get('vista'), 'paid');
  assert.equal(await getOrderById('NLM-SP-PAID0001'), null);
});

test('lista: un ordine rimborsato (annullato con paidAt) è protetto come un pagato', async () => {
  clearMemoryStoreForTests();
  await saveOrder(order('NLM-SP-REFU0001', { status: 'cancelled', paidAt: '2026-12-02T10:00:00.000Z' }));
  const refused = await run(listActions.deleteCrmOrderAction, { orderId: 'NLM-SP-REFU0001', locale: 'it' });
  assert.equal(refused?.searchParams.get('esito'), 'elimina-serve-conferma');
  assert.ok(await getOrderById('NLM-SP-REFU0001'));
});

test('lista: un ordine mai pagato si elimina subito; uno che non si legge non si elimina alla cieca', async () => {
  clearMemoryStoreForTests();
  await saveOrder(order('NLM-SP-OPEN0001'));
  const done = await run(listActions.deleteCrmOrderAction, { orderId: 'NLM-SP-OPEN0001', locale: 'it', back: BACK });
  assert.equal(done?.searchParams.get('esito'), 'ordine-eliminato');
  assert.equal(await getOrderById('NLM-SP-OPEN0001'), null);

  const missing = await run(listActions.deleteCrmOrderAction, { orderId: 'NLM-SP-NONE0001', locale: 'it' });
  assert.equal(missing?.searchParams.get('esito'), 'elimina-non-trovato');
});

test('lista: il ritorno accetta solo indirizzi della lista CRM', async () => {
  clearMemoryStoreForTests();
  await saveOrder(order('NLM-SP-OPEN0002'));
  const done = await run(listActions.deleteCrmOrderAction, {
    orderId: 'NLM-SP-OPEN0002',
    locale: 'it',
    back: 'https://evil.example/it/crm?vista=paid',
  });
  assert.ok(done);
  assert.equal(done.origin, 'https://crm.test');
  assert.equal(done.pathname, '/it/crm');
  assert.equal(done.searchParams.get('vista'), null);
  assert.equal(done.searchParams.get('esito'), 'ordine-eliminato');

  // Un vecchio esito rimasto nell'indirizzo di ritorno non si ripete.
  await saveOrder(order('NLM-SP-OPEN0003'));
  const cleaned = await run(listActions.deleteCrmOrderAction, {
    orderId: 'NLM-SP-OPEN0003',
    locale: 'pt-br',
    back: '/pt-br/crm?vista=failed&sync=ok:1:0:0:0:0&esito=vecchio',
  });
  assert.equal(cleaned?.pathname, '/pt-br/crm');
  assert.equal(cleaned?.searchParams.get('sync'), null);
  assert.equal(cleaned?.searchParams.get('esito'), 'ordine-eliminato');
  assert.equal(cleaned?.searchParams.get('vista'), 'failed');
});

test('lista: una bozza di carrello si elimina solo dal modulo di conferma', async () => {
  clearMemoryStoreForTests();
  await upsertCartDraft(cart());
  assert.ok(await getCartDraftById(CART_ID));

  const refused = await run(listActions.deleteCrmCartDraftAction, { cartSessionId: CART_ID, locale: 'it', back: BACK });
  assert.equal(refused?.searchParams.get('esito'), 'elimina-serve-conferma');
  assert.ok(await getCartDraftById(CART_ID), 'bozza ancora presente dopo il primo clic');

  const done = await run(listActions.deleteCrmCartDraftAction, {
    cartSessionId: CART_ID,
    locale: 'it',
    back: BACK,
    confirmDraft: '1',
  });
  assert.equal(done?.searchParams.get('esito'), 'bozza-eliminata');
  assert.equal(done?.searchParams.get('vista'), 'paid');
  assert.equal(await getCartDraftById(CART_ID), null);

  const again = await run(listActions.deleteCrmCartDraftAction, { cartSessionId: CART_ID, locale: 'it', confirmDraft: '1' });
  assert.equal(again?.searchParams.get('esito'), 'elimina-non-trovato');
});

test('Single Pass: stessa protezione sugli ordini pagati o rimborsati, con ritorno alla pagina', async () => {
  clearMemoryStoreForTests();
  await saveOrder(order('NLM-SP-PAID0002', { status: 'paid', paidAt: '2026-12-02T10:00:00.000Z' }));
  await saveOrder(order('NLM-SP-REFU0002', { status: 'cancelled', paidAt: '2026-12-02T10:00:00.000Z' }));
  await saveOrder(order('NLM-SP-OPEN0004'));
  const spBack = '/it/crm/single-pass?status=paid&p=2';

  const refused = await run(singlePassActions.deleteOrderAction, { orderId: 'NLM-SP-PAID0002', locale: 'it', back: spBack });
  assert.ok(refused);
  assert.equal(refused.pathname, '/it/crm/single-pass');
  assert.equal(refused.searchParams.get('status'), 'paid');
  assert.equal(refused.searchParams.get('p'), '2');
  assert.equal(refused.searchParams.get('esito'), 'elimina-serve-conferma');
  assert.ok(await getOrderById('NLM-SP-PAID0002'));

  const refunded = await run(singlePassActions.deleteOrderAction, { orderId: 'NLM-SP-REFU0002', locale: 'it' });
  assert.equal(refunded?.searchParams.get('esito'), 'elimina-serve-conferma');
  assert.ok(await getOrderById('NLM-SP-REFU0002'));

  const confirmed = await run(singlePassActions.deleteOrderAction, {
    orderId: 'NLM-SP-PAID0002',
    locale: 'it',
    back: spBack,
    confirmPaid: 'ELIMINA',
  });
  assert.equal(confirmed?.searchParams.get('esito'), 'ordine-eliminato');
  assert.equal(await getOrderById('NLM-SP-PAID0002'), null);

  const open = await run(singlePassActions.deleteOrderAction, { orderId: 'NLM-SP-OPEN0004', locale: 'en' });
  assert.equal(open?.pathname, '/crm/single-pass');
  assert.equal(open?.searchParams.get('esito'), 'ordine-eliminato');
  assert.equal(await getOrderById('NLM-SP-OPEN0004'), null);

  // Il ritorno verso la lista generale non vale per Single Pass: resta sulla pagina.
  await saveOrder(order('NLM-SP-OPEN0005'));
  const foreign = await run(singlePassActions.deleteOrderAction, { orderId: 'NLM-SP-OPEN0005', locale: 'it', back: '/it/crm?vista=paid' });
  assert.equal(foreign?.pathname, '/it/crm/single-pass');
  assert.equal(foreign?.searchParams.get('vista'), null);
});

test('riscontro per pausa recupero, non recuperabile e gruppo WhatsApp', async () => {
  clearMemoryStoreForTests();
  await saveOrder(order('NLM-SP-OPEN0006'));
  const targetKey = targetKeyForOrder('NLM-SP-OPEN0006');
  const abandonedBack = '/it/crm?vista=abandoned&ord=importo';

  const paused = await run(listActions.toggleRecoveryFlowPauseAction, { targetKey, paused: '1', locale: 'it', back: abandonedBack });
  assert.equal(paused?.searchParams.get('esito'), 'recupero-in-pausa');
  assert.equal(paused?.searchParams.get('vista'), 'abandoned');
  assert.equal(paused?.searchParams.get('ord'), 'importo');
  assert.equal((await readAbandonedRecoveryState()).records[targetKey]?.paused, true);

  const resumed = await run(listActions.toggleRecoveryFlowPauseAction, { targetKey, paused: '0', locale: 'it', back: abandonedBack });
  assert.equal(resumed?.searchParams.get('esito'), 'recupero-ripreso');
  assert.equal((await readAbandonedRecoveryState()).records[targetKey]?.paused, false);

  const marked = await run(listActions.markCheckoutUnrecoverableAction, { targetKey, mark: '1', locale: 'it', back: abandonedBack });
  assert.equal(marked?.searchParams.get('esito'), 'non-recuperabile-segnato');
  assert.equal((await readAbandonedRecoveryState()).records[targetKey]?.markedUnrecoverable, true);

  const unmarked = await run(listActions.markCheckoutUnrecoverableAction, { targetKey, mark: '0', locale: 'it' });
  assert.equal(unmarked?.searchParams.get('esito'), 'non-recuperabile-tolto');
  assert.equal(unmarked?.pathname, '/it/crm');

  // Chiave non valida: nessuna scrittura e nessun redirect.
  assert.equal(await run(listActions.toggleRecoveryFlowPauseAction, { targetKey: 'x', paused: '1', locale: 'it' }), null);

  const group = await run(listActions.updateCrmOrderWhatsappGroupAction, {
    orderId: 'NLM-SP-OPEN0006',
    locale: 'it',
    back: BACK,
    whatsappGroupStatus: 'invited',
    whatsappGroupInviteUrl: 'https://chat.whatsapp.com/AbCdEf',
  });
  assert.equal(group?.searchParams.get('esito'), 'gruppo-whatsapp-salvato');
  assert.equal(group?.searchParams.get('vista'), 'paid');
  const saved = await getOrderById('NLM-SP-OPEN0006');
  assert.equal(saved?.whatsappGroupStatus, 'invited');
  assert.equal(saved?.whatsappGroupInviteUrl, 'https://chat.whatsapp.com/AbCdEf');

  const badLink = await run(singlePassActions.updateOrderWhatsappGroupAction, {
    orderId: 'NLM-SP-OPEN0006',
    locale: 'it',
    whatsappGroupStatus: 'active',
    whatsappGroupInviteUrl: 'https://esempio.it/gruppo',
  });
  assert.equal(badLink?.pathname, '/it/crm/single-pass');
  assert.equal(badLink?.searchParams.get('esito'), 'gruppo-whatsapp-link-scartato');
  assert.equal((await getOrderById('NLM-SP-OPEN0006'))?.whatsappGroupInviteUrl, null);
});
