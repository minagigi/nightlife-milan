import Link from 'next/link';
import { Building2, CheckCircle2, Clock } from 'lucide-react';
import { buildTabHref, type CrmVistaTab } from '@/lib/crmNav';
import type { VenuePayoutBreakdownRow, VenuePayoutSummary } from '@/lib/crmVenuePayout';
import { formatEurFromCents } from '@/lib/single-pass/catalog';
import CrmSubmitButton from '@/components/crm/CrmSubmitButton';
import { addVenuePartialPaymentAction, removeVenuePartialPaymentAction } from '@/app/(crm)/[locale]/crm/customer/actions';

export default function CrmVenuePayoutPanel({
  summary,
  crmPath,
  vista,
  activeSub,
  channelFilter,
  venueFilter,
  query,
  ord,
  locale = 'it',
  customerIdByOrderId = {},
  back = '',
}: {
  summary: VenuePayoutSummary;
  crmPath: string;
  vista: CrmVistaTab;
  activeSub: string;
  channelFilter: string;
  venueFilter: string;
  query: string;
  ord: string;
  /** Per i moduli dei pagamenti parziali al locale. */
  locale?: string;
  customerIdByOrderId?: Record<string, string>;
  back?: string;
}) {
  const hrefForSub = (sub: string) =>
    buildTabHref(crmPath, {
      vista: vista === 'paid' ? 'paid' : 'paid',
      sub,
      channel: channelFilter,
      venue: venueFilter,
      q: query,
      ord,
    });

  // Il locale ha una chiave unica (crmVenueCanonical): il filtro prende tutti i suoi ordini, comunque fosse scritto il nome.
  const hrefForVenueRow = (row: VenuePayoutBreakdownRow, sub: string) =>
    buildTabHref(crmPath, {
      vista: 'paid',
      sub,
      channel: channelFilter,
      venue: row.venueKey,
      q: query,
      ord,
    });

  const hrefForOrder = (orderId: string) =>
    buildTabHref(crmPath, { vista: 'paid', q: orderId });

  const fmtDate = (iso: string | null) => {
    if (!iso) return '—';
    const d = new Date(iso.length === 10 ? `${iso}T12:00:00Z` : iso);
    return Number.isNaN(d.getTime())
      ? iso
      : d.toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Europe/Rome' });
  };

  return (
    <section
      data-venue-payout-panel="true"
      aria-label="Contabilità pagamenti ai locali"
      className="border border-[#E8C068]/40 bg-white/[0.025] p-4 sm:p-5 space-y-4"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-[#E8C068] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#050505]">
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              Contabilità Pagamenti ai Locali
            </span>
            <span className="font-mono text-xs text-white/70">
              Separazione tra ordini già saldati ai locali e ordini ancora da saldare
            </span>
          </div>
          <h2 className="mt-2 text-lg font-semibold text-white sm:text-xl">
            Da pagare ai locali: {formatEurFromCents(summary.toPayCents, 'it')} ({summary.toPayCount}{' '}
            {summary.toPayCount === 1 ? 'ordine' : 'ordini'}) · Già pagati ai locali:{' '}
            {formatEurFromCents(summary.paidCents, 'it')} ({summary.paidCount}{' '}
            {summary.paidCount === 1 ? 'ordine' : 'ordini'})
          </h2>
          <p className="mt-1 text-xs text-white/65">
            Il calcolo usa il costo vivo inserito sull&apos;ordine (se presente), altrimenti la quota base del locale al
            netto delle nostre commissioni. Gli ordini di sola prenotazione ({summary.notApplicablePaidCount}) e i
            rimborsati contano 0,00 € verso il locale.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={hrefForSub(activeSub === 'venue_to_pay' ? 'all' : 'venue_to_pay')}
            prefetch={false}
            className={`inline-flex min-h-[44px] items-center gap-1.5 px-3.5 text-xs font-semibold uppercase tracking-wider transition ${
              activeSub === 'venue_to_pay'
                ? 'bg-amber-300 text-[#050505]'
                : 'border border-amber-300/50 bg-amber-950/30 text-amber-200 hover:bg-amber-900/45'
            }`}
          >
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Solo da pagare ({summary.toPayCount})
          </Link>
          <Link
            href={hrefForSub(activeSub === 'venue_paid' ? 'all' : 'venue_paid')}
            prefetch={false}
            className={`inline-flex min-h-[44px] items-center gap-1.5 px-3.5 text-xs font-semibold uppercase tracking-wider transition ${
              activeSub === 'venue_paid'
                ? 'bg-emerald-400 text-[#050505]'
                : 'border border-emerald-400/50 bg-emerald-950/30 text-emerald-200 hover:bg-emerald-900/45'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            Solo già pagati ({summary.paidCount})
          </Link>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Link
          href={hrefForSub('venue_to_pay')}
          prefetch={false}
          className="block border border-amber-300/40 bg-amber-950/20 p-3.5 transition hover:border-amber-200"
        >
          <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
            Ancora da pagare ai locali
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-white">
            {formatEurFromCents(summary.toPayCents, 'it')}
          </p>
          <p className="mt-1 text-xs text-amber-200">
            {summary.toPayCount} {summary.toPayCount === 1 ? 'ordine' : 'ordini'} su {summary.venuesToPayCount}{' '}
            {summary.venuesToPayCount === 1 ? 'locale' : 'locali'}
          </p>
        </Link>

        <Link
          href={hrefForSub('venue_paid')}
          prefetch={false}
          className="block border border-emerald-400/40 bg-emerald-950/20 p-3.5 transition hover:border-emerald-300"
        >
          <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
            Già pagato ai locali
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-white">
            {formatEurFromCents(summary.paidCents, 'it')}
          </p>
          <p className="mt-1 text-xs text-emerald-200">
            {summary.paidCount} {summary.paidCount === 1 ? 'ordine saldato' : 'ordini saldati'}
          </p>
        </Link>

        <div className="border border-white/15 bg-black/30 p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-white/60">
            Totale quota locali (Pagato + Da pagare)
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-white">
            {formatEurFromCents(summary.totalVenueCents, 'it')}
          </p>
          <p className="mt-1 text-xs text-white/65">
            {summary.notApplicablePaidCount > 0
              ? `${summary.notApplicablePaidCount} ordini di sola prenotazione a 0,00 € per il locale`
              : 'Nessun ordine a 0,00 € per il locale'}
          </p>
        </div>
      </div>

      {summary.byVenue.length > 0 && (
        <div className="overflow-x-auto border border-white/12">
          <table className="w-full text-left text-xs">
            <thead className="bg-white/[0.04] text-[11px] uppercase tracking-wider text-white/55">
              <tr>
                <th className="p-2.5 font-semibold">Locale</th>
                <th className="p-2.5 text-right font-semibold">Da pagare al locale</th>
                <th className="p-2.5 text-right font-semibold">Già pagato al locale</th>
                <th className="p-2.5 text-right font-semibold">Totale locale</th>
                <th className="p-2.5 text-right font-semibold">Filtra ordini</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {summary.byVenue.map((row) => (
                <tr key={row.venueKey} className="hover:bg-white/[0.025]">
                  <td className="p-2.5 font-semibold text-white">{row.venueName}</td>
                  <td className="p-2.5 text-right font-mono">
                    {row.toPayCents > 0 ? (
                      <span className="font-bold text-amber-200">
                        {formatEurFromCents(row.toPayCents, 'it')} ({row.toPayOrdersCount})
                      </span>
                    ) : (
                      <span className="text-white/45">0,00 €</span>
                    )}
                  </td>
                  <td className="p-2.5 text-right font-mono">
                    {row.paidCents > 0 ? (
                      <span className="font-bold text-emerald-300">
                        {formatEurFromCents(row.paidCents, 'it')} ({row.paidOrdersCount})
                      </span>
                    ) : (
                      <span className="text-white/45">0,00 €</span>
                    )}
                  </td>
                  <td className="p-2.5 text-right font-mono text-white/85">
                    {formatEurFromCents(row.totalCents, 'it')} ({row.totalOrdersCount})
                  </td>
                  <td className="p-2.5 text-right">
                    <div className="inline-flex flex-wrap justify-end gap-1.5">
                      {row.toPayOrdersCount > 0 && (
                        <Link
                          href={hrefForVenueRow(row, 'venue_to_pay')}
                          prefetch={false}
                          className="inline-flex min-h-[36px] items-center border border-amber-300/45 bg-amber-950/30 px-2.5 text-[11px] font-semibold text-amber-200 hover:bg-amber-900/45"
                        >
                          Da pagare ({row.toPayOrdersCount})
                        </Link>
                      )}
                      {row.paidOrdersCount > 0 && (
                        <Link
                          href={hrefForVenueRow(row, 'venue_paid')}
                          prefetch={false}
                          className="inline-flex min-h-[36px] items-center border border-emerald-400/45 bg-emerald-950/30 px-2.5 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-900/45"
                        >
                          Già pagati ({row.paidOrdersCount})
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {summary.byVenue.length > 0 && (
        <div data-venue-orders="true" className="space-y-2">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/70">Ordini divisi per locale</h3>
          {summary.byVenue.map((row) => (
            <details
              key={`ordini-${row.venueKey}`}
              data-venue-key={row.venueKey}
              open={venueFilter === row.venueKey}
              className="border border-white/12 bg-white/[0.02]"
            >
              <summary className="flex min-h-[44px] cursor-pointer flex-wrap items-center justify-between gap-2 px-3 py-2 text-sm">
                <span className="font-semibold text-white">{row.venueName}</span>
                <span className="font-mono text-xs text-white/70">
                  {row.totalOrdersCount} {row.totalOrdersCount === 1 ? 'ordine' : 'ordini'} · quota locale{' '}
                  {formatEurFromCents(row.totalCents, 'it')}
                  {row.paidCents > 0 && (
                    <span className="text-emerald-300"> · pagato {formatEurFromCents(row.paidCents, 'it')}</span>
                  )}
                  {row.toPayCents > 0 && (
                    <span className="text-amber-200"> · rimanente {formatEurFromCents(row.toPayCents, 'it')}</span>
                  )}
                </span>
              </summary>
              <div className="overflow-x-auto border-t border-white/10">
                <table className="w-full text-left text-xs">
                  <thead className="bg-white/[0.04] text-[11px] uppercase tracking-wider text-white/55">
                    <tr>
                      <th className="p-2 font-semibold">Ordine</th>
                      <th className="p-2 font-semibold">Pagato il</th>
                      <th className="p-2 font-semibold">Cliente</th>
                      <th className="p-2 font-semibold">Cosa</th>
                      <th className="p-2 font-semibold">Serata</th>
                      <th className="p-2 text-right font-semibold">Incassato</th>
                      <th className="p-2 text-right font-semibold">Quota locale</th>
                      <th className="p-2 text-right font-semibold">Pagato al locale</th>
                      <th className="p-2 text-right font-semibold">Rimanente</th>
                      <th className="p-2 font-semibold">Pagamento parziale</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {row.orders.map((o) => (
                      <tr key={o.orderId}>
                        <td className="p-2 font-mono">
                          <Link href={hrefForOrder(o.orderId)} prefetch={false} className="underline hover:text-[#E8C068]">
                            {o.orderId}
                          </Link>
                        </td>
                        <td className="p-2 whitespace-nowrap">{fmtDate(o.paidAt)}</td>
                        <td className="p-2 text-white">{o.customerName || '—'}</td>
                        <td className="p-2 text-white/80">{o.itemTitles.join(' · ')}</td>
                        <td className="p-2 whitespace-nowrap">{fmtDate(o.eventDate)}</td>
                        <td className="p-2 text-right font-mono">{formatEurFromCents(o.orderTotalCents, 'it')}</td>
                        <td className="p-2 text-right font-mono font-semibold">{formatEurFromCents(o.venueCents, 'it')}</td>
                        <td className="p-2 text-right font-mono text-emerald-300">{formatEurFromCents(o.paidSoFarCents, 'it')}</td>
                        <td className="p-2 text-right font-mono">
                          {o.remainingCents > 0 ? (
                            <span className="font-semibold text-amber-200">{formatEurFromCents(o.remainingCents, 'it')}</span>
                          ) : (
                            <span className="text-emerald-300">Saldato</span>
                          )}
                        </td>
                        <td className="p-2 align-top">
                          {o.partialPayments.length > 0 && (
                            <ul className="mb-1.5 space-y-1" data-partial-payments={o.orderId}>
                              {o.partialPayments.map((pp) => (
                                <li key={pp.id} className="flex flex-wrap items-center gap-1.5 text-white/80">
                                  <span className="font-mono">{formatEurFromCents(pp.amountCents, 'it')}</span>
                                  <span className="text-white/55">{fmtDate(pp.paidAt)}</span>
                                  {pp.note && <span className="text-white/55">· {pp.note}</span>}
                                  <form action={removeVenuePartialPaymentAction}>
                                    <input type="hidden" name="customerId" value={customerIdByOrderId[o.orderId] || ''} />
                                    <input type="hidden" name="locale" value={locale} />
                                    <input type="hidden" name="orderId" value={o.orderId} />
                                    <input type="hidden" name="paymentId" value={pp.id} />
                                    <input type="hidden" name="originView" value="paid_table" />
                                    <input type="hidden" name="back" value={back} />
                                    <CrmSubmitButton className="min-h-[28px] border border-white/25 px-1.5 text-[10px] text-white/70 hover:bg-white/10">
                                      Togli
                                    </CrmSubmitButton>
                                  </form>
                                </li>
                              ))}
                            </ul>
                          )}
                          {o.remainingCents > 0 && customerIdByOrderId[o.orderId] && (
                            <form action={addVenuePartialPaymentAction} className="flex flex-wrap items-end gap-1.5" data-partial-form={o.orderId}>
                              <input type="hidden" name="customerId" value={customerIdByOrderId[o.orderId]} />
                              <input type="hidden" name="locale" value={locale} />
                              <input type="hidden" name="orderId" value={o.orderId} />
                              <input type="hidden" name="originView" value="paid_table" />
                              <input type="hidden" name="back" value={back} />
                              <label className="text-[10px] text-white/60">
                                Importo €
                                <input
                                  name="amount"
                                  inputMode="decimal"
                                  required
                                  placeholder="500"
                                  aria-label={`Importo pagato al locale per ${o.orderId}`}
                                  className="mt-0.5 block h-9 w-20 border border-white/20 bg-[#17191c] px-2 text-xs text-white"
                                />
                              </label>
                              <label className="text-[10px] text-white/60">
                                Data
                                <input
                                  type="date"
                                  name="paidAt"
                                  className="mt-0.5 block h-9 w-32 border border-white/20 bg-[#17191c] px-2 text-xs text-white"
                                />
                              </label>
                              <label className="text-[10px] text-white/60">
                                Nota
                                <input
                                  name="note"
                                  maxLength={200}
                                  placeholder="bonifico, contanti…"
                                  className="mt-0.5 block h-9 w-28 border border-white/20 bg-[#17191c] px-2 text-xs text-white"
                                />
                              </label>
                              <CrmSubmitButton className="h-9 bg-[#E8C068] px-2.5 text-[11px] font-semibold text-[#050505] hover:bg-[#f0cf85]">
                                Registra
                              </CrmSubmitButton>
                            </form>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          ))}
        </div>
      )}
    </section>
  );
}
