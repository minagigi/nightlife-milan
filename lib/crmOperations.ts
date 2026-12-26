// Operazioni del CRM 360 usate da Server Action e rotte API: carico dati, stato biglietto, campi
// operativi, documenti, invii al cliente e sincronizzazione dei lead del Concierge WhatsApp.
import crypto from 'node:crypto';
import { mapWithConcurrency } from '@/lib/blobPrivateRead';
import {
  addContactBlock,
  consentEmail,
  consentPhoneDigits,
  loadContactBlocks,
  readContactBlockLevel,
  readContactBlockSources,
  removeContactBlock,
  strongerBlockLevel,
  type ContactBlockEffectiveLevel,
  type ContactBlockLevel,
  type ContactBlockSource,
  type ContactBlockSourceEntry,
} from '@/lib/crmConsent';
import {
  buildCustomer360List,
  ensureCustomerIndexSwept,
  findCustomer360,
  createIdentityResolver,
  groupCustomerIdentities,
  insertMissingCustomerIndexEntries,
  isLeadStage,
  LEAD_STAGE_RANK,
  listCustomerIndex,
  loadNoMergeTokens,
  profileIndexEntry,
  readCustomerProfile,
  readMergedCustomerProfile,
  resolveCustomerIdForIdentity,
  updateCustomerProfile,
  upsertIndexEntries,
  STAFF_PROFILE_EDIT,
  type CrmActivity,
  type CrmCommunication,
  type CrmCustomerProfile,
  type Customer360,
  type CrmCustomerIndexEntry,
  type LeadStage,
} from '@/lib/crmCustomer360';
import {
  MAX_EMAIL_ATTACHMENT_BYTES,
  readDocumentMeta,
  signedDocumentUrl,
} from '@/lib/crmDocuments';
import {
  effectiveFulfillmentStatus,
  isReservationOnlyOrder,
  onOrderPaid,
  orderEventDate,
  orderHeadline,
  resolveOrderVenuePayout,
} from '@/lib/crmFulfillment';
import { sendGa4OfflinePurchase, sendMetaPurchase } from '@/lib/metaCapi';
import {
  AUTO_DISPATCH_SKIP_LABELS,
  PIPELINE_CONFIRMED_ELIGIBLE_STATUSES,
  decideAutoDispatch,
  type AutoDispatchSkipReason,
  type DecideAutoDispatchOptions,
} from '@/lib/crmAutoDispatch';
import {
  customerIdForOrder,
  customerIdForIdentity,
  isCustomerId,
  nameKey,
  normalizeCustomerEmail,
} from '@/lib/crmIdentity';
import {
  isTemplateKind,
  renderTemplate,
  resolveTemplateDocuments,
  templateLangForLocale,
  type CrmTemplateKind,
  type CrmTemplateLang,
} from '@/lib/crmMessageTemplates';
import { resolveOrderVenueAddress, resolveOrderVenueDisplayName } from '@/lib/crmVenueAddress';
import { resolveCustomerRecoveryLocale } from '@/lib/crmRecoveryLocale';
import {
  enqueueWhatsappOutboxItem,
  isBlockedWhatsappRecipient,
  normalizeWhatsappDigits,
} from '@/lib/crmWhatsappOutbox';
import { isBlockedEmailRecipient, sendAttendeeEmail } from '@/lib/emailTransport';
import { readCrmDatabase } from '@/lib/crmStore';
import { newestBotMemory, readBotMemoryNote } from '@/lib/crmBotMemoryNote';
import { keepOtherNights, readChatBooking } from '@/lib/crmChatBooking';
import { parseEventDateToIso, todayInRome } from '@/lib/eventDateParse';
import { formatMinorCurrency } from '@/lib/single-pass/currency';
import {
  createCrmBlobJsonIfAbsent,
  deleteCrmBlob,
  getOrderById,
  listAllCartDrafts,
  listAllOrdersDetailed,
  readCrmBlobBinary,
  readCrmBlobJson,
  writeCrmBlobJson,
  readIndexedOrderSummariesOnly,
  saveOrder,
} from '@/lib/single-pass/store';
import { refundOrderOnStripe, resolveStripeCredentials } from '@/lib/single-pass/stripe';
import type {
  AbandonedCartRecord,
  CrmOrderDocumentMeta,
  OrderFulfillmentStatus,
  OrderFulfillmentSupplier,
  OrderFulfillmentWorkMode,
  SinglePassOrder,
  VenuePayoutStatus,
} from '@/lib/single-pass/types';

export const CUSTOMER_EMAIL_FROM = 'Nightlife Milan <confirm@nightlifemilan.com>';
export const CUSTOMER_EMAIL_REPLY_TO = 'concierge@nightlifemilan.com';

const FULFILLMENT_STATUSES = new Set<OrderFulfillmentStatus>([
  'da_acquistare',
  'acquistato_da_inviare',
  'inviato_cliente',
  'prenotazione_confermata',
  'rifiutata_location',
  'non_richiesto',
  'annullato',
  'completato_storico',
]);
const SUPPLIERS = new Set<OrderFulfillmentSupplier>(['xceed', 'portale_locale', 'referente_locale', 'lista_diretta', 'altro']);
const VENUE_PAYOUT_STATUSES = new Set<VenuePayoutStatus>(['to_pay', 'paid', 'not_applicable']);

export type CrmWorkspace = {
  orders: SinglePassOrder[];
  /** Ordini presenti ma non letti dall'archivio. */
  unreadOrders?: number;
  carts: AbandonedCartRecord[];
  customers: Customer360[];
  profiles: CrmCustomerIndexEntry[];
  noMergeTokens?: ReadonlySet<string>;
};

export async function loadCrmWorkspace(): Promise<CrmWorkspace> {
  const [{ orders, unread }, carts, profiles, noMergeTokens] = await Promise.all([
    listAllOrdersDetailed(1000),
    listAllCartDrafts(500),
    listCustomerIndex(),
    loadNoMergeTokens(),
  ]);
  return {
    orders,
    unreadOrders: unread.length,
    carts,
    profiles,
    noMergeTokens,
    customers: buildCustomer360List(orders, carts, profiles, new Date(), noMergeTokens),
  };
}

export async function loadCustomer360(id: string): Promise<{ workspace: CrmWorkspace; customer: Customer360 | null }> {
  let workspace = await loadCrmWorkspace();
  const found = findCustomer360(workspace.customers, id);
  if (found) return { workspace, customer: found };

  // Fallback O(1) per profili esistenti su Blob ma assenti da customers-index.json (cold-start multi-istanza)
  if (isCustomerId(id)) {
    const directProfile = await readCustomerProfile(id);
    if (directProfile) {
      const entry = profileIndexEntry(directProfile);
      await insertMissingCustomerIndexEntries([entry]).catch(() => {});
      const healedProfiles = [entry, ...workspace.profiles.filter((p) => p.id !== entry.id)];
      const healedCustomers = buildCustomer360List(
        workspace.orders,
        workspace.carts,
        healedProfiles,
        new Date(),
        workspace.noMergeTokens,
      );
      workspace = { ...workspace, profiles: healedProfiles, customers: healedCustomers };
      const healedFound = findCustomer360(healedCustomers, id);
      if (healedFound) return { workspace, customer: healedFound };
    }

    // Fallback per aliasId uniti a un altro profilo fuori indice: attende o esegue lo sweep throttled
    const latestProfiles = await ensureCustomerIndexSwept();
    const prevIds = new Set(workspace.profiles.map((p) => p.id));
    const indexChanged =
      latestProfiles.length !== prevIds.size || latestProfiles.some((p) => !prevIds.has(p.id));
    if (indexChanged) {
      const sweptCustomers = buildCustomer360List(
        workspace.orders,
        workspace.carts,
        latestProfiles,
        new Date(),
        workspace.noMergeTokens,
      );
      workspace = { ...workspace, profiles: latestProfiles, customers: sweptCustomers };
      const sweptFound = findCustomer360(sweptCustomers, id);
      if (sweptFound) return { workspace, customer: sweptFound };
    }
  }

  // Fallback per contatti storici Eventbrite senza ordini o profilo lead ancora salvato
  const db = await readCrmDatabase({ allowCachedFallbackOn5xx: true });
  const match = Object.values(db.contacts).find(
    (c) => c.id === id || customerIdForIdentity(c.email, c.phone, c.id) === id,
  );
  if (!match) return { workspace, customer: null };
  const resolvedId = customerIdForIdentity(match.email, match.phone, match.id);
  const em = normalizeCustomerEmail(match.email);
  const ph = normalizeWhatsappDigits(match.phone);
  const allowEmailMerge = Boolean(em && !workspace.noMergeTokens?.has(`e:${em}`));
  const allowPhoneMerge = Boolean(ph && !workspace.noMergeTokens?.has(`p:${ph}`));
  // Il contatto Eventbrite può essere la stessa persona di un cliente con ordini salvato col telefono:
  // prima si apriva una scheda vuota ("0 acquisti") anche se gli acquisti c'erano.
  const sameperson = workspace.customers.find(
    (c) => (allowEmailMerge && c.emails.includes(em)) || (allowPhoneMerge && c.phones.includes(ph)),
  );
  if (sameperson) return { workspace, customer: sameperson };
  return {
    workspace,
    customer: {
      id: resolvedId,
      aliasIds: [resolvedId, match.id],
      fullName: match.name || 'Contatto Eventbrite',
      emails: em ? [em] : [],
      phones: ph ? [ph] : [],
      country: '',
      language: match.stats.locales[0] || '',
      profile: null,
      orders: [],
      carts: [],
      paidOrders: [],
      totalSpentCents: 0,
      lastContactAt: match.lastSeenAt || match.firstSeenAt || null,
      // Nessun profilo né ordine: è un partecipante di eventi passati, non un lead "in contatto".
      leadStage: match.stats.checkIns > 0 || match.stats.events > 0 ? 'evento_concluso' : 'nuovo_lead',
      nextEventDate: null,
    },
  };
}

async function logActivity(customerId: string, kind: string, text: string, orderId?: string | null): Promise<void> {
  await updateCustomerProfile(customerId, (p) => {
    p.activity.unshift({ at: new Date().toISOString(), kind, text: text.slice(0, 300), orderId: orderId || null });
  });
}

function parseEurToCents(raw: string): number | null {
  const clean = raw.replace(/[€\s]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
  if (!clean) return null;
  const n = Number(clean);
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) : null;
}

export async function updateOrderFulfillment(
  groupCustomerId: string,
  orderId: string,
  input: {
    status: string;
    supplier?: string;
    externalReference?: string;
    supplierCost?: string;
    purchasedAt?: string;
    operatorNotes?: string;
    venuePayoutStatus?: string;
    venuePaidAt?: string;
    venuePayoutNote?: string;
  },
): Promise<SinglePassOrder | null> {
  const order = await getOrderById(orderId);
  if (!order || !FULFILLMENT_STATUSES.has(input.status as OrderFulfillmentStatus)) return null;
  const status = input.status as OrderFulfillmentStatus;
  const nowIso = new Date().toISOString();
  const prev = order.fulfillment;
  const purchasedAt =
    parseEventDateToIso(input.purchasedAt) ||
    prev?.purchasedAt ||
    (status === 'acquistato_da_inviare' || status === 'inviato_cliente' ? nowIso : null);
  const autoPaidFromTicketPurchase =
    !prev?.venuePayoutStatus && (status === 'acquistato_da_inviare' || status === 'inviato_cliente');
  const nextVenueStatus: VenuePayoutStatus | undefined = VENUE_PAYOUT_STATUSES.has(input.venuePayoutStatus as VenuePayoutStatus)
    ? (input.venuePayoutStatus as VenuePayoutStatus)
    : autoPaidFromTicketPurchase
      ? 'paid'
      : prev?.venuePayoutStatus;
  const nextVenuePaidAt =
    nextVenueStatus === 'paid'
      ? parseEventDateToIso(input.venuePaidAt) || prev?.venuePaidAt || nowIso
      : nextVenueStatus === 'to_pay' || nextVenueStatus === 'not_applicable'
        ? null
        : prev?.venuePaidAt ?? null;
  const nextVenueNote =
    input.venuePayoutNote !== undefined
      ? input.venuePayoutNote.trim().slice(0, 200)
      : prev?.venuePayoutNote;
  const saved = await saveOrder({
    ...order,
    fulfillment: {
      ...(prev || {}),
      status,
      ...(SUPPLIERS.has(input.supplier as OrderFulfillmentSupplier) ? { supplier: input.supplier as OrderFulfillmentSupplier } : prev?.supplier ? { supplier: prev.supplier } : {}),
      externalReference: (input.externalReference ?? prev?.externalReference ?? '').slice(0, 200),
      supplierCostCents: input.supplierCost !== undefined ? parseEurToCents(input.supplierCost) : prev?.supplierCostCents ?? null,
      ...(nextVenueStatus ? { venuePayoutStatus: nextVenueStatus } : {}),
      venuePaidAt: nextVenuePaidAt,
      ...(nextVenueNote !== undefined ? { venuePayoutNote: nextVenueNote } : {}),
      purchasedAt,
      confirmedDoneAt: status === 'prenotazione_confermata' ? prev?.confirmedDoneAt || nowIso : prev?.confirmedDoneAt || null,
      sentToCustomerAt: status === 'inviato_cliente' ? prev?.sentToCustomerAt || nowIso : prev?.sentToCustomerAt || null,
      operatorNotes: (input.operatorNotes ?? prev?.operatorNotes ?? '').slice(0, 2000),
      updatedAt: nowIso,
    },
    updatedAt: nowIso,
  });
  if (prev?.status !== status) {
    await logActivity(groupCustomerId, 'stato', `Ordine ${orderId}: stato biglietto "${status.replace(/_/g, ' ')}"`, orderId);
  }
  // Biglietto segnato acquistato (o prenotazione confermata): la conferma al cliente parte da sé
  // anche risalvando lo stesso stato dopo aver caricato i documenti, e porta l'ordine a «confermato ed evaso».
  if (status === 'acquistato_da_inviare' || status === 'prenotazione_confermata') {
    await autoDispatchOrderConfirmation(groupCustomerId, orderId);
    return (await getOrderById(orderId)) || saved;
  }
  return saved;
}

