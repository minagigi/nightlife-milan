'use server';

import crypto from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireCrmActionSession } from '@/lib/crmAuthVault';
import {
  loadNoMergeTokens,
  STAFF_PROFILE_EDIT,
  separateSharedContact,
  undoSeparateSharedContact,
  updateCustomerProfile,
} from '@/lib/crmCustomer360';
import { documentMetaPath, readDocumentMeta } from '@/lib/crmDocuments';
import { isCustomerId } from '@/lib/crmIdentity';
import { safeCrmBackHref } from '@/lib/crmListParams';
import {
  confirmReservationDoneOrder,
  createManualCustomer,
  loadCustomer360,
  recordBankTransferPayment,
  rejectReservationAndRefundOrder,
  sendCustomerCommunication,
  setCustomerContactBlock,
  setOrderArrival,
  setOrderVenuePayoutStatus,
  addOrderVenuePartialPayment,
  removeOrderVenuePartialPayment,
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

/** Percorso della lista CRM per la lingua del modulo (accetta anche pt-br, zh-cn). */
function crmBase(locale: string): string {
  const clean = /^[a-z]{2}(?:-[a-z]{2})?$/i.test(locale) ? locale.toLowerCase() : 'it';
  return clean === 'en' ? '/crm' : `/${clean}/crm`;
}

function customerPath(form: FormData): { id: string; path: string } {
  const id = field(form, 'customerId');
  if (!isCustomerId(id)) throw new Error('Cliente non valido');
  return { id, path: `${crmBase(field(form, 'locale'))}/customer/${id}` };
}

/** Parametri da conservare dopo un salvataggio: ritorno alla lista (`back`) e lingua dei messaggi. */
function keptQuery(form: FormData): URLSearchParams {
  const sp = new URLSearchParams();
  const back = safeCrmBackHref(field(form, 'back'), crmBase(field(form, 'locale')));
  if (back) sp.set('back', back);
  const lingua = field(form, 'lingua');
  if (/^[a-z]{2}$/.test(lingua)) sp.set('lingua', lingua);
  return sp;
}

function done(form: FormData, path: string, notice: string, hash = ''): never {
  revalidatePath(path);
  const sp = keptQuery(form);
  sp.set('esito', notice);
  redirect(`${path}?${sp.toString()}${hash ? `#${encodeURIComponent(hash)}` : ''}`);
}

const SAFE_CODAS = new Set(['tutti', 'da_acquistare', 'da_inviare', 'completati', 'pipeline']);
const SAFE_VISTAS = new Set(['ecommerce', 'paid', 'fees', 'failed', 'abandoned']);
const SAFE_SUBS = new Set([
  'all',
  'paid',
  'venue_to_pay',
  'venue_paid',
  'venue_exempt',
  'fee_reservations',
  'fee_orders',
  'payout_paid',
  'payout_pending',
  'refunded',
  'failed',
  'abandoned_all',
  'abandoned_checkout',
  'abandoned_cart',
]);

function finishOrderAction(form: FormData, customerId: string, orderId: string, notice: string, listEsitoCode?: string): never {
  const base = crmBase(field(form, 'locale'));
  const custPath = `${base}/customer/${customerId}`;
  revalidatePath(base);
  revalidatePath(`${base}/single-pass`);
  revalidatePath(custPath);

  const originView = field(form, 'originView');
  if (originView === 'board') {
    const rawCoda = field(form, 'coda');
    const coda = SAFE_CODAS.has(rawCoda) ? rawCoda : 'da_acquistare';
    const sp = new URLSearchParams();
    if (coda !== 'tutti') sp.set('coda', coda);
    else sp.set('vista', 'ecommerce');
    sp.set('esito', notice);
    redirect(`${base}?${sp.toString()}`);
  }
  if (originView === 'paid_table') {
    const safeBack = safeCrmBackHref(field(form, 'back'), base);
    if (safeBack) {
      const targetUrl = new URL(safeBack, 'https://crm.local');
      if (targetUrl.pathname === base) {
        if (!targetUrl.searchParams.get('vista') && !targetUrl.searchParams.get('coda')) {
          targetUrl.searchParams.set('vista', 'ecommerce');
        }
        targetUrl.searchParams.set('esito', listEsitoCode || notice);
        redirect(`${targetUrl.pathname}?${targetUrl.searchParams.toString()}`);
      }
    }
    const rawVista = field(form, 'vista');
    const rawSub = field(form, 'sub');
    const vista = SAFE_VISTAS.has(rawVista) ? rawVista : 'ecommerce';
    const sub = SAFE_SUBS.has(rawSub) ? rawSub : 'all';
    const sp = new URLSearchParams();
    sp.set('vista', vista);
    if (sub !== 'all') sp.set('sub', sub);
    sp.set('esito', listEsitoCode || notice);
    redirect(`${base}?${sp.toString()}`);
  }
  const kept = keptQuery(form);
  kept.set('esito', notice);
  redirect(`${custPath}?${kept.toString()}${orderId ? `#ordine-${encodeURIComponent(orderId)}` : ''}`);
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
  const sentAuto = Boolean(res.order?.fulfillment?.autoDispatchAt);
  const notice = res.ok
    ? sentAuto
      ? `Prenotazione confermata per l'ordine ${orderId}: conferma inviata al cliente via email e WhatsApp.`
      : `Prenotazione confermata internamente per l'ordine ${orderId}. Per inviare email e WhatsApp con tutti i dettagli e l'indirizzo, carica un documento oppure segna il lead «Confermato ed evaso».`
    : `Conferma non riuscita: ${res.error || 'errore'}`;
  finishOrderAction(form, id, orderId, notice);
}

export type BankTransferFormState = {
  /** Il server chiede una conferma esplicita prima di registrare (avviso, non errore). */
  needsConfirm: 'supera_totale' | 'saldo_diverso_dal_residuo' | 'data_futura';
  message: string;
  /** Valori inseriti, da rimettere nel modulo insieme alla casella di conferma. */
  values: { kind: 'acconto' | 'saldo'; amount: string; receivedAt: string; note: string };
} | null;

async function recordBankTransferFromForm(form: FormData): Promise<BankTransferFormState> {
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
    nonce: field(form, 'nonce') || null,
    confirm: form.get('confirm') === 'on',
  });
  if (!res.ok && res.needsConfirm) {
    return {
      needsConfirm: res.needsConfirm,
      message: res.error,
      values: { kind, amount: field(form, 'amount'), receivedAt: field(form, 'receivedAt'), note: field(form, 'note') },
    };
  }
  const notice = res.ok
    ? res.duplicate
      ? `Bonifico già registrato sull'ordine ${orderId}: il secondo invio dello stesso modulo è stato ignorato.`
      : `Bonifico (${kind}) registrato sull'ordine ${orderId}: ordine pagato, solleciti fermati.`
    : `Bonifico non registrato: ${res.error}`;
  finishOrderAction(form, id, orderId, notice);
}

/** Bonifico ricevuto (acconto o saldo): l'ordine passa a pagato e i solleciti si fermano. */
export async function recordBankTransferAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const pending = await recordBankTransferFromForm(form);
  if (pending) {
    const { id } = customerPath(form);
    finishOrderAction(form, id, field(form, 'orderId'), `Bonifico non registrato: ${pending.message}`);
  }
}

