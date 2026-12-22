// Classificatore deterministico "Checkout Non Recuperabili" vs "Abbandonati Recuperabili"
// e Motore Automatico di Recupero (massimo 7 giorni = 168 ore, 4 step su Email + WhatsApp).
import crypto from 'node:crypto';
import { formatShortDateForLocale, unsubscribeSignature } from '@/lib/attendeeEmail';
import {
  cleanCustomerFirstName,
  renderRecoveryMessages,
  type RecoveryStepId,
} from '@/lib/crmAbandonedRecoveryCopy';
import {
  addContactBlock,
  blockLevel,
  loadContactBlocks,
  readContactBlockLevel,
  strongerBlockLevel,
  type ContactBlockEffectiveLevel,
  type ContactBlocks,
} from '@/lib/crmConsent';
import {
  groupCustomerIdentities,
  listCustomerIndex,
  loadNoMergeTokens,
  readCustomerProfile,
  resolveCustomerIdForIdentity,
  updateCustomerProfile,
  type CrmCustomerIndexEntry,
  type CustomerIdentityGroup,
} from '@/lib/crmCustomer360';
import { customerIdForIdentity, normalizeCustomerEmail } from '@/lib/crmIdentity';
import type { CrmDatabase } from '@/lib/crmModel';
import { resolveCustomerRecoveryLocale } from '@/lib/crmRecoveryLocale';
import { readCrmDatabase } from '@/lib/crmStore';
import {
  enqueueWhatsappOutboxItem,
  isBlockedWhatsappRecipient,
  isPurchaseReceiptOutboxItem,
  normalizeWhatsappDigits,
  type WhatsappOutboxItem,
  type WhatsappOutboxOutcome,
} from '@/lib/crmWhatsappOutbox';
import { emailTransportProvider, isBlockedEmailRecipient, sendAttendeeEmail } from '@/lib/emailTransport';
import { parseEventDateToIso, todayInRome } from '@/lib/eventDateParse';
import { localePrefix, type LocaleCode } from '@/lib/i18n/locales';
import { createCartResumeToken, createOrderResumeToken } from '@/lib/single-pass/auth';
import { formatEurFromCents, resolveCatalogSku } from '@/lib/single-pass/catalog';
import { formatMinorCurrency } from '@/lib/single-pass/currency';
import {
  createCrmBlobJsonIfAbsent,
  deleteCrmBlob,
  getOrderById,
  listAllCartDrafts,
  listAllOrdersWithStats,
  listCrmBlobPaths,
  readCrmBlobJson,
  readIndexedOrderSummariesOnly,
  writeCrmBlobJson,
} from '@/lib/single-pass/store';
import { orderChatDigits } from '@/lib/single-pass/stripeExternalSales';
import type { AbandonedCartRecord, SinglePassOrder } from '@/lib/single-pass/types';

export type { RecoveryStepId };

export const RECOVERY_STATE_BLOB_PATH = 'crm/v1/abandoned-recovery-state.json';
export const RECOVERY_LOCK_BLOB_PATH = 'crm/v1/abandoned-recovery-lock.json';
/** Esiti WhatsApp riportati dal bot: un file per messaggio, così nessuna scrittura concorrente li cancella. */
export const RECOVERY_WA_OUTCOME_PREFIX = 'crm/v1/abandoned-recovery-wa-outcomes/';
/** Dopo 2 nuovi tentativi un canale fallito si considera chiuso (failed_final): niente invii all'infinito. */
export const RECOVERY_MAX_CHANNEL_RETRIES = 2;

/** Durata massima tassativa del flow di recupero: 7 giorni (168 ore). */
export const RECOVERY_MAX_DAYS = 7;
export const RECOVERY_MAX_WINDOW_MS = RECOVERY_MAX_DAYS * 24 * 60 * 60 * 1000;
/** Distanza minima tra due step inviati allo stesso contatto (20 ore). */
export const RECOVERY_MIN_COOLDOWN_MS = 20 * 60 * 60 * 1000;
/** Un giro con 8-10 email SMTP può superare i 90 s: il blocco dura 5 minuti e si rilascia a fine giro. */
const RECOVERY_LOCK_TTL_MS = 5 * 60_000;

export type RecoveryStepSpec = {
  id: RecoveryStepId;
  index: 1 | 2 | 3 | 4;
  minAgeHours: number;
  maxAgeHours: number;
  labelIt: string;
  shortTagIt: string;
};

export const RECOVERY_STEPS: readonly RecoveryStepSpec[] = [
  {
    id: 'step_1_1h',
    index: 1,
    minAgeHours: 1,
    maxAgeHours: 24,
    labelIt: 'Passo 1 (+1h) · Promemoria rapido e link 1-clic',
    shortTagIt: '+1h',
  },
  {
    id: 'step_2_24h',
    index: 2,
    minAgeHours: 24,
    maxAgeHours: 72,
    labelIt: 'Passo 2 (Giorno 1 · +24h) · Supporto Concierge e metodi pagamento',
    shortTagIt: '+24h',
  },
  {
    id: 'step_3_72h',
    index: 3,
    minAgeHours: 72,
    maxAgeHours: 144,
    labelIt: 'Passo 3 (Giorno 3 · +72h) · Disponibilità reale e conferma posti',
    shortTagIt: '+72h',
  },
  {
    id: 'step_4_144h',
    index: 4,
    minAgeHours: 144,
    maxAgeHours: 168,
    labelIt: 'Passo 4 (Giorno 6 · +144h) · Ultimo avviso prima della chiusura a 7gg',
    shortTagIt: '+6gg',
  },
] as const;

export type UnrecoverableReason =
  | 'missing_contact'
  | 'already_converted'
  | 'superseded_duplicate'
  | 'past_event'
  | 'window_7d_expired'
  | 'technical_test'
  | 'cancelled_or_opted_out'
  | 'do_not_contact'
  | 'suspected_abuse';

export const UNRECOVERABLE_REASON_META: Record<
  UnrecoverableReason,
  { labelIt: string; shortIt: string; badgeCls: string; descriptionIt: string }
> = {
  missing_contact: {
    labelIt: 'Senza email né WhatsApp validi',
    shortIt: 'Senza recapito',
    badgeCls: 'bg-zinc-600 text-white',
    descriptionIt: 'Visitatore uscito prima di inserire un numero WhatsApp o un indirizzo email reale.',
  },
  already_converted: {
    labelIt: 'Cliente già pagante su altro ordine',
    shortIt: 'Già acquistato',
    badgeCls: 'bg-emerald-500/85 text-[#050505]',
    descriptionIt: 'Lo stesso contatto (email o WhatsApp) risulta già confermato e pagato in un ordine valido.',
  },
  superseded_duplicate: {
    labelIt: 'Sostituito da checkout più recente',
    shortIt: 'Duplicato superato',
    badgeCls: 'bg-sky-400/85 text-[#050505]',
    descriptionIt: 'Lo stesso cliente ha generato un tentativo più recente: solo l\'ultimo resta nel flow attivo.',
  },
  past_event: {
    labelIt: 'Data evento già trascorsa',
    shortIt: 'Evento passato',
    badgeCls: 'bg-orange-400/90 text-[#050505]',
    descriptionIt: 'La serata richiesta appartiene a una data già trascorsa nel fuso di Milano.',
  },
  window_7d_expired: {
    labelIt: 'Finestra massima di 7 giorni conclusa',
    shortIt: 'Oltre 7 giorni',
    badgeCls: 'bg-purple-400/90 text-[#050505]',
    descriptionIt: 'Superato il limite massimo di 7 giorni (168 ore) dall\'abbandono senza pagamento.',
  },
  suspected_abuse: {
    labelIt: 'Contatti sospetti (stessa connessione)',
    shortIt: 'Sospetto',
    badgeCls: 'bg-red-700 text-white',
    descriptionIt:
      'Dalla stessa connessione sono arrivati carrelli o ordini con troppi contatti diversi: probabile inserimento di email o numeri altrui. Nessun recupero automatico; se è un cliente vero, scrivigli a mano.',
  },
  technical_test: {
    labelIt: 'Prova tecnica interna',
    shortIt: 'Prova tecnica',
    badgeCls: 'bg-zinc-500 text-white',
    descriptionIt: 'Sessione di test interna (es. PROVA TECNICA - non pagare) esclusa dai conteggi commerciali.',
  },
  cancelled_or_opted_out: {
    labelIt: 'Annullato o disiscritto dai solleciti',
    shortIt: 'Annullato / Disiscritto',
    badgeCls: 'bg-rose-400/90 text-[#050505]',
    descriptionIt: 'Ordine annullato, segnato manualmente non recuperabile o contatto disiscritto su tutti i canali.',
  },
  do_not_contact: {
    labelIt: 'Contatto bloccato nel registro',
    shortIt: 'Da non contattare',
    badgeCls: 'bg-rose-600 text-white',
    descriptionIt: 'Un recapito di questa persona è nel registro dei blocchi (senza solleciti o mai contattare): nessun sollecito parte.',
  },
};

export type RecoveryChannelOutcome =
  | 'sent'
  | 'queued'
  | 'failed'
  | 'dry_run'
  | 'skipped_no_channel'
  | 'skipped_opted_out'
  | 'skipped_concierge_15m'
  | 'skipped_window'
  | 'skipped_catchup'
  /** Il bot non ha inviato di proposito (senza solleciti, escluso, chat recente, già pagato, scaduto). */
  | 'skipped_by_bot'
  /** Fallito anche dopo i tentativi ammessi: lo step non viene più ripetuto su questo canale. */
  | 'failed_final';

export type RecoveryStepExecution = {
  stepId: RecoveryStepId;
  at: string;
  emailOutcome: RecoveryChannelOutcome;
  emailTo?: string;
  emailError?: string | null;
  whatsappOutcome: RecoveryChannelOutcome;
  whatsappTo?: string;
  whatsappOutboxId?: string | null;
  whatsappError?: string | null;
  /** Quante volte lo step è stato ripetuto per un canale fallito. */
  retries?: number;
};

export type RecoveryRecordState = {
  targetKey: string;
  kind: 'order' | 'cart';
  targetId: string;
  customerKey: string;
  paused?: boolean;
  markedUnrecoverable?: boolean;
  manualReason?: string | null;
  steps: Partial<Record<RecoveryStepId, RecoveryStepExecution>>;
  recoveredOrderId?: string | null;
  recoveredAt?: string | null;
  completedAt?: string | null;
  lastStepSentAt?: string | null;
  lastEvaluatedAt?: string | null;
};

export type AbandonedRecoveryRunSummary = {
  at: string;
  trigger: string;
  dryRun: boolean;
  evaluatedRecoverable: number;
  dueCount: number;
  emailsSent: number;
  emailsDryRun: number;
  whatsappQueued: number;
  newlyRecovered: number;
  skippedCooldownOrWindow: number;
  errors: number;
};

export type AbandonedRecoveryStateDoc = {
  version: 1;
  updatedAt: string;
  records: Record<string, RecoveryRecordState>;
  optedOutEmails: Record<string, string>;
  optedOutPhones: Record<string, string>;
  lastRunAt?: string | null;
  lastRunSummary?: AbandonedRecoveryRunSummary | null;
  /** Avviso dell'ultimo giro non eseguito (es. ordini non leggibili); null dopo un giro riuscito. */
  lastRunWarning?: string | null;
};

