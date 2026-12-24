import crypto from 'node:crypto';
import { readCrmBlobJson, writeCrmBlobJson } from '@/lib/single-pass/store';

/** Luigi, 15 dic: 15 minuti di chiamata ogni 4 ore per persona (numero WhatsApp e IP + dispositivo). */
export const VOICE_BUDGET_SEC = 15 * 60;
export const VOICE_WINDOW_MS = 4 * 60 * 60 * 1000;
/** Perditempo recidivo: 24 ore senza chiamate. */
export const VOICE_BLOCK_MS = 24 * 60 * 60 * 1000;
/** Sotto un minuto non si apre una chiamata: si aspetta che si liberi tempo. */
export const VOICE_MIN_CALL_SEC = 60;
/**
 * Tetto globale del giorno (16 dic, crediti della voce limitati): 60 minuti al giorno per tutto il sito,
 * ora di Roma. Si cambia con VOICE_DAILY_MIN su Vercel senza toccare il codice.
 */
export const VOICE_DAILY_SEC = Math.max(0, Number(process.env.VOICE_DAILY_MIN ?? 60)) * 60;
const DAY_PREFIX = 'voice/v1/day/';
const STRIKE_MEMORY_MS = 30 * 24 * 60 * 60 * 1000;
const QUOTA_PREFIX = 'voice/v1/quota/';
const CALL_PREFIX = 'voice/v1/calls/';

export type VoiceUse = { id: string; at: number; reserved: number; used?: number };
export type VoiceLedger = { uses: VoiceUse[]; strikes: number[]; blockedUntil?: number };
export type VoiceCallRecord = {
  keys: string[];
  at: number;
  reserved: number;
  ended?: boolean;
  wasted?: boolean;
  paySessionId?: string;
  /** Serata, formule e quantità dell'ultimo link arrivato su WhatsApp: la stessa richiesta non ne crea un altro. */
  payKey?: string;
  payEmail?: string;
};

const hash = (s: string) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 40);
const ledgerPath = (key: string) => `${QUOTA_PREFIX}${hash(key)}.json`;
const callPath = (call: string) => `${CALL_PREFIX}${call.replace(/[^A-Za-z0-9_-]/g, '')}.json`;

/** Due contatori: il numero WhatsApp e la coppia IP + dispositivo (id casuale tenuto nel browser). */
export function voiceQuotaKeys(digits: string, ip: string, device: string): string[] {
  const dev = String(device || '').replace(/[^A-Za-z0-9-]/g, '').slice(0, 64) || 'nessuno';
  return [`p:${digits}`, `d:${ip || 'unknown'}|${dev}`];
}

export function pruneLedger(ledger: VoiceLedger | null, now: number): VoiceLedger {
  const since = now - VOICE_WINDOW_MS;
  return {
    uses: (ledger?.uses || []).filter((u) => u.at > since),
    strikes: (ledger?.strikes || []).filter((at) => at > now - STRIKE_MEMORY_MS),
    ...(ledger?.blockedUntil && ledger.blockedUntil > now ? { blockedUntil: ledger.blockedUntil } : {}),
  };
}

/**
 * Secondi contati per una chiamata. Se non è ancora stata chiusa, non può aver usato più del tempo passato
 * dalla prenotazione (16 dic, caso Sammy: chiamata non collegata, riprova dopo un minuto e trova 15 minuti consumati).
 */
/** Prima della correzione del 16 dic le chiamate mai collegate restavano aperte: non si contano (sblocco di Sammy). */
const UNCLOSED_FORGIVEN_BEFORE = Date.parse('2026-12-16T09:45:00Z');

export function spentSeconds(u: VoiceUse, now: number): number {
  if (typeof u.used === 'number') return u.used;
  if (u.at < UNCLOSED_FORGIVEN_BEFORE) return 0;
  return Math.min(u.reserved, Math.max(0, Math.ceil((now - u.at) / 1000)));
}

export function remainingSeconds(ledger: VoiceLedger, now: number): number {
  const spent = pruneLedger(ledger, now).uses.reduce((sum, u) => sum + spentSeconds(u, now), 0);
  return Math.max(0, VOICE_BUDGET_SEC - spent);
}

/** Quando torna libero almeno un minuto: le chiamate più vecchie escono dalla finestra di 4 ore. */
export function nextFreeAt(ledger: VoiceLedger, now: number): number {
  const uses = pruneLedger(ledger, now).uses.toSorted((a, b) => a.at - b.at);
  let spent = uses.reduce((sum, u) => sum + spentSeconds(u, now), 0);
  for (const u of uses) {
    if (VOICE_BUDGET_SEC - spent >= VOICE_MIN_CALL_SEC) break;
    spent -= spentSeconds(u, now);
    if (VOICE_BUDGET_SEC - spent >= VOICE_MIN_CALL_SEC) return u.at + VOICE_WINDOW_MS;
  }
  return now;
}

/** Giorno di Roma (AAAA-MM-GG): il tetto globale riparte a mezzanotte italiana. */
export function voiceDayKey(now: number): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(
    new Date(now),
  );
}
const dayPath = (now: number) => `${DAY_PREFIX}${voiceDayKey(now)}.json`;

