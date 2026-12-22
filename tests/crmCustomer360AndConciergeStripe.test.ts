import assert from 'node:assert/strict';
import test from 'node:test';
import { groupCustomerIdentities, effectiveLeadStage } from '../lib/crmCustomer360';
import { createDocumentToken, sniffDocumentType, verifyDocumentToken } from '../lib/crmDocuments';
import { effectiveFulfillmentStatus, isOpsAlertSuppressed, netMarginCents } from '../lib/crmFulfillment';
import { customerIdForIdentity } from '../lib/crmIdentity';
import { normalizeSpokenLanguageToIso, renderTemplate, templateLangForLocale } from '../lib/crmMessageTemplates';
import { applyConciergeLeads, sendCustomerCommunication } from '../lib/crmOperations';
import { storeOrderDocument } from '../lib/crmDocuments';
import {
  completeWhatsappOutboxItem,
  enqueueWhatsappOutboxItem,
  leaseWhatsappOutbox,
} from '../lib/crmWhatsappOutbox';
import { isBlockedEmailRecipient } from '../lib/emailTransport';
import { parseEventDateToIso } from '../lib/eventDateParse';
import { clearMemoryStoreForTests, getOrderById, listCrmBlobPaths } from '../lib/single-pass/store';
import {
  buildExternalOrderFromStripe,
  describePaymentMethod,
  type StripeCheckoutSessionLike,
} from '../lib/single-pass/stripeExternalSales';
import { ingestCheckoutSession } from '../lib/single-pass/stripeExternalSync';

process.env.CRM_SESSION_SECRET = 'test-crm-session-secret-with-more-than-32-chars';
delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.SMTP_USER;
delete process.env.SMTP_PASS;
delete process.env.RESEND_API_KEY;

const nowSec = Math.floor(Date.now() / 1000);
const futureDate = new Date(Date.now() + 10 * 86_400_000).toISOString().slice(0, 10);

/** Payload reale del bot Concierge: nessun order_id, riga fee 20% separata, Apple Pay. */
function conciergeSession(overrides: Partial<StripeCheckoutSessionLike> = {}): StripeCheckoutSessionLike {
  return {
    id: 'cs_live_concierge_test_001',
    created: nowSec - 600,
    expires_at: nowSec + 80_000,
    status: 'complete',
    payment_status: 'paid',
    amount_total: 72_000,
    currency: 'eur',
    livemode: true,
    locale: 'it',
    url: null,
    customer_details: { email: 'Mario.Rossi@Example.com ', name: 'Mario Rossi', phone: '+39 333 111 2222', address: { country: 'IT' } },
    metadata: {
      whatsapp: '393331112222',
      cliente: 'Mario',
      prodotto: 'Tavolo VIP Just Me Capodanno',
      source: 'whatsapp_concierge',
      locale: 'Just Me Milano',
      evento: 'Capodanno 2027',
      data_evento: futureDate,
      persone: '6',
      lingua: 'it',
    },
    payment_intent: {
      id: 'pi_concierge_test_001',
      created: nowSec - 300,
      status: 'succeeded',
      amount: 72_000,
      currency: 'eur',
      metadata: { whatsapp: '393331112222' },
      latest_charge: {
        id: 'ch_concierge_test_001',
        created: nowSec - 300,
        receipt_url: 'https://pay.stripe.com/receipts/test',
        payment_method_details: {
          type: 'card',
          card: { brand: 'visa', last4: '4242', country: 'IT', wallet: { type: 'apple_pay' } },
        },
      },
    },
    line_items: {
      data: [
        { description: 'Tavolo VIP Just Me Capodanno', quantity: 1, amount_total: 60_000, price: { product: { name: 'Tavolo VIP Just Me Capodanno' } } },
        { description: 'Servizio di Conciergerie & Transaction Fees (20%)', quantity: 1, amount_total: 12_000, price: { product: { name: 'Servizio di Conciergerie & Transaction Fees (20%)' } } },
      ],
    },
    ...overrides,
  };
}

