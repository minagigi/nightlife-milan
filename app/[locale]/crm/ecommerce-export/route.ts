import { cookies } from 'next/headers';
import { canonicalVenuesForItems } from '@/lib/crmVenueCanonical';
import {
  UNRECOVERABLE_REASON_META,
  classifyEcommerceRecovery,
  readAbandonedRecoveryState,
  targetKeyForCart,
  targetKeyForOrder,
  type ClassifiedAbandonedEntry,
  type UnrecoverableReason,
} from '@/lib/crmAbandonedRecovery';
import { verifyActiveNodeCrmSession } from '@/lib/crmAuthVault';
import { loadContactBlocks } from '@/lib/crmConsent';
import {
  buildCustomer360List,
  listCustomerIndex,
  loadNoMergeTokens,
  type Customer360,
} from '@/lib/crmCustomer360';
import {
  formatSettlementMinorCurrency,
  isFeeLedgerEligibleOrder,
  matchesFeeEarningsSubFilter,
  resolveOrderFeeEarnings,
  resolveOrderVenuePayout,
} from '@/lib/crmFulfillment';
import { CRM_SESSION_COOKIE } from '@/lib/crmSession';
import { buildSearchIndex, matchesSearchIndex, parseSearchQuery } from '@/lib/crmSearch';
import { readCrmDatabase } from '@/lib/crmStore';
import { isBlockedEmailRecipient } from '@/lib/emailTransport';
import { resolveOrderChannels } from '@/lib/single-pass/catalog';
import { formatMinorCurrency } from '@/lib/single-pass/currency';
import { listAllCartDrafts, listAllOrdersStrict, readStripePayoutsSnapshot } from '@/lib/single-pass/store';
import type { AbandonedCartRecord, SinglePassOrder, StripePayoutsSnapshot } from '@/lib/single-pass/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function csvCell(val: string | number | null | undefined): string {
  const raw = String(val ?? '');
  const isSafeSignedNumber = /^-?\d+(?:\.\d+)?$/.test(raw);
  const sanitized = !isSafeSignedNumber && /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${sanitized.replace(/"/g, '""')}"`;
}

type EcommerceExportBucket =
  | 'paid'
  | 'refunded'
  | 'failed'
  | 'recoverable_checkout'
  | 'recoverable_cart'
  | 'unrecoverable_checkout'
  | 'unrecoverable_cart';

function matchesExportFilter(
  bucket: EcommerceExportBucket,
  unrecReason: UnrecoverableReason | null,
  vista: string,
  sub: string,
  order?: SinglePassOrder,
  payoutsSnapshot?: StripePayoutsSnapshot | null,
): boolean {
  if (vista === 'fees') {
    if (!order || !isFeeLedgerEligibleOrder(order)) return false;
    return matchesFeeEarningsSubFilter(resolveOrderFeeEarnings(order, payoutsSnapshot), sub);
  }
  if (sub === 'venue_to_pay') {
    return bucket === 'paid' && Boolean(order) && resolveOrderVenuePayout(order!).status === 'to_pay';
  }
  if (sub === 'venue_paid') {
    return bucket === 'paid' && Boolean(order) && resolveOrderVenuePayout(order!).status === 'paid';
  }
  if (sub === 'venue_exempt') {
    return bucket === 'paid' && Boolean(order) && resolveOrderVenuePayout(order!).status === 'not_applicable';
  }
  if (vista === 'paid') return bucket === 'paid';
  if (vista === 'failed') return bucket === 'failed';
  if (vista === 'abandoned') {
    if (sub === 'abandoned_checkout') return bucket === 'recoverable_checkout';
    if (sub === 'abandoned_cart') return bucket === 'recoverable_cart';
    return bucket === 'recoverable_checkout' || bucket === 'recoverable_cart';
  }
  if (vista === 'unrecoverable') {
    const isUnrec = bucket === 'unrecoverable_checkout' || bucket === 'unrecoverable_cart';
    if (!isUnrec) return false;
    if (sub === 'unrec_checkout') return bucket === 'unrecoverable_checkout';
    if (sub === 'unrec_cart') return bucket === 'unrecoverable_cart';
    if (sub.startsWith('reason_')) {
      return unrecReason === (sub.slice('reason_'.length) as UnrecoverableReason);
    }
    return true;
  }
  if (sub === 'paid') return bucket === 'paid';
  if (sub === 'refunded') return bucket === 'refunded';
  if (sub === 'failed') return bucket === 'failed';
  if (sub === 'abandoned_all') {
    return bucket === 'recoverable_checkout' || bucket === 'recoverable_cart';
  }
  if (sub === 'abandoned_checkout') return bucket === 'recoverable_checkout';
  if (sub === 'abandoned_cart') return bucket === 'recoverable_cart';
  if (sub === 'unrecoverable_all') {
    return bucket === 'unrecoverable_checkout' || bucket === 'unrecoverable_cart';
  }
  return true;
}

function extractCrmCookieFromRequest(request: Request): string | undefined {
  const header = request.headers.get('cookie') || '';
  const m = header.match(new RegExp(`(?:^|;\\s*)${CRM_SESSION_COOKIE}=([^;]+)`));
  return m ? decodeURIComponent(m[1]) : undefined;
}

function describeFlowCsv(entry: ClassifiedAbandonedEntry | undefined): string {
  if (!entry) return '-';
  if (!entry.recoverable) {
    return entry.unrecoverableReason
      ? `UNRECOVERABLE:${entry.unrecoverableReason} (${UNRECOVERABLE_REASON_META[entry.unrecoverableReason].shortIt})`
      : 'UNRECOVERABLE';
  }
  if (entry.flowState?.paused) return `PAUSED (${entry.completedStepsCount}/4 steps)`;
  return `ACTIVE_7D (${entry.completedStepsCount}/4 steps${entry.nextStepSpec ? `, next=${entry.nextStepSpec.id}` : ', completed'})`;
}

export async function GET(request: Request) {
  let rawToken: string | undefined;
  try {
    const cookieStore = await cookies();
    rawToken = cookieStore.get(CRM_SESSION_COOKIE)?.value;
  } catch {
    rawToken = extractCrmCookieFromRequest(request);
  }
  if (!rawToken) {
    rawToken = extractCrmCookieFromRequest(request);
  }
  const session = await verifyActiveNodeCrmSession(rawToken);
  if (!session) {
    return new Response('CRM authentication required', {
      status: 401,
      headers: { 'Cache-Control': 'private, no-store' },
    });
  }

  const url = new URL(request.url);
  const vista = (url.searchParams.get('vista') || 'ecommerce').trim();
  const sub = (url.searchParams.get('sub') || 'all').trim();
  const channelFilter = (url.searchParams.get('channel') || 'all').trim();
  const venueFilter = (url.searchParams.get('venue') || 'all').trim();
  // Stessa ricerca della pagina CRM: accenti, parole in qualsiasi ordine, telefoni per cifre.
  const searchQuery = parseSearchQuery(url.searchParams.get('q'));
  const q = searchQuery.raw;

  const [orders, carts, crmDb, recoveryState, payoutsSnapshot, customerIndex, noMergeTokens, contactBlocks] =
    await Promise.all([
      listAllOrdersStrict(1000),
      listAllCartDrafts(500),
      readCrmDatabase({ allowCachedFallbackOn5xx: true }).catch(() => null),
      readAbandonedRecoveryState(),
      readStripePayoutsSnapshot().catch(() => null),
      listCustomerIndex(),
      loadNoMergeTokens(),
      loadContactBlocks().catch(() => null),
    ]);

  const customers360 = buildCustomer360List(orders, carts, customerIndex, new Date(), noMergeTokens);
  const customerByOrder = new Map<string, Customer360>();
  const customerByCart = new Map<string, Customer360>();
  for (const cust of customers360) {
    for (const ord of cust.orders) customerByOrder.set(ord.id, cust);
    for (const crt of cust.carts) customerByCart.set(crt.cartSessionId, cust);
  }

  const activeCarts = carts.filter(
    (c) => !c.convertedOrderId && !c.clearedAt && c.items.length > 0,
  );
  const recovery = classifyEcommerceRecovery({
    orders,
    carts: activeCarts,
    crmDatabase: crmDb,
    recoveryState,
    contactBlocks,
    noMergeTokens,
  });

  const headers = [
    'Record Type',
    'ID',
    'Status',
    'Recoverability / 7d Flow',
    'Stage',
    'Channels',
    'Full Name',
    'Age',
    'Country',
    'Phone / WhatsApp',
    'Email',
    'Headcount',
    'Venues',
    'Packages',
    'Base EUR',
    'Fee EUR',
    'Total EUR',
    'Venue Payout Status',
    'Venue Amount EUR',
    'Venue Paid At',
    'Presentment Currency',
    'Presentment Total',
    'Payment Attempts',
    'Last Error Code',
    'Last Decline Code',
    'Last Error / Validation Blocker',
    'Email Confirmation',
    'WhatsApp Group Status',
    'First Landing',
    'Added From',
    'UTM / Referrer',
    'Created At',
    'Updated / Paid / Failed At',
    'Gross Agency Fee EUR',
    'Stripe Fee EUR',
    'Net Agency Fee EUR',
    'Settlement Currency',
    'Stripe Net Settlement',
    'Transfer Lifecycle',
    'Transfer Date',
    'Transfer Destination Account',
    'Stripe Payout ID',
  ];

  const csvRows: string[] = [headers.map(csvCell).join(',')];

  for (const o of orders as SinglePassOrder[]) {
    const clsEntry = recovery.byTargetKey.get(targetKeyForOrder(o.id));
    const bucket: EcommerceExportBucket =
      o.status === 'paid'
        ? 'paid'
        : o.status === 'cancelled' && Boolean(o.paidAt)
          ? 'refunded'
          : o.status === 'payment_failed'
            ? 'failed'
            : clsEntry?.recoverable
              ? 'recoverable_checkout'
              : 'unrecoverable_checkout';

    if (!matchesExportFilter(bucket, clsEntry?.unrecoverableReason || null, vista, sub, o, payoutsSnapshot)) continue;
    const channels = resolveOrderChannels(o.items);
    if (channelFilter !== 'all' && !channels.includes(channelFilter as 'single-pass' | 'venue')) {
      continue;
    }
    if (venueFilter !== 'all' && !canonicalVenuesForItems(o.items, o.operational).some((v) => v.key === venueFilter)) {
      continue;
    }
    const venues = Array.from(new Set(o.items.map((i) => i.venueName))).join('; ');
    const pkgs = o.items
      .map(
        (i) =>
          `${i.quantity}x ${i.venueName} - ${i.title}${i.dietaryChoice ? ` [${i.dietaryChoice}]` : ''}`,
      )
      .join(' | ');
    const displayEmail = isBlockedEmailRecipient(o.customer.email) ? '' : o.customer.email;
    const linked = customerByOrder.get(o.id);
    if (q) {
      const index = buildSearchIndex(
        [
          o.id,
          o.customer.fullName,
          linked?.fullName,
          displayEmail,
          ...(linked?.emails || []),
          ...(linked?.profile?.tags || []),
          o.fulfillment?.rejectionEmailTo,
          ...o.items.map((i) => `${i.venueName} ${i.title} ${i.skuId} ${i.eventDateLabel || ''}`),
          venues,
          pkgs,
          o.operational?.venueName,
          o.operational?.eventName,
          o.operational?.listOrTableName,
          o.stripe?.payout?.payoutId,
          o.stripe?.payout?.destinationLabel,
          o.stripe?.settlement?.balanceTransactionId,
          o.stripe?.settlement?.currency,
          clsEntry?.unrecoverableReason || '',
          o.lastPaymentError?.code || '',
          o.lastPaymentError?.declineCode || '',
          o.lastPaymentError?.message || '',
        ],
        [o.customer.whatsapp, ...(linked?.phones || [])],
      );
      if (!matchesSearchIndex(index, searchQuery)) continue;
    }

    const headcount =
      typeof o.totalHeadcount === 'number' && o.totalHeadcount > 0
        ? o.totalHeadcount
        : o.items.reduce(
            (s, i) => s + (typeof i.totalGuests === 'number' ? i.totalGuests : i.quantity),
            0,
          );
    const cur = (o.presentmentCurrency || 'EUR').toUpperCase();
    const presStr = formatMinorCurrency(o.presentmentTotalMinor ?? o.totalCents, cur, 'en');
    const emailState = o.confirmationEmailSentAt
      ? `Sent (${o.confirmationEmailSentAt})`
      : o.emailDeliveryError
        ? `Error: ${o.emailDeliveryError}`
        : o.status === 'paid'
          ? 'Pending'
          : '-';
    const refLabel = o.attribution?.utmSource
      ? `UTM: ${o.attribution.utmSource}${o.attribution.utmCampaign ? ` / ${o.attribution.utmCampaign}` : ''}`
      : o.attribution?.initialReferrer || 'direct';

    const recordTypeLabel =
      bucket === 'paid'
        ? 'PAID_ORDER'
        : bucket === 'refunded'
          ? o.fulfillment?.status === 'rifiutata_location'
            ? 'VENUE_REJECTED_REFUNDED'
            : 'REFUNDED_ORDER'
          : bucket === 'failed'
            ? 'FAILED_PAYMENT'
            : bucket === 'recoverable_checkout'
              ? 'RECOVERABLE_CHECKOUT'
              : 'UNRECOVERABLE_CHECKOUT';

    const vp = resolveOrderVenuePayout(o);
    const fe = isFeeLedgerEligibleOrder(o) ? resolveOrderFeeEarnings(o, payoutsSnapshot) : null;
    const linkedName = (linked?.fullName || '').trim();
    const orderFullName =
      linkedName &&
      linkedName !== 'Cliente senza nome' &&
      linkedName.toLowerCase() !== (o.customer.fullName || '').trim().toLowerCase()
        ? `${linkedName} (${o.customer.fullName})`
        : o.customer.fullName;
    csvRows.push(
      [
        recordTypeLabel,
        o.id,
        o.status,
        o.status === 'paid' ? 'PAID' : bucket === 'refunded' ? 'REFUNDED' : describeFlowCsv(clsEntry),
        'order_submitted',
        channels.join('+'),
        orderFullName,
        o.customer.age,
        o.customer.country || o.attribution?.ipCountry || '',
        o.customer.whatsapp,
        displayEmail,
        headcount,
        venues,
        pkgs,
        (o.subtotalBaseCents / 100).toFixed(2),
        (o.feeCents / 100).toFixed(2),
        (o.totalCents / 100).toFixed(2),
        vp.status,
        (vp.amountCents / 100).toFixed(2),
        vp.paidAt || '',
        cur,
        presStr,
        o.paymentAttempts || 0,
        o.lastPaymentError?.code || '',
        o.lastPaymentError?.declineCode || '',
        o.lastPaymentError?.message || '',
        emailState,
        o.whatsappGroupStatus,
        o.attribution?.firstLandingPath || '',
        (o.attribution?.addedFromPaths || []).join('; '),
        refLabel,
        o.createdAt,
        o.paidAt || o.failedAt || o.updatedAt,
        fe ? (fe.grossAgencyFeeEurCents / 100).toFixed(2) : '0.00',
        fe && fe.stripeFeeSource !== 'pending_sync' ? (fe.stripeFeeEurCents / 100).toFixed(2) : '0.00',
        fe ? (fe.netAgencyFeeEurCents / 100).toFixed(2) : '0.00',
        fe?.settlementCurrency || '',
        fe && fe.settlementNetMinor !== null && fe.settlementCurrency
          ? formatSettlementMinorCurrency(fe.settlementNetMinor, fe.settlementCurrency, 'en')
          : '',
        fe?.transfer.lifecycle || '',
        fe?.transfer.transferDateIso || '',
        fe && fe.transfer.lifecycle !== 'awaiting_sync' ? fe.transfer.destinationAccountLabel : '',
        fe?.transfer.payoutId || '',
      ]
        .map(csvCell)
        .join(','),
    );
  }

  for (const c of vista === 'fees' ? [] : (activeCarts as AbandonedCartRecord[])) {
    const clsEntry = recovery.byTargetKey.get(targetKeyForCart(c.cartSessionId));
    const bucket: EcommerceExportBucket = clsEntry?.recoverable
      ? 'recoverable_cart'
      : 'unrecoverable_cart';
    if (!matchesExportFilter(bucket, clsEntry?.unrecoverableReason || null, vista, sub)) continue;
    const channels = c.channels?.length ? c.channels : resolveOrderChannels(c.items);
    if (channelFilter !== 'all' && !channels.includes(channelFilter as 'single-pass' | 'venue')) {
      continue;
    }
    if (venueFilter !== 'all' && !canonicalVenuesForItems(c.items).some((v) => v.key === venueFilter)) {
      continue;
    }
    const venues = Array.from(new Set(c.items.map((i) => i.venueName))).join('; ');
    const pkgs = c.items
      .map(
        (i) =>
          `${i.quantity}x ${i.venueName} - ${i.title}${i.dietaryChoice ? ` [${i.dietaryChoice}]` : ''}`,
      )
      .join(' | ');
    const linkedCartCust = customerByCart.get(c.cartSessionId);
    if (q) {
      const index = buildSearchIndex(
        [
          c.cartSessionId,
          `CART-${c.cartSessionId.slice(0, 8)}`,
          c.customer?.fullName || '',
          linkedCartCust?.fullName,
          c.customer?.email || '',
          ...(linkedCartCust?.emails || []),
          ...(linkedCartCust?.profile?.tags || []),
          ...c.items.map((i) => `${i.venueName} ${i.title} ${i.skuId} ${i.eventDateLabel || ''}`),
          venues,
          pkgs,
          clsEntry?.unrecoverableReason || '',
          c.lastValidationError || '',
        ],
        [c.customer?.whatsapp || '', ...(linkedCartCust?.phones || [])],
      );
      if (!matchesSearchIndex(index, searchQuery)) continue;
    }
    const cur = (c.presentmentCurrency || 'EUR').toUpperCase();
    const presStr = formatMinorCurrency(c.presentmentTotalMinor ?? c.totalCents, cur, 'en');
    const refLabel = c.attribution?.utmSource
      ? `UTM: ${c.attribution.utmSource}${c.attribution.utmCampaign ? ` / ${c.attribution.utmCampaign}` : ''}`
      : c.attribution?.initialReferrer || 'direct';
    const linkedCartName = (linkedCartCust?.fullName || '').trim();
    const rawCartName = (c.customer?.fullName || '').trim();
    const cartFullName =
      linkedCartName &&
      linkedCartName !== 'Cliente senza nome' &&
      linkedCartName.toLowerCase() !== rawCartName.toLowerCase()
        ? rawCartName
          ? `${linkedCartName} (${rawCartName})`
          : linkedCartName
        : rawCartName || 'Visitatore pre-checkout';

    csvRows.push(
      [
        bucket === 'recoverable_cart'
          ? 'RECOVERABLE_PRE_CHECKOUT_CART'
          : 'UNRECOVERABLE_PRE_CHECKOUT_CART',
        `CART-${c.cartSessionId.slice(0, 10).toUpperCase()}`,
        'abandoned_cart',
        describeFlowCsv(clsEntry),
        c.stage,
        channels.join('+'),
        cartFullName,
        c.customer?.age || '',
        c.customer?.country || c.attribution?.ipCountry || '',
        c.customer?.whatsapp || '',
        c.customer?.email || '',
        c.totalHeadcount,
        venues,
        pkgs,
        (c.subtotalBaseCents / 100).toFixed(2),
        (c.feeCents / 100).toFixed(2),
        (c.totalCents / 100).toFixed(2),
        'not_applicable',
        '0.00',
        '',
        cur,
        presStr,
        0,
        '',
        '',
        c.lastValidationError || '',
        '-',
        '-',
        c.attribution?.firstLandingPath || '',
        (c.attribution?.addedFromPaths || []).join('; '),
        refLabel,
        c.createdAt,
        c.updatedAt,
        '0.00',
        '0.00',
        '0.00',
        '',
        '',
        '',
        '',
        '',
        '',
      ]
        .map(csvCell)
        .join(','),
    );
  }

  const filename = `nightlife-milan-crm-ecommerce-${new Date().toISOString().slice(0, 10)}.csv`;
  return new Response(csvRows.join('\n'), {
    headers: {
      'Cache-Control': 'private, no-store',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Content-Type': 'text/csv; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
