import assert from 'node:assert/strict';
import test from 'node:test';
import { NextRequest } from 'next/server';
import { getGuideBySlug, mockGuides, mockVenues } from '../lib/data';
import {
  getEditorialDisplayHeadline,
  getGuideCardCover,
  getGuideEditorialBundle,
  resolveDistinctGuidePageMedia,
} from '../lib/guideEditorialMedia';
import { GUIDE_HERO_IMAGES_114, GUIDE_INLINE_IMAGES_114 } from '../lib/guideImagesMap114';
import { getLocalizedDir35 } from '../lib/i18n/dirTokens35';
import { GUIDE_100_SLUGS_MAP } from '../lib/i18n/guideSlugs100Map';
import { enabledLocaleCodes, localePrefix } from '../lib/i18n/locales';
import { getExistingGuideSlug35, getLocalizedVenueSlug35 } from '../lib/i18n/localizedSlugs35';
import { ROOFTOP_DUOMO_VOYA_35 } from '../lib/i18n/rooftopDuomoVoya35';
import { getGuideCardPhoto4x5 } from '../lib/siteCardAssets4x5';
import { buildGuidesTaxonomySitemapEntries } from '../lib/sitemapBuilder';
import {
  TERRAZZA21_LOOKALIKE_SRCS,
  isTemporarilyHiddenGuideSlug,
  scrubTerrazza21GuideText,
} from '../lib/temporarilyHiddenVenues';
import { middleware } from '../middleware';
import { TERRAZZA21_OLD_GUIDE_SLUGS_35 } from './fixtures/terrazza21OldGuideSlugs35';
import { REMOVED_VENUE_TEXT_RE } from '../lib/removedVenues';

const MENTION_RE =
  /terrazza\s*(?:duomo\s*)?21|duomo\s*21(?!\d)|terrazza\s*ma\.?re|\bMA\.RE\b|terrazza-21|terrazza-duomo|duomo-21|braschi|capitaneo/i;
const IMAGE_RE = /terrazza-?(?:duomo-?)?21|terrazza-duomo|terrazza-mare/i;
const VOYA_HREF = '/it/locali/voya';

const humanReq = (path: string, headers: Record<string, string>) =>
  new NextRequest(`https://nightlifemilan.com${path}`, {
    headers: {
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
      ...headers,
    },
  });

const guideText = (id: string, loc: (typeof enabledLocaleCodes)[number]): string => {
  const g = mockGuides.find((x) => x.id === id);
  assert.ok(g, `guide ${id} missing`);
  return [
    g.title[loc],
    g.excerpt[loc],
    ...(g.sections || []).flatMap((s) => [s.heading[loc], s.content[loc]]),
    ...(g.faqs || []).flatMap((f) => [f.question[loc], f.answer[loc]]),
  ].join('\n');
};

test('All 162 guides are public, g-32 included, with zero Terrazza traces in 35 locales', () => {
  assert.equal(mockGuides.length, 162);
  for (const loc of enabledLocaleCodes) {
    for (const g of mockGuides) {
      assert.doesNotMatch(guideText(g.id, loc), MENTION_RE, `${g.id} (${loc})`);
      assert.doesNotMatch(g.slugs[loc] || g.slugs.en, IMAGE_RE, `${g.id} slug (${loc})`);
    }
  }
});

test('g-32 is the "from Piazza Duomo to Voya Rooftop" guide in 35 native locales', () => {
  const slugs = new Set<string>();
  for (const loc of enabledLocaleCodes) {
    const lex = ROOFTOP_DUOMO_VOYA_35[loc];
    const text = guideText('g-32', loc);
    const voya = text.match(/Voya/g)?.length ?? 0;
    const radio = text.match(/Radio Rooftop/g)?.length ?? 0;
    assert.ok(voya >= 12, `g-32 (${loc}) names Voya only ${voya} times`);
    assert.ok(voya > radio * 3, `g-32 (${loc}) must keep Voya in front: ${voya} vs Radio ${radio}`);
    assert.doesNotMatch(text, REMOVED_VENUE_TEXT_RE, `g-32 (${loc})`);
    assert.doesNotMatch(text, /(?:18|21|23|25)\s?\+/, `g-32 (${loc}) age mark`);
    assert.doesNotMatch(text, /[!—]/, `g-32 (${loc}) forbidden punctuation`);
    assert.match(
      text,
      new RegExp(`${localePrefix(loc)}/${getLocalizedDir35('clubs', loc)}/${getLocalizedVenueSlug35('voya-rooftop-milan', loc)}"`),
      `g-32 (${loc}) Voya link`,
    );
    // The template clamps long headlines (Greek drops the last word).
    assert.ok(lex.disp.startsWith(getEditorialDisplayHeadline('g-32', loc, lex.title)), `g-32 (${loc}) headline`);
    const slug = GUIDE_100_SLUGS_MAP['g-32'][loc];
    slugs.add(slug);
    assert.match(slug, /voya/);
    assert.equal(isTemporarilyHiddenGuideSlug(slug), false);
    assert.equal(getGuideBySlug(slug, loc)?.id, 'g-32');
    if (loc !== 'en') assert.notEqual(lex.title, ROOFTOP_DUOMO_VOYA_35.en.title, `g-32 (${loc}) untranslated`);
  }
  assert.ok(slugs.size >= 33);
  assert.ok(buildGuidesTaxonomySitemapEntries().some((e) => e.url.includes(GUIDE_100_SLUGS_MAP['g-32'].it)));
});

