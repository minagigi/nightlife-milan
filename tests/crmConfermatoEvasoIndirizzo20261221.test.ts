// 21 dic 2026 — Regola di Luigi: «NEL CRM DI NIGHTLIFEMILAN QUANDO SEGNO COME CONFERMATO ED EVASO,
// DEVE ESSERE INVIATA LA MAIL E WHATSAPP AL CLIENTE COME PRENOTAZIONE CONFERMATA CON TUTTI I DETTAGLI
// COMPRESO DI INDIRIZZO. VOGLIO CHE AD ESEMPIO VERIFICHI ORA PER JAMES».
import assert from 'node:assert/strict';
import test from 'node:test';
import { addContactBlock, resetContactBlocksCacheForTests } from '../lib/crmConsent';
import { effectiveLeadStage, readCustomerProfile, updateCustomerProfile } from '../lib/crmCustomer360';
import { storeOrderDocument } from '../lib/crmDocuments';
import { customerIdForOrder } from '../lib/crmIdentity';
import { TEMPLATE_KINDS, TEMPLATE_LANGS, renderTemplate, resolveTemplateDocuments } from '../lib/crmMessageTemplates';
import {
  recordBankTransferPayment,
  setCustomerContactBlock,
  setOrderVenuePayoutStatus,
  updateCustomerPipeline,
  updateOrderFulfillment,
  updateOrderOperational,
} from '../lib/crmOperations';
import { resolveOrderVenueAddress, resolveOrderVenueDisplayName } from '../lib/crmVenueAddress';
import { leaseWhatsappOutbox } from '../lib/crmWhatsappOutbox';
import { clearMemoryStoreForTests, getOrderById, saveOrder } from '../lib/single-pass/store';
import {
  buildExternalOrderFromStripe,
  type StripeCheckoutSessionLike,
} from '../lib/single-pass/stripeExternalSales';

process.env.CRM_SESSION_SECRET = 'test-crm-session-secret-with-more-than-32-chars';
delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.SMTP_USER;
delete process.env.SMTP_PASS;
delete process.env.EMAIL_TEST_OVERRIDE;

const nowSec = Math.floor(Date.now() / 1000);
const futureNyeDate = '2026-12-31';

function jamesFaloriaSession(overrides: Partial<StripeCheckoutSessionLike> = {}): StripeCheckoutSessionLike {
  return {
    id: 'cs_live_james_faloria_cortina_001',
    created: nowSec - 600,
    expires_at: nowSec + 80_000,
    status: 'complete',
    payment_status: 'paid',
    amount_total: 72_000,
    currency: 'eur',
    livemode: true,
    locale: 'it',
    url: null,
    customer_details: {
      email: 'deb@debsummers.com',
      name: 'Deb Summers',
      phone: '+1 804 399 2014',
      address: { country: 'US' },
    },
    metadata: {
      whatsapp: '18043992014',
      cliente: 'Deb Summers',
      prodotto: '2x Faloria NYE Dinner & Party (James Lauer, Emily Shim)',
      source: 'whatsapp_concierge',
      locale: 'SUPER G FALORIA CORTINA',
      evento: 'CAPODANNO LUNA DI MIELE',
      data_evento: futureNyeDate,
      persone: '2',
      lingua: 'en',
      capodanno: 'true',
    },
    payment_intent: {
      id: 'pi_james_faloria_001',
      created: nowSec - 550,
      status: 'succeeded',
      amount: 72_000,
      currency: 'eur',
      metadata: { whatsapp: '18043992014' },
      latest_charge: {
        id: 'ch_james_faloria_001',
        created: nowSec - 550,
        amount: 72_000,
        amount_refunded: 0,
        refunded: false,
        receipt_url: 'https://pay.stripe.com/receipts/james_001',
        payment_method_details: { type: 'card', card: { brand: 'visa', last4: '4242', country: 'US' } },
      },
    },
    line_items: {
      data: [
        {
          description: 'Faloria NYE Dinner & Party - per person',
          quantity: 2,
          amount_total: 60_000,
          price: { product: { name: 'Faloria NYE Dinner & Party - per person' } },
        },
        {
          description: 'Servizio di Conciergerie & Transaction Fees (20%)',
          quantity: 1,
          amount_total: 12_000,
          price: { product: { name: 'Servizio di Conciergerie & Transaction Fees (20%)' } },
        },
      ],
    },
    ...overrides,
  };
}

