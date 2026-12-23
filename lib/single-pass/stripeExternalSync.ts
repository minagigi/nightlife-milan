// Lettura da Stripe e registrazione nel CRM di tutte le vendite che non nascono dal checkout del
// sito: link Concierge WhatsApp (Checkout Session), Payment Link, altri incassi. Idempotente:
// lo stesso oggetto Stripe produce sempre lo stesso ordine NLM-CONC-/NLM-STRP-.
import { mapWithConcurrency } from '@/lib/blobPrivateRead';
import { purgeOrphanPreNov1CustomerProfiles } from '@/lib/crmCustomer360';
import { onOrderPaid } from '@/lib/crmFulfillment';
import {
  NLM_CRM_MIN_ORDER_UNIX,
  getOrderById,
  isCrmExcludedMetadata,
  listAllCartDrafts,
  purgePreNov1OrdersFromStore,
  saveOrder,
} from './store';
import {
  buildExternalOrderFromStripe,
  idOf,
  mergeExternalOrder,
  shouldIgnoreOtherStripeObject,
  type StripeChargeLike,
  type StripeCheckoutSessionLike,
  type StripeLineItemLike,
  type StripePaymentIntentLike,
  type StripePaymentLinkLike,
} from './stripeExternalSales';
import { fetchEurExchangeRates } from './currency';
import { markOrderPaidIdempotently, resolveStripeCredentials } from './stripe';
import { syncStripeSettlementsAndPayouts } from './stripeSettlementSync';
import type { SinglePassOrder } from './types';
import { VOICE_PAY_CHANNEL, sendVoicePaidConfirmation } from '@/lib/voice/paidConfirmation';

function resolveStripeApiBase(): string {
  const localTest = (process.env.NLM_LOCAL_TEST_STRIPE_BASE || '').trim();
  if (!process.env.VERCEL && /^http:\/\/127\.0\.0\.1:\d+\/v1\/?$/.test(localTest)) {
    return localTest.replace(/\/$/, '');
  }
  return 'https://api.stripe.com/v1';
}

async function stripeGet<T>(path: string): Promise<T | null> {
  const creds = await resolveStripeCredentials();
  if (!creds) throw new Error('Chiave gateway non configurata');
  const res = await fetch(`${resolveStripeApiBase()}/${path}`, {
    headers: { Authorization: `Bearer ${creds.secretKey}` },
    cache: 'no-store',
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Gateway HTTP ${res.status}: ${(await res.text()).slice(0, 160)}`);
  return (await res.json()) as T;
}

const SESSION_EXPAND = [
  'line_items.data.price.product',
  'payment_intent.latest_charge.balance_transaction',
  'payment_link',
]
  .map((e) => `expand[]=${encodeURIComponent(e)}`)
  .join('&');

export async function fetchExpandedCheckoutSession(id: string): Promise<StripeCheckoutSessionLike | null> {
  return stripeGet<StripeCheckoutSessionLike>(`checkout/sessions/${encodeURIComponent(id)}?${SESSION_EXPAND}`);
}

// 15 dic 2026: incassi Concierge in GBP/USD/... senza conversione Stripe venivano salvati con le
// unità minime estere come centesimi EUR (£1.200 = 1.200 €). Qui si legge il cambio BCE del giorno
// del pagamento e lo si passa al builder, che resta puro.
const fxToEurCache = new Map<string, number>();

export function clearHistoricalFxCacheForTests(): void {
  fxToEurCache.clear();
}

async function fetchFrankfurterRate(currency: string, day: string): Promise<number | null> {
  try {
    const res = await fetch(`https://api.frankfurter.dev/v1/${day}?from=${currency}&to=EUR`, {
      signal: AbortSignal.timeout(4000),
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const body = (await res.json()) as { rates?: { EUR?: number } };
    const rate = Number(body?.rates?.EUR);
    return Number.isFinite(rate) && rate > 0 ? rate : null;
  } catch {
    return null;
  }
}

/** Cambio BCE «1 unità di `currency` = X EUR» del giorno indicato (YYYY-MM-DD), con ripiego sull'ultimo. */
export async function historicalFxToEur(currency: string, day: string): Promise<number | null> {
  const cur = currency.trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(cur) || cur === 'EUR') return null;
  const key = `${cur}:${day}`;
  const cached = fxToEurCache.get(key);
  if (cached) return cached;
  let rate = /^\d{4}-\d{2}-\d{2}$/.test(day) ? await fetchFrankfurterRate(cur, day) : null;
  if (!rate) rate = await fetchFrankfurterRate(cur, 'latest');
  if (!rate) {
    // Ultimo ripiego: listino BCE del giorno già usato dal checkout del sito (mai i valori di riserva fissi).
    const ecb = await fetchEurExchangeRates().catch(() => null);
    const perEur = ecb && ecb.source !== 'baseline' ? Number((ecb.rates as Record<string, number>)[cur]) : 0;
    rate = perEur > 0 ? 1 / perEur : null;
  }
  if (rate) fxToEurCache.set(key, rate);
  return rate;
}

