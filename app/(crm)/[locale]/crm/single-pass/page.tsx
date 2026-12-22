import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  KeyRound,
  LogOut,
  RefreshCw,
  Trash2,
  Users,
} from 'lucide-react';
import {
  classifyEcommerceRecovery,
  isHiddenUnrecoverableCart,
  isHiddenUnrecoverableOrder,
  readAbandonedRecoveryState,
} from '@/lib/crmAbandonedRecovery';
import { getCrmAuthCopy } from '@/lib/crmAuthCopy';
import { requireCrmServerSession } from '@/lib/crmAuthVault';
import { loadContactBlocks } from '@/lib/crmConsent';
import { loadNoMergeTokens } from '@/lib/crmCustomer360';
import { paginateRows, parsePageParam } from '@/lib/crmListParams';
import { readCrmDatabase } from '@/lib/crmStore';
import {
  allocateOrderVenuePayoutItems,
  effectiveOrderAgencyFeeCents,
  resolveOrderVenuePayout,
  summarizeVenuePayouts,
} from '@/lib/crmVenuePayout';
import { summarizeFeeEarnings } from '@/lib/crmFeeEarnings';
import { computeTotalProfit, summarizePrCommissions } from '@/lib/crmPrCommissions';
import { readPrCommissionState } from '@/lib/crmPrCommissionsStore';
import CrmSubmitButton from '@/components/crm/CrmSubmitButton';
import CrmNav from '@/components/crm/CrmNav';
import CrmUnreadNotice from '@/components/crm/CrmUnreadNotice';
import CrmUrlCleaner from '@/components/crm/CrmUrlCleaner';
import { localePrefix } from '@/lib/i18n/locales';
import { SINGLE_PASS_VENUES, formatEurFromCents } from '@/lib/single-pass/catalog';
import { formatMinorCurrency } from '@/lib/single-pass/currency';
import { listAllCartDrafts, listAllOrdersDetailed, readStripePayoutsSnapshot } from '@/lib/single-pass/store';
import { getStripeCredentialStatus } from '@/lib/single-pass/stripe';
import {
  deleteOrderAction,
  saveStripeVaultAction,
  syncWebhookAction,
  updateOrderWhatsappGroupAction,
} from './actions';

