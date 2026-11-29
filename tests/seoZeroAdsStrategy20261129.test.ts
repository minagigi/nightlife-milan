import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import {
  NYE_INTERNATIONAL_HUB_CARDS_35,
  getNyeInternationalHubCards35,
} from '../lib/i18n/nyeInternationalHubCards35';
import { CAPODANNO_MASTER_SEO_35 } from '../lib/capodanno/capodannoMasterSeo35';
import { buildClubHighCtrDescription, buildClubHighCtrTitle } from '../lib/clubSeoMeta35';
import { mockVenues } from '../lib/data';
import { getLocalizedText } from '../lib/seo';
import { buildAllSitemapEntries, buildCapodannoSitemapEntries } from '../lib/sitemapBuilder';

test('35-locale NYE International Hub & Guest Lists priority copy has zero English fallback, zero em-dashes and zero exclamation marks', () => {
  const en = NYE_INTERNATIONAL_HUB_CARDS_35.en;
  assert.equal(Object.keys(NYE_INTERNATIONAL_HUB_CARDS_35).length, 35);
  for (const loc of ALL_35_LOCALES) {
    const c = getNyeInternationalHubCards35(loc);
    const joined = Object.values(c).join(' ');
    assert.equal(joined.includes('\u2014'), false, `Em-dash detected in ${loc}`);
    assert.equal(joined.includes('!'), false, `Exclamation mark detected in ${loc}`);
    assert.equal(/Teatro Lirico|Teatro Nazionale/i.test(joined), false, `Forbidden theatre in ${loc}`);
    if (loc !== 'en') {
      assert.notEqual(c.heading, en.heading, `English fallback in heading for ${loc}`);
      assert.notEqual(c.nyeMasterLabel, en.nyeMasterLabel, `English fallback in nyeMasterLabel for ${loc}`);
      assert.notEqual(c.guestListsLabel, en.guestListsLabel, `English fallback in guestListsLabel for ${loc}`);
    }
  }
});

test('All 35 locales in CAPODANNO_MASTER_SEO_35 contain zero legacy zero-agency-markup claims', () => {
  const legacyZeroFeeRe =
    /sin recargos|ohne Agentur|OHNE AUFSCHLAG|zonder bemiddelings|БЕЗ НАЦЕНОК|Acente farkı|零中介|无任何中介|بدون عمولة|دون رسوم وساطة|без комисион|bez agencijsk|bez přirážek|uden agentgebyr|ilma vahendustasu|ilman välityspalkkio|χωρίς προμήθεια|közvetítői díj nélkül|gan táillí gníomhaireachta|bez aģentūras|be tarpininkų|mingħajr kummissjoni|bez prowizji agencji|fără comision de agenție|bez sprostredkovateľských|brez agencijskih|utan förmedlingsavgift|uten byrågebyr|án umboðsgjalda|без націнок агентств|pa shtesa agjencie|bez agencijske|без агенциска|zero agency|senza commissioni|diritti di prenotazione/i;

  for (const loc of ALL_35_LOCALES) {
    const entry = CAPODANNO_MASTER_SEO_35[loc];
    assert.ok(entry, `Missing CAPODANNO_MASTER_SEO_35 entry for ${loc}`);
    assert.equal(
      legacyZeroFeeRe.test(`${entry.partnerEyebrow} ${entry.partnerIntro}`),
      false,
      `Legacy zero-fee phrase still present in CAPODANNO_MASTER_SEO_35.${loc}`,
    );
  }
});

test('Striking-distance clubs (Armani Privé, Bobino, 55 Milano, REPVBLIC, Carlsberg Øl) stay within strict <=62 / 78..158 SERP limits across 35 locales', () => {
  const targetIds = ['v-armani-prive', 'v-bobino', 'v-55milano', 'v-repvblic', 'v-carlsbergol'];
  for (const id of targetIds) {
    const venue = mockVenues.find((v) => v.id === id);
    assert.ok(venue, `Missing venue ${id}`);
    for (const loc of ALL_35_LOCALES) {
      const locName = getLocalizedText(venue.localizedContent.name, loc);
      const fallbackDesc = getLocalizedText(venue.localizedContent.description, loc);
      const title = buildClubHighCtrTitle(venue, loc, locName);
      const desc = buildClubHighCtrDescription(venue, loc, locName, fallbackDesc);
      assert.ok(title.length <= 62, `${id} (${loc}) title > 62 chars (${title.length}): ${title}`);
      assert.ok(
        desc.length >= 78 && desc.length <= 158,
        `${id} (${loc}) description out of [78..158] (${desc.length}): ${desc}`,
      );
      assert.match(desc, /\+39 351 912 7047/, `${id} (${loc}) description missing WhatsApp contact`);
    }
  }
});

test('Capodanno 2027 35-locale hubs and events carry top sitemap priority (>= 0.96) inside monolithic /sitemap.xml rollup', () => {
  const capEntries = buildCapodannoSitemapEntries();
  assert.ok(capEntries.length >= 5000, `Expected >= 5000 35-locale Capodanno URLs, got ${capEntries.length}`);
  for (const entry of capEntries) {
    assert.ok((entry.priority || 0) >= 0.96, `Capodanno entry priority < 0.96: ${entry.url} (${entry.priority})`);
  }
  const rollupUrls = new Set(buildAllSitemapEntries().map((e) => e.url));
  assert.equal(rollupUrls.has('https://nightlifemilan.com/de/veranstaltungen/silvester-veranstaltungen-in-mailand-2027'), true);
  assert.equal(rollupUrls.has('https://nightlifemilan.com/fr/evenements/evenements-du-nouvel-an-a-milan-2027'), true);
  assert.equal(rollupUrls.has('https://nightlifemilan.com/es/eventos/eventos-de-nochevieja-en-milan-2027'), true);
  assert.equal(rollupUrls.has('https://nightlifemilan.com/ro/evenimente/evenimente-de-revelion-in-milano-2027'), true);
});
