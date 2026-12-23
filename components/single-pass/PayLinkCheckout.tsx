'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { PAY_LINK_SDK_URL } from '@/lib/single-pass/paymentSdk';
import PaymentFieldsSkeleton from './PaymentFieldsSkeleton';
import { PAYMENT_APPEARANCE, PAYMENT_METHODS, paymentLocale } from './paymentAppearance';

export type PayLinkDetails = {
  fullName: string;
  age: string;
  country: string;
  whatsapp: string;
  email: string;
  address: string;
  postcode: string;
  city: string;
  taxId: string;
  notes: string;
};
type Field = keyof PayLinkDetails;
export type PayLinkLabels = {
  fields: Record<Field, string>;
  errors: Partial<Record<Field, string>>;
  terms: string;
  retry: string;
  required: string;
  optional: string;

  pay: string;
  processing: string;
  stepDetails: string;
  stepPayment: string;
};

type Node = { mount: (n: HTMLElement) => void; destroy: () => void; on: (e: string, f: () => void) => void };
type Actions = {
  confirm: (o: Record<string, unknown>) => Promise<{ type: string; error?: { message?: string } }>;
  updateEmail: (email: string) => Promise<unknown>;
  updateBillingAddress: (a: unknown) => Promise<unknown>;
  getSession: () => { total?: { total?: { amount?: string } } };
};
type Checkout = {
  loadActions: () => Promise<{ type: string; actions: Actions }>;
  createPaymentElement: (o?: Record<string, unknown>) => Node;
  createCurrencySelectorElement: () => Node;
  on: (e: 'change', f: (s: { total?: { total?: { amount?: string } } }) => void) => void;
};
type Sdk = (key: string, o?: Record<string, unknown>) => { initCheckout: (o: Record<string, unknown>) => Checkout };

let sdkPromise: Promise<Sdk> | null = null;
/** The Checkout Sessions card fields need this versioned SDK, not the one used by the cart checkout. */
function loadSdk(): Promise<Sdk> {
  sdkPromise ??= new Promise<Sdk>((resolve, reject) => {
    const el = document.createElement('script');
    el.src = PAY_LINK_SDK_URL;
    el.async = true;
    el.onload = () => (window.Stripe ? resolve(window.Stripe as unknown as Sdk) : reject(new Error('sdk')));
    el.onerror = () => {
      sdkPromise = null;
      reject(new Error('sdk'));
    };
    document.head.appendChild(el);
  });
  return sdkPromise;
}

const INPUT = 'mt-2 w-full px-3.5 text-base text-[#050505] ';
const BAD = 'border-2 border-[#991B1B] bg-[#FEF2F2]';
const OK = 'border border-[#050505] bg-[#FFFFFF]';

const billing = (d: PayLinkDetails) => ({
  name: d.fullName,
  address: { country: d.country, line1: d.address, city: d.city, postal_code: d.postcode },
});

type Saved = { clientSecret?: string; url?: string; fields?: Field[]; error?: string };

