/**
 * Gallerie delle pagine Capodanno 2027 legate alla loro location (6 dic 2026).
 * Regola dell'utente: ogni immagine parte da una foto reale di quel luogo, abbellita, mai
 * un altro locale. Il revisore dedicato ha bocciato le foto «di riserva» (pool di altri
 * locali) usate su decine di eventi: qui per ogni evento si danno le immagini della sua
 * location approvate, oppure si nasconde la galleria finché non sono pronte (resta la locandina).
 * Le voci nuove si aggiungono in coda alle due tabelle.
 */

/** Evento -> chiavi master (public/images/seo-events/master/<chiave>.webp) della sua location, approvate dal revisore. */
export const CAPODANNO_LOCATION_GALLERY_KEYS: Readonly<Record<string, readonly string[]>> = {
  'capodanno-attico-tobago-milano': ['attico-tobago-04'],
  'capodanno-qc-terme-milano-porta-romana': ['qc-terme-milano-01', 'qc-terme-milano-02', 'qc-terme-milano-03', 'qc-terme-milano-04'],
  'capodanno-varese-shed-club-palace-grand-hotel': ['palace-grand-hotel-varese-02', 'palace-grand-hotel-varese-03', 'palace-grand-hotel-varese-01', 'palace-grand-hotel-varese-04', 'shed-club-busto-cover'],
  'capodanno-palace-grand-hotel-varese': ['palace-grand-hotel-varese-01', 'palace-grand-hotel-varese-02', 'palace-grand-hotel-varese-03', 'palace-grand-hotel-varese-04'],
  'capodanno-mantova-mascara-all-music-vanita': ['mascara-mantova-01', 'mascara-mantova-02', 'mascara-mantova-03'],
  'capodanno-the-beach-milano': ['the-beach-milano-02', 'the-beach-milano-03', 'the-beach-milano-04'],
  'capodanno-speakeasy-cocktail-bar-milano-1930-backdoor43-camparino': ['camparino-galleria-01', 'camparino-galleria-02', '1930-milano-01', 'backdoor43-milano-01'],
  'capodanno-super-g-cortina': ['super-g-cortina-03', 'super-g-cortina-01'],
  'capodanno-stk-milan': ['stk-milan-real-01', 'stk-milan-real-02', 'stk-milan-real-03', 'stk-milan-real-04'],
  'capodanno-palace-hotel-como': ['palace-hotel-como-01', 'palace-hotel-como-02', 'palace-hotel-como-04', 'palace-hotel-como-05'],
  'capodanno-molto-club-milano': [],
  'capodanno-tambourine-seregno-brianza': ['tambourine-seregno-01'],
  'capodanno-piperita-milano': ['piperita-milano-01'],
  'capodanno-the-sanctuary-milano': [],
  'capodanno-qc-terme-san-pellegrino': [],
  'capodanno-stopesce-agrate-brianza': ['stopesce-agrate-01', 'stopesce-agrate-04'],
  'capodanno-santeria-toscana-31': ['santeria-toscana-31-01', 'santeria-toscana-31-04'],
  'capodanno-masada-circolo-amelia-milano': [],
  'capodanno-tempio-del-futuro-perduto': [],
  'capodanno-qc-terme-bormio-bagni-nuovi-vecchi': [],
  'capodanno-zangola-club-madonna-di-campiglio': ['zangola-campiglio-05'],
  'capodanno-terme-di-sirmione-aquaria-lago-di-garda': ['terme-sirmione-02', 'terme-sirmione-03', 'terme-sirmione-04'],
  'capodanno-pavia-le-rotonde-di-garlasco-oltrepo': [],
  'capodanno-super-g-madonna-di-campiglio': ['super-g-campiglio-01'],
  'capodanno-super-g-cervinia': ['super-g-cervinia-01'],
  'capodanno-zelig-cabaret-milano': ['zelig-cabaret-03'],
  'capodanno-teatro-manzoni-carcano-milano': ['teatro-carcano-01', 'teatro-carcano-03'],
  'capodanno-teatro-alla-scala-milano': ['teatro-alla-scala-01', 'teatro-alla-scala-02', 'teatro-alla-scala-03', 'teatro-alla-scala-04'],
  'capodanno-serendepico-milano': ['serendepico-milano-03'],
  'capodanno-teatro-manzoni-milano': ['teatro-manzoni-03'],
  // ritagli fedeli delle foto ufficiali (pelledoca.org, qiclubbing.it/foto), OK del revisore 6 dic 2026 sera
  'capodanno-pelledoca-milano': ['pelledoca-milano'],
  'capodanno-qi-clubbing-brescia': ['qiclubbing-01'],
  'capodanno-voya-rooftop-milano': [
    'voya-rooftop-nye-2027-01',
    'voya-rooftop-nye-2027-02',
    'voya-rooftop-nye-2027-03',
    'voya-rooftop-nye-2027-04',
  ],
  'capodanno-pineta-milano': ['pineta-milano-cena-01', 'pineta-milano-party-01', 'pineta-milano-interior-03', 'pineta-milano-aperitivo-01'],
  'capodanno-repvblic-milano': ['repvblic-milano-interior-02', 'repvblic-milano-interior-03', 'repvblic-milano-interior-05', 'repvblic-milano-interior-07'],
  'capodanno-magazzini-generali-milano': ['magazzini-generali-interior-01', 'magazzini-generali-interior-02', 'magazzini-generali-interior-04', 'magazzini-generali-interior-05'],
  'capodanno-the-club-milano': ['the-club-milano-interior-01', 'the-club-milano-interior-03', 'the-club-milano-interior-05', 'the-club-milano-interior-07'],
  'capodanno-tom-the-ordinary-market-milano': ['tom-milano-01', 'tom-milano-03', 'tom-milano-1', 'tom-milano-2'],
  'capodanno-mib-milano-piazza-affari': ['mib-milano-interior-01', 'mib-milano-interior-05', 'mib-milano-interior-06', 'mib-milano-interior-07'],
  'capodanno-play-club-milano': ['play-club-milano-interior-02', 'play-club-milano-interior-03', 'play-club-milano-interior-04', 'play-club-milano-interior-07'],
  'capodanno-volt-club-milano': ['volt-club-milano-interior-03', 'volt-club-milano-interior-04', 'volt-club-milano-interior-05', 'volt-club-milano-interior-06'],
  'capodanno-radio-rooftop-milano': ['radio-rooftop-real-01', 'radio-rooftop-real-03', 'radio-rooftop-real-04', 'radio-rooftop-bar-milano'],
  'capodanno-monza-brianza-noir-club-parco-di-monza': ['noir-lissone-01', 'noir-lissone-02', 'noir-lissone-03', 'noir-lissone-04'],
  'capodanno-mood-live-milano': ['mood-live-garden-01', 'mood-live-garden-02', 'mood-live-garden-03', 'mood-live-garden-04'],
  'capodanno-ortodosso-justme-milano': ['just-me-milano-torre-branca-01', 'just-me-milano-cena-01', 'just-me-milano-prive-01', 'just-me-milano-party-01'],
  'capodanno-world-winter-week-aprica': ['capodanno-aprica-www-flow-02', 'capodanno-aprica-www-flow-03', 'capodanno-aprica-www-flow-04'],
};

