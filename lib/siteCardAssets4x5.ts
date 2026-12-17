import { toCardPoster4x5 } from './cardPoster4x5';
import {
  CAPODANNO_EVENT_BASE_SLUGS,
  CAPODANNO_NAVIGATION,
} from './capodanno/routes';
import { resolveExistingGuideId } from './i18n/localizedSlugs35';

/**
 * Deterministic, verified 4:5 (1080x1350 <= 300 KB) asset resolvers for all
 * navigable card sections across nightlifemilan.com:
 *  - Venue / Club cards -> 100% real club photography (partner-clubs/*.webp), zero NYE flyers, zero cross-venue swaps.
 *  - Single-event cards -> genuine graphic event posters; Capodanno category / hub / pillar cards -> dedicated 4:5 typology photography (capodanno-categories/*.webp, pillars/*.webp), zero single-event flyers.
 *  - Zone / Genre / Guide / Pillar cards -> dedicated 4:5 editorial WebP assets.
 */

const VENUE_CARD_4X5_BY_KEY: Readonly<Record<string, string>> = {
  // 47 canonical venue IDs
  'v-justme': '/images/events/cards-4x5/partner-clubs/just-me-milano.webp',
  'v-pineta': '/images/events/cards-4x5/partner-clubs/pineta-club-milano.webp',
  'v-aria': '/images/events/cards-4x5/partner-clubs/aria-club-milano.webp',
  'v-voya': '/images/events/cards-4x5/partner-clubs/voya-rooftop-milan.webp',
  'v-55milano': '/images/events/cards-4x5/partner-clubs/55-milano.webp',
  'v-repvblic': '/images/events/cards-4x5/partner-clubs/repvblic-milano.webp',
  'v-playclub': '/images/events/cards-4x5/partner-clubs/play-club-milano.webp',
  'v-11clubroom': '/images/events/cards-4x5/partner-clubs/11-clubroom.webp',
  'v-tocqueville': '/images/events/cards-4x5/partner-clubs/tocqueville-13-milano.webp',
  'v-armani-prive': '/images/events/cards-4x5/partner-clubs/armani-prive-milano.webp',
  'v-volt': '/images/events/cards-4x5/partner-clubs/volt-club-milano.webp',
  'v-hollywood': '/images/events/cards-4x5/partner-clubs/hollywood-club-milano.webp',
  'v-theclub': '/images/events/cards-4x5/partner-clubs/the-club-milano.webp',
  'v-gattopardo': '/images/events/cards-4x5/partner-clubs/gattopardo-milano.webp',
  'v-mibmilano': '/images/events/cards-4x5/partner-clubs/mib-milano.webp',
  'v-church81': '/images/events/cards-4x5/partner-clubs/church-81.webp',
  'v-terrazza21': '/images/events/cards-4x5/partner-clubs/terrazza-21.webp',
  'v-ceresio-7': '/images/events/cards-4x5/partner-clubs/ceresio-7-milano.webp',
  'v-alcatraz': '/images/events/cards-4x5/partner-clubs/alcatraz-milano.webp',
  'v-fabrique': '/images/events/cards-4x5/partner-clubs/fabrique-milano.webp',
  'v-amnesia': '/images/events/cards-4x5/partner-clubs/amnesia-milano.webp',
  'v-magazzini': '/images/events/cards-4x5/partner-clubs/magazzini-generali-milano.webp',
  'v-apollo': '/images/events/cards-4x5/partner-clubs/apollo-club-milano.webp',
  'v-loolapaloosa': '/images/events/cards-4x5/partner-clubs/loolapaloosa-milano.webp',
  'v-bobino': '/images/events/cards-4x5/partner-clubs/bobino-milano.webp',
  'v-dock22': '/images/events/cards-4x5/partner-clubs/dock-22-milano.webp',
  'v-super-club-milano': '/images/events/cards-4x5/partner-clubs/super-club-milano.webp',
  'v-radio-rooftop-bar-milano': '/images/events/cards-4x5/partner-clubs/radio-rooftop-bar-milano.webp',
  'v-the-roof-milano': '/images/events/cards-4x5/partner-clubs/the-roof-milano.webp',
  'v-terrazza-aperol-milano': '/images/events/cards-4x5/partner-clubs/terrazza-aperol-milano.webp',
  'v-terrazza-gallia-milano': '/images/events/cards-4x5/partner-clubs/terrazza-gallia-milano.webp',
  'v-the-dome-milano': '/images/events/cards-4x5/partner-clubs/the-dome-milano.webp',
  // PRODUZIONE-A:card START
  'v-agriturismo-dolce-luna-milano': '/images/events/cards-4x5/partner-clubs/agriturismo-dolce-luna-milano.webp',
  'agriturismo-dolce-luna-milano': '/images/events/cards-4x5/partner-clubs/agriturismo-dolce-luna-milano.webp',
  'v-albergo-terminus-como': '/images/events/cards-4x5/partner-clubs/albergo-terminus-como.webp',
  'albergo-terminus-como': '/images/events/cards-4x5/partner-clubs/albergo-terminus-como.webp',
  'v-apophis-club-milano': '/images/events/cards-4x5/partner-clubs/apophis-club-milano.webp',
  'apophis-club-milano': '/images/events/cards-4x5/partner-clubs/apophis-club-milano.webp',
  'v-arco-della-pace-milano': '/images/events/cards-4x5/partner-clubs/arco-della-pace-milano.webp',
  'arco-della-pace-milano': '/images/events/cards-4x5/partner-clubs/arco-della-pace-milano.webp',
  'v-backdoor43-milano': '/images/events/cards-4x5/partner-clubs/backdoor43-milano.webp',
  'backdoor43-milano': '/images/events/cards-4x5/partner-clubs/backdoor43-milano.webp',
  'v-chalet-dei-rododendri-bormio': '/images/events/cards-4x5/partner-clubs/chalet-dei-rododendri-bormio.webp',
  'chalet-dei-rododendri-bormio': '/images/events/cards-4x5/partner-clubs/chalet-dei-rododendri-bormio.webp',
  'v-base-milano': '/images/events/cards-4x5/partner-clubs/base-milano.webp',
  'base-milano': '/images/events/cards-4x5/partner-clubs/base-milano.webp',
  'v-navigami-navigli-milano': '/images/events/cards-4x5/partner-clubs/navigami-navigli-milano.webp',
  'navigami-navigli-milano': '/images/events/cards-4x5/partner-clubs/navigami-navigli-milano.webp',
  'v-biko-milano': '/images/events/cards-4x5/partner-clubs/biko-milano.webp',
  'biko-milano': '/images/events/cards-4x5/partner-clubs/biko-milano.webp',
  'v-black-hole-milano': '/images/events/cards-4x5/partner-clubs/black-hole-milano.webp',
  'black-hole-milano': '/images/events/cards-4x5/partner-clubs/black-hole-milano.webp',
  'v-bloom-mezzago': '/images/events/cards-4x5/partner-clubs/bloom-mezzago.webp',
  'bloom-mezzago': '/images/events/cards-4x5/partner-clubs/bloom-mezzago.webp',
  'v-blue-note-milano': '/images/events/cards-4x5/partner-clubs/blue-note-milano.webp',
  'blue-note-milano': '/images/events/cards-4x5/partner-clubs/blue-note-milano.webp',
  'v-bobadilla-dalmine': '/images/events/cards-4x5/partner-clubs/bobadilla-dalmine.webp',
  'bobadilla-dalmine': '/images/events/cards-4x5/partner-clubs/bobadilla-dalmine.webp',
  'v-bolgia-osio-sopra': '/images/events/cards-4x5/partner-clubs/bolgia-osio-sopra.webp',
  'bolgia-osio-sopra': '/images/events/cards-4x5/partner-clubs/bolgia-osio-sopra.webp',
  'v-residence-le-orchidee-bormio': '/images/events/cards-4x5/partner-clubs/residence-le-orchidee-bormio.webp',
  'residence-le-orchidee-bormio': '/images/events/cards-4x5/partner-clubs/residence-le-orchidee-bormio.webp',
  'v-caciara-milano': '/images/events/cards-4x5/partner-clubs/caciara-milano.webp',
  'caciara-milano': '/images/events/cards-4x5/partner-clubs/caciara-milano.webp',
  'v-carroponte-sesto': '/images/events/cards-4x5/partner-clubs/carroponte-sesto.webp',
  'carroponte-sesto': '/images/events/cards-4x5/partner-clubs/carroponte-sesto.webp',
  'v-cascina-corten-milano': '/images/events/cards-4x5/partner-clubs/cascina-corten-milano.webp',
  'cascina-corten-milano': '/images/events/cards-4x5/partner-clubs/cascina-corten-milano.webp',
  'v-castello-di-malpaga': '/images/events/cards-4x5/partner-clubs/castello-di-malpaga.webp',
  'castello-di-malpaga': '/images/events/cards-4x5/partner-clubs/castello-di-malpaga.webp',
  'v-castello-sforzesco-milano': '/images/events/cards-4x5/partner-clubs/castello-sforzesco-milano.webp',
  'castello-sforzesco-milano': '/images/events/cards-4x5/partner-clubs/castello-sforzesco-milano.webp',
  'v-ciq-milano': '/images/events/cards-4x5/partner-clubs/ciq-milano.webp',
  'ciq-milano': '/images/events/cards-4x5/partner-clubs/ciq-milano.webp',
  'v-circus-beatclub-brescia': '/images/events/cards-4x5/partner-clubs/circus-beatclub-brescia.webp',
  'circus-beatclub-brescia': '/images/events/cards-4x5/partner-clubs/circus-beatclub-brescia.webp',
  'v-coco-beach-lonato': '/images/events/cards-4x5/partner-clubs/coco-beach-lonato.webp',
  'coco-beach-lonato': '/images/events/cards-4x5/partner-clubs/coco-beach-lonato.webp',
  'v-cost-milano': '/images/events/cards-4x5/partner-clubs/cost-milano.webp',
  'cost-milano': '/images/events/cards-4x5/partner-clubs/cost-milano.webp',
  'v-darsena-navigli-milano': '/images/events/cards-4x5/partner-clubs/darsena-navigli-milano.webp',
  'darsena-navigli-milano': '/images/events/cards-4x5/partner-clubs/darsena-navigli-milano.webp',
  'v-frezza-milano': '/images/events/cards-4x5/partner-clubs/frezza-milano.webp',
  'frezza-milano': '/images/events/cards-4x5/partner-clubs/frezza-milano.webp',
  'v-principe-di-savoia-milano': '/images/events/cards-4x5/partner-clubs/principe-di-savoia-milano.webp',
  'principe-di-savoia-milano': '/images/events/cards-4x5/partner-clubs/principe-di-savoia-milano.webp',
  'v-il-fortino-milano': '/images/events/cards-4x5/partner-clubs/il-fortino-milano.webp',
  'il-fortino-milano': '/images/events/cards-4x5/partner-clubs/il-fortino-milano.webp',
  'v-il-marchese-milano': '/images/events/cards-4x5/partner-clubs/il-marchese-milano.webp',
  'il-marchese-milano': '/images/events/cards-4x5/partner-clubs/il-marchese-milano.webp',
  'v-jazz-cafe-milano': '/images/events/cards-4x5/partner-clubs/jazz-cafe-milano.webp',
  'jazz-cafe-milano': '/images/events/cards-4x5/partner-clubs/jazz-cafe-milano.webp',
  'v-juliette-cremona': '/images/events/cards-4x5/partner-clubs/juliette-cremona.webp',
  'juliette-cremona': '/images/events/cards-4x5/partner-clubs/juliette-cremona.webp',
  'v-live-club-trezzo': '/images/events/cards-4x5/partner-clubs/live-club-trezzo.webp',
  'live-club-trezzo': '/images/events/cards-4x5/partner-clubs/live-club-trezzo.webp',
  'v-kosmo-livigno': '/images/events/cards-4x5/partner-clubs/kosmo-livigno.webp',
  'kosmo-livigno': '/images/events/cards-4x5/partner-clubs/kosmo-livigno.webp',
  'v-orsa-maggiore-lecco': '/images/events/cards-4x5/partner-clubs/orsa-maggiore-lecco.webp',
  'orsa-maggiore-lecco': '/images/events/cards-4x5/partner-clubs/orsa-maggiore-lecco.webp',
  'v-piazza-gae-aulenti-milano': '/images/events/cards-4x5/partner-clubs/piazza-gae-aulenti-milano.webp',
  'piazza-gae-aulenti-milano': '/images/events/cards-4x5/partner-clubs/piazza-gae-aulenti-milano.webp',
  'v-sheraton-milan-san-siro': '/images/events/cards-4x5/partner-clubs/sheraton-milan-san-siro.webp',
  'sheraton-milan-san-siro': '/images/events/cards-4x5/partner-clubs/sheraton-milan-san-siro.webp',
  'v-villa-fenaroli-rezzato': '/images/events/cards-4x5/partner-clubs/villa-fenaroli-rezzato.webp',
  'villa-fenaroli-rezzato': '/images/events/cards-4x5/partner-clubs/villa-fenaroli-rezzato.webp',
  // PRODUZIONE-A:card END
  'v-teatro-alla-scala-milano': '/images/events/cards-4x5/partner-clubs/teatro-alla-scala-milano.webp',
  'v-teatro-manzoni-milano': '/images/events/cards-4x5/partner-clubs/teatro-manzoni-milano.webp',
  'v-teatro-carcano-milano': '/images/events/cards-4x5/partner-clubs/teatro-carcano-milano.webp',
  'v-zelig-cabaret-milano': '/images/events/cards-4x5/partner-clubs/zelig-cabaret-milano.webp',
  'v-qc-terme-milano': '/images/events/cards-4x5/partner-clubs/qc-terme-milano.webp',
  'v-the-beach-milano': '/images/events/cards-4x5/partner-clubs/the-beach-milano.webp',
  'v-stk-milan': '/images/events/cards-4x5/partner-clubs/stk-milan.webp',
  'v-atmosfera-tram-ristorante-milano': '/images/events/cards-4x5/partner-clubs/atmosfera-tram-ristorante-milano.webp',
  'v-camparino-in-galleria-milano': '/images/events/cards-4x5/partner-clubs/camparino-in-galleria-milano.webp',
  'v-serendepico-milano': '/images/events/cards-4x5/partner-clubs/serendepico-milano.webp',
  'v-santeria-toscana-31-milano': '/images/events/cards-4x5/partner-clubs/santeria-toscana-31-milano.webp',
  'v-stopesce-agrate-brianza': '/images/events/cards-4x5/partner-clubs/stopesce-agrate-brianza.webp',
  'v-palace-grand-hotel-varese': '/images/events/cards-4x5/partner-clubs/palace-grand-hotel-varese.webp',
  'v-palace-hotel-como': '/images/events/cards-4x5/partner-clubs/palace-hotel-como.webp',
  'v-super-g-cortina': '/images/events/cards-4x5/partner-clubs/super-g-cortina.webp',
  'v-super-g-campiglio': '/images/events/cards-4x5/partner-clubs/super-g-campiglio.webp',
  'v-super-g-cervinia': '/images/events/cards-4x5/partner-clubs/super-g-cervinia.webp',
  'v-zangola-campiglio': '/images/events/cards-4x5/partner-clubs/zangola-madonna-di-campiglio.webp',
  'v-qc-terme-san-pellegrino': '/images/events/cards-4x5/partner-clubs/qc-terme-san-pellegrino.webp',
  'v-rocket-club-milano': '/images/events/cards-4x5/partner-clubs/rocket-club-milano.webp',
  'v-shed-club-busto-arsizio': '/images/events/cards-4x5/partner-clubs/shed-club-busto-arsizio.webp',
  'v-terme-di-sirmione': '/images/events/cards-4x5/partner-clubs/terme-di-sirmione.webp',
  'v-1930-milano': '/images/events/cards-4x5/partner-clubs/1930-milano.webp',
  'v-charlie-disco-club-aprica': '/images/events/cards-4x5/partner-clubs/charlie-disco-club-aprica.webp',
  'v-mood-live-segrate': '/images/events/cards-4x5/partner-clubs/mood-live-segrate.webp',
  'v-le-rotonde-garlasco': '/images/events/cards-4x5/partner-clubs/le-rotonde-garlasco.webp',
  'v-masada-milano': '/images/events/cards-4x5/partner-clubs/masada-milano.webp',
  'v-mascara-mantova': '/images/events/cards-4x5/partner-clubs/mascara-mantova.webp',
  'v-molto-club-carate-brianza': '/images/events/cards-4x5/partner-clubs/molto-club-carate-brianza.webp',
  'v-movie-club-desio': '/images/events/cards-4x5/partner-clubs/movie-club-desio.webp',
  'v-nepentha-milano': '/images/events/cards-4x5/partner-clubs/nepentha-milano.webp',
  'v-noir-club-lissone': '/images/events/cards-4x5/partner-clubs/noir-club-lissone.webp',
  'v-old-fashion-milano': '/images/events/cards-4x5/partner-clubs/old-fashion-milano.webp',
  'v-oneway-club-sesto-san-giovanni': '/images/events/cards-4x5/partner-clubs/oneway-club-sesto-san-giovanni.webp',
  'v-piperita-milano': '/images/events/cards-4x5/partner-clubs/piperita-milano.webp',
  'v-q-club-milano': '/images/events/cards-4x5/partner-clubs/q-club-milano.webp',
  'v-qc-terme-bormio-bagni-nuovi': '/images/events/cards-4x5/partner-clubs/qc-terme-bormio-bagni-nuovi.webp',
  'v-qc-terme-bormio-bagni-vecchi': '/images/events/cards-4x5/partner-clubs/qc-terme-bormio-bagni-vecchi.webp',
  'v-rotonda-della-besana-milano': '/images/events/cards-4x5/partner-clubs/rotonda-della-besana-milano.webp',
  'v-spirit-de-milan': '/images/events/cards-4x5/partner-clubs/spirit-de-milan.webp',
  'v-tambourine-seregno': '/images/events/cards-4x5/partner-clubs/tambourine-seregno.webp',
  'v-tempio-del-futuro-perduto-milano': '/images/events/cards-4x5/partner-clubs/tempio-del-futuro-perduto-milano.webp',
  'v-the-box-courmayeur': '/images/events/cards-4x5/partner-clubs/the-box-courmayeur.webp',
  'v-tunnel-club-milano': '/images/events/cards-4x5/partner-clubs/tunnel-club-milano.webp',
  'v-ristorante-torre-milano': '/images/events/cards-4x5/partner-clubs/ristorante-torre-milano.webp',
  'v-innocenti-evasioni-terrazza-triennale': '/images/events/cards-4x5/partner-clubs/innocenti-evasioni-terrazza-triennale.webp',
  'v-philipps': '/images/events/cards-4x5/partner-clubs/philipps-milano.webp',
  'v-carlsbergol': '/images/events/cards-4x5/partner-clubs/carlsberg-ol-milano.webp',
  'v-tom': '/images/events/cards-4x5/partner-clubs/tom-the-ordinary-market-milano.webp',
  'v-bischeri': '/images/events/cards-4x5/partner-clubs/bischeri-milano.webp',
  'v-gate': '/images/events/cards-4x5/partner-clubs/gate-milano.webp',
  'v-pelledoca': '/images/events/cards-4x5/partner-clubs/pelledoca-milano.webp',
  'v-justme-garda': '/images/events/cards-4x5/partner-clubs/justme-garda-lake.webp',
  'v-setai-bergamo': '/images/events/cards-4x5/weekly-posters/setai-bergamo-saturday.webp',
  'v-capogiro-bergamo': '/images/events/cards-4x5/partner-clubs/capogiro-curno-bergamo.webp',
  'v-tiky-klub-bergamo': '/images/events/cards-4x5/weekly-posters/tiky-klub-bergamo-saturday.webp',
  'v-zero-club-bergamo': '/images/events/cards-4x5/weekly-posters/zero-club-bergamo-friday.webp',
  'v-qi-clubbing-brescia': '/images/seo-events/master/qiclubbing-01.webp',
  'v-number-one-brescia': '/images/events/cards-4x5/weekly-posters/number-one-brescia-saturday.webp',
  'v-vita-prive-brescia': '/images/events/cards-4x5/partner-clubs/vita-prive-brescia.webp',
  'v-hype-club-bergamo': '/images/events/cards-4x5/partner-clubs/hype-club-cortenuova-bergamo.webp',

  // Canonical EN/IT slugs & common aliases
  'just-me-milano': '/images/events/cards-4x5/partner-clubs/just-me-milano.webp',
  'just-me-milan': '/images/events/cards-4x5/partner-clubs/just-me-milano.webp',
  'justme': '/images/events/cards-4x5/partner-clubs/just-me-milano.webp',
  'pineta-club-milano': '/images/events/cards-4x5/partner-clubs/pineta-club-milano.webp',
  'pineta-milano': '/images/events/cards-4x5/partner-clubs/pineta-club-milano.webp',
  'pineta': '/images/events/cards-4x5/partner-clubs/pineta-club-milano.webp',
  'aria-club-milano': '/images/events/cards-4x5/partner-clubs/aria-club-milano.webp',
  'aria-milano': '/images/events/cards-4x5/partner-clubs/aria-club-milano.webp',
  'aria': '/images/events/cards-4x5/partner-clubs/aria-club-milano.webp',
  'voya-rooftop-milan': '/images/events/cards-4x5/partner-clubs/voya-rooftop-milan.webp',
  'voya-rooftop-milano': '/images/events/cards-4x5/partner-clubs/voya-rooftop-milan.webp',
  'voya': '/images/events/cards-4x5/partner-clubs/voya-rooftop-milan.webp',
  '55-milano': '/images/events/cards-4x5/partner-clubs/55-milano.webp',
  '55milano': '/images/events/cards-4x5/partner-clubs/55-milano.webp',
  'repvblic-milano': '/images/events/cards-4x5/partner-clubs/repvblic-milano.webp',
  'repvblic': '/images/events/cards-4x5/partner-clubs/repvblic-milano.webp',
  'play-club-milano': '/images/events/cards-4x5/partner-clubs/play-club-milano.webp',
  'playclub': '/images/events/cards-4x5/partner-clubs/play-club-milano.webp',
  '11-clubroom': '/images/events/cards-4x5/partner-clubs/11-clubroom.webp',
  '11-clubroom-milano': '/images/events/cards-4x5/partner-clubs/11-clubroom.webp',
  '11clubroom': '/images/events/cards-4x5/partner-clubs/11-clubroom.webp',
  'tocqueville-13-milano': '/images/events/cards-4x5/partner-clubs/tocqueville-13-milano.webp',
  'tocqueville-13': '/images/events/cards-4x5/partner-clubs/tocqueville-13-milano.webp',
  'tocqueville': '/images/events/cards-4x5/partner-clubs/tocqueville-13-milano.webp',
  'armani-prive-milano': '/images/events/cards-4x5/partner-clubs/armani-prive-milano.webp',
  'armani-prive': '/images/events/cards-4x5/partner-clubs/armani-prive-milano.webp',
  'volt-club-milano': '/images/events/cards-4x5/partner-clubs/volt-club-milano.webp',
  'volt': '/images/events/cards-4x5/partner-clubs/volt-club-milano.webp',
  'hollywood-club-milano': '/images/events/cards-4x5/partner-clubs/hollywood-club-milano.webp',
  'hollywood-milano': '/images/events/cards-4x5/partner-clubs/hollywood-club-milano.webp',
  'hollywood': '/images/events/cards-4x5/partner-clubs/hollywood-club-milano.webp',
  'the-club-milano': '/images/events/cards-4x5/partner-clubs/the-club-milano.webp',
  'theclub': '/images/events/cards-4x5/partner-clubs/the-club-milano.webp',
  'gattopardo-milano': '/images/events/cards-4x5/partner-clubs/gattopardo-milano.webp',
  'il-gattopardo-milano': '/images/events/cards-4x5/partner-clubs/gattopardo-milano.webp',
  'gattopardo': '/images/events/cards-4x5/partner-clubs/gattopardo-milano.webp',
  'mib-milano': '/images/events/cards-4x5/partner-clubs/mib-milano.webp',
  'mibmilano': '/images/events/cards-4x5/partner-clubs/mib-milano.webp',
  'church-81': '/images/events/cards-4x5/partner-clubs/church-81.webp',
  'church-81-milano': '/images/events/cards-4x5/partner-clubs/church-81.webp',
  'church81': '/images/events/cards-4x5/partner-clubs/church-81.webp',
  'terrazza-21': '/images/events/cards-4x5/partner-clubs/terrazza-21.webp',
  'terrazza-duomo-21': '/images/events/cards-4x5/partner-clubs/terrazza-21.webp',
  'terrazza21': '/images/events/cards-4x5/partner-clubs/terrazza-21.webp',
  'ceresio-7-milano': '/images/events/cards-4x5/partner-clubs/ceresio-7-milano.webp',
  'ceresio-7': '/images/events/cards-4x5/partner-clubs/ceresio-7-milano.webp',
  'alcatraz-milano': '/images/events/cards-4x5/partner-clubs/alcatraz-milano.webp',
  'alcatraz': '/images/events/cards-4x5/partner-clubs/alcatraz-milano.webp',
  'fabrique-milano': '/images/events/cards-4x5/partner-clubs/fabrique-milano.webp',
  'fabrique': '/images/events/cards-4x5/partner-clubs/fabrique-milano.webp',
  'amnesia-milano': '/images/events/cards-4x5/partner-clubs/amnesia-milano.webp',
  'amnesia': '/images/events/cards-4x5/partner-clubs/amnesia-milano.webp',
  'magazzini-generali-milano': '/images/events/cards-4x5/partner-clubs/magazzini-generali-milano.webp',
  'magazzini': '/images/events/cards-4x5/partner-clubs/magazzini-generali-milano.webp',
  'apollo-club-milano': '/images/events/cards-4x5/partner-clubs/apollo-club-milano.webp',
  'apollo': '/images/events/cards-4x5/partner-clubs/apollo-club-milano.webp',
  'loolapaloosa-milano': '/images/events/cards-4x5/partner-clubs/loolapaloosa-milano.webp',
  'loolapaloosa': '/images/events/cards-4x5/partner-clubs/loolapaloosa-milano.webp',
  'bobino-milano': '/images/events/cards-4x5/partner-clubs/bobino-milano.webp',
  'bobino': '/images/events/cards-4x5/partner-clubs/bobino-milano.webp',
  'dock-22-milano': '/images/events/cards-4x5/partner-clubs/dock-22-milano.webp',
  'dock22': '/images/events/cards-4x5/partner-clubs/dock-22-milano.webp',
  'super-club-milano': '/images/events/cards-4x5/partner-clubs/super-club-milano.webp',
  'radio-rooftop-bar-milano': '/images/events/cards-4x5/partner-clubs/radio-rooftop-bar-milano.webp',
  'the-roof-milano': '/images/events/cards-4x5/partner-clubs/the-roof-milano.webp',
  'terrazza-aperol-milano': '/images/events/cards-4x5/partner-clubs/terrazza-aperol-milano.webp',
  'terrazza-gallia-milano': '/images/events/cards-4x5/partner-clubs/terrazza-gallia-milano.webp',
  'the-dome-milano': '/images/events/cards-4x5/partner-clubs/the-dome-milano.webp',
  'teatro-alla-scala-milano': '/images/events/cards-4x5/partner-clubs/teatro-alla-scala-milano.webp',
  'teatro-manzoni-milano': '/images/events/cards-4x5/partner-clubs/teatro-manzoni-milano.webp',
  'teatro-carcano-milano': '/images/events/cards-4x5/partner-clubs/teatro-carcano-milano.webp',
  'zelig-cabaret-milano': '/images/events/cards-4x5/partner-clubs/zelig-cabaret-milano.webp',
  'qc-terme-milano': '/images/events/cards-4x5/partner-clubs/qc-terme-milano.webp',
  'the-beach-milano': '/images/events/cards-4x5/partner-clubs/the-beach-milano.webp',
  'stk-milan': '/images/events/cards-4x5/partner-clubs/stk-milan.webp',
  'atmosfera-tram-ristorante-milano': '/images/events/cards-4x5/partner-clubs/atmosfera-tram-ristorante-milano.webp',
  'camparino-in-galleria-milano': '/images/events/cards-4x5/partner-clubs/camparino-in-galleria-milano.webp',
  'serendepico-milano': '/images/events/cards-4x5/partner-clubs/serendepico-milano.webp',
  'santeria-toscana-31-milano': '/images/events/cards-4x5/partner-clubs/santeria-toscana-31-milano.webp',
  'stopesce-agrate-brianza': '/images/events/cards-4x5/partner-clubs/stopesce-agrate-brianza.webp',
  'palace-grand-hotel-varese': '/images/events/cards-4x5/partner-clubs/palace-grand-hotel-varese.webp',
  'palace-hotel-como': '/images/events/cards-4x5/partner-clubs/palace-hotel-como.webp',
  'super-g-cortina': '/images/events/cards-4x5/partner-clubs/super-g-cortina.webp',
  'super-g-campiglio': '/images/events/cards-4x5/partner-clubs/super-g-campiglio.webp',
  'super-g-cervinia': '/images/events/cards-4x5/partner-clubs/super-g-cervinia.webp',
  'zangola-madonna-di-campiglio': '/images/events/cards-4x5/partner-clubs/zangola-madonna-di-campiglio.webp',
  'qc-terme-san-pellegrino': '/images/events/cards-4x5/partner-clubs/qc-terme-san-pellegrino.webp',
  'rocket-club-milano': '/images/events/cards-4x5/partner-clubs/rocket-club-milano.webp',
  'shed-club-busto-arsizio': '/images/events/cards-4x5/partner-clubs/shed-club-busto-arsizio.webp',
  'terme-di-sirmione': '/images/events/cards-4x5/partner-clubs/terme-di-sirmione.webp',
  '1930-milano': '/images/events/cards-4x5/partner-clubs/1930-milano.webp',
  'charlie-disco-club-aprica': '/images/events/cards-4x5/partner-clubs/charlie-disco-club-aprica.webp',
  'mood-live-segrate': '/images/events/cards-4x5/partner-clubs/mood-live-segrate.webp',
  'le-rotonde-garlasco': '/images/events/cards-4x5/partner-clubs/le-rotonde-garlasco.webp',
  'masada-milano': '/images/events/cards-4x5/partner-clubs/masada-milano.webp',
  'mascara-mantova': '/images/events/cards-4x5/partner-clubs/mascara-mantova.webp',
  'molto-club-carate-brianza': '/images/events/cards-4x5/partner-clubs/molto-club-carate-brianza.webp',
  'movie-club-desio': '/images/events/cards-4x5/partner-clubs/movie-club-desio.webp',
  'nepentha-milano': '/images/events/cards-4x5/partner-clubs/nepentha-milano.webp',
  'noir-club-lissone': '/images/events/cards-4x5/partner-clubs/noir-club-lissone.webp',
  'old-fashion-milano': '/images/events/cards-4x5/partner-clubs/old-fashion-milano.webp',
  'oneway-club-sesto-san-giovanni': '/images/events/cards-4x5/partner-clubs/oneway-club-sesto-san-giovanni.webp',
  'piperita-milano': '/images/events/cards-4x5/partner-clubs/piperita-milano.webp',
  'q-club-milano': '/images/events/cards-4x5/partner-clubs/q-club-milano.webp',
  'qc-terme-bormio-bagni-nuovi': '/images/events/cards-4x5/partner-clubs/qc-terme-bormio-bagni-nuovi.webp',
  'qc-terme-bormio-bagni-vecchi': '/images/events/cards-4x5/partner-clubs/qc-terme-bormio-bagni-vecchi.webp',
  'rotonda-della-besana-milano': '/images/events/cards-4x5/partner-clubs/rotonda-della-besana-milano.webp',
  'spirit-de-milan': '/images/events/cards-4x5/partner-clubs/spirit-de-milan.webp',
  'tambourine-seregno': '/images/events/cards-4x5/partner-clubs/tambourine-seregno.webp',
  'tempio-del-futuro-perduto-milano': '/images/events/cards-4x5/partner-clubs/tempio-del-futuro-perduto-milano.webp',
  'the-box-courmayeur': '/images/events/cards-4x5/partner-clubs/the-box-courmayeur.webp',
  'tunnel-club-milano': '/images/events/cards-4x5/partner-clubs/tunnel-club-milano.webp',
  'ristorante-torre-milano': '/images/events/cards-4x5/partner-clubs/ristorante-torre-milano.webp',
  'innocenti-evasioni-terrazza-triennale': '/images/events/cards-4x5/partner-clubs/innocenti-evasioni-terrazza-triennale.webp',
  'philipps-milano': '/images/events/cards-4x5/partner-clubs/philipps-milano.webp',
  'philipps': '/images/events/cards-4x5/partner-clubs/philipps-milano.webp',
  'carlsberg-ol-milano': '/images/events/cards-4x5/partner-clubs/carlsberg-ol-milano.webp',
  'carlsbergol': '/images/events/cards-4x5/partner-clubs/carlsberg-ol-milano.webp',
  'tom-the-ordinary-market-milano': '/images/events/cards-4x5/partner-clubs/tom-the-ordinary-market-milano.webp',
  'tom': '/images/events/cards-4x5/partner-clubs/tom-the-ordinary-market-milano.webp',
  'bischeri-milano': '/images/events/cards-4x5/partner-clubs/bischeri-milano.webp',
  'bischeri': '/images/events/cards-4x5/partner-clubs/bischeri-milano.webp',
  'gate-milano': '/images/events/cards-4x5/partner-clubs/gate-milano.webp',
  'gate': '/images/events/cards-4x5/partner-clubs/gate-milano.webp',
  'pelledoca-milano': '/images/events/cards-4x5/partner-clubs/pelledoca-milano.webp',
  'pelledoca': '/images/events/cards-4x5/partner-clubs/pelledoca-milano.webp',
  'justme-garda-lake': '/images/events/cards-4x5/partner-clubs/justme-garda-lake.webp',
  'justme-garda': '/images/events/cards-4x5/partner-clubs/justme-garda-lake.webp',
  'setai-club-bergamo': '/images/events/cards-4x5/weekly-posters/setai-bergamo-saturday.webp',
  'capogiro-curno-bergamo': '/images/events/cards-4x5/partner-clubs/capogiro-curno-bergamo.webp',
  'tiky-klub-seriate-bergamo': '/images/events/cards-4x5/weekly-posters/tiky-klub-bergamo-saturday.webp',
  'zero-club-bergamo': '/images/events/cards-4x5/weekly-posters/zero-club-bergamo-friday.webp',
  'qi-clubbing-erbusco-brescia': '/images/seo-events/master/qiclubbing-01.webp',
  'number-one-corte-franca-brescia': '/images/events/cards-4x5/weekly-posters/number-one-brescia-saturday.webp',
  'vita-prive-brescia': '/images/events/cards-4x5/partner-clubs/vita-prive-brescia.webp',
  'hype-club-cortenuova-bergamo': '/images/events/cards-4x5/partner-clubs/hype-club-cortenuova-bergamo.webp',
};

