import { crmSyncSecret } from '@/lib/crmApiAuth';
import { isBlockedWhatsappRecipient } from '@/lib/crmWhatsappOutbox';
import { isEnabledLocale } from '@/lib/i18n/locales';
import {
  INGRESSI_EVENTS, MAX_PEOPLE, MAX_TICKETS, applyIssue, awaitsName, findEvent, grantBottle, listPath, loadIngressi, newCode,
  readCode, readIssueInput, same, sign, womenCount, womenLimits, type IngressiEvent, type ListDoc, type Ticket,
} from '@/lib/ingressi';
import { updateCrmBlobJson } from '@/lib/single-pass/store';
import { checkPhone } from '@/lib/voice/phone';

/**
 * Modulo delle donne nella pagina evento (Luigi, 24 dic 2026: «registrazione veloce sul sito dopo le foto del locale»).
 * Stessa lista e stessi QR del concierge. Un numero già in lista non riceve mai i QR sulla pagina, a meno che il
 * telefono abbia il cookie firmato di chi si è registrata: gli altri passano da WhatsApp, dove il numero è provato.
 */
export const WOMEN_COOKIE = 'nlm_donne';

export type WomenInput = { name: string; phone: string; people: number; lang: string };
export type WomenError = 'NOME' | 'TELEFONO' | 'PERSONE';

