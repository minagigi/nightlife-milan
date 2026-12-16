// Contabilità e separazione ordini verso i locali: "ancora da pagare ai locali" vs "già pagati ai locali".
// Modulo puro senza I/O: tutte le decisioni dipendono esclusivamente dall'ordine salvato.
import { effectiveFulfillmentStatus, isReservationOnlyOrder } from '@/lib/crmFulfillment';
import type { SinglePassOrder, SinglePassVenueId, VenuePartialPayment, VenuePayoutStatus } from '@/lib/single-pass/types';
import { canonicalVenueForOrderWithoutItems, canonicalVenuesForItems } from '@/lib/crmVenueCanonical';

export type VenuePayoutAmountSource = 'supplier_cost' | 'base_share' | 'zero';

export type OrderVenuePayoutResolution = {
  status: VenuePayoutStatus;
  amountCents: number;
  amountSource: VenuePayoutAmountSource;
  /** Ordine Stripe esterno a riga unica con commissione inclusa e senza costo vivo ancora inserito. */
  isFeeIncludedEstimate: boolean;
  /** Costo vivo inserito superiore all'incassato netto reale (es. dopo rimborso parziale o acconto). */
  exceedsNetCollected: boolean;
  /** Bonifico storico con saldo cliente ancora aperto (acconto parziale). */
  hasPartialCustomerBalance: boolean;
  paidAt: string | null;
  note: string;
  /** Già versato al locale (saldo pieno o somma dei pagamenti parziali), centesimi. */
  paidSoFarCents: number;
  /** Ancora da versare al locale, centesimi. */
  remainingCents: number;
  /** Pagamenti parziali registrati, dal più vecchio. */
  partialPayments: VenuePartialPayment[];
};

export type AllocatedVenuePayoutItem = {
  itemIndex: number;
  skuId: string;
  skuTitle: string;
  venueId: SinglePassVenueId;
  venueName: string;
  venueKey: string;
  usesCustomVenueName: boolean;
  status: VenuePayoutStatus;
  amountCents: number;
};

export type VenuePayoutBreakdownRow = {
  venueKey: string;
  venueId: SinglePassVenueId;
  venueName: string;
  usesCustomVenueName: boolean;
  toPayOrdersCount: number;
  toPayCents: number;
  paidOrdersCount: number;
  paidCents: number;
  totalOrdersCount: number;
  totalCents: number;
  /** Ordini del locale con la sola quota di questo locale, dal più recente. */
  orders: VenuePayoutOrderLine[];
};

export type VenuePayoutOrderLine = {
  orderId: string;
  paidAt: string | null;
  customerName: string;
  itemTitles: string[];
  eventDate: string | null;
  status: VenuePayoutStatus;
  venueCents: number;
  orderTotalCents: number;
  /** Parte di questo locale già versata e ancora da versare. */
  paidSoFarCents: number;
  remainingCents: number;
  partialPayments: VenuePartialPayment[];
};

export type VenuePayoutSummary = {
  toPayCount: number;
  toPayCents: number;
  toPayOrders: SinglePassOrder[];
  paidCount: number;
  paidCents: number;
  paidOrders: SinglePassOrder[];
  notApplicablePaidCount: number;
  totalVenueCents: number;
  venuesToPayCount: number;
  byVenue: VenuePayoutBreakdownRow[];
};

export const VENUE_PAYOUT_LABELS: Record<VenuePayoutStatus, string> = {
  to_pay: 'Ancora da pagare al locale',
  paid: 'Già pagato al locale',
  not_applicable: 'Nessun pagamento dovuto al locale',
};

