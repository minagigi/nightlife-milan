'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Mail, MessageCircle, Minus, Plus, ShoppingBag } from 'lucide-react';
import { SITE_CONTACT } from '@/config/contact';
import { getConciergeBookingUrl } from '@/lib/conciergeBooking';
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
  pageUrl?: string;
};

export default function CapodannoOfficialPricingTable({
  locale,
  venueName,
  sourceBasis,
  sellingFastBadge,
  pack,
  conciergeWhatsAppHref,
  pageUrl,
}: Props) {
  const router = useRouter();
  const lp = localePrefix(locale);
  const { addItem, buyNow, currency, formatConvertedEurCents } = useSinglePassCart();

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
  const isWhatsAppOnly = Boolean(pack.whatsappOnly);
  const whatsappOnlyLabel = pack.ui.whatsappOnlyCta || `WhatsApp ${SITE_CONTACT.whatsapp.number}`;
  const soldOutBadgeLabel = pack.ui.soldOutBadgeLabel || 'SOLD OUT';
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
      {!isWhatsAppOnly ? (
        <p
          className="mt-1.5 text-xs font-bold text-[#050505] sm:text-[13px]"
          data-checkout-fee-note
        >
          {pack.ui.topCheckoutFeeNote || pack.ui.feeNoteShort}
        </p>
      ) : null}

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
              const rowSoldOut = Boolean(formula.soldOut);
              const rowWhatsAppOnly = !rowSoldOut && (isWhatsAppOnly || Boolean(formula.whatsappOnly));

              return (
                <tr
                  key={formula.skuId}
                  data-official-sku-row={formula.skuId}
                  data-official-sku-sold-out={rowSoldOut ? 'true' : undefined}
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
                      {rowSoldOut ? (
                        <span
                          data-sold-out-sku-badge={formula.skuId}
                          className="bg-[#B91C1C] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FFFFFF]"
                        >
                          SOLD OUT · {soldOutBadgeLabel}
                        </span>
                      ) : null}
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

                      {rowSoldOut ? (
                        <>
                          <p
                            data-sold-out-sku-status={formula.skuId}
                            className="mt-2.5 bg-[#B91C1C] px-3 py-1.5 text-center font-mono text-xs font-extrabold uppercase tracking-wider text-[#FFFFFF]"
                          >
                            SOLD OUT · {soldOutBadgeLabel}
                          </p>
                          <a
                            href={
                              pageUrl
                                ? getConciergeBookingUrl(
                                    locale,
                                    `${venueName} · ${formula.title} (31/12/2026)`,
                                    pageUrl,
                                  )
                                : conciergeWhatsAppHref
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            data-sold-out-whatsapp-cta={formula.skuId}
                            className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 bg-[#25D366] px-3.5 py-2.5 text-center text-xs font-extrabold text-[#050505] transition hover:bg-[#2EE472]"
                          >
                            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{whatsappOnlyLabel}</span>
                          </a>
                          <p className="mt-3 flex items-start gap-2 border-t border-[#050505]/12 pt-2.5 text-[11px] leading-relaxed text-[#24201B]">
                            <Mail
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#050505]"
                              aria-hidden="true"
                            />
                            <span>concierge@nightlifemilan.com · WhatsApp {SITE_CONTACT.whatsapp.number}</span>
                          </p>
                        </>
                      ) : rowWhatsAppOnly ? (
                        <>
                          <a
                            href={
                              pageUrl
                                ? getConciergeBookingUrl(
                                    locale,
                                    `${venueName} · ${formula.title} (31/12/2026)`,
                                    pageUrl,
                                  )
                                : conciergeWhatsAppHref
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            data-whatsapp-only-cta={formula.skuId}
                            className="mt-3.5 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 bg-[#25D366] px-3.5 py-2.5 text-center text-xs font-extrabold text-[#050505] transition hover:bg-[#2EE472]"
                          >
                            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{whatsappOnlyLabel}</span>
                          </a>
                          <p className="mt-3 flex items-start gap-2 border-t border-[#050505]/12 pt-2.5 text-[11px] leading-relaxed text-[#24201B]">
                            <Mail
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#050505]"
                              aria-hidden="true"
                            />
                            <span>concierge@nightlifemilan.com · WhatsApp {SITE_CONTACT.whatsapp.number}</span>
                          </p>
                        </>
                      ) : (
                        <>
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
                                buyNow([{ skuId: formula.skuId, quantity: qty, dietaryChoice: selectedDietary, channel: 'venue' }]);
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
                        </>
                      )}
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
