// Coda WhatsApp del CRM su Blob privato: il sito accoda, crm_sync.py (sul PC con gowa) prende in
// carico con un lease, invia e riporta l'esito. Nessun invio parte dal server Vercel.
import crypto from 'node:crypto';
import { mapWithConcurrency } from '@/lib/blobPrivateRead';
import { readContactBlockLevel } from '@/lib/crmConsent';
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
  /**
   * 'call_followup' (19 dic 2026): trascrizione di una chiamata con Luis (sito o WhatsApp). Non parte al cliente così
   * com'è: crm_sync.py la passa al risponditore, che manda il riepilogo e poi i solleciti.
   */
  kind: 'customer_message' | 'ops_alert' | 'abandoned_recovery' | 'call_followup';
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
  /** Invio manuale confermato dall'operatore verso un numero «mai contattare». */
  allowDoNotContact?: boolean;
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
  const text = (raw || '').trim();
  // Con + o 00 davanti il prefisso internazionale è già scritto: si tiene com'è (00 sparisce).
  const international = /^(\+|00)/.test(text);
  let digits = text.replace(/\D/g, '');
  if (text.startsWith('00')) digits = digits.slice(2);
  else if (!international && digits.startsWith('00')) digits = digits.slice(2);
  if (!international && digits.length === 10 && digits.startsWith('3')) digits = `39${digits}`;
  // E.164 va da 7 cifre (Niue, Sant'Elena) a 15; senza prefisso scritto ne servono almeno 8.
  return digits.length >= (international ? 7 : 8) && digits.length <= 15 ? digits : '';
}

export function isBlockedWhatsappRecipient(digits: string): boolean {
  return !digits || NUMERI_MAI.has(digits) || /^0+$/.test(digits) || /^(\d)\1{7,}$/.test(digits);
}

/**
 * Ricevuta d'acquisto del sito (lib/single-pass/whatsappReceipt.ts): messaggio al cliente legato a un
 * ordine e senza voce nello storico invii. Chi paga riceve sempre ciò che ha comprato.
 */
export function isPurchaseReceiptOutboxItem(item: {
  kind: WhatsappOutboxItem['kind'];
  orderId?: string | null;
  communicationId?: string | null;
}): boolean {
  return item.kind === 'customer_message' && Boolean(item.orderId) && !item.communicationId;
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
  /** Solo per l'invio manuale confermato dall'operatore. */
  allowDoNotContact?: boolean;
}): Promise<{ ok: true; item: WhatsappOutboxItem } | { ok: false; error: string }> {
  const toDigits = normalizeWhatsappDigits(input.toDigits);
  if (isBlockedWhatsappRecipient(toDigits)) {
    return { ok: false, error: 'Numero WhatsApp non valido o escluso dagli invii' };
  }
  // Registro dei blocchi: passano sempre solo gli avvisi allo staff. Dal 6 dic 2026 (Luigi:
  // «preferisco bloccarli del tutto») a un «mai contattare» non partono nemmeno ricevute e biglietti.
  if (input.kind !== 'ops_alert' && !input.allowDoNotContact) {
    const receipt = isPurchaseReceiptOutboxItem(input);
    let level: Awaited<ReturnType<typeof readContactBlockLevel>>;
    try {
      level = await readContactBlockLevel({ phone: toDigits });
    } catch {
      // La ricevuta di chi ha pagato non si perde per un errore di lettura: si ricontrolla alla consegna.
      if (!receipt) return { ok: false, error: 'Registro dei blocchi non leggibile: messaggio non accodato' };
      level = 'none';
    }
    if (level === 'doNotContact' || (level !== 'none' && input.kind === 'abandoned_recovery')) {
      return { ok: false, error: 'do_not_contact' };
    }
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
    ...(input.allowDoNotContact ? { allowDoNotContact: true } : {}),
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
  const items = (
    await mapWithConcurrency(paths, 8, async (path) => ({
      path,
      item: await readCrmBlobJson<WhatsappOutboxItem>(path),
    }))
  )
    // Dal più vecchio al più nuovo: il nome del file è casuale e non dice l'ordine di accodamento.
    .sort((a, b) => (a?.item?.createdAt || '').localeCompare(b?.item?.createdAt || ''));
  const leased: WhatsappOutboxItem[] = [];
  const finalize = async (item: WhatsappOutboxItem, outcome: 'failed' | 'skipped', reason: string) => {
    const done = await completeWhatsappOutboxItem(item.id, outcome, [], reason);
    if (done && options?.onFinalized) {
      await options.onFinalized(done).catch((error) => {
        console.error('[whatsapp-outbox] esito non registrato', done.id, error instanceof Error ? error.message : error);
      });
    }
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
      let reason: string | null;
      try {
        reason = await options.skipCheck(item);
      } catch (error) {
        // Controllo non riuscito: il messaggio resta in coda e si riprova al prossimo giro.
        console.error('[whatsapp-outbox] controllo non riuscito', item.id, error instanceof Error ? error.message : error);
        continue;
      }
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

/** Elenco della coda senza prendere in carico nulla (per l'operatore nel browser). */
export async function listWhatsappOutbox(limit = 50): Promise<WhatsappOutboxItem[]> {
  const paths = (await listCrmBlobPaths(OUTBOX_PREFIX, 200)).filter((p) => p.endsWith('.json'));
  const items = await mapWithConcurrency(paths, 8, (path) => readCrmBlobJson<WhatsappOutboxItem>(path));
  return items
    .filter((item): item is WhatsappOutboxItem => Boolean(item))
    .sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || ''))
    .slice(0, limit);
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
