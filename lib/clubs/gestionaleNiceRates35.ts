import { getLocaleDef, type LocaleCode } from '@/lib/i18n/localeRegistry';

export type GestionaleClubId = 'v-mibmilano' | 'v-theclub' | 'v-aria';

export interface GestionaleRateRow {
  formula: string;
  midweekThu: string;
  friSatWeekend: string;
  includedNotes: string;
}

export interface GestionaleClubMatrixData {
  eyebrow: string;
  heading: string;
  subtitle: string;
  seasonalAlert?: string;
  colFormula: string;
  colMidweek: string;
  colWeekend: string;
  colIncluded: string;
  rows: readonly GestionaleRateRow[];
  bottleListHeading: string;
  bottleItems: ReadonlyArray<{ category: string; price: string }>;
  bookCta: string;
}

interface MatrixUiStrings {
  eyebrow: string;
  headingPrefix: string;
  subtitle: string;
  ariaWinterNotice: string;
  colFormula: string;
  colMidweek: string;
  colWeekend: string;
  colIncluded: string;
  bottleHeading: string;
  bookCta: string;
  rowAdmission: string;
  rowDinner: string;
  rowDancefloor: string;
  rowPrive: string;
  rowConsole: string;
}

const UI_35: Record<LocaleCode, MatrixUiStrings> = {
  it: {
    eyebrow: 'LISTINO UFFICIALE STAGIONE 2026/2027 · CONFRONTO SETTIMANA VS WEEKEND',
    headingPrefix: 'Confronto Giovedì / Infrasettimanale vs Venerdì e Sabato',
    subtitle: 'Tariffe verificate su ingresso, cena cantata, tavoli per zona e bottiglie al tavolo, prenotabili tramite il Concierge WhatsApp +39 351 912 7047.',
    ariaWinterNotice: 'Nota stagionale: il giardino estivo di Aria Club osserva la pausa invernale da ottobre ad aprile (escluso l’evento speciale di Capodanno 2027). Le tariffe sotto riportate indicano i riferimenti ufficiali per la programmazione estiva e le aperture straordinarie.',
    colFormula: 'Formula / Zona',
    colMidweek: 'Mercoledì & Giovedì',
    colWeekend: 'Venerdì, Sabato & Prefestivi',
    colIncluded: 'Cosa Include',
    bottleHeading: 'Riferimenti Listino Bottiglie al Tavolo',
    bookCta: 'Richiedi Disponibilità Tavolo su WhatsApp',
    rowAdmission: 'Ingresso Ridotto / Lista',
    rowDinner: 'Aperitivo Royal / Cena Cantata',
    rowDancefloor: 'Tavolo Pista (Dancefloor)',
    rowPrive: 'Tavolo Privé Rialzato',
    rowConsole: 'Super VIP Console / Backstage',
  },
  en: {
    eyebrow: 'VERIFIED 2026/2027 RATE CARD · MIDWEEK & THURSDAY VS FRIDAY & SATURDAY',
    headingPrefix: 'Thursday & Midweek vs Friday & Saturday Rate Comparison',
    subtitle: 'Side-by-side breakdown of guest list admission, dinner shows, VIP table tiers, and bottle service rates via WhatsApp Concierge +39 351 912 7047.',
    ariaWinterNotice: 'Seasonal notice: Aria Club’s open-air arena observes its winter pause from October through April (except the dedicated New Year’s Eve 2027 opening). Rates below reflect official benchmarks for special openings and warm-season nights.',
    colFormula: 'Formula / Table Zone',
    colMidweek: 'Wednesday & Thursday',
    colWeekend: 'Friday, Saturday & Holidays',
    colIncluded: 'Inclusions & Pass Count',
    bottleHeading: 'Official Table Bottle Menu Benchmarks',
    bookCta: 'Check Live Table Availability on WhatsApp',
    rowAdmission: 'Accredited Entry / Pre-Sale',
    rowDinner: 'Royal Aperitivo / Singing Dinner',
    rowDancefloor: 'Dancefloor VIP Table',
    rowPrive: 'Elevated Privé Table',
    rowConsole: 'DJ Console / Super VIP',
  },
  es: mkUi('TARIFAS OFICIALES 2026/2027', 'Comparativa Jueves vs Viernes y Sábado', 'Fórmula / Zona', 'Miércoles y Jueves', 'Viernes y Sábado', 'Qué Incluye', 'Carta Oficial de Botellas en Mesa', 'Consultar Mesa por WhatsApp', 'Entrada en Lista', 'Aperitivo / Cena Cantada', 'Mesa Pista', 'Mesa Privé', 'Super VIP Cabina'),
  fr: mkUi('TARIFS OFFICIELS 2026/2027', 'Comparatif Jeudi vs Vendredi et Samedi', 'Formule / Zone', 'Mercredi & Jeudi', 'Vendredi & Samedi', 'Inclus', 'Carte Officielle des Bouteilles', 'Vérifier sur WhatsApp', 'Entrée Guest List', 'Aperitivo / Dîner Chanté', 'Table Piste', 'Table Carré Privé', 'Super VIP Console'),
  de: mkUi('OFFIZIELLE PREISE 2026/2027', 'Vergleich Donnerstag vs Freitag & Samstag', 'Formel / Bereich', 'Mittwoch & Donnerstag', 'Freitag & Samstag', 'Inklusive', 'Offizielle Flaschenpreise am Tisch', 'Per WhatsApp anfragen', 'Gästeliste / Eintritt', 'Aperitivo / Singing Dinner', 'VIP-Tisch Tanzfläche', 'Privé-Tisch', 'Super VIP DJ-Pult'),
  pt: mkUi('TARIFAS OFICIAIS 2026/2027', 'Comparativo Quinta vs Sexta e Sábado', 'Fórmula / Área', 'Quarta e Quinta', 'Sexta e Sábado', 'O que Inclui', 'Carta Oficial de Garrafas na Mesa', 'Consultar no WhatsApp', 'Entrada na Lista', 'Aperitivo / Jantar Cantado', 'Mesa Pista', 'Mesa Privé', 'Super VIP Console'),
  nl: mkUi('OFFICIËLE PRIJZEN 2026/2027', 'Vergelijking Donderdag vs Vrijdag & Zaterdag', 'Formule / Zone', 'Woensdag & Donderdag', 'Vrijdag & Zaterdag', 'Inclusief', 'Officiële Flessenlijst aan Tafel', 'Vraag aan via WhatsApp', 'Gastenlijst / Entree', 'Aperitivo / Show Dinner', 'Tafel Dansvloer', 'Privé-Tafel', 'Super VIP Console'),
  ru: mkUi('ОФИЦИАЛЬНЫЙ ПРАЙС 2026/2027', 'Сравнение Четверг vs Пятница и Суббота', 'Формат / Зона', 'Среда и Четверг', 'Пятница и Суббота', 'Что включено', 'Официальная карта бутылок за столом', 'Запросить стол в WhatsApp', 'Вход по списку', 'Аперитив / Поющий ужин', 'Стол Танцпол', 'Стол Privé', 'Super VIP Консоль'),
  tr: mkUi('RESMİ FİYAT LİSTESİ 2026/2027', 'Perşembe vs Cuma ve Cumartesi Karşılaştırması', 'Formül / Bölge', 'Çarşamba ve Perşembe', 'Cuma ve Cumartesi', 'Dahil Olanlar', 'Masa Şişe Fiyat Referansları', 'WhatsApp Masa Sorgula', 'İndirimli Giriş', 'Aperitivo / Show Dinner', 'Pist VIP Masa', 'Privé Masa', 'Super VIP Kabin'),
  zh: mkUi('2026/2027官方价目表', '周四平日场 vs 周五周六周末场对比', '套餐 / 区域', '周三与周四', '周五与周六', '包含内容', '卡座酒水官方参考价', 'WhatsApp查询卡座', '名单优惠入场', '餐前酒 / 欢唱晚宴', '舞池VIP卡座', '包厢Privé卡座', 'DJ台尊享卡座'),
  ar: mkUi('قائمة الأسعار الرسمية 2026/2027', 'مقارنة الخميس مقابل الجمعة والسبت', 'الباقة / المنطقة', 'الأربعاء والخميس', 'الجمعة والسبت', 'يشمل', 'أسعار الزجاجات الرسمية على الطاولة', 'استفسر عبر واتساب', 'دخول القائمة', 'أبيريتيفو / عشاء غنائي', 'طاولة ساحة الرقص', 'طاولة Privé', 'طاولة كونسول VIP'),
  bg: mkUi('ОФИЦИАЛЕН ЦЕНОРАЗПИС 2026/2027', 'Сравнение Четвъртък срещу Петък и Събота', 'Формула / Зона', 'Сряда и Четвъртък', 'Петък и Събота', 'Включва', 'Официални цени на бутилки за маса', 'Запитване в WhatsApp', 'Вход със списък', 'Аперитиво / Вечеря', 'Маса Дансинг', 'Маса Privé', 'Super VIP Пулт'),
  hr: mkUi('SLUŽBENI CJENIK 2026/2027', 'Usporedba Četvrtak vs Petak i Subota', 'Formula / Zona', 'Srijeda i Četvrtak', 'Petak i Subota', 'Uključeno', 'Službeni cjenik boca za stolom', 'Provjeri na WhatsApp', 'Ulaz s popisom', 'Aperitivo / Večera', 'Stol Plesni podij', 'Privé Stol', 'Super VIP DJ pult'),
  cs: mkUi('OFICIÁLNÍ CENÍK 2026/2027', 'Srovnání Čtvrtek vs Pátek a Sobota', 'Varianta / Zóna', 'Středa a Čtvrtek', 'Pátek a Sobota', 'Zahrnuje', 'Oficiální ceník lahví ke stolu', 'Ověřit stůl na WhatsApp', 'Vstup na guestlist', 'Aperitivo / Večeře', 'Stůl Parket', 'Stůl Privé', 'Super VIP DJ pult'),
  da: mkUi('OFFICIELLE PRISER 2026/2027', 'Sammenligning Torsdag vs Fredag & Lørdag', 'Formel / Zone', 'Onsdag & Torsdag', 'Fredag & Lørdag', 'Inkluderet', 'Officielle flaskepriser ved bord', 'Spørg via WhatsApp', 'Gæsteliste / Entré', 'Aperitivo / Middag', 'Bord Dansegulv', 'Privé-bord', 'Super VIP DJ-pult'),
  et: mkUi('AMETLIK HINNAKIRI 2026/2027', 'Neljapäev vs Reede ja Laupäev Võrdlus', 'Valem / Tsoon', 'Kolmapäev ja Neljapäev', 'Reede ja Laupäev', 'Sisaldab', 'Ametlikud pudelihinnad lauas', 'Küsi lauda WhatsAppis', 'Külalistenimekiri', 'Aperitivo / Õhtusöök', 'Tantsupõranda laud', 'Privé laud', 'Super VIP DJ-pult'),
  fi: mkUi('VIRALLINEN HINNASTO 2026/2027', 'Torstai vs Perjantai ja Lauantai Vertailu', 'Paketti / Alue', 'Keskiviikko & Torstai', 'Perjantai & Lauantai', 'Sisältää', 'Viralliset pullohinnat pöytiin', 'Kysy pöytää WhatsAppissa', 'Vieraslista / Sisäänpääsy', 'Aperitivo / Illallinen', 'Tanssilattiapöytä', 'Privé-pöytä', 'Super VIP DJ-pöytä'),
  el: mkUi('ΕΠΙΣΗΜΟΣ ΤΙΜΟΚΑΤΑΛΟΓΟΣ 2026/2027', 'Σύγκριση Πέμπτης με Παρασκευή & Σάββατο', 'Επιλογή / Ζώνη', 'Τετάρτη & Πέμπτη', 'Παρασκευή & Σάββατο', 'Περιλαμβάνει', 'Επίσημες τιμές φιαλών στο τραπέζι', 'Κράτηση στο WhatsApp', 'Είσοδος Guest List', 'Aperitivo / Δείπνο', 'Τραπέζι Πίστα', 'Τραπέζι Privé', 'Super VIP Κονσόλα'),
  hu: mkUi('HIVATALOS ÁRLISTA 2026/2027', 'Csütörtök vs Péntek és Szombat Összehasonlítás', 'Csomag / Zóna', 'Szerda és Csütörtök', 'Péntek és Szombat', 'Tartalmazza', 'Hivatalos palackárak az asztalnál', 'Asztalfoglalás WhatsAppon', 'Vendéglista belépő', 'Aperitivo / Vacsora', 'Tánctér asztal', 'Privé asztal', 'Super VIP DJ pult'),
  ga: mkUi('LIOSTA PRAGHSANNA 2026/2027', 'Déardaoin vs Aoine & Satharn', 'Foirmle / Crios', 'Céadaoin & Déardaoin', 'Aoine & Satharn', 'San Áireamh', 'Praghsanna Buidéal ag an mBord', 'Fiafraigh ar WhatsApp', 'Liosta Aíonna', 'Aperitivo / Dinnéar', 'Tábla Urlár Rince', 'Tábla Privé', 'Super VIP Consól'),
  lv: mkUi('OFICIĀLAIS CENRĀDIS 2026/2027', 'Ceturtdiena pret Piektdienu un Sestdienu', 'Formula / Zona', 'Trešdiena un Ceturtdiena', 'Piektdiena un Sestdiena', 'Iekļauts', 'Oficiālās pudeļu cenas pie galdiņa', 'Rezervēt WhatsApp', 'Viesu saraksts', 'Aperitīvs / Vakariņas', 'Deju grīdas galdiņš', 'Privé galdiņš', 'Super VIP Pults'),
  lt: mkUi('OFICIALUS KAINORAŠTIS 2026/2027', 'Ketvirtadienis vs Penktadienis ir Šeštadienis', 'Formulė / Zona', 'Trečiadienis ir Ketvirtadienis', 'Penktadienis ir Šeštadienis', 'Įskaičiuota', 'Oficialios butelių kainos prie stalo', 'Užsakyti per WhatsApp', 'Svečių sąrašas', 'Aperityvas / Vakarienė', 'Šokių aikštelės stalas', 'Privé stalas', 'Super VIP Pultas'),
  mt: mkUi('LISTA UFFIĊJALI 2026/2027', 'Paragun il-Ħamis vs il-Ġimgħa u s-Sibt', 'Formula / Żona', 'L-Erbgħa u l-Ħamis', 'Il-Ġimgħa u s-Sibt', 'Inkluż', 'Prezzijiet Uffiċjali tal-Fliexken', 'Ibbukkja fuq WhatsApp', 'Guest List', 'Aperitivo / Ikla', 'Mejda Dancefloor', 'Mejda Privé', 'Super VIP Console'),
  pl: mkUi('OFICJALNY CENNIK 2026/2027', 'Porównanie Czwartek vs Piątek i Sobota', 'Formuła / Strefa', 'Środa i Czwartek', 'Piątek i Sobota', 'W cenie', 'Oficjalny cennik butelek przy stoliku', 'Zapytaj na WhatsApp', 'Lista gości / Wstęp', 'Aperitivo / Kolacja', 'Stolik Parkiet', 'Stolik Privé', 'Super VIP Konsola'),
  ro: mkUi('TARIFE OFICIALE 2026/2027', 'Comparație Joi vs Vineri și Sâmbătă', 'Formulă / Zonă', 'Miercuri și Joi', 'Vineri și Sâmbătă', 'Include', 'Prețuri oficiale sticle la masă', 'Rezervă pe WhatsApp', 'Intrare pe listă', 'Aperitivo / Cină', 'Masă Ring', 'Masă Privé', 'Super VIP Pupitru'),
  sk: mkUi('OFICIÁLNY CENNÍK 2026/2027', 'Porovnanie Štvrtok vs Piatok a Sobota', 'Variant / Zóna', 'Streda a Štvrtok', 'Piatok a Sobota', 'Zahŕňa', 'Oficiálny cenník fliaš pri stole', 'Overiť cez WhatsApp', 'Vstup na guestlist', 'Aperitivo / Večera', 'Stôl Parket', 'Stôl Privé', 'Super VIP DJ pult'),
  sl: mkUi('URADNI CENIK 2026/2027', 'Primerjava Četrtek vs Petek in Sobota', 'Formula / Cona', 'Sreda in Četrtek', 'Petek in Sobota', 'Vključeno', 'Uradne cene steklenic pri mizi', 'Preveri prek WhatsApp', 'Seznam gostov', 'Aperitivo / Večerja', 'Miza Plesišče', 'Miza Privé', 'Super VIP DJ pult'),
  sv: mkUi('OFFICIELL PRISLISTA 2026/2027', 'Jämförelse Torsdag vs Fredag & Lördag', 'Upplägg / Zon', 'Onsdag & Torsdag', 'Fredag & Lördag', 'Ingår', 'Officiella flaskpriser vid bord', 'Boka via WhatsApp', 'Gästlista / Entré', 'Aperitivo / Middag', 'Bord Dansgolv', 'Privé-bord', 'Super VIP DJ-bås'),
  no: mkUi('OFFISIELL PRISLISTE 2026/2027', 'Sammenligning Torsdag vs Fredag & Lørdag', 'Oppsett / Sone', 'Onsdag & Torsdag', 'Fredag & Lørdag', 'Inkludert', 'Offisielle flaskepriser ved bord', 'Bestill på WhatsApp', 'Gjesteliste / Inngang', 'Aperitivo / Middag', 'Bord Dansegulv', 'Privé-bord', 'Super VIP DJ-boks'),
  is: mkUi('OPINBER VERÐSKRÁ 2026/2027', 'Samanburður Fimmtudagur vs Föstudagur & Laugardagur', 'Tegund / Svæði', 'Miðvikudagur & Fimmtudagur', 'Föstudagur & Laugardagur', 'Innifalið', 'Opinber flöskuverð við borð', 'Bóka á WhatsApp', 'Gestalisti / Aðgangur', 'Aperitivo / Kvöldverður', 'Dansgólfsborð', 'Privé-borð', 'Super VIP DJ-borð'),
  uk: mkUi('ОФІЦІЙНИЙ ПРАЙС 2026/2027', 'Порівняння Четвер vs П’ятниця та Субота', 'Формат / Зона', 'Середа і Четвер', 'П’ятниця і Субота', 'Що входить', 'Офіційна карта пляшок за столом', 'Забронювати у WhatsApp', 'Вхід за списком', 'Аперитив / Вечеря', 'Стіл Танцпол', 'Стіл Privé', 'Super VIP Консоль'),
  sq: mkUi('ÇMIMORJA ZYRTARE 2026/2027', 'Krahasimi e Enjte vs e Premte dhe e Shtunë', 'Formula / Zona', 'E Mërkurë & E Enjte', 'E Premte & E Shtunë', 'Përfshin', 'Çmimet zyrtare të shisheve në tavolinë', 'Rezervo në WhatsApp', 'Hyrje me listë', 'Aperitivo / Darkë', 'Tavolinë Piste', 'Tavolinë Privé', 'Super VIP Konsolë'),
  sr: mkUi('ZVANIČNI CENOVNIK 2026/2027', 'Poređenje Četvrtak vs Petak i Subota', 'Formula / Zona', 'Sreda i Četvrtak', 'Petak i Subota', 'Uključeno', 'Zvanične cene flaša za stolom', 'Proveri na WhatsApp', 'Ulaz na spisak', 'Aperitivo / Večera', 'Sto Podijum', 'Privé Sto', 'Super VIP DJ pult'),
  bs: mkUi('ZVANIČNI CJENOVNIK 2026/2027', 'Poređenje Četvrtak vs Petak i Subota', 'Formula / Zona', 'Srijeda i Četvrtak', 'Petak i Subota', 'Uključeno', 'Zvanične cijene boca za stolom', 'Provjeri na WhatsApp', 'Ulaz na spisak', 'Aperitivo / Večera', 'Sto Podij', 'Privé Sto', 'Super VIP DJ pult'),
  mk: mkUi('ОФИЦИЈАЛЕН ЦЕНОВНИК 2026/2027', 'Споредба Четврток наспроти Петок и Сабота', 'Формула / Зона', 'Среда и Четврток', 'Петок и Сабота', 'Вклучено', 'Официјални цени на шишиња на маса', 'Резервирај на WhatsApp', 'Влез со листа', 'Аперитиво / Вечера', 'Маса Подиум', 'Маса Privé', 'Super VIP Пулт'),
};

