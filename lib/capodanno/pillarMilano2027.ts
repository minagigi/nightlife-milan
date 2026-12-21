/**
 * Pagina pilastro «Capodanno Milano 2027» (17 dic 2026).
 *
 * L'unica pagina del sito pensata per le ricerche di testa «capodanno milano»,
 * «capodanno milano 2027», «capodanno a milano» e «cenone capodanno milano» e'
 * l'hub master gia' esistente (`capodannoPath(locale)`, in italiano
 * `/it/eventi/eventi-capodanno-milano-2027`). Qui vivono:
 *  - le ancore dei link interni, variate per pagina con un hash stabile dello
 *    slug, cosi' guide, schede evento e hub di categoria non ripetono lo stesso
 *    testo del link ovunque;
 *  - i numeri della guida editoriale della pilastro, calcolati dagli stessi dati
 *    delle schede evento (`getCapodannoEventsForMode`), mai scritti a mano.
 */
import type { CapodannoEventItem } from '@/lib/capodannoEvents';
import { getCapodannoMasterSeo35 } from '@/lib/capodanno/capodannoMasterSeo35';
import { isSoldOutPricesVisibleNye, isWhatsAppOnlyReopenedNye } from '@/lib/capodanno/soldOutPricesVisibleNye';

export const CAPODANNO_PILLAR_ANCHORS_IT: readonly string[] = [
  'Capodanno Milano 2027',
  'Tutti gli eventi di Capodanno a Milano',
  'La guida completa al Capodanno a Milano',
  'Cenoni e feste di Capodanno a Milano',
  'Il Capodanno 2027 a Milano, locale per locale',
  'Tutte le serate del 31 dicembre a Milano',
  'Prezzi e posti liberi per il Capodanno a Milano',
  'Il confronto tra i Capodanni di Milano',
];

export const CAPODANNO_PILLAR_LEADS_IT: readonly string[] = [
  'Stai ancora scegliendo dove passare il 31?',
  'Cerchi un’alternativa con cenone, discoteca o piazza gratis?',
  'Prezzi, zone e formule di tutti i locali sono raccolti in una pagina sola.',
  'Prima di prenotare, guarda tutte le feste della città.',
  'Le feste del 31 dicembre si scelgono meglio una accanto all’altra.',
  'Vuoi vedere cosa offre il resto di Milano a Capodanno?',
];

function stableHash(seed: string): number {
  let h = 5381;
  for (let i = 0; i < seed.length; i += 1) {
    h = ((h << 5) + h + seed.charCodeAt(i)) >>> 0;
  }
  return h;
}

export type CapodannoPillarLink = Readonly<{
  /** Frase che precede il link (solo italiano; stringa vuota nelle altre lingue). */
  lead: string;
  anchor: string;
}>;

/**
 * Testo del link verso la pilastro per una pagina, scelto in modo stabile dallo
 * slug della pagina che linka. In italiano 8 ancore x 6 frasi; nelle altre
 * lingue si alternano le due etichette gia' tradotte della pilastro.
 */
export function getCapodannoPillarLink(locale: string, seed: string): CapodannoPillarLink {
  const h = stableHash(seed || 'capodanno');
  if (locale === 'it') {
    return {
      lead: CAPODANNO_PILLAR_LEADS_IT[h % CAPODANNO_PILLAR_LEADS_IT.length],
      anchor: CAPODANNO_PILLAR_ANCHORS_IT[(h >>> 3) % CAPODANNO_PILLAR_ANCHORS_IT.length],
    };
  }
  const seo = getCapodannoMasterSeo35(locale);
  return { lead: '', anchor: (h % 2 === 0 ? seo.metaTitle : seo.h1) || seo.footerAnchor };
}

/* ------------------------------------------------------------------------- */
/* Numeri della guida pilastro (italiano)                                     */
/* ------------------------------------------------------------------------- */

const MOUNTAIN_SLUG_RE = /(baita|super-g|zangola|livigno|bormio|campiglio|cortina|cervinia|courmayeur|aprica|valmalenco)/;
const UNAVAILABLE_TIER_RE = /(esaurit|chiuso|sold\s*out|non disponibil)/i;

/**
 * Schede che raccontano la stessa serata di un'altra (alias storici di Beach Garden)
 * o un'altra notte (Capodanno Ortodosso del 13 gennaio): restano online ma non
 * entrano nei conteggi e negli esempi della guida del 31 dicembre.
 */
