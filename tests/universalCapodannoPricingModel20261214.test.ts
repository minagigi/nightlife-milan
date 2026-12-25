import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { CAPODANNO_EVENTS } from '../lib/capodannoEvents';
import { getStructuredOfficialVenuePricing35 } from '../lib/capodanno/officialVenuePricing35';
import {
  isSoldOutPricesVisibleNye,
  isWhatsAppOnlyReopenedNye,
} from '../lib/capodanno/soldOutPricesVisibleNye';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import {
  DISABLED_DIRECT_CHECKOUT_VENUE_IDS,
  SKU_BY_ID,
  STOREFRONT_VENUES,
  STOREFRONT_VENUE_ID_SET,
  getDedicatedSinglePassSkus,
  getOfficialVenueSkus,
  getSkuFeeRate,
  getVenueIdByEventSlug,
} from '../lib/single-pass/catalog';
import { getSinglePassCopy, localizeSinglePassSku } from '../lib/single-pass/i18n35';
import {
  isTemporarilyHiddenCapodannoSlug,
  isTemporarilyHiddenSinglePassVenueId,
} from '../lib/temporarilyHiddenVenues';

const REPO_ROOT = path.resolve(__dirname, '..');

test('Client components CapodannoOfficialPricingTable & CapodannoDedicatedSinglePassSection import zero heavy runtime server catalogs', () => {
  for (const rel of [
    'components/single-pass/CapodannoOfficialPricingTable.tsx',
    'components/single-pass/CapodannoDedicatedSinglePassSection.tsx',
  ]) {
    const src = fs.readFileSync(path.join(REPO_ROOT, rel), 'utf8');
    // Must not have non-type value imports from @/lib/single-pass/catalog or @/lib/single-pass/i18n35
    const nonTypeCatalogImport = /^\s*import\s+(?!type\b)[^;]*from\s+['"]@\/lib\/single-pass\/(?:catalog|i18n35|i18n35Packs|pageCopy35)['"]/m.test(
      src,
    );
    assert.equal(
      nonTypeCatalogImport,
      false,
      `${rel} must not pull runtime server catalog/i18n packs into client JS bundle`,
    );
  }
  const pricingTableSrc = fs.readFileSync(
    path.join(REPO_ROOT, 'components/single-pass/CapodannoOfficialPricingTable.tsx'),
    'utf8',
  );
  assert.equal(
    pricingTableSrc.includes('data-single-pass-venue={pack.venueId}'),
    true,
    'CapodannoOfficialPricingTable must expose data-single-pass-venue for SSR verification across all 68 venues',
  );
});

test('Excluded, hidden, TBA, piazza, Christmas and unconfirmed venues return null; WhatsApp-only reopened SKU venues return whatsappOnly=true', () => {
  const mustBeNull = [
    'christmas-voya-rooftop-milan-2026',
    'capodanno-terrazza-duomo-21',
    'capodanno-il-gattopardo-milano',
    'capodanno-qc-terme-milano-porta-romana',
    'capodanno-como-made-club-villa-erba-palace-hotel',
    'capodanno-black-hole-milano',
    'capodanno-aria-club-milano',
    'capodanno-hollywood-milano',
    'capodanno-11clubroom-milano',
  ];

  for (const slug of mustBeNull) {
    assert.equal(
      getStructuredOfficialVenuePricing35(slug, 'it'),
      null,
      `Expected ${slug} to return null`,
    );
    assert.equal(
      getStructuredOfficialVenuePricing35(slug, 'en'),
      null,
      `Expected ${slug} to return null in en`,
    );
  }

  for (const waSlug of [
    'capodanno-terrazza-gallia-excelsior-milano',
    'capodanno-hotel-all-inclusive-milano-sheraton-melia-ripamonti',
    'capodanno-hotel-barchetta-excelsior-como',
    'capodanno-albergo-terminus-como',
    'capodanno-in-villa-borromeo-fenaroli-reale',
    'capodanno-franciacorta-number-one-villa-fenaroli',
    'capodanno-radio-rooftop-milano',
    'capodanno-tom-the-ordinary-market-milano',
    'capodanno-bormio-residence-le-orchidee',
    'capodanno-tempio-del-futuro-perduto',
    'capodanno-rotonda-della-besana-milano',
    'capodanno-pelledoca-milano',
    'capodanno-the-dome-milano',
    'capodanno-il-marchese-milano',
    'capodanno-gate-milano',
  ]) {
    for (const loc of ['it', 'en'] as const) {
      const pack = getStructuredOfficialVenuePricing35(waSlug, loc);
      assert.ok(pack, `Expected WhatsApp-only structured pricing pack for ${waSlug} (${loc})`);
      assert.equal(pack.whatsappOnly, true, `${waSlug} (${loc}) must set whatsappOnly=true`);
      assert.equal(pack.dedicatedSinglePass, null, `${waSlug} (${loc}) must suppress dedicatedSinglePass`);
      assert.ok(pack.ui.whatsappOnlyCta && pack.ui.whatsappOnlyCta.length > 3, `${waSlug} (${loc}) missing whatsappOnlyCta`);
    }
  }

  for (const ev of CAPODANNO_EVENTS) {
    if (
      ev.closedForNye ||
      ev.soldOutForNye ||
      ev.category === 'piazza' ||
      ev.priceFromEur <= 0 ||
      isSoldOutPricesVisibleNye(ev.slug) ||
      isTemporarilyHiddenCapodannoSlug(ev.slug)
    ) {
      assert.equal(
        getStructuredOfficialVenuePricing35(ev.slug, 'it'),
        null,
        `Inactive/free/soldout event ${ev.slug} must return null`,
      );
    }
  }
});