export const metadata: Metadata = {
  title: 'CRM E-Commerce & Single Pass Analytics | Nightlife Milan',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

type BreakdownRow = {
  key: string;
  venueName: string;
  skuTitle: string;
  ordersCount: number;
  unitsSold: number;
  headcount: number;
  revenueCents: number;
  toPayVenueCents: number;
  paidVenueCents: number;
};

type FlowCountRow = {
  label: string;
  orders: number;
  paid: number;
  revenueCents: number;
};

/** Stato dell'ordine in parole, mai il codice interno. */
const ORDER_STATUS_LABELS: Record<string, string> = {
  paid: 'Pagato',
  payment_failed: 'Pagamento fallito',
  awaiting_payment: 'In attesa di pagamento',
  cancelled: 'Annullato',
  expired: 'Scaduto',
};

/** Testo mostrato per ogni valore di ?esito= scritto dalle azioni di questa pagina. */
const ESITO_MESSAGES: Record<string, { tone: 'ok' | 'warn'; text: string }> = {
  'ordine-eliminato': { tone: 'ok', text: 'Ordine eliminato.' },
  'elimina-serve-conferma': {
    tone: 'warn',
    text: 'Niente è stato eliminato: per un ordine pagato o rimborsato apri «Opzioni cancellazione», scrivi ELIMINA e conferma.',
  },
  'elimina-non-trovato': {
    tone: 'warn',
    text: 'Niente è stato eliminato: l\'ordine non è stato trovato o non è leggibile in questo momento. Se compare ancora in lista riprova tra poco.',
  },
  'gruppo-whatsapp-salvato': { tone: 'ok', text: 'Gruppo WhatsApp aggiornato.' },
  'gruppo-whatsapp-link-scartato': {
    tone: 'warn',
    text: 'Stato del gruppo WhatsApp salvato, ma il link non è stato accettato: deve iniziare con https://chat.whatsapp.com/ oppure https://wa.me/.',
  },
};

export default async function CrmSinglePassPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ locale }, sp] = await Promise.all([params, searchParams]);
  await requireCrmServerSession(locale);
  const [
    { orders: allOrders, unread: unreadOrders },
    allCartDrafts,
    gatewayStatus,
    database,
    recoveryState,
    noMergeTokens,
    contactBlocks,
    payoutsSnapshot,
    prCommissionState,
  ] = await Promise.all([
    listAllOrdersDetailed(1000),
    listAllCartDrafts(500),
    getStripeCredentialStatus(),
    readCrmDatabase({ allowCachedFallbackOn5xx: true }),
    readAbandonedRecoveryState(),
    loadNoMergeTokens(),
    loadContactBlocks().catch(() => null),
    readStripePayoutsSnapshot().catch(() => null),
    readPrCommissionState(),
  ]);
  const authCopy = getCrmAuthCopy(locale);

  const lp = localePrefix(locale);
  const venueFilter = typeof sp.venue === 'string' ? sp.venue : 'all';
  const statusFilter = typeof sp.status === 'string' ? sp.status : 'all';
  const pageParam = parsePageParam(typeof sp.p === 'string' ? sp.p : '');
  const esitoMessage = typeof sp.esito === 'string' ? ESITO_MESSAGES[sp.esito] || null : null;
  const pagePath = `${locale === 'en' ? '/crm' : `/${locale}/crm`}/single-pass`;
  const hrefForPage = (page: number): string => {
    const qs = new URLSearchParams();
    if (venueFilter !== 'all') qs.set('venue', venueFilter);
    if (statusFilter !== 'all') qs.set('status', statusFilter);
    if (page > 1) qs.set('p', String(page));
    const text = qs.toString();
    return text ? `${pagePath}?${text}` : pagePath;
  };
  const ordersCapped = allOrders.length >= 1000;
  const cartsCapped = allCartDrafts.length >= 500;

  const activeCartDrafts = allCartDrafts.filter(
    (c) => !c.convertedOrderId && !c.clearedAt && c.items.length > 0,
  );
  const recovery = classifyEcommerceRecovery({
    orders: allOrders,
    carts: activeCartDrafts,
    crmDatabase: database,
    recoveryState,
    contactBlocks,
    noMergeTokens,
  });
  const visibleOrders = allOrders.filter((o) => !isHiddenUnrecoverableOrder(o, recovery));
  const visibleCartDrafts = activeCartDrafts.filter((c) => !isHiddenUnrecoverableCart(c, recovery));

  const filtered = visibleOrders.filter((o) => {
    if (venueFilter !== 'all' && !o.items.some((i) => i.venueId === venueFilter)) {
      return false;
    }
    if (statusFilter !== 'all' && o.status !== statusFilter) {
      return false;
    }
    return true;
  });

  const paidOrders = filtered.filter((o) => o.status === 'paid');
  const failedOrders = filtered.filter((o) => o.status === 'payment_failed');
  // Abbandonati recuperabili come nella lista CRM: i non recuperabili restano archiviati ma non visibili.
  const pendingOrders = filtered.filter(
    (o) =>
      o.status === 'awaiting_payment' ||
      o.status === 'expired' ||
      (o.status === 'cancelled' && !o.paidAt),
  );
  const filteredCartDrafts = visibleCartDrafts.filter(
    (c) => venueFilter === 'all' || c.items.some((i) => i.venueId === venueFilter),
  );
  const ordersPage = paginateRows(filtered, pageParam);
  const currentHref = hrefForPage(ordersPage.page);
  const pagerBtn =
    'inline-flex min-h-[44px] items-center border border-white/20 px-4 text-xs font-semibold uppercase tracking-wider text-white/80 hover:border-white/50 hover:text-white';
  const pager =
    ordersPage.total === 0 ? null : (
      <nav
        aria-label="Pagine ordini"
        className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/60"
      >
        <span>
          Ordini: {ordersPage.from}-{ordersPage.to} di {ordersPage.total}
          {ordersPage.pageCount > 1 ? ` · pagina ${ordersPage.page} di ${ordersPage.pageCount}` : ''}
        </span>
        {ordersPage.pageCount > 1 && (
          <span className="flex flex-wrap gap-2">
            {ordersPage.page > 1 ? (
              <a className={pagerBtn} href={hrefForPage(ordersPage.page - 1)} rel="prev">
                ← Precedenti
              </a>
            ) : null}
            {ordersPage.page < ordersPage.pageCount ? (
              <a className={pagerBtn} href={hrefForPage(ordersPage.page + 1)} rel="next">
                Successivi →
              </a>
            ) : null}
          </span>
        )}
      </nav>
    );

  const grossEurCents = paidOrders.reduce((s, o) => s + o.totalCents, 0);
  const venueSummary = summarizeVenuePayouts(paidOrders);
  const feeSummary = summarizeFeeEarnings(filtered, payoutsSnapshot);
  const totalProfit = computeTotalProfit(feeSummary, summarizePrCommissions(filtered, prCommissionState));
  const feeEurCents = feeSummary.totalGrossAgencyFeeEurCents;
  const totalConfirmedPeople = paidOrders.reduce(
    (s, o) =>
      s +
      (typeof o.totalHeadcount === 'number' && o.totalHeadcount > 0
        ? o.totalHeadcount
        : o.items.reduce((acc, it) => acc + (typeof it.totalGuests === 'number' ? it.totalGuests : it.quantity), 0)),
    0,
  );
  const totalAllPeople = filtered.reduce(
    (s, o) =>
      s +
      (typeof o.totalHeadcount === 'number' && o.totalHeadcount > 0
        ? o.totalHeadcount
        : o.items.reduce((acc, it) => acc + (typeof it.totalGuests === 'number' ? it.totalGuests : it.quantity), 0)),
    0,
  );

  // Breakdown "Chi ha acquistato cosa" per Locale & Pacchetto
  const productMap = new Map<string, BreakdownRow>();
  for (const o of paidOrders) {
    const seenOrderKeys = new Set<string>();
    const allocatedItems = allocateOrderVenuePayoutItems(o);
    for (let idx = 0; idx < o.items.length; idx += 1) {
      const item = o.items[idx];
      const alloc = allocatedItems[idx];
      const effVenueName = alloc?.venueName || item.venueName;
      const k = `${effVenueName}::${item.title}`;
      const existing = productMap.get(k) || {
        key: k,
        venueName: effVenueName,
        skuTitle: item.title,
        ordersCount: 0,
        unitsSold: 0,
        headcount: 0,
        revenueCents: 0,
        toPayVenueCents: 0,
        paidVenueCents: 0,
      };
      if (!seenOrderKeys.has(k)) {
        existing.ordersCount += 1;
        seenOrderKeys.add(k);
      }
      existing.unitsSold += item.quantity;
      existing.headcount += typeof item.totalGuests === 'number' ? item.totalGuests : item.quantity;
      existing.revenueCents += item.lineTotalCents;
      if (alloc) {
        if (alloc.status === 'to_pay') existing.toPayVenueCents += alloc.amountCents;
        else if (alloc.status === 'paid') existing.paidVenueCents += alloc.amountCents;
      }
      productMap.set(k, existing);
    }
  }
  const productRows = Array.from(productMap.values()).sort(
    (a, b) => b.revenueCents - a.revenueCents,
  );

  // Attribution breakdown: Source pages where item was added, Landing pages, Referrers/UTM
  const addFlowStat = (
    map: Map<string, FlowCountRow>,
    rawLabel: string,
    o: (typeof filtered)[number],
  ) => {
    const label = rawLabel || 'diretto';
    const cur = map.get(label) || { label, orders: 0, paid: 0, revenueCents: 0 };
    cur.orders += 1;
    if (o.status === 'paid') {
      cur.paid += 1;
      cur.revenueCents += o.totalCents;
    }
    map.set(label, cur);
  };

  const addedFromMap = new Map<string, FlowCountRow>();
  const landingMap = new Map<string, FlowCountRow>();
  const referrerUtmMap = new Map<string, FlowCountRow>();

  for (const o of filtered) {
    const addedPaths = o.attribution?.addedFromPaths?.length
      ? o.attribution.addedFromPaths
      : ['(sconosciuta)'];
    for (const p of addedPaths) {
      addFlowStat(addedFromMap, p, o);
    }
    addFlowStat(landingMap, o.attribution?.firstLandingPath || '(sconosciuta)', o);
    const refLabel = o.attribution?.utmSource
      ? `UTM: ${o.attribution.utmSource}${o.attribution.utmCampaign ? ` / ${o.attribution.utmCampaign}` : ''}`
      : o.attribution?.initialReferrer || 'diretto';
    addFlowStat(referrerUtmMap, refLabel, o);
  }

  const topAddedFrom = Array.from(addedFromMap.values()).sort((a, b) => b.orders - a.orders);
  const topLandings = Array.from(landingMap.values()).sort((a, b) => b.orders - a.orders);
  const topReferrers = Array.from(referrerUtmMap.values()).sort((a, b) => b.orders - a.orders);

  return (
    <main className="crm-shell crm-chiaro min-h-screen px-4 py-10 text-white sm:px-6 lg:px-8">
      <CrmUrlCleaner keys={['esito']} />
      <div className="mx-auto max-w-7xl space-y-8">
        <CrmNav crmPath={locale === 'en' ? '/crm' : `/${locale}/crm`} active="analisi" />
        <CrmUnreadNotice count={unreadOrders.length} />
        {/* Header & Quick Nav */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-white/50">
              NIGHTLIFE MILAN CRM · SINGLE PASS &amp; E-COMMERCE
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-[26px]">
              E-Commerce Single Pass &amp; Eventi · Ordini, Persone &amp; Flusso Acquisizione
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href={`${lp}/crm`}
              prefetch={false}
              className="inline-flex min-h-[44px] items-center border border-white/20 px-4 text-xs font-bold uppercase tracking-wider text-white/80 hover:border-white hover:text-white"
            >
              CRM Generale
            </Link>
            <Link
              href={`${lp}/crm?vista=fees`}
              prefetch={false}
              className="inline-flex min-h-[44px] items-center border border-[#E8C068]/70 bg-[#E8C068]/15 px-4 text-xs font-bold uppercase tracking-wider text-[#E8C068] hover:bg-[#E8C068] hover:text-[#050505]"
            >
              Guadagni Fee &amp; Trasferimenti
            </Link>
            <a
              href={`${lp}/crm/credentials`}
              className="inline-flex min-h-[44px] items-center gap-1.5 border border-white/25 bg-white/10 px-4 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/20"
            >
              <KeyRound className="h-4 w-4" aria-hidden="true" />
              {authCopy.headerCredentialsBtn}
            </a>
            <a
              href={`${lp}/crm/single-pass/export?venue=${encodeURIComponent(venueFilter)}&status=${encodeURIComponent(statusFilter)}`}
              className="inline-flex min-h-[44px] items-center gap-2 bg-white px-4 text-xs font-semibold uppercase tracking-wider text-black hover:bg-emerald-300"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Esporta CSV Completo
            </a>
            <form action="/api/crm/logout" method="post">
              <input type="hidden" name="locale" value={locale} />
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-white/25 bg-transparent px-4 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/15"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                {authCopy.headerLogoutBtn}
              </button>
            </form>
          </div>
        </header>

        {esitoMessage && (
          <div
            role="status"
            className={`flex items-center gap-2.5 border px-4 py-3 text-sm font-medium ${
              esitoMessage.tone === 'ok'
                ? 'border-emerald-400/50 bg-emerald-950/40 text-emerald-100'
                : 'border-amber-300/50 bg-amber-950/40 text-amber-100'
            }`}
          >
            {esitoMessage.tone === 'ok' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
            ) : (
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
            )}
            <span>{esitoMessage.text}</span>
          </div>
        )}

        {(ordersCapped || cartsCapped) && (
          <div
            role="status"
            className="flex items-start gap-2.5 border border-amber-300/50 bg-amber-950/40 px-4 py-3 text-sm text-amber-100"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
            <span>
              Risultati parziali: questa pagina carica al massimo{' '}
              {ordersCapped ? '500 ordini' : ''}
              {ordersCapped && cartsCapped ? ' e ' : ''}
              {cartsCapped ? '250 carrelli' : ''} più recenti. Numeri e tabella non comprendono quelli più
              vecchi; per lo storico completo usa «Esporta CSV Completo».
            </span>
          </div>
        )}

        {/* Riquadri numerici */}
        <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 2xl:grid-cols-7">
          <div className="border border-white/10 bg-white/[0.03] p-4">
            <p className="text-[11px] uppercase text-white/50">Ordini Confermati</p>
            <p className="mt-1 font-mono text-2xl font-bold text-emerald-300">{paidOrders.length}</p>
          </div>
          <div className="border border-white/10 bg-white/[0.03] p-4">
            <p className="text-[11px] uppercase text-white/50">Persone Confermate</p>
            <p className="mt-1 font-mono text-2xl font-bold text-emerald-300">
              {totalConfirmedPeople} <span className="text-xs text-white/50">/ {totalAllPeople} tot</span>
            </p>
          </div>
          <div className="border border-white/10 bg-white/[0.03] p-4">
            <p className="text-[11px] uppercase text-white/50">Falliti / Abbandonati</p>
            <p className="mt-1 font-mono text-xl font-bold text-rose-300">
              {failedOrders.length} falliti{' '}
              <span className="text-xs text-amber-300">
                · {pendingOrders.length + filteredCartDrafts.length} recuperabili
              </span>
            </p>
          </div>
          <div className="border border-amber-300/35 bg-amber-950/20 p-4">
            <p className="text-[11px] uppercase text-amber-300">Da Pagare ai Locali (EUR)</p>
            <p className="mt-1 font-mono text-xl font-bold text-white">
              {formatEurFromCents(venueSummary.toPayCents, 'it')}
            </p>
            <p className="mt-0.5 text-[11px] text-amber-200">
              {venueSummary.toPayCount} {venueSummary.toPayCount === 1 ? 'ordine' : 'ordini'}
            </p>
          </div>
          <div className="border border-emerald-400/35 bg-emerald-950/20 p-4">
            <p className="text-[11px] uppercase text-emerald-300">Già Pagato ai Locali (EUR)</p>
            <p className="mt-1 font-mono text-xl font-bold text-white">
              {formatEurFromCents(venueSummary.paidCents, 'it')}
            </p>
            <p className="mt-0.5 text-[11px] text-emerald-200">
              {venueSummary.paidCount} {venueSummary.paidCount === 1 ? 'ordine' : 'ordini'}
            </p>
          </div>
          <Link
            href={`${lp}/crm?vista=fees`}
            prefetch={false}
            className="block border border-[#E8C068]/45 bg-[#E8C068]/10 p-4 transition hover:border-[#E8C068]"
          >
            <p className="text-[11px] uppercase text-[#E8C068]">Guadagno Fee Netto (EUR)</p>
            <p className="mt-1 font-mono text-xl font-bold text-emerald-300">
              {formatEurFromCents(feeSummary.totalNetAgencyFeeEurCents, 'it')}
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-white/75">
              Lordo +{formatEurFromCents(feeEurCents, 'it')} · Stripe -
              {formatEurFromCents(feeSummary.totalStripeFeeEurCents, 'it')}
            </p>
            <p className="mt-0.5 font-mono text-[10px] font-semibold text-emerald-200">
              Profitto totale {formatEurFromCents(totalProfit.totalProfitCents, 'it')} (commissioni PR +
              {formatEurFromCents(totalProfit.prCommissionCents, 'it')})
            </p>
          </Link>
          <div className="border border-white/10 bg-white/[0.03] p-4">
            <p className="text-[11px] uppercase text-white/50">Incasso Totale (EUR)</p>
            <p className="mt-1 font-mono text-2xl font-bold text-white">
              {formatEurFromCents(grossEurCents, 'it')}
            </p>
          </div>
        </section>

        {/* Breakdown: Chi ha acquistato cosa */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="border border-white/10 bg-white/[0.02] p-5 lg:col-span-6">
            <h2 className="text-lg font-semibold tracking-tight text-white">
              Chi ha acquistato cosa (Pacchetti &amp; Persone Confermate)
            </h2>
            {productRows.length === 0 ? (
              <p className="mt-4 text-xs text-white/50">Nessun acquisto pagato ancora registrato.</p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-white/10 text-white/50">
                    <tr>
                      <th className="py-2 pr-3">Locale · Pacchetto</th>
                      <th className="py-2 pr-3 text-right">Ordini</th>
                      <th className="py-2 pr-3 text-right">Persone</th>
                      <th className="py-2 pr-3 text-right">Da pagare</th>
                      <th className="py-2 pr-3 text-right">Già pagato</th>
                      <th className="py-2 text-right">Totale EUR</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {productRows.map((row) => (
                      <tr key={row.key}>
                        <td className="py-2 pr-3">
                          <span className="font-semibold text-white">{row.venueName}</span>
                          <span className="block text-[11px] text-white/60">{row.skuTitle}</span>
                        </td>
                        <td className="py-2 pr-3 text-right font-mono">{row.ordersCount} ({row.unitsSold}x)</td>
                        <td className="py-2 pr-3 text-right font-mono font-bold text-emerald-300">{row.headcount}</td>
                        <td className="py-2 pr-3 text-right font-mono text-amber-200">
                          {formatEurFromCents(row.toPayVenueCents, 'it')}
                        </td>
                        <td className="py-2 pr-3 text-right font-mono text-emerald-200">
                          {formatEurFromCents(row.paidVenueCents, 'it')}
                        </td>
                        <td className="py-2 text-right font-mono font-bold">
                          {formatEurFromCents(row.revenueCents, 'it')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Attribution Funnel Analytics */}
          <div className="border border-white/10 bg-white/[0.02] p-5 space-y-5 lg:col-span-6">
            <h2 className="text-lg font-semibold tracking-tight text-white">
              Flusso di Acquisizione (Da quale pagina è arrivato l’acquisto)
            </h2>
            <div className="grid gap-4 sm:grid-cols-3 text-xs">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                  Pagina Aggiunta Carrello
                </p>
                <ul className="mt-2 space-y-1.5">
                  {topAddedFrom.slice(0, 6).map((r) => (
                    <li key={r.label} className="flex justify-between gap-2 border-b border-white/10 pb-1">
                      <span className="truncate font-mono text-[11px]" title={r.label}>
                        {r.label}
                      </span>
                      <span className="shrink-0 font-mono font-bold">
                        {r.paid}/{r.orders}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                  Prima Pagina Atterraggio
                </p>
                <ul className="mt-2 space-y-1.5">
                  {topLandings.slice(0, 6).map((r) => (
                    <li key={r.label} className="flex justify-between gap-2 border-b border-white/10 pb-1">
                      <span className="truncate font-mono text-[11px]" title={r.label}>
                        {r.label}
                      </span>
                      <span className="shrink-0 font-mono font-bold">
                        {r.paid}/{r.orders}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-sky-300">
                  Provenienza / UTM
                </p>
                <ul className="mt-2 space-y-1.5">
                  {topReferrers.slice(0, 6).map((r) => (
                    <li key={r.label} className="flex justify-between gap-2 border-b border-white/10 pb-1">
                      <span className="truncate font-mono text-[11px]" title={r.label}>
                        {r.label}
                      </span>
                      <span className="shrink-0 font-mono font-bold">
                        {r.paid}/{r.orders}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Payment Gateway Vault & Webhook Configuration Panel */}
        <section className="border border-white/15 bg-white/[0.03] p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-white">
                <KeyRound className="h-5 w-5 text-emerald-300" aria-hidden="true" />
                Connessione Pagamenti &amp; Webhook (Account: {gatewayStatus.accountId})
              </h2>
              <p className="mt-1 text-xs text-white/60">
                Stato:{' '}
                {gatewayStatus.configured ? (
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Attivo ({gatewayStatus.maskedKey} · {gatewayStatus.livemode ? 'reale' : 'prova'})
                  </span>
                ) : (
                  <span className="font-bold text-amber-300">Non configurato</span>
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <form action={syncWebhookAction}>
                <input type="hidden" name="locale" value={locale} />
                <input type="hidden" name="siteOrigin" value="https://nightlifemilan.com" />
                <CrmSubmitButton
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-emerald-400/50 bg-emerald-950/40 px-4 text-xs font-bold uppercase tracking-wider text-emerald-200 hover:bg-emerald-900/50"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sincronizza Eventi Webhook
                </CrmSubmitButton>
              </form>

              <form action={saveStripeVaultAction} className="flex flex-wrap items-center gap-2">
                <input type="hidden" name="locale" value={locale} />
                <input type="hidden" name="siteOrigin" value="https://nightlifemilan.com" />
                <label className="text-xs text-white/60">
                  Chiave segreta del servizio pagamenti
                  <input
                    type="password"
                    name="secretKey"
                    required
                    autoComplete="off"
                    placeholder="sk_live_... oppure rk_live_..."
                    className="mt-1 block h-11 w-64 max-w-full border border-white/20 bg-black/50 px-3 font-mono text-xs text-white"
                  />
                </label>
                <CrmSubmitButton
                  className="mt-auto min-h-[44px] bg-emerald-400 px-4 text-xs font-semibold uppercase tracking-wider text-black hover:bg-emerald-300"
                >
                  Salva nell&apos;Archivio cifrato
                </CrmSubmitButton>
              </form>
            </div>
          </div>
        </section>

        {/* Filters */}
        <form method="get" className="flex flex-wrap items-end gap-3 border-b border-white/10 pb-5">
          <label className="text-xs text-white/60">
            Locale / Evento
            <select
              name="venue"
              defaultValue={venueFilter}
              className="mt-1 block h-11 max-w-full border border-white/15 bg-[#17191c] px-3 text-sm text-white"
            >
              <option value="all">Tutti i locali e gli eventi</option>
              {SINGLE_PASS_VENUES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs text-white/60">
            Stato Pagamento
            <select
              name="status"
              defaultValue={statusFilter}
              className="mt-1 block h-11 max-w-full border border-white/15 bg-[#17191c] px-3 text-sm text-white"
            >
              <option value="all">Tutti</option>
              <option value="paid">Pagati</option>
              <option value="payment_failed">Pagamenti Falliti</option>
              <option value="awaiting_payment">Pagamenti avviati (in attesa)</option>
              <option value="cancelled">Annullati</option>
              <option value="expired">Scaduti</option>
            </select>
          </label>
          <button
            type="submit"
            className="min-h-[44px] border border-white/30 px-4 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-black"
          >
            Filtra ({filtered.length})
          </button>
        </form>

        {pager}

        {/* Complete Orders & Attribution Table */}
        <section className="overflow-x-auto border border-white/10">
          <table className="crm-stack w-full text-left text-xs md:min-w-[1250px]">
            <thead className="bg-white/[0.04] uppercase text-white/50">
              <tr>
                <th className="p-3">Ordine / Stato / Data</th>
                <th className="p-3">Cliente / Tel &amp; Email</th>
                <th className="p-3">Acquisto &amp; Ospiti</th>
                <th className="p-3">Flusso &amp; Provenienza</th>
                <th className="p-3 text-right">Importo &amp; Valuta</th>
                <th className="p-3">WhatsApp 26/12 &amp; Azioni</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {ordersPage.rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-10 text-center text-white/45">
                    Nessun ordine registrato finora.
                  </td>
                </tr>
              ) : (
                ordersPage.rows.map((o) => {
                  const headcount =
                    typeof o.totalHeadcount === 'number' && o.totalHeadcount > 0
                      ? o.totalHeadcount
                      : o.items.reduce(
                          (acc, i) => acc + (typeof i.totalGuests === 'number' ? i.totalGuests : i.quantity),
                          0,
                        );
                  const cur = (o.presentmentCurrency || 'EUR').toUpperCase();
                  const presMinor = o.presentmentTotalMinor ?? o.totalCents;
                  const venuePayout = o.status === 'paid' ? resolveOrderVenuePayout(o) : null;

                  return (
                    <tr key={o.id} className="hover:bg-white/[0.02]">
                      <td className="crm-cell-status p-3 align-top" data-label="Ordine e stato">
                        <p className="font-mono font-bold text-white">{o.id}</p>
                        <p className="mt-0.5 font-mono text-[10px] text-white/50">
                          PIN: {o.accessPin}
                        </p>
                        <span
                          className={`mt-1 inline-block px-2 py-0.5 text-[10px] font-bold uppercase ${
                            o.status === 'paid'
                              ? 'bg-emerald-400 text-[#050505]'
                              : o.status === 'payment_failed'
                                ? 'bg-rose-400 text-[#050505]'
                                : 'bg-amber-300 text-[#050505]'
                          }`}
                        >
                          {o.status === 'cancelled' && o.paidAt
                            ? 'Rimborsato'
                            : ORDER_STATUS_LABELS[o.status] || 'Stato da verificare'}
                        </span>
                        {venuePayout && (
                          <span
                            className={`mt-1 block w-fit px-2 py-0.5 text-[10px] font-bold uppercase ${
                              venuePayout.status === 'to_pay'
                                ? 'bg-amber-300 text-[#050505]'
                                : venuePayout.status === 'paid'
                                  ? 'border border-emerald-400/50 bg-emerald-950/50 text-emerald-200'
                                  : 'border border-white/20 bg-white/10 text-white/75'
                            }`}
                          >
                            {venuePayout.status === 'to_pay'
                              ? `DA PAGARE AL LOCALE · ${formatEurFromCents(venuePayout.amountCents, 'it')}`
                              : venuePayout.status === 'paid'
                                ? `PAGATO AL LOCALE · ${formatEurFromCents(venuePayout.amountCents, 'it')}`
                                : '0 € AL LOCALE'}
                          </span>
                        )}
                        {o.lastPaymentError && o.status !== 'paid' && (
                          <p className="mt-1 max-w-[200px] border border-rose-400/40 bg-rose-950/40 p-1.5 text-[10px] text-rose-100">
                            <strong className="block font-mono text-rose-200">
                              {o.lastPaymentError.declineCode ||
                                o.lastPaymentError.code ||
                                'rifiutato'}{' '}
                              ({o.paymentAttempts || 1}x)
                            </strong>
                            {o.lastPaymentError.message}
                          </p>
                        )}
                        <p className="mt-1 font-mono text-[10px] text-white/45">
                          {o.createdAt.slice(0, 16).replace('T', ' ')}
                        </p>
                      </td>
                      <td className="crm-cell-name p-3 align-top">
                        <p className="font-semibold text-white">
                          {o.customer.fullName}
                          {o.customer.age ? ` · ${o.customer.age} anni` : ''}
                        </p>
                        <p className="font-mono text-emerald-300">{o.customer.whatsapp}</p>
                        <p className="text-white/75">{o.customer.email}</p>
                        <p className="mt-0.5 text-[11px] text-white/50">
                          {o.customer.country || o.attribution?.ipCountry || '-'} ·{' '}
                          {o.customer.spokenLanguages.join(', ')}
                        </p>
                      </td>
                      <td className="p-3 align-top max-w-[260px]" data-label="Acquisto e ospiti">
                        <p className="mb-1 inline-block bg-white/10 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                          {headcount} persone totali
                        </p>
                        <ul className="space-y-1 text-white/80">
                          {o.items.map((item) => (
                            <li key={item.skuId}>
                              <strong>{item.venueName}</strong>: {item.title} × {item.quantity}
                              {item.dietaryChoice ? (
                                <span className="block text-[10px] text-amber-200">
                                  Scelta: {item.dietaryChoice}
                                </span>
                              ) : null}
                            </li>
                          ))}
                        </ul>
                        {o.customer.dietaryNotes && (
                          <p className="mt-1.5 border-t border-white/10 pt-1 text-[11px] text-amber-200">
                            Allergie: {o.customer.dietaryNotes}
                          </p>
                        )}
                      </td>
                      <td className="p-3 align-top max-w-[260px] font-mono text-[11px] text-white/75 space-y-1" data-label="Provenienza">
                        <p>
                          <span className="text-white/45">Atterraggio:</span>{' '}
                          {o.attribution?.firstLandingPath || '-'}
                        </p>
                        <p>
                          <span className="text-white/45">Aggiunto da:</span>{' '}
                          {o.attribution?.addedFromPaths?.join(', ') || '-'}
                        </p>
                        <p>
                          <span className="text-white/45">Fonte / UTM:</span>{' '}
                          {o.attribution?.utmSource
                            ? `${o.attribution.utmSource} / ${o.attribution.utmCampaign || ''}`
                            : o.attribution?.initialReferrer || 'diretto'}
                        </p>
                        {o.attribution?.journeyPaths && o.attribution.journeyPaths.length > 0 && (
                          <p className="truncate text-[10px] text-white/45" title={o.attribution.journeyPaths.join(' -> ')}>
                            Percorso: {o.attribution.journeyPaths.join(' → ')}
                          </p>
                        )}
                      </td>
                      <td className="crm-cell-amount p-3 align-top text-right font-mono whitespace-nowrap" data-label="Importo">
                        <p className="text-sm font-bold text-white">
                          {formatEurFromCents(o.totalCents, 'it')}
                        </p>
                        <p className="text-[11px] text-white/55">
                          ({formatEurFromCents(o.subtotalBaseCents, 'it')} + {formatEurFromCents(o.feeCents, 'it')})
                        </p>
                        {venuePayout && (
                          <p
                            className={`mt-0.5 text-[11px] font-semibold ${
                              venuePayout.status === 'to_pay'
                                ? 'text-amber-300'
                                : venuePayout.status === 'paid'
                                  ? 'text-emerald-300'
                                  : 'text-white/50'
                            }`}
                          >
                            Al locale: {formatEurFromCents(venuePayout.amountCents, 'it')}
                          </p>
                        )}
                        {cur !== 'EUR' && (
                          <p className="mt-1 font-bold text-amber-300">
                            {formatMinorCurrency(presMinor, cur, 'en')} ({cur})
                          </p>
                        )}
                      </td>
                      <td className="crm-cell-actions p-3 align-top space-y-2" data-label="Gruppo WhatsApp e azioni">
                        <form
                          action={updateOrderWhatsappGroupAction}
                          className="flex flex-wrap items-center gap-1.5"
                        >
                          <input type="hidden" name="orderId" value={o.id} />
                          <input type="hidden" name="locale" value={locale} />
                          <input type="hidden" name="back" value={currentHref} />
                          <select
                            name="whatsappGroupStatus"
                            defaultValue={o.whatsappGroupStatus}
                            aria-label={`Stato gruppo WhatsApp per ${o.id}`}
                            className="h-11 border border-white/20 bg-[#17191c] px-2 text-[11px] text-white"
                          >
                            <option value="scheduled_dec_20">Dal 26/12</option>
                            <option value="invited">Invitato</option>
                            <option value="active">Attivo</option>
                          </select>
                          <input
                            type="url"
                            name="whatsappGroupInviteUrl"
                            defaultValue={o.whatsappGroupInviteUrl || ''}
                            placeholder="https://chat.whatsapp.com/..."
                            aria-label={`Link invito gruppo WhatsApp per ${o.id}`}
                            className="h-11 w-36 border border-white/20 bg-black/40 px-2 text-[11px] text-white"
                          />
                          <CrmSubmitButton
                            className="inline-flex min-h-[44px] items-center gap-1 bg-white px-3 text-[11px] font-bold text-black hover:bg-emerald-300"
                          >
                            <Users className="h-3 w-3" aria-hidden="true" />
                            Salva
                          </CrmSubmitButton>
                        </form>
                        {o.status !== 'paid' && !o.paidAt ? (
                          <form action={deleteOrderAction}>
                            <input type="hidden" name="orderId" value={o.id} />
                            <input type="hidden" name="locale" value={locale} />
                            <input type="hidden" name="back" value={currentHref} />
                            <CrmSubmitButton
                              className="inline-flex min-h-[44px] items-center gap-1 border border-rose-500/40 bg-rose-950/30 px-2.5 text-[10px] font-bold uppercase tracking-wider text-rose-200 hover:bg-rose-900/50"
                            >
                              <Trash2 className="h-3 w-3" aria-hidden="true" />
                              Elimina Ordine
                            </CrmSubmitButton>
                          </form>
                        ) : (
                          <details className="text-[10px] text-white/50">
                            <summary className="flex min-h-[44px] cursor-pointer select-none items-center hover:text-rose-300">
                              Opzioni cancellazione
                            </summary>
                            <form action={deleteOrderAction} className="mt-1.5 flex items-center gap-1">
                              <input type="hidden" name="orderId" value={o.id} />
                              <input type="hidden" name="locale" value={locale} />
                              <input type="hidden" name="back" value={currentHref} />
                              <input
                                type="text"
                                name="confirmPaid"
                                placeholder="Scrivi ELIMINA"
                                aria-label={`Scrivi ELIMINA per confermare la cancellazione di ${o.id}`}
                                className="h-11 w-28 border border-rose-400/40 bg-black/50 px-2 text-[10px] text-white"
                              />
                              <CrmSubmitButton
                                className="min-h-[44px] border border-rose-400/50 bg-rose-950/50 px-2 text-[10px] font-bold uppercase text-rose-200 hover:bg-rose-900"
                              >
                                Conferma
                              </CrmSubmitButton>
                            </form>
                          </details>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </section>

        {ordersPage.pageCount > 1 && pager}
      </div>
    </main>
  );
}
