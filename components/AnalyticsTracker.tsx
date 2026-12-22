'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackEvent } from '@/lib/analytics';
import { trackMetaPageView } from '@/lib/metaPixel';
import {
  isSiteWhatsAppUrl,
  normalizeWhatsAppHrefForPage,
  resolveFullPageUrl,
  resolveWhatsAppLocale,
} from '@/lib/conciergeBooking';

const WHATSAPP_RE = /\/\/(wa\.me|api\.whatsapp\.com)\//i;

function normalizeSingleAnchor(a: HTMLAnchorElement, currentPath?: string) {
  const rawHref = a.getAttribute('href');
  if (!rawHref || !isSiteWhatsAppUrl(rawHref)) return;
  const locale = resolveWhatsAppLocale(currentPath || window.location.pathname);
  const pageUrl = currentPath
    ? resolveFullPageUrl(`${currentPath}${window.location.search || ''}`, locale)
    : resolveFullPageUrl(window.location.href, locale);
  const normalized = normalizeWhatsAppHrefForPage(rawHref, locale, pageUrl);
  if (normalized && normalized !== rawHref) {
    a.setAttribute('href', normalized);
  }
}

function syncDocumentWhatsAppLinks(currentPath?: string) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const pageUrl = currentPath
    ? resolveFullPageUrl(`${currentPath}${window.location.search || ''}`, resolveWhatsAppLocale(currentPath))
    : resolveFullPageUrl(window.location.href, resolveWhatsAppLocale(window.location.pathname));
  const locale = resolveWhatsAppLocale(currentPath || window.location.pathname);

  const anchors = document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me"], a[href*="api.whatsapp.com"]');
  anchors.forEach((a) => {
    const rawHref = a.getAttribute('href');
    if (!rawHref || !isSiteWhatsAppUrl(rawHref)) return;
    const normalized = normalizeWhatsAppHrefForPage(rawHref, locale, pageUrl);
    if (normalized && normalized !== rawHref) {
      a.setAttribute('href', normalized);
    }
  });
}

/**
 * Tracker globale montato una volta nel layout:
 * - pageview a ogni navigazione;
 * - normalizzazione leggera O(1) su hover/focus/click dei link WhatsApp (+39 351 912 7047)
 *   più passata in idle, evitando MutationObserver costosi sul main thread durante l'idratazione;
 * - delega dei click a livello documento per i link in uscita verso WhatsApp / Xceed.
 */
export default function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const idleWin = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let timerId: number | null = null;
    let idleId: number | null = null;

    if (typeof idleWin.requestIdleCallback === 'function') {
      idleId = idleWin.requestIdleCallback(() => syncDocumentWhatsAppLinks(pathname || undefined), { timeout: 1800 });
    } else {
      timerId = window.setTimeout(() => syncDocumentWhatsAppLinks(pathname || undefined), 1200);
    }

    const onAnchorHint = (e: Event) => {
      const target = e.target as HTMLElement | null;
      const a = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (a) normalizeSingleAnchor(a, pathname || undefined);
    };

    document.addEventListener('pointerover', onAnchorHint, { passive: true });
    document.addEventListener('focusin', onAnchorHint, { passive: true });

    return () => {
      if (idleId !== null && typeof idleWin.cancelIdleCallback === 'function') {
        idleWin.cancelIdleCallback(idleId);
      }
      if (timerId !== null) window.clearTimeout(timerId);
      document.removeEventListener('pointerover', onAnchorHint);
      document.removeEventListener('focusin', onAnchorHint);
    };
  }, [pathname]);

  useEffect(() => {
    if (!pathname || pathname.includes('/analytics')) return;
    trackMetaPageView();
    trackEvent('pageview', {
      page_path: pathname,
      referrer: document.referrer ? new URL(document.referrer).hostname : undefined,
    });
  }, [pathname]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      const a = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a) return;
      normalizeSingleAnchor(a);
      const href = a.href;
      const source = a.getAttribute('data-analytics-source') || 'link';
      const page_path = window.location.pathname;

      if (WHATSAPP_RE.test(href)) {
        trackEvent('whatsapp_click', { source, page_path });
      } else if (href.includes('xceed.me')) {
        trackEvent('xceed_click', { source, page_path });
      }
    }
    document.addEventListener('click', onClick, { capture: true, passive: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
