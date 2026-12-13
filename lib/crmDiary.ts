// Diario del CRM: i fatti in ordine di tempo, ricavati dai dati che esistono già (ordini, carrelli,
// profili, stato del recupero, registro dei blocchi). Solo funzioni pure: nessuna lettura, nessuna scrittura.
import {
  classifyEcommerceRecovery,
  isHiddenUnrecoverableCart,
  isHiddenUnrecoverableOrder,
  type AbandonedRecoveryStateDoc,
  type EcommerceRecoveryClassification,
  type RecoveryChannelOutcome,
} from '@/lib/crmAbandonedRecovery';
import type { ContactBlockSource, ContactBlocks } from '@/lib/crmConsent';
import {
  LEAD_STAGES,
  type CrmCommunication,
  type CrmCustomerIndexEntry,
  type CrmCustomerProfile,
  type Customer360,
} from '@/lib/crmCustomer360';
import { effectiveFulfillmentStatus, resolveOrderVenuePayout } from '@/lib/crmFulfillment';
import { TEMPLATE_KINDS } from '@/lib/crmMessageTemplates';
import { todayInRome } from '@/lib/eventDateParse';
import type { AbandonedCartRecord, SinglePassOrder } from '@/lib/single-pass/types';

export type DiaryGroup = 'pagamenti' | 'clienti' | 'messaggi' | 'lavorazione' | 'automatico';

export type DiaryKind =
  | 'lead_nuovo'
  | 'contatto_whatsapp'
  | 'carrello'
  | 'link_inviato'
  | 'ordine_sito'
  | 'pagamento'
  | 'bonifico'
  | 'pagamento_fallito'
  | 'rimborso'
  | 'link_scaduto'
  | 'messaggio'
  | 'recupero'
  | 'documento'
  | 'biglietti_inviati'
  | 'lavorazione'
  | 'nota'
  | 'blocco'
  | 'arrivo'
  | 'fase'
  | 'promemoria'
  | 'scheda';

export type DiaryTone = 'ok' | 'warn' | 'urgent' | 'muted' | 'info';

export type DiaryEvent = {
  id: string;
  /** Sempre ISO UTC (anche quando la fonte scrive l'ora di Roma con lo scarto). */
  at: string;
  /** Falso quando la fonte conosce solo il giorno. */
  hasTime: boolean;
  kind: DiaryKind;
  group: DiaryGroup;
  /** Etichetta del tipo mostrata in pagina. */
  label: string;
  text: string;
  tone: DiaryTone;
  customerId: string | null;
  customerName: string;
  amountCents?: number;
  orderId?: string | null;
};

export const DIARY_DAY_STEPS = [7, 14, 30] as const;
export type DiaryDays = (typeof DIARY_DAY_STEPS)[number];
export const DIARY_MAX_EVENTS = 300;
export const DIARY_PROFILE_CAP = 30;

/** `importanti` = tutto tranne i fatti automatici (carrelli, pagamenti avviati sul sito, solleciti, link scaduti). */
export type DiaryFilter = 'importanti' | 'tutto' | DiaryGroup;

export const DIARY_FILTERS: Array<{ id: DiaryFilter; label: string }> = [
  { id: 'importanti', label: 'Importanti' },
  { id: 'tutto', label: 'Tutto' },
  { id: 'pagamenti', label: 'Pagamenti' },
  { id: 'clienti', label: 'Clienti e lead' },
  { id: 'messaggi', label: 'Messaggi' },
  { id: 'lavorazione', label: 'Lavorazione' },
  { id: 'automatico', label: 'Automatico' },
];

type Query = Record<string, string | string[] | undefined>;

/**
 * Parametri della lista ordini, delle code e degli esiti: basta che uno sia presente (anche vuoto, `?q=`)
 * perché l'indirizzo apra la lista di sempre e non il diario.
 */
export const CRM_LIST_PARAM_KEYS = [
  'vista',
  'sub',
  'channel',
  'venue',
  'q',
  'ord',
  'p',
  'vip',
  'marketing',
  'cvenue',
  'language',
  'segment',
  'tutti',
  'coda',
  'fase',
  'esito',
  'sync',
  'flowrun',
  'upload',
] as const;

export function isDiaryHome(q: Query): boolean {
  return CRM_LIST_PARAM_KEYS.every((key) => q[key] === undefined);
}

function first(q: Query, key: string): string {
  const v = q[key];
  return typeof v === 'string' ? v : '';
}