/**
 * Serve il cambio solo se l'incasso non è in euro e Stripe non dice già quanto vale in euro
 * (`currency_conversion` da EUR, `metadata.eur_total_cents`, balance transaction in EUR).
 */
export async function resolveFxToEurForStripe(input: {
  session?: StripeCheckoutSessionLike | null;
  paymentIntent?: StripePaymentIntentLike | null;
}): Promise<number | null> {
  const session = input.session || null;
  const pi = input.paymentIntent || (session && typeof session.payment_intent === 'object' ? session.payment_intent : null);
  const charge = pi && typeof pi.latest_charge === 'object' ? pi.latest_charge : null;
  const currency = (session?.currency || pi?.currency || charge?.currency || 'eur').toUpperCase();
  if (currency === 'EUR') return null;
  const conv = session?.currency_conversion;
  if (conv?.source_currency?.toLowerCase() === 'eur' && typeof conv.amount_total === 'number') return null;
  const metadata = { ...(pi?.metadata || {}), ...(session?.metadata || {}) };
  if (Number(metadata.eur_total_cents) > 0) return null;
  const btx = charge?.balance_transaction;
  if (btx && typeof btx === 'object' && String(btx.currency || '').toLowerCase() === 'eur' && (btx.amount || 0) > 0) {
    return null;
  }
  const sec = charge?.created || pi?.created || session?.created || Math.floor(Date.now() / 1000);
  const day = new Date(sec * 1000).toISOString().slice(0, 10);
  try {
    return await historicalFxToEur(currency, day);
  } catch {
    return null;
  }
}

export type IngestOutcome = {
  orderId: string | null;
  action: 'created' | 'updated' | 'unchanged' | 'site_order' | 'skipped';
  becamePaid: boolean;
};

/** Salva l'ordine ricostruito e lancia l'avviso "da acquistare" solo alla transizione a pagato. */
async function persistExternalOrder(
  fresh: SinglePassOrder,
  opts: { silentBackfill?: boolean },
): Promise<IngestOutcome> {
  const existing = await getOrderById(fresh.id);
  if (existing && shouldIgnoreOtherStripeObject(existing, fresh)) {
    return { orderId: existing.id, action: 'unchanged', becamePaid: false };
  }
  const merged = mergeExternalOrder(existing, fresh);
  const becamePaid = merged.status === 'paid' && existing?.status !== 'paid';
  const leavingPaid = existing?.status === 'paid' && merged.status !== 'paid';
  if (merged.status === 'cancelled' && merged.paidAt && merged.fulfillment) {
    const nextFulfillmentStatus =
      merged.fulfillment.status === 'rifiutata_location' ? 'rifiutata_location' : 'annullato';
    merged.fulfillment = {
      ...merged.fulfillment,
      status: nextFulfillmentStatus,
      updatedAt: merged.updatedAt,
    };
  }
  const unchanged =
    existing &&
    existing.status === merged.status &&
    existing.totalCents === merged.totalCents &&
    existing.subtotalBaseCents === merged.subtotalBaseCents &&
    existing.feeCents === merged.feeCents &&
    existing.presentmentFeeMinor === merged.presentmentFeeMinor &&
    existing.fxRate === merged.fxRate &&
    existing.stripe?.chargeId === merged.stripe?.chargeId &&
    existing.stripe?.refundedCents === merged.stripe?.refundedCents &&
    existing.stripe?.settlement?.balanceTransactionId === merged.stripe?.settlement?.balanceTransactionId &&
    existing.stripe?.settlement?.balanceStatus === merged.stripe?.settlement?.balanceStatus &&
    existing.customer.fullName === merged.customer.fullName &&
    existing.customer.whatsapp === merged.customer.whatsapp;
  if (unchanged && !(merged.status === 'paid' && !existing?.fulfillment)) {
    // Già pagato (bonifico o lettura silenziosa) ma lo staff non è mai stato avvisato: l'avviso parte ora,
    // con le stesse regole di un pagamento normale. Al cliente non va nulla.
    if (existing.status === 'paid' && !existing.opsAlertAt && !opts.silentBackfill) {
      await onOrderPaid(existing, { silentBackfill: false });
    }
    return { orderId: merged.id, action: 'unchanged', becamePaid: false };
  }
  const saved = await saveOrder(merged, { allowLeavingPaid: leavingPaid });
  if (saved.status === 'paid') await onOrderPaid(saved, { silentBackfill: opts.silentBackfill || !becamePaid });
  return { orderId: saved.id, action: existing ? 'updated' : 'created', becamePaid };
}

