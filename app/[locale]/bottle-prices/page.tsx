import { Metadata } from 'next';
import { tr } from '@/lib/i18n/t';
import { hreflangAlternates, canonicalPageUrl, localePrefix } from '@/lib/i18n/locales';
import { getLocaleDef } from '@/lib/i18n/localeRegistry';
import Link from '@/components/LocalizedLink';
import { mockVenues } from '@/lib/data';
import {
  BOTTLE_LIST_ON_REQUEST_IDS,
  COMPARE_LISTS,
  COMPARE_ROWS,
  VENUE_BOTTLE_LISTS,
  comparePrice,
  fillBottleFacts,
  formatBottlePrice,
  formatListDate,
  isOlderThanAYear,
  type VenueBottleList,
} from '@/lib/bottleLists';
import { seoRobots, seoTitle, withWhatsApp } from '@/lib/seoMetadata';
import { getHubSeoMeta35 } from '@/lib/i18n/hubSeoMeta35';
import { getConciergeBookingUrl } from '@/lib/conciergeBooking';
import { VipQuoteCalculator, PrioritySixShowcase } from '@/components/NightlifeExpansionModules';
import Image from 'next/image';
import EditorialPageSections from '@/components/EditorialPageSections';
import PageContextualToc from '@/components/PageContextualToc';
import { getTocLabel35 } from '@/lib/i18n/contextualSilo35';
import type { LocaleCode } from '@/lib/i18n/locales';

