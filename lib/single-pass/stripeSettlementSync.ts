// Sincronizzazione non distruttiva delle fee effettive Stripe (balance_transaction + eventuali refund)
// e dei trasferimenti bancari (payouts, conti esterni e calendario automatic_payouts).
// Non importa nulla da './stripe' per evitare cicli di import CommonJS nei test CRM.
import { mapWithConcurrency } from '@/lib/blobPrivateRead';
import {
  DEFAULT_STRIPE_DESTINATIONS_BY_CURRENCY,
  NIGHTLIFE_STRIPE_ACCOUNT_ID,
  formatPayoutDestinationLabel,
} from '@/lib/crmFeeEarnings';
import {
  NLM_CRM_MIN_ORDER_UNIX,
  getOrderById,
  listAllOrdersStrict,
  patchOrderStripeAccounting,
  readStripePayoutsSnapshot,
  readStripeVaultConfig,
  writeStripePayoutsSnapshot,
} from './store';
import {
  parseStripeBalanceTransaction,
  type StripeBalanceTransactionLike,
  type StripeChargeLike,
  type StripeCheckoutSessionLike,
  type StripePaymentIntentLike,
} from './stripeExternalSales';
import type {
  OrderStripePayout,
  OrderStripeSettlement,
  StripeIndexedPayoutRecord,
  StripePayoutTransferStatus,
  StripePayoutsSnapshot,
} from './types';

function resolveStripeApiBase(): string {
  const localTest = (process.env.NLM_LOCAL_TEST_STRIPE_BASE || '').trim();
  if (!process.env.VERCEL && /^http:\/\/127\.0\.0\.1:\d+\/v1\/?$/.test(localTest)) {
    return localTest.replace(/\/$/, '');
  }
  return 'https://api.stripe.com/v1';
}

async function resolveStripeSecretKeyOnly(override?: string | null): Promise<string | null> {
  const direct = (override || '').trim();
  if (direct) return direct;
  const envKey = (process.env.STRIPE_SECRET_KEY || '').trim();
  if (envKey) return envKey;
  const vault = await readStripeVaultConfig();
  return vault?.secretKey ? vault.secretKey.trim() : null;
}

type StripeFetchOutcome<T> =
  | { ok: true; status: 200; data: T }
  | { ok: false; status: number; code?: string };

async function stripeFetchSafe<T>(secretKey: string, path: string): Promise<StripeFetchOutcome<T>> {
  const res = await fetch(`${resolveStripeApiBase()}/${path}`, {
    headers: { Authorization: `Bearer ${secretKey}` },
    cache: 'no-store',
  });
  if (!res.ok) {
    let code: string | undefined;
    try {
      const errBody = (await res.json()) as { error?: { code?: string } };
      code = errBody?.error?.code;
    } catch {
      code = undefined;
    }
    return { ok: false, status: res.status, code };
  }
  const data = (await res.json()) as T;
  return { ok: true, status: 200, data };
}

type RawStripeExternalAccount = {
  id?: string;
  object?: 'bank_account' | 'card' | string;
  bank_name?: string | null;
  brand?: string | null;
  last4?: string | null;
  currency?: string | null;
  default_for_currency?: boolean;
};

type RawStripeAccount = {
  id?: string;
  default_currency?: string;
  settings?: {
    payouts?: {
      schedule?: {
        interval?: string;
        delay_days?: number;
      };
    };
  };
  external_accounts?: {
    data?: RawStripeExternalAccount[];
  };
};

type RawStripePayout = {
  id: string;
  amount?: number;
  currency?: string;
  status?: string;
  created?: number;
  arrival_date?: number;
  method?: string | null;
  automatic?: boolean;
  destination?: string | RawStripeExternalAccount | null;
  balance_transaction?: string | { id?: string; fee?: number } | null;
};

function isoFromSec(sec?: number | null): string | null {
  if (typeof sec !== 'number' || !Number.isFinite(sec) || sec <= 0) return null;
  return new Date(sec * 1000).toISOString();
}

