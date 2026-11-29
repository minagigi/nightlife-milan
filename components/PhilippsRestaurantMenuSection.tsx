import React from 'react';
import { Utensils, Sparkles, MessageCircle } from 'lucide-react';
import Link from '@/components/LocalizedLink';
import {
  PHILIPPS_MENU_SECTIONS_2026,
  PHILIPPS_MENU_SHEET_IMAGES_4X5,
  getPhilippsMenuUi35,
} from '@/lib/philippsMenu35';

export default function PhilippsRestaurantMenuSection({
  locale,
  waLink,
  nyeHref,
}: {
  locale: string;
  waLink: string;
  nyeHref?: string;
}) {
  const ui = getPhilippsMenuUi35(locale);
  const useIt = locale === 'it';

  return (
    <section
      id="menu-ristorante-philipps"
      data-philipps-alacarte-menu
      className="scroll-mt-24 space-y-8 border border-[#D4AF6A]/30 bg-[#0B0A09] p-6 sm:p-8"
    >
      <div className="border-b border-[#F6F1E7]/15 pb-6">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF6A]">
          {ui.eyebrow}
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-[#F6F1E7] md:text-3xl">
          {ui.heading}
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#EAE3D5]">
          {ui.lead}
        </p>

        {/* Cover & Enhancements Strip */}
        <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border border-[#F6F1E7]/14 bg-[#141311] p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#C2B9AA]">
              {ui.coverRestLabel}
            </dt>
            <dd className="mt-1 font-mono text-xl font-bold text-[#F6F1E7]">10 €</dd>
          </div>
          <div className="border border-[#D4AF6A]/40 bg-[#141311] p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]">
              {ui.coverShowLabel}
            </dt>
            <dd className="mt-1 font-mono text-xl font-bold text-[#25D366]">35 €</dd>
          </div>
          <div className="border border-[#F6F1E7]/14 bg-[#141311] p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#C2B9AA]">
              {ui.waterLabel}
            </dt>
            <dd className="mt-1 font-mono text-xl font-bold text-[#F6F1E7]">10 €</dd>
          </div>
          <div className="border border-[#F6F1E7]/14 bg-[#141311] p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#D4AF6A]">
              {ui.enhancementsLabel}
            </dt>
            <dd className="mt-1 text-xs font-semibold leading-relaxed text-[#EAE3D5]">
              {ui.enhancementsValue}
            </dd>
          </div>
        </dl>
      </div>

      {/* 9 Culinary Sections */}
      <div className="space-y-8">
        {PHILIPPS_MENU_SECTIONS_2026.map((sec) => {
          const isShow = sec.id === 'special-show';
          return (
            <div
              key={sec.id}
              className={
                isShow
                  ? 'border border-[#D4AF6A]/45 bg-[#14110D] p-5 sm:p-6'
                  : 'border-b border-[#F6F1E7]/12 pb-7 last:border-b-0 last:pb-0'
              }
            >
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="flex items-center gap-2 font-serif text-xl font-bold text-[#F6F1E7]">
                  {isShow ? (
                    <Sparkles className="h-5 w-5 text-[#D4AF6A]" />
                  ) : (
                    <Utensils className="h-4 w-4 text-[#D4AF6A]" />
                  )}
                  <span>{useIt ? sec.titleIt : sec.titleEn}</span>
                </h3>
                <span className="text-xs font-medium text-[#C2B9AA]">
                  {useIt ? sec.noteIt : sec.noteEn}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-x-8 gap-y-3.5 md:grid-cols-2">
                {sec.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-start justify-between gap-4 border-b border-white/10 pb-3"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-[#F6F1E7] text-[15px]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#C2B9AA]">
                        {useIt ? item.descIt : item.descEn}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-sm font-bold tabular-nums text-[#D4AF6A]">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Official 4:5 Menu Plates (Clickable Lightbox) */}
      <div className="border-t border-[#F6F1E7]/15 pt-6">
        <h3 className="font-serif text-lg font-bold text-[#F6F1E7]">
          {ui.sheetsHeading}
        </h3>
        <p className="mt-1 text-xs text-[#C2B9AA]">{ui.sheetsSub}</p>
        <div
          data-lightbox-group="philipps-alacarte-menu"
          className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {PHILIPPS_MENU_SHEET_IMAGES_4X5.map((src, idx) => (
            <div
              key={src}
              className="aspect-[4/5] w-full overflow-hidden border border-[#D4AF6A]/30 bg-[#050505]"
            >
              <img
                src={src}
                alt={`Philipp's Milano Ristorante Menu Autunno Inverno 2026 - Pagina ${idx + 1}`}
                title={`Philipp's Milano Menu A la Carte - ${idx + 1}/2`}
                width={1080}
                height={1350}
                loading="lazy"
                decoding="async"
                className="h-full w-full cursor-zoom-in object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="taste-btn-primary text-sm"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{ui.bookDinnerCta}</span>
        </a>
        {nyeHref && (
          <Link
            href={nyeHref}
            locale={locale}
            className="inline-flex min-h-[44px] items-center justify-center border border-[#F6F1E7]/35 bg-[#141311] px-5 py-2.5 text-sm font-bold text-[#F6F1E7] transition hover:border-[#25D366] hover:text-[#25D366]"
          >
            {ui.bookNyeCta} →
          </Link>
        )}
      </div>
    </section>
  );
}