export type ClassifiedAbandonedEntry = (
  | { kind: 'order'; order: SinglePassOrder; targetId: string }
  | { kind: 'cart'; cart: AbandonedCartRecord; targetId: string }
) & {
  targetKey: string;
  isPaymentFailedOrder: boolean;
  referenceAt: string;
  ageHours: number;
  remainingHoursIn7d: number;
  totalCents: number;
  subtotalBaseCents: number;
  feeCents: number;
  validEmail: string;
  validPhoneDigits: string;
  emailOptedOut: boolean;
  phoneOptedOut: boolean;
  canSendEmail: boolean;
  canSendWhatsapp: boolean;
  eventDatesIso: string[];
  customerIdentityKey: string;
  recoverable: boolean;
  unrecoverableReason: UnrecoverableReason | null;
  supersededByTargetKey?: string | null;
  convertedByOrderId?: string | null;
  flowState: RecoveryRecordState | null;
  completedStepsCount: number;
  lastSentStep: RecoveryStepId | null;
  nextStepSpec: RecoveryStepSpec | null;
  nextStepDueAtIso: string | null;
  isDueNow: boolean;
};

export type EcommerceRecoveryClassification = {
  /** Abbandonati non-payment_failed realmente recuperabili entro 7 giorni (sezione vista=abandoned). */
  recoverableAbandoned: ClassifiedAbandonedEntry[];
  /** Ordini payment_failed recuperabili entro 7 giorni (mostrati in vista=failed ma inclusi nel Flow 7gg). */
  recoverableFailedOrders: ClassifiedAbandonedEntry[];
  /** Tutti i candidati arruolati nel Flow 7gg (recoverableAbandoned + recoverableFailedOrders). */
  allFlowCandidates: ClassifiedAbandonedEntry[];
  /** Checkout e carrelli NON recuperabili (sezione separata vista=unrecoverable, esclude payment_failed già in vista=failed). */
  unrecoverableAbandoned: ClassifiedAbandonedEntry[];
  /** Eventuali payment_failed non più recuperabili (restano visibili in vista=failed con nota diagnostica). */
  unrecoverableFailedOrders: ClassifiedAbandonedEntry[];
  byTargetKey: Map<string, ClassifiedAbandonedEntry>;
  unrecoverableCountsByReason: Record<UnrecoverableReason, { count: number; totalCents: number }>;
  metrics: {
    recoverableCount: number;
    recoverableCents: number;
    recoverableCheckoutsCount: number;
    recoverableCartsCount: number;
    unrecoverableCount: number;
    unrecoverableCents: number;
    unrecoverableCheckoutsCount: number;
    unrecoverableCartsCount: number;
    activeFlowsCount: number;
    pausedFlowsCount: number;
    totalStepsSentCount: number;
    totalEmailsSentCount: number;
    totalWhatsappSentOrQueuedCount: number;
    recoveredViaFlowCount: number;
    recoveredViaFlowCents: number;
  };
};

export function emptyRecoveryStateDoc(nowIso = new Date().toISOString()): AbandonedRecoveryStateDoc {
  return {
    version: 1,
    updatedAt: nowIso,
    records: {},
    optedOutEmails: {},
    optedOutPhones: {},
    lastRunAt: null,
    lastRunSummary: null,
  };
}

export async function readAbandonedRecoveryState(): Promise<AbandonedRecoveryStateDoc> {
  const doc = await readCrmBlobJson<AbandonedRecoveryStateDoc>(RECOVERY_STATE_BLOB_PATH);
  if (!doc || doc.version !== 1 || typeof doc.records !== 'object') {
    return emptyRecoveryStateDoc();
  }
  return {
    version: 1,
    updatedAt: doc.updatedAt || new Date().toISOString(),
    records: doc.records || {},
    optedOutEmails: doc.optedOutEmails || {},
    optedOutPhones: doc.optedOutPhones || {},
    lastRunAt: doc.lastRunAt || null,
    lastRunSummary: doc.lastRunSummary || null,
    lastRunWarning: doc.lastRunWarning || null,
  };
}

export async function writeAbandonedRecoveryState(doc: AbandonedRecoveryStateDoc): Promise<void> {
  doc.updatedAt = new Date().toISOString();
  await writeCrmBlobJson(RECOVERY_STATE_BLOB_PATH, doc);
}

export async function recordRecoveryEmailOptOut(rawEmail: string, nowIso = new Date().toISOString()): Promise<void> {
  const clean = normalizeCustomerEmail(rawEmail);
  if (!clean) return;
  // Dal 6 dic 2026 la disiscrizione vive nel registro dei blocchi: `optedOutEmails` si legge ancora
  // ma non si scrive più (niente riscritture dello stato del recupero fuori dal giro).
  void nowIso;
  await addContactBlock({ email: clean, level: 'noReminders', source: 'unsubscribe-link' });
}

/** Vero se esiste il segreto con cui firmare i link di disiscrizione nuovi (non il ripiego). */
export function recoveryUnsubscribeSecretConfigured(): boolean {
  try {
    unsubscribeSignature('abn:check');
    return true;
  } catch {
    return false;
  }
}

export function buildRecoveryUnsubscribeUrl(email: string, locale: string, siteOrigin?: string): string {
  const clean = normalizeCustomerEmail(email);
  const contactToken = `abn:${clean}`;
  const base = (siteOrigin || process.env.APP_URL || 'https://nightlifemilan.com').replace(/\/+$/, '');
  try {
    const sig = unsubscribeSignature(contactToken);
    return `${base}/api/crm/email-unsubscribe?c=${encodeURIComponent(contactToken)}&l=${encodeURIComponent(locale || 'en')}&t=${sig}`;
  } catch {
    const fallbackSecret =
      (process.env.SINGLE_PASS_AUTH_SECRET || '').trim() ||
      (process.env.BLOB_READ_WRITE_TOKEN || '').trim() ||
      'nlm-recovery-unsubscribe';
    const sig = crypto.createHmac('sha256', fallbackSecret).update(contactToken).digest('hex').slice(0, 32);
    return `${base}/api/crm/email-unsubscribe?c=${encodeURIComponent(contactToken)}&l=${encodeURIComponent(locale || 'en')}&t=${sig}&m=fb`;
  }
}

export function verifyFallbackUnsubscribeSig(contactToken: string, providedSig: string): boolean {
  const fallbackSecret =
    (process.env.SINGLE_PASS_AUTH_SECRET || '').trim() ||
    (process.env.BLOB_READ_WRITE_TOKEN || '').trim() ||
    'nlm-recovery-unsubscribe';
  const expected = crypto.createHmac('sha256', fallbackSecret).update(contactToken).digest('hex').slice(0, 32);
  if (expected.length !== providedSig.length) return false;
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(providedSig));
}

export function targetKeyForOrder(orderId: string): string {
  return `ord:${orderId.trim().toUpperCase()}`;
}

export function targetKeyForCart(cartSessionId: string): string {
  return `cart:${cartSessionId.trim().toLowerCase()}`;
}

function isTechnicalTestRecord(
  fullName: string | undefined,
  email: string | undefined,
  totalCents: number,
  texts: string[],
): boolean {
  const joined = texts.join(' | ').toLowerCase();
  if (/\bprova\s+tecnica\b|\bnon\s+pagare\b|\btest\s+tecnico\b|\bdummy\s+test\b/i.test(joined)) {
    return true;
  }
  const cleanName = (fullName || '').trim().toLowerCase();
  if ((cleanName === 'prova' || cleanName === 'test') && totalCents <= 200) {
    return true;
  }
  const cleanEmail = (email || '').trim().toLowerCase();
  if (/@example\.(com|org|net)$|^test@nightlifemilan\.com$/i.test(cleanEmail)) {
    return true;
  }
  return false;
}

function extractRecordEventDates(
  createdAtIso: string,
  explicitEventDate: string | null | undefined,
  items: Array<{ eventDate?: string; eventDateLabel?: string; title?: string; venueName?: string; eventSlug?: string }>,
): string[] {
  const refDate = new Date(Date.parse(createdAtIso) || Date.now());
  const found = new Set<string>();

  if (explicitEventDate) {
    const parsed = parseEventDateToIso(explicitEventDate, refDate);
    if (parsed) found.add(parsed);
  }

  for (const item of items) {
    let itemDate: string | null = null;
    for (const candidate of [item.eventDate, item.eventDateLabel, item.title, item.venueName, item.eventSlug]) {
      if (!candidate) continue;
      const parsed = parseEventDateToIso(candidate, refDate);
      if (parsed) {
        itemDate = parsed;
        break;
      }
    }
    if (itemDate) found.add(itemDate);
  }

  return Array.from(found).sort();
}

/**
 * A Milano una serata club della data YYYY-MM-DD dura fino alle 05:30 del mattino successivo:
 * consideriamo quindi una data evento "già trascorsa" usando l'orologio traslato di -6 ore su Europe/Rome.
 */
export function effectiveNightlifeDateInRome(now: Date = new Date()): string {
  const shifted = new Date(now.getTime() - 6 * 60 * 60 * 1000);
  return todayInRome(shifted);
}

export function romeHourMinute(now: Date = new Date()): { hour: number; minute: number } {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Rome',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === 'hour')?.value || '0') % 24;
  const minute = Number(parts.find((p) => p.type === 'minute')?.value || '0');
  return { hour, minute };
}

export function isWithinEmailSendWindow(now: Date = new Date()): boolean {
  const { hour, minute } = romeHourMinute(now);
  const totalMin = hour * 60 + minute;
  return totalMin >= 9 * 60 && totalMin <= 21 * 60 + 30;
}

/** Regola di Luigi: invii automatici WhatsApp solo in fascia diurna 10:00 - 19:30 ora di Milano. */
export function isWithinWhatsappSendWindow(now: Date = new Date()): boolean {
  const { hour, minute } = romeHourMinute(now);
  const totalMin = hour * 60 + minute;
  return totalMin >= 10 * 60 && totalMin <= 19 * 60 + 30;
}

const EMAIL_DONE_OUTCOMES = new Set<RecoveryChannelOutcome>([
  'sent',
  'dry_run',
  'skipped_no_channel',
  'skipped_opted_out',
  'skipped_catchup',
  'skipped_by_bot',
  'failed_final',
]);
const WHATSAPP_DONE_OUTCOMES = new Set<RecoveryChannelOutcome>([
  'sent',
  'queued',
  'dry_run',
  'skipped_no_channel',
  'skipped_opted_out',
  'skipped_concierge_15m',
  'skipped_catchup',
  'skipped_by_bot',
  'failed_final',
]);

/** Il canale email di questo step è chiuso (inviato, saltato di proposito o fallito in modo definitivo). */
export function recoveryEmailChannelDone(exec: RecoveryStepExecution | undefined): boolean {
  return Boolean(exec && EMAIL_DONE_OUTCOMES.has(exec.emailOutcome));
}

/** Il canale WhatsApp di questo step è chiuso (in coda conta come chiuso: l'esito arriva dal bot). */
export function recoveryWhatsappChannelDone(exec: RecoveryStepExecution | undefined): boolean {
  return Boolean(exec && WHATSAPP_DONE_OUTCOMES.has(exec.whatsappOutcome));
}