function spiaEmail(opts?: { failFirstEmail?: boolean }): {
  email: Array<{ to: string[]; subject: string; text: string; html: string; idempotencyKey: string | null }>;
  ripristina: () => void;
} {
  const origFetch = globalThis.fetch;
  process.env.RESEND_API_KEY = 're_test_mock_key_for_unit_test';
  const email: Array<{ to: string[]; subject: string; text: string; html: string; idempotencyKey: string | null }> = [];
  let calls = 0;
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    if (url.startsWith('https://api.resend.com/emails')) {
      calls += 1;
      if (opts?.failFirstEmail && calls === 1) {
        return new Response('Temporary SMTP outage', { status: 503 });
      }
      const headers = new Headers(init?.headers);
      const body = JSON.parse(String(init?.body || '{}'));
      email.push({
        to: Array.isArray(body.to) ? body.to : [body.to],
        subject: body.subject,
        text: body.text || '',
        html: body.html || '',
        idempotencyKey: headers.get('Idempotency-Key'),
      });
      return new Response(JSON.stringify({ id: `re_${email.length}` }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }
    throw new Error(`Chiamata di rete non prevista nel test: ${url}`);
  }) as typeof fetch;
  return {
    email,
    ripristina: () => {
      globalThis.fetch = origFetch;
      delete process.env.RESEND_API_KEY;
    },
  };
}

test('modelli prenotazione_confermata, biglietti e tavolo in 9 lingue: indirizzo, pacchetto, zero segnaposto scoperti, zero slop', () => {
  assert.equal(TEMPLATE_KINDS[0]?.id, 'prenotazione_confermata');
  for (const lang of TEMPLATE_LANGS) {
    for (const kind of ['prenotazione_confermata', 'biglietti', 'tavolo'] as const) {
      const withAddr = renderTemplate(kind, lang.id, {
        nome: 'Deb',
        evento: 'Faloria NYE Dinner & Party',
        locale: 'Super G · Rifugio Faloria, Cortina d’Ampezzo',
        indirizzo: 'Rifugio Faloria, Cortina d’Ampezzo · Funivia Faloria: Via Ria de Zeto 10',
        pacchetto: '2 × Faloria NYE Dinner & Party - per person',
        data: 'December 31, 2026',
        orario: '20:30',
        persone: '2',
        lista: 'James Lauer, Emily Shim · Ref. 3CZK8244H8FL',
        ordine: 'NLM-CONC-20261207-EEAB64',
        importo: '720,00 €',
      });
      const finalWithDocs = resolveTemplateDocuments(withAddr.body, 'https://nightlifemilan.com/api/crm/documents/doc_1');
      const finalWithoutDocs = resolveTemplateDocuments(withAddr.body, '');

      for (const txt of [withAddr.subject, finalWithDocs, finalWithoutDocs]) {
        assert.equal(txt.includes('!'), false, `${lang.id}/${kind}: vietati punti esclamativi`);
        assert.equal(txt.includes('—'), false, `${lang.id}/${kind}: vietate lineette em-dash`);
        assert.equal(
          /\{(nome|evento|locale|indirizzo|pacchetto|data|orario|persone|lista|ordine|importo|documenti)\}/.test(txt),
          false,
          `${lang.id}/${kind}: segnaposto non sostituito in ${txt}`,
        );
      }
      assert.ok(finalWithDocs.includes('Via Ria de Zeto 10'), `${lang.id}/${kind}: indirizzo mancante`);
      assert.ok(finalWithDocs.includes('2 × Faloria NYE Dinner & Party'), `${lang.id}/${kind}: pacchetto mancante`);
      assert.ok(finalWithDocs.includes('https://nightlifemilan.com/api/crm/documents/doc_1'));
      assert.equal(finalWithoutDocs.includes('https://nightlifemilan.com/api/crm/documents/'), false);
      assert.equal(/\n{3,}/.test(finalWithoutDocs), false, `${lang.id}/${kind}: righe vuote triple senza documenti`);

      // Senza indirizzo passato: la riga indirizzo sparisce senza stampare '-'
      const noAddr = renderTemplate(kind, lang.id, { nome: 'Deb', evento: 'NYE', locale: 'Venue Esterno' });
      assert.equal(/:\s*-(\n|$)/.test(noAddr.body.split('\n')[2] || ''), false);
    }
  }
});

