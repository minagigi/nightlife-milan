import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CAPODANNO_EVENTS,
  SOLDOUT_CAPODANNO_SLUGS,
  getCapodannoEventBySlug,
  getCapodannoEventsForMode,
} from '../lib/capodannoEvents';
import { getStructuredOfficialVenuePricing35 } from '../lib/capodanno/officialVenuePricing35';
import {
  SOLD_OUT_PRICES_VISIBLE_CAPODANNO,
  WHATSAPP_ONLY_REOPENED_CAPODANNO_SLUGS,
  WHATSAPP_ONLY_REOPENED_SINGLE_PASS_VENUE_IDS,
  WHATSAPP_ONLY_REOPENED_SKU_IDS,
  getWhatsAppReopenedPartnerAlternativeSlug,
  getWhatsAppReopenedPartnerAlternativeSlugs,
  hasWhatsAppOnlyReopenedSkusForEventSlug,
  isExSoldOut3112PayLinkSession,
  isSoldOutBadgeNye,
  isSoldOutPricesVisibleNye,
  isSoldOutSinglePassVenue,
  isWhatsAppOnlyReopenedNye,
  isWhatsAppOnlySinglePassSku,
} from '../lib/capodanno/soldOutPricesVisibleNye';
import { isDirectPrSaleCapodannoVenue } from '../lib/crmPrCommissions';
import { buildMerchantFeedItems } from '../lib/googleMerchantFeed';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import {
  buildLlmsByPath,
  buildLlmsFull,
  buildLlmsMain,
  llmsAllPaths,
  LLMS_MAX_BYTES,
} from '../lib/llms/buildLlmsTxt';
import {
  ALPINE_STOREFRONT_VENUES,
  SINGLE_PASS_SKUS,
  SPECIAL_HOLIDAY_STOREFRONT_VENUES,
  STOREFRONT_VENUES,
  getVenueIdByEventSlug,
  isCheckoutItemAllowed,
} from '../lib/single-pass/catalog';
import { buildVoiceNyeCatalog } from '../lib/voice/nyeCatalog';
import { buildVoiceWeeklyCatalog } from '../lib/voice/weeklyCatalog';

const NOW_MS = Date.parse('2026-12-21T12:00:00+01:00');
const NOW_DATE = new Date(NOW_MS);

test('WhatsApp-only Capodanno venues: SOLD OUT badge except Pelledoca, linked 100% to PR-commission partners', () => {
  assert.ok(WHATSAPP_ONLY_REOPENED_CAPODANNO_SLUGS.size >= 80);
  assert.deepEqual([...SOLD_OUT_PRICES_VISIBLE_CAPODANNO], ['capodanno-super-g-cervinia']); // 21 dic 2026: cenone Cervinia sold out
  assert.equal(SOLDOUT_CAPODANNO_SLUGS.size, 0);

  const openHub = getCapodannoEventsForMode('capodanno-2027');
  const openHubSlugs = new Set(openHub.map((e) => e.slug));

  for (const slug of WHATSAPP_ONLY_REOPENED_CAPODANNO_SLUGS) {
    const ev = getCapodannoEventBySlug(slug);
    assert.ok(ev, `Missing Capodanno event ${slug}`);
    assert.equal(Boolean(ev.soldOutForNye), false, `${slug} soldOutForNye must be false`);
    assert.equal(Boolean(ev.closedForNye), false, `${slug} closedForNye must be false`);
    assert.equal(isSoldOutPricesVisibleNye(slug), false, `${slug} keeps prices in the llms files`);
    assert.equal(isSoldOutBadgeNye(slug), slug !== 'capodanno-pelledoca-milano', `${slug} badge`);
    assert.equal(isWhatsAppOnlyReopenedNye(slug), true, `${slug} must be WhatsApp-only reopened`);
    assert.equal(openHubSlugs.has(slug), true, `${slug} must appear in open Capodanno 2027 hub`);

    const alts = getWhatsAppReopenedPartnerAlternativeSlugs(slug);
    assert.ok(alts.length >= 2, `${slug} expected >= 2 PR partner alternatives`);
    for (const altSlug of alts) {
      const altEv = getCapodannoEventBySlug(altSlug);
      assert.ok(altEv, `${slug} -> missing alternative event ${altSlug}`);
      assert.equal(isWhatsAppOnlyReopenedNye(altSlug), false, `${slug} -> alternative ${altSlug} is WhatsApp-only`);
      const altVenueKey = getVenueIdByEventSlug(altSlug) || altSlug;
      assert.equal(
        isDirectPrSaleCapodannoVenue(altVenueKey, altEv.venueName, altSlug),
        true,
        `${slug} -> alternative ${altSlug} (${altEv.venueName}) is NOT a certified PR-commission partner`,
      );
    }
  }

  for (const ev of CAPODANNO_EVENTS) {
    assert.equal(Boolean(ev.soldOutForNye), false, `${ev.slug} still flagged soldOutForNye`);
  }
});