test('Concierge Stripe session without order_id becomes a CRM order with what/how/when', () => {
  const order = buildExternalOrderFromStripe({ session: conciergeSession() });
  assert.ok(order);
  assert.match(order.id, /^NLM-CONC-\d{8}-[A-F0-9]{6}$/);
  assert.equal(order.salesSource, 'whatsapp_concierge_stripe');
  assert.equal(order.status, 'paid');
  assert.equal(order.subtotalBaseCents, 60_000);
  assert.equal(order.feeCents, 12_000);
  assert.equal(order.feeRate, 0.2);
  assert.equal(order.totalCents, 72_000);
  assert.equal(order.items.length, 1, 'la riga fee non è un prodotto');
  assert.equal(order.eventDate, futureDate);
  assert.equal(order.totalHeadcount, 6);
  assert.equal(order.operational?.venueName, 'Just Me Milano');
  assert.equal(order.customer.whatsapp, '+393331112222');
  assert.equal(order.stripe?.paymentMethodLabel, 'Apple Pay · Visa •••• 4242 (IT)');
  assert.equal(order.stripe?.receiptUrl, 'https://pay.stripe.com/receipts/test');
  assert.equal(order.stripe?.dashboardUrl, 'https://dashboard.stripe.com/payments/pi_concierge_test_001');
  // Stesso oggetto Stripe, stesso ID: niente doppioni.
  assert.equal(buildExternalOrderFromStripe({ session: conciergeSession() })?.id, order.id);
});

test('a booking-fee-only concierge link is all concierge fee, never venue price (55 Milano, 4 dic 2026)', () => {
  const name = "55 MILANO · Booking fee – Tavolo d'appoggio 55 Milano · domenica 06/12/2026";
  const order = buildExternalOrderFromStripe({
    session: conciergeSession({
      amount_total: 3_000,
      line_items: { data: [{ description: name, quantity: 1, amount_total: 3_000, price: { product: { name } } }] },
    }),
  });
  assert.ok(order);
  assert.equal(order.subtotalBaseCents, 0, 'niente «Prezzo del locale»');
  assert.equal(order.feeCents, 3_000);
  assert.equal(order.totalCents, 3_000);
});

test('site checkout sessions are left to the existing order flow', () => {
  const site = conciergeSession({ client_reference_id: 'NLM-SP-20261130-ABC123', metadata: { order_id: 'NLM-SP-20261130-ABC123' } });
  assert.equal(buildExternalOrderFromStripe({ session: site }), null);
});

test('adaptive pricing totals are converted back to EUR cents without losing a cent', () => {
  const order = buildExternalOrderFromStripe({
    session: conciergeSession({
      currency: 'usd',
      amount_total: 78_000,
      currency_conversion: { amount_total: 72_000, source_currency: 'eur', fx_rate: '1.0833' },
      line_items: {
        data: [
          { description: 'Tavolo', quantity: 1, amount_total: 65_000 },
          { description: 'Servizio di Conciergerie & Transaction Fees (20%)', quantity: 1, amount_total: 13_000 },
        ],
      },
    }),
  });
  assert.ok(order);
  assert.equal(order.totalCents, 72_000);
  assert.equal(order.subtotalBaseCents + order.feeCents, 72_000);
  assert.equal(order.presentmentCurrency, 'USD');
  assert.equal(order.presentmentTotalMinor, 78_000);
});

test('payment method labels cover wallets and BNPL', () => {
  assert.equal(describePaymentMethod({ id: 'ch', payment_method_details: { type: 'klarna' } }).label, 'Klarna');
  assert.equal(
    describePaymentMethod({ id: 'ch', payment_method_details: { type: 'card', card: { brand: 'mastercard', last4: '1111', wallet: { type: 'google_pay' } } } }).label,
    'Google Pay · Mastercard •••• 1111',
  );
});

