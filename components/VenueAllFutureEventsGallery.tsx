'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from '@/components/LocalizedLink';
import { Calendar } from 'lucide-react';
import { HumanEventCarousel } from '@/components/HumanEventCarousel';
import { toCardPoster4x5 } from '@/lib/cardPoster4x5';
import type { VenueFutureGalleryCopy } from '@/lib/i18n/venueFutureGalleryCopy35';
import type { VenueFutureGalleryCard } from '@/lib/venueAllFutureEvents';

interface VenueAllFutureEventsGalleryProps {
  venueName: string;
  locale: string;
  copy: VenueFutureGalleryCopy;
  events: VenueFutureGalleryCard[];
}

type FilterMode = 'all' | 'dated' | 'weekly';

export default function VenueAllFutureEventsGallery({
  venueName,
  locale,
  copy,
  events,
}: VenueAllFutureEventsGalleryProps) {
  const [clientNowMs, setClientNowMs] = useState<number | null>(null);
  const [filterMode, setFilterMode] = useState<FilterMode>('all');

  useEffect(() => {
    setClientNowMs(Date.now());
    const id = window.setInterval(() => setClientNowMs(Date.now()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const liveFutureEvents = useMemo(() => {
    if (clientNowMs === null) return events;
    return events.filter((ev) => ev.endMs > clientNowMs);
  }, [events, clientNowMs]);

  const datedEvents = useMemo(
    () => liveFutureEvents.filter((ev) => ev.kind === 'dated'),
    [liveFutureEvents],
  );
  const weeklyScheduleEvents = useMemo(
    () => liveFutureEvents.filter((ev) => ev.kind === 'weekly'),
    [liveFutureEvents],
  );

  const visibleEvents = useMemo(() => {
    if (filterMode === 'dated' && datedEvents.length > 0) return datedEvents;
    if (filterMode === 'weekly' && weeklyScheduleEvents.length > 0) return weeklyScheduleEvents;
    return liveFutureEvents;
  }, [filterMode, liveFutureEvents, datedEvents, weeklyScheduleEvents]);

  if (liveFutureEvents.length === 0) {
    return null;
  }

  const heading = copy.headingTemplate.replace('{venue}', venueName);
  const countBadge = copy.countBadgeTemplate.replace('{count}', String(liveFutureEvents.length));
  const showFilterTabs = datedEvents.length > 0 && weeklyScheduleEvents.length > 0;

  return (
    <section
      id="galleria-eventi-futuri-locale"
      data-venue-all-future-events-gallery="true"
      data-future-events-count={liveFutureEvents.length}
      aria-label={heading}
      className="min-w-0 scroll-mt-24 border border-[#F6F1E7]/16 bg-[#0B0A09] p-5 sm:p-7"
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 border border-[#F6F1E7]/25 bg-[#050505] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#EAE3D5]">
              <span className="h-2 w-2 rounded-full bg-[#25D366]" />
              {copy.eyebrow}
            </span>
            <span className="inline-flex items-center bg-[#F6F1E7] px-2.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#050505]">
              {countBadge}
            </span>
          </div>
          <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-bold text-[#F6F1E7] flex items-center gap-2.5">
            <Calendar className="w-6 h-6 text-[#25D366] shrink-0" />
            <span>{heading}</span>
          </h2>
          <p className="mt-1.5 text-sm text-[#C2B9AA] leading-relaxed max-w-3xl">
            {copy.subtitle}
          </p>
        </div>
      </div>

      {showFilterTabs && (
        <div className="flex flex-wrap gap-2 pb-4 mb-5 border-b border-[#F6F1E7]/12">
          {(
            [
              { key: 'all', label: copy.filterAll, count: liveFutureEvents.length },
              { key: 'dated', label: copy.filterDated, count: datedEvents.length },
              { key: 'weekly', label: copy.filterWeekly, count: weeklyScheduleEvents.length },
            ] as const
          ).map((tab) => {
            const active = filterMode === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilterMode(tab.key)}
                className={`min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                  active
                    ? 'bg-[#F6F1E7] text-[#050505]'
                    : 'border border-[#F6F1E7]/20 bg-[#050505] text-[#EAE3D5] hover:border-[#F6F1E7]/50'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 text-[11px] ${
                    active ? 'bg-[#050505] text-[#F6F1E7]' : 'bg-[#F6F1E7]/12 text-[#EAE3D5]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <HumanEventCarousel
        locale={locale}
        ariaLabel={heading}
        resetKey={`${filterMode}:${visibleEvents.length}`}
      >
        {visibleEvents.map((ev) => (
          <article
            key={ev.id}
            data-venue-future-event-card={ev.ymd}
            data-event-end-ms={ev.endMs}
            className="flex flex-col justify-between border border-[#F6F1E7]/16 bg-[#050505] hover:border-[#F6F1E7]/45 transition-colors group min-w-0 overflow-hidden"
          >
            <div>
              <Link
                href={ev.href}
                prefetch={false}
                data-no-lightbox="true"
                className="relative block aspect-[4/5] w-full overflow-hidden bg-[#050505] border-b border-[#F6F1E7]/12"
              >
                <Image
                  src={toCardPoster4x5(ev.imageSrc)}
                  alt={`${ev.title} - ${venueName}`}
                  width={1080}
                  height={1350}
                  sizes="(max-width: 768px) 82vw, 340px"
                  quality={92}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute top-3 left-3 max-w-[56%] truncate bg-[#050505]/92 border border-[#F6F1E7]/25 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#EAE3D5]">
                  {ev.badge}
                </span>
                <span className="absolute top-3 right-3 max-w-[38%] truncate bg-[#F6F1E7] px-2.5 py-1 font-mono text-xs font-extrabold text-[#050505]">
                  {ev.priceLabel.startsWith('€') ? `${copy.fromPrice} ${ev.priceLabel}` : ev.priceLabel}
                </span>
              </Link>

              <div className="p-4">
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 font-mono text-xs text-[#EAE3D5] font-medium mb-1.5 tabular-nums">
                  <span className="min-w-0 max-w-full truncate">{ev.dateLabel}</span>
                  <span className="min-w-0 max-w-full">{ev.timeLabel}</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#F6F1E7] leading-snug line-clamp-2 m-0">
                  <Link
                    href={ev.href}
                    prefetch={false}
                    className="text-[#F6F1E7] hover:text-[#25D366] transition-colors"
                  >
                    {ev.title}
                  </Link>
                </h3>
                {ev.genres.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {ev.genres.map((genre) => (
                      <span
                        key={genre}
                        className="bg-[#0B0A09] border border-[#F6F1E7]/16 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#C2B9AA]"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="p-4 pt-0 flex flex-col gap-2">
              <a
                href={ev.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] inline-flex items-center justify-center bg-[#25D366] hover:bg-[#2EE472] px-3.5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#050505] transition-colors"
              >
                {copy.bookWhatsAppCta}
              </a>
              <Link
                href={ev.href}
                prefetch={false}
                className="w-full min-h-[44px] inline-flex items-center justify-center border border-[#F6F1E7]/25 bg-[#141311] hover:bg-[#F6F1E7] hover:text-[#050505] px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#F6F1E7] transition-colors"
              >
                {copy.openEventCta} →
              </Link>
            </div>
          </article>
        ))}
      </HumanEventCarousel>
    </section>
  );
}
