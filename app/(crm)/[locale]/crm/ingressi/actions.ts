'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireCrmActionSession } from '@/lib/crmAuthVault';
import { cancelTicket, collectTable, findEvent, readCode, setTable, undoCheckIn } from '@/lib/ingressi';

const refresh = () => revalidatePath('/[locale]/crm/ingressi', 'page');

export async function cancelTicketAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  await cancelTicket(readCode(String(form.get('code') || '')));
  refresh();
}

export async function undoCheckInAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  await undoCheckIn(readCode(String(form.get('code') || '')));
  refresh();
}

export async function collectTableAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  await collectTable(readCode(String(form.get('code') || '')), form.get('paid') === '1');
  refresh();
}

/** Assegna il tavolo a chi è già in lista; senza `table` lo toglie. */
export async function setTableAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const event = findEvent(form.get('event'));
  const phone = String(form.get('phone') || '').replace(/\D/g, '');
  if (!event || !phone) return;
  let esito = '';
  try {
    await setTable(event, phone, String(form.get('table') || '').slice(0, 60));
  } catch (error) {
    esito = error instanceof Error && error.message === 'TAVOLO_OCCUPATO' ? 'occupato' : 'tavolo';
  }
  refresh();
  const crmPath = /^(\/[a-z]{2})?\/crm$/.exec(String(form.get('crmPath') || ''))?.[0] || '/it/crm';
  redirect(`${crmPath}/ingressi?v=tavoli&e=${event.id}${esito ? `&esito=${esito}` : ''}`);
}
