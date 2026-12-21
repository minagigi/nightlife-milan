import { FOTO_MASTER_BOCCIATE } from '../lib/capodanno/fotoBocciate';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import {
  CAPODANNO_EVENTS,
  CLOSED_CAPODANNO_SLUGS,
  PARTNER_CAPODANNO_SLUGS,
  SOLDOUT_CAPODANNO_SLUGS,
  allCapodannoEventsIncludingTemporarilyHidden,
  getCapodannoEventBySlug,
  getCapodannoEventsForMode,
  isPartnerCapodannoSlug,
} from '../lib/capodannoEvents';
import {
  getWhatsAppReopenedPartnerAlternativeSlugs,
  isWhatsAppOnlyReopenedNye,
} from '../lib/capodanno/soldOutPricesVisibleNye';
import { getTemporarilyHiddenCapodannoSlugs, isTemporarilyHiddenCapodannoSlug, isTemporarilyHiddenSinglePassVenueId } from '../lib/temporarilyHiddenVenues';
import { getCapodannoLocalizedEventContent, getCapodannoUiCopy } from '../lib/capodanno/i18n';
import { getCapodannoFilterOptions35 } from '../lib/capodanno/capodannoUi35';
import { getT031OverrideContent } from '../lib/capodanno/t031Venues35';
import { getWhatsappVenueNyeContent } from '../lib/capodanno/whatsappVenues35';
import { SINGLE_PASS_COPY_35, localizeSinglePassSku } from '../lib/single-pass/i18n35';
import { selectMasterAssetKeys, getCapodannoOfficialPosterSrc, getSeoLocalePack, buildSeoEventImagePack } from '../lib/seoEventImages';
import {
  SINGLE_PASS_SKUS,
  VENUE_BY_ID,
  getSkuFeeRate,
  getSkusForVenue,
  getVenueIdByEventSlug,
  isPartnerVenueId,
} from '../lib/single-pass/catalog';

const REPO_ROOT = path.resolve(__dirname, '..');

