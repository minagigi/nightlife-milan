// Test completi (13 dic 2026):
// 1. Contabilità e separazione ordini "già pagati ai locali" vs "ancora da pagare ai locali".
// 2. Azione 1-click toggleOrderVenuePayoutAction indipendente dall'invio conferma/biglietto al cliente e deduplicata nel Diario.
// 3. Rimozione visiva di carrelli e checkout non recuperabili con conservazione integrale dei dati in archivio ed export CSV.
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  classifyEcommerceRecovery,
  isHiddenUnrecoverableCart,
  isHiddenUnrecoverableOrder,
  readAbandonedRecoveryState,
  setCheckoutMarkedUnrecoverable,
  targetKeyForOrder,
} from '../lib/crmAbandonedRecovery';
import {
  buildCustomer360List,
  readCustomerProfile,
  resetCustomerIndexSweepForTests,
} from '../lib/crmCustomer360';
import { buildDiaryEvents } from '../lib/crmDiary';
import { isReservationOnlyOrder } from '../lib/crmFulfillment';
import { isInternalAdminPath } from '../components/HidePublicSiteChrome';
import { customerIdForOrder } from '../lib/crmIdentity';
import { updateOrderFulfillment } from '../lib/crmOperations';
import { readCrmDatabase } from '../lib/crmStore';
import {
  allocateOrderVenuePayoutItems,
  effectiveOrderAgencyFeeCents,
  netCollectedOrderCents,
  resolveOrderVenuePayout,
  summarizeVenuePayouts,
} from '../lib/crmVenuePayout';
import { listWhatsappOutbox } from '../lib/crmWhatsappOutbox';
import {
  buildExternalOrderFromStripe,
  mergeExternalOrder,
} from '../lib/single-pass/stripeExternalSales';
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
stubModule('next/headers', {
  cookies: async () => ({
    get: () => ({ value: 'crm-session-test' }),
  }),
});
const realAuth = require('../lib/crmAuthVault') as Record<string, unknown>;
stubModule('../lib/crmAuthVault', {
  ...realAuth,
  requireCrmActionSession: async () => ({ sub: 'test' }),
  verifyActiveNodeCrmSession: async () => ({ sub: 'test' }),
});

type Action = (form: FormData) => Promise<void>;
const customerActions = require('../app/(crm)/[locale]/crm/customer/actions') as Record<string, Action>;
const ecommerceExportRoute = require('../app/(crm)/[locale]/crm/ecommerce-export/route') as {
  GET: (req: Request, ctx: { params: Promise<{ locale: string }> }) => Promise<Response>;
};

function form(fields: Record<string, string>): FormData {
  const fd = new FormData();
  for (const [key, value] of Object.entries(fields)) fd.set(key, value);
  return fd;
}

async function runAction(action: Action, fields: Record<string, string>): Promise<URL | null> {
  try {
    await action(form(fields));
    return null;
  } catch (error) {
    if (error instanceof RedirectSignal) return new URL(error.url, 'https://crm.test');
    throw error;
  }
}

function resetAllStores(): void {
  clearMemoryStoreForTests();
  resetCustomerIndexSweepForTests();
}

