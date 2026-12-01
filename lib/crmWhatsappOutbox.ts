// Coda WhatsApp del CRM su Blob privato: il sito accoda, crm_sync.py (sul PC con gowa) prende in
// carico con un lease, invia e riporta l'esito. Nessun invio parte dal server Vercel.
import crypto from 'node:crypto';
import {
  deleteCrmBlob,
  listCrmBlobPaths,
  readCrmBlobJson,
  writeCrmBlobJson,
} from '@/lib/single-pass/store';

export const OUTBOX_PREFIX = 'crm/v1/whatsapp-outbox/';
export const OUTBOX_DONE_PREFIX = 'crm/v1/whatsapp-outbox-done/';
const LEASE_MS = 120_000;
const MAX_ATTEMPTS = 3;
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
  status: 'queued' | 'processing' | 'sent' | 'failed';
  attempts: number;
  leaseExpiresAt?: string | null;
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

/** Prende in carico fino a `limit` messaggi in coda (o con lease scaduto). */
export async function leaseWhatsappOutbox(
  limit = 10,
  now: Date = new Date(),
  options?: { includeAbandoned?: boolean },
): Promise<WhatsappOutboxItem[]> {
  const includeAbandoned = options?.includeAbandoned ?? true;
  const paths = (await listCrmBlobPaths(OUTBOX_PREFIX, 200)).filter((p) => p.endsWith('.json')).sort();
  const leased: WhatsappOutboxItem[] = [];
  for (const path of paths) {
    if (leased.length >= limit) break;
    const item = await readCrmBlobJson<WhatsappOutboxItem>(path);
    if (!item) continue;
    if (!includeAbandoned && item.kind === 'abandoned_recovery') continue;
    const leaseExpired = item.status === 'processing' && Date.parse(item.leaseExpiresAt || '') < now.getTime();
    if (item.status !== 'queued' && !leaseExpired) continue;
    if (item.attempts >= MAX_ATTEMPTS) {
      await completeWhatsappOutboxItem(item.id, 'failed', [], 'Troppi tentativi senza esito');
      continue;
    }
    const next: WhatsappOutboxItem = {
      ...item,
      status: 'processing',
      attempts: item.attempts + 1,
      leaseExpiresAt: new Date(now.getTime() + LEASE_MS).toISOString(),
      updatedAt: now.toISOString(),
    };
    await writeCrmBlobJson(path, next);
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
    attempts: Math.max(0, item.attempts - 1),
    leaseExpiresAt: null,
    updatedAt: new Date().toISOString(),
  };
  await writeCrmBlobJson(path, next);
  return next;
}

/** Registra l'esito e sposta il messaggio nello storico. */
export async function completeWhatsappOutboxItem(
  id: string,
  outcome: 'sent' | 'failed',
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
