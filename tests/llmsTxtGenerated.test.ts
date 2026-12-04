import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { buildLlmsTxt, type LlmsBuildResult, type LlmsVariant } from '../lib/llms/buildLlmsTxt';
import { LLMS_FORBIDDEN_PATTERNS, LLMS_OUTDATED_PAYMENT_CLAIM, LLMS_WHATSAPP } from '../lib/llms/llmsCurated';
import { mockGuides, mockVenues } from '../lib/data';
import { CAPODANNO_EVENTS } from '../lib/capodannoEvents';
import { capodannoEventPath } from '../lib/capodanno/routes';
import { getLocalizedDir35 } from '../lib/i18n/dirTokens35';
import { getExistingGuideSlug35, getLocalizedVenueSlug35, isConsolidatedNyeMasterGuideId } from '../lib/i18n/localizedSlugs35';
import { isTemporarilyHiddenGuideId } from '../lib/temporarilyHiddenVenues';

const REPO_ROOT = path.resolve(__dirname, '..');
const SITE = 'https://nightlifemilan.com';
const NOW = new Date('2026-12-04T12:00:00+01:00');
const en = (v: unknown): string => (typeof v === 'string' ? v : (v as Record<string, string> | undefined)?.en ?? '');

const built = new Map<LlmsVariant, Promise<LlmsBuildResult>>();
const build = (variant: LlmsVariant) => {
  if (!built.has(variant)) built.set(variant, buildLlmsTxt(variant, NOW));
  return built.get(variant)!;
};

test('llms files are routes generated from site data, not static public files', () => {
  assert.equal(fs.existsSync(path.join(REPO_ROOT, 'public/llms.txt')), false);
  assert.equal(fs.existsSync(path.join(REPO_ROOT, 'public/llms-full.txt')), false);
  assert.ok(fs.existsSync(path.join(REPO_ROOT, 'app/llms.txt/route.ts')));
  assert.ok(fs.existsSync(path.join(REPO_ROOT, 'app/llms-full.txt/route.ts')));
});

