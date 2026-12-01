// Documenti acquistati (biglietti PDF, QR, conferme tavolo) su Blob privato, con link firmati HMAC
// che il cliente può aprire senza login. Cancellare il documento revoca subito ogni link.
import crypto from 'node:crypto';
import { resolveCrmSessionSecret } from '@/lib/crmSession';
import {
  readCrmBlobJson,
  writeCrmBlobBinary,
  writeCrmBlobJson,
} from '@/lib/single-pass/store';
import type { CrmOrderDocumentMeta, SinglePassOrder } from '@/lib/single-pass/types';

export const MAX_DOCUMENT_BYTES = 4 * 1024 * 1024;
export const MAX_EMAIL_ATTACHMENT_BYTES = 9 * 1024 * 1024;
const DOC_META_PREFIX = 'crm/v1/documents-meta/';
const LINK_TTL_SECONDS = 60 * 60 * 24 * 90;

type AllowedType = CrmOrderDocumentMeta['contentType'];

/** Riconosce il formato dai primi byte: mai fidarsi dell'estensione o del tipo dichiarato. */
export function sniffDocumentType(bytes: Uint8Array): AllowedType | null {
  const b = bytes;
  if (b.length >= 5 && b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46 && b[4] === 0x2d) {
    return 'application/pdf';
  }
  if (b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'image/png';
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  if (
    b.length >= 12 &&
    b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 &&
    b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50
  ) {
    return 'image/webp';
  }
  return null;
}

export function sanitizeDocumentFilename(name: string, type: AllowedType): string {
  const ext = type === 'application/pdf' ? 'pdf' : type === 'image/png' ? 'png' : type === 'image/webp' ? 'webp' : 'jpg';
  const base = name
    .replace(/\.[a-z0-9]{2,5}$/i, '')
    .normalize('NFKD')
    .replace(/[^\w.-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[-.]+|[-.]+$/g, '')
    .slice(0, 80);
  return `${base || 'documento'}.${ext}`;
}

function documentSecret(): string {
  const secret =
    (process.env.CRM_DOCUMENT_SECRET || '').trim() ||
    resolveCrmSessionSecret() ||
    (process.env.EMAIL_LINK_SECRET || '').trim();
  if (secret.length < 32) throw new Error('Segreto per i link dei documenti non configurato');
  return secret;
}

function sign(docId: string, exp: number): string {
  return crypto.createHmac('sha256', documentSecret()).update(`doc:${docId}:${exp}`).digest('base64url');
}

export function createDocumentToken(docId: string, nowSec = Math.floor(Date.now() / 1000)): string {
  const exp = nowSec + LINK_TTL_SECONDS;
  return `${exp}.${sign(docId, exp)}`;
}

export function verifyDocumentToken(docId: string, token: string, nowSec = Math.floor(Date.now() / 1000)): boolean {
  const [expRaw, sig] = (token || '').split('.');
  const exp = Number(expRaw);
  if (!Number.isFinite(exp) || exp < nowSec || !sig) return false;
  const expected = Buffer.from(sign(docId, exp));
  const given = Buffer.from(sig);
  return expected.length === given.length && crypto.timingSafeEqual(expected, given);
}

export function signedDocumentUrl(docId: string, siteOrigin?: string): string {
  const origin = (siteOrigin || process.env.APP_URL || 'https://nightlifemilan.com').replace(/\/+$/, '');
  return `${origin}/api/crm/documents/${docId}?token=${encodeURIComponent(createDocumentToken(docId))}`;
}

export function isDocumentId(id: string): boolean {
  return /^doc_[a-f0-9]{16}$/.test(id);
}

export type CustomerFacingDocument = { id: string; filename: string; contentType: string; url: string };

/** Documenti dell'ordine con link firmati, per /thank-you e /account (mai percorsi interni del Blob). */
export function customerFacingDocuments(order: Pick<SinglePassOrder, 'documents'>): CustomerFacingDocument[] {
  return (order.documents || []).map((d) => ({
    id: d.id,
    filename: d.filename,
    contentType: d.contentType,
    url: signedDocumentUrl(d.id),
  }));
}

/** Ordine per il cliente: via i campi di lavoro interni del CRM (costi, margini, note, metadati). */
export function toCustomerFacingOrder(order: SinglePassOrder) {
  const { fulfillment, operational, stripe, opsAlertAt, documents, customerEditedAt, ...rest } = order;
  void fulfillment; void opsAlertAt; void documents; void customerEditedAt;
  return {
    ...rest,
    ...(operational?.eventDate ? { eventDate: operational.eventDate } : {}),
    ...(stripe?.receiptUrl ? { receiptUrl: stripe.receiptUrl } : {}),
    documents: customerFacingDocuments(order),
  };
}

export async function readDocumentMeta(docId: string): Promise<CrmOrderDocumentMeta | null> {
  if (!isDocumentId(docId)) return null;
  return readCrmBlobJson<CrmOrderDocumentMeta>(`${DOC_META_PREFIX}${docId}.json`);
}

export function documentMetaPath(docId: string): string {
  return `${DOC_META_PREFIX}${docId}.json`;
}

export async function storeOrderDocument(input: {
  customerId: string;
  orderId: string;
  filename: string;
  bytes: Buffer;
}): Promise<{ ok: true; meta: CrmOrderDocumentMeta } | { ok: false; error: string }> {
  if (input.bytes.length === 0) return { ok: false, error: 'File vuoto' };
  if (input.bytes.length > MAX_DOCUMENT_BYTES) return { ok: false, error: 'File oltre 4 MB' };
  const contentType = sniffDocumentType(input.bytes);
  if (!contentType) return { ok: false, error: 'Formato non ammesso: solo PDF, PNG, JPG o WebP' };
  const id = `doc_${crypto.randomBytes(8).toString('hex')}`;
  const filename = sanitizeDocumentFilename(input.filename, contentType);
  const safeOrder = input.orderId.replace(/[^A-Z0-9-]/gi, '');
  const blobPathname = `crm/v1/documents/${input.customerId}/${safeOrder}/${id}-${filename}`;
  await writeCrmBlobBinary(blobPathname, input.bytes, contentType);
  const meta: CrmOrderDocumentMeta = {
    id,
    orderId: safeOrder,
    customerId: input.customerId,
    filename,
    contentType,
    sizeBytes: input.bytes.length,
    blobPathname,
    uploadedAt: new Date().toISOString(),
  };
  await writeCrmBlobJson(documentMetaPath(id), meta);
  return { ok: true, meta };
}
