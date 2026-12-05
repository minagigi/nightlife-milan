'use server';

// Campi strutturati extra della scheda 360 («Portato da», livello VIP, Instagram).
// File separato da customer/actions.ts: usa le stesse funzioni di profilo e la stessa verifica di sessione.
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireCrmActionSession } from '@/lib/crmAuthVault';
import { updateCustomerProfile } from '@/lib/crmCustomer360';
import { isCustomerId } from '@/lib/crmIdentity';
import { parseVipLevel, safeCrmBackHref, tagsWithVipLevel } from '@/lib/crmListParams';
import { normalizeInstagramHandle, type CrmProfileExtra } from '@/lib/crmProfileExtra';

function field(form: FormData, key: string): string {
  return String(form.get(key) ?? '').trim();
}

function crmBase(locale: string): string {
  const clean = /^[a-z]{2}$/.test(locale) ? locale : 'it';
  return clean === 'en' ? '/crm' : `/${clean}/crm`;
}

export async function saveCustomerProfileExtraAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const id = field(form, 'customerId');
  if (!isCustomerId(id)) throw new Error('Cliente non valido');
  const base = crmBase(field(form, 'locale'));
  const path = `${base}/customer/${id}`;

  const broughtBy = field(form, 'broughtBy').replace(/\s+/g, ' ').slice(0, 120);
  const vipLevel = parseVipLevel(field(form, 'vipLevel'));
  const instagram = normalizeInstagramHandle(field(form, 'instagram'));

  await updateCustomerProfile(id, (p) => {
    const extra = p as typeof p & CrmProfileExtra;
    extra.broughtBy = broughtBy || undefined;
    extra.vipLevel = vipLevel;
    extra.instagram = instagram || undefined;
    // Il livello VIP vive anche nei tag: così l'indice clienti e il filtro VIP della lista lo vedono.
    p.tags = tagsWithVipLevel(p.tags, vipLevel);
    p.activity.unshift({
      at: new Date().toISOString(),
      kind: 'profilo',
      text: `Aggiornati Portato da (${broughtBy || '-'}), livello ${vipLevel.toUpperCase()}${instagram ? `, Instagram @${instagram}` : ''}`,
    });
  });

  revalidatePath(base);
  revalidatePath(path);
  const sp = new URLSearchParams({ esito: 'Profilo cliente aggiornato' });
  const back = safeCrmBackHref(field(form, 'back'), base);
  if (back) sp.set('back', back);
  redirect(`${path}?${sp.toString()}`);
}
