// Diario del CRM (Fase 1, 6 dic 2026): fatti ricavati da ordini, carrelli, profili, stato del recupero e
// registro dei blocchi. Solo funzioni pure: nessuna lettura, nessun servizio esterno. Dati tutti finti.
import assert from 'node:assert/strict';
import test from 'node:test';
import type { AbandonedRecoveryStateDoc } from '../lib/crmAbandonedRecovery';
import type { ContactBlockDoc, ContactBlocks } from '../lib/crmConsent';
import {
  buildCustomer360List,
  emptyProfile,
  mergeCustomerIndexEntries,
  profileIndexEntry,
  type CrmCustomerIndexEntry,
  type CrmCustomerProfile,
} from '../lib/crmCustomer360';
import {
  DIARY_PROFILE_CAP,
  buildDiaryEvents,
  capDiaryEvents,
  diaryHref,
  diaryTimeLabel,
  diaryWindowStart,
  filterDiaryEvents,
  fulfillmentQueues,
  groupDiaryByDay,
  isDiaryHome,
  parseDiaryParams,
  selectDiaryProfileIds,
  type BuildDiaryInput,
  type DiaryEvent,
} from '../lib/crmDiary';
import { customerIdForIdentity } from '../lib/crmIdentity';
import type { AbandonedCartRecord, SinglePassOrder } from '../lib/single-pass/types';

const NOW = new Date('2026-12-06T10:00:00.000Z');
const EMAIL = 'cliente.prova@example.com';
const PHONE = '393330000001';
const CUSTOMER_ID = customerIdForIdentity(EMAIL, PHONE, 'x');

