// Scheda Cliente 360: un cliente = tutte le sue vendite (sito, Concierge Stripe, link), carrelli,
// lead WhatsApp, note, invii e documenti. Identità unita per email normalizzata e WhatsApp in cifre.
import crypto from 'node:crypto';
import { BlobWriteConflictError } from '@/lib/blobGuardedUpdate';
import { mapWithConcurrency } from '@/lib/blobPrivateRead';
import { newestBotMemory, type BotMemoryNote } from '@/lib/crmBotMemoryNote';
import { keepOtherNights, type ChatBooking } from '@/lib/crmChatBooking';
import { daysUntilEvent } from '@/lib/eventDateParse';
import {
  effectiveFulfillmentStatus,
  orderEventDate,
} from '@/lib/crmFulfillment';
import {
  customerIdForIdentity,
  customerIdForOrder,
  isCustomerId,
  normalizeCustomerEmail,
} from '@/lib/crmIdentity';
import { normalizeWhatsappDigits } from '@/lib/crmWhatsappOutbox';
import {
  deleteCrmBlob,
  listCrmBlobPaths,
  readCrmBlobJson,
  singlePassBlobConfigured,
  updateCrmBlobJson,
  writeCrmBlobJson,
} from '@/lib/single-pass/store';
import type {
  AbandonedCartRecord,
  OrderFulfillmentStatus,
  SinglePassOrder,
  SinglePassOrderSummary,
} from '@/lib/single-pass/types';

const PROFILES_PREFIX = 'crm/v1/customers/';
const PROFILES_INDEX_PATH = 'crm/v1/customers-index.json';

export type LeadStage =
  | 'nuovo_lead'
  | 'in_contatto'
  | 'preventivo_inviato'
  | 'link_stripe_inviato'
  | 'acconto_versato'
  | 'pagato_da_acquistare'
  | 'biglietto_acquistato'
  | 'confermato_evaso'
  | 'evento_concluso'
  | 'ricontattare'
  | 'perso';

export const LEAD_STAGES: Array<{ id: LeadStage; label: string }> = [
  { id: 'nuovo_lead', label: 'Nuovo lead' },
  { id: 'in_contatto', label: 'In contatto' },
  { id: 'preventivo_inviato', label: 'Preventivo inviato' },
  { id: 'link_stripe_inviato', label: 'Link di pagamento inviato' },
  { id: 'acconto_versato', label: 'Acconto versato, saldo da incassare' },
  { id: 'pagato_da_acquistare', label: 'Pagato, biglietto da acquistare' },
  { id: 'biglietto_acquistato', label: 'Biglietto acquistato' },
  { id: 'confermato_evaso', label: 'Confermato ed evaso' },
  { id: 'evento_concluso', label: 'Evento concluso (da ricontattare per la prossima)' },
  { id: 'ricontattare', label: 'Da ricontattare' },
  { id: 'perso', label: 'Perso' },
];
const LEAD_STAGE_SET = new Set(LEAD_STAGES.map((s) => s.id));
/** Ordine di avanzamento: una fase calcolata in automatico non fa mai tornare indietro il cliente. */
export const LEAD_STAGE_RANK: Record<LeadStage, number> = {
  nuovo_lead: 0,
  in_contatto: 1,
  preventivo_inviato: 2,
  link_stripe_inviato: 3,
  acconto_versato: 4,
  pagato_da_acquistare: 5,
  biglietto_acquistato: 6,
  confermato_evaso: 7,
  evento_concluso: 8,
  ricontattare: 1,
  perso: 0,
};

export function isLeadStage(value: string): value is LeadStage {
  return LEAD_STAGE_SET.has(value as LeadStage);
}

export type CrmCommunication = {
  id: string;
  at: string;
  channel: 'email' | 'whatsapp' | 'whatsapp_link';
  template: string;
  to: string;
  subject?: string;
  text: string;
  orderId?: string | null;
  documentIds: string[];
  /**
   * sent = accettato dal server di posta o da gowa (non è una conferma di lettura);
   * opened = chat aperta su wa.me dallo staff, invio da fare a mano; skipped = non inviato di proposito.
   */
  outcome: 'sent' | 'queued' | 'opened' | 'failed' | 'dry_run' | 'skipped';
  error?: string | null;
};

export type CrmNote = { id: string; at: string; text: string };

export type CrmActivity = { at: string; kind: string; text: string; orderId?: string | null };

export type CrmConciergeLead = {
  firstContactAt?: string | null;
  lastContactAt?: string | null;
  lastMessage?: string;
  language?: string;
  request?: string;
  /** Quante persone sono e chi si aggiunge, per la serata di cui parla in chat. */
  booking?: ChatBooking;
  /** Le altre serate di cui ha parlato: in scheda si vedono solo se prenotate. */
  otherNights?: ChatBooking[];
  /** Riassunto e fatti che il bot tiene per rispondere: la stessa memoria, vista dallo staff. */
  memory?: BotMemoryNote;
  stripeLinks?: Array<{
    id: string;
    url?: string;
    amountCents?: number;
    product?: string;
    createdAt?: string | null;
    paidAt?: string | null;
    /** Quando il CRM ha letto da Stripe il pagamento di questo link (una sola volta). */
    crmIngestedAt?: string | null;
  }>;
};

/** Riga dello storico quando lo staff salva l'anagrafica. */
export const STAFF_PROFILE_EDIT = 'Anagrafica modificata dallo staff';

export type CrmCustomerProfile = {
  version: 1;
  id: string;
  createdAt: string;
  updatedAt: string;
  fullName?: string;
  /** Chi ha deciso il nome: lo staff a mano (non si tocca più) o la persona, dando i nomi della prenotazione. */
  fullNameBy?: 'staff' | 'cliente';
  /** Numero (sole cifre) da cui la persona ha dato il nome: un altro numero della stessa scheda non lo cambia. */
  fullNamePhone?: string;
  emails: string[];
  phones: string[];
  country?: string;
  language?: string;
  leadStage?: LeadStage;
  leadStageManual?: boolean;
  leadStageUpdatedAt?: string | null;
  followUpAt?: string | null;
  followUpReason?: string;
  tags: string[];
  pinnedNotes: string;
  notes: CrmNote[];
  communications: CrmCommunication[];
  activity: CrmActivity[];
  conciergeLead?: CrmConciergeLead;
  source?: 'manuale' | 'whatsapp' | 'vendita';
};

