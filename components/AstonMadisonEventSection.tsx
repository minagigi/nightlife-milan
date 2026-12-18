import Image from 'next/image';
import Link from 'next/link';
import type { LocaleCode } from '@/lib/i18n/localeRegistry';
import { getIntlLocale } from '@/lib/eventPageLocale';
import {
  ASTON_MADISON_BOTTLES,
  ASTON_MADISON_IMAGES,
  ASTON_MADISON_PRICES,
  ASTON_MADISON_WA_NUMBER,
  getAstonMadisonCopy,
} from '@/lib/astonMadison/content';
import { astonGuidePath, madisonClubPath } from '@/lib/astonMadison/paths';
import EventVenueMap from '@/components/EventVenueMap';
import { getEventVenueCopy } from '@/lib/i18n/eventVenueCopy';
import { getGuideCardPhoto4x5 } from '@/lib/siteCardAssets4x5';

const MADISON_MAP_EMBED = (locale: string) =>
  `https://maps.google.com/maps?q=45.49768,9.13769&hl=${encodeURIComponent(locale)}&z=16&output=embed`;

const GROUP_ORDER = ['champagne', 'tequila', 'vodka', 'gin', 'rum_whisky'] as const;

/**
 * Aston × Circle al Madison (26/27 dicembre 2026): listino completo, conferma obbligatoria su
 * WhatsApp, line-up, bottle list, immagini della serata e FAQ, in tutte le 35 lingue.
 */
