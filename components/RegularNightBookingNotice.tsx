import React from 'react';
import { getRegularNightBookingCopy35 } from '@/lib/i18n/regularNightBookingCopy35';

/** Serate regolari: prenotiamo, non vendiamo biglietti (regola dell'utente, 3 dic 2026). */
export default function RegularNightBookingNotice({
  locale,
  hasXceedLink = false,
  className = '',
}: {
  locale: string;
  hasXceedLink?: boolean;
  className?: string;
}) {
  const copy = getRegularNightBookingCopy35(locale);

  return (
    <aside
      data-regular-night-notice
      data-no-lightbox="true"
      aria-label={copy.ariaLabel}
      className={`w-full border-y border-[#050505] bg-[#EAE3D5] text-[#050505] ${className}`.trim()}
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-3.5 px-4 py-4 sm:px-6 xl:grid-cols-[minmax(0,1fr)_auto] xl:gap-8 xl:px-8">
        <div className="min-w-0">
          <span className="inline-block bg-[#050505] px-2 py-0.5 font-mono text-[11px] font-bold text-[#F6F1E7]">
            {copy.kicker}
          </span>
          <div className="mt-1.5 text-sm font-semibold leading-[1.42] text-[#050505] sm:text-[15px]">
            {copy.lead}
          </div>
          {hasXceedLink ? (
            <div data-regular-night-xceed className="mt-1 text-[13px] leading-[1.42] text-[#3D3830]">
              {copy.xceedNote}
            </div>
          ) : null}
        </div>

        <ul role="list" className="grid list-none grid-cols-1 gap-2 sm:grid-cols-2">
          <li
            data-regular-night-slot="before-23"
            className="border border-[#050505]/25 bg-[#F6F1E7] px-3 py-2 text-[13px] font-semibold leading-[1.38] xl:max-w-[290px]"
          >
            {copy.before23}
          </li>
          <li
            data-regular-night-slot="after-2230"
            className="border border-[#050505]/25 bg-[#F6F1E7] px-3 py-2 text-[13px] font-semibold leading-[1.38] xl:max-w-[290px]"
          >
            {copy.after2230}
          </li>
        </ul>
      </div>
    </aside>
  );
}
