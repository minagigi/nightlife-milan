import {
  createRecoveryOutboxSkipCheck,
  recordAbandonedRecoveryWhatsappOutcome,
} from '@/lib/crmAbandonedRecovery';
import { privateJson, requireCrmApiAccess, verifyCrmMachineBearer } from '@/lib/crmApiAuth';
import { recordWhatsappOutcome } from '@/lib/crmOperations';
import {
  completeWhatsappOutboxItem,
  deferWhatsappOutboxItem,
  leaseWhatsappOutbox,
  listWhatsappOutbox,
  normalizeOutboxOutcome,
  type WhatsappOutboxItem,
  type WhatsappOutboxOutcome,
} from '@/lib/crmWhatsappOutbox';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Riporta l'esito sulla scheda cliente e sul flusso di recupero (mai più "in coda" per sempre). */
async function recordOutcome(item: WhatsappOutboxItem, outcome: WhatsappOutboxOutcome, error: string | null) {
  await recordWhatsappOutcome(item.customerId, item.communicationId, outcome, error).catch((err) => {
    console.error('[whatsapp-outbox] esito non scritto sulla scheda cliente', item.id, err instanceof Error ? err.message : err);
  });
  if (item.kind === 'abandoned_recovery' && item.recoveryTargetKey && item.recoveryStepId) {
    await recordAbandonedRecoveryWhatsappOutcome(
      item.recoveryTargetKey,
      item.recoveryStepId,
      outcome,
      error,
      item.id,
    ).catch((err) => {
      console.error('[whatsapp-outbox] esito non scritto sul recupero', item.id, err instanceof Error ? err.message : err);
    });
  }
}

/** crm_sync.py prende in carico i messaggi da consegnare con gowa (lease di 120 secondi). */
export async function GET(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating: false });
  if (denied) return denied;
  const sp = new URL(request.url).searchParams;
  const limit = Math.max(1, Math.min(20, Number(sp.get('limit')) || 10));
  // Solo il bot (Bearer) prende in carico: dal browser con la sessione si guarda la coda senza toccarla.
  if (!verifyCrmMachineBearer(request)) {
    return privateJson({ ok: true, readOnly: true, items: await listWhatsappOutbox(limit) }, 200);
  }
  const includeAbandoned = sp.get('includeAbandoned') !== '0';
  const items = await leaseWhatsappOutbox(limit, new Date(), {
    includeAbandoned,
    skipCheck: createRecoveryOutboxSkipCheck(),
    onFinalized: (done) =>
      recordOutcome(done, done.status === 'sent' ? 'sent' : done.status === 'skipped' ? 'skipped' : 'failed', done.error || null),
  });
  return privateJson({ ok: true, items }, 200);
}

/**
 * Esiti degli invii: { results: [{ id, outcome: 'sent'|'failed'|'skipped'|'deferred', providerMessageIds, error }] }.
 * `skipped` = il bot non ha inviato di proposito (senza solleciti, escluso, chat recente): non è un errore
 * e il recupero non lo rimanda. Un `failed` con errore che inizia per "skipped" viene letto come `skipped`.
 */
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
  let skipped = 0;
  for (const r of (body.results || []).slice(0, 50)) {
    if (!r?.id) continue;
    if (r.outcome === 'deferred') {
      const defItem = await deferWhatsappOutboxItem(r.id);
      if (defItem) deferred += 1;
      continue;
    }
    const outcome = normalizeOutboxOutcome(r.outcome, r.error);
    if (!outcome) continue;
    const item = await completeWhatsappOutboxItem(r.id, outcome, r.providerMessageIds || [], r.error || null);
    if (!item) continue;
    completed += 1;
    if (outcome === 'skipped') skipped += 1;
    await recordOutcome(item, outcome, r.error || null);
  }
  return privateJson({ ok: true, completed, deferred, skipped }, 200);
}
