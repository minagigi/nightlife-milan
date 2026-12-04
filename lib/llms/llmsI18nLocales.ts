/**
 * Traduzioni dei testi fissi dei file per le IA nelle 33 lingue oltre a
 * italiano e inglese (vedi llmsI18n.ts). Una chiave mancante usa l'inglese.
 */
import type { LlmsDict } from './llmsI18n';
import { LLMS_I18N_A } from './i18n/llmsI18nA';
import { LLMS_I18N_B } from './i18n/llmsI18nB';
import { LLMS_I18N_C } from './i18n/llmsI18nC';
import { LLMS_I18N_KEYS2 } from './i18n/llmsI18nKeys2';

const base: Record<string, Partial<LlmsDict>> = { ...LLMS_I18N_A, ...LLMS_I18N_B, ...LLMS_I18N_C };
export const LLMS_I18N_LOCALES: Record<string, Partial<LlmsDict>> = Object.fromEntries(
  [...new Set([...Object.keys(base), ...Object.keys(LLMS_I18N_KEYS2)])].map((l) => [l, { ...base[l], ...LLMS_I18N_KEYS2[l] }]),
);