/** Eventi senza foto vere della location ancora approvate: niente galleria, solo locandina. */
export const CAPODANNO_GALLERY_PENDING_SLUGS: ReadonlySet<string> = new Set<string>([
  // lotto B: foto di altri locali bocciate dal revisore (fase 1, 6 dic 2026)
  'capodanno-movie-club-milano',
  'capodanno-nidaba-theatre-navigli',
  'capodanno-old-fashion-triennale',
  'capodanno-oneway-club-milano',
  'capodanno-ortodosso-justme-milano',
  'capodanno-piazza-cavour-como-fuochi-lago',
  'capodanno-piazza-della-loggia-brescia',
  'capodanno-piazza-duomo-milano',
  'capodanno-piazza-lecco-sondrio-lodi',
  'capodanno-piazza-sordello-mantova-fuochi-laghi',
  'capodanno-piazza-varese-pavia-cremona',
  'capodanno-piazza-vittorio-veneto-citta-alta-bergamo',
  'capodanno-plastic-milano',
  'capodanno-q-club-milano',
  'capodanno-rocket-club-milano-navigli',
  'capodanno-sio-cafe-milano-bicocca',
  'capodanno-the-box-courmayeur',
  'capodanno-the-club-milano',
  'capodanno-zoo-club-milano',
  // lotto B, riconciliazione 6 dic 2026: immagini RIFARE/TOGLIERE ancora in pagina e nessuna foto della location con OK
  'capodanno-magazzini-generali-milano',
  'capodanno-mib-milano-piazza-affari',
  'capodanno-monza-brianza-noir-club-parco-di-monza',
  'capodanno-mood-live-milano',
  'capodanno-nepentha-milano-duomo',
  'capodanno-new-york-lounge-milano',
  'capodanno-number-one-brescia',
  'capodanno-pineta-milano',
  'capodanno-play-club-milano',
  'capodanno-radio-rooftop-milano',
  'capodanno-repvblic-milano',
  'capodanno-rooftop-milano',
  'capodanno-rotonda-della-besana-milano',
  'capodanno-setai-club-bergamo',
  'capodanno-spirit-de-milan',
  'capodanno-stessa-direzione-milano',
  'capodanno-techno-elettronica-milano',
  'capodanno-terrazza-gallia-excelsior-milano',
  'capodanno-tiky-klub-seriate-bergamo',
  'capodanno-tocqueville-13-milano',
  'capodanno-tom-the-ordinary-market-milano',
  'capodanno-tram-storico-milano-atmosfera',
  'capodanno-tunnel-club-milano',
  'capodanno-volt-club-milano',
  'capodanno-world-winter-week-aprica',
  'capodanno-zero-club-bergamo',
]);

export function getCapodannoGalleryOverride(eventSlug: string): { customAssetKeys?: readonly string[]; hideGallery?: boolean } {
  const keys = CAPODANNO_LOCATION_GALLERY_KEYS[eventSlug];
  if (keys && keys.length > 0) return { customAssetKeys: keys };
  if (CAPODANNO_GALLERY_PENDING_SLUGS.has(eventSlug)) return { hideGallery: true };
  return {};
}
