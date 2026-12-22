import { renderMerchantFeedXml } from '@/lib/googleMerchantFeed';
import { buildCapodannoCatalogItems } from '@/lib/nightsProductFeed';

// Catalogo Meta «Nightlife Milan - Capodanno»: si rigenera al massimo ogni ora, così le feste passate escono da sole.
export const revalidate = 3600;

export async function GET(): Promise<Response> {
  const nowMs = Date.now();
  return new Response(renderMerchantFeedXml(buildCapodannoCatalogItems(nowMs), nowMs, 'it'), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=600',
      'X-Robots-Tag': 'noindex',
    },
  });
}
