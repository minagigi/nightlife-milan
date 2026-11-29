import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  HOME_HERO_ROTATION_INTERVAL_MS,
  HOME_HERO_SLIDES,
  HOME_HERO_SLIDE_SPECS,
} from '../lib/homeHeroSlides';

const REPO_ROOT = path.resolve(__dirname, '..');

function readWebpDimensions(filePath: string): [number, number] {
  const buf = fs.readFileSync(filePath);
  assert.ok(buf.length >= 30, `WebP header too short: ${filePath}`);
  assert.equal(buf.toString('ascii', 0, 4), 'RIFF');
  assert.equal(buf.toString('ascii', 8, 12), 'WEBP');
  const chunk = buf.toString('ascii', 12, 16);
  if (chunk === 'VP8X') {
    const w = 1 + buf.readUIntLE(24, 3);
    const h = 1 + buf.readUIntLE(27, 3);
    return [w, h];
  }
  if (chunk === 'VP8 ') {
    const w = buf.readUInt16LE(26) & 0x3fff;
    const h = buf.readUInt16LE(28) & 0x3fff;
    return [w, h];
  }
  if (chunk === 'VP8L') {
    const b0 = buf[21];
    const b1 = buf[22];
    const b2 = buf[23];
    const b3 = buf[24];
    const w = 1 + (((b1 & 0x3f) << 8) | b0);
    const h = 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6));
    return [w, h];
  }
  throw new Error(`Unsupported WebP chunk ${chunk} in ${filePath}`);
}

test('HomeHeroBackdropRotator ships the 5 certified 1920x1080 WebP slides <= 300 KB and registers them in imageDimensionsManifest.json', () => {
  assert.equal(HOME_HERO_SLIDES.length, 5);
  assert.deepEqual(HOME_HERO_SLIDES, [
    '/images/hero-home/hero-01-justme-torre-branca-arrivo-vip.webp',
    '/images/hero-home/hero-02-voya-rooftop-skyline-20-piano.webp',
    '/images/hero-home/hero-03-pineta-prive-marmo-magnum.webp',
    '/images/hero-home/hero-04-55-milano-dinner-show-lampadario-oro.webp',
    '/images/hero-home/hero-05-repvblic-peak-time-couture-noir.webp',
  ]);

  const manifestPath = path.join(REPO_ROOT, 'lib/imageDimensionsManifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as Record<
    string,
    [number, number]
  >;

  for (const spec of HOME_HERO_SLIDE_SPECS) {
    const diskPath = path.join(REPO_ROOT, 'public', spec.src.replace(/^\//, ''));
    assert.ok(fs.existsSync(diskPath), `Missing hero slide on disk: ${spec.src}`);
    const stat = fs.statSync(diskPath);
    assert.ok(stat.size > 50_000 && stat.size <= 300_000, `Hero slide out of byte budget (${stat.size}B): ${spec.src}`);
    const [w, h] = readWebpDimensions(diskPath);
    assert.deepEqual([w, h], [1920, 1080], `Expected 1920x1080 for ${spec.src}`);
    assert.deepEqual(manifest[spec.src], [1920, 1080], `Manifest missing [1920, 1080] for ${spec.src}`);
    assert.match(spec.objectPosition, /^\d+%\s+\d+%$/, `Invalid objectPosition for ${spec.src}`);
  }

  // Legacy asset remains untouched on disk for backward compatibility
  const legacyHero = path.join(REPO_ROOT, 'public/images/table-concierge/justme-night.webp');
  assert.ok(fs.existsSync(legacyHero), 'Legacy justme-night.webp must remain on disk');
});

test('HomeHeroBackdropRotator enforces exact 3000ms cycle, SSR LCP Slide 0 parity, lightbox exclusion, visibility pause and reduced-motion safety', () => {
  assert.equal(HOME_HERO_ROTATION_INTERVAL_MS, 3000);

  const rotatorSrc = fs.readFileSync(
    path.join(REPO_ROOT, 'components/HomeHeroBackdropRotator.tsx'),
    'utf8',
  );
  const conciergeSrc = fs.readFileSync(
    path.join(REPO_ROOT, 'components/TableConcierge.tsx'),
    'utf8',
  );
  const conciergeCss = fs.readFileSync(
    path.join(REPO_ROOT, 'components/TableConcierge.module.css'),
    'utf8',
  );
  const homePageSrc = fs.readFileSync(
    path.join(REPO_ROOT, 'app/[locale]/page.tsx'),
    'utf8',
  );

  // Lightbox exclusion markers on container and slides
  assert.ok(rotatorSrc.includes('data-hero-backdrop="true"'));
  assert.ok(rotatorSrc.includes('data-no-lightbox="true"'));
  assert.ok(rotatorSrc.includes('data-active-hero-index={state.activeIndex}'));
  assert.ok(conciergeSrc.includes('<HomeHeroBackdropRotator imageAlt={copy.title} />'));

  // Visibility pause + client decode preloading + priority only on Slide 0
  assert.ok(rotatorSrc.includes('visibilitychange'));
  assert.ok(rotatorSrc.includes('document.hidden'));
  assert.ok(rotatorSrc.includes('img.decode'));
  assert.ok(rotatorSrc.includes('fetchPriority="high"'));
  assert.ok(rotatorSrc.includes('fetchPriority="low"'));

  // GPU-only transitions + prefers-reduced-motion rule
  assert.ok(conciergeCss.includes('will-change: opacity, transform'));
  assert.ok(conciergeCss.includes('@media (prefers-reduced-motion: reduce)'));

  // Social card og:image matches Slide 0 (1920x1080)
  assert.ok(
    homePageSrc.includes(HOME_HERO_SLIDES[0]),
    'app/[locale]/page.tsx ogImage must match HOME_HERO_SLIDES[0]',
  );
  assert.ok(homePageSrc.includes('width: 1920, height: 1080'));
});
