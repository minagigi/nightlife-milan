import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { CAPODANNO_EVENT_BASE_SLUGS, capodannoEventPath, capodannoEventSlug, resolveRetiredCapodannoEventRedirect } from '../lib/capodanno/routes';
import { getCapodannoEventBySlug, getCapodannoEventForClub, CLOSED_NYE_CLUB_TO_RETIRED_EVENT } from '../lib/capodannoEvents';
import { getClosedNyeVenueNote35, getT031OverrideContent } from '../lib/capodanno/t031Venues35';

// Regola del 6 dic 2026: locale chiuso il 31/12 con fonte -> evento Capodanno ritirato con 308 verso la serata aperta
// più vicina; la scheda del locale resta con la nota «chiuso». Fonti: B/flow/fonti-chiusi-capodanno.md.
const RITIRATI: Record<string, string> = {
  'capodanno-fabrique-milano': 'capodanno-pelledoca-milano',
  'capodanno-live-club-trezzo-milano': 'capodanno-bergamo-bolgia-osio-sopra',
  'capodanno-bloom-mezzago-brianza': 'capodanno-stopesce-agrate-brianza',
  'capodanno-molto-club-milano': 'capodanno-tambourine-seregno-brianza',
  'capodanno-backdoor43-milano': 'capodanno-bischeri-milano',
  'capodanno-legend-club-milano': 'capodanno-la-cripta-club-milano',
  'capodanno-nidaba-theatre-navigli': 'capodanno-apollo-club-milano',
  'capodanno-castello-di-malpaga': 'capodanno-tiky-klub-seriate-bergamo',
  'capodanno-volt-club-milano': 'capodanno-tom-the-ordinary-market-milano',
  'capodanno-plastic-milano': 'capodanno-lime-milano',
};

test('locali chiusi il 31/12: evento ritirato con 308 verso la serata aperta più vicina, in 35 lingue', () => {
  for (const [slug, target] of Object.entries(RITIRATI)) {
    assert.ok(!CAPODANNO_EVENT_BASE_SLUGS.includes(slug), slug);
    assert.equal(getCapodannoEventBySlug(slug), undefined, slug);
    const t = getCapodannoEventBySlug(target);
    assert.ok(t && !t.closedForNye && !t.soldOutForNye, `bersaglio aperto ${target}`);
    for (const loc of ['it', 'en', 'de', 'fr', 'es', 'ja', 'ar']) {
      assert.equal(resolveRetiredCapodannoEventRedirect(capodannoEventSlug(slug, loc), loc), capodannoEventPath(target, loc));
    }
    assert.equal(fs.existsSync(`public/images/events/capodanno-2027-posters/${slug}.webp`), false);
  }
});

test('la scheda del locale chiuso resta, con la nota «chiuso» e senza agganciare un altro evento', () => {
  for (const [club, slug] of Object.entries(CLOSED_NYE_CLUB_TO_RETIRED_EVENT)) {
    assert.equal(getCapodannoEventForClub(club), undefined, club);
    const it = getClosedNyeVenueNote35(slug, 'it');
    assert.ok(it && /Chiuso a Capodanno 2027/.test(it.title), slug);
    assert.doesNotMatch(`${it.title} ${it.body}`, /sold.?out/i);
    const de = getClosedNyeVenueNote35(slug, 'de');
    assert.ok(de && /geschlossen/i.test(de.title));
    const ja = getClosedNyeVenueNote35(slug, 'ja');
    assert.ok(ja && ja.title.length > 0 && !/sold.?out/i.test(ja.title));
  }
});

test('modello t031: un locale chiuso è «Chiuso a Capodanno 2027», mai «Sold Out» senza fonte', () => {
  for (const slug of ['capodanno-battello-navigli-darsena-milano', 'capodanno-brescia-art-club-desenzano-circus-beatclub']) {
    for (const loc of ['it', 'en', 'de', 'fr', 'es', 'pt', 'nl', 'ja']) {
      const c = getT031OverrideContent(slug, loc)!;
      assert.ok(c, `${slug} ${loc}`);
      assert.doesNotMatch(`${c.title} ${c.subtitle} ${c.description} ${(c.highlights || []).join(' ')} ${c.closureBannerTitle}`, /sold.?out|ausverkauft|agotad|esgotad|complet/i, `${slug} ${loc}`);
      assert.equal(c.closedForNye, true);
      assert.equal(Boolean(c.soldOutForNye), false);
    }
    assert.match(getT031OverrideContent(slug, 'it')!.title, /Chiuso a Capodanno 2027/);
    assert.match(getT031OverrideContent(slug, 'de')!.title, /An Silvester 2027 geschlossen/);
  }
  assert.equal(getT031OverrideContent('capodanno-spirit-de-milan', 'it'), null, 'Spirit annuncia una serata: non è chiuso');
});
