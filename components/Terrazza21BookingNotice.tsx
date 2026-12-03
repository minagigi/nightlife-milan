import React from 'react';
import { getTerrazza21BookingCopy35 } from '@/lib/i18n/terrazza21BookingCopy35';

/** Solo Terrazza Duomo 21, serate regolari: tavoli e ingressi su prenotazione, niente biglietti. */
export default function Terrazza21BookingNotice({ locale }: { locale: string }) {
  const copy = getTerrazza21BookingCopy35(locale);

  return (
    <aside
      data-terrazza21-booking-notice
      data-no-lightbox="true"
      aria-label={copy.ariaLabel}
      className="w-full border-y border-[#050505] bg-[#EAE3D5] text-[#050505]"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-3.5 px-4 py-4 sm:px-6 xl:grid-cols-[minmax(0,1fr)_auto] xl:gap-8 xl:px-8">
        <div className="min-w-0">
          <span className="inline-block bg-[#050505] px-2 py-0.5 font-mono text-[11px] font-bold text-[#F6F1E7]">
            {copy.kicker}
          </span>
          <div className="mt-1.5 text-sm font-semibold leading-[1.42] text-[#050505] sm:text-[15px]">
            {copy.lead}
          </div>
        </div>

        <ul role="list" className="grid list-none grid-cols-1 gap-2 sm:grid-cols-2">
          <li className="border border-[#050505]/25 bg-[#F6F1E7] px-3 py-2 text-[13px] font-semibold leading-[1.38] xl:max-w-[290px]">
            {copy.before23}
          </li>
          <li className="border border-[#050505]/25 bg-[#F6F1E7] px-3 py-2 text-[13px] font-semibold leading-[1.38] xl:max-w-[290px]">
            {copy.after2230}
          </li>
        </ul>
      </div>
    </aside>
  );
}
