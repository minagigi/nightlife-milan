// Conferma automatica al cliente quando in CRM un ordine passa a «biglietto acquistato»
// (regola di Luigi, 11 dic 2026). Copre: decisione, invio email + WhatsApp, stato confermato ed
// evaso, nessun doppio invio, ordine senza documenti che non parte, sola prenotazione inclusa.
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  AUTO_DISPATCH_SKIP_LABELS,
  autoDispatchLanguage,
  autoDispatchTemplateKind,
  decideAutoDispatch,
} from '../lib/crmAutoDispatch';
import { readCustomerProfile, effectiveLeadStage } from '../lib/crmCustomer360';
import { storeOrderDocument } from '../lib/crmDocuments';
import { customerIdForOrder } from '../lib/crmIdentity';
import { renderTemplate, TEMPLATE_LANGS } from '../lib/crmMessageTemplates';
import { confirmReservationDoneOrder, updateOrderFulfillment } from '../lib/crmOperations';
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
const futureDate = new Date(Date.now() + 15 * 86_400_000).toISOString().slice(0, 10);

/** Cena di Capodanno pagata per intero, cliente brasiliano: il caso Yorki Estefan al The Dome. */
function cenaCapodannoSession(overrides: Partial<StripeCheckoutSessionLike> = {}): StripeCheckoutSessionLike {
  return {
    id: 'cs_live_dome_capodanno_001',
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
      email: 'cliente.brasile@example.com',
      name: 'Yorki Estefan',
      phone: '+55 11 99376 4171',
      address: { country: 'BR' },
    },
    metadata: {
      whatsapp: '5511993764171',
      cliente: 'Yorki Estefan',
      prodotto: 'Cena Capodanno The Dome Milano',
      source: 'whatsapp_concierge',
      locale: 'The Dome Milano',
      evento: 'Capodanno The Dome Milano',
      data_evento: futureDate,
      persone: '2',
      lingua: 'portoghese',
      capodanno: 'true',
    },
    payment_intent: {
      id: 'pi_dome_capodanno_001',
      created: nowSec - 550,
      status: 'succeeded',
      amount: 72_000,
      currency: 'eur',
      metadata: { whatsapp: '5511993764171' },
      latest_charge: {
        id: 'ch_dome_capodanno_001',
        created: nowSec - 550,
        amount: 72_000,
        amount_refunded: 0,
        refunded: false,
        receipt_url: 'https://pay.stripe.com/receipts/dome_001',
        payment_method_details: { type: 'card', card: { brand: 'visa', last4: '4242', country: 'BR' } },
      },
    },
    line_items: {
      data: [
        {
          description: 'Consumo minimo - Cena The Dome Milano',
          quantity: 2,
          amount_total: 60_000,
          price: { product: { name: 'Consumo minimo - Cena The Dome Milano' } },
        },
        {
          description: 'Servizio di Conciergerie & Transazione (20%)',
          quantity: 1,
          amount_total: 12_000,
          price: { product: { name: 'Servizio di Conciergerie & Transazione (20%)' } },
        },
      ],
    },
    ...overrides,
  };
}

/** Sola prenotazione: incassata la booking fee, nessun biglietto da comprare. */
function solaPrenotazioneSession(): StripeCheckoutSessionLike {
  return {
    ...cenaCapodannoSession({ id: 'cs_live_solo_pren_001', amount_total: 5_000 }),
    metadata: {
      whatsapp: '393401234567',
      cliente: 'Giulia Bianchi',
      prodotto: 'Prenotazione Cena 55 Milano',
      source: 'whatsapp_concierge',
      locale: '55 Milano',
      evento: 'Prenotazione Cena',
      data_evento: futureDate,
      persone: '4',
      lingua: 'it',
      prenotazione_fissa: 'true',
      solo_prenotazione: 'true',
    },
    customer_details: {
      email: 'giulia.bianchi@gmail.com',
      name: 'Giulia Bianchi',
      phone: '+39 340 123 4567',
      address: { country: 'IT' },
    },
    line_items: {
      data: [
        {
          description: 'Booking fee 55 Milano',
          quantity: 1,
          amount_total: 5_000,
          price: { product: { name: 'Booking fee 55 Milano' } },
        },
      ],
    },
  };
}