test('T-031, T-032 & WA Audit: Every Capodanno venue has explicit partner boolean; partners = 0% direct, non-partners = 20% at checkout', () => {
  assert.equal(
    CAPODANNO_EVENTS.length,
    allCapodannoEventsIncludingTemporarilyHidden.length - getTemporarilyHiddenCapodannoSlugs().size,
    `Expected ${allCapodannoEventsIncludingTemporarilyHidden.length - getTemporarilyHiddenCapodannoSlugs().size} events, got ${CAPODANNO_EVENTS.length}`,
  );
  const expectedPartners = [
    'capodanno-pineta-milano',
    'capodanno-justme-milano-torre-branca',
    'capodanno-justme-garda-lake',
    'capodanno-aria-club-milano',
    'capodanno-55-milano',
    'capodanno-repvblic-milano',
    'capodanno-il-gattopardo-milano',
    'capodanno-bischeri-milano',
    'capodanno-gate-milano',
    'capodanno-tom-the-ordinary-market-milano',
  ];
  for (const slug of expectedPartners) {
    if (isTemporarilyHiddenCapodannoSlug(slug)) {
      assert.equal(getCapodannoEventBySlug(slug), undefined);
      const rawEv = allCapodannoEventsIncludingTemporarilyHidden.find((e) => e.slug === slug);
      assert.ok(rawEv, `Missing raw partner event ${slug}`);
      assert.equal(rawEv.partner, true);
      assert.equal(isPartnerCapodannoSlug(slug), true);
      continue;
    }
    const ev = getCapodannoEventBySlug(slug);
    assert.ok(ev, `Missing partner event ${slug}`);
    assert.equal(ev.partner, true, `Expected partner=true on ${slug}`);
    assert.equal(isPartnerCapodannoSlug(slug), true);
  }
  assert.equal(PARTNER_CAPODANNO_SLUGS.size, expectedPartners.length);

  for (const ev of CAPODANNO_EVENTS) {
    assert.equal(typeof ev.partner, 'boolean', `Missing boolean partner on ${ev.slug}`);
    if (!PARTNER_CAPODANNO_SLUGS.has(ev.slug)) {
      assert.equal(ev.partner, false, `Unexpected partner=true on ${ev.slug}`);
    }
  }

  // Non-partner verified venues must have partner=false and 20% checkout fee
  const nonPartnerVenues = [
    'terrazza-duomo-21',
    'bobino',
    'stk-milan',
    'radio-rooftop',
    'barchetta-como',
    'terminus-como',
    'alcatraz',
    'blue-note',
    'mib-milano',
    'the-club',
    'the-dome',
    'terrazza-gallia',
    'the-beach',
    'zelig-cabaret',
    'voya',
  ] as const;
  for (const vid of nonPartnerVenues) {
    assert.equal(isPartnerVenueId(vid), false, `Expected partner=false for ${vid}`);
    if (isTemporarilyHiddenSinglePassVenueId(vid)) {
      assert.deepEqual(getSkusForVenue(vid), []);
      const rawSkus = SINGLE_PASS_SKUS.filter((s) => s.venueId === vid);
      assert.ok(rawSkus.length >= 1, `Expected preserved raw SKUs for ${vid}`);
      for (const sku of rawSkus) {
        assert.equal(getSkuFeeRate(sku, 'venue'), 0.2, `Expected 20% checkout fee on ${sku.id}`);
      }
      continue;
    }
    const skus = getSkusForVenue(vid);
    assert.ok(skus.length >= 1, `Expected SKUs for ${vid}`);
    for (const sku of skus) {
      assert.equal(getSkuFeeRate(sku, 'venue'), 0.2, `Expected 20% checkout fee on ${sku.id}`);
    }
    // Verify unique localized SKU titles across all 35 locales for the 3 newly added non-partner venues
    if (vid === 'terrazza-gallia' || vid === 'the-beach' || vid === 'zelig-cabaret') {
      for (const loc of ALL_35_LOCALES) {
        const pack = SINGLE_PASS_COPY_35[loc];
        const skuTitles: string[] = skus.map((s) => localizeSinglePassSku(s, loc, pack, VENUE_BY_ID[vid].name).title);
        assert.equal(
          new Set(skuTitles).size,
          skuTitles.length,
          `Duplicate localized SKU title for ${vid} in ${loc}: ${JSON.stringify(skuTitles)}`,
        );
      }
    }
  }

  // Partner venues also apply +20% Concierge & Transaction Fees at internal checkout (29 Nov 2026 rule; 0% only via Xceed or bank transfer)
  for (const vid of ['gate', 'pineta', 'repvblic', 'justme', 'bischeri', 'justme-garda', '55-milano', 'tom-milano', 'carlsberg-ol', 'il-gattopardo'] as const) {
    assert.equal(isPartnerVenueId(vid), true, `Expected partner=true for ${vid}`);
    const directSkus = SINGLE_PASS_SKUS.filter((s) => s.venueId === vid);
    assert.ok(directSkus.length >= 1, `Expected direct SKUs for partner ${vid}`);
    for (const sku of directSkus) {
      assert.equal(getSkuFeeRate(sku, 'venue'), 0.2, `Expected +20% direct checkout fee on partner ${sku.id}`);
      assert.equal(getSkuFeeRate(sku, 'single-pass'), 0.2, `Expected +20% Single Pass fee on ${sku.id}`);
    }
    if (vid === 'carlsberg-ol') {
      assert.deepEqual(
        directSkus.map((s) => [s.id, s.basePriceCents]),
        [
          ['carlsberg-ol-family-gala-75', 7500],
          ['carlsberg-ol-kids-u12-40', 4000],
        ],
      );
      for (const loc of ALL_35_LOCALES) {
        const pack = SINGLE_PASS_COPY_35[loc];
        const skuTitles: string[] = directSkus.map((s) => localizeSinglePassSku(s, loc, pack, VENUE_BY_ID[vid].name).title);
        assert.equal(new Set(skuTitles).size, 2, `Duplicate Carlsberg SKU title in ${loc}`);
        assert.equal(skuTitles.some((t) => /\bJunior\b/.test(t)), false, `English fallback Junior in ${loc}: ${JSON.stringify(skuTitles)}`);
      }
    }
  }
});