/** Incassato netto reale dall'ordine, al netto di rimborsi e di eventuali saldi bonifico non ancora versati. */
export function netCollectedOrderCents(order: SinglePassOrder): number {
  if (order.status !== 'paid') return 0;
  // Venduto su Xceed (o incassato dal locale): a Nightlife Milan non arriva nulla, non c'è quota da girare.
  if (order.externalSale?.collectedBy === 'terzi') return 0;
  const fStatus = effectiveFulfillmentStatus(order);
  if (fStatus === 'rifiutata_location' || fStatus === 'annullato') return 0;
  const hasPartialBalance = Boolean(order.bankTransfer && order.bankTransfer.balanceDueCents > 0);
  const grossReceived = hasPartialBalance
    ? Math.min(order.totalCents, Math.max(0, order.bankTransfer?.totalReceivedCents || 0))
    : order.totalCents;
  const refunded = Math.max(0, order.stripe?.refundedCents || 0);
  return Math.max(0, grossReceived - refunded);
}

function zeroResolution(note: string, hasPartialCustomerBalance = false): OrderVenuePayoutResolution {
  return {
    status: 'not_applicable',
    amountCents: 0,
    amountSource: 'zero',
    isFeeIncludedEstimate: false,
    exceedsNetCollected: false,
    hasPartialCustomerBalance,
    paidAt: null,
    note,
    paidSoFarCents: 0,
    remainingCents: 0,
    partialPayments: [],
  };
}

/** Pagamenti parziali validi, dal più vecchio. */
export function validPartialPayments(order: SinglePassOrder): VenuePartialPayment[] {
  return (order.fulfillment?.venuePartialPayments || [])
    .filter((p) => p && Number.isFinite(p.amountCents) && p.amountCents > 0)
    .toSorted((a, b) => (a.paidAt || '').localeCompare(b.paidAt || ''));
}

/** Calcola stato e importo dovuto/pagato al locale per un singolo ordine. */
export function resolveOrderVenuePayout(order: SinglePassOrder): OrderVenuePayoutResolution {
  const note = (order.fulfillment?.venuePayoutNote || '').trim();
  const hasPartialCustomerBalance = Boolean(order.bankTransfer && order.bankTransfer.balanceDueCents > 0);
  const netCollected = netCollectedOrderCents(order);
  if (netCollected <= 0) return zeroResolution(note, hasPartialCustomerBalance);

  const explicitStatus = order.fulfillment?.venuePayoutStatus;
  if (explicitStatus === 'not_applicable') return zeroResolution(note, hasPartialCustomerBalance);

  const rawCost = order.fulfillment?.supplierCostCents;
  const hasExplicitCost = typeof rawCost === 'number' && Number.isFinite(rawCost) && rawCost >= 0;

  let amountCents = 0;
  let amountSource: VenuePayoutAmountSource = 'zero';
  let isFeeIncludedEstimate = false;

  if (hasExplicitCost) {
    amountCents = Math.round(rawCost);
    if (amountCents <= 0) return zeroResolution(note, hasPartialCustomerBalance);
    amountSource = 'supplier_cost';
  } else {
    const fStatus = effectiveFulfillmentStatus(order);
    if (isReservationOnlyOrder(order) || fStatus === 'non_richiesto') {
      return zeroResolution(note, hasPartialCustomerBalance);
    }
    amountCents = Math.max(0, Math.min(order.subtotalBaseCents, netCollected));
    if (amountCents <= 0) return zeroResolution(note, hasPartialCustomerBalance);
    amountSource = 'base_share';
    isFeeIncludedEstimate = Boolean(order.feeIncludedInLineItems && order.feeCents === 0);
  }

  const rawStoredFulfillmentStatus = order.fulfillment?.status;
  const implicitlyPaidFromFulfillment =
    rawStoredFulfillmentStatus === 'acquistato_da_inviare' ||
    rawStoredFulfillmentStatus === 'inviato_cliente' ||
    rawStoredFulfillmentStatus === 'completato_storico' ||
    Boolean(order.fulfillment?.purchasedAt);

  const partialPayments = validPartialPayments(order);
  const partialSum = partialPayments.reduce((s, p) => s + p.amountCents, 0);
  const baseStatus: VenuePayoutStatus =
    explicitStatus === 'paid'
      ? 'paid'
      : explicitStatus === 'to_pay'
        ? 'to_pay'
        : implicitlyPaidFromFulfillment
          ? 'paid'
          : 'to_pay';
  // I parziali che coprono tutta la quota saldano l'ordine da soli.
  const status: VenuePayoutStatus = baseStatus === 'to_pay' && partialSum >= amountCents ? 'paid' : baseStatus;
  const paidSoFarCents = status === 'paid' ? amountCents : Math.min(partialSum, amountCents);
  const lastPartialAt = partialPayments.length ? partialPayments[partialPayments.length - 1].paidAt : null;
  return {
    status,
    amountCents,
    amountSource,
    isFeeIncludedEstimate,
    exceedsNetCollected: amountCents > netCollected,
    hasPartialCustomerBalance,
    paidAt:
      status === 'paid'
        ? order.fulfillment?.venuePaidAt ||
          lastPartialAt ||
          order.fulfillment?.purchasedAt ||
          order.fulfillment?.sentToCustomerAt ||
          order.fulfillment?.autoDispatchAt ||
          order.fulfillment?.updatedAt ||
          order.paidAt ||
          null
        : null,
    note,
    paidSoFarCents,
    remainingCents: amountCents - paidSoFarCents,
    partialPayments,
  };
}

