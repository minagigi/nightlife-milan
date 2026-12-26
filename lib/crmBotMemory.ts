// Memoria unica WhatsApp + CRM (Luigi, 26 dic 2026: «creare una memoria unica di whatsapp e crm dove il bot prende e guarda
// le informazioni del cliente per avere le informazioni e non dare informazioni a caso o fare reminder inutili»).
// Qui il CRM prepara la carta di un cliente per il Concierge WhatsApp: solo quello che serve per rispondere bene.
// Mai costi, commissioni, PIN, link di pagamento o email.
import { readContactBlockLevel, type ContactBlockEffectiveLevel } from '@/lib/crmConsent';
import {
  effectiveLeadStage,
  groupCustomerIdentities,
  LEAD_STAGES,
  listCustomerIndex,
  loadNoMergeTokens,
  mergeCustomerIndexEntries,
  readMergedCustomerProfile,
  type CrmCustomerIndexEntry,
  type CrmCustomerProfile,
  type LeadStage,
} from '@/lib/crmCustomer360';
import { effectiveFulfillmentStatus, fulfillmentBadgeForOrder, orderEventDate } from '@/lib/crmFulfillment';
import { normalizeWhatsappDigits } from '@/lib/crmWhatsappOutbox';
import { getOrderById, readIndexedCartDraftsOnly, readIndexedOrderSummariesOnly } from '@/lib/single-pass/store';
import type { AbandonedCartRecord, SinglePassOrder, SinglePassOrderSummary } from '@/lib/single-pass/types';

const MAX_ORDERS = 8;
const CART_DAYS = 30;
/** Righe di lavoro dello staff che il bot non deve nemmeno leggere. */
const MONEY_BEHIND = /commission|provvig|margin|guadagn|\bcost[oi]\b|fornitor|\bfee\b|\bnett[oi]\b|\biban\b|\bpin\b/i;

export type BotMemoryOrder = {
  ref: string;
  holder: string;
  what: string;
  venue: string;
  date: string | null;
  people: number;
  status: SinglePassOrder['status'];
  createdAt: string;
  paidAt: string | null;
  totalEur: number;
  dueEur: number;
  refundedEur: number;
  /** Biglietto da acquistare, prenotazione confermata… come lo legge lo staff. */
  work: string;
  cancelled: boolean;
};

export type BotMemoryCard = {
  name: string;
  stage: LeadStage;
  stageLabel: string;
  stageManual: boolean;
  stageAt: string | null;
  followUpAt: string | null;
  followUpReason: string;
  tags: string[];
  pinned: string;
  notes: Array<{ at: string; text: string }>;
  orders: BotMemoryOrder[];
  messages: Array<{ at: string; channel: string; outcome: string; text: string }>;
  cart: { at: string; what: string } | null;
  block: ContactBlockEffectiveLevel;
  /** Dallo stesso numero scrivono o pagano persone diverse. */
  shared: boolean;
};

export type BotMemoryInput = {
  entry: CrmCustomerIndexEntry | null;
  profile: CrmCustomerProfile | null;
  orders: SinglePassOrder[];
  cart: AbandonedCartRecord | null;
  block: ContactBlockEffectiveLevel;
  shared: boolean;
};

const euro = (cents: number | undefined) => Math.round(cents || 0) / 100;

