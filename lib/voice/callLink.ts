import { localePrefix } from '@/lib/i18n/locales';

/** Pagina della chiamata con il concierge (fuori sitemap, noindex). */
export const VOICE_CALL_SLUG = 'concierge-call';

/**
 * Link dal pulsante di una serata alla pagina della chiamata: porta con sé il nome della serata
 * (Luis parte da quella) e la pagina da cui si arriva («Torna alla serata»). utm_content=chiamata-concierge
 * separa nelle analisi le prenotazioni nate dalla chiamata.
 */
export function voiceCallHref(locale: string, topic: string, backPath: string): string {
  const q = new URLSearchParams({
    serata: topic.slice(0, 160),
    da: safeBackPath(backPath),
    utm_source: 'nightlifemilan',
    utm_medium: 'voice',
    utm_content: 'chiamata-concierge',
  });
  return `${localePrefix(locale)}/${VOICE_CALL_SLUG}?${q.toString()}`;
}

/** Solo percorsi interni del sito: niente indirizzi esterni né «//altro-sito». */
export function safeBackPath(value: string | undefined | null): string {
  const raw = String(value || '').trim();
  try {
    const url = new URL(raw, 'https://nightlifemilan.com');
    if (url.host !== 'nightlifemilan.com' && url.host !== 'www.nightlifemilan.com') return '/';
    return `${url.pathname}${url.hash}` || '/';
  } catch {
    return '/';
  }
}
