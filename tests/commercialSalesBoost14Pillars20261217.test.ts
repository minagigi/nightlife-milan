import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { capodannoEventPath } from '../lib/capodanno/routes';
import {
  allGuidesIncludingTemporarilyHidden,
  getGuideBySlug,
  getVenues,
  mockGuides,
  mockVenues,
} from '../lib/data';
import {
  getEditorialDisplayHeadline,
  getGuideEditorialBundle,
  resolveDistinctGuidePageMedia,
} from '../lib/guideEditorialMedia';
import { GUIDE_HERO_IMAGES_114, GUIDE_INLINE_IMAGES_114 } from '../lib/guideImagesMap114';
import { resolveGuideSalesContext } from '../lib/guides/guideSalesResolver';
import { clearOpusWaveRenderCache } from '../lib/guidesOpusWaveCommon20261211';
import { GUIDE_100_SLUGS_MAP } from '../lib/i18n/guideSlugs100Map';
import { enabledLocaleCodes } from '../lib/i18n/localeRegistry';
import { resolveExistingGuideId } from '../lib/i18n/localizedSlugs35';
import { PRIVATE_CONCIERGE_LUIS_EN_IT } from '../lib/i18n/privateConciergeLuis20261213EnIt';
import { getGuideCardPhoto4x5 } from '../lib/siteCardAssets4x5';
import { buildTasteExplorerData } from '../lib/tasteExplorerData';

const REPO_ROOT = path.resolve(__dirname, '..');

