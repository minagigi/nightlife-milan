import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { capodannoCategoryPath, capodannoEventPath } from '../lib/capodanno/routes';
import {
  allGuidesIncludingTemporarilyHidden,
  getGuideBySlug,
  getVenues,
  mockGuides,
} from '../lib/data';
import {
  getEditorialDisplayHeadline,
  getGuideEditorialBundle,
  resolveDistinctGuidePageMedia,
} from '../lib/guideEditorialMedia';
import { GUIDE_HERO_IMAGES_114, GUIDE_INLINE_IMAGES_114 } from '../lib/guideImagesMap114';
import { resolveGuideSalesContext } from '../lib/guides/guideSalesResolver';
import { clearOpusWaveRenderCache } from '../lib/guidesOpusWaveCommon20261211';
import { PARTNER_AVAILABLE_20261219_IDS } from '../lib/guidesPartnerAvailable20261219';
import { GUIDE_100_SLUGS_MAP } from '../lib/i18n/guideSlugs100Map';
import { enabledLocaleCodes } from '../lib/i18n/localeRegistry';
import { resolveExistingGuideId } from '../lib/i18n/localizedSlugs35';
import { getGuideCardPhoto4x5 } from '../lib/siteCardAssets4x5';

const REPO_ROOT = path.resolve(__dirname, '..');

const FORBIDDEN_TAKEDOWN_RE =
  /Gattopardo|\bDazi(?:\s+Milano)?\b|Via\s+Piero\s+della\s+Francesca\s+47|Terrazza\s+Duomo\s*21|Terrazza\s*21|Duomo\s*21(?!\d)|\bMA\.RE\b|Teatro\s+Lirico|Giorgio\s+Gaber|\bGaber\b|Teatro\s+Nazionale|Stage\s+Entertainment|Roberto\s+Cavalli|Priv[eéè]\s+Cavalli|\bStripe\b|\bXceed\b|\+\s*20%|(?<!\d)0%|open\s+wine/i;

const TERME_BAN_R139_RE =
  /\b(?:terme|termale|termali|qc\s*terme|aquaria|sirmione\s*terme|thermal\s*spa|bagni\s*vecchi|bagni\s*nuovi)\b/i;

const BONIFICO_RE =
  /(?<![\p{L}\p{N}])(?:bonifico|bonifici|virement|überweisung|ueberweisung|transferencia\s+bancaria|bank\s+transfer|wire\s+transfer|iban)(?![\p{L}\p{N}])/iu;

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function countWords35(text: string, locale: string): number {
  if (locale === 'zh') {
    const cjk = (text.match(/[\u4e00-\u9fff]/g) || []).length;
    const latin = text
      .replace(/[\u4e00-\u9fff]/g, ' ')
      .split(/\s+/)
      .filter(Boolean).length;
    return Math.round(cjk * 0.65) + latin;
  }
  return text.split(/\s+/).filter(Boolean).length;
}

