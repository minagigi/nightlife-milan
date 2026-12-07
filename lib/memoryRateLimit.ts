// Limite di frequenza in memoria, per singola istanza: non costa letture né
// scritture sul Blob. Non è un limite assoluto (ogni istanza conta per sé), ma
// basta a togliere di mezzo le raffiche da una sola connessione.

export type MemoryRateLimiter = {
  /** true se la richiesta passa (e viene contata), false se è oltre il limite. */
  take(key: string, now?: number): boolean;
};

export function createMemoryRateLimiter(options: {
  windowMs: number;
  maxPerKey: number;
  maxKeys?: number;
}): MemoryRateLimiter {
  const { windowMs, maxPerKey, maxKeys = 10_000 } = options;
  const hits = new Map<string, { windowStart: number; count: number }>();
  return {
    take(key, now = Date.now()) {
      const entry = hits.get(key);
      if (!entry || now - entry.windowStart >= windowMs) {
        if (hits.size >= maxKeys) hits.clear();
        hits.set(key, { windowStart: now, count: 1 });
        return true;
      }
      if (entry.count >= maxPerKey) return false;
      entry.count += 1;
      return true;
    },
  };
}
