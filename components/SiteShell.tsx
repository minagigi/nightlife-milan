import MainContent from '@/components/MainContent';
import {
  Montserrat,
  Cormorant_Garamond,
  Bodoni_Moda,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from 'next/font/google';
import { ENABLED_LOCALES, getLocaleDef, localePrefix, DEFAULT_LOCALE, type LocaleCode } from '@/lib/i18n/locales';
import Header from '@/components/Header';
import BookingFeeNotice from '@/components/BookingFeeNotice';
import { getCustomerCopy35 } from '@/lib/single-pass/customerCopy35';
import HideOnCheckout from '@/components/HideOnCheckout';
import HidePublicSiteChrome from '@/components/HidePublicSiteChrome';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import { getFavoritesCopy } from '@/components/favoritesCopy';
import { Providers } from '@/components/Providers';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import AnalyticsTracker from '@/components/AnalyticsTracker';
import { jsonLdString } from '@/lib/seo';
import { imageRightsFields } from '@/lib/imageLicense';
import { SITE_CONTACT } from '@/config/contact';
import { getFooterCopy } from '@/lib/footerLocaleCopy';
import { editorialValue, type EditorialFields } from '@/lib/editorialPresentation';
import { getSkipToMainContent } from '@/lib/i18n/skipLink';
import { getBackToTopLabel } from '@/lib/i18n/backToTopCopy';
import { getScriptFont } from '@/lib/scriptFonts';
import '@/app/globals.css';
import '@/app/flags35.css';
import GlobalPriorityRecommendations from '@/components/GlobalPriorityRecommendations';
import { getTopPriorityVenueRecommendations } from '@/lib/priorityVenueRecommendations';
import { getEventSelectionCopy } from '@/lib/i18n/eventSelectionCopy';
import { getPriorityRecommendationsHeading } from '@/lib/i18n/priorityRecommendationsCopy';
import { getEventCalendarCopy } from '@/lib/eventCalendarCopy';
import { PRIORITY_VENUE_IDS } from '@/lib/priorityVenueEvents';
import { venuesData } from '@/lib/venuesData';
import { getLocalizedText } from '@/lib/seo';

import WhatsAppFloating from '@/components/WhatsAppFloating';
import {
  buildCapodannoCategorySlugsForLocale,
  buildHeaderResolvedNav,
} from '@/lib/headerResolvedNav';

// `subsets` chooses preloads, not the glyphs included in the generated CSS.
// Preload only the common Latin files. Extended Latin/Cyrillic unicode ranges
// remain available and load when the actual native text requires their glyphs.
const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
  preload: false,
});
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
  preload: false,
});
const bodoni = Bodoni_Moda({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  variable: '--font-bodoni',
  display: 'swap',
  preload: false,
});
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-jakarta',
  display: 'swap',
  preload: false,
});
const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  preload: false,
});

type CachedShellLocaleData = {
  expiresAt: number;
  capodannoCategorySlugs: ReturnType<typeof buildCapodannoCategorySlugsForLocale>;
  recommendedEvents: ReturnType<typeof getTopPriorityVenueRecommendations>;
  priorityClubSlugs: string[];
};
const SHELL_LOCALE_CACHE = new Map<string, CachedShellLocaleData>();
const SHELL_LOCALE_TTL_MS = 5 * 60 * 1000;

function getCachedShellLocaleData(locale: LocaleCode): CachedShellLocaleData {
  const nowMs = Date.now();
  const hit = SHELL_LOCALE_CACHE.get(locale);
  if (hit && hit.expiresAt > nowMs) return hit;
  const fresh: CachedShellLocaleData = {
    expiresAt: nowMs + SHELL_LOCALE_TTL_MS,
    capodannoCategorySlugs: buildCapodannoCategorySlugsForLocale(locale),
    recommendedEvents: getTopPriorityVenueRecommendations(locale, 6),
    priorityClubSlugs: PRIORITY_VENUE_IDS.map((id) => {
      const venue = venuesData.find((item) => item.id === id);
      if (!venue) throw new Error(`Missing priority venue ${id}`);
      return getLocalizedText(venue.slugs, locale);
    }),
  };
  SHELL_LOCALE_CACHE.set(locale, fresh);
  return fresh;
}

export interface SiteShellProps {
  locale: LocaleCode;
  editorialFields: EditorialFields;
  copyrightYear?: number;
  publicPath?: string;
  nonce?: string;
  children: React.ReactNode;
}