/** Nome e cognome; basta un nome solo dove si scrive tutto attaccato (cinese). Mai numeri o indirizzi. */
export function readFullName(raw: unknown): string {
  const name = typeof raw === 'string' ? raw.replace(/[\p{C}\s]+/gu, ' ').trim() : '';
  if (name.length > 60 || !/^[\p{L}\p{M}' ’.·-]+$/u.test(name)) return '';
  const words = name.split(' ').filter((w) => /\p{L}/u.test(w));
  return words.length >= 2 || (/\p{Script=Han}/u.test(name) && name.length >= 2) ? name : '';
}

/** Cifre con prefisso, come le tiene il concierge. Senza prefisso il numero è italiano. */
export function readMobile(raw: unknown): string {
  const text = typeof raw === 'string' ? raw.trim().slice(0, 40) : '';
  // Numero incollato dopo il +39 già scritto nel campo: vale l'ultimo prefisso.
  const checked = checkPhone(text.slice(Math.max(0, text.lastIndexOf('+'))), 'IT');
  if (!checked.ok) return '';
  const digits = checked.e164.slice(1);
  if (isBlockedWhatsappRecipient(digits) || (digits.startsWith('39') && !/^393\d{8,9}$/.test(digits))) return '';
  return digits;
}

export function readWomenInput(raw: unknown): WomenInput | WomenError {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const name = readFullName(r.name);
  if (!name) return 'NOME';
  const phone = readMobile(r.phone);
  if (!phone) return 'TELEFONO';
  const people = Number(r.people);
  if (!Number.isInteger(people) || people < 1 || people > MAX_PEOPLE) return 'PERSONE';
  return { name, phone, people, lang: typeof r.lang === 'string' && isEnabledLocale(r.lang) ? r.lang : 'it' };
}

export const womenOpen = (event: IngressiEvent, now = new Date()): boolean => Boolean(event.women) && now < new Date(event.freeUntil);

export type WomenOutcome = 'nuova' | 'mia' | 'gia' | 'pieno';

/** Un'unica scrittura protetta: doppio invio, tetto dei QR e 20 gruppi si decidono qui, anche con due richieste insieme. */
export async function registerWomen(event: IngressiEvent, input: WomenInput, holderCode = ''): Promise<{ outcome: WomenOutcome; tickets: Ticket[] }> {
  let result: { outcome: WomenOutcome; tickets: Ticket[] } = { outcome: 'pieno', tickets: [] };
  const made = new Set<string>();
  await updateCrmBlobJson<ListDoc>(listPath(event), (cur) => {
    const before = cur?.tickets || [];
    const mine = before.filter((t) => t.phone === input.phone);
    // Scrittura già arrivata ma risposta persa in rete: i biglietti sono i suoi, nati da questa stessa richiesta.
    if (mine.some((t) => made.has(t.code))) {
      result = { outcome: 'nuova', tickets: before };
      return null;
    }
    if (mine.length) {
      const known = Boolean(holderCode) && mine.some((t) => t.code === holderCode && t.status === 'valido');
      result = { outcome: known ? 'mia' : 'gia', tickets: known ? before : [] };
      return null;
    }
    if (womenCount(before) + input.people > (event.women?.max || 0) || before.length + input.people > MAX_TICKETS) {
      result = { outcome: 'pieno', tickets: [] };
      return null;
    }
    const issue = readIssueInput({
      phone: input.phone,
      referent: input.name,
      party: input.people,
      people: Array.from({ length: input.people }, (_, i) => ({ name: i ? `Ospite ${i + 1} di ${input.name}` : input.name, sex: 'D' })),
    });
    if (!issue) throw new Error('DATI');
    const code = () => {
      const c = newCode(event);
      made.add(c);
      return c;
    };
    const out = applyIssue(before, issue, code, new Date().toISOString(), event);
    const stamped = out.tickets.map((t) => (t.phone === input.phone ? { ...t, origin: 'sito' as const, lang: input.lang } : t));
    const tickets = grantBottle(stamped, event, input.phone);
    result = { outcome: 'nuova', tickets };
    return { tickets };
  });
  return result;
}

/** L'amica scrive il suo nome sul QR ricevuto: una volta sola. */
export async function nameGuest(code: string, name: string): Promise<'ok' | 'gia' | 'sconosciuto'> {
  const event = eventOf(code);
  if (!event) return 'sconosciuto';
  let done: 'ok' | 'gia' | 'sconosciuto' = 'sconosciuto';
  await updateCrmBlobJson<ListDoc>(listPath(event), (cur) => {
    const t = cur?.tickets.find((x) => x.code === code && x.origin === 'sito' && x.status === 'valido');
    done = !t ? 'sconosciuto' : awaitsName(t) ? 'ok' : 'gia';
    return cur && done === 'ok' ? { tickets: cur.tickets.map((x) => (x.code === code ? { ...x, name } : x)) } : null;
  });
  return done;
}

const eventOf = (code: string) => INGRESSI_EVENTS.find((e) => e.women && code.startsWith(e.prefix));

export type GuestPass = { code: string; name: string; from: string; bottle: boolean; eventId: string };

/** Il QR di un'amica, da chi ha il suo link. Null se non viene dal modulo del sito o è stato annullato. */
export async function guestPass(raw: unknown): Promise<GuestPass | null> {
  const code = readCode(raw);
  const event = eventOf(code);
  if (!event) return null;
  const t = (await loadIngressi(event)).tickets.find((x) => x.code === code && x.origin === 'sito' && x.status === 'valido');
  return t ? { code, name: awaitsName(t) ? '' : t.name, from: t.referent.split(' ')[0], bottle: Boolean(t.bottle), eventId: event.id } : null;
}

export type WomenPasses = { code: string; name: string; bottle: boolean; friends: { code: string; name: string }[] };

/** Quello che vede chi si è registrata: il suo QR e i link delle amiche. */
export function womenPasses(tickets: Ticket[], holderCode: string): WomenPasses | null {
  const me = tickets.find((t) => t.code === holderCode && t.origin === 'sito' && t.status === 'valido');
  if (!me) return null;
  const friends = tickets.filter((t) => t.phone === me.phone && t.origin === 'sito' && t.status === 'valido' && t.code !== me.code);
  return { code: me.code, name: me.name, bottle: Boolean(me.bottle), friends: friends.map((t) => ({ code: t.code, name: awaitsName(t) ? '' : t.name })) };
}

export async function womenStatus(event: IngressiEvent) {
  const limits = womenLimits(event, (await loadIngressi(event)).tickets);
  return { open: womenOpen(event) && Boolean(limits && limits.donne < limits.donneMax), bottles: Boolean(limits && limits.gruppi < limits.gruppiMax) };
}

const ready = () => crmSyncSecret().length >= 16;
export const holderToken = (code: string): string => (ready() ? `${code}.${sign(`donne:${code}`).toString('base64url')}` : '');
export function readHolder(cookie: string | undefined): string {
  const code = readCode(cookie?.split('.')[0]);
  return code && ready() && same(cookie || '', holderToken(code)) ? code : '';
}

export const womenEvent = (id: unknown): IngressiEvent | undefined => {
  const event = findEvent(id);
  return event?.women ? event : undefined;
};
