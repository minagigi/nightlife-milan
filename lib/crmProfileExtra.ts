// Campi extra del profilo cliente 360 salvati nello stesso JSON del profilo (crm/v1/customers/<id>.json).
import type { CrmCustomerProfile } from '@/lib/crmCustomer360';
import { vipLevelFromTags, type CrmVipLevel } from '@/lib/crmListParams';

export type CrmProfileExtra = {
  /** Referente o promoter che ha portato il cliente. */
  broughtBy?: string;
  vipLevel?: CrmVipLevel;
  /** Nome utente Instagram senza @. */
  instagram?: string;
};

export function profileExtra(
  profile: CrmCustomerProfile | null | undefined,
): { broughtBy?: string; vipLevel: CrmVipLevel; instagram?: string } {
  const extra = (profile || {}) as CrmProfileExtra;
  return {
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
