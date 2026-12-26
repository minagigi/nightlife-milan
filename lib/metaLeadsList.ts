import { mapWithConcurrency } from '@/lib/blobPrivateRead';
import { normalizeWhatsappDigits } from '@/lib/crmWhatsappOutbox';
import type { Entry, Ticket } from '@/lib/ingressi';
import { NIGHTLIFE_PAGE_ID, graphAll, graphGet, parseMetaLead, type FormLead, type MetaLeadRow } from '@/lib/metaLeads';

/**
 * Elenco dei contatti dei moduli con l'inserzione di provenienza, per la pagina «Lead da moduli» del CRM.
 * Sola lettura da Meta: importazione nel CRM e primo saluto WhatsApp restano in lib/metaLeads.ts.
 * Dal 26 dic 2026 anche chi si iscrive dal modulo nella pagina evento del sito, letto dalla lista dei QR.
 */
const DAY_MS = 86_400_000;
/** Meta conserva i contatti dei moduli per 90 giorni. */
const KEEP_DAYS = 90;
const TOTAL_TIMEOUT_MS = 20_000;
/** Valore del filtro per i contatti senza inserzione (prove, moduli aperti fuori dalla pubblicità). */
export const NO_AD = 'nessuna';
export const NO_AD_LABEL = 'Senza inserzione (prova o modulo aperto fuori dalla pubblicità)';
/** Valore del filtro per chi si è iscritto dal sito. */
export const SITE_FORM = 'sito';
export const SITE_FORM_LABEL = 'Modulo sul sito nightlifemilan.com';
const ASTON_TAG = 'Aston Madison 26/12';

type ListedRow = MetaLeadRow & { ad_id?: string; adset_name?: string; platform?: string };
export type ListedLead = FormLead & { adKey: string; campaignName: string; adsetName: string; platform: string };
export type LeadFilters = { e: 'aston' | 'tutti'; a: string; q: string; qr: '' | 'si' | 'no' };

const PLATFORMS: Record<string, string> = { ig: 'Instagram', fb: 'Facebook' };
const tidy = (v?: string) => (v || '').replace(/\s+/g, ' ').trim().slice(0, 200);

export function toListedLead(row: ListedRow, formName: string): ListedLead {
  return {
    ...parseMetaLead(row, formName),
    adKey: /^\d+$/.test(row.ad_id || '') ? String(row.ad_id) : tidy(row.ad_name) || NO_AD,
    campaignName: tidy(row.campaign_name),
    adsetName: tidy(row.adset_name),
    platform: PLATFORMS[row.platform || ''] || tidy(row.platform),
  };
}

async function readAll(token: string, now: number): Promise<{ incomplete: boolean; leads: ListedLead[] }> {
  const page = await graphGet<{ access_token?: string }>(NIGHTLIFE_PAGE_ID, { fields: 'access_token' }, token);
  const pageToken = page.access_token || token;
  const forms = await graphAll<{ id: string; name?: string }>(
    `${NIGHTLIFE_PAGE_ID}/leadgen_forms`,
    { fields: 'id,name', limit: '100' },
    pageToken,
  );
  const filtering = JSON.stringify([
    { field: 'time_created', operator: 'GREATER_THAN', value: Math.floor((now - KEEP_DAYS * DAY_MS) / 1000) },
  ]);
  const fields = 'id,created_time,field_data,ad_id,ad_name,adset_name,campaign_name,platform';
  let incomplete = false;
  const rows = await mapWithConcurrency(
    forms,
    6,
    async (form) =>
      (await graphAll<ListedRow>(`${form.id}/leads`, { fields, limit: '100', filtering }, pageToken)).map((r) =>
        toListedLead(r, form.name || ''),
      ),
    (error) => {
      incomplete = true;
      console.error('[meta-leads] modulo non letto', error instanceof Error ? error.message.slice(0, 40) : 'errore');
    },
  );
  return { incomplete, leads: rows.flat().sort((a, b) => b.createdAt.localeCompare(a.createdAt)) };
}

/** Contatti degli ultimi 90 giorni, dal più recente. `incomplete` = almeno un modulo non si è letto. */
export async function listFormLeads(
  now = Date.now(),
): Promise<{ configured: boolean; incomplete: boolean; leads: ListedLead[] }> {
  const token = (process.env.META_LEADS_TOKEN || '').trim();
  if (!token) return { configured: false, incomplete: false, leads: [] };
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error('GRAPH_TIMEOUT')), TOTAL_TIMEOUT_MS);
    });
    return { configured: true, ...(await Promise.race([readAll(token, now), timeout])) };
  } finally {
    clearTimeout(timer);
  }
}

export function parseLeadFilters(q: Record<string, string | string[] | undefined>): LeadFilters {
  const text = (key: string, max: number) => (typeof q[key] === 'string' ? (q[key] as string).trim().slice(0, max) : '');
  return { e: q.e === 'tutti' ? 'tutti' : 'aston', a: text('a', 200), q: text('q', 80), qr: q.qr === 'si' || q.qr === 'no' ? q.qr : '' };
}

const plain = (v: string) => v.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export function filterFormLeads(leads: ListedLead[], f: LeadFilters): ListedLead[] {
  const words = plain(f.q).split(/\s+/).filter(Boolean);
  const digits = f.q.replace(/\D/g, '');
  return leads.filter((l) => {
    if (f.e === 'aston' && !l.tags.includes(ASTON_TAG)) return false;
    if (f.a && l.adKey !== f.a) return false;
    if (words.length === 0) return true;
    const text = plain(`${l.name} ${l.email}`);
    return words.every((w) => text.includes(w)) || (digits.length >= 4 && l.whatsapp.includes(digits));
  });
}

