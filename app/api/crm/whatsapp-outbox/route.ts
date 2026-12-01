import { privateJson, requireCrmApiAccess } from '@/lib/crmApiAuth';
import { recordWhatsappOutcome } from '@/lib/crmOperations';
import { completeWhatsappOutboxItem, leaseWhatsappOutbox } from '@/lib/crmWhatsappOutbox';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** crm_sync.py prende in carico i messaggi da consegnare con gowa (lease di 120 secondi). */
export async function GET(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating: false });
  if (denied) return denied;
  const limit = Math.max(1, Math.min(20, Number(new URL(request.url).searchParams.get('limit')) || 10));
  const items = await leaseWhatsappOutbox(limit);
  return privateJson({ ok: true, items }, 200);
}

/** Esiti degli invii: { results: [{ id, outcome: 'sent'|'failed', providerMessageIds, error }] }. */
export async function POST(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating: true });
  if (denied) return denied;
  let body: { results?: Array<{ id?: string; outcome?: string; providerMessageIds?: string[]; error?: string | null }> };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return privateJson({ ok: false, error: 'INVALID_JSON' }, 400);
  }
  let completed = 0;
  for (const r of (body.results || []).slice(0, 50)) {
    if (!r?.id || (r.outcome !== 'sent' && r.outcome !== 'failed')) continue;
    const item = await completeWhatsappOutboxItem(r.id, r.outcome, r.providerMessageIds || [], r.error || null);
    if (!item) continue;
    completed += 1;
    await recordWhatsappOutcome(item.customerId, item.communicationId, r.outcome, r.error || null);
  }
  return privateJson({ ok: true, completed }, 200);
}
