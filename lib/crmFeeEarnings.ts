// Contabilità completa del guadagno delle fee Nightlife Milan (lordo, fee Stripe e netto) e tracciamento
// dei trasferimenti Stripe sui conti bancari (data, conto, valuta e stato/tempistica del trasferimento).
// Modulo 100% puro e deterministico senza I/O.
import { effectiveFulfillmentStatus, isReservationOnlyOrder } from '@/lib/crmFulfillment';
import { netCollectedOrderCents, resolveOrderVenuePayout } from '@/lib/crmVenuePayout';
import { summarizeStripePayoutCosts, type StripePayoutCostsSummary } from '@/lib/crmStripePayoutCosts';
import {
  CURRENCY_META,
  WHOLE_UNIT_X100_CURRENCIES,
  ZERO_DECIMAL_CURRENCIES,
  type SupportedCurrency,
} from '@/lib/single-pass/currency';
import type {
  OrderStripePayout,
  SinglePassOrder,
  StripePayoutsSnapshot,
  VenuePayoutStatus,
} from '@/lib/single-pass/types';

export const NIGHTLIFE_STRIPE_ACCOUNT_ID = 'acct_1O2zVeAbG6ToifSY';

export const DEFAULT_STRIPE_DESTINATIONS_BY_CURRENCY: Record<string, string> = {
  eur: 'Revolut ••1943 (Conto EUR)',
  usd: 'Mercury ••2320 (Conto USD)',
};

export type FeeOrderKind = 'solo_prenotazione' | 'ordine_completo' | 'rimborsato';

export type StripeFeeSource =
  | 'stripe_exact'
  | 'stripe_fx_converted'
  | 'bank_transfer_exempt'
  /** Incassato da Xceed o dal locale: nessuna commissione Stripe a nostro carico. */
  | 'external_channel'
  | 'pending_sync'
  | 'missing';

export type StripeTransferLifecycle =
  | 'transferred'
  | 'in_transit'
  | 'payout_scheduled'
  | 'available_awaiting_payout'
  | 'pending_maturity'
  | 'payout_failed'
  | 'direct_bank_transfer'
  | 'awaiting_sync';

export type OrderTransferResolution = {
  lifecycle: StripeTransferLifecycle;
  /** Data ISO in cui il trasferimento è avvenuto o è programmato (arrivalDate o availableOn). */
  transferDateIso: string | null;
  /** Data GG/MM/AAAA formattata nel fuso Europe/Rome. */
  transferDateRome: string | null;
  /** Data ISO in cui il movimento o il bonifico è stato creato su Stripe. */
  transferCreatedAtIso: string | null;
  /** Conto o carta di accredito (es. Revolut ••1943, Mercury ••2320, MasterCard ••0218). */
  destinationAccountLabel: string;
  /** Valuta ISO del trasferimento sul conto (es. EUR, USD). */
  transferCurrency: string | null;
  /** Spiegazione chiara di stato e quando viene effettuato il trasferimento. */
  whenTransferredLabel: string;
  /** ID del payout Stripe (po_...) quando confermato. */
  payoutId: string | null;
  /** Metodo del trasferimento ('standard' | 'instant' | null). */
  payoutMethod: string | null;
  /** true se il dato proviene da un oggetto Payout po_... confermato su Stripe. */
  isConfirmedPayout: boolean;
};

export type OrderFeeEarningsRow = {
  order: SinglePassOrder;
  orderId: string;
  paidAt: string | null;
  orderKind: FeeOrderKind;
  isReservationOnly: boolean;
  /** Ordine esterno a riga unica senza scorporo fee ancora inserito dall'operatore. */
  isFeeIncludedUnallocated: boolean;
  /** Importo originario dell'ordine in centesimi EUR. */
  customerBilledEurCents: number;
  /** Importo eventualmente rimborsato al cliente in centesimi EUR. */
  customerRefundedEurCents: number;
  /** Totale effettivo pagato dal cliente al netto di rimborsi/saldi aperti in centesimi EUR. */
  customerPaidNetEurCents: number;
  /** Valuta in cui ha pagato il cliente al checkout (es. EUR, USD, GBP). */
  presentmentCurrency: string;
  /** Importo nella valuta pagata dal cliente (unità minime). */
  presentmentTotalMinor: number;
  /** Quota di spettanza del locale in centesimi EUR (0 per sole prenotazioni e rimborsati). */
  venueShareEurCents: number;
  venuePayoutStatus: VenuePayoutStatus;
  /** Guadagno lordo delle fee Nightlife Milan prima delle commissioni Stripe (centesimi EUR). */
  grossAgencyFeeEurCents: number;
  /** Commissioni effettive trattenute da Stripe convertite al centesimo EUR. */
  stripeFeeEurCents: number;
  stripeFeeSource: StripeFeeSource;
  /** Guadagno netto delle fee Nightlife Milan tolte le commissioni Stripe (gross - stripeFee, può essere < 0 sui rimborsi). */
  netAgencyFeeEurCents: number;
  /** Valuta di regolamento del saldo Stripe (es. EUR, USD). */
  settlementCurrency: string | null;
  settlementGrossMinor: number | null;
  settlementFeeMinor: number | null;
  settlementNetMinor: number | null;
  settlementExchangeRate: number | null;
  transfer: OrderTransferResolution;
};

