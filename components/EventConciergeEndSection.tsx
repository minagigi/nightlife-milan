import React from 'react';
import { Check, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { SITE_CONTACT } from '@/config/contact';
import {
  getEventLayoutSectionsCopy35,
  interpolateLayoutTpl,
} from '@/lib/i18n/eventLayoutSections35';

export interface ConciergePanelData {
  eyebrow: string;
  heading: string;
  lead: string;
  points: readonly string[];
}

export interface EventConciergeEndSectionProps {
  locale: string;
  venueName: string;
  conciergeWhatsAppHref: string;
  /** Pass pre-built panels from StructuredOfficialVenuePricingPack when available */
  feePanel?: ConciergePanelData | null;
  conciergePanel?: ConciergePanelData | null;
  /** When feePanel is not passed: 'checkout-fee' shows +20%/+15% checkout transparency; 'reservation' shows verified rate guidance */
  mode?: 'checkout-fee' | 'reservation';
  feeRatePercent?: 15 | 20;
}

export default function EventConciergeEndSection({
  locale,
  venueName,
  conciergeWhatsAppHref,
  feePanel,
  conciergePanel,
  mode = 'reservation',
  feeRatePercent = 20,
}: EventConciergeEndSectionProps) {
  const copy = getEventLayoutSectionsCopy35(locale).concierge;
  const rateStr = `${feeRatePercent}%`;

  const resolvedLeft: ConciergePanelData = feePanel
    ? feePanel
    : mode === 'checkout-fee'
      ? {
          eyebrow: interpolateLayoutTpl(copy.feeEyebrowTpl, { rate: rateStr }),
          heading: interpolateLayoutTpl(copy.feeHeadingTpl, { rate: rateStr }),
          lead: interpolateLayoutTpl(copy.feeLeadTpl, { venue: venueName, rate: rateStr }),
          points: copy.feePoints,
        }
      : {
          eyebrow: copy.resEyebrow,
          heading: interpolateLayoutTpl(copy.resHeadingTpl, { venue: venueName }),
          lead: interpolateLayoutTpl(copy.resLeadTpl, { venue: venueName }),
          points: copy.resPoints,
        };

  const resolvedRight: ConciergePanelData = conciergePanel
    ? conciergePanel
    : {
        eyebrow: copy.rightEyebrow,
        heading: copy.rightHeading,
        lead: interpolateLayoutTpl(copy.rightLeadTpl, { venue: venueName }),
        points: copy.rightPoints,
      };

  const isFeeMode = Boolean(feePanel) || mode === 'checkout-fee';

  return (
    <section
      id="servizio-concierge"
      aria-label={copy.tocLabel}
      data-concierge-end-section="true"
      className="scroll-mt-28 border-b border-[#050505] bg-[#F6F1E7] py-12 text-[#050505]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Left Panel: Rate Transparency (Checkout Fee or Verified Official Guidance) */}
          <div
            data-fee-explanation-panel={isFeeMode ? 'true' : undefined}
            data-concierge-guidance-panel={!isFeeMode ? 'true' : undefined}
            className="flex flex-col justify-between border border-[#050505] bg-[#FFFFFF] p-5 text-[#050505] sm:p-6"
          >
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#5C4415]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#050505]" aria-hidden="true" />
                <span>{resolvedLeft.eyebrow}</span>
              </p>
              <h2 className="mt-2 font-display text-xl font-bold leading-snug text-[#050505] sm:text-2xl">
                {resolvedLeft.heading}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#24201B] sm:text-[13px]">
                {resolvedLeft.lead}
              </p>
              <ol className="mt-4 space-y-2.5 border-t border-[#050505]/15 pt-3.5 text-xs leading-relaxed text-[#050505] sm:text-[13px]">
                {resolvedLeft.points.map((pt, idx) => (
                  <li key={`concierge-left-pt-${idx}`} className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center bg-[#050505] font-mono text-[10px] font-bold text-[#F6F1E7]">
                      0{idx + 1}
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Panel: Personal Concierge Follow-Up via Email & WhatsApp */}
          <div
            data-personal-concierge-panel="true"
            className="flex flex-col justify-between border border-[#050505] bg-[#050505] p-5 text-[#F6F1E7] sm:p-6"
          >
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#25D366]">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                <span>{resolvedRight.eyebrow}</span>
              </p>
              <h2 className="mt-2 font-display text-xl font-bold leading-snug text-[#F6F1E7] sm:text-2xl">
                {resolvedRight.heading}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#EAE3D5] sm:text-[13px]">
                {resolvedRight.lead}
              </p>
              <ul className="mt-4 space-y-2.5 border-t border-[#F6F1E7]/16 pt-3.5 text-xs leading-relaxed text-[#F6F1E7] sm:text-[13px]">
                {resolvedRight.points.map((pt, idx) => (
                  <li key={`concierge-right-pt-${idx}`} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#F6F1E7]/16 pt-4">
              <a
                href={conciergeWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#25D366] px-4 py-2 font-mono text-xs font-extrabold text-[#050505] transition hover:bg-[#2EE472]"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>WhatsApp {SITE_CONTACT.whatsapp.number}</span>
              </a>
              <a
                href="mailto:concierge@nightlifemilan.com"
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#EAE3D5]/35 bg-[#141311] px-4 py-2 font-mono text-xs font-semibold text-[#F6F1E7] transition hover:border-[#F6F1E7]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>concierge@nightlifemilan.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
