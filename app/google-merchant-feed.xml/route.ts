import { buildMerchantFeedItems, renderMerchantFeedXml } from '@/lib/googleMerchantFeed';

// Feed prodotti per Google Merchant Center: si rigenera al massimo ogni ora,
// così i prezzi a data e le fini vendita entrano da soli anche senza un nuovo deploy.
export const revalidate = 3600;

export async function GET(): Promise<Response> {
  const nowMs = Date.now();
  const xml = renderMerchantFeedXml(buildMerchantFeedItems(nowMs), nowMs);
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=600',
      'X-Robots-Tag': 'noindex',
    },
  });
}