function stepWasDeliveredOrHandled(exec: RecoveryStepExecution | undefined): boolean {
  if (!exec) return false;
  if ((exec.retries || 0) >= RECOVERY_MAX_CHANNEL_RETRIES) return true;
  return (
    recoveryEmailChannelDone(exec) &&
    recoveryWhatsappChannelDone(exec) &&
    (exec.emailOutcome !== 'skipped_catchup' || exec.whatsappOutcome !== 'skipped_catchup')
  );
}

function stepWasProcessed(exec: RecoveryStepExecution | undefined): boolean {
  if (!exec) return false;
  if (exec.emailOutcome === 'skipped_catchup' && exec.whatsappOutcome === 'skipped_catchup') {
    return true;
  }
  return stepWasDeliveredOrHandled(exec);
}

/**
 * Oltre questo numero di contatti diversi dalla stessa connessione (impronta IP
 * scritta dal server) i carrelli e gli ordini non ricevono recuperi automatici:
 * chi inserisce in serie email o numeri di altre persone non deve poter far
 * scrivere a sconosciuti dal sito o dal numero del Concierge.
 */
export const RECOVERY_MAX_CONTACTS_PER_CLIENT_IP = 3;

export function findSuspiciousClientIpHashes(
  records: ReadonlyArray<{
    attribution?: { clientIpHash?: string } | null;
    customer?: { email?: string; whatsapp?: string } | null;
  }>,
  maxContacts = RECOVERY_MAX_CONTACTS_PER_CLIENT_IP,
): Set<string> {
  const contactsByIp = new Map<string, Set<string>>();
  for (const r of records) {
    const ipHash = r.attribution?.clientIpHash;
    if (!ipHash) continue;
    const email = normalizeCustomerEmail(r.customer?.email || '');
    const phone = normalizeWhatsappDigits(r.customer?.whatsapp);
    if (!email && !phone) continue;
    const set = contactsByIp.get(ipHash) || new Set<string>();
    // Una persona = la sua email o il suo numero: chi corregge un refuso non va in sospetto
    // finché resta entro la soglia.
    set.add(email ? `e:${email}` : `p:${phone}`);
    contactsByIp.set(ipHash, set);
  }
  const out = new Set<string>();
  for (const [ipHash, set] of contactsByIp) {
    if (set.size > maxContacts) out.add(ipHash);
  }
  return out;
}

