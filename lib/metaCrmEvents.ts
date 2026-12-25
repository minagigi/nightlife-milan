import { normalizeWhatsappDigits } from '@/lib/crmWhatsappOutbox';
import { INGRESSI_EVENTS, loadIngressi, type Entry, type Ticket } from '@/lib/ingressi';
import { buildCustomerData, postMetaEvents, sha256, type MetaServerEvent } from '@/lib/metaCapi';
import type { FormLead } from '@/lib/metaLeads';
import { getOrderById, readIndexedOrderSummariesOnly, updateCrmBlobJson } from '@/lib/single-pass/store';
import type { SinglePassOrderSummary } from '@/lib/single-pass/types';

/**
 * CRM -> API Conversions di Meta (26 dic 2026): che cosa succede dopo a chi ha compilato un modulo Facebook/Instagram.
 * Formato: developers.facebook.com, Conversion Leads, «payload specification».
 * Mai il nome `Purchase`: le vendite partono già da sendMetaPurchase e conterebbero doppio.
 */
export const CRM_STATE_PATH = 'crm/v1/meta-crm-events.json';
const LEAD_SOURCE = 'Nightlife Milan CRM';
const HOUR_MS = 3_600_000;
const DAY_MS = 24 * HOUR_MS;
/** Meta ottimizza sulle fasi raggiunte entro 28 giorni dal contatto. */
const TRACK_MS = 28 * DAY_MS;
/** Meta accetta eventi fino a 7 giorni prima. */
const MAX_AGE_MS = 7 * DAY_MS - HOUR_MS;
const EVERY_MS = 30 * 60_000;
const BATCH = 100;
const BUDGET_MS = 20_000;

export const CRM_STAGES = ['Nuovo lead', 'In lista', 'Pagato', 'Venuto'] as const;
export type CrmStage = (typeof CRM_STAGES)[number];
/** Solo hash: nello stato non resta nessun dato leggibile delle persone. */
export type TrackedLead = {
  at: string;
  user: Record<string, string[]>;
  sent: CrmStage[];
  rejected?: CrmStage[];
};
type State = { checkedAt: string; leads: Record<string, TrackedLead> };
export type CrmEventsResult = { sent: number; rejected: number; pending: number };
type Payment = { phones: string[]; at: string };

const phoneHash = (raw?: string | null): string => {
  const digits = normalizeWhatsappDigits(raw);
  return digits ? sha256(digits) : '';
};

/**
 * Pura: fasi raggiunte da un contatto, con l'ora in millisecondi. Conta solo ciò che è successo dopo il modulo.
 * `previousCheck`: un invito confermato dopo quel controllo ha ancora la data dell'invito, quindi vale l'ora in cui lo si vede.
 */
export function crmStages(
  lead: Pick<TrackedLead, 'at' | 'user'>,
  tickets: Ticket[],
  entries: Record<string, Entry>,
  payments: Payment[],
  now: number,
  previousCheck = 0,
): Partial<Record<CrmStage, number>> {
  const born = Date.parse(lead.at);
  const phone = lead.user.ph?.[0];
  const out: Partial<Record<CrmStage, number>> = { 'Nuovo lead': born + 1000 };
  if (!phone) return out;
  const after = (times: (string | undefined)[]) => times.map((t) => Date.parse(t || '')).filter((t) => t > born);
  const first = (times: number[]) => (times.length ? Math.min(...times) : undefined);
  const mine = tickets.filter((t) => t.status !== 'annullato' && Date.parse(t.createdAt) > born && phoneHash(t.phone) === phone);

  const came = first(after(mine.map((t) => entries[t.code]?.at)));
  const listed = first(after(mine.filter((t) => t.status === 'valido' && (!t.invite || entries[t.code])).map((t) => t.createdAt)));
  // Chi è entrato era in lista da prima: la sua ora non si sposta mai dopo l'ingresso.
  if (listed) out['In lista'] = previousCheck > born && listed < previousCheck ? Math.min(now, came ?? now) : listed;
  if (came) out.Venuto = came;
  const paid = first(after([...payments.filter((p) => p.phones.includes(phone)).map((p) => p.at), ...mine.map((t) => t.cash)]));
  if (paid) out.Pagato = paid;
  return out;
}

export function buildCrmEvent(leadId: string, lead: TrackedLead, stage: CrmStage, atMs: number): MetaServerEvent {
  return {
    event_name: stage,
    event_time: Math.floor(atMs / 1000),
    event_id: `crm.${leadId}.${stage.toLowerCase().replace(/ /g, '-')}`,
    action_source: 'system_generated',
    user_data: { ...lead.user, lead_id: leadId },
    custom_data: { event_source: 'crm', lead_event_source: LEAD_SOURCE },
  };
}