test('webhook ingestion is idempotent, puts the sale in the ticket queue and stays silent in backfill', async () => {
  clearMemoryStoreForTests();
  process.env.STRIPE_SECRET_KEY = 'sk_live_test_dummy_key_for_unit_tests';
  const originalFetch = globalThis.fetch;
  const calls: string[] = [];
  globalThis.fetch = (async (input: string | URL | Request) => {
    const url = String(input instanceof Request ? input.url : input);
    calls.push(url);
    if (!url.startsWith('https://api.stripe.com/v1/checkout/sessions/')) {
      throw new Error(`Chiamata esterna non prevista: ${url}`);
    }
    const id = decodeURIComponent(url.split('/checkout/sessions/')[1].split('?')[0]);
    return new Response(JSON.stringify(conciergeSession({ id })), { status: 200 });
  }) as typeof fetch;
  try {
    const first = await ingestCheckoutSession('cs_live_concierge_test_001');
    assert.equal(first.action, 'created');
    assert.equal(first.becamePaid, true);
    const saved = await getOrderById(first.orderId!);
    assert.equal(saved?.fulfillment?.status, 'da_acquistare');
    assert.ok(saved?.opsAlertAt, 'avviso operativo registrato una sola volta');
    // Il bot avvisa già il titolare per i suoi link: nessun WhatsApp duplicato in coda.
    assert.deepEqual(await listCrmBlobPaths('crm/v1/whatsapp-outbox/'), []);

    const second = await ingestCheckoutSession('cs_live_concierge_test_001');
    assert.equal(second.action, 'unchanged');
    assert.equal(second.orderId, first.orderId);

    const backfilled = await ingestCheckoutSession('cs_live_concierge_backfill_002', { silentBackfill: true });
    const silent = await getOrderById(backfilled.orderId!);
    assert.equal(silent?.status, 'paid');
    assert.equal(silent?.opsAlertAt ?? null, null, 'backfill: nessun avviso');
    assert.deepEqual(await listCrmBlobPaths(`crm/v1/ops-alerts/${silent!.id}`), []);
    assert.ok(calls.every((u) => u.startsWith('https://api.stripe.com/')));
  } finally {
    globalThis.fetch = originalFetch;
    delete process.env.STRIPE_SECRET_KEY;
  }
});

test('fulfillment status, margin and alert suppression rules', () => {
  const order = buildExternalOrderFromStripe({ session: conciergeSession() })!;
  assert.equal(effectiveFulfillmentStatus(order), 'da_acquistare');
  const past = { ...order, eventDate: '2025-01-01', operational: { ...order.operational!, eventDate: '2025-01-01' } };
  assert.equal(effectiveFulfillmentStatus(past), 'completato_storico');
  assert.equal(isOpsAlertSuppressed(past), true);
  assert.equal(isOpsAlertSuppressed(order, { silentBackfill: true }), true);
  assert.equal(isOpsAlertSuppressed(order), false);
  assert.equal(netMarginCents({ ...order, fulfillment: { status: 'acquistato_da_inviare', supplierCostCents: 50_000, updatedAt: '' } }), 22_000);
});