export const revalidate = 86400;

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isIt = locale === 'it';
  const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
  const canonical = canonicalPageUrl(baseUrl, locale, '/bottle-prices');

  const meta35 = getHubSeoMeta35('bottle-prices', locale);
  const title = seoTitle(meta35.title);
  const description = withWhatsApp(meta35.description, locale);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: hreflangAlternates(baseUrl, '/bottle-prices'),
    },
    keywords: isIt
      ? ['prezzi bottiglie discoteche milano', 'listino bottle service milano', 'costo tavolo vip milano', 'champagne club milano', 'prezzi just me milano']
      : ['milan club bottle prices', 'bottle service milan price', 'vip table cost milan', 'champagne milan nightclub', 'just me milan prices'],
    robots: seoRobots(locale),
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'website',
      siteName: 'Nightlife Milan',
      locale: isIt ? 'it_IT' : 'en_US',
      images: [{ url: `${baseUrl}/images/pillars/bottle-prices-hero.webp`, width: 1200, height: 630, alt: tr(locale, 'Milan club bottle prices', 'Prezzi bottiglie club Milano') }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${baseUrl}/images/pillars/bottle-prices-hero.webp`],
      site: '@nightlifemilan',
    },
  };
}

type ListedVenue = { list: VenueBottleList; href?: string };

export default async function BottlePricesPage({ params }: Props) {
  const { locale } = await params;
  const lp = localePrefix(locale);
  const bcp47 = getLocaleDef(locale)?.hreflang || locale;

  const clubHref = (venueId?: string): string | undefined => {
    const venue = venueId ? mockVenues.find((v) => v.id === venueId) : undefined;
    if (!venue) return undefined;
    return `${lp}/clubs/${locale === 'it' && venue.slugs.it ? venue.slugs.it : venue.slugs.en}`;
  };
  const inGroup = (group: VenueBottleList['group']): ListedVenue[] =>
    VENUE_BOTTLE_LISTS.filter((l) => l.group === group).map((list) => ({ list, href: clubHref(list.venueId) }));
  const milanLists = inGroup('milan').filter((v) => v.list.bottles.length > 0);
  const brianzaLists = inGroup('brianza');
  // Listino bottiglie assente: si mostrano i tavoli confermati, se ci sono, e mai un prezzo inventato.
  const onRequest: ListedVenue[] = [
    ...inGroup('milan').filter((v) => v.list.bottles.length === 0),
    ...BOTTLE_LIST_ON_REQUEST_IDS.flatMap((id) => {
      const venue = mockVenues.find((v) => v.id === id);
      return venue
        ? [{ list: { venueId: id, name: venue.localizedContent.name.en, area: '', group: 'milan' as const, tables: [], bottles: [] }, href: clubHref(id) }]
        : [];
    }),
  ];

  const t = {
    book: tr(locale, 'Book →', 'Prenota →'),
    listDate: tr(locale, 'Price list: {date}', 'Listino: {date}'),
    old: tr(locale, 'This list is over a year old: we confirm the price before you book.', 'Questo listino ha più di un anno: confermiamo il prezzo prima della prenotazione.'),
    floor: tr(locale, 'Dance floor', 'Pista'),
    upTo: tr(locale, 'up to {n} people', 'fino a {n} persone'),
    perPerson: tr(locale, 'per person', 'a persona'),
    summer: tr(locale, 'Summer season only, May to September.', 'Solo stagione estiva, da maggio a settembre.'),
    early15: tr(locale, '15% off bottles ordered by 11:30 pm.', '15% di sconto sulle bottiglie ordinate entro le 23:30.'),
    bottle: tr(locale, 'Bottle', 'Bottiglia'),
  };

  const renderTables = (list: VenueBottleList) =>
    list.tables.length > 0 && (
      <ul className="flex flex-wrap gap-2 px-5 py-4">
        {list.tables.map((table) => (
          <li key={table.name} className="rounded-md border border-white/15 px-3 py-2 text-sm text-[#EAE3D5]">
            <span>{table.name === 'Pista' ? t.floor : table.name}</span>{' '}
            <strong className="whitespace-nowrap text-champagne">{formatBottlePrice(table.price)}</strong>
            {table.perPerson && <span className="text-[#C2B9AA]"> {t.perPerson}</span>}
            {table.guests && <span className="text-[#C2B9AA]"> · {t.upTo.replace('{n}', String(table.guests))}</span>}
          </li>
        ))}
      </ul>
    );

  const renderHeader = ({ list, href }: ListedVenue) => (
    <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-white/[0.03] p-5">
      <div>
        <h3 className="font-serif text-xl text-white">{list.name}</h3>
        {list.area && <p className="mt-1 text-sm text-[#C2B9AA]">{list.area}</p>}
        {list.listDate && (
          <p className="mt-1 text-sm text-[#EAE3D5]">{t.listDate.replace('{date}', formatListDate(list.listDate, bcp47))}</p>
        )}
      </div>
      {href && (
        <Link href={href} className="shrink-0 whitespace-nowrap py-1 text-sm text-champagne hover:underline">
          {t.book}
        </Link>
      )}
    </div>
  );

  const renderList = (venue: ListedVenue) => {
    const { list } = venue;
    const hasPrive = list.bottles.some((r) => r.prive !== undefined);
    const notes = [
      isOlderThanAYear(list.listDate) && t.old,
      list.note === 'summer' && t.summer,
      list.note === 'early15' && t.early15,
    ].filter(Boolean);
    return (
      <article key={list.name} className="overflow-hidden rounded-lg border border-white/10">
        {renderHeader(venue)}
        {notes.length > 0 && <p className="px-5 pt-4 text-sm text-champagne">{notes.join(' ')}</p>}
        {renderTables(list)}
        <table className="w-full border-collapse border-t border-white/10 text-sm">
          <thead>
            <tr className="border-b border-white/10 text-[#C2B9AA]">
              <th scope="col" className="px-5 py-3 text-start font-normal">{t.bottle}</th>
              <th scope="col" className="px-3 py-3 text-end font-normal">{hasPrive ? t.floor : '€'}</th>
              {hasPrive && <th scope="col" className="px-5 py-3 text-end font-normal">Privé</th>}
            </tr>
          </thead>
          <tbody>
            {list.bottles.map((row) => (
              <tr key={`${row.name}${row.size ?? ''}`} className="border-b border-white/5">
                <th scope="row" className="px-5 py-2.5 text-start font-normal text-[#F6F1E7]">
                  {row.name}
                  {row.size && <span className="text-[#C2B9AA]"> {row.size}</span>}
                </th>
                <td className="whitespace-nowrap px-3 py-2.5 text-end font-semibold tabular-nums text-champagne">{formatBottlePrice(row.floor)}</td>
                {hasPrive && (
                  <td className="whitespace-nowrap px-5 py-2.5 text-end tabular-nums text-[#EAE3D5]">
                    {row.prive !== undefined ? formatBottlePrice(row.prive) : ''}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </article>
    );
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: tr(locale, 'How much does a bottle cost at a Milan nightclub?', 'Quanto costa una bottiglia in discoteca a Milano?'),
        acceptedAnswer: {
          '@type': 'Answer',
          text: fillBottleFacts(tr(locale, 'On the Milan lists below a bottle of Smirnoff costs {smirnoff}, Grey Goose {goose}, Moët Brut {moet} and Dom Pérignon {dom}. Dance floor tables start at {table}. Quotes on WhatsApp: +39 351 912 7047.', 'Nei listini di Milano qui sotto una bottiglia di Smirnoff costa {smirnoff}, Grey Goose {goose}, Moët Brut {moet} e Dom Pérignon {dom}. I tavoli in pista partono da {table}. Preventivi su WhatsApp: +39 351 912 7047.')),
        },
      },
      {
        '@type': 'Question',
        name: tr(locale, 'What is the minimum spend for a VIP table in Milan?', 'Quanto è il minimo di spesa per un tavolo VIP a Milano?'),
        acceptedAnswer: {
          '@type': 'Answer',
          text: fillBottleFacts(tr(locale, 'Starting table at each club, with the number of guests where it is fixed: {tables}. You spend the whole amount on bottles and drinks.', 'Il tavolo di partenza in ogni locale, con il numero di persone dove è fisso: {tables}. L’importo si spende tutto in bottiglie e drink.')),
        },
      },
      {
        '@type': 'Question',
        name: tr(locale, 'Is bottle service mandatory with a VIP table?', 'Il servizio bottiglia è obbligatorio con il tavolo?'),
        acceptedAnswer: {
          '@type': 'Answer',
          text: tr(locale, 'Yes. At almost every Milan club the table is a minimum spend, and you use all of it on bottles and drinks.', 'Sì. In quasi tutti i club di Milano il tavolo è una spesa minima, da usare per intero in bottiglie e drink.'),
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="flex-1 bg-[#050505] text-[#F6F1E7] w-full pt-20 pb-20">
        {/* Breadcrumb */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="text-sm text-[#C2B9AA]">
            <ol className="list-none p-0 inline-flex">
              <li className="flex items-center">
                <Link href={localePrefix(locale) || '/'} className="hover:text-champagne transition-colors">Home</Link>
                <span className="mx-2">/</span>
              </li>
              <li className="text-champagne" aria-current="page">{tr(locale, 'Bottle Prices', 'Prezzi Bottiglie')}</li>
            </ol>
          </nav>
        </div>

        {/* Hero */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[540px] mb-8 rounded-2xl overflow-hidden border border-white/10">
            <Image quality={92} src="/images/pillars/bottle-prices-hero.webp" alt="Bottle Prices Milan Clubs" fill priority sizes="(max-width: 768px) 100vw, 540px" className="object-cover" />
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-champagne tracking-tight mb-6">
            {tr(locale, 'Milan Bottle Prices 2026', 'Prezzi Bottiglie Milano 2026')}
          </h1>
          <p className="text-xl text-[#C2B9AA] font-light leading-relaxed mb-8 max-w-3xl">
            {tr(locale, 'Bottle by bottle, straight from the price lists of the clubs, each with its date. Tell us the night and your group and we book the table on WhatsApp.', 'Bottiglia per bottiglia, dai listini dei locali, ognuno con la sua data. Dicci la serata e in quanti siete e prenotiamo il tavolo su WhatsApp.')}
          </p>

          {/* Quick Answer */}
          <div className="p-5 rounded-xl border border-champagne/20 bg-champagne/[0.04] mb-8 max-w-2xl">
            <p className="font-sans text-[#EAE3D5] text-base leading-relaxed">
              {fillBottleFacts(tr(locale, 'On the Milan lists below a bottle of Smirnoff costs {smirnoff}, Grey Goose {goose}, Moët Brut {moet} and Dom Pérignon {dom}. Dance floor tables start at {table}. Quotes on WhatsApp: +39 351 912 7047.', 'Nei listini di Milano qui sotto una bottiglia di Smirnoff costa {smirnoff}, Grey Goose {goose}, Moët Brut {moet} e Dom Pérignon {dom}. I tavoli in pista partono da {table}. Preventivi su WhatsApp: +39 351 912 7047.'))}
            </p>
          </div>

          {/* Disclaimer */}
          <p className="text-[#C2B9AA] text-sm mb-12 max-w-2xl">
            {tr(locale, 'Prices in euros, as printed on each list. Online bookings add the Concierge Service & Transaction Fees (20%). Special nights can have a different list.', 'Prezzi in euro, come stampati su ogni listino. Le prenotazioni online aggiungono il Servizio di Conciergerie & Transaction Fees (20%). Le serate speciali possono avere un altro listino.')}
          </p>
        </section>

        <PageContextualToc
          locale={locale}
          variant="compact"
          items={[
            { id: 'listino-per-locale', label: getTocLabel35(locale, 'clubs') },
            { id: 'tabella-bottiglie', label: getTocLabel35(locale, 'pricing') },
            { id: 'calcolatore-bottiglie', label: getTocLabel35(locale, 'booking') },
            { id: 'faq-bottiglie', label: getTocLabel35(locale, 'faq') },
            { id: 'silo-correlati', label: getTocLabel35(locale, 'related') },
          ]}
        />

        {/* Per-Venue Price Tables */}
        <section id="listino-per-locale" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <h2 className="font-serif text-3xl text-white mb-10">
            {tr(locale, 'Prices by Venue', 'Prezzi per Locale')}
          </h2>

          <div className="grid items-start gap-8 lg:grid-cols-2">{milanLists.map(renderList)}</div>

          <h2 className="mb-6 mt-16 font-serif text-3xl text-white">Monza Brianza</h2>
          <div className="grid items-start gap-8 lg:grid-cols-2">{brianzaLists.map(renderList)}</div>

          <h2 className="mb-3 mt-16 font-serif text-3xl text-white">{tr(locale, 'Bottle list on request', 'Listino bottiglie su richiesta')}</h2>
          <p className="mb-6 max-w-2xl text-base text-[#C2B9AA]">
            {tr(locale, 'We have no dated bottle list for these clubs yet, so we show no prices. Write to us and we ask the club.', 'Di questi locali non abbiamo ancora un listino bottiglie con la data, quindi non scriviamo prezzi. Contattaci e chiediamo al locale.')}
          </p>
          <div className="grid items-start gap-6 lg:grid-cols-2">
            {onRequest.map((venue) => (
              <article key={venue.list.name} className="overflow-hidden rounded-lg border border-white/10">
                {renderHeader(venue)}
                {renderTables(venue.list)}
              </article>
            ))}
          </div>
        </section>

        {/* Stessa bottiglia, club per club */}
        <section id="tabella-bottiglie" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <h2 className="mb-3 font-serif text-3xl text-white">{tr(locale, 'The same bottle, club by club', 'La stessa bottiglia, locale per locale')}</h2>
          <p className="mb-6 text-base text-[#C2B9AA]">{tr(locale, 'Dance floor price of a standard bottle, from the lists above.', 'Prezzo in pista di una bottiglia standard, dai listini qui sopra.')}</p>
          <div className="overflow-x-auto rounded-lg border border-white/10" tabIndex={0} role="region" aria-label={tr(locale, 'The same bottle, club by club', 'La stessa bottiglia, locale per locale')}>
            <table className="w-full min-w-[920px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.03] text-[#EAE3D5]">
                  <th scope="col" className="sticky start-0 bg-[#0B0A09] px-4 py-3 text-start font-medium">{t.bottle}</th>
                  {COMPARE_LISTS.map((l) => (
                    <th key={l.name} scope="col" className="px-3 py-3 text-end font-medium">{l.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map(({ key, label }) => (
                  <tr key={key} className="border-b border-white/5">
                    <th scope="row" className="sticky start-0 bg-[#0B0A09] px-4 py-3 text-start font-normal text-[#F6F1E7]">{label}</th>
                    {COMPARE_LISTS.map((l) => {
                      const price = comparePrice(l, key);
                      return (
                        <td key={l.name} className="whitespace-nowrap px-3 py-3 text-end tabular-nums text-champagne">
                          {price !== undefined ? formatBottlePrice(price) : ''}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Interactive VIP Quote Calculator & Priority 6 */}
        <section id="calcolatore-bottiglie" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 space-y-16">
          <VipQuoteCalculator locale={locale} />
          <PrioritySixShowcase locale={locale} />
        </section>

        {/* FAQ Section */}
        <section id="faq-bottiglie" className="scroll-mt-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <h2 className="font-serif text-3xl text-white mb-8">FAQ</h2>
          <div className="space-y-6">
            {faqSchema.mainEntity.map((faq, i) => (
              <div key={i} className="border-b border-white/10 pb-6">
                <h3 className="font-sans text-base font-semibold text-white mb-3">{faq.name}</h3>
                <p className="text-[#C2B9AA] text-sm leading-relaxed">{faq.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-champagne/20 bg-champagne/[0.04] p-8 text-center">
            <h2 className="font-serif text-2xl text-white mb-3">
              {tr(locale, 'Get a Custom Quote', 'Preventivo Personalizzato')}
            </h2>
            <p className="text-[#C2B9AA] mb-6 text-sm font-light max-w-xl mx-auto">
              {tr(locale, 'Tell us the venue, date and group size. Reply with exact quote in 10 minutes.', 'Dicci il locale, la data e il numero di persone. Risposta con preventivo preciso in 10 minuti.')}
            </p>
            <a
              href={getConciergeBookingUrl(locale, 'Bottle Price List', `${lp}/bottle-prices`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-champagne text-black font-bold rounded-full hover:bg-white transition-colors text-sm uppercase tracking-wider"
            >
              WhatsApp +39 351 912 7047
            </a>
          </div>
        </section>
              <EditorialPageSections locale={locale as LocaleCode} path={`${lp}/bottle-prices`} />
      </main>
    </>
  );
}
