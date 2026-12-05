// Coda WhatsApp del CRM su Blob privato: il sito accoda, crm_sync.py (sul PC con gowa) prende in
// carico con un lease, invia e riporta l'esito. Nessun invio parte dal server Vercel.
import crypto from 'node:crypto';
import { mapWithConcurrency } from '@/lib/blobPrivateRead';
import {
  createCrmBlobJsonIfAbsent,
  deleteCrmBlob,
  listCrmBlobPaths,
  readCrmBlobJson,
  writeCrmBlobJson,
} from '@/lib/single-pass/store';

export const OUTBOX_PREFIX = 'crm/v1/whatsapp-outbox/';
export const OUTBOX_DONE_PREFIX = 'crm/v1/whatsapp-outbox-done/';
/** Marker atomici: un solo GET può prendere in carico un messaggio per ogni tentativo. */
export const OUTBOX_LEASE_PREFIX = 'crm/v1/whatsapp-outbox-lease/';
const LEASE_MS = 120_000;
const MAX_ATTEMPTS = 3;
/** Un sollecito di recupero più vecchio di 12 ore non parte più: il contesto è cambiato. */
export const RECOVERY_OUTBOX_MAX_AGE_MS = 12 * 60 * 60 * 1000;

export type WhatsappOutboxOutcome = 'sent' | 'failed' | 'skipped';

/**
 * Il bot (crm_sync.py) fino al 6 dic 2026 riportava come `failed` anche i salti voluti
 * (`skipped_senza_solleciti`, `skipped_recent_whatsapp_activity`, locale vietato...).
 * Un salto non è un errore: va registrato come `skipped`, così il recupero non lo rimanda.
 */
export function normalizeOutboxOutcome(
  outcome: string | null | undefined,
  error: string | null | undefined,
): WhatsappOutboxOutcome | null {
  if (outcome === 'sent' || outcome === 'skipped') return outcome;
  if (outcome === 'failed') return /^skipped/i.test(String(error || '').trim()) ? 'skipped' : 'failed';
  return null;
}
/** Numeri che non devono mai ricevere messaggi automatici (stessa lista di risponditore.py). */
export const NUMERI_MAI = new Set(['38640776644']);

export type WhatsappOutboxItem = {
  id: string;
  kind: 'customer_message' | 'ops_alert' | 'abandoned_recovery';
  toDigits: string;
  /** 'secondo' = Concierge Nightlife +39 351 912 7047, 'personale' = numero del titolare. */
  device: 'secondo' | 'personale';
  text: string;
  attachments: Array<{ docId: string; filename: string; contentType: string; signedUrl: string }>;
  customerId?: string | null;
  orderId?: string | null;
  communicationId?: string | null;
  recoveryTargetKey?: string | null;
  recoveryStepId?: string | null;
  status: 'queued' | 'processing' | 'sent' | 'failed' | 'skipped';
  attempts: number;
  leaseExpiresAt?: string | null;
  /** Quante volte il bot l'ha rimandato (fascia oraria, tetto per giro). */
  deferrals?: number;
  providerMessageIds?: string[];
  error?: string | null;
  createdAt: string;
  updatedAt: string;
};

export function normalizeWhatsappDigits(raw: string | null | undefined): string {
  let digits = (raw || '').replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.length === 10 && digits.startsWith('3')) digits = `39${digits}`;
  return digits.length >= 8 && digits.length <= 15 ? digits : '';
}

export function isBlockedWhatsappRecipient(digits: string): boolean {
  return !digits || NUMERI_MAI.has(digits) || /^0+$/.test(digits) || /^(\d)\1{7,}$/.test(digits);
}

export async function enqueueWhatsappOutboxItem(input: {
  kind: WhatsappOutboxItem['kind'];
  toDigits: string;
  device: WhatsappOutboxItem['device'];
  text: string;
  attachments?: WhatsappOutboxItem['attachments'];
  customerId?: string | null;
  orderId?: string | null;
  communicationId?: string | null;
  recoveryTargetKey?: string | null;
  recoveryStepId?: string | null;
}): Promise<{ ok: true; item: WhatsappOutboxItem } | { ok: false; error: string }> {
  const toDigits = normalizeWhatsappDigits(input.toDigits);
  if (isBlockedWhatsappRecipient(toDigits)) {
    return { ok: false, error: 'Numero WhatsApp non valido o escluso dagli invii' };
  }
  const nowIso = new Date().toISOString();
  const item: WhatsappOutboxItem = {
    id: `wao_${crypto.randomBytes(8).toString('hex')}`,
    kind: input.kind,
    toDigits,
    device: input.device,
    text: input.text.slice(0, 4000),
    attachments: input.attachments || [],
    customerId: input.customerId || null,
    orderId: input.orderId || null,
    communicationId: input.communicationId || null,
    recoveryTargetKey: input.recoveryTargetKey || null,
    recoveryStepId: input.recoveryStepId || null,
    status: 'queued',
    attempts: 0,
    createdAt: nowIso,
    updatedAt: nowIso,
  };
  await writeCrmBlobJson(`${OUTBOX_PREFIX}${item.id}.json`, item);
  return { ok: true, item };
}

