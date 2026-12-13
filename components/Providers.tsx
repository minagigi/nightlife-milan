'use client';

import React, { Suspense, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { FavoritesProvider, useFavorites } from './FavoritesContext';
import { isInternalAdminPath } from './HidePublicSiteChrome';
import { SinglePassCartProvider, useSinglePassCart } from './single-pass/SinglePassCartContext';
import AttributionTracker from './single-pass/AttributionTracker';

// Code-split closed-by-default overlays with ssr: false so neither motion/react
// nor cart/slug catalogs enter the initial SSR/hydration bundle on public pages.
const FavoritesDrawer = dynamic(() => import('./FavoritesDrawer'), { ssr: false });
const SinglePassCartDrawer = dynamic(() => import('./single-pass/SinglePassCartDrawer'), { ssr: false });
const SiteImageLightbox = dynamic(() => import('./SiteImageLightbox'), { ssr: false });

function FavoritesDrawerGate({ lang }: { lang: string }) {
  const { isDrawerOpen } = useFavorites();
  const [everOpened, setEverOpened] = useState(false);

  useEffect(() => {
    if (isDrawerOpen) setEverOpened(true);
  }, [isDrawerOpen]);

  if (!isDrawerOpen && !everOpened) return null;
  return <FavoritesDrawer lang={lang} />;
}

function SinglePassCartDrawerGate({ lang }: { lang: string }) {
  const { isCartOpen } = useSinglePassCart();
  const [everOpened, setEverOpened] = useState(false);

  useEffect(() => {
    if (isCartOpen) setEverOpened(true);
  }, [isCartOpen]);

  if (!isCartOpen && !everOpened) return null;
  return <SinglePassCartDrawer lang={lang} />;
}

export function Providers({ children, lang }: { children: React.ReactNode; lang: string }) {
  const pathname = usePathname();
  const isAdmin = isInternalAdminPath(pathname);

  return (
    <FavoritesProvider>
      <SinglePassCartProvider locale={lang}>
        {!isAdmin && (
          <Suspense fallback={null}>
            <AttributionTracker />
          </Suspense>
        )}
        {children}
        {!isAdmin && (
          <>
            <FavoritesDrawerGate lang={lang} />
            <SinglePassCartDrawerGate lang={lang} />
            <SiteImageLightbox locale={lang} />
          </>
        )}
      </SinglePassCartProvider>
    </FavoritesProvider>
  );
}
