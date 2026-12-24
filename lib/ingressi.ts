import crypto from 'node:crypto';
import { crmSyncSecret } from '@/lib/crmApiAuth';
import { nameKey } from '@/lib/crmIdentity';
import { normalizeWhatsappDigits } from '@/lib/crmWhatsappOutbox';
import { updateCrmBlobJson } from '@/lib/single-pass/store';

/**
 * Lista nominale e biglietti QR delle serate (Luigi, 22 dic 2026: «rilasciare un qr personalizzato che
 * scansioniamo al locale per tenere conto di chi è venuto e chi non è venuto»).
 * Donne: QR subito. Uomini: QR col pagamento online, oppure subito se scelgono di pagare all'ingresso (`door`,
 * Luigi, 23 dic 2026). Tavoli (Luigi, 24 dic 2026: «si prenota e paga il giorno dell'evento»): QR subito, il tavolo
 * si paga al locale una volta sola e l'ingresso è compreso. Inviti: chi lascia il contatto e tace riceve un QR a suo nome
 * (`invite`); se non sappiamo se è donna o uomo il biglietto è neutro (`sex: ''` con `door`) e decide la cassa.
 */
export type IngressiEvent = {
  id: string;
  prefix: string;
  name: string;
  /** Prima e dopo questa finestra il QR si controlla ma non segna nessun ingresso. */
  opens: string;
  closes: string;
  freeUntil: string;
  /** Prezzo e posti di ogni tavolo; `single`: ce n'è uno solo. */
  tables?: Record<string, { eur: number; seats: number; single?: boolean }>;
  /** Donne: tetto dei QR, e primi gruppi (da `groupMin` in su) col tavolo e la bottiglia offerta. */
  women?: { max: number; groups: number; groupMin: number };
};

