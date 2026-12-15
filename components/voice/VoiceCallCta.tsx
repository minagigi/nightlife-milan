import { SITE_CONTACT } from '@/config/contact';
import { getVoiceCallButtonCopy } from '@/lib/voice/callButtonCopy35';
import { voiceCallHref } from '@/lib/voice/callLink';

type CtaProps = { locale: string; topic: string; backPath: string; className?: string };

function MicIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" strokeLinecap="round" />
    </svg>
  );
}

/** Pulsante «Parla ora con il concierge»: solo pacchetti Capodanno e serate di montagna (16 dic). */
export function VoiceCallButton({ locale, topic, backPath, className = '' }: CtaProps) {
  const t = getVoiceCallButtonCopy(locale);
  return (
    <a
      href={voiceCallHref(locale, topic, backPath)}
      data-voice-call-cta
      className={`inline-flex min-h-[56px] w-full items-center justify-center gap-3 bg-[#F6F1E7] px-5 py-2.5 text-left text-[#050505] transition hover:bg-white md:w-auto ${className}`}
    >
      <MicIcon />
      <span className="flex flex-col leading-tight">
        <span className="text-sm font-extrabold uppercase tracking-wider">{t.label}</span>
        <span className="text-xs font-medium text-[#3A3631]">{t.sub}</span>
      </span>
    </a>
  );
}

/** Barra fissa in basso, solo mobile, con chiamata e WhatsApp accanto. Lascia spazio sotto con lo spaziatore. */
export function VoiceCallMobileBar({ locale, topic, backPath, whatsappHref }: CtaProps & { whatsappHref?: string }) {
  const t = getVoiceCallButtonCopy(locale);
  return (
    <>
      <div aria-hidden="true" className="h-20 md:hidden" />
      <div
        data-voice-call-bar
        className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-[#F6F1E7]/20 bg-[#050505]/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden"
      >
        <a
          href={voiceCallHref(locale, topic, backPath)}
          data-voice-call-cta="bar"
          className="flex min-h-[52px] flex-1 items-center justify-center gap-2 bg-[#F6F1E7] px-3 text-[#050505]"
        >
          <MicIcon />
          <span className="flex flex-col leading-tight">
            <span className="text-[13px] font-extrabold">{t.label}</span>
            <span className="text-[11px] text-[#3A3631]">{t.sub}</span>
          </span>
        </a>
        <a
          href={whatsappHref || SITE_CONTACT.whatsapp.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[52px] items-center justify-center bg-[#25D366] px-4 text-sm font-extrabold text-[#050505]"
        >
          WhatsApp
        </a>
      </div>
    </>
  );
}
