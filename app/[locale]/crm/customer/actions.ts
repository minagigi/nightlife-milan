'use server';

import crypto from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireCrmActionSession } from '@/lib/crmAuthVault';
import { updateCustomerProfile } from '@/lib/crmCustomer360';
import { documentMetaPath, readDocumentMeta } from '@/lib/crmDocuments';
import { isCustomerId } from '@/lib/crmIdentity';
import {
  confirmReservationDoneOrder,
  createManualCustomer,
  recordBankTransferPayment,
  rejectReservationAndRefundOrder,
  sendCustomerCommunication,
  setOrderWorkMode,
  updateCustomerPipeline,
  updateOrderFulfillment,
  updateOrderOperational,
} from '@/lib/crmOperations';
import { deleteCrmBlob, getOrderById, saveOrder } from '@/lib/single-pass/store';
import { reconcileEcommerceWithGateway, syncPaymentWebhookEvents } from '@/lib/single-pass/stripe';
import { syncAllStripeSales } from '@/lib/single-pass/stripeExternalSync';

function field(form: FormData, key: string): string {
  return String(form.get(key) ?? '').trim();
}

function crmBase(locale: string): string {
  const clean = /^[a-z]{2}$/.test(locale) ? locale : 'it';
  return clean === 'en' ? '/crm' : `/${clean}/crm`;
}

function customerPath(form: FormData): { id: string; path: string } {
  const id = field(form, 'customerId');
  if (!isCustomerId(id)) throw new Error('Cliente non valido');
  return { id, path: `${crmBase(field(form, 'locale'))}/customer/${id}` };
}

function done(path: string, notice: string): never {
  revalidatePath(path);
  redirect(`${path}?esito=${encodeURIComponent(notice)}`);
}

const SAFE_CODAS = new Set(['tutti', 'da_acquistare', 'da_inviare', 'completati', 'pipeline']);
const SAFE_VISTAS = new Set(['ecommerce', 'paid', 'failed', 'abandoned', 'unrecoverable']);
const SAFE_SUBS = new Set([
  'all',
  'paid',
  'refunded',
  'failed',
  'abandoned_all',
  'abandoned_checkout',
  'abandoned_cart',
  'unrecoverable_all',
  'unrec_checkout',
  'unrec_cart',
]);

function finishOrderAction(form: FormData, customerId: string, orderId: string, notice: string): never {
  const base = crmBase(field(form, 'locale'));
  const custPath = `${base}/customer/${customerId}`;
  revalidatePath(base);
  revalidatePath(custPath);

  const originView = field(form, 'originView');
  if (originView === 'board') {
    const rawCoda = field(form, 'coda');
    const coda = SAFE_CODAS.has(rawCoda) ? rawCoda : 'da_acquistare';
    const sp = new URLSearchParams();
    if (coda !== 'tutti') sp.set('coda', coda);
    sp.set('esito', notice);
    redirect(`${base}?${sp.toString()}`);
  }
  if (originView === 'paid_table') {
    const rawVista = field(form, 'vista');
    const rawSub = field(form, 'sub');
    const vista = SAFE_VISTAS.has(rawVista) ? rawVista : 'ecommerce';
    const sub = SAFE_SUBS.has(rawSub) ? rawSub : 'all';
    const sp = new URLSearchParams();
    if (vista !== 'ecommerce') sp.set('vista', vista);
    if (sub !== 'all') sp.set('sub', sub);
    sp.set('esito', notice);
    redirect(`${base}?${sp.toString()}`);
  }
  redirect(`${custPath}?esito=${encodeURIComponent(notice)}${orderId ? `#ordine-${encodeURIComponent(orderId)}` : ''}`);
}

export async function setOrderWorkModeAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id } = customerPath(form);
  const orderId = field(form, 'orderId');
  const rawMode = field(form, 'workMode');
  const workMode = rawMode === 'acquisto_completo' ? 'acquisto_completo' : 'solo_prenotazione';
  await setOrderWorkMode(id, orderId, workMode);
  const label =
    workMode === 'solo_prenotazione'
      ? 'Ordine impostato come sola prenotazione al locale'
      : 'Ordine impostato come acquisto completo (biglietti, cena o tavolo)';
  finishOrderAction(form, id, orderId, label);
}