export function parseDiaryParams(q: Query): { tipo: DiaryFilter; giorni: DiaryDays } {
  const rawTipo = first(q, 'tipo');
  const tipo = DIARY_FILTERS.find((f) => f.id === rawTipo)?.id || 'importanti';
  const rawDays = Number.parseInt(first(q, 'giorni'), 10);
  const giorni = (DIARY_DAY_STEPS as readonly number[]).includes(rawDays) ? (rawDays as DiaryDays) : 7;
  return { tipo, giorni };
}

/** Indirizzo del diario; i valori predefiniti (Importanti, 7 giorni) non si scrivono. */
export function diaryHref(crmPath: string, p: { tipo?: DiaryFilter; giorni?: number } = {}, hash?: string): string {
  const sp = new URLSearchParams();
  if (p.tipo && p.tipo !== 'importanti') sp.set('tipo', p.tipo);
  if (p.giorni && p.giorni !== 7) sp.set('giorni', String(p.giorni));
  const qs = sp.toString();
  return `${crmPath}${qs ? `?${qs}` : ''}${hash ? `#${hash}` : ''}`;
}

// ---------- Date ----------

const DAY_ONLY = /^\d{4}-\d{2}-\d{2}$/;

/** Data in ISO UTC; un giorno senza ora diventa mezzogiorno UTC (stesso giorno anche a Roma). */
function normalizeAt(raw: string | null | undefined): { at: string; hasTime: boolean } | null {
  if (!raw) return null;
  const value = String(raw).trim();
  if (DAY_ONLY.test(value)) return { at: `${value}T12:00:00.000Z`, hasTime: false };
  const ms = Date.parse(value);
  if (!Number.isFinite(ms)) return null;
  return { at: new Date(ms).toISOString(), hasTime: true };
}

const ROME_DAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' });
const ROME_TIME = new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

/** Giorno `YYYY-MM-DD` di Roma per un istante ISO. */
export function diaryDayKey(at: string): string {
  const ms = Date.parse(at);
  return Number.isFinite(ms) ? ROME_DAY.format(new Date(ms)) : '';
}

/** Ora di Roma `HH:MM`; vuota quando l'evento conosce solo il giorno. */
export function diaryTimeLabel(event: Pick<DiaryEvent, 'at' | 'hasTime'>): string {
  if (!event.hasTime) return '';
  const ms = Date.parse(event.at);
  return Number.isFinite(ms) ? ROME_TIME.format(new Date(ms)).replace('.', ':') : '';
}

function shiftDay(day: string, deltaDays: number): string {
  return new Date(Date.parse(`${day}T12:00:00Z`) + deltaDays * 86_400_000).toISOString().slice(0, 10);
}

/** Mezzanotte di Roma di (oggi − (giorni − 1)), in ISO UTC: con 7 si vedono oggi e i sei giorni prima. */
export function diaryWindowStart(now: Date, giorni: number): string {
  const day = shiftDay(todayInRome(now), -(Math.max(1, Math.floor(giorni)) - 1));
  // Roma è a +1 o +2 ore da UTC: si prova quale delle due cade alla mezzanotte locale di quel giorno.
  for (const offsetHours of [1, 2]) {
    const candidate = new Date(Date.parse(`${day}T00:00:00Z`) - offsetHours * 3_600_000);
    if (ROME_DAY.format(candidate) === day && ROME_TIME.format(candidate).replace('.', ':') === '00:00') {
      return candidate.toISOString();
    }
  }
  return new Date(Date.parse(`${day}T00:00:00Z`) - 3_600_000).toISOString();
}

// ---------- Scelta dei profili da leggere ----------

function isoOrEmpty(raw: string | null | undefined): string {
  return normalizeAt(raw)?.at || '';
}

/**
 * Profili con un fatto recente. Vale la data più recente tra `lastActivityAt` e `lastContactAt`
 * (l'ultimo contatto su WhatsApp entra nella scelta). Una voce senza nessuna delle due non si legge;
 * `updatedAt` non conta mai, perché il Concierge riscrive i profili a ogni giro.
 */
export function selectDiaryProfileIds(
  index: CrmCustomerIndexEntry[],
  sinceIso: string,
  cap: number = DIARY_PROFILE_CAP,
): { ids: string[]; capped: boolean } {
  const dated = index
    .map((entry) => {
      const activity = isoOrEmpty(entry.lastActivityAt);
      const contact = isoOrEmpty(entry.lastContactAt);
      return { id: entry.id, at: activity > contact ? activity : contact };
    })
    .filter((row) => row.at && (!sinceIso || row.at >= sinceIso))
    .sort((a, b) => b.at.localeCompare(a.at) || a.id.localeCompare(b.id));
  return { ids: dated.slice(0, cap).map((row) => row.id), capped: dated.length > cap };
}

