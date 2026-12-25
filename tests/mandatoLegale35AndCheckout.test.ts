import { CONCIERGE_FEES_HEAD_35 } from '@/lib/single-pass/i18n35';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { POST as checkoutPost } from '../app/api/single-pass/checkout/route';
import { POST as orderPayPost } from '../app/api/single-pass/orders/[orderId]/pay/route';
import { FOOTER_COPY } from '../lib/footerLocaleCopy';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import {
  MAGISTER_MIDA_COMPANY,
  getMagisterMidaLegalDocument,
} from '../lib/legal/magisterMidaLegal35';
import { createOrderResumeToken } from '../lib/single-pass/auth';
import { buildSinglePassOrderEmail } from '../lib/single-pass/email';
import { ORDER_EMAIL_COPY_35 } from '../lib/single-pass/emailCopy35';
import {
  CURRENT_TERMS_VERSION,
  MANDATE_COPY_35,
  formatFullMandateCheckboxText35,
} from '../lib/single-pass/mandateCopy35';
import {
  clearMemoryStoreForTests,
  getOrderById,
  listAllOrderSummaries,
  saveOrder,
} from '../lib/single-pass/store';
import type { SinglePassOrder } from '../lib/single-pass/types';

const REPO_ROOT = path.resolve(__dirname, '..');

test('1) Footer in all 35 locales contains exact Magister Mida LLC, EIN 36-5071848 & 447 Broadway NY address with zero P.IVA/VAT or English fallback', () => {
  assert.equal(Object.keys(FOOTER_COPY).length, 35);
  const itFooter = FOOTER_COPY.it;
  assert.equal(
    itFooter.copyrightLine1,
    '© 2026 Nightlife Milan. Tutti i diritti riservati. Servizio di concierge e assistenza alla prenotazione.',
  );
  assert.equal(
    itFooter.brandOwnerLine2,
    'Il marchio Nightlife Milan è di titolarità di Magister Mida LLC, società statunitense, EIN 36-5071848.',
  );
  assert.equal(
    itFooter.addressLine3,
    'Indirizzo commerciale: 447 Broadway, New York, NY 10013, USA.',
  );

  const forbiddenTaxRe =
    /(?<![\p{L}\p{N}])(?:p\.?\s*iva|partita\s*iva|vat|tva|ust-idnr|nif|nip|dič|cui|αφμ|ддс|инн|2023-001288676)(?![\p{L}\p{N}])/iu;
  const forbiddenOfficeOrSymbolRe =
    /®|\u2014|sede\s+legale|registered\s+office|siège\s+social|sede\s+social|firmensitz|юридический\s+адрес|юридична\s+адреса/iu;

  for (const loc of ALL_35_LOCALES) {
    const f = FOOTER_COPY[loc];
    assert.ok(f, `Missing FOOTER_COPY for ${loc}`);
    assert.ok(f.copyrightLine1.startsWith('© 2026 Nightlife Milan'), `${loc} copyrightLine1 prefix`);
    assert.ok(f.brandOwnerLine2.includes('Nightlife Milan'), `${loc} brandOwnerLine2 brand`);
    assert.ok(f.brandOwnerLine2.includes('Magister Mida LLC'), `${loc} brandOwnerLine2 entity`);
    assert.ok(f.brandOwnerLine2.includes('EIN 36-5071848'), `${loc} brandOwnerLine2 EIN`);
    assert.ok(
      f.addressLine3.includes('447 Broadway, New York, NY 10013, USA'),
      `${loc} addressLine3 exact street`,
    );
    const joined = `${f.copyrightLine1} ${f.brandOwnerLine2} ${f.addressLine3}`;
    assert.equal(forbiddenTaxRe.test(joined), false, `Forbidden tax label in ${loc}: ${joined}`);
    assert.equal(
      forbiddenOfficeOrSymbolRe.test(joined),
      false,
      `Forbidden office/symbol label in ${loc}: ${joined}`,
    );
    if (loc !== 'en') {
      assert.notEqual(
        f.copyrightLine1,
        FOOTER_COPY.en.copyrightLine1,
        `English fallback in ${loc}.copyrightLine1`,
      );
      assert.notEqual(
        f.brandOwnerLine2,
        FOOTER_COPY.en.brandOwnerLine2,
        `English fallback in ${loc}.brandOwnerLine2`,
      );
      assert.notEqual(
        f.addressLine3,
        FOOTER_COPY.en.addressLine3,
        `English fallback in ${loc}.addressLine3`,
      );
    }
  }

  const footerSrc = fs.readFileSync(path.join(REPO_ROOT, 'components/Footer.tsx'), 'utf8');
  const footerLangSrc = fs.readFileSync(
    path.join(REPO_ROOT, 'components/FooterLanguageLinks.tsx'),
    'utf8',
  );
  assert.ok(footerSrc.includes('<FooterLanguageLinks currentLocale={lang} />'));
  assert.ok(footerLangSrc.includes('NEXT_LOCALE='), 'Footer language switcher must persist NEXT_LOCALE cookie');
  assert.ok(
    footerLangSrc.includes('link[rel="alternate"][hreflang='),
    'Footer language switcher must resolve current-page hreflang alternates',
  );
  assert.ok(
    footerLangSrc.includes('window.location.assign'),
    'Footer language switcher must perform clean full navigation across [locale] layouts',
  );
});