test('T-031: 4 new venues (STK, Barchetta, Terminus, Palace Sold Out) + Radio Rooftop + 8 closed venues pass 35-locale hygiene & assets', () => {
  const newOpenSlugs = [
    'capodanno-stk-milan',
    'capodanno-hotel-barchetta-excelsior-como',
    'capodanno-albergo-terminus-como',
    'capodanno-terrazza-gallia-excelsior-milano',
    'capodanno-the-beach-milano',
    'capodanno-zelig-cabaret-milano',
  ];
  const allNewSlugs = [...newOpenSlugs, 'capodanno-palace-hotel-como'];

  for (const slug of allNewSlugs) {
    const ev = getCapodannoEventBySlug(slug);
    assert.ok(ev, `Missing new event ${slug}`);
    assert.equal(ev.partner, false);
    const posterSrc = getCapodannoOfficialPosterSrc(slug);
    assert.ok(
      fs.existsSync(path.join(REPO_ROOT, 'public', posterSrc.replace(/^\//, ''))),
      `Missing poster on disk for ${slug}: ${posterSrc}`,
    );
    const masterKeys = selectMasterAssetKeys(slug, ev.venueName);
    assert.equal(masterKeys.length, 4, `Expected 4 master photos for ${slug}`);
    for (const k of masterKeys) {
      if (FOTO_MASTER_BOCCIATE.has(k)) continue; // bocciata dal revisore
      assert.ok(
        fs.existsSync(path.join(REPO_ROOT, 'public', 'images', 'seo-events', 'master', `${k}.webp`)),
        `Missing SEO master photo ${k}.webp for ${slug}`,
      );
    }
  }

  for (const slug of newOpenSlugs) {
    assert.ok(getVenueIdByEventSlug(slug), `New open event must have checkout venue mapping: ${slug}`);
  }

  // 21 dic 2026: Palace Hotel Como, Tram ATMosfera e Masada sono riaperti online solo-WhatsApp (zero carrello, alternative PR)
  const palace = getCapodannoEventBySlug('capodanno-palace-hotel-como')!;
  assert.equal(Boolean(palace.soldOutForNye), false);
  assert.equal(SOLDOUT_CAPODANNO_SLUGS.size, 0);
  assert.equal(getVenueIdByEventSlug('capodanno-palace-hotel-como'), null);
  const openHub = getCapodannoEventsForMode('capodanno-2027');
  assert.equal(openHub.some((e) => e.slug === 'capodanno-palace-hotel-como'), true);
  const palaceIt = getCapodannoLocalizedEventContent(palace, 'it');
  assert.equal(Boolean(palaceIt.soldOutForNye), false);
  assert.equal(isWhatsAppOnlyReopenedNye('capodanno-palace-hotel-como'), true);
  assert.deepEqual(getWhatsAppReopenedPartnerAlternativeSlugs('capodanno-palace-hotel-como'), [
    'capodanno-justme-garda-lake',
    'capodanno-voya-rooftop-milano',
    'capodanno-monza-brianza-noir-club-parco-di-monza',
  ]);

  // Locali chiusi il 31/12: tutti ritirati con 308 (6 dic 2026, anche Battello Navigli e Circus/Art Club);
  // Palace Hotel Como, Tram ATMosfera e Masada sono riaperti online solo-WhatsApp senza prezzi inventati (priceFromEur=0) e senza checkout.
  const expectedSoldOutFromClosed: string[] = [];
  const retiredClosed = ['capodanno-battello-navigli-darsena-milano', 'capodanno-brescia-art-club-desenzano-circus-beatclub'];
  for (const slug of retiredClosed) {
    assert.equal(getCapodannoEventBySlug(slug), undefined, `${slug} ritirato`);
    assert.ok(getT031OverrideContent(slug, 'it'), `${slug}: la nota «chiuso» resta per la scheda`);
  }
  assert.equal(CLOSED_CAPODANNO_SLUGS.size, 0);
  const reopenedWhatsappNoSku = [
    'capodanno-palace-hotel-como',
    'capodanno-tram-storico-milano-atmosfera',
    'capodanno-masada-circolo-amelia-milano',
  ];
  const castlesCombo = getCapodannoEventBySlug('capodanno-in-castello-tolcinasco-malpaga-chignolo-po');
  assert.ok(castlesCombo);
  assert.equal(castlesCombo.priceFromEur, 0);
  assert.match(castlesCombo.priceSummaryIt, /Malpaga chiuso il 31\/12/i);
  for (const slug of reopenedWhatsappNoSku) {
    const ev = getCapodannoEventBySlug(slug)!;
    assert.ok(ev, `Missing event ${slug}`);
    assert.equal(Boolean(ev.closedForNye), false, `closedForNye on ${slug}`);
    assert.equal(Boolean(ev.soldOutForNye), false, `soldOutForNye on ${slug}`);
    assert.equal(ev.priceFromEur, 0, `Expected priceFromEur=0 on ${slug}`);
    assert.equal(openHub.some((e) => e.slug === slug), true, `Reopened ${slug} must appear in capodanno-2027 hub`);
    assert.equal(getVenueIdByEventSlug(slug), null, `Reopened WhatsApp-only ${slug} must have no checkout venueId`);
  }

  // Verify 35-locale hygiene on all T-031, T-032 & Giro Totale overrides (zero !, zero em-dash, zero Stripe, zero +20%/fee inclusa)
  const overrideSlugs = [
    'capodanno-stk-milan',
    'capodanno-radio-rooftop-milano',
    'capodanno-jazz-cafe-milano',
    'capodanno-hotel-barchetta-excelsior-como',
    'capodanno-albergo-terminus-como',
    'capodanno-armani-prive-milano',
    'capodanno-teatro-manzoni-milano',
    'capodanno-terrazza-gallia-excelsior-milano',
    'capodanno-the-beach-milano',
    'capodanno-zelig-cabaret-milano',
    ...expectedSoldOutFromClosed,
  ];
  const forbiddenRe = /\bstripe\b|\+20%|fee inclusa|commissione|commission/i;
  for (const loc of ALL_35_LOCALES) {
    for (const slug of overrideSlugs) {
      const content = getT031OverrideContent(slug, loc);
      assert.ok(content, `Missing T-031/T-032 override for ${slug} in ${loc}`);
      const json = JSON.stringify(content);
      assert.equal(json.includes('!'), false, `Exclamation in ${slug} (${loc})`);
      assert.equal(json.includes('\u2014'), false, `Em-dash in ${slug} (${loc})`);
      assert.equal(forbiddenRe.test(json), false, `Forbidden token in ${slug} (${loc})`);
    }
    for (const reopenedSlug of ['capodanno-palace-hotel-como', 'capodanno-tram-storico-milano-atmosfera']) {
      const ev = getCapodannoEventBySlug(reopenedSlug)!;
      const content = getCapodannoLocalizedEventContent(ev, loc);
      const json = JSON.stringify(content);
      assert.equal(json.includes('!'), false, `Exclamation in ${reopenedSlug} (${loc})`);
      assert.equal(json.includes('\u2014'), false, `Em-dash in ${reopenedSlug} (${loc})`);
      assert.equal(forbiddenRe.test(json), false, `Forbidden token in ${reopenedSlug} (${loc})`);
    }
  }
});

test('T-032 & Email Reconcile: active venues, Jazz Cafe Orient Express 170€/40€, Legend/Nidaba Sold Out, CIQ TBA & Stage Entertainment removed', () => {
  // Unique SKU IDs across Single Pass catalog
  const skuIds = SINGLE_PASS_SKUS.map((s) => s.id);
  assert.equal(new Set(skuIds).size, skuIds.length, 'Duplicate SKU ID detected in SINGLE_PASS_SKUS');

  // Removed Stage Entertainment theatres must be completely absent
  for (const removedSlug of [
    'capodanno-teatro-lirico-giorgio-gaber-milano',
    'capodanno-teatro-nazionale-milano',
  ]) {
    assert.equal(getCapodannoEventBySlug(removedSlug), undefined, `Removed venue ${removedSlug} still exists`);
    assert.equal(getVenueIdByEventSlug(removedSlug), null, `Removed venue ${removedSlug} still maps to checkout`);
  }

  // Active event pages + clean posters + 4 real gallery masters each
  const activeCheckSlugs = [
    'capodanno-teatro-manzoni-milano',
    'capodanno-jazz-cafe-milano',
    'capodanno-ciq-milano-corvetto',
  ];
  for (const slug of activeCheckSlugs) {
    const ev = getCapodannoEventBySlug(slug);
    assert.ok(ev, `Missing Capodanno event ${slug}`);
    const posterPath = path.join(REPO_ROOT, 'public', getCapodannoOfficialPosterSrc(slug).replace(/^\/+/, ''));
    assert.ok(fs.existsSync(posterPath), `Missing poster ${posterPath}`);
    assert.ok(fs.statSync(posterPath).size <= 300 * 1024, `Poster too large (>300KB): ${posterPath}`);
    const masterKeys = selectMasterAssetKeys(slug, ev.venueName, ev.category);
    for (const key of masterKeys) {
      if (FOTO_MASTER_BOCCIATE.has(key)) continue; // bocciata dal revisore
      const mp = path.join(REPO_ROOT, 'public/images/seo-events/master', `${key}.webp`);
      assert.ok(fs.existsSync(mp), `Missing master image ${key}.webp for ${slug}`);
    }
  }

  // Updated galleries for Radio Rooftop, ATMosfera & Armani/Privé
  for (const slug of [
    'capodanno-radio-rooftop-milano',
    'capodanno-tram-storico-milano-atmosfera',
    'capodanno-armani-prive-milano',
  ]) {
    const ev = getCapodannoEventBySlug(slug)!;
    for (const key of selectMasterAssetKeys(slug, ev.venueName, ev.category)) {
      if (FOTO_MASTER_BOCCIATE.has(key)) continue; // bocciata dal revisore
      const mp = path.join(REPO_ROOT, 'public/images/seo-events/master', `${key}.webp`);
      assert.ok(fs.existsSync(mp), `Missing refreshed master ${key}.webp for ${slug}`);
    }
  }

  // All 5 bonified PDF menu plates exist on disk
  for (const mFile of [
    'menu-stk-milan-nye-2027.webp',
    'menu-radio-rooftop-nye-2027.webp',
    'menu-barchetta-como-nye-2027.webp',
    'menu-terminus-como-nye-2027.webp',
    'menu-jazz-cafe-milano-nye-2027.webp',
  ]) {
    assert.ok(fs.existsSync(path.join(REPO_ROOT, 'public/images/events/t031-menus', mFile)), `Missing menu plate ${mFile}`);
  }

  // Confirmed non-partner checkouts (0.20 fee) with exact confirmed base prices
  assert.equal(getVenueIdByEventSlug('capodanno-teatro-manzoni-milano'), 'teatro-manzoni');
  assert.equal(isPartnerVenueId('teatro-manzoni'), false);
  const manzoniSkus = getSkusForVenue('teatro-manzoni');
  assert.ok(manzoniSkus.length >= 4);
  assert.ok(manzoniSkus.some((s) => s.basePriceCents === 4000));
  for (const sku of manzoniSkus) assert.equal(getSkuFeeRate(sku), 0.2);

  assert.equal(getVenueIdByEventSlug('capodanno-jazz-cafe-milano'), 'jazz-cafe');
  assert.equal(isPartnerVenueId('jazz-cafe'), false);
  const jazzSkus = getSkusForVenue('jazz-cafe');
  assert.ok(jazzSkus.some((s) => s.basePriceCents === 4000));
  assert.ok(jazzSkus.some((s) => s.basePriceCents === 17000));
  for (const sku of jazzSkus) assert.equal(getSkuFeeRate(sku), 0.2);

  // TBA / On-request safeguards: never expose fake starting prices (Carroponte now confirmed €55 via WA)
  for (const tbaSlug of [
    'capodanno-zoo-club-milano',
    'capodanno-crociera-lago-di-como-garda-maggiore',
    'capodanno-armani-prive-milano',
    'capodanno-ciq-milano-corvetto',
  ]) {
    const ev = getCapodannoEventBySlug(tbaSlug)!;
    assert.ok(ev, `Missing TBA event ${tbaSlug}`);
    assert.equal(ev.priceFromEur, 0, `Expected TBA priceFromEur=0 on ${tbaSlug}`);
    assert.equal(Boolean(ev.soldOutForNye), false);
  }
});

test('WhatsApp Audit: Magazzini tables, Fabbrica del Vapore TBA, Armani TBA, The Club & JustMe clean across 35 locales', () => {
  // 1. Magazzini Generali tables & 20% fee (non-partner)
  const magPista = SINGLE_PASS_SKUS.find((s) => s.id === 'magazzini-table-pista');
  const magBalc = SINGLE_PASS_SKUS.find((s) => s.id === 'magazzini-table-balconata');
  const magPalco = SINGLE_PASS_SKUS.find((s) => s.id === 'magazzini-table-prive-palco');
  assert.ok(magPista && magBalc && magPalco, 'Missing Magazzini table SKUs');
  assert.equal(magPista.basePriceCents, 30000);
  assert.equal(magBalc.basePriceCents, 60000);
  assert.equal(magPalco.basePriceCents, 90000);
  assert.equal(VENUE_BY_ID['magazzini-generali']?.partner, false);
  assert.equal(getSkuFeeRate(magPista, 'venue'), 0.2);

  // 2. Fabbrica del Vapore (TBA, 0 formulas, 4 SEO master files present)
  const fabbrica = getCapodannoEventBySlug('capodanno-fabbrica-del-vapore-milano');
  assert.ok(fabbrica, 'Missing capodanno-fabbrica-del-vapore-milano');
  assert.equal(fabbrica.priceFromEur, 0);
  assert.deepEqual(fabbrica.formulas, []);
  for (const key of selectMasterAssetKeys('capodanno-fabbrica-del-vapore-milano')) {
    const p = path.join(REPO_ROOT, `public/images/seo-events/master/${key}.webp`);
    assert.ok(fs.existsSync(p), `Missing Fabbrica master image ${p}`);
  }

  // 3. Armani/Privé TBA & Fabbrica TBA have zero invented offerPricesEur across 35 locales
  for (const loc of ALL_35_LOCALES) {
    const armaniC = getWhatsappVenueNyeContent('capodanno-armani-prive-milano', loc)!;
    const fabbricaC = getWhatsappVenueNyeContent('capodanno-fabbrica-del-vapore-milano', loc)!;
    assert.ok(armaniC && fabbricaC);
    assert.equal(armaniC.offerPricesEur, undefined, `Armani must stay TBA in ${loc}`);
    assert.equal(fabbricaC.offerPricesEur, undefined, `Fabbrica must stay TBA in ${loc}`);
    assert.doesNotMatch(JSON.stringify(armaniC), /70€|280€|800€/);
    assert.doesNotMatch(JSON.stringify(armaniC), /\bFREE ENTRY\b|\bINGRESSO GRATUITO\b/i);

    // 4. The Club aligned with verified rate card (50/70/90/150/900-2000€)
    const theClubC = getWhatsappVenueNyeContent('capodanno-the-club-milano', loc)!;
    assert.match(JSON.stringify(theClubC), /50€/);
    assert.match(JSON.stringify(theClubC), /150€/);
    assert.match(JSON.stringify(theClubC), /2\.000€/);

    // 5. JustMe never contains Pelledoca Cantine Volpi wines, and always keeps Orthodox banner
    const justMe = getCapodannoEventBySlug('capodanno-justme-milano-torre-branca')!;
    const jmContent = getCapodannoLocalizedEventContent(justMe, loc);
    assert.doesNotMatch(JSON.stringify(jmContent), /Cantine Volpi|Gavi DOCG|Nebbiolo DOC/i);
    assert.ok(jmContent.relatedHolidayBanner?.href, `Missing Orthodox banner on JustMe in ${loc}`);

    // 6. Zero UI / Filter / SEO / SinglePass English leaks or forbidden tokens
    const ui = getCapodannoUiCopy(loc);
    const filterOpts = getCapodannoFilterOptions35(loc);
    const spPack = SINGLE_PASS_COPY_35[loc];
    const seoPack = getSeoLocalePack(loc);
    const imgPack = buildSeoEventImagePack({
      locale: loc,
      eventSlug: 'capodanno-justme-milano-torre-branca',
      venueName: 'JustMe Milano',
      h1: jmContent.title,
      h2List: ['H2'],
      h3List: ['H3'],
      posterSrc: '/images/events/capodanno-2027-posters/capodanno-justme-milano-torre-branca.webp',
    });
    const uxPack = imgPack.ux;
    if (loc !== 'en') {
      assert.doesNotMatch(JSON.stringify(ui), /Tarife \/ Prices|Official & Benchmark|FREE ENTRY|\bUpon request\b|Rooftop, Club & Gala Events/);
      assert.doesNotMatch(JSON.stringify(filterOpts.w), /All Budgets|All Venue Types|All Packages|No events match all selected/);
      assert.doesNotMatch(seoPack.galleryEyebrow, /GOOGLE FLOW SEO PHOTO GALLERY · TARGET & OUTFIT/);
      assert.doesNotMatch(uxPack.vipCalc.heading, /Calculate Your Per-Person VIP Table Cost/);
      assert.doesNotMatch(spPack.embeddedBannerTitle, /Buy confirmed-price tickets directly online/);
    }
    const allTexts = JSON.stringify({ ui, spPack, jmContent, theClubC, armaniC, fabbricaC });
    assert.equal(allTexts.includes('!'), false, `Exclamation in ${loc}`);
    assert.equal(allTexts.includes('\u2014'), false, `Em-dash in ${loc}`);
    assert.equal(/\bstripe\b/i.test(allTexts), false, `Stripe mention in ${loc}`);

    // 7. Distinct localized titles across Magazzini & JustMe SKUs
    const magSkus = getSkusForVenue('magazzini-generali');
    const magTitles = magSkus.map((s) => localizeSinglePassSku(s, loc, spPack, 'Magazzini Generali').title);
    assert.equal(new Set(magTitles).size, magSkus.length, `Colliding Magazzini SKU titles in ${loc}: ${magTitles.join(' | ')}`);
  }
});
