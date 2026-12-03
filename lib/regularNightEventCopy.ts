import { getRegularNightBookingCopy35 } from '@/lib/i18n/regularNightBookingCopy35';
import type { OctoberEventCopy, OctoberEventRecord } from '@/lib/october-events/types';
import type { LocaleCode } from '@/lib/i18n/locales';
import { classifyInventoryEvent, isXceedSaleUrl } from '@/lib/regularNights';

/** Serata regolare venduta da nessuno online: si prenota con noi, senza biglietto. */
export function isBookingOnlyInventoryNight(event: OctoberEventRecord): boolean {
  if (classifyInventoryEvent(event) !== 'regular') return false;
  return !(event.affiliateStatus === 'verified' && isXceedSaleUrl(event.affiliateUrl));
}

/** Posizioni fisse del modello evento (8 sezioni, 25 domande). */
const PRICE_SECTION = 4;
const PLANNING_SECTION = 7;
const FAQ_WHERE_TO_BUY = 5;
const FAQ_TICKET_INCLUDES_DRINK = 8;
const FAQ_AFTER_PURCHASE = 13;
const FAQ_REFUNDS = 24;

/**
 * Le pagine delle serate regolari non parlano di acquisto: il modello comune resta
 * intatto (serve a concerti, Capodanno ed eventi speciali), qui si cambia solo la vista.
 */
export function applyRegularNightCopy(
  copy: OctoberEventCopy,
  event: OctoberEventRecord,
  locale: LocaleCode,
): OctoberEventCopy {
  if (classifyInventoryEvent(event) !== 'regular') return copy;
  if (copy.sections.length !== 8 || copy.faqs.length !== 25) return copy;
  const r = getRegularNightBookingCopy35(locale);
  const named = (tpl: string) => tpl.replace('{event}', () => event.officialName);
  // Cinese: punto a tutta larghezza e nessuno spazio tra le frasi.
  const how = locale === 'zh'
    ? `${r.lead}${r.before23}。${r.after2230}。`
    : `${r.lead} ${r.before23}. ${r.after2230}.`;
  const headings = { ...copy.headings, booking: named(r.bookHeading) };
  const withPriceHeading = copy.sections.map((section, i) =>
    i === PRICE_SECTION ? { ...section, heading: named(r.priceHeading) } : section,
  );
  // Con il link Xceed il biglietto esiste e lo vende Xceed: restano le risposte sull'acquisto.
  if (!isBookingOnlyInventoryNight(event)) return { ...copy, headings, sections: withPriceHeading };
  return {
    ...copy,
    headings,
    sections: withPriceHeading.map((section, i) => {
      if (i === PLANNING_SECTION) return { heading: r.ariaLabel, body: how };
      return section;
    }),
    faqs: copy.faqs
      .map((faq, i) => {
        if (i === FAQ_WHERE_TO_BUY) return { question: named(r.faqHow), answer: how };
        if (i === FAQ_AFTER_PURCHASE) return { question: r.faqSell, answer: r.lead };
        return faq;
      })
      .filter((_, i) => i !== FAQ_TICKET_INCLUDES_DRINK && i !== FAQ_REFUNDS),
  };
}
