'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Calendar,
  Check,
  CreditCard,
  Mountain,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import Link from '@/components/LocalizedLink';
import { SITE_CONTACT } from '@/config/contact';
import { capodannoCategoryPath, capodannoEventPath } from '@/lib/capodanno/routes';
import { isSoldOutSinglePassSku } from '@/lib/capodanno/soldOutPricesVisibleNye';
import { getExpansionSeed35 } from '@/lib/capodanno/expansion4Segments35';
import { christmasVoyaPath } from '@/lib/christmas/voya35';
import { getConciergeBookingUrl } from '@/lib/conciergeBooking';
import { getLocalizedDir35 } from '@/lib/i18n/dirTokens35';
import { localePrefix, type LocaleCode } from '@/lib/i18n/locales';
import { getLocalizedEventSlug35 } from '@/lib/i18n/localizedSlugs35';
import { getOctoberEventCopy, getOctoberEventSlug } from '@/lib/october-events/copy';
import { formatOctoberEventDate, formatOctoberEventTime } from '@/lib/octoberEventSeo';
import { orthodoxNyeJustMePath } from '@/lib/orthodox-nye/justme35';
import {
  ALPINE_STOREFRONT_VENUES,
  DINNER_DIETARY_OPTIONS,
  SINGLE_PASS_SKUS,
  SPECIAL_HOLIDAY_STOREFRONT_VENUES,
  STOREFRONT_VENUES,
  computeSinglePassPrice,
  formatEurFromCents,
  getSkuFeeRate,
  getDedicatedSinglePassSkus,
  getCourmayeurDatedStorefrontEvents,
} from '@/lib/single-pass/catalog';
import type { SupportedCurrency } from '@/lib/single-pass/currency';
import { getSinglePassCopy, localizeSinglePassSku } from '@/lib/single-pass/i18n35';
import { getMandateCopy35 } from '@/lib/single-pass/mandateCopy35';
import {
  getSinglePassPageExtras35,
  localizeDietaryOptionLabel35,
  localizeVenueAgeRange35,
  localizeVenueDressCode35,
  localizeVenueMusic35,
  localizeVenueTagline35,
} from '@/lib/single-pass/pageCopy35';
import { getStorefrontTabsCopy35 } from '@/lib/single-pass/storefrontTabs35';
import type {
  SinglePassPackageCategory,
  SinglePassSku,
  SinglePassVenueId,
  SinglePassVenueSpec,
} from '@/lib/single-pass/types';
import { useSinglePassCart } from './SinglePassCartContext';

export type StorefrontDestinationTab = 'all' | 'milan' | 'alpine' | 'winter-dates';

const ALL_CATEGORIES: readonly SinglePassPackageCategory[] = [
  'all-night-combo',
  'vip-table-share',
  'gala-dinner',
  'royal-buffet',
  'club-entry',
  'holiday-special',
];

export type SinglePassPresetMode = 'solo-traveler' | 'single' | 'social-duo';

