import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { LIGHTBOX_EXCLUDED_ANCESTOR_SELECTOR } from '../lib/lightboxEligibility';

const REPO_ROOT = path.resolve(__dirname, '..');

const CUSTOM_DIALOG_ATTR_RE = new RegExp(['role=', '["\']', 'dialog', '["\']'].join(''));
const CUSTOM_DIALOG_SELECTOR = ['[role=', '"dialog"', ']'].join('');

test('All 6 modal/drawer components use native <dialog> with showModal(), closedby, onClose and zero custom dialog ARIA role', () => {
  const dialogFiles = [
    'components/Header.tsx',
    'components/GlobalSearch.tsx',
    'components/LanguageSwitcher.tsx',
    'components/single-pass/SinglePassCartDrawer.tsx',
    'components/SiteImageLightbox.tsx',
    'components/EventImageGallery.tsx',
  ];

  for (const rel of dialogFiles) {
    const src = fs.readFileSync(path.join(REPO_ROOT, rel), 'utf8');
    assert.match(src, /<dialog\b/, `${rel} must render native <dialog>`);
    assert.match(src, /\.showModal\(\)/, `${rel} must open modal via showModal()`);
    assert.match(src, /closedby:\s*['"]any['"]/, `${rel} must declare closedby="any"`);
    assert.match(src, /onClose=/, `${rel} must synchronize state on native onClose`);
    assert.doesNotMatch(src, CUSTOM_DIALOG_ATTR_RE, `${rel} must not use custom dialog role attribute`);
    assert.doesNotMatch(src, /aria-modal=["']true["']/, `${rel} must not duplicate aria-modal on native modal dialog`);
  }

  const excludedTokens = LIGHTBOX_EXCLUDED_ANCESTOR_SELECTOR.split(',').map((s) => s.trim());
  assert.ok(excludedTokens.includes('dialog'), 'lightboxEligibility must exclude native <dialog> ancestors');
  assert.equal(excludedTokens.includes(CUSTOM_DIALOG_SELECTOR), false, 'lightboxEligibility must not retain custom dialog role selector');
});

test('Zero window resize event listeners remain in components (migrated to ResizeObserver)', () => {
  const resizeMigratedFiles = [
    'components/Header.tsx',
    'components/LanguageSwitcher.tsx',
    'components/SiteImageLightbox.tsx',
    'components/WhatsAppFloating.tsx',
  ];

  for (const rel of resizeMigratedFiles) {
    const src = fs.readFileSync(path.join(REPO_ROOT, rel), 'utf8');
    assert.match(src, /new ResizeObserver\(/, `${rel} must use ResizeObserver`);
    assert.doesNotMatch(src, /addEventListener\(\s*['"]resize['"]/, `${rel} must not use window resize listener`);
  }
});

test('GlobalSearch, SinglePassAccountView, EmbeddedPaymentForm and below-the-fold CSS follow modern-web-guidance Baseline', () => {
  const searchSrc = fs.readFileSync(path.join(REPO_ROOT, 'components/GlobalSearch.tsx'), 'utf8');
  assert.match(searchSrc, /type=["']search["']/);
  assert.match(searchSrc, /!e\.nativeEvent\.isComposing\s*&&\s*e\.nativeEvent\.keyCode\s*!==\s*229/);
  assert.match(searchSrc, /e\.key\s*===\s*['"]Escape['"]/);

  const accountSrc = fs.readFileSync(path.join(REPO_ROOT, 'components/single-pass/SinglePassAccountView.tsx'), 'utf8');
  assert.match(accountSrc, /autoComplete=\{authTab === 'login' \? 'username' : 'email'\}/);
  assert.match(accountSrc, /autoComplete="current-password"/);
  assert.match(accountSrc, /autoComplete="new-password"/);
  assert.match(accountSrc, /autoComplete="name"/);
  assert.match(accountSrc, /autoComplete="tel"/);
  assert.match(accountSrc, /spellCheck=\{false\}/);

  const paymentSrc = fs.readFileSync(path.join(REPO_ROOT, 'components/single-pass/EmbeddedPaymentForm.tsx'), 'utf8');
  assert.match(paymentSrc, /\.replaceChildren\(\)/);
  assert.doesNotMatch(paymentSrc, /\.innerHTML\s*=/);

  const cssSrc = fs.readFileSync(path.join(REPO_ROOT, 'app/globals.css'), 'utf8');
  assert.match(cssSrc, /@layer\s+base\s*\{[\s\S]*?dialog\.nlm-dialog\s*\{/);
  assert.match(cssSrc, /dialog\.nlm-dialog:not\(\[open\]\)\s*\{\s*display:\s*none;/);
  assert.match(cssSrc, /content-visibility:\s*auto;/);
  assert.match(cssSrc, /contain-intrinsic-size:\s*auto\s+\d+px;/);
});