export type CurrencySettlementBreakdown = {
  currency: string;
  destinationAccountLabel: string;
  ordersCount: number;
  settlementGrossMinor: number;
  settlementFeeMinor: number;
  settlementNetMinor: number;
  transferredOrMaturedNetMinor: number;
  pendingMaturityNetMinor: number;
};

export type FeePayoutBatchRow = {
  batchKey: string;
  payoutId: string | null;
  isConfirmedPayout: boolean;
  lifecycle: StripeTransferLifecycle;
  transferDateIso: string | null;
  transferDateRome: string | null;
  whenTransferredLabel: string;
  destinationAccountLabel: string;
  currency: string;
  /** Importo totale del bonifico Stripe (se po_... noto) o somma dei netti Stripe degli ordini del lotto. */
  transferNetMinor: number;
  ordersCount: number;
  orderIds: string[];
  grossAgencyFeeEurCents: number;
  stripeFeeEurCents: number;
  netAgencyFeeEurCents: number;
};

export type FeeEarningsSummary = {
  rows: OrderFeeEarningsRow[];
  ordersCount: number;
  reservationsOnlyCount: number;
  fullOrdersCount: number;
  refundedWithFeeCount: number;
  unallocatedFeeIncludedCount: number;
  syncedStripeOrdersCount: number;
  pendingSyncOrdersCount: number;
  totalCustomerBilledEurCents: number;
  totalCustomerRefundedEurCents: number;
  totalCustomerPaidEurCents: number;
  totalVenueShareEurCents: number;
  totalGrossAgencyFeeEurCents: number;
  totalStripeFeeEurCents: number;
  totalNetAgencyFeeEurCents: number;
  transferredOrdersCount: number;
  pendingTransferOrdersCount: number;
  payoutReadPermitted: boolean | null;
  scheduleDescription: string | null;
  byCurrencySettlement: CurrencySettlementBreakdown[];
  payoutBatches: FeePayoutBatchRow[];
  /** Trattenute Stripe sui bonifici oltre alle commissioni per ordine (bonifico istantaneo, cambio, rettifiche). */
  stripePayoutCosts: StripePayoutCostsSummary;
  stripePayoutCostsEurCents: number;
  /** Fee nette davvero arrivate sul conto: fee lorde − commissioni Stripe − trattenute sui bonifici. */
  totalNetAfterPayoutCostsEurCents: number;
};

export type FeeEarningsSubFilter =
  | 'all'
  | 'fee_reservations'
  | 'fee_orders'
  | 'payout_paid'
  | 'payout_pending';

