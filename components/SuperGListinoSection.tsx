import React from 'react';
import Image from 'next/image';
import { getLocaleDef } from '@/lib/i18n/locales';
import {
  SUPER_G_LISTINI,
  getSuperGListinoCopy35,
  getSuperGMapCopy35,
  getSuperGTableMap,
  superGCategoryName,
  superGListinoDetailLabel,
} from '@/lib/superGListini';

/** Mappa ufficiale tavoli VIP evidenziata + listino completo della sede Super G (drink, ristorante, bar). */
export default function SuperGListinoSection({
  locale,
  listinoVenueId,
  venueName,
  bookingHref,
  zangolaFirst = false,
}: {
  locale: string;
  listinoVenueId: string;
  venueName: string;
  bookingHref: string;
  /** Pagine della Zangola: le bottiglie del club vengono prima e non si mostra la mappa Après-Ski di Super G Campiglio. */
  zangolaFirst?: boolean;
}) {
  const all = (SUPER_G_LISTINI[listinoVenueId] || []).filter((g) => g.categories.some((c) => c.items.length > 0));
  if (!all.length) return null;
  const groups = zangolaFirst
    ? [...all.filter((g) => g.key === 'zangola'), ...all.filter((g) => g.key !== 'zangola')]
    : all;
  const copy = getSuperGListinoCopy35(locale);
  const mapCopy = getSuperGMapCopy35(locale);
  const tableMap = !zangolaFirst ? getSuperGTableMap(listinoVenueId) : null;
  const money = new Intl.NumberFormat(getLocaleDef(locale)?.hreflang || locale, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

  return (
    <section
      id="listino-super-g"
      aria-labelledby="listino-super-g-title"
      data-super-g-listino={listinoVenueId}
      className="scroll-mt-24 border-y border-[#050505] bg-[#0B0A09] py-10 text-[#F6F1E7]"
    >
      <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
        {tableMap ? (
          <div className="space-y-5 border border-[#D4AF6A]/40 bg-[#0F0E0C] p-4 sm:p-6">
            <div className="space-y-2">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF6A]">
                {mapCopy.mapEyebrow}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#F6F1E7] md:text-3xl">
                {mapCopy.mapHeading.replace('{venue}', venueName)}
              </h3>
              <p className="text-sm leading-relaxed text-[#C2B9AA]">{mapCopy.mapSubtitle}</p>
            </div>

            {/* <Image> diretto dentro <figure> senza <button>/<a>/[data-no-lightbox] così SiteImageLightbox apre lo zoom HD */}
            <figure id="mappa-tavoli-super-g" data-lightbox-group="super-g-map" className="space-y-2">
              <Image
                src={tableMap.src}
                alt={mapCopy.mapHeading.replace('{venue}', venueName)}
                title={mapCopy.mapHeading.replace('{venue}', venueName)}
                width={tableMap.width}
                height={tableMap.height}
                quality={95}
                sizes="(max-width: 1080px) 100vw, 1024px"
                className="h-auto w-full cursor-zoom-in border border-[#D4AF6A]/35 bg-[#050505]"
              />
              <figcaption className="font-mono text-xs font-semibold text-[#D4AF6A]">
                {mapCopy.mapZoomHint}
              </figcaption>
            </figure>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {tableMap.zones.map((z) => (
                <div key={z.id} className="space-y-1.5 border border-[#F6F1E7]/14 bg-[#141311] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      style={{ backgroundColor: z.badgeBg, borderColor: z.badgeBorder }}
                      className="inline-block border px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wider text-white"
                    >
                      <bdi>{z.name}</bdi>
                    </span>
                    <span style={{ color: z.accentText }} className="font-mono text-xs font-bold">
                      <bdi>{z.codes}</bdi>
                    </span>
                  </div>
                  <p className="font-mono text-xs font-semibold text-[#D4AF6A]">{mapCopy.max10Label}</p>
                  <p className="text-sm leading-relaxed text-[#EAE3D5]">{mapCopy.zones[z.descKey]}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <header className="space-y-3 border-b border-[#F6F1E7]/15 pb-6">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF6A]">{copy.eyebrow}</p>
          <h2 id="listino-super-g-title" className="font-display text-2xl font-bold text-[#F6F1E7] md:text-3xl">
            {copy.heading.replace('{venue}', venueName)}
          </h2>
          <p className="text-sm leading-relaxed text-[#C2B9AA]">{copy.variationNote}</p>
          <p className="border border-[#D4AF6A]/40 bg-[#141311] p-3 text-sm font-semibold leading-relaxed text-[#EAE3D5]">
            {copy.feeNote}
          </p>
        </header>

        {/* Ogni gruppo si apre con un tocco; data-no-lightbox resta solo sul listino testuale */}
        <div data-no-lightbox="true" className="space-y-4">
          {groups.map((group) => {
            const prices = group.categories.flatMap((c) => c.items.map((i) => i.price));
            const count = prices.length;
            const lo = Math.min(...prices);
            const hi = Math.max(...prices);
            return (
              <details
                key={group.key}
                className="group border border-[#D4AF6A]/30 bg-[#0F0E0C] [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D4AF6A]">
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold uppercase tracking-tight text-[#D4AF6A] md:text-2xl">
                      {copy.groups[group.key]}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-[#C2B9AA]">
                      {count} · {lo === hi ? money.format(lo) : `${money.format(lo)} - ${money.format(hi)}`}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-2xl leading-none text-[#D4AF6A] transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="grid grid-cols-1 gap-4 px-4 pb-4 md:grid-cols-2">
                  {group.categories.map((cat, ci) => (
                    <div key={`${group.key}-${ci}`} className="border border-[#F6F1E7]/14 bg-[#141311] p-4">
                      <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#C2B9AA]">
                        <bdi>{superGCategoryName(cat.name, locale)}</bdi>
                      </h4>
                      <ul role="list" className="divide-y divide-white/10">
                        {cat.items.map((item, i) => (
                          <li key={i} className="flex items-baseline justify-between gap-3 py-1.5 text-sm">
                            <span className="min-w-0 text-[#F6F1E7]">
                              <bdi>{item.name}</bdi>
                              {item.detail ? (
                                <span className="ms-1.5 text-xs text-[#C2B9AA]">
                                  · {superGListinoDetailLabel(item.detail, copy)}
                                </span>
                              ) : null}
                            </span>
                            <span className="shrink-0 font-mono font-bold text-[#F6F1E7]">{money.format(item.price)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>
            );
          })}
        </div>

        <footer className="flex flex-col gap-4 border-t border-[#F6F1E7]/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#C2B9AA]">{copy.sourceLabel}</p>
          <a
            href={bookingHref}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-source="super-g-listino-whatsapp"
            className="inline-flex min-h-[44px] items-center justify-center bg-[#25D366] px-5 py-2.5 text-sm font-bold text-[#050505] hover:bg-[#1EBE5A]"
          >
            {copy.cta}
          </a>
        </footer>
      </div>
    </section>
  );
}
