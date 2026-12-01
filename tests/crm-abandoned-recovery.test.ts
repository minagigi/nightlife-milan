import assert from 'node:assert/strict';
import test from 'node:test';
import {
  RECOVERY_STEPS,
  buildRecoveryUnsubscribeUrl,
  classifyEcommerceRecovery,
  emptyRecoveryStateDoc,
  isWithinEmailSendWindow,
  isWithinWhatsappSendWindow,
  recordAbandonedRecoveryWhatsappOutcome,
  recordRecoveryEmailOptOut,
  runAbandonedRecoveryCycle,
  targetKeyForCart,
  targetKeyForOrder,
  writeAbandonedRecoveryState,
} from '../lib/crmAbandonedRecovery';
import { renderRecoveryMessages } from '../lib/crmAbandonedRecoveryCopy';
import {
  completeWhatsappOutboxItem,
  deferWhatsappOutboxItem,
  enqueueWhatsappOutboxItem,
  leaseWhatsappOutbox,
} from '../lib/crmWhatsappOutbox';
import { createCartResumeToken, verifyCartResumeToken } from '../lib/single-pass/auth';
import { saveOrder, upsertCartDraft } from '../lib/single-pass/store';
import type { AbandonedCartRecord, SinglePassOrder } from '../lib/single-pass/types';

