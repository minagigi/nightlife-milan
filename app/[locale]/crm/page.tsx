import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  Building2,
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
  abortedRecoveryRunNotice,
  classifyEcommerceRecovery,
  isHiddenUnrecoverableCart,
  isHiddenUnrecoverableOrder,
  readAbandonedRecoveryState,
  targetKeyForCart,
  targetKeyForOrder,
  type ClassifiedAbandonedEntry,
} from '@/lib/crmAbandonedRecovery';
import { getCrmAuthCopy } from '@/lib/crmAuthCopy';
import { loadContactBlocks } from '@/lib/crmConsent';
import { requireCrmServerSession } from '@/lib/crmAuthVault';
import {
  LEAD_STAGES,
  buildCustomer360List,
  listCustomerIndex,
  loadNoMergeTokens,
  type Customer360,
} from '@/lib/crmCustomer360';
import {
  effectiveFulfillmentStatus,
  effectiveOrderAgencyFeeCents,
  fulfillmentBadgeForOrder,
  isFeeLedgerEligibleOrder,
  isReservationOnlyOrder,
  matchesFeeEarningsSubFilter,
  orderEventDate,
  resolveOrderFeeEarnings,
  resolveOrderVenuePayout,
  summarizeFeeEarnings,
  summarizeVenuePayouts,
} from '@/lib/crmFulfillment';
import { customerIdForIdentity, customerIdForOrder, normalizeCustomerEmail } from '@/lib/crmIdentity';
import {
  CRM_SORT_OPTIONS,
  CRM_VIP_LABELS,
  paginateRows,
  parsePageParam,
  parseSortParam,
  parseVipFilter,
  vipFilterMatches,
  vipLevelFromTags,
  type CrmPageSlice,
  type CrmSortKey,
  type CrmVipLevel,
} from '@/lib/crmListParams';
import { buildSearchIndex, customerSearchIndex, matchesSearchIndex, parseSearchQuery } from '@/lib/crmSearch';
import { normalizeWhatsappDigits } from '@/lib/crmWhatsappOutbox';
import CrmUrlCleaner from '@/components/crm/CrmUrlCleaner';
import CrmDiaryHome from '@/components/crm/CrmDiaryHome';
import CrmNav from '@/components/crm/CrmNav';
import CrmUnreadNotice from '@/components/crm/CrmUnreadNotice';
import { isDiaryHome, parseDiaryParams } from '@/lib/crmDiary';
import { loadDiaryHome } from '@/lib/crmDiaryData';
import {
  buildTabHref,
  crmListBaseParams,
  crmNavKeyForHome,
  listHref as crmListHref,
  type CrmVistaTab,
} from '@/lib/crmNav';
import CrmSubmitButton from '@/components/crm/CrmSubmitButton';
import { formatOrderAmountForCustomer } from '@/lib/crmOperations';
import CrmFulfillmentBoard, { parseCoda } from '@/components/crm/CrmFulfillmentBoard';
import {
  CrmFeeEarningsHeaderPanel,
  CrmFeeEarningsLedgerTable,
} from '@/components/crm/CrmFeeEarningsPanel';
import CrmVenuePayoutPanel from '@/components/crm/CrmVenuePayoutPanel';
import CrmPrCommissionsPanel from '@/components/crm/CrmPrCommissionsPanel';
import { computeTotalProfit, summarizePrCommissions } from '@/lib/crmPrCommissions';
import { summarizeMoneyFlows } from '@/lib/crmMoneyFlows';
import { summarizeEarningsBreakdown } from '@/lib/crmEarningsBreakdown';
import { readPrCommissionState } from '@/lib/crmPrCommissionsStore';
import { canonicalVenuesForItems } from '@/lib/crmVenueCanonical';
import CrmVenuePayoutToggleButton from '@/components/crm/CrmVenuePayoutToggleButton';
import {
  CrmRecoveryFlow7dPanel,
  CrmRowRecoveryActions,
  CrmRowRecoveryStatusBox,
} from '@/components/crm/CrmRecoverySections';
import { crmFilterOptions, filterCrmContacts, type CrmPermissionStatus } from '@/lib/crmModel';
import { crmStorageConfigured, readCrmDatabase } from '@/lib/crmStore';
import { isBlockedEmailRecipient } from '@/lib/emailTransport';
import { localePrefix } from '@/lib/i18n/locales';
import { createCartResumeToken, createOrderResumeToken } from '@/lib/single-pass/auth';
import {
  formatEurFromCents,
  resolveOrderChannels,
} from '@/lib/single-pass/catalog';
import { formatMinorCurrency } from '@/lib/single-pass/currency';
import { listAllCartDrafts, listAllOrdersDetailed, readStripePayoutsSnapshot } from '@/lib/single-pass/store';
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
  toggleOrderVenuePayoutAction,
} from './customer/actions';

export const dynamic = 'force-dynamic';
export const maxDuration = 300;

