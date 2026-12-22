/**
 * Leggi, modifica e scrivi senza cancellare il lavoro di un altro (22 dic 2026).
 * La scrittura passa solo se il file è ancora quello letto; altrimenti si rilegge e si riapplica la
 * modifica. `mutate` può quindi girare più volte: deve dipendere solo dal valore ricevuto.
 */
export class BlobWriteConflictError extends Error {
  constructor(message = 'Il file è cambiato durante la modifica') {
    super(message);
    this.name = 'BlobWriteConflictError';
  }
}

export type BlobWriteCondition = { ifMatch: string } | { onlyIfAbsent: true } | { unconditional: true };

export type GuardedIo<T> = {
  /** value null = il file non c'è. `etag` vuoto = condizione non disponibile. */
  read: () => Promise<{ value: T | null; etag: string }>;
  /** Lancia BlobWriteConflictError se la condizione non vale più. */
  write: (value: T, condition: BlobWriteCondition) => Promise<void>;
  wait?: (ms: number) => Promise<void>;
};

const defaultWait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** `mutate` torna il valore nuovo, oppure null per non scrivere nulla. */
export async function guardedUpdate<T>(
  io: GuardedIo<T>,
  mutate: (current: T | null) => T | null,
  opts: { attempts?: number; label?: string } = {},
): Promise<T | null> {
  const attempts = opts.attempts ?? 8;
  const wait = io.wait || defaultWait;
  let refusedEtag = '';
  let refusedSame = 0;
  let sent = '';
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    const { value, etag } = await io.read();
    // Rifiutata ma già scritta: la prima risposta si era persa in rete. Riapplicare farebbe un doppione.
    if (sent && value !== null && JSON.stringify(value) === sent) return value;
    const next = mutate(value);
    if (next === null) return null;
    let condition: BlobWriteCondition;
    if (value === null && !etag) {
      condition = { onlyIfAbsent: true };
    } else if (!etag || (refusedSame >= 3 && etag === refusedEtag)) {
      // Rifiutata tre volte ma il file non è cambiato: non c'è un altro scrittore, è la condizione a non valere.
      console.error('[blob-guard] scrittura senza condizione', opts.label || '', etag ? 'etag rifiutato' : 'etag assente');
      condition = { unconditional: true };
    } else {
      condition = { ifMatch: etag };
    }
    try {
      await io.write(next, condition);
      return next;
    } catch (error) {
      if (!(error instanceof BlobWriteConflictError)) throw error;
      refusedSame = etag && etag === refusedEtag ? refusedSame + 1 : 1;
      refusedEtag = etag;
      sent = JSON.stringify(next);
      if (attempt < attempts) await wait(40 * attempt + Math.floor(Math.random() * 120));
    }
  }
  throw new BlobWriteConflictError(`Scrittura non riuscita dopo ${attempts} tentativi: ${opts.label || 'il file continua a cambiare'}`);
}
