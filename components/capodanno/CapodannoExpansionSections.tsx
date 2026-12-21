import { isSoldOutPricesVisibleNye, isWhatsAppOnlyReopenedNye } from '@/lib/capodanno/soldOutPricesVisibleNye';
import Image from 'next/image';
import Link from '@/components/LocalizedLink';
import { SITE_CONTACT } from '@/config/contact';
import { getConciergeBookingUrl } from '@/lib/conciergeBooking';
import { capodannoCategoryPath, capodannoEventPath } from '@/lib/capodanno/routes';
import {
  formatCapodannoHours35,
  formatCapodannoPriceBadge35,
  getCapodannoLocalizedEventContent,
  getCapodannoUiCopy,
} from '@/lib/capodanno/i18n';
import { getWords35 } from '@/lib/capodanno/capodannoUi35';
import {
  HONEYMOON_4_TERRITORY_SLUGS,
  PRIORITY_4_NYE_SEGMENTS,
  getExpansionSeed35,
  getPriority4SegmentMeta35,
  type HoneymoonTerritoryKey,
  type Priority4NyeSegmentId,
} from '@/lib/capodanno/expansion4Segments35';
import {
  getCapodannoEventBySlug,
  type CapodannoEventItem,
} from '@/lib/capodannoEvents';
import { getScarcityAndChatCopy } from '@/lib/i18n/scarcityAndChatCopy';
import { toCardPoster4x5 } from '@/lib/cardPoster4x5';
import { getCapodannoCategoryCardPoster4x5 } from '@/lib/siteCardAssets4x5';
import { HumanEventCarousel } from '@/components/HumanEventCarousel';
import BnplPaymentStrip from '@/components/BnplPaymentStrip';

const SITE_URL = 'https://nightlifemilan.com';

