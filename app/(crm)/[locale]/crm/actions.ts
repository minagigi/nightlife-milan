'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import {
  runAbandonedRecoveryCycle,
  setCheckoutMarkedUnrecoverable,
  setRecoveryFlowPaused,
} from '@/lib/crmAbandonedRecovery';
import { requireCrmActionSession } from '@/lib/crmAuthVault';
import { safeCrmBackHref } from '@/lib/crmListParams';
import { isPrPartnerId, parsePrEurToCents, parsePrPct, type PrPartnerChoice } from '@/lib/crmPrCommissions';
import { patchPrOrderCommission, setPrVenuePartner } from '@/lib/crmPrCommissionsStore';
import { recordExternalSale } from '@/lib/crmExternalSalesStore';
import type { CrmPermissionStatus } from '@/lib/crmModel';
import { setCrmEmailMarketingStatus } from '@/lib/crmStore';
import {
  deleteCartDraftById,
  deleteOrderById,
  getOrderById,
  saveOrder,
} from '@/lib/single-pass/store';
import { reconcileEcommerceWithGateway } from '@/lib/single-pass/stripe';
import type { SinglePassVenueId, WhatsappMiniGroupStatus } from '@/lib/single-pass/types';

const PERMISSION_STATUSES = new Set<CrmPermissionStatus>(['opted_in', 'not_opted_in', 'opted_out']);

function revalidateAllCrmViews(locale: string): void {
  const cleanLoc = locale && /^[a-z-]{2,8}$/i.test(locale) ? locale : 'it';
  revalidatePath(`/${cleanLoc}/crm`);
  revalidatePath('/crm');
  revalidatePath(`/${cleanLoc}/crm/single-pass`);
  revalidatePath('/crm/single-pass');
}

/** Percorso della lista CRM per la lingua del modulo (accetta anche pt-br, zh-cn). */
function crmListPath(locale: string): string {
  const clean = /^[a-z]{2}(?:-[a-z]{2})?$/i.test(locale) ? locale.toLowerCase() : 'it';
  return clean === 'en' ? '/crm' : `/${clean}/crm`;
}

/** Indirizzo di ritorno: la lista con i filtri del campo `back` (se valido) più il parametro di esito. */
function crmReturnHref(formData: FormData, locale: string, key: string, value: string): string {
  const crmPath = crmListPath(locale);
  const back = safeCrmBackHref(String(formData.get('back') || ''), crmPath) || crmPath;
  const [path, qs = ''] = back.split('?');
  const params = new URLSearchParams(qs);
  for (const transient of ['esito', 'sync', 'flowrun', 'upload']) params.delete(transient);
  params.set(key, value);
  return `${path}?${params.toString()}`;
}

export async function updateCrmEmailPermission(formData: FormData): Promise<void> {
  await requireCrmActionSession();
  const contactId = String(formData.get('contactId') || '').trim();
  const status = String(formData.get('status') || '') as CrmPermissionStatus;
  if (!/^(?:[a-f0-9]{64}|eventbrite-[A-Za-z0-9_-]+)$/.test(contactId)) return;
  if (!PERMISSION_STATUSES.has(status)) return;
  await setCrmEmailMarketingStatus(contactId, status);
  // Solo le pagine del CRM: prima si svuotava la cache di tutto il sito pubblico.
  revalidatePath('/(crm)/[locale]/crm', 'layout');
  // Riscontro solo se il modulo dichiara la lingua: i moduli che non la mandano restano sulla pagina com'è oggi.
  const locale = String(formData.get('locale') || '').trim();
  if (locale) {
    const crmPath = crmListPath(locale);
    const params = new URLSearchParams();
    const back = safeCrmBackHref(String(formData.get('back') || ''), crmPath);
    if (back) params.set('back', back);
    params.set('esito', 'permesso-email-aggiornato');
    redirect(`${crmPath}/contact/${contactId}?${params.toString()}`);
  }
}