function makeOrder(id: string, over: Partial<SinglePassOrder> = {}): SinglePassOrder {
  return {
    id,
    accessPin: 'PIN999',
    memberId: 'mbr_venue_test',
    status: 'paid',
    createdAt: '2026-12-13T10:00:00.000Z',
    updatedAt: '2026-12-13T10:05:00.000Z',
    paidAt: '2026-12-13T10:05:00.000Z',
    locale: 'it',
    customer: {
      fullName: 'Marco Rossi',
      email: 'marco.rossi@gmail.com',
      whatsapp: '+393409991122',
      age: 32,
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
    fxTimestamp: '2026-12-13T10:00:00.000Z',
    stripeSessionId: 'cs_test_1',
    stripePaymentIntentId: 'pi_test_1',
    stripeCheckoutUrl: null,
    whatsappGroupInviteUrl: null,
    confirmationEmailSentAt: '2026-12-13T10:05:10.000Z',
    emailDeliveryError: null,
    salesSource: 'website_checkout',
    whatsappGroupStatus: 'scheduled_dec_20',
    ...over,
  } as SinglePassOrder;
}

function makeCart(sessionId: string, over: Partial<AbandonedCartRecord> = {}): AbandonedCartRecord {
  const base = makeOrder('NLM-SP-CARTREF');
  return {
    cartSessionId: sessionId,
    stage: 'checkout_form',
    createdAt: '2026-12-13T11:00:00.000Z',
    updatedAt: '2026-12-13T11:05:00.000Z',
    convertedOrderId: null,
    clearedAt: null,
    locale: 'it',
    items: base.items,
    venueIds: ['justme'],
    channels: ['venue'],
    totalHeadcount: 2,
    subtotalBaseCents: 50000,
    feeCents: 10000,
    totalCents: 60000,
    presentmentCurrency: 'EUR',
    presentmentTotalMinor: 60000,
    customer: {
      fullName: 'Elena Bianchi',
      email: 'elena.bianchi@gmail.com',
      whatsapp: '+393408887766',
      age: 28,
      spokenLanguages: ['Italiano'],
    },
    ...over,
  } as AbandonedCartRecord;
}

test('resolveOrderVenuePayout e summarizeVenuePayouts: calcolo esatto quota locale, costo vivo, sola prenotazione, rimborsi, bonifico parziale e multi-locale', () => {
  // 1. Default ordine pagato: "to_pay" con subtotalBaseCents (500,00 € su 600,00 € totali)
  const ordBase = makeOrder('NLM-SP-PAY-1');
  const resBase = resolveOrderVenuePayout(ordBase);
  assert.equal(resBase.status, 'to_pay');
  assert.equal(resBase.amountCents, 50000);
  assert.equal(resBase.amountSource, 'base_share');
  assert.equal(resBase.isFeeIncludedEstimate, false);

  // 2. Costo vivo esplicito inserito (420,00 €) e stato "paid"
  const ordCost = makeOrder('NLM-SP-PAY-2', {
    fulfillment: {
      status: 'acquistato_da_inviare',
      supplierCostCents: 42000,
      venuePayoutStatus: 'paid',
      venuePaidAt: '2026-12-13T15:00:00.000Z',
      venuePayoutNote: 'Bonifico Unicredit #99',
      updatedAt: '2026-12-13T15:00:00.000Z',
    },
  });
  const resCost = resolveOrderVenuePayout(ordCost);
  assert.equal(resCost.status, 'paid');
  assert.equal(resCost.amountCents, 42000);
  assert.equal(resCost.amountSource, 'supplier_cost');
  assert.equal(resCost.paidAt, '2026-12-13T15:00:00.000Z');
  assert.equal(resCost.note, 'Bonifico Unicredit #99');

  // 2b. Ordine già segnato come acquistato_da_inviare o inviato_cliente prima che esistesse venuePayoutStatus -> risulta automaticamente "paid"
  const ordLegacyBought = makeOrder('NLM-SP-CAPODANNO-BOUGHT', {
    fulfillment: {
      status: 'inviato_cliente',
      purchasedAt: '2026-12-10T14:00:00.000Z',
      sentToCustomerAt: '2026-12-10T14:05:00.000Z',
      updatedAt: '2026-12-10T14:05:00.000Z',
    },
  });
  const resLegacyBought = resolveOrderVenuePayout(ordLegacyBought);
  assert.equal(resLegacyBought.status, 'paid');
  assert.equal(resLegacyBought.amountCents, 50000);
  assert.equal(resLegacyBought.paidAt, '2026-12-10T14:00:00.000Z');

  // 3. Costo vivo esplicito = 0 -> not_applicable (0 €)
  const ordZeroCost = makeOrder('NLM-SP-PAY-ZERO', {
    fulfillment: { status: 'acquistato_da_inviare', supplierCostCents: 0, updatedAt: '2026-12-13T15:00:00.000Z' },
  });
  assert.equal(resolveOrderVenuePayout(ordZeroCost).status, 'not_applicable');
  assert.equal(resolveOrderVenuePayout(ordZeroCost).amountCents, 0);

  // 4. Ordine di sola prenotazione (solo nostra fee d'agenzia, cliente paga al tavolo) -> 0 € al locale
  const ordResOnly = makeOrder('NLM-SP-RESONLY', {
    subtotalBaseCents: 0,
    feeCents: 3000,
    totalCents: 3000,
    items: [
      {
        ...ordBase.items[0],
        title: 'Prenotazione Tavolo Cena (Pagamento al Locale)',
        unitBaseCents: 0,
        unitFeeCents: 1500,
        unitTotalCents: 1500,
        lineBaseCents: 0,
        lineFeeCents: 3000,
        lineTotalCents: 3000,
      },
    ],
  });
  const resOnlyOut = resolveOrderVenuePayout(ordResOnly);
  assert.equal(resOnlyOut.status, 'not_applicable');
  assert.equal(resOnlyOut.amountCents, 0);

  // 5. Ordine rimborsato / rifiutato location -> 0 € al locale
  const ordRefunded = makeOrder('NLM-SP-REF', {
    status: 'cancelled',
    stripe: { refundedCents: 60000, refundedAt: '2026-12-13T16:00:00.000Z' },
  });
  assert.equal(resolveOrderVenuePayout(ordRefunded).status, 'not_applicable');
  assert.equal(resolveOrderVenuePayout(ordRefunded).amountCents, 0);

  const ordRejected = makeOrder('NLM-SP-REJ', {
    fulfillment: { status: 'rifiutata_location', updatedAt: '2026-12-13T16:00:00.000Z' },
  });
  assert.equal(resolveOrderVenuePayout(ordRejected).status, 'not_applicable');

  // 6. Rimborso parziale e acconto bonifico parziale
  const ordPartialRefund = makeOrder('NLM-SP-PARTREF', {
    stripe: { refundedCents: 25000 }, // incassato netto = 35.000 < base 50.000
  });
  assert.equal(netCollectedOrderCents(ordPartialRefund), 35000);
  assert.equal(resolveOrderVenuePayout(ordPartialRefund).amountCents, 35000);

  const ordCostExceedsNet = makeOrder('NLM-SP-EXCEEDS', {
    stripe: { refundedCents: 25000 },
    fulfillment: { status: 'acquistato_da_inviare', supplierCostCents: 40000, updatedAt: '2026-12-13T16:00:00.000Z' },
  });
  assert.equal(resolveOrderVenuePayout(ordCostExceedsNet).exceedsNetCollected, true);

  const ordPartialBank = makeOrder('NLM-SP-BANKPART', {
    bankTransfer: {
      totalReceivedCents: 20000,
      balanceDueCents: 40000,
      payments: [],
    } as unknown as SinglePassOrder['bankTransfer'],
  });
  const resBank = resolveOrderVenuePayout(ordPartialBank);
  assert.equal(netCollectedOrderCents(ordPartialBank), 20000);
  assert.equal(resBank.amountCents, 20000);
  assert.equal(resBank.hasPartialCustomerBalance, true);

  // 7. Ordine Stripe esterno con fee inclusa nelle righe e senza costo vivo -> stima segnalata
  const ordExternal = makeOrder('NLM-SP-EXT', {
    feeCents: 0,
    subtotalBaseCents: 60000,
    feeIncludedInLineItems: true,
  });
  assert.equal(resolveOrderVenuePayout(ordExternal).isFeeIncludedEstimate, true);

  // 8. Ripartizione pro-rata multi-locale senza perdita né duplicazione di centesimi
  const ordMulti = makeOrder('NLM-SP-MULTI', {
    subtotalBaseCents: 30000,
    feeCents: 6000,
    totalCents: 36000,
    fulfillment: { status: 'da_acquistare', supplierCostCents: 10000, updatedAt: '2026-12-13T16:00:00.000Z' }, // 100,00 € divisi su 3 pesi uguali -> 3333 + 3333 + 3334
    items: [
      { ...ordBase.items[0], skuId: 's1', venueId: 'justme', venueName: 'Just Me Milano', lineBaseCents: 10000, lineTotalCents: 12000 },
      { ...ordBase.items[0], skuId: 's2', venueId: 'il-gattopardo', venueName: 'Il Gattopardo', lineBaseCents: 10000, lineTotalCents: 12000 },
      { ...ordBase.items[0], skuId: 's3', venueId: 'pineta', venueName: 'Pineta Milano', lineBaseCents: 10000, lineTotalCents: 12000 },
    ],
  });
  const allocs = allocateOrderVenuePayoutItems(ordMulti);
  assert.equal(allocs.length, 3);
  assert.deepEqual(
    allocs.map((a) => a.amountCents),
    [3333, 3333, 3334],
  );
  assert.equal(
    allocs.reduce((s, a) => s + a.amountCents, 0),
    10000,
  );

  // 9. Riepilogo globale e per locale (summarizeVenuePayouts)
  const summary = summarizeVenuePayouts([ordBase, ordCost, ordResOnly, ordRefunded, ordMulti]);
  assert.equal(summary.toPayCount, 2); // ordBase (50.000) + ordMulti (10.000)
  assert.equal(summary.toPayCents, 60000);
  assert.equal(summary.paidCount, 1); // ordCost (42.000)
  assert.equal(summary.paidCents, 42000);
  assert.equal(summary.notApplicablePaidCount, 1); // ordResOnly (ordRefunded è cancelled, quindi non conta come pagato esente)
  assert.equal(summary.totalVenueCents, 102000);
  assert.equal(summary.venuesToPayCount, 3); // Just Me, Gattopardo, Hollywood

  const justMeRow = summary.byVenue.find((v) => v.venueId === 'justme');
  assert.ok(justMeRow);
  assert.equal(justMeRow.toPayCents, 50000 + 3333);
  assert.equal(justMeRow.paidCents, 42000);
  assert.equal(justMeRow.toPayOrdersCount, 2);
  assert.equal(justMeRow.paidOrdersCount, 1);
});

test('toggleOrderVenuePayoutAction: 1-click da pagare <-> pagato (pagato = biglietto acquistato dal 17 dic), preserva filtri lista e non duplica eventi nel Diario', async () => {
  resetAllStores();
  const ord = makeOrder('NLM-SP-TOGGLE-1', {
    confirmationEmailSentAt: null,
    fulfillment: { status: 'da_acquistare', updatedAt: '2026-12-13T10:00:00.000Z' },
  });
  await saveOrder(ord);
  const custId = customerIdForOrder(ord);

  // 1. Segna pagato al locale dalla tabella con filtri attivi
  const backHref = '/it/crm?vista=paid&sub=venue_to_pay&venue=justme&q=Marco';
  const redir1 = await runAction(customerActions.toggleOrderVenuePayoutAction, {
    customerId: custId,
    locale: 'it',
    orderId: ord.id,
    venuePayoutStatus: 'paid',
    originView: 'paid_table',
    vista: 'paid',
    sub: 'venue_to_pay',
    back: backHref,
  });
  assert.ok(redir1);
  assert.equal(redir1.pathname, '/it/crm');
  assert.equal(redir1.searchParams.get('vista'), 'paid');
  assert.equal(redir1.searchParams.get('sub'), 'venue_to_pay');
  assert.equal(redir1.searchParams.get('venue'), 'justme');
  assert.equal(redir1.searchParams.get('q'), 'Marco');
  assert.equal(redir1.searchParams.get('esito'), 'locale-pagato');

  const afterPaid = await getOrderById(ord.id);
  assert.ok(afterPaid);
  assert.equal(afterPaid.fulfillment?.venuePayoutStatus, 'paid');
  assert.ok(afterPaid.fulfillment?.venuePaidAt);
  // 17 dic 2026 (Luigi): pagato al locale = biglietto acquistato. Senza documenti caricati la
  // conferma automatica non parte: nessun messaggio accodato e motivo visibile all'operatore.
  assert.equal(afterPaid.fulfillment?.status, 'acquistato_da_inviare');
  assert.equal(afterPaid.fulfillment?.autoDispatchAt, undefined);
  assert.ok(afterPaid.fulfillment?.autoDispatchError);
  assert.equal((await listWhatsappOutbox()).length, 0);

  // 2. Aggiornare altri campi fulfillment senza passare venuePayoutStatus preserva lo stato pagato al locale
  await updateOrderFulfillment(custId, ord.id, {
    status: 'da_acquistare',
    externalReference: 'PREN-LOCALE-77',
    supplierCost: '450',
  });
  const afterPartialSave = await getOrderById(ord.id);
  assert.equal(afterPartialSave?.fulfillment?.venuePayoutStatus, 'paid');
  assert.equal(afterPartialSave?.fulfillment?.supplierCostCents, 45000);
  assert.equal(resolveOrderVenuePayout(afterPartialSave!).amountCents, 45000);

  // 3. Verifica Diario: esattamente UN evento di pagamento al locale (niente doppione tra ordine e customer activity)
  const profile = await readCustomerProfile(custId);
  assert.ok(profile);
  assert.ok(profile.activity.some((a) => a.kind === 'pagamento_locale'));
  const customers = buildCustomer360List([afterPartialSave!], [], [], new Date('2026-12-14T12:00:00.000Z'));
  const diaryEvents = buildDiaryEvents({
    orders: [afterPartialSave!],
    carts: [],
    customers,
    profiles: [profile],
    recoveryState: await readAbandonedRecoveryState(),
    contactBlocks: null,
    sinceIso: '',
  });
  const venueEvents = diaryEvents.filter((e) => e.text.startsWith('Pagato al locale:'));
  assert.equal(venueEvents.length, 1);

  // 4. Riporta a "to_pay" in 1 clic dalla scheda cliente 360
  const redir2 = await runAction(customerActions.toggleOrderVenuePayoutAction, {
    customerId: custId,
    locale: 'it',
    orderId: ord.id,
    venuePayoutStatus: 'to_pay',
    originView: 'customer_360',
  });
  assert.ok(redir2);
  assert.ok((redir2.searchParams.get('esito') || '').includes('da pagare al locale'));
  const afterRevert = await getOrderById(ord.id);
  assert.equal(afterRevert?.fulfillment?.venuePayoutStatus, 'to_pay');
  assert.equal(afterRevert?.fulfillment?.venuePaidAt, null);

  // 5. Ordine non pagato rifiuta la modifica con esito locale-errore
  const unpaid = makeOrder('NLM-SP-UNPAID-1', { status: 'awaiting_payment', paidAt: null });
  await saveOrder(unpaid);
  const redirErr = await runAction(customerActions.toggleOrderVenuePayoutAction, {
    customerId: customerIdForOrder(unpaid),
    locale: 'it',
    orderId: unpaid.id,
    venuePayoutStatus: 'paid',
    originView: 'paid_table',
    vista: 'paid',
  });
  assert.equal(redirErr?.searchParams.get('esito'), 'locale-errore');
});

test('Non recuperabili: nascosti da tutte le viste CRM e dal Diario, ma conservati al 100% in archivio ed export CSV con colonne pagamenti locali', async () => {
  resetAllStores();
  const now = new Date('2026-12-13T18:00:00.000Z');

  // Record visibili: 1 ordine pagato (da pagare al locale), 1 ordine pagato (già pagato al locale), 1 ordine rimborsato, 1 pagamento fallito, 1 checkout recuperabile, 1 carrello recuperabile
  const paidToPay = makeOrder('NLM-SP-VIS-TOPAY');
  const paidDone = makeOrder('NLM-SP-VIS-PAID', {
    fulfillment: {
      status: 'acquistato_da_inviare',
      supplierCostCents: 41000,
      venuePayoutStatus: 'paid',
      venuePaidAt: '2026-12-13T17:00:00.000Z',
      updatedAt: '2026-12-13T17:00:00.000Z',
    },
  });
  const refunded = makeOrder('NLM-SP-VIS-REFUND', {
    status: 'cancelled',
    paidAt: '2026-12-12T10:00:00.000Z',
    stripe: { refundedCents: 60000, refundedAt: '2026-12-12T12:00:00.000Z' },
  });
  const failed = makeOrder('NLM-SP-VIS-FAIL', {
    status: 'payment_failed',
    paidAt: null,
    customer: { ...paidToPay.customer, email: 'fail.user@gmail.com', whatsapp: '+393401112233' },
  });
  const recCheckout = makeOrder('NLM-SP-VIS-REC', {
    status: 'awaiting_payment',
    paidAt: null,
    createdAt: '2026-12-13T15:00:00.000Z',
    updatedAt: '2026-12-13T15:00:00.000Z',
    customer: { ...paidToPay.customer, email: 'rec.checkout@gmail.com', whatsapp: '+393402223344' },
  });
  const recCart = makeCart('b'.repeat(32), {
    createdAt: '2026-12-13T16:00:00.000Z',
    updatedAt: '2026-12-13T16:05:00.000Z',
    customer: {
      fullName: 'Sara Recuperabile',
      email: 'sara.rec@gmail.com',
      whatsapp: '+393403334455',
    },
  });

  // Record NON recuperabili (da nascondere dalla UI ma tenere nei dati):
  // 1) Carrello senza alcun contatto (missing_contact)
  const unrecCartNoContact = makeCart('c'.repeat(32), {
    stage: 'cart',
    customer: undefined,
  });
  // 2) Checkout scaduto oltre i 7 giorni (window_7d_expired)
  const unrecOrderExpired7d = makeOrder('NLM-SP-UNREC-OLD', {
    status: 'expired',
    paidAt: null,
    createdAt: '2026-11-20T10:00:00.000Z',
    updatedAt: '2026-11-20T10:00:00.000Z',
    customer: { ...paidToPay.customer, email: 'old.expired@gmail.com', whatsapp: '+393404445566' },
  });
  // 3) Checkout segnato manualmente come non recuperabile
  const unrecOrderManual = makeOrder('NLM-SP-UNREC-MAN', {
    status: 'awaiting_payment',
    paidAt: null,
    createdAt: '2026-12-13T14:00:00.000Z',
    updatedAt: '2026-12-13T14:00:00.000Z',
    customer: { ...paidToPay.customer, email: 'manual.unrec@gmail.com', whatsapp: '+393405556677' },
  });

  for (const o of [paidToPay, paidDone, refunded, failed, recCheckout, unrecOrderExpired7d, unrecOrderManual]) {
    await saveOrder(o);
  }
  await upsertCartDraft(recCart);
  await upsertCartDraft(unrecCartNoContact);
  await setCheckoutMarkedUnrecoverable(targetKeyForOrder(unrecOrderManual.id), true, 'Chiuso da test');

  const allOrders = [paidToPay, paidDone, refunded, failed, recCheckout, unrecOrderExpired7d, unrecOrderManual];
  const allCarts = [recCart, unrecCartNoContact];
  const recoveryState = await readAbandonedRecoveryState();
  const crmDatabase = await readCrmDatabase();
  const recovery = classifyEcommerceRecovery({
    orders: allOrders,
    carts: allCarts,
    crmDatabase,
    recoveryState,
    now,
  });

  // Predicati di filtro visivo
  assert.equal(isHiddenUnrecoverableOrder(paidToPay, recovery), false);
  assert.equal(isHiddenUnrecoverableOrder(paidDone, recovery), false);
  assert.equal(isHiddenUnrecoverableOrder(refunded, recovery), false);
  assert.equal(isHiddenUnrecoverableOrder(failed, recovery), false);
  assert.equal(isHiddenUnrecoverableOrder(recCheckout, recovery), false);
  assert.equal(isHiddenUnrecoverableOrder(unrecOrderExpired7d, recovery), true);
  assert.equal(isHiddenUnrecoverableOrder(unrecOrderManual, recovery), true);

  assert.equal(isHiddenUnrecoverableCart(recCart, recovery), false);
  assert.equal(isHiddenUnrecoverableCart(unrecCartNoContact, recovery), true);

  // I dati restano integralmente salvati nello store
  assert.ok(await getOrderById(unrecOrderExpired7d.id));
  assert.ok(await getOrderById(unrecOrderManual.id));
  assert.ok(await getCartDraftById(unrecCartNoContact.cartSessionId));

  // Diario con excludeUnrecoverableAbandoned: true esclude i non recuperabili e mantiene i recuperabili e i pagati
  const customers = buildCustomer360List(allOrders, allCarts, [], now);
  const diaryEvents = buildDiaryEvents({
    orders: allOrders,
    carts: allCarts,
    customers,
    profiles: [],
    recoveryState,
    contactBlocks: null,
    sinceIso: '',
    recovery,
    excludeUnrecoverableAbandoned: true,
  });
  assert.ok(diaryEvents.some((e) => e.orderId === paidToPay.id));
  assert.ok(diaryEvents.some((e) => e.orderId === recCheckout.id));
  assert.ok(diaryEvents.some((e) => e.id.startsWith(`carrello:${recCart.cartSessionId}:`)));
  assert.equal(diaryEvents.some((e) => e.orderId === unrecOrderExpired7d.id), false);
  assert.equal(diaryEvents.some((e) => e.orderId === unrecOrderManual.id), false);
  assert.equal(diaryEvents.some((e) => e.id.startsWith(`carrello:${unrecCartNoContact.cartSessionId}:`)), false);

  // Export CSV completo conserva i record non recuperabili nei dati esportati + espone le 3 colonne Venue Payout
  const fullCsvRes = await ecommerceExportRoute.GET(
    new Request('https://nightlifemilan.com/it/crm/ecommerce-export'),
    { params: Promise.resolve({ locale: 'it' }) },
  );
  assert.equal(fullCsvRes.status, 200);
  const fullCsv = await fullCsvRes.text();
  assert.ok(fullCsv.includes('"Venue Payout Status"'));
  assert.ok(fullCsv.includes('"Venue Amount EUR"'));
  assert.ok(fullCsv.includes('"Venue Paid At"'));
  assert.ok(fullCsv.includes(unrecOrderExpired7d.id));
  assert.ok(fullCsv.includes(unrecOrderManual.id));
  assert.ok(fullCsv.includes('UNRECOVERABLE_PRE_CHECKOUT_CART'));
  assert.ok(fullCsv.includes(`CART-${unrecCartNoContact.cartSessionId.slice(0, 10).toUpperCase()}`));
  assert.ok(fullCsv.includes(paidToPay.id));
  assert.ok(fullCsv.includes(paidDone.id));

  // Export CSV filtrato per sub=venue_to_pay restituisce solo gli ordini ancora da pagare ai locali
  const toPayCsvRes = await ecommerceExportRoute.GET(
    new Request('https://nightlifemilan.com/it/crm/ecommerce-export?vista=paid&sub=venue_to_pay'),
    { params: Promise.resolve({ locale: 'it' }) },
  );
  const toPayCsv = await toPayCsvRes.text();
  assert.ok(toPayCsv.includes(paidToPay.id));
  assert.equal(toPayCsv.includes(paidDone.id), false);
});

test('Casi reali 13 dic 2026: fee miste cena+tavolo (Simone Ambrosini), sola prenotazione inglese puro guadagno (Lubos) e blocco accountingEditedAt su sync Stripe', () => {
  // 1) Ordine misto Stripe: Tavolo Silver 640€ + Fee per cena 100€ + Fee tavolo post cena 128€
  const mixed = buildExternalOrderFromStripe({
    session: {
      id: 'cs_live_mixed_ambrosini',
      created: 1_796_100_000,
      status: 'complete',
      payment_status: 'paid',
      amount_total: 86_800,
      currency: 'eur',
      livemode: true,
      customer_details: { name: 'Simone Ambrosini', email: 'simone@example.com', phone: '+393200628141' },
      metadata: { source: 'whatsapp_concierge', whatsapp: '393200628141', locale: "Philipp's", data_evento: '2026-12-11', persone: '5' },
      line_items: {
        data: [
          { description: 'Tavolo VIP Silver Club For Life', quantity: 1, amount_total: 64_000 },
          { description: 'Fee per cena (5 persone)', quantity: 1, amount_total: 10_000 },
          { description: 'Fee per tavolo post cena', quantity: 1, amount_total: 12_800 },
        ],
      },
    },
  });
  assert.ok(mixed);
  assert.equal(mixed.subtotalBaseCents, 64_000);
  assert.equal(mixed.feeCents, 22_800);
  assert.equal(resolveOrderVenuePayout(mixed).amountCents, 64_000);
  assert.equal(effectiveOrderAgencyFeeCents(mixed), 22_800);

  // Se l'ordine era su riga unica e viene rettificato a mano con accountingEditedAt, mergeExternalOrder non sovrascrive la ripartizione
  const singleLineFresh = buildExternalOrderFromStripe({
    session: {
      id: 'cs_live_single_ambrosini',
      created: 1_796_100_000,
      status: 'complete',
      payment_status: 'paid',
      amount_total: 86_800,
      currency: 'eur',
      livemode: true,
      customer_details: { name: 'Simone Ambrosini', email: 'simone@example.com' },
      metadata: { source: 'whatsapp_concierge', whatsapp: '393200628141', locale: "Philipp's" },
      line_items: {
        data: [{ description: "Philipp's Cena + Tavolo Post Cena", quantity: 1, amount_total: 86_800 }],
      },
    },
  })!;
  const correctedExisting: SinglePassOrder = {
    ...singleLineFresh,
    subtotalBaseCents: 64_000,
    feeCents: 22_800,
    feeIncludedInLineItems: false,
    accountingEditedAt: '2026-12-13T22:30:00.000Z',
    fulfillment: { status: 'da_acquistare', supplierCostCents: 64_000, updatedAt: '2026-12-13T22:30:00.000Z' },
  };
  const merged = mergeExternalOrder(correctedExisting, singleLineFresh);
  assert.equal(merged.subtotalBaseCents, 64_000);
  assert.equal(merged.feeCents, 22_800);
  assert.equal(resolveOrderVenuePayout(merged).amountCents, 64_000);
  assert.equal(effectiveOrderAgencyFeeCents(merged), 22_800);

  // 2) Ordine estero in inglese di sola prenotazione (es. Lubos, SK, English, gruppo con Table Reservation / Reservation Fee)
  const lubos = buildExternalOrderFromStripe({
    session: {
      id: 'cs_live_lubos_sk',
      created: 1_796_200_000,
      status: 'complete',
      payment_status: 'paid',
      amount_total: 18_000,
      currency: 'eur',
      livemode: true,
      customer_details: { name: 'Lubos', email: 'garabiklubos@gmail.com', phone: '+421944552384', address: { country: 'SK' } },
      metadata: { source: 'whatsapp_concierge', whatsapp: '421944552384', lingua: 'en', persone: '6', locale: 'Terrazza Duomo 21' },
      line_items: {
        data: [{ description: 'Table Reservation (Pay at Venue)', quantity: 1, amount_total: 18_000 }],
      },
    },
  });
  assert.ok(lubos);
  assert.equal(isReservationOnlyOrder(lubos), true);
  assert.equal(resolveOrderVenuePayout(lubos).status, 'not_applicable');
  assert.equal(resolveOrderVenuePayout(lubos).amountCents, 0);
  assert.equal(effectiveOrderAgencyFeeCents(lubos), 18_000);

  // 3) Payload identico a Simone Ambrosini in produzione: 5 x 30€ "Prenotazione cena Philipp's (30 € a persona)" + 640€ Tavolo Silver + 128€ fee = 918€
  const ambrosiniReal = buildExternalOrderFromStripe({
    session: {
      id: 'cs_live_ambrosini_real_918',
      created: 1_796_150_000,
      status: 'complete',
      payment_status: 'paid',
      amount_total: 91_800,
      currency: 'eur',
      livemode: true,
      customer_details: { name: 'Simone Ambrosini', email: 'ambrosini@studioapa.com', phone: '+393200628141' },
      metadata: {
        source: 'whatsapp_concierge',
        whatsapp: '393200628141',
        locale: "PHILIPP'S",
        data_evento: '11/12/2026',
        evento: 'CLUB FOR LIFE',
        persone: '5',
      },
      line_items: {
        data: [
          { description: "Prenotazione cena Philipp's (30 € a persona)", quantity: 5, amount_total: 15_000 },
          { description: 'Tavolo Silver dopocena · spending budget da consumare in serata', quantity: 1, amount_total: 64_000 },
          { description: 'Servizio di Conciergerie & Transaction Fees (20%)', quantity: 1, amount_total: 12_800 },
        ],
      },
    },
  });
  assert.ok(ambrosiniReal);
  assert.equal(ambrosiniReal.subtotalBaseCents, 64_000);
  assert.equal(ambrosiniReal.feeCents, 27_800);
  assert.equal(resolveOrderVenuePayout(ambrosiniReal).amountCents, 64_000);
  assert.equal(effectiveOrderAgencyFeeCents(ambrosiniReal), 27_800);

  // 4) Payload identico a Luboš Garabik in produzione: titolo con "TAVOLO GOLD" ma sole fee pagate online (320€) e budget 1.280€ da pagare al locale
  const lubosReal = buildExternalOrderFromStripe({
    session: {
      id: 'cs_live_lubos_real_320',
      created: 1_797_090_958,
      status: 'complete',
      payment_status: 'paid',
      amount_total: 32_000,
      currency: 'eur',
      livemode: true,
      customer_details: { name: 'Luboš Garabik', email: 'Garabiklubos@gmail.com', phone: '+421944552384', address: { country: 'SK' } },
      metadata: {
        source: 'whatsapp_concierge',
        whatsapp: '421944552384',
        lingua: 'en',
        locale: "PHILIPP'S MILANO",
        data_evento: '12/12/2026',
        persone: '2',
        prenotazione_fissa: 'true',
        prodotto: "PHILIPP'S MILANO · CENA 2 + TAVOLO GOLD · 12/12/2026",
        prenotazione_da_fare:
          "PHILIPP'S MILANO · sabato 12/12/2026 · CENA 2 + TAVOLO GOLD · Luboš Garabik · 2 persone · arrivo ore 20:30 · online pagate solo le fee, budget tavolo 1.280 € e cena da pagare al locale",
      },
      line_items: {
        data: [
          { description: "Servizio Concierge & Booking · Cena Philipp's", quantity: 2, amount_total: 6_400 },
          { description: 'Servizio di Conciergerie & Transaction Fees (20%)', quantity: 1, amount_total: 25_600 },
        ],
      },
    },
  });
  assert.ok(lubosReal);
  assert.equal(lubosReal.subtotalBaseCents, 0);
  assert.equal(lubosReal.feeCents, 32_000);
  assert.equal(isReservationOnlyOrder(lubosReal), true);
  assert.equal(resolveOrderVenuePayout(lubosReal).status, 'not_applicable');
  assert.equal(resolveOrderVenuePayout(lubosReal).amountCents, 0);
  assert.equal(effectiveOrderAgencyFeeCents(lubosReal), 32_000);

  // 5) Isolamento assoluto di /crm e /analytics dalla shell pubblica e da GlobalSearch (?q= non apre mai pagine del sito)
  assert.equal(isInternalAdminPath('/crm'), true);
  assert.equal(isInternalAdminPath('/it/crm'), true);
  assert.equal(isInternalAdminPath('/it/crm/clienti'), true);
  assert.equal(isInternalAdminPath('/en/crm/customer/cust_123'), true);
  assert.equal(isInternalAdminPath('/analytics'), true);
  assert.equal(isInternalAdminPath('/it/analytics'), true);
  assert.equal(isInternalAdminPath('/it'), false);
  assert.equal(isInternalAdminPath('/it/locali/voya-rooftop-milan'), false);
  assert.equal(isInternalAdminPath('/it/single-pass'), false);
});
