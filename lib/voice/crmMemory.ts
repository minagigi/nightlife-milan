import crypto from 'node:crypto';
import {
  LEAD_STAGE_RANK,
  listCustomerIndex,
  readCustomerProfile,
  updateCustomerProfile,
  type LeadStage,
} from '@/lib/crmCustomer360';
import { readCrmBlobJson, writeCrmBlobJson } from '@/lib/single-pass/store';
import { createManualCustomer } from '@/lib/crmOperations';

export const VOICE_NOTE_HEAD = 'Chiamata con Luis dal sito';

const words = (name: string) =>
  name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z\s'-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1);

/** Nome e cognome combaciano se tutte le parole scritte dal cliente (almeno due) sono nel nome della scheda. */
export function sameFullName(given: string, onFile: string | undefined): boolean {
  const a = words(given);
  const b = new Set(words(onFile || ''));
  return a.length >= 2 && b.size >= 2 && a.every((w) => b.has(w));
}

async function customerIdByPhone(digits: string): Promise<string | null> {
  const index = await listCustomerIndex();
  return index.find((entry) => (entry.phones || []).includes(digits))?.id || null;
}

/** Le chiamate precedenti si leggono solo se numero e nome e cognome combaciano con la scheda. */
export async function readVoiceMemory(digits: string, fullName: string): Promise<string> {
  const id = await customerIdByPhone(digits);
  if (!id) return '';
  const profile = await readCustomerProfile(id);
  if (!profile || !sameFullName(fullName, profile.fullName)) return '';
  return profile.notes
    .filter((note) => note.text.startsWith(VOICE_NOTE_HEAD))
    .slice(0, 3)
    .map((note) => note.text.slice(0, 1200))
    .join('\n\n')
    .slice(0, 3000);
}

async function voiceCustomerId(digits: string, fullName: string): Promise<string | null> {
  const id = await customerIdByPhone(digits);
  return id || createManualCustomer({ fullName, phone: digits, leadStage: 'nuovo_lead', nameBy: 'cliente' });
}

export async function saveVoiceCall(digits: string, fullName: string, transcript: string): Promise<string | null> {
  const id = await voiceCustomerId(digits, fullName);
  if (!id) return null;
  const nowIso = new Date().toISOString();
  const when = new Intl.DateTimeFormat('it-IT', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Europe/Rome' }).format(new Date());
  await updateCustomerProfile(id, (p) => {
    const other = p.fullName && !sameFullName(fullName, p.fullName) ? ` (diverso dalla scheda)` : '';
    p.notes.unshift({
      id: `note_${crypto.randomBytes(6).toString('hex')}`,
      at: nowIso,
      text: `${VOICE_NOTE_HEAD} · ${when}\nNome dichiarato: ${fullName}${other}\n\n${transcript}`.slice(0, 12000),
    });
    p.activity.unshift({ at: nowIso, kind: 'voce', text: VOICE_NOTE_HEAD });
  });
  return id;
}

export const VOICE_OUTCOMES = ['interessato', 'link_inviato', 'pagato', 'richiamare', 'non_interessato', 'perditempo'] as const;
export type VoiceOutcome = (typeof VOICE_OUTCOMES)[number];
export type VoiceCrmCard = Partial<
  Record<'serata' | 'interessi' | 'budget' | 'persone' | 'eta' | 'esito' | 'motivo', string>
>;

const CARD_LABELS: Array<[keyof VoiceCrmCard, string]> = [
  ['serata', 'Serata'],
  ['interessi', 'Interessi'],
  ['budget', 'Budget'],
  ['persone', 'Persone'],
  ['eta', 'Età'],
  ['esito', 'Esito'],
  ['motivo', 'Motivo chiusura'],
];
const OUTCOME_STAGE: Partial<Record<VoiceOutcome, LeadStage>> = {
  interessato: 'in_contatto',
  link_inviato: 'link_stripe_inviato',
  richiamare: 'ricontattare',
  non_interessato: 'perso',
  perditempo: 'perso',
};

/**
 * Scheda CRM della chiamata: i campi detti da Luis si sommano chiamata per chiamata (una nota per chiamata,
 * aggiornata), più etichette ed esito. Il CRM non ha campi budget/età: stanno nella nota strutturata.
 */
export async function saveVoiceCard(
  digits: string,
  fullName: string,
  call: string,
  input: VoiceCrmCard,
): Promise<string | null> {
  const id = await voiceCustomerId(digits, fullName);
  if (!id) return null;
  const path = `voice/v1/cards/${(call || digits).replace(/[^A-Za-z0-9_-]/g, '')}.json`;
  const card: VoiceCrmCard = { ...((await readCrmBlobJson<VoiceCrmCard>(path)) || {}) };
  for (const [key] of CARD_LABELS) {
    const value = String(input[key] || '').replace(/\s+/g, ' ').trim().slice(0, 300);
    if (value) card[key] = value;
  }
  await writeCrmBlobJson(path, card);
  const outcome = VOICE_OUTCOMES.find((o) => o === card.esito);
  const nowIso = new Date().toISOString();
  const when = new Intl.DateTimeFormat('it-IT', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Europe/Rome' }).format(new Date());
  const noteId = `note_voice_${path.slice(15, -5)}`;
  const text = [`${VOICE_NOTE_HEAD} · scheda · ${when}`, ...CARD_LABELS.flatMap(([k, label]) => (card[k] ? [`${label}: ${card[k]}`] : []))].join('\n');
  await updateCustomerProfile(id, (p) => {
    const note = { id: noteId, at: nowIso, text };
    const at = p.notes.findIndex((n) => n.id === noteId);
    if (at >= 0) p.notes.splice(at, 1);
    p.notes.unshift(note);
    for (const tag of ['chiamata-luis', outcome ? `luis-${outcome}` : '']) {
      if (tag && !p.tags.includes(tag)) p.tags.push(tag);
    }
    const stage = outcome ? OUTCOME_STAGE[outcome] : undefined;
    const current = p.leadStage || 'nuovo_lead';
    // Chi ha già pagato non torna indietro per una chiamata; il resto segue l'esito di Luis.
    if (stage && !p.leadStageManual && LEAD_STAGE_RANK[current] < LEAD_STAGE_RANK.pagato_da_acquistare) {
      p.leadStage = stage;
      p.leadStageUpdatedAt = nowIso;
    }
    if (at < 0) p.activity.unshift({ at: nowIso, kind: 'voce', text: `${VOICE_NOTE_HEAD} · scheda` });
  });
  return id;
}
