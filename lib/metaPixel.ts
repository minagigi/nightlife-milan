'use client';

import { isAnalyticsAllowed } from './analyticsBotGuard';
import {
  META_COOKIE_MAX_AGE,
  META_EVENT_BY_SITE_EVENT,
  META_LIST_EVENTS,
  META_LIST_KEY,
  META_PIXEL_ID,
  buildFbc,
  cleanFbCookie,
  isMetaBrowserSafeUrl,
  isMetaListSignup,
  isMetaSafeReferrer,
  isMetaSensitivePath,
  isStandardMetaEvent,
  metaListPurchaseData,
  type MetaCustomData,
  type MetaMirroredEvent,
} from './metaShared';

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: unknown;
  loaded: boolean;
  version: string;
  disablePushState?: boolean;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let initialized = false;
let lastPageViewPath: string | null = null;

function isMetaAllowed(): boolean {
  if (typeof window === 'undefined' || !isAnalyticsAllowed()) return false;
  // Global Privacy Control: chi lo attiva nel browser non viene tracciato da Meta.
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl !== true;
}

function browserSafe(): boolean {
  return (
    isMetaBrowserSafeUrl(window.location.pathname, window.location.search) &&
    isMetaSafeReferrer(document.referrer, window.location.hostname)
  );
}

function readCookie(name: string): string | undefined {
  return document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`))?.[1];
}

function writeCookie(name: string, value: string): void {
  const domain = window.location.hostname.endsWith('nightlifemilan.com') ? '; domain=.nightlifemilan.com' : '';
  document.cookie = `${name}=${value}; path=/; max-age=${META_COOKIE_MAX_AGE}; samesite=lax; secure${domain}`;
}

/**
 * Salva subito il clic sull'inserzione (_fbc) e l'id del browser (_fbp) senza aspettare lo script di Meta:
 * se è lento, bloccato o non caricato su questo indirizzo, il server li riceve comunque.
 * Ritorna true se la pagina è un nuovo arrivo da un'inserzione.
 */
function ensureMetaCookies(): boolean {
  const fbc = buildFbc(window.location.search, readCookie('_fbc'), Date.now());
  if (fbc) writeCookie('_fbc', fbc);
  if (!cleanFbCookie(readCookie('_fbp'))) {
    writeCookie('_fbp', `fb.1.${Date.now()}.${Math.floor(1e9 + Math.random() * 9e9)}`);
  }
  return Boolean(fbc);
}

function sendToServer(name: MetaMirroredEvent, eventId: string, data: MetaCustomData): void {
  const body = JSON.stringify({ name, eventId, path: window.location.pathname, data });
  if (!navigator.sendBeacon?.('/api/meta/events', body)) {
    fetch('/api/meta/events', { method: 'POST', body, keepalive: true }).catch(() => {});
  }
}

/** Id della visita già mandata dal server, da riusare nel browser: Meta ne conta una. */
let landing: { path: string; eventId: string } | null = null;

/** Arrivo da un'inserzione Meta: il clic si salva e la visita parte anche dal server. */
export function captureMetaAdClick(): void {
  try {
    if (!/[?&]fbclid=/.test(window.location.search)) return;
    if (!isMetaAllowed() || isMetaSensitivePath(window.location.pathname) || !ensureMetaCookies()) return;
    landing = { path: window.location.pathname, eventId: newEventId() };
    sendToServer('PageView', landing.eventId, {});
  } catch {
    // il tracking non deve mai rompere la UI
  }
}

function sendPageView(): void {
  const path = window.location.pathname;
  if (!initialized || path === lastPageViewPath || !browserSafe()) return;
  lastPageViewPath = path;
  if (landing?.path === path) window.fbq?.('track', 'PageView', {}, { eventID: landing.eventId });
  else window.fbq?.('track', 'PageView');
  landing = null;
}

export function ensureMetaPixelLoaded(): void {
  try {
    if (initialized || !isMetaAllowed() || !browserSafe()) return;
    initialized = true;
    if (!window.fbq) {
      const fbq = function (...args: unknown[]) {
        if (fbq.callMethod) fbq.callMethod(...args);
        else fbq.queue.push(args);
      } as Fbq;
      fbq.queue = [];
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = '2.0';
      window.fbq = fbq;
      window._fbq = window._fbq || fbq;
    }
    // Niente PageView automatici sui cambi di indirizzo né lettura automatica di pulsanti e moduli:
    // decidiamo noi cosa parte e da quali pagine.
    window.fbq.disablePushState = true;
    window.fbq('set', 'autoConfig', false, META_PIXEL_ID);
    window.fbq('init', META_PIXEL_ID);
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);
    sendPageView();
  } catch {
    // il tracking non deve mai rompere la UI
  }
}

/** Da chiamare a ogni cambio pagina: parte solo se il pixel è già caricato. */
export function trackMetaPageView(): void {
  try {
    if (isMetaAllowed()) sendPageView();
  } catch {
    // il tracking non deve mai rompere la UI
  }
}

function newEventId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** Vero solo la prima volta che questa persona si mette in lista: modulo e poi WhatsApp contano una conversione. */
function firstListSignup(): boolean {
  try {
    if (localStorage.getItem('nlm_meta_lista') === META_LIST_KEY) return false;
    localStorage.setItem('nlm_meta_lista', META_LIST_KEY);
  } catch {
    // memoria del browser spenta: meglio contare che perdere la conversione
  }
  return true;
}

/** Evento del sito -> Meta, dal browser e dal server con lo stesso event_id (Meta ne conta uno). */
export function trackMetaSiteEvent(siteEvent: string, data: MetaCustomData = {}): void {
  try {
    const name = META_EVENT_BY_SITE_EVENT[siteEvent];
    if (!name || !isMetaAllowed() || isMetaSensitivePath(window.location.pathname)) return;
    ensureMetaCookies();
    ensureMetaPixelLoaded();
    const names = isMetaListSignup(siteEvent, window.location.pathname)
      ? firstListSignup() ? META_LIST_EVENTS : []
      : [name];
    for (const n of names) {
      const eventId = newEventId();
      const payload = n === 'Purchase' ? metaListPurchaseData() : data;
      if (initialized && browserSafe()) {
        window.fbq?.(isStandardMetaEvent(n) ? 'track' : 'trackCustom', n, payload, { eventID: eventId });
      }
      sendToServer(n, eventId, payload);
    }
  } catch {
    // il tracking non deve mai rompere la UI
  }
}