export type CrmCustomerIndexEntry = Pick<
  CrmCustomerProfile,
  'id' | 'fullName' | 'emails' | 'phones' | 'leadStage' | 'leadStageManual' | 'leadStageUpdatedAt' | 'followUpAt' | 'followUpReason' | 'tags' | 'updatedAt' | 'createdAt' | 'source'
> & {
  lastContactAt?: string | null;
  /**
   * Ultimo fatto scritto a mano o da un invio (note, messaggi, attività, link del Concierge, primo contatto).
   * `null` = nessun fatto; chiave assente = voce scritta prima del 6 dic 2026 (si riempie alla prossima scrittura).
   */
  lastActivityAt?: string | null;
  language?: string;
};

type ProfilesIndexDoc = { version: 1; updatedAt: string; customers: CrmCustomerIndexEntry[] };

// ---------- Identità ----------

export { customerIdForIdentity, customerIdForOrder, isCustomerId, normalizeCustomerEmail };

// ---------- Archivio profili ----------

function profilePath(id: string): string {
  return `${PROFILES_PREFIX}${id}.json`;
}

export function emptyProfile(id: string, nowIso = new Date().toISOString()): CrmCustomerProfile {
  return {
    version: 1,
    id,
    createdAt: nowIso,
    updatedAt: nowIso,
    emails: [],
    phones: [],
    tags: [],
    pinnedNotes: '',
    notes: [],
    communications: [],
    activity: [],
  };
}

export async function readCustomerProfile(id: string): Promise<CrmCustomerProfile | null> {
  if (!isCustomerId(id)) return null;
  return readCrmBlobJson<CrmCustomerProfile>(profilePath(id));
}