export async function reconcileCrmEcommerceAction(formData: FormData): Promise<void> {
  await requireCrmActionSession();
  const locale = String(formData.get('locale') || 'it').trim();
  const vista = String(formData.get('vista') || 'ecommerce').trim();
  const crmPath = locale === 'en' ? '/crm' : `/${locale}/crm`;

  const res = await reconcileEcommerceWithGateway(100);
  revalidateAllCrmViews(locale);

  const params = new URLSearchParams();
  if (vista && vista !== 'ecommerce') params.set('vista', vista);
  if (res.ok) {
    params.set(
      'sync',
      `ok:${res.scanned}:${res.markedPaid}:${res.markedFailed}:${res.markedCancelled}:${res.skippedErrors}`,
    );
  } else {
    const kind = res.errorKind || 'gateway';
    const cleanErr = (res.error || 'errore').replace(/:/g, ' ').slice(0, 90);
    params.set('sync', `err:${kind}:${cleanErr}`);
  }
  if (safeCrmBackHref(String(formData.get('back') || ''), crmListPath(locale))) {
    redirect(crmReturnHref(formData, locale, 'sync', params.get('sync') || ''));
  }
  redirect(`${crmPath}?${params.toString()}`);
}

export async function deleteCrmOrderAction(formData: FormData): Promise<void> {
  await requireCrmActionSession();
  const orderId = String(formData.get('orderId') || '').trim();
  const locale = String(formData.get('locale') || 'it').trim();
  const confirmPaid = String(formData.get('confirmPaid') || '').trim();
  if (!orderId) return;

  const existing = await getOrderById(orderId);
  // Pagato o rimborsato (ha `paidAt`): si elimina solo scrivendo ELIMINA.
  if (existing && (existing.status === 'paid' || Boolean(existing.paidAt)) && confirmPaid !== 'ELIMINA') {
    redirect(crmReturnHref(formData, locale, 'esito', 'elimina-serve-conferma'));
  }

  // Ordine non letto (assente o archivio non raggiungibile): non si elimina alla cieca.
  if (!existing && confirmPaid !== 'ELIMINA') {
    redirect(crmReturnHref(formData, locale, 'esito', 'elimina-non-trovato'));
  }

  await deleteOrderById(orderId);
  revalidateAllCrmViews(locale);
  redirect(crmReturnHref(formData, locale, 'esito', 'ordine-eliminato'));
}

export async function deleteCrmCartDraftAction(formData: FormData): Promise<void> {
  await requireCrmActionSession();
  const cartSessionId = String(formData.get('cartSessionId') || '').trim();
  const locale = String(formData.get('locale') || 'it').trim();
  if (!cartSessionId) return;

  // La bozza si elimina solo dal secondo clic (il modulo di conferma manda confirmDraft=1).
  if (String(formData.get('confirmDraft') || '') !== '1') {
    redirect(crmReturnHref(formData, locale, 'esito', 'elimina-serve-conferma'));
  }

  const existed = await deleteCartDraftById(cartSessionId);
  revalidateAllCrmViews(locale);
  redirect(crmReturnHref(formData, locale, 'esito', existed ? 'bozza-eliminata' : 'elimina-non-trovato'));
}

export async function updateCrmOrderWhatsappGroupAction(formData: FormData): Promise<void> {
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

  revalidateAllCrmViews(locale);
  redirect(
    crmReturnHref(
      formData,
      locale,
      'esito',
      inviteUrlRaw && !safeInviteUrl ? 'gruppo-whatsapp-link-scartato' : 'gruppo-whatsapp-salvato',
    ),
  );
}