test('resolveOrderVenueAddress usa VENUE_BY_ID come fonte primaria e arricchisce i punti imbarco funivia', () => {
  const garda = buildExternalOrderFromStripe({
    session: jamesFaloriaSession({
      id: 'cs_garda',
      metadata: { whatsapp: '393331112222', locale: 'Just Me Garda', data_evento: futureNyeDate },
      line_items: { data: [{ description: 'NYE Just Me Garda', quantity: 2, amount_total: 40_000 }] },
    }),
  })!;
  assert.equal(resolveOrderVenueAddress(garda), 'Via Lavagnone 13, 25017 Lonato del Garda (BS)');

  const philipps = buildExternalOrderFromStripe({
    session: jamesFaloriaSession({
      id: 'cs_philipps',
      metadata: { whatsapp: '393331112223', locale: "Philipp's Milano", data_evento: futureNyeDate },
      line_items: { data: [{ description: "Cena Philipp's", quantity: 2, amount_total: 40_000 }] },
    }),
  })!;
  assert.equal(resolveOrderVenueAddress(philipps), 'Via Daniele Manin 21, 20121 Milano');

  const dome = buildExternalOrderFromStripe({
    session: jamesFaloriaSession({
      id: 'cs_dome',
      metadata: { whatsapp: '393331112224', locale: 'The Dome Milano', data_evento: futureNyeDate },
      line_items: { data: [{ description: 'Cena The Dome', quantity: 2, amount_total: 40_000 }] },
    }),
  })!;
  assert.equal(resolveOrderVenueAddress(dome), 'Via Giuseppe Mazzini 2, 20123 Milano');

  const cortina = buildExternalOrderFromStripe({ session: jamesFaloriaSession() })!;
  assert.match(resolveOrderVenueAddress(cortina), /Rifugio Faloria.*Via Ria de Zeto 10, Cortina/i);
  assert.equal(resolveOrderVenueDisplayName(cortina), 'Super G · Rifugio Faloria, Cortina d’Ampezzo');
});

