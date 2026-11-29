import React from 'react';
import { getBnplStripCopy35 } from '@/lib/i18n/bnplStripCopy35';

export type BnplStripPlacement = 'after-hero' | 'after-carousel';

export default function BnplPaymentStrip({
  locale,
  placement = 'after-hero',
  className = '',
}: {
  locale: string;
  placement?: BnplStripPlacement;
  className?: string;
}) {
  const copy = getBnplStripCopy35(locale);

  return (
    <aside
      data-bnpl-strip="A"
      data-bnpl-placement={placement}
      data-no-lightbox="true"
      aria-label={copy.ariaLabel}
      className={`w-full border-y border-[#050505] bg-[#EAE3D5] text-[#050505] ${className}`.trim()}
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-3.5 px-4 py-3.5 sm:px-6 xl:grid-cols-[minmax(0,1fr)_auto] xl:gap-6 xl:px-8">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-block bg-[#050505] px-2 py-0.5 font-mono text-[11px] font-bold text-[#F6F1E7]">
              {copy.kicker}
            </span>
            <span className="font-bold text-[#4A453E]" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-[12px] font-bold text-[#4A453E]">{copy.region}</span>
          </div>
          <div className="mt-1.5 text-[13.5px] leading-[1.38] text-[#050505] sm:text-sm">
            {copy.leadBefore}{' '}
            <strong className="font-extrabold text-[#050505]">Klarna</strong>,{' '}
            <strong className="font-extrabold text-[#050505]">Scalapay</strong>,{' '}
            <strong className="font-extrabold text-[#050505]">Affirm</strong>{' '}
            {copy.conjunctionAnd}{' '}
            <strong className="font-extrabold text-[#050505]">Afterpay / Clearpay</strong>{' '}
            <span className="text-[13px] font-semibold text-[#4A453E]">{copy.channelNote}</span>
          </div>
        </div>

        <ul
          role="list"
          className="grid list-none grid-cols-2 gap-1.5 sm:grid-cols-4 sm:gap-2 xl:flex xl:flex-nowrap xl:items-stretch xl:justify-end"
        >
          <li className="flex min-w-0 items-center gap-1.5 border border-[#050505]/25 bg-[#F6F1E7] px-2 py-1.5 sm:gap-2 sm:px-2.5 xl:shrink-0">
            <svg
              className="h-6 w-6 shrink-0 sm:h-7 sm:w-7"
              viewBox="0 0 32 32"
              width="28"
              height="28"
              aria-hidden="true"
              focusable="false"
            >
              <rect x="0" y="0" width="32" height="32" rx="7" fill="#FFB3C7" />
              <path
                d="M8 7.5h3.8v17H8v-17zm9.6 0h4c0 4.4-1.8 8.3-4.9 10.9l5.5 6.1h-4.8l-5-5.7 1.1-.9c2.7-2.1 4.1-5.6 4.1-10.4z"
                fill="#0A0A0C"
              />
              <circle cx="24.2" cy="22.3" r="2.2" fill="#0A0A0C" />
            </svg>
            <span className="flex min-w-0 flex-col leading-[1.18]">
              <strong className="text-xs font-extrabold leading-tight tracking-tight text-[#050505] sm:whitespace-nowrap sm:text-[13px]">
                Klarna
              </strong>
              <span className="font-mono text-[11px] leading-tight text-[#3D3830] xl:whitespace-nowrap">
                {copy.klarnaSub}
              </span>
            </span>
          </li>

          <li className="flex min-w-0 items-center gap-1.5 border border-[#050505]/25 bg-[#F6F1E7] px-2 py-1.5 sm:gap-2 sm:px-2.5 xl:shrink-0">
            <svg
              className="h-6 w-6 shrink-0 sm:h-7 sm:w-7"
              viewBox="0 0 32 32"
              width="28"
              height="28"
              aria-hidden="true"
              focusable="false"
            >
              <rect x="0" y="0" width="32" height="32" rx="7" fill="#F5CBCB" />
              <path
                d="M16 24.4L8.3 16.6c-2.1-2.1-2.1-5.4 0-7.4 2-2 5.2-1.9 7.1.2l.6.7.6-.7c1.9-2.1 5.1-2.2 7.1-.2 2.1 2 2.1 5.3 0 7.4L16 24.4z"
                fill="#0A0A0C"
              />
            </svg>
            <span className="flex min-w-0 flex-col leading-[1.18]">
              <strong className="text-xs font-extrabold leading-tight tracking-tight text-[#050505] sm:whitespace-nowrap sm:text-[13px]">
                Scalapay
              </strong>
              <span className="font-mono text-[11px] leading-tight text-[#3D3830] xl:whitespace-nowrap">
                {copy.scalapaySub}
              </span>
            </span>
          </li>

          <li className="flex min-w-0 items-center gap-1.5 border border-[#050505]/25 bg-[#F6F1E7] px-2 py-1.5 sm:gap-2 sm:px-2.5 xl:shrink-0">
            <svg
              className="h-6 w-6 shrink-0 sm:h-7 sm:w-7"
              viewBox="0 0 32 32"
              width="28"
              height="28"
              aria-hidden="true"
              focusable="false"
            >
              <rect x="0" y="0" width="32" height="32" rx="7" fill="#4343EC" />
              <path
                d="M6.8 19.5C6.8 12.6 10.9 7.8 16 7.8s9.2 4.8 9.2 11.7"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M18.7 15.6v7.4h-2.5v-1.1c-.7.8-1.7 1.3-2.9 1.3-2.3 0-4-1.7-4-3.9 0-2.3 1.8-3.9 4.2-3.9 1.1 0 2.1.4 2.7 1.1v-.9h2.5zm-2.5 3.7c0-1.1-.8-1.9-2-1.9s-2 .8-2 1.9.8 1.9 2 1.9 2-.8 2-1.9z"
                fill="#FFFFFF"
              />
            </svg>
            <span className="flex min-w-0 flex-col leading-[1.18]">
              <strong className="text-xs font-extrabold leading-tight tracking-tight text-[#050505] sm:whitespace-nowrap sm:text-[13px]">
                Affirm
              </strong>
              <span className="font-mono text-[11px] leading-tight text-[#3D3830] xl:whitespace-nowrap">
                {copy.affirmSub}
              </span>
            </span>
          </li>

          <li className="flex min-w-0 items-center gap-1.5 border border-[#050505]/25 bg-[#F6F1E7] px-2 py-1.5 sm:gap-2 sm:px-2.5 xl:shrink-0">
            <svg
              className="h-6 w-6 shrink-0 sm:h-7 sm:w-7"
              viewBox="0 0 32 32"
              width="28"
              height="28"
              aria-hidden="true"
              focusable="false"
            >
              <rect x="0" y="0" width="32" height="32" rx="7" fill="#008A33" />
              <path
                d="M16 5.8v2.6m0 15.2v2.6M19.8 11.4c-.5-1.4-2-2.2-3.9-2.2-2.3 0-3.9 1.2-3.9 2.9 0 1.8 1.6 2.5 4.1 3.1 2.6.6 4.2 1.4 4.2 3.4 0 1.9-1.7 3.2-4.3 3.2-2.2 0-3.9-.9-4.5-2.5"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="flex min-w-0 flex-col leading-[1.18]">
              <strong className="text-xs font-extrabold leading-tight tracking-tight text-[#050505] sm:whitespace-nowrap sm:text-[13px]">
                Afterpay / Clearpay
              </strong>
              <span className="font-mono text-[11px] leading-tight text-[#3D3830] xl:whitespace-nowrap">
                {copy.afterpaySub}
              </span>
            </span>
          </li>
        </ul>
      </div>
    </aside>
  );
}