export async function runAbandonedRecoveryNowAction(formData: FormData): Promise<void> {
  await requireCrmActionSession();
  const locale = String(formData.get('locale') || 'it').trim();
  const vista = String(formData.get('vista') || 'abandoned').trim();
  const crmPath = locale === 'en' ? '/crm' : `/${locale}/crm`;

  const res = await runAbandonedRecoveryCycle({
    dryRun: false,
    trigger: 'crm_manual',
    maxSendPerRun: 10,
  });
  revalidateAllCrmViews(locale);

  const params = new URLSearchParams();
  if (vista && vista !== 'ecommerce') params.set('vista', vista);
  const s = res.summary;
  params.set(
    'flowrun',
    res.locked
      ? 'locked'
      : res.aborted
        ? `annullato:${res.aborted}:${res.failedReads || 0}`
        : `ok:${s.evaluatedRecoverable}:${s.dueCount}:${s.emailsSent + s.emailsDryRun}:${s.whatsappQueued}:${s.newlyRecovered}:${s.skippedCooldownOrWindow}`,
  );
  if (safeCrmBackHref(String(formData.get('back') || ''), crmListPath(locale))) {
    redirect(crmReturnHref(formData, locale, 'flowrun', params.get('flowrun') || ''));
  }
  redirect(`${crmPath}?${params.toString()}`);
}

export async function toggleRecoveryFlowPauseAction(formData: FormData): Promise<void> {
  await requireCrmActionSession();
  const targetKey = String(formData.get('targetKey') || '').trim();
  const paused = String(formData.get('paused') || '') === '1';
  const locale = String(formData.get('locale') || 'it').trim();
  if (!/^(ord|cart):[A-Za-z0-9_-]{6,80}$/.test(targetKey)) return;
  let saved = true;
  try {
    await setRecoveryFlowPaused(targetKey, paused);
  } catch (error) {
    console.error(`[crm] pausa recupero non salvata per ${targetKey}`, error);
    saved = false;
  }
  revalidateAllCrmViews(locale);
  redirect(
    crmReturnHref(
      formData,
      locale,
      'esito',
      !saved ? 'recupero-non-salvato' : paused ? 'recupero-in-pausa' : 'recupero-ripreso',
    ),
  );
}

export async function markCheckoutUnrecoverableAction(formData: FormData): Promise<void> {
  await requireCrmActionSession();
  const targetKey = String(formData.get('targetKey') || '').trim();
  const mark = String(formData.get('mark') || '') === '1';
  const locale = String(formData.get('locale') || 'it').trim();
  if (!/^(ord|cart):[A-Za-z0-9_-]{6,80}$/.test(targetKey)) return;
  let saved = true;
  try {
    await setCheckoutMarkedUnrecoverable(targetKey, mark);
  } catch (error) {
    console.error(`[crm] stato non recuperabile non salvato per ${targetKey}`, error);
    saved = false;
  }
  revalidateAllCrmViews(locale);
  redirect(
    crmReturnHref(
      formData,
      locale,
      'esito',
      !saved ? 'recupero-non-salvato' : mark ? 'non-recuperabile-segnato' : 'non-recuperabile-tolto',
    ),
  );
}

// ---------- Commissioni PR (16 dic 2026): dato riservato, solo CRM ----------

function prReturn(formData: FormData, esito: string): never {
  const locale = String(formData.get('locale') || 'it').trim();
  revalidateAllCrmViews(locale);
  redirect(`${crmReturnHref(formData, locale, 'esito', esito)}#commissioni-pr`);
}

function prOrderId(formData: FormData): string {
  const id = String(formData.get('orderId') || '').trim();
  return /^[A-Za-z0-9_-]{4,80}$/.test(id) ? id : '';
}

/** Segna la commissione PR di un ordine come incassata o da incassare. */
export async function togglePrCommissionCollectedAction(formData: FormData): Promise<void> {
  await requireCrmActionSession();
  const orderId = prOrderId(formData);
  if (!orderId) prReturn(formData, 'commissione-non-valida');
  const collected = String(formData.get('collected') || '') === '1';
  await patchPrOrderCommission(orderId, { collected });
  prReturn(formData, collected ? 'commissione-incassata' : 'commissione-da-incassare');
}