test('2, 3, 4) All 4 legal pages (Terms, Privacy, Cookies, Refund) cover all 35 locales natively with clauses 2.1-2.7, #2242 address, updated date & zero contradictions', () => {
  assert.equal(
    MAGISTER_MIDA_COMPANY.principalAddress,
    '447 Broadway, 2nd Floor #2242, New York, NY 10013, USA',
  );
  assert.equal(MAGISTER_MIDA_COMPANY.ein, '36-5071848');
  assert.equal(MAGISTER_MIDA_COMPANY.lastUpdatedIso, '2026-12-25');
  assert.equal('filingId' in MAGISTER_MIDA_COMPANY, false);

  const itTerms = getMagisterMidaLegalDocument('it', 'terms');
  const sec2 = itTerms.sections.find((s) => s.id === 'service-nature-mandate');
  assert.ok(sec2, 'Missing #service-nature-mandate section in IT terms');
  assert.match(sec2.heading, /Natura del servizio e incarico di acquisto/);
  assert.equal(sec2.paragraphs.length, 7);
  assert.equal(
    sec2.paragraphs[0],
    '2.1 Nightlife Milan è il marchio con cui Magister Mida LLC, società a responsabilità limitata (USA), offre un servizio di concierge e assistenza alla prenotazione. Magister Mida LLC non organizza gli eventi e non gestisce i locali.',
  );
  assert.equal(
    sec2.paragraphs[1],
    "2.2 Con l'acquisto di un servizio sul sito (accesso, aperitivo, cena o tavolo), il cliente incarica Nightlife Milan (brand di Magister Mida LLC) di acquistare il biglietto o effettuare la prenotazione in suo nome e per suo conto, presso la biglietteria ufficiale o il canale di prenotazione autorizzato del locale selezionato.",
  );
  assert.equal(
    sec2.paragraphs[2],
    "2.3 Il contratto relativo a ingresso, consumazioni, cena, tavolo ed evento si conclude tra il cliente e il locale o l'organizzatore. Il contratto con Magister Mida LLC riguarda il servizio di concierge, del quale la società resta responsabile.",
  );
  assert.equal(
    sec2.paragraphs[3],
    "2.4 Prima del pagamento sono indicati separatamente: (a) il prezzo del locale o della biglietteria, comprese le sue eventuali commissioni; (b) il corrispettivo del servizio di concierge («Servizio di Conciergerie & Transaction Fees»); (c) il totale. La somma di cui alla lettera (a) è ricevuta per eseguire l'acquisto per conto del cliente ed è destinata al locale o alla biglietteria, senza ricarico.",
  );
  assert.equal(
    sec2.paragraphs[4],
    "2.5 Il cliente riceve: (a) il biglietto o la conferma, con la ricevuta, il documento fiscale o la fattura, ove prevista, emessi dal locale, dall'organizzatore o dalla biglietteria per la loro prestazione; (b) separatamente, la fattura di Magister Mida LLC per il solo servizio di concierge.",
  );
  assert.equal(
    sec2.paragraphs[5],
    "2.6 Se il locale non prevede un biglietto, il servizio consiste nella prenotazione. Il cliente riceve la conferma e la fattura del servizio di concierge; le consumazioni si pagano al locale, salvo diversa indicazione prima dell'acquisto.",
  );
  assert.equal(sec2.paragraphs[6], '2.7 Restano salvi i diritti inderogabili del consumatore.');

  const itPrivacy = getMagisterMidaLegalDocument('it', 'privacy');
  const itPrivacyText = JSON.stringify(itPrivacy);
  assert.ok(
    itPrivacyText.includes(
      'Il titolare del trattamento è Magister Mida LLC, 447 Broadway, 2nd Floor #2242, New York, NY 10013, USA, proprietaria del marchio Nightlife Milan. Contatto: concierge@nightlifemilan.com',
    ),
  );
  assert.ok(
    itPrivacyText.includes(
      "Per eseguire l'incarico, i dati necessari sono comunicati al locale, all'organizzatore o alla biglietteria scelti dal cliente, che li trattano secondo le proprie informative.",
    ),
  );

  const itCookies = getMagisterMidaLegalDocument('it', 'cookies');
  const itCookiesText = JSON.stringify(itCookies);
  assert.ok(
    itCookiesText.includes(
      'Il titolare del trattamento è Magister Mida LLC, 447 Broadway, 2nd Floor #2242, New York, NY 10013, USA, proprietaria del marchio Nightlife Milan. Contatto: concierge@nightlifemilan.com',
    ),
  );

  const itRefund = getMagisterMidaLegalDocument('it', 'refund');
  const itRefundText = JSON.stringify(itRefund);
  assert.ok(itRefundText.includes('incarichi gestiti da Magister Mida LLC'));
  assert.equal(itRefundText.includes('ordini gestiti da Nightlife Milan'), false);
  assert.ok(
    itRefundText.includes(
      "Al biglietto o alla prenotazione si applicano le condizioni del locale o della biglietteria mostrate prima dell'acquisto. Il rimborso della fee «Servizio di Conciergerie & Transaction Fees» è regolato separatamente dai presenti Termini. Se l'evento è annullato dal locale e non riprogrammato, resta il rimborso integrale già previsto, compresa la fee «Servizio di Conciergerie & Transaction Fees». Restano salvi i diritti di legge del consumatore.",
    ),
  );

  const contradictionRe =
    /markets and sells|vendiamo biglietti|biglietti in vendita da noi|we sell tickets|tickets sold by us|ordini gestiti da Nightlife Milan|serviced by Nightlife Milan|\bp\.?\s*iva\b|\bvat\b|2023-001288676/i;

  const enTerms = getMagisterMidaLegalDocument('en', 'terms');
  const enPrivacy = getMagisterMidaLegalDocument('en', 'privacy');
  const enCookies = getMagisterMidaLegalDocument('en', 'cookies');
  const enRefund = getMagisterMidaLegalDocument('en', 'refund');

  for (const loc of ALL_35_LOCALES) {
    const tDoc = getMagisterMidaLegalDocument(loc, 'terms');
    const pDoc = getMagisterMidaLegalDocument(loc, 'privacy');
    const cDoc = getMagisterMidaLegalDocument(loc, 'cookies');
    const rDoc = getMagisterMidaLegalDocument(loc, 'refund');

    assert.ok(tDoc.sections.some((s) => s.id === 'image-license'), `Missing #image-license in ${loc}`);
    const mandateSec = tDoc.sections.find((s) => s.id === 'service-nature-mandate');
    assert.ok(mandateSec && mandateSec.paragraphs.length === 7, `Missing 2.1-2.7 in ${loc}`);
    for (let i = 0; i < 7; i += 1) {
      assert.ok(
        mandateSec.paragraphs[i].startsWith(`2.${i + 1} `),
        `Clause 2.${i + 1} prefix missing in ${loc}`,
      );
    }
    assert.ok(mandateSec.body.includes(CONCIERGE_FEES_HEAD_35[loc]), `Fee name missing in ${loc} 2.4`);

    for (const doc of [tDoc, pDoc, cDoc, rDoc]) {
      const raw = JSON.stringify(doc);
      assert.ok(raw.includes('2026'), `Updated year 2026 missing in ${loc} ${doc.kind}`);
      assert.ok(
        raw.includes('447 Broadway, 2nd Floor #2242, New York, NY 10013, USA'),
        `Full #2242 address missing in ${loc} ${doc.kind}`,
      );
      assert.ok(raw.includes('Magister Mida LLC'), `Magister Mida LLC missing in ${loc} ${doc.kind}`);
      assert.equal(contradictionRe.test(raw), false, `Contradiction found in ${loc} ${doc.kind}`);
    }

    assert.ok(JSON.stringify(pDoc).includes('concierge@nightlifemilan.com'));
    assert.ok(JSON.stringify(cDoc).includes('concierge@nightlifemilan.com'));
    assert.ok(JSON.stringify(rDoc).includes(CONCIERGE_FEES_HEAD_35[loc]));
    for (const doc of [tDoc, rDoc]) assert.equal(/booking fee/i.test(JSON.stringify(doc)), false, `Old fee name in ${loc} ${doc.kind}`);

    if (loc !== 'en') {
      assert.notEqual(tDoc.sections[1].body, enTerms.sections[1].body, `EN fallback in ${loc} terms`);
      assert.notEqual(pDoc.sections[0].body, enPrivacy.sections[0].body, `EN fallback in ${loc} privacy`);
      assert.notEqual(cDoc.sections[0].body, enCookies.sections[0].body, `EN fallback in ${loc} cookies`);
      assert.notEqual(rDoc.sections[0].body, enRefund.sections[0].body, `EN fallback in ${loc} refund`);
      assert.notEqual(tDoc.updatedLabel, enTerms.updatedLabel, `EN updatedLabel fallback in ${loc}`);
    }
  }
});