const BRAND_STEM_MATCHERS: ReadonlyArray<[string, string]> = [
  ['vita-prive', '/images/events/cards-4x5/partner-clubs/vita-prive-brescia.webp'],
  ['hype-club', '/images/events/cards-4x5/partner-clubs/hype-club-cortenuova-bergamo.webp'],
  ['justme-garda', '/images/events/cards-4x5/partner-clubs/justme-garda-lake.webp'],
  ['just-me', '/images/events/cards-4x5/partner-clubs/just-me-milano.webp'],
  ['justme', '/images/events/cards-4x5/partner-clubs/just-me-milano.webp'],
  ['pineta', '/images/events/cards-4x5/partner-clubs/pineta-club-milano.webp'],
  ['aria', '/images/events/cards-4x5/partner-clubs/aria-club-milano.webp'],
  ['voya', '/images/events/cards-4x5/partner-clubs/voya-rooftop-milan.webp'],
  ['55-', '/images/events/cards-4x5/partner-clubs/55-milano.webp'],
  ['repvblic', '/images/events/cards-4x5/partner-clubs/repvblic-milano.webp'],
  ['carlsberg', '/images/events/cards-4x5/partner-clubs/carlsberg-ol-milano.webp'],
  ['tocqueville', '/images/events/cards-4x5/partner-clubs/tocqueville-13-milano.webp'],
  ['armani', '/images/events/cards-4x5/partner-clubs/armani-prive-milano.webp'],
  ['volt', '/images/events/cards-4x5/partner-clubs/volt-club-milano.webp'],
  ['hollywood', '/images/events/cards-4x5/partner-clubs/hollywood-club-milano.webp'],
  ['11-clubroom', '/images/events/cards-4x5/partner-clubs/11-clubroom.webp'],
  ['11clubroom', '/images/events/cards-4x5/partner-clubs/11-clubroom.webp'],
  ['gattopardo', '/images/events/cards-4x5/partner-clubs/gattopardo-milano.webp'],
  ['the-club', '/images/events/cards-4x5/partner-clubs/the-club-milano.webp'],
  ['mib', '/images/events/cards-4x5/partner-clubs/mib-milano.webp'],
  ['church-81', '/images/events/cards-4x5/partner-clubs/church-81.webp'],
  ['terrazza-21', '/images/events/cards-4x5/partner-clubs/terrazza-21.webp'],
  ['terrazza-duomo', '/images/events/cards-4x5/partner-clubs/terrazza-21.webp'],
  ['ceresio', '/images/events/cards-4x5/partner-clubs/ceresio-7-milano.webp'],
  ['alcatraz', '/images/events/cards-4x5/partner-clubs/alcatraz-milano.webp'],
  ['fabrique', '/images/events/cards-4x5/partner-clubs/fabrique-milano.webp'],
  ['amnesia', '/images/events/cards-4x5/partner-clubs/amnesia-milano.webp'],
  ['magazzini', '/images/events/cards-4x5/partner-clubs/magazzini-generali-milano.webp'],
  ['apollo', '/images/events/cards-4x5/partner-clubs/apollo-club-milano.webp'],
  ['loolapaloosa', '/images/events/cards-4x5/partner-clubs/loolapaloosa-milano.webp'],
  ['bobino', '/images/events/cards-4x5/partner-clubs/bobino-milano.webp'],
  ['dock-22', '/images/events/cards-4x5/partner-clubs/dock-22-milano.webp'],
  ['play-club', '/images/events/cards-4x5/partner-clubs/play-club-milano.webp'],
  ['super-club', '/images/events/cards-4x5/partner-clubs/super-club-milano.webp'],
  ['radio-rooftop', '/images/events/cards-4x5/partner-clubs/radio-rooftop-bar-milano.webp'],
  ['the-roof', '/images/events/cards-4x5/partner-clubs/the-roof-milano.webp'],
  ['terrazza-aperol', '/images/events/cards-4x5/partner-clubs/terrazza-aperol-milano.webp'],
  ['terrazza-gallia', '/images/events/cards-4x5/partner-clubs/terrazza-gallia-milano.webp'],
  ['the-dome', '/images/events/cards-4x5/partner-clubs/the-dome-milano.webp'],
  // PRODUZIONE-A:stem START
  ['dolce-luna', '/images/events/cards-4x5/partner-clubs/agriturismo-dolce-luna-milano.webp'],
  ['albergo-terminus', '/images/events/cards-4x5/partner-clubs/albergo-terminus-como.webp'],
  ['apophis', '/images/events/cards-4x5/partner-clubs/apophis-club-milano.webp'],
  ['arco-della-pace', '/images/events/cards-4x5/partner-clubs/arco-della-pace-milano.webp'],
  ['backdoor43', '/images/events/cards-4x5/partner-clubs/backdoor43-milano.webp'],
  ['baita-motoslitta', '/images/events/cards-4x5/partner-clubs/chalet-dei-rododendri-bormio.webp'],
  ['base-milano', '/images/events/cards-4x5/partner-clubs/base-milano.webp'],
  ['navigami', '/images/events/cards-4x5/partner-clubs/navigami-navigli-milano.webp'],
  ['biko-milano', '/images/events/cards-4x5/partner-clubs/biko-milano.webp'],
  ['black-hole', '/images/events/cards-4x5/partner-clubs/black-hole-milano.webp'],
  ['bloom-mezzago', '/images/events/cards-4x5/partner-clubs/bloom-mezzago.webp'],
  ['blue-note', '/images/events/cards-4x5/partner-clubs/blue-note-milano.webp'],
  ['bobadilla', '/images/events/cards-4x5/partner-clubs/bobadilla-dalmine.webp'],
  ['bolgia', '/images/events/cards-4x5/partner-clubs/bolgia-osio-sopra.webp'],
  ['residence-le-orchidee', '/images/events/cards-4x5/partner-clubs/residence-le-orchidee-bormio.webp'],
  ['caciara', '/images/events/cards-4x5/partner-clubs/caciara-milano.webp'],
  ['carroponte', '/images/events/cards-4x5/partner-clubs/carroponte-sesto.webp'],
  ['cascina-corten', '/images/events/cards-4x5/partner-clubs/cascina-corten-milano.webp'],
  ['castello-di-malpaga', '/images/events/cards-4x5/partner-clubs/castello-di-malpaga.webp'],
  ['castello-sforzesco', '/images/events/cards-4x5/partner-clubs/castello-sforzesco-milano.webp'],
  ['ciq-milano', '/images/events/cards-4x5/partner-clubs/ciq-milano.webp'],
  ['circus-beatclub', '/images/events/cards-4x5/partner-clubs/circus-beatclub-brescia.webp'],
  ['coco-beach', '/images/events/cards-4x5/partner-clubs/coco-beach-lonato.webp'],
  ['cost-22', '/images/events/cards-4x5/partner-clubs/cost-milano.webp'],
  ['darsena-navigli', '/images/events/cards-4x5/partner-clubs/darsena-navigli-milano.webp'],
  ['frezza', '/images/events/cards-4x5/partner-clubs/frezza-milano.webp'],
  ['principe-di-savoia', '/images/events/cards-4x5/partner-clubs/principe-di-savoia-milano.webp'],
  ['il-fortino', '/images/events/cards-4x5/partner-clubs/il-fortino-milano.webp'],
  ['il-marchese', '/images/events/cards-4x5/partner-clubs/il-marchese-milano.webp'],
  ['jazz-cafe', '/images/events/cards-4x5/partner-clubs/jazz-cafe-milano.webp'],
  ['juliette', '/images/events/cards-4x5/partner-clubs/juliette-cremona.webp'],
  ['live-club-trezzo', '/images/events/cards-4x5/partner-clubs/live-club-trezzo.webp'],
  ['kosmo-milano', '/images/events/cards-4x5/partner-clubs/kosmo-livigno.webp'],
  ['orsa-maggiore', '/images/events/cards-4x5/partner-clubs/orsa-maggiore-lecco.webp'],
  ['gae-aulenti', '/images/events/cards-4x5/partner-clubs/piazza-gae-aulenti-milano.webp'],
  ['sheraton', '/images/events/cards-4x5/partner-clubs/sheraton-milan-san-siro.webp'],
  ['villa-fenaroli', '/images/events/cards-4x5/partner-clubs/villa-fenaroli-rezzato.webp'],
  // PRODUZIONE-A:stem END
  ['teatro-alla-scala', '/images/events/cards-4x5/partner-clubs/teatro-alla-scala-milano.webp'],
  ['teatro-manzoni-milano', '/images/events/cards-4x5/partner-clubs/teatro-manzoni-milano.webp'],
  ['teatro-carcano', '/images/events/cards-4x5/partner-clubs/teatro-carcano-milano.webp'],
  ['zelig-cabaret', '/images/events/cards-4x5/partner-clubs/zelig-cabaret-milano.webp'],
  ['qc-terme-milano', '/images/events/cards-4x5/partner-clubs/qc-terme-milano.webp'],
  ['the-beach-milano', '/images/events/cards-4x5/partner-clubs/the-beach-milano.webp'],
  ['stk-milan', '/images/events/cards-4x5/partner-clubs/stk-milan.webp'],
  ['atmosfera-tram', '/images/events/cards-4x5/partner-clubs/atmosfera-tram-ristorante-milano.webp'],
  ['camparino', '/images/events/cards-4x5/partner-clubs/camparino-in-galleria-milano.webp'],
  ['serendepico', '/images/events/cards-4x5/partner-clubs/serendepico-milano.webp'],
  ['santeria-toscana', '/images/events/cards-4x5/partner-clubs/santeria-toscana-31-milano.webp'],
  ['stopesce', '/images/events/cards-4x5/partner-clubs/stopesce-agrate-brianza.webp'],
  ['palace-grand-hotel-varese', '/images/events/cards-4x5/partner-clubs/palace-grand-hotel-varese.webp'],
  ['palace-hotel-como', '/images/events/cards-4x5/partner-clubs/palace-hotel-como.webp'],
  ['super-g-cortina', '/images/events/cards-4x5/partner-clubs/super-g-cortina.webp'],
  ['super-g-campiglio', '/images/events/cards-4x5/partner-clubs/super-g-campiglio.webp'],
  ['super-g-cervinia', '/images/events/cards-4x5/partner-clubs/super-g-cervinia.webp'],
  ['zangola', '/images/events/cards-4x5/partner-clubs/zangola-madonna-di-campiglio.webp'],
  ['qc-terme-san-pellegrino', '/images/events/cards-4x5/partner-clubs/qc-terme-san-pellegrino.webp'],
  ['rocket-club', '/images/events/cards-4x5/partner-clubs/rocket-club-milano.webp'],
  ['shed-club', '/images/events/cards-4x5/partner-clubs/shed-club-busto-arsizio.webp'],
  ['terme-di-sirmione', '/images/events/cards-4x5/partner-clubs/terme-di-sirmione.webp'],
  ['1930-milano', '/images/events/cards-4x5/partner-clubs/1930-milano.webp'],
  ['charlie-disco', '/images/events/cards-4x5/partner-clubs/charlie-disco-club-aprica.webp'],
  ['mood-live', '/images/events/cards-4x5/partner-clubs/mood-live-segrate.webp'],
  ['le-rotonde', '/images/events/cards-4x5/partner-clubs/le-rotonde-garlasco.webp'],
  ['masada', '/images/events/cards-4x5/partner-clubs/masada-milano.webp'],
  ['mascara', '/images/events/cards-4x5/partner-clubs/mascara-mantova.webp'],
  ['molto-club', '/images/events/cards-4x5/partner-clubs/molto-club-carate-brianza.webp'],
  ['movie-club', '/images/events/cards-4x5/partner-clubs/movie-club-desio.webp'],
  ['nepentha', '/images/events/cards-4x5/partner-clubs/nepentha-milano.webp'],
  ['noir-club', '/images/events/cards-4x5/partner-clubs/noir-club-lissone.webp'],
  ['old-fashion', '/images/events/cards-4x5/partner-clubs/old-fashion-milano.webp'],
  ['oneway', '/images/events/cards-4x5/partner-clubs/oneway-club-sesto-san-giovanni.webp'],
  ['piperita', '/images/events/cards-4x5/partner-clubs/piperita-milano.webp'],
  ['q-club-milano', '/images/events/cards-4x5/partner-clubs/q-club-milano.webp'],
  ['bagni-nuovi', '/images/events/cards-4x5/partner-clubs/qc-terme-bormio-bagni-nuovi.webp'],
  ['bagni-vecchi', '/images/events/cards-4x5/partner-clubs/qc-terme-bormio-bagni-vecchi.webp'],
  ['rotonda-della-besana', '/images/events/cards-4x5/partner-clubs/rotonda-della-besana-milano.webp'],
  ['spirit-de-milan', '/images/events/cards-4x5/partner-clubs/spirit-de-milan.webp'],
  ['tambourine', '/images/events/cards-4x5/partner-clubs/tambourine-seregno.webp'],
  ['tempio-del-futuro', '/images/events/cards-4x5/partner-clubs/tempio-del-futuro-perduto-milano.webp'],
  ['the-box-courmayeur', '/images/events/cards-4x5/partner-clubs/the-box-courmayeur.webp'],
  ['tunnel-club', '/images/events/cards-4x5/partner-clubs/tunnel-club-milano.webp'],
  ['ristorante-torre', '/images/events/cards-4x5/partner-clubs/ristorante-torre-milano.webp'],
  ['triennale', '/images/events/cards-4x5/partner-clubs/innocenti-evasioni-terrazza-triennale.webp'],
  ['philipps', '/images/events/cards-4x5/partner-clubs/philipps-milano.webp'],
  ['tom-', '/images/events/cards-4x5/partner-clubs/tom-the-ordinary-market-milano.webp'],
  ['bischeri', '/images/events/cards-4x5/partner-clubs/bischeri-milano.webp'],
  ['gate-', '/images/events/cards-4x5/partner-clubs/gate-milano.webp'],
  ['pelledoca', '/images/events/cards-4x5/partner-clubs/pelledoca-milano.webp'],
  ['setai', '/images/events/cards-4x5/weekly-posters/setai-bergamo-saturday.webp'],
  ['capogiro', '/images/events/cards-4x5/partner-clubs/capogiro-curno-bergamo.webp'],
  ['tiky', '/images/events/cards-4x5/weekly-posters/tiky-klub-bergamo-saturday.webp'],
  ['zero-club', '/images/events/cards-4x5/weekly-posters/zero-club-bergamo-friday.webp'],
  ['qi-clubbing', '/images/seo-events/master/qiclubbing-01.webp'],
  ['number-one', '/images/events/cards-4x5/weekly-posters/number-one-brescia-saturday.webp'],
];

