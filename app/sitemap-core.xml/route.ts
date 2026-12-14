import { buildCoreHubSitemapEntriesAsync, xmlSitemapResponse } from '@/lib/sitemapBuilder';

export const revalidate = 86400;

export async function GET(): Promise<Response> {
  return xmlSitemapResponse(await buildCoreHubSitemapEntriesAsync(), { compact: true });
}