/**
 * Stessa registrazione per il modulo della scheda (useActionState): quando il server chiede conferma
 * l'avviso torna al modulo, che mostra la casella «Confermo comunque» senza perdere i valori inseriti.
 */
export async function recordBankTransferFormAction(
  _prev: BankTransferFormState,
  form: FormData,
): Promise<BankTransferFormState> {
  await requireCrmActionSession();
  return recordBankTransferFromForm(form);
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
    const name = field(form, 'fullName').slice(0, 120);
    // Conta solo se lo staff l'ha cambiato: a pagina aperta il bot può averlo già aggiornato.
    if (name && name !== field(form, 'fullNameShown').slice(0, 120)) {
      p.fullName = name;
      p.fullNameBy = 'staff';
    }
    const email = field(form, 'email').toLowerCase();
    const phone = field(form, 'phone');
    if (email) p.emails = [email, ...p.emails.filter((e) => e !== email)];
    if (phone) p.phones = [phone, ...p.phones];
    p.country = field(form, 'country').toUpperCase().slice(0, 2) || p.country;
    p.language = field(form, 'language').slice(0, 20) || p.language;
    // Storico della scheda: l'anagrafica non conserva le versioni, resta almeno la data della modifica.
    p.activity.unshift({ at: new Date().toISOString(), kind: 'anagrafica', text: STAFF_PROFILE_EDIT });
  });
  done(form, path, 'Anagrafica salvata');
}

export async function savePinnedNotesAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id, path } = customerPath(form);
  await updateCustomerProfile(id, (p) => {
    p.pinnedNotes = field(form, 'pinnedNotes').slice(0, 4000);
  });
  done(form, path, 'Note personali salvate');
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
  done(form, path, 'Nota aggiunta al diario');
}

