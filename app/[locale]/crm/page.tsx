import type { Metadata } from 'next';
import Link from '@/components/LocalizedLink';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Eye,
  KeyRound,
  LogOut,
  Mail,
  MessageCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingCart,
  Trash2,
  UserRoundCheck,
  Users,
  XCircle,
} from 'lucide-react';
import {
  UNRECOVERABLE_REASON_META,
  classifyEcommerceRecovery,
  readAbandonedRecoveryState,
  targetKeyForCart,
  targetKeyForOrder,
  type ClassifiedAbandonedEntry,
  type UnrecoverableReason,
} from '@/lib/crmAbandonedRecovery';
import { getCrmAuthCopy } from '@/lib/crmAuthCopy';
import { requireCrmServerSession } from '@/lib/crmAuthVault';
import { buildCustomer360List, listCustomerIndex } from '@/lib/crmCustomer360';
import {
  effectiveFulfillmentStatus,
  fulfillmentBadgeForOrder,
  isReservationOnlyOrder,
} from '@/lib/crmFulfillment';
import { customerIdForIdentity, customerIdForOrder } from '@/lib/crmIdentity';
import { formatOrderAmountForCustomer } from '@/lib/crmOperations';
import CrmFulfillmentBoard, { parseCoda } from '@/components/crm/CrmFulfillmentBoard';
import {
  CrmRecoveryFlow7dPanel,
  CrmRowRecoveryActions,
  CrmRowRecoveryStatusBox,
  CrmUnrecoverableBreakdownPanel,
} from '@/components/crm/CrmRecoverySections';
import { crmFilterOptions, filterCrmContacts, type CrmPermissionStatus } from '@/lib/crmModel';
import { crmStorageConfigured, readCrmDatabase } from '@/lib/crmStore';
import { isBlockedEmailRecipient } from '@/lib/emailTransport';
import { localePrefix } from '@/lib/i18n/locales';
import { createCartResumeToken, createOrderResumeToken } from '@/lib/single-pass/auth';
import {
  SINGLE_PASS_VENUES,
  VENUE_BY_ID,
  formatEurFromCents,
  resolveOrderChannels,
} from '@/lib/single-pass/catalog';
import { formatMinorCurrency } from '@/lib/single-pass/currency';
import { listAllCartDrafts, listAllOrders } from '@/lib/single-pass/store';
import { getStripeCredentialStatus } from '@/lib/single-pass/stripe';
import type { AbandonedCartRecord, SinglePassOrder } from '@/lib/single-pass/types';
import {
  deleteCrmCartDraftAction,
  deleteCrmOrderAction,
  reconcileCrmEcommerceAction,
  updateCrmOrderWhatsappGroupAction,
} from './actions';
import {
  confirmReservationDoneAction,
  rejectReservationAndRefundAction,
} from './customer/actions';

export const dynamic = 'force-dynamic';
export const maxDuration = 300;

