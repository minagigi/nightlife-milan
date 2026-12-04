'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/** Checkout pages show only header, purchased service, payment and footer. */
export default function HideOnCheckout({ children }: { children: ReactNode }) {
  return /\/checkout(\/|$)/.test(usePathname() || '') ? null : <>{children}</>;
}
