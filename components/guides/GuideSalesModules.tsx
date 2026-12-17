'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Users,
} from 'lucide-react';
import { SITE_CONTACT } from '@/config/contact';
import { useSinglePassCart, type BuyNowLine } from '@/components/single-pass/SinglePassCartContext';
import type {
  GuideSalesContext,
  GuideSerializedSkuDto,
} from '@/lib/guides/guideSalesResolver';
import { getGuideSalesCroCopy35 } from '@/lib/i18n/guideSalesCro35';
import { localePrefix } from '@/lib/i18n/localeRegistry';
import type { SinglePassVenueId } from '@/lib/single-pass/types';

function formatEurMinor(cents: number, locale: string): string {
  const amount = Math.round(cents) / 100;
  const hasDecimals = Math.round(cents) % 100 !== 0;
  try {
    return new Intl.NumberFormat(locale === 'zh' ? 'zh-CN' : locale, {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: hasDecimals ? 2 : 0,
      maximumFractionDigits: hasDecimals ? 2 : 0,
    }).format(amount);
  } catch {
    return `${hasDecimals ? amount.toFixed(2) : Math.round(amount)} EUR`;
  }
}

function buildClientWaHref(rawText: string): string {
  const digits = SITE_CONTACT.whatsapp.number.replace(/\D/g, '');
  const cleaned = rawText.replace(/\u2014/g, ' - ').replace(/!/g, '.').replace(/\s+/g, ' ').trim();
  return `https://wa.me/${digits}?text=${encodeURIComponent(cleaned)}`;
}

