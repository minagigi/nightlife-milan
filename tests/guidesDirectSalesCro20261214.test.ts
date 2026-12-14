import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { mockGuides, getVenues, mockVenues } from '../lib/data';
import {
  ALL_35_LOCALES,
  isConsolidatedNyeMasterGuideId,
  resolveVenueSlug,
} from '../lib/i18n/localizedSlugs35';
import { isTemporarilyHiddenGuideSlug } from '../lib/temporarilyHiddenVenues';
import { GUIDE_SALES_CRO_35, getGuideSalesCroCopy35 } from '../lib/i18n/guideSalesCro35';
import { getGuideUiLabels35 } from '../lib/i18n/flagshipGuides35';
import {
  enhanceGuideSectionForSales,
  isPurchasableSinglePassVenue,
  resolveGuideSalesContext,
} from '../lib/guides/guideSalesResolver';
import { SOLD_OUT_SINGLE_PASS_VENUE_IDS } from '../lib/capodanno/soldOutPricesVisibleNye';
import { DISABLED_DIRECT_CHECKOUT_VENUE_IDS } from '../lib/single-pass/catalog';

const REPO_ROOT = path.resolve(__dirname, '..');

test('guideSalesCro35 & flagshipGuides35: 35-locale native parity, zero slop, zero stale zero-fee claims', () => {
  const flagshipRaw = fs.readFileSync(
    path.join(REPO_ROOT, 'lib/i18n/flagshipGuides35.ts'),
    'utf8',
  );
  assert.ok(
    !/zero\s+commission|zero\s+agency\s+fee|0%\s*комис|без\s+комис|gebührenfrei|للحجز\s+المجاني/i.test(
      flagshipRaw,
    ),
    'flagshipGuides35.ts must not contain stale zero-agency-fee claims',
  );

  for (const loc of ALL_35_LOCALES) {
    const pack = GUIDE_SALES_CRO_35[loc];
    assert.ok(pack, `missing GUIDE_SALES_CRO_35 pack for ${loc}`);
    for (const [k, val] of Object.entries(pack)) {
      assert.equal(typeof val, 'string', `${loc}.${k} must be string`);
      assert.ok(val.trim().length > 0, `${loc}.${k} must be non-empty`);
      assert.ok(!val.includes('\u2014'), `${loc}.${k} must not contain em-dash`);
      assert.ok(!val.includes('!'), `${loc}.${k} must not contain exclamation mark`);
      assert.ok(!/\bstripe\b/i.test(val), `${loc}.${k} must not mention Stripe`);
      assert.ok(!/\bxceed\b/i.test(val), `${loc}.${k} must not mention Xceed`);
      assert.ok(
        !/\b(?:bonifico|iban|wire\s+transfer|bank\s+transfer|versamento|diritti\s+di\s+prenotazione)\b/i.test(
          val,
        ),
        `${loc}.${k} must not contain forbidden payment words`,
      );
      assert.ok(val.length < 220, `${loc}.${k} exceeds 220 chars (${val.length})`);
    }
    if (loc === 'ga') {
      assert.ok(!/\bbainc\b/i.test(JSON.stringify(pack)), 'ga must not contain bainc');
    }
    if (loc === 'ar') {
      assert.ok(!/تحويل/.test(JSON.stringify(pack)), 'ar must not contain تحويل');
    }
    if (loc !== 'en') {
      assert.notEqual(
        pack.valueBoxTitle,
        GUIDE_SALES_CRO_35.en.valueBoxTitle,
        `${loc}: valueBoxTitle must be natively localized`,
      );
    }
    const ui = getGuideUiLabels35(loc);
    assert.ok(!ui.verifiedTitle.includes('\u2014'), `${loc}: ui.verifiedTitle no em-dash`);
    assert.ok(!ui.bookDesc.includes('\u2014'), `${loc}: ui.bookDesc no em-dash`);
  }
});