export const metadata: Metadata = {
  title: 'CRM E-Commerce & Clienti | Nightlife Milan',
  robots: { index: false, follow: false, nocache: true },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

type VistaTab = Exclude<CrmVistaTab, 'unrecoverable'>;
type SubBucket =
  | 'all'
  | 'paid'
  | 'venue_to_pay'
  | 'venue_paid'
  | 'venue_exempt'
  | 'fee_reservations'
  | 'fee_orders'
  | 'payout_paid'
  | 'payout_pending'
  | 'refunded'
  | 'failed'
  | 'abandoned_all'
  | 'abandoned_checkout'
  | 'abandoned_cart';

type UnifiedEcommerceRow =
  | {
      kind: 'order';
      bucket: 'paid' | 'refunded' | 'failed' | 'abandoned_checkout';
      sortIso: string;
      channels: Array<'single-pass' | 'venue'>;
      order: SinglePassOrder;
      recoveryEntry?: ClassifiedAbandonedEntry;
    }
  | {
      kind: 'cart';
      bucket: 'abandoned_cart';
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

/** Parametri che descrivono un esito già mostrato: non vanno ripetuti nei link né nel ritorno alla lista. */
const TRANSIENT_PARAMS = ['esito', 'sync', 'flowrun', 'upload'];

/** Testo mostrato per ogni valore di ?esito= scritto dalle azioni della lista. */
const ESITO_MESSAGES: Record<string, { tone: 'ok' | 'warn'; text: string }> = {
  'ordine-eliminato': { tone: 'ok', text: 'Ordine eliminato.' },
  'bozza-eliminata': { tone: 'ok', text: 'Bozza di carrello eliminata.' },
  'elimina-serve-conferma': {
    tone: 'warn',
    text: 'Niente è stato eliminato: serve la conferma. Per un ordine pagato o rimborsato apri «Opzioni cancellazione» e scrivi ELIMINA; per una bozza apri «Elimina bozza» e premi «Conferma eliminazione».',
  },
  'elimina-non-trovato': {
    tone: 'warn',
    text: 'Niente è stato eliminato: la voce non è stata trovata o non è leggibile in questo momento. Se compare ancora in lista riprova tra poco.',
  },
  'recupero-in-pausa': { tone: 'ok', text: 'Recupero messo in pausa: nessun altro messaggio automatico finché non lo riprendi.' },
  'recupero-ripreso': { tone: 'ok', text: 'Recupero ripreso: i prossimi messaggi automatici partiranno ai tempi previsti.' },
  'non-recuperabile-segnato': { tone: 'ok', text: 'Segnato come non recuperabile: non riceverà altri messaggi automatici.' },
  'non-recuperabile-tolto': { tone: 'ok', text: 'Riportato tra i recuperabili.' },
  'recupero-non-salvato': {
    tone: 'warn',
    text: 'Modifica non salvata: il recupero automatico è in corso. Riprova tra un minuto.',
  },
  'gruppo-whatsapp-salvato': { tone: 'ok', text: 'Gruppo WhatsApp aggiornato.' },
  'gruppo-whatsapp-link-scartato': {
    tone: 'warn',
    text: 'Stato del gruppo WhatsApp salvato, ma il link non è stato accettato: deve iniziare con https://chat.whatsapp.com/ oppure https://wa.me/.',
  },
  'permesso-email-aggiornato': { tone: 'ok', text: 'Permesso email aggiornato.' },
  'commissione-incassata': { tone: 'ok', text: 'Commissione PR segnata come incassata.' },
  'commissione-da-incassare': { tone: 'ok', text: 'Commissione PR riportata tra quelle da incassare.' },
  'commissione-salvata': { tone: 'ok', text: 'Commissione PR aggiornata.' },
  'commissione-locale-salvata': { tone: 'ok', text: 'Referente del locale salvato: vale per tutti i suoi ordini.' },
  'vendita-esterna-salvata': {
    tone: 'ok',
    text: 'Vendita registrata: è nella scheda cliente, negli ordini e nelle commissioni. Nessun messaggio inviato al cliente.',
  },
  'vendita-esterna-gia-presente': { tone: 'ok', text: 'Questa vendita era già registrata: nessun doppione creato.' },
  'vendita-esterna-non-valida': {
    tone: 'warn',
    text: 'Vendita non salvata: servono nome, telefono o email, locale, date, persone e importo (es. 1.320).',
  },
  'commissione-non-valida': {
    tone: 'warn',
    text: 'Commissione non salvata: controlla importo (es. 1.000 o 150,50) e percentuale (da 0 a 100).',
  },
  'locale-pagato': {
    tone: 'ok',
    text: 'Ordine segnato come già pagato al locale: se il biglietto era da acquistare ora risulta acquistato e la conferma al cliente parte da sé (servono i documenti caricati).',
  },
  'locale-da-pagare': {
    tone: 'ok',
    text: 'Ordine riportato tra quelli ancora da pagare al locale.',
  },
  'locale-errore': {
    tone: 'warn',
    text: 'Impossibile aggiornare il pagamento al locale su un ordine non saldato o già rimborsato.',
  },
};

/** La riga appartiene alla scheda (vista + sotto-filtro)? */
function rowInVista(row: UnifiedEcommerceRow, vista: VistaTab, sub: SubBucket): boolean {
  if (vista === 'contacts') return false;
  if (vista === 'fees') {
    if (row.kind !== 'order' || !isFeeLedgerEligibleOrder(row.order)) return false;
    return matchesFeeEarningsSubFilter(resolveOrderFeeEarnings(row.order), sub);
  }
  if (vista === 'paid') {
    if (row.kind !== 'order' || row.bucket !== 'paid') return false;
    if (sub === 'venue_to_pay') return resolveOrderVenuePayout(row.order).status === 'to_pay';
    if (sub === 'venue_paid') return resolveOrderVenuePayout(row.order).status === 'paid';
    if (sub === 'venue_exempt') return resolveOrderVenuePayout(row.order).status === 'not_applicable';
    return true;
  }
  if (vista === 'failed') return row.bucket === 'failed';
  if (vista === 'abandoned') {
    if (sub === 'abandoned_checkout') return row.bucket === 'abandoned_checkout';
    if (sub === 'abandoned_cart') return row.bucket === 'abandoned_cart';
    return row.bucket === 'abandoned_checkout' || row.bucket === 'abandoned_cart';
  }
  if (sub === 'paid') return row.bucket === 'paid';
  if (sub === 'venue_to_pay') {
    return row.kind === 'order' && row.bucket === 'paid' && resolveOrderVenuePayout(row.order).status === 'to_pay';
  }
  if (sub === 'venue_paid') {
    return row.kind === 'order' && row.bucket === 'paid' && resolveOrderVenuePayout(row.order).status === 'paid';
  }
  if (sub === 'venue_exempt') {
    return (
      row.kind === 'order' && row.bucket === 'paid' && resolveOrderVenuePayout(row.order).status === 'not_applicable'
    );
  }
  if (sub === 'refunded') return row.bucket === 'refunded';
  if (sub === 'failed') return row.bucket === 'failed';
  if (sub === 'abandoned_all') return row.bucket === 'abandoned_checkout' || row.bucket === 'abandoned_cart';
  if (sub === 'abandoned_checkout') return row.bucket === 'abandoned_checkout';
  if (sub === 'abandoned_cart') return row.bucket === 'abandoned_cart';
  return true;
}

function rowSearchFields(
  row: UnifiedEcommerceRow,
  linked?: Customer360,
): { fields: Array<string | null | undefined>; phones: string[] } {
  const linkedTags = linked?.profile?.tags || [];
  if (row.kind === 'order') {
    const o = row.order;
    return {
      fields: [
        o.id,
        o.customer.fullName,
        linked?.fullName,
        o.customer.email,
        ...(linked?.emails || []),
        ...linkedTags,
        o.fulfillment?.rejectionEmailTo,
        ...o.items.map((i) => `${i.venueName} ${i.title} ${i.skuId} ${i.eventDateLabel || ''}`),
        o.operational?.venueName,
        o.operational?.eventName,
        o.operational?.listOrTableName,
        o.stripe?.payout?.payoutId,
        o.stripe?.payout?.destinationLabel,
        o.stripe?.settlement?.balanceTransactionId,
        o.stripe?.settlement?.currency,
        o.lastPaymentError?.code,
        o.lastPaymentError?.declineCode,
        o.lastPaymentError?.message,
      ],
      phones: [o.customer.whatsapp, ...(linked?.phones || [])],
    };
  }
  const c = row.cart;
  return {
    fields: [
      c.cartSessionId,
      `CART-${c.cartSessionId.slice(0, 8)}`,
      c.customer?.fullName,
      linked?.fullName,
      c.customer?.email,
      ...(linked?.emails || []),
      ...linkedTags,
      ...c.items.map((i) => `${i.venueName} ${i.title} ${i.skuId} ${i.eventDateLabel || ''}`),
      c.lastValidationError,
    ],
    phones: [c.customer?.whatsapp || '', ...(linked?.phones || [])],
  };
}

function rowEventDate(row: UnifiedEcommerceRow): string | null {
  if (row.kind === 'order') return orderEventDate(row.order);
  return row.cart.items.find((i) => i.eventDate)?.eventDate || null;
}

function rowName(row: UnifiedEcommerceRow, resolveLinked?: (row: UnifiedEcommerceRow) => Customer360 | undefined): string {
  const linkedName = (resolveLinked?.(row)?.fullName || '').trim();
  if (linkedName && linkedName !== 'Cliente senza nome') return linkedName;
  return (row.kind === 'order' ? row.order.customer.fullName : row.cart.customer?.fullName || '').trim();
}

function rowAmountCents(row: UnifiedEcommerceRow): number {
  return row.kind === 'order' ? row.order.totalCents : row.cart.totalCents;
}

/** Ordinamento delle righe; per «evento» prima i prossimi (dal più vicino), poi i passati, poi senza data. */
function sortEcommerceRows(
  rows: UnifiedEcommerceRow[],
  ord: CrmSortKey,
  todayIso: string,
  resolveLinked?: (row: UnifiedEcommerceRow) => Customer360 | undefined,
): UnifiedEcommerceRow[] {
  const out = [...rows];
  if (ord === 'importo') {
    out.sort((a, b) => rowAmountCents(b) - rowAmountCents(a) || b.sortIso.localeCompare(a.sortIso));
  } else if (ord === 'nome') {
    out.sort((a, b) => {
      const na = rowName(a, resolveLinked);
      const nb = rowName(b, resolveLinked);
      if (!na !== !nb) return na ? -1 : 1;
      return na.localeCompare(nb, 'it', { sensitivity: 'base' }) || b.sortIso.localeCompare(a.sortIso);
    });
  } else if (ord === 'evento') {
    const group = (d: string | null) => (!d ? 2 : d >= todayIso ? 0 : 1);
    out.sort((a, b) => {
      const da = rowEventDate(a);
      const db = rowEventDate(b);
      const ga = group(da);
      const gb = group(db);
      if (ga !== gb) return ga - gb;
      if (ga === 0) return da!.localeCompare(db!) || b.sortIso.localeCompare(a.sortIso);
      if (ga === 1) return db!.localeCompare(da!) || b.sortIso.localeCompare(a.sortIso);
      return b.sortIso.localeCompare(a.sortIso);
    });
  }
  return out;
}

function CrmPager({
  slice,
  hrefForPage,
  label,
}: {
  slice: CrmPageSlice<unknown>;
  hrefForPage: (page: number) => string;
  label: string;
}) {
  if (slice.total === 0) return null;
  const btn =
    'inline-flex min-h-[44px] items-center border border-white/20 px-4 text-xs font-semibold uppercase tracking-wider text-white/80 hover:border-white/50 hover:text-white';
  return (
    <nav
      aria-label={`Pagine ${label}`}
      className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/60"
    >
      <span>
        {label}: {slice.from}-{slice.to} di {slice.total}
        {slice.pageCount > 1 ? ` · pagina ${slice.page} di ${slice.pageCount}` : ''}
      </span>
      {slice.pageCount > 1 && (
        <span className="flex flex-wrap gap-2">
          {slice.page > 1 ? (
            <a className={btn} href={hrefForPage(slice.page - 1)} rel="prev">
              ← Precedenti
            </a>
          ) : null}
          {slice.page < slice.pageCount ? (
            <a className={btn} href={hrefForPage(slice.page + 1)} rel="next">
              Successivi →
            </a>
          ) : null}
        </span>
      )}
    </nav>
  );
}

const VIP_BADGE_CLASS: Record<Exclude<CrmVipLevel, 'none'>, string> = {
  vip: 'border border-[#E8C068] bg-[#E8C068]/15 text-[#E8C068]',
  vvip: 'bg-[#E8C068] text-[#050505]',
};

export default async function CrmPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: SearchParams;
}) {
  const [{ locale }, queryParams] = await Promise.all([params, searchParams]);
  await requireCrmServerSession(locale);

  // Indirizzo senza parametri della lista: il diario, con le sue sole letture.
  if (isDiaryHome(queryParams)) {
    const diaryPath = locale === 'en' ? '/crm' : `/${locale}/crm`;
    const { tipo, giorni } = parseDiaryParams(queryParams);
    const now = new Date();
    const [data, prState, payoutsSnapshot] = await Promise.all([
      loadDiaryHome({ giorni, tipo, now }),
      readPrCommissionState(),
      readStripePayoutsSnapshot().catch(() => null),
    ]);
    return (
      <CrmDiaryHome
        crmPath={diaryPath}
        locale={locale}
        tipo={tipo}
        giorni={giorni}
        data={data}
        now={now}
        prState={prState}
        payoutsSnapshot={payoutsSnapshot}
      />
    );
  }

  const [
    database,
    { orders: allOrders, unread: unreadOrders },
    allCartDrafts,
    gatewayStatus,
    customerIndex,
    recoveryState,
    noMergeTokens,
    contactBlocks,
    payoutsSnapshot,
    prCommissionState,
  ] = await Promise.all([
    readCrmDatabase({ allowCachedFallbackOn5xx: true }),
    listAllOrdersDetailed(1000),
    listAllCartDrafts(500),
    getStripeCredentialStatus(),
    listCustomerIndex(),
    readAbandonedRecoveryState(),
    loadNoMergeTokens(),
    // Registro dei blocchi per la causa «Da non contattare»: se non è leggibile la lista si apre lo stesso.
    loadContactBlocks().catch(() => null),
    readStripePayoutsSnapshot().catch(() => null),
    readPrCommissionState(),
  ]);

  const authCopy = getCrmAuthCopy(locale);
  const crmPath = locale === 'en' ? '/crm' : `/${locale}/crm`;
  const siteOrigin = (process.env.APP_URL || 'https://nightlifemilan.com').replace(/\/+$/, '');
  const customers360 = buildCustomer360List(allOrders, allCartDrafts, customerIndex, new Date(), noMergeTokens);
  const customerIdByOrder = new Map<string, string>();
  for (const c of customers360) for (const o of c.orders) customerIdByOrder.set(o.id, c.id);
  // Identità per email E telefono: un contatto Eventbrite o un carrello apre la stessa scheda 360
  // del gruppo che ha già quell'email o quel WhatsApp (lead senza ordini compresi).
  const customerById = new Map<string, Customer360>();
  const customerIdByEmail = new Map<string, string>();
  const customerIdByPhone = new Map<string, string>();
  const customerIdByCart = new Map<string, string>();
  for (const c of customers360) {
    customerById.set(c.id, c);
    for (const em of c.emails) if (!customerIdByEmail.has(em)) customerIdByEmail.set(em, c.id);
    for (const ph of c.phones) if (!customerIdByPhone.has(ph)) customerIdByPhone.set(ph, c.id);
    for (const cart of c.carts) customerIdByCart.set(cart.cartSessionId, c.id);
  }
  const customerIdForContact = (email: string | null, phone: string | null, fallbackId: string): string => {
    const em = normalizeCustomerEmail(email);
    const ph = normalizeWhatsappDigits(phone);
    return (
      (em && customerIdByEmail.get(em)) ||
      (ph && customerIdByPhone.get(ph)) ||
      customerIdForIdentity(email, phone, fallbackId)
    );
  };
  const vipLevelForCustomerId = (id: string): CrmVipLevel =>
    vipLevelFromTags(customerById.get(id)?.profile?.tags);
  const coda = parseCoda(param(queryParams, 'coda'));
  const esito = param(queryParams, 'esito');
  const esitoMessage = ESITO_MESSAGES[esito] || null;

  if (coda !== 'tutti') {
    return (
      <main className="crm-shell c360 c360-page">
        <CrmUrlCleaner keys={TRANSIENT_PARAMS} rememberList />
        <div className="c360-wrap">
          <CrmNav crmPath={crmPath} active={crmNavKeyForHome(queryParams)} />
          <CrmUnreadNotice count={unreadOrders.length} />
          <header className="c360-row" style={{ justifyContent: 'space-between' }}>
            <h1 className="c360-display">CRM Nightlife Milan</h1>
            <a className="c360-btn c360-btn--ghost" href={`${crmPath}?vista=ecommerce`}>
              Tutte le vendite e i contatti
            </a>
          </header>
          <form method="get" action={crmPath} role="search" className="c360-row" style={{ alignItems: 'flex-end' }}>
            <label style={{ flex: '1 1 260px' }}>
              Cerca cliente, telefono, email o ordine
              <input type="search" name="q" required placeholder="Es. Rossi, 333 123 4567, NLM-SP" />
            </label>
            <button type="submit" className="c360-btn">
              Cerca
            </button>
          </form>
          <CrmFulfillmentBoard orders={allOrders} customers={customers360} locale={locale} crmPath={crmPath} coda={coda} notice={esitoMessage?.text || esito} fase={param(queryParams, 'fase')} />
        </div>
      </main>
    );
  }

  const rawVista = param(queryParams, 'vista', 'ecommerce');
  const vista: VistaTab =
    rawVista === 'paid' ||
    rawVista === 'fees' ||
    rawVista === 'failed' ||
    rawVista === 'abandoned' ||
    rawVista === 'contacts'
      ? rawVista
      : 'ecommerce';

  const rawSub = param(queryParams, 'sub', 'all');
  const sub: SubBucket =
    rawSub === 'paid' ||
    rawSub === 'venue_to_pay' ||
    rawSub === 'venue_paid' ||
    rawSub === 'venue_exempt' ||
    rawSub === 'fee_reservations' ||
    rawSub === 'fee_orders' ||
    rawSub === 'payout_paid' ||
    rawSub === 'payout_pending' ||
    rawSub === 'refunded' ||
    rawSub === 'failed' ||
    rawSub === 'abandoned_all' ||
    rawSub === 'abandoned_checkout' ||
    rawSub === 'abandoned_cart'
      ? rawSub
      : 'all';

  const channelFilter = param(queryParams, 'channel', 'all');
  const ecomVenueFilter = param(queryParams, 'venue', 'all');
  const query = param(queryParams, 'q').trim();
  const searchQuery = parseSearchQuery(query);
  const hasQuery = Boolean(searchQuery.raw);
  const ord = parseSortParam(param(queryParams, 'ord'));
  const pageParam = parsePageParam(param(queryParams, 'p'));
  const vipFilter = parseVipFilter(param(queryParams, 'vip'));
  const todayIso = new Date().toISOString().slice(0, 10);

  //Link che conservano ricerca, scheda e filtri correnti (senza gli esiti già mostrati e senza viste rimosse).
  // `vista` c'è sempre: l'indirizzo senza parametri è il diario.
  const normalizedQueryParams = { ...queryParams, vista, ...(sub !== 'all' ? { sub } : { sub: undefined }) };
  const baseListParams = crmListBaseParams(normalizedQueryParams, TRANSIENT_PARAMS);
  const listHref = (overrides: Record<string, string | null>): string => crmListHref(crmPath, baseListParams, overrides);
  const currentListHref = listHref({ p: pageParam > 1 ? String(pageParam) : null });
  const customerHref = (id: string, hash?: string): string =>
    `${crmPath}/customer/${id}?back=${encodeURIComponent(currentListHref)}${hash ? `#${hash}` : ''}`;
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
    contactBlocks,
    noMergeTokens,
  });
  const visibleOrders = allOrders.filter((o) => !isHiddenUnrecoverableOrder(o, recovery));
  const visibleAbandonedCarts = abandonedCarts.filter((c) => !isHiddenUnrecoverableCart(c, recovery));
  const venueSummary = summarizeVenuePayouts(paidOrders);
  const feeSummary = summarizeFeeEarnings(visibleOrders, payoutsSnapshot);
  // Commissioni PR (riservate, solo CRM) e profitto totale = fee concierge + commissioni − fee Stripe.
  const prSummary = summarizePrCommissions(visibleOrders, prCommissionState);
  const totalProfit = computeTotalProfit(feeSummary, prSummary);

  const paidGrossCents = paidOrders.reduce((s, o) => s + o.totalCents, 0);
  const paidBaseCents = venueSummary.totalVenueCents;
  const paidFeeCents = paidOrders.reduce((s, o) => s + effectiveOrderAgencyFeeCents(o), 0);
  const paidGuests = paidOrders.reduce((s, o) => s + computeOrderGuests(o), 0);

  const failedAmountCents = failedOrders.reduce((s, o) => s + o.totalCents, 0);
  const failedAttemptsTotal = failedOrders.reduce(
    (s, o) => s + Math.max(1, o.paymentAttempts || 1),
    0,
  );

  const recoverableCount = recovery.metrics.recoverableCount;
  const recoverableCents = recovery.metrics.recoverableCents;

  const avgPaidOrderCents =
    paidOrders.length > 0 ? Math.round(paidGrossCents / paidOrders.length) : 0;
  const conversionPct =
    visibleOrders.length > 0 ? Math.round((paidOrders.length / visibleOrders.length) * 100) : 0;

  let singlePassRecordsCount = 0;
  let venueDirectRecordsCount = 0;
  for (const o of visibleOrders) {
    const ch = resolveOrderChannels(o.items);
    if (ch.includes('single-pass')) singlePassRecordsCount += 1;
    if (ch.includes('venue')) venueDirectRecordsCount += 1;
  }
  for (const c of visibleAbandonedCarts) {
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
  const contactCustomerId = new Map<string, string>();
  const customerIdOfContact = (contact: { id: string; email: string | null; phone: string | null }): string => {
    let id = contactCustomerId.get(contact.id);
    if (!id) {
      id = customerIdForContact(contact.email, contact.phone, contact.id);
      contactCustomerId.set(contact.id, id);
    }
    return id;
  };
  const contactsFiltered = filterCrmContacts(database, {
    query: vista === 'contacts' ? query : '',
    emailMarketing,
    venue: contactVenue,
    locale: eventLocale,
    segment,
  }).filter((contact) => vipFilterMatches(vipFilter, vipLevelForCustomerId(customerIdOfContact(contact))));
  const contacts =
    ord === 'nome'
      ? contactsFiltered.toSorted((a, b) => a.name.localeCompare(b.name, 'it', { sensitivity: 'base' }))
      : ord === 'importo'
        ? contactsFiltered.toSorted((a, b) => b.stats.tickets - a.stats.tickets || a.name.localeCompare(b.name))
        : contactsFiltered;
  const contactsPage = paginateRows(contacts, pageParam);
  const contactsMatchingQueryCount = hasQuery
    ? vista === 'contacts'
      ? contacts.length
      : filterCrmContacts(database, { query }).length
    : 0;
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

  // Build unified e-commerce rows (excluding non-recoverable records, kept only as stored data)
  const unifiedRows: UnifiedEcommerceRow[] = [
    ...visibleOrders.map((order): UnifiedEcommerceRow => {
      const recoveryEntry = recovery.byTargetKey.get(targetKeyForOrder(order.id));
      const bucket =
        order.status === 'paid'
          ? 'paid'
          : order.status === 'cancelled' && Boolean(order.paidAt)
            ? 'refunded'
            : order.status === 'payment_failed'
              ? 'failed'
              : 'abandoned_checkout';
      return {
        kind: 'order',
        bucket,
        sortIso: order.stripe?.refundedAt || order.paidAt || order.failedAt || order.updatedAt || order.createdAt,
        channels: resolveOrderChannels(order.items),
        order,
        recoveryEntry,
      };
    }),
    ...visibleAbandonedCarts.map((cart): UnifiedEcommerceRow => {
      const recoveryEntry = recovery.byTargetKey.get(targetKeyForCart(cart.cartSessionId));
      return {
        kind: 'cart',
        bucket: 'abandoned_cart',
        sortIso: cart.updatedAt || cart.createdAt,
        channels: cart.channels?.length ? cart.channels : resolveOrderChannels(cart.items),
        cart,
        recoveryEntry,
      };
    }),
  ].sort((a, b) => b.sortIso.localeCompare(a.sortIso));

  const rowPassesChannelVenue = (row: UnifiedEcommerceRow): boolean => {
    if (channelFilter !== 'all' && !row.channels.includes(channelFilter as 'single-pass' | 'venue')) {
      return false;
    }
    if (ecomVenueFilter !== 'all') {
      const venues =
        row.kind === 'order'
          ? canonicalVenuesForItems(row.order.items, row.order.operational)
          : canonicalVenuesForItems(row.cart.items);
      if (!venues.some((v) => v.key === ecomVenueFilter)) return false;
    }
    return true;
  };
  const linkedCustomerForRow = (row: UnifiedEcommerceRow): Customer360 | undefined =>
    row.kind === 'order'
      ? customerById.get(customerIdByOrder.get(row.order.id) || '')
      : customerById.get(customerIdByCart.get(row.cart.cartSessionId) || '');
  // Righe che soddisfano ricerca + canale + locale: base per la scheda attiva e per i conteggi delle altre.
  const rowsMatchingSearch = unifiedRows.filter((row) => {
    if (!rowPassesChannelVenue(row)) return false;
    if (!hasQuery) return true;
    const { fields, phones } = rowSearchFields(row, linkedCustomerForRow(row));
    return matchesSearchIndex(buildSearchIndex(fields, phones), searchQuery);
  });
  const filteredEcommerceRows =
    vista === 'contacts' ? [] : rowsMatchingSearch.filter((row) => rowInVista(row, vista, sub));
  const sortedEcommerceRows = sortEcommerceRows(filteredEcommerceRows, ord, todayIso, linkedCustomerForRow);
  const ecomPage = paginateRows(sortedEcommerceRows, pageParam);
  const searchCountByTab = (tab: VistaTab): number =>
    tab === 'contacts'
      ? contactsMatchingQueryCount
      : rowsMatchingSearch.filter((row) => rowInVista(row, tab, 'all')).length;

  // Ricerca globale: clienti e lead (anche WhatsApp senza ordini) dai profili 360.
  const clientsFound = hasQuery
    ? customers360
        .filter((c) => {
          if (!vipFilterMatches(vipFilter, vipLevelFromTags(c.profile?.tags))) return false;
          return matchesSearchIndex(customerSearchIndex(c), searchQuery);
        })
        .sort((a, b) => (b.lastContactAt || '').localeCompare(a.lastContactAt || ''))
    : [];
  // «Clienti trovati»: i primi 12, oppure tutti con ?tutti=1; poi i primi contatti Eventbrite non già in elenco.
  const showAllClients = param(queryParams, 'tutti') === '1';
  const clientsShown = showAllClients ? clientsFound : clientsFound.slice(0, 12);
  const clientIdsFound = new Set(clientsFound.map((c) => c.id));
  const eventbriteFound = hasQuery
    ? filterCrmContacts(database, { query })
        .filter((contact) => !clientIdsFound.has(customerIdOfContact(contact)))
        .slice(0, 6)
    : [];
  const ordersCapped = allOrders.length >= 1000;
  const cartsCapped = allCartDrafts.length >= 500;

  // Un'opzione per locale, col nome unico (crmVenueCanonical): niente più voci doppie o scritte a mano.
  const ecomVenueOptions = Array.from(
    new Map<string, string>([
      ...visibleOrders.flatMap((o) =>
        canonicalVenuesForItems(o.items, o.operational).map((v): [string, string] => [v.key, v.name]),
      ),
      ...visibleAbandonedCarts.flatMap((c) =>
        canonicalVenuesForItems(c.items).map((v): [string, string] => [v.key, v.name]),
      ),
    ]).entries(),
  ).sort((a, b) => a[1].localeCompare(b[1], 'it', { sensitivity: 'base' }));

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
          : `Sincronizzazione pagamenti completata: ${scanned} transazioni verificate, ${paid} nuovi pagati, ${failed} nuovi falliti, ${cancelled} annullati.`,
    };
  } else if (syncBannerRaw.startsWith('err:')) {
    const parts = syncBannerRaw.split(':');
    const kind = parts.length >= 3 ? parts[1] : 'gateway';
    const detail = (parts.length >= 3 ? parts.slice(2).join(':') : syncBannerRaw.slice(4)).trim();
    syncNotice = {
      tone: 'err',
      text:
        kind === 'auth'
          ? `Accesso al servizio pagamenti non riuscito (${detail}). Verifica la chiave in Analisi & Pagamenti.`
          : kind === 'storage'
            ? `Errore temporaneo dell'archivio cloud durante la sincronizzazione (${detail}). Riprova tra pochi secondi.`
            : `Errore temporaneo di connessione al servizio pagamenti (${detail}). Riprova tra pochi secondi.`,
    };
  }

  let flowNotice: { tone: 'ok' | 'warn'; text: string } | null = null;
  if (flowRunBannerRaw === 'locked') {
    flowNotice = {
      tone: 'warn',
      text: 'Un giro del recupero 7 giorni è già in esecuzione; attendi qualche secondo e aggiorna la pagina.',
    };
  } else if (abortedRecoveryRunNotice(flowRunBannerRaw)) {
    flowNotice = { tone: 'warn', text: abortedRecoveryRunNotice(flowRunBannerRaw) };
  } else if (flowRunBannerRaw.startsWith('ok:')) {
    const [, evalN = '0', dueN = '0', emN = '0', waN = '0', recN = '0', skipN = '0'] =
      flowRunBannerRaw.split(':');
    flowNotice = {
      tone: 'ok',
      text: `Giro di recupero 7gg completato: ${evalN} recuperabili valutati (${dueN} dovuti ora) · ${emN} email inviate · ${waN} messaggi WhatsApp accodati · ${recN} nuovi ordini recuperati${Number(skipN) > 0 ? ` (${skipN} rinviati alla fascia diurna 10:00-19:30 o per limite anti-raffica)` : ''}.`,
    };
  }

  const fulfillmentBoard = (
    <CrmFulfillmentBoard orders={allOrders} customers={customers360} locale={locale} crmPath={crmPath} coda={coda} notice={esitoMessage ? '' : esito} />
  );

  const kpiCards = (
        <section className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          <Link
            href={buildTabHref(crmPath, { vista: 'paid', q: query })}
            prefetch={false}
            className="block border border-emerald-400/30 bg-emerald-950/20 p-3 sm:p-4 transition hover:border-emerald-300"
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              Ordini Pagati
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-white sm:text-2xl">{paidOrders.length}</p>
            <p className="mt-1 font-mono text-xs text-emerald-200">
              {formatEurFromCents(paidGrossCents, 'it')} · {paidGuests} ospiti
            </p>
            <p className="mt-0.5 text-[11px] text-white/45">
              Base {formatEurFromCents(paidBaseCents, 'it')} + Commissioni{' '}
              {formatEurFromCents(paidFeeCents, 'it')}
            </p>
          </Link>

          <Link
            href={buildTabHref(crmPath, { vista: 'paid', sub: 'venue_to_pay', q: query })}
            prefetch={false}
            className="block border border-amber-300/45 bg-amber-950/25 p-3 sm:p-4 transition hover:border-amber-200"
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              Da Pagare ai Locali
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-white sm:text-2xl">
              {formatEurFromCents(venueSummary.toPayCents, 'it')}
            </p>
            <p className="mt-1 font-mono text-xs text-amber-200">
              {venueSummary.toPayCount} {venueSummary.toPayCount === 1 ? 'ordine' : 'ordini'} ·{' '}
              {venueSummary.venuesToPayCount} {venueSummary.venuesToPayCount === 1 ? 'locale' : 'locali'}
            </p>
            <p className="mt-0.5 text-[11px] text-white/55">Ancora da saldare ai locali</p>
          </Link>

          <Link
            href={buildTabHref(crmPath, { vista: 'paid', sub: 'venue_paid', q: query })}
            prefetch={false}
            className="block border border-emerald-400/45 bg-emerald-950/25 p-3 sm:p-4 transition hover:border-emerald-300"
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              Già Pagati ai Locali
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-white sm:text-2xl">
              {formatEurFromCents(venueSummary.paidCents, 'it')}
            </p>
            <p className="mt-1 font-mono text-xs text-emerald-200">
              {venueSummary.paidCount} {venueSummary.paidCount === 1 ? 'ordine saldato' : 'ordini saldati'}
            </p>
            <p className="mt-0.5 text-[11px] text-white/55">
              Totale locali {formatEurFromCents(venueSummary.totalVenueCents, 'it')}
            </p>
          </Link>

          <Link
            href={buildTabHref(crmPath, { vista: 'fees', q: query })}
            prefetch={false}
            className="block border border-[#E8C068]/45 bg-[#E8C068]/10 p-3 sm:p-4 transition hover:border-[#E8C068]"
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#E8C068]">
              Guadagno Mie Fee (Netto)
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-emerald-300 sm:text-2xl">
              {formatEurFromCents(feeSummary.totalNetAgencyFeeEurCents, 'it')}
            </p>
            <p className="mt-1 font-mono text-xs text-white/90">
              Lordo {formatEurFromCents(feeSummary.totalGrossAgencyFeeEurCents, 'it')} · Stripe -
              {formatEurFromCents(feeSummary.totalStripeFeeEurCents, 'it')}
            </p>
            <p className="mt-1 font-mono text-xs font-semibold text-emerald-200">
              Profitto totale {formatEurFromCents(totalProfit.totalProfitCents, 'it')} (con commissioni PR{' '}
              {formatEurFromCents(totalProfit.prCommissionCents, 'it')})
            </p>
            <p className="mt-0.5 text-[11px] text-[#E8C068]">
              {feeSummary.reservationsOnlyCount}{' '}
              {feeSummary.reservationsOnlyCount === 1 ? 'prenotazione' : 'prenotazioni'} +{' '}
              {feeSummary.fullOrdersCount} {feeSummary.fullOrdersCount === 1 ? 'ordine' : 'ordini'} · Vedi elenco →
            </p>
          </Link>

          <Link
            href={buildTabHref(crmPath, { vista: 'failed', q: query })}
            prefetch={false}
            className="block border border-rose-400/35 bg-rose-950/20 p-3 sm:p-4 transition hover:border-rose-300"
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-rose-300">
              Pagamenti Falliti
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-white sm:text-2xl">{failedOrders.length}</p>
            <p className="mt-1 font-mono text-xs text-rose-200">
              {formatEurFromCents(failedAmountCents, 'it')} rifiutati
            </p>
            <p className="mt-0.5 text-[11px] text-white/45">
              {failedAttemptsTotal} tentativi registrati
            </p>
          </Link>

          <Link
            href={buildTabHref(crmPath, { vista: 'abandoned', q: query })}
            prefetch={false}
            className="block border border-amber-300/35 bg-amber-950/20 p-3 sm:p-4 transition hover:border-amber-200"
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              Abbandonati Recuperabili
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-white sm:text-2xl">{recoverableCount}</p>
            <p className="mt-1 font-mono text-xs text-amber-200">
              {formatEurFromCents(recoverableCents, 'it')} entro 7gg
            </p>
            <p className="mt-0.5 text-[11px] text-white/55">
              {recovery.metrics.activeFlowsCount} nel Recupero Email+WA ·{' '}
              {recovery.metrics.recoveredViaFlowCount} recuperati
            </p>
          </Link>

          <div className="border border-white/12 bg-white/[0.025] p-3 sm:p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/55">
              Scontrino &amp; Resa
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-white sm:text-2xl">
              {formatEurFromCents(avgPaidOrderCents, 'it')}
            </p>
            <p className="mt-1 font-mono text-xs text-white/75">
              Conversione ordini: {conversionPct}%
            </p>
            <p className="mt-0.5 text-[11px] text-white/45">
              Su {visibleOrders.length} ordini attivi
            </p>
          </div>

          <div className="border border-white/12 bg-white/[0.025] p-3 sm:p-4">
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
            href={buildTabHref(crmPath, { vista: 'contacts', q: query })}
            prefetch={false}
            className="block border border-white/15 bg-white/[0.025] p-3 sm:p-4 transition hover:border-white/40"
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/55">
              Anagrafica Contatti
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-white sm:text-2xl">{allContacts.length}</p>
            <p className="mt-1 text-xs text-emerald-300">{marketingReady} marketing attivo</p>
            <p className="mt-0.5 text-[11px] text-white/45">
              {repeatGuests} abituali · {checkedIn} check-in
            </p>
          </Link>
        </section>
  );

  return (
    <main className="crm-shell crm-chiaro min-h-screen px-3 py-8 text-white sm:px-6">
      <CrmUrlCleaner keys={TRANSIENT_PARAMS} rememberList ensure={{ vista: 'ecommerce' }} />
      <div className="mx-auto max-w-[1540px] space-y-6">
        <CrmNav crmPath={crmPath} active={crmNavKeyForHome(normalizedQueryParams)} />
        <CrmUnreadNotice count={unreadOrders.length} />
        {/* Top Header */}
        <header className="flex flex-col gap-5 border-b border-white/15 pb-6 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-emerald-300">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Area interna protetta · E-Commerce &amp; Clienti Nightlife Milan</span>
              <span className="border border-white/15 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-white/75">
                Pagamenti:{' '}
                {gatewayStatus.configured
                  ? `ATTIVO (${gatewayStatus.livemode ? 'reale' : 'prova'})`
                  : 'NON CONFIGURATO'}
              </span>
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-[28px]">
              CRM E-Commerce &amp; Clienti Nightlife Milan
            </h1>
            <p className="mt-2 max-w-4xl text-sm text-white/60">
              Controllo unificato di tutti gli ordini pagati, pagamenti falliti, pagamenti avviati non
              saldati e carrelli abbandonati prima del pagamento su tutto il catalogo{' '}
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
              <input type="hidden" name="back" value={currentListHref} />
              <CrmSubmitButton
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 border border-[#E8C068]/60 bg-[#E8C068] px-4 text-xs font-semibold uppercase tracking-wider text-[#050505] hover:bg-[#f2cf7e]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Sincronizza Pagamenti
              </CrmSubmitButton>
            </form>

            <a
              href={ecomExportHref}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 border border-white/25 bg-white px-4 text-xs font-semibold uppercase tracking-wider text-[#050505] hover:bg-emerald-300"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Esporta CSV E-Commerce
            </a>

            <Link
              href={`${crmPath}/single-pass`}
              prefetch={false}
              className="inline-flex min-h-[44px] shrink-0 items-center border border-emerald-400/50 bg-emerald-950/40 px-3.5 text-xs font-bold uppercase tracking-wider text-emerald-200 hover:bg-emerald-900/50"
            >
              Analisi &amp; Pagamenti →
            </Link>

            <a
              href={`${crmPath}/credentials`}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 border border-white/25 bg-white/10 px-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/20"
            >
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
              {authCopy.headerCredentialsBtn}
            </a>

            <form action="/api/crm/logout" method="post">
              <input type="hidden" name="locale" value={locale} />
              <button
                type="submit"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 border border-white/25 bg-transparent px-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/15"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                {authCopy.headerLogoutBtn}
              </button>
            </form>
          </div>
        </header>

        {/* Con una ricerca attiva i risultati vengono prima del pannello lavorazioni. */}
        {!hasQuery && fulfillmentBoard}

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

        {(ordersCapped || cartsCapped) && (
          <div
            role="status"
            className="flex items-start gap-2.5 border border-amber-300/50 bg-amber-950/40 px-4 py-3 text-sm text-amber-100"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
            <span>
              Risultati parziali: il CRM carica al massimo{' '}
              {ordersCapped ? '1000 ordini' : ''}
              {ordersCapped && cartsCapped ? ' e ' : ''}
              {cartsCapped ? '500 carrelli' : ''} più recenti. Conteggi, totali e ricerca non comprendono quelli
              più vecchi; per lo storico completo usa l&apos;esportazione CSV o Analisi &amp; Pagamenti.
            </span>
          </div>
        )}

        {hasQuery && (
          <section
            aria-label="Clienti trovati"
            className="border border-[#E8C068]/40 bg-[#E8C068]/[0.06] p-4"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-base font-semibold text-white">
                Clienti trovati per «{query}» ({clientsFound.length})
              </h2>
              <p className="text-xs text-white/60">
                Cerca in clienti e lead WhatsApp (anche senza ordini) · {searchCountByTab('ecommerce')} vendite e
                carrelli · {contactsMatchingQueryCount} contatti Eventbrite
              </p>
            </div>
            {clientsFound.length === 0 ? (
              <p className="mt-3 text-sm text-white/60">
                Nessun cliente o lead con questo nome, email o telefono. Controlla le schede qui sotto per ordini e
                contatti Eventbrite.
              </p>
            ) : (
              <ul className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                {clientsShown.map((c) => {
                  const vip = vipLevelFromTags(c.profile?.tags);
                  const stageLabel = LEAD_STAGES.find((st) => st.id === c.leadStage)?.label || '';
                  const visibleClientOrdersCount = c.orders.filter(
                    (o) => !isHiddenUnrecoverableOrder(o, recovery),
                  ).length;
                  return (
                    <li key={c.id}>
                      <a
                        href={customerHref(c.id)}
                        className="flex min-h-[44px] flex-col gap-1 border border-white/15 bg-black/30 p-3 text-sm text-white hover:border-[#E8C068]"
                      >
                        <span className="flex flex-wrap items-center gap-2 font-semibold">
                          {c.fullName}
                          {vip !== 'none' && (
                            <span className={`px-1.5 py-0.5 text-[10px] font-semibold ${VIP_BADGE_CLASS[vip]}`}>
                              {CRM_VIP_LABELS[vip]}
                            </span>
                          )}
                        </span>
                        <span className="text-xs text-white/65">
                          {[c.phones[0] ? `+${c.phones[0]}` : '', c.emails[0] || ''].filter(Boolean).join(' · ') ||
                            'Recapiti non salvati'}
                        </span>
                        <span className="text-xs text-white/55">
                          {stageLabel}
                          {' · '}
                          {c.paidOrders.length
                            ? `${c.paidOrders.length} ${c.paidOrders.length === 1 ? 'acquisto' : 'acquisti'} · ${formatEurFromCents(c.totalSpentCents, 'it')}`
                            : visibleClientOrdersCount
                              ? `${visibleClientOrdersCount} ordini non pagati`
                              : 'Nessun ordine'}
                        </span>
                        <span className="text-xs font-semibold text-[#E8C068]">Apri scheda cliente 360 →</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
            {clientsFound.length > 12 && !showAllClients && (
              <p className="mt-2 flex flex-wrap items-center gap-x-3 text-xs text-white/55">
                <span>
                  Mostrati 12 clienti su {clientsFound.length}: aggiungi una parola o le cifre del telefono per
                  restringere.
                </span>
                <a
                  href={listHref({ tutti: '1' })}
                  className="inline-flex min-h-[44px] items-center font-semibold text-[#E8C068] underline hover:text-white"
                >
                  Mostra tutti i {clientsFound.length} clienti
                </a>
              </p>
            )}
            {eventbriteFound.length > 0 && (
              <div className="mt-4 border-t border-white/15 pt-3">
                <h3 className="text-sm font-semibold text-white">
                  Contatti Eventbrite ({eventbriteFound.length}
                  {contactsMatchingQueryCount > eventbriteFound.length ? ` di ${contactsMatchingQueryCount}` : ''})
                </h3>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                  {eventbriteFound.map((contact) => (
                    <li key={contact.id}>
                      <a
                        href={customerHref(customerIdOfContact(contact))}
                        className="flex min-h-[44px] flex-col gap-1 border border-white/15 bg-black/30 p-3 text-sm text-white hover:border-[#E8C068]"
                      >
                        <span className="font-semibold">{contact.name}</span>
                        <span className="text-xs text-white/65">
                          {[contact.phone || '', contact.email || ''].filter(Boolean).join(' · ') ||
                            'Recapiti non salvati'}
                        </span>
                        <span className="text-xs text-white/55">
                          {contact.stats.events} {contact.stats.events === 1 ? 'evento' : 'eventi'} · ultimo{' '}
                          {formatDate(contact.stats.lastEventAt)}
                        </span>
                        <span className="text-xs font-semibold text-[#E8C068]">Apri scheda cliente 360 →</span>
                      </a>
                    </li>
                  ))}
                </ul>
                {contactsMatchingQueryCount > eventbriteFound.length && (
                  <a
                    href={buildTabHref(crmPath, { vista: 'contacts', q: query })}
                    className="mt-1 inline-flex min-h-[44px] items-center text-xs font-semibold text-[#E8C068] underline hover:text-white"
                  >
                    Vedi tutti i contatti Eventbrite trovati
                  </a>
                )}
              </div>
            )}
          </section>
        )}

        {/* Riquadri numerici: con una ricerca attiva scendono sotto la tabella. */}
        {!hasQuery && kpiCards}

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
                key: 'fees' as const,
                label: `Guadagni Fee & Trasferimenti (${feeSummary.ordersCount})`,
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
                  q: query,
                  ord,
                })}
                prefetch={false}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center px-4 text-xs font-semibold uppercase tracking-wider transition ${
                  active
                    ? 'bg-[#E8C068] text-[#050505]'
                    : 'border border-white/20 bg-white/[0.03] text-white/80 hover:border-white/45 hover:text-white'
                }`}
              >
                {tab.label}
                {hasQuery && (
                  <span className="ml-1.5 font-mono normal-case tracking-normal">
                    · {searchCountByTab(tab.key)} trovati
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {vista !== 'contacts' ? (
          <>
            {vista === 'abandoned' && recoveryState.lastRunWarning && (
              <p role="alert" className="border border-rose-400/60 bg-rose-950/40 p-3 text-sm font-semibold text-rose-100">
                Avviso sull&apos;ultimo giro di recupero: {recoveryState.lastRunWarning}
              </p>
            )}
            {vista === 'abandoned' && (
              <CrmRecoveryFlow7dPanel
                recovery={recovery}
                recoveryState={recoveryState}
                locale={locale}
                vista={vista}
                back={currentListHref}
              />
            )}

            {vista === 'fees' && (
              <CrmPrCommissionsPanel
                summary={prSummary}
                feeSummary={feeSummary}
                moneyFlows={summarizeMoneyFlows(visibleOrders, feeSummary, prSummary)}
                earnings={summarizeEarningsBreakdown(feeSummary, prSummary)}
                locale={locale}
                back={currentListHref}
                customerHrefByOrderId={Object.fromEntries(
                  [...prSummary.rows, ...prSummary.unassignedRows].map((r) => {
                    const o = visibleOrders.find((x) => x.id === r.orderId);
                    return [r.orderId, customerHref(customerIdByOrder.get(r.orderId) || (o ? customerIdForOrder(o) : ''), 'ordini')];
                  }),
                )}
              />
            )}

            {vista === 'fees' && (
              <CrmFeeEarningsHeaderPanel
                summary={feeSummary}
                crmPath={crmPath}
                locale={locale}
                activeSub={sub}
                channelFilter={channelFilter}
                venueFilter={ecomVenueFilter}
                query={query}
                ord={ord}
                exportHref={ecomExportHref}
                currentListHref={currentListHref}
              />
            )}

            {(vista === 'paid' ||
              sub === 'paid' ||
              sub === 'venue_to_pay' ||
              sub === 'venue_paid' ||
              sub === 'venue_exempt') && (
              <CrmVenuePayoutPanel
                summary={venueSummary}
                crmPath={crmPath}
                vista={vista}
                activeSub={sub}
                channelFilter={channelFilter}
                venueFilter={ecomVenueFilter}
                query={query}
                ord={ord}
                locale={locale}
                back={currentListHref}
                customerIdByOrderId={Object.fromEntries(
                  paidOrders.map((o) => [o.id, customerIdByOrder.get(o.id) || customerIdForOrder(o)]),
                )}
              />
            )}

            {/* Sub-filter Pills for Paid / E-Commerce / Abandoned */}
            {(vista === 'paid' || vista === 'ecommerce' || vista === 'abandoned') && (
              <div className="flex flex-wrap items-center gap-2">
                {(vista === 'paid'
                  ? [
                      { id: 'all' as const, label: `Tutti i Pagati (${paidOrders.length})` },
                      {
                        id: 'venue_to_pay' as const,
                        label: `Da pagare ai locali (${venueSummary.toPayCount}) · ${formatEurFromCents(venueSummary.toPayCents, 'it')}`,
                      },
                      {
                        id: 'venue_paid' as const,
                        label: `Già pagati ai locali (${venueSummary.paidCount}) · ${formatEurFromCents(venueSummary.paidCents, 'it')}`,
                      },
                      ...(venueSummary.notApplicablePaidCount > 0
                        ? [
                            {
                              id: 'venue_exempt' as const,
                              label: `Sola prenotazione · 0 € locale (${venueSummary.notApplicablePaidCount})`,
                            },
                          ]
                        : []),
                    ]
                  : vista === 'ecommerce'
                    ? [
                        { id: 'all' as const, label: `Tutti (${unifiedRows.length})` },
                        { id: 'paid' as const, label: `Pagati (${paidOrders.length})` },
                        {
                          id: 'venue_to_pay' as const,
                          label: `Da pagare ai locali (${venueSummary.toPayCount})`,
                        },
                        {
                          id: 'venue_paid' as const,
                          label: `Già pagati ai locali (${venueSummary.paidCount})`,
                        },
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
                          label: `Pagamenti Avviati Recuperabili (${recovery.metrics.recoverableCheckoutsCount})`,
                        },
                        {
                          id: 'abandoned_cart' as const,
                          label: `Carrelli Recuperabili (${recovery.metrics.recoverableCartsCount})`,
                        },
                      ]
                    : ([
                        {
                          id: 'all',
                          label: `Tutti i Recuperabili (${recoverableCount})`,
                        },
                        {
                          id: 'abandoned_checkout',
                          label: `Pagamenti Avviati (${recovery.metrics.recoverableCheckoutsCount})`,
                        },
                        {
                          id: 'abandoned_cart',
                          label: `Carrelli Prima del Pagamento (${recovery.metrics.recoverableCartsCount})`,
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
                        ord,
                      })}
                      prefetch={false}
                      className={`inline-flex min-h-[44px] items-center px-3 text-xs font-bold transition ${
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
                className="grid gap-3 md:grid-cols-2 xl:grid-cols-[minmax(260px,1.6fr)_minmax(180px,1fr)_minmax(200px,1fr)_minmax(170px,0.8fr)_auto_auto]"
              >
                <input type="hidden" name="vista" value={vista} />
                {sub !== 'all' && <input type="hidden" name="sub" value={sub} />}

                <label className="text-xs text-white/60">
                  Cerca ordine, cliente, telefono, SKU o codice rifiuto
                  <input
                    type="search"
                    name="q"
                    defaultValue={query}
                    placeholder="Es. NLM-SP, Rossi, +39..., insufficient_funds, Just Me"
                    className="mt-1 h-11 w-full border border-white/20 bg-black/40 px-3 text-sm text-white outline-none focus:border-[#E8C068]"
                  />
                </label>

                <label className="text-xs text-white/60">
                  Canale E-Commerce
                  <select
                    name="channel"
                    defaultValue={channelFilter}
                    className="mt-1 h-11 w-full border border-white/20 bg-[#17191c] px-3 text-sm text-white outline-none focus:border-[#E8C068]"
                  >
                    <option value="all">Tutto l&apos;e-commerce Nightlife Milan</option>
                    <option value="single-pass">Negozio Single Pass (/single-pass)</option>
                    <option value="venue">Schede Evento, Capodanno &amp; Locali</option>
                  </select>
                </label>

                <label className="text-xs text-white/60">
                  Locale / Evento
                  <select
                    name="venue"
                    defaultValue={ecomVenueFilter}
                    className="mt-1 h-11 w-full border border-white/20 bg-[#17191c] px-3 text-sm text-white outline-none focus:border-[#E8C068]"
                  >
                    <option value="all">Tutti i locali e gli eventi</option>
                    {ecomVenueOptions.map(([vId, vName]) => (
                      <option key={vId} value={vId}>
                        {vName}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-xs text-white/60">
                  Ordina per
                  <select
                    name="ord"
                    defaultValue={ord}
                    className="mt-1 h-11 w-full border border-white/20 bg-[#17191c] px-3 text-sm text-white outline-none focus:border-[#E8C068]"
                  >
                    {CRM_SORT_OPTIONS.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="submit"
                  className="mt-auto inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#E8C068] px-5 text-xs font-semibold uppercase tracking-wider text-[#050505] hover:bg-[#f2cf7e]"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Filtra ({filteredEcommerceRows.length})
                </button>

                <Link
                  href={buildTabHref(crmPath, { vista })}
                  prefetch={false}
                  className="mt-auto inline-flex min-h-[44px] items-center justify-center border border-white/20 px-4 text-xs font-bold uppercase tracking-wider text-white/75 hover:border-white hover:text-white"
                >
                  Azzera
                </Link>
              </form>
            </section>

            <CrmPager
              slice={ecomPage}
              label="Righe"
              hrefForPage={(page) => listHref({ p: page > 1 ? String(page) : null })}
            />

            {vista === 'fees' ? (
              <CrmFeeEarningsLedgerTable
                rows={ecomPage.rows
                  .filter((r): r is Extract<UnifiedEcommerceRow, { kind: 'order' }> => r.kind === 'order')
                  .map((r) => resolveOrderFeeEarnings(r.order, payoutsSnapshot))}
                customerHrefForOrder={(orderId) =>
                  customerHref(
                    customerIdByOrder.get(orderId) ||
                      customerIdForOrder(allOrders.find((x) => x.id === orderId) || allOrders[0]),
                    `ordine-${orderId}`,
                  )
                }
                formatDateTime={formatDateTime}
              />
            ) : (
            /* Unified Operational E-Commerce Table */
            <section className="overflow-x-auto border border-white/15">
              <table className="crm-stack w-full text-left text-xs md:min-w-[1280px]">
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
                  {ecomPage.rows.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-12 text-center text-sm text-white/50">
                        Nessun ordine o carrello presente per i filtri selezionati. Non appena un
                        visitatore aggiunge prodotti al carrello, avvia il pagamento, riceve un
                        rifiuto carta o completa il pagamento, comparirà automaticamente qui.
                      </td>
                    </tr>
                  ) : (
                    ecomPage.rows.map((row) => {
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
                        const venuePayout = row.bucket === 'paid' ? resolveOrderVenuePayout(o) : null;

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
                                : {
                                    label:
                                      o.status === 'expired'
                                        ? 'PAGAMENTO AVVIATO SCADUTO · RECUPERABILE'
                                        : 'PAGAMENTO AVVIATO ABBANDONATO · RECUPERABILE',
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
                            <td className="crm-cell-status p-3 align-top" data-label="Stato e codice">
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
                              {venuePayout && (
                                <>
                                  <span
                                    className={`mt-1 block w-fit px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                                      venuePayout.status === 'to_pay'
                                        ? 'bg-amber-300 text-[#050505]'
                                        : venuePayout.status === 'paid'
                                          ? 'border border-emerald-400/50 bg-emerald-950/60 text-emerald-200'
                                          : 'border border-white/20 bg-white/[0.06] text-white/75'
                                    }`}
                                  >
                                    {venuePayout.status === 'to_pay'
                                      ? `Da pagare al locale · ${formatEurFromCents(venuePayout.amountCents, 'it')}`
                                      : venuePayout.status === 'paid'
                                        ? `Pagato al locale · ${formatEurFromCents(venuePayout.amountCents, 'it')}`
                                        : '0,00 € al locale'}
                                  </span>
                                  {venuePayout.status === 'paid' && venuePayout.paidAt && (
                                    <p className="mt-0.5 font-mono text-[10px] text-emerald-300">
                                      Saldato locale: {formatDate(venuePayout.paidAt)}
                                    </p>
                                  )}
                                </>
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
                            <td className="crm-cell-name p-3 align-top">
                              {(() => {
                                const linked360 = customerById.get(custId);
                                const linkedName = (linked360?.fullName || '').trim();
                                const orderName = (o.customer.fullName || '').trim();
                                const showBothNames =
                                  Boolean(linkedName) &&
                                  linkedName !== 'Cliente senza nome' &&
                                  linkedName.toLowerCase() !== orderName.toLowerCase();
                                return (
                                  <>
                                    <p className="font-semibold text-white">
                                      {showBothNames ? linkedName : o.customer.fullName}
                                      {o.customer.age ? ` · ${o.customer.age} anni` : ''}
                                    </p>
                                    {showBothNames && orderName && (
                                      <p className="text-[11px] text-white/60">
                                        Intestatario pagamento: {orderName}
                                      </p>
                                    )}
                                  </>
                                );
                              })()}
                              {custId && (
                                <a
                                  href={customerHref(custId, `ordine-${o.id}`)}
                                  className="mt-1 inline-flex min-h-[44px] items-center border border-[#E8C068]/70 px-2 text-[12px] font-bold text-[#E8C068] hover:bg-[#E8C068] hover:text-[#050505]"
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
                            <td className="max-w-[290px] p-3 align-top" data-label="Canale e prodotti">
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
                            <td className="max-w-[300px] p-3 align-top space-y-2" data-label="Dettaglio">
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
                            <td className="crm-cell-amount whitespace-nowrap p-3 text-right align-top font-mono" data-label="Importo">
                              <p className="text-sm font-bold text-white">
                                {formatEurFromCents(o.totalCents, 'it')}
                              </p>
                              <p className="text-[11px] text-white/55">
                                {formatEurFromCents(o.subtotalBaseCents, 'it')} +{' '}
                                {formatEurFromCents(o.feeCents, 'it')} commissioni
                              </p>
                              {venuePayout && (
                                <div className="mt-1 space-y-0.5">
                                  <p
                                    className={`text-[11px] font-semibold ${
                                      venuePayout.status === 'to_pay'
                                        ? 'text-amber-300'
                                        : venuePayout.status === 'paid'
                                          ? 'text-emerald-300'
                                          : 'text-white/50'
                                    }`}
                                  >
                                    Al locale: {formatEurFromCents(venuePayout.amountCents, 'it')}
                                  </p>
                                  {venuePayout.amountSource === 'supplier_cost' && (
                                    <p className="text-[10px] text-white/55">Costo vivo inserito</p>
                                  )}
                                  {venuePayout.isFeeIncludedEstimate && (
                                    <p className="text-[10px] text-amber-200">Stima (commissione inclusa)</p>
                                  )}
                                  {venuePayout.exceedsNetCollected && (
                                    <p className="text-[10px] text-rose-300">Supera netto incassato</p>
                                  )}
                                </div>
                              )}
                              {cur !== 'EUR' && (
                                <p className="mt-1 text-xs font-bold text-[#E8C068]">
                                  {formatMinorCurrency(presMinor, cur, 'en')} ({cur})
                                </p>
                              )}
                              {(row.bucket === 'paid' || row.bucket === 'refunded') &&
                                isFeeLedgerEligibleOrder(o) &&
                                (() => {
                                  const fe = resolveOrderFeeEarnings(o, payoutsSnapshot);
                                  return (
                                    <div className="mt-1.5 border-t border-white/10 pt-1 text-[10px] space-y-0.5">
                                      <p className="text-[#E8C068]">
                                        Fee lorda: {formatEurFromCents(fe.grossAgencyFeeEurCents, 'it')}
                                      </p>
                                      <p className="text-rose-300">
                                        {fe.stripeFeeSource === 'pending_sync'
                                          ? 'Fee Stripe: da sincr.'
                                          : `Fee Stripe: -${formatEurFromCents(fe.stripeFeeEurCents, 'it')}`}
                                      </p>
                                      <p
                                        className={`font-bold ${
                                          fe.netAgencyFeeEurCents < 0 ? 'text-rose-300' : 'text-emerald-300'
                                        }`}
                                      >
                                        Fee netta: {formatEurFromCents(fe.netAgencyFeeEurCents, 'it')}
                                      </p>
                                      {fe.transfer.transferCurrency && (
                                        <p className="font-sans text-[10px] text-white/65">
                                          {fe.transfer.transferDateRome
                                            ? `${fe.transfer.transferDateRome} · `
                                            : ''}
                                          {fe.transfer.destinationAccountLabel.replace(/\s*\(Conto [A-Z]+\)$/, '')} (
                                          {fe.transfer.transferCurrency})
                                        </p>
                                      )}
                                    </div>
                                  );
                                })()}
                            </td>

                            {/* Col 6: Recovery & Admin Actions */}
                            <td className="crm-cell-actions p-3 align-top space-y-2" data-label="Azioni">
                              <div className="flex flex-wrap items-center gap-1.5">
                                {waDigits && (
                                  <a
                                    href={`https://wa.me/${waDigits}?text=${encodeURIComponent(waText)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#25D366] px-3 text-[11px] font-semibold uppercase tracking-wider text-[#050505] hover:brightness-105"
                                  >
                                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                    {row.bucket === 'paid' ? 'WhatsApp' : 'Recupera WA'}
                                  </a>
                                )}
                                {realOrderEmail && (
                                  <a
                                    href={`mailto:${realOrderEmail}?subject=${encodeURIComponent(`Ordine ${o.id} - Nightlife Milan`)}`}
                                    className="inline-flex min-h-[44px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 text-[11px] font-bold text-white hover:bg-white/20"
                                  >
                                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                                    Email
                                  </a>
                                )}
                              </div>

                              {row.bucket !== 'paid' && row.bucket !== 'refunded' && (
                                <CrmRowRecoveryActions entry={row.recoveryEntry} locale={locale} back={currentListHref} />
                              )}

                              {venuePayout && venuePayout.status !== 'not_applicable' && (
                                <CrmVenuePayoutToggleButton
                                  key={`${o.id}:${venuePayout.status}`}
                                  action={toggleOrderVenuePayoutAction}
                                  customerId={custId}
                                  locale={locale}
                                  orderId={o.id}
                                  initialStatus={venuePayout.status}
                                  formattedAmount={formatEurFromCents(venuePayout.amountCents, 'it')}
                                  vista={vista}
                                  sub={sub}
                                  back={currentListHref}
                                />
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
                                    <input type="hidden" name="back" value={currentListHref} />
                                    <CrmSubmitButton
                                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 bg-emerald-400 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#050505] hover:bg-emerald-300"
                                    >
                                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                      Conferma lavoro fatto
                                    </CrmSubmitButton>
                                  </form>
                                  <p className="text-[10px] text-white/70">
                                    Nessuna notifica viene inviata al cliente finale.
                                  </p>
                                  <details className="border-t border-white/15 pt-1.5">
                                    <summary className="flex min-h-[44px] cursor-pointer select-none items-center text-[11px] font-semibold text-rose-300 hover:text-rose-200">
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
                                        className="h-11 w-full border border-white/25 bg-black/60 px-2 text-xs text-white"
                                      />
                                      <input
                                        type="text"
                                        name="reasonNote"
                                        placeholder="Nota interna (facoltativa)"
                                        aria-label={`Nota interna rifiuto per ${o.id}`}
                                        className="h-11 w-full border border-white/20 bg-black/40 px-2 text-xs text-white"
                                      />
                                      <CrmSubmitButton
                                        className="inline-flex min-h-[44px] w-full items-center justify-center bg-rose-400 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#050505] hover:bg-rose-300"
                                      >
                                        Conferma rifiuto e rimborsa
                                      </CrmSubmitButton>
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
                                    className="h-11 w-full border border-white/25 bg-black/60 px-2 text-xs text-white"
                                  />
                                  <CrmSubmitButton
                                    className="inline-flex min-h-[44px] w-full items-center justify-center bg-rose-400 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#050505] hover:bg-rose-300"
                                  >
                                    Reinvia email rifiuto al cliente
                                  </CrmSubmitButton>
                                </form>
                              )}

                              {row.bucket === 'paid' && (
                                <form
                                  action={updateCrmOrderWhatsappGroupAction}
                                  className="flex flex-wrap items-center gap-1 pt-1"
                                >
                                  <input type="hidden" name="orderId" value={o.id} />
                                  <input type="hidden" name="locale" value={locale} />
                                  <input type="hidden" name="back" value={currentListHref} />
                                  <select
                                    name="whatsappGroupStatus"
                                    defaultValue={o.whatsappGroupStatus}
                                    aria-label="Stato gruppo WhatsApp"
                                    className="h-11 border border-white/20 bg-[#17191c] px-1.5 text-[11px] text-white"
                                  >
                                    <option value="scheduled_dec_20">Gruppo 26/12</option>
                                    <option value="invited">Invitato</option>
                                    <option value="active">Attivo</option>
                                  </select>
                                  <input
                                    type="url"
                                    name="whatsappGroupInviteUrl"
                                    defaultValue={o.whatsappGroupInviteUrl || ''}
                                    placeholder="https://chat.whatsapp.com/..."
                                    aria-label="Link invito gruppo WhatsApp"
                                    className="h-11 w-36 border border-white/20 bg-black/40 px-2 text-[11px] text-white"
                                  />
                                  <CrmSubmitButton
                                    className="inline-flex min-h-[44px] items-center gap-1 bg-white px-2 text-[10px] font-semibold uppercase text-[#050505] hover:bg-emerald-300"
                                  >
                                    <Users className="h-3 w-3" aria-hidden="true" />
                                    Salva
                                  </CrmSubmitButton>
                                </form>
                              )}

                              {o.status !== 'paid' && !o.paidAt ? (
                                <form action={deleteCrmOrderAction}>
                                  <input type="hidden" name="orderId" value={o.id} />
                                  <input type="hidden" name="locale" value={locale} />
                                  <input type="hidden" name="back" value={currentListHref} />
                                  <CrmSubmitButton
                                    className="inline-flex min-h-[44px] items-center gap-1 border border-rose-400/40 bg-rose-950/30 px-2.5 text-[10px] font-bold uppercase tracking-wider text-rose-200 hover:bg-rose-900/50"
                                  >
                                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                                    Elimina
                                  </CrmSubmitButton>
                                </form>
                              ) : (
                                <details className="text-[10px] text-white/50">
                                  <summary className="flex min-h-[44px] cursor-pointer select-none items-center hover:text-rose-300">
                                    Opzioni cancellazione
                                  </summary>
                                  <form
                                    action={deleteCrmOrderAction}
                                    className="mt-1.5 flex items-center gap-1"
                                  >
                                    <input type="hidden" name="orderId" value={o.id} />
                                    <input type="hidden" name="locale" value={locale} />
                                    <input type="hidden" name="back" value={currentListHref} />
                                    <input
                                      type="text"
                                      name="confirmPaid"
                                      placeholder="Scrivi ELIMINA"
                                      aria-label="Scrivi ELIMINA per confermare"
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
                      const cartCustId =
                        customerIdByCart.get(c.cartSessionId) ||
                        (c.customer?.email || c.customer?.whatsapp
                          ? customerIdForContact(c.customer.email || null, c.customer.whatsapp || null, c.cartSessionId)
                          : '');

                      return (
                        <tr key={`cart-${c.cartSessionId}`} className="hover:bg-white/[0.025]">
                          <td className="crm-cell-status p-3 align-top" data-label="Stato e codice">
                            <span className="inline-block bg-[#E8C068] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#050505]">
                              CARRELLO RECUPERABILE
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

                          <td className="crm-cell-name p-3 align-top">
                            {c.customer?.fullName || c.customer?.email || c.customer?.whatsapp ? (
                              <>
                                {(() => {
                                  const linked360 = cartCustId ? customerById.get(cartCustId) : undefined;
                                  const linkedName = (linked360?.fullName || '').trim();
                                  const cartName = (c.customer?.fullName || '').trim();
                                  const showLinked =
                                    Boolean(linkedName) &&
                                    linkedName !== 'Cliente senza nome' &&
                                    linkedName.toLowerCase() !== cartName.toLowerCase();
                                  return (
                                    <>
                                      <p className="font-semibold text-white">
                                        {showLinked ? linkedName : c.customer.fullName || 'Nome non inserito'}
                                        {c.customer.age ? ` · ${c.customer.age} anni` : ''}
                                      </p>
                                      {showLinked && cartName && (
                                        <p className="text-[11px] text-white/60">
                                          Nome nel carrello: {cartName}
                                        </p>
                                      )}
                                    </>
                                  );
                                })()}
                                {cartCustId && (
                                  <a
                                    href={customerHref(cartCustId)}
                                    className="mt-1 inline-flex min-h-[44px] items-center border border-[#E8C068]/70 px-2 text-[12px] font-bold text-[#E8C068] hover:bg-[#E8C068] hover:text-[#050505]"
                                  >
                                    Scheda cliente 360 →
                                  </a>
                                )}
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
                                Visitatore prima del pagamento (contatti non ancora inseriti)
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

                          <td className="max-w-[290px] p-3 align-top" data-label="Canale e prodotti">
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

                          <td className="max-w-[300px] p-3 align-top space-y-2" data-label="Dettaglio">
                            <CrmRowRecoveryStatusBox entry={row.recoveryEntry} />
                            <div className="border border-[#E8C068]/45 bg-[#E8C068]/10 p-2.5 text-amber-100">
                              <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase text-[#E8C068]">
                                <ShoppingCart className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                {c.stage === 'checkout_form'
                                  ? 'Modulo di pagamento iniziato (non inviato)'
                                  : 'Prodotti nel carrello (prima del pagamento)'}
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

                          <td className="crm-cell-amount whitespace-nowrap p-3 text-right align-top font-mono" data-label="Importo">
                            <p className="text-sm font-bold text-white">
                              {formatEurFromCents(c.totalCents, 'it')}
                            </p>
                            <p className="text-[11px] text-white/55">
                              {formatEurFromCents(c.subtotalBaseCents, 'it')} +{' '}
                              {formatEurFromCents(c.feeCents, 'it')} commissioni
                            </p>
                            {cur !== 'EUR' && (
                              <p className="mt-1 text-xs font-bold text-[#E8C068]">
                                {formatMinorCurrency(presMinor, cur, 'en')} ({cur})
                              </p>
                            )}
                          </td>

                          <td className="crm-cell-actions p-3 align-top space-y-2" data-label="Azioni">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {waDigits ? (
                                <a
                                  href={`https://wa.me/${waDigits}?text=${encodeURIComponent(waCartText)}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#25D366] px-3 text-[11px] font-semibold uppercase tracking-wider text-[#050505] hover:brightness-105"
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
                                  className="inline-flex min-h-[44px] items-center gap-1 border border-white/25 bg-white/10 px-2.5 text-[11px] font-bold text-white hover:bg-white/20"
                                >
                                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                                  Email
                                </a>
                              )}
                            </div>

                            <CrmRowRecoveryActions entry={row.recoveryEntry} locale={locale} back={currentListHref} />

                            <details className="text-[10px] text-white/50">
                              <summary className="inline-flex min-h-[44px] cursor-pointer select-none items-center gap-1 border border-rose-400/40 bg-rose-950/30 px-2.5 text-[10px] font-bold uppercase tracking-wider text-rose-200 hover:bg-rose-900/50">
                                <Trash2 className="h-3 w-3" aria-hidden="true" />
                                Elimina Bozza
                              </summary>
                              <form action={deleteCrmCartDraftAction} className="mt-1.5">
                                <input
                                  type="hidden"
                                  name="cartSessionId"
                                  value={c.cartSessionId}
                                />
                                <input type="hidden" name="locale" value={locale} />
                                <input type="hidden" name="back" value={currentListHref} />
                                <input type="hidden" name="confirmDraft" value="1" />
                                <CrmSubmitButton
                                  className="min-h-[44px] border border-rose-400/50 bg-rose-950/50 px-2 text-[10px] font-bold uppercase text-rose-200 hover:bg-rose-900"
                                >
                                  Conferma eliminazione
                                </CrmSubmitButton>
                              </form>
                            </details>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </section>
            )}

            {ecomPage.pageCount > 1 && (
              <CrmPager
                slice={ecomPage}
                label="Righe"
                hrefForPage={(page) => listHref({ p: page > 1 ? String(page) : null })}
              />
            )}
          </>
        ) : (
          /* Existing Contacts Directory Tab (100% preserved) */
          <>
            <section className="border border-white/12 bg-white/[0.02] p-4">
              <form
                method="get"
                className="grid gap-3 md:grid-cols-2 xl:grid-cols-[minmax(240px,1.5fr)_repeat(6,minmax(130px,1fr))_auto_auto]"
              >
                <input type="hidden" name="vista" value="contacts" />
                <label className="text-xs text-white/55">
                  Cerca contatto
                  <input
                    type="search"
                    name="q"
                    defaultValue={query}
                    placeholder="Nome, email, telefono, evento, ordine"
                    className="mt-1 h-11 w-full border border-white/15 bg-black/30 px-3 text-sm text-white outline-none focus:border-emerald-300"
                  />
                </label>
                <label className="text-xs text-white/55">
                  Contattabilità
                  <select
                    name="marketing"
                    defaultValue={emailMarketing}
                    className="mt-1 h-11 w-full border border-white/15 bg-[#17191c] px-3 text-sm outline-none focus:border-emerald-300"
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
                    className="mt-1 h-11 w-full border border-white/15 bg-[#17191c] px-3 text-sm outline-none focus:border-emerald-300"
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
                    className="mt-1 h-11 w-full border border-white/15 bg-[#17191c] px-3 text-sm outline-none focus:border-emerald-300"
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
                    className="mt-1 h-11 w-full border border-white/15 bg-[#17191c] px-3 text-sm outline-none focus:border-emerald-300"
                  >
                    <option value="all">Tutti</option>
                    <option value="repeat">Clienti abituali</option>
                    <option value="single">Un solo evento</option>
                    <option value="checked_in">Con check-in</option>
                  </select>
                </label>
                <label className="text-xs text-white/55">
                  Livello VIP
                  <select
                    name="vip"
                    defaultValue={vipFilter}
                    className="mt-1 h-11 w-full border border-white/15 bg-[#17191c] px-3 text-sm outline-none focus:border-emerald-300"
                  >
                    <option value="all">Tutti</option>
                    <option value="vip">VIP e VVIP</option>
                    <option value="vvip">Solo VVIP</option>
                    <option value="none">Non VIP</option>
                  </select>
                </label>
                <label className="text-xs text-white/55">
                  Ordina per
                  <select
                    name="ord"
                    defaultValue={ord === 'evento' ? 'recenti' : ord}
                    className="mt-1 h-11 w-full border border-white/15 bg-[#17191c] px-3 text-sm outline-none focus:border-emerald-300"
                  >
                    <option value="recenti">Ultimo evento</option>
                    <option value="nome">Nome (A-Z)</option>
                    <option value="importo">Più biglietti</option>
                  </select>
                </label>
                <button
                  type="submit"
                  className="mt-auto inline-flex min-h-[44px] items-center justify-center gap-2 border border-emerald-300/50 px-4 text-sm text-emerald-200 hover:bg-emerald-300/10"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Filtra
                </button>
                <Link
                  href={`${crmPath}?vista=contacts`}
                  prefetch={false}
                  className="mt-auto inline-flex min-h-[44px] items-center justify-center px-3 text-sm text-white/60 hover:text-white"
                >
                  Azzera
                </Link>
              </form>
            </section>

            <div className="flex flex-col gap-3 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
              <span>
                {contacts.length} contatti{contactsPage.pageCount > 1 ? ` (mostrati ${contactsPage.from}-${contactsPage.to})` : ''} · ultima sincronizzazione Eventbrite:{' '}
                {lastSync ? formatDate(lastSync.completedAt) : 'mai'}
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <span>I dati personali non vengono inclusi negli analytics pubblici.</span>
                <a
                  href={contactsExportHref}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-white/20 px-3 text-white/80 hover:border-emerald-300/50 hover:text-emerald-200"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Esporta contatti con consenso
                </a>
              </div>
            </div>

            <section className="overflow-x-auto border-y border-white/10">
              <table className="crm-stack w-full text-left text-sm md:min-w-[1120px]">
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
                  {contactsPage.rows.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-3 py-12 text-center text-white/45">
                        Nessun contatto corrisponde ai filtri.
                      </td>
                    </tr>
                  ) : (
                    contactsPage.rows.map((contact) => {
                      const permission = permissionLabels[contact.emailMarketing.status];
                      const contact360Id = customerIdOfContact(contact);
                      const contactVip = vipLevelForCustomerId(contact360Id);
                      return (
                        <tr
                          key={contact.id}
                          className="border-t border-white/[0.06] hover:bg-white/[0.025]"
                        >
                          <td className="crm-cell-name px-3 py-3">
                            <div className="flex flex-wrap items-center gap-2 font-medium text-white">
                              {contact.name}
                              {contactVip !== 'none' && (
                                <span className={`px-1.5 py-0.5 text-[10px] font-semibold ${VIP_BADGE_CLASS[contactVip]}`}>
                                  {CRM_VIP_LABELS[contactVip]}
                                </span>
                              )}
                            </div>
                            <div className="mt-0.5 text-xs text-white/50">
                              {contact.email || 'Email non disponibile'}
                            </div>
                            {contact.phone && (
                              <div className="text-xs text-white/40">{contact.phone}</div>
                            )}
                          </td>
                          <td className="crm-cell-status px-3 py-3" data-label="Contattabilità">
                            <span className="inline-flex items-center gap-2 text-xs text-white/75">
                              <span
                                className={`h-2 w-2 ${permission.color}`}
                                aria-hidden="true"
                              />
                              {permission.label}
                            </span>
                          </td>
                          <td className="px-3 py-3 text-white/70" data-label="Ultimo evento">
                            {formatDate(contact.stats.lastEventAt)}
                          </td>
                          <td className="px-3 py-3 text-right tabular-nums" data-label="Eventi">
                            {contact.stats.events}
                          </td>
                          <td className="crm-cell-amount px-3 py-3 text-right tabular-nums" data-label="Biglietti">
                            {contact.stats.tickets}
                          </td>
                          <td className="max-w-[240px] px-3 py-3 text-xs text-white/60" data-label="Locali">
                            {contact.stats.venues.join(', ') || '-'}
                          </td>
                          <td className="px-3 py-3 text-xs uppercase text-white/60" data-label="Lingue">
                            {contact.stats.locales.join(', ') || '-'}
                          </td>
                          <td className="crm-cell-actions px-3 py-3" data-label="Azioni">
                            <div className="flex justify-end gap-1">
                              {contact.email && !isBlockedEmailRecipient(contact.email) && (
                                <a
                                  href={`mailto:${contact.email}`}
                                  title={
                                    contact.emailMarketing.status === 'opted_in'
                                      ? 'Scrivi una email'
                                      : 'Scrivi una email di solo servizio (niente promozioni)'
                                  }
                                  aria-label={
                                    contact.emailMarketing.status === 'opted_in'
                                      ? `Scrivi una email a ${contact.name}`
                                      : `Scrivi una email di solo servizio a ${contact.name}`
                                  }
                                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 border border-white/15 px-2 text-white/65 hover:border-emerald-300/50 hover:text-emerald-200"
                                >
                                  <Mail className="h-4 w-4" aria-hidden="true" />
                                  {contact.emailMarketing.status !== 'opted_in' && (
                                    <span className="text-[10px] font-semibold">solo servizio</span>
                                  )}
                                </a>
                              )}
                              <a
                                href={customerHref(contact360Id)}
                                title="Apri scheda cliente 360"
                                aria-label={`Apri la scheda cliente 360 di ${contact.name}`}
                                className="inline-flex min-h-[44px] items-center border border-[#E8C068]/70 px-2 text-[11px] font-bold text-[#E8C068] hover:bg-[#E8C068] hover:text-[#050505]"
                              >
                                360°
                              </a>
                              <Link
                                href={`${crmPath}/contact/${contact.id}?back=${encodeURIComponent(currentListHref)}`}
                                prefetch={false}
                                title="Storico Eventbrite"
                                aria-label={`Storico Eventbrite di ${contact.name}`}
                                className="grid h-11 w-11 place-items-center border border-white/15 text-white/65 hover:border-white/35 hover:text-white"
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

            <CrmPager
              slice={contactsPage}
              label="Contatti"
              hrefForPage={(page) => listHref({ p: page > 1 ? String(page) : null })}
            />
          </>
        )}

        {hasQuery && kpiCards}

        {hasQuery && fulfillmentBoard}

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
