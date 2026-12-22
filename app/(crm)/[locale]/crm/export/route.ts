import { cookies } from 'next/headers';
import { verifyActiveNodeCrmSession } from '@/lib/crmAuthVault';
import { loadContactBlocks } from '@/lib/crmConsent';
import { crmContactsCsv } from '@/lib/crmExport';
import { parseVipFilter } from '@/lib/crmListParams';
import { filterCrmContacts, type CrmContactFilters, type CrmPermissionStatus } from '@/lib/crmModel';
import { loadCrmWorkspace } from '@/lib/crmOperations';
import { CRM_SESSION_COOKIE } from '@/lib/crmSession';
import { readCrmDatabase } from '@/lib/crmStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function value(url: URL, name: string, fallback = 'all'): string {
  return url.searchParams.get(name)?.trim() || fallback;
}

export async function GET(request: Request) {
  const cookieStore = await cookies();
  const session = await verifyActiveNodeCrmSession(cookieStore.get(CRM_SESSION_COOKIE)?.value);
  if (!session) {
    return new Response('Accesso al CRM richiesto: entra nel CRM e riprova.', {
      status: 401,
      headers: { 'Cache-Control': 'private, no-store', 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
  const url = new URL(request.url);
  const segment = value(url, 'segment') as CrmContactFilters['segment'];
  // Predefinito come prima: solo chi ha il consenso marketing. `?tutti=1` aggiunge lead WhatsApp e
  // acquirenti; i contatti nel registro dei blocchi restano sempre fuori.
  const all = url.searchParams.get('tutti') === '1';
  const rawMarketing = value(url, 'marketing');
  const marketing: CrmPermissionStatus | 'all' = !all
    ? 'opted_in'
    : rawMarketing === 'opted_in' || rawMarketing === 'not_opted_in' || rawMarketing === 'opted_out'
      ? rawMarketing
      : 'all';
  const vip = parseVipFilter(url.searchParams.get('vip'));
  const [database, blocks, workspace] = await Promise.all([
    readCrmDatabase(),
    // Un file che esce dal CRM: i blocchi si leggono dal vero, mai dalla copia.
    loadContactBlocks({ fresh: true }),
    all || vip !== 'all' ? loadCrmWorkspace() : Promise.resolve(null),
  ]);
  const contacts = filterCrmContacts(database, {
    query: value(url, 'q', ''),
    emailMarketing: marketing,
    venue: value(url, 'venue'),
    locale: value(url, 'language'),
    segment: ['all', 'repeat', 'single', 'checked_in'].includes(segment || '') ? segment : 'all',
  });
  const filename = `nightlife-milan-crm-${new Date().toISOString().slice(0, 10)}.csv`;

  return new Response(crmContactsCsv(contacts, { all, marketing, vip, blocks, customers: workspace?.customers || [] }), {
    headers: {
      'Cache-Control': 'private, no-store',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Content-Type': 'text/csv; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
