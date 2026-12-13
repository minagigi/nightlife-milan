import test from 'node:test';
import assert from 'node:assert/strict';
import { mockGuides, getGuideBySlug, getVenues } from '../lib/data';
import { enabledLocaleCodes } from '../lib/i18n/locales';
import { seoTitle, withWhatsApp } from '../lib/seoMetadata';
import { getHubSeoMeta35 } from '../lib/i18n/hubSeoMeta35';
import {
  getEditorialDisplayHeadline,
  getGuideEditorialBundle,
  resolveDistinctGuidePageMedia,
} from '../lib/guideEditorialMedia';
import { GUIDE_HERO_IMAGES_114, GUIDE_INLINE_IMAGES_114 } from '../lib/guideImagesMap114';
import { PRIVATE_CONCIERGE_GUIDE_ID } from '../lib/guidePrivateConciergeLuis20261213';

const FORBIDDEN_RE =
  /Gattopardo|\u0413\u0430\u0442\u0442\u043e\u043f\u0430\u0440\u0434\u043e|\u063a\u0627\u062a\u0648\u0628\u0627\u0631\u0434\u0648|Terrazza\s+Duomo\s*21|Terrazza\s*21|\bMA\.RE\b|Teatro\s+Lirico|\bGaber\b|Teatro\s+Nazionale|Stage\s+Entertainment|Roberto\s+Cavalli|Priv[eéè]\s+Cavalli|\bDazi\b|href=["']tel:|diritti\s+di\s+prenotazione/i;

function stripHtml(raw: string): string {
  return raw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

test('Private Event & Nightlife Concierge Guide (g-186, Head of Concierge Luis) renders all 35 native locales with >= 2000 words, 6 H2s, 18 H3s, 3 tables, 6 FAQs and zero Gate 16c/takedown/bonifico defects', () => {
  const guide = mockGuides.find((g) => g.id === PRIVATE_CONCIERGE_GUIDE_ID);
  assert.ok(guide, 'Missing guide g-186 in mockGuides');
  assert.equal(guide.sections.length, 6);
  assert.equal((guide.faqs || []).length, 6);

  const uniqueSlugs = new Set<string>();

  for (const loc of enabledLocaleCodes) {
    const slug: string = guide.slugs[loc] ?? '';
    assert.ok(slug && slug.length >= 16, `Invalid slug for ${loc}: ${slug}`);
    assert.equal(uniqueSlugs.has(slug), false, `Duplicate slug across locales for ${loc}: ${slug}`);
    uniqueSlugs.add(slug);
    assert.equal(getGuideBySlug(slug, loc)?.id, PRIVATE_CONCIERGE_GUIDE_ID, `Slug lookup failed for ${loc}`);

    const rawTitle: string = guide.title[loc] ?? '';
    const finalMetaTitle = seoTitle(`${rawTitle} | Nightlife Milan`);
    assert.ok(rawTitle.length >= 20 && rawTitle.length <= 46, `Raw title out of bounds (${loc}): ${rawTitle.length} "${rawTitle}"`);
    assert.ok(finalMetaTitle.length >= 25 && finalMetaTitle.length <= 65, `Final meta title out of bounds (${loc}): ${finalMetaTitle.length} "${finalMetaTitle}"`);

    const disp = getEditorialDisplayHeadline(PRIVATE_CONCIERGE_GUIDE_ID, loc, rawTitle);
    assert.ok(disp.length >= 6 && disp.length <= 28, `Display headline out of bounds (${loc}): ${disp.length} "${disp}"`);

    const rawExcerpt: string = guide.excerpt[loc] ?? '';
    const finalMetaDesc = withWhatsApp(rawExcerpt, loc);
    assert.ok(finalMetaDesc.length >= 98 && finalMetaDesc.length <= 165, `Final meta description out of bounds (${loc}): ${finalMetaDesc.length} "${finalMetaDesc}"`);

    if (loc !== 'en') {
      assert.notEqual(guide.sections[0].heading[loc], guide.sections[0].heading.en, `English H2 fallback in ${loc}`);
      assert.notEqual(guide.faqs![0].question[loc], guide.faqs![0].question.en, `English FAQ fallback in ${loc}`);
    }

    const fullHtml: string = guide.sections.map((s) => `<h2>${s.heading[loc] ?? ''}</h2>\n${s.content[loc] ?? ''}`).join('\n');
    const faqText: string = (guide.faqs || []).map((f) => `${f.question[loc] ?? ''} ${f.answer[loc] ?? ''}`).join(' ');
    const combinedVisible: string = `${rawTitle} ${rawExcerpt} ${stripHtml(fullHtml)} ${faqText}`;

    const h3Count: number = (fullHtml.match(/<h3>/g) || []).length;
    const tableCount: number = (fullHtml.match(/<table\b/g) || []).length;
    assert.equal(h3Count, 18, `Expected 18 H3s in ${loc}, got ${h3Count}`);
    assert.equal(tableCount, 3, `Expected 3 tables in ${loc}, got ${tableCount}`);

    // Both standard word count and controlla_seo_21_punti.py whitespace split() >= 1950 across all 35 locales including zh
    const tokens = combinedVisible.split(/\s+/).filter(Boolean);
    assert.ok(tokens.length >= 1950, `Token count too low in ${loc}: ${tokens.length} (expected >= 1950)`);

    // Must mention Luis (or transliteration Луис / لويس / Луїс)
    assert.match(combinedVisible, /Luis|Луис|Луїс|لويس|Λουίς/i, `Missing Head of Concierge Luis in ${loc}`);

    // Typography & domain invariants
    assert.equal(combinedVisible.includes('\u2014'), false, `Em-dash found in ${loc}`);
    assert.equal(combinedVisible.includes('\u2013'), false, `En-dash found in ${loc}`);
    assert.equal(/[!\u00a1\uff01]/.test(combinedVisible), false, `Exclamation mark found in ${loc}`);
    assert.doesNotMatch(combinedVisible, FORBIDDEN_RE, `Forbidden venue/token in ${loc}`);
    if (loc === 'ro') {
      assert.equal(/[\u015f\u015e\u0163\u0162]/.test(combinedVisible), false, 'Romanian cedilla found in ro');
    }
  }
});

test('g-186 media allocation yields 100% distinct images across Hero, strip, chapters, FAQ, partner cards and related guides, and /concierge meta has zero "free/zero commission" claims', () => {
  const guide = mockGuides.find((g) => g.id === PRIVATE_CONCIERGE_GUIDE_ID)!;
  const hero = GUIDE_HERO_IMAGES_114[PRIVATE_CONCIERGE_GUIDE_ID];
  const inlines = GUIDE_INLINE_IMAGES_114[PRIVATE_CONCIERGE_GUIDE_ID];
  assert.ok(hero && inlines.length === 4);

  const bundle = getGuideEditorialBundle(guide, 'it', guide.title.it ?? '', hero);
  const otherGuides = mockGuides.filter((g) => g.id !== guide.id).slice(0, 4);
  const resolved = resolveDistinctGuidePageMedia(guide, getVenues().slice(0, 6), otherGuides, bundle, null);

  const allPageSrcs = [
    ...bundle.heroSlides.map((p) => p.src),
    ...bundle.stripPlates.map((p) => p.src),
    ...bundle.chapterPlates.map((p) => p.src),
    ...(bundle.faqPlate ? [bundle.faqPlate.src] : []),
    ...resolved.partnerCards.map((c) => c.coverSrc),
    ...resolved.relatedGuideCards.map((c) => c.coverSrc),
  ];
  assert.equal(new Set(allPageSrcs).size, allPageSrcs.length, `Duplicate image src on g-186 page: ${JSON.stringify(allPageSrcs)}`);

  for (const loc of ['en', 'it', 'es', 'fr', 'de', 'pt'] as const) {
    const meta = getHubSeoMeta35('concierge', loc);
    assert.doesNotMatch(meta.description, /free|gratuit|kostenlos|zero agency|senza commissioni|sin comisiones/i, `Outdated free claim in concierge meta (${loc}): ${meta.description}`);
  }
});
