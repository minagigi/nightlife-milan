import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { privateJson, requireCrmApiAccess } from '@/lib/crmApiAuth';
import { updateCustomerProfile } from '@/lib/crmCustomer360';
import { isCustomerId } from '@/lib/crmIdentity';
import { isBlockedWhatsappRecipient, normalizeWhatsappDigits } from '@/lib/crmWhatsappOutbox';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Apertura rapida di WhatsApp con testo precompilato: registra l'apertura nello storico invii
 * del cliente e porta a wa.me. Il messaggio lo manda l'operatore dal proprio telefono.
 */
export async function GET(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: false, mutating: false });
  if (denied) return denied;
  const url = new URL(request.url);
  const customerId = url.searchParams.get('customerId') || '';
  const digits = normalizeWhatsappDigits(url.searchParams.get('to'));
  const text = (url.searchParams.get('text') || '').slice(0, 3000);
  const orderId = (url.searchParams.get('orderId') || '').replace(/[^A-Z0-9-]/gi, '') || null;
  const template = (url.searchParams.get('template') || 'libero').replace(/[^a-z]/g, '').slice(0, 20);
  if (!isCustomerId(customerId) || isBlockedWhatsappRecipient(digits)) {
    return privateJson({ ok: false, error: 'INVALID_RECIPIENT' }, 400);
  }
  await updateCustomerProfile(customerId, (p) => {
    p.communications.unshift({
      id: `com_${crypto.randomBytes(8).toString('hex')}`,
      at: new Date().toISOString(),
      channel: 'whatsapp_link',
      template,
      to: digits,
      text,
      orderId,
      documentIds: [],
      outcome: 'opened',
    });
  });
  return NextResponse.redirect(`https://wa.me/${digits}?text=${encodeURIComponent(text)}`, 303);
}
