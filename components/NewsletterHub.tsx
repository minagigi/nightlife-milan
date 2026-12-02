'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { localePrefix } from '@/lib/i18n/localeRegistry';
import { getNewsletterConsentCopy } from '@/lib/i18n/newsletterConsent35';
import { getConciergeBookingUrl, resolveFullPageUrl } from '@/lib/conciergeBooking';

interface NewsletterHubProps {
  lang: string;
  privacyHref?: string;
  labels?: {
    heading?: string;
    description: string;
    welcome: string;
    emailPlaceholder: string;
    invalidEmail: string;
    subscribe: string;
  };
}

export default function NewsletterHub({ lang, privacyHref, labels }: NewsletterHubProps) {
  const pathname = usePathname() || '/';
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error_email' | 'error_consent'>('idle');

  const lp = localePrefix(lang);
  const consentCopy = getNewsletterConsentCopy(lang);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setStatus('error_email');
      return;
    }
    if (!consent) {
      setStatus('error_consent');
      return;
    }

    const pageUrl =
      typeof window !== 'undefined' ? window.location.href : resolveFullPageUrl(pathname, lang);
    const waUrl = getConciergeBookingUrl(lang, `Inner Circle Dispatch · Email: ${email}`, pageUrl);

    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setStatus('success');
    setEmail('');
    setConsent(false);
  };

  const isIt = lang === 'it';
  const placeholderText = labels?.emailPlaceholder || (isIt ? 'La tua email' : 'Your email address');
  const isEmailError = status === 'error_email';
  const isConsentError = status === 'error_consent';

  return (
    <div className="w-full bg-[#0B0A09] text-[#F6F1E7] border-t border-[#F6F1E7]/14 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-[#F6F1E7] mb-3">
          {labels?.heading || (isIt ? "Entra nell'Inner Circle" : 'Join the Inner Circle')}
        </h2>
        <p className="mx-auto max-w-[58ch] text-[#DED8CC] text-base sm:text-lg mb-8">
          {labels?.description || (isIt ? 'Ricevi i migliori tavoli e le liste segrete ogni giovedì.' : 'Get the best tables and secret guestlists every Thursday.')}
        </p>

        {status === 'success' ? (
          <div className="bg-[#141311] border border-[#25D366] p-6 inline-block">
            <p className="text-[#25D366] font-display text-2xl font-bold">
              {labels?.welcome || (isIt ? 'Benvenuto nel club.' : 'Welcome to the club.')}
            </p>
          </div>
        ) : (
          <form
            noValidate
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 max-w-xl mx-auto bg-[#141311] p-3.5 border border-[#EAE3D5]/28"
          >
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <label htmlFor="newsletter-email-input" className="sr-only">
                  {placeholderText}
                </label>
                <input
                  id="newsletter-email-input"
                  name="email"
                  type="email"
                  aria-label={placeholderText}
                  aria-invalid={isEmailError ? 'true' : undefined}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (isEmailError) setStatus('idle');
                  }}
                  placeholder={placeholderText}
                  className={`w-full min-h-[48px] bg-[#050505] border ${isEmailError ? 'border-red-500/80' : 'border-[#F6F1E7]/20'} px-5 py-3.5 text-base text-[#F6F1E7] placeholder:text-[#A8A093] focus:outline-none focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366] transition-colors`}
                  required
                />
              </div>
              <button
                type="submit"
                disabled={status === 'loading'}
                className="nlm-pressable min-h-[48px] bg-[#25D366] text-[#050505] font-sans text-[13px] font-bold px-8 py-3.5 hover:bg-[#2EE472] transition-colors duration-200 disabled:opacity-70 whitespace-nowrap"
              >
                {status === 'loading' ? '...' : (labels?.subscribe || (isIt ? 'Iscriviti' : 'Subscribe'))}
              </button>
            </div>

            <div className="flex items-start gap-2.5 px-1 pt-0.5 text-left">
              <input
                id="newsletter-privacy-consent"
                name="privacyConsent"
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  if (isConsentError) setStatus('idle');
                }}
                aria-invalid={isConsentError ? 'true' : undefined}
                required
                className="mt-1 h-4 w-4 shrink-0 accent-[#25D366] cursor-pointer"
              />
              <label
                htmlFor="newsletter-privacy-consent"
                className="font-sans text-xs leading-relaxed text-[#C2B9AA] cursor-pointer"
              >
                {consentCopy.consentPrefix}
                <Link
                  href={privacyHref || `${lp}/privacy`}
                  prefetch={false}
                  className="text-[#F6F1E7] underline underline-offset-2 hover:text-[#25D366]"
                >
                  {consentCopy.privacyLinkLabel}
                </Link>
                {consentCopy.consentSuffix}
              </label>
            </div>

            {(isEmailError || isConsentError) && (
              <p role="alert" className="px-1 text-left text-red-400 text-[13px]">
                {isEmailError
                  ? (labels?.invalidEmail || (isIt ? 'Inserisci un indirizzo email valido.' : 'Please enter a valid email address.'))
                  : consentCopy.consentRequiredError}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
