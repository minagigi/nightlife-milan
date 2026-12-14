import { buildSitemapIndexEntriesAsync, xmlSitemapIndexResponse } from '@/lib/sitemapBuilder';

export const revalidate = 86400;

export async function GET(): Promise<Response> {
  return xmlSitemapIndexResponse(await buildSitemapIndexEntriesAsync());
}
