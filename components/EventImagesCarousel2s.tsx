'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import {
  getEventLayoutSectionsCopy35,
  interpolateLayoutTpl,
} from '@/lib/i18n/eventLayoutSections35';

export interface EventCarousel2sImageItem {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface EventImagesCarousel2sProps {
  items: readonly EventCarousel2sImageItem[];
  locale: string;
  venueName?: string;
  variant?: 'dark' | 'light';
  className?: string;
}

const AUTO_DWELL_MS = 2000;
const GLIDE_DURATION_MS = 520;
const HOVER_RESUME_GRACE_MS = 1400;

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

function isRtlElement(el: HTMLElement): boolean {
  if (typeof window === 'undefined') return false;
  const dirAttr =
    el.closest('[dir]')?.getAttribute('dir') || document.documentElement.getAttribute('dir');
  if (dirAttr === 'rtl') return true;
  if (dirAttr === 'ltr') return false;
  return window.getComputedStyle(el).direction === 'rtl';
}

function getNormalizedScrollOffset(el: HTMLElement, isRtl: boolean, maxScroll: number): number {
  const raw = isRtl ? -el.scrollLeft : el.scrollLeft;
  return clamp(raw, 0, maxScroll);
}

function toBrowserScrollLeft(normalizedOffset: number, isRtl: boolean, maxScroll: number): number {
  const clamped = clamp(normalizedOffset, 0, maxScroll);
  return isRtl ? -clamped : clamped;
}

export default function EventImagesCarousel2s({
  items,
  locale,
  venueName = 'Nightlife Milan',
  variant = 'dark',
  className = '',
}: EventImagesCarousel2sProps) {
  const copy = useMemo(() => getEventLayoutSectionsCopy35(locale).gallery, [locale]);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const rafIdRef = useRef<number | null>(null);
  const dwellTimerRef = useRef<number | null>(null);
  const hoverGraceTimerRef = useRef<number | null>(null);
  const isGlidingRef = useRef<boolean>(false);

  const inViewportRef = useRef<boolean>(true);
  const tabVisibleRef = useRef<boolean>(true);
  const reducedMotionRef = useRef<boolean>(false);
  const hoverActiveRef = useRef<boolean>(false);
  const focusInsideRef = useRef<boolean>(false);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [userPaused, setUserPaused] = useState<boolean>(false);
  const [hoverPaused, setHoverPaused] = useState<boolean>(false);
  const [cycleTick, setCycleTick] = useState<number>(0);
  const [canScroll, setCanScroll] = useState<boolean>(items.length > 1);

  const userPausedRef = useRef<boolean>(false);
  userPausedRef.current = userPaused;

  const total = items.length;

  const cancelGlide = useCallback(() => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    if (isGlidingRef.current) {
      isGlidingRef.current = false;
      const el = trackRef.current;
      if (el) {
        el.style.scrollSnapType = '';
        el.style.scrollBehavior = '';
      }
    }
  }, []);

  const clearTimers = useCallback(() => {
    if (dwellTimerRef.current !== null) {
      window.clearTimeout(dwellTimerRef.current);
      dwellTimerRef.current = null;
    }
    if (hoverGraceTimerRef.current !== null) {
      window.clearTimeout(hoverGraceTimerRef.current);
      hoverGraceTimerRef.current = null;
    }
  }, []);

  const getSlideElements = useCallback((): HTMLElement[] => {
    const el = trackRef.current;
    if (!el) return [];
    return Array.from(el.children).filter(
      (child): child is HTMLElement =>
        child instanceof HTMLElement && child.hasAttribute('data-carousel-2s-slide'),
    );
  }, []);

  const syncActiveSlideFromScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScroll(maxScroll > 8 && total > 1);

    const slides = getSlideElements();
    if (slides.length === 0) return;

    const isRtl = isRtlElement(el);
    const containerRect = el.getBoundingClientRect();
    let bestIdx = 0;
    let bestDist = Number.POSITIVE_INFINITY;

