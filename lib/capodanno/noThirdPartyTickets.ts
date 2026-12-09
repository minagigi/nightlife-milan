/**
 * Capodanno: un solo metodo di pagamento, la carta sul nostro sito.
 *
 * Regola di Luigi del 9 dicembre 2026: «Per capodanno voglio che l'unico metodo di pagamento
 * e' tramite carta dal nostro sito, rimuovere tutti i link xceed per capodanno. Sempre 100%
 * del prezzo + 20% fee come per tutti gli altri eventi. Tutti seguono questa regola.»
 *
 * Vale per ogni evento chiamato Capodanno: la notte del 31 dicembre 2026 (con la coda del
 * 1 gennaio) e il Capodanno Ortodosso del 13 gennaio 2027. Nessun link di biglietteria di
 * terzi (Xceed in testa) esce dal sito, dalle guide, dai feed o dal bot WhatsApp per queste
 * date: si compra con carta su nightlifemilan.com al 100% del prezzo di listino piu' il 20%
 * di Servizio di Conciergerie & Transaction Fees, come per ogni altro evento venduto da noi.
 *
 * Le serate normali degli stessi locali (compresa la serata del 1 gennaio) restano fuori da
 * questa regola e continuano a seguire il canale deciso per loro.
 */

const ROME_PARTS = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Rome',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  hour12: false,
});

/** Giorni (ora di Roma) in cui si vende un Capodanno. */
export const CAPODANNO_ONLY_CARD_DAYS: readonly string[] = ['2026-12-31', '2027-01-13'];

/** La notte di Capodanno finisce all'alba del giorno dopo: fino alle 07:00 e' ancora Capodanno. */
const CAPODANNO_ONLY_CARD_NIGHT_TAILS: Readonly<Record<string, number>> = {
  '2027-01-01': 7,
  '2027-01-14': 7,
};

function romeDayAndHour(startISO: string): { day: string; hour: number } | null {
  const ms = Date.parse(startISO);
  if (!Number.isFinite(ms)) return null;
  const parts = ROME_PARTS.formatToParts(new Date(ms));
  const get = (type: string) => parts.find((p) => p.type === type)?.value || '';
  const day = `${get('year')}-${get('month')}-${get('day')}`;
  const hour = Number.parseInt(get('hour'), 10);
  return { day, hour: Number.isFinite(hour) ? hour : 12 };
}

/** Vero quando l'evento di quella data si vende solo con carta sul nostro sito. */
export function isCapodannoOnlyCardSaleISO(startISO: string | null | undefined): boolean {
  if (!startISO) return false;
  const parsed = romeDayAndHour(startISO);
  if (!parsed) return false;
  if (CAPODANNO_ONLY_CARD_DAYS.includes(parsed.day)) return true;
  const tail = CAPODANNO_ONLY_CARD_NIGHT_TAILS[parsed.day];
  return typeof tail === 'number' && parsed.hour < tail;
}

/** Rete di sicurezza sui nomi: un evento che si chiama Capodanno non vende mai da terzi. */
const CAPODANNO_SLUG_RE =
  /capodanno|new-?year|\bnye\b|cappuccetto-rosso|gatsby-nye|moulin-rouge-pineta|silvester|nochevieja|reveillon/i;

export function isCapodannoOnlyCardName(value: string | null | undefined): boolean {
  return typeof value === 'string' && CAPODANNO_SLUG_RE.test(value);
}

type ThirdPartyTicketingFields = {
  readonly startISO: string;
  readonly affiliateUrl: string | null;
  readonly affiliateStatus: 'verified' | 'unknown' | 'unavailable';
  readonly offers: readonly { readonly url: string | null }[];
};

/**
 * Toglie ogni biglietteria di terzi dagli eventi di Capodanno importati (inventory.json):
 * cosi' il link non ricompare nemmeno quando il cron Xceed riscrive l'inventario.
 */
export function stripCapodannoThirdPartyTicketing<T extends ThirdPartyTicketingFields>(event: T): T {
  if (!isCapodannoOnlyCardSaleISO(event.startISO)) return event;
  const hasAffiliate = event.affiliateUrl !== null || event.affiliateStatus === 'verified';
  const hasOfferUrl = event.offers.some((offer) => offer.url !== null);
  if (!hasAffiliate && !hasOfferUrl) return event;
  return {
    ...event,
    affiliateUrl: null,
    affiliateStatus: 'unavailable' as const,
    offers: event.offers.map((offer) => (offer.url === null ? offer : { ...offer, url: null })),
  };
}