/** I fatti del filtro scelto arrivano anche dai profili? Solo «Automatico» ne fa a meno. */
export function diaryFilterNeedsProfiles(tipo: DiaryFilter): boolean {
  return tipo !== 'automatico';
}

// ---------- Code di lavorazione (contatore condiviso col tabellone) ----------

/** Ordini pagati da acquistare o prenotare, e ordini acquistati da inviare al cliente. */
export function fulfillmentQueues(
  orders: SinglePassOrder[],
  now: Date = new Date(),
): { toBuy: SinglePassOrder[]; toSend: SinglePassOrder[] } {
  const toBuy: SinglePassOrder[] = [];
  const toSend: SinglePassOrder[] = [];
  for (const order of orders) {
    const status = effectiveFulfillmentStatus(order, now);
    if (status === 'da_acquistare') toBuy.push(order);
    else if (status === 'acquistato_da_inviare') toSend.push(order);
  }
  return { toBuy, toSend };
}

// ---------- Testi ----------

const KIND_META: Record<DiaryKind, { group: DiaryGroup; label: string; tone: DiaryTone }> = {
  lead_nuovo: { group: 'clienti', label: 'Nuovo lead', tone: 'info' },
  contatto_whatsapp: { group: 'clienti', label: 'Ultimo contatto su WhatsApp', tone: 'info' },
  carrello: { group: 'automatico', label: 'Carrello', tone: 'muted' },
  link_inviato: { group: 'pagamenti', label: 'Link di pagamento', tone: 'info' },
  ordine_sito: { group: 'automatico', label: 'Pagamento avviato sul sito', tone: 'muted' },
  pagamento: { group: 'pagamenti', label: 'Pagamento', tone: 'ok' },
  bonifico: { group: 'pagamenti', label: 'Bonifico', tone: 'ok' },
  pagamento_fallito: { group: 'pagamenti', label: 'Pagamento non riuscito', tone: 'warn' },
  rimborso: { group: 'pagamenti', label: 'Rimborso', tone: 'warn' },
  link_scaduto: { group: 'automatico', label: 'Link scaduto', tone: 'muted' },
  messaggio: { group: 'messaggi', label: 'Messaggio', tone: 'info' },
  recupero: { group: 'automatico', label: 'Recupero carrello', tone: 'muted' },
  documento: { group: 'lavorazione', label: 'Documento', tone: 'info' },
  biglietti_inviati: { group: 'lavorazione', label: 'Biglietti inviati', tone: 'ok' },
  lavorazione: { group: 'lavorazione', label: 'Lavorazione', tone: 'info' },
  nota: { group: 'clienti', label: 'Nota', tone: 'muted' },
  blocco: { group: 'lavorazione', label: 'Non contattare', tone: 'urgent' },
  arrivo: { group: 'lavorazione', label: 'Arrivo', tone: 'ok' },
  fase: { group: 'clienti', label: 'Fase del lead', tone: 'info' },
  promemoria: { group: 'clienti', label: 'Promemoria', tone: 'warn' },
  scheda: { group: 'lavorazione', label: 'Scheda', tone: 'muted' },
};

const COMMUNICATION_OUTCOME: Record<CrmCommunication['outcome'], string> = {
  sent: 'inviato',
  queued: 'in coda',
  opened: 'chat aperta, invio a mano',
  failed: 'non riuscito',
  dry_run: 'non inviato (prova)',
  skipped: 'non inviato di proposito',
};

const BLOCK_SOURCE_LABEL: Record<Exclude<ContactBlockSource, 'seed'>, string> = {
  operator: 'dallo staff',
  'bot:senza-solleciti': 'dal Concierge WhatsApp',
  'bot:esclusi': 'dal Concierge WhatsApp',
  'bot:numeri-mai': 'dal Concierge WhatsApp',
  'unsubscribe-link': 'dal link di disiscrizione',
};

/** Attività che ripetono un fatto già letto dall'ordine. */
const DUPLICATE_ACTIVITY_KINDS = new Set(['pagamento', 'prenotazione', 'rifiuto_location', 'documento', 'pagamento_locale']);
/** Attività «di scheda»: si vedono solo nello Storico della scheda cliente. */
const CARD_ACTIVITY_KINDS = new Set(['profilo', 'identita', 'arrivo', 'nota_eliminata', 'documento_eliminato', 'anagrafica']);
/** Stati del biglietto che hanno già una data propria sull'ordine. */
const STATUS_WITH_ORDER_DATE = ['acquistato da inviare', 'inviato cliente', 'prenotazione confermata', 'rifiutata location'];