/**
 * Pagato al locale = biglietto acquistato. Regola di Luigi, 17 dic 2026: «se io ho schiacciato pagato
 * al locale, il biglietto deve essere confermato come acquistato». Un ordine ancora «da acquistare»
 * il cui pagamento al locale risulta saldato passa a «acquistato, da inviare» tramite
 * `updateOrderFulfillment`, così parte la conferma automatica (email + WhatsApp, confermato ed evaso)
 * dell'11 dic. Gli altri stati (già inviato, prenotazione confermata, non richiesto, annullato…)
 * non si toccano.
 */
export async function promoteToPurchasedAfterVenuePaid(
  groupCustomerId: string,
  orderId: string,
): Promise<SinglePassOrder | null> {
  const order = await getOrderById(orderId);
  if (!order || order.status !== 'paid') return null;
  if (resolveOrderVenuePayout(order).status !== 'paid') return null;
  const current = order.fulfillment?.status || effectiveFulfillmentStatus(order) || 'da_acquistare';
  if (current !== 'da_acquistare') return null;
  const updated = await updateOrderFulfillment(groupCustomerId, orderId, { status: 'acquistato_da_inviare' });
  if (!updated) return null;
  // Rilettura: la conferma automatica può aver scritto invio o motivo del fermo dopo il salvataggio.
  return (await getOrderById(orderId)) || updated;
}

/**
 * Aggiorna lo stato del pagamento verso il locale (1-clic o modulo dedicato). Se il locale risulta
 * pagato e il biglietto era ancora da acquistare, lo segna acquistato (vedi
 * `promoteToPurchasedAfterVenuePaid`).
 */
export async function setOrderVenuePayoutStatus(
  groupCustomerId: string,
  orderId: string,
  input: {
    venuePayoutStatus: string;
    supplierCost?: string;
    venuePaidAt?: string;
    venuePayoutNote?: string;
  },
): Promise<SinglePassOrder | null> {
  if (!VENUE_PAYOUT_STATUSES.has(input.venuePayoutStatus as VenuePayoutStatus)) return null;
  const order = await getOrderById(orderId);
  if (!order || order.status !== 'paid') return null;
  const currentFulfillmentStatus = effectiveFulfillmentStatus(order);
  if (currentFulfillmentStatus === 'rifiutata_location' || currentFulfillmentStatus === 'annullato') {
    return null;
  }

  const nextStatus = input.venuePayoutStatus as VenuePayoutStatus;
  const nowIso = new Date().toISOString();
  const prev = order.fulfillment;
  const fallbackStatus = currentFulfillmentStatus || 'da_acquistare';
  const venuePaidAt =
    nextStatus === 'paid'
      ? parseEventDateToIso(input.venuePaidAt) || prev?.venuePaidAt || nowIso
      : null;
  const supplierCostCents =
    input.supplierCost !== undefined ? parseEurToCents(input.supplierCost) : prev?.supplierCostCents ?? null;
  const venuePayoutNote =
    input.venuePayoutNote !== undefined
      ? input.venuePayoutNote.trim().slice(0, 200)
      : prev?.venuePayoutNote || '';

  const saved = await saveOrder({
    ...order,
    fulfillment: {
      ...(prev || { status: fallbackStatus, updatedAt: nowIso }),
      status: prev?.status || fallbackStatus,
      supplierCostCents,
      venuePayoutStatus: nextStatus,
      venuePaidAt,
      venuePayoutNote,
      updatedAt: nowIso,
    },
    updatedAt: nowIso,
  });

  if (prev?.venuePayoutStatus !== nextStatus) {
    const res = resolveOrderVenuePayout(saved);
    const eurText = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(res.amountCents / 100);
    const effectiveCustomerId = isCustomerId(groupCustomerId) ? groupCustomerId : customerIdForOrder(order);
    const label =
      nextStatus === 'paid'
        ? `Ordine ${orderId}: segnato pagato al locale (${eurText})`
        : nextStatus === 'not_applicable'
          ? `Ordine ${orderId}: nessun pagamento dovuto al locale`
          : `Ordine ${orderId}: riportato da pagare al locale (${eurText})`;
    await logActivity(effectiveCustomerId, 'pagamento_locale', label, orderId);
  }
  if (nextStatus === 'paid') {
    const promoted = await promoteToPurchasedAfterVenuePaid(groupCustomerId, orderId);
    if (promoted) return promoted;
  }
  return saved;
}

/** Registra un pagamento parziale (acconto) fatto dall'operatore al locale. 16 dic 2026. */
export async function addOrderVenuePartialPayment(
  groupCustomerId: string,
  orderId: string,
  input: { amount: string; paidAt?: string; note?: string },
): Promise<{ ok: true; order: SinglePassOrder } | { ok: false; reason: string }> {
  const amountCents = parseEurToCents(input.amount);
  if (amountCents === null || amountCents <= 0) return { ok: false, reason: 'Importo non valido.' };
  const order = await getOrderById(orderId);
  if (!order || order.status !== 'paid') return { ok: false, reason: `Ordine ${orderId} non pagato o non trovato.` };
  const before = resolveOrderVenuePayout(order);
  if (before.status === 'not_applicable') return { ok: false, reason: `Ordine ${orderId}: nessuna quota dovuta al locale.` };
  if (amountCents > before.remainingCents) {
    const fmt = (c: number) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(c / 100);
    return { ok: false, reason: `Importo ${fmt(amountCents)} oltre il rimanente ${fmt(before.remainingCents)}.` };
  }
  const nowIso = new Date().toISOString();
  const prev = order.fulfillment;
  const fallbackStatus = effectiveFulfillmentStatus(order) || 'da_acquistare';
  const payment = {
    id: crypto.randomUUID(),
    amountCents,
    paidAt: parseEventDateToIso(input.paidAt) || nowIso,
    note: (input.note || '').trim().slice(0, 200),
    createdAt: nowIso,
  };
  const saved = await saveOrder({
    ...order,
    fulfillment: {
      ...(prev || { status: fallbackStatus, updatedAt: nowIso }),
      status: prev?.status || fallbackStatus,
      venuePartialPayments: [...(prev?.venuePartialPayments || []), payment],
      updatedAt: nowIso,
    },
    updatedAt: nowIso,
  });
  const after = resolveOrderVenuePayout(saved);
  const fmt = (c: number) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(c / 100);
  const effectiveCustomerId = isCustomerId(groupCustomerId) ? groupCustomerId : customerIdForOrder(order);
  await logActivity(
    effectiveCustomerId,
    'pagamento_locale',
    `Ordine ${orderId}: pagamento parziale al locale ${fmt(amountCents)} (pagato ${fmt(after.paidSoFarCents)}, rimanente ${fmt(after.remainingCents)})`,
    orderId,
  );
  if (after.status === 'paid') {
    const promoted = await promoteToPurchasedAfterVenuePaid(groupCustomerId, orderId);
    if (promoted) return { ok: true, order: promoted };
  }
  return { ok: true, order: saved };
}

/** Toglie un pagamento parziale registrato per errore. */
export async function removeOrderVenuePartialPayment(
  groupCustomerId: string,
  orderId: string,
  paymentId: string,
): Promise<SinglePassOrder | null> {
  const order = await getOrderById(orderId);
  const list = order?.fulfillment?.venuePartialPayments || [];
  const target = list.find((p) => p.id === paymentId);
  if (!order || !order.fulfillment || !target) return null;
  const nowIso = new Date().toISOString();
  const saved = await saveOrder({
    ...order,
    fulfillment: { ...order.fulfillment, venuePartialPayments: list.filter((p) => p.id !== paymentId), updatedAt: nowIso },
    updatedAt: nowIso,
  });
  const fmt = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(target.amountCents / 100);
  const effectiveCustomerId = isCustomerId(groupCustomerId) ? groupCustomerId : customerIdForOrder(order);
  await logActivity(effectiveCustomerId, 'pagamento_locale', `Ordine ${orderId}: tolto pagamento parziale al locale ${fmt}`, orderId);
  return saved;
}

export async function setOrderWorkMode(
  groupCustomerId: string,
  orderId: string,
  workMode: OrderFulfillmentWorkMode,
): Promise<SinglePassOrder | null> {
  const order = await getOrderById(orderId);
  if (!order) return null;
  const nowIso = new Date().toISOString();
  const prev = order.fulfillment;
  const fallbackStatus = effectiveFulfillmentStatus(order) || 'da_acquistare';
  const saved = await saveOrder({
    ...order,
    fulfillment: {
      ...(prev || { status: fallbackStatus, updatedAt: nowIso }),
      status: prev?.status || fallbackStatus,
      workMode,
      updatedAt: nowIso,
    },
    updatedAt: nowIso,
  });
  const effectiveCustomerId = isCustomerId(groupCustomerId) ? groupCustomerId : customerIdForOrder(order);
  await logActivity(
    effectiveCustomerId,
    'modalita',
    `Ordine ${orderId}: modalità impostata su "${workMode === 'solo_prenotazione' ? 'sola prenotazione' : 'acquisto completo'}"`,
    orderId,
  );
  return saved;
}

/**
 * Conferma l'avvenuto lavoro fatto per un ordine di sola prenotazione.
 * Dall'11 dic 2026 (regola di Luigi) il cliente riceve anche qui la conferma automatica
 * via email e WhatsApp, con i documenti dell'ordine allegati: il lavoro per cui ha pagato è fatto.
 * La vecchia regola «nessuna notifica al cliente» per le sole prenotazioni non vale più.
 */
export async function confirmReservationDoneOrder(
  groupCustomerId: string,
  orderId: string,
  opts?: { operatorNotes?: string },
): Promise<{ ok: boolean; order?: SinglePassOrder; error?: string }> {
  const order = await getOrderById(orderId);
  if (!order) return { ok: false, error: 'Ordine non trovato' };
  if (order.status !== 'paid') {
    return { ok: false, error: 'Solo un ordine pagato può essere confermato come lavoro fatto' };
  }
  const nowIso = new Date().toISOString();
  const prev = order.fulfillment;
  const saved = await saveOrder({
    ...order,
    fulfillment: {
      ...(prev || {}),
      status: 'prenotazione_confermata',
      workMode: 'solo_prenotazione',
      confirmedDoneAt: prev?.confirmedDoneAt || nowIso,
      supplierCostCents: typeof prev?.supplierCostCents === 'number' ? prev.supplierCostCents : 0,
      ...(opts?.operatorNotes !== undefined ? { operatorNotes: opts.operatorNotes.slice(0, 2000) } : {}),
      updatedAt: nowIso,
    },
    updatedAt: nowIso,
  });
  const effectiveCustomerId = isCustomerId(groupCustomerId) ? groupCustomerId : customerIdForOrder(order);
  await updateCustomerProfile(effectiveCustomerId, (p) => {
    p.leadStage = 'confermato_evaso';
    p.leadStageManual = false;
    p.leadStageUpdatedAt = nowIso;
    p.activity.unshift({
      at: nowIso,
      kind: 'prenotazione',
      text: `Prenotazione confermata al locale per ${order.id}`,
      orderId: order.id,
    });
  });
  const conferma = await autoDispatchOrderConfirmation(effectiveCustomerId, order.id);
  if (conferma.sent) {
    return { ok: true, order: (await getOrderById(order.id)) || saved };
  }
  return { ok: true, order: saved };
}

