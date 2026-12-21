/**
 * Capodanno 2027, produzione A (6 dic 2026): gallerie delle location del lotto A.
 *
 * Regola dell'utente (6 dic 2026): ogni immagine di una location parte da una foto reale di quell'ambiente,
 * ricreata fedele e abbellita, e passa dal revisore dedicato. Qui:
 * - `LOTTO_A_LOCATION_ASSET_KEYS`: chiavi master delle immagini approvate (OK del revisore) per evento;
 * - `LOTTO_A_GALLERY_HIDDEN`: eventi la cui galleria attuale mostra foto di altri locali (TOGLIERE del revisore):
 *   meglio nessuna galleria, solo la locandina, finché non arrivano le immagini vere approvate.
 * Le chiavi sono gli slug evento senza il suffisso -2027.
 */
type AssetKeys = [string, string, string, string];

export const LOTTO_A_LOCATION_ASSET_KEYS: Readonly<Record<string, AssetKeys>> = {
  'capodanno-agriturismo-dolce-luna-milano': ["agriturismo-dolce-luna-milano-01", "agriturismo-dolce-luna-milano-02", "agriturismo-dolce-luna-milano-03", "agriturismo-dolce-luna-milano-04"],
  'capodanno-albergo-terminus-como': ["albergo-terminus-como-01", "albergo-terminus-como-02", "albergo-terminus-como-03", "albergo-terminus-como-04"],
  'capodanno-apophis-club-milano': ["apophis-club-milano-01", "apophis-club-milano-02", "apophis-club-milano-03", "apophis-club-milano-04"],
  'capodanno-arco-della-pace-piazza-gae-aulenti-milano': ["piazza-gae-aulenti-milano-01", "piazza-gae-aulenti-milano-02", "piazza-gae-aulenti-milano-03", "piazza-gae-aulenti-milano-04"],
  'capodanno-backdoor43-milano': ["backdoor43-milano-01", "backdoor43-milano-02", "backdoor43-milano-03", "backdoor43-milano-04"],
  'capodanno-bergamo-bolgia-osio-sopra': ["bolgia-osio-sopra-01", "bolgia-osio-sopra-02", "bolgia-osio-sopra-03", "bolgia-osio-sopra-04"],
  'capodanno-bergamo-setai-club-bobadilla': ["bobadilla-dalmine-01", "bobadilla-dalmine-02", "bobadilla-dalmine-03", "bobadilla-dalmine-04"],
  'capodanno-biko-milano': ["biko-milano-01", "biko-milano-02", "biko-milano-03", "biko-milano-04"],
  'capodanno-black-hole-milano': ["black-hole-milano-01", "black-hole-milano-02", "black-hole-milano-03", "black-hole-milano-04"],
  'capodanno-blue-note-milano-concerto-gospel-jazz': ["blue-note-milano-01", "blue-note-milano-02", "blue-note-milano-03", "blue-note-milano-04"],
  'capodanno-caciara-milano': ["caciara-milano-reale-01", "caciara-milano-reale-02", "caciara-milano-reale-03", "caciara-milano-reale-04"],
  'capodanno-capogiro-curno-bergamo': ["capogiro-01", "capogiro-02", "capogiro-03", "capogiro-04"],
  'capodanno-hype-club-cortenuova-bergamo': ["hypeclub-01", "hypeclub-02", "hypeclub-03", "hypeclub-04"],
  'capodanno-vita-prive-brescia': ["vitaprive-01", "vitaprive-02", "vitaprive-03", "vitaprive-04"],
  'capodanno-carroponte-sesto-san-giovanni': ["carroponte-sesto-01", "carroponte-sesto-02", "carroponte-sesto-03", "carroponte-sesto-04"],
  'capodanno-castello-di-malpaga': ["castello-di-malpaga-01", "castello-di-malpaga-02", "castello-di-malpaga-03", "castello-di-malpaga-04"],
  'capodanno-castello-sforzesco-parco-sempione-milano': ["castello-sforzesco-milano-01", "castello-sforzesco-milano-02", "castello-sforzesco-milano-03", "castello-sforzesco-milano-04"],
  'capodanno-cost-22-milano-corso-como': ["cost-milano-01", "cost-milano-02", "cost-milano-03", "cost-milano-04"],
  'capodanno-cremona-lodi-juliette-magika-castello-chignolo': ["juliette-cremona-01", "juliette-cremona-02", "juliette-cremona-03", "juliette-cremona-04"],
  'capodanno-darsena-navigli-milano': ["darsena-navigli-milano-01", "darsena-navigli-milano-02", "darsena-navigli-milano-03", "darsena-navigli-milano-04"],
  'capodanno-hotel-all-inclusive-milano-sheraton-melia-ripamonti': ["sheraton-milan-san-siro-01", "sheraton-milan-san-siro-02", "sheraton-milan-san-siro-03", "sheraton-milan-san-siro-04"],
  'capodanno-hotel-principe-di-savoia-milano': ["principe-di-savoia-milano-01", "principe-di-savoia-milano-02", "principe-di-savoia-milano-03", "principe-di-savoia-milano-04"],
  'capodanno-il-fortino-milano': ["il-fortino-milano-reale-01", "il-fortino-milano-reale-02", "il-fortino-milano-reale-03", "il-fortino-milano-reale-04"],
  'capodanno-il-marchese-milano': ["il-marchese-milano-01", "il-marchese-milano-02", "il-marchese-milano-03", "il-marchese-milano-04"],
  'capodanno-jazz-cafe-milano': ["jazz-cafe-milano-01", "jazz-cafe-milano-02", "jazz-cafe-milano-03", "jazz-cafe-milano-04"],
  'capodanno-lago-di-garda-sesto-senso-coco-beach': ["coco-beach-lonato-01", "coco-beach-lonato-02", "coco-beach-lonato-03", "coco-beach-lonato-04"],
  'capodanno-live-club-trezzo-milano': ["live-club-trezzo-01", "live-club-trezzo-02", "live-club-trezzo-03", "live-club-trezzo-04"],
  'capodanno-carlsberg-ol-milano': ["carlsberg-ol-01", "carlsberg-ol-02", "carlsberg-ol-03", "carlsberg-ol-04"],
  'capodanno-franciacorta-number-one-villa-fenaroli': ["villa-fenaroli-rezzato-01", "villa-fenaroli-rezzato-02", "villa-fenaroli-rezzato-03", "villa-fenaroli-rezzato-04"],
  'capodanno-in-villa-borromeo-fenaroli-reale': ["villa-fenaroli-rezzato-01", "villa-fenaroli-rezzato-02", "villa-fenaroli-rezzato-03", "villa-fenaroli-rezzato-04"],
};