export type VenueLikeForCard =
  | string
  | { id?: string | null; slugs?: { en?: string | null; it?: string | null } | null; slug?: string | null }
  | undefined
  | null;

export function getVenueCardPhoto4x5(venueOrIdOrSlug: VenueLikeForCard): string {
  let raw = '';
  if (typeof venueOrIdOrSlug === 'string') {
    raw = venueOrIdOrSlug;
  } else if (venueOrIdOrSlug && typeof venueOrIdOrSlug === 'object') {
    raw =
      venueOrIdOrSlug.id ||
      venueOrIdOrSlug.slugs?.en ||
      venueOrIdOrSlug.slugs?.it ||
      venueOrIdOrSlug.slug ||
      '';
  }
  const clean = raw.trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  if (!clean) return '/images/events/cards-4x5/partner-clubs/just-me-milano.webp';
  const direct = VENUE_CARD_4X5_BY_KEY[clean] || VENUE_CARD_4X5_BY_KEY[`v-${clean}`];
  if (direct) return direct;
  const lastSeg = clean.split('/').pop() || clean;
  if (VENUE_CARD_4X5_BY_KEY[lastSeg]) return VENUE_CARD_4X5_BY_KEY[lastSeg];
  for (const [stem, img] of BRAND_STEM_MATCHERS) {
    if (lastSeg.includes(stem)) return img;
  }
  return '/images/pillars/clubs-hero.webp';
}

