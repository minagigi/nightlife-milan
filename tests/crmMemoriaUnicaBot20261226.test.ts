// Luigi, 26 dic 2026: una memoria sola tra WhatsApp e CRM. La carta che il bot legge prima di rispondere o sollecitare.
// Nomi e numeri inventati: il repository è pubblico.
import assert from 'node:assert/strict';
import test from 'node:test';

process.env.CRM_SYNC_SECRET = 'segreto-di-prova-1234567890';
delete process.env.BLOB_READ_WRITE_TOKEN;
delete process.env.STRIPE_SECRET_KEY;

import { POST } from '../app/api/crm/bot-memory/route';
import { loadBotMemoryCards } from '../lib/crmBotMemory';
import { newestBotMemory, readBotMemoryNote } from '../lib/crmBotMemoryNote';
import { listCustomerIndex, readCustomerProfile, updateCustomerProfile } from '../lib/crmCustomer360';
import { applyBotContactBlocks, applyConciergeLeads } from '../lib/crmOperations';
import { clearMemoryStoreForTests, saveOrder } from '../lib/single-pass/store';
import type { SinglePassOrder } from '../lib/single-pass/types';

const PHONE = '393400000021';
const NOW = new Date('2026-12-26T12:00:00.000Z');

function order(o: Partial<SinglePassOrder> & { id: string }): SinglePassOrder {
  return {
    accessPin: 'SEGRETO9',
    memberId: 'mbr_test',
    status: 'paid',
    createdAt: '2026-12-20T10:00:00.000Z',
    updatedAt: '2026-12-20T10:00:00.000Z',
    paidAt: o.status && o.status !== 'paid' ? null : '2026-12-20T10:05:00.000Z',
    locale: 'it',
    customer: { fullName: 'Ada Rota', email: 'ada.rota@example.com', whatsapp: `+${PHONE}`, age: 28, spokenLanguages: [] },
    items: [
      {
        skuId: 'x', venueId: 'justme', venueName: 'Just Me Milano', eventSlug: 'x', category: 'club-entry', title: 'Cenone di prova',
        arrivalTime: '20:30', guestsPerUnit: 1, totalGuests: 2, unitBaseCents: 25000, unitFeeCents: 5000, unitTotalCents: 30000, quantity: 2,
        lineBaseCents: 50000, lineFeeCents: 10000, lineTotalCents: 60000, eventDate: '2026-12-31',
      },
    ],
    totalHeadcount: 2, subtotalBaseCents: 50000, feeRate: 0.2, feeCents: 10000, totalCents: 60000, currency: 'eur', presentmentCurrency: 'eur',
    presentmentSubtotalMinor: 50000, presentmentFeeMinor: 10000, presentmentTotalMinor: 60000, fxRate: 1, fxTimestamp: '2026-12-20T10:00:00.000Z',
    stripeSessionId: null, stripePaymentIntentId: null, stripeCheckoutUrl: 'https://buy.example.com/segreto', whatsappGroupStatus: 'scheduled_dec_20',
    whatsappGroupInviteUrl: null, confirmationEmailSentAt: null, emailDeliveryError: null,
    ...o,
  } as SinglePassOrder;
}
const lead = (o: Record<string, unknown> = {}, whatsapp = PHONE) => applyConciergeLeads([{ whatsapp, name: 'Zara', ...o }]);
const profileId = async (digits = PHONE) => (await listCustomerIndex()).find((x) => x.phones.includes(digits))!.id;
const card = async (digits = PHONE) => (await loadBotMemoryCards([digits], NOW)).cards[digits];

test('chi non è nel CRM torna null, chi c’è porta ordini, fase e note senza dati interni', async () => {
  clearMemoryStoreForTests();
  assert.deepEqual(await loadBotMemoryCards([PHONE], NOW), { cards: { [PHONE]: null }, errors: [] });
  await lead();
  await saveOrder(order({ id: 'ord_prova1' }));
  await updateCustomerProfile(await profileId(), (p) => {
    p.pinnedNotes = 'Vuole il tavolo vicino alla pista\nCommissione PR 10%';
    p.tags = ['VIP'];
    p.followUpAt = '2026-12-28';
    p.followUpReason = 'Richiamare per il numero di amici';
    p.notes = [
      { id: 'n1', at: '2026-12-21T10:00:00.000Z', text: 'Costo al locale 40 euro' },
      { id: 'n2', at: '2026-12-22T10:00:00.000Z', text: 'Porta una torta' },
    ];
    const c = { template: 't', to: PHONE, documentIds: [], channel: 'whatsapp' as const };
    p.communications = [
      { ...c, id: 'c1', at: '2026-12-22T10:00:00.000Z', text: 'Ecco il link https://buy.example.com/abc', outcome: 'sent' },
      { ...c, id: 'c2', at: '2026-12-23T10:00:00.000Z', text: 'mai partito', outcome: 'skipped' },
      { ...c, id: 'c3', at: '2026-12-23T11:00:00.000Z', text: 'fallito', outcome: 'failed' },
    ];
  });
  const c = (await card())!;
  assert.equal(c.orders.length, 1);
  const { ref, what, venue, date, people, status, totalEur, cancelled } = c.orders[0];
  assert.deepEqual({ ref, what, venue, date, people, status, totalEur, cancelled }, {
    ref: 'ord_prova1', what: 'Cenone di prova', venue: 'Just Me Milano', date: '2026-12-31', people: 2, status: 'paid', totalEur: 600, cancelled: false,
  });
  assert.equal(c.pinned, 'Vuole il tavolo vicino alla pista');
  assert.deepEqual(c.notes.map((n) => n.text), ['Porta una torta']);
  assert.deepEqual(c.messages.map((m) => m.text), ['Ecco il link (link)']);
  assert.deepEqual([c.followUpAt, c.block, c.shared, c.stageManual], ['2026-12-28', 'none', false, false]);
  assert.equal(c.stageAt, '2026-12-20T10:05:00.000Z'); // fase calcolata: vale il pagamento
  const raw = JSON.stringify(c);
  for (const secret of ['SEGRETO9', 'buy.example.com', 'ada.rota@example.com', 'Commissione', 'Costo al locale']) assert.ok(!raw.includes(secret), secret);
});

