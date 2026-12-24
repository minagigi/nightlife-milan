'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Checkout and thank-you pages show only header, purchased service, payment and footer.
 * `alsoOn` hides the children on every path containing that text too.
 */
export default function HideOnCheckout({ children, alsoOn }: { children: ReactNode; alsoOn?: string }) {
  const path = usePathname() || '';
  return /\/(checkout|thank-you)(\/|$)/.test(path) || (alsoOn && path.includes(alsoOn)) ? null : <>{children}</>;
}