/** Sessione del checkout del sito (ha già il suo ordine NLM-SP): la porta a pagato se serve. */
async function handleSiteSession(
  session: StripeCheckoutSessionLike,
  opts: { silentBackfill?: boolean },
): Promise<IngestOutcome | null> {
  const siteOrderId = session.client_reference_id || session.metadata?.order_id || '';
  if (!siteOrderId.startsWith('NLM-SP-')) return null;
  const existing = await getOrderById(siteOrderId);
  if (!existing) return { orderId: null, action: 'skipped', becamePaid: false };
  if (session.payment_status === 'paid' && existing.status !== 'paid') {
    const piId = typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id || null;
    await markOrderPaidIdempotently(existing.id, {
      stripeSessionId: session.id,
      stripePaymentIntentId: piId,
      silentBackfill: opts.silentBackfill,
    });
    return { orderId: existing.id, action: 'updated', becamePaid: true };
  }
  return { orderId: existing.id, action: 'site_order', becamePaid: false };
}

/**
 * Cliente di un servizio venduto a terzi: una sua pagina di pagamento su Stripe porta `crm=escludi`.
 * Rinnovi dell'abbonamento, fatture e link successivi non ereditano il segno, ma il cliente Stripe è lo stesso.
 * Chi compra una serata non arriva qui: i link del concierge e il checkout del sito non creano clienti Stripe.
 */
async function isExcludedStripeCustomer(customer: string | { id?: string } | null | undefined): Promise<boolean> {
  const id = idOf(customer);
  if (!id) return false;
  const sessions = await stripeGet<{ data?: Array<{ metadata?: Record<string, string> | null }> }>(
    `checkout/sessions?customer=${encodeURIComponent(id)}&limit=100`,
  );
  return (sessions?.data || []).some((s) => isCrmExcludedMetadata(s.metadata));
}

export async function ingestCheckoutSession(
  sessionOrId: StripeCheckoutSessionLike | string,
  opts: { silentBackfill?: boolean } = {},
): Promise<IngestOutcome> {
  const id = typeof sessionOrId === 'string' ? sessionOrId : sessionOrId.id;
  const session = await fetchExpandedCheckoutSession(id);
  if (!session) return { orderId: null, action: 'skipped', becamePaid: false };
  const site = await handleSiteSession(session, opts);
  if (site) return site;
  const fxToEur = await resolveFxToEurForStripe({ session });
  const fresh = buildExternalOrderFromStripe({ session, fxToEur });
  if (!fresh || (await isExcludedStripeCustomer(session.customer))) return { orderId: null, action: 'skipped', becamePaid: false };
  const outcome = await persistExternalOrder(fresh, opts);
  // Link creato da Luis in chiamata: il bot non lo conosce, quindi conferma email + WhatsApp parte da qui.
  if (outcome.becamePaid && outcome.orderId && !opts.silentBackfill && session.metadata?.canale === VOICE_PAY_CHANNEL) {
    await sendVoicePaidConfirmation(outcome.orderId).catch((error) => {
      console.error('[voice] paid confirmation failed', error instanceof Error ? error.name : 'unknown');
    });
  }
  return outcome;
}

