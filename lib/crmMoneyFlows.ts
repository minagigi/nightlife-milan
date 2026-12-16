// Dove sono stati pagati i soldi dei clienti (17 dic 2026, «differenzia tutto»):
// 1. pagati a me (Stripe o bonifico a Nightlife Milan): quota da girare ai locali + la mia fee;
// 2. pagati al locale prima dell'evento (bonifico al locale, Xceed): a me solo la commissione PR;
// 3. pagati al locale durante l'evento (tavolo saldato in serata, extra degli scontrini finali).
import type { FeeEarningsSummary } from '@/lib/crmFeeEarnings';
import type { PrCommissionSummary } from '@/lib/crmPrCommissions';
import { resolveOrderVenuePayout } from '@/lib/crmVenuePayout';
import type { SinglePassOrder } from '@/lib/single-pass/types';

export type MoneyFlowLine = {
  orderId: string;
  customerName: string;
  venueName: string;
  eventDate: string | null;
  amountCents: number;
  how: string;
};

export type MoneyFlowsSummary = {
  paidToMe: {
    ordersCount: number;
    customersPaidCents: number;
    venueShareCents: number;
    venueSharePaidCents: number;
    venueShareToPayCents: number;
    myGrossFeeCents: number;
    stripeFeeCents: number;
    stripePayoutCostsCents: number;
    myNetFeeCents: number;
  };
  paidToVenueBefore: { totalCents: number; lines: MoneyFlowLine[] };
  paidToVenueDuring: { totalCents: number; lines: MoneyFlowLine[] };
  /** Commissioni PR su tutto (prepagato + scontrini). */
  prCommissionCents: number;
  /** Totale speso dai clienti nei locali, da qualunque parte sia passato. */
  totalSpentAtVenuesCents: number;
};

function venueNameOf(order: SinglePassOrder): string {
  return order.operational?.venueName || order.items[0]?.venueName || '';
}

export function summarizeMoneyFlows(
  orders: SinglePassOrder[],
  fee: Pick<FeeEarningsSummary, 'rows' | 'totalStripeFeeEurCents'> & { stripePayoutCostsEurCents?: number },
  pr: Pick<PrCommissionSummary, 'rows' | 'totalCommissionCents'>,
): MoneyFlowsSummary {
  let ordersCount = 0;
  let customersPaidCents = 0;
  let venueShareCents = 0;
  let venueSharePaidCents = 0;
  let myGrossFeeCents = 0;
  for (const r of fee.rows) {
    if (r.order.externalSale?.collectedBy === 'terzi') continue;
    if (r.customerPaidNetEurCents <= 0 && r.grossAgencyFeeEurCents <= 0) continue;
    ordersCount += 1;
    customersPaidCents += r.customerPaidNetEurCents;
    myGrossFeeCents += r.grossAgencyFeeEurCents;
    const vp = resolveOrderVenuePayout(r.order);
    venueShareCents += vp.amountCents;
    venueSharePaidCents += vp.status === 'paid' ? vp.amountCents : vp.paidSoFarCents;
  }
  const stripePayoutCostsCents = fee.stripePayoutCostsEurCents ?? 0;

  const before: MoneyFlowLine[] = [];
  const during: MoneyFlowLine[] = [];
  for (const o of orders) {
    const ext = o.externalSale;
    if (o.status !== 'paid' || ext?.collectedBy !== 'terzi') continue;
    const line: MoneyFlowLine = {
      orderId: o.id,
      customerName: o.customer.fullName,
      venueName: venueNameOf(o),
      eventDate: o.eventDate || o.items[0]?.eventDate || null,
      amountCents: o.subtotalBaseCents,
      how: ext.channel === 'xceed' ? 'Xceed' : ext.venuePaidWhen === 'prima' ? 'bonifico al locale' : 'pagato in serata',
    };
    if (ext.channel === 'xceed' || ext.venuePaidWhen === 'prima') before.push(line);
    else during.push(line);
  }
  for (const r of pr.rows) {
    if (r.actualSpendCents === null || r.extraSpendCents <= 0) continue;
    during.push({
      orderId: r.orderId,
      customerName: r.customerName,
      venueName: r.venueName,
      eventDate: r.eventDate,
      amountCents: r.extraSpendCents,
      how: r.baseCents > 0 ? 'scontrino oltre il prepagato' : 'scontrino della serata',
    });
  }
  const sortLines = (a: MoneyFlowLine, b: MoneyFlowLine) => (a.eventDate || '').localeCompare(b.eventDate || '');
  before.sort(sortLines);
  during.sort(sortLines);
  const beforeTotal = before.reduce((s, l) => s + l.amountCents, 0);
  const duringTotal = during.reduce((s, l) => s + l.amountCents, 0);

  return {
    paidToMe: {
      ordersCount,
      customersPaidCents,
      venueShareCents,
      venueSharePaidCents,
      venueShareToPayCents: venueShareCents - venueSharePaidCents,
      myGrossFeeCents,
      stripeFeeCents: fee.totalStripeFeeEurCents,
      stripePayoutCostsCents,
      myNetFeeCents: myGrossFeeCents - fee.totalStripeFeeEurCents - stripePayoutCostsCents,
    },
    paidToVenueBefore: { totalCents: beforeTotal, lines: before },
    paidToVenueDuring: { totalCents: duringTotal, lines: during },
    prCommissionCents: pr.totalCommissionCents,
    totalSpentAtVenuesCents: venueShareCents + beforeTotal + duringTotal,
  };
}
