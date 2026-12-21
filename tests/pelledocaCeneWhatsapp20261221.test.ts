import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getCapodannoEventBySlug,
  getCapodannoEventsForMode,
} from '../lib/capodannoEvents';
import { getCapodannoLocalizedEventContent } from '../lib/capodanno/i18n';
import { getStructuredOfficialVenuePricing35 } from '../lib/capodanno/officialVenuePricing35';
import {
  WHATSAPP_ONLY_REOPENED_CAPODANNO_SLUGS,
  WHATSAPP_ONLY_REOPENED_SINGLE_PASS_VENUE_IDS,
  WHATSAPP_ONLY_REOPENED_SKU_IDS,
  getWhatsAppReopenedPartnerAlternativeSlug,
  getWhatsAppReopenedPartnerAlternativeSlugs,
  isExSoldOut3112PayLinkSession,
  isSoldOutPricesVisibleNye,
  isSoldOutSinglePassVenue,
  isWhatsAppOnlyReopenedNye,
  isWhatsAppOnlySinglePassSku,
  isWhatsAppOnlySinglePassVenue,
} from '../lib/capodanno/soldOutPricesVisibleNye';
import { isDirectPrSaleCapodannoVenue } from '../lib/crmPrCommissions';
import { buildMerchantFeedItems } from '../lib/googleMerchantFeed';
import { isPurchasableSinglePassVenue } from '../lib/guides/guideSalesResolver';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import {
  LLMS_MAX_BYTES,
  buildLlmsByPath,
  buildLlmsFull,
  buildLlmsMain,
  llmsAllPaths,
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
const PELLEDOCA_SLUG = 'capodanno-pelledoca-milano';
const PELLEDOCA_VENUE_ID = 'pelledoca';
const PELLEDOCA_DINNER_SKU = 'pelledoca-gran-cenone';

test('21 dic 2026: Pelledoca Capodanno 2027 is WhatsApp-only on NLM with zero SOLD OUT badge and certified PR dinner alternatives', () => {
  assert.equal(WHATSAPP_ONLY_REOPENED_CAPODANNO_SLUGS.has(PELLEDOCA_SLUG), true);
  assert.equal(WHATSAPP_ONLY_REOPENED_SINGLE_PASS_VENUE_IDS.has(PELLEDOCA_VENUE_ID), true);
  assert.equal(WHATSAPP_ONLY_REOPENED_SKU_IDS.has(PELLEDOCA_DINNER_SKU), true);

  assert.equal(isWhatsAppOnlyReopenedNye(PELLEDOCA_SLUG), true);
  assert.equal(isSoldOutPricesVisibleNye(PELLEDOCA_SLUG), false);
  assert.equal(isWhatsAppOnlySinglePassVenue(PELLEDOCA_VENUE_ID), true);
  assert.equal(isSoldOutSinglePassVenue(PELLEDOCA_VENUE_ID), true);
  assert.equal(isWhatsAppOnlySinglePassSku(PELLEDOCA_DINNER_SKU), true);

  const ev = getCapodannoEventBySlug(PELLEDOCA_SLUG);
  assert.ok(ev, 'Missing capodanno-pelledoca-milano event');
  assert.equal(Boolean(ev.soldOutForNye), false);
  assert.equal(Boolean(ev.closedForNye), false);
  assert.equal(ev.priceFromEur, 120);
  assert.match(ev.descriptionIt, /Concierge WhatsApp \+39 351 912 7047/);
  assert.match(ev.descriptionEn, /WhatsApp Concierge \+39 351 912 7047/);
  assert.doesNotMatch(ev.descriptionIt, /Prenotazioni online su nightlifemilan\.com/i);
  assert.doesNotMatch(ev.descriptionEn, /Book on nightlifemilan\.com/i);

  const openHubSlugs = new Set(getCapodannoEventsForMode('capodanno-2027').map((e) => e.slug));
  assert.equal(openHubSlugs.has(PELLEDOCA_SLUG), true, 'Pelledoca must remain visible in open Capodanno 2027 hub');

  const alts = getWhatsAppReopenedPartnerAlternativeSlugs(PELLEDOCA_SLUG);
  assert.deepEqual(alts, ['capodanno-bischeri-milano', 'capodanno-bobino-milano', 'capodanno-55-milano']);
  assert.equal(getWhatsAppReopenedPartnerAlternativeSlug(PELLEDOCA_SLUG), 'capodanno-bischeri-milano');
  for (const altSlug of alts) {
    const altEv = getCapodannoEventBySlug(altSlug);
    assert.ok(altEv, `Missing alternative event ${altSlug}`);
    assert.equal(isWhatsAppOnlyReopenedNye(altSlug), false);
    assert.equal(isSoldOutPricesVisibleNye(altSlug), false);
    const altVid = getVenueIdByEventSlug(altSlug) || altSlug;
    assert.equal(isDirectPrSaleCapodannoVenue(altVid, altEv.venueName, altSlug), true);
  }
});

test('Pelledoca Capodanno 2027 across all 35 languages: 120€ & 00:30 visible with WhatsApp Concierge buttons, zero SOLD OUT badge, zero cart', () => {
  const ev = getCapodannoEventBySlug(PELLEDOCA_SLUG)!;

  for (const loc of ALL_35_LOCALES) {
    const localized = getCapodannoLocalizedEventContent(ev, loc);
    assert.equal(Boolean(localized.soldOutForNye), false, `soldOutForNye leaked in ${loc}`);
    assert.equal(Boolean(localized.closedForNye), false, `closedForNye leaked in ${loc}`);
    assert.ok(localized.tiers.length >= 2, `Expected 120€ dinner + 00:30 club tiers in ${loc}`);
    assert.match(localized.tiers[0].price, /120/, `Missing 120 price in ${loc}`);
    assert.match(`${localized.tiers[1].label} ${localized.tiers[1].details}`, /00[:.]30/, `Missing 00:30 tier in ${loc}`);

    const pack = getStructuredOfficialVenuePricing35(PELLEDOCA_SLUG, loc);
    assert.ok(pack, `Missing structured pricing pack for Pelledoca (${loc})`);
    assert.equal(pack.venueId, PELLEDOCA_VENUE_ID);
    assert.equal(pack.whatsappOnly, true, `pack.whatsappOnly must be true in ${loc}`);
    assert.equal(pack.dedicatedSinglePass, null, `dedicatedSinglePass must be null in ${loc}`);
    assert.ok(pack.ui.whatsappOnlyCta && pack.ui.whatsappOnlyCta.length >= 4, `Missing whatsappOnlyCta in ${loc}`);

    assert.equal(pack.officialFormulas.length, 1, `Expected 120€ official formula row in ${loc}`);
    const dinnerFormula = pack.officialFormulas[0];
    assert.equal(dinnerFormula.skuId, PELLEDOCA_DINNER_SKU);
    assert.equal(dinnerFormula.basePriceCents, 12000);
    assert.match(dinnerFormula.formattedEurPrice || '', /120/);
    assert.equal(dinnerFormula.whatsappOnly, true, `120€ row must be whatsappOnly in ${loc}`);
    assert.equal(dinnerFormula.showSoloSinglePassAnchor, false);

    assert.ok((pack.infoRows?.length ?? 0) >= 1, `Expected 00:30 infoRow with WhatsApp CTA in ${loc}`);
    const clubRow = pack.infoRows![0];
    assert.match(`${clubRow.title} ${clubRow.details}`, /00[:.]30/, `infoRow must show 00:30 in ${loc}`);
    assert.ok(clubRow.ctaLabel && clubRow.ctaLabel.length >= 4, `Missing WhatsApp CTA label on 00:30 row in ${loc}`);
  }
});

test('Pelledoca Capodanno 2027 disabled in cart, checkout, /single-pass, GuideSalesResolver, Google Merchant feed & Luis NYE catalog (regular weekly nights preserved)', () => {
  assert.equal(getVenueIdByEventSlug(PELLEDOCA_SLUG), PELLEDOCA_VENUE_ID);
  assert.equal(isPurchasableSinglePassVenue(PELLEDOCA_VENUE_ID, NOW_MS), false);

  const storefrontIds = new Set([
    ...STOREFRONT_VENUES.map((v) => v.id),
    ...ALPINE_STOREFRONT_VENUES.map((v) => v.id),
    ...SPECIAL_HOLIDAY_STOREFRONT_VENUES.map((v) => v.id),
  ]);
  assert.equal(storefrontIds.has(PELLEDOCA_VENUE_ID as never), false);

  const pelledocaSkus = SINGLE_PASS_SKUS.filter((s) => s.venueId === PELLEDOCA_VENUE_ID);
  assert.ok(pelledocaSkus.length >= 1);
  for (const sku of pelledocaSkus) {
    assert.equal(isCheckoutItemAllowed(sku, 'venue').ok, false);
    assert.equal(isCheckoutItemAllowed(sku, 'single-pass').ok, false);
  }

  for (const lang of ['it', 'en'] as const) {
    const gmcItems = buildMerchantFeedItems(NOW_MS, lang);
    for (const item of gmcItems) {
      assert.equal(item.id.includes('pelledoca'), false, `Pelledoca leaked into GMC (${lang}): ${item.id}`);
      assert.equal(item.link.includes(PELLEDOCA_SLUG), false, `Pelledoca link leaked into GMC (${lang}): ${item.link}`);
    }

    const nyeVoice = buildVoiceNyeCatalog(lang, NOW_MS);
    assert.equal(nyeVoice.cards.some((c) => c.slug === PELLEDOCA_SLUG), false);
    assert.doesNotMatch(nyeVoice.text, /pelledoca/i, `Pelledoca leaked into Luis NYE catalog (${lang})`);

    const weeklyVoice = buildVoiceWeeklyCatalog(lang, NOW_DATE);
    assert.match(weeklyVoice, /Pelledoca/, `Regular Friday/Saturday Pelledoca nights must remain in weekly catalog (${lang})`);
  }
});

test('LLMs 35-language outputs expose Pelledoca NYE 2027 without SOLD OUT badge and with WhatsApp Concierge + Bischeri alternative', async () => {
  const mainIt = await buildLlmsMain('it', NOW_DATE);
  const mainEn = await buildLlmsMain('en', NOW_DATE);
  const fullEn = await buildLlmsFull('en', NOW_DATE);
  assert.ok(mainIt.bytes <= LLMS_MAX_BYTES);
  assert.ok(mainEn.bytes <= LLMS_MAX_BYTES);
  assert.ok(fullEn.bytes <= LLMS_MAX_BYTES);

  for (const doc of [mainIt.text, mainEn.text, fullEn.text]) {
    const pelLines = doc.split('\n').filter((line) => /pelledoca/i.test(line));
    assert.ok(pelLines.length >= 1, 'Expected Pelledoca line in main LLMs index');
    for (const line of pelLines) {
      assert.doesNotMatch(line, /\bSOLD\s*OUT\b|\bESAURIT[OA]\b/i, `Pelledoca leaked SOLD OUT in LLMs: ${line}`);
    }
  }

  const allPaths = await llmsAllPaths(NOW_DATE);
  for (const loc of ['it', 'en', 'fr', 'de'] as const) {
    const capPaths = allPaths.filter((p) => p.startsWith(`/llms/${loc}/capodanno`));
    let combined = '';
    for (const p of capPaths) {
      const res = await buildLlmsByPath(p, NOW_DATE);
      assert.ok(res && res.bytes <= LLMS_MAX_BYTES);
      combined += `\n${res.text}`;
    }
    const sections = combined.split(/\n(?=### )/);
    const pelSec = sections.find((s) => /Pelledoca/i.test(s));
    assert.ok(pelSec, `Missing Pelledoca section in /llms/${loc}/capodanno`);
    assert.doesNotMatch(pelSec, /\bSOLD\s*OUT\b|\bESAURIT[OA]\b/i);
    assert.match(pelSec, /\+39 351 912 7047/);
    assert.match(pelSec, /Bischeri/i);
  }
});

test('isExSoldOut3112PayLinkSession blocks Pelledoca 31/12 cenone & generic sessions while permitting 00:30 after-dinner tables and regular nights', () => {
  const blockedSessions: Array<{ meta: Record<string, string>; lines: Array<{ name?: string; description?: string }> }> = [
    { meta: { venue: 'Pelledoca Milano', capodanno: 'true' }, lines: [] },
    { meta: { venue: 'Pelledoca Milano', date: '31/12/2026' }, lines: [{ name: 'Capodanno Pelledoca Milano' }] },
    {
      meta: { venue: 'Pelledoca Milano', capodanno: 'true' },
      lines: [
        {
          name: 'Pelledoca Milano · Gran Cenone di San Silvestro + Discoteca',
          description: 'Menù fisso mare/terra completo + discoteca dalle 00:30.',
        },
      ],
    },
    {
      meta: { venue: 'Pelledoca Milano', date: '31-12-2026' },
      lines: [
        {
          name: 'Pelledoca Milano · NYE Gala Dinner + Club Night',
          description: 'Fixed seafood/meat NYE gala dinner + club party from 00:30.',
        },
      ],
    },
    {
      meta: { skuId: 'pelledoca-gran-cenone', capodanno: '1' },
      lines: [{ name: 'Pelledoca 00:30' }],
    },
    {
      meta: { venue: 'Pelledoca Milano', date: 'Capodanno 2027' },
      lines: [{ name: 'Cena menù fisso ore 20:30 + tavolo 00:30' }],
    },
  ];

  for (const s of blockedSessions) {
    assert.equal(
      isExSoldOut3112PayLinkSession(s.meta, s.lines),
      true,
      `Expected Pelledoca 31/12 dinner/generic session to be blocked: ${JSON.stringify(s)}`,
    );
  }

  const allowedSessions: Array<{ meta: Record<string, string>; lines: Array<{ name?: string; description?: string }> }> = [
    {
      meta: { venue: 'Pelledoca Milano', capodanno: 'true' },
      lines: [{ name: 'Tavolo Dopocena Discoteca dalle 00:30 (6 ospiti)' }],
    },
    {
      meta: { venue: 'Pelledoca Milano', date: '31/12/2026' },
      lines: [{ name: 'After-Dinner VIP Club Table from 00:30' }],
    },
    {
      meta: { venue: 'Pelledoca Milano', date: 'NYE 2027' },
      lines: [{ name: 'Tavolo Privé Post-Cena Pelledoca' }],
    },
    {
      meta: { venue: 'Pelledoca Milano', date: 'Sabato 17 gennaio 2027' },
      lines: [{ name: 'Cena Cantata + Tavolo Discoteca Pelledoca' }],
    },
  ];

  for (const s of allowedSessions) {
    assert.equal(
      isExSoldOut3112PayLinkSession(s.meta, s.lines),
      false,
      `Expected Pelledoca after-dinner 00:30 or regular-night session to be allowed: ${JSON.stringify(s)}`,
    );
  }
});
