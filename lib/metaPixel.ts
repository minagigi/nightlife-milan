'use client';

import { isAnalyticsAllowed } from './analyticsBotGuard';
import {
  META_EVENT_BY_SITE_EVENT,
  META_PIXEL_ID,
  isMetaBrowserSafeUrl,
  isMetaSafeReferrer,
  isMetaSensitivePath,
  isStandardMetaEvent,
  type MetaCustomData,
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

function sendPageView(): void {
  const path = window.location.pathname;
  if (!initialized || path === lastPageViewPath || !browserSafe()) return;
  lastPageViewPath = path;
  window.fbq?.('track', 'PageView');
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

/** Evento del sito -> Meta, dal browser e dal server con lo stesso event_id (Meta ne conta uno). */
export function trackMetaSiteEvent(siteEvent: string, data: MetaCustomData = {}): void {
  try {
    const name = META_EVENT_BY_SITE_EVENT[siteEvent];
    if (!name || !isMetaAllowed() || isMetaSensitivePath(window.location.pathname)) return;
    ensureMetaPixelLoaded();
    const eventId = newEventId();
    if (initialized && browserSafe()) {
      window.fbq?.(isStandardMetaEvent(name) ? 'track' : 'trackCustom', name, data, { eventID: eventId });
    }
    const body = JSON.stringify({ name, eventId, path: window.location.pathname, data });
    if (!navigator.sendBeacon?.('/api/meta/events', body)) {
      fetch('/api/meta/events', { method: 'POST', body, keepalive: true }).catch(() => {});
    }
  } catch {
    // il tracking non deve mai rompere la UI
  }
}