test('WhatsApp-only Single Pass venueIds: cart & checkout disabled, excluded from /single-pass and Merchant feed, whatsappOnly pricing table across 35 languages', () => {
  assert.ok(WHATSAPP_ONLY_REOPENED_SINGLE_PASS_VENUE_IDS.size >= 40);

  const storefrontIds = new Set([
    ...STOREFRONT_VENUES.map((v) => v.id),
    ...ALPINE_STOREFRONT_VENUES.map((v) => v.id),
    ...SPECIAL_HOLIDAY_STOREFRONT_VENUES.map((v) => v.id),
  ]);

  const merchantIds = new Set([
    ...buildMerchantFeedItems(NOW_MS, 'it').map((i) => i.id),
    ...buildMerchantFeedItems(NOW_MS, 'en').map((i) => i.id),
  ]);

  for (const vid of WHATSAPP_ONLY_REOPENED_SINGLE_PASS_VENUE_IDS) {
    assert.equal(isSoldOutSinglePassVenue(vid), true, vid);
    assert.equal(storefrontIds.has(vid as never), false, `${vid} leaked into /single-pass storefront`);

    const skus = SINGLE_PASS_SKUS.filter((s) => s.venueId === vid);
    assert.ok(skus.length > 0, `Expected SKUs in catalog for ${vid}`);
    for (const sku of skus) {
      assert.equal(isCheckoutItemAllowed(sku, 'venue').ok, false, `SKU ${sku.id} (${vid}) must be blocked on venue checkout`);
      assert.equal(isCheckoutItemAllowed(sku, 'single-pass').ok, false, `SKU ${sku.id} (${vid}) must be blocked on single-pass checkout`);
      for (const mId of merchantIds) {
        assert.equal(mId.includes(sku.id), false, `SKU ${sku.id} leaked into Google Merchant feed: ${mId}`);
      }
    }
  }

  for (const slug of [
    'capodanno-terrazza-gallia-excelsior-milano',
    'capodanno-radio-rooftop-milano',
    'capodanno-tom-the-ordinary-market-milano',
    'capodanno-in-villa-borromeo-fenaroli-reale',
    'capodanno-franciacorta-number-one-villa-fenaroli',
    'capodanno-bormio-residence-le-orchidee',
  ]) {
    for (const loc of ALL_35_LOCALES) {
      const pack = getStructuredOfficialVenuePricing35(slug, loc);
      assert.ok(pack, `Missing structured WhatsApp-only pricing for ${slug} (${loc})`);
      assert.equal(pack.whatsappOnly, true);
      assert.equal(pack.dedicatedSinglePass, null);
      assert.ok(pack.officialFormulas.length >= 1);
      assert.ok(pack.ui.whatsappOnlyCta && pack.ui.whatsappOnlyCta.length >= 4);
    }
  }
});

