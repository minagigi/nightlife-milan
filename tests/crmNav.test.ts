// Barra del CRM e indirizzi della lista (Fase 1, 6 dic 2026). L'indirizzo senza parametri ora è il diario:
// qui si prova che ogni link, ritorno e redirect esistente verso la home porta una query che apre la lista.
// Redirect, revalidatePath, sessione e servizi esterni sono finti; archivio in memoria.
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

stubModule('next/cache', { revalidatePath: () => undefined, revalidateTag: () => undefined });
stubModule('next/navigation', {
  redirect: (url: string) => {
    throw new RedirectSignal(url);
  },
});
const realAuth = require('../lib/crmAuthVault') as Record<string, unknown>;
stubModule('../lib/crmAuthVault', { ...realAuth, requireCrmActionSession: async () => ({ sub: 'test' }) });
const realStripe = require('../lib/single-pass/stripe') as Record<string, unknown>;
stubModule('../lib/single-pass/stripe', {
  ...realStripe,
  reconcileEcommerceWithGateway: async () => ({ ok: true, scanned: 1, markedPaid: 0, markedFailed: 0, markedCancelled: 0, skippedErrors: 0 }),
});
const realRecovery = require('../lib/crmAbandonedRecovery') as Record<string, unknown>;
stubModule('../lib/crmAbandonedRecovery', {
  ...realRecovery,
  runAbandonedRecoveryCycle: async () => ({
    locked: false,
    aborted: null,
    summary: { evaluatedRecoverable: 0, dueCount: 0, emailsSent: 0, emailsDryRun: 0, whatsappQueued: 0, newlyRecovered: 0, skippedCooldownOrWindow: 0 },
  }),
});

import { cleanCrmUrl } from '../components/crm/CrmUrlCleaner';
import { isDiaryHome } from '../lib/crmDiary';
import { buildTabHref, crmListBaseParams, crmNavItems, crmNavKeyForHome, listHref } from '../lib/crmNav';

type Action = (form: FormData) => Promise<void>;
const listActions = require('../app/(crm)/[locale]/crm/actions') as Record<string, Action>;
const customerActions = require('../app/(crm)/[locale]/crm/customer/actions') as Record<string, Action>;

function form(fields: Record<string, string>): FormData {
  const fd = new FormData();
  for (const [key, value] of Object.entries(fields)) fd.set(key, value);
  return fd;
}

async function redirectOf(action: Action, fields: Record<string, string>): Promise<URL> {
  try {
    await action(form(fields));
  } catch (error) {
    if (error instanceof RedirectSignal) return new URL(error.url, 'https://crm.test');
    throw error;
  }
  throw new Error('nessun redirect');
}

const queryOf = (url: URL): Record<string, string> => Object.fromEntries(url.searchParams.entries());

test('voci della barra per /crm e /it/crm, Clienti sempre presente', () => {
  assert.deepEqual(
    crmNavItems('/it/crm').map((i) => [i.key, i.label, i.href]),
    [
      ['diario', 'Diario', '/it/crm'],
      ['clienti', 'Clienti', '/it/crm/clienti'],
      ['ordini', 'Ordini', '/it/crm?vista=ecommerce'],
      ['commissioni', 'Commissioni e profitto', '/it/crm?vista=fees#commissioni-pr'],
      ['recupero', 'Recupero carrelli', '/it/crm?vista=abandoned'],
      ['percorso', 'Percorso lead', '/it/crm?coda=pipeline'],
      ['moduli', 'Lead da moduli', '/it/crm/moduli'],
      ['ingressi', 'Ingressi QR', '/it/crm/ingressi'],
      ['analisi', 'Analisi', '/it/crm/single-pass'],
    ],
  );
  assert.equal(crmNavItems('/crm')[1].href, '/crm/clienti');
  assert.equal(crmNavItems('/crm')[2].href, '/crm?vista=ecommerce');
  for (const item of crmNavItems('/crm')) assert.ok(!item.href.startsWith('tel:'));
});

test('crmNavKeyForHome', () => {
  assert.equal(crmNavKeyForHome({}), 'diario');
  assert.equal(crmNavKeyForHome({ tipo: 'pagamenti' }), 'diario');
  assert.equal(crmNavKeyForHome({ coda: 'pipeline' }), 'percorso');
  assert.equal(crmNavKeyForHome({ coda: 'pipeline', fase: 'in_contatto' }), 'percorso');
  assert.equal(crmNavKeyForHome({ vista: 'abandoned' }), 'recupero');
  assert.equal(crmNavKeyForHome({ vista: 'unrecoverable', sub: 'unrec_cart' }), 'recupero');
  assert.equal(crmNavKeyForHome({ vista: 'ecommerce' }), 'ordini');
  assert.equal(crmNavKeyForHome({ vista: 'fees' }), 'commissioni');
  assert.equal(crmNavKeyForHome({ coda: 'da_acquistare' }), 'ordini');
  assert.equal(crmNavKeyForHome({ q: 'rossi' }), 'ordini');
});