/** PaymentIntent senza order_id: risale alla sessione di Checkout, altrimenti registra il solo PI (es. Invoice). */
export async function ingestPaymentIntent(
  piId: string,
  opts: { silentBackfill?: boolean } = {},
): Promise<IngestOutcome> {
  const pi = await stripeGet<StripePaymentIntentLike & { invoice?: string | null }>(
    `payment_intents/${encodeURIComponent(piId)}?expand[]=latest_charge.balance_transaction`,
  );
  if (!pi) return { orderId: null, action: 'skipped', becamePaid: false };
  if (pi.metadata?.order_id?.startsWith('NLM-SP-')) {
    return { orderId: pi.metadata.order_id, action: 'site_order', becamePaid: false };
  }
  const sessions = await stripeGet<{ data?: Array<{ id: string }> }>(
    `checkout/sessions?payment_intent=${encodeURIComponent(piId)}&limit=1`,
  );
  const sessionId = sessions?.data?.[0]?.id;
  if (sessionId) return ingestCheckoutSession(sessionId, opts);

  let invoiceSession: StripeCheckoutSessionLike | null = null;
  let excludedInvoice = false;
  if (pi.invoice && typeof pi.invoice === 'string') {
    try {
      const inv = await stripeGet<{
        id: string;
        number?: string | null;
        customer_name?: string | null;
        customer_email?: string | null;
        customer_phone?: string | null;
        currency?: string | null;
        amount_paid?: number;
        metadata?: Record<string, string> | null;
        subscription_details?: { metadata?: Record<string, string> | null } | null;
        lines?: { data?: Array<{ description?: string | null; amount?: number; quantity?: number | null }> };
      }>(`invoices/${encodeURIComponent(pi.invoice)}`);
      if (inv) {
        // Il metadata dell'abbonamento arriva sulla fattura, mai sul PaymentIntent.
        excludedInvoice = isCrmExcludedMetadata(inv.metadata) || isCrmExcludedMetadata(inv.subscription_details?.metadata);
        invoiceSession = {
          id: pi.id,
          created: pi.created,
          status: pi.status === 'succeeded' ? 'complete' : 'open',
          payment_status: pi.status === 'succeeded' ? 'paid' : 'unpaid',
          amount_total: inv.amount_paid || pi.amount_received || pi.amount || 0,
          currency: inv.currency || pi.currency || 'eur',
          customer_details: {
            name: inv.customer_name || null,
            email: inv.customer_email || null,
            phone: inv.customer_phone || null,
          },
          metadata: pi.metadata || null,
          payment_intent: pi,
          livemode: pi.livemode,
          line_items: {
            data: (inv.lines?.data || []).map((l) => ({
              description: l.description || (inv.number ? `Fattura ${inv.number}` : 'Fattura Stripe'),
              amount_total: l.amount || 0,
              quantity: l.quantity || 1,
            })),
          },
        };
      }
    } catch {
      // Chiave ristretta senza permesso Invoices: prosegue coi dati di PaymentIntent + latest_charge.
    }
  }

  if (excludedInvoice) return { orderId: null, action: 'skipped', becamePaid: false };
  const buildInput = invoiceSession ? { session: invoiceSession, paymentIntent: pi } : { paymentIntent: pi };
  const fxToEur = await resolveFxToEurForStripe(buildInput);
  const fresh = buildExternalOrderFromStripe({ ...buildInput, fxToEur });
  if (!fresh || (await isExcludedStripeCustomer(pi.customer))) return { orderId: null, action: 'skipped', becamePaid: false };
  return persistExternalOrder(fresh, opts);
}

export async function ingestCharge(
  charge: StripeChargeLike,
  opts: { silentBackfill?: boolean } = {},
): Promise<IngestOutcome> {
  if (!charge.payment_intent) return { orderId: null, action: 'skipped', becamePaid: false };
  return ingestPaymentIntent(charge.payment_intent, opts);
}

