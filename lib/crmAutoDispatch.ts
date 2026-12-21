// Conferma automatica al cliente quando in CRM un ordine passa a «biglietto acquistato»
// oppure quando l'operatore segna il cliente come «Confermato ed evaso» (regola di Luigi, 11 e 21 dic 2026:
// «quando segno come confermato ed evaso, deve essere inviata la mail e whatsapp al cliente come
// prenotazione confermata con tutti i dettagli compreso di indirizzo»). Qui stanno solo le decisioni pure.
import { normalizeSpokenLanguageToIso, templateLangForLocale } from '@/lib/crmMessageTemplates';
import type { CrmTemplateKind, CrmTemplateLang } from '@/lib/crmMessageTemplates';
import type { OrderFulfillmentStatus, SinglePassOrder } from '@/lib/single-pass/types';

/** Stati da cui parte la conferma automatica standard (richiede documenti allegati). */
export const AUTO_DISPATCH_TRIGGER_STATUSES: ReadonlySet<OrderFulfillmentStatus> = new Set<OrderFulfillmentStatus>([
  'acquistato_da_inviare',
  'prenotazione_confermata',
]);

/** Stati da cui parte la conferma quando l'operatore segna esplicitamente «Confermato ed evaso». */
export const PIPELINE_CONFIRMED_ELIGIBLE_STATUSES: ReadonlySet<OrderFulfillmentStatus> = new Set<OrderFulfillmentStatus>([
  'da_acquistare',
  'acquistato_da_inviare',
  'prenotazione_confermata',
]);

export type DecideAutoDispatchOptions = {
  /** Se true (es. operatore che segna «Confermato ed evaso»), invia anche senza allegati PDF e anche da stato da_acquistare. */
  allowWithoutDocuments?: boolean;
  /** Se true, usa il modello universale «prenotazione_confermata» (o «tavolo» per i tavoli VIP). */
  preferBookingConfirmedTemplate?: boolean;
};

export type AutoDispatchSkipReason =
  | 'stato_non_di_partenza'
  | 'ordine_non_pagato'
  | 'acconto_non_saldato'
  | 'ordine_annullato'
  | 'gia_inviata'
  | 'senza_documenti';

export type AutoDispatchDecision =
  | { send: false; reason: AutoDispatchSkipReason }
  | { send: true; kind: CrmTemplateKind; lang: CrmTemplateLang; docIds: string[] };

const TABLE_ORDER_RE =
  /\b(?:tavolo|tavoli|table|privé|prive|bottigli|bottle|sof[àa]|lounge|vip)\b/i;

/**
 * Il modello «tavolo» per i tavoli e i privé; «prenotazione_confermata» quando richiesto da
 * «Confermato ed evaso» o senza allegati; «biglietti» per l'invio standard dei biglietti acquistati.
 */
export function autoDispatchTemplateKind(
  order: SinglePassOrder,
  opts?: DecideAutoDispatchOptions,
): CrmTemplateKind {
  const testo = [
    order.operational?.eventName || '',
    order.operational?.listOrTableName || '',
    ...order.items.map((i) => `${i.title} ${i.venueName}`),
  ].join(' ');
  if (TABLE_ORDER_RE.test(testo)) return 'tavolo';
  if (
    opts?.preferBookingConfirmedTemplate ||
    (opts?.allowWithoutDocuments && autoDispatchDocIds(order).length === 0)
  ) {
    return 'prenotazione_confermata';
  }
  return 'biglietti';
}

/**
 * La lingua del cliente, con la lingua del profilo e le lingue parlate dell'ordine come fonti.
 * Senza una lingua riconosciuta si scrive in inglese, come il resto del CRM.
 */
export function autoDispatchLanguage(
  profileLanguage: string | null | undefined,
  order: SinglePassOrder,
): CrmTemplateLang {
  const candidati = [
    profileLanguage,
    ...(order.customer.spokenLanguages || []),
    order.locale,
  ];
  for (const c of candidati) {
    const iso = normalizeSpokenLanguageToIso(c);
    if (!iso) continue;
    const lang = templateLangForLocale(iso);
    if (lang !== 'en' || iso === 'en') return lang;
  }
  return 'en';
}

/** Documenti dell'ordine da allegare alla conferma (biglietti, voucher, conferma del locale). */
export function autoDispatchDocIds(order: SinglePassOrder): string[] {
  return (order.documents || []).map((d) => d.id).slice(0, 10);
}

/**
 * Decide se la conferma automatica deve partire per questo ordine.
 */
export function decideAutoDispatch(
  order: SinglePassOrder,
  status: OrderFulfillmentStatus,
  profileLanguage: string | null | undefined,
  opts?: DecideAutoDispatchOptions,
): AutoDispatchDecision {
  const allowedStatuses = opts?.allowWithoutDocuments
    ? PIPELINE_CONFIRMED_ELIGIBLE_STATUSES
    : AUTO_DISPATCH_TRIGGER_STATUSES;
  if (!allowedStatuses.has(status)) return { send: false, reason: 'stato_non_di_partenza' };
  if (order.status === 'cancelled') return { send: false, reason: 'ordine_annullato' };
  if (order.status !== 'paid') return { send: false, reason: 'ordine_non_pagato' };
  if ((order.bankTransfer?.balanceDueCents || 0) > 0) {
    return { send: false, reason: 'acconto_non_saldato' };
  }
  if (order.fulfillment?.autoDispatchAt || order.fulfillment?.sentToCustomerAt) {
    return { send: false, reason: 'gia_inviata' };
  }
  const docIds = autoDispatchDocIds(order);
  if (!opts?.allowWithoutDocuments && docIds.length === 0) {
    return { send: false, reason: 'senza_documenti' };
  }
  return {
    send: true,
    kind: autoDispatchTemplateKind(order, opts),
    lang: autoDispatchLanguage(profileLanguage, order),
    docIds,
  };
}

export const AUTO_DISPATCH_SKIP_LABELS: Record<AutoDispatchSkipReason, string> = {
  stato_non_di_partenza: 'Stato che non fa partire la conferma al cliente',
  ordine_non_pagato: 'Ordine non pagato: nessuna conferma automatica',
  acconto_non_saldato: 'Acconto con saldo ancora aperto: nessuna conferma automatica di saldo',
  ordine_annullato: 'Ordine annullato: nessuna conferma automatica',
  gia_inviata: 'Conferma già inviata al cliente',
  senza_documenti:
    'Conferma non inviata: carica prima il biglietto o la conferma del locale tra i documenti dell\u2019ordine, poi risalva lo stato (oppure segna la lavorazione come «Confermato ed evaso» per inviare subito la conferma senza allegati)',
};