function normalizePayoutStatus(raw?: string | null): StripePayoutTransferStatus {
  const s = String(raw || 'pending').toLowerCase();
  if (s === 'paid' || s === 'in_transit' || s === 'pending' || s === 'canceled' || s === 'failed') {
    return s;
  }
  return 'pending';
}

function buildDestinationLabelFromExternal(ext: RawStripeExternalAccount, fallbackCurrency?: string): string {
  const cur = String(ext.currency || fallbackCurrency || '').trim().toUpperCase();
  const bank = String(ext.bank_name || ext.brand || '').trim();
  const last4 = String(ext.last4 || '').trim();
  if (bank && last4) {
    return `${bank} ••${last4}${cur ? ` (Conto ${cur})` : ''}`;
  }
  if (last4) {
    const prefix = ext.object === 'card' ? 'Carta' : 'Conto';
    return `${prefix} ••${last4}${cur ? ` (${cur})` : ''}`;
  }
  if (bank) {
    return `${bank}${cur ? ` (${cur})` : ''}`;
  }
  return cur ? `Conto Stripe (${cur})` : 'Conto Stripe';
}

function toOrderStripePayout(
  raw: RawStripePayout,
  defaultDestinations: Record<string, string>,
  nowIso: string,
): OrderStripePayout {
  const curLower = String(raw.currency || 'eur').trim().toLowerCase();
  const dest = raw.destination;
  const destObj = dest && typeof dest === 'object' ? dest : null;
  const destinationId = typeof dest === 'string' ? dest : destObj?.id || null;
  const destinationType = destObj?.object || null;
  const destinationBankName = destObj ? String(destObj.bank_name || destObj.brand || '').trim() || null : null;
  const destinationLast4 = destObj ? String(destObj.last4 || '').trim() || null : null;
  const arrivalIso =
    isoFromSec(raw.arrival_date) || isoFromSec(raw.created) || nowIso;

  const basePayout: OrderStripePayout = {
    payoutId: raw.id,
    status: normalizePayoutStatus(raw.status),
    payoutAmountMinor: typeof raw.amount === 'number' && Number.isFinite(raw.amount) ? Math.round(raw.amount) : 0,
    currency: curLower,
    createdAt: isoFromSec(raw.created),
    arrivalDate: arrivalIso,
    method: raw.method || 'standard',
    automatic: raw.automatic !== false,
    destinationId,
    destinationType,
    destinationBankName,
    destinationLast4,
    destinationLabel: destObj
      ? buildDestinationLabelFromExternal(destObj, curLower)
      : defaultDestinations[curLower] || null,
    syncedAt: nowIso,
  };

  if (!basePayout.destinationLabel) {
    basePayout.destinationLabel = formatPayoutDestinationLabel(basePayout);
  }
  return basePayout;
}

async function fetchRefundFeeAdjustment(
  secretKey: string,
  paymentIntentId: string,
): Promise<number> {
  const out = await stripeFetchSafe<{
    data?: Array<{
      id: string;
      balance_transaction?: string | StripeBalanceTransactionLike | null;
    }>;
  }>(
    secretKey,
    `refunds?payment_intent=${encodeURIComponent(paymentIntentId)}&limit=20&expand[]=${encodeURIComponent('data.balance_transaction')}`,
  );
  if (!out.ok || !Array.isArray(out.data.data)) return 0;
  let adj = 0;
  for (const r of out.data.data) {
    if (r.balance_transaction && typeof r.balance_transaction === 'object') {
      if (typeof r.balance_transaction.fee === 'number' && Number.isFinite(r.balance_transaction.fee)) {
        adj += Math.round(r.balance_transaction.fee);
      }
    }
  }
  return adj;
}

