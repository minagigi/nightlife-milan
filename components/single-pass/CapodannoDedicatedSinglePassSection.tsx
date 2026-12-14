'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, MessageCircle, Minus, Plus, ShoppingBag, Users } from 'lucide-react';
import Link from '@/components/LocalizedLink';
import { localePrefix } from '@/lib/i18n/locales';
import type { StructuredOfficialVenuePricingPack } from '@/lib/capodanno/officialVenuePricing35';
import { useSinglePassCart } from './SinglePassCartContext';

type Props = {
  locale: string;
  pack: StructuredOfficialVenuePricingPack;
};

export default function CapodannoDedicatedSinglePassSection({ locale, pack }: Props) {
  const router = useRouter();
  const lp = localePrefix(locale);
  const { addItem, currency, formatConvertedEurCents } = useSinglePassCart();
  const sp = pack.dedicatedSinglePass;

  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    for (const c of sp?.cards ?? []) {
      init[c.skuId] = 1;
    }
    return init;
  });

  const [dietaryChoices, setDietaryChoices] = useState<Record<string, string>>({});

  if (!sp || sp.cards.length === 0) return null;

  const setCardQty = (skuId: string, next: number) => {
    const clamped = Math.max(1, Math.min(4, next));
    setQuantities((prev) => ({ ...prev, [skuId]: clamped }));
  };

  const setCardDietary = (skuId: string, value: string) => {
    setDietaryChoices((prev) => ({ ...prev, [skuId]: value }));
  };

  const addToCartLabel = pack.ui.addToCartCta || 'Add to Cart';
  const buyNowLabel = pack.ui.buyNowCta || 'Buy Now';
  const dietaryFormLabel = pack.ui.dietaryFormLabel || 'Menu';
  const dietaryStandardLabel = pack.ui.dietaryStandardOptionLabel || 'Standard Menu';
  const dietaryOptions = pack.ui.dietaryOptions ?? [];
  const ageBadgeShort = sp.ageBadgeShort || '21+';
  const localizedAgeBand = sp.localizedAgeBand || ageBadgeShort;

  return (
    <div className="border-b border-[#050505] bg-[#12100E] py-12 text-[#F6F1E7]">
      <section
        id="single-pass-dedicato"
        data-single-pass-venue={pack.venueId}
        data-single-pass-dedicated-section="true"
        data-no-lightbox="true"
        className="mx-auto max-w-5xl scroll-mt-28 px-4 sm:px-6 lg:px-8"
      >
        {/* Bespoke Single Pass Header */}
        <div className="flex flex-col gap-4 border-b border-[#EAE3D5]/22 pb-6 lg:flex-row lg:items-end lg:justify-between">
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

          <Link
            href={`${lp}/single-pass`}
            locale={locale}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center border border-[#EAE3D5] bg-[#1B1815] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#F6F1E7] transition hover:bg-[#EAE3D5] hover:text-[#050505]"
          >
            {sp.hubCtaLabel}
          </Link>
        </div>

        {/* Explicit Separation Callout */}
        <div className="mt-5 border-l-4 border-[#25D366] bg-[#1B1815] p-4 sm:p-5">
          <p className="text-sm leading-relaxed text-[#EAE3D5]">{sp.separationNotice}</p>
        </div>

        {/* 4 Ad-Hoc Single Pass Pillars */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {sp.pillars.map((pillar, idx) => (
            <div
              key={`sp-pillar-${idx}`}
              className="flex items-start gap-2.5 border border-[#EAE3D5]/18 bg-[#181512] p-3.5 text-xs leading-relaxed text-[#F6F1E7] sm:text-[13px]"
            >
              <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
              <span>{pillar}</span>
            </div>
          ))}
        </div>

        {/* Dedicated Single Pass Package Cards (channel = 'single-pass') */}
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
          {sp.cards.map((card, idx) => {
            const basePriceCents = card.basePriceCents ?? 0;
            if (basePriceCents <= 0) return null;
            const qty = quantities[card.skuId] ?? 1;
            const isFlagship = idx === 0;
            const showDietarySelect = Boolean(card.requiresDietary && !card.dietaryPreset);
            const selectedDietary =
              card.dietaryPreset || (dietaryChoices[card.skuId] || undefined);

            return (
              <article
                key={card.skuId}
                data-single-pass-sku-card={card.skuId}
                className={`flex scroll-mt-28 flex-col justify-between border border-[#EAE3D5]/28 bg-[#1B1815] p-5 sm:p-6 ${
                  isFlagship ? 'md:col-span-2 lg:grid lg:grid-cols-12 lg:gap-8' : ''
                }`}
              >
                <div className={isFlagship ? 'lg:col-span-7' : ''}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#EAE3D5]">
                      {card.categoryLabel}
                    </span>
                    <span className="bg-[#EAE3D5]/15 px-2.5 py-0.5 font-mono text-xs font-bold text-[#F6F1E7]">
                      {card.arrivalTime} · {ageBadgeShort}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#F6F1E7] sm:text-2xl">
                    {card.title}
                  </h3>

                  <ul className="mt-3.5 space-y-2 border-t border-[#EAE3D5]/14 pt-3 text-xs leading-relaxed text-[#EAE3D5] sm:text-[13px]">
                    {card.points.map((pt, ptIdx) => (
                      <li key={`${card.skuId}-sp-pt-${ptIdx}`} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-5 flex flex-col justify-between border-t border-[#EAE3D5]/16 pt-4 ${
                    isFlagship
                      ? 'lg:col-span-5 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0'
                      : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="font-display text-3xl font-extrabold tabular-nums text-[#F6F1E7]">
                          {card.formattedEurPrice}
                        </span>
                        <span className="ml-2 text-xs font-semibold text-[#C2B9AA]">
                          {card.unitLabel}
                        </span>
                        {currency !== 'EUR' ? (
                          <span className="ml-2 font-mono text-xs font-bold text-[#EAE3D5]">
                            (~{formatConvertedEurCents(basePriceCents)})
                          </span>
                        ) : null}
                      </div>

                      {/* Quantity Stepper (1..4 Single Pass seats) */}
                      <div className="inline-flex items-center border border-[#EAE3D5]/40 bg-[#12100E]">
                        <button
                          type="button"
                          onClick={() => setCardQty(card.skuId, qty - 1)}
                          disabled={qty <= 1}
                          aria-label="Single Pass -1"
                          className="inline-flex h-8 w-8 items-center justify-center text-[#F6F1E7] transition hover:bg-[#EAE3D5]/15 disabled:opacity-35"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="inline-flex min-w-[2rem] items-center justify-center font-mono text-xs font-extrabold text-[#F6F1E7]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setCardQty(card.skuId, qty + 1)}
                          disabled={qty >= 4}
                          aria-label="Single Pass +1"
                          className="inline-flex h-8 w-8 items-center justify-center text-[#F6F1E7] transition hover:bg-[#EAE3D5]/15 disabled:opacity-35"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <p className="mt-1.5 text-xs font-medium text-[#EAE3D5]">
                      {pack.ui.feeNoteShort}
                    </p>

                    {showDietarySelect && dietaryOptions.length > 0 ? (
                      <div className="mt-3">
                        <label
                          htmlFor={`sp-dietary-${card.skuId}`}
                          className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#C2B9AA]"
                        >
                          {dietaryFormLabel}
                        </label>
                        <select
                          id={`sp-dietary-${card.skuId}`}
                          value={dietaryChoices[card.skuId] || ''}
                          onChange={(e) => setCardDietary(card.skuId, e.target.value)}
                          className="mt-1 min-h-[38px] w-full border border-[#EAE3D5]/40 bg-[#12100E] px-2.5 py-1.5 text-xs font-semibold text-[#F6F1E7]"
                        >
                          <option value="">{dietaryStandardLabel}</option>
                          {dietaryOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-4">
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() =>
                          addItem(
                            card.skuId,
                            qty,
                            selectedDietary,
                            true,
                            undefined,
                            undefined,
                            'single-pass',
                          )
                        }
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-[#EAE3D5] bg-[#12100E] px-3 py-2.5 text-xs font-bold text-[#F6F1E7] transition hover:bg-[#EAE3D5] hover:text-[#050505]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{addToCartLabel}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          addItem(
                            card.skuId,
                            qty,
                            selectedDietary,
                            false,
                            undefined,
                            undefined,
                            'single-pass',
                          );
                          router.push(`${lp}/checkout`);
                        }}
                        className="inline-flex min-h-[44px] items-center justify-center bg-[#25D366] px-3.5 py-2.5 text-xs font-extrabold text-[#050505] transition hover:bg-[#2EE472]"
                      >
                        {buyNowLabel}
                      </button>
                    </div>

                    <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-[#C2B9AA]">
                      <MessageCircle
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#25D366]"
                        aria-hidden="true"
                      />
                      <span>{pack.ui.rowConcierge}</span>
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
