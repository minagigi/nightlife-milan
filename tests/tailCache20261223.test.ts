import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

import { capodannoCategoryPath } from '../lib/capodanno/routes';
import { enabledLocaleCodes } from '../lib/i18n/locales';
import {
  EVENTS_STATIC_CHILDREN,
  publicPathFromTail,
  slugDateMs,
  tailCdnCacheControl,
  tailPathFor,
} from '../lib/tailCache';

const NOW = Date.UTC(2026, 11, 23, 9);
const root = path.resolve(__dirname, '..');

test('le altre lingue vanno sulla coda, italiano e inglese non passati restano ISR', () => {
  assert.equal(tailPathFor('/de/events/silvester-dinner-in-mailand-2027', '', NOW), '/de/coda/events/silvester-dinner-in-mailand-2027');
  assert.equal(tailPathFor('/zh/guides/abc', '', NOW), '/zh/coda/guides/abc');
  assert.equal(tailPathFor('/ar/clubs/just-me', '', NOW), '/ar/coda/clubs/just-me');
  assert.equal(tailPathFor('/it/events/eventi-capodanno-milano-2027', '', NOW), null);
  assert.equal(tailPathFor('/en/events/new-years-eve-events-in-milan-2027', '', NOW), null);
  assert.equal(tailPathFor('/it/clubs/just-me-milano', '', NOW), null);
  assert.equal(tailPathFor('/en/guides/x', '', NOW), null);
});

test('la pagina madre di Capodanno resta ISR in tutte le lingue', () => {
  for (const locale of enabledLocaleCodes) {
    const slug = capodannoCategoryPath('capodanno-2027', locale).split('/').filter(Boolean).pop()!;
    assert.equal(tailPathFor(`/${locale}/events/${slug}`, '', NOW), null, `${locale} ${slug}`);
  }
});

test('gli eventi passati vanno sulla coda in ogni lingua, con due giorni di margine', () => {
  assert.equal(tailPathFor('/en/events/party-alcatraz-2026-12-18', '', NOW), '/en/coda/events/party-alcatraz-2026-12-18');
  assert.equal(tailPathFor('/en/events/basement-magazzini-23-06-2026', '', NOW), null, 'serata settimanale: pagina viva');
  assert.equal(tailPathFor('/it/events/festa-alcatraz-2026-12-18', '', NOW), '/it/coda/events/festa-alcatraz-2026-12-18');
  assert.equal(tailPathFor('/it/events/festa-pineta-2026-12-22', '', NOW), null, 'finita stanotte: ancora ISR');
  assert.equal(tailPathFor('/it/events/festa-bresh-2026-12-27', '', NOW), null);
});

test('gli arrivi da annuncio restano ISR: i parametri non entrano nella copia comune', () => {
  for (const q of ['?gclid=abc', '?fbclid=1', '?utm_source=meta', '?utm_source=x&_rsc=1']) {
    assert.equal(tailPathFor('/de/events/silvester-dinner-in-mailand-2027', q, NOW), null, q);
  }
  assert.equal(tailPathFor('/de/events/silvester-dinner-in-mailand-2027', '?_rsc=1ab', NOW), '/de/coda/events/silvester-dinner-in-mailand-2027');
});

test('sottopagine fisse, elenchi e rotte interne non vengono toccati', () => {
  for (const child of EVENTS_STATIC_CHILDREN) assert.equal(tailPathFor(`/de/events/${child}`, '', NOW), null, child);
  for (const p of ['/de', '/de/events', '/de/guides', '/de/clubs', '/de/single-pass', '/de/checkout', '/it/crm', '/de/coda/events/x', '/xx/events/x']) {
    assert.equal(tailPathFor(p, '', NOW), null, p);
  }
});

test('l’elenco delle sottopagine fisse coincide con le cartelle vere', () => {
  const dirs = (kind: string) => fs
    .readdirSync(path.join(root, 'app/[locale]', kind), { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith('['))
    .map((e) => e.name)
    .sort();
  assert.deepEqual(dirs('events'), [...EVENTS_STATIC_CHILDREN].sort());
  assert.deepEqual(dirs('guides'), []);
  assert.deepEqual(dirs('clubs'), []);
});

test('date negli slug e indirizzi interni', () => {
  assert.equal(slugDateMs('x-2026-12-26'), Date.UTC(2026, 11, 26));
  assert.equal(slugDateMs('x-26-12-2026-milano'), null);
  assert.equal(slugDateMs('eventi-capodanno-milano-2027'), null);
  assert.equal(slugDateMs('x-2026-19-40'), null);
  assert.equal(publicPathFromTail('/de/coda/events/x'), '/de/events/x');
  assert.equal(publicPathFromTail('/coda/clubs/x'), '/clubs/x');
  assert.equal(publicPathFromTail('/de/events/coda-x'), null);
  assert.match(tailCdnCacheControl('/de/coda/guides/x'), /s-maxage=86400/);
  assert.match(tailCdnCacheControl('/de/coda/events/x'), /s-maxage=1800/);
});

test('le gemelle non dichiarano ISR e next.config tiene i metadati nell’head', () => {
  for (const kind of ['events', 'guides', 'clubs']) {
    const src = fs.readFileSync(path.join(root, 'app/[locale]/coda', kind, '[slug]/page.tsx'), 'utf8');
    assert.match(src, /await connection\(\)/);
    assert.doesNotMatch(src, /export (const revalidate|async function generateStaticParams|const dynamic\b)/);
  }
  assert.match(fs.readFileSync(path.join(root, 'next.config.ts'), 'utf8'), /htmlLimitedBots: \/\.\*\//);
});

test('il middleware usa CDN-Cache-Control, l’unica intestazione che Vercel rispetta da lì', () => {
  const src = fs.readFileSync(path.join(root, 'middleware.ts'), 'utf8').replace(/\/\/[^\n]*/g, '');
  assert.match(src, /headers\.set\('CDN-Cache-Control', tailCdnCacheControl\(/);
  assert.doesNotMatch(src, /Vercel-CDN-Cache-Control/);
  assert.doesNotMatch(src, /x-prova-coda/, 'interruttore di prova rimasto acceso');
});
