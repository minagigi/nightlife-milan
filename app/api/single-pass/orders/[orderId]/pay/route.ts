import { isBlockedEmailRecipient } from '@/lib/emailTransport';
import { checkOriginOrReject, jsonError, jsonOk } from '@/lib/single-pass/apiHelpers';
import {
  applySessionCookie,
  createSessionToken,
  readSessionFromRequest,
  sessionOwnsOrder,
  verifyOrderResumeToken,
} from '@/lib/single-pass/auth';
import { isSoldOutSinglePassVenue } from '@/lib/capodanno/soldOutPricesVisibleNye';
import {
  isCheckoutItemAllowed,
  isSinglePassStorefrontPath,
  resolveCatalogSku,
} from '@/lib/single-pass/catalog';
import { CURRENT_TERMS_VERSION } from '@/lib/single-pass/mandateCopy35';
import { getOrderById, saveOrder } from '@/lib/single-pass/store';
import {
  PUBLIC_PAYMENT_PUBLISHABLE_KEY,
  createEmbeddedPaymentIntentForOrder,
} from '@/lib/single-pass/stripe';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(
  request: Request,
  context: { params: Promise<{ orderId: string }> },
) {
  const originReject = checkOriginOrReject(request);
  if (originReject) return originReject;

  const { orderId } = await context.params;
  const order = await getOrderById(orderId);
  if (!order) {
    return jsonError('Order not found', 'ORDER_NOT_FOUND', 404);
  }

  let resumeToken = '';
  let acceptedTermsBody: boolean | undefined;
  let termsVersionBody: string | undefined;
  try {
    const body = (await request.json().catch(() => null)) as {
      resumeToken?: string;
      acceptedTerms?: boolean;
      termsVersion?: string;
    } | null;
    if (body && typeof body.resumeToken === 'string') {
      resumeToken = body.resumeToken.trim();
    }
    if (body && typeof body.acceptedTerms === 'boolean') {
      acceptedTermsBody = body.acceptedTerms;
    }
    if (body && typeof body.termsVersion === 'string') {
      termsVersionBody = body.termsVersion.trim();
    }
  } catch {
    // Empty body allowed when authenticated via session cookie
  }

  const session = readSessionFromRequest(request);
  const ownsSession = sessionOwnsOrder(session, order);
  const validResumeToken = verifyOrderResumeToken(resumeToken, order.id, order.customer.email);

  if (!ownsSession && !validResumeToken) {
    return jsonError('Authentication required', 'UNAUTHORIZED', session ? 403 : 401);
  }

  if (order.status === 'paid') {
    return jsonOk({
      orderId: order.id,
      status: order.status,
      clientSecret: null,
      termsAccepted: Boolean(order.termsAcceptedAt && order.termsVersion === CURRENT_TERMS_VERSION),
      termsAcceptedAt: order.termsAcceptedAt || null,
      termsVersion: order.termsVersion || null,
    });
  }

  if (acceptedTermsBody !== undefined) {
    if (
      acceptedTermsBody !== true ||
      (termsVersionBody && termsVersionBody !== CURRENT_TERMS_VERSION)
    ) {
      return jsonError(
        'Purchase mandate and Terms & Conditions acceptance is required',
        'TERMS_REQUIRED',
        400,
      );
    }
    order.termsAcceptedAt = new Date().toISOString();
    order.termsVersion = CURRENT_TERMS_VERSION;
  }

  for (const item of order.items) {
    // Riapertura solo-WhatsApp (21 dic 2026): un vecchio ordine rimasto aperto non si paga dal checkout, passa dal Concierge WhatsApp.
    if (isSoldOutSinglePassVenue(item.venueId)) {
      return jsonError(
        `Booked via WhatsApp Concierge (+39 351 912 7047): ${item.skuId}`,
        'VENUE_DIRECT_CHECKOUT_DISABLED',
        409,
      );
    }
    const effectiveChannel: 'single-pass' | 'venue' =
      item.channel === 'single-pass' ||
      (!item.channel && isSinglePassStorefrontPath(item.addedFromPath))
        ? 'single-pass'
        : 'venue';
    const allowedCheck = isCheckoutItemAllowed({ venueId: item.venueId }, effectiveChannel);
    if (!allowedCheck.ok) {
      return jsonError(allowedCheck.message, allowedCheck.code, 400);
    }
    if (item.skuId.startsWith('xceed:') && !resolveCatalogSku(item.skuId)) {
      return jsonError(
        'This event is booked exclusively via official Xceed or WhatsApp Concierge (+39 351 912 7047).',
        'VENUE_BOOKING_EXTERNAL_ONLY',
        400,
      );
    }
  }

  try {
    const pi = await createEmbeddedPaymentIntentForOrder(order);
    if (!pi) {
      return jsonError(
        'Online payment gateway is being finalized. Contact WhatsApp +39 351 912 7047 or retry shortly.',
        'PAYMENT_SESSION_ERROR',
        503,
      );
    }

    const nextSubtotalMinor =
      pi.currencyUsed === 'EUR' ? order.subtotalBaseCents : order.presentmentSubtotalMinor;
    const nextFeeMinor = pi.currencyUsed === 'EUR' ? order.feeCents : order.presentmentFeeMinor;
    const nextFxRate = pi.currencyUsed === 'EUR' ? 1 : order.fxRate || 1;

    const preservedStatus =
      order.status === 'payment_failed' ? 'payment_failed' : 'awaiting_payment';

    await saveOrder({
      ...order,
      status: preservedStatus,
      stripePaymentIntentId: pi.paymentIntentId,
      presentmentCurrency: pi.currencyUsed,
      presentmentSubtotalMinor: nextSubtotalMinor,
      presentmentFeeMinor: nextFeeMinor,
      presentmentTotalMinor: pi.amountMinorUsed,
      fxRate: nextFxRate,
      updatedAt: new Date().toISOString(),
    });

    const termsAccepted = Boolean(
      order.termsAcceptedAt && order.termsVersion === CURRENT_TERMS_VERSION,
    );

    const response = jsonOk({
      orderId: order.id,
      status: preservedStatus,
      clientSecret: pi.clientSecret,
      publishableKey: PUBLIC_PAYMENT_PUBLISHABLE_KEY,
      subtotalBaseCents: order.subtotalBaseCents,
      feeCents: order.feeCents,
      feeRate: order.feeRate,
      totalEurCents: order.totalCents,
      presentmentCurrency: pi.currencyUsed,
      presentmentSubtotalMinor: nextSubtotalMinor,
      presentmentFeeMinor: nextFeeMinor,
      presentmentTotalMinor: pi.amountMinorUsed,
      fxRate: nextFxRate,
      termsAccepted,
      termsAcceptedAt: order.termsAcceptedAt || null,
      termsVersion: order.termsVersion || null,
      items: order.items,
      customer: {
        fullName: order.customer.fullName,
        email: isBlockedEmailRecipient(order.customer.email) ? '' : order.customer.email,
        whatsapp: order.customer.whatsapp,
      },
    });
    if (validResumeToken && !ownsSession) {
      applySessionCookie(response, createSessionToken(order.customer.email, order.memberId, undefined, { orderId: order.id }));
    }
    return response;
  } catch (error) {
    const msg = (error instanceof Error ? error.message : String(error)).replace(/stripe/gi, 'payment gateway');
    return jsonError(`Payment initialization error: ${msg}`, 'PAYMENT_SESSION_ERROR', 502);
  }
}