function staffText(text: string | undefined, max: number): string {
  return (text || '')
    .split(/\n+/)
    .filter((line) => !MONEY_BEHIND.test(line))
    .join(' ')
    .replace(/https?:\/\/\S+/g, '(link)')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function orderLine(o: SinglePassOrder, now: Date): BotMemoryOrder {
  const work = effectiveFulfillmentStatus(o, now);
  const refunded = o.stripe?.refundedCents || 0;
  return {
    ref: o.id,
    holder: o.customer.fullName,
    what: (o.operational?.eventName || o.items.map((i) => i.title).join(', ')).slice(0, 200),
    venue: (o.operational?.venueName || o.items[0]?.venueName || '').slice(0, 80),
    date: orderEventDate(o),
    people: o.operational?.guestCount || o.totalHeadcount || 0,
    status: o.status,
    createdAt: o.createdAt,
    paidAt: o.paidAt,
    totalEur: euro(o.totalCents),
    dueEur: euro(o.bankTransfer?.balanceDueCents),
    refundedEur: euro(refunded),
    work: fulfillmentBadgeForOrder(o, work)?.label || '',
    cancelled:
      o.status === 'cancelled' ||
      work === 'annullato' ||
      work === 'rifiutata_location' ||
      (refunded > 0 && refunded >= o.totalCents),
  };
}

export function botMemoryCard(input: BotMemoryInput, now: Date = new Date()): BotMemoryCard {
  const { entry, profile, orders } = input;
  const stage = effectiveLeadStage(entry, orders, now);
  const lastPaidAt = orders.map((o) => o.paidAt || '').sort().pop() || null;
  const manual = Boolean(entry?.leadStageManual && entry.leadStage === stage);
  return {
    name: profile?.fullName || entry?.fullName || orders[0]?.customer.fullName || '',
    stage,
    stageLabel: LEAD_STAGES.find((s) => s.id === stage)?.label || stage,
    stageManual: manual,
    stageAt: manual ? entry?.leadStageUpdatedAt || null : lastPaidAt,
    followUpAt: entry?.followUpAt || null,
    followUpReason: staffText(entry?.followUpReason, 200),
    tags: (entry?.tags || []).slice(0, 12),
    pinned: staffText(profile?.pinnedNotes, 600),
    notes: [...(profile?.notes || [])]
      .sort((a, b) => b.at.localeCompare(a.at))
      .map((n) => ({ at: n.at, text: staffText(n.text, 300) }))
      .filter((n) => n.text)
      .slice(0, 5),
    orders: orders.map((o) => orderLine(o, now)),
    messages: [...(profile?.communications || [])]
      .filter((c) => c.outcome === 'sent' || c.outcome === 'opened')
      .sort((a, b) => b.at.localeCompare(a.at))
      .slice(0, 6)
      .map((c) => ({
        at: c.at,
        channel: c.channel,
        outcome: c.outcome,
        text: staffText(c.channel === 'email' ? c.subject : c.text, 200),
      })),
    cart: input.cart ? { at: input.cart.updatedAt, what: input.cart.itemSummary.slice(0, 200) } : null,
    block: input.block,
    shared: input.shared,
  };
}

/** Prima i pagati e gli aperti, dal più recente; scaduti e falliti solo se c'è posto. */
function pickOrders(rows: SinglePassOrderSummary[]): SinglePassOrderSummary[] {
  const rank = (r: SinglePassOrderSummary) => (r.paidAt || r.status === 'paid' ? 0 : r.status === 'awaiting_payment' ? 1 : 2);
  return [...rows].sort((a, b) => rank(a) - rank(b) || b.createdAt.localeCompare(a.createdAt)).slice(0, MAX_ORDERS);
}

/**
 * Le carte dei numeri chiesti. `null` = non è nel CRM; `errors` = non sono riuscito a leggerla, il bot tiene la copia che ha.
 * Legge gli indici una volta sola e poi soltanto ordini e profili delle persone chieste.
 */
export async function loadBotMemoryCards(
  phones: string[],
  now: Date = new Date(),
): Promise<{ cards: Record<string, BotMemoryCard | null>; errors: string[] }> {
  const [rows, carts, entries, noMerge] = await Promise.all([
    readIndexedOrderSummariesOnly(),
    readIndexedCartDraftsOnly(),
    listCustomerIndex(),
    loadNoMergeTokens(),
  ]);
  const groups = groupCustomerIdentities(rows, carts, entries, noMerge);
  const rowById = new Map(rows.map((r) => [r.id, r]));
  const entryById = new Map(entries.map((e) => [e.id, e]));
  const freshAfter = new Date(now.getTime() - CART_DAYS * 86_400_000).toISOString();

  const loadOne = async (raw: string): Promise<BotMemoryCard | null> => {
    const digits = normalizeWhatsappDigits(raw);
    const mine = groups.filter((g) => g.phones.includes(digits));
    const orderRows = new Map(mine.flatMap((g) => g.orderIds).map((id) => [id, rowById.get(id)!]));
    // Chi paga può aver scritto un altro telefono: l'ordine resta di questa chat.
    for (const r of rows) if (normalizeWhatsappDigits(r.chatWhatsapp) === digits) orderRows.set(r.id, r);
    const block = await readContactBlockLevel({ phone: digits });
    if (mine.length === 0 && orderRows.size === 0 && block === 'none') return null;

    const own = mine
      .map((g) => g.profileIds.map((id) => entryById.get(id)).filter((e): e is CrmCustomerIndexEntry => Boolean(e)))
      .filter((list) => list.length > 0)
      .sort((a, b) => (b[0].lastContactAt || '').localeCompare(a[0].lastContactAt || ''))[0] || [];
    const [profile, ...orders] = await Promise.all([
      own.length ? readMergedCustomerProfile(own[0].id, own.slice(1).map((e) => e.id)) : null,
      ...pickOrders([...orderRows.values()].filter(Boolean)).map((r) => getOrderById(r.id)),
    ]);
    if ((own.length && !profile) || orders.some((o) => !o)) throw new Error('scheda o ordine non letti');
    const cartIds = new Set(mine.flatMap((g) => g.cartIds));
    return botMemoryCard(
      {
        entry: mergeCustomerIndexEntries(own),
        profile,
        orders: (orders as SinglePassOrder[]).sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
        cart: carts.find((c) => cartIds.has(c.cartSessionId) && c.updatedAt >= freshAfter) || null,
        block,
        shared: mine.length > 1,
      },
      now,
    );
  };

  const cards: Record<string, BotMemoryCard | null> = {};
  const errors: string[] = [];
  await Promise.all(
    phones.map(async (phone) => {
      try {
        cards[phone] = await loadOne(phone);
      } catch (error) {
        errors.push(phone);
        console.error('[bot-memory] carta non letta', phone.slice(-4), error instanceof Error ? error.message : error);
      }
    }),
  );
  return { cards, errors };
}
