import type { Metadata } from 'next';
import VoiceCall from '@/components/voice/VoiceCall';

// Pagina di prova non collegata: serve a provare la chiamata con Alex prima del lancio.
export const metadata: Metadata = {
  title: 'Alex | Nightlife Milan',
  robots: { index: false, follow: false, nocache: true },
};

const COPY = {
  it: {
    title: 'Dove festeggi il Capodanno?',
    text: 'Chiedilo ad Alex a voce. Conosce i locali di Milano, ti dice i prezzi e ti mostra la pagina giusta per prenotare.',
    note: 'Alex è un assistente digitale. La chiamata dura al massimo tre minuti. La voce passa da ElevenLabs: l’audio non viene registrato, il testo della chiamata si cancella dopo sette giorni.',
  },
  en: {
    title: 'Where are you spending New Year’s Eve?',
    text: 'Ask Alex out loud. He knows Milan’s venues, tells you the prices and shows you the right page to book.',
    note: 'Alex is a digital assistant. Calls last up to three minutes. Your voice goes through ElevenLabs: the audio is not recorded and the text of the call is deleted after seven days.',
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
          <VoiceCall lang={lang} />
        </div>
        <p className="mx-auto mt-8 max-w-sm text-sm leading-relaxed text-[#C2B9AA]">{t.note}</p>
      </div>
    </main>
  );
}