function cut(text: string | null | undefined, max: number): string {
  const clean = (text || '').replace(/\s+/g, ' ').trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

function orderWhat(order: SinglePassOrder): string {
  const venue = order.operational?.venueName || order.items[0]?.venueName || '';
  const event = order.operational?.eventName || order.items.map((i) => i.title).join(', ');
  return cut([venue, event && event !== venue ? event : ''].filter(Boolean).join(' · ') || `Ordine ${order.id}`, 110);
}

function isSiteOrder(order: SinglePassOrder): boolean {
  return !order.salesSource || order.salesSource === 'website_checkout';
}

function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}

function stageLabelFromActivity(text: string): string {
  const raw = text.replace(/^Lavorazione lead:\s*/i, '').trim();
  const stage = LEAD_STAGES.find((s) => s.id.replace(/_/g, ' ') === raw.toLowerCase());
  return stage ? `Fase: ${stage.label}` : cut(text, 200);
}

type StepBucket = 'inviato' | 'saltato' | 'fallito';

function recoveryStepBucket(email: RecoveryChannelOutcome, whatsapp: RecoveryChannelOutcome): StepBucket {
  const delivered = (o: RecoveryChannelOutcome) => o === 'sent' || o === 'queued';
  const failed = (o: RecoveryChannelOutcome) => o === 'failed' || o === 'failed_final';
  if (delivered(email) || delivered(whatsapp)) return 'inviato';
  if (failed(email) || failed(whatsapp)) return 'fallito';
  return 'saltato';
}

// ---------- Costruzione degli eventi ----------

export type BuildDiaryInput = {
  orders: SinglePassOrder[];
  carts: AbandonedCartRecord[];
  customers: Customer360[];
  profiles: CrmCustomerProfile[];
  recoveryState: AbandonedRecoveryStateDoc | null;
  contactBlocks: ContactBlocks | null;
  /** Solo i fatti da questo istante in poi; stringa vuota = tutto. */
  sinceIso: string;
  /** Solo i fatti di questo cliente (Storico della scheda). */
  onlyCustomerId?: string;
  /** Comprende i fatti «Scheda» (anagrafica modificata, nota o documento eliminati…): veri solo nello Storico. */
  includeCardEvents?: boolean;
  /** Esclude dalle viste UI tutti i carrelli e checkout abbandonati classificati come non recuperabili. */
  excludeUnrecoverableAbandoned?: boolean;
  /** Classificazione già calcolata sull'intero workspace (evita di ricalcolarla nella Scheda 360). */
  recovery?: EcommerceRecoveryClassification | null;
};