async function fetchSettlementForOrderIds(
  secretKey: string,
  opts: { paymentIntentId?: string | null; checkoutSessionId?: string | null },
  nowIso: string,
): Promise<{
  paymentIntentId: string | null;
  chargeId: string | null;
  refundedCents: number;
  settlement: OrderStripeSettlement | null;
} | null> {
  let pi: StripePaymentIntentLike | null = null;

  if (opts.paymentIntentId) {
    const piRes = await stripeFetchSafe<StripePaymentIntentLike>(
      secretKey,
      `payment_intents/${encodeURIComponent(opts.paymentIntentId)}?expand[]=${encodeURIComponent('latest_charge.balance_transaction')}`,
    );
    if (piRes.ok) pi = piRes.data;
  }

  if (!pi && opts.checkoutSessionId) {
    const csRes = await stripeFetchSafe<StripeCheckoutSessionLike>(
      secretKey,
      `checkout/sessions/${encodeURIComponent(opts.checkoutSessionId)}?expand[]=${encodeURIComponent('payment_intent.latest_charge.balance_transaction')}`,
    );
    if (csRes.ok && csRes.data.payment_intent && typeof csRes.data.payment_intent === 'object') {
      pi = csRes.data.payment_intent;
    }
  }

  if (!pi) return null;
  const charge: StripeChargeLike | null =
    pi.latest_charge && typeof pi.latest_charge === 'object' ? pi.latest_charge : null;
  const settlement = parseStripeBalanceTransaction(charge?.balance_transaction, nowIso);
  const refundedCents = Math.max(0, Math.round(charge?.amount_refunded || 0));

  if (settlement && refundedCents > 0 && pi.id) {
    const adj = await fetchRefundFeeAdjustment(secretKey, pi.id);
    settlement.refundFeeAdjustmentMinor = adj;
    settlement.refundCheckedForCents = refundedCents;
  } else if (settlement) {
    settlement.refundFeeAdjustmentMinor = 0;
    settlement.refundCheckedForCents = 0;
  }

  return {
    paymentIntentId: pi.id || opts.paymentIntentId || null,
    chargeId: charge?.id || null,
    refundedCents,
    settlement,
  };
}

export type StripeSettlementSyncSummary = {
  ok: boolean;
  payoutReadPermitted: boolean;
  payoutsIndexed: number;
  ordersInspected: number;
  ordersUpdated: number;
  errors: number;
};

/**
 * Arricchisce un singolo ordine appena pagato con `stripe.settlement` (e `stripe.payout` se già indicizzato),
 * senza mai lanciare errori né rallentare i test offline privi di chiave Stripe.
 */
export async function syncSingleOrderStripeSettlement(
  orderId: string,
  secretKeyOverride?: string | null,
): Promise<void> {
  const secretKey = await resolveStripeSecretKeyOnly(secretKeyOverride);
  if (!secretKey) return;
  const existing = await getOrderById(orderId);
  if (!existing) return;
  const piId = existing.stripe?.paymentIntentId || existing.stripePaymentIntentId || null;
  const csId = existing.stripe?.checkoutSessionId || existing.stripeSessionId || null;
  if (!piId && !csId) return;

  const nowIso = new Date().toISOString();
  const fetched = await fetchSettlementForOrderIds(
    secretKey,
    { paymentIntentId: piId, checkoutSessionId: csId },
    nowIso,
  );
  if (!fetched?.settlement) return;

  const snap = await readStripePayoutsSnapshot().catch(() => null);
  let matchedPayout: OrderStripePayout | null = existing.stripe?.payout || null;
  if (snap?.payouts?.length) {
    for (const po of snap.payouts) {
      if (
        po.balanceTransactionIds.includes(fetched.settlement.balanceTransactionId) ||
        (fetched.chargeId && po.chargeIds.includes(fetched.chargeId))
      ) {
        const { balanceTransactionIds: _b, chargeIds: _c, ...cleanPo } = po;
        matchedPayout = cleanPo;
        break;
      }
    }
  }

  await patchOrderStripeAccounting(orderId, (latest) => ({
    stripePaymentIntentId: fetched.paymentIntentId || latest.stripePaymentIntentId || null,
    stripe: {
      ...latest.stripe,
      paymentIntentId: fetched.paymentIntentId || latest.stripe?.paymentIntentId || latest.stripePaymentIntentId || null,
      chargeId: fetched.chargeId || latest.stripe?.chargeId || null,
      refundedCents: Math.max(latest.stripe?.refundedCents || 0, fetched.refundedCents),
      settlement: fetched.settlement,
      ...(matchedPayout ? { payout: matchedPayout } : {}),
    },
  }));
}

