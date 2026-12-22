import { after } from 'next/server';
import { del, list, put } from '@vercel/blob';
import { mapWithConcurrency, readPrivateBlobText } from '@/lib/blobPrivateRead';

/**
 * Lettura veloce di una cartella di file JSON del Blob (22 dic 2026, revisione della velocità del CRM).
 *
 * La lista della cartella dà per ogni file un timbro (etag e data): si rilegge solo il file il cui timbro è
 * cambiato. A server appena acceso i valori arrivano da un pacchetto unico, accettati solo a timbro uguale.
 * Il pacchetto è una copia di comodo: se manca, è rotto o è vecchio si leggono i file veri.
 * In memoria e nel pacchetto sta il testo JSON: ogni chiamata riceve oggetti nuovi.
 */
const BUNDLES: ReadonlyArray<{ prefix: string; bundlePath: string }> = [
  { prefix: 'single-pass/v1/orders/', bundlePath: 'single-pass/v1/orders-bundle.json' },
  { prefix: 'crm/v1/consent/block/', bundlePath: 'crm/v1/consent/block-bundle.json' },
];

const READ_CONCURRENCY = 32;
/** Sotto questo numero di file mancanti il pacchetto non conviene. */
const BUNDLE_MIN_MISSING = 8;
const BUNDLE_MIN_READS = 10;
const BUNDLE_WRITE_INTERVAL_MS = 2 * 60_000;
const BUNDLE_MAX_CHARS = 8_000_000;
/** Dopo una scrittura di questa istanza il file si legge sempre dal vero, anche se la lista è in ritardo. */
const DIRTY_MS = 60_000;

export type BlobListEntry = { pathname: string; stamp: string };

export type BlobCollectionIo = {
  list: (prefix: string) => Promise<BlobListEntry[]>;
  /** null = il file non c'è. */
  readText: (pathname: string) => Promise<string | null>;
  writeText: (pathname: string, text: string) => Promise<void>;
  remove: (pathname: string) => Promise<void>;
  schedule: (task: () => Promise<void>) => void;
  now: () => number;
  /** Per quanto la stessa lista serve più letture ravvicinate (default 0). */
  listTtlMs?: number;
};

type Stored = { stamp: string; text: string };
type BundleDoc = { version: 1; entries: Record<string, Stored> };

const memory = new Map<string, Map<string, Stored>>();
const lastList = new Map<string, { at: number; listed: BlobListEntry[] }>();
const lastBundleWriteAt = new Map<string, number>();
const dirty = new Map<string, { until: number; seq: number }>();
let writeSeq = 0;

export function clearBlobCollectionsForTests(): void {
  memory.clear();
  lastList.clear();
  lastBundleWriteAt.clear();
  dirty.clear();
}

function token(): string {
  return (process.env.BLOB_READ_WRITE_TOKEN || '').trim();
}

const liveIo: BlobCollectionIo = {
  async list(prefix) {
    const out: BlobListEntry[] = [];
    let cursor: string | undefined;
    for (;;) {
      const listed = await list({ prefix, limit: 1000, ...(cursor ? { cursor } : {}), token: token() });
      for (const b of listed.blobs) {
        out.push({ pathname: b.pathname, stamp: `${b.etag || ''}|${new Date(b.uploadedAt).getTime()}|${b.size}` });
      }
      if (!listed.hasMore || !listed.cursor) return out;
      cursor = listed.cursor;
    }
  },
  readText: (pathname) => readPrivateBlobText(pathname, { token: token(), useCache: false }),
  async writeText(pathname, text) {
    await put(pathname, text, {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
      token: token(),
    });
  },
  async remove(pathname) {
    await del(pathname, { token: token() });
  },
  schedule(task) {
    const safe = () =>
      task().catch((error) => {
        console.error('[blob-bundle]', error instanceof Error ? error.message : error);
      });
    try {
      after(safe);
    } catch {
      // Fuori da una richiesta `after` lancia un errore: il lavoro parte subito, senza attenderlo.
      void safe();
    }
  },
  now: () => Date.now(),
  // Come la copia dell'indice ordini: più pagine aperte di fila non rifanno la lista.
  listTtlMs: 5_000,
};

/** Da chiamare dopo OGNI scrittura o cancellazione di questa istanza, anche se è finita in errore. */
export function noteBlobWritten(pathname: string, now = Date.now()): void {
  const known = BUNDLES.find((b) => pathname.startsWith(b.prefix));
  if (!known) return;
  writeSeq += 1;
  dirty.set(pathname, { until: now + DIRTY_MS, seq: writeSeq });
  memory.get(known.prefix)?.delete(pathname);
  lastList.delete(known.prefix);
}

/** Il file è stato cancellato, ma non il pacchetto che ne contiene una copia. */
export class BlobBundleNotDroppedError extends Error {
  constructor(cause: string) {
    super(`Copia veloce non cancellata: ${cause}`);
    this.name = 'BlobBundleNotDroppedError';
  }
}

/**
 * Un file cancellato non deve restare nel pacchetto (dati personali): il pacchetto si butta subito e si
 * ricrea da solo alla prima lettura a freddo.
 */
export async function dropBlobBundleFor(pathname: string, io: BlobCollectionIo = liveIo): Promise<void> {
  const known = BUNDLES.find((b) => pathname.startsWith(b.prefix));
  if (!known) return;
  lastBundleWriteAt.delete(known.prefix);
  try {
    await io.remove(known.bundlePath);
  } catch (error) {
    if (/not found|404/i.test(error instanceof Error ? `${error.name} ${error.message}` : String(error))) return;
    // Chi cancella deve saperlo: altrimenti nome e recapiti resterebbero nella copia.
    throw new BlobBundleNotDroppedError(error instanceof Error ? error.message : String(error));
  }
}

