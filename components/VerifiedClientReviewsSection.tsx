'use client';

import React, { useMemo, useRef } from 'react';
import Image from 'next/image';
import { MessageCircle, ShieldCheck } from 'lucide-react';
import {
  HumanCarouselControls,
  useHumanAutoScroll,
} from '@/components/HumanEventCarousel';
import {
  getEventLayoutSectionsCopy35,
  getOrderedVerifiedWhatsappReviews35,
  interpolateLayoutTpl,
} from '@/lib/i18n/eventLayoutSections35';

export interface VerifiedClientReviewsSectionProps {
  locale: string;
  venueName: string;
  venueHint?: string | null;
  variant?: 'dark' | 'light';
}

export default function VerifiedClientReviewsSection({
  locale,
  venueName,
  venueHint,
  variant = 'dark',
}: VerifiedClientReviewsSectionProps) {
  const copy = useMemo(() => getEventLayoutSectionsCopy35(locale).reviews, [locale]);
  const reviews = useMemo(
    () => getOrderedVerifiedWhatsappReviews35(locale, venueHint || venueName),
    [locale, venueHint, venueName],
  );

  const trackRef = useRef<HTMLDivElement | null>(null);
  const {
    copy: carouselCopy,
    state,
    canScroll,
    canScrollPrev,
    canScrollNext,
    userPaused,
    progress,
    stepPrev,
    stepNext,
    toggleUserPause,
    setWrapperNode,
    wrapperHandlers,
    trackHandlers,
  } = useHumanAutoScroll(trackRef, { locale });

  const isLight = variant === 'light';

  return (
    <section
      id="recensioni-clienti"
      ref={setWrapperNode}
      aria-labelledby="recensioni-clienti-heading"
      data-verified-client-reviews="true"
      data-lightbox-group="verified-whatsapp-reviews"
      data-human-event-carousel="verified-whatsapp-reviews"
      data-human-autoscroll-state={state}
      className={`scroll-mt-28 border-b border-[#050505] py-12 ${
        isLight ? 'bg-[#EFE9DC] text-[#050505]' : 'bg-[#0B0A09] text-[#F6F1E7]'
      }`}
      {...wrapperHandlers}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-end sm:justify-between ${
            isLight ? 'border-[#050505]/20' : 'border-[#F6F1E7]/18'
          }`}
        >
          <div className="max-w-2xl">
            <p
              className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${
                isLight ? 'text-[#5C4415]' : 'text-[#25D366]'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{copy.eyebrow}</span>
            </p>
            <h2
              id="recensioni-clienti-heading"
              className={`mt-2 font-display text-2xl font-bold uppercase leading-tight sm:text-3xl ${
                isLight ? 'text-[#050505]' : 'text-[#F6F1E7]'
              }`}
            >
              {copy.heading}
            </h2>
            <p
              className={`mt-2 text-sm leading-relaxed ${
                isLight ? 'text-[#24201B]' : 'text-[#DED8CC]'
              }`}
            >
              {interpolateLayoutTpl(copy.subtitleTpl, { venue: venueName })}
            </p>
          </div>

          <HumanCarouselControls
            copy={carouselCopy}
            canScroll={canScroll}
            canScrollPrev={canScrollPrev}
            canScrollNext={canScrollNext}
            userPaused={userPaused}
            progress={progress}
            onPrev={stepPrev}
            onNext={stepNext}
            onTogglePause={toggleUserPause}
            variant={isLight ? 'light' : 'dark'}
            showProgress={false}
          />
        </div>

        {/* Horizontal 9:16 WhatsApp Chat Cards · Clickable in SiteImageLightbox */}
        <div
          ref={trackRef}
          className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          {...trackHandlers}
        >
          {reviews.map((item, idx) => (
            <article
              key={item.id}
              data-whatsapp-review-card={item.id}
              className={`flex w-[74vw] max-w-[292px] shrink-0 snap-start flex-col justify-between border sm:w-[276px] lg:w-[292px] ${
                isLight
                  ? 'border-[#050505] bg-[#FFFFFF] text-[#050505]'
                  : 'border-[#F6F1E7]/20 bg-[#141311] text-[#F6F1E7]'
              }`}
            >
              <div>
                <div
                  className={`flex items-center justify-between gap-2 border-b px-3.5 py-2.5 ${
                    isLight
                      ? 'border-[#050505]/15 bg-[#F6F1E7]'
                      : 'border-[#F6F1E7]/14 bg-[#050505]'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="font-mono text-xs font-extrabold tracking-wider">
                      {item.initials}
                    </span>
                    <span
                      className={`ml-1.5 text-[11px] font-medium ${
                        isLight ? 'text-[#4A453E]' : 'text-[#C2B9AA]'
                      }`}
                    >
                      · {item.originLabel}
                    </span>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 bg-[#25D366]/18 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#25D366]">
                    <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </span>
                </div>

                <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#050505]">
                  <Image
                    src={item.src}
                    alt={item.imageAlt}
                    width={1080}
                    height={1920}
                    quality={92}
                    sizes="(max-width: 640px) 74vw, 292px"
                    loading={idx < 2 ? 'eager' : 'lazy'}
                    className="h-full w-full cursor-zoom-in object-cover"
                  />
                </div>
              </div>

              <div className="space-y-1.5 p-3.5">
                <p
                  className={`font-mono text-[10px] font-bold uppercase tracking-[0.1em] ${
                    isLight ? 'text-[#5C4415]' : 'text-[#EAE3D5]'
                  }`}
                >
                  {item.contextLabel}
                </p>
                <p
                  className={`text-xs leading-relaxed ${
                    isLight ? 'text-[#24201B]' : 'text-[#DED8CC]'
                  }`}
                >
                  «{item.quoteExcerpt}»
                </p>
              </div>
            </article>
          ))}
        </div>

        <p
          className={`mt-4 flex flex-wrap items-center justify-between gap-2 text-xs ${
            isLight ? 'text-[#4A453E]' : 'text-[#C2B9AA]'
          }`}
        >
          <span>{copy.privacyNote}</span>
          <span className="font-mono text-[11px]">{copy.tapToZoom}</span>
        </p>
      </div>
    </section>
  );
}
