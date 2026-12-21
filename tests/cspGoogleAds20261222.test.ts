import assert from 'node:assert/strict';
import test from 'node:test';
import { buildCachedPageCspHeader, buildPageCspHeader, buildVoiceCallCspHeader } from '../lib/csp';

const directive = (csp: string, name: string) =>
  (csp.split(';').map((d) => d.trim()).find((d) => d.startsWith(`${name} `)) || '').split(/\s+/);

test('CSP autorizza gli invii del tag Google Ads su tutte le pagine', () => {
  for (const csp of [buildCachedPageCspHeader(false), buildPageCspHeader('abc', false)]) {
    for (const host of [
      'https://www.googleadservices.com',
      'https://googleads.g.doubleclick.net',
      'https://pagead2.googlesyndication.com',
      'https://ad.doubleclick.net',
      'https://www.google.com',
      'https://google.com',
    ]) {
      assert.ok(directive(csp, 'connect-src').includes(host), `connect-src senza ${host}`);
      assert.ok(directive(csp, 'img-src').includes(host), `img-src senza ${host}`);
    }
    for (const host of [
      'https://www.googletagmanager.com',
      'https://www.googleadservices.com',
      'https://googleads.g.doubleclick.net',
    ]) {
      assert.ok(directive(csp, 'script-src').includes(host), `script-src senza ${host}`);
    }
    assert.ok(directive(csp, 'frame-src').includes('https://td.doubleclick.net'));
    assert.ok(directive(csp, 'connect-src').includes('https://api.stripe.com'));
    assert.equal(csp.includes('*'), false);
  }
  assert.ok(directive(buildVoiceCallCspHeader(), 'connect-src').includes('https://*.elevenlabs.io'));
});
