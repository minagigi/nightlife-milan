import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { NextRequest } from 'next/server';
import { buildPageCspHeader, generateCspNonce, STATIC_STRICT_CSP } from '../lib/csp';
import { buildHeaderResolvedNav } from '../lib/headerResolvedNav';
import { middleware } from '../middleware';

const REPO_ROOT = path.resolve(__dirname, '..');

test('Strict nonce CSP eliminates unsafe-inline/unsafe-eval in script-src and removes all * wildcards', async () => {
  const n1 = generateCspNonce();
  const n2 = generateCspNonce();
  assert.ok(n1.length >= 20);
  assert.notEqual(n1, n2, 'Nonces must be unique per request');

  const prodCsp = buildPageCspHeader(n1, false);
  assert.equal(prodCsp.includes('*'), false, `Wildcard * forbidden in CSP: ${prodCsp}`);
  assert.equal(STATIC_STRICT_CSP.includes('*'), false, 'Wildcard * forbidden in STATIC_STRICT_CSP');

  const scriptDirective = prodCsp
    .split(';')
    .map((d) => d.trim())
    .find((d) => d.startsWith('script-src '));
  assert.ok(scriptDirective, 'Missing script-src directive');
  assert.equal(scriptDirective.includes("'unsafe-inline'"), false, 'unsafe-inline forbidden in script-src');
  assert.equal(scriptDirective.includes("'unsafe-eval'"), false, 'unsafe-eval forbidden in prod script-src');
  assert.ok(scriptDirective.includes(`'nonce-${n1}'`));

  const resRoot = await middleware(new NextRequest('https://nightlifemilan.com/'));
  const hdrRoot = resRoot.headers.get('Content-Security-Policy') || '';
  assert.ok(hdrRoot.includes("'nonce-"), 'Root rewrite must attach nonce CSP');
  assert.equal(hdrRoot.includes('*'), false);

  const resIt = await middleware(new NextRequest('https://nightlifemilan.com/it'));
  const hdrIt = resIt.headers.get('Content-Security-Policy') || '';
  assert.ok(hdrIt.includes("'nonce-"), '/it route must attach nonce CSP');
  assert.notEqual(hdrRoot, hdrIt, 'Each request must receive a fresh CSP nonce');
});

test('Home critical client bundle modules remain free of static localizedSlugs35 and single-pass/catalog runtime imports', () => {
  const clientFiles = [
    'components/Header.tsx',
    'components/LanguageSwitcher.tsx',
    'components/WhatsAppFloating.tsx',
    'components/NewsletterHub.tsx',
    'components/V01HomeCarousels.tsx',
    'components/Providers.tsx',
    'components/SiteImageLightbox.tsx',
    'components/single-pass/SinglePassCartContext.tsx',
    'lib/conciergeBooking.ts',
    'lib/eventPageControls.ts',
    'lib/lightboxCopy35.ts',
  ];

  for (const rel of clientFiles) {
    const src = fs.readFileSync(path.join(REPO_ROOT, rel), 'utf8');
    // Match static runtime imports (excluding `import type` and dynamic `import(...)`)
    const runtimeImports = Array.from(
      src.matchAll(/^\s*import\s+(?!type\b)[\s\S]*?from\s+['"]([^'"]+)['"]/gm),
    ).map((m) => m[1]);

    for (const spec of runtimeImports) {
      assert.equal(
        spec.includes('localizedSlugs35'),
        false,
        `${rel} must not statically import localizedSlugs35 (${spec})`,
      );
      assert.equal(
        spec.includes('LocalizedLink'),
        false,
        `${rel} must not statically import LocalizedLink (${spec})`,
      );
      assert.equal(
        spec === '@/lib/i18n/locales' || spec.endsWith('/i18n/locales'),
        false,
        `${rel} must import from localeRegistry instead of locales (${spec})`,
      );
      assert.equal(
        spec.includes('single-pass/catalog'),
        false,
        `${rel} must not statically runtime-import single-pass/catalog (${spec})`,
      );
      assert.equal(
        spec.includes('single-pass/i18n35'),
        false,
        `${rel} must not statically runtime-import single-pass/i18n35 (${spec})`,
      );
      assert.equal(
        spec === '@/lib/i18n/t' || spec.endsWith('/i18n/t'),
        false,
        `${rel} must not statically runtime-import 1.2MB i18n/t dictionary (${spec})`,
      );
    }
  }

  const navIt = buildHeaderResolvedNav('it');
  assert.equal(navIt.clubsHref, '/it/discoteche-locali-milano');
  assert.equal(navIt.alpsHubHref, '/it/montagna-apres-ski-capodanno-alpi');
  assert.ok(navIt.featuredClubs.length >= 18);

  const footerSrc = fs.readFileSync(path.join(REPO_ROOT, 'components/Footer.tsx'), 'utf8');
  assert.equal(
    /P\.?\s*IVA|\bVAT\b|2023-001288676|Luigi Minaudo/i.test(footerSrc),
    false,
    'Footer.tsx must never call EIN P.IVA/VAT or include extra fiscal/filing IDs',
  );
  assert.ok(
    footerSrc.includes('EIN 36-5071848') && footerSrc.includes('447 Broadway, New York, NY 10013, USA'),
    'Footer.tsx bidi tokens must preserve exact Magister Mida LLC EIN and NY address',
  );
});

test('Mobile LCP & TBT guardrails: flags35.css covers all 35 locales, hero sizes & carousel deferral active', () => {
  const { ENABLED_LOCALES } = require('../lib/i18n/localeRegistry') as typeof import('../lib/i18n/localeRegistry');
  const flagsCss = fs.readFileSync(path.join(REPO_ROOT, 'app/flags35.css'), 'utf8');
  for (const loc of ENABLED_LOCALES) {
    assert.ok(flagsCss.includes(`.fi-${loc.country}`), `Missing .fi-${loc.country} in app/flags35.css`);
  }
  const shellSrc = fs.readFileSync(path.join(REPO_ROOT, 'components/SiteShell.tsx'), 'utf8');
  assert.equal(shellSrc.includes('flag-icons.min.css'), false, 'SiteShell must import flags35.css instead of full 260-country flag-icons.min.css');
  assert.ok(shellSrc.includes('@/app/flags35.css'));

  const heroSrc = fs.readFileSync(path.join(REPO_ROOT, 'components/HomeHeroBackdropRotator.tsx'), 'utf8');
  assert.ok(heroSrc.includes('(max-width: 640px) 470px'), 'Hero mobile sizes must serve compact Retina slot');

  const carouselSrc = fs.readFileSync(path.join(REPO_ROOT, 'components/V01HomeCarousels.tsx'), 'utf8');
  assert.ok(carouselSrc.includes('deferredCardsReady'), 'V01HomeCarousels must defer offscreen horizontal card images');
});