const ZONE_CARD_4X5_BY_SLUG: Readonly<Record<string, string>> = {
  'corso-como': '/images/zones/zone-corso-como.webp',
  'navigli': '/images/zones/zone-navigli.webp',
  'brera': '/images/zones/zone-brera.webp',
  'isola': '/images/zones/zone-isola.webp',
  'arco-della-pace': '/images/zones/zone-arco-della-pace.webp',
  'parco-sempione': '/images/pillars/zone-01.webp',
  'sempione': '/images/pillars/zone-01.webp',
  'duomo-san-babila': '/images/pillars/zone-02.webp',
  'duomo': '/images/pillars/zone-02.webp',
  'san-siro': '/images/pillars/zone-03.webp',
  'citylife-portello': '/images/pillars/zone-04.webp',
  'citylife': '/images/pillars/zone-04.webp',
  'porta-romana': '/images/zones/zone-porta-romana.webp',
  'porta-venezia': '/images/zones/zone-porta-venezia.webp',
  'lambrate': '/images/zones/zone-lambrate.webp',
  'nolo': '/images/zones/zone-nolo.webp',
  'ripamonti': '/images/zones/zone-ripamonti.webp',
  'tortona': '/images/pillars/zone-05.webp',
  'porta-nuova': '/images/pillars/zone-06.webp',
  'garibaldi': '/images/pillars/zone-06.webp',
  'moscova': '/images/pillars/zone-07.webp',
  'quadrilatero-della-moda': '/images/pillars/zone-08.webp',
  'montenapoleone': '/images/pillars/zone-08.webp',
  'bicocca': '/images/pillars/zone-09.webp',
  'centrale': '/images/pillars/zone-10.webp',
  'mecenate': '/images/pillars/zone-11.webp',
  'idroscalo': '/images/pillars/zone-12.webp',
  'colonne-di-san-lorenzo': '/images/pillars/zone-13.webp',
  'citta-studi': '/images/pillars/zone-14.webp',
};

