import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_35_LOCALES } from '@/lib/i18n/localizedSlugs35';
import { getStructuredOfficialVenuePricing35 } from '@/lib/capodanno/officialVenuePricing35';
import {
  SOLD_OUT_SINGLE_PASS_SKU_IDS,
  WHATSAPP_ONLY_REOPENED_SKU_IDS,
  isExSoldOut3112PayLinkSession,
  isSoldOutPricesVisibleNye,
  isSoldOutSinglePassSku,
  isSoldOutSinglePassVenue,
} from '@/lib/capodanno/soldOutPricesVisibleNye';
import { buildLlmsByPath } from '@/lib/llms/buildLlmsTxt';
import { buildMerchantFeedItems } from '@/lib/googleMerchantFeed';
import { OCTOBER_EVENTS } from '@/lib/octoberEvents';
import {
  SINGLE_PASS_SKUS,
  getConfirmedSkusForInventoryEvent,
  isCheckoutItemAllowed,
  resolveCatalogSku,
} from '@/lib/single-pass/catalog';
import { buildVoiceNyeCatalog } from '@/lib/voice/nyeCatalog';

const NOW_DATE = new Date('2026-12-22T10:00:00+01:00');
const NOW_MS = NOW_DATE.getTime();

test('Super G Campiglio: ONLY Balcony Privé (800 €) is SOLD OUT on 28/12, 30/12, and 31/12; Arena Privé (1.200 €) and Dine & Dance (300 €) remain available', () => {
  const byId = new Map(OCTOBER_EVENTS.map((e) => [e.id, e]));

  for (const id of [
    'alessandro-superg-mdc-pagante-20261228',
    'superg-xceed-251176',
    'alessandro-superg-mdc-vidaloca-20261231',
  ]) {
    const ev = byId.get(id);
    assert.ok(ev, `Missing Campiglio event ${id}`);
    const tables = ev.offers.filter((o) => o.category === 'table');
    assert.equal(tables.length, 2, `Expected 2 SevenRooms table zones on ${id}`);
    const balcony = tables.find((o) => /balcony/i.test(o.name));
    const arena = tables.find((o) => /arena/i.test(o.name));
    assert.ok(balcony && arena, `Missing Balcony/Arena zones on ${id}`);
    assert.equal(balcony.price, 800);
    assert.equal(balcony.availability, 'sold_out', `Balcony Privé must be sold_out on ${id}`);
    assert.equal(arena.price, 1200);
    assert.equal(arena.availability, 'available', `Arena Privé must remain available on ${id}`);
  }

  // Dec 26 has 500 € Balcony + 1.200 € Arena available; Dec 27 & Dec 29 have 800 € Balcony + 1.200 € Arena available
  const dec26 = byId.get('superg-xceed-251241');
  assert.ok(dec26);
  const dec26Balcony = dec26.offers.find((o) => o.category === 'table' && /balcony/i.test(o.name));
  assert.ok(dec26Balcony);
  assert.equal(dec26Balcony.price, 500);
  assert.equal(dec26Balcony.availability, 'available');

  for (const id of ['alessandro-superg-mdc-alicante-20261227', 'superg-xceed-251174']) {
    const ev = byId.get(id);
    assert.ok(ev);
    const balc = ev.offers.find((o) => o.category === 'table' && /balcony/i.test(o.name));
    assert.ok(balc);
    assert.equal(balc.price, 800);
    assert.equal(balc.availability, 'available');
  }

  // On 31/12 Campiglio Après-Ski, direct cart exposes ONLY available Arena Privé (1.200 €) and ZERO single tickets or sold-out Balcony
  const nyeCampiglioSkus = getConfirmedSkusForInventoryEvent(
    'alessandro-superg-mdc-vidaloca-20261231',
    NOW_MS,
  );
  assert.equal(nyeCampiglioSkus.length, 1);
  assert.match(nyeCampiglioSkus[0].titleEn, /Arena Privé/i);
  assert.equal(nyeCampiglioSkus[0].basePriceCents, 120000);
  // Ticket offer index 1 (10 €) must NOT resolve as a direct cart SKU on Super G
  assert.equal(resolveCatalogSku('xceed:alessandro-superg-mdc-vidaloca-20261231:1', NOW_MS), null);

  // Dine & Dance 300 € NYE Gala remains open
  assert.equal(isSoldOutPricesVisibleNye('capodanno-super-g-madonna-di-campiglio'), false);
  const dineDanceSku = SINGLE_PASS_SKUS.find((s) => s.id === 'superg-campiglio-nye-dinner-300');
  assert.ok(dineDanceSku);
  assert.equal(isCheckoutItemAllowed(dineDanceSku, 'venue').ok, true);
});