/** Commissione / guadagno netto di agenzia sull'ordine pagato (incassato netto meno quota dovuta/saldata al locale). */
export function effectiveOrderAgencyFeeCents(order: SinglePassOrder): number {
  const net = netCollectedOrderCents(order);
  if (net <= 0) return 0;
  const vp = resolveOrderVenuePayout(order);
  return Math.max(0, net - vp.amountCents);
}

/** Ripartisce la quota locale dell'ordine sulle sue righe senza mai duplicare né perdere centesimi. */
export function allocateOrderVenuePayoutItems(order: SinglePassOrder): AllocatedVenuePayoutItem[] {
  const res = resolveOrderVenuePayout(order);
  const customVenue = (order.operational?.venueName || '').trim();
  if (order.items.length === 0) {
    if (res.amountCents <= 0) return [];
    const venue = canonicalVenueForOrderWithoutItems(order.operational);
    return [
      {
        itemIndex: 0,
        skuId: 'order-total',
        skuTitle: order.operational?.eventName || 'Ordine',
        venueId: 'club-event',
        venueName: venue.name,
        venueKey: venue.key,
        usesCustomVenueName: Boolean(customVenue),
        status: res.status,
        amountCents: res.amountCents,
      },
    ];
  }

  const weights = order.items.map((it) => Math.max(0, it.lineBaseCents));
  const totalBaseWeight = weights.reduce((s, w) => s + w, 0);
  const effectiveWeights =
    totalBaseWeight > 0 ? weights : order.items.map((it) => Math.max(1, it.lineTotalCents || it.quantity || 1));
  const weightSum = effectiveWeights.reduce((s, w) => s + w, 0);

  const rawShares =
    res.amountCents <= 0 || weightSum <= 0
      ? effectiveWeights.map(() => 0)
      : effectiveWeights.map((w) => Math.round((res.amountCents * w) / weightSum));
  if (res.amountCents > 0 && rawShares.length > 0) {
    const diff = res.amountCents - rawShares.reduce((s, v) => s + v, 0);
    rawShares[rawShares.length - 1] += diff;
  }

  const venues = canonicalVenuesForItems(order.items, order.operational);
  return order.items.map((it, idx) => {
    const usesCustom = Boolean(customVenue) || it.venueId === 'club-event';
    return {
      itemIndex: idx,
      skuId: it.skuId,
      skuTitle: it.title,
      venueId: it.venueId,
      venueName: venues[idx].name,
      venueKey: venues[idx].key,
      usesCustomVenueName: usesCustom,
      status: res.status,
      amountCents: rawShares[idx] || 0,
    };
  });
}

