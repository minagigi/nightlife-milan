import assert from 'node:assert/strict';
import test from 'node:test';
import { inAppBrowser, openInBrowserHref } from '@/lib/voice/inApp';

const IG_IOS =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 312.0.0.32.112 (iPhone15,2; iOS 18_1; it_IT; it; scale=3.00; 1179x2556; 555011110)';
const FB_IOS =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/FBIOS;FBAV/490.0.0.40.108;FBBV/1;FBDV/iPhone15,2;FBMD/iPhone;FBSN/iOS;FBSV/18.1;FBSS/3;FBLC/it_IT]';
const TT_ANDROID =
  'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 musical_ly_2023607030 BytedanceWebview/d8a21c6';
const SAFARI_IOS =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';

test('Luis riconosce i browser dentro Instagram, Facebook e TikTok', () => {
  assert.equal(inAppBrowser(IG_IOS), 'ios');
  assert.equal(inAppBrowser(FB_IOS), 'ios');
  assert.equal(inAppBrowser(TT_ANDROID), 'android');
  assert.equal(inAppBrowser(SAFARI_IOS), null);
});

test('«Apri nel browser» riapre la stessa pagina in Safari o Chrome', () => {
  const href = 'https://www.nightlifemilan.com/it/concierge-call?serata=x&da=y';
  assert.equal(
    openInBrowserHref(href, 'ios'),
    'x-safari-https://www.nightlifemilan.com/it/concierge-call?serata=x&da=y',
  );
  const android = openInBrowserHref(href, 'android');
  assert.ok(android.startsWith('intent://www.nightlifemilan.com/it/concierge-call?serata=x&da=y#Intent;scheme=https;'));
  assert.ok(android.includes('package=com.android.chrome'));
});
