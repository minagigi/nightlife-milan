/**
 * SERP-only title/description for guides that had many impressions and a CTR under 1%
 * (Search Console, 28 days to 17 Dec 2026). Each title answers the dominant query of
 * that URL; the guide page itself (H1, body, canonical, hreflang) is unchanged.
 * Keyed by locale + guide id (the route slug is rewritten by the middleware). The WhatsApp CTA is appended by withWhatsApp().
 */
export type GuideCtrMeta = { title: string; description: string };

const GUIDE_CTR_META: Readonly<Record<string, GuideCtrMeta>> = {
  // query: «capodanno last minute milano», «cenone capodanno 2027»
  'it/g-166': {
    title: 'Capodanno last minute Milano 2027: cenoni e feste disponibili',
    description:
      'Posti ancora liberi per Capodanno 2027 a Milano: Just Me, Pineta e Gate, con cenone o solo festa.',
  },
  // query: «the club milano prezzi», «listino prezzi the club»
  'it/g-28': {
    title: 'Guida The Club Milano: prezzi, listino tavoli e dress code',
    description:
      'The Club, Corso Garibaldi 97 a Brera: tavoli VIP 400-600€, serate One Two, Atlanta e Superbe, dress code e selezione.',
  },
  // query: «carnevale milano 2027», «carnevale ambrosiano 2027 milano»
  'it/g-94': {
    title: 'Carnevale ambrosiano 2027 a Milano: feste in maschera e club',
    description:
      'Feste in maschera del venerdì e del sabato grasso nei club di Milano: serate, prezzi e tavoli.',
  },
  // query: «cena cantata», «cena con spettacolo»: distinct from the /generi/dinner-show hub
  'it/g-60': {
    title: 'Cena cantata e spettacolo a Milano: i 10 locali e i prezzi',
    description:
      'Cena con spettacolo a Milano: 10 locali con show dal vivo, cenone 40-80€ con ingresso in discoteca incluso.',
  },
  // query: «loolapaloosa», «loolapaloosa milano»
  'de/g-37': {
    title: 'Loolapaloosa Mailand: Corso Como, Zeiten, Preise & VIP-Tische',
    description:
      'Loolapaloosa, Corso Como 15: Aperitivo 15-20 €, VIP-Tische ab 200 €, Öffnungszeiten und Dresscode.',
  },
};

export function getGuideCtrMeta(locale: string, guideId: string): GuideCtrMeta | undefined {
  return GUIDE_CTR_META[`${locale}/${guideId}`];
}

export const GUIDE_CTR_META_KEYS: readonly string[] = Object.keys(GUIDE_CTR_META);