test('5) Checkout mandate checkbox, separate breakdown & persistence of termsAcceptedAt + termsVersion across checkout and resume /pay (zero real payments)', async () => {
  assert.equal(
    formatFullMandateCheckboxText35('it'),
    'Incarico Nightlife Milan (brand di Magister Mida LLC) di acquistare il biglietto o effettuare la prenotazione in mio nome e per mio conto e accetto i Termini e Condizioni.',
  );

  for (const loc of ALL_35_LOCALES) {
    const m = MANDATE_COPY_35[loc];
    assert.ok(m, `Missing MANDATE_COPY_35 for ${loc}`);
    const full = formatFullMandateCheckboxText35(loc);
    assert.ok(
      full.includes('Magister Mida LLC') && full.includes('Nightlife Milan') && !full.includes('(Nightlife Milan)'),
      `Missing entity in ${loc} checkbox`,
    );
    assert.ok(m.bookingFeeLabel === CONCIERGE_FEES_HEAD_35[loc], `Fee name differs from Stripe line in ${loc}`);
    assert.ok(m.venuePriceLabel.length >= 2, `Empty venuePriceLabel in ${loc}`);
    assert.ok(m.totalLabel.length >= 2, `Empty totalLabel in ${loc}`);
    if (loc !== 'en') {
      assert.notEqual(full, formatFullMandateCheckboxText35('en'), `EN fallback in ${loc} checkbox`);
    }
  }

  const checkoutViewSrc = fs.readFileSync(
    path.join(REPO_ROOT, 'components/single-pass/SinglePassCheckoutView.tsx'),
    'utf8',
  );
  assert.ok(
    checkoutViewSrc.includes('const [acceptedTerms, setAcceptedTerms] = useState(false);'),
    'acceptedTerms must be initialized to false (never pre-checked)',
  );
  assert.ok(checkoutViewSrc.includes('data-checkout-mandate-breakdown="true"'));
  assert.ok(checkoutViewSrc.includes('data-checkout-mandate-box="true"'));

  const prevToken = process.env.BLOB_READ_WRITE_TOKEN;
  const prevStripeKey = process.env.STRIPE_SECRET_KEY;
  const origFetch = globalThis.fetch;
  delete process.env.BLOB_READ_WRITE_TOKEN;
  process.env.STRIPE_SECRET_KEY = 'sk_test_mandate_verification_000000';
  clearMemoryStoreForTests();

  const capturedStripeBodies: string[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
    if (url.includes('/v1/payment_intents')) {
      if (init?.method === 'POST') {
        capturedStripeBodies.push(String(init.body || ''));
        return new Response(
          JSON.stringify({
            id: 'pi_test_mandate_ok_1',
            client_secret: 'pi_test_mandate_ok_1_secret_abc',
            status: 'requires_payment_method',
            amount: 12000,
            currency: 'eur',
            automatic_payment_methods: { enabled: true },
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        );
      }
      return new Response(
        JSON.stringify({
          id: 'pi_test_mandate_ok_1',
          client_secret: 'pi_test_mandate_ok_1_secret_abc',
          status: 'requires_payment_method',
          amount: 12000,
          currency: 'eur',
          automatic_payment_methods: { enabled: true },
          metadata: {},
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    }
    return new Response(JSON.stringify({ rates: { EUR: 1 } }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }) as typeof fetch;

  try {
    // 5a. Reject unchecked checkbox
    const resUnchecked = await checkoutPost(
      new Request('https://nightlifemilan.com/api/single-pass/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', origin: 'https://nightlifemilan.com' },
        body: JSON.stringify({
          locale: 'it',
          currency: 'EUR',
          items: [{ skuId: 'justme-club-entry', quantity: 1 }],
          fullName: 'Giulia Verdi',
          email: 'giulia.mandato@example.com',
          whatsapp: '+39 340 9988776',
          age: 32,
          country: 'Italia',
          acceptedTerms: false,
        }),
      }),
    );
    assert.equal(resUnchecked.status, 400);
    const jsonUnchecked = (await resUnchecked.json()) as { code?: string };
    assert.equal(jsonUnchecked.code, 'TERMS_REQUIRED');

    // 5b. Reject stale termsVersion
    const resStaleVer = await checkoutPost(
      new Request('https://nightlifemilan.com/api/single-pass/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', origin: 'https://nightlifemilan.com' },
        body: JSON.stringify({
          locale: 'it',
          currency: 'EUR',
          items: [{ skuId: 'justme-club-entry', quantity: 1 }],
          fullName: 'Giulia Verdi',
          email: 'giulia.mandato@example.com',
          whatsapp: '+39 340 9988776',
          age: 32,
          country: 'Italia',
          acceptedTerms: true,
          termsVersion: '2025-01-01',
        }),
      }),
    );
    assert.equal(resStaleVer.status, 400);

    // 5c. Accept valid mandate and verify date, time & version persisted
    const beforeMs = Date.now();
    const resOk = await checkoutPost(
      new Request('https://nightlifemilan.com/api/single-pass/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', origin: 'https://nightlifemilan.com' },
        body: JSON.stringify({
          locale: 'it',
          currency: 'EUR',
          items: [{ skuId: 'justme-club-entry', quantity: 1 }],
          fullName: 'Giulia Verdi',
          email: 'giulia.mandato@example.com',
          whatsapp: '+39 340 9988776',
          age: 32,
          country: 'Italia',
          acceptedTerms: true,
          termsVersion: CURRENT_TERMS_VERSION,
        }),
      }),
    );
    const afterMs = Date.now();
    assert.equal(resOk.status, 200);
    const jsonOk = (await resOk.json()) as {
      ok?: boolean;
      orderId?: string;
      subtotalBaseCents?: number;
      feeCents?: number;
      totalEurCents?: number;
      termsAcceptedAt?: string;
      termsVersion?: string;
    };
    assert.equal(jsonOk.ok, true);
    assert.ok(jsonOk.orderId);
    assert.equal(jsonOk.termsVersion, '2026-12-25.1');
    assert.ok(jsonOk.termsAcceptedAt);

    const savedOrder = await getOrderById(jsonOk.orderId);
    assert.ok(savedOrder);
    assert.equal(savedOrder.termsVersion, '2026-12-25.1');
    assert.ok(savedOrder.termsAcceptedAt);
    const parsedTs = Date.parse(savedOrder.termsAcceptedAt);
    assert.ok(parsedTs >= beforeMs - 1000 && parsedTs <= afterMs + 1000);
    assert.equal(savedOrder.totalCents, savedOrder.subtotalBaseCents + savedOrder.feeCents);

    const summaries = await listAllOrderSummaries();
    const summary = summaries.find((s) => s.id === jsonOk.orderId);
    assert.ok(summary);
    assert.equal(summary.termsVersion, '2026-12-25.1');
    assert.equal(summary.termsAcceptedAt, savedOrder.termsAcceptedAt);

    assert.ok(capturedStripeBodies.length >= 1);
    const piParams = new URLSearchParams(capturedStripeBodies[0]);
    assert.equal(piParams.get('metadata[terms_version]'), '2026-12-25.1');
    assert.equal(piParams.get('metadata[terms_accepted_at]'), savedOrder.termsAcceptedAt);

    // 5d. Legacy unpaid order resumed via /pay requires termsAccepted and records it upon acceptance
    const legacyOrder: SinglePassOrder = {
      ...savedOrder,
      id: 'NLM-SP-20261130-LEGACY',
      termsAcceptedAt: null,
      termsVersion: null,
    };
    await saveOrder(legacyOrder);
    const rToken = createOrderResumeToken(legacyOrder.id, legacyOrder.customer.email);

    const resumeCheck = await orderPayPost(
      new Request(`https://nightlifemilan.com/api/single-pass/orders/${legacyOrder.id}/pay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', origin: 'https://nightlifemilan.com' },
        body: JSON.stringify({ resumeToken: rToken }),
      }),
      { params: Promise.resolve({ orderId: legacyOrder.id }) },
    );
    assert.equal(resumeCheck.status, 200);
    const resumeJson1 = (await resumeCheck.json()) as { termsAccepted?: boolean };
    assert.equal(resumeJson1.termsAccepted, false);

    const resumeAccept = await orderPayPost(
      new Request(`https://nightlifemilan.com/api/single-pass/orders/${legacyOrder.id}/pay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', origin: 'https://nightlifemilan.com' },
        body: JSON.stringify({
          resumeToken: rToken,
          acceptedTerms: true,
          termsVersion: CURRENT_TERMS_VERSION,
        }),
      }),
      { params: Promise.resolve({ orderId: legacyOrder.id }) },
    );
    assert.equal(resumeAccept.status, 200);
    const resumeJson2 = (await resumeAccept.json()) as { termsAccepted?: boolean };
    assert.equal(resumeJson2.termsAccepted, true);
    const updatedLegacy = await getOrderById(legacyOrder.id);
    assert.equal(updatedLegacy?.termsVersion, '2026-12-25.1');
    assert.ok(updatedLegacy?.termsAcceptedAt);
  } finally {
    globalThis.fetch = origFetch;
    clearMemoryStoreForTests();
    if (prevToken !== undefined) process.env.BLOB_READ_WRITE_TOKEN = prevToken;
    else delete process.env.BLOB_READ_WRITE_TOKEN;
    if (prevStripeKey !== undefined) process.env.STRIPE_SECRET_KEY = prevStripeKey;
    else delete process.env.STRIPE_SECRET_KEY;
  }
});

