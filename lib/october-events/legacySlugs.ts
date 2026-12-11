import type { LocaleCode } from '@/lib/i18n/locales';
import { getLocalizedEventSlug35 } from '@/lib/i18n/localizedSlugs35';

/**
 * Slug canonici (EN) lasciati indietro quando il nome editoriale di un evento di ottobre cambia.
 * La pagina vecchia resta raggiungibile con un 308 verso quella nuova, in tutte le lingue.
 */
const OCTOBER_LEGACY_SLUGS: Readonly<Record<string, string>> = {
  'sunday-night-justme-milano-2026-12-13': 'mc-pao-showcase-justme-milano-2026-12-13',
};

export function resolveOctoberLegacySlug(slug: string, locale: LocaleCode): string | undefined {
  for (const [legacy, canonical] of Object.entries(OCTOBER_LEGACY_SLUGS)) {
    if (slug === legacy || slug === getLocalizedEventSlug35(legacy, locale)) {
      return getLocalizedEventSlug35(canonical, locale);
    }
  }
  return undefined;
}