/** Chi si è iscritto dal modulo del sito, una riga per numero. Chi è stato annullato dal CRM non torna tra i lead. */
export function siteFormLeads(tickets: Ticket[]): ListedLead[] {
  const byPhone = new Map<string, Ticket[]>();
  for (const t of tickets) if (t.status === 'valido') byPhone.set(t.phone, [...(byPhone.get(t.phone) || []), t]);
  return [...byPhone].flatMap(([phone, mine]) => {
    const first = mine.find((t) => t.origin === 'sito');
    if (!first) return [];
    return [{
      id: `sito-${phone}`,
      createdAt: first.createdAt,
      formName: SITE_FORM_LABEL,
      name: /^Ospite \d+ di /.test(first.name) ? first.referent : first.name,
      whatsapp: phone,
      email: '',
      request: '',
      people: String(Math.max(mine.length, ...mine.map((t) => t.party || 0))),
      participants: '',
      adName: SITE_FORM_LABEL,
      tags: [ASTON_TAG],
      adKey: SITE_FORM,
      campaignName: '',
      adsetName: '',
      platform: '',
    }];
  });
}

/** Moduli Meta e modulo del sito insieme, dal più recente. */
export const mergeFormLeads = (meta: ListedLead[], tickets: Ticket[]): ListedLead[] =>
  [...meta, ...siteFormLeads(tickets)].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

export type QrState = { valid: number; entered: number; cancelled: number };
export type QrLookup = (lead: ListedLead) => QrState | null;

/** I QR della serata per numero di telefono. Null se il modulo era di un'altra serata. */
export function qrLookup(tickets: Ticket[], entries: Record<string, Entry>): QrLookup {
  // Le cifre salvate hanno già il prefisso: senza il + un numero estero di 10 cifre prenderebbe un 39.
  const key = (phone: string) => normalizeWhatsappDigits(`+${phone.replace(/\D/g, '')}`);
  const byPhone = new Map<string, QrState>();
  for (const t of tickets) {
    const state = byPhone.get(key(t.phone)) || { valid: 0, entered: 0, cancelled: 0 };
    if (t.status === 'valido') state.valid += 1;
    if (t.status === 'valido' && entries[t.code]) state.entered += 1;
    if (t.status === 'annullato') state.cancelled += 1;
    byPhone.set(key(t.phone), state);
  }
  return (lead) => {
    if (!lead.tags.includes(ASTON_TAG)) return null;
    return (lead.whatsapp && byPhone.get(key(lead.whatsapp))) || { valid: 0, entered: 0, cancelled: 0 };
  };
}

export function qrLabel(s: QrState | null): string {
  if (!s) return '';
  if (s.entered) return s.valid === 1 ? 'Entrato' : `Entrati ${s.entered} di ${s.valid}`;
  if (s.valid) return `In lista, ${s.valid} QR`;
  return s.cancelled ? 'QR annullato' : 'Senza QR';
}

export function filterByQr(leads: ListedLead[], qr: LeadFilters['qr'], lookup: QrLookup): ListedLead[] {
  if (!qr) return leads;
  return leads.filter((l) => {
    const state = lookup(l);
    return state !== null && (state.valid > 0) === (qr === 'si');
  });
}

/** Numeri diversi, non righe: chi ha compilato due moduli conta una volta. */
export function countQr(leads: ListedLead[], lookup: QrLookup): { con: number; senza: number } {
  const phones = new Map(leads.filter((l) => l.whatsapp && lookup(l)).map((l) => [l.whatsapp, Boolean(lookup(l)?.valid)]));
  const con = [...phones.values()].filter(Boolean).length;
  return { con, senza: phones.size - con };
}

export type AdSummary = { key: string; adName: string; campaignName: string; count: number };

export function summarizeByAd(leads: ListedLead[]): AdSummary[] {
  const byAd = new Map<string, AdSummary>();
  for (const l of leads) {
    const row = byAd.get(l.adKey) || {
      key: l.adKey,
      adName: l.adKey === NO_AD ? NO_AD_LABEL : l.adName || `Inserzione ${l.adKey}`,
      campaignName: l.campaignName,
      count: 0,
    };
    row.count += 1;
    byAd.set(l.adKey, row);
  }
  return [...byAd.values()].sort((a, b) => b.count - a.count || a.adName.localeCompare(b.adName, 'it'));
}

export function formLeadsCsv(leads: ListedLead[], lookup: QrLookup = () => null): string {
  // Un testo che inizia con = + - @ diventerebbe una formula in Excel.
  const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;
  const rows = leads.map((l) =>
    [
      new Date(l.createdAt).toLocaleString('it-IT', { timeZone: 'Europe/Rome' }),
      l.name, l.whatsapp, l.email, l.adKey === NO_AD ? NO_AD_LABEL : l.adName, l.campaignName, l.adsetName, l.platform, l.formName, l.people, qrLabel(lookup(l)),
    ]
      .map(cell)
      .join(';'),
  );
  return `\uFEFF${['Arrivato;Nome;WhatsApp;Email;Inserzione;Campagna;Gruppo;Piattaforma;Modulo;Persone;QR', ...rows].join('\r\n')}`;
}
