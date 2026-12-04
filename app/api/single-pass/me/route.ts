import { toCustomerFacingOrder } from '@/lib/crmDocuments';
import { jsonError, jsonOk } from '@/lib/single-pass/apiHelpers';
import { readSessionFromRequest, sessionOwnsOrder } from '@/lib/single-pass/auth';
import { getMemberByEmail, getOrderById, getOrdersForMember } from '@/lib/single-pass/store';
import { getStripeCredentialStatus } from '@/lib/single-pass/stripe';
import type { SinglePassOrder } from '@/lib/single-pass/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const session = readSessionFromRequest(request);
  if (!session) {
    return jsonError('Not signed in', 'UNAUTHORIZED', 401);
  }
  let orders: SinglePassOrder[] = [];
  let member = null as Awaited<ReturnType<typeof getMemberByEmail>>;
  if (session.full) {
    member = await getMemberByEmail(session.email);
    if (member) orders = await getOrdersForMember(member);
  } else if (session.orderId) {
    const order = await getOrderById(session.orderId);
    if (order && sessionOwnsOrder(session, order)) orders = [order];
  }
  const customer = member || orders[0]?.customer;
  if (!customer) {
    return jsonError('Member profile not found', 'UNAUTHORIZED', 401);
  }
  const gatewayStatus = await getStripeCredentialStatus();

  return jsonOk({
    limited: !session.full,
    member: {
      email: customer.email,
      fullName: customer.fullName,
      whatsapp: customer.whatsapp,
      hasPassword: Boolean(member?.passwordHash),
    },
    orders: orders.map(toCustomerFacingOrder),
    paymentReady: gatewayStatus.configured,
  });
}
