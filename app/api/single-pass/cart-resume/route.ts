import { jsonError, jsonOk } from '@/lib/single-pass/apiHelpers';
import { verifyCartResumeToken } from '@/lib/single-pass/auth';
import { isBlockedEmailRecipient } from '@/lib/emailTransport';
import { getCartDraftById } from '@/lib/single-pass/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const cartSessionId = (searchParams.get('cart') || '').trim().toLowerCase();
  const token = (searchParams.get('ct') || '').trim();

  if (!cartSessionId || !token) {
    return jsonError('Missing cart resume parameters', 'INVALID_CART_SESSION', 400);
  }
  if (!verifyCartResumeToken(token, cartSessionId)) {
    return jsonError('Invalid or expired cart link', 'UNAUTHORIZED', 401);
  }

  const cart = await getCartDraftById(cartSessionId);
  if (!cart || cart.items.length === 0) {
    return jsonError('Cart not found', 'ORDER_NOT_FOUND', 404);
  }

  const cleanEmail =
    cart.customer?.email && !isBlockedEmailRecipient(cart.customer.email)
      ? cart.customer.email
      : '';

  return jsonOk({
    cartSessionId: cart.cartSessionId,
    convertedOrderId: cart.convertedOrderId || null,
    locale: cart.locale,
    presentmentCurrency: cart.presentmentCurrency || 'EUR',
    items: cart.items.map((item) => ({
      skuId: item.skuId,
      quantity: item.quantity,
      ...(item.dietaryChoice ? { dietaryChoice: item.dietaryChoice } : {}),
      ...(item.addedFromPath ? { addedFromPath: item.addedFromPath } : {}),
      ...(item.channel ? { channel: item.channel } : {}),
    })),
    customer: cart.customer
      ? {
          fullName: cart.customer.fullName || '',
          email: cleanEmail,
          whatsapp: cart.customer.whatsapp || '',
          age: cart.customer.age || 0,
          country: cart.customer.country || '',
        }
      : null,
  });
}
