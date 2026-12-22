// Commissioni PR e profitto totale (16 dic 2026). Solo CRM: dato riservato, mai sul sito pubblico.
import Link from 'next/link';
import { CheckCircle2, Clock, Handshake, Lock, TrendingUp } from 'lucide-react';
import {
  recordExternalSaleAction,
  setPrVenuePartnerAction,
  togglePrCommissionCollectedAction,
  updatePrOrderCommissionAction,
} from '@/app/(crm)/[locale]/crm/actions';
import CrmSubmitButton from '@/components/crm/CrmSubmitButton';
import {
  PR_PARTNERS,
  PR_PARTNER_BY_ID,
  computeTotalProfit,
  type PrCommissionRow,
  type PrCommissionSummary,
} from '@/lib/crmPrCommissions';
import type { FeeEarningsSummary } from '@/lib/crmFeeEarnings';
import type { MoneyFlowLine, MoneyFlowsSummary } from '@/lib/crmMoneyFlows';
import type { EarningsBreakdown, EarningsPart } from '@/lib/crmEarningsBreakdown';
import { SINGLE_PASS_VENUES, formatEurFromCents } from '@/lib/single-pass/catalog';

const eur = (c: number) => formatEurFromCents(c, 'it');
const INPUT = 'mt-0.5 block min-h-[40px] w-full border border-white/25 bg-black/40 px-2 text-xs text-white';
const VENUE_OPTIONS = [...SINGLE_PASS_VENUES].sort((a, b) => a.name.localeCompare(b.name, 'it'));

function fmtDate(iso: string | null): string {
  if (!iso) return '—';
  const ms = Date.parse(iso.length === 10 ? `${iso}T12:00:00Z` : iso);
  if (!Number.isFinite(ms)) return iso.slice(0, 10);
  return new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', day: '2-digit', month: '2-digit', year: 'numeric' }).format(
    new Date(ms),
  );
}

function pct(n: number): string {
  return `${String(n).replace('.', ',')}%`;
}

function centsToInput(c: number): string {
  return (c / 100).toFixed(2).replace('.', ',').replace(/,00$/, '');
}

function HiddenCommon({ locale, back }: { locale: string; back: string }) {
  return (
    <>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="back" value={back} />
    </>
  );
}

function PartnerOptions({ includeAuto }: { includeAuto: string }) {
  return (
    <>
      <option value="">{includeAuto}</option>
      {PR_PARTNERS.map((p) => (
        <option key={p.id} value={p.id}>
          {p.label} · {pct(p.ratePct)}
        </option>
      ))}
      <option value="none">Nessuna commissione</option>
    </>
  );
}