const PILLAR_EXCLUDED_SLUGS: ReadonlySet<string> = new Set([
  'capodanno-mood-live-milano',
  'capodanno-le-jardin-milano-idroscalo',
  'capodanno-ortodosso-justme-milano',
]);

/**
 * Evento prenotabile per il 31: aperto, non esaurito e, se non e' una piazza,
 * con almeno una formula a prezzo esposto e non segnata esaurita o chiusa.
 */
export function isBookableCapodannoEvent(ev: CapodannoEventItem): boolean {
  if (
    PILLAR_EXCLUDED_SLUGS.has(ev.slug) ||
    ev.closedForNye ||
    ev.soldOutForNye ||
    isSoldOutPricesVisibleNye(ev.slug) ||
    isWhatsAppOnlyReopenedNye(ev.slug)
  ) {
    return false;
  }
  if (ev.category === 'piazza') return true;
  return ev.tiersIt.some(
    (t) => /\d/.test(t.price) && !UNAVAILABLE_TIER_RE.test(`${t.label} ${t.price}`),
  );
}

export type CapodannoPillarTypeKey =
  | 'discoteche'
  | 'cenone'
  | 'rooftop'
  | 'piazza'
  | 'over30'
  | 'techno'
  | 'famiglie'
  | 'latino'
  | 'montagna';

export type CapodannoPillarTypeRow = Readonly<{
  key: CapodannoPillarTypeKey;
  /** Id della pagina di categoria Capodanno, oppure null se si linka la scheda o un altro hub. */
  categoryId: string | null;
  count: number;
  /** Prezzo di listino piu' basso tra gli eventi prenotabili con prezzo esposto (0 = gratis, null = su richiesta). */
  minPriceEur: number | null;
  examples: readonly CapodannoEventItem[];
}>;

const TYPE_DEFS: ReadonlyArray<{
  key: CapodannoPillarTypeKey;
  categoryId: string | null;
  match: (ev: CapodannoEventItem) => boolean;
}> = [
  { key: 'discoteche', categoryId: 'capodanno-discoteche-milano', match: (ev) => ev.subCategories.includes('capodanno-discoteche-milano') },
  { key: 'cenone', categoryId: 'capodanno-locali-cenone-milano', match: (ev) => ev.subCategories.includes('capodanno-locali-cenone-milano') },
  { key: 'rooftop', categoryId: 'capodanno-rooftop-milano', match: (ev) => ev.subCategories.includes('capodanno-rooftop-milano') },
  { key: 'piazza', categoryId: 'capodanno-in-piazza', match: (ev) => ev.category === 'piazza' },
  { key: 'over30', categoryId: 'capodanno-over-30-40-milano', match: (ev) => ev.subCategories.includes('capodanno-over-30-40-milano') },
  { key: 'techno', categoryId: 'capodanno-techno-elettronica-milano', match: (ev) => ev.subCategories.includes('capodanno-techno-elettronica-milano') },
  { key: 'famiglie', categoryId: 'capodanno-famiglie-bambini-milano', match: (ev) => ev.subCategories.includes('capodanno-famiglie-bambini-milano') },
  { key: 'latino', categoryId: 'capodanno-latino-reggaeton-hiphop-milano', match: (ev) => ev.subCategories.includes('capodanno-latino-reggaeton-hiphop-milano') },
  { key: 'montagna', categoryId: null, match: (ev) => MOUNTAIN_SLUG_RE.test(ev.slug) },
];

function minPrice(list: readonly CapodannoEventItem[]): number | null {
  if (list.length > 0 && list.every((ev) => ev.category === 'piazza')) return 0;
  const priced = list.filter((ev) => ev.priceFromEur > 0).map((ev) => ev.priceFromEur);
  return priced.length ? Math.min(...priced) : null;
}

export type CapodannoPillarDinner = { event: CapodannoEventItem; priceEur: number };

const DINNER_TIER_RE = /(cen[ao]|dinner|gala)/i;
const NOT_ADULT_DINNER_RE = /(bambin|kids|mantenimento|supplemento|camera|dopocena|after)/i;

/**
 * Prezzo di listino del cenone (adulti) letto dalla tabella formule della scheda:
 * il `priceFromEur` di un club e' spesso l'ingresso dopocena, non la cena.
 */