/** Riepilogo globale e per singolo locale degli ordini già pagati ai locali vs ancora da pagare. */
export function summarizeVenuePayouts(orders: SinglePassOrder[]): VenuePayoutSummary {
  const toPayOrders: SinglePassOrder[] = [];
  const paidOrders: SinglePassOrder[] = [];
  let toPayCents = 0;
  let paidCents = 0;
  let notApplicablePaidCount = 0;
  const byVenueMap = new Map<string, VenuePayoutBreakdownRow>();

  for (const order of orders) {
    const res = resolveOrderVenuePayout(order);
    if (res.status === 'not_applicable') {
      if (order.status === 'paid') notApplicablePaidCount += 1;
      continue;
    }
    if (res.status === 'to_pay') toPayOrders.push(order);
    else paidOrders.push(order);
    toPayCents += res.remainingCents;
    paidCents += res.paidSoFarCents;

    const allocated = allocateOrderVenuePayoutItems(order);
    const seenKeysInOrder = new Set<string>();
    for (const piece of allocated) {
      if (piece.amountCents <= 0) continue;
      const row = byVenueMap.get(piece.venueKey) || {
        venueKey: piece.venueKey,
        venueId: piece.venueId,
        venueName: piece.venueName,
        usesCustomVenueName: piece.usesCustomVenueName,
        toPayOrdersCount: 0,
        toPayCents: 0,
        paidOrdersCount: 0,
        paidCents: 0,
        totalOrdersCount: 0,
        totalCents: 0,
        orders: [],
      };
      const firstTimeForOrder = !seenKeysInOrder.has(piece.venueKey);
      if (firstTimeForOrder) {
        seenKeysInOrder.add(piece.venueKey);
        row.totalOrdersCount += 1;
        if (res.status === 'to_pay') row.toPayOrdersCount += 1;
        else row.paidOrdersCount += 1;
      }
      const pieceRemaining = res.amountCents > 0 ? Math.round((res.remainingCents * piece.amountCents) / res.amountCents) : 0;
      const piecePaid = piece.amountCents - pieceRemaining;
      const line = row.orders.find((l) => l.orderId === order.id);
      if (line) {
        line.venueCents += piece.amountCents;
        line.remainingCents += pieceRemaining;
        line.paidSoFarCents += piecePaid;
        if (!line.itemTitles.includes(piece.skuTitle)) line.itemTitles.push(piece.skuTitle);
      } else {
        row.orders.push({
          orderId: order.id,
          paidAt: order.paidAt || order.createdAt || null,
          customerName: order.customer?.fullName || '',
          itemTitles: [piece.skuTitle],
          eventDate: order.items[piece.itemIndex]?.eventDate || order.operational?.eventDate || null,
          status: res.status,
          venueCents: piece.amountCents,
          orderTotalCents: order.totalCents,
          paidSoFarCents: piecePaid,
          remainingCents: pieceRemaining,
          partialPayments: res.partialPayments,
        });
      }
      row.toPayCents += pieceRemaining;
      row.paidCents += piecePaid;
      row.totalCents += piece.amountCents;
      byVenueMap.set(piece.venueKey, row);
    }
  }

  for (const row of byVenueMap.values()) {
    row.orders.sort((a, b) => (b.paidAt || '').localeCompare(a.paidAt || ''));
  }
  const byVenue = Array.from(byVenueMap.values()).sort(
    (a, b) =>
      b.toPayCents - a.toPayCents ||
      b.paidCents - a.paidCents ||
      a.venueName.localeCompare(b.venueName, 'it', { sensitivity: 'base' }),
  );

  return {
    toPayCount: toPayOrders.length,
    toPayCents,
    toPayOrders,
    paidCount: paidOrders.length,
    paidCents,
    paidOrders,
    notApplicablePaidCount,
    totalVenueCents: toPayCents + paidCents,
    venuesToPayCount: byVenue.filter((v) => v.toPayCents > 0).length,
    byVenue,
  };
}