export function classifyEcommerceRecovery(input: {
  orders: SinglePassOrder[];
  carts: AbandonedCartRecord[];
  crmDatabase?: CrmDatabase | null;
  recoveryState?: AbandonedRecoveryStateDoc | null;
  now?: Date;
  /** Registro dei blocchi: chi ha un recapito bloccato (anche nel suo gruppo identità) non è recuperabile. */
  contactBlocks?: ContactBlocks | null;
  /** Profili salvati: servono a riconoscere la stessa persona con email o telefoni diversi. */
  profiles?: CrmCustomerIndexEntry[] | null;
  noMergeTokens?: ReadonlySet<string>;
}): EcommerceRecoveryClassification {
  const now = input.now || new Date();
  const nowMs = now.getTime();
  const nightlifeTodayIso = effectiveNightlifeDateInRome(now);
  const stateDoc = input.recoveryState || emptyRecoveryStateDoc(now.toISOString());
  const suspiciousClientIps = findSuspiciousClientIpHashes([...input.orders, ...input.carts]);

  // 1. Build set of opted-out emails & phones
  const optedOutEmails = new Set<string>(
    Object.keys(stateDoc.optedOutEmails || {}).map((e) => normalizeCustomerEmail(e)).filter(Boolean),
  );
  const optedOutPhones = new Set<string>(
    Object.keys(stateDoc.optedOutPhones || {}).map((p) => normalizeWhatsappDigits(p)).filter(Boolean),
  );
  if (input.crmDatabase?.contacts) {
    for (const c of Object.values(input.crmDatabase.contacts)) {
      if (c.emailMarketing?.status === 'opted_out' && c.email) {
        const em = normalizeCustomerEmail(c.email);
        if (em) optedOutEmails.add(em);
      }
      if (c.whatsappMarketing?.status === 'opted_out' && c.phone) {
        const ph = normalizeWhatsappDigits(c.phone);
        if (ph) optedOutPhones.add(ph);
      }
    }
  }

  // 2. Map paid orders by normalized email and phone
  const paidOrderByEmail = new Map<string, string>();
  const paidOrderByPhone = new Map<string, string>();
  const paidOrdersById = new Map<string, SinglePassOrder>();
  for (const o of input.orders) {
    if (o.status !== 'paid') continue;
    paidOrdersById.set(o.id, o);
    const em = normalizeCustomerEmail(o.customer?.email);
    const ph = normalizeWhatsappDigits(o.customer?.whatsapp);
    if (em && !paidOrderByEmail.has(em)) paidOrderByEmail.set(em, o.id);
    // Anche la chat da cui è partito il pagamento: chi paga può avere un numero suo (un amico).
    for (const digits of [ph, normalizeWhatsappDigits(orderChatDigits(o))]) {
      if (digits && !isBlockedWhatsappRecipient(digits) && !paidOrderByPhone.has(digits)) {
        paidOrderByPhone.set(digits, o.id);
      }
    }
  }

  // 2b. Gruppi identità (stessa persona con email o telefoni diversi): il «già pagato» e i blocchi
  // valgono per tutto il gruppo. I recapiti segnaposto non uniscono nessuno, come sopra.
  const cleanGroupEmail = (raw: string | null | undefined) =>
    !isBlockedEmailRecipient(raw || '') ? normalizeCustomerEmail(raw) : '';
  const cleanGroupPhone = (raw: string | null | undefined) => {
    const digits = normalizeWhatsappDigits(raw);
    return isBlockedWhatsappRecipient(digits) ? '' : digits;
  };
  const identityGroups = groupCustomerIdentities(
    input.orders.map((o) => ({
      id: o.id,
      email: cleanGroupEmail(o.customer?.email),
      whatsapp: cleanGroupPhone(o.customer?.whatsapp),
      createdAt: o.createdAt,
    })),
    input.carts.map((c) => ({
      cartSessionId: c.cartSessionId,
      createdAt: c.createdAt,
      customer: c.customer
        ? { ...c.customer, email: cleanGroupEmail(c.customer.email), whatsapp: cleanGroupPhone(c.customer.whatsapp) }
        : undefined,
    })),
    (input.profiles || []).map((p) => ({
      id: p.id,
      createdAt: p.createdAt,
      emails: (p.emails || []).map(cleanGroupEmail).filter(Boolean),
      phones: (p.phones || []).map(cleanGroupPhone).filter(Boolean),
    })),
    input.noMergeTokens,
  );
  const groupByToken = new Map<string, CustomerIdentityGroup>();
  const paidOrderByGroup = new Map<CustomerIdentityGroup, string>();
  for (const g of identityGroups) {
    for (const em of g.emails) if (em && !input.noMergeTokens?.has(`e:${em}`)) groupByToken.set(`e:${em}`, g);
    for (const ph of g.phones) if (ph && !input.noMergeTokens?.has(`p:${ph}`)) groupByToken.set(`p:${ph}`, g);
    const paidId =
      g.orderIds.find((id) => paidOrdersById.has(id)) || g.phones.map((ph) => paidOrderByPhone.get(ph)).find(Boolean);
    if (paidId) paidOrderByGroup.set(g, paidId);
  }
  const identityFacts = (
    validEmail: string,
    validPhoneDigits: string,
    rawEmail: string,
    rawDigits: string,
  ): { paidOrderId: string | null; blocked: ContactBlockEffectiveLevel } => {
    const groups = [
      validEmail ? groupByToken.get(`e:${validEmail}`) : undefined,
      validPhoneDigits ? groupByToken.get(`p:${validPhoneDigits}`) : undefined,
    ].filter((g): g is CustomerIdentityGroup => Boolean(g));
    let paidOrderId: string | null = null;
    for (const g of groups) paidOrderId = paidOrderId || paidOrderByGroup.get(g) || null;
    let blocked: ContactBlockEffectiveLevel = 'none';
    if (input.contactBlocks) {
      const emails = new Set([rawEmail.trim().toLowerCase(), ...groups.flatMap((g) => g.emails)]);
      const phones = new Set([rawDigits, ...groups.flatMap((g) => g.phones)]);
      for (const email of emails) if (email) blocked = strongerBlockLevel(blocked, blockLevel(input.contactBlocks, { email }));
      for (const phone of phones) if (phone) blocked = strongerBlockLevel(blocked, blockLevel(input.contactBlocks, { phone }));
    }
    return { paidOrderId, blocked };
  };

  // 3. Build raw candidate list (all non-paid orders + all active pre-checkout carts)
  type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
  type DraftEntry = DistributiveOmit<
    ClassifiedAbandonedEntry,
    | 'recoverable'
    | 'unrecoverableReason'
    | 'supersededByTargetKey'
    | 'nextStepSpec'
    | 'nextStepDueAtIso'
    | 'isDueNow'
  > & {
    prelimReason: UnrecoverableReason | null;
  };

  const drafts: DraftEntry[] = [];

  for (const o of input.orders) {
    if (o.status === 'paid' || (o.status === 'cancelled' && Boolean(o.paidAt))) continue;
    const targetKey = targetKeyForOrder(o.id);
    const rawEmail = o.customer?.email || '';
    const validEmail = !isBlockedEmailRecipient(rawEmail) ? normalizeCustomerEmail(rawEmail) : '';
    const rawDigits = normalizeWhatsappDigits(o.customer?.whatsapp);
    const validPhoneDigits = !isBlockedWhatsappRecipient(rawDigits) ? rawDigits : '';
    const emailOptedOut = Boolean(validEmail && optedOutEmails.has(validEmail));
    const phoneOptedOut = Boolean(validPhoneDigits && optedOutPhones.has(validPhoneDigits));
    const canSendEmail = Boolean(validEmail && !emailOptedOut);
    const canSendWhatsapp = Boolean(validPhoneDigits && !phoneOptedOut);

    const refIso = o.createdAt || o.updatedAt;
    const refMs = Date.parse(refIso) || nowMs;
    const ageMs = Math.max(0, nowMs - refMs);
    const ageHours = ageMs / (3600 * 1000);
    const remainingHoursIn7d = Math.max(0, (RECOVERY_MAX_WINDOW_MS - ageMs) / (3600 * 1000));
    const eventDatesIso = extractRecordEventDates(refIso, o.eventDate, o.items);
    const customerIdentityKey = customerIdForIdentity(validEmail, validPhoneDigits, o.id);
    const flowState = stateDoc.records[targetKey] || null;

    const facts = identityFacts(validEmail, validPhoneDigits, rawEmail, rawDigits);
    const convertedByOrderId =
      (validEmail && paidOrderByEmail.get(validEmail)) ||
      (validPhoneDigits && paidOrderByPhone.get(validPhoneDigits)) ||
      facts.paidOrderId ||
      null;

    const texts = [
      o.customer?.fullName || '',
      ...o.items.flatMap((i) => [i.venueName || '', i.title || '']),
    ];

    let prelimReason: UnrecoverableReason | null = null;
    if (isTechnicalTestRecord(o.customer?.fullName, rawEmail, o.totalCents, texts)) {
      prelimReason = 'technical_test';
    } else if (convertedByOrderId) {
      prelimReason = 'already_converted';
    } else if (facts.blocked !== 'none') {
      prelimReason = 'do_not_contact';
    } else if (o.attribution?.clientIpHash && suspiciousClientIps.has(o.attribution.clientIpHash)) {
      prelimReason = 'suspected_abuse';
    } else if (!validEmail && !validPhoneDigits) {
      prelimReason = 'missing_contact';
    } else if (
      o.status === 'cancelled' ||
      flowState?.markedUnrecoverable ||
      (!canSendEmail && !canSendWhatsapp)
    ) {
      prelimReason = 'cancelled_or_opted_out';
    } else if (
      eventDatesIso.length > 0 &&
      eventDatesIso.every((d) => d < nightlifeTodayIso)
    ) {
      prelimReason = 'past_event';
    } else if (ageMs > RECOVERY_MAX_WINDOW_MS) {
      prelimReason = 'window_7d_expired';
    }

    const sentStepIds = RECOVERY_STEPS.map((s) => s.id).filter((id) =>
      stepWasDeliveredOrHandled(flowState?.steps?.[id]),
    );

    drafts.push({
      kind: 'order',
      order: o,
      targetId: o.id,
      targetKey,
      isPaymentFailedOrder: o.status === 'payment_failed',
      referenceAt: refIso,
      ageHours,
      remainingHoursIn7d,
      totalCents: o.totalCents,
      subtotalBaseCents: o.subtotalBaseCents,
      feeCents: o.feeCents,
      validEmail,
      validPhoneDigits,
      emailOptedOut,
      phoneOptedOut,
      canSendEmail,
      canSendWhatsapp,
      eventDatesIso,
      customerIdentityKey,
      convertedByOrderId,
      flowState,
      completedStepsCount: sentStepIds.length,
      lastSentStep: sentStepIds.length > 0 ? sentStepIds[sentStepIds.length - 1] : null,
      prelimReason,
    });
  }

  for (const c of input.carts) {
    if (c.convertedOrderId || c.clearedAt || c.items.length === 0) continue;
    const targetKey = targetKeyForCart(c.cartSessionId);
    const rawEmail = c.customer?.email || '';
    const validEmail = !isBlockedEmailRecipient(rawEmail) ? normalizeCustomerEmail(rawEmail) : '';
    const rawDigits = normalizeWhatsappDigits(c.customer?.whatsapp);
    const validPhoneDigits = !isBlockedWhatsappRecipient(rawDigits) ? rawDigits : '';
    const emailOptedOut = Boolean(validEmail && optedOutEmails.has(validEmail));
    const phoneOptedOut = Boolean(validPhoneDigits && optedOutPhones.has(validPhoneDigits));
    const canSendEmail = Boolean(validEmail && !emailOptedOut);
    const canSendWhatsapp = Boolean(validPhoneDigits && !phoneOptedOut);

    const refIso = c.updatedAt || c.createdAt;
    const refMs = Date.parse(refIso) || nowMs;
    const ageMs = Math.max(0, nowMs - refMs);
    const ageHours = ageMs / (3600 * 1000);
    const remainingHoursIn7d = Math.max(0, (RECOVERY_MAX_WINDOW_MS - ageMs) / (3600 * 1000));
    const eventDatesIso = extractRecordEventDates(refIso, undefined, c.items);
    const customerIdentityKey = customerIdForIdentity(validEmail, validPhoneDigits, c.cartSessionId);
    const flowState = stateDoc.records[targetKey] || null;

    const facts = identityFacts(validEmail, validPhoneDigits, rawEmail, rawDigits);
    const convertedByOrderId =
      (validEmail && paidOrderByEmail.get(validEmail)) ||
      (validPhoneDigits && paidOrderByPhone.get(validPhoneDigits)) ||
      facts.paidOrderId ||
      null;

    const texts = [
      c.customer?.fullName || '',
      c.itemSummary || '',
      ...c.items.flatMap((i) => [i.venueName || '', i.title || '']),
    ];

    let prelimReason: UnrecoverableReason | null = null;
    if (isTechnicalTestRecord(c.customer?.fullName, rawEmail, c.totalCents, texts)) {
      prelimReason = 'technical_test';
    } else if (convertedByOrderId) {
      prelimReason = 'already_converted';
    } else if (facts.blocked !== 'none') {
      prelimReason = 'do_not_contact';
    } else if (c.attribution?.clientIpHash && suspiciousClientIps.has(c.attribution.clientIpHash)) {
      prelimReason = 'suspected_abuse';
    } else if (!validEmail && !validPhoneDigits) {
      prelimReason = 'missing_contact';
    } else if (flowState?.markedUnrecoverable || (!canSendEmail && !canSendWhatsapp)) {
      prelimReason = 'cancelled_or_opted_out';
    } else if (
      eventDatesIso.length > 0 &&
      eventDatesIso.every((d) => d < nightlifeTodayIso)
    ) {
      prelimReason = 'past_event';
    } else if (ageMs > RECOVERY_MAX_WINDOW_MS) {
      prelimReason = 'window_7d_expired';
    }

    const sentStepIds = RECOVERY_STEPS.map((s) => s.id).filter((id) =>
      stepWasDeliveredOrHandled(flowState?.steps?.[id]),
    );

    drafts.push({
      kind: 'cart',
      cart: c,
      targetId: c.cartSessionId,
      targetKey,
      isPaymentFailedOrder: false,
      referenceAt: refIso,
      ageHours,
      remainingHoursIn7d,
      totalCents: c.totalCents,
      subtotalBaseCents: c.subtotalBaseCents,
      feeCents: c.feeCents,
      validEmail,
      validPhoneDigits,
      emailOptedOut,
      phoneOptedOut,
      canSendEmail,
      canSendWhatsapp,
      eventDatesIso,
      customerIdentityKey,
      convertedByOrderId,
      flowState,
      completedStepsCount: sentStepIds.length,
      lastSentStep: sentStepIds.length > 0 ? sentStepIds[sentStepIds.length - 1] : null,
      prelimReason,
    });
  }

  // 4. Deduplicate multiple active checkouts/carts from the same contact (Union-Find over email & phone)
  const parent = new Map<string, string>();
  const find = (x: string): string => {
    let cur = x;
    while (parent.has(cur) && parent.get(cur) !== cur) {
      cur = parent.get(cur)!;
    }
    return cur;
  };
  const union = (a: string, b: string) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent.set(rb, ra);
  };

  const activeDrafts = drafts.filter((d) => d.prelimReason === null);
  const tokenOwner = new Map<string, string>();
  for (const d of activeDrafts) {
    parent.set(d.targetKey, d.targetKey);
    const tokens: string[] = [];
    if (d.validEmail) tokens.push(`e:${d.validEmail}`);
    if (d.validPhoneDigits) tokens.push(`p:${d.validPhoneDigits}`);
    for (const tk of tokens) {
      const prev = tokenOwner.get(tk);
      if (prev) union(prev, d.targetKey);
      else tokenOwner.set(tk, d.targetKey);
    }
  }

  const groups = new Map<string, DraftEntry[]>();
  for (const d of activeDrafts) {
    const root = find(d.targetKey);
    const arr = groups.get(root) || [];
    arr.push(d);
    groups.set(root, arr);
  }

  const supersededMap = new Map<string, string>();
  for (const arr of groups.values()) {
    if (arr.length <= 1) continue;
    // Prefer submitted order over cart draft, and most recent referenceAt (tie-break: both channels > single channel)
    arr.sort((a, b) => {
      const aOrd = a.kind === 'order' ? 1 : 0;
      const bOrd = b.kind === 'order' ? 1 : 0;
      if (aOrd !== bOrd) return bOrd - aOrd;
      const aTime = Date.parse(a.referenceAt) || 0;
      const bTime = Date.parse(b.referenceAt) || 0;
      if (Math.abs(bTime - aTime) > 5 * 60 * 1000) return bTime - aTime;
      const aCh = (a.canSendEmail ? 1 : 0) + (a.canSendWhatsapp ? 1 : 0);
      const bCh = (b.canSendEmail ? 1 : 0) + (b.canSendWhatsapp ? 1 : 0);
      if (aCh !== bCh) return bCh - aCh;
      return bTime - aTime;
    });
    const winner = arr[0];
    for (let i = 1; i < arr.length; i += 1) {
      supersededMap.set(arr[i].targetKey, winner.targetKey);
    }
  }

  // 5. Finalize entries and next-step scheduling
  const unrecoverableCountsByReason: Record<UnrecoverableReason, { count: number; totalCents: number }> = {
    missing_contact: { count: 0, totalCents: 0 },
    already_converted: { count: 0, totalCents: 0 },
    superseded_duplicate: { count: 0, totalCents: 0 },
    past_event: { count: 0, totalCents: 0 },
    window_7d_expired: { count: 0, totalCents: 0 },
    technical_test: { count: 0, totalCents: 0 },
    cancelled_or_opted_out: { count: 0, totalCents: 0 },
    do_not_contact: { count: 0, totalCents: 0 },
    suspected_abuse: { count: 0, totalCents: 0 },
  };

  const recoverableAbandoned: ClassifiedAbandonedEntry[] = [];
  const recoverableFailedOrders: ClassifiedAbandonedEntry[] = [];
  const unrecoverableAbandoned: ClassifiedAbandonedEntry[] = [];
  const unrecoverableFailedOrders: ClassifiedAbandonedEntry[] = [];
  const byTargetKey = new Map<string, ClassifiedAbandonedEntry>();

  for (const d of drafts) {
    const supersededBy = supersededMap.get(d.targetKey) || null;
    const unrecoverableReason: UnrecoverableReason | null =
      d.prelimReason || (supersededBy ? 'superseded_duplicate' : null);
    const recoverable = unrecoverableReason === null;

    let nextStepSpec: RecoveryStepSpec | null = null;
    let nextStepDueAtIso: string | null = null;
    let isDueNow = false;

    if (recoverable && !d.flowState?.paused) {
      const refMs = Date.parse(d.referenceAt) || nowMs;
      const lastSentMs = d.flowState?.lastStepSentAt ? Date.parse(d.flowState.lastStepSentAt) : 0;
      const cooldownEndMs = lastSentMs > 0 ? lastSentMs + RECOVERY_MIN_COOLDOWN_MS : 0;

      // Pick the current age-appropriate unprocessed step (smart catch-up: if age is 80h and 0 steps sent,
      // target step_3_72h directly rather than spamming step 1 + 2 + 3 back-to-back!)
      const unprocessed = RECOVERY_STEPS.filter((s) => !stepWasProcessed(d.flowState?.steps?.[s.id]));
      if (unprocessed.length > 0) {
        const matchingCurrentWindow = unprocessed.filter((s) => d.ageHours >= s.minAgeHours);
        if (matchingCurrentWindow.length > 0) {
          nextStepSpec = matchingCurrentWindow[matchingCurrentWindow.length - 1];
        } else {
          nextStepSpec = unprocessed[0];
        }
        const minStepMs = refMs + nextStepSpec.minAgeHours * 3600 * 1000;
        const effectiveDueMs = Math.max(minStepMs, cooldownEndMs);
        if (effectiveDueMs <= refMs + RECOVERY_MAX_WINDOW_MS) {
          nextStepDueAtIso = new Date(effectiveDueMs).toISOString();
          isDueNow = nowMs >= effectiveDueMs && d.ageHours <= RECOVERY_MAX_DAYS * 24;
        } else {
          nextStepSpec = null;
        }
      }
    }

    const entry: ClassifiedAbandonedEntry = {
      ...d,
      recoverable,
      unrecoverableReason,
      supersededByTargetKey: supersededBy,
      nextStepSpec,
      nextStepDueAtIso,
      isDueNow,
    };
    byTargetKey.set(entry.targetKey, entry);

    if (entry.isPaymentFailedOrder) {
      if (recoverable) recoverableFailedOrders.push(entry);
      else unrecoverableFailedOrders.push(entry);
    } else if (recoverable) {
      recoverableAbandoned.push(entry);
    } else {
      unrecoverableAbandoned.push(entry);
      if (unrecoverableReason) {
        unrecoverableCountsByReason[unrecoverableReason].count += 1;
        unrecoverableCountsByReason[unrecoverableReason].totalCents += entry.totalCents;
      }
    }
  }

  // Sort newest first
  const sortNewest = (a: ClassifiedAbandonedEntry, b: ClassifiedAbandonedEntry) =>
    (Date.parse(b.referenceAt) || 0) - (Date.parse(a.referenceAt) || 0);
  recoverableAbandoned.sort(sortNewest);
  recoverableFailedOrders.sort(sortNewest);
  unrecoverableAbandoned.sort(sortNewest);
  unrecoverableFailedOrders.sort(sortNewest);

  const allFlowCandidates = [...recoverableAbandoned, ...recoverableFailedOrders].sort(sortNewest);

  // Metrics across flow state (including orders that already converted after receiving >=1 step!)
  let totalStepsSentCount = 0;
  let totalEmailsSentCount = 0;
  let totalWhatsappSentOrQueuedCount = 0;
  let recoveredViaFlowCount = 0;
  let recoveredViaFlowCents = 0;
  const countedRecoveredOrderIds = new Set<string>();

  for (const rec of Object.values(stateDoc.records)) {
    let hadRealStep = false;
    for (const s of RECOVERY_STEPS) {
      const ex = rec.steps?.[s.id];
      if (!ex) continue;
      const realEmail = ex.emailOutcome === 'sent' || ex.emailOutcome === 'dry_run';
      const realWa = ex.whatsappOutcome === 'sent' || ex.whatsappOutcome === 'queued' || ex.whatsappOutcome === 'dry_run';
      if (realEmail) totalEmailsSentCount += 1;
      if (realWa) totalWhatsappSentOrQueuedCount += 1;
      if (realEmail || realWa) {
        totalStepsSentCount += 1;
        hadRealStep = true;
      }
    }
    if (hadRealStep) {
      let paidOrd: SinglePassOrder | undefined;
      if (rec.recoveredOrderId && paidOrdersById.has(rec.recoveredOrderId)) {
        paidOrd = paidOrdersById.get(rec.recoveredOrderId);
      } else if (rec.kind === 'order' && paidOrdersById.has(rec.targetId)) {
        paidOrd = paidOrdersById.get(rec.targetId);
      } else {
        const clsEntry = byTargetKey.get(rec.targetKey);
        if (clsEntry?.convertedByOrderId && paidOrdersById.has(clsEntry.convertedByOrderId)) {
          paidOrd = paidOrdersById.get(clsEntry.convertedByOrderId);
        }
      }
      if (paidOrd && !countedRecoveredOrderIds.has(paidOrd.id)) {
        countedRecoveredOrderIds.add(paidOrd.id);
        recoveredViaFlowCount += 1;
        recoveredViaFlowCents += paidOrd.totalCents;
      }
    }
  }

  const activeFlowsCount = allFlowCandidates.filter((e) => !e.flowState?.paused).length;
  const pausedFlowsCount = allFlowCandidates.filter((e) => Boolean(e.flowState?.paused)).length;

  return {
    recoverableAbandoned,
    recoverableFailedOrders,
    allFlowCandidates,
    unrecoverableAbandoned,
    unrecoverableFailedOrders,
    byTargetKey,
    unrecoverableCountsByReason,
    metrics: {
      recoverableCount: recoverableAbandoned.length,
      recoverableCents: recoverableAbandoned.reduce((s, e) => s + e.totalCents, 0),
      recoverableCheckoutsCount: recoverableAbandoned.filter((e) => e.kind === 'order').length,
      recoverableCartsCount: recoverableAbandoned.filter((e) => e.kind === 'cart').length,
      unrecoverableCount: unrecoverableAbandoned.length,
      unrecoverableCents: unrecoverableAbandoned.reduce((s, e) => s + e.totalCents, 0),
      unrecoverableCheckoutsCount: unrecoverableAbandoned.filter((e) => e.kind === 'order').length,
      unrecoverableCartsCount: unrecoverableAbandoned.filter((e) => e.kind === 'cart').length,
      activeFlowsCount,
      pausedFlowsCount,
      totalStepsSentCount,
      totalEmailsSentCount,
      totalWhatsappSentOrQueuedCount,
      recoveredViaFlowCount,
      recoveredViaFlowCents,
    },
  };
}

