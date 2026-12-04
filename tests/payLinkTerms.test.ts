import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { POST } from '../app/api/single-pass/pay-link/route';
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

const send = (f: Record<string, string>, origin = 'https://nightlifemilan.com') =>
  POST(new Request('https://nightlifemilan.com/api/single-pass/pay-link', {
    method: 'POST', headers: { origin, host: 'nightlifemilan.com' }, body: new URLSearchParams(f),
  }));
const good = { session: ID, locale: 'it', acceptedTerms: 'yes', termsVersion: CURRENT_TERMS_VERSION };
const loc = (r: Response) => r.headers.get('location') || '';

test('accepted terms are recorded, then Stripe opens', async () => {
  const r = await send(good);
  assert.equal(r.status, 303);
  assert.equal(loc(r), URL_OK);
  assert.equal(posts.length, 1);
  assert.ok(decodeURIComponent(posts[0]).includes(`metadata[terms_version]=${CURRENT_TERMS_VERSION}`));
});
test('sessions paid inside the site never leave it', async () => {
  session = { ...session, url: null, ui_mode: 'embedded', client_secret: 'cs_secret' };
  const r = await send(good);
  assert.equal(r.status, 303);
  assert.ok(loc(r).endsWith(`/it/checkout/pay/${ID}`));
  assert.equal(posts.length, 1);
});
for (const [name, f] of [
  ['without the checkbox', { ...good, acceptedTerms: '' }],
  ['with an old terms version', { ...good, termsVersion: '2020-01-01' }],
] as const) {
  test(`no payment ${name}`, async () => {
    const r = await send(f);
    assert.ok(loc(r).endsWith(`/it/checkout/pay/${ID}?e=terms`));
    assert.equal(posts.length, 0);
  });
}
test('no payment when evidence cannot be stored', async () => {
  saveOk = false;
  assert.ok(loc(await send(good)).endsWith('?e=retry'));
});
test('no payment for closed, foreign or malformed sessions', async () => {
  session.status = 'expired';
  assert.ok(loc(await send(good)).endsWith('?e=closed'));
  session.status = 'open';
  session.metadata = {};
  assert.ok(loc(await send(good)).endsWith('?e=closed'));
  assert.equal((await send({ ...good, session: '../x' })).status, 400);
  assert.equal(posts.length, 0);
});
test('cross-site posts are rejected', async () => {
  assert.equal((await send(good, 'https://evil.example')).status, 403);
});