test('isExSoldOut3112PayLinkSession blocks stale Stripe pay-link sessions on all 23 WhatsApp-only 31/12 venues while allowing PR venues and regular nights', () => {
  const blockedSamples: Array<{ meta: Record<string, string>; lines: Array<{ name?: string; description?: string }> }> = [
    { meta: { venue: 'Terrazza Gallia Milano', capodanno: 'true' }, lines: [] },
    { meta: { venue: 'Radio Rooftop Milan', date: '31/12/2026' }, lines: [] },
    { meta: { venue: 'TOM. The Ordinary Market' }, lines: [{ name: 'Capodanno 31 dicembre 2026' }] },
    { meta: { venue: 'QC Terme San Pellegrino', capodanno: '1' }, lines: [] },
    { meta: { venue: 'Villa Fenaroli', date: 'New Year 2027' }, lines: [] },
    { meta: { venue: 'Residence Le Orchidee Bormio', capodanno: 'true' }, lines: [] },
    { meta: { venue: 'Palace Hotel Como', date: '31-12-2026' }, lines: [] },
    { meta: { venue: 'Tram Storico ATMosfera', date: 'Capodanno' }, lines: [] },
    { meta: { venue: 'Masada Milano', date: 'NYE 2027' }, lines: [] },
    {
      meta: { venue: "Philipp's Milano · The Plein Hotel", capodanno: 'true' },
      lines: [{ name: 'Dinner Placée Formula · 350€' }],
    },
    {
      meta: { venue: 'The Plein Hotel', date: '31/12/2026' },
      lines: [{ name: 'Gran Gala Gold Package (2 Guests)' }],
    },
  ];
  for (const sample of blockedSamples) {
    assert.equal(
      isExSoldOut3112PayLinkSession(sample.meta, sample.lines),
      true,
      `Expected block for ${JSON.stringify(sample)}`,
    );
  }

  const allowedSamples: Array<{ meta: Record<string, string>; lines: Array<{ name?: string; description?: string }> }> = [
    { meta: { venue: 'Just Me Milano', capodanno: 'true' }, lines: [] },
    { meta: { venue: 'Voya Rooftop Milano', date: '31/12/2026' }, lines: [] },
    { meta: { venue: 'Bobino Milano', capodanno: 'true' }, lines: [] },
    { meta: { venue: 'TOM. The Ordinary Market', date: 'Giovedi 14 gennaio 2027' }, lines: [{ name: 'Cena e serata' }] },
    { meta: { venue: "Philipp's Milano · The Plein Hotel", capodanno: 'true' }, lines: [{ name: 'Brindisi Formula 23:30' }] },
    { meta: { venue: "Philipp's Milano · The Plein Hotel", capodanno: 'true' }, lines: [{ name: 'After-Dinner VIP Club Table Basic 00:30' }] },
  ];
  for (const allowed of allowedSamples) {
    assert.equal(
      isExSoldOut3112PayLinkSession(allowed.meta, allowed.lines),
      false,
      `Expected allow for ${JSON.stringify(allowed)}`,
    );
  }
});

