// Scheda Cliente 360: un cliente = tutte le sue vendite (sito, Concierge Stripe, link), carrelli,
// lead WhatsApp, note, invii e documenti. Identità unita per email normalizzata e WhatsApp in cifre.
import { mapWithConcurrency } from '@/lib/blobPrivateRead';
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
  stripeLinks?: Array<{
    id: string;
    url?: string;
    amountCents?: number;
    product?: string;
    createdAt?: string | null;
    paidAt?: string | null;
  }>;
};

export type CrmCustomerProfile = {
  version: 1;
  id: string;
  createdAt: string;
  updatedAt: string;
  fullName?: string;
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
> & { lastContactAt?: string | null };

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
          stripeLinks: uniqBy(leads.flatMap((l) => l.stripeLinks || []), (l) => l.id),
        }
      : undefined,
  };
}

function toIndexEntry(p: CrmCustomerProfile): CrmCustomerIndexEntry {
  const lastComm = p.communications[0]?.at || null;
  const lastLead = p.conciergeLead?.lastContactAt || null;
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
  };
}

/**
 * Il recupero dei profili fuori indice elenca fino a 2.000 file del Blob: era la parte più lenta di ogni
 * chiamata del bot (5-6 s). Si fa al massimo ogni 5 minuti per istanza e i profili mancanti si leggono
 * in parallelo; quelli già recuperati restano in memoria finché l'indice non li contiene.
 */
const PROFILE_SWEEP_INTERVAL_MS = 5 * 60_000;
let lastProfileSweepAt = 0;
const recoveredProfiles = new Map<string, CrmCustomerIndexEntry>();

export async function listCustomerIndex(): Promise<CrmCustomerIndexEntry[]> {
  const doc = await readCrmBlobJson<ProfilesIndexDoc>(PROFILES_INDEX_PATH);
  const byId = new Map((doc?.customers || []).map((c) => [c.id, c]));
  for (const [id, entry] of recoveredProfiles) {
    if (byId.has(id)) recoveredProfiles.delete(id);
    else byId.set(id, entry);
  }
  // In memoria (test e sviluppo) la scansione costa zero: si fa sempre.
  if (!singlePassBlobConfigured() || Date.now() - lastProfileSweepAt > PROFILE_SWEEP_INTERVAL_MS) {
    lastProfileSweepAt = Date.now();
    // Recupero dei profili rimasti fuori dall'indice per scritture concorrenti.
    const paths = await listCrmBlobPaths(PROFILES_PREFIX, 2000).catch(() => [] as string[]);
    const missing = paths
      .map((p) => p.slice(PROFILES_PREFIX.length, -5))
      .filter((id) => isCustomerId(id) && !byId.has(id))
      .slice(0, 100);
    const read = await mapWithConcurrency(missing, 8, (id) => readCustomerProfile(id));
    for (const p of read) {
      if (!p) continue;
      const entry = toIndexEntry(p);
      byId.set(p.id, entry);
      recoveredProfiles.set(p.id, entry);
    }
  }
  return [...byId.values()];
}

export function resetCustomerIndexSweepForTests(): void {
  lastProfileSweepAt = 0;
  recoveredProfiles.clear();
}

export async function upsertIndexEntries(entries: CrmCustomerIndexEntry[]): Promise<void> {
  if (entries.length === 0) return;
  const doc = (await readCrmBlobJson<ProfilesIndexDoc>(PROFILES_INDEX_PATH)) || {
    version: 1 as const,
    updatedAt: '',
    customers: [],
  };
  const ids = new Set(entries.map((e) => e.id));
  const customers = [...entries, ...doc.customers.filter((c) => !ids.has(c.id))];
  await writeCrmBlobJson(PROFILES_INDEX_PATH, {
    version: 1,
    updatedAt: new Date().toISOString(),
    customers,
  } satisfies ProfilesIndexDoc);
}

export async function removeCustomerFromIndex(id: string): Promise<void> {
  const doc = await readCrmBlobJson<ProfilesIndexDoc>(PROFILES_INDEX_PATH);
  if (!doc) return;
  await writeCrmBlobJson(PROFILES_INDEX_PATH, {
    ...doc,
    updatedAt: new Date().toISOString(),
    customers: doc.customers.filter((c) => c.id !== id),
  });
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
    await writeCrmBlobJson(PROFILES_INDEX_PATH, {
      version: 1,
      updatedAt: new Date().toISOString(),
      customers: doc.customers.filter((c) => !delSet.has(c.id)),
    } satisfies ProfilesIndexDoc);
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
  const nowIso = new Date().toISOString();
  const profile = (await readCustomerProfile(id)) || emptyProfile(id, nowIso);
  mutate(profile);
  profile.updatedAt = nowIso;
  profile.emails = [...new Set(profile.emails.map(normalizeCustomerEmail).filter(Boolean))];
  profile.phones = [...new Set(profile.phones.map(normalizeWhatsappDigits).filter(Boolean))];
  profile.tags = [...new Set(profile.tags.map((t) => t.trim()).filter(Boolean))].slice(0, 20);
  profile.notes = profile.notes.slice(0, 300);
  profile.communications = profile.communications.slice(0, 300);
  profile.activity = profile.activity.slice(0, 500);
  await writeCrmBlobJson(profilePath(id), profile);
  if (!opts.skipIndex) await upsertIndexEntries([toIndexEntry(profile)]);
  return profile;
}