function OrderEditForm({ row, locale, back }: { row: PrCommissionRow; locale: string; back: string }) {
  return (
    <details className="mt-1">
      <summary className="cursor-pointer text-[11px] font-semibold text-[#E8C068] underline-offset-2 hover:underline">
        Modifica
      </summary>
      <form action={updatePrOrderCommissionAction} className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        <HiddenCommon locale={locale} back={back} />
        <input type="hidden" name="orderId" value={row.orderId} />
        <label className="text-[11px] text-white/70">
          Referente
          <select
            name="partnerId"
            defaultValue={row.partnerSource === 'ordine' ? row.partnerId || 'none' : ''}
            className="mt-0.5 block min-h-[40px] w-full border border-white/25 bg-black/40 px-2 text-xs text-white"
          >
            <PartnerOptions includeAuto="Come il locale" />
          </select>
        </label>
        <label className="text-[11px] text-white/70">
          Percentuale (vuoto = del referente)
          <input
            name="ratePct"
            inputMode="decimal"
            defaultValue={row.rateIsCustom ? String(row.ratePct).replace('.', ',') : ''}
            placeholder={row.partnerId ? String(PR_PARTNER_BY_ID[row.partnerId].ratePct) : ''}
            className="mt-0.5 block min-h-[40px] w-full border border-white/25 bg-black/40 px-2 text-xs text-white"
          />
        </label>
        <label className="text-[11px] text-white/70">
          Base € (vuoto = quota locale {eur(row.venueShareCents)})
          <input
            name="base"
            inputMode="decimal"
            defaultValue={row.baseIsCustom ? centsToInput(row.baseCents) : ''}
            placeholder="es. 1.000"
            className="mt-0.5 block min-h-[40px] w-full border border-white/25 bg-black/40 px-2 text-xs text-white"
          />
        </label>
        <label className="text-[11px] text-white/70">
          Spesa effettiva € (scontrino finale, prepagato compreso)
          <input
            name="spend"
            inputMode="decimal"
            defaultValue={row.actualSpendCents !== null ? centsToInput(row.actualSpendCents) : ''}
            placeholder="es. 2.590"
            className={INPUT}
          />
        </label>
        <label className="text-[11px] text-white/70">
          Scontrino (n. documento, tavolo)
          <input name="spendNote" maxLength={300} defaultValue={row.spendNote} className={INPUT} />
        </label>
        <label className="text-[11px] text-white/70">
          Versato a noi dal locale €
          <input
            name="received"
            inputMode="decimal"
            defaultValue={row.receivedCents > 0 && !row.collected ? centsToInput(row.receivedCents) : ''}
            placeholder={row.collected ? 'tutto' : 'es. 100'}
            className={INPUT}
          />
        </label>
        <label className="text-[11px] text-white/70">
          Versato il
          <input
            name="receivedOn"
            type="date"
            defaultValue={row.collectedAt ? row.collectedAt.slice(0, 10) : ''}
            className={INPUT}
          />
        </label>
        <label className="text-[11px] text-white/70">
          Nota
          <input
            name="note"
            maxLength={200}
            defaultValue={row.note}
            className="mt-0.5 block min-h-[40px] w-full border border-white/25 bg-black/40 px-2 text-xs text-white"
          />
        </label>
        <div className="sm:col-span-2 lg:col-span-4">
          <CrmSubmitButton className="inline-flex min-h-[40px] items-center bg-[#E8C068] px-3 text-[11px] font-semibold uppercase tracking-wider text-[#050505] hover:bg-[#f0cf86]">
            Salva commissione
          </CrmSubmitButton>
        </div>
      </form>
    </details>
  );
}

function CollectedToggle({ row, locale, back }: { row: PrCommissionRow; locale: string; back: string }) {
  return (
    <form action={togglePrCommissionCollectedAction}>
      <HiddenCommon locale={locale} back={back} />
      <input type="hidden" name="orderId" value={row.orderId} />
      <input type="hidden" name="collected" value={row.collected ? '0' : '1'} />
      <CrmSubmitButton
        ariaLabel={row.collected ? `Commissione ${row.orderId} incassata: segna da incassare` : `Segna incassata la commissione ${row.orderId}`}
        className={
          row.collected
            ? 'inline-flex min-h-[40px] items-center gap-1 bg-emerald-400 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#050505] hover:bg-emerald-300'
            : 'inline-flex min-h-[40px] items-center gap-1 border border-amber-300/70 bg-amber-300/10 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-amber-200 hover:bg-amber-300 hover:text-[#050505]'
        }
      >
        {row.collected ? (
          <>
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Incassata
          </>
        ) : (
          <>
            <Clock className="h-3.5 w-3.5" aria-hidden="true" /> Da incassare
          </>
        )}
      </CrmSubmitButton>
    </form>
  );
}

function FlowLines({ lines }: { lines: MoneyFlowLine[] }) {
  if (!lines.length) return <p className="mt-2 text-[11px] text-white/55">Nessuno.</p>;
  return (
    <ul className="mt-2 space-y-1 text-[11px] text-white/75">
      {lines.map((l) => (
        <li key={`${l.orderId}-${l.how}`} className="flex flex-wrap justify-between gap-x-2">
          <span>
            {l.customerName} · {l.venueName}
            {l.eventDate ? ` · ${l.eventDate.slice(8, 10)}/${l.eventDate.slice(5, 7)}` : ''} · <span className="text-white/55">{l.how}</span>
          </span>
          <span className="font-mono text-white">{eur(l.amountCents)}</span>
        </li>
      ))}
    </ul>
  );
}

function PartCell({ p }: { p: EarningsPart }) {
  if (!p.earnedCents) return <td className="py-2 pr-3 font-mono text-white/35">—</td>;
  return (
    <td className="py-2 pr-3 font-mono">
      <span className="text-white">{eur(p.earnedCents)}</span>
      <span className="block text-[10px] text-emerald-300">incassato {eur(p.collectedCents)}</span>
      {p.toCollectCents !== 0 && <span className="block text-[10px] text-amber-200">da incassare {eur(p.toCollectCents)}</span>}
    </td>
  );
}

