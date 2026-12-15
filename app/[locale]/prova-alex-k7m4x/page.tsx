import type { Metadata } from 'next';
import VoiceCall from '@/components/voice/VoiceCall';

// Pagina di prova non collegata: serve a provare la chiamata con Alex prima del lancio.
export const metadata: Metadata = {
  title: 'Luis | Nightlife Milan',
  robots: { index: false, follow: false, nocache: true },
};

const COPY = {
  it: {
    title: 'Chiamaci per avere tutte le informazioni dettagliate e completare la tua prenotazione',
    text: 'Parla con Luis, il Digital Concierge di Nightlife Milan.',
  },
  en: {
    title: 'Call us for all the details and to complete your booking',
    text: 'Talk to Luis, the Nightlife Milan Digital Concierge.',
  },
} as const;

export default async function VoiceTestPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang = locale === 'it' ? 'it' : 'en';
  const t = COPY[lang];
  return (
    <main lang={lang} className="grid min-h-[80dvh] place-items-center bg-[#050505] px-6 py-28 text-[#F6F1E7]">
      <div className="max-w-xl text-center">
        <h1 className="font-display text-balance text-4xl leading-tight sm:text-6xl">{t.title}</h1>
        <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-[#DED8CC]">{t.text}</p>
        <div className="mt-10">
          <VoiceCall lang={lang} locale={locale} />
        </div>
      </div>
    </main>
  );
}
