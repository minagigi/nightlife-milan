// Testi del menu del prefisso e degli errori sul numero, nelle 35 lingue del sito.
// {code} è il prefisso internazionale (+39): si inserisce isolato, così resta giusto anche in arabo.
import type { PhoneProblem } from '@/lib/voice/phone';

type PhoneCopy = { country: string } & Record<PhoneProblem, string>;

export const PHONE_COPY: Record<string, PhoneCopy> = {
  it: {
    country: 'Paese e prefisso',
    short: 'Mancano delle cifre: controlla il numero dopo il prefisso {code}.',
    long: 'Ci sono cifre in più per il prefisso {code}: controlla il numero.',
    invalid: 'Con il prefisso {code} questo numero non esiste: controlla paese e numero.',
  },
  en: {
    country: 'Country and code',
    short: 'Some digits are missing: check the number after {code}.',
    long: 'That’s too many digits for {code}: check the number.',
    invalid: 'This number doesn’t exist with {code}: check the country and the number.',
  },
  es: {
    country: 'País y prefijo',
    short: 'Faltan cifras: revisa el número después del prefijo {code}.',
    long: 'Sobran cifras para el prefijo {code}: revisa el número.',
    invalid: 'Con el prefijo {code} este número no existe: revisa el país y el número.',
  },
  fr: {
    country: 'Pays et indicatif',
    short: 'Il manque des chiffres : vérifiez le numéro après l’indicatif {code}.',
    long: 'Il y a trop de chiffres pour l’indicatif {code} : vérifiez le numéro.',
    invalid: 'Ce numéro n’existe pas avec l’indicatif {code} : vérifiez le pays et le numéro.',
  },
  de: {
    country: 'Land und Vorwahl',
    short: 'Da fehlen Ziffern: Prüf bitte die Nummer nach der Vorwahl {code}.',
    long: 'Für die Vorwahl {code} sind das zu viele Ziffern: Prüf bitte die Nummer.',
    invalid: 'Mit der Vorwahl {code} gibt es diese Nummer nicht: Prüf bitte Land und Nummer.',
  },
  pt: {
    country: 'País e indicativo',
    short: 'Faltam algarismos: confirma o número depois do indicativo {code}.',
    long: 'Há algarismos a mais para o indicativo {code}: confirma o número.',
    invalid: 'Com o indicativo {code} este número não existe: confirma o país e o número.',
  },
  nl: {
    country: 'Land en landcode',
    short: 'Er ontbreken cijfers: controleer het nummer na {code}.',
    long: 'Dat zijn te veel cijfers voor {code}: controleer het nummer.',
    invalid: 'Met {code} bestaat dit nummer niet: controleer land en nummer.',
  },
  ru: {
    country: 'Страна и код',
    short: 'Не хватает цифр: проверьте номер после кода {code}.',
    long: 'Для кода {code} слишком много цифр: проверьте номер.',
    invalid: 'С кодом {code} такого номера нет: проверьте страну и номер.',
  },
  tr: {
    country: 'Ülke kodu',
    short: 'Eksik rakam var: {code} kodundan sonraki numarayı kontrol edin.',
    long: '{code} kodu için rakam sayısı fazla: numarayı kontrol edin.',
    invalid: '{code} koduyla böyle bir numara yok: ülkeyi ve numarayı kontrol edin.',
  },
  zh: {
    country: '国家/地区和区号',
    short: '位数不够：请检查 {code} 后面的号码。',
    long: '对 {code} 来说位数太多：请检查号码。',
    invalid: '{code} 下没有这个号码：请检查国家/地区和号码。',
  },
  ar: {
    country: 'الدولة ورمز الاتصال',
    short: 'الرقم ناقص: تحقّق من الرقم بعد الرمز {code}.',
    long: 'عدد الأرقام أكثر من اللازم للرمز {code}: تحقّق من الرقم.',
    invalid: 'هذا الرقم غير موجود مع الرمز {code}: تحقّق من الدولة والرقم.',
  },
  bg: {
    country: 'Държава и код',
    short: 'Липсват цифри: проверете номера след кода {code}.',
    long: 'Цифрите са твърде много за кода {code}: проверете номера.',
    invalid: 'С код {code} такъв номер няма: проверете държавата и номера.',
  },
  hr: {
    country: 'Država i pozivni broj',
    short: 'Nedostaju znamenke: provjerite broj nakon pozivnog {code}.',
    long: 'Previše znamenki za pozivni {code}: provjerite broj.',
    invalid: 'S pozivnim {code} taj broj ne postoji: provjerite državu i broj.',
  },
  cs: {
    country: 'Země a předvolba',
    short: 'Chybí číslice: zkontrolujte číslo za předvolbou {code}.',
    long: 'Pro předvolbu {code} je číslic moc: zkontrolujte číslo.',
    invalid: 'S předvolbou {code} takové číslo neexistuje: zkontrolujte zemi a číslo.',
  },
  da: {
    country: 'Land og landekode',
    short: 'Der mangler cifre: tjek nummeret efter {code}.',
    long: 'Der er for mange cifre til {code}: tjek nummeret.',
    invalid: 'Nummeret findes ikke med {code}: tjek land og nummer.',
  },
  et: {
    country: 'Riik ja suunakood',
    short: 'Numbreid on puudu: kontrolli numbrit pärast suunakoodi {code}.',
    long: 'Suunakoodi {code} jaoks on numbreid liiga palju: kontrolli numbrit.',
    invalid: 'Suunakoodiga {code} sellist numbrit pole: kontrolli riiki ja numbrit.',
  },
  fi: {
    country: 'Maa ja maatunnus',
    short: 'Numeroita puuttuu: tarkista numero maatunnuksen {code} jälkeen.',
    long: 'Maatunnukselle {code} numeroita on liikaa: tarkista numero.',
    invalid: 'Maatunnuksella {code} tällaista numeroa ei ole: tarkista maa ja numero.',
  },
  el: {
    country: 'Χώρα και κωδικός',
    short: 'Λείπουν ψηφία: ελέγξτε τον αριθμό μετά τον κωδικό {code}.',
    long: 'Περισσεύουν ψηφία για τον κωδικό {code}: ελέγξτε τον αριθμό.',
    invalid: 'Με τον κωδικό {code} αυτός ο αριθμός δεν υπάρχει: ελέγξτε τη χώρα και τον αριθμό.',
  },
  hu: {
    country: 'Ország és előhívó',
    short: 'Hiányzik néhány számjegy ehhez az előhívóhoz ({code}): ellenőrizd a számot.',
    long: 'Túl sok a számjegy ehhez az előhívóhoz ({code}): ellenőrizd a számot.',
    invalid: 'Ezzel az előhívóval ({code}) nincs ilyen szám: ellenőrizd az országot és a számot.',
  },
  ga: {
    country: 'Tír agus cód',
    short: 'Tá digití in easnamh: seiceáil an uimhir i ndiaidh {code}.',
    long: 'Tá an iomarca digití do {code}: seiceáil an uimhir.',
    invalid: 'Níl an uimhir seo ann le {code}: seiceáil an tír agus an uimhir.',
  },
  lv: {
    country: 'Valsts un kods',
    short: 'Trūkst ciparu: pārbaudiet numuru pēc koda {code}.',
    long: 'Kodam {code} ir par daudz ciparu: pārbaudiet numuru.',
    invalid: 'Ar kodu {code} šāda numura nav: pārbaudiet valsti un numuru.',
  },
  lt: {
    country: 'Šalis ir kodas',
    short: 'Trūksta skaitmenų: patikrinkite numerį po kodo {code}.',
    long: 'Kodui {code} per daug skaitmenų: patikrinkite numerį.',
    invalid: 'Su kodu {code} tokio numerio nėra: patikrinkite šalį ir numerį.',
  },
  mt: {
    country: 'Pajjiż u kodiċi',
    short: 'Hemm xi ċifri neqsin: iċċekkja n-numru wara {code}.',
    long: 'Hemm wisq ċifri għal {code}: iċċekkja n-numru.',
    invalid: 'Dan in-numru ma jeżistix ma’ {code}: iċċekkja l-pajjiż u n-numru.',
  },
  pl: {
    country: 'Kraj i numer kierunkowy',
    short: 'Brakuje cyfr: sprawdź numer po kierunkowym {code}.',
    long: 'Za dużo cyfr jak na kierunkowy {code}: sprawdź numer.',
    invalid: 'Z kierunkowym {code} taki numer nie istnieje: sprawdź kraj i numer.',
  },
  ro: {
    country: 'Țara și prefixul',
    short: 'Lipsesc cifre: verifică numărul după prefixul {code}.',
    long: 'Sunt prea multe cifre pentru prefixul {code}: verifică numărul.',
    invalid: 'Cu prefixul {code} numărul acesta nu există: verifică țara și numărul.',
  },
  sk: {
    country: 'Krajina a predvoľba',
    short: 'Chýbajú číslice: skontrolujte číslo za predvoľbou {code}.',
    long: 'Pre predvoľbu {code} je číslic priveľa: skontrolujte číslo.',
    invalid: 'S predvoľbou {code} také číslo neexistuje: skontrolujte krajinu a číslo.',
  },
  sl: {
    country: 'Država in klicna koda',
    short: 'Manjkajo števke: preverite številko za kodo {code}.',
    long: 'Za kodo {code} je števk preveč: preverite številko.',
    invalid: 'S kodo {code} ta številka ne obstaja: preverite državo in številko.',
  },
  sv: {
    country: 'Land och landsnummer',
    short: 'Det saknas siffror: kolla numret efter {code}.',
    long: 'Det är för många siffror för {code}: kolla numret.',
    invalid: 'Numret finns inte med {code}: kolla land och nummer.',
  },
  no: {
    country: 'Land og landskode',
    short: 'Det mangler sifre: sjekk nummeret etter {code}.',
    long: 'Det er for mange sifre for {code}: sjekk nummeret.',
    invalid: 'Nummeret finnes ikke med {code}: sjekk land og nummer.',
  },
  is: {
    country: 'Land og landsnúmer',
    short: 'Það vantar tölustafi: athugaðu númerið á eftir {code}.',
    long: 'Of margir tölustafir fyrir {code}: athugaðu númerið.',
    invalid: 'Þetta númer er ekki til með {code}: athugaðu land og númer.',
  },
  uk: {
    country: 'Країна і код',
    short: 'Бракує цифр: перевірте номер після коду {code}.',
    long: 'Забагато цифр для коду {code}: перевірте номер.',
    invalid: 'З кодом {code} такого номера немає: перевірте країну й номер.',
  },
  sq: {
    country: 'Shteti dhe prefiksi',
    short: 'Mungojnë shifra: kontrollo numrin pas prefiksit {code}.',
    long: 'Ka shumë shifra për prefiksin {code}: kontrollo numrin.',
    invalid: 'Me prefiksin {code} ky numër nuk ekziston: kontrollo shtetin dhe numrin.',
  },
  sr: {
    country: 'Država i pozivni broj',
    short: 'Nedostaju cifre: proverite broj posle pozivnog {code}.',
    long: 'Previše cifara za pozivni {code}: proverite broj.',
    invalid: 'Sa pozivnim {code} taj broj ne postoji: proverite državu i broj.',
  },
  bs: {
    country: 'Država i pozivni broj',
    short: 'Nedostaju cifre: provjerite broj nakon pozivnog {code}.',
    long: 'Previše cifara za pozivni {code}: provjerite broj.',
    invalid: 'S pozivnim {code} taj broj ne postoji: provjerite državu i broj.',
  },
  mk: {
    country: 'Држава и повикувачки број',
    short: 'Недостасуваат цифри: проверете го бројот по повикувачкиот {code}.',
    long: 'Премногу цифри за повикувачкиот {code}: проверете го бројот.',
    invalid: 'Со повикувачкиот {code} овој број не постои: проверете ги државата и бројот.',
  },
};

/** Testi per la lingua della pagina, inglese se manca; {code} isolato per il verso del testo. */
export function phoneCopy(locale: string): PhoneCopy {
  return PHONE_COPY[locale] ?? PHONE_COPY.en;
}

export const withCode = (text: string, code: string) => text.replace('{code}', `⁦${code}⁩`);
