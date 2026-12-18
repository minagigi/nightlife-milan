// Trattenute di Stripe che non stanno sul singolo ordine (17 dic 2026, «tutto deve corrispondere nel crm»).
// 18 dic 2026 («non ho trattenute, sto ricevendo correttamente i soldi»): è trattenuta solo una voce
// che Stripe scrive come costo (costi del mese, circuito, rettifiche, costo del bonifico istantaneo).
// I movimenti «advance» / «advance_funding» sono soldi già arrivati con un bonifico istantaneo
// precedente, non un costo; la differenza che resta senza voce Stripe si mostra da verificare
// e non tocca il profitto. Per i bonifici istantanei senza movimenti il costo è la differenza
// con l'incasso abbinato (sotto il 3%) oppure il costo che Stripe indica sul bonifico.
import type { SinglePassOrder, StripePayoutsSnapshot } from '@/lib/single-pass/types';

const REFUND_TYPES = new Set(['refund', 'payment_refund', 'payment_failure_refund']);
/** Anticipo dei bonifici istantanei: «advance» (+) e «advance_funding» (−, soldi già girati con po_…). */
const ADVANCE_TYPES = new Set(['advance', 'advance_funding']);

export type PayoutCostItem = { label: string; minor: number };

export type PayoutCostRow = {
  payoutId: string;
  currency: string;
  arrivalDate: string;
  destinationLabel: string | null;
  payoutAmountMinor: number;
  ordersNetMinor: number;
  refundsNetMinor: number;
  /** Già arrivato prima con bonifici istantanei (voci advance_funding), valuta del bonifico. */
  advancedMinor: number;
  /** Trattenuto da Stripe su questo bonifico, solo voci di costo vere, valuta del bonifico (positivo = costo). */
  costMinor: number;
  costEurCents: number;
  /** Differenza senza voce Stripe (es. incassi senza ordine nel CRM): da verificare, fuori dal profitto. */
  unexplainedMinor: number;
  items: PayoutCostItem[];
};

export type StripePayoutCostsSummary = {
  rows: PayoutCostRow[];
  totalCostEurCents: number;
  byCurrency: { currency: string; costMinor: number; costEurCents: number; payoutsCount: number }[];
  /** Bonifici partiti ma senza dettaglio dei movimenti (sincronizzazione da rifare). */
  payoutsWithoutDetail: number;
  /** Somma in euro delle differenze senza voce Stripe: solo da verificare, non tolta dal profitto. */
  unexplainedEurCents: number;
};

function typeLabel(type: string): string {
  switch (type) {
    case 'stripe_fee':
      return 'Costi Stripe del mese';
    case 'adjustment':
      return 'Rettifiche Stripe';
    case 'network_cost':
      return 'Costi di circuito';
    case 'application_fee':
      return 'Commissioni applicazione';
    default:
      return `Altro Stripe (${type})`;
  }
}

/** EUR per unità di valuta di regolamento, ricavato dagli ordini incassati in quella valuta. */
function eurPerMinorByCurrency(orders: SinglePassOrder[]): Map<string, number> {
  const acc = new Map<string, { eur: number; minor: number }>();
  for (const o of orders) {
    const s = o.stripe?.settlement;
    if (!s || !s.grossMinor) continue;
    const cur = s.currency.toLowerCase();
    const prev = acc.get(cur) || { eur: 0, minor: 0 };
    prev.eur += o.totalCents;
    prev.minor += s.grossMinor;
    acc.set(cur, prev);
  }
  const out = new Map<string, number>([['eur', 1]]);
  for (const [cur, v] of acc) if (cur !== 'eur' && v.minor > 0) out.set(cur, v.eur / v.minor);
  return out;
}

