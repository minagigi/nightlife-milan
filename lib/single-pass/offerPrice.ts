import { computeSinglePassPrice, getSkuFeeRate } from './catalog';
import type { SinglePassSku } from './types';

/**
 * Prezzo dichiarato a Google nei dati strutturati di /single-pass: il totale che il
 * cliente paga per un pezzo, servizio obbligatorio compreso. Stesse funzioni e stesso
 * canale del checkout (app/api/single-pass/checkout), come nel feed Merchant Center.
 */
export function singlePassOfferPrice(
  sku: Pick<SinglePassSku, 'basePriceCents' | 'venueId' | 'category' | 'feeRate'>,
): string {
  const { unitTotalCents } = computeSinglePassPrice(
    sku.basePriceCents,
    1,
    getSkuFeeRate(sku, 'single-pass'),
  );
  return (unitTotalCents / 100).toFixed(2);
}
