import type {NextConfig} from 'next';

// Strict static fallback CSP (object-src 'none'; base-uri 'self'; frame-ancestors 'none') for non-HTML routes;
// HTML routes receive per-request cryptographic nonce CSP via middleware.ts.
const STATIC_ROUTE_CSP =
  "default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self';";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/images/seo-events/:locale/:assetKey([a-z0-9_-]+)--:seoSlug.webp',
        destination: '/images/seo-events/master/:assetKey.webp',
      },
      {
        source: '/media-seo/01/:slug.webp',
        destination: '/images/venues/editorial/01-milano-nightclubs-rooftops.webp',
      },
      {
        source: '/media-seo/02/:slug.webp',
        destination: '/images/venues/editorial/02-milano-vip-tables-bottle-service.webp',
      },
      {
        source: '/media-seo/03/:slug.webp',
        destination: '/images/venues/editorial/03-milano-dress-code-door-policy.webp',
      },
      {
        source: '/media-seo/04/:slug.webp',
        destination: '/images/venues/editorial/04-milano-nightlife-districts-map.webp',
      },
      {
        source: '/media-seo/05/:slug.webp',
        destination: '/images/venues/editorial/05-milano-hinterland-monza-lombardia.webp',
      },
    ];
  },
  async redirects() {
    const eventRedirects = [
      // Slug changes from June → July 2026 date updates
      ['elite-playclub-21-06-2026', 'elite-playclub-19-07-2026'],
      ['dinner-show-friday-55-milano-05-06-2026', 'dinner-show-friday-55-milano-03-07-2026'],
      ['dinner-show-venerdi-55-milano-05-06-2026', 'dinner-show-venerdi-55-milano-03-07-2026'],
      ['studio-55-saturday-06-06-2026', 'studio-55-saturday-04-07-2026'],
      ['studio-55-sabato-06-06-2026', 'studio-55-sabato-04-07-2026'],
      ['11clubroom-saturday-06-06-2026', '11clubroom-saturday-04-07-2026'],
      ['11clubroom-sabato-06-06-2026', '11clubroom-sabato-04-07-2026'],
      ['11clubroom-fashion-week-saturday-20-06-2026', '11clubroom-saturday-18-07-2026'],
      ['11clubroom-sabato-fashion-week-20-06-2026', '11clubroom-sabato-18-07-2026'],
      ['church81-friday-dinner-show-05-06-2026', 'church81-friday-dinner-show-03-07-2026'],
      ['church81-dinner-show-venerdi-05-06-2026', 'church81-dinner-show-venerdi-03-07-2026'],
      ['church81-saturday-dinner-show-06-06-2026', 'church81-saturday-dinner-show-04-07-2026'],
      ['church81-dinner-show-sabato-06-06-2026', 'church81-dinner-show-sabato-04-07-2026'],
      ['voya-rooftop-dj-night-07-06-2026', 'voya-rooftop-dj-night-05-07-2026'],
      ['voya-fashion-week-saturday-20-06-2026', 'voya-rooftop-saturday-18-07-2026'],
      ['voya-fashion-week-sabato-20-06-2026', 'voya-rooftop-sabato-18-07-2026'],
      ['apollo-friday-navigli-05-06-2026', 'apollo-friday-navigli-03-07-2026'],
      ['apollo-venerdi-navigli-05-06-2026', 'apollo-venerdi-navigli-03-07-2026'],
    ];

    const duplicateGuideRedirects = [
      ['monza-brianza-to-milan-clubs-parking-vip-guide-vip-guide', 'monza-brianza-to-milan-clubs-parking-vip-guide'],
      ['bergamo-to-milan-clubs-highway-a4-vip-guide-vip-guide', 'bergamo-to-milan-clubs-highway-a4-vip-guide'],
      ['como-lecco-lugano-ticino-to-milan-clubs-vip-guide-vip-guide', 'como-lecco-lugano-ticino-to-milan-clubs-vip-guide'],
      ['brescia-franciacorta-cremona-to-milan-clubs-vip-guide-vip-guide', 'brescia-franciacorta-cremona-to-milan-clubs-vip-guide'],
      ['varese-pavia-lodi-novara-to-milan-clubs-vip-guide-vip-guide', 'varese-pavia-lodi-novara-to-milan-clubs-vip-guide'],
    ];

    return [
      // Varianti scritte male dei file per le IA (4 dic 2026: /llm.txt dava 404 vuoto).
      { source: '/llm.txt', destination: '/llms.txt', permanent: true },
      { source: '/llm-full.txt', destination: '/llms-full.txt', permanent: true },
      { source: '/llms_full.txt', destination: '/llms-full.txt', permanent: true },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.nightlifemilan.com' }],
        destination: 'https://nightlifemilan.com/:path*',
        permanent: true,
      },
      {
        source: '/images/:file([a-zA-Z0-9_-]+).:ext(webp|jpg|jpeg|png)-tab-:idx(\\d+)',
        destination: '/images/:file.:ext',
        permanent: true,
      },
      {
        source: '/images/:file([a-zA-Z0-9_-]+).:ext(webp|jpg|jpeg|png)-:idx(\\d+)',
        destination: '/images/:file.:ext',
        permanent: true,
      },
      {
        source: '/images/:dir/:file([a-zA-Z0-9_-]+).:ext(webp|jpg|jpeg|png)-tab-:idx(\\d+)',
        destination: '/images/:dir/:file.:ext',
        permanent: true,
      },
      {
        source: '/images/:dir/:file([a-zA-Z0-9_-]+).:ext(webp|jpg|jpeg|png)-:idx(\\d+)',
        destination: '/images/:dir/:file.:ext',
        permanent: true,
      },
      {
        source: '/images/:dir/:subdir/:file([a-zA-Z0-9_-]+).:ext(webp|jpg|jpeg|png)-tab-:idx(\\d+)',
        destination: '/images/:dir/:subdir/:file.:ext',
        permanent: true,
      },
      {
        source: '/images/:dir/:subdir/:file([a-zA-Z0-9_-]+).:ext(webp|jpg|jpeg|png)-:idx(\\d+)',
        destination: '/images/:dir/:subdir/:file.:ext',
        permanent: true,
      },
      ...duplicateGuideRedirects.flatMap(([from, to]) => [
        { source: `/guides/${from}`, destination: `/guides/${to}`, permanent: true },
        { source: `/en/guides/${from}`, destination: `/guides/${to}`, permanent: true },
      ]),
      {
        source: '/events/world-cup-final-big-screen-milan-just-me-july-19-2026',
        destination: '/it/eventi/finale-coppa-del-mondo-maxischermo-milano-just-me-19-luglio-2026',
        permanent: true,
      },
      {
        source: '/:locale/events/world-cup-final-big-screen-milan-just-me-july-19-2026',
        destination: '/it/eventi/finale-coppa-del-mondo-maxischermo-milano-just-me-19-luglio-2026',
        permanent: true,
      },
      {
        source: '/calendar/this-week',
        destination: '/events/this-week',
        permanent: true,
      },
      {
        source: '/pt/events/justme-tuesday-martedi-universitario',
        destination: '/pt/events/university-party-just-me-tuesday-july-14-2026-2026-07-14',
        permanent: true,
      },
      ...eventRedirects.flatMap(([from, to]) => [
        { source: `/events/${from}`, destination: `/events/${to}`, permanent: true },
        { source: `/it/events/${from}`, destination: `/it/eventi/${to}`, permanent: true },
      ]),
      ...['dirty-monday-repvblic-01-06-2026', 'repvblic-saturday-06-06-2026', 'repvblic-sabato-06-06-2026'].flatMap((from) => [
        { source: `/events/${from}`, destination: '/clubs/repvblic-milano', permanent: true },
        { source: `/it/events/${from}`, destination: '/it/locali/repvblic-milano-tavoli-vip', permanent: true },
        { source: `/it/eventi/${from}`, destination: '/it/locali/repvblic-milano-tavoli-vip', permanent: true },
      ]),
    ];
  },
  // Hide the Next.js dev tools overlay (the floating "N" button) — dev-only, never shown in production
  devIndicators: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  async headers() {
    return [
      {
        source: '/.well-known/mta-sts.txt',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400',
          },
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive',
          },
          {
            key: 'Content-Security-Policy',
            value: STATIC_ROUTE_CSP,
          },
        ],
      },
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: STATIC_ROUTE_CSP,
          },
        ],
      },
      {
        source: '/:path*\\.:ext(html|htm|txt|xml|json|ico|svg|webp|png|jpg|jpeg)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: STATIC_ROUTE_CSP,
          },
        ],
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'mta-sts.nightlifemilan.com' }],
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive',
          },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      // Chiamata con Alex: microfono solo qui. Deve stare dopo la regola generale, vince l'ultima.
      ...['/prova-alex-k7m4x', '/:locale([a-z]{2})/prova-alex-k7m4x', '/concierge-call', '/:locale([a-z]{2})/concierge-call'].map((source) => ({
        source,
        headers: [
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=()' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
        ],
      })),
      // Controllo ingressi: la fotocamera legge i QR solo qui.
      ...['/ingressi', '/:locale([a-z]{2})/ingressi'].map((source) => ({
        source,
        headers: [
          { key: 'Permissions-Policy', value: 'camera=(self), microphone=(), geolocation=()' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
        ],
      })),
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(?:.+\\.)?vercel\\.app' }],
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive',
          },
        ],
      },
    ];
  },
  images: {
    formats: ['image/webp'],
    qualities: [40, 45, 50, 65, 75, 80, 85, 92, 95],
    minimumCacheTTL: 2678400,
    deviceSizes: [640, 828, 1080, 1200, 1920],
    imageSizes: [512, 600],
    remotePatterns: [
      { protocol: 'https', hostname: 'picsum.photos', pathname: '/**' },
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
      { protocol: 'https', hostname: 'storage.googleapis.com', pathname: '/**' },
      { protocol: 'https', hostname: 'img.magnific.com', pathname: '/**' },
      { protocol: 'https', hostname: 'ai-images.freepik.com', pathname: '/**' },
      { protocol: 'https', hostname: '*.freepik.com', pathname: '/**' },
      { protocol: 'https', hostname: 'img.freepik.com', pathname: '/**' },
      { protocol: 'https', hostname: 'nightlifemilan.com', pathname: '/**' },
      { protocol: 'https', hostname: 'www.nightlifemilan.com', pathname: '/**' },
    ],
  },
  // Title, canonical e hreflang sempre dentro <head>, anche nelle pagine rese a richiesta:
  // senza questa riga Next li manda in streaming nel <body> e la copia in CDN varrebbe anche per Google.
  htmlLimitedBots: /.*/,
  transpilePackages: ['motion'],
  experimental: {
    optimizePackageImports: ['motion', 'lucide-react'],
    optimizeCss: true,
    // Inline the compact critical stylesheet to remove the mobile render-blocking
    // round trip. Revalidate this choice if the global stylesheet grows again.
    inlineCss: false,
    ...(process.env.NEXT_BUILD_CPUS ? { cpus: Number(process.env.NEXT_BUILD_CPUS) } : {}),
  },
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
