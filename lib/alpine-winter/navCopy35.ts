import { getLocaleDef, type LocaleCode } from '@/lib/i18n/localeRegistry';
import type { V01CarouselCopy } from '@/lib/i18n/v01SiteCopy35';

export interface AlpineNavAndHomeCopy {
  megaAlpsTitle: string;
  megaAlpsSub: string;
  megaBgBsTitle: string;
  megaBgBsSub: string;
  mobileAlpsLabel: string;
  mobileBgBsLabel: string;
  homeCarousel: V01CarouselCopy;
}

const NAV_COPY_35: Record<LocaleCode, AlpineNavAndHomeCopy> = {
  en: {
    megaAlpsTitle: 'Alps & Après-Ski 26/27',
    megaAlpsSub: '34 Events · Courmayeur, Campiglio, Cortina & Valtellina',
    megaBgBsTitle: 'Bergamo & Brescia Clubs',
    megaBgBsSub: '6 Flagship Clubs & NYE 2027 along the A4',
    mobileAlpsLabel: 'Alps, Après-Ski & Mountain NYE (34)',
    mobileBgBsLabel: 'Bergamo & Brescia Clubs (6)',
    homeCarousel: {
      countBadge: '34 ALPS',
      kicker: 'COURMAYEUR · CAMPIGLIO · CORTINA · CERVINIA · VALTELLINA',
      titleBefore: 'Winter in the ',
      titleAccent: 'Alps & Après-Ski',
      subtitle: '9 New Year’s Eve 2027 mountain galas & ski packages plus 25 December-January nights at The Box Courmayeur, Super G, and Zangola.',
      viewAll: 'ALL 34 ALPINE EVENTS',
      infoCta: 'DETAILS',
      waCta: 'WHATSAPP',
    },
  },
  it: {
    megaAlpsTitle: 'Alpi e Après-Ski 26/27',
    megaAlpsSub: '34 Serate · Courmayeur, Campiglio, Cortina e Valtellina',
    megaBgBsTitle: 'Discoteche Bergamo e Brescia',
    megaBgBsSub: '6 Club Ufficiali e Capodanno 2027 sull’asse A4',
    mobileAlpsLabel: 'Montagna, Après-Ski e Alpi (34)',
    mobileBgBsLabel: 'Discoteche Bergamo e Brescia (6)',
    homeCarousel: {
      countBadge: '34 ALPI',
      kicker: 'COURMAYEUR · CAMPIGLIO · CORTINA · CERVINIA · VALTELLINA',
      titleBefore: 'Inverno sulle ',
      titleAccent: 'Alpi e Après-Ski',
      subtitle: 'I 9 Capodanni e pacchetti neve 2027 più 25 serate tra dicembre e gennaio da The Box Courmayeur, Super G e Zangola Club.',
      viewAll: 'TUTTI I 34 EVENTI ALPI',
      infoCta: 'DETTAGLI',
      waCta: 'WHATSAPP',
    },
  },
  es: mkNav('Alpes y Après-Ski 26/27', '34 Eventos · Courmayeur, Campiglio y Cortina', 'Clubes Bérgamo y Brescia', 'Invierno en los ', 'Alpes y Après-Ski', '9 Nocheviejas alpinas y 25 fiestas de invierno en Courmayeur, Campiglio y Cortina.', 'VER 34 EVENTOS ALPES', 'DETALLES'),
  fr: mkNav('Alpes & Après-Ski 26/27', '34 Soirées · Courmayeur, Campiglio & Cortina', 'Clubs Bergame & Brescia', 'Hiver dans les ', 'Alpes & Après-Ski', '9 réveillons alpins et 25 soirées d’hiver à Courmayeur, Campiglio et Cortina.', 'VOIR LES 34 SOIRÉES ALPES', 'DÉTAILS'),
  de: mkNav('Alpen & Après-Ski 26/27', '34 Events · Courmayeur, Campiglio & Cortina', 'Clubs Bergamo & Brescia', 'Winter in den ', 'Alpen & Après-Ski', '9 Silvester-Galas & Skipakete sowie 25 Winterpartys in Courmayeur, Campiglio & Cortina.', 'ALLE 34 ALPEN-EVENTS', 'DETAILS'),
  pt: mkNav('Alpes e Après-Ski 26/27', '34 Eventos · Courmayeur, Campiglio e Cortina', 'Clubes Bérgamo e Brescia', 'Inverno nos ', 'Alpes e Après-Ski', '9 Réveillons alpinos e 25 festas de inverno em Courmayeur, Campiglio e Cortina.', 'VER 34 EVENTOS ALPES', 'DETALHES'),
  nl: mkNav('Alpen & Après-Ski 26/27', '34 Events · Courmayeur, Campiglio & Cortina', 'Clubs Bergamo & Brescia', 'Winter in de ', 'Alpen & Après-Ski', '9 Oud & Nieuw-gala’s en 25 winteravonden in Courmayeur, Campiglio en Cortina.', 'ALLE 34 ALPEN-EVENTS', 'INFO'),
  ru: mkNav('Альпы и Апре-Ски 26/27', '34 события · Курмайор, Кампильо и Кортина', 'Клубы Бергамо и Брешии', 'Зима в ', 'Альпах и Апре-Ски', '9 новогодних гала и 25 зимних вечеринок в Курмайоре, Кампильо и Кортине.', 'ВСЕ 34 СОБЫТИЯ В АЛЬПАХ', 'ПОДРОБНЕЕ'),
  tr: mkNav('Alpler ve Après-Ski 26/27', '34 Etkinlik · Courmayeur, Campiglio ve Cortina', 'Bergamo ve Brescia Kulüpleri', 'Alplerde ', 'Kış ve Après-Ski', 'Courmayeur, Campiglio ve Cortina’da 9 Yılbaşı galası ve 25 kış gecesi.', '34 ALP ETKİNLİĞİ', 'DETAYLAR'),
  zh: mkNav('阿尔卑斯与雪后派对 26/27', '34场活动 · 库马耶、坎皮格里奥与科尔蒂纳', '贝加莫与布雷西亚夜店', '阿尔卑斯山 ', '雪季与跨年派对', '库马耶、坎皮格里奥与科尔蒂纳9场跨年盛典及25场冬季派对。', '全部34场高山派对', '查看详情'),
  ar: mkNav('جبال الألب وأبريه سكي 26/27', '34 فعالية · كورمايور وكامبيليو وكورتينا', 'نوادي بيرغامو وبريشيا', 'شتاء ', 'جبال الألب وأبريه سكي', '9 حفلات رأس السنة و25 سهرة شتوية في كورمايور وكامبيليو وكورتينا.', 'جميع فعاليات الألب 34', 'التفاصيل'),
  bg: mkNav('Алпи и Апре-Ски 26/27', '34 събития · Курмайор, Кампильо и Кортина', 'Клубове Бергамо и Бреша', 'Зима в ', 'Алпите и Апре-Ски', '9 новогодишни гала и 25 зимни партита в Курмайор, Кампильо и Кортина.', 'ВСИЧКИ 34 СЪБИТИЯ', 'ДЕТАЙЛИ'),
  hr: mkNav('Alpe i Après-Ski 26/27', '34 događanja · Courmayeur, Campiglio i Cortina', 'Klubovi Bergamo i Brescia', 'Zima u ', 'Alpama i Après-Ski', '9 novogodišnjih gala i 25 zimskih noći u Courmayeuru, Campigliu i Cortini.', 'SVIH 34 DOGAĐANJA', 'DETALJI'),
  cs: mkNav('Alpy a Après-Ski 26/27', '34 akcí · Courmayeur, Campiglio a Cortina', 'Kluby Bergamo a Brescia', 'Zima v ', 'Alpách a Après-Ski', '9 silvestrovských gala a 25 zimních nocí v Courmayeur, Campiglio a Cortině.', 'VŠECH 34 AKCÍ V ALPÁCH', 'DETAIL'),
  da: mkNav('Alperne & Après-Ski 26/27', '34 events · Courmayeur, Campiglio & Cortina', 'Klubber Bergamo & Brescia', 'Vinter i ', 'Alperne & Après-Ski', '9 nytårsgallaer og 25 vinteraftener i Courmayeur, Campiglio og Cortina.', 'ALLE 34 ALPE-EVENTS', 'DETALJER'),
  et: mkNav('Alpid ja Après-Ski 26/27', '34 üritust · Courmayeur, Campiglio ja Cortina', 'Bergamo ja Brescia klubid', 'Talv ', 'Alpides ja Après-Ski', '9 aastavahetuse galat ja 25 talveõhtut Courmayeuris, Campiglios ja Cortinas.', 'KÕIK 34 ALPI ÜRITUST', 'DETAILID'),
  fi: mkNav('Alpit ja Après-Ski 26/27', '34 tapahtumaa · Courmayeur, Campiglio & Cortina', 'Bergamon ja Brescian klubit', 'Talvi ', 'Alpeilla & Après-Ski', '9 uudenvuoden gaalaa ja 25 talvi-iltaa Courmayeurissa, Campigliossa ja Cortinassa.', 'KAIKKI 34 TAPAHTUMAA', 'TIEDOT'),
  el: mkNav('Άλπεις & Après-Ski 26/27', '34 εκδηλώσεις · Courmayeur, Campiglio & Cortina', 'Κλαμπ Μπέργκαμο & Μπρέσια', 'Χειμώνας στις ', 'Άλπεις & Après-Ski', '9 ρεβεγιόν Πρωτοχρονιάς και 25 χειμερινές βραδιές σε Courmayeur, Campiglio και Cortina.', 'ΟΛΕΣ ΟΙ 34 ΕΚΔΗΛΩΣΕΙΣ', 'ΛΕΠΤΟΜΕΡΕΙΕΣ'),
  hu: mkNav('Alpok és Après-Ski 26/27', '34 esemény · Courmayeur, Campiglio és Cortina', 'Bergamo és Brescia klubok', 'Tél az ', 'Alpokban és Après-Ski', '9 szilveszteri gála és 25 téli este Courmayeur, Campiglio és Cortina klubjaiban.', 'MIND A 34 ESEMÉNY', 'RÉSZLETEK'),
  ga: mkNav('Na hAlpa & Après-Ski 26/27', '34 Imeacht · Courmayeur, Campiglio & Cortina', 'Clubanna Bergamo & Brescia', 'Geimhreadh sna ', 'hAlpa & Après-Ski', '9 ngala Oíche Chinn Bhliana agus 25 oíche gheimhridh i Courmayeur, Campiglio & Cortina.', 'NA 34 IMEACHT UILE', 'SONRAÍ'),
  lv: mkNav('Alpi un Après-Ski 26/27', '34 pasākumi · Courmayeur, Campiglio un Cortina', 'Bergamo un Brešas klubi', 'Ziema ', 'Alpos un Après-Ski', '9 Vecgada galas un 25 ziemas vakari Courmayeur, Campiglio un Cortina kūrortos.', 'VISI 34 PASĀKUMI', 'DETAĻAS'),
  lt: mkNav('Alpės ir Après-Ski 26/27', '34 renginiai · Courmayeur, Campiglio ir Cortina', 'Bergamo ir Brešos klubai', 'Žiema ', 'Alpėse ir Après-Ski', '9 Naujųjų metų galos ir 25 žiemos vakarai Courmayeur, Campiglio ir Cortina kurortuose.', 'VISI 34 RENGINIAI', 'INFORMACIJA'),
  mt: mkNav('L-Alpi u Après-Ski 26/27', '34 Avveniment · Courmayeur, Campiglio u Cortina', 'Klabbs Bergamo u Brescia', 'Xitwa fl-', 'Alpi u Après-Ski', '9 galas tal-Ewwel tas-Sena u 25 lejla xitwija f’Courmayeur, Campiglio u Cortina.', 'L-34 AVVENIMENT KOLLHA', 'DETTALJI'),
  pl: mkNav('Alpy i Après-Ski 26/27', '34 wydarzenia · Courmayeur, Campiglio i Cortina', 'Kluby Bergamo i Brescia', 'Zima w ', 'Alpach i Après-Ski', '9 gal sylwestrowych i 25 zimowych nocy w Courmayeur, Campiglio i Cortinie.', 'WSZYSTKIE 34 WYDARZENIA', 'SZCZEGÓŁY'),
  ro: mkNav('Alpi și Après-Ski 26/27', '34 evenimente · Courmayeur, Campiglio și Cortina', 'Cluburi Bergamo și Brescia', 'Iarna în ', 'Alpi și Après-Ski', '9 gale de Revelion și 25 de nopți de iarnă în Courmayeur, Campiglio și Cortina.', 'TOATE CELE 34 EVENIMENTE', 'DETALII'),
  sk: mkNav('Alpy a Après-Ski 26/27', '34 podujatí · Courmayeur, Campiglio a Cortina', 'Kluby Bergamo a Brescia', 'Zima v ', 'Alpách a Après-Ski', '9 silvestrovských gala a 25 zimných nocí v Courmayeur, Campiglio a Cortine.', 'VŠETKÝCH 34 PODUJATÍ', 'DETAILY'),
  sl: mkNav('Alpe in Après-Ski 26/27', '34 dogodkov · Courmayeur, Campiglio in Cortina', 'Klubi Bergamo in Brescia', 'Zima v ', 'Alpah in Après-Ski', '9 silvestrskih gal in 25 zimskih večerov v Courmayeurju, Campigliu in Cortini.', 'VSEH 34 DOGODKOV', 'PODROBNOSTI'),
  sv: mkNav('Alperna & Après-Ski 26/27', '34 event · Courmayeur, Campiglio & Cortina', 'Klubbar Bergamo & Brescia', 'Vinter i ', 'Alperna & Après-Ski', '9 nyårsgalor och 25 vinterkvällar i Courmayeur, Campiglio och Cortina.', 'ALLA 34 ALPEVENT', 'DETALJER'),
  no: mkNav('Alpene & Après-Ski 26/27', '34 arrangementer · Courmayeur, Campiglio & Cortina', 'Klubber Bergamo & Brescia', 'Vinter i ', 'Alpene & Après-Ski', '9 nyttårsgallaer og 25 vinterkvelder i Courmayeur, Campiglio og Cortina.', 'ALLE 34 ARRANGEMENTER', 'DETALJER'),
  is: mkNav('Alparnir & Après-Ski 26/27', '34 viðburðir · Courmayeur, Campiglio & Cortina', 'Klúbbar Bergamo & Brescia', 'Vetur í ', 'Ölpunum & Après-Ski', '9 áramótagala og 25 vetrarkvöld í Courmayeur, Campiglio og Cortina.', 'ALLIR 34 VIÐBURÐIR', 'UPPLÝSINGAR'),
  uk: mkNav('Альпи та Апре-Скі 26/27', '34 події · Курмайор, Кампійо та Кортіна', 'Клуби Бергамо та Брешії', 'Зима в ', 'Альпах та Апре-Скі', '9 новорічних гала та 25 зимових вечірок у Курмайорі, Кампійо та Кортіні.', 'УСІ 34 ПОДІЇ В АЛЬПАХ', 'ДЕТАЛІ'),
  sq: mkNav('Alpet dhe Après-Ski 26/27', '34 Evente · Courmayeur, Campiglio dhe Cortina', 'Klube Bergamo dhe Brescia', 'Dimri në ', 'Alpe dhe Après-Ski', '9 gala të Vitit të Ri dhe 25 netë dimërore në Courmayeur, Campiglio dhe Cortina.', 'TË 34 EVENTET ALPINE', 'DETAJE'),
  sr: mkNav('Alpi i Après-Ski 26/27', '34 događaja · Courmayeur, Campiglio i Cortina', 'Klubovi Bergamo i Breša', 'Zima u ', 'Alpima i Après-Ski', '9 novogodišnjih gala i 25 zimskih večeri u Courmayeuru, Campigliu i Cortini.', 'SVIH 34 DOGAĐAJA', 'DETALJI'),
  bs: mkNav('Alpe i Après-Ski 26/27', '34 događaja · Courmayeur, Campiglio i Cortina', 'Klubovi Bergamo i Brescia', 'Zima u ', 'Alpama i Après-Ski', '9 novogodišnjih gala i 25 zimskih večeri u Courmayeuru, Campigliu i Cortini.', 'SVIH 34 DOGAĐAJA', 'DETALJI'),
  mk: mkNav('Алпи и Апре-Ски 26/27', '34 настани · Курмајор, Кампиљо и Кортина', 'Клубови Бергамо и Бреша', 'Зима на ', 'Алпите и Апре-Ски', '9 новогодишни гала и 25 зимски ноќи во Курмајор, Кампиљо и Кортина.', 'СИТЕ 34 НАСТАНИ', 'ДЕТАЛИ'),
};

function mkNav(
  megaAlpsTitle: string,
  megaAlpsSub: string,
  megaBgBsTitle: string,
  titleBefore: string,
  titleAccent: string,
  subtitle: string,
  viewAll: string,
  infoCta: string,
): AlpineNavAndHomeCopy {
  return {
    megaAlpsTitle,
    megaAlpsSub,
    megaBgBsTitle,
    megaBgBsSub: 'Setai · Capogiro · Tiky · Zero · Qi · Number One',
    mobileAlpsLabel: `${megaAlpsTitle} (34)`,
    mobileBgBsLabel: `${megaBgBsTitle} (6)`,
    homeCarousel: {
      countBadge: '34 ALPS',
      kicker: 'COURMAYEUR · CAMPIGLIO · CORTINA · CERVINIA · VALTELLINA',
      titleBefore,
      titleAccent,
      subtitle,
      viewAll,
      infoCta,
      waCta: 'WHATSAPP',
    },
  };
}

export function getAlpineNavAndHomeCopy35(rawLocale: string): AlpineNavAndHomeCopy {
  const code = (getLocaleDef(rawLocale)?.code || 'en') as LocaleCode;
  return NAV_COPY_35[code] || NAV_COPY_35.en;
}