/** Referente, percentuale, base e nota della commissione di un ordine. Campo vuoto = valore automatico. */
export async function updatePrOrderCommissionAction(formData: FormData): Promise<void> {
  await requireCrmActionSession();
  const orderId = prOrderId(formData);
  if (!orderId) prReturn(formData, 'commissione-non-valida');
  const partnerRaw = String(formData.get('partnerId') || '').trim();
  const partnerId: PrPartnerChoice | null =
    partnerRaw === 'none' ? 'none' : isPrPartnerId(partnerRaw) ? partnerRaw : null;
  const rateRaw = String(formData.get('ratePct') || '').trim();
  const baseRaw = String(formData.get('base') || '').trim();
  const ratePct = rateRaw ? parsePrPct(rateRaw) : null;
  const baseCents = baseRaw ? parsePrEurToCents(baseRaw) : null;
  const spendRaw = String(formData.get('spend') || '').trim();
  const receivedRaw = String(formData.get('received') || '').trim();
  const receivedOn = String(formData.get('receivedOn') || '').trim();
  const actualSpendCents = spendRaw ? parsePrEurToCents(spendRaw) : null;
  const receivedCents = receivedRaw ? parsePrEurToCents(receivedRaw) : null;
  if (
    (rateRaw && ratePct === null) ||
    (baseRaw && baseCents === null) ||
    (spendRaw && actualSpendCents === null) ||
    (receivedRaw && receivedCents === null) ||
    (receivedOn && !/^\d{4}-\d{2}-\d{2}$/.test(receivedOn))
  ) {
    prReturn(formData, 'commissione-non-valida');
  }
  await patchPrOrderCommission(orderId, {
    partnerId,
    ratePct,
    baseCents,
    actualSpendCents,
    spendNote: String(formData.get('spendNote') || ''),
    receivedCents,
    collectedAt: receivedOn ? `${receivedOn}T12:00:00.000Z` : undefined,
    note: String(formData.get('note') || ''),
  });
  prReturn(formData, 'commissione-salvata');
}

/** Referente di un locale per tutti i suoi ordini ("auto" torna alla regola fissa). */
export async function setPrVenuePartnerAction(formData: FormData): Promise<void> {
  await requireCrmActionSession();
  const venueKey = String(formData.get('venueKey') || '').trim();
  if (!/^[a-z0-9-]{2,80}$/.test(venueKey)) prReturn(formData, 'commissione-non-valida');
  const raw = String(formData.get('partnerId') || '').trim();
  const choice: PrPartnerChoice | null = raw === 'none' ? 'none' : isPrPartnerId(raw) ? raw : null;
  await setPrVenuePartner(venueKey, choice);
  prReturn(formData, 'commissione-locale-salvata');
}

/** Vendita fuori dal sito (bonifico, Xceed o pagato al locale) registrata a mano: entra in ordini, scheda cliente e commissioni. */
export async function recordExternalSaleAction(formData: FormData): Promise<void> {
  await requireCrmActionSession();
  const rawChannel = String(formData.get('channel') || '');
  const channel = rawChannel === 'xceed' ? 'xceed' : rawChannel === 'locale' || rawChannel === 'locale_prima' ? 'locale' : 'bonifico';
  const venuePaidWhen = rawChannel === 'locale_prima' ? ('prima' as const) : ('serata' as const);
  const baseCents = parsePrEurToCents(String(formData.get('amount') || ''));
  const feeRaw = String(formData.get('fee') || '').trim();
  const feeCents = feeRaw ? parsePrEurToCents(feeRaw) : 0;
  if (baseCents === null || feeCents === null) prReturn(formData, 'vendita-esterna-non-valida');
  const res = await recordExternalSale({
    channel,
    fullName: String(formData.get('fullName') || ''),
    whatsapp: String(formData.get('whatsapp') || ''),
    email: String(formData.get('email') || ''),
    venueId: String(formData.get('venueId') || '') as SinglePassVenueId,
    eventDate: String(formData.get('eventDate') || ''),
    title: String(formData.get('title') || ''),
    guests: Number.parseInt(String(formData.get('guests') || ''), 10),
    baseCents: baseCents as number,
    feeCents: feeCents as number,
    paidOn: String(formData.get('paidOn') || ''),
    note: String(formData.get('note') || ''),
    venuePaidWhen,
  });
  if (!res.ok) prReturn(formData, 'vendita-esterna-non-valida');
  prReturn(formData, res.ok && res.duplicate ? 'vendita-esterna-gia-presente' : 'vendita-esterna-salvata');
}
