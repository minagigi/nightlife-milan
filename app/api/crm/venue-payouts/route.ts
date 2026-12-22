import { privateJson, requireCrmApiAccess } from '@/lib/crmApiAuth';
import {
  buildCustomer360List,
  isLeadStage,
  listCustomerIndex,
  loadNoMergeTokens,
  readCustomerProfile,
  updateCustomerProfile,
  type LeadStage,
} from '@/lib/crmCustomer360';
import {
  effectiveFulfillmentStatus,
  effectiveOrderAgencyFeeCents,
  isFeeLedgerEligibleOrder,
  isReservationOnlyOrder,
  orderEventDate,
  resolveOrderFeeEarnings,
  resolveOrderVenuePayout,
  summarizeFeeEarnings,
  summarizeVenuePayouts,
} from '@/lib/crmFulfillment';
import { customerIdForOrder } from '@/lib/crmIdentity';
import { promoteToPurchasedAfterVenuePaid } from '@/lib/crmOperations';
import {
  getOrderById,
  listAllCartDrafts,
  listAllOrdersStrict,
  readStripePayoutsSnapshot,
  saveOrder,
} from '@/lib/single-pass/store';
import type {
  OrderFulfillmentStatus,
  OrderFulfillmentWorkMode,
  SinglePassOrder,
  VenuePayoutStatus,
} from '@/lib/single-pass/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const VALID_FULFILLMENT_STATUSES = new Set<OrderFulfillmentStatus>([
  'da_acquistare',
  'acquistato_da_inviare',
  'inviato_cliente',
  'prenotazione_confermata',
  'rifiutata_location',
  'non_richiesto',
  'annullato',
  'completato_storico',
]);

const VALID_WORK_MODES = new Set<OrderFulfillmentWorkMode>(['solo_prenotazione', 'acquisto_completo']);
const VALID_VENUE_STATUSES = new Set<VenuePayoutStatus>(['to_pay', 'paid', 'not_applicable']);

export async function GET(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating: false });
  if (denied) return denied;

  const [allOrders, allCarts, customerIndex, noMergeTokens, payoutsSnapshot] = await Promise.all([
    listAllOrdersStrict(1000),
    listAllCartDrafts(500),
    listCustomerIndex(),
    loadNoMergeTokens(),
    readStripePayoutsSnapshot().catch(() => null),
  ]);

  const customers360 = buildCustomer360List(allOrders, allCarts, customerIndex, new Date(), noMergeTokens);
  const customerByOrderId = new Map<string, (typeof customers360)[number]>();
  for (const c of customers360) {
    for (const o of c.orders) customerByOrderId.set(o.id, c);
  }

  const paidOrders = allOrders.filter((o) => o.status === 'paid');
  const summary = summarizeVenuePayouts(paidOrders);
  const feeSummary = summarizeFeeEarnings(allOrders, payoutsSnapshot);

  const detailedOrders = await Promise.all(
    paidOrders.map(async (o) => {
      const c360 = customerByOrderId.get(o.id);
      const custId = c360?.id || customerIdForOrder(o);
      const profile = await readCustomerProfile(custId).catch(() => null);
      const vp = resolveOrderVenuePayout(o);
      const fe = resolveOrderFeeEarnings(o, payoutsSnapshot);
      const { order: _omittedOrder, ...feeEarningsClean } = fe;
      return {
        id: o.id,
        customerId: custId,
        paidAt: o.paidAt,
        createdAt: o.createdAt,
        salesSource: o.salesSource || 'website_checkout',
        eventDate: orderEventDate(o),
        customer: o.customer,
        totalCents: o.totalCents,
        subtotalBaseCents: o.subtotalBaseCents,
        feeCents: o.feeCents,
        feeIncludedInLineItems: Boolean(o.feeIncludedInLineItems),
        accountingEditedAt: o.accountingEditedAt || null,
        effectiveAgencyFeeCents: effectiveOrderAgencyFeeCents(o),
        feeEarnings: feeEarningsClean,
        items: o.items,
        operational: o.operational || null,
        fulfillment: o.fulfillment || null,
        stripeMetadata: o.stripe?.metadata || null,
        effectiveFulfillmentStatus: effectiveFulfillmentStatus(o),
        isReservationOnly: isReservationOnlyOrder(o),
        venuePayout: vp,
        leadStage: c360?.leadStage || profile?.leadStage || null,
        profileTags: c360?.profile?.tags || profile?.tags || [],
        profileNotesCount: profile?.notes?.length || 0,
        recentActivity: (profile?.activity || []).slice(0, 5),
      };
    }),
  );

  const refundedFeeOrders = allOrders
    .filter((o) => o.status !== 'paid' && isFeeLedgerEligibleOrder(o))
    .map((o) => {
      const { order: _omitted, ...clean } = resolveOrderFeeEarnings(o, payoutsSnapshot);
      return clean;
    });

  return privateJson(
    {
      ok: true,
      paidOrdersCount: paidOrders.length,
      paidGrossCents: paidOrders.reduce((s, o) => s + o.totalCents, 0),
      totalVenueCents: summary.totalVenueCents,
      totalAgencyFeeCents: paidOrders.reduce((s, o) => s + effectiveOrderAgencyFeeCents(o), 0),
      totalGrossAgencyFeeEurCents: feeSummary.totalGrossAgencyFeeEurCents,
      totalStripeFeeEurCents: feeSummary.totalStripeFeeEurCents,
      totalNetAgencyFeeEurCents: feeSummary.totalNetAgencyFeeEurCents,
      feeEarningsSummary: {
        ordersCount: feeSummary.ordersCount,
        reservationsOnlyCount: feeSummary.reservationsOnlyCount,
        fullOrdersCount: feeSummary.fullOrdersCount,
        refundedWithFeeCount: feeSummary.refundedWithFeeCount,
        syncedStripeOrdersCount: feeSummary.syncedStripeOrdersCount,
        pendingSyncOrdersCount: feeSummary.pendingSyncOrdersCount,
        totalCustomerPaidEurCents: feeSummary.totalCustomerPaidEurCents,
        totalVenueShareEurCents: feeSummary.totalVenueShareEurCents,
        totalGrossAgencyFeeEurCents: feeSummary.totalGrossAgencyFeeEurCents,
        totalStripeFeeEurCents: feeSummary.totalStripeFeeEurCents,
        totalNetAgencyFeeEurCents: feeSummary.totalNetAgencyFeeEurCents,
        payoutReadPermitted: feeSummary.payoutReadPermitted,
        scheduleDescription: feeSummary.scheduleDescription,
        byCurrencySettlement: feeSummary.byCurrencySettlement,
        payoutBatches: feeSummary.payoutBatches,
        stripePayoutCosts: feeSummary.stripePayoutCosts,
        stripePayoutCostsEurCents: feeSummary.stripePayoutCostsEurCents,
        totalNetAfterPayoutCostsEurCents: feeSummary.totalNetAfterPayoutCostsEurCents,
      },
      refundedFeeOrders,
      summary: {
        toPayCount: summary.toPayCount,
        toPayCents: summary.toPayCents,
        paidCount: summary.paidCount,
        paidCents: summary.paidCents,
        notApplicablePaidCount: summary.notApplicablePaidCount,
        totalVenueCents: summary.totalVenueCents,
        venuesToPayCount: summary.venuesToPayCount,
        byVenue: summary.byVenue,
      },
      orders: detailedOrders,
    },
    200,
  );
}