export function getZoneCardPhoto4x5(zoneSlug: string | undefined | null, fallbackIndex = 0): string {
  const clean = (zoneSlug || '').trim().toLowerCase().split('/').pop() || '';
  if (ZONE_CARD_4X5_BY_SLUG[clean]) return ZONE_CARD_4X5_BY_SLUG[clean];
  for (const [k, v] of Object.entries(ZONE_CARD_4X5_BY_SLUG)) {
    if (clean.includes(k)) return v;
  }
  const idx = ((fallbackIndex % 14) + 14) % 14 + 1;
  return `/images/pillars/zone-${String(idx).padStart(2, '0')}.webp`;
}

const GENRE_CARD_4X5_BY_SLUG: Readonly<Record<string, string>> = {
  'techno': '/images/genres/techno-hero.webp',
  'house': '/images/genres/house-hero.webp',
  'hip-hop': '/images/genres/hip-hop-hero.webp',
  'reggaeton': '/images/genres/latin-hero.webp',
  'latin': '/images/genres/latin-hero.webp',
  'commercial': '/images/genres/commercial-hero.webp',
  'afrobeats': '/images/genres/afrobeats-hero.webp',
  'afro-house': '/images/genres/afrobeats-hero.webp',
  'open-format': '/images/genres/open-format-hero.webp',
  'cena-cantata': '/images/pillars/genre-card-01.webp',
  'dinner-show': '/images/pillars/genre-card-01.webp',
  'electronic': '/images/pillars/genre-card-02.webp',
  'edm': '/images/pillars/genre-card-03.webp',
  'live-music': '/images/pillars/genre-card-04.webp',
  'indie': '/images/pillars/genre-card-05.webp',
};

