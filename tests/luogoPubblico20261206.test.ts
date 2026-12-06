import assert from 'node:assert/strict';
import test from 'node:test';
import { NextRequest } from 'next/server';
import {
  ALL_35_LOCALES,
  SLUG_TOKENS_35,
  getLocalizedVenueSlug35,
  isPublicPlaceVenueSlug,
  publicPlaceLegacyVenueSlugs,
  resolveVenueSlug,
  sanitizeAsciiSlug,
} from '../lib/i18n/localizedSlugs35';
import { getLocalizedDir35 } from '../lib/i18n/dirTokens35';
import { getPublicPlaceCopy35, isPlaceholderNyeText, PUBLIC_PLACE_COPY_LOCALES } from '../lib/i18n/publicPlace35';
import { getVenueBySlug, mockVenues } from '../lib/data';
import { middleware } from '../middleware';

const CASTELLO_ID = 'v-castello-sforzesco-milano';

test('luogo pubblico: Castello Sforzesco ha il flag sul record e sulla base slug', () => {
  const venue = mockVenues.find((v) => v.id === CASTELLO_ID);
  assert.ok(venue, 'record del Castello mancante');
  assert.equal(venue!.isPublicPlace, true);
  assert.equal(isPublicPlaceVenueSlug(CASTELLO_ID), true);
  assert.equal(isPublicPlaceVenueSlug('just-me-milano'), false);
});

test('luogo pubblico: slug IT senza tavoli-vip, vecchio slug risolto sul canonico, i club tengono -tavoli-vip', () => {
  assert.equal(getLocalizedVenueSlug35(CASTELLO_ID, 'it'), 'castello-sforzesco-milano');
  assert.equal(getLocalizedVenueSlug35(CASTELLO_ID, 'de'), 'castello-sforzesco-mailand');
  assert.equal(getLocalizedVenueSlug35(CASTELLO_ID, 'en'), 'castello-sforzesco-milano');
  for (const loc of ALL_35_LOCALES) {
    const slug = getLocalizedVenueSlug35(CASTELLO_ID, loc);
    assert.ok(!slug.includes(SLUG_TOKENS_35[loc].vipTables), `${loc}: ${slug} contiene ancora ${SLUG_TOKENS_35[loc].vipTables}`);
    assert.ok(!/tavoli-vip|vip-tables/.test(slug), `${loc}: ${slug}`);
  }
  assert.equal(resolveVenueSlug('castello-sforzesco-milano-tavoli-vip'), 'castello-sforzesco-milano');
  assert.equal(resolveVenueSlug('castello-sforzesco-milan-vip-tables'), 'castello-sforzesco-milano');
  for (const legacy of publicPlaceLegacyVenueSlugs('castello-sforzesco')) {
    assert.equal(resolveVenueSlug(legacy), 'castello-sforzesco-milano', legacy);
    assert.equal(getVenueBySlug(legacy, 'it')?.id, CASTELLO_ID, legacy);
  }
  assert.equal(getLocalizedVenueSlug35('just-me-milano', 'it'), 'just-me-milano-tavoli-vip');
  assert.equal(getLocalizedVenueSlug35('v-justme', 'de'), 'just-me-mailand-vip-tische');
});

test('luogo pubblico: i vecchi URL vanno in redirect permanente sul nuovo slug in tutte le 35 lingue', async () => {
  for (const loc of ALL_35_LOCALES) {
    const tk = SLUG_TOKENS_35[loc];
    const dir = getLocalizedDir35('clubs', loc);
    const prefix = loc === 'en' ? '' : `/${loc}`;
    const legacy = sanitizeAsciiSlug(`castello-sforzesco-${tk.milan}-${tk.vipTables}`);
    const expected = `${prefix}/${dir}/${getLocalizedVenueSlug35(CASTELLO_ID, loc)}`;
    const res = await middleware(
      new NextRequest(`https://nightlifemilan.com${prefix}/${dir}/${legacy}`, { headers: { 'accept-language': 'en' } }),
    );
    assert.ok(res.status === 308 || res.status === 301, `${loc}: status ${res.status}`);
    assert.equal(decodeURI(new URL(res.headers.get('location')!).pathname), expected, loc);
  }
});

test('luogo pubblico: etichette in 35 lingue e segnaposto degli orari di Capodanno', () => {
  assert.equal(PUBLIC_PLACE_COPY_LOCALES.length, 35);
  for (const loc of ALL_35_LOCALES) {
    const copy = getPublicPlaceCopy35(loc);
    for (const [key, value] of Object.entries(copy)) {
      assert.ok(value && value.trim().length > 0, `${loc}.${key} vuoto`);
      assert.ok(!/vip|privé|€/i.test(value), `${loc}.${key}: ${value}`);
    }
    if (loc !== 'en') {
      assert.notEqual(copy.nyeHeading, getPublicPlaceCopy35('en').nyeHeading, `${loc}: nyeHeading non tradotto`);
    }
  }
  assert.equal(isPlaceholderNyeText('Programma del Comune da annunciare'), true);
  assert.equal(isPlaceholderNyeText('Orari NYE 2027 in definizione'), true);
  assert.equal(isPlaceholderNyeText('Not announced yet'), true);
  assert.equal(isPlaceholderNyeText('21:00 – 02:30'), false);
});
