import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { getGuideBySlug, getVenues, mockGuides } from '../lib/data';
import {
  describeSrc,
  getGuideEditorialBundle,
  resolveDistinctGuidePageMedia,
} from '../lib/guideEditorialMedia';
import { GUIDE_HERO_IMAGES_114 } from '../lib/guideImagesMap114';
import {
  enhanceGuideSectionForSales,
  resolveGuideSalesContext,
} from '../lib/guides/guideSalesResolver';
import { clearOpusWaveRenderCache } from '../lib/guidesOpusWaveCommon20261211';
import { GUIDE_100_SLUGS_MAP } from '../lib/i18n/guideSlugs100Map';
import { LEGACY_HYBRID_GUIDE_SLUGS_TO_ID } from '../lib/i18n/legacyHybridGuideSlugs';
import { enabledLocaleCodes } from '../lib/i18n/localeRegistry';
import { resolveExistingGuideId } from '../lib/i18n/localizedSlugs35';
import { detectSkuQualifier, localizeSinglePassSku } from '../lib/single-pass/i18n35Packs';
import { getSinglePassCopy } from '../lib/single-pass/i18n35';
import { SINGLE_PASS_SKUS } from '../lib/single-pass/catalog';

const REPO_ROOT = path.resolve(__dirname, '..');

const CLEAN_10_GUIDE_IDS = [
  'g-162',
  'g-194',
  'g-195',
  'g-196',
  'g-197',
  'g-198',
  'g-199',
  'g-200',
  'g-201',
  'g-202',
] as const;

const ENGLISH_PROSE_LEAK_RE =
  /\b(?:Want\s+to\s+Apply\s+This\s+Guide|Share\s+on\s+WhatsApp|Copy\s+link|Link\s+copied|1st\s+Release|2nd\s+Release|Final\s+Wave|Dehor\s*\/\s*Outdoor|Main\s+Dancefloor|100%\s+Minimum\s+Spend|Themed\s+NYE|SOLD\s+OUT|Sold-Out|Sold\s+Out|Couture\s+Dinner\s+Show|Holiday\s+Tourists\s+NYE|Milan\s+Tourist\s+Nights|University\s*&\s*Voya\s+2027|PERREO\s+XL|Fabrique)\b/;

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

test('Zero configurators remain anywhere in GuideEditorialTemplate or GuideSalesModules (GuideMidPageConfigurator, VipQuoteCalculator, activeLane vip-wa removed)', () => {
  const tplSrc = fs.readFileSync(
    path.join(REPO_ROOT, 'components', 'GuideEditorialTemplate.tsx'),
    'utf8',
  );
  const salesSrc = fs.readFileSync(
    path.join(REPO_ROOT, 'components', 'guides', 'GuideSalesModules.tsx'),
    'utf8',
  );
  const shareSrc = fs.readFileSync(
    path.join(REPO_ROOT, 'components', 'GuideShareButtons.tsx'),
    'utf8',
  );
  const editorialSecSrc = fs.readFileSync(
    path.join(REPO_ROOT, 'components', 'EditorialPageSections.tsx'),
    'utf8',
  );
  const pageSrc = fs.readFileSync(
    path.join(REPO_ROOT, 'app', '[locale]', 'guides', '[slug]', 'page.tsx'),
    'utf8',
  );

  assert.equal(tplSrc.includes('<GuideMidPageConfigurator'), false, 'GuideMidPageConfigurator must not render in GuideEditorialTemplate');
  assert.equal(tplSrc.includes('<VipQuoteCalculator'), false, 'VipQuoteCalculator must not render in GuideEditorialTemplate');
  assert.equal(salesSrc.includes("activeLane === 'vip-wa'"), false, 'LANE 3 vip-wa configurator must be removed from GuideSalesModules');
  assert.equal(salesSrc.includes('vipTableQuoteTab'), false, 'vipTableQuoteTab switcher must be removed from GuideSalesModules');

  // Verify Direct Official Checkout renders right after Chapter 1 (index === 0)
  assert.ok(
    tplSrc.includes('index === 0') && tplSrc.includes('<GuideDirectCheckoutSection'),
    'GuideDirectCheckoutSection must be positioned right after Chapter 1 (index === 0)',
  );

  // Verify 35-language share labels & localized guide officialBadge instead of English guide.author
  assert.ok(shareSrc.includes('SHARE_LABELS_35'), 'GuideShareButtons must use 35-language SHARE_LABELS_35');
  assert.equal(
    editorialSecSrc.includes('Want to Apply This Guide Tonight?'),
    false,
    'EditorialPageSections CASE 1 must not hardcode English CTA heading for non-IT locales',
  );
  assert.equal(
    pageSrc.includes('officialBadge: guide.author'),
    false,
    'Guide page must not pass English guide.author as officialBadge',
  );
});

