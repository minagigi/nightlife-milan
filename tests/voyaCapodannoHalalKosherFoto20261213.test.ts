import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { mockGuides, getVenues } from '../lib/data';
import { GUIDE_HERO_IMAGES_114 } from '../lib/guideImagesMap114';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import { getLocalizedText } from '../lib/seo';
import { getCapodannoGalleryOverride } from '../lib/capodanno/locationGalleries';
import { getVoyaNyeContent } from '../lib/capodanno/voya35';
import { getSeoLocalePack } from '../lib/seoEventImages';
import { getGuideEditorialBundle, resolveDistinctGuidePageMedia } from '../lib/guideEditorialMedia';
import { resolveContextualSiloCards } from '../lib/i18n/contextualSilo35';
import { SKU_BY_ID } from '../lib/single-pass/catalog';

const VOYA_IDS = ['g-187', 'g-188', 'g-189'] as const;
const FORBIDDEN_OTHER_VENUES_RE = /\b(?:Just\s*Me|Pineta|55\s*Milano|REPVBLIC|Bobino|MIB\s+Milano|Bischeri|Gate\s+Milano|Philipp['’]s|Carlsberg|StoPesce|Magazzini\s+Generali|Tocqueville|Hollywood|The\s+Club|Armani|Ceresio\s*7|Radio\s+Rooftop|Autodromo|Dolce\s+Luna|Cascina\s+Corten|Sheraton|Barchetta|Terminus|Aprica|Sirmione|Gattopardo|Dazi|Terrazza\s+Duomo|Terrazza\s*21)\b/i;
const FORBIDDEN_TOKENS_RE = /open\s+wine|xceed|\bstripe\b|\bbank\s+transfer\b|\bbonifico\b|\biban\b|#sp-notes|tel:|\+\s*20%/i;

test('Voya Capodanno 2027 gallery is unhidden with 4 real NYE 4:5 photos across all 35 locales', () => {
  const ov = getCapodannoGalleryOverride('capodanno-voya-rooftop-milano');
  assert.equal(ov.hideGallery, undefined);
  assert.deepEqual(ov.customAssetKeys, [
    'voya-rooftop-nye-2027-01',
    'voya-rooftop-nye-2027-02',
    'voya-rooftop-nye-2027-03',
    'voya-rooftop-nye-2027-04',
  ]);
  for (const loc of ALL_35_LOCALES) {
    const pack = getSeoLocalePack(loc);
    assert.ok(pack && pack.shots.length === 4, `Expected 4 gallery shots in ${loc}`);
    const voya = getVoyaNyeContent(loc);
    assert.ok(voya.tiers[0].details.includes('10'), `Expected 10+ years Chef note in voya35 (${loc})`);
  }
});

test('Voya NYE checkout tiers have requiresDietary: true enabled', () => {
  const gala = SKU_BY_ID.get('voya-nye-gala-dinner');
  const kids = SKU_BY_ID.get('voya-nye-kids-u11-100');
  assert.ok(gala && gala.requiresDietary === true, 'voya-nye-gala-dinner must enable requiresDietary');
  assert.ok(kids && kids.requiresDietary === true, 'voya-nye-kids-u11-100 must enable requiresDietary');
});

test('All 3 Voya dietary guides (g-187, g-188, g-189) are 100% Voya-only across all 35 locales with zero rival clubs or forbidden tokens', () => {
  const allVenues = getVenues();
  const voyaVenue = allVenues.find((v) => v.id === 'v-voya');
  assert.ok(voyaVenue, 'v-voya must exist');

  for (const gid of VOYA_IDS) {
    const g = mockGuides.find((x) => x.id === gid);
    assert.ok(g, `Missing guide ${gid}`);
    const otherVoyaGuides = mockGuides.filter((x) => ['g-187', 'g-188', 'g-189', 'g-156', 'g-18'].includes(x.id) && x.id !== gid).slice(0, 4);

    for (const loc of ALL_35_LOCALES) {
      const title = getLocalizedText(g.title, loc);
      const exc = getLocalizedText(g.excerpt, loc);
      assert.ok(title.length >= 20 && title.length <= 52, `${gid} (${loc}) title length=${title.length}: ${title}`);
      assert.match(title, /voya/i);
      assert.match(title, /2027/);
      assert.ok(exc.length >= 80 && exc.length <= 155, `${gid} (${loc}) exc length=${exc.length}`);

      const secTexts = g.sections.map((s) => `${getLocalizedText(s.heading, loc)} ${getLocalizedText(s.content, loc)}`).join(' ');
      const faqTexts = (g.faqs || []).map((f) => `${getLocalizedText(f.question, loc)} ${getLocalizedText(f.answer, loc)}`).join(' ');
      const fullBlob = `${title} ${exc} ${secTexts} ${faqTexts}`;

      assert.doesNotMatch(fullBlob, FORBIDDEN_OTHER_VENUES_RE, `${gid} (${loc}) leaked another venue`);
      assert.doesNotMatch(fullBlob, FORBIDDEN_TOKENS_RE, `${gid} (${loc}) matched forbidden token`);
      assert.ok(!fullBlob.includes('—') && !fullBlob.includes('!'), `${gid} (${loc}) contains — or !`);

      // Media bundle & #partner-clubs & #silo-correlati must be 100% Voya-only
      const bundle = getGuideEditorialBundle(g, loc, title, g.image || '/images/guides-editorial/voya-rooftop-20f.webp');
      for (const p of [...bundle.stripPlates, ...bundle.chapterPlates, ...(bundle.faqPlate ? [bundle.faqPlate] : [])]) {
        assert.match(p.src, /voya/i, `${gid} (${loc}) plate leaked non-Voya photo: ${p.src}`);
      }
      const resolved = resolveDistinctGuidePageMedia(g, [voyaVenue], otherVoyaGuides, bundle, null, loc);
      assert.ok(resolved.partnerCards.every((c) => c.venue.id === 'v-voya'), `${gid} (${loc}) partnerCards leaked non-Voya`);
      assert.ok(resolved.relatedGuideCards.every((c) => /voya/i.test(c.coverSrc)), `${gid} (${loc}) relatedGuideCards leaked non-Voya cover`);

      const slugLoc = g.slugs[loc];
      const silo = resolveContextualSiloCards(loc, `/guides/${slugLoc}`, `/${loc === 'en' ? '' : loc + '/'}guides/${slugLoc}`.replace(/^\/\//, '/'));
      assert.ok(
        silo.cards.every((c) => !FORBIDDEN_OTHER_VENUES_RE.test(c.title) && !FORBIDDEN_OTHER_VENUES_RE.test(c.href)),
        `${gid} (${loc}) #silo-correlati leaked non-Voya card: ${JSON.stringify(silo.cards.map((c) => c.href))}`,
      );
      assert.ok(
        silo.cards.some((c) => /voya/i.test(c.href)),
        `${gid} (${loc}) #silo-correlati must include Voya Rooftop: ${JSON.stringify(silo.cards.map((c) => c.href))}`,
      );
    }
  }
});

test('All 15 Voya v2 clean Flow WebPs + Partner Club card exist <= 300 KB and render 15 unique images on g-187, g-188, g-189', () => {
  const pubDir = path.resolve(__dirname, '..', 'public');
  const required16 = [
    '/images/seo-events/master/voya-rooftop-nye-2027-01.webp',
    '/images/seo-events/master/voya-rooftop-nye-2027-02.webp',
    '/images/seo-events/master/voya-rooftop-nye-2027-03.webp',
    '/images/seo-events/master/voya-rooftop-nye-2027-04.webp',
    '/images/seo-events/master/voya-rooftop-nye-2027-05.webp',
    '/images/seo-events/master/voya-rooftop-nye-2027-06.webp',
    '/images/seo-events/master/voya-rooftop-nye-2027-07.webp',
    '/images/seo-events/master/voya-rooftop-nye-2027-08.webp',
    '/images/seo-events/master/voya-rooftop-nye-2027-09.webp',
    '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-04.webp',
    '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-05.webp',
    '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-06.webp',
    '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-07.webp',
    '/images/guides-editorial/voya-rooftop-20f.webp',
    '/images/seo-events/master/voya-rooftop-milan-cucina-01.webp',
    '/images/events/cards-4x5/partner-clubs/voya-rooftop-milan.webp',
  ];
  for (const rel of required16) {
    const fp = path.join(pubDir, rel.replace(/^\//, ''));
    assert.ok(fs.existsSync(fp), `Missing Voya v2 image on disk: ${fp}`);
    const sz = fs.statSync(fp).size;
    assert.ok(sz > 20_000 && sz <= 300_000, `${rel} out of byte bounds: ${sz}`);
  }

  const voyaVenue = getVenues().find((v) => v.id === 'v-voya')!;
  for (const gid of VOYA_IDS) {
    const g = mockGuides.find((x) => x.id === gid)!;
    const otherVoyaGuides = mockGuides.filter((x) => ['g-187', 'g-188', 'g-189', 'g-156', 'g-18'].includes(x.id) && x.id !== gid).slice(0, 4);
    const hero = GUIDE_HERO_IMAGES_114[gid] || g.image!;
    const bundle = getGuideEditorialBundle(g, 'it', getLocalizedText(g.title, 'it'), hero);
    const resolved = resolveDistinctGuidePageMedia(g, [voyaVenue], otherVoyaGuides, bundle, null, 'it');
    const all15 = [
      ...bundle.heroSlides.map((p) => p.src),
      ...bundle.stripPlates.map((p) => p.src),
      ...bundle.chapterPlates.map((p) => p.src),
      ...(bundle.faqPlate ? [bundle.faqPlate.src] : []),
      ...resolved.partnerCards.map((c) => c.coverSrc),
      ...resolved.relatedGuideCards.map((c) => c.coverSrc),
    ];
    assert.equal(all15.length, 15, `${gid} expected 15 media slots, got ${all15.length}`);
    assert.equal(new Set(all15).size, 15, `${gid} has duplicate src in 15 slots: ${JSON.stringify(all15)}`);
  }
});
