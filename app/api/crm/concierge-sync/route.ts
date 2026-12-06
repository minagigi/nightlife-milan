import { privateJson, requireCrmApiAccess } from '@/lib/crmApiAuth';
import {
  applyBotContactBlocks,
  applyConciergeLeads,
  BotContactBlocksError,
  type ConciergeLeadInput,
} from '@/lib/crmOperations';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 120;

/**
 * Lead del Concierge WhatsApp (clienti.json + link inviati in stato.json) spediti da crm_sync.py.
 * Solo scrittura nel CRM: nessuna email e nessun WhatsApp parte da qui.
 * In più `doNotContact: { noReminders: string[]; doNotContact: string[] }` (telefoni, massimo 2.000):
 * i blocchi tenuti dal bot entrano nel registro del CRM. La chiamata vale anche con `leads: []`.
 * Oltre il tetto i blocchi sono rifiutati per intero (`blockedError: 'BLOCKS_TOO_MANY'`); senza almeno
 * un numero valido non si toglie nessun blocco (`blockedApplied: 0`).
 */
export async function POST(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating: true });
  if (denied) return denied;
  let body: {
    leads?: ConciergeLeadInput[];
    silentBackfill?: boolean;
    doNotContact?: { noReminders?: unknown; doNotContact?: unknown };
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return privateJson({ ok: false, error: 'INVALID_JSON' }, 400);
  }
  const leads = Array.isArray(body.leads) ? body.leads.filter((l) => l && typeof l.whatsapp === 'string') : [];
  // Prima i lead, poi i blocchi. I blocchi non fermano i lead: se il registro non si aggiorna
  // la risposta lo dice (`blockedError`) e il bot riprova al giro dopo.
  const result = await applyConciergeLeads(leads);
  let blockedApplied: number | undefined;
  let blockedError: string | undefined;
  if (body.doNotContact && typeof body.doNotContact === 'object') {
    try {
      blockedApplied = (await applyBotContactBlocks(body.doNotContact)).blockedApplied;
    } catch (error) {
      console.error('[concierge-sync] blocchi non applicati', error instanceof Error ? error.message : error);
      blockedError = error instanceof BotContactBlocksError ? error.code : 'BLOCKS_NOT_APPLIED';
    }
  }
  return privateJson(
    {
      ok: true,
      received: leads.length,
      ...result,
      ...(blockedApplied !== undefined ? { blockedApplied } : {}),
      ...(blockedError ? { blockedError } : {}),
      silentBackfill: body.silentBackfill !== false,
    },
    200,
  );
}
