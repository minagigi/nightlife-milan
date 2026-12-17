/**
 * Guardia anti-bot per GA4 (17 dic 2026).
 *
 * Diagnosi GA4 Data API, proprietà 543047740, 28 giorni al 16 dic 2026:
 * nei canali Direct + Unassigned (11.931 sessioni) 9.719 sessioni venivano da
 * Chrome su Windows con schermo 1280x1200 (6.957) o 1600x1600 (2.762), durata
 * media ~2,5 s e coinvolgimento ~1 %, da Cina, Brasile, Singapore e altri data
 * center. Nessun monitor reale ha queste risoluzioni su Windows: sono finestre
 * di browser automatizzati. Questi client non devono caricare gtag.js.
 *
 * Il blocco vale solo per GA4: le pagine restano identiche per tutti
 * (crawler di ricerca e AI compresi, che comunque non eseguono JavaScript).
 */

export const CANONICAL_ANALYTICS_HOSTS = ['nightlifemilan.com', 'www.nightlifemilan.com'] as const;

/** Risoluzioni di schermo viste solo nel traffico automatizzato (Windows). */
export const BOT_SCREEN_SIGNATURES = ['1280x1200', '1600x1600'] as const;

const BOT_UA_RE =
  /HeadlessChrome|PhantomJS|Puppeteer|Playwright|Selenium|Lighthouse|Chrome-Lighthouse|GTmetrix|PTST|bot\/|bot;|crawler|spider|slurp|facebookexternalhit|Bytespider|python-requests|curl\//i;

export interface AnalyticsClientSignals {
  hostname: string;
  userAgent: string;
  webdriver?: boolean;
  screenWidth?: number;
  screenHeight?: number;
}

export type AnalyticsBlockReason =
  | 'host'
  | 'webdriver'
  | 'user-agent'
  | 'bot-screen'
  | null;

export function analyticsBlockReason(s: AnalyticsClientSignals): AnalyticsBlockReason {
  const host = (s.hostname || '').toLowerCase();
  if (!CANONICAL_ANALYTICS_HOSTS.includes(host as (typeof CANONICAL_ANALYTICS_HOSTS)[number])) return 'host';
  if (s.webdriver) return 'webdriver';
  if (BOT_UA_RE.test(s.userAgent || '')) return 'user-agent';
  const isWindows = /Windows NT/i.test(s.userAgent || '');
  if (isWindows && s.screenWidth && s.screenHeight) {
    const res = `${s.screenWidth}x${s.screenHeight}`;
    if ((BOT_SCREEN_SIGNATURES as readonly string[]).includes(res)) return 'bot-screen';
  }
  return null;
}

export function readAnalyticsClientSignals(): AnalyticsClientSignals | null {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return null;
  return {
    hostname: window.location.hostname,
    userAgent: navigator.userAgent || '',
    webdriver: Boolean((navigator as Navigator & { webdriver?: boolean }).webdriver),
    screenWidth: window.screen?.width,
    screenHeight: window.screen?.height,
  };
}

/** true se GA4 può essere caricato su questo client. */
export function isAnalyticsAllowed(): boolean {
  const signals = readAnalyticsClientSignals();
  if (!signals) return false;
  return analyticsBlockReason(signals) === null;
}
