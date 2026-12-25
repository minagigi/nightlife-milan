import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { capodannoEventPath } from '../lib/capodanno/routes';
import {
  SOLD_OUT_PRICES_VISIBLE_CAPODANNO,
  WHATSAPP_ONLY_REOPENED_CAPODANNO_SLUGS,
  isSoldOutSinglePassVenue,
} from '../lib/capodanno/soldOutPricesVisibleNye';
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
import { getGuideCardPhoto4x5 } from '../lib/siteCardAssets4x5';
import { getAllFutureAvailableVenueEvents } from '../lib/venueAllFutureEvents';

const REPO_ROOT = path.resolve(__dirname, '..');

const NEW_4_GUIDE_IDS = ['g-190', 'g-191', 'g-192', 'g-193'] as const;
const BATCH_5_GUIDE_IDS = ['g-190', 'g-191', 'g-192', 'g-193', 'g-117'] as const;

const FORBIDDEN_TAKEDOWN_RE =
  /Gattopardo|\bDazi(?:\s+Milano)?\b|Via\s+Piero\s+della\s+Francesca\s+47|Terrazza\s+Duomo\s*21|Terrazza\s*21|Duomo\s*21(?!\d)|\bMA\.RE\b|Teatro\s+Lirico|Giorgio\s+Gaber|\bGaber\b|Teatro\s+Nazionale|Stage\s+Entertainment|Roberto\s+Cavalli|Priv[eéè]\s+Cavalli|\bStripe\b|\bXceed\b|\+\s*20%/i;

const BONIFICO_RE =
  /(?<![\p{L}\p{N}])(?:bonifico|bonifici|virement|überweisung|ueberweisung|transferencia\s+bancaria|bank\s+transfer|wire\s+transfer|iban)(?![\p{L}\p{N}])/iu;

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