export function GuideDirectCheckoutSection({
  locale,
  salesContext,
}: {
  locale: string;
  salesContext: GuideSalesContext;
}) {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { addItem, buyNow, items, parkedItems, currency, formatConvertedEurCents } = useSinglePassCart();
  const copy = getGuideSalesCroCopy35(locale);
  const lp = localePrefix(locale);

  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  useEffect(() => {
    setNowMs(Date.now());
  }, []);

  const liveTickets = useMemo(
    () => salesContext.upcomingOfficialTickets.filter((ev) => ev.endMs > nowMs),
    [salesContext.upcomingOfficialTickets, nowMs],
  );

  const hasSkus = salesContext.venues.length > 0;
  const hasTickets = liveTickets.length > 0;

  type ActiveLane = 'nye-sku' | 'tickets' | 'direct-wa';
  const initialLane: ActiveLane = hasSkus
    ? 'nye-sku'
    : hasTickets
      ? 'tickets'
      : 'direct-wa';

  const [activeLane, setActiveLane] = useState<ActiveLane>(initialLane);
  const [selectedVenueId, setSelectedVenueId] = useState<SinglePassVenueId | null>(
    salesContext.venues[0]?.venueId ?? null,
  );
  const [showAllSkus, setShowAllSkus] = useState(false);
  const [qtyBySku, setQtyBySku] = useState<Record<string, number>>({});
  const [noteBySku, setNoteBySku] = useState<Record<string, string>>({});

  useEffect(() => {
    const onDelegatedClick = (ev: MouseEvent) => {
      const target = (ev.target as HTMLElement | null)?.closest?.('[data-select-sp-venue]') as HTMLElement | null;
      if (!target) return;
      const vid = target.getAttribute('data-select-sp-venue') as SinglePassVenueId | null;
      if (!vid) return;
      if (salesContext.venues.some((v) => v.venueId === vid)) {
        ev.preventDefault();
        setActiveLane('nye-sku');
        setSelectedVenueId(vid);
        setShowAllSkus(false);
        requestAnimationFrame(() => {
          sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    };
    document.addEventListener('click', onDelegatedClick);
    return () => document.removeEventListener('click', onDelegatedClick);
  }, [salesContext.venues]);

  const activeVenue =
    salesContext.venues.find((v) => v.venueId === selectedVenueId) || salesContext.venues[0] || null;

  const visibleSkus = useMemo(() => {
    if (!activeVenue) return [];
    if (salesContext.venues.length <= 1 || showAllSkus || activeVenue.skus.length <= 3) {
      return activeVenue.skus;
    }
    return activeVenue.skus.slice(0, 3);
  }, [activeVenue, salesContext.venues.length, showAllSkus]);

  const getSkuQty = (sku: GuideSerializedSkuDto) => qtyBySku[sku.id] ?? 1;
  const getSkuNote = (sku: GuideSerializedSkuDto) =>
    noteBySku[sku.id] !== undefined ? noteBySku[sku.id] : sku.defaultDietaryNote;

  const hasCompanionInCart = (sku: GuideSerializedSkuDto) =>
    sku.acceptedBaseSkuIds.length === 0 ||
    items.some((it) => it.quantity >= 1 && sku.acceptedBaseSkuIds.includes(it.skuId));

  // I supplementi Aprica non possono superare i posti del pacchetto base.
  const companionQty = (sku: GuideSerializedSkuDto, qty: number) =>
    sku.venueId === 'aprica-world-winter-week' ? qty : 1;

  const handlePayNow = (sku: GuideSerializedSkuDto) => {
    const qty = getSkuQty(sku);
    const note = getSkuNote(sku).trim() || undefined;
    // «Paga ora»: nel checkout va solo questo SKU (con la sua base, se è un supplemento).
    const lines: BuyNowLine[] = [];
    if (sku.companionPrimarySkuId) {
      const baseInCart = [...items, ...parkedItems].find(
        (it) => it.quantity >= 1 && sku.acceptedBaseSkuIds.includes(it.skuId),
      );
      if (baseInCart) {
        lines.push({
          skuId: baseInCart.skuId,
          quantity: baseInCart.quantity,
          dietaryChoice: baseInCart.dietaryChoice,
          addedFromPath: baseInCart.addedFromPath,
          addedFromTitle: baseInCart.addedFromTitle,
          channel: baseInCart.channel,
        });
      } else if (!hasCompanionInCart(sku)) {
        lines.push({
          skuId: sku.companionPrimarySkuId,
          quantity: companionQty(sku, qty),
          dietaryChoice: note,
          addedFromPath: salesContext.guidePath,
          addedFromTitle: salesContext.guideTitle,
          channel: 'venue',
        });
      }
    }
    lines.push({
      skuId: sku.id,
      quantity: qty,
      dietaryChoice: note,
      addedFromPath: salesContext.guidePath,
      addedFromTitle: salesContext.guideTitle,
      channel: 'venue',
    });
    buyNow(lines);
    router.push(`${lp}/checkout`);
  };

  const handleAddToCart = (sku: GuideSerializedSkuDto) => {
    const qty = getSkuQty(sku);
    const note = getSkuNote(sku).trim() || undefined;
    if (sku.companionPrimarySkuId && !hasCompanionInCart(sku)) {
      addItem(
        sku.companionPrimarySkuId,
        companionQty(sku, qty),
        note,
        false,
        salesContext.guidePath,
        salesContext.guideTitle,
        'venue',
      );
    }
    addItem(sku.id, qty, note, true, salesContext.guidePath, salesContext.guideTitle, 'venue');
  };

  const activeVipVenue = salesContext.vipVenues[0] || null;

  const headingText =
    salesContext.venues.length > 1
      ? copy.checkoutHeadingMultiNye
      : hasSkus
        ? copy.checkoutHeadingSingleTpl.replace('{venue}', activeVenue?.venueName || salesContext.leadOfferLabel)
        : copy.checkoutHeadingRegularTpl.replace('{venue}', activeVipVenue?.name || salesContext.leadOfferLabel);

  const showLaneSwitcher = hasTickets && hasSkus;

  const stripDuplicateVenuePrefix = (rawTitle: string, venueName: string): string => {
    let parts = rawTitle.split(/\s*·\s*/);
    if (parts.length < 2) return rawTitle;
    const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
    const firstNorm = norm(parts[0]);
    const venueCore = norm(venueName.split('·')[0]);
    if (firstNorm && venueCore && (firstNorm.startsWith(venueCore) || venueCore.startsWith(firstNorm))) {
      parts = parts.slice(1);
    }
    if (parts.length >= 2) {
      const p0 = norm(parts[0]);
      const p1 = norm(parts[1]);
      const w0 = (parts[0].trim().split(/\s+/)[0] || '').toLowerCase();
      const w1 = (parts[1].trim().split(/\s+/)[0] || '').toLowerCase();
      if ((p0 && p1 && p1.startsWith(p0)) || (w0.length >= 4 && w0 === w1)) {
        parts = parts.slice(1);
      }
    }
    return parts.join(' · ').trim() || rawTitle;
  };

  return (
    <section
      ref={sectionRef}
      id="prenota-ora-guida"
      data-guide-direct-checkout="true"
      data-single-pass-payment-terms="true"
      data-no-lightbox="true"
      className="scroll-mt-36 xl:scroll-mt-44 border-b border-[#050505]/15 bg-[#F6F1E7] py-10 text-[#050505] sm:py-14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="flex flex-col gap-3 border-b border-[#050505]/15 pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-[#3D3830]">
              {salesContext.isNyeGuide ? copy.checkoutEyebrowNye : copy.checkoutEyebrowRegular}
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#050505] sm:text-3xl">
              {headingText}
            </h2>
            {activeVenue && activeLane === 'nye-sku' && (
              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-[#24201B]">
                <span className="font-semibold">{activeVenue.district}</span>
                <span aria-hidden="true">·</span>
                <span dir="ltr" className="font-mono text-[13px] font-bold tabular-nums">
                  {activeVenue.hours}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeVenue.ageBandLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#5C4415]" data-checkout-fee-note>
                  {activeVenue.checkoutFeeNote}
                </span>
              </div>
            )}
          </div>

          {showLaneSwitcher && (
            <div className="flex flex-wrap gap-2">
              {hasSkus && (
                <button
                  type="button"
                  onClick={() => setActiveLane('nye-sku')}
                  className={`min-h-[44px] px-4 py-2 text-sm font-bold transition-colors ${
                    activeLane === 'nye-sku'
                      ? 'bg-[#050505] text-[#F6F1E7]'
                      : 'border border-[#050505]/30 bg-[#EAE3D5] text-[#050505] hover:bg-[#050505] hover:text-[#F6F1E7]'
                  }`}
                >
                  {copy.nyePackagesTab}
                </button>
              )}
              {hasTickets && (
                <button
                  type="button"
                  onClick={() => setActiveLane('tickets')}
                  className={`min-h-[44px] px-4 py-2 text-sm font-bold transition-colors ${
                    activeLane === 'tickets'
                      ? 'bg-[#050505] text-[#F6F1E7]'
                      : 'border border-[#050505]/30 bg-[#EAE3D5] text-[#050505] hover:bg-[#050505] hover:text-[#F6F1E7]'
                  }`}
                >
                  {copy.upcomingTicketsTab}
                </button>
              )}
            </div>
          )}
        </div>

        {/* LANE 1: Direct SinglePass In-Page SKU Checkout */}
        {activeLane === 'nye-sku' && activeVenue && (
          <div className="mt-6">
            {salesContext.venues.length > 1 && (
              <div className="mb-5">
                <div className="mb-2 font-mono text-[12px] font-bold uppercase tracking-wider text-[#3D3830]">
                  {copy.selectVenueLabel}
                </div>
                <div className="flex snap-x gap-2 overflow-x-auto pb-2">
                  {salesContext.venues.map((v) => {
                    const isSelected = v.venueId === activeVenue.venueId;
                    const leadPrimary = v.skus.find((s) => s.isPrimaryStandalone) || v.skus[0];
                    return (
                      <button
                        key={v.venueId}
                        type="button"
                        onClick={() => {
                          setSelectedVenueId(v.venueId);
                          setShowAllSkus(false);
                        }}
                        className={`flex min-h-[46px] shrink-0 snap-start items-center gap-2.5 border px-4 py-2.5 text-start text-sm font-bold transition-colors ${
                          isSelected
                            ? 'border-[#050505] bg-[#050505] text-[#F6F1E7]'
                            : 'border-[#050505]/25 bg-[#EAE3D5] text-[#050505] hover:bg-[#050505] hover:text-[#F6F1E7]'
                        }`}
                      >
                        <span>{v.venueName}</span>
                        {leadPrimary && (
                          <span
                            dir="ltr"
                            className={`px-2 py-0.5 font-mono text-xs font-extrabold tabular-nums ${
                              isSelected
                                ? 'bg-[#25D366] text-[#050505]'
                                : 'bg-[#F6F1E7] text-[#050505]'
                            }`}
                          >
                            {formatEurMinor(leadPrimary.unitTotalCents, locale)}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {visibleSkus.map((sku) => {
                const qty = getSkuQty(sku);
                const note = getSkuNote(sku);
                const lineBase = sku.unitBaseCents * qty;
                const lineFee = sku.unitFeeCents * qty;
                const lineTotal = sku.unitTotalCents * qty;
                const lineInstallment =
                  lineTotal <= 250_000 ? Math.round(lineTotal / 3) : null;
                const needsCompanionAutoAdd =
                  Boolean(sku.companionPrimarySkuId) && !hasCompanionInCart(sku);
                const dynamicWaHref = note
                  ? buildClientWaHref(
                      getGuideSalesCroCopy35(locale)
                        .waPreFilledNyeTpl.replace('{guide}', salesContext.guideTitle)
                        .replace('{guests}', String(qty * sku.guestsPerUnit))
                        .replace('{venue}', sku.venueName)
                        .replace('{formula}', sku.title)
                        .replace('{note}', ` [${note}]`),
                    )
                  : sku.whatsAppHref;

                return (
                  <div
                    key={sku.id}
                    data-guide-sku-card={sku.id}
                    className="flex flex-col justify-between border border-[#050505]/20 bg-[#EAE3D5] p-5"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="bg-[#050505] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#F6F1E7]">
                          {sku.categoryLabel}
                        </span>
                        <span dir="ltr" className="font-mono text-xs font-bold tabular-nums text-[#050505]">
                          {sku.guestsPerUnit > 1 ? `${sku.guestsPerUnit} pax · ` : ''}
                          {sku.arrivalTime}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-bold text-[#050505]">
                        {stripDuplicateVenuePrefix(sku.title, activeVenue.venueName)}
                      </h3>
                      <div className="mt-1.5 text-sm leading-snug text-[#24201B]">
                        {sku.shortDescription}
                      </div>

                      {/* Transparent Price + Mandate Fee + 3x Installment Anchor */}
                      <div className="mt-4 border border-[#050505]/15 bg-[#F6F1E7] p-3.5">
                        <div className="flex items-center justify-between gap-2 text-xs text-[#3D3830]">
                          <span>{salesContext.mandateVenuePriceLabel}</span>
                          <span dir="ltr" className="font-mono font-bold tabular-nums text-[#050505]">
                            {formatEurMinor(lineBase, locale)}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center justify-between gap-2 text-xs text-[#3D3830]">
                          <span className="truncate">{sku.feeLabel}</span>
                          <span dir="ltr" className="shrink-0 font-mono font-bold tabular-nums text-[#050505]">
                            {formatEurMinor(lineFee, locale)}
                          </span>
                        </div>
                        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 border-t border-[#050505]/15 pt-2">
                          <span className="text-sm font-bold text-[#050505]">
                            {salesContext.mandateTotalLabel}
                          </span>
                          <div className="text-end">
                            <strong dir="ltr" className="font-mono text-lg font-extrabold tabular-nums text-[#050505]">
                              {formatEurMinor(lineTotal, locale)}
                            </strong>
                            {currency !== 'EUR' && (
                              <span dir="ltr" className="ms-1.5 font-mono text-xs font-bold text-[#5C4415]">
                                (~{formatConvertedEurCents(lineTotal)})
                              </span>
                            )}
                          </div>
                        </div>
                        {lineInstallment !== null && (
                          <div className="mt-2 flex items-center gap-1.5 bg-[#050505] px-2.5 py-1.5 text-xs font-bold text-[#F6F1E7]">
                            <CreditCard className="h-3.5 w-3.5 shrink-0 text-[#25D366]" aria-hidden="true" />
                            <span>
                              {copy.installment3xTpl.replace(
                                '{amount}',
                                formatEurMinor(lineInstallment, locale),
                              )}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Quantity + Optional Kitchen/Table Note */}
                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-12">
                        <div className="sm:col-span-4">
                          <label
                            htmlFor={`qty-${sku.id}`}
                            className="block text-xs font-bold text-[#050505]"
                          >
                            {copy.guestsQtyLabel}
                          </label>
                          <div className="mt-1 inline-flex items-center border border-[#050505]/30 bg-[#FFFFFF]">
                            <button
                              type="button"
                              aria-label="-"
                              onClick={() =>
                                setQtyBySku((prev) => ({
                                  ...prev,
                                  [sku.id]: Math.max(1, getSkuQty(sku) - 1),
                                }))
                              }
                              className="flex min-h-[44px] min-w-[44px] items-center justify-center text-[#050505] hover:bg-[#EAE3D5]"
                            >
                              <Minus className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <span
                              id={`qty-${sku.id}`}
                              dir="ltr"
                              className="min-w-[36px] text-center font-mono text-sm font-extrabold tabular-nums text-[#050505]"
                            >
                              {qty}
                            </span>
                            <button
                              type="button"
                              aria-label="+"
                              onClick={() =>
                                setQtyBySku((prev) => ({
                                  ...prev,
                                  [sku.id]: Math.min(sku.maxQuantity, getSkuQty(sku) + 1),
                                }))
                              }
                              className="flex min-h-[44px] min-w-[44px] items-center justify-center text-[#050505] hover:bg-[#EAE3D5]"
                            >
                              <Plus className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <div className="sm:col-span-8">
                          <label
                            htmlFor={`note-${sku.id}`}
                            className="block text-xs font-bold text-[#050505]"
                          >
                            {copy.dietaryOptionalLabel}
                          </label>
                          <input
                            id={`note-${sku.id}`}
                            type="text"
                            value={note}
                            onChange={(e) =>
                              setNoteBySku((prev) => ({ ...prev, [sku.id]: e.target.value }))
                            }
                            placeholder={copy.dietaryPlaceholder}
                            className="mt-1 min-h-[44px] w-full border border-[#050505]/30 bg-[#FFFFFF] px-3 py-2 text-sm text-[#050505] placeholder:text-[#5C5852]"
                          />
                          {salesContext.dietaryChipPresets.length > 0 && (
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                              {salesContext.dietaryChipPresets.map((chip) => (
                                <button
                                  key={chip}
                                  type="button"
                                  onClick={() =>
                                    setNoteBySku((prev) => ({
                                      ...prev,
                                      [sku.id]: prev[sku.id] === chip ? '' : chip,
                                    }))
                                  }
                                  className={`px-2 py-1 text-xs font-semibold transition-colors ${
                                    note === chip
                                      ? 'bg-[#050505] text-[#F6F1E7]'
                                      : 'border border-[#050505]/25 bg-[#F6F1E7] text-[#050505] hover:bg-[#050505] hover:text-[#F6F1E7]'
                                  }`}
                                >
                                  {chip}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 border-t border-[#050505]/15 pt-4">
                      {needsCompanionAutoAdd && (
                        <div className="mb-2 text-xs font-semibold text-[#5C4415]">
                          {copy.companionIncludedHint}
                        </div>
                      )}
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handlePayNow(sku)}
                          className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 bg-[#25D366] px-4 py-2.5 text-sm font-extrabold text-[#050505] transition-colors hover:bg-[#20bd5a]"
                        >
                          <span>{copy.payNowCta}</span>
                          <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAddToCart(sku)}
                          className="inline-flex min-h-[46px] items-center justify-center gap-1.5 border border-[#050505] bg-[#FFFFFF] px-3.5 py-2.5 text-sm font-bold text-[#050505] transition-colors hover:bg-[#050505] hover:text-[#F6F1E7]"
                        >
                          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{copy.addToCartCta}</span>
                        </button>
                        <a
                          href={dynamicWaHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[46px] items-center justify-center gap-1.5 border border-[#050505]/40 bg-[#F6F1E7] px-3.5 py-2.5 text-sm font-bold text-[#050505] transition-colors hover:bg-[#050505] hover:text-[#F6F1E7]"
                        >
                          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{copy.askWhatsAppPreFilledCta}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {salesContext.venues.length > 1 && activeVenue.skus.length > 3 && (
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => setShowAllSkus((s) => !s)}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#050505] bg-[#FFFFFF] px-4 py-2 text-sm font-bold text-[#050505] transition-colors hover:bg-[#050505] hover:text-[#F6F1E7]"
                >
                  <span>
                    {showAllSkus
                      ? copy.showLessPackagesLabel
                      : copy.showMorePackagesTpl.replace('{count}', String(activeVenue.skus.length))}
                  </span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* LANE 2: Upcoming Official Club Tickets (Regular non-NYE nights) */}
        {activeLane === 'tickets' && hasTickets && (
          <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
            {liveTickets.map((ev) => (
              <div
                key={ev.id}
                className="flex flex-col justify-between gap-3 border border-[#050505]/20 bg-[#EAE3D5] p-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      dir="ltr"
                      className="bg-[#050505] px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-[#F6F1E7]"
                    >
                      {ev.dateLabel}
                    </span>
                    <span className="text-xs font-bold text-[#3D3830]">
                      {copy.noFeeExternalTicketBadge}
                    </span>
                  </div>
                  <div className="mt-1.5 font-display text-lg font-bold text-[#050505]">
                    {ev.title}
                  </div>
                  <div className="text-sm font-semibold text-[#24201B]">{ev.venueName}</div>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <strong dir="ltr" className="font-mono text-lg font-extrabold tabular-nums text-[#050505]">
                    {formatEurMinor(Math.round(ev.priceEur * 100), locale)}
                  </strong>
                  <a
                    href={ev.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#25D366] px-4 py-2 text-sm font-extrabold text-[#050505] transition-colors hover:bg-[#20bd5a]"
                  >
                    <span>{copy.officialTicketCta}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* LANE 3: Direct WhatsApp Concierge Contact (only when guide has no online SKUs or dated tickets) */}
        {!hasSkus && !hasTickets && (
          <div className="mt-6 flex flex-col justify-between gap-4 border border-[#050505]/20 bg-[#EAE3D5] p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="max-w-2xl">
              <div className="text-sm font-bold text-[#050505]">{copy.vipMinSpendNote}</div>
              <div className="mt-1 text-sm text-[#3D3830]">{copy.pillar4Body}</div>
            </div>
            <a
              href={salesContext.heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 bg-[#25D366] px-6 py-3 text-sm font-extrabold text-[#050505] transition-colors hover:bg-[#20bd5a]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{salesContext.heroSecondaryWaLabel}</span>
            </a>
          </div>
        )}

        {/* 4-Pillar Official Concierge Guarantee Box (Why Book Here vs Leaving) */}
        <div className="mt-7 border border-[#050505]/20 bg-[#050505] p-5 text-[#F6F1E7] sm:p-6">
          <div className="flex items-center gap-2 font-display text-lg font-bold text-[#FFFFFF]">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#25D366]" aria-hidden="true" />
            <span>{copy.valueBoxTitle}</span>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border-s-2 border-[#25D366] ps-3.5">
              <div className="text-sm font-bold text-[#FFFFFF]">{copy.pillar1Title}</div>
              <div className="mt-1 text-xs leading-relaxed text-[#C9C7C2]">{copy.pillar1Body}</div>
            </div>
            <div className="border-s-2 border-[#25D366] ps-3.5">
              <div className="text-sm font-bold text-[#FFFFFF]">{copy.pillar2Title}</div>
              <div className="mt-1 text-xs leading-relaxed text-[#C9C7C2]">{copy.pillar2Body}</div>
            </div>
            <div className="border-s-2 border-[#25D366] ps-3.5">
              <div className="text-sm font-bold text-[#FFFFFF]">{copy.pillar3Title}</div>
              <div className="mt-1 text-xs leading-relaxed text-[#C9C7C2]">{copy.pillar3Body}</div>
            </div>
            <div className="border-s-2 border-[#25D366] ps-3.5">
              <div className="text-sm font-bold text-[#FFFFFF]">{copy.pillar4Title}</div>
              <div className="mt-1 text-xs leading-relaxed text-[#C9C7C2]">{copy.pillar4Body}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GuideStickyConversionRibbon({
  locale,
  salesContext,
}: {
  locale: string;
  salesContext: GuideSalesContext;
}) {
  const copy = getGuideSalesCroCopy35(locale);

  return (
    <div
      data-guide-sticky-sales="true"
      data-no-lightbox="true"
      className="sticky top-[69px] xl:top-[105px] z-30 w-full border-b border-[#2A2824] bg-[#0B0A09]/95 text-[#F6F1E7]"
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-4 py-2 sm:px-10 lg:px-14">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="hidden truncate text-sm font-bold text-[#FFFFFF] md:inline">
            {salesContext.leadOfferLabel}
          </span>
          {salesContext.leadTotalCents !== null && (
            <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-extrabold text-[#F6F1E7]">
              <span className="text-xs font-semibold text-[#C9C7C2]">{copy.stickyFromLabel}</span>
              <span dir="ltr" className="font-mono tabular-nums">
                {formatEurMinor(salesContext.leadTotalCents, locale)}
              </span>
            </span>
          )}
          {salesContext.leadInstallment3xCents !== null && (
            <span
              dir="ltr"
              className="hidden shrink-0 bg-[#EAE3D5] px-2 py-0.5 font-mono text-xs font-extrabold tabular-nums text-[#050505] sm:inline-block"
            >
              {copy.stickyInstallmentTpl.replace(
                '{amount}',
                formatEurMinor(salesContext.leadInstallment3xCents, locale),
              )}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#prenota-ora-guida"
            className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#25D366] px-3.5 py-1.5 text-sm font-extrabold text-[#050505] transition-colors hover:bg-[#20bd5a] sm:px-4"
          >
            <span>{copy.stickyPrimaryCta}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 rtl:rotate-180" aria-hidden="true" />
          </a>
          <a
            href={salesContext.heroWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-1.5 border border-[#F6F1E7]/40 bg-[#141311] px-3.5 py-1.5 text-sm font-bold text-[#F6F1E7] transition-colors hover:border-[#25D366] hover:text-[#25D366] sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.stickyWaCta}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