test('caso reale James / Deb Summers: segnare Confermato ed evaso invia Email + WhatsApp in inglese con indirizzo Faloria, ospiti e allegato, anche se leadStage era già confermato_evaso, ed è idempotente', async () => {
  clearMemoryStoreForTests();
  resetContactBlocksCacheForTests();

  const baseOrder = buildExternalOrderFromStripe({ session: jamesFaloriaSession() })!;
  const custId = customerIdForOrder(baseOrder);

  // Riprodurre l'esatta sequenza reale accaduta in produzione alle 20:53-20:56:
  // 1) Segnato pagato al locale senza documento -> acquistato_da_inviare con errore senza_documenti
  await saveOrder({
    ...baseOrder,
    operational: {
      eventDate: '2026-12-31',
      arrivalTime: '20:30',
      venueName: 'SUPER G FALORIA CORTINA',
      eventName: 'CAPODANNO LUNA DI MIELE',
      listOrTableName: '',
      guestCount: 2,
      updatedAt: new Date().toISOString(),
    },
  });
  const afterPaidVenue = await setOrderVenuePayoutStatus(custId, baseOrder.id, { venuePayoutStatus: 'paid' });
  assert.equal(afterPaidVenue?.fulfillment?.status, 'acquistato_da_inviare');
  assert.ok(afterPaidVenue?.fulfillment?.autoDispatchError);

  // 2) Caricato lo screenshot di conferma SevenRooms + salvato externalReference + leadStage già messo a confermato_evaso prima del fix
  const doc = await storeOrderDocument({
    customerId: custId,
    orderId: baseOrder.id,
    filename: 'Screenshot-2026-12-21-205331.png',
    bytes: Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  });
  if (!doc.ok) throw new Error(doc.error);
  const current = (await getOrderById(baseOrder.id))!;
  await saveOrder({
    ...current,
    documents: [doc.meta],
    fulfillment: {
      ...current.fulfillment!,
      externalReference: 'Your reservation number is 3CZK8244H8FL',
    },
  });
  await updateCustomerProfile(custId, (p) => {
    p.fullName = 'Deb Summers';
    p.language = 'en';
    p.leadStage = 'confermato_evaso';
    p.leadStageManual = true;
  });

  const spia = spiaEmail();
  try {
    // 3) L'operatore clicca Salva lavorazione con Confermato ed evaso
    const res = await updateCustomerPipeline(custId, { leadStage: 'confermato_evaso', tags: 'Capodanno, Cortina' });
    assert.deepEqual(res.dispatchedOrderIds, [baseOrder.id]);
    assert.deepEqual(res.dispatchErrors, []);

    assert.equal(spia.email.length, 1, 'esattamente 1 email inviata');
    const mail = spia.email[0];
    assert.deepEqual(mail.to, ['deb@debsummers.com']);
    assert.equal(mail.idempotencyKey, `crm-autodispatch-email-${baseOrder.id}`);
    assert.equal(
      mail.subject,
      'Booking confirmed: Super G · Rifugio Faloria, Cortina d’Ampezzo · December 31, 2026',
    );
    assert.match(mail.text, /your booking is confirmed/i);
    assert.match(mail.text, /Address: Rifugio Faloria.*Via Ria de Zeto 10, Cortina/i);
    assert.match(mail.text, /Event: Faloria NYE Dinner & Party/);
    assert.equal(/CAPODANNO LUNA DI MIELE/i.test(mail.text), false, 'nessun appunto interno italiano nel messaggio inglese');
    assert.match(mail.text, /Package: 2 × Faloria NYE Dinner & Party - per person/);
    assert.match(mail.text, /Date: December 31, 2026/);
    assert.match(mail.text, /Arrival time: 20:30/);
    assert.match(mail.text, /Guests: 2/);
    assert.match(mail.text, /Reservation reference: James Lauer, Emily Shim · Ref\. 3CZK8244H8FL/);
    assert.equal(/Your reservation number is/i.test(mail.text), false, 'prefisso ridondante pulito');
    assert.match(mail.text, /720,00\s*€/);

    const waOutbox = await leaseWhatsappOutbox(10);
    assert.equal(waOutbox.length, 1, 'esattamente 1 WhatsApp accodato per il Concierge');
    assert.equal(waOutbox[0].toDigits, '18043992014');
    assert.equal(waOutbox[0].device, 'secondo');
    assert.equal(waOutbox[0].attachments.length, 1);
    assert.match(waOutbox[0].text, /Address: Rifugio Faloria.*Via Ria de Zeto 10, Cortina/i);
    assert.match(waOutbox[0].text, /James Lauer, Emily Shim · Ref\. 3CZK8244H8FL/);

    const finalOrder = (await getOrderById(baseOrder.id))!;
    assert.equal(finalOrder.fulfillment?.status, 'inviato_cliente');
    assert.ok(finalOrder.fulfillment?.autoDispatchAt);
    assert.ok(finalOrder.fulfillment?.autoDispatchEmailAt);
    assert.ok(finalOrder.fulfillment?.autoDispatchWhatsappAt);
    assert.equal(finalOrder.fulfillment?.autoDispatchError, null);

    // 4) Secondo salvataggio di Confermato ed evaso: idempotente, zero doppi invii
    const res2 = await updateCustomerPipeline(custId, { leadStage: 'confermato_evaso' });
    assert.deepEqual(res2.dispatchedOrderIds, []);
    assert.equal(spia.email.length, 1);
    assert.equal((await leaseWhatsappOutbox(10)).length, 0);
  } finally {
    spia.ripristina();
  }
});