/** Payment Link senza nessuna sessione: link inviato e mai aperto, resta "in attesa". */
async function ingestUnopenedPaymentLink(
  link: StripePaymentLinkLike,
  opts: { silentBackfill?: boolean },
): Promise<IngestOutcome> {
  if (link.active === false) return { orderId: null, action: 'skipped', becamePaid: false };
  const sessions = await stripeGet<{ data?: Array<{ id: string }> }>(
    `checkout/sessions?payment_link=${encodeURIComponent(link.id)}&limit=1`,
  );
  if (sessions?.data?.length) return { orderId: null, action: 'skipped', becamePaid: false };
  const withLines = await stripeGet<{ data?: StripeLineItemLike[] }>(
    `payment_links/${encodeURIComponent(link.id)}/line_items?limit=20&expand[]=${encodeURIComponent('data.price.product')}`,
  );
  const linkLines = withLines?.data || [];
  const linkCurrency = (linkLines[0]?.currency || 'eur').toUpperCase();
  const fxToEur =
    linkCurrency === 'EUR' || Number(link.metadata?.eur_total_cents) > 0
      ? null
      : await historicalFxToEur(linkCurrency, new Date().toISOString().slice(0, 10)).catch(() => null);
  const fresh = buildExternalOrderFromStripe({
    paymentLink: { ...link, line_items: { data: linkLines } },
    fxToEur,
  });
  if (!fresh) return { orderId: null, action: 'skipped', becamePaid: false };
  return persistExternalOrder(fresh, opts);
}

export type StripeSalesSyncSummary = {
  ok: boolean;
  sessionsScanned: number;
  linksScanned: number;
  created: number;
  updated: number;
  becamePaid: number;
  purgedPreNov1Count: number;
  purgedOrphanCustomersCount: number;
  bySource: Record<string, number>;
  settlementsUpdated?: number;
  payoutsIndexed?: number;
  payoutReadPermitted?: boolean;
  errors: number;
  nextCursor: string | null;
  error?: string;
};

/**
 * Sincronizza tutte le sessioni di Checkout (pagate, aperte, scadute) e i Payment Link Concierge
 * dal 1 novembre 2026 in poi, eliminando eventuali residui pre-1-novembre.
 */
