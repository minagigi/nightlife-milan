import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { getCapodannoEventBySlug, getCapodannoEventsForMode } from '../lib/capodannoEvents';
import { getCapodannoLocalizedEventContent } from '../lib/capodanno/i18n';
import { getStructuredOfficialVenuePricing35 } from '../lib/capodanno/officialVenuePricing35';
import {
  WHATSAPP_ONLY_REOPENED_CAPODANNO_SLUGS,
  getWhatsAppReopenedPartnerAlternativeSlugs,
  isExSoldOut3112PayLinkSession,
  isSoldOutPricesVisibleNye,
  isWhatsAppOnlyReopenedNye,
} from '../lib/capodanno/soldOutPricesVisibleNye';
import { buildMerchantFeedItems } from '../lib/googleMerchantFeed';
import { isPurchasableSinglePassVenue } from '../lib/guides/guideSalesResolver';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import {
  ALPINE_STOREFRONT_VENUES,
  SINGLE_PASS_SKUS,
  SPECIAL_HOLIDAY_STOREFRONT_VENUES,
  STOREFRONT_VENUES,
  isCheckoutItemAllowed,
} from '../lib/single-pass/catalog';
import { buildVoiceNyeCatalog } from '../lib/voice/nyeCatalog';

const NOW_MS = Date.parse('2026-12-25T19:00:00+01:00');
const SLUG = 'capodanno-il-marchese-milano';
const VENUE_ID = 'il-marchese-milano';

test('Il Marchese NYE 2027: WhatsApp-only, still visible, alternatives Bischeri / 55 Milano / Bobino', () => {
  assert.equal(isWhatsAppOnlyReopenedNye(SLUG), true);
  assert.equal(isSoldOutPricesVisibleNye(SLUG), false);
  const ev = getCapodannoEventBySlug(SLUG);
  assert.ok(ev);
  assert.doesNotMatch(ev.descriptionIt, /online su nightlifemilan\.com/i);
  assert.doesNotMatch(ev.descriptionEn, /book online/i);
  assert.ok(getCapodannoEventsForMode('capodanno-2027').some((e) => e.slug === SLUG));
  const alts = getWhatsAppReopenedPartnerAlternativeSlugs(SLUG);
  assert.deepEqual(alts, [
    'capodanno-bischeri-milano',
    'capodanno-55-milano',
    'capodanno-bobino-milano',
  ]);
  for (const alt of alts) {
    assert.ok(getCapodannoEventBySlug(alt), alt);
    assert.equal(isWhatsAppOnlyReopenedNye(alt), false);
  }
});

test('Il Marchese NYE 2027: price in view and WhatsApp button, no cart, in 35 languages', () => {
  const ev = getCapodannoEventBySlug(SLUG)!;
  for (const loc of ALL_35_LOCALES) {
    assert.match(getCapodannoLocalizedEventContent(ev, loc).tiers[0].price, /150/, loc);
    const pack = getStructuredOfficialVenuePricing35(SLUG, loc);
    assert.ok(pack, loc);
    assert.equal(pack.whatsappOnly, true, loc);
    assert.equal(pack.dedicatedSinglePass, null, loc);
    assert.ok(pack.officialFormulas.length >= 4, loc);
    for (const f of pack.officialFormulas) {
      assert.equal(f.whatsappOnly, true, loc);
      assert.equal(f.showSoloSinglePassAnchor, false, loc);
    }
  }
});

test('Il Marchese disabled in checkout, /single-pass, guides, Merchant feed and Luis catalog', () => {
  assert.equal(isPurchasableSinglePassVenue(VENUE_ID, NOW_MS), false);
  const shop = [...STOREFRONT_VENUES, ...ALPINE_STOREFRONT_VENUES, ...SPECIAL_HOLIDAY_STOREFRONT_VENUES];
  assert.equal(shop.some((v) => v.id === VENUE_ID), false);
  const skus = SINGLE_PASS_SKUS.filter((s) => s.venueId === VENUE_ID);
  assert.ok(skus.length === 4);
  for (const sku of skus) {
    assert.equal(isCheckoutItemAllowed(sku, 'venue').ok, false);
    assert.equal(isCheckoutItemAllowed(sku, 'single-pass').ok, false);
  }
  for (const lang of ['it', 'en'] as const) {
    assert.equal(buildMerchantFeedItems(NOW_MS, lang).some((i) => i.link.includes(SLUG) || i.id.includes('il-marchese-milano')), false);
    assert.equal(buildVoiceNyeCatalog(lang, NOW_MS).cards.some((c) => c.slug === SLUG), false);
  }
});

test('Stale Il Marchese pay links are blocked for NYE only, other venues untouched', () => {
  const nye = { capodanno: 'true' };
  for (const name of ['Capodanno Il Marchese Milano · Gran Cenone', "New Year's Eve IL MARCHESE", 'il-marchese-cenone-150']) {
    assert.equal(isExSoldOut3112PayLinkSession(nye, [{ name }]), true, name);
  }
  assert.equal(isExSoldOut3112PayLinkSession({ venue: 'Il Marchese Milano', date: '17/01/2027' }, []), false);
  for (const venue of ['Bischeri Milano', '55 Milano', 'Bobino Milano']) {
    assert.equal(isExSoldOut3112PayLinkSession({ ...nye, venue }, []), false, venue);
  }
});

test('No WhatsApp-only venue proposes Il Marchese and Brera guide quotes no online price for it', () => {
  for (const slug of WHATSAPP_ONLY_REOPENED_CAPODANNO_SLUGS) {
    assert.equal(getWhatsAppReopenedPartnerAlternativeSlugs(slug).includes(SLUG), false, slug);
  }
  for (const f of ['', 'B', 'C']) {
    assert.doesNotMatch(readFileSync(`lib/i18n/pillarGuides20261209S1${f}.ts`, 'utf8'), /Marchese[^\n]{0,40}150 → 180/);
  }
});