test('Confermato ed evaso su prenotazione SENZA documenti allegati: invia Email + WhatsApp con indirizzo e senza riga documenti rotta', async () => {
  clearMemoryStoreForTests();
  const order = buildExternalOrderFromStripe({
    session: jamesFaloriaSession({
      id: 'cs_live_55milano_nodocs_001',
      amount_total: 10_000,
      customer_details: {
        email: 'marco.rossi@example.it',
        name: 'Marco Rossi',
        phone: '+39 340 998 8776',
        address: { country: 'IT' },
      },
      metadata: {
        whatsapp: '393409988776',
        cliente: 'Marco Rossi',
        prodotto: 'Prenotazione Cena 55 Milano',
        source: 'whatsapp_concierge',
        locale: '55 Milano',
        evento: 'Cena e Serata',
        data_evento: futureNyeDate,
        persone: '4',
        lingua: 'it',
        solo_prenotazione: 'true',
      },
      line_items: {
        data: [{ description: 'Prenotazione Cena 55 Milano', quantity: 4, amount_total: 10_000 }],
      },
    }),
  })!;
  await saveOrder(order);
  const custId = customerIdForOrder(order);
  await updateOrderOperational(order.id, { arrivalTime: '21:00', listOrTableName: 'Tavolo Marco Rossi' });

  const spia = spiaEmail();
  try {
    const res = await updateCustomerPipeline(custId, { leadStage: 'confermato_evaso' });
    assert.deepEqual(res.dispatchedOrderIds, [order.id]);
    assert.equal(spia.email.length, 1);
    assert.match(spia.email[0].subject, /Tavolo confermato: 55 Milano|Prenotazione confermata: 55 Milano/);
    assert.match(spia.email[0].text, /Indirizzo: Via Piero della Francesca,? 55, 20154 Milano/);
    assert.equal(/Documenti della prenotazione/i.test(spia.email[0].text), false, 'riga documenti omessa senza allegati');

    const wa = await leaseWhatsappOutbox(10);
    assert.equal(wa.length, 1);
    assert.equal(wa[0].attachments.length, 0);
    assert.match(wa[0].text, /Via Piero della Francesca,? 55, 20154 Milano/);

    const saved = (await getOrderById(order.id))!;
    assert.equal(saved.fulfillment?.status, 'prenotazione_confermata');
    assert.equal(saved.fulfillment?.supplierCostCents, 0);
    assert.ok(saved.fulfillment?.autoDispatchAt);
  } finally {
    spia.ripristina();
  }
});

test('risalvataggio di updateOrderFulfillment sullo stesso stato acquistato_da_inviare dopo caricamento documento invia la conferma e pulisce autoDispatchError', async () => {
  clearMemoryStoreForTests();
  const order = buildExternalOrderFromStripe({
    session: jamesFaloriaSession({ id: 'cs_live_resave_same_status_001' }),
  })!;
  await saveOrder(order);
  const custId = customerIdForOrder(order);

  // 1° salvataggio senza documenti: resta acquistato_da_inviare con errore
  const first = await updateOrderFulfillment(custId, order.id, { status: 'acquistato_da_inviare' });
  assert.equal(first?.fulfillment?.status, 'acquistato_da_inviare');
  assert.ok(first?.fulfillment?.autoDispatchError);

  // Upload documento
  const doc = await storeOrderDocument({
    customerId: custId,
    orderId: order.id,
    filename: 'voucher.pdf',
    bytes: Buffer.from('%PDF-1.7\n'),
  });
  if (!doc.ok) throw new Error(doc.error);
  await saveOrder({ ...(await getOrderById(order.id))!, documents: [doc.meta] });

  // 2° salvataggio sullo STESSO stato acquistato_da_inviare: ora deve partire!
  const spia = spiaEmail();
  try {
    const second = await updateOrderFulfillment(custId, order.id, {
      status: 'acquistato_da_inviare',
      externalReference: '3CZK8244H8FL',
    });
    assert.equal(second?.fulfillment?.status, 'inviato_cliente');
    assert.equal(second?.fulfillment?.autoDispatchError, null);
    assert.ok(second?.fulfillment?.autoDispatchAt);
    assert.equal(spia.email.length, 1);
    assert.equal((await leaseWhatsappOutbox(10)).length, 1);
  } finally {
    spia.ripristina();
  }
});