/**
 * Un ordine non saldato e non fallito (checkout avviato / link scaduto / annullato senza pagamento)
 * classificato come non recuperabile va nascosto dalle viste UI, restando intatto su Blob e nei CSV.
 */
export function isHiddenUnrecoverableOrder(
  order: SinglePassOrder,
  recovery: EcommerceRecoveryClassification,
): boolean {
  if (order.status === 'paid' || order.status === 'payment_failed') return false;
  if (order.status === 'cancelled' && Boolean(order.paidAt)) return false;
  return !recovery.byTargetKey.get(targetKeyForOrder(order.id))?.recoverable;
}

/**
 * Un carrello prima del pagamento già convertito, svuotato, vuoto o classificato come non recuperabile
 * va nascosto dalle viste UI, restando intatto su Blob e nei CSV.
 */
export function isHiddenUnrecoverableCart(
  cart: AbandonedCartRecord,
  recovery: EcommerceRecoveryClassification,
): boolean {
  if (cart.convertedOrderId || cart.clearedAt || cart.items.length === 0) return true;
  return !recovery.byTargetKey.get(targetKeyForCart(cart.cartSessionId))?.recoverable;
}

export function buildRecoveryUrlForEntry(
  entry: Pick<ClassifiedAbandonedEntry, 'kind'> &
    ({ kind: 'order'; order: SinglePassOrder } | { kind: 'cart'; cart: AbandonedCartRecord }),
  siteOrigin = 'https://nightlifemilan.com',
  nowSec = Math.floor(Date.now() / 1000),
  customerLocale?: LocaleCode,
): string {
  const origin = siteOrigin.replace(/\/+$/, '');
  if (entry.kind === 'order') {
    const o = entry.order;
    const lp = localePrefix(customerLocale || ((o.locale || 'it') as LocaleCode));
    const rt = createOrderResumeToken(o.id, o.customer.email, nowSec);
    return `${origin}${lp}/checkout?order=${encodeURIComponent(o.id)}&rt=${encodeURIComponent(rt)}`;
  }
  const c = entry.cart;
  const lp = localePrefix(customerLocale || ((c.locale || 'it') as LocaleCode));
  const ct = createCartResumeToken(c.cartSessionId, nowSec);
  return `${origin}${lp}/checkout?cart=${encodeURIComponent(c.cartSessionId)}&ct=${encodeURIComponent(ct)}`;
}

/** Language recorded by the concierge bot for this customer, looked up by phone and by identity. */
async function readChatLanguage(
  entry: ClassifiedAbandonedEntry,
  phoneToProfileId: Map<string, string>,
): Promise<string> {
  const ids = new Set(
    [phoneToProfileId.get(entry.validPhoneDigits), entry.customerIdentityKey].filter(
      (x): x is string => Boolean(x),
    ),
  );
  for (const id of ids) {
    try {
      const profile = await readCustomerProfile(id);
      const language = profile?.conciergeLead?.language || profile?.language;
      if (language) return language;
    } catch {
      // A missing profile must never stop a recovery message: the phone prefix still decides.
    }
  }
  return '';
}

type RecoveryLockDoc = { token?: string; lockedAt?: string | null; expiresAt?: string };

/**
 * Blocco atomico del giro di recupero. Prima era un "leggi e poi scrivi": due giri partiti insieme
 * (bot ogni 30 min, cron Vercel, pulsante manuale) passavano entrambi e mandavano doppioni.
 * Ora il blocco si crea solo se assente; un blocco scaduto si riprende con un secondo marker
 * atomico legato a quella scadenza, così solo un giro vince anche la ripresa.
 */
export async function acquireRecoveryLock(now: Date): Promise<string | null> {
  const token = crypto.randomBytes(8).toString('hex');
  const doc: RecoveryLockDoc = {
    token,
    lockedAt: now.toISOString(),
    expiresAt: new Date(now.getTime() + RECOVERY_LOCK_TTL_MS).toISOString(),
  };
  if (await createCrmBlobJsonIfAbsent(RECOVERY_LOCK_BLOB_PATH, doc)) return token;
  const existing = await readCrmBlobJson<RecoveryLockDoc>(RECOVERY_LOCK_BLOB_PATH);
  if (existing?.expiresAt && Date.parse(existing.expiresAt) > now.getTime()) return null;
  const takeoverKey = `${RECOVERY_LOCK_BLOB_PATH.replace(/\.json$/, '')}-takeover-${(existing?.token || existing?.expiresAt || 'vuoto').replace(/[^a-zA-Z0-9]/g, '')}.json`;
  if (!(await createCrmBlobJsonIfAbsent(takeoverKey, { at: now.toISOString(), token }))) return null;
  await writeCrmBlobJson(RECOVERY_LOCK_BLOB_PATH, doc);
  return token;
}

export async function releaseRecoveryLock(token: string): Promise<void> {
  const existing = await readCrmBlobJson<RecoveryLockDoc>(RECOVERY_LOCK_BLOB_PATH);
  if (existing?.token && existing.token !== token) return;
  await deleteCrmBlob(RECOVERY_LOCK_BLOB_PATH);
}

type RecoveryWaOutcomeMarker = {
  targetKey: string;
  stepId: RecoveryStepId;
  outcome: RecoveryChannelOutcome;
  error: string | null;
  at: string;
  /** Messaggio della coda a cui si riferisce l'esito: un esito di un invio vecchio non tocca quello nuovo. */
  outboxId?: string | null;
};

function outboxOutcomeToRecovery(outcome: WhatsappOutboxOutcome): RecoveryChannelOutcome {
  if (outcome === 'skipped') return 'skipped_by_bot';
  return outcome;
}

function applyWaOutcome(doc: AbandonedRecoveryStateDoc, m: RecoveryWaOutcomeMarker): boolean {
  const ex = doc.records[m.targetKey]?.steps?.[m.stepId];
  if (!ex) return false;
  if (m.outboxId && ex.whatsappOutboxId && m.outboxId !== ex.whatsappOutboxId) return true;
  // Un esito già definitivo non torna indietro (es. un vecchio "failed" non cancella un "sent").
  if (ex.whatsappOutcome === 'sent' && m.outcome !== 'sent') return true;
  ex.whatsappOutcome = m.outcome;
  ex.whatsappError = m.error;
  return true;
}

