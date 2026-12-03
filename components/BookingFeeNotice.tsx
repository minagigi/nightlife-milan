'use client';

import { usePathname } from 'next/navigation';

/** Shown on every public page; the pay-link page carries only the terms checkbox. */
export default function BookingFeeNotice({ title, text }: { title: string; text: string }) {
  if (/\/checkout\/pay\//.test(usePathname() || '')) return null;
  return (
    <aside
      data-booking-fee-notice="true"
      aria-label={title}
      className="border-t border-[#F6F1E7]/14 bg-[#0B0A09] px-6 py-8 text-[#F6F1E7] sm:px-12"
    >
      <div className="mx-auto max-w-4xl">
        <p className="text-base font-bold">{title}</p>
        <p className="mt-2 text-sm leading-relaxed text-[#EAE3D5]">{text}</p>
      </div>
    </aside>
  );
}
