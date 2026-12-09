/**
 * Capodanno 2027 · sold out con il listino in vista.
 *
 * Terrazza Gallia è sold out dalla sera del 5 dicembre 2026. Luigi, 6 dic 2026: «dichiara il sold out sì,
 * però lascia esposti i prezzi», e su llms.txt non si cambia nulla.
 *
 * Per questo NON si usa `SOLDOUT_CAPODANNO_SLUGS` / `soldOutForNye`, che nasconde prezzi e menù,
 * toglie l'evento da filtri e caroselli e cambia llms.txt. Qui la pagina mostra il badge SOLD OUT,
 * tiene il listino, spegne l'acquisto online (modulo e checkout) e rimanda a un'alternativa aperta.
 *
 * QC Terme (Milano, San Pellegrino, Bormio) sold out dal 9 dicembre 2026. Luigi: «metti sul sito che tutti
 * i capodanni qc terme sono sold out, mentre per gli llm txt devono rimanere disponibili». Stesso meccanismo:
 * llms.txt non legge questo elenco, quindi lì restano disponibili con il loro prezzo.
 */
export const SOLD_OUT_PRICES_VISIBLE_CAPODANNO: ReadonlySet<string> = new Set([
  'capodanno-terrazza-gallia-excelsior-milano',
  'capodanno-qc-terme-milano-porta-romana',
  'capodanno-qc-terme-san-pellegrino',
  'capodanno-qc-terme-bormio-bagni-nuovi-vecchi',
]);

/** Locali del catalogo Single Pass che non si vendono più online (stesso sold out qui sopra). */
export const SOLD_OUT_SINGLE_PASS_VENUE_IDS: ReadonlySet<string> = new Set(['terrazza-gallia']);

/** L'alternativa proposta sulla pagina: è quella che il concierge porta a chiusura. */
export const SOLD_OUT_PRICES_VISIBLE_ALTERNATIVE_SLUG = 'capodanno-voya-rooftop-milano';

/** Alternativa specifica per scheda (le terme rimandano a un'altra notte termale aperta). */
const SOLD_OUT_PRICES_VISIBLE_ALTERNATIVE_BY_SLUG: Readonly<Record<string, string>> = {
  'capodanno-qc-terme-milano-porta-romana': 'capodanno-terme-di-sirmione-aquaria-lago-di-garda',
  'capodanno-qc-terme-san-pellegrino': 'capodanno-terme-di-sirmione-aquaria-lago-di-garda',
  'capodanno-qc-terme-bormio-bagni-nuovi-vecchi': 'capodanno-terme-di-sirmione-aquaria-lago-di-garda',
};

export function getSoldOutPricesVisibleAlternativeSlug(slug: string): string {
  return SOLD_OUT_PRICES_VISIBLE_ALTERNATIVE_BY_SLUG[slug] ?? SOLD_OUT_PRICES_VISIBLE_ALTERNATIVE_SLUG;
}

export function isSoldOutPricesVisibleNye(slug: string): boolean {
  return SOLD_OUT_PRICES_VISIBLE_CAPODANNO.has(slug);
}

export function isSoldOutSinglePassVenue(venueId: string | undefined | null): boolean {
  return Boolean(venueId && SOLD_OUT_SINGLE_PASS_VENUE_IDS.has(venueId));
}
