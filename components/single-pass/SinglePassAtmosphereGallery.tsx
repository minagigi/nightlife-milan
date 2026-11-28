import type { LocaleCode } from '@/lib/i18n/locales';
import { buildSeoEventImagePack } from '@/lib/seoEventImages';
import { getSinglePassCopy } from '@/lib/single-pass/i18n35';

const SINGLE_PASS_SHOWCASE_SHOTS = [
  {
    key: 'just-me-milano-torre-branca-01',
    venueName: 'JustMe Milano · Parco Sempione',
    slugToken: 'single-pass-justme-milano-social-aperitivo',
  },
  {
    key: 'pineta-milano-cena-01',
    venueName: 'Pineta Milano · Via Messina 38',
    slugToken: 'single-pass-pineta-milano-social-dinner',
  },
  {
    key: 'voya-rooftop-milan-skyline-01',
    venueName: 'Voya Rooftop · 20th Floor Skyline',
    slugToken: 'single-pass-voya-rooftop-milan-gala',
  },
  {
    key: 'repvblic-gallery-01-v1',
    venueName: 'REPVBLIC Milano · Piazza della Repubblica',
    slugToken: 'single-pass-repvblic-milano-vip-lounge',
  },
] as const;

export default function SinglePassAtmosphereGallery({
  locale,
}: {
  locale: string;
}) {
  const loc = locale as LocaleCode;
  const spCopy = getSinglePassCopy(loc);
  const seoPack = buildSeoEventImagePack({
    locale: loc,
    eventSlug: 'single-pass-milano-2027',
    venueName: 'JustMe · Pineta · Voya Rooftop · REPVBLIC Milano',
    h1: spCopy.heroH1,
    h2List: [SINGLE_PASS_SHOWCASE_SHOTS[0].venueName, SINGLE_PASS_SHOWCASE_SHOTS[1].venueName],
    h3List: [SINGLE_PASS_SHOWCASE_SHOTS[2].venueName, SINGLE_PASS_SHOWCASE_SHOTS[3].venueName],
    categorySlug: 'capodanno-single-milano',
    posterSrc: '/images/events/capodanno-2027-posters/capodanno-voya-rooftop-milano.webp',
    customAssetKeys: [
      SINGLE_PASS_SHOWCASE_SHOTS[0].key,
      SINGLE_PASS_SHOWCASE_SHOTS[1].key,
      SINGLE_PASS_SHOWCASE_SHOTS[2].key,
      SINGLE_PASS_SHOWCASE_SHOTS[3].key,
    ],
  });

  return (
    <section
      aria-label={seoPack.sectionHeading}
      data-seo-flow-gallery="single-pass"
      className="border-b border-[#F6F1E7]/14 bg-[#050505] px-4 py-12 text-[#F6F1E7] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAE3D5]">
            {seoPack.eyebrow}
          </p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-[#F6F1E7] sm:text-3xl">
            {seoPack.sectionHeading}
          </h2>
          <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#C2B9AA]">
            {seoPack.sectionSubtitle}
          </p>
          <p className="mt-2 text-xs text-[#EAE3D5]">
            {seoPack.targetPrefix}: {seoPack.targetLabel} · {seoPack.outfitPrefix}: {seoPack.outfitLabel}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {seoPack.gallery.map((shot, idx) => {
            const spec = SINGLE_PASS_SHOWCASE_SHOTS[idx];
            const localizedSrc = `/images/seo-events/${locale}/${spec.key}--${spec.slugToken}.webp`;
            const localizedAlt = `${spec.venueName} · ${shot.shotLabel} · ${seoPack.targetLabel}`;
            return (
              <figure
                key={spec.key}
                data-seo-flow-item={idx + 1}
                className="min-w-0 overflow-hidden border border-[#F6F1E7]/16 bg-[#050505]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#050505]">
                  <img
                    src={localizedSrc}
                    alt={localizedAlt}
                    width={1080}
                    height={1350}
                    loading="lazy"
                    decoding="async"
                    className="block h-full w-full object-cover"
                  />
                </div>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