test('customer 360 groups site orders, Concierge sales and WhatsApp leads by email or phone', () => {
  const leadId = customerIdForIdentity('', '393331112222', 'x');
  const groups = groupCustomerIdentities(
    [
      { id: 'NLM-SP-1', email: 'mario.rossi@example.com', whatsapp: '+39 333 111 2222', createdAt: '2026-11-01' },
      { id: 'NLM-CONC-1', email: 'no-email-x@concierge.nightlifemilan.local', whatsapp: '+393331112222', createdAt: '2026-11-20' },
      { id: 'NLM-SP-2', email: 'altro@example.com', whatsapp: '', createdAt: '2026-11-02' },
    ],
    [],
    [{ id: leadId, emails: [], phones: ['393331112222'], createdAt: '2026-10-01' }],
  );
  const mario = groups.find((g) => g.orderIds.includes('NLM-SP-1'))!;
  assert.deepEqual(mario.orderIds.sort(), ['NLM-CONC-1', 'NLM-SP-1']);
  assert.equal(mario.id, leadId, 'resta l\'ID del profilo già esistente');
  assert.ok(mario.aliasIds.includes(customerIdForIdentity('mario.rossi@example.com', '', '')));
  assert.equal(groups.length, 2);

  // Regressione live: se si salvano note/documenti su un cliente nato da un ordine (profilo con emails/phones vuoti),
  // il profilo e l'ordine restano nello stesso gruppo unico grazie al legame su derivedId.
  const orderOnlyId = customerIdForIdentity('solo-ordine@example.com', '', 'NLM-STRP-1');
  const regGroups = groupCustomerIdentities(
    [{ id: 'NLM-STRP-1', email: 'solo-ordine@example.com', whatsapp: '', createdAt: '2026-11-10' }],
    [],
    [{ id: orderOnlyId, emails: [], phones: [], createdAt: '2026-12-01' }],
  );
  assert.equal(regGroups.length, 1);
  assert.equal(regGroups[0].id, orderOnlyId);
  assert.deepEqual(regGroups[0].orderIds, ['NLM-STRP-1']);
});

test('lead stage follows sales unless the operator chose it after the last sale', () => {
  const order = buildExternalOrderFromStripe({ session: conciergeSession() })!;
  assert.equal(effectiveLeadStage(null, [order]), 'pagato_da_acquistare');
  assert.equal(
    effectiveLeadStage({ leadStage: 'ricontattare', leadStageManual: true, leadStageUpdatedAt: '2999-01-01T00:00:00Z' }, [order]),
    'ricontattare',
  );
  assert.equal(effectiveLeadStage({ leadStage: 'ricontattare', leadStageManual: true, leadStageUpdatedAt: '2000-01-01T00:00:00Z' }, [order]), 'pagato_da_acquistare');
  assert.equal(effectiveLeadStage(null, []), 'nuovo_lead');
});

test('documents: only real PDF/PNG/JPG/WebP, signed links expire and cannot be forged', () => {
  assert.equal(sniffDocumentType(Buffer.from('%PDF-1.7\n')), 'application/pdf');
  assert.equal(sniffDocumentType(Buffer.from('<svg onload=alert(1)>')), null);
  const token = createDocumentToken('doc_0123456789abcdef', 1_000);
  assert.equal(verifyDocumentToken('doc_0123456789abcdef', token, 1_001), true);
  assert.equal(verifyDocumentToken('doc_fedcba9876543210', token, 1_001), false);
  assert.equal(verifyDocumentToken('doc_0123456789abcdef', token, 1_000 + 91 * 86_400), false);
});

test('send guards: synthetic emails and excluded WhatsApp numbers never leave', async () => {
  clearMemoryStoreForTests();
  assert.equal(isBlockedEmailRecipient('no-email-x@concierge.nightlifemilan.local'), true);
  assert.equal(isBlockedEmailRecipient('minagigi@gmail.com'), false);
  const blocked = await enqueueWhatsappOutboxItem({ kind: 'customer_message', toDigits: '38640776644', device: 'secondo', text: 'x' });
  assert.equal(blocked.ok, false);
  const queued = await enqueueWhatsappOutboxItem({ kind: 'customer_message', toDigits: '+39 333 111 2222', device: 'secondo', text: 'Ciao' });
  assert.equal(queued.ok, true);
  const leased = await leaseWhatsappOutbox(5);
  assert.equal(leased.length, 1);
  assert.equal(leased[0].toDigits, '393331112222');
  assert.equal((await leaseWhatsappOutbox(5)).length, 0, 'il lease impedisce il doppio invio');
  const done = await completeWhatsappOutboxItem(leased[0].id, 'sent', ['3EB0ABC']);
  assert.equal(done?.status, 'sent');
  assert.deepEqual(await listCrmBlobPaths('crm/v1/whatsapp-outbox/'), []);
});

