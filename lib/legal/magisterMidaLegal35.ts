import { DEFAULT_LOCALE, type LocaleCode } from '@/lib/i18n/localeRegistry';
import {
  MAGISTER_MIDA_COMPANY,
  buildLegalDocumentFromBundle,
  type LegalDocKind,
  type LegalDocumentPack,
  type LegalLocaleBundle,
  type LegalSection,
} from './legalTypes';
import { getAdvertisingPrivacyCopy } from './advertisingPrivacy35';
import { getBookingFeeCopy } from './bookingFee35';
import { getVoiceCallPrivacyCopy } from './voiceCallPrivacy35';
import { PACK_BALKAN_GLOBAL } from './packs/packBalkanGlobal';
import { PACK_CENTRAL_EAST_EU } from './packs/packCentralEastEu';
import { PACK_NORDIC_BALTIC_CELTIC } from './packs/packNordicBalticCeltic';
import { PACK_WEST_EU } from './packs/packWestEu';

export {
  MAGISTER_MIDA_COMPANY,
  type LegalDocKind,
  type LegalDocumentPack,
  type LegalLocaleBundle,
  type LegalSection,
};

export const LEGAL_BUNDLES_35: Readonly<Record<LocaleCode, LegalLocaleBundle>> = {
  ...PACK_WEST_EU,
  ...PACK_CENTRAL_EAST_EU,
  ...PACK_NORDIC_BALTIC_CELTIC,
  ...PACK_BALKAN_GLOBAL,
};

export function getMagisterMidaLegalDocument(
  locale: string,
  kind: LegalDocKind,
): LegalDocumentPack {
  const bundle =
    (LEGAL_BUNDLES_35 as Record<string, LegalLocaleBundle | undefined>)[locale] ||
    LEGAL_BUNDLES_35[DEFAULT_LOCALE];
  const doc = buildLegalDocumentFromBundle(bundle, kind);
  if (kind === 'terms' || kind === 'refund') {
    const fee = getBookingFeeCopy(locale);
    const n = doc.sections.length + 1;
    const texts = kind === 'terms' ? [fee.n, fee.r, fee.i] : [fee.n, fee.r];
    const paragraphs = texts.map((text, i) => `${n}.${i + 1} ${text}`);
    doc.sections.push({ id: 'booking-fee', heading: `${n}. ${fee.t}`, paragraphs, body: paragraphs.join('\n\n') });
  }
  if (kind === 'privacy') {
    const voice = getVoiceCallPrivacyCopy(locale);
    const n = doc.sections.length + 1;
    const paragraphs = [voice.a, voice.b].map((text, i) => `${n}.${i + 1} ${text}`);
    doc.sections.push({ id: 'voice-call', heading: `${n}. ${voice.t}`, paragraphs, body: paragraphs.join('\n\n') });
  }
  if (kind === 'privacy' || kind === 'cookies') {
    // Cookie Policy: resta il titolare (sezione 1); le vecchie sezioni «solo cookie tecnici» non sono più vere.
    if (kind === 'cookies') doc.sections = doc.sections.slice(0, 1);
    // Aggiornati il 22 dicembre 2026: nei testi di base la data è il 4.
    doc.updatedLabel = doc.updatedLabel.replace(/(?<!\d)4(?!\d)/, '22');
    const ads = getAdvertisingPrivacyCopy(locale);
    const n = doc.sections.length + 1;
    const paragraphs = [ads.a, ads.b, ads.o].map((text, i) => `${n}.${i + 1} ${text}`);
    doc.sections.push({ id: 'cookies-advertising', heading: `${n}. ${ads.t}`, paragraphs, body: paragraphs.join('\n\n') });
  }
  return doc;
}