export function summarizeStripePayoutCosts(
  orders: SinglePassOrder[],
  snapshot?: StripePayoutsSnapshot | null,
): StripePayoutCostsSummary {
  const empty: StripePayoutCostsSummary = { rows: [], totalCostEurCents: 0, byCurrency: [], payoutsWithoutDetail: 0, unexplainedEurCents: 0 };
  if (!snapshot?.payouts?.length) return empty;
  const netByBtx = new Map<string, number>();
  for (const o of orders) {
    const s = o.stripe?.settlement;
    if (s?.balanceTransactionId) netByBtx.set(s.balanceTransactionId, s.netMinor);
  }
  const fx = eurPerMinorByCurrency(orders);
  // Bonifici istantanei su carta: Stripe non li collega ai movimenti, si leggono dagli ordini che li indicano.
  const netByPayout = new Map<string, number>();
  for (const o of orders) {
    const pid = o.stripe?.payout?.payoutId;
    const s = o.stripe?.settlement;
    if (pid && s) netByPayout.set(pid, (netByPayout.get(pid) ?? 0) + s.netMinor);
  }
  // Ordini incassati ma non legati a nessun bonifico: candidati per i bonifici istantanei senza movimenti.
  const linkedBtx = new Set(snapshot.payouts.flatMap((p) => p.balanceTransactionIds));
  const unlinked = orders
    .filter((o) => {
      const s = o.stripe?.settlement;
      return s && !o.stripe?.payout?.payoutId && !linkedBtx.has(s.balanceTransactionId) && s.netMinor > 0;
    })
    .map((o) => ({ cur: o.stripe!.settlement!.currency.toLowerCase(), net: o.stripe!.settlement!.netMinor, at: o.paidAt || o.createdAt, used: false }));
  for (const p of snapshot.payouts) {
    const hasDetail = Array.isArray(p.otherTransactions) && typeof p.chargesNetMinor === 'number';
    if (hasDetail || netByPayout.has(p.payoutId) || p.balanceTransactionIds.length > 0) continue;
    if (p.status !== 'paid' && p.status !== 'in_transit') continue;
    // Un bonifico istantaneo gira un solo incasso, meno il costo (sotto il 3%).
    const cand = unlinked
      .filter((u) => !u.used && u.cur === p.currency.toLowerCase() && u.net >= p.payoutAmountMinor && u.net <= Math.ceil(p.payoutAmountMinor * 1.03) && u.at <= p.arrivalDate + 'T23:59:59Z')
      .sort((a, b) => a.net - p.payoutAmountMinor - (b.net - p.payoutAmountMinor))[0];
    if (cand) {
      cand.used = true;
      netByPayout.set(p.payoutId, cand.net);
    }
  }
  const rows: PayoutCostRow[] = [];
  let payoutsWithoutDetail = 0;
  for (const p of snapshot.payouts) {
    if (p.status !== 'paid' && p.status !== 'in_transit') continue;
    const hasDetail = Array.isArray(p.otherTransactions) && typeof p.chargesNetMinor === 'number';
    if (!hasDetail && !netByPayout.has(p.payoutId)) {
      payoutsWithoutDetail += 1;
      // Bonifico istantaneo finanziato in anticipo: l'incasso sta in un bonifico successivo, qui resta solo il suo costo.
      if (p.payoutFeeMinor && p.payoutFeeMinor > 0) {
        const cur = p.currency.toLowerCase();
        rows.push({
          payoutId: p.payoutId,
          currency: cur,
          arrivalDate: p.arrivalDate,
          destinationLabel: p.destinationLabel || null,
          payoutAmountMinor: p.payoutAmountMinor,
          ordersNetMinor: 0,
          refundsNetMinor: 0,
          advancedMinor: 0,
          costMinor: p.payoutFeeMinor,
          costEurCents: Math.round(p.payoutFeeMinor * (fx.get(cur) ?? 1)),
          unexplainedMinor: 0,
          items: [{ label: 'Costo del bonifico istantaneo', minor: p.payoutFeeMinor }],
        });
      }
      continue;
    }
    const others = p.otherTransactions ?? [];
    const ordersNetMinor = hasDetail
      ? p.balanceTransactionIds.reduce((sum, id) => sum + (netByBtx.get(id) ?? 0), 0)
      : (netByPayout.get(p.payoutId) ?? 0);
    const refundsNetMinor = others.filter((t) => REFUND_TYPES.has(t.type)).reduce((s, t) => s + t.netMinor, 0);
    // advance_funding ha netto negativo: la parte degli incassi già girata da un bonifico istantaneo precedente.
    const advancedMinor = -others.filter((t) => t.type === 'advance_funding').reduce((s, t) => s + t.netMinor, 0);
    const items: PayoutCostItem[] = [];
    if (p.payoutFeeMinor) items.push({ label: 'Costo del bonifico istantaneo', minor: p.payoutFeeMinor });
    for (const t of others) {
      if (REFUND_TYPES.has(t.type) || ADVANCE_TYPES.has(t.type) || t.netMinor === 0) continue;
      items.push({ label: t.description ? `${typeLabel(t.type)} · ${t.description}` : typeLabel(t.type), minor: -t.netMinor });
    }
    const explained = items.reduce((s, i) => s + i.minor, 0);
    // Quanto non torna dopo incassi, rimborsi, anticipi e costi Stripe dichiarati.
    const residual = ordersNetMinor + refundsNetMinor - advancedMinor - p.payoutAmountMinor - explained;
    let costMinor = explained;
    let unexplainedMinor = 0;
    if (residual !== 0) {
      if (!hasDetail) {
        // Bonifico istantaneo abbinato al suo incasso: la differenza è il costo del bonifico.
        costMinor += residual;
        items.push({ label: 'Costo del bonifico istantaneo su carta (trattenuto da Stripe)', minor: residual });
      } else {
        unexplainedMinor = residual;
      }
    }
    if (costMinor === 0 && unexplainedMinor === 0) continue;
    const cur = p.currency.toLowerCase();
    const rate = fx.get(cur) ?? 1;
    rows.push({
      payoutId: p.payoutId,
      currency: cur,
      arrivalDate: p.arrivalDate,
      destinationLabel: p.destinationLabel || null,
      payoutAmountMinor: p.payoutAmountMinor,
      ordersNetMinor,
      refundsNetMinor,
      advancedMinor,
      costMinor,
      costEurCents: Math.round(costMinor * rate),
      unexplainedMinor,
      items,
    });
  }
  rows.sort((a, b) => a.arrivalDate.localeCompare(b.arrivalDate));
  const byCur = new Map<string, { currency: string; costMinor: number; costEurCents: number; payoutsCount: number }>();
  for (const r of rows) {
    if (r.costMinor === 0) continue;
    const prev = byCur.get(r.currency) || { currency: r.currency, costMinor: 0, costEurCents: 0, payoutsCount: 0 };
    prev.costMinor += r.costMinor;
    prev.costEurCents += r.costEurCents;
    prev.payoutsCount += 1;
    byCur.set(r.currency, prev);
  }
  return {
    rows,
    totalCostEurCents: rows.reduce((s, r) => s + r.costEurCents, 0),
    byCurrency: [...byCur.values()],
    payoutsWithoutDetail,
    unexplainedEurCents: rows.reduce((s, r) => s + Math.round(r.unexplainedMinor * (fx.get(r.currency) ?? 1)), 0),
  };
}
