'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle, Phone, X } from 'lucide-react';
import { SITE_CONTACT } from '@/config/contact';
import { getVoiceCallButtonCopy } from '@/lib/voice/callButtonCopy35';
import { ALL_EVENT_DIR_TOKENS, resolveLocalizedDirToCanonical } from '@/lib/i18n/dirTokens35';
import {
  getWhatsAppConciergeBubbleCopy,
  type WhatsAppPageKind,
} from '@/lib/i18n/whatsappConciergeBubble35';
import { LOCALES } from '@/lib/i18n/localeRegistry';

const SESSION_KEY = 'nlm_wa_bubble_closed';
const CROSS_TAB_UNTIL_KEY = 'nlm_wa_bubble_closed_until';
const SESSION_SLIDING_TTL_MS = 8 * 60 * 60 * 1000;
const AUTO_OPEN_DELAY_MS = 7000;

const LOCALE_SET = new Set<string>(LOCALES.map((l) => l.code));
const EVENT_DIR_SET = new Set<string>(ALL_EVENT_DIR_TOKENS.map((d) => d.toLowerCase()));
const BASE_CAPODANNO_CAT_SET = new Set<string>([
  'capodanno-2027',
  'capodanno-solo-traveler-milano',
  'capodanno-single-milano',
  'capodanno-luna-di-miele-milano',
  'capodanno-social-table-milano',
  'capodanno-discoteche-milano',
  'capodanno-locali-cenone-milano',
  'capodanno-hotel-5-stelle-ville-castelli',
  'capodanno-hotel-lusso-milano',
  'capodanno-ville-castelli-milano',
  'capodanno-rooftop-milano',
  'capodanno-famiglie-bambini-milano',
  'capodanno-coppie-romantico-milano',
  'capodanno-over-30-40-milano',
  'capodanno-techno-elettronica-milano',
  'capodanno-latino-reggaeton-hiphop-milano',
  'capodanno-economico-low-cost-milano',
  'capodanno-terme-spa-baita-montagna',
  'capodanno-terme-spa-lombardia',
  'capodanno-montagna-alpi',
  'capodanno-lago-como-garda',
  'capodanno-speciale',
  'capodanno-lombardia',
  'capodanno-in-piazza',
]);

function isDismissedInCurrentSession(): boolean {
  try {
    if (typeof window === 'undefined') return false;
    if (window.sessionStorage.getItem(SESSION_KEY) === '1') {
      return true;
    }
    const rawUntil = window.localStorage.getItem(CROSS_TAB_UNTIL_KEY);
    if (rawUntil) {
      const until = Number(rawUntil);
      if (Number.isFinite(until) && until > Date.now()) {
        window.sessionStorage.setItem(SESSION_KEY, '1');
        return true;
      }
      if (Number.isFinite(until) && until <= Date.now()) {
        window.localStorage.removeItem(CROSS_TAB_UNTIL_KEY);
      }
    }
  } catch {
    // Storage restricted (e.g. private sandbox)
  }
  return false;
}

function persistSessionDismissal(): void {
  try {
    if (typeof window === 'undefined') return;
    window.sessionStorage.setItem(SESSION_KEY, '1');
    window.localStorage.setItem(CROSS_TAB_UNTIL_KEY, String(Date.now() + SESSION_SLIDING_TTL_MS));
  } catch {
    // Ignore storage errors
  }
}

function refreshSlidingDismissalIfActive(): void {
  try {
    if (typeof window === 'undefined') return;
    if (isDismissedInCurrentSession()) {
      window.localStorage.setItem(CROSS_TAB_UNTIL_KEY, String(Date.now() + SESSION_SLIDING_TTL_MS));
    }
  } catch {
    // Ignore storage errors
  }
}

function clampContextSubject(raw: string): string {
  const cleaned = raw
    .replace(/\s+/g, ' ')
    .replace(/\s*[|·—–-]\s*Nightlife Milan.*$/i, '')
    .trim();
  const colonIdx = cleaned.search(/\s*:\s+/);
  const concise =
    colonIdx >= 22 && cleaned.length > 56 ? cleaned.slice(0, colonIdx).trim() : cleaned;
  if (concise.length <= 58) return concise;
  const sliced = concise.slice(0, 56);
  const lastSpace = sliced.lastIndexOf(' ');
  const base = (lastSpace > 28 ? sliced.slice(0, lastSpace) : sliced)
    .replace(/[:;,.·—–-]+\s*$/u, '')
    .trim();
  return `${base}…`;
}

