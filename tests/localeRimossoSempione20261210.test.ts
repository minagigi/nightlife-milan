import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  REMOVED_GUIDE_REDIRECT_ID,
  REMOVED_VENUE_CLUB_SLUGS,
  REMOVED_VENUE_TEXT_RE,
  isRemovedVenueEventSlug,
  isRemovedVenueGuideSlug,
} from '../lib/removedVenues';
import { isLegacyUnlistedClubSlug, resolveLegacyOrExpiredEventRedirect } from '../lib/i18n/localizedSlugs35';
import { mockGuides, mockVenues } from '../lib/data';
import { CAPODANNO_EVENTS } from '../lib/capodannoEvents';
import { weeklyEvents } from '../lib/eventsConfig';

/**
 * 10 dicembre 2026: secondo locale della zona Arco della Pace rimosso dal sito.
 * La prova vale per entrambi i locali rimossi, perche' legge le radici degli
 * slug da lib/removedVenues.ts, l'unico file che puo' ancora nominarli.
 */

const RADICI = REMOVED_VENUE_CLUB_SLUGS;
/** Le radici del locale rimosso il 10 dic 2026: per il primo locale (9 dic) restano moduli legacy. */
const RADICI_OGGI = RADICI.filter((r) => REMOVED_VENUE_TEXT_RE.test(r));

test('il locale rimosso non resta nei cataloghi', () => {
  for (const radice of RADICI_OGGI) {
    for (const v of mockVenues) {
      assert.doesNotMatch(v.id, new RegExp(radice, 'i'), `id ancora presente: ${v.id}`);
      for (const slug of Object.values(v.slugs || {})) {
        assert.doesNotMatch(String(slug), new RegExp(radice, 'i'), `scheda ancora presente: ${slug}`);
      }
    }
    for (const e of CAPODANNO_EVENTS) {
      assert.doesNotMatch(e.slug, new RegExp(radice, 'i'), `evento di Capodanno ancora presente: ${e.slug}`);
    }
    for (const e of weeklyEvents) {
      assert.doesNotMatch(e.eventSlug, new RegExp(radice, 'i'), `serata ancora presente: ${e.eventSlug}`);
      assert.doesNotMatch(e.clubSlug, new RegExp(radice, 'i'), `locale ancora presente: ${e.clubSlug}`);
    }
    for (const g of mockGuides) {
      for (const slug of Object.values(g.slugs || {})) {
        assert.doesNotMatch(String(slug), new RegExp(radice, 'i'), `guida ancora presente: ${slug}`);
      }
    }
  }
});

test('i vecchi indirizzi rispondono con un redirect, non con un 404', () => {
  for (const radice of RADICI) {
    assert.equal(isLegacyUnlistedClubSlug(radice), true, `scheda senza redirect: ${radice}`);
    assert.equal(isLegacyUnlistedClubSlug(`${radice}-milano`), true, `scheda senza redirect: ${radice}-milano`);
    assert.equal(isRemovedVenueEventSlug(`capodanno-${radice}-milano`), true, `evento senza redirect: ${radice}`);
    assert.equal(isRemovedVenueEventSlug(`${radice}-saturday-grand-party`), true, `serata senza redirect: ${radice}`);
    assert.ok(
      resolveLegacyOrExpiredEventRedirect(`capodanno-${radice}-milano`, 'it'),
      `evento senza destinazione: ${radice}`,
    );
  }
  for (const radice of RADICI_OGGI) {
    assert.equal(isRemovedVenueGuideSlug(`guida-${radice}-milano-tavoli-vip`), true, `guida senza redirect: ${radice}`);
  }
  assert.equal(isRemovedVenueGuideSlug('guida-55-milano-tavoli-vip-dress-code'), false);
  assert.ok(
    mockGuides.some((g) => g.id === REMOVED_GUIDE_REDIRECT_ID),
    'la guida di destinazione dei 308 non esiste',
  );
});

const CARTELLE = ['lib', 'app', 'components', 'dictionaries', 'data', 'tests', 'scripts', 'REDESIGN'];
const AMMESSI = new Set([
  path.join('lib', 'removedVenues.ts'),
  path.join('tests', 'localeRimossoSempione20261210.test.ts'),
]);
const ESTENSIONI = new Set(['.ts', '.tsx', '.js', '.mjs', '.json', '.md', '.py', '.css']);

function* file(dir: string): Generator<string> {
  for (const voce of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, voce.name);
    if (voce.isDirectory()) {
      if (voce.name === 'node_modules' || voce.name.startsWith('.')) continue;
      yield* file(p);
    } else if (ESTENSIONI.has(path.extname(voce.name))) {
      yield p;
    }
  }
}

test('il nome del locale rimosso il 10 dic 2026 non compare in nessun sorgente', () => {
  // Il primo locale rimosso (9 dic) ha lasciato moduli legacy che portano il suo nome
  // negli slug dei redirect: qui si controlla il nome, non le radici degli slug.
  const re = REMOVED_VENUE_TEXT_RE;
  const colpevoli: string[] = [];
  for (const cartella of CARTELLE) {
    if (!fs.existsSync(cartella)) continue;
    for (const p of file(cartella)) {
      if (AMMESSI.has(p)) continue;
      const testo = fs.readFileSync(p, 'utf8');
      if (re.test(testo)) colpevoli.push(p);
    }
  }
  assert.deepEqual(colpevoli, [], `sorgenti che nominano ancora un locale rimosso:\n${colpevoli.join('\n')}`);
});

test('nessuna immagine del locale rimosso resta su disco', () => {
  const re = REMOVED_VENUE_TEXT_RE;
  const colpevoli: string[] = [];
  const radice = path.join('public', 'images');
  const cammina = (dir: string) => {
    for (const voce of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, voce.name);
      if (voce.isDirectory()) cammina(p);
      else if (re.test(voce.name)) colpevoli.push(p);
    }
  };
  if (fs.existsSync(radice)) cammina(radice);
  assert.deepEqual(colpevoli, [], `immagini ancora presenti:\n${colpevoli.join('\n')}`);
});