export function getGenreCardPhoto4x5(genreSlug: string | undefined | null, fallbackIndex = 0): string {
  const clean = (genreSlug || '').trim().toLowerCase().split('/').pop() || '';
  if (GENRE_CARD_4X5_BY_SLUG[clean]) return GENRE_CARD_4X5_BY_SLUG[clean];
  for (const [k, v] of Object.entries(GENRE_CARD_4X5_BY_SLUG)) {
    if (clean.includes(k)) return v;
  }
  const idx = ((fallbackIndex % 10) + 10) % 10 + 1;
  return `/images/pillars/genre-card-${String(idx).padStart(2, '0')}.webp`;
}

const CAPODANNO_CATEGORY_POSTER_4X5: Readonly<Record<string, string>> = {
  'capodanno-2027': '/images/events/cards-4x5/capodanno-categories/capodanno-2027.webp',
  'eventi-capodanno-milano-2027': '/images/events/cards-4x5/capodanno-categories/capodanno-2027.webp',
  'capodanno-solo-traveler-milano': '/images/events/cards-4x5/capodanno-categories/capodanno-solo-traveler-milano.webp',
  'capodanno-luna-di-miele-milano': '/images/events/cards-4x5/capodanno-categories/capodanno-luna-di-miele-milano.webp',
  'capodanno-social-table-milano': '/images/events/cards-4x5/capodanno-categories/capodanno-social-table-milano.webp',
  'capodanno-rooftop-milano': '/images/events/cards-4x5/capodanno-categories/capodanno-rooftop-milano.webp',
  'capodanno-discoteche-milano': '/images/events/cards-4x5/capodanno-categories/capodanno-discoteche-milano.webp',
  'capodanno-locali-cenone-milano': '/images/events/cards-4x5/capodanno-categories/capodanno-locali-cenone-milano.webp',
  'capodanno-famiglie-bambini-milano': '/images/events/cards-4x5/capodanno-categories/capodanno-famiglie-bambini-milano.webp',
  'capodanno-hotel-5-stelle-ville-castelli': '/images/events/cards-4x5/capodanno-categories/capodanno-hotel-5-stelle-ville-castelli.webp',
  'capodanno-coppie-romantico-milano': '/images/events/cards-4x5/capodanno-categories/capodanno-coppie-romantico-milano.webp',
  'capodanno-single-milano': '/images/events/cards-4x5/capodanno-categories/capodanno-single-milano.webp',
  'capodanno-single-over-40-50-milano': '/images/events/cards-4x5/capodanno-categories/capodanno-single-over-40-50-milano.webp',
  'capodanno-over-30-40-milano': '/images/events/cards-4x5/capodanno-categories/capodanno-over-30-40-milano.webp',
  'capodanno-techno-elettronica-milano': '/images/events/cards-4x5/capodanno-categories/capodanno-techno-elettronica-milano.webp',
  'capodanno-latino-reggaeton-hiphop-milano': '/images/events/cards-4x5/capodanno-categories/capodanno-latino-reggaeton-hiphop-milano.webp',
  'capodanno-economico-low-cost-milano': '/images/events/cards-4x5/capodanno-categories/capodanno-economico-low-cost-milano.webp',
  'capodanno-terme-spa-baita-montagna': '/images/events/cards-4x5/capodanno-categories/capodanno-terme-spa-baita-montagna.webp',
  'capodanno-speciale': '/images/events/cards-4x5/capodanno-categories/capodanno-speciale.webp',
  'capodanno-lombardia': '/images/events/cards-4x5/capodanno-categories/capodanno-lombardia.webp',
  'capodanno-in-piazza': '/images/events/cards-4x5/capodanno-categories/capodanno-in-piazza.webp',
};

const REVERSE_CAPODANNO_CATEGORY_SLUG_MAP: Readonly<Record<string, string>> = (() => {
  const m: Record<string, string> = {
    'capodanno-2027': 'capodanno-2027',
    'new-years-eve-2027': 'capodanno-2027',
    'eventi-capodanno-milano-2027': 'capodanno-2027',
    'capodanno-speciale-milano': 'capodanno-speciale',
    'capodanno-speciale-milano-2027': 'capodanno-speciale',
    'capodanno-in-piazza-milano': 'capodanno-in-piazza',
    'capodanno-in-piazza-milano-2027': 'capodanno-in-piazza',
  };
  for (const k of Object.keys(CAPODANNO_CATEGORY_POSTER_4X5)) {
    m[k] = k === 'eventi-capodanno-milano-2027' ? 'capodanno-2027' : k;
  }
  for (const nav of Object.values(CAPODANNO_NAVIGATION)) {
    if (nav.slug) m[nav.slug.toLowerCase()] = 'capodanno-2027';
    for (const [catId, locSlug] of Object.entries(nav.categories)) {
      if (locSlug) {
        const ls = locSlug.toLowerCase();
        m[ls] = catId;
        m[ls.replace(/-2027$/, '')] = catId;
      }
    }
  }
  return m;
})();

const CAPODANNO_SINGLE_EVENT_BASE_SET = new Set<string>(
  CAPODANNO_EVENT_BASE_SLUGS.map((s) => s.toLowerCase()),
);

export function isCapodannoCategorySlugAnyLocale(slugOrPath: string | undefined | null): boolean {
  const clean = (slugOrPath || '').trim().toLowerCase().split('?')[0].split('#')[0].split('/').filter(Boolean).pop() || '';
  if (!clean) return false;
  const stripped = clean === 'capodanno-2027' || clean === 'new-years-eve-2027' ? clean : clean.replace(/-2027$/, '');
  return Boolean(REVERSE_CAPODANNO_CATEGORY_SLUG_MAP[clean] || REVERSE_CAPODANNO_CATEGORY_SLUG_MAP[stripped]);
}

export function getCapodannoCategoryCardPoster4x5(catSlug: string | undefined | null): string {
  const clean = (catSlug || '').trim().toLowerCase().split('?')[0].split('#')[0].split('/').filter(Boolean).pop() || '';
  const canonicalId =
    REVERSE_CAPODANNO_CATEGORY_SLUG_MAP[clean] ||
    REVERSE_CAPODANNO_CATEGORY_SLUG_MAP[
      clean === 'capodanno-2027' || clean === 'eventi-capodanno-milano-2027'
        ? clean
        : clean.replace(/-2027$/, '')
    ];
  if (canonicalId && CAPODANNO_CATEGORY_POSTER_4X5[canonicalId]) {
    return CAPODANNO_CATEGORY_POSTER_4X5[canonicalId];
  }
  if (CAPODANNO_CATEGORY_POSTER_4X5[clean]) return CAPODANNO_CATEGORY_POSTER_4X5[clean];
  return '/images/events/cards-4x5/capodanno-categories/capodanno-2027.webp';
}

const VENUE_GUIDE_ID_MAP: Readonly<Record<string, string>> = {
  'g-15': 'v-justme',
  'g-16': 'v-pineta',
  'g-17': 'v-aria',
  'g-18': 'v-voya',
  'g-19': 'v-55milano',
  'g-20': 'v-repvblic',
  'g-21': 'v-tocqueville',
  'g-22': 'v-armani-prive',
  'g-23': 'v-volt',
  'g-24': 'v-alcatraz',
  'g-25': 'v-fabrique',
  'g-26': 'v-amnesia',
  'g-27': 'v-hollywood',
  'g-28': 'v-theclub',
  'g-29': 'v-11clubroom',
  'g-30': 'v-gattopardo',
  'g-31': 'v-mibmilano',
  'g-33': 'v-ceresio-7',
  'g-34': 'v-apollo',
  'g-35': 'v-magazzini',
  'g-36': 'v-church81',
  'g-37': 'v-loolapaloosa',
  'g-38': 'v-bobino',
  'g-39': 'v-dock22',
  'g-40': 'v-super-club-milano',
  'g-126': 'v-philipps',
  'g-129': 'v-radio-rooftop-bar-milano',
  'g-154': 'v-philipps',
  'g-156': 'v-voya',
  'g-187': 'v-voya',
  'g-188': 'v-voya',
  'g-189': 'v-voya',
  'g-190': 'v-bischeri',
  'g-191': 'v-blue-note-milano',
  'g-192': 'v-vita-prive-brescia',
  'g-193': 'v-super-club-milano',
  'g-195': 'v-philipps',
  'g-196': 'v-justme',
  'g-197': 'v-pineta',
  'g-157': 'v-justme',
};

