import assert from 'node:assert/strict';
import test from 'node:test';
import { isExcludedPreNov1Order } from '../lib/single-pass/store';
import { buildExternalOrderFromStripe } from '../lib/single-pass/stripeExternalSales';

const created = Math.floor(Date.parse('2026-12-15T10:00:00Z') / 1000);

function session(name: string, metadata: Record<string, string> = {}) {
  return {
    id: 'cs_test_pubblicita',
    created,
    status: 'complete',
    payment_status: 'unpaid',
    amount_total: 50000,
    currency: 'eur',
    customer_details: { name: 'Cliente Prova', email: 'prova@example.com' },
    metadata,
    payment_link: 'plink_test_1',
    line_items: { data: [{ description: name, quantity: 1, amount_total: 50000 }] },
  };
}

test('15 dic 2026: un link Stripe di promozione pubblicitaria non entra nel CRM', () => {
  assert.equal(
    buildExternalOrderFromStripe({ session: session('Promozione Pubblicitaria Serata Aston del 26 Dicembre 2026') }),
    null,
  );
  assert.equal(buildExternalOrderFromStripe({ session: session('Sponsorizzazione evento') }), null);
  assert.equal(buildExternalOrderFromStripe({ session: session('Servizio qualsiasi', { crm: 'escludi' }) }), null);
});

test('le vendite di serate restano nel CRM', () => {
  const order = buildExternalOrderFromStripe({ session: session('Tavolo Capodanno Just Me 4 persone') });
  assert.ok(order);
  assert.equal(isExcludedPreNov1Order(order), false);
});

test("l'ordine già salvato viene nascosto e tolto alla prossima sincronizzazione", () => {
  const summary = {
    id: 'NLM-STRP-20261215-9DF795',
    status: 'awaiting_payment',
    createdAt: '2026-12-15T09:00:00.000Z',
    paidAt: null,
    itemSummary: '1x Promozione Pubblicitaria Serata Aston del 26 Dicembre 2026 - Promozione Pubblicitaria Serata Aston del 26 Dicembre 2026',
  };
  assert.equal(isExcludedPreNov1Order(summary), true);
  // Gli ordini del checkout del sito non vengono mai toccati da questo filtro.
  assert.equal(isExcludedPreNov1Order({ ...summary, id: 'NLM-SP-20261215-AAAAAA' }), false);
});
