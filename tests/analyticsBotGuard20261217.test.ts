import test from 'node:test';
import assert from 'node:assert/strict';
import { analyticsBlockReason } from '../lib/analyticsBotGuard';

const WIN_CHROME =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const IPHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';
const host = 'nightlifemilan.com';

test('firma bot: Chrome Windows a 1280x1200 e 1600x1600 non carica GA4', () => {
  assert.equal(analyticsBlockReason({ hostname: host, userAgent: WIN_CHROME, screenWidth: 1280, screenHeight: 1200 }), 'bot-screen');
  assert.equal(analyticsBlockReason({ hostname: host, userAgent: WIN_CHROME, screenWidth: 1600, screenHeight: 1600 }), 'bot-screen');
});

test('visitatori reali restano misurati', () => {
  assert.equal(analyticsBlockReason({ hostname: host, userAgent: WIN_CHROME, screenWidth: 1920, screenHeight: 1080 }), null);
  assert.equal(analyticsBlockReason({ hostname: 'www.nightlifemilan.com', userAgent: IPHONE, screenWidth: 402, screenHeight: 874 }), null);
  assert.equal(
    analyticsBlockReason({ hostname: host, userAgent: 'Mozilla/5.0 (Linux; Android 13; Cubot P40) Chrome/120 Mobile', screenWidth: 360, screenHeight: 800 }),
    null,
  );
});

test('automazione, user agent bot e host non canonici esclusi', () => {
  assert.equal(analyticsBlockReason({ hostname: host, userAgent: WIN_CHROME, webdriver: true, screenWidth: 1920, screenHeight: 1080 }), 'webdriver');
  assert.equal(analyticsBlockReason({ hostname: host, userAgent: 'Mozilla/5.0 HeadlessChrome/131.0' }), 'user-agent');
  assert.equal(analyticsBlockReason({ hostname: host, userAgent: 'Mozilla/5.0 (compatible; Googlebot/2.1)' }), 'user-agent');
  assert.equal(analyticsBlockReason({ hostname: 'localhost', userAgent: WIN_CHROME }), 'host');
  assert.equal(analyticsBlockReason({ hostname: 'nightlife-milan-git-x.vercel.app', userAgent: WIN_CHROME }), 'host');
});
