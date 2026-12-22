import {
  LEAD_STAGES,
  type Customer360,
} from '@/lib/crmCustomer360';
import CrmSubmitButton from '@/components/crm/CrmSubmitButton';
import {
  effectiveFulfillmentStatus,
  fulfillmentBadgeForOrder,
  isReservationOnlyOrder,
  orderEventDate,
  orderAmountTextsIt,
  orderHeadline,
  resolveOrderVenuePayout,
} from '@/lib/crmFulfillment';
import { customerIdForOrder } from '@/lib/crmIdentity';
import { fulfillmentQueues } from '@/lib/crmDiary';
import { formatOrderAmountForCustomer } from '@/lib/crmOperations';
import { isBlockedEmailRecipient } from '@/lib/emailTransport';
import { daysUntilEvent } from '@/lib/eventDateParse';
import type { SinglePassOrder } from '@/lib/single-pass/types';
import {
  confirmReservationDoneAction,
  createCustomerAction,
  quickFulfillmentAction,
  rejectReservationAndRefundAction,
  savePipelineAction,
  syncAllStripeSalesAction,
  toggleOrderVenuePayoutAction,
} from '@/app/(crm)/[locale]/crm/customer/actions';

export type CrmCoda = 'tutti' | 'da_acquistare' | 'da_inviare' | 'completati' | 'pipeline';

export function parseCoda(raw: string): CrmCoda {
  return raw === 'da_acquistare' || raw === 'da_inviare' || raw === 'completati' || raw === 'pipeline' ? raw : 'tutti';
}

const eur = (cents: number) =>
  new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(cents / 100);

