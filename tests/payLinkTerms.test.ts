import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { POST } from '../app/api/single-pass/pay-link/route';
import { PAY_LINK_ADDRESS_35, payLinkAddressLabels } from '../lib/single-pass/payLinkCopy35';
import { CURRENT_TERMS_VERSION } from '../lib/single-pass/mandateCopy35';

const ID = 'cs_test_a1B2c3D4e5F6g7H8';
const URL_OK = 'https://checkout.stripe.com/c/pay/cs_test_x#frag';
const realFetch = globalThis.fetch;
let posts: string[] = [];
let session: Record<string, unknown>;
let saveOk = true;

beforeEach(() => {
  process.env.STRIPE_SECRET_KEY = 'sk_test_dummy';
  posts = [];
  saveOk = true;
  session = {
    id: ID, url: URL_OK, status: 'open', currency: 'eur', amount_total: 5000,
    metadata: { source: 'whatsapp_concierge' }, line_items: { data: [] },
  };
  globalThis.fetch = (async (_u: string, init?: RequestInit) => {
    if (init?.method === 'POST') {
      posts.push(String(init.body));
      const at = new URLSearchParams(String(init.body)).get('metadata[terms_accepted_at]');
      return new Response(JSON.stringify({ metadata: { terms_accepted_at: at } }), { status: saveOk ? 200 : 403 });
    }
    return new Response(JSON.stringify(session), { status: 200 });
  }) as typeof fetch;
});
afterEach(() => { globalThis.fetch = realFetch; });

const details = {
  fullName: 'Marco Rossi', age: '28', country: 'IT', whatsapp: '+39 340 1234567', email: 'marco@example.com',
  address: 'Via Roma 1', postcode: '20100', city: 'Milano', taxId: '', notes: 'Senza glutine',
};
const send = (f: Record<string, unknown>, origin = 'https://nightlifemilan.com') =>
  POST(new Request('https://nightlifemilan.com/api/single-pass/pay-link', {
    method: 'POST',
    headers: { origin, host: 'nightlifemilan.com', 'content-type': 'application/json' },
    body: JSON.stringify(f),
  }));
const good = { session: ID, locale: 'it', acceptedTerms: 'yes', termsVersion: CURRENT_TERMS_VERSION, details };
const site = () => { session = { ...session, url: null, ui_mode: 'custom', client_secret: 'cs_secret' }; };

test('terms and customer data are recorded, then the site shows the card fields', async () => {
  site();
  const r = await send(good);
  assert.deepEqual(await r.json(), { clientSecret: 'cs_secret' });
  assert.equal(posts.length, 1);
  const p = new URLSearchParams(posts[0]);
  assert.equal(p.get('metadata[terms_version]'), CURRENT_TERMS_VERSION);
  assert.equal(p.get('metadata[cliente]'), 'Marco Rossi');
  assert.equal(p.get('metadata[email]'), 'marco@example.com');
  assert.equal(p.get('metadata[note]'), 'Senza glutine');
  assert.equal(p.has('metadata[whatsapp]'), false);
});
test('links created before the site checkout still open', async () => {
  assert.deepEqual(await (await send(good)).json(), { url: URL_OK });
});
test('missing or wrong customer data stop before the payment', async () => {
  site();
  const r = await send({ ...good, details: { ...details, email: 'x', age: '17', address: '' } });
  assert.deepEqual((await r.json()).fields, ['age', 'email', 'address']);
  assert.equal((await send({ ...good, details: undefined })).status, 400);
  assert.equal(posts.length, 0);
});
for (const [name, f] of [
  ['without the checkbox', { ...good, acceptedTerms: '' }],
  ['with an old terms version', { ...good, termsVersion: '2020-01-01' }],
] as const) {
  test(`no payment ${name}`, async () => {
    site();
    assert.deepEqual(await (await send(f)).json(), { error: 'TERMS' });
    assert.equal(posts.length, 0);
  });
}
test('no payment when evidence cannot be stored', async () => {
  site();
  saveOk = false;
  assert.deepEqual(await (await send(good)).json(), { error: 'RETRY' });
});
test('no payment for closed, foreign or malformed sessions', async () => {
  session.status = 'expired';
  assert.equal((await send(good)).status, 409);
  session.status = 'open';
  session.metadata = {};
  assert.equal((await send(good)).status, 409);
  assert.equal((await send({ ...good, session: '../x' })).status, 400);
  assert.equal(posts.length, 0);
});
test('address labels split cleanly in every language', () => {
  for (const l of Object.keys(PAY_LINK_ADDRESS_35) as (keyof typeof PAY_LINK_ADDRESS_35)[]) {
    const x = payLinkAddressLabels(l);
    assert.ok(x.address.length > 4 && x.postcode && x.city, l);
    assert.ok(!/[()]/.test(x.postcode + x.city), l);
  }
});
test('cross-site posts are rejected', async () => {
  assert.equal((await send(good, 'https://evil.example')).status, 403);
});
