import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import { BNPL_STRIP_COPY_35, getBnplStripCopy35 } from '../lib/i18n/bnplStripCopy35';
import {
  SINGLE_PASS_SKUS,
  getConfirmedSkusForInventoryEvent,
  getSkuFeeRate,
} from '../lib/single-pass/catalog';
import { OCTOBER_EVENTS } from '../lib/octoberEvents';

const REPO_ROOT = path.resolve(__dirname, '..');

test('BNPL Variant A 35-locale copy has zero English fallback, zero forbidden terms, zero em-dashes and concise length', () => {
  const enCopy = BNPL_STRIP_COPY_35.en;
  for (const loc of ALL_35_LOCALES) {
    const c = getBnplStripCopy35(loc);
    assert.ok(c, `Missing BNPL copy for ${loc}`);
    const joined = Object.values(c).join(' ');
    assert.equal(/\bstripe\b/i.test(joined), false, `Forbidden word in ${loc}`);
    assert.equal(/diritti di prenotazione|diritti d'agenzia/i.test(joined), false, `Forbidden fee term in ${loc}`);
    assert.equal(joined.includes('\u2014'), false, `Em-dash in ${loc}`);
    assert.equal(joined.includes('!'), false, `Exclamation mark in ${loc}`);
    assert.ok(c.leadBefore.length + c.channelNote.length < 180, `Copy too long in ${loc}`);
    if (loc !== 'en') {
      assert.notEqual(c.leadBefore, enCopy.leadBefore, `English fallback in leadBefore for ${loc}`);
      assert.notEqual(c.kicker, enCopy.kicker, `English fallback in kicker for ${loc}`);
    }
  }
});

test('BnplPaymentStrip is pure vector SVG (zero <text>, zero <img>, zero <p>) and mounted on all 14 event & Capodanno surfaces', () => {
  const stripSrc = fs.readFileSync(path.join(REPO_ROOT, 'components/BnplPaymentStrip.tsx'), 'utf8');
  assert.equal(stripSrc.includes('data-bnpl-strip="A"'), true);
  assert.equal(stripSrc.includes('data-no-lightbox="true"'), true);
  assert.equal(/<img\b|<Image\b/i.test(stripSrc), false, 'BnplPaymentStrip must contain zero <img>/<Image>');
  assert.equal(/<p\b/i.test(stripSrc), false, 'BnplPaymentStrip must contain zero <p> (Gate 16 safe)');
  for (const svgMatch of stripSrc.match(/<svg[\s\S]*?<\/svg>/gi) || []) {
    assert.equal(/<text\b/i.test(svgMatch), false, 'Zero <text> allowed inside <svg>');
  }
  for (const brand of ['Klarna', 'Scalapay', 'Affirm', 'Afterpay / Clearpay']) {
    assert.equal(stripSrc.includes(brand), true, `Missing brand ${brand}`);
  }

  const afterHeroFiles = [
    'components/CapodannoDetailView.tsx',
    'components/OrthodoxNyeJustMeDetailView.tsx',
    'components/ChristmasVoyaDetailView.tsx',
    'components/ThanksgivingJustMeDetailView.tsx',
    'components/PartenopeaJustMeDetailView.tsx',
    'components/JustSingingJustMeDetailView.tsx',
    'components/AxelGroupDatedEventDetailView.tsx',
    'components/BergamoBresciaEventDetailView.tsx',
    'components/OctoberEventPage.tsx',
    'app/[locale]/events/[slug]/page.tsx',
  ];
  for (const rel of afterHeroFiles) {
    const src = fs.readFileSync(path.join(REPO_ROOT, rel), 'utf8');
    assert.equal(src.includes('BnplPaymentStrip'), true, `${rel} must mount BnplPaymentStrip after Hero`);
  }

  const afterCarouselFiles = [
    'components/CapodannoInteractiveFilter.tsx',
    'components/V01HomeCarousels.tsx',
    'components/OctoberEntry.tsx',
    'app/[locale]/bergamo-brescia/page.tsx',
  ];
  for (const rel of afterCarouselFiles) {
    const src = fs.readFileSync(path.join(REPO_ROOT, rel), 'utf8');
    assert.equal(
      src.includes('placement="after-carousel"'),
      true,
      `${rel} must mount BnplPaymentStrip after Capodanno carousel`,
    );
  }
});

test('Zero 0% checkout SKUs exist anywhere on internal checkout (partner or non-partner)', () => {
  for (const sku of SINGLE_PASS_SKUS) {
    const rateVenue = getSkuFeeRate(sku, 'venue');
    const rateSp = getSkuFeeRate(sku, 'single-pass');
    assert.ok(rateVenue >= 0.15, `Unexpected <15% venue fee (${rateVenue}) on ${sku.id}`);
    assert.equal(rateSp, 0.2, `Expected 20% single-pass fee on ${sku.id}`);
    if (!sku.id.startsWith('aprica-')) {
      assert.equal(rateVenue, 0.2, `Expected +20% Concierge & Transaction Fees on ${sku.id}`);
    }
  }

  const nowMs = Date.parse('2026-11-29T10:00:00Z');
  for (const ev of OCTOBER_EVENTS) {
    for (const sku of getConfirmedSkusForInventoryEvent(ev.id, nowMs)) {
      assert.equal(getSkuFeeRate(sku, 'venue'), 0.2, `Expected +20% on inventory SKU ${sku.id}`);
    }
  }
});
