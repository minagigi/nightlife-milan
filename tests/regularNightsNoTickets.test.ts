import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { AXEL_GROUP_DATED_EVENTS } from '../lib/axel-group-events/events35';
import { isRecoverableEntryItems } from '../lib/crmAbandonedRecovery';
import { allWeeklyEventsIncludingTemporarilyHidden } from '../lib/eventsConfig';
import { indexedLocaleCodes } from '../lib/i18n/locales';
import { REGULAR_NIGHT_BOOKING_COPY_35 } from '../lib/i18n/regularNightBookingCopy35';
import { OCTOBER_EVENTS } from '../lib/octoberEvents';
import { readOctoberEventCopy } from '../lib/octoberEditorial';
import { buildOctoberEventGraph } from '../lib/octoberEventSeo';
import { applyRegularNightCopy, isBookingOnlyInventoryNight } from '../lib/regularNightEventCopy';
import {
  classifyAxelSeed,
  classifyInventoryEvent,
  classifyNight,
  isXceedSaleUrl,
  usesStrictVenueGallery,
} from '../lib/regularNights';
import { buildSeoEventImagePack, strictVenueAssetKeys } from '../lib/seoEventImages';
import {
  getConfirmedSkusForInventoryEvent,
  getCourmayeurDatedStorefrontEvents,
  isRegularNightSkuId,
  resolveCatalogSku,
} from '../lib/single-pass/catalog';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NOW = Date.parse('2026-12-03T10:00:00Z');
const kindOf = (text: string, startISO = '2026-12-12T23:00:00+01:00', venueId = 'v-x') =>
  classifyNight({ texts: [text], startISO, venueId });

test('Classificazione: Capodanno, speciali e regolari senza falsi amici', () => {
  assert.equal(kindOf('PERREO XL', '2026-12-31T23:00:00+01:00'), 'capodanno');
  assert.equal(kindOf('Anything', '2026-12-31T22:30:00Z'), 'capodanno');
  assert.equal(kindOf('Capodanno Ortodosso 2027'), 'capodanno');
  assert.equal(kindOf("Gatsby New Year's Eve"), 'capodanno');
  assert.equal(kindOf('gatsby-nye-2027'), 'capodanno');
  assert.equal(kindOf('Zenyee live'), 'regular');
  for (const name of [
    "Sant'Ambrogio Special Night",
    'Sant’Ambrogio Gala',
    'Sant Ambrogio Corso Como Night',
    'San Ambroues',
    'Christmas School Party',
    'Xmas Party',
    'Halloween Opening',
    'Epiphany Après-Ski',
    'Social Club · Immacolata Weekend',
    'MACY GRAY · Live in Concert',
    "New Year's Day White Party",
    'Ferragosto in terrazza',
  ]) {
    assert.equal(kindOf(name), 'special', name);
  }
  assert.equal(kindOf('Any après ski', '2026-12-12T15:00:00+01:00', 'v-the-box-courmayeur'), 'special');
  for (const name of [
    'Saturday Skyline · Piazza Duomo Night',
    'PERREO XL',
    'Monday Night',
    'University Party',
    'Porta Nuova Dinner, Live Music & DJ Set',
    'Duomo Sunset Lounge · Aperitivo & DJ Set',
  ]) {
    assert.equal(kindOf(name, '2027-01-16T23:00:00+01:00'), 'regular', name);
  }
});

test('Nessuna serata regolare è acquistabile; Capodanno, speciali e The Box restano', () => {
  let regular = 0;
  for (const ev of OCTOBER_EVENTS) {
    const skus = getConfirmedSkusForInventoryEvent(ev.id, NOW);
    if (classifyInventoryEvent(ev) !== 'regular') continue;
    regular += 1;
    assert.deepEqual(skus, [], `${ev.id} ${ev.officialName}`);
    ev.offers.forEach((_, i) => {
      assert.equal(resolveCatalogSku(`xceed:${ev.id}:${i}`, NOW), null, `xceed:${ev.id}:${i}`);
      assert.equal(isRegularNightSkuId(`xceed:${ev.id}:${i}`), true);
    });
  }
  assert.ok(regular > 300);
  assert.ok(getConfirmedSkusForInventoryEvent('247797', NOW).length >= 1, 'Gate NYE resta in vendita');
  assert.equal(isRegularNightSkuId('xceed:247797:0'), false);
  assert.ok(getCourmayeurDatedStorefrontEvents(NOW).length >= 1, 'The Box Courmayeur resta in vendita');
});