test('No guide shows a Terrazza photo, not even under a neutral file name', () => {
  for (const g of mockGuides) {
    const hero = GUIDE_HERO_IMAGES_114[g.id] || g.image || '';
    const bundle = getGuideEditorialBundle(g, 'en', g.title.en, hero);
    const page = resolveDistinctGuidePageMedia(
      g,
      mockVenues,
      mockGuides.filter((x) => x.id !== g.id).slice(0, 6),
      bundle,
      null,
    );
    const srcs = [
      hero,
      g.image || '',
      ...(GUIDE_INLINE_IMAGES_114[g.id] || []),
      getGuideCardPhoto4x5(g.id),
      getGuideCardCover(g.id),
      ...bundle.heroSlides.map((p) => p.src),
      ...bundle.stripPlates.map((p) => p.src),
      ...bundle.chapterPlates.map((p) => p.src),
      bundle.faqPlate?.src || '',
      ...page.partnerCards.map((p) => p.coverSrc),
      ...page.relatedGuideCards.map((p) => p.coverSrc),
    ];
    for (const src of srcs) {
      assert.doesNotMatch(src, IMAGE_RE, `${g.id}: ${src}`);
      assert.equal(TERRAZZA21_LOOKALIKE_SRCS.has(src), false, `${g.id}: look-alike ${src}`);
    }
    const captions = [...bundle.stripPlates, ...bundle.chapterPlates].map((p) => `${p.caption} ${p.district}`).join(' ');
    assert.doesNotMatch(captions, MENTION_RE, `${g.id} caption`);
  }
  assert.match(GUIDE_HERO_IMAGES_114['g-32'], /voya-rooftop-milan/);
});

test('Old guide URLs reach the new guide in one hop for people too', async () => {
  const target = (loc: (typeof enabledLocaleCodes)[number]) =>
    `${localePrefix(loc)}/${getLocalizedDir35('guides', loc)}/${getExistingGuideSlug35('g-32', loc)}`;
  for (const loc of enabledLocaleCodes) {
    const old = `${localePrefix(loc)}/${getLocalizedDir35('guides', loc)}/${TERRAZZA21_OLD_GUIDE_SLUGS_35[loc]}`;
    const cookie = { cookie: `NEXT_LOCALE=${loc}` };
    const res = await middleware(humanReq(old, cookie));
    assert.equal(res.status, 307, old);
    const next = new URL(res.headers.get('location')!).pathname;
    assert.equal(next, target(loc), old);
    const second = await middleware(humanReq(next, cookie));
    assert.equal(second.headers.get('location'), null, `${old} must stop after one hop`);
  }
  const unprefixed = `/guides/${TERRAZZA21_OLD_GUIDE_SLUGS_35.en}`;
  const cases: Array<[Record<string, string>, (typeof enabledLocaleCodes)[number]]> = [
    [{ 'accept-language': 'it-IT,it;q=0.9' }, 'it'],
    [{ 'accept-language': 'de-DE,de;q=0.9' }, 'de'],
    [{ 'accept-language': 'en-GB,en;q=0.9' }, 'en'],
    [{ cookie: 'NEXT_LOCALE=fr', 'accept-language': 'it-IT' }, 'fr'],
    [{ cookie: 'NEXT_LOCALE=xx', 'accept-language': 'it-IT' }, 'en'],
    [{}, 'en'],
  ];
  for (const [headers, loc] of cases) {
    const res = await middleware(humanReq(unprefixed, headers));
    assert.equal(res.status, 307);
    const next = new URL(res.headers.get('location')!).pathname;
    assert.equal(next, target(loc), JSON.stringify(headers));
    const second = await middleware(humanReq(next, headers));
    assert.equal(second.headers.get('location'), null, `second hop for ${JSON.stringify(headers)}`);
  }
  for (const alias of ['g-32', 'duomo-21', 'terrazza-mare', 'terrazza-duomo-21-milan']) {
    const res = await middleware(humanReq(`/it/guide/${alias}`, { cookie: 'NEXT_LOCALE=it' }));
    assert.equal(new URL(res.headers.get('location')!).pathname, target('it'), alias);
  }
});

test('Guide-only safety net keeps sentences and rows whole', () => {
  const s = (x: string) => scrubTerrazza21GuideText(x, VOYA_HREF);
  assert.equal(s('<p>Voya, Terrazza Duomo 21, Ceresio 7</p>'), '<p>Voya, Ceresio 7</p>');
  assert.equal(s('<p>Radio, Terrazza Duomo 21 (300 EUR) e MIB</p>'), '<p>Radio, Voya Rooftop e MIB</p>');
  assert.equal(s('<li>Indirizzo: Terrazza Duomo 21, Piazza del Duomo</li>'), '<li>Indirizzo: Voya Rooftop, Piazza del Duomo</li>');
  assert.equal(
    s('<tr><td>Terrazza Duomo 21</td><td>380 EUR</td></tr><tr><td>Voya</td><td>300 EUR</td></tr>'),
    '<tr><td>Voya</td><td>300 EUR</td></tr>',
  );
  assert.equal(
    s('<a href="/it/locali/terrazza-duomo-21-milano">Terrazza Duomo 21</a>'),
    `<a href="${VOYA_HREF}">Voya Rooftop</a>`,
  );
  assert.equal(s('<p>Terrazza Marechiaro e Duomo 2100</p>'), '<p>Terrazza Marechiaro e Duomo 2100</p>');
});
