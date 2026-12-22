// Registro unico dei blocchi di contatto del CRM: un file per recapito su Blob privato.
// Lo leggono il recupero carrelli, la coda WhatsApp, gli invii manuali e l'export contatti.
// Modulo senza dipendenze dagli altri moduli CRM (lo importa anche la coda WhatsApp).
import crypto from 'node:crypto';
import { loadBlobCollection } from '@/lib/blobCollection';
import { mapWithConcurrency } from '@/lib/blobPrivateRead';
import {
  deleteCrmBlob,
  listCrmBlobPaths,
  readCrmBlobJson,
  singlePassBlobConfigured,
  writeCrmBlobJson,
} from '@/lib/single-pass/store';

export const CONTACT_BLOCK_PREFIX = 'crm/v1/consent/block/';

/**
 * noReminders = niente recupero carrelli, niente marketing, niente export.
 * doNotContact = in più nessun invio automatico; invio manuale solo con conferma esplicita.
 */
export type ContactBlockLevel = 'noReminders' | 'doNotContact';
export type ContactBlockEffectiveLevel = 'none' | ContactBlockLevel;
export type ContactBlockSource =
  | 'operator'
  | 'bot:senza-solleciti'
  | 'bot:esclusi'
  | 'bot:numeri-mai'
  | 'unsubscribe-link'
  | 'seed';

export type ContactBlockSourceEntry = {
  source: ContactBlockSource;
  level: ContactBlockLevel;
  at: string;
  note?: string;
};

export type ContactBlockDoc = {
  kind: 'phone' | 'email';
  value: string;
  sources: ContactBlockSourceEntry[];
};

export type ContactBlocks = {
  phones: Map<string, ContactBlockDoc>;
  emails: Map<string, ContactBlockDoc>;
};

/**
 * Semina: i numeri di NUMERI_MAI del bot (crm_sync.py) e l'email che non va mai contattata.
 * Nel codice stanno solo gli SHA-256 dei recapiti normalizzati (lo stesso hash del percorso del blob):
 * il blocco vale per chiunque abbia quell'hash, anche se il file non esiste.
 */
let seedPhoneHashes: ReadonlySet<string> = new Set([
  '5b2d4c94c62e97fe0d84b126000afaf8cd8efb7886fedea3cecf445c501ec55d',
  '2bfb224485a53dade654e5840571f6bd89255fd992864a9836363afd5b80ea20',
  '35661e489fe9932a3a589f418cbda14cee0925d246f8de08c75fd7e64290c65c',
]);
let seedEmailHashes: ReadonlySet<string> = new Set([
  '70dd0e36269388ec634b3f5461ade939ee0cb7cee14ad8fbe80ddebecda97305',
]);

/** Solo per i test: sostituisce gli hash della semina (SHA-256 del recapito normalizzato). */
export function setContactBlockSeedHashesForTests(phones: string[], emails: string[]): void {
  seedPhoneHashes = new Set(phones);
  seedEmailHashes = new Set(emails);
  cache = null;
}

const SEED_AT = '2026-12-06T00:00:00.000Z';

const LEVEL_RANK: Record<ContactBlockEffectiveLevel, number> = { none: 0, noReminders: 1, doNotContact: 2 };

export function strongerBlockLevel(
  a: ContactBlockEffectiveLevel,
  b: ContactBlockEffectiveLevel,
): ContactBlockEffectiveLevel {
  return LEVEL_RANK[a] >= LEVEL_RANK[b] ? a : b;
}

/** Telefono a sole cifre, senza 00 iniziale; un cellulare italiano di 10 cifre prende il 39. */
export function consentPhoneDigits(raw: string | null | undefined): string {
  let digits = (raw || '').replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.length === 10 && digits.startsWith('3')) digits = `39${digits}`;
  return digits.length >= 6 && digits.length <= 15 ? digits : '';
}

export function consentEmail(raw: string | null | undefined): string {
  const clean = (raw || '').trim().toLowerCase();
  return clean.includes('@') && !/\s/.test(clean) ? clean : '';
}

/** Lo stesso numero scritto con e senza prefisso 39. */
function phoneVariants(digits: string): string[] {
  if (!digits) return [];
  return digits.startsWith('39') && digits.length > 8 ? [digits, digits.slice(2)] : [digits, `39${digits}`];
}

