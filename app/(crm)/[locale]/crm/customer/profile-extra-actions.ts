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

/** Percorso della lista CRM per la lingua del modulo (accetta anche pt-br, zh-cn). */
function crmBase(locale: string): string {
  const clean = /^[a-z]{2}(?:-[a-z]{2})?$/i.test(locale) ? locale.toLowerCase() : 'it';
  return clean === 'en' ? '/crm' : `/${clean}/crm`;
}

/** Ritorno alla scheda con l'esito, conservando `back` e la lingua dei messaggi. */
function profileReturnHref(form: FormData, base: string, path: string, notice: string, hash = ''): string {
  const sp = new URLSearchParams({ esito: notice });
  const back = safeCrmBackHref(field(form, 'back'), base);
  if (back) sp.set('back', back);
  const lingua = field(form, 'lingua');
  if (/^[a-z]{2}$/.test(lingua)) sp.set('lingua', lingua);
  return `${path}?${sp.toString()}${hash ? `#${hash}` : ''}`;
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
  redirect(profileReturnHref(form, base, path, 'Profilo cliente aggiornato'));
}

/** Ospiti abituali e preferenze (locale, tavolo, bottiglie, altre note) della scheda 360. */
export async function saveCustomerPreferencesAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const id = field(form, 'customerId');
  if (!isCustomerId(id)) throw new Error('Cliente non valido');
  const base = crmBase(field(form, 'locale'));
  const path = `${base}/customer/${id}`;
  const line = (key: string, max: number) => field(form, key).replace(/\s+/g, ' ').slice(0, max);
  const guests = field(form, 'guests').slice(0, 600);
  const preferences = {
    venue: line('prefVenue', 160) || undefined,
    table: line('prefTable', 160) || undefined,
    bottles: line('prefBottles', 200) || undefined,
    notes: field(form, 'prefNotes').slice(0, 1000) || undefined,
  };
  const hasPreferences = Object.values(preferences).some(Boolean);

  await updateCustomerProfile(id, (p) => {
    const extra = p as typeof p & CrmProfileExtra;
    extra.guests = guests || undefined;
    extra.preferences = hasPreferences ? preferences : undefined;
    p.activity.unshift({ at: new Date().toISOString(), kind: 'profilo', text: 'Aggiornati ospiti abituali e preferenze' });
  });

  revalidatePath(path);
  redirect(profileReturnHref(form, base, path, 'Ospiti e preferenze salvati', 'c360-preferenze'));
}
