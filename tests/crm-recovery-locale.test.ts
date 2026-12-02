import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeSpokenLanguage, resolveCustomerRecoveryLocale as r } from '../lib/crmRecoveryLocale';

test('recovery language follows the customer, not only the page', () => {
  assert.equal(r({ recordLocale: 'it', phoneDigits: '972500000000' }), 'en');
  assert.equal(r({ recordLocale: 'it', chatLanguage: 'inglese', phoneDigits: '393400000000' }), 'en');
  assert.equal(r({ recordLocale: 'en', chatLanguage: 'italiano', phoneDigits: '393400000000' }), 'it');
  assert.equal(r({ recordLocale: 'it', chatLanguage: 'it', phoneDigits: '447300000000' }), 'it');
  assert.equal(r({ recordLocale: 'it', phoneDigits: '393400000000' }), 'it');
  assert.equal(r({ recordLocale: 'it', phoneDigits: '41790000000' }), 'it');
  assert.equal(r({ recordLocale: 'en', phoneDigits: '393400000000' }), 'en');
  assert.equal(r({ recordLocale: 'fr', phoneDigits: '972500000000' }), 'fr');
  assert.equal(r({ recordLocale: 'it', phoneDigits: '33612345678' }), 'fr');
  assert.equal(r({ recordLocale: 'it', phoneDigits: '4915112345678' }), 'de');
  assert.equal(r({ recordLocale: 'it', phoneDigits: '5491112345678' }), 'es');
  assert.equal(r({ recordLocale: 'it' }), 'it');
  assert.equal(r({}), 'en');
  assert.equal(normalizeSpokenLanguage('italiano/francese/portoghese'), 'it');
  assert.equal(normalizeSpokenLanguage('boh'), null);
});