export async function deleteCustomerNoteAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id, path } = customerPath(form);
  const noteId = field(form, 'noteId');
  if (field(form, 'confirmDelete') !== '1') done(form, path, 'Niente è stato eliminato: serve la conferma.');
  await updateCustomerProfile(id, (p) => {
    const removed = p.notes.find((n) => n.id === noteId);
    p.notes = p.notes.filter((n) => n.id !== noteId);
    if (removed) {
      p.activity.unshift({ at: new Date().toISOString(), kind: 'nota_eliminata', text: 'Nota eliminata dallo staff' });
    }
  });
  done(form, path, 'Nota eliminata');
}

export async function savePipelineAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const base = crmBase(field(form, 'locale'));
  const { id, path } = customerPath(form);
  const res = await updateCustomerPipeline(id, {
    leadStage: field(form, 'leadStage'),
    followUpAt: field(form, 'followUpAt'),
    followUpReason: field(form, 'followUpReason'),
    tags: field(form, 'tags'),
  });
  revalidatePath(base);
  revalidatePath(`${base}/single-pass`);
  let notice = 'Lavorazione del lead aggiornata';
  if (res.dispatchedOrderIds.length > 0 && res.dispatchErrors.length === 0) {
    notice = `Confermato ed evaso: conferma prenotazione inviata al cliente (email + WhatsApp) per ${res.dispatchedOrderIds.join(', ')}.`;
  } else if (res.dispatchedOrderIds.length > 0 && res.dispatchErrors.length > 0) {
    notice = `Conferma inviata per ${res.dispatchedOrderIds.join(', ')}; attenzione su ${res.dispatchErrors.map((e) => `${e.orderId} (${e.error})`).join('; ')}.`;
  } else if (res.dispatchErrors.length > 0) {
    notice = `Invio conferma non completato: ${res.dispatchErrors.map((e) => `${e.orderId}: ${e.error}`).join('; ')}.`;
  }
  done(form, path, notice);
}

export async function saveFulfillmentAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const base = crmBase(field(form, 'locale'));
  const { id, path } = customerPath(form);
  const orderId = field(form, 'orderId');
  const prevOrder = await getOrderById(orderId);
  const wasAlreadyDispatched = Boolean(prevOrder?.fulfillment?.autoDispatchAt);
  const hasVenueStatus = form.has('venuePayoutStatus');
  const hasVenuePaidAt = form.has('venuePaidAt');
  const hasVenueNote = form.has('venuePayoutNote');
  const saved = await updateOrderFulfillment(id, orderId, {
    status: field(form, 'status'),
    supplier: field(form, 'supplier'),
    externalReference: field(form, 'externalReference'),
    supplierCost: field(form, 'supplierCost'),
    purchasedAt: field(form, 'purchasedAt'),
    operatorNotes: field(form, 'operatorNotes'),
    ...(hasVenueStatus ? { venuePayoutStatus: field(form, 'venuePayoutStatus') } : {}),
    ...(hasVenuePaidAt ? { venuePaidAt: field(form, 'venuePaidAt') } : {}),
    ...(hasVenueNote ? { venuePayoutNote: field(form, 'venuePayoutNote') } : {}),
  });
  revalidatePath(base);
  revalidatePath(`${base}/single-pass`);
  const notice =
    !wasAlreadyDispatched && saved?.fulfillment?.autoDispatchAt
      ? `Gestione biglietto salvata: conferma prenotazione inviata al cliente (email + WhatsApp) per ${orderId}.`
      : saved?.fulfillment?.autoDispatchError && !saved?.fulfillment?.autoDispatchAt
        ? `Gestione biglietto salvata. ${saved.fulfillment.autoDispatchError}`
        : 'Gestione biglietto e pagamento locale salvati';
  done(form, path, notice);
}

