import assert from 'node:assert/strict';
import test from 'node:test';

delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.STRIPE_SECRET_KEY;

import { mergeExternalOrder, shouldIgnoreOtherStripeObject } from '../lib/single-pass/stripeExternalSales';
import type { SinglePassOrder } from '../lib/single-pass/types';

// Stesso Payment Link, più sessioni: tutte portano allo stesso ID ordine (caso NLM-CONC-20261124-105A4B).
function fromSession(
  session: string,
  status: SinglePassOrder['status'],
  extra: Partial<SinglePassOrder> = {},
  stripeExtra: Record<string, unknown> = {},
): SinglePassOrder {
  return {
    id: 'NLM-CONC-20261124-105A4B',
    status,
    createdAt: '2026-11-24T10:00:00.000Z',
    updatedAt: '2026-12-21T09:00:00.000Z',
    paidAt: null,
    customer: { fullName: 'Prova', email: '', phone: '' },
    items: [],
    subtotalBaseCents: 10000,
    feeCents: 2000,
    totalCents: 12000,
    stripe: { checkoutSessionId: session, paymentIntentId: `pi_${session}`, chargeId: null, refundedCents: 0, ...stripeExtra },
    ...extra,
  } as unknown as SinglePassOrder;
}

/** Come persistExternalOrder: l'altra sessione più debole non scrive, altrimenti si fonde. */
function apply(existing: SinglePassOrder | null, fresh: SinglePassOrder): SinglePassOrder {
  if (existing && shouldIgnoreOtherStripeObject(existing, fresh)) return existing;
  return mergeExternalOrder(existing, fresh);
}

const refunded = fromSession('cs_A', 'cancelled', { paidAt: '2026-11-24T11:00:00.000Z' }, { refundedCents: 12000, chargeId: 'ch_A' });
const expired = fromSession('cs_B', 'expired');
const cancelled = fromSession('cs_C', 'cancelled');
const open = fromSession('cs_D', 'awaiting_payment');
const paid = fromSession('cs_E', 'paid', { paidAt: '2026-11-25T11:00:00.000Z' }, { chargeId: 'ch_E' });

function finalState(sequence: SinglePassOrder[]): string {
  let cur: SinglePassOrder | null = null;
  for (const s of sequence) cur = apply(cur, s);
  return `${cur!.status}|${cur!.stripe?.checkoutSessionId}`;
}

function permutations<T>(xs: T[]): T[][] {
  if (xs.length <= 1) return [xs];
  return xs.flatMap((x, i) => permutations([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p]));
}

test('rimborsata + scaduta: stesso risultato in qualunque ordine e a ogni giro', () => {
  assert.equal(finalState([refunded, expired]), 'cancelled|cs_A');
  assert.equal(finalState([expired, refunded]), 'cancelled|cs_A');
  // Secondo e terzo giro sullo stato salvato: non cambia più nulla.
  assert.equal(finalState([refunded, expired, expired, refunded, expired]), 'cancelled|cs_A');
});

test('scaduta + annullata (caso 91B4F0): vince annullata, in ogni ordine', () => {
  assert.equal(finalState([expired, cancelled]), 'cancelled|cs_C');
  assert.equal(finalState([cancelled, expired]), 'cancelled|cs_C');
});

test('tutte le combinazioni di cinque sessioni danno lo stesso stato finale', () => {
  const results = new Set(permutations([refunded, expired, cancelled, open, paid]).map(finalState));
  assert.deepEqual([...results], ['paid|cs_E']);
});

test('la stessa sessione può ancora cambiare stato: pagato → rimborsato, aperto → scaduto', () => {
  const paidA = fromSession('cs_A', 'paid', { paidAt: '2026-11-24T11:00:00.000Z' }, { chargeId: 'ch_A' });
  assert.equal(apply(paidA, refunded).status, 'cancelled');
  const openB = fromSession('cs_B', 'awaiting_payment');
  assert.equal(apply(openB, expired).status, 'expired');
});

test('link mai aperto (nessuna sessione salvata) prende la prima sessione', () => {
  const unopened = fromSession('cs_X', 'awaiting_payment', {}, { checkoutSessionId: null, paymentIntentId: null });
  assert.equal(shouldIgnoreOtherStripeObject(unopened, open), false);
  assert.equal(apply(unopened, open).stripe?.checkoutSessionId, 'cs_D');
});
