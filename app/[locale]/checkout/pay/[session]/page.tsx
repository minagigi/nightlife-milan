import type { Metadata } from 'next';
import { DEFAULT_LOCALE, getLocaleDef, localePrefix, type LocaleCode } from '@/lib/i18n/locales';
import { getCheckoutUxCopy } from '@/lib/single-pass/checkoutUx35';
import { getSinglePassCopy } from '@/lib/single-pass/i18n35';
import { CURRENT_TERMS_VERSION, getMandateCopy35 } from '@/lib/single-pass/mandateCopy35';
import { PAY_LINK_ACCEPT_35, PAY_LINK_TAX_ID_35, payLinkAddressLabels } from '@/lib/single-pass/payLinkCopy35';
import { getPayLinkSession } from '@/lib/single-pass/payLink';
import { PUBLIC_PAYMENT_PUBLISHABLE_KEY } from '@/lib/single-pass/paymentPublicKey';
import { countryFromPhone, listCountries } from '@/lib/single-pass/payLinkCountries';
import PayLinkCheckout from '@/components/single-pass/PayLinkCheckout';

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
}: {
  params: Promise<{ locale: string; session: string }>;
}) {
  const { locale, session } = await params;
  const loc = (getLocaleDef(locale)?.code || DEFAULT_LOCALE) as LocaleCode;
  const lp = localePrefix(loc);
  const copy = getSinglePassCopy(loc);
  const ux = getCheckoutUxCopy(loc);
  const mandate = getMandateCopy35(loc);
  const s = await getPayLinkSession(session);
  const money = (cents: number) =>
    new Intl.NumberFormat(loc, { style: 'currency', currency: s?.currency || 'EUR' }).format(cents / 100);

  const m = s?.metadata || {};
  const phone = m.telefono || (m.whatsapp ? `+${m.whatsapp.replace(/\D/g, '')}` : '');
  const guests = Number.parseInt(m.persone || '', 10);
  const booking = [
    m.evento || m.locale,
    m.data_evento,
    m.orario,
    guests > 0 ? `${guests} ${guests === 1 ? ux.guestUnitSingular : ux.guestsUnit}` : '',
  ].filter(Boolean);

  return (
    <main className="min-h-screen bg-[#050505] text-[#F6F1E7]">
      <div className={s?.status === 'open' ? 'w-full' : 'mx-auto w-full max-w-xl px-4 pb-16 pt-12'}>
        {s?.status === 'complete' ? (
          <>
            <h1 className="font-display text-3xl font-bold">
              {s.paid ? copy.thankYouHeading : copy.paymentProcessingLabel}
            </h1>
            <p className="mt-6 text-base leading-relaxed">
              WhatsApp{' '}
              <a className="font-bold underline" href="https://wa.me/393519127047">
                +39 351 912 7047
              </a>
            </p>
          </>
        ) : !s || s.status !== 'open' ? (
          <p className="mt-6 text-base leading-relaxed">
            {CLOSED[loc] || CLOSED.en}{' '}
            <a className="font-bold underline" href="https://wa.me/393519127047">
              +39 351 912 7047
            </a>
          </p>
        ) : (
          <PayLinkCheckout
            session={s.id}
            locale={loc}
            clientSecret={s.clientSecret}
            publishableKey={PUBLIC_PAYMENT_PUBLISHABLE_KEY}
            returnPath={`${lp}/checkout/pay/${s.id}`}
            totalText={money(s.amountTotal)}
            termsVersion={CURRENT_TERMS_VERSION}
            countries={listCountries(loc)}
            initial={{
              fullName: m.cliente || '',
              age: /^\d{2}$/.test(m.eta || '') ? m.eta : '',
              country: m.paese || countryFromPhone(phone),
              whatsapp: phone,
              email: m.email || '',
              address: m.indirizzo_fatturazione || '',
              postcode: m.cap || '',
              city: m.citta || '',
              taxId: m.codice_fiscale || '',
              notes: m.note || '',
            }}
            labels={{
              fields: {
                fullName: ux.fieldLabelFullName,
                age: ux.fieldLabelAge,
                country: ux.fieldLabelCountry,
                whatsapp: ux.fieldLabelWhatsapp,
                email: ux.fieldLabelEmail,
                ...payLinkAddressLabels(loc),
                taxId: PAY_LINK_TAX_ID_35[loc],
                notes: copy.formDietary,
              },
              errors: {
                fullName: ux.errFullName,
                age: ux.errAgeInvalid,
                country: ux.errCountry,
                whatsapp: ux.errWhatsapp,
                email: ux.errEmail,
              },
              terms: ux.errTermsRequired,
              retry: ux.errPaymentSession,
              required: ux.requiredBadge,
              optional: ux.optionalBadge,
              pay: copy.paySafelyCta,
              processing: copy.paymentProcessingLabel,
              stepDetails: copy.stepDetailsLabel.replace(/^1\.\s*/, '').replace(/ [&·] .*$/, ''),
              stepPayment: copy.stepPaymentLabel.replace(/^2\.\s*/, ''),
            }}
            termsLabel={
              <>
                <label htmlFor="pay-terms" className="cursor-pointer">
                  {PAY_LINK_ACCEPT_35[loc]}
                </label>
                <a href={`${lp}/terms`} target="_blank" rel="noopener" className="font-bold underline">
                  {mandate.checkboxTermsLink}
                </a>
                <label htmlFor="pay-terms" className="cursor-pointer">
                  {mandate.checkboxAfterLink}
                </label>
              </>
            }
          >
            <div className="bg-[#050505] text-[#F6F1E7]">
              <div className="mx-auto max-w-4xl px-4 pb-10 pt-8 sm:px-6 lg:px-8">
                <h1 className="border-b border-[#F6F1E7]/16 pb-6 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
                  {copy.checkoutTitle}
                </h1>
                {booking.length > 0 && <p className="mt-6 font-semibold tabular-nums">{booking.join(' · ')}</p>}
                <ul className="mt-4 space-y-3">
                  {s.lines.map((line, i) => (
                    <li key={i} className="border border-[#F6F1E7]/18 bg-[#141311] p-4 sm:p-5">
                      <div className="flex items-baseline justify-between gap-4">
                        <h2 className="font-display text-xl font-bold">
                          {line.quantity > 1 ? `${line.quantity} × ` : ''}
                          {i === 0 && m.prodotto && !line.name.includes(m.prodotto)
                            ? `${m.prodotto} · ${line.name}`
                            : line.name}
                        </h2>
                        <span className="shrink-0 font-display text-2xl font-extrabold tabular-nums">
                          {money(line.amount)}
                        </span>
                      </div>
                      {line.description && (
                        <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#EAE3D5]">
                          {line.description}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="border-y border-[#050505] bg-[#EAE3D5] py-8 text-[#050505]">
              <dl className="mx-auto max-w-4xl space-y-2.5 px-4 text-sm tabular-nums sm:px-6 sm:text-base lg:px-8">
                {s.lines.length > 1 &&
                  s.lines.map((line, i) => (
                    <div key={i} className="flex justify-between gap-4 text-[#4A453E]">
                      <dt>{line.name}</dt>
                      <dd className="shrink-0 font-semibold text-[#050505]">{money(line.amount)}</dd>
                    </div>
                  ))}
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-base font-extrabold uppercase">{mandate.totalLabel}</dt>
                  <dd className="font-display text-3xl font-extrabold sm:text-4xl">{money(s.amountTotal)}</dd>
                </div>
              </dl>
            </div>
          </PayLinkCheckout>
        )}
      </div>
    </main>
  );
}
