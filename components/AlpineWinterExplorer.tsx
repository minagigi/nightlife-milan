'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Calendar, MapPin, MessageCircle, Mountain } from 'lucide-react';
import Link from '@/components/LocalizedLink';
import { HumanEventCarousel } from '@/components/HumanEventCarousel';
import { toCardPoster4x5 } from '@/lib/cardPoster4x5';
import { formatDotDateRome } from '@/lib/futureEventCutoff';

export type AlpineClusterKey =
  | 'all'
  | 'courmayeur'
  | 'campiglio'
  | 'cortina-cervinia'
  | 'valtellina';

export interface AlpineEventCardViewModel {
  id: string;
  cluster: Exclude<AlpineClusterKey, 'all'>;
  kind: 'nye' | 'dated';
  venueName: string;
  city: string;
  province: string;
  altitudeBadge: string;
  whenLabel: string;
  priceBadge: string;
  title: string;
  summary: string;
  genresLabel: string;
  posterSrc: string;
  href: string;
  waHref: string;
  startMs: number;
  endMs: number;
  activeDotDate: string;
}

export interface AlpineWinterExplorerLabels {
  filterAll: string;
  filterCourmayeur: string;
  filterCampiglio: string;
  filterCortinaCervinia: string;
  filterValtellina: string;
  countSuffix: string;
  nyeSectionHeading: string;
  nyeSectionSubtitle: string;
  datedSectionHeading: string;
  datedSectionSubtitle: string;
  nyeBadge: string;
  datedBadge: string;
  singlePassCta: string;
  openEventCta: string;
  bookWaShortCta: string;
  emptyState: string;
}

type Props = {
  locale: string;
  nyeCards: readonly AlpineEventCardViewModel[];
  datedCards: readonly AlpineEventCardViewModel[];
  labels: AlpineWinterExplorerLabels;
};

