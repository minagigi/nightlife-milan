import { nameKey } from '@/lib/crmIdentity';
import { parseEventDateToIso } from '@/lib/eventDateParse';

/** La serata di cui la persona parla con il Concierge WhatsApp: sempre l'ultima, come l'ha detta in chat. */
export type ChatBooking = {
  /** Chi ha scritto, col nome dato in chat: può non essere quello in scheda, se ha pagato un altro. */
  name?: string;
  venue?: string;
  event?: string;
  /** Giorno come sta nel bot, di solito 31/12/2026. */
  date?: string;
  /** Quante persone in tutto, anche a parole: «4», «4-5», «8 adulti, 1 bambino». */
  party?: string;
  /** Nomi di chi si aggiunge a chi ha scritto. */
  guests: string[];
  /** Link pagato, o in lista per quel giorno. */
  confirmed?: boolean;
};

const clean = (v: unknown, max: number) =>
  (typeof v === 'string' || typeof v === 'number' ? String(v) : '').replace(/[\p{C}\s]+/gu, ' ').trim().slice(0, max);

export function readChatBooking(raw: unknown): ChatBooking | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const r = raw as Record<string, unknown>;
  const guests = (Array.isArray(r.guests) ? r.guests : []).map((g) => clean(g, 80)).filter(Boolean).slice(0, 40);
  const party = clean(r.party, 60);
  if (!party && guests.length === 0) return undefined;
  const name = clean(r.name, 120);
  const venue = clean(r.venue, 80);
  const event = clean(r.event, 80);
  const date = clean(r.date, 40);
  return {
    ...(name ? { name } : {}),
    ...(venue ? { venue } : {}),
    ...(event ? { event } : {}),
    ...(date ? { date } : {}),
    ...(party ? { party } : {}),
    guests,
    ...(r.confirmed === true ? { confirmed: true } : {}),
  };
}

const venueWords = (v: string | undefined) => nameKey(v || '').split(' ').filter((w) => w && w !== 'milano' && w !== 'milan');

/** «TERRAZZA DUOMO 21» e «Terrazza Duomo 21 · 1° Piano» sono lo stesso locale, «Super G Cortina» e «Super G Cervinia» no. */
export function sameVenue(a: string | undefined, b: string | undefined): boolean {
  const [short, long] = [venueWords(a), venueWords(b)].sort((x, y) => x.length - y.length);
  return short.length > 0 && short.every((w) => long.includes(w));
}

const sameNight = (a: ChatBooking, b: ChatBooking) =>
  sameVenue(a.venue, b.venue) && (parseEventDateToIso(a.date) || a.date) === (parseEventDateToIso(b.date) || b.date);

/** Le serate di prima restano quando la chat passa a un'altra: se erano pagate, i nomi servono ancora. */
export function keepOtherNights(prev: { booking?: ChatBooking; otherNights?: ChatBooking[] }, now: ChatBooking | undefined): ChatBooking[] {
  return [prev.booking, ...(prev.otherNights || [])]
    .filter((b): b is ChatBooking => Boolean(b?.venue && b.date))
    // In lista per 2, chiede «e in 6?»: la prenotazione resta finché non è in lista anche per 6.
    .filter((b) => !(now && sameNight(b, now) && (now.confirmed || !b.confirmed)))
    .filter((b, i, all) => all.findIndex((x) => sameNight(x, b) && Boolean(x.confirmed) === Boolean(b.confirmed)) === i)
    .slice(0, 20);
}

/** Un ordine pagato, per capire se la serata della chat è già prenotata. */
export type PaidNight = { venue?: string; date?: string | null };

const persons = (n: number) => `${n} ${n === 1 ? 'persona' : 'persone'}`;

/** Le righe del riquadro in scheda. È «Prenotazione» solo se quel locale, per quel giorno, è pagato o in lista. */
export function chatBookingView(b: ChatBooking, cardName: string, paid: PaidNight[]) {
  const holder = b.name || cardName;
  const guests = b.guests.filter((g) => nameKey(g) !== nameKey(holder));
  const said = b.party || '';
  const n = /^\d{1,3}$/.test(said) ? Number(said) : 0;
  // Vale il numero detto: a volte chi scrive prenota per altri e non viene.
  const people = n ? Math.max(n, guests.length) : 0;
  const count = people
    ? persons(people)
    : /^\d+\s*(?:-|–|\/|o)\s*\d+$/.test(said)
      ? `${said} persone`
      : said || `almeno ${persons(guests.length + 1)}`;
  const date = parseEventDateToIso(b.date);
  // Pochi ordini pagati non hanno il giorno, tutti di Capodanno: lì basta il locale.
  const confirmed = Boolean(b.confirmed) || paid.some((o) => sameVenue(o.venue, b.venue) && (o.date ? o.date === date : Boolean(date?.endsWith('-12-31'))));
  return {
    where: [b.venue, b.event, b.date].filter((x, i, all) => x && all.indexOf(x) === i).join(' · '),
    title: `${confirmed ? 'Prenotazione' : 'Richiesta'} per ${count}`,
    confirmed,
    holder,
    guests,
    /** Persone di cui manca il nome: solo se il numero è certo. */
    missing: Math.max(0, people - 1 - guests.length),
  };
}
