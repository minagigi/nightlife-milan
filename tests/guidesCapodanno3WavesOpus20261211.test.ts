import test from 'node:test';
import assert from 'node:assert/strict';
import { mockGuides } from '../lib/data';
import { enabledLocaleCodes } from '../lib/i18n/localeRegistry';
import {
  CAPODANNO_CATEGORY_IDS,
  capodannoCategoryPath,
  resolveCapodannoCategoryIdByLocalizedSlug,
  capodannoCategorySlug,
} from '../lib/capodanno/routes';
import { getCapodannoCategoryPageDef, getCapodannoEventsForMode } from '../lib/capodannoEvents';
import { getCapodannoCategoryCardPoster4x5 } from '../lib/siteCardAssets4x5';
import { localizeInternalHref } from '../lib/i18n/localizedSlugs35';
import { clearOpusWaveRenderCache } from '../lib/guidesOpusWaveCommon20261211';

const NEW_12_IDS = [
  'g-174', 'g-175', 'g-176', 'g-177',
  'g-178', 'g-179', 'g-180', 'g-181',
  'g-182', 'g-183', 'g-184', 'g-185',
] as const;

const TAKEDOWN_RE = /Gattopardo|Dazi\s+Milano|Terrazza\s+Duomo\s*21|MA\.RE|Teatro\s+Lirico|Giorgio\s+Gaber|Teatro\s+Nazionale|Stage\s+Entertainment|Roberto\s+Cavalli|\bStripe\b|\bXceed\b|\+\s*20%/i;
const BONIFICO_RE = /(?<![\p{L}\p{N}])(?:bonifico|bonifici|virement|überweisung|ueberweisung|transferencia\s+bancaria|bank\s+transfer|wire\s+transfer|iban)(?![\p{L}\p{N}])/iu;

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

test('20th Capodanno category capodanno-single-over-40-50-milano is wired across all 35 locales with 4:5 card & >= 15 open events', () => {
  assert.equal(CAPODANNO_CATEGORY_IDS.length, 20);
  assert.ok(CAPODANNO_CATEGORY_IDS.includes('capodanno-single-over-40-50-milano'));
  const events = getCapodannoEventsForMode('capodanno-single-over-40-50-milano');
  assert.ok(events.length >= 15, `Expected >= 15 open adult events, got ${events.length}`);
  const def = getCapodannoCategoryPageDef('capodanno-single-over-40-50-milano');
  assert.equal(def.slug, 'capodanno-single-over-40-50-milano');
  const poster = getCapodannoCategoryCardPoster4x5('capodanno-single-over-40-50-milano');
  assert.equal(poster, '/images/events/cards-4x5/capodanno-categories/capodanno-single-over-40-50-milano.webp');

  for (const loc of enabledLocaleCodes) {
    const slug = capodannoCategorySlug('capodanno-single-over-40-50-milano', loc);
    assert.equal(resolveCapodannoCategoryIdByLocalizedSlug(slug, loc), 'capodanno-single-over-40-50-milano', `Slug resolution failed for ${loc}: ${slug}`);
    const p = capodannoCategoryPath('capodanno-single-over-40-50-milano', loc);
    assert.equal(localizeInternalHref(p, loc), p, `localizeInternalHref mismatch on ${loc}: ${p}`);
  }
});

test('All 12 new guides (g-174..g-185) render 35 native locales with 6 sections, 18 H3s, 3 tables, 6 FAQs, zero bonifico/takedowns, and zero Gate 16c <p> >= 320 collisions', () => {
  assert.equal(mockGuides.length, 209);
  const byId = new Map(mockGuides.map((g) => [g.id, g]));
  for (const id of NEW_12_IDS) {
    assert.ok(byId.has(id), `Missing guide ${id}`);
  }

  for (const loc of enabledLocaleCodes) {
    const seenLongParagraphs = new Map<string, string>();
    for (const id of NEW_12_IDS) {
      const g = byId.get(id)!;
      const title = g.title[loc];
      const exc = g.excerpt[loc];
      assert.ok(title && title.length >= 18 && title.length <= 68, `${id} (${loc}) title length: ${title?.length}`);
      assert.ok(exc && exc.length >= 65 && exc.length <= 200, `${id} (${loc}) excerpt length: ${exc?.length}`);
      assert.equal(g.sections.length, 6, `${id} (${loc}) sections count`);
      assert.equal((g.faqs ?? []).length, 6, `${id} (${loc}) faqs count`);
      if (loc !== 'en') {
        assert.notEqual(g.sections[0].heading[loc], g.sections[0].heading.en, `${id} (${loc}) English H2 fallback`);
      }

      const fullHtml = g.sections.map((s) => `<h2>${s.heading[loc]}</h2>\n${s.content[loc]}`).join('\n');
      const h3Count = (fullHtml.match(/<h3>/g) || []).length;
      const tableCount = (fullHtml.match(/<table\b/g) || []).length;
      assert.equal(h3Count, 18, `${id} (${loc}) expected 18 H3s, got ${h3Count}`);
      assert.ok(tableCount >= 3, `${id} (${loc}) expected >= 3 tables, got ${tableCount}`);

      const allText = [
        title,
        exc,
        stripHtml(fullHtml),
        ...(g.faqs ?? []).map((f) => `${f.question[loc]} ${f.answer[loc]}`),
      ].join(' ');

      assert.doesNotMatch(allText, TAKEDOWN_RE, `${id} (${loc}) matched takedown/forbidden token`);
      assert.doesNotMatch(allText, BONIFICO_RE, `${id} (${loc}) matched forbidden bank transfer token`);
      assert.ok(!allText.includes('\u2014'), `${id} (${loc}) contains em-dash`);
      if (loc === 'ro') {
        assert.ok(!/[\u015f\u015e\u0163\u0162]/.test(allText), `${id} (ro) contains cedilla`);
      }

      const hanN = (allText.match(/[\u4e00-\u9fff]/g) || []).length;
      const words = allText.replace(/[\u4e00-\u9fff]+/g, ' ').split(/\s+/).filter(Boolean).length + Math.round(hanN / 1.5);
      assert.ok(words >= 2000, `${id} (${loc}) guide prose+tables+faqs words too low: ${words} < 2000`);

      for (const m of fullHtml.matchAll(/<p>([\s\S]*?)<\/p>/g)) {
        const pClean = stripHtml(m[1]);
        const pWords = pClean.split(/\s+/).filter(Boolean).length;
        if (pClean.length >= 320 && pWords >= 50) {
          const prev = seenLongParagraphs.get(pClean);
          assert.equal(prev, undefined, `Gate 16c duplicate <p> >= 320 in (${loc}) between ${prev} and ${id}`);
          seenLongParagraphs.set(pClean, id);
        }
      }
    }
    clearOpusWaveRenderCache();
  }
});