export default async function SiteShell({ locale, editorialFields, copyrightYear, publicPath, nonce, children }: SiteShellProps) {
  const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
  const localeDef = getLocaleDef(locale) || getLocaleDef(DEFAULT_LOCALE)!;
  const scriptFont = getScriptFont(locale);
  const initialNow = new Date();
  const resolvedNav = buildHeaderResolvedNav(locale, editorialFields);
  const { capodannoCategorySlugs, recommendedEvents, priorityClubSlugs } = getCachedShellLocaleData(locale);
  const selectionCopy = getEventSelectionCopy(locale);
  const calendarCopy = getEventCalendarCopy(locale);

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: 'Nightlife Milan',
    url: baseUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${baseUrl}/organization-logo.svg`,
      contentUrl: `${baseUrl}/organization-logo.svg`,
      width: 512,
      height: 512,
      ...imageRightsFields(locale),
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_CONTACT.whatsapp.number,
      email: SITE_CONTACT.email,
      contactType: 'customer service',
      availableLanguage: ENABLED_LOCALES.map((item) => item.englishName),
    },
    areaServed: { '@type': 'City', name: 'Milan' },
    description: editorialValue(editorialFields, 'footer.desc', getFooterCopy(locale).desc),
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: 'Nightlife Milan',
    url: baseUrl,
    inLanguage: localeDef.hreflang,
    publisher: { '@id': `${baseUrl}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}${localePrefix(locale)}/clubs?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <html
      lang={localeDef.hreflang}
      dir={localeDef.dir}
      className={`${montserrat.variable} ${cormorant.variable} ${bodoni.variable} ${jakarta.variable} ${jetbrains.variable} ${scriptFont?.variableClass ?? ''}`.trim()}
    >
      <head>
        {nonce ? <meta name="csp-nonce" content={nonce} /> : null}
        {scriptFont ? <link rel="stylesheet" href={scriptFont.cssHref} /> : null}
        {/* GA loads on first interaction (see GoogleAnalytics.tsx) — dns-prefetch only, no premature preconnect */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(orgSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(websiteSchema) }} />
      </head>
      <body className="font-sans antialiased bg-[#050505] text-[#F6F1E7] min-h-screen flex flex-col pb-[calc(env(safe-area-inset-bottom)+6.5rem)]" suppressHydrationWarning>
        <Providers lang={locale}>
          <a className="skip-link" href="#main-content">{getSkipToMainContent(locale)}</a>
          <HidePublicSiteChrome>
            <Header publicPath={publicPath} currentLocale={locale} editorialFields={editorialFields} favoritesTitle={getFavoritesCopy(locale).title} resolvedNav={resolvedNav} />
          </HidePublicSiteChrome>
          <MainContent>{children}</MainContent>
          <HidePublicSiteChrome>
            <HideOnCheckout>
              <HideOnCheckout alsoOn="/aston-circle-madison">
              <GlobalPriorityRecommendations events={recommendedEvents} locale={locale} initialNow={initialNow.toISOString()}
                priorityClubSlugs={priorityClubSlugs}
                heading={getPriorityRecommendationsHeading(locale)} empty={calendarCopy.empty}
                viewEvent={selectionCopy.shared.viewEvent} scrollLeft={calendarCopy.scrollLeft} scrollRight={calendarCopy.scrollRight} />
              <BackToTop label={getBackToTopLabel(locale)} />
              </HideOnCheckout>
              {/* Aston × Circle: si paga al locale senza fee (24 dic 2026). */}
              <HideOnCheckout alsoOn="/aston-circle-madison">
                <BookingFeeNotice title={getCustomerCopy35(locale).feeTitle} intro={getCustomerCopy35(locale).feeIntro} terms={getCustomerCopy35(locale).feeTerms} />
              </HideOnCheckout>
            </HideOnCheckout>
            <Footer lang={locale} editorialFields={editorialFields} copyrightYear={copyrightYear} />
            {/* La landing Aston ha la sua barra fissa con modulo e WhatsApp. */}
            <HideOnCheckout alsoOn="/aston-circle-madison">
              <WhatsAppFloating locale={locale} capodannoCategorySlugs={capodannoCategorySlugs} />
            </HideOnCheckout>
          </HidePublicSiteChrome>
        </Providers>
        <HidePublicSiteChrome>
          <GoogleAnalytics />
          <AnalyticsTracker />
        </HidePublicSiteChrome>
      </body>
    </html>
  );
}