function uniqBy<T>(rows: T[], key: (r: T) => string): T[] {
  const seen = new Set<string>();
  return rows.filter((r) => {
    const k = key(r);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/**
 * Una persona può avere più profili salvati (creati da recupero carrelli, coda WhatsApp, lead del bot
 * con chiavi diverse). Prima la scheda leggeva solo il primo e note, invii ed esiti degli altri
 * sparivano. Qui si leggono tutti e si fondono: il profilo principale resta quello su cui si scrive.
 */
export async function readMergedCustomerProfile(
  primaryId: string,
  otherIds: string[] = [],
): Promise<CrmCustomerProfile | null> {
  const ids = [...new Set([primaryId, ...otherIds].filter((id) => isCustomerId(id)))];
  const profiles = (await Promise.all(ids.map((id) => readCustomerProfile(id).catch(() => null)))).filter(
    (p): p is CrmCustomerProfile => Boolean(p),
  );
  if (profiles.length === 0) return null;
  const primary = profiles.find((p) => p.id === primaryId) || profiles[0];
  if (profiles.length === 1) return primary;
  const others = profiles.filter((p) => p !== primary);
  const byDateDesc = <T extends { at: string }>(rows: T[]) => rows.sort((a, b) => b.at.localeCompare(a.at));
  const leads = profiles.map((p) => p.conciergeLead).filter(Boolean) as CrmConciergeLead[];
  const latestLead = leads.sort((a, b) => (b.lastContactAt || '').localeCompare(a.lastContactAt || ''))[0];
  return {
    ...primary,
    fullName: primary.fullName || others.find((p) => p.fullName)?.fullName,
    emails: [...new Set(profiles.flatMap((p) => p.emails))],
    phones: [...new Set(profiles.flatMap((p) => p.phones))],
    country: primary.country || others.find((p) => p.country)?.country,
    language: primary.language || others.find((p) => p.language)?.language,
    tags: [...new Set(profiles.flatMap((p) => p.tags))],
    pinnedNotes: [...new Set(profiles.map((p) => p.pinnedNotes?.trim()).filter(Boolean))].join(String.fromCharCode(10, 10)),
    notes: byDateDesc(uniqBy(profiles.flatMap((p) => p.notes), (n) => n.id)),
    communications: byDateDesc(uniqBy(profiles.flatMap((p) => p.communications), (c) => c.id)),
    activity: byDateDesc(uniqBy(profiles.flatMap((p) => p.activity), (a) => `${a.at}|${a.text}`)),
    conciergeLead: latestLead
      ? {
          ...latestLead,
          firstContactAt: leads.map((l) => l.firstContactAt).filter(Boolean).sort()[0] || latestLead.firstContactAt,
          memory: newestBotMemory(...leads.map((l) => l.memory)),
          stripeLinks: uniqBy(leads.flatMap((l) => l.stripeLinks || []), (l) => l.id),
          otherNights: uniqBy(
            leads.flatMap((l) => keepOtherNights(l === latestLead ? { otherNights: l.otherNights } : l, latestLead.booking)),
            (b) => `${b.venue}|${b.date}|${b.party}`,
          ),
        }
      : undefined,
  };
}

/** Data più recente in formato ISO UTC; le date non leggibili si saltano. */
function latestIso(values: Array<string | null | undefined>): string | null {
  let best = '';
  for (const v of values) {
    if (!v) continue;
    const ms = Date.parse(v);
    if (!Number.isFinite(ms)) continue;
    const iso = new Date(ms).toISOString();
    if (iso > best) best = iso;
  }
  return best || null;
}

function toIndexEntry(p: CrmCustomerProfile): CrmCustomerIndexEntry {
  const lastComm = p.communications[0]?.at || null;
  const lastLead = p.conciergeLead?.lastContactAt || null;
  const language = p.language || p.conciergeLead?.language;
  return {
    id: p.id,
    fullName: p.fullName,
    emails: p.emails,
    phones: p.phones,
    leadStage: p.leadStage,
    leadStageManual: p.leadStageManual,
    leadStageUpdatedAt: p.leadStageUpdatedAt,
    followUpAt: p.followUpAt,
    followUpReason: p.followUpReason,
    tags: p.tags,
    createdAt: p.createdAt,
    updatedAt: p.updatedAt,
    source: p.source,
    lastContactAt: [lastComm, lastLead].filter(Boolean).sort().pop() || null,
    lastActivityAt: latestIso([
      ...p.notes.map((n) => n.at),
      ...p.communications.map((c) => c.at),
      ...p.activity.map((a) => a.at),
      ...(p.conciergeLead?.stripeLinks || []).map((l) => l.createdAt),
      p.conciergeLead?.firstContactAt,
    ]),
    ...(language ? { language } : {}),
  };
}

/**
 * Il recupero dei profili fuori indice elenca fino a 10.000 file del Blob: si fa al massimo ogni 5 minuti
 * per istanza, legge i profili mancanti in parallelo e li persiste in `customers-index.json` con logica
 * insert-if-absent, così tutte le istanze serverless vedono lo stesso indice riparato senza lost-update.
 */
const PROFILE_SWEEP_INTERVAL_MS = 5 * 60_000;
const CUSTOMER_INDEX_CACHE_TTL_MS = 5_000;
let lastProfileSweepAt = 0;
let lastCompletedProfileSweepAt = 0;
let inFlightProfileSweep: Promise<void> | null = null;
let customerIndexCache: { at: number; entries: CrmCustomerIndexEntry[] } | null = null;
const recoveredProfiles = new Map<string, CrmCustomerIndexEntry>();

export async function insertMissingCustomerIndexEntries(candidates: CrmCustomerIndexEntry[]): Promise<void> {
  if (candidates.length === 0) return;
  const doc = (await readCrmBlobJson<ProfilesIndexDoc>(PROFILES_INDEX_PATH)) || {
    version: 1 as const,
    updatedAt: '',
    customers: [],
  };
  const existingIds = new Set(doc.customers.map((c) => c.id));
  const missingCandidates = uniqBy(
    candidates.filter((e) => isCustomerId(e.id) && !existingIds.has(e.id)),
    (e) => e.id,
  );
  if (missingCandidates.length === 0) return;

  const verified = (
    await mapWithConcurrency(missingCandidates, 8, async (e) => {
      const fresh = await readCustomerProfile(e.id);
      return fresh ? toIndexEntry(fresh) : null;
    })
  ).filter((e): e is CrmCustomerIndexEntry => Boolean(e));
  if (verified.length === 0) return;

  const saved = await updateCustomerIndex((customers) => {
    const present = new Set(customers.map((c) => c.id));
    const toInsert = verified.filter((e) => !present.has(e.id));
    return toInsert.length > 0 ? [...toInsert, ...customers] : null;
  });
  if (saved) for (const e of verified) recoveredProfiles.delete(e.id);
}

/**
 * Unico punto che riscrive l'indice clienti: se un'altra richiesta (bot, chiamate, seconda scheda) lo cambia
 * nel frattempo, si rilegge e si riapplica la modifica. Torna false se non c'era nulla da scrivere.
 */
async function updateCustomerIndex(
  change: (customers: CrmCustomerIndexEntry[]) => CrmCustomerIndexEntry[] | null,
): Promise<boolean> {
  const saved = await updateCrmBlobJson<ProfilesIndexDoc>(PROFILES_INDEX_PATH, (doc) => {
    const customers = change(doc?.customers || []);
    return customers ? { version: 1 as const, updatedAt: new Date().toISOString(), customers } : null;
  });
  if (!saved) return false;
  if (singlePassBlobConfigured()) customerIndexCache = { at: Date.now(), entries: saved.customers };
  return true;
}

async function runProfileSweepOnce(knownIds?: { has(key: string): boolean }): Promise<void> {
  if (inFlightProfileSweep) return inFlightProfileSweep;
  const task = (async () => {
    const baseKnown =
      knownIds ||
      new Set(((await readCrmBlobJson<ProfilesIndexDoc>(PROFILES_INDEX_PATH))?.customers || []).map((c) => c.id));
    const paths = await listCrmBlobPaths(PROFILES_PREFIX, 10_000).catch(() => [] as string[]);
    const missing = paths
      .map((p) => p.slice(PROFILES_PREFIX.length, -5))
      .filter((id) => isCustomerId(id) && !baseKnown.has(id));
    if (missing.length > 0) {
      const read = await mapWithConcurrency(missing, 8, (id) => readCustomerProfile(id));
      const newEntries: CrmCustomerIndexEntry[] = [];
      for (const p of read) {
        if (!p) continue;
        const entry = toIndexEntry(p);
        recoveredProfiles.set(p.id, entry);
        newEntries.push(entry);
      }
      customerIndexCache = null;
      if (newEntries.length > 0) {
        await insertMissingCustomerIndexEntries(newEntries).catch(() => {});
      }
    }
    lastCompletedProfileSweepAt = Date.now();
  })();
  inFlightProfileSweep = task;
  try {
    await task;
  } finally {
    if (inFlightProfileSweep === task) inFlightProfileSweep = null;
  }
}

export async function ensureCustomerIndexSwept(opts?: { force?: boolean }): Promise<CrmCustomerIndexEntry[]> {
  if (inFlightProfileSweep) {
    await inFlightProfileSweep.catch(() => {});
  } else if (
    opts?.force ||
    !singlePassBlobConfigured() ||
    Date.now() - lastCompletedProfileSweepAt > PROFILE_SWEEP_INTERVAL_MS
  ) {
    lastProfileSweepAt = Date.now();
    await runProfileSweepOnce().catch(() => {});
  }
  return listCustomerIndex();
}

export async function listCustomerIndex(): Promise<CrmCustomerIndexEntry[]> {
  if (
    singlePassBlobConfigured() &&
    customerIndexCache &&
    Date.now() - customerIndexCache.at < CUSTOMER_INDEX_CACHE_TTL_MS
  ) {
    return customerIndexCache.entries;
  }
  const doc = await readCrmBlobJson<ProfilesIndexDoc>(PROFILES_INDEX_PATH);
  const byId = new Map((doc?.customers || []).map((c) => [c.id, c]));
  for (const [id, entry] of recoveredProfiles) {
    if (byId.has(id)) recoveredProfiles.delete(id);
    else byId.set(id, entry);
  }
  // In memoria (test e sviluppo) la scansione costa zero: si fa sempre in modo sincrono.
  if (!singlePassBlobConfigured()) {
    await runProfileSweepOnce(byId);
    for (const [id, entry] of recoveredProfiles) {
      if (!byId.has(id)) byId.set(id, entry);
    }
  } else if (Date.now() - lastProfileSweepAt > PROFILE_SWEEP_INTERVAL_MS) {
    lastProfileSweepAt = Date.now();
    if (!doc) {
      await runProfileSweepOnce(byId);
      for (const [id, entry] of recoveredProfiles) {
        if (!byId.has(id)) byId.set(id, entry);
      }
    } else {
      // Non blocca la navigazione interattiva del CRM quando l'indice primario è già stato letto.
      void runProfileSweepOnce(new Set(byId.keys())).catch(() => {});
    }
  }
  const entries = [...byId.values()];
  if (singlePassBlobConfigured()) {
    customerIndexCache = { at: Date.now(), entries };
  }
  return entries;
}

export function resetCustomerIndexSweepForTests(): void {
  lastProfileSweepAt = 0;
  lastCompletedProfileSweepAt = 0;
  inFlightProfileSweep = null;
  recoveredProfiles.clear();
  customerIndexCache = null;
  noMergeCache = null;
}

export async function upsertIndexEntries(entries: CrmCustomerIndexEntry[]): Promise<void> {
  if (entries.length === 0) return;
  try {
    await updateCustomerIndex((customers) => {
      const current = new Map(customers.map((c) => [c.id, c]));
      // Una voce già più recente (altra richiesta arrivata prima) non torna indietro.
      const newer = entries.filter((e) => (current.get(e.id)?.updatedAt || '') <= (e.updatedAt || ''));
      if (newer.length === 0) return null;
      const ids = new Set(newer.map((e) => e.id));
      return [...newer, ...customers.filter((c) => !ids.has(c.id))];
    });
  } catch (error) {
    if (!(error instanceof BlobWriteConflictError)) throw error;
    // I profili sono già salvi: l'elenco si riallinea alla modifica successiva, senza far ripetere l'azione.
    customerIndexCache = null;
    console.error('[customers-index] voci non aggiornate', entries.length);
  }
}

export async function removeCustomerFromIndex(id: string): Promise<void> {
  if (isCustomerId(id)) {
    await deleteCrmBlob(profilePath(id));
  }
  recoveredProfiles.delete(id);
  customerIndexCache = null;
  await updateCustomerIndex((customers) =>
    customers.some((c) => c.id === id) ? customers.filter((c) => c.id !== id) : null,
  );
}

function hasConciergeLeadData(lead?: CrmConciergeLead): boolean {
  if (!lead) return false;
  return Boolean(
    lead.firstContactAt ||
      lead.lastContactAt ||
      lead.lastMessage?.trim() ||
      lead.request?.trim() ||
      (lead.stripeLinks && lead.stripeLinks.length > 0),
  );
}

/**
 * Rimuove da `crm/v1/customers/` solo eventuali profili orfani generati esclusivamente da ordini
 * pre-1-novembre eliminati, preservando al 100% tutti i lead WhatsApp (anche di ottobre), i lead
 * manuali, le note, i tag, le comunicazioni e i profili con ordini o carrelli residui.
 */
export async function purgeOrphanPreNov1CustomerProfiles(
  purgedOrders: SinglePassOrder[],
  remainingSummaries: SinglePassOrderSummary[],
  remainingCarts: AbandonedCartRecord[],
): Promise<string[]> {
  if (purgedOrders.length === 0) return [];

  const doc = await readCrmBlobJson<ProfilesIndexDoc>(PROFILES_INDEX_PATH);
  const byId = new Map((doc?.customers || []).map((c) => [c.id, c]));
  const paths = await listCrmBlobPaths(PROFILES_PREFIX, 10_000);
  const missingIds = paths
    .map((p) => p.slice(PROFILES_PREFIX.length, -5))
    .filter((id) => isCustomerId(id) && !byId.has(id));
  if (missingIds.length > 0) {
    const missingProfiles = await mapWithConcurrency(missingIds, 8, (id) => readCustomerProfile(id));
    for (const p of missingProfiles) {
      if (p) byId.set(p.id, toIndexEntry(p));
    }
  }
  const allProfiles = [...byId.values()];
  if (allProfiles.length === 0) return [];

  const touchedDerivedIds = new Set<string>();
  const touchedEmails = new Set<string>();
  const touchedPhones = new Set<string>();
  const docBearingDerivedIds = new Set<string>();
  for (const o of purgedOrders) {
    const cid = customerIdForOrder(o);
    touchedDerivedIds.add(cid);
    const em = normalizeCustomerEmail(o.customer.email);
    const ph = normalizeWhatsappDigits(o.customer.whatsapp);
    if (em) touchedEmails.add(em);
    if (ph) touchedPhones.add(ph);
    if ((o.documents?.length || 0) > 0) docBearingDerivedIds.add(cid);
  }

  const groupsAfter = groupCustomerIdentities(
    remainingSummaries.map((s) => ({
      id: s.id,
      email: s.email,
      whatsapp: s.whatsapp,
      createdAt: s.createdAt,
    })),
    remainingCarts,
    allProfiles,
  );

  const candidateProfileIds: string[] = [];
  for (const g of groupsAfter) {
    if (g.orderIds.length > 0 || g.cartIds.length > 0) continue;
    const touched =
      g.profileIds.some((pid) => touchedDerivedIds.has(pid)) ||
      g.aliasIds.some((aid) => touchedDerivedIds.has(aid)) ||
      g.emails.some((em) => touchedEmails.has(em)) ||
      g.phones.some((ph) => touchedPhones.has(ph));
    if (!touched) continue;
    if (g.aliasIds.some((aid) => docBearingDerivedIds.has(aid))) continue;
    candidateProfileIds.push(...g.profileIds);
  }

  if (candidateProfileIds.length === 0) return [];

  const deletedIds: string[] = [];
  await mapWithConcurrency(Array.from(new Set(candidateProfileIds)), 6, async (pid) => {
    const p = await readCustomerProfile(pid);
    if (!p) {
      deletedIds.push(pid);
      return;
    }
    if (p.source === 'manuale' || p.source === 'whatsapp') return;
    if (hasConciergeLeadData(p.conciergeLead)) return;
    if (p.pinnedNotes?.trim()) return;
    if (p.notes.length > 0 || p.communications.length > 0 || p.activity.length > 0 || p.tags.length > 0) return;
    if (p.followUpAt || p.leadStageManual) return;

    await deleteCrmBlob(profilePath(pid));
    deletedIds.push(pid);
  });

  if (deletedIds.length > 0 && doc) {
    const delSet = new Set(deletedIds);
    await updateCustomerIndex((customers) => customers.filter((c) => !delSet.has(c.id)));
  }

  return deletedIds;
}

/** Legge (o crea) il profilo, applica la modifica e aggiorna l'indice (salvo `skipIndex` nei lotti). */
export async function updateCustomerProfile(
  id: string,
  mutate: (profile: CrmCustomerProfile) => void,
  opts: { skipIndex?: boolean } = {},
): Promise<CrmCustomerProfile> {
  if (!isCustomerId(id)) throw new Error('ID cliente non valido');
  // Bot, chiamate e operatore scrivono sullo stesso profilo: se cambia nel frattempo si riparte da quello nuovo.
  const saved = await updateCrmBlobJson<CrmCustomerProfile>(profilePath(id), (current) => {
    const startIso = new Date().toISOString();
    const profile = current || emptyProfile(id, startIso);
    const previous = Date.parse(current?.updatedAt || '') || 0;
    mutate(profile);
    // Sempre dopo la versione riletta, altrimenti l'indice terrebbe la voce dell'altra scrittura.
    profile.updatedAt = new Date(Math.max(Date.parse(startIso), previous + 1)).toISOString();
    profile.emails = [...new Set(profile.emails.map(normalizeCustomerEmail).filter(Boolean))];
    profile.phones = [...new Set(profile.phones.map(normalizeWhatsappDigits).filter(Boolean))];
    profile.tags = [...new Set(profile.tags.map((t) => t.trim()).filter(Boolean))].slice(0, 20);
    profile.notes = profile.notes.slice(0, 300);
    profile.communications = profile.communications.slice(0, 300);
    profile.activity = profile.activity.slice(0, 500);
    return profile;
  });
  if (!saved) throw new Error('Profilo cliente non salvato');
  const profile = saved;
  if (!opts.skipIndex) await upsertIndexEntries([toIndexEntry(profile)]);
  return profile;
}

export function profileIndexEntry(profile: CrmCustomerProfile): CrmCustomerIndexEntry {
  return toIndexEntry(profile);
}

// ---------- Raggruppamento clienti ----------

const NO_MERGE_PREFIX = 'crm/v1/identity/no-merge/';

/** `e:<email minuscola>` o `p:<cifre>`; stringa vuota se il recapito non è valido. */
export function identityToken(kind: 'email' | 'phone', value: string | null | undefined): string {
  if (kind === 'email') {
    const em = normalizeCustomerEmail(value);
    return em ? `e:${em}` : '';
  }
  const ph = normalizeWhatsappDigits(value);
  return ph ? `p:${ph}` : '';
}

function cleanIdentityToken(token: string): string {
  const raw = (token || '').trim();
  if (raw.startsWith('e:')) return identityToken('email', raw.slice(2));
  if (raw.startsWith('p:')) return identityToken('phone', raw.slice(2));
  return '';
}

function noMergePath(token: string): string {
  return `${NO_MERGE_PREFIX}${crypto.createHash('sha256').update(token).digest('hex')}.json`;
}

const NO_MERGE_CACHE_TTL_MS = 60_000;
let noMergeCache: { at: number; tokens: Set<string> } | null = null;

/** Recapiti che l'operatore ha dichiarato «non è la stessa persona». */
export async function loadNoMergeTokens(): Promise<Set<string>> {
  const useCache = singlePassBlobConfigured();
  if (useCache && noMergeCache && Date.now() - noMergeCache.at < NO_MERGE_CACHE_TTL_MS) {
    return new Set(noMergeCache.tokens);
  }
  const paths = (await listCrmBlobPaths(NO_MERGE_PREFIX, 1000)).filter((p) => p.endsWith('.json'));
  // Un file assente vale «nessun token»; un errore di lettura sale: con un token perso due persone
  // dichiarate diverse tornerebbero unite. mapWithConcurrency da solo lo scarterebbe in silenzio.
  let readError: unknown = null;
  const docs = await mapWithConcurrency(
    paths,
    8,
    (path) => readCrmBlobJson<{ token?: string }>(path),
    (error) => {
      readError = readError || error;
    },
  );
  if (readError) throw new Error('Elenco dei recapiti separati non leggibile');
  const out = new Set<string>();
  for (const d of docs) {
    const token = cleanIdentityToken(d?.token || '');
    if (token) out.add(token);
  }
  if (useCache) noMergeCache = { at: Date.now(), tokens: new Set(out) };
  return out;
}

/** Da ora le schede non si uniscono più su questo recapito (`e:<email>` o `p:<telefono>`). */
export async function separateSharedContact(token: string): Promise<boolean> {
  const clean = cleanIdentityToken(token);
  if (!clean) return false;
  await writeCrmBlobJson(noMergePath(clean), { token: clean, at: new Date().toISOString() });
  noMergeCache = null;
  return true;
}

export async function undoSeparateSharedContact(token: string): Promise<boolean> {
  const clean = cleanIdentityToken(token);
  if (!clean) return false;
  await deleteCrmBlob(noMergePath(clean));
  noMergeCache = null;
  return true;
}

function identityIdAvoidingTokens(
  email: string | null | undefined,
  phone: string | null | undefined,
  fallback: string,
  noMerge: ReadonlySet<string>,
): string {
  const em = normalizeCustomerEmail(email);
  const ph = normalizeWhatsappDigits(phone);
  return customerIdForIdentity(em && !noMerge.has(`e:${em}`) ? em : '', ph && !noMerge.has(`p:${ph}`) ? ph : '', fallback);
}

class UnionFind {
  private parent = new Map<string, string>();
  find(x: string): string {
    if (!this.parent.has(x)) this.parent.set(x, x);
    let root = x;
    while (this.parent.get(root) !== root) root = this.parent.get(root)!;
    this.parent.set(x, root);
    return root;
  }
  union(a: string, b: string): void {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra !== rb) this.parent.set(rb, ra);
  }
}

export type CustomerIdentityGroup = {
  id: string;
  aliasIds: string[];
  profileIds: string[];
  orderIds: string[];
  cartIds: string[];
  emails: string[];
  phones: string[];
};

type OrderIdentity = Pick<SinglePassOrderSummary, 'id' | 'email' | 'whatsapp' | 'createdAt'>;

type IdentityNode = {
  kind: 'order' | 'cart' | 'profile';
  emails: string[];
  phones: string[];
  createdAt: string;
  derivedId: string;
};

/**
 * Raggruppa ordini, carrelli e profili per email o WhatsApp in comune. L'ID del gruppo è quello
 * del profilo più vecchio, altrimenti l'ID derivato dal primo ordine: resta stabile nel tempo.
 */
export function groupCustomerIdentities(
  orders: OrderIdentity[],
  carts: Array<Pick<AbandonedCartRecord, 'cartSessionId' | 'customer' | 'createdAt'>>,
  profiles: Array<Pick<CrmCustomerIndexEntry, 'id' | 'emails' | 'phones' | 'createdAt'>>,
  /** Recapiti condivisi da persone diverse (`e:<email>` / `p:<cifre>`): su questi non si unisce. */
  noMergeTokens?: ReadonlySet<string>,
): CustomerIdentityGroup[] {
  const uf = new UnionFind();
  const nodes = new Map<string, IdentityNode>();
  const noMerge = noMergeTokens && noMergeTokens.size > 0 ? noMergeTokens : null;
  // ID derivato da un recapito non condiviso: altrimenti due persone con la stessa email
  // «separata» avrebbero lo stesso ID e tornerebbero unite.
  const derivedIdFor = (email: string | null | undefined, phone: string | null | undefined, fallback: string) =>
    noMerge ? identityIdAvoidingTokens(email, phone, fallback, noMerge) : customerIdForIdentity(email, phone, fallback);

  const addNode = (key: string, node: IdentityNode) => {
    const emails = node.emails.map(normalizeCustomerEmail).filter(Boolean);
    const phones = node.phones.map(normalizeWhatsappDigits).filter(Boolean);
    nodes.set(key, { ...node, emails, phones });
    uf.find(key);
    if (node.derivedId) uf.union(key, `id:${node.derivedId}`);
    const free = [...emails.map((em) => `e:${em}`), ...phones.map((ph) => `p:${ph}`)].filter((t) => !noMerge?.has(t));
    // Profilo che contiene un recapito «separato»: i suoi recapiti salvati possono appartenere alle due
    // persone, quindi non le riunisce. Resta legato solo al recapito da cui nasce il suo ID o, se
    // quello è proprio il recapito separato, al primo degli altri.
    if (noMerge && node.kind === 'profile' && free.length < emails.length + phones.length) {
      const own = free.filter(
        (t) => customerIdForIdentity(t.startsWith('e:') ? t.slice(2) : '', t.startsWith('p:') ? t.slice(2) : '', '') === node.derivedId,
      );
      for (const t of own.length > 0 ? own : free.slice(0, 1)) uf.union(key, t);
      return;
    }
    for (const t of free) uf.union(key, t);
  };

  for (const p of profiles) {
    addNode(`profile:${p.id}`, { kind: 'profile', emails: p.emails || [], phones: p.phones || [], createdAt: p.createdAt || '', derivedId: p.id });
  }
  for (const o of orders) {
    addNode(`order:${o.id}`, {
      kind: 'order',
      emails: [o.email],
      phones: [o.whatsapp],
      createdAt: o.createdAt,
      derivedId: derivedIdFor(o.email, o.whatsapp, o.id),
    });
  }
  for (const c of carts) {
    if (!c.customer?.email && !c.customer?.whatsapp) continue;
    addNode(`cart:${c.cartSessionId}`, {
      kind: 'cart',
      emails: [c.customer.email || ''],
      phones: [c.customer.whatsapp || ''],
      createdAt: c.createdAt,
      derivedId: derivedIdFor(c.customer.email, c.customer.whatsapp, c.cartSessionId),
    });
  }

  const groups = new Map<string, Array<[string, IdentityNode]>>();
  for (const [key, node] of nodes) {
    const root = uf.find(key);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root)!.push([key, node]);
  }

  const out: CustomerIdentityGroup[] = [];
  for (const members of groups.values()) {
    const profilesIn = members.filter(([, n]) => n.kind === 'profile').sort((a, b) => a[1].createdAt.localeCompare(b[1].createdAt));
    const ordersIn = members.filter(([, n]) => n.kind === 'order').sort((a, b) => a[1].createdAt.localeCompare(b[1].createdAt));
    const id = profilesIn[0]?.[1].derivedId || ordersIn[0]?.[1].derivedId || members[0][1].derivedId;
    const emails = [...new Set(members.flatMap(([, n]) => n.emails))];
    const phones = [...new Set(members.flatMap(([, n]) => n.phones))];
    const contactAliasIds = [
      ...emails.filter((em) => !noMerge?.has(`e:${em}`)).map((em) => customerIdForIdentity(em, '', '')),
      ...phones.filter((ph) => !noMerge?.has(`p:${ph}`)).map((ph) => customerIdForIdentity('', ph, '')),
    ];
    const aliasIds = [...new Set([...members.map(([, n]) => n.derivedId), ...contactAliasIds])];
    out.push({
      id,
      aliasIds,
      profileIds: profilesIn.map(([, n]) => n.derivedId),
      orderIds: ordersIn.map(([k]) => k.slice('order:'.length)),
      cartIds: members.filter(([, n]) => n.kind === 'cart').map(([k]) => k.slice('cart:'.length)),
      emails,
      phones,
    });
  }
  return out;
}

// ---------- Vista 360 ----------

export type Customer360 = {
  id: string;
  aliasIds: string[];
  /** Tutti i profili salvati che appartengono a questa persona (stesso telefono o email). */
  profileIds?: string[];
  fullName: string;
  emails: string[];
  phones: string[];
  country: string;
  language: string;
  profile: CrmCustomerIndexEntry | null;
  orders: SinglePassOrder[];
  carts: AbandonedCartRecord[];
  paidOrders: SinglePassOrder[];
  totalSpentCents: number;
  lastContactAt: string | null;
  leadStage: LeadStage;
  nextEventDate: string | null;
};

/** Stadio del lead: la scelta manuale vale finché non arriva una vendita o un link più recente. */
export function effectiveLeadStage(
  profile: Pick<CrmCustomerIndexEntry, 'leadStage' | 'leadStageManual' | 'leadStageUpdatedAt'> | null,
  orders: SinglePassOrder[],
  now: Date = new Date(),
): LeadStage {
  // Una fase messa a mano cede solo a un pagamento più recente: un link nuovo non la scavalca.
  const latestPaymentEvent = orders
    .map((o) => o.paidAt || (o.status === 'paid' ? o.createdAt : ''))
    .filter(Boolean)
    .sort()
    .pop();
  if (
    profile?.leadStage &&
    profile.leadStageManual &&
    (!latestPaymentEvent || (profile.leadStageUpdatedAt || '') >= latestPaymentEvent)
  ) {
    return profile.leadStage;
  }
  const computed = leadStageFromOrders(profile, orders, now);
  // Il bot ha visto il pagamento (fase del profilo da «pagato» in su, più recente degli ordini) ma
  // l'ordine del link non risulta ancora pagato nel CRM: vale la fase del profilo.
  const latestOrderEvent = orders
    .map((o) => o.paidAt || o.createdAt)
    .sort()
    .pop();
  const computedBeforePayment =
    computed === 'nuovo_lead' ||
    computed === 'in_contatto' ||
    computed === 'preventivo_inviato' ||
    computed === 'link_stripe_inviato';
  if (
    computedBeforePayment &&
    profile?.leadStage &&
    profile.leadStage !== 'ricontattare' &&
    profile.leadStage !== 'perso' &&
    LEAD_STAGE_RANK[profile.leadStage] >= LEAD_STAGE_RANK.pagato_da_acquistare &&
    (!latestOrderEvent || (profile.leadStageUpdatedAt || '') >= latestOrderEvent)
  ) {
    return profile.leadStage;
  }
  return computed;
}

function leadStageFromOrders(
  profile: Pick<CrmCustomerIndexEntry, 'leadStage' | 'leadStageManual' | 'leadStageUpdatedAt'> | null,
  orders: SinglePassOrder[],
  now: Date,
): LeadStage {
  const statuses = orders.map((o) => effectiveFulfillmentStatus(o, now)).filter(Boolean) as OrderFulfillmentStatus[];
  if (orders.some((o) => o.status === 'paid' && (o.bankTransfer?.balanceDueCents || 0) > 0)) return 'acconto_versato';
  if (statuses.includes('da_acquistare')) return 'pagato_da_acquistare';
  if (statuses.includes('acquistato_da_inviare')) return 'biglietto_acquistato';
  if (
    statuses.some(
      (s) =>
        s === 'inviato_cliente' ||
        s === 'prenotazione_confermata' ||
        s === 'completato_storico' ||
        s === 'non_richiesto',
    )
  ) {
    const paid = orders.filter((o) => o.status === 'paid');
    const allPast =
      paid.length > 0 &&
      paid.every((o) => {
        const d = daysUntilEvent(orderEventDate(o), now);
        return d !== null && d < 0;
      });
    return allPast ? 'evento_concluso' : 'confermato_evaso';
  }
  if (orders.some((o) => o.status === 'awaiting_payment' || o.status === 'payment_failed')) return 'link_stripe_inviato';
  if (statuses.length && statuses.every((s) => s === 'annullato' || s === 'rifiutata_location')) return 'perso';
  return profile?.leadStage || (orders.length ? 'link_stripe_inviato' : 'nuovo_lead');
}

/**
 * Voce d'indice unica per una persona con più profili salvati: stessa regola della scheda
 * (readMergedCustomerProfile). Il profilo principale vince, gli altri riempiono ciò che manca;
 * i tag (quindi anche VIP) si sommano, la fase messa a mano più recente vale per tutti.
 */
export function mergeCustomerIndexEntries(entries: CrmCustomerIndexEntry[]): CrmCustomerIndexEntry | null {
  if (entries.length === 0) return null;
  const primary = entries[0];
  if (entries.length === 1) return primary;
  const others = entries.slice(1);
  const manual = entries
    .filter((e) => e.leadStage && e.leadStageManual)
    .sort((a, b) => (b.leadStageUpdatedAt || '').localeCompare(a.leadStageUpdatedAt || ''))[0];
  const staged = manual || (primary.leadStage ? primary : others.find((e) => e.leadStage));
  const follow = primary.followUpAt ? primary : others.find((e) => e.followUpAt);
  const mergedLanguage = primary.language || others.find((e) => e.language)?.language;
  return {
    ...primary,
    fullName: primary.fullName || others.find((e) => e.fullName)?.fullName,
    emails: [...new Set(entries.flatMap((e) => e.emails || []))],
    phones: [...new Set(entries.flatMap((e) => e.phones || []))],
    tags: [...new Set(entries.flatMap((e) => e.tags || []))],
    leadStage: staged?.leadStage,
    leadStageManual: staged?.leadStageManual,
    leadStageUpdatedAt: staged?.leadStageUpdatedAt,
    followUpAt: follow?.followUpAt,
    followUpReason: follow?.followUpReason,
    source: primary.source || others.find((e) => e.source)?.source,
    lastContactAt: entries.map((e) => e.lastContactAt).filter(Boolean).sort().pop() || null,
    ...(entries.some((e) => e.lastActivityAt !== undefined)
      ? { lastActivityAt: latestIso(entries.map((e) => e.lastActivityAt)) }
      : {}),
    ...(mergedLanguage ? { language: mergedLanguage } : {}),
  };
}

export function buildCustomer360List(
  orders: SinglePassOrder[],
  carts: AbandonedCartRecord[],
  profiles: CrmCustomerIndexEntry[],
  now: Date = new Date(),
  noMergeTokens?: ReadonlySet<string>,
): Customer360[] {
  const groups = groupCustomerIdentities(
    orders.map((o) => ({ id: o.id, email: o.customer.email, whatsapp: o.customer.whatsapp, createdAt: o.createdAt })),
    carts,
    profiles,
    noMergeTokens,
  );
  const orderById = new Map(orders.map((o) => [o.id, o]));
  const cartById = new Map(carts.map((c) => [c.cartSessionId, c]));
  const profileById = new Map(profiles.map((p) => [p.id, p]));

  return groups.map((g) => {
    const gOrders = g.orderIds.map((id) => orderById.get(id)!).filter(Boolean).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const gCarts = g.cartIds.map((id) => cartById.get(id)!).filter(Boolean);
    const profile = mergeCustomerIndexEntries(
      g.profileIds.map((id) => profileById.get(id)).filter((p): p is CrmCustomerIndexEntry => Boolean(p)),
    );
    const paid = gOrders.filter((o) => o.status === 'paid');
    const named = gOrders.find((o) => o.customer.fullName && o.customer.fullName !== 'Cliente Stripe');
    const upcoming = paid
      .map((o) => orderEventDate(o))
      .filter((d): d is string => Boolean(d) && d! >= now.toISOString().slice(0, 10))
      .sort()[0] || null;
    const contactTimes = [
      profile?.lastContactAt,
      ...gOrders.map((o) => o.paidAt || o.createdAt),
      ...gCarts.map((c) => c.updatedAt),
    ].filter(Boolean) as string[];
    return {
      id: g.id,
      aliasIds: g.aliasIds,
      profileIds: g.profileIds,
      fullName: profile?.fullName || named?.customer.fullName || gCarts[0]?.customer?.fullName || gOrders[0]?.customer.fullName || 'Cliente senza nome',
      emails: g.emails,
      phones: g.phones,
      country: gOrders.find((o) => o.customer.country)?.customer.country || '',
      language: gOrders[0]?.customer.spokenLanguages?.[0] || '',
      profile,
      orders: gOrders,
      carts: gCarts,
      paidOrders: paid,
      // Con il solo acconto a bonifico conta quanto è stato davvero ricevuto, non il totale dell'ordine.
      totalSpentCents: paid.reduce(
        (s, o) =>
          s +
          (o.bankTransfer && (o.bankTransfer.balanceDueCents || 0) > 0
            ? Math.min(o.totalCents, o.bankTransfer.totalReceivedCents || 0)
            : o.totalCents) -
          (o.stripe?.refundedCents || 0),
        0,
      ),
      lastContactAt: contactTimes.sort().pop() || null,
      leadStage: effectiveLeadStage(profile, gOrders, now),
      nextEventDate: upcoming,
    };
  });
}

export function findCustomer360(list: Customer360[], id: string): Customer360 | null {
  return list.find((c) => c.id === id) || list.find((c) => c.aliasIds.includes(id)) || null;
}

/** ID cliente per una nuova identità: riusa il gruppo esistente se email o telefono sono già noti. */
export function resolveCustomerIdForIdentity(
  identity: { email?: string; phone?: string },
  orders: OrderIdentity[],
  profiles: CrmCustomerIndexEntry[],
  noMergeTokens?: ReadonlySet<string>,
): string {
  const fallbackKey = `${identity.email}|${identity.phone}`;
  const fallback = noMergeTokens?.size
    ? identityIdAvoidingTokens(identity.email, identity.phone, fallbackKey, noMergeTokens)
    : customerIdForIdentity(identity.email, identity.phone, fallbackKey);
  const probe = { id: '__probe__', email: identity.email || '', whatsapp: identity.phone || '', createdAt: '9999' };
  const groups = groupCustomerIdentities([...orders, probe], [], profiles, noMergeTokens);
  const g = groups.find((x) => x.orderIds.includes('__probe__'));
  // Il probe è il più recente: se il gruppo ha profili o altri ordini, il suo ID è quello già in uso.
  return g && (g.profileIds.length > 0 || g.orderIds.length > 1) ? g.id : fallback;
}

/**
 * Come resolveCustomerIdForIdentity ma costruisce i gruppi una volta sola per un intero lotto.
 * applyConciergeLeads li ricostruiva per ogni lead (lead × ordini): era una delle cause dei 5-6 s
 * per chiamata misurati dal bot.
 */
export function createIdentityResolver(
  orders: OrderIdentity[],
  profiles: CrmCustomerIndexEntry[],
  noMergeTokens?: ReadonlySet<string>,
): (identity: { email?: string; phone?: string }) => string {
  const groups = groupCustomerIdentities(orders, [], profiles, noMergeTokens);
  const byToken = new Map<string, string>();
  for (const g of groups) {
    for (const em of g.emails) if (em && !noMergeTokens?.has(`e:${em}`)) byToken.set(`e:${em}`, g.id);
    for (const ph of g.phones) if (ph && !noMergeTokens?.has(`p:${ph}`)) byToken.set(`p:${ph}`, g.id);
  }
  return (identity) => {
    const em = normalizeCustomerEmail(identity.email || '');
    const ph = normalizeWhatsappDigits(identity.phone || '');
    const fallbackKey = `${identity.email}|${identity.phone}`;
    return (
      (ph && byToken.get(`p:${ph}`)) ||
      (em && byToken.get(`e:${em}`)) ||
      (noMergeTokens?.size
        ? identityIdAvoidingTokens(identity.email, identity.phone, fallbackKey, noMergeTokens)
        : customerIdForIdentity(identity.email, identity.phone, fallbackKey))
    );
  };
}

// ---------- Timeline ----------

export type TimelineEntry = { at: string; kind: string; text: string; orderId?: string | null };

export function buildCustomerTimeline(
  customer: Customer360,
  profile: CrmCustomerProfile | null,
): TimelineEntry[] {
  const out: TimelineEntry[] = [];
  const lead = profile?.conciergeLead;
  if (lead?.firstContactAt) out.push({ at: lead.firstContactAt, kind: 'lead', text: 'Primo contatto su WhatsApp con il Concierge' });
  for (const link of lead?.stripeLinks || []) {
    if (link.createdAt) out.push({ at: link.createdAt, kind: 'link', text: `Link di pagamento inviato su WhatsApp${link.product ? `: ${link.product}` : ''}` });
  }
  for (const cart of customer.carts) {
    out.push({ at: cart.createdAt, kind: 'carrello', text: `Carrello sul sito: ${cart.itemSummary}` });
  }
  for (const o of customer.orders) {
    const what = o.items.map((i) => i.title).join(', ');
    out.push({ at: o.stripe?.linkCreatedAt || o.createdAt, kind: 'ordine', text: `Ordine ${o.id} creato (${what})`, orderId: o.id });
    if (o.paidAt) out.push({ at: o.paidAt, kind: 'pagamento', text: `Pagamento ricevuto per ${o.id}`, orderId: o.id });
    for (const f of o.paymentFailures || []) {
      out.push({ at: f.at, kind: 'fallito', text: `Pagamento non riuscito: ${f.message}`, orderId: o.id });
    }
    if (o.status === 'expired') out.push({ at: o.stripe?.expiresAt || o.updatedAt, kind: 'scaduto', text: `Link o checkout scaduto senza pagamento (${o.id})`, orderId: o.id });
    if (o.fulfillment?.purchasedAt) out.push({ at: o.fulfillment.purchasedAt, kind: 'biglietto', text: `Biglietto acquistato al locale per ${o.id}`, orderId: o.id });
    if (o.fulfillment?.confirmedDoneAt) {
      out.push({
        at: o.fulfillment.confirmedDoneAt,
        kind: 'prenotazione',
        text: `Prenotazione confermata al locale per ${o.id} (nessuna notifica al cliente)`,
        orderId: o.id,
      });
    }
    if (o.fulfillment?.rejectedByVenueAt) {
      out.push({
        at: o.fulfillment.rejectedByVenueAt,
        kind: 'rifiuto_location',
        text: `Prenotazione rifiutata dalla location per ${o.id}`,
        orderId: o.id,
      });
    }
    for (const d of o.documents || []) out.push({ at: d.uploadedAt, kind: 'documento', text: `Documento caricato: ${d.filename}`, orderId: o.id });
    if (o.stripe?.refundedAt) out.push({ at: o.stripe.refundedAt, kind: 'rimborso', text: `Rimborso registrato per ${o.id}`, orderId: o.id });
  }
  for (const n of profile?.notes || []) out.push({ at: n.at, kind: 'nota', text: `Nota: ${n.text}` });
  for (const c of profile?.communications || []) {
    out.push({ at: c.at, kind: 'invio', text: `Invio ${c.channel === 'email' ? 'email' : 'WhatsApp'} (${c.template}): ${c.outcome}`, orderId: c.orderId });
  }
  for (const a of profile?.activity || []) out.push({ at: a.at, kind: a.kind, text: a.text, orderId: a.orderId });
  return out.filter((e) => e.at).sort((a, b) => b.at.localeCompare(a.at));
}