const GUIDE_CARD_HERO_4X5_BY_ID: Readonly<Record<string, string>> = {
  'g-162': '/images/seo-events/master/voya-rooftop-nye-2027-04.webp',
  'g-187': '/images/seo-events/master/voya-rooftop-nye-2027-01.webp',
  'g-188': '/images/seo-events/master/voya-rooftop-nye-2027-03.webp',
  'g-189': '/images/seo-events/master/voya-rooftop-nye-2027-02.webp',
  'g-190': '/images/seo-events/master/bischeri-milano-03.webp',
  'g-191': '/images/seo-events/master/blue-note-milano.webp',
  'g-192': '/images/seo-events/master/vitaprive-01.webp',
  'g-193': '/images/seo-events/master/super-club-milano-01.webp',
  'g-194': '/images/guides-editorial/just-me-vip-table.webp',
  'g-195': '/images/guides-editorial/philipps-plein-bottle-parade.webp',
  'g-196': '/images/seo-events/master/capodanno-justme-milano-torre-branca.webp',
  'g-197': '/images/guides-editorial/pineta-dancefloor.webp',
  'g-198': '/images/seo-events/master/voya-rooftop-nye-2027-05.webp',
  'g-199': '/images/pillars/intent-international-02.webp',
  'g-200': '/images/guides-editorial/philipps-plein-chandeliers.webp',
  'g-201': '/images/pillars/concierge-hero.webp',
  'g-202': '/images/pillars/intent-21plus-02.webp',
  'g-203': '/images/guides-editorial/urban-milano-madison-consolle-dj.webp',
};

const DISJOINT_EDITORIAL_GUIDE_POOL: readonly string[] = [
  '/images/guides-editorial/just-me-pavilion.webp',
  '/images/guides-editorial/voya-rooftop-20f.webp',
  '/images/guides-editorial/fiftyfive-loft.webp',
  '/images/guides-editorial/repvblic-vip-lounge.webp',
  '/images/guides-editorial/carlsberg-ol-stage-candles.webp',
  '/images/guides-editorial/armani-prive-lounge.webp',
  '/images/guides-editorial/ceresio-pool-dusk.webp',
  '/images/guides-editorial/gattopardo-nave.webp',
  '/images/guides-editorial/hollywood-corso-como.webp',
  '/images/guides-editorial/philipps-plein-chandeliers.webp',
  '/images/guides-editorial/the-club-brera.webp',
  '/images/guides-editorial/tom-milano-dinner.webp',
  '/images/guides-editorial/bischeri-dinner.webp',
  '/images/guides-editorial/apollo-navigli.webp',
  '/images/guides-editorial/gate-neon.webp',
  '/images/guides-editorial/radio-skyline-dusk.webp',
  '/images/guides-editorial/just-me-vip-table.webp',
  '/images/guides-editorial/pineta-vip.webp',
  '/images/guides-editorial/philipps-plein-dinnershow.webp',
  '/images/guides-editorial/the-club-vip-bottles.webp',
  '/images/guides-editorial/bischeri-gala.webp',
  '/images/guides-editorial/terme-villa-gala.webp',
  '/images/guides-editorial/palace-como-fireworks.webp',
  '/images/guides-editorial/terminus-como-lake.webp',
  '/images/guides-editorial/barchetta-como-dining.webp',
  '/images/pillars/vip-tables-01.webp',
  '/images/pillars/bottle-prices-01.webp',
  '/images/pillars/bottle-prices-04.webp',
  '/images/pillars/door-policy-01.webp',
  '/images/pillars/door-policy-02.webp',
  '/images/pillars/door-policy-03.webp',
  '/images/pillars/door-policy-04.webp',
  '/images/pillars/aperitivo-01.webp',
  '/images/pillars/aperitivo-02.webp',
  '/images/events/cards-4x5/hubs-typology/aperitivo-hub.webp',
  '/images/pillars/aperitivo-04.webp',
  '/images/pillars/rooftops-01.webp',
  '/images/pillars/rooftops-02.webp',
  '/images/pillars/rooftops-03.webp',
  '/images/pillars/rooftops-04.webp',
  '/images/pillars/concierge-01.webp',
  '/images/pillars/concierge-02.webp',
  '/images/pillars/concierge-03.webp',
  '/images/pillars/football-afterparties-01.webp',
  '/images/pillars/football-afterparties-02.webp',
  '/images/pillars/concert-afterparties-01.webp',
  '/images/pillars/concert-afterparties-02.webp',
  '/images/pillars/intent-erasmus-01.webp',
  '/images/pillars/intent-18plus-01.webp',
  '/images/pillars/intent-21plus-01.webp',
  '/images/pillars/intent-international-01.webp',
];

function stableHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const VOYA_G187_CARD_KEYS = new Set(["capodanno-halal-milano-2027-cenone-voya-rooftop-certificato", "ewwel-tas-sena-halal-milan-2027-voya-rooftop", "g-187", "halal-aastavahetus-milano-2027-ohtusook-voya-rooftop", "halal-docek-nove-godine-milano-2027-vecera-voya-rooftop", "halal-docek-nove-godine-milano-2027-voya-rooftop", "halal-gamlarskvold-milano-2027-kvoldverdur-voya-rooftop", "halal-naujieji-metai-milanas-2027-voya-rooftop", "halal-new-years-eve-milan-2027-voya-rooftop-certified-dinner", "halal-nova-godina-milano-2027-vecera-voya-rooftop", "halal-nova-godina-milano-2027-vecherya-voya-rooftop", "halal-novyj-god-milan-2027-uzhin-voya-rooftop", "halal-novyj-rik-milan-2027-vecherya-voya-rooftop", "halal-nyarsafton-milano-2027-middag-voya-rooftop", "halal-nytaarsaften-milano-2027-middag-voya-rooftop", "halal-nyttaarsaften-milano-2027-middag-voya-rooftop", "halal-oud-en-nieuw-milaan-2027-diner-voya-rooftop", "halal-protochronia-milano-2027-deipno-voya-rooftop", "halal-silvester-milano-2027-vecera-voya-rooftop", "halal-silvestr-milan-2027-vecere-voya-rooftop", "halal-silvestrovanje-milano-2027-vecerja-voya-rooftop", "halal-szilveszter-milano-2027-vacsora-voya-rooftop", "halal-uusivuosi-milano-2027-illallinen-voya-rooftop", "halal-vecgada-vakars-milana-2027-voya-rooftop", "milan-qingzhen-kuanian-2027-voya-rooftop-wanban", "milano-helal-yilbasi-2027-voya-rooftop-sertifikali-yemek", "nochevieja-halal-milan-2027-cena-voya-rooftop-certificada", "nouvel-an-halal-milan-2027-diner-voya-rooftop-certifie", "oiche-chinn-bliana-halal-milano-2027-voya-rooftop", "ras-alsana-halal-milan-2027-asha-voya-rooftop", "reveillon-halal-milao-2027-jantar-voya-rooftop-certificado", "revelion-halal-milano-2027-cina-voya-rooftop-certificata", "silvester-halal-mailand-2027-galadinner-voya-rooftop", "sylwester-halal-mediolan-2027-kolacja-voya-rooftop", "viti-i-ri-hallall-milano-2027-darka-voya-rooftop"]);
const VOYA_G188_CARD_KEYS = new Set(["capodanno-kosher-milano-2027-cenone-voya-rooftop-certificato", "ewwel-tas-sena-kosher-milan-2027-voya-rooftop", "g-188", "koser-docek-nove-godine-milano-2027-vecera-voya-rooftop", "koser-docek-nove-godine-milano-2027-voya-rooftop", "koser-nova-godina-milano-2027-vecera-voya-rooftop", "koser-silvester-milano-2027-vecera-voya-rooftop", "koser-silvestr-milan-2027-vecere-voya-rooftop", "koser-silvestrovanje-milano-2027-vecerja-voya-rooftop", "koser-szilveszter-milano-2027-vacsora-voya-rooftop", "kosera-vecgada-vakars-milana-2027-voya-rooftop", "koseriniai-naujieji-metai-milanas-2027-voya-rooftop", "kosher-aastavahetus-milano-2027-ohtusook-voya-rooftop", "kosher-gamlarskvold-milano-2027-kvoldverdur-voya-rooftop", "kosher-new-years-eve-milan-2027-voya-rooftop-certified-dinner", "kosher-nova-godina-milano-2027-vecherya-voya-rooftop", "kosher-nyarsafton-milano-2027-middag-voya-rooftop", "kosher-nytaarsaften-milano-2027-middag-voya-rooftop", "kosher-nyttaarsaften-milano-2027-middag-voya-rooftop", "kosher-protochronia-milano-2027-deipno-voya-rooftop", "kosher-uusivuosi-milano-2027-illallinen-voya-rooftop", "koshernyj-novyj-god-milan-2027-uzhin-voya-rooftop", "koshernyj-novyj-rik-milan-2027-vecherya-voya-rooftop", "kosjer-oud-en-nieuw-milaan-2027-diner-voya-rooftop", "milan-youtai-kosher-kuanian-2027-voya-rooftop", "milano-koser-yilbasi-2027-voya-rooftop-sertifikali-yemek", "nochevieja-kosher-milan-2027-cena-voya-rooftop-certificada", "nouvel-an-casher-kosher-milan-2027-diner-voya-rooftop", "oiche-chinn-bliana-cosair-milano-2027-voya-rooftop", "ras-alsana-kosher-milan-2027-asha-voya-rooftop", "reveillon-kosher-milao-2027-jantar-voya-rooftop-certificado", "revelion-kosher-milano-2027-cina-voya-rooftop-certificata", "silvester-koscher-mailand-2027-galadinner-voya-rooftop", "sylwester-koszerny-mediolan-2027-kolacja-voya-rooftop", "viti-i-ri-kosher-milano-2027-darka-voya-rooftop"]);
const VOYA_G189_CARD_KEYS = new Set(["be-gliuteno-veganiskas-naujieji-metai-milanas-2027-voya", "bez-gluten-vegan-nova-godina-milano-2027-voya-rooftop", "bez-gluten-veganska-nova-godina-milano-2027-voya-rooftop", "bez-glutena-vegan-nova-godina-milano-2027-voya-rooftop", "bez-glutena-veganski-docek-milano-2027-voya-rooftop", "bez-glutena-veganski-docek-nove-godine-milano-2027-voya", "bez-glyutena-vegan-novyj-god-milan-2027-voya-rooftop", "bez-hlyutenu-vehan-novyj-rik-milan-2027-voya-rooftop", "bezglutena-veganu-vecgada-vakars-milana-2027-voya-rooftop", "bezlepkove-vegan-silvester-milano-2027-voya-rooftop", "bezlepkove-vegan-silvestr-milan-2027-voya-rooftop", "bla-glutina-vegan-ewwel-tas-sena-milan-2027-voya-rooftop", "brez-glutena-vegansko-silvestrovanje-milano-2027-voya-rooftop", "capodanno-senza-glutine-celiaci-vegano-intolleranze-milano-2027-voya", "choris-glouteni-vegan-protochronia-milano-2027-voya-rooftop", "g-189", "gan-glutan-veaganach-oiche-chinn-bliana-milano-2027-voya", "gluteeniton-vegaaninen-uusivuosi-milano-2027-voya-rooftop", "gluteenivaba-vegan-aastavahetus-milano-2027-voya-rooftop", "gluteinlaust-vegan-gamlarskvold-milano-2027-voya-rooftop", "gluten-free-vegan-dietary-new-years-eve-milan-2027-voya-rooftop", "glutenfri-vegansk-nyarsafton-milano-2027-voya-rooftop", "glutenfri-vegansk-nytaarsaften-milano-2027-voya-rooftop", "glutenfri-vegansk-nyttaarsaften-milano-2027-voya-rooftop", "glutenmentes-vegan-szilveszter-milano-2027-voya-rooftop", "glutensiz-vegan-ozel-diyet-yilbasi-milano-2027-voya-rooftop", "glutenvrij-vegan-oud-en-nieuw-milaan-2027-voya-rooftop", "milan-wufuzhi-sushi-kuanian-2027-voya-rooftop", "nochevieja-sin-gluten-vegano-alergias-milan-2027-voya-rooftop", "nouvel-an-sans-gluten-vegan-allergies-milan-2027-voya-rooftop", "pa-gluten-vegan-viti-i-ri-milano-2027-voya-rooftop", "ras-alsana-khali-gluten-nabati-milan-2027-voya-rooftop", "reveillon-sem-gluten-vegano-intolerancias-milao-2027-voya-rooftop", "revelion-fara-gluten-vegan-intolerante-milano-2027-voya-rooftop", "silvester-glutenfrei-vegan-allergien-mailand-2027-voya-rooftop", "sylwester-bezglutenowy-weganski-diety-mediolan-2027-voya-rooftop"]);

