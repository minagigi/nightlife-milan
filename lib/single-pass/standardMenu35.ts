import type { LocaleCode } from '@/lib/i18n/locales';

/** Voce «menù standard» delle tendine di /cart e /checkout (stessi testi di pageCopy35, senza portarne il peso nel client). */
export const STANDARD_MENU_LABEL_35: Record<LocaleCode, string> = {
  it: 'Menù di Gala Standard',
  en: 'Standard Gala Menu',
  es: 'Menú de Gala Estándar',
  fr: 'Menu de Gala Classique',
  de: 'Standard-Galamenü',
  pt: 'Menu de Gala Padrão',
  nl: 'Standaard Galamenu',
  ru: 'Стандартное гала-меню',
  tr: 'Standart Gala Menüsü',
  zh: '标准跨年晚宴菜单',
  ar: 'قائمة العشاء الاحتفالي القياسية',
  bg: 'Стандартно гала меню',
  hr: 'Standardni gala meni',
  cs: 'Standardní galamenu',
  da: 'Standard Gallamenu',
  et: 'Standardne pidulik menüü',
  fi: 'Vakio Gaalamenu',
  el: 'Κλασικό Μενού Ρεβεγιόν',
  hu: 'Normál gálamenü',
  ga: 'Biachlár Gala Caighdeánach',
  lv: 'Standarta svētku ēdienkarte',
  lt: 'Standartinis šventinis meniu',
  mt: 'Menu Gala Standard',
  pl: 'Standardowe Menu Galowe',
  ro: 'Meniu Festiv Standard',
  sk: 'Štandardné galamenu',
  sl: 'Standardni gala meni',
  sv: 'Standard Galameny',
  no: 'Standard Gallameny',
  is: 'Hefðbundinn hátíðarmatseðill',
  uk: 'Стандартне гала-меню',
  sq: 'Menu Gala Standarde',
  sr: 'Standardni gala meni',
  bs: 'Standardni gala meni',
  mk: 'Стандардно гала мени',
};

export function getStandardMenuLabel35(locale: string): string {
  return (STANDARD_MENU_LABEL_35 as Record<string, string | undefined>)[locale] || STANDARD_MENU_LABEL_35.en;
}
