import {
  BG_BS_CITY_META_BY_ID,
  isBergamoBresciaVenueId,
  type BergamoBresciaCityMeta,
} from './bergamo-brescia/clubsSeed';

/**
 * Schede di locali e location fuori Milano (Brianza, laghi, province, montagna, piazze)
 * nate dai Capodanno 2027. Stessa forma dei meta Bergamo/Brescia, ma senza entrare
 * nell'hub Bergamo-Brescia né nelle sue serate: servono solo a dire la città giusta
 * nelle etichette, nei titoli SERP e nelle FAQ della scheda.
 * Le voci nuove si aggiungono in coda.
 */
export type VenueCityMeta = Omit<BergamoBresciaCityMeta, 'province'> & { province: string };

export const OUT_OF_MILAN_CITY_META_BY_ID: Readonly<Record<string, VenueCityMeta>> = {
  'v-stopesce-agrate-brianza': {
    province: 'MB',
    cityIt: 'Agrate Brianza (Monza e Brianza)',
    cityEn: 'Agrate Brianza (Monza and Brianza)',
    inCityIt: 'ad Agrate Brianza',
    inCityEn: 'in Agrate Brianza',
    postalCityIt: '20864 Agrate Brianza (MB)',
    postalCityEn: '20864 Agrate Brianza (Monza and Brianza, MB)',
    shortZoneLabel: 'Agrate Brianza · Brianza (MB)',
    highwayExitIt: 'A4 Milano-Venezia o Tangenziale Est, zona di Agrate Brianza',
    highwayExitEn: 'A4 Milan-Venice motorway or Tangenziale Est, Agrate Brianza area',
    driveFromMilanMin: 25,
  },
  'v-palace-grand-hotel-varese': {
    province: 'VA',
    cityIt: 'Varese',
    cityEn: 'Varese',
    inCityIt: 'a Varese',
    inCityEn: 'in Varese',
    postalCityIt: '21100 Varese (VA)',
    postalCityEn: '21100 Varese (VA)',
    shortZoneLabel: 'Varese · Colle Campigli',
    highwayExitIt: 'A8 dei Laghi fino a Varese, poi verso Casbeno e il Colle Campigli',
    highwayExitEn: 'A8 Lakes motorway to Varese, then towards Casbeno and Colle Campigli',
    driveFromMilanMin: 55,
  },
  'v-palace-hotel-como': {
    province: 'CO',
    cityIt: 'Como',
    cityEn: 'Como',
    inCityIt: 'a Como',
    inCityEn: 'in Como',
    postalCityIt: '22100 Como (CO)',
    postalCityEn: '22100 Como (CO)',
    shortZoneLabel: 'Como · Lungolago',
    highwayExitIt: 'A9 Lainate-Como-Chiasso, uscita Como Centro',
    highwayExitEn: 'A9 Lainate-Como-Chiasso motorway, Como Centro exit',
    driveFromMilanMin: 55,
  },
  'v-super-g-cortina': {
    province: 'BL',
    cityIt: 'Cortina d’Ampezzo (Belluno)',
    cityEn: 'Cortina d’Ampezzo (Belluno)',
    inCityIt: 'a Cortina d’Ampezzo',
    inCityEn: 'in Cortina d’Ampezzo',
    postalCityIt: '32043 Cortina d’Ampezzo (BL)',
    postalCityEn: '32043 Cortina d’Ampezzo (Belluno, BL)',
    shortZoneLabel: 'Cortina d’Ampezzo · Monte Faloria',
    highwayExitIt: 'A4 e A27 fino a Pian di Vedoia, poi SS51 di Alemagna fino a Cortina e funivia Faloria',
    highwayExitEn: 'A4 and A27 to Pian di Vedoia, then the SS51 Alemagna road to Cortina and the Faloria cable car',
    driveFromMilanMin: 285,
  },
  'v-super-g-campiglio': {
    province: 'TN',
    cityIt: 'Madonna di Campiglio (Trento)',
    cityEn: 'Madonna di Campiglio (Trentino)',
    inCityIt: 'a Madonna di Campiglio',
    inCityEn: 'in Madonna di Campiglio',
    postalCityIt: '38086 Madonna di Campiglio, Pinzolo (TN)',
    postalCityEn: '38086 Madonna di Campiglio, Pinzolo (Trento, TN)',
    shortZoneLabel: 'Madonna di Campiglio · Piana di Nambino',
    highwayExitIt: 'A4 fino a Brescia, poi SS237 del Caffaro fino a Tione e SS239 di Campiglio',
    highwayExitEn: 'A4 to Brescia, then the SS237 to Tione and the SS239 to Campiglio',
    driveFromMilanMin: 200,
  },
  'v-super-g-cervinia': {
    province: 'AO',
    cityIt: 'Breuil-Cervinia (Valtournenche, Aosta)',
    cityEn: 'Breuil-Cervinia (Valtournenche, Aosta Valley)',
    inCityIt: 'a Breuil-Cervinia',
    inCityEn: 'in Breuil-Cervinia',
    postalCityIt: '11021 Breuil-Cervinia, Valtournenche (AO)',
    postalCityEn: '11021 Breuil-Cervinia, Valtournenche (Aosta, AO)',
    shortZoneLabel: 'Breuil-Cervinia · Plan Torrette 2.450 m',
    highwayExitIt: 'A4 e A5, uscita Châtillon-Saint-Vincent, poi 27 km della Valtournenche fino a Breuil-Cervinia',
    highwayExitEn: 'A4 and A5, Châtillon-Saint-Vincent exit, then 27 km up the Valtournenche to Breuil-Cervinia',
    driveFromMilanMin: 150,
  },
  'v-zangola-campiglio': {
    province: 'TN',
    cityIt: 'Madonna di Campiglio (Trento)',
    cityEn: 'Madonna di Campiglio (Trentino)',
    inCityIt: 'a Madonna di Campiglio',
    inCityEn: 'in Madonna di Campiglio',
    postalCityIt: '38086 Madonna di Campiglio, Pinzolo (TN)',
    postalCityEn: '38086 Madonna di Campiglio, Pinzolo (Trento, TN)',
    shortZoneLabel: 'Madonna di Campiglio · Via Nambino',
    highwayExitIt: 'A4 fino a Brescia, poi SS237 del Caffaro fino a Tione e SS239 di Campiglio',
    highwayExitEn: 'A4 to Brescia, then the SS237 to Tione and the SS239 to Campiglio',
    driveFromMilanMin: 200,
  },
  'v-qc-terme-san-pellegrino': {
    province: 'BG',
    cityIt: 'San Pellegrino Terme (Bergamo)',
    cityEn: 'San Pellegrino Terme (Bergamo)',
    inCityIt: 'a San Pellegrino Terme',
    inCityEn: 'in San Pellegrino Terme',
    postalCityIt: '24016 San Pellegrino Terme (BG)',
    postalCityEn: '24016 San Pellegrino Terme (Bergamo, BG)',
    shortZoneLabel: 'San Pellegrino Terme · Val Brembana (BG)',
    highwayExitIt: 'A4 uscita Dalmine, poi la strada della Val Brembana (SS470)',
    highwayExitEn: 'A4 Dalmine exit, then the Val Brembana road (SS470)',
    driveFromMilanMin: 75,
  },
  'v-shed-club-busto-arsizio': {
    province: 'VA',
    cityIt: 'Busto Arsizio (Varese)',
    cityEn: 'Busto Arsizio (Varese)',
    inCityIt: 'a Busto Arsizio',
    inCityEn: 'in Busto Arsizio',
    postalCityIt: '21052 Busto Arsizio (VA)',
    postalCityEn: '21052 Busto Arsizio (Varese, VA)',
    shortZoneLabel: 'Busto Arsizio · Corso XX Settembre (VA)',
    highwayExitIt: 'A8 dei Laghi, uscita Busto Arsizio',
    highwayExitEn: 'A8 Lakes motorway, Busto Arsizio exit',
    driveFromMilanMin: 35,
  },
  'v-terme-di-sirmione': {
    province: 'BS',
    cityIt: 'Sirmione (Lago di Garda, Brescia)',
    cityEn: 'Sirmione (Lake Garda, Brescia)',
    inCityIt: 'a Sirmione sul Lago di Garda',
    inCityEn: 'in Sirmione on Lake Garda',
    postalCityIt: '25019 Sirmione (BS)',
    postalCityEn: '25019 Sirmione (Lake Garda, BS)',
    shortZoneLabel: 'Sirmione · Lago di Garda (BS)',
    highwayExitIt: 'A4 uscita Sirmione, circa 10 km fino al centro storico',
    highwayExitEn: 'A4 Sirmione exit, about 10 km to the old town',
    driveFromMilanMin: 100,
  },
  'v-zoo-club-cinisello-balsamo': {
    province: 'MI',
    cityIt: 'Cinisello Balsamo',
    cityEn: 'Cinisello Balsamo',
    inCityIt: 'a Cinisello Balsamo',
    inCityEn: 'in Cinisello Balsamo',
    postalCityIt: '20092 Cinisello Balsamo (MI)',
    postalCityEn: '20092 Cinisello Balsamo (MI)',
    shortZoneLabel: 'Cinisello Balsamo · SS36',
    highwayExitIt: 'SS36 in direzione Monza e Lecco, uscita Cinisello Balsamo',
    highwayExitEn: 'SS36 towards Monza and Lecco, Cinisello Balsamo exit',
    driveFromMilanMin: 20,
  },
};

export function isOutOfMilanVenueId(id?: string): boolean {
  return Boolean(id && (isBergamoBresciaVenueId(id) || Object.prototype.hasOwnProperty.call(OUT_OF_MILAN_CITY_META_BY_ID, id)));
}

/** Meta della città per le schede fuori Milano (Bergamo/Brescia compresi), altrimenti null. */
export function getVenueCityMeta(id?: string): VenueCityMeta | null {
  if (!id) return null;
  if (isBergamoBresciaVenueId(id)) return BG_BS_CITY_META_BY_ID[id];
  return OUT_OF_MILAN_CITY_META_BY_ID[id] ?? null;
}