test('6) Confirmation email covers all 35 locales with exact mandate confirmation text in HTML and plain-text and separate breakdown', () => {
  const exactItEmail =
    'Abbiamo ricevuto il tuo incarico. Riceverai il biglietto o la conferma, con il documento emesso dal locale o dalla biglietteria ove previsto e, separatamente, la nostra fattura per il servizio di concierge.';
  assert.equal(ORDER_EMAIL_COPY_35.it.mandateIntro, exactItEmail);

  const baseOrder: SinglePassOrder = {
    id: 'NLM-SP-20261202-TEST01',
    accessPin: 'AB12CD',
    memberId: 'mbr_test01',
    status: 'paid',
    createdAt: '2026-12-02T22:00:00.000Z',
    updatedAt: '2026-12-02T22:01:00.000Z',
    paidAt: '2026-12-02T22:01:00.000Z',
    locale: 'it',
    customer: {
      fullName: 'Marco Rossi',
      email: 'marco.rossi@example.com',
      whatsapp: '+39 340 1234567',
      age: 34,
      country: 'Italia',
      spokenLanguages: ['Italiano'],
    },
    items: [
      {
        skuId: 'justme-club-entry',
        venueId: 'justme',
        venueName: 'Just Me Milano',
        eventSlug: 'capodanno-justme-milano-torre-branca',
        category: 'club-entry',
        title: 'Ingresso Dopocena Capodanno',
        arrivalTime: '23:30',
        guestsPerUnit: 1,
        totalGuests: 1,
        channel: 'venue',
        feeRate: 0.2,
        unitBaseCents: 8000,
        unitFeeCents: 1600,
        unitTotalCents: 9600,
        quantity: 1,
        lineBaseCents: 8000,
        lineFeeCents: 1600,
        lineTotalCents: 9600,
      },
    ],
    totalHeadcount: 1,
    subtotalBaseCents: 8000,
    feeRate: 0.2,
    feeCents: 1600,
    totalCents: 9600,
    currency: 'eur',
    presentmentCurrency: 'EUR',
    presentmentSubtotalMinor: 8000,
    presentmentFeeMinor: 1600,
    presentmentTotalMinor: 9600,
    fxRate: 1,
    fxTimestamp: '2026-12-02T22:00:00.000Z',
    stripeSessionId: null,
    stripePaymentIntentId: 'pi_test_01',
    stripeCheckoutUrl: null,
    whatsappGroupStatus: 'scheduled_dec_20',
    whatsappGroupInviteUrl: null,
    confirmationEmailSentAt: '2026-12-02T22:01:00.000Z',
    emailDeliveryError: null,
    termsAcceptedAt: '2026-12-02T22:00:00.000Z',
    termsVersion: CURRENT_TERMS_VERSION,
  };

  for (const loc of ALL_35_LOCALES) {
    const emailMsg = buildSinglePassOrderEmail({ ...baseOrder, locale: loc });
    const pack = ORDER_EMAIL_COPY_35[loc];
    assert.ok(emailMsg.html.includes(pack.mandateIntro.replace(/&/g, '&amp;')), `HTML missing mandateIntro in ${loc}`);
    assert.ok(emailMsg.text.includes(pack.mandateIntro), `Text missing mandateIntro in ${loc}`);
    assert.ok(emailMsg.html.includes(CONCIERGE_FEES_HEAD_35[loc].replace(/&/g, '&amp;')), `HTML missing fee name in ${loc}`);
    assert.ok(emailMsg.text.includes(CONCIERGE_FEES_HEAD_35[loc]), `Text missing fee name in ${loc}`);
    assert.equal(/\bstripe\b/i.test(emailMsg.html), false, `Forbidden Stripe word in ${loc} HTML`);
    assert.equal(/\bstripe\b/i.test(emailMsg.text), false, `Forbidden Stripe word in ${loc} Text`);
    if (loc === 'ar') {
      assert.ok(emailMsg.html.includes('dir="rtl"'), 'Arabic email must set dir="rtl"');
    }
    if (loc !== 'en') {
      assert.notEqual(
        pack.mandateIntro,
        ORDER_EMAIL_COPY_35.en.mandateIntro,
        `English fallback in ${loc} email mandateIntro`,
      );
    }
  }
});
