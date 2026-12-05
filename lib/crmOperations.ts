// Operazioni del CRM 360 usate da Server Action e rotte API: carico dati, stato biglietto, campi
// operativi, documenti, invii al cliente e sincronizzazione dei lead del Concierge WhatsApp.
import crypto from 'node:crypto';
import { mapWithConcurrency } from '@/lib/blobPrivateRead';
import {
  buildCustomer360List,
  findCustomer360,
  createIdentityResolver,
  isLeadStage,
  LEAD_STAGE_RANK,
  listCustomerIndex,
  profileIndexEntry,
  readCustomerProfile,
  resolveCustomerIdForIdentity,
  updateCustomerProfile,
  upsertIndexEntries,
  type CrmCommunication,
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
  onOrderPaid,
  orderEventDate,
  orderHeadline,
} from '@/lib/crmFulfillment';
import {
  customerIdForOrder,
  customerIdForIdentity,
  isCustomerId,
  normalizeCustomerEmail,
} from '@/lib/crmIdentity';
import {
  fillTemplate,
  isTemplateKind,
  renderTemplate,
  templateLangForLocale,
  type CrmTemplateKind,
} from '@/lib/crmMessageTemplates';
import { resolveCustomerRecoveryLocale } from '@/lib/crmRecoveryLocale';
import {
  enqueueWhatsappOutboxItem,
  isBlockedWhatsappRecipient,
  normalizeWhatsappDigits,
} from '@/lib/crmWhatsappOutbox';
import { isBlockedEmailRecipient, sendAttendeeEmail } from '@/lib/emailTransport';
import { readCrmDatabase } from '@/lib/crmStore';
import { parseEventDateToIso } from '@/lib/eventDateParse';
import { formatMinorCurrency } from '@/lib/single-pass/currency';
import {
  getOrderById,
  listAllCartDrafts,
  listAllOrders,
  readCrmBlobBinary,
  readIndexedOrderSummariesOnly,
  saveOrder,
} from '@/lib/single-pass/store';
import { refundOrderOnStripe } from '@/lib/single-pass/stripe';
import type {
  CrmOrderDocumentMeta,
  OrderFulfillmentStatus,
  OrderFulfillmentSupplier,
  OrderFulfillmentWorkMode,
  SinglePassOrder,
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

export type CrmWorkspace = {
  orders: SinglePassOrder[];
  customers: Customer360[];
  profiles: CrmCustomerIndexEntry[];
};

export async function loadCrmWorkspace(): Promise<CrmWorkspace> {
  const [orders, carts, profiles] = await Promise.all([listAllOrders(1000), listAllCartDrafts(500), listCustomerIndex()]);
  return { orders, profiles, customers: buildCustomer360List(orders, carts, profiles) };
}

export async function loadCustomer360(id: string): Promise<{ workspace: CrmWorkspace; customer: Customer360 | null }> {
  const workspace = await loadCrmWorkspace();
  const found = findCustomer360(workspace.customers, id);
  if (found) return { workspace, customer: found };

  // Fallback per contatti storici Eventbrite senza ordini o profilo lead ancora salvato
  const db = await readCrmDatabase({ allowCachedFallbackOn5xx: true });
  const match = Object.values(db.contacts).find(
    (c) => c.id === id || customerIdForIdentity(c.email, c.phone, c.id) === id,
  );
  if (!match) return { workspace, customer: null };
  const resolvedId = customerIdForIdentity(match.email, match.phone, match.id);
  const em = normalizeCustomerEmail(match.email);
  const ph = normalizeWhatsappDigits(match.phone);
  // Il contatto Eventbrite può essere la stessa persona di un cliente con ordini salvato col telefono:
  // prima si apriva una scheda vuota ("0 acquisti") anche se gli acquisti c'erano.
  const sameperson = workspace.customers.find(
    (c) => (em && c.emails.includes(em)) || (ph && c.phones.includes(ph)),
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
  input: { status: string; supplier?: string; externalReference?: string; supplierCost?: string; purchasedAt?: string; operatorNotes?: string },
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
  const saved = await saveOrder({
    ...order,
    fulfillment: {
      ...(prev || {}),
      status,
      ...(SUPPLIERS.has(input.supplier as OrderFulfillmentSupplier) ? { supplier: input.supplier as OrderFulfillmentSupplier } : prev?.supplier ? { supplier: prev.supplier } : {}),
      externalReference: (input.externalReference ?? prev?.externalReference ?? '').slice(0, 200),
      supplierCostCents: input.supplierCost !== undefined ? parseEurToCents(input.supplierCost) : prev?.supplierCostCents ?? null,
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
 * REGOLA TASSATIVA: non invia alcuna notifica (né Email né WhatsApp) al cliente finale.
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
      text: `Prenotazione confermata al locale per ${order.id} (nessuna notifica inviata al cliente)`,
      orderId: order.id,
    });
  });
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
    ...templateValuesForOrder(savedOrder, customerName),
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
  input: { eventDate?: string; eventName?: string; venueName?: string; listOrTableName?: string; arrivalTime?: string; guestCount?: string; notes?: string },
): Promise<SinglePassOrder | null> {
  const order = await getOrderById(orderId);
  if (!order) return null;
  const nowIso = new Date().toISOString();
  const eventDate = input.eventDate ? parseEventDateToIso(input.eventDate) : null;
  const guests = Number.parseInt(input.guestCount || '', 10);
  return saveOrder({
    ...order,
    eventDate: eventDate || order.eventDate || null,
    operational: {
      ...order.operational,
      eventDate: eventDate || order.operational?.eventDate || null,
      eventName: (input.eventName ?? order.operational?.eventName ?? '').slice(0, 160),
      venueName: (input.venueName ?? order.operational?.venueName ?? '').slice(0, 160),
      listOrTableName: (input.listOrTableName ?? order.operational?.listOrTableName ?? '').slice(0, 160),
      arrivalTime: (input.arrivalTime ?? order.operational?.arrivalTime ?? '').slice(0, 60),
      ...(Number.isFinite(guests) && guests > 0 ? { guestCount: guests } : order.operational?.guestCount ? { guestCount: order.operational.guestCount } : {}),
      notes: (input.notes ?? order.operational?.notes ?? '').slice(0, 2000),
      updatedAt: nowIso,
    },
    updatedAt: nowIso,
  });
}

/** Valori per i modelli di messaggio ricavati dall'ordine. */
export function templateValuesForOrder(order: SinglePassOrder | null, fullName: string): Record<string, string> {
  const date = order ? orderEventDate(order) : null;
  const dateText = date
    ? new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`))
    : '';
  return {
    nome: fullName.split(' ')[0] || fullName,
    evento: order ? order.operational?.eventName || order.items[0]?.title || '' : '',
    locale: order ? order.operational?.venueName || order.items[0]?.venueName || '' : '',
    data: dateText,
    orario: order ? order.operational?.arrivalTime || order.items[0]?.arrivalTime || '' : '',
    persone: order ? String(order.operational?.guestCount || order.totalHeadcount || '') : '',
    lista: order?.operational?.listOrTableName || order?.fulfillment?.externalReference || fullName,
    ordine: order?.id || '',
    importo: order ? formatOrderAmountForCustomer(order) : '',
    documenti: '{documenti}',
  };
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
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
  return `<div style="font-family:Figtree,Arial,sans-serif;font-size:16px;line-height:1.6;color:#0A0A0C;background:#EDEBE6;padding:24px"><div style="max-width:560px;margin:0 auto;background:#FFFFFF;padding:24px">${paragraphs}${buttons}</div></div>`;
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
};

export async function sendCustomerCommunication(
  input: SendCommunicationInput,
): Promise<{ ok: boolean; outcome: CrmCommunication['outcome']; error?: string }> {
  const { customer } = await loadCustomer360(input.customerId);
  if (!customer) return { ok: false, outcome: 'failed', error: 'Cliente non trovato' };
  const order = input.orderId ? customer.orders.find((o) => o.id === input.orderId) || null : null;
  const template: CrmTemplateKind = isTemplateKind(input.template) ? input.template : 'libero';

  const docs = (await Promise.all(input.docIds.slice(0, 10).map((id) => readDocumentMeta(id)))).filter(
    (d): d is CrmOrderDocumentMeta => d !== null && customer.orders.some((o) => o.id === d.orderId),
  );
  const links = docs.map((d) => ({ label: `Apri ${d.filename}`, url: signedDocumentUrl(d.id) }));
  const body = fillTemplate(input.body, { documenti: links.map((l) => l.url).join('\n') }).slice(0, 6000);
  const subject = input.subject.trim().slice(0, 200) || 'Nightlife Milan';
  const commId = `com_${crypto.randomBytes(8).toString('hex')}`;
  let outcome: CrmCommunication['outcome'] = 'failed';
  let error: string | null = null;
  let to = '';

  if (input.channel === 'email') {
    to = (order?.customer.email && !isBlockedEmailRecipient(order.customer.email) ? order.customer.email : customer.emails[0]) || '';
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
        text: `${body}\n${links.map((l) => `${l.label}: ${l.url}`).join('\n')}`,
        html: emailHtml(body, links),
        attachments,
        from: CUSTOMER_EMAIL_FROM,
        replyTo: CUSTOMER_EMAIL_REPLY_TO,
        idempotencyKey: commId,
      });
      outcome = res.outcome;
      error = res.error || null;
      to = res.effectiveTo;
    }
  } else {
    const digits = normalizeWhatsappDigits(order?.customer.whatsapp) || customer.phones[0] || '';
    to = digits;
    if (isBlockedWhatsappRecipient(digits)) {
      error = 'Nessun numero WhatsApp valido per questo cliente';
    } else {
      const res = await enqueueWhatsappOutboxItem({
        kind: 'customer_message',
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
    if (delivered && input.markSent && template === 'biglietti') {
      p.leadStage = 'confermato_evaso';
      p.leadStageManual = true;
      p.leadStageUpdatedAt = new Date().toISOString();
    }
  });
  if (delivered && input.markSent && template === 'biglietti' && order) {
    const nowIso = new Date().toISOString();
    await saveOrder({
      ...order,
      fulfillment: {
        ...(order.fulfillment || { updatedAt: nowIso }),
        status: 'inviato_cliente',
        sentToCustomerAt: nowIso,
        updatedAt: nowIso,
      },
      updatedAt: nowIso,
    });
  }
  return { ok: delivered, outcome, ...(error ? { error } : {}) };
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
}): Promise<{ ok: true; order: SinglePassOrder } | { ok: false; error: string }> {
  const order = await getOrderById(input.orderId);
  if (!order) return { ok: false, error: 'Ordine non trovato' };
  if (order.status === 'cancelled') return { ok: false, error: 'Ordine annullato: riaprilo prima di registrare un bonifico' };
  const amountCents = Math.round(input.amountCents);
  if (!Number.isFinite(amountCents) || amountCents <= 0) return { ok: false, error: 'Importo non valido' };
  const now = input.now || new Date();
  const nowIso = now.toISOString();
  const receivedMs = Date.parse(input.receivedAt || '');
  const receivedAt = Number.isFinite(receivedMs) ? new Date(receivedMs).toISOString() : nowIso;
  const prev = order.bankTransfer;
  const totalReceivedCents = (prev?.totalReceivedCents || 0) + amountCents;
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
  const saved = await saveOrder(paidOrder);
  const withFulfillment = await onOrderPaid(saved, { silentBackfill: true, now });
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
  firstContactAt?: string | null;
  lastContactAt?: string | null;
  lastMessage?: string;
  language?: string;
  request?: string;
  stripeLinks?: Array<{ id: string; url?: string; amountCents?: number; product?: string; createdAt?: string | null; paidAt?: string | null }>;
};

/** Lead e link inviati dal bot WhatsApp: crea o aggiorna il profilo, non invia mai nulla. */
export async function applyConciergeLeads(leads: ConciergeLeadInput[]): Promise<{ upserted: number; skipped: number }> {
  if (leads.length === 0) return { upserted: 0, skipped: 0 };
  const [summaries, profiles] = await Promise.all([readIndexedOrderSummariesOnly(), listCustomerIndex()]);
  const identities = summaries.map((s) => ({ id: s.id, email: s.email, whatsapp: s.whatsapp, createdAt: s.createdAt }));
  const resolveId = createIdentityResolver(identities, profiles);
  const entries: CrmCustomerIndexEntry[] = [];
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
      entries.push(await applyOneConciergeLead(id, lead, digits));
    }
  });
  await upsertIndexEntries(entries);
  return { upserted: entries.length, skipped };
}

async function applyOneConciergeLead(id: string, lead: ConciergeLeadInput, digits: string): Promise<CrmCustomerIndexEntry> {
  {
    const profile = await updateCustomerProfile(
      id,
      (p) => {
        p.phones.push(digits);
        p.source = p.source || 'whatsapp';
        if (!p.fullName && lead.name) p.fullName = lead.name.slice(0, 120);
        if (lead.language) p.language = lead.language.slice(0, 24);
        const prev = p.conciergeLead || {};
        const links = new Map((prev.stripeLinks || []).map((l) => [l.id, l]));
        for (const l of lead.stripeLinks || []) {
          if (l.id) links.set(l.id, { ...links.get(l.id), ...l, product: l.product?.slice(0, 200), url: l.url?.slice(0, 300) });
        }
        p.conciergeLead = {
          firstContactAt: [prev.firstContactAt, lead.firstContactAt].filter(Boolean).sort()[0] || null,
          lastContactAt: [prev.lastContactAt, lead.lastContactAt].filter(Boolean).sort().pop() || null,
          lastMessage: (lead.lastMessage || prev.lastMessage || '').slice(0, 500),
          language: lead.language || prev.language,
          request: (lead.request || prev.request || '').slice(0, 1000),
          stripeLinks: [...links.values()].slice(-30),
        };
        // Fase dal bot: link inviato e, se il bot ha visto il pagamento (paidAt), pagato.
        // Non si torna mai indietro e una scelta manuale più recente del pagamento resta.
        const allLinks = [...links.values()];
        const lastPaidAt = allLinks.map((l) => l.paidAt || '').filter(Boolean).sort().pop() || '';
        const target: LeadStage = lastPaidAt ? 'pagato_da_acquistare' : links.size ? 'link_stripe_inviato' : 'in_contatto';
        const current = p.leadStage;
        const manualIsNewer = Boolean(p.leadStageManual && (p.leadStageUpdatedAt || '') >= (lastPaidAt || '9999'));
        if (!current) {
          p.leadStage = target;
        } else if (!manualIsNewer && current !== 'perso' && LEAD_STAGE_RANK[target] > LEAD_STAGE_RANK[current]) {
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
    return profileIndexEntry(profile);
  }
}

export async function updateCustomerPipeline(
  customerId: string,
  input: { leadStage?: string; followUpAt?: string; followUpReason?: string; tags?: string },
): Promise<void> {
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
}): Promise<string | null> {
  const fullName = input.fullName.trim().slice(0, 120);
  const email = (input.email || '').trim().toLowerCase();
  const phone = normalizeWhatsappDigits(input.phone);
  if (!fullName || (!email && !phone)) return null;
  const [summaries, profiles] = await Promise.all([readIndexedOrderSummariesOnly(), listCustomerIndex()]);
  const id = resolveCustomerIdForIdentity(
    { email, phone },
    summaries.map((s) => ({ id: s.id, email: s.email, whatsapp: s.whatsapp, createdAt: s.createdAt })),
    profiles,
  );
  const nowIso = new Date().toISOString();
  await updateCustomerProfile(id, (p) => {
    p.fullName = p.fullName || fullName;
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
    p.activity.unshift({ at: nowIso, kind: 'lead', text: 'Lead inserito a mano dal CRM' });
  });
  return id;
}

export { customerIdForOrder };
