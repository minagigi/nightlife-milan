import type { LocaleCode } from '@/lib/i18n/localeRegistry';

/**
 * Capodanno in montagna: nessun dress code fisso (22 dic 2026).
 * Una cliente ha rinunciato a 4 posti al Super G Faloria perché la pagina chiedeva «Alpine Gala Chic».
 * Vale per scheda, galleria, schema, Single Pass, llms e voce. In città resta il dress code di ogni locale.
 */
export const MOUNTAIN_NYE_NO_DRESS_CODE_SLUGS: ReadonlySet<string> = new Set([
  'capodanno-the-box-courmayeur',
  'capodanno-super-g-madonna-di-campiglio',
  'capodanno-zangola-club-madonna-di-campiglio',
  'capodanno-super-g-cervinia',
  'capodanno-super-g-cortina',
  'capodanno-bormio-residence-le-orchidee',
  'capodanno-chiesa-valmalenco-baita-campanacci',
  'capodanno-world-winter-week-aprica',
  'capodanno-livigno-valtellina-stalet-kosmo-mottolino',
  'capodanno-in-baita-motoslitta-livigno-bormio-madesimo-tonale',
  'capodanno-fiaccolata-maestri-di-sci-livigno-bormio-ponte-di-legno',
]);

export const MOUNTAIN_NO_DRESS_CODE_35: Readonly<Record<LocaleCode, string>> = {
  en: 'No fixed dress code: comfortable and warm',
  it: 'Nessun dress code fisso: comodo e caldo',
  es: 'Sin dress code fijo: ropa cómoda y de abrigo',
  fr: 'Pas de dress code imposé : confortable et chaud',
  de: 'Kein fester Dresscode: bequem und warm',
  pt: 'Sem dress code fixo: roupa confortável e quente',
  nl: 'Geen vaste dresscode: comfortabel en warm',
  ru: 'Без строгого дресс-кода: удобно и тепло',
  tr: 'Belirli bir kıyafet kuralı yok: rahat ve sıcak tutan giysiler',
  zh: '无固定着装要求：舒适保暖即可',
  ar: 'لا يوجد زي محدد: ملابس مريحة ودافئة',
  bg: 'Без задължителен дрескод: удобно и топло',
  hr: 'Nema propisanog dress codea: udobno i toplo',
  cs: 'Bez pevného dress codu: pohodlně a teple',
  da: 'Ingen fast dresscode: behageligt og varmt tøj',
  et: 'Kindlat riietusstiili ei nõuta: mugavalt ja soojalt',
  fi: 'Ei tiettyä pukukoodia: mukavasti ja lämpimästi',
  el: 'Χωρίς συγκεκριμένο dress code: άνετα και ζεστά ρούχα',
  hu: 'Nincs kötött dress code: kényelmes, meleg ruha',
  ga: 'Gan cód éadaigh socraithe: éadaí compordacha teo',
  lv: 'Nav noteikta ģērbšanās stila: ērti un silti',
  lt: 'Griežto aprangos kodo nėra: patogiai ir šiltai',
  mt: 'Mingħajr dress code fiss: ilbies komdu u sħun',
  pl: 'Brak ustalonego dress code’u: wygodnie i ciepło',
  ro: 'Fără dress code impus: haine comode și călduroase',
  sk: 'Bez pevného dress codu: pohodlne a teplo',
  sl: 'Brez predpisanega dress coda: udobno in toplo',
  sv: 'Ingen fast klädkod: bekvämt och varmt',
  no: 'Ingen fast kleskode: behagelig og varmt',
  is: 'Enginn fastur klæðaburður: þægilegt og hlýtt',
  uk: 'Без суворого дрес-коду: зручно й тепло',
  sq: 'Pa kod të caktuar veshjeje: rehat dhe ngrohtë',
  sr: 'Bez propisanog dress coda: udobno i toplo',
  bs: 'Bez propisanog dress codea: udobno i toplo',
  mk: 'Без задолжителен дрес-код: удобно и топло',
};

export function isMountainNyeNoDressCode(slug: string | undefined): boolean {
  return Boolean(slug && MOUNTAIN_NYE_NO_DRESS_CODE_SLUGS.has(slug));
}

/** Testo sull'abbigliamento per il Capodanno in montagna; `null` per tutti gli altri eventi. Lo Zangola resta 21+. */
export function getMountainNoDressCode35(slug: string | undefined, locale: string): string | null {
  if (!isMountainNyeNoDressCode(slug)) return null;
  const text = MOUNTAIN_NO_DRESS_CODE_35[locale as LocaleCode] || MOUNTAIN_NO_DRESS_CODE_35.en;
  return slug === 'capodanno-zangola-club-madonna-di-campiglio' ? `21+ · ${text}` : text;
}

