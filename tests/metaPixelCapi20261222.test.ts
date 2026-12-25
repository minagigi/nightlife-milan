import assert from 'node:assert/strict';
import test from 'node:test';
import { buildCachedPageCspHeader, buildPageCspHeader } from '../lib/csp';
import { LEGAL_BUNDLES_35, getMagisterMidaLegalDocument } from '../lib/legal/magisterMidaLegal35';
import { ADVERTISING_PRIVACY_LOCALES } from '../lib/legal/advertisingPrivacy35';
import {
  buildCustomerData,
  buildPurchaseEvent,
  cleanFbCookie,
  normalizeEmail,
  normalizePhone,
  sha256,
} from '../lib/metaCapi';
import {
  META_EVENT_BY_SITE_EVENT,
  META_LIST_EVENTS,
  buildFbc,
  isMetaBrowserSafeUrl,
  isMetaListPath,
  isMetaListSignup,
  isMetaSafeReferrer,
  metaListPurchaseData,
} from '../lib/metaShared';
import { astonMadisonEventPath } from '../lib/astonMadison/paths';
import { enabledLocaleCodes } from '../lib/i18n/localeRegistry';
import { buildExternalSaleOrder } from '../lib/crmExternalSales';
import type { SinglePassOrder } from '../lib/single-pass/types';

const NOW = new Date('2026-12-22T12:00:00.000Z');
const base = buildExternalSaleOrder(
  {
    channel: 'bonifico',
    fullName: 'Mario De Rossi',
    whatsapp: '+39 333 1234567',
    email: 'Mario.Rossi@Example.com ',
    venueId: 'justme',
    eventDate: '2026-12-31',
    paidOn: '2026-12-22',
    title: 'Tavolo',
    guests: 4,
    baseCents: 100_000,
    feeCents: 20_000,
  } as Parameters<typeof buildExternalSaleOrder>[0],
  NOW,
);
const order = (over: Partial<SinglePassOrder> = {}): SinglePassOrder => ({ ...base, ...over });
const site = (attr: Record<string, unknown> = {}): SinglePassOrder =>
  order({
    id: 'NLM-SP-TEST1',
    paidAt: '2026-12-22T11:00:00.000Z',
    attribution: { userAgent: 'Mozilla/5.0 Test', ipCountry: 'IT', ...attr } as SinglePassOrder['attribution'],
  });

test('dati cliente normalizzati e cifrati', () => {
  assert.equal(normalizeEmail(' Mario@Example.COM '), 'mario@example.com');
  assert.equal(normalizeEmail('no-email-x@concierge.nightlifemilan.local'), '');
  assert.equal(normalizePhone('+39 333 123 4567'), '393331234567');
  assert.equal(normalizePhone('0039 3331234567'), '393331234567');
  assert.equal(normalizePhone('12'), '');
  const data = buildCustomerData(base.customer);
  assert.deepEqual(data.em, [sha256('mario.rossi@example.com')]);
  assert.deepEqual(data.ln, [sha256('derossi')]);
  assert.equal(JSON.stringify(data).toLowerCase().includes('mario'), false);
});

test('Purchase del sito: un solo id, valore in euro, nessun dato in chiaro', () => {
  const event = buildPurchaseEvent(site({ fbp: 'fb.1.1766400000000.123456789' }), { now: NOW });
  assert.ok(event);
  assert.equal(event.event_id, 'purchase.NLM-SP-TEST1');
  assert.equal(event.action_source, 'website');
  assert.equal(event.custom_data?.value, 1200);
  assert.equal(event.user_data.fbp, 'fb.1.1766400000000.123456789');
  assert.equal(/@|3331234567/.test(JSON.stringify(event)), false);
  assert.equal(buildPurchaseEvent(site(), { now: NOW })?.event_id, event.event_id);
});

test('Purchase non parte se vecchio, non pagato, di prova o con Global Privacy Control', () => {
  assert.equal(buildPurchaseEvent({ ...site(), paidAt: '2026-12-20T12:30:00.000Z' }, { now: NOW }), null);
  assert.equal(buildPurchaseEvent({ ...site(), status: 'pending_payment' as SinglePassOrder['status'] }, { now: NOW }), null);
  assert.equal(buildPurchaseEvent({ ...site(), stripe: { livemode: false } as SinglePassOrder['stripe'] }, { now: NOW }), null);
  assert.equal(buildPurchaseEvent(site({ metaOptOut: true }), { now: NOW }), null);
});

test('vendita manuale: offline, entro 7 giorni, mai nel futuro', () => {
  const event = buildPurchaseEvent(order({ paidAt: '2026-12-18T12:00:00.000Z' }), { now: NOW, manual: true });
  assert.equal(event?.action_source, 'system_generated');
  assert.equal(buildPurchaseEvent(order({ paidAt: '2026-12-10T12:00:00.000Z' }), { now: NOW, manual: true }), null);
  const future = buildPurchaseEvent(order({ paidAt: '2026-12-22T20:00:00.000Z' }), { now: NOW, manual: true });
  assert.equal(future?.event_time, NOW.getTime() / 1000);
});