function mkUi(
  eyebrow: string,
  headingPrefix: string,
  colFormula: string,
  colMidweek: string,
  colWeekend: string,
  colIncluded: string,
  bottleHeading: string,
  bookCta: string,
  rowAdmission: string,
  rowDinner: string,
  rowDancefloor: string,
  rowPrive: string,
  rowConsole: string,
): MatrixUiStrings {
  return {
    eyebrow,
    headingPrefix,
    subtitle: 'WhatsApp Concierge +39 351 912 7047.',
    ariaWinterNotice: 'Oct - Apr seasonal pause (open Dec 31 NYE 2027).',
    colFormula,
    colMidweek,
    colWeekend,
    colIncluded,
    bottleHeading,
    bookCta,
    rowAdmission,
    rowDinner,
    rowDancefloor,
    rowPrive,
    rowConsole,
  };
}

export function isGestionaleMatrixVenueId(venueId: string): venueId is GestionaleClubId {
  return venueId === 'v-mibmilano' || venueId === 'v-theclub' || venueId === 'v-aria';
}

export function getClubGestionaleMatrix35(
  venueId: string,
  rawLocale: string,
): GestionaleClubMatrixData | null {
  if (!isGestionaleMatrixVenueId(venueId)) return null;
  const code = (getLocaleDef(rawLocale)?.code || 'en') as LocaleCode;
  const ui = UI_35[code] || UI_35.en;

  if (venueId === 'v-mibmilano') {
    return {
      eyebrow: ui.eyebrow,
      heading: `MIB Milano · ${ui.headingPrefix}`,
      subtitle: ui.subtitle,
      colFormula: ui.colFormula,
      colMidweek: ui.colMidweek,
      colWeekend: ui.colWeekend,
      colIncluded: ui.colIncluded,
      rows: [
        {
          formula: ui.rowAdmission,
          midweekThu: '1 € (< 01:00) · 15 € W / 20 € M',
          friSatWeekend: '15 € W / 20 - 25 € M',
          includedNotes: 'Mer International Week · Gio Justice · Ven Billions · Sab Love Affair',
        },
        {
          formula: ui.rowDinner,
          midweekThu: '15 - 20 € (Open Wine Mer)',
          friSatWeekend: '35 € Buffet · 50 - 55 € Servita',
          includedNotes: '20:00 - 23:30 Cena Cantata + Club incluso',
        },
        {
          formula: ui.rowDancefloor,
          midweekThu: '200 - 250 € (5-6 pass)',
          friSatWeekend: '250 - 300 € (5-6 pass)',
          includedNotes: '100% credito bottiglie + ingresso prioritario',
        },
        {
          formula: ui.rowPrive,
          midweekThu: '300 - 400 € (8 pass)',
          friSatWeekend: '400 - 500 € (8-10 pass)',
          includedNotes: 'Privé rialzato Piazza Affari',
        },
        {
          formula: ui.rowConsole,
          midweekThu: '500 €+ (10 pass)',
          friSatWeekend: '600 - 1.000 €+ (10-12 pass)',
          includedNotes: 'Postazione palco / console DJ · 31/12 Cenone 160 €',
        },
      ],
      bottleListHeading: ui.bottleHeading,
      bottleItems: [
        { category: 'Distillato Base 0,70L (Vodka / Gin / Rum)', price: '180 - 200 €' },
        { category: 'Super-Premium 0,70L (Belvedere / Grey Goose / Hendrick’s)', price: '240 - 260 €' },
        { category: 'Champagne Brut / Rosé (Moët / Veuve Clicquot)', price: '220 - 280 €' },
        { category: 'Dom Pérignon Luminous / Vodka Magnum 1,75L', price: '550 - 650 €' },
      ],
      bookCta: ui.bookCta,
    };
  }

  if (venueId === 'v-theclub') {
    return {
      eyebrow: ui.eyebrow,
      heading: `The Club Milano · ${ui.headingPrefix}`,
      subtitle: ui.subtitle,
      colFormula: ui.colFormula,
      colMidweek: ui.colMidweek,
      colWeekend: ui.colWeekend,
      colIncluded: ui.colIncluded,
      rows: [
        {
          formula: ui.rowAdmission,
          midweekThu: '15 € W / 20 € M (1 drink)',
          friSatWeekend: '15 € W / 25 € M (1 drink)',
          includedNotes: 'Mer One Two · Gio Atlanta · Ven First Class · Sab Girls Republic · Dom Superbe',
        },
        {
          formula: ui.rowDancefloor,
          midweekThu: '320 - 400 € (max 10 pass)',
          friSatWeekend: '400 € (2 bottiglie · max 10-12 pass)',
          includedNotes: 'Pista centrale Corso Garibaldi 97',
        },
        {
          formula: ui.rowPrive,
          midweekThu: '400 - 440 € (max 10 pass)',
          friSatWeekend: '440 - 500 € (2 bottiglie · max 10-12 pass)',
          includedNotes: 'Privé Lato Consolle rialzato',
        },
        {
          formula: ui.rowConsole,
          midweekThu: '600 €+ (10-12 pass)',
          friSatWeekend: '600 - 1.200 €+ (10-12 pass)',
          includedNotes: 'Super VIP Backstage dietro al DJ · 07/12 Sant’Ambrogio attivo',
        },
      ],
      bottleListHeading: ui.bottleHeading,
      bottleItems: [
        { category: '2 Bottiglie Distillato Standard (Pacchetto Pista)', price: '400 €' },
        { category: 'Vodka / Gin / Tequila Super-Premium 0,70L', price: '250 - 300 €' },
        { category: 'Vodka Magnum 1,75L / Don Julio 1942', price: '550 - 750 €' },
        { category: 'Dom Pérignon Vintage / Cristal', price: '600 - 950 €' },
      ],
      bookCta: ui.bookCta,
    };
  }

  // v-aria
  return {
    eyebrow: ui.eyebrow,
    heading: `Aria Club Milano · ${ui.headingPrefix}`,
    subtitle: ui.subtitle,
    seasonalAlert: ui.ariaWinterNotice,
    colFormula: ui.colFormula,
    colMidweek: ui.colMidweek,
    colWeekend: ui.colWeekend,
    colIncluded: ui.colIncluded,
    rows: [
      {
        formula: ui.rowAdmission,
        midweekThu: '15 € W / 20 € M (Stagione Estiva)',
        friSatWeekend: '15 - 20 € W / 25 € M (Stagione Estiva)',
        includedNotes: 'Piazzale dello Sport 14 (150 m da San Siro M5)',
      },
      {
        formula: ui.rowDinner,
        midweekThu: '20 - 25 € Royal Aperitivo Garden',
        friSatWeekend: '25 - 30 € Royal Aperitivo & Lounge',
        includedNotes: 'Terrazza open-air estiva · Pausa Ott-Apr',
      },
      {
        formula: ui.rowDancefloor,
        midweekThu: '250 - 300 € (6-8 pass)',
        friSatWeekend: '320 - 400 € (6-8 pass)',
        includedNotes: '100% credito bottiglie arena principale',
      },
      {
        formula: ui.rowConsole,
        midweekThu: '500 €+ (8-10 pass)',
        friSatWeekend: '600 - 1.500 € (10-12 pass)',
        includedNotes: 'Privé rialzato & Console DJ · Capodanno 31/12 su WhatsApp',
      },
    ],
    bottleListHeading: ui.bottleHeading,
    bottleItems: [
      { category: 'Distillato Base 0,70L (Stagione Open-Air)', price: '180 - 220 €' },
      { category: 'Vodka / Gin Super-Premium 0,70L', price: '250 - 280 €' },
      { category: 'Champagne Moët / Veuve Clicquot', price: '240 - 300 €' },
      { category: 'Dom Pérignon / Formati Magnum 1,75L', price: '600 - 850 €' },
    ],
    bookCta: ui.bookCta,
  };
}