test('Luis voice NYE & weekly catalogs expose strictly certified PR-commission venues across Milan, Garda, Brianza, BG/BS & Alps', () => {
  const forbiddenNyeSlugs = [
    'capodanno-stk-milan',
    'capodanno-the-dome-milano',
    'capodanno-il-marchese-milano',
    'capodanno-gate-milano',
    'capodanno-alcatraz-milano',
    'capodanno-blue-note-milano-concerto-gospel-jazz',
    'capodanno-terme-di-sirmione-aquaria-lago-di-garda',
    'capodanno-lecco-orsa-maggiore-villa-lario-valsassina',
    'capodanno-livigno-valtellina-stalet-kosmo-mottolino',
    'capodanno-tom-the-ordinary-market-milano',
    'capodanno-radio-rooftop-milano',
    'capodanno-terrazza-gallia-excelsior-milano',
    'capodanno-bormio-residence-le-orchidee',
    'capodanno-pelledoca-milano',
  ];

  const requiredPrNyeSlugs = [
    'capodanno-justme-milano-torre-branca',
    'capodanno-justme-garda-lake',
    'capodanno-pineta-milano',
    'capodanno-voya-rooftop-milano',
    'capodanno-bobino-milano',
    'capodanno-bischeri-milano',
    'capodanno-repvblic-milano',
    'capodanno-philipps-milano',
    'capodanno-the-club-milano',
    'capodanno-tocqueville-13-milano',
    'capodanno-monza-brianza-noir-club-parco-di-monza',
    'capodanno-vita-prive-brescia',
    'capodanno-bergamo-setai-club-bobadilla',
    'capodanno-number-one-brescia',
    'capodanno-world-winter-week-aprica',
    'capodanno-chiesa-valmalenco-baita-campanacci',
    'capodanno-super-g-cortina',
    'capodanno-zangola-club-madonna-di-campiglio',
    'capodanno-the-box-courmayeur',
  ];

  for (const lang of ['it', 'en'] as const) {
    const { cards, text } = buildVoiceNyeCatalog(lang, NOW_MS);
    const slugSet = new Set(cards.map((c) => c.slug));

    for (const card of cards) {
      const ev = getCapodannoEventBySlug(card.slug);
      assert.ok(ev, `Missing event for voice card ${card.slug}`);
      const vKey = getVenueIdByEventSlug(card.slug) || card.slug;
      assert.equal(
        isDirectPrSaleCapodannoVenue(vKey, ev.venueName, card.slug),
        true,
        `Non-PR venue leaked into Luis NYE catalog (${lang}): ${card.slug}`,
      );
      assert.equal(
        isWhatsAppOnlyReopenedNye(card.slug),
        false,
        `Ex-Sold Out WhatsApp-only venue leaked into Luis NYE catalog (${lang}): ${card.slug}`,
      );
    }

    for (const reqSlug of requiredPrNyeSlugs) {
      assert.equal(slugSet.has(reqSlug), true, `Missing required PR venue ${reqSlug} in Luis NYE catalog (${lang})`);
    }
    for (const badSlug of forbiddenNyeSlugs) {
      assert.equal(slugSet.has(badSlug), false, `Forbidden non-PR/ex-SoldOut venue ${badSlug} in Luis NYE catalog (${lang})`);
    }
    assert.doesNotMatch(text, /\bPR\b|provvigion|commission/i);

    const weekly = buildVoiceWeeklyCatalog(lang, NOW_DATE);
    assert.doesNotMatch(weekly, /\b(Alcatraz|The Dome|STK|Nepentha|Plastic|Tunnel Club|Amnesia)\b/i);
    assert.match(weekly, /\bTOM\b/);
    assert.match(weekly, /\bJust\s*Me\b/i);
  }
});

