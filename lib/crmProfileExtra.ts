// Campi extra del profilo cliente 360 salvati nello stesso JSON del profilo (crm/v1/customers/<id>.json).
import type { CrmCustomerProfile } from '@/lib/crmCustomer360';
import { vipLevelFromTags, type CrmVipLevel } from '@/lib/crmListParams';

export type CrmProfileExtra = {
  /** Referente o promoter che ha portato il cliente. */
  broughtBy?: string;
  vipLevel?: CrmVipLevel;
  /** Nome utente Instagram senza @. */
  instagram?: string;
  /** Ospiti abituali (nomi o numero), testo libero. */
  guests?: string;
  /** Preferenze del cliente: locale, tavolo, bottiglie, altre note. */
  preferences?: { venue?: string; table?: string; bottles?: string; notes?: string };
};

export function profileExtra(
  profile: CrmCustomerProfile | null | undefined,
): {
  broughtBy?: string;
  vipLevel: CrmVipLevel;
  instagram?: string;
  guests?: string;
  preferences?: { venue?: string; table?: string; bottles?: string; notes?: string };
} {
  const extra = (profile || {}) as CrmProfileExtra;
  const text = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);
  const prefs = extra.preferences && typeof extra.preferences === 'object' ? extra.preferences : null;
  const preferences = prefs
    ? { venue: text(prefs.venue), table: text(prefs.table), bottles: text(prefs.bottles), notes: text(prefs.notes) }
    : null;
  return {
    guests: text(extra.guests),
    preferences: preferences && Object.values(preferences).some(Boolean) ? preferences : undefined,
    broughtBy: typeof extra.broughtBy === 'string' && extra.broughtBy ? extra.broughtBy : undefined,
    // I tag sono la fonte condivisa con l'indice clienti: se qualcuno toglie «VIP» dai tag, vale quello.
    vipLevel: vipLevelFromTags(profile?.tags),
    instagram: typeof extra.instagram === 'string' && extra.instagram ? extra.instagram : undefined,
  };
}

/** «https://instagram.com/nome», «@nome» o «nome» → «nome» (lettere, cifre, punto, trattino basso). */
export function normalizeInstagramHandle(raw: string | null | undefined): string {
  let value = (raw || '').trim();
  const fromUrl = value.match(/instagram\.com\/([^/?#\s]+)/i);
  if (fromUrl) value = fromUrl[1];
  value = value.replace(/^@+/, '');
  return /^[A-Za-z0-9._]{1,30}$/.test(value) ? value.toLowerCase() : '';
}