test('resolveGuideSalesContext: covers all active public guides with zero sold-out/disabled venues and zero NYE Xceed leaks', () => {
  const allVenues = getVenues();
  const activeGuides = mockGuides.filter(
    (g) =>
      !isConsolidatedNyeMasterGuideId(g.id) &&
      !isTemporarilyHiddenGuideSlug(g.slugs.en) &&
      !isTemporarilyHiddenGuideSlug(g.slugs.it || ''),
  );
  assert.ok(activeGuides.length >= 185, `expected >= 185 active guides, got ${activeGuides.length}`);

  const fixedNowMs = Date.parse('2026-12-14T13:00:00+01:00');

  for (const g of activeGuides) {
    const isExclusive = ['g-187', 'g-188', 'g-189'].includes(g.id);
    const primaryVenue = isExclusive
      ? mockVenues.find((v) => v.slugs.en === resolveVenueSlug('voya-rooftop-milan'))
      : undefined;
    const related = isExclusive && primaryVenue ? [primaryVenue] : allVenues.slice(0, 6);
    const ctx = resolveGuideSalesContext({
      guide: g,
      locale: 'it',
      primaryVenue,
      relatedVenues: related,
      isExclusiveSingleVenue: isExclusive,
      isNyeVerticalGuide: g.id === 'g-170' || g.id === 'g-171' || isExclusive,
      guideUrl: `https://nightlifemilan.com/it/guide/${g.slugs.it || g.slugs.en}`,
      title: g.title.it || g.title.en,
      nowMs: fixedNowMs,
    });

    assert.ok(ctx.heroWhatsAppUrl.startsWith('https://wa.me/393519127047?text='), g.id);
    assert.ok(ctx.heroPrimaryCtaLabel.length > 5, g.id);

    for (const v of ctx.venues) {
      assert.ok(!SOLD_OUT_SINGLE_PASS_VENUE_IDS.has(v.venueId), `${g.id}: sold-out venue ${v.venueId}`);
      assert.ok(!DISABLED_DIRECT_CHECKOUT_VENUE_IDS.has(v.venueId), `${g.id}: disabled venue ${v.venueId}`);
      assert.ok(isPurchasableSinglePassVenue(v.venueId, fixedNowMs), `${g.id}: non-purchasable ${v.venueId}`);
      for (const s of v.skus) {
        assert.ok(s.shortDescription.length <= 200, `${g.id}/${s.id}: shortDescription <= 200`);
        assert.ok(s.guestsPerUnit >= 1, `${g.id}/${s.id}: guestsPerUnit >= 1`);
      }
    }

    if (ctx.isNyeGuide) {
      assert.equal(
        ctx.upcomingOfficialTickets.length,
        0,
        `${g.id}: NYE guide must expose 0 external affiliate tickets`,
      );
    } else {
      for (const t of ctx.upcomingOfficialTickets) {
        assert.ok(!t.dateLabel.endsWith('-12-31'), `${g.id}: 12-31 leaked into upcoming tickets`);
        assert.ok(!t.dateLabel.endsWith('-01-13'), `${g.id}: 01-13 leaked into upcoming tickets`);
        assert.ok(!/repvblic/i.test(t.venueName), `${g.id}: REPVBLIC must stay WhatsApp-only`);
      }
    }
  }
});

test('Voya Kosher g-188, Famiglie g-170, Single g-171 & Aprica g-180 exact pricing, 3x installments & companion rules', () => {
  const fixedNowMs = Date.parse('2026-12-14T13:00:00+01:00');
  const voyaVenue = mockVenues.find((v) => v.slugs.en === resolveVenueSlug('voya-rooftop-milan'))!;

  const g188 = mockGuides.find((g) => g.id === 'g-188')!;
  const ctx188 = resolveGuideSalesContext({
    guide: g188,
    locale: 'it',
    primaryVenue: voyaVenue,
    relatedVenues: [voyaVenue],
    isExclusiveSingleVenue: true,
    isNyeVerticalGuide: true,
    guideUrl: `https://nightlifemilan.com/it/guide/${g188.slugs.it}`,
    title: g188.title.it || g188.title.en,
    nowMs: fixedNowMs,
  });

  assert.deepEqual(ctx188.venues.map((v) => v.venueId), ['voya']);
  assert.equal(ctx188.leadTotalCents, 36_000, 'Voya lead primary price must be 360 EUR, not kids 120 EUR');
  assert.equal(ctx188.leadInstallment3xCents, 12_000, 'Voya 3x installment must be 120 EUR');
  const voyaAdult = ctx188.venues[0].skus.find((s) => s.id === 'voya-nye-gala-dinner')!;
  const voyaKids = ctx188.venues[0].skus.find((s) => s.id === 'voya-nye-kids-u11-100')!;
  assert.equal(voyaAdult.isPrimaryStandalone, true);
  assert.match(voyaAdult.defaultDietaryNote, /Kosher/i);
  assert.equal(voyaKids.isPrimaryStandalone, false);
  assert.equal(voyaKids.companionPrimarySkuId, 'voya-nye-gala-dinner');

  const g170 = mockGuides.find((g) => g.id === 'g-170')!;
  const ctx170 = resolveGuideSalesContext({
    guide: g170,
    locale: 'it',
    relatedVenues: getVenues().slice(0, 6),
    isExclusiveSingleVenue: false,
    isNyeVerticalGuide: true,
    guideUrl: `https://nightlifemilan.com/it/guide/${g170.slugs.it}`,
    title: g170.title.it || g170.title.en,
    nowMs: fixedNowMs,
  });
  assert.equal(ctx170.venues[0].venueId, 'carlsberg-ol');
  const carlsKids = ctx170.venues[0].skus.find((s) => s.id === 'carlsberg-ol-kids-u12-40')!;
  assert.equal(carlsKids.isPrimaryStandalone, false);
  assert.equal(carlsKids.companionPrimarySkuId, 'carlsberg-ol-family-gala-75');

  const g171 = mockGuides.find((g) => g.id === 'g-171')!;
  const ctx171 = resolveGuideSalesContext({
    guide: g171,
    locale: 'it',
    relatedVenues: getVenues().slice(0, 6),
    isExclusiveSingleVenue: false,
    isNyeVerticalGuide: true,
    guideUrl: `https://nightlifemilan.com/it/guide/${g171.slugs.it}`,
    title: g171.title.it || g171.title.en,
    nowMs: fixedNowMs,
  });
  assert.ok(ctx171.venues.length >= 5, 'Single guide must offer multiple age-segmented venues');

  const g180 = mockGuides.find((g) => g.id === 'g-180')!;
  const ctx180 = resolveGuideSalesContext({
    guide: g180,
    locale: 'it',
    relatedVenues: getVenues().slice(0, 6),
    isExclusiveSingleVenue: false,
    isNyeVerticalGuide: true,
    guideUrl: `https://nightlifemilan.com/it/guide/${g180.slugs.it}`,
    title: g180.title.it || g180.title.en,
    nowMs: fixedNowMs,
  });
  const aprica = ctx180.venues.find((v) => v.venueId === 'aprica-world-winter-week');
  assert.ok(aprica, 'Aprica must be included in g-180');
  for (const s of aprica!.skus) {
    assert.equal(s.feeRate, 0.15, `Aprica SKU ${s.id} must use 15% fee`);
    assert.ok(s.feeLabel.includes('(15%)'), `Aprica feeLabel must show (15%): ${s.feeLabel}`);
  }
  const apricaBus = aprica!.skus.find((s) => s.id === 'aprica-addon-bus');
  if (apricaBus) {
    assert.equal(apricaBus.isPrimaryStandalone, false);
    assert.equal(apricaBus.companionPrimarySkuId, 'aprica-pkg-4n-hotel');
  }
});

