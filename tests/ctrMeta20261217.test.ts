import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildClubHighCtrDescription,
  buildClubHighCtrTitle,
  CTR_REWRITTEN_VENUE_IDS_20261217,
  FLAGSHIP_TITLES_EN_IT,
} from '../lib/clubSeoMeta35';
import { mockVenues } from '../lib/data';
import { getLocalizedText } from '../lib/seo';
import { fillSeoMonth, seoMonthName } from '../lib/seoMetadata';
import { getClubsHubCopy } from '../lib/i18n/clubsHubCopy';
import { getGuideCtrMeta, GUIDE_CTR_META_KEYS } from '../lib/guideCtrMeta20261217';
import { getGenreLocalized35, getZoneLocalized35 } from '../lib/i18n/zonesAndGenres35';
import { getBergamoBresciaNightLocalized } from '../lib/bergamo-brescia/activeNights35';

const PHONE = '+39 351 912 7047';
// Names that must never be promoted in SERP copy (diffide / divieti dell'utente).
const FORBIDDEN = /Terrazza (Duomo )?21|MA\.RE|Open Wine|Teatro Lirico|Teatro Nazionale|Gattopardo/i;

test('month token resolves in the page locale (Europe/Rome)', () => {
  const d = new Date('2026-12-17T12:00:00Z');
  assert.equal(seoMonthName('it', d), 'dicembre');
  assert.equal(seoMonthName('en', d), 'December');
  assert.equal(fillSeoMonth('serate di {month}', 'it', d), 'serate di dicembre');
});

test('it/en venue titles: <= 62, no token, no duplicates; rewritten snippets <= 158 with CTA', () => {
  const seen = new Map<string, string>();
  const rewritten = new Set(CTR_REWRITTEN_VENUE_IDS_20261217);
  for (const venue of mockVenues) {
    for (const loc of ['it', 'en']) {
      const name = getLocalizedText(venue.localizedContent.name, loc);
      const title = buildClubHighCtrTitle(venue, loc, name);
      const desc = buildClubHighCtrDescription(venue, loc, name, getLocalizedText(venue.localizedContent.description, loc));
      assert.ok(title.length <= 62, `${venue.id} (${loc}) title ${title.length}: ${title}`);
      assert.ok(!title.includes('{month}'), `${venue.id} (${loc}) unresolved month token`);
      if (rewritten.has(venue.id)) {
        assert.ok(desc.length <= 158, `${venue.id} (${loc}) description ${desc.length}: ${desc}`);
        assert.ok(desc.includes(PHONE), `${venue.id} (${loc}) description without WhatsApp`);
      }
      const prev = seen.get(`${loc}|${title}`);
      assert.ok(!prev, `${venue.id} and ${prev} share the ${loc} title «${title}»`);
      seen.set(`${loc}|${title}`, venue.id);
    }
  }
});

test('titles rewritten on 17 Dec 2026 never promote forbidden venues', () => {
  for (const [id, t] of Object.entries(FLAGSHIP_TITLES_EN_IT)) {
    if (id === 'v-terrazza21' || id === 'v-gattopardo') continue; // hidden venues, pages answer 308
    assert.ok(!FORBIDDEN.test(`${t.it} ${t.en}`), `${id} title names a forbidden venue`);
  }
  for (const key of GUIDE_CTR_META_KEYS) {
    const [loc, slug] = key.split('/');
    const m = getGuideCtrMeta(loc, slug)!;
    assert.ok(m.title.length <= 62, `${key} title ${m.title.length}`);
    assert.ok(!FORBIDDEN.test(`${m.title} ${m.description}`), `${key} names a forbidden venue`);
  }
});

test('hub, zone, genre and Bergamo-Brescia night metadata stay within limits', () => {
  for (const loc of ['en', 'it', 'es', 'de']) {
    const hub = getClubsHubCopy(loc);
    assert.ok(hub.metaTitle && fillSeoMonth(hub.metaTitle, loc).length <= 62, `clubs hub ${loc} metaTitle`);
    assert.ok(hub.metaDescription && hub.metaDescription.length <= 126, `clubs hub ${loc} metaDescription`);
  }
  const brera = getZoneLocalized35('brera', 'it');
  assert.match(brera.seoTitle, /^Locali notturni Brera Milano/);
  for (const g of ['dinner-show', 'house', 'reggaeton']) {
    const t = fillSeoMonth(getGenreLocalized35(g, 'it').seoTitle, 'it');
    assert.ok(t.length <= 62 && !/2026\/2027/.test(t), `genre ${g}: ${t}`);
  }
  const capo = getBergamoBresciaNightLocalized('venerdi-capogiro-curno-bergamo-feel-cena-cantata-voice-bar', 'it');
  assert.ok(capo && capo.metaTitle.startsWith('Capogiro') && capo.metaTitle.length <= 62, capo?.metaTitle);
  assert.ok(capo && capo.metaDescription.includes(PHONE) && capo.metaDescription.length <= 158);
});
