import assert from 'node:assert/strict';
import test from 'node:test';
import { getCapodannoLocalizedEventContent } from '../lib/capodanno/i18n';
import { mentionsOnlinePurchase, stripOnlinePurchaseSentences } from '../lib/capodanno/soldOutCopy35';
import {
  getWhatsAppReopenedPartnerAlternativeSlugs,
  isSoldOutBadgeNye,
  isWhatsAppOnlyReopenedNye,
} from '../lib/capodanno/soldOutPricesVisibleNye';
import {
  CAPODANNO_CATEGORY_PAGES,
  CAPODANNO_EVENTS,
  getCapodannoEventBySlug,
  getCapodannoEventsForMode,
} from '../lib/capodannoEvents';
import { capodannoEventPath } from '../lib/capodanno/routes';
import { defaultPartnerForVenue } from '../lib/crmPrCommissions';
import { getDateSensitiveCarouselInventory, getDateSensitiveInventory } from '../lib/dateSensitiveInventory';
import { weeklyEvents } from '../lib/eventsConfig';
import { markSoldOutGuideRows } from '../lib/guides/soldOutGuideRows';
import { ALL_35_LOCALES } from '../lib/i18n/localizedSlugs35';
import {
  SINGLE_PASS_VENUES,
  getSkusForVenue,
  getVenueIdByEventSlug,
  isCheckoutItemAllowed,
} from '../lib/single-pass/catalog';
import { isSoldOutClub } from '../lib/soldOutVenues';

const MONEY_CLUB = 'capodanno-money-club-milano';
const isBookable = (slug: string, name: string): boolean =>
  slug === MONEY_CLUB || Boolean(defaultPartnerForVenue(getVenueIdByEventSlug(slug) || '', name, slug));

const hasCart = (venueId: string): boolean =>
  getSkusForVenue(venueId as never).some((sku) => isCheckoutItemAllowed(sku, 'venue').ok);

function assertSoldOutLast(flags: boolean[], label: string): void {
  const first = flags.indexOf(true);
  assert.ok(first < 0 || !flags.slice(first).includes(false), `${label}: esaurita prima di una disponibile`);
}

test('31 dicembre: chi non si prenota da noi è esaurito, senza carrello, con alternative aperte', () => {
  for (const ev of CAPODANNO_EVENTS) {
    if (ev.category === 'piazza') {
      assert.equal(isSoldOutBadgeNye(ev.slug), false, ev.slug);
      continue;
    }
    if (!isBookable(ev.slug, ev.venueName)) {
      assert.equal(isSoldOutBadgeNye(ev.slug), true, `${ev.slug}: manca il badge`);
      const venueId = getVenueIdByEventSlug(ev.slug);
      if (venueId) assert.equal(hasCart(venueId), false, `${ev.slug}: carrello ancora aperto`);
    }
    if (!isSoldOutBadgeNye(ev.slug)) continue;
    const alternatives = getWhatsAppReopenedPartnerAlternativeSlugs(ev.slug);
    assert.ok(alternatives.length >= 1, `${ev.slug}: nessuna alternativa`);
    for (const alt of alternatives) {
      const altEvent = getCapodannoEventBySlug(alt);
      assert.ok(altEvent && isBookable(alt, altEvent.venueName), `${ev.slug} -> ${alt}`);
      assert.equal(isSoldOutBadgeNye(alt) || isWhatsAppOnlyReopenedNye(alt), false, `${ev.slug} -> ${alt}`);
    }
  }
  assert.equal(isSoldOutBadgeNye(MONEY_CLUB), false);
  assert.equal(hasCart('money-club-milano'), true);
  for (const venue of SINGLE_PASS_VENUES) {
    if (venue.id === 'money-club-milano' || defaultPartnerForVenue(venue.id, venue.name)) continue;
    assert.equal(hasCart(venue.id), false, `${venue.id}: carrello ancora aperto`);
  }
});

test('In ogni elenco le serate disponibili vengono prima delle esaurite', async () => {
  assertSoldOutLast(CAPODANNO_EVENTS.map((e) => isSoldOutBadgeNye(e.slug)), 'catalogo Capodanno');
  for (const page of CAPODANNO_CATEGORY_PAGES) {
    assertSoldOutLast(getCapodannoEventsForMode(page.slug).map((e) => isSoldOutBadgeNye(e.slug)), page.slug);
  }
  for (const list of [await getDateSensitiveInventory('it'), await getDateSensitiveCarouselInventory('en')]) {
    assertSoldOutLast(list.map((e) => Boolean(e.soldOutLabel)), 'calendario eventi');
    for (const e of list) if (e.soldOutLabel) assert.equal(e.labels.price, e.soldOutLabel, e.slug);
  }
  for (const night of weeklyEvents) {
    assert.equal(
      isSoldOutClub(night.clubSlug),
      !defaultPartnerForVenue(night.clubSlug, night.clubName),
      `serata settimanale ${night.clubSlug}`,
    );
  }
});

test('Le schede esaurite non invitano a pagare online, in 35 lingue', () => {
  for (const ev of CAPODANNO_EVENTS.filter((e) => isSoldOutBadgeNye(e.slug))) {
    for (const loc of ALL_35_LOCALES) {
      const c = getCapodannoLocalizedEventContent(ev, loc);
      assert.ok(c.description.length > 20, `${ev.slug} ${loc}: descrizione vuota`);
      const texts = [
        c.description,
        ...c.highlights,
        ...(c.conditions || []),
        ...c.tiers.map((t) => t.details),
        ...(c.customFaqs || []).map((f) => f.a),
      ];
      for (const t of texts) {
        assert.doesNotMatch(t || '', /nightlifemilan\.com|\+\s?20\s?%|Klarna|Scalapay/i, `${ev.slug} ${loc}`);
      }
    }
  }
  assert.equal(stripOnlinePurchaseSentences('Cena alle 20:00. Paga online (+20%). Balli fino alle 4.'), 'Cena alle 20:00. Balli fino alle 4.');
  assert.equal(mentionsOnlinePurchase('Cena alle 20:00.'), false);
});

test('Guide: la riga esaurita va in fondo, col badge e senza prezzo online', () => {
  const row = (slug: string, price: string) =>
    `<tr><td>${slug}</td><td>zona</td><td>${price}</td><td><a href="${capodannoEventPath(slug, 'it')}">Confermato 2027</a></td></tr>`;
  const html = `<table><tbody>${row('capodanno-alcatraz-milano', '40 EUR online')}${row('capodanno-pineta-milano', '48 EUR online')}</tbody></table>`;
  const out = markSoldOutGuideRows(html, 'it');
  assert.ok(out.indexOf('pineta') < out.indexOf('alcatraz'));
  assert.doesNotMatch(out, /40 EUR online/);
  assert.match(out, /48 EUR online/);
  assert.equal((out.match(/Confermato 2027/g) || []).length, 1);
});
