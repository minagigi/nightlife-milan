import assert from 'node:assert/strict';
import test from 'node:test';
import { CAPODANNO_EVENTS } from '../lib/capodannoEvents';
import { getCapodannoLocalizedEventContent } from '../lib/capodanno/i18n';
import { MOUNTAIN_NO_DRESS_CODE_35, MOUNTAIN_NYE_NO_DRESS_CODE_SLUGS } from '../lib/capodanno/mountainNoDressCode35';
import { getAlpineWinterHubCopy35 } from '../lib/alpine-winter/hubCopy35';
import { getEventLayoutSectionsCopy35 } from '../lib/i18n/eventLayoutSections35';
import { LOCALES } from '../lib/i18n/localeRegistry';
import { mockVenues } from '../lib/data';
import { getVenueTargetProfile } from '../lib/venueDossiers35';
import { buildSeoEventImagePack } from '../lib/seoEventImages';
import { SINGLE_PASS_VENUES } from '../lib/single-pass/catalog';
import { localizeVenueDressCode35 } from '../lib/single-pass/pageCopy35';

const LOCS = LOCALES.filter((l) => l.enabled).map((l) => l.code);
const ELEGANT = /black tie|gala chic|mountain chic|chalet chic|\bcouture\b|smart elegant|evening elegance|cashmere|shearling|pelliccia|evening attire|dress code della serata|abito da sera|abbigliamento elegante/i;
const mountain = CAPODANNO_EVENTS.filter((e) => MOUNTAIN_NYE_NO_DRESS_CODE_SLUGS.has(e.slug));

const packFor = (e: (typeof CAPODANNO_EVENTS)[number], locale: string) => {
  const c = getCapodannoLocalizedEventContent(e, locale);
  const { ux: _ux, ...pack } = buildSeoEventImagePack({
    locale, eventSlug: e.slug, venueName: e.venueName, h1: c.title, h2List: [], h3List: [],
    music: c.musicAndFormat, dressCode: c.dressCode, posterSrc: '/a.webp', shotLabels: c.shots,
  });
  return { c, pack };
};

test('Capodanno in montagna: nessun abito richiesto in 35 lingue', () => {
  const locales = LOCS;
  assert.equal(locales.length, 35);
  assert.equal(mountain.length, MOUNTAIN_NYE_NO_DRESS_CODE_SLUGS.size);
  for (const e of mountain) {
    for (const l of locales) {
      const { c, pack } = packFor(e, l);
      assert.ok(c.dressCode.endsWith(MOUNTAIN_NO_DRESS_CODE_35[l]), `${e.slug} ${l}: ${c.dressCode}`);
      assert.equal(pack.outfitLabel, c.dressCode);
      assert.ok(!c.conditions?.includes(getEventLayoutSectionsCopy35(l).s17.nyeConditions[1]), `${e.slug} ${l} condizioni`);
      const { gallery, schemaImages, ...copy } = pack;
      const texts = JSON.stringify([{ ...c }, copy, gallery.map(({ src: _s, ...g }) => g), schemaImages.map((s) => [s.name, s.caption, s.description])]);
      assert.doesNotMatch(texts, ELEGANT, `${e.slug} ${l}`);
      for (const g of gallery) assert.ok(g.shotLabel.length > 2, `${e.slug} ${l} titolo foto vuoto`);
    }
  }
});

test('Zangola resta 21+; Single Pass e pagina Alpi allineati', () => {
  const z = mountain.find((e) => e.slug.includes('zangola'))!;
  assert.match(getCapodannoLocalizedEventContent(z, 'it').dressCode, /^21\+ · Nessun dress code fisso/);
  const venues = Object.values(SINGLE_PASS_VENUES).filter((v) => MOUNTAIN_NYE_NO_DRESS_CODE_SLUGS.has(v.eventSlug));
  assert.ok(venues.length >= 7);
  for (const v of venues) for (const l of LOCS) assert.ok(localizeVenueDressCode35(v, l).endsWith(MOUNTAIN_NO_DRESS_CODE_35[l]));
  for (const l of LOCS) assert.doesNotMatch(JSON.stringify(getAlpineWinterHubCopy35(l)), ELEGANT, l);
});

test('Schede dei locali di montagna: nessun abito richiesto', () => {
  for (const id of ['v-super-g-cortina', 'v-super-g-campiglio', 'v-super-g-cervinia', 'v-zangola-campiglio']) {
    const v = mockVenues.find((x) => x.id === id)!;
    for (const l of LOCS) {
      assert.equal(getVenueTargetProfile(v, l).dressCode, MOUNTAIN_NO_DRESS_CODE_35[l]);
      assert.doesNotMatch(JSON.stringify(v.localizedContent.dressCode), /smart|elegan|chic|curato/i);
    }
  }
});

test('In città il dress code resta quello del locale', () => {
  for (const slug of ['capodanno-voya-rooftop-milano', 'capodanno-justme-milano-torre-branca']) {
    const e = CAPODANNO_EVENTS.find((x) => x.slug === slug)!;
    const { c, pack } = packFor(e, 'it');
    assert.doesNotMatch(c.dressCode, /Nessun dress code/);
    assert.match(pack.sectionHeading, /Dress Code/);
  }
});
