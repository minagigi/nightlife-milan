import { jsonError, jsonOk } from '@/lib/single-pass/apiHelpers';
import {
  getOrderById,
  recordOrderPaymentFailure,
  saveOrder,
} from '@/lib/single-pass/store';
import {
  markOrderPaidIdempotently,
  resolveStripeCredentials,
  verifyStripeWebhookSignature,
} from '@/lib/single-pass/stripe';
import {
  ingestCharge,
  ingestCheckoutSession,
  ingestPaymentIntent,
} from '@/lib/single-pass/stripeExternalSync';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

type GatewayWebhookEvent = {
  id?: string;
  type?: string;
  data?: {
    object?: {
      id?: string;
      object?: string;
      status: string;
      payment_status?: string;
      refunded?: boolean;
      amount?: number;
      amount_refunded?: number;
      client_reference_id?: string | null;
      payment_intent?: string | { id?: string } | null;
      metadata?: Record<string, string>;
      last_payment_error?: {
        code?: string;
        decline_code?: string;
        type?: string;
        message?: string;
      } | null;
    };
  };
};

const EXTERNAL_EVENT_TYPES = new Set([
  'checkout.session.completed',
  'checkout.session.async_payment_succeeded',
  'checkout.session.async_payment_failed',
  'checkout.session.expired',
  'payment_intent.succeeded',
  'payment_intent.payment_failed',
  'payment_intent.canceled',
  'charge.succeeded',
  'charge.refunded',
  'invoice.paid',
]);

/**
 * Vendite senza ordine del sito (link Concierge WhatsApp, Payment Link, altri incassi):
 * prima venivano scartate, ora si leggono da Stripe e si registrano nel CRM.
 */
async function handleExternalStripeEvent(event: GatewayWebhookEvent): Promise<void> {
  const type = event.type || '';
  const obj = (event.data?.object || {}) as Record<string, unknown> & { id?: string };
  if (!obj.id || !EXTERNAL_EVENT_TYPES.has(type)) return;
  if (type.startsWith('checkout.session.')) {
    await ingestCheckoutSession(obj.id);
  } else if (type.startsWith('payment_intent.')) {
    await ingestPaymentIntent(obj.id);
  } else if (type.startsWith('charge.')) {
    await ingestCharge(obj as unknown as Parameters<typeof ingestCharge>[0]);
  } else if (type === 'invoice.paid') {
    const pi = obj.payment_intent;
    const piId = typeof pi === 'string' ? pi : (pi as { id?: string } | null)?.id;
    if (piId) await ingestPaymentIntent(piId);
  }
}

export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get('stripe-signature');
  const creds = await resolveStripeCredentials();

  if (!creds?.webhookSecret) {
    return jsonError('Webhook secret not configured', 'UNAUTHORIZED', 503);
  }

  if (!verifyStripeWebhookSignature(rawBody, signature, creds.webhookSecret)) {
    return jsonError('Invalid webhook signature', 'UNAUTHORIZED', 400);
  }

  let event: GatewayWebhookEvent;
  try {
    event = JSON.parse(rawBody) as GatewayWebhookEvent;
  } catch {
    return jsonError('Invalid webhook JSON', 'INVALID_JSON', 400);
  }

  const obj = event.data?.object;
  const orderId = obj?.client_reference_id || obj?.metadata?.order_id || '';
  const siteOrder = orderId ? await getOrderById(orderId) : null;

  if (!siteOrder) {
    // Ordini del sito cancellati (test) restano ignorati come prima; tutto il resto entra nel CRM.
    if (!orderId.startsWith('NLM-SP-')) {
      try {
        await handleExternalStripeEvent(event);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        return jsonError(`External sale sync failed: ${message.slice(0, 120)}`, 'INTERNAL_ERROR', 500);
      }
    }
    return jsonOk({ received: true, eventType: event.type || 'unknown' });
  }

  if (event.type === 'payment_intent.succeeded') {
    await markOrderPaidIdempotently(orderId, {
      stripePaymentIntentId: obj?.id || null,
    });
  } else if (event.type === 'payment_intent.payment_failed') {
    const err = obj?.last_payment_error;
    await recordOrderPaymentFailure(orderId, {
      code: err?.code,
      declineCode: err?.decline_code,
      type: err?.type,
      message: err?.message || 'Card payment declined',
      paymentIntentId: obj?.id || null,
      source: 'webhook',
    });
  } else if (event.type === 'payment_intent.canceled') {
    if (siteOrder.status === 'awaiting_payment') {
      await saveOrder({
        ...siteOrder,
        status: 'cancelled',
        updatedAt: new Date().toISOString(),
      });
    }
  } else if (
    event.type === 'checkout.session.completed' ||
    event.type === 'checkout.session.async_payment_succeeded'
  ) {
    if (obj?.payment_status === 'paid' || event.type === 'checkout.session.async_payment_succeeded') {
      const piId =
        typeof obj?.payment_intent === 'string'
          ? obj.payment_intent
          : obj?.payment_intent?.id || null;
      await markOrderPaidIdempotently(orderId, {
        stripeSessionId: obj?.id || null,
        stripePaymentIntentId: piId,
      });
    }
  } else if (event.type === 'checkout.session.expired') {
    if (siteOrder.status === 'awaiting_payment') {
      await saveOrder({
        ...siteOrder,
        status: 'expired',
        updatedAt: new Date().toISOString(),
      });
    }
  } else if (event.type === 'charge.refunded' && obj?.refunded) {
    const latest = (await getOrderById(orderId)) || siteOrder;
    const nowIso = new Date().toISOString();
    const prevFulfillment = latest.fulfillment;
    await saveOrder(
      {
        ...latest,
        status: 'cancelled',
        stripe: {
          ...latest.stripe,
          chargeId: obj.id || latest.stripe?.chargeId || null,
          refundedCents: latest.totalCents,
          refundedAt: latest.stripe?.refundedAt || nowIso,
        },
        fulfillment: {
          ...(prevFulfillment || { updatedAt: nowIso }),
          status: prevFulfillment?.status === 'rifiutata_location' ? 'rifiutata_location' : 'annullato',
          updatedAt: nowIso,
        },
        updatedAt: nowIso,
      },
      { allowLeavingPaid: true },
    );
  }

  return jsonOk({ received: true, eventType: event.type || 'unknown' });
}
