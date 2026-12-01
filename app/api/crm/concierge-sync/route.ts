import { privateJson, requireCrmApiAccess } from '@/lib/crmApiAuth';
import { applyConciergeLeads, type ConciergeLeadInput } from '@/lib/crmOperations';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 120;

/**
 * Lead del Concierge WhatsApp (clienti.json + link inviati in stato.json) spediti da crm_sync.py.
 * Solo scrittura nel CRM: nessuna email e nessun WhatsApp parte da qui.
 */
export async function POST(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating: true });
  if (denied) return denied;
  let body: { leads?: ConciergeLeadInput[]; silentBackfill?: boolean };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return privateJson({ ok: false, error: 'INVALID_JSON' }, 400);
  }
  const leads = Array.isArray(body.leads) ? body.leads.filter((l) => l && typeof l.whatsapp === 'string') : [];
  const result = await applyConciergeLeads(leads);
  return privateJson({ ok: true, received: leads.length, ...result, silentBackfill: body.silentBackfill !== false }, 200);
}
