import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { getCapodannoLocalizedEventContent } from '../lib/capodanno/i18n';
import { CAPODANNO_LOCATION_GALLERY_KEYS } from '../lib/capodanno/locationGalleries';
import { FOTO_MASTER_BOCCIATE } from '../lib/capodanno/fotoBocciate';
import { getCapodannoEventBySlug } from '../lib/capodannoEvents';
import { getSkusForVenue, getSkuFeeRate } from '../lib/single-pass/catalog';

const SLUG = 'capodanno-stopesce-agrate-brianza';
const LOCANDINA = '/images/events/capodanno-2027-posters/capodanno-stopesce-agrate-brianza-locandina-ufficiale.webp';
const GALLERIA_04 = '/images/seo-events/master/stopesce-agrate-04.webp';
const root = path.join(__dirname, '..');

test('la locandina ufficiale dello Sto’Cenone sta nel programma in tutte le lingue', () => {
  const event = getCapodannoEventBySlug(SLUG);
  assert.ok(event, 'evento StoPesce assente dal catalogo Capodanno');
  for (const locale of ['it', 'en', 'es', 'de', 'fr', 'zh', 'ar']) {
    const content = getCapodannoLocalizedEventContent(event!, locale);
    assert.equal(content.programImageSrc, LOCANDINA, `locandina mancante su ${locale}`);
  }
});

test('locandina e quarta foto della galleria esistono su disco a 1080x1350', () => {
  for (const rel of [LOCANDINA, GALLERIA_04]) {
    const file = path.join(root, 'public', rel.replace(/^\//, ''));
    assert.ok(fs.existsSync(file), `file mancante: ${rel}`);
    assert.ok(fs.statSync(file).size > 50_000, `file troppo leggero: ${rel}`);
  }
  const dims = JSON.parse(fs.readFileSync(path.join(root, 'lib/imageDimensionsManifest.json'), 'utf8')) as Record<string, [number, number]>;
  assert.deepEqual(dims[LOCANDINA], [1080, 1350]);
  assert.deepEqual(dims[GALLERIA_04], [1080, 1350]);
});

test('la galleria dell’evento usa solo foto vere del locale e nessuna bocciata', () => {
  const keys = CAPODANNO_LOCATION_GALLERY_KEYS[SLUG];
  assert.deepEqual([...keys], ['stopesce-agrate-01', 'stopesce-agrate-04']);
  for (const key of keys) assert.ok(!FOTO_MASTER_BOCCIATE.has(key), `foto bocciata ancora in galleria: ${key}`);
});

test('i due pacchetti restano al prezzo ufficiale, il 20% lo aggiunge il checkout', () => {
  const skus = getSkusForVenue('stopesce-agrate');
  assert.equal(skus.length, 2);
  const cenone = skus.find((s) => s.id === 'stopesce-cenone-gf-99');
  const bambini = skus.find((s) => s.id === 'stopesce-bambini-45');
  assert.equal(cenone?.basePriceCents, 9900);
  assert.equal(bambini?.basePriceCents, 4500);
  for (const sku of skus) {
    assert.equal(getSkuFeeRate(sku), 0.2, `commissione diversa dal 20% su ${sku.id}`);
    assert.match(sku.descriptionIt!, /\+39 351 912 7047/);
    assert.doesNotMatch(sku.descriptionIt!, /bonifico|diritti di prenotazione|anticipo/i);
  }
});
