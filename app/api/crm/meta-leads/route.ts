import { privateJson, requireCrmApiAccess } from '@/lib/crmApiAuth';
import { fetchLiveLeads, syncMetaLeads } from '@/lib/metaLeads';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 120;

/** Legge i contatti dei moduli lead di Meta e li salva nel CRM (crm_sync.py). Con ?live=1 dà solo quelli appena arrivati. */
export async function POST(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating: true });
  if (denied) return denied;
  try {
    const live = new URL(request.url).searchParams.get('live') === '1';
    return privateJson({ ok: true, ...(live ? await fetchLiveLeads() : await syncMetaLeads()) }, 200);
  } catch (error) {
    const code = error instanceof Error && error.message.startsWith('GRAPH_') ? error.message : 'SYNC_FAILED';
    console.error('[meta-leads]', code);
    return privateJson({ ok: false, error: code }, 502);
  }
}