type AccountingPatchBody = {
  orderId?: string;
  /** Quota base di spettanza del locale in centesimi EUR (il resto rispetto a totalCents diventa feeCents). */
  subtotalBaseCents?: number;
  /** Costo vivo esplicito verso il locale in centesimi EUR (null per rimuoverlo). */
  supplierCostCents?: number | null;
  workMode?: OrderFulfillmentWorkMode;
  fulfillmentStatus?: OrderFulfillmentStatus;
  venuePayoutStatus?: VenuePayoutStatus;
  venuePaidAt?: string | null;
  venuePayoutNote?: string;
  operatorNotes?: string;
  confirmedDoneAt?: string | null;
  leadStage?: LeadStage;
  activityNote?: string;
};

export async function POST(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: true, mutating: true });
  if (denied) return denied;

  let body: AccountingPatchBody;
  try {
    body = (await request.json()) as AccountingPatchBody;
  } catch {
    return privateJson({ ok: false, error: 'INVALID_JSON' }, 400);
  }

  const orderId = String(body.orderId || '').trim();
  if (!orderId) return privateJson({ ok: false, error: 'MISSING_ORDER_ID' }, 400);

  const existing = await getOrderById(orderId);
  if (!existing) return privateJson({ ok: false, error: 'ORDER_NOT_FOUND' }, 404);
  if (existing.status !== 'paid') {
    return privateJson({ ok: false, error: 'ORDER_NOT_PAID' }, 409);
  }

  const nowIso = new Date().toISOString();
  let nextOrder: SinglePassOrder = { ...existing };

  if (typeof body.subtotalBaseCents === 'number' && Number.isFinite(body.subtotalBaseCents) && body.subtotalBaseCents >= 0) {
    const cleanBase = Math.min(existing.totalCents, Math.max(0, Math.round(body.subtotalBaseCents)));
    const cleanFee = Math.max(0, existing.totalCents - cleanBase);
    const cleanFeeRate = cleanBase > 0 ? Math.round((cleanFee / cleanBase) * 100) / 100 : 0;

    // Riallinea anche le righe dell'ordine così la Scheda 360 ed export CSV mostrano la stessa ripartizione esatta
    let nextItems = existing.items;
    if (existing.items.length === 1) {
      const it = existing.items[0];
      const qty = Math.max(1, it.quantity || 1);
      nextItems = [
        {
          ...it,
          unitBaseCents: Math.round(cleanBase / qty),
          unitFeeCents: Math.round(cleanFee / qty),
          unitTotalCents: Math.round(existing.totalCents / qty),
          lineBaseCents: cleanBase,
          lineFeeCents: cleanFee,
          lineTotalCents: existing.totalCents,
          feeRate: cleanFeeRate,
        },
      ];
    }

    nextOrder = {
      ...nextOrder,
      items: nextItems,
      subtotalBaseCents: cleanBase,
      feeCents: cleanFee,
      feeRate: cleanFeeRate,
      feeIncludedInLineItems: false,
      accountingEditedAt: nowIso,
    };
  }

  const prevF = existing.fulfillment;
  const nextFulfillmentStatus: OrderFulfillmentStatus =
    body.fulfillmentStatus && VALID_FULFILLMENT_STATUSES.has(body.fulfillmentStatus)
      ? body.fulfillmentStatus
      : prevF?.status || effectiveFulfillmentStatus(existing) || 'da_acquistare';

  const nextWorkMode: OrderFulfillmentWorkMode | undefined =
    body.workMode && VALID_WORK_MODES.has(body.workMode) ? body.workMode : prevF?.workMode;

  const nextSupplierCost: number | null | undefined =
    body.supplierCostCents !== undefined
      ? body.supplierCostCents === null
        ? null
        : Math.max(0, Math.round(Number(body.supplierCostCents)))
      : prevF?.supplierCostCents;

  const nextVenueStatus: VenuePayoutStatus | undefined =
    body.venuePayoutStatus && VALID_VENUE_STATUSES.has(body.venuePayoutStatus)
      ? body.venuePayoutStatus
      : prevF?.venuePayoutStatus;

  const nextVenuePaidAt: string | null =
    body.venuePaidAt !== undefined
      ? body.venuePaidAt
      : nextVenueStatus === 'paid'
        ? prevF?.venuePaidAt || prevF?.purchasedAt || nowIso
        : nextVenueStatus === 'to_pay' || nextVenueStatus === 'not_applicable'
          ? null
          : prevF?.venuePaidAt ?? null;

  nextOrder = {
    ...nextOrder,
    fulfillment: {
      ...(prevF || {}),
      status: nextFulfillmentStatus,
      ...(nextWorkMode ? { workMode: nextWorkMode } : {}),
      ...(nextSupplierCost !== undefined ? { supplierCostCents: nextSupplierCost } : {}),
      ...(nextVenueStatus ? { venuePayoutStatus: nextVenueStatus } : {}),
      venuePaidAt: nextVenuePaidAt,
      ...(body.venuePayoutNote !== undefined
        ? { venuePayoutNote: String(body.venuePayoutNote).trim().slice(0, 200) }
        : {}),
      ...(body.operatorNotes !== undefined
        ? { operatorNotes: String(body.operatorNotes).trim().slice(0, 2000) }
        : {}),
      ...(nextFulfillmentStatus === 'prenotazione_confermata'
        ? { confirmedDoneAt: body.confirmedDoneAt || prevF?.confirmedDoneAt || nowIso }
        : {}),
      updatedAt: nowIso,
    },
    updatedAt: nowIso,
  };

  // Salva l'ordine senza inviare email/WhatsApp al cliente finale (rettifica contabile / amministrativa silenziosa);
  // unica eccezione più sotto: il locale segnato pagato rende il biglietto acquistato.
  const saved = await saveOrder(nextOrder);
  const custId = customerIdForOrder(saved);

  if ((body.leadStage && isLeadStage(body.leadStage)) || body.activityNote) {
    await updateCustomerProfile(custId, (p) => {
      if (body.leadStage && isLeadStage(body.leadStage)) {
        p.leadStage = body.leadStage;
        p.leadStageUpdatedAt = nowIso;
      }
      if (body.activityNote) {
        p.activity.unshift({
          at: nowIso,
          kind: 'pagamento_locale',
          text: String(body.activityNote).trim().slice(0, 300),
          orderId: saved.id,
        });
      }
    });
  }

  // Pagato al locale = biglietto acquistato (Luigi, 17 dic 2026): se l'operatore segna il locale
  // pagato e non ha scelto lui uno stato biglietto, l'ordine ancora «da acquistare» passa ad
  // «acquistato, da inviare» e parte la conferma automatica al cliente.
  let finalOrder = saved;
  if (
    body.venuePayoutStatus === 'paid' &&
    prevF?.venuePayoutStatus !== 'paid' &&
    !(body.fulfillmentStatus && VALID_FULFILLMENT_STATUSES.has(body.fulfillmentStatus))
  ) {
    finalOrder = (await promoteToPurchasedAfterVenuePaid(custId, saved.id)) || saved;
  }

  return privateJson(
    {
      ok: true,
      orderId: saved.id,
      subtotalBaseCents: saved.subtotalBaseCents,
      feeCents: saved.feeCents,
      totalCents: saved.totalCents,
      fulfillment: finalOrder.fulfillment,
      isReservationOnly: isReservationOnlyOrder(finalOrder),
      venuePayout: resolveOrderVenuePayout(finalOrder),
      effectiveAgencyFeeCents: effectiveOrderAgencyFeeCents(saved),
    },
    200,
  );
}
