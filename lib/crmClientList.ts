// Sezione Clienti del CRM: righe dell'elenco, filtri, ordinamenti, promemoria di ricontatto e recapiti
// che si possono togliere da una scheda. Solo funzioni pure: nessuna lettura, nessuna scrittura.
import {
  blockLevel,
  strongerBlockLevel,
  type ContactBlockEffectiveLevel,
  type ContactBlocks,
} from '@/lib/crmConsent';
import { LEAD_STAGES, isLeadStage, type CrmCustomerProfile, type Customer360, type LeadStage } from '@/lib/crmCustomer360';
import { normalizeCustomerEmail } from '@/lib/crmIdentity';
import {
  parsePageParam,
  parseVipFilter,
  vipFilterMatches,
  vipLevelFromTags,
  type CrmVipFilter,
  type CrmVipLevel,
} from '@/lib/crmListParams';
import { customerSearchIndex, matchesSearchIndex, parseSearchQuery } from '@/lib/crmSearch';
import { normalizeWhatsappDigits } from '@/lib/crmWhatsappOutbox';

export type ClientSort = 'contatto' | 'spesa' | 'nome' | 'ricontatto';

export const CLIENT_SORT_OPTIONS: Array<{ id: ClientSort; label: string }> = [
  { id: 'contatto', label: 'Ultimo contatto (più recente prima)' },
  { id: 'spesa', label: 'Spesa più alta' },
  { id: 'nome', label: 'Nome (A-Z)' },
  { id: 'ricontatto', label: 'Data di ricontatto (più vicina prima)' },
];

export type ClientFilters = {
  q: string;
  fase: LeadStage | 'tutte';
  /** Codice di 2 lettere (vedi `normalizeClientLanguage`); vuoto = tutte. */
  lingua: string;
  vip: CrmVipFilter;
  /** Etichetta del profilo (senza distinzione tra maiuscole e minuscole); vuota = tutte. */
  etichetta: string;
  acquisti: boolean;
  ricontatto: boolean;
  bloccati: boolean;
};

export type FollowUpState = 'nessuno' | 'scaduto' | 'oggi' | 'futuro';

export type ClientRow = {
  id: string;
  name: string;
  /** Primo numero WhatsApp, solo cifre (senza +). */
  phone: string;
  email: string;
  stage: LeadStage;
  stageLabel: string;
  language: string;
  vip: CrmVipLevel;
  /** Etichette del profilo, VIP e VVIP comprese. */
  tags: string[];
  lastContactAt: string | null;
  /** `YYYY-MM-DD`. */
  followUpAt: string | null;
  followUpReason: string;
  followUpState: FollowUpState;
  spentCents: number;
  paidCount: number;
  blocked: ContactBlockEffectiveLevel;
};

type Query = Record<string, string | string[] | undefined>;

function first(q: Query, key: string): string {
  const v = q[key];
  return typeof v === 'string' ? v : '';
}

// ---------- Lingua ----------

function plainLower(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .trim()
    .toLowerCase();
}

/** Nomi di lingua scritti per esteso (ordini del sito, Concierge) e il loro codice; chiavi senza accenti. */
const LANGUAGE_NAME_CODES: Record<string, string> = Object.fromEntries(
  Object.entries({
    italiano: 'it', italian: 'it', italien: 'it', italienisch: 'it',
    english: 'en', inglese: 'en', anglais: 'en', englisch: 'en', inglés: 'en',
    français: 'fr', french: 'fr', francese: 'fr', französisch: 'fr', francés: 'fr',
    deutsch: 'de', german: 'de', tedesco: 'de', allemand: 'de', alemán: 'de',
    español: 'es', spanish: 'es', spagnolo: 'es', espagnol: 'es', spanisch: 'es',
    português: 'pt', portuguese: 'pt', portoghese: 'pt',
    nederlands: 'nl', dutch: 'nl', olandese: 'nl',
    русский: 'ru', russian: 'ru', russo: 'ru',
    中文: 'zh', chinese: 'zh', cinese: 'zh',
    العربية: 'ar', arabic: 'ar', arabo: 'ar',
    polski: 'pl', polish: 'pl', polacco: 'pl',
    română: 'ro', romanian: 'ro', rumeno: 'ro',
  }).map(([name, code]) => [plainLower(name), code]),
);

/** Nome della lingua nell'elenco dei filtri. */
export const CLIENT_LANGUAGE_LABELS: Record<string, string> = {
  it: 'Italiano', en: 'Inglese', fr: 'Francese', de: 'Tedesco', es: 'Spagnolo', pt: 'Portoghese',
  nl: 'Olandese', ru: 'Russo', zh: 'Cinese', ar: 'Arabo', pl: 'Polacco', ro: 'Rumeno',
};