/**
 * Prende in carico fino a `limit` messaggi in coda (o con lease scaduto).
 * - letture in parallelo (prima erano fino a 200 letture una dopo l'altra);
 * - presa in carico atomica con marker `createCrmBlobJsonIfAbsent`: due GET insieme non
 *   possono più consegnare lo stesso messaggio al bot;
 * - `skipCheck` permette al chiamante di scartare un messaggio diventato inutile
 *   (es. il cliente ha pagato dopo l'accodamento): viene chiuso come `skipped`;
 * - i solleciti di recupero più vecchi di 12 ore vengono chiusi come `skipped`;
 * - ogni messaggio chiuso qui (scaduto, saltato, troppi tentativi) passa a `onFinalized`
 *   così la scheda cliente e il recupero registrano l'esito invece di restare "in coda".
 */
export async function leaseWhatsappOutbox(
  limit = 10,
  now: Date = new Date(),
  options?: {
    includeAbandoned?: boolean;
    skipCheck?: (item: WhatsappOutboxItem) => Promise<string | null>;
    onFinalized?: (item: WhatsappOutboxItem) => Promise<void>;
  },
): Promise<WhatsappOutboxItem[]> {
  const includeAbandoned = options?.includeAbandoned ?? true;
  const paths = (await listCrmBlobPaths(OUTBOX_PREFIX, 200)).filter((p) => p.endsWith('.json')).sort();
  const items = await mapWithConcurrency(paths, 8, async (path) => ({
    path,
    item: await readCrmBlobJson<WhatsappOutboxItem>(path),
  }));
  const leased: WhatsappOutboxItem[] = [];
  const finalize = async (item: WhatsappOutboxItem, outcome: 'failed' | 'skipped', reason: string) => {
    const done = await completeWhatsappOutboxItem(item.id, outcome, [], reason);
    if (done && options?.onFinalized) await options.onFinalized(done).catch(() => {});
  };
  for (const entry of items) {
    if (leased.length >= limit) break;
    const item = entry?.item;
    if (!entry || !item) continue;
    if (!includeAbandoned && item.kind === 'abandoned_recovery') continue;
    const leaseExpired = item.status === 'processing' && Date.parse(item.leaseExpiresAt || '') < now.getTime();
    if (item.status !== 'queued' && !leaseExpired) continue;
    if (item.attempts >= MAX_ATTEMPTS) {
      await finalize(item, 'failed', 'Troppi tentativi senza esito');
      continue;
    }
    if (
      item.kind === 'abandoned_recovery' &&
      now.getTime() - (Date.parse(item.createdAt) || now.getTime()) > RECOVERY_OUTBOX_MAX_AGE_MS
    ) {
      await finalize(item, 'skipped', 'skipped_expired_12h');
      continue;
    }
    if (options?.skipCheck) {
      const reason = await options.skipCheck(item).catch(() => null);
      if (reason) {
        await finalize(item, 'skipped', reason);
        continue;
      }
    }
    const attempt = item.attempts + 1;
    const claimed = await createCrmBlobJsonIfAbsent(`${OUTBOX_LEASE_PREFIX}${item.id}-${attempt}-${item.deferrals || 0}.json`, {
      at: now.toISOString(),
    });
    if (!claimed) continue;
    const next: WhatsappOutboxItem = {
      ...item,
      status: 'processing',
      attempts: attempt,
      leaseExpiresAt: new Date(now.getTime() + LEASE_MS).toISOString(),
      updatedAt: now.toISOString(),
    };
    await writeCrmBlobJson(entry.path, next);
    leased.push(next);
  }
  return leased;
}

/** Rimette in coda un messaggio differito (es. cap per giro o fascia notturna) senza bruciare tentativi. */
export async function deferWhatsappOutboxItem(id: string): Promise<WhatsappOutboxItem | null> {
  if (!/^wao_[a-f0-9]{16}$/.test(id)) return null;
  const path = `${OUTBOX_PREFIX}${id}.json`;
  const item = await readCrmBlobJson<WhatsappOutboxItem>(path);
  if (!item) return null;
  const next: WhatsappOutboxItem = {
    ...item,
    status: 'queued',
    // Il tentativo non è stato bruciato, ma il marker di quel numero esiste già: si tiene il
    // contatore e si conta a parte i rinvii, così la prossima presa in carico usa un marker nuovo.
    attempts: Math.max(0, item.attempts - 1),
    deferrals: (item.deferrals || 0) + 1,
    leaseExpiresAt: null,
    updatedAt: new Date().toISOString(),
  };
  await writeCrmBlobJson(path, next);
  return next;
}

/** Registra l'esito e sposta il messaggio nello storico. */
export async function completeWhatsappOutboxItem(
  id: string,
  outcome: WhatsappOutboxOutcome,
  providerMessageIds: string[] = [],
  error: string | null = null,
): Promise<WhatsappOutboxItem | null> {
  if (!/^wao_[a-f0-9]{16}$/.test(id)) return null;
  const path = `${OUTBOX_PREFIX}${id}.json`;
  const item = await readCrmBlobJson<WhatsappOutboxItem>(path);
  if (!item) return readCrmBlobJson<WhatsappOutboxItem>(`${OUTBOX_DONE_PREFIX}${id}.json`);
  const done: WhatsappOutboxItem = {
    ...item,
    status: outcome,
    providerMessageIds: providerMessageIds.slice(0, 10).map((s) => String(s).slice(0, 120)),
    error: error ? String(error).slice(0, 300) : null,
    leaseExpiresAt: null,
    updatedAt: new Date().toISOString(),
  };
  await writeCrmBlobJson(`${OUTBOX_DONE_PREFIX}${id}.json`, done);
  await deleteCrmBlob(path);
  return done;
}
