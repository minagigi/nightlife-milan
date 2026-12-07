import crypto from 'node:crypto';
import { listCrmBlobPaths, writeCrmBlobJson } from '@/lib/single-pass/store';

// Limite ai tentativi sbagliati del login CRM. Il ritardo fisso dopo un errore
// non basta: richieste in parallelo lo aggirano. Qui ogni errore lascia un
// segnaposto nel Blob dentro una finestra di 15 minuti.
//   - per connessione: oltre 5 errori la connessione aspetta la finestra dopo;
//   - in totale: oltre 300 errori da tutte le connessioni il login si ferma per
//     tutti fino alla finestra dopo (attacco distribuito su molti IP).
// Se il Blob non risponde il login non viene bloccato: meglio un controllo in
// meno per un attimo che lo staff chiuso fuori dal CRM.

const PREFIX = 'crm/v1/login-throttle/';
export const CRM_LOGIN_WINDOW_MS = 15 * 60 * 1000;
export const CRM_LOGIN_MAX_FAILURES_PER_IP = 5;
export const CRM_LOGIN_MAX_FAILURES_GLOBAL = 300;

function ipKey(ip: string): string {
  return crypto.createHash('sha256').update(`crm-login:${ip || 'unknown'}`).digest('hex').slice(0, 32);
}

function windowId(now: number): number {
  return Math.floor(now / CRM_LOGIN_WINDOW_MS);
}

function ipBucket(ip: string, now: number): string {
  return `${PREFIX}ip/${ipKey(ip)}/${windowId(now)}/`;
}

function globalBucket(now: number): string {
  return `${PREFIX}all/${windowId(now)}/`;
}

// Blocchi già decisi in questa istanza: chi insiste dopo il blocco non fa
// altre letture sul Blob (le operazioni di elenco consumano la quota).
const knownBlocked = new Map<string, number>();
const GLOBAL_KEY = '*';

function rememberBlocked(key: string, now: number): void {
  if (knownBlocked.size > 5000) knownBlocked.clear();
  knownBlocked.set(key, (windowId(now) + 1) * CRM_LOGIN_WINDOW_MS);
}

function isKnownBlocked(key: string, now: number): boolean {
  const until = knownBlocked.get(key);
  if (until === undefined) return false;
  if (now >= until) {
    knownBlocked.delete(key);
    return false;
  }
  return true;
}

export async function crmLoginBlocked(ip: string, now = Date.now()): Promise<boolean> {
  const key = ipKey(ip);
  if (isKnownBlocked(key, now) || isKnownBlocked(GLOBAL_KEY, now)) return true;
  try {
    const [perIp, all] = await Promise.all([
      listCrmBlobPaths(ipBucket(ip, now), CRM_LOGIN_MAX_FAILURES_PER_IP + 1),
      listCrmBlobPaths(globalBucket(now), CRM_LOGIN_MAX_FAILURES_GLOBAL + 1),
    ]);
    if (all.length >= CRM_LOGIN_MAX_FAILURES_GLOBAL) {
      rememberBlocked(GLOBAL_KEY, now);
      return true;
    }
    if (perIp.length >= CRM_LOGIN_MAX_FAILURES_PER_IP) {
      rememberBlocked(key, now);
      return true;
    }
    return false;
  } catch (err) {
    console.error('[crm-login-throttle] lettura non riuscita', err);
    return false;
  }
}

export async function recordCrmLoginFailure(ip: string, now = Date.now()): Promise<void> {
  const id = `${now}-${crypto.randomBytes(6).toString('hex')}.json`;
  try {
    await Promise.all([
      writeCrmBlobJson(`${ipBucket(ip, now)}${id}`, { at: now }),
      writeCrmBlobJson(`${globalBucket(now)}${id}`, { at: now }),
    ]);
  } catch (err) {
    console.error('[crm-login-throttle] scrittura non riuscita', err);
  }
}
