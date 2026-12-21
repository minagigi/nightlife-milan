'use client';

import { useEffect } from 'react';
import { setEnhancedConversionUserData, trackEcommerceEvent } from '@/lib/analytics';
import { minorUnitsToDisplayNumber } from '@/lib/single-pass/currency';

/**
 * Purchase dei link di pagamento del Concierge WhatsApp (/checkout/pay/<sessione>).
 * Fino al 21 dic 2026 questi incassi non mandavano nessun purchase: Google Ads non
 * vedeva le vendite nate su WhatsApp. Ora la pagina di ringraziamento, quando Stripe
 * dà la sessione come pagata, invia purchase a GA4 (importato in Google Ads come
 * conversione principale «Acquisto») con email e telefono per le conversioni avanzate.
 * transaction_id = id della sessione Stripe: trackEcommerceEvent non lo rimanda due volte.
 */
export default function PayLinkPurchaseTracker({
  sessionId,
  currency,
  amountTotal,
  lines,
  email,
  phone,
  eventName,
}: {
  sessionId: string;
  currency: string;
  amountTotal: number;
  lines: { name: string; quantity: number; amount: number }[];
  email?: string;
  phone?: string;
  eventName?: string;
}) {
  useEffect(() => {
    if (!sessionId || !(amountTotal > 0)) return;
    setEnhancedConversionUserData({ email, phone });
    trackEcommerceEvent('purchase', {
      transaction_id: sessionId,
      currency,
      value: minorUnitsToDisplayNumber(amountTotal, currency),
      payment_type: 'whatsapp_pay_link',
      item_count: lines.reduce((n, l) => n + (l.quantity || 1), 0),
      items: lines.map((l, i) => {
        const qty = l.quantity || 1;
        return {
          item_id: `${sessionId}-${i + 1}`,
          item_name: (eventName ? `${eventName} - ${l.name}` : l.name).slice(0, 150),
          item_category: 'whatsapp_concierge',
          price: Number((minorUnitsToDisplayNumber(l.amount, currency) / qty).toFixed(2)),
          quantity: qty,
        };
      }),
    });
  }, [sessionId, currency, amountTotal, lines, email, phone, eventName]);
  return null;
}
