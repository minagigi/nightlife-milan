'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { EventVisualGallery } from '@/lib/eventVisualGallery';
import { getEventGalleryControls } from '@/lib/eventPageControls';

export default function EventImageGallery({ gallery, locale }: { gallery: EventVisualGallery; locale: string }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const activeImage = activeIndex === null ? null : gallery.images[activeIndex];
  const controls = getEventGalleryControls(locale);

  useEffect(() => {
    setMounted(true);
  }, []);

  const requestClose = useCallback(() => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    } else {
      setActiveIndex(null);
    }
  }, []);

  useLayoutEffect(() => {
    if (!mounted || activeIndex === null || !activeImage) return;
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [mounted, activeIndex, activeImage]);

  return (
    <section className="mt-14 border-t border-white/10 pt-10" aria-labelledby="event-gallery-heading" data-event-section="gallery">
      <h2 id="event-gallery-heading" className="text-2xl font-serif font-bold text-champagne mb-6">
        {gallery.heading}
      </h2>

      <div className="grid grid-cols-1 min-[520px]:grid-cols-2 gap-x-4 gap-y-7 not-prose">
        {gallery.images.map((image, index) => (
          <figure key={image.src} className={index === 0 ? 'min-[900px]:col-span-2' : ''}>
            <button
              type="button"
              className={`group relative block w-full overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                !(image.src.includes('/generated/') || image.src.includes('/october-2026/') || image.src.includes('/halloween'))
                  ? 'aspect-[4/5] max-w-[540px] mx-auto'
                  : image.aspect === 'portrait'
                    ? 'aspect-[9/16] max-w-[520px] mx-auto'
                    : image.aspect === 'landscape'
                      ? 'aspect-[2/1]'
                      : image.aspect === 'five-four'
                        ? 'aspect-[5/4]'
                        : 'aspect-square'
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={image.title}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                unoptimized
                priority={index === 0}
                sizes={index === 0 ? '(max-width: 899px) 100vw, 66vw' : '(max-width: 519px) 100vw, 33vw'}
                className={`${
                  !(image.src.includes('/generated/') || image.src.includes('/october-2026/') || image.src.includes('/halloween'))
                    ? 'object-cover'
                    : 'object-contain'
                } motion-reduce:transition-none`}
              />
            </button>
          </figure>
        ))}
      </div>

      {mounted &&
        activeImage &&
        activeIndex !== null &&
        createPortal(
          <dialog
            ref={dialogRef}
            {...({ closedby: 'any' } as Record<string, string>)}
            aria-label={activeImage.title}
            onClose={() => setActiveIndex(null)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft') {
                event.preventDefault();
                setActiveIndex((idx) => (idx === null ? null : (idx - 1 + gallery.images.length) % gallery.images.length));
              } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                setActiveIndex((idx) => (idx === null ? null : (idx + 1) % gallery.images.length));
              }
            }}
            onClick={(event) => {
              if (event.target === event.currentTarget) requestClose();
            }}
            className="nlm-dialog fixed inset-0 z-50 m-0 h-[100dvh] max-h-none w-full max-w-none border-0 bg-black/90 p-4 text-white open:flex open:items-center open:justify-center"
          >
            <button
              type="button"
              autoFocus
              className="absolute end-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/40 text-white hover:border-champagne hover:text-champagne focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              onClick={requestClose}
              aria-label={controls.closeGallery}
            >
              <X size={22} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="absolute start-3 sm:start-6 grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/40 text-white hover:border-champagne hover:text-champagne focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              onClick={() => setActiveIndex((activeIndex - 1 + gallery.images.length) % gallery.images.length)}
              aria-label={controls.previousImage}
            >
              <ChevronLeft size={24} className="rtl:rotate-180" aria-hidden="true" />
            </button>
            <div className="relative h-[min(78vh,820px)] w-[min(92vw,820px)]">
              <Image src={activeImage.src} alt={activeImage.alt} fill unoptimized sizes="92vw" className="object-contain" priority />
            </div>
            <button
              type="button"
              className="absolute end-3 sm:end-6 grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/40 text-white hover:border-champagne hover:text-champagne focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              onClick={() => setActiveIndex((activeIndex + 1) % gallery.images.length)}
              aria-label={controls.nextImage}
            >
              <ChevronRight size={24} className="rtl:rotate-180" aria-hidden="true" />
            </button>
          </dialog>,
          document.body,
        )}
    </section>
  );
}
