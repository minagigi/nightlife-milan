import crypto from 'node:crypto';
import { crmSyncSecret } from '@/lib/crmApiAuth';
import { updateCrmBlobJson } from '@/lib/single-pass/store';

/**
 * Lista nominale e biglietti QR delle serate (Luigi, 22 dic 2026: «rilasciare un qr personalizzato che
 * scansioniamo al locale per tenere conto di chi è venuto e chi non è venuto»).
 * Donne: QR subito. Uomini: QR col pagamento online, oppure subito se scelgono di pagare all'ingresso (`door`,
 * Luigi, 23 dic 2026). Tavoli: solo pagati online.
 */
export type IngressiEvent = {
  id: string;
  prefix: string;
  name: string;
  /** Prima e dopo questa finestra il QR si controlla ma non segna nessun ingresso. */
  opens: string;
  closes: string;
  freeUntil: string;
};

export const INGRESSI_EVENTS: IngressiEvent[] = [
  {
    id: 'aston-madison-26-12-2026',
    prefix: 'AM',
    name: 'Aston × Circle · Madison Milano · 26/12/2026',
    opens: '2026-12-26T22:00:00+01:00',
    closes: '2026-12-27T07:00:00+01:00',
    freeUntil: '2026-12-27T01:00:00+01:00',
  },
  {
    id: 'prova',
    prefix: 'PV',
    name: 'Serata di prova',
    opens: '2026-01-01T00:00:00+01:00',
    closes: '2030-01-01T00:00:00+01:00',
    freeUntil: '2030-01-01T00:00:00+01:00',
  },
];

export type Sex = 'D' | 'U';
export type TicketStatus = 'valido' | 'da_pagare' | 'annullato';
export type Ticket = {
  code: string;
  name: string;
  sex: Sex | '';
  /** Vuoto per il solo ingresso. */
  table: string;
  status: TicketStatus;
  phone: string;
  referent: string;
  payment: string;
  /** QR già mandato, si paga in cassa all'arrivo. */
  door?: boolean;
  /** Persone della prenotazione, anche quelle di cui manca il nome. */
  party?: number;
  createdAt: string;
};
type ListDoc = { tickets: Ticket[] };
export type Entry = { at: string; by: string };
type EntriesDoc = { entries: Record<string, Entry> };

const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const CODE_RE = /(?:^|[^A-Z0-9])((?:AM|PV)[A-HJ-KMNP-Z2-9]{10})(?![A-Z0-9])/;
const MAX_TICKETS = 6000;
export const MAX_PEOPLE = 20;

const listPath = (e: IngressiEvent) => `crm/v1/ingressi/${e.id}/lista.json`;
const entriesPath = (e: IngressiEvent) => `crm/v1/ingressi/${e.id}/entrati.json`;

export const findEvent = (id: unknown): IngressiEvent | undefined => INGRESSI_EVENTS.find((e) => e.id === id);
const eventOfCode = (code: string) => INGRESSI_EVENTS.find((e) => code.startsWith(e.prefix));

/** Accetta il codice scritto a mano o l'indirizzo letto dal QR. */
export function readCode(raw: unknown): string {
  return typeof raw === 'string' ? CODE_RE.exec(raw.slice(0, 300).toUpperCase())?.[1] || '' : '';
}

function newCode(e: IngressiEvent): string {
  let s = e.prefix;
  for (let i = 0; i < 10; i++) s += ALPHABET[crypto.randomInt(ALPHABET.length)];
  return s;
}

export const nameKey = (v: string): string =>
  v.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(' ').sort().join(' ');
const clean = (v: unknown, max: number): string =>
  typeof v === 'string' ? v.replace(/[\p{C}\s]+/gu, ' ').trim().slice(0, max) : '';

export type IssueInput = {
  phone: string;
  referent: string;
  people: { name: string; sex: Sex | ''; door?: boolean }[];
  payment: string;
  table: string;
  /** Ingressi pagati in tutto: i posti senza nome diventano «Ospite n di …». */
  seats: number;
  /** Persone della prenotazione dette in chat; 0 se non si sa. */
  party: number;
};

export function readIssueInput(raw: unknown): IssueInput | null {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const phone = clean(r.phone, 30).replace(/\D/g, '');
  const payment = clean(r.payment, 200);
  const people = (Array.isArray(r.people) ? r.people : [])
    .map((p: Record<string, unknown>) => ({
      name: clean(p?.name, 80),
      sex: (p?.sex === 'D' || p?.sex === 'U' ? p.sex : '') as Sex | '',
      door: p?.door === true && p?.sex === 'U',
    }))
    .filter((p) => p.name.length >= 2);
  const seats = Math.max(0, Math.floor(Number(r.seats) || 0));
  const party = Math.min(200, Math.max(0, Math.floor(Number(r.party) || 0)));
  if (phone.length < 7 || phone.length > 18) return null;
  if (people.length > MAX_PEOPLE || seats > 60) return null;
  // Senza nomi va bene solo un pagamento, o il numero di persone da aggiornare.
  if (!people.length && !(payment && seats) && !(party && !payment)) return null;
  return { phone, payment, people, seats, party, referent: clean(r.referent, 80), table: clean(r.table, 60) };
}