async function allegaDocumento(orderId: string, filename = 'Conferma The Dome Milano.pdf'): Promise<string> {
  const order = (await getOrderById(orderId))!;
  const stored = await storeOrderDocument({
    customerId: customerIdForOrder(order),
    orderId: order.id,
    filename,
    bytes: Buffer.from('%PDF-1.7\n1 0 obj\n<<>>\nendobj\n'),
  });
  if (!stored.ok) throw new Error(stored.error);
  await saveOrder({ ...order, documents: [stored.meta] });
  return stored.meta.id;
}

/** Cattura le chiamate a Resend: così l'email risulta davvero inviata, come in produzione. */
function spiaEmail(): { email: Array<{ to: string[]; subject: string; text: string }>; ripristina: () => void } {
  const origFetch = globalThis.fetch;
  process.env.RESEND_API_KEY = 're_test_mock_key_for_unit_test';
  const email: Array<{ to: string[]; subject: string; text: string }> = [];
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    if (url.startsWith('https://api.resend.com/emails')) {
      const body = JSON.parse(String(init?.body || '{}'));
      email.push({ to: Array.isArray(body.to) ? body.to : [body.to], subject: body.subject, text: body.text || '' });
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

test('ogni lingua del CRM ha i cinque modelli, portoghese compreso', () => {
  for (const lang of TEMPLATE_LANGS) {
    for (const kind of ['biglietti', 'tavolo', 'rifiuto_location', 'segnalazione', 'libero'] as const) {
      const t = renderTemplate(kind, lang.id, { nome: 'Yorki', evento: 'Capodanno', locale: 'The Dome' });
      assert.ok(t.subject.trim().length > 3, `${lang.id}/${kind}: oggetto vuoto`);
      assert.ok(t.body.includes('Nightlife Milan Concierge'), `${lang.id}/${kind}: firma mancante`);
      assert.ok(!/\{(nome|evento|locale|data|orario|persone|lista|ordine|importo)\}/.test(t.body), `${lang.id}/${kind}: segnaposto non sostituito`);
    }
  }
  const pt = renderTemplate('biglietti', 'pt', { nome: 'Yorki' });
  assert.match(pt.body, /Olá Yorki/);
});

test('decideAutoDispatch: lingua del cliente, modello giusto e motivi di fermo', async () => {
  clearMemoryStoreForTests();
  const order = buildExternalOrderFromStripe({ session: cenaCapodannoSession() })!;
  await saveOrder(order);

  assert.equal(autoDispatchLanguage(null, order), 'pt', 'lingua parlata «portoghese» → modelli pt');
  assert.equal(autoDispatchLanguage('russo', order), 'ru', 'la lingua del profilo vince');
  assert.equal(autoDispatchTemplateKind(order), 'biglietti');

  const senzaDoc = decideAutoDispatch(order, 'acquistato_da_inviare', null);
  assert.equal(senzaDoc.send, false);
  if (!senzaDoc.send) assert.equal(senzaDoc.reason, 'senza_documenti');

  await allegaDocumento(order.id);
  const conDoc = decideAutoDispatch((await getOrderById(order.id))!, 'acquistato_da_inviare', null);
  assert.equal(conDoc.send, true);
  if (conDoc.send) {
    assert.equal(conDoc.lang, 'pt');
    assert.equal(conDoc.kind, 'biglietti');
    assert.equal(conDoc.docIds.length, 1);
  }

  assert.equal(decideAutoDispatch((await getOrderById(order.id))!, 'da_acquistare', null).send, false);
  const tavolo = buildExternalOrderFromStripe({
    session: cenaCapodannoSession({
      id: 'cs_live_tavolo_001',
      line_items: {
        data: [
          {
            description: 'Tavolo Privé Gold',
            quantity: 1,
            amount_total: 150_000,
            price: { product: { name: 'Tavolo Privé Gold' } },
          },
        ],
      },
    }),
  })!;
  assert.equal(autoDispatchTemplateKind(tavolo), 'tavolo');
});

test('biglietto segnato acquistato: partono email e WhatsApp, l\u2019ordine diventa confermato ed evaso, e non parte due volte', async () => {
  clearMemoryStoreForTests();
  const order = buildExternalOrderFromStripe({ session: cenaCapodannoSession() })!;
  await saveOrder(order);
  const custId = customerIdForOrder(order);
  await allegaDocumento(order.id);
  const spia = spiaEmail();
  try {
    await updateOrderFulfillment(custId, order.id, { status: 'acquistato_da_inviare' });

    assert.equal(spia.email.length, 1, 'una sola email al cliente');
    assert.deepEqual(spia.email[0].to, ['cliente.brasile@example.com']);
    assert.match(spia.email[0].subject, /bilhetes|Mesa confirmada/i, 'oggetto in portoghese');
    assert.match(spia.email[0].text, /Nightlife Milan Concierge/);

    const coda = await leaseWhatsappOutbox(10);
    assert.equal(coda.length, 1, 'un solo messaggio WhatsApp in coda');
    assert.equal(coda[0].toDigits, '5511993764171');
    assert.equal(coda[0].device, 'secondo');
    assert.equal(coda[0].attachments.length, 1, 'il documento viaggia anche su WhatsApp');

    const stored = (await getOrderById(order.id))!;
    assert.equal(stored.fulfillment?.status, 'inviato_cliente');
    assert.ok(stored.fulfillment?.sentToCustomerAt);
    assert.ok(stored.fulfillment?.autoDispatchAt);
    assert.equal(stored.fulfillment?.autoDispatchLang, 'pt');
    assert.equal(stored.fulfillment?.autoDispatchError, null);

    const profile = (await readCustomerProfile(custId))!;
    assert.equal(effectiveLeadStage(profile, [stored]), 'confermato_evaso');
    assert.equal(profile.communications.length, 2, 'email e WhatsApp nello storico invii');
    assert.ok(profile.activity.some((a) => a.text.includes('confermato ed evaso')));

    // Secondo salvataggio dello stesso stato: nessun nuovo invio.
    await updateOrderFulfillment(custId, order.id, { status: 'acquistato_da_inviare' });
    assert.equal(spia.email.length, 1, 'nessuna seconda email');
    assert.equal((await leaseWhatsappOutbox(10)).length, 0, 'nessun secondo messaggio in coda');
  } finally {
    spia.ripristina();
  }
});

test('ordine senza documenti: nessun invio, lo stato resta da evadere con il motivo per l\u2019operatore', async () => {
  clearMemoryStoreForTests();
  const order = buildExternalOrderFromStripe({ session: cenaCapodannoSession({ id: 'cs_live_dome_senza_doc' }) })!;
  await saveOrder(order);
  const custId = customerIdForOrder(order);

  const origFetch = globalThis.fetch;
  process.env.RESEND_API_KEY = 're_explosive_if_called';
  let chiamate = 0;
  globalThis.fetch = (async (url: string | URL | Request) => {
    chiamate += 1;
    throw new Error(`Nessuna chiamata ammessa senza documenti: ${String(url)}`);
  }) as typeof fetch;
  try {
    await updateOrderFulfillment(custId, order.id, { status: 'acquistato_da_inviare' });
    assert.equal(chiamate, 0);
    const stored = (await getOrderById(order.id))!;
    assert.equal(stored.fulfillment?.status, 'acquistato_da_inviare');
    assert.equal(stored.fulfillment?.autoDispatchAt ?? null, null);
    assert.equal(stored.fulfillment?.autoDispatchError, AUTO_DISPATCH_SKIP_LABELS.senza_documenti);
    assert.equal((await leaseWhatsappOutbox(10)).length, 0);
  } finally {
    globalThis.fetch = origFetch;
    delete process.env.RESEND_API_KEY;
  }
});

test('sola prenotazione confermata: il cliente riceve la conferma e resta «prenotazione confermata»', async () => {
  clearMemoryStoreForTests();
  const order = buildExternalOrderFromStripe({ session: solaPrenotazioneSession() })!;
  await saveOrder(order);
  const custId = customerIdForOrder(order);
  await allegaDocumento(order.id, 'Conferma 55 Milano.pdf');
  const spia = spiaEmail();
  try {
    const res = await confirmReservationDoneOrder(custId, order.id, { operatorNotes: 'Tavolo a nome Bianchi' });
    assert.equal(res.ok, true);
    assert.equal(spia.email.length, 1);
    assert.deepEqual(spia.email[0].to, ['giulia.bianchi@gmail.com']);
    assert.match(spia.email[0].subject, /biglietti|Tavolo confermato/i, 'oggetto in italiano');

    const coda = await leaseWhatsappOutbox(10);
    assert.equal(coda.length, 1);
    assert.equal(coda[0].toDigits, '393401234567');

    const stored = (await getOrderById(order.id))!;
    assert.equal(stored.fulfillment?.status, 'prenotazione_confermata', 'la sola prenotazione non diventa «inviato al cliente»');
    assert.ok(stored.fulfillment?.autoDispatchAt);
    const profile = (await readCustomerProfile(custId))!;
    assert.equal(effectiveLeadStage(profile, [stored]), 'confermato_evaso');
  } finally {
    spia.ripristina();
  }
});
