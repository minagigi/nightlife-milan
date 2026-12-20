/**
 * Locali rimossi dal sito su richiesta legale: le loro pagine non esistono più
 * nel codice (nessun flag a runtime, nessun contenuto conservato) e ogni URL
 * pubblico che spariva risponde con un redirect permanente 308 verso la pagina
 * equivalente, in tutte le 35 lingue.
 *
 * 9 dicembre 2026 — diffida ricevuta per un locale della zona Arco della Pace:
 * rimossa la scheda del locale, l'evento di Capodanno, le 5 serate settimanali,
 * le 17 date di dicembre, le immagini e ogni citazione nelle guide. Qui resta
 * solo il minimo indispensabile a riconoscere i vecchi indirizzi, che
 * continuano ad arrivare da Google e dai link esterni.
 *
 * - gli slug del locale entrano in LEGACY_UNLISTED_CLUB_SET
 *   (lib/i18n/localizedSlugs35.ts) -> hub /clubs localizzato;
 * - gli slug degli eventi passano da resolveLegacyOrExpiredEventRedirect
 *   -> hub Capodanno localizzato per le varianti NYE 2027, hub /events
 *   localizzato per le serate settimanali e le date di dicembre.
 */

/**
 * Radice dello slug della scheda rimossa. I suffissi di città (-milano, -milan,
 * ...) sono già normalizzati da isLegacyUnlistedClubSlug, quindi la radice
 * copre da sola tutte le varianti storiche dell'URL del locale.
 */
export const REMOVED_VENUE_CLUB_SLUGS: readonly string[] = [
  'dazi',
  'dazi-arco-della-pace',
  'dazi-piazza-sempione',
  'teatro-giorgio-gaber',
  'teatro-lirico-giorgio-gaber',
  'teatro-nazionale',
];

/**
 * Lo stesso identificativo come token di uno slug di evento: copre le 5 serate
 * settimanali (dazi-wednesday-*, dazi-thursday-*, dazi-friday-*,
 * dazi-saturday-*, dazi-sunday-*), le 17 date dicembre 2026
 * (dazi-thu|fri|sat|sun-...-2026-12-xx), le 35 varianti localizzate
 * dell'evento di Capodanno (capodanno-dazi-..., nye-dazi-..., ...) e gli URL
 * storici dei teatri rimossi su diffida in tutte le 35 lingue.
 * Nessun altro slug del catalogo attivo contiene questi token.
 */
const REMOVED_VENUE_EVENT_TOKEN_RE =
  /(?:^|-)(?:dazi|teatro-giorgio-gaber|teatro-lirico-giorgio-gaber|teatro-nazionale)(?:-|$)/i;

export function isRemovedVenueEventSlug(slug: string | null | undefined): boolean {
  if (!slug) return false;
  return REMOVED_VENUE_EVENT_TOKEN_RE.test(slug.trim().toLowerCase());
}