/**
 * Barra fissa «Parla ora con il concierge» (VoiceCallMobileBar) presente nella pagina?
 * Se c'è, la bolla WhatsApp le cede il posto in basso su mobile (16 dic: popup e bolla
 * coprivano la barra) e su desktop porta lei il richiamo alla chiamata, che lì manca.
 */
type VoiceDock = { height: number; voiceHref: string };

function detectVoiceDock(): VoiceDock | null {
  if (typeof document === 'undefined') return null;
  const bar = document.querySelector<HTMLElement>('[data-voice-call-bar]');
  if (!bar) return null;
  const voiceLink = bar.querySelector<HTMLAnchorElement>('a[data-voice-call-cta="bar"]');
  return { height: bar.offsetHeight, voiceHref: voiceLink?.getAttribute('href') || '' };
}

function sameDock(a: VoiceDock | null, b: VoiceDock | null): boolean {
  if (!a || !b) return a === b;
  return a.height === b.height && a.voiceHref === b.voiceHref;
}

function detectPageContext(
  pathname: string,
  capodannoCategorySlugs?: readonly string[],
): { kind: WhatsAppPageKind; subject: string } {
  const segments = (pathname || '/').split('/').filter(Boolean);
  const rest = segments.length > 0 && LOCALE_SET.has(segments[0]) ? segments.slice(1) : segments;

  let kind: WhatsAppPageKind = 'general';
  if (rest.length >= 2) {
    const firstSeg = rest[0].toLowerCase();
    const canonicalParent = resolveLocalizedDirToCanonical(firstSeg);
    const leaf = decodeURIComponent(rest[1] || '');
    const leafLower = leaf.toLowerCase();
    const isCapHub =
      BASE_CAPODANNO_CAT_SET.has(leafLower) ||
      Boolean(capodannoCategorySlugs?.some((s) => s.toLowerCase() === leafLower));
    if (canonicalParent === '/guides' || firstSeg === 'guide' || firstSeg === 'guides') {
      kind = 'guide';
    } else if (canonicalParent === '/clubs' || firstSeg === 'locali' || firstSeg === 'clubs') {
      kind = 'club';
    } else if (canonicalParent === '/events' || EVENT_DIR_SET.has(firstSeg)) {
      if (isCapHub) {
        kind = 'capodannoHub';
      } else if (['tonight', 'this-week', 'special', 'best', 'past', '18-plus', '21-plus', 'international', 'university-erasmus'].includes(leaf)) {
        kind = 'general';
      } else {
        kind = 'event';
      }
    }
  } else if (rest.length === 1) {
    const onlySeg = rest[0].toLowerCase();
    if (onlySeg.includes('capodanno') || onlySeg.includes('new-years-eve')) {
      kind = 'capodannoHub';
    }
  }

  let subject = '';
  if (typeof document !== 'undefined' && kind !== 'general') {
    const eventAttrEl = document.querySelector<HTMLElement>('[data-event-title]');
    const attrTitle = eventAttrEl?.getAttribute('data-event-title')?.trim();
    const h1Text = document.querySelector('main h1, #main-content h1, article h1')?.textContent?.trim();
    const rawSubject = attrTitle || h1Text || '';
    if (rawSubject) {
      subject = clampContextSubject(rawSubject);
    }
  }

  return { kind, subject };
}

