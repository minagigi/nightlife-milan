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

/**
 * Domini di Google Ads (22 dic 2026). Il tag G-89JEXSWX80 carica anche la destinazione
 * AW-18649133400: senza questi host il browser blocca i suoi invii e Google Ads segna il tag
 * come «Non ancora installato». Host scritti per esteso: i test vietano i caratteri jolly.
 */
const GOOGLE_ADS_HOSTS =
  'https://www.googleadservices.com https://googleads.g.doubleclick.net https://pagead2.googlesyndication.com https://ad.doubleclick.net https://www.google.com https://google.com';

/** Pixel Meta (22 dic 2026): script da connect.facebook.net, invii a www.facebook.com. */
const META_HOSTS = 'https://connect.facebook.net https://www.facebook.com';

const SHARED_CSP_DIRECTIVES = [
  "default-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "frame-src 'self' https://www.google.com https://js.stripe.com https://checkout.stripe.com https://hooks.stripe.com https://m.stripe.network https://pay.google.com https://www.googletagmanager.com https://td.doubleclick.net https://bid.g.doubleclick.net",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' blob: data: https://images.unsplash.com https://storage.googleapis.com https://www.googletagmanager.com https://img.magnific.com https://img.freepik.com https://ai-images.freepik.com https://nightlifemilan.com https://www.nightlifemilan.com https://a.tile.openstreetmap.org https://b.tile.openstreetmap.org https://c.tile.openstreetmap.org https://tile.openstreetmap.org https://q.stripe.com https://m.stripe.com https://r.stripe.com https://b.stripecdn.com https://files.stripe.com https://www.google.com https://www.google.it https://maps.gstatic.com https://maps.googleapis.com https://www.google-analytics.com https://region1.google-analytics.com https://region2.google-analytics.com https://analytics.google.com https://region1.analytics.google.com https://stats.g.doubleclick.net ${GOOGLE_ADS_HOSTS} ${META_HOSTS}`,
  "font-src 'self' data:",
  `connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://region2.google-analytics.com https://region1.analytics.google.com https://stats.g.doubleclick.net https://a.tile.openstreetmap.org https://b.tile.openstreetmap.org https://c.tile.openstreetmap.org https://tile.openstreetmap.org https://api.stripe.com https://checkout.stripe.com https://r.stripe.com https://q.stripe.com https://m.stripe.com https://m.stripe.network https://errors.stripe.com https://pay.google.com ${GOOGLE_ADS_HOSTS} ${META_HOSTS}`,
];

export function buildPageCspHeader(
  nonce: string,
  isDev = process.env.NODE_ENV === 'development',
): string {
  const evalDirective = isDev ? " 'unsafe-eval'" : '';
  return [
    ...SHARED_CSP_DIRECTIVES,
    `script-src 'self' 'nonce-${nonce}'${evalDirective} https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com https://js.stripe.com https://pay.google.com https://connect.facebook.net`,
  ].join('; ') + ';';
}

export function buildCachedPageCspHeader(
  isDev = process.env.NODE_ENV === 'development',
): string {
  const evalDirective = isDev ? " 'unsafe-eval'" : '';
  return [
    ...SHARED_CSP_DIRECTIVES,
    `script-src 'self' 'unsafe-inline'${evalDirective} https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com https://js.stripe.com https://pay.google.com https://connect.facebook.net`,
  ].join('; ') + ';';
}

/** Solo per la pagina della chiamata con Alex: aggiunge il collegamento vocale a ElevenLabs. */
export function buildVoiceCallCspHeader(): string {
  return buildCachedPageCspHeader().replace(
    "connect-src 'self'",
    "connect-src 'self' https://*.elevenlabs.io wss://*.elevenlabs.io",
  );
}

const STRICT_NONCE_EXACT_PATHS = new Set<string>([
  '/single-pass',
  '/cart',
  '/checkout',
  '/thank-you',
  '/account',
  '/analytics',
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
  return false;
}
