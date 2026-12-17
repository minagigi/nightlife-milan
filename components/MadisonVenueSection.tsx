import Image from 'next/image';
import Link from 'next/link';
import type { LocaleCode } from '@/lib/i18n/localeRegistry';
import { getAstonMadisonCopy, ASTON_MADISON_IMAGES, ASTON_MADISON_WA_NUMBER } from '@/lib/astonMadison/content';
import { astonGuidePath, astonMadisonEventPath } from '@/lib/astonMadison/paths';

/** Foto della hero della scheda (venue.image): non si ripete nella galleria. */
export const MADISON_HERO_PHOTO = '/images/venues/madison-milano/madison-milano-consolle-pista-sala-principale.webp';

/**
 * Galleria del Madison: scatti nati in Google Flow dalle foto vere del locale (ingresso, sala principale,
 * fontana, palco), con l'allestimento della serata Aston × Circle. 4:5, 1080×1350.
 * Ogni voce porta l'indice del testo alternativo in event.img_alt (35 lingue).
 */
export const MADISON_GALLERY_PHOTOS: ReadonlyArray<{ src: string; altIndex: number }> = [
  { src: '/images/venues/madison-milano/madison-milano-prive-fontana-oro.webp', altIndex: 1 },
  { src: '/images/venues/madison-milano/madison-milano-palco-ballerine-ledwall.webp', altIndex: 2 },
  { src: '/images/venues/madison-milano/madison-milano-photo-booth-sala.webp', altIndex: 3 },
]

/**
 * Scheda Madison Milano: com'è fatto il locale (sale, fontana, privé, stile), orari, come arrivare,
 * foto vere, prossimo evento Aston × Circle e FAQ, in tutte le 35 lingue.
 */
export default function MadisonVenueSection({ locale }: { locale: LocaleCode }) {
  const copy = getAstonMadisonCopy(locale);
  const v = copy.venue;
  const ev = getAstonMadisonCopy(locale).event;
  const waHref = `https://wa.me/${ASTON_MADISON_WA_NUMBER}?text=${encodeURIComponent('Madison Milano')}`;

  return (
    <section id="madison-locale" data-venue-section="madison" className="scroll-mt-24 space-y-10 bg-[#0B0A09] p-6 text-[#F6F1E7] sm:p-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#F6F1E7] md:text-3xl">{v.h2}</h2>
        <p className="mt-4 text-base leading-relaxed text-[#DED8CC]">{v.lead}</p>
      </div>

      <div id="madison-evento" className="grid grid-cols-1 gap-6 border border-[#25D366]/50 bg-[#050505] p-5 sm:grid-cols-5">
        <Link href={astonMadisonEventPath(locale)} className="sm:col-span-2">
          <Image
            src={ASTON_MADISON_IMAGES.poster}
            alt={ev.img_alt[0]}
            width={1080}
            height={1350}
            quality={92}
            sizes="(max-width: 640px) 100vw, 320px"
            className="aspect-[4/5] h-auto w-full object-cover"
          />
        </Link>
        <div className="sm:col-span-3">
          <h3 className="font-display text-xl font-bold text-[#F6F1E7]">{v.h3_event}</h3>
          <p className="mt-3 text-sm leading-relaxed text-[#DED8CC] sm:text-base">{v.event_p}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href={astonMadisonEventPath(locale)} className="inline-flex min-h-[44px] items-center bg-[#EAE3D5] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#050505] hover:bg-[#F6F1E7]">
              {v.event_cta}
            </Link>
            <a href={waHref} target="_blank" rel="noopener noreferrer" data-analytics-source="madison_venue_whatsapp" className="inline-flex min-h-[44px] items-center bg-[#25D366] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#050505] hover:bg-[#2EE472]">
              {ev.wa_cta} · +39 351 912 7047
            </a>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-display text-xl font-bold text-[#EAE3D5]">{v.h3_rooms}</h3>
        <p className="mt-3 text-base leading-relaxed text-[#DED8CC]">{v.rooms_p1}</p>
        <p className="mt-3 text-base leading-relaxed text-[#DED8CC]">{v.rooms_p2}</p>
      </div>

      <div id="madison-galleria" data-venue-gallery="true">
        <h3 className="font-display text-xl font-bold text-[#EAE3D5]">{v.h3_gallery}</h3>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
          {MADISON_GALLERY_PHOTOS.map(({ src, altIndex }) => (
            <Image
              key={src}
              src={src}
              alt={copy.event.img_alt[altIndex] || v.altTextImg}
              width={1080}
              height={1350}
              quality={92}
              sizes="(max-width: 768px) 50vw, 260px"
              className="aspect-[4/5] h-auto w-full object-cover"
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <h3 className="font-display text-xl font-bold text-[#EAE3D5]">{v.h3_fountain}</h3>
          <p className="mt-3 text-base leading-relaxed text-[#DED8CC]">{v.fountain_p}</p>
        </div>
        <div>
          <h3 className="font-display text-xl font-bold text-[#EAE3D5]">{v.h3_prive}</h3>
          <p className="mt-3 text-base leading-relaxed text-[#DED8CC]">{v.prive_p}</p>
        </div>
        <div>
          <h3 className="font-display text-xl font-bold text-[#EAE3D5]">{v.h3_style}</h3>
          <p className="mt-3 text-base leading-relaxed text-[#DED8CC]">{v.style_p}</p>
        </div>
        <div>
          <h3 className="font-display text-xl font-bold text-[#EAE3D5]">{v.h3_hours}</h3>
          <p className="mt-3 text-base leading-relaxed text-[#DED8CC]">{v.hours_p}</p>
        </div>
      </div>

      <div>
        <h3 className="font-display text-xl font-bold text-[#EAE3D5]">{v.h3_arrive}</h3>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-[#DED8CC]">
          {v.arrive_bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <Link href={astonGuidePath('g-203', locale)} className="underline decoration-current/55 underline-offset-4">{ev.guide_cta_urban}</Link>
          <span aria-hidden="true">·</span>
          <Link href={astonGuidePath('g-119', locale)} className="underline decoration-current/55 underline-offset-4">{ev.guide_cta_reggaeton}</Link>
        </div>
      </div>

      <div>
        <h3 className="font-display text-xl font-bold text-[#EAE3D5]">FAQ · Madison Milano</h3>
        <div className="mt-4 space-y-3">
          {v.faq.map(([q, a]) => (
            <details key={q} className="border border-[#F6F1E7]/16 bg-[#141311] p-4">
              <summary className="cursor-pointer font-semibold text-[#F6F1E7]">{q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-[#DED8CC]">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