test('Zangola Club 31/12: VIP Tables (2.000 €) are SOLD OUT across cart, Single Pass, GMC feed, Luis & 35 locales while Standing Entry (100 €) and other Zangola dates remain open', () => {
  assert.equal(WHATSAPP_ONLY_REOPENED_SKU_IDS.size, 10);
  assert.equal(SOLD_OUT_SINGLE_PASS_SKU_IDS.has('zangola-nye-table-2000'), true);
  assert.equal(isSoldOutSinglePassSku('zangola-nye-table-2000'), true);
  assert.equal(isSoldOutSinglePassSku('zangola-nye-standing-100'), false);
  assert.equal(isSoldOutPricesVisibleNye('capodanno-zangola-club-madonna-di-campiglio'), false);

  const zTable = SINGLE_PASS_SKUS.find((s) => s.id === 'zangola-nye-table-2000');
  const zStanding = SINGLE_PASS_SKUS.find((s) => s.id === 'zangola-nye-standing-100');
  assert.ok(zTable && zStanding);
  assert.equal(isCheckoutItemAllowed(zTable, 'venue').ok, false);
  assert.equal(isCheckoutItemAllowed(zTable, 'single-pass').ok, false);
  assert.equal(isCheckoutItemAllowed(zStanding, 'venue').ok, true);
  assert.equal(isCheckoutItemAllowed(zStanding, 'single-pass').ok, true);

  for (const loc of ALL_35_LOCALES) {
    const pack = getStructuredOfficialVenuePricing35('capodanno-zangola-club-madonna-di-campiglio', loc);
    assert.ok(pack, `Missing structured pack for Zangola (${loc})`);
    assert.ok(pack.ui.soldOutBadgeLabel && pack.ui.soldOutBadgeLabel.length > 2);
    const fStanding = pack.officialFormulas.find((f) => f.skuId === 'zangola-nye-standing-100');
    const fTable = pack.officialFormulas.find((f) => f.skuId === 'zangola-nye-table-2000');
    assert.ok(fStanding && fTable, `Missing formulas on Zangola (${loc})`);
    assert.equal(Boolean(fStanding.soldOut), false);
    assert.equal(Boolean(fStanding.whatsappOnly), false);
    assert.equal(fTable.soldOut, true);
    assert.equal(Boolean(fTable.whatsappOnly), false);
    assert.equal(( pack.infoRows ?? []).length, 0, `No duplicate infoRows expected on Zangola (${loc})`);
  }

  // inventory.json Zangola 31/12 vs regular nights
  const byId = new Map(OCTOBER_EVENTS.map((e) => [e.id, e]));
  const zNyeInv = byId.get('superg-xceed-244899');
  assert.ok(zNyeInv);
  assert.equal(zNyeInv.admissionStatus ?? null, null);
  const zNyeTicket = zNyeInv.offers.find((o) => o.category === 'ticket');
  const zNyeTable = zNyeInv.offers.find((o) => o.category === 'table');
  assert.ok(zNyeTicket && zNyeTable);
  assert.equal(zNyeTicket.price, 100);
  assert.equal(zNyeTicket.availability, 'available');
  assert.equal(zNyeTable.price, 2000);
  assert.equal(zNyeTable.availability, 'sold_out');

  const zDec26 = byId.get('superg-xceed-253450');
  const zDec29 = byId.get('superg-xceed-253453');
  assert.equal(zDec26?.offers.find((o) => o.category === 'table')?.price, 800);
  assert.equal(zDec26?.offers.find((o) => o.category === 'table')?.availability, 'available');
  assert.equal(zDec29?.offers.find((o) => o.category === 'table')?.price, 1000);
  assert.equal(zDec29?.offers.find((o) => o.category === 'table')?.availability, 'available');

  // GMC feed & Luis Voice Concierge
  const merchantIds = new Set(buildMerchantFeedItems(NOW_MS, 'it').map((i) => i.id));
  assert.equal(merchantIds.has('zangola-nye-table-2000'), false);
  assert.equal(merchantIds.has('zangola-nye-standing-100'), true);

  for (const lang of ['it', 'en'] as const) {
    const voice = buildVoiceNyeCatalog(lang, NOW_MS).text;
    assert.equal(voice.includes('{zangola-nye-table-2000}'), false);
    assert.equal(voice.includes('{zangola-nye-standing-100}'), true);
    assert.equal(voice.includes('{superg-campiglio-nye-dinner-300}'), true);
    assert.equal(voice.includes('{superg-cortina-nye-dinner-300}'), true);
    assert.doesNotMatch(voice, /cervinia/i);
  }
});