test('buildTabHref e listHref scrivono sempre la vista', () => {
  assert.equal(buildTabHref('/it/crm', {}), '/it/crm?vista=ecommerce');
  assert.equal(buildTabHref('/it/crm', { vista: 'ecommerce', q: 'rossi' }), '/it/crm?vista=ecommerce&q=rossi');
  assert.equal(buildTabHref('/crm', { vista: 'paid', sub: 'all', channel: 'all', venue: 'all', ord: 'recenti' }), '/crm?vista=paid');
  assert.equal(buildTabHref('/crm', { vista: 'abandoned', sub: 'abandoned_cart', ord: 'nome' }), '/crm?vista=abandoned&sub=abandoned_cart&ord=nome');

  const base = crmListBaseParams({ q: 'rossi', p: '3', esito: 'ordine-eliminato', sync: 'ok', vip: '', tutti: ['1'] }, ['esito', 'sync', 'flowrun', 'upload']);
  assert.equal(base.toString(), 'q=rossi');
  assert.equal(listHref('/it/crm', base), '/it/crm?q=rossi&vista=ecommerce');
  assert.equal(listHref('/it/crm', base, { p: '2' }), '/it/crm?q=rossi&p=2&vista=ecommerce');
  assert.equal(listHref('/it/crm', new URLSearchParams('vista=contacts'), { p: null }), '/it/crm?vista=contacts');
  assert.equal(listHref('/it/crm', new URLSearchParams(), { vista: '' }), '/it/crm?vista=ecommerce');
  for (const href of [listHref('/it/crm', new URLSearchParams()), buildTabHref('/it/crm', {})]) {
    assert.equal(isDiaryHome(queryOf(new URL(href, 'https://crm.test'))), false);
  }
});

test('cleanCrmUrl: toglie gli esiti e, solo se resta vuoto, rimette la vista', () => {
  assert.deepEqual(cleanCrmUrl('https://crm.test/it/crm?esito=ordine-eliminato', ['esito'], { vista: 'ecommerce' }), {
    url: '/it/crm?vista=ecommerce',
    changed: true,
  });
  assert.deepEqual(cleanCrmUrl('https://crm.test/it/crm?vista=paid&esito=x#riga', ['esito'], { vista: 'ecommerce' }), {
    url: '/it/crm?vista=paid#riga',
    changed: true,
  });
  assert.deepEqual(cleanCrmUrl('https://crm.test/it/crm?esito=x', ['esito']), { url: '/it/crm', changed: true });
  assert.deepEqual(cleanCrmUrl('https://crm.test/it/crm?coda=pipeline', ['esito'], { vista: 'ecommerce' }), {
    url: '/it/crm?coda=pipeline',
    changed: false,
  });
  assert.deepEqual(cleanCrmUrl('https://crm.test/it/crm', ['esito'], { vista: 'ecommerce' }), { url: '/it/crm?vista=ecommerce', changed: true });
});

test('i redirect esistenti verso la home non aprono il diario', async () => {
  const cases: Array<[string, Action, Record<string, string>]> = [
    ['sincronizza pagamenti senza ritorno', listActions.reconcileCrmEcommerceAction, { locale: 'it' }],
    ['sincronizza pagamenti con ritorno nudo', listActions.reconcileCrmEcommerceAction, { locale: 'it', back: '/it/crm' }],
    ['elimina ordine senza conferma', listActions.deleteCrmOrderAction, { locale: 'it', orderId: 'NLM-NON-ESISTE', back: '/it/crm' }],
    ['elimina bozza senza conferma', listActions.deleteCrmCartDraftAction, { locale: 'it', cartSessionId: 'b'.repeat(32) }],
    ['pausa recupero', listActions.toggleRecoveryFlowPauseAction, { locale: 'it', targetKey: 'ord:NLM-PROVA-1', paused: '1' }],
    ['non recuperabile', listActions.markCheckoutUnrecoverableAction, { locale: 'en', targetKey: 'ord:NLM-PROVA-1', mark: '1' }],
    ['giro di recupero', listActions.runAbandonedRecoveryNowAction, { locale: 'it', vista: 'ecommerce' }],
    ['nuovo lead incompleto', customerActions.createCustomerAction, { locale: 'it' }],
    ['cambio rapido dalla coda', customerActions.quickFulfillmentAction, { locale: 'it', customerId: 'cust_0000000000000001', orderId: 'NLM-X', status: 'da_acquistare' }],
    [
      'arrivo dal tabellone «Tutti»',
      customerActions.setOrderArrivalAction,
      { locale: 'it', customerId: 'cust_0000000000000001', orderId: 'NLM-X', arrival: 'arrived', originView: 'board', coda: 'tutti' },
    ],
    [
      'arrivo dalla tabella dei pagati',
      customerActions.setOrderArrivalAction,
      { locale: 'it', customerId: 'cust_0000000000000001', orderId: 'NLM-X', arrival: 'arrived', originView: 'paid_table', vista: 'ecommerce', sub: 'all' },
    ],
  ];
  for (const [name, action, fields] of cases) {
    const url = await redirectOf(action, fields);
    assert.match(url.pathname, /^(?:\/it)?\/crm$/, `${name}: torna alla home del CRM`);
    assert.equal(isDiaryHome(queryOf(url)), false, `${name}: ${url.pathname}${url.search}`);
  }
});
