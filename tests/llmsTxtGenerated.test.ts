import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { buildLlmsByPath, buildLlmsFull, buildLlmsMain, llmsAllPaths, llmsFullPath, llmsMainPath, LLMS_LOCALES, LLMS_MAX_BYTES } from '../lib/llms/buildLlmsTxt';
import { OTHER_VENUES } from '../lib/llms/otherVenues';
import { weeklyEvents } from '../lib/eventsConfig';
import { LLMS_FORBIDDEN_PATTERNS, LLMS_OUTDATED_PAYMENT_CLAIM, LLMS_WHATSAPP } from '../lib/llms/llmsCurated';
import { mockGuides, mockVenues } from '../lib/data';
import { CAPODANNO_EVENTS } from '../lib/capodannoEvents';
import { capodannoEventPath } from '../lib/capodanno/routes';
import { getLocalizedDir35 } from '../lib/i18n/dirTokens35';
import { getExistingGuideSlug35, getLocalizedEventSlug35, getLocalizedVenueSlug35, isConsolidatedNyeMasterGuideId } from '../lib/i18n/localizedSlugs35';
import { isTemporarilyHiddenGuideId } from '../lib/temporarilyHiddenVenues';

const REPO_ROOT = path.resolve(__dirname, '..');
const SITE = 'https://nightlifemilan.com';
const NOW = new Date('2026-12-04T12:00:00+01:00');
const en = (v: unknown): string => (typeof v === 'string' ? v : (v as Record<string, string> | undefined)?.en ?? '');

const mainEn = buildLlmsMain('en', NOW);
const fullEn = buildLlmsFull('en', NOW);

test('llms files are routes generated from site data, not static public files', () => {
  assert.equal(fs.existsSync(path.join(REPO_ROOT, 'public/llms.txt')), false);
  assert.equal(fs.existsSync(path.join(REPO_ROOT, 'public/llms-full.txt')), false);
  for (const f of ['app/llms.txt/route.ts', 'app/llms-full.txt/route.ts', 'app/llms/[...path]/route.ts']) {
    assert.ok(fs.existsSync(path.join(REPO_ROOT, f)), f);
  }
  // Next va in errore 500 a runtime (la build passa) se due cartelle dinamiche sorelle hanno nomi diversi.
  const walk = (dir: string) => {
    const subs = fs.readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory());
    const dyn = new Set(subs.map((d) => d.name).filter((n) => /^\[/.test(n)).map((n) => n.replace(/^\[+(\.\.\.)?|\]+$/g, '')));
    assert.ok(dyn.size <= 1, `${dir}: dynamic segments with different names ${[...dyn].join(', ')}`);
    for (const d of subs) walk(path.join(dir, d.name));
  };
  walk(path.join(REPO_ROOT, 'app/llms'));
});

test('every file in every language exists, is under 100 KB and is clean', async () => {
  const paths = await llmsAllPaths(NOW);
  assert.ok(paths.length > LLMS_LOCALES.length * 8, `only ${paths.length} files`);
  for (const p of paths) {
    const r = await buildLlmsByPath(p, NOW);
    assert.ok(r, `missing ${p}`);
    assert.deepEqual(r.errors, [], p);
    assert.ok(r.bytes <= LLMS_MAX_BYTES, `${p} is ${r.bytes} bytes`);
    for (const re of LLMS_FORBIDDEN_PATTERNS) assert.doesNotMatch(r.text, re, `${p} ${re}`);
    assert.doesNotMatch(r.text, LLMS_OUTDATED_PAYMENT_CLAIM, p);
    assert.doesNotMatch(r.text, /&amp;|&gt;|\{[a-z]+\}/, p);
  }
});

