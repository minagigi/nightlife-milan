/** Shown on every public page; checkout pages carry only the terms checkbox. */
export default function BookingFeeNotice({ title, intro, terms }: { title: string; intro: string; terms: string }) {
  return (
    <aside
      data-booking-fee-notice="true"
      aria-label={title}
      className="nlm-cv-below-fold border-t border-[#F6F1E7]/14 bg-[#0B0A09] px-6 py-14 text-[#F6F1E7] sm:px-12 sm:py-20"
    >
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
        <p className="font-display text-3xl font-bold leading-tight text-balance sm:text-4xl">{title}</p>
        <div className="max-w-[62ch]">
          <p className="text-base leading-relaxed text-[#EAE3D5]">{intro}</p>
          <p className="mt-5 border-t border-[#F6F1E7]/18 pt-5 text-sm leading-relaxed text-[#C2B9AA]">{terms}</p>
        </div>
      </div>
    </aside>
  );
}
