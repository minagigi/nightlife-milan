import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { getCapodannoEventBySlug, getCapodannoEventsForMode } from '../lib/capodannoEvents';
import { getCapodannoLocalizedEventContent } from '../lib/capodanno/i18n';
import { getStructuredOfficialVenuePricing35 } from '../lib/capodanno/officialVenuePricing35';
import {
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

const NOW_MS = Date.parse('2026-12-22T14:00:00+01:00');
const SLUG = 'capodanno-the-dome-milano';
const VENUE_ID = 'the-dome';

test('The Dome NYE 2027: WhatsApp-only, still visible, alternatives Voya / Just Me / Pineta', () => {
  assert.equal(isWhatsAppOnlyReopenedNye(SLUG), true);
  assert.equal(isSoldOutPricesVisibleNye(SLUG), false);
  const ev = getCapodannoEventBySlug(SLUG);
  assert.ok(ev);
  assert.doesNotMatch(ev.descriptionIt, /online su nightlifemilan\.com/i);
  assert.doesNotMatch(ev.descriptionEn, /book online/i);
  assert.ok(getCapodannoEventsForMode('capodanno-2027').some((e) => e.slug === SLUG));
  const alts = getWhatsAppReopenedPartnerAlternativeSlugs(SLUG);
  assert.deepEqual(alts, [
    'capodanno-voya-rooftop-milano',
    'capodanno-justme-milano-torre-branca',
    'capodanno-pineta-milano',
  ]);
  for (const alt of alts) {
    assert.ok(getCapodannoEventBySlug(alt), alt);
    assert.equal(isWhatsAppOnlyReopenedNye(alt), false);
  }
});

test('The Dome NYE 2027: price in view and WhatsApp button, no cart, in 35 languages', () => {
  const ev = getCapodannoEventBySlug(SLUG)!;
  for (const loc of ALL_35_LOCALES) {
    assert.match(getCapodannoLocalizedEventContent(ev, loc).tiers[0].price, /300/, loc);
    const pack = getStructuredOfficialVenuePricing35(SLUG, loc);
    assert.ok(pack, loc);
    assert.equal(pack.whatsappOnly, true, loc);
    assert.equal(pack.dedicatedSinglePass, null, loc);
    assert.ok(pack.officialFormulas.length >= 1, loc);
    for (const f of pack.officialFormulas) {
      assert.equal(f.whatsappOnly, true, loc);
      assert.equal(f.showSoloSinglePassAnchor, false, loc);
    }
  }
});

test('The Dome disabled in checkout, /single-pass, guides, Merchant feed and Luis catalog', () => {
  assert.equal(isPurchasableSinglePassVenue(VENUE_ID, NOW_MS), false);
  const shop = [...STOREFRONT_VENUES, ...ALPINE_STOREFRONT_VENUES, ...SPECIAL_HOLIDAY_STOREFRONT_VENUES];
  assert.equal(shop.some((v) => v.id === VENUE_ID), false);
  const skus = SINGLE_PASS_SKUS.filter((s) => s.venueId === VENUE_ID);
  assert.ok(skus.length >= 1);
  for (const sku of skus) {
    assert.equal(isCheckoutItemAllowed(sku, 'venue').ok, false);
    assert.equal(isCheckoutItemAllowed(sku, 'single-pass').ok, false);
  }
  for (const lang of ['it', 'en'] as const) {
    assert.equal(buildMerchantFeedItems(NOW_MS, lang).some((i) => i.link.includes(SLUG) || i.id.includes('the-dome')), false);
    assert.equal(buildVoiceNyeCatalog(lang, NOW_MS).cards.some((c) => c.slug === SLUG), false);
  }
});

test('Stale Dome pay links are blocked for NYE only, other venues untouched', () => {
  const nye = { capodanno: 'true' };
  for (const name of ['Capodanno The Dome Milano · minimo di spesa a persona', 'The Dome Nochevieja · consumo mínimo por persona', 'Réveillon The Dome Milano · 31/12/2026']) {
    assert.equal(isExSoldOut3112PayLinkSession(nye, [{ name }]), true, name);
  }
  assert.equal(isExSoldOut3112PayLinkSession({ ...nye, venue: 'THE DOME' }, []), true);
  assert.equal(isExSoldOut3112PayLinkSession({ venue: 'The Dome Milano', date: '17/01/2027' }, []), false);
  assert.equal(isExSoldOut3112PayLinkSession(nye, [{ name: 'Just Me Milano · Gala Dinner', description: 'Dinner under the dome' }]), false);
  for (const venue of ['Voya Rooftop Milano', 'Just Me Milano', 'Pineta Milano']) {
    assert.equal(isExSoldOut3112PayLinkSession({ ...nye, venue }, []), false, venue);
  }
});

test('Rooftop guide no longer quotes an online price for The Dome', () => {
  for (const f of ['A', 'B', 'C']) {
    const src = readFileSync(`lib/i18n/pillarPartnerBoost20261207${f}.ts`, 'utf8');
    for (const line of src.split('\n').filter((l) => /r87_(row_dome|p_dome_deep):/.test(l) && !/string;/.test(l))) {
      assert.doesNotMatch(line, /360/, line.slice(0, 200));
    }
  }
});
