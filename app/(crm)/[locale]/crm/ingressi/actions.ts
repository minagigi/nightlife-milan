'use server';

import { revalidatePath } from 'next/cache';
import { requireCrmActionSession } from '@/lib/crmAuthVault';
import { cancelTicket, readCode, undoCheckIn } from '@/lib/ingressi';

export async function cancelTicketAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  await cancelTicket(readCode(String(form.get('code') || '')));
  revalidatePath('/[locale]/crm/ingressi', 'page');
}

export async function undoCheckInAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  await undoCheckIn(readCode(String(form.get('code') || '')));
  revalidatePath('/[locale]/crm/ingressi', 'page');
}
