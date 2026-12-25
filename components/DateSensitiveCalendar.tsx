'use client';

import { getSpecialEventLabel35 } from '@/lib/specialEvents/label35';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from '@/components/LocalizedLink';
import { Calendar, CheckCircle2, Clock3, MapPin } from 'lucide-react';
import type { DateSensitiveEventPresentation } from '@/lib/dateSensitiveInventory';
import {
  getDateSensitiveEvents,
  getVenuePriorityRank,
  millisecondsUntilNextDateSensitiveChange,
  romeDayKeyAt,
  type DateSensitiveMode,
} from '@/lib/dateSensitiveView';
import { getConciergeBookingUrl } from '@/lib/conciergeBooking';
import type { CalendarControlsCopy } from '@/lib/calendarControlsCopy';
import { getChrome } from '@/lib/i18n/chrome';
import { getScarcityAndChatCopy } from '@/lib/i18n/scarcityAndChatCopy';
import { getHumanCarouselCopy } from '@/lib/i18n/humanCarouselCopy35';
import { toCardPoster4x5 } from '@/lib/cardPoster4x5';
import { HumanEventCarousel } from '@/components/HumanEventCarousel';

export type DateSensitiveCalendarCopy = {
  verified: string;
  empty: string;
  viewEvent: string;
  scrollLeft: string;
  scrollRight: string;
};

type Props = {
  events: readonly DateSensitiveEventPresentation[];
  initialNow: string;
  mode: DateSensitiveMode;
  localeTag: string;
  localePrefix: string;
  copy: DateSensitiveCalendarCopy;
  schemaName: string;
  emptyHref?: string;
  emptyLinkLabel?: string;
  prioritizeFirstImage?: boolean;
  variant?: 'standard' | 'gallery';
  bookingLocale?: string;
  groupByDay?: boolean;
  dateControls?: CalendarControlsCopy;
};

function DateSensitiveCard({
  event,
  localePrefix,
  viewEvent,
  verified,
  prioritizeImage,
}: {
  event: DateSensitiveEventPresentation;
  localePrefix: string;
  viewEvent: string;
  verified: string;
  prioritizeImage: boolean;
}) {
  const time = event.labels.time;
  const price = event.labels.price;

  return (
    <li className="h-full min-w-0" data-date-sensitive-event-id={event.id}>
      <Link
        href={`${localePrefix}/events/${event.slug}`}
        prefetch={false}
        className="group flex h-full flex-col border border-[#F6F1E7]/14 bg-[#0B0A09] p-5 transition-colors hover:border-[#EAE3D5] hover:bg-[#141311] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] motion-reduce:transition-none"
      >
        <span className="relative block aspect-[4/5] w-full shrink-0 overflow-hidden border border-[#F6F1E7]/14 bg-[#050505]" aria-hidden="true">
          <Image
            src={toCardPoster4x5(event.image)}
            alt={event.title}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 40vw"
            quality={92}
            priority={prioritizeImage}
            fetchPriority={prioritizeImage ? 'high' : undefined}
            loading={prioritizeImage ? undefined : 'lazy'}
            className="object-cover transition-opacity duration-300 group-hover:opacity-90 motion-reduce:transition-none"
          />
        </span>
        <span className="flex min-w-0 flex-1 flex-col pt-4">
          <span className="block font-display text-lg font-bold leading-snug text-[#F6F1E7] transition-colors group-hover:text-[#F6F1E7] sm:text-2xl">{event.title}</span>
          <time dateTime={event.dateISO} className="mt-2 flex items-start gap-2 font-sans tabular-nums text-[13px] font-semibold uppercase tracking-[0.04em] text-[#C2B9AA]">
            <Clock3 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{event.labels.dayHeading} · {time}</span>
          </time>
          <span className="mt-2 flex items-start gap-1.5 font-sans text-base leading-relaxed text-[#C2B9AA]">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F6F1E7]" aria-hidden="true" />
            <span>{event.venueName}</span>
          </span>
          {price ? <span className="mt-1.5 block font-sans tabular-nums text-[13px] uppercase tracking-[0.04em] tabular-nums text-[#C2B9AA]" data-date-sensitive-price>{price}</span> : null}
          <span className="mt-auto flex flex-col items-start gap-2 border-t border-[#F6F1E7]/14 pt-4">
            <span className="flex items-start gap-1.5 font-sans tabular-nums text-[13px] font-medium uppercase leading-snug tracking-[0.04em] text-[#F6F1E7]" data-date-sensitive-status>
              <CheckCircle2 className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{verified}</span>
            </span>
            <span className="font-sans tabular-nums text-[13px] font-semibold uppercase tracking-[0.2em] text-[#F6F1E7] group-hover:text-[#F6F1E7]" data-date-sensitive-cta>{viewEvent} <span aria-hidden="true">↗</span></span>
          </span>
        </span>
      </Link>
    </li>
  );
}

