import { isSoldOutBadgeNye } from '@/lib/capodanno/soldOutPricesVisibleNye';
import { getWords35 } from '@/lib/capodanno/capodannoUi35';
import Image from 'next/image';
import { ArrowRight, Car, MessageCircle, Sparkles } from 'lucide-react';
import Link from '@/components/LocalizedLink';
import { HumanEventCarousel } from '@/components/HumanEventCarousel';
import { getBrianzaWeekendCopy35 } from '@/lib/brianza/weekendCopy35';
import {
  formatCapodannoHours35,
  formatCapodannoPriceBadge35,
  getCapodannoLocalizedEventContent,
} from '@/lib/capodanno/i18n';
import { capodannoEventPath } from '@/lib/capodanno/routes';
import { CAPODANNO_BRIANZA_HEAD_SLUGS, getCapodannoEventBySlug } from '@/lib/capodannoEvents';
import { toCardPoster4x5 } from '@/lib/cardPoster4x5';
import { getConciergeBookingUrl } from '@/lib/conciergeBooking';
import { localePrefix } from '@/lib/i18n/locales';

export default function BrianzaWeekendCarouselSection({ locale }: { locale: string }) {
  const copy = getBrianzaWeekendCopy35(locale);
  const lp = localePrefix(locale);
  const pagePath = `${lp}/events`;

  const openBrianzaEvents = CAPODANNO_BRIANZA_HEAD_SLUGS.map((slug) =>
    getCapodannoEventBySlug(slug),
  ).filter((ev): ev is NonNullable<typeof ev> => Boolean(ev && !ev.closedForNye && !ev.soldOutForNye))
    .toSorted((a, b) => Number(isSoldOutBadgeNye(a.slug)) - Number(isSoldOutBadgeNye(b.slug)));

  return (
    <section
      id="weekend-monza-brianza"
      data-no-lightbox="true"
      className="scroll-mt-24 border-b border-[#F6F1E7]/14 bg-[#0B0A09] text-[#F6F1E7]"
    >
      <div className="mx-auto max-w-[1440px] space-y-10 border-x border-[#F6F1E7]/14 px-5 py-16 sm:px-14">
        <div className="max-w-4xl space-y-3">
          <span className="inline-flex items-center gap-1.5 border border-[#EAE3D5]/35 bg-[#141311] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#EAE3D5]">
            <Car className="h-3.5 w-3.5" />
            {copy.eyebrow}
          </span>
          <h2 className="font-serif text-3xl font-normal text-[#F6F1E7] sm:text-5xl">
            {copy.heading}
          </h2>
          <p className="font-sans text-base leading-relaxed text-[#C2B9AA]">{copy.subtitle}</p>
        </div>

        {/* 3-Club Weekend Show Dinner Comparison Strip */}
        <div className="space-y-4">
          <h3 className="font-serif text-xl text-[#EAE3D5] sm:text-2xl">
            {copy.showDinnerHeading}
          </h3>
          <div className="flex flex-col gap-4 lg:flex-row">
            {copy.clubs.map((club) => {
              const clubWa = getConciergeBookingUrl(
                locale,
                `${club.name} · Show Dinner 30€ / Tavolo Weekend`,
                pagePath,
              );
              return (
                <div
                  key={club.name}
                  className="flex flex-1 flex-col justify-between border border-[#F6F1E7]/16 bg-[#141311] p-5"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#25D366]">
                      <Sparkles className="h-3.5 w-3.5 shrink-0" />
                      <span>SHOW DINNER 30 € · -15% ENTRO 23:30</span>
                    </div>
                    <h4 className="font-serif text-xl font-semibold text-[#F6F1E7]">
                      {club.name}
                    </h4>
                    <p className="font-mono text-xs text-[#EAE3D5]">{club.cityExit}</p>
                    <p className="font-sans text-xs leading-relaxed text-[#C2B9AA]">
                      {club.dinnerFormula}
                    </p>
                    <p className="font-sans text-xs font-semibold text-[#EAE3D5]">
                      {club.earlyBottleBenefit}
                    </p>
                    <p className="border-t border-[#F6F1E7]/12 pt-2 font-mono text-[11px] text-[#C2B9AA]">
                      {club.tableTier}
                    </p>
                  </div>
                  <a
                    href={clubWa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#25D366] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#050505] transition-colors hover:bg-[#2EE472]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{copy.bookWaCta}</span>
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        {/* 6 Active Open Monza/Brianza & North-East NYE Cards in Horizontal Human Carousel */}
        {openBrianzaEvents.length > 0 && (
          <div className="space-y-4">
            <h3 className="font-serif text-xl text-[#F6F1E7] sm:text-2xl">
              {copy.carouselHeading}
            </h3>
            <HumanEventCarousel
              locale={locale}
              ariaLabel={copy.carouselHeading}
              resetKey={`brianza-nye-${locale}`}
            >
              {openBrianzaEvents.map((ev, idx) => {
                const locEv = getCapodannoLocalizedEventContent(ev, locale);
                const href = capodannoEventPath(ev.slug, locale);
                const waHref = getConciergeBookingUrl(
                  locale,
                  `${ev.venueName} · Capodanno 2027`,
                  pagePath,
                );
                return (
                  <article
                    key={ev.slug}
                    data-no-lightbox="true"
                    className="flex flex-col justify-between border border-[#F6F1E7]/16 bg-[#050505] p-4 pb-5 text-[#F6F1E7]"
                  >
                    <div>
                      <Link
                        href={href}
                        locale={locale}
                        prefetch={false}
                        data-no-lightbox="true"
                        className="relative block aspect-[4/5] w-full overflow-hidden border border-[#F6F1E7]/14 bg-[#050505]"
                      >
                        <Image
                          src={toCardPoster4x5(ev.image)}
                          alt={locEv.title}
                          width={1080}
                          height={1350}
                          quality={92}
                          loading={idx < 3 ? 'eager' : 'lazy'}
                          sizes="(max-width: 768px) 78vw, 340px"
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="space-y-2 pt-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#EAE3D5]">
                            {ev.city} ({ev.province})
                          </span>
                          <span className="font-display text-xl font-bold tabular-nums text-[#F6F1E7]">
                            {isSoldOutBadgeNye(ev.slug)
                              ? getWords35(locale).soldOutNye2027Badge
                              : formatCapodannoPriceBadge35(ev, locale)}
                          </span>
                        </div>
                        <p className="font-mono text-xs uppercase tracking-wider text-[#C2B9AA]">
                          {ev.venueName} · {formatCapodannoHours35(ev.hours, locale)}
                        </p>
                        <h4 className="font-serif text-lg font-normal leading-snug text-[#F6F1E7]">
                          <Link href={href} locale={locale} prefetch={false} className="hover:underline">
                            {locEv.title}
                          </Link>
                        </h4>
                        <p className="line-clamp-2 font-sans text-xs leading-relaxed text-[#C2B9AA]">
                          {locEv.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <Link
                        href={href}
                        locale={locale}
                        prefetch={false}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1 bg-[#EAE3D5] px-3 py-2 text-xs font-extrabold uppercase tracking-wider text-[#050505] hover:bg-white"
                      >
                        <span>{copy.openEventCta}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center bg-[#25D366] px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#050505] hover:bg-[#2EE472]"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </article>
                );
              })}
            </HumanEventCarousel>
          </div>
        )}
      </div>
    </section>
  );
}
