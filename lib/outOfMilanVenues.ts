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