/** Ordini pagati da chi ha lasciato il contatto, senza pagamenti di prova né chi ha rifiutato il tracciamento. */
async function loadPayments(leads: TrackedLead[]): Promise<Payment[]> {
  const known = new Set(leads.flatMap((l) => l.user.ph || []));
  const oldest = Math.min(...leads.map((l) => Date.parse(l.at)));
  const phonesOf = (s: SinglePassOrderSummary) => [s.whatsapp, s.chatWhatsapp].map(phoneHash).filter((p) => p && known.has(p));
  const hits = (await readIndexedOrderSummariesOnly()).filter(
    (s) => s.status === 'paid' && Date.parse(s.paidAt || '') > oldest && phonesOf(s).length > 0,
  );
  const rows = await Promise.all(
    hits.map(async (s): Promise<Payment[]> => {
      const order = await getOrderById(s.id);
      if (!order || order.status !== 'paid' || order.attribution?.metaOptOut || order.stripe?.livemode === false) return [];
      return [{ phones: phonesOf(s), at: s.paidAt || '' }];
    }),
  );
  return rows.flat();
}

/** Un contatto che Meta non riconosce fa respingere tutto il blocco: solo in quel caso si riprova uno per uno. */
const isBadPayload = (r: { status: number; code?: number }) => r.status === 400 && r.code === 100;

/** Manda a Meta le fasi nuove. Non lancia mai: il CRM viene prima e non dipende da Meta. */
export async function runCrmEvents(formLeads: FormLead[], now = Date.now()): Promise<CrmEventsResult> {
  const result: CrmEventsResult = { sent: 0, rejected: 0, pending: 0 };
  if (!(process.env.META_CAPI_TOKEN || '').trim() || process.env.VERCEL_ENV !== 'production') return result;
  const deadline = Date.now() + BUDGET_MS;
  try {
    let previousCheck = 0;
    let due = false;
    const state = await updateCrmBlobJson<State>(CRM_STATE_PATH, (cur) => {
      previousCheck = Date.parse(cur?.checkedAt || '') || 0;
      const leads = Object.fromEntries(
        Object.entries(cur?.leads || {}).filter(([, l]) => now - Date.parse(l.at) < TRACK_MS),
      );
      let fresh = false;
      for (const l of formLeads) {
        if (leads[l.id] || !/^\d{15,17}$/.test(l.id) || now - Date.parse(l.createdAt) >= TRACK_MS) continue;
        leads[l.id] = {
          at: l.createdAt,
          user: buildCustomerData({ email: l.email, whatsapp: l.whatsapp, fullName: l.name }),
          sent: [],
        };
        fresh = true;
      }
      // Si prenota il giro prima di inviare: una chiamata sovrapposta trova il controllo già fatto.
      due = fresh || now - previousCheck >= EVERY_MS;
      return due ? { checkedAt: new Date(now).toISOString(), leads } : null;
    });
    const tracked = Object.entries(state?.leads || {});
    if (!due || !tracked.length) return result;

    const [lists, payments] = await Promise.all([
      Promise.all(INGRESSI_EVENTS.filter((e) => e.id !== 'prova').map(loadIngressi)),
      loadPayments(tracked.map(([, l]) => l)),
    ]);
    const tickets = lists.flatMap((l) => l.tickets);
    const entries: Record<string, Entry> = Object.assign({}, ...lists.map((l) => l.entries));

    const queue: { id: string; stage: CrmStage; event: MetaServerEvent }[] = [];
    for (const [id, lead] of tracked) {
      const reached = crmStages(lead, tickets, entries, payments, now, previousCheck);
      for (const stage of CRM_STAGES) {
        const at = reached[stage];
        if (!at || lead.sent.includes(stage) || lead.rejected?.includes(stage)) continue;
        if (at > now || now - at > MAX_AGE_MS) continue;
        queue.push({ id, stage, event: buildCrmEvent(id, lead, stage, at) });
      }
    }

    const done: { id: string; stage: CrmStage; ok: boolean }[] = [];
    for (let i = 0; i < queue.length && Date.now() < deadline; i += BATCH) {
      const block = queue.slice(i, i + BATCH);
      const sent = await postMetaEvents(block.map((q) => q.event), 1);
      if (sent.ok) {
        done.push(...block.map(({ id, stage }) => ({ id, stage, ok: true })));
        continue;
      }
      // Token scaduto, limite di Meta o rete: si riprova al prossimo giro.
      if (!isBadPayload(sent)) break;
      for (const q of block) {
        if (Date.now() >= deadline) break;
        const one = block.length === 1 ? sent : await postMetaEvents([q.event], 1);
        if (one.ok || isBadPayload(one)) done.push({ id: q.id, stage: q.stage, ok: one.ok });
      }
    }
    if (done.length) {
      await updateCrmBlobJson<State>(CRM_STATE_PATH, (cur) => {
        if (!cur) return null;
        const leads = { ...cur.leads };
        for (const { id, stage, ok } of done) {
          const l = leads[id];
          if (!l) continue;
          leads[id] = ok
            ? { ...l, sent: [...new Set([...l.sent, stage])] }
            : { ...l, rejected: [...new Set([...(l.rejected || []), stage])] };
        }
        return { ...cur, leads };
      });
    }
    result.sent = done.filter((d) => d.ok).length;
    result.rejected = done.length - result.sent;
    result.pending = queue.length - done.length;
  } catch (error) {
    // Solo il tipo: il messaggio può contenere dati personali.
    console.error('[meta-crm]', error instanceof Error ? error.name : 'errore');
  }
  return result;
}