/** Fatti dal più recente. Nessun archivio dedicato: tutto è ricavato dai dati passati. */
export function buildDiaryEvents(input: BuildDiaryInput): DiaryEvent[] {
  const { orders, carts, customers, profiles, recoveryState, contactBlocks } = input;
  const activeRecovery =
    input.excludeUnrecoverableAbandoned
      ? input.recovery ||
        classifyEcommerceRecovery({
          orders,
          carts: carts.filter((c) => !c.convertedOrderId && !c.clearedAt && c.items.length > 0),
          recoveryState,
          contactBlocks,
        })
      : null;
  const out: DiaryEvent[] = [];

  const byOrder = new Map<string, Customer360>();
  const byCart = new Map<string, Customer360>();
  const byAnyId = new Map<string, Customer360>();
  const byEmail = new Map<string, Customer360>();
  const byPhone = new Map<string, Customer360>();
  for (const c of customers) {
    for (const o of c.orders) byOrder.set(o.id, c);
    for (const cart of c.carts) byCart.set(cart.cartSessionId, c);
    for (const id of [c.id, ...c.aliasIds, ...(c.profileIds || [])]) if (!byAnyId.has(id)) byAnyId.set(id, c);
    for (const em of c.emails) if (!byEmail.has(em)) byEmail.set(em, c);
    for (const ph of c.phones) if (!byPhone.has(ph)) byPhone.set(ph, c);
  }
  const orderById = new Map(orders.map((o) => [o.id, o]));

  const push = (
    kind: DiaryKind,
    rawAt: string | null | undefined,
    who: { customer?: Customer360 | null; name?: string },
    text: string,
    extra: { amountCents?: number; orderId?: string | null; tone?: DiaryTone; label?: string; key?: string } = {},
  ) => {
    const when = normalizeAt(rawAt);
    if (!when) return;
    const meta = KIND_META[kind];
    out.push({
      id: `${kind}:${extra.key || extra.orderId || who.customer?.id || who.name || ''}:${when.at}`,
      at: when.at,
      hasTime: when.hasTime,
      kind,
      group: meta.group,
      label: extra.label || meta.label,
      text,
      tone: extra.tone || meta.tone,
      customerId: who.customer?.id || null,
      customerName: who.customer?.fullName || who.name || 'Cliente senza nome',
      ...(typeof extra.amountCents === 'number' && extra.amountCents > 0 ? { amountCents: extra.amountCents } : {}),
      ...(extra.orderId ? { orderId: extra.orderId } : {}),
    });
  };

  // Nuovi lead: una sola fonte, la data di creazione della voce d'indice.
  for (const c of customers) {
    const source = c.profile?.source;
    if (source !== 'whatsapp' && source !== 'manuale') continue;
    push('lead_nuovo', c.profile?.createdAt, { customer: c }, source === 'whatsapp' ? 'Arrivato da WhatsApp' : 'Inserito a mano dallo staff');
  }

  // Ordini.
  for (const o of orders) {
    if (activeRecovery && isHiddenUnrecoverableOrder(o, activeRecovery)) continue;
    const customer = byOrder.get(o.id) || null;
    const who = { customer, name: o.customer.fullName };
    const what = orderWhat(o);
    if (isSiteOrder(o)) {
      push('ordine_sito', o.createdAt, who, what, { amountCents: o.totalCents, orderId: o.id });
    } else if (o.stripe?.linkCreatedAt || !o.paidAt) {
      // Vendita letta da Stripe già pagata e senza data del link: resta solo il pagamento.
      push('link_inviato', o.stripe?.linkCreatedAt || o.createdAt, who, `Link inviato: ${what}`, { amountCents: o.totalCents, orderId: o.id });
    }
    if (o.bankTransfer) {
      const rows = o.bankTransfer.history?.length ? o.bankTransfer.history : [o.bankTransfer];
      rows.forEach((row, i) => {
        push('bonifico', row.recordedAt || row.receivedAt, who, `${row.kind === 'acconto' ? 'Acconto' : 'Saldo'} ricevuto: ${what}`, {
          amountCents: row.amountCents,
          orderId: o.id,
          key: `${o.id}:${i}`,
        });
      });
    } else if (o.paidAt) {
      push('pagamento', o.paidAt, who, what, { amountCents: o.totalCents, orderId: o.id });
    }
    (o.paymentFailures || []).forEach((f, i) => {
      push('pagamento_fallito', f.at, who, [what, cut(f.message, 120)].filter(Boolean).join(' · '), {
        amountCents: o.totalCents,
        orderId: o.id,
        key: `${o.id}:${i}`,
      });
    });
    if (o.stripe?.refundedAt) {
      push('rimborso', o.stripe.refundedAt, who, what, { amountCents: o.stripe.refundedCents || 0, orderId: o.id });
    }
    if (o.status === 'expired' && o.stripe?.expiresAt) {
      push('link_scaduto', o.stripe.expiresAt, who, `Scaduto senza pagamento: ${what}`, { amountCents: o.totalCents, orderId: o.id });
    }
    (o.documents || []).forEach((d) => {
      push('documento', d.uploadedAt, who, `Caricato ${cut(d.filename, 80)}`, { orderId: o.id, key: `${o.id}:${d.id}` });
    });
    const f = o.fulfillment;
    if (f?.sentToCustomerAt) push('biglietti_inviati', f.sentToCustomerAt, who, what, { orderId: o.id });
    if (f?.purchasedAt) push('lavorazione', f.purchasedAt, who, `Biglietto acquistato: ${what}`, { orderId: o.id, key: `${o.id}:acquisto`, tone: 'ok' });
    if (f?.confirmedDoneAt) push('lavorazione', f.confirmedDoneAt, who, `Prenotazione confermata al locale: ${what}`, { orderId: o.id, key: `${o.id}:conferma`, tone: 'ok' });
    if (f?.rejectedByVenueAt) push('lavorazione', f.rejectedByVenueAt, who, `Prenotazione rifiutata dal locale: ${what}`, { orderId: o.id, key: `${o.id}:rifiuto`, tone: 'urgent' });
    if (f?.venuePayoutStatus === 'paid' && f?.venuePaidAt) {
      const vp = resolveOrderVenuePayout(o);
      if (vp.status === 'paid' && vp.amountCents > 0) {
        push('lavorazione', f.venuePaidAt, who, `Pagato al locale: ${what}`, {
          orderId: o.id,
          key: `${o.id}:pagamento-locale`,
          tone: 'ok',
          amountCents: vp.amountCents,
        });
      }
    }
    const arrival = o.operational?.arrival;
    if (arrival?.at) {
      push('arrivo', arrival.at, who, `${arrival.status === 'arrived' ? 'Arrivato' : 'Non si è presentato'}: ${what}`, {
        orderId: o.id,
        tone: arrival.status === 'arrived' ? 'ok' : 'warn',
      });
    }
  }

  // Carrelli lasciati sul sito (quelli diventati ordine sono già «Pagamento avviato sul sito»).
  for (const cart of carts) {
    if (cart.convertedOrderId || cart.clearedAt || cart.items.length === 0) continue;
    if (activeRecovery && isHiddenUnrecoverableCart(cart, activeRecovery)) continue;
    const customer = byCart.get(cart.cartSessionId) || null;
    push('carrello', cart.createdAt, { customer, name: cart.customer?.fullName || 'Visitatore del sito' }, cut(cart.itemSummary, 110), {
      amountCents: cart.totalCents,
      key: cart.cartSessionId,
    });
  }

  // Recupero carrelli: una riga per cliente e giorno.
  const recoveryRows = new Map<string, { at: string; who: { customer: Customer360 | null; name: string }; counts: Record<StepBucket, number>; steps: number[] }>();
  for (const rec of Object.values(recoveryState?.records || {})) {
    const isUnrecTarget =
      activeRecovery &&
      !rec.recoveredAt &&
      !activeRecovery.byTargetKey.get(rec.targetKey)?.recoverable;
    const customer =
      (rec.kind === 'order' ? byOrder.get(rec.targetId) : byCart.get(rec.targetId)) || byAnyId.get(rec.customerKey) || null;
    const fallbackName =
      rec.kind === 'order' ? orderById.get(rec.targetId)?.customer.fullName || 'Cliente senza nome' : 'Visitatore del sito';
    const who = { customer, name: fallbackName };
    if (!isUnrecTarget) {
      for (const exec of Object.values(rec.steps || {})) {
        const when = exec ? normalizeAt(exec.at) : null;
        if (!exec || !when) continue;
        const key = `${customer?.id || rec.targetKey}|${diaryDayKey(when.at)}`;
        const row = recoveryRows.get(key) || { at: when.at, who, counts: { inviato: 0, saltato: 0, fallito: 0 }, steps: [] };
        if (when.at > row.at) row.at = when.at;
        row.counts[recoveryStepBucket(exec.emailOutcome, exec.whatsappOutcome)] += 1;
        const stepNumber = Number.parseInt(exec.stepId.replace(/^step_(\d).*$/, '$1'), 10);
        if (Number.isFinite(stepNumber)) row.steps.push(stepNumber);
        recoveryRows.set(key, row);
      }
    }
    if (rec.recoveredAt) {
      push('recupero', rec.recoveredAt, who, 'Carrello recuperato: il cliente ha pagato', { tone: 'ok', key: `${rec.targetKey}:recuperato` });
    }
  }
  for (const [key, row] of recoveryRows) {
    const parts = [
      row.counts.inviato ? plural(row.counts.inviato, 'sollecito inviato', 'solleciti inviati') : '',
      row.counts.saltato ? plural(row.counts.saltato, 'saltato', 'saltati') : '',
      row.counts.fallito ? plural(row.counts.fallito, 'non riuscito', 'non riusciti') : '',
    ].filter(Boolean);
    const total = row.counts.inviato + row.counts.saltato + row.counts.fallito;
    const step = total === 1 && row.steps.length === 1 ? ` (passo ${row.steps[0]} di 4)` : '';
    const lead = row.counts.inviato ? '' : total === 1 ? 'sollecito ' : 'solleciti: ';
    push('recupero', row.at, row.who, `Recupero carrello: ${lead}${parts.join(', ')}${step}`, { key });
  }

  // Registro dei blocchi: il blocco messo (la semina non è un fatto).
  if (contactBlocks) {
    const seen = new Set<string>();
    const docs = [...contactBlocks.phones.values(), ...contactBlocks.emails.values()];
    for (const doc of docs) {
      const customer =
        doc.kind === 'email'
          ? byEmail.get(doc.value) || null
          : byPhone.get(doc.value) || byPhone.get(doc.value.startsWith('39') ? doc.value.slice(2) : `39${doc.value}`) || null;
      const name = doc.kind === 'email' ? doc.value : `+${doc.value}`;
      for (const source of doc.sources || []) {
        if (source.source === 'seed') continue;
        const when = normalizeAt(source.at);
        if (!when) continue;
        const dedupe = `${customer?.id || `${doc.kind}:${doc.value}`}|${source.source}|${source.level}|${when.at.slice(0, 16)}`;
        if (seen.has(dedupe)) continue;
        seen.add(dedupe);
        const what = source.level === 'doNotContact' ? 'Segnato «mai contattare»' : 'Niente promozioni e solleciti';
        push('blocco', source.at, { customer, name }, `${what} ${BLOCK_SOURCE_LABEL[source.source] || ''}`.trim(), {
          key: dedupe,
          tone: source.level === 'doNotContact' ? 'urgent' : 'warn',
        });
      }
    }
  }

  // Profili: note, messaggi, attività, link del Concierge senza ordine, ultimo contatto su WhatsApp.
  const linkIdsWithOrder = new Set<string>();
  for (const o of orders) {
    for (const id of [o.stripe?.paymentLinkId, o.stripe?.checkoutSessionId, o.stripeSessionId]) if (id) linkIdsWithOrder.add(id);
  }
  const seenLinks = new Set<string>();
  for (const profile of profiles) {
    const customer = byAnyId.get(profile.id) || null;
    const who = { customer, name: profile.fullName || 'Cliente senza nome' };
    for (const n of profile.notes || []) push('nota', n.at, who, cut(n.text, 220), { key: `${profile.id}:${n.id}` });
    for (const c of profile.communications || []) {
      if ((c.template || '').startsWith('recovery_')) continue;
      const template = TEMPLATE_KINDS.find((t) => t.id === c.template)?.label || 'Messaggio';
      push('messaggio', c.at, who, `${template}: ${COMMUNICATION_OUTCOME[c.outcome] || 'esito non registrato'}`, {
        label: c.channel === 'email' ? 'Email' : 'WhatsApp',
        tone: c.outcome === 'failed' ? 'warn' : c.outcome === 'skipped' || c.outcome === 'dry_run' ? 'muted' : 'info',
        orderId: c.orderId || null,
        key: `${profile.id}:${c.id}`,
      });
    }
    (profile.activity || []).forEach((a, i) => {
      const key = `${profile.id}:${a.kind}:${i}`;
      if (DUPLICATE_ACTIVITY_KINDS.has(a.kind)) return;
      if (a.kind === 'stato') {
        const covered = a.orderId && orderById.has(a.orderId) && STATUS_WITH_ORDER_DATE.some((s) => a.text.includes(`"${s}"`));
        if (!covered) push('lavorazione', a.at, who, cut(a.text, 200), { orderId: a.orderId || null, key });
      } else if (a.kind === 'modalita') {
        push('lavorazione', a.at, who, cut(a.text, 200), { orderId: a.orderId || null, key });
      } else if (a.kind === 'consensi') {
        // Il blocco messo arriva dal registro; qui solo il blocco tolto dallo staff.
        if (/nessun blocco\s*$/i.test(a.text)) {
          push('blocco', a.at, who, 'Blocco dello staff tolto (restano gli eventuali blocchi del bot o della disiscrizione)', { key, tone: 'ok' });
        }
      } else if (a.kind === 'lead') {
        if (a.text !== 'Lead inserito a mano dal CRM') push('fase', a.at, who, stageLabelFromActivity(a.text), { key });
      } else if (a.kind === 'promemoria') {
        push('promemoria', a.at, who, cut(a.text, 200), { key });
      } else if (input.includeCardEvents) {
        // Tipi «di scheda» dichiarati e qualunque attività non prevista: nello Storico non si perde nulla.
        push('scheda', a.at, who, cut(a.text, 200), { orderId: a.orderId || null, key });
      } else if (!CARD_ACTIVITY_KINDS.has(a.kind)) {
        // Attività di un tipo nuovo: in home va tra la lavorazione, così non resta invisibile.
        push('lavorazione', a.at, who, cut(a.text, 200), { orderId: a.orderId || null, key });
      }
    });
    const lead = profile.conciergeLead;
    for (const link of lead?.stripeLinks || []) {
      if (!link.id || linkIdsWithOrder.has(link.id) || seenLinks.has(link.id)) continue;
      seenLinks.add(link.id);
      push('link_inviato', link.createdAt, who, `Link inviato su WhatsApp${link.product ? `: ${cut(link.product, 100)}` : ''}`, {
        amountCents: link.amountCents || 0,
        key: link.id,
      });
    }
    if (lead?.lastContactAt) {
      // La data la scrive il Concierge quando aggiorna la scheda della conversazione: vale per i messaggi
      // del cliente e per le nostre risposte. Per questo non si scrive «ha scritto».
      const detail = lead.lastMessage?.trim()
        ? `Ultimo messaggio: «${cut(lead.lastMessage, 120)}»`
        : lead.request?.trim()
          ? `Chiede: ${cut(lead.request, 120)}`
          : 'Conversazione con il Concierge';
      push('contatto_whatsapp', lead.lastContactAt, who, detail, { key: profile.id });
    }
  }

  // Più profili della stessa persona possono ripetere lo stesso fatto: se ne tiene uno.
  const unique = new Map<string, DiaryEvent>();
  for (const e of out) {
    const key = e.kind === 'contatto_whatsapp' ? `${e.kind}|${e.customerId || e.id}` : `${e.kind}|${e.customerId || e.customerName}|${e.at}|${e.text}`;
    const prev = unique.get(key);
    if (!prev || e.at > prev.at) unique.set(key, e);
  }
  const usedIds = new Set<string>();
  const events = [...unique.values()]
    .filter((e) => (!input.sinceIso || e.at >= input.sinceIso) && (!input.onlyCustomerId || e.customerId === input.onlyCustomerId))
    .sort((a, b) => b.at.localeCompare(a.at) || a.id.localeCompare(b.id));
  for (const e of events) {
    let id = e.id;
    for (let n = 2; usedIds.has(id); n += 1) id = `${e.id}#${n}`;
    usedIds.add(id);
    e.id = id;
  }
  return events;
}

