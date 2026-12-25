/**
 * Feed prodotti delle serate per il catalogo Meta «Nightlife Milan - Serate» (22 dic 2026,
 * Luigi: «voglio che ci siano tutte le serate e i capodanni in 2 cataloghi diversi»).
 *
 * Fonti: eventi con data (`lib/octoberEvents.ts`) e serate settimanali (`lib/eventsConfig.ts`), le stesse
 * delle pagine evento. Capodanno escluso: ha il suo feed (`lib/googleMerchantFeed.ts`).
 * - Offerte vendute dal nostro checkout: una riga per offerta, con lo stesso id del carrello (`xceed:<evento>:<n>`),
 *   così Meta abbina carrelli e acquisti al prodotto.
 * - Altre serate: una riga per serata con il prezzo di partenza.
 * Prezzo = totale con la fee del 20%; solo i biglietti venduti su Xceed restano al prezzo di Xceed.
 */
import { isSoldOutClub } from '@/lib/soldOutVenues';
import { weeklyEvents, type WeeklyEvent } from '@/lib/eventsConfig';
import { buildMerchantFeedItems, getMerchantFeedBaseUrl, type MerchantFeedItem } from '@/lib/googleMerchantFeed';
import { getLocalizedDir35 } from '@/lib/i18n/dirTokens35';
import { getLocalizedEventSlug35 } from '@/lib/i18n/localizedSlugs35';
import { localePrefix } from '@/lib/i18n/locales';
import { OCTOBER_EVENTS_INVENTORY } from '@/lib/octoberEvents';
import { octoberEventCanonical } from '@/lib/octoberEventSeo';
import type { OctoberEventOffer, OctoberEventRecord } from '@/lib/october-events/types';
import { isRemovedVenueEventSlug } from '@/lib/removedVenues';
import {
  computeSinglePassPrice,
  getConfirmedSkusForInventoryEvent,
  getSkuFeeRate,
  isCapodannoInventoryEvent,
  isXceedOnlyTicketOffer,
} from '@/lib/single-pass/catalog';
import { isTemporarilyHiddenEventRecord } from '@/lib/temporarilyHiddenVenues';

/** Luigi, 23 nov 2026: gli eventi «Open Wine» non si promuovono su nessun canale. */
const OPEN_WINE_RE = /open\s*wine/i;
const DAYS_IT = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const SUMMER_MONTHS = new Set([5, 6, 7, 8]);
/** Sotto questa cifra è un diritto di lista, non il prezzo della serata. */
const MIN_PRICE_EUR = 5;

const venueKey = (id: string): string => id.replace(/^v-/, '').replace(/[^a-z0-9]/gi, '').toLowerCase();
const squash = (value: string): string => value.replace(/\s+/g, ' ').trim();
const absolute = (base: string, src: string): string => (/^https?:/i.test(src) ? src : `${base}${src}`);