test('Recupero carrelli: niente solleciti per serate regolari', () => {
  const regular = { skuId: 'xceed:240987:0' };
  const nye = { skuId: 'xceed:247797:0' };
  assert.equal(isRegularNightSkuId(regular.skuId), true);
  assert.equal(isRecoverableEntryItems('order', [regular]), false);
  assert.equal(isRecoverableEntryItems('order', [regular, nye]), false);
  assert.equal(isRecoverableEntryItems('cart', [regular]), false);
  assert.equal(isRecoverableEntryItems('cart', [regular, nye]), true);
  assert.equal(isRecoverableEntryItems('cart', [nye]), true);
  assert.equal(isRecoverableEntryItems('order', [nye]), true);
});

test('Testi in 35 lingue: completi, senza italiano o inglese di riserva, senza segni vietati', () => {
  const codes = Object.keys(REGULAR_NIGHT_BOOKING_COPY_35);
  assert.equal(codes.length, 35);
  for (const code of indexedLocaleCodes) assert.ok(codes.includes(code), code);
  const en = REGULAR_NIGHT_BOOKING_COPY_35.en;
  const it = REGULAR_NIGHT_BOOKING_COPY_35.it;
  for (const [code, copy] of Object.entries(REGULAR_NIGHT_BOOKING_COPY_35)) {
    for (const [field, value] of Object.entries(copy)) {
      assert.ok(value.trim().length > 3, `${code}.${field}`);
      assert.equal(/[—!]|stripe|diritti di prenotazione/i.test(value), false, `${code}.${field}: ${value}`);
      const key = field as keyof typeof en;
      if (code !== 'en') assert.notEqual(value, en[key], `${code}.${field} in inglese`);
      if (code !== 'it') assert.notEqual(value, it[key], `${code}.${field} in italiano`);
    }
    assert.match(copy.before23, /23|11/);
    assert.match(copy.after2230, /22|10/);
    assert.match(copy.xceedNote, /Xceed/);
    for (const tpl of [copy.bookHeading, copy.priceHeading, copy.faqHow]) assert.ok(tpl.includes('{event}'), code);
  }
});

test('Pagina evento regolare: parla di prenotazione, schema senza Offer', async () => {
  const ev = OCTOBER_EVENTS.find((e) => e.id === 'terrazza21-20261205');
  assert.ok(ev);
  assert.equal(isBookingOnlyInventoryNight(ev), true);
  for (const locale of ['it', 'en', 'ar', 'zh'] as const) {
    const base = await readOctoberEventCopy(ev, locale);
    const view = applyRegularNightCopy(base, ev, locale);
    assert.equal(view.faqs.length, 23);
    assert.equal(view.sections.length, 8);
    assert.equal(view.sections[7].body.includes(REGULAR_NIGHT_BOOKING_COPY_35[locale].before23), true);
    assert.equal(JSON.stringify(view).includes('{event}'), false);
    const graph: string = JSON.stringify(buildOctoberEventGraph(ev, locale, view));
    assert.equal(graph.includes('"Offer"'), false, locale);
    assert.ok(graph.includes('"startDate"'), `${locale}: resta un Event`);
  }
  const it = applyRegularNightCopy(await readOctoberEventCopy(ev, 'it'), ev, 'it');
  assert.equal(/acquist|comprare i biglietti/i.test(it.headings.booking + it.sections.map((s) => s.heading + s.body).join(' ')), false);
});

test('Capodanno ed eventi speciali: testi e schema non cambiano', async () => {
  for (const ev of OCTOBER_EVENTS.filter((e) => classifyInventoryEvent(e) !== 'regular').slice(0, 60)) {
    const base = await readOctoberEventCopy(ev, 'it');
    assert.equal(applyRegularNightCopy(base, ev, 'it'), base, ev.id);
  }
  const nye = OCTOBER_EVENTS.find((e) => e.id === '247797');
  assert.ok(nye);
  assert.ok(JSON.stringify(buildOctoberEventGraph(nye, 'it')).includes('"Offer"'));
});

