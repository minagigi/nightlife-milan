import type { Metadata } from 'next';
import { headers } from 'next/headers';
import LegalDocumentPage from '@/components/LegalDocumentPage';
import { getMagisterMidaLegalDocument } from '@/lib/legal/magisterMidaLegal35';
import { canonicalPageUrl, getLocaleDef, hreflangAlternates } from '@/lib/i18n/locales';

export const revalidate = 86400;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const baseUrl = process.env.APP_URL || 'https://nightlifemilan.com';
  const canonical = canonicalPageUrl(baseUrl, locale, '/cookie-policy');
  const doc = getMagisterMidaLegalDocument(locale, 'cookies');
  return {
    title: doc.metaTitle,
    description: doc.metaDescription,
    robots: getLocaleDef(locale)?.indexed === false ? { index: false, follow: true } : { index: true, follow: true },
    alternates: {
      canonical,
      languages: hreflangAlternates(baseUrl, '/cookie-policy'),
    },
    openGraph: {
      title: doc.metaTitle,
      description: doc.metaDescription,
      url: canonical,
      type: 'website',
      siteName: 'Nightlife Milan',
      locale: getLocaleDef(locale)?.ogLocale || 'en_US',
      images: [
        {
          url: `${baseUrl}/images/events/cards-4x5/pillars/concierge-desk-card.webp`,
          width: 1080,
          height: 1350,
          alt: doc.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: doc.metaTitle,
      description: doc.metaDescription,
      images: [`${baseUrl}/images/events/cards-4x5/pillars/concierge-desk-card.webp`],
      site: '@nightlifemilan',
    },
  };
}

export default async function CookiePolicyPage({ params }: { params: Promise<{ locale: string }> }) {
  await headers();
  const { locale } = await params;
  return <LegalDocumentPage locale={locale} kind="cookies" />;
}
