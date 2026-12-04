import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  createPasswordResetToken,
  createSessionToken,
  hashPassword,
  readPasswordResetToken,
  sessionOwnsOrder,
  verifySessionToken,
} from '../lib/single-pass/auth';
import { getCustomerCopy35, maskEmail, maskPhone } from '../lib/single-pass/customerCopy35';
import { buildWhatsappReceipt, queueWhatsappReceipt } from '../lib/single-pass/whatsappReceipt';
import { clearMemoryStoreForTests, getMemberByEmail, listCrmBlobPaths, saveMember } from '../lib/single-pass/store';
import { POST as reset } from '../app/api/single-pass/auth/reset/route';
import { POST as login } from '../app/api/single-pass/auth/login/route';
import { POST as register } from '../app/api/single-pass/auth/register/route';
import { GET as me } from '../app/api/single-pass/me/route';
import { POST as forgot } from '../app/api/single-pass/auth/forgot/route';
import { LOCALES } from '../lib/i18n/localeRegistry';

const post = (body: unknown) =>
  new Request('http://localhost/api', { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } });
const order = {
  id: 'NLM-SP-20261204-AAAAAA', accessPin: 'ABC123', locale: 'it', paidAt: new Date().toISOString(), salesSource: 'website_checkout',
  customer: { fullName: 'Anna Prova', email: 'anna@example.com', whatsapp: '+39 340 123 4567' },
  items: [{ venueName: 'Locale', title: 'Cena', quantity: 2, arrivalTime: '20:30', lineBaseCents: 28000 }],
  subtotalBaseCents: 28000, feeCents: 5600, totalCents: 33600, presentmentCurrency: 'EUR', presentmentTotalMinor: 33600,
} as never;

test('all 35 languages have every customer text', () => {
  assert.equal(Object.keys(LOCALES).length >= 35, true);
  const keys = Object.keys(getCustomerCopy35('it'));
  for (const l of ['ar', 'zh', 'mt', 'ga', 'sq', 'mk', 'no', 'is']) {
    assert.notEqual(getCustomerCopy35(l).feeIntro, getCustomerCopy35('en').feeIntro, l);
    for (const k of keys) assert.ok(getCustomerCopy35(l)[k as 'open'], `${l}.${k}`);
  }
  assert.equal(maskEmail('marco@x.it'), 'ma***@x.it');
  assert.equal(maskPhone('+393401234567'), '+39 *** 567');
});

test('a checkout session sees its own order only', () => {
  const s = verifySessionToken(createSessionToken('anna@example.com', 'm', undefined, { orderId: 'NLM-SP-20261204-AAAAAA' }));
  assert.equal(sessionOwnsOrder(s, order), true);
  assert.equal(sessionOwnsOrder(s, { id: 'OTHER', customer: { email: 'anna@example.com' } }), false);
});

test('password reset works once, login follows, register never opens a session', async () => {
  clearMemoryStoreForTests();
  const now = new Date().toISOString();
  await saveMember({ id: 'm1', email: 'anna@example.com', fullName: 'Anna', whatsapp: '+393401234567', age: 30, spokenLanguages: [], orderIds: [], createdAt: now, updatedAt: now, passwordSalt: 's', passwordHash: hashPassword('oldpassword', 's').hash });
  const token = createPasswordResetToken('anna@example.com', (await getMemberByEmail('anna@example.com'))!.passwordHash);
  assert.ok(readPasswordResetToken(token));
  assert.equal(readPasswordResetToken(`${token}x`), null);
  assert.equal(readPasswordResetToken(token, Math.floor(Date.now() / 1000) + 3700), null);
  assert.equal((await reset(post({ token, password: 'short' }))).status, 400);
  const ok = await reset(post({ token, password: 'nuovapassword' }));
  assert.equal(ok.status, 200);
  assert.equal((await reset(post({ token, password: 'altrapassword' }))).status, 401);
  assert.equal((await login(post({ email: 'anna@example.com', password: 'oldpassword' }))).status, 401);
  const logged = await login(post({ email: 'Anna@Example.com', password: 'nuovapassword' }));
  assert.equal(logged.status, 200);
  const cookie = logged.headers.get('set-cookie')!.split(';')[0];
  const mine = await (await me(new Request('http://localhost/api', { headers: { cookie } }))).json();
  assert.equal(mine.member.email, 'anna@example.com');
  assert.equal(mine.limited, false);
  const reg = await register(post({ fullName: 'Altro Nome', email: 'anna@example.com', whatsapp: '+393330000001', age: 25, locale: 'it' }));
  assert.equal(reg.headers.get('set-cookie'), null);
  assert.equal((await getMemberByEmail('anna@example.com'))!.fullName, 'Anna');
  assert.equal((await forgot(post({ email: 'nobody@example.com', locale: 'it' }))).status, 200);
  for (let i = 0; i < 10; i += 1) await login(post({ email: 'anna@example.com', password: 'x' }));
  assert.equal((await login(post({ email: 'anna@example.com', password: 'nuovapassword' }))).status, 429);
});

test('one WhatsApp receipt per website order, none for concierge links', async () => {
  clearMemoryStoreForTests();
  const text = buildWhatsappReceipt(order);
  assert.match(text, /336,00/);
  assert.match(text, /solo via email o WhatsApp/);
  assert.ok(await queueWhatsappReceipt(order));
  await queueWhatsappReceipt(order);
  assert.equal((await listCrmBlobPaths('crm/v1/whatsapp-outbox/', 10)).length, 1);
  assert.equal(await queueWhatsappReceipt({ ...(order as object), id: 'NLM-CONC-1', salesSource: 'whatsapp_concierge_stripe' } as never), null);
});