export default function WhatsAppFloating({
  locale = 'en',
  capodannoCategorySlugs,
}: {
  locale?: string;
  capodannoCategorySlugs?: readonly string[];
}) {
  const pathname = usePathname() || '/';
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [overlayBlocking, setOverlayBlocking] = useState(false);
  const [overForm, setOverForm] = useState(false);
  const [pageCtx, setPageCtx] = useState<{ kind: WhatsAppPageKind; subject: string }>({
    kind: 'general',
    subject: '',
  });
  const [voiceDock, setVoiceDock] = useState<VoiceDock | null>(null);
  const timerRef = useRef<number | null>(null);

  const syncVoiceDock = useCallback(() => {
    const next = detectVoiceDock();
    setVoiceDock((prev) => (sameDock(prev, next) ? prev : next));
  }, []);

  // La barra della chiamata vive nella pagina: si ricontrolla a ogni cambio di rotta e di misura.
  useEffect(() => {
    const first = window.requestAnimationFrame(syncVoiceDock);
    const late = window.setTimeout(syncVoiceDock, 600);
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            syncVoiceDock();
          })
        : null;
    ro?.observe(document.documentElement);
    const voiceBar = document.querySelector('[data-voice-call-bar]');
    if (voiceBar) ro?.observe(voiceBar);
    return () => {
      window.cancelAnimationFrame(first);
      window.clearTimeout(late);
      ro?.disconnect();
    };
  }, [pathname, syncVoiceDock]);

  // Mentre il modulo delle donne (Aston) passa nella parte bassa dello schermo il tasto coprirebbe «Mettiti in lista».
  useEffect(() => {
    setOverForm(false);
    const box = document.getElementById('donne');
    if (!box || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setOverForm(e.isIntersecting), { rootMargin: '-75% 0px 0px 0px' });
    io.observe(box);
    return () => io.disconnect();
  }, [pathname]);

  const isInternalOrCheckout =
    /\/(?:crm|analytics|checkout)(?:\/|$)/i.test(pathname);

  const clearOpenTimer = useCallback(() => {
    if (timerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Sync cross-tab dismissal via storage events + mobile menu open state
  useEffect(() => {
    const initiallyDismissed = isDismissedInCurrentSession();
    setDismissed(initiallyDismissed);

    const onStorage = (event: StorageEvent) => {
      if (event.key === CROSS_TAB_UNTIL_KEY) {
        const until = Number(event.newValue || '0');
        if (Number.isFinite(until) && until > Date.now()) {
          clearOpenTimer();
          setDismissed(true);
          setBubbleOpen(false);
          try {
            window.sessionStorage.setItem(SESSION_KEY, '1');
          } catch {}
        }
      }
    };

    const onMobileMenu = (event: Event) => {
      const detail = (event as CustomEvent<{ open?: boolean }>).detail;
      setOverlayBlocking(Boolean(detail?.open));
    };

    window.addEventListener('storage', onStorage);
    window.addEventListener('nlm:mobile-menu', onMobileMenu);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('nlm:mobile-menu', onMobileMenu);
    };
  }, [clearOpenTimer]);

  // Update contextual subject on route navigation and manage 7-second auto-open timer
  useEffect(() => {
    if (isInternalOrCheckout) {
      clearOpenTimer();
      setBubbleOpen(false);
      return;
    }

    refreshSlidingDismissalIfActive();
    const alreadyDismissed = isDismissedInCurrentSession();
    setDismissed(alreadyDismissed);

    const syncContext = () => {
      setPageCtx(detectPageContext(pathname, capodannoCategorySlugs));
    };

    const rafId = window.requestAnimationFrame(syncContext);
    const settleId = window.setTimeout(syncContext, 280);

    if (alreadyDismissed) {
      clearOpenTimer();
      setBubbleOpen(false);
      return () => {
        window.cancelAnimationFrame(rafId);
        window.clearTimeout(settleId);
      };
    }

    // Auto-open after 7 seconds if not already open and not dismissed in this session
    if (!bubbleOpen && timerRef.current === null) {
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        // Dove c'è il modulo delle donne (Aston, 24 dic 2026) il riquadro coprirebbe campi e QR: resta il tasto tondo.
        if (!isDismissedInCurrentSession() && !document.getElementById('donne')) {
          setPageCtx(detectPageContext(window.location.pathname || pathname, capodannoCategorySlugs));
          syncVoiceDock();
          setBubbleOpen(true);
        }
      }, AUTO_OPEN_DELAY_MS);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleId);
    };
  }, [pathname, locale, capodannoCategorySlugs, isInternalOrCheckout, bubbleOpen, clearOpenTimer, syncVoiceDock]);

  useEffect(() => {
    return () => clearOpenTimer();
  }, [clearOpenTimer]);

  if (isInternalOrCheckout || overlayBlocking || overForm) {
    return null;
  }

  const copy = getWhatsAppConciergeBubbleCopy(locale);
  const messageBody =
    pageCtx.kind === 'event'
      ? copy.eventBody
      : pageCtx.kind === 'guide'
        ? copy.guideBody
        : pageCtx.kind === 'capodannoHub'
          ? copy.capodannoHubBody
          : pageCtx.kind === 'club'
            ? copy.clubBody
            : copy.generalBody;

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `https://nightlifemilan.com${pathname}`;
  const prefillText = pageCtx.subject
    ? `${copy.prefillPrefix} ${pageCtx.subject} (${pageUrl})`
    : `${copy.prefillPrefix} ${pageUrl}`;
  const waHref = `${SITE_CONTACT.whatsapp.link}?text=${encodeURIComponent(prefillText)}`;

  const handleDismiss = () => {
    clearOpenTimer();
    persistSessionDismissal();
    setDismissed(true);
    setBubbleOpen(false);
  };

  const hasDock = voiceDock !== null;
  const voiceHref = voiceDock?.voiceHref || '';
  const voiceCopy = voiceHref ? getVoiceCallButtonCopy(locale) : null;
  // Su mobile con la barra: tutto sale sopra la barra (altezza misurata), mai sopra i suoi pulsanti.
  const dockOffsetPx = voiceDock ? voiceDock.height : 0;

  return (
    <div
      data-floating-whatsapp-chat="true"
      data-wa-floating-root="true"
      data-wa-voice-dock={hasDock ? 'true' : undefined}
      data-no-lightbox="true"
      style={{ ['--wa-dock' as string]: `${dockOffsetPx}px` }}
      className="fixed bottom-[calc(var(--wa-dock)+1rem)] end-4 z-40 flex flex-col items-end gap-2.5 md:bottom-4"
    >
      {bubbleOpen && !dismissed && (
        <div
          data-wa-concierge-bubble="open"
          className="relative w-[min(20.5rem,calc(100vw-2rem))] border-2 border-[#050505] bg-[#F6F1E7] text-[#050505]"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#050505]/15 bg-[#EAE3D5] px-3.5 py-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="live-dot inline-block h-2 w-2 shrink-0 rounded-full bg-[#25D366]" aria-hidden="true" />
              <span className="truncate font-mono text-[13px] font-bold uppercase tracking-[0.06em] text-[#050505]">
                {copy.deskLabel}
              </span>
            </div>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label={copy.closeAria}
              data-wa-bubble-close="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#050505]/20 bg-[#F6F1E7] text-[#050505] transition-colors hover:bg-[#050505] hover:text-[#F6F1E7]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            data-wa-bubble-cta="true"
            className="block px-3.5 py-3 text-start transition-colors hover:bg-[#EFE8DA]"
          >
            {pageCtx.subject && (
              <p className="mb-1 truncate font-serif text-sm font-bold text-[#050505]">
                {pageCtx.subject}
              </p>
            )}
            <p className="font-sans text-[13px] leading-snug text-[#181512]">
              {messageBody}
            </p>
            <span className="mt-2.5 inline-flex min-h-[36px] w-full items-center justify-center bg-[#25D366] px-3 py-1.5 font-sans text-[13px] font-extrabold text-[#050505] transition-colors hover:bg-[#2EE472]">
              {copy.ctaHint}
            </span>
          </a>
          {voiceHref && voiceCopy && (
            // Solo desktop: su mobile la chiamata è già nella barra subito sotto.
            <a
              href={voiceHref}
              data-voice-call-cta="bubble"
              className="mx-3.5 mb-3 hidden min-h-[40px] items-center justify-center gap-2 border-2 border-[#050505] bg-[#F6F1E7] px-3 py-1.5 font-sans text-[13px] font-extrabold text-[#050505] transition-colors hover:bg-[#050505] hover:text-[#F6F1E7] md:flex"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              {voiceCopy.label}
            </a>
          )}
        </div>
      )}

      <div className="flex items-center gap-2.5">
        {voiceHref && voiceCopy && (
          // Desktop: richiamo fisso alla chiamata, sempre visibile accanto alla bolla.
          <a
            href={voiceHref}
            data-voice-call-cta="desktop-pill"
            className="hidden min-h-[56px] items-center gap-3 border-2 border-[#050505] bg-[#F6F1E7] px-4 py-2 text-start text-[#050505] shadow-[4px_4px_0_#050505] transition-colors hover:bg-white md:inline-flex"
          >
            <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="flex flex-col leading-tight">
              <span className="text-[13px] font-extrabold uppercase tracking-wider">{voiceCopy.label}</span>
              <span className="text-xs font-medium text-[#3A3631]">{voiceCopy.sub}</span>
            </span>
          </a>
        )}
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.openAria}
          className={`${hasDock ? 'hidden md:flex' : 'flex'} h-14 w-14 items-center justify-center rounded-full border-2 border-[#F6F1E7] bg-[#25D366] text-[#050505] transition-colors hover:bg-[#2EE472]`}
        >
          <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