test('l’ordine nato da questa chat si vede anche se ha pagato un altro telefono', async () => {
  clearMemoryStoreForTests();
  await lead();
  await saveOrder(order({
    id: 'ord_amico',
    salesSource: 'whatsapp_concierge_stripe',
    customer: { fullName: 'Ugo Pini', email: 'ugo.pini@example.com', whatsapp: '+393400000099', age: 30, spokenLanguages: [] },
    stripe: { metadata: { whatsapp: PHONE } },
  }));
  assert.deepEqual((await card())!.orders.map((o) => [o.ref, o.holder]), [['ord_amico', 'Ugo Pini']]);
});

test('rimborsi, annullati e acconti si leggono per quello che sono', async () => {
  clearMemoryStoreForTests();
  await lead();
  await saveOrder(order({ id: 'ord_rimborsato', stripe: { refundedCents: 60000 } }));
  await saveOrder(order({ id: 'ord_parziale', createdAt: '2026-12-19T10:00:00.000Z', stripe: { refundedCents: 10000 } }));
  await saveOrder(order({
    id: 'ord_acconto', createdAt: '2026-12-18T10:00:00.000Z',
    bankTransfer: { kind: 'acconto', amountCents: 30000, totalReceivedCents: 30000, balanceDueCents: 30000, receivedAt: '2026-12-18', recordedAt: '2026-12-18' },
  }));
  const orders = (await card())!.orders;
  assert.deepEqual(orders.map((o) => [o.ref, o.cancelled, o.refundedEur, o.dueEur]), [
    ['ord_rimborsato', true, 600, 0], ['ord_parziale', false, 100, 0], ['ord_acconto', false, 0, 300],
  ]);
});

test('il blocco arriva dal telefono, anche senza scheda', async () => {
  clearMemoryStoreForTests();
  await applyBotContactBlocks({ noReminders: ['393400000055'], doNotContact: ['393400000056'] });
  assert.equal((await card('393400000055'))?.block, 'noReminders');
  assert.equal((await card('393400000056'))?.block, 'doNotContact');
});

test('la memoria del bot resta in scheda: vince la più recente e un lead senza memoria non la cancella', async () => {
  clearMemoryStoreForTests();
  const memory = async () => (await readCustomerProfile(await profileId()))!.conciergeLead?.memory;
  await lead({ memory: { summary: 'Cerca un tavolo per 4', facts: ['Preferisce la house', '  '], updatedAt: '2026-12-26T10:00:00+01:00' } });
  assert.deepEqual(await memory(), { summary: 'Cerca un tavolo per 4', facts: ['Preferisce la house'], updatedAt: '2026-12-26T09:00:00.000Z' });
  await lead({ lastMessage: 'ok' });
  assert.equal((await memory())?.summary, 'Cerca un tavolo per 4');
  await lead({ memory: { summary: 'Vecchio', facts: [], updatedAt: '2026-12-25T10:00:00Z' } });
  assert.equal((await memory())?.summary, 'Cerca un tavolo per 4');
  await lead({ memory: { summary: 'Ha scelto il Privé https://buy.example.com/x', facts: [], updatedAt: '2026-12-26T12:00:00Z' } });
  assert.equal((await memory())?.summary, 'Ha scelto il Privé');
  for (const bad of [null, [], 'x', {}, { summary: 'x' }, { summary: '', facts: [], updatedAt: '2026-12-26T12:00:00Z' }]) assert.equal(readBotMemoryNote(bad), undefined);
  assert.equal(newestBotMemory(undefined, undefined), undefined);
});

test('la rotta vuole la chiave del bot e numeri validi', async () => {
  clearMemoryStoreForTests();
  await lead();
  const call = (body: unknown, key = 'segreto-di-prova-1234567890') =>
    POST(new Request('https://x.test/api/crm/bot-memory', { method: 'POST', headers: { authorization: `Bearer ${key}` }, body: typeof body === 'string' ? body : JSON.stringify(body) }));
  for (const bad of ['{', {}, { phones: [] }, { phones: ['+39 340'] }, { phones: Array.from({ length: 21 }, (_, i) => `3934000001${10 + i}`) }]) {
    assert.equal((await call(bad)).status, 400);
  }
  const res = await call({ phones: [PHONE, '393400000077', PHONE] });
  assert.equal(res.status, 200);
  assert.match(res.headers.get('cache-control') || '', /no-store/);
  const json = await res.json();
  assert.deepEqual([Object.keys(json.cards).length, json.cards[PHONE].name, json.cards['393400000077'], json.errors], [2, 'Zara', null, []]);
});