function DateSensitiveGalleryCard({
  event,
  localePrefix,
  viewEvent,
  bookingLocale,
  prioritizeImage,
  fullPoster = false,
}: {
  fullPoster?: boolean;
  event: DateSensitiveEventPresentation;
  localePrefix: string;
  viewEvent: string;
  bookingLocale: string;
  prioritizeImage: boolean;
}) {
  const dateLabel = `${event.labels.dayHeading} · ${event.labels.time}`;
  const detailHref = `${localePrefix}/events/${event.slug}`;
  const scarcity = getScarcityAndChatCopy(bookingLocale);
  const noPrefetch = false;

  return (
    <li className="h-full min-w-0" data-date-sensitive-event-id={event.id}>
      <article className="group flex h-full flex-col overflow-hidden border border-[#F6F1E7]/14 bg-[#0B0A09] transition-colors hover:border-[#EAE3D5]">
        <Link
          href={detailHref}
          prefetch={noPrefetch}
          className="block flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#25D366]"
          data-date-sensitive-detail-cta
        >
          <span className="relative block aspect-[4/5] border-b border-[#F6F1E7]/14 bg-[#050505]" aria-hidden={fullPoster ? undefined : true}>
            <Image
              src={toCardPoster4x5(event.image)}
              alt={event.title}
              title={fullPoster ? event.title : undefined}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 40vw"
              quality={92}
              priority={prioritizeImage}
              fetchPriority={prioritizeImage ? 'high' : undefined}
              loading={prioritizeImage ? undefined : 'lazy'}
              className="object-cover"
            />
          </span>
          <span className="block p-6 pb-4">
            {event.isSpecial ? (
              <span
                className="mb-2.5 mr-2 inline-flex border border-[#D4AF37] bg-[#D4AF37] px-3 py-1 font-sans tabular-nums text-[13px] font-bold uppercase tracking-[0.04em] text-[#050505]"
                data-special-event-badge
              >
                ★ {getSpecialEventLabel35(bookingLocale).badge}
              </span>
            ) : null}
            <span
              className="mb-2.5 inline-flex border border-white/35 bg-[#050505]/92 px-3 py-1 font-sans tabular-nums text-[13px] font-bold uppercase tracking-[0.04em] text-[#F6F1E7]"
              data-selling-fast-badge
              data-almost-sold-out-badge
            >
              {event.soldOutLabel ?? scarcity.almostSoldOutBadge}
            </span>
            <h3 className="font-display text-lg font-bold leading-snug text-[#F6F1E7] transition-colors group-hover:text-[#F6F1E7] sm:text-2xl">{event.title}</h3>
            <time dateTime={event.dateISO} className="mt-2 block font-sans tabular-nums text-[13px] font-semibold uppercase tracking-[0.04em] text-[#C2B9AA]">{dateLabel}</time>
            <span className="mt-2 flex items-start gap-1.5 font-sans text-base leading-relaxed text-[#C2B9AA]">
              <MapPin className="mt-1 h-3.5 w-3.5 shrink-0 text-[#F6F1E7]" aria-hidden="true" />
              <span>{event.venueName}</span>
            </span>
            {event.labels.price ? <span className="mt-2 block font-sans tabular-nums text-[13px] uppercase tracking-[0.04em] text-[#C2B9AA]" data-date-sensitive-price>{event.labels.price}</span> : null}
          </span>
        </Link>
        <div className="grid grid-cols-1 gap-2.5 border-t border-[#F6F1E7]/14 px-6 py-4">
          <Link
            href={detailHref}
            prefetch={noPrefetch}
            className="inline-flex min-h-[44px] items-center justify-center bg-[#25D366] px-4 py-2.5 text-center font-sans tabular-nums text-sm font-bold text-[#050505] transition-colors hover:bg-[#EAE3D5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
            data-date-sensitive-cta
          >
            {scarcity.openEventCardCta}
          </Link>
        </div>
      </article>
    </li>
  );
}

