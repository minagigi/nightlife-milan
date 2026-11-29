import { AlertCircle, MessageCircle, Wine } from 'lucide-react';
import { getClubGestionaleMatrix35 } from '@/lib/clubs/gestionaleNiceRates35';

export default function ClubGestionaleRatesMatrix({
  venueId,
  locale,
  waHref,
}: {
  venueId: string;
  locale: string;
  waHref: string;
}) {
  const data = getClubGestionaleMatrix35(venueId, locale);
  if (!data) return null;

  return (
    <section
      id="listino-ufficiale-tavoli-bottiglie"
      className="scroll-mt-24 space-y-6 border border-[#F6F1E7]/16 bg-[#0B0A09] p-6 text-[#F6F1E7] sm:p-8"
    >
      <div className="space-y-2">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#EAE3D5]">
          {data.eyebrow}
        </p>
        <h2 className="font-serif text-2xl font-bold text-[#F6F1E7] sm:text-3xl">
          {data.heading}
        </h2>
        <p className="font-sans text-sm leading-relaxed text-[#C2B9AA]">{data.subtitle}</p>
      </div>

      {data.seasonalAlert && (
        <div className="flex items-start gap-3 border border-[#EAE3D5]/35 bg-[#141311] p-4 text-xs leading-relaxed text-[#EAE3D5]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#EAE3D5]" />
          <p>{data.seasonalAlert}</p>
        </div>
      )}

      <div className="overflow-x-auto border border-[#F6F1E7]/15 bg-[#141311]">
        <table className="w-full min-w-[760px] border-collapse text-left font-sans text-sm">
          <thead>
            <tr className="border-b border-[#F6F1E7]/20 bg-[#050505] font-mono text-xs uppercase tracking-wider text-[#EAE3D5]">
              <th className="p-4">{data.colFormula}</th>
              <th className="p-4">{data.colMidweek}</th>
              <th className="p-4">{data.colWeekend}</th>
              <th className="p-4">{data.colIncluded}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F6F1E7]/10">
            {data.rows.map((row) => (
              <tr key={row.formula} className="hover:bg-white/[0.02]">
                <td className="p-4 font-serif text-base font-semibold text-[#F6F1E7]">
                  {row.formula}
                </td>
                <td className="p-4 font-mono text-xs font-semibold text-[#EAE3D5]">
                  {row.midweekThu}
                </td>
                <td className="p-4 font-mono text-xs font-bold text-[#25D366]">
                  {row.friSatWeekend}
                </td>
                <td className="p-4 text-xs text-[#C2B9AA]">{row.includedNotes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 border-t border-[#F6F1E7]/12 pt-5">
        <h3 className="flex items-center gap-2 font-serif text-xl text-[#EAE3D5]">
          <Wine className="h-4 w-4 text-[#25D366]" />
          <span>{data.bottleListHeading}</span>
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {data.bottleItems.map((b) => (
            <div
              key={b.category}
              className="flex items-baseline justify-between gap-3 border border-[#F6F1E7]/14 bg-[#141311] px-4 py-3 text-xs"
            >
              <span className="font-medium text-[#F6F1E7]">{b.category}</span>
              <span className="shrink-0 font-mono font-bold text-[#EAE3D5]">{b.price}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#25D366] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#050505] transition-colors hover:bg-[#2EE472]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{data.bookCta}</span>
        </a>
      </div>
    </section>
  );
}
