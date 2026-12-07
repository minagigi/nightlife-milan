import crypto from 'node:crypto';
import { listCrmBlobPaths, writeCrmBlobJson } from '@/lib/single-pass/store';

// Limite ai tentativi sbagliati, condiviso tra le istanze tramite il Blob: ogni
// errore lascia un segnaposto nella finestra corrente.
//   - per chiave (di solito la connessione): oltre maxPerKey errori la chiave
//     aspetta la finestra dopo;
//   - in totale: oltre maxGlobal errori si ferma per tutti fino alla finestra
//     dopo (attacco distribuito su molti IP).
// I blocchi già decisi restano in memoria nell'istanza, così chi insiste non
// consuma letture del Blob. Se il Blob non risponde non si blocca nessuno.

export type FailureThrottle = {
  windowMs: number;
  maxPerKey: number;
  maxGlobal: number;
  isBlocked(key: string, now?: number): Promise<boolean>;
  recordFailure(key: string, now?: number): Promise<void>;
};

export function createFailureThrottle(options: {
  name: string;
  prefix: string;
  windowMs: number;
  maxPerKey: number;
  maxGlobal: number;
}): FailureThrottle {
  const { name, prefix, windowMs, maxPerKey, maxGlobal } = options;
  const knownBlocked = new Map<string, number>();
  const GLOBAL = '*';

  const hashKey = (key: string) =>
    crypto.createHash('sha256').update(`${name}:${key || 'unknown'}`).digest('hex').slice(0, 32);
  const windowId = (now: number) => Math.floor(now / windowMs);
  const keyBucket = (hashed: string, now: number) => `${prefix}ip/${hashed}/${windowId(now)}/`;
  const globalBucket = (now: number) => `${prefix}all/${windowId(now)}/`;

  const remember = (k: string, now: number) => {
    if (knownBlocked.size > 5000) knownBlocked.clear();
    knownBlocked.set(k, (windowId(now) + 1) * windowMs);
  };
  const known = (k: string, now: number) => {
    const until = knownBlocked.get(k);
    if (until === undefined) return false;
    if (now >= until) {
      knownBlocked.delete(k);
      return false;
    }
    return true;
  };

  return {
    windowMs,
    maxPerKey,
    maxGlobal,
    async isBlocked(key, now = Date.now()) {
      const hashed = hashKey(key);
      if (known(hashed, now) || known(GLOBAL, now)) return true;
      try {
        const [perKey, all] = await Promise.all([
          listCrmBlobPaths(keyBucket(hashed, now), maxPerKey + 1),
          listCrmBlobPaths(globalBucket(now), maxGlobal + 1),
        ]);
        if (all.length >= maxGlobal) {
          remember(GLOBAL, now);
          return true;
        }
        if (perKey.length >= maxPerKey) {
          remember(hashed, now);
          return true;
        }
        return false;
      } catch (err) {
        console.error(`[${name}] lettura non riuscita`, err);
        return false;
      }
    },
    async recordFailure(key, now = Date.now()) {
      const hashed = hashKey(key);
      const id = `${now}-${crypto.randomBytes(6).toString('hex')}.json`;
      try {
        await Promise.all([
          writeCrmBlobJson(`${keyBucket(hashed, now)}${id}`, { at: now }),
          writeCrmBlobJson(`${globalBucket(now)}${id}`, { at: now }),
        ]);
      } catch (err) {
        console.error(`[${name}] scrittura non riuscita`, err);
      }
    },
  };
}