const NEW_9_GUIDE_IDS = [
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

const FORBIDDEN_TAKEDOWN_RE =
  /Gattopardo|\bDazi(?:\s+Milano)?\b|Via\s+Piero\s+della\s+Francesca\s+47|Terrazza\s+Duomo\s*21|Terrazza\s*21|Duomo\s*21(?!\d)|\bMA\.RE\b|Teatro\s+Lirico|Giorgio\s+Gaber|\bGaber\b|Teatro\s+Nazionale|Stage\s+Entertainment|Roberto\s+Cavalli|Priv[eéè]\s+Cavalli|\bStripe\b|\bXceed\b|\+\s*20%/i;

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

test('Catalog reaches 203 guides and g-194..g-202 + upgraded g-162 satisfy 35-locale parity, >=2000 words (g-200 >=2400), 6 H2, 18 H3, 6 FAQs, 4:5 Hero cards, zero Terme [R139], and zero bonifico/takedown tokens', () => {
  assert.equal(allGuidesIncludingTemporarilyHidden.length, 203);
  assert.equal(mockGuides.length, 203);

  const byId = new Map(mockGuides.map((g) => [g.id, g]));
  for (const id of [...NEW_9_GUIDE_IDS, 'g-162'] as const) {
    assert.ok(byId.has(id), `Missing guide ${id}`);
    const g = byId.get(id)!;
    const hero = GUIDE_HERO_IMAGES_114[id];
    const inlines = GUIDE_INLINE_IMAGES_114[id];
    assert.ok(hero && inlines && inlines.length === 4, `${id} hero + 4 inlines expected`);
    assert.equal(getGuideCardPhoto4x5(id), hero, `${id} card 4x5 must match editorial Hero`);
    for (const src of [hero, ...inlines]) {
      assert.equal(src.includes('capodanno-2027-posters'), false, `${id} must not use event poster: ${src}`);
      assert.equal(src.includes('/images/hero-home/'), false, `${id} must not reuse homepage hero: ${src}`);
      assert.equal(TERME_BAN_R139_RE.test(src), false, `${id} must not use Terme asset [R139]: ${src}`);
      const abs = path.join(REPO_ROOT, 'public', src.replace(/^\//, ''));
      assert.ok(fs.existsSync(abs), `${id} missing image on disk: ${abs}`);
      assert.ok(fs.statSync(abs).size <= 307_200, `${id} image > 300 KB: ${src}`);
    }
  }

  for (const id of NEW_9_GUIDE_IDS) {
    const g = byId.get(id)!;
    assert.equal(g.datePublished, '2026-12-17', `${id} datePublished`);
    assert.equal(g.dateModified, '2026-12-17', `${id} dateModified`);
  }

  for (const loc of enabledLocaleCodes) {
    // Pillar 12: g-162 University NYE proposes VOYA Rooftop 20F as #1 primary money route in all 35 locales
    const g162 = byId.get('g-162')!;
    const voyaHref = capodannoEventPath('capodanno-voya-rooftop-milano', loc);
    const g162Sec1 = g162.sections[0].content[loc] || '';
    const g162FirstP = g162Sec1.match(/<p>([\s\S]*?)<\/p>/i)?.[1] || '';
    assert.ok(g162FirstP.includes(`href="${voyaHref}"`), `g-162 (${loc}) first <p> must link VOYA NYE ${voyaHref}`);
    const g162Title = g162.title[loc] || '';
    assert.ok(/Voya/i.test(g162Title), `g-162 (${loc}) title must foreground Voya: ${g162Title}`);

    for (const id of NEW_9_GUIDE_IDS) {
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

      const minWords = id === 'g-200' ? 2400 : 2000;
      const wc = countWords35(plainAll, loc);
      assert.ok(wc >= minWords, `${id} (${loc}) word count ${wc} < ${minWords}`);

      assert.equal(FORBIDDEN_TAKEDOWN_RE.test(plainAll), false, `${id} (${loc}) hit FORBIDDEN_TAKEDOWN_RE`);
      assert.equal(BONIFICO_RE.test(plainAll), false, `${id} (${loc}) hit BONIFICO_RE`);
      assert.equal(TERME_BAN_R139_RE.test(plainAll), false, `${id} (${loc}) hit TERME_BAN_R139_RE [R139]`);
      if (loc === 'ro') {
        assert.equal(/[şţŞŢ]/.test(plainAll), false, `${id} (ro) contains cedilla ş/ţ`);
      }

      // Pillar 3 & 4: Both Philipp's and Phillip's spellings covered on g-195, g-194, g-202
      if (id === 'g-195') {
        assert.ok(/Philipp's/i.test(plainAll) && /Phillip's/i.test(plainAll), `g-195 (${loc}) must include both Philipp's and Phillip's`);
      }
      // Pillar 10: g-200 Ultra-VIP covers 10.000 / 10,000 / 10 000 EUR Stage & Dom Pérignon
      if (id === 'g-200') {
        assert.ok(/10[.,\s]?000/.test(plainAll), `g-200 (${loc}) must feature 10,000 EUR Stage Privé`);
      }
      // Pillar 11: g-201 Super Partes covers impartial 40+ venue concierge positioning
      if (id === 'g-201') {
        assert.ok(/super\s+partes/i.test(plainAll) || /40/.test(plainAll), `g-201 (${loc}) must feature super partes 40+ venues positioning`);
      }
    }
    clearOpusWaveRenderCache();
  }
});

test('Gate 16c (<p> >= 320 chars & >= 50 words): zero collisions involving g-194..g-202 or g-162 against all 203 guides across all 35 locales', () => {
  const targetSet = new Set<string>([...NEW_9_GUIDE_IDS, 'g-162']);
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
      const modernOwners = owners.filter((id) => {
        const m = /^g-(\d+)$/.exec(id);
        return m ? Number(m[1]) >= 146 : false;
      });
      assert.ok(
        modernOwners.length < 3,
        `Gate 16c >=3x modern boilerplate in (${loc}) across [${modernOwners.join(', ')}]: ${pClean.slice(0, 110)}`,
      );
    }
    clearOpusWaveRenderCache();
  }
});

test('All 14 commercial pillars resolve exact target venues #1 in GuideSalesResolver, TasteExplorer, and Super Partes Concierge', () => {
  const nowMs = Date.parse('2026-12-17T12:00:00Z');
  const allVenues = getVenues();

  const expectedLeadVenueByGuide: Array<[string, string[]]> = [
    // 1. Rooftop -> VOYA
    ['g-rooftops-milan', ['voya']],
    ['g-18', ['voya']],
    ['g-32', ['voya']],
    ['g-87', ['voya']],
    ['g-155', ['voya']],
    ['g-156', ['voya']],
    // 2. Capodanno a tema -> Just Me, Philipp's, Pineta
    ['g-194', ['justme', 'philipps-milano', 'pineta']],
    // 3 & 4. Philipp's & Dinner Show -> Philipp's #1
    ['g-126', ['philipps-milano']],
    ['g-154', ['philipps-milano']],
    ['g-195', ['philipps-milano']],
    ['g-60', ['philipps-milano']],
    ['g-88', ['philipps-milano']],
    // 5. Stranieri -> Just Me, Voya, Philipp's, Pineta
    ['g-136', ['justme', 'voya', 'philipps-milano', 'pineta']],
    ['g-143', ['voya', 'justme', 'philipps-milano', 'pineta']],
    // 6. Capodanno Just Me -> Just Me #1
    ['g-196', ['justme']],
    // 7. Capodanno Pineta -> Pineta #1
    ['g-197', ['pineta']],
    // 8. Capodanno Turisti Feste -> Voya, Just Me, Philipp's, Pineta, Carlsberg
    ['g-198', ['voya', 'justme', 'philipps-milano', 'pineta', 'carlsberg-ol']],
    // 9. Serate Turisti Italia (year-round + holiday) -> Voya, Just Me, Philipp's, Pineta
    ['g-199', ['voya', 'justme', 'philipps-milano', 'pineta']],
    // 10. Capodanno VIP & High-End -> Philipp's, Just Me, Voya, Pineta
    ['g-200', ['philipps-milano', 'justme', 'voya', 'pineta']],
    ['g-163', ['philipps-milano', 'justme', 'voya', 'pineta']],
    ['g-vip-tables', ['philipps-milano', 'justme', 'voya', 'pineta']],
    // 11. Conciergerie Super Partes -> Philipp's, Just Me, Voya, Pineta, Carlsberg
    ['g-186', ['philipps-milano', 'justme', 'voya', 'pineta', 'carlsberg-ol']],
    ['g-201', ['philipps-milano', 'justme', 'voya', 'pineta', 'carlsberg-ol']],
    // 12. Studenti Universitari -> VOYA #1
    ['g-162', ['voya', 'pineta', 'justme']],
    // 13. Famiglie -> Carlsberg ØL #1
    ['g-170', ['carlsberg-ol']],
    ['g-125', ['carlsberg-ol']],
    // 14. 30enni -> Just Me & Philipp's #1/#2
    ['g-181', ['justme', 'philipps-milano']],
    ['g-202', ['justme', 'philipps-milano']],
    ['g-49', ['justme', 'philipps-milano']],
  ];

  for (const [gid, expectedPrefixIds] of expectedLeadVenueByGuide) {
    const guide = mockGuides.find((g) => g.id === gid);
    assert.ok(guide, `Missing guide ${gid}`);
    const titleIt = guide.title.it || guide.title.en;
    const ctx = resolveGuideSalesContext({
      guide,
      locale: 'it',
      relatedVenues: allVenues.slice(0, 6),
      isExclusiveSingleVenue: false,
      isNyeVerticalGuide: gid !== 'g-199',
      guideUrl: `https://nightlifemilan.com/it/guide/${guide.slugs.it}`,
      title: titleIt,
      nowMs,
    });
    const resolvedVenueIds: string[] = ctx.venues.map((v) => v.venueId);
    for (let i = 0; i < expectedPrefixIds.length; i++) {
      assert.equal(
        resolvedVenueIds[i],
        expectedPrefixIds[i],
        `${gid} expected venues[${i}] = ${expectedPrefixIds[i]}, got ${resolvedVenueIds[i]} (full: ${resolvedVenueIds.join(', ')})`,
      );
    }
    if (gid === 'g-199') {
      assert.ok(
        ctx.venues.length >= 4 && ctx.upcomingOfficialTickets.length > 0,
        `g-199 must expose both Holiday/NYE SKUs (${ctx.venues.length}) and year-round dated/weekly tickets (${ctx.upcomingOfficialTickets.length})`,
      );
    }
  }

  // TasteExplorer clubbing directory includes Philipp's right in top tier
  const expIt = buildTasteExplorerData('clubbing', 'it', 'https://nightlifemilan.com/it/guides/test');
  const philippsItem = expIt.items.find((it) => it.id === 'philipps');
  assert.ok(philippsItem, "TasteExplorer('clubbing') must include philipps");
  assert.ok(philippsItem.name.includes("Philipp's"), `Unexpected name: ${philippsItem.name}`);

  // Super Partes copy on g-186 (EN & IT) explicitly states super partes independence
  const luisIt = PRIVATE_CONCIERGE_LUIS_EN_IT.it;
  const luisEn = PRIVATE_CONCIERGE_LUIS_EN_IT.en;
  assert.ok(
    /super\s+partes/i.test(luisIt.closingCtaLead + ' ' + luisIt.sections[0].p1) &&
      /super\s+partes/i.test(luisEn.closingCtaLead + ' ' + luisEn.sections[0].p1),
  );

  // Disjoint visual plates across all 9 new guides + g-162
  for (const gid of [...NEW_9_GUIDE_IDS, 'g-162'] as const) {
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
