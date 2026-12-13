'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

const INTERNAL_ADMIN_PATH_RE = /^(?:\/[a-z]{2}(?:-[a-z]{2})?)?\/(?:crm|analytics|analitycs)(?:\/|$)/i;

export function isInternalAdminPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  return INTERNAL_ADMIN_PATH_RE.test(pathname);
}

/**
 * Isola completamente le aree interne (/crm e /analytics) da Header, Mega-Dropdown,
 * GlobalSearch, caroselli consigliati, Footer, WhatsApp flottante e tracker pubblici.
 * Sulle pagine pubbliche usa `display: contents` così il layout flex di `<body>` resta identico.
 */
export default function HidePublicSiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (isInternalAdminPath(pathname)) return null;
  return (
    <div data-public-site-chrome="true" className="contents">
      {children}
    </div>
  );
}