function EarningsBox({ data }: { data: EarningsBreakdown }) {
  const t = data.totals;
  return (
    <div id="guadagni" data-earnings-breakdown="true" className="scroll-mt-24 border border-emerald-300/50 bg-emerald-300/[0.04] p-4 space-y-3">
      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">Quanto abbiamo guadagnato · da dove · già incassato</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {(
          [
            ['Fee concierge (Stripe)', t.conciergeFee],
            ['Commissioni PR sul prepagato', t.prPrepaid],
            ['Commissioni PR sugli extra in serata', t.prExtra],
            ['Totale', t.total],
          ] as const
        ).map(([label, p]) => (
          <div key={label} className="border border-white/15 bg-black/30 p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/65">{label}</p>
            <p className="mt-1 text-lg font-semibold text-white">{eur(p.earnedCents)}</p>
            <p className="text-[11px] text-emerald-300">incassato {eur(p.collectedCents)}</p>
            <p className="text-[11px] text-amber-200">da incassare {eur(p.toCollectCents)}</p>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-xs">
          <caption className="sr-only">Guadagni per locale e referente</caption>
          <thead className="border-b border-white/15 text-[11px] uppercase tracking-wider text-white/60">
            <tr>
              <th className="py-2 pr-3 font-semibold">Locale</th>
              <th className="py-2 pr-3 font-semibold">Referente</th>
              <th className="py-2 pr-3 font-semibold">Ordini</th>
              <th className="py-2 pr-3 font-semibold">Fee concierge</th>
              <th className="py-2 pr-3 font-semibold">PR prepagato</th>
              <th className="py-2 pr-3 font-semibold">PR extra serata</th>
              <th className="py-2 pr-3 font-semibold">Totale</th>
            </tr>
          </thead>
          <tbody>
            {data.rows.map((r) => (
              <tr key={r.key} className="border-b border-white/10 align-top">
                <td className="py-2 pr-3 font-semibold text-white">{r.venueName}</td>
                <td className="py-2 pr-3 text-white/80">{r.partnerLabel}</td>
                <td className="py-2 pr-3 font-mono text-white/80">{r.ordersCount}</td>
                <PartCell p={r.conciergeFee} />
                <PartCell p={r.prPrepaid} />
                <PartCell p={r.prExtra} />
                <PartCell p={r.total} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-white/70">
        Trattenute Stripe sui bonifici (non legate a un locale): −{eur(data.stripePayoutCostsCents)} · Guadagno netto totale:{' '}
        <strong className="text-white">{eur(data.netTotalEarnedCents)}</strong>
      </p>
    </div>
  );
}

function MoneyFlowsBox({ flows }: { flows: MoneyFlowsSummary }) {
  const me = flows.paidToMe;
  return (
    <div data-money-flows="true" className="border border-sky-300/50 bg-sky-300/[0.05] p-4 space-y-3">
      <p className="text-[11px] font-bold uppercase tracking-wider text-sky-200">Dove hanno pagato i clienti</p>
      <div className="grid gap-3 lg:grid-cols-3">
        <div className="border border-white/15 bg-black/30 p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-white/65">Pagati a me (Stripe e bonifici a Nightlife)</p>
          <p className="mt-1 text-lg font-semibold text-white" data-paid-to-me-cents={me.customersPaidCents}>
            {eur(me.customersPaidCents)}
          </p>
          <dl className="mt-2 space-y-1 text-[11px] text-white/75">
            <div className="flex justify-between gap-2">
              <dt>Quota dei locali</dt>
              <dd className="font-mono text-white">{eur(me.venueShareCents)}</dd>
            </div>
            <div className="flex justify-between gap-2 pl-3">
              <dt>già girata</dt>
              <dd className="font-mono text-emerald-300">{eur(me.venueSharePaidCents)}</dd>
            </div>
            <div className="flex justify-between gap-2 pl-3">
              <dt>da girare</dt>
              <dd className="font-mono text-amber-200">{eur(me.venueShareToPayCents)}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt>Mia fee concierge</dt>
              <dd className="font-mono text-white">{eur(me.myGrossFeeCents)}</dd>
            </div>
            <div className="flex justify-between gap-2 pl-3">
              <dt>− commissioni Stripe</dt>
              <dd className="font-mono text-white/80">{eur(me.stripeFeeCents)}</dd>
            </div>
            <div className="flex justify-between gap-2 pl-3">
              <dt>− trattenute Stripe sui bonifici</dt>
              <dd className="font-mono text-white/80">{eur(me.stripePayoutCostsCents)}</dd>
            </div>
            <div className="flex justify-between gap-2 border-t border-white/10 pt-1 font-semibold">
              <dt>Mia fee netta</dt>
              <dd className="font-mono text-emerald-300">{eur(me.myNetFeeCents)}</dd>
            </div>
          </dl>
        </div>
        <div className="border border-white/15 bg-black/30 p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-white/65">Pagati al locale prima dell’evento</p>
          <p className="mt-1 text-lg font-semibold text-white">{eur(flows.paidToVenueBefore.totalCents)}</p>
          <p className="text-[11px] text-white/60">bonifico al locale o Xceed: a me solo la commissione PR</p>
          <FlowLines lines={flows.paidToVenueBefore.lines} />
        </div>
        <div className="border border-white/15 bg-black/30 p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-white/65">Pagati al locale durante l’evento</p>
          <p className="mt-1 text-lg font-semibold text-white">{eur(flows.paidToVenueDuring.totalCents)}</p>
          <p className="text-[11px] text-white/60">tavoli saldati in serata ed extra degli scontrini: a me solo la commissione PR</p>
          <FlowLines lines={flows.paidToVenueDuring.lines} />
        </div>
      </div>
      <p className="text-[11px] text-white/70">
        Speso in tutto dai clienti nei locali: <strong className="text-white">{eur(flows.totalSpentAtVenuesCents)}</strong> · Commissioni PR su
        tutto: <strong className="text-white">{eur(flows.prCommissionCents)}</strong>
      </p>
    </div>
  );
}

export default function CrmPrCommissionsPanel({
  summary,
  feeSummary,
  moneyFlows,
  earnings,
  locale,
  back,
  customerHrefByOrderId,
}: {
  summary: PrCommissionSummary;
  feeSummary: Pick<FeeEarningsSummary, 'totalGrossAgencyFeeEurCents' | 'totalStripeFeeEurCents' | 'stripePayoutCostsEurCents'>;
  moneyFlows: MoneyFlowsSummary;
  earnings: EarningsBreakdown;
  locale: string;
  back: string;
  customerHrefByOrderId: Record<string, string>;
}) {
  const profit = computeTotalProfit(feeSummary, summary);
  const activePartners = summary.byPartner.filter((p) => p.ordersCount > 0);

  return (
    <section
      id="commissioni-pr"
      data-pr-commissions-panel="true"
      aria-label="Commissioni PR e profitto totale"
      className="scroll-mt-24 border border-emerald-400/45 bg-white/[0.025] p-4 sm:p-5 space-y-4"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 bg-emerald-400 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#050505]">
          <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
          Commissioni PR &amp; Profitto totale
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/65">
          <Lock className="h-3 w-3" aria-hidden="true" /> Riservato: visibile solo nel CRM, mai sul sito né ai clienti
        </span>
      </div>

      <div className="border border-emerald-400/60 bg-emerald-400/[0.07] p-4">
        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-200">
          <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" /> Profitto totale mio
        </p>
        <p className="mt-1 text-2xl font-semibold text-white sm:text-3xl" data-total-profit-cents={profit.totalProfitCents}>
          {eur(profit.totalProfitCents)}
        </p>
        <p className="mt-1 font-mono text-xs text-white/80">
          Fee concierge {eur(profit.conciergeFeeCents)} + Commissioni PR {eur(profit.prCommissionCents)} − Fee Stripe{' '}
          {eur(profit.stripeFeeCents)} − Trattenute Stripe sui bonifici {eur(profit.stripePayoutCostsCents)}
        </p>
        <p className="mt-1 text-xs text-white/70">
          Già in tasca: <strong className="text-white">{eur(profit.profitCollectedCents)}</strong> · Commissioni ancora da
          incassare dai locali: <strong className="text-amber-200">{eur(profit.prToCollectCents)}</strong>
        </p>
      </div>

      <EarningsBox data={earnings} />

      <MoneyFlowsBox flows={moneyFlows} />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="border border-white/15 bg-black/30 p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-white/65">Commissioni PR reali</p>
          <p className="mt-1 text-lg font-semibold text-white">{eur(summary.totalCommissionCents)}</p>
          <p className="text-[11px] text-white/60">
            provvisorie sul prepagato {eur(summary.provisionalCommissionCents)} + extra da scontrini{' '}
            {eur(summary.extraCommissionCents)} ({summary.finalBillCount} scontrini)
          </p>
        </div>
        <div className="border border-white/15 bg-black/30 p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-white/65">Già incassate</p>
          <p className="mt-1 text-lg font-semibold text-emerald-300">{eur(summary.collectedCents)}</p>
          <p className="text-[11px] text-white/60">{summary.collectedCount} ordini</p>
        </div>
        <div className="border border-white/15 bg-black/30 p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-white/65">Da incassare</p>
          <p className="mt-1 text-lg font-semibold text-amber-200">{eur(summary.toCollectCents)}</p>
          <p className="text-[11px] text-white/60">{summary.toCollectCount} ordini</p>
        </div>
        <div className="border border-white/15 bg-black/30 p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-white/65">Base da inserire</p>
          <p className="mt-1 text-lg font-semibold text-white">{summary.needsBaseCount}</p>
          <p className="text-[11px] text-white/60">solo prenotazione: scrivi il conto del locale in «Modifica»</p>
        </div>
      </div>

      {activePartners.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-xs">
            <caption className="sr-only">Commissioni PR per referente</caption>
            <thead className="border-b border-white/15 text-[11px] uppercase tracking-wider text-white/60">
              <tr>
                <th className="py-2 pr-3 font-semibold">Referente</th>
                <th className="py-2 pr-3 font-semibold">%</th>
                <th className="py-2 pr-3 font-semibold">Ordini</th>
                <th className="py-2 pr-3 font-semibold">Commissione</th>
                <th className="py-2 pr-3 font-semibold">Incassata</th>
                <th className="py-2 font-semibold">Da incassare</th>
              </tr>
            </thead>
            <tbody>
              {activePartners.map((p) => (
                <tr key={p.partnerId} className="border-b border-white/10">
                  <td className="py-2 pr-3 font-semibold text-white">{p.label}</td>
                  <td className="py-2 pr-3 font-mono text-white/80">{pct(p.ratePct)}</td>
                  <td className="py-2 pr-3 font-mono text-white/80">{p.ordersCount}</td>
                  <td className="py-2 pr-3 font-mono text-white">{eur(p.commissionCents)}</td>
                  <td className="py-2 pr-3 font-mono text-emerald-300">{eur(p.collectedCents)}</td>
                  <td className="py-2 font-mono text-amber-200">{eur(p.toCollectCents)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-xs">
          <caption className="sr-only">Commissioni PR per ordine</caption>
          <thead className="border-b border-white/15 text-[11px] uppercase tracking-wider text-white/60">
            <tr>
              <th className="py-2 pr-3 font-semibold">Pagato</th>
              <th className="py-2 pr-3 font-semibold">Ordine · cliente</th>
              <th className="py-2 pr-3 font-semibold">Locale</th>
              <th className="py-2 pr-3 font-semibold">Referente</th>
              <th className="py-2 pr-3 font-semibold">Prepagato</th>
              <th className="py-2 pr-3 font-semibold">Scontrino finale</th>
              <th className="py-2 pr-3 font-semibold">Commissione</th>
              <th className="py-2 font-semibold">Stato</th>
            </tr>
          </thead>
          <tbody>
            {summary.rows.map((row) => (
              <tr key={row.orderId} className="border-b border-white/10 align-top" data-pr-order={row.orderId}>
                <td className="py-2 pr-3 font-mono text-white/80">
                  {fmtDate(row.paidAt)}
                  {row.eventDate && <span className="block text-[10px] text-white/55">evento {fmtDate(row.eventDate)}</span>}
                </td>
                <td className="py-2 pr-3">
                  {customerHrefByOrderId[row.orderId] ? (
                    <Link
                      prefetch={false}
                      href={customerHrefByOrderId[row.orderId]}
                      className="font-mono text-[11px] text-[#E8C068] hover:underline"
                    >
                      {row.orderId}
                    </Link>
                  ) : (
                    <span className="font-mono text-[11px] text-white/80">{row.orderId}</span>
                  )}
                  <span className="block font-semibold text-white">{row.customerName || '—'}</span>
                  {row.note && <span className="block text-[11px] text-white/60">{row.note}</span>}
                </td>
                <td className="py-2 pr-3 text-white/85">{row.venueName}</td>
                <td className="py-2 pr-3 text-white/85">
                  {row.partnerId ? PR_PARTNER_BY_ID[row.partnerId].label : '—'}
                  <span className="block font-mono text-[11px] text-white/60">
                    {pct(row.ratePct)}
                    {row.rateIsCustom ? ' (a mano)' : ''}
                  </span>
                </td>
                <td className="py-2 pr-3 font-mono text-white/85">
                  {row.needsBase ? <span className="font-semibold text-amber-200">da inserire</span> : eur(row.baseCents)}
                  {row.baseIsCustom && <span className="block text-[10px] text-white/55">scritta a mano</span>}
                </td>
                <td className="py-2 pr-3 font-mono text-white/85">
                  {row.actualSpendCents !== null ? (
                    <>
                      {eur(row.actualSpendCents)}
                      <span className="block text-[10px] text-white/60">extra {eur(row.extraSpendCents)}</span>
                      {row.spendNote && <span className="block text-[10px] text-white/55">{row.spendNote}</span>}
                    </>
                  ) : (
                    <span className="text-[11px] text-white/50">non ancora</span>
                  )}
                </td>
                <td className="py-2 pr-3 font-mono">
                  <span className="text-sm font-semibold text-white">{eur(row.commissionCents)}</span>
                  <span className="block text-[10px] text-white/60">
                    {row.actualSpendCents !== null
                      ? `reale · provvisoria era ${eur(row.provisionalCommissionCents)}`
                      : 'provvisoria (sul prepagato)'}
                  </span>
                </td>
                <td className="py-2">
                  <CollectedToggle row={row} locale={locale} back={back} />
                  {(row.collected || row.receivedCents > 0) && (
                    <span className="mt-0.5 block text-[10px] text-white/60">
                      versati {eur(row.collected ? row.commissionCents : row.receivedCents)}
                      {row.collectedAt ? ` il ${fmtDate(row.collectedAt)}` : ''}
                      {row.toCollectCents > 0 ? ` · mancano ${eur(row.toCollectCents)}` : ''}
                    </span>
                  )}
                  <OrderEditForm row={row} locale={locale} back={back} />
                </td>
              </tr>
            ))}
            {summary.rows.length === 0 && (
              <tr>
                <td colSpan={8} className="py-3 text-white/65">
                  Nessun ordine pagato per i locali con accordo.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {summary.unassignedRows.length > 0 && (
        <details className="border border-white/15 bg-black/20 p-3">
          <summary className="cursor-pointer text-xs font-semibold text-white">
            Ordini pagati senza referente ({summary.unassignedRows.length}): nessuna commissione finché non ne scegli uno
          </summary>
          <ul className="mt-2 space-y-2">
            {summary.unassignedRows.map((row) => (
              <li key={row.orderId} className="flex flex-wrap items-center gap-2 text-xs text-white/85" data-pr-unassigned={row.orderId}>
                <span className="font-mono text-[11px] text-white/70">{fmtDate(row.paidAt)}</span>
                <span className="font-mono text-[11px]">{row.orderId}</span>
                <span className="font-semibold text-white">{row.customerName || '—'}</span>
                <span>· {row.venueName}</span>
                <span className="font-mono">· quota locale {eur(row.venueShareCents)}</span>
                <form action={updatePrOrderCommissionAction} className="flex items-center gap-1.5">
                  <HiddenCommon locale={locale} back={back} />
                  <input type="hidden" name="orderId" value={row.orderId} />
                  <select
                    name="partnerId"
                    aria-label={`Referente per l'ordine ${row.orderId}`}
                    defaultValue={row.partnerSource === 'ordine' ? 'none' : ''}
                    className="min-h-[36px] border border-white/25 bg-black/40 px-2 text-xs text-white"
                  >
                    <PartnerOptions includeAuto="Come il locale" />
                  </select>
                  <CrmSubmitButton className="inline-flex min-h-[36px] items-center border border-[#E8C068]/60 px-2.5 text-[11px] font-semibold uppercase text-[#E8C068] hover:bg-[#E8C068] hover:text-[#050505]">
                    Salva
                  </CrmSubmitButton>
                </form>
              </li>
            ))}
          </ul>
        </details>
      )}

      <details className="border border-white/15 bg-black/20 p-3" data-external-sale-form="true">
        <summary className="cursor-pointer text-xs font-semibold text-white">
          Registra una vendita fuori dal sito (bonifico, Xceed o pagato al locale): entra in ordini, scheda cliente e commissioni
        </summary>
        <form action={recordExternalSaleAction} className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <HiddenCommon locale={locale} back={back} />
          <label className="text-[11px] text-white/70">
            Pagato con
            <select name="channel" defaultValue="bonifico" className={INPUT}>
              <option value="bonifico">Bonifico a noi</option>
              <option value="xceed">Xceed (incassa il locale)</option>
              <option value="locale_prima">Pagato al locale prima dell’evento (bonifico al locale)</option>
              <option value="locale">Pagato al locale in serata</option>
            </select>
          </label>
          <label className="text-[11px] text-white/70">
            Nome e cognome
            <input name="fullName" required maxLength={120} className={INPUT} />
          </label>
          <label className="text-[11px] text-white/70">
            WhatsApp (con prefisso)
            <input name="whatsapp" inputMode="tel" placeholder="+39…" className={INPUT} />
          </label>
          <label className="text-[11px] text-white/70">
            Email
            <input name="email" type="email" className={INPUT} />
          </label>
          <label className="text-[11px] text-white/70">
            Locale
            <select name="venueId" required defaultValue="" className={INPUT}>
              <option value="" disabled>
                Scegli…
              </option>
              {VENUE_OPTIONS.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-[11px] text-white/70">
            Data evento
            <input name="eventDate" type="date" required className={INPUT} />
          </label>
          <label className="text-[11px] text-white/70">
            Cosa ha comprato
            <input name="title" required maxLength={160} placeholder="es. Cena di gala x2" className={INPUT} />
          </label>
          <label className="text-[11px] text-white/70">
            Persone
            <input name="guests" type="number" min={1} max={500} required defaultValue={2} className={INPUT} />
          </label>
          <label className="text-[11px] text-white/70">
            Importo pagato € (prezzo del locale)
            <input name="amount" inputMode="decimal" required placeholder="es. 1.320" className={INPUT} />
          </label>
          <label className="text-[11px] text-white/70">
            Fee concierge incassata € (di solito 0)
            <input name="fee" inputMode="decimal" placeholder="0" className={INPUT} />
          </label>
          <label className="text-[11px] text-white/70">
            Pagato il
            <input name="paidOn" type="date" required className={INPUT} />
          </label>
          <label className="text-[11px] text-white/70">
            Nota
            <input name="note" maxLength={300} className={INPUT} />
          </label>
          <div className="sm:col-span-2 lg:col-span-4">
            <CrmSubmitButton className="inline-flex min-h-[40px] items-center bg-[#E8C068] px-3 text-[11px] font-semibold uppercase tracking-wider text-[#050505] hover:bg-[#f0cf86]">
              Registra vendita
            </CrmSubmitButton>
            <span className="ml-2 text-[11px] text-white/60">Nessun messaggio parte verso il cliente.</span>
          </div>
        </form>
      </details>

      <details className="border border-white/15 bg-black/20 p-3">
        <summary className="cursor-pointer text-xs font-semibold text-white">
          Referente per locale ({summary.venues.length} locali): la scelta vale per tutti gli ordini del locale
        </summary>
        <ul className="mt-2 grid gap-2 lg:grid-cols-2">
          {summary.venues.map((v) => (
            <li key={v.venueKey} className="flex flex-wrap items-center gap-2 text-xs text-white/85">
              <span className="min-w-[10rem] font-semibold text-white">{v.venueName}</span>
              <span className="text-[11px] text-white/60">
                {v.ordersCount} ord. · {v.partnerId ? PR_PARTNER_BY_ID[v.partnerId].label : 'nessuna commissione'}
                {v.isManual ? ' (scelto)' : ''}
              </span>
              <form action={setPrVenuePartnerAction} className="flex items-center gap-1.5">
                <HiddenCommon locale={locale} back={back} />
                <input type="hidden" name="venueKey" value={v.venueKey} />
                <select
                  name="partnerId"
                  aria-label={`Referente per ${v.venueName}`}
                  defaultValue={v.isManual ? v.partnerId || 'none' : ''}
                  className="min-h-[36px] border border-white/25 bg-black/40 px-2 text-xs text-white"
                >
                  <PartnerOptions includeAuto="Automatico" />
                </select>
                <CrmSubmitButton className="inline-flex min-h-[36px] items-center border border-[#E8C068]/60 px-2.5 text-[11px] font-semibold uppercase text-[#E8C068] hover:bg-[#E8C068] hover:text-[#050505]">
                  Salva
                </CrmSubmitButton>
              </form>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