test('Foto: solo del locale giusto, altrimenti nessuna galleria', () => {
  const terrazza = strictVenueAssetKeys('Terrazza Duomo 21');
  assert.equal(terrazza.length, 4);
  assert.ok(terrazza.every((k) => /^terrazza-(duomo-21|mare-5f)/.test(k)), terrazza.join(','));
  assert.deepEqual(strictVenueAssetKeys('Ristorante Torre · Fondazione Prada'), []);
  assert.deepEqual(strictVenueAssetKeys('Terrazza Aperol Milano'), []);
  assert.deepEqual(strictVenueAssetKeys('Dock 22 Milano'), []);
  assert.ok(strictVenueAssetKeys('Tunnel Club').every((k) => k.startsWith('tunnel-')));
  assert.ok(strictVenueAssetKeys('Justme Garda Lake').every((k) => k.startsWith('justme-garda-')));
  assert.ok(strictVenueAssetKeys('Justme Milano').every((k) => k.startsWith('just-me-milano-')));
  assert.ok(strictVenueAssetKeys('The Club Milano').every((k) => k.startsWith('the-club-milano-')));
  assert.deepEqual(strictVenueAssetKeys('The Club Room Roma'), []);

  const names = new Set([
    ...OCTOBER_EVENTS.map((e) => e.venue.name),
    ...allWeeklyEventsIncludingTemporarilyHidden.map((w) => w.clubName),
  ]);
  for (const name of names) {
    for (const key of strictVenueAssetKeys(name)) {
      assert.ok(
        fs.existsSync(path.join(REPO_ROOT, `public/images/seo-events/master/${key}.webp`)),
        `${name}: manca ${key}`,
      );
    }
  }

  const params = {
    locale: 'it',
    eventSlug: 'friday-night-justme-milano-2027-01-15',
    venueName: 'Justme Milano',
    h1: 'Friday Night',
    h2List: [],
    h3List: [],
    posterSrc: '/x.webp',
  };
  const strict = buildSeoEventImagePack({ ...params, strictVenue: true });
  assert.ok(strict.gallery.every((g) => !g.assetKey.includes('gatsby')));
  assert.equal(JSON.stringify(strict).toLowerCase().includes('gatsby'), false);
  const none = buildSeoEventImagePack({ ...params, eventSlug: 'x', venueName: 'Dock 22 Milano', strictVenue: true });
  assert.deepEqual(none.gallery, []);
  assert.equal(none.schemaImages.length, 1, 'resta solo la locandina');

  assert.equal(usesStrictVenueGallery('capodanno', 'v-gate'), false);
  assert.equal(usesStrictVenueGallery('special', 'v-super-g-cortina'), false);
  assert.equal(usesStrictVenueGallery('regular', 'v-terrazza21'), true);
});

test('Link Xceed e viste dedicate', () => {
  assert.equal(isXceedSaleUrl('https://xceed.me/it/milano/event/x/1'), true);
  assert.equal(isXceedSaleUrl('https://nightlifemilan.com/xceed.me'), false);
  assert.equal(isXceedSaleUrl(null), false);
  for (const seed of AXEL_GROUP_DATED_EVENTS) {
    const kind = classifyAxelSeed(seed);
    if (seed.isNye) assert.equal(kind, 'capodanno', seed.id);
    else assert.equal(kind === 'regular', seed.venueType !== 'zangola', seed.id);
  }
  const read = (rel: string) => fs.readFileSync(path.join(REPO_ROOT, rel), 'utf8');
  for (const rel of [
    'components/OctoberEventPage.tsx',
    'components/AxelGroupDatedEventDetailView.tsx',
    'components/BergamoBresciaEventDetailView.tsx',
    'app/[locale]/events/[slug]/page.tsx',
  ]) {
    assert.ok(read(rel).includes('<RegularNightBookingNotice'), rel);
  }
  const notice = read('components/RegularNightBookingNotice.tsx');
  assert.equal(/<p\b|<img\b|Klarna/i.test(notice), false);
  for (const rel of ['components/CapodannoDetailView.tsx', 'components/OrthodoxNyeJustMeDetailView.tsx']) {
    assert.equal(read(rel).includes('RegularNightBookingNotice'), false, `${rel} non si tocca`);
  }
});
