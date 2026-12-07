/**
 * Eventi Capodanno con soli dati della locandina ufficiale: orari, formato musicale
 * e intrattenimento non dichiarati. Nei dati strutturati solo la data di inizio,
 * niente endDate né performer; esclusi dai filtri per genere musicale.
 */
export const CAPODANNO_END_TIME_UNKNOWN_SLUGS: ReadonlySet<string> = new Set([
  'capodanno-farinami-garden-sesto-san-giovanni',
]);