export function CapodannoPriorityHeroCard({
  slug,
  locale,
  canonicalPath,
}: {
  slug: Priority4NyeSegmentId;
  locale: string;
  canonicalPath: string;
}) {
  const seed = getExpansionSeed35(locale);
  const meta = getPriority4SegmentMeta35(slug, locale);
  const posterSrc = getCapodannoCategoryCardPoster4x5(slug);

  const highlights =
    slug === 'capodanno-solo-traveler-milano'
      ? [
          { title: seed.soloDoorH3, body: seed.soloDoorBody },
          { title: seed.soloAgeH3, body: seed.soloAgeBody },
          { title: seed.soloPayH3, body: seed.soloPayBody },
        ]
      : slug === 'capodanno-single-milano'
        ? [
            { title: seed.singleDinnerH3, body: seed.singleDinnerBody },
            { title: seed.singleNightH3, body: seed.singleNightBody },
            { title: seed.singleGroupH3, body: seed.singleGroupBody },
          ]
        : slug === 'capodanno-luna-di-miele-milano'
          ? [
              { title: seed.honeyPrivateH3, body: seed.honeyPrivateBody },
              { title: seed.terrMilanTitle, body: seed.terrMilanBody },
              { title: seed.honeyRouteH3, body: seed.honeyRouteBody },
            ]
          : [
              { title: seed.socialFriendsH3, body: seed.socialFriendsBody },
              { title: seed.socialCouplesH3, body: seed.socialCouplesBody },
              { title: seed.socialCostH3, body: seed.socialCostBody },
            ];

  const statusPill =
    slug === 'capodanno-luna-di-miele-milano'
      ? seed.privateTableBadge
      : slug === 'capodanno-social-table-milano'
        ? seed.duoQtyBadge
        : meta.badge;

  return (
    <div
      data-priority4-hero-card={slug}
      className="mt-8 flex flex-col gap-6 border border-[#F6F1E7]/18 bg-[#0B0A09] p-4 sm:p-6 lg:flex-row lg:items-stretch lg:gap-8"
    >
      <div
        data-no-lightbox="true"
        className="relative aspect-[4/5] w-full shrink-0 overflow-hidden border border-[#F6F1E7]/16 bg-[#050505] lg:w-[360px]"
      >
        <Image
          src={posterSrc}
          alt={meta.h1}
          width={1080}
          height={1350}
          priority
          quality={95}
          sizes="(max-width: 1080px) 100vw, 1080px"
          className="h-full w-full object-cover"
        />
        <span className="absolute top-3 left-3 border border-[#F6F1E7]/28 bg-[#050505]/92 px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#25D366]">
          {statusPill}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#25D366]">
            {meta.badge} · {meta.shortLabel}
          </p>
          <p className="mt-2 text-base font-semibold leading-relaxed text-[#EAE3D5]">
            {meta.cardHook}
          </p>
          <div className="mt-4 divide-y divide-[#F6F1E7]/12 border-t border-[#F6F1E7]/14">
            {highlights.map((item) => (
              <div key={item.title} className="py-3">
                <p className="font-serif text-base font-bold text-[#F6F1E7]">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#C2B9AA] sm:text-sm">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#F6F1E7]/14 pt-4">
          <a
            href={
              slug === 'capodanno-luna-di-miele-milano'
                ? '#luna-di-miele-4-territori'
                : '#catalogo-single-pass'
            }
            className="inline-flex min-h-[46px] items-center justify-center bg-[#EAE3D5] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#050505] transition hover:bg-[#F6F1E7]"
          >
            {seed.openHubCta}
          </a>
          <a
            href={getConciergeBookingUrl(locale, meta.h1, `${SITE_URL}${canonicalPath}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center bg-[#25D366] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#050505] transition hover:bg-[#2EE472]"
          >
            WhatsApp {SITE_CONTACT.whatsapp.number}
          </a>
        </div>
      </div>
    </div>
  );
}

export function CapodannoHoneymoonFourTerritories({ locale }: { locale: string }) {
  const seed = getExpansionSeed35(locale);
  const ui = getCapodannoUiCopy(locale);
  const w = getWords35(locale);
  const scarcity = getScarcityAndChatCopy(locale);

  const territories: ReadonlyArray<{
    key: HoneymoonTerritoryKey;
    id: string;
    title: string;
    body: string;
  }> = [
    {
      key: 'milano',
      id: 'luna-di-miele-milano',
      title: seed.terrMilanTitle,
      body: seed.terrMilanBody,
    },
    {
      key: 'montagna',
      id: 'luna-di-miele-montagna',
      title: seed.terrMountainTitle,
      body: seed.terrMountainBody,
    },
    {
      key: 'brescia',
      id: 'luna-di-miele-brescia',
      title: seed.terrBresciaTitle,
      body: seed.terrBresciaBody,
    },
    {
      key: 'bergamo',
      id: 'luna-di-miele-bergamo',
      title: seed.terrBergamoTitle,
      body: seed.terrBergamoBody,
    },
  ];

  return (
    <section
      id="luna-di-miele-4-territori"
      data-honeymoon-four-territories="true"
      className="mt-10 border-t border-[#F6F1E7]/18 pt-8"
    >
      <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#25D366]">
        {seed.honeyBadge} · {seed.privateTableBadge}
      </p>
      <h2 className="mt-1.5 font-display text-2xl font-bold uppercase text-[#F6F1E7] sm:text-4xl">
        {seed.honeyTerritoriesH2}
      </h2>
      <p className="mt-2 max-w-4xl text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
        {seed.honeyTerritoriesSub}
      </p>

      <div className="mt-6">
        <BnplPaymentStrip locale={locale} placement="after-carousel" />
      </div>

      {territories.map((terr) => {
        const items = HONEYMOON_4_TERRITORY_SLUGS[terr.key]
          .map((s) => getCapodannoEventBySlug(s))
          .filter((ev): ev is CapodannoEventItem =>
            Boolean(
              ev &&
                !ev.closedForNye &&
                !ev.soldOutForNye &&
                !isSoldOutPricesVisibleNye(ev.slug) &&
                !isWhatsAppOnlyReopenedNye(ev.slug),
            ),
          );

        if (items.length === 0) return null;

        return (
          <div
            key={terr.key}
            id={terr.id}
            data-honeymoon-territory={terr.key}
            className="mt-10 border-t border-[#F6F1E7]/14 pt-8"
          >
            <h3 className="font-serif text-xl font-bold text-[#F6F1E7] sm:text-2xl">
              {terr.title}
            </h3>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-[#C2B9AA]">
              {terr.body}
            </p>

            <HumanEventCarousel locale={locale} ariaLabel={terr.title} className="mt-5">
              {items.map((event) => {
                const localized = getCapodannoLocalizedEventContent(event, locale);
                const detailHref = capodannoEventPath(event.slug, locale);
                return (
                  <article
                    key={event.slug}
                    className="flex flex-col justify-between border border-[#F6F1E7]/16 bg-[#0B0A09] p-4 pb-5 text-[#F6F1E7]"
                  >
                    <div>
                      <Link
                        href={detailHref}
                        prefetch={false}
                        data-no-lightbox="true"
                        className="relative block aspect-[4/5] w-full overflow-hidden border border-[#F6F1E7]/16 bg-[#050505]"
                      >
                        <Image
                          src={toCardPoster4x5(event.image)}
                          alt={localized.title}
                          width={1080}
                          height={1350}
                          quality={92}
                          sizes="(max-width: 768px) 78vw, 340px"
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute top-2.5 left-2.5 border border-[#F6F1E7]/25 bg-[#050505]/92 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#25D366]">
                          {seed.privateTableBadge}
                        </span>
                      </Link>
                      <div className="pt-4">
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#EAE3D5]">
                            {event.city} ({event.province})
                          </span>
                          <span className="font-display text-xl font-bold tabular-nums text-[#F6F1E7]">
                            {formatCapodannoPriceBadge35(event, locale)}
                          </span>
                        </div>
                        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#C2B9AA]">
                          {event.venueName}
                        </p>
                        <h4 className="mt-1 font-display text-lg font-bold leading-snug text-[#F6F1E7] sm:text-xl">
                          <Link href={detailHref} prefetch={false} className="hover:underline">
                            {localized.title}
                          </Link>
                        </h4>
                        <p className="mt-1.5 text-xs text-[#C2B9AA]">
                          <strong className="text-[#F6F1E7]">{w.hoursLabel}</strong>{' '}
                          {formatCapodannoHours35(event.hours, locale)} ·{' '}
                          <strong className="text-[#F6F1E7]">{ui.musicLabel}:</strong>{' '}
                          {localized.musicAndFormat}
                        </p>
                        <p className="mt-2 line-clamp-2 font-mono text-xs text-[#EAE3D5]">
                          {localized.priceSummary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4">
                      <Link
                        href={detailHref}
                        prefetch={false}
                        className="inline-flex min-h-[44px] w-full items-center justify-center bg-[#EAE3D5] px-4 py-2.5 text-center text-xs font-extrabold uppercase tracking-wider text-[#050505] transition hover:bg-[#25D366]"
                      >
                        {scarcity.openEventCardCta}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </HumanEventCarousel>
          </div>
        );
      })}
    </section>
  );
}

export function CapodannoPriorityEditorialGuide({
  slug,
  locale,
}: {
  slug: Priority4NyeSegmentId;
  locale: string;
}) {
  const seed = getExpansionSeed35(locale);

  const config =
    slug === 'capodanno-solo-traveler-milano'
      ? {
          heading: seed.soloGuideH2,
          blocks: [
            { h3: seed.soloDoorH3, p: seed.soloDoorBody },
            { h3: seed.soloAgeH3, p: seed.soloAgeBody },
            { h3: seed.soloPayH3, p: seed.soloPayBody },
          ],
        }
      : slug === 'capodanno-single-milano'
        ? {
            heading: seed.singleGuideH2,
            blocks: [
              { h3: seed.singleDinnerH3, p: seed.singleDinnerBody },
              { h3: seed.singleNightH3, p: seed.singleNightBody },
              { h3: seed.singleGroupH3, p: seed.singleGroupBody },
            ],
          }
        : slug === 'capodanno-luna-di-miele-milano'
          ? {
              heading: seed.honeyConciergeH2,
              blocks: [
                { h3: seed.honeyPrivateH3, p: seed.honeyPrivateBody },
                { h3: seed.honeyRouteH3, p: seed.honeyRouteBody },
              ],
            }
          : {
              heading: seed.socialGuideH2,
              blocks: [
                { h3: seed.socialFriendsH3, p: seed.socialFriendsBody },
                { h3: seed.socialCouplesH3, p: seed.socialCouplesBody },
                { h3: seed.socialCostH3, p: seed.socialCostBody },
              ],
            };

  return (
    <section
      id="guida-percorso-capodanno"
      data-priority4-editorial-guide={slug}
      className="mt-14 border-t border-[#F6F1E7]/18 pt-10"
    >
      <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#EAE3D5]">
        {seed.guideTocLabel}
      </p>
      <h2 className="mt-1.5 font-display text-2xl font-bold uppercase text-[#F6F1E7] sm:text-4xl">
        {config.heading}
      </h2>

      <div className="mt-6 divide-y divide-[#F6F1E7]/14 border-y border-[#F6F1E7]/16">
        {config.blocks.map((b) => (
          <div key={b.h3} className="py-5">
            <h3 className="font-serif text-lg font-bold text-[#F6F1E7] sm:text-xl">{b.h3}</h3>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
              {b.p}
            </p>
          </div>
        ))}
      </div>

      {slug !== 'capodanno-luna-di-miele-milano' && (
        <div className="mt-6">
          <BnplPaymentStrip locale={locale} placement="after-carousel" />
        </div>
      )}
    </section>
  );
}

export function CapodannoMasterPrioritySpotlight({ locale }: { locale: string }) {
  const seed = getExpansionSeed35(locale);

  return (
    <section
      id="esperienze-su-misura-capodanno"
      data-master-priority4-spotlight="true"
      className="mt-14 border-t border-[#F6F1E7]/18 pt-10"
    >
      <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#25D366]">
        {seed.bannerEyebrow}
      </p>
      <h2 className="mt-1.5 font-display text-2xl font-bold uppercase text-[#F6F1E7] sm:text-4xl">
        {seed.bannerHeading}
      </h2>
      <p className="mt-2 max-w-4xl text-sm leading-relaxed text-[#C2B9AA] sm:text-base">
        {seed.bannerSub}
      </p>

      <HumanEventCarousel locale={locale} ariaLabel={seed.bannerHeading} className="mt-6">
        {PRIORITY_4_NYE_SEGMENTS.map((segId) => {
          const meta = getPriority4SegmentMeta35(segId, locale);
          const href = capodannoCategoryPath(segId, locale);
          const posterSrc = getCapodannoCategoryCardPoster4x5(segId);
          return (
            <article
              key={segId}
              className="flex flex-col justify-between overflow-hidden border border-[#F6F1E7]/18 bg-[#0B0A09] transition-colors hover:border-[#25D366]"
            >
              <div>
                <Link href={href} prefetch={false} className="block">
                  <div
                    data-no-lightbox="true"
                    className="relative aspect-[4/5] w-full overflow-hidden border-b border-[#F6F1E7]/12 bg-[#050505]"
                  >
                    <Image
                      src={posterSrc}
                      alt={meta.shortLabel}
                      width={1080}
                      height={1350}
                      quality={92}
                      sizes="(max-width: 768px) 78vw, 340px"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-3 left-3 border border-[#F6F1E7]/25 bg-[#050505]/92 px-2.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#25D366]">
                      {meta.badge}
                    </span>
                  </div>
                </Link>
                <div className="p-4 pb-0">
                  <h3 className="font-display text-xl font-bold text-[#F6F1E7]">
                    <Link href={href} prefetch={false} className="hover:underline">
                      {meta.shortLabel}
                    </Link>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#C2B9AA] sm:text-sm">
                    {meta.cardHook}
                  </p>
                </div>
              </div>

              <div className="m-4 border-t border-[#F6F1E7]/12 pt-3">
                <Link
                  href={href}
                  prefetch={false}
                  className="inline-flex min-h-[42px] w-full items-center justify-center bg-[#EAE3D5] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#050505] transition hover:bg-[#25D366]"
                >
                  {seed.openHubCta}
                </Link>
              </div>
            </article>
          );
        })}
      </HumanEventCarousel>
    </section>
  );
}