/** Applica allo stato gli esiti WhatsApp arrivati dal bot e restituisce i marker applicati. */
async function applyPendingWaOutcomes(
  doc: AbandonedRecoveryStateDoc,
  alreadyCovered?: (path: string, m: RecoveryWaOutcomeMarker) => boolean,
): Promise<string[]> {
  const paths = (await listCrmBlobPaths(RECOVERY_WA_OUTCOME_PREFIX, 500).catch(() => [] as string[])).filter((p) =>
    p.endsWith('.json'),
  );
  const applied: string[] = [];
  const markers = await Promise.all(
    paths.map(async (path) => ({ path, m: await readCrmBlobJson<RecoveryWaOutcomeMarker>(path).catch(() => null) })),
  );
  for (const { path, m } of markers.sort((a, b) => (a.m?.at || '').localeCompare(b.m?.at || ''))) {
    if (!m) continue;
    if (alreadyCovered?.(path, m)) {
      applied.push(path);
      continue;
    }
    if (applyWaOutcome(doc, m) || !doc.records[m.targetKey]) applied.push(path);
  }
  return applied;
}

/** Aggiornato da POST /api/crm/whatsapp-outbox quando crm_sync.py consegna, salta o non riesce a inviare. */
export async function recordAbandonedRecoveryWhatsappOutcome(
  targetKey: string | null | undefined,
  stepId: string | null | undefined,
  outcome: WhatsappOutboxOutcome,
  error: string | null = null,
  outboxId: string | null = null,
): Promise<void> {
  if (!targetKey || !stepId) return;
  const marker: RecoveryWaOutcomeMarker = {
    targetKey,
    stepId: stepId as RecoveryStepId,
    outcome: outboxOutcomeToRecovery(outcome),
    error: error ? String(error).slice(0, 260) : null,
    at: new Date().toISOString(),
    ...(outboxId ? { outboxId } : {}),
  };
  // Marker su file proprio: nessun giro concorrente può sovrascriverlo. Lo stato del recupero lo
  // scrive solo il giro (sotto blocco), che applica i marker all'inizio e prima di salvare.
  const safeKey = `${targetKey}-${stepId}`.replace(/[^a-zA-Z0-9_-]/g, '-');
  await writeCrmBlobJson(`${RECOVERY_WA_OUTCOME_PREFIX}${safeKey}-${Date.now()}-${crypto.randomBytes(3).toString('hex')}.json`, marker);
}

/**
 * Fonde lo stato calcolato dal giro con l'ultimo salvato: i record toccati dal giro vincono solo per
 * gli step scritti in questo giro; il resto (esiti del bot, pause e segnalazioni manuali arrivate
 * nel frattempo) resta quello più recente.
 */
export function mergeRecoveryStateForSave(
  latest: AbandonedRecoveryStateDoc,
  ours: AbandonedRecoveryStateDoc,
  touched: Map<string, Set<RecoveryStepId>>,
): AbandonedRecoveryStateDoc {
  const out: AbandonedRecoveryStateDoc = {
    ...latest,
    records: { ...latest.records },
    optedOutEmails: { ...latest.optedOutEmails, ...ours.optedOutEmails },
    optedOutPhones: { ...latest.optedOutPhones, ...ours.optedOutPhones },
    lastRunAt: ours.lastRunAt ?? latest.lastRunAt,
    lastRunSummary: ours.lastRunSummary ?? latest.lastRunSummary,
    lastRunWarning: ours.lastRunWarning ?? null,
  };
  for (const [key, stepIds] of touched) {
    const mine = ours.records[key];
    if (!mine) continue;
    const theirs = latest.records[key];
    if (!theirs) {
      out.records[key] = mine;
      continue;
    }
    const steps = { ...theirs.steps };
    for (const id of stepIds) {
      if (mine.steps[id]) steps[id] = mine.steps[id];
    }
    out.records[key] = {
      ...theirs,
      steps,
      customerKey: theirs.customerKey || mine.customerKey,
      recoveredOrderId: theirs.recoveredOrderId || mine.recoveredOrderId || null,
      recoveredAt: theirs.recoveredAt || mine.recoveredAt || null,
      completedAt: mine.completedAt || theirs.completedAt || null,
      lastStepSentAt:
        [mine.lastStepSentAt, theirs.lastStepSentAt].filter(Boolean).sort().pop() || null,
      lastEvaluatedAt: mine.lastEvaluatedAt || theirs.lastEvaluatedAt || null,
    };
  }
  return out;
}

/**
 * Testo per la pagina CRM quando il giro manuale non è partito (`flowrun=annullato:<motivo>:<n>`).
 * Stringa vuota se il parametro non è un esito di giro annullato.
 */
export function abortedRecoveryRunNotice(flowrun: string): string {
  const [kind, reason = '', count = ''] = (flowrun || '').split(':');
  if (kind !== 'annullato') return '';
  if (reason === 'order_read_failed') {
    const n = Math.max(1, Number.parseInt(count, 10) || 1);
    return `Giro non eseguito: ${n === 1 ? 'un ordine non è stato letto' : `${n} ordini non sono stati letti`} dall'archivio. Nessun messaggio inviato; riprova tra qualche minuto.`;
  }
  return 'Giro non eseguito: nessun messaggio inviato; riprova tra qualche minuto.';
}

/**
 * Prima di consegnare un sollecito al bot si ricontrolla che serva ancora: tra l'accodamento e l'invio
 * il cliente può aver pagato (anche con un altro ordine o con bonifico), aver chiesto lo stop
 * o lo staff può aver messo in pausa il flusso.
 */
export function createRecoveryOutboxSkipCheck(): (item: WhatsappOutboxItem) => Promise<string | null> {
  let statePromise: Promise<AbandonedRecoveryStateDoc> | null = null;
  let blocksPromise: Promise<ContactBlocks> | null = null;
  let identityPromise: Promise<{
    paidPhones: Set<string>;
    groupByPhone: Map<string, CustomerIdentityGroup>;
    paidOrderIds: Set<string>;
  }> | null = null;
  const state = () => (statePromise ||= readAbandonedRecoveryState());
  const blocks = () => (blocksPromise ||= loadContactBlocks({ fresh: true }));
  // «Già pagato» per gruppo identità: chi ha pagato con un'altra email o un altro numero della
  // stessa persona non riceve il sollecito.
  const identity = () =>
    (identityPromise ||= (async () => {
      const [rows, profiles, noMerge] = await Promise.all([
        readIndexedOrderSummariesOnly(),
        listCustomerIndex(),
        loadNoMergeTokens(),
      ]);
      const cleanPhone = (raw: string | null | undefined) => {
        const digits = normalizeWhatsappDigits(raw);
        return isBlockedWhatsappRecipient(digits) ? '' : digits;
      };
      const cleanEmail = (raw: string | null | undefined) =>
        !isBlockedEmailRecipient(raw || '') ? normalizeCustomerEmail(raw) : '';
      const groups = groupCustomerIdentities(
        rows.map((r) => ({ id: r.id, email: cleanEmail(r.email), whatsapp: cleanPhone(r.whatsapp), createdAt: r.createdAt })),
        [],
        profiles.map((p) => ({
          id: p.id,
          createdAt: p.createdAt,
          emails: (p.emails || []).map(cleanEmail).filter(Boolean),
          phones: (p.phones || []).map(cleanPhone).filter(Boolean),
        })),
        noMerge,
      );
      const groupByPhone = new Map<string, CustomerIdentityGroup>();
      for (const g of groups) {
        for (const ph of g.phones) if (ph && !noMerge.has(`p:${ph}`)) groupByPhone.set(ph, g);
      }
      const paid = rows.filter((r) => r.status === 'paid');
      return {
        paidPhones: new Set(
          paid.flatMap((r) => [r.whatsapp, r.chatWhatsapp]).map((ph) => normalizeWhatsappDigits(ph)).filter(Boolean),
        ),
        groupByPhone,
        paidOrderIds: new Set(paid.map((r) => r.id)),
      };
    })());
  return async (item) => {
    // Passano sempre solo gli avvisi allo staff; la ricevuta d'acquisto si ferma su «mai contattare».
    if (item.kind === 'ops_alert') return null;
    if (isPurchaseReceiptOutboxItem(item)) {
      // Un errore di lettura sale: la ricevuta resta in coda e si riprova al giro dopo.
      return (await readContactBlockLevel({ phone: item.toDigits })) === 'doNotContact'
        ? 'skipped_do_not_contact'
        : null;
    }
    if (item.kind !== 'abandoned_recovery') {
      // Messaggio manuale accodato prima del blocco: verso un «mai contattare» non parte,
      // salvo conferma esplicita dell'operatore.
      if (item.allowDoNotContact) return null;
      return (await readContactBlockLevel({ phone: item.toDigits })) === 'doNotContact'
        ? 'skipped_do_not_contact'
        : null;
    }
    const [registry, ids] = await Promise.all([blocks(), identity()]);
    const group = ids.groupByPhone.get(item.toDigits);
    let blocked = blockLevel(registry, { phone: item.toDigits });
    for (const phone of group?.phones || []) blocked = strongerBlockLevel(blocked, blockLevel(registry, { phone }));
    for (const email of group?.emails || []) blocked = strongerBlockLevel(blocked, blockLevel(registry, { email }));
    if (blocked !== 'none') return 'skipped_do_not_contact';
    const doc = await state();
    const rec = item.recoveryTargetKey ? doc.records[item.recoveryTargetKey] : undefined;
    if (rec?.recoveredOrderId) return 'skipped_already_paid';
    if (rec?.paused) return 'skipped_flow_paused';
    if (rec?.markedUnrecoverable) return 'skipped_marked_unrecoverable';
    if (doc.optedOutPhones[item.toDigits]) return 'skipped_opted_out';
    if (item.orderId) {
      // Una lettura fallita non vale «non pagato»: l'errore sale e il messaggio resta in coda.
      const order = await getOrderById(item.orderId);
      if (order?.status === 'paid' || order?.status === 'cancelled') return 'skipped_already_paid';
    }
    if (ids.paidPhones.has(item.toDigits)) return 'skipped_already_paid';
    if (group?.orderIds.some((id) => ids.paidOrderIds.has(id))) return 'skipped_already_paid';
    if (group?.phones.some((ph) => ids.paidPhones.has(ph))) return 'skipped_already_paid';
    return null;
  };
}

/** Stesso blocco atomico del giro: una pausa o una segnalazione non si accavalla a un giro in corso. */
async function withRecoveryLock<T>(waitMs: number, fn: () => Promise<T>): Promise<T> {
  const deadline = Date.now() + Math.max(0, waitMs);
  let token = await acquireRecoveryLock(new Date());
  while (!token && Date.now() < deadline) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    token = await acquireRecoveryLock(new Date());
  }
  if (!token) throw new Error('Recupero in corso, riprova tra un minuto');
  try {
    return await fn();
  } finally {
    await releaseRecoveryLock(token).catch(() => {});
  }
}

export async function setRecoveryFlowPaused(
  targetKey: string,
  paused: boolean,
  opts: { lockWaitMs?: number } = {},
): Promise<void> {
  await withRecoveryLock(opts.lockWaitMs ?? 10_000, async () => {
  const doc = await readAbandonedRecoveryState();
  const cur = doc.records[targetKey] || {
    targetKey,
    kind: targetKey.startsWith('cart:') ? 'cart' : 'order',
    targetId: targetKey.replace(/^(ord|cart):/, ''),
    customerKey: '',
    steps: {},
  };
  cur.paused = paused;
  doc.records[targetKey] = cur;
  await writeAbandonedRecoveryState(doc);
  });
}