test('Catalog reaches 193 guides and g-190..g-193 + g-117 satisfy 35-locale parity, >=2000 words, 6 H2, >=18 H3, 6 FAQs, 4:5 Hero cards, and zero forbidden/bonifico tokens', () => {
  assert.equal(allGuidesIncludingTemporarilyHidden.length, 209);
  assert.equal(mockGuides.length, 209);

  const byId = new Map(mockGuides.map((g) => [g.id, g]));
  for (const id of BATCH_5_GUIDE_IDS) {
    assert.ok(byId.has(id), `Missing guide ${id}`);
  }

  for (const id of NEW_4_GUIDE_IDS) {
    const g = byId.get(id)!;
    assert.equal(g.datePublished, '2026-12-16', `${id} datePublished`);
    assert.equal(g.dateModified, '2026-12-16', `${id} dateModified`);
    const hero = GUIDE_HERO_IMAGES_114[id];
    const inlines = GUIDE_INLINE_IMAGES_114[id];
    assert.ok(hero && inlines && inlines.length === 4, `${id} hero + 4 inlines expected`);
    assert.equal(getGuideCardPhoto4x5(id), hero, `${id} card 4x5 must match editorial Hero`);
    for (const src of [hero, ...inlines]) {
      assert.equal(src.includes('capodanno-2027-posters'), false, `${id} must not use event poster: ${src}`);
      const abs = path.join(REPO_ROOT, 'public', src.replace(/^\//, ''));
      assert.ok(fs.existsSync(abs), `${id} missing image on disk: ${abs}`);
      assert.ok(fs.statSync(abs).size <= 307_200, `${id} image > 300 KB: ${src}`);
    }
  }

  const g117 = byId.get('g-117')!;
  assert.equal(g117.dateModified, '2026-12-16', 'g-117 dateModified must be 2026-12-16');

  const expectedPrimarySlugByNewGuide: Record<(typeof NEW_4_GUIDE_IDS)[number], string> = {
    'g-190': 'capodanno-bischeri-milano',
    'g-191': 'capodanno-blue-note-milano-concerto-gospel-jazz',
    'g-192': 'capodanno-vita-prive-brescia',
    'g-193': 'capodanno-superclub-milano-tortona',
  };

  for (const loc of enabledLocaleCodes) {
    for (const id of BATCH_5_GUIDE_IDS) {
      const g = byId.get(id)!;
      const slug = GUIDE_100_SLUGS_MAP[id]?.[loc];
      assert.ok(slug && /^[a-z0-9-]+$/.test(slug), `${id} (${loc}) invalid slug: ${slug}`);
      assert.equal(resolveExistingGuideId(slug), id, `${id} (${loc}) resolveExistingGuideId mismatch`);
      assert.equal(getGuideBySlug(slug, loc)?.id, id, `${id} (${loc}) getGuideBySlug mismatch`);

      if (id !== 'g-117') {
        assert.equal(
          getGuideCardPhoto4x5(slug),
          GUIDE_HERO_IMAGES_114[id],
          `${id} (${loc}) localized slug card 4x5 must resolve to Hero`,
        );
      }

      const title = g.title[loc];
      const exc = g.excerpt[loc];
      assert.ok(title && title.length >= 18 && title.length <= 68, `${id} (${loc}) title length: ${title?.length}`);
      assert.ok(exc && exc.length >= 65 && exc.length <= 200, `${id} (${loc}) excerpt length: ${exc?.length}`);
      assert.equal(g.sections.length, 6, `${id} (${loc}) sections count`);
      assert.equal((g.faqs ?? []).length, 6, `${id} (${loc}) faqs count`);

      if (loc !== 'en') {
        assert.notEqual(
          g.sections[0].heading[loc],
          g.sections[0].heading.en,
          `${id} (${loc}) H2 English fallback`,
        );
      }

      const disp = getEditorialDisplayHeadline(id, loc, title);
      assert.ok(disp.length >= 4 && disp.length <= 42, `${id} (${loc}) displayHeadline: ${disp}`);

      const fullHtml = g.sections.map((s) => `<h2>${s.heading[loc]}</h2>\n${s.content[loc]}`).join('\n');
      const h3Count = (fullHtml.match(/<h3>/gi) || []).length;
      const tableCount = (fullHtml.match(/<table\b/gi) || []).length;
      assert.ok(h3Count >= 18, `${id} (${loc}) expected >= 18 H3, got ${h3Count}`);
      assert.ok(
        tableCount >= (id === 'g-117' ? 2 : 3),
        `${id} (${loc}) expected >= ${id === 'g-117' ? 2 : 3} tables, got ${tableCount}`,
      );

      if (id in expectedPrimarySlugByNewGuide) {
        const expectedHref = capodannoEventPath(
          expectedPrimarySlugByNewGuide[id as (typeof NEW_4_GUIDE_IDS)[number]],
          loc,
        );
        assert.ok(
          g.sections[0].content[loc]?.includes(`href="${expectedHref}"`),
          `${id} (${loc}) section 1 missing primaryHref ${expectedHref}`,
        );
      }

      const allText = [
        title,
        exc,
        stripHtml(fullHtml),
        ...(g.faqs ?? []).map((f) => `${f.question[loc]} ${f.answer[loc]}`),
      ].join(' ');

      assert.doesNotMatch(allText, FORBIDDEN_TAKEDOWN_RE, `${id} (${loc}) matched forbidden/takedown token`);
      assert.doesNotMatch(allText, BONIFICO_RE, `${id} (${loc}) matched forbidden bank transfer token`);
      assert.ok(!allText.includes('\u2014'), `${id} (${loc}) contains em-dash`);
      assert.ok(!allText.includes('!'), `${id} (${loc}) contains exclamation mark`);
      if (loc === 'ro') {
        assert.ok(!/[\u015f\u015e\u0163\u0162]/.test(allText), `${id} (ro) contains cedilla`);
      }

      const hanN = (allText.match(/[\u4e00-\u9fff]/g) || []).length;
      const words =
        allText.replace(/[\u4e00-\u9fff]+/g, ' ').split(/\s+/).filter(Boolean).length + Math.round(hanN / 1.5);
      assert.ok(words >= 2000, `${id} (${loc}) word count ${words} < 2000`);
    }
    clearOpusWaveRenderCache();
  }
});

test('Gate 16c (<p> >= 320 chars & >= 50 words): zero collisions for g-190..g-193 against all 193 guides and zero >=3 cross-page boilerplate across all 193 guides in 35 locales', () => {
  const newSet = new Set<string>(NEW_4_GUIDE_IDS);

  for (const loc of enabledLocaleCodes) {
    const paragraphOwners = new Map<string, string[]>();

    for (const g of mockGuides) {
      const seenInThisGuide = new Set<string>();
      for (const sec of g.sections || []) {
        const html = sec.content[loc] || '';
        for (const m of html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
          const pClean = stripHtml(m[1]);
          const hanN = (pClean.match(/[\u4e00-\u9fff]/g) || []).length;
          const pWords =
            pClean.replace(/[\u4e00-\u9fff]+/g, ' ').split(/\s+/).filter(Boolean).length + Math.round(hanN / 1.5);
          if (pClean.length >= 320 && pWords >= 50 && !seenInThisGuide.has(pClean)) {
            seenInThisGuide.add(pClean);
            const list = paragraphOwners.get(pClean);
            if (list) {
              list.push(g.id);
            } else {
              paragraphOwners.set(pClean, [g.id]);
            }
          }
        }
      }
    }

    for (const [pClean, owners] of paragraphOwners.entries()) {
      const touchesNew = owners.some((id) => newSet.has(id));
      if (touchesNew) {
        assert.equal(
          owners.length,
          1,
          `Gate 16c collision in (${loc}) involving g-190..g-193 [${owners.join(', ')}]: ${pClean.slice(0, 100)}`,
        );
      }
      if (owners.includes('g-117')) {
        assert.ok(
          owners.length < 3,
          `Gate 16c >=3 boilerplate in (${loc}) involving g-117 [${owners.join(', ')}]: ${pClean.slice(0, 100)}`,
        );
      }
      const modernOwners = owners.filter((id) => {
        const m = /^g-(\d+)$/.exec(id);
        return m ? Number(m[1]) >= 146 : false;
      });
      assert.ok(
        modernOwners.length < 3,
        `Gate 16c modern corpus boilerplate (${modernOwners.length}x in ${loc}) [${modernOwners.join(', ')}]: ${pClean.slice(0, 100)}`,
      );
    }

    clearOpusWaveRenderCache();
  }
});

test('16 December 2026 Sold Out alignment holds in g-117, g-190..g-193 partner matrix, editorial media bundles, and GuideSalesResolver', () => {
  const allVenues = getVenues();
  const byId = new Map(mockGuides.map((g) => [g.id, g]));
  const nowMs = Date.parse('2026-12-16T12:00:00Z');

  for (const loc of enabledLocaleCodes) {
    // 1. g-117 reflects Sold Out QC Terme & promotes Terme di Sirmione (198 EUR)
    const g117 = byId.get('g-117')!;
    const g117Html = g117.sections.map((s) => s.content[loc] || '').join('\n');
    const sirmioneHref = capodannoEventPath('capodanno-terme-di-sirmione-aquaria-lago-di-garda', loc);
    assert.ok(g117Html.includes('198'), `g-117 (${loc}) must feature Sirmione 198 EUR`);
    assert.ok(g117Html.includes(sirmioneHref), `g-117 (${loc}) must link Sirmione NYE route ${sirmioneHref}`);
    assert.match(
      g117Html,
      /SOLD[\s-]*OUT|esaurit|agotad|complet|ausverkauft|esgotad|uitverkocht|распродан|мест\s+нет|tükendi|售罄|售完|نفد|مكتمل|изчерпан|rasprodan|vyprod|udsolgt|välja\s*müüdud|loppuunmyyty|εξαντλ|teltház|elfogyott|díolta|izpārdot|išparduot|mibjugħ|wyprzedan|epuizat|vypredan|razprodan|slutsål|utsolgt|uppselt|розпродан|shitur|распродаден/iu,
      `g-117 (${loc}) must explicitly declare Sold Out status`,
    );

    // 2. Active partner matrix in Section 6 of g-190..g-193 links zero of the WhatsApp-only reopened ex-Sold Out slugs
    assert.deepEqual([...SOLD_OUT_PRICES_VISIBLE_CAPODANNO], ['capodanno-super-g-cervinia']); // 21 dic 2026: cenone Cervinia sold out
    for (const id of NEW_4_GUIDE_IDS) {
      const g = byId.get(id)!;
      // Solo la tabella delle serate prenotabili: il rimando al tema della guida resta.
      const s6Html = (g.sections[5].content[loc] || '').match(/<table[\s\S]*<\/table>/)?.[0] || '';
      for (const soldOutSlug of WHATSAPP_ONLY_REOPENED_CAPODANNO_SLUGS) {
        const soldOutHref = capodannoEventPath(soldOutSlug, loc);
        assert.equal(
          s6Html.includes(`href="${soldOutHref}"`),
          false,
          `${id} (${loc}) section 6 active matrix must not link WhatsApp-only ex-Sold Out event ${soldOutSlug}`,
        );
      }
      for (const openSlug of [
        'capodanno-vita-prive-brescia',
        'capodanno-number-one-brescia',
        'capodanno-philipps-milano',
      ]) {
        const openHref = capodannoEventPath(openSlug, loc);
        assert.ok(
          s6Html.includes(`href="${openHref}"`),
          `${id} (${loc}) section 6 active matrix missing open alternative ${openSlug}`,
        );
      }
    }
    clearOpusWaveRenderCache();
  }

  // 3. Disjoint page media + non-sold-out sales SKUs for g-190..g-193
  for (const id of NEW_4_GUIDE_IDS) {
    const g = byId.get(id)!;
    const hero = GUIDE_HERO_IMAGES_114[id];
    const titleIt = g.title.it || g.title.en;
    const bundle = getGuideEditorialBundle(g, 'it', titleIt, hero);
    const otherGuides = mockGuides.filter((x) => x.id !== id).slice(0, 4);
    const media = resolveDistinctGuidePageMedia(g, allVenues, otherGuides, bundle, null, 'it');

    const pageSrcs: string[] = [
      ...bundle.heroSlides.map((p) => p.src),
      ...bundle.stripPlates.map((p) => p.src),
      ...bundle.chapterPlates.slice(0, 4).map((p) => p.src),
      ...(bundle.faqPlate ? [bundle.faqPlate.src] : []),
      ...media.partnerCards.map((c) => c.coverSrc),
      ...media.relatedGuideCards.map((c) => c.coverSrc),
    ];
    assert.equal(
      new Set(pageSrcs).size,
      pageSrcs.length,
      `${id} has duplicate image src on page: ${JSON.stringify(pageSrcs)}`,
    );

    const sales = resolveGuideSalesContext({
      guide: g,
      locale: 'it',
      relatedVenues: allVenues.slice(0, 6),
      isExclusiveSingleVenue: false,
      isNyeVerticalGuide: true,
      guideUrl: `https://nightlifemilan.com/it/guide/${g.slugs.it}`,
      title: titleIt,
      nowMs,
    });
    assert.equal(sales.salesMode, 'direct-sku', `${id} must resolve to direct-sku salesMode`);
    assert.ok(sales.venues.length >= 3, `${id} expected >= 3 purchasable Single Pass venues`);
    for (const sv of sales.venues) {
      assert.equal(isSoldOutSinglePassVenue(sv.venueId), false, `${id} exposed Sold Out venue ${sv.venueId}`);
    }
  }
});

test('getAllFutureAvailableVenueEvents populates verified priceEur & isSoldOut and explicit timezone offsets for club JSON-LD', () => {
  const nowMs = Date.parse('2026-12-16T12:00:00Z');
  const isoTzRe = /(?:Z|[+-]\d{2}:\d{2})$/;

  let checkedEvents = 0;
  let checkedBgBsNullPrice = 0;

  for (const venue of mockVenues) {
    const futureEvents = getAllFutureAvailableVenueEvents(venue, 'it', nowMs);
    for (const ev of futureEvents) {
      checkedEvents++;
      assert.match(ev.startISO, isoTzRe, `${venue.id} -> ${ev.id} startISO missing timezone offset: ${ev.startISO}`);
      assert.equal(typeof ev.isSoldOut, 'boolean', `${venue.id} -> ${ev.id} isSoldOut must be boolean`);
      assert.ok(
        ev.priceEur === null ||
          (typeof ev.priceEur === 'number' && Number.isFinite(ev.priceEur) && ev.priceEur >= 0 && ev.priceEur < 999_999),
        `${venue.id} -> ${ev.id} invalid priceEur: ${String(ev.priceEur)}`,
      );
      if (ev.id.startsWith('future-bgbs-')) {
        checkedBgBsNullPrice++;
        assert.equal(ev.priceEur, null, `Bergamo/Brescia upon-request night ${ev.id} must have priceEur === null`);
        assert.equal(ev.isSoldOut, false, `Bergamo/Brescia night ${ev.id} must have isSoldOut === false`);
      }
    }
  }

  assert.ok(checkedEvents >= 50, `Expected >= 50 future venue events across mockVenues, got ${checkedEvents}`);
  assert.ok(checkedBgBsNullPrice >= 4, `Expected >= 4 Bergamo/Brescia active nights checked, got ${checkedBgBsNullPrice}`);

  // 25 dic 2026: le serate solo WhatsApp tornano esaurite anche nella scheda del locale
  for (const reopenedVenueId of ['v-radio-rooftop-bar-milano', 'v-terrazza-gallia-milano', 'v-tom']) {
    const v = mockVenues.find((x) => x.id === reopenedVenueId);
    assert.ok(v, `Missing venue ${reopenedVenueId}`);
    const evs = getAllFutureAvailableVenueEvents(v, 'it', nowMs);
    const nyeCard = evs.find((e) => e.id.startsWith('future-nye-'));
    assert.ok(nyeCard, `${reopenedVenueId} expected future-nye-* card`);
    assert.equal(nyeCard.isSoldOut, true, `${reopenedVenueId} NYE card must have isSoldOut === true`);
  }

  // Verify Open NYE venues carry isSoldOut === false and confirmed numeric priceEur > 0
  for (const [openVenueId, expectedMinPrice] of [
    ['v-voya', 300],
    ['v-bischeri', 40],
    ['v-justme', 80],
  ] as const) {
    const v = mockVenues.find((x) => x.id === openVenueId);
    assert.ok(v, `Missing venue ${openVenueId}`);
    const evs = getAllFutureAvailableVenueEvents(v, 'it', nowMs);
    const nyeCard = evs.find((e) => e.id.startsWith('future-nye-'));
    assert.ok(nyeCard, `${openVenueId} expected future-nye-* card`);
    assert.equal(nyeCard.isSoldOut, false, `${openVenueId} NYE card must have isSoldOut === false`);
    assert.equal(nyeCard.priceEur, expectedMinPrice, `${openVenueId} NYE priceEur mismatch`);
  }
});
