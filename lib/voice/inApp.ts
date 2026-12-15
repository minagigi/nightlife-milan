/** Browser dentro le app (Instagram, Facebook, TikTok): il microfono spesso non c'è. */
export function inAppBrowser(ua: string): 'ios' | 'android' | null {
  if (!/Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|BytedanceWebview/i.test(ua)) return null;
  return /iPhone|iPad|iPod/i.test(ua) ? 'ios' : 'android';
}

/** Link che riapre la stessa pagina fuori dall'app: Safari su iPhone, Chrome su Android. */
export function openInBrowserHref(href: string, os: 'ios' | 'android'): string {
  const url = new URL(href);
  if (os === 'ios') return `x-safari-${url.protocol.replace(':', '')}://${url.host}${url.pathname}${url.search}`;
  return `intent://${url.host}${url.pathname}${url.search}#Intent;scheme=${url.protocol.replace(':', '')};package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(href)};end`;
}