export const metadata: Metadata = {
  title: 'CRM E-Commerce & Clienti | Nightlife Milan',
  robots: { index: false, follow: false, nocache: true },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

type VistaTab = 'ecommerce' | 'paid' | 'failed' | 'abandoned' | 'unrecoverable' | 'contacts';
type SubBucket =
  | 'all'
  | 'paid'
  | 'refunded'
  | 'failed'
  | 'abandoned_all'
  | 'abandoned_checkout'
  | 'abandoned_cart'
  | 'unrecoverable_all'
  | 'unrec_checkout'
  | 'unrec_cart'
  | `reason_${UnrecoverableReason}`;

type UnifiedEcommerceRow =
  | {
      kind: 'order';
      bucket: 'paid' | 'refunded' | 'failed' | 'abandoned_checkout' | 'unrecoverable_checkout';
      sortIso: string;
      channels: Array<'single-pass' | 'venue'>;
      order: SinglePassOrder;
      recoveryEntry?: ClassifiedAbandonedEntry;
    }
  | {
      kind: 'cart';
      bucket: 'abandoned_cart' | 'unrecoverable_cart';
      sortIso: string;
      channels: Array<'single-pass' | 'venue'>;
      cart: AbandonedCartRecord;
      recoveryEntry?: ClassifiedAbandonedEntry;
    };

function param(
  params: Record<string, string | string[] | undefined>,
  key: string,
  fallback = '',
): string {
  const value = params[key];
  return typeof value === 'string' ? value : fallback;
}

function formatDate(value: string | null | undefined): string {
  if (!value) return '-';
  try {
    return new Intl.DateTimeFormat('it-IT', {
      timeZone: 'Europe/Rome',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(value));
  } catch {
    return value.slice(0, 10);
  }
}

function formatDateTime(value: string | null | undefined): string {
  if (!value) return '-';
  try {
    return new Intl.DateTimeFormat('it-IT', {
      timeZone: 'Europe/Rome',
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(value));
  } catch {
    return value.slice(0, 16).replace('T', ' ');
  }
}

function cleanWhatsappDigits(raw: string | undefined | null): string {
  if (!raw) return '';
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.length === 10 && digits.startsWith('3')) {
    digits = `39${digits}`;
  }
  return digits.length >= 8 && digits.length <= 18 ? digits : '';
}

function computeOrderGuests(order: SinglePassOrder): number {
  if (typeof order.totalHeadcount === 'number' && order.totalHeadcount > 0) {
    return order.totalHeadcount;
  }
  return order.items.reduce(
    (sum, item) => sum + (typeof item.totalGuests === 'number' ? item.totalGuests : item.quantity),
    0,
  );
}

const permissionLabels: Record<CrmPermissionStatus, { label: string; color: string }> = {
  opted_in: { label: 'Marketing consentito', color: 'bg-emerald-400' },
  not_opted_in: { label: 'Solo transazionale', color: 'bg-[#EAE3D5]' },
  opted_out: { label: 'Disiscritto', color: 'bg-rose-400' },
};

function buildTabHref(
  crmPath: string,
  next: {
    vista?: VistaTab;
    sub?: SubBucket;
    channel?: string;
    venue?: string;
    q?: string;
  },
): string {
  const sp = new URLSearchParams();
  if (next.vista && next.vista !== 'ecommerce') sp.set('vista', next.vista);
  if (next.sub && next.sub !== 'all') sp.set('sub', next.sub);
  if (next.channel && next.channel !== 'all') sp.set('channel', next.channel);
  if (next.venue && next.venue !== 'all') sp.set('venue', next.venue);
  if (next.q) sp.set('q', next.q);
  const qs = sp.toString();
  return qs ? `${crmPath}?${qs}` : crmPath;
}

export default async function CrmPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: SearchParams;
}) {
  const [{ locale }, queryParams] = await Promise.all([params, searchParams]);
  await requireCrmServerSession(locale);

  const [database, allOrders, allCartDrafts, gatewayStatus, customerIndex, recoveryState] =
    await Promise.all([
      readCrmDatabase({ allowCachedFallbackOn5xx: true }),
      listAllOrders(1000),
      listAllCartDrafts(500),
      getStripeCredentialStatus(),
      listCustomerIndex(),
      readAbandonedRecoveryState(),
    ]);

  const authCopy = getCrmAuthCopy(locale);
  const crmPath = locale === 'en' ? '/crm' : `/${locale}/crm`;
  const siteOrigin = (process.env.APP_URL || 'https://nightlifemilan.com').replace(/\/+$/, '');
  const customers360 = buildCustomer360List(allOrders, allCartDrafts, customerIndex);
  const customerIdByOrder = new Map<string, string>();
  for (const c of customers360) for (const o of c.orders) customerIdByOrder.set(o.id, c.id);
  const coda = parseCoda(param(queryParams, 'coda'));
  const esito = param(queryParams, 'esito');

  if (coda !== 'tutti') {
    return (
      <main className="crm-shell c360 c360-page">
        <div className="c360-wrap">
          <header className="c360-row" style={{ justifyContent: 'space-between' }}>
            <h1 className="c360-display">CRM Nightlife Milan</h1>
            <a className="c360-btn c360-btn--ghost" href={crmPath}>
              Tutte le vendite e i contatti
            </a>
          </header>
          <CrmFulfillmentBoard orders={allOrders} customers={customers360} locale={locale} crmPath={crmPath} coda={coda} notice={esito} />
        </div>
      </main>
    );
  }

  const rawVista = param(queryParams, 'vista', 'ecommerce');
  const vista: VistaTab =
    rawVista === 'paid' ||
    rawVista === 'failed' ||
    rawVista === 'abandoned' ||
    rawVista === 'unrecoverable' ||
    rawVista === 'contacts'
      ? rawVista
      : 'ecommerce';

  const rawSub = param(queryParams, 'sub', 'all');
  const isReasonSub = (val: string): val is `reason_${UnrecoverableReason}` =>
    val.startsWith('reason_') &&
    Object.prototype.hasOwnProperty.call(UNRECOVERABLE_REASON_META, val.slice('reason_'.length));
  const sub: SubBucket =
    rawSub === 'paid' ||
    rawSub === 'refunded' ||
    rawSub === 'failed' ||
    rawSub === 'abandoned_all' ||
    rawSub === 'abandoned_checkout' ||
    rawSub === 'abandoned_cart' ||
    rawSub === 'unrecoverable_all' ||
    rawSub === 'unrec_checkout' ||
    rawSub === 'unrec_cart' ||
    isReasonSub(rawSub)
      ? rawSub
      : 'all';

  const channelFilter = param(queryParams, 'channel', 'all');
  const ecomVenueFilter = param(queryParams, 'venue', 'all');
  const query = param(queryParams, 'q');
  const syncBannerRaw = param(queryParams, 'sync');
  const flowRunBannerRaw = param(queryParams, 'flowrun');

  // Classify all e-commerce records across 100% of nightlifemilan.com
  const paidOrders = allOrders.filter((o) => o.status === 'paid');
  const refundedPaidOrders = allOrders.filter((o) => o.status === 'cancelled' && Boolean(o.paidAt));
  const failedOrders = allOrders.filter((o) => o.status === 'payment_failed');
  const abandonedCarts = allCartDrafts.filter(
    (c) => !c.convertedOrderId && !c.clearedAt && c.items.length > 0,
  );
  const recovery = classifyEcommerceRecovery({
    orders: allOrders,
    carts: abandonedCarts,
    crmDatabase: database,
    recoveryState,
  });

  const paidGrossCents = paidOrders.reduce((s, o) => s + o.totalCents, 0);
  const paidBaseCents = paidOrders.reduce((s, o) => s + o.subtotalBaseCents, 0);
  const paidFeeCents = paidOrders.reduce((s, o) => s + o.feeCents, 0);
  const paidGuests = paidOrders.reduce((s, o) => s + computeOrderGuests(o), 0);

  const failedAmountCents = failedOrders.reduce((s, o) => s + o.totalCents, 0);
  const failedAttemptsTotal = failedOrders.reduce(
    (s, o) => s + Math.max(1, o.paymentAttempts || 1),
    0,
  );

  const recoverableCount = recovery.metrics.recoverableCount;
  const recoverableCents = recovery.metrics.recoverableCents;
  const unrecoverableCount = recovery.metrics.unrecoverableCount;
  const unrecoverableCents = recovery.metrics.unrecoverableCents;

  const avgPaidOrderCents =
    paidOrders.length > 0 ? Math.round(paidGrossCents / paidOrders.length) : 0;
  const conversionPct =
    allOrders.length > 0 ? Math.round((paidOrders.length / allOrders.length) * 100) : 0;

  let singlePassRecordsCount = 0;
  let venueDirectRecordsCount = 0;
  for (const o of allOrders) {
    const ch = resolveOrderChannels(o.items);
    if (ch.includes('single-pass')) singlePassRecordsCount += 1;
    if (ch.includes('venue')) venueDirectRecordsCount += 1;
  }
  for (const c of abandonedCarts) {
    const ch = c.channels?.length ? c.channels : resolveOrderChannels(c.items);
    if (ch.includes('single-pass')) singlePassRecordsCount += 1;
    if (ch.includes('venue')) venueDirectRecordsCount += 1;
  }

  // Contacts CRM metrics & filtering (preserved 100% intact)
  const emailMarketing = param(queryParams, 'marketing', 'all') as CrmPermissionStatus | 'all';
  const contactVenue = param(queryParams, 'cvenue', 'all');
  const eventLocale = param(queryParams, 'language', 'all');
  const segment = param(queryParams, 'segment', 'all') as
    | 'all'
    | 'repeat'
    | 'single'
    | 'checked_in';
  const contacts = filterCrmContacts(database, {
    query: vista === 'contacts' ? query : '',
    emailMarketing,
    venue: contactVenue,
    locale: eventLocale,
    segment,
  });
  const options = crmFilterOptions(database);
  const allContacts = Object.values(database.contacts);
  const marketingReady = allContacts.filter(
    (contact) => contact.emailMarketing.status === 'opted_in',
  ).length;
  const repeatGuests = allContacts.filter((contact) => contact.stats.events >= 2).length;
  const checkedIn = allContacts.filter((contact) => contact.stats.checkIns > 0).length;
  const lastSync = database.syncRuns[0];

  const contactsExportParams = new URLSearchParams();
  if (vista === 'contacts' && query) contactsExportParams.set('q', query);
  if (contactVenue !== 'all') contactsExportParams.set('venue', contactVenue);
  if (eventLocale !== 'all') contactsExportParams.set('language', eventLocale);
  if (segment !== 'all') contactsExportParams.set('segment', segment);
  const contactsExportQs = contactsExportParams.toString();
  const contactsExportHref = `${crmPath}/export${contactsExportQs ? `?${contactsExportQs}` : ''}`;

  // Build unified e-commerce rows and apply active filters
  const unifiedRows: UnifiedEcommerceRow[] = [
    ...allOrders.map((order): UnifiedEcommerceRow => {
      const recoveryEntry = recovery.byTargetKey.get(targetKeyForOrder(order.id));
      const bucket =
        order.status === 'paid'
          ? 'paid'
          : order.status === 'cancelled' && Boolean(order.paidAt)
            ? 'refunded'
            : order.status === 'payment_failed'
              ? 'failed'
              : recoveryEntry?.recoverable
                ? 'abandoned_checkout'
                : 'unrecoverable_checkout';
      return {
        kind: 'order',
        bucket,
        sortIso: order.stripe?.refundedAt || order.paidAt || order.failedAt || order.updatedAt || order.createdAt,
        channels: resolveOrderChannels(order.items),
        order,
        recoveryEntry,
      };
    }),
    ...abandonedCarts.map((cart): UnifiedEcommerceRow => {
      const recoveryEntry = recovery.byTargetKey.get(targetKeyForCart(cart.cartSessionId));
      const bucket = recoveryEntry?.recoverable ? 'abandoned_cart' : 'unrecoverable_cart';
      return {
        kind: 'cart',
        bucket,
        sortIso: cart.updatedAt || cart.createdAt,
        channels: cart.channels?.length ? cart.channels : resolveOrderChannels(cart.items),
        cart,
        recoveryEntry,
      };
    }),
  ].sort((a, b) => b.sortIso.localeCompare(a.sortIso));

  const qLower = vista !== 'contacts' ? query.trim().toLowerCase() : '';
  const filteredEcommerceRows = unifiedRows.filter((row) => {
    if (vista === 'paid' && row.bucket !== 'paid') return false;
    if (vista === 'failed' && row.bucket !== 'failed') return false;
    if (vista === 'abandoned') {
      if (sub === 'abandoned_checkout' && row.bucket !== 'abandoned_checkout') return false;
      if (sub === 'abandoned_cart' && row.bucket !== 'abandoned_cart') return false;
      if (row.bucket !== 'abandoned_checkout' && row.bucket !== 'abandoned_cart') return false;
    } else if (vista === 'unrecoverable') {
      if (row.bucket !== 'unrecoverable_checkout' && row.bucket !== 'unrecoverable_cart') {
        return false;
      }
      if (sub === 'unrec_checkout' && row.bucket !== 'unrecoverable_checkout') return false;
      if (sub === 'unrec_cart' && row.bucket !== 'unrecoverable_cart') return false;
      if (sub.startsWith('reason_')) {
        const wantedReason = sub.slice('reason_'.length) as UnrecoverableReason;
        if (row.recoveryEntry?.unrecoverableReason !== wantedReason) return false;
      }
    } else if (vista === 'ecommerce') {
      if (sub === 'paid' && row.bucket !== 'paid') return false;
      if (sub === 'refunded' && row.bucket !== 'refunded') return false;
      if (sub === 'failed' && row.bucket !== 'failed') return false;
      if (
        sub === 'abandoned_all' &&
        row.bucket !== 'abandoned_checkout' &&
        row.bucket !== 'abandoned_cart'
      ) {
        return false;
      }
      if (sub === 'abandoned_checkout' && row.bucket !== 'abandoned_checkout') return false;
      if (sub === 'abandoned_cart' && row.bucket !== 'abandoned_cart') return false;
      if (
        sub === 'unrecoverable_all' &&
        row.bucket !== 'unrecoverable_checkout' &&
        row.bucket !== 'unrecoverable_cart'
      ) {
        return false;
      }
    }

    if (
      channelFilter !== 'all' &&
      !row.channels.includes(channelFilter as 'single-pass' | 'venue')
    ) {
      return false;
    }

    if (ecomVenueFilter !== 'all') {
      const items = row.kind === 'order' ? row.order.items : row.cart.items;
      if (!items.some((i) => i.venueId === ecomVenueFilter)) return false;
    }

    if (qLower) {
      if (row.kind === 'order') {
        const o = row.order;
        const hay = [
          o.id,
          o.customer.fullName,
          o.customer.email,
          o.customer.whatsapp,
          o.items.map((i) => `${i.venueName} ${i.title} ${i.skuId}`).join(' '),
          o.lastPaymentError?.code || '',
          o.lastPaymentError?.declineCode || '',
          o.lastPaymentError?.message || '',
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(qLower)) return false;
      } else {
        const c = row.cart;
        const hay = [
          c.cartSessionId,
          c.customer?.fullName || '',
          c.customer?.email || '',
          c.customer?.whatsapp || '',
          c.items.map((i) => `${i.venueName} ${i.title} ${i.skuId}`).join(' '),
          c.lastValidationError || '',
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
    }

    return true;
  });

  // Distinct venues present across orders/carts + catalog
  const ecomVenueOptions = Array.from(
    new Map<string, string>([
      ...SINGLE_PASS_VENUES.map((v): [string, string] => [v.id, v.name]),
      ...allOrders.flatMap((o) =>
        o.items.map((i): [string, string] => [
          i.venueId,
          i.venueName || VENUE_BY_ID[i.venueId]?.name || i.venueId,
        ]),
      ),
      ...abandonedCarts.flatMap((c) =>
        c.items.map((i): [string, string] => [
          i.venueId,
          i.venueName || VENUE_BY_ID[i.venueId]?.name || i.venueId,
        ]),
      ),
    ]).entries(),
  ).sort((a, b) => a[1].localeCompare(b[1]));

  const ecomExportParams = new URLSearchParams();
  if (vista !== 'ecommerce' && vista !== 'contacts') ecomExportParams.set('vista', vista);
  if (sub !== 'all') ecomExportParams.set('sub', sub);
  if (channelFilter !== 'all') ecomExportParams.set('channel', channelFilter);
  if (ecomVenueFilter !== 'all') ecomExportParams.set('venue', ecomVenueFilter);
  if (vista !== 'contacts' && query) ecomExportParams.set('q', query);
  const ecomExportQs = ecomExportParams.toString();
  const ecomExportHref = `${crmPath}/ecommerce-export${ecomExportQs ? `?${ecomExportQs}` : ''}`;

  let syncNotice: { tone: 'ok' | 'warn' | 'err'; text: string } | null = null;
  if (syncBannerRaw.startsWith('ok:')) {
    const [, scanned = '0', paid = '0', failed = '0', cancelled = '0', skipped = '0'] =
      syncBannerRaw.split(':');
    const skippedCount = Number(skipped) || 0;
    syncNotice = {
      tone: skippedCount > 0 ? 'warn' : 'ok',
      text:
        skippedCount > 0
          ? `Sincronizzazione completata su ${scanned} transazioni (${paid} nuovi pagati, ${failed} nuovi falliti, ${cancelled} annullati; ${skippedCount} voci saltate per errore temporaneo di lettura archivio).`
          : `Sincronizzazione gateway completata: ${scanned} transazioni verificate, ${paid} nuovi pagati, ${failed} nuovi falliti, ${cancelled} annullati.`,
    };
  } else if (syncBannerRaw.startsWith('err:')) {
    const parts = syncBannerRaw.split(':');
    const kind = parts.length >= 3 ? parts[1] : 'gateway';
    const detail = (parts.length >= 3 ? parts.slice(2).join(':') : syncBannerRaw.slice(4)).trim();
    syncNotice = {
      tone: 'err',
      text:
        kind === 'auth'
          ? `Autenticazione gateway pagamenti non riuscita (${detail}). Verifica la chiave in Analisi & Gateway.`
          : kind === 'storage'
            ? `Errore temporaneo dell'archivio cloud durante la sincronizzazione (${detail}). Riprova tra pochi secondi.`
            : `Errore temporaneo di connessione al gateway pagamenti (${detail}). Riprova tra pochi secondi.`,
    };
  }

  let flowNotice: { tone: 'ok' | 'warn'; text: string } | null = null;
  if (flowRunBannerRaw === 'locked') {
    flowNotice = {
      tone: 'warn',
      text: 'Un giro del Flow di recupero 7 giorni è già in esecuzione; attendi qualche secondo e aggiorna la pagina.',
    };
  } else if (flowRunBannerRaw.startsWith('ok:')) {
    const [, evalN = '0', dueN = '0', emN = '0', waN = '0', recN = '0', skipN = '0'] =
      flowRunBannerRaw.split(':');
    flowNotice = {
      tone: 'ok',
      text: `Giro Flow 7gg completato: ${evalN} recuperabili valutati (${dueN} dovuti ora) · ${emN} email inviate · ${waN} messaggi WhatsApp accodati · ${recN} nuovi ordini recuperati${Number(skipN) > 0 ? ` (${skipN} rinviati alla fascia diurna 10:00-19:30 o per limite anti-raffica)` : ''}.`,
    };
  }

  return (
    <main className="crm-shell min-h-screen bg-[#0c0d0f] px-3 py-8 text-white sm:px-6">
      <div className="mx-auto max-w-[1540px] space-y-6">
        {/* Top Header */}
        <header className="flex flex-col gap-5 border-b border-white/15 pb-6 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-emerald-300">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Area interna protetta · E-Commerce &amp; Clienti Nightlife Milan</span>
              <span className="border border-white/15 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-white/75">
                Gateway:{' '}
                {gatewayStatus.configured
                  ? `ATTIVO (${gatewayStatus.livemode ? 'LIVE' : 'TEST'})`
                  : 'NON CONFIGURATO'}
              </span>
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-[28px]">
              CRM E-Commerce &amp; Clienti Nightlife Milan
            </h1>
            <p className="mt-2 max-w-4xl text-sm text-white/60">
              Controllo unificato di tutti gli ordini pagati, pagamenti falliti, checkout non
              saldati e carrelli abbandonati pre-checkout su tutto il catalogo{' '}
              <span className="text-white/85">Single Pass</span>,{' '}
              <span className="text-white/85">Capodanno</span>,{' '}
              <span className="text-white/85">eventi speciali e locali</span>, insieme
              all&apos;anagrafica contatti.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <form action={reconcileCrmEcommerceAction}>
              <input type="hidden" name="locale" value={locale} />
              <input type="hidden" name="vista" value={vista} />
              <button
                type="submit"
                className="inline-flex h-10 shrink-0 items-center gap-1.5 border border-[#E8C068]/60 bg-[#E8C068] px-4 text-xs font-semibold uppercase tracking-wider text-[#050505] hover:bg-[#f2cf7e]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Sincronizza Pagamenti
              </button>
            </form>

            <a
              href={ecomExportHref}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 border border-white/25 bg-white px-4 text-xs font-semibold uppercase tracking-wider text-[#050505] hover:bg-emerald-300"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Esporta CSV E-Commerce
            </a>

            <Link
              href={`${crmPath}/single-pass`}
              className="inline-flex h-10 shrink-0 items-center border border-emerald-400/50 bg-emerald-950/40 px-3.5 text-xs font-bold uppercase tracking-wider text-emerald-200 hover:bg-emerald-900/50"
            >
              Analisi &amp; Gateway →
            </Link>

            <a
              href={`${crmPath}/credentials`}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 border border-white/25 bg-white/10 px-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/20"
            >
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
              {authCopy.headerCredentialsBtn}
            </a>

            <form action="/api/crm/logout" method="post">
              <input type="hidden" name="locale" value={locale} />
              <button
                type="submit"
                className="inline-flex h-10 shrink-0 items-center gap-1.5 border border-white/25 bg-transparent px-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/15"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                {authCopy.headerLogoutBtn}
              </button>
            </form>
          </div>
        </header>

        <CrmFulfillmentBoard orders={allOrders} customers={customers360} locale={locale} crmPath={crmPath} coda={coda} notice={esito} />

        {!crmStorageConfigured() && (
          <div className="border border-[#F6F1E7]/30 bg-[#0B0A09] px-4 py-3 text-sm text-[#EAE3D5]">
            Archivio CRM locale in memoria: configura BLOB_READ_WRITE_TOKEN per la persistenza cloud.
          </div>
        )}

        {syncNotice && (
          <div
            className={`flex items-center gap-2.5 border px-4 py-3 text-sm font-medium ${
              syncNotice.tone === 'ok'
                ? 'border-emerald-400/50 bg-emerald-950/40 text-emerald-100'
                : syncNotice.tone === 'warn'
                  ? 'border-amber-300/50 bg-amber-950/40 text-amber-100'
                  : 'border-rose-400/50 bg-rose-950/40 text-rose-100'
            }`}
          >
            {syncNotice.tone === 'ok' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
            ) : (
              <AlertTriangle
                className={`h-4 w-4 shrink-0 ${
                  syncNotice.tone === 'warn' ? 'text-amber-300' : 'text-rose-300'
                }`}
                aria-hidden="true"
              />
            )}
            <span>{syncNotice.text}</span>
          </div>
        )}

        {flowNotice && (
          <div
            className={`flex items-center gap-2.5 border px-4 py-3 text-sm font-medium ${
              flowNotice.tone === 'ok'
                ? 'border-emerald-400/50 bg-emerald-950/40 text-emerald-100'
                : 'border-amber-300/50 bg-amber-950/40 text-amber-100'
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
            <span>{flowNotice.text}</span>
          </div>
        )}

        {/* 7 Executive KPI Cards */}
        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          <Link
            href={buildTabHref(crmPath, { vista: 'paid' })}
            className="block border border-emerald-400/30 bg-emerald-950/20 p-4 transition hover:border-emerald-300"
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              Ordini Pagati
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-white">{paidOrders.length}</p>
            <p className="mt-1 font-mono text-xs text-emerald-200">
              {formatEurFromCents(paidGrossCents, 'it')} · {paidGuests} ospiti
            </p>
            <p className="mt-0.5 text-[11px] text-white/45">
              Base {formatEurFromCents(paidBaseCents, 'it')} + Fee{' '}
              {formatEurFromCents(paidFeeCents, 'it')}
            </p>
          </Link>

          <Link
            href={buildTabHref(crmPath, { vista: 'failed' })}
            className="block border border-rose-400/35 bg-rose-950/20 p-4 transition hover:border-rose-300"
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-rose-300">
              Pagamenti Falliti
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-white">{failedOrders.length}</p>
            <p className="mt-1 font-mono text-xs text-rose-200">
              {formatEurFromCents(failedAmountCents, 'it')} rifiutati
            </p>
            <p className="mt-0.5 text-[11px] text-white/45">
              {failedAttemptsTotal} tentativi registrati
            </p>
          </Link>

          <Link
            href={buildTabHref(crmPath, { vista: 'abandoned' })}
            className="block border border-amber-300/35 bg-amber-950/20 p-4 transition hover:border-amber-200"
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              Abbandonati Recuperabili
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-white">{recoverableCount}</p>
            <p className="mt-1 font-mono text-xs text-amber-200">
              {formatEurFromCents(recoverableCents, 'it')} entro 7gg
            </p>
            <p className="mt-0.5 text-[11px] text-white/55">
              {recovery.metrics.activeFlowsCount} nel Flow Email+WA ·{' '}
              {recovery.metrics.recoveredViaFlowCount} recuperati
            </p>
          </Link>

          <Link
            href={buildTabHref(crmPath, { vista: 'unrecoverable' })}
            className="block border border-zinc-400/35 bg-zinc-900/45 p-4 transition hover:border-zinc-200"
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-300">
              Checkout Non Recuperabili
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-white">{unrecoverableCount}</p>
            <p className="mt-1 font-mono text-xs text-zinc-300">
              {formatEurFromCents(unrecoverableCents, 'it')} isolati
            </p>
            <p className="mt-0.5 text-[11px] text-white/45">
              {recovery.metrics.unrecoverableCheckoutsCount} checkout ·{' '}
              {recovery.metrics.unrecoverableCartsCount} carrelli
            </p>
          </Link>

          <div className="border border-white/12 bg-white/[0.025] p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/55">
              Scontrino &amp; Resa
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-white">
              {formatEurFromCents(avgPaidOrderCents, 'it')}
            </p>
            <p className="mt-1 font-mono text-xs text-white/75">
              Conversione ordini: {conversionPct}%
            </p>
            <p className="mt-0.5 text-[11px] text-white/45">
              Su {allOrders.length} ordini inviati
            </p>
          </div>

          <div className="border border-white/12 bg-white/[0.025] p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/55">
              Canali E-Commerce
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-[#E8C068]">
              {singlePassRecordsCount} SP · {venueDirectRecordsCount} Eventi
            </p>
            <p className="mt-1 text-xs text-white/70">Single Pass + Schede Locali</p>
            <p className="mt-0.5 text-[11px] text-white/45">100% catalogo Nightlife Milan</p>
          </div>

          <Link
            href={buildTabHref(crmPath, { vista: 'contacts' })}
            className="block border border-white/15 bg-white/[0.025] p-4 transition hover:border-white/40"
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/55">
              Anagrafica Contatti
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-white">{allContacts.length}</p>
            <p className="mt-1 text-xs text-emerald-300">{marketingReady} marketing attivo</p>
            <p className="mt-0.5 text-[11px] text-white/45">
              {repeatGuests} abituali · {checkedIn} check-in
            </p>
          </Link>
        </section>

        {/* Primary Navigation Tabs */}
        <nav
          aria-label="Sezioni CRM"
          className="flex flex-wrap items-center gap-2 border-b border-white/15 pb-4"
        >
          {(
            [
              {
                key: 'ecommerce' as const,
                label: `Tutto l'E-Commerce (${unifiedRows.length})`,
              },
              {
                key: 'paid' as const,
                label: `Ordini Pagati (${paidOrders.length})`,
              },
              {
                key: 'failed' as const,
                label: `Pagamenti Falliti (${failedOrders.length})`,
              },
              {
                key: 'abandoned' as const,
                label: `Abbandonati Recuperabili (${recoverableCount})`,
              },
              {
                key: 'unrecoverable' as const,
                label: `Checkout Non Recuperabili (${unrecoverableCount})`,
              },
              {
                key: 'contacts' as const,
                label: `Anagrafica Contatti Eventi (${allContacts.length})`,
              },
            ] as const
          ).map((tab) => {
            const active = vista === tab.key;
            return (
              <Link
                key={tab.key}
                href={buildTabHref(crmPath, {
                  vista: tab.key,
                  channel: tab.key === 'contacts' ? undefined : channelFilter,
                  venue: tab.key === 'contacts' ? undefined : ecomVenueFilter,
                })}
                className={`inline-flex h-10 items-center px-4 text-xs font-semibold uppercase tracking-wider transition ${
                  active
                    ? 'bg-[#E8C068] text-[#050505]'
                    : 'border border-white/20 bg-white/[0.03] text-white/80 hover:border-white/45 hover:text-white'
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>

        {vista !== 'contacts' ? (
          <>
            {vista === 'abandoned' && (
              <CrmRecoveryFlow7dPanel
                recovery={recovery}
                recoveryState={recoveryState}
                locale={locale}
                vista={vista}
              />
            )}

            {vista === 'unrecoverable' && (
              <CrmUnrecoverableBreakdownPanel
                recovery={recovery}
                crmPath={crmPath}
                activeSub={sub}
                channelFilter={channelFilter}
                venueFilter={ecomVenueFilter}
                query={query}
              />
            )}

            {/* Sub-filter Pills for E-Commerce / Abandoned / Unrecoverable */}
            {(vista === 'ecommerce' || vista === 'abandoned' || vista === 'unrecoverable') && (
              <div className="flex flex-wrap items-center gap-2">
                {(vista === 'ecommerce'
                  ? ([
                      { id: 'all' as const, label: `Tutti (${unifiedRows.length})` },
                      { id: 'paid' as const, label: `Pagati (${paidOrders.length})` },
                      ...(refundedPaidOrders.length > 0
                        ? [{ id: 'refunded' as const, label: `Rimborsati (${refundedPaidOrders.length})` }]
                        : []),
                      { id: 'failed' as const, label: `Falliti (${failedOrders.length})` },
                      {
                        id: 'abandoned_all' as const,
                        label: `Abbandonati Recuperabili (${recoverableCount})`,
                      },
                      {
                        id: 'abandoned_checkout' as const,
                        label: `Checkout Recuperabili (${recovery.metrics.recoverableCheckoutsCount})`,
                      },
                      {
                        id: 'abandoned_cart' as const,
                        label: `Carrelli Recuperabili (${recovery.metrics.recoverableCartsCount})`,
                      },
                      {
                        id: 'unrecoverable_all' as const,
                        label: `Non Recuperabili (${unrecoverableCount})`,
                      },
                    ])
                  : vista === 'abandoned'
                    ? ([
                        {
                          id: 'all',
                          label: `Tutti i Recuperabili (${recoverableCount})`,
                        },
                        {
                          id: 'abandoned_checkout',
                          label: `Checkout Inviati (${recovery.metrics.recoverableCheckoutsCount})`,
                        },
                        {
                          id: 'abandoned_cart',
                          label: `Carrelli Pre-Checkout (${recovery.metrics.recoverableCartsCount})`,
                        },
                      ] as const)
                    : ([
                        {
                          id: 'all',
                          label: `Tutti i Non Recuperabili (${unrecoverableCount})`,
                        },
                        {
                          id: 'unrec_checkout',
                          label: `Checkout Non Saldati (${recovery.metrics.unrecoverableCheckoutsCount})`,
                        },
                        {
                          id: 'unrec_cart',
                          label: `Carrelli Pre-Checkout (${recovery.metrics.unrecoverableCartsCount})`,
                        },
                      ] as const)
                ).map((pill) => {
                  const activePill = sub === pill.id;
                  return (
                    <Link
                      key={pill.id}
                      href={buildTabHref(crmPath, {
                        vista,
                        sub: pill.id,
                        channel: channelFilter,
                        venue: ecomVenueFilter,
                        q: query,
                      })}
                      className={`inline-flex h-8 items-center px-3 text-xs font-bold transition ${
                        activePill
                          ? 'bg-white text-[#050505]'
                          : 'border border-white/15 bg-white/[0.02] text-white/70 hover:border-white/35 hover:text-white'
                      }`}
                    >
                      {pill.label}
                    </Link>
                  );
                })}
              </div>
            )}

            {/* E-Commerce Filter Bar */}
            <section className="border border-white/12 bg-white/[0.02] p-4">
              <form
                method="get"
                className="grid gap-3 md:grid-cols-2 xl:grid-cols-[minmax(260px,1.6fr)_minmax(200px,1fr)_minmax(220px,1fr)_auto_auto]"
              >
                {vista !== 'ecommerce' && <input type="hidden" name="vista" value={vista} />}
                {sub !== 'all' && <input type="hidden" name="sub" value={sub} />}

                <label className="text-xs text-white/60">
                  Cerca ordine, cliente, telefono, SKU o codice rifiuto
                  <input
                    type="search"
                    name="q"
                    defaultValue={query}
                    placeholder="Es. NLM-SP, Rossi, +39..., insufficient_funds, Just Me"
                    className="mt-1 h-10 w-full border border-white/20 bg-black/40 px-3 text-sm text-white outline-none focus:border-[#E8C068]"
                  />
                </label>

                <label className="text-xs text-white/60">
                  Canale E-Commerce
                  <select
                    name="channel"
                    defaultValue={channelFilter}
                    className="mt-1 h-10 w-full border border-white/20 bg-[#17191c] px-3 text-sm text-white outline-none focus:border-[#E8C068]"
                  >
                    <option value="all">Tutto l&apos;e-commerce Nightlife Milan</option>
                    <option value="single-pass">Storefront Single Pass (/single-pass)</option>
                    <option value="venue">Schede Evento, Capodanno &amp; Locali</option>
                  </select>
                </label>

                <label className="text-xs text-white/60">
                  Locale / Evento
                  <select
                    name="venue"
                    defaultValue={ecomVenueFilter}
                    className="mt-1 h-10 w-full border border-white/20 bg-[#17191c] px-3 text-sm text-white outline-none focus:border-[#E8C068]"
                  >
                    <option value="all">Tutti i locali e gli eventi</option>
                    {ecomVenueOptions.map(([vId, vName]) => (
                      <option key={vId} value={vId}>
                        {vName}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="submit"
                  className="mt-auto inline-flex h-10 items-center justify-center gap-2 bg-[#E8C068] px-5 text-xs font-semibold uppercase tracking-wider text-[#050505] hover:bg-[#f2cf7e]"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Filtra ({filteredEcommerceRows.length})
                </button>

                <Link
                  href={buildTabHref(crmPath, { vista })}
                  className="mt-auto inline-flex h-10 items-center justify-center border border-white/20 px-4 text-xs font-bold uppercase tracking-wider text-white/75 hover:border-white hover:text-white"
                >
                  Azzera
                </Link>
              </form>
            </section>

            {/* Unified Operational E-Commerce Table */}
            <section className="overflow-x-auto border border-white/15">
              <table className="w-full min-w-[1280px] text-left text-xs">
                <thead className="bg-white/[0.04] text-[11px] uppercase tracking-wider text-white/55">
                  <tr>
                    <th className="p-3 font-semibold">Stato / Codice / Data</th>
                    <th className="p-3 font-semibold">Cliente &amp; Contatti</th>
                    <th className="p-3 font-semibold">Canale, Prodotti &amp; Ospiti</th>
                    <th className="p-3 font-semibold">Dettaglio Pagamento / Abbandono</th>
                    <th className="p-3 text-right font-semibold">Importo &amp; Valuta</th>
                    <th className="p-3 font-semibold">Azioni &amp; Recupero Rapido</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filteredEcommerceRows.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-12 text-center text-sm text-white/50">
                        Nessun ordine o carrello presente per i filtri selezionati. Non appena un
                        visitatore aggiunge prodotti al carrello, avvia il checkout, riceve un
                        rifiuto carta o completa il pagamento, comparirà automaticamente qui.
                      </td>
                    </tr>
                  ) : (
                    filteredEcommerceRows.map((row) => {
                      if (row.kind === 'order') {
                        const o = row.order;
                        const guests = computeOrderGuests(o);
                        const cur = (o.presentmentCurrency || 'EUR').toUpperCase();
                        const presMinor = o.presentmentTotalMinor ?? o.totalCents;
                        const waDigits = cleanWhatsappDigits(o.customer.whatsapp);
                        const orderLp = localePrefix(o.locale || 'it');
                        const resumeToken = createOrderResumeToken(o.id, o.customer.email);
                        const recoveryUrl = `${siteOrigin}${orderLp}/checkout?order=${encodeURIComponent(o.id)}&rt=${encodeURIComponent(resumeToken)}`;
                        const pkgSummaryShort = o.items
                          .map((i) => `${i.venueName} (${i.title} x${i.quantity})`)
                          .join(', ');

                        const waText =
                          row.bucket === 'paid'
                            ? `Ciao ${o.customer.fullName}, confermiamo il tuo ordine ${o.id} su Nightlife Milan (${pkgSummaryShort}). Per qualsiasi esigenza siamo a tua disposizione.`
                            : row.bucket === 'failed'
                              ? `Ciao ${o.customer.fullName}, abbiamo visto che il pagamento per il tuo ordine ${o.id} (${pkgSummaryShort}) su Nightlife Milan non e andato a buon fine. Puoi completarlo subito in sicurezza da qui: ${recoveryUrl}`
                              : `Ciao ${o.customer.fullName}, i tuoi posti per ${pkgSummaryShort} (ordine ${o.id}) su Nightlife Milan sono pronti per la conferma. Puoi completare il pagamento da qui: ${recoveryUrl}`;

                        const fStatus = effectiveFulfillmentStatus(o);
                        const isResOnly = isReservationOnlyOrder(o);
                        const fBadge = fulfillmentBadgeForOrder(o, fStatus);
                        const custId = customerIdByOrder.get(o.id) || customerIdForOrder(o);

                        const badgeConfig =
                          row.bucket === 'paid'
                            ? {
                                label: 'ORDINE PAGATO',
                                cls: 'bg-emerald-400 text-[#050505]',
                              }
                            : row.bucket === 'refunded'
                              ? fStatus === 'rifiutata_location'
                                ? {
                                    label: 'RIFIUTATA LOCATION · RIMBORSATO',
                                    cls: 'bg-rose-300 text-[#050505]',
                                  }
                                : {
                                    label: 'ORDINE RIMBORSATO',
                                    cls: 'bg-zinc-300 text-[#050505]',
                                  }
                              : row.bucket === 'failed'
                                ? {
                                    label: 'PAGAMENTO FALLITO',
                                    cls: 'bg-rose-400 text-[#050505]',
                                  }
                                : row.bucket === 'unrecoverable_checkout'
                                  ? {
                                      label: 'CHECKOUT NON RECUPERABILE',
                                      cls: 'bg-zinc-400 text-[#050505]',
                                    }
                                  : {
                                      label:
                                        o.status === 'expired'
                                          ? 'CHECKOUT SCADUTO · RECUPERABILE'
                                          : 'CHECKOUT ABBANDONATO · RECUPERABILE',
                                      cls: 'bg-amber-300 text-[#050505]',
                                    };
                        const realOrderEmail = isBlockedEmailRecipient(o.customer.email)
                          ? o.fulfillment?.rejectionEmailTo && !isBlockedEmailRecipient(o.fulfillment.rejectionEmailTo)
                            ? o.fulfillment.rejectionEmailTo
                            : ''
                          : o.customer.email;

                        return (
                          <tr key={`ord-${o.id}`} className="hover:bg-white/[0.025]">
                            {/* Col 1: Status & ID */}
                            <td className="p-3 align-top">
                              <span
                                className={`inline-block px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${badgeConfig.cls}`}
                              >
                                {badgeConfig.label}
                              </span>
                              {(row.bucket === 'paid' || row.bucket === 'refunded') && isResOnly && (
                                <span className="mt-1 block w-fit border border-[#E8C068]/60 bg-[#E8C068]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#E8C068]">
                                  Sola prenotazione
                                </span>
                              )}
                              {fStatus === 'prenotazione_confermata' && (
                                <span className="mt-1 block w-fit bg-emerald-300 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#050505]">
                                  ✓ Lavoro fatto
                                </span>
                              )}
                              {fBadge && row.bucket === 'paid' && fStatus !== 'prenotazione_confermata' && (
                                <p className="mt-1 text-[11px] font-semibold text-amber-200">
                                  {fBadge.label}
                                </p>
                              )}
                              <p className="mt-2 font-mono text-xs font-bold text-white">{o.id}</p>
                              <p className="font-mono text-[10px] text-white/50">
                                PIN: {o.accessPin}
                              </p>
                              <p className="mt-1 font-mono text-[11px] text-white/55">
                                Creato: {formatDateTime(o.createdAt)}
                              </p>
                              {o.paidAt && (
                                <p className="font-mono text-[11px] text-emerald-300">
                                  Pagato: {formatDateTime(o.paidAt)}
                                </p>
                              )}
                              {o.stripe?.refundedAt && (
                                <p className="font-mono text-[11px] text-rose-300">
                                  Rimborsato: {formatDateTime(o.stripe.refundedAt)}
                                </p>
                              )}
                              {o.failedAt && row.bucket !== 'paid' && row.bucket !== 'refunded' && (
                                <p className="font-mono text-[11px] text-rose-300">
                                  Fallito: {formatDateTime(o.failedAt)}
                                </p>
                              )}
                            </td>

                            {/* Col 2: Customer */}
                            <td className="p-3 align-top">
                              <p className="font-semibold text-white">
                                {o.customer.fullName}
                                {o.customer.age ? ` · ${o.customer.age} anni` : ''}
                              </p>
                              {custId && (
                                <a
                                  href={`${crmPath}/customer/${custId}#ordine-${o.id}`}
                                  className="mt-1 inline-flex min-h-[32px] items-center border border-[#E8C068]/70 px-2 text-[12px] font-bold text-[#E8C068] hover:bg-[#E8C068] hover:text-[#050505]"
                                >
                                  Scheda cliente 360 →
                                </a>
                              )}
                              <p className="mt-0.5 font-mono text-emerald-300">
                                {o.customer.whatsapp}
                              </p>
                              <p className="text-white/80">
                                {realOrderEmail || (
                                  <span className="text-white/40">Email non fornita</span>
                                )}
                              </p>
                              <p className="mt-1 text-[11px] text-white/50">
                                {o.customer.country || o.attribution?.ipCountry || '-'} ·{' '}
                                {o.customer.spokenLanguages.join(', ')}
                              </p>
                            </td>

                            {/* Col 3: Channels & Items */}
                            <td className="max-w-[290px] p-3 align-top">
                              <div className="mb-1.5 flex flex-wrap gap-1">
                                {row.channels.map((ch) => (
                                  <span
                                    key={ch}
                                    className="border border-white/20 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-white"
                                  >
                                    {ch === 'single-pass' ? 'Single Pass' : 'Scheda Evento / Locale'}
                                  </span>
                                ))}
                                <span className="bg-white/15 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                                  {guests} ospiti
                                </span>
                              </div>
                              <ul className="space-y-1 text-white/85">
                                {o.items.map((item) => (
                                  <li key={`${o.id}-${item.skuId}-${item.channel || 'v'}`}>
                                    <strong>{item.venueName}</strong>: {item.title} × {item.quantity}
                                    {item.dietaryChoice ? (
                                      <span className="block text-[10px] text-amber-200">
                                        Menu/Scelta: {item.dietaryChoice}
                                      </span>
                                    ) : null}
                                  </li>
                                ))}
                              </ul>
                              {o.customer.dietaryNotes && (
                                <p className="mt-1.5 border-t border-white/10 pt-1 text-[11px] text-amber-200">
                                  Note alimentari: {o.customer.dietaryNotes}
                                </p>
                              )}
                            </td>

                            {/* Col 4: Diagnostic / Attribution / Email Confirmation */}
                            <td className="max-w-[300px] p-3 align-top space-y-2">
                              {row.bucket !== 'paid' && row.bucket !== 'refunded' && (
                                <CrmRowRecoveryStatusBox entry={row.recoveryEntry} />
                              )}
                              {o.lastPaymentError && row.bucket !== 'paid' && row.bucket !== 'refunded' && (
                                <div className="border border-rose-400/50 bg-rose-950/45 p-2.5 text-rose-100">
                                  <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase text-rose-200">
                                    <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                    Rifiuto ({o.paymentAttempts || 1} tentativ
                                    {(o.paymentAttempts || 1) === 1 ? 'o' : 'i'})
                                  </p>
                                  {(o.lastPaymentError.declineCode || o.lastPaymentError.code) && (
                                    <p className="mt-1 font-mono text-[11px] font-bold text-white">
                                      Codice:{' '}
                                      {o.lastPaymentError.declineCode || o.lastPaymentError.code}
                                    </p>
                                  )}
                                  <p className="mt-0.5 text-[11px] leading-snug text-rose-100">
                                    {o.lastPaymentError.message}
                                  </p>
                                </div>
                              )}

                              {row.bucket === 'paid' && fStatus === 'prenotazione_confermata' && (
                                <div className="border border-emerald-300/50 bg-emerald-950/45 p-2 text-[11px] text-emerald-100">
                                  <p className="font-semibold text-emerald-200">
                                    ✓ Prenotazione confermata al locale ({formatDateTime(o.fulfillment?.confirmedDoneAt)})
                                  </p>
                                  <p className="mt-0.5 text-[10px] text-emerald-200/80">
                                    Nessuna notifica inviata al cliente finale
                                  </p>
                                </div>
                              )}

                              {row.bucket === 'refunded' && (
                                <div className="border border-rose-400/45 bg-rose-950/35 p-2.5 text-[11px] text-rose-100 space-y-1">
                                  <p className="font-semibold text-rose-200">
                                    {fStatus === 'rifiutata_location'
                                      ? `Location ha rifiutato · Rimborsati ${formatEurFromCents(o.stripe?.refundedCents || o.totalCents, 'it')}`
                                      : `Ordine rimborsato (${formatEurFromCents(o.stripe?.refundedCents || o.totalCents, 'it')})`}
                                  </p>
                                  {fStatus === 'rifiutata_location' && (
                                    <p className="text-[10px] text-rose-100/85">
                                      {o.fulfillment?.rejectionEmailSentAt
                                        ? `Email rifiuto inviata a ${o.fulfillment.rejectionEmailTo || realOrderEmail || 'cliente'} (${formatDateTime(o.fulfillment.rejectionEmailSentAt)})`
                                        : `Email rifiuto NON ancora inviata${o.fulfillment?.rejectionEmailError ? `: ${o.fulfillment.rejectionEmailError}` : ''}`}
                                    </p>
                                  )}
                                </div>
                              )}

                              {row.bucket === 'paid' && (
                                <div className="border border-emerald-400/30 bg-emerald-950/30 p-2 text-[11px]">
                                  <p className="font-semibold text-emerald-200">
                                    {o.confirmationEmailSentAt?.startsWith('skipped')
                                      ? 'Vendita Stripe esterna: conferma gestita dal Concierge'
                                      : o.confirmationEmailSentAt
                                      ? `Email conferma inviata (${formatDateTime(o.confirmationEmailSentAt)})`
                                      : o.emailDeliveryError
                                        ? `Errore email: ${o.emailDeliveryError}`
                                        : 'Email conferma in coda'}
                                  </p>
                                </div>
                              )}

                              <div className="font-mono text-[11px] text-white/65 space-y-0.5">
                                <p className="truncate" title={o.attribution?.firstLandingPath || '-'}>
                                  <span className="text-white/40">Ingresso:</span>{' '}
                                  {o.attribution?.firstLandingPath || '-'}
                                </p>
                                <p
                                  className="truncate"
                                  title={o.attribution?.addedFromPaths?.join(', ') || '-'}
                                >
                                  <span className="text-white/40">Da pagina:</span>{' '}
                                  {o.attribution?.addedFromPaths?.join(', ') || '-'}
                                </p>
                                <p>
                                  <span className="text-white/40">Fonte:</span>{' '}
                                  {o.attribution?.utmSource
                                    ? `${o.attribution.utmSource}${o.attribution.utmCampaign ? ` / ${o.attribution.utmCampaign}` : ''}`
                                    : o.attribution?.initialReferrer || 'diretto'}
                                </p>
                              </div>
                            </td>

                            {/* Col 5: Money */}
                            <td className="whitespace-nowrap p-3 text-right align-top font-mono">
                              <p className="text-sm font-bold text-white">
                                {formatEurFromCents(o.totalCents, 'it')}
                              </p>
                              <p className="text-[11px] text-white/55">
                                {formatEurFromCents(o.subtotalBaseCents, 'it')} +{' '}
                                {formatEurFromCents(o.feeCents, 'it')} fee
                              </p>
                              {cur !== 'EUR' && (
                                <p className="mt-1 text-xs font-bold text-[#E8C068]">
                                  {formatMinorCurrency(presMinor, cur, 'en')} ({cur})
                                </p>
                              )}
                            </td>

                            {/* Col 6: Recovery & Admin Actions */}
                            <td className="p-3 align-top space-y-2">
                              <div className="flex flex-wrap items-center gap-1.5">
                                {waDigits && (
                                  <a
                                    href={`https://wa.me/${waDigits}?text=${encodeURIComponent(waText)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-8 items-center gap-1.5 bg-[#25D366] px-3 text-[11px] font-semibold uppercase tracking-wider text-[#050505] hover:brightness-105"
                                  >
                                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                    {row.bucket === 'paid' ? 'WhatsApp' : 'Recupera WA'}
                                  </a>
                                )}
                                {realOrderEmail && (
                                  <a
                                    href={`mailto:${realOrderEmail}?subject=${encodeURIComponent(`Ordine ${o.id} - Nightlife Milan`)}`}
                                    className="inline-flex h-8 items-center gap-1 border border-white/25 bg-white/10 px-2.5 text-[11px] font-bold text-white hover:bg-white/20"
                                  >
                                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                                    Email
                                  </a>
                                )}
                              </div>

                              {row.bucket !== 'paid' && row.bucket !== 'refunded' && (
                                <CrmRowRecoveryActions entry={row.recoveryEntry} locale={locale} />
                              )}

                              {row.bucket === 'paid' && isResOnly && fStatus === 'da_acquistare' && (
                                <div className="space-y-2 border border-[#E8C068]/45 bg-[#E8C068]/10 p-2.5">
                                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#E8C068]">
                                    Sola prenotazione al locale
                                  </p>
                                  <form action={confirmReservationDoneAction}>
                                    <input type="hidden" name="customerId" value={custId} />
                                    <input type="hidden" name="locale" value={locale} />
                                    <input type="hidden" name="orderId" value={o.id} />
                                    <input type="hidden" name="originView" value="paid_table" />
                                    <input type="hidden" name="vista" value={vista} />
                                    <input type="hidden" name="sub" value={sub} />
                                    <button
                                      type="submit"
                                      className="inline-flex min-h-[34px] w-full items-center justify-center gap-1.5 bg-emerald-400 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#050505] hover:bg-emerald-300"
                                    >
                                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                      Conferma lavoro fatto
                                    </button>
                                  </form>
                                  <p className="text-[10px] text-white/70">
                                    Nessuna notifica viene inviata al cliente finale.
                                  </p>
                                  <details className="border-t border-white/15 pt-1.5">
                                    <summary className="cursor-pointer select-none text-[11px] font-semibold text-rose-300 hover:text-rose-200">
                                      ✕ Location ha rifiutato · Rimborsa + Email
                                    </summary>
                                    <form
                                      action={rejectReservationAndRefundAction}
                                      className="mt-2 space-y-2 border border-rose-400/45 bg-rose-950/45 p-2.5 text-[11px] text-white"
                                    >
                                      <input type="hidden" name="customerId" value={custId} />
                                      <input type="hidden" name="locale" value={locale} />
                                      <input type="hidden" name="orderId" value={o.id} />
                                      <input type="hidden" name="originView" value="paid_table" />
                                      <input type="hidden" name="vista" value={vista} />
                                      <input type="hidden" name="sub" value={sub} />
                                      <p className="text-[10px] text-rose-100">
                                        Rimborsa {formatOrderAmountForCustomer(o)} e invia l&apos;email di rifiuto prenotazione.
                                      </p>
                                      <input
                                        type="email"
                                        name="customerEmail"
                                        required
                                        defaultValue={realOrderEmail}
                                        placeholder="Email cliente obbligatoria"
                                        aria-label={`Email cliente per ${o.id}`}
                                        className="h-8 w-full border border-white/25 bg-black/60 px-2 text-xs text-white"
                                      />
                                      <input
                                        type="text"
                                        name="reasonNote"
                                        placeholder="Nota interna (facoltativa)"
                                        aria-label={`Nota interna rifiuto per ${o.id}`}
                                        className="h-8 w-full border border-white/20 bg-black/40 px-2 text-xs text-white"
                                      />
                                      <button
                                        type="submit"
                                        className="inline-flex min-h-[34px] w-full items-center justify-center bg-rose-400 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#050505] hover:bg-rose-300"
                                      >
                                        Conferma rifiuto e rimborsa
                                      </button>
                                    </form>
                                  </details>
                                </div>
                              )}

                              {fStatus === 'rifiutata_location' && !o.fulfillment?.rejectionEmailSentAt && (
                                <form
                                  action={rejectReservationAndRefundAction}
                                  className="space-y-1.5 border border-rose-400/50 bg-rose-950/45 p-2.5"
                                >
                                  <input type="hidden" name="customerId" value={custId} />
                                  <input type="hidden" name="locale" value={locale} />
                                  <input type="hidden" name="orderId" value={o.id} />
                                  <input type="hidden" name="originView" value="paid_table" />
                                  <input type="hidden" name="vista" value={vista} />
                                  <input type="hidden" name="sub" value={sub} />
                                  <p className="text-[10px] font-semibold text-rose-200">
                                    Rimborso eseguito · Reinvia email rifiuto
                                  </p>
                                  <input
                                    type="email"
                                    name="customerEmail"
                                    required
                                    defaultValue={realOrderEmail}
                                    placeholder="Email cliente"
                                    aria-label={`Email cliente reinvio per ${o.id}`}
                                    className="h-8 w-full border border-white/25 bg-black/60 px-2 text-xs text-white"
                                  />
                                  <button
                                    type="submit"
                                    className="inline-flex min-h-[32px] w-full items-center justify-center bg-rose-400 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#050505] hover:bg-rose-300"
                                  >
                                    Reinvia email rifiuto al cliente
                                  </button>
                                </form>
                              )}

                              {row.bucket === 'paid' && (
                                <form
                                  action={updateCrmOrderWhatsappGroupAction}
                                  className="flex flex-wrap items-center gap-1 pt-1"
                                >
                                  <input type="hidden" name="orderId" value={o.id} />
                                  <input type="hidden" name="locale" value={locale} />
                                  <select
                                    name="whatsappGroupStatus"
                                    defaultValue={o.whatsappGroupStatus}
                                    aria-label="Stato gruppo WhatsApp"
                                    className="h-7 border border-white/20 bg-[#17191c] px-1.5 text-[11px] text-white"
                                  >
                                    <option value="scheduled_dec_20">Gruppo 20/12</option>
                                    <option value="invited">Invitato</option>
                                    <option value="active">Attivo</option>
                                  </select>
                                  <input
                                    type="url"
                                    name="whatsappGroupInviteUrl"
                                    defaultValue={o.whatsappGroupInviteUrl || ''}
                                    placeholder="https://chat.whatsapp.com/..."
                                    aria-label="Link invito gruppo WhatsApp"
                                    className="h-7 w-32 border border-white/20 bg-black/40 px-2 text-[11px] text-white"
                                  />
                                  <button
                                    type="submit"
                                    className="inline-flex h-7 items-center gap-1 bg-white px-2 text-[10px] font-semibold uppercase text-[#050505] hover:bg-emerald-300"
                                  >
                                    <Users className="h-3 w-3" aria-hidden="true" />
                                    Salva
                                  </button>
                                </form>
                              )}

                              {row.bucket !== 'paid' ? (
                                <form action={deleteCrmOrderAction}>
                                  <input type="hidden" name="orderId" value={o.id} />
                                  <input type="hidden" name="locale" value={locale} />
                                  <button
                                    type="submit"
                                    className="inline-flex h-7 items-center gap-1 border border-rose-400/40 bg-rose-950/30 px-2.5 text-[10px] font-bold uppercase tracking-wider text-rose-200 hover:bg-rose-900/50"
                                  >
                                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                                    Elimina
                                  </button>
                                </form>
                              ) : (
                                <details className="text-[10px] text-white/50">
                                  <summary className="cursor-pointer select-none hover:text-rose-300">
                                    Opzioni cancellazione
                                  </summary>
                                  <form
                                    action={deleteCrmOrderAction}
                                    className="mt-1.5 flex items-center gap-1"
                                  >
                                    <input type="hidden" name="orderId" value={o.id} />
                                    <input type="hidden" name="locale" value={locale} />
                                    <input
                                      type="text"
                                      name="confirmPaid"
                                      placeholder="Scrivi ELIMINA"
                                      aria-label="Scrivi ELIMINA per confermare"
                                      className="h-7 w-28 border border-rose-400/40 bg-black/50 px-2 text-[10px] text-white"
                                    />
                                    <button
                                      type="submit"
                                      className="h-7 border border-rose-400/50 bg-rose-950/50 px-2 text-[10px] font-bold uppercase text-rose-200 hover:bg-rose-900"
                                    >
                                      Conferma
                                    </button>
                                  </form>
                                </details>
                              )}
                            </td>
                          </tr>
                        );
                      }

                      // Pre-checkout Abandoned Cart Row
                      const c = row.cart;
                      const cur = (c.presentmentCurrency || 'EUR').toUpperCase();
                      const presMinor = c.presentmentTotalMinor ?? c.totalCents;
                      const waDigits = cleanWhatsappDigits(c.customer?.whatsapp);
                      const cartLp = localePrefix(c.locale || 'it');
                      const cartResumeTok = createCartResumeToken(c.cartSessionId);
                      const cartCheckoutUrl = `${siteOrigin}${cartLp}/checkout?cart=${encodeURIComponent(c.cartSessionId)}&ct=${encodeURIComponent(cartResumeTok)}`;
                      const shortCartCode = `CART-${c.cartSessionId.slice(0, 8).toUpperCase()}`;
                      const pkgSummaryShort = c.items
                        .map((i) => `${i.venueName} (${i.title} x${i.quantity})`)
                        .join(', ');
                      const guestName = c.customer?.fullName || '';
                      const waCartText = `${guestName ? `Ciao ${guestName}, ` : 'Ciao, '}abbiamo visto il tuo carrello su Nightlife Milan per ${pkgSummaryShort}. Se hai bisogno di supporto o vuoi completare la prenotazione puoi riprendere da qui: ${cartCheckoutUrl}`;
                      const isUnrecCart = row.bucket === 'unrecoverable_cart';

                      return (
                        <tr key={`cart-${c.cartSessionId}`} className="hover:bg-white/[0.025]">
                          <td className="p-3 align-top">
                            <span
                              className={`inline-block px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                                isUnrecCart
                                  ? 'bg-zinc-400 text-[#050505]'
                                  : 'bg-[#E8C068] text-[#050505]'
                              }`}
                            >
                              {isUnrecCart
                                ? 'CARRELLO NON RECUPERABILE'
                                : 'CARRELLO RECUPERABILE'}
                            </span>
                            <p className="mt-2 font-mono text-xs font-bold text-white">
                              {shortCartCode}
                            </p>
                            <p className="mt-1 font-mono text-[11px] text-white/55">
                              Iniziato: {formatDateTime(c.createdAt)}
                            </p>
                            <p className="font-mono text-[11px] text-[#E8C068]">
                              Ultimo agg.: {formatDateTime(c.updatedAt)}
                            </p>
                          </td>

                          <td className="p-3 align-top">
                            {c.customer?.fullName || c.customer?.email || c.customer?.whatsapp ? (
                              <>
                                <p className="font-semibold text-white">
                                  {c.customer.fullName || 'Nome non inserito'}
                                  {c.customer.age ? ` · ${c.customer.age} anni` : ''}
                                </p>
                                {c.customer.whatsapp && (
                                  <p className="mt-0.5 font-mono text-emerald-300">
                                    {c.customer.whatsapp}
                                  </p>
                                )}
                                {c.customer.email && (
                                  <p className="text-white/80">{c.customer.email}</p>
                                )}
                              </>
                            ) : (
                              <p className="font-medium text-white/70">
                                Visitatore pre-checkout (contatti non ancora inseriti)
                              </p>
                            )}
                            <p className="mt-1 text-[11px] text-white/50">
                              {c.customer?.country ||
                                [c.attribution?.ipCity, c.attribution?.ipCountry]
                                  .filter(Boolean)
                                  .join(', ') ||
                                '-'}{' '}
                              · {c.attribution?.deviceType === 'mobile' ? 'Smartphone' : 'Desktop'}
                            </p>
                          </td>

                          <td className="max-w-[290px] p-3 align-top">
                            <div className="mb-1.5 flex flex-wrap gap-1">
                              {row.channels.map((ch) => (
                                <span
                                  key={ch}
                                  className="border border-white/20 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-white"
                                >
                                  {ch === 'single-pass' ? 'Single Pass' : 'Scheda Evento / Locale'}
                                </span>
                              ))}
                              <span className="bg-white/15 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                                {c.totalHeadcount} ospiti
                              </span>
                            </div>
                            <ul className="space-y-1 text-white/85">
                              {c.items.map((item) => (
                                <li
                                  key={`${c.cartSessionId}-${item.skuId}-${item.channel || 'v'}`}
                                >
                                  <strong>{item.venueName}</strong>: {item.title} × {item.quantity}
                                </li>
                              ))}
                            </ul>
                          </td>

                          <td className="max-w-[300px] p-3 align-top space-y-2">
                            <CrmRowRecoveryStatusBox entry={row.recoveryEntry} />
                            <div className="border border-[#E8C068]/45 bg-[#E8C068]/10 p-2.5 text-amber-100">
                              <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase text-[#E8C068]">
                                <ShoppingCart className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                {c.stage === 'checkout_form'
                                  ? 'Modulo checkout iniziato (non inviato)'
                                  : 'Prodotti nel carrello (prima del checkout)'}
                              </p>
                              {c.lastValidationError && (
                                <p className="mt-1 text-[11px] leading-snug text-amber-100">
                                  Blocco compilazione: {c.lastValidationError}
                                </p>
                              )}
                            </div>

                            <div className="font-mono text-[11px] text-white/65 space-y-0.5">
                              <p className="truncate" title={c.attribution?.firstLandingPath || '-'}>
                                <span className="text-white/40">Ingresso:</span>{' '}
                                {c.attribution?.firstLandingPath || '-'}
                              </p>
                              <p
                                className="truncate"
                                title={c.attribution?.addedFromPaths?.join(', ') || '-'}
                              >
                                <span className="text-white/40">Da pagina:</span>{' '}
                                {c.attribution?.addedFromPaths?.join(', ') || '-'}
                              </p>
                              <p>
                                <span className="text-white/40">Fonte:</span>{' '}
                                {c.attribution?.utmSource
                                  ? `${c.attribution.utmSource}${c.attribution.utmCampaign ? ` / ${c.attribution.utmCampaign}` : ''}`
                                  : c.attribution?.initialReferrer || 'diretto'}
                              </p>
                            </div>
                          </td>

                          <td className="whitespace-nowrap p-3 text-right align-top font-mono">
                            <p className="text-sm font-bold text-white">
                              {formatEurFromCents(c.totalCents, 'it')}
                            </p>
                            <p className="text-[11px] text-white/55">
                              {formatEurFromCents(c.subtotalBaseCents, 'it')} +{' '}
                              {formatEurFromCents(c.feeCents, 'it')} fee
                            </p>
                            {cur !== 'EUR' && (
                              <p className="mt-1 text-xs font-bold text-[#E8C068]">
                                {formatMinorCurrency(presMinor, cur, 'en')} ({cur})
                              </p>
                            )}
                          </td>

                          <td className="p-3 align-top space-y-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {waDigits ? (
                                <a
                                  href={`https://wa.me/${waDigits}?text=${encodeURIComponent(waCartText)}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex h-8 items-center gap-1.5 bg-[#25D366] px-3 text-[11px] font-semibold uppercase tracking-wider text-[#050505] hover:brightness-105"
                                >
                                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                  Recupera WA
                                </a>
                              ) : (
                                <span className="text-[11px] text-white/40">
                                  In attesa recapito
                                </span>
                              )}
                              {c.customer?.email && !isBlockedEmailRecipient(c.customer.email) && (
                                <a
                                  href={`mailto:${c.customer.email}?subject=${encodeURIComponent('La tua prenotazione su Nightlife Milan')}`}
                                  className="inline-flex h-8 items-center gap-1 border border-white/25 bg-white/10 px-2.5 text-[11px] font-bold text-white hover:bg-white/20"
                                >
                                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                                  Email
                                </a>
                              )}
                            </div>

                            <CrmRowRecoveryActions entry={row.recoveryEntry} locale={locale} />

                            <form action={deleteCrmCartDraftAction}>
                              <input
                                type="hidden"
                                name="cartSessionId"
                                value={c.cartSessionId}
                              />
                              <input type="hidden" name="locale" value={locale} />
                              <button
                                type="submit"
                                className="inline-flex h-7 items-center gap-1 border border-rose-400/40 bg-rose-950/30 px-2.5 text-[10px] font-bold uppercase tracking-wider text-rose-200 hover:bg-rose-900/50"
                              >
                                <Trash2 className="h-3 w-3" aria-hidden="true" />
                                Elimina Bozza
                              </button>
                            </form>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </section>
          </>
        ) : (
          /* Existing Contacts Directory Tab (100% preserved) */
          <>
            <section className="border border-white/12 bg-white/[0.02] p-4">
              <form
                method="get"
                className="grid gap-3 md:grid-cols-2 xl:grid-cols-[minmax(260px,1.5fr)_repeat(4,minmax(150px,1fr))_auto_auto]"
              >
                <input type="hidden" name="vista" value="contacts" />
                <label className="text-xs text-white/55">
                  Cerca contatto
                  <input
                    type="search"
                    name="q"
                    defaultValue={query}
                    placeholder="Nome, email, telefono, locale"
                    className="mt-1 h-10 w-full border border-white/15 bg-black/30 px-3 text-sm text-white outline-none focus:border-emerald-300"
                  />
                </label>
                <label className="text-xs text-white/55">
                  Contattabilità
                  <select
                    name="marketing"
                    defaultValue={emailMarketing}
                    className="mt-1 h-10 w-full border border-white/15 bg-[#17191c] px-3 text-sm outline-none focus:border-emerald-300"
                  >
                    <option value="all">Tutti</option>
                    <option value="opted_in">Marketing consentito</option>
                    <option value="not_opted_in">Solo transazionale</option>
                    <option value="opted_out">Disiscritti</option>
                  </select>
                </label>
                <label className="text-xs text-white/55">
                  Locale
                  <select
                    name="cvenue"
                    defaultValue={contactVenue}
                    className="mt-1 h-10 w-full border border-white/15 bg-[#17191c] px-3 text-sm outline-none focus:border-emerald-300"
                  >
                    <option value="all">Tutti i locali</option>
                    {options.venues.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-xs text-white/55">
                  Lingua evento
                  <select
                    name="language"
                    defaultValue={eventLocale}
                    className="mt-1 h-10 w-full border border-white/15 bg-[#17191c] px-3 text-sm outline-none focus:border-emerald-300"
                  >
                    <option value="all">Tutte le lingue</option>
                    {options.locales.map((option) => (
                      <option key={option} value={option}>
                        {option.toUpperCase()}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-xs text-white/55">
                  Segmento
                  <select
                    name="segment"
                    defaultValue={segment}
                    className="mt-1 h-10 w-full border border-white/15 bg-[#17191c] px-3 text-sm outline-none focus:border-emerald-300"
                  >
                    <option value="all">Tutti</option>
                    <option value="repeat">Clienti abituali</option>
                    <option value="single">Un solo evento</option>
                    <option value="checked_in">Con check-in</option>
                  </select>
                </label>
                <button
                  type="submit"
                  className="mt-auto inline-flex h-10 items-center justify-center gap-2 border border-emerald-300/50 px-4 text-sm text-emerald-200 hover:bg-emerald-300/10"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Filtra
                </button>
                <Link
                  href={`${crmPath}?vista=contacts`}
                  className="mt-auto inline-flex h-10 items-center justify-center px-3 text-sm text-white/60 hover:text-white"
                >
                  Azzera
                </Link>
              </form>
            </section>

            <div className="flex flex-col gap-3 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
              <span>
                {contacts.length} contatti (ultima sincronizzazione Eventbrite:{' '}
                {lastSync ? formatDate(lastSync.completedAt) : 'mai'})
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <span>I dati personali non vengono inclusi negli analytics pubblici.</span>
                <a
                  href={contactsExportHref}
                  className="inline-flex h-9 items-center gap-2 border border-white/20 px-3 text-white/80 hover:border-emerald-300/50 hover:text-emerald-200"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Esporta contatti con consenso
                </a>
              </div>
            </div>

            <section className="overflow-x-auto border-y border-white/10">
              <table className="w-full min-w-[1120px] text-left text-sm">
                <thead className="bg-white/[0.03] text-[11px] uppercase text-white/45">
                  <tr>
                    <th className="px-3 py-3 font-medium">Cliente</th>
                    <th className="px-3 py-3 font-medium">Contattabilità</th>
                    <th className="px-3 py-3 font-medium">Ultimo evento</th>
                    <th className="px-3 py-3 text-right font-medium">Eventi</th>
                    <th className="px-3 py-3 text-right font-medium">Biglietti</th>
                    <th className="px-3 py-3 font-medium">Locali</th>
                    <th className="px-3 py-3 font-medium">Lingue</th>
                    <th className="px-3 py-3 text-right font-medium">Azioni</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-3 py-12 text-center text-white/45">
                        Nessun contatto corrisponde ai filtri.
                      </td>
                    </tr>
                  ) : (
                    contacts.map((contact) => {
                      const permission = permissionLabels[contact.emailMarketing.status];
                      return (
                        <tr
                          key={contact.id}
                          className="border-t border-white/[0.06] hover:bg-white/[0.025]"
                        >
                          <td className="px-3 py-3">
                            <div className="font-medium text-white">{contact.name}</div>
                            <div className="mt-0.5 text-xs text-white/50">
                              {contact.email || 'Email non disponibile'}
                            </div>
                            {contact.phone && (
                              <div className="text-xs text-white/40">{contact.phone}</div>
                            )}
                          </td>
                          <td className="px-3 py-3">
                            <span className="inline-flex items-center gap-2 text-xs text-white/75">
                              <span
                                className={`h-2 w-2 ${permission.color}`}
                                aria-hidden="true"
                              />
                              {permission.label}
                            </span>
                          </td>
                          <td className="px-3 py-3 text-white/70">
                            {formatDate(contact.stats.lastEventAt)}
                          </td>
                          <td className="px-3 py-3 text-right tabular-nums">
                            {contact.stats.events}
                          </td>
                          <td className="px-3 py-3 text-right tabular-nums">
                            {contact.stats.tickets}
                          </td>
                          <td className="max-w-[240px] px-3 py-3 text-xs text-white/60">
                            {contact.stats.venues.join(', ') || '-'}
                          </td>
                          <td className="px-3 py-3 text-xs uppercase text-white/60">
                            {contact.stats.locales.join(', ') || '-'}
                          </td>
                          <td className="px-3 py-3">
                            <div className="flex justify-end gap-1">
                              {contact.email && contact.emailMarketing.status === 'opted_in' && (
                                <a
                                  href={`mailto:${contact.email}`}
                                  title="Scrivi una email"
                                  className="grid h-8 w-8 place-items-center border border-white/15 text-white/65 hover:border-emerald-300/50 hover:text-emerald-200"
                                >
                                  <Mail className="h-4 w-4" aria-hidden="true" />
                                </a>
                              )}
                              <a
                                href={`${crmPath}/customer/${customerIdForIdentity(contact.email, contact.phone, contact.id)}`}
                                title="Apri scheda cliente 360"
                                className="inline-flex h-8 items-center border border-[#E8C068]/70 px-2 text-[11px] font-bold text-[#E8C068] hover:bg-[#E8C068] hover:text-[#050505]"
                              >
                                360°
                              </a>
                              <Link
                                href={`${crmPath}/contact/${contact.id}`}
                                title="Storico Eventbrite"
                                className="grid h-8 w-8 place-items-center border border-white/15 text-white/65 hover:border-white/35 hover:text-white"
                              >
                                <Eye className="h-4 w-4" aria-hidden="true" />
                              </Link>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </section>
          </>
        )}

        <footer className="flex flex-col gap-2 border-t border-white/10 pt-5 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <span className="inline-flex items-center gap-2">
            <UserRoundCheck className="h-4 w-4" aria-hidden="true" />
            E-commerce completo Nightlife Milan (Ordini Pagati, Pagamenti Falliti, Carrelli
            Abbandonati &amp; Contatti).
          </span>
          <span>Archivio cifrato · Vercel Blob privato</span>
        </footer>
      </div>
    </main>
  );
}
