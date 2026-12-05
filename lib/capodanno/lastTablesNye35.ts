import { isEnabledLocale, type LocaleCode } from '@/lib/i18n/locales';

/**
 * Capodanno 2027 · tavoli rimasti prima del sold out totale (dato dato da Nightlife Milan, 5 dic 2026).
 * Solo i cenoni negli hotel sul Lago di Como ancora in vendita; il Palace Hotel Como resta SOLD OUT
 * (SOLDOUT_CAPODANNO_SLUGS). La pagina che raccoglie i due hotel mostra lo stesso avviso.
 */
export const LAST_TABLES_CAPODANNO: ReadonlyMap<string, number> = new Map([
  ['capodanno-hotel-barchetta-excelsior-como', 3],
  ['capodanno-albergo-terminus-como', 3],
  ['capodanno-como-made-club-villa-erba-palace-hotel', 3],
]);

/** Testo con «3» al posto di {n}: la parola che userebbe un madrelingua, niente calchi. */
const LAST_TABLES_COPY: Record<LocaleCode, string> = {
  it: 'Ultimi {n} tavoli al sold out totale',
  en: 'Only {n} tables left until it’s fully sold out',
  es: 'Quedan solo {n} mesas y se agota por completo',
  fr: 'Plus que {n} tables et c’est complet',
  de: 'Nur noch {n} Tische bis komplett ausverkauft',
  pt: 'Restam só {n} mesas para esgotar tudo',
  nl: 'Nog maar {n} tafels tot helemaal uitverkocht',
  ru: 'Осталось всего {n} столика до полной распродажи',
  tr: 'Tamamen tükenmesine son {n} masa',
  zh: '仅剩最后 {n} 桌，即将全部售罄',
  ar: 'تبقّت {n} طاولات فقط وتنفد الأماكن بالكامل',
  bg: 'Остават само {n} маси до пълното разпродаване',
  hr: 'Još samo {n} stola do potpune rasprodaje',
  cs: 'Už jen {n} stoly do úplného vyprodání',
  da: 'Kun {n} borde tilbage til helt udsolgt',
  et: 'Täieliku väljamüügini on jäänud vaid {n} lauda',
  fi: 'Enää {n} pöytää jäljellä, kohta kaikki on loppuunmyyty',
  el: 'Απομένουν μόνο {n} τραπέζια και εξαντλούνται όλα',
  hu: 'Már csak {n} asztal a teljes telt házig',
  ga: 'Níl ach {n} bhord fágtha agus beidh sé díolta amach go hiomlán',
  lv: 'Līdz pilnīgai izpārdošanai palikuši tikai {n} galdiņi',
  lt: 'Iki visiško išpardavimo liko tik {n} staliukai',
  mt: 'Fadal biss {n} imwejjed u jinbiegħ kollox',
  pl: 'Zostały tylko {n} stoliki do całkowitego wyprzedania',
  ro: 'Au mai rămas doar {n} mese până la epuizarea totală',
  sk: 'Už len {n} stoly do úplného vypredania',
  sl: 'Le še {n} mize do popolne razprodaje',
  sv: 'Bara {n} bord kvar tills det är helt slutsålt',
  no: 'Bare {n} bord igjen til helt utsolgt',
  is: 'Aðeins {n} borð eftir þar til allt er uppselt',
  uk: 'Залишилося лише {n} столики до повного розпродажу',
  sq: 'Kanë mbetur vetëm {n} tavolina deri në shitjen e plotë',
  sr: 'Još samo {n} stola do potpune rasprodaje',
  bs: 'Još samo {n} stola do potpune rasprodaje',
  mk: 'Останаа само {n} маси до целосна распродажба',
};

export function getCapodannoLastTables(slug: string): number | undefined {
  return LAST_TABLES_CAPODANNO.get(slug);
}

export function getLastTablesNyeLabel35(locale: string, n: number): string {
  const code = isEnabledLocale(locale) ? locale : 'en';
  const template = LAST_TABLES_COPY[code] || LAST_TABLES_COPY.en;
  return template.replace('{n}', String(n));
}

export const LAST_TABLES_NYE_LOCALES: readonly string[] = Object.keys(LAST_TABLES_COPY);