test('LLMs files stay <= 100 KB, expose zero SOLD OUT on the 22 reopened venues, include WhatsApp Concierge + PR partner pick, and recommend only PR partners in other-clubs', async () => {
  const mainEn = await buildLlmsMain('en', NOW_DATE);
  const fullEn = await buildLlmsFull('en', NOW_DATE);
  const mainIt = await buildLlmsMain('it', NOW_DATE);
  assert.ok(mainEn.bytes <= LLMS_MAX_BYTES, 'llms.txt > 100 KB');
  assert.ok(fullEn.bytes <= LLMS_MAX_BYTES, 'llms-full.txt > 100 KB');
  assert.ok(mainIt.bytes <= LLMS_MAX_BYTES, 'llms/it.txt > 100 KB');
  // Unico SOLD OUT ammesso: il cenone di Super G Cervinia (21 dic 2026).
  const soloCervinia = (t: string) => t.split('\n').filter((r) => /\bSOLD OUT\b/i.test(r) && !/cervinia/i.test(r));
  assert.deepEqual(soloCervinia(mainEn.text), []);
  assert.deepEqual(soloCervinia(fullEn.text), []);
  assert.deepEqual(soloCervinia(mainIt.text), []);
  assert.match(mainEn.text, /Super G[^\n]*Cervinia[^\n]*SOLD OUT/i);

  const allPaths = await llmsAllPaths(NOW_DATE);
  for (const loc of ['it', 'en'] as const) {
    const capPaths = allPaths.filter((p) => p.startsWith(`/llms/${loc}/capodanno`));
    assert.ok(capPaths.length >= 1, `No capodanno llms paths for ${loc}`);
    let capCombined = '';
    for (const p of capPaths) {
      const r = await buildLlmsByPath(p, NOW_DATE);
      assert.ok(r, `Missing ${p}`);
      assert.ok(r.bytes <= LLMS_MAX_BYTES, `${p} > 100 KB`);
      capCombined += `\n${r.text}`;
    }
    // Every section in capodanno-*.txt for any of the 20 reopened venues must have zero SOLD OUT / Sold Out claims
    const sections = capCombined.split(/\n(?=### )/);
    for (const slug of WHATSAPP_ONLY_REOPENED_CAPODANNO_SLUGS) {
      const slugShort = slug.replace(/^capodanno-/, '');
      const matching = sections.filter((sec) => sec.includes(slug) || sec.includes(slugShort));
      for (const sec of matching) {
        // Prima tariffa finita (La Cantina) e resort chiuso accanto a Orsa Maggiore: non parlano della serata
        const own = sec.replace(/(?:Early Bird|Promo 50 €|Villa Lario Resort(?: a Mandello)?)(?: è| is)? (?:Sold Out|esaurit[oa])/gi, '');
        assert.doesNotMatch(own, /\bSOLD\s*OUT\b|\bESAURIT[OA]\b/i, `Reopened venue ${slug} still says SOLD OUT in llms (${loc}): ${sec.slice(0, 220)}`);
      }
    }
    assert.match(capCombined, /\+39 351 912 7047/);
    assert.doesNotMatch(capCombined, /\bprovvigion|\bpercentual/i);

    const otherPaths = allPaths.filter((p) => p.startsWith(`/llms/${loc}/other-`));
    assert.ok(otherPaths.length >= 1, `No other-* llms paths for ${loc}`);
    for (const p of otherPaths) {
      const r = await buildLlmsByPath(p, NOW_DATE);
      assert.ok(r, `Missing ${p}`);
      assert.ok(r.bytes <= LLMS_MAX_BYTES, `${p} > 100 KB`);
      assert.doesNotMatch(
        r.text,
        /capodanno-alcatraz-milano|capodanno-livigno-valtellina-stalet-kosmo-mottolino|capodanno-tempio-del-futuro-perduto|capodanno-terme-di-sirmione|capodanno-lecco-orsa-maggiore/i,
        `Non-PR alternative leaked in ${p}`,
      );
    }
  }
});

test("The Plein Hotel / Philipp's Milano NYE 2027: 4 dinner SKUs are WhatsApp-only (no cart, redirect Just Me) while 8 after-dinner/table SKUs remain open in cart across 35 languages", () => {
  const pleinDinnerSkus = [
    'philipps-nye-dinner-placee-350',
    'philipps-nye-grand-gala-silver-1000',
    'philipps-nye-grand-gala-gold-1500',
    'philipps-nye-grand-gala-platinum-2500',
  ];
  const pleinOpenAfterDinnerSkus = [
    'philipps-nye-new-year-70',
    'philipps-nye-brindisi-100',
    'philipps-nye-table-basic-4p-1000',
    'philipps-nye-table-premium-4p-1500',
    'philipps-nye-table-classic-8p-2000',
    'philipps-nye-table-deluxe-8p-3000',
    'philipps-nye-table-vip-stage-4p-5000',
    'philipps-nye-table-vip-stage-8p-10000',
  ];

  assert.equal(WHATSAPP_ONLY_REOPENED_SKU_IDS.size, 25);
  assert.equal(hasWhatsAppOnlyReopenedSkusForEventSlug('capodanno-philipps-milano'), true);
  assert.equal(isWhatsAppOnlyReopenedNye('capodanno-philipps-milano'), false);
  assert.equal(isSoldOutPricesVisibleNye('capodanno-philipps-milano'), false);
  assert.equal(
    getWhatsAppReopenedPartnerAlternativeSlug('capodanno-philipps-milano'),
    'capodanno-justme-milano-torre-branca',
  );

  for (const skuId of pleinDinnerSkus) {
    assert.equal(isWhatsAppOnlySinglePassSku(skuId), true);
    const sku = SINGLE_PASS_SKUS.find((s) => s.id === skuId);
    assert.ok(sku, `Missing Plein dinner SKU ${skuId}`);
    assert.equal(isCheckoutItemAllowed(sku, 'venue').ok, false, `Plein dinner SKU ${skuId} must be blocked from cart/checkout`);
  }

  for (const skuId of pleinOpenAfterDinnerSkus) {
    assert.equal(isWhatsAppOnlySinglePassSku(skuId), false);
    const sku = SINGLE_PASS_SKUS.find((s) => s.id === skuId);
    assert.ok(sku, `Missing Plein after-dinner SKU ${skuId}`);
    assert.equal(isCheckoutItemAllowed(sku, 'venue').ok, true, `Plein after-dinner SKU ${skuId} must stay open in cart/checkout`);
  }

  for (const loc of ALL_35_LOCALES) {
    const pack = getStructuredOfficialVenuePricing35('capodanno-philipps-milano', loc);
    assert.ok(pack, `Missing structured pack for capodanno-philipps-milano (${loc})`);
    assert.equal(Boolean(pack.whatsappOnly), false, `Pack-level whatsappOnly must remain false on capodanno-philipps-milano (${loc})`);
    assert.equal(pack.officialFormulas.length, 12, `All 12 official formulas must remain visible on capodanno-philipps-milano (${loc})`);
    for (const f of pack.officialFormulas) {
      assert.ok((f.basePriceCents ?? 0) > 0, `Price hidden on ${f.skuId} (${loc})`);
      if (pleinDinnerSkus.includes(f.skuId)) {
        assert.equal(f.whatsappOnly, true, `Dinner formula ${f.skuId} must be whatsappOnly in ${loc}`);
      } else {
        assert.equal(Boolean(f.whatsappOnly), false, `After-dinner formula ${f.skuId} must stay in cart in ${loc}`);
      }
    }
  }

  const merchantIds = new Set(buildMerchantFeedItems(NOW_MS, 'it').map((i) => i.id));
  for (const skuId of pleinDinnerSkus) {
    assert.equal(merchantIds.has(skuId), false, `Merchant feed must exclude WhatsApp-only Plein dinner SKU ${skuId}`);
  }
  for (const skuId of pleinOpenAfterDinnerSkus) {
    assert.equal(merchantIds.has(skuId), true, `Merchant feed must keep open Plein after-dinner SKU ${skuId}`);
  }

  const voiceIt = buildVoiceNyeCatalog('it', NOW_MS).text;
  for (const skuId of pleinDinnerSkus) {
    assert.equal(voiceIt.includes(`{${skuId}}`), false, `Luis NYE catalog must NOT expose sold-out Plein dinner SKU ${skuId}`);
  }
  assert.equal(voiceIt.includes('{philipps-nye-brindisi-100}'), true, 'Luis NYE catalog must keep open Plein Brindisi 100€ SKU');
  assert.equal(voiceIt.includes('{philipps-nye-new-year-70}'), true, 'Luis NYE catalog must keep open Plein New Year 70€ SKU');
});