/** Titoli della galleria senza la parte sull'abito; le altre lingue usano «{venue} — pubblico». */
export const MOUNTAIN_GALLERY_HEADING: Readonly<Partial<Record<LocaleCode, string>>> = {
  en: 'Inside {venue} · Real Spaces',
  it: 'Gli Ambienti Reali · {venue}',
  es: 'Espacios Reales · {venue}',
  fr: 'Les Espaces du Lieu · {venue}',
  de: 'Einblicke in die Location · {venue}',
  pt: 'Ambientes Reais · {venue}',
  nl: 'Sfeerbeelden en Doelgroep · {venue}',
  ru: 'Реальные Интерьеры · {venue}',
  tr: 'Mekan Atmosferi · {venue}',
  zh: '场地真实空间 · {venue}',
  ar: 'أجواء المكان الحقيقية · {venue}',
  pl: 'Wnętrza Klubu · {venue}',
  ro: 'Spațiile Reale · {venue}',
};

/** «Dancefloor, DJ Set & Dress Code della Serata» -> «Dancefloor, DJ Set». */
export function stripAttireFromShot(label: string): string {
  const cut = label
    .replace(/(?:\s*&\s|\s(?:и|і|y|e|et|i|og|ja|και|és|agus|un|ir|u|și|in|och|dhe|a|ve)\s|与|\sوزي).*$/u, '')
    .trim();
  return cut || label;
}

/** Condizione d'ingresso: solo il documento, senza l'abito da sera chiesto nei locali di città. */
const MOUNTAIN_ENTRY_ID_35: Readonly<Record<LocaleCode, string>> = {
  en: 'Original physical government-issued photo ID is required at the door',
  it: 'All’ingresso è richiesto un documento d’identità fisico originale con foto',
  es: 'En puerta se exige documento de identidad físico original con foto',
  fr: 'Pièce d’identité physique originale avec photo exigée à l’entrée',
  de: 'Am Einlass ist ein physischer Original-Lichtbildausweis erforderlich',
  pt: 'Na entrada é exigido documento de identificação físico original com foto',
  nl: 'Een origineel fysiek legitimatiebewijs met foto is verplicht aan de deur',
  ru: 'На входе обязателен оригинал физического удостоверения личности с фото',
  tr: 'Girişte fotoğraflı orijinal fiziksel kimlik belgesi zorunludur',
  zh: '入场须出示带照片的实体身份证件原件',
  ar: 'يُشترط عند الدخول إبراز وثيقة هوية أصلية بصورة',
  bg: 'На входа се изисква оригинален физически документ за самоличност със снимка',
  hr: 'Na ulazu je obvezan fizički originalni osobni dokument s fotografijom',
  cs: 'U vstupu je vyžadován fyzický originál dokladu totožnosti s fotografií',
  da: 'Fysisk originalt billed-ID kræves ved indgangen',
  et: 'Sissepääsul nõutakse fotoga füüsilist originaaldokumenti',
  fi: 'Ovella vaaditaan alkuperäinen kuvallinen fyysinen henkilöllisyystodistus',
  el: 'Στην είσοδο απαιτείται πρωτότυπο φυσικό έγγραφο ταυτότητας με φωτογραφία',
  hu: 'A belépéshez fényképes eredeti fizikai igazolvány szükséges',
  ga: 'Teastaíonn aitheantas fisiciúil bunaidh le grianghraf ag an doras',
  lv: 'Pie ieejas nepieciešams fizisks oriģināls personu apliecinošs dokuments ar foto',
  lt: 'Prie įėjimo būtinas fizinis originalus asmens dokumentas su nuotrauka',
  mt: 'Fid-dħul huwa meħtieġ dokument oriġinali fiżiku tal-identità b’ritratt',
  pl: 'Przy wejściu wymagany jest fizyczny oryginał dokumentu tożsamości ze zdjęciem',
  ro: 'La intrare este necesar un act de identitate fizic original cu fotografie',
  sk: 'Pri vstupe sa vyžaduje fyzický originál dokladu totožnosti s fotkou',
  sl: 'Na vhodu je obvezen fizični originalni osebni dokument s fotografijo',
  sv: 'Fysisk originallegitimation med foto krävs vid entrén',
  no: 'Fysisk original legitimasjon med bilde kreves ved inngangen',
  is: 'Framvísa þarf upprunalegu persónuskilríki með mynd',
  uk: 'На вході обов’язковий фізичний оригінал документа з фото',
  sq: 'Në hyrje kërkohet dokument fizik origjinal identifikimi me foto',
  sr: 'Na ulazu je obavezan fizički originalni lični dokument sa fotografijom',
  bs: 'Na ulazu je obavezan fizički originalni dokument sa fotografijom',
  mk: 'На влез се бара оригинален физички документ за идентификација со фотографија',
};

export function getMountainEntryCondition35(locale: string): string {
  const loc = (MOUNTAIN_ENTRY_ID_35[locale as LocaleCode] ? locale : 'en') as LocaleCode;
  const stop = loc === 'zh' ? '。' : '.';
  return `${MOUNTAIN_ENTRY_ID_35[loc]}${stop}${loc === 'zh' ? '' : ' '}${MOUNTAIN_NO_DRESS_CODE_35[loc]}${stop}`;
}

/** Schede dei locali di montagna (pagina /clubs). */
export const MOUNTAIN_VENUE_NO_DRESS_CODE_IDS: ReadonlySet<string> = new Set([
  'v-the-box-courmayeur',
  'v-super-g-cortina',
  'v-super-g-campiglio',
  'v-super-g-cervinia',
  'v-zangola-campiglio',
]);
