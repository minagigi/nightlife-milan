// Scheda «Quanto abbiamo guadagnato» (17 dic 2026): per locale e referente,
// fee concierge (pagate a noi via Stripe) e commissioni PR su prepagato e su extra in serata,
// con quanto è già incassato e quanto manca.
import { isTransferredOrMaturedLifecycle, type FeeEarningsSummary } from '@/lib/crmFeeEarnings';
import { PR_PARTNERS, primaryVenueOfOrder, type PrCommissionSummary } from '@/lib/crmPrCommissions';

export type EarningsPart = { earnedCents: number; collectedCents: number; toCollectCents: number };

export type EarningsBreakdownRow = {
  key: string;
  venueName: string;
  partnerLabel: string;
  ordersCount: number;
  /** Fee concierge netta (lorda − commissioni Stripe), incassata quando Stripe l'ha girata sul conto. */
  conciergeFee: EarningsPart;
  /** Commissione PR sul prepagato. */
  prPrepaid: EarningsPart;
  /** Commissione PR sulla spesa extra in serata (scontrino finale). */
  prExtra: EarningsPart;
  total: EarningsPart;
};

export type EarningsBreakdown = {
  rows: EarningsBreakdownRow[];
  totals: Omit<EarningsBreakdownRow, 'key' | 'venueName' | 'partnerLabel'>;
  /** Trattenute Stripe sui bonifici, tolte dal totale (non legate a un locale). */
  stripePayoutCostsCents: number;
  netTotalEarnedCents: number;
};

const zero = (): EarningsPart => ({ earnedCents: 0, collectedCents: 0, toCollectCents: 0 });
const add = (p: EarningsPart, earned: number, collected: number) => {
  p.earnedCents += earned;
  p.collectedCents += collected;
  p.toCollectCents += earned - collected;
};

export function summarizeEarningsBreakdown(
  fee: Pick<FeeEarningsSummary, 'rows'> & { stripePayoutCostsEurCents?: number },
  pr: Pick<PrCommissionSummary, 'rows'>,
): EarningsBreakdown {
  const partnerLabel = new Map<string, string>(PR_PARTNERS.map((p) => [p.id, p.label]));
  const prByOrder = new Map(pr.rows.map((r) => [r.orderId, r]));
  const map = new Map<string, EarningsBreakdownRow & { orderIds: Set<string> }>();
  const rowFor = (venueKey: string, venueName: string, partnerId: string | null) => {
    const key = `${venueKey}|${partnerId || '-'}`;
    let row = map.get(key);
    if (!row) {
      row = {
        key,
        venueName: venueName || 'Locale non indicato',
        partnerLabel: partnerId ? partnerLabel.get(partnerId) || partnerId : 'Nessun referente',
        ordersCount: 0,
        conciergeFee: zero(),
        prPrepaid: zero(),
        prExtra: zero(),
        total: zero(),
        orderIds: new Set(),
      };
      map.set(key, row);
    }
    return row;
  };

  for (const r of fee.rows) {
    const net = r.netAgencyFeeEurCents;
    if (!net) continue;
    const prRow = prByOrder.get(r.orderId);
    const v = prRow ? { key: prRow.venueKey, name: prRow.venueName } : primaryVenueOfOrder(r.order);
    const row = rowFor(v.key, v.name, prRow?.partnerId ?? null);
    row.orderIds.add(r.orderId);
    const collected = isTransferredOrMaturedLifecycle(r.transfer.lifecycle) ? net : 0;
    add(row.conciergeFee, net, collected);
  }

  for (const r of pr.rows) {
    if (!r.commissionCents) continue;
    const row = rowFor(r.venueKey, r.venueName, r.partnerId);
    row.orderIds.add(r.orderId);
    const prepaid = Math.min(r.provisionalCommissionCents, r.commissionCents);
    const extra = r.commissionCents - prepaid;
    const received = Math.min(r.commissionCents, r.commissionCents - r.toCollectCents);
    const prepaidCollected = Math.min(received, prepaid);
    add(row.prPrepaid, prepaid, prepaidCollected);
    add(row.prExtra, extra, received - prepaidCollected);
  }

  const rows: EarningsBreakdownRow[] = [...map.values()].map(({ orderIds, ...row }) => {
    const total = zero();
    for (const p of [row.conciergeFee, row.prPrepaid, row.prExtra]) add(total, p.earnedCents, p.collectedCents);
    return { ...row, ordersCount: orderIds.size, total };
  });
  rows.sort((a, b) => b.total.earnedCents - a.total.earnedCents);

  const totals = { ordersCount: 0, conciergeFee: zero(), prPrepaid: zero(), prExtra: zero(), total: zero() };
  for (const r of rows) {
    totals.ordersCount += r.ordersCount;
    for (const k of ['conciergeFee', 'prPrepaid', 'prExtra', 'total'] as const) add(totals[k], r[k].earnedCents, r[k].collectedCents);
  }
  const stripePayoutCostsCents = fee.stripePayoutCostsEurCents ?? 0;
  return { rows, totals, stripePayoutCostsCents, netTotalEarnedCents: totals.total.earnedCents - stripePayoutCostsCents };
}