function dayLabel(date: string | null): { text: string; tone: 'urgent' | 'warn' | 'muted' } {
  const days = daysUntilEvent(date);
  if (days === null) return { text: 'Data da confermare', tone: 'warn' };
  if (days === 0) return { text: 'URGENTE OGGI', tone: 'urgent' };
  if (days === 1) return { text: 'URGENTE DOMANI', tone: 'urgent' };
  const formatted = new Intl.DateTimeFormat('it-IT', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(
    new Date(`${date}T12:00:00Z`),
  );
  // Evento già passato: tono spento, non giallo.
  if (days < 0) return { text: `Passato · ${formatted}`, tone: 'muted' };
  return { text: `${formatted} · tra ${days} giorni`, tone: days <= 3 ? 'warn' : 'muted' };
}

/** Prima i prossimi eventi (dal più vicino); quelli già passati in fondo, dal più recente. */
function sortKey(order: SinglePassOrder): number {
  const days = daysUntilEvent(orderEventDate(order));
  if (days === null) return 1.5;
  return days < 0 ? 100_000 - days : days;
}

/** Colonne del percorso lead: oltre questo numero di schede compare «+N altri». */
const PIPELINE_CARD_LIMIT = 60;

/** Data di ricontatto in formato italiano (es. «sab 12 dic 2026»); se non è una data resta com'è. */
function followUpLabel(value: string): string {
  const iso = value.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return value;
  const parsed = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return value;
  return new Intl.DateTimeFormat('it-IT', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(parsed);
}

function channelLabel(order: SinglePassOrder): string {
  if (order.salesSource === 'whatsapp_concierge_stripe') return 'Concierge WhatsApp';
  if (order.salesSource === 'stripe_payment_link') return 'Link di pagamento';
  if (order.salesSource === 'stripe_other') return 'Stripe';
  if (order.salesSource === 'bank_transfer_direct') return 'Bonifico';
  if (order.salesSource === 'xceed_external') return 'Xceed';
  if (order.salesSource === 'venue_direct') return 'Pagato al locale';
  return 'Sito';
}

export default function CrmFulfillmentBoard({
  orders,
  customers,
  locale,
  crmPath,
  coda,
  notice,
  fase = '',
}: {
  orders: SinglePassOrder[];
  customers: Customer360[];
  locale: string;
  crmPath: string;
  coda: CrmCoda;
  notice: string;
  /** Percorso lead ristretto a una sola fase (?fase=): mostra tutte le sue schede, senza taglio. */
  fase?: string;
}) {
  const activeStage = LEAD_STAGES.find((st) => st.id === fase) || null;
  const customerByOrder = new Map<string, Customer360>();
  for (const c of customers) for (const o of c.orders) customerByOrder.set(o.id, c);

  const withStatus = orders.map((o) => ({ order: o, status: effectiveFulfillmentStatus(o) }));
  // Stesso contatore della striscia del diario.
  const queues = fulfillmentQueues(orders);
  const toBuy = queues.toBuy.toSorted((a, b) => sortKey(a) - sortKey(b));
  const toSend = queues.toSend.toSorted((a, b) => sortKey(a) - sortKey(b));
  const completed = withStatus
    .filter(
      (x) =>
        x.status === 'inviato_cliente' ||
        x.status === 'prenotazione_confermata' ||
        x.status === 'rifiutata_location' ||
        x.status === 'completato_storico' ||
        x.status === 'non_richiesto',
    )
    .map((x) => x.order)
    .slice(0, 120);
  const pendingRejectionEmails = withStatus
    .filter((x) => x.status === 'rifiutata_location' && !x.order.fulfillment?.rejectionEmailSentAt)
    .map((x) => x.order);
  const reservationOnlyCount = toBuy.filter((o) => isReservationOnlyOrder(o)).length;
  const ticketBuyCount = toBuy.length - reservationOnlyCount;
  const urgentCount = toBuy.filter((o) => {
    const d = daysUntilEvent(orderEventDate(o));
    return d === 0 || d === 1;
  }).length;

  const alertHeadline =
    reservationOnlyCount > 0 && ticketBuyCount === 0
      ? `🔴 ${toBuy.length} ${toBuy.length === 1 ? 'prenotazione da confermare al locale' : 'prenotazioni da confermare al locale'}`
      : reservationOnlyCount > 0
        ? `🔴 ${ticketBuyCount} ${ticketBuyCount === 1 ? 'biglietto da acquistare' : 'biglietti da acquistare'} e ${reservationOnlyCount} ${reservationOnlyCount === 1 ? 'prenotazione da fare' : 'prenotazioni da fare'}`
        : `🔴 ${toBuy.length} ${toBuy.length === 1 ? 'biglietto da acquistare' : 'biglietti da acquistare'}`;

  const tabs: Array<{ id: CrmCoda; label: string }> = [
    { id: 'tutti', label: 'Tutti' },
    {
      id: 'da_acquistare',
      label: reservationOnlyCount > 0 ? `Biglietti e prenotazioni (${toBuy.length})` : `Biglietti da acquistare (${toBuy.length})`,
    },
    { id: 'da_inviare', label: `Acquistati da inviare (${toSend.length})` },
    { id: 'completati', label: 'Inviati e completati' },
    { id: 'pipeline', label: `Percorso lead (${customers.length})` },
  ];

  const queue = coda === 'da_acquistare' ? toBuy : coda === 'da_inviare' ? toSend : coda === 'completati' ? completed : [];

  return (
    <section className="c360" style={{ display: 'grid', gap: 14 }} aria-label="Gestione biglietti e lead">
      {notice && (
        <p className="c360-notice" role="status" style={{ margin: 0 }}>
          {notice}
        </p>
      )}

      {pendingRejectionEmails.length > 0 && (
        <div className="c360-card" style={{ borderColor: '#d9381e', background: '#fff8f6', display: 'grid', gap: 10 }}>
          <p style={{ margin: 0, fontWeight: 600, color: '#b52d16' }}>
            Attenzione: {pendingRejectionEmails.length}{' '}
            {pendingRejectionEmails.length === 1
              ? 'prenotazione rifiutata e già rimborsata attende il reinvio dell\'email al cliente'
              : 'prenotazioni rifiutate e già rimborsate attendono il reinvio dell\'email al cliente'}
          </p>
          {pendingRejectionEmails.map((po) => {
            const pc = customerByOrder.get(po.id);
            const pCustId = pc?.id || customerIdForOrder(po);
            const prefillEmail =
              (!isBlockedEmailRecipient(po.customer.email) ? po.customer.email : '') ||
              pc?.emails.find((e) => !isBlockedEmailRecipient(e)) ||
              po.fulfillment?.rejectionEmailTo ||
              '';
            return (
              <form key={`retry-${po.id}`} action={rejectReservationAndRefundAction} className="c360-row">
                <input type="hidden" name="customerId" value={pCustId} />
                <input type="hidden" name="locale" value={locale} />
                <input type="hidden" name="orderId" value={po.id} />
                <input type="hidden" name="originView" value="board" />
                <input type="hidden" name="coda" value={coda} />
                <span style={{ fontWeight: 600 }}>
                  {po.customer.fullName} · {orderHeadline(po)} ({po.id})
                </span>
                <input
                  type="email"
                  name="customerEmail"
                  required
                  defaultValue={prefillEmail}
                  placeholder="Email cliente"
                  aria-label={`Email cliente per ${po.id}`}
                  style={{ maxWidth: 260 }}
                />
                <CrmSubmitButton className="c360-btn c360-btn--accent">
                  Reinvia email rifiuto al cliente
                </CrmSubmitButton>
              </form>
            );
          })}
        </div>
      )}

      {toBuy.length > 0 && (
        <a
          href={`${crmPath}?coda=da_acquistare`}
          className="c360-card"
          style={{ display: 'block', background: '#D9381E', borderColor: '#D9381E', color: '#FFFFFF', textDecoration: 'none' }}
        >
          <span className="c360-display c360-alert-title">
            {alertHeadline}
          </span>
          <span style={{ display: 'block', fontSize: 15, lineHeight: 1.45, marginTop: 4 }}>
            {urgentCount > 0 ? `${urgentCount} per eventi di oggi o domani. ` : ''}
            Prossimo: {toBuy[0].customer.fullName} · {orderHeadline(toBuy[0])} · {dayLabel(orderEventDate(toBuy[0])).text}
          </span>
        </a>
      )}

      <div className="c360-row" style={{ justifyContent: 'space-between' }}>
        <nav className="c360-tabs" aria-label="Code di lavoro">
          {tabs.map((t) => (
            <a key={t.id} className="c360-tab" aria-current={coda === t.id ? 'page' : undefined} href={t.id === 'tutti' ? `${crmPath}?vista=ecommerce` : `${crmPath}?coda=${t.id}`}>
              {t.label}
            </a>
          ))}
        </nav>
        <div className="c360-row">
          <form action={syncAllStripeSalesAction}>
            <input type="hidden" name="locale" value={locale} />
            <CrmSubmitButton className="c360-btn c360-btn--accent">
              Sincronizza ora tutte le vendite e i link Stripe
            </CrmSubmitButton>
          </form>
        </div>
      </div>

      <details className="c360-card">
        <summary>+ Nuovo lead / cliente</summary>
        <form action={createCustomerAction} className="c360-form-grid" style={{ marginTop: 10 }}>
          <input type="hidden" name="locale" value={locale} />
          <label>
            Nome e cognome
            <input type="text" name="fullName" required />
          </label>
          <label>
            Punto di lavorazione
            <select name="leadStage" defaultValue="nuovo_lead">
              {LEAD_STAGES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            WhatsApp
            <input type="tel" name="phone" placeholder="+39 ..." />
          </label>
          <label>
            Email
            <input type="email" name="email" />
          </label>
          <label className="c360-span">
            Cosa chiede
            <textarea name="request" placeholder="Locale, data, persone, budget" />
          </label>
          <div className="c360-span">
            <CrmSubmitButton className="c360-btn">Crea scheda cliente</CrmSubmitButton>
          </div>
        </form>
      </details>

      {coda === 'pipeline' && !activeStage && (
        <p className="c360-scroll-hint" aria-hidden="true">
          Scorri di lato per vedere tutte le fasi →
        </p>
      )}
      {coda === 'pipeline' && activeStage && (
        <div className="c360-row">
          <a className="c360-btn c360-btn--ghost" href={`${crmPath}?coda=pipeline`}>
            ← Tutte le fasi
          </a>
          <span className="c360-muted">Solo la fase «{activeStage.label}», con tutte le schede.</span>
        </div>
      )}
      {coda === 'pipeline' && (
        <div className="c360-pipeline" aria-label="Percorso dei lead" tabIndex={0}>
          {(activeStage ? [activeStage] : LEAD_STAGES).map((stage) => {
            const inStage = customers
              .filter((c) => c.leadStage === stage.id)
              .sort((a, b) => (b.lastContactAt || '').localeCompare(a.lastContactAt || ''));
            const shown = activeStage ? inStage : inStage.slice(0, PIPELINE_CARD_LIMIT);
            return (
              <div key={stage.id} className="c360-pipeline-col">
                <h3 style={{ margin: 0 }}>
                  {stage.label} ({inStage.length})
                </h3>
                {inStage.length === 0 && (
                  <p className="c360-muted" style={{ margin: 0 }}>
                    Nessuno in questa fase
                  </p>
                )}
                {shown.map((c) => (
                  <div key={c.id} className="c360-pipeline-card">
                    <a href={`${crmPath}/customer/${c.id}`} style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}>
                      <span style={{ fontWeight: 600 }}>{c.fullName}</span>
                      <span className="c360-muted" style={{ display: 'block' }}>
                        {c.paidOrders.length ? `${c.paidOrders.length} acquisti · ${eur(c.totalSpentCents)}` : 'Nessun acquisto'}
                      </span>
                      {c.profile?.followUpAt && (
                        <span className="c360-badge c360-badge--warn" style={{ marginTop: 4 }}>
                          Ricontattare {followUpLabel(c.profile.followUpAt)}
                        </span>
                      )}
                    </a>
                    <form action={savePipelineAction} className="c360-row" style={{ marginTop: 8, gap: 6 }}>
                      <input type="hidden" name="customerId" value={c.id} />
                      <input type="hidden" name="locale" value={locale} />
                      {/* L'azione riscrive anche ricontatto e tag: si rimandano i valori attuali così restano come sono. */}
                      <input type="hidden" name="followUpAt" value={c.profile?.followUpAt || ''} />
                      <input type="hidden" name="followUpReason" value={c.profile?.followUpReason || ''} />
                      <input type="hidden" name="tags" value={(c.profile?.tags || []).join(', ')} />
                      <select
                        name="leadStage"
                        required
                        defaultValue=""
                        aria-label={`Sposta ${c.fullName} in un'altra fase`}
                        style={{ flex: '1 1 150px', minWidth: 0 }}
                      >
                        <option value="">Sposta in…</option>
                        {LEAD_STAGES.filter((st) => st.id !== stage.id).map((st) => (
                          <option key={st.id} value={st.id}>
                            {st.label}
                          </option>
                        ))}
                      </select>
                      <CrmSubmitButton className="c360-btn c360-btn--ghost">Sposta</CrmSubmitButton>
                    </form>
                  </div>
                ))}
                {inStage.length > shown.length && (
                  <a className="c360-btn c360-btn--ghost" href={`${crmPath}?coda=pipeline&fase=${stage.id}`}>
                    +{inStage.length - shown.length} altri
                  </a>
                )}
              </div>
            );
          })}
        </div>
      )}

      {queue.length > 0 && (
        <div className="c360-queue">
          {queue.map((o) => {
            const c = customerByOrder.get(o.id);
            const custId = c?.id || customerIdForOrder(o);
            const date = orderEventDate(o);
            const day = dayLabel(date);
            const status = effectiveFulfillmentStatus(o);
            const badge = fulfillmentBadgeForOrder(o, status);
            const isResOnly = isReservationOnlyOrder(o);
            const venuePayout = resolveOrderVenuePayout(o);
            const realEmail =
              (!isBlockedEmailRecipient(o.customer.email) ? o.customer.email : '') ||
              c?.emails.find((e) => !isBlockedEmailRecipient(e)) ||
              o.fulfillment?.rejectionEmailTo ||
              '';
            const href = `${crmPath}/customer/${custId}#ordine-${o.id}`;
            const isPast = (daysUntilEvent(date) ?? 0) < 0;
            return (
              <article key={o.id} className={`c360-queue-item c360-queue-item--${day.tone === 'urgent' ? 'urgent' : day.tone === 'warn' ? 'warn' : 'muted'}${isPast ? ' c360-queue-item--past' : ''}`}>
                <div>
                  <div className="c360-row">
                    <span className={`c360-badge c360-badge--${day.tone}`}>{day.text}</span>
                    {badge && <span className={`c360-badge c360-badge--${badge.tone}`}>{badge.label}</span>}
                    {isResOnly && <span className="c360-badge c360-badge--warn">Sola prenotazione</span>}
                    {venuePayout.status === 'to_pay' && (
                      <span className="c360-badge c360-badge--warn">
                        Da pagare al locale · {eur(venuePayout.amountCents)}
                      </span>
                    )}
                    {venuePayout.status === 'paid' && (
                      <span className="c360-badge c360-badge--ok">
                        Già pagato al locale · {eur(venuePayout.amountCents)}
                      </span>
                    )}
                    <span className="c360-badge c360-badge--info">{channelLabel(o)}</span>
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: 17, fontWeight: 600 }}>
                    <a href={href} style={{ color: '#0A0A0C' }}>
                      {c?.fullName || o.customer.fullName}
                    </a>
                  </p>
                  <p style={{ margin: 0 }}>
                    {orderHeadline(o)} · {o.items.map((i) => `${i.quantity} × ${i.title}`).join(', ')} · {o.operational?.guestCount || o.totalHeadcount} persone
                  </p>
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: 19, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
                    {orderAmountTextsIt(o).total}
                  </p>
                  <p className="c360-muted" style={{ margin: 0 }}>
                    Quota {orderAmountTextsIt(o).base} + servizio {orderAmountTextsIt(o).fee || 'incluso'}
                  </p>
                  <p className="c360-tech" style={{ margin: 0 }}>{o.id}</p>
                </div>
                <div style={{ display: 'grid', gap: 8 }}>
                  <div className="c360-row">
                    <a className="c360-btn c360-btn--ghost" href={href}>
                      Apri scheda
                    </a>
                    {status === 'da_acquistare' && isResOnly && (
                      <form action={confirmReservationDoneAction}>
                        <input type="hidden" name="customerId" value={custId} />
                        <input type="hidden" name="locale" value={locale} />
                        <input type="hidden" name="orderId" value={o.id} />
                        <input type="hidden" name="originView" value="board" />
                        <input type="hidden" name="coda" value={coda} />
                        <CrmSubmitButton
                          className="c360-btn"
                          style={{ background: '#14532d', borderColor: '#14532d' }}
                        >
                          ✓ Conferma lavoro fatto
                        </CrmSubmitButton>
                      </form>
                    )}
                    {status === 'da_acquistare' && !isResOnly && (
                      <form action={quickFulfillmentAction}>
                        <input type="hidden" name="customerId" value={custId} />
                        <input type="hidden" name="locale" value={locale} />
                        <input type="hidden" name="orderId" value={o.id} />
                        <input type="hidden" name="coda" value={coda} />
                        <input type="hidden" name="status" value="acquistato_da_inviare" />
                        <CrmSubmitButton className="c360-btn">Segna acquistato</CrmSubmitButton>
                      </form>
                    )}
                    {status === 'acquistato_da_inviare' && (
                      <a className="c360-btn c360-btn--accent" href={href}>
                        Invia al cliente
                      </a>
                    )}
                    {venuePayout.status !== 'not_applicable' && (
                      <form action={toggleOrderVenuePayoutAction}>
                        <input type="hidden" name="customerId" value={custId} />
                        <input type="hidden" name="locale" value={locale} />
                        <input type="hidden" name="orderId" value={o.id} />
                        <input type="hidden" name="originView" value="board" />
                        <input type="hidden" name="coda" value={coda} />
                        <input
                          type="hidden"
                          name="venuePayoutStatus"
                          value={venuePayout.status === 'paid' ? 'to_pay' : 'paid'}
                        />
                        <CrmSubmitButton
                          className={venuePayout.status === 'paid' ? 'c360-btn c360-btn--ghost' : 'c360-btn'}
                        >
                          {venuePayout.status === 'paid' ? 'Riporta da pagare al locale' : 'Segna pagato al locale'}
                        </CrmSubmitButton>
                      </form>
                    )}
                  </div>
                  {status === 'da_acquistare' && isResOnly && (
                    <>
                      <span className="c360-muted" style={{ fontSize: 13 }}>
                        {(o.documents || []).length > 0
                          ? 'Confermando il lavoro fatto partono email e WhatsApp con il documento caricato.'
                          : 'Senza allegati segna solo il lavoro interno; per inviare subito email + WhatsApp con dettagli e indirizzo sposta il cliente in «Confermato ed evaso».'}
                      </span>
                      <details>
                        <summary style={{ color: '#b52d16', fontSize: 14 }}>
                          ✕ Location ha rifiutato · Rimborsa e invia email
                        </summary>
                        <form
                          action={rejectReservationAndRefundAction}
                          className="c360-card"
                          style={{ marginTop: 8, display: 'grid', gap: 10, background: '#fff8f6', borderColor: '#d9381e' }}
                        >
                          <input type="hidden" name="customerId" value={custId} />
                          <input type="hidden" name="locale" value={locale} />
                          <input type="hidden" name="orderId" value={o.id} />
                          <input type="hidden" name="originView" value="board" />
                          <input type="hidden" name="coda" value={coda} />
                          <p style={{ margin: 0, fontSize: 14 }}>
                            Rimborsa integralmente <strong>{formatOrderAmountForCustomer(o)}</strong> e avvisa il cliente via email che la location ha rifiutato la prenotazione.
                          </p>
                          <label>
                            Email cliente per l&apos;avviso
                            <input
                              type="email"
                              name="customerEmail"
                              required
                              defaultValue={realEmail}
                              placeholder="nome@esempio.it"
                            />
                          </label>
                          <label>
                            Nota interna (facoltativa)
                            <input type="text" name="reasonNote" placeholder="Es. Sala piena / lista chiusa" />
                          </label>
                          <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 400, fontSize: 14 }}>
                            <input type="checkbox" name="confirmAlreadyRefunded" />
                            Procedi anche se il pagamento risultava già rimborsato manualmente
                          </label>
                          <CrmSubmitButton className="c360-btn c360-btn--accent">
                            Conferma rifiuto: rimborsa e invia email
                          </CrmSubmitButton>
                        </form>
                      </details>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {coda !== 'tutti' && coda !== 'pipeline' && queue.length === 0 && (
        <p className="c360-card c360-muted">Nessun ordine in questa coda.</p>
      )}
    </section>
  );
}