export default function AstonMadisonEventSection({ locale }: { locale: LocaleCode }) {
  const c = getAstonMadisonCopy(locale).event;
  const nf = new Intl.NumberFormat(getIntlLocale(locale), { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const waText = encodeURIComponent('Aston × Circle · Madison Milano · 26/12/2026');
  const waHref = `https://wa.me/${ASTON_MADISON_WA_NUMBER}?text=${waText}`;
  const people = (n: number) => (n === 1 ? c.people_one : c.people_n.replace('{n}', String(n)));
  const gallery = [ASTON_MADISON_IMAGES.poster, ...ASTON_MADISON_IMAGES.gallery];
  const v = getAstonMadisonCopy(locale).venue;
  const mapCopy = getEventVenueCopy(locale);
  const crossCards = [
    { href: madisonClubPath(locale), img: '/images/venues/madison-milano/madison-milano-prive-fontana-oro.webp', label: c.venue_cta },
    // g-119: foto di copertina della guida stessa (getGuideCardPhoto4x5 dava la foto generica del dress code).
    { href: astonGuidePath('g-119', locale), img: '/images/guides-editorial/gate-neon.webp', label: c.guide_cta_reggaeton },
    { href: astonGuidePath('g-203', locale), img: getGuideCardPhoto4x5('g-203'), label: c.guide_cta_urban },
  ];

  return (
    <section
      id="aston-madison-serata"
      data-event-section="aston-madison"
      className="scroll-mt-24 w-full border-b border-[#050505] bg-[#0B0A09] py-12 text-[#F6F1E7]"
    >
      <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#EAE3D5]">{c.kicker}</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#F6F1E7] sm:text-3xl">{c.h2_intro}</h2>
          <p className="mt-4 text-base leading-relaxed text-[#DED8CC] sm:text-lg">{c.intro_p1}</p>
          <p className="mt-3 text-base leading-relaxed text-[#DED8CC] sm:text-lg">{c.intro_p2}</p>
        </div>

        <div id="aston-madison-prezzi" className="scroll-mt-24">
          <h2 className="font-display text-2xl font-bold text-[#EAE3D5]">{c.h2_prices}</h2>
          <div className="taste-table-scroll mt-4">
            <table className="taste-data-table w-full text-left text-sm tabular-nums">
              <thead>
                <tr>
                  <th>{c.th_formula}</th>
                  <th>{c.th_people}</th>
                  <th>{c.th_price}</th>
                </tr>
              </thead>
              <tbody>
                {ASTON_MADISON_PRICES.map((row) => (
                  <tr key={row.key}>
                    <td className="font-semibold">{c[row.key]}</td>
                    <td>{people(row.people)}</td>
                    <td className="font-semibold whitespace-nowrap">{row.eur === 0 ? c.free : nf.format(row.eur)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#C2B9AA]">{c.prices_note}</p>
        </div>

        <div id="aston-madison-whatsapp" className="scroll-mt-24 border border-[#25D366]/60 bg-[#050505] p-6">
          <h2 className="font-display text-2xl font-bold text-[#F6F1E7]">{c.h2_whatsapp}</h2>
          <p className="mt-3 text-base leading-relaxed text-[#DED8CC]">{c.wa_p}</p>
          <ol className="mt-4 list-decimal space-y-2 pl-6 text-[#DED8CC]">
            {c.wa_steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p className="mt-4 font-semibold text-[#F6F1E7]">{c.wa_warning}</p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-source="aston_madison_whatsapp"
            className="mt-5 inline-flex min-h-[48px] items-center justify-center bg-[#25D366] px-6 py-3 text-sm font-extrabold uppercase tracking-[0.12em] text-[#050505] transition-colors hover:bg-[#2EE472]"
          >
            {c.wa_cta} · +39 351 912 7047
          </a>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold text-[#EAE3D5]">{c.h2_lineup}</h2>
          <ul className="mt-4 space-y-2 text-base text-[#DED8CC]">
            <li>
              <a href="https://www.instagram.com/djwillyelcoyote/" target="_blank" rel="noopener noreferrer" className="underline decoration-current/55 underline-offset-4">Willy El Coyote</a>
              {' · '}
              {c.lineup_willy}
            </li>
            <li>
              <a href="https://www.instagram.com/raccadj/" target="_blank" rel="noopener noreferrer" className="underline decoration-current/55 underline-offset-4">Racca</a>
              {' · '}
              {c.lineup_racca}
            </li>
            <li>
              <a href="https://www.instagram.com/tonino_glory/" target="_blank" rel="noopener noreferrer" className="underline decoration-current/55 underline-offset-4">Tonino Glory</a>
              {' · '}
              {c.lineup_tonino}
            </li>
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-[#C2B9AA]">{c.lineup_note}</p>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold text-[#EAE3D5]">{c.h2_night}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-[#DED8CC]">
            {c.night_bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold text-[#EAE3D5]">{c.h2_gallery}</h2>
          <p className="mt-2 text-sm text-[#C2B9AA]">{c.gallery_note}</p>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {gallery.map((src, i) => (
              <figure key={src} className={i === 0 ? 'sm:row-span-2' : ''}>
                <Image
                  src={src}
                  alt={c.img_alt[i] || c.img_alt[0]}
                  width={i === 0 ? 1080 : 1600}
                  height={i === 0 ? 1350 : 900}
                  quality={92}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="h-auto w-full border border-[#F6F1E7]/16 object-cover"
                />
              </figure>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold text-[#EAE3D5]">{c.h2_bottles}</h2>
          <p className="mt-2 text-sm text-[#C2B9AA]">{c.bottles_p}</p>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {GROUP_ORDER.map((g) => (
              <div key={g}>
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#EAE3D5]">{c.bottles_groups[g]}</h3>
                <ul className="mt-2 divide-y divide-[#F6F1E7]/10 text-sm tabular-nums">
                  {ASTON_MADISON_BOTTLES.filter((b) => b.group === g).map((b) => (
                    <li key={b.name} className="flex justify-between gap-4 py-1.5 text-[#DED8CC]">
                      <span>{b.name}</span>
                      <span className="font-semibold text-[#F6F1E7]">{nf.format(b.eur)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold text-[#EAE3D5]">{c.h2_info}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-[#DED8CC]">
            {c.info_bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold text-[#EAE3D5]">{c.h2_venue}</h2>
          <p className="mt-3 text-base leading-relaxed text-[#DED8CC]">{c.venue_p}</p>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3" data-no-lightbox="true" data-event-crosslink-cards="aston-madison">
            {crossCards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group block overflow-hidden border border-[#F6F1E7]/16 bg-[#141311] transition-colors hover:border-[#EAE3D5]"
              >
                <span className="relative block aspect-[4/5] w-full overflow-hidden bg-[#050505]">
                  <Image
                    src={card.img}
                    alt={card.label}
                    fill
                    quality={92}
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </span>
                <span className="block px-4 py-3 text-sm font-bold uppercase tracking-wider text-[#F6F1E7]">{card.label} →</span>
              </Link>
            ))}
          </div>
        </div>

        <div id="aston-madison-come-arrivare" className="scroll-mt-24">
          <h2 className="font-display text-2xl font-bold text-[#EAE3D5]">{v.h3_arrive} · Madison Milano</h2>
          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ul className="list-disc space-y-2 pl-6 text-[#DED8CC]">
              {v.arrive_bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <EventVenueMap
              id="aston-madison-map"
              mapUrl={MADISON_MAP_EMBED(locale)}
              labels={{
                loadMap: mapCopy.loadMap,
                mapTitle: mapCopy.mapTitle.replace('{venue}', 'Madison Milano'),
                privacyLoadNotice: mapCopy.privacyLoadNotice,
              }}
            />
          </div>
        </div>

        <div id="aston-madison-faq">
          <h2 className="font-display text-2xl font-bold text-[#EAE3D5]">FAQ</h2>
          <div className="mt-4 space-y-3">
            {c.faq.map(([q, a]) => (
              <details key={q} className="border border-[#F6F1E7]/16 bg-[#141311] p-4">
                <summary className="cursor-pointer font-semibold text-[#F6F1E7]">{q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-[#DED8CC]">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
          }).replace(/</g, '\\u003c'),
        }}
      />
    </section>
  );
}
