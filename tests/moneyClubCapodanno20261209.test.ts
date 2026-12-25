import { isSoldOutBadgeNye } from '../lib/capodanno/soldOutPricesVisibleNye';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import { CAPODANNO_EVENTS, getCapodannoEventBySlug } from '../lib/capodannoEvents';
import { getCapodannoLocalizedEventContent } from '../lib/capodanno/i18n';
import { CAPODANNO_END_TIME_UNKNOWN_SLUGS } from '../lib/capodanno/capodannoUnknownDetailsSlugs';
import { CAPODANNO_HEAD_12_SLUGS } from '../lib/capodanno/partnerPrioritySlugs';
import { selectMasterAssetKeys } from '../lib/seoEventImages';
import { getSkuFeeRate, getSkusForVenue, getVenueIdByEventSlug } from '../lib/single-pass/catalog';

const REPO_ROOT = path.resolve(__dirname, '..');
const SLUG = 'capodanno-money-club-milano';

test('Capodanno 2027 Money Club Milano (The Lights): dati della locandina ufficiale, 35 lingue, checkout +20%', () => {
  const ev = getCapodannoEventBySlug(SLUG);
  assert.ok(ev, 'evento presente nel catalogo');
  assert.equal(ev!.address, 'Viale Achille Papa 30, 20149 Milano');
  assert.equal(ev!.priceFromEur, 40);
  assert.ok(CAPODANNO_END_TIME_UNKNOWN_SLUGS.has(SLUG), 'orari non dichiarati: schema con sola data');

  // Posizione: tra gli altri eventi aperti, mai nei primi 12, prima di Ortodosso e Garda Lake
  const order = CAPODANNO_EVENTS.filter((e) => !isSoldOutBadgeNye(e.slug)).map((e) => e.slug);
  const idx = order.indexOf(SLUG);
  assert.ok(!CAPODANNO_HEAD_12_SLUGS.includes(SLUG));
  assert.ok(idx > order.indexOf(CAPODANNO_HEAD_12_SLUGS[CAPODANNO_HEAD_12_SLUGS.length - 1]), 'aperto e dopo i primi 12');
  assert.ok(idx < order.indexOf('capodanno-ortodosso-justme-milano'));
  assert.equal(order[order.length - 1], 'capodanno-justme-garda-lake');

  for (const locale of ALL_35_LOCALES) {
    const c = getCapodannoLocalizedEventContent(ev!, locale);
    assert.ok(c.title.includes('Money Club'), `${locale}: titolo`);
    assert.ok(c.description.includes('+39 351 912 7047'), `${locale}: numero NLM`);
    assert.ok(!c.description.includes('335 529 0025'), `${locale}: mai il numero di Axel`);
    assert.deepEqual(c.offerPricesEur, [150, 50, 40, 600], `${locale}: prezzi`);
    assert.equal(c.tiers.length, 4);
    assert.equal(c.menus?.length, 3, `${locale}: tre menù`);
    assert.ok(!JSON.stringify(c).includes('—'), `${locale}: niente trattini lunghi`);
    if (locale !== 'en') {
      assert.notEqual(c.title, getCapodannoLocalizedEventContent(ev!, 'en').title, `${locale}: non in inglese`);
    }
  }

  const venueId = getVenueIdByEventSlug(SLUG);
  assert.equal(venueId, 'money-club-milano');
  const skus = getSkusForVenue('money-club-milano');
  assert.deepEqual(
    skus.map((s) => [s.id, s.basePriceCents, s.guestsPerUnit]).sort(),
    [
      ['money-club-buffet-50', 5000, 1],
      ['money-club-cena-150', 15000, 1],
      ['money-club-ingresso-40', 4000, 1],
      ['money-club-tavolo-8-600', 60000, 8],
    ],
  );
  for (const s of skus) assert.equal(getSkuFeeRate(s), 0.2, `${s.id}: +20% Servizio di Conciergerie & Transaction Fees`);

  for (const rel of [
    'public/images/events/capodanno-2027-posters/capodanno-money-club-milano.webp',
    'public/images/events/cards-4x5/capodanno-2027-posters/capodanno-money-club-milano.webp',
  ]) {
    assert.ok(fs.existsSync(path.join(REPO_ROOT, rel)), rel);
  }
  const keys = selectMasterAssetKeys(SLUG, 'Money Club Milano', 'milano-club');
  assert.deepEqual(keys, ['money-club-milano-01', 'money-club-milano-02', 'money-club-milano-03', 'money-club-milano-04']);
  for (const k of keys) assert.ok(fs.existsSync(path.join(REPO_ROOT, `public/images/seo-events/master/${k}.webp`)), k);
});
