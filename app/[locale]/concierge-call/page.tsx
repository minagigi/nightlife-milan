import type { Metadata } from 'next';
import VoiceCall from '@/components/voice/VoiceCall';
import { SITE_CONTACT } from '@/config/contact';
import { getVoiceCallButtonCopy } from '@/lib/voice/callButtonCopy35';
import { safeBackPath } from '@/lib/voice/callLink';

// Pagina della chiamata con il concierge, raggiungibile solo dai pulsanti delle serate (fuori sitemap).
export const metadata: Metadata = {
  title: 'Concierge | Nightlife Milan',
  robots: { index: false, follow: false, nocache: true },
};

export default async function ConciergeCallPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || '';
  const topic = one(query.serata).slice(0, 160);
  const back = safeBackPath(one(query.da));
  const lang = locale === 'it' ? 'it' : 'en';
  const t = getVoiceCallButtonCopy(locale);
  return (
    <main className="grid min-h-[80dvh] grid-cols-[minmax(0,1fr)] place-items-center overflow-x-clip bg-[#050505] px-6 py-28 text-[#F6F1E7]">
      <div className="w-full min-w-0 max-w-xl text-center">
        <h1 className="font-display text-balance text-4xl leading-tight sm:text-5xl">{t.label}</h1>
        <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-[#DED8CC]">{t.sub}</p>
        {topic ? <p className="mx-auto mt-3 max-w-md text-sm text-[#C2B9AA]" data-voice-topic>{topic}</p> : null}
        <div className="mt-10">
          <VoiceCall lang={lang} locale={locale} topic={topic} />
        </div>
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          {back !== '/' ? (
            <a href={back} data-voice-back className="inline-flex min-h-12 items-center justify-center border border-[#EAE3D5]/32 px-5 text-sm font-semibold hover:bg-[#EAE3D5] hover:text-[#050505]">
              ← {t.back}
            </a>
          ) : null}
          <a
            href={SITE_CONTACT.whatsapp.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center bg-[#25D366] px-5 text-sm font-extrabold text-[#050505]"
          >
            WhatsApp {SITE_CONTACT.whatsapp.number}
          </a>
        </div>
      </div>
    </main>
  );
}