/** Pura: aggiorna la lista e torna i biglietti della richiesta. Ripeterla non crea doppioni. */
export function applyIssue(
  tickets: Ticket[],
  input: IssueInput,
  code: () => string,
  now: string,
): { tickets: Ticket[]; issued: Ticket[] } {
  const { phone, payment, table, referent } = input;
  const samePayment = payment ? tickets.filter((t) => t.payment === payment) : [];
  if (samePayment.length) return { tickets, issued: samePayment.filter((t) => t.status === 'valido') };

  const mine = tickets.filter((t) => t.phone === phone);
  const party = input.party || mine.find((t) => t.party)?.party || 0;
  const next = tickets.map((t) => (party && t.phone === phone && t.party !== party ? { ...t, party } : t));
  const issued: Ticket[] = [];
  let paidLeft = payment ? input.seats : 0;
  const put = (name: string, sex: Sex | '', paid: boolean, atDoor = false) => {
    const key = nameKey(name);
    const at = next.findIndex((t) => t.phone === phone && t.status !== 'annullato' && nameKey(t.name) === key);
    const old = at >= 0 ? next[at] : null;
    // Un posto già pagato con un altro acquisto resta com'è.
    if (old && (issued.includes(old) || (paid && old.payment))) return false;
    const status: TicketStatus = paid || old?.status === 'valido' || sex === 'D' || atDoor ? 'valido' : 'da_pagare';
    const ticket: Ticket = {
      code: old?.code || code(),
      name: old?.name || name,
      sex: sex || old?.sex || '',
      table: paid ? table : old?.table || '',
      status,
      phone,
      referent: referent || old?.referent || '',
      payment: paid ? payment : old?.payment || '',
      ...((atDoor || old?.door) && (sex || old?.sex) !== 'D' && !paid && !old?.payment ? { door: true } : {}),
      ...(party ? { party } : {}),
      createdAt: old?.createdAt || now,
    };
    if (at >= 0) next[at] = ticket;
    else next.push(ticket);
    issued.push(ticket);
    return true;
  };

  // Un ingresso singolo pagato copre prima chi ha pagato, poi gli uomini in attesa, poi chi paga alla porta;
  // il tavolo copre tutti, donne comprese.
  const rank = (p: IssueInput['people'][number]) => {
    if (p.sex === 'D') return 3;
    const key = nameKey(p.name);
    if (key === nameKey(referent)) return 0;
    return p.door || mine.some((t) => t.door && t.status !== 'annullato' && nameKey(t.name) === key) ? 2 : 1;
  };
  const order = payment && !table ? [...input.people].sort((a, b) => rank(a) - rank(b)) : input.people;
  // Il pagamento di un amico non ridà il QR a chi è stato annullato nel CRM.
  const cancelled = (name: string) => {
    const same = mine.filter((t) => nameKey(t.name) === nameKey(name));
    return Boolean(payment) && nameKey(name) !== nameKey(referent) && same.length > 0 && same.every((t) => t.status === 'annullato');
  };
  for (const p of order) {
    if (cancelled(p.name)) continue;
    const covered = paidLeft > 0 && (Boolean(table) || p.sex !== 'D');
    if (put(p.name, p.sex, covered, p.door) && covered) paidLeft--;
  }
  const owner = referent || input.people[0]?.name || `+${phone}`;
  for (let n = 2; paidLeft > 0 && n < 200; n++) {
    if (put(`Ospite ${n} di ${owner}`, '', true)) paidLeft--;
  }
  return { tickets: next, issued };
}

export async function issueTickets(event: IngressiEvent, input: IssueInput): Promise<Ticket[]> {
  let issued: Ticket[] = [];
  await updateCrmBlobJson<ListDoc>(listPath(event), (cur) => {
    const before = cur?.tickets || [];
    const out = applyIssue(before, input, () => newCode(event), new Date().toISOString());
    if (out.tickets.length > MAX_TICKETS) throw new Error('LISTA_PIENA');
    issued = out.issued;
    return out.tickets === before ? null : { tickets: out.tickets };
  });
  return issued;
}

async function readDoc<T>(path: string): Promise<T | null> {
  let doc: T | null = null;
  await updateCrmBlobJson<T>(path, (cur) => {
    doc = cur;
    return null;
  });
  return doc;
}

export async function loadIngressi(event: IngressiEvent): Promise<{ tickets: Ticket[]; entries: Record<string, Entry> }> {
  const [list, entries] = await Promise.all([
    readDoc<ListDoc>(listPath(event)),
    readDoc<EntriesDoc>(entriesPath(event)),
  ]);
  return { tickets: list?.tickets || [], entries: entries?.entries || {} };
}

export async function cancelTicket(code: string): Promise<boolean> {
  const event = eventOfCode(code);
  if (!event) return false;
  let found = false;
  await updateCrmBlobJson<ListDoc>(listPath(event), (cur) => {
    found = Boolean(cur?.tickets.some((t) => t.code === code));
    if (!cur || !found) return null;
    return { tickets: cur.tickets.map((t) => (t.code === code ? { ...t, status: 'annullato' as const } : t)) };
  });
  return found;
}

