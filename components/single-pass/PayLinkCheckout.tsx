'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import PayLinkEmbedded from './PayLinkEmbedded';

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
  legend: string;
  proceed: string;
  pay: string;
  processing: string;
  edit: string;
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
    el.src = 'https://js.stripe.com/clover/stripe.js';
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

const ELEMENT_LOCALES = new Set(
  'ar bg cs da de el en es et fi fr hr hu it lt lv mt nl pl pt ro ru sk sl sv tr zh'.split(' '),
);
const INPUT = 'mt-2 w-full px-3.5 text-base text-[#050505] ';
const BAD = 'border-2 border-[#991B1B] bg-[#FEF2F2]';
const OK = 'border border-[#050505] bg-[#FFFFFF]';

const billing = (d: PayLinkDetails) => ({
  name: d.fullName,
  address: { country: d.country, line1: d.address, city: d.city, postal_code: d.postcode },
});

function CardStep({
  publishableKey,
  clientSecret,
  locale,
  details,
  labels,
  totalText,
  returnPath,
}: {
  publishableKey: string;
  clientSecret: string;
  locale: string;
  details: PayLinkDetails;
  labels: PayLinkLabels;
  totalText: string;
  returnPath: string;
}) {
  const box = useRef<HTMLDivElement | null>(null);
  const currencyBox = useRef<HTMLDivElement | null>(null);
  const actions = useRef<Actions | null>(null);
  const lock = useRef(false);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [total, setTotal] = useState(totalText);

  useEffect(() => {
    let dead = false;
    const mounted: Node[] = [];
    const timer = setTimeout(async () => {
      try {
        const sdk = await loadSdk();
        if (dead || !box.current) return;
        const checkout = sdk(publishableKey, {
          locale: ELEMENT_LOCALES.has(locale) ? locale : 'auto',
        }).initCheckout({
          clientSecret,
          adaptivePricing: { allowed: true },
          elementsOptions: {
            appearance: {
              theme: 'flat',
              variables: {
                colorPrimary: '#0A0A0C',
                colorBackground: '#FFFFFF',
                colorText: '#0A0A0C',
                colorDanger: '#B91C1C',
                borderRadius: '0px',
              },
              rules: { '.Input': { border: '1px solid rgba(10, 10, 12, 0.28)', boxShadow: 'none' } },
            },
          },
        });
        checkout.on('change', (s) => {
          if (!dead && s.total?.total?.amount) setTotal(s.total.total.amount);
        });
        const loaded = await checkout.loadActions();
        if (loaded.type !== 'success') throw new Error('actions');
        if (dead || !box.current) return;
        actions.current = loaded.actions;
        const amount = loaded.actions.getSession().total?.total?.amount;
        if (amount) setTotal(amount);
        // Data already given in the site form is not asked again next to the card.
        await loaded.actions.updateEmail(details.email);
        await loaded.actions.updateBillingAddress(billing(details));
        if (dead || !box.current) return;
        const card = checkout.createPaymentElement({
          layout: 'tabs',
          wallets: { link: 'never' },
          fields: { billingDetails: { name: 'never', email: 'never', phone: 'never', address: 'never' } },
          terms: { card: 'never', applePay: 'never', googlePay: 'never' },
        });
        card.on('ready', () => !dead && setReady(true));
        card.mount(box.current);
        mounted.push(card);
        try {
          if (currencyBox.current) {
            const currency = checkout.createCurrencySelectorElement();
            currency.mount(currencyBox.current);
            mounted.push(currency);
          }
        } catch {
          // Local currency is optional: the price stays in euro.
        }
      } catch {
        if (!dead) setError(labels.retry);
      }
    }, 0);
    return () => {
      dead = true;
      clearTimeout(timer);
      mounted.forEach((m) => m.destroy());
    };
  }, [publishableKey, clientSecret, locale, details, labels.retry]);

  const pay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actions.current || lock.current) return;
    lock.current = true;
    setBusy(true);
    setError('');
    try {
      const r = await actions.current.confirm({
        returnUrl: `${window.location.origin}${returnPath}`,
      });
      if (r.type === 'error') setError((r.error?.message || labels.retry).replace(/stripe/gi, 'payment'));
    } catch {
      setError(labels.retry);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  };

  return (
    <form onSubmit={pay} className="space-y-4" data-pay-link-card="true">
      <div ref={currencyBox} />
      <div ref={box} className="min-h-[220px] border border-[#050505]/25 bg-[#FFFFFF] p-4" />
      {error && (
        <p role="alert" className="border-2 border-[#991B1B] bg-[#FEF2F2] p-4 text-sm font-bold text-[#991B1B]">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={!ready || busy}
        className="min-h-[56px] w-full bg-[#25D366] px-6 text-sm font-extrabold uppercase tracking-wider text-[#050505] disabled:opacity-60"
      >
        {busy ? labels.processing : `${labels.pay} (${total})`}
      </button>
    </form>
  );
}

export default function PayLinkCheckout({
  session,
  locale,
  mode,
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
  mode: 'custom' | 'embedded' | 'hosted';
  publishableKey: string;
  initial: PayLinkDetails;
  countries: { code: string; name: string }[];
  labels: PayLinkLabels;
  termsVersion: string;
  termsLabel: ReactNode;
  totalText: string;
  returnPath: string;
  /** Order summary, rendered on the server. */
  children: ReactNode;
}) {
  const [d, setD] = useState(initial);
  const [accepted, setAccepted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field | 'terms', string>>>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [secret, setSecret] = useState('');

  const set = (k: Field) => (e: { target: { value: string } }) => {
    const { value } = e.target;
    setD((p) => ({ ...p, [k]: value }));
    setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setFailed(false);
    if (!accepted) return setErrors({ terms: labels.terms });
    setBusy(true);
    try {
      const res = await fetch('/api/single-pass/pay-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session, locale, acceptedTerms: 'yes', termsVersion, details: d }),
      });
      const j = (await res.json().catch(() => null)) as {
        clientSecret?: string;
        url?: string;
        fields?: Field[];
        error?: string;
      } | null;
      if (j?.fields?.length) {
        setErrors(Object.fromEntries(j.fields.map((f) => [f, labels.errors[f] || labels.required])));
        document.getElementById(`sp-${j.fields[0]}`)?.focus();
      } else if (j?.url) {
        window.location.assign(j.url);
      } else if (j?.error === 'CLOSED') {
        window.location.reload();
      } else if (res.ok && j?.clientSecret) {
        setSecret(j.clientSecret);
        window.scrollTo({ top: 0 });
      } else {
        setFailed(true);
      }
    } catch {
      setFailed(true);
    } finally {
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
    <div className="bg-[#F6F1E7] text-[#050505]">
      <div className="border-b border-[#050505]/20 bg-[#EAE3D5] p-5 sm:p-7">{children}</div>
      <div className="p-5 sm:p-7">
        {secret ? (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-bold">{labels.stepPayment}</h2>
              <button
                type="button"
                onClick={() => setSecret('')}
                className="min-h-[44px] border border-[#050505] bg-[#FFFFFF] px-3.5 text-xs font-bold"
              >
                {labels.edit}
              </button>
            </div>
            <p className="mb-5 break-words text-sm leading-relaxed text-[#4A453E]">
              {d.fullName} · {d.email} · {d.whatsapp}
            </p>
            {mode === 'embedded' ? (
              <PayLinkEmbedded publishableKey={publishableKey} clientSecret={secret} errorText={labels.retry} />
            ) : (
              <CardStep
                publishableKey={publishableKey}
                clientSecret={secret}
                locale={locale}
                details={d}
                labels={labels}
                totalText={totalText}
                returnPath={returnPath}
              />
            )}
          </>
        ) : (
          <form noValidate onSubmit={submit} className="space-y-5" data-pay-link-form="true">
            <div>
              <h2 className="font-display text-xl font-bold">{labels.stepDetails}</h2>
              <p className="mt-1 text-sm text-[#4A453E]">{labels.legend}</p>
            </div>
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

            <div className="border border-[#050505] bg-[#FFFFFF] p-4 text-sm leading-relaxed" data-pay-link-terms="true">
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
            {(errors.terms || failed) && (
              <p role="alert" className="border-2 border-[#991B1B] bg-[#FEF2F2] p-3 text-sm font-bold text-[#991B1B]">
                {errors.terms || labels.retry}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="min-h-[56px] w-full bg-[#050505] px-6 text-base font-bold text-[#F6F1E7] disabled:opacity-60"
            >
              {labels.proceed}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