/**
 * Lingua ridotta a un codice di 2 lettere minuscole: «Italiano», «it», «it-IT», «IT» diventano tutti «it».
 * I nomi noti passano dalla tabella (così «Polski» e «Português» non finiscono entrambi in «po»);
 * il resto prende le prime 2 lettere.
 */
export function normalizeClientLanguage(raw: string | null | undefined): string {
  const clean = plainLower(raw || '');
  if (!clean) return '';
  const word = clean.split(/[\s,;/_-]+/)[0] || '';
  if (LANGUAGE_NAME_CODES[word]) return LANGUAGE_NAME_CODES[word];
  const letters = [...word].filter((ch) => /\p{L}/u.test(ch));
  return letters.length >= 2 ? letters.slice(0, 2).join('') : '';
}

export function clientLanguageLabel(code: string): string {
  return CLIENT_LANGUAGE_LABELS[code] || code.toUpperCase();
}

// ---------- Parametri ----------

export function parseClientParams(q: Query): { filters: ClientFilters; ord: ClientSort; page: number } {
  const fase = first(q, 'fase');
  const ord = first(q, 'ord');
  return {
    filters: {
      q: first(q, 'q').trim().slice(0, 200),
      fase: isLeadStage(fase) ? fase : 'tutte',
      lingua: normalizeClientLanguage(first(q, 'lingua').slice(0, 40)),
      vip: parseVipFilter(first(q, 'vip')),
      etichetta: first(q, 'etichetta').trim().slice(0, 60),
      acquisti: first(q, 'acquisti') === '1',
      ricontatto: first(q, 'ricontatto') === '1',
      bloccati: first(q, 'bloccati') === '1',
    },
    ord: ord === 'spesa' || ord === 'nome' || ord === 'ricontatto' ? ord : 'contatto',
    page: parsePageParam(first(q, 'p')),
  };
}

/** Un filtro diverso da «tutti» è attivo (la ricerca compresa). */
export function hasActiveClientFilters(f: ClientFilters): boolean {
  return Boolean(f.q || f.fase !== 'tutte' || f.lingua || f.vip !== 'all' || f.etichetta || f.acquisti || f.ricontatto || f.bloccati);
}

/** Parametri che servono solo a mostrare un avviso: non restano nei link. */
const TRANSIENT_KEYS = ['esito', 'nuovo'];

/**
 * Indirizzo dell'elenco con i parametri correnti più le modifiche (`null` o '' tolgono il parametro).
 * Gli avvisi già mostrati (`esito`, `nuovo`) non si portano dietro.
 */
export function clientiHref(crmPath: string, current: URLSearchParams, overrides: Record<string, string | null> = {}): string {
  const sp = new URLSearchParams(current);
  for (const key of TRANSIENT_KEYS) sp.delete(key);
  for (const [key, value] of Object.entries(overrides)) {
    if (value === null || value === '') sp.delete(key);
    else sp.set(key, value);
  }
  const qs = sp.toString();
  return `${crmPath}/clienti${qs ? `?${qs}` : ''}`;
}

// ---------- Promemoria ----------

const DAY_ONLY = /^\d{4}-\d{2}-\d{2}$/;

/** Data del promemoria `YYYY-MM-DD`, oppure null se assente o non leggibile. */
export function followUpDay(raw: string | null | undefined): string | null {
  const day = (raw || '').trim().slice(0, 10);
  return DAY_ONLY.test(day) ? day : null;
}

/** Promemoria rispetto a oggi a Roma (`YYYY-MM-DD`). */
export function followUpStateOf(raw: string | null | undefined, todayRome: string): FollowUpState {
  const day = followUpDay(raw);
  if (!day) return 'nessuno';
  if (day < todayRome) return 'scaduto';
  if (day === todayRome) return 'oggi';
  return 'futuro';
}