test('event dates written by hand are normalised; templates never say "diritti di prenotazione"', () => {
  const ref = new Date('2026-11-30T12:00:00Z');
  assert.equal(parseEventDateToIso('31 dicembre 2026', ref), '2026-12-31');
  assert.equal(parseEventDateToIso('31/12', ref), '2026-12-31');
  assert.equal(parseEventDateToIso('sabato 6 dic ore 23.30', ref), '2026-12-06');
  assert.equal(parseEventDateToIso('Jan 13, 2027', ref), '2027-01-13');
  assert.equal(parseEventDateToIso('domani', ref), null);
  const t = renderTemplate('biglietti', 'it', { nome: 'Mario', evento: 'Capodanno', locale: 'Just Me', data: '31 dicembre 2026', orario: '22:30', persone: '6', lista: 'Rossi', ordine: 'X', documenti: '{documenti}' });
  assert.match(t.body, /Ciao Mario/);
  assert.match(t.body, /\{documenti\}/);
  assert.doesNotMatch(t.body, /diritti di prenotazione/i);
});

test('NYE 2027, guest multiplier x2 and spoken language names from clienti.json are parsed accurately', () => {
  const ref = new Date('2026-11-30T12:00:00Z');
  assert.equal(parseEventDateToIso("NYE 2027 at Philipp's Milano - Grand Gala Gold x2", ref), '2026-12-31');
  assert.equal(parseEventDateToIso('Orthodox NYE 2027 Just Me', ref), '2027-01-13');
  assert.equal(normalizeSpokenLanguageToIso('tedesco'), 'de');
  assert.equal(templateLangForLocale('spagnolo'), 'es');
  assert.equal(templateLangForLocale('francese'), 'fr');
  assert.equal(templateLangForLocale('inglese'), 'en');
  assert.equal(templateLangForLocale('italiano'), 'it');

  const karl = buildExternalOrderFromStripe({
    session: conciergeSession({
      id: 'cs_live_karl_schade_test',
      amount_total: 360_000,
      metadata: {
        whatsapp: '15125929653',
        cliente: 'Karl Schade',
        prodotto: "NYE 2027 at Philipp's Milano - Grand Gala Gold x2 (4 guests)",
      },
      line_items: {
        data: [
          {
            description: "NYE 2027 at Philipp's Milano - Grand Gala Gold x2 (4 guests)",
            quantity: 1,
            amount_total: 360_000,
          },
        ],
      },
    }),
  });
  assert.ok(karl);
  assert.equal(karl.eventDate, '2026-12-31');
  assert.equal(karl.totalHeadcount, 4);
});

test('concierge leads sync and document WhatsApp/email communication flow work without external side effects', async () => {
  clearMemoryStoreForTests();
  const syncRes = await applyConciergeLeads([
    {
      whatsapp: '393339998877',
      name: 'Giulia Verdi',
      language: 'italiano',
      request: 'Locale: Just Me · Evento: Capodanno · Persone: 4',
      stripeLinks: [{ id: 'cs_live_open_link_1', url: 'https://checkout.stripe.com/c/pay/cs_live_open_link_1', amountCents: 48_000, product: 'Capodanno Just Me' }],
    },
    {
      whatsapp: '38640776644',
      name: 'Excluded',
    },
  ]);
  assert.equal(syncRes.upserted, 1);
  assert.equal(syncRes.skipped, 1);

  const order = buildExternalOrderFromStripe({ session: conciergeSession({ id: 'cs_live_doc_flow_1' }) })!;
  const { saveOrder } = await import('../lib/single-pass/store');
  await saveOrder(order);
  const cid = customerIdForIdentity(order.customer.email, order.customer.whatsapp, order.id);
  const stored = await storeOrderDocument({
    customerId: cid,
    orderId: order.id,
    filename: 'Biglietto VIP.pdf',
    bytes: Buffer.from('%PDF-1.7\n1 0 obj\n<<>>\nendobj\n'),
  });
  assert.equal(stored.ok, true);
  if (stored.ok) {
    await saveOrder({ ...order, documents: [stored.meta] });
    const comm = await sendCustomerCommunication({
      customerId: cid,
      orderId: order.id,
      channel: 'whatsapp',
      template: 'biglietti',
      subject: 'I tuoi biglietti',
      body: 'Ciao Mario, ecco i biglietti: {documenti}',
      docIds: [stored.meta.id],
      markSent: true,
    });
    assert.equal(comm.ok, true);
    assert.equal(comm.outcome, 'queued');
    const updatedOrder = await getOrderById(order.id);
    assert.equal(updatedOrder?.fulfillment?.status, 'inviato_cliente');
  }
});

