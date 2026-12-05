import { CrmBankTransferBox } from '@/components/crm/CrmBankTransferBox';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import '../../crm.css';
import CrmBackLink from '@/components/crm/CrmBackLink';
import CrmUrlCleaner from '@/components/crm/CrmUrlCleaner';
import { requireCrmServerSession } from '@/lib/crmAuthVault';
import {
  LEAD_STAGES,
  buildCustomerTimeline,
  readMergedCustomerProfile,
  type CrmCustomerProfile,
  type Customer360,
} from '@/lib/crmCustomer360';
import { signedDocumentUrl } from '@/lib/crmDocuments';
import {
  FULFILLMENT_LABELS,
  SUPPLIER_LABELS,
  effectiveFulfillmentStatus,
  fulfillmentBadgeForOrder,
  isReservationOnlyOrder,
  netMarginCents,
  orderEventDate,
} from '@/lib/crmFulfillment';
import {
  TEMPLATE_KINDS,
  TEMPLATE_LANGS,
  isTemplateLang,
  renderTemplate,
  templateLangForLocale,
  type CrmTemplateLang,
} from '@/lib/crmMessageTemplates';
import { formatOrderAmountForCustomer, loadCustomer360, templateValuesForOrder } from '@/lib/crmOperations';
import { safeCrmBackHref } from '@/lib/crmListParams';
import { isBlockedEmailRecipient } from '@/lib/emailTransport';
import { formatMinorCurrency } from '@/lib/single-pass/currency';
import type { SinglePassOrder } from '@/lib/single-pass/types';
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
  setOrderWorkModeAction,
} from '../actions';
import CustomerExtraSections from './CustomerExtraSections';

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

function Badge({ tone, children }: { tone: string; children: ReactNode }) {
  return <span className={`c360-badge c360-badge--${tone}`}>{children}</span>;
}

function Hidden({ customerId, locale }: { customerId: string; locale: string }) {
  return (
    <>
      <input type="hidden" name="customerId" value={customerId} />
      <input type="hidden" name="locale" value={locale} />
    </>
  );
}