export function dinnerPriceEur(ev: CapodannoEventItem): number | null {
  const prices = ev.tiersIt
    .filter((t) => DINNER_TIER_RE.test(t.label) && !NOT_ADULT_DINNER_RE.test(t.label))
    .map((t) => {
      const m = t.price.replace(/\./g, '').match(/(\d{2,5})/);
      return m ? Number(m[1]) : NaN;
    })
    .filter((n) => Number.isFinite(n) && n > 0);
  return prices.length ? Math.min(...prices) : null;
}

export type CapodannoPillarStats = Readonly<{
  openCount: number;
  bookableCount: number;
  freeSquaresMilan: readonly CapodannoEventItem[];
  freeSquaresLombardy: number;
  types: readonly CapodannoPillarTypeRow[];
  /** Serate a pagamento sotto i 50 euro di listino, dalla piu' economica. */
  budget: readonly CapodannoEventItem[];
  /** Cenoni a Milano con prezzo esposto nelle formule della scheda, dal piu' economico. */
  dinners: readonly CapodannoPillarDinner[];
  dinnerMedianEur: number | null;
  /** Serate in provincia e fuori Milano con prezzo esposto. */
  outsideMilan: number;
}>;

/**
 * `events` e' l'elenco del master hub nell'ordine ufficiale (partner prima):
 * gli esempi seguono quell'ordine, i prezzi vengono dai dati delle schede.
 */
export function buildCapodannoPillarStats(events: readonly CapodannoEventItem[]): CapodannoPillarStats {
  const bookable = events.filter(isBookableCapodannoEvent);
  const types: CapodannoPillarTypeRow[] = TYPE_DEFS.map((def) => {
    // Le piazze gratuite hanno una riga loro: non abbassano a «gratis» il prezzo delle altre.
    const list = bookable.filter((ev) => def.match(ev) && (def.key === 'piazza' || ev.category !== 'piazza'));
    const priced = list.filter((ev) => ev.priceFromEur > 0 || ev.category === 'piazza');
    // Cenone e famiglie: il prezzo di partenza e' quello della cena a Milano, non l'ingresso dopocena.
    const usesDinnerPrice = def.key === 'cenone' || def.key === 'famiglie';
    const dinnerMin = usesDinnerPrice
      ? list
          .filter((ev) => ev.city === 'Milano')
          .map(dinnerPriceEur)
          .filter((n): n is number => n !== null)
          .toSorted((a, b) => a - b)[0] ?? null
      : null;
    return {
      key: def.key,
      categoryId: def.categoryId,
      count: list.length,
      minPriceEur: usesDinnerPrice ? dinnerMin : minPrice(list),
      examples: priced.slice(0, 3),
    };
  }).filter((row) => row.count > 0);

  const budget = bookable
    .filter(
      (ev) =>
        ev.category !== 'piazza' &&
        ev.venueType !== 'esperienza-speciale' &&
        !/teatro/.test(ev.slug) &&
        ev.priceFromEur > 0 &&
        ev.priceFromEur < 50 &&
        ev.city === 'Milano',
    )
    .toSorted((a, b) => a.priceFromEur - b.priceFromEur);

  const dinners: CapodannoPillarDinner[] = bookable
    .filter((ev) => ev.category !== 'piazza' && ev.city === 'Milano')
    .map((ev) => ({ event: ev, priceEur: dinnerPriceEur(ev) }))
    .filter((d): d is CapodannoPillarDinner => d.priceEur !== null)
    .toSorted((a, b) => a.priceEur - b.priceEur);
  const dinnerPrices = dinners.map((d) => d.priceEur);
  const dinnerMedianEur = dinnerPrices.length ? dinnerPrices[Math.floor((dinnerPrices.length - 1) / 2)] : null;

  return {
    openCount: events.length,
    bookableCount: bookable.length,
    freeSquaresMilan: bookable.filter((ev) => ev.category === 'piazza' && ev.city === 'Milano'),
    freeSquaresLombardy: bookable.filter(
      (ev) => ev.category === 'piazza' && ev.city !== 'Milano' && !/fiaccolata/.test(ev.slug),
    ).length,
    types,
    budget,
    dinners,
    dinnerMedianEur,
    outsideMilan: bookable.filter((ev) => ev.city !== 'Milano' && ev.category !== 'piazza').length,
  };
}
