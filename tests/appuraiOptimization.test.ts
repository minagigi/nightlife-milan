import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { enabledLocaleCodes } from '../lib/i18n/locales';
import { NEWSLETTER_CONSENT_35, getNewsletterConsentCopy } from '../lib/i18n/newsletterConsent35';
import { ACCESSIBILITY_STATEMENT_35, getAccessibilityStatement35 } from '../lib/legal/accessibilityStatement35';

const repoRoot = path.resolve(__dirname, '..');

test('newsletter GDPR consent copy covers all 35 enabled locales cleanly', () => {
  assert.equal(enabledLocaleCodes.length, 35);
  for (const code of enabledLocaleCodes) {
    const entry = NEWSLETTER_CONSENT_35[code];
    assert.ok(entry, `Missing newsletter consent for locale ${code}`);
    assert.ok((entry.consentPrefix + entry.consentSuffix).trim().length >= 4, `Short consent text for ${code}`);
    assert.ok(entry.privacyLinkLabel.trim().length >= 4, `Short privacyLinkLabel for ${code}`);
    assert.ok(entry.consentRequiredError.trim().length >= 8, `Short consentRequiredError for ${code}`);
    assert.equal(getNewsletterConsentCopy(code), entry);
  }
});

test('accessibility statement covers all 35 locales with valid TOC anchors and zero corporate leaks', () => {
  const forbidden = ['magister mida', 'wyoming', 'luigi minaudo', '447 broadway', 'p.iva', 'tel:'];
  for (const code of enabledLocaleCodes) {
    const doc = ACCESSIBILITY_STATEMENT_35[code];
    assert.ok(doc, `Missing accessibility statement for locale ${code}`);
    assert.equal(doc.toc.length, 4, `Expected 4 TOC entries for ${code}`);
    assert.equal(doc.sections.length, 4, `Expected 4 sections for ${code}`);
    for (let i = 0; i < 4; i += 1) {
      assert.equal(doc.toc[i].id, doc.sections[i].id, `TOC/section id mismatch in ${code}`);
    }
    const serialized = JSON.stringify(doc).toLowerCase();
    for (const bad of forbidden) {
      assert.equal(serialized.includes(bad), false, `Forbidden token '${bad}' in ${code}`);
    }
    assert.equal(getAccessibilityStatement35(code), doc);
  }
});

test('Footer links to accessibility statement and displays Magister Mida LLC, EIN 36-5071848 and NY address across all 35 locales without P.IVA/VAT', () => {
  const { FOOTER_COPY } = require('../lib/footerLocaleCopy') as typeof import('../lib/footerLocaleCopy');
  const footerSrc = fs.readFileSync(path.join(repoRoot, 'components', 'Footer.tsx'), 'utf8');
  assert.match(footerSrc, /\/accessibility/);
  assert.match(footerSrc, /copyrightLine1/);
  assert.match(footerSrc, /brandOwnerLine2/);
  assert.match(footerSrc, /addressLine3/);

  const forbiddenTaxTerms =
    /(?<![\p{L}\p{N}])(?:p\.?\s*iva|partita\s*iva|vat|tva|ust-idnr|инн|2023-001288676|luigi\s*minaudo)(?![\p{L}\p{N}])/iu;
  assert.equal(forbiddenTaxTerms.test(footerSrc), false, 'Footer.tsx must never call EIN P.IVA/VAT or expose extra IDs');

  for (const code of enabledLocaleCodes) {
    const f = FOOTER_COPY[code];
    assert.ok(f.copyrightLine1.includes('© 2026 Nightlife Milan'), `Missing © 2026 Nightlife Milan in ${code}`);
    assert.ok(f.brandOwnerLine2.includes('Magister Mida LLC'), `Missing Magister Mida LLC in ${code}`);
    assert.ok(f.brandOwnerLine2.includes('EIN 36-5071848'), `Missing EIN 36-5071848 in ${code}`);
    assert.ok(
      f.addressLine3.includes('447 Broadway, New York, NY 10013, USA'),
      `Missing 447 Broadway, New York, NY 10013, USA in ${code}`,
    );
    const allLines = `${f.copyrightLine1} ${f.brandOwnerLine2} ${f.addressLine3}`;
    assert.equal(forbiddenTaxTerms.test(allLines), false, `Forbidden tax label found in ${code}: ${allLines}`);
  }
});

test('MTA-STS policy file and next.config security headers are present', () => {
  const mtaSts = fs.readFileSync(path.join(repoRoot, 'public', '.well-known', 'mta-sts.txt'), 'utf8');
  assert.match(mtaSts, /^version:\s*STSv1/m);
  assert.match(mtaSts, /^mode:\s*enforce/m);
  assert.match(mtaSts, /^mx:\s*mailserver\.purelymail\.com/m);

  const nextCfg = fs.readFileSync(path.join(repoRoot, 'next.config.ts'), 'utf8');
  assert.match(nextCfg, /Cross-Origin-Opener-Policy/);
  assert.match(nextCfg, /same-origin-allow-popups/);
  assert.match(nextCfg, /object-src 'none'/);
  assert.match(nextCfg, /frame-ancestors 'none'/);
});
