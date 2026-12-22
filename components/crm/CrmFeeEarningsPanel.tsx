import Link from 'next/link';
import { ArrowRightLeft, Banknote, CheckCircle2, Clock, Coins, Download, RefreshCw, Wallet } from 'lucide-react';
import { reconcileCrmEcommerceAction } from '@/app/(crm)/[locale]/crm/actions';
import CrmSubmitButton from '@/components/crm/CrmSubmitButton';
import {
  formatSettlementMinorCurrency,
  isTransferredOrMaturedLifecycle,
  type FeeEarningsSummary,
  type OrderFeeEarningsRow,
} from '@/lib/crmFeeEarnings';
import { buildTabHref, type CrmVistaTab } from '@/lib/crmNav';
import { formatEurFromCents } from '@/lib/single-pass/catalog';
import { formatMinorCurrency } from '@/lib/single-pass/currency';

export function CrmFeeEarningsHeaderPanel({
  summary,
  crmPath,
  locale,
  activeSub,
  channelFilter,
  venueFilter,
  query,
  ord,
  exportHref,
  currentListHref,
}: {
  summary: FeeEarningsSummary;
  crmPath: string;
  locale: string;
  activeSub: string;
  channelFilter: string;
  venueFilter: string;
  query: string;
  ord: string;
  exportHref: string;
  currentListHref: string;
}) {
  const hrefForSub = (sub: string) =>
    buildTabHref(crmPath, {
      vista: 'fees' as CrmVistaTab,
      sub,
      channel: channelFilter,
      venue: venueFilter,
      q: query,
      ord,
    });

  return (
    <section
      data-fee-earnings-panel="true"
      aria-label="Elenco guadagno fee Nightlife Milan e trasferimenti Stripe"
      className="border border-[#E8C068]/45 bg-white/[0.025] p-4 sm:p-5 space-y-4"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-[#E8C068] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#050505]">
              <Coins className="h-3.5 w-3.5" aria-hidden="true" />
              Guadagno Mie Fee &amp; Trasferimenti Stripe
            </span>
            {summary.scheduleDescription && (
              <span className="font-mono text-xs text-emerald-300">{summary.scheduleDescription}</span>
            )}
          </div>
          <h2 className="mt-2 text-lg font-semibold text-white sm:text-xl">
            Guadagno Fee Netto: {formatEurFromCents(summary.totalNetAgencyFeeEurCents, 'it')} · Guadagno Fee Lordo:{' '}
            {formatEurFromCents(summary.totalGrossAgencyFeeEurCents, 'it')} · Fee Stripe: -
            {formatEurFromCents(summary.totalStripeFeeEurCents, 'it')}
          </h2>
          <p className="mt-1 text-xs text-white/70">
            Calcolato su {summary.ordersCount}{' '}
            {summary.ordersCount === 1 ? 'operazione incassata' : 'operazioni incassate'} (
            {summary.reservationsOnlyCount}{' '}
            {summary.reservationsOnlyCount === 1
              ? 'sola prenotazione a puro guadagno 0,00 € locale'
              : 'sole prenotazioni a puro guadagno 0,00 € locale'}
            , {summary.fullOrdersCount}{' '}
            {summary.fullOrdersCount === 1 ? 'ordine biglietti/cena/tavolo' : 'ordini biglietti/cene/tavoli'}
            {summary.refundedWithFeeCount > 0
              ? `, ${summary.refundedWithFeeCount} ${summary.refundedWithFeeCount === 1 ? 'rimborsato con fee Stripe trattenuta' : 'rimborsati con fee Stripe trattenuta'}`
              : ''}
            ).
          </p>
          {summary.pendingSyncOrdersCount > 0 && (
            <p className="mt-1 text-xs font-semibold text-amber-200">
              {summary.pendingSyncOrdersCount}{' '}
              {summary.pendingSyncOrdersCount === 1
                ? 'ordine attende la lettura delle fee effettive da Stripe'
                : 'ordini attendono la lettura delle fee effettive da Stripe'}
              : premi «Sincronizza Fee &amp; Trasferimenti» per aggiornare tutti i movimenti.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <form action={reconcileCrmEcommerceAction}>
            <input type="hidden" name="locale" value={locale} />
            <input type="hidden" name="vista" value="fees" />
            <input type="hidden" name="back" value={currentListHref} />
            <CrmSubmitButton className="inline-flex min-h-[44px] items-center gap-1.5 bg-emerald-400 px-3.5 text-xs font-semibold uppercase tracking-wider text-[#050505] hover:bg-emerald-300">
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Sincronizza Fee &amp; Trasferimenti
            </CrmSubmitButton>
          </form>
          <a
            href={exportHref}
            className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#E8C068]/60 bg-[#E8C068]/15 px-3.5 text-xs font-semibold uppercase tracking-wider text-[#E8C068] hover:bg-[#E8C068] hover:text-[#050505]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Scarica CSV Fee &amp; Trasferimenti
          </a>
        </div>
      </div>

      {/* 4 KPI principali richiesti dall'utente */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="border border-white/15 bg-black/30 p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-white/65">
            Totale Pagato dai Clienti
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-white">
            {formatEurFromCents(summary.totalCustomerPaidEurCents, 'it')}
          </p>
          <p className="mt-1 text-xs text-white/65">
            Quota locali: {formatEurFromCents(summary.totalVenueShareEurCents, 'it')}
            {summary.totalCustomerRefundedEurCents > 0
              ? ` · Rimborsati ${formatEurFromCents(summary.totalCustomerRefundedEurCents, 'it')}`
              : ''}
          </p>
        </div>

        <div className="border border-[#E8C068]/45 bg-[#E8C068]/10 p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#E8C068]">
            Guadagno Mie Fee Lordo
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-white">
            {formatEurFromCents(summary.totalGrossAgencyFeeEurCents, 'it')}
          </p>
          <p className="mt-1 text-xs text-[#E8C068]">
            Prima delle commissioni Stripe ({summary.reservationsOnlyCount}{' '}
            {summary.reservationsOnlyCount === 1 ? 'prenotazione' : 'prenotazioni'} + {summary.fullOrdersCount}{' '}
            {summary.fullOrdersCount === 1 ? 'ordine' : 'ordini'})
          </p>
        </div>

        <div className="border border-rose-400/40 bg-rose-950/20 p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-rose-300">
            Fee Applicate da Stripe
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-rose-200">
            -{formatEurFromCents(summary.totalStripeFeeEurCents, 'it')}
          </p>
          <p className="mt-1 text-xs text-rose-200/85">
            Elaborazione carta + eventuale conversione valuta ({summary.syncedStripeOrdersCount}/
            {summary.ordersCount} sincronizzati)
          </p>
        </div>

        <div className="border border-emerald-400/50 bg-emerald-950/30 p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
            Guadagno Mie Fee Netto
          </p>
          <p
            className={`mt-1 font-mono text-2xl font-bold ${
              summary.totalNetAgencyFeeEurCents < 0 ? 'text-rose-300' : 'text-emerald-300'
            }`}
          >
            {formatEurFromCents(summary.totalNetAgencyFeeEurCents, 'it')}
          </p>
          <p className="mt-1 text-xs text-emerald-200">
            Guadagno effettivo tolte tutte le fee di Stripe
          </p>
        </div>
      </div>

      {/* Saldi e Conti di Destinazione per Valuta (EUR Revolut / USD Mercury) */}
      {summary.byCurrencySettlement.length > 0 && (
        <div className="grid gap-3 md:grid-cols-2">
          {summary.byCurrencySettlement.map((curRow) => (
            <div
              key={curRow.currency}
              className="flex flex-col justify-between gap-2 border border-white/15 bg-black/35 p-3.5 sm:flex-row sm:items-center"
            >
              <div>
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E8C068]">
                  <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                  Conto &amp; Valuta di Accredito: {curRow.destinationAccountLabel} · {curRow.currency}
                </p>
                <p className="mt-1 text-xs text-white/75">
                  {curRow.ordersCount} {curRow.ordersCount === 1 ? 'incasso regolato' : 'incassi regolati'} in{' '}
                  <strong>{curRow.currency}</strong> · Lordo saldo{' '}
                  <span className="font-mono">
                    {formatSettlementMinorCurrency(curRow.settlementGrossMinor, curRow.currency, 'it')}
                  </span>{' '}
                  · Fee Stripe{' '}
                  <span className="font-mono text-rose-300">
                    -{formatSettlementMinorCurrency(curRow.settlementFeeMinor, curRow.currency, 'it')}
                  </span>
                </p>
              </div>
              <div className="text-left sm:text-right font-mono">
                <p className="text-sm font-bold text-emerald-300">
                  Netto conto: {formatSettlementMinorCurrency(curRow.settlementNetMinor, curRow.currency, 'it')}
                </p>
                <p className="text-[11px] text-white/65">
                  Trasferito/maturato:{' '}
                  {formatSettlementMinorCurrency(curRow.transferredOrMaturedNetMinor, curRow.currency, 'it')} · In
                  arrivo: {formatSettlementMinorCurrency(curRow.pendingMaturityNetMinor, curRow.currency, 'it')}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Elenco dei Trasferimenti / Lotti Payout Stripe per Data, Conto e Valuta */}
      {summary.payoutBatches.length > 0 && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white/85">
              <ArrowRightLeft className="h-3.5 w-3.5 text-[#E8C068]" aria-hidden="true" />
              Calendario ed Elenco Trasferimenti Stripe sui Conti ({summary.payoutBatches.length})
            </h3>
            {summary.payoutReadPermitted === false && (
              <span className="text-[11px] text-amber-200">
                Date di maturazione/accredito lette da Stripe (per visualizzare anche i codici bonifico po_... abilita
                Payouts: Read sulla chiave in Analisi &amp; Pagamenti)
              </span>
            )}
          </div>
          <div className="overflow-x-auto border border-white/12">
            <table className="w-full text-left text-xs" data-stripe-payouts-table="true">
              <thead className="bg-white/[0.04] text-[11px] uppercase tracking-wider text-white/55">
                <tr>
                  <th className="p-2.5 font-semibold">Data Trasferimento</th>
                  <th className="p-2.5 font-semibold">Quando Viene Effettuato / Stato</th>
                  <th className="p-2.5 font-semibold">Su Quale Conto</th>
                  <th className="p-2.5 font-semibold">Valuta</th>
                  <th className="p-2.5 text-right font-semibold">Netto Trasferito da Stripe</th>
                  <th className="p-2.5 text-right font-semibold">Mie Fee Nette nel Lotto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {summary.payoutBatches.slice(0, 20).map((b) => {
                  const done = isTransferredOrMaturedLifecycle(b.lifecycle);
                  return (
                    <tr key={b.batchKey} className="hover:bg-white/[0.025]">
                      <td className="whitespace-nowrap p-2.5 font-mono font-bold text-white">
                        {b.transferDateRome || 'In calcolo'}
                        {b.payoutId && (
                          <span className="block text-[10px] font-normal text-white/50">{b.payoutId}</span>
                        )}
                      </td>
                      <td className="p-2.5">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold ${
                            done
                              ? 'border border-emerald-400/45 bg-emerald-950/45 text-emerald-200'
                              : 'border border-amber-300/45 bg-amber-950/40 text-amber-200'
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                          ) : (
                            <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                          )}
                          {b.whenTransferredLabel}
                        </span>
                      </td>
                      <td className="p-2.5 font-semibold text-white">{b.destinationAccountLabel}</td>
                      <td className="p-2.5 font-mono font-bold text-[#E8C068]">{b.currency}</td>
                      <td className="whitespace-nowrap p-2.5 text-right font-mono font-bold text-white">
                        {formatSettlementMinorCurrency(b.transferNetMinor, b.currency, 'it')}
                        <span className="block text-[10px] font-normal text-white/55">
                          {b.ordersCount} {b.ordersCount === 1 ? 'ordine' : 'ordini'}
                        </span>
                      </td>
                      <td className="whitespace-nowrap p-2.5 text-right font-mono font-bold text-emerald-300">
                        {formatEurFromCents(b.netAgencyFeeEurCents, 'it')}
                        <span className="block text-[10px] font-normal text-white/50">
                          Lordo {formatEurFromCents(b.grossAgencyFeeEurCents, 'it')} · Stripe -
                          {formatEurFromCents(b.stripeFeeEurCents, 'it')}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pillole filtro specifico Guadagni Fee */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {(
          [
            { id: 'all', label: `Tutte Prenotazioni & Ordini (${summary.ordersCount})` },
            {
              id: 'fee_reservations',
              label: `Sole Prenotazioni · 0 € locale (${summary.reservationsOnlyCount})`,
            },
            {
              id: 'fee_orders',
              label: `Ordini Biglietti / Cene / Tavoli (${summary.fullOrdersCount})`,
            },
            {
              id: 'payout_paid',
              label: `Trasferiti / Saldo Maturato (${summary.transferredOrdersCount})`,
            },
            {
              id: 'payout_pending',
              label: `Trasferimenti in Arrivo (${summary.pendingTransferOrdersCount})`,
            },
          ] as const
        ).map((pill) => {
          const active = activeSub === pill.id;
          return (
            <Link
              key={pill.id}
              href={hrefForSub(pill.id)}
              prefetch={false}
              className={`inline-flex min-h-[44px] items-center px-3 text-xs font-bold transition ${
                active
                  ? 'bg-white text-[#050505]'
                  : 'border border-white/15 bg-white/[0.02] text-white/75 hover:border-white/35 hover:text-white'
              }`}
            >
              {pill.label}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function CrmFeeEarningsLedgerTable({
  rows,
  customerHrefForOrder,
  formatDateTime,
}: {
  rows: OrderFeeEarningsRow[];
  customerHrefForOrder: (orderId: string) => string;
  formatDateTime: (iso?: string | null) => string;
}) {
  const pageCustomerPaid = rows.reduce((s, r) => s + r.customerPaidNetEurCents, 0);
  const pageVenueShare = rows.reduce((s, r) => s + r.venueShareEurCents, 0);
  const pageGrossFee = rows.reduce((s, r) => s + r.grossAgencyFeeEurCents, 0);
  const pageStripeFee = rows.reduce((s, r) => s + r.stripeFeeEurCents, 0);
  const pageNetFee = rows.reduce((s, r) => s + r.netAgencyFeeEurCents, 0);

  return (
    <section className="overflow-x-auto border border-white/15">
      <table
        className="crm-stack w-full text-left text-xs md:min-w-[1320px]"
        data-fee-earnings-table="true"
      >
        <thead className="bg-white/[0.04] text-[11px] uppercase tracking-wider text-white/55">
          <tr>
            <th className="p-3 font-semibold">Prenotazione / Ordine &amp; Data</th>
            <th className="p-3 font-semibold">Cliente, Locale &amp; Formula</th>
            <th className="p-3 text-right font-semibold">Totale Pagato dal Cliente</th>
            <th className="p-3 text-right font-semibold">Quota Locale</th>
            <th className="p-3 text-right font-semibold">Guadagno Fee Lordo</th>
            <th className="p-3 text-right font-semibold">Fee Stripe</th>
            <th className="p-3 text-right font-semibold">Guadagno Fee Netto</th>
            <th className="p-3 font-semibold">Trasferimento (Data · Conto · Valuta · Quando Avviene)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {rows.length === 0 ? (
            <tr>
              <td colSpan={8} className="p-10 text-center text-sm text-white/55">
                Nessuna prenotazione o ordine trovato per i filtri selezionati.
              </td>
            </tr>
          ) : (
            rows.map((r) => {
              const o = r.order;
              const venueLabel =
                o.operational?.venueName ||
                Array.from(new Set(o.items.map((i) => i.venueName).filter(Boolean))).join(', ') ||
                'Locale';
              const pkgSummary =
                o.items.map((i) => `${i.title} x${i.quantity}`).join(' · ') ||
                o.operational?.eventName ||
                'Prenotazione';
              const doneTransfer = isTransferredOrMaturedLifecycle(r.transfer.lifecycle);
              const showForeignPresentment = r.presentmentCurrency !== 'EUR';
              const showSettlementDetail =
                r.settlementCurrency &&
                r.settlementCurrency !== 'EUR' &&
                r.settlementFeeMinor !== null;

              return (
                <tr key={`fee-${o.id}`} className="hover:bg-white/[0.025]">
                  {/* Col 1: Tipo & Ordine */}
                  <td className="p-3 align-top" data-label="Ordine e tipo">
                    <span
                      className={`inline-block px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                        r.orderKind === 'solo_prenotazione'
                          ? 'bg-[#E8C068] text-[#050505]'
                          : r.orderKind === 'rimborsato'
                            ? 'bg-rose-300 text-[#050505]'
                            : 'bg-emerald-400 text-[#050505]'
                      }`}
                    >
                      {r.orderKind === 'solo_prenotazione'
                        ? 'Sola Prenotazione · 100% Fee'
                        : r.orderKind === 'rimborsato'
                          ? 'Rimborsato'
                          : 'Ordine Completo'}
                    </span>
                    <p className="mt-1.5 font-mono text-xs font-bold text-white">{o.id}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-emerald-300">
                      Pagato: {formatDateTime(o.paidAt || o.createdAt)}
                    </p>
                    {o.eventDate && (
                      <p className="font-mono text-[11px] text-white/60">Evento: {o.eventDate}</p>
                    )}
                    {o.stripe?.paymentMethodLabel && (
                      <p className="mt-0.5 text-[11px] text-white/55">{o.stripe.paymentMethodLabel}</p>
                    )}
                  </td>

                  {/* Col 2: Cliente & Locale */}
                  <td className="max-w-[280px] p-3 align-top" data-label="Cliente e locale">
                    <p className="font-semibold text-white">{o.customer.fullName}</p>
                    <p className="text-xs font-semibold text-[#E8C068]">{venueLabel}</p>
                    <p className="mt-0.5 text-[11px] text-white/75">{pkgSummary}</p>
                    <Link
                      href={customerHrefForOrder(o.id)}
                      prefetch={false}
                      className="mt-1.5 inline-flex min-h-[38px] items-center border border-[#E8C068]/65 px-2.5 text-[11px] font-bold text-[#E8C068] hover:bg-[#E8C068] hover:text-[#050505]"
                    >
                      Scheda cliente 360 →
                    </Link>
                  </td>

                  {/* Col 3: Totale Pagato dal Cliente */}
                  <td className="whitespace-nowrap p-3 text-right align-top font-mono" data-label="Pagato cliente">
                    <p className="text-sm font-bold text-white">
                      {formatEurFromCents(r.customerPaidNetEurCents, 'it')}
                    </p>
                    {r.customerRefundedEurCents > 0 && (
                      <p className="mt-0.5 text-[11px] text-rose-300">
                        Incassati {formatEurFromCents(r.customerBilledEurCents, 'it')} · Rimborsati{' '}
                        {formatEurFromCents(r.customerRefundedEurCents, 'it')}
                      </p>
                    )}
                    {showForeignPresentment && (
                      <p className="mt-0.5 text-[11px] font-semibold text-[#E8C068]">
                        Pagati {formatMinorCurrency(r.presentmentTotalMinor, r.presentmentCurrency, 'en')} (
                        {r.presentmentCurrency})
                      </p>
                    )}
                  </td>

                  {/* Col 4: Quota Locale */}
                  <td className="whitespace-nowrap p-3 text-right align-top font-mono" data-label="Quota locale">
                    <p className="text-xs font-semibold text-white/90">
                      {formatEurFromCents(r.venueShareEurCents, 'it')}
                    </p>
                    <p
                      className={`mt-0.5 text-[10px] font-sans font-semibold ${
                        r.venuePayoutStatus === 'to_pay'
                          ? 'text-amber-300'
                          : r.venuePayoutStatus === 'paid'
                            ? 'text-emerald-300'
                            : 'text-white/55'
                      }`}
                    >
                      {r.venuePayoutStatus === 'to_pay'
                        ? 'Ancora da pagare'
                        : r.venuePayoutStatus === 'paid'
                          ? 'Già pagato al locale'
                          : '0,00 € · Puro guadagno'}
                    </p>
                    {r.isFeeIncludedUnallocated && (
                      <p className="mt-0.5 text-[10px] font-sans font-semibold text-amber-200">
                        Quota locale da scorporare
                      </p>
                    )}
                  </td>

                  {/* Col 5: Guadagno Fee Lordo */}
                  <td className="whitespace-nowrap p-3 text-right align-top font-mono" data-label="Guadagno lordo">
                    <p className="text-sm font-bold text-[#E8C068]">
                      {formatEurFromCents(r.grossAgencyFeeEurCents, 'it')}
                    </p>
                    <p className="mt-0.5 font-sans text-[10px] text-white/55">Lordo mie fee</p>
                  </td>

                  {/* Col 6: Fee Stripe */}
                  <td className="whitespace-nowrap p-3 text-right align-top font-mono" data-label="Fee Stripe">
                    {r.stripeFeeSource === 'pending_sync' ? (
                      <span className="font-sans text-[11px] font-semibold text-amber-200">
                        Da sincronizzare
                      </span>
                    ) : r.stripeFeeSource === 'bank_transfer_exempt' || r.stripeFeeSource === 'external_channel' ? (
                      <>
                        <p className="text-xs font-semibold text-white/70">0,00 €</p>
                        <p className="font-sans text-[10px] text-white/50">
                          {r.stripeFeeSource === 'external_channel' ? 'Incassato da Xceed o dal locale' : 'Bonifico diretto'}
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-xs font-bold text-rose-300">
                          -{formatEurFromCents(r.stripeFeeEurCents, 'it')}
                        </p>
                        {showSettlementDetail && r.settlementFeeMinor !== null && r.settlementCurrency && (
                          <p className="mt-0.5 text-[10px] text-rose-200/80">
                            -{formatSettlementMinorCurrency(r.settlementFeeMinor, r.settlementCurrency, 'it')}
                          </p>
                        )}
                      </>
                    )}
                  </td>

                  {/* Col 7: Guadagno Fee Netto */}
                  <td className="whitespace-nowrap p-3 text-right align-top font-mono" data-label="Guadagno netto">
                    <p
                      className={`text-sm font-bold ${
                        r.netAgencyFeeEurCents < 0 ? 'text-rose-300' : 'text-emerald-300'
                      }`}
                    >
                      {formatEurFromCents(r.netAgencyFeeEurCents, 'it')}
                    </p>
                    <p className="mt-0.5 font-sans text-[10px] text-emerald-200/75">
                      {r.stripeFeeSource === 'pending_sync' ? 'Provvisorio (pre-sync)' : 'Netto mie fee'}
                    </p>
                  </td>

                  {/* Col 8: Trasferimento Stripe (Data, Conto, Valuta, Quando avviene) */}
                  <td className="min-w-[270px] p-3 align-top space-y-1" data-label="Trasferimento Stripe">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          doneTransfer
                            ? 'border border-emerald-400/50 bg-emerald-950/50 text-emerald-200'
                            : r.transfer.lifecycle === 'awaiting_sync'
                              ? 'border border-white/20 bg-white/[0.06] text-white/70'
                              : 'border border-amber-300/50 bg-amber-950/45 text-amber-200'
                        }`}
                      >
                        <Banknote className="h-3 w-3 shrink-0" aria-hidden="true" />
                        {r.transfer.transferDateRome
                          ? `Data: ${r.transfer.transferDateRome}`
                          : 'Data in sincronizzazione'}
                      </span>
                      {r.transfer.transferCurrency && (
                        <span className="bg-[#E8C068]/20 px-2 py-0.5 font-mono text-[10px] font-bold text-[#E8C068]">
                          Valuta: {r.transfer.transferCurrency}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] font-semibold text-white">
                      Conto: {r.transfer.destinationAccountLabel}
                    </p>
                    <p className="text-[11px] text-white/75">{r.transfer.whenTransferredLabel}</p>
                    {r.settlementNetMinor !== null && r.settlementCurrency && (
                      <p className="font-mono text-[10px] text-white/60">
                        Netto accreditato Stripe:{' '}
                        {formatSettlementMinorCurrency(r.settlementNetMinor, r.settlementCurrency, 'it')}
                        {r.transfer.payoutId ? ` · ${r.transfer.payoutId}` : ''}
                      </p>
                    )}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
        {rows.length > 0 && (
          <tfoot className="border-t-2 border-[#E8C068]/50 bg-black/50 font-mono text-xs font-bold">
            <tr>
              <td colSpan={2} className="p-3 font-sans uppercase tracking-wider text-white/80">
                Totale righe mostrate ({rows.length})
              </td>
              <td className="whitespace-nowrap p-3 text-right text-white">
                {formatEurFromCents(pageCustomerPaid, 'it')}
              </td>
              <td className="whitespace-nowrap p-3 text-right text-white/85">
                {formatEurFromCents(pageVenueShare, 'it')}
              </td>
              <td className="whitespace-nowrap p-3 text-right text-[#E8C068]">
                {formatEurFromCents(pageGrossFee, 'it')}
              </td>
              <td className="whitespace-nowrap p-3 text-right text-rose-300">
                -{formatEurFromCents(pageStripeFee, 'it')}
              </td>
              <td
                className={`whitespace-nowrap p-3 text-right ${
                  pageNetFee < 0 ? 'text-rose-300' : 'text-emerald-300'
                }`}
              >
                {formatEurFromCents(pageNetFee, 'it')}
              </td>
              <td className="p-3 font-sans text-[11px] font-normal text-white/65">
                Netto = Guadagno lordo meno fee Stripe
              </td>
            </tr>
          </tfoot>
        )}
      </table>
    </section>
  );
}
