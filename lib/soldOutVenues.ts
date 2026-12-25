/**
 * Locali segnati SOLD OUT sul sito (25 dic 2026, Luigi): niente acquisto online, si passa dalla chat WhatsApp
 * del Concierge, e in ogni elenco vengono dopo tutte le serate disponibili.
 * File senza dipendenze: lo leggono anche i componenti del browser. Il Capodanno sta in
 * `lib/capodanno/soldOutPricesVisibleNye.ts`.
 */
const SOLD_OUT_CLUB_KEYS: ReadonlySet<string> = new Set([
  'playclub',
  'armani-prive',
  'volt',
  'alcatraz',
  'fabrique',
  'amnesia',
  'ceresio-7',
  'apollo',
  'church81',
  'loolapaloosa',
  'dock22',
  'radio-rooftop-bar-milano',
  'the-roof-milano',
  'terrazza-aperol-milano',
  'terrazza-gallia-milano',
  'ristorante-torre-milano',
  'innocenti-evasioni-terrazza-triennale',
  'super-club-milano',
  'signorvino-navigli',
]);

/** Accetta sia l'id del locale (`v-alcatraz`) sia lo slug delle serate settimanali (`alcatraz`). */
export function isSoldOutClub(venueIdOrClubSlug?: string | null): boolean {
  if (!venueIdOrClubSlug) return false;
  return SOLD_OUT_CLUB_KEYS.has(venueIdOrClubSlug.trim().toLowerCase().replace(/^v-/, ''));
}

/** Rango usato negli ordinamenti: sempre dopo qualsiasi serata disponibile. */
export const SOLD_OUT_VENUE_RANK = 900;