export type DoorOutcome = 'entra' | 'gia_entrato' | 'fuori_orario' | 'da_pagare' | 'annullato' | 'sconosciuto';
export type DoorResult = {
  outcome: DoorOutcome;
  code: string;
  name?: string;
  sex?: Sex | '';
  table?: string;
  at?: string;
  /** Donna in lista gratuita arrivata dopo l'orario dell'omaggio. */
  late?: boolean;
  /** Uomo col QR che paga in cassa. */
  door?: boolean;
  eventName?: string;
};

/** Segna l'ingresso una volta sola, anche con due telefoni alla porta. */
export async function checkIn(code: string, by: string, now = new Date()): Promise<DoorResult> {
  const event = eventOfCode(code);
  const ticket = event && (await readDoc<ListDoc>(listPath(event)))?.tickets.find((t) => t.code === code);
  if (!event || !ticket) return { outcome: 'sconosciuto', code };
  const base = { code, name: ticket.name, sex: ticket.sex, table: ticket.table, eventName: event.name };
  if (ticket.status !== 'valido') return { ...base, outcome: ticket.status };
  const door = Boolean(ticket.door);
  const late = !ticket.payment && !door && now > new Date(event.freeUntil);
  if (now < new Date(event.opens) || now > new Date(event.closes)) return { ...base, outcome: 'fuori_orario' };
  let before: Entry | null = null;
  const at = now.toISOString();
  await updateCrmBlobJson<EntriesDoc>(entriesPath(event), (cur) => {
    before = cur?.entries[code] || null;
    return before ? null : { entries: { ...(cur?.entries || {}), [code]: { at, by } } };
  });
  const seen = before as Entry | null;
  return seen ? { ...base, outcome: 'gia_entrato', at: seen.at } : { ...base, outcome: 'entra', at, late, door };
}

export async function undoCheckIn(code: string): Promise<void> {
  const event = eventOfCode(code);
  if (!event) return;
  await updateCrmBlobJson<EntriesDoc>(entriesPath(event), (cur) => {
    if (!cur?.entries[code]) return null;
    const entries = { ...cur.entries };
    delete entries[code];
    return { entries };
  });
}

/** Per chi ha il telefono scarico: solo nome e stato, mai il numero di telefono. */
export async function searchDoor(event: IngressiEvent, q: string) {
  const words = nameKey(q).split(' ').filter(Boolean);
  if (words.join('').length < 3) return [];
  const { tickets, entries } = await loadIngressi(event);
  return tickets
    .filter((t) => {
      const parts = nameKey(t.name).split(' ');
      return t.status !== 'annullato' && words.every((w) => parts.some((p) => p.startsWith(w)));
    })
    .slice(0, 25)
    .map((t) => ({ code: t.code, name: t.name, table: t.table, status: t.status, door: Boolean(t.door), in: Boolean(entries[t.code]) }));
}

export function ingressiStats(tickets: Ticket[], entries: Record<string, Entry>) {
  const groups = {
    donne: (t: Ticket) => t.sex === 'D' && !t.table,
    uomini: (t: Ticket) => t.sex !== 'D' && !t.table && t.status === 'valido',
    tavoli: (t: Ticket) => Boolean(t.table),
  };
  const live = tickets.filter((t) => t.status === 'valido');
  const count = (f: (t: Ticket) => boolean) => {
    const rows = live.filter(f);
    return { attesi: rows.length, entrati: rows.filter((t) => entries[t.code]).length };
  };
  return {
    totale: count(() => true),
    donne: count(groups.donne),
    uomini: count(groups.uomini),
    tavoli: count(groups.tavoli),
    allaPorta: count((t) => Boolean(t.door)),
    daPagare: tickets.filter((t) => t.status === 'da_pagare').length,
  };
}

/* ---------- accesso di chi sta alla porta: PIN, senza vedere il CRM ---------- */
export const DOOR_COOKIE = 'nlm_porta';
const sign = (what: string) => crypto.createHmac('sha256', crmSyncSecret()).update(`ingressi:${what}`).digest();

/** Otto cifre ricavate dal segreto del server: niente da salvare, si legge nel CRM. */
export function doorPin(): string {
  if (crmSyncSecret().length < 16) return '';
  return String(sign('pin:2026-12').readUInt32BE(0) % 100_000_000).padStart(8, '0');
}
export const doorToken = (): string => sign(`cookie:${doorPin()}`).toString('base64url');

const same = (a: string, b: string): boolean => {
  const h = (v: string) => crypto.createHash('sha256').update(v).digest();
  return Boolean(b) && crypto.timingSafeEqual(h(a), h(b));
};
export const isDoorPin = (v: unknown): boolean => typeof v === 'string' && same(v.replace(/\D/g, ''), doorPin());
export const isDoorToken = (v: string | undefined): boolean => Boolean(v && doorPin()) && same(v as string, doorToken());