export const INGRESSI_EVENTS: IngressiEvent[] = [
  {
    id: 'aston-madison-26-12-2026',
    prefix: 'AM',
    name: 'Aston × Circle · Madison Milano · 26/12/2026',
    opens: '2026-12-26T22:00:00+01:00',
    closes: '2026-12-27T07:00:00+01:00',
    freeUntil: '2026-12-27T01:00:00+01:00',
    tables: {
      'Tavolo Pista': { eur: 250, seats: 5 },
      'Tavolo Privé': { eur: 600, seats: 6 },
      'Tavolo Super Privé': { eur: 900, seats: 6 },
      'Tavolo Zona Tonino': { eur: 1500, seats: 10 },
      'Tavolo Elite': { eur: 3000, seats: 10 },
      'Tavolo Tonino': { eur: 10000, seats: 15, single: true },
    },
    women: { max: 1000, groups: 20, groupMin: 5 },
  },
  {
    id: 'prova',
    prefix: 'PV',
    name: 'Serata di prova',
    opens: '2026-01-01T00:00:00+01:00',
    closes: '2030-01-01T00:00:00+01:00',
    freeUntil: '2030-01-01T00:00:00+01:00',
    women: { max: 1000, groups: 20, groupMin: 5 },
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
  /** Quando il tavolo prenotato è stato incassato al locale. */
  cash?: string;
  /** QR già mandato, si paga in cassa all'arrivo. */
  door?: boolean;
  /** QR mandato di nostra iniziativa a chi non ha risposto: sparisce appena la persona si fa viva. */
  invite?: boolean;
  /** Persone della prenotazione, anche quelle di cui manca il nome. */
  party?: number;
  /** Da dove arriva: `sito` = modulo delle donne nella pagina evento. Assente = WhatsApp o CRM. */
  origin?: 'sito';
  /** Lingua della pagina in cui si è registrata, per i messaggi. */
  lang?: string;
  /** Gruppo di donne con tavolo e bottiglia offerta: numero del gruppo, da 1 a `women.groups`. */
  bottle?: number;
  createdAt: string;
};
export type ListDoc = { tickets: Ticket[] };
export type Entry = { at: string; by: string };
type EntriesDoc = { entries: Record<string, Entry> };

const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const CODE_RE = /(?:^|[^A-Z0-9])((?:AM|PV)[A-HJ-KMNP-Z2-9]{10})(?![A-Z0-9])/;
export const MAX_TICKETS = 6000;
export const MAX_PEOPLE = 20;

/** «2 × Tavolo Pista» vale due tavoli. Null se il tavolo non è nel listino della serata. */
export function tableInfo(event: IngressiEvent, table: string): { eur: number; seats: number; single: boolean } | null {
  const m = /^(?:([1-9]) × )?(.+)$/.exec(table);
  const t = m && event.tables?.[m[2]];
  if (!m || !t || (t.single && m[1])) return null;
  const n = Number(m[1] || 1);
  return { eur: t.eur * n, seats: t.seats * n, single: Boolean(t.single) };
}

/** Tavolo prenotato in chat e non ancora incassato. */
export const tableDue = (t: Ticket): boolean => Boolean(t.table) && !t.payment && !t.cash;
/** Ingresso singolo da pagare in cassa: chi è a un tavolo ha l'ingresso compreso. */
export const paysAtDoor = (t: Ticket): boolean => Boolean(t.door) && !t.table;

export const listPath = (e: IngressiEvent) => `crm/v1/ingressi/${e.id}/lista.json`;
const entriesPath = (e: IngressiEvent) => `crm/v1/ingressi/${e.id}/entrati.json`;

export const findEvent = (id: unknown): IngressiEvent | undefined => INGRESSI_EVENTS.find((e) => e.id === id);
const eventOfCode = (code: string) => INGRESSI_EVENTS.find((e) => code.startsWith(e.prefix));

/** Accetta il codice scritto a mano o l'indirizzo letto dal QR. */
export function readCode(raw: unknown): string {
  return typeof raw === 'string' ? CODE_RE.exec(raw.slice(0, 300).toUpperCase())?.[1] || '' : '';
}

export function newCode(e: IngressiEvent): string {
  let s = e.prefix;
  for (let i = 0; i < 10; i++) s += ALPHABET[crypto.randomInt(ALPHABET.length)];
  return s;
}

export { nameKey };
const clean = (v: unknown, max: number): string =>
  typeof v === 'string' ? v.replace(/[\p{C}\s]+/gu, ' ').trim().slice(0, max) : '';

export type IssueInput = {
  phone: string;
  referent: string;
  /** `replaces`: il nome scritto sul QR dell'invito, quando la persona lo corregge. */
  people: { name: string; sex: Sex | ''; door?: boolean; replaces?: string }[];
  payment: string;
  table: string;
  /** Ingressi pagati in tutto: i posti senza nome diventano «Ospite n di …». */
  seats: number;
  /** Persone della prenotazione dette in chat; 0 se non si sa. */
  party: number;
  invite: boolean;
  /** Gruppo di sole donne: chiede uno dei tavoli con bottiglia offerta, se ce ne sono ancora. */
  bottle: boolean;
};

export function readIssueInput(raw: unknown): IssueInput | null {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const phone = clean(r.phone, 30).replace(/\D/g, '');
  const payment = clean(r.payment, 200);
  const people = (Array.isArray(r.people) ? r.people : [])
    .map((p: Record<string, unknown>) => ({
      name: clean(p?.name, 80),
      sex: (p?.sex === 'D' || p?.sex === 'U' ? p.sex : '') as Sex | '',
      door: p?.door === true && p?.sex !== 'D',
      replaces: clean(p?.replaces, 80),
    }))
    .filter((p) => p.name.length >= 2);
  const seats = Math.max(0, Math.floor(Number(r.seats) || 0));
  const party = Math.min(200, Math.max(0, Math.floor(Number(r.party) || 0)));
  if (phone.length < 7 || phone.length > 18) return null;
  if (people.length > MAX_PEOPLE || seats > 60) return null;
  const invite = r.invite === true;
  // Un invito è un nome solo, mai un pagamento, e ha sempre un QR valido.
  if (invite && (people.length !== 1 || payment || seats || (people[0].sex !== 'D' && !people[0].door))) return null;
  // Senza nomi va bene solo un pagamento, o il numero di persone da aggiornare.
  const table = clean(r.table, 60);
  if (!people.length && !(payment && seats) && !((party || table) && !payment)) return null;
  return { phone, payment, people, seats, party, invite, bottle: r.bottle === true, referent: clean(r.referent, 80), table };
}

/**
 * Pura: dà il tavolo a tutti i biglietti non pagati di un numero, fino ai posti del tavolo; vuoto lo toglie.
 * Chi avanza resta in lista col suo ingresso. Un tavolo già pagato online non si tocca.
 */
export function reserveTable(tickets: Ticket[], event: IngressiEvent, phone: string, table: string): Ticket[] {
  const info = tableInfo(event, table);
  if (table && !info) throw new Error('TAVOLO');
  const live = tickets.filter((t) => t.phone === phone && t.status !== 'annullato');
  if (live.some((t) => t.table && t.payment)) return tickets;
  if (info?.single && tickets.some((t) => t.phone !== phone && t.status !== 'annullato' && t.table === table)) throw new Error('TAVOLO_OCCUPATO');
  const free = live.filter((t) => !t.payment).sort((a, b) => Number(Boolean(b.table)) - Number(Boolean(a.table)));
  const seated = new Set(info ? free.slice(0, info.seats).map((t) => t.code) : []);
  const cash = live.find((t) => t.table === table && t.cash)?.cash;
  const codes = new Set(free.map((t) => t.code));
  return tickets.map((t) => {
    if (!codes.has(t.code)) return t;
    const { cash: _paid, invite: _seen, ...rest } = t;
    // Tolto il tavolo, ognuno torna com'era: la donna gratis, gli altri in cassa.
    const base: Ticket = { ...rest, status: 'valido', ...(t.sex === 'D' ? {} : { door: true }) };
    if (!seated.has(t.code)) return { ...base, table: '', ...(t.invite && !table ? { invite: true } : {}) };
    return { ...base, table, ...(cash ? { cash } : {}) };
  });
}

const isUnnamed = (t: Ticket) => /^Ospite \d+ di /.test(t.name);
/** QR preso sul sito per un'amica che non ha ancora scritto il suo nome. */
export const awaitsName = (t: Ticket): boolean => t.origin === 'sito' && t.status === 'valido' && isUnnamed(t);

const live = (tickets: Ticket[]) => tickets.filter((t) => t.status !== 'annullato');
export const womenCount = (tickets: Ticket[]): number => live(tickets).filter((t) => t.sex === 'D').length;
const bottleNumbers = (tickets: Ticket[]) => new Set(live(tickets).flatMap((t) => (t.bottle ? [t.bottle] : [])));

/** Tetti delle donne e quanto ne è già andato; null se la serata non li ha. */
export function womenLimits(event: IngressiEvent, tickets: Ticket[]) {
  if (!event.women) return null;
  return { donneMax: event.women.max, donne: womenCount(tickets), gruppiMax: event.women.groups, gruppi: bottleNumbers(tickets).size };
}

/**
 * Pura: dà al gruppo di un numero il primo tavolo con bottiglia libero. Va chiamata dentro la scrittura della lista:
 * sito e WhatsApp contano così gli stessi 20 tavoli. Se sono finiti, o il gruppo è piccolo, la lista resta com'è.
 */
export function grantBottle(tickets: Ticket[], event: IngressiEvent, phone: string): Ticket[] {
  const mine = live(tickets).filter((t) => t.phone === phone);
  const people = Math.max(mine.length, ...mine.map((t) => t.party || 0));
  if (!event.women || people < event.women.groupMin) return tickets;
  const taken = bottleNumbers(tickets);
  let n = mine.find((t) => t.bottle)?.bottle || 0;
  if (!n) {
    if (taken.size >= event.women.groups) return tickets;
    for (n = 1; taken.has(n); n++);
  }
  if (mine.every((t) => t.bottle === n)) return tickets;
  return tickets.map((t) => (t.phone === phone && t.status !== 'annullato' ? { ...t, bottle: n } : t));
}

/** Pura: aggiorna la lista e torna i biglietti della richiesta. Ripeterla non crea doppioni. */
export function applyIssue(
  tickets: Ticket[],
  input: IssueInput,
  code: () => string,
  now: string,
  event: IngressiEvent = INGRESSI_EVENTS[0],
): { tickets: Ticket[]; issued: Ticket[] } {
  const { phone, payment, table, referent, invite } = input;
  const samePayment = payment ? tickets.filter((t) => t.payment === payment) : [];
  if (samePayment.length) return { tickets, issued: samePayment.filter((t) => t.status === 'valido') };

  const mine = tickets.filter((t) => t.phone === phone);
  if (invite) {
    // Un invito per numero: ripeterlo ridà lo stesso codice; chi è già in lista o è stato annullato non si tocca.
    if (mine.length) return { tickets, issued: mine.filter((t) => t.invite && t.status === 'valido') };
    const { name, sex } = input.people[0];
    const key = nameKey(name);
    // Già in lista col nome completo, magari dal telefono di un'amica.
    if (key.includes(' ') && tickets.some((t) => t.status !== 'annullato' && nameKey(t.name) === key)) return { tickets, issued: [] };
    const ticket: Ticket = {
      code: code(), name, sex, table: '', status: 'valido', phone, referent: referent || name, payment: '',
      ...(sex === 'D' ? {} : { door: true }), invite: true, createdAt: now,
    };
    return { tickets: [...tickets, ticket], issued: [ticket] };
  }
  const party = input.party || mine.find((t) => t.party)?.party || 0;
  const bottle = live(mine).find((t) => t.bottle)?.bottle;
  // Chi risponde non è più un invito in sospeso.
  const next = tickets.map((t) => {
    if (t.phone !== phone || (!t.invite && (!party || t.party === party))) return t;
    const { invite: _seen, ...rest } = t;
    return party ? { ...rest, party } : rest;
  });
  const invited = mine.find((t) => t.invite && t.status === 'valido');
  let pending = invited?.code || '';
  /** Stessa persona dell'invito: lo dice lei, o il nome nuovo contiene tutto quello vecchio («Zineb» → «Zineb Haddad»). */
  const isInvited = (p: IssueInput['people'][number]) => {
    if (!invited) return false;
    if (p.replaces && nameKey(p.replaces)) return nameKey(p.replaces) === nameKey(invited.name);
    const words = nameKey(p.name).split(' ');
    return nameKey(invited.name).split(' ').every((w) => w.length > 2 && words.some((x) => x.startsWith(w)));
  };
  const issued: Ticket[] = [];
  let paidLeft = payment ? input.seats : 0;
  const put = (name: string, sex: Sex | '', paid: boolean, atDoor = false, fromInvite = false) => {
    const key = nameKey(name);
    let at = next.findIndex((t) => t.phone === phone && t.status !== 'annullato' && nameKey(t.name) === key);
    // Stesso codice, cambia solo il nome: l'invito intestato al soprannome, o l'«Ospite n» già pagato che ora ha un nome.
    // Chi si è registrata sul sito e in chat scrive solo il nome di battesimo è sempre lei.
    if (at < 0 && !payment) {
      const words = key.split(' ');
      at = next.findIndex((t) => t.origin === 'sito' && t.phone === phone && t.status === 'valido' && !isUnnamed(t) && words.every((w) => w.length > 2 && nameKey(t.name).split(' ').includes(w)));
      if (at >= 0) name = next[at].name;
    }
    const renamed = at < 0;
    if (renamed && fromInvite && pending) at = next.findIndex((t) => t.code === pending);
    else if (renamed && !payment) {
      at = next.findIndex((t) => t.phone === phone && t.status === 'valido' && Boolean(t.payment) && !t.sex && /^Ospite \d+ di /.test(t.name) && (Boolean(t.table) || sex !== 'D'));
      // L'amica il cui nome arriva in chat prende il QR già dato sul sito, mai un secondo.
      if (at < 0 && sex !== 'U') at = next.findIndex((t) => t.phone === phone && awaitsName(t) && !issued.includes(t));
    }
    const old = at >= 0 ? next[at] : null;
    // Un posto già pagato con un altro acquisto resta com'è.
    if (old && (issued.includes(old) || (paid && old.payment))) return false;
    const status: TicketStatus = paid || old?.status === 'valido' || sex === 'D' || atDoor ? 'valido' : 'da_pagare';
    if (old?.code === pending) pending = '';
    const finalSex = sex || old?.sex || '';
    const unpaid = !paid && !old?.payment;
    const ticket: Ticket = {
      code: old?.code || code(),
      name: renamed ? name : old?.name || name,
      sex: finalSex,
      table: (paid && table) || old?.table || '',
      status,
      phone,
      referent: referent || old?.referent || '',
      payment: paid ? payment : old?.payment || '',
      // Un QR valido, non pagato e non da donna passa sempre dalla cassa.
      ...(old?.cash ? { cash: old.cash } : {}),
      ...(status === 'valido' && unpaid && finalSex !== 'D' ? { door: true } : {}),
      ...(party ? { party } : {}),
      ...(old?.origin ? { origin: old.origin } : {}),
      ...(old?.lang ? { lang: old.lang } : {}),
      ...(bottle ? { bottle } : {}),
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
    if (put(p.name, p.sex, covered, p.door, isInvited(p)) && covered) paidLeft--;
  }
  // Poi i biglietti di quel numero ancora da pagare, invito compreso: chi ha comprato non deve pagare di nuovo in cassa.
  for (const t of [...next]) {
    if (paidLeft <= 0) break;
    if (t.phone !== phone || t.status === 'annullato' || t.payment || (!table && t.sex === 'D')) continue;
    if (put(t.name, t.sex, true)) paidLeft--;
  }
  const owner = referent || input.people[0]?.name || `+${phone}`;
  for (let n = 2; paidLeft > 0 && n < 200; n++) {
    if (put(`Ospite ${n} di ${owner}`, '', true)) paidLeft--;
  }
  // Tavolo prenotato senza pagare: quello chiesto ora, o quello che il gruppo ha già.
  const reserved = payment ? '' : table || mine.find((t) => t.table && !t.payment && t.status !== 'annullato')?.table || '';
  if (!reserved) return { tickets: next, issued };
  const seated = reserveTable(next, event, phone, reserved);
  const before = new Map(next.map((t) => [t.code, t.table]));
  const mineNow = new Set(issued.map((t) => t.code));
  return { tickets: seated, issued: seated.filter((t) => t.phone === phone && (mineNow.has(t.code) || before.get(t.code) !== t.table)) };
}

export async function issueTickets(event: IngressiEvent, input: IssueInput): Promise<Ticket[]> {
  let issued: Ticket[] = [];
  await updateCrmBlobJson<ListDoc>(listPath(event), (cur) => {
    const before = cur?.tickets || [];
    const out = applyIssue(before, input, () => newCode(event), new Date().toISOString(), event);
    if (out.tickets.length > MAX_TICKETS) throw new Error('LISTA_PIENA');
    const tickets = input.bottle ? grantBottle(out.tickets, event, input.phone) : out.tickets;
    const codes = new Set(out.issued.map((t) => t.code));
    issued = tickets === out.tickets ? out.issued : tickets.filter((t) => codes.has(t.code));
    return tickets === before ? null : { tickets };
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
    const gone = cur?.tickets.find((t) => t.code === code);
    found = Boolean(gone);
    if (!cur || !gone) return null;
    // Chi viene tolto non è più tra le persone dette: si scala qui, una volta, così un numero detto dopo vale intero.
    const less = gone.status !== 'annullato' && gone.phone ? 1 : 0;
    return {
      tickets: cur.tickets.map((t) => ({
        ...t,
        ...(t.phone === gone.phone && t.party ? { party: t.party - less } : {}),
        ...(t.code === code ? { status: 'annullato' as const } : {}),
      })),
    };
  });
  return found;
}

/** Dal CRM: assegna, cambia o toglie il tavolo a un numero. */
export async function setTable(event: IngressiEvent, phone: string, table: string): Promise<void> {
  await updateCrmBlobJson<ListDoc>(listPath(event), (cur) => (cur ? { tickets: reserveTable(cur.tickets, event, phone, table) } : null));
}

/** Tavolo incassato al locale, una volta per tutto il gruppo; `paid` falso rimette «da pagare». */
export async function collectTable(code: string, paid: boolean, now = new Date()): Promise<boolean> {
  const event = eventOfCode(code);
  if (!event) return false;
  let done = false;
  await updateCrmBlobJson<ListDoc>(listPath(event), (cur) => {
    const one = cur?.tickets.find((t) => t.code === code);
    done = Boolean(one?.table) && !one?.payment;
    if (!cur || !one || !done) return null;
    return {
      tickets: cur.tickets.map((t) => {
        if (t.phone !== one.phone || t.table !== one.table || t.payment) return t;
        const { cash: _old, ...rest } = t;
        return paid ? { ...rest, cash: t.cash || now.toISOString() } : rest;
      }),
    };
  });
  return done;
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
  /** Tavolo prenotato ancora da incassare: il totale, una volta sola per tutto il gruppo. */
  tableDue?: { eur: number; seats: number; inside: number };
  /** Gruppo di donne con tavolo e bottiglia offerta: numero del gruppo, persone e quante erano già dentro. */
  bottle?: { group: number; people: number; inside: number };
  eventName?: string;
};

/** Segna l'ingresso una volta sola, anche con due telefoni alla porta. */
export async function checkIn(code: string, by: string, now = new Date()): Promise<DoorResult> {
  const event = eventOfCode(code);
  const list = (event && (await readDoc<ListDoc>(listPath(event)))?.tickets) || [];
  const ticket = list.find((t) => t.code === code);
  if (!event || !ticket) return { outcome: 'sconosciuto', code };
  const base = { code, name: ticket.name, sex: ticket.sex, table: ticket.table, eventName: event.name };
  if (ticket.status !== 'valido') return { ...base, outcome: ticket.status };
  const door = paysAtDoor(ticket);
  const late = !ticket.payment && !door && !ticket.table && now > new Date(event.freeUntil);
  if (now < new Date(event.opens) || now > new Date(event.closes)) return { ...base, outcome: 'fuori_orario' };
  let before: Entry | null = null;
  let entered: Record<string, Entry> = {};
  const at = now.toISOString();
  await updateCrmBlobJson<EntriesDoc>(entriesPath(event), (cur) => {
    before = cur?.entries[code] || null;
    entered = cur?.entries || {};
    return before ? null : { entries: { ...(cur?.entries || {}), [code]: { at, by } } };
  });
  const seen = before as Entry | null;
  const info = tableDue(ticket) && tableInfo(event, ticket.table);
  const inside = list.filter((t) => t.phone === ticket.phone && t.table === ticket.table && t.code !== code && entered[t.code]).length;
  const due = info ? { tableDue: { eur: info.eur, seats: info.seats, inside } } : {};
  if (ticket.bottle) {
    const group = live(list).filter((t) => t.bottle === ticket.bottle);
    Object.assign(due, { bottle: { group: ticket.bottle, people: Math.max(group.length, ...group.map((t) => t.party || 0)), inside: group.filter((t) => t.code !== code && entered[t.code]).length } });
  }
  return seen ? { ...base, ...due, outcome: 'gia_entrato', at: seen.at } : { ...base, ...due, outcome: 'entra', at, late, door };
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
    .map((t) => ({ code: t.code, name: t.name, sex: t.sex, table: t.table, status: t.status, door: paysAtDoor(t), due: tableDue(t), bottle: t.bottle, in: Boolean(entries[t.code]) }));
}

/** Persone, non QR: per ogni numero di telefono vale il maggiore tra quante ne ha dette in chat e i nomi in lista. */
export function peopleTotals(tickets: Ticket[]) {
  const bookings = new Map<string, { qr: number; names: number; party: number; invite: boolean }>();
  for (const t of tickets) {
    if (t.status === 'annullato') continue;
    const b = bookings.get(t.phone) || { qr: 0, names: 0, party: 0, invite: true };
    bookings.set(t.phone, { qr: b.qr + 1, names: b.names + Number(!awaitsName(t)), party: Math.max(b.party, t.party || 0), invite: b.invite && Boolean(t.invite) });
  }
  const out = { totale: 0, confermate: 0, invitate: 0, senzaNome: 0, prenotazioni: bookings.size };
  for (const b of bookings.values()) {
    const people = Math.max(b.qr, b.party);
    out.totale += people;
    out.senzaNome += people - b.names;
    out[b.invite ? 'invitate' : 'confermate'] += people;
  }
  return out;
}

export type GuestListBooking = {
  /** Biglietti col nome, prima chi ha prenotato. */
  guests: Ticket[];
  /** Persone in tutto, anche quelle di cui manca il nome. */
  people: number;
  missing: number;
  /** Ha solo il QR d'invito e non ha ancora risposto. */
  invitedOnly: boolean;
};

/** Stato di un biglietto come lo legge lo staff nel CRM. */
export function ticketStatusLabel(t: Ticket, entry?: Entry): string {
  if (entry) {
    return `Entrato alle ${new Date(entry.at).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Rome' })}`;
  }
  if (t.status === 'da_pagare') return 'Da pagare';
  if (t.status === 'annullato') return 'Annullato';
  if (t.invite) return 'Invitato, non ha risposto';
  if (t.table) return tableDue(t) ? 'Tavolo da pagare al locale' : 'Tavolo pagato';
  return t.door ? 'Paga all’ingresso' : 'Atteso';
}

/** La prenotazione di una persona nella lista della serata, dai suoi numeri di telefono. */
export function bookingOf(tickets: Ticket[], phones: string[], holder: string): GuestListBooking | null {
  const mine = new Set(phones.map((p) => normalizeWhatsappDigits(p)).filter(Boolean));
  const live = tickets.filter((t) => t.status !== 'annullato' && mine.has(normalizeWhatsappDigits(t.phone)));
  if (live.length === 0) return null;
  const first = nameKey(holder);
  const guests = live
    .filter((t) => !isUnnamed(t))
    .sort((a, b) => Number(nameKey(b.name) === first) - Number(nameKey(a.name) === first));
  const { totale } = peopleTotals(live);
  return { guests, people: totale, missing: Math.max(0, totale - guests.length), invitedOnly: live.every((t) => t.invite) };
}

export type BottleGroup = { group: number; phone: string; referent: string; people: number; inside: number; guests: Ticket[] };

/** I gruppi di donne col tavolo e la bottiglia offerta, in ordine di numero. */
export function bottleGroups(tickets: Ticket[], entries: Record<string, Entry>): BottleGroup[] {
  const groups = new Map<number, Ticket[]>();
  for (const t of live(tickets)) if (t.bottle) groups.set(t.bottle, [...(groups.get(t.bottle) || []), t]);
  return [...groups]
    .map(([group, guests]) => ({
      group, guests, phone: guests[0].phone, referent: guests[0].referent || guests[0].name,
      people: Math.max(guests.length, ...guests.map((t) => t.party || 0)),
      inside: guests.filter((t) => entries[t.code]).length,
    }))
    .sort((a, b) => a.group - b.group);
}

export type TableBooking = {
  /** Un biglietto qualsiasi del gruppo: basta per incassare o aprire il tavolo. */
  code: string;
  phone: string;
  referent: string;
  table: string;
  eur: number;
  seats: number;
  guests: Ticket[];
  /** Persone dette in chat, mai meno dei nomi. */
  people: number;
  inside: number;
  state: 'da_pagare' | 'incassato' | 'pagato_online';
};

/** I tavoli della serata, uno per gruppo, prima quelli da incassare. */
export function tableBookings(event: IngressiEvent, tickets: Ticket[], entries: Record<string, Entry>): TableBooking[] {
  const groups = new Map<string, Ticket[]>();
  for (const t of tickets) {
    if (t.table && t.status !== 'annullato') groups.set(`${t.phone}|${t.table}`, [...(groups.get(`${t.phone}|${t.table}`) || []), t]);
  }
  return [...groups.values()]
    .map((guests): TableBooking => {
      const [t] = guests;
      const info = tableInfo(event, t.table);
      return {
        code: t.code, phone: t.phone, table: t.table, guests,
        referent: guests.find((g) => g.referent)?.referent || t.name,
        eur: info?.eur || 0, seats: info?.seats || 0,
        people: Math.max(guests.length, ...guests.map((g) => g.party || 0)),
        inside: guests.filter((g) => entries[g.code]).length,
        state: t.payment ? 'pagato_online' : guests.some(tableDue) ? 'da_pagare' : 'incassato',
      };
    })
    .sort((a, b) => Number(b.state === 'da_pagare') - Number(a.state === 'da_pagare') || b.eur - a.eur || a.referent.localeCompare(b.referent, 'it'));
}

export function ingressiStats(tickets: Ticket[], entries: Record<string, Entry>) {
  const groups = {
    donne: (t: Ticket) => t.sex === 'D' && !t.table,
    uomini: (t: Ticket) => (t.sex === 'U' || (!t.sex && Boolean(t.payment))) && !t.table,
    daDefinire: (t: Ticket) => !t.sex && !t.payment && !t.table,
    tavoli: (t: Ticket) => Boolean(t.table),
  };
  const valid = tickets.filter((t) => t.status === 'valido');
  const count = (f: (t: Ticket) => boolean) => {
    const rows = valid.filter(f);
    return { attesi: rows.length, entrati: rows.filter((t) => entries[t.code]).length };
  };
  return {
    persone: peopleTotals(tickets),
    totale: count(() => true),
    donne: count(groups.donne),
    uomini: count(groups.uomini),
    daDefinire: count(groups.daDefinire),
    tavoli: count(groups.tavoli),
    allaPorta: count(paysAtDoor),
    dalSito: count((t) => t.origin === 'sito'),
    daPagare: tickets.filter((t) => t.status === 'da_pagare').length,
  };
}

/* ---------- accesso di chi sta alla porta: PIN, senza vedere il CRM ---------- */
export const DOOR_COOKIE = 'nlm_porta';
export const sign = (what: string) => crypto.createHmac('sha256', crmSyncSecret()).update(`ingressi:${what}`).digest();

/** Otto cifre ricavate dal segreto del server: niente da salvare, si legge nel CRM. */
export function doorPin(): string {
  if (crmSyncSecret().length < 16) return '';
  return String(sign('pin:2026-12').readUInt32BE(0) % 100_000_000).padStart(8, '0');
}
export const doorToken = (): string => sign(`cookie:${doorPin()}`).toString('base64url');

export const same = (a: string, b: string): boolean => {
  const h = (v: string) => crypto.createHash('sha256').update(v).digest();
  return Boolean(b) && crypto.timingSafeEqual(h(a), h(b));
};
export const isDoorPin = (v: unknown): boolean => typeof v === 'string' && same(v.replace(/\D/g, ''), doorPin());
export const isDoorToken = (v: string | undefined): boolean => Boolean(v && doorPin()) && same(v as string, doorToken());
