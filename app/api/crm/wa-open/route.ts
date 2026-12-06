import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { privateJson, requireCrmApiAccess } from '@/lib/crmApiAuth';
import { readContactBlockLevel } from '@/lib/crmConsent';
import { updateCustomerProfile } from '@/lib/crmCustomer360';
import { isCustomerId } from '@/lib/crmIdentity';
import { isBlockedWhatsappRecipient, normalizeWhatsappDigits } from '@/lib/crmWhatsappOutbox';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Apertura rapida di WhatsApp con testo precompilato: registra l'apertura nello storico invii
 * del cliente e porta a wa.me. Il messaggio lo manda l'operatore dal proprio telefono.
 * Solo POST da modulo (campi: customerId, to, text, orderId, template, confirmBlocked): una GET
 * scriveva nello storico al solo caricamento del link e lasciava il testo negli indirizzi.
 */
export async function POST(request: Request) {
  const denied = await requireCrmApiAccess(request, { allowMachine: false, mutating: true });
  if (denied) return denied;
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return privateJson({ ok: false, error: 'INVALID_FORM' }, 400);
  }
  const field = (name: string) => String(form.get(name) ?? '');
  const customerId = field('customerId');
  const digits = normalizeWhatsappDigits(field('to'));
  const text = field('text').slice(0, 3000);
  const orderId = field('orderId').replace(/[^A-Z0-9-]/gi, '') || null;
  const template = (field('template') || 'libero').replace(/[^a-z]/g, '').slice(0, 20) || 'libero';
  const confirmBlocked = ['on', '1', 'true'].includes(field('confirmBlocked'));
  if (!isCustomerId(customerId) || isBlockedWhatsappRecipient(digits)) {
    return privateJson({ ok: false, error: 'INVALID_RECIPIENT' }, 400);
  }
  // «Mai contattare»: la chat si apre solo con la conferma esplicita dell'operatore.
  let level: Awaited<ReturnType<typeof readContactBlockLevel>>;
  try {
    level = await readContactBlockLevel({ phone: digits });
  } catch {
    return privateJson({ ok: false, error: 'BLOCKS_UNAVAILABLE', message: 'Registro dei blocchi non leggibile: riprova tra poco' }, 503);
  }
  if (level === 'doNotContact' && !confirmBlocked) {
    return privateJson(
      { ok: false, error: 'DO_NOT_CONTACT', message: 'Contatto segnato «mai contattare»: serve la conferma esplicita' },
      409,
    );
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

export async function GET() {
  const res = privateJson({ ok: false, error: 'METHOD_NOT_ALLOWED' }, 405);
  res.headers.set('Allow', 'POST');
  return res;
}