export function formatOrderAmountForCustomer(
  order: SinglePassOrder,
  opts?: { presentmentMinor?: number | null; currency?: string | null; eurCents?: number | null },
): string {
  const eurCents = typeof opts?.eurCents === 'number' && opts.eurCents > 0 ? opts.eurCents : order.totalCents;
  const eurText = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(eurCents / 100);
  const cur = (opts?.currency || order.presentmentCurrency || 'EUR').toUpperCase();
  const presMinor =
    typeof opts?.presentmentMinor === 'number' && opts.presentmentMinor > 0
      ? opts.presentmentMinor
      : order.presentmentTotalMinor;
  if (cur !== 'EUR' && typeof presMinor === 'number' && presMinor > 0) {
    return `${formatMinorCurrency(presMinor, cur, 'en')} (${eurText})`;
  }
  return eurText;
}

export type RejectReservationResult = {
  ok: boolean;
  alreadyRefunded?: boolean;
  emailSent: boolean;
  emailOutcome?: string;
  effectiveEmail?: string;
  refundedEurCents?: number;
  refundId?: string;
  needsConfirmAlreadyRefunded?: boolean;
  error?: string;
};

/**
 * Esito negativo per una prenotazione rifiutata dalla location:
 * 1) valida l'email reale del cliente prima del rimborso;
 * 2) rimborsa integralmente l'importo incassato sul gateway in modo idempotente;
 * 3) aggiorna lo stato ordine a 'cancelled' + fulfillment 'rifiutata_location' (anti-race con webhook);
 * 4) invia l'email nella lingua del cliente comunicando il rifiuto della location e il rimborso integrale.
 */
export async function rejectReservationAndRefundOrder(input: {
  customerId: string;
  orderId: string;
  customerEmailOverride?: string;
  reasonNote?: string;
  confirmAlreadyRefunded?: boolean;
}): Promise<RejectReservationResult> {
  const order = await getOrderById(input.orderId);
  if (!order) return { ok: false, emailSent: false, error: 'Ordine non trovato' };
  if (order.status !== 'paid' && !order.paidAt) {
    return {
      ok: false,
      emailSent: false,
      error: 'Questo ordine non risulta incassato: nessun pagamento da rimborsare',
    };
  }

  const effectiveCustomerId = isCustomerId(input.customerId) ? input.customerId : customerIdForOrder(order);
  const profile = await readCustomerProfile(effectiveCustomerId);

  const rawOverride = (input.customerEmailOverride || '').trim();
  if (rawOverride && isBlockedEmailRecipient(rawOverride)) {
    return {
      ok: false,
      emailSent: false,
      error: 'Indirizzo email non valido: inserisci un recapito email reale del cliente',
    };
  }

  const profileValidEmail = profile?.emails?.find((e) => !isBlockedEmailRecipient(e)) || '';
  const candidateEmail =
    (rawOverride ? normalizeCustomerEmail(rawOverride) : '') ||
    (!isBlockedEmailRecipient(order.customer.email) ? normalizeCustomerEmail(order.customer.email) : '') ||
    (profileValidEmail ? normalizeCustomerEmail(profileValidEmail) : '') ||
    (order.fulfillment?.rejectionEmailTo && !isBlockedEmailRecipient(order.fulfillment.rejectionEmailTo)
      ? normalizeCustomerEmail(order.fulfillment.rejectionEmailTo)
      : '');

  if (!candidateEmail || isBlockedEmailRecipient(candidateEmail)) {
    return {
      ok: false,
      emailSent: false,
      error: 'Manca un indirizzo email valido del cliente: inseriscilo nel campo email prima di procedere col rimborso',
    };
  }

  const alreadyMarkedRejected =
    order.status === 'cancelled' &&
    order.fulfillment?.status === 'rifiutata_location' &&
    (order.stripe?.refundedCents || 0) > 0;

  if (alreadyMarkedRejected && order.fulfillment?.rejectionEmailSentAt) {
    return {
      ok: true,
      alreadyRefunded: true,
      emailSent: true,
      emailOutcome: 'sent',
      effectiveEmail: order.fulfillment.rejectionEmailTo || candidateEmail,
      refundedEurCents: order.stripe?.refundedCents || order.totalCents,
      refundId: order.stripe?.refundId || 'already_refunded',
    };
  }

  let refundRes: Awaited<ReturnType<typeof refundOrderOnStripe>> | null = null;
  if (!alreadyMarkedRejected) {
    refundRes = await refundOrderOnStripe(order);
    if (!refundRes.ok) {
      return { ok: false, emailSent: false, error: refundRes.error };
    }
    if (refundRes.alreadyRefunded && !refundRes.wasCrmVenueRejection && !input.confirmAlreadyRefunded) {
      return {
        ok: false,
        emailSent: false,
        needsConfirmAlreadyRefunded: true,
        error:
          'Questo pagamento risultava già rimborsato manualmente fuori da questa procedura. Spunta la casella di conferma per registrare comunque il rifiuto della location e inviare l\'email al cliente.',
      };
    }
  }

  // Rilettura anti-race con eventuale webhook charge.refunded arrivato nel frattempo
  const latest = (await getOrderById(order.id)) || order;
  const nowIso = new Date().toISOString();
  const prevF = latest.fulfillment;
  const refundedEurCents = refundRes
    ? refundRes.refundedEurCents
    : latest.stripe?.refundedCents || latest.totalCents;
  const refundId = refundRes ? refundRes.refundId : latest.stripe?.refundId || 'already_refunded';

  let savedOrder = await saveOrder(
    {
      ...latest,
      status: 'cancelled',
      customer: isBlockedEmailRecipient(latest.customer.email)
        ? { ...latest.customer, email: candidateEmail }
        : latest.customer,
      stripe: {
        ...(latest.stripe || {}),
        ...(refundRes?.paymentIntentId ? { paymentIntentId: refundRes.paymentIntentId } : {}),
        ...(refundRes?.chargeId ? { chargeId: refundRes.chargeId } : {}),
        refundedCents: Math.max(latest.stripe?.refundedCents || 0, refundedEurCents),
        refundedAt: latest.stripe?.refundedAt || nowIso,
        refundId,
      },
      fulfillment: {
        ...(prevF || { updatedAt: nowIso }),
        status: 'rifiutata_location',
        workMode: 'solo_prenotazione',
        rejectedByVenueAt: prevF?.rejectedByVenueAt || nowIso,
        rejectionEmailTo: candidateEmail,
        ...(input.reasonNote?.trim() ? { rejectionReasonNote: input.reasonNote.trim().slice(0, 1000) } : {}),
        updatedAt: nowIso,
      },
      updatedAt: nowIso,
    },
    { allowLeavingPaid: true },
  );

  if (savedOrder.fulfillment?.rejectionEmailSentAt) {
    return {
      ok: true,
      alreadyRefunded: Boolean(refundRes?.alreadyRefunded || alreadyMarkedRejected),
      emailSent: true,
      emailOutcome: 'sent',
      effectiveEmail: savedOrder.fulfillment.rejectionEmailTo || candidateEmail,
      refundedEurCents,
      refundId,
    };
  }

  const customerName = profile?.fullName || savedOrder.customer.fullName || 'Cliente';
  const resolvedLocale = resolveCustomerRecoveryLocale({
    recordLocale: savedOrder.locale || savedOrder.customer.spokenLanguages?.[0] || profile?.language,
    chatLanguage: profile?.conciergeLead?.language || profile?.language || savedOrder.stripe?.metadata?.lingua,
    phoneDigits: savedOrder.customer.whatsapp || profile?.phones?.[0],
  });
  const lang = templateLangForLocale(resolvedLocale);
  const amountFormatted = formatOrderAmountForCustomer(savedOrder, {
    presentmentMinor: refundRes?.refundedPresentmentMinor,
    currency: refundRes?.currency,
    eurCents: refundedEurCents,
  });
  const values = {
    ...templateValuesForOrder(savedOrder, customerName, lang),
    importo: amountFormatted,
  };
  const rendered = renderTemplate('rifiuto_location', lang, values);
  const emailHash = crypto.createHash('sha1').update(candidateEmail).digest('hex').slice(0, 8);

  const mailRes = await sendAttendeeEmail({
    to: candidateEmail,
    subject: rendered.subject,
    text: rendered.body,
    html: emailHtml(rendered.body, []),
    from: CUSTOMER_EMAIL_FROM,
    replyTo: CUSTOMER_EMAIL_REPLY_TO,
    idempotencyKey: `crm-venue-reject-mail-${savedOrder.id}-${emailHash}`,
  });

  const sentOk = mailRes.outcome === 'sent';
  const emailErr = sentOk
    ? null
    : mailRes.error ||
      (mailRes.outcome === 'dry_run'
        ? 'Trasporto email non attivo in questo ambiente (dry_run)'
        : 'Invio email non riuscito');

  savedOrder = await saveOrder(
    {
      ...savedOrder,
      fulfillment: {
        ...(savedOrder.fulfillment || { status: 'rifiutata_location', updatedAt: nowIso }),
        status: 'rifiutata_location',
        workMode: 'solo_prenotazione',
        rejectionEmailTo: mailRes.effectiveTo || candidateEmail,
        rejectionEmailSentAt: sentOk ? nowIso : null,
        rejectionEmailError: emailErr,
        updatedAt: nowIso,
      },
      updatedAt: nowIso,
    },
    { allowLeavingPaid: true },
  );

  const commId = `com_${crypto.randomBytes(8).toString('hex')}`;
  await updateCustomerProfile(effectiveCustomerId, (p) => {
    if (!p.emails.includes(candidateEmail)) {
      p.emails = [candidateEmail, ...p.emails];
    }
    p.communications.unshift({
      id: commId,
      at: nowIso,
      channel: 'email',
      template: 'rifiuto_location',
      to: mailRes.effectiveTo || candidateEmail,
      subject: rendered.subject,
      text: rendered.body,
      orderId: savedOrder.id,
      documentIds: [],
      outcome: mailRes.outcome,
      error: emailErr,
    });
    p.activity.unshift({
      at: nowIso,
      kind: 'rifiuto_location',
      text: `Location ha rifiutato la prenotazione ${savedOrder.id}: rimborsati ${amountFormatted}${
        sentOk ? ` e avvisato ${mailRes.effectiveTo || candidateEmail}` : ` (invio email fallito: ${emailErr})`
      }`.slice(0, 300),
      orderId: savedOrder.id,
    });
  });

  return {
    ok: true,
    alreadyRefunded: Boolean(refundRes?.alreadyRefunded || alreadyMarkedRejected),
    emailSent: sentOk,
    emailOutcome: mailRes.outcome,
    effectiveEmail: mailRes.effectiveTo || candidateEmail,
    refundedEurCents,
    refundId,
    ...(emailErr ? { error: emailErr } : {}),
  };
}

export async function updateOrderOperational(
  orderId: string,
  input: {
    eventDate?: string;
    eventName?: string;
    venueName?: string;
    venueAddress?: string;
    listOrTableName?: string;
    arrivalTime?: string;
    guestCount?: string;
    notes?: string;
  },
): Promise<SinglePassOrder | null> {
  const order = await getOrderById(orderId);
  if (!order) return null;
  const nowIso = new Date().toISOString();
  const eventDate = input.eventDate ? parseEventDateToIso(input.eventDate) : null;
  const guests = Number.parseInt(input.guestCount || '', 10);
  const nextVenueAddress =
    input.venueAddress !== undefined
      ? input.venueAddress.trim().slice(0, 240)
      : (order.operational?.venueAddress || '').trim().slice(0, 240);
  return saveOrder({
    ...order,
    eventDate: eventDate || order.eventDate || null,
    operational: {
      ...order.operational,
      eventDate: eventDate || order.operational?.eventDate || null,
      eventName: (input.eventName ?? order.operational?.eventName ?? '').slice(0, 160),
      venueName: (input.venueName ?? order.operational?.venueName ?? '').slice(0, 160),
      venueAddress: nextVenueAddress,
      listOrTableName: (input.listOrTableName ?? order.operational?.listOrTableName ?? '').slice(0, 160),
      arrivalTime: (input.arrivalTime ?? order.operational?.arrivalTime ?? '').slice(0, 60),
      ...(Number.isFinite(guests) && guests > 0 ? { guestCount: guests } : order.operational?.guestCount ? { guestCount: order.operational.guestCount } : {}),
      notes: (input.notes ?? order.operational?.notes ?? '').slice(0, 2000),
      updatedAt: nowIso,
    },
    updatedAt: nowIso,
  });
}

