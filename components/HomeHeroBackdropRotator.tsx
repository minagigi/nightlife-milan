'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  HOME_HERO_ROTATION_INTERVAL_MS,
  HOME_HERO_SLIDES,
  HOME_HERO_SLIDE_SPECS,
} from '@/lib/homeHeroSlides';
import styles from './TableConcierge.module.css';

export {
  HOME_HERO_ROTATION_INTERVAL_MS,
  HOME_HERO_SLIDES,
  HOME_HERO_SLIDE_SPECS,
};

type HomeHeroBackdropRotatorProps = {
  imageAlt: string;
};

type RotatorState = {
  activeIndex: number;
  prevIndex: number | null;
};

// Full-bleed 16:9 backdrop inside an up-to-830px tall mobile/desktop Hero with object-fit: cover
// requires >= 830 * 1.778 = 1476px horizontal resolution (sizes * crop_factor rule) to avoid mobile upscaling.
// On 1.75x+ DPR phones (860 * 1.75 = 1505px), Next.js selects w=1536 instead of w=2048 (~45% lighter LCP).
const HERO_IMAGE_SIZES = '(max-width: 640px) 860px, 1920px';
const IDLE_UNLOCK_AFTER_LOAD_MS = 9000;

export default function HomeHeroBackdropRotator({
  imageAlt,
}: HomeHeroBackdropRotatorProps) {
  const [state, setState] = useState<RotatorState>({
    activeIndex: 0,
    prevIndex: null,
  });
  const [hydrated, setHydrated] = useState(false);
  const [rotationUnlocked, setRotationUnlocked] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (rotationUnlocked) return;
    let loadTimer: number | null = null;
    let unlocked = false;

    const unlock = () => {
      if (unlocked) return;
      unlocked = true;
      if (loadTimer !== null) {
        window.clearTimeout(loadTimer);
        loadTimer = null;
      }
      cleanupEvents();
      setRotationUnlocked(true);
    };

    const events = ['scroll', 'pointerdown', 'touchstart', 'keydown', 'mousemove'] as const;
    const cleanupEvents = () => {
      events.forEach((ev) => window.removeEventListener(ev, unlock));
      window.removeEventListener('load', schedulePostLoadUnlock);
    };

    function schedulePostLoadUnlock() {
      if (loadTimer !== null) window.clearTimeout(loadTimer);
      loadTimer = window.setTimeout(unlock, IDLE_UNLOCK_AFTER_LOAD_MS);
    }

    events.forEach((ev) => window.addEventListener(ev, unlock, { once: true, passive: true }));
    if (document.readyState === 'complete') {
      schedulePostLoadUnlock();
    } else {
      window.addEventListener('load', schedulePostLoadUnlock, { once: true });
    }

    return () => {
      if (loadTimer !== null) window.clearTimeout(loadTimer);
      cleanupEvents();
    };
  }, [rotationUnlocked]);

  useEffect(() => {
    if (!hydrated || !rotationUnlocked || !stageRef.current) return;
    const root = stageRef.current;
    const secondaryImgs = root.querySelectorAll<HTMLImageElement>(
      'img[data-hero-slide-index]:not([data-hero-slide-index="0"])',
    );
    const cleanups: Array<() => void> = [];

    secondaryImgs.forEach((img) => {
      const triggerDecode = () => {
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {});
        }
      };
      if (img.complete && img.naturalWidth > 0) {
        triggerDecode();
      } else {
        img.addEventListener('load', triggerDecode, { once: true });
        cleanups.push(() => img.removeEventListener('load', triggerDecode));
      }
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [hydrated, rotationUnlocked, state.activeIndex]);

  useEffect(() => {
    const total = HOME_HERO_SLIDE_SPECS.length;
    if (total <= 1 || !rotationUnlocked) return;

    let intervalId: number | null = null;

    const stopTimer = () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    };

    const advanceIfReady = () => {
      if (document.hidden) return;
      setState((curr) => {
        const nextIdx = (curr.activeIndex + 1) % total;
        if (nextIdx !== 0 && stageRef.current) {
          const nextEl = stageRef.current.querySelector<HTMLImageElement>(
            `img[data-hero-slide-index="${nextIdx}"]`,
          );
          if (nextEl && (!nextEl.complete || nextEl.naturalWidth === 0)) {
            return curr;
          }
        }
        return {
          activeIndex: nextIdx,
          prevIndex: curr.activeIndex,
        };
      });
    };

    const startTimer = () => {
      if (intervalId !== null || document.hidden) return;
      intervalId = window.setInterval(advanceIfReady, HOME_HERO_ROTATION_INTERVAL_MS);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopTimer();
      } else {
        startTimer();
      }
    };

    startTimer();
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopTimer();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [rotationUnlocked]);

  const totalSlides = HOME_HERO_SLIDE_SPECS.length;
  const nextSlideIndex = (state.activeIndex + 1) % totalSlides;
  const leadSpec = HOME_HERO_SLIDE_SPECS[0];
  const isLeadActive = state.activeIndex === 0;
  const isLeadPrev = state.prevIndex === 0;

  return (
    <div
      ref={stageRef}
      className={styles.rotatorStage}
      data-hero-rotator="true"
      data-hero-hydrated={hydrated ? 'true' : 'false'}
      data-active-hero-index={state.activeIndex}
      data-hero-backdrop="true"
      data-no-lightbox="true"
    >
      <Image
        src={leadSpec.src}
        alt={imageAlt}
        fill
        quality={92}
        sizes={HERO_IMAGE_SIZES}
        priority
        fetchPriority="high"
        style={{ objectPosition: leadSpec.objectPosition }}
        data-hero-slide-index={0}
        data-hero-slide-active={isLeadActive ? 'true' : 'false'}
        data-hero-backdrop="true"
        data-no-lightbox="true"
        className={`${styles.heroPhoto} ${styles.heroSlide} ${
          isLeadActive
            ? styles.heroSlideActive
            : isLeadPrev
              ? styles.heroSlidePrevious
              : ''
        }`}
      />

      {hydrated &&
        rotationUnlocked &&
        HOME_HERO_SLIDE_SPECS.slice(1).map((spec, offset) => {
          const slideIndex = offset + 1;
          const isActive = state.activeIndex === slideIndex;
          const isPrev = state.prevIndex === slideIndex;
          const isNext = nextSlideIndex === slideIndex;
          if (!isActive && !isPrev && !isNext) return null;
          return (
            <Image
              key={spec.src}
              src={spec.src}
              alt=""
              aria-hidden="true"
              fill
              loading="eager"
              fetchPriority="low"
              decoding="async"
              quality={92}
              sizes={HERO_IMAGE_SIZES}
              style={{ objectPosition: spec.objectPosition }}
              data-hero-slide-index={slideIndex}
              data-hero-slide-active={isActive ? 'true' : 'false'}
              data-hero-backdrop="true"
              data-no-lightbox="true"
              className={`${styles.heroPhoto} ${styles.heroSlide} ${
                isActive
                  ? styles.heroSlideActive
                  : isPrev
                    ? styles.heroSlidePrevious
                    : ''
              }`}
            />
          );
        })}
    </div>
  );
}