function sha(value: string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

export function contactBlockPath(kind: 'phone' | 'email', value: string): string {
  return `${CONTACT_BLOCK_PREFIX}${kind === 'phone' ? 'p' : 'e'}-${sha(value)}.json`;
}

function docLevel(doc: ContactBlockDoc | null | undefined): ContactBlockEffectiveLevel {
  let level: ContactBlockEffectiveLevel = 'none';
  for (const s of doc?.sources || []) {
    if (s.level === 'doNotContact' || s.level === 'noReminders') level = strongerBlockLevel(level, s.level);
  }
  return level;
}

const SEED_ENTRY: ContactBlockSourceEntry = { source: 'seed', level: 'doNotContact', at: SEED_AT };

/** Confronto per hash: il valore in chiaro della semina non sta nel codice. */
function isSeed(kind: 'phone' | 'email', value: string): boolean {
  if (!value) return false;
  return kind === 'phone'
    ? phoneVariants(value).some((v) => seedPhoneHashes.has(sha(v)))
    : seedEmailHashes.has(sha(value));
}

function validDoc(doc: ContactBlockDoc | null): doc is ContactBlockDoc {
  return Boolean(doc && (doc.kind === 'phone' || doc.kind === 'email') && doc.value && Array.isArray(doc.sources));
}

function blocksFromDocs(docs: Array<ContactBlockDoc | null>): ContactBlocks {
  const blocks: ContactBlocks = { phones: new Map(), emails: new Map() };
  for (const doc of docs) {
    if (!validDoc(doc)) continue;
    (doc.kind === 'phone' ? blocks.phones : blocks.emails).set(doc.value, doc);
  }
  return blocks;
}

const CACHE_TTL_MS = 60_000;
let cache: { at: number; blocks: ContactBlocks } | null = null;

export function resetContactBlocksCacheForTests(): void {
  cache = null;
}

/**
 * Tutti i blocchi del registro. In produzione il risultato resta in memoria 60 secondi per istanza;
 * `fresh` forza la rilettura. La semina non sta qui: la aggiungono `blockLevel` e `blockSources` per hash.
 */
export async function loadContactBlocks(opts: { fresh?: boolean } = {}): Promise<ContactBlocks> {
  const useCache = singlePassBlobConfigured() && !opts.fresh;
  if (useCache && cache && Date.now() - cache.at < CACHE_TTL_MS) return cache.blocks;
  if (useCache) {
    // Per mostrare le pagine: si rileggono solo i file cambiati. Gli invii passano `fresh` e leggono tutto.
    const { entries, failed } = await loadBlobCollection<ContactBlockDoc>(CONTACT_BLOCK_PREFIX);
    if (failed.length > 0) throw new Error('Registro dei blocchi non leggibile');
    const blocks = blocksFromDocs([...entries.values()]);
    cache = { at: Date.now(), blocks };
    return blocks;
  }
  const paths = new Set((await listCrmBlobPaths(CONTACT_BLOCK_PREFIX, 5000)).filter((p) => p.endsWith('.json')));
  // mapWithConcurrency scarta in silenzio le letture fallite: qui un blocco perso vorrebbe dire
  // scrivere a chi non va contattato, quindi un errore ferma tutto.
  let readError: unknown = null;
  const docs = await mapWithConcurrency(
    [...paths],
    16,
    (path) => readCrmBlobJson<ContactBlockDoc>(path),
    (error) => {
      readError = error;
    },
  );
  if (readError) throw new Error('Registro dei blocchi non leggibile');
  const blocks = blocksFromDocs(docs);
  if (singlePassBlobConfigured()) cache = { at: Date.now(), blocks };
  return blocks;
}

/** Livello effettivo (il più alto tra le fonti) per un telefono e/o un'email. */
export function blockLevel(
  blocks: ContactBlocks,
  contact: { phone?: string | null; email?: string | null },
): ContactBlockEffectiveLevel {
  let level: ContactBlockEffectiveLevel = 'none';
  const digits = consentPhoneDigits(contact.phone);
  const email = consentEmail(contact.email);
  if (isSeed('phone', digits) || isSeed('email', email)) return 'doNotContact';
  for (const v of phoneVariants(digits)) {
    level = strongerBlockLevel(level, docLevel(blocks.phones.get(v)));
  }
  if (email) level = strongerBlockLevel(level, docLevel(blocks.emails.get(email)));
  return level;
}

/** Fonti registrate per un recapito (per mostrarle in sola lettura nella scheda). */
export function blockSources(
  blocks: ContactBlocks,
  contact: { phone?: string | null; email?: string | null },
): ContactBlockSourceEntry[] {
  const out: ContactBlockSourceEntry[] = [];
  const digits = consentPhoneDigits(contact.phone);
  for (const v of phoneVariants(digits)) out.push(...(blocks.phones.get(v)?.sources || []));
  const email = consentEmail(contact.email);
  if (email) out.push(...(blocks.emails.get(email)?.sources || []));
  const seeded = isSeed('phone', digits) || isSeed('email', email);
  if (seeded && !out.some((s) => s.source === 'seed')) out.push({ ...SEED_ENTRY });
  return out;
}

/**
 * Controllo puntuale senza elencare tutto il registro: legge solo i file di quel recapito.
 * Usato dalla coda WhatsApp e dagli invii manuali. Un errore di lettura viene rilanciato:
 * chi chiama decide di non inviare.
 */
export async function readContactBlockLevel(contact: {
  phone?: string | null;
  email?: string | null;
}): Promise<ContactBlockEffectiveLevel> {
  let level: ContactBlockEffectiveLevel = 'none';
  const digits = consentPhoneDigits(contact.phone);
  const email = consentEmail(contact.email);
  if (digits && isSeed('phone', digits)) return 'doNotContact';
  if (email && isSeed('email', email)) return 'doNotContact';
  for (const v of phoneVariants(digits)) {
    level = strongerBlockLevel(level, docLevel(await readCrmBlobJson<ContactBlockDoc>(contactBlockPath('phone', v))));
  }
  if (email) {
    level = strongerBlockLevel(level, docLevel(await readCrmBlobJson<ContactBlockDoc>(contactBlockPath('email', email))));
  }
  return level;
}

/** Fonti registrate per un recapito, lette dai soli file di quel recapito (semina compresa). */
export async function readContactBlockSources(contact: {
  phone?: string | null;
  email?: string | null;
}): Promise<ContactBlockSourceEntry[]> {
  const out: ContactBlockSourceEntry[] = [];
  const digits = consentPhoneDigits(contact.phone);
  const email = consentEmail(contact.email);
  for (const v of phoneVariants(digits)) {
    const doc = await readCrmBlobJson<ContactBlockDoc>(contactBlockPath('phone', v));
    if (validDoc(doc)) out.push(...doc.sources);
  }
  if (email) {
    const doc = await readCrmBlobJson<ContactBlockDoc>(contactBlockPath('email', email));
    if (validDoc(doc)) out.push(...doc.sources);
  }
  const seeded = (digits && isSeed('phone', digits)) || (email && isSeed('email', email));
  if (seeded && !out.some((s) => s.source === 'seed')) out.push({ ...SEED_ENTRY });
  return out;
}

/** Dopo una scrittura si rilegge: se un'altra scrittura l'ha coperta si riapplica, al massimo 3 volte. */
const WRITE_ATTEMPTS = 3;

async function addOne(
  kind: 'phone' | 'email',
  value: string,
  entry: ContactBlockSourceEntry,
): Promise<void> {
  const path = contactBlockPath(kind, value);
  for (let attempt = 0; attempt <= WRITE_ATTEMPTS; attempt += 1) {
    const existing = await readCrmBlobJson<ContactBlockDoc>(path);
    const prev = validDoc(existing) ? existing.sources : [];
    const same = prev.find((s) => s.source === entry.source);
    if (same && same.level === entry.level && (same.note || '') === (entry.note || '')) return;
    if (attempt === WRITE_ATTEMPTS) break;
    await writeCrmBlobJson(path, {
      kind,
      value,
      sources: [...prev.filter((s) => s.source !== entry.source), entry],
    } satisfies ContactBlockDoc);
  }
  throw new Error('Blocco non registrato: il registro continua a cambiare, riprova');
}

/** Aggiunge (o aggiorna) la fonte indicata sul telefono e/o sull'email. */
export async function addContactBlock(input: {
  phone?: string | null;
  email?: string | null;
  level: ContactBlockLevel;
  source: ContactBlockSource;
  note?: string | null;
}): Promise<void> {
  const entry: ContactBlockSourceEntry = {
    source: input.source,
    level: input.level,
    at: new Date().toISOString(),
    ...(input.note?.trim() ? { note: input.note.trim().slice(0, 300) } : {}),
  };
  const digits = consentPhoneDigits(input.phone);
  const email = consentEmail(input.email);
  if (digits) await addOne('phone', digits, entry);
  if (email) await addOne('email', email, entry);
  cache = null;
}

async function removeOne(kind: 'phone' | 'email', value: string, source: ContactBlockSource): Promise<void> {
  const path = contactBlockPath(kind, value);
  for (let attempt = 0; attempt <= WRITE_ATTEMPTS; attempt += 1) {
    const existing = await readCrmBlobJson<ContactBlockDoc>(path);
    if (!validDoc(existing) || !existing.sources.some((s) => s.source === source)) return;
    if (attempt === WRITE_ATTEMPTS) break;
    const sources = existing.sources.filter((s) => s.source !== source);
    if (sources.length === 0) await deleteCrmBlob(path);
    else await writeCrmBlobJson(path, { ...existing, sources } satisfies ContactBlockDoc);
  }
  throw new Error('Blocco non tolto: il registro continua a cambiare, riprova');
}

/** Toglie solo la propria fonte; il file si cancella quando non restano fonti. */
export async function removeContactBlock(input: {
  phone?: string | null;
  email?: string | null;
  source: ContactBlockSource;
}): Promise<void> {
  const digits = consentPhoneDigits(input.phone);
  const email = consentEmail(input.email);
  for (const v of phoneVariants(digits)) await removeOne('phone', v, input.source);
  if (email) await removeOne('email', email, input.source);
  cache = null;
}
