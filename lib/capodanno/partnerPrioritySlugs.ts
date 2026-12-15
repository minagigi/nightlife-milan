/**
 * Canonical Capodanno 2027 display order across Nightlife Milan:
 *   0..11     -> CAPODANNO_HEAD_12_SLUGS (exact head 12 flagship venues)
 *   12..18    -> CAPODANNO_REMAINING_PARTNER_SLUGS (7 remaining partner clubs, opening Milan City band)
 *   19..K1-1  -> Open Milan City clubs, rooftops, restaurants & gala venues (city === 'Milano')
 *   K1..K2-1  -> CAPODANNO_ALPINE_MOUNTAIN_SLUGS (Alps, Dolomites, Valtellina & Mountain Thermal Spas)
 *   K2..N-3   -> Monza & Brianza, Greater Milan Hinterland, Bergamo, Brescia, Lakes & Lombardy
 *   N-2-T..N-3 -> CAPODANNO_TAIL_OPEN_SLUGS (open events pinned at the end of the "others", rank 9000+)
 *   N-2       -> capodanno-ortodosso-justme-milano (rank 9998, penultimate)
 *   N-1       -> capodanno-justme-garda-lake (rank 9999, last; -1 override only on lombardia)
 *
 * Keep strictly distinct from PARTNER_CAPODANNO_SLUGS (which governs the 10 fee-exempt venues).
 */
export type CapodannoHubCluster =
  | 'head-12'
  | 'milan-clubs'
  | 'alpine-mountain'
  | 'brianza-lombardia'
  | 'special-tail';

export const CAPODANNO_HEAD_12_SLUGS: readonly string[] = [
  'capodanno-justme-milano-torre-branca',
  'capodanno-pineta-milano',
  'capodanno-voya-rooftop-milano',
  'capodanno-repvblic-milano',
  'capodanno-55-milano',
  'capodanno-carlsberg-ol-milano',
  'capodanno-magazzini-generali-milano',
  'capodanno-bobino-milano',
  'capodanno-the-club-milano',
  'capodanno-tocqueville-13-milano',
  'capodanno-tom-the-ordinary-market-milano',
  'capodanno-mib-milano-piazza-affari',
];

import { isTemporarilyHiddenCapodannoSlug } from '@/lib/temporarilyHiddenVenues';

export const CAPODANNO_REMAINING_PARTNER_SLUGS: readonly string[] = [
  'capodanno-bischeri-milano',
  'capodanno-gate-milano',
  'capodanno-pelledoca-milano',
  'capodanno-aria-club-milano',
  'capodanno-hollywood-milano',
  'capodanno-11clubroom-milano',
  'capodanno-il-gattopardo-milano',
].filter((slug) => !isTemporarilyHiddenCapodannoSlug(slug));

export const CAPODANNO_TAIL_2_SLUGS: readonly string[] = [
  'capodanno-ortodosso-justme-milano',
  'capodanno-justme-garda-lake',
];

/**
 * Open events pinned at the very end of the "other open events", right before
 * Just Me Ortodosso (9998) and Just Me Garda Lake (9999).
 * 7 dic 2026: Farinami Garden (Capodanno 2027, materiale di Axel) va in fondo agli altri.
 */
export const CAPODANNO_TAIL_OPEN_SLUGS: readonly string[] = [
  'capodanno-farinami-garden-sesto-san-giovanni',
];

export const CAPODANNO_ALPINE_MOUNTAIN_SLUGS: readonly string[] = [
  'capodanno-the-box-courmayeur',
  'capodanno-super-g-madonna-di-campiglio',
  'capodanno-zangola-club-madonna-di-campiglio',
  'capodanno-super-g-cortina',
  'capodanno-super-g-cervinia',
  'capodanno-world-winter-week-aprica',
  'capodanno-bormio-residence-le-orchidee',
  'capodanno-chiesa-valmalenco-baita-campanacci',
  'capodanno-livigno-valtellina-stalet-kosmo-mottolino',
  'capodanno-qc-terme-bormio-bagni-nuovi-vecchi',
  'capodanno-qc-terme-san-pellegrino',
  'capodanno-in-baita-motoslitta-livigno-bormio-madesimo-tonale',
  'capodanno-fiaccolata-maestri-di-sci-livigno-bormio-ponte-di-legno',
];

export const CAPODANNO_BRIANZA_HEAD_SLUGS: readonly string[] = [
  'capodanno-monza-brianza-noir-club-parco-di-monza',
  'capodanno-movie-club-milano',
  'capodanno-stopesce-agrate-brianza',
  'capodanno-la-cantina-paderno',
  'capodanno-farinami-garden-sesto-san-giovanni',
  'capodanno-carroponte-sesto-san-giovanni',
];

