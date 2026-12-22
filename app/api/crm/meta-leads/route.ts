import { privateJson, requireCrmApiAccess } from '@/lib/crmApiAuth';
import { syncMetaLeads } from '@/lib/metaLeads';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 120;

/** Legge i contatti dei moduli lead di Meta e li salva nel CRM. Lo chiama crm_sync.py a ogni giro. */
export async function POST(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating: true });
  if (denied) return denied;
  try {
    return privateJson({ ok: true, ...(await syncMetaLeads()) }, 200);
  } catch (error) {
    const code = error instanceof Error && error.message.startsWith('GRAPH_') ? error.message : 'SYNC_FAILED';
    console.error('[meta-leads]', code);
    return privateJson({ ok: false, error: code }, 502);
  }
}