function OrderCard({
  order,
  customer,
  locale,
  lang,
}: {
  order: SinglePassOrder;
  customer: Customer360;
  locale: string;
  lang: CrmTemplateLang;
}) {
  const badge = statusBadge(order);
  const fStatus = effectiveFulfillmentStatus(order);
  const fBadge = fulfillmentBadgeForOrder(order, fStatus);
  const isResOnly = isReservationOnlyOrder(order);
  const margin = netMarginCents(order);
  const feePct = Math.round((order.feeRate || 0) * 100);
  const docs = order.documents || [];
  const values = templateValuesForOrder(order, customer.fullName);
  const phone = (order.customer.whatsapp || customer.phones[0] || '').replace(/\D/g, '');
  const docLinks = docs.map((d) => signedDocumentUrl(d.id)).join('\n');
  const realCustomerEmail =
    (!isBlockedEmailRecipient(order.customer.email) ? order.customer.email : '') ||
    customer.emails.find((e) => !isBlockedEmailRecipient(e)) ||
    order.fulfillment?.rejectionEmailTo ||
    '';

  return (
    <article id={`ordine-${order.id}`} className="c360-card" style={{ display: 'grid', gap: 18 }}>
      <header className="c360-row" style={{ justifyContent: 'space-between' }}>
        <div className="c360-row">
          <Badge tone={badge.tone}>{badge.text}</Badge>
          {fBadge && <Badge tone={fBadge.tone}>{fBadge.label}</Badge>}
          {(order.status === 'paid' || order.paidAt) && isResOnly && (
            <Badge tone="warn">Sola prenotazione</Badge>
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
                <td>Servizio di Conciergerie e commissioni{feePct ? ` (${feePct}%)` : ''}</td>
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

      <CrmBankTransferBox order={order} customerId={customer.id} locale={locale} />

      {order.status === 'paid' || order.paidAt ? (
        <section className="c360-card" style={{ background: '#f7f5f0', display: 'grid', gap: 14 }}>
          <div className="c360-row" style={{ justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ margin: 0 }}>
                {isResOnly ? 'Lavorazione sola prenotazione al locale' : 'Modalità lavorazione ordine'}
              </h3>
              <p className="c360-muted" style={{ margin: '2px 0 0' }}>
                {isResOnly
                  ? 'Ordine senza biglietti, cena completa o tavolo completo: conferma il lavoro fatto (senza notifiche al cliente) oppure registra il rifiuto della location con rimborso ed email.'
                  : 'Ordine classificato come acquisto completo (biglietti, cena completa o tavolo). Puoi passarlo a sola prenotazione se hai incassato solo la quota di prenotazione.'}
              </p>
            </div>
            <form action={setOrderWorkModeAction} className="c360-row">
              <Hidden customerId={customer.id} locale={locale} />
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
                ✓ Lavoro fatto confermato il {dateTime(order.fulfillment?.confirmedDoneAt)}. Nessuna notifica è stata inviata al cliente finale.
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
                  <Hidden customerId={customer.id} locale={locale} />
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
                    <button type="submit" className="c360-btn c360-btn--accent">
                      Reinvia email rifiuto al cliente
                    </button>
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
                <Hidden customerId={customer.id} locale={locale} />
                <input type="hidden" name="orderId" value={order.id} />
                <input type="hidden" name="originView" value="customer" />
                <h3 style={{ margin: 0, color: '#14532d' }}>Esito positivo · Prenotazione effettuata</h3>
                <p className="c360-muted" style={{ margin: 0 }}>
                  Segna il lavoro come completato. Al cliente finale <strong>non arriverà alcuna notifica</strong> (né email né WhatsApp).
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
                  <button
                    type="submit"
                    className="c360-btn"
                    style={{ background: '#14532d', borderColor: '#14532d' }}
                  >
                    ✓ Conferma avvenuto lavoro fatto
                  </button>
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
                  <Hidden customerId={customer.id} locale={locale} />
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
                    <button type="submit" className="c360-btn c360-btn--accent">
                      Conferma rifiuto: rimborsa e invia email al cliente
                    </button>
                  </div>
                </form>
              </details>
            </div>
          )}
        </section>
      ) : null}

      {order.status === 'paid' || order.paidAt ? (
        <details open={!isResOnly && (fStatus === 'da_acquistare' || fStatus === 'acquistato_da_inviare')}>
          <summary>Gestione acquisto biglietto e margine</summary>
          <form action={saveFulfillmentAction} className="c360-form-grid" style={{ marginTop: 10 }}>
            <Hidden customerId={customer.id} locale={locale} />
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
            <div>
              <p className="c360-muted" style={{ margin: 0 }}>Margine netto</p>
              <p style={{ margin: 0, fontSize: 21, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{margin === null ? 'inserisci il costo vivo' : eur(margin)}</p>
            </div>
            <label className="c360-span">
              Note operative
              <textarea name="operatorNotes" defaultValue={order.fulfillment?.operatorNotes || ''} />
            </label>
            <div className="c360-span">
              <button type="submit" className="c360-btn">Salva gestione biglietto</button>
            </div>
          </form>
        </details>
      ) : null}

      <details>
        <summary>Dettagli operativi modificabili</summary>
        <form action={saveOperationalAction} className="c360-form-grid" style={{ marginTop: 10 }}>
          <Hidden customerId={customer.id} locale={locale} />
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
            <input type="text" name="venueName" defaultValue={order.operational?.venueName || order.items[0]?.venueName || ''} />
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
                <form action={deleteDocumentAction}>
                  <Hidden customerId={customer.id} locale={locale} />
                  <input type="hidden" name="docId" value={d.id} />
                  <button type="submit" className="c360-btn c360-btn--ghost">Elimina</button>
                </form>
              </li>
            ))}
          </ul>
        )}
        <form action="/api/crm/documents/upload" method="post" encType="multipart/form-data" className="c360-row">
          <Hidden customerId={customer.id} locale={locale} />
          <input type="hidden" name="orderId" value={order.id} />
          <label style={{ flex: '1 1 260px' }}>
            Carica PDF, PNG, JPG o WebP (fino a 4 MB per file)
            <input type="file" name="files" multiple accept="application/pdf,image/png,image/jpeg,image/webp" />
          </label>
          <button type="submit" className="c360-btn">Carica documenti</button>
        </form>
      </section>

      <details>
        <summary>Invia dettagli, documenti o un messaggio al cliente</summary>
        <div style={{ display: 'grid', gap: 16, marginTop: 10 }}>
          {TEMPLATE_KINDS.map((t) => {
            const rendered = renderTemplate(t.id, lang, values);
            const waText = rendered.body.replace('{documenti}', docLinks || '-');
            const waHref = phone
              ? `/api/crm/wa-open?${new URLSearchParams({ customerId: customer.id, to: phone, orderId: order.id, template: t.id, text: waText }).toString()}`
              : '';
            return (
              <form key={t.id} action={sendCommunicationAction} className="c360-card" style={{ display: 'grid', gap: 10, background: '#fbfaf7' }}>
                <Hidden customerId={customer.id} locale={locale} />
                <input type="hidden" name="orderId" value={order.id} />
                <input type="hidden" name="template" value={t.id} />
                <h3 style={{ margin: 0 }}>{t.label}</h3>
                <label>
                  Oggetto email
                  <input type="text" name="subject" defaultValue={rendered.subject} />
                </label>
                <label>
                  Testo (modificabile; {'{documenti}'} diventa il link ai file scelti)
                  <textarea name="body" rows={9} defaultValue={rendered.body} />
                </label>
                {docs.length > 0 && (
                  <fieldset style={{ border: '1px solid #d6d2c8', padding: 10 }}>
                    <legend>Allega</legend>
                    {docs.map((d) => (
                      <label key={d.id} style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 400 }}>
                        <input type="checkbox" name="docIds" value={d.id} defaultChecked={t.id === 'biglietti' || t.id === 'tavolo'} />
                        {d.filename}
                      </label>
                    ))}
                  </fieldset>
                )}
                {t.id === 'biglietti' && (
                  <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 400 }}>
                    <input type="checkbox" name="markSent" defaultChecked />
                    Dopo l&apos;invio segna l&apos;ordine come inviato al cliente e il lead come confermato
                  </label>
                )}
                <div className="c360-row">
                  <button type="submit" name="channel" value="email" className="c360-btn c360-btn--accent" disabled={customer.emails.length === 0}>
                    Invia email
                  </button>
                  <button type="submit" name="channel" value="whatsapp" className="c360-btn c360-btn--wa" disabled={!phone}>
                    Invia WhatsApp dal Concierge
                  </button>
                  {waHref && (
                    <a className="c360-btn c360-btn--ghost" href={waHref} target="_blank" rel="noreferrer">
                      Apri WhatsApp con il testo pronto
                    </a>
                  )}
                </div>
              </form>
            );
          })}
        </div>
      </details>
    </article>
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
  const { customer } = await loadCustomer360(id);
  if (!customer) notFound();

  const profile: CrmCustomerProfile | null = await readMergedCustomerProfile(
    customer.profile?.id || customer.id,
    [customer.id, ...(customer.profileIds || []), ...customer.aliasIds],
  );
  const crmPath = locale === 'en' ? '/crm' : `/${locale}/crm`;
  const langParam = typeof query.lingua === 'string' ? query.lingua : '';
  const lang: CrmTemplateLang = isTemplateLang(langParam) ? langParam : templateLangForLocale(customer.orders[0]?.locale || profile?.language);
  const notice = typeof query.esito === 'string' ? query.esito : typeof query.upload === 'string' ? (query.upload.startsWith('ok:') ? `Documenti caricati: ${query.upload.slice(3)}` : `Caricamento non riuscito: ${query.upload.slice(4)}`) : '';
  const stage = LEAD_STAGES.find((s) => s.id === customer.leadStage);
  const timeline = buildCustomerTimeline(customer, profile);
  const primaryPhone = customer.phones[0] || '';
  const primaryEmail = customer.emails[0] || '';
  const back = safeCrmBackHref(query.back, crmPath);

  return (
    <main className="crm-shell c360 c360-page">
      <div className="c360-wrap">
        <CrmUrlCleaner keys={['esito', 'upload']} />
        <nav className="c360-row" aria-label="Navigazione CRM">
          <CrmBackLink className="c360-btn c360-btn--ghost" crmPath={crmPath} back={back} />
          <a className="c360-btn c360-btn--ghost" href={`${crmPath}?coda=pipeline`}>
            Percorso lead
          </a>
        </nav>

        {notice && (
          <p className="c360-notice" role="status">
            {notice}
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
              <a
                className="c360-btn c360-btn--wa"
                href={`/api/crm/wa-open?${new URLSearchParams({ customerId: customer.id, to: primaryPhone, template: 'libero', text: `Ciao ${customer.fullName.split(' ')[0]}, ` }).toString()}`}
                target="_blank"
                rel="noreferrer"
              >
                Scrivi su WhatsApp
              </a>
            )}
            {primaryEmail && (
              <a className="c360-btn c360-btn--ghost" href={`mailto:${primaryEmail}`}>
                Scrivi una email
              </a>
            )}
          </div>
        </header>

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
            <dd style={{ fontSize: 18 }}>{profile?.followUpAt ? eventDay(profile.followUpAt) : 'non fissato'}</dd>
          </div>
        </dl>

        <CustomerExtraSections customer={customer} profile={profile} locale={locale} back={back} />

        <section className="c360-card c360-card--pinned">
          <h2 className="c360-display">Note personali fisse</h2>
          <form action={savePinnedNotesAction} style={{ display: 'grid', gap: 10 }}>
            <Hidden customerId={customer.id} locale={locale} />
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
            <h2 className="c360-display">Lavorazione del lead</h2>
            <form action={savePipelineAction} className="c360-form-grid">
              <Hidden customerId={customer.id} locale={locale} />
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
              <label>
                Ricontattare il
                <input type="date" name="followUpAt" defaultValue={profile?.followUpAt || ''} />
              </label>
              <label className="c360-span">
                Motivo del ricontatto
                <input type="text" name="followUpReason" defaultValue={profile?.followUpReason || ''} />
              </label>
              <label className="c360-span">
                Tag (separati da virgola)
                <input type="text" name="tags" defaultValue={(profile?.tags || []).join(', ')} placeholder="VIP, Capodanno, gruppo" />
              </label>
              <div className="c360-span">
                <button type="submit" className="c360-btn">Salva lavorazione</button>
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
              </div>
            )}
          </section>

          <section className="c360-card">
            <h2 className="c360-display">Anagrafica</h2>
            <form action={saveCustomerProfileAction} className="c360-form-grid">
              <Hidden customerId={customer.id} locale={locale} />
              <label className="c360-span">
                Nome e cognome
                <input type="text" name="fullName" defaultValue={profile?.fullName || customer.fullName} />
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
            {customer.emails.length + customer.phones.length > 2 && (
              <p className="c360-muted">
                Altri recapiti collegati: {[...customer.emails.slice(1), ...customer.phones.slice(1).map((p) => `+${p}`)].join(', ')}
              </p>
            )}
          </section>
        </div>

        <section style={{ display: 'grid', gap: 16 }}>
          <div className="c360-row" style={{ justifyContent: 'space-between' }}>
            <h2 className="c360-display" style={{ margin: 0 }}>
              Acquisti e proposte ({customer.orders.length})
            </h2>
            <div className="c360-row" aria-label="Lingua dei messaggi">
              <span className="c360-muted">Lingua dei messaggi:</span>
              {TEMPLATE_LANGS.map((l) => (
                <a key={l.id} className="c360-tab" aria-current={l.id === lang ? 'page' : undefined} href={`?${new URLSearchParams(back ? { lingua: l.id, back } : { lingua: l.id }).toString()}`}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          {customer.orders.length === 0 && <p className="c360-card c360-muted">Nessun acquisto o link di pagamento per ora.</p>}
          {customer.orders.map((o) => (
            <OrderCard key={o.id} order={o} customer={customer} locale={locale} lang={lang} />
          ))}
          {customer.carts.map((c) => (
            <article key={c.cartSessionId} className="c360-card">
              <Badge tone="warn">Carrello non completato</Badge>
              <p style={{ marginBottom: 0 }}>
                Ha lasciato nel carrello del sito {c.itemSummary} per {eur(c.totalCents)} il {dateTime(c.updatedAt)}.
              </p>
            </article>
          ))}
        </section>

        <div className="c360-grid-2">
          <section className="c360-card">
            <h2 className="c360-display">Diario note</h2>
            <form action={addCustomerNoteAction} style={{ display: 'grid', gap: 10 }}>
              <Hidden customerId={customer.id} locale={locale} />
              <textarea name="note" aria-label="Nuova nota" placeholder="Cosa è successo, cosa ha chiesto, cosa abbiamo promesso" />
              <div>
                <button type="submit" className="c360-btn">Aggiungi nota</button>
              </div>
            </form>
            <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0', display: 'grid', gap: 10 }}>
              {(profile?.notes || []).map((n) => (
                <li key={n.id} style={{ borderBottom: '1px solid #e7e5e4', paddingBottom: 8 }}>
                  <p className="c360-muted" style={{ margin: 0 }}>{dateTime(n.at)}</p>
                  <p style={{ margin: '2px 0 6px', whiteSpace: 'pre-wrap' }}>{n.text}</p>
                  <form action={deleteCustomerNoteAction}>
                    <Hidden customerId={customer.id} locale={locale} />
                    <input type="hidden" name="noteId" value={n.id} />
                    <button type="submit" className="c360-btn c360-btn--ghost">Elimina nota</button>
                  </form>
                </li>
              ))}
            </ul>
          </section>

          <section className="c360-card">
            <h2 className="c360-display">Storico invii</h2>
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
        </div>

        <section className="c360-card">
          <h2 className="c360-display">Cronologia completa</h2>
          <ol className="c360-timeline">
            {timeline.map((e, idx) => (
              <li key={`${e.at}-${idx}`}>
                <span className="c360-muted">{dateTime(e.at)}</span>
                <span>{e.text}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}