test('idempotenza per singolo canale su fallimento temporaneo email + guardia doNotContact + esclusione acconto bonifico aperto', async () => {
  clearMemoryStoreForTests();
  // 1) Fallimento temporaneo email al 1° tentativo: WhatsApp viene accodato una sola volta; al retry parte solo l'email!
  const order1 = buildExternalOrderFromStripe({
    session: jamesFaloriaSession({ id: 'cs_live_partial_retry_001' }),
  })!;
  await saveOrder(order1);
  const cust1 = customerIdForOrder(order1);
  const spia = spiaEmail({ failFirstEmail: true });
  try {
    const attempt1 = await updateCustomerPipeline(cust1, { leadStage: 'confermato_evaso' });
    assert.equal(attempt1.dispatchedOrderIds.length, 0);
    assert.equal(attempt1.dispatchErrors.length, 1);
    assert.equal(spia.email.length, 0);
    assert.equal((await leaseWhatsappOutbox(10)).length, 1, 'WhatsApp accodato al 1° tentativo');
    const p1 = await readCustomerProfile(cust1);
    assert.notEqual(effectiveLeadStage(p1, [(await getOrderById(order1.id))!]), 'confermato_evaso', 'niente stato zombie');

    // Retry: WhatsApp NON viene riaccodato, parte solo l'email mancante e l'ordine si chiude
    const attempt2 = await updateCustomerPipeline(cust1, { leadStage: 'confermato_evaso' });
    assert.deepEqual(attempt2.dispatchedOrderIds, [order1.id]);
    assert.equal(spia.email.length, 1, 'email inviata al retry');
    assert.equal((await leaseWhatsappOutbox(10)).length, 0, 'nessun secondo WhatsApp duplicato');
  } finally {
    spia.ripristina();
  }

  // 2) Guardia doNotContact blocca entrambi i canali anche se impostata solo sul telefono
  clearMemoryStoreForTests();
  const orderDnc = buildExternalOrderFromStripe({
    session: jamesFaloriaSession({
      id: 'cs_live_dnc_001',
      customer_details: { email: 'dnc@example.com', name: 'Blocked Guest', phone: '+39 333 000 9999', address: { country: 'IT' } },
      metadata: { whatsapp: '393330009999', locale: '55 Milano', data_evento: futureNyeDate },
    }),
  })!;
  await saveOrder(orderDnc);
  const custDnc = customerIdForOrder(orderDnc);
  await addContactBlock({ phone: '393330009999', level: 'doNotContact', source: 'operator', note: 'test blocco' });
  await setCustomerContactBlock(custDnc, { doNotContact: true, note: 'test blocco' });

  const spiaDnc = spiaEmail();
  try {
    const resDnc = await updateCustomerPipeline(custDnc, { leadStage: 'confermato_evaso' });
    assert.equal(resDnc.dispatchedOrderIds.length, 0);
    assert.equal(resDnc.dispatchErrors.length, 1);
    assert.equal(spiaDnc.email.length, 0, 'zero email su contatto doNotContact');
    assert.equal((await leaseWhatsappOutbox(10)).length, 0, 'zero WhatsApp su contatto doNotContact');
  } finally {
    spiaDnc.ripristina();
  }

  // 3) Acconto bonifico con saldo ancora da incassare non fa partire conferma di saldo pagato
  clearMemoryStoreForTests();
  const orderAcconto = buildExternalOrderFromStripe({
    session: jamesFaloriaSession({
      id: 'cs_live_acconto_001',
      payment_status: 'unpaid',
      status: 'open',
      customer_details: { email: 'acconto@example.com', name: 'Cliente Acconto', phone: '+39 333 123 0000', address: { country: 'IT' } },
      metadata: { whatsapp: '393331230000', locale: '55 Milano', data_evento: futureNyeDate },
    }),
  })!;
  await saveOrder({ ...orderAcconto, status: 'awaiting_payment', paidAt: null });
  const custAcc = customerIdForOrder(orderAcconto);
  const bt = await recordBankTransferPayment({
    customerId: custAcc,
    orderId: orderAcconto.id,
    kind: 'acconto',
    amountCents: 20_000,
    confirm: true,
  });
  assert.equal(bt.ok, true);
  const spiaAcc = spiaEmail();
  try {
    const resAcc = await updateCustomerPipeline(custAcc, { leadStage: 'confermato_evaso' });
    assert.equal(resAcc.dispatchedOrderIds.length, 0, 'acconto aperto escluso da auto-conferma');
    assert.equal(spiaAcc.email.length, 0);
  } finally {
    spiaAcc.ripristina();
  }
});
