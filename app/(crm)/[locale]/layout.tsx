import '@/app/globals.css';
import '@/app/flags35.css';
import type { Metadata, Viewport } from 'next';
import { Bodoni_Moda, Cormorant_Garamond, JetBrains_Mono, Montserrat, Plus_Jakarta_Sans } from 'next/font/google';
import { notFound } from 'next/navigation';
import MainContent from '@/components/MainContent';
import { DEFAULT_LOCALE, enabledLocaleCodes, getLocaleDef, isEnabledLocale } from '@/lib/i18n/locales';
import { getScriptFont } from '@/lib/scriptFonts';

/**
 * Struttura del solo CRM (22 dic 2026). Con quella del sito pubblico ogni pagina del CRM caricava testata,
 * piè di pagina, guide ed eventi in 35 lingue (120 MB di codice) per poi nasconderli: 5-6 secondi alla prima
 * apertura. Qui non si importa `SiteShell` né altro che porti con sé guide o cataloghi.
 */
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', display: 'swap', preload: false });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-cormorant', display: 'swap', preload: false });
const bodoni = Bodoni_Moda({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  variable: '--font-bodoni',
  display: 'swap',
  preload: false,
});
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-jakarta', display: 'swap', preload: false });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap', preload: false });

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL || 'https://nightlifemilan.com'),
  title: 'CRM | Nightlife Milan',
  robots: { index: false, follow: false, nocache: true },
};

export function generateStaticParams() {
  return enabledLocaleCodes.map((locale) => ({ locale }));
}

export default async function CrmRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isEnabledLocale(locale)) notFound();
  const localeDef = getLocaleDef(locale) || getLocaleDef(DEFAULT_LOCALE)!;
  const scriptFont = getScriptFont(locale);
  return (
    <html
      lang={localeDef.hreflang}
      dir={localeDef.dir}
      className={`${montserrat.variable} ${cormorant.variable} ${bodoni.variable} ${jakarta.variable} ${jetbrains.variable} ${scriptFont?.variableClass ?? ''}`.trim()}
    >
      <head>{scriptFont ? <link rel="stylesheet" href={scriptFont.cssHref} /> : null}</head>
      <body className="font-sans antialiased bg-[#050505] text-[#F6F1E7] min-h-screen flex flex-col" suppressHydrationWarning>
        <MainContent>{children}</MainContent>
      </body>
    </html>
  );
}
