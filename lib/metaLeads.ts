import { mapWithConcurrency } from '@/lib/blobPrivateRead';
import {
  createIdentityResolver,
  listCustomerIndex,
  loadNoMergeTokens,
  profileIndexEntry,
  updateCustomerProfile,
  upsertIndexEntries,
  type CrmCustomerIndexEntry,
  type CrmCustomerProfile,
} from '@/lib/crmCustomer360';
import { isBlockedWhatsappRecipient, normalizeWhatsappDigits } from '@/lib/crmWhatsappOutbox';
import { normalizeEmail } from '@/lib/metaCapi';
import { runCrmEvents, type CrmEventsResult } from '@/lib/metaCrmEvents';
import { readIndexedOrderSummariesOnly, updateCrmBlobJson } from '@/lib/single-pass/store';

/**
 * Contatti dei moduli lead di Facebook e Instagram verso il CRM (22 dic 2026).
 * Chi compila entra come «Nuovo lead» con etichetta «Interessato». Da qui non parte nessun messaggio:
 * il primo saluto su WhatsApp lo manda il Concierge (lead_veloce.py), che legge fetchLiveLeads.
 * Il token (permesso leads_retrieval) sta solo in META_LEADS_TOKEN su Vercel: senza, non si legge nulla.
 */
const GRAPH = 'https://graph.facebook.com/v25.0';
export const NIGHTLIFE_PAGE_ID = '981278438394627';
const STATE_PATH = 'crm/v1/meta-leads-sync.json';
const TIMEOUT_MS = 10_000;
const DAY_MS = 86_400_000;
/** Meta tiene i contatti 90 giorni; si rilegge una settimana e si saltano quelli già salvati. */
const LOOKBACK_MS = 7 * DAY_MS;
const MAX_PAGES = 20;
const MAX_REMEMBERED = 5000;

export type MetaLeadRow = {
  id: string;
  created_time: string;
  field_data?: Array<{ name: string; values?: string[] }>;
  ad_name?: string;
  campaign_name?: string;
};

export type FormLead = {
  id: string;
  createdAt: string;
  formName: string;
  name: string;
  whatsapp: string;
  email: string;
  request: string;
  people: string;
  participants: string;
  adName: string;
  tags: string[];
};

const REQUEST_LABELS: Record<string, string> = {
  lista: 'Ingresso in lista',
  biglietti: 'Biglietti con drink',
  tavolo: 'Un tavolo',
  lista_e_biglietti: 'Lista e biglietti insieme',
};

const clean = (v: string | undefined, max: number): string => (v || '').replace(/\s+/g, ' ').trim().slice(0, max);

/** I moduli tradotti chiamano i campi nella loro lingua («número_de_teléfono», «e-mail»): qui diventano una chiave sola. */
const fieldKey = (name: string): string =>
  name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');

export function parseMetaLead(row: MetaLeadRow, formName: string): FormLead {
  const fields = new Map((row.field_data || []).map((f) => [fieldKey(f.name), (f.values || []).join(', ')]));
  const get = (...names: string[]) => names.map((n) => fields.get(n)).find(Boolean) || '';
  const requestKey = clean(get('richiesta'), 80);
  const created = Date.parse(row.created_time);
  return {
    id: row.id,
    createdAt: new Date(Number.isFinite(created) ? created : Date.now()).toISOString(),
    formName: clean(formName, 120),
    name: clean(get('full_name', 'nome_e_cognome', 'nombre_y_apellidos') || `${get('first_name')} ${get('last_name')}`, 120),
    whatsapp: normalizeWhatsappDigits(get('phone_number', 'numero_di_telefono', 'numero_de_telefono')),
    email: normalizeEmail(get('email', 'e_mail', 'email_address', 'correo_electronico')),
    request: REQUEST_LABELS[requestKey] || requestKey,
    people: clean(get('persone'), 40),
    participants: clean(get('partecipanti'), 1000),
    adName: clean(row.ad_name, 120),
    tags: ['Interessato', 'Modulo Meta', ...(/aston/i.test(formName) ? ['Aston Madison 26/12'] : [])],
  };
}

export function leadNoteText(lead: FormLead): string {
  return [
    `Modulo Facebook/Instagram «${lead.formName}»`,
    lead.request && `Richiesta: ${lead.request}`,
    lead.people && `Persone: ${lead.people}`,
    lead.participants && `Partecipanti: ${lead.participants}`,
    lead.adName && `Inserzione: ${lead.adName}`,
  ]
    .filter(Boolean)
    .join(' · ');
}