export default function PayLinkCheckout({
  session,
  locale,
  clientSecret,
  publishableKey,
  initial,
  countries,
  labels,
  termsVersion,
  termsLabel,
  totalText,
  returnPath,
  children,
}: {
  session: string;
  locale: string;
  /** Null only for links created before 4 December 2026. */
  clientSecret: string | null;
  publishableKey: string;
  initial: PayLinkDetails;
  countries: { code: string; name: string }[];
  labels: PayLinkLabels;
  termsVersion: string;
  termsLabel: ReactNode;
  totalText: string;
  returnPath: string;
  /** Purchased service and amounts, rendered on the server. */
  children: ReactNode;
}) {
  const [d, setD] = useState(initial);
  const [accepted, setAccepted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field | 'terms', string>>>({});
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState('');
  const [cardReady, setCardReady] = useState(!clientSecret);
  const [actionsReady, setActionsReady] = useState(!clientSecret);
  const [loadFailed, setLoadFailed] = useState(false);
  const ready = cardReady && actionsReady;
  const [total, setTotal] = useState(totalText);
  const box = useRef<HTMLDivElement | null>(null);
  const currencyBox = useRef<HTMLDivElement | null>(null);
  const actions = useRef<Actions | null>(null);
  const lock = useRef(false);
  const saved = useRef<{ key: string; job: Promise<Saved>; done: boolean } | null>(null);

  useEffect(() => {
    if (!clientSecret) return;
    let dead = false;
    const mounted: Node[] = [];
    const unmount = () =>
      mounted.splice(0).forEach((m) => {
        try {
          m.destroy();
        } catch {
          // Already gone.
        }
      });
    const fail = () => {
      if (dead) return;
      dead = true;
      actions.current = null;
      unmount();
      setCardReady(false);
      setActionsReady(false);
      setLoadFailed(true);
      setFailure(labels.retry);
    };
    // Deferred start: React strict mode mounts twice.
    const timer = setTimeout(async () => {
      try {
        const sdk = await loadSdk();
        if (dead || !box.current) return;
        const checkout = sdk(publishableKey, { locale: paymentLocale(locale) }).initCheckout({
          clientSecret,
          adaptivePricing: { allowed: true },
          elementsOptions: { appearance: PAYMENT_APPEARANCE },
        });
        checkout.on('change', (s) => {
          if (!dead && s.total?.total?.amount) setTotal(s.total.total.amount);
        });
        // The fields load while the session is read, not after it.
        const card = checkout.createPaymentElement({
          ...PAYMENT_METHODS,
          wallets: { link: 'never' },
          // The site form already asks for these.
          fields: { billingDetails: { name: 'never', email: 'never', phone: 'never', address: 'never' } },
          terms: { card: 'never', applePay: 'never', googlePay: 'never' },
        });
        mounted.push(card);
        card.on('ready', () => !dead && setCardReady(true));
        card.on('loaderror', fail);
        card.mount(box.current);
        try {
          if (currencyBox.current) {
            const currency = checkout.createCurrencySelectorElement();
            currency.mount(currencyBox.current);
            mounted.push(currency);
          }
        } catch {
          // Local currency is optional: the price stays in euro.
        }
        const loaded = await checkout.loadActions();
        if (dead) return;
        if (loaded.type !== 'success') return fail();
        actions.current = loaded.actions;
        const amount = loaded.actions.getSession().total?.total?.amount;
        if (amount) setTotal(amount);
        setActionsReady(true);
      } catch {
        fail();
      }
    }, 0);
    return () => {
      dead = true;
      clearTimeout(timer);
      unmount();
    };
  }, [publishableKey, clientSecret, locale, labels.retry]);

  /** Stores acceptance and details, then hands them to the card fields; one request per change. */
  const save = useCallback(
    (details: PayLinkDetails) => {
      const key = JSON.stringify(details);
      if (saved.current?.key === key) return saved.current;
      const entry = { key, done: false, job: Promise.resolve({} as Saved) };
      entry.job = (async () => {
        const res = await fetch('/api/single-pass/pay-link', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ session, locale, acceptedTerms: 'yes', termsVersion, details }),
        });
        const j = ((await res.json().catch(() => null)) || { error: 'RETRY' }) as Saved;
        if (j.clientSecret && actions.current) {
          const a = await actions.current.updateEmail(details.email);
          const b = await actions.current.updateBillingAddress(billing(details));
          if ((a as { type?: string })?.type === 'error') return { fields: ['email'] as Field[] };
          if ((b as { type?: string })?.type === 'error') return { error: 'RETRY' };
          entry.done = true;
        }
        return j;
      })()
        .catch((): Saved => ({ error: 'RETRY' }))
        .then((j) => {
          if (!entry.done && saved.current === entry) saved.current = null;
          return j;
        });
      saved.current = entry;
      return entry;
    },
    [session, locale, termsVersion],
  );

  // Saved ahead of the click, so Apple Pay and Google Pay open on the click itself.
  useEffect(() => {
    if (!accepted || !ready || !clientSecret) return;
    const filled = [d.fullName, d.age, d.country, d.whatsapp, d.email, d.address, d.city].every((v) => v.trim());
    if (!filled) return;
    const timer = setTimeout(() => save(d), 700);
    return () => clearTimeout(timer);
  }, [accepted, ready, clientSecret, d, save]);

  const set = (k: Field) => (e: { target: { value: string } }) => {
    const { value } = e.target;
    setD((p) => ({ ...p, [k]: value }));
    setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (lock.current) return;
    setFailure('');
    if (!accepted) return setErrors({ terms: labels.terms });
    lock.current = true;
    setBusy(true);
    try {
      const entry = save(d);
      if (!entry.done) {
        const j = await entry.job;
        if (j.fields?.length) {
          setErrors(Object.fromEntries(j.fields.map((f) => [f, labels.errors[f] || labels.required])));
          document.getElementById(`sp-${j.fields[0]}`)?.focus();
          return;
        }
        if (j.url) return window.location.assign(j.url);
        if (j.error === 'CLOSED') return window.location.reload();
        if (!entry.done) return setFailure(labels.retry);
      }
      if (!actions.current) return setFailure(labels.retry);
      const r = await actions.current.confirm({ returnUrl: `${window.location.origin}${returnPath}` });
      if (r.type === 'error') setFailure((r.error?.message || labels.retry).replace(/stripe/gi, 'payment'));
    } catch {
      setFailure(labels.retry);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  };

  const row = (k: Field, required: boolean, control: ReactNode) => (
    <div>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={`sp-${k}`} className="text-sm font-bold">
          {labels.fields[k]}
          {required ? ' *' : ''}
        </label>
        {!required && (
          <span className="shrink-0 border border-[#050505]/30 bg-[#EAE3D5] px-2 py-0.5 text-xs font-bold">
            {labels.optional}
          </span>
        )}
      </div>
      {control}
      {errors[k] && (
        <p id={`sp-${k}-error`} className="mt-1.5 text-sm font-bold text-[#991B1B]">
          {errors[k]}
        </p>
      )}
    </div>
  );
  const attrs = (k: Field) => ({
    id: `sp-${k}`,
    value: d[k],
    onChange: set(k),
    'aria-invalid': Boolean(errors[k]),
    'aria-describedby': errors[k] ? `sp-${k}-error` : undefined,
    className: `${INPUT}${k === 'notes' ? 'p-3 ' : 'h-12 '}${errors[k] ? BAD : OK}`,
  });

  return (
    <form noValidate onSubmit={submit} data-pay-link-form="true">
      {children}
      <div className="bg-[#F6F1E7] py-10 text-[#050505]">
        <div className="mx-auto max-w-4xl space-y-5 px-4 sm:px-6 lg:px-8">
          <h2 className="border-b border-[#050505]/20 pb-4 font-display text-2xl font-bold uppercase sm:text-3xl">
            {labels.stepDetails}
          </h2>
          {row('fullName', true, <input {...attrs('fullName')} type="text" autoComplete="name" />)}
          <div className="grid grid-cols-[minmax(96px,30%)_1fr] items-start gap-3 sm:gap-5">
            {row('age', true, <input {...attrs('age')} type="text" inputMode="numeric" maxLength={2} />)}
            {row(
              'country',
              true,
              <select {...attrs('country')} autoComplete="country">
                <option value="" />
                {countries.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>,
            )}
          </div>
          {row('whatsapp', true, <input {...attrs('whatsapp')} type="tel" autoComplete="tel" dir="ltr" />)}
          {row('email', true, <input {...attrs('email')} type="email" autoComplete="email" dir="ltr" />)}
          {row('address', true, <input {...attrs('address')} type="text" autoComplete="street-address" />)}
          <div className="grid grid-cols-[minmax(110px,34%)_1fr] items-start gap-3 sm:gap-5">
            {row(
              'postcode',
              true,
              <input {...attrs('postcode')} type="text" autoComplete="postal-code" dir="ltr" />,
            )}
            {row('city', true, <input {...attrs('city')} type="text" autoComplete="address-level2" />)}
          </div>
          {row('taxId', false, <input {...attrs('taxId')} type="text" autoComplete="off" />)}
          {row('notes', false, <textarea {...attrs('notes')} rows={2} />)}
        </div>
      </div>

      <div className="border-t border-[#F6F1E7]/16 bg-[#050505] py-8 text-[#F6F1E7]">
        <div className="mx-auto max-w-4xl space-y-5 px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold uppercase sm:text-3xl">{labels.stepPayment}</h2>
          {clientSecret && (
            <div className="border border-[#050505] bg-[#FFFFFF] p-4">
              <div className="grid" aria-busy={!cardReady && !loadFailed}>
                <div className="min-w-0 [grid-area:1/1]">
                  <div ref={currencyBox} />
                  <div ref={box} className="min-h-[110px]" />
                </div>
                {!cardReady && !loadFailed && <PaymentFieldsSkeleton />}
              </div>
            </div>
          )}
          <div
            className={`p-4 text-sm leading-relaxed text-[#050505] ${errors.terms ? BAD : OK}`}
            data-pay-link-terms="true"
          >
            <div className="flex items-center gap-3">
              <input
                id="pay-terms"
                type="checkbox"
                checked={accepted}
                onChange={(e) => {
                  setAccepted(e.target.checked);
                  setErrors((p) => ({ ...p, terms: undefined }));
                }}
                className="h-6 w-6 shrink-0 cursor-pointer accent-[#050505]"
              />
              <div>{termsLabel}</div>
            </div>
          </div>
          {(errors.terms || failure) && (
            <p role="alert" className="border-2 border-[#991B1B] bg-[#FEF2F2] p-4 text-sm font-bold text-[#991B1B]">
              {errors.terms || failure}
            </p>
          )}
          <button
            type="submit"
            disabled={busy || !ready}
            className="min-h-[56px] w-full bg-[#25D366] px-6 text-sm font-extrabold uppercase tracking-[0.05em] text-[#050505] disabled:opacity-60"
          >
            {busy ? labels.processing : `${labels.pay} (${total})`}
          </button>
        </div>
      </div>
    </form>
  );
}
