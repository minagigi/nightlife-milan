import {
  computeTotalProfit,
  emptyPrCommissionState,
  summarizePrCommissions,
  type PrCommissionState,
} from '@/lib/crmPrCommissions';
import CrmNav from '@/components/crm/CrmNav';
import CrmUnreadNotice from '@/components/crm/CrmUnreadNotice';
import CrmSubmitButton from '@/components/crm/CrmSubmitButton';
import { reconcileCrmEcommerceAction } from '@/app/(crm)/[locale]/crm/actions';
import { getCrmAuthCopy } from '@/lib/crmAuthCopy';
import { countDueFollowUps } from '@/lib/crmClientList';
import { summarizeFeeEarnings, summarizeVenuePayouts } from '@/lib/crmFulfillment';
import {
  DIARY_DAY_STEPS,
  DIARY_FILTERS,
  diaryAmountLabel,
  diaryHref,
  diaryTimeLabel,
  fulfillmentQueues,
  groupDiaryByDay,
  type DiaryDays,
  type DiaryEvent,
  type DiaryFilter,
} from '@/lib/crmDiary';
import type { DiaryHomeData } from '@/lib/crmDiaryData';
import { todayInRome } from '@/lib/eventDateParse';
import type { StripePayoutsSnapshot } from '@/lib/single-pass/types';

/**
 * Home del CRM: i fatti in ordine di tempo, dal più recente, divisi per giorno.
 * Pagina chiara `c360`; i link restano normali, il cambio pagina veloce sta in CrmSoftNav (layout).
 */
