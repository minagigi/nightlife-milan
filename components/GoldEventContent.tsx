'use client';

import { Ticket, Wine } from 'lucide-react';
import type { RichContentPayload } from '@/lib/richContentStore';
import type { LocalizedEventContent } from '@/lib/localizedEventContent';
import type { EventVisualGallery } from '@/lib/eventVisualGallery';
import { tr } from '@/lib/i18n/t';
import EventImageGallery from '@/components/EventImageGallery';
import { eventText } from '@/lib/eventPageLocale';
import { getEventLayoutSectionsCopy35 } from '@/lib/i18n/eventLayoutSections35';

export type GoldEventContentPart = 'all' | 'editorial' | 'offers' | 'faqs';

interface GoldEventContentProps {
  locale: string;
  data?: RichContentPayload;
  localized?: LocalizedEventContent;
  gallery?: EventVisualGallery | null;
  part?: GoldEventContentPart;
}

/**
 * Standard long-form event body styled to match the JustMe Milano Capodanno S17
 * editorial chapter system (#EAE3D5 Champagne for editorial, #F6F1E7 Carta Calda for offers & FAQs).
 */
export default function GoldEventContent({
  locale,
  data,
  localized,
  gallery,
  part = 'all',
}: GoldEventContentProps) {
  if (!data && !localized) return null;

  const s17 = getEventLayoutSectionsCopy35(locale).s17;
  const sections =
    localized?.sections ??
    data!.rewritten.sections.map((section) => ({
      icon: section.emoji,
      title: tr(locale, section.title, section.titleIt),
      body: tr(locale, section.body, section.bodyIt),
    }));
  const programme =
    localized?.programme ??
    data!.rewritten.programme.map((slot) => ({
      start: slot.start,
      end: slot.end,
      title: tr(locale, slot.title, slot.titleIt),
    }));
  const offers = localized?.offers ?? data!.offers;
  const affiliateUrl = localized?.affiliateUrl ?? data!.affiliateUrl;
  const faqs =
    localized?.faqs ??
    data!.rewritten.faqLong.map((faq) => ({
      question: tr(locale, faq.question, faq.questionIt),
      answer: tr(locale, faq.answer, faq.answerIt),
    }));

  const tables = offers.filter((offer) => offer.category === 'table');
  const tickets = offers.filter((offer) => offer.category === 'ticket');
  const guestlists = offers.filter((offer) => offer.category === 'guestlist');

  const programmeSection =
    programme.length > 0 ? (
      <section className="mt-8 border-t border-[#050505]/20 pt-6" data-event-section="programme">
        <h3 className="font-display text-xl font-bold uppercase text-[#050505] sm:text-2xl">
          {s17.programHeading}
        </h3>
        <ol className="mt-4 grid grid-cols-1 divide-y divide-[#050505]/15 border-t border-[#050505]/15 md:grid-cols-2 md:gap-x-8 lg:grid-cols-3">
          {programme.map((slot, index) => (
            <li key={`${slot.start}-${index}`} className="py-3.5">
              <span className="inline-block bg-[#050505] px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-[#F6F1E7]">
                {slot.start}
                {slot.end ? `–${slot.end}` : ''}
              </span>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#050505]">
                {slot.title}
              </p>
            </li>
          ))}
        </ol>
      </section>
    ) : null;

  const showEditorial = part === 'all' || part === 'editorial';
  const showOffers = part === 'all' || part === 'offers';
  const showFaqs = part === 'all' || part === 'faqs';

  if (
    part === 'offers' &&
    tickets.length === 0 &&
    tables.length === 0 &&
    guestlists.length === 0 &&
    localized?.bookingIntro
  ) {
    return null;
  }
  if (part === 'faqs' && faqs.length === 0) {
    return null;
  }

  return (
    <div className="mt-6" data-event-content={part === 'all' ? 'standard' : `standard-${part}`}>
      {showEditorial && localized?.programmeBeforeSections ? programmeSection : null}

      {showEditorial &&
        sections.map((section, index) => (
          <section
            key={`${section.title}-${index}`}
            className="mt-6 border-t border-[#050505]/15 pt-6"
            data-event-section="description"
          >
            <h3 className="font-display text-xl font-bold uppercase text-[#050505] sm:text-2xl">
              {section.title}
            </h3>
            <p className="mt-2 max-w-[68ch] text-base leading-relaxed text-[#24201B]">
              {section.body}
            </p>
          </section>
        ))}

      {showEditorial && !localized?.programmeBeforeSections ? programmeSection : null}

      {part === 'all' && gallery ? <EventImageGallery gallery={gallery} locale={locale} /> : null}

      {showOffers && (tickets.length > 0 || tables.length > 0 || guestlists.length > 0) && (
        <section className="space-y-4" data-event-section="offers">
          <div className="border-b border-[#050505] pb-3">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A453E]">
              {s17.pricingEyebrow}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold uppercase text-[#050505]">
              {s17.pricesLabel}
            </h3>
          </div>
          <div className="divide-y divide-[#050505]/18 border-y border-[#050505]/25 not-prose">
            {[...tickets, ...guestlists, ...tables].map((offer, index) => (
              <div
                key={`${offer.name}-${index}`}
                className="flex flex-wrap items-baseline justify-between gap-4 py-3.5"
              >
                <span className="font-display text-lg font-bold text-[#050505]">
                  {offer.name}
                </span>
                <span className="font-display text-2xl font-extrabold tabular-nums text-[#050505]">
                  {offer.price === 0
                    ? eventText(locale, 'Free', 'Gratis', 'Grátis')
                    : `€${offer.price}`}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {showOffers && !localized?.bookingIntro && affiliateUrl && (
        <div className="not-prose mt-5 flex flex-col gap-3 sm:flex-row">
          <a
            href={affiliateUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            data-analytics-source="gold_buy_tickets"
            className="flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#050505] px-6 py-3 font-sans text-xs font-extrabold uppercase tracking-[0.14em] text-[#F6F1E7] transition-colors hover:bg-[#1E1C19]"
          >
            <Ticket size={16} aria-hidden="true" />
            {s17.officialTicketsCta}
          </a>
          <a
            href={affiliateUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            data-analytics-source="gold_book_table"
            className="flex min-h-[48px] flex-1 items-center justify-center gap-2 border border-[#050505] bg-[#EAE3D5] px-6 py-3 font-sans text-xs font-extrabold uppercase tracking-[0.14em] text-[#050505] transition-colors hover:bg-[#FFFFFF]"
          >
            <Wine size={16} aria-hidden="true" />
            {eventText(locale, 'Book a Table', 'Prenota Tavolo', 'Reservar mesa')}
          </a>
        </div>
      )}

      {showFaqs && faqs.length > 0 && (
        <section id="faq-evento" className="scroll-mt-28" data-event-section="faqs">
          <h2 className="font-display text-2xl font-bold uppercase text-[#050505]">
            {getEventLayoutSectionsCopy35(locale).faqFallback.tocLabel}
          </h2>
          <div className="mt-4 divide-y divide-[#050505]/15 border-y border-[#050505]/15">
            {faqs.map((faq, index) => (
              <details key={`${faq.question}-${index}`} open={index < 2} className="group py-4">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 marker:hidden">
                  <h3 className="text-sm font-bold text-[#050505] sm:text-base">{faq.question}</h3>
                  <span
                    className="font-mono text-xl font-bold text-[#050505] transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="pt-2 text-sm leading-relaxed text-[#3D3830]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