/** Arrivo all'evento segnato dallo staff: «arrivato» o «non presentato»; `null` toglie il segno. */
export async function setOrderArrival(
  orderId: string,
  status: 'arrived' | 'no_show' | null,
  by = 'staff',
): Promise<SinglePassOrder | null> {
  const order = await getOrderById(orderId);
  if (!order) return null;
  if (status !== null && status !== 'arrived' && status !== 'no_show') return null;
  const nowIso = new Date().toISOString();
  return saveOrder({
    ...order,
    operational: {
      ...order.operational,
      arrival: status ? { status, at: nowIso, by: by.slice(0, 80) } : null,
      updatedAt: nowIso,
    },
    updatedAt: nowIso,
  });
}

const DATE_LOCALE_BY_LANG: Record<CrmTemplateLang, string> = {
  it: 'it-IT',
  en: 'en-US',
  fr: 'fr-FR',
  de: 'de-DE',
  es: 'es-ES',
  pt: 'pt-PT',
  ru: 'ru-RU',
  ar: 'ar',
  ro: 'ro-RO',
};

const PURE_CONCIERGE_FEE_ITEM_RE =
  /\b(?:servizio\s+di\s+conciergerie|concierge(?:rie)?\s*(?:&|and)\s*transa(?:ction|zione)|transaction\s+fees?)\b/i;

const INTERNAL_STAFF_MEMO_EVENT_RE =
  /\b(?:luna\s+di\s+miele|sollecit\w*|da\s+confermare|da\s+richiamare|acconto\s+da|nota\s+interna)\b/i;

const PER_PERSON_SUFFIX_RE = /\s*[-–·]\s*(?:per\s+person|a\s+persona|each)\s*$/i;

const VERBOSE_REF_PREFIX_RE =
  /^(?:your\s+)?(?:reservation|booking|confirmation|reference|ticket)\s+(?:number|code|id|ref\.?)\s*(?:is|:)\s*/i;

const NON_GUEST_NAME_TOKEN_RE =
  /\b(?:faloria|cortina|cervinia|courmayeur|campiglio|zangola|milano|garda|gala|dinner|party|table|tavolo|prive|privé|vip|person|persona|pax|fee|fees|service|servizio|concierge|conciergerie|capodanno|nye|rooftop|club|hotel|torre|branca|sempione|duomo|booking|ticket|tickets|bigliett\w*|cena|cenone|aperitivo|spending|minimum|minimo|consumo|pacchetto|package|bronze|silver|gold|platinum)\b/i;

function formatOrderPackageSummary(order: SinglePassOrder | null): string {
  if (!order || order.items.length === 0) return '';
  const substantive = order.items.filter((it) => !PURE_CONCIERGE_FEE_ITEM_RE.test(it.title || ''));
  const chosen = substantive.length > 0 ? substantive : order.items;
  return chosen.map((it) => `${it.quantity} × ${it.title}`).join(', ');
}

function resolveCleanEventTitle(order: SinglePassOrder | null): string {
  if (!order) return '';
  const opEvent = (order.operational?.eventName || '').trim();
  if (opEvent && !INTERNAL_STAFF_MEMO_EVENT_RE.test(opEvent)) {
    return opEvent;
  }
  const substantive = order.items.find((it) => !PURE_CONCIERGE_FEE_ITEM_RE.test(it.title || '')) || order.items[0];
  const rawTitle = (substantive?.title || '').trim();
  return rawTitle.replace(PER_PERSON_SUFFIX_RE, '').trim() || opEvent;
}