export const LOTTO_A_GALLERY_HIDDEN: ReadonlySet<string> = new Set<string>([
  'capodanno-ahynama-club-latino-milano',
  'capodanno-apophis-club-milano',
  'capodanno-arco-della-pace-piazza-gae-aulenti-milano',
  'capodanno-battello-navigli-darsena-milano',
  'capodanno-bergamo-bolgia-osio-sopra',
  'capodanno-bergamo-setai-club-bobadilla',
  'capodanno-biko-milano',
  'capodanno-black-hole-milano',
  'capodanno-bloom-mezzago-brianza',
  'capodanno-bormio-residence-le-orchidee',
  'capodanno-brescia-art-club-desenzano-circus-beatclub',
  'capodanno-carlsberg-ol-milano',
  'capodanno-carroponte-sesto-san-giovanni',
  'capodanno-castello-di-malpaga',
  'capodanno-castello-sforzesco-parco-sempione-milano',
  'capodanno-chiesa-valmalenco-baita-campanacci',
  'capodanno-ciq-milano-corvetto',
  'capodanno-como-made-club-villa-erba-palace-hotel',
  'capodanno-cost-22-milano-corso-como',
  'capodanno-cremona-lodi-juliette-magika-castello-chignolo',
  'capodanno-crociera-lago-di-como-garda-maggiore',
  'capodanno-darsena-navigli-milano',
  'capodanno-encanto-club-latino-milano',
  'capodanno-fiaccolata-maestri-di-sci-livigno-bormio-ponte-di-legno',
  'capodanno-franciacorta-number-one-villa-fenaroli',
  'capodanno-hotel-all-inclusive-milano-sheraton-melia-ripamonti',
  'capodanno-hotel-principe-di-savoia-milano',
  'capodanno-in-baita-motoslitta-livigno-bormio-madesimo-tonale',
  'capodanno-in-castello-tolcinasco-malpaga-chignolo-po',
  'capodanno-in-villa-borromeo-fenaroli-reale',
  'capodanno-jazz-cafe-milano',
  'capodanno-la-cripta-club-milano',
  'capodanno-lago-di-garda-sesto-senso-coco-beach',
  'capodanno-lecco-orsa-maggiore-villa-lario-valsassina',
  'capodanno-legend-club-milano',
  'capodanno-lime-milano',
  'capodanno-live-club-trezzo-milano',
  'capodanno-livigno-valtellina-stalet-kosmo-mottolino',
  'capodanno-loolapaloosa-milano',
]);

export function getLottoALocationGallery(eventSlug: string): { customAssetKeys?: AssetKeys; hideGallery?: boolean } {
  const slug = (eventSlug || '').replace(/-2027$/, '');
  const keys = LOTTO_A_LOCATION_ASSET_KEYS[slug];
  if (keys) return { customAssetKeys: keys };
  if (LOTTO_A_GALLERY_HIDDEN.has(slug)) return { hideGallery: true };
  return {};
}
