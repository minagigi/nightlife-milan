import type { CapodannoLocalizedEventContent } from '@/lib/capodanno/repvblic35';

/**
 * Schede esaurite: niente frasi che invitano a pagare online.
 * Cade solo la frase che parla dell'acquisto, il resto del testo resta com'è.
 */
const ONLINE_PURCHASE_RE = /nightlifemilan\.com|\+\s?20\s?%|Klarna|Scalapay|checkout|\bonline\b/i;
const SENTENCE_SPLIT_RE = /(?<=[.!?؟۔।])\s+|(?<=[。！？])/u;

export function mentionsOnlinePurchase(text: string): boolean {
  return ONLINE_PURCHASE_RE.test(text);
}

export function stripOnlinePurchaseSentences(text: string): string {
  if (!mentionsOnlinePurchase(text)) return text;
  const joiner = /[。！？]/.test(text) ? '' : ' ';
  return text
    .split(SENTENCE_SPLIT_RE)
    .filter((sentence) => !mentionsOnlinePurchase(sentence))
    .join(joiner)
    .trim();
}

const keepOr = (text: string): string => stripOnlinePurchaseSentences(text) || text;

/** `genericConditions` sono le condizioni comuni: di quelle resta solo la regola d'ingresso. */
export function toSoldOutCopy35(
  content: CapodannoLocalizedEventContent,
  genericConditions: readonly string[],
): CapodannoLocalizedEventContent {
  const purchaseConditions = new Set(genericConditions.filter((_, idx) => idx !== 1));
  return {
    ...content,
    description: keepOr(content.description),
    highlights: content.highlights.filter((h) => !mentionsOnlinePurchase(h)),
    tiers: content.tiers.map((tier) => ({ ...tier, details: stripOnlinePurchaseSentences(tier.details) })),
    ...(content.conditions
      ? {
          conditions: content.conditions
            .filter((cond) => !purchaseConditions.has(cond))
            .map(stripOnlinePurchaseSentences)
            .filter(Boolean),
        }
      : {}),
    ...(content.customFaqs
      ? {
          customFaqs: content.customFaqs
            .map((faq) => ({ q: faq.q, a: stripOnlinePurchaseSentences(faq.a) }))
            .filter((faq) => faq.a && !mentionsOnlinePurchase(faq.q)),
        }
      : {}),
  };
}
