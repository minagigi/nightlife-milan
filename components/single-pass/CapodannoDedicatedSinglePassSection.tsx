'use client';

import React from 'react';
import { ArrowRight, Users } from 'lucide-react';
import Link from '@/components/LocalizedLink';
import {
  getEventLayoutSectionsCopy35,
  interpolateLayoutTpl,
} from '@/lib/i18n/eventLayoutSections35';
import { localePrefix } from '@/lib/i18n/locales';
import type { StructuredOfficialVenuePricingPack } from '@/lib/capodanno/officialVenuePricing35';

type Props = {
  locale: string;
  pack: StructuredOfficialVenuePricingPack;
  venueName?: string;
};

export default function CapodannoDedicatedSinglePassSection({
  locale,
  pack,
  venueName,
}: Props) {
  const lp = localePrefix(locale);
  const sp = pack.dedicatedSinglePass;
  if (!sp || sp.cards.length === 0) return null;

  const copy = getEventLayoutSectionsCopy35(locale).singlePass;
  const ageBadgeShort = sp.ageBadgeShort || '21+';
  const localizedAgeBand = sp.localizedAgeBand || ageBadgeShort;

  const validCards = sp.cards.filter((c) => (c.basePriceCents ?? 0) > 0);
  const minCard =
    validCards.length > 0
      ? validCards.reduce((min, cur) =>
          (cur.basePriceCents ?? Number.POSITIVE_INFINITY) <
          (min.basePriceCents ?? Number.POSITIVE_INFINITY)
            ? cur
            : min,
        )
      : sp.cards[0];

  const targetAnchorId = `single-pass-${pack.venueId}`;
  const targetHref = `${lp}/single-pass#${targetAnchorId}`;
  const displayVenue = venueName || sp.heading;

  return (
    <div className="border-b border-[#050505] bg-[#12100E] py-12 text-[#F6F1E7]">
      <section
        id="single-pass-dedicato"
        data-single-pass-venue={pack.venueId}
        data-single-pass-dedicated-section="true"
        data-single-pass-referral-only="true"
        data-single-pass-target-anchor={targetAnchorId}
        data-no-lightbox="true"
        className="mx-auto max-w-5xl scroll-mt-28 px-4 sm:px-6 lg:px-8"
      >
        <div className="border border-[#EAE3D5]/25 bg-[#181512] p-6 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-[#EAE3D5]/20 pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#EAE3D5] px-2.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#050505]">
                  SINGLE PASS · {localizedAgeBand}
                </span>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#25D366]">
                  {sp.eyebrow}
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold uppercase leading-tight text-[#F6F1E7] sm:text-3xl">
                {sp.heading}
              </h2>
            </div>

            {minCard?.formattedEurPrice ? (
              <span className="inline-flex shrink-0 items-center self-start border border-[#EAE3D5]/30 bg-[#050505] px-3.5 py-1.5 font-mono text-xs font-bold text-[#F6F1E7] lg:self-auto">
                {interpolateLayoutTpl(copy.fromPriceTpl, {
                  price: minCard.formattedEurPrice,
                })}
              </span>
            ) : null}
          </div>

          {/* Explicit Separation Callout (no Single Pass checkout cards inline on event page) */}
          <div className="mt-5 border-l-4 border-[#25D366] bg-[#12100E] p-4 sm:p-5">
            <p className="text-sm leading-relaxed text-[#EAE3D5]">
              {venueName
                ? interpolateLayoutTpl(copy.bodyTpl, { venue: venueName })
                : sp.separationNotice}
            </p>
          </div>

          {/* 4 Single Pass Pillars */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {sp.pillars.map((pillar, idx) => (
              <div
                key={`sp-pillar-${idx}`}
                className="flex items-start gap-2.5 border border-[#EAE3D5]/18 bg-[#12100E] p-3.5 text-xs leading-relaxed text-[#F6F1E7] sm:text-[13px]"
              >
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                <span>{pillar}</span>
              </div>
            ))}
          </div>

          {/* Direct Referral CTA to the exact event anchor inside /single-pass */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAE3D5]/18 pt-5">
            <Link
              href={targetHref}
              locale={locale}
              data-single-pass-referral-link="true"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#25D366] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#050505] transition hover:bg-[#2EE472]"
            >
              <span>
                {venueName
                  ? interpolateLayoutTpl(copy.ctaTpl, { venue: displayVenue })
                  : sp.hubCtaLabel}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
