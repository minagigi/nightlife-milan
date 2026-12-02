/**
 * Language of the automatic recovery messages. The locale stored on a cart or order is only the
 * language of the page (or of the payment session), so it can be Italian for a foreign customer.
 * Order of trust: language spoken in the WhatsApp chat, then the stored locale, unless the stored
 * locale is Italian (or missing) and the phone prefix belongs to a country that does not speak it.
 */
import { isEnabledLocale, type LocaleCode } from '@/lib/i18n/locales';

const LANGUAGE_NAMES: Record<string, string> = {
  italiano: 'it', italian: 'it',
  inglese: 'en', english: 'en',
  francese: 'fr', french: 'fr', francais: 'fr',
  tedesco: 'de', german: 'de', deutsch: 'de',
  spagnolo: 'es', spanish: 'es', espanol: 'es',
  portoghese: 'pt', portuguese: 'pt', portugues: 'pt',
};

// Prefixes where an Italian record is plausible: Italy, San Marino, Vatican, Switzerland.
const ITALIAN_PREFIXES = ['39', '378', '379', '41'];
const PREFIX_LANGUAGES: Array<[LocaleCode, string[]]> = [
  ['fr', ['33', '377']],
  ['de', ['49', '43', '423']],
  ['es', ['34', '51', '52', '53', '54', '56', '57', '58', '502', '503', '504', '505', '506', '507', '591', '593', '595', '598']],
  ['pt', ['351', '55']],
];

/** "en", "en-US", "inglese", "italiano/francese" -> site locale, or null when unknown. */
export function normalizeSpokenLanguage(raw: string | null | undefined): LocaleCode | null {
  const first = (raw || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()
    .toLowerCase()
    .split(/[^a-z]+/)[0];
  const code = LANGUAGE_NAMES[first] || first;
  return /^[a-z]{2}$/.test(code) && isEnabledLocale(code) ? (code as LocaleCode) : null;
}

export function languageForPhone(digits: string): LocaleCode {
  if (ITALIAN_PREFIXES.some((p) => digits.startsWith(p))) return 'it';
  return PREFIX_LANGUAGES.find(([, list]) => list.some((p) => digits.startsWith(p)))?.[0] || 'en';
}

export function resolveCustomerRecoveryLocale(input: {
  recordLocale?: string | null;
  chatLanguage?: string | null;
  phoneDigits?: string | null;
}): LocaleCode {
  const chat = normalizeSpokenLanguage(input.chatLanguage);
  if (chat) return chat;
  const stored = normalizeSpokenLanguage(input.recordLocale);
  const digits = (input.phoneDigits || '').replace(/\D/g, '');
  if (digits && (!stored || stored === 'it')) return languageForPhone(digits);
  return stored || 'en';
}