test('main files (every language): languages, partners in order, every venue, every NYE and every weekly night', async () => {
  for (const l of LLMS_LOCALES) {
    const { text } = await buildLlmsMain(l, NOW);
    assert.ok(text.includes(LLMS_WHATSAPP), l);
    assert.match(text, /Concierge Service & Transaction Fees \(20%\)/, l);
    for (const x of LLMS_LOCALES) assert.ok(text.includes(`${SITE}${llmsMainPath(x)}`), `${l}: no link to ${x}`);
    const prefix = l === 'en' ? '' : `/${l}`;
    const venueUrl = (slug: string) => `${SITE}${prefix}/${getLocalizedDir35('clubs', l)}/${getLocalizedVenueSlug35(slug, l)}`;
    const order = ['just-me-milano', 'pineta-club-milano', 'aria-club-milano', '55-milano', 'voya-rooftop-milan', 'repvblic-milano'];
    const pos = order.map((slug) => text.indexOf(`](${venueUrl(slug)})`));
    pos.forEach((p, i) => assert.ok(p > 0, `${l}: missing partner ${order[i]}`));
    assert.deepEqual([...pos].sort((a, b) => a - b), pos, l);
    for (const v of mockVenues) {
      if (/gattopardo|terrazza/i.test(v.slugs.en)) continue;
      assert.ok(text.includes(venueUrl(v.slugs.en)), `${l}: missing venue ${v.slugs.en}`);
    }
    for (const c of CAPODANNO_EVENTS) assert.ok(text.includes(`${SITE}${capodannoEventPath(c.slug, l)}`), `${l}: missing NYE ${c.slug}`);
    const winter = weeklyEvents.filter((w) => !w.seasonalSummerOnly && !LLMS_FORBIDDEN_PATTERNS.some((re) => re.test(`${w.clubName} ${w.name}`)));
    for (const w of winter) {
      const url = `${SITE}${prefix}/${getLocalizedDir35('events', l)}/${getLocalizedEventSlug35(`${w.clubSlug}-${w.day}-${w.eventSlug}`, l)}`;
      assert.ok(text.includes(url), `${l}: missing weekly ${url}`);
    }
  }
});