    slides.forEach((slide, idx) => {
      const rect = slide.getBoundingClientRect();
      const dist = Math.abs(
        isRtl ? containerRect.right - rect.right : rect.left - containerRect.left,
      );
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });

    if (getNormalizedScrollOffset(el, isRtl, maxScroll) >= maxScroll - 6 && slides.length > 1) {
      // Preserve accurate active marker even when last slide hits right scroll boundary
      bestIdx = Math.max(bestIdx, Math.min(slides.length - 1, bestIdx));
    }
    setActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx));
  }, [getSlideElements, total]);

  const glideToSlideIndex = useCallback(
    (targetIdx: number, onDone?: () => void) => {
      const el = trackRef.current;
      if (!el || total <= 1) return;
      const slides = getSlideElements();
      if (slides.length === 0) return;

      const normalizedIdx = ((targetIdx % slides.length) + slides.length) % slides.length;
      const targetSlide = slides[normalizedIdx];
      if (!targetSlide) return;

      cancelGlide();

      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      if (maxScroll <= 8) {
        setActiveIndex(normalizedIdx);
        onDone?.();
        return;
      }

      const isRtl = isRtlElement(el);
      const startOffset = getNormalizedScrollOffset(el, isRtl, maxScroll);
      const containerRect = el.getBoundingClientRect();
      const slideRect = targetSlide.getBoundingClientRect();
      const signedDist = isRtl
        ? containerRect.right - slideRect.right
        : slideRect.left - containerRect.left;

      let targetOffset = clamp(Math.round(startOffset + signedDist), 0, maxScroll);
      if (normalizedIdx === 0) {
        targetOffset = 0;
      } else if (Math.abs(targetOffset - startOffset) < 6 && normalizedIdx > 0) {
        // Reached maxScroll boundary before final index -> wrap cleanly back to slide 0
        targetOffset = 0;
        setActiveIndex(0);
      } else {
        setActiveIndex(normalizedIdx);
      }

      const delta = targetOffset - startOffset;
      if (Math.abs(delta) < 2) {
        syncActiveSlideFromScroll();
        onDone?.();
        return;
      }

      if (reducedMotionRef.current) {
        el.scrollLeft = toBrowserScrollLeft(targetOffset, isRtl, maxScroll);
        syncActiveSlideFromScroll();
        onDone?.();
        return;
      }

      const startTime = performance.now();
      isGlidingRef.current = true;
      el.style.scrollSnapType = 'none';
      el.style.scrollBehavior = 'auto';

      const tick = (now: number) => {
        if (!isGlidingRef.current || trackRef.current !== el) return;
        const t = clamp((now - startTime) / GLIDE_DURATION_MS, 0, 1);
        const nextOffset = startOffset + delta * easeOutQuart(t);
        el.scrollLeft = toBrowserScrollLeft(nextOffset, isRtl, maxScroll);

        if (t < 1) {
          rafIdRef.current = window.requestAnimationFrame(tick);
        } else {
          rafIdRef.current = null;
          isGlidingRef.current = false;
          el.scrollLeft = toBrowserScrollLeft(targetOffset, isRtl, maxScroll);
          window.requestAnimationFrame(() => {
            if (trackRef.current === el && !isGlidingRef.current) {
              el.style.scrollSnapType = '';
              el.style.scrollBehavior = '';
              syncActiveSlideFromScroll();
              onDone?.();
            }
          });
        }
      };

      rafIdRef.current = window.requestAnimationFrame(tick);
    },
    [cancelGlide, getSlideElements, syncActiveSlideFromScroll, total],
  );

  const activeIndexRef = useRef<number>(0);
  activeIndexRef.current = activeIndex;

  const scheduleNext2sStep = useCallback(() => {
    if (dwellTimerRef.current !== null) {
      window.clearTimeout(dwellTimerRef.current);
      dwellTimerRef.current = null;
    }
    const el = trackRef.current;
    if (
      total <= 1 ||
      !el ||
      userPausedRef.current ||
      hoverActiveRef.current ||
      focusInsideRef.current ||
      !inViewportRef.current ||
      !tabVisibleRef.current ||
      reducedMotionRef.current
    ) {
      return;
    }

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (maxScroll <= 8) return;

    setCycleTick((c) => c + 1);

    dwellTimerRef.current = window.setTimeout(() => {
      dwellTimerRef.current = null;
      const activeEl = trackRef.current;
      if (
        !activeEl ||
        userPausedRef.current ||
        hoverActiveRef.current ||
        focusInsideRef.current ||
        !inViewportRef.current ||
        !tabVisibleRef.current ||
        reducedMotionRef.current
      ) {
        return;
      }

      const maxSc = Math.max(0, activeEl.scrollWidth - activeEl.clientWidth);
      const isRtl = isRtlElement(activeEl);
      const curOffset = getNormalizedScrollOffset(activeEl, isRtl, maxSc);
      const nextIdx = curOffset >= maxSc - 8 ? 0 : (activeIndexRef.current + 1) % total;

      glideToSlideIndex(nextIdx, () => {
        scheduleNext2sStep();
      });
    }, AUTO_DWELL_MS);
  }, [glideToSlideIndex, total]);

  useEffect(() => {
    if (typeof window === 'undefined' || total <= 1) return;
    const el = trackRef.current;
    const wrapper = wrapperRef.current || el;
    if (!el || !wrapper) return;

    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mql.matches;
    tabVisibleRef.current = document.visibilityState === 'visible';

    syncActiveSlideFromScroll();

    const onReducedMotion = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      if (e.matches) {
        clearTimers();
        cancelGlide();
      } else {
        scheduleNext2sStep();
      }
    };

    const onVisibility = () => {
      tabVisibleRef.current = document.visibilityState === 'visible';
      if (!tabVisibleRef.current) {
        clearTimers();
        cancelGlide();
      } else {
        syncActiveSlideFromScroll();
        scheduleNext2sStep();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        inViewportRef.current = visible;
        if (visible) {
          syncActiveSlideFromScroll();
          scheduleNext2sStep();
        } else {
          clearTimers();
          cancelGlide();
        }
      },
      { threshold: [0, 0.25, 0.6] },
    );
    io.observe(wrapper);

    const ro = new ResizeObserver(() => {
      syncActiveSlideFromScroll();
      if (inViewportRef.current && !isGlidingRef.current && dwellTimerRef.current === null) {
        scheduleNext2sStep();
      }
    });
    ro.observe(el);

    mql.addEventListener('change', onReducedMotion);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      clearTimers();
      cancelGlide();
      io.disconnect();
      ro.disconnect();
      mql.removeEventListener('change', onReducedMotion);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [cancelGlide, clearTimers, scheduleNext2sStep, syncActiveSlideFromScroll, total]);

  useEffect(() => {
    if (!userPaused) {
      scheduleNext2sStep();
    }
  }, [userPaused, scheduleNext2sStep]);

  const pauseForManualInput = useCallback(() => {
    clearTimers();
    cancelGlide();
    hoverActiveRef.current = false;
    setHoverPaused(false);
    setUserPaused(true);
    syncActiveSlideFromScroll();
  }, [cancelGlide, clearTimers, syncActiveSlideFromScroll]);

  const handleTogglePause = useCallback(() => {
    if (userPausedRef.current) {
      hoverActiveRef.current = false;
      setHoverPaused(false);
      setUserPaused(false);
    } else {
      pauseForManualInput();
    }
  }, [pauseForManualInput]);

  const handleStep = useCallback(
    (delta: -1 | 1) => {
      pauseForManualInput();
      const nextIdx = (activeIndexRef.current + delta + total) % total;
      glideToSlideIndex(nextIdx);
    },
    [glideToSlideIndex, pauseForManualInput, total],
  );

  const handleJumpTo = useCallback(
    (idx: number) => {
      pauseForManualInput();
      glideToSlideIndex(idx);
    },
    [glideToSlideIndex, pauseForManualInput],
  );

  if (total === 0) return null;

  const isLight = variant === 'light';
  const isActivelyAuto = !userPaused && !hoverPaused && canScroll;

  const slideWidthClass =
    total === 1
      ? 'w-full max-w-[540px]'
      : total === 2
        ? 'w-[84vw] sm:w-[66vw] lg:w-[calc((100%-1.25rem)/1.45)]'
        : 'w-[82vw] sm:w-[60vw] md:w-[calc((100%-1.5rem)/2.25)] lg:w-[calc((100%-2rem)/2.35)]';

  const controlBtnClass = isLight
    ? 'inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#050505]/30 bg-[#050505] px-2.5 text-[#F6F1E7] transition-colors hover:bg-[#24201B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#050505]'
    : 'inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#F6F1E7]/28 bg-[#141311] px-2.5 text-[#F6F1E7] transition-colors hover:border-[#EAE3D5] hover:bg-[#EAE3D5] hover:text-[#050505] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]';

  const formattedCurrent = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');

  return (
    <div
      ref={wrapperRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={interpolateLayoutTpl(copy.regionTpl, { venue: venueName })}
      data-event-images-carousel-2s="true"
      data-auto-interval-ms="2000"
      data-carousel-2s-state={userPaused ? 'paused-user' : hoverPaused ? 'paused-hover' : 'running'}
      className={`relative ${className}`}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return;
        if (hoverGraceTimerRef.current !== null) {
          window.clearTimeout(hoverGraceTimerRef.current);
          hoverGraceTimerRef.current = null;
        }
        hoverActiveRef.current = true;
        if (!userPausedRef.current) setHoverPaused(true);
        if (dwellTimerRef.current !== null) {
          window.clearTimeout(dwellTimerRef.current);
          dwellTimerRef.current = null;
        }
        cancelGlide();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return;
        hoverActiveRef.current = false;
        if (hoverGraceTimerRef.current !== null) {
          window.clearTimeout(hoverGraceTimerRef.current);
        }
        hoverGraceTimerRef.current = window.setTimeout(() => {
          hoverGraceTimerRef.current = null;
          if (!hoverActiveRef.current && !focusInsideRef.current && !userPausedRef.current) {
            setHoverPaused(false);
            scheduleNext2sStep();
          }
        }, HOVER_RESUME_GRACE_MS);
      }}
      onFocusCapture={() => {
        focusInsideRef.current = true;
        if (!userPausedRef.current) setHoverPaused(true);
        if (dwellTimerRef.current !== null) {
          window.clearTimeout(dwellTimerRef.current);
          dwellTimerRef.current = null;
        }
        cancelGlide();
      }}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          focusInsideRef.current = false;
          if (!hoverActiveRef.current && !userPausedRef.current) {
            setHoverPaused(false);
            scheduleNext2sStep();
          }
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          handleStep(-1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleStep(1);
        }
      }}
    >
      {/* Couture Noir Header Chrome: Counter + 2s Sweep Progress Bar + Controls */}
      {total > 1 ? (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={`font-mono text-xs font-extrabold tracking-[0.14em] tabular-nums ${
                isLight ? 'text-[#050505]' : 'text-[#F6F1E7]'
              }`}
            >
              {formattedCurrent} / {formattedTotal}
            </span>
            <span
              className={`border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] ${
                isActivelyAuto
                  ? isLight
                    ? 'border-[#050505] bg-[#050505] text-[#F6F1E7]'
                    : 'border-[#25D366]/60 bg-[#25D366]/15 text-[#25D366]'
                  : isLight
                    ? 'border-[#050505]/30 bg-transparent text-[#4A453E]'
                    : 'border-[#F6F1E7]/25 bg-transparent text-[#C2B9AA]'
              }`}
            >
              {userPaused || hoverPaused ? copy.pausedBadge : copy.autoBadge}
            </span>
            <div
              aria-hidden="true"
              className={`hidden h-[2px] w-24 overflow-hidden sm:block md:w-36 ${
                isLight ? 'bg-[#050505]/16' : 'bg-[#F6F1E7]/16'
              }`}
            >
              <div
                key={`sweep-${cycleTick}-${isActivelyAuto ? 'run' : 'hold'}`}
                className={`h-full w-full origin-left ${
                  isLight ? 'bg-[#050505]' : 'bg-[#25D366]'
                }`}
                style={{
                  transform: isActivelyAuto ? 'scaleX(1)' : `scaleX(${(activeIndex + 1) / total})`,
                  transition: isActivelyAuto ? `transform ${AUTO_DWELL_MS}ms linear` : 'transform 240ms ease-out',
                }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePause}
              aria-label={userPaused ? copy.playAria : copy.pauseAria}
              title={userPaused ? copy.playAria : copy.pauseAria}
              data-carousel-2s-toggle="true"
              data-paused={userPaused ? 'true' : 'false'}
              className={controlBtnClass}
            >
              {userPaused ? (
                <Play className="h-4 w-4 shrink-0 fill-current" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label={copy.prevAria}
              data-carousel-2s-prev="true"
              className={controlBtnClass}
            >
              <ChevronLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label={copy.nextAria}
              data-carousel-2s-next="true"
              className={controlBtnClass}
            >
              <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}

      {/* Horizontal Scroll-Snap Track · Zero caption tags, Zero data-no-lightbox so SiteImageLightbox opens on click */}
      <div
        ref={trackRef}
        data-carousel-2s-track="true"
        onScroll={() => {
          if (!isGlidingRef.current) {
            syncActiveSlideFromScroll();
          }
        }}
        onWheel={(e) => {
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 6) {
            pauseForManualInput();
          }
        }}
        onTouchMove={() => {
          if (dwellTimerRef.current !== null) {
            window.clearTimeout(dwellTimerRef.current);
            dwellTimerRef.current = null;
          }
        }}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((img, idx) => {
          const w = img.width || 1080;
          const h = img.height || 1350;
          const isLandscape = w > h;
          return (
            <div
              key={`${img.src}-${idx}`}
              data-carousel-2s-slide={idx}
              data-seo-flow-item={idx + 1}
              className={`group relative shrink-0 snap-start overflow-hidden border ${
                isLight
                  ? 'border-[#050505] bg-[#050505]'
                  : 'border-[#F6F1E7]/22 bg-[#141311]'
              } ${slideWidthClass} ${isLandscape ? 'aspect-[16/9]' : 'aspect-[4/5]'}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                width={w}
                height={h}
                loading={idx < 2 ? 'eager' : 'lazy'}
                decoding="async"
                className="block h-full w-full cursor-zoom-in object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 right-2.5 bg-[#050505]/85 px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.12em] text-[#F6F1E7]"
              >
                {String(idx + 1).padStart(2, '0')}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom Slide Markers (>= 44px touch target height) + Lightbox Hint */}
      {total > 1 ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1" role="group" aria-label={copy.zoomHint}>
            {items.map((img, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={`dot-${img.src}-${idx}`}
                  type="button"
                  onClick={() => handleJumpTo(idx)}
                  aria-label={interpolateLayoutTpl(copy.goToSlideTpl, {
                    index: idx + 1,
                    total,
                  })}
                  className="inline-flex min-h-[44px] min-w-[32px] items-center justify-center px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-[3px] transition-all duration-300 ${
                      active
                        ? isLight
                          ? 'w-7 bg-[#050505]'
                          : 'w-7 bg-[#25D366]'
                        : isLight
                          ? 'w-3.5 bg-[#050505]/25'
                          : 'w-3.5 bg-[#F6F1E7]/28'
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <span
            className={`font-mono text-[11px] tracking-wide ${
              isLight ? 'text-[#4A453E]' : 'text-[#C2B9AA]'
            }`}
          >
            {copy.zoomHint}
          </span>
        </div>
      ) : null}
    </div>
  );
}