/** Scrive il contatto nel profilo. Ripeterla non crea doppioni e non fa mai tornare indietro la fase. */
export function applyFormLead(p: CrmCustomerProfile, lead: FormLead): void {
  if (lead.whatsapp) p.phones.push(lead.whatsapp);
  if (lead.email) p.emails.push(lead.email);
  if (!p.fullName && lead.name) p.fullName = lead.name;
  const known = new Set(p.tags.map((t) => t.toLowerCase()));
  p.tags.push(...lead.tags.filter((t) => !known.has(t.toLowerCase())));
  if (!p.leadStage) {
    p.leadStage = 'nuovo_lead';
    p.leadStageUpdatedAt = lead.createdAt;
  }
  const noteId = `meta-lead-${lead.id}`;
  if (!p.notes.some((n) => n.id === noteId)) p.notes.unshift({ id: noteId, at: lead.createdAt, text: leadNoteText(lead) });
}

type GraphList<T> = { data?: T[]; paging?: { next?: string; cursors?: { after?: string } } };

export async function graphGet<T>(path: string, params: Record<string, string>, token: string): Promise<T> {
  const res = await fetch(`${GRAPH}/${path}?${new URLSearchParams(params)}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const body = (await res.json().catch(() => null)) as (T & { error?: { code?: number } }) | null;
  // Solo codici: il testo dell'errore può contenere dati personali.
  if (!res.ok || !body) throw new Error(`GRAPH_${res.status}_${body?.error?.code ?? 'X'}`);
  return body;
}

export async function graphAll<T>(path: string, params: Record<string, string>, token: string): Promise<T[]> {
  const out: T[] = [];
  let after = '';
  for (let page = 0; page < MAX_PAGES; page += 1) {
    const body = await graphGet<GraphList<T>>(path, after ? { ...params, after } : params, token);
    out.push(...(body.data || []));
    after = body.paging?.next ? body.paging.cursors?.after || '' : '';
    if (!after) break;
  }
  return out;
}

export async function fetchFormLeads(token: string, sinceMs: number): Promise<FormLead[]> {
  // I moduli si leggono col token della pagina, ricavato da quello del sistema.
  const page = await graphGet<{ access_token?: string }>(NIGHTLIFE_PAGE_ID, { fields: 'access_token' }, token);
  const pageToken = page.access_token || token;
  const forms = await graphAll<{ id: string; name?: string }>(
    `${NIGHTLIFE_PAGE_ID}/leadgen_forms`,
    { fields: 'id,name', limit: '100' },
    pageToken,
  );
  const filtering = JSON.stringify([
    { field: 'time_created', operator: 'GREATER_THAN', value: Math.floor(sinceMs / 1000) },
  ]);
  const rows = await mapWithConcurrency(forms, 4, async (form) =>
    (
      await graphAll<MetaLeadRow>(
        `${form.id}/leads`,
        { fields: 'id,created_time,field_data,ad_name,campaign_name', limit: '100', filtering },
        pageToken,
      )
    ).map((row) => parseMetaLead(row, form.name || '')),
  );
  return rows.flat().sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

/** Modulo della campagna Aston: letto di continuo dal Concierge, che scrive a chi l'ha appena compilato. */
const LIVE_FORM = { id: '1146748391568901', name: 'Aston x Circle Madison 26-12-2026 · Veloce IT' };
/** Moduli delle turiste: una volta al minuto, perché Meta limita le letture in base ai contatti del modulo. */
const LIVE_FOREIGN_FORMS = [
  { id: '1489507196694238', name: 'Aston x Circle Madison 26-12-2026 · Veloce EN' },
  { id: '1546206020723412', name: 'Aston x Circle Madison 26-12-2026 · Veloce ES' },
];
const LIVE_FOREIGN_EVERY_MS = 60_000;
let liveForeignReadAt = 0;
const LIVE_LOOKBACK_MS = 30 * 60_000;
let livePageToken: { value: string; until: number } | null = null;

async function fetchLiveForm(form: { id: string; name: string }, since: number, pageToken: string): Promise<FormLead[]> {
  const rows = await graphAll<MetaLeadRow>(
    `${form.id}/leads`,
    {
      fields: 'id,created_time,field_data,ad_name',
      limit: '100',
      filtering: JSON.stringify([{ field: 'time_created', operator: 'GREATER_THAN', value: since }]),
    },
    pageToken,
  );
  return rows.map((row) => parseMetaLead(row, form.name));
}

/** Solo i contatti dell'ultima mezz'ora, senza toccare il CRM. */
export async function fetchLiveLeads(now = Date.now()): Promise<{ configured: boolean; leads: FormLead[] }> {
  const token = (process.env.META_LEADS_TOKEN || '').trim();
  if (!token) return { configured: false, leads: [] };
  if (!livePageToken || livePageToken.until < now) {
    const page = await graphGet<{ access_token?: string }>(NIGHTLIFE_PAGE_ID, { fields: 'access_token' }, token);
    livePageToken = { value: page.access_token || token, until: now + 30 * 60_000 };
  }
  const since = Math.floor((now - LIVE_LOOKBACK_MS) / 1000);
  try {
    const pageToken = livePageToken.value;
    const leads = await fetchLiveForm(LIVE_FORM, since, pageToken);
    if (now - liveForeignReadAt >= LIVE_FOREIGN_EVERY_MS) {
      liveForeignReadAt = now;
      // Se uno di questi non risponde, il modulo principale continua: li recupera la lettura completa.
      const foreign = await Promise.allSettled(LIVE_FOREIGN_FORMS.map((form) => fetchLiveForm(form, since, pageToken)));
      for (const result of foreign) {
        if (result.status === 'fulfilled') leads.push(...result.value);
        else console.error('[meta-leads] modulo turiste', result.reason instanceof Error ? result.reason.message : 'X');
      }
    }
    return { configured: true, leads: leads.filter((l) => l.whatsapp && !isBlockedWhatsappRecipient(l.whatsapp)) };
  } catch (error) {
    livePageToken = null;
    throw error;
  }
}

export type MetaLeadsSyncResult = {
  configured: boolean;
  read: number;
  saved: number;
  skipped: number;
  failed: number;
  /** Contatti recenti per il Concierge WhatsApp: così non richiede ciò che la persona ha già scritto. */
  leads: FormLead[];
  /** Fasi dei contatti rimandate a Meta (lib/metaCrmEvents.ts). */
  crmEvents?: CrmEventsResult;
};

export async function syncMetaLeads(now = Date.now()): Promise<MetaLeadsSyncResult> {
  const token = (process.env.META_LEADS_TOKEN || '').trim();
  if (!token) return { configured: false, read: 0, saved: 0, skipped: 0, failed: 0, leads: [] };
  const leads = await fetchFormLeads(token, now - LOOKBACK_MS);
  let processed = new Set<string>();
  await updateCrmBlobJson<{ processed: string[] }>(STATE_PATH, (cur) => {
    processed = new Set(cur?.processed || []);
    return null;
  });
  const fresh = leads.filter((l) => !processed.has(l.id));
  const usable = fresh.filter((l) => l.whatsapp && !isBlockedWhatsappRecipient(l.whatsapp));
  const done = fresh.filter((l) => !usable.includes(l)).map((l) => l.id);
  const skipped = done.length;
  let failed = 0;

  if (usable.length > 0) {
    const [summaries, profiles, noMerge] = await Promise.all([
      readIndexedOrderSummariesOnly(),
      listCustomerIndex(),
      loadNoMergeTokens(),
    ]);
    const identities = summaries.map((s) => ({ id: s.id, email: s.email, whatsapp: s.whatsapp, createdAt: s.createdAt }));
    const resolveId = createIdentityResolver(identities, profiles, noMerge);
    // Un profilo per persona: più moduli dello stesso numero si applicano insieme.
    const byId = new Map<string, FormLead[]>();
    for (const lead of usable) {
      const id = resolveId({ phone: lead.whatsapp });
      byId.set(id, [...(byId.get(id) || []), lead]);
    }
    const entries: CrmCustomerIndexEntry[] = [];
    await mapWithConcurrency([...byId.entries()], 6, async ([id, rows]) => {
      try {
        const profile = await updateCustomerProfile(id, (p) => rows.forEach((l) => applyFormLead(p, l)), { skipIndex: true });
        entries.push(profileIndexEntry(profile));
        done.push(...rows.map((l) => l.id));
      } catch (error) {
        failed += rows.length;
        console.error('[meta-leads] contatto non salvato', error instanceof Error ? error.message : 'errore');
      }
    });
    if (entries.length > 0) await upsertIndexEntries(entries);
  }
  if (done.length > 0) {
    await updateCrmBlobJson<{ processed: string[] }>(STATE_PATH, (cur) => ({
      processed: [...new Set([...(cur?.processed || []), ...done])].slice(-MAX_REMEMBERED),
    }));
  }
  const reachable = leads.filter((l) => l.whatsapp && !isBlockedWhatsappRecipient(l.whatsapp));
  const crmEvents = await runCrmEvents(reachable, now);
  return {
    configured: true,
    read: leads.length,
    saved: done.length - skipped,
    skipped,
    failed,
    leads: reachable,
    crmEvents,
  };
}
