import React from 'react';
import { ArrowRight, Users } from 'lucide-react';
import Link from '@/components/LocalizedLink';
import {
  getEventLayoutSectionsCopy35,
  interpolateLayoutTpl,
} from '@/lib/i18n/eventLayoutSections35';
import type { SinglePassEventReferralTarget } from '@/lib/single-pass/eventReferralAnchor';

export interface SinglePassEventReferralSectionProps {
  locale: string;
  venueName: string;
  referral: SinglePassEventReferralTarget | null;
}

export default function SinglePassEventReferralSection({
  locale,
  venueName,
  referral,
}: SinglePassEventReferralSectionProps) {
  if (!referral) return null;
  const copy = getEventLayoutSectionsCopy35(locale).singlePass;

  return (
    <div className="border-b border-[#050505] bg-[#12100E] py-11 text-[#F6F1E7]">
      <section
        id="single-pass-dedicato"
        data-single-pass-dedicated-section="true"
        data-single-pass-referral-only="true"
        data-single-pass-target-anchor={referral.anchorId}
        data-no-lightbox="true"
        className="mx-auto max-w-5xl scroll-mt-28 px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-5 border border-[#EAE3D5]/25 bg-[#181512] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-[#EAE3D5] px-2.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#050505]">
                SINGLE PASS{referral.ageBadgeShort ? ` · ${referral.ageBadgeShort}` : ''}
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#25D366]">
                {copy.eyebrow}
              </span>
            </div>
            <span className="border border-[#EAE3D5]/30 bg-[#050505] px-3 py-1 font-mono text-xs font-bold text-[#F6F1E7]">
              {interpolateLayoutTpl(copy.fromPriceTpl, { price: referral.minPriceFormatted })}
            </span>
          </div>

          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold uppercase leading-tight text-[#F6F1E7] sm:text-3xl">
              {interpolateLayoutTpl(copy.headingTpl, { venue: venueName })}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#EAE3D5]">
              {interpolateLayoutTpl(copy.bodyTpl, { venue: venueName })}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {copy.pillars.map((pillar, idx) => (
              <div
                key={`sp-ref-pillar-${idx}`}
                className="flex items-start gap-2.5 border border-[#EAE3D5]/16 bg-[#12100E] p-3.5 text-xs leading-relaxed text-[#F6F1E7]"
              >
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                <span>{pillar}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#EAE3D5]/16 pt-4">
            <Link
              href={referral.href}
              locale={locale}
              data-single-pass-referral-link="true"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#25D366] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#050505] transition hover:bg-[#2EE472]"
            >
              <span>{interpolateLayoutTpl(copy.ctaTpl, { venue: venueName })}</span>
              <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
