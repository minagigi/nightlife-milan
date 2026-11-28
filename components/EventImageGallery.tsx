'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { EventVisualGallery } from '@/lib/eventVisualGallery';
import { getEventGalleryControls } from '@/lib/eventPageControls';

export default function EventImageGallery({ gallery, locale }: { gallery: EventVisualGallery; locale: string }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeImage = activeIndex === null ? null : gallery.images[activeIndex];
  const controls = getEventGalleryControls(locale);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowLeft') setActiveIndex((index) => index === null ? null : (index - 1 + gallery.images.length) % gallery.images.length);
      if (event.key === 'ArrowRight') setActiveIndex((index) => index === null ? null : (index + 1) % gallery.images.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, gallery.images.length]);

  return (
    <section className="mt-14 border-t border-white/10 pt-10" aria-labelledby="event-gallery-heading" data-event-section="gallery">
      <h2 id="event-gallery-heading" className="text-2xl font-serif font-bold text-champagne mb-6">
        {gallery.heading}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-6 not-prose">
        {gallery.images.map((image, index) => (
          <figure key={image.src} className={index === 0 ? 'min-[900px]:col-span-2' : ''}>
            <button
              type="button"
              className="group relative block w-full aspect-[4/5] max-w-[540px] mx-auto overflow-hidden rounded-lg border border-white/10 bg-[#050505] focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              onClick={() => setActiveIndex(index)}
              aria-label={image.alt}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                unoptimized
                priority={index === 0}
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover motion-reduce:transition-none"
              />
            </button>
          </figure>
        ))}
      </div>

      {activeImage && activeIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" role="dialog" aria-modal="true" aria-label={activeImage.title}>
          <button
            type="button"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/40 text-white hover:border-champagne hover:text-champagne focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            onClick={() => setActiveIndex(null)}
            aria-label={controls.closeGallery}
          >
            <X size={22} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="absolute left-3 sm:left-6 grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/40 text-white hover:border-champagne hover:text-champagne focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            onClick={() => setActiveIndex((activeIndex - 1 + gallery.images.length) % gallery.images.length)}
            aria-label={controls.previousImage}
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
          <div className="relative h-[min(78vh,820px)] w-[min(92vw,820px)]">
            <Image src={activeImage.src} alt={activeImage.alt} title={activeImage.title} fill unoptimized sizes="92vw" className="object-contain" priority />
          </div>
          <button
            type="button"
            className="absolute right-3 sm:right-6 grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/40 text-white hover:border-champagne hover:text-champagne focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            onClick={() => setActiveIndex((activeIndex + 1) % gallery.images.length)}
            aria-label={controls.nextImage}
          >
            <ChevronRight size={24} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