test('Zero English leaks across all 34 non-EN locales in SKU qualifier badges, media plate captions, slugs (with 308 legacy redirect map), and all 10 commercial pillar guides', () => {
  const nonEnLocales = enabledLocaleCodes.filter((l) => l !== 'en');

  // 1. SKU qualifier badges localized in all 34 non-EN locales (zero truncated English fallback)
  const testSkuSample = [
    { id: 'justme-party-1st-post00', titleEn: 'Just Me — Midnight Party (1st Release · 1 Drink)' },
    { id: 'justme-party-2nd-post00', titleEn: 'Just Me — Midnight Party (2nd Release · 1 Drink)' },
    { id: 'justme-party-final-wave', titleEn: 'Just Me — Midnight Party (Final Wave · 1 Drink)' },
    { id: 'pineta-prive-dehor', titleEn: 'Pineta — VIP Privé Dehor / Outdoor (up to 10 guests)' },
    { id: 'pineta-prive-pista', titleEn: 'Pineta — VIP Privé Main Dancefloor (up to 10 guests)' },
    { id: 'philipps-prive-stage', titleEn: "Philipp's — Stage VIP Table (100% Minimum Spend in Bottles)" },
  ];
  for (const loc of nonEnLocales) {
    const pack = getSinglePassCopy(loc);
    for (const sample of testSkuSample) {
      const badge = detectSkuQualifier(sample, loc);
      assert.ok(badge.length > 0, `Empty badge for ${sample.id} in ${loc}`);
      assert.equal(
        /\b(?:1st Release|2nd Release|Final Wave|Dehor \/ Outdoor|Main Dancefloor|100% Minimum Spend)\b/i.test(badge),
        false,
        `English leak in detectSkuQualifier(${sample.id}, ${loc}): ${badge}`,
      );
    }
    for (const sku of SINGLE_PASS_SKUS) {
      const localized = localizeSinglePassSku(sku, loc, pack);
      assert.equal(
        /\b(?:1st Release|2nd Release|Final Wave|Dehor \/ Outdoor|Main Dancefloor|100% Minimum Spend)\b/i.test(localized.title),
        false,
        `English leak in localizeSinglePassSku(${sku.id}, ${loc}): ${localized.title}`,
      );
    }
    const cap = describeSrc('/images/guides-editorial/just-me-vip-table.webp', 'Just Me', loc).caption;
    assert.equal(
      /\b(?:champagne table beneath|midnight dancefloor|panoramic skyline|interior atmosphere)\b/i.test(cap),
      false,
      `English leak in describeSrc(${loc}): ${cap}`,
    );
  }

  // 2. Legacy hybrid non-EN slugs resolve cleanly for 308 permanent redirect
  const legacyEntries = Object.entries(LEGACY_HYBRID_GUIDE_SLUGS_TO_ID);
  assert.ok(legacyEntries.length >= 170, `Expected >= 170 legacy hybrid slugs registered, got ${legacyEntries.length}`);
  for (const [oldSlug, expectedGid] of legacyEntries) {
    assert.equal(resolveExistingGuideId(oldSlug), expectedGid, `Legacy slug ${oldSlug} must resolve to ${expectedGid} for 308 redirect`);
  }

  // 3. All 10 clean pillar guides across all 35 locales: clean 2-table structure, zero repeated price dumps in Ch.2-6, zero Aria on NYE, zero English leaks
  const byId = new Map(mockGuides.map((g) => [g.id, g]));
  const allVenues = getVenues();

  for (const gid of CLEAN_10_GUIDE_IDS) {
    const g = byId.get(gid)!;
    assert.ok(g, `Missing guide ${gid}`);

    for (const loc of enabledLocaleCodes) {
      const slug = GUIDE_100_SLUGS_MAP[gid]?.[loc];
      assert.ok(slug && /^[a-z0-9-]+$/.test(slug), `${gid} (${loc}) invalid slug: ${slug}`);
      assert.equal(getGuideBySlug(slug, loc)?.id, gid);
      if (loc !== 'en') {
        assert.equal(
          /-(?:themed|holiday-tourists|italy-tourists|ultra-vip-high-end|private-concierge-super-partes|university-students|erasmus-party-guide)(?:-|$)/.test(slug),
          false,
          `${gid} (${loc}) still has English hybrid slug segment: ${slug}`,
        );
      }

      assert.equal(g.sections.length, 6, `${gid} (${loc}) must have 6 chapters`);
      assert.equal((g.faqs || []).length, 6, `${gid} (${loc}) must have 6 FAQs`);

      // Chapter 1 has the 1 authoritative price table; Chapters 2..5 have 0 tables; Chapter 6 has 1 4-row non-price logistics table
      const t0 = ((g.sections[0].content[loc] || '').match(/<table\b/g) || []).length;
      const tMid = [1, 2, 3, 4]
        .map((idx) => ((g.sections[idx].content[loc] || '').match(/<table\b/g) || []).length)
        .reduce((a, b) => a + b, 0);
      const t5 = ((g.sections[5].content[loc] || '').match(/<table\b/g) || []).length;
      assert.equal(t0, 1, `${gid} (${loc}) Chapter 1 must have exactly 1 authoritative price table, got ${t0}`);
      assert.equal(tMid, 0, `${gid} (${loc}) Chapters 2-5 must have 0 tables, got ${tMid}`);
      assert.equal(t5, 1, `${gid} (${loc}) Chapter 6 must have 1 quick-reference logistics table, got ${t5}`);

      // Verify Chapters 2-5 do NOT repeat price-arrow dumps ("300 -> 360 EUR")
      const midText = [1, 2, 3, 4].map((idx) => stripHtml(g.sections[idx].content[loc] || '')).join(' ');
      assert.equal(
        /\d+\s*->\s*\d+\s*EUR/.test(midText),
        false,
        `${gid} (${loc}) Chapters 2-5 must not repeat price conversion tables/dumps`,
      );

      if (loc !== 'en') {
        const allText = [
          g.title[loc] || '',
          g.excerpt[loc] || '',
          ...g.sections.map((s) => `${s.heading[loc] || ''} ${stripHtml(s.content[loc] || '')}`),
          ...(g.faqs || []).map((f) => `${f.question[loc] || ''} ${f.answer[loc] || ''}`),
        ].join(' ');
        const mLeak = ENGLISH_PROSE_LEAK_RE.exec(allText);
        assert.equal(
          mLeak,
          null,
          `${gid} (${loc}) leaked English phrase: ${mLeak ? mLeak[0] : ''}`,
        );
      }
    }

    // 4. Verify row-accurate data-select-sp-venue in Chapter 1 table (each row selects its own venue, never all defaulting to lead venue!)
    const titleIt = g.title.it || g.title.en;
    const ctxIt = resolveGuideSalesContext({
      guide: g,
      locale: 'it',
      relatedVenues: allVenues.filter((v) => v.id !== 'v-aria').slice(0, 6),
      isExclusiveSingleVenue: false,
      isNyeVerticalGuide: gid !== 'g-199',
      guideUrl: `https://nightlifemilan.com/it/guide/${g.slugs.it}`,
      title: titleIt,
      nowMs: Date.parse('2026-12-17T12:00:00Z'),
    });
    const injectedCh1 = enhanceGuideSectionForSales(g.sections[0].content.it || '', ctxIt, 'it');
    const selectedVenues = Array.from(injectedCh1.matchAll(/data-select-sp-venue="([^"]+)"/g)).map((m) => m[1]);
    assert.ok(
      new Set(selectedVenues).size >= 3,
      `${gid} Chapter 1 table rows must target their respective distinct venues, got: ${selectedVenues.join(', ')}`,
    );

    // 5. Verify winter-closed Aria Club is completely excluded from NYE guides' media & partner cards
    if (gid !== 'g-199') {
      const heroImg = GUIDE_HERO_IMAGES_114[gid];
      const bundle = getGuideEditorialBundle(g, 'it', titleIt, heroImg);
      const filteredVenues = allVenues.filter((v) => v.id !== 'v-aria' && v.slugs?.en !== 'aria-club-milano');
      const resolved = resolveDistinctGuidePageMedia(
        g,
        filteredVenues,
        mockGuides.filter((x) => x.id !== gid).slice(0, 4),
        bundle,
        null,
        'it',
      );
      const allMediaSrcs = [
        ...bundle.heroSlides.map((p) => p.src),
        ...bundle.stripPlates.map((p) => p.src),
        ...bundle.chapterPlates.map((p) => p.src),
        ...(bundle.faqPlate ? [bundle.faqPlate.src] : []),
        ...resolved.partnerCards.map((p) => p.coverSrc),
      ];
      for (const s of allMediaSrcs) {
        assert.equal(/\/aria-|aria-club/i.test(s), false, `${gid} NYE guide must not display summer-only Aria photo: ${s}`);
      }
    }

    clearOpusWaveRenderCache();
  }
});
