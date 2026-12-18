'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useHumanAutoScroll } from '@/components/HumanEventCarousel';
import BnplPaymentStrip from '@/components/BnplPaymentStrip';
import { getConciergeBookingUrl } from '@/lib/conciergeBooking';
import { getDateSensitiveEvents, millisecondsUntilNextDateSensitiveChange } from '@/lib/dateSensitiveView';
import type { TableConciergeEvent } from '@/lib/tableConcierge';
import { getV01SiteCopy, type V01CarouselCopy } from '@/lib/i18n/v01SiteCopy35';
import { getAlpineNavAndHomeCopy35 } from '@/lib/alpine-winter/navCopy35';
import { toCardPoster4x5 } from '@/lib/cardPoster4x5';
import { getSpecialEventLabel35 } from '@/lib/specialEvents/label35';

export type V01CapodannoSlide = {
  slug: string;
  venueName: string;
  title: string;
  subtitle: string;
  image: string;
  priceBadge: string;
  href: string;
  musicAndFormat: string;
  city: string;
  waHref: string;
};

export type V01PartnerClubSlide = {
  rank: string;
  id: string;
  name: string;
  zone: string;
  genres: string;
  dress: string;
  image: string;
  href: string;
  waHref: string;
};

type DateCarouselItem = TableConciergeEvent & { href?: string; isSpecial?: boolean };

type Props = {
  locale: string;
  localePrefix: string;
  initialNow: string;
  capodannoEvents: readonly V01CapodannoSlide[];
  alpineEvents?: readonly V01CapodannoSlide[];
  dateSensitiveEvents: readonly DateCarouselItem[];
  partnerClubs: readonly V01PartnerClubSlide[];
  capodannoHubHref: string;
  alpineHubHref?: string;
  tonightHref: string;
  weekHref: string;
  clubsHref: string;
};