function order(id: string, over: Partial<SinglePassOrder> = {}): SinglePassOrder {
  return {
    id,
    accessPin: 'ABC123',
    memberId: 'mbr_test',
    status: 'awaiting_payment',
    createdAt: '2026-12-05T10:00:00.000Z',
    updatedAt: '2026-12-05T10:00:00.000Z',
    paidAt: null,
    locale: 'it',
    customer: { fullName: 'Cliente Prova', email: EMAIL, whatsapp: `+${PHONE}`, age: 30, spokenLanguages: ['Italiano'] },
    items: [
      {
        skuId: 'sku-prova',
        venueId: 'justme',
        venueName: 'Locale di prova',
        eventSlug: 'evento-di-prova',
        category: 'club-entry',
        title: 'Ingresso',
        arrivalTime: '23:00',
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
    fxTimestamp: '2026-12-05T10:00:00.000Z',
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

function cart(id: string, over: Partial<AbandonedCartRecord> = {}): AbandonedCartRecord {
  return {
    cartSessionId: id,
    stage: 'cart',
    createdAt: '2026-12-05T09:00:00.000Z',
    updatedAt: '2026-12-05T09:00:00.000Z',
    convertedOrderId: null,
    clearedAt: null,
    locale: 'it',
    items: order('NLM-X').items,
    venueIds: ['justme'],
    channels: ['venue'],
    itemSummary: '2 × Ingresso',
    totalHeadcount: 2,
    subtotalBaseCents: 50000,
    feeCents: 10000,
    totalCents: 60000,
    presentmentCurrency: 'EUR',
    presentmentTotalMinor: 60000,
    customer: { fullName: 'Cliente Prova', email: EMAIL, whatsapp: `+${PHONE}` } as AbandonedCartRecord['customer'],
    ...over,
  };
}

function profile(over: Partial<CrmCustomerProfile> = {}): CrmCustomerProfile {
  return { ...emptyProfile(CUSTOMER_ID, '2026-12-01T08:00:00.000Z'), emails: [EMAIL], phones: [PHONE], fullName: 'Cliente Prova', ...over };
}

function build(input: Partial<BuildDiaryInput> & { profiles?: CrmCustomerProfile[] }): DiaryEvent[] {
  const orders = input.orders || [];
  const carts = input.carts || [];
  const profiles = input.profiles || [];
  const index = profiles.map((p) => profileIndexEntry(p));
  const customers = input.customers || buildCustomer360List(orders, carts, index, NOW);
  return buildDiaryEvents({
    orders,
    carts,
    customers,
    profiles,
    recoveryState: input.recoveryState || null,
    contactBlocks: input.contactBlocks || null,
    sinceIso: input.sinceIso ?? '',
    onlyCustomerId: input.onlyCustomerId,
    includeCardEvents: input.includeCardEvents,
  });
}

const kinds = (events: DiaryEvent[], kind: DiaryEvent['kind']) => events.filter((e) => e.kind === kind);

test('1 · ordine pagato con Stripe: un solo «Pagamento» con importo, più il link inviato', () => {
  const events = build({
    orders: [
      order('NLM-PAGATO', {
        status: 'paid',
        salesSource: 'stripe_payment_link',
        paidAt: '2026-12-05T12:00:00.000Z',
        stripe: { linkCreatedAt: '2026-12-05T11:00:00.000Z' },
      }),
    ],
  });
  const paid = kinds(events, 'pagamento');
  assert.equal(paid.length, 1);
  assert.equal(paid[0].amountCents, 60000);
  assert.equal(paid[0].label, 'Pagamento');
  assert.equal(paid[0].customerId, CUSTOMER_ID);
  assert.equal(paid[0].orderId, 'NLM-PAGATO');
  assert.equal(kinds(events, 'link_inviato').length, 1);
  assert.equal(kinds(events, 'ordine_sito').length, 0);
});

test('2 · due righe di bonifico: due «Bonifico», nessun «Pagamento» doppio', () => {
  const events = build({
    orders: [
      order('NLM-BONIFICO', {
        status: 'paid',
        salesSource: 'whatsapp_concierge_stripe',
        paidAt: '2026-12-04T12:00:00.000Z',
        bankTransfer: {
          kind: 'saldo',
          amountCents: 30000,
          totalReceivedCents: 60000,
          balanceDueCents: 0,
          receivedAt: '2026-12-04T12:00:00.000Z',
          recordedAt: '2026-12-04T12:00:00.000Z',
          history: [
            { kind: 'acconto', amountCents: 30000, receivedAt: '2026-12-03T12:00:00.000Z', recordedAt: '2026-12-03T12:05:00.000Z' },
            { kind: 'saldo', amountCents: 30000, receivedAt: '2026-12-04T12:00:00.000Z', recordedAt: '2026-12-04T12:05:00.000Z' },
          ],
        },
      }),
    ],
  });
  const transfers = kinds(events, 'bonifico');
  assert.equal(transfers.length, 2);
  assert.deepEqual(transfers.map((e) => e.amountCents), [30000, 30000]);
  assert.match(transfers[0].text, /^Saldo ricevuto/);
  assert.match(transfers[1].text, /^Acconto ricevuto/);
  assert.equal(kinds(events, 'pagamento').length, 0);
});

test('3 · rimborso, link scaduto, pagamento non riuscito, documento, arrivo, biglietti inviati', () => {
  const events = build({
    orders: [
      order('NLM-RIMB', {
        status: 'cancelled',
        paidAt: '2026-12-01T10:00:00.000Z',
        stripe: { refundedAt: '2026-12-02T10:00:00.000Z', refundedCents: 60000 },
      }),
      order('NLM-SCAD', { status: 'expired', salesSource: 'stripe_payment_link', stripe: { expiresAt: '2026-12-03T10:00:00.000Z' } }),
      order('NLM-SCAD-SENZA', { status: 'expired', salesSource: 'stripe_payment_link' }),
      order('NLM-FALL', {
        status: 'payment_failed',
        paymentFailures: [{ at: '2026-12-04T10:00:00.000Z', message: 'Carta rifiutata', source: 'webhook' }],
      }),
      order('NLM-LAVORO', {
        status: 'paid',
        paidAt: '2026-12-01T10:00:00.000Z',
        documents: [
          {
            id: 'doc1',
            orderId: 'NLM-LAVORO',
            customerId: CUSTOMER_ID,
            filename: 'biglietto.pdf',
            contentType: 'application/pdf',
            sizeBytes: 10,
            blobPathname: 'x',
            uploadedAt: '2026-12-05T08:00:00.000Z',
          },
        ],
        fulfillment: { status: 'inviato_cliente', sentToCustomerAt: '2026-12-05T09:00:00.000Z', updatedAt: '2026-12-05T09:00:00.000Z' },
        operational: { arrival: { status: 'arrived', at: '2026-12-05T23:00:00.000Z', by: 'staff' }, updatedAt: '2026-12-05T23:00:00.000Z' },
      }),
    ],
  });
  assert.equal(kinds(events, 'rimborso').length, 1);
  assert.equal(kinds(events, 'rimborso')[0].amountCents, 60000);
  assert.equal(kinds(events, 'link_scaduto').length, 1, 'scaduto solo con la data di scadenza');
  assert.equal(kinds(events, 'pagamento_fallito').length, 1);
  assert.match(kinds(events, 'pagamento_fallito')[0].text, /Carta rifiutata/);
  assert.equal(kinds(events, 'documento').length, 1);
  assert.equal(kinds(events, 'biglietti_inviati').length, 1);
  assert.equal(kinds(events, 'arrivo').length, 1);
  assert.match(kinds(events, 'arrivo')[0].text, /^Arrivato/);
});

test('4 · recupero: una riga per cliente e giorno, nessun doppione dalle comunicazioni recovery_', () => {
  const o = order('NLM-RECUP', { status: 'awaiting_payment' });
  const recoveryState: AbandonedRecoveryStateDoc = {
    version: 1,
    updatedAt: NOW.toISOString(),
    optedOutEmails: {},
    optedOutPhones: {},
    records: {
      'ord:NLM-RECUP': {
        targetKey: 'ord:NLM-RECUP',
        kind: 'order',
        targetId: 'NLM-RECUP',
        customerKey: CUSTOMER_ID,
        steps: {
          step_1_15m: { stepId: 'step_1_15m', at: '2026-12-05T10:15:00.000Z', emailOutcome: 'sent', whatsappOutcome: 'queued' },
          step_2_6h: { stepId: 'step_2_6h', at: '2026-12-05T16:00:00.000Z', emailOutcome: 'skipped_blocked', whatsappOutcome: 'skipped_blocked' },
        },
      },
    } as unknown as AbandonedRecoveryStateDoc['records'],
  };
  const p = profile({
    communications: [
      { id: 'c1', at: '2026-12-05T10:15:00.000Z', channel: 'email', template: 'recovery_step_1', to: EMAIL, text: 'x', documentIds: [], outcome: 'sent' },
    ],
  });
  const events = build({ orders: [o], profiles: [p], recoveryState });
  const rec = kinds(events, 'recupero');
  assert.equal(rec.length, 1);
  assert.equal(rec[0].text, 'Recupero carrello: 1 sollecito inviato, 1 saltato');
  assert.equal(rec[0].group, 'automatico');
  assert.equal(kinds(events, 'messaggio').length, 0, 'gli invii del recupero non si ripetono');
});

test('5 · note, messaggi e fase dal profilo; attività doppie e di scheda escluse dalla home', () => {
  const p = profile({
    notes: [{ id: 'n1', at: '2026-12-05T11:00:00.000Z', text: 'Vuole un tavolo vicino alla pista' }],
    communications: [
      { id: 'c1', at: '2026-12-05T12:00:00.000Z', channel: 'whatsapp', template: 'biglietti', to: PHONE, text: 'x', documentIds: [], outcome: 'queued' },
      { id: 'c2', at: '2026-12-05T12:30:00.000Z', channel: 'email', template: 'sconosciuto', to: EMAIL, text: 'x', documentIds: [], outcome: 'failed' },
    ],
    activity: [
      { at: '2026-12-05T13:00:00.000Z', kind: 'lead', text: 'Lavorazione lead: preventivo inviato' },
      { at: '2026-12-05T13:10:00.000Z', kind: 'lead', text: 'Lead inserito a mano dal CRM' },
      { at: '2026-12-05T13:20:00.000Z', kind: 'pagamento', text: 'Ordine X: bonifico saldo' },
      { at: '2026-12-05T13:30:00.000Z', kind: 'documento', text: 'Documento caricato' },
      { at: '2026-12-05T13:40:00.000Z', kind: 'anagrafica', text: 'Anagrafica modificata dallo staff' },
      { at: '2026-12-05T13:50:00.000Z', kind: 'modalita', text: 'Ordine X impostato come sola prenotazione' },
      { at: '2026-12-05T14:00:00.000Z', kind: 'consensi', text: 'Contatti consentiti: nessun blocco' },
      { at: '2026-12-05T14:10:00.000Z', kind: 'consensi', text: 'Contatti consentiti: niente email' },
    ],
  });
  const events = build({ profiles: [p] });
  assert.equal(kinds(events, 'nota').length, 1);
  const messages = kinds(events, 'messaggio');
  assert.equal(messages.length, 2);
  assert.equal(messages.find((m) => m.label === 'WhatsApp')?.text, 'Invio biglietti e dettagli ingresso: in coda');
  assert.equal(messages.find((m) => m.label === 'Email')?.text, 'Messaggio: non riuscito');
  assert.deepEqual(kinds(events, 'fase').map((e) => e.text), ['Fase: Preventivo inviato']);
  assert.equal(kinds(events, 'scheda').length, 0, 'anagrafica solo nello Storico');
  assert.equal(kinds(events, 'lavorazione').length, 1, 'modalità di lavorazione');
  assert.equal(kinds(events, 'blocco').length, 1, 'solo il blocco tolto');
  assert.ok(!events.some((e) => /bonifico saldo|Documento caricato/.test(e.text)), 'attività doppie degli ordini ignorate');

  const withCard = build({ profiles: [p], includeCardEvents: true });
  assert.equal(kinds(withCard, 'scheda').length, 1);
});

test('5b · ultimo contatto su WhatsApp e link senza ordine dal profilo del Concierge', () => {
  const p = profile({
    source: 'whatsapp',
    conciergeLead: {
      firstContactAt: '2026-12-04T09:00:00.000Z',
      lastContactAt: '2026-12-05T21:00:00.000Z',
      lastMessage: '',
      request: 'Locale: Locale di prova · Persone: 4',
      stripeLinks: [
        { id: 'plink_senza_ordine', amountCents: 40000, product: 'Tavolo', createdAt: '2026-12-05T20:00:00.000Z' },
        { id: 'plink_con_ordine', amountCents: 60000, product: 'Ingresso', createdAt: '2026-12-05T19:00:00.000Z' },
      ],
    },
  });
  const o = order('NLM-CONCIERGE', { salesSource: 'whatsapp_concierge_stripe', stripe: { paymentLinkId: 'plink_con_ordine', linkCreatedAt: '2026-12-05T19:00:00.000Z' } });
  const events = build({ orders: [o], profiles: [p] });
  const contact = kinds(events, 'contatto_whatsapp');
  assert.equal(contact.length, 1);
  assert.equal(contact[0].label, 'Ultimo contatto su WhatsApp');
  assert.equal(contact[0].group, 'clienti');
  assert.match(contact[0].text, /^Chiede: Locale/);
  const links = kinds(events, 'link_inviato');
  assert.equal(links.length, 2, 'un link dall\'ordine e uno senza ordine');
  assert.ok(links.some((l) => l.amountCents === 40000));
  assert.equal(kinds(events, 'lead_nuovo').length, 1, 'nuovo lead dalla data dell\'indice');
});

test('6 · blocchi dal registro: la semina non è un fatto', () => {
  const doc = (value: string, sources: ContactBlockDoc['sources']): ContactBlockDoc => ({ kind: 'phone', value, sources });
  const contactBlocks: ContactBlocks = {
    phones: new Map([
      [PHONE, doc(PHONE, [{ source: 'operator', level: 'doNotContact', at: '2026-12-05T15:00:00.000Z' }])],
      ['393330000002', doc('393330000002', [{ source: 'seed', level: 'doNotContact', at: '2026-12-05T15:00:00.000Z' }])],
      ['393330000003', doc('393330000003', [{ source: 'unsubscribe-link', level: 'noReminders', at: '2026-12-05T16:00:00.000Z' }])],
    ]),
    emails: new Map(),
  };
  const events = build({ orders: [order('NLM-B')], contactBlocks });
  const blocks = kinds(events, 'blocco');
  assert.equal(blocks.length, 2);
  const own = blocks.find((b) => b.customerId === CUSTOMER_ID);
  assert.ok(own);
  assert.match(own.text, /mai contattare/);
  const stranger = blocks.find((b) => b.customerId === null);
  assert.equal(stranger?.customerName, '+393330000003');
});

test('7 · ordine dal più recente, taglio a sinceIso, solo un cliente', () => {
  const other = order('NLM-ALTRO', {
    customer: { fullName: 'Altra Persona', email: 'altra.persona@example.com', whatsapp: '+393330000009', age: 30, spokenLanguages: [] },
    createdAt: '2026-12-05T18:00:00.000Z',
  });
  const old = order('NLM-VECCHIO', { createdAt: '2026-11-01T10:00:00.000Z' });
  const recent = order('NLM-RECENTE', { createdAt: '2026-12-05T17:00:00.000Z' });
  const all = build({ orders: [old, recent, other] });
  for (let i = 1; i < all.length; i += 1) assert.ok(all[i - 1].at >= all[i].at);
  assert.equal(all[0].orderId, 'NLM-ALTRO');
  const since = build({ orders: [old, recent, other], sinceIso: '2026-12-01T00:00:00.000Z' });
  assert.ok(!since.some((e) => e.orderId === 'NLM-VECCHIO'));
  const only = build({ orders: [old, recent, other], onlyCustomerId: CUSTOMER_ID });
  assert.ok(only.length >= 2 && only.every((e) => e.customerId === CUSTOMER_ID));
  assert.equal(new Set(all.map((e) => e.id)).size, all.length, 'id unici');
});

test('8 · filtri: Importanti toglie solo gli automatici', () => {
  const events = build({
    orders: [order('NLM-SITO'), order('NLM-PAG', { status: 'paid', paidAt: '2026-12-05T12:00:00.000Z', salesSource: 'stripe_other' })],
    carts: [cart('c'.repeat(32))],
  });
  assert.ok(events.some((e) => e.group === 'automatico'));
  assert.ok(filterDiaryEvents(events, 'importanti').every((e) => e.group !== 'automatico'));
  assert.equal(filterDiaryEvents(events, 'tutto').length, events.length);
  assert.ok(filterDiaryEvents(events, 'pagamenti').every((e) => e.group === 'pagamenti'));
  assert.ok(filterDiaryEvents(events, 'automatico').some((e) => e.kind === 'carrello'));
  assert.ok(filterDiaryEvents(events, 'automatico').some((e) => e.kind === 'ordine_sito'));
});

test('9 · giorni di Roma: 23:30 UTC è già il giorno dopo; etichette Oggi e Ieri', () => {
  const mk = (at: string): DiaryEvent => ({
    id: at, at, hasTime: true, kind: 'nota', group: 'clienti', label: 'Nota', text: 'x', tone: 'muted', customerId: null, customerName: 'x',
  });
  const groups = groupDiaryByDay([mk('2026-12-05T23:30:00.000Z'), mk('2026-12-05T10:00:00.000Z'), mk('2026-12-03T10:00:00.000Z')], NOW);
  assert.deepEqual(groups.map((g) => g.dayKey), ['2026-12-06', '2026-12-05', '2026-12-03']);
  assert.deepEqual(groups.map((g) => g.label), ['Oggi', 'Ieri', 'giovedì 3 dicembre']);
  assert.equal(diaryTimeLabel(mk('2026-12-05T23:30:00.000Z')), '00:30');
  assert.equal(diaryTimeLabel({ at: '2026-12-05T12:00:00.000Z', hasTime: false }), '');
  // Mezzanotte di Roma di 6 giorni fa (inverno: UTC+1).
  assert.equal(diaryWindowStart(NOW, 7), '2026-11-29T23:00:00.000Z');
  assert.equal(diaryWindowStart(new Date('2026-07-10T10:00:00.000Z'), 1), '2026-07-09T22:00:00.000Z');
});

test('10 · parseDiaryParams: valori non validi tornano a Importanti e 7 giorni', () => {
  assert.deepEqual(parseDiaryParams({}), { tipo: 'importanti', giorni: 7 });
  assert.deepEqual(parseDiaryParams({ tipo: 'boh', giorni: '9' }), { tipo: 'importanti', giorni: 7 });
  assert.deepEqual(parseDiaryParams({ tipo: 'pagamenti', giorni: '30' }), { tipo: 'pagamenti', giorni: 30 });
  assert.deepEqual(parseDiaryParams({ tipo: ['tutto'], giorni: '14' }), { tipo: 'importanti', giorni: 14 });
  assert.equal(diaryHref('/it/crm', {}), '/it/crm');
  assert.equal(diaryHref('/it/crm', { tipo: 'clienti', giorni: 14 }, 'giorno-2026-12-01'), '/it/crm?tipo=clienti&giorni=14#giorno-2026-12-01');
});

test('11 · isDiaryHome: solo senza parametri della lista, anche vuoti', () => {
  assert.equal(isDiaryHome({}), true);
  assert.equal(isDiaryHome({ tipo: 'pagamenti', giorni: '14' }), true);
  assert.equal(isDiaryHome({ vista: 'ecommerce' }), false);
  assert.equal(isDiaryHome({ q: '' }), false);
  assert.equal(isDiaryHome({ coda: 'tutti' }), false);
  assert.equal(isDiaryHome({ esito: 'ordine-eliminato' }), false);
  assert.equal(isDiaryHome({ sync: 'ok:1:0:0:0:0' }), false);
});

test('12 · selectDiaryProfileIds: tetto, null escluso, ripiego su lastContactAt e mai su updatedAt', () => {
  const entry = (id: string, over: Partial<CrmCustomerIndexEntry>): CrmCustomerIndexEntry => ({
    id, emails: [], phones: [], tags: [], updatedAt: '2026-12-06T09:00:00.000Z', createdAt: '2026-01-01T00:00:00.000Z', ...over,
  });
  const index: CrmCustomerIndexEntry[] = [
    entry('cust_0000000000000001', { lastActivityAt: '2026-12-05T10:00:00.000Z' }),
    entry('cust_0000000000000002', { lastActivityAt: null }),
    entry('cust_0000000000000003', { lastContactAt: '2026-12-04T10:00:00.000Z' }),
    entry('cust_0000000000000004', {}),
    entry('cust_0000000000000005', { lastActivityAt: '2026-11-01T10:00:00.000Z' }),
    entry('cust_0000000000000006', { lastActivityAt: null, lastContactAt: '2026-12-05T22:00:00.000Z' }),
  ];
  const all = selectDiaryProfileIds(index, '2026-12-01T00:00:00.000Z');
  assert.deepEqual(all.ids, ['cust_0000000000000006', 'cust_0000000000000001', 'cust_0000000000000003']);
  assert.equal(all.capped, false);
  const capped = selectDiaryProfileIds(index, '2026-12-01T00:00:00.000Z', 2);
  assert.deepEqual(capped.ids, ['cust_0000000000000006', 'cust_0000000000000001']);
  assert.equal(capped.capped, true);
  assert.equal(DIARY_PROFILE_CAP, 30);
});

test('13 · indice: lastActivityAt e language scritti e fusi', () => {
  const empty = profileIndexEntry(profile());
  assert.equal(empty.lastActivityAt, null, 'chiave presente e nulla senza fatti');
  const p = profile({
    language: '',
    notes: [{ id: 'n', at: '2026-12-03T10:00:00.000Z', text: 'x' }],
    activity: [{ at: '2026-12-04T10:00:00.000Z', kind: 'lead', text: 'x' }],
    conciergeLead: { language: 'en', firstContactAt: '2026-12-01T10:00:00.000Z', stripeLinks: [{ id: 'plink_x', createdAt: '2026-12-05T10:00:00.000Z' }] },
  });
  const e = profileIndexEntry(p);
  assert.equal(e.lastActivityAt, '2026-12-05T10:00:00.000Z');
  assert.equal(e.language, 'en');
  const merged = mergeCustomerIndexEntries([
    { ...e, id: 'cust_0000000000000001', language: undefined },
    { ...e, id: 'cust_0000000000000002', lastActivityAt: '2026-12-06T08:00:00.000Z', language: 'de' },
  ]);
  assert.equal(merged?.lastActivityAt, '2026-12-06T08:00:00.000Z');
  assert.equal(merged?.language, 'de');
  const legacy = mergeCustomerIndexEntries([{ id: 'cust_0000000000000003', emails: [], phones: [], tags: [], updatedAt: '', createdAt: '' }]);
  assert.ok(legacy && !('lastActivityAt' in legacy), 'voce vecchia resta senza chiave');
});

test('14 · nessun testo generato con tel:, parole tecniche o modelli grezzi', () => {
  const p = profile({
    communications: (['sent', 'queued', 'opened', 'failed', 'dry_run', 'skipped'] as const).map((outcome, i) => ({
      id: `c${i}`, at: `2026-12-05T1${i}:00:00.000Z`, channel: 'email' as const, template: i % 2 ? 'libero' : 'recovery_step_2', to: EMAIL, text: 'x', documentIds: [], outcome,
    })),
    activity: [{ at: '2026-12-05T10:00:00.000Z', kind: 'lead', text: 'Lavorazione lead: link stripe inviato' }],
  });
  const recoveryState = {
    version: 1, updatedAt: '', optedOutEmails: {}, optedOutPhones: {},
    records: {
      'ord:NLM-T': {
        targetKey: 'ord:NLM-T', kind: 'order', targetId: 'NLM-T', customerKey: CUSTOMER_ID,
        steps: { step_3_24h: { stepId: 'step_3_24h', at: '2026-12-05T10:00:00.000Z', emailOutcome: 'failed', whatsappOutcome: 'dry_run' } },
      },
    },
  } as unknown as AbandonedRecoveryStateDoc;
  const events = build({
    orders: [order('NLM-T', { status: 'paid', paidAt: '2026-12-05T10:00:00.000Z', salesSource: 'stripe_payment_link' })],
    carts: [cart('d'.repeat(32))],
    profiles: [p],
    recoveryState,
  });
  assert.ok(events.length > 5);
  for (const e of events) {
    for (const value of [e.label, e.kind === 'nota' ? '' : e.text]) {
      assert.ok(!/tel:|\bsent\b|\bqueued\b|\bdry_run\b|recovery_|\bskipped\b/.test(value), `testo vietato: ${value}`);
    }
  }
});

test('capDiaryEvents tiene i giorni interi più recenti; fulfillmentQueues conta le code', () => {
  const mk = (at: string, i: number): DiaryEvent => ({
    id: `${at}-${i}`, at, hasTime: true, kind: 'nota', group: 'clienti', label: 'Nota', text: 'x', tone: 'muted', customerId: null, customerName: 'x',
  });
  const events = [
    ...Array.from({ length: 3 }, (_, i) => mk('2026-12-06T09:00:00.000Z', i)),
    ...Array.from({ length: 3 }, (_, i) => mk('2026-12-05T09:00:00.000Z', i)),
  ];
  assert.deepEqual(capDiaryEvents(events, 6), { events, capped: false });
  const cut = capDiaryEvents(events, 4);
  assert.equal(cut.capped, true);
  assert.equal(cut.events.length, 3, 'il giorno che non entra per intero resta fuori');
  assert.equal(capDiaryEvents(events, 2).events.length, 2, 'il primo giorno da solo si taglia');

  const queues = fulfillmentQueues(
    [
      order('NLM-Q1', { status: 'paid', paidAt: '2026-12-05T10:00:00.000Z' }),
      order('NLM-Q2', {
        status: 'paid',
        paidAt: '2026-12-05T10:00:00.000Z',
        fulfillment: { status: 'acquistato_da_inviare', updatedAt: '2026-12-05T10:00:00.000Z' },
      }),
      order('NLM-Q3'),
    ],
    NOW,
  );
  assert.deepEqual([queues.toBuy.map((o) => o.id), queues.toSend.map((o) => o.id)], [['NLM-Q1'], ['NLM-Q2']]);
});