export default function AlpineWinterExplorer({
  locale,
  nyeCards,
  datedCards,
  labels,
}: Props) {
  const [activeCluster, setActiveCluster] = useState<AlpineClusterKey>('all');
  const [clientNowMs, setClientNowMs] = useState<number | null>(null);

  useEffect(() => {
    setClientNowMs(Date.now());
    const timer = window.setInterval(() => {
      setClientNowMs(Date.now());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const liveNyeCards = useMemo(
    () => (clientNowMs === null ? nyeCards : nyeCards.filter((c) => c.endMs > clientNowMs)),
    [nyeCards, clientNowMs],
  );

  const liveDatedCards = useMemo(
    () => (clientNowMs === null ? datedCards : datedCards.filter((c) => c.endMs > clientNowMs)),
    [datedCards, clientNowMs],
  );

  const counts = useMemo(() => {
    const allItems = [...liveNyeCards, ...liveDatedCards];
    const countFor = (c: Exclude<AlpineClusterKey, 'all'>) =>
      allItems.filter((item) => item.cluster === c).length;
    return {
      all: allItems.length,
      courmayeur: countFor('courmayeur'),
      campiglio: countFor('campiglio'),
      'cortina-cervinia': countFor('cortina-cervinia'),
      valtellina: countFor('valtellina'),
    };
  }, [liveNyeCards, liveDatedCards]);

  const filteredNye = useMemo(
    () =>
      activeCluster === 'all'
        ? liveNyeCards
        : liveNyeCards.filter((c) => c.cluster === activeCluster),
    [activeCluster, liveNyeCards],
  );

  const filteredDated = useMemo(
    () =>
      activeCluster === 'all'
        ? liveDatedCards
        : liveDatedCards.filter((c) => c.cluster === activeCluster),
    [activeCluster, liveDatedCards],
  );

  const datedRangeBadge = useMemo(() => {
    if (filteredDated.length === 0) return '';
    const effectiveStarts = filteredDated.map((c) =>
      clientNowMs !== null ? Math.max(c.startMs, clientNowMs) : c.startMs,
    );
    const minMs = Math.min(...effectiveStarts);
    const maxMs = Math.max(...filteredDated.map((c) => c.endMs));
    const firstDot = formatDotDateRome(minMs);
    const lastDot = formatDotDateRome(maxMs);
    return firstDot === lastDot ? firstDot : `${firstDot} - ${lastDot}`;
  }, [filteredDated, clientNowMs]);

  const filterButtons: Array<{ key: AlpineClusterKey; label: string; count: number }> = [
    { key: 'all', label: labels.filterAll, count: counts.all },
    { key: 'courmayeur', label: labels.filterCourmayeur, count: counts.courmayeur },
    { key: 'campiglio', label: labels.filterCampiglio, count: counts.campiglio },
    { key: 'cortina-cervinia', label: labels.filterCortinaCervinia, count: counts['cortina-cervinia'] },
    { key: 'valtellina', label: labels.filterValtellina, count: counts.valtellina },
  ];

  const renderCard = (card: AlpineEventCardViewModel, idx: number) => (
    <article
      key={card.id}
      data-event-card={card.id}
      data-event-end-ms={card.endMs}
      data-no-lightbox="true"
      className="flex flex-col justify-between overflow-hidden border border-[#F6F1E7]/16 bg-[#0B0A09] text-[#F6F1E7]"
    >
      <div>
        <Link
          href={card.href}
          locale={locale}
          prefetch={false}
          data-no-lightbox="true"
          className="relative block aspect-[4/5] w-full overflow-hidden border-b border-[#F6F1E7]/14 bg-[#050505]"
          aria-label={card.title}
        >
          <Image
            src={toCardPoster4x5(card.posterSrc)}
            alt={card.title}
            width={1080}
            height={1350}
            quality={92}
            loading={idx < 3 ? 'eager' : 'lazy'}
            sizes="(max-width: 768px) 80vw, 360px"
            className="h-full w-full object-cover"
          />
        </Link>

        <div className="space-y-2.5 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 bg-[#EAE3D5] px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#050505]">
              <Mountain className="h-3 w-3" />
              {card.kind === 'nye' ? labels.nyeBadge : labels.datedBadge}
            </span>
            <span className="font-display text-lg font-bold tabular-nums text-[#F6F1E7]">
              {card.priceBadge}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#EAE3D5]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3 shrink-0" />
              {card.city} ({card.province}) · {card.altitudeBadge}
            </span>
          </div>

          <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C2B9AA]">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#EAE3D5]" />
            <span>{card.whenLabel}</span>
          </p>

          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#EAE3D5]">
            {card.venueName}
          </p>

          <h3 className="font-serif text-xl font-normal leading-snug text-[#F6F1E7]">
            <Link href={card.href} locale={locale} prefetch={false} className="hover:text-[#EAE3D5] hover:underline">
              {card.title}
            </Link>
          </h3>

          <p className="line-clamp-3 font-sans text-xs leading-relaxed text-[#C2B9AA]">
            {card.summary}
          </p>

          <p className="border-t border-[#F6F1E7]/12 pt-2 font-mono text-[11px] text-[#EAE3D5]/90 line-clamp-1">
            {card.genresLabel}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-[#F6F1E7]/12 p-4 pt-3 sm:px-5">
        <Link
          href={card.href}
          locale={locale}
          prefetch={false}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 bg-[#EAE3D5] px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#050505] transition-colors hover:bg-white"
        >
          <span>{labels.openEventCta}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <a
          href={card.waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 bg-[#25D366] px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#050505] transition-colors hover:bg-[#2EE472]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>{labels.bookWaShortCta}</span>
        </a>
      </div>
    </article>
  );

  return (
    <div className="space-y-12" data-alpine-winter-explorer data-no-lightbox="true">
      {/* Destination Filter Bar */}
      <div className="space-y-3 border border-[#F6F1E7]/15 bg-[#141311] p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {filterButtons.map((btn) => {
              const isActive = activeCluster === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setActiveCluster(btn.key)}
                  className={`inline-flex min-h-[44px] items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-[#EAE3D5] text-[#050505]'
                      : 'border border-[#F6F1E7]/20 bg-[#050505] text-[#F6F1E7] hover:border-[#EAE3D5]'
                  }`}
                >
                  <span>{btn.label}</span>
                  <span className="font-mono text-[11px] opacity-85">({btn.count})</span>
                </button>
              );
            })}
          </div>

          <Link
            href="/single-pass?tab=alpine"
            locale={locale}
            className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#25D366] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#050505] transition-colors hover:bg-[#2EE472]"
          >
            <span>{labels.singlePassCta}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <p className="font-mono text-xs text-[#C2B9AA]">
          {filteredNye.length + filteredDated.length} {labels.countSuffix}
        </p>
      </div>

      {/* Band 1: 9 Open Alpine New Year's Eve 2027 Events */}
      {filteredNye.length > 0 && (
        <section id="capodanno-alpi-2027" className="scroll-mt-24 space-y-4">
          <div className="max-w-4xl space-y-1.5">
            <span className="inline-block bg-[#EAE3D5] px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#050505]">
              31.12.2026 · {labels.nyeBadge} ({filteredNye.length})
            </span>
            <h2 className="font-serif text-2xl font-normal text-[#F6F1E7] sm:text-4xl">
              {labels.nyeSectionHeading}
            </h2>
            <p className="font-sans text-sm text-[#C2B9AA] sm:text-base">
              {labels.nyeSectionSubtitle}
            </p>
          </div>

          <HumanEventCarousel
            locale={locale}
            ariaLabel={labels.nyeSectionHeading}
            resetKey={`alpine-nye-${activeCluster}`}
          >
            {filteredNye.map((card, idx) => renderCard(card, idx))}
          </HumanEventCarousel>
        </section>
      )}

      {/* Band 2: Upcoming Dated December & January Winter Nights */}
      {filteredDated.length > 0 && (
        <section id="calendario-dicembre-gennaio" className="scroll-mt-24 space-y-4">
          <div className="max-w-4xl space-y-1.5">
            <span className="inline-block border border-[#EAE3D5]/40 bg-[#141311] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#EAE3D5]">
              {datedRangeBadge ? `${datedRangeBadge} · ` : ''}{labels.datedBadge} ({filteredDated.length})
            </span>
            <h2 className="font-serif text-2xl font-normal text-[#F6F1E7] sm:text-4xl">
              {labels.datedSectionHeading}
            </h2>
            <p className="font-sans text-sm text-[#C2B9AA] sm:text-base">
              {labels.datedSectionSubtitle}
            </p>
          </div>

          <HumanEventCarousel
            locale={locale}
            ariaLabel={labels.datedSectionHeading}
            resetKey={`alpine-dated-${activeCluster}`}
          >
            {filteredDated.map((card, idx) => renderCard(card, idx))}
          </HumanEventCarousel>
        </section>
      )}

      {filteredNye.length === 0 && filteredDated.length === 0 && (
        <div className="border border-[#F6F1E7]/15 bg-[#141311] p-8 text-center font-sans text-sm text-[#C2B9AA]">
          {labels.emptyState}
        </div>
      )}
    </div>
  );
}