export async function confirmReservationDoneAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id } = customerPath(form);
  const orderId = field(form, 'orderId');
  const notes = field(form, 'operatorNotes');
  const res = await confirmReservationDoneOrder(id, orderId, notes ? { operatorNotes: notes } : undefined);
  const notice = res.ok
    ? `Prenotazione confermata per l'ordine ${orderId}. Nessuna notifica è stata inviata al cliente.`
    : `Conferma non riuscita: ${res.error || 'errore'}`;
  finishOrderAction(form, id, orderId, notice);
}

/** Bonifico ricevuto (acconto o saldo): l'ordine passa a pagato e i solleciti si fermano. */
export async function recordBankTransferAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id } = customerPath(form);
  const orderId = field(form, 'orderId');
  const kind = field(form, 'kind') === 'acconto' ? 'acconto' : 'saldo';
  const rawAmount = field(form, 'amount').replace(/[€\s]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
  const amountCents = Math.round(Number(rawAmount) * 100);
  const res = await recordBankTransferPayment({
    customerId: id,
    orderId,
    kind,
    amountCents,
    receivedAt: field(form, 'receivedAt') ? `${field(form, 'receivedAt')}T12:00:00.000Z` : null,
    note: field(form, 'note') || null,
  });
  const notice = res.ok
    ? `Bonifico (${kind}) registrato sull'ordine ${orderId}: ordine pagato, solleciti fermati.`
    : `Bonifico non registrato: ${res.error}`;
  finishOrderAction(form, id, orderId, notice);
}

export async function rejectReservationAndRefundAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id } = customerPath(form);
  const orderId = field(form, 'orderId');
  const res = await rejectReservationAndRefundOrder({
    customerId: id,
    orderId,
    customerEmailOverride: field(form, 'customerEmail') || undefined,
    reasonNote: field(form, 'reasonNote') || undefined,
    confirmAlreadyRefunded: form.get('confirmAlreadyRefunded') === 'on',
  });
  let notice: string;
  if (!res.ok) {
    notice = `Rifiuto/rimborso non completato per ${orderId}: ${res.error || 'errore'}`;
  } else if (res.emailSent) {
    notice = `Ordine ${orderId}: rimborso integrale registrato e email di rifiuto location inviata a ${res.effectiveEmail || 'cliente'}.`;
  } else {
    notice = `Ordine ${orderId}: rimborso su gateway eseguito, ma l'invio dell'email non è riuscito (${res.error || 'errore trasporto'}). Usa il pulsante 'Reinvia email rifiuto' per completare l'avviso al cliente.`;
  }
  finishOrderAction(form, id, orderId, notice);
}

export async function saveCustomerProfileAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id, path } = customerPath(form);
  await updateCustomerProfile(id, (p) => {
    p.fullName = field(form, 'fullName').slice(0, 120) || p.fullName;
    const email = field(form, 'email').toLowerCase();
    const phone = field(form, 'phone');
    if (email) p.emails = [email, ...p.emails.filter((e) => e !== email)];
    if (phone) p.phones = [phone, ...p.phones];
    p.country = field(form, 'country').toUpperCase().slice(0, 2) || p.country;
    p.language = field(form, 'language').slice(0, 20) || p.language;
  });
  done(path, 'Anagrafica salvata');
}

export async function savePinnedNotesAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id, path } = customerPath(form);
  await updateCustomerProfile(id, (p) => {
    p.pinnedNotes = field(form, 'pinnedNotes').slice(0, 4000);
  });
  done(path, 'Note personali salvate');
}

export async function addCustomerNoteAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id, path } = customerPath(form);
  const text = field(form, 'note');
  if (text) {
    await updateCustomerProfile(id, (p) => {
      p.notes.unshift({ id: `note_${crypto.randomBytes(6).toString('hex')}`, at: new Date().toISOString(), text: text.slice(0, 2000) });
    });
  }
  done(path, 'Nota aggiunta al diario');
}

export async function deleteCustomerNoteAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id, path } = customerPath(form);
  const noteId = field(form, 'noteId');
  await updateCustomerProfile(id, (p) => {
    p.notes = p.notes.filter((n) => n.id !== noteId);
  });
  done(path, 'Nota eliminata');
}

export async function savePipelineAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id, path } = customerPath(form);
  await updateCustomerPipeline(id, {
    leadStage: field(form, 'leadStage'),
    followUpAt: field(form, 'followUpAt'),
    followUpReason: field(form, 'followUpReason'),
    tags: field(form, 'tags'),
  });
  done(path, 'Lavorazione del lead aggiornata');
}

