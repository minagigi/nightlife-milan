// Conferma automatica al cliente quando in CRM un ordine passa a «biglietto acquistato»
// (regola di Luigi, 11 dic 2026: «ogni volta che un biglietto viene impostato come biglietto acquistato
// nel crm, per ogni cliente ... una volta inviata email e messaggio, il suo stato deve passare a
// confermato ed evaso»). Qui stanno solo le decisioni pure: lingua, modello, ammissibilità.
// L'invio e la scrittura dello stato stanno in lib/crmOperations.ts.
import { normalizeSpokenLanguageToIso, templateLangForLocale } from '@/lib/crmMessageTemplates';
import type { CrmTemplateKind, CrmTemplateLang } from '@/lib/crmMessageTemplates';
import type { OrderFulfillmentStatus, SinglePassOrder } from '@/lib/single-pass/types';

/** Stati da cui parte la conferma automatica al cliente. */
export const AUTO_DISPATCH_TRIGGER_STATUSES: ReadonlySet<OrderFulfillmentStatus> = new Set<OrderFulfillmentStatus>([
  'acquistato_da_inviare',
  'prenotazione_confermata',
]);

export type AutoDispatchSkipReason =
  | 'stato_non_di_partenza'
  | 'ordine_non_pagato'
  | 'ordine_annullato'
  | 'gia_inviata'
  | 'senza_documenti';

export type AutoDispatchDecision =
  | { send: false; reason: AutoDispatchSkipReason }
  | { send: true; kind: CrmTemplateKind; lang: CrmTemplateLang; docIds: string[] };

const TABLE_ORDER_RE =
  /\b(?:tavolo|tavoli|table|privé|prive|bottigli|bottle|sof[àa]|lounge|vip)\b/i;

/** Il modello «tavolo» per i tavoli e i privé, «biglietti» per tutto il resto. */
export function autoDispatchTemplateKind(order: SinglePassOrder): CrmTemplateKind {
  const testo = [
    order.operational?.eventName || '',
    order.operational?.listOrTableName || '',
    ...order.items.map((i) => `${i.title} ${i.venueName}`),
  ].join(' ');
  return TABLE_ORDER_RE.test(testo) ? 'tavolo' : 'biglietti';
}

/**
 * La lingua del cliente, con le lingue parlate dell'ordine e la lingua del profilo come fonti.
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
    // templateLangForLocale ripiega su 'en': lo accetto solo se la lingua era davvero inglese.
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
 * Una sola prenotazione (sola booking fee) rientra dall'11 dic 2026: il cliente riceve comunque
 * email e WhatsApp, perché il lavoro per cui ha pagato è fatto.
 */
export function decideAutoDispatch(
  order: SinglePassOrder,
  status: OrderFulfillmentStatus,
  profileLanguage: string | null | undefined,
): AutoDispatchDecision {
  if (!AUTO_DISPATCH_TRIGGER_STATUSES.has(status)) return { send: false, reason: 'stato_non_di_partenza' };
  if (order.status === 'cancelled') return { send: false, reason: 'ordine_annullato' };
  if (order.status !== 'paid') return { send: false, reason: 'ordine_non_pagato' };
  if (order.fulfillment?.autoDispatchAt || order.fulfillment?.sentToCustomerAt) {
    return { send: false, reason: 'gia_inviata' };
  }
  const docIds = autoDispatchDocIds(order);
  if (docIds.length === 0) return { send: false, reason: 'senza_documenti' };
  return {
    send: true,
    kind: autoDispatchTemplateKind(order),
    lang: autoDispatchLanguage(profileLanguage, order),
    docIds,
  };
}

export const AUTO_DISPATCH_SKIP_LABELS: Record<AutoDispatchSkipReason, string> = {
  stato_non_di_partenza: 'Stato che non fa partire la conferma al cliente',
  ordine_non_pagato: 'Ordine non pagato: nessuna conferma automatica',
  ordine_annullato: 'Ordine annullato: nessuna conferma automatica',
  gia_inviata: 'Conferma già inviata al cliente',
  senza_documenti:
    'Conferma non inviata: carica prima il biglietto o la conferma del locale tra i documenti dell\u2019ordine, poi risalva lo stato',
};
