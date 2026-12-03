import Image from 'next/image';
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import EditorialPageSections from '@/components/EditorialPageSections';
import PageContextualToc from '@/components/PageContextualToc';
import {
  canonicalPageUrl,
  getLocaleDef,
  hreflangAlternates,
  localePrefix,
  type LocaleCode,
} from '@/lib/i18n/locales';
import { getAccessibilityStatement35 } from '@/lib/legal/accessibilityStatement35';
import { seoRobots, seoTitle, withWhatsApp } from '@/lib/seoMetadata';

export const revalidate = 86400;

const HERO_CARD_PATH = '/images/events/cards-4x5/hubs-typology/concierge-vip-desk.webp';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
  const canonical = canonicalPageUrl(baseUrl, locale, '/accessibility');
  const doc = getAccessibilityStatement35(locale);
  const title = seoTitle(doc.metaTitle);
  const description = withWhatsApp(doc.metaDescription, locale);
  const ogImageUrl = `${baseUrl}${HERO_CARD_PATH}`;

  return {
    title,
    description,
    robots: seoRobots(locale),
    alternates: {
      canonical,
      languages: hreflangAlternates(baseUrl, '/accessibility'),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'website',
      siteName: 'Nightlife Milan',
      locale: getLocaleDef(locale)?.ogLocale || 'en_US',
      images: [
        {
          url: ogImageUrl,
          width: 1080,
          height: 1350,
          alt: doc.heroAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
      site: '@nightlifemilan',
    },
  };
}

export default async function AccessibilityStatementPage({ params }: Props) {
  await headers();
  const { locale } = await params;
  const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
  const lp = localePrefix(locale);
  const canonical = canonicalPageUrl(baseUrl, locale, '/accessibility');
  const homeUrl = canonicalPageUrl(baseUrl, locale, '/');
  const doc = getAccessibilityStatement35(locale);

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: doc.h1,
        description: doc.metaDescription,
        inLanguage: getLocaleDef(locale)?.hreflang || locale,
        dateModified: '2026-12-02',
        isPartOf: {
          '@type': 'WebSite',
          '@id': `${baseUrl}/#website`,
          name: 'Nightlife Milan',
          url: baseUrl,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Nightlife Milan',
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: doc.footerLabel,
            item: canonical,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <main className="min-h-screen w-full bg-[#050505] text-[#F6F1E7]">
        <section className="mx-auto max-w-7xl px-4 pt-24 pb-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 border border-[#F6F1E7]/14 bg-[#0B0A09] p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div
                data-no-lightbox="true"
                className="relative mx-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden border border-[#EAE3D5]/25 bg-[#050505]"
              >
                <Image
                  src={HERO_CARD_PATH}
                  alt={doc.heroAlt}
                  width={1080}
                  height={1350}
                  priority
                  quality={92}
                  sizes="(max-width: 1023px) 92vw, 360px"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-5 lg:col-span-8">
              <div className="space-y-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#EAE3D5]">
                  {doc.eyebrow}
                </p>
                <h1 className="font-display text-3xl font-bold leading-tight text-[#F6F1E7] sm:text-5xl">
                  {doc.h1}
                </h1>
                <p className="font-mono text-xs text-[#C2B9AA]">
                  {doc.updatedLabel}
                </p>
                <p className="font-sans text-base leading-relaxed text-[#EAE3D5]">
                  {doc.lead}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://wa.me/393519127047"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center bg-[#25D366] px-6 py-3 font-sans text-sm font-bold text-[#050505] transition-colors hover:bg-[#2EE472] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F1E7]"
                >
                  {doc.whatsappCta} ↗
                </a>
                <a
                  href="mailto:concierge@nightlifemilan.com"
                  className="inline-flex min-h-12 items-center justify-center border border-[#EAE3D5]/45 bg-[#141311] px-6 py-3 font-sans text-sm font-bold text-[#F6F1E7] transition-colors hover:border-[#25D366] hover:text-[#25D366] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
                >
                  {doc.emailCta}
                </a>
              </div>
            </div>
          </div>
        </section>

        <PageContextualToc locale={locale as LocaleCode} items={doc.toc} />

        <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
          {doc.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-28 border border-[#F6F1E7]/14 bg-[#0B0A09] p-6 sm:p-10 space-y-5"
            >
              <h2 className="font-display text-2xl font-bold text-[#F6F1E7] sm:text-3xl">
                {section.h2}
              </h2>
              <p className="font-sans text-base leading-relaxed text-[#EAE3D5]">
                {section.p1}
              </p>
              <p className="font-sans text-base leading-relaxed text-[#C2B9AA]">
                {section.p2}
              </p>

              <div className="border-t border-[#F6F1E7]/14 pt-5 space-y-3">
                <h3 className="font-display text-xl font-semibold text-[#F6F1E7]">
                  {section.h3}
                </h3>
                <ul className="space-y-2.5 pl-5 list-disc font-sans text-sm leading-relaxed text-[#EAE3D5]">
                  {section.bullets.map((bullet, idx) => (
                    <li key={`${section.id}-b-${idx}`}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </section>
          ))}

          <section
            aria-label={doc.supportBoxTitle}
            className="border border-[#EAE3D5]/32 bg-[#141311] p-6 sm:p-10 space-y-5"
          >
            <h2 className="font-display text-2xl font-bold text-[#F6F1E7]">
              {doc.supportBoxTitle}
            </h2>
            <p className="font-sans text-base leading-relaxed text-[#EAE3D5]">
              {doc.supportBoxBody}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:concierge@nightlifemilan.com"
                className="inline-flex min-h-12 items-center justify-center border border-[#EAE3D5]/50 bg-[#050505] px-6 py-3 font-sans text-sm font-bold text-[#F6F1E7] transition-colors hover:border-[#25D366] hover:text-[#25D366] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
              >
                {doc.emailCta}
              </a>
              <a
                href="https://wa.me/393519127047"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center bg-[#25D366] px-6 py-3 font-sans text-sm font-bold text-[#050505] transition-colors hover:bg-[#2EE472] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F1E7]"
              >
                {doc.whatsappCta} ↗
              </a>
            </div>
          </section>
        </div>
      </main>

      <EditorialPageSections
        locale={locale as LocaleCode}
        path={`${lp}/accessibility`}
      />
    </>
  );
}