test('pre-November-1st 2026 Europe/Rome cutoff rejects old Stripe sales, purges pre-Nov-1 paid orders and preserves Nov+ sales & Oct WhatsApp leads', async () => {
  clearMemoryStoreForTests();
  const {
    NLM_CRM_MIN_ORDER_ISO,
    NLM_CRM_MIN_ORDER_UNIX,
    listAllOrders,
    listAllOrderSummaries,
    purgePreNov1OrdersFromStore,
    saveOrder,
  } = await import('../lib/single-pass/store');
  const {
    listCustomerIndex,
    purgeOrphanPreNov1CustomerProfiles,
    updateCustomerProfile,
  } = await import('../lib/crmCustomer360');

  assert.equal(NLM_CRM_MIN_ORDER_UNIX, 1_793_487_600);
  assert.equal(NLM_CRM_MIN_ORDER_ISO, '2026-10-31T23:00:00.000Z');
  assert.equal(Date.parse('2026-11-01T00:00:00+01:00'), NLM_CRM_MIN_ORDER_UNIX * 1000);

  // 1 secondo prima di mezzanotte 1 novembre Europe/Rome -> scartato alla fonte
  const beforeCutoff = buildExternalOrderFromStripe({
    session: conciergeSession({
      id: 'cs_live_old_oct31',
      created: NLM_CRM_MIN_ORDER_UNIX - 1,
      payment_intent: {
        id: 'pi_old_oct31',
        created: NLM_CRM_MIN_ORDER_UNIX - 1,
        status: 'succeeded',
        amount: 2700,
        currency: 'eur',
        latest_charge: { id: 'ch_old_oct31', created: NLM_CRM_MIN_ORDER_UNIX - 1 },
      },
    }),
  });
  assert.equal(beforeCutoff, null);

  // Esattamente mezzanotte 1 novembre Europe/Rome -> accettato
  const atCutoff = buildExternalOrderFromStripe({
    session: conciergeSession({
      id: 'cs_live_nov1_0000',
      created: NLM_CRM_MIN_ORDER_UNIX,
      payment_intent: {
        id: 'pi_nov1_0000',
        created: NLM_CRM_MIN_ORDER_UNIX,
        status: 'succeeded',
        amount: 72_000,
        currency: 'eur',
        latest_charge: { id: 'ch_nov1_0000', created: NLM_CRM_MIN_ORDER_UNIX },
      },
    }),
  });
  assert.ok(atCutoff);
  assert.equal(atCutoff.status, 'paid');

  // Simula 1 ordine valido di novembre + 1 vecchio ordine pagato pre-1-novembre già salvato su Blob + 1 lead WhatsApp di ottobre
  await saveOrder(atCutoff);
  const oldPaidOrder = {
    ...atCutoff,
    id: 'NLM-STRP-20250708-F04035',
    createdAt: '2025-07-08T02:01:13.000Z',
    paidAt: '2025-07-08T02:01:13.000Z',
    customer: {
      ...atCutoff.customer,
      fullName: 'Gary Belich',
      email: 'gary558@yahoo.com',
      whatsapp: '',
    },
  };
  await saveOrder(oldPaidOrder);

  const orphanPid = customerIdForIdentity('gary558@yahoo.com', '', oldPaidOrder.id);
  await updateCustomerProfile(orphanPid, (p) => {
    p.fullName = 'Gary Belich';
    p.emails = ['gary558@yahoo.com'];
    p.source = 'vendita';
  });

  await applyConciergeLeads([
    {
      whatsapp: '393471112233',
      name: 'Lead Ottobre Reale',
      firstContactAt: '2026-10-22T13:59:00Z',
      lastContactAt: '2026-10-22T14:10:00Z',
      request: 'Locale: Just Me · Capodanno',
    },
  ]);

  // Difesa in profondità in lettura prima ancora del purge
  assert.equal((await listAllOrders()).length, 1);
  assert.equal((await listAllOrderSummaries()).length, 1);

  // Purge batch completo su Blob e profili orfani
  const purged = await purgePreNov1OrdersFromStore();
  assert.deepEqual(purged.deletedOrderIds, ['NLM-STRP-20250708-F04035']);
  assert.equal(await getOrderById('NLM-STRP-20250708-F04035'), null);
  assert.equal((await getOrderById(atCutoff.id))?.status, 'paid');

  const purgedCust = await purgeOrphanPreNov1CustomerProfiles(
    purged.purgedOrders,
    purged.remainingSummaries,
    [],
  );
  assert.deepEqual(purgedCust, [orphanPid]);

  const remainingProfiles = await listCustomerIndex();
  assert.equal(remainingProfiles.some((p) => p.id === orphanPid), false);
  assert.equal(remainingProfiles.some((p) => p.fullName === 'Lead Ottobre Reale'), true);
});