export async function syncAllStripeSales(opts: {
  silentBackfill?: boolean;
  maxPages?: number;
  startingAfter?: string | null;
  includePaymentLinks?: boolean;
} = {}): Promise<StripeSalesSyncSummary> {
  const summary: StripeSalesSyncSummary = {
    ok: true,
    sessionsScanned: 0,
    linksScanned: 0,
    created: 0,
    updated: 0,
    becamePaid: 0,
    purgedPreNov1Count: 0,
    purgedOrphanCustomersCount: 0,
    bySource: {},
    errors: 0,
    nextCursor: null,
  };
  const count = async (outcome: IngestOutcome) => {
    if (outcome.action === 'created') summary.created += 1;
    if (outcome.action === 'updated') summary.updated += 1;
    if (outcome.becamePaid) summary.becamePaid += 1;
    if (outcome.orderId && (outcome.action === 'created' || outcome.action === 'updated' || outcome.action === 'unchanged')) {
      const order = await getOrderById(outcome.orderId);
      const key = order?.salesSource || 'website_checkout';
      summary.bySource[key] = (summary.bySource[key] || 0) + 1;
    }
  };

  try {
    if (!opts.startingAfter) {
      const purged = await purgePreNov1OrdersFromStore();
      summary.purgedPreNov1Count = purged.deletedOrderIds.length;
      if (purged.purgedOrders.length > 0) {
        const carts = await listAllCartDrafts(500);
        const orphanCustomers = await purgeOrphanPreNov1CustomerProfiles(
          purged.purgedOrders,
          purged.remainingSummaries,
          carts,
        );
        summary.purgedOrphanCustomersCount = orphanCustomers.length;
      }
    }

    const seenPaymentIntents = new Set<string>();
    const sessionCreatedFloor = NLM_CRM_MIN_ORDER_UNIX - 7 * 86_400;
    let cursor = opts.startingAfter || null;
    const maxPages = Math.max(1, Math.min(20, opts.maxPages ?? 3));
    for (let page = 0; page < maxPages; page += 1) {
      const list = await stripeGet<{ data?: StripeCheckoutSessionLike[]; has_more?: boolean }>(
        `checkout/sessions?limit=100&created[gte]=${sessionCreatedFloor}${cursor ? `&starting_after=${encodeURIComponent(cursor)}` : ''}`,
      );
      const items = list?.data || [];
      summary.sessionsScanned += items.length;
      for (const s of items) {
        const piId = typeof s.payment_intent === 'string' ? s.payment_intent : s.payment_intent?.id;
        if (piId) seenPaymentIntents.add(piId);
      }
      await mapWithConcurrency(items, 5, async (s) => {
        try {
          await count(await ingestCheckoutSession(s.id, opts));
        } catch {
          summary.errors += 1;
        }
      });
      cursor = items.length ? items[items.length - 1].id : null;
      summary.nextCursor = list?.has_more ? cursor : null;
      if (!list?.has_more) break;
    }

    if (opts.includePaymentLinks !== false && !opts.startingAfter) {
      // Tutte le pagine dei link (prima solo i primi 100): massimo 10 pagine.
      let linkCursor: string | null = null;
      for (let linkPage = 0; linkPage < 10; linkPage += 1) {
        const links: { data?: StripePaymentLinkLike[]; has_more?: boolean } | null = await stripeGet<{
          data?: StripePaymentLinkLike[];
          has_more?: boolean;
        }>(`payment_links?limit=100${linkCursor ? `&starting_after=${encodeURIComponent(linkCursor)}` : ''}`);
        const linkItems: StripePaymentLinkLike[] = links?.data || [];
        for (const link of linkItems) {
          if (!link.metadata?.whatsapp || link.active === false) continue;
          summary.linksScanned += 1;
          try {
            await count(await ingestUnopenedPaymentLink(link, opts));
          } catch {
            summary.errors += 1;
          }
        }
        if (!links?.has_more || linkItems.length === 0) break;
        linkCursor = linkItems[linkItems.length - 1].id;
      }

      // Cattura anche PaymentIntent diretti o da Invoice privi di CheckoutSession e privi di NLM-SP order_id dal 1 nov 2026
      try {
        let piCursor: string | null = null;
        for (let piPage = 0; piPage < 5; piPage += 1) {
          const piList: { data?: StripePaymentIntentLike[]; has_more?: boolean } | null =
            await stripeGet<{ data?: StripePaymentIntentLike[]; has_more?: boolean }>(
              `payment_intents?limit=100&created[gte]=${NLM_CRM_MIN_ORDER_UNIX}${piCursor ? `&starting_after=${encodeURIComponent(piCursor)}` : ''}`,
            );
          const pageItems: StripePaymentIntentLike[] = piList?.data || [];
          const standalonePis = pageItems.filter(
            (pi) =>
              pi.id &&
              (!pi.created || pi.created >= NLM_CRM_MIN_ORDER_UNIX) &&
              !seenPaymentIntents.has(pi.id) &&
              !pi.metadata?.order_id?.startsWith('NLM-SP-') &&
              (pi.status === 'succeeded' || Boolean(pi.last_payment_error)),
          );
          await mapWithConcurrency(standalonePis, 4, async (pi) => {
            try {
              await count(await ingestPaymentIntent(pi.id, opts));
            } catch {
              summary.errors += 1;
            }
          });
          if (!piList?.has_more || pageItems.length === 0) break;
          piCursor = pageItems[pageItems.length - 1].id;
        }
      } catch {
        // se la chiave non ha accesso alla lista PI, le sessioni e i webhook coprono il resto
      }

      const settlementSync = await syncStripeSettlementsAndPayouts().catch(() => null);
      if (settlementSync) {
        summary.settlementsUpdated = settlementSync.ordersUpdated;
        summary.payoutsIndexed = settlementSync.payoutsIndexed;
        summary.payoutReadPermitted = settlementSync.payoutReadPermitted;
      }
    }
  } catch (err) {
    summary.ok = false;
    summary.error = (err instanceof Error ? err.message : String(err)).slice(0, 160).replace(/stripe/gi, 'gateway');
  }
  return summary;
}