/** Secondi ancora disponibili oggi per tutto il sito (prenotati e usati contano allo stesso modo). */
export function dailyRemainingSeconds(day: VoiceLedger | null, cap = VOICE_DAILY_SEC, now = Date.now()): number {
  const spent = (day?.uses || []).reduce((sum, u) => sum + spentSeconds(u, now), 0);
  return Math.max(0, cap - spent);
}

/** Mezzanotte di Roma successiva: da lì il tetto del giorno riparte. */
function nextRomeMidnight(now: number): number {
  const today = voiceDayKey(now);
  let t = now;
  while (voiceDayKey(t) === today) t += 15 * 60 * 1000;
  return t - (t % (15 * 60 * 1000));
}

async function readLedger(key: string, now: number): Promise<VoiceLedger> {
  return pruneLedger(await readCrmBlobJson<VoiceLedger>(ledgerPath(key)), now);
}

export type VoiceQuotaVerdict =
  | { ok: true; call: string; seconds: number }
  | { ok: false; reason: 'quota' | 'blocked' | 'daily'; retryAt: number };

/** Prenota all'avvio tutti i minuti rimasti; alla fine della chiamata si ricontano quelli usati davvero. */
export async function reserveVoiceMinutes(keys: string[], now = Date.now()): Promise<VoiceQuotaVerdict> {
  const ledgers = await Promise.all(keys.map((key) => readLedger(key, now)));
  const blocked = Math.max(0, ...ledgers.map((l) => l.blockedUntil || 0));
  if (blocked > now) return { ok: false, reason: 'blocked', retryAt: blocked };
  const personal = Math.min(...ledgers.map((l) => remainingSeconds(l, now)));
  if (personal < VOICE_MIN_CALL_SEC) {
    return { ok: false, reason: 'quota', retryAt: Math.max(...ledgers.map((l) => nextFreeAt(l, now))) };
  }
  const day = (await readCrmBlobJson<VoiceLedger>(dayPath(now))) || { uses: [], strikes: [] };
  const daily = dailyRemainingSeconds(day, VOICE_DAILY_SEC, now);
  if (daily < VOICE_MIN_CALL_SEC) return { ok: false, reason: 'daily', retryAt: nextRomeMidnight(now) };
  const seconds = Math.min(personal, daily);
  const call = crypto.randomBytes(12).toString('base64url');
  await writeCrmBlobJson(dayPath(now), { ...day, uses: [...(day.uses || []), { id: call, at: now, reserved: seconds }] });
  await Promise.all(
    keys.map((key, i) =>
      writeCrmBlobJson(ledgerPath(key), { ...ledgers[i], uses: [...ledgers[i].uses, { id: call, at: now, reserved: seconds }] }),
    ),
  );
  const record: VoiceCallRecord = { keys, at: now, reserved: seconds };
  await writeCrmBlobJson(callPath(call), record);
  return { ok: true, call, seconds };
}

export async function readVoiceCall(call: string): Promise<VoiceCallRecord | null> {
  if (!call) return null;
  return readCrmBlobJson<VoiceCallRecord>(callPath(call));
}

export async function patchVoiceCall(call: string, patch: Partial<VoiceCallRecord>): Promise<void> {
  const record = await readVoiceCall(call);
  if (record) await writeCrmBlobJson(callPath(call), { ...record, ...patch });
}

/** Fine chiamata: si conta il tempo trascorso dalla prenotazione, mai oltre i minuti prenotati. */
export async function finishVoiceCall(call: string, now = Date.now()): Promise<number | null> {
  const record = await readVoiceCall(call);
  if (!record || record.ended) return null;
  const used = Math.min(record.reserved, Math.max(0, Math.ceil((now - record.at) / 1000)));
  await Promise.all(
    record.keys.map(async (key) => {
      const ledger = await readLedger(key, now);
      ledger.uses = ledger.uses.map((u) => (u.id === call ? { ...u, used } : u));
      await writeCrmBlobJson(ledgerPath(key), ledger);
    }),
  );
  const day = await readCrmBlobJson<VoiceLedger>(dayPath(record.at));
  if (day?.uses) {
    await writeCrmBlobJson(dayPath(record.at), { ...day, uses: day.uses.map((u) => (u.id === call ? { ...u, used } : u)) });
  }
  await writeCrmBlobJson(callPath(call), { ...record, ended: true });
  return used;
}

/** Perditempo: la prima volta si segna, se lo stesso numero lo ripete entro 30 giorni scatta il blocco di 24 ore. */
export async function markVoiceTimeWaster(call: string, now = Date.now()): Promise<{ blocked: boolean } | null> {
  const record = await readVoiceCall(call);
  if (!record) return null;
  if (record.wasted) return { blocked: false };
  const ledgers = await Promise.all(record.keys.map((key) => readLedger(key, now)));
  const repeat = ledgers[0].strikes.length > 0;
  await Promise.all(
    record.keys.map((key, i) =>
      writeCrmBlobJson(ledgerPath(key), {
        ...ledgers[i],
        strikes: i === 0 ? [...ledgers[i].strikes, now] : ledgers[i].strikes,
        ...(repeat ? { blockedUntil: now + VOICE_BLOCK_MS } : {}),
      }),
    ),
  );
  await writeCrmBlobJson(callPath(call), { ...record, wasted: true });
  return { blocked: repeat };
}
