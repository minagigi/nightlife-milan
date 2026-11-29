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
const HERO_IMAGE_SIZES = '1920px';

export default function HomeHeroBackdropRotator({
  imageAlt,
}: HomeHeroBackdropRotatorProps) {
  const [state, setState] = useState<RotatorState>({
    activeIndex: 0,
    prevIndex: null,
  });
  const [hydrated, setHydrated] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || !stageRef.current) return;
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
      if (img.complete) {
        triggerDecode();
      } else {
        img.addEventListener('load', triggerDecode, { once: true });
        cleanups.push(() => img.removeEventListener('load', triggerDecode));
      }
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [hydrated]);

  useEffect(() => {
    const total = HOME_HERO_SLIDE_SPECS.length;
    if (total <= 1) return;

    let intervalId: number | null = null;

    const stopTimer = () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    };

    const startTimer = () => {
      if (intervalId !== null || document.hidden) return;
      intervalId = window.setInterval(() => {
        if (document.hidden) return;
        setState((curr) => ({
          activeIndex: (curr.activeIndex + 1) % total,
          prevIndex: curr.activeIndex,
        }));
      }, HOME_HERO_ROTATION_INTERVAL_MS);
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
  }, []);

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
        HOME_HERO_SLIDE_SPECS.slice(1).map((spec, offset) => {
          const slideIndex = offset + 1;
          const isActive = state.activeIndex === slideIndex;
          const isPrev = state.prevIndex === slideIndex;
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
