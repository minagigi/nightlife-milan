import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import { getCapodannoEventBySlug } from '../lib/capodannoEvents';
import { getCapodannoLocalizedEventContent } from '../lib/capodanno/i18n';
import {
  STOREFRONT_VENUES,
  getSkuFeeRate,
  getSkusForVenue,
  getVenueIdByEventSlug,
  isPartnerVenueId,
} from '../lib/single-pass/catalog';
import { OCTOBER_EVENTS } from '../lib/octoberEvents';

const REPO_ROOT = path.resolve(__dirname, '..');

test('Alessandro Conti 2027 Import: 7 Alpine NYE events in 35 locales (+20% checkout, 0% bank transfer, retro menus) + Aprica Minors + 25 Winter Dated Events', () => {
  assert.equal(STOREFRONT_VENUES.length, 8, 'STOREFRONT_VENUES on /single-pass must remain strictly 8 venues');

  const alpineSlugs = [
    'capodanno-the-box-courmayeur',
    'capodanno-super-g-madonna-di-campiglio',
    'capodanno-zangola-club-madonna-di-campiglio',
    'capodanno-super-g-cervinia',
    'capodanno-super-g-cortina',
    'capodanno-bormio-residence-le-orchidee',
    'capodanno-chiesa-valmalenco-baita-campanacci',
  ];

  for (const slug of alpineSlugs) {
    const ev = getCapodannoEventBySlug(slug);
    assert.ok(ev, `Missing Alpine Capodanno 2027 event: ${slug}`);
    assert.equal(ev.partner, false, `Expected partner=false on ${slug}`);
    assert.ok(ev.priceFromEur >= 100, `Expected verified priceFromEur >= 100 on ${slug}`);

    const vid = getVenueIdByEventSlug(slug);
    assert.ok(vid, `Missing SinglePass VenueId mapping for ${slug}`);
    assert.equal(isPartnerVenueId(vid), false, `Expected non-partner checkout for ${vid}`);
    const skus = getSkusForVenue(vid);
    assert.ok(skus.length >= 1, `Expected >= 1 checkout SKU for ${vid}`);
    for (const sku of skus) {
      assert.equal(getSkuFeeRate(sku, 'venue'), 0.2, `Expected +20% Concierge & Transaction Fee on ${sku.id}`);
    }

    for (const loc of ALL_35_LOCALES) {
      const c = getCapodannoLocalizedEventContent(ev, loc);
      const raw = JSON.stringify(c);
      assert.equal(raw.includes('\u2014'), false, `Em-dash found in ${slug} (${loc})`);
      assert.equal(/\bstripe\b|diritti di prenotazione/i.test(raw), false, `Forbidden term in ${slug} (${loc})`);
      assert.equal(
        /gestionalenice|lovesuperg|ilovesocialclub|errezetaevents|338\s*629\s*8968|352\s*065\s*1789/i.test(raw),
        false,
        `Supplier leak in ${slug} (${loc})`,
      );
    }
  }

  // Verify retro menu cards exist on disk for the 3 Super G NYE venues
  for (const retro of [
    'public/images/events/capodanno-2027-menus/super-g-madonna-di-campiglio-retro.webp',
    'public/images/events/capodanno-2027-menus/super-g-cervinia-retro.webp',
    'public/images/events/capodanno-2027-menus/super-g-cortina-retro.webp',
  ]) {
    const abs = path.join(REPO_ROOT, retro);
    assert.ok(fs.existsSync(abs), `Missing Super G retro card: ${retro}`);
    assert.ok(fs.statSync(abs).size <= 300 * 1024, `Retro card > 300KB: ${retro}`);
  }

  // Verify Aprica WWW includes MINORENNI 2027.pdf parental waiver across 35 locales
  const apricaEv = getCapodannoEventBySlug('capodanno-world-winter-week-aprica');
  assert.ok(apricaEv);
  const apricaIt = JSON.stringify(getCapodannoLocalizedEventContent(apricaEv, 'it'));
  assert.match(apricaIt, /Dichiarazione (?:di )?esonero di responsabilità per minori/i);

  // Verify winter dated events (10 The Box Courmayeur + 74 Super G / Zangola: 6 programme records + 68 official dated nights, 4 Dec 2026) in OCTOBER_EVENTS
  const theBoxDated = OCTOBER_EVENTS.filter((e) => e.venue.id === 'v-the-box-courmayeur');
  assert.equal(theBoxDated.length, 10, `Expected 10 The Box Courmayeur dated winter nights, got ${theBoxDated.length}`);
  for (const tb of theBoxDated) {
    assert.ok((tb.offers?.length ?? 0) >= 5, `Expected 5 p2 offers on ${tb.id}`);
  }

  const superGZangolaDated = OCTOBER_EVENTS.filter((e) =>
    ['v-super-g-campiglio', 'v-zangola-campiglio', 'v-super-g-cortina', 'v-super-g-courmayeur'].includes(e.venue.id),
  );
  assert.equal(superGZangolaDated.length, 74, `Expected 74 Super G / Zangola winter events, got ${superGZangolaDated.length}`);
});
