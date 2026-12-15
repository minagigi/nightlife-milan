// Numero WhatsApp del modulo prima della chiamata con Luis: menu del prefisso, numero incollato
// con +/00, controllo della lunghezza per il paese e numero finale in formato E.164.
import {
  getCountries as coreCountries,
  getCountryCallingCode as coreCallingCode,
  getExampleNumber as coreExample,
  isSupportedCountry as coreSupported,
  parsePhoneNumberFromString as coreParse,
  validatePhoneNumberLength as coreLength,
  type CountryCode,
  type Examples,
  type MetadataJson,
} from 'libphonenumber-js/core';
import metadataImport from 'libphonenumber-js/metadata.min.json';
import examplesImport from 'libphonenumber-js/mobile/examples';

// Metadati passati a mano (core) invece di libphonenumber-js/min: sotto tsx/Node il pacchetto /min
// riceve il modulo JSON come { default } e si rompe. Qui si scarta l'involucro se c'è.
const unwrap = <T,>(mod: T): T => ((mod as { default?: T }).default ?? mod);
const metadata = unwrap(metadataImport) as unknown as MetadataJson;
const examples = unwrap(examplesImport) as unknown as Examples;
const getCountries = () => coreCountries(metadata);
const getCountryCallingCode = (country: CountryCode) => coreCallingCode(country, metadata);
const isSupportedCountry = (country: string): country is CountryCode => coreSupported(country as CountryCode, metadata);
const parsePhoneNumberFromString = (text: string, country?: CountryCode) =>
  country ? coreParse(text, country, metadata) : coreParse(text, metadata);
const validatePhoneNumberLength = (text: string, country: CountryCode) => coreLength(text, country, metadata);
const getExampleNumber = (country: CountryCode) => coreExample(country, examples, metadata);
import { getLocaleDef } from '@/lib/i18n/localeRegistry';

export type { CountryCode };
export type PhoneProblem = 'short' | 'long' | 'invalid';
export type PhoneCheck = { ok: true; e164: string } | { ok: false; reason: PhoneProblem };

/** Prefisso → paesi che lo usano; il primo è il principale (1 → US, 44 → GB, 7 → RU). */
const OWNERS = (metadata as unknown as { country_calling_codes: Record<string, CountryCode[]> })
  .country_calling_codes;

/**
 * Paese iniziale del menu: quello della bandiera della lingua in lib/i18n/localeRegistry.ts.
 * Dove una lingua è di più paesi vale il più probabile per chi prenota a Milano:
 * en → Regno Unito (non USA), pt → Portogallo (il sito è pt-PT), es → Spagna, fr → Francia,
 * de → Germania, nl → Paesi Bassi, ru → Russia, zh → Cina, ar → Arabia Saudita (bandiera del sito),
 * el → Grecia (non Cipro), sv → Svezia, ga → Irlanda, sq → Albania (non Kosovo), sr → Serbia,
 * bs → Bosnia ed Erzegovina, tr → Turchia. Lingua sconosciuta → Regno Unito.
 */
export function defaultPhoneCountry(locale: string): CountryCode {
  const country = getLocaleDef(locale)?.country?.toUpperCase() || '';
  return isSupportedCountry(country) ? country : 'GB';
}

export const callingCode = (country: CountryCode) => `+${getCountryCallingCode(country)}`;

/** Bandiera emoji dal codice ISO a due lettere. */
export const flagOf = (country: string) =>
  String.fromCodePoint(...[...country.toUpperCase()].map((ch) => 0x1f1e6 + ch.charCodeAt(0) - 65));

export type PhoneCountryOption = { country: CountryCode; name: string; code: string; flag: string };

/** Tutti i paesi, col nome nella lingua della pagina, in ordine alfabetico di quella lingua. */
export function phoneCountries(locale: string): PhoneCountryOption[] {
  let names: Intl.DisplayNames | null = null;
  try {
    names = new Intl.DisplayNames([locale, 'en'], { type: 'region' });
  } catch {
    names = null;
  }
  const collator = new Intl.Collator(locale);
  return getCountries()
    .map((country) => {
      let name: string = country;
      try {
        name = names?.of(country) || country;
      } catch {
        name = country;
      }
      return { country, name, code: callingCode(country), flag: flagOf(country) };
    })
    .sort((a, b) => collator.compare(a.name, b.name));
}

/**
 * Numero scritto o incollato con + o 00 davanti: riconosce il prefisso, sceglie il paese
 * (quello esatto se il numero è completo, altrimenti il paese già scelto se ha lo stesso prefisso,
 * altrimenti il principale) e restituisce il numero senza prefisso. null se non c'è un prefisso
 * internazionale completo seguito da almeno una cifra.
 */
export function splitInternational(
  raw: string,
  current: CountryCode,
): { country: CountryCode; national: string } | null {
  const text = raw.trim();
  if (!/^(\+|00)/.test(text)) return null;
  const digits = text.replace(/\D/g, '').replace(/^00/, '');
  // I prefissi internazionali non sono mai l'uno l'inizio dell'altro: il primo che combacia è quello giusto.
  for (let size = 1; size <= Math.min(3, digits.length); size += 1) {
    const owners = OWNERS[digits.slice(0, size)];
    if (!owners) continue;
    const national = digits.slice(size);
    if (!national) return null;
    const exact = parsePhoneNumberFromString(`+${digits}`)?.country;
    const country = exact && owners.includes(exact) ? exact : owners.includes(current) ? current : owners[0];
    return { country, national };
  }
  return null;
}

/** Controlla la lunghezza del numero per il paese scelto e lo restituisce in formato E.164 (+39…). */
export function checkPhone(input: string, selected: CountryCode): PhoneCheck {
  const split = splitInternational(input, selected);
  const country = split?.country ?? selected;
  const national = split?.national ?? input.trim();
  if (!national.replace(/\D/g, '')) return { ok: false, reason: 'short' };
  if (/[^\d\s().\-/]/.test(national)) return { ok: false, reason: 'invalid' };
  const length = validatePhoneNumberLength(national, country);
  if (length === 'TOO_SHORT') return { ok: false, reason: 'short' };
  if (length === 'TOO_LONG') return { ok: false, reason: 'long' };
  if (length) return { ok: false, reason: 'invalid' };
  const parsed = parsePhoneNumberFromString(national, country);
  if (!parsed?.isPossible()) return { ok: false, reason: 'invalid' };
  return { ok: true, e164: parsed.number };
}

/** Esempio di cellulare del paese, scritto come lo si scrive lì: segnaposto del campo. */
export function phoneExample(country: CountryCode): string {
  try {
    return getExampleNumber(country)?.formatNational() || '';
  } catch {
    return '';
  }
}
