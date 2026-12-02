export function generateCspNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export const STATIC_STRICT_CSP = [
  "default-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self'",
].join('; ') + ';';

const SHARED_CSP_DIRECTIVES = [
  "default-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "frame-src 'self' https://www.google.com https://js.stripe.com https://hooks.stripe.com https://m.stripe.network https://pay.google.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data: https://images.unsplash.com https://storage.googleapis.com https://www.googletagmanager.com https://img.magnific.com https://img.freepik.com https://ai-images.freepik.com https://nightlifemilan.com https://www.nightlifemilan.com https://a.tile.openstreetmap.org https://b.tile.openstreetmap.org https://c.tile.openstreetmap.org https://tile.openstreetmap.org https://q.stripe.com https://m.stripe.com https://r.stripe.com https://b.stripecdn.com https://files.stripe.com https://www.google.com https://www.google.it https://maps.gstatic.com https://maps.googleapis.com https://www.google-analytics.com https://region1.google-analytics.com https://region2.google-analytics.com https://analytics.google.com https://region1.analytics.google.com https://stats.g.doubleclick.net",
  "font-src 'self' data:",
  "connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://region2.google-analytics.com https://region1.analytics.google.com https://stats.g.doubleclick.net https://a.tile.openstreetmap.org https://b.tile.openstreetmap.org https://c.tile.openstreetmap.org https://tile.openstreetmap.org https://api.stripe.com https://r.stripe.com https://q.stripe.com https://m.stripe.com https://m.stripe.network https://errors.stripe.com https://pay.google.com",
];

export function buildPageCspHeader(
  nonce: string,
  isDev = process.env.NODE_ENV === 'development',
): string {
  const evalDirective = isDev ? " 'unsafe-eval'" : '';
  return [
    ...SHARED_CSP_DIRECTIVES,
    `script-src 'self' 'nonce-${nonce}'${evalDirective} https://www.googletagmanager.com https://js.stripe.com https://pay.google.com`,
  ].join('; ') + ';';
}

export function buildCachedPageCspHeader(
  isDev = process.env.NODE_ENV === 'development',
): string {
  const evalDirective = isDev ? " 'unsafe-eval'" : '';
  return [
    ...SHARED_CSP_DIRECTIVES,
    `script-src 'self' 'unsafe-inline'${evalDirective} https://www.googletagmanager.com https://js.stripe.com https://pay.google.com`,
  ].join('; ') + ';';
}

const STRICT_NONCE_EXACT_PATHS = new Set<string>([
  '/',
  '/privacy',
  '/cookie-policy',
  '/terms',
  '/refund-policy',
  '/accessibility',
  '/single-pass',
  '/cart',
  '/checkout',
  '/thank-you',
  '/account',
  '/analytics',
  '/events/tonight',
  '/events/this-week',
  '/calendar/tonight',
  '/calendar/this-week',
]);

const ISR_STATIC_HUB_FIRST_SEGMENTS = new Set<string>([
  'clubs',
  'events',
  'guides',
  'zones',
  'genres',
  'vip-tables',
  'concierge',
  'aperitivo',
  'rooftops',
  'bottle-prices',
  'guest-lists',
  'door-policy',
  'faq',
  'private-parties',
  'alps-apres-ski',
  'bergamo-brescia',
  'football-afterparties',
  'concert-afterparties',
  'milan-fashion-week',
  'fashion-week',
  'new-years-eve',
  'seo-landing',
  'booking',
]);

export function shouldUseStrictNonceCsp(canonicalOrRawRestPath: string): boolean {
  const clean =
    !canonicalOrRawRestPath || canonicalOrRawRestPath === '/'
      ? '/'
      : canonicalOrRawRestPath.endsWith('/')
        ? canonicalOrRawRestPath.slice(0, -1)
        : canonicalOrRawRestPath;
  if (STRICT_NONCE_EXACT_PATHS.has(clean)) return true;
  if (clean === '/crm' || clean.startsWith('/crm/') || clean.startsWith('/analytics/')) {
    return true;
  }
  const segs = clean.split('/').filter(Boolean);
  if (segs.length === 1 && !ISR_STATIC_HUB_FIRST_SEGMENTS.has(segs[0].toLowerCase())) {
    // Unknown single-segment routes render not-found.tsx dynamically with nonce
    return true;
  }
  return false;
}
