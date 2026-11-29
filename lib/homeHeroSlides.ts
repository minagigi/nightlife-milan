export const HOME_HERO_ROTATION_INTERVAL_MS = 3000 as const;

export const HOME_HERO_SLIDE_SPECS = [
  {
    src: '/images/hero-home/hero-01-justme-torre-branca-arrivo-vip.webp',
    objectPosition: '62% 28%',
  },
  {
    src: '/images/hero-home/hero-02-voya-rooftop-skyline-20-piano.webp',
    objectPosition: '54% 26%',
  },
  {
    src: '/images/hero-home/hero-03-pineta-prive-marmo-magnum.webp',
    objectPosition: '60% 26%',
  },
  {
    src: '/images/hero-home/hero-04-55-milano-dinner-show-lampadario-oro.webp',
    objectPosition: '58% 24%',
  },
  {
    src: '/images/hero-home/hero-05-repvblic-peak-time-couture-noir.webp',
    objectPosition: '62% 28%',
  },
] as const;

export const HOME_HERO_SLIDES: readonly string[] = HOME_HERO_SLIDE_SPECS.map(
  (spec) => spec.src,
);