export async function saveFulfillmentAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id, path } = customerPath(form);
  await updateOrderFulfillment(id, field(form, 'orderId'), {
    status: field(form, 'status'),
    supplier: field(form, 'supplier'),
    externalReference: field(form, 'externalReference'),
    supplierCost: field(form, 'supplierCost'),
    purchasedAt: field(form, 'purchasedAt'),
    operatorNotes: field(form, 'operatorNotes'),
  });
  done(path, 'Gestione biglietto salvata');
}

/** Cambio rapido di stato dalla coda in /crm. */
export async function quickFulfillmentAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id } = customerPath(form);
  await updateOrderFulfillment(id, field(form, 'orderId'), { status: field(form, 'status') });
  const base = crmBase(field(form, 'locale'));
  revalidatePath(base);
  redirect(`${base}?coda=${encodeURIComponent(field(form, 'coda') || 'da_acquistare')}`);
}

export async function saveOperationalAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { path } = customerPath(form);
  await updateOrderOperational(field(form, 'orderId'), {
    eventDate: field(form, 'eventDate'),
    eventName: field(form, 'eventName'),
    venueName: field(form, 'venueName'),
    listOrTableName: field(form, 'listOrTableName'),
    arrivalTime: field(form, 'arrivalTime'),
    guestCount: field(form, 'guestCount'),
    notes: field(form, 'notes'),
  });
  done(path, 'Dettagli operativi salvati');
}

export async function sendCommunicationAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id, path } = customerPath(form);
  const channel = field(form, 'channel') === 'whatsapp' ? 'whatsapp' : 'email';
  const res = await sendCustomerCommunication({
    customerId: id,
    orderId: field(form, 'orderId') || undefined,
    channel,
    template: field(form, 'template'),
    subject: field(form, 'subject'),
    body: String(form.get('body') ?? ''),
    docIds: form.getAll('docIds').map(String),
    markSent: form.get('markSent') === 'on',
  });
  const label =
    res.outcome === 'sent' ? 'Email inviata'
      : res.outcome === 'queued' ? 'WhatsApp in coda: parte dal Concierge entro un minuto'
        : res.outcome === 'dry_run' ? `Email non inviata (modalità prova): ${res.error || 'trasporto non configurato'}`
          : `Invio non riuscito: ${res.error || 'errore'}`;
  done(path, label);
}

export async function deleteDocumentAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { path } = customerPath(form);
  const meta = await readDocumentMeta(field(form, 'docId'));
  if (meta) {
    await deleteCrmBlob(meta.blobPathname);
    await deleteCrmBlob(documentMetaPath(meta.id));
    const order = await getOrderById(meta.orderId);
    if (order) {
      await saveOrder({ ...order, documents: (order.documents || []).filter((d) => d.id !== meta.id), updatedAt: new Date().toISOString() });
    }
  }
  done(path, 'Documento eliminato: i link inviati non funzionano più');
}

export async function createCustomerAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const base = crmBase(field(form, 'locale'));
  const id = await createManualCustomer({
    fullName: field(form, 'fullName'),
    email: field(form, 'email'),
    phone: field(form, 'phone'),
    request: field(form, 'request'),
    leadStage: field(form, 'leadStage'),
  });
  if (!id) redirect(`${base}?coda=pipeline&esito=${encodeURIComponent('Servono nome e almeno email o WhatsApp')}`);
  revalidatePath(base);
  redirect(`${base}/customer/${id}?esito=${encodeURIComponent('Nuovo lead creato')}`);
}

/** "Sincronizza ora tutte le vendite e i link Stripe": import silenzioso, nessun avviso parte. */
export async function syncAllStripeSalesAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const base = crmBase(field(form, 'locale'));
  await syncPaymentWebhookEvents().catch(() => null);
  const external = await syncAllStripeSales({ silentBackfill: true, maxPages: 5 });
  const site = await reconcileEcommerceWithGateway(100);
  const purgedNote =
    external.purgedPreNov1Count > 0 ? `, ${external.purgedPreNov1Count} acquisti pre-1-novembre rimossi` : '';
  const notice = external.ok
    ? `Stripe sincronizzato: ${external.sessionsScanned} sessioni e ${external.linksScanned} link letti, ${external.created} nuove vendite, ${external.updated} aggiornate, ${site.markedPaid} pagamenti del sito confermati${purgedNote}${external.nextCursor ? '. Le vendite più vecchie di queste 500 sessioni arrivano con l\'import storico completo' : ''}.`
    : `Sincronizzazione Stripe non riuscita: ${external.error || 'errore'}`;
  revalidatePath(base);
  redirect(`${base}?coda=tutti&esito=${encodeURIComponent(notice)}`);
}
