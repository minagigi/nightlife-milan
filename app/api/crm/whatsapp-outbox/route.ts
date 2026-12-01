import { recordAbandonedRecoveryWhatsappOutcome } from '@/lib/crmAbandonedRecovery';
import { privateJson, requireCrmApiAccess } from '@/lib/crmApiAuth';
import { recordWhatsappOutcome } from '@/lib/crmOperations';
import {
  completeWhatsappOutboxItem,
  deferWhatsappOutboxItem,
  leaseWhatsappOutbox,
} from '@/lib/crmWhatsappOutbox';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** crm_sync.py prende in carico i messaggi da consegnare con gowa (lease di 120 secondi). */
export async function GET(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating: false });
  if (denied) return denied;
  const sp = new URL(request.url).searchParams;
  const limit = Math.max(1, Math.min(20, Number(sp.get('limit')) || 10));
  const includeAbandoned = sp.get('includeAbandoned') !== '0';
  const items = await leaseWhatsappOutbox(limit, new Date(), { includeAbandoned });
  return privateJson({ ok: true, items }, 200);
}

/** Esiti degli invii: { results: [{ id, outcome: 'sent'|'failed'|'deferred', providerMessageIds, error }] }. */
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
  let deferred = 0;
  for (const r of (body.results || []).slice(0, 50)) {
    if (!r?.id) continue;
    if (r.outcome === 'deferred') {
      const defItem = await deferWhatsappOutboxItem(r.id);
      if (defItem) deferred += 1;
      continue;
    }
    if (r.outcome !== 'sent' && r.outcome !== 'failed') continue;
    const item = await completeWhatsappOutboxItem(r.id, r.outcome, r.providerMessageIds || [], r.error || null);
    if (!item) continue;
    completed += 1;
    await recordWhatsappOutcome(item.customerId, item.communicationId, r.outcome, r.error || null);
    if (item.kind === 'abandoned_recovery' && item.recoveryTargetKey && item.recoveryStepId) {
      await recordAbandonedRecoveryWhatsappOutcome(
        item.recoveryTargetKey,
        item.recoveryStepId,
        r.outcome,
        r.error || null,
      ).catch(() => {});
    }
  }
  return privateJson({ ok: true, completed, deferred }, 200);
}