export default function SinglePassStorefront({
  locale,
  embedded = false,
  presetMode,
}: {
  locale: string;
  embedded?: boolean;
  presetMode?: SinglePassPresetMode;
}) {
  const router = useRouter();
  const {
    addItem,
    itemCount,
    grandTotalCents,
    setCartOpen,
    mounted,
    currency,
    setCurrency,
    supportedCurrencies,
    formatConvertedEurCents,
    buyNow,
  } = useSinglePassCart();
  const [destinationTab, setDestinationTab] = useState<StorefrontDestinationTab>('all');
  const [selectedVenue, setSelectedVenue] = useState<'all' | SinglePassVenueId>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | SinglePassPackageCategory>('all');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [menuChoices, setMenuChoices] = useState<Record<string, string>>({});
  const [activePreset, setActivePreset] = useState<SinglePassPresetMode>(presetMode || 'single');

  useEffect(() => {
    if (presetMode) {
      setActivePreset(presetMode);
    }
  }, [presetMode]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const applyHashTarget = () => {
      const rawHash = window.location.hash || '';
      if (rawHash.startsWith('#single-pass-')) {
        const anchorId = decodeURIComponent(rawHash.slice(1));
        setDestinationTab('all');
        setSelectedVenue('all');
        setSelectedCategory('all');
        window.setTimeout(() => {
          const el = document.getElementById(anchorId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
        return true;
      }
      return false;
    };

    if (!applyHashTarget()) {
      const params = new URLSearchParams(window.location.search);
      const rawTab = (params.get('tab') || '').toLowerCase();
      if (rawTab === 'alpine' || rawTab === 'alpi' || rawTab === 'montagna') {
        setDestinationTab('alpine');
      } else if (rawTab === 'winter' || rawTab === 'winter-dates' || rawTab === 'courmayeur') {
        setDestinationTab('winter-dates');
      } else if (rawTab === 'milan' || rawTab === 'milano') {
        setDestinationTab('milan');
      }
    }

    window.addEventListener('hashchange', applyHashTarget);
    return () => window.removeEventListener('hashchange', applyHashTarget);
  }, []);

  const copy = getSinglePassCopy(locale);
  const mandate = getMandateCopy35(locale);
  const extras = getSinglePassPageExtras35(locale);
  const tabCopy = getStorefrontTabsCopy35(locale);
  const expSeed = getExpansionSeed35(locale);
  const lp = localePrefix(locale);
  const locCode = (locale || 'en') as LocaleCode;
  const orderQty = activePreset === 'social-duo' ? 2 : 1;

  const courmayeurDatedGroups = useMemo(
    () => getCourmayeurDatedStorefrontEvents(Date.parse('2026-11-29T00:00:00+01:00')),
    [],
  );

  const visibleMilanVenues = useMemo(() => {
    if (destinationTab !== 'all' && destinationTab !== 'milan') return [];
    return STOREFRONT_VENUES.filter((v) => {
      if (selectedVenue !== 'all' && v.id !== selectedVenue) return false;
      const skus = getDedicatedSinglePassSkus(v.id).filter(
        (s) =>
          !isSoldOutSinglePassSku(s.id) &&
          (selectedCategory === 'all' || s.category === selectedCategory),
      );
      return skus.length > 0;
    });
  }, [destinationTab, selectedVenue, selectedCategory]);

  const visibleAlpineVenues = useMemo(() => {
    if (destinationTab !== 'all' && destinationTab !== 'alpine') return [];
    return ALPINE_STOREFRONT_VENUES.filter((v) => {
      if (selectedVenue !== 'all' && v.id !== selectedVenue) return false;
      const skus = SINGLE_PASS_SKUS.filter(
        (s) =>
          s.venueId === v.id &&
          !s.venueOfficialOnly &&
          !isSoldOutSinglePassSku(s.id) &&
          (selectedCategory === 'all' || s.category === selectedCategory),
      );
      return skus.length > 0;
    });
  }, [destinationTab, selectedVenue, selectedCategory]);

  const visibleSpecialHolidayVenues = useMemo(() => {
    if (destinationTab !== 'all' && destinationTab !== 'winter-dates') return [];
    if (selectedVenue !== 'all' && !SPECIAL_HOLIDAY_STOREFRONT_VENUES.some((v) => v.id === selectedVenue)) {
      return [];
    }
    return SPECIAL_HOLIDAY_STOREFRONT_VENUES.filter((v) => {
      if (selectedVenue !== 'all' && v.id !== selectedVenue) return false;
      const skus = SINGLE_PASS_SKUS.filter(
        (s) =>
          s.venueId === v.id &&
          !s.venueOfficialOnly &&
          !isSoldOutSinglePassSku(s.id) &&
          (selectedCategory === 'all' || s.category === selectedCategory),
      );
      return skus.length > 0;
    });
  }, [destinationTab, selectedVenue, selectedCategory]);

  const visibleCourmayeurGroups = useMemo(() => {
    if (destinationTab !== 'all' && destinationTab !== 'winter-dates') return [];
    if (selectedVenue !== 'all' && selectedVenue !== 'the-box-courmayeur') return [];
    return courmayeurDatedGroups
      .map((group) => ({
        ...group,
        skus: group.skus.filter(
          (s) => selectedCategory === 'all' || s.category === selectedCategory,
        ),
      }))
      .filter((g) => g.skus.length > 0);
  }, [courmayeurDatedGroups, destinationTab, selectedCategory, selectedVenue]);

  const handleSelectDestinationTab = (tab: StorefrontDestinationTab) => {
    setDestinationTab(tab);
    setSelectedVenue('all');
  };

  const handleAdd = (skuId: string, dietaryDefault?: string) => {
    const choice = menuChoices[skuId] || dietaryDefault;
    addItem(skuId, orderQty, choice, true, undefined, undefined, 'single-pass');
    setJustAddedId(skuId);
    window.setTimeout(() => {
      setJustAddedId((cur) => (cur === skuId ? null : cur));
    }, 1800);
  };

  const handleBuyNow = (skuId: string, dietaryDefault?: string) => {
    const choice = menuChoices[skuId] || dietaryDefault;
    buyNow([{ skuId: skuId, quantity: orderQty, dietaryChoice: choice, channel: 'single-pass' }]);
    router.push(`${lp}/checkout`);
  };

  const resolveVenueHref = (venue: SinglePassVenueSpec): string => {
    if (venue.id === 'voya-christmas') return christmasVoyaPath(locCode);
    if (venue.id === 'justme-orthodox') return orthodoxNyeJustMePath(locCode);
    return capodannoEventPath(venue.eventSlug, locale);
  };

  const renderSkuCard = (sku: SinglePassSku, venueName: string) => {
    const added = justAddedId === sku.id;
    const { title: skuTitle, description: skuDesc } = localizeSinglePassSku(
      sku,
      locale,
      copy,
      venueName,
    );
    const selectedMenu = menuChoices[sku.id] || sku.dietaryPreset || '';
    // Stesso conto e stessa quantità che i due pulsanti mettono nel carrello.
    const price = computeSinglePassPrice(
      sku.basePriceCents,
      orderQty,
      getSkuFeeRate(sku, 'single-pass'),
    );

    return (
      <article
        key={sku.id}
        id={sku.id}
        data-single-pass-sku={sku.id}
        data-event-card="true"
        className="flex flex-col justify-between border border-[#050505]/20 bg-[#F6F1E7] p-5"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="border border-[#050505]/25 bg-[#EFE9DC] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#050505]">
              {copy.categoryLabels[sku.category]}
            </span>
            <span className="font-mono text-[11px] font-semibold text-[#3D3830]">
              {sku.arrivalTime}
            </span>
          </div>

          <h4 className="mt-3 font-serif text-lg font-bold leading-snug text-[#050505]">
            {skuTitle}
          </h4>
          <p className="mt-2 text-xs leading-relaxed text-[#24201B]">{skuDesc}</p>

          {sku.requiresDietary && !sku.dietaryPreset && (
            <div className="mt-3">
              <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#3D3830]">
                {copy.formDietary}
                <select
                  value={selectedMenu}
                  onChange={(e) =>
                    setMenuChoices((prev) => ({
                      ...prev,
                      [sku.id]: e.target.value,
                    }))
                  }
                  className="mt-1 h-9 w-full border border-[#050505]/30 bg-white px-2.5 text-xs text-[#050505]"
                >
                  <option value="">{extras.standardGalaMenuLabel}</option>
                  {DINNER_DIETARY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {localizeDietaryOptionLabel35(opt, locale)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}
        </div>

        <div className="mt-5 border-t border-[#050505]/15 pt-4">
          <div className="font-mono text-xs">
            <div className="space-y-1 text-[#24201B]">
              <div className="flex items-baseline justify-between gap-3">
                <span>{mandate.venuePriceLabel}</span>
                <span dir="ltr" className="shrink-0 font-bold">
                  {orderQty > 1 ? `${orderQty} × ` : ''}
                  {formatEurFromCents(price.unitBaseCents, locale)}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span>{mandate.bookingFeeLabel}</span>
                <span dir="ltr" className="shrink-0 font-bold">
                  +{formatEurFromCents(price.lineFeeCents, locale)}
                </span>
              </div>
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-3 border-t border-[#050505]/15 pt-2 text-base font-extrabold text-[#050505]">
              <span>{mandate.totalLabel}</span>
              <span dir="ltr" data-sku-total-cents={price.lineTotalCents} className="shrink-0">
                {formatEurFromCents(price.lineTotalCents, locale)}
                {mounted && currency !== 'EUR' && (
                  <span className="ml-1.5 text-xs font-semibold text-[#5C4415]">
                    (~{formatConvertedEurCents(price.lineTotalCents)})
                  </span>
                )}
              </span>
            </div>
            {activePreset === 'social-duo' && (
              <p
                data-social-duo-qty-badge="2"
                className="mt-2 inline-block bg-[#050505] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#25D366]"
              >
                {expSeed.duoQtyBadge}
              </p>
            )}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2">
            <button
              type="button"
              onClick={() => handleAdd(sku.id, sku.dietaryPreset)}
              className="flex min-h-[44px] items-center justify-center gap-1.5 border border-[#050505] bg-white px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-[#050505] transition hover:bg-[#EFE9DC]"
            >
              {added ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  {copy.addedFeedback}
                </>
              ) : (
                copy.addToCartCta
              )}
            </button>
            <button
              type="button"
              onClick={() => handleBuyNow(sku.id, sku.dietaryPreset)}
              className="flex min-h-[44px] items-center justify-center bg-[#050505] px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-[#F6F1E7] transition hover:bg-[#24201B]"
            >
              {copy.buyNowCta}
            </button>
          </div>
        </div>
      </article>
    );
  };

  const renderVenueSection = (venue: SinglePassVenueSpec, allowFullVipTables: boolean) => {
    const baseSkus = !allowFullVipTables
      ? getDedicatedSinglePassSkus(venue.id)
      : SINGLE_PASS_SKUS.filter((s) => s.venueId === venue.id && !s.venueOfficialOnly);
    const skus = baseSkus.filter(
      (s) =>
        !isSoldOutSinglePassSku(s.id) &&
        (selectedCategory === 'all' || s.category === selectedCategory),
    );
    if (skus.length === 0) return null;
    const ageBand = localizeVenueAgeRange35(venue, locale);
    return (
      <div
        key={venue.id}
        id={`single-pass-${venue.id}`}
        className="border border-[#050505]/20 bg-[#EFE9DC] p-5 sm:p-8"
      >
        <div className="grid gap-6 border-b border-[#050505]/15 pb-6 lg:grid-cols-[280px_1fr]">
          <div className="aspect-[4/5] w-full overflow-hidden border border-[#050505]/20 bg-[#050505]">
            <img
              src={venue.posterSrc}
              alt={`${venue.name} · ${ageBand}`}
              width={1080}
              height={1350}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#050505] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#F6F1E7]">
                  {ageBand}
                </span>
                <span className="border border-[#050505]/30 bg-[#F6F1E7] px-3 py-1 text-xs font-bold text-[#050505]">
                  {venue.district} · {venue.hours}
                </span>
                <span className="border border-[#050505]/20 bg-white/70 px-3 py-1 text-xs font-semibold text-[#24201B]">
                  {skus.length} {copy.navShopLabel}
                </span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-bold text-[#050505] sm:text-3xl">
                {venue.name}
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-[#24201B]">
                {localizeVenueTagline35(venue, locale, copy)}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#3D3830]">
                <strong>{venue.address}</strong> · {localizeVenueMusic35(venue, locale)} · {extras.dressCodePrefix}: {localizeVenueDressCode35(venue, locale)}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Link
                href={resolveVenueHref(venue)}
                locale={locale}
                className="text-xs font-bold uppercase tracking-wider text-[#050505] underline underline-offset-4 hover:text-[#3D3830]"
              >
                {copy.viewVenueDetails} →
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skus.map((sku) => renderSkuCard(sku, venue.name))}
        </div>
      </div>
    );
  };

  const shopUrl = `https://nightlifemilan.com${lp}/single-pass`;
  const waHref = getConciergeBookingUrl(locale, copy.seoTitle, shopUrl);
  const winterDatesTotalCount =
    SPECIAL_HOLIDAY_STOREFRONT_VENUES.length + courmayeurDatedGroups.length;
  const filterVenuePool =
    destinationTab === 'alpine'
      ? ALPINE_STOREFRONT_VENUES
      : destinationTab === 'milan'
        ? STOREFRONT_VENUES
        : destinationTab === 'winter-dates'
          ? [...SPECIAL_HOLIDAY_STOREFRONT_VENUES, ...ALPINE_STOREFRONT_VENUES.filter((v) => v.id === 'the-box-courmayeur')]
          : [...STOREFRONT_VENUES, ...ALPINE_STOREFRONT_VENUES];

  return (
    <div id="single-pass-storefront" data-single-pass-storefront="true" data-no-lightbox="true" className="w-full">
      {/* Dark Hero Header (when standalone page) */}
      {!embedded && (
        <section className="border-b border-[#F6F1E7]/14 bg-[#050505] px-4 py-12 text-[#F6F1E7] sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#EAE3D5]">
              {copy.heroEyebrow}
            </p>
            <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-[#F6F1E7] sm:text-5xl">
              {copy.heroH1}
            </h1>
            <p className="mt-4 max-w-4xl text-base leading-relaxed text-[#C2B9AA] sm:text-lg">
              {copy.heroSubtitle}
            </p>

            {/* 4 Trust Pillars */}
            <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
              <div className="border border-[#F6F1E7]/18 bg-[#0B0A09] p-4">
                <CreditCard className="h-5 w-5 text-[#EAE3D5]" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold leading-relaxed text-[#F6F1E7]">
                  {copy.trustOnlinePayment}
                </p>
              </div>
              <div className="border border-[#F6F1E7]/18 bg-[#0B0A09] p-4">
                <ShieldCheck className="h-5 w-5 text-[#EAE3D5]" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold leading-relaxed text-[#F6F1E7]">
                  {copy.trustEqualPrice}
                </p>
              </div>
              <div className="border border-[#F6F1E7]/18 bg-[#0B0A09] p-4">
                <Users className="h-5 w-5 text-[#EAE3D5]" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold leading-relaxed text-[#F6F1E7]">
                  {copy.trustWhatsAppDate}
                </p>
              </div>
              <div className="border border-[#F6F1E7]/18 bg-[#0B0A09] p-4">
                <Sparkles className="h-5 w-5 text-[#EAE3D5]" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold leading-relaxed text-[#F6F1E7]">
                  {copy.trustConciergeHost}
                </p>
              </div>
            </div>

            {/* Action Bar: Cart, Reserved Area, Contacts */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#catalogo-single-pass"
                className="inline-flex min-h-[46px] items-center gap-2 bg-[#F6F1E7] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#050505] transition hover:bg-[#EAE3D5]"
              >
                {copy.filterAllVenues} · {STOREFRONT_VENUES.length + ALPINE_STOREFRONT_VENUES.length}
              </a>
              <Link
                href="/alps-apres-ski"
                locale={locale}
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#EAE3D5]/45 bg-[#141311] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#EAE3D5] transition hover:border-[#F6F1E7] hover:text-[#F6F1E7]"
              >
                <Mountain className="h-4 w-4" aria-hidden="true" />
                {tabCopy.exploreAlpineHubCta}
              </Link>
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#F6F1E7]/45 bg-[#0B0A09] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#F6F1E7] transition hover:border-[#F6F1E7]"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                {copy.navCartLabel}
                {mounted && itemCount > 0 ? ` (${itemCount} · ${formatEurFromCents(grandTotalCents, locale)})` : ''}
              </button>
              <Link
                href={`${lp}/account`}
                locale={locale}
                className="inline-flex min-h-[46px] items-center gap-2 border border-[#F6F1E7]/30 bg-[#0B0A09] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#EAE3D5] transition hover:border-[#F6F1E7] hover:text-[#F6F1E7]"
              >
                <UserCheck className="h-4 w-4" aria-hidden="true" />
                {copy.navAccountLabel}
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 bg-[#25D366] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#050505] transition hover:bg-[#2EE472]"
              >
                WhatsApp {SITE_CONTACT.whatsapp.number}
              </a>
              <a
                href="mailto:concierge@nightlifemilan.com"
                className="inline-flex min-h-[46px] items-center border border-[#F6F1E7]/20 px-4 py-3 text-xs font-semibold text-[#C2B9AA] hover:border-[#F6F1E7] hover:text-[#F6F1E7]"
              >
                concierge@nightlifemilan.com
              </a>
            </div>

            {/* Clickable TOC Navigation (SEO 21 points) */}
            <nav
              aria-label={extras.indexAriaLabel}
              className="mt-7 border border-[#050505]/15 bg-[#F6F1E7] p-5 text-[#050505]"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-[#3D3830]">
                {copy.filterHeading}
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2 text-xs font-semibold md:grid-cols-2 lg:grid-cols-5">
                <li>
                  <a href="#catalogo-single-pass" className="text-[#050505] underline-offset-4 hover:underline">
                    1. {copy.filterAllVenues}
                  </a>
                </li>
                <li>
                  <a href="#come-funziona-single-pass" className="text-[#050505] underline-offset-4 hover:underline">
                    2. {copy.howItWorksEyebrow}
                  </a>
                </li>
                <li>
                  <a href="#mini-gruppo-whatsapp-26-dicembre" className="text-[#050505] underline-offset-4 hover:underline">
                    3. {extras.tocWhatsappLabel}
                  </a>
                </li>
                <li>
                  <a href="#single-pass-milan-map" className="text-[#050505] underline-offset-4 hover:underline">
                    4. {extras.tocMapLabel}
                  </a>
                </li>
                <li>
                  <a href="#faq-single-pass" className="text-[#050505] underline-offset-4 hover:underline">
                    5. {extras.tocFaqLabel}
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </section>
      )}

      {/* Light Interactive Catalog Surface (#F6F1E7) for High Clarity */}
      <section
        id="catalogo-single-pass"
        data-surface="ivory"
        className="border-b border-[#050505]/15 bg-[#F6F1E7] px-4 py-12 text-[#050505] sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-4 border-b border-[#050505]/15 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#3D3830]">
                {extras.shopSectionEyebrow}
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[#050505] sm:text-4xl">
                {copy.filterHeading}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex min-h-[44px] items-center gap-2 border border-[#050505]/25 bg-[#EFE9DC] px-3 text-xs font-bold text-[#050505]">
                <span>EUR ⇄</span>
                <select
                  aria-label={copy.currencySelectorLabel}
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as SupportedCurrency)}
                  className="bg-transparent font-mono text-xs font-bold text-[#050505] focus:outline-none"
                >
                  {supportedCurrencies.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#050505] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#F6F1E7] transition hover:bg-[#24201B]"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                {copy.drawerTitle}
                {mounted && itemCount > 0 ? ` (${itemCount})` : ''}
              </button>
              <Link
                href={`${lp}/checkout`}
                locale={locale}
                className="inline-flex min-h-[44px] items-center border border-[#050505] bg-transparent px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#050505] transition hover:bg-[#050505] hover:text-[#F6F1E7]"
              >
                {copy.drawerCheckoutCta}
              </Link>
            </div>
          </div>

          {/* Priority 4 Segment Quick Selector (1. Solo Traveler · 2. Single Shared · 3. Honeymoon Private 2p · 4. Social Table Duo 2x) */}
          <div
            data-single-pass-priority4-bar="true"
            className="mt-6 border border-[#050505]/25 bg-[#0B0A09] p-4 text-[#F6F1E7] sm:p-5"
          >
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#25D366]">
              {expSeed.storeBarEyebrow}
            </p>
            <p className="mt-1 font-serif text-base font-bold text-[#F6F1E7] sm:text-lg">
              {expSeed.storeBarHeading}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                data-preset-mode="solo-traveler"
                onClick={() => {
                  setActivePreset('solo-traveler');
                  setSelectedCategory('all');
                }}
                className={`min-h-[44px] border px-3.5 py-2 text-left text-xs font-extrabold uppercase tracking-wider transition ${
                  activePreset === 'solo-traveler'
                    ? 'border-[#25D366] bg-[#25D366] text-[#050505]'
                    : 'border-[#F6F1E7]/25 bg-[#141311] text-[#F6F1E7] hover:border-[#EAE3D5]'
                }`}
              >
                1 · {expSeed.soloShort}
              </button>
              <button
                type="button"
                data-preset-mode="single"
                onClick={() => {
                  setActivePreset('single');
                }}
                className={`min-h-[44px] border px-3.5 py-2 text-left text-xs font-extrabold uppercase tracking-wider transition ${
                  activePreset === 'single'
                    ? 'border-[#25D366] bg-[#25D366] text-[#050505]'
                    : 'border-[#F6F1E7]/25 bg-[#141311] text-[#F6F1E7] hover:border-[#EAE3D5]'
                }`}
              >
                2 · {expSeed.singleShort}
              </button>
              <Link
                href={capodannoCategoryPath('capodanno-luna-di-miele-milano', locale)}
                locale={locale}
                data-preset-mode="honeymoon-link"
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#EAE3D5]/45 bg-[#141311] px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#EAE3D5] transition hover:bg-[#EAE3D5] hover:text-[#050505]"
              >
                <span>3 · {expSeed.honeyShort}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
              <button
                type="button"
                data-preset-mode="social-duo"
                onClick={() => {
                  setActivePreset('social-duo');
                }}
                className={`min-h-[44px] border px-3.5 py-2 text-left text-xs font-extrabold uppercase tracking-wider transition ${
                  activePreset === 'social-duo'
                    ? 'border-[#25D366] bg-[#25D366] text-[#050505]'
                    : 'border-[#F6F1E7]/25 bg-[#141311] text-[#F6F1E7] hover:border-[#EAE3D5]'
                }`}
              >
                4 · {expSeed.socialShort} (2x)
              </button>
            </div>
          </div>

          {/* 4 Instant Destination Tabs (All · Milan & Garda · Alps & Ski Weeks · Dec & Jan Dates) */}
          <div className="mt-6 border border-[#050505]/20 bg-[#EFE9DC] p-4 sm:p-5">
            <p className="mb-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#3D3830]">
              {tabCopy.destinationEyebrow}
            </p>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label={tabCopy.destinationEyebrow}>
              {(
                [
                  {
                    key: 'all' as const,
                    label: `${tabCopy.tabAll} (${STOREFRONT_VENUES.length + ALPINE_STOREFRONT_VENUES.length + winterDatesTotalCount})`,
                  },
                  {
                    key: 'milan' as const,
                    label: `${tabCopy.tabMilan} (${STOREFRONT_VENUES.length})`,
                  },
                  {
                    key: 'alpine' as const,
                    label: `${tabCopy.tabAlpine} (${ALPINE_STOREFRONT_VENUES.length})`,
                  },
                  {
                    key: 'winter-dates' as const,
                    label: `${tabCopy.tabWinterDates} (${winterDatesTotalCount})`,
                  },
                ]
              ).map((tab) => {
                const active = destinationTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-storefront-tab={tab.key}
                    onClick={() => handleSelectDestinationTab(tab.key)}
                    className={`min-h-[44px] border px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider transition ${
                      active
                        ? 'border-[#050505] bg-[#050505] text-[#F6F1E7]'
                        : 'border-[#050505]/30 bg-[#F6F1E7] text-[#050505] hover:border-[#050505]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <p
              data-single-pass-payment-terms="true"
              className="mt-3 border-t border-[#050505]/15 pt-2.5 font-sans text-xs leading-relaxed text-[#24201B]"
            >
              {tabCopy.feeTransparencyNote}
            </p>
          </div>

          {/* Venue & Category Filter Pills */}
          <div className="mt-5 space-y-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedVenue('all')}
                className={`min-h-[40px] border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                  selectedVenue === 'all'
                    ? 'border-[#050505] bg-[#050505] text-[#F6F1E7]'
                    : 'border-[#050505]/25 bg-[#EFE9DC] text-[#050505] hover:border-[#050505]'
                }`}
              >
                {copy.filterAllVenues}
              </button>
              {filterVenuePool.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVenue(v.id)}
                  className={`min-h-[40px] border px-3.5 py-2 text-xs font-bold transition ${
                    selectedVenue === v.id
                      ? 'border-[#050505] bg-[#050505] text-[#F6F1E7]'
                      : 'border-[#050505]/25 bg-[#EFE9DC] text-[#050505] hover:border-[#050505]'
                  }`}
                >
                  {copy.venueShortLabels[v.id] || v.name}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`min-h-[36px] border px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition ${
                  selectedCategory === 'all'
                    ? 'border-[#050505] bg-[#3D3830] text-[#F6F1E7]'
                    : 'border-[#050505]/20 bg-white/60 text-[#24201B] hover:border-[#050505]'
                }`}
              >
                {copy.filterAllCategories}
              </button>
              {ALL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[36px] border px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition ${
                    selectedCategory === cat
                      ? 'border-[#050505] bg-[#3D3830] text-[#F6F1E7]'
                      : 'border-[#050505]/20 bg-white/60 text-[#24201B] hover:border-[#050505]'
                  }`}
                >
                  {copy.categoryLabels[cat]}
                </button>
              ))}
            </div>
          </div>

          {/* 1. Milan & Lake Garda Flagship Venues */}
          {visibleMilanVenues.length > 0 && (
            <div className="mt-10 space-y-12" data-storefront-section="milan">
              {visibleMilanVenues.map((venue) => renderVenueSection(venue, false))}
            </div>
          )}

          {/* 2. Alps, Mountain & Ski Week Venues (8 Confirmed Venues) */}
          {visibleAlpineVenues.length > 0 && (
            <div id="single-pass-alpi" className="mt-14 space-y-10" data-storefront-section="alpine">
              <div className="flex flex-col justify-between gap-4 border-y border-[#050505]/20 bg-[#050505] p-6 text-[#F6F1E7] sm:flex-row sm:items-center">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#EAE3D5]">
                    <Mountain className="h-3.5 w-3.5" />
                    31.12.2026 · ALPS &amp; DOLOMITES
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#F6F1E7] sm:text-3xl">
                    {tabCopy.alpineSectionHeading}
                  </h3>
                  <p className="max-w-3xl text-xs leading-relaxed text-[#C2B9AA] sm:text-sm">
                    {tabCopy.alpineSectionLead}
                  </p>
                </div>
                <Link
                  href="/alps-apres-ski"
                  locale={locale}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 bg-[#25D366] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#050505] transition hover:bg-[#2EE472]"
                >
                  <span>{tabCopy.exploreAlpineHubCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="space-y-12">
                {visibleAlpineVenues.map((venue) => renderVenueSection(venue, true))}
              </div>
            </div>
          )}

          {/* 3. December & January Scheduled Nights (Holiday Specials + 10 Courmayeur Dates) */}
          {(visibleSpecialHolidayVenues.length > 0 || visibleCourmayeurGroups.length > 0) && (
            <div id="single-pass-date-invernali" className="mt-14 space-y-10" data-storefront-section="winter-dates">
              <div className="border-y border-[#050505]/20 bg-[#050505] p-6 text-[#F6F1E7]">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#EAE3D5]">
                  <Calendar className="h-3.5 w-3.5" />
                  04.12.2026 - 13.01.2027
                </span>
                <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#F6F1E7] sm:text-3xl">
                  {tabCopy.winterDatesSectionHeading}
                </h3>
                <p className="mt-1 max-w-3xl text-xs leading-relaxed text-[#C2B9AA] sm:text-sm">
                  {tabCopy.winterDatesSectionLead}
                </p>
              </div>

              <div className="space-y-12">
                {visibleSpecialHolidayVenues.map((venue) => renderVenueSection(venue, true))}

                {visibleCourmayeurGroups.map(({ event, skus }) => {
                  const evCopy = getOctoberEventCopy(event, locCode);
                  const dateLabel = formatOctoberEventDate(locCode, event.startISO);
                  const timeLabel = formatOctoberEventTime(locCode, event.startISO, event.endISO);
                  const rawSlug = getOctoberEventSlug(event);
                  const eventHref = `${lp}/${getLocalizedDir35('events', locCode)}/${getLocalizedEventSlug35(rawSlug, locCode)}`;
                  return (
                    <div
                      key={event.id}
                      id={`single-pass-${event.id}`}
                      className="border border-[#050505]/20 bg-[#EFE9DC] p-5 sm:p-8"
                    >
                      <div className="grid gap-6 border-b border-[#050505]/15 pb-6 lg:grid-cols-[240px_1fr]">
                        <div className="aspect-[4/5] w-full overflow-hidden border border-[#050505]/20 bg-[#050505]">
                          <img
                            src={event.image.src}
                            alt={evCopy.title}
                            width={1080}
                            height={1350}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex flex-col justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="bg-[#050505] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#F6F1E7]">
                                {dateLabel}
                              </span>
                              {timeLabel && (
                                <span className="border border-[#050505]/30 bg-[#F6F1E7] px-3 py-1 text-xs font-bold text-[#050505]">
                                  {timeLabel} · Courmayeur (AO)
                                </span>
                              )}
                            </div>
                            <h3 className="mt-3 font-serif text-2xl font-bold text-[#050505] sm:text-3xl">
                              {event.venue.name} · {evCopy.title}
                            </h3>
                            <p className="mt-2 text-xs leading-relaxed text-[#3D3830]">
                              {evCopy.summary}
                            </p>
                          </div>
                          <div className="mt-4">
                            <Link
                              href={eventHref}
                              locale={locale}
                              className="text-xs font-bold uppercase tracking-wider text-[#050505] underline underline-offset-4 hover:text-[#3D3830]"
                            >
                              {copy.viewVenueDetails} →
                            </Link>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {skus.map((sku) => renderSkuCard(sku, event.venue.name))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Dark Process Timeline + Dec 26 WhatsApp Mini-Group Section (#050505) */}
      <section
        id="come-funziona-single-pass"
        className="border-b border-[#F6F1E7]/14 bg-[#050505] px-4 py-12 text-[#F6F1E7] sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#EAE3D5]">
            {copy.howItWorksEyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#F6F1E7]">
            {copy.howItWorksHeading}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {copy.howItWorksSteps.map((step) => (
              <div key={step.title} className="border border-[#F6F1E7]/16 bg-[#0B0A09] p-5">
                <h3 className="font-serif text-lg font-bold text-[#F6F1E7]">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#C2B9AA]">{step.body}</p>
              </div>
            ))}
          </div>

          <div
            id="mini-gruppo-whatsapp-26-dicembre"
            className="mt-8 border border-[#25D366]/45 bg-[#0B0A09] p-6 sm:p-8"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#25D366]">
                  {extras.whatsappGroupingEyebrow}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-[#F6F1E7]">
                  {copy.miniGroupHeading}
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#C2B9AA]">
                  {copy.miniGroupScheduledBody}
                </p>
              </div>
              <Link
                href={`${lp}/account`}
                locale={locale}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center bg-[#F6F1E7] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#050505] transition hover:bg-[#EAE3D5]"
              >
                {copy.navAccountLabel} →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
