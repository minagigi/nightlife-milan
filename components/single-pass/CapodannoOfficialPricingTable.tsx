'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Mail, MessageCircle, Minus, Plus, ShieldCheck, ShoppingBag } from 'lucide-react';
import { SITE_CONTACT } from '@/config/contact';
import { localePrefix } from '@/lib/i18n/locales';
import type { StructuredOfficialVenuePricingPack } from '@/lib/capodanno/officialVenuePricing35';
import { useSinglePassCart } from './SinglePassCartContext';

type Props = {
  locale: string;
  venueName: string;
  sourceBasis: string;
  sellingFastBadge?: string;
  pack: StructuredOfficialVenuePricingPack;
  conciergeWhatsAppHref: string;
};

export default function CapodannoOfficialPricingTable({
  locale,
  venueName,
  sourceBasis,
  sellingFastBadge,
  pack,
  conciergeWhatsAppHref,
}: Props) {
  const router = useRouter();
  const lp = localePrefix(locale);
  const { addItem, currency, formatConvertedEurCents } = useSinglePassCart();

  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    for (const f of pack.officialFormulas) {
      init[f.skuId] = f.minQty;
    }
    return init;
  });

  const [dietaryChoices, setDietaryChoices] = useState<Record<string, string>>({});

  const setRowQty = (skuId: string, minQty: number, maxQty: number, next: number) => {
    const clamped = Math.max(minQty, Math.min(maxQty, next));
    setQuantities((prev) => ({ ...prev, [skuId]: clamped }));
  };

  const setRowDietary = (skuId: string, value: string) => {
    setDietaryChoices((prev) => ({ ...prev, [skuId]: value }));
  };

  const addToCartLabel = pack.ui.addToCartCta || 'Add to Cart';
  const buyNowLabel = pack.ui.buyNowCta || 'Buy Now';
  const dietaryFormLabel = pack.ui.dietaryFormLabel || 'Menu';
  const dietaryStandardLabel = pack.ui.dietaryStandardOptionLabel || 'Standard Menu';
  const dietaryOptions = pack.ui.dietaryOptions ?? [];
  const infoRows = pack.infoRows ?? [];

  return (
    <div id="prezzi-formule" className="scroll-mt-28 bg-[#F6F1E7] text-[#050505]">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#050505] pb-4">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
            01 · {pack.ui.colBuy}
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505] sm:text-3xl">
            {pack.ui.colFormula} · {venueName}
          </h2>
        </div>
        {sellingFastBadge ? (
          <span
            className="bg-[#050505] px-3 py-1 font-mono text-xs font-bold uppercase text-[#F6F1E7]"
            data-selling-fast-badge
          >
            {sellingFastBadge}
          </span>
        ) : null}
      </div>

      <p className="mt-3 text-xs font-medium leading-relaxed text-[#4A453E] sm:text-[13px]">
        {sourceBasis}
      </p>
      <p
        className="mt-1.5 text-xs font-bold text-[#050505] sm:text-[13px]"
        data-checkout-fee-note
      >
        {pack.ui.topCheckoutFeeNote || pack.ui.feeNoteShort}
      </p>

      {/* Two Transparency & Personal Concierge Panels */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Panel A: Why the Fee Applies */}
        <section
          aria-labelledby="fee-transparency-heading"
          data-fee-explanation-panel
          className="flex flex-col justify-between border border-[#050505] bg-[#FFFFFF] p-5 text-[#050505] sm:p-6"
        >
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#5C4415]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#050505]" aria-hidden="true" />
              <span>{pack.feePanel.eyebrow}</span>
            </p>
            <h3
              id="fee-transparency-heading"
              className="mt-2 font-display text-xl font-bold leading-snug text-[#050505]"
            >
              {pack.feePanel.heading}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#24201B] sm:text-[13px]">
              {pack.feePanel.lead}
            </p>
            <ol className="mt-4 space-y-2.5 border-t border-[#050505]/15 pt-3.5 text-xs leading-relaxed text-[#050505] sm:text-[13px]">
              {pack.feePanel.points.map((pt, idx) => (
                <li key={`fee-pt-${idx}`} className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center bg-[#050505] font-mono text-[10px] font-bold text-[#F6F1E7]">
                    0{idx + 1}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Panel B: Personal Concierge Follow-Up via Email & WhatsApp Right After Order */}
        <section
          aria-labelledby="personal-concierge-heading"
          data-personal-concierge-panel
          className="flex flex-col justify-between border border-[#050505] bg-[#050505] p-5 text-[#F6F1E7] sm:p-6"
        >
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#25D366]">
              <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
              <span>{pack.conciergePanel.eyebrow}</span>
            </p>
            <h3
              id="personal-concierge-heading"
              className="mt-2 font-display text-xl font-bold leading-snug text-[#F6F1E7]"
            >
              {pack.conciergePanel.heading}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#EAE3D5] sm:text-[13px]">
              {pack.conciergePanel.lead}
            </p>
            <ul className="mt-4 space-y-2.5 border-t border-[#F6F1E7]/16 pt-3.5 text-xs leading-relaxed text-[#F6F1E7] sm:text-[13px]">
              {pack.conciergePanel.points.map((pt, idx) => (
                <li key={`concierge-pt-${idx}`} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#F6F1E7]/16 pt-4">
            <a
              href={conciergeWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#25D366] px-3.5 py-2 font-mono text-xs font-extrabold text-[#050505] transition hover:bg-[#2EE472]"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>WhatsApp {SITE_CONTACT.whatsapp.number}</span>
            </a>
            <a
              href="mailto:concierge@nightlifemilan.com"
              className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#EAE3D5]/35 bg-[#141311] px-3.5 py-2 font-mono text-xs font-semibold text-[#F6F1E7] transition hover:border-[#F6F1E7]"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>concierge@nightlifemilan.com</span>
            </a>
          </div>
        </section>
      </div>

      {/* Official Venue Price Table with Direct Purchase Beside Each Individual Price */}
      <div
        id="official-tickets-ecommerce"
        data-no-lightbox="true"
        data-official-venue-pricing={pack.venueId}
        data-single-pass-venue={pack.venueId}
        className="mt-7 border-y-2 border-[#050505]"
      >
        <table className="block w-full border-collapse text-start text-sm tabular-nums text-[#050505] md:table">
          <thead className="hidden border-b border-[#050505] bg-[#EAE3D5] font-mono text-xs font-bold uppercase tracking-wider text-[#050505] md:table-header-group">
            <tr>
              <th className="w-[58%] px-4 py-3.5">{pack.ui.colFormula}</th>
              <th className="w-[42%] px-4 py-3.5">{pack.ui.colBuy}</th>
            </tr>
          </thead>
          <tbody className="block divide-y divide-[#050505]/25 md:table-row-group">
            {pack.officialFormulas.map((formula) => {
              const basePriceCents = formula.basePriceCents ?? 0;
              if (basePriceCents <= 0) return null;
              const qty = quantities[formula.skuId] ?? formula.minQty;
              const qtyLabel = pack.ui.qtyLabels[formula.qtyKind];
              const showDietarySelect = Boolean(formula.requiresDietary && !formula.dietaryPreset);
              const selectedDietary =
                formula.dietaryPreset || (dietaryChoices[formula.skuId] || undefined);

              return (
                <tr
                  key={formula.skuId}
                  data-official-sku-row={formula.skuId}
                  className="block scroll-mt-28 py-6 md:table-row md:py-0"
                >
                  {/* Left Cell: Thorough Point-by-Point Explanation */}
                  <td className="block align-top md:table-cell md:px-4 md:py-6 md:pr-7">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="bg-[#050505] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#F6F1E7]">
                        {formula.arrivalTime}
                      </span>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#5C4415]">
                        {formula.categoryEyebrow}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#050505] sm:text-2xl">
                      {formula.title}
                    </h3>

                    <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#24201B]">
                      {formula.subtitle}
                    </p>

                    <ul className="mt-3.5 space-y-2 border-t border-[#050505]/12 pt-3 text-xs leading-relaxed text-[#050505] sm:text-[13px]">
                      {formula.points.map((point, idx) => (
                        <li key={`${formula.skuId}-pt-${idx}`} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#050505]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {formula.showSoloSinglePassAnchor && pack.dedicatedSinglePass ? (
                      <p className="mt-3.5 border-l-2 border-[#050505] bg-[#EAE3D5] px-3 py-2 text-xs font-semibold text-[#050505]">
                        {pack.ui.soloHintPre}{' '}
                        <a
                          href="#single-pass-dedicato"
                          className="font-bold underline decoration-2 underline-offset-4 hover:text-[#5C4415]"
                        >
                          {pack.ui.soloHintLink}
                        </a>
                      </p>
                    ) : null}
                  </td>

                  {/* Right Cell: Price + Direct Purchase + Personal Concierge Follow-Up */}
                  <td className="mt-4 block align-top md:mt-0 md:table-cell md:px-4 md:py-6">
                    <div className="border border-[#050505]/30 bg-[#FFFFFF] p-4 sm:p-5">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
                        {pack.ui.listPriceLbl}
                      </p>

                      <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                        <span className="font-display text-3xl font-extrabold tracking-tight text-[#050505]">
                          {formula.formattedEurPrice}
                        </span>
                        <span className="text-xs font-semibold text-[#3D3830]">
                          {formula.unitLabel}
                        </span>
                      </div>

                      {currency !== 'EUR' ? (
                        <p className="mt-0.5 font-mono text-xs font-bold text-[#5C4415]">
                          (~{formatConvertedEurCents(basePriceCents)})
                        </p>
                      ) : null}

                      <p className="mt-1.5 text-xs font-semibold text-[#5C4415]">
                        {pack.ui.feeNoteShort}
                      </p>

                      {/* Quantity Stepper */}
                      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#050505]/12 pt-3">
                        <span className="font-mono text-xs font-bold text-[#050505]">
                          {qtyLabel}
                        </span>
                        <div className="inline-flex items-center border border-[#050505] bg-[#F6F1E7]">
                          <button
                            type="button"
                            onClick={() =>
                              setRowQty(formula.skuId, formula.minQty, formula.maxQty, qty - 1)
                            }
                            disabled={qty <= formula.minQty}
                            aria-label={`${qtyLabel} -1`}
                            className="inline-flex h-9 w-9 items-center justify-center text-[#050505] transition hover:bg-[#EAE3D5] disabled:opacity-35"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span
                            data-sku-qty={formula.skuId}
                            className="inline-flex min-w-[2.25rem] items-center justify-center font-mono text-xs font-extrabold text-[#050505]"
                          >
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setRowQty(formula.skuId, formula.minQty, formula.maxQty, qty + 1)
                            }
                            disabled={qty >= formula.maxQty}
                            aria-label={`${qtyLabel} +1`}
                            className="inline-flex h-9 w-9 items-center justify-center text-[#050505] transition hover:bg-[#EAE3D5] disabled:opacity-35"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      {/* Optional Dietary Preference Selector */}
                      {showDietarySelect && dietaryOptions.length > 0 ? (
                        <div className="mt-3">
                          <label
                            htmlFor={`dietary-${formula.skuId}`}
                            className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#4A453E]"
                          >
                            {dietaryFormLabel}
                          </label>
                          <select
                            id={`dietary-${formula.skuId}`}
                            value={dietaryChoices[formula.skuId] || ''}
                            onChange={(e) => setRowDietary(formula.skuId, e.target.value)}
                            className="mt-1 min-h-[38px] w-full border border-[#050505] bg-[#F6F1E7] px-2.5 py-1.5 text-xs font-semibold text-[#050505]"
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

                      {/* Direct Action Buttons */}
                      <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <button
                          type="button"
                          onClick={() =>
                            addItem(
                              formula.skuId,
                              qty,
                              selectedDietary,
                              true,
                              undefined,
                              undefined,
                              'venue',
                            )
                          }
                          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-[#050505] bg-[#FFFFFF] px-3 py-2.5 text-xs font-bold text-[#050505] transition hover:bg-[#050505] hover:text-[#F6F1E7]"
                        >
                          <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{addToCartLabel}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            addItem(
                              formula.skuId,
                              qty,
                              selectedDietary,
                              false,
                              undefined,
                              undefined,
                              'venue',
                            );
                            router.push(`${lp}/checkout`);
                          }}
                          className="inline-flex min-h-[44px] items-center justify-center bg-[#25D366] px-3.5 py-2.5 text-xs font-extrabold text-[#050505] transition hover:bg-[#2EE472]"
                        >
                          {buyNowLabel}
                        </button>
                      </div>

                      {/* Immediate Personal Concierge Email + WhatsApp Guarantee */}
                      <p className="mt-3 flex items-start gap-2 border-t border-[#050505]/12 pt-2.5 text-[11px] leading-relaxed text-[#24201B]">
                        <MessageCircle
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#050505]"
                          aria-hidden="true"
                        />
                        <span>{pack.ui.rowConcierge}</span>
                      </p>
                    </div>
                  </td>
                </tr>
              );
            })}

            {/* Informational / On-Request / At-the-Door Official Rate Rows */}
            {infoRows.map((info) => (
              <tr
                key={info.id}
                data-official-info-row={info.id}
                className="block bg-[#F1EAD9]/65 py-6 md:table-row md:py-0"
              >
                <td className="block align-top md:table-cell md:px-4 md:py-6 md:pr-7">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#5C4415]">
                    {info.categoryEyebrow}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-[#050505] sm:text-2xl">
                    {info.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#24201B]">
                    {info.details}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-t border-[#050505]/12 pt-2.5 text-xs leading-relaxed text-[#050505]">
                    {info.points.map((pt, idx) => (
                      <li key={`${info.id}-pt-${idx}`} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#050505]"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </td>

                <td className="mt-4 block align-top md:mt-0 md:table-cell md:px-4 md:py-6">
                  <div className="border border-[#050505]/30 bg-[#FFFFFF] p-4 sm:p-5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
                      {pack.ui.listPriceLbl}
                    </p>
                    <p className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#050505]">
                      {info.priceLabel}
                    </p>
                    <a
                      href={conciergeWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3.5 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 bg-[#25D366] px-3.5 py-2.5 text-center text-xs font-extrabold text-[#050505] transition hover:bg-[#2EE472]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{info.ctaLabel}</span>
                    </a>
                    <p className="mt-3 flex items-start gap-2 border-t border-[#050505]/12 pt-2.5 text-[11px] leading-relaxed text-[#24201B]">
                      <Mail
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#050505]"
                        aria-hidden="true"
                      />
                      <span>concierge@nightlifemilan.com · WhatsApp {SITE_CONTACT.whatsapp.number}</span>
                    </p>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