for (const variant of ['index', 'full'] as const) {
  test(`${variant}: clean build, no forbidden names, correct payment policy`, async () => {
    const r = await build(variant);
    assert.deepEqual(r.errors, []);
    assert.equal(r.droppedLines, 0);
    for (const re of LLMS_FORBIDDEN_PATTERNS) assert.doesNotMatch(r.text, re);
    assert.doesNotMatch(r.text, LLMS_OUTDATED_PAYMENT_CLAIM);
    assert.match(r.text, /Concierge Service & Transaction Fees \(20%\)/);
    assert.ok(r.text.includes(LLMS_WHATSAPP));
    assert.doesNotMatch(r.text, /From €0\b|&amp;|&gt;/);
  });

  test(`${variant}: partners first in the official order`, async () => {
    const { text } = await build(variant);
    const order = ['just-me-milano', 'pineta-club-milano', 'aria-club-milano', '55-milano', 'voya-rooftop-milan', 'repvblic-milano'];
    const pos = order.map((slug) => text.indexOf(`/clubs/${slug}`));
    pos.forEach((p, i) => assert.ok(p > 0, `missing partner ${order[i]}`));
    assert.deepEqual([...pos].sort((a, b) => a - b), pos);
  });

  test(`${variant}: every venue, every New Year option and every guide is listed`, async () => {
    const { text, counts } = await build(variant);
    for (const v of mockVenues) {
      const url = `${SITE}/${getLocalizedDir35('clubs', 'en')}/${getLocalizedVenueSlug35(v.slugs.en, 'en')}`;
      if (/gattopardo|terrazza/i.test(url)) continue;
      assert.ok(text.includes(url), `missing venue ${url}`);
    }
    for (const c of CAPODANNO_EVENTS) assert.ok(text.includes(`${SITE}${capodannoEventPath(c.slug, 'en')}`), `missing NYE ${c.slug}`);
    assert.equal(counts.capodanno, CAPODANNO_EVENTS.length);
    for (const g of mockGuides) {
      if (isConsolidatedNyeMasterGuideId(g.id) || isTemporarilyHiddenGuideId(g.id)) continue;
      if (LLMS_FORBIDDEN_PATTERNS.some((re) => re.test(en(g.title)))) continue;
      const url = `${SITE}/${getLocalizedDir35('guides', 'en')}/${getExistingGuideSlug35(g.id, 'en') || g.slugs.en}`;
      assert.ok(text.includes(url), `missing guide ${url}`);
    }
    assert.ok(counts.events > 50);
    assert.match(text, /REPVBLIC/);
  });

  test(`${variant}: size limits and no past days`, async () => {
    const { text } = await build(variant);
    const bytes = Buffer.byteLength(text, 'utf8');
    assert.ok(bytes < (variant === 'index' ? 350_000 : 3_000_000), `${variant} too large: ${bytes}`);
    assert.doesNotMatch(text, /^### \w{3}, [1-3] Dec 2026$/m, 'past day heading');
    assert.match(text, /^### Fri, 4 Dec 2026$/m);
  });
}

test('both files list every upcoming dated event and every venue with events', async () => {
  const idx = await build('index');
  const full = await build('full');
  const urls = (t: string) => new Set(t.match(/https:\/\/nightlifemilan\.com\/events\/[^\s)]+/g) || []);
  assert.deepEqual([...urls(idx.text)].sort(), [...urls(full.text)].sort());
  assert.match(idx.text, /^## All upcoming dated events \(\d+\)$/m);
  assert.match(idx.text, /^## Other venues and locations with listed events \(\d+\)$/m);
});

test('every English event page of the site sitemap that is not past is in the files', async () => {
  const { buildEventsSitemapEntriesAsync } = await import('../lib/sitemapBuilder');
  const { text } = await build('full');
  const missing: string[] = [];
  for (const { url } of await buildEventsSitemapEntriesAsync()) {
    const segs = new URL(url).pathname.split('/').filter(Boolean);
    if (segs.length !== 2 || segs[0] !== getLocalizedDir35('events', 'en')) continue;
    if (text.includes(`${SITE}/${segs.join('/')}`)) continue;
    missing.push(segs[1]);
  }
  // Ammesse fuori solo: date passate, Capodanno 31/12 (sezione dedicata) e nomi vietati.
  const dated = /(20\d{2}-\d{2}-\d{2})|(\d{2}-\d{2}-20\d{2})|(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*-\d{1,2}|\d{1,2}-(june|july|august|september|october|november)-20\d{2}|december-31|international-week|open-wine/;
  const unexplained = missing.filter((s) => !dated.test(s));
  assert.equal(unexplained.length, 0, `event pages missing from llms files: ${unexplained.slice(0, 20).join(', ')}`);
});

test('every refresh of the sitemaps also refreshes the llms files', () => {
  const src = fs.readFileSync(path.join(REPO_ROOT, 'lib/googleIndexing.ts'), 'utf8');
  assert.match(src, /'\/llms\.txt', '\/llms-full\.txt'/);
  for (const f of ['app/llms.txt/route.ts', 'app/llms-full.txt/route.ts']) {
    assert.match(fs.readFileSync(path.join(REPO_ROOT, f), 'utf8'), /export const revalidate = 3600/);
  }
});

test('misspelled llm.txt URLs redirect to the real files', () => {
  const cfg = fs.readFileSync(path.join(REPO_ROOT, 'next.config.ts'), 'utf8');
  assert.match(cfg, /source: '\/llm\.txt', destination: '\/llms\.txt', permanent: true/);
  assert.match(cfg, /source: '\/llm-full\.txt', destination: '\/llms-full\.txt', permanent: true/);
});

test('no redirect source can match the real llms paths (Next redirects ignore case)', () => {
  const cfg = fs.readFileSync(path.join(REPO_ROOT, 'next.config.ts'), 'utf8');
  for (const m of cfg.matchAll(/source: '([^']+)'/g)) {
    const src = m[1].toLowerCase();
    assert.ok(src !== '/llms.txt' && src !== '/llms-full.txt', `redirect loop risk on ${m[1]}`);
  }
});
