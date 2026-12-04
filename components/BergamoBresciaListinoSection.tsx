import React from 'react';
import { getLocaleDef } from '@/lib/i18n/locales';
import { getSuperGListinoCopy35 } from '@/lib/superGListini';
import {
  bgBsCatName,
  bgBsDetailLabel,
  bgBsGroupLabel,
  bgBsItemName,
  getBgBsListinoForNight,
  getBgBsListinoCopy35,
  upcomingCapogiroDates,
  type CapogiroCell,
} from '@/lib/bergamo-brescia/listini';

/** Listino ufficiale (ingressi, tavoli, bottiglie) dei locali Bergamo/Brescia, sulle pagine serata del locale. */
export default function BergamoBresciaListinoSection({
  locale,
  venueId,
  venueName,
  bookingHref,
  day,
}: {
  locale: string;
  venueId: string;
  venueName: string;
  bookingHref: string;
  /** giorno della serata (es. 'saturday'): alcuni listini valgono solo per quel giorno */
  day?: string;
}) {
  const groups = getBgBsListinoForNight(venueId, day);
  if (!groups) return null;
  const copy = getBgBsListinoCopy35(locale);
  const shared = getSuperGListinoCopy35(locale); // stessa nota fee, fonte, CTA e occhiello già tradotti in 35 lingue
  const tag = getLocaleDef(locale)?.hreflang || locale;
  const money = new Intl.NumberFormat(tag, { style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 2 });
  const dayFmt = new Intl.DateTimeFormat(tag, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Europe/Rome' });
  const programme = venueId === 'v-capogiro-bergamo' ? upcomingCapogiroDates() : [];
  const cell = (c: CapogiroCell) => (c === 'SOLD_OUT' ? 'Sold out' : c === 'DINNER_LIVE' ? copy.dinnerLive : c || '—');

  return (
    <section
      id="listino-locale"
      aria-labelledby="listino-locale-title"
      data-bgbs-listino={venueId}
      data-no-lightbox="true"
      className="scroll-mt-24 space-y-6 border border-[#D4AF6A]/30 bg-[#0B0A09] p-5 text-[#F6F1E7] sm:p-8"
    >
      <header className="space-y-3 border-b border-[#F6F1E7]/15 pb-6">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF6A]">{shared.eyebrow}</p>
        <h2 id="listino-locale-title" className="font-serif text-2xl font-normal text-[#F6F1E7] sm:text-3xl">
          {copy.heading.replace('{venue}', venueName)}
        </h2>
        <p className="border border-[#D4AF6A]/40 bg-[#141311] p-3 text-sm font-semibold leading-relaxed text-[#EAE3D5]">
          {shared.feeNote}
        </p>
      </header>

      {groups.map((group) => {
        const prices = group.categories.flatMap((c) => c.items.map((i) => i.price));
        const lo = Math.min(...prices);
        const hi = Math.max(...prices);
        return (
          <details
            key={group.key}
            open={prices.length <= 4}
            className="group border border-[#D4AF6A]/30 bg-[#0F0E0C] [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D4AF6A]">
              <span className="min-w-0">
                <h3 className="font-serif text-lg font-bold uppercase tracking-tight text-[#D4AF6A] md:text-2xl">
                  {bgBsGroupLabel(group, copy)}
                </h3>
                <span className="mt-0.5 block font-mono text-xs text-[#C2B9AA]">
                  {prices.length} · {lo === hi ? money.format(lo) : `${money.format(lo)} – ${money.format(hi)}`}
                </span>
              </span>
              <span aria-hidden="true" className="shrink-0 text-2xl leading-none text-[#D4AF6A] transition-transform duration-200 group-open:rotate-45">
                +
              </span>
            </summary>
            {group.note ? <p className="px-4 pb-3 text-xs text-[#C2B9AA]">{copy.tablesNote}</p> : null}
            <div className="grid grid-cols-1 gap-4 px-4 pb-4 md:grid-cols-2">
              {group.categories.map((cat, ci) => (
                <div key={`${group.key}-${ci}`} className="border border-[#F6F1E7]/14 bg-[#141311] p-4">
                  <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#C2B9AA]">
                    <bdi>{bgBsCatName(cat, copy)}</bdi>
                  </h4>
                  <ul role="list" className="divide-y divide-white/10">
                    {cat.items.map((item, i) => (
                      <li key={i} className="flex items-baseline justify-between gap-3 py-1.5 text-sm">
                        <span className="min-w-0 text-[#F6F1E7]">
                          <bdi>{bgBsItemName(item, copy)}</bdi>
                          {(item.details || []).map((d, di) => (
                            <span key={di} className="ms-1.5 text-xs text-[#C2B9AA]">
                              · {bgBsDetailLabel(d, copy)}
                            </span>
                          ))}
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

      {programme.length ? (
        <div className="space-y-3">
          <h3 className="font-serif text-xl text-[#D4AF6A] md:text-2xl">{copy.progHeading}</h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#F6F1E7]/20 text-start font-mono text-[11px] uppercase tracking-wider text-[#C2B9AA]">
                  <th scope="col" className="py-2 pe-3 text-start font-semibold">&nbsp;</th>
                  <th scope="col" className="py-2 pe-3 text-start font-semibold">Capogiro Joy Club</th>
                  <th scope="col" className="py-2 pe-3 text-start font-semibold">Feel Party Restaurant</th>
                  <th scope="col" className="py-2 text-start font-semibold">Elysium Privé</th>
                </tr>
              </thead>
              <tbody>
                {programme.map((r) => (
                  <tr key={r.date} className="border-b border-white/10">
                    <th scope="row" className="py-2 pe-3 text-start font-mono font-semibold text-[#EAE3D5]">
                      {dayFmt.format(new Date(`${r.date}T12:00:00Z`))}
                    </th>
                    <td className="py-2 pe-3 font-semibold text-[#F6F1E7]"><bdi>{cell(r.capogiro)}</bdi></td>
                    <td className="py-2 pe-3 text-[#EAE3D5]"><bdi>{cell(r.feel)}</bdi></td>
                    <td className="py-2 text-[#EAE3D5]"><bdi>{cell(r.elysium)}</bdi></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      <footer className="flex flex-col gap-4 border-t border-[#F6F1E7]/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#C2B9AA]">{shared.sourceLabel}</p>
        <a
          href={bookingHref}
          target="_blank"
          rel="noopener noreferrer"
          data-analytics-source="bgbs-listino-whatsapp"
          className="inline-flex min-h-[44px] items-center justify-center bg-[#25D366] px-5 py-2.5 text-sm font-bold text-[#050505] hover:bg-[#1EBE5A]"
        >
          {shared.cta}
        </a>
      </footer>
    </section>
  );
}