function clip(value: string, max: number): string {
  if (value.length <= max) return value;
  const cut = value.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), max / 2)).trim()}…`;
}

function romeDay(iso: string): { date: string; weekday: number } {
  const d = new Date(iso);
  return {
    date: new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', weekday: 'short', day: 'numeric', month: 'short' }).format(d),
    weekday: new Date(`${new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(d)}T12:00:00Z`).getUTCDay(),
  };
}

/** Primo prezzo in euro scritto in un listino («From €15», «€22 per person»); 0 se non c'è. */
export function firstEuro(raw?: string): number {
  const match = /€\s?(\d{1,3}(?:[.,]\d{3})+|\d+)|(\d{1,3}(?:[.,]\d{3})+|\d+)\s?€/.exec(raw || '');
  return match ? Number((match[1] || match[2]).replace(/[.,]/g, '')) : 0;
}

type Price = { cents: number; label: string; table: boolean };

const withFee = (eur: number): number =>
  computeSinglePassPrice(Math.round(eur * 100), 1, getSkuFeeRate({ venueId: 'club-event' })).unitTotalCents;

function cheapest(event: OctoberEventRecord): Price | null {
  const open = (o: OctoberEventOffer) =>
    o.availability === 'available' && !o.audience && typeof o.price === 'number' && o.price >= MIN_PRICE_EUR;
  const lowest = (table: boolean) =>
    event.offers
      .filter((o) => open(o) && (o.category === 'table') === table)
      .sort((a, b) => (a.price || 0) - (b.price || 0))[0];
  // Super G vende online solo tavoli.
  const ticket = event.venue.id.startsWith('v-super-g-') ? undefined : lowest(false);
  const offer = ticket || lowest(true);
  if (!offer?.price) return null;
  const xceed = Boolean(ticket) && event.affiliateStatus === 'verified' && isXceedOnlyTicketOffer(event, offer);
  return {
    cents: xceed ? Math.round(offer.price * 100) : withFee(offer.price),
    label: ticket ? 'Ingresso' : 'Tavolo',
    table: !ticket,
  };
}

export function weeklyPrice(pricing: WeeklyEvent['pricing']): Price | null {
  const { club, aperitif = '', tables } = pricing;
  const entry = firstEuro(club);
  if (entry >= MIN_PRICE_EUR) return { cents: withFee(entry), label: 'Ingresso', table: false };
  // Il coperto («cover €10») non è il prezzo della serata: lì vale il tavolo.
  const food = /cover/i.test(aperitif) ? 0 : firstEuro(aperitif);
  if (food >= MIN_PRICE_EUR) {
    // Il cocktail si paga al banco: nessuna fee nostra.
    if (/cocktails? from|drinks|cicchetti|spritz/i.test(aperitif)) return { cents: food * 100, label: 'Cocktail', table: false };
    return { cents: withFee(food), label: 'Aperitivo o cena', table: false };
  }
  const table = firstEuro(tables);
  if (table < MIN_PRICE_EUR) return null;
  return { cents: withFee(table), label: /€\s?\d+\s?\/\s?pax/i.test(tables) ? 'Posto al tavolo' : 'Tavolo', table: true };
}

/** Luigi: 55 Milano si propone solo il sabato (e a Capodanno, che ha il suo catalogo). */
const only55Saturday = (key: string, weekday: number): boolean => key === '55milano' && weekday !== 6;

/** Righe degli eventi con data scelti da `include`; `covered` = locale e giorno della settimana già presenti. */
function datedItems(
  nowMs: number,
  section: string,
  include: (event: OctoberEventRecord) => boolean,
): { items: MerchantFeedItem[]; covered: Set<string> } {
  const base = getMerchantFeedBaseUrl();
  const items: MerchantFeedItem[] = [];
  const covered = new Set<string>();

  for (const event of OCTOBER_EVENTS_INVENTORY.events) {
    const endMs = Date.parse(event.endISO || '') || Date.parse(event.startISO) + 8 * 3600_000;
    if (endMs <= nowMs || event.excluded || event.sourceConflict || event.admissionStatus === 'sold_out') continue;
    if (isSoldOutClub(event.venue.id)) continue;
    if (!include(event) || isTemporarilyHiddenEventRecord(event)) continue;
    if (OPEN_WINE_RE.test(`${event.officialName} ${event.shortName || ''}`)) continue;

    const day = romeDay(event.startISO);
    if (only55Saturday(venueKey(event.venue.id), day.weekday)) continue;
    const skus = getConfirmedSkusForInventoryEvent(event.id, nowMs).filter((s) => s.basePriceCents >= MIN_PRICE_EUR * 100);
    const from = cheapest(event);
    if (!skus.length && !from) continue;
    covered.add(`${venueKey(event.venue.id)}|${day.weekday}`);

    const name = squash(event.officialName);
    const head = `${name} @ ${squash(event.venue.name)} · ${day.date}`;
    const about = [
      `${head}${event.doorTime ? `, dalle ${event.doorTime}` : ''}.`,
      event.genres.length ? `Musica: ${event.genres.join(', ')}.` : '',
      event.age ? `Età: ${event.age}.` : '',
      squash(event.venue.address || ''),
    ].filter(Boolean).join(' ');
    const common = {
      link: octoberEventCanonical(event, 'it'),
      imageLink: absolute(base, event.image.src),
      availability: 'in_stock' as const,
      expirationDate: new Date(endMs).toISOString(),
      genre: event.genres.join(', '),
      venueId: venueKey(event.venue.id),
      eventSlug: event.id,
      itemGroupId: event.id,
    };
    // Se i biglietti si comprano solo su Xceed, l'ingresso è una riga a parte con il prezzo di partenza.
    if (from && !(from.table && skus.length) && !skus.some((s) => s.category === 'club-entry')) {
      items.push({
        ...common,
        id: `night:${event.id}`,
        title: clip(`${head} – ${from.label}`, 150),
        description: clip(`${about} ${from.label} a partire da questo prezzo.`, 5000),
        priceCents: from.cents,
        productType: `${section} > ${event.venue.name} > ${from.label}`,
        category: from.table ? 'vip-table-full' : 'club-entry',
      });
    }
    for (const sku of skus) {
      const label = sku.category === 'vip-table-full' ? 'Tavolo VIP' : 'Ingresso';
      const offerName = squash(sku.titleIt.replace(`${event.officialName} · `, ''));
      items.push({
        ...common,
        id: sku.id,
        title: clip(`${head} – ${offerName}`, 150),
        description: clip(`${about} ${label}: ${offerName}. Prezzo comprensivo della fee di servizio Nightlife Milan.`, 5000),
        priceCents: computeSinglePassPrice(sku.basePriceCents, 1, getSkuFeeRate(sku)).unitTotalCents,
        productType: `${section} > ${event.venue.name} > ${label}`,
        category: sku.category,
      });
    }
  }
  return { items, covered };
}

/**
 * Feste di Capodanno che esistono solo come eventi con data (après-ski del 31/12 dei Super G, Pre-NYE di The Box):
 * gli altri Capodanno hanno già i loro pacchetti nel feed di `lib/googleMerchantFeed.ts`.
 */
const isDatedOnlyNye = (event: OctoberEventRecord): boolean =>
  isCapodannoInventoryEvent(event) &&
  (event.venue.id.startsWith('v-super-g-') || event.id === 'alessandro-thebox-20261230');

/** Catalogo Meta «Nightlife Milan - Capodanno»: pacchetti del Merchant Center più le feste con data. */
export function buildCapodannoCatalogItems(nowMs = Date.now()): MerchantFeedItem[] {
  return [...buildMerchantFeedItems(nowMs), ...datedItems(nowMs, 'Capodanno 2027', isDatedOnlyNye).items];
}

export function buildNightsFeedItems(nowMs = Date.now()): MerchantFeedItem[] {
  const base = getMerchantFeedBaseUrl();
  const { items, covered } = datedItems(nowMs, 'Serate', (event) => !isCapodannoInventoryEvent(event));

  const summer = SUMMER_MONTHS.has(new Date(nowMs).getMonth());
  for (const ev of weeklyEvents) {
    if (isSoldOutClub(ev.clubSlug)) continue;
    if (only55Saturday(venueKey(ev.clubSlug), ev.dayOfWeek)) continue;
    if (covered.has(`${venueKey(ev.clubSlug)}|${ev.dayOfWeek}`)) continue;
    if ((ev.seasonalSummerOnly || /\(Summer Season/i.test(ev.name)) && !summer) continue;
    if (isRemovedVenueEventSlug(ev.eventSlug) || isRemovedVenueEventSlug(ev.clubSlug)) continue;
    if (OPEN_WINE_RE.test(`${ev.name} ${ev.pricing.aperitif || ''}`)) continue;
    const price = weeklyPrice(ev.pricing);
    if (!price) continue;
    const when = `ogni ${DAYS_IT[ev.dayOfWeek]}`;
    items.push({
      id: `weekly:${ev.id}`,
      title: clip(`${squash(ev.name)} @ ${squash(ev.clubName)} · ${when} – ${price.label}`, 150),
      description: clip(`${squash(ev.description.it)} ${price.label} a partire da questo prezzo.`, 5000),
      link: `${base}${localePrefix('it')}/${getLocalizedDir35('events', 'it')}/${getLocalizedEventSlug35(`${ev.clubSlug}-${ev.day}-${ev.eventSlug}`, 'it')}`,
      imageLink: absolute(base, ev.image),
      availability: 'in_stock',
      priceCents: price.cents,
      expirationDate: null,
      productType: `Serate > ${ev.clubName} > ${price.label}`,
      genre: ev.genres.join(', '),
      venueId: venueKey(ev.clubSlug),
      category: price.table ? 'vip-table-full' : 'club-entry',
      eventSlug: ev.id,
      itemGroupId: `weekly:${ev.id}`,
    });
  }
  return items;
}
