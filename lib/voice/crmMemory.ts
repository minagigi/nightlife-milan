import crypto from 'node:crypto';
import { listCustomerIndex, readCustomerProfile, updateCustomerProfile } from '@/lib/crmCustomer360';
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

export async function saveVoiceCall(digits: string, fullName: string, transcript: string): Promise<string | null> {
  let id = await customerIdByPhone(digits);
  if (!id) id = await createManualCustomer({ fullName, phone: digits, leadStage: 'nuovo_lead' });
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
