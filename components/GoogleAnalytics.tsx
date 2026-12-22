'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ensureGoogleAnalyticsLoaded } from '@/lib/analytics';
import { captureMetaAdClick, ensureMetaPixelLoaded } from '@/lib/metaPixel';

const IMMEDIATE_LOAD_SEGMENT_RE = /\/(cart|carrello|checkout|cassa|thank-you)(\/|$)/i;

/** Arrivo da un annuncio Google o Meta: l'ID clic va letto subito, prima che la navigazione cambi l'URL. */
const AD_CLICK_RE = /[?&](gclid|gbraid|wbraid|fbclid)=/i;

/**
 * Mantiene il caricamento alla prima interazione sulle pagine SEO pubbliche
 * (Lighthouse ~100), ma carica immediatamente gtag.js sulle tappe transazionali
 * (carrello, checkout, thank-you) per garantire il recapito degli eventi d'acquisto.
 */
export default function GoogleAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    captureMetaAdClick();
    if (
      (pathname && IMMEDIATE_LOAD_SEGMENT_RE.test(pathname)) ||
      AD_CLICK_RE.test(window.location.search)
    ) {
      ensureGoogleAnalyticsLoaded();
      ensureMetaPixelLoaded();
      return;
    }

    const events = ['scroll', 'mousemove', 'touchstart', 'keydown', 'pointerdown'] as const;
    const cleanup = () => events.forEach((e) => window.removeEventListener(e, onInteract));

    function onInteract() {
      cleanup();
      ensureGoogleAnalyticsLoaded();
      ensureMetaPixelLoaded();
    }

    events.forEach((e) => window.addEventListener(e, onInteract, { once: true, passive: true }));
    return cleanup;
  }, [pathname]);

  return null;
}
