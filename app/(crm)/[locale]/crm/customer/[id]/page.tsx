import { CrmBankTransferBox } from '@/components/crm/CrmBankTransferBox';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import '../../crm.css';
import CrmBackLink from '@/components/crm/CrmBackLink';
import CrmNav from '@/components/crm/CrmNav';
import CrmUnreadNotice from '@/components/crm/CrmUnreadNotice';
import CrmDocumentUploadFields from '@/components/crm/CrmDocumentUploadFields';
import CrmSubmitButton from '@/components/crm/CrmSubmitButton';
import CrmUrlCleaner from '@/components/crm/CrmUrlCleaner';
import {
  classifyEcommerceRecovery,
  isHiddenUnrecoverableCart,
  isHiddenUnrecoverableOrder,
  readAbandonedRecoveryState,
} from '@/lib/crmAbandonedRecovery';
import { requireCrmServerSession } from '@/lib/crmAuthVault';
import { cardRemovalBlock, followUpDay, followUpLabel, followUpStateOf, removableContacts } from '@/lib/crmClientList';
import { loadContactBlocks } from '@/lib/crmConsent';
import {
  LEAD_STAGES,
  readCustomerProfile,
  readMergedCustomerProfile,
  type CrmCustomerProfile,
  type Customer360,
} from '@/lib/crmCustomer360';
import {
  buildDiaryEvents,
  diaryAmountLabel,
  diaryTimeLabel,
  groupDiaryByDay,
  type DiaryEvent,
} from '@/lib/crmDiary';
import { signedDocumentUrl } from '@/lib/crmDocuments';
import {
  FULFILLMENT_LABELS,
  SUPPLIER_LABELS,
  VENUE_PAYOUT_LABELS,
  effectiveFulfillmentStatus,
  formatSettlementMinorCurrency,
  fulfillmentBadgeForOrder,
  isFeeLedgerEligibleOrder,
  isReservationOnlyOrder,
  netMarginCents,
  orderEventDate,
  resolveOrderFeeEarnings,
  resolveOrderVenuePayout,
} from '@/lib/crmFulfillment';
import { autoDispatchLanguage } from '@/lib/crmAutoDispatch';
import {
  TEMPLATE_KINDS,
  TEMPLATE_LANGS,
  isTemplateLang,
  renderTemplate,
  resolveTemplateDocuments,
  templateLangForLocale,
  type CrmTemplateLang,
} from '@/lib/crmMessageTemplates';
import {
  conciergeProductHintsForOrder,
  formatOrderAmountForCustomer,
  loadCustomer360,
  templateValuesForOrder,
} from '@/lib/crmOperations';
import { resolveOrderVenueAddress, resolveOrderVenueDisplayName } from '@/lib/crmVenueAddress';
import { readCrmDatabase } from '@/lib/crmStore';
import { safeCrmBackHref } from '@/lib/crmListParams';
import { isBlockedEmailRecipient } from '@/lib/emailTransport';
import { todayInRome } from '@/lib/eventDateParse';
import { formatMinorCurrency } from '@/lib/single-pass/currency';
import { readStripePayoutsSnapshot } from '@/lib/single-pass/store';
import type { SinglePassOrder, StripePayoutsSnapshot } from '@/lib/single-pass/types';
import { completeFollowUpAction, deleteCustomerCardAction, removeContactAction, setFollowUpAction } from '../../clienti/actions';
import {
  addCustomerNoteAction,
  confirmReservationDoneAction,
  deleteCustomerNoteAction,
  deleteDocumentAction,
  rejectReservationAndRefundAction,
  saveCustomerProfileAction,
  saveFulfillmentAction,
  saveOperationalAction,
  savePinnedNotesAction,
  savePipelineAction,
  sendCommunicationAction,
  setOrderArrivalAction,
  setOrderWorkModeAction,
  toggleOrderVenuePayoutAction,
} from '../actions';
import { ContactBlockSection, SharedContactsSection, loadContactBlockView } from './CustomerContactSections';
import CustomerExtraSections from './CustomerExtraSections';
import CustomerChatBookings from './CustomerChatBooking';
import CustomerGuestList, { loadGuestLists } from './CustomerGuestList';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export const metadata: Metadata = {
  title: 'Scheda cliente 360 | Nightlife Milan CRM',
  robots: { index: false, follow: false, nocache: true },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const eur = (cents: number) =>
  new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(cents / 100);

function dateTime(iso: string | null | undefined): string {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '-';
  return new Intl.DateTimeFormat('it-IT', {
    timeZone: 'Europe/Rome',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
}

function eventDay(date: string | null): string {
  if (!date) return 'data evento da confermare';
  return new Intl.DateTimeFormat('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T12:00:00Z`));
}

function channelText(order: SinglePassOrder): string {
  switch (order.salesSource) {
    case 'whatsapp_concierge_stripe':
      return 'link di pagamento Stripe mandato dal Concierge su WhatsApp';
    case 'stripe_payment_link':
      return 'link di pagamento Stripe';
    case 'stripe_other':
      return 'pagamento Stripe diretto';
    case 'bank_transfer_direct':
      return 'bonifico a Nightlife Milan, registrato a mano nel CRM';
    case 'xceed_external':
      return 'biglietto comprato su Xceed, registrato a mano nel CRM';
    case 'venue_direct':
      return 'pagato in serata direttamente al locale, registrato a mano nel CRM';
    default:
      return 'checkout del sito nightlifemilan.com';
  }
}

function statusBadge(order: SinglePassOrder): { text: string; tone: string } {
  if (order.status === 'paid') return { text: 'Pagato', tone: 'ok' };
  if (order.status === 'payment_failed') return { text: 'Pagamento rifiutato', tone: 'urgent' };
  if (order.status === 'expired') return { text: 'Link scaduto', tone: 'muted' };
  if (order.status === 'cancelled') {
    if (order.paidAt && order.fulfillment?.status === 'rifiutata_location') {
      return { text: 'Rifiutata dalla location · Rimborsata', tone: 'urgent' };
    }
    return { text: order.paidAt ? 'Rimborsato' : 'Annullato', tone: 'muted' };
  }
  return { text: 'In attesa di pagamento', tone: 'warn' };
}

function whatBought(order: SinglePassOrder): string {
  const venue = order.operational?.venueName || order.items[0]?.venueName || 'il locale';
  const event = order.operational?.eventName;
  const lines = order.items.map((i) => `${i.quantity} × ${i.title}`).join(', ');
  const guests = order.operational?.guestCount || order.totalHeadcount;
  const verb = order.status === 'paid' ? 'Ha acquistato' : order.status === 'cancelled' && order.paidAt ? 'Aveva acquistato' : 'Ha ricevuto la proposta per';
  return `${verb} ${lines} da ${venue}${event && event !== venue ? ` per ${event}` : ''}, ${eventDay(orderEventDate(order))}, per ${guests} ${guests === 1 ? 'persona' : 'persone'}.`;
}

function howAndWhen(order: SinglePassOrder): string[] {
  const out: string[] = [];
  const method = order.stripe?.paymentMethodLabel;
  if (order.paidAt) {
    out.push(`Pagato ${method ? `con ${method} ` : ''}tramite ${channelText(order)} il ${dateTime(order.paidAt)}.`);
  } else {
    out.push(`Canale: ${channelText(order)}.`);
  }
  const created = order.stripe?.linkCreatedAt || order.createdAt;
  out.push(`${order.salesSource && order.salesSource !== 'website_checkout' ? 'Link creato' : 'Ordine aperto sul sito'} il ${dateTime(created)}.`);
  if ((order.presentmentCurrency || 'EUR').toUpperCase() !== 'EUR') {
    const cur = order.presentmentCurrency.toUpperCase();
    out.push(
      `Il cliente ha visto e pagato in ${cur} (${formatMinorCurrency(order.presentmentTotalMinor, cur, 'it')}); qui gli importi sono in euro.`,
    );
  }
  const failures = order.paymentFailures?.length || 0;
  if (failures) out.push(`${failures} ${failures === 1 ? 'tentativo rifiutato' : 'tentativi rifiutati'}: ${order.lastPaymentError?.message || ''}`);
  if (order.status === 'expired') out.push(`Il link è scaduto${order.stripe?.expiresAt ? ` il ${dateTime(order.stripe.expiresAt)}` : ''} senza pagamento.`);
  if (order.status === 'awaiting_payment' && order.stripe?.expiresAt) out.push(`Il link scade il ${dateTime(order.stripe.expiresAt)}.`);
  if (order.stripe?.refundedCents) out.push(`Rimborsati ${eur(order.stripe.refundedCents)}.`);
  return out;
}

/** Esito del caricamento documenti: `ok:N` = caricati, `err:N[:M]` = N non riusciti (M caricati lo stesso). */
function uploadNotice(raw: string | string[] | undefined): string {
  if (typeof raw !== 'string') return '';
  const [kind, first = '', second = ''] = raw.split(':');
  const n = Number.parseInt(first, 10) || 0;
  if (kind === 'ok') {
    if (n === 0) return 'Nessun documento caricato: scegli almeno un file.';
    return n === 1 ? 'Documento caricato.' : `Documenti caricati: ${n}.`;
  }
  const done = Number.parseInt(second, 10) || 0;
  return `Caricamento non riuscito per ${n === 1 ? 'un file' : `${n} file`}${done ? ` (${done === 1 ? 'un altro è stato caricato' : `altri ${done} sono stati caricati`})` : ''}: sono ammessi PDF, PNG, JPG o WebP, fino a 4 MB in tutto e 10 file per volta.`;
}

function Badge({ tone, children }: { tone: string; children: ReactNode }) {
  return <span className={`c360-badge c360-badge--${tone}`}>{children}</span>;
}

/** Campi nascosti comuni: cliente, lingua del sito e ciò che va conservato dopo il salvataggio (`back`, lingua dei messaggi). */
function Hidden({
  customerId,
  locale,
  back,
  lingua,
}: {
  customerId: string;
  locale: string;
  back: string | null;
  lingua: string;
}) {
  return (
    <>
      <input type="hidden" name="customerId" value={customerId} />
      <input type="hidden" name="locale" value={locale} />
      {back && <input type="hidden" name="back" value={back} />}
      {lingua && <input type="hidden" name="lingua" value={lingua} />}
    </>
  );
}

/** Casella di conferma per scrivere a un contatto segnato «mai contattare». */
function ConfirmBlockedCheckbox({ required }: { required?: boolean }) {
  return (
    <label style={{ display: 'flex', gap: 10, alignItems: 'center', minHeight: 44, fontWeight: 600, color: '#b52d16' }}>
      <input type="checkbox" name="confirmBlocked" required={required} style={{ width: 20, height: 20, flex: '0 0 auto' }} />
      Invio comunque, è un messaggio di servizio
    </label>
  );
}

function OrderCard({
  order,
  customer,
  profile,
  locale,
  lang,
  back,
  lingua,
  doNotContact,
  payoutsSnapshot,
}: {
  order: SinglePassOrder;
  customer: Customer360;
  profile: CrmCustomerProfile | null;
  locale: string;
  lang: CrmTemplateLang;
  back: string | null;
  lingua: string;
  /** Un recapito della persona è segnato «mai contattare»: gli invii chiedono la conferma esplicita. */
  doNotContact: boolean;
  payoutsSnapshot?: StripePayoutsSnapshot | null;
}) {
  const badge = statusBadge(order);
  const fStatus = effectiveFulfillmentStatus(order);
  const fBadge = fulfillmentBadgeForOrder(order, fStatus);
  const isResOnly = isReservationOnlyOrder(order);
  const venuePayout = resolveOrderVenuePayout(order);
  const feeEarnings = isFeeLedgerEligibleOrder(order)
    ? resolveOrderFeeEarnings(order, payoutsSnapshot)
    : null;
  const margin = netMarginCents(order);
  const feePct = Math.round((order.feeRate || 0) * 100);
  const docs = order.documents || [];
  const extraHints = conciergeProductHintsForOrder(order, profile);
  const rawValues = templateValuesForOrder(order, profile?.fullName || customer.fullName, lang, extraHints);
  const values = docs.length === 0 ? { ...rawValues, documenti: '' } : rawValues;
  const autoVenueAddress = resolveOrderVenueAddress({
    ...order,
    operational: order.operational ? { ...order.operational, venueAddress: '' } : undefined,
  });
  const phone = (order.customer.whatsapp || customer.phones[0] || '').replace(/\D/g, '');
  const docLinks = docs.map((d) => signedDocumentUrl(d.id)).join('\n');
  const realCustomerEmail =
    (!isBlockedEmailRecipient(order.customer.email) ? order.customer.email : '') ||
    customer.emails.find((e) => !isBlockedEmailRecipient(e)) ||
    order.fulfillment?.rejectionEmailTo ||
    '';
  const arrival = order.operational?.arrival || null;

  return (
    <article id={`ordine-${order.id}`} className="c360-card" style={{ display: 'grid', gap: 18 }}>
      <header className="c360-row" style={{ justifyContent: 'space-between' }}>
        <div className="c360-row">
          <Badge tone={badge.tone}>{badge.text}</Badge>
          {fBadge && <Badge tone={fBadge.tone}>{fBadge.label}</Badge>}
          {(order.status === 'paid' || order.paidAt) && isResOnly && (
            <Badge tone="warn">Sola prenotazione</Badge>
          )}
          {venuePayout.status === 'to_pay' && (
            <Badge tone="warn">Da pagare al locale · {eur(venuePayout.amountCents)}</Badge>
          )}
          {venuePayout.status === 'paid' && (
            <Badge tone="ok">Già pagato al locale · {eur(venuePayout.amountCents)}</Badge>
          )}
        </div>
        <span className="c360-tech">{order.id}</span>
      </header>

      <div className="c360-grid-2">
        <section>
          <h3>Cosa ha acquistato</h3>
          <p style={{ margin: '0 0 12px', fontSize: 17 }}>{whatBought(order)}</p>
          <table className="c360-breakdown">
            <tbody>
              {order.items.map((i, idx) => (
                <tr key={`${order.id}-${idx}`}>
                  <td>
                    {i.quantity} × {i.title}
                  </td>
                  <td>{eur(i.lineBaseCents)}</td>
                </tr>
              ))}
              <tr>
                <td>Quota base</td>
                <td>{eur(order.subtotalBaseCents)}</td>
              </tr>
              <tr>
                <td>Servizio di Conciergerie &amp; Transaction Fees{feePct ? ` (${feePct}%)` : ''}</td>
                <td>{order.feeCents ? eur(order.feeCents) : order.feeIncludedInLineItems ? 'incluso nel prezzo' : eur(0)}</td>
              </tr>
              <tr className="c360-total">
                <td>Totale</td>
                <td>{eur(order.totalCents)}</td>
              </tr>
            </tbody>
          </table>
          {order.customer.dietaryNotes && <p className="c360-muted">Note del cliente: {order.customer.dietaryNotes}</p>}
        </section>
        <section>
          <h3>Come e quando</h3>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 6 }}>
            {howAndWhen(order).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <div className="c360-row" style={{ marginTop: 12 }}>
            {order.stripe?.receiptUrl && (
              <a className="c360-btn c360-btn--ghost" href={order.stripe.receiptUrl} target="_blank" rel="noreferrer">
                Ricevuta Stripe
              </a>
            )}
            {order.stripe?.dashboardUrl && (
              <a className="c360-btn c360-btn--ghost" href={order.stripe.dashboardUrl} target="_blank" rel="noreferrer">
                Apri su Stripe
              </a>
            )}
          </div>
          <p className="c360-tech" style={{ marginTop: 10 }}>
            {[order.stripe?.checkoutSessionId || order.stripeSessionId, order.stripe?.paymentIntentId || order.stripePaymentIntentId, order.stripe?.paymentLinkId, order.stripe?.chargeId]
              .filter(Boolean)
              .join(' · ')}
          </p>
        </section>
      </div>

      <CrmBankTransferBox order={order} customerId={customer.id} locale={locale} back={back} lingua={lingua} />

      {feeEarnings && (
        <section
          data-order-fee-earnings="true"
          className="c360-card"
          style={{ background: '#f7f5f0', borderColor: '#d4c39a', display: 'grid', gap: 10 }}
        >
          <div className="c360-row" style={{ justifyContent: 'space-between' }}>
            <h3 style={{ margin: 0 }}>Guadagno Mie Fee &amp; Trasferimento Stripe</h3>
            {feeEarnings.transfer.transferCurrency && (
              <Badge tone="info">
                Accredito: {feeEarnings.transfer.destinationAccountLabel}
              </Badge>
            )}
          </div>
          <table className="c360-breakdown">
            <tbody>
              <tr>
                <td>Totale pagato dal cliente</td>
                <td>
                  <strong>{eur(feeEarnings.customerPaidNetEurCents)}</strong>
                  {feeEarnings.presentmentCurrency !== 'EUR'
                    ? ` (${formatMinorCurrency(feeEarnings.presentmentTotalMinor, feeEarnings.presentmentCurrency, 'en')} ${feeEarnings.presentmentCurrency})`
                    : ''}
                  {feeEarnings.customerRefundedEurCents > 0
                    ? ` · Rimborsati ${eur(feeEarnings.customerRefundedEurCents)} su ${eur(feeEarnings.customerBilledEurCents)}`
                    : ''}
                </td>
              </tr>
              <tr>
                <td>Quota locale</td>
                <td>
                  {eur(feeEarnings.venueShareEurCents)}
                  {feeEarnings.venuePayoutStatus === 'not_applicable'
                    ? ' (0,00 € · puro guadagno)'
                    : feeEarnings.venuePayoutStatus === 'paid'
                      ? ' (già pagato al locale)'
                      : ' (ancora da pagare al locale)'}
                </td>
              </tr>
              <tr>
                <td>Guadagno mie fee lordo (prima di Stripe)</td>
                <td>
                  <strong>{eur(feeEarnings.grossAgencyFeeEurCents)}</strong>
                  {feeEarnings.isFeeIncludedUnallocated ? ' (quota locale da scorporare)' : ''}
                </td>
              </tr>
              <tr>
                <td>Fee applicata da Stripe</td>
                <td style={{ color: '#b91c1c' }}>
                  {feeEarnings.stripeFeeSource === 'pending_sync'
                    ? 'Da sincronizzare con Stripe'
                    : feeEarnings.stripeFeeSource === 'bank_transfer_exempt'
                      ? `${eur(0)} (bonifico diretto)`
                      : feeEarnings.stripeFeeSource === 'external_channel'
                        ? `${eur(0)} (incassato da Xceed)`
                      : `-${eur(feeEarnings.stripeFeeEurCents)}${
                          feeEarnings.settlementCurrency &&
                          feeEarnings.settlementCurrency !== 'EUR' &&
                          feeEarnings.settlementFeeMinor !== null
                            ? ` (-${formatSettlementMinorCurrency(feeEarnings.settlementFeeMinor, feeEarnings.settlementCurrency, 'it')})`
                            : ''
                        }`}
                </td>
              </tr>
              <tr className="c360-total">
                <td>Guadagno mie fee netto (tolte fee Stripe)</td>
                <td style={{ color: feeEarnings.netAgencyFeeEurCents < 0 ? '#b91c1c' : '#14532d' }}>
                  {eur(feeEarnings.netAgencyFeeEurCents)}
                </td>
              </tr>
              <tr>
                <td>Trasferimento Stripe (quando avviene e data)</td>
                <td>{feeEarnings.transfer.whenTransferredLabel}</td>
              </tr>
              <tr>
                <td>Conto di accredito e valuta</td>
                <td>
                  {feeEarnings.transfer.destinationAccountLabel}
                  {feeEarnings.transfer.transferCurrency ? ` · Valuta ${feeEarnings.transfer.transferCurrency}` : ''}
                  {feeEarnings.settlementNetMinor !== null && feeEarnings.settlementCurrency
                    ? ` · Netto saldo Stripe ${formatSettlementMinorCurrency(feeEarnings.settlementNetMinor, feeEarnings.settlementCurrency, 'it')}`
                    : ''}
                  {feeEarnings.transfer.payoutId ? ` · ID ${feeEarnings.transfer.payoutId}` : ''}
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      )}

      {order.status === 'paid' || order.paidAt ? (
        <section className="c360-card" style={{ background: '#f7f5f0', display: 'grid', gap: 14 }}>
          <div className="c360-row" style={{ justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ margin: 0 }}>
                {isResOnly ? 'Lavorazione sola prenotazione al locale' : 'Modalità lavorazione ordine'}
              </h3>
              <p className="c360-muted" style={{ margin: '2px 0 0' }}>
                {isResOnly
                  ? 'Ordine senza biglietti fisici: conferma il lavoro fatto (oppure segna il lead «Confermato ed evaso» per inviare subito email e WhatsApp con dettagli e indirizzo) o registra il rifiuto della location con rimborso.'
                  : 'Ordine classificato come acquisto completo (biglietti, cena completa o tavolo). Puoi passarlo a sola prenotazione se hai incassato solo la quota di prenotazione.'}
              </p>
            </div>
            <form action={setOrderWorkModeAction} className="c360-row">
              <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
              <input type="hidden" name="orderId" value={order.id} />
              <input type="hidden" name="originView" value="customer" />
              <input
                type="hidden"
                name="workMode"
                value={isResOnly ? 'acquisto_completo' : 'solo_prenotazione'}
              />
              <button type="submit" className="c360-btn c360-btn--ghost">
                {isResOnly
                  ? 'Passa a biglietti / cena / tavolo completo'
                  : 'Imposta come sola prenotazione'}
              </button>
            </form>
          </div>

          {isResOnly && fStatus === 'prenotazione_confermata' && (
            <div className="c360-card" style={{ background: '#dcfce7', borderColor: '#22c55e' }}>
              <p style={{ margin: 0, fontWeight: 600, color: '#14532d' }}>
                ✓ Lavoro fatto confermato il {dateTime(order.fulfillment?.confirmedDoneAt)}.
                {order.fulfillment?.autoDispatchAt
                  ? ` Conferma inviata al cliente il ${dateTime(order.fulfillment.autoDispatchAt)} (email + WhatsApp): confermato ed evaso.`
                  : ' Conferma al cliente non ancora inviata.'}
              </p>
              {order.fulfillment?.operatorNotes && (
                <p className="c360-muted" style={{ margin: '6px 0 0' }}>
                  Nota interna: {order.fulfillment.operatorNotes}
                </p>
              )}
            </div>
          )}

          {isResOnly && fStatus === 'rifiutata_location' && (
            <div className="c360-card" style={{ background: '#fff8f6', borderColor: '#d9381e', display: 'grid', gap: 10 }}>
              <p style={{ margin: 0, fontWeight: 600, color: '#b52d16' }}>
                ✕ Prenotazione rifiutata dalla location il {dateTime(order.fulfillment?.rejectedByVenueAt)} · Rimborso registrato ({eur(order.stripe?.refundedCents || order.totalCents)}).
              </p>
              {order.fulfillment?.rejectionEmailSentAt ? (
                <p style={{ margin: 0 }}>
                  Email di rifiuto e rimborso inviata a <strong>{order.fulfillment.rejectionEmailTo || realCustomerEmail}</strong> il {dateTime(order.fulfillment.rejectionEmailSentAt)}.
                </p>
              ) : (
                <form action={rejectReservationAndRefundAction} className="c360-form-grid">
                  <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
                  <input type="hidden" name="orderId" value={order.id} />
                  <input type="hidden" name="originView" value="customer" />
                  <p className="c360-span" style={{ margin: 0, color: '#b52d16', fontWeight: 600 }}>
                    Il rimborso sul gateway è già stato registrato, ma l&apos;email al cliente non risulta consegnata
                    {order.fulfillment?.rejectionEmailError ? ` (${order.fulfillment.rejectionEmailError})` : ''}.
                  </p>
                  <label>
                    Email cliente per l&apos;avviso
                    <input
                      type="email"
                      name="customerEmail"
                      required
                      defaultValue={realCustomerEmail}
                      placeholder="nome@esempio.it"
                    />
                  </label>
                  <div style={{ display: 'flex', alignItems: 'end' }}>
                    <CrmSubmitButton className="c360-btn c360-btn--accent">
                      Reinvia email rifiuto al cliente
                    </CrmSubmitButton>
                  </div>
                </form>
              )}
            </div>
          )}

          {isResOnly && order.status === 'paid' && fStatus !== 'prenotazione_confermata' && fStatus !== 'rifiutata_location' && (
            <div className="c360-grid-2">
              <form
                action={confirmReservationDoneAction}
                className="c360-card"
                style={{ display: 'grid', gap: 10, borderColor: '#22c55e' }}
              >
                <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
                <input type="hidden" name="orderId" value={order.id} />
                <input type="hidden" name="originView" value="customer" />
                <h3 style={{ margin: 0, color: '#14532d' }}>Esito positivo · Prenotazione effettuata</h3>
                <p className="c360-muted" style={{ margin: 0 }}>
                  Segna la prenotazione come effettuata{docs.length > 0 ? ' e invia la conferma con i documenti caricati.' : ' (senza documenti allegati non invia notifiche; usa «Confermato ed evaso» per inviare subito email + WhatsApp col riepilogo e l’indirizzo).'}
                </p>
                <label>
                  Nota interna o riferimento locale (facoltativo)
                  <input
                    type="text"
                    name="operatorNotes"
                    defaultValue={order.fulfillment?.operatorNotes || ''}
                    placeholder="Es. Confermato al telefono con responsabile sala"
                  />
                </label>
                <div>
                  <CrmSubmitButton className="c360-btn" style={{ background: '#14532d', borderColor: '#14532d' }}>
                    ✓ Conferma avvenuto lavoro fatto
                  </CrmSubmitButton>
                </div>
              </form>

              <details className="c360-card" style={{ borderColor: '#d9381e', background: '#fff8f6' }}>
                <summary style={{ color: '#b52d16' }}>
                  ✕ Esito negativo · La location ha rifiutato (Rimborsa + Email)
                </summary>
                <form
                  action={rejectReservationAndRefundAction}
                  style={{ marginTop: 10, display: 'grid', gap: 10 }}
                >
                  <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
                  <input type="hidden" name="orderId" value={order.id} />
                  <input type="hidden" name="originView" value="customer" />
                  <p style={{ margin: 0 }}>
                    Rimborsa integralmente <strong>{formatOrderAmountForCustomer(order)}</strong> sul metodo di pagamento del cliente e invia l&apos;email che comunica il rifiuto della prenotazione da parte della location.
                  </p>
                  <label>
                    Email cliente per l&apos;avviso (obbligatoria)
                    <input
                      type="email"
                      name="customerEmail"
                      required
                      defaultValue={realCustomerEmail}
                      placeholder="nome@esempio.it"
                    />
                  </label>
                  <label>
                    Nota interna sul rifiuto (facoltativa)
                    <input
                      type="text"
                      name="reasonNote"
                      placeholder="Es. Location al completo / lista chiusa"
                    />
                  </label>
                  <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 400, fontSize: 14 }}>
                    <input type="checkbox" name="confirmAlreadyRefunded" />
                    Procedi anche se il pagamento risultava già rimborsato manualmente
                  </label>
                  <div>
                    <CrmSubmitButton className="c360-btn c360-btn--accent">
                      Conferma rifiuto: rimborsa e invia email al cliente
                    </CrmSubmitButton>
                  </div>
                </form>
              </details>
            </div>
          )}
        </section>
      ) : null}

      {order.status === 'paid' && venuePayout.status !== 'not_applicable' ? (
        <section
          className="c360-card"
          style={{
            background: venuePayout.status === 'paid' ? '#ecfdf5' : '#fffbeb',
            borderColor: venuePayout.status === 'paid' ? '#22c55e' : '#d97706',
            display: 'grid',
            gap: 10,
          }}
        >
          <div className="c360-row" style={{ justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ margin: 0, color: venuePayout.status === 'paid' ? '#14532d' : '#92400e' }}>
                {venuePayout.status === 'paid'
                  ? `✓ Già pagato al locale: ${eur(venuePayout.amountCents)}`
                  : `Da pagare al locale: ${eur(venuePayout.amountCents)}`}
              </h3>
              <p className="c360-muted" style={{ margin: '2px 0 0' }}>
                {venuePayout.amountSource === 'supplier_cost'
                  ? 'Calcolato sul costo vivo inserito per questo ordine.'
                  : venuePayout.isFeeIncludedEstimate
                    ? 'Importo stimato sul totale incassato (commissione inclusa nella riga unica): inserisci sotto il costo vivo del locale per il valore esatto.'
                    : 'Calcolato sulla quota base del locale (al netto di Servizio di Conciergerie & Transaction Fees).'}
                {venuePayout.paidAt ? ` Saldato il ${dateTime(venuePayout.paidAt)}.` : ''}
                {venuePayout.note ? ` Riferimento: ${venuePayout.note}.` : ''}
                {venuePayout.exceedsNetCollected
                  ? ' Attenzione: il costo vivo supera quanto incassato netto dal cliente.'
                  : ''}
              </p>
            </div>
            <form action={toggleOrderVenuePayoutAction}>
              <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
              <input type="hidden" name="orderId" value={order.id} />
              <input type="hidden" name="originView" value="customer" />
              <input
                type="hidden"
                name="venuePayoutStatus"
                value={venuePayout.status === 'paid' ? 'to_pay' : 'paid'}
              />
              <CrmSubmitButton
                className={venuePayout.status === 'paid' ? 'c360-btn c360-btn--ghost' : 'c360-btn'}
                style={
                  venuePayout.status === 'paid'
                    ? undefined
                    : { background: '#14532d', borderColor: '#14532d', color: '#ffffff' }
                }
              >
                {venuePayout.status === 'paid'
                  ? 'Riporta come da pagare al locale'
                  : `✓ Segna già pagato al locale (${eur(venuePayout.amountCents)})`}
              </CrmSubmitButton>
            </form>
          </div>
        </section>
      ) : null}

      {order.status === 'paid' || order.paidAt ? (
        <details open={!isResOnly && (fStatus === 'da_acquistare' || fStatus === 'acquistato_da_inviare')}>
          <summary>Gestione acquisto biglietto, pagamento locale e margine</summary>
          {order.fulfillment?.autoDispatchAt ? (
            <p className="c360-muted" style={{ margin: '10px 0 0', color: '#14532d' }}>
              ✓ Conferma automatica inviata al cliente il {dateTime(order.fulfillment.autoDispatchAt)} in{' '}
              {order.fulfillment.autoDispatchLang || 'en'} (email + WhatsApp): confermato ed evaso.
            </p>
          ) : order.fulfillment?.autoDispatchError ? (
            <p style={{ margin: '10px 0 0', fontWeight: 600, color: '#b52d16' }}>
              ⚠ {order.fulfillment.autoDispatchError}
            </p>
          ) : null}
          <form action={saveFulfillmentAction} className="c360-form-grid" style={{ marginTop: 10 }}>
            <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
            <input type="hidden" name="orderId" value={order.id} />
            <label>
              Stato
              <select name="status" defaultValue={fStatus || 'da_acquistare'}>
                {Object.entries(FULFILLMENT_LABELS).map(([id, v]) => (
                  <option key={id} value={id}>
                    {v.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Dove è stato acquistato
              <select name="supplier" defaultValue={order.fulfillment?.supplier || ''}>
                <option value="">Non ancora indicato</option>
                {Object.entries(SUPPLIER_LABELS).map(([id, label]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              PNR, codice biglietto o nome tavolo
              <input type="text" name="externalReference" defaultValue={order.fulfillment?.externalReference || ''} />
            </label>
            <label>
              Costo vivo pagato al locale (€)
              <input type="text" inputMode="decimal" name="supplierCost" defaultValue={typeof order.fulfillment?.supplierCostCents === 'number' ? (order.fulfillment.supplierCostCents / 100).toFixed(2).replace('.', ',') : ''} />
            </label>
            <label>
              Data acquisto
              <input type="date" name="purchasedAt" defaultValue={order.fulfillment?.purchasedAt?.slice(0, 10) || ''} />
            </label>
            <label>
              Pagamento al locale
              <select name="venuePayoutStatus" defaultValue={order.fulfillment?.venuePayoutStatus || venuePayout.status}>
                {Object.entries(VENUE_PAYOUT_LABELS).map(([id, label]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Data pagamento al locale
              <input type="date" name="venuePaidAt" defaultValue={order.fulfillment?.venuePaidAt?.slice(0, 10) || ''} />
            </label>
            <label>
              Riferimento pagamento al locale
              <input
                type="text"
                name="venuePayoutNote"
                defaultValue={order.fulfillment?.venuePayoutNote || ''}
                placeholder="Es. Bonifico, pagato su Xceed, contanti"
              />
            </label>
            <div>
              <p className="c360-muted" style={{ margin: 0 }}>Margine netto</p>
              <p style={{ margin: 0, fontSize: 21, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{margin === null ? 'inserisci il costo vivo' : eur(margin)}</p>
            </div>
            <label className="c360-span">
              Note operative
              <textarea name="operatorNotes" defaultValue={order.fulfillment?.operatorNotes || ''} />
            </label>
            <div className="c360-span">
              <CrmSubmitButton className="c360-btn">Salva gestione biglietto</CrmSubmitButton>
            </div>
          </form>
        </details>
      ) : null}

      {(order.status === 'paid' || order.paidAt) && order.status !== 'cancelled' ? (
        <section>
          <h3>Arrivo all&apos;evento</h3>
          <form action={setOrderArrivalAction} className="c360-row">
            <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
            <input type="hidden" name="orderId" value={order.id} />
            {arrival ? (
              <Badge tone={arrival.status === 'arrived' ? 'ok' : 'urgent'}>
                {arrival.status === 'arrived' ? 'Arrivato' : 'Non presentato'} · segnato il {dateTime(arrival.at)}
              </Badge>
            ) : (
              <span className="c360-muted">Non ancora segnato.</span>
            )}
            {arrival?.status !== 'arrived' && (
              <CrmSubmitButton name="arrival" value="arrived" className="c360-btn">
                Arrivato
              </CrmSubmitButton>
            )}
            {arrival?.status !== 'no_show' && (
              <CrmSubmitButton name="arrival" value="no_show" className="c360-btn c360-btn--ghost">
                Non presentato
              </CrmSubmitButton>
            )}
            {arrival && (
              <CrmSubmitButton name="arrival" value="" className="c360-btn c360-btn--ghost">
                Togli il segno
              </CrmSubmitButton>
            )}
          </form>
        </section>
      ) : null}

      <details>
        <summary>Dettagli operativi modificabili</summary>
        <form action={saveOperationalAction} className="c360-form-grid" style={{ marginTop: 10 }}>
          <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
          <input type="hidden" name="orderId" value={order.id} />
          <label>
            Data evento
            <input type="date" name="eventDate" defaultValue={orderEventDate(order) || ''} />
          </label>
          <label>
            Orario di arrivo
            <input type="text" name="arrivalTime" defaultValue={order.operational?.arrivalTime || order.items[0]?.arrivalTime || ''} />
          </label>
          <label>
            Locale
            <input type="text" name="venueName" defaultValue={resolveOrderVenueDisplayName(order)} />
          </label>
          <label className="c360-span">
            Indirizzo location (incluso nella conferma email e WhatsApp; vuoto = indirizzo automatico della location)
            <input
              type="text"
              name="venueAddress"
              defaultValue={order.operational?.venueAddress || ''}
              placeholder={autoVenueAddress || 'Es. Via ..., Milano'}
            />
          </label>
          <label>
            Evento
            <input type="text" name="eventName" defaultValue={order.operational?.eventName || ''} />
          </label>
          <label>
            Nome in lista o al tavolo
            <input type="text" name="listOrTableName" defaultValue={order.operational?.listOrTableName || ''} />
          </label>
          <label>
            Persone
            <input type="text" inputMode="numeric" name="guestCount" defaultValue={String(order.operational?.guestCount || order.totalHeadcount || '')} />
          </label>
          <label className="c360-span">
            Note per il locale o per lo staff
            <textarea name="notes" defaultValue={order.operational?.notes || ''} />
          </label>
          <div className="c360-span">
            <button type="submit" className="c360-btn">Salva dettagli</button>
          </div>
        </form>
      </details>

      <section>
        <h3>Documenti acquistati</h3>
        {docs.length === 0 ? (
          <p className="c360-muted">Nessun documento caricato.</p>
        ) : (
          <ul style={{ margin: '0 0 10px', paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8 }}>
            {docs.map((d) => (
              <li key={d.id} className="c360-row" style={{ justifyContent: 'space-between', borderBottom: '1px solid #e7e5e4', paddingBottom: 6 }}>
                <a href={`/api/crm/documents/${d.id}`} target="_blank" rel="noreferrer">
                  {d.filename}
                </a>
                <span className="c360-muted">
                  {(d.sizeBytes / 1024).toFixed(0)} KB · {dateTime(d.uploadedAt)}
                </span>
                <details>
                  <summary aria-label={`Elimina il documento ${d.filename}`}>Elimina</summary>
                  <form action={deleteDocumentAction} style={{ display: 'grid', gap: 6 }}>
                    <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
                    <input type="hidden" name="docId" value={d.id} />
                    <input type="hidden" name="confirmDelete" value="1" />
                    <p className="c360-muted" style={{ margin: 0 }}>
                      Il file viene cancellato e i link già inviati al cliente smettono di funzionare.
                    </p>
                    <div>
                      <CrmSubmitButton className="c360-btn c360-btn--accent">Conferma eliminazione</CrmSubmitButton>
                    </div>
                  </form>
                </details>
              </li>
            ))}
          </ul>
        )}
        <form action="/api/crm/documents/upload" method="post" encType="multipart/form-data" className="c360-row">
          <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
          <input type="hidden" name="orderId" value={order.id} />
          <CrmDocumentUploadFields />
        </form>
      </section>

      <details>
        <summary>Invia dettagli, documenti o un messaggio al cliente</summary>
        <div style={{ display: 'grid', gap: 16, marginTop: 10 }}>
          {TEMPLATE_KINDS.map((t) => {
            const rendered = renderTemplate(t.id, lang, values);
            const waText = resolveTemplateDocuments(rendered.body, docLinks);
            const isConfirmTemplate =
              t.id === 'prenotazione_confermata' || t.id === 'biglietti' || t.id === 'tavolo';
            return (
              <div key={t.id} className="c360-card" style={{ display: 'grid', gap: 10, background: '#fbfaf7' }}>
                <form action={sendCommunicationAction} style={{ display: 'grid', gap: 10 }}>
                  <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
                  <input type="hidden" name="orderId" value={order.id} />
                  <input type="hidden" name="template" value={t.id} />
                  <h3 style={{ margin: 0 }}>{t.label}</h3>
                  <label>
                    Oggetto email
                    <input type="text" name="subject" defaultValue={rendered.subject} />
                  </label>
                  <label>
                    Testo (modificabile; {'{documenti}'} diventa il link ai file scelti)
                    <textarea name="body" rows={11} defaultValue={rendered.body} />
                  </label>
                  {docs.length > 0 && (
                    <fieldset style={{ border: '1px solid #d6d2c8', padding: 10 }}>
                      <legend>Allega</legend>
                      {docs.map((d) => (
                        <label key={d.id} style={{ display: 'flex', gap: 8, alignItems: 'center', minHeight: 44, fontWeight: 400 }}>
                          <input type="checkbox" name="docIds" value={d.id} defaultChecked={isConfirmTemplate} />
                          {d.filename}
                        </label>
                      ))}
                    </fieldset>
                  )}
                  {isConfirmTemplate && (
                    <label style={{ display: 'flex', gap: 8, alignItems: 'center', minHeight: 44, fontWeight: 400 }}>
                      <input type="checkbox" name="markSent" defaultChecked />
                      Dopo l&apos;invio segna l&apos;ordine come inviato al cliente e il lead come confermato ed evaso
                    </label>
                  )}
                  {doNotContact && <ConfirmBlockedCheckbox />}
                  <div className="c360-row">
                    {customer.emails.length === 0 ? (
                      <button type="button" className="c360-btn c360-btn--accent" disabled>
                        Invia email
                      </button>
                    ) : (
                      <CrmSubmitButton name="channel" value="email" className="c360-btn c360-btn--accent">
                        Invia email
                      </CrmSubmitButton>
                    )}
                    {!phone ? (
                      <button type="button" className="c360-btn c360-btn--wa" disabled>
                        Invia WhatsApp dal Concierge
                      </button>
                    ) : (
                      <CrmSubmitButton name="channel" value="whatsapp" className="c360-btn c360-btn--wa">
                        Invia WhatsApp dal Concierge
                      </CrmSubmitButton>
                    )}
                  </div>
                </form>
                {phone && (
                  <form action="/api/crm/wa-open" method="post" target="_blank" className="c360-row">
                    <input type="hidden" name="customerId" value={customer.id} />
                    <input type="hidden" name="to" value={phone} />
                    <input type="hidden" name="orderId" value={order.id} />
                    <input type="hidden" name="template" value={t.id} />
                    <input type="hidden" name="text" value={waText} />
                    {doNotContact && <ConfirmBlockedCheckbox required />}
                    <button type="submit" className="c360-btn c360-btn--ghost">
                      Apri WhatsApp con il testo pronto
                    </button>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      </details>
    </article>
  );
}

/** Parti della scheda nella barra di ancore. */
const SCHEDA_PARTS = [
  { id: 'riepilogo', label: 'Riepilogo' },
  { id: 'ordini', label: 'Ordini' },
  { id: 'messaggi', label: 'Messaggi' },
  { id: 'note', label: 'Note e preferenze' },
  { id: 'storico', label: 'Storico' },
] as const;

/** Fatti dello Storico mostrati subito; gli altri dentro «Mostra i precedenti». */
const HISTORY_FIRST = 100;

/** Giorni dello Storico: stesse righe del diario in home, senza il nome del cliente. */
function HistoryDays({
  days,
  orderIds,
}: {
  days: Array<{ dayKey: string; label: string; events: DiaryEvent[] }>;
  orderIds: ReadonlySet<string>;
}) {
  return (
    <>
      {days.map((day) => (
        <div key={day.dayKey} className="crm-diary-day">
          <h3 style={{ margin: '8px 0 0' }}>{day.label}</h3>
          <ol className="crm-diary">
            {day.events.map((e) => (
              <li key={e.id} className="crm-diary-row">
                <span className="crm-diary-time">{diaryTimeLabel(e)}</span>
                <span className="crm-diary-kind">
                  <Badge tone={e.tone}>{e.label}</Badge>
                </span>
                <span className="crm-diary-body">
                  <span className="crm-diary-text">
                    {e.orderId && orderIds.has(e.orderId) ? <a href={`#ordine-${e.orderId}`}>{e.text}</a> : e.text}
                  </span>
                </span>
                <span className="crm-diary-amount">{diaryAmountLabel(e.amountCents)}</span>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </>
  );
}

export default async function Customer360Page({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; id: string }>;
  searchParams: SearchParams;
}) {
  const [{ locale, id }, query] = await Promise.all([params, searchParams]);
  await requireCrmServerSession(locale);
  // Ciò che non dipende dal cliente si legge insieme all'elenco: una sola attesa invece di quattro in fila.
  const independent = Promise.all([
    // Solo per lo Storico: se non si leggono, la scheda si apre lo stesso senza solleciti e blocchi nello Storico.
    readAbandonedRecoveryState().catch(() => null),
    loadContactBlocks().catch(() => null),
    readCrmDatabase({ allowCachedFallbackOn5xx: true }).catch(() => null),
    readStripePayoutsSnapshot().catch(() => null),
    loadGuestLists(),
  ]);
  const { workspace, customer } = await loadCustomer360(id);
  if (!customer) notFound();
  const noMergeTokens = workspace.noMergeTokens || new Set<string>();

  const holderIds = [...new Set([customer.id, ...(customer.profileIds || [])])];
  const [profile, holderRead, blockView, [recoveryState, contactBlocks, crmDb, payoutsSnapshot, guestLists]] = await Promise.all([
    readMergedCustomerProfile(customer.profile?.id || customer.id, [
      customer.id,
      ...(customer.profileIds || []),
      ...customer.aliasIds,
    ]),
    Promise.all(holderIds.map((pid) => readCustomerProfile(pid).catch(() => null))),
    loadContactBlockView(customer),
    independent,
  ]);
  const holderProfiles = holderRead.filter((p): p is CrmCustomerProfile => Boolean(p));
  const crmPath = locale === 'en' ? '/crm' : `/${locale}/crm`;
  const langParam = typeof query.lingua === 'string' ? query.lingua : '';
  const lang: CrmTemplateLang = isTemplateLang(langParam)
    ? langParam
    : customer.orders[0]
      ? autoDispatchLanguage(profile?.language || customer.language, customer.orders[0])
      : templateLangForLocale(profile?.language || customer.language);
  // Lingua dei messaggi scelta a mano: va conservata nei moduli, altrimenti dopo un salvataggio si perde.
  const lingua = isTemplateLang(langParam) ? langParam : '';
  const notice = typeof query.esito === 'string' ? query.esito : uploadNotice(query.upload);
  const stage = LEAD_STAGES.find((s) => s.id === customer.leadStage);
  const primaryPhone = customer.phones[0] || '';
  const primaryEmail = customer.emails[0] || '';
  const back = safeCrmBackHref(query.back, crmPath);
  // Registro non leggibile: si mostra comunque la casella di conferma, il server decide.
  const doNotContact = !blockView || blockView.level === 'doNotContact';
  const keep = { customerId: customer.id, locale, back, lingua };
  const now = new Date();

  // Promemoria: quello del profilo principale; se manca, quello delle schede unite (come nell'elenco Clienti).
  const followSource = followUpDay(profile?.followUpAt) ? profile : customer.profile;
  const followUpAt = followUpDay(followSource?.followUpAt) || '';
  const followUpReason = followUpAt ? (followSource?.followUpReason || '').trim() : '';
  const followState = followUpStateOf(followUpAt, todayInRome(now));

  const contactRows = removableContacts(
    customer,
    holderProfiles.map((p) => ({ id: p.id, emails: p.emails, phones: p.phones, fromConcierge: Boolean(p.conciergeLead) })),
  );

  const activeWorkspaceCarts = (workspace.carts || []).filter(
    (c) => !c.convertedOrderId && !c.clearedAt && c.items.length > 0,
  );
  const workspaceRecovery = classifyEcommerceRecovery({
    orders: workspace.orders,
    carts: activeWorkspaceCarts,
    crmDatabase: crmDb,
    recoveryState,
    contactBlocks,
    noMergeTokens,
  });
  const visibleOrders = customer.orders.filter((o) => !isHiddenUnrecoverableOrder(o, workspaceRecovery));
  const visibleCarts = customer.carts.filter((c) => !isHiddenUnrecoverableCart(c, workspaceRecovery));

  const history = buildDiaryEvents({
    orders: customer.orders,
    carts: customer.carts,
    customers: [customer],
    profiles: profile ? [profile] : [],
    recoveryState,
    contactBlocks,
    sinceIso: '',
    onlyCustomerId: customer.id,
    includeCardEvents: true,
    excludeUnrecoverableAbandoned: true,
    recovery: workspaceRecovery,
  });
  const historyFirst = groupDiaryByDay(history.slice(0, HISTORY_FIRST), now);
  const historyRest = groupDiaryByDay(history.slice(HISTORY_FIRST), now);
  const orderIds = new Set(visibleOrders.map((o) => o.id));
  const langHref = (l: string) => `?${new URLSearchParams(back ? { lingua: l, back } : { lingua: l }).toString()}#ordini`;

  return (
    <main className="crm-shell c360 c360-page">
      <div className="c360-wrap c360-scheda">
        <CrmNav crmPath={crmPath} active="clienti" />
        <CrmUnreadNotice count={workspace.unreadOrders || 0} />
        <CrmUrlCleaner keys={['esito', 'upload']} />
        <nav className="c360-row" aria-label="Navigazione CRM">
          <CrmBackLink className="c360-btn c360-btn--ghost" crmPath={crmPath} back={back} />
          <a className="c360-btn c360-btn--ghost" href={`${crmPath}?coda=pipeline`}>
            Percorso lead
          </a>
        </nav>

        <nav className="c360-tabs c360-anchors" aria-label="Parti della scheda">
          {SCHEDA_PARTS.map((part) => (
            <a key={part.id} className="c360-tab" href={`#${part.id}`}>
              {part.label}
            </a>
          ))}
        </nav>

        <div id="riepilogo" className="c360-block">
          {notice && (
            <p className="c360-notice" role="status">
              {notice}
            </p>
          )}

          {blockView?.level === 'doNotContact' && (
            <p
              role="alert"
              style={{ margin: 0, background: '#b91c1c', color: '#ffffff', padding: '14px 16px', fontWeight: 700, fontSize: 17 }}
            >
              MAI CONTATTARE. Questa persona non deve ricevere messaggi: nessun invio automatico parte, e da qui si
              scrive solo spuntando la conferma per un messaggio di servizio.{' '}
              <a href="#contatti-consentiti" style={{ color: '#ffffff' }}>
                Vedi il motivo
              </a>
            </p>
          )}

          <header className="c360-card c360-card--ink" style={{ display: 'grid', gap: 12 }}>
            <div className="c360-row" style={{ justifyContent: 'space-between' }}>
              <h1 className="c360-display">{profile?.fullName || customer.fullName}</h1>
              <div className="c360-row">
                {stage && <Badge tone="info">{stage.label}</Badge>}
                {customer.nextEventDate && <Badge tone="urgent">Prossimo evento: {eventDay(customer.nextEventDate)}</Badge>}
              </div>
            </div>
            <div className="c360-row" style={{ fontSize: 16 }}>
              {primaryPhone && <span>WhatsApp +{primaryPhone}</span>}
              {primaryEmail && (
                <a href={`mailto:${primaryEmail}`} style={{ color: '#ffffff' }}>
                  {primaryEmail}
                </a>
              )}
              {customer.country && <span>Paese {customer.country}</span>}
              {customer.language && <span>Lingua {customer.language}</span>}
            </div>
            <div className="c360-row">
              {primaryPhone && (
                <form action="/api/crm/wa-open" method="post" target="_blank" className="c360-row">
                  <input type="hidden" name="customerId" value={customer.id} />
                  <input type="hidden" name="to" value={primaryPhone} />
                  <input type="hidden" name="template" value="libero" />
                  <input type="hidden" name="text" value={`Ciao ${customer.fullName.split(' ')[0]}, `} />
                  {doNotContact && (
                    <label style={{ display: 'flex', gap: 10, alignItems: 'center', minHeight: 44, fontWeight: 600 }}>
                      <input type="checkbox" name="confirmBlocked" required style={{ width: 20, height: 20, flex: '0 0 auto' }} />
                      Invio comunque, è un messaggio di servizio
                    </label>
                  )}
                  <button type="submit" className="c360-btn c360-btn--wa">
                    Scrivi su WhatsApp
                  </button>
                </form>
              )}
              {primaryEmail && (
                <a className="c360-btn c360-btn--ghost" href={`mailto:${primaryEmail}`}>
                  Scrivi una email
                </a>
              )}
            </div>
          </header>

          <CustomerGuestList lists={guestLists} phones={customer.phones} holder={profile?.fullName || customer.fullName} crmPath={crmPath} />
          <CustomerChatBookings
            lead={profile?.conciergeLead}
            holder={profile?.fullName || customer.fullName}
            phones={customer.phones}
            paid={customer.paidOrders.map((o) => ({ venue: resolveOrderVenueDisplayName(o), date: orderEventDate(o) }))}
            lists={guestLists}
          />

          <dl className="c360-kpis">
            <div className="c360-kpi">
              <dt>Totale speso</dt>
              <dd>{eur(customer.totalSpentCents)}</dd>
            </div>
            <div className="c360-kpi">
              <dt>Acquisti pagati</dt>
              <dd>{customer.paidOrders.length}</dd>
            </div>
            <div className="c360-kpi">
              <dt>Ultimo contatto</dt>
              <dd style={{ fontSize: 18 }}>{dateTime(customer.lastContactAt)}</dd>
            </div>
            <div className="c360-kpi">
              <dt>Ricontattare</dt>
              <dd style={{ fontSize: 18 }}>{followUpAt ? eventDay(followUpAt) : 'non fissato'}</dd>
            </div>
          </dl>

          <div className="c360-grid-2">
            <section id="promemoria" className="c360-card" aria-labelledby="c360-promemoria">
              <h2 id="c360-promemoria" className="c360-display">
                Promemoria
              </h2>
              {followUpAt ? (
                <p style={{ margin: '0 0 12px', overflowWrap: 'anywhere' }}>
                  <Badge tone={followState === 'scaduto' ? 'urgent' : followState === 'oggi' ? 'warn' : 'info'}>
                    {followState === 'scaduto' ? 'In ritardo' : followState === 'oggi' ? 'Oggi' : 'In programma'}
                  </Badge>{' '}
                  Ricontattare il <strong>{followUpLabel(followUpAt)}</strong>
                  {followUpReason ? `: ${followUpReason}` : ''}
                </p>
              ) : (
                <p className="c360-muted" style={{ margin: '0 0 12px' }}>
                  Nessun promemoria. Scegli il giorno in cui ricontattare questo cliente: lo ritrovi nel diario e nella
                  sezione Clienti.
                </p>
              )}
              <form action={setFollowUpAction} className="c360-form-grid">
                <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
                <input type="hidden" name="ritorno" value="scheda" />
                <label>
                  Ricontattare il
                  <input type="date" name="followUpAt" required defaultValue={followUpAt} />
                </label>
                <label>
                  Motivo
                  <input type="text" name="followUpReason" maxLength={300} defaultValue={followUpReason} placeholder="Es. confermare i posti per sabato" />
                </label>
                <div className="c360-span c360-followup-actions">
                  <CrmSubmitButton className="c360-btn">Salva promemoria</CrmSubmitButton>
                </div>
              </form>
              {followUpAt && (
                <form action={completeFollowUpAction} className="c360-followup-actions" style={{ marginTop: 10 }}>
                  <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
                  <input type="hidden" name="ritorno" value="scheda" />
                  <CrmSubmitButton className="c360-btn c360-btn--ghost">Fatto: l&apos;ho ricontattato</CrmSubmitButton>
                </form>
              )}
            </section>

            <section className="c360-card">
              <h2 className="c360-display">Lavorazione del lead</h2>
              <form action={savePipelineAction} className="c360-form-grid">
                <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
                {/* Il promemoria si cambia nel suo riquadro: qui restano i valori salvati, così salvare la fase non lo azzera. */}
                <input type="hidden" name="followUpAt" value={profile?.followUpAt || ''} />
                <input type="hidden" name="followUpReason" value={profile?.followUpReason || ''} />
                <label>
                  Punto di lavorazione
                  <select name="leadStage" defaultValue={customer.leadStage}>
                    {LEAD_STAGES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="c360-span">
                  Tag (separati da virgola)
                  <input type="text" name="tags" defaultValue={(profile?.tags || []).join(', ')} placeholder="VIP, Capodanno, gruppo" />
                </label>
                <div className="c360-span">
                  <CrmSubmitButton className="c360-btn">Salva lavorazione</CrmSubmitButton>
                </div>
              </form>
              {profile?.conciergeLead && (
                <div style={{ marginTop: 16, borderTop: '1px solid #e7e5e4', paddingTop: 12 }}>
                  <h3>Richiesta al Concierge WhatsApp</h3>
                  <p className="c360-muted" style={{ margin: 0 }}>
                    Primo contatto {dateTime(profile.conciergeLead.firstContactAt)} · ultimo {dateTime(profile.conciergeLead.lastContactAt)}
                  </p>
                  {profile.conciergeLead.request && <p>{profile.conciergeLead.request}</p>}
                  {profile.conciergeLead.lastMessage && <p className="c360-muted">Ultimo messaggio: “{profile.conciergeLead.lastMessage}”</p>}
                  {profile.conciergeLead.memory && (
                    <>
                      <h3 style={{ marginTop: 14 }}>Cosa ricorda il bot</h3>
                      <p className="c360-muted" style={{ margin: 0 }}>Aggiornato {dateTime(profile.conciergeLead.memory.updatedAt)}</p>
                      {profile.conciergeLead.memory.summary && <p>{profile.conciergeLead.memory.summary}</p>}
                      {profile.conciergeLead.memory.facts.length > 0 && (
                        <ul style={{ margin: 0, paddingLeft: 18 }}>
                          {profile.conciergeLead.memory.facts.map((f) => (
                            <li key={f}>{f}</li>
                          ))}
                        </ul>
                      )}
                    </>
                  )}
                </div>
              )}
            </section>
          </div>
        </div>

        <section id="ordini" className="c360-block" aria-labelledby="c360-ordini-titolo">
          <div className="c360-row" style={{ justifyContent: 'space-between' }}>
            <h2 id="c360-ordini-titolo" className="c360-display" style={{ margin: 0 }}>
              Acquisti e proposte ({visibleOrders.length})
            </h2>
            <div className="c360-row" aria-label="Lingua dei messaggi">
              <span className="c360-muted">Lingua dei messaggi:</span>
              {TEMPLATE_LANGS.map((l) => (
                <a key={l.id} className="c360-tab" aria-current={l.id === lang ? 'page' : undefined} href={langHref(l.id)}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          {visibleOrders.length === 0 && <p className="c360-card c360-muted">Nessun acquisto o link di pagamento per ora.</p>}
          {visibleOrders.map((o) => (
            <OrderCard
              key={o.id}
              order={o}
              customer={customer}
              profile={profile}
              locale={locale}
              lang={lang}
              back={back}
              lingua={lingua}
              doNotContact={doNotContact}
              payoutsSnapshot={payoutsSnapshot}
            />
          ))}
          {visibleCarts.map((c) => (
            <article key={c.cartSessionId} className="c360-card">
              <Badge tone="warn">Carrello non completato</Badge>
              <p style={{ marginBottom: 0 }}>
                Ha lasciato nel carrello del sito {c.itemSummary} per {eur(c.totalCents)} il {dateTime(c.updatedAt)}.
              </p>
            </article>
          ))}
        </section>

        <section id="messaggi" className="c360-card" aria-labelledby="c360-messaggi-titolo">
          <h2 id="c360-messaggi-titolo" className="c360-display">
            Storico invii
          </h2>
          <p className="c360-muted" style={{ marginTop: 0 }}>
            Per scrivere al cliente usa «Scrivi su WhatsApp» o «Scrivi una email» in alto, oppure il riquadro degli invii
            dentro l&apos;ordine.
          </p>
          {(profile?.communications || []).length === 0 ? (
            <p className="c360-muted">Nessun messaggio inviato dal CRM.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
              {(profile?.communications || []).map((c) => (
                <li key={c.id} style={{ borderBottom: '1px solid #e7e5e4', paddingBottom: 8 }}>
                  <div className="c360-row">
                    <Badge tone={c.outcome === 'sent' ? 'ok' : c.outcome === 'queued' || c.outcome === 'opened' || c.outcome === 'skipped' ? 'warn' : 'urgent'}>
                      {c.channel === 'email' ? 'Email' : c.channel === 'whatsapp' ? 'WhatsApp Concierge' : 'WhatsApp aperto'} ·{' '}
                      {c.outcome === 'sent'
                        ? 'inviato'
                        : c.outcome === 'queued'
                          ? 'in coda'
                          : c.outcome === 'opened'
                            ? 'chat aperta, invio a mano'
                            : c.outcome === 'skipped'
                              ? 'non inviato di proposito'
                              : c.outcome === 'dry_run'
                                ? 'non inviato'
                                : 'non riuscito'}
                    </Badge>
                    <span className="c360-muted">{dateTime(c.at)}</span>
                  </div>
                  {c.subject && <p style={{ margin: '4px 0 0', fontWeight: 600 }}>{c.subject}</p>}
                  <details>
                    <summary>Testo inviato{c.documentIds.length ? ` e ${c.documentIds.length} allegati` : ''}</summary>
                    <p style={{ whiteSpace: 'pre-wrap' }}>{c.text}</p>
                  </details>
                  {c.error && <p className="c360-muted">Errore: {c.error}</p>}
                </li>
              ))}
            </ul>
          )}
        </section>

        <div id="note" className="c360-block">
          <section className="c360-card c360-card--pinned">
            <h2 className="c360-display">Note personali fisse</h2>
            <form action={savePinnedNotesAction} style={{ display: 'grid', gap: 10 }}>
              <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
              <textarea
                name="pinnedNotes"
                aria-label="Note personali fisse sul cliente"
                defaultValue={profile?.pinnedNotes || ''}
                placeholder="Preferenze, abitudini, cose da ricordare sempre su questo cliente"
              />
              <div>
                <button type="submit" className="c360-btn">Salva note fisse</button>
              </div>
            </form>
          </section>

          <div className="c360-grid-2">
            <section className="c360-card">
              <h2 className="c360-display">Diario note</h2>
              <form action={addCustomerNoteAction} style={{ display: 'grid', gap: 10 }}>
                <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
                <textarea name="note" aria-label="Nuova nota" placeholder="Cosa è successo, cosa ha chiesto, cosa abbiamo promesso" />
                <div>
                  <CrmSubmitButton className="c360-btn">Aggiungi nota</CrmSubmitButton>
                </div>
              </form>
              {(profile?.notes || []).length === 0 && (
                <p className="c360-muted" style={{ margin: '14px 0 0' }}>
                  Nessuna nota nel diario. Scrivi qui sopra la prima: resta con data e ora.
                </p>
              )}
              <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0', display: 'grid', gap: 10 }}>
                {(profile?.notes || []).map((n) => (
                  <li key={n.id} style={{ borderBottom: '1px solid #e7e5e4', paddingBottom: 8 }}>
                    <p className="c360-muted" style={{ margin: 0 }}>{dateTime(n.at)}</p>
                    <p style={{ margin: '2px 0 6px', whiteSpace: 'pre-wrap' }}>{n.text}</p>
                    <details>
                      <summary>Elimina nota</summary>
                      <form action={deleteCustomerNoteAction} style={{ display: 'grid', gap: 6 }}>
                        <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
                        <input type="hidden" name="noteId" value={n.id} />
                        <input type="hidden" name="confirmDelete" value="1" />
                        <p className="c360-muted" style={{ margin: 0 }}>La nota viene cancellata e non si può recuperare.</p>
                        <div>
                          <CrmSubmitButton className="c360-btn c360-btn--accent">Conferma eliminazione</CrmSubmitButton>
                        </div>
                      </form>
                    </details>
                  </li>
                ))}
              </ul>
            </section>

            <section id="anagrafica" className="c360-card" aria-labelledby="c360-anagrafica-titolo">
              <h2 id="c360-anagrafica-titolo" className="c360-display">
                Anagrafica
              </h2>
              <form action={saveCustomerProfileAction} className="c360-form-grid">
                <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
                <label className="c360-span">
                  Nome e cognome
                  <input type="text" name="fullName" defaultValue={profile?.fullName || customer.fullName} />
                  <input type="hidden" name="fullNameShown" value={profile?.fullName || customer.fullName} />
                </label>
                <label>
                  Email
                  <input type="email" name="email" defaultValue={primaryEmail} />
                </label>
                <label>
                  WhatsApp
                  <input type="tel" name="phone" defaultValue={primaryPhone ? `+${primaryPhone}` : ''} />
                </label>
                <label>
                  Paese (sigla)
                  <input type="text" name="country" defaultValue={profile?.country || customer.country} />
                </label>
                <label>
                  Lingua
                  <input type="text" name="language" defaultValue={profile?.language || customer.language} />
                </label>
                <div className="c360-span">
                  <button type="submit" className="c360-btn">Salva anagrafica</button>
                </div>
              </form>
              {contactRows.length > 0 && (
                <div style={{ marginTop: 16, borderTop: '1px solid #e7e5e4', paddingTop: 12 }}>
                  <h3>Recapiti di questa scheda</h3>
                  <ul className="c360-contacts">
                    {contactRows.map((c) => {
                      const label = c.kind === 'phone' ? `WhatsApp +${c.value}` : c.value;
                      return (
                        <li key={`${c.kind}:${c.value}`} className="c360-contact">
                          <span className="c360-contact-value">{label}</span>
                          {c.removable ? (
                            <form action={removeContactAction}>
                              <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
                              <input type="hidden" name="kind" value={c.kind} />
                              <input type="hidden" name="value" value={c.value} />
                              <label className="c360-muted" style={{ display: 'inline-flex', gap: 6, alignItems: 'center', marginRight: 8 }}>
                                <input type="checkbox" name="confirmDelete" value="1" required /> confermo
                              </label>
                              <CrmSubmitButton className="c360-btn c360-btn--ghost" ariaLabel={`Rimuovi ${label} da questa scheda`}>
                                Rimuovi
                              </CrmSubmitButton>
                            </form>
                          ) : (
                            <span className="c360-muted">Resta: {c.reason}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  <p className="c360-muted" style={{ marginBottom: 0 }}>
                    Per unire due schede aggiungi qui un recapito dell&apos;altra: diventano una sola.
                  </p>
                </div>
              )}
              {!cardRemovalBlock(customer, holderProfiles) && (
                <details style={{ marginTop: 16 }}>
                  <summary>Elimina scheda</summary>
                  <form action={deleteCustomerCardAction} style={{ display: 'grid', gap: 6 }}>
                    <Hidden customerId={customer.id} locale={locale} back={back} lingua={lingua} />
                    <p className="c360-muted" style={{ margin: 0 }}>
                      Cancella per sempre anagrafica, note e storico. Se la persona scrive di nuovo al Concierge, la scheda si ricrea.
                    </p>
                    <label>
                      Scrivi ELIMINA per confermare
                      <input type="text" name="confirmDelete" autoComplete="off" required pattern="ELIMINA" />
                    </label>
                    <div>
                      <CrmSubmitButton className="c360-btn c360-btn--accent">Elimina scheda</CrmSubmitButton>
                    </div>
                  </form>
                </details>
              )}
            </section>
          </div>

          <div className="c360-grid-2">
            <ContactBlockSection customer={customer} view={blockView} keep={keep} />
            <SharedContactsSection customer={customer} noMergeTokens={noMergeTokens} keep={keep} />
          </div>

          <CustomerExtraSections customer={customer} profile={profile} locale={locale} back={back} lingua={lingua} />
        </div>

        <section id="storico" className="c360-card" aria-labelledby="c360-storico-titolo">
          <h2 id="c360-storico-titolo" className="c360-display">
            Storico · cronologia completa
          </h2>
          {history.length === 0 ? (
            <p className="c360-muted" style={{ margin: 0 }}>
              Ancora nessun fatto: qui compaiono acquisti, messaggi, note e modifiche man mano che avvengono.
            </p>
          ) : (
            <div style={{ display: 'grid', gap: 8 }}>
              <HistoryDays days={historyFirst} orderIds={orderIds} />
            </div>
          )}
          {historyRest.length > 0 && (
            <details style={{ marginTop: 12 }}>
              <summary>Mostra i precedenti ({history.length - HISTORY_FIRST})</summary>
              <div style={{ display: 'grid', gap: 8 }}>
                <HistoryDays days={historyRest} orderIds={orderIds} />
              </div>
            </details>
          )}
        </section>
      </div>
    </main>
  );
}
