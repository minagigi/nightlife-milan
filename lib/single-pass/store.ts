import crypto from 'node:crypto';
import { BlobPreconditionFailedError, del, get, list, put } from '@vercel/blob';
import {
  BlobBundleNotDroppedError,
  clearBlobCollectionsForTests,
  dropBlobBundleFor,
  loadBlobCollection,
  noteBlobWritten,
} from '@/lib/blobCollection';
import { BlobWriteConflictError, guardedUpdate, type BlobWriteCondition } from '@/lib/blobGuardedUpdate';
import { mapWithConcurrency, readPrivateBlobJson, readPrivateBlobTextWithEtag } from '@/lib/blobPrivateRead';
import { resolveOrderChannels } from './catalog';
import type {
  AbandonedCartRecord,
  CartDraftCustomer,
  OrderAttribution,
  PaymentFailureRecord,
  SinglePassMember,
  SinglePassOrder,
  SinglePassOrderSummary,
  StripePayoutsSnapshot,
  StripeVaultConfig,
} from './types';

const USERS_PREFIX = 'single-pass/v1/users/';
const ORDERS_PREFIX = 'single-pass/v1/orders/';
const ORDERS_INDEX_PATH = 'single-pass/v1/orders-index.json';
const CARTS_PREFIX = 'single-pass/v1/carts/';
const CARTS_INDEX_PATH = 'single-pass/v1/carts-index.json';
const STRIPE_VAULT_PATH = 'single-pass/v1/config/stripe-credentials.json';
const STRIPE_PAYOUTS_SNAPSHOT_PATH = 'single-pass/v1/config/stripe-payouts-snapshot.json';
const OPS_ALERT_PREFIX = 'crm/v1/ops-alerts/';

/** 1 novembre 2026 00:00:00 Europe/Rome (CET UTC+1): prima di questa data nessun acquisto appartiene a Nightlife Milan CRM. */
export const NLM_CRM_MIN_ORDER_UNIX = 1_793_487_600;
export const NLM_CRM_MIN_ORDER_MS = 1_793_487_600_000;
export const NLM_CRM_MIN_ORDER_ISO = '2026-10-31T23:00:00.000Z';

/**
 * 15 dic 2026 (NLM-STRP-20261215-9DF795, «Promozione Pubblicitaria Serata Aston»): gli incassi Stripe
 * per servizi di pubblicità venduti a terzi non sono vendite Nightlife Milan e non stanno nel CRM.
 */
const NON_NIGHTLIFE_SALE_RE = /pubblicit|advertis|sponsorizz|sponsorship/i;

export function isNonNightlifeSaleText(...texts: Array<string | null | undefined>): boolean {
  return texts.some((t) => Boolean(t) && NON_NIGHTLIFE_SALE_RE.test(String(t)));
}

/** Segno messo su Stripe (link, sessione, abbonamento) per i servizi venduti a terzi: `crm=escludi`. */
export function isCrmExcludedMetadata(metadata: Record<string, string> | null | undefined): boolean {
  return /^(escludi|exclude|no)$/i.test((metadata?.crm || '').trim());
}

function isNonNightlifeExternalEntry(entry: {
  id: string;
  itemSummary?: string;
  items?: Array<{ title?: string; venueName?: string }>;
  stripe?: { metadata?: Record<string, string> } | null;
}): boolean {
  if (entry.id.startsWith('NLM-SP-')) return false;
  const meta = entry.stripe?.metadata || {};
  if (isCrmExcludedMetadata(meta)) return true;
  return isNonNightlifeSaleText(
    entry.itemSummary,
    ...(entry.items || []).flatMap((i) => [i.title, i.venueName]),
    meta.evento,
    meta.prodotto,
    meta.servizio,
  );
}

export function isExcludedPreNov1Order(entry: {
  id: string;
  status: string;
  createdAt: string;
  paidAt?: string | null;
  itemSummary?: string;
  items?: Array<{ title?: string; venueName?: string }>;
  stripe?: { metadata?: Record<string, string> } | null;
}): boolean {
  if (isNonNightlifeExternalEntry(entry)) return true;
  const paidMs = entry.paidAt ? Date.parse(entry.paidAt) : Number.NaN;
  const createdMs = entry.createdAt ? Date.parse(entry.createdAt) : Number.NaN;
  const effectiveMs = Number.isFinite(paidMs) ? paidMs : createdMs;
  if ((entry.status === 'paid' || Boolean(entry.paidAt)) && Number.isFinite(effectiveMs) && effectiveMs < NLM_CRM_MIN_ORDER_MS) {
    return true;
  }
  if (
    !entry.id.startsWith('NLM-SP-') &&
    Number.isFinite(createdMs) &&
    createdMs < NLM_CRM_MIN_ORDER_MS &&
    (!Number.isFinite(paidMs) || paidMs < NLM_CRM_MIN_ORDER_MS)
  ) {
    return true;
  }
  return false;
}

type OrdersIndexDoc = {
  version: 1;
  updatedAt: string;
  orders: SinglePassOrderSummary[];
};

type CartsIndexDoc = {
  version: 1;
  updatedAt: string;
  carts: AbandonedCartRecord[];
};

type EncryptedPayload = {
  v: 1;
  iv: string;
  tag: string;
  data: string;
};

// In-memory store fallback when BLOB_READ_WRITE_TOKEN is absent (unit tests / local dev).
const memoryBlobs = new Map<string, string>();
const memoryBinaryBlobs = new Map<string, { data: Buffer; contentType: string }>();

export function singlePassBlobConfigured(): boolean {
  return Boolean((process.env.BLOB_READ_WRITE_TOKEN || '').trim());
}

