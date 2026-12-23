import type { Metadata } from 'next';
import { preconnect, preload } from 'react-dom';
import SinglePassCheckoutView from '@/components/single-pass/SinglePassCheckoutView';
import { DEFAULT_LOCALE, getLocaleDef, type LocaleCode } from '@/lib/i18n/locales';
import { fillCopy, getCustomerCopy35 } from '@/lib/single-pass/customerCopy35';
import { getSinglePassCopy } from '@/lib/single-pass/i18n35';
import { PUBLIC_PAYMENT_PUBLISHABLE_KEY } from '@/lib/single-pass/paymentPublicKey';
import { CART_PAYMENT_SDK_URL, PAYMENT_SDK_ORIGIN } from '@/lib/single-pass/paymentSdk';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = (getLocaleDef(locale)?.code || DEFAULT_LOCALE) as LocaleCode;
  const copy = getSinglePassCopy(loc);
  return {
    title: `${copy.checkoutTitle} | Nightlife Milan`,
    robots: { index: false, follow: false },
  };
}

export default async function SinglePassCheckoutPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  preconnect(PAYMENT_SDK_ORIGIN);
  preload(CART_PAYMENT_SDK_URL, { as: 'script' });
  const [{ locale }, sp] = await Promise.all([params, searchParams]);
  const loc = (getLocaleDef(locale)?.code || DEFAULT_LOCALE) as LocaleCode;
  const orderParam = typeof sp.order === 'string' ? sp.order : undefined;
  const resumeToken = typeof sp.rt === 'string' ? sp.rt : undefined;
  const cartParam = typeof sp.cart === 'string' ? sp.cart : undefined;
  const cartToken = typeof sp.ct === 'string' ? sp.ct : undefined;
  const cancelled = typeof sp.cancelled === 'string' && sp.cancelled === '1';

  return (
    <main className="min-h-screen bg-[#050505] text-[#F6F1E7]">
      <SinglePassCheckoutView
        locale={loc}
        publishableKey={PUBLIC_PAYMENT_PUBLISHABLE_KEY}
        instalmentsText={fillCopy(getCustomerCopy35(loc).instalments, { method: 'Scalapay' })}
        resumeOrderId={orderParam}
        resumeToken={resumeToken}
        resumeCartId={cartParam}
        cartResumeToken={cartToken}
        cancelled={cancelled}
      />
    </main>
  );
}