test('Catalog reaches 209 guides and g-204..g-209 satisfy 35-locale parity, >=2000 words, 6 H2, 18 H3, 2 tables, 6 FAQs, 30 disjoint 4:5 images <=300KB, zero Terme [R139], and zero bonifico/takedown tokens', () => {
  assert.equal(allGuidesIncludingTemporarilyHidden.length, 209);
  assert.equal(mockGuides.length, 209);

  const byId = new Map(mockGuides.map((g) => [g.id, g]));
  const batchImageSet = new Set<string>();

  for (const id of PARTNER_AVAILABLE_20261219_IDS) {
    assert.ok(byId.has(id), `Missing guide ${id}`);
    const g = byId.get(id)!;
    assert.equal(g.datePublished, '2026-12-19', `${id} datePublished`);
    assert.equal(g.dateModified, '2026-12-19', `${id} dateModified`);

    const hero = GUIDE_HERO_IMAGES_114[id];
    const inlines = GUIDE_INLINE_IMAGES_114[id];
    assert.ok(hero && inlines && inlines.length === 4, `${id} hero + 4 inlines expected`);
    assert.equal(getGuideCardPhoto4x5(id), hero, `${id} card 4x5 must match editorial Hero`);

    for (const src of [hero, ...inlines]) {
      assert.equal(batchImageSet.has(src), false, `Batch image reused across g-204..g-209: ${src}`);
      batchImageSet.add(src);
      assert.equal(src.includes('capodanno-2027-posters'), false, `${id} must not use event poster: ${src}`);
      assert.equal(src.includes('/images/hero-home/'), false, `${id} must not reuse homepage hero: ${src}`);
      assert.equal(TERME_BAN_R139_RE.test(src), false, `${id} must not use Terme asset [R139]: ${src}`);
      const abs = path.join(REPO_ROOT, 'public', src.replace(/^\//, ''));
      assert.ok(fs.existsSync(abs), `${id} missing image on disk: ${abs}`);
      assert.ok(fs.statSync(abs).size <= 307_200, `${id} image > 300 KB: ${src}`);
    }
  }
  assert.equal(batchImageSet.size, 30, 'Expected 30 distinct images across g-204..g-209');

  for (const loc of enabledLocaleCodes) {
    const expectedPrimaryHref: Record<(typeof PARTNER_AVAILABLE_20261219_IDS)[number], string> = {
      'g-204': capodannoEventPath('capodanno-voya-rooftop-milano', loc),
      'g-205': capodannoEventPath('capodanno-philipps-milano', loc),
      'g-206': capodannoEventPath('capodanno-justme-milano-torre-branca', loc),
      'g-207': capodannoCategoryPath('capodanno-2027', loc),
      'g-208': capodannoEventPath('capodanno-tocqueville-13-milano', loc),
      'g-209': capodannoEventPath('capodanno-55-milano', loc),
    };

    for (const id of PARTNER_AVAILABLE_20261219_IDS) {
      const g = byId.get(id)!;
      const slug = GUIDE_100_SLUGS_MAP[id]?.[loc];
      assert.ok(slug && /^[a-z0-9-]+$/.test(slug), `${id} (${loc}) invalid slug: ${slug}`);
      assert.equal(resolveExistingGuideId(slug), id, `${id} (${loc}) resolveExistingGuideId mismatch`);
      assert.equal(getGuideBySlug(slug, loc)?.id, id, `${id} (${loc}) getGuideBySlug mismatch`);

      const title = g.title[loc];
      const exc = g.excerpt[loc];
      assert.ok(title && title.length >= 20 && title.length <= 68, `${id} (${loc}) title length ${title?.length}: ${title}`);
      assert.ok(exc && exc.length >= 70 && exc.length <= 190, `${id} (${loc}) excerpt length ${exc?.length}`);
      assert.equal(g.sections.length, 6, `${id} (${loc}) must have 6 H2 sections`);
      assert.equal((g.faqs || []).length, 6, `${id} (${loc}) must have 6 FAQs`);

      const sec1 = g.sections[0].content[loc] || '';
      const firstP = sec1.match(/<p>([\s\S]*?)<\/p>/i)?.[1] || '';
      assert.ok(
        firstP.includes(`href="${expectedPrimaryHref[id]}"`),
        `${id} (${loc}) first <p> must link primary target ${expectedPrimaryHref[id]}`,
      );

      const fullHtml = g.sections.map((s) => `<h2>${s.heading[loc]}</h2>\n${s.content[loc]}`).join('\n');
      const h3Count = (fullHtml.match(/<h3>/g) || []).length;
      const tableCount = (fullHtml.match(/<table\b/g) || []).length;
      assert.equal(h3Count, 18, `${id} (${loc}) expected 18 H3 subsections, got ${h3Count}`);
      assert.equal(tableCount, 2, `${id} (${loc}) expected 2 clean tables (1 price + 1 logistics), got ${tableCount}`);

      const plainAll = [
        title,
        exc,
        stripHtml(fullHtml),
        ...(g.faqs || []).map((f) => `${f.question[loc]} ${f.answer[loc]}`),
      ].join(' ');

      const wc = countWords35(plainAll, loc);
      assert.ok(wc >= 2000, `${id} (${loc}) word count ${wc} < 2000`);

      assert.equal(FORBIDDEN_TAKEDOWN_RE.test(plainAll), false, `${id} (${loc}) hit FORBIDDEN_TAKEDOWN_RE`);
      assert.equal(BONIFICO_RE.test(plainAll), false, `${id} (${loc}) hit BONIFICO_RE`);
      assert.equal(TERME_BAN_R139_RE.test(plainAll), false, `${id} (${loc}) hit TERME_BAN_R139_RE [R139]`);
      assert.equal(plainAll.includes('\u2014'), false, `${id} (${loc}) contains em-dash`);
      assert.equal(plainAll.includes('!'), false, `${id} (${loc}) contains exclamation mark`);
      if (loc === 'ro') {
        assert.equal(/[şţŞŢ]/.test(plainAll), false, `${id} (ro) contains cedilla ş/ţ`);
      }

      if (id === 'g-205') {
        assert.ok(
          /Philipp\s+Plein/i.test(plainAll) &&
            /The\s+Plein\s+Hotel/i.test(plainAll) &&
            /Philipp's/i.test(plainAll) &&
            /Phillip's/i.test(plainAll),
          `g-205 (${loc}) must cover Philipp Plein, The Plein Hotel, Philipp's, and Phillip's`,
        );
      }
    }
    clearOpusWaveRenderCache();
  }
});

test('Gate 16c (<p> >= 320 chars & >= 50 words): zero collisions involving g-204..g-209 against all 209 guides across all 35 locales', () => {
  const targetSet = new Set<string>(PARTNER_AVAILABLE_20261219_IDS);
  for (const loc of enabledLocaleCodes) {
    const ownerMap = new Map<string, string[]>();
    for (const g of mockGuides) {
      for (const sec of g.sections || []) {
        const html = sec.content[loc] || '';
        const pMatches = html.match(/<p\b[^>]*>[\s\S]*?<\/p>/gi) || [];
        for (const rawP of pMatches) {
          const clean = stripHtml(rawP);
          if (clean.length >= 320 && countWords35(clean, loc) >= 50) {
            const arr = ownerMap.get(clean) || [];
            if (!arr.includes(g.id)) arr.push(g.id);
            ownerMap.set(clean, arr);
          }
        }
      }
    }
    for (const [pClean, owners] of ownerMap.entries()) {
      if (owners.some((o) => targetSet.has(o))) {
        assert.equal(
          owners.length,
          1,
          `Gate 16c duplicate <p> in (${loc}) across [${owners.join(', ')}]: ${pClean.slice(0, 110)}`,
        );
      }
    }
    clearOpusWaveRenderCache();
  }
});

test('GuideSalesResolver resolves available partner NYE venues #1 across g-204..g-209 and reinforced existing partner guides, with 100% disjoint media plates', () => {
  const nowMs = Date.parse('2026-12-19T12:00:00Z');
  const allVenues = getVenues();

  const expectedLeadVenues: Array<[string, string[]]> = [
    ['g-204', ['voya', 'justme', 'philipps-milano', 'voya-christmas']],
    ['g-205', ['philipps-milano']],
    ['g-206', ['justme', 'justme-garda', 'justme-orthodox', 'philipps-milano', 'voya']],
    ['g-207', ['justme', 'voya', 'philipps-milano', 'pineta', '55-milano', 'tocqueville-13']],
    ['g-208', ['tocqueville-13', 'philipps-milano', 'repvblic', 'the-club', 'carlsberg-ol']],
    ['g-209', ['55-milano', 'bobino', 'mib-milano', 'bischeri', 'magazzini-generali', 'gate']],
    ['g-19', ['55-milano', 'justme', 'pineta']],
    ['g-20', ['repvblic', 'philipps-milano', 'tocqueville-13']],
    ['g-21', ['tocqueville-13', 'philipps-milano', 'the-club', 'repvblic']],
    ['g-28', ['the-club', 'tocqueville-13', 'philipps-milano']],
    ['g-31', ['mib-milano', 'justme', 'voya']],
    ['g-35', ['magazzini-generali', 'bobino', 'gate']],
    ['g-38', ['bobino', 'bischeri', '55-milano']],
    ['g-166', ['justme', 'voya', 'philipps-milano', 'pineta', 'tocqueville-13', '55-milano']],
    ['g-168', ['tocqueville-13', 'philipps-milano', 'the-club', 'carlsberg-ol']],
  ];

  for (const [gid, expectedIds] of expectedLeadVenues) {
    const guide = mockGuides.find((g) => g.id === gid);
    assert.ok(guide, `Missing guide ${gid}`);
    const titleIt = guide.title.it || guide.title.en;
    const ctx = resolveGuideSalesContext({
      guide,
      locale: 'it',
      relatedVenues: allVenues.slice(0, 6),
      isExclusiveSingleVenue: false,
      isNyeVerticalGuide: true,
      guideUrl: `https://nightlifemilan.com/it/guide/${guide.slugs.it}`,
      title: titleIt,
      nowMs,
    });
    assert.equal(ctx.salesMode, 'direct-sku', `${gid} expected direct-sku salesMode`);
    const resolvedIds = ctx.venues.map((v) => v.venueId);
    for (let i = 0; i < expectedIds.length; i++) {
      assert.equal(
        resolvedIds[i],
        expectedIds[i],
        `${gid} expected venues[${i}] = ${expectedIds[i]}, got ${resolvedIds[i]} (full: ${resolvedIds.join(', ')})`,
      );
    }
  }

  for (const gid of PARTNER_AVAILABLE_20261219_IDS) {
    const guide = mockGuides.find((g) => g.id === gid)!;
    const heroImg = GUIDE_HERO_IMAGES_114[gid];
    const titleIt = guide.title.it || guide.title.en;
    const disp = getEditorialDisplayHeadline(gid, 'it', titleIt);
    assert.ok(disp.length >= 4 && disp.length <= 28, `${gid} display headline length: ${disp}`);
    const bundle = getGuideEditorialBundle(guide, 'it', titleIt, heroImg);
    const others = mockGuides.filter((g) => g.id !== gid).slice(0, 4);
    const resolved = resolveDistinctGuidePageMedia(guide, allVenues, others, bundle, null, 'it');
    const allSrcs = [
      ...bundle.heroSlides.map((p) => p.src),
      ...bundle.stripPlates.map((p) => p.src),
      ...bundle.chapterPlates.map((p) => p.src),
      ...(bundle.faqPlate ? [bundle.faqPlate.src] : []),
      ...resolved.partnerCards.map((p) => p.coverSrc),
      ...resolved.relatedGuideCards.map((p) => p.coverSrc),
    ];
    assert.equal(new Set(allSrcs).size, allSrcs.length, `${gid} duplicate media src: ${JSON.stringify(allSrcs)}`);
  }
});
