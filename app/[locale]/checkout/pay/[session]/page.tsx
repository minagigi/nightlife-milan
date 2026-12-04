import type { Metadata } from 'next';
import { DEFAULT_LOCALE, getLocaleDef, localePrefix, type LocaleCode } from '@/lib/i18n/locales';
import { getCheckoutUxCopy } from '@/lib/single-pass/checkoutUx35';
import { getSinglePassCopy } from '@/lib/single-pass/i18n35';
import { CURRENT_TERMS_VERSION, getMandateCopy35 } from '@/lib/single-pass/mandateCopy35';
import { PAY_LINK_ACCEPT_35 } from '@/lib/single-pass/payLinkCopy35';
import { getPayLinkSession } from '@/lib/single-pass/payLink';
import { PUBLIC_PAYMENT_PUBLISHABLE_KEY } from '@/lib/single-pass/stripe';
import PayLinkEmbedded from '@/components/single-pass/PayLinkEmbedded';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Nightlife Milan',
  robots: { index: false, follow: false },
  referrer: 'strict-origin',
};

const CLOSED: Record<string, string> = {
  it: 'Questo link non è più valido. Scrivici su WhatsApp e te ne mandiamo uno nuovo.',
  en: 'This link is no longer valid. Message us on WhatsApp and we will send you a new one.',
  es: 'Este enlace ya no es válido. Escríbenos por WhatsApp y te enviamos uno nuevo.',
  fr: 'Ce lien n’est plus valable. Écrivez-nous sur WhatsApp et nous vous en enverrons un nouveau.',
  de: 'Dieser Link ist nicht mehr gültig. Schreib uns auf WhatsApp, dann schicken wir dir einen neuen.',
  pt: 'Este link já não é válido. Escreva-nos no WhatsApp e enviamos um novo.',
};

export default async function PayLinkPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; session: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ locale, session }, sp] = await Promise.all([params, searchParams]);
  const loc = (getLocaleDef(locale)?.code || DEFAULT_LOCALE) as LocaleCode;
  const lp = localePrefix(loc);
  const copy = getSinglePassCopy(loc);
  const ux = getCheckoutUxCopy(loc);
  const mandate = getMandateCopy35(loc);
  const s = await getPayLinkSession(session);
  const money = (cents: number) =>
    new Intl.NumberFormat(loc, { style: 'currency', currency: s?.currency || 'EUR' }).format(cents / 100);

  return (
    <main className="min-h-screen bg-[#050505] px-4 pb-16 pt-24 text-[#F6F1E7]">
      <div className="mx-auto w-full max-w-xl">
        <h1 className="sr-only">Nightlife Milan</h1>
        {!s || s.status !== 'open' ? (
          <p className="mt-6 text-base leading-relaxed">
            {CLOSED[loc] || CLOSED.en}{' '}
            <a className="font-bold underline" href="https://wa.me/393519127047">
              +39 351 912 7047
            </a>
          </p>
        ) : s.clientSecret && s.acceptedVersion === CURRENT_TERMS_VERSION ? (
          <PayLinkEmbedded
            publishableKey={PUBLIC_PAYMENT_PUBLISHABLE_KEY}
            clientSecret={s.clientSecret}
            errorText={ux.errPaymentSession}
          />
        ) : (
          <>
            <ul className="mt-6 space-y-4">
              {s.lines.map((line, i) => (
                <li key={i} className="border-b border-[#3A352C] pb-4">
                  <div className="flex justify-between gap-4">
                    <span className="font-semibold">
                      {line.quantity > 1 ? `${line.quantity} × ` : ''}
                      {line.name}
                    </span>
                    <span className="shrink-0">{money(line.amount)}</span>
                  </div>
                  {line.description && (
                    <p className="mt-1 whitespace-pre-line text-sm text-[#C2B9AA]">{line.description}</p>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-4 flex justify-between text-lg font-bold">
              <span>{mandate.totalLabel}</span>
              <span>{money(s.amountTotal)}</span>
            </p>

            <form method="post" action="/api/single-pass/pay-link" className="mt-6">
              <input type="hidden" name="session" value={s.id} />
              <input type="hidden" name="locale" value={loc} />
              <input type="hidden" name="termsVersion" value={CURRENT_TERMS_VERSION} />
              <div className="bg-[#FFFFFF] p-4 text-sm leading-relaxed text-[#050505]" data-pay-link-terms="true">
                <div className="flex items-center gap-3">
                  <input
                    id="pay-terms"
                    name="acceptedTerms"
                    value="yes"
                    type="checkbox"
                    required
                    className="h-6 w-6 shrink-0 cursor-pointer accent-[#050505]"
                  />
                  <div>
                    <label htmlFor="pay-terms" className="cursor-pointer">
                      {PAY_LINK_ACCEPT_35[loc]}
                    </label>
                    <a href={`${lp}/terms`} target="_blank" rel="noopener" className="font-bold underline">
                      {mandate.checkboxTermsLink}
                    </a>
                    <label htmlFor="pay-terms" className="cursor-pointer">
                      {mandate.checkboxAfterLink}
                    </label>
                  </div>
                </div>
              </div>
              {sp.e === 'terms' && (
                <p role="alert" className="mt-3 bg-[#7F1D1D] p-3 text-sm font-bold">{ux.errTermsRequired}</p>
              )}
              {sp.e === 'retry' && (
                <p role="alert" className="mt-3 bg-[#7F1D1D] p-3 text-sm font-bold">{ux.errPaymentSession}</p>
              )}
              <button
                type="submit"
                className="mt-5 min-h-[52px] w-full bg-[#F6F1E7] px-6 text-base font-bold text-[#050505]"
              >
                {copy.proceedToPaymentCta}
              </button>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
