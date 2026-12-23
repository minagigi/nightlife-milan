/** Outline of the card fields while the payment form loads, so the box is never blank. */
export default function PaymentFieldsSkeleton() {
  const bar = 'bg-[#EAE3D5]';
  return (
    <div
      aria-hidden="true"
      data-payment-skeleton="true"
      className="pointer-events-none z-10 space-y-2 bg-[#FFFFFF] [grid-area:1/1] motion-safe:animate-pulse"
    >
      <div className="border border-[#050505]/40 p-4">
        <div className="flex items-center gap-3">
          <span className="h-4 w-4 rounded-full border-[5px] border-[#050505]/60" />
          <span className={`h-4 w-28 ${bar}`} />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-[2fr_1fr_1fr]">
          <span className={`col-span-2 h-11 sm:col-span-1 ${bar}`} />
          <span className={`h-11 ${bar}`} />
          <span className={`h-11 ${bar}`} />
        </div>
      </div>
      {['w-24', 'w-20', 'w-28'].map((w) => (
        <div key={w} className="flex h-12 items-center gap-3 border border-[#050505]/40 px-4">
          <span className="h-4 w-4 rounded-full border border-[#050505]/60" />
          <span className={`h-4 ${w} ${bar}`} />
        </div>
      ))}
    </div>
  );
}
