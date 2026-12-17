/**
 * Prints the SERP title/description the site now serves for the 57 low-CTR URLs of the
 * 17 Dec 2026 Search Console review, using the same builders as generateMetadata.
 * Usage: npx tsx scripts/print-ctr-meta-20261217.ts > out.json
 */
import { buildClubHighCtrDescription, buildClubHighCtrTitle } from '../lib/clubSeoMeta35';
import { mockVenues } from '../lib/data';
import { getLocalizedText } from '../lib/seo';
import { fillSeoMonth, seoTitle, withWhatsApp } from '../lib/seoMetadata';
import { getClubsHubCopy } from '../lib/i18n/clubsHubCopy';
import { getHubSeoMeta35 } from '../lib/i18n/hubSeoMeta35';
import { getGenreLocalized35, getZoneLocalized35 } from '../lib/i18n/zonesAndGenres35';
import { getGuideCtrMeta } from '../lib/guideCtrMeta20261217';
import { getBergamoBresciaNightLocalized } from '../lib/bergamo-brescia/activeNights35';
import type { LocaleCode } from '../lib/i18n/locales';

type Row = { key: string; title: string; description: string };
const out: Row[] = [];

function club(id: string, locale: string) {
  const venue = mockVenues.find((v) => v.id === id);
  if (!venue) throw new Error(`venue ${id} missing`);
  const name = getLocalizedText(venue.localizedContent.name, locale);
  const raw = getLocalizedText(venue.localizedContent.description, locale);
  out.push({
    key: `club:${locale}:${id}`,
    title: buildClubHighCtrTitle(venue, locale, name),
    description: buildClubHighCtrDescription(venue, locale, name, raw),
  });
}

const IT_CLUBS = [
  'v-fabrique', 'v-tocqueville', 'v-pineta', 'v-armani-prive', 'v-magazzini', 'v-mascara-mantova',
  'v-super-g-cortina', 'v-mibmilano', 'v-voya', 'v-noir-club-lissone', 'v-sali-milano',
  'v-radio-rooftop-bar-milano', 'v-juliette-cremona', 'v-teatro-manzoni-milano', 'v-aria', 'v-church81',
  'v-justme-garda', 'v-terrazza-aperol-milano', 'v-zelig-cabaret-milano', 'v-blue-note-milano',
  'v-amnesia', 'v-zoo-club-cinisello-balsamo', 'v-alcatraz',
];
const EN_CLUBS = ['v-alcatraz', 'v-fabrique', 'v-justme', 'v-bobino', 'v-gate', 'v-volt'];
for (const id of IT_CLUBS) club(id, 'it');
for (const id of EN_CLUBS) club(id, 'en');
club('v-armani-prive', 'lv');

for (const loc of ['en', 'it', 'es', 'de']) {
  const hub = getClubsHubCopy(loc);
  out.push({
    key: `clubs-hub:${loc}`,
    title: seoTitle(hub.metaTitle ? fillSeoMonth(hub.metaTitle, loc) : hub.heroTitle),
    description: withWhatsApp(hub.metaDescription || hub.heroLead, loc),
  });
}
for (const [hub, loc] of [['home', 'de'], ['zones', 'en'], ['zones', 'es'], ['guides', 'en']] as const) {
  const m = getHubSeoMeta35(hub, loc);
  out.push({ key: `hub:${hub}:${loc}`, title: seoTitle(m.title), description: withWhatsApp(m.description, loc) });
}
const brera = getZoneLocalized35('brera', 'it' as LocaleCode);
out.push({ key: 'zone:it:brera', title: seoTitle(brera.seoTitle), description: withWhatsApp(brera.seoDescription, 'it') });
for (const g of ['dinner-show', 'indie', 'house', 'reggaeton']) {
  const gl = getGenreLocalized35(g, 'it' as LocaleCode);
  out.push({ key: `genre:it:${g}`, title: seoTitle(fillSeoMonth(gl.seoTitle, 'it')), description: withWhatsApp(gl.seoDescription, 'it') });
}
for (const [loc, slug] of [
  ['it', 'g-166'],
  ['it', 'g-28'],
  ['it', 'g-94'],
  ['it', 'g-60'],
  ['de', 'g-37'],
]) {
  const m = getGuideCtrMeta(loc, slug);
  if (!m) throw new Error(`guide ${slug} missing`);
  out.push({ key: `guide:${loc}:${slug}`, title: seoTitle(m.title), description: withWhatsApp(m.description, loc) });
}
const capo = getBergamoBresciaNightLocalized('venerdi-capogiro-curno-bergamo-feel-cena-cantata-voice-bar', 'it');
if (!capo) throw new Error('capogiro missing');
out.push({ key: 'event:it:capogiro-friday', title: capo.metaTitle, description: capo.metaDescription });

console.log(JSON.stringify(out, null, 1));