function CarouselBand({
  id,
  locale,
  cialdini,
  surfaceClass,
  deferOffscreen = false,
  copy,
  countValue,
  viewAllHref,
  prevAria,
  nextAria,
  children,
}: {
  id: string;
  locale: string;
  cialdini: 'scarcity' | 'social-proof';
  surfaceClass: string;
  deferOffscreen?: boolean;
  copy: V01CarouselCopy;
  countValue: string;
  viewAllHref: string;
  prevAria: string;
  nextAria: string;
  children: ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const {
    copy: humanCopy,
    state,
    canScroll,
    canScrollPrev,
    canScrollNext,
    userPaused,
    stepPrev,
    stepNext,
    toggleUserPause,
    setWrapperNode,
    wrapperHandlers,
    trackHandlers,
  } = useHumanAutoScroll(trackRef, { locale });
  void deferOffscreen;

  return (
    <section
      id={id}
      ref={setWrapperNode}
      data-cialdini={cialdini}
      data-human-event-carousel="true"
      data-human-autoscroll-state={state}
      data-human-autoscroll-scrollable={canScroll ? 'true' : 'false'}
      data-no-lightbox="true"
      className={`w-full border-b border-[#F6F1E7]/14 ${surfaceClass} text-[#F6F1E7]`}
      aria-labelledby={`${id}-heading`}
      {...wrapperHandlers}
    >
      <div className="mx-auto max-w-[1440px] border-x border-[#F6F1E7]/14 px-5 py-14 sm:px-14 sm:py-16">
        <div className="mb-8 flex flex-col gap-5 border-b border-[#F6F1E7]/12 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-2.5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center border border-[#EAE3D5]/35 bg-[#141311] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EAE3D5]">
                {countValue}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C2B9AA]">
                {copy.kicker}
              </span>
            </div>
            <h2
              id={`${id}-heading`}
              className="font-serif text-3xl font-normal tracking-[-0.02em] text-[#F6F1E7] sm:text-5xl"
            >
              {copy.titleBefore}
              <em className="italic text-[#EAE3D5]">{copy.titleAccent}</em>
            </h2>
            <p className="mt-2.5 max-w-[68ch] font-sans text-sm leading-relaxed text-[#DED8CC] sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              aria-hidden={!canScroll ? 'true' : undefined}
              className={`flex items-center gap-2 transition-opacity duration-200 ${
                canScroll ? 'opacity-100' : 'pointer-events-none opacity-0 select-none'
              }`}
            >
              <button
                type="button"
                tabIndex={canScroll ? 0 : -1}
                onClick={toggleUserPause}
                aria-label={userPaused ? humanCopy.play : humanCopy.pause}
                data-human-carousel-toggle="true"
                data-paused={userPaused ? 'true' : 'false'}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border border-[#EAE3D5]/35 bg-[#141311] px-3 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#F6F1E7] transition-colors hover:border-[#EAE3D5] hover:bg-[#1E1C19]"
              >
                {userPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden="true" />
                    <span>{humanCopy.playShort}</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{humanCopy.pauseShort}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                tabIndex={canScroll ? 0 : -1}
                onClick={stepPrev}
                disabled={!canScrollPrev}
                aria-label={prevAria}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#EAE3D5]/35 bg-[#141311] text-[#F6F1E7] transition-colors hover:border-[#EAE3D5] hover:bg-[#1E1C19] disabled:opacity-40"
              >
                <ChevronLeft className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
              </button>
              <button
                type="button"
                tabIndex={canScroll ? 0 : -1}
                onClick={stepNext}
                disabled={!canScrollNext}
                aria-label={nextAria}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#EAE3D5]/35 bg-[#141311] text-[#F6F1E7] transition-colors hover:border-[#EAE3D5] hover:bg-[#1E1C19] disabled:opacity-40"
              >
                <ChevronRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
            <Link
              href={viewAllHref}
              prefetch={false}
              className="inline-flex min-h-11 items-center justify-center border border-[#EAE3D5]/40 bg-[#141311] px-5 py-2.5 font-mono text-[12px] font-semibold uppercase tracking-[0.1em] text-[#F6F1E7] transition-colors hover:border-[#EAE3D5] hover:bg-[#1E1C19]"
            >
              {copy.viewAll} ↗
            </Link>
          </div>
        </div>

        <div
          ref={trackRef}
          className="v01-carousel-track flex gap-5 overflow-x-auto overscroll-x-contain snap-x snap-proximity pb-3 cursor-grab active:cursor-grabbing select-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          {...trackHandlers}
        >
          {children}
        </div>
      </div>
    </section>
  );
}

export default function V01HomeCarousels({
  locale,
  localePrefix: lp,
  initialNow,
  capodannoEvents,
  alpineEvents = [],
  dateSensitiveEvents,
  partnerClubs,
  capodannoHubHref,
  alpineHubHref,
  tonightHref,
  weekHref,
  clubsHref,
}: Props) {
  const pathname = usePathname() || lp || '/';
  const [now, setNow] = useState(() => new Date(initialNow));
  const [deferredCardsReady, setDeferredCardsReady] = useState(false);
  const v01 = getV01SiteCopy(locale);
  const alpineCopy = getAlpineNavAndHomeCopy35(locale).homeCarousel;

  useEffect(() => {
    if (deferredCardsReady) return;
    let loadTimer: number | null = null;
    let unlocked = false;
    const events = ['scroll', 'pointerdown', 'touchstart', 'wheel', 'keydown', 'mousemove'] as const;
    const cleanup = () => {
      events.forEach((ev) => window.removeEventListener(ev, unlock));
      window.removeEventListener('load', scheduleAfterLoad);
    };
    function unlock() {
      if (unlocked) return;
      unlocked = true;
      if (loadTimer !== null) {
        window.clearTimeout(loadTimer);
        loadTimer = null;
      }
      cleanup();
      setDeferredCardsReady(true);
    }
    function scheduleAfterLoad() {
      if (loadTimer !== null) window.clearTimeout(loadTimer);
      loadTimer = window.setTimeout(unlock, 2200);
    }
    events.forEach((ev) => window.addEventListener(ev, unlock, { once: true, passive: true }));
    if (document.readyState === 'complete') {
      scheduleAfterLoad();
    } else {
      window.addEventListener('load', scheduleAfterLoad, { once: true });
    }
    return () => {
      if (loadTimer !== null) window.clearTimeout(loadTimer);
      cleanup();
    };
  }, [deferredCardsReady]);

  useEffect(() => {
    let timer: number | undefined;
    const scheduleRefresh = () => {
      const delay = millisecondsUntilNextDateSensitiveChange(dateSensitiveEvents, new Date());
      timer = window.setTimeout(() => {
        setNow(new Date());
        scheduleRefresh();
      }, delay);
    };
    const refresh = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      setNow(new Date());
      scheduleRefresh();
    };
    const initialMs = Date.parse(initialNow);
    if (!Number.isFinite(initialMs) || Math.abs(Date.now() - initialMs) > 120_000) {
      refresh();
    } else {
      scheduleRefresh();
    }
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, [dateSensitiveEvents, initialNow]);

  const seasonalEvents = useMemo(() => {
    const romeMonthStr = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Europe/Rome',
      month: 'numeric',
    }).format(now);
    const m = Number(romeMonthStr) || now.getMonth() + 1;
    const isWinter = m < 5 || m > 9;
    if (!isWinter) return dateSensitiveEvents;
    return dateSensitiveEvents.filter((ev) => {
      const hay = `${ev.id} ${ev.slug} ${ev.venueName}`.toLowerCase();
      if (!hay.includes('aria')) return true;
      return hay.includes('capodanno') || hay.includes('12-31');
    });
  }, [dateSensitiveEvents, now]);

  // Serate speciali (isSpecial): sempre in testa ai caroselli, prima delle serate regolari.
  const specialEvents = useMemo(
    () => getDateSensitiveEvents(seasonalEvents, 'upcoming', now).filter((ev) => ev.isSpecial),
    [seasonalEvents, now],
  );
  const withSpecialsFirst = useCallback(
    (list: readonly DateCarouselItem[]) => [...specialEvents, ...list.filter((ev) => !ev.isSpecial)],
    [specialEvents],
  );

  const tonightEvents = useMemo(() => {
    const liveTonight = getDateSensitiveEvents(seasonalEvents, 'tonight', now);
    if (liveTonight.length > 0) return withSpecialsFirst(liveTonight);
    return withSpecialsFirst(getDateSensitiveEvents(seasonalEvents, 'upcoming', now).slice(0, 8));
  }, [seasonalEvents, now, withSpecialsFirst]);

  const weekEvents = useMemo(() => {
    const liveWeek = getDateSensitiveEvents(seasonalEvents, 'calendar-week', now);
    if (liveWeek.length > 0) return withSpecialsFirst(liveWeek);
    return withSpecialsFirst(getDateSensitiveEvents(seasonalEvents, 'upcoming', now).slice(0, 12));
  }, [seasonalEvents, now, withSpecialsFirst]);

  const cardShellClass =
    'shrink-0 w-[292px] sm:w-[332px] lg:w-[356px] snap-start flex flex-col justify-between bg-[#141311] border border-[#F6F1E7]/14 hover:border-[#EAE3D5]/55 transition-colors';

  const renderDateEventCard = (ev: DateCarouselItem, copy: V01CarouselCopy, index: number, eagerSlots: number) => {
    const evHref = ev.href || `${lp}/events/${ev.slug}`;
    const waHref = getConciergeBookingUrl(
      locale,
      `${ev.title} (${ev.venueName}) · ${ev.labels.longDate}`,
      pathname,
    );
    const shouldRenderImg = index < eagerSlots || deferredCardsReady;
    return (
      <article key={ev.id} className={cardShellClass}>
        <div>
          <Link
            href={evHref}
            prefetch={false}
            className="relative block aspect-[4/5] w-full overflow-hidden border-b border-[#F6F1E7]/14 bg-[#050505]"
          >
            {shouldRenderImg && (
              <Image
                src={toCardPoster4x5(ev.image)}
                alt={ev.venueAltText || `${ev.title} · ${ev.venueName}`}
                fill
                quality={92}
                loading="lazy"
                fetchPriority="low"
                decoding="async"
                sizes="(max-width: 639px) 292px, (max-width: 1023px) 332px, 356px"
                className="object-cover"
              />
            )}
            <span className="absolute left-3 top-3 border border-[#EAE3D5]/35 bg-[#050505]/90 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#EAE3D5]">
              {ev.labels.longDate}
            </span>
            <span className="absolute right-3 top-3 bg-[#EAE3D5] px-2.5 py-1 font-mono text-[11px] font-bold text-[#050505]">
              {ev.labels.time}
            </span>
            {ev.isSpecial ? (
              <span
                className="absolute bottom-3 left-3 bg-[#D4AF37] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#050505]"
                data-special-event-badge
              >
                ★ {getSpecialEventLabel35(locale).badge}
              </span>
            ) : null}
          </Link>
          <div className="p-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#EAE3D5]">
              {ev.venueName}
            </p>
            <h3 className="mt-1.5 font-serif text-xl font-normal leading-snug text-[#F6F1E7]">
              <Link href={evHref} prefetch={false} className="hover:underline">
                {ev.title}
              </Link>
            </h3>
          </div>
        </div>
        <div className="grid grid-cols-2 border-t border-[#F6F1E7]/14">
          <Link
            href={evHref}
            prefetch={false}
            className="flex min-h-[46px] items-center justify-center border-r border-[#F6F1E7]/14 bg-[#141311] px-3 py-2.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#F6F1E7] transition-colors hover:bg-[#1E1C19]"
          >
            {copy.infoCta}
          </Link>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[46px] items-center justify-center bg-[#25D366] px-3 py-2.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#050505] transition-colors hover:bg-[#2EE472]"
          >
            {copy.waCta} ↗
          </a>
        </div>
      </article>
    );
  };

  const hasTonightRainSpecial = useMemo(
    () => tonightEvents.some((ev) => ev.id === '000-just-singing-in-the-rain-2026'),
    [tonightEvents],
  );

  const staseraBand = (
    <CarouselBand
      id="stasera"
      locale={locale}
      cialdini="scarcity"
      surfaceClass={hasTonightRainSpecial ? 'bg-[#050505]' : 'bg-[#0B0A09]'}
      deferOffscreen={!hasTonightRainSpecial}
      copy={v01.stasera}
      countValue={v01.stasera.countBadge}
      viewAllHref={tonightHref}
      prevAria={v01.prevAria}
      nextAria={v01.nextAria}
    >
      {tonightEvents.map((ev, index) => renderDateEventCard(ev, v01.stasera, index, hasTonightRainSpecial ? 4 : 2))}
    </CarouselBand>
  );

  const capodannoBand = (
    <>
      <CarouselBand
        id="capodanno"
        locale={locale}
        cialdini="scarcity"
        surfaceClass={hasTonightRainSpecial ? 'bg-[#0B0A09]' : 'bg-[#050505]'}
        deferOffscreen={hasTonightRainSpecial}
        copy={v01.capodanno}
        countValue={String(capodannoEvents.length).padStart(2, '0')}
        viewAllHref={capodannoHubHref}
        prevAria={v01.prevAria}
        nextAria={v01.nextAria}
      >
        {capodannoEvents.map((ev, index) => (
          <article key={ev.slug} className={cardShellClass}>
            <div>
              <Link
                href={ev.href}
                prefetch={false}
                className="relative block aspect-[4/5] w-full overflow-hidden border-b border-[#F6F1E7]/14 bg-[#0B0A09]"
              >
                {(index < 4 || deferredCardsReady) && (
                  <Image
                    src={toCardPoster4x5(ev.image)}
                    alt={`${ev.venueName} · ${ev.title}`}
                    fill
                    quality={92}
                    loading="lazy"
                    fetchPriority="low"
                    decoding="async"
                    sizes="(max-width: 639px) 292px, (max-width: 1023px) 332px, 356px"
                    className="object-cover"
                  />
                )}
                <span className="absolute left-3 top-3 border border-[#EAE3D5]/40 bg-[#050505]/92 px-2.5 py-1 font-mono text-[11px] font-bold text-[#EAE3D5]">
                  #{String(index + 1).padStart(2, '0')} · 31 DEC
                </span>
                <span className="absolute right-3 top-3 bg-[#EAE3D5] px-2.5 py-1 font-mono text-[11px] font-bold text-[#050505]">
                  {ev.priceBadge}
                </span>
              </Link>
              <div className="p-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#EAE3D5]">
                  {ev.venueName} · {ev.city}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-normal leading-snug text-[#F6F1E7]">
                  <Link href={ev.href} prefetch={false} className="hover:underline">
                    {ev.title}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-2 font-sans text-[13px] leading-relaxed text-[#C2B9AA]">
                  {ev.musicAndFormat}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 border-t border-[#F6F1E7]/14">
              <Link
                href={ev.href}
                prefetch={false}
                className="flex min-h-[46px] items-center justify-center border-r border-[#F6F1E7]/14 bg-[#141311] px-3 py-2.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#F6F1E7] transition-colors hover:bg-[#1E1C19]"
              >
                {v01.capodanno.infoCta}
              </Link>
              <a
                href={ev.waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] items-center justify-center bg-[#25D366] px-3 py-2.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#050505] transition-colors hover:bg-[#2EE472]"
              >
                {v01.capodanno.waCta} ↗
              </a>
            </div>
          </article>
        ))}
      </CarouselBand>
      <BnplPaymentStrip locale={locale} placement="after-carousel" />
    </>
  );

  return (
    <>
      {hasTonightRainSpecial ? (
        <>
          {staseraBand}
          {capodannoBand}
        </>
      ) : (
        <>
          {capodannoBand}
          {staseraBand}
        </>
      )}

      {/* 3. CAROSELLO ORIZZONTALE — QUESTA SETTIMANA & WEEKEND */}
      <CarouselBand
        id="settimana"
        locale={locale}
        cialdini="social-proof"
        surfaceClass="bg-[#050505]"
        deferOffscreen={true}
        copy={v01.settimana}
        countValue={v01.settimana.countBadge}
        viewAllHref={weekHref}
        prevAria={v01.prevAria}
        nextAria={v01.nextAria}
      >
        {weekEvents.map((ev, index) => renderDateEventCard(ev, v01.settimana, index, 2))}
      </CarouselBand>

      {/* 3b. CAROSELLO ORIZZONTALE — INVERNO SULLE ALPI, APRÈS-SKI & CAPODANNO IN QUOTA */}
      {alpineEvents.length > 0 && alpineHubHref && (
        <CarouselBand
          id="alpi-inverno"
          locale={locale}
          cialdini="scarcity"
          surfaceClass="bg-[#0B0A09]"
          deferOffscreen={true}
          copy={alpineCopy}
          countValue={alpineCopy.countBadge}
          viewAllHref={alpineHubHref}
          prevAria={v01.prevAria}
          nextAria={v01.nextAria}
        >
          {alpineEvents.map((ev, index) => (
            <article key={ev.slug} className={cardShellClass}>
              <div>
                <Link
                  href={ev.href}
                  prefetch={false}
                  className="relative block aspect-[4/5] w-full overflow-hidden border-b border-[#F6F1E7]/14 bg-[#0B0A09]"
                >
                  {(index < 2 || deferredCardsReady) && (
                    <Image
                      src={toCardPoster4x5(ev.image)}
                      alt={`${ev.venueName} · ${ev.title}`}
                      fill
                      quality={92}
                      loading="lazy"
                      fetchPriority="low"
                      decoding="async"
                      sizes="(max-width: 639px) 292px, (max-width: 1023px) 332px, 356px"
                      className="object-cover"
                    />
                  )}
                  <span className="absolute left-3 top-3 border border-[#EAE3D5]/40 bg-[#050505]/92 px-2.5 py-1 font-mono text-[11px] font-bold text-[#EAE3D5]">
                    {ev.city} · 31 DEC
                  </span>
                  <span className="absolute right-3 top-3 bg-[#EAE3D5] px-2.5 py-1 font-mono text-[11px] font-bold text-[#050505]">
                    {ev.priceBadge}
                  </span>
                </Link>
                <div className="p-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#EAE3D5]">
                    {ev.venueName} · {ev.city}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-normal leading-snug text-[#F6F1E7]">
                    <Link href={ev.href} prefetch={false} className="hover:underline">
                      {ev.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 font-sans text-[13px] leading-relaxed text-[#C2B9AA]">
                    {ev.musicAndFormat}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 border-t border-[#F6F1E7]/14">
                <Link
                  href={ev.href}
                  prefetch={false}
                  className="flex min-h-[46px] items-center justify-center border-r border-[#F6F1E7]/14 bg-[#141311] px-3 py-2.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#F6F1E7] transition-colors hover:bg-[#1E1C19]"
                >
                  {alpineCopy.infoCta}
                </Link>
                <a
                  href={ev.waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] items-center justify-center bg-[#25D366] px-3 py-2.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#050505] transition-colors hover:bg-[#2EE472]"
                >
                  {alpineCopy.waCta} ↗
                </a>
              </div>
            </article>
          ))}
        </CarouselBand>
      )}

      {/* 4. CAROSELLO ORIZZONTALE — I NOSTRI LOCALI PARTNER (18 CLUB IN ORDINE UFFICIALE) */}
      <CarouselBand
        id="locali-partner"
        locale={locale}
        cialdini="social-proof"
        surfaceClass="bg-[#0B0A09]"
        deferOffscreen={true}
        copy={v01.partner}
        countValue={String(partnerClubs.length).padStart(2, '0')}
        viewAllHref={clubsHref}
        prevAria={v01.prevAria}
        nextAria={v01.nextAria}
      >
        {partnerClubs.map((club, index) => (
          <article key={club.id} className={cardShellClass}>
            <div>
              <Link
                href={club.href}
                prefetch={false}
                className="relative block aspect-[4/5] w-full overflow-hidden border-b border-[#F6F1E7]/14 bg-[#050505]"
              >
                {(index < 2 || deferredCardsReady) && (
                  <Image
                    src={toCardPoster4x5(club.image)}
                    alt={`${club.name} · ${club.zone}`}
                    fill
                    quality={92}
                    loading="lazy"
                    fetchPriority="low"
                    decoding="async"
                    sizes="(max-width: 639px) 292px, (max-width: 1023px) 332px, 356px"
                    className="object-cover"
                  />
                )}
                <span className="absolute left-3 top-3 border border-[#EAE3D5]/40 bg-[#050505]/92 px-2.5 py-1 font-mono text-[11px] font-bold text-[#EAE3D5]">
                  #{club.rank} · {v01.partnerBadgePrefix}
                </span>
                {!toCardPoster4x5(club.image).includes('/cards-4x5/') && (
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#D4AF37] bg-[#0B0A09]/95 px-3 py-1.5 text-[10px] font-bold tracking-wider text-[#F6F1E7]">
                    <span>WWW.NIGHTLIFEMILAN.COM</span>
                    <span className="text-[#25D366]">+39 351 912 7047</span>
                  </span>
                )}
              </Link>
              <div className="p-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#EAE3D5]">
                  {club.zone}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-normal leading-tight text-[#F6F1E7]">
                  <Link href={club.href} prefetch={false} className="hover:underline">
                    {club.name}
                  </Link>
                </h3>
                <p className="mt-2 font-mono text-[11.5px] text-[#DED8CC]">
                  {club.genres}
                </p>
                <p className="mt-1 font-sans text-[12.5px] text-[#A8A093]">
                  {v01.dressLabel}: {club.dress}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 border-t border-[#F6F1E7]/14">
              <Link
                href={club.href}
                prefetch={false}
                className="flex min-h-[46px] items-center justify-center border-r border-[#F6F1E7]/14 bg-[#141311] px-3 py-2.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#F6F1E7] transition-colors hover:bg-[#1E1C19]"
              >
                {v01.partner.infoCta}
              </Link>
              <a
                href={club.waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] items-center justify-center bg-[#25D366] px-3 py-2.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#050505] transition-colors hover:bg-[#2EE472]"
              >
                {v01.partner.waCta} ↗
              </a>
            </div>
          </article>
        ))}
      </CarouselBand>
    </>
  );
}