/** Giorno `YYYY-MM-DD` spostato di N giorni (calendario, senza fusi). */
export function addDaysToDay(day: string, days: number): string {
  return new Date(Date.parse(`${day}T12:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);
}

const DAY_FORMAT = new Intl.DateTimeFormat('it-IT', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' });

/** «12 dic 2026» per un giorno `YYYY-MM-DD`; il valore com'è se non è una data. */
export function followUpLabel(raw: string | null | undefined): string {
  const day = followUpDay(raw);
  if (!day) return (raw || '').trim();
  return DAY_FORMAT.format(new Date(`${day}T12:00:00Z`));
}

/** Clienti con un promemoria scaduto o di oggi: `due` in tutto, `late` quelli in ritardo. */
export function countDueFollowUps(customers: Customer360[], todayRome: string): { due: number; late: number } {
  let due = 0;
  let late = 0;
  for (const c of customers) {
    const state = followUpStateOf(c.profile?.followUpAt, todayRome);
    if (state === 'scaduto' || state === 'oggi') due += 1;
    if (state === 'scaduto') late += 1;
  }
  return { due, late };
}

// ---------- Righe ----------

const EMPTY_BLOCKS: ContactBlocks = { phones: new Map(), emails: new Map() };

/** Il blocco più forte tra tutti i recapiti della persona (la semina vale anche a registro non leggibile). */
function customerBlockLevel(c: Customer360, blocks: ContactBlocks | null): ContactBlockEffectiveLevel {
  const reg = blocks || EMPTY_BLOCKS;
  let level: ContactBlockEffectiveLevel = 'none';
  for (const phone of c.phones) level = strongerBlockLevel(level, blockLevel(reg, { phone }));
  for (const email of c.emails) level = strongerBlockLevel(level, blockLevel(reg, { email }));
  return level;
}

export function buildClientRows(customers: Customer360[], blocks: ContactBlocks | null, todayRome: string): ClientRow[] {
  return customers.map((c) => {
    const followUpAt = followUpDay(c.profile?.followUpAt);
    return {
      id: c.id,
      name: c.fullName,
      phone: c.phones[0] || '',
      email: c.emails[0] || '',
      stage: c.leadStage,
      stageLabel: LEAD_STAGES.find((s) => s.id === c.leadStage)?.label || c.leadStage,
      language: normalizeClientLanguage(c.language || c.profile?.language),
      vip: vipLevelFromTags(c.profile?.tags),
      tags: [...(c.profile?.tags || [])],
      lastContactAt: c.lastContactAt,
      followUpAt,
      followUpReason: followUpAt ? (c.profile?.followUpReason || '').trim() : '',
      followUpState: followUpStateOf(followUpAt, todayRome),
      spentCents: c.totalSpentCents,
      paidCount: c.paidOrders.length,
      blocked: customerBlockLevel(c, blocks),
    };
  });
}

/** Lingue presenti nelle righe, in ordine alfabetico del codice. */
export function clientLanguageOptions(rows: ClientRow[]): string[] {
  return [...new Set(rows.map((r) => r.language).filter(Boolean))].sort();
}

/** Etichette presenti nelle righe (VIP e VVIP hanno il loro filtro), una volta sola per scrittura. */
export function clientTagOptions(rows: ClientRow[]): string[] {
  const byKey = new Map<string, string>();
  for (const r of rows) {
    for (const tag of r.tags) {
      const key = tag.trim().toLowerCase();
      if (!key || key === 'vip' || key === 'vvip' || byKey.has(key)) continue;
      byKey.set(key, tag.trim());
    }
  }
  return [...byKey.values()].sort((a, b) => a.localeCompare(b, 'it', { sensitivity: 'base' }));
}

export function filterClientRows(rows: ClientRow[], customers: Map<string, Customer360>, f: ClientFilters): ClientRow[] {
  const search = parseSearchQuery(f.q);
  const tag = f.etichetta.trim().toLowerCase();
  return rows.filter((row) => {
    if (f.fase !== 'tutte' && row.stage !== f.fase) return false;
    if (f.lingua && row.language !== f.lingua) return false;
    if (!vipFilterMatches(f.vip, row.vip)) return false;
    if (tag && !row.tags.some((t) => t.trim().toLowerCase() === tag)) return false;
    if (f.acquisti && row.paidCount === 0) return false;
    if (f.ricontatto && row.followUpState !== 'scaduto' && row.followUpState !== 'oggi') return false;
    if (f.bloccati && row.blocked === 'none') return false;
    if (search.raw) {
      const customer = customers.get(row.id);
      const index = customerSearchIndex(
        customer || { fullName: row.name, emails: row.email ? [row.email] : [], phones: row.phone ? [row.phone] : [], profile: null, orders: [], carts: [] },
      );
      if (!matchesSearchIndex(index, search)) return false;
    }
    return true;
  });
}

const byName = (a: ClientRow, b: ClientRow) => a.name.localeCompare(b.name, 'it', { sensitivity: 'base' }) || a.id.localeCompare(b.id);
const byContactDesc = (a: ClientRow, b: ClientRow) => (b.lastContactAt || '').localeCompare(a.lastContactAt || '');

export function sortClientRows(rows: ClientRow[], ord: ClientSort): ClientRow[] {
  const out = [...rows];
  switch (ord) {
    case 'spesa':
      return out.sort((a, b) => b.spentCents - a.spentCents || byContactDesc(a, b) || byName(a, b));
    case 'nome':
      return out.sort(byName);
    case 'ricontatto':
      // Prima chi ha un promemoria, dal più vecchio (quindi i ritardi in cima); poi gli altri per ultimo contatto.
      return out.sort((a, b) => {
        if (a.followUpAt && b.followUpAt) return a.followUpAt.localeCompare(b.followUpAt) || byName(a, b);
        if (a.followUpAt) return -1;
        if (b.followUpAt) return 1;
        return byContactDesc(a, b) || byName(a, b);
      });
    default:
      return out.sort((a, b) => byContactDesc(a, b) || byName(a, b));
  }
}

/** Promemoria scaduti e di oggi, dal più vecchio. */
export function dueFollowUps(rows: ClientRow[]): ClientRow[] {
  return rows
    .filter((r) => r.followUpState === 'scaduto' || r.followUpState === 'oggi')
    .sort((a, b) => (a.followUpAt || '').localeCompare(b.followUpAt || '') || byName(a, b));
}

// ---------- Recapiti che si possono togliere ----------

export type ContactRemoval = {
  kind: 'email' | 'phone';
  /** Email minuscola o telefono in sole cifre. */
  value: string;
  removable: boolean;
  /** Perché resta (vuoto se si può togliere). */
  reason: string;
};

type ProfileContacts = { id: string; emails: string[]; phones: string[]; fromConcierge?: boolean };

/**
 * Recapiti della persona e, per ognuno, se si può togliere: solo quelli salvati su un profilo e assenti da
 * ordini e carrelli (lì tornerebbero subito), mai l'ultimo recapito della persona né l'ultimo di un profilo
 * (la scheda unita si staccherebbe senza recapiti).
 */
export function removableContacts(
  customer: Pick<Customer360, 'emails' | 'phones' | 'orders' | 'carts'>,
  profiles: ProfileContacts[],
): ContactRemoval[] {
  const fromRecords = new Set<string>();
  for (const o of customer.orders) {
    const em = normalizeCustomerEmail(o.customer.email);
    const ph = normalizeWhatsappDigits(o.customer.whatsapp);
    if (em) fromRecords.add(`e:${em}`);
    if (ph) fromRecords.add(`p:${ph}`);
  }
  for (const c of customer.carts) {
    const em = normalizeCustomerEmail(c.customer?.email);
    const ph = normalizeWhatsappDigits(c.customer?.whatsapp);
    if (em) fromRecords.add(`e:${em}`);
    if (ph) fromRecords.add(`p:${ph}`);
  }
  const saved = profiles.map((p) => ({
    fromConcierge: Boolean(p.fromConcierge),
    tokens: new Set([
      ...p.emails.map((e) => normalizeCustomerEmail(e)).filter(Boolean).map((e) => `e:${e}`),
      ...p.phones.map((ph) => normalizeWhatsappDigits(ph)).filter(Boolean).map((ph) => `p:${ph}`),
    ]),
  }));
  const total = customer.emails.length + customer.phones.length;
  const all: Array<{ kind: 'email' | 'phone'; value: string }> = [
    ...customer.phones.map((value) => ({ kind: 'phone' as const, value })),
    ...customer.emails.map((value) => ({ kind: 'email' as const, value })),
  ];
  return all.map(({ kind, value }) => {
    const token = `${kind === 'email' ? 'e' : 'p'}:${value}`;
    const holders = saved.filter((p) => p.tokens.has(token));
    let reason = '';
    if (fromRecords.has(token)) reason = 'compare in un ordine o in un carrello';
    else if (holders.length === 0) reason = 'non è salvato nella scheda';
    else if (holders.length > 1) reason = 'tiene unite più schede: per dividerle usa «Non è la stessa persona»';
    else if (kind === 'phone' && holders.some((p) => p.fromConcierge)) reason = 'è il numero della chat col Concierge, tornerebbe al prossimo aggiornamento';
    else if (total <= 1) reason = 'è l’unico recapito';
    else if (holders.some((p) => p.tokens.size <= 1)) reason = 'è l’unico recapito di una scheda unita a questa';
    return { kind, value, removable: !reason, reason };
  });
}

/**
 * Perché la scheda non si può eliminare; stringa vuota = si può. Con un ordine, un carrello o un link di pagamento
 * la persona resta comunque nel CRM. Una scheda unita non si elimina: potrebbe tenere dentro un'altra persona.
 * `profiles`: i profili salvati della persona, letti per intero.
 */
export function cardRemovalBlock(
  customer: Pick<Customer360, 'orders' | 'carts' | 'profile' | 'profileIds'>,
  profiles: Array<Pick<CrmCustomerProfile, 'conciergeLead'>>,
): string {
  if (customer.orders.length > 0) return 'ha un ordine';
  if (customer.carts.length > 0) return 'ha un carrello';
  if (!customer.profile) return 'non c’è una scheda salvata';
  if (profiles.length > 1 || (customer.profileIds || []).length > 1) return 'è unita ad altre schede, prima vanno divise';
  if (profiles.some((p) => (p.conciergeLead?.stripeLinks || []).length > 0)) return 'ha ricevuto un link di pagamento';
  return '';
}
