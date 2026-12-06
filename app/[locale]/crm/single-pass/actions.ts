'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireCrmActionSession } from '@/lib/crmAuthVault';
import { safeCrmBackHref } from '@/lib/crmListParams';
import { deleteOrderById, getOrderById, saveOrder } from '@/lib/single-pass/store';
import { syncPaymentWebhookEvents, validateAndSaveStripeKey } from '@/lib/single-pass/stripe';
import type { WhatsappMiniGroupStatus } from '@/lib/single-pass/types';

/** Ritorno alla pagina Single Pass con i filtri del campo `back` (se valido) e l'esito dell'azione. */
function singlePassReturnHref(formData: FormData, locale: string, esito: string): string {
  const clean = /^[a-z]{2}(?:-[a-z]{2})?$/i.test(locale) ? locale.toLowerCase() : 'it';
  const pagePath = `${clean === 'en' ? '/crm' : `/${clean}/crm`}/single-pass`;
  const back = safeCrmBackHref(String(formData.get('back') || ''), pagePath) || pagePath;
  const [path, qs = ''] = back.split('?');
  const params = new URLSearchParams(qs);
  params.set('esito', esito);
  return `${path}?${params.toString()}`;
}

export async function saveStripeVaultAction(formData: FormData): Promise<void> {
  await requireCrmActionSession();
  const secretKey = String(formData.get('secretKey') || '').trim();
  const siteOrigin = String(formData.get('siteOrigin') || 'https://nightlifemilan.com').trim();
  const locale = String(formData.get('locale') || 'it').trim();
  if (!secretKey) return;

  await validateAndSaveStripeKey(secretKey, siteOrigin);
  revalidatePath(`/${locale}/crm/single-pass`);
  revalidatePath('/crm/single-pass');
  revalidatePath(`/${locale}/crm`);
  revalidatePath('/crm');
}

export async function syncWebhookAction(formData: FormData): Promise<void> {
  await requireCrmActionSession();
  const siteOrigin = String(formData.get('siteOrigin') || 'https://nightlifemilan.com').trim();
  const locale = String(formData.get('locale') || 'it').trim();

  await syncPaymentWebhookEvents(siteOrigin);
  revalidatePath(`/${locale}/crm/single-pass`);
  revalidatePath('/crm/single-pass');
  revalidatePath(`/${locale}/crm`);
  revalidatePath('/crm');
}

export async function deleteOrderAction(formData: FormData): Promise<void> {
  await requireCrmActionSession();
  const orderId = String(formData.get('orderId') || '').trim();
  const locale = String(formData.get('locale') || 'it').trim();
  const confirmPaid = String(formData.get('confirmPaid') || '').trim();
  if (!orderId) return;

  const existing = await getOrderById(orderId);
  // Pagato o rimborsato (ha `paidAt`): si elimina solo scrivendo ELIMINA.
  if (existing && (existing.status === 'paid' || Boolean(existing.paidAt)) && confirmPaid !== 'ELIMINA') {
    redirect(singlePassReturnHref(formData, locale, 'elimina-serve-conferma'));
  }
  // Ordine non letto (assente o archivio non raggiungibile): non si elimina alla cieca.
  if (!existing && confirmPaid !== 'ELIMINA') {
    redirect(singlePassReturnHref(formData, locale, 'elimina-non-trovato'));
  }

  await deleteOrderById(orderId);
  revalidatePath(`/${locale}/crm/single-pass`);
  revalidatePath('/crm/single-pass');
  revalidatePath(`/${locale}/crm`);
  revalidatePath('/crm');
  redirect(singlePassReturnHref(formData, locale, 'ordine-eliminato'));
}

export async function updateOrderWhatsappGroupAction(formData: FormData): Promise<void> {
  await requireCrmActionSession();
  const orderId = String(formData.get('orderId') || '').trim();
  const locale = String(formData.get('locale') || 'it').trim();
  const statusRaw = String(formData.get('whatsappGroupStatus') || 'scheduled_dec_20').trim();
  const inviteUrlRaw = String(formData.get('whatsappGroupInviteUrl') || '').trim();

  if (!orderId) return;
  const order = await getOrderById(orderId);
  if (!order) return;

  const validStatuses: ReadonlySet<WhatsappMiniGroupStatus> = new Set([
    'scheduled_dec_20',
    'invited',
    'active',
  ]);
  const whatsappGroupStatus: WhatsappMiniGroupStatus = validStatuses.has(
    statusRaw as WhatsappMiniGroupStatus,
  )
    ? (statusRaw as WhatsappMiniGroupStatus)
    : 'scheduled_dec_20';

  const safeInviteUrl =
    inviteUrlRaw && /^https:\/\/(chat\.whatsapp\.com|wa\.me)\//i.test(inviteUrlRaw)
      ? inviteUrlRaw.slice(0, 300)
      : null;

  await saveOrder({
    ...order,
    whatsappGroupStatus,
    whatsappGroupInviteUrl: safeInviteUrl,
    updatedAt: new Date().toISOString(),
  });

  revalidatePath(`/${locale}/crm/single-pass`);
  revalidatePath('/crm/single-pass');
  revalidatePath(`/${locale}/crm`);
  revalidatePath('/crm');
  redirect(
    singlePassReturnHref(
      formData,
      locale,
      inviteUrlRaw && !safeInviteUrl ? 'gruppo-whatsapp-link-scartato' : 'gruppo-whatsapp-salvato',
    ),
  );
}