export function getGuideCardPhoto4x5(guideIdOrSlug: string | undefined | null, index = 0): string {
  const clean = (guideIdOrSlug || '').trim().toLowerCase();
  const resolvedId = (clean ? resolveExistingGuideId(clean) : undefined) || clean;
  if (GUIDE_CARD_HERO_4X5_BY_ID[resolvedId]) {
    return GUIDE_CARD_HERO_4X5_BY_ID[resolvedId];
  }
  if (clean === 'g-187' || VOYA_G187_CARD_KEYS.has(clean)) return '/images/seo-events/master/voya-rooftop-nye-2027-01.webp';
  if (clean === 'g-188' || VOYA_G188_CARD_KEYS.has(clean)) return '/images/seo-events/master/voya-rooftop-nye-2027-03.webp';
  if (clean === 'g-189' || VOYA_G189_CARD_KEYS.has(clean)) return '/images/seo-events/master/voya-rooftop-nye-2027-02.webp';
  if (VENUE_GUIDE_ID_MAP[resolvedId]) {
    return getVenueCardPhoto4x5(VENUE_GUIDE_ID_MAP[resolvedId]);
  }
  if (VENUE_GUIDE_ID_MAP[clean]) {
    return getVenueCardPhoto4x5(VENUE_GUIDE_ID_MAP[clean]);
  }
  // Voya skyline: g-18 already carries the Voya venue card.
  if (clean === 'g-32') return '/images/venues/voya-rooftop-milan/voya-rooftop-milan-interior-04.webp';
  if (clean.includes('dress-code')) return '/images/pillars/door-policy-01.webp';
  if (clean.includes('vip') || clean.includes('bottle')) return '/images/pillars/bottle-prices-01.webp';
  if (clean.includes('rooftop')) return '/images/pillars/rooftops-01.webp';
  if (clean.includes('san-siro') || clean.includes('football')) return '/images/pillars/football-afterparties-01.webp';
  if (clean.includes('speakeasy') || clean.includes('secret')) return '/images/events/cards-4x5/hubs-typology/speakeasy-hub.webp';
  if (clean.includes('interview') || clean.includes('intervista')) return '/images/pillars/intent-international-02.webp';
  if (clean.includes('techno')) return '/images/pillars/genre-card-02.webp';
  if (clean === 'g-new-years-eve-2027') {
    return '/images/pillars/capodanno-hub-gala-01.webp';
  }
  if (clean === 'g-118') {
    return '/images/pillars/capodanno-partner-clubs-01.webp';
  }
  const pos = (stableHash(clean || String(index)) + index * 7) % DISJOINT_EDITORIAL_GUIDE_POOL.length;
  return DISJOINT_EDITORIAL_GUIDE_POOL[pos];
}

export function getHubOrPillarCardPhoto4x5(hrefOrKey: string | undefined | null, fallbackIndex = 0): string {
  const clean = (hrefOrKey || '').trim().toLowerCase();
  if (clean.includes('alps-apres-ski') || clean.includes('montagna-apres-ski') || clean.includes('apres-ski')) {
    return '/images/venues/editorial/super-g-cervinia-card.webp';
  }
  if (clean.includes('bergamo-brescia')) {
    return '/images/pillars/capodanno-partner-clubs-01.webp';
  }
  if (clean.includes('vip-tables') || clean.includes('tavoli-vip')) return '/images/pillars/vip-tables-01.webp';
  if (clean.includes('bottle-prices') || clean.includes('prezzi-bottiglie')) return '/images/pillars/bottle-prices-01.webp';
  if (clean.includes('aperitivo')) return '/images/pillars/aperitivo-01.webp';
  if (clean.includes('rooftops') || clean.includes('terrazze')) return '/images/pillars/rooftops-01.webp';
  if (clean.includes('door-policy') || clean.includes('dress-code')) return '/images/pillars/door-policy-01.webp';
  if (clean.includes('private-parties') || clean.includes('feste-private')) return '/images/events/cards-4x5/hubs-typology/occ-surprise-hub.webp';
  if (clean.includes('guest-lists') || clean.includes('liste')) return '/images/pillars/door-policy-02.webp';
  if (clean.includes('concierge')) return '/images/pillars/concierge-01.webp';
  if (clean.includes('football-afterparties') || clean.includes('dopo-partita')) return '/images/pillars/football-afterparties-01.webp';
  if (clean.includes('concert-afterparties') || clean.includes('concerti')) return '/images/pillars/concert-afterparties-01.webp';
  if (clean.includes('fashion-week') || clean.includes('moda')) return '/images/pillars/mfw-01.webp';
  if (clean.includes('erasmus') || clean.includes('university')) return '/images/pillars/intent-erasmus-01.webp';
  if (clean.includes('18-plus')) return '/images/pillars/intent-18plus-01.webp';
  if (clean.includes('21-plus')) return '/images/pillars/intent-21plus-01.webp';
  if (clean.includes('international')) return '/images/pillars/intent-international-01.webp';
  if (clean.includes('capodanno') || clean.includes('new-year')) {
    return '/images/pillars/capodanno-hub-gala-01.webp';
  }
  if (clean.includes('halloween')) return '/images/pillars/events-special-01.webp';
  if (clean.includes('special')) return '/images/pillars/events-special-01.webp';
  if (clean.includes('clubs') || clean.includes('locali')) return '/images/pillars/clubs-hero.webp';
  if (clean.includes('guides') || clean.includes('guide')) return '/images/guides-editorial/just-me-pavilion.webp';
  const pool = [
    '/images/pillars/clubs-hero.webp',
    '/images/pillars/vip-tables-01.webp',
    '/images/pillars/aperitivo-01.webp',
    '/images/pillars/rooftops-01.webp',
    '/images/pillars/bottle-prices-01.webp',
    '/images/pillars/concierge-01.webp',
  ];
  return pool[((fallbackIndex % pool.length) + pool.length) % pool.length];
}

export function resolveCardImageByHref(
  href: string | undefined | null,
  explicitImageOrIndex?: string | number | null,
  fallbackIndex = 0,
): string {
  const resolvedIndex = typeof explicitImageOrIndex === 'number' ? explicitImageOrIndex : fallbackIndex;
  if (typeof explicitImageOrIndex === 'string' && explicitImageOrIndex.trim().length > 0) {
    return toCardPoster4x5(explicitImageOrIndex);
  }
  const clean = (href || '').split('?')[0].split('#')[0].toLowerCase();
  if (/\/(clubs|locali|discoteche|kluby|clubs-milan)\/[^/]+$/.test(clean) || clean.includes('/clubs/') || clean.includes('/locali/')) {
    const slug = clean.split('/').filter(Boolean).pop() || '';
    return getVenueCardPhoto4x5(slug);
  }
  if (clean.includes('/zones/') || clean.includes('/zone/') || clean.includes('/quartieri/')) {
    const slug = clean.split('/').filter(Boolean).pop() || '';
    return getZoneCardPhoto4x5(slug, resolvedIndex);
  }
  if (clean.includes('/genres/') || clean.includes('/generi/')) {
    const slug = clean.split('/').filter(Boolean).pop() || '';
    return getGenreCardPhoto4x5(slug, resolvedIndex);
  }
  if (clean.includes('/guides/') || clean.includes('/guide/')) {
    const slug = clean.split('/').filter(Boolean).pop() || '';
    return getGuideCardPhoto4x5(slug, resolvedIndex);
  }
  if (clean.includes('alps-apres-ski') || clean.includes('montagna-apres-ski') || clean.includes('apres-ski')) {
    return '/images/venues/editorial/super-g-cervinia-card.webp';
  }
  const lastSlug = clean.split('/').filter(Boolean).pop() || '';
  if (isCapodannoCategorySlugAnyLocale(lastSlug)) {
    return getCapodannoCategoryCardPoster4x5(lastSlug);
  }
  const eventBaseCandidate = lastSlug.replace(/-2027$/, '');
  if (CAPODANNO_SINGLE_EVENT_BASE_SET.has(lastSlug)) {
    return `/images/events/cards-4x5/capodanno-2027-posters/${lastSlug}.webp`;
  }
  if (CAPODANNO_SINGLE_EVENT_BASE_SET.has(eventBaseCandidate)) {
    return `/images/events/cards-4x5/capodanno-2027-posters/${eventBaseCandidate}.webp`;
  }
  return getHubOrPillarCardPhoto4x5(clean, resolvedIndex);
}