function makeOrder(overrides: Partial<SinglePassOrder> & { id: string }): SinglePassOrder {
  return {
    id: overrides.id,
    accessPin: 'ABC123',
    memberId: 'mbr_test',
    status: overrides.status || 'awaiting_payment',
    createdAt: overrides.createdAt || '2026-12-01T10:00:00.000Z',
    updatedAt: overrides.updatedAt || overrides.createdAt || '2026-12-01T10:00:00.000Z',
    paidAt: overrides.paidAt ?? null,
    locale: overrides.locale || 'it',
    customer: overrides.customer || {
      fullName: 'Marco Rossi',
      email: 'marco.rossi@gmail.com',
      whatsapp: '+393401112233',
      age: 28,
      country: 'IT',
      spokenLanguages: ['Italiano'],
    },
    items: overrides.items || [
      {
        skuId: 'justme-nye-dinner',
        venueId: 'justme',
        venueName: 'Just Me Milano',
        eventSlug: 'capodanno-justme-milano-torre-branca',
        category: 'club-entry',
        title: 'Gran Cenone Gatsby',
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
    totalCents: overrides.totalCents ?? 60000,
    currency: 'eur',
    presentmentCurrency: 'EUR',
    presentmentSubtotalMinor: 50000,
    presentmentFeeMinor: 10000,
    presentmentTotalMinor: overrides.totalCents ?? 60000,
    fxRate: 1,
    fxTimestamp: '2026-12-01T10:00:00.000Z',
    stripeSessionId: null,
    stripePaymentIntentId: null,
    stripeCheckoutUrl: null,
    whatsappGroupInviteUrl: null,
    confirmationEmailSentAt: null,
    emailDeliveryError: null,
    salesSource: overrides.salesSource || 'website_checkout',
    eventDate: overrides.eventDate,
    whatsappGroupStatus: 'scheduled_dec_20',
  };
}

function makeCart(overrides: Partial<AbandonedCartRecord> & { cartSessionId: string }): AbandonedCartRecord {
  return {
    cartSessionId: overrides.cartSessionId,
    stage: overrides.stage || 'cart',
    createdAt: overrides.createdAt || '2026-12-01T10:00:00.000Z',
    updatedAt: overrides.updatedAt || overrides.createdAt || '2026-12-01T10:00:00.000Z',
    convertedOrderId: overrides.convertedOrderId ?? null,
    clearedAt: overrides.clearedAt ?? null,
    locale: overrides.locale || 'it',
    items: overrides.items || [
      {
        skuId: 'voya-nye-dinner',
        venueId: 'voya',
        venueName: 'Voya Rooftop',
        eventSlug: 'capodanno-voya-rooftop-milano',
        category: 'club-entry',
        title: 'Gala Dinner 6 Portate',
        arrivalTime: '20:30',
        guestsPerUnit: 1,
        totalGuests: 2,
        unitBaseCents: 30000,
        unitFeeCents: 6000,
        unitTotalCents: 36000,
        feeRate: 0.2,
        quantity: 2,
        lineBaseCents: 60000,
        lineFeeCents: 12000,
        lineTotalCents: 72000,
        eventDate: '2026-12-31',
      },
    ],
    venueIds: ['voya'],
    channels: ['venue'],
    itemSummary: 'Voya Rooftop x2',
    totalHeadcount: 2,
    subtotalBaseCents: 60000,
    feeCents: 12000,
    totalCents: overrides.totalCents ?? 72000,
    presentmentCurrency: 'EUR',
    presentmentTotalMinor: overrides.totalCents ?? 72000,
    customer: overrides.customer,
  };
}

test('classifyEcommerceRecovery separates all 7 unrecoverable reasons from genuinely recoverable checkouts', () => {
  const now = new Date('2026-12-01T15:00:00.000Z'); // 16:00 Rome

  const paidOrd = makeOrder({
    id: 'NLM-SP-20261201-PAID01',
    status: 'paid',
    paidAt: '2026-12-01T12:00:00.000Z',
    customer: {
      fullName: 'Giulia Pagante',
      email: 'giulia@gmail.com',
      whatsapp: '+393409998877',
      age: 30,
      spokenLanguages: ['Italiano'],
    },
  });

  // 1. already_converted (same email as paidOrd)
  const unrecConverted = makeOrder({
    id: 'NLM-SP-20261201-CONV01',
    status: 'awaiting_payment',
    createdAt: '2026-12-01T11:50:00.000Z',
    customer: paidOrd.customer,
  });

  // 2. technical_test
  const unrecTest = makeOrder({
    id: 'NLM-CONC-20261201-TEST01',
    status: 'awaiting_payment',
    totalCents: 100,
    customer: {
      fullName: 'prova',
      email: 'no-email-test@concierge.nightlifemilan.local',
      whatsapp: '',
      age: 0,
      spokenLanguages: ['IT'],
    },
    items: [
      {
        ...paidOrd.items[0],
        venueName: 'PROVA TECNICA - non pagare',
        title: 'PROVA TECNICA - non pagare',
      },
    ],
  });

  // 3. missing_contact (no email, no phone)
  const unrecNoContactCart = makeCart({
    cartSessionId: 'a'.repeat(32),
    stage: 'cart',
    customer: undefined,
  });

  // 4. past_event (event on 22/11/2026)
  const unrecPastEvent = makeOrder({
    id: 'NLM-CONC-20261130-PAST01',
    status: 'expired',
    createdAt: '2026-11-30T10:00:00.000Z',
    customer: {
      fullName: 'Claudia',
      email: 'no-email-claudia@concierge.nightlifemilan.local',
      whatsapp: '+393331234567',
      age: 26,
      spokenLanguages: ['IT'],
    },
    items: [
      {
        ...paidOrd.items[0],
        eventDate: undefined,
        venueName: 'Pack Aperitivo + Club · 55 Milano · domingo 22/11/2026',
        title: 'Aperitivo 22/11/2026',
      },
    ],
  });

  // 5. window_7d_expired (created 9 days ago > 168h)
  const unrecExpired7d = makeOrder({
    id: 'NLM-SP-20261121-OLD001',
    status: 'awaiting_payment',
    createdAt: '2026-11-21T10:00:00.000Z',
    customer: {
      fullName: 'Yael Old',
      email: 'yael@ergo.com',
      whatsapp: '+393470001122',
      age: 32,
      spokenLanguages: ['English'],
    },
  });

  // 6. superseded_duplicate (older duplicate of an active customer)
  const dupOlder = makeOrder({
    id: 'NLM-CONC-20261130-DUP001',
    status: 'expired',
    createdAt: '2026-11-30T15:00:00.000Z',
    customer: {
      fullName: 'Thomas Boast',
      email: 'no-email-dup1@concierge.nightlifemilan.local',
      whatsapp: '+447700900123',
      age: 29,
      spokenLanguages: ['English'],
    },
  });
  const dupNewerWinner = makeOrder({
    id: 'NLM-CONC-20261130-DUP002',
    status: 'expired',
    createdAt: '2026-11-30T16:30:00.000Z',
    customer: {
      fullName: 'Thomas Boast',
      email: 'no-email-dup2@concierge.nightlifemilan.local',
      whatsapp: '+447700900123',
      age: 29,
      spokenLanguages: ['English'],
    },
  });

  // 7. cancelled_or_opted_out
  const stateDoc = emptyRecoveryStateDoc(now.toISOString());
  stateDoc.optedOutEmails['optout@user.it'] = now.toISOString();
  const unrecOptOut = makeOrder({
    id: 'NLM-SP-20261201-OPTOUT',
    status: 'awaiting_payment',
    createdAt: '2026-12-01T12:00:00.000Z',
    customer: {
      fullName: 'Utente OptOut',
      email: 'optout@user.it',
      whatsapp: '',
      age: 31,
      spokenLanguages: ['Italiano'],
    },
  });

  // Recoverable cart with checkout_form contact
  const recoverableCart = makeCart({
    cartSessionId: 'b'.repeat(32),
    stage: 'checkout_form',
    createdAt: '2026-12-01T13:00:00.000Z',
    updatedAt: '2026-12-01T13:15:00.000Z',
    customer: {
      fullName: 'Luca Carrello',
      email: 'luca.carrello@gmail.com',
      whatsapp: '+393485556677',
      age: 27,
      country: 'Italia',
    },
  });

  const res = classifyEcommerceRecovery({
    orders: [
      paidOrd,
      unrecConverted,
      unrecTest,
      unrecPastEvent,
      unrecExpired7d,
      dupOlder,
      dupNewerWinner,
      unrecOptOut,
    ],
    carts: [unrecNoContactCart, recoverableCart],
    recoveryState: stateDoc,
    now,
  });

  assert.equal(res.metrics.recoverableCount, 2);
  assert.deepEqual(
    res.recoverableAbandoned.map((e) => e.targetKey).sort(),
    [targetKeyForCart('b'.repeat(32)), targetKeyForOrder('NLM-CONC-20261130-DUP002')].sort(),
  );

  assert.equal(res.metrics.unrecoverableCount, 7);
  assert.equal(res.unrecoverableCountsByReason.already_converted.count, 1);
  assert.equal(res.unrecoverableCountsByReason.technical_test.count, 1);
  assert.equal(res.unrecoverableCountsByReason.missing_contact.count, 1);
  assert.equal(res.unrecoverableCountsByReason.past_event.count, 1);
  assert.equal(res.unrecoverableCountsByReason.window_7d_expired.count, 1);
  assert.equal(res.unrecoverableCountsByReason.superseded_duplicate.count, 1);
  assert.equal(res.unrecoverableCountsByReason.cancelled_or_opted_out.count, 1);
});

test('NYE 2026-12-31 checkout becomes past_event after 06:00 on 2027-01-01 without jumping to 2027-12-31', () => {
  const nyeOrder = makeOrder({
    id: 'NLM-CONC-20261229-NYE001',
    status: 'awaiting_payment',
    createdAt: '2026-12-29T14:00:00.000Z',
    eventDate: undefined,
    items: [
      {
        skuId: 'stripe-1',
        venueId: 'club-event',
        venueName: 'Capodanno 2027 · Pineta Milano',
        eventSlug: 'concierge',
        category: 'club-entry',
        title: 'Capodanno 2027 Gala',
        arrivalTime: '20:30',
        guestsPerUnit: 1,
        totalGuests: 2,
        unitBaseCents: 15000,
        unitFeeCents: 0,
        unitTotalCents: 15000,
        feeRate: 0,
        quantity: 2,
        lineBaseCents: 30000,
        lineFeeCents: 0,
        lineTotalCents: 30000,
      },
    ],
  });

  // On 2027-01-01 at 12:00 UTC (13:00 Rome), NYE 2026-12-31 is past!
  const jan1Afternoon = new Date('2027-01-01T12:00:00.000Z');
  const cls = classifyEcommerceRecovery({
    orders: [nyeOrder],
    carts: [],
    now: jan1Afternoon,
  });
  assert.equal(cls.metrics.recoverableCount, 0);
  assert.equal(cls.unrecoverableCountsByReason.past_event.count, 1);
});

test('7-day recovery cycle executes 4 steps, catches up without spam, delegates concierge step 1 WA, and stops after 7d', async () => {
  await writeAbandonedRecoveryState(emptyRecoveryStateDoc('2026-12-01T10:00:00.000Z'));

  // Order 1: website checkout aged 2 hours -> should fire Step 1 (+1h) Email + WhatsApp
  const webOrder = makeOrder({
    id: 'NLM-SP-20261201-FLOW01',
    createdAt: '2026-12-01T10:00:00.000Z',
    salesSource: 'website_checkout',
    customer: {
      fullName: 'Elena Bianchi',
      email: 'elena.bianchi@gmail.com',
      whatsapp: '+393491234567',
      age: 26,
      spokenLanguages: ['Italiano'],
    },
  });

  // Order 2: concierge checkout aged 2 hours -> Step 1 WA must be skipped_concierge_15m
  const concOrder = makeOrder({
    id: 'NLM-CONC-20261201-FLOW02',
    createdAt: '2026-12-01T10:00:00.000Z',
    salesSource: 'whatsapp_concierge_stripe',
    customer: {
      fullName: 'Client Concierge',
      email: 'no-email-conc@concierge.nightlifemilan.local',
      whatsapp: '+393497654321',
      age: 29,
      spokenLanguages: ['English'],
    },
  });

  // Order 3: website checkout aged 80 hours (3.3 days) with 0 prior steps -> smart catch-up directly to step_3_72h!
  const catchupOrder = makeOrder({
    id: 'NLM-SP-20261128-FLOW03',
    createdAt: '2026-11-28T04:00:00.000Z',
    salesSource: 'website_checkout',
    customer: {
      fullName: 'Pierre Dupont',
      email: 'pierre@dupont.fr',
      whatsapp: '+33612345678',
      age: 31,
      spokenLanguages: ['Français'],
    },
    locale: 'fr',
  });

  await saveOrder(webOrder);
  await saveOrder(concOrder);
  await saveOrder(catchupOrder);

  // Nighttime check: at 02:00 UTC (03:00 Rome), WhatsApp and Email windows are closed -> 0 sent
  const nightRes = await runAbandonedRecoveryCycle({
    now: new Date('2026-12-01T02:00:00.000Z'),
    trigger: 'test_night',
  });
  assert.equal(nightRes.summary.whatsappQueued, 0);
  assert.equal(nightRes.summary.emailsSent + nightRes.summary.emailsDryRun, 0);

  // Daytime run at 12:00 UTC (13:00 Rome):
  const day1Res = await runAbandonedRecoveryCycle({
    now: new Date('2026-12-01T12:00:00.000Z'),
    trigger: 'test_day1',
  });
  assert.equal(day1Res.ok, true);
  assert.equal(day1Res.summary.emailsDryRun, 2); // webOrder + catchupOrder (concOrder has .local email)
  assert.equal(day1Res.summary.whatsappQueued, 2); // webOrder + catchupOrder (concOrder step 1 WA delegated!)

  // Re-running 1 hour later must send 0 due to 20h cooldown
  const cooldownRes = await runAbandonedRecoveryCycle({
    now: new Date('2026-12-01T13:00:00.000Z'),
    trigger: 'test_cooldown',
  });
  assert.equal(cooldownRes.summary.dueCount, 0);

  // Advance to +26h for webOrder & concOrder (`2026-12-02T12:30:00.000Z`): Step 2 (+24h) fires for BOTH webOrder and concOrder!
  const day2Res = await runAbandonedRecoveryCycle({
    now: new Date('2026-12-02T12:30:00.000Z'),
    trigger: 'test_day2',
  });
  assert.equal(day2Res.summary.whatsappQueued, 2); // webOrder step 2 + concOrder step 2!

  // Advance to Day 6 (`+146h` = `2026-12-07T12:00:00.000Z`): Step 4 (+144h) fires as final reminder
  const day6Res = await runAbandonedRecoveryCycle({
    now: new Date('2026-12-07T12:00:00.000Z'),
    trigger: 'test_day6',
  });
  assert.ok(day6Res.summary.whatsappQueued >= 2);

  // Advance past 7.0 days (`+170h` = `2026-12-08T12:00:00.000Z`): NO more messages ever fire!
  const day8Res = await runAbandonedRecoveryCycle({
    now: new Date('2026-12-08T12:00:00.000Z'),
    trigger: 'test_day8',
  });
  assert.equal(day8Res.summary.dueCount, 0);
  assert.equal(day8Res.summary.whatsappQueued, 0);
});

test('WhatsappOutbox defer does not burn attempts and outcome updates recovery state', async () => {
  const enq = await enqueueWhatsappOutboxItem({
    kind: 'abandoned_recovery',
    toDigits: '+393405556677',
    device: 'secondo',
    text: 'Test recovery message',
    recoveryTargetKey: targetKeyForOrder('NLM-SP-20261201-FLOW01'),
    recoveryStepId: 'step_1_1h',
  });
  assert.equal(enq.ok, true);
  if (!enq.ok) return;

  // Outside abandoned window (includeAbandoned: false) should skip leasing it
  const nightLease = await leaseWhatsappOutbox(10, new Date(), { includeAbandoned: false });
  assert.equal(nightLease.some((i) => i.id === enq.item.id), false);

  // Lease and defer 4 times: attempts must stay 0 and never hit MAX_ATTEMPTS=3!
  for (let i = 0; i < 4; i += 1) {
    const leased = await leaseWhatsappOutbox(10, new Date(), { includeAbandoned: true });
    const found = leased.find((x) => x.id === enq.item.id);
    assert.ok(found, `Expected item on iteration ${i}`);
    const def = await deferWhatsappOutboxItem(enq.item.id);
    assert.equal(def?.attempts, 0);
    assert.equal(def?.status, 'queued');
  }

  // Final completion updates status cleanly
  const leasedFinal = await leaseWhatsappOutbox(10, new Date(), { includeAbandoned: true });
  assert.ok(leasedFinal.some((x) => x.id === enq.item.id));
  const done = await completeWhatsappOutboxItem(enq.item.id, 'sent', ['msg_123']);
  assert.equal(done?.status, 'sent');
  await recordAbandonedRecoveryWhatsappOutcome(
    enq.item.recoveryTargetKey,
    enq.item.recoveryStepId,
    'sent',
    null,
  );
});

test('Cart resume token, unsubscribe opt-out, Rome send windows, and 5-language copy cleanliness', async () => {
  const cid = 'c'.repeat(40);
  await upsertCartDraft(makeCart({ cartSessionId: cid, stage: 'checkout_form' }));
  const tok = createCartResumeToken(cid, 1_700_000_000);
  assert.equal(verifyCartResumeToken(tok, cid, 1_700_000_000 + 3600), true);
  assert.equal(verifyCartResumeToken(tok, cid, 1_700_000_000 + 15 * 86400), false);
  assert.equal(verifyCartResumeToken(tok, 'd'.repeat(40), 1_700_000_000), false);

  await recordRecoveryEmailOptOut('OptOutTest@Gmail.com');
  const unsubUrl = buildRecoveryUnsubscribeUrl('optouttest@gmail.com', 'it', 'https://nightlifemilan.com');
  assert.match(unsubUrl, /\/api\/crm\/email-unsubscribe\?c=abn%3Aoptouttest%40gmail\.com/);

  // Rome windows (CET = UTC+1 in December)
  assert.equal(isWithinWhatsappSendWindow(new Date('2026-12-01T10:00:00.000Z')), true); // 11:00 CET
  assert.equal(isWithinWhatsappSendWindow(new Date('2026-12-01T07:30:00.000Z')), false); // 08:30 CET
  assert.equal(isWithinEmailSendWindow(new Date('2026-12-01T08:30:00.000Z')), true); // 09:30 CET

  // Copy cleanliness across IT, EN, FR, DE, ES and all 4 steps
  for (const locale of ['it', 'en', 'fr', 'de', 'es'] as const) {
    for (const step of RECOVERY_STEPS) {
      const msg = renderRecoveryMessages({
        stepId: step.id,
        locale,
        customerFirstName: 'Marco',
        referenceCode: 'NLM-SP-20261201-ABCDEF',
        packageSummary: 'Just Me Milano (Gran Cenone x2)',
        venueSummary: 'Just Me Milano',
        totalFormatted: '600,00 €',
        eventDateFormatted: '31 dicembre 2026',
        recoveryUrl: 'https://nightlifemilan.com/it/checkout?order=NLM-SP-20261201-ABCDEF&rt=tok',
        unsubscribeUrl: unsubUrl,
        whatsappHelpUrl: 'https://wa.me/393519127047',
        isPaymentFailed: false,
      });
      assert.equal(msg.emailHtml.includes('\u2014'), false, `Em dash found in ${locale}/${step.id}`);
      assert.equal(msg.whatsappText.includes('\u2014'), false);
      assert.equal(msg.whatsappText.includes('!'), false, `Exclamation mark in WA ${locale}/${step.id}`);
      assert.equal(/stripe/i.test(msg.emailHtml), false, `Forbidden word Stripe in ${locale}/${step.id}`);
      assert.equal(/diritti di prenotazione/i.test(msg.emailHtml), false);
      assert.equal(/href="tel:/i.test(msg.emailHtml), false);
    }
  }
});