async function readBundle(bundlePath: string, io: BlobCollectionIo): Promise<Record<string, Stored>> {
  try {
    const text = await io.readText(bundlePath);
    const doc = text ? (JSON.parse(text) as BundleDoc) : null;
    return doc?.version === 1 && doc.entries && typeof doc.entries === 'object' ? doc.entries : {};
  } catch {
    return {};
  }
}

async function rewriteBundle(prefix: string, bundlePath: string, io: BlobCollectionIo): Promise<void> {
  const stored = memory.get(prefix);
  if (!stored) return;
  const listed = await io.list(prefix);
  const entries: Record<string, Stored> = {};
  let chars = 0;
  for (const { pathname, stamp } of listed) {
    const hit = stored.get(pathname);
    if (!hit || hit.stamp !== stamp) continue;
    entries[pathname] = hit;
    chars += hit.text.length + pathname.length + stamp.length;
  }
  if (chars > BUNDLE_MAX_CHARS) {
    console.error(`[blob-bundle] ${bundlePath} oltre il limite (${chars} caratteri): pacchetto tolto`);
    await io.remove(bundlePath);
    return;
  }
  await io.writeText(bundlePath, JSON.stringify({ version: 1, entries } satisfies BundleDoc));
  // Una cancellazione arrivata durante la scrittura: il pacchetto appena scritto non può contenerla.
  const still = new Set((await io.list(prefix)).map((b) => b.pathname));
  if (Object.keys(entries).some((p) => !still.has(p))) await io.remove(bundlePath);
}

/**
 * Tutti i file `.json` della cartella, come oggetti nuovi. `failed` = file presenti che non si sono letti:
 * chi chiama decide se fermarsi. Se la lista fallisce l'errore si rilancia.
 */
export async function loadBlobCollection<T>(
  prefix: string,
  io: BlobCollectionIo = liveIo,
): Promise<{ entries: Map<string, T>; failed: string[] }> {
  const known = BUNDLES.find((b) => b.prefix === prefix);
  if (!known) throw new Error(`Cartella senza pacchetto: ${prefix}`);
  const startSeq = writeSeq;
  const recent = lastList.get(prefix);
  const reuse = recent && io.now() - recent.at < (io.listTtlMs || 0) ? recent : null;
  const listedAt = io.now();
  const listed = reuse ? reuse.listed : (await io.list(prefix)).filter((b) => b.pathname.endsWith('.json'));
  if (!reuse && writeSeq === startSeq) lastList.set(prefix, { at: listedAt, listed });
  const now = io.now();
  const stored = memory.get(prefix) || new Map<string, Stored>();
  memory.set(prefix, stored);

  const stamps = new Map(listed.map((b) => [b.pathname, b.stamp]));
  for (const pathname of stored.keys()) if (!stamps.has(pathname)) stored.delete(pathname);
  for (const [pathname, mark] of dirty) {
    if (mark.until <= now) dirty.delete(pathname);
    // Scritto da poco qui: si legge dal vero anche se la lista non lo mostra ancora.
    else if (pathname.startsWith(prefix) && pathname.endsWith('.json') && !stamps.has(pathname)) stamps.set(pathname, '');
  }

  const texts = new Map<string, string>();
  const take = (source: { get(p: string): Stored | undefined }): string[] => {
    const missing: string[] = [];
    for (const [pathname, stamp] of stamps) {
      if (texts.has(pathname)) continue;
      const hit = dirty.has(pathname) ? undefined : source.get(pathname);
      if (hit && stamp && hit.stamp === stamp) texts.set(pathname, hit.text);
      else missing.push(pathname);
    }
    return missing;
  };

  let missing = take(stored);
  let bundleHasGone = false;
  if (missing.length >= BUNDLE_MIN_MISSING) {
    const bundle = await readBundle(known.bundlePath, io);
    bundleHasGone = Object.keys(bundle).some((p) => !stamps.has(p));
    missing = take({ get: (p) => (Object.hasOwn(bundle, p) ? bundle[p] : undefined) });
    for (const [pathname, text] of texts) {
      if (!stored.has(pathname) && !dirty.has(pathname)) stored.set(pathname, { stamp: stamps.get(pathname) || '', text });
    }
  }

  const failed: string[] = [];
  let kept = 0;
  await mapWithConcurrency(
    missing,
    READ_CONCURRENCY,
    async (pathname) => {
      const text = await io.readText(pathname);
      if (!text) {
        // Vuoto può voler dire «cancellato adesso» oppure «risposta anomala»: decide la lista.
        if ((await io.list(pathname)).some((b) => b.pathname === pathname)) failed.push(pathname);
        return;
      }
      JSON.parse(text);
      texts.set(pathname, text);
      const stamp = stamps.get(pathname);
      const mark = dirty.get(pathname);
      if (stamp && (!mark || (mark.seq <= startSeq && mark.until <= io.now()))) {
        stored.set(pathname, { stamp, text });
        kept += 1;
      }
    },
    (error, pathname) => {
      console.error('[blob-collection] non letto', pathname, error instanceof Error ? error.message : error);
      failed.push(pathname);
    },
  );

  const due = now - (lastBundleWriteAt.get(prefix) || 0) > BUNDLE_WRITE_INTERVAL_MS;
  if (failed.length === 0 && due && (kept >= BUNDLE_MIN_READS || bundleHasGone)) {
    lastBundleWriteAt.set(prefix, now);
    io.schedule(() => rewriteBundle(prefix, known.bundlePath, io));
  }

  const entries = new Map<string, T>();
  for (const [pathname, text] of texts) entries.set(pathname, JSON.parse(text) as T);
  return { entries, failed };
}
