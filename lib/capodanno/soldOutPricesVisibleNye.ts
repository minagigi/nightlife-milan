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
 *
 * Alberghi sold out dal 13 dicembre 2026. Luigi: «voglio che metti sold out tutti gli alberghi su nightlife milan».
 * Sheraton San Siro, Barchetta Excelsior, Albergo Terminus, la pagina che raccoglie gli hotel di Como e le due
 * schede di Villa Fenaroli Palace Hotel (Gallia e Palace Hotel Como lo erano già).
 *
 * Radio Rooftop (10° piano ME Milan Il Duca) sold out dal 16 dicembre 2026. Luigi: «metti sold out il capodanno
 * a radio rooftop e come non disponibile, sia su sito che su bot che su concierge». Alternativa: Voya Rooftop.
 *
 * TOM. The Ordinary Market (Via Molino delle Armi 16) sold out per il Capodanno dal 16 dicembre 2026. Luigi:
 * «metti il TOM come sold out», «sold out sito bot concierge telefono». Il catalogo Single Pass del TOM contiene
 * solo il 31/12, quindi il venue id si spegne tutto; le serate normali del TOM stanno altrove e restano in vendita.
 * Alternativa: Bobino, cenone e party sui Navigli a pochi passi.
 *
 * Bormio sold out dal 16 dicembre 2026. Luigi: «dichiara sold out» tutto ciò che riguarda Bormio, perché le
 * disponibilità per noi sono terminate. Oltre a QC Terme Bormio (già qui dal 9 dic): Residence Le Orchidee
 * (5 notti, venue Single Pass spento) e la baita in motoslitta dello Chalet dei Rododendri. La fiaccolata dei
 * maestri di sci (Livigno, Bormio, Ponte di Legno) è un evento in piazza gratuito e non si vende: resta com'è.
 *
 * Tempio del Futuro Perduto (Via Luigi Nono 9) sold out dal 17 dicembre 2026. Luigi: «dai sold out il tempio».
 * Il venue Single Pass contiene solo il 31/12, quindi si spegne tutto. Alternativa: Amnesia, techno internazionale.
 *
 * Crociere di Capodanno sui Laghi di Como, Garda e Maggiore sold out dal 19 dicembre 2026. Luigi: «mettere sold out
 * le crociere», «mettere sold out ovunque». Nessun venue Single Pass. Alternativa: Orsa Maggiore a Lecco, sul lago.
 *
 * Rotonda della Besana · Besana Bistrot (Via Enrico Besana 12) sold out dal 19 dicembre 2026. Luigi: «metti sold out
 * rotonda della besana», «sold out su bot e tutto che propone altro». Venue Single Pass `rotonda-besana` spento. Alternativa: Voya
 * Rooftop (alternativa predefinita), cenone elegante con tutta Milano e il Duomo dall'alto.
 */
export const SOLD_OUT_PRICES_VISIBLE_CAPODANNO: ReadonlySet<string> = new Set([
  'capodanno-terrazza-gallia-excelsior-milano',
  'capodanno-qc-terme-milano-porta-romana',
  'capodanno-qc-terme-san-pellegrino',
  'capodanno-qc-terme-bormio-bagni-nuovi-vecchi',
  'capodanno-hotel-all-inclusive-milano-sheraton-melia-ripamonti',
  'capodanno-hotel-barchetta-excelsior-como',
  'capodanno-albergo-terminus-como',
  'capodanno-como-made-club-villa-erba-palace-hotel',
  'capodanno-in-villa-borromeo-fenaroli-reale',
  'capodanno-franciacorta-number-one-villa-fenaroli',
  'capodanno-radio-rooftop-milano',
  'capodanno-tom-the-ordinary-market-milano',
  'capodanno-bormio-residence-le-orchidee',
  'capodanno-in-baita-motoslitta-livigno-bormio-madesimo-tonale',
  'capodanno-tempio-del-futuro-perduto',
  'capodanno-crociera-lago-di-como-garda-maggiore',
  'capodanno-rotonda-della-besana-milano',
]);

/** Locali del catalogo Single Pass che non si vendono più online (stesso sold out qui sopra). */
export const SOLD_OUT_SINGLE_PASS_VENUE_IDS: ReadonlySet<string> = new Set([
  'terrazza-gallia',
  'sheraton-san-siro',
  'barchetta-como',
  'terminus-como',
  'villa-fenaroli',
  'radio-rooftop',
  'tom-milano',
  'bormio-orchidee',
  'tempio-futuro-perduto',
  'rotonda-besana',
]);

/** L'alternativa proposta sulla pagina: è quella che il concierge porta a chiusura. */
export const SOLD_OUT_PRICES_VISIBLE_ALTERNATIVE_SLUG = 'capodanno-voya-rooftop-milano';

/** Alternativa specifica per scheda (le terme rimandano a un'altra notte termale aperta). */
const SOLD_OUT_PRICES_VISIBLE_ALTERNATIVE_BY_SLUG: Readonly<Record<string, string>> = {
  'capodanno-qc-terme-milano-porta-romana': 'capodanno-terme-di-sirmione-aquaria-lago-di-garda',
  'capodanno-qc-terme-san-pellegrino': 'capodanno-terme-di-sirmione-aquaria-lago-di-garda',
  'capodanno-qc-terme-bormio-bagni-nuovi-vecchi': 'capodanno-terme-di-sirmione-aquaria-lago-di-garda',
  'capodanno-hotel-barchetta-excelsior-como': 'capodanno-lecco-orsa-maggiore-villa-lario-valsassina',
  'capodanno-albergo-terminus-como': 'capodanno-lecco-orsa-maggiore-villa-lario-valsassina',
  'capodanno-como-made-club-villa-erba-palace-hotel': 'capodanno-lecco-orsa-maggiore-villa-lario-valsassina',
  'capodanno-in-villa-borromeo-fenaroli-reale': 'capodanno-justme-garda-lake',
  'capodanno-franciacorta-number-one-villa-fenaroli': 'capodanno-justme-garda-lake',
  'capodanno-tom-the-ordinary-market-milano': 'capodanno-bobino-milano',
  'capodanno-bormio-residence-le-orchidee': 'capodanno-world-winter-week-aprica',
  'capodanno-in-baita-motoslitta-livigno-bormio-madesimo-tonale': 'capodanno-livigno-valtellina-stalet-kosmo-mottolino',
  'capodanno-tempio-del-futuro-perduto': 'capodanno-amnesia-milano',
  'capodanno-crociera-lago-di-como-garda-maggiore': 'capodanno-lecco-orsa-maggiore-villa-lario-valsassina',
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
