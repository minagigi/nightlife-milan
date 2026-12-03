'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import { usePathname } from 'next/navigation';
import {
  ENABLED_LOCALES,
  LOCALES,
  getLocaleDef,
  localePrefix,
  type LocaleCode,
} from '@/lib/i18n/localeRegistry';

const ANY_LOCALE_RE = new RegExp(`^\\/(${LOCALES.map((l) => l.code).join('|')})(\\/|$)`);

function rememberLocaleChoice(code: string) {
  if (typeof document === 'undefined') return;
  const secure = typeof window !== 'undefined' && window.location.protocol === 'https:' ? ';secure' : '';
  document.cookie = `NEXT_LOCALE=${code};path=/;max-age=31536000;samesite=lax${secure}`;
}

function resolveFooterLanguageHref(targetCode: LocaleCode, fallbackPathname: string | null): string {
  const defaultHref = localePrefix(targetCode) || '/';
  if (typeof document !== 'undefined') {
    const hreflangCode = getLocaleDef(targetCode)?.hreflang || targetCode;
    const altLink = (
      document.querySelector(`link[rel="alternate"][hreflang="${hreflangCode}"]`) ||
      document.querySelector(`link[rel="alternate"][hreflang="${targetCode}"]`)
    ) as HTMLLinkElement | null;
    if (altLink?.href) {
      try {
        const parsed = new URL(altLink.href).pathname;
        if (parsed && parsed !== '/') return parsed;
        if (parsed === '/' && targetCode === 'en') return '/';
      } catch {
        // Fallback below
      }
    }
  }

  const activePathname =
    (typeof window !== 'undefined' && window.location.pathname) || fallbackPathname;
  if (!activePathname || activePathname === '/') {
    return defaultHref;
  }

  const pathWithoutLocale = activePathname.replace(ANY_LOCALE_RE, '/');
  const prefix = localePrefix(targetCode);
  if (pathWithoutLocale === '/') {
    return defaultHref;
  }
  return prefix ? `${prefix}${pathWithoutLocale}` : pathWithoutLocale;
}

export default function FooterLanguageLinks({ currentLocale }: { currentLocale: LocaleCode }) {
  const pathname = usePathname();
  const [resolvedHrefs, setResolvedHrefs] = useState<Partial<Record<LocaleCode, string>>>({});

  useEffect(() => {
    const nextMap: Partial<Record<LocaleCode, string>> = {};
    for (const loc of ENABLED_LOCALES) {
      nextMap[loc.code] = resolveFooterLanguageHref(loc.code, pathname);
    }
    setResolvedHrefs(nextMap);
  }, [pathname, currentLocale]);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, targetCode: LocaleCode) => {
    rememberLocaleChoice(targetCode);
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    const targetHref = resolveFooterLanguageHref(targetCode, pathname);
    window.location.assign(targetHref);
  };

  return (
    <div
      data-footer-language-switcher="true"
      className="flex flex-wrap justify-center lg:justify-end gap-x-3 gap-y-1 font-sans text-[#C2B9AA] text-[13px] lg:max-w-[50%]"
    >
      {ENABLED_LOCALES.map((l) => {
        const isActive = l.code === currentLocale;
        const href = resolvedHrefs[l.code] || localePrefix(l.code) || '/';
        return (
          <a
            key={l.code}
            href={href}
            lang={l.hreflang}
            aria-label={l.nativeName}
            aria-current={isActive ? 'page' : undefined}
            onClick={(event) => handleClick(event, l.code)}
            onAuxClick={(event) => {
              if (event.button === 1) rememberLocaleChoice(l.code);
            }}
            className={`inline-flex min-h-7 min-w-7 items-center justify-center px-1.5 transition-colors uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] ${
              isActive
                ? 'text-[#F6F1E7] font-semibold underline underline-offset-4'
                : 'hover:text-[#F6F1E7]'
            }`}
          >
            {l.code}
          </a>
        );
      })}
    </div>
  );
}