test('Super G Cervinia NYE sold out + Cortina & Courmayeur live SevenRooms table prices + stale pay-link guards + llms superg.txt', async () => {
  assert.equal(isSoldOutPricesVisibleNye('capodanno-super-g-cervinia'), true);
  assert.equal(isSoldOutSinglePassVenue('super-g-cervinia'), true);

  const byId = new Map(OCTOBER_EVENTS.map((e) => [e.id, e]));
  // Cortina 26/12 (800/1200) vs 27/12 & 31/12 (1000/1500)
  const crt26 = byId.get('superg-xceed-251218')!;
  assert.deepEqual(
    crt26.offers.filter((o) => o.category === 'table').map((o) => [o.price, o.availability]),
    [[800, 'available'], [1200, 'available']],
  );
  const crt27 = byId.get('alessandro-superg-crt-pagante-20261227')!;
  assert.equal(crt27.admissionStatus ?? null, null);
  assert.deepEqual(
    crt27.offers.filter((o) => o.category === 'table').map((o) => [o.price, o.availability]),
    [[1000, 'available'], [1500, 'available']],
  );
  const crt31Skus = getConfirmedSkusForInventoryEvent('alessandro-superg-crt-aura-20261231', NOW_MS);
  assert.deepEqual(crt31Skus.map((s) => s.basePriceCents), [100000, 150000]);

  // Courmayeur 30/12 Happiness 2000 sold_out, 01/01 Smile 1000 sold_out, 31/12 Night 2000..2800 available
  const cmy30 = byId.get('superg-xceed-251146')!;
  const cmy30Hap = cmy30.offers.find((o) => /Happiness Zone/i.test(o.name))!;
  assert.equal(cmy30Hap.price, 2000);
  assert.equal(cmy30Hap.availability, 'sold_out');

  const cmy01 = byId.get('superg-xceed-251150')!;
  const cmy01Smile = cmy01.offers.find((o) => /Smile Zone/i.test(o.name))!;
  assert.equal(cmy01Smile.price, 1000);
  assert.equal(cmy01Smile.availability, 'sold_out');

  const cmyNyeNightSkus = getConfirmedSkusForInventoryEvent('superg-xceed-244898', NOW_MS);
  assert.deepEqual(cmyNyeNightSkus.map((s) => s.basePriceCents), [200000, 240000, 260000, 280000]);

  // Pay-link stale session guards (positive + negative)
  assert.equal(
    isExSoldOut3112PayLinkSession(
      { capodanno: 'true', locale: 'Zangola Club Madonna di Campiglio' },
      [{ name: 'Zangola Club Campiglio · Tavolo VIP (max 10 ospiti)' }],
    ),
    true,
  );
  assert.equal(
    isExSoldOut3112PayLinkSession(
      { capodanno: 'true', prodotto: 'biglietto', locale: 'Zangola Club' },
      [{ name: 'Zangola Club Campiglio · Standing Entry + 1 Drink (senza tavolo)' }],
    ),
    false,
  );
  assert.equal(
    isExSoldOut3112PayLinkSession(
      { evento_data: '2026-12-29', locale: 'Zangola Club' },
      [{ name: 'Zangola Club · PRIVATE TABLE (29/12/2026)' }],
    ),
    false,
  );
  for (const d of ['28/12/2026', '30/12/2026', '31/12/2026']) {
    assert.equal(
      isExSoldOut3112PayLinkSession(
        { locale: 'Super G Madonna di Campiglio' },
        [{ name: `Super G Campiglio · Balcony Privé (${d})` }],
      ),
      true,
    );
    assert.equal(
      isExSoldOut3112PayLinkSession(
        { locale: 'Super G Madonna di Campiglio' },
        [{ name: `Super G Campiglio · Arena Privé (${d})` }],
      ),
      false,
    );
  }
  assert.equal(
    isExSoldOut3112PayLinkSession(
      { locale: 'Super G Madonna di Campiglio' },
      [{ name: 'Super G Campiglio · Balcony Privé (27/12/2026)' }],
    ),
    false,
  );
  assert.equal(
    isExSoldOut3112PayLinkSession(
      { locale: 'Super G Courmayeur' },
      [{ name: 'Super G Courmayeur · Happiness Zone Table (30/12/2026)' }],
    ),
    true,
  );
  assert.equal(
    isExSoldOut3112PayLinkSession(
      { locale: 'Super G Courmayeur' },
      [{ name: 'Super G Courmayeur · Smile Zone Table (01/01/2027)' }],
    ),
    true,
  );

  // LLMs superg.txt exposes live table prices and (sold out) tags
  const supergLlms = await buildLlmsByPath('/llms/en/superg.txt', NOW_DATE);
  assert.ok(supergLlms, 'Missing /llms/en/superg.txt');
  assert.match(supergLlms.text, /Balcony Privé Table \(max 10 guests\) €800 \(sold out\)/);
  assert.match(supergLlms.text, /Arena Privé Table \(max 10 guests\) €1,200/);
  assert.match(supergLlms.text, /PRIVATE TABLE €2,000 \(sold out\)/);
});