export default function DateSensitiveCalendar({
  events,
  initialNow,
  mode,
  localePrefix,
  localeTag,
  copy,
  schemaName,
  emptyHref,
  emptyLinkLabel,
  prioritizeFirstImage = false,
  variant = 'standard',
  bookingLocale = 'en',
  groupByDay = false,
  dateControls,
}: Props) {
  const [now, setNow] = useState(() => new Date(initialNow));
  const timer = useRef<number | null>(null);

  const refreshNow = useCallback(() => {
    setNow(new Date());
  }, []);

  useEffect(() => {
    const schedule = () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        refreshNow();
        schedule();
      }, Math.min(millisecondsUntilNextDateSensitiveChange(events, new Date()), 60 * 60 * 1000));
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') refreshNow();
    };

    // Defer the first real-clock read until after hydration. The server keeps
    // rendering initialNow, while a cached document corrects itself on mount.
    timer.current = window.setTimeout(() => {
      refreshNow();
      schedule();
    }, 0);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [events, refreshNow]);

  const available = useMemo(() => {
    const selected = getDateSensitiveEvents(events, mode, now);
    const deduped = groupByDay
      ? selected.filter((event, index) => selected.findIndex(candidate => candidate.id === event.id) === index)
      : selected;
    if (mode === 'past') return deduped;
    const monthNum = now.getMonth() + 1;
    const isWinter = monthNum < 5 || monthNum > 9;
    if (!isWinter) return deduped;
    return deduped.filter(event => {
      const hay = `${event.id} ${event.slug} ${event.venueId || ''} ${event.venueName}`.toLowerCase();
      if (!hay.includes('aria')) return true;
      return hay.includes('capodanno') || hay.includes('12-31');
    });
  }, [events, mode, now, groupByDay]);
  const [requestedMonth, setRequestedMonth] = useState('');
  const [requestedDay, setRequestedDay] = useState('');
  const months = [...new Set(available.map(event => romeDayKeyAt(new Date(event.dateISO)).slice(0, 7)))];
  const month = dateControls && months.includes(requestedMonth) ? requestedMonth : '';
  const days = [...new Set(available.map(event => romeDayKeyAt(new Date(event.dateISO))))].filter(day => !month || day.startsWith(month));
  const day = dateControls && days.includes(requestedDay) ? requestedDay : '';
  const visible = useMemo(() => available.filter(event => {
    const eventDay = romeDayKeyAt(new Date(event.dateISO));
    return (!month || eventDay.startsWith(month)) && (!day || eventDay === day);
  }), [available, month, day]);
  const dateFormatter = new Intl.DateTimeFormat(localeTag, { timeZone: 'Europe/Rome', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const shortDateFormatter = new Intl.DateTimeFormat(localeTag, { timeZone: 'Europe/Rome', weekday: 'short', day: 'numeric', month: 'short' });
  const monthFormatter = new Intl.DateTimeFormat(localeTag, { timeZone: 'Europe/Rome', month: 'long', year: 'numeric' });
  const langKey = localeTag.toLowerCase().split('-')[0];
  const carouselCopy = getHumanCarouselCopy(langKey);
  const featuredLabelByLang: Record<string, string> = {
    en: 'Featured Nights', it: 'Serate in Programma', es: 'Noches Destacadas', fr: 'Soirées à l’Affiche',
    de: 'Kommende Clubnächte', pt: 'Noites em Destaque', nl: 'Uitgelichte Avonden', ru: 'Ближайшие Вечеринки',
    tr: 'Öne Çıkan Geceler', zh: '精选派对日程', ar: 'السهرات المميزة', bg: 'Избрани Вечери',
    hr: 'Istaknute Večeri', cs: 'Vybrané Večery', da: 'Udvalgte Aftener', et: 'Valitud Peod',
    fi: 'Valikoidut Illat', el: 'Επιλεγμένες Βραδιές', hu: 'Kiemelt Estek', ga: 'Oícheanta Roghnaithe',
    lv: 'Izvēlētie Vakari', lt: 'Rinktiniai Vakarai', mt: 'Serati Magħżula', pl: 'Polecane Wieczory',
    ro: 'Seri Recomandate', sk: 'Vybrané Večery', sl: 'Izbrani Večeri', sv: 'Utvalda Kvällar',
    no: 'Utvalgte Kvelder', is: 'Valin Kvöld', uk: 'Обрані Вечірки', sq: 'Mbrëmjet e Përzgjedhura',
    sr: 'Издвојене Вечери', bs: 'Izdvojene Večeri', mk: 'Издвоени Вечери',
  };
  const featuredSuffix = featuredLabelByLang[langKey] || featuredLabelByLang.en;
  const specialVisible = visible
    .filter(event => event.isSpecial)
    .sort((a, b) => Date.parse(a.dateISO) - Date.parse(b.dateISO) || a.id.localeCompare(b.id));
  const specialGroups: Array<{ key: string; label: string; isDay: boolean; events: DateSensitiveEventPresentation[] }> =
    specialVisible.length > 0
      ? [{ key: 'special-events', label: `★ ${getSpecialEventLabel35(langKey).group}`, isDay: false, events: specialVisible }]
      : [];
  const priorityGroups: Array<{ key: string; label: string; isDay: boolean; events: DateSensitiveEventPresentation[] }> = [
    { venueId: 'v-justme', label: `1. Just Me Milano (Torre Branca) · ${featuredSuffix}` },
    { venueId: 'v-pineta', label: `2. Pineta Club Milano · ${featuredSuffix}` },
    { venueId: 'v-aria', label: `3. Aria Club Milano · ${featuredSuffix}` },
    { venueId: 'v-55milano', label: `4. 55 Milano · ${featuredSuffix}` },
    { venueId: 'v-voya', label: `5. Voya Rooftop Milano · ${featuredSuffix}` },
    { venueId: 'v-repvblic', label: `6. Repvblic Milano · ${featuredSuffix}` },
  ].flatMap(({ venueId, label }) => {
    const venueEvents = visible
      .filter(event => !event.isSpecial)
      .filter(event => getVenuePriorityRank(event.venueId || event.venueName) === getVenuePriorityRank(venueId))
      .sort((a, b) => Date.parse(a.dateISO) - Date.parse(b.dateISO) || a.id.localeCompare(b.id));
    return venueEvents.length > 0 ? [{ key: `priority-${venueId}`, label, isDay: false, events: venueEvents }] : [];
  });
  const soldOutVisible = visible.filter(event => event.soldOutLabel && !event.isSpecial);
  const soldOutGroups: Array<{ key: string; label: string; isDay: boolean; events: DateSensitiveEventPresentation[] }> =
    soldOutVisible.length > 0
      ? [{ key: 'sold-out', label: soldOutVisible[0].soldOutLabel || '', isDay: false, events: soldOutVisible }]
      : [];
  const nonPriorityVisible = visible
    .filter(event => !event.isSpecial && !event.soldOutLabel)
    .filter(event => getVenuePriorityRank(event.venueId || event.venueName) > 5)
    .sort((a, b) => Date.parse(a.dateISO) - Date.parse(b.dateISO) || a.id.localeCompare(b.id));
  const consolidatedOtherGroups: Array<{ key: string; label: string; isDay: boolean; events: DateSensitiveEventPresentation[] }> = (() => {
    if (nonPriorityVisible.length === 0) return [];
    if (day) {
      return [{
        key: day,
        label: dateFormatter.format(new Date(`${day}T12:00:00Z`)),
        isDay: true,
        events: nonPriorityVisible,
      }];
    }
    if (month) {
      return [{
        key: `month-${month}`,
        label: monthFormatter.format(new Date(`${month}-01T12:00:00Z`)),
        isDay: false,
        events: nonPriorityVisible,
      }];
    }
    const horizonMs = now.getTime() + 7 * 24 * 60 * 60 * 1000;
    const withinWeek = nonPriorityVisible.filter(ev => Date.parse(ev.dateISO) <= horizonMs);
    const laterDates = nonPriorityVisible.filter(ev => Date.parse(ev.dateISO) > horizonMs);
    const bands: Array<{ key: string; label: string; isDay: boolean; events: DateSensitiveEventPresentation[] }> = [];
    if (withinWeek.length > 0) {
      bands.push({ key: 'curated-this-week', label: carouselCopy.thisWeekTitle, isDay: false, events: withinWeek });
    }
    if (laterDates.length > 0) {
      bands.push({ key: 'curated-upcoming-dates', label: carouselCopy.upcomingDatesTitle, isDay: false, events: laterDates });
    }
    return bands;
  })();
  const groups = [...specialGroups, ...priorityGroups, ...consolidatedOtherGroups, ...soldOutGroups];
  const gallery = variant === 'gallery';
  const noPrefetch = false;
  const schema = useMemo(() => JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: schemaName,
    numberOfItems: visible.length,
    itemListElement: visible.map((event, position) => ({
      '@type': 'ListItem', position: position + 1, name: event.title,
      url: `https://nightlifemilan.com${localePrefix}/events/${event.slug}`,
    })),
  }), [localePrefix, schemaName, visible]);

  const emptyResults = gallery ? (
    <div className="flex min-h-56 flex-col justify-center border border-[#F6F1E7]/14 bg-[#0B0A09] px-6 py-10 text-center">
      <Calendar className="mx-auto mb-4 h-10 w-10 text-[#F6F1E7]/40" aria-hidden="true" />
      <p className="font-display text-2xl text-[#C2B9AA]">{copy.empty}</p>
      {emptyHref && emptyLinkLabel ? <Link href={emptyHref} prefetch={noPrefetch} className="mt-6 inline-flex self-center border border-[#EAE3D5]/45 bg-[#141311] px-7 py-3.5 font-sans tabular-nums text-[13px] uppercase tracking-[0.2em] text-[#F6F1E7] transition-colors hover:bg-[#EAE3D5] hover:text-[#050505]">{emptyLinkLabel}</Link> : null}
    </div>
  ) : (
    <div className="flex min-h-56 flex-col justify-center border border-[#F6F1E7]/14 bg-[#0B0A09] px-6 py-10 text-center">
      <Calendar className="mx-auto mb-4 h-10 w-10 text-[#F6F1E7]/40" aria-hidden="true" />
      <p className="font-display text-2xl text-[#C2B9AA]">{copy.empty}</p>
      {emptyHref && emptyLinkLabel ? <Link href={emptyHref} prefetch={false} className="mt-6 inline-flex self-center border border-[#EAE3D5]/45 bg-[#141311] px-7 py-3.5 font-sans tabular-nums text-[13px] uppercase tracking-[0.2em] text-[#F6F1E7] transition-colors hover:bg-[#EAE3D5] hover:text-[#050505]">{emptyLinkLabel}</Link> : null}
    </div>
  );

  const results = visible.length === 0 ? emptyResults : groupByDay ? (
    <div className="space-y-16">
      {groups.map(group => <section key={group.key} data-date-sensitive-day={group.key}>
        <h2 className="mb-4 border-b border-[#F6F1E7]/14 pb-3 font-display text-2xl italic text-[#F6F1E7] sm:text-3xl">
          {group.isDay ? <time dateTime={group.key}>{group.label}</time> : <span>{group.label}</span>}
        </h2>
        <HumanEventCarousel
          as="ol"
          locale={langKey}
          ariaLabel={group.label}
          resetKey={`${group.key}-${month}-${day}`}
          trackDataAttributes={{ 'data-date-sensitive-track': 'true' }}
        >
          {group.events.map(event => <DateSensitiveGalleryCard key={event.id} event={event} localePrefix={localePrefix} viewEvent={copy.viewEvent} bookingLocale={bookingLocale} fullPoster prioritizeImage={prioritizeFirstImage && event.id === visible[0]?.id} />)}
        </HumanEventCarousel>
      </section>)}
    </div>
  ) : (
    <HumanEventCarousel
      as="ol"
      locale={langKey}
      ariaLabel={schemaName}
      resetKey={`${mode}-${month}-${day}`}
      trackDataAttributes={{ 'data-date-sensitive-track': 'true' }}
    >
      {visible.map((event, eventIndex) => gallery
        ? <DateSensitiveGalleryCard key={`date-sensitive-event-${eventIndex}`} event={event} localePrefix={localePrefix} viewEvent={copy.viewEvent} bookingLocale={bookingLocale} prioritizeImage={prioritizeFirstImage && eventIndex === 0} />
        : <DateSensitiveCard key={`date-sensitive-event-${eventIndex}`} event={event} localePrefix={localePrefix} viewEvent={copy.viewEvent} verified={copy.verified} prioritizeImage={prioritizeFirstImage && eventIndex === 0} />)}
    </HumanEventCarousel>
  );

  return (
    <div data-date-sensitive-calendar data-date-sensitive-mode={mode} data-rome-day={romeDayKeyAt(now)}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      {!gallery ? <div className="mb-4">
        <p className="min-h-5 font-sans text-[13px] font-semibold uppercase tracking-[0.04em] text-[#C2B9AA]" aria-live="polite" data-date-sensitive-count={visible.length}>
          {visible.length > 0 ? `${visible.length} · ${copy.verified}` : copy.empty}
        </p>
      </div> : null}
      {dateControls && <div className="mb-10 border border-[#F6F1E7]/14 bg-[#0B0A09] p-5 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-2 font-sans text-[13px] font-bold uppercase tracking-[0.04em] text-[#F6F1E7]">{dateControls.month}
            <select className="min-h-12 w-full border border-[#EAE3D5]/24 bg-[#050505] p-3 font-sans text-base text-[#F6F1E7] focus-visible:outline-[#FFFFFF]" value={month} onChange={event => { setRequestedMonth(event.currentTarget.value); setRequestedDay(''); }}>
              <option value="">{dateControls.allMonths}</option>
              {months.map(key => <option key={key} value={key}>{monthFormatter.format(new Date(`${key}-01T12:00:00Z`))}</option>)}
            </select>
          </label>
          <label className="flex flex-col gap-2 font-sans text-[13px] font-bold uppercase tracking-[0.04em] text-[#F6F1E7]">{dateControls.date}
            <select className="min-h-12 w-full border border-[#EAE3D5]/24 bg-[#050505] p-3 font-sans text-base text-[#F6F1E7] focus-visible:outline-[#FFFFFF]" value={day} onChange={event => setRequestedDay(event.currentTarget.value)}>
              <option value="">{dateControls.allDates}</option>
              {days.map(key => <option key={key} value={key}>{dateFormatter.format(new Date(`${key}T12:00:00Z`))}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={dateControls.date}>
          {days.slice(0, 7).map(key => <button key={key} type="button" aria-label={dateFormatter.format(new Date(`${key}T12:00:00Z`))} aria-pressed={day === key} onClick={() => setRequestedDay(day === key ? '' : key)} className="nlm-pressable min-h-11 border border-[#EAE3D5]/35 bg-[#141311] px-4 py-2 font-sans text-[13px] font-bold uppercase tracking-[0.04em] text-[#F6F1E7] transition-colors hover:border-[#EAE3D5] aria-pressed:bg-[#F6F1E7] aria-pressed:text-[#050505] focus-visible:outline-[#FFFFFF]">{shortDateFormatter.format(new Date(`${key}T12:00:00Z`))}</button>)}
        </div>
      </div>}
      <div aria-live="polite" data-date-sensitive-results>{results}</div>
    </div>
  );
}