export const CAPODANNO_NON_PARTNER_PRIORITY_SLUGS: readonly string[] = [
  'capodanno-il-marchese-milano',
  'capodanno-frezza-milano-cascina-romana',
  'capodanno-beach-garden-milano',
  'capodanno-world-winter-week-aprica',
  'capodanno-church-81-milano',
  'capodanno-terrazza-duomo-21',
  'capodanno-terrazza-gallia-excelsior-milano',
  'capodanno-the-beach-milano',
  'capodanno-zelig-cabaret-milano',
  'capodanno-stk-milan',
  'capodanno-radio-rooftop-milano',
  'capodanno-jazz-cafe-milano',
  'capodanno-hotel-barchetta-excelsior-como',
  'capodanno-albergo-terminus-como',
  'capodanno-teatro-manzoni-milano',
  'capodanno-philipps-milano',
  'capodanno-armani-prive-milano',
  'capodanno-alcatraz-milano',
  'capodanno-fabbrica-del-vapore-milano',
  'capodanno-setai-club-bergamo',
  'capodanno-capogiro-curno-bergamo',
  'capodanno-tiky-klub-seriate-bergamo',
  'capodanno-zero-club-bergamo',
  'capodanno-hype-club-cortenuova-bergamo',
  'capodanno-bergamo-setai-club-bobadilla',
  'capodanno-bergamo-bolgia-osio-sopra',
  'capodanno-vita-prive-brescia',
  'capodanno-qi-clubbing-brescia',
  'capodanno-number-one-brescia',
  'capodanno-monza-brianza-noir-club-parco-di-monza',
  'capodanno-nepentha-milano-duomo',
  'capodanno-caciara-milano',
  'capodanno-piperita-milano',
  'capodanno-stopesce-agrate-brianza',
  'capodanno-la-cantina-paderno',
  'capodanno-stessa-direzione-milano',
  'capodanno-rotonda-della-besana-milano',
  'capodanno-il-fortino-milano',
  'capodanno-serendepico-milano',
  'capodanno-hierbas-milano',
  'capodanno-new-york-lounge-milano',
  'capodanno-agriturismo-dolce-luna-milano',
  'capodanno-cascina-corten-milano',
  'capodanno-the-box-courmayeur',
  'capodanno-super-g-madonna-di-campiglio',
  'capodanno-zangola-club-madonna-di-campiglio',
  'capodanno-super-g-cervinia',
  'capodanno-super-g-cortina',
  'capodanno-bormio-residence-le-orchidee',
  'capodanno-chiesa-valmalenco-baita-campanacci',
];

export const CAPODANNO_PARTNER_PRIORITY_SLUGS: readonly string[] = [
  ...CAPODANNO_HEAD_12_SLUGS,
  ...CAPODANNO_REMAINING_PARTNER_SLUGS,
];

export const CAPODANNO_PARTNER_PRIORITY_RANK: Record<string, number> = {
  ...Object.fromEntries(CAPODANNO_PARTNER_PRIORITY_SLUGS.map((slug, index) => [slug, index + 1])),
  'capodanno-ortodosso-justme-milano': 9998,
  'capodanno-justme-garda-lake': 9999,
};

export function getCapodannoHubCluster(
  slug: string,
  _province?: string,
  city?: string,
): CapodannoHubCluster {
  if (CAPODANNO_HEAD_12_SLUGS.includes(slug)) return 'head-12';
  if (CAPODANNO_REMAINING_PARTNER_SLUGS.includes(slug)) return 'milan-clubs';
  if (CAPODANNO_TAIL_2_SLUGS.includes(slug)) return 'special-tail';
  if (CAPODANNO_ALPINE_MOUNTAIN_SLUGS.includes(slug)) {
    return 'alpine-mountain';
  }
  if ((city || '').trim().toLowerCase() === 'milano') {
    return 'milan-clubs';
  }
  return 'brianza-lombardia';
}

export function getCapodannoPriorityRank(
  slug: string,
  mode?: string,
  province?: string,
  city?: string,
): number {
  if (
    (mode === 'capodanno-rooftop-milano' || mode === 'capodanno-luna-di-miele-milano') &&
    slug === 'capodanno-voya-rooftop-milano'
  ) {
    return -1;
  }
  if (mode === 'capodanno-luna-di-miele-milano' && slug === 'capodanno-terme-di-sirmione-aquaria-lago-di-garda') {
    return 0.5;
  }
  if (mode === 'capodanno-luna-di-miele-milano' && slug === 'capodanno-justme-garda-lake') {
    return 480;
  }
  if ((mode === 'lombardia' || mode === 'capodanno-lombardia') && slug === 'capodanno-justme-garda-lake') return -1;
  if (slug === 'capodanno-ortodosso-justme-milano') return 9998;
  if (slug === 'capodanno-justme-garda-lake') return 9999;
  const tailOpenIdx = CAPODANNO_TAIL_OPEN_SLUGS.indexOf(slug);
  if (tailOpenIdx !== -1) return 9000 + tailOpenIdx;

  const headIdx = CAPODANNO_HEAD_12_SLUGS.indexOf(slug);
  if (headIdx !== -1) return headIdx;

  const remPartnerIdx = CAPODANNO_REMAINING_PARTNER_SLUGS.indexOf(slug);
  if (remPartnerIdx !== -1) return 100 + remPartnerIdx;

  const cluster = getCapodannoHubCluster(slug, province, city);
  const nonPartnerIdx = CAPODANNO_NON_PARTNER_PRIORITY_SLUGS.indexOf(slug);

  if (cluster === 'milan-clubs') {
    if (nonPartnerIdx !== -1) return 200 + nonPartnerIdx;
    return 300;
  }

  if (cluster === 'alpine-mountain') {
    const alpineIdx = CAPODANNO_ALPINE_MOUNTAIN_SLUGS.indexOf(slug);
    if (alpineIdx !== -1) return 400 + alpineIdx;
    return 440;
  }

  // cluster === 'brianza-lombardia'
  const brianzaIdx = CAPODANNO_BRIANZA_HEAD_SLUGS.indexOf(slug);
  if (brianzaIdx !== -1) return 500 + brianzaIdx;
  if (nonPartnerIdx !== -1) return 520 + nonPartnerIdx;
  return 700;
}
