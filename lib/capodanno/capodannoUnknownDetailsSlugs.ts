/**
 * Eventi Capodanno con soli dati della locandina ufficiale: orari, formato musicale
 * e intrattenimento non dichiarati. Nei dati strutturati JSON-LD startDate ed endDate
 * usano solo la data ISO-8601 (YYYY-MM-DD, senza orario) e performer indica solo
 * l'Organization del locale ospitante (senza DJ o artisti inventati); esclusi dai
 * filtri per genere musicale.
 */
export const CAPODANNO_END_TIME_UNKNOWN_SLUGS: ReadonlySet<string> = new Set([
  'capodanno-farinami-garden-sesto-san-giovanni',
  'capodanno-money-club-milano',
]);