/** Segna in 1 clic se l'ordine è già stato pagato al locale o è ancora da pagare al locale. */
export async function toggleOrderVenuePayoutAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id } = customerPath(form);
  const orderId = field(form, 'orderId');
  const nextStatus = field(form, 'venuePayoutStatus') === 'paid'
    ? 'paid'
    : field(form, 'venuePayoutStatus') === 'not_applicable'
      ? 'not_applicable'
      : 'to_pay';
  const saved = await setOrderVenuePayoutStatus(id, orderId, {
    venuePayoutStatus: nextStatus,
    ...(form.has('supplierCost') ? { supplierCost: field(form, 'supplierCost') } : {}),
    ...(form.has('venuePaidAt') ? { venuePaidAt: field(form, 'venuePaidAt') } : {}),
    ...(form.has('venuePayoutNote') ? { venuePayoutNote: field(form, 'venuePayoutNote') } : {}),
  });
  if (!saved) {
    finishOrderAction(form, id, orderId, `Stato pagamento locale non aggiornato per l'ordine ${orderId}.`, 'locale-errore');
  }
  const notice =
    nextStatus === 'paid'
      ? saved?.fulfillment?.status === 'inviato_cliente'
        ? `Ordine ${orderId} pagato al locale: biglietto acquistato e conferma inviata al cliente.`
        : saved?.fulfillment?.status === 'acquistato_da_inviare'
          ? `Ordine ${orderId} pagato al locale: biglietto acquistato.${saved.fulfillment.autoDispatchError ? ` ${saved.fulfillment.autoDispatchError}` : ''}`
          : `Ordine ${orderId} segnato come già pagato al locale.`
      : nextStatus === 'not_applicable'
        ? `Ordine ${orderId} segnato senza pagamento dovuto al locale.`
        : `Ordine ${orderId} riportato tra quelli ancora da pagare al locale.`;
  const code = nextStatus === 'paid' ? 'locale-pagato' : 'locale-da-pagare';
  finishOrderAction(form, id, orderId, notice, code);
}

/** Pagamento parziale al locale: importo, data e nota. */
export async function addVenuePartialPaymentAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id } = customerPath(form);
  const orderId = field(form, 'orderId');
  const res = await addOrderVenuePartialPayment(id, orderId, {
    amount: field(form, 'amount'),
    paidAt: field(form, 'paidAt'),
    note: field(form, 'note'),
  });
  if (!res.ok) finishOrderAction(form, id, orderId, res.reason);
  finishOrderAction(form, id, orderId, `Ordine ${orderId}: pagamento parziale al locale registrato.`);
}

/** Toglie un pagamento parziale al locale. */
export async function removeVenuePartialPaymentAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id } = customerPath(form);
  const orderId = field(form, 'orderId');
  const saved = await removeOrderVenuePartialPayment(id, orderId, field(form, 'paymentId'));
  finishOrderAction(
    form,
    id,
    orderId,
    saved ? `Ordine ${orderId}: pagamento parziale tolto.` : `Ordine ${orderId}: pagamento parziale non trovato.`,
  );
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
    ...(form.has('venueAddress') ? { venueAddress: field(form, 'venueAddress') } : {}),
    listOrTableName: field(form, 'listOrTableName'),
    arrivalTime: field(form, 'arrivalTime'),
    guestCount: field(form, 'guestCount'),
    notes: field(form, 'notes'),
  });
  done(form, path, 'Dettagli operativi salvati');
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
    confirmBlocked: form.get('confirmBlocked') === 'on',
  });
  const label =
    res.needsConfirmBlocked ? 'Non inviato: il contatto è segnato «mai contattare». Se è un messaggio di servizio spunta «Invio comunque, è un messaggio di servizio» e riprova.'
    : res.outcome === 'sent' ? 'Email inviata'
      : res.outcome === 'queued' ? 'WhatsApp in coda: parte dal Concierge entro un minuto'
        : res.outcome === 'dry_run' ? `Email non inviata (modalità prova): ${res.error || 'trasporto non configurato'}`
          : `Invio non riuscito: ${res.error || 'errore'}`;
  done(form, path, label);
}

export async function deleteDocumentAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id, path } = customerPath(form);
  if (field(form, 'confirmDelete') !== '1') done(form, path, 'Niente è stato eliminato: serve la conferma.');
  const meta = await readDocumentMeta(field(form, 'docId'));
  if (meta) {
    await deleteCrmBlob(meta.blobPathname);
    await deleteCrmBlob(documentMetaPath(meta.id));
    const order = await getOrderById(meta.orderId);
    if (order) {
      await saveOrder({ ...order, documents: (order.documents || []).filter((d) => d.id !== meta.id), updatedAt: new Date().toISOString() });
    }
    await updateCustomerProfile(id, (p) => {
      p.activity.unshift({
        at: new Date().toISOString(),
        kind: 'documento_eliminato',
        text: `Documento ${meta.filename} eliminato dall'ordine ${meta.orderId}`.slice(0, 300),
        orderId: meta.orderId,
      });
    });
  }
  done(form, path, 'Documento eliminato: i link inviati non funzionano più');
}

