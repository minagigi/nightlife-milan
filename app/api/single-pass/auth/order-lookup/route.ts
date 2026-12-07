import { checkOriginOrReject, isValidEmail, jsonError, jsonOk } from '@/lib/single-pass/apiHelpers';
import { applySessionCookie, createSessionToken } from '@/lib/single-pass/auth';
import { getOrderById, normalizeEmail } from '@/lib/single-pass/store';
import { clientIpFromRequest } from '@/lib/clientIp';
import { createFailureThrottle } from '@/lib/failureThrottle';

// Il codice ordine ha una parte casuale corta: senza limite si potrebbe
// indovinare provando in serie. 10 errori ogni 15 minuti per connessione,
// 500 in totale.
const lookupThrottle = createFailureThrottle({
  name: 'order-lookup',
  prefix: 'crm/v1/auth-throttle/order-lookup/',
  windowMs: 15 * 60 * 1000,
  maxPerKey: 10,
  maxGlobal: 500,
});

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const originReject = checkOriginOrReject(request);
  if (originReject) return originReject;

  let body: { email?: string; orderId?: string };
  try {
    body = (await request.json()) as { email?: string; orderId?: string };
  } catch {
    return jsonError('Invalid JSON payload', 'INVALID_JSON', 400);
  }

  const email = normalizeEmail(String(body.email || ''));
  const orderId = String(body.orderId || '').trim().toUpperCase();

  if (!isValidEmail(email) || !orderId) {
    return jsonError('Provide both email and order reference (NLM-SP-...)', 'INVALID_CREDENTIALS', 400);
  }

  const clientIp = clientIpFromRequest(request);
  if (await lookupThrottle.isBlocked(clientIp)) {
    return jsonError('Too many attempts, try again in 15 minutes', 'TOO_MANY_ATTEMPTS', 429);
  }

  const order = await getOrderById(orderId);
  if (!order || normalizeEmail(order.customer.email) !== email) {
    await lookupThrottle.recordFailure(clientIp);
    return jsonError('Order not found for this email address', 'ORDER_NOT_FOUND', 404);
  }

  const token = createSessionToken(order.customer.email, order.memberId, undefined, { orderId: order.id });
  const response = jsonOk({
    orderId: order.id,
    email: order.customer.email,
  });
  applySessionCookie(response, token);
  return response;
}