export function filterDiaryEvents(events: DiaryEvent[], tipo: DiaryFilter): DiaryEvent[] {
  if (tipo === 'tutto') return events;
  if (tipo === 'importanti') return events.filter((e) => e.group !== 'automatico');
  return events.filter((e) => e.group === tipo);
}

/**
 * Oltre il tetto restano i giorni più recenti che ci stanno per intero (almeno il primo, tagliato se da solo
 * supera il tetto). `events` deve essere già ordinato dal più recente.
 */
export function capDiaryEvents(events: DiaryEvent[], max: number = DIARY_MAX_EVENTS): { events: DiaryEvent[]; capped: boolean } {
  if (events.length <= max) return { events, capped: false };
  const kept: DiaryEvent[] = [];
  let currentDay = '';
  let dayStart = 0;
  for (const e of events) {
    const day = diaryDayKey(e.at);
    if (day !== currentDay) {
      currentDay = day;
      dayStart = kept.length;
    }
    if (kept.length >= max) {
      // Il giorno in corso non entra per intero: si toglie, salvo che sia il primo.
      return { events: dayStart > 0 ? kept.slice(0, dayStart) : kept, capped: true };
    }
    kept.push(e);
  }
  return { events: kept, capped: true };
}

const DAY_LABEL = new Intl.DateTimeFormat('it-IT', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' });
const DAY_LABEL_YEAR = new Intl.DateTimeFormat('it-IT', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

/** Etichetta di un giorno `YYYY-MM-DD`: «Oggi», «Ieri», poi «giovedì 3 dicembre» (con l'anno se non è quello in corso). */
export function diaryDayLabel(dayKey: string, now: Date = new Date()): string {
  const today = todayInRome(now);
  if (dayKey === today) return 'Oggi';
  if (dayKey === shiftDay(today, -1)) return 'Ieri';
  const date = new Date(`${dayKey}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return dayKey;
  return (dayKey.slice(0, 4) === today.slice(0, 4) ? DAY_LABEL : DAY_LABEL_YEAR).format(date);
}

export function groupDiaryByDay(
  events: DiaryEvent[],
  now: Date = new Date(),
): Array<{ dayKey: string; label: string; events: DiaryEvent[] }> {
  const groups: Array<{ dayKey: string; label: string; events: DiaryEvent[] }> = [];
  for (const e of events) {
    const dayKey = diaryDayKey(e.at);
    const last = groups[groups.length - 1];
    if (last && last.dayKey === dayKey) last.events.push(e);
    else groups.push({ dayKey, label: diaryDayLabel(dayKey, now), events: [e] });
  }
  return groups;
}

const EUR = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });

export function diaryAmountLabel(cents: number | undefined): string {
  return typeof cents === 'number' && cents > 0 ? EUR.format(cents / 100) : '';
}