/** Riquadro «Contatti consentiti»: scrive nel registro dei blocchi per tutti i recapiti della persona. */
export async function saveContactBlockAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id, path } = customerPath(form);
  let notice = 'Contatti consentiti aggiornati';
  try {
    const res = await setCustomerContactBlock(id, {
      noEmail: form.get('noEmail') === 'on',
      noWhatsapp: form.get('noWhatsapp') === 'on',
      doNotContact: form.get('doNotContact') === 'on',
      note: field(form, 'note'),
    });
    if (!res.ok) notice = `Contatti consentiti non salvati: ${res.error || 'errore'}`;
  } catch (error) {
    console.error(`[crm] contatti consentiti non salvati per ${id}`, error);
    notice = 'Contatti consentiti non salvati: registro dei blocchi non raggiungibile, riprova tra poco';
  }
  done(form, path, notice, 'contatti-consentiti');
}

/** Riquadro «Recapiti in comune»: «Non è la stessa persona» separa le schede su quel recapito, «Annulla» le riunisce. */
export async function separateSharedContactAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id, path } = customerPath(form);
  const token = field(form, 'token');
  const undo = field(form, 'mode') === 'undo';
  const { customer } = await loadCustomer360(id);
  const value = token.slice(2);
  const belongs =
    customer &&
    ((token.startsWith('e:') && customer.emails.includes(value)) ||
      (token.startsWith('p:') && customer.phones.includes(value)));
  if (!belongs) done(form, path, 'Recapito non trovato su questa scheda: nessuna modifica.', 'recapiti-in-comune');
  if (undo && !(await loadNoMergeTokens()).has(token)) {
    done(form, path, 'Questo recapito non risulta separato: nessuna modifica.', 'recapiti-in-comune');
  }
  const ok = undo ? await undoSeparateSharedContact(token) : await separateSharedContact(token);
  if (!ok) done(form, path, 'Recapito non valido: nessuna modifica.', 'recapiti-in-comune');
  // Il diario si scrive solo su un profilo che esiste già: crearne uno ora aprirebbe una scheda vuota.
  if (customer?.profile?.id) {
    await updateCustomerProfile(customer.profile.id, (p) => {
      p.activity.unshift({
        at: new Date().toISOString(),
        kind: 'identita',
        text: undo
          ? `Recapito ${value} di nuovo in comune: le schede collegate tornano unite`
          : `Recapito ${value} segnato «non è la stessa persona»: le schede non si uniscono più su questo recapito`,
      });
    });
  }
  const base = crmBase(field(form, 'locale'));
  revalidatePath(base);
  // Dopo la separazione l'ID della scheda può cambiare: si torna alla scheda che ha ancora gli altri recapiti.
  const after = await loadCustomer360(id);
  let target = path;
  if (!after.customer && customer) {
    const other = after.workspace.customers.find(
      (c) =>
        customer.emails.some((e) => `e:${e}` !== token && c.emails.includes(e)) ||
        customer.phones.some((ph) => `p:${ph}` !== token && c.phones.includes(ph)),
    );
    target = other ? `${base}/customer/${other.id}` : path;
  }
  done(
    form,
    target,
    undo
      ? 'Separazione annullata: le schede che condividono questo recapito tornano unite.'
      : 'Fatto: le schede non si uniscono più su questo recapito. Gli acquisti legati solo a quel recapito possono comparire in una scheda a parte.',
    'recapiti-in-comune',
  );
}

/** Arrivo all'evento: «Arrivato», «Non presentato» oppure nessun segno. */
export async function setOrderArrivalAction(form: FormData): Promise<void> {
  await requireCrmActionSession();
  const { id } = customerPath(form);
  const orderId = field(form, 'orderId');
  const raw = field(form, 'arrival');
  const status = raw === 'arrived' || raw === 'no_show' ? raw : null;
  const saved = await setOrderArrival(orderId, status, 'staff CRM');
  // Il segno tolto non resta sull'ordine: lo ricorda solo lo storico della scheda.
  if (saved && status === null) {
    await updateCustomerProfile(id, (p) => {
      p.activity.unshift({ at: new Date().toISOString(), kind: 'arrivo', text: `Ordine ${orderId}: segno di arrivo tolto`, orderId });
    });
  }
  const notice = !saved
    ? `Arrivo non salvato: ordine ${orderId} non trovato`
    : status === 'arrived'
      ? `Ordine ${orderId}: cliente segnato come arrivato.`
      : status === 'no_show'
        ? `Ordine ${orderId}: cliente segnato come non presentato.`
        : `Ordine ${orderId}: segno di arrivo tolto.`;
  finishOrderAction(form, id, orderId, notice);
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
