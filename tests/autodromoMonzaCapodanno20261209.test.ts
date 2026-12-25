import { isSoldOutBadgeNye } from '../lib/capodanno/soldOutPricesVisibleNye';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import { CAPODANNO_EVENTS, getCapodannoEventBySlug } from '../lib/capodannoEvents';
import { getCapodannoLocalizedEventContent } from '../lib/capodanno/i18n';
import { getAutodromoMonzaNyeContent } from '../lib/capodanno/autodromoMonzaNye35';
import { capodannoEventSlug } from '../lib/capodanno/routes';
import { CAPODANNO_HEAD_12_SLUGS } from '../lib/capodanno/partnerPrioritySlugs';
import { selectMasterAssetKeys } from '../lib/seoEventImages';
import {
  getSkuFeeRate,
  getSkusForVenue,
  getVenueIdByEventSlug,
  resolveScheduledBasePriceCents,
} from '../lib/single-pass/catalog';

const REPO_ROOT = path.resolve(__dirname, '..');
const SLUG = 'capodanno-autodromo-monza';
const EARLY = Date.parse('2026-12-12T23:59:00+01:00');
const FULL = Date.parse('2026-12-13T00:00:00+01:00');

test('Capodanno in Autodromo Monza 2027: 35 lingue, early bird fino al 12/12 poi prezzo pieno, solo carta +20%', () => {
  const ev = getCapodannoEventBySlug(SLUG);
  assert.ok(ev, 'evento presente nel catalogo');
  assert.equal(ev!.address, 'Via Santa Maria delle Selve 17, 20853 Biassono (MB)');

  // Slug obbligatori: il QR della locandina punta alla pagina IT
  assert.equal(capodannoEventSlug(SLUG, 'it'), 'capodanno-autodromo-monza-2027');
  assert.equal(capodannoEventSlug(SLUG, 'en'), 'new-years-eve-autodromo-monza-2027');

  // Posizione: tra gli altri eventi aperti, dopo i 12 fissi, prima di Ortodosso e Garda Lake
  const order = CAPODANNO_EVENTS.map((e) => e.slug);
  const idx = order.indexOf(SLUG);
  assert.ok(!CAPODANNO_HEAD_12_SLUGS.includes(SLUG));
  assert.ok(idx > order.indexOf(CAPODANNO_HEAD_12_SLUGS[CAPODANNO_HEAD_12_SLUGS.length - 1]));
  // 25 dic 2026: serata esaurita, sta dopo tutte quelle disponibili
  assert.ok(isSoldOutBadgeNye(SLUG));
  assert.ok(idx > order.indexOf('capodanno-justme-garda-lake'));

  const forbidden = ['335 529 0025', '329 408 4336', '3294084336', 'TicketSms', 'ticketsms', 'capodannoautodromo.it', '—'];
  for (const locale of ALL_35_LOCALES) {
    const c = getCapodannoLocalizedEventContent(ev!, locale);
    const all = JSON.stringify(c);
    assert.ok(c.title.includes('Autodromo'), `${locale}: titolo`);
    assert.ok(all.includes('+39 351 912 7047'), `${locale}: numero NLM`);
    for (const f of forbidden) assert.ok(!all.includes(f), `${locale}: mai «${f}»`);
    assert.ok(!/bonifico|diritti di prenotazione/i.test(all), `${locale}: niente bonifico né diritti di prenotazione`);
    assert.equal(c.tiers.length, 3);
    assert.equal(c.menus?.length, 1, `${locale}: menù del Gran Cenone`);
    assert.ok(c.programImageSrc?.endsWith('capodanno-autodromo-monza-locandina-ufficiale.webp'));
    if (locale !== 'en') {
      assert.notEqual(c.title, getCapodannoLocalizedEventContent(ev!, 'en').title, `${locale}: non in inglese`);
    }
    assert.deepEqual(getAutodromoMonzaNyeContent(locale, EARLY).offerPricesEur, [170, 70, 55], `${locale}: early bird`);
    assert.deepEqual(getAutodromoMonzaNyeContent(locale, FULL).offerPricesEur, [180, 90, 65], `${locale}: prezzo pieno`);
    assert.ok(!JSON.stringify(getAutodromoMonzaNyeContent(locale, FULL)).includes('170'), `${locale}: dopo il 13/12 niente prezzo early bird`);
  }

  assert.equal(getVenueIdByEventSlug(SLUG), 'autodromo-monza');
  const skus = getSkusForVenue('autodromo-monza');
  const expected: Record<string, [number, number]> = {
    'autodromo-monza-gran-cenone': [17000, 18000],
    'autodromo-monza-brindisi-party': [7000, 9000],
    'autodromo-monza-party-drink': [5500, 6500],
  };
  assert.deepEqual(skus.map((s) => s.id).sort(), Object.keys(expected).sort());
  for (const s of skus) {
    assert.equal(getSkuFeeRate(s), 0.2, `${s.id}: +20% Servizio di Conciergerie & Transaction Fees`);
    assert.equal(s.guestsPerUnit, 1);
    const [early, full] = expected[s.id];
    assert.equal(resolveScheduledBasePriceCents(s, EARLY), early, `${s.id}: early bird`);
    assert.equal(resolveScheduledBasePriceCents(s, FULL), full, `${s.id}: prezzo pieno`);
    assert.equal(s.basePriceCents, Date.now() < FULL ? early : full, `${s.id}: getter sulla fase in corso`);
    // con la fee: 204/84/66 poi 216/108/78
    assert.equal(Math.round(early * 1.2), { 17000: 20400, 7000: 8400, 5500: 6600 }[early]);
    assert.equal(Math.round(full * 1.2), { 18000: 21600, 9000: 10800, 6500: 7800 }[full]);
  }

  for (const rel of [
    'public/images/events/capodanno-2027-posters/capodanno-autodromo-monza.webp',
    'public/images/events/cards-4x5/capodanno-2027-posters/capodanno-autodromo-monza.webp',
    'public/images/events/capodanno-2027-posters/capodanno-autodromo-monza-locandina-ufficiale.webp',
  ]) {
    assert.ok(fs.existsSync(path.join(REPO_ROOT, rel)), rel);
  }
  const keys = selectMasterAssetKeys(SLUG, 'Autodromo Nazionale Monza · Hospitality Building', 'lombardia');
  assert.deepEqual(keys, ['autodromo-monza-01', 'autodromo-monza-02', 'autodromo-monza-03', 'autodromo-monza-04']);
  for (const k of keys) assert.ok(fs.existsSync(path.join(REPO_ROOT, `public/images/seo-events/master/${k}.webp`)), k);
});