test('CRM headings use loaded sans font at weight 600 without Impact, Big Shoulders or 800 bolding', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const root = path.resolve(__dirname, '..');

  const crmCss = fs.readFileSync(path.join(root, 'app/(crm)/[locale]/crm/crm.css'), 'utf8');
  assert.equal(/Impact|Big Shoulders/i.test(crmCss), false, 'crm.css must never fall back to Impact or Big Shoulders');
  assert.equal(/font-weight:\s*800/.test(crmCss), false, 'crm.css must not use font-weight: 800');
  assert.match(crmCss, /\.c360-display\s*\{[\s\S]*?var\(--font-sans\)/);
  assert.match(crmCss, /\.c360-display\s*\{[\s\S]*?font-weight:\s*600/);
  assert.match(crmCss, /\.c360-display\s*\{[\s\S]*?text-transform:\s*none/);
  assert.match(crmCss, /\.c360\s+\.c360-alert-title\s*\{[\s\S]*?font-weight:\s*600/);

  const board = fs.readFileSync(path.join(root, 'components/crm/CrmFulfillmentBoard.tsx'), 'utf8');
  assert.equal(board.includes('<strong className="c360-display"'), false, 'banner title must not wrap c360-display in <strong>');
  assert.equal(/fontWeight:\s*800/.test(board), false, 'board must not use fontWeight: 800');
  assert.equal(board.includes('c360-display c360-alert-title'), true);

  for (const rel of [
    'app/(crm)/[locale]/crm/page.tsx',
    'app/(crm)/[locale]/crm/single-pass/page.tsx',
    'app/(crm)/[locale]/crm/contact/[id]/page.tsx',
    'app/(crm)/[locale]/crm/customer/[id]/page.tsx',
  ]) {
    const src = fs.readFileSync(path.join(root, rel), 'utf8');
    assert.equal(src.includes('font-extrabold'), false, `${rel} must not use font-extrabold`);
    assert.equal(/fontWeight:\s*800/.test(src), false, `${rel} must not use fontWeight: 800`);
  }
});