/** Formatta una data ISO come GG/MM/AAAA nel fuso Europe/Rome. */
export function formatRomeDateFromIso(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return null;
  try {
    return new Intl.DateTimeFormat('it-IT', {
      timeZone: 'Europe/Rome',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(new Date(ms));
  } catch {
    return iso.slice(0, 10);
  }
}

function romeDayKey(date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Rome',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

/** Formatta qualsiasi codice valuta ISO 4217 da unità minime senza convertire valute ignote in EUR. */
export function formatSettlementMinorCurrency(
  minorAmount: number,
  currency: string,
  locale = 'it',
): string {
  const upper = (currency || 'EUR').trim().toUpperCase() || 'EUR';
  const isZeroDec = ZERO_DECIMAL_CURRENCIES.has(upper);
  const isWholeX100 = WHOLE_UNIT_X100_CURRENCIES.has(upper);
  const display = isZeroDec ? Math.round(minorAmount) : minorAmount / 100;
  const noDecimals = isZeroDec || isWholeX100;
  const intlLoc = locale === 'it' ? 'it-IT' : 'en-US';
  try {
    return new Intl.NumberFormat(intlLoc, {
      style: 'currency',
      currency: upper,
      minimumFractionDigits: noDecimals ? 0 : 2,
      maximumFractionDigits: noDecimals ? 0 : 2,
    }).format(display);
  } catch {
    const sym = CURRENCY_META[upper as SupportedCurrency]?.symbol || upper;
    return `${sym} ${noDecimals ? Math.round(display) : display.toFixed(2)}`;
  }
}

/** Seleziona tutti gli ordini pagati e i rimborsati che hanno generato un incasso o una commissione Stripe. */
export function isFeeLedgerEligibleOrder(order: SinglePassOrder): boolean {
  if (order.status === 'paid') return true;
  if (order.status === 'cancelled' && Boolean(order.paidAt)) {
    const hasStripeFee =
      (order.stripe?.settlement?.feeMinor ?? 0) +
        (order.stripe?.settlement?.refundFeeAdjustmentMinor ?? 0) >
      0;
    const hasRefundRecord = (order.stripe?.refundedCents ?? 0) > 0;
    return hasStripeFee || hasRefundRecord;
  }
  return false;
}

export function isDirectBankTransferWithoutStripe(order: SinglePassOrder): boolean {
  return Boolean(
    order.bankTransfer &&
      !order.stripe?.settlement &&
      !order.stripe?.chargeId &&
      !order.stripe?.paymentIntentId &&
      !order.stripePaymentIntentId,
  );
}

/** Converte al centesimo EUR la commissione effettivamente trattenuta da Stripe sull'ordine. */
export function computeStripeFeeEurCents(order: SinglePassOrder): {
  stripeFeeEurCents: number;
  feeSource: StripeFeeSource;
  effectiveSettlementFeeMinor: number | null;
} {
  if (order.externalSale?.collectedBy === 'terzi') {
    return { stripeFeeEurCents: 0, feeSource: 'external_channel', effectiveSettlementFeeMinor: 0 };
  }
  if (isDirectBankTransferWithoutStripe(order)) {
    return {
      stripeFeeEurCents: 0,
      feeSource: 'bank_transfer_exempt',
      effectiveSettlementFeeMinor: 0,
    };
  }

  const s = order.stripe?.settlement;
  if (!s || !s.balanceTransactionId) {
    return {
      stripeFeeEurCents: 0,
      feeSource: 'pending_sync',
      effectiveSettlementFeeMinor: null,
    };
  }

  const effectiveFeeMinor = Math.max(0, Math.round((s.feeMinor || 0) + (s.refundFeeAdjustmentMinor || 0)));
  const curLower = (s.currency || '').trim().toLowerCase();

  if (curLower === 'eur') {
    return {
      stripeFeeEurCents: effectiveFeeMinor,
      feeSource: 'stripe_exact',
      effectiveSettlementFeeMinor: effectiveFeeMinor,
    };
  }

  const bankDirectCents = order.bankTransfer
    ? Math.min(order.totalCents, Math.max(0, order.bankTransfer.totalReceivedCents || 0))
    : 0;
  const stripeChargedGrossEurCents =
    bankDirectCents > 0 && bankDirectCents < order.totalCents
      ? Math.max(0, order.totalCents - bankDirectCents)
      : Math.max(0, order.totalCents);

  if (s.grossMinor > 0 && stripeChargedGrossEurCents > 0) {
    return {
      stripeFeeEurCents: Math.round((effectiveFeeMinor * stripeChargedGrossEurCents) / s.grossMinor),
      feeSource: 'stripe_fx_converted',
      effectiveSettlementFeeMinor: effectiveFeeMinor,
    };
  }

  if (
    typeof s.exchangeRate === 'number' &&
    Number.isFinite(s.exchangeRate) &&
    s.exchangeRate > 0 &&
    (order.presentmentCurrency || 'eur').trim().toLowerCase() === 'eur'
  ) {
    return {
      stripeFeeEurCents: Math.round(effectiveFeeMinor / s.exchangeRate),
      feeSource: 'stripe_fx_converted',
      effectiveSettlementFeeMinor: effectiveFeeMinor,
    };
  }

  return {
    stripeFeeEurCents: 0,
    feeSource: 'missing',
    effectiveSettlementFeeMinor: effectiveFeeMinor,
  };
}

function resolveDefaultDestinationForCurrency(
  currencyLower: string,
  snapshot?: StripePayoutsSnapshot | null,
): string {
  const fromSnap = snapshot?.defaultDestinationsByCurrency?.[currencyLower];
  if (fromSnap) return fromSnap;
  if (!snapshot?.accountId || snapshot.accountId === NIGHTLIFE_STRIPE_ACCOUNT_ID) {
    const known = DEFAULT_STRIPE_DESTINATIONS_BY_CURRENCY[currencyLower];
    if (known) return known;
  }
  return `Conto bancario Stripe (${currencyLower.toUpperCase() || 'N/D'})`;
}

export function formatPayoutDestinationLabel(payout: Pick<
  OrderStripePayout,
  'destinationLabel' | 'destinationBankName' | 'destinationLast4' | 'destinationType' | 'currency'
>): string {
  if (payout.destinationLabel && payout.destinationLabel.trim()) {
    return payout.destinationLabel.trim();
  }
  const bank = (payout.destinationBankName || '').trim();
  const last4 = (payout.destinationLast4 || '').trim();
  const curUpper = (payout.currency || '').trim().toUpperCase();
  if (bank && last4) {
    return `${bank} ••${last4}${curUpper ? ` (Conto ${curUpper})` : ''}`;
  }
  if (last4) {
    const kind = payout.destinationType === 'card' ? 'Carta' : 'Conto';
    return `${kind} ••${last4}${curUpper ? ` (${curUpper})` : ''}`;
  }
  if (bank) {
    return `${bank}${curUpper ? ` (${curUpper})` : ''}`;
  }
  return resolveDefaultDestinationForCurrency((payout.currency || '').toLowerCase(), null);
}

function resolveOrderTransfer(
  order: SinglePassOrder,
  snapshot?: StripePayoutsSnapshot | null,
  now: Date = new Date(),
): OrderTransferResolution {
  if (order.externalSale?.collectedBy === 'terzi') {
    const iso = order.paidAt || order.createdAt;
    return {
      lifecycle: 'direct_bank_transfer',
      transferDateIso: iso,
      transferDateRome: formatRomeDateFromIso(iso),
      transferCreatedAtIso: iso,
      destinationAccountLabel: order.externalSale.channel === 'locale'
        ? 'Incassato dal locale in serata, nessun trasferimento a Nightlife Milan'
        : 'Incassato da Xceed, nessun trasferimento a Nightlife Milan',
      transferCurrency: 'EUR',
      whenTransferredLabel: order.externalSale.channel === 'locale'
        ? 'Pagato al locale: a noi spetta solo la commissione PR'
        : 'Incassato da Xceed: a noi spetta solo la commissione PR',
      payoutId: null,
      payoutMethod: 'bank_transfer',
      isConfirmedPayout: false,
    };
  }
  if (isDirectBankTransferWithoutStripe(order)) {
    const recvIso = order.bankTransfer?.receivedAt || order.paidAt || order.createdAt;
    const dateRome = formatRomeDateFromIso(recvIso);
    return {
      lifecycle: 'direct_bank_transfer',
      transferDateIso: recvIso,
      transferDateRome: dateRome,
      transferCreatedAtIso: recvIso,
      destinationAccountLabel: 'Bonifico diretto sul conto aziendale',
      transferCurrency: 'EUR',
      whenTransferredLabel: dateRome
        ? `Incassato via bonifico diretto il ${dateRome}`
        : 'Incassato via bonifico diretto',
      payoutId: null,
      payoutMethod: 'bank_transfer',
      isConfirmedPayout: false,
    };
  }

  const p = order.stripe?.payout;
  const s = order.stripe?.settlement;

  if (p && p.payoutId) {
    const arrivalIso = p.arrivalDate || p.createdAt || null;
    const dateRome = formatRomeDateFromIso(arrivalIso);
    const curUpper = (p.currency || s?.currency || 'EUR').trim().toUpperCase();
    const destLabel = formatPayoutDestinationLabel(p);
    const methodNote = p.method === 'instant' ? 'trasferimento istantaneo' : 'bonifico automatico Stripe';

    if (p.status === 'paid') {
      return {
        lifecycle: 'transferred',
        transferDateIso: arrivalIso,
        transferDateRome: dateRome,
        transferCreatedAtIso: p.createdAt || s?.createdAt || null,
        destinationAccountLabel: destLabel,
        transferCurrency: curUpper,
        whenTransferredLabel: dateRome
          ? `Accreditato il ${dateRome} (${methodNote})`
          : `Accreditato sul conto (${methodNote})`,
        payoutId: p.payoutId,
        payoutMethod: p.method || 'standard',
        isConfirmedPayout: true,
      };
    }

    if (p.status === 'in_transit') {
      return {
        lifecycle: 'in_transit',
        transferDateIso: arrivalIso,
        transferDateRome: dateRome,
        transferCreatedAtIso: p.createdAt || s?.createdAt || null,
        destinationAccountLabel: destLabel,
        transferCurrency: curUpper,
        whenTransferredLabel: dateRome
          ? `In transito verso la banca · arrivo previsto il ${dateRome}`
          : 'In transito verso la banca',
        payoutId: p.payoutId,
        payoutMethod: p.method || 'standard',
        isConfirmedPayout: true,
      };
    }

    if (p.status === 'pending') {
      return {
        lifecycle: 'payout_scheduled',
        transferDateIso: arrivalIso,
        transferDateRome: dateRome,
        transferCreatedAtIso: p.createdAt || s?.createdAt || null,
        destinationAccountLabel: destLabel,
        transferCurrency: curUpper,
        whenTransferredLabel: dateRome
          ? `Bonifico disposto · accredito previsto il ${dateRome}`
          : 'Bonifico disposto da Stripe',
        payoutId: p.payoutId,
        payoutMethod: p.method || 'standard',
        isConfirmedPayout: true,
      };
    }

    return {
      lifecycle: 'payout_failed',
      transferDateIso: arrivalIso,
      transferDateRome: dateRome,
      transferCreatedAtIso: p.createdAt || s?.createdAt || null,
      destinationAccountLabel: destLabel,
      transferCurrency: curUpper,
      whenTransferredLabel: dateRome
        ? `Trasferimento non riuscito o annullato (${dateRome})`
        : 'Trasferimento non riuscito o annullato',
      payoutId: p.payoutId,
      payoutMethod: p.method || null,
      isConfirmedPayout: true,
    };
  }

  if (s && s.balanceTransactionId) {
    const curLower = (s.currency || 'eur').trim().toLowerCase();
    const curUpper = curLower.toUpperCase();
    const destLabel = resolveDefaultDestinationForCurrency(curLower, snapshot);
    const availIso = s.availableOn || s.createdAt || order.paidAt || null;
    const dateRome = formatRomeDateFromIso(availIso);
    const todayKey = romeDayKey(now);
    const availDayKey = availIso && Number.isFinite(Date.parse(availIso)) ? romeDayKey(new Date(Date.parse(availIso))) : '';
    const isAvailableNow = s.balanceStatus === 'available' || (Boolean(availDayKey) && availDayKey <= todayKey);

    if (isAvailableNow) {
      const restrictedPayouts = snapshot?.payoutReadPermitted === false;
      const whenText = restrictedPayouts
        ? dateRome
          ? `Saldo maturato il ${dateRome} · bonifico automatico Stripe attivo`
          : 'Saldo maturato · bonifico automatico Stripe attivo'
        : dateRome
          ? `Saldo disponibile dal ${dateRome} · entra nel prossimo bonifico automatico`
          : 'Saldo disponibile · entra nel prossimo bonifico automatico';

      return {
        lifecycle: 'available_awaiting_payout',
        transferDateIso: availIso,
        transferDateRome: dateRome,
        transferCreatedAtIso: s.createdAt || null,
        destinationAccountLabel: destLabel,
        transferCurrency: curUpper,
        whenTransferredLabel: whenText,
        payoutId: null,
        payoutMethod: 'standard',
        isConfirmedPayout: false,
      };
    }

    return {
      lifecycle: 'pending_maturity',
      transferDateIso: availIso,
      transferDateRome: dateRome,
      transferCreatedAtIso: s.createdAt || null,
      destinationAccountLabel: destLabel,
      transferCurrency: curUpper,
      whenTransferredLabel: dateRome
        ? `In maturazione su Stripe · trasferimento automatico dal ${dateRome}`
        : 'In maturazione su Stripe per il prossimo bonifico automatico',
      payoutId: null,
      payoutMethod: 'standard',
      isConfirmedPayout: false,
    };
  }

  return {
    lifecycle: 'awaiting_sync',
    transferDateIso: null,
    transferDateRome: null,
    transferCreatedAtIso: null,
    destinationAccountLabel: 'Da sincronizzare con Stripe',
    transferCurrency: null,
    whenTransferredLabel: 'Da sincronizzare con Stripe (clicca Sincronizza Pagamenti)',
    payoutId: null,
    payoutMethod: null,
    isConfirmedPayout: false,
  };
}

/** Calcola il quadro economico completo (pagato cliente, quota locale, fee lorda, fee Stripe, fee netta e trasferimento) di un singolo ordine. */
export function resolveOrderFeeEarnings(
  order: SinglePassOrder,
  snapshot?: StripePayoutsSnapshot | null,
  now: Date = new Date(),
): OrderFeeEarningsRow {
  const fStatus = effectiveFulfillmentStatus(order, now);
  const netCollected = netCollectedOrderCents(order);
  const vp = resolveOrderVenuePayout(order);
  const resOnly = isReservationOnlyOrder(order);
  const refundedCents = Math.max(0, order.stripe?.refundedCents || 0);

  const isRefundedOrVoided =
    order.status !== 'paid' ||
    fStatus === 'rifiutata_location' ||
    fStatus === 'annullato' ||
    (netCollected === 0 && refundedCents > 0);

  const orderKind: FeeOrderKind = isRefundedOrVoided
    ? 'rimborsato'
    : resOnly || vp.status === 'not_applicable'
      ? 'solo_prenotazione'
      : 'ordine_completo';

  const grossAgencyFeeEurCents = netCollected - vp.amountCents;
  const { stripeFeeEurCents, feeSource, effectiveSettlementFeeMinor } = computeStripeFeeEurCents(order);
  const netAgencyFeeEurCents = grossAgencyFeeEurCents - stripeFeeEurCents;

  const s = order.stripe?.settlement;
  const settlementCurrency = s?.currency
    ? s.currency.trim().toUpperCase()
    : isDirectBankTransferWithoutStripe(order)
      ? 'EUR'
      : null;

  const settlementNetMinor =
    s && typeof s.netMinor === 'number'
      ? s.netMinor - (s.refundFeeAdjustmentMinor || 0) - (isRefundedOrVoided && s.currency.toLowerCase() === 'eur' ? refundedCents : 0)
      : null;

  const transfer = resolveOrderTransfer(order, snapshot, now);

  return {
    order,
    orderId: order.id,
    paidAt: order.paidAt,
    orderKind,
    isReservationOnly: orderKind === 'solo_prenotazione',
    isFeeIncludedUnallocated: vp.isFeeIncludedEstimate,
    customerBilledEurCents: order.totalCents,
    customerRefundedEurCents: refundedCents,
    customerPaidNetEurCents: netCollected,
    presentmentCurrency: (order.presentmentCurrency || 'EUR').trim().toUpperCase(),
    presentmentTotalMinor: order.presentmentTotalMinor ?? order.totalCents,
    venueShareEurCents: vp.amountCents,
    venuePayoutStatus: vp.status,
    grossAgencyFeeEurCents,
    stripeFeeEurCents,
    stripeFeeSource: feeSource,
    netAgencyFeeEurCents,
    settlementCurrency,
    settlementGrossMinor: s ? s.grossMinor : null,
    settlementFeeMinor: effectiveSettlementFeeMinor,
    settlementNetMinor: s ? s.netMinor : settlementNetMinor,
    settlementExchangeRate: s?.exchangeRate ?? null,
    transfer,
  };
}

export function isTransferredOrMaturedLifecycle(lifecycle: StripeTransferLifecycle): boolean {
  return (
    lifecycle === 'transferred' ||
    lifecycle === 'direct_bank_transfer' ||
    lifecycle === 'available_awaiting_payout'
  );
}

export function matchesFeeEarningsSubFilter(row: OrderFeeEarningsRow, sub: string): boolean {
  if (!sub || sub === 'all') return true;
  if (sub === 'fee_reservations') return row.orderKind === 'solo_prenotazione';
  if (sub === 'fee_orders') return row.orderKind === 'ordine_completo';
  if (sub === 'payout_paid') return isTransferredOrMaturedLifecycle(row.transfer.lifecycle);
  if (sub === 'payout_pending') return !isTransferredOrMaturedLifecycle(row.transfer.lifecycle);
  return true;
}

function describeScheduleItalian(
  interval: string | null | undefined,
  delayDays: number | null | undefined,
): string | null {
  if (!interval) return null;
  const map: Record<string, string> = {
    daily: 'giornaliera automatica',
    weekly: 'settimanale automatica',
    monthly: 'mensile automatica',
    manual: 'manuale',
  };
  const base = map[interval.toLowerCase()] || interval;
  if (typeof delayDays === 'number' && delayDays > 0 && interval.toLowerCase() !== 'manual') {
    return `Cadenza bonifici Stripe: ${base} (maturazione ${delayDays} ${delayDays === 1 ? 'giorno lavorativo' : 'giorni lavorativi'})`;
  }
  return `Cadenza bonifici Stripe: ${base}`;
}

/** Aggrega guadagni fee lordi, fee Stripe, guadagni fee netti e lotti di trasferimento per tutti gli ordini eleggibili. */
export function summarizeFeeEarnings(
  orders: SinglePassOrder[],
  snapshot?: StripePayoutsSnapshot | null,
  now: Date = new Date(),
): FeeEarningsSummary {
  const eligible = orders
    .filter(isFeeLedgerEligibleOrder)
    .toSorted((a, b) => (b.paidAt || b.createdAt).localeCompare(a.paidAt || a.createdAt));

  const rows = eligible.map((o) => resolveOrderFeeEarnings(o, snapshot, now));

  let reservationsOnlyCount = 0;
  let fullOrdersCount = 0;
  let refundedWithFeeCount = 0;
  let unallocatedFeeIncludedCount = 0;
  let syncedStripeOrdersCount = 0;
  let pendingSyncOrdersCount = 0;
  let totalCustomerBilledEurCents = 0;
  let totalCustomerRefundedEurCents = 0;
  let totalCustomerPaidEurCents = 0;
  let totalVenueShareEurCents = 0;
  let totalGrossAgencyFeeEurCents = 0;
  let totalStripeFeeEurCents = 0;
  let totalNetAgencyFeeEurCents = 0;
  let transferredOrdersCount = 0;
  let pendingTransferOrdersCount = 0;

  const byCurrencyMap = new Map<string, CurrencySettlementBreakdown>();
  const batchMap = new Map<string, FeePayoutBatchRow>();

  for (const r of rows) {
    if (r.orderKind === 'solo_prenotazione') reservationsOnlyCount += 1;
    else if (r.orderKind === 'ordine_completo') fullOrdersCount += 1;
    else refundedWithFeeCount += 1;

    if (r.isFeeIncludedUnallocated) unallocatedFeeIncludedCount += 1;

    if (r.stripeFeeSource === 'pending_sync') pendingSyncOrdersCount += 1;
    else syncedStripeOrdersCount += 1;

    totalCustomerBilledEurCents += r.customerBilledEurCents;
    totalCustomerRefundedEurCents += r.customerRefundedEurCents;
    totalCustomerPaidEurCents += r.customerPaidNetEurCents;
    totalVenueShareEurCents += r.venueShareEurCents;
    totalGrossAgencyFeeEurCents += r.grossAgencyFeeEurCents;
    totalStripeFeeEurCents += r.stripeFeeEurCents;
    totalNetAgencyFeeEurCents += r.netAgencyFeeEurCents;

    if (isTransferredOrMaturedLifecycle(r.transfer.lifecycle)) {
      transferredOrdersCount += 1;
    } else {
      pendingTransferOrdersCount += 1;
    }

    if (r.settlementCurrency && r.settlementGrossMinor !== null && r.settlementNetMinor !== null) {
      const curKey = r.settlementCurrency;
      const prev = byCurrencyMap.get(curKey) || {
        currency: curKey,
        destinationAccountLabel: r.transfer.destinationAccountLabel,
        ordersCount: 0,
        settlementGrossMinor: 0,
        settlementFeeMinor: 0,
        settlementNetMinor: 0,
        transferredOrMaturedNetMinor: 0,
        pendingMaturityNetMinor: 0,
      };
      prev.ordersCount += 1;
      prev.settlementGrossMinor += r.settlementGrossMinor;
      prev.settlementFeeMinor += r.settlementFeeMinor || 0;
      prev.settlementNetMinor += r.settlementNetMinor;
      if (isTransferredOrMaturedLifecycle(r.transfer.lifecycle)) {
        prev.transferredOrMaturedNetMinor += r.settlementNetMinor;
      } else {
        prev.pendingMaturityNetMinor += r.settlementNetMinor;
      }
      byCurrencyMap.set(curKey, prev);
    }

    if (r.transfer.lifecycle !== 'awaiting_sync' && r.transfer.transferCurrency) {
      const batchKey = r.transfer.payoutId
        ? `payout:${r.transfer.payoutId}`
        : `sched:${r.transfer.transferDateRome || 'nd'}:${r.transfer.transferCurrency}:${r.transfer.destinationAccountLabel}:${r.transfer.lifecycle}`;
      const existingBatch = batchMap.get(batchKey);
      const orderStripePayoutAmount = r.order.stripe?.payout?.payoutAmountMinor ?? null;
      const orderSettlementNet =
        r.settlementNetMinor ??
        (r.transfer.lifecycle === 'direct_bank_transfer' ? r.customerPaidNetEurCents : 0);

      if (!existingBatch) {
        batchMap.set(batchKey, {
          batchKey,
          payoutId: r.transfer.payoutId,
          isConfirmedPayout: r.transfer.isConfirmedPayout,
          lifecycle: r.transfer.lifecycle,
          transferDateIso: r.transfer.transferDateIso,
          transferDateRome: r.transfer.transferDateRome,
          whenTransferredLabel: r.transfer.whenTransferredLabel,
          destinationAccountLabel: r.transfer.destinationAccountLabel,
          currency: r.transfer.transferCurrency,
          transferNetMinor:
            r.transfer.isConfirmedPayout && orderStripePayoutAmount !== null
              ? orderStripePayoutAmount
              : orderSettlementNet,
          ordersCount: 1,
          orderIds: [r.orderId],
          grossAgencyFeeEurCents: r.grossAgencyFeeEurCents,
          stripeFeeEurCents: r.stripeFeeEurCents,
          netAgencyFeeEurCents: r.netAgencyFeeEurCents,
        });
      } else {
        existingBatch.ordersCount += 1;
        existingBatch.orderIds.push(r.orderId);
        existingBatch.grossAgencyFeeEurCents += r.grossAgencyFeeEurCents;
        existingBatch.stripeFeeEurCents += r.stripeFeeEurCents;
        existingBatch.netAgencyFeeEurCents += r.netAgencyFeeEurCents;
        if (!existingBatch.isConfirmedPayout || orderStripePayoutAmount === null) {
          existingBatch.transferNetMinor += orderSettlementNet;
        }
      }
    }
  }

  // Include anche eventuali payout confermati nello snapshot che non hanno ordini CRM mappati o li completa
  if (snapshot?.payouts?.length) {
    for (const po of snapshot.payouts) {
      const batchKey = `payout:${po.payoutId}`;
      if (!batchMap.has(batchKey)) {
        const dateRome = formatRomeDateFromIso(po.arrivalDate);
        const destLabel = formatPayoutDestinationLabel(po);
        const methodNote = po.method === 'instant' ? 'trasferimento istantaneo' : 'bonifico automatico Stripe';
        const lifecycle: StripeTransferLifecycle =
          po.status === 'paid'
            ? 'transferred'
            : po.status === 'in_transit'
              ? 'in_transit'
              : po.status === 'pending'
                ? 'payout_scheduled'
                : 'payout_failed';
        const whenLabel =
          lifecycle === 'transferred'
            ? dateRome
              ? `Accreditato il ${dateRome} (${methodNote})`
              : `Accreditato sul conto (${methodNote})`
            : lifecycle === 'in_transit'
              ? dateRome
                ? `In transito verso la banca · arrivo previsto il ${dateRome}`
                : 'In transito verso la banca'
              : lifecycle === 'payout_scheduled'
                ? dateRome
                  ? `Bonifico disposto · accredito previsto il ${dateRome}`
                  : 'Bonifico disposto da Stripe'
                : 'Trasferimento non riuscito o annullato';
        batchMap.set(batchKey, {
          batchKey,
          payoutId: po.payoutId,
          isConfirmedPayout: true,
          lifecycle,
          transferDateIso: po.arrivalDate,
          transferDateRome: dateRome,
          whenTransferredLabel: whenLabel,
          destinationAccountLabel: destLabel,
          currency: (po.currency || 'EUR').toUpperCase(),
          transferNetMinor: po.payoutAmountMinor,
          ordersCount: 0,
          orderIds: [],
          grossAgencyFeeEurCents: 0,
          stripeFeeEurCents: 0,
          netAgencyFeeEurCents: 0,
        });
      }
    }
  }

  const payoutBatches = Array.from(batchMap.values()).sort((a, b) =>
    (b.transferDateIso || '').localeCompare(a.transferDateIso || ''),
  );

  const stripePayoutCosts = summarizeStripePayoutCosts(orders, snapshot);
  const byCurrencySettlement = Array.from(byCurrencyMap.values()).sort((a, b) =>
    a.currency.localeCompare(b.currency),
  );

  return {
    rows,
    ordersCount: rows.length,
    reservationsOnlyCount,
    fullOrdersCount,
    refundedWithFeeCount,
    unallocatedFeeIncludedCount,
    syncedStripeOrdersCount,
    pendingSyncOrdersCount,
    totalCustomerBilledEurCents,
    totalCustomerRefundedEurCents,
    totalCustomerPaidEurCents,
    totalVenueShareEurCents,
    totalGrossAgencyFeeEurCents,
    totalStripeFeeEurCents,
    totalNetAgencyFeeEurCents,
    transferredOrdersCount,
    pendingTransferOrdersCount,
    payoutReadPermitted: snapshot ? snapshot.payoutReadPermitted : null,
    scheduleDescription: describeScheduleItalian(snapshot?.scheduleInterval, snapshot?.scheduleDelayDays),
    byCurrencySettlement,
    payoutBatches,
    stripePayoutCosts,
    stripePayoutCostsEurCents: stripePayoutCosts.totalCostEurCents,
    totalNetAfterPayoutCostsEurCents: totalNetAgencyFeeEurCents - stripePayoutCosts.totalCostEurCents,
  };
}
