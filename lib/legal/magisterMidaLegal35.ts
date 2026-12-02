import { DEFAULT_LOCALE, type LocaleCode } from '@/lib/i18n/localeRegistry';
import {
  MAGISTER_MIDA_COMPANY,
  buildLegalDocumentFromBundle,
  type LegalDocKind,
  type LegalDocumentPack,
  type LegalLocaleBundle,
  type LegalSection,
} from './legalTypes';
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
  return buildLegalDocumentFromBundle(bundle, kind);
}