test('Universal Capodanno 2027 model covers all active purchasable venues + Orthodox NYE JustMe across all 35 languages', () => {
  assert.equal(STOREFRONT_VENUES.length, 7, 'STOREFRONT_VENUES must remain strictly 7 certified Single Pass venues');

  const unconfirmed = new Set([
    'capodanno-aria-club-milano',
    'capodanno-hollywood-milano',
    'capodanno-11clubroom-milano',
  ]);

  const activeSlugs: string[] = [];
  for (const ev of CAPODANNO_EVENTS) {
    if (unconfirmed.has(ev.slug)) continue;
    if (isTemporarilyHiddenCapodannoSlug(ev.slug)) continue;
    if (ev.closedForNye || ev.soldOutForNye) continue;
    if (isSoldOutPricesVisibleNye(ev.slug) || isWhatsAppOnlyReopenedNye(ev.slug)) continue;
    if (ev.category === 'piazza' || ev.priceFromEur <= 0) continue;
    const venueId = getVenueIdByEventSlug(ev.slug);
    assert.ok(venueId, `Active Capodanno event ${ev.slug} has no SinglePassVenueId mapping`);
    if (isTemporarilyHiddenSinglePassVenueId(venueId)) continue;
    if (DISABLED_DIRECT_CHECKOUT_VENUE_IDS.has(venueId)) continue;
    activeSlugs.push(ev.slug);
  }

  // Plus Orthodox NYE JustMe canonical route
  const allTargetSlugs = [...activeSlugs, 'orthodox-new-year-justme-milan-2027'];
  // 25 dic 2026: restano acquistabili solo le serate disponibili, le altre sono esaurite.
  assert.ok(allTargetSlugs.length >= 30, `Expected at least 30 active Capodanno slugs, got ${allTargetSlugs.length}`);

  const seenStorefrontVenues = new Set<string>();

  for (const slug of allTargetSlugs) {
    const venueId = getVenueIdByEventSlug(slug)!;
    const isStorefront = STOREFRONT_VENUE_ID_SET.has(venueId);
    const officialSkus = getOfficialVenueSkus(venueId);
    assert.ok(officialSkus.length > 0, `Expected official SKUs for ${slug} (${venueId})`);

    if (isStorefront) {
      seenStorefrontVenues.add(venueId);
      const spSkus = getDedicatedSinglePassSkus(venueId);
      assert.ok(spSkus.length > 0, `Storefront venue ${venueId} must have dedicated Single Pass SKUs`);
      for (const sp of spSkus) {
        assert.equal(Boolean(sp.venueOfficialOnly), false, `${sp.id} leaked venueOfficialOnly into Single Pass`);
        assert.notEqual(sp.category, 'vip-table-full', `${sp.id} leaked full private VIP table into Single Pass`);
        assert.equal(sp.id.includes('-kids-'), false, `${sp.id} leaked kids SKU into Single Pass`);
        assert.equal(getSkuFeeRate(sp, 'single-pass'), 0.2);
      }
    } else {
      assert.equal(getDedicatedSinglePassSkus(venueId).length, 0);
    }

    for (const loc of ALL_35_LOCALES) {
      const pack = getStructuredOfficialVenuePricing35(slug, loc);
      assert.ok(pack, `Missing structured pack for ${slug} in ${loc}`);
      assert.equal(pack.venueId, venueId);
      assert.equal(pack.officialFormulas.length, officialSkus.length);
      assert.equal(pack.feePanel.points.length, 3);
      assert.equal(pack.conciergePanel.points.length, 3);
      assert.ok(pack.ui.topCheckoutFeeNote && pack.ui.topCheckoutFeeNote.length > 10);
      assert.ok(pack.ui.addToCartCta && pack.ui.addToCartCta.length > 1);
      assert.ok(pack.ui.buyNowCta && pack.ui.buyNowCta.length > 1);

      // Fee rate check: Aprica 15%, all other venues 20%
      if (venueId === 'aprica-world-winter-week') {
        assert.equal(getSkuFeeRate(officialSkus[0], 'venue'), 0.15);
        assert.equal(pack.ui.feeNoteShort.includes('15'), true, `Aprica feeNoteShort must state 15% in ${loc}`);
        assert.equal(pack.feePanel.heading.includes('20'), false, `Aprica feePanel heading leaked 20% in ${loc}`);
      } else {
        assert.equal(getSkuFeeRate(officialSkus[0], 'venue'), 0.2);
        assert.equal(pack.ui.feeNoteShort.includes('20'), true, `${slug} feeNoteShort must state 20% in ${loc}`);
      }

      // Single Pass strict separation check
      if (isStorefront) {
        assert.ok(pack.dedicatedSinglePass, `Expected dedicatedSinglePass for ${slug} in ${loc}`);
        assert.equal(pack.dedicatedSinglePass.pillars.length, 4);
        assert.ok(pack.dedicatedSinglePass.cards.length > 0);
        assert.ok(pack.dedicatedSinglePass.ageBadgeShort && pack.dedicatedSinglePass.ageBadgeShort.length >= 2);
        if (venueId !== 'justme') {
          assert.notEqual(
            pack.dedicatedSinglePass.ageBadgeShort,
            '30–49',
            `${venueId} must use its own age badge, not JustMe 30–49`,
          );
        }
      } else {
        assert.equal(
          pack.dedicatedSinglePass,
          null,
          `Non-Single-Pass venue ${slug} (${venueId}) must have dedicatedSinglePass === null in ${loc}`,
        );
        for (const f of pack.officialFormulas) {
          assert.equal(
            f.showSoloSinglePassAnchor,
            false,
            `Non-Single-Pass venue ${slug} formula ${f.skuId} must not show #single-pass-dedicato anchor`,
          );
        }
      }

      // Every formula must have server-resolved price & 4 points
      const copy = getSinglePassCopy(loc);
      for (const f of pack.officialFormulas) {
        assert.ok((f.basePriceCents ?? 0) > 0, `Formula ${f.skuId} missing basePriceCents`);
        assert.ok(f.formattedEurPrice && f.formattedEurPrice.includes('€') || /\d/.test(f.formattedEurPrice || ''));
        assert.equal(f.points.length, 4, `Formula ${f.skuId} must have 4 breakdown points in ${loc}`);
        const sku = SKU_BY_ID.get(f.skuId);
        assert.ok(sku, `Missing SKU ${f.skuId}`);
        const locSku = localizeSinglePassSku(sku, loc, copy);
        assert.ok(locSku.title.length > 4);
      }

      // Domain prose hygiene across all 35 languages
      const blob = JSON.stringify(pack);
      assert.equal(blob.includes('!'), false, `Exclamation mark found in ${slug} (${loc})`);
      assert.equal(blob.includes('\u2014'), false, `Em-dash found in ${slug} (${loc})`);
      assert.equal(/\bxceed/i.test(blob), false, `Forbidden xceed token in ${slug} (${loc})`);
      assert.equal(/\bstripe\b/i.test(blob), false, `Forbidden Stripe token in ${slug} (${loc})`);
      assert.equal(
        /diritti\s+di\s+prenotazione/i.test(blob),
        false,
        `Forbidden diritti di prenotazione in ${slug} (${loc})`,
      );
      assert.equal(/\bbonific[oi]\b/i.test(blob), false, `Forbidden bonifico token in ${slug} (${loc})`);
    }
  }

  assert.equal(seenStorefrontVenues.size, 7, 'All 7 STOREFRONT_VENUES must be active and tested');

  // Informational non-card rows preserved on venues with on-request / at-the-door / à la carte tiers
  const stkPack = getStructuredOfficialVenuePricing35('capodanno-stk-milan', 'it');
  assert.ok(stkPack && (stkPack.infoRows?.length ?? 0) >= 1, 'STK Milan must preserve 1st seating à la carte infoRow');
  const orthoPack = getStructuredOfficialVenuePricing35('orthodox-new-year-justme-milan-2027', 'ru');
  assert.ok(orthoPack && (orthoPack.infoRows?.length ?? 0) >= 1, 'Orthodox NYE JustMe must preserve VIP Privé WhatsApp infoRow');
  const pelledocaPack = getStructuredOfficialVenuePricing35('capodanno-pelledoca-milano', 'it');
  assert.ok(pelledocaPack && (pelledocaPack.infoRows?.length ?? 0) >= 1, 'Pelledoca must preserve after-dinner on-request infoRow');
});