export async function setCheckoutMarkedUnrecoverable(
  targetKey: string,
  markedUnrecoverable: boolean,
  reason?: string,
  opts: { lockWaitMs?: number } = {},
): Promise<void> {
  await withRecoveryLock(opts.lockWaitMs ?? 10_000, async () => {
  const doc = await readAbandonedRecoveryState();
  const cur = doc.records[targetKey] || {
    targetKey,
    kind: targetKey.startsWith('cart:') ? 'cart' : 'order',
    targetId: targetKey.replace(/^(ord|cart):/, ''),
    customerKey: '',
    steps: {},
  };
  cur.markedUnrecoverable = markedUnrecoverable;
  cur.manualReason = markedUnrecoverable ? (reason || 'Segnato manualmente dallo staff CRM').slice(0, 180) : null;
  doc.records[targetKey] = cur;
  await writeAbandonedRecoveryState(doc);
  });
}

/**
 * Esegue un ciclo idempotente del Flow di Recupero (max 7 giorni, Email + WhatsApp).
 */
export async function runAbandonedRecoveryCycle(options?: {
  dryRun?: boolean;
  trigger?: string;
  maxSendPerRun?: number;
  now?: Date;
  siteOrigin?: string;
  forceOutsideHours?: boolean;
  /** Trasporti sostituibili (test): in produzione valgono quelli veri. */
  deps?: {
    sendEmail?: typeof sendAttendeeEmail;
    enqueueWhatsapp?: typeof enqueueWhatsappOutboxItem;
  };
}): Promise<{
  ok: boolean;
  locked?: boolean;
  /** Giro non eseguito: la lettura di almeno un ordine è andata in errore, quindi non si invia nulla. */
  aborted?: 'order_read_failed';
  failedReads?: number;
  summary: AbandonedRecoveryRunSummary;
}> {
  const now = options?.now || new Date();
  const nowIso = now.toISOString();
  const dryRun = Boolean(options?.dryRun);
  const trigger = options?.trigger || 'cron';
  const maxSendPerRun = Math.max(1, Math.min(25, options?.maxSendPerRun ?? 8));
  const siteOrigin = (options?.siteOrigin || process.env.APP_URL || 'https://nightlifemilan.com').replace(/\/+$/, '');
  const sendEmail = options?.deps?.sendEmail || sendAttendeeEmail;
  const enqueueWhatsapp = options?.deps?.enqueueWhatsapp || enqueueWhatsappOutboxItem;

  let lockToken: string | null = null;
  if (!dryRun) {
    lockToken = await acquireRecoveryLock(now);
    if (!lockToken) {
      return {
        ok: true,
        locked: true,
        summary: {
          at: nowIso,
          trigger,
          dryRun,
          evaluatedRecoverable: 0,
          dueCount: 0,
          emailsSent: 0,
          emailsDryRun: 0,
          whatsappQueued: 0,
          newlyRecovered: 0,
          skippedCooldownOrWindow: 0,
          errors: 0,
        },
      };
    }
  }

  try {
    const [orderRead, carts, crmDb, stateDoc, contactBlocks, noMergeTokens] = await Promise.all([
      listAllOrdersWithStats(1000),
      listAllCartDrafts(500),
      readCrmDatabase().catch(() => null),
      readAbandonedRecoveryState(),
      loadContactBlocks({ fresh: true }),
      loadNoMergeTokens(),
    ]);
    const orders = orderRead.orders;
    if (orderRead.failedReads > 0) {
      // Un ordine non letto potrebbe essere proprio quello pagato: meglio nessun sollecito che uno sbagliato.
      const warning = `Giro di recupero del ${nowIso.slice(0, 16).replace('T', ' ')} UTC non eseguito: ${orderRead.failedReads} ${orderRead.failedReads === 1 ? 'ordine non leggibile' : 'ordini non leggibili'}. Nessun messaggio inviato.`;
      console.error('[abandoned-recovery] giro annullato', { failedReads: orderRead.failedReads, trigger });
      if (!dryRun) {
        const latest = await readAbandonedRecoveryState();
        latest.lastRunWarning = warning;
        await writeAbandonedRecoveryState(latest);
      }
      return {
        ok: false,
        aborted: 'order_read_failed',
        failedReads: orderRead.failedReads,
        summary: {
          at: nowIso,
          trigger,
          dryRun,
          evaluatedRecoverable: 0,
          dueCount: 0,
          emailsSent: 0,
          emailsDryRun: 0,
          whatsappQueued: 0,
          newlyRecovered: 0,
          skippedCooldownOrWindow: 0,
          errors: orderRead.failedReads,
        },
      };
    }
    stateDoc.lastRunWarning = null;
    // Esiti del bot arrivati dopo l'ultimo giro: entrano prima di decidere cosa rimandare.
    const appliedOutcomeMarkers = dryRun ? [] : await applyPendingWaOutcomes(stateDoc);
    const touched = new Map<string, Set<RecoveryStepId>>();
    const touch = (key: string, stepId?: RecoveryStepId) => {
      const set = touched.get(key) || new Set<RecoveryStepId>();
      if (stepId) set.add(stepId);
      touched.set(key, set);
    };

    const phoneToProfileId = new Map<string, string>();
    let profilesIndex: CrmCustomerIndexEntry[] = [];
    try {
      profilesIndex = await listCustomerIndex();
      for (const p of profilesIndex) {
        for (const ph of p.phones) {
          const digits = normalizeWhatsappDigits(ph);
          if (digits) phoneToProfileId.set(digits, p.id);
        }
      }
    } catch {
      // Index unavailable: the language falls back to identity profile, then phone prefix.
    }

    const cls = classifyEcommerceRecovery({
      orders,
      carts,
      crmDatabase: crmDb,
      recoveryState: stateDoc,
      now,
      contactBlocks,
      profiles: profilesIndex,
      noMergeTokens,
    });

    let newlyRecovered = 0;
    const paidById = new Map(orders.filter((o) => o.status === 'paid').map((o) => [o.id, o]));

    // Reconcile any previously active flows whose customer has since paid!
    for (const rec of Object.values(stateDoc.records)) {
      if (rec.recoveredOrderId) continue;
      if (rec.kind === 'order' && paidById.has(rec.targetId)) {
        rec.recoveredOrderId = rec.targetId;
        rec.recoveredAt = paidById.get(rec.targetId)?.paidAt || nowIso;
        newlyRecovered += 1;
        touch(rec.targetKey);
        continue;
      }
      const clsEntry = cls.byTargetKey.get(rec.targetKey);
      if (clsEntry?.convertedByOrderId) {
        rec.recoveredOrderId = clsEntry.convertedByOrderId;
        rec.recoveredAt = paidById.get(clsEntry.convertedByOrderId)?.paidAt || nowIso;
        newlyRecovered += 1;
        touch(rec.targetKey);
      }
    }

    const emailWindowOpen = Boolean(options?.forceOutsideHours) || isWithinEmailSendWindow(now);
    const waWindowOpen = Boolean(options?.forceOutsideHours) || isWithinWhatsappSendWindow(now);

    const orderIdentities = orders.map((o) => ({
      id: o.id,
      email: o.customer.email,
      whatsapp: o.customer.whatsapp,
      createdAt: o.createdAt,
    }));
    // Invii e note vanno sul cliente unico (gruppo email+telefono), non su un profilo parallelo.
    const groupIdFor = (entry: ClassifiedAbandonedEntry): string => {
      try {
        return resolveCustomerIdForIdentity(
          { email: entry.validEmail, phone: entry.validPhoneDigits },
          orderIdentities,
          profilesIndex,
          noMergeTokens,
        );
      } catch {
        return entry.customerIdentityKey;
      }
    };
    // Stato salvato dopo ogni cliente: se il giro si interrompe, i passi già eseguiti restano scritti
    // e non ripartono al giro dopo.
    const saveProgress = async () => {
      const latest = await readAbandonedRecoveryState();
      await writeAbandonedRecoveryState(mergeRecoveryStateForSave(latest, stateDoc, touched));
    };

    let dueCount = 0;
    let emailsSent = 0;
    let emailsDryRun = 0;
    let whatsappQueued = 0;
    let skippedCooldownOrWindow = 0;
    let errors = 0;
    let sentTargetsThisRun = 0;

    for (const entry of cls.allFlowCandidates) {
      if (!entry.isDueNow || !entry.nextStepSpec) continue;
      dueCount += 1;
      try {

      if (sentTargetsThisRun >= maxSendPerRun) {
        skippedCooldownOrWindow += 1;
        continue;
      }

      // Se lo step è già stato eseguito e un solo canale è fallito, si ripete SOLO quel canale:
      // prima un WhatsApp saltato di proposito faceva ripartire anche l'email (e viceversa).
      const prevExec = entry.flowState?.steps?.[entry.nextStepSpec.id];
      const isConciergeStep1 =
        entry.kind === 'order' &&
        entry.order.salesSource === 'whatsapp_concierge_stripe' &&
        entry.nextStepSpec.id === 'step_1_1h';
      const wantEmail = entry.canSendEmail && !recoveryEmailChannelDone(prevExec);
      const wantWa = entry.canSendWhatsapp && !isConciergeStep1 && !recoveryWhatsappChannelDone(prevExec);
      if (prevExec && !wantEmail && !wantWa) continue;

      // Wait until every active channel for this step is inside its permitted daytime window
      // so we don't split a single step across night/day or drop the WhatsApp half!
      if ((wantEmail && !emailWindowOpen) || (wantWa && !waWindowOpen)) {
        skippedCooldownOrWindow += 1;
        continue;
      }

      // Build recovery message context
      const stepSpec = entry.nextStepSpec;
      const locale = resolveCustomerRecoveryLocale({
        recordLocale: entry.kind === 'order' ? entry.order.locale : entry.cart.locale,
        chatLanguage: await readChatLanguage(entry, phoneToProfileId),
        phoneDigits: entry.validPhoneDigits,
      });
      const fullName =
        entry.kind === 'order' ? entry.order.customer.fullName : entry.cart.customer?.fullName || '';
      const items = entry.kind === 'order' ? entry.order.items : entry.cart.items;
      const venueNames = Array.from(new Set(items.map((i) => i.venueName).filter(Boolean)));
      const venueSummary = venueNames.join(', ') || 'Nightlife Milan';
      const packageSummary = items
        .map((i) => {
          const sku = resolveCatalogSku(i.skuId);
          const title = sku ? (locale === 'it' ? sku.titleIt : sku.titleEn) : i.title;
          return `${i.venueName} (${title} x${i.quantity})`;
        })
        .join(', ');

      const cur = (
        (entry.kind === 'order' ? entry.order.presentmentCurrency : entry.cart.presentmentCurrency) || 'EUR'
      ).toUpperCase();
      const presMinor =
        (entry.kind === 'order' ? entry.order.presentmentTotalMinor : entry.cart.presentmentTotalMinor) ??
        entry.totalCents;
      const totalFormatted =
        cur !== 'EUR'
          ? `${formatMinorCurrency(presMinor, cur, 'en')} (${formatEurFromCents(entry.totalCents, 'it')})`
          : formatEurFromCents(entry.totalCents, locale === 'it' ? 'it' : 'en');

      const referenceCode =
        entry.kind === 'order'
          ? entry.order.id
          : `CART-${entry.cart.cartSessionId.slice(0, 8).toUpperCase()}`;
      const recoveryUrl = buildRecoveryUrlForEntry(entry, siteOrigin, Math.floor(now.getTime() / 1000), locale);
      const unsubscribeUrl = entry.validEmail
        ? buildRecoveryUnsubscribeUrl(entry.validEmail, locale, siteOrigin)
        : `${siteOrigin}/api/crm/email-unsubscribe`;
      const eventDateFormatted =
        entry.eventDatesIso.length > 0
          ? formatShortDateForLocale(`${entry.eventDatesIso[0]}T20:30:00Z`, (locale as LocaleCode) || 'en')
          : null;
      const whatsappHelpUrl = `https://wa.me/393519127047?text=${encodeURIComponent(
        locale === 'it'
          ? `Ciao Nightlife Milan, vorrei supporto per la mia richiesta ${referenceCode} (${venueSummary}).`
          : `Hi Nightlife Milan, I need help with my request ${referenceCode} (${venueSummary}).`,
      )}`;

      const rendered = renderRecoveryMessages({
        stepId: stepSpec.id,
        locale,
        customerFirstName: cleanCustomerFirstName(fullName),
        referenceCode,
        packageSummary,
        venueSummary,
        totalFormatted,
        eventDateFormatted,
        recoveryUrl,
        unsubscribeUrl,
        whatsappHelpUrl,
        isPaymentFailed: entry.isPaymentFailedOrder,
      });

      let emailOutcome: RecoveryChannelOutcome =
        prevExec && recoveryEmailChannelDone(prevExec)
          ? prevExec.emailOutcome
          : entry.validEmail
            ? entry.emailOptedOut
              ? 'skipped_opted_out'
              : 'skipped_no_channel'
            : 'skipped_no_channel';
      let emailError: string | null = prevExec && !wantEmail ? prevExec.emailError || null : null;

      let whatsappOutcome: RecoveryChannelOutcome =
        prevExec && recoveryWhatsappChannelDone(prevExec)
          ? prevExec.whatsappOutcome
          : isConciergeStep1
            ? 'skipped_concierge_15m'
            : entry.validPhoneDigits
              ? entry.phoneOptedOut
                ? 'skipped_opted_out'
                : 'skipped_no_channel'
              : 'skipped_no_channel';
      let whatsappOutboxId: string | null = prevExec && !wantWa ? prevExec.whatsappOutboxId || null : null;
      let whatsappError: string | null = prevExec && !wantWa ? prevExec.whatsappError || null : null;
      const retries = prevExec ? (prevExec.retries || 0) + 1 : 0;

      const groupCustomerId = dryRun ? entry.customerIdentityKey : groupIdFor(entry);
      const emailCommId = `abne_${crypto.randomBytes(7).toString('hex')}`;
      const waCommId = `abnw_${crypto.randomBytes(7).toString('hex')}`;

      if (wantEmail) {
        if (dryRun) {
          emailOutcome = 'dry_run';
          emailsDryRun += 1;
        } else if (!recoveryUnsubscribeSecretConfigured() && emailTransportProvider() !== 'dry_run') {
          // Senza segreto non si firmano link di disiscrizione nuovi: l'email di questo passo si salta.
          console.error('[abandoned-recovery] email saltata: manca il segreto dei link di disiscrizione', entry.targetKey);
          emailOutcome = retries >= RECOVERY_MAX_CHANNEL_RETRIES ? 'failed_final' : 'failed';
          emailError = 'Manca il segreto per firmare il link di disiscrizione';
          errors += 1;
        } else {
          const emailRes = await sendEmail({
            to: entry.validEmail,
            subject: rendered.emailSubject,
            html: rendered.emailHtml,
            text: rendered.emailText,
            listUnsubscribeUrl: unsubscribeUrl,
            idempotencyKey: `${entry.targetKey.replace(/[^a-zA-Z0-9_-]/g, '-')}-${stepSpec.id}`,
          });
          if (emailRes.outcome === 'sent') {
            emailOutcome = 'sent';
            emailsSent += 1;
          } else if (emailRes.outcome === 'dry_run') {
            emailOutcome = 'dry_run';
            emailsDryRun += 1;
          } else {
            emailOutcome = retries >= RECOVERY_MAX_CHANNEL_RETRIES ? 'failed_final' : 'failed';
            emailError = emailRes.error || 'Email send failed';
            errors += 1;
          }
        }
      }

      if (wantWa) {
        if (dryRun) {
          whatsappOutcome = 'dry_run';
        } else {
          const waRes = await enqueueWhatsapp({
            kind: 'abandoned_recovery',
            toDigits: entry.validPhoneDigits,
            device: 'secondo',
            text: rendered.whatsappText,
            customerId: groupCustomerId,
            orderId: entry.kind === 'order' ? entry.order.id : null,
            communicationId: waCommId,
            recoveryTargetKey: entry.targetKey,
            recoveryStepId: stepSpec.id,
          });
          if (waRes.ok) {
            whatsappOutcome = 'queued';
            whatsappOutboxId = waRes.item.id;
            whatsappQueued += 1;
          } else {
            whatsappOutcome = retries >= RECOVERY_MAX_CHANNEL_RETRIES ? 'failed_final' : 'failed';
            whatsappError = waRes.error;
            errors += 1;
          }
        }
      }

      if (!dryRun) {
        const rec: RecoveryRecordState = stateDoc.records[entry.targetKey] || {
          targetKey: entry.targetKey,
          kind: entry.kind,
          targetId: entry.targetId,
          customerKey: entry.customerIdentityKey,
          steps: {},
        };

        // Mark any earlier missed steps as skipped_catchup so they never fire retroactively!
        for (const earlier of RECOVERY_STEPS) {
          if (earlier.index < stepSpec.index && !rec.steps[earlier.id]) {
            rec.steps[earlier.id] = {
              stepId: earlier.id,
              at: nowIso,
              emailOutcome: 'skipped_catchup',
              whatsappOutcome: 'skipped_catchup',
            };
          }
          // Un passo precedente che ha esaurito i tentativi si chiude; con tentativi residui resta com'è.
          const earlierExec = earlier.index < stepSpec.index ? rec.steps[earlier.id] : undefined;
          if (earlierExec && (earlierExec.retries || 0) >= RECOVERY_MAX_CHANNEL_RETRIES) {
            if (earlierExec.emailOutcome === 'failed') earlierExec.emailOutcome = 'failed_final';
            if (earlierExec.whatsappOutcome === 'failed') earlierExec.whatsappOutcome = 'failed_final';
          }
        }

        rec.steps[stepSpec.id] = {
          stepId: stepSpec.id,
          at: nowIso,
          emailOutcome,
          ...(entry.validEmail ? { emailTo: entry.validEmail } : {}),
          emailError,
          whatsappOutcome,
          ...(entry.validPhoneDigits ? { whatsappTo: entry.validPhoneDigits } : {}),
          whatsappOutboxId,
          whatsappError,
          ...(retries > 0 ? { retries } : {}),
        };
        for (const earlier of RECOVERY_STEPS) {
          if (earlier.index <= stepSpec.index) touch(entry.targetKey, earlier.id);
        }
        rec.lastStepSentAt = nowIso;
        rec.lastEvaluatedAt = nowIso;
        if (stepSpec.id === 'step_4_144h') {
          rec.completedAt = nowIso;
        }
        stateDoc.records[entry.targetKey] = rec;

        // Also log into Customer 360 profile timeline
        await updateCustomerProfile(groupCustomerId, (p) => {
          if (entry.validEmail && !p.emails.includes(entry.validEmail)) p.emails.push(entry.validEmail);
          if (entry.validPhoneDigits && !p.phones.includes(entry.validPhoneDigits)) {
            p.phones.push(entry.validPhoneDigits);
          }
          if (fullName && !p.fullName) p.fullName = fullName;
          if (
            wantEmail &&
            (emailOutcome === 'sent' ||
              emailOutcome === 'dry_run' ||
              emailOutcome === 'failed' ||
              emailOutcome === 'failed_final')
          ) {
            p.communications.unshift({
              id: emailCommId,
              at: nowIso,
              channel: 'email',
              template: `recovery_${stepSpec.id}`,
              to: entry.validEmail,
              subject: rendered.emailSubject,
              text: rendered.emailText.slice(0, 1500),
              orderId: entry.kind === 'order' ? entry.order.id : null,
              documentIds: [],
              outcome: emailOutcome === 'failed_final' ? 'failed' : emailOutcome,
              error: emailError,
            });
          }
          if (wantWa && (whatsappOutcome === 'queued' || whatsappOutcome === 'failed' || whatsappOutcome === 'failed_final')) {
            p.communications.unshift({
              id: waCommId,
              at: nowIso,
              channel: 'whatsapp',
              template: `recovery_${stepSpec.id}`,
              to: entry.validPhoneDigits,
              text: rendered.whatsappText,
              orderId: entry.kind === 'order' ? entry.order.id : null,
              documentIds: [],
              outcome: whatsappOutcome === 'failed_final' ? 'failed' : whatsappOutcome,
              error: whatsappError,
            });
          }
        }).catch((error) => {
          console.error('[abandoned-recovery] storico cliente non aggiornato', entry.targetKey, error instanceof Error ? error.message : error);
        });
        await saveProgress();
      }

      sentTargetsThisRun += 1;
      } catch (error) {
        // Errore imprevisto su un cliente: il giro si ferma qui, quanto fatto finora è già salvato.
        errors += 1;
        console.error('[abandoned-recovery] giro interrotto', entry.targetKey, error instanceof Error ? error.message : error);
        break;
      }
    }

    const summary: AbandonedRecoveryRunSummary = {
      at: nowIso,
      trigger,
      dryRun,
      evaluatedRecoverable: cls.allFlowCandidates.length,
      dueCount,
      emailsSent,
      emailsDryRun,
      whatsappQueued,
      newlyRecovered,
      skippedCooldownOrWindow,
      errors,
    };

    if (!dryRun) {
      stateDoc.lastRunAt = nowIso;
      stateDoc.lastRunSummary = summary;
      // Rilettura subito prima di salvare: esiti del bot, pause e segnalazioni arrivati durante il giro
      // restano (prima lo stato letto all'inizio sovrascriveva tutto).
      // Ordine: prima la fusione, poi gli esiti del bot sul documento già fuso, poi la scrittura e solo
      // alla fine la cancellazione dei marker. Così un «failed» arrivato durante il giro non viene coperto.
      const latest = await readAbandonedRecoveryState();
      const merged = mergeRecoveryStateForSave(latest, stateDoc, touched);
      const appliedAtStart = new Set(appliedOutcomeMarkers);
      const appliedAtEnd = await applyPendingWaOutcomes(
        merged,
        // Già dentro lo stato di questo giro (applicato all'inizio su un passo poi riscritto dal giro).
        (path, m) => appliedAtStart.has(path) && Boolean(touched.get(m.targetKey)?.has(m.stepId)),
      );
      await writeAbandonedRecoveryState(merged);
      await Promise.all(
        [...new Set([...appliedAtStart, ...appliedAtEnd])].map((path) => deleteCrmBlob(path).catch(() => {})),
      );
    }

    return { ok: true, summary };
  } finally {
    if (lockToken) {
      await releaseRecoveryLock(lockToken).catch(() => {});
    }
  }
}
