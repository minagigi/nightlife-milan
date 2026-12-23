// Identità cliente condivisa da CRM 360, fulfillment e documenti (modulo senza dipendenze circolari).
import crypto from 'node:crypto';
import { normalizeWhatsappDigits } from '@/lib/crmWhatsappOutbox';
import type { SinglePassOrder } from '@/lib/single-pass/types';

/** Email normalizzata; i segnaposto `.local` dei link senza email non identificano nessuno. */
export function normalizeCustomerEmail(email: string | null | undefined): string {
  const clean = (email || '').trim().toLowerCase();
  if (!clean || clean.endsWith('.local') || !clean.includes('@')) return '';
  return clean;
}

/** Nome confrontabile: senza accenti, maiuscole e ordine delle parole. */
export const nameKey = (v: string): string =>
  v.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(' ').sort().join(' ');

function hashId(key: string): string {
  return `cust_${crypto.createHash('sha256').update(key).digest('hex').slice(0, 16)}`;
}

export function customerIdForIdentity(
  email: string | null | undefined,
  phone: string | null | undefined,
  fallback: string,
): string {
  const e = normalizeCustomerEmail(email);
  if (e) return hashId(`e:${e}`);
  const p = normalizeWhatsappDigits(phone);
  if (p) return hashId(`p:${p}`);
  return hashId(`o:${fallback}`);
}

export function customerIdForOrder(order: Pick<SinglePassOrder, 'id' | 'customer'>): string {
  return customerIdForIdentity(order.customer.email, order.customer.whatsapp, order.id);
}

export function isCustomerId(id: string): boolean {
  return /^cust_[a-f0-9]{16}$/.test(id);
}
