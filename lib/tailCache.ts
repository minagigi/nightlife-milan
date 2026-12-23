/**
 * Pagine «di coda»: servite dalla cache CDN invece che dalla cache ISR.
 *
 * Perché (misurato il 23 dic 2026 con `vercel metrics`): a ogni deploy Vercel riparte con la
 * cache ISR vuota e la prima visita di ogni pagina si paga come scrittura. In 7 giorni
 * 57.801 pagine × ~100 deploy = 1.000.239 scritture, circa la metà della spesa del sito.
 * Sulle schede evento solo il 7% delle richieste ritrovava la copia salvata.
 *
 * Restano ISR le pagine che si rileggono davvero (italiano e inglese non passate) e ogni pagina
 * aperta con parametri nell'indirizzo (annunci: gclid, fbclid, utm): resa a richiesta, i parametri
 * del primo visitatore finirebbero nella copia comune. Resta ISR in ogni lingua anche la pagina madre di Capodanno: pesa
 * il 5-6% delle scritture ma generarla da zero costa fino a 9 secondi. L'indirizzo pubblico e il
 * contenuto non cambiano mai.
 */
import { resolveCapodannoCategoryIdByLocalizedSlug } from '@/lib/capodanno/routes';
import { enabledLocaleCodes } from '@/lib/i18n/locales';

export const TAIL_SEGMENT = 'coda';

/** Lingue che restano in ISR: raccolgono circa tre quarti delle letture utili. */
export const ISR_LOCALES: ReadonlySet<string> = new Set(['it', 'en']);

/** Pagine madri di Capodanno che restano in ISR in tutte le lingue (id di lib/capodanno/routes). */
export const ISR_CAPODANNO_CATEGORIES: ReadonlySet<string> = new Set(['capodanno-2027']);

/** Sottopagine fisse di /events: hanno una pagina loro, non passano da [slug]. */
export const EVENTS_STATIC_CHILDREN: ReadonlySet<string> = new Set([
  '18-plus',
  '21-plus',
  'best',
  'halloween-2026',
  'international',
  'october-2026',
  'past',
  'special',
  'this-week',
  'tonight',
  'university-erasmus',
]);

const DAY_MS = 86_400_000;
/** Una serata finisce la mattina dopo: due giorni di margine prima di considerarla passata. */
const PAST_MARGIN_MS = 2 * DAY_MS;

const TAIL_ROUTE_RE = /^\/([a-z]{2,3})\/(events|guides|clubs)\/([^/]+)\/?$/;
const TAIL_DIRECT_RE = new RegExp(`^/(?:[a-z]{2,3}/)?${TAIL_SEGMENT}(?:/|$)`, 'i');
const LOCALES_SET: ReadonlySet<string> = new Set<string>(enabledLocaleCodes);

/** Data scritta nello slug (AAAA-MM-GG oppure GG-MM-AAAA), in millisecondi UTC. */
export function slugDateMs(slug: string): number | null {
  const iso = slug.match(/(?<!\d)(20\d{2})-(\d{2})-(\d{2})(?!\d)/);
  const eu = iso ? null : slug.match(/(?<!\d)(\d{2})-(\d{2})-(20\d{2})(?!\d)/);
  const parts = iso ? [iso[1], iso[2], iso[3]] : eu ? [eu[3], eu[2], eu[1]] : null;
  if (!parts) return null;
  const [y, m, d] = parts.map(Number);
  if (m < 1 || m > 12 || d < 1 || d > 31) return null;
  return Date.UTC(y, m - 1, d);
}

/**
 * Percorso interno della gemella dinamica, oppure null se la pagina resta in ISR.
 * `internalPath` è il percorso già tradotto in rotta interna (/<lingua>/events/<slug>).
 */
export function tailPathFor(internalPath: string, search = '', nowMs = Date.now()): string | null {
  const match = internalPath.match(TAIL_ROUTE_RE);
  if (!match) return null;
  const [, locale, kind, slug] = match;
  if (!LOCALES_SET.has(locale)) return null;
  if (kind === 'events' && EVENTS_STATIC_CHILDREN.has(slug)) return null;
  if (kind === 'events' && ISR_CAPODANNO_CATEGORIES.has(resolveCapodannoCategoryIdByLocalizedSlug(slug, locale) ?? '')) return null;
  const params = new URLSearchParams(search);
  params.delete('_rsc');
  if (params.size > 0) return null;
  if (ISR_LOCALES.has(locale)) {
    if (kind !== 'events') return null;
    const dateMs = slugDateMs(slug);
    if (dateMs === null || nowMs - dateMs <= PAST_MARGIN_MS) return null;
  }
  return `/${locale}/${TAIL_SEGMENT}/${kind}/${slug}`;
}

/** Durata nella CDN: guide un giorno, eventi e locali mezz'ora (come il revalidate di prima). */
export function tailCdnCacheControl(tailPath: string): string {
  const [fresh, stale] = tailPath.split('/')[3] === 'guides' ? [86_400, 86_400] : [1_800, 3_600];
  return `public, s-maxage=${fresh}, stale-while-revalidate=${stale}`;
}

/** Indirizzo pubblico di chi apre a mano /xx/coda/…: la rotta interna non deve avere un URL suo. */
export function publicPathFromTail(pathname: string): string | null {
  if (!TAIL_DIRECT_RE.test(pathname)) return null;
  return pathname.replace(new RegExp(`/${TAIL_SEGMENT}(?=/|$)`, 'i'), '') || '/';
}