export default function CrmDiaryHome({
  crmPath,
  locale,
  tipo,
  giorni,
  data,
  now = new Date(),
  prState,
  payoutsSnapshot,
}: {
  crmPath: string;
  locale: string;
  tipo: DiaryFilter;
  giorni: DiaryDays;
  data: DiaryHomeData;
  now?: Date;
  /** Commissioni PR riservate (16 dic 2026). */
  prState?: PrCommissionState;
  /** Trattenute Stripe sui bonifici: senza, il profitto totale è diverso da quello delle altre pagine. */
  payoutsSnapshot: StripePayoutsSnapshot | null;
}) {
  const authCopy = getCrmAuthCopy(locale);
  const currentHref = diaryHref(crmPath, { tipo, giorni });
  const { toBuy, toSend } = fulfillmentQueues(data.orders, now);
  const venueSummary = summarizeVenuePayouts(data.orders);
  const feeSummary = summarizeFeeEarnings(data.orders, payoutsSnapshot, now);
  const prSummary = summarizePrCommissions(data.orders, prState || emptyPrCommissionState());
  const totalProfit = computeTotalProfit(feeSummary, prSummary);
  const eur = (cents: number) =>
    new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(cents / 100);
  const followUps = countDueFollowUps(data.customers, todayInRome(now));
  const days = groupDiaryByDay(data.events, now);
  const nextDays = DIARY_DAY_STEPS.find((step) => step > giorni) || null;
  const lastDay = days[days.length - 1]?.dayKey || '';

  const customerHref = (event: DiaryEvent): string =>
    `${crmPath}/customer/${event.customerId}?back=${encodeURIComponent(currentHref)}${event.orderId ? `#ordine-${event.orderId}` : ''}`;

  return (
    <main className="crm-shell c360 c360-page">
      <div className="c360-wrap">
        <CrmNav crmPath={crmPath} active="diario" />
        <CrmUnreadNotice count={data.unreadOrders} />

        <header className="crm-diary-head">
          <h1 className="c360-display">Diario</h1>
          <div className="c360-row">
            <a className="c360-btn c360-btn--accent" href={`${crmPath}/clienti?nuovo=1#nuovo`}>
              + Nuovo cliente
            </a>
            <form action={reconcileCrmEcommerceAction}>
              <input type="hidden" name="locale" value={locale} />
              <input type="hidden" name="vista" value="ecommerce" />
              <input type="hidden" name="back" value={`${crmPath}?vista=ecommerce`} />
              <CrmSubmitButton className="c360-btn">Sincronizza pagamenti</CrmSubmitButton>
            </form>
            <a className="c360-btn c360-btn--ghost" href={`${crmPath}/credentials`}>
              {authCopy.headerCredentialsBtn}
            </a>
            <form action="/api/crm/logout" method="post">
              <input type="hidden" name="locale" value={locale} />
              <button type="submit" className="c360-btn c360-btn--ghost">
                {authCopy.headerLogoutBtn}
              </button>
            </form>
          </div>
        </header>

        <form method="get" action={`${crmPath}/clienti`} role="search" className="crm-diary-search">
          <label>
            Cerca un cliente per nome, telefono, email o ordine
            <input type="search" name="q" required placeholder="Es. Rossi, 333 123 4567, NLM-SP" />
          </label>
          <button type="submit" className="c360-btn">
            Cerca
          </button>
        </form>

        <div className="crm-diary-queues" role="group" aria-label="Lavorazioni da fare">
          <a
            href={`${crmPath}?coda=da_acquistare`}
            className={`crm-diary-queue${toBuy.length > 0 ? ' crm-diary-queue--urgent' : ''}`}
          >
            <strong>{toBuy.length}</strong> {toBuy.length === 1 ? 'biglietto o prenotazione da fare' : 'biglietti o prenotazioni da fare'}
          </a>
          <a href={`${crmPath}?coda=da_inviare`} className="crm-diary-queue">
            <strong>{toSend.length}</strong> {toSend.length === 1 ? 'acquistato da inviare al cliente' : 'acquistati da inviare al cliente'}
          </a>
          <a
            href={`${crmPath}?vista=paid&sub=venue_to_pay`}
            className={`crm-diary-queue${venueSummary.toPayCount > 0 ? ' crm-diary-queue--urgent' : ''}`}
          >
            <strong>{venueSummary.toPayCount}</strong>{' '}
            {venueSummary.toPayCount === 1 ? 'ordine da pagare al locale' : 'ordini da pagare ai locali'} ({eur(venueSummary.toPayCents)})
          </a>
          <a href={`${crmPath}?vista=paid&sub=venue_paid`} className="crm-diary-queue">
            <strong>{venueSummary.paidCount}</strong>{' '}
            {venueSummary.paidCount === 1 ? 'già pagato al locale' : 'già pagati ai locali'} ({eur(venueSummary.paidCents)})
          </a>
          <a href={`${crmPath}?vista=fees`} className="crm-diary-queue">
            Guadagno mie fee netto: <strong>{eur(feeSummary.totalNetAgencyFeeEurCents)}</strong> (lordo{' '}
            {eur(feeSummary.totalGrossAgencyFeeEurCents)})
          </a>
          <a href={`${crmPath}?vista=fees#commissioni-pr`} className="crm-diary-queue">
            Profitto totale: <strong>{eur(totalProfit.totalProfitCents)}</strong> (commissioni PR{' '}
            {eur(prSummary.totalCommissionCents)}, da incassare {eur(prSummary.toCollectCents)})
          </a>
        </div>

        <a
          href={`${crmPath}/clienti?ricontatto=1&ord=ricontatto#da-ricontattare`}
          className={`crm-diary-queue crm-diary-reminders${followUps.due > 0 ? ' crm-diary-reminders--due' : ''}`}
        >
          Da ricontattare oggi: <strong>{followUps.due}</strong>
          {followUps.late > 0 && <span>(di cui {followUps.late} in ritardo)</span>}
        </a>

        <nav className="c360-tabs" aria-label="Tipo di fatti">
          {DIARY_FILTERS.map((f) => (
            <a
              key={f.id}
              className="c360-tab"
              href={diaryHref(crmPath, { tipo: f.id, giorni })}
              aria-current={f.id === tipo ? 'page' : undefined}
            >
              {f.label}
            </a>
          ))}
        </nav>

        {(data.partial || data.profilesCapped) && (
          <p className="c360-muted" style={{ margin: 0 }}>
            Per vedere tutte le note di un cliente apri la sua scheda.
          </p>
        )}

        {days.length === 0 ? (
          <p className="c360-card" style={{ margin: 0 }}>
            Nessun fatto in questi giorni.
          </p>
        ) : (
          days.map((day) => (
            <section key={day.dayKey} id={`giorno-${day.dayKey}`} className="crm-diary-day" aria-labelledby={`titolo-${day.dayKey}`}>
              <h2 id={`titolo-${day.dayKey}`} className="c360-display">
                {day.label}
              </h2>
              <ol className="crm-diary">
                {day.events.map((event) => (
                  <li key={event.id} className="crm-diary-row">
                    <span className="crm-diary-time">{diaryTimeLabel(event)}</span>
                    <span className="crm-diary-kind">
                      <span className={`c360-badge c360-badge--${event.tone}`}>{event.label}</span>
                    </span>
                    <span className="crm-diary-body">
                      {event.customerId ? (
                        <a className="crm-diary-name" href={customerHref(event)}>
                          {event.customerName}
                        </a>
                      ) : (
                        <span className="crm-diary-name crm-diary-name--plain">{event.customerName}</span>
                      )}
                      <span className="crm-diary-text">{event.text}</span>
                    </span>
                    <span className="crm-diary-amount">{diaryAmountLabel(event.amountCents)}</span>
                  </li>
                ))}
              </ol>
            </section>
          ))
        )}

        <footer className="crm-diary-more">
          {data.eventsCapped ? (
            <p className="c360-muted" style={{ margin: 0 }}>
              Qui sopra ci sono i giorni più recenti. Per vedere quelli prima scegli un tipo di fatti, ad esempio Pagamenti.
            </p>
          ) : nextDays ? (
            <a className="c360-btn c360-btn--ghost" href={diaryHref(crmPath, { tipo, giorni: nextDays }, lastDay ? `giorno-${lastDay}` : undefined)}>
              Carica i giorni precedenti
            </a>
          ) : (
            <p className="c360-muted" style={{ margin: 0 }}>
              Per fatti più vecchi apri la scheda del cliente o la sezione Ordini.
            </p>
          )}
          {data.ordersCapped && (
            <p className="c360-muted" style={{ margin: 0 }}>
              Il diario legge gli ultimi 1000 ordini: quelli più vecchi sono nella sezione Ordini.
            </p>
          )}
        </footer>
      </div>
    </main>
  );
}