test('indirizzi con id ordine o sessione non arrivano a fbq', () => {
  assert.ok(isMetaBrowserSafeUrl('/it/just-me', '?utm_source=ig&fbclid=abc'));
  assert.ok(isMetaBrowserSafeUrl('/en', '?gad_source=1&gbraid=x'));
  for (const path of ['/it/checkout/pay/cs_live_1', '/it/thank-you', '/crm/customer/1', '/en/account']) {
    assert.equal(isMetaBrowserSafeUrl(path, ''), false, path);
  }
  assert.equal(isMetaBrowserSafeUrl('/it/checkout', '?order=NLM-SP-1'), false);
  assert.equal(isMetaSafeReferrer('https://nightlifemilan.com/it/thank-you?order=1', 'nightlifemilan.com'), false);
  assert.ok(isMetaSafeReferrer('https://www.instagram.com/', 'nightlifemilan.com'));
});

test('mappa eventi: WhatsApp è Contact, purchase non parte dal browser', () => {
  assert.equal(META_EVENT_BY_SITE_EVENT.whatsapp_click, 'Contact');
  assert.equal(META_EVENT_BY_SITE_EVENT.purchase, undefined);
  assert.equal(cleanFbCookie('fb.1.1766400000000.AbC-_123'), 'fb.1.1766400000000.AbC-_123');
  assert.equal(cleanFbCookie('<script>'), undefined);
});

test('fbc: il clic sull\'inserzione si salva una volta, maiuscole intatte', () => {
  const id = 'IwAR0AbC-dEf_123';
  const first = buildFbc(`?utm_source=fb&fbclid=${id}`, undefined, 1766400000000);
  assert.equal(first, `fb.1.1766400000000.${id}`);
  assert.equal(cleanFbCookie(first), first);
  assert.equal(buildFbc(`?fbclid=${id}`, first, 1766500000000), undefined);
  assert.equal(buildFbc('?fbclid=Nuovo1', first, 1766500000000), 'fb.1.1766500000000.Nuovo1');
  assert.equal(buildFbc('?utm_source=fb', first, 1766500000000), undefined);
  assert.equal(buildFbc('?fbclid=a%3Bb%3D1', undefined, 1766500000000), undefined);
  assert.equal(isMetaBrowserSafeUrl('/it', '?fbclid=x&campaign_id=1&adset_id=2&ad_id=3&placement=feed'), true);
  assert.equal(isMetaBrowserSafeUrl('/it', '?fbclid=x&order=1'), false);
});

test('CSP autorizza il pixel Meta', () => {
  for (const csp of [buildCachedPageCspHeader(false), buildPageCspHeader('abc', false)]) {
    const get = (n: string) => csp.split(';').map((d) => d.trim()).find((d) => d.startsWith(`${n} `)) || '';
    assert.ok(get('script-src').includes('https://connect.facebook.net'));
    assert.ok(get('img-src').includes('https://www.facebook.com'));
    assert.ok(get('connect-src').includes('https://www.facebook.com'));
  }
});

test('privacy e cookie policy dichiarano Google e Meta in 35 lingue', () => {
  const locales = Object.keys(LEGAL_BUNDLES_35);
  assert.deepEqual([...ADVERTISING_PRIVACY_LOCALES].sort(), [...locales].sort());
  const seen = new Set<string>();
  for (const loc of locales) {
    for (const kind of ['privacy', 'cookies'] as const) {
      const doc = getMagisterMidaLegalDocument(loc, kind);
      const section = doc.sections.find((s) => s.id === 'cookies-advertising');
      assert.ok(section && /Meta/.test(section.body) && /Google/.test(section.body), `${loc}/${kind}`);
      assert.ok(doc.updatedLabel.includes('22'), `${loc} data`);
      if (kind === 'cookies') {
        assert.equal(doc.sections.length, 2);
        seen.add(section.body);
      }
    }
  }
  assert.equal(seen.size, locales.length);
});

test('lista Aston: modulo e WhatsApp mandano Purchase, Lead e Contact in tutte le lingue, solo su quella pagina', () => {
  assert.deepEqual([...META_LIST_EVENTS].sort(), ['Contact', 'Lead', 'Purchase']);
  for (const loc of enabledLocaleCodes) {
    const path = astonMadisonEventPath(loc);
    assert.ok(isMetaListPath(path) && isMetaListPath(encodeURI(path)), path);
    assert.ok(isMetaListSignup('booking_form_submit', path) && isMetaListSignup('whatsapp_click', path), path);
  }
  assert.equal(isMetaListSignup('whatsapp_click', '/it/just-me'), false);
  assert.equal(isMetaListSignup('add_to_cart', astonMadisonEventPath('it')), false);
  assert.equal(metaListPurchaseData().value, 0);
});
