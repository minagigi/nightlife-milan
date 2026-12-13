import EditorialPageSections from '@/components/EditorialPageSections';
import PageContextualToc from '@/components/PageContextualToc';
import { getTocLabel35 } from '@/lib/i18n/contextualSilo35';
import type { LocaleCode } from '@/lib/i18n/locales';
import Image from 'next/image';
import { Metadata } from 'next';
import Link from '@/components/LocalizedLink';
import EventCard from '@/components/EventCard';
import { HumanEventCarousel } from '@/components/HumanEventCarousel';
import { getAllCalendarEvents } from '@/lib/calendarEvents';
import { getEventDiscoveryItems } from '@/lib/eventDiscovery';
import { isFutureOrLiveEvent } from '@/lib/futureEventCutoff';
import { hreflangAlternates, canonicalPageUrl, localePrefix, getLocaleDef, DEFAULT_LOCALE } from '@/lib/i18n/locales';
import { tr } from '@/lib/i18n/t';
import { seoRobots, seoTitle, withWhatsApp } from '@/lib/seoMetadata';

export const revalidate = 1800;
export const maxDuration = 60;

// Prerendera en/it al build + abilita l'ISR per TUTTI i locale (senza
// generateStaticParams la route dinamica veniva ri-renderizzata a ogni richiesta,
// pagando il fetch ~33s ogni volta invece di servire l'HTML cacheato).
export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'it' }];
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
  const def = getLocaleDef(locale) || getLocaleDef(DEFAULT_LOCALE)!;
  const canonical = canonicalPageUrl(baseUrl, locale, '/events/past');
  const title = seoTitle(tr(locale, 'Past Events in Milan | Nightlife Milan Archive', 'Eventi Passati a Milano | Archivio Nightlife Milan'));
  const description = withWhatsApp(tr(
    locale,
    'Browse past nightlife events in Milan — clubs, aperitivo and special nights. Full line-ups, programmes and FAQ preserved for every past night.',
    'Sfoglia gli eventi passati della nightlife milanese — club, aperitivo e serate speciali. Line-up, programmi e FAQ di ogni serata restano consultabili.'
  ), locale);
  return {
    title,
    description,
    alternates: { canonical, languages: hreflangAlternates(baseUrl, '/events/past') },
    robots: seoRobots(locale),
    openGraph: {
      title, description, url: canonical, type: 'website', siteName: 'Nightlife Milan',
      locale: def.ogLocale,
      images: [{ url: `${baseUrl}/images/milan-nightclub-luxury-vip-champagne.webp`, width: 1200, height: 630 }],
    },
  };
}

export default async function PastEventsPage({ params }: Props) {
  const { locale } = await params;
  const lp = localePrefix(locale);
  const nowMs = Date.now();

  // Regola 13 dic 2026: nessuna galleria del sito espone card di eventi passati.
  // Le singole schede storiche restano online al loro URL diretto per archivio SEO,
  // mentre il carosello della pagina mostra esclusivamente gli eventi futuri attivi.
  const upcomingItems = getEventDiscoveryItems(await getAllCalendarEvents(), locale)
    .filter(({ event }) => isFutureOrLiveEvent({ startISO: event.dateISO, endISO: event.endDateISO }, nowMs))
    .slice(0, 18);

  const heading = tr(locale, 'Event Archive & Upcoming Schedule', 'Archivio Edizioni & Prossimi Eventi in Programma');
  const sub = tr(
    locale,
    'Completed editions remain accessible via their direct archive URLs. Below you find exclusively upcoming confirmed nights across Milan partner venues.',
    'Le edizioni concluse restano consultabili tramite i rispettivi indirizzi diretti. Nelle gallerie del sito mostriamo esclusivamente le prossime serate confermate nei locali partner.'
  );
  const archiveNote = tr(
    locale,
    'Past editions are hidden from active galleries so every card below is bookable in the future.',
    'Gli eventi già trascorsi non vengono mostrati nelle gallerie attive: tutte le schede qui sotto riguardano date future prenotabili.'
  );

  return (
    <main className="bg-[#050505] text-[#F6F1E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-10">
        <p className="text-champagne text-xs tracking-[0.3em] uppercase mb-3">{tr(locale, 'Archive & Upcoming', 'Archivio & Prossime Date')}</p>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">{heading}</h1>
        <p className="text-white/60 max-w-2xl leading-relaxed">{sub}</p>
      </div>

      <PageContextualToc
        locale={locale}
        variant="compact"
        items={[
          { id: 'archivio-serate', label: getTocLabel35(locale, 'archive') },
          { id: 'prossimi-eventi-attivi', label: getTocLabel35(locale, 'calendar') },
          { id: 'categorie-eventi', label: getTocLabel35(locale, 'categories') },
          { id: 'silo-correlati', label: getTocLabel35(locale, 'related') },
        ]}
      />

      <section id="archivio-serate" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <h2 className="font-serif text-2xl md:text-3xl text-white mb-4">
          {getTocLabel35(locale, 'archive')}
        </h2>
        <p className="text-white/70 max-w-3xl leading-relaxed">{archiveNote}</p>
      </section>

      <section id="prossimi-eventi-attivi" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 py-12 border-t border-white/10">
        <h2 className="font-serif text-2xl md:text-3xl text-white mb-6">
          {getTocLabel35(locale, 'calendar')}
        </h2>
        {upcomingItems.length > 0 && (
          <div className="mb-8">
            <HumanEventCarousel locale={locale} ariaLabel={getTocLabel35(locale, 'calendar')}>
              {upcomingItems.map(({ event, venue }) => (
                <EventCard key={event.id} event={event} venue={venue} lang={locale} />
              ))}
            </HumanEventCarousel>
          </div>
        )}
        <div className="flex flex-wrap gap-4 pt-2">
          <Link href={`${lp}/events/tonight`} className="px-5 py-2.5 border border-champagne/40 text-champagne hover:bg-champagne hover:text-[#050505] transition-colors text-xs font-mono uppercase tracking-wider">
            {getTocLabel35(locale, 'tonight')} →
          </Link>
          <Link href={`${lp}/events/this-week`} className="px-5 py-2.5 border border-white/20 text-white/80 hover:border-champagne hover:text-champagne transition-colors text-xs font-mono uppercase tracking-wider">
            {getTocLabel35(locale, 'weekend')} →
          </Link>
          <Link href={`${lp}/vip-tables`} className="px-5 py-2.5 border border-white/20 text-white/80 hover:border-champagne hover:text-champagne transition-colors text-xs font-mono uppercase tracking-wider">
            {getTocLabel35(locale, 'pricing')} →
          </Link>
          <Link href={`${lp}/events`} className="px-5 py-2.5 border border-white/20 text-white/80 hover:border-champagne hover:text-champagne transition-colors text-xs font-mono uppercase tracking-wider">
            ← {tr(locale, 'Upcoming events', 'Eventi in programma')}
          </Link>
        </div>
      </section>

      <EditorialPageSections locale={locale as LocaleCode} path={`${localePrefix(locale)}/events/past`} />
    </main>
  );
}