/**
 * Sincronizza l'elenco dei payout Stripe (con cache immutabile dei payout `paid`) e popola/aggiorna
 * `stripe.settlement` e `stripe.payout` su tutti gli ordini pagati e rimborsati nel CRM.
 */
export async function syncStripeSettlementsAndPayouts(opts: {
  secretKey?: string | null;
  maxOrdersToFetch?: number;
} = {}): Promise<StripeSettlementSyncSummary> {
  const secretKey = await resolveStripeSecretKeyOnly(opts.secretKey);
  if (!secretKey) {
    return {
      ok: false,
      payoutReadPermitted: false,
      payoutsIndexed: 0,
      ordersInspected: 0,
      ordersUpdated: 0,
      errors: 0,
    };
  }

  const nowIso = new Date().toISOString();
  const prevSnapshot = await readStripePayoutsSnapshot().catch(() => null);

  let accountId: string | null = prevSnapshot?.accountId || NIGHTLIFE_STRIPE_ACCOUNT_ID;
  let scheduleInterval: string | null = prevSnapshot?.scheduleInterval || null;
  let scheduleDelayDays: number | null = prevSnapshot?.scheduleDelayDays ?? null;
  const defaultDestinationsByCurrency: Record<string, string> = {
    ...DEFAULT_STRIPE_DESTINATIONS_BY_CURRENCY,
    ...(prevSnapshot?.defaultDestinationsByCurrency || {}),
  };

  // 1. Account settings + external accounts (tollerante a 403 su chiave ristretta)
  const acctRes = await stripeFetchSafe<RawStripeAccount>(secretKey, 'account');
  if (acctRes.ok) {
    accountId = acctRes.data.id || accountId;
    scheduleInterval = acctRes.data.settings?.payouts?.schedule?.interval || scheduleInterval;
    if (typeof acctRes.data.settings?.payouts?.schedule?.delay_days === 'number') {
      scheduleDelayDays = acctRes.data.settings.payouts.schedule.delay_days;
    }
    const extList = acctRes.data.external_accounts?.data || [];
    for (const ext of extList) {
      const cur = String(ext.currency || '').trim().toLowerCase();
      if (!cur) continue;
      const label = buildDestinationLabelFromExternal(ext, cur);
      if (ext.default_for_currency || !defaultDestinationsByCurrency[cur]) {
        defaultDestinationsByCurrency[cur] = label;
      }
    }
  }

  // 2. Payouts + balance_transactions?payout=po_... (cache immutabile sui payout già 'paid')
  const payoutByBalanceTxId = new Map<string, OrderStripePayout>();
  const payoutByChargeId = new Map<string, OrderStripePayout>();
  const indexedPayouts: StripeIndexedPayoutRecord[] = [];
  let payoutReadPermitted = false;
  let errors = 0;

  const payoutsRes = await stripeFetchSafe<{ data?: RawStripePayout[]; has_more?: boolean }>(
    secretKey,
    `payouts?limit=100&created[gte]=${NLM_CRM_MIN_ORDER_UNIX}&expand[]=${encodeURIComponent('data.destination')}&expand[]=${encodeURIComponent('data.balance_transaction')}`,
  );

  if (payoutsRes.ok) {
    payoutReadPermitted = true;
    const prevById = new Map<string, StripeIndexedPayoutRecord>();
    for (const p of prevSnapshot?.payouts || []) {
      prevById.set(p.payoutId, p);
    }

    const rawPayouts = payoutsRes.data.data || [];
    const hydrated = await mapWithConcurrency(rawPayouts, 3, async (rawPo): Promise<StripeIndexedPayoutRecord> => {
      const basePo = toOrderStripePayout(rawPo, defaultDestinationsByCurrency, nowIso);
      const cached = prevById.get(rawPo.id);
      if (
        basePo.status === 'paid' &&
        cached &&
        cached.status === 'paid' &&
        cached.balanceTransactionIds.length > 0 &&
        Array.isArray(cached.otherTransactions)
      ) {
        return {
          ...basePo,
          balanceTransactionIds: cached.balanceTransactionIds,
          chargeIds: cached.chargeIds,
          chargesNetMinor: cached.chargesNetMinor,
          otherTransactions: cached.otherTransactions,
          payoutFeeMinor: cached.payoutFeeMinor,
        };
      }
      const payoutBtx = rawPo.balance_transaction;
      const payoutFeeMinor = payoutBtx && typeof payoutBtx === 'object' && typeof payoutBtx.fee === 'number' ? payoutBtx.fee : 0;

      type PayoutBtxRow = {
        id?: string;
        type?: string;
        net?: number;
        fee?: number;
        description?: string | null;
        source?: string | { id?: string } | null;
      };
      type PayoutBtxList = { data?: PayoutBtxRow[]; has_more?: boolean };
      const btxIds: string[] = [];
      const chIds: string[] = [];
      let chargesNetMinor = 0;
      const otherTransactions: NonNullable<StripeIndexedPayoutRecord['otherTransactions']> = [];
      let complete = true;
      let cursor: string | null = null;
      for (let page = 0; page < 5; page += 1) {
        const txRes: StripeFetchOutcome<PayoutBtxList> = await stripeFetchSafe<PayoutBtxList>(
          secretKey,
          `balance_transactions?payout=${encodeURIComponent(rawPo.id)}&limit=100${cursor ? `&starting_after=${encodeURIComponent(cursor)}` : ''}`,
        );
        if (!txRes.ok) {
          if (txRes.status !== 403) errors += 1;
          complete = false;
          break;
        }
        const rows: PayoutBtxRow[] = txRes.data.data || [];
        for (const t of rows) {
          if (t.type === 'payout') continue;
          if (t.id) btxIds.push(t.id);
          if (t.type === 'charge' || t.type === 'payment') {
            chargesNetMinor += t.net || 0;
          } else if (t.id) {
            otherTransactions.push({
              id: t.id,
              type: String(t.type || 'altro'),
              netMinor: t.net || 0,
              feeMinor: t.fee || 0,
              description: t.description ? String(t.description).slice(0, 160) : null,
            });
          }
          const srcId = typeof t.source === 'string' ? t.source : t.source?.id;
          if (srcId) chIds.push(srcId);
        }
        if (!txRes.data.has_more || rows.length === 0) break;
        cursor = rows[rows.length - 1]?.id || null;
        if (!cursor) break;
      }

      return {
        ...basePo,
        balanceTransactionIds: Array.from(new Set(btxIds)),
        chargeIds: Array.from(new Set(chIds)),
        payoutFeeMinor,
        ...(complete ? { chargesNetMinor, otherTransactions } : {}),
      };
    });

    for (const rec of hydrated) {
      indexedPayouts.push(rec);
      const { balanceTransactionIds, chargeIds, ...cleanPo } = rec;
      for (const bId of balanceTransactionIds) payoutByBalanceTxId.set(bId, cleanPo);
      for (const cId of chargeIds) payoutByChargeId.set(cId, cleanPo);
    }
  } else if (payoutsRes.status === 403) {
    payoutReadPermitted = false;
    for (const prevPo of prevSnapshot?.payouts || []) {
      indexedPayouts.push(prevPo);
      const { balanceTransactionIds, chargeIds, ...cleanPo } = prevPo;
      for (const bId of balanceTransactionIds) payoutByBalanceTxId.set(bId, cleanPo);
      for (const cId of chargeIds) payoutByChargeId.set(cId, cleanPo);
    }
  } else {
    errors += 1;
  }

  const nextSnapshot: StripePayoutsSnapshot = {
    version: 1,
    accountId,
    payoutReadPermitted,
    scheduleInterval,
    scheduleDelayDays,
    defaultDestinationsByCurrency,
    payouts: indexedPayouts,
    syncedAt: nowIso,
  };
  await writeStripePayoutsSnapshot(nextSnapshot);

  // 3. Backfill / refresh ordini pagati e rimborsati (scritture sequenziali con rilettura atomica)
  const allOrders = await listAllOrdersStrict(1000);
  const candidates = allOrders.filter(
    (o) => o.status === 'paid' || (o.status === 'cancelled' && Boolean(o.paidAt)),
  );

  const maxFetches = Math.max(1, opts.maxOrdersToFetch ?? 250);
  let fetchesUsed = 0;
  let ordersUpdated = 0;

  for (const order of candidates) {
    const piId = order.stripe?.paymentIntentId || order.stripePaymentIntentId || null;
    const csId = order.stripe?.checkoutSessionId || order.stripeSessionId || null;
    if (!piId && !csId) continue;

    const curSettlement = order.stripe?.settlement || null;
    const curRefunded = Math.max(0, order.stripe?.refundedCents || 0);
    const needsNetworkFetch =
      fetchesUsed < maxFetches &&
      (!curSettlement?.balanceTransactionId ||
        curSettlement.balanceStatus === 'pending' ||
        (curRefunded > 0 && (curSettlement.refundCheckedForCents ?? -1) !== curRefunded));

    let nextSettlement: OrderStripeSettlement | null = curSettlement;
    let nextPiId: string | null = piId;
    let nextChargeId: string | null = order.stripe?.chargeId || null;
    let nextRefunded = curRefunded;

    if (needsNetworkFetch) {
      fetchesUsed += 1;
      try {
        const fetched = await fetchSettlementForOrderIds(
          secretKey,
          { paymentIntentId: piId, checkoutSessionId: csId },
          nowIso,
        );
        if (fetched?.settlement) {
          nextSettlement = fetched.settlement;
          nextPiId = fetched.paymentIntentId || nextPiId;
          nextChargeId = fetched.chargeId || nextChargeId;
          nextRefunded = Math.max(nextRefunded, fetched.refundedCents);
        }
      } catch {
        errors += 1;
      }
    }

    const matchedPayout =
      (nextSettlement?.balanceTransactionId
        ? payoutByBalanceTxId.get(nextSettlement.balanceTransactionId)
        : undefined) ||
      (nextChargeId ? payoutByChargeId.get(nextChargeId) : undefined) ||
      order.stripe?.payout ||
      null;

    const settlementChanged =
      nextSettlement?.balanceTransactionId !== curSettlement?.balanceTransactionId ||
      nextSettlement?.balanceStatus !== curSettlement?.balanceStatus ||
      nextSettlement?.feeMinor !== curSettlement?.feeMinor ||
      nextSettlement?.refundFeeAdjustmentMinor !== curSettlement?.refundFeeAdjustmentMinor;

    const payoutChanged =
      matchedPayout?.payoutId !== order.stripe?.payout?.payoutId ||
      matchedPayout?.status !== order.stripe?.payout?.status ||
      matchedPayout?.arrivalDate !== order.stripe?.payout?.arrivalDate ||
      matchedPayout?.destinationLabel !== order.stripe?.payout?.destinationLabel;

    const idsChanged =
      (Boolean(nextPiId) && nextPiId !== (order.stripe?.paymentIntentId || null)) ||
      (Boolean(nextChargeId) && nextChargeId !== (order.stripe?.chargeId || null));

    if (!settlementChanged && !payoutChanged && !idsChanged) {
      continue;
    }

    await patchOrderStripeAccounting(order.id, (latest) => ({
      stripePaymentIntentId: nextPiId || latest.stripePaymentIntentId || null,
      stripe: {
        ...latest.stripe,
        paymentIntentId: nextPiId || latest.stripe?.paymentIntentId || latest.stripePaymentIntentId || null,
        chargeId: nextChargeId || latest.stripe?.chargeId || null,
        refundedCents: Math.max(latest.stripe?.refundedCents || 0, nextRefunded),
        ...(nextSettlement ? { settlement: nextSettlement } : {}),
        ...(matchedPayout ? { payout: matchedPayout } : {}),
      },
    }));
    ordersUpdated += 1;
  }

  return {
    ok: true,
    payoutReadPermitted,
    payoutsIndexed: indexedPayouts.length,
    ordersInspected: candidates.length,
    ordersUpdated,
    errors,
  };
}