function isValidProperGuestNameList(candidate: string): boolean {
  const clean = candidate.trim().replace(/\s+/g, ' ');
  if (clean.length < 5 || clean.length > 100) return false;
  if (/[0-9%€$@/:;+_]/.test(clean)) return false;
  if (NON_GUEST_NAME_TOKEN_RE.test(clean)) return false;
  const people = clean
    .split(/\s*(?:,|&|\band\b|\be\b)\s*/i)
    .map((p) => p.trim())
    .filter(Boolean);
  if (people.length === 0 || people.length > 6) return false;
  return people.every((person) => {
    const words = person.split(/\s+/);
    if (words.length < 2 || words.length > 4) return false;
    return words.every((w) => /^\p{Lu}[\p{Ll}'’-]{1,24}$/u.test(w));
  });
}

function extractThirdPartyGuestNames(
  order: SinglePassOrder,
  fullName: string,
  extraProductHints: readonly string[],
): string {
  const meta = order.stripe?.metadata || {};
  const directCandidates = [meta.ospiti, meta.guests, meta.nome_lista];
  for (const c of directCandidates) {
    if (c && isValidProperGuestNameList(c)) {
      const clean = c.trim().replace(/\s+/g, ' ');
      if (clean.toLowerCase() !== fullName.trim().toLowerCase()) return clean;
    }
  }
  const textSources = [
    meta.prodotto || '',
    ...order.items.flatMap((i) => [i.title || '', i.addedFromTitle || '']),
    ...extraProductHints,
  ];
  for (const src of textSources) {
    const matches = src.matchAll(/\(([^()]{5,100})\)/g);
    for (const m of matches) {
      const inside = (m[1] || '').trim();
      if (isValidProperGuestNameList(inside) && inside.toLowerCase() !== fullName.trim().toLowerCase()) {
        return inside.replace(/\s+/g, ' ');
      }
    }
  }
  return '';
}

function resolveCleanReservationReference(
  order: SinglePassOrder | null,
  fullName: string,
  extraProductHints: readonly string[],
): string {
  if (!order) return fullName;
  const listName = (order.operational?.listOrTableName || '').trim();
  const rawExt = (order.fulfillment?.externalReference || '').trim();
  const cleanExt = rawExt
    ? VERBOSE_REF_PREFIX_RE.test(rawExt)
      ? `Ref. ${rawExt.replace(VERBOSE_REF_PREFIX_RE, '').trim()}`
      : rawExt
    : '';
  const extractedGuests = extractThirdPartyGuestNames(order, fullName, extraProductHints);

  if (listName) {
    if (cleanExt && !listName.toLowerCase().includes(cleanExt.replace(/^Ref\.\s*/i, '').toLowerCase())) {
      return `${listName} · ${cleanExt}`;
    }
    return listName;
  }
  if (extractedGuests && cleanExt) {
    return `${extractedGuests} · ${cleanExt}`;
  }
  if (cleanExt) {
    return cleanExt;
  }
  if (extractedGuests) {
    return extractedGuests;
  }
  return fullName;
}

/** Suggerimenti di descrizione prodotto salvati sul profilo Concierge WhatsApp per quell'ordine. */
export function conciergeProductHintsForOrder(
  order: SinglePassOrder | null,
  profile: CrmCustomerProfile | null | undefined,
): string[] {
  const links = profile?.conciergeLead?.stripeLinks;
  if (!order || !Array.isArray(links) || links.length === 0) return [];
  const sessionUrl = order.stripe?.linkUrl || '';
  const paymentLinkId = order.stripe?.paymentLinkId || '';
  const checkoutSessionId = order.stripe?.checkoutSessionId || '';
  const out: string[] = [];
  for (const l of links) {
    if (!l?.product) continue;
    const amountMatches = typeof l.amountCents === 'number' && l.amountCents === order.totalCents;
    const urlMatches = Boolean(sessionUrl && l.url && l.url === sessionUrl);
    const idMatches = Boolean(l.id && (l.id === paymentLinkId || l.id === checkoutSessionId));
    if (idMatches || urlMatches || amountMatches || links.length === 1) {
      out.push(l.product);
    }
  }
  return out;
}

/** Valori per i modelli di messaggio ricavati dall'ordine, localizzati nella lingua del modello. */
export function templateValuesForOrder(
  order: SinglePassOrder | null,
  fullName: string,
  lang: CrmTemplateLang = 'it',
  extraProductHints: readonly string[] = [],
): Record<string, string> {
  const date = order ? orderEventDate(order) : null;
  const dateLocale = DATE_LOCALE_BY_LANG[lang] || 'en-US';
  const dateText = date
    ? new Intl.DateTimeFormat(dateLocale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
        new Date(`${date}T12:00:00Z`),
      )
    : '';
  return {
    nome: fullName.split(' ')[0] || fullName,
    evento: resolveCleanEventTitle(order),
    locale: resolveOrderVenueDisplayName(order),
    indirizzo: resolveOrderVenueAddress(order),
    pacchetto: formatOrderPackageSummary(order),
    data: dateText,
    orario: order ? order.operational?.arrivalTime || order.items[0]?.arrivalTime || '' : '',
    persone: order ? String(order.operational?.guestCount || order.totalHeadcount || '') : '',
    lista: resolveCleanReservationReference(order, fullName, extraProductHints),
    ordine: order?.id || '',
    importo: order ? formatOrderAmountForCustomer(order) : '',
    documenti: '{documenti}',
  };
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Testo in alfabeto arabo: l'email va impaginata da destra a sinistra. */
function isRtlText(text: string): boolean {
  return /[\u0600-\u06FF\u0750-\u077F]/.test(text);
}

function emailHtml(body: string, links: Array<{ label: string; url: string }>): string {
  const paragraphs = body
    .split('\n')
    .map((l) => (l.trim() ? `<p style="margin:0 0 8px">${escapeHtml(l)}</p>` : '<br>'))
    .join('');
  const buttons = links
    .map(
      (l) =>
        `<p style="margin:10px 0"><a href="${l.url}" style="display:inline-block;background:#D9381E;color:#FFFFFF;padding:12px 18px;text-decoration:none;font-weight:bold">${escapeHtml(l.label)}</a></p>`,
    )
    .join('');
  const rtl = isRtlText(body);
  const dir = rtl ? ' dir="rtl"' : '';
  const align = rtl ? ';text-align:right' : '';
  return `<div${dir} style="font-family:Figtree,Arial,sans-serif;font-size:16px;line-height:1.6;color:#0A0A0C;background:#EDEBE6;padding:24px${align}"><div style="max-width:560px;margin:0 auto;background:#FFFFFF;padding:24px">${paragraphs}${buttons}</div></div>`;
}

export type SendCommunicationInput = {
  customerId: string;
  orderId?: string;
  channel: 'email' | 'whatsapp';
  template: string;
  subject: string;
  body: string;
  docIds: string[];
  markSent: boolean;
  /** Conferma esplicita dell'operatore per scrivere a un recapito segnato «mai contattare». */
  confirmBlocked?: boolean;
  /** Chiave idempotenza deterministica per evitare doppi invii email sui retry automatici. */
  idempotencyKeyOverride?: string;
  /** Scheda cliente già caricata dal chiamante per evitare scansioni ripetute del workspace. */
  preloadedCustomer?: Customer360 | null;
};

const DO_NOT_CONTACT_ERROR =
  'Contatto segnato «mai contattare»: per inviare serve la conferma esplicita (messaggio di servizio)';

const CONFIRMATION_TEMPLATES: ReadonlySet<CrmTemplateKind> = new Set<CrmTemplateKind>([
  'prenotazione_confermata',
  'biglietti',
  'tavolo',
]);

export async function sendCustomerCommunication(
  input: SendCommunicationInput,
): Promise<{ ok: boolean; outcome: CrmCommunication['outcome']; error?: string; needsConfirmBlocked?: boolean }> {
  const customer =
    input.preloadedCustomer !== undefined ? input.preloadedCustomer : (await loadCustomer360(input.customerId)).customer;
  if (!customer) return { ok: false, outcome: 'failed', error: 'Cliente non trovato' };
  const order = input.orderId ? (await getOrderById(input.orderId)) || customer.orders.find((o) => o.id === input.orderId) || null : null;
  const template: CrmTemplateKind = isTemplateKind(input.template) ? input.template : 'libero';

  const docs = (await Promise.all(input.docIds.slice(0, 10).map((id) => readDocumentMeta(id)))).filter(
    (d): d is CrmOrderDocumentMeta => d !== null && (d.orderId === order?.id || customer.orders.some((o) => o.id === d.orderId)),
  );
  const links = docs.map((d) => ({ label: `Apri ${d.filename}`, url: signedDocumentUrl(d.id) }));
  const body = resolveTemplateDocuments(input.body, links.map((l) => l.url).join('\n')).slice(0, 6000);
  const subject = input.subject.trim().slice(0, 200) || 'Nightlife Milan';
  const commId = `com_${crypto.randomBytes(8).toString('hex')}`;
  let outcome: CrmCommunication['outcome'] = 'failed';
  let error: string | null = null;
  let to = '';

  // Registro dei blocchi: «mai contattare» ferma anche l'invio manuale, salvo conferma esplicita.
  // «Senza solleciti» non blocca l'invio manuale.
  const blockedWithoutConfirm = async (contact: { email?: string; phone?: string }): Promise<string | null> => {
    if (input.confirmBlocked) return null;
    try {
      return (await readContactBlockLevel(contact)) === 'doNotContact' ? DO_NOT_CONTACT_ERROR : null;
    } catch {
      return 'Registro dei blocchi non leggibile: riprova tra poco';
    }
  };

  if (input.channel === 'email') {
    to = (order?.customer.email && !isBlockedEmailRecipient(order.customer.email) ? order.customer.email : customer.emails[0]) || '';
    const blockedError = to && !isBlockedEmailRecipient(to) ? await blockedWithoutConfirm({ email: to }) : null;
    if (blockedError) {
      return { ok: false, outcome: 'failed', error: blockedError, needsConfirmBlocked: blockedError === DO_NOT_CONTACT_ERROR };
    }
    if (!to || isBlockedEmailRecipient(to)) {
      error = 'Nessuna email valida per questo cliente';
    } else {
      const attachments: Array<{ filename: string; content: Buffer; contentType: string }> = [];
      let total = 0;
      for (const d of docs) {
        if (total + d.sizeBytes > MAX_EMAIL_ATTACHMENT_BYTES) break;
        const bytes = await readCrmBlobBinary(d.blobPathname);
        if (!bytes) continue;
        attachments.push({ filename: d.filename, content: bytes, contentType: d.contentType });
        total += bytes.length;
      }
      const res = await sendAttendeeEmail({
        to,
        subject,
        text: links.length > 0 ? `${body}\n${links.map((l) => `${l.label}: ${l.url}`).join('\n')}` : body,
        html: emailHtml(body, links),
        attachments,
        from: CUSTOMER_EMAIL_FROM,
        replyTo: CUSTOMER_EMAIL_REPLY_TO,
        idempotencyKey: input.idempotencyKeyOverride || commId,
      });
      outcome = res.outcome;
      error = res.error || null;
      to = res.effectiveTo;
    }
  } else {
    const digits = normalizeWhatsappDigits(order?.customer.whatsapp) || customer.phones[0] || '';
    to = digits;
    const blockedError = digits ? await blockedWithoutConfirm({ phone: digits }) : null;
    if (blockedError) {
      return { ok: false, outcome: 'failed', error: blockedError, needsConfirmBlocked: blockedError === DO_NOT_CONTACT_ERROR };
    }
    if (isBlockedWhatsappRecipient(digits)) {
      error = 'Nessun numero WhatsApp valido per questo cliente';
    } else {
      const res = await enqueueWhatsappOutboxItem({
        kind: 'customer_message',
        ...(input.confirmBlocked ? { allowDoNotContact: true } : {}),
        toDigits: digits,
        device: 'secondo',
        text: body,
        attachments: docs.map((d) => ({ docId: d.id, filename: d.filename, contentType: d.contentType, signedUrl: signedDocumentUrl(d.id) })),
        customerId: customer.id,
        orderId: order?.id || null,
        communicationId: commId,
      });
      outcome = res.ok ? 'queued' : 'failed';
      error = res.ok ? null : res.error;
    }
  }

  const delivered = outcome === 'sent' || outcome === 'queued';
  await updateCustomerProfile(customer.id, (p) => {
    p.communications.unshift({
      id: commId,
      at: new Date().toISOString(),
      channel: input.channel,
      template,
      to,
      subject: input.channel === 'email' ? subject : undefined,
      text: body,
      orderId: order?.id || null,
      documentIds: docs.map((d) => d.id),
      outcome,
      error,
    });
    if (delivered && input.markSent && CONFIRMATION_TEMPLATES.has(template)) {
      p.leadStage = 'confermato_evaso';
      p.leadStageManual = true;
      p.leadStageUpdatedAt = new Date().toISOString();
    }
  });
  if (delivered && input.markSent && CONFIRMATION_TEMPLATES.has(template) && order) {
    const nowIso = new Date().toISOString();
    const nextStatus: OrderFulfillmentStatus =
      order.fulfillment?.status === 'prenotazione_confermata' ? 'prenotazione_confermata' : 'inviato_cliente';
    await saveOrder({
      ...order,
      fulfillment: {
        ...(order.fulfillment || { updatedAt: nowIso }),
        status: nextStatus,
        sentToCustomerAt: order.fulfillment?.sentToCustomerAt || nowIso,
        autoDispatchError: null,
        updatedAt: nowIso,
      },
      updatedAt: nowIso,
    });
  }
  return { ok: delivered, outcome, ...(error ? { error } : {}) };
}

/**
 * Conferma automatica al cliente appena un ordine viene segnato come biglietto acquistato
 * (o prenotazione confermata): email con i documenti in allegato + messaggio WhatsApp dal
 * Concierge, poi stato «inviato al cliente» e lavorazione «confermato ed evaso».
 * Regola di Luigi, 11 dic 2026. Non invia due volte: `fulfillment.autoDispatchAt` fa da sigillo.
 */
export type AutoDispatchResult = {
  sent: boolean;
  skipped?: AutoDispatchSkipReason;
  lang?: CrmTemplateLang;
  email?: CrmCommunication['outcome'];
  whatsapp?: CrmCommunication['outcome'];
  error?: string;
};

const AUTO_DISPATCH_LOCK_PREFIX = 'crm/v1/auto-dispatch-lock/';
const AUTO_DISPATCH_LOCK_TTL_MS = 60_000;

async function acquireAutoDispatchLock(orderId: string): Promise<string | null> {
  const lockPath = `${AUTO_DISPATCH_LOCK_PREFIX}${orderId}.json`;
  const nowIso = new Date().toISOString();
  if (await createCrmBlobJsonIfAbsent(lockPath, { at: nowIso })) return lockPath;
  const existing = await readCrmBlobJson<{ at?: string }>(lockPath).catch(() => null);
  const ageMs = existing?.at ? Date.now() - Date.parse(existing.at) : Number.NaN;
  if (Number.isFinite(ageMs) && ageMs > AUTO_DISPATCH_LOCK_TTL_MS) {
    await deleteCrmBlob(lockPath).catch(() => {});
    if (await createCrmBlobJsonIfAbsent(lockPath, { at: nowIso })) return lockPath;
  }
  return null;
}

async function markOrderConfirmedAndFulfilled(
  customerId: string,
  order: SinglePassOrder,
  lang: CrmTemplateLang,
  opts?: DecideAutoDispatchOptions,
): Promise<void> {
  const nowIso = new Date().toISOString();
  const fresh = (await getOrderById(order.id)) || order;
  const resOnly =
    fresh.fulfillment?.status === 'prenotazione_confermata' || isReservationOnlyOrder(fresh);
  const statoFinale: OrderFulfillmentStatus = resOnly ? 'prenotazione_confermata' : 'inviato_cliente';
  await saveOrder({
    ...fresh,
    fulfillment: {
      ...(fresh.fulfillment || { status: statoFinale, updatedAt: nowIso }),
      status: statoFinale,
      ...(resOnly
        ? {
            workMode: 'solo_prenotazione' as const,
            supplierCostCents:
              typeof fresh.fulfillment?.supplierCostCents === 'number'
                ? fresh.fulfillment.supplierCostCents
                : 0,
          }
        : {}),
      sentToCustomerAt: fresh.fulfillment?.sentToCustomerAt || nowIso,
      confirmedDoneAt: fresh.fulfillment?.confirmedDoneAt || nowIso,
      autoDispatchAt: fresh.fulfillment?.autoDispatchAt || nowIso,
      autoDispatchLang: lang,
      autoDispatchError: null,
      updatedAt: nowIso,
    },
    updatedAt: nowIso,
  });
  await updateCustomerProfile(customerId, (p) => {
    p.leadStage = 'confermato_evaso';
    p.leadStageManual = Boolean(p.leadStageManual || opts?.allowWithoutDocuments);
    p.leadStageUpdatedAt = nowIso;
    p.activity.unshift({
      at: nowIso,
      kind: 'conferma',
      text: `Conferma automatica inviata al cliente per ${order.id} (email + WhatsApp): confermato ed evaso`,
      orderId: order.id,
    });
  });
}

async function noteAutoDispatchProblem(order: SinglePassOrder, problema: string): Promise<void> {
  const nowIso = new Date().toISOString();
  const fresh = (await getOrderById(order.id)) || order;
  await saveOrder({
    ...fresh,
    fulfillment: {
      ...(fresh.fulfillment || { status: 'acquistato_da_inviare', updatedAt: nowIso }),
      autoDispatchError: problema.slice(0, 300),
      updatedAt: nowIso,
    },
    updatedAt: nowIso,
  });
}

async function isCustomerGroupBlockedDoNotContact(
  customer: Customer360 | null | undefined,
  order: SinglePassOrder,
): Promise<boolean> {
  const emails = new Set<string>([
    ...(customer?.emails || []),
    ...(order.customer.email ? [order.customer.email.trim().toLowerCase()] : []),
  ]);
  const phones = new Set<string>([
    ...(customer?.phones || []),
    ...(order.customer.whatsapp ? [normalizeWhatsappDigits(order.customer.whatsapp)] : []),
  ]);
  for (const email of emails) {
    if (email && !isBlockedEmailRecipient(email) && (await readContactBlockLevel({ email })) === 'doNotContact') {
      return true;
    }
  }
  for (const phone of phones) {
    if (phone && !isBlockedWhatsappRecipient(phone) && (await readContactBlockLevel({ phone })) === 'doNotContact') {
      return true;
    }
  }
  return false;
}

export async function autoDispatchOrderConfirmation(
  groupCustomerId: string,
  orderId: string,
  opts?: DecideAutoDispatchOptions & { preloadedCustomer?: Customer360 | null },
): Promise<AutoDispatchResult> {
  const initialOrder = await getOrderById(orderId);
  if (!initialOrder) return { sent: false, error: 'Ordine non trovato' };
  const requestedCustomerId = isCustomerId(groupCustomerId) ? groupCustomerId : customerIdForOrder(initialOrder);
  const customer =
    opts?.preloadedCustomer !== undefined
      ? opts.preloadedCustomer
      : (await loadCustomer360(requestedCustomerId)).customer;
  const canonicalId = customer?.id || requestedCustomerId;

  const lockPath = await acquireAutoDispatchLock(orderId);
  if (!lockPath) {
    return { sent: false, error: 'Invio conferma già in corso su questo ordine' };
  }

  try {
    const order = (await getOrderById(orderId)) || initialOrder;
    const status = order.fulfillment?.status || effectiveFulfillmentStatus(order) || 'da_acquistare';
    const decision = decideAutoDispatch(order, status, customer?.language, opts);
    if (!decision.send) {
      if (decision.reason === 'senza_documenti') {
        await noteAutoDispatchProblem(order, AUTO_DISPATCH_SKIP_LABELS.senza_documenti);
      }
      return { sent: false, skipped: decision.reason };
    }

    try {
      if (await isCustomerGroupBlockedDoNotContact(customer, order)) {
        const msg = 'Contatto segnato «mai contattare»: conferma automatica bloccata';
        await noteAutoDispatchProblem(order, msg);
        return { sent: false, error: msg };
      }
    } catch {
      const msg = 'Registro dei blocchi non leggibile: conferma automatica sospesa, riprova tra poco';
      await noteAutoDispatchProblem(order, msg);
      return { sent: false, error: msg };
    }

    const fullProfile = await readMergedCustomerProfile(canonicalId, [
      ...(customer?.profile?.id ? [customer.profile.id] : []),
      ...(customer?.profileIds || []),
      ...(customer?.aliasIds || []),
    ]).catch(() => null);
    const extraHints = conciergeProductHintsForOrder(order, fullProfile);
    const values = templateValuesForOrder(
      order,
      fullProfile?.fullName || customer?.fullName || order.customer.fullName || '',
      decision.lang,
      extraHints,
    );
    const { subject, body } = renderTemplate(decision.kind, decision.lang, values);

    let emailOutcome: CrmCommunication['outcome'] = 'sent';
    let emailError = '';
    if (!order.fulfillment?.autoDispatchEmailAt) {
      const email = await sendCustomerCommunication({
        customerId: canonicalId,
        orderId: order.id,
        channel: 'email',
        template: decision.kind,
        subject,
        body,
        docIds: decision.docIds,
        markSent: false,
        idempotencyKeyOverride: `crm-autodispatch-email-${order.id}`,
        preloadedCustomer: customer,
      });
      emailOutcome = email.outcome;
      emailError = email.error || '';
      if (email.outcome === 'sent' || email.outcome === 'queued') {
        const nowIso = new Date().toISOString();
        const current = (await getOrderById(order.id)) || order;
        await saveOrder({
          ...current,
          fulfillment: {
            ...(current.fulfillment || { status, updatedAt: nowIso }),
            autoDispatchEmailAt: nowIso,
            updatedAt: nowIso,
          },
          updatedAt: nowIso,
        });
      }
    }

    let waOutcome: CrmCommunication['outcome'] = 'queued';
    let waError = '';
    let waDeliveredNowOrBefore = Boolean(order.fulfillment?.autoDispatchWhatsappAt);
    if (!order.fulfillment?.autoDispatchWhatsappAt) {
      const whatsapp = await sendCustomerCommunication({
        customerId: canonicalId,
        orderId: order.id,
        channel: 'whatsapp',
        template: decision.kind,
        subject,
        body,
        docIds: decision.docIds,
        markSent: false,
        preloadedCustomer: customer,
      });
      waOutcome = whatsapp.outcome;
      waError = whatsapp.error || '';
      if (whatsapp.ok) {
        waDeliveredNowOrBefore = true;
        const nowIso = new Date().toISOString();
        const current = (await getOrderById(order.id)) || order;
        await saveOrder({
          ...current,
          fulfillment: {
            ...(current.fulfillment || { status, updatedAt: nowIso }),
            autoDispatchWhatsappAt: nowIso,
            updatedAt: nowIso,
          },
          updatedAt: nowIso,
        });
      }
    }

    const emailOk = emailOutcome === 'sent' || emailOutcome === 'queued';
    const emailMissingOnly = /Nessuna email valida/i.test(emailError);
    const waMissingOnly = /Nessun numero WhatsApp valido/i.test(waError);
    const waOk = waDeliveredNowOrBefore || waMissingOnly;

    if ((emailOk || (emailMissingOnly && waDeliveredNowOrBefore)) && waOk) {
      await markOrderConfirmedAndFulfilled(canonicalId, order, decision.lang, opts);
      return { sent: true, lang: decision.lang, email: emailOutcome, whatsapp: waOutcome };
    }

    const problema = [
      emailOk || (emailMissingOnly && waDeliveredNowOrBefore) ? '' : `email: ${emailError || emailOutcome}`,
      waOk ? '' : `WhatsApp: ${waError || waOutcome}`,
    ]
      .filter(Boolean)
      .join(' · ');
    await noteAutoDispatchProblem(order, `Conferma automatica non completata (${problema})`);
    return {
      sent: false,
      lang: decision.lang,
      email: emailOutcome,
      whatsapp: waOutcome,
      error: problema,
    };
  } finally {
    await deleteCrmBlob(lockPath).catch(() => {});
  }
}

/** Esito della coda WhatsApp riportato da crm_sync.py nello storico invii del cliente. */
export async function recordWhatsappOutcome(
  customerId: string | null | undefined,
  communicationId: string | null | undefined,
  outcome: 'sent' | 'failed' | 'skipped',
  error: string | null,
): Promise<void> {
  if (!customerId || !communicationId) return;
  await updateCustomerProfile(customerId, (p) => {
    const c = p.communications.find((x) => x.id === communicationId);
    if (c) {
      c.outcome = outcome;
      c.error = error;
    }
  });
}

/**
 * L'ordine, se contiene la riga di bonifico registrata con quel marker (stesso `recordedAt`).
 * Un marker appena scritto può appartenere a un invio ancora in corso (doppio clic): si aspetta
 * qualche secondo che la riga compaia prima di dire che manca.
 */
async function orderWithBankTransferEntry(
  orderId: string,
  markerAt: string | null | undefined,
): Promise<SinglePassOrder | null> {
  if (!markerAt) return null;
  const inFlight = Math.abs(Date.now() - Date.parse(markerAt)) < 15_000;
  for (let i = 0; ; i += 1) {
    const current = await getOrderById(orderId);
    const bt = current?.bankTransfer;
    if (current && bt && (bt.recordedAt === markerAt || (bt.history || []).some((h) => h.recordedAt === markerAt))) {
      return current;
    }
    if (!inFlight || i >= 5) return null;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
}

/**
 * Registra un bonifico ricevuto (acconto o saldo). L'ordine passa a pagato: esce dal recupero carrelli,
 * il bot non manda più solleciti e la lavorazione si apre come per un pagamento Stripe, ma senza
 * avvisi automatici (li ha già registrati lo staff).
 */
export async function recordBankTransferPayment(input: {
  customerId: string;
  orderId: string;
  kind: 'acconto' | 'saldo';
  amountCents: number;
  receivedAt?: string | null;
  note?: string | null;
  now?: Date;
  /** Valore casuale del modulo: una seconda registrazione con lo stesso valore viene ignorata. */
  nonce?: string | null;
  /** L'operatore ha letto l'avviso e conferma comunque. */
  confirm?: boolean;
}): Promise<
  | { ok: true; order: SinglePassOrder; duplicate?: boolean }
  | { ok: false; error: string; needsConfirm?: 'supera_totale' | 'saldo_diverso_dal_residuo' | 'data_futura' }
> {
  const order = await getOrderById(input.orderId);
  if (!order) return { ok: false, error: 'Ordine non trovato' };
  const nonce = (input.nonce || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  const nonceMarker = nonce
    ? `crm/v1/bank-transfer-nonce/${crypto.createHash('sha256').update(`${order.id}|${nonce}`).digest('hex')}.json`
    : '';
  // Stesso modulo inviato due volte (doppio clic, ricarica): vale la prima registrazione, ma solo se
  // nell'ordine c'è davvero la riga di quel modulo. Un marker rimasto senza riga non blocca: si registra.
  let orphanNonceMarker = false;
  if (nonceMarker) {
    const seen = await readCrmBlobJson<{ at?: string }>(nonceMarker);
    if (seen) {
      const registered = await orderWithBankTransferEntry(order.id, seen.at);
      if (registered) return { ok: true, order: registered, duplicate: true };
      orphanNonceMarker = true;
    }
  }
  if (order.status === 'cancelled') return { ok: false, error: 'Ordine annullato: riaprilo prima di registrare un bonifico' };
  const amountCents = Math.round(input.amountCents);
  if (!Number.isFinite(amountCents) || amountCents <= 0) return { ok: false, error: 'Importo non valido' };
  const now = input.now || new Date();
  const nowIso = now.toISOString();
  const receivedMs = Date.parse(input.receivedAt || '');
  const receivedAt = Number.isFinite(receivedMs) ? new Date(receivedMs).toISOString() : nowIso;
  const prev = order.bankTransfer;
  const totalReceivedCents = (prev?.totalReceivedCents || 0) + amountCents;
  if (!input.confirm) {
    const euroText = (c: number) => `${(c / 100).toFixed(2).replace('.', ',')} €`;
    const residualCents = Math.max(0, order.totalCents - (prev?.totalReceivedCents || 0));
    if (totalReceivedCents > order.totalCents) {
      return {
        ok: false,
        needsConfirm: 'supera_totale',
        error: `Con questo bonifico il ricevuto (${euroText(totalReceivedCents)}) supera il totale dell'ordine (${euroText(order.totalCents)}): conferma per registrarlo comunque`,
      };
    }
    if (input.kind === 'saldo' && amountCents !== residualCents) {
      return {
        ok: false,
        needsConfirm: 'saldo_diverso_dal_residuo',
        error: `Il saldo indicato (${euroText(amountCents)}) è diverso dal residuo (${euroText(residualCents)}): conferma per registrarlo comunque`,
      };
    }
    if (Number.isFinite(receivedMs) && receivedAt.slice(0, 10) > todayInRome(now)) {
      return {
        ok: false,
        needsConfirm: 'data_futura',
        error: `La data del bonifico (${receivedAt.slice(0, 10)}) è nel futuro: conferma per registrarlo comunque`,
      };
    }
  }
  if (nonceMarker) {
    const marker = { orderId: order.id, at: nowIso };
    if (orphanNonceMarker) {
      await writeCrmBlobJson(nonceMarker, marker);
    } else if (!(await createCrmBlobJsonIfAbsent(nonceMarker, marker))) {
      const seen = await readCrmBlobJson<{ at?: string }>(nonceMarker);
      const registered = await orderWithBankTransferEntry(order.id, seen?.at);
      if (registered) return { ok: true, order: registered, duplicate: true };
      await writeCrmBlobJson(nonceMarker, marker);
    }
  }
  const balanceDueCents = input.kind === 'saldo' ? 0 : Math.max(0, order.totalCents - totalReceivedCents);
  const entry = { kind: input.kind, amountCents, receivedAt, recordedAt: nowIso, note: input.note?.slice(0, 300) || null };
  const paidOrder: SinglePassOrder = {
    ...order,
    status: 'paid',
    paidAt: order.paidAt || receivedAt,
    bankTransfer: {
      ...entry,
      totalReceivedCents,
      balanceDueCents,
      history: [...(prev?.history || []), entry].slice(-20),
    },
    updatedAt: nowIso,
  };
  let saved: SinglePassOrder;
  try {
    saved = await saveOrder(paidOrder);
  } catch (error) {
    // Salvataggio non riuscito: il modulo si può reinviare.
    if (nonceMarker) await deleteCrmBlob(nonceMarker).catch(() => {});
    throw error;
  }
  // Conversione offline al primo incasso; il saldo di un ordine già pagato non è una seconda vendita.
  if (order.status !== 'paid') {
    await Promise.all([sendMetaPurchase(saved, { now, manual: true }), sendGa4OfflinePurchase(saved, now)]);
  }
  const withFulfillment = await onOrderPaid(saved, { silentBackfill: true, skipMeta: true, now });
  const effectiveCustomerId = isCustomerId(input.customerId) ? input.customerId : customerIdForOrder(order);
  const euro = (c: number) => `${(c / 100).toFixed(2).replace('.', ',')} €`;
  await logActivity(
    effectiveCustomerId,
    'pagamento',
    `Ordine ${order.id}: bonifico ${input.kind} di ${euro(amountCents)} ricevuto il ${receivedAt.slice(0, 10)}` +
      (balanceDueCents > 0 ? ` · resta da incassare ${euro(balanceDueCents)}` : ' · saldato'),
    order.id,
  );
  return { ok: true, order: withFulfillment };
}

export type ConciergeLeadInput = {
  whatsapp: string;
  name?: string;
  /** Nome e cognome che la persona ha dato in chat per la prenotazione: sostituisce il soprannome in scheda. */
  bookingName?: string;
  /** Serata di cui parla in chat, quante persone sono e chi si aggiunge. */
  booking?: unknown;
  /** Memoria del bot: { summary, facts, updatedAt }. */
  memory?: unknown;
  firstContactAt?: string | null;
  lastContactAt?: string | null;
  lastMessage?: string;
  language?: string;
  request?: string;
  stripeLinks?: Array<{ id: string; url?: string; amountCents?: number; product?: string; createdAt?: string | null; paidAt?: string | null }>;
};

/** Quanti link pagati si leggono da Stripe in una sola chiamata del bot (gli altri al giro dopo). */
const MAX_PAID_LINK_INGESTS_PER_CALL = 3;

/**
 * Il bot ha visto il pagamento di un suo link: si legge quel link da Stripe e l'ordine passa a pagato.
 * Sempre in modalità silenziosa: nessun avviso allo staff, nessuna email o ricevuta al cliente.
 */
async function ingestPaidConciergeLink(linkId: string): Promise<void> {
  const { ingestCheckoutSession } = await import('@/lib/single-pass/stripeExternalSync');
  if (linkId.startsWith('cs_')) {
    await ingestCheckoutSession(linkId, { silentBackfill: true });
    return;
  }
  if (!linkId.startsWith('plink_')) return;
  const creds = await resolveStripeCredentials();
  if (!creds) throw new Error('Chiave gateway non configurata');
  const res = await fetch(
    `https://api.stripe.com/v1/checkout/sessions?payment_link=${encodeURIComponent(linkId)}&limit=10`,
    { headers: { Authorization: `Bearer ${creds.secretKey}` }, cache: 'no-store' },
  );
  if (!res.ok) throw new Error(`Gateway HTTP ${res.status}`);
  const body = (await res.json()) as { data?: Array<{ id: string; payment_status?: string }> };
  for (const session of (body.data || []).filter((x) => x.payment_status === 'paid').slice(0, 3)) {
    await ingestCheckoutSession(session.id, { silentBackfill: true });
  }
}

/**
 * Lead e link inviati dal bot WhatsApp: crea o aggiorna il profilo, non invia mai nulla.
 * `failedPhones` (sole cifre): lead non salvati o con il pagamento non ancora letto da Stripe;
 * il bot li rimanda al giro dopo. `upserted` non li conta.
 */
export async function applyConciergeLeads(
  leads: ConciergeLeadInput[],
  opts: { ingestPaidLink?: (linkId: string) => Promise<void> } = {},
): Promise<{ upserted: number; skipped: number; failedPhones: string[] }> {
  if (leads.length === 0) return { upserted: 0, skipped: 0, failedPhones: [] };
  const [summaries, profiles, noMergeTokens] = await Promise.all([
    readIndexedOrderSummariesOnly(),
    listCustomerIndex(),
    loadNoMergeTokens(),
  ]);
  const identities = summaries.map((s) => ({ id: s.id, email: s.email, whatsapp: s.whatsapp, createdAt: s.createdAt }));
  const resolveId = createIdentityResolver(identities, profiles, noMergeTokens);
  const entries: CrmCustomerIndexEntry[] = [];
  const failedPhones = new Set<string>();
  const okPhones = new Set<string>();
  const ingestBudget = { left: MAX_PAID_LINK_INGESTS_PER_CALL };
  // Nomi scritti al pagamento, per persona: servono solo se un lead porta il nome della prenotazione.
  const orderNames = new Map<string, Set<string>>();
  if (leads.some((l) => l.bookingName)) {
    for (const s of summaries) {
      if (!s.fullName || s.fullName === 'Cliente Stripe') continue;
      // Un link del Concierge non ancora pagato porta il soprannome WhatsApp messo dal bot, non un nome scritto dal cliente.
      if (s.salesSource === 'whatsapp_concierge_stripe' && !s.paidAt) continue;
      const owner = resolveId({ email: s.email, phone: s.whatsapp });
      orderNames.set(owner, (orderNames.get(owner) || new Set()).add(nameKey(s.fullName)));
    }
  }
  const ingestPaidLink = opts.ingestPaidLink || ingestPaidConciergeLink;
  let skipped = 0;
  // Un profilo per persona: i lead dello stesso cliente si applicano in fila, persone diverse in parallelo.
  const byId = new Map<string, Array<{ lead: ConciergeLeadInput; digits: string }>>();
  for (const lead of leads.slice(0, 500)) {
    const digits = normalizeWhatsappDigits(lead.whatsapp);
    if (isBlockedWhatsappRecipient(digits)) {
      skipped += 1;
      continue;
    }
    const id = resolveId({ phone: digits });
    byId.set(id, [...(byId.get(id) || []), { lead, digits }]);
  }
  await mapWithConcurrency([...byId.entries()], 6, async ([id, rows]) => {
    for (const { lead, digits } of rows) {
      try {
        const res = await applyOneConciergeLead(id, lead, digits, ingestBudget, ingestPaidLink, orderNames.get(id));
        entries.push(res.entry);
        if (res.complete) okPhones.add(digits);
        else failedPhones.add(digits);
      } catch (error) {
        failedPhones.add(digits);
        console.error('[concierge-sync] lead non salvato', digits.slice(-4), error instanceof Error ? error.message : error);
      }
    }
  });
  await upsertIndexEntries(entries);
  for (const digits of failedPhones) okPhones.delete(digits);
  return { upserted: okPhones.size, skipped, failedPhones: [...failedPhones] };
}

/** Da qui in poi `fullNameBy` dice chi ha scritto il nome. */
const NAME_AUTHOR_SINCE = '2026-12-24';
const MANUAL_LEAD = 'Lead inserito a mano dal CRM';

/**
 * Il nome dato per la prenotazione vale più del soprannome WhatsApp (Luigi, 23 dic 2026: «vanno cambiati anche nella
 * scheda cliente i nomi»). Di un nome scritto dallo staff completa solo quello di una parola («Ugo» → «Ugo Pini»); non
 * tocca quello dato da un altro numero della stessa scheda. Chi ha già pagato può solo completare il nome scritto al
 * pagamento, perché è quello delle conferme.
 */
function applyBookingName(
  p: CrmCustomerProfile,
  raw: string | undefined,
  digits: string,
  orderNames?: Set<string>,
  lastContactAt?: string | null,
): void {
  const name = (raw || '').replace(/[\p{C}\s]+/gu, ' ').trim().slice(0, 120);
  const words = nameKey(name).split(' ').filter(Boolean);
  if (words.length < 2) return;
  const old = p.fullName || '';
  if (p.fullNameBy === 'cliente' && p.fullNamePhone !== digits) return;
  // Schede di prima del 24 dic 2026: che il nome sia dello staff si capisce solo da qui.
  const byStaff = (a: CrmActivity) => (a.text === STAFF_PROFILE_EDIT || a.text === MANUAL_LEAD) && a.at < NAME_AUTHOR_SINCE;
  const staffName = Boolean(old) && (p.fullNameBy === 'staff' || (!p.fullNameBy && (p.source === 'manuale' || p.activity.some(byStaff))));
  if (staffName && !words.includes(nameKey(old))) return;
  if (orderNames?.size && ![...orderNames].some((o) => o.split(' ').every((w) => words.includes(w)))) return;
  p.fullNameBy = staffName ? 'staff' : 'cliente';
  p.fullNamePhone = digits;
  if (name === old) return;
  p.fullName = name;
  // La data è quella della chat in cui l'ha dato: chi è fermo da settimane non deve risultare attivo oggi.
  const contact = Date.parse(lastContactAt || '');
  p.activity.unshift({
    at: new Date(Math.min(Date.now(), Number.isFinite(contact) ? contact : Infinity)).toISOString(),
    kind: 'anagrafica',
    text: old ? `Nome cambiato da «${old}» a «${name}»: è quello dato per la prenotazione` : `Nome dato per la prenotazione: ${name}`,
  });
}

async function applyOneConciergeLead(
  id: string,
  lead: ConciergeLeadInput,
  digits: string,
  ingestBudget: { left: number },
  ingestPaidLink: (linkId: string) => Promise<void>,
  orderNames?: Set<string>,
): Promise<{ entry: CrmCustomerIndexEntry; complete: boolean }> {
  {
    let profile = await updateCustomerProfile(
      id,
      (p) => {
        p.phones.push(digits);
        p.source = p.source || 'whatsapp';
        if (!p.fullName && lead.name) p.fullName = lead.name.slice(0, 120);
        if (lead.language) p.language = lead.language.slice(0, 24);
        const prev = p.conciergeLead || {};
        // Due numeri sulla stessa scheda: nome e serata sono quelli della chat più recente.
        const isLatest = !((Date.parse(lead.lastContactAt || '') || 0) < (Date.parse(prev.lastContactAt || '') || 0));
        if (isLatest) applyBookingName(p, lead.bookingName, digits, orderNames, lead.lastContactAt);
        const links = new Map((prev.stripeLinks || []).map((l) => [l.id, l]));
        const told = readChatBooking(lead.booking);
        const memory = newestBotMemory(prev.memory, readBotMemoryNote(lead.memory));
        const booking = isLatest ? told : prev.booking;
        const otherNights = keepOtherNights(isLatest ? prev : { booking: told, otherNights: prev.otherNights }, booking);
        for (const l of lead.stripeLinks || []) {
          if (l.id) links.set(l.id, { ...links.get(l.id), ...l, product: l.product?.slice(0, 200), url: l.url?.slice(0, 300) });
        }
        p.conciergeLead = {
          firstContactAt: [prev.firstContactAt, lead.firstContactAt].filter(Boolean).sort()[0] || null,
          lastContactAt: [prev.lastContactAt, lead.lastContactAt].filter(Boolean).sort().pop() || null,
          lastMessage: (lead.lastMessage || prev.lastMessage || '').slice(0, 500),
          language: lead.language || prev.language,
          request: (lead.request || prev.request || '').slice(0, 1000),
          ...(booking ? { booking } : {}),
          ...(otherNights.length ? { otherNights } : {}),
          ...(memory ? { memory } : {}),
          stripeLinks: [...links.values()].slice(-30),
        };
        // Fase dal bot: link inviato e, se il bot ha visto il pagamento (paidAt), pagato.
        // Non si torna mai indietro. Una fase messa a mano resta: la scavalca solo un pagamento
        // più recente, mai un link nuovo.
        const allLinks = [...links.values()];
        const lastPaidAt = allLinks.map((l) => l.paidAt || '').filter(Boolean).sort().pop() || '';
        const target: LeadStage = lastPaidAt ? 'pagato_da_acquistare' : links.size ? 'link_stripe_inviato' : 'in_contatto';
        const current = p.leadStage;
        const manualStays = Boolean(p.leadStageManual && (!lastPaidAt || (p.leadStageUpdatedAt || '') >= lastPaidAt));
        if (!current) {
          p.leadStage = target;
        } else if (!manualStays && current !== 'perso' && LEAD_STAGE_RANK[target] > LEAD_STAGE_RANK[current]) {
          p.leadStage = target;
          p.leadStageManual = false;
          p.leadStageUpdatedAt = lastPaidAt || new Date().toISOString();
          if (lastPaidAt) {
            p.activity.unshift({ at: lastPaidAt, kind: 'pagamento', text: 'Il Concierge WhatsApp ha visto il pagamento del link' });
          }
        }
      },
      { skipIndex: true },
    );

    // Il «pagato» del bot chiude l'ordine: lettura da Stripe del link, una sola volta per link.
    let complete = true;
    const reported = new Set((lead.stripeLinks || []).filter((l) => l.id && l.paidAt).map((l) => l.id));
    const toIngest = (profile.conciergeLead?.stripeLinks || []).filter(
      (l) => reported.has(l.id) && l.paidAt && !l.crmIngestedAt,
    );
    const ingested: string[] = [];
    for (const link of toIngest) {
      if (ingestBudget.left <= 0) {
        complete = false;
        continue;
      }
      ingestBudget.left -= 1;
      try {
        await ingestPaidLink(link.id);
        ingested.push(link.id);
      } catch (error) {
        complete = false;
        console.error('[concierge-sync] pagamento del link non letto', link.id, error instanceof Error ? error.message : error);
      }
    }
    if (ingested.length > 0) {
      const at = new Date().toISOString();
      profile = await updateCustomerProfile(
        id,
        (p) => {
          for (const l of p.conciergeLead?.stripeLinks || []) {
            if (ingested.includes(l.id)) l.crmIngestedAt = at;
          }
        },
        { skipIndex: true },
      );
    }
    return { entry: profileIndexEntry(profile), complete };
  }
}

/** Tetto dei numeri accettati in una chiamata dei blocchi del bot. */
export const BOT_CONTACT_BLOCKS_MAX = 2000;

/** Applicazione dei blocchi rifiutata per intero; `code` torna al bot in `blockedError`. */
export class BotContactBlocksError extends Error {
  constructor(
    public code: 'BLOCKS_TOO_MANY',
    message: string,
  ) {
    super(message);
    this.name = 'BotContactBlocksError';
  }
}

/**
 * Blocchi di contatto tenuti dal bot (file sul suo PC): `noReminders` = senza solleciti ed esclusi,
 * `doNotContact` = numeri a cui non si scrive mai. Ogni numero entra nel registro con la fonte del bot,
 * estesa alle email della stessa persona; i numeri non più presenti perdono solo la fonte del bot.
 */
export async function applyBotContactBlocks(input: {
  noReminders?: unknown;
  doNotContact?: unknown;
}): Promise<{ blockedApplied: number }> {
  const clean = (raw: unknown): string[] =>
    Array.isArray(raw) ? raw.map((x) => consentPhoneDigits(typeof x === 'string' ? x : '')).filter(Boolean) : [];
  const rawSize = (raw: unknown) => (Array.isArray(raw) ? raw.length : 0);
  const never = new Set(clean(input.doNotContact));
  const quiet = new Set(clean(input.noReminders).filter((p) => !never.has(p)));
  // Oltre il tetto non si tronca: i numeri tagliati perderebbero il blocco. Si rifiuta tutto.
  if (
    rawSize(input.doNotContact) > BOT_CONTACT_BLOCKS_MAX ||
    rawSize(input.noReminders) > BOT_CONTACT_BLOCKS_MAX ||
    never.size + quiet.size > BOT_CONTACT_BLOCKS_MAX
  ) {
    throw new BotContactBlocksError(
      'BLOCKS_TOO_MANY',
      `Blocchi del bot rifiutati: più di ${BOT_CONTACT_BLOCKS_MAX} numeri, nessuna modifica applicata`,
    );
  }
  // Nessuna lista con almeno un numero valido (campo vuoto, file del bot non letto): non si toglie nulla.
  if (never.size + quiet.size === 0) return { blockedApplied: 0 };

  const [summaries, profiles, noMergeTokens, blocks] = await Promise.all([
    readIndexedOrderSummariesOnly(),
    listCustomerIndex(),
    loadNoMergeTokens(),
    loadContactBlocks({ fresh: true }),
  ]);
  const groups = groupCustomerIdentities(
    summaries.map((x) => ({ id: x.id, email: x.email, whatsapp: x.whatsapp, createdAt: x.createdAt })),
    [],
    profiles,
    noMergeTokens,
  );
  const emailsByPhone = new Map<string, string[]>();
  for (const g of groups) {
    for (const ph of g.phones) if (ph && !noMergeTokens.has(`p:${ph}`)) emailsByPhone.set(ph, g.emails);
  }

  type Wanted = { level: ContactBlockLevel; source: ContactBlockSource };
  const NEVER: Wanted = { level: 'doNotContact', source: 'bot:numeri-mai' };
  const QUIET: Wanted = { level: 'noReminders', source: 'bot:senza-solleciti' };
  const wantedPhones = new Map<string, Wanted>();
  const wantedEmails = new Map<string, Wanted>();
  const want = (phone: string, w: Wanted) => {
    wantedPhones.set(phone, w);
    for (const raw of emailsByPhone.get(phone) || []) {
      const email = consentEmail(raw);
      if (email && wantedEmails.get(email)?.level !== 'doNotContact') wantedEmails.set(email, w);
    }
  };
  for (const phone of quiet) want(phone, QUIET);
  for (const phone of never) want(phone, NEVER);

  const BOT_SOURCES: ContactBlockSource[] = ['bot:senza-solleciti', 'bot:esclusi', 'bot:numeri-mai'];
  // Un lavoro per recapito (le sue scritture in fila), recapiti diversi in parallelo.
  const jobs = new Map<string, Array<() => Promise<void>>>();
  const push = (key: string, fn: () => Promise<void>) => jobs.set(key, [...(jobs.get(key) || []), fn]);
  const plan = (kind: 'phone' | 'email', wanted: Map<string, Wanted>, existing: typeof blocks.phones) => {
    const contact = (value: string) => (kind === 'phone' ? { phone: value } : { email: value });
    for (const [value, w] of wanted) {
      const cur = existing.get(value)?.sources || [];
      if (!cur.some((x) => x.source === w.source && x.level === w.level)) {
        push(`${kind}:${value}`, () => addContactBlock({ ...contact(value), level: w.level, source: w.source }));
      }
    }
    for (const [value, doc] of existing) {
      const keep = wanted.get(value)?.source;
      for (const src of doc.sources) {
        if (BOT_SOURCES.includes(src.source) && src.source !== keep) {
          push(`${kind}:${value}`, () => removeContactBlock({ ...contact(value), source: src.source }));
        }
      }
    }
  };
  plan('phone', wantedPhones, blocks.phones);
  plan('email', wantedEmails, blocks.emails);
  let firstError: unknown = null;
  await mapWithConcurrency(
    [...jobs.values()],
    6,
    async (fns) => {
      for (const fn of fns) await fn();
    },
    (error) => {
      firstError = firstError || error;
    },
  );
  if (firstError) throw firstError instanceof Error ? firstError : new Error('Registro dei blocchi non aggiornato');
  return { blockedApplied: wantedPhones.size };
}

export type CustomerContactBlockView = {
  /** Scelte dell'operatore (fonte `operator`). */
  noEmail: boolean;
  noWhatsapp: boolean;
  doNotContact: boolean;
  note: string;
  /** Livello effettivo tra tutte le fonti e tutti i recapiti della persona. */
  level: ContactBlockEffectiveLevel;
  /** Recapiti con le loro fonti (operatore, bot, link di disiscrizione, semina), in sola lettura. */
  contacts: Array<{
    kind: 'email' | 'phone';
    value: string;
    level: ContactBlockEffectiveLevel;
    sources: ContactBlockSourceEntry[];
  }>;
};

/** Blocchi di contatto di una persona, letti dal registro per tutti i recapiti del suo gruppo. */
export async function getCustomerContactBlock(customerId: string): Promise<CustomerContactBlockView | null> {
  const { customer } = await loadCustomer360(customerId);
  if (!customer) return null;
  const contacts: CustomerContactBlockView['contacts'] = [];
  for (const email of customer.emails) {
    const sources = await readContactBlockSources({ email });
    contacts.push({ kind: 'email', value: email, sources, level: sources.reduce<ContactBlockEffectiveLevel>((l, x) => strongerBlockLevel(l, x.level), 'none') });
  }
  for (const phone of customer.phones) {
    const sources = await readContactBlockSources({ phone });
    contacts.push({ kind: 'phone', value: phone, sources, level: sources.reduce<ContactBlockEffectiveLevel>((l, x) => strongerBlockLevel(l, x.level), 'none') });
  }
  const operator = (kind: 'email' | 'phone') =>
    contacts.filter((c) => c.kind === kind).flatMap((c) => c.sources.filter((x) => x.source === 'operator'));
  const allOperator = [...operator('email'), ...operator('phone')];
  return {
    noEmail: operator('email').length > 0,
    noWhatsapp: operator('phone').length > 0,
    doNotContact: allOperator.some((x) => x.level === 'doNotContact'),
    note: allOperator.find((x) => x.note)?.note || '',
    level: contacts.reduce<ContactBlockEffectiveLevel>((l, c) => strongerBlockLevel(l, c.level), 'none'),
    contacts,
  };
}

/**
 * Consensi dalla scheda: scrive solo nel registro (fonte `operator`) per tutti i recapiti della persona.
 * `noEmail` / `noWhatsapp` = niente promozioni e solleciti su quel canale; `doNotContact` = mai contattare.
 * Le fonti del bot, del link di disiscrizione e della semina non vengono toccate.
 */
export async function setCustomerContactBlock(
  customerId: string,
  input: { noEmail?: boolean; noWhatsapp?: boolean; doNotContact?: boolean; note?: string },
): Promise<{ ok: boolean; error?: string }> {
  const { customer } = await loadCustomer360(customerId);
  if (!customer) return { ok: false, error: 'Cliente non trovato' };
  const note = (input.note || '').trim().slice(0, 300) || null;
  const apply = async (contact: { email?: string; phone?: string }, quiet: boolean) => {
    if (input.doNotContact) await addContactBlock({ ...contact, level: 'doNotContact', source: 'operator', note });
    else if (quiet) await addContactBlock({ ...contact, level: 'noReminders', source: 'operator', note });
    else await removeContactBlock({ ...contact, source: 'operator' });
  };
  for (const email of customer.emails) await apply({ email }, Boolean(input.noEmail));
  for (const phone of customer.phones) await apply({ phone }, Boolean(input.noWhatsapp));
  const summary = input.doNotContact
    ? 'mai contattare'
    : [input.noEmail ? 'niente email promozionali e solleciti' : '', input.noWhatsapp ? 'niente WhatsApp promozionali e solleciti' : '']
        .filter(Boolean)
        .join(', ') || 'nessun blocco';
  await logActivity(customer.id, 'consensi', `Contatti consentiti aggiornati: ${summary}`);
  return { ok: true };
}

export type UpdatePipelineResult = {
  dispatchedOrderIds: string[];
  dispatchErrors: Array<{ orderId: string; error: string }>;
};

export async function updateCustomerPipeline(
  customerId: string,
  input: { leadStage?: string; followUpAt?: string; followUpReason?: string; tags?: string },
): Promise<UpdatePipelineResult> {
  const dispatchedOrderIds: string[] = [];
  const dispatchErrors: Array<{ orderId: string; error: string }> = [];

  if (input.leadStage === 'confermato_evaso') {
    const { customer } = await loadCustomer360(customerId);
    const canonicalId = customer?.id || customerId;
    const yesterdayRome = new Date(Date.parse(`${todayInRome()}T12:00:00Z`) - 86_400_000)
      .toISOString()
      .slice(0, 10);
    const recentCutoffMs = Date.now() - 30 * 86_400_000;

    const candidates = (customer?.orders || []).filter((o) => {
      if (o.status !== 'paid') return false;
      if ((o.bankTransfer?.balanceDueCents || 0) > 0) return false;
      if (o.fulfillment?.autoDispatchAt || o.fulfillment?.sentToCustomerAt) return false;
      const eff = effectiveFulfillmentStatus(o) || 'da_acquistare';
      if (!PIPELINE_CONFIRMED_ELIGIBLE_STATUSES.has(eff)) return false;
      const evDate = orderEventDate(o);
      if (evDate) return evDate >= yesterdayRome;
      const refMs = Date.parse(o.paidAt || o.createdAt || '');
      return Number.isFinite(refMs) && refMs >= recentCutoffMs;
    });

    for (const order of candidates) {
      const res = await autoDispatchOrderConfirmation(canonicalId, order.id, {
        allowWithoutDocuments: true,
        preferBookingConfirmedTemplate: true,
        preloadedCustomer: customer,
      });
      if (res.sent) {
        dispatchedOrderIds.push(order.id);
      } else if (res.skipped !== 'gia_inviata') {
        dispatchErrors.push({ orderId: order.id, error: res.error || res.skipped || 'errore invio' });
      }
    }

    const allowStagePromotion =
      candidates.length === 0 || dispatchedOrderIds.length > 0 || dispatchErrors.length === 0;

    await updateCustomerProfile(canonicalId, (p) => {
      if (allowStagePromotion) {
        const wasAlready = p.leadStage === 'confermato_evaso';
        p.leadStage = 'confermato_evaso';
        p.leadStageManual = true;
        p.leadStageUpdatedAt = new Date().toISOString();
        if (!wasAlready) {
          p.activity.unshift({
            at: p.leadStageUpdatedAt,
            kind: 'lead',
            text: 'Lavorazione lead: confermato evaso',
          });
        }
      }
      if (input.followUpAt !== undefined) p.followUpAt = parseEventDateToIso(input.followUpAt) || null;
      if (input.followUpReason !== undefined) p.followUpReason = input.followUpReason.slice(0, 300);
      if (input.tags !== undefined) p.tags = input.tags.split(',').map((t) => t.trim()).filter(Boolean);
    });

    return { dispatchedOrderIds, dispatchErrors };
  }

  await updateCustomerProfile(customerId, (p) => {
    if (input.leadStage && isLeadStage(input.leadStage) && input.leadStage !== p.leadStage) {
      p.leadStage = input.leadStage;
      p.leadStageManual = true;
      p.leadStageUpdatedAt = new Date().toISOString();
      p.activity.unshift({ at: p.leadStageUpdatedAt, kind: 'lead', text: `Lavorazione lead: ${input.leadStage.replace(/_/g, ' ')}` });
    }
    if (input.followUpAt !== undefined) p.followUpAt = parseEventDateToIso(input.followUpAt) || null;
    if (input.followUpReason !== undefined) p.followUpReason = input.followUpReason.slice(0, 300);
    if (input.tags !== undefined) p.tags = input.tags.split(',').map((t) => t.trim()).filter(Boolean);
  });
  return { dispatchedOrderIds, dispatchErrors };
}

export function orderLabelForCustomer(order: SinglePassOrder): string {
  return `${orderHeadline(order)} · ${order.id}`;
}

/** "Nuovo lead / cliente" inserito a mano: se email o telefono sono già noti si aggiorna quel cliente. */
export async function createManualCustomer(input: {
  fullName: string;
  email?: string;
  phone?: string;
  request?: string;
  leadStage?: string;
  /** Chi ha dato il nome: lo staff, se non è detto altro. */
  nameBy?: 'staff' | 'cliente';
}): Promise<string | null> {
  const fullName = input.fullName.trim().slice(0, 120);
  const email = (input.email || '').trim().toLowerCase();
  const phone = normalizeWhatsappDigits(input.phone);
  if (!fullName || (!email && !phone)) return null;
  const [summaries, profiles, noMergeTokens] = await Promise.all([
    readIndexedOrderSummariesOnly(),
    listCustomerIndex(),
    loadNoMergeTokens(),
  ]);
  const id = resolveCustomerIdForIdentity(
    { email, phone },
    summaries.map((s) => ({ id: s.id, email: s.email, whatsapp: s.whatsapp, createdAt: s.createdAt })),
    profiles,
    noMergeTokens,
  );
  const nowIso = new Date().toISOString();
  await updateCustomerProfile(id, (p) => {
    if (!p.fullName) {
      p.fullName = fullName;
      p.fullNameBy = input.nameBy || 'staff';
      if (input.nameBy === 'cliente') p.fullNamePhone = phone;
    }
    if (email) p.emails.push(email);
    if (phone) p.phones.push(phone);
    p.source = p.source || 'manuale';
    if (input.leadStage && isLeadStage(input.leadStage)) {
      p.leadStage = input.leadStage;
      p.leadStageManual = true;
      p.leadStageUpdatedAt = nowIso;
    } else if (!p.leadStage) {
      p.leadStage = 'nuovo_lead';
    }
    if (input.request?.trim()) {
      p.notes.unshift({ id: `note_${crypto.randomBytes(6).toString('hex')}`, at: nowIso, text: input.request.trim().slice(0, 2000) });
    }
    p.activity.unshift({ at: nowIso, kind: 'lead', text: MANUAL_LEAD });
  });
  return id;
}

export { customerIdForOrder };