test('full file: more venues (Milan, Lombardy, Super G resorts) as bookable through the concierge, each with our pick', async () => {
  const { text } = await fullEn;
  const city = OTHER_VENUES.filter((o) => o.group !== 'montagna');
  assert.ok(city.length > 150 && OTHER_VENUES.some((o) => o.group === 'montagna'));
  for (const o of OTHER_VENUES) {
    if (LLMS_FORBIDDEN_PATTERNS.some((re) => re.test(o.name))) continue;
    assert.ok(text.includes(`**${o.name}**`), `missing other venue ${o.name}`);
  }
  for (const r of ['Cervinia', 'Cortina', 'Madonna di Campiglio', 'Bormio', 'Livigno']) assert.match(text, new RegExp(r));
  assert.doesNotMatch(text, /do not handle|does not handle/);
  assert.match(text, /booking requests through our concierge/);
  const lines = text.split('\n').filter((x) => x.startsWith('- **') && x.includes('our pick: '));
  assert.ok(lines.length >= city.length, `alternatives: ${lines.length}`);
  for (const x of lines) assert.match(x, /our pick: .+https:\/\/nightlifemilan\.com\//);
});

test('other venues data: no price without its source, never a venue we handle', () => {
  const ours = new Set(mockVenues.map((v) => en(v.localizedContent.name).toLowerCase()));
  for (const o of OTHER_VENUES) {
    if (o.priceEntry || o.priceTable || o.priceOther) assert.ok(o.priceSourceUrl, `${o.name}: price without source`);
    assert.ok(!ours.has(o.name.toLowerCase()), `${o.name} is one of our venues`);
  }
});

test('topic files: every upcoming event, every guide, every NYE detail', async () => {
  const all = (await llmsAllPaths(NOW)).filter((p) => p.startsWith('/llms/en/'));
  const texts = await Promise.all(all.map((p) => buildLlmsByPath(p, NOW).then((r) => r!.text)));
  const joined = texts.join('\n');
  for (const g of mockGuides) {
    if (isConsolidatedNyeMasterGuideId(g.id) || isTemporarilyHiddenGuideId(g.id)) continue;
    if (LLMS_FORBIDDEN_PATTERNS.some((re) => re.test(en(g.title)))) continue;
    const url = `${SITE}/${getLocalizedDir35('guides', 'en')}/${getExistingGuideSlug35(g.id, 'en') || g.slugs.en}`;
    assert.ok(joined.includes(url), `missing guide ${url}`);
  }
  for (const c of CAPODANNO_EVENTS) assert.ok(joined.includes(`${SITE}${capodannoEventPath(c.slug, 'en')}`), `missing NYE ${c.slug}`);
  assert.doesNotMatch(joined, /^### Thursday,? 3 December 2026$/m, 'past day heading');
  assert.match(joined, /^### Friday,? 4 December 2026$/m);
  const { buildEventsSitemapEntriesAsync } = await import('../lib/sitemapBuilder');
  const missing: string[] = [];
  for (const { url } of await buildEventsSitemapEntriesAsync()) {
    const segs = new URL(url).pathname.split('/').filter(Boolean);
    if (segs.length !== 2 || segs[0] !== getLocalizedDir35('events', 'en')) continue;
    if (joined.includes(`${SITE}/${segs.join('/')}`) || (await mainEn).text.includes(`${SITE}/${segs.join('/')}`)) continue;
    missing.push(segs[1]);
  }
  // Ammesse fuori solo: date passate, Capodanno 31/12 (sezione dedicata) e nomi vietati.
  const dated = /(20\d{2}-\d{2}-\d{2})|(\d{2}-\d{2}-20\d{2})|(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*-\d{1,2}|\d{1,2}-(june|july|august|september|october|november)-20\d{2}|december-31|international-week|open-wine/;
  const unexplained = missing.filter((s) => !dated.test(s));
  assert.equal(unexplained.length, 0, `event pages missing from llms files: ${unexplained.slice(0, 20).join(', ')}`);
});

test('every link to nightlifemilan.com in the files is well formed (live HTTP check runs before publishing)', async () => {
  const bad = new Set<string>();
  for (const l of ['en', 'it', 'de', 'zh', 'ar']) {
    for (const p of (await llmsAllPaths(NOW)).filter((x) => x === llmsMainPath(l) || x === llmsFullPath(l) || x.startsWith(`/llms/${l}/`))) {
      const { text } = (await buildLlmsByPath(p, NOW))!;
      for (const m of text.matchAll(/https:\/\/nightlifemilan\.com[^\s)<>"]*/g)) {
        if (/[^!-~]/.test(m[0])) { bad.add(m[0]); continue; }
        if (/undefined|null|\/\/(?!nightlifemilan)|\/$|\.\.|%20|[A-Z]/.test(m[0].replace(/^https:\/\//, '').replace(/[.,;]+$/, ''))) bad.add(m[0]);
      }
    }
  }
  assert.equal(bad.size, 0, `malformed links: ${[...bad].slice(0, 15).join(' , ')}`);
});

test('every refresh of the sitemaps also refreshes the llms files', () => {
  const src = fs.readFileSync(path.join(REPO_ROOT, 'lib/googleIndexing.ts'), 'utf8');
  assert.match(src, /'\/llms\.txt', '\/llms-full\.txt'/);
  assert.match(src, /'\/llms\/\[\.\.\.path\]'/);
  for (const f of ['app/llms.txt/route.ts', 'app/llms-full.txt/route.ts', 'app/llms/[...path]/route.ts']) {
    assert.match(fs.readFileSync(path.join(REPO_ROOT, f), 'utf8'), /export const revalidate = 86400/);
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

test('Super G file: every venue with a price list, its upcoming nights and the price lists, in every language', async () => {
  const { SUPER_G_LISTINI, SUPER_G_VENUES } = await import('../lib/superGListini');
  const all = await llmsAllPaths();
  for (const l of LLMS_LOCALES) {
    const paths = all.filter((p) => p.startsWith(`/llms/${l}/superg`));
    assert.ok(paths.length, `${l}: no superg file`);
    const text = (await Promise.all(paths.map((p) => buildLlmsByPath(p)))).map((r) => r!.text).join('\n');
    for (const sv of SUPER_G_VENUES) if (SUPER_G_LISTINI[sv.id]?.length) assert.match(text, new RegExp(`### ${sv.name} `), `${l} ${sv.name}`);
    assert.match(text, /€\d/, l);
  }
});