export function clearMemoryStoreForTests(): void {
  memoryBlobs.clear();
  memoryBinaryBlobs.clear();
  clearBlobCollectionsForTests();
  orderCache.clear();
  recoveredOrderSummaries.clear();
  ordersSummariesCache = null;
  cartsIndexCache = null;
  stripeVaultCache = null;
  stripePayoutsSnapshotCache = null;
  lastOrdersSweepAt = 0;
  inFlightOrdersSweep = null;
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function emailStorageKey(email: string): string {
  const hash = crypto.createHash('sha256').update(normalizeEmail(email)).digest('hex');
  return `${USERS_PREFIX}${hash}.json`;
}

export function normalizeOrderIdKey(orderId: string): string {
  return orderId.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
}

export function orderStorageKey(orderId: string): string {
  const safeId = normalizeOrderIdKey(orderId);
  return `${ORDERS_PREFIX}${safeId}.json`;
}

export function generateOrderId(now = new Date()): string {
  const datePart = now.toISOString().slice(0, 10).replace(/-/g, '');
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `NLM-SP-${datePart}-${rand}`;
}

export function generateAccessPin(): string {
  return crypto.randomBytes(3).toString('hex').toUpperCase();
}

async function readPrivateJson<T>(
  pathname: string,
  opts?: { allowCachedFallbackOn5xx?: boolean },
): Promise<T | null> {
  if (!singlePassBlobConfigured()) {
    const raw = memoryBlobs.get(pathname);
    return raw ? (JSON.parse(raw) as T) : null;
  }
  const token = (process.env.BLOB_READ_WRITE_TOKEN || '').trim();
  return readPrivateBlobJson<T>(pathname, {
    token,
    useCache: false,
    allowCachedFallbackOn5xx: opts?.allowCachedFallbackOn5xx === true,
  });
}

async function writePrivateJson(pathname: string, value: unknown): Promise<void> {
  const serialized = JSON.stringify(value);
  if (!singlePassBlobConfigured()) {
    memoryBlobs.set(pathname, serialized);
    return;
  }
  const token = (process.env.BLOB_READ_WRITE_TOKEN || '').trim();
  try {
    await put(pathname, serialized, {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
      token,
    });
  } finally {
    // Anche in errore: la scrittura può essere arrivata lo stesso.
    noteBlobWritten(pathname);
  }
}

async function putConditional(pathname: string, value: unknown, condition: BlobWriteCondition): Promise<void> {
  if ('unconditional' in condition) return writePrivateJson(pathname, value);
  try {
    await put(pathname, JSON.stringify(value), {
      access: 'private',
      addRandomSuffix: false,
      ...('ifMatch' in condition
        ? { allowOverwrite: true, ifMatch: condition.ifMatch }
        : { allowOverwrite: false }),
      contentType: 'application/json',
      token: (process.env.BLOB_READ_WRITE_TOKEN || '').trim(),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (error instanceof BlobPreconditionFailedError) throw new BlobWriteConflictError();
    if (!('ifMatch' in condition) && /already exists|overwrite|conflict|409/i.test(message)) throw new BlobWriteConflictError();
    throw error;
  } finally {
    noteBlobWritten(pathname);
  }
}

/**
 * Leggi, modifica e scrivi un documento del CRM senza coprire una modifica arrivata nel frattempo.
 * `mutate` torna il documento nuovo o null per non scrivere; può girare più volte.
 */
export async function updateCrmBlobJson<T>(
  pathname: string,
  mutate: (current: T | null) => T | null,
): Promise<T | null> {
  if (!singlePassBlobConfigured()) {
    // Lettura e scrittura nello stesso passo, come garantisce l'etag sul Blob vero.
    const raw = memoryBlobs.get(pathname);
    const next = mutate(raw ? (JSON.parse(raw) as T) : null);
    if (next !== null) memoryBlobs.set(pathname, JSON.stringify(next));
    return next;
  }
  const token = (process.env.BLOB_READ_WRITE_TOKEN || '').trim();
  return guardedUpdate<T>(
    {
      async read() {
        const got = await readPrivateBlobTextWithEtag(pathname, { token, useCache: false });
        return got?.text ? { value: JSON.parse(got.text) as T, etag: got.etag } : { value: null, etag: got?.etag || '' };
      },
      write: (value, condition) => putConditional(pathname, value, condition),
    },
    mutate,
    { label: pathname.split('/').slice(0, 3).join('/') },
  );
}

async function deletePrivateBlob(pathname: string): Promise<void> {
  if (!singlePassBlobConfigured()) {
    memoryBlobs.delete(pathname);
    return;
  }
  const token = (process.env.BLOB_READ_WRITE_TOKEN || '').trim();
  try {
    await del(pathname, { token });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (!/not found|404|BlobNotFoundError/i.test(message)) throw error;
  } finally {
    noteBlobWritten(pathname);
  }
  await dropBlobBundleFor(pathname);
}

const cachedVaultMasterKeys = new Map<string, Buffer>();
const STRIPE_VAULT_CACHE_TTL_MS = 60_000;
let stripeVaultCache: { at: number; value: StripeVaultConfig | null } | null = null;
const STRIPE_PAYOUTS_SNAPSHOT_CACHE_TTL_MS = 30_000;
let stripePayoutsSnapshotCache: { at: number; value: StripePayoutsSnapshot | null } | null = null;

function getVaultMasterKey(): Buffer {
  const seed =
    (process.env.VAULT_ENCRYPTION_KEY || '').trim() ||
    (process.env.BLOB_READ_WRITE_TOKEN || '').trim() ||
    (process.env.CRM_PASSWORD || '').trim() ||
    (process.env.ANALYTICS_PASSWORD || '').trim() ||
    'nlm-sp-dev-vault-2027';
  const hit = cachedVaultMasterKeys.get(seed);
  if (hit) return hit;
  const derived = crypto.scryptSync(seed, 'nlm-single-pass-vault-salt', 32);
  cachedVaultMasterKeys.set(seed, derived);
  return derived;
}

export function encryptVaultJson(value: StripeVaultConfig): EncryptedPayload {
  const key = getVaultMasterKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(JSON.stringify(value), 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return {
    v: 1,
    iv: iv.toString('base64url'),
    tag: tag.toString('base64url'),
    data: encrypted.toString('base64url'),
  };
}

export function decryptVaultJson(payload: EncryptedPayload): StripeVaultConfig | null {
  try {
    if (!payload || payload.v !== 1) return null;
    const key = getVaultMasterKey();
    const iv = Buffer.from(payload.iv, 'base64url');
    const tag = Buffer.from(payload.tag, 'base64url');
    const data = Buffer.from(payload.data, 'base64url');
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
    decipher.setAuthTag(tag);
    const decrypted = Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8');
    return JSON.parse(decrypted) as StripeVaultConfig;
  } catch {
    return null;
  }
}

export async function readStripeVaultConfig(): Promise<StripeVaultConfig | null> {
  const useCache = singlePassBlobConfigured();
  if (useCache && stripeVaultCache && Date.now() - stripeVaultCache.at < STRIPE_VAULT_CACHE_TTL_MS) {
    return stripeVaultCache.value;
  }
  const payload = await readPrivateJson<EncryptedPayload>(STRIPE_VAULT_PATH);
  const decrypted = payload ? decryptVaultJson(payload) : null;
  if (useCache) stripeVaultCache = { at: Date.now(), value: decrypted };
  return decrypted;
}

export async function writeStripeVaultConfig(config: StripeVaultConfig): Promise<void> {
  const encrypted = encryptVaultJson(config);
  await writePrivateJson(STRIPE_VAULT_PATH, encrypted);
  if (singlePassBlobConfigured()) {
    stripeVaultCache = { at: Date.now(), value: config };
  }
}

export async function readStripePayoutsSnapshot(): Promise<StripePayoutsSnapshot | null> {
  const useCache = singlePassBlobConfigured();
  if (
    useCache &&
    stripePayoutsSnapshotCache &&
    Date.now() - stripePayoutsSnapshotCache.at < STRIPE_PAYOUTS_SNAPSHOT_CACHE_TTL_MS
  ) {
    return stripePayoutsSnapshotCache.value;
  }
  const snap = await readPrivateJson<StripePayoutsSnapshot>(STRIPE_PAYOUTS_SNAPSHOT_PATH, {
    allowCachedFallbackOn5xx: true,
  });
  if (useCache) {
    stripePayoutsSnapshotCache = { at: Date.now(), value: snap };
  }
  return snap;
}

export async function writeStripePayoutsSnapshot(snapshot: StripePayoutsSnapshot): Promise<void> {
  await writePrivateJson(STRIPE_PAYOUTS_SNAPSHOT_PATH, snapshot);
  if (singlePassBlobConfigured()) {
    stripePayoutsSnapshotCache = { at: Date.now(), value: snapshot };
  }
}

export async function getMemberByEmail(email: string): Promise<SinglePassMember | null> {
  if (!email.trim()) return null;
  return readPrivateJson<SinglePassMember>(emailStorageKey(email));
}

export async function saveMember(member: SinglePassMember): Promise<SinglePassMember> {
  const normalized: SinglePassMember = {
    ...member,
    email: normalizeEmail(member.email),
    orderIds: Array.from(new Set(member.orderIds)),
  };
  await writePrivateJson(emailStorageKey(normalized.email), normalized);
  return normalized;
}

export function toOrderSummary(order: SinglePassOrder): SinglePassOrderSummary {
  const venueIds = Array.from(new Set(order.items.map((item) => item.venueId)));
  const channels = resolveOrderChannels(order.items);
  const itemSummary = order.items
    .map((item) => `${item.quantity}x ${item.venueName} - ${item.title}`)
    .join(' | ');
  const totalHeadcount =
    typeof order.totalHeadcount === 'number' && order.totalHeadcount > 0
      ? order.totalHeadcount
      : order.items.reduce(
          (sum, item) => sum + (typeof item.totalGuests === 'number' ? item.totalGuests : item.quantity || 1),
          0,
        );

  const chatDigits = (order.stripe?.metadata?.whatsapp || '').replace(/\D/g, '');

  return {
    id: order.id,
    email: normalizeEmail(order.customer.email),
    fullName: order.customer.fullName,
    whatsapp: order.customer.whatsapp,
    ...(chatDigits && chatDigits !== (order.customer.whatsapp || '').replace(/\D/g, '')
      ? { chatWhatsapp: `+${chatDigits}` }
      : {}),
    age: order.customer.age,
    ...(order.customer.country ? { country: order.customer.country } : {}),
    spokenLanguages: order.customer.spokenLanguages,
    venueIds,
    channels,
    itemSummary,
    totalHeadcount,
    subtotalBaseCents: order.subtotalBaseCents,
    feeCents: order.feeCents,
    totalCents: order.totalCents,
    presentmentCurrency: order.presentmentCurrency || 'EUR',
    presentmentTotalMinor: order.presentmentTotalMinor ?? order.totalCents,
    fxRate: order.fxRate ?? 1,
    ...(order.attribution?.firstLandingPath
      ? { firstLandingPath: order.attribution.firstLandingPath }
      : {}),
    ...(order.attribution?.addedFromPaths?.length
      ? { addedFromPaths: order.attribution.addedFromPaths }
      : {}),
    ...(order.attribution?.initialReferrer
      ? { initialReferrer: order.attribution.initialReferrer }
      : {}),
    ...(order.attribution?.utmSource ? { utmSource: order.attribution.utmSource } : {}),
    ...(order.attribution?.utmCampaign ? { utmCampaign: order.attribution.utmCampaign } : {}),
    status: order.status,
    whatsappGroupStatus: order.whatsappGroupStatus,
    whatsappGroupInviteUrl: order.whatsappGroupInviteUrl,
    createdAt: order.createdAt,
    ...(order.updatedAt ? { updatedAt: order.updatedAt } : {}),
    paidAt: order.paidAt,
    ...(order.failedAt ? { failedAt: order.failedAt } : {}),
    ...(typeof order.paymentAttempts === 'number' ? { paymentAttempts: order.paymentAttempts } : {}),
    ...(order.lastPaymentError ? { lastPaymentError: order.lastPaymentError } : {}),
    ...(order.cartSessionId ? { cartSessionId: order.cartSessionId } : {}),
    ...(order.salesSource ? { salesSource: order.salesSource } : {}),
    ...(order.eventDate ? { eventDate: order.eventDate } : {}),
    ...(order.stripeSessionId ? { stripeSessionId: order.stripeSessionId } : {}),
    ...(order.stripePaymentIntentId ? { stripePaymentIntentId: order.stripePaymentIntentId } : {}),
    ...(order.fulfillment?.status ? { fulfillmentStatus: order.fulfillment.status } : {}),
    ...(order.termsAcceptedAt ? { termsAcceptedAt: order.termsAcceptedAt } : {}),
    ...(order.termsVersion ? { termsVersion: order.termsVersion } : {}),
  };
}

export async function getOrderById(orderId: string): Promise<SinglePassOrder | null> {
  const key = orderStorageKey(orderId);
  if (key === `${ORDERS_PREFIX}.json`) return null;
  return readPrivateJson<SinglePassOrder>(key);
}

async function upsertOrderIndex(order: SinglePassOrder): Promise<void> {
  const current = (await readPrivateJson<OrdersIndexDoc>(ORDERS_INDEX_PATH)) || {
    version: 1 as const,
    updatedAt: new Date().toISOString(),
    orders: [],
  };
  const summary = toOrderSummary(order);
  const filtered = current.orders.filter((entry) => entry.id !== summary.id);
  filtered.unshift(summary);
  filtered.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  await writePrivateJson(ORDERS_INDEX_PATH, {
    version: 1 as const,
    updatedAt: new Date().toISOString(),
    orders: filtered,
  });
  recoveredOrderSummaries.delete(summary.id);
  if (singlePassBlobConfigured()) {
    ordersSummariesCache = {
      at: Date.now(),
      summaries: filtered.filter((s) => !isExcludedPreNov1Order(s)),
    };
  }
}

export async function saveOrder(
  order: SinglePassOrder,
  opts: { allowLeavingPaid?: boolean } = {},
): Promise<SinglePassOrder> {
  // Never downgrade an already-paid order due to an out-of-order write (refunds pass allowLeavingPaid)
  if (order.status !== 'paid' && !opts.allowLeavingPaid) {
    const latest = await getOrderById(order.id);
    if (latest?.status === 'paid') {
      return latest;
    }
  }
  await writePrivateJson(orderStorageKey(order.id), order);
  rememberOrder(order);
  await upsertOrderIndex(order);
  return order;
}

/**
 * Aggiorna esclusivamente i metadati contabili Stripe (`order.stripe.settlement`, `order.stripe.payout`, `chargeId`, `paymentIntentId`)
 * rileggendo l'ordine subito prima di salvare e senza riscrivere `orders-index.json`, così da eliminare race condition sull'indice
 * e non sovrascrivere mai `fulfillment`, `accountingEditedAt`, `supplierCostCents` o `customer`.
 */
export async function patchOrderStripeAccounting(
  orderId: string,
  updater: (current: SinglePassOrder) => {
    stripe: NonNullable<SinglePassOrder['stripe']>;
    stripePaymentIntentId?: string | null;
  } | null,
): Promise<SinglePassOrder | null> {
  const latest = await getOrderById(orderId);
  if (!latest) return null;
  const patch = updater(latest);
  if (!patch) return latest;
  const updated: SinglePassOrder = {
    ...latest,
    ...(patch.stripePaymentIntentId && !latest.stripePaymentIntentId
      ? { stripePaymentIntentId: patch.stripePaymentIntentId }
      : {}),
    stripe: patch.stripe,
  };
  await writePrivateJson(orderStorageKey(updated.id), updated);
  rememberOrder(updated);
  return updated;
}

function buildFailureFingerprint(f: {
  paymentIntentId?: string | null;
  code?: string;
  declineCode?: string;
  message: string;
}): string {
  return [
    (f.paymentIntentId || '').trim(),
    (f.code || '').trim().toLowerCase(),
    (f.declineCode || '').trim().toLowerCase(),
    f.message.trim().toLowerCase().slice(0, 120),
  ].join('|');
}

export async function recordOrderPaymentFailure(
  orderId: string,
  failure: Omit<PaymentFailureRecord, 'at'> & { at?: string },
): Promise<{ order: SinglePassOrder | null; recordedNewAttempt: boolean }> {
  const existing = await getOrderById(orderId);
  if (!existing) return { order: null, recordedNewAttempt: false };

  if (existing.status === 'paid') {
    return { order: existing, recordedNewAttempt: false };
  }
  if (
    failure.source === 'gateway_sync' &&
    (existing.status === 'cancelled' || existing.status === 'expired')
  ) {
    return { order: existing, recordedNewAttempt: false };
  }

  const nowIso = failure.at || new Date().toISOString();
  const cleanMessage = (failure.message || 'Payment declined')
    .replace(/stripe/gi, 'payment gateway')
    .trim()
    .slice(0, 240);

  const entry: PaymentFailureRecord = {
    at: nowIso,
    ...(failure.code ? { code: String(failure.code).slice(0, 64) } : {}),
    ...(failure.declineCode ? { declineCode: String(failure.declineCode).slice(0, 64) } : {}),
    ...(failure.type ? { type: String(failure.type).slice(0, 64) } : {}),
    message: cleanMessage,
    paymentIntentId: failure.paymentIntentId || existing.stripePaymentIntentId || null,
    source: failure.source,
  };

  const prevList = Array.isArray(existing.paymentFailures) ? existing.paymentFailures : [];
  const candidateFp = buildFailureFingerprint(entry);
  const nowMs = Date.parse(nowIso) || Date.now();

  const duplicateIndex = prevList.findIndex((prev) => {
    const samePi =
      Boolean(entry.paymentIntentId) &&
      Boolean(prev.paymentIntentId) &&
      entry.paymentIntentId === prev.paymentIntentId;
    if (failure.source === 'gateway_sync' && samePi) {
      return (
        buildFailureFingerprint(prev) === candidateFp ||
        (Boolean(entry.code) && prev.code === entry.code && prev.declineCode === entry.declineCode)
      );
    }
    const prevMs = Date.parse(prev.at) || 0;
    const withinWindow = Math.abs(nowMs - prevMs) <= 15 * 60 * 1000;
    if (!withinWindow) return false;
    if (buildFailureFingerprint(prev) === candidateFp) return true;
    // Also deduplicate client_confirm + webhook on the exact same PaymentIntent & error code within 2 minutes
    if (
      samePi &&
      prev.source !== entry.source &&
      Math.abs(nowMs - prevMs) <= 2 * 60 * 1000 &&
      (prev.code || '') === (entry.code || '')
    ) {
      return true;
    }
    return false;
  });

  if (duplicateIndex >= 0) {
    const prev = prevList[duplicateIndex];
    const enriched: PaymentFailureRecord = {
      ...prev,
      ...(entry.declineCode && !prev.declineCode ? { declineCode: entry.declineCode } : {}),
      ...(entry.code && !prev.code ? { code: entry.code } : {}),
    };
    const nextList = [...prevList];
    nextList[duplicateIndex] = enriched;
    const updatedExisting: SinglePassOrder = {
      ...existing,
      status: 'payment_failed',
      failedAt: existing.failedAt || prev.at,
      lastPaymentError: duplicateIndex === 0 ? enriched : existing.lastPaymentError || enriched,
      paymentFailures: nextList,
      updatedAt: nowIso,
    };
    const saved = await saveOrder(updatedExisting);
    return { order: saved, recordedNewAttempt: false };
  }

  const nextFailures = [entry, ...prevList].slice(0, 10);
  const nextAttempts = Math.max(prevList.length, existing.paymentAttempts || 0) + 1;
  const updated: SinglePassOrder = {
    ...existing,
    status: 'payment_failed',
    failedAt: nowIso,
    paymentAttempts: nextAttempts,
    lastPaymentError: entry,
    paymentFailures: nextFailures,
    stripePaymentIntentId: entry.paymentIntentId || existing.stripePaymentIntentId,
    updatedAt: nowIso,
  };
  const saved = await saveOrder(updated);
  return { order: saved, recordedNewAttempt: saved.status === 'payment_failed' };
}

export async function deleteOrderById(orderId: string): Promise<boolean> {
  const cleanId = orderId.trim().toUpperCase();
  if (!cleanId) return false;

  const existingOrder = await getOrderById(cleanId);
  // File cancellato ma copia veloce no: si completa la pulizia (indice, profilo, carrello) e poi si segnala.
  let bundleError: unknown = null;
  await deletePrivateBlob(orderStorageKey(cleanId)).catch((error) => {
    if (!(error instanceof BlobBundleNotDroppedError)) throw error;
    bundleError = error;
  });
  orderCache.delete(cleanId);
  recoveredOrderSummaries.delete(cleanId);
  ordersSummariesCache = null;

  const current = await readPrivateJson<OrdersIndexDoc>(ORDERS_INDEX_PATH);
  if (current) {
    const nextOrders = current.orders.filter((entry) => entry.id.toUpperCase() !== cleanId);
    await writePrivateJson(ORDERS_INDEX_PATH, {
      version: 1 as const,
      updatedAt: new Date().toISOString(),
      orders: nextOrders,
    });
  }

  if (existingOrder?.customer?.email) {
    const member = await getMemberByEmail(existingOrder.customer.email);
    if (member && member.orderIds.includes(existingOrder.id)) {
      await saveMember({
        ...member,
        orderIds: member.orderIds.filter((id) => id !== existingOrder.id),
        updatedAt: new Date().toISOString(),
      });
    }
  }

  if (existingOrder?.cartSessionId) {
    await deleteCartDraftById(existingOrder.cartSessionId);
  }

  if (bundleError) throw bundleError;
  return Boolean(existingOrder) || Boolean(current);
}

export async function getOrdersForMember(member: SinglePassMember): Promise<SinglePassOrder[]> {
  const ids = new Set(member.orderIds);
  const summaries = await listAllOrderSummaries();
  for (const s of summaries) {
    if (normalizeEmail(s.email) === normalizeEmail(member.email)) {
      ids.add(s.id);
    }
  }
  const orders = await Promise.all(Array.from(ids).map((id) => getOrderById(id)));
  return orders
    .filter((o): o is SinglePassOrder => o !== null && !isExcludedPreNov1Order(o))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function listExistingOrderIds(): Promise<Set<string>> {
  const ids = new Set<string>();
  if (!singlePassBlobConfigured()) {
    for (const k of memoryBlobs.keys()) {
      if (k.startsWith(ORDERS_PREFIX) && k.endsWith('.json')) {
        ids.add(normalizeOrderIdKey(k.slice(ORDERS_PREFIX.length, -5)));
      }
    }
    return ids;
  }

  const token = (process.env.BLOB_READ_WRITE_TOKEN || '').trim();
  let cursor: string | undefined;
  for (let page = 0; page < 10; page += 1) {
    const listed = await list({
      prefix: ORDERS_PREFIX,
      limit: 500,
      ...(cursor ? { cursor } : {}),
      token,
    });
    for (const b of listed.blobs) {
      if (b.pathname.endsWith('.json')) {
        ids.add(normalizeOrderIdKey(b.pathname.slice(ORDERS_PREFIX.length, -5)));
      }
    }
    if (!listed.hasMore || !listed.cursor) break;
    cursor = listed.cursor;
  }
  return ids;
}

/** Il giro di controllo "ordini fuori indice" (fino a 5 list() del Blob) si fa al massimo ogni 5 minuti. */
const ORDERS_SWEEP_INTERVAL_MS = 5 * 60_000;
const ORDERS_SUMMARIES_CACHE_TTL_MS = 5_000;
let lastOrdersSweepAt = 0;
let inFlightOrdersSweep: Promise<void> | null = null;
let ordersSummariesCache: { at: number; summaries: SinglePassOrderSummary[] } | null = null;
const recoveredOrderSummaries = new Map<string, SinglePassOrderSummary>();

async function insertMissingOrderIndexSummaries(candidates: SinglePassOrderSummary[]): Promise<void> {
  if (candidates.length === 0) return;
  const current = (await readPrivateJson<OrdersIndexDoc>(ORDERS_INDEX_PATH)) || {
    version: 1 as const,
    updatedAt: '',
    orders: [],
  };
  const existingIds = new Set(current.orders.map((entry) => entry.id.toUpperCase()));
  const missingCandidates = candidates.filter((s) => !existingIds.has(s.id.toUpperCase()));
  if (missingCandidates.length === 0) return;

  const verified = (
    await mapWithConcurrency(missingCandidates, 8, async (s) => {
      const fresh = await getOrderById(s.id);
      if (!fresh || isExcludedPreNov1Order(fresh)) return null;
      rememberOrder(fresh);
      return toOrderSummary(fresh);
    })
  ).filter((s): s is SinglePassOrderSummary => Boolean(s));
  if (verified.length === 0) return;

  const latest = (await readPrivateJson<OrdersIndexDoc>(ORDERS_INDEX_PATH)) || current;
  const latestIds = new Set(latest.orders.map((entry) => entry.id.toUpperCase()));
  const toInsert = verified.filter((s) => !latestIds.has(s.id.toUpperCase()));
  if (toInsert.length === 0) return;

  const merged = [...toInsert, ...latest.orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  await writePrivateJson(ORDERS_INDEX_PATH, {
    version: 1 as const,
    updatedAt: new Date().toISOString(),
    orders: merged,
  });
  for (const s of toInsert) recoveredOrderSummaries.delete(s.id);
  if (singlePassBlobConfigured()) {
    ordersSummariesCache = {
      at: Date.now(),
      summaries: merged.filter((s) => !isExcludedPreNov1Order(s)),
    };
  }
}

async function sweepMissingOrderBlobs(knownIds: { has(key: string): boolean }): Promise<void> {
  if (inFlightOrdersSweep) return inFlightOrdersSweep;
  const run = (async () => {
    const token = (process.env.BLOB_READ_WRITE_TOKEN || '').trim();
    const missingPaths: string[] = [];
    let cursor: string | undefined;
    for (let page = 0; page < 20; page += 1) {
      const listed = await list({
        prefix: ORDERS_PREFIX,
        limit: 500,
        ...(cursor ? { cursor } : {}),
        token,
      });
      for (const b of listed.blobs) {
        if (!b.pathname.endsWith('.json')) continue;
        const id = b.pathname.slice(ORDERS_PREFIX.length, -5);
        if (!knownIds.has(id)) missingPaths.push(b.pathname);
      }
      if (!listed.hasMore || !listed.cursor) break;
      cursor = listed.cursor;
    }
    if (missingPaths.length === 0) return;
    const recovered = await mapWithConcurrency(
      missingPaths,
      12,
      (p) => readPrivateJson<SinglePassOrder>(p),
    );
    const summariesToPersist: SinglePassOrderSummary[] = [];
    for (const o of recovered) {
      if (o?.id && !isExcludedPreNov1Order(o)) {
        rememberOrder(o);
        const summary = toOrderSummary(o);
        recoveredOrderSummaries.set(o.id, summary);
        summariesToPersist.push(summary);
      }
    }
    ordersSummariesCache = null;
    if (summariesToPersist.length > 0) {
      await insertMissingOrderIndexSummaries(summariesToPersist).catch(() => {});
    }
  })();
  inFlightOrdersSweep = run;
  try {
    await run;
  } finally {
    if (inFlightOrdersSweep === run) inFlightOrdersSweep = null;
  }
}

export async function listAllOrderSummaries(): Promise<SinglePassOrderSummary[]> {
  if (
    singlePassBlobConfigured() &&
    ordersSummariesCache &&
    Date.now() - ordersSummariesCache.at < ORDERS_SUMMARIES_CACHE_TTL_MS
  ) {
    return ordersSummariesCache.summaries;
  }
  const byId = new Map<string, SinglePassOrderSummary>();
  let indexLoaded = false;
  try {
    const indexed = await readPrivateJson<OrdersIndexDoc>(ORDERS_INDEX_PATH, {
      allowCachedFallbackOn5xx: true,
    });
    if (indexed?.orders) {
      indexLoaded = true;
      for (const s of indexed.orders) {
        if (!isExcludedPreNov1Order(s)) byId.set(s.id, s);
      }
    }
  } catch {
    // Proceed to list() recovery sweep if index read fails
  }

  for (const [id, rec] of recoveredOrderSummaries) {
    if (byId.has(id)) recoveredOrderSummaries.delete(id);
    else if (!isExcludedPreNov1Order(rec)) byId.set(id, rec);
  }

  // Fallback sweep so concurrent index overwrites can never orphan an order blob.
  if (!singlePassBlobConfigured()) {
    for (const [k, raw] of memoryBlobs.entries()) {
      if (k.startsWith(ORDERS_PREFIX) && k.endsWith('.json')) {
        try {
          const order = JSON.parse(raw) as SinglePassOrder;
          if (!byId.has(order.id) && !isExcludedPreNov1Order(order)) {
            byId.set(order.id, toOrderSummary(order));
          }
        } catch {}
      }
    }
  } else if (Date.now() - lastOrdersSweepAt > ORDERS_SWEEP_INTERVAL_MS || !indexLoaded) {
    lastOrdersSweepAt = Date.now();
    if (!indexLoaded) {
      try {
        await sweepMissingOrderBlobs(byId);
        for (const [id, rec] of recoveredOrderSummaries) {
          if (!byId.has(id)) byId.set(id, rec);
        }
      } catch {
        // Index still returned safely even if list throws
      }
    } else {
      // Non blocca il caricamento pagina CRM quando l'indice primario è integro.
      void sweepMissingOrderBlobs(new Set(byId.keys())).catch(() => {});
    }
  }

  const summaries = Array.from(byId.values()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (singlePassBlobConfigured()) {
    ordersSummariesCache = { at: Date.now(), summaries };
  }
  return summaries;
}

// Copia in memoria degli ordini già letti (per istanza del server). L'indice `orders-index.json`
// contiene l'esatto `updatedAt` di ciascun ordine: finché `hit.order.updatedAt === summary.updatedAt`,
// la copia in memoria è identica al Blob e può restare valida fino a 15 minuti senza riletture.
const ORDER_CACHE_TTL_MS = 15 * 60_000;
const ORDER_CACHE_MAX = 3000;
const orderCache = new Map<string, { order: SinglePassOrder; at: number }>();

function rememberOrder(order: SinglePassOrder): void {
  if (orderCache.size >= ORDER_CACHE_MAX) {
    const oldest = orderCache.keys().next().value;
    if (oldest) orderCache.delete(oldest);
  }
  orderCache.set(order.id, { order, at: Date.now() });
}

export function clearOrderCacheForTests(): void {
  orderCache.clear();
  ordersSummariesCache = null;
  recoveredOrderSummaries.clear();
  inFlightOrdersSweep = null;
}

async function readOrderForList(summary: SinglePassOrderSummary): Promise<SinglePassOrder | null> {
  const hit = orderCache.get(summary.id);
  if (
    hit &&
    summary.updatedAt &&
    hit.order.updatedAt === summary.updatedAt &&
    Date.now() - hit.at < ORDER_CACHE_TTL_MS
  ) {
    return hit.order;
  }
  const order = await getOrderById(summary.id);
  if (order) rememberOrder(order);
  else orderCache.delete(summary.id);
  return order;
}

const byCreatedDesc = (a: { createdAt: string }, b: { createdAt: string }) => b.createdAt.localeCompare(a.createdAt);

/**
 * Unisce i file letti dalla cartella con l'indice. L'indice serve da controllo: se conosce una versione più
 * nuova di un ordine, o un ordine che la lista dei file non mostra ancora, quel file si legge dal vero.
 */
export async function mergeOrdersWithIndex(
  summaries: SinglePassOrderSummary[],
  files: Map<string, SinglePassOrder>,
  readOrder: (id: string) => Promise<SinglePassOrder | null>,
  skipIds: ReadonlySet<string> = new Set(),
): Promise<{ orders: SinglePassOrder[]; unread: string[] }> {
  const byId = new Map<string, SinglePassOrder>();
  for (const order of files.values()) if (order?.id) byId.set(normalizeOrderIdKey(order.id), order);
  const toCheck = summaries.filter((s) => {
    const key = normalizeOrderIdKey(s.id);
    if (skipIds.has(key)) return false;
    const order = byId.get(key);
    return !order || Boolean(s.updatedAt && s.updatedAt > (order.updatedAt || ''));
  });
  const unread: string[] = [];
  await mapWithConcurrency(
    toCheck,
    32,
    async (s) => {
      const fresh = await readOrder(s.id);
      if (fresh) byId.set(normalizeOrderIdKey(s.id), fresh);
      // Nell'indice ma senza file: ordine cancellato, la voce orfana la toglie il recupero.
      else byId.delete(normalizeOrderIdKey(s.id));
    },
    (_error, s) => unread.push(s.id),
  );
  return { orders: [...byId.values()].filter((o) => !isExcludedPreNov1Order(o)).sort(byCreatedDesc), unread };
}

/** Gli ordini più recenti e gli ID presenti ma non letti (archivio in errore): chi mostra totali lo deve dire. */
export async function listAllOrdersDetailed(
  limit = 500,
): Promise<{ orders: SinglePassOrder[]; unread: string[] }> {
  if (singlePassBlobConfigured()) {
    const [summaries, files] = await Promise.all([
      listAllOrderSummaries(),
      loadBlobCollection<SinglePassOrder>(ORDERS_PREFIX).catch((error) => {
        console.error('[orders] lista dei file non letta, uso l\'indice', error instanceof Error ? error.message : error);
        return null;
      }),
    ]);
    if (files) {
      const failedIds = files.failed.map((p) => normalizeOrderIdKey(p.slice(ORDERS_PREFIX.length, -5)));
      const merged = await mergeOrdersWithIndex(summaries, files.entries, getOrderById, new Set(failedIds));
      return { orders: merged.orders.slice(0, limit), unread: [...failedIds, ...merged.unread] };
    }
  }
  const summaries = await listAllOrderSummaries();
  const unread: string[] = [];
  const orders = await mapWithConcurrency(
    summaries.slice(0, limit),
    32,
    (s) => readOrderForList(s),
    (_error, s) => unread.push(s.id),
  );
  return {
    orders: orders.filter((o): o is SinglePassOrder => o !== null && !isExcludedPreNov1Order(o)).sort(byCreatedDesc),
    unread,
  };
}

export async function listAllOrders(limit = 500): Promise<SinglePassOrder[]> {
  const { orders, unread } = await listAllOrdersDetailed(limit);
  if (unread.length > 0) console.error(`[orders] ${unread.length} ordini non letti`);
  return orders;
}

/** Per conti, pagamenti ed export: meglio un errore che un totale a cui manca un ordine. */
export async function listAllOrdersStrict(limit = 500): Promise<SinglePassOrder[]> {
  const { orders, unread } = await listAllOrdersDetailed(limit);
  if (unread.length > 0) throw new Error(`${unread.length} ordini non letti dall'archivio: riprova tra poco`);
  return orders;
}

/** Toglie dall'indice le voci senza file (best effort: un errore qui non ferma chi legge). */
async function dropOrphanIndexEntries(ids: string[]): Promise<void> {
  try {
    const current = await readPrivateJson<OrdersIndexDoc>(ORDERS_INDEX_PATH);
    if (!current?.orders) return;
    const gone = new Set(ids);
    const kept = current.orders.filter((entry) => !gone.has(entry.id));
    if (kept.length === current.orders.length) return;
    await writePrivateJson(ORDERS_INDEX_PATH, {
      version: 1 as const,
      updatedAt: new Date().toISOString(),
      orders: kept,
    });
  } catch (error) {
    console.error('[orders-index] voci orfane non tolte', error instanceof Error ? error.message : error);
  }
}

/**
 * Come listAllOrders, ma conta le letture fallite invece di scartarle in silenzio. Fallita è solo la
 * lettura che lancia un'eccezione: il recupero carrelli non invia nulla se ce ne sono. Un ID in indice
 * senza file (voce orfana) si scarta e si toglie dall'indice, così non blocca i giri successivi.
 */
export async function listAllOrdersWithStats(
  limit = 500,
  deps: { readOrder?: (summary: SinglePassOrderSummary) => Promise<SinglePassOrder | null> } = {},
): Promise<{ orders: SinglePassOrder[]; failedReads: number }> {
  const summaries = await listAllOrderSummaries();
  const readOrder = deps.readOrder || readOrderForList;
  let failedReads = 0;
  const orphanIds: string[] = [];
  const orders = await mapWithConcurrency(summaries.slice(0, limit), 16, async (s) => {
    try {
      const order = await readOrder(s);
      if (!order) orphanIds.push(s.id);
      return order;
    } catch {
      failedReads += 1;
      return null;
    }
  });
  if (orphanIds.length > 0) await dropOrphanIndexEntries(orphanIds);
  return {
    orders: orders
      .filter((o): o is SinglePassOrder => o !== null && !isExcludedPreNov1Order(o))
      .sort((x, y) => y.createdAt.localeCompare(x.createdAt)),
    failedReads,
  };
}

export async function purgePreNov1OrdersFromStore(): Promise<{
  purgedOrders: SinglePassOrder[];
  deletedOrderIds: string[];
  remainingSummaries: SinglePassOrderSummary[];
}> {
  const rawIndex = await readPrivateJson<OrdersIndexDoc>(ORDERS_INDEX_PATH);
  const allBlobIds = new Set<string>();

  if (!singlePassBlobConfigured()) {
    for (const k of memoryBlobs.keys()) {
      if (k.startsWith(ORDERS_PREFIX) && k.endsWith('.json')) {
        allBlobIds.add(normalizeOrderIdKey(k.slice(ORDERS_PREFIX.length, -5)));
      }
    }
  } else {
    const token = (process.env.BLOB_READ_WRITE_TOKEN || '').trim();
    let cursor: string | undefined;
    for (;;) {
      const listed = await list({
        prefix: ORDERS_PREFIX,
        limit: 500,
        ...(cursor ? { cursor } : {}),
        token,
      });
      for (const b of listed.blobs) {
        if (b.pathname.endsWith('.json')) {
          allBlobIds.add(normalizeOrderIdKey(b.pathname.slice(ORDERS_PREFIX.length, -5)));
        }
      }
      if (!listed.hasMore || !listed.cursor) break;
      cursor = listed.cursor;
    }
  }

  const candidateIds = new Set<string>();
  const indexedExcludedIds = new Set<string>();
  for (const s of rawIndex?.orders || []) {
    const norm = normalizeOrderIdKey(s.id);
    if (isExcludedPreNov1Order(s)) {
      candidateIds.add(norm);
      indexedExcludedIds.add(norm);
    }
  }
  const indexedAllIds = new Set((rawIndex?.orders || []).map((s) => normalizeOrderIdKey(s.id)));
  for (const id of allBlobIds) {
    if (!indexedAllIds.has(id)) candidateIds.add(id);
  }

  if (candidateIds.size === 0) {
    return {
      purgedOrders: [],
      deletedOrderIds: [],
      remainingSummaries: (rawIndex?.orders || []).filter((s) => !isExcludedPreNov1Order(s)),
    };
  }

  const loadedCandidates = await mapWithConcurrency(
    Array.from(candidateIds),
    8,
    (id) => getOrderById(id),
  );
  const purgedOrders = loadedCandidates.filter(
    (o): o is SinglePassOrder => o !== null && isExcludedPreNov1Order(o),
  );
  const deletedSet = new Set<string>([
    ...indexedExcludedIds,
    ...purgedOrders.map((o) => normalizeOrderIdKey(o.id)),
  ]);

  if (deletedSet.size === 0) {
    return {
      purgedOrders: [],
      deletedOrderIds: [],
      remainingSummaries: (rawIndex?.orders || []).filter((s) => !isExcludedPreNov1Order(s)),
    };
  }

  const deletedOrderIds = Array.from(deletedSet);
  await mapWithConcurrency(deletedOrderIds, 6, async (id) => {
    await deletePrivateBlob(orderStorageKey(id));
    await deletePrivateBlob(`${OPS_ALERT_PREFIX}${id}.json`);
  });

  const emailsToClean = new Map<string, Set<string>>();
  for (const o of purgedOrders) {
    const em = normalizeEmail(o.customer?.email || '');
    if (!em) continue;
    if (!emailsToClean.has(em)) emailsToClean.set(em, new Set());
    emailsToClean.get(em)!.add(o.id);
  }
  await mapWithConcurrency(Array.from(emailsToClean.entries()), 6, async ([em, ids]) => {
    const member = await getMemberByEmail(em);
    if (member && member.orderIds.some((oid) => ids.has(oid) || deletedSet.has(normalizeOrderIdKey(oid)))) {
      await saveMember({
        ...member,
        orderIds: member.orderIds.filter((oid) => !ids.has(oid) && !deletedSet.has(normalizeOrderIdKey(oid))),
        updatedAt: new Date().toISOString(),
      });
    }
  });

  const latestIndex = (await readPrivateJson<OrdersIndexDoc>(ORDERS_INDEX_PATH)) || rawIndex;
  const remainingSummaries = (latestIndex?.orders || []).filter(
    (s) => !deletedSet.has(normalizeOrderIdKey(s.id)) && !isExcludedPreNov1Order(s),
  );
  if (latestIndex) {
    await writePrivateJson(ORDERS_INDEX_PATH, {
      version: 1 as const,
      updatedAt: new Date().toISOString(),
      orders: remainingSummaries,
    });
  }

  return { purgedOrders, deletedOrderIds, remainingSummaries };
}

const MAX_INDEXED_CARTS = 500;
const CARTS_INDEX_CACHE_TTL_MS = 5_000;
let cartsIndexCache: { at: number; carts: AbandonedCartRecord[] } | null = null;

export function sanitizeCartSessionId(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim().toLowerCase();
  if (!/^[a-f0-9]{32,64}$/.test(trimmed)) return null;
  return trimmed;
}

export function cartStorageKey(cartSessionId: string): string {
  return `${CARTS_PREFIX}${cartSessionId}.json`;
}

export async function getCartDraftById(cartSessionId: string): Promise<AbandonedCartRecord | null> {
  const cleanId = sanitizeCartSessionId(cartSessionId);
  if (!cleanId) return null;
  return readPrivateJson<AbandonedCartRecord>(cartStorageKey(cleanId));
}

function mergeCustomer(
  prev?: CartDraftCustomer,
  next?: CartDraftCustomer,
): CartDraftCustomer | undefined {
  if (!prev && !next) return undefined;
  const merged: CartDraftCustomer = {
    ...(prev?.fullName ? { fullName: prev.fullName } : {}),
    ...(prev?.email ? { email: prev.email } : {}),
    ...(prev?.whatsapp ? { whatsapp: prev.whatsapp } : {}),
    ...(typeof prev?.age === 'number' ? { age: prev.age } : {}),
    ...(prev?.country ? { country: prev.country } : {}),
    ...(next?.fullName ? { fullName: next.fullName } : {}),
    ...(next?.email ? { email: next.email } : {}),
    ...(next?.whatsapp ? { whatsapp: next.whatsapp } : {}),
    ...(typeof next?.age === 'number' ? { age: next.age } : {}),
    ...(next?.country ? { country: next.country } : {}),
  };
  return Object.keys(merged).length > 0 ? merged : undefined;
}

function mergeAttribution(
  prev?: Partial<OrderAttribution>,
  next?: Partial<OrderAttribution>,
): Partial<OrderAttribution> | undefined {
  if (!prev && !next) return undefined;
  return {
    ...(prev || {}),
    ...(next || {}),
    addedFromPaths: Array.from(
      new Set([...(prev?.addedFromPaths || []), ...(next?.addedFromPaths || [])]),
    ).slice(0, 12),
    journeyPaths: (next?.journeyPaths?.length ? next.journeyPaths : prev?.journeyPaths || []).slice(
      -15,
    ),
  };
}

async function upsertCartIndex(record: AbandonedCartRecord): Promise<void> {
  const current = (await readPrivateJson<CartsIndexDoc>(CARTS_INDEX_PATH)) || {
    version: 1 as const,
    updatedAt: new Date().toISOString(),
    carts: [],
  };
  const filtered = current.carts.filter((c) => c.cartSessionId !== record.cartSessionId);
  if (!record.clearedAt && !record.convertedOrderId && record.items.length > 0) {
    filtered.unshift(record);
  }
  filtered.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const capped = filtered.slice(0, MAX_INDEXED_CARTS);
  await writePrivateJson(CARTS_INDEX_PATH, {
    version: 1 as const,
    updatedAt: new Date().toISOString(),
    carts: capped,
  });
  if (singlePassBlobConfigured()) {
    cartsIndexCache = { at: Date.now(), carts: capped };
  }
}

async function removeFromCartIndex(cartSessionId: string): Promise<void> {
  const current = await readPrivateJson<CartsIndexDoc>(CARTS_INDEX_PATH);
  if (!current) return;
  const filtered = current.carts.filter((c) => c.cartSessionId !== cartSessionId);
  if (filtered.length === current.carts.length) return;
  await writePrivateJson(CARTS_INDEX_PATH, {
    version: 1 as const,
    updatedAt: new Date().toISOString(),
    carts: filtered,
  });
  if (singlePassBlobConfigured()) {
    cartsIndexCache = { at: Date.now(), carts: filtered };
  }
}

export async function upsertCartDraft(draft: AbandonedCartRecord): Promise<AbandonedCartRecord> {
  const cleanId = sanitizeCartSessionId(draft.cartSessionId);
  if (!cleanId) {
    throw new Error('Invalid cartSessionId');
  }
  const nowIso = draft.updatedAt || new Date().toISOString();
  const existing = await getCartDraftById(cleanId);

  let effectiveCreatedAt = existing?.createdAt || draft.createdAt || nowIso;
  let effectiveConvertedOrderId = existing?.convertedOrderId || draft.convertedOrderId || null;
  let resetPreviousCustomer = false;

  if (effectiveConvertedOrderId) {
    const prevOrder = await getOrderById(effectiveConvertedOrderId);
    if (
      !prevOrder ||
      prevOrder.status === 'paid' ||
      prevOrder.status === 'cancelled' ||
      prevOrder.status === 'expired'
    ) {
      // Closed order: start a fresh abandoned-cart tracking cycle on this browser if reused
      effectiveConvertedOrderId = null;
      effectiveCreatedAt = nowIso;
      resetPreviousCustomer = true;
    }
  }

  const effectiveStage: 'cart' | 'checkout_form' =
    !resetPreviousCustomer && existing?.stage === 'checkout_form' ? 'checkout_form' : draft.stage;

  const mergedRecord: AbandonedCartRecord = {
    ...draft,
    cartSessionId: cleanId,
    stage: effectiveStage,
    createdAt: effectiveCreatedAt,
    updatedAt: nowIso,
    convertedOrderId: effectiveConvertedOrderId,
    clearedAt: draft.items.length > 0 ? null : draft.clearedAt || nowIso,
    customer: resetPreviousCustomer
      ? draft.customer
      : mergeCustomer(existing?.customer, draft.customer),
    lastValidationError:
      draft.lastValidationError !== undefined
        ? draft.lastValidationError
        : resetPreviousCustomer
          ? null
          : existing?.lastValidationError || null,
    attribution: resetPreviousCustomer
      ? draft.attribution
      : mergeAttribution(existing?.attribution, draft.attribution),
  };

  await writePrivateJson(cartStorageKey(cleanId), mergedRecord);
  await upsertCartIndex(mergedRecord);
  return mergedRecord;
}

export async function markCartDraftConverted(
  cartSessionId: string,
  orderId: string,
): Promise<void> {
  const cleanId = sanitizeCartSessionId(cartSessionId);
  if (!cleanId || !orderId) return;
  const nowIso = new Date().toISOString();
  const existing = await getCartDraftById(cleanId);
  if (existing) {
    const updated: AbandonedCartRecord = {
      ...existing,
      convertedOrderId: orderId,
      clearedAt: null,
      updatedAt: nowIso,
    };
    await writePrivateJson(cartStorageKey(cleanId), updated);
  }
  await removeFromCartIndex(cleanId);
}

export async function markCartDraftCleared(cartSessionId: string): Promise<void> {
  const cleanId = sanitizeCartSessionId(cartSessionId);
  if (!cleanId) return;
  const existing = await getCartDraftById(cleanId);
  if (existing?.convertedOrderId) {
    await removeFromCartIndex(cleanId);
    return;
  }
  await deletePrivateBlob(cartStorageKey(cleanId));
  await removeFromCartIndex(cleanId);
}

export async function deleteCartDraftById(cartSessionId: string): Promise<boolean> {
  const cleanId = sanitizeCartSessionId(cartSessionId);
  if (!cleanId) return false;
  const existing = await getCartDraftById(cleanId);
  await deletePrivateBlob(cartStorageKey(cleanId));
  await removeFromCartIndex(cleanId);
  return Boolean(existing);
}

export async function listAllCartDrafts(limit = 250): Promise<AbandonedCartRecord[]> {
  if (
    singlePassBlobConfigured() &&
    cartsIndexCache &&
    Date.now() - cartsIndexCache.at < CARTS_INDEX_CACHE_TTL_MS
  ) {
    return cartsIndexCache.carts.slice(0, limit);
  }
  const indexed = await readPrivateJson<CartsIndexDoc>(CARTS_INDEX_PATH);
  const byId = new Map<string, AbandonedCartRecord>();
  if (indexed?.carts) {
    for (const c of indexed.carts) {
      if (!c.clearedAt && !c.convertedOrderId && c.items.length > 0) {
        byId.set(c.cartSessionId, c);
      }
    }
  }

  if (!singlePassBlobConfigured()) {
    for (const [k, raw] of memoryBlobs.entries()) {
      if (k.startsWith(CARTS_PREFIX) && k.endsWith('.json')) {
        try {
          const cart = JSON.parse(raw) as AbandonedCartRecord;
          if (!cart.clearedAt && !cart.convertedOrderId && cart.items.length > 0) {
            byId.set(cart.cartSessionId, cart);
          } else {
            byId.delete(cart.cartSessionId);
          }
        } catch {}
      }
    }
  } else if (!indexed) {
    try {
      const token = (process.env.BLOB_READ_WRITE_TOKEN || '').trim();
      const listed = await list({ prefix: CARTS_PREFIX, limit: 100, token });
      const recovered = await mapWithConcurrency(
        listed.blobs
          .map((b) => b.pathname)
          .filter((p) => p.endsWith('.json'))
          .slice(0, 50),
        8,
        (p) => readPrivateJson<AbandonedCartRecord>(p),
      );
      for (const c of recovered) {
        if (c && !c.clearedAt && !c.convertedOrderId && c.items.length > 0) {
          byId.set(c.cartSessionId, c);
        }
      }
    } catch {}
  }

  const sorted = Array.from(byId.values()).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  if (singlePassBlobConfigured()) {
    cartsIndexCache = { at: Date.now(), carts: sorted };
  }
  return sorted.slice(0, limit);
}

export async function readIndexedOrderSummariesOnly(): Promise<SinglePassOrderSummary[]> {
  const indexed = await readPrivateJson<OrdersIndexDoc>(ORDERS_INDEX_PATH);
  if (!indexed?.orders || !Array.isArray(indexed.orders)) return [];
  return indexed.orders
    .filter((s) => !isExcludedPreNov1Order(s))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function readIndexedCartDraftsOnly(): Promise<AbandonedCartRecord[]> {
  const indexed = await readPrivateJson<CartsIndexDoc>(CARTS_INDEX_PATH);
  if (!indexed?.carts || !Array.isArray(indexed.carts)) return [];
  return indexed.carts
    .filter((c) => !c.clearedAt && !c.convertedOrderId && Array.isArray(c.items) && c.items.length > 0)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

// --- Accesso generico al Blob privato per i moduli CRM (stesso store e stesso fallback in memoria) ---

export async function readCrmBlobJson<T>(pathname: string): Promise<T | null> {
  return readPrivateJson<T>(pathname);
}

export async function writeCrmBlobJson(pathname: string, value: unknown): Promise<void> {
  await writePrivateJson(pathname, value);
}

/** Scrive solo se il percorso non esiste ancora: marker atomico anti doppio invio. */
export async function createCrmBlobJsonIfAbsent(pathname: string, value: unknown): Promise<boolean> {
  const serialized = JSON.stringify(value);
  if (!singlePassBlobConfigured()) {
    if (memoryBlobs.has(pathname)) return false;
    memoryBlobs.set(pathname, serialized);
    return true;
  }
  const token = (process.env.BLOB_READ_WRITE_TOKEN || '').trim();
  try {
    await put(pathname, serialized, {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: false,
      contentType: 'application/json',
      token,
    });
    return true;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (/already exists|overwrite|conflict|409/i.test(message)) return false;
    throw error;
  }
}

export async function deleteCrmBlob(pathname: string): Promise<void> {
  memoryBinaryBlobs.delete(pathname);
  await deletePrivateBlob(pathname);
}

export async function listCrmBlobPaths(prefix: string, max = 1000): Promise<string[]> {
  if (!singlePassBlobConfigured()) {
    return [...memoryBlobs.keys(), ...memoryBinaryBlobs.keys()]
      .filter((k) => k.startsWith(prefix))
      .slice(0, max);
  }
  const token = (process.env.BLOB_READ_WRITE_TOKEN || '').trim();
  const out: string[] = [];
  const maxPages = Math.max(1, Math.ceil(max / 500));
  let cursor: string | undefined;
  for (let page = 0; page < maxPages && out.length < max; page += 1) {
    const listed = await list({ prefix, limit: 500, ...(cursor ? { cursor } : {}), token });
    out.push(...listed.blobs.map((b) => b.pathname));
    if (!listed.hasMore || !listed.cursor) break;
    cursor = listed.cursor;
  }
  return out.slice(0, max);
}

export async function writeCrmBlobBinary(
  pathname: string,
  data: Buffer,
  contentType: string,
): Promise<void> {
  if (!singlePassBlobConfigured()) {
    memoryBinaryBlobs.set(pathname, { data, contentType });
    return;
  }
  const token = (process.env.BLOB_READ_WRITE_TOKEN || '').trim();
  await put(pathname, data, {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType,
    token,
  });
}

export async function readCrmBlobBinary(pathname: string): Promise<Buffer | null> {
  if (!singlePassBlobConfigured()) {
    return memoryBinaryBlobs.get(pathname)?.data ?? null;
  }
  const token = (process.env.BLOB_READ_WRITE_TOKEN || '').trim();
  const result = await get(pathname, { access: 'private', useCache: false, token });
  if (!result || result.statusCode !== 200 || !result.stream) return null;
  return Buffer.from(await new Response(result.stream).arrayBuffer());
}