test('enhanceGuideSectionForSales: skips pure dish tables, upgrades existing link columns in-place, adds cart column to venue comparison tables', () => {
  const fixedNowMs = Date.parse('2026-12-14T13:00:00+01:00');
  const voyaVenue = mockVenues.find((v) => v.slugs.en === resolveVenueSlug('voya-rooftop-milan'))!;
  const g188 = mockGuides.find((g) => g.id === 'g-188')!;
  const ctx188 = resolveGuideSalesContext({
    guide: g188,
    locale: 'it',
    primaryVenue: voyaVenue,
    relatedVenues: [voyaVenue],
    isExclusiveSingleVenue: true,
    isNyeVerticalGuide: true,
    guideUrl: `https://nightlifemilan.com/it/guide/${g188.slugs.it}`,
    title: g188.title.it || g188.title.en,
    nowMs: fixedNowMs,
  });

  const sec1Raw = g188.sections[0].content.it || g188.sections[0].content.en || '';
  const enhanced188 = enhanceGuideSectionForSales(sec1Raw, ctx188, 'it');
  const tables188 = [...enhanced188.matchAll(/<table\b[\s\S]*?<\/table>/gi)].map((m) => m[0]);
  assert.equal(tables188.length, 2);
  // Table 1 (6-course dishes) has 4 headers and NO Prenota column added
  assert.equal((tables188[0].match(/<th\b/gi) || []).length, 4);
  assert.ok(!tables188[0].includes('taste-table-cta-primary'));
  // Table 2 (already had 4th link column) keeps 4 headers (not 5!) and upgrades links to taste-table-cta-primary
  assert.equal((tables188[1].match(/<th\b/gi) || []).length, 4);
  assert.ok(tables188[1].includes('taste-table-cta-primary'));
  assert.ok(tables188[1].includes('data-select-sp-venue="voya"'));

  // Standard comparison table without existing action links gets a new action column
  const g171 = mockGuides.find((g) => g.id === 'g-171')!;
  const ctx171 = resolveGuideSalesContext({
    guide: g171,
    locale: 'ar',
    relatedVenues: getVenues().slice(0, 6),
    isExclusiveSingleVenue: false,
    isNyeVerticalGuide: true,
    guideUrl: `https://nightlifemilan.com/ar/guides/${g171.slugs.ar || g171.slugs.en}`,
    title: g171.title.ar || g171.title.en,
    nowMs: fixedNowMs,
  });
  const sampleTable = `<div class="taste-table-scroll"><table class="taste-data-table"><thead><tr><th>Club</th><th>Formula</th><th>Prezzo</th></tr></thead><tbody><tr><td>55 Milano</td><td>Royal Buffet</td><td>100 EUR</td></tr><tr><td>Locale Esterno</td><td>Cena</td><td>120 EUR</td></tr></tbody></table></div>`;
  const enhancedSample = enhanceGuideSectionForSales(sampleTable, ctx171, 'ar');
  assert.equal((enhancedSample.match(/<th\b/gi) || []).length, 4);
  assert.ok(enhancedSample.includes(getGuideSalesCroCopy35('ar').tableActionHeader));
  assert.ok(enhancedSample.includes('data-select-sp-venue="55-milano"'));
  assert.ok(enhancedSample.includes('taste-table-cta-wa'));
});
