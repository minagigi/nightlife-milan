'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { loadPaymentGatewayScript } from './EmbeddedPaymentForm';
import PaymentFieldsSkeleton from './PaymentFieldsSkeleton';
import { PAYMENT_APPEARANCE, PAYMENT_METHODS, paymentLocale } from './paymentAppearance';

type PayError = {
  message?: string;
  type?: string;
  code?: string;
  decline_code?: string;
  payment_intent?: { id?: string };
};
type Elements = {
  create: (t: 'payment', o: Record<string, unknown>) => {
    mount: (n: HTMLElement) => void;
    destroy: () => void;
    on: (e: string, f: () => void) => void;
  };
  submit: () => Promise<{ error?: PayError }>;
  update: (o: Record<string, unknown>) => void;
};
type Gateway = {
  elements: (o: Record<string, unknown>) => Elements;
  confirmPayment: (o: Record<string, unknown>) => Promise<{ error?: PayError; paymentIntent?: { id?: string } }>;
};
export type InlineCardHandle = {
  /** Null when the card fields are complete, otherwise the message to show. */
  validate: () => Promise<string | null>;
  confirm: (o: {
    clientSecret: string;
    amountMinor: number;
    currency: string;
    returnUrl: string;
    billing: { name: string; email: string; phone: string };
  }) => Promise<{ error?: PayError; paymentIntent?: { id?: string } }>;
};

/** Card fields on the checkout page itself; the order is created only when the customer pays. */
const InlineCardFields = forwardRef<
  InlineCardHandle,
  { publishableKey: string; amountMinor: number; currency: string; locale: string; errorText: string }
>(function InlineCardFields({ publishableKey, amountMinor, currency, locale, errorText }, ref) {
  const box = useRef<HTMLDivElement | null>(null);
  const gateway = useRef<Gateway | null>(null);
  const elements = useRef<Elements | null>(null);
  const total = useRef({ amount: 0, currency: '' });
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const amount = Math.max(50, Math.round(amountMinor));
  const cur = currency.toLowerCase();

  useEffect(() => {
    total.current = { amount, currency: cur };
    elements.current?.update({ amount, currency: cur });
  }, [amount, cur]);

  useEffect(() => {
    let dead = false;
    let node: ReturnType<Elements['create']> | null = null;
    loadPaymentGatewayScript()
      .then(() => {
        if (dead || !window.Stripe || !box.current) return;
        const gw = window.Stripe(publishableKey, { locale: paymentLocale(locale) }) as unknown as Gateway;
        const els = gw.elements({ mode: 'payment', ...total.current, appearance: PAYMENT_APPEARANCE });
        node = els.create('payment', {
          ...PAYMENT_METHODS,
          wallets: { link: 'never', applePay: 'auto', googlePay: 'auto' },
          terms: { card: 'never', applePay: 'never', googlePay: 'never' },
          fields: { billingDetails: { name: 'never', email: 'never', phone: 'never' } },
        });
        node.on('ready', () => !dead && setReady(true));
        node.on('loaderror', () => !dead && setFailed(true));
        node.mount(box.current);
        gateway.current = gw;
        elements.current = els;
      })
      .catch(() => {
        if (!dead) setFailed(true);
      });
    return () => {
      dead = true;
      elements.current = null;
      node?.destroy();
      setReady(false);
    };
  }, [publishableKey, locale]);

  useImperativeHandle(
    ref,
    () => ({
      validate: async () => {
        if (!elements.current) return errorText;
        const { error } = await elements.current.submit();
        return error ? (error.message || errorText).replace(/stripe/gi, 'payment') : null;
      },
      confirm: async (o) => {
        if (!elements.current || !gateway.current) return { error: { message: errorText, type: 'validation_error' } };
        const next = { amount: Math.max(50, Math.round(o.amountMinor)), currency: o.currency.toLowerCase() };
        if (next.amount !== total.current.amount || next.currency !== total.current.currency) {
          // The exchange rate moved between page load and order: show the charged total to the gateway.
          total.current = next;
          elements.current.update(next);
          const { error } = await elements.current.submit();
          if (error) return { error };
        }
        const r = await gateway.current.confirmPayment({
          elements: elements.current,
          clientSecret: o.clientSecret,
          redirect: 'if_required',
          confirmParams: { return_url: o.returnUrl, payment_method_data: { billing_details: o.billing } },
        });
        if (r.error?.message) r.error.message = r.error.message.replace(/stripe/gi, 'payment');
        return r;
      },
    }),
    [errorText],
  );

  return (
    <div className="border border-[#050505] bg-[#FFFFFF] p-4" data-inline-card="true">
      {failed && <p role="alert" className="mb-3 text-sm font-bold text-[#991B1B]">{errorText}</p>}
      <div className="grid" aria-busy={!ready && !failed}>
        <div ref={box} className="min-h-[110px] min-w-0 [grid-area:1/1]" />
        {!ready && !failed && <PaymentFieldsSkeleton />}
      </div>
    </div>
  );
});

export default InlineCardFields;
