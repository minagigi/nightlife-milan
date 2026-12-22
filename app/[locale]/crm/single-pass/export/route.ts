import { cookies } from 'next/headers';
import { verifyActiveNodeCrmSession } from '@/lib/crmAuthVault';
import {
  formatSettlementMinorCurrency,
  isFeeLedgerEligibleOrder,
  resolveOrderFeeEarnings,
  resolveOrderVenuePayout,
} from '@/lib/crmFulfillment';
import { CRM_SESSION_COOKIE } from '@/lib/crmSession';
import { formatMinorCurrency } from '@/lib/single-pass/currency';
import { listAllOrdersStrict, readStripePayoutsSnapshot } from '@/lib/single-pass/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function csvCell(val: string | number | null | undefined): string {
  const raw = String(val ?? '');
  const isSafeSignedNumber = /^-?\d+(?:\.\d+)?$/.test(raw);
  const sanitized = !isSafeSignedNumber && /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${sanitized.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  const cookieStore = await cookies();
  const session = await verifyActiveNodeCrmSession(cookieStore.get(CRM_SESSION_COOKIE)?.value);
  if (!session) {
    return new Response('CRM authentication required', {
      status: 401,
      headers: { 'Cache-Control': 'private, no-store' },
    });
  }
  const url = new URL(request.url);
  const venueFilter = (url.searchParams.get('venue') || 'all').trim();
  const statusFilter = (url.searchParams.get('status') || 'all').trim();
  const vista = (url.searchParams.get('vista') || 'all').trim();

  const [orders, payoutsSnapshot] = await Promise.all([
    listAllOrdersStrict(1000),
    readStripePayoutsSnapshot().catch(() => null),
  ]);
  const filtered = orders.filter((o) => {
    if (vista === 'fees' && !isFeeLedgerEligibleOrder(o)) {
      return false;
    }
    if (venueFilter !== 'all' && !o.items.some((i) => i.venueId === venueFilter)) {
      return false;
    }
    if (statusFilter !== 'all' && o.status !== statusFilter) {
      return false;
    }
    return true;
  });

  const headers = [
    'Order ID',
    'Status',
    'Full Name',
    'Age',
    'Country',
    'Phone / WhatsApp',
    'Email',
    'Spoken Languages',
    'Headcount',
    'Venues',
    'Packages',
    'Base EUR',
    'Booking Fee Rate',
    'Booking Fee EUR',
    'Total EUR',
    'Venue Payout Status',
    'Venue Amount EUR',
    'Venue Paid At',
    'Dietary / Allergies',
    'Presentment Currency',
    'Presentment Total',
    'FX Rate',
    'First Landing Page',
    'Added From Pages',
    'Journey Trail',
    'Initial Referrer',
    'UTM Source',
    'UTM Campaign',
    'WhatsApp Group Status',
    'Payment Attempts',
    'Last Error Code',
    'Last Decline Code',
    'Last Error Message',
    'Created At',
    'Paid At',
    'Failed At',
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

  const rows = [
    headers.map(csvCell).join(','),
    ...filtered.map((o) => {
      const venues = Array.from(new Set(o.items.map((i) => i.venueName))).join('; ');
      const pkgs = o.items
        .map(
          (i) =>
            `${i.quantity}x ${i.venueName} - ${i.title}${i.dietaryChoice ? ` [${i.dietaryChoice}]` : ''}`,
        )
        .join(' | ');
      const headcount =
        typeof o.totalHeadcount === 'number' && o.totalHeadcount > 0
          ? o.totalHeadcount
          : o.items.reduce(
              (s, i) => s + (typeof i.totalGuests === 'number' ? i.totalGuests : i.quantity),
              0,
            );
      const cur = (o.presentmentCurrency || 'EUR').toUpperCase();
      const presStr = formatMinorCurrency(o.presentmentTotalMinor ?? o.totalCents, cur, 'en');
      const vp = resolveOrderVenuePayout(o);
      const fe = isFeeLedgerEligibleOrder(o) ? resolveOrderFeeEarnings(o, payoutsSnapshot) : null;

      return [
        o.id,
        o.status,
        o.customer.fullName,
        o.customer.age,
        o.customer.country || o.attribution?.ipCountry || '',
        o.customer.whatsapp,
        o.customer.email,
        o.customer.spokenLanguages.join('; '),
        headcount,
        venues,
        pkgs,
        (o.subtotalBaseCents / 100).toFixed(2),
        `${Math.round((o.feeRate ?? 0.20) * 100)}%`,
        (o.feeCents / 100).toFixed(2),
        (o.totalCents / 100).toFixed(2),
        vp.status,
        (vp.amountCents / 100).toFixed(2),
        vp.paidAt || '',
        o.customer.dietaryNotes || '',
        cur,
        presStr,
        o.fxRate ?? 1,
        o.attribution?.firstLandingPath || '',
        (o.attribution?.addedFromPaths || []).join('; '),
        (o.attribution?.journeyPaths || []).join(' -> '),
        o.attribution?.initialReferrer || '',
        o.attribution?.utmSource || '',
        o.attribution?.utmCampaign || '',
        o.whatsappGroupStatus,
        o.paymentAttempts || 0,
        o.lastPaymentError?.code || '',
        o.lastPaymentError?.declineCode || '',
        o.lastPaymentError?.message || '',
        o.createdAt,
        o.paidAt || '',
        o.failedAt || '',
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
        .join(',');
    }),
  ];

  const filename = `nightlife-milan-ecommerce-${new Date().toISOString().slice(0, 10)}.csv`;
  return new Response(rows.join('\n'), {
    headers: {
      'Cache-Control': 'private, no-store',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Content-Type': 'text/csv; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