export function profileIndexEntry(profile: CrmCustomerProfile): CrmCustomerIndexEntry {
  return toIndexEntry(profile);
}

// ---------- Raggruppamento clienti ----------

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
): CustomerIdentityGroup[] {
  const uf = new UnionFind();
  const nodes = new Map<string, IdentityNode>();

  const addNode = (key: string, node: IdentityNode) => {
    const emails = node.emails.map(normalizeCustomerEmail).filter(Boolean);
    const phones = node.phones.map(normalizeWhatsappDigits).filter(Boolean);
    nodes.set(key, { ...node, emails, phones });
    uf.find(key);
    if (node.derivedId) uf.union(key, `id:${node.derivedId}`);
    for (const em of emails) uf.union(key, `e:${em}`);
    for (const ph of phones) uf.union(key, `p:${ph}`);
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
      derivedId: customerIdForIdentity(o.email, o.whatsapp, o.id),
    });
  }
  for (const c of carts) {
    if (!c.customer?.email && !c.customer?.whatsapp) continue;
    addNode(`cart:${c.cartSessionId}`, {
      kind: 'cart',
      emails: [c.customer.email || ''],
      phones: [c.customer.whatsapp || ''],
      createdAt: c.createdAt,
      derivedId: customerIdForIdentity(c.customer.email, c.customer.whatsapp, c.cartSessionId),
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
    const aliasIds = [...new Set(members.map(([, n]) => n.derivedId))];
    out.push({
      id,
      aliasIds,
      profileIds: profilesIn.map(([, n]) => n.derivedId),
      orderIds: ordersIn.map(([k]) => k.slice('order:'.length)),
      cartIds: members.filter(([, n]) => n.kind === 'cart').map(([k]) => k.slice('cart:'.length)),
      emails: [...new Set(members.flatMap(([, n]) => n.emails))],
      phones: [...new Set(members.flatMap(([, n]) => n.phones))],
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
  const latestOrderEvent = orders
    .map((o) => o.paidAt || o.createdAt)
    .sort()
    .pop();
  if (
    profile?.leadStage &&
    profile.leadStageManual &&
    (!latestOrderEvent || (profile.leadStageUpdatedAt || '') >= latestOrderEvent)
  ) {
    return profile.leadStage;
  }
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

export function buildCustomer360List(
  orders: SinglePassOrder[],
  carts: AbandonedCartRecord[],
  profiles: CrmCustomerIndexEntry[],
  now: Date = new Date(),
): Customer360[] {
  const groups = groupCustomerIdentities(
    orders.map((o) => ({ id: o.id, email: o.customer.email, whatsapp: o.customer.whatsapp, createdAt: o.createdAt })),
    carts,
    profiles,
  );
  const orderById = new Map(orders.map((o) => [o.id, o]));
  const cartById = new Map(carts.map((c) => [c.cartSessionId, c]));
  const profileById = new Map(profiles.map((p) => [p.id, p]));

  return groups.map((g) => {
    const gOrders = g.orderIds.map((id) => orderById.get(id)!).filter(Boolean).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const gCarts = g.cartIds.map((id) => cartById.get(id)!).filter(Boolean);
    const profile = profileById.get(g.profileIds[0]) || null;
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
      totalSpentCents: paid.reduce((s, o) => s + o.totalCents - (o.stripe?.refundedCents || 0), 0),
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
): string {
  const fallback = customerIdForIdentity(identity.email, identity.phone, `${identity.email}|${identity.phone}`);
  const probe = { id: '__probe__', email: identity.email || '', whatsapp: identity.phone || '', createdAt: '9999' };
  const groups = groupCustomerIdentities([...orders, probe], [], profiles);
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
): (identity: { email?: string; phone?: string }) => string {
  const groups = groupCustomerIdentities(orders, [], profiles);
  const byToken = new Map<string, string>();
  for (const g of groups) {
    for (const em of g.emails) if (em) byToken.set(`e:${em}`, g.id);
    for (const ph of g.phones) if (ph) byToken.set(`p:${ph}`, g.id);
  }
  return (identity) => {
    const em = normalizeCustomerEmail(identity.email || '');
    const ph = normalizeWhatsappDigits(identity.phone || '');
    return (
      (ph && byToken.get(`p:${ph}`)) ||
      (em && byToken.get(`e:${em}`)) ||
      customerIdForIdentity(identity.email, identity.phone, `${identity.email}|${identity.phone}`)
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
