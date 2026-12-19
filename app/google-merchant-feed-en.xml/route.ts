import { buildMerchantFeedItems, renderMerchantFeedXml } from '@/lib/googleMerchantFeed';

// Feed Google Merchant Center in inglese per i paesi europei diversi dall'Italia
// (19 dic 2026): stessi prodotti e prezzi del feed italiano, link alle pagine inglesi.
export const revalidate = 3600;

export async function GET(): Promise<Response> {
  const nowMs = Date.now();
  const xml = renderMerchantFeedXml(buildMerchantFeedItems(nowMs, 'en'), nowMs, 'en');
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=600',
      'X-Robots-Tag': 'noindex',
    },
  });
}
