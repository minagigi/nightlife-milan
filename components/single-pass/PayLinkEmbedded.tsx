'use client';

import { useEffect, useRef, useState } from 'react';
import { loadPaymentGatewayScript } from './EmbeddedPaymentForm';

type EmbeddedCheckout = { mount: (node: HTMLElement) => void; destroy: () => void };
type Gateway = { initEmbeddedCheckout: (o: { clientSecret: string }) => Promise<EmbeddedCheckout> };

/** Payment form inside nightlifemilan.com; rendered only after the terms acceptance is stored. */
export default function PayLinkEmbedded({
  publishableKey,
  clientSecret,
  errorText,
}: {
  publishableKey: string;
  clientSecret: string;
  errorText: string;
}) {
  const box = useRef<HTMLDivElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let checkout: EmbeddedCheckout | null = null;
    // Deferred start: only one embedded form may exist at a time (React strict mode mounts twice).
    const timer = setTimeout(async () => {
      try {
        await loadPaymentGatewayScript();
        if (cancelled || !window.Stripe) return;
        const gateway = window.Stripe(publishableKey) as unknown as Gateway;
        const created = await gateway.initEmbeddedCheckout({ clientSecret });
        if (cancelled || !box.current) {
          created.destroy();
          return;
        }
        checkout = created;
        created.mount(box.current);
      } catch {
        if (!cancelled) setFailed(true);
      }
    }, 0);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      checkout?.destroy();
    };
  }, [publishableKey, clientSecret]);

  return (
    <>
      {failed && <p role="alert" className="mt-6 bg-[#7F1D1D] p-3 text-sm font-bold">{errorText}</p>}
      <div ref={box} className="mt-6 min-h-[480px] bg-[#FFFFFF]" data-pay-link-embedded="true" />
    </>
  );
}
