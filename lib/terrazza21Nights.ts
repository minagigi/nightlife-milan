import { getTerrazza21BookingCopy35 } from '@/lib/i18n/terrazza21BookingCopy35';
import type { LocaleCode } from '@/lib/i18n/locales';
import type { OctoberEventCopy, OctoberEventOffer, OctoberEventRecord } from '@/lib/october-events/types';

/**
 * Solo Terrazza Duomo 21, serate regolari (ordine dell'utente, 3 dic 2026): «solo per
 * terrazza duomo 21 togli i biglietti singoli. Lascia le prenotazioni e tavoli, esponi
 * i prezzi». Capodanno, eventi speciali e tutti gli altri locali restano come sono.
 */
const TERRAZZA21_VENUE_ID = 'v-terrazza21';
const TERRAZZA21_WEEKLY_CLUB_SLUG = 'terrazza21';

/** Foto vere di Terrazza Duomo 21 e del piano MA.RE, stesso palazzo. */
export const TERRAZZA21_ASSET_KEYS: [string, string, string, string] = [
  'terrazza-duomo-21-real-01',
  'terrazza-duomo-21-real-02',
  'terrazza-mare-5f-real-03',
  'terrazza-mare-5f-real-04',
];

const NOT_REGULAR_RE =
  /capodanno|\bnye\b|new year|veglione|silvest|natale|christmas|xmas|immacolata|ambr[oeu]+[gs]|halloween|thanksgiving|epifania|epiphany|befana|valentin|carneval|carnival|ferragosto|pasqu|easter/i;

type InventoryNight = Pick<OctoberEventRecord, 'id' | 'officialName' | 'startISO' | 'venue'> & {
  halloween?: boolean;
};

export function isTerrazza21RegularNight(event: InventoryNight | null | undefined): boolean {
  if (!event || event.venue?.id !== TERRAZZA21_VENUE_ID) return false;
  if (event.halloween || (event.startISO || '').slice(5, 10) === '12-31') return false;
  return !NOT_REGULAR_RE.test(`${event.id} ${event.officialName}`);
}

export function isTerrazza21Weekly(weekly: { clubSlug: string }): boolean {
  return weekly.clubSlug === TERRAZZA21_WEEKLY_CLUB_SLUG;
}

/** Biglietto singolo di una serata regolare di Terrazza 21: si espone il prezzo, non si vende. */
export function isTerrazza21SingleTicket(
  event: InventoryNight | null | undefined,
  offer: Pick<OctoberEventOffer, 'category'>,
): boolean {
  return offer.category !== 'table' && isTerrazza21RegularNight(event);
}

/** «From €300 to €1,200» -> «300-1200 €» nella lingua della pagina; senza cifre resta il testo. */
export function terrazza21PriceLabel(raw: string, locale: string, fromLabel: string): string {
  const amounts = (raw.match(/€\s?[\d.,]+/g) || []).map((m) => Number(m.replace(/[^\d]/g, '')));
  if (amounts.length === 0) return raw;
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  return amounts.length > 1
    ? money.formatRange(amounts[0], amounts[1])
    : `${fromLabel} ${money.format(amounts[0])}`;
}

/** Posizioni fisse del modello evento (8 sezioni, 25 domande). */
const PRICE_SECTION = 4;
const PLANNING_SECTION = 7;
const FAQ_WHERE_TO_BUY = 5;
const FAQ_ENTRY_PRICE = 6;
const FAQ_WHY_CHEAPER_TICKETS = 7;
const FAQ_TICKET_INCLUDES_DRINK = 8;
const FAQ_TABLE_PRICE = 10;
const FAQ_AFTER_PURCHASE = 13;
const FAQ_REFUNDS = 24;

/** Al posto dei testi sull'acquisto del biglietto: come si prenota e i prezzi. */
export function applyTerrazza21Copy(
  copy: OctoberEventCopy,
  event: OctoberEventRecord,
  locale: LocaleCode,
): OctoberEventCopy {
  if (!isTerrazza21RegularNight(event)) return copy;
  if (copy.sections.length !== 8 || copy.faqs.length !== 25) return copy;
  const r = getTerrazza21BookingCopy35(locale);
  const named = (tpl: string) => tpl.replace('{event}', () => event.officialName);
  // Cinese: punto a tutta larghezza e nessuno spazio tra le frasi.
  const how = locale === 'zh'
    ? `${r.lead}${r.before23}。${r.after2230}。`
    : `${r.lead} ${r.before23}. ${r.after2230}.`;
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  // Prezzi esposti tutti, ingresso e tavolo: il testo comune riportava solo il biglietto.
  const prices = event.offers
    .filter((offer) => offer.price !== null && offer.availability === 'available')
    .map((offer) => `${offer.name}: ${money.format(offer.price as number)}`)
    .join(' · ');
  return {
    ...copy,
    headings: { ...copy.headings, booking: named(r.bookHeading) },
    sections: copy.sections.map((section, i) => {
      if (i === PRICE_SECTION) return { heading: named(r.priceHeading), body: prices || section.body };
      if (i === PLANNING_SECTION) return { heading: r.ariaLabel, body: how };
      return section;
    }),
    faqs: copy.faqs
      .map((faq, i) => {
        if (i === FAQ_WHERE_TO_BUY) return { question: named(r.faqHow), answer: how };
        if (prices && (i === FAQ_ENTRY_PRICE || i === FAQ_TABLE_PRICE)) return { ...faq, answer: prices };
        if (i === FAQ_AFTER_PURCHASE) return { question: r.faqSell, answer: r.lead };
        return faq;
      })
      .filter((_, i) => ![FAQ_WHY_CHEAPER_TICKETS, FAQ_TICKET_INCLUDES_DRINK, FAQ_REFUNDS].includes(i)),
  };
}
