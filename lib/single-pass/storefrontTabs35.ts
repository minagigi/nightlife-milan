import { getLocaleDef, type LocaleCode } from '@/lib/i18n/localeRegistry';

export interface StorefrontTabsCopy {
  destinationEyebrow: string;
  tabAll: string;
  tabMilan: string;
  tabAlpine: string;
  tabWinterDates: string;
  alpineSectionHeading: string;
  alpineSectionLead: string;
  exploreAlpineHubCta: string;
  winterDatesSectionHeading: string;
  winterDatesSectionLead: string;
  feeTransparencyNote: string;
}

const TABS_COPY_35: Record<LocaleCode, StorefrontTabsCopy> = {
  en: {
    destinationEyebrow: 'Filter by Destination & Season',
    tabAll: 'All Passes & Destinations',
    tabMilan: 'Milan & Lake Garda Flagships',
    tabAlpine: 'Alps, Mountain & Ski Weeks',
    tabWinterDates: 'Dec & Jan Holiday Nights',
    alpineSectionHeading: 'Alps, Dolomites & Multi-Night Ski Packages (NYE 2027)',
    alpineSectionLead: 'Official passes, chalet dinners, VIP tables, and 3-to-4-night ski stays across Courmayeur, Madonna di Campiglio, Cortina, Cervinia, Aprica, Bormio, and Valmalenco.',
    exploreAlpineHubCta: 'Open Full 34-Event Alpine Hub',
    winterDatesSectionHeading: 'December & January Scheduled Nights (Courmayeur & Holiday Specials)',
    winterDatesSectionLead: 'Book single-night passes and VIP tables for Christmas at Voya Rooftop, Orthodox NYE at JustMe, and all 10 winter nights at The Box Courmayeur (Dec 4 - Jan 2).',
    feeTransparencyNote: 'Online card & interest-free installment checkout (Klarna, Scalapay, Affirm, Afterpay): +20% Concierge Service & Transaction Fees (20%). Direct bank transfer via WhatsApp +39 351 912 7047: 0% commission.',
  },
  it: {
    destinationEyebrow: 'Scegli per Destinazione e Periodo',
    tabAll: 'Tutti i Pass e Destinazioni',
    tabMilan: 'Top Club Milano e Garda',
    tabAlpine: 'Montagna, Alpi e Settimana Bianca',
    tabWinterDates: 'Serate Dicembre e Gennaio',
    alpineSectionHeading: 'Montagna, Alpi e Pacchetti Settimana Bianca (Capodanno 2027)',
    alpineSectionLead: 'Pass ufficiali, cenoni in quota, tavoli VIP e soggiorni 3 o 4 notti tra Courmayeur, Madonna di Campiglio, Cortina, Cervinia, Aprica, Bormio e Chiesa in Valmalenco.',
    exploreAlpineHubCta: 'Apri l’Hub Completo Alpi (34 Eventi)',
    winterDatesSectionHeading: 'Serate Datate Dicembre e Gennaio (Courmayeur e Feste Speciali)',
    winterDatesSectionLead: 'Prenota singole serate e tavoli VIP per Natale al Voya Rooftop, Capodanno Ortodosso al JustMe e tutte le 10 notti invernali di The Box Courmayeur (4 dic - 2 gen).',
    feeTransparencyNote: 'Acquisto online immediato con carta o in 3/4 rate senza interessi (Klarna, Scalapay, Affirm, Afterpay): +20% Servizio di Conciergerie & Transaction Fees (20%). Bonifico bancario diretto su WhatsApp +39 351 912 7047: 0% commissioni.',
  },
  es: {
    destinationEyebrow: 'Filtrar por Destino y Temporada',
    tabAll: 'Todos los Pases y Destinos',
    tabMilan: 'Clubes de Milán y Lago de Garda',
    tabAlpine: 'Montaña, Alpes y Semana de Esquí',
    tabWinterDates: 'Noches de Diciembre y Enero',
    alpineSectionHeading: 'Alpes, Dolomitas y Paquetes de Esquí (Nochevieja 2027)',
    alpineSectionLead: 'Pases oficiales, cenas en altura, mesas VIP y estancias de 3 o 4 noches en Courmayeur, Madonna di Campiglio, Cortina, Cervinia, Aprica, Bormio y Valmalenco.',
    exploreAlpineHubCta: 'Ver Guía Completa de los Alpes (34 Eventos)',
    winterDatesSectionHeading: 'Fechas de Diciembre y Enero (Courmayeur y Especiales)',
    winterDatesSectionLead: 'Reserva entradas y mesas VIP para Navidad en Voya Rooftop, Año Nuevo Ortodoxo en JustMe y las 10 noches de The Box Courmayeur (4 dic - 2 ene).',
    feeTransparencyNote: 'Pago online con tarjeta o en cuotas sin intereses (Klarna, Scalapay, Affirm, Afterpay): +20% Concierge Service & Transaction Fees (20%). Transferencia bancaria en WhatsApp +39 351 912 7047: 0% comisión.',
  },
  fr: {
    destinationEyebrow: 'Filtrer par Destination et Période',
    tabAll: 'Tous les Pass et Destinations',
    tabMilan: 'Clubs Phares Milan et Lac de Garde',
    tabAlpine: 'Montagne, Alpes et Séjours Ski',
    tabWinterDates: 'Soirées Décembre et Janvier',
    alpineSectionHeading: 'Alpes, Dolomites et Séjours Ski (Nouvel An 2027)',
    alpineSectionLead: 'Pass officiels, dîners d’altitude, tables VIP et séjours 3 ou 4 nuits à Courmayeur, Madonna di Campiglio, Cortina, Cervinia, Aprica, Bormio et Valmalenco.',
    exploreAlpineHubCta: 'Ouvrir le Guide Complet des Alpes (34 Soirées)',
    winterDatesSectionHeading: 'Soirées Programmées Décembre et Janvier (Courmayeur et Fêtes)',
    winterDatesSectionLead: 'Réservez vos pass et tables VIP pour Noël au Voya Rooftop, le Nouvel An Orthodoxe au JustMe et les 10 dates de The Box Courmayeur (4 déc - 2 jan).',
    feeTransparencyNote: 'Paiement en ligne par carte ou en 3/4 fois sans frais (Klarna, Scalapay, Affirm, Afterpay) : +20% Concierge Service & Transaction Fees (20%). Virement bancaire via WhatsApp +39 351 912 7047 : 0% de frais.',
  },
  de: {
    destinationEyebrow: 'Nach Reiseziel und Zeitraum filtern',
    tabAll: 'Alle Pässe & Reiseziele',
    tabMilan: 'Top-Clubs Mailand & Gardasee',
    tabAlpine: 'Alpen, Berge & Skiwochen',
    tabWinterDates: 'Dezember- & Januar-Termine',
    alpineSectionHeading: 'Alpen, Dolomiten & Mehrtagesskipakete (Silvester 2027)',
    alpineSectionLead: 'Offizielle Pässe, Hütten-Galadinner, VIP-Tische und 3- bis 4-Nächte-Pakete in Courmayeur, Madonna di Campiglio, Cortina, Cervinia, Aprica, Bormio und Valmalenco.',
    exploreAlpineHubCta: 'Zum Alpen-Guide mit allen 34 Events',
    winterDatesSectionHeading: 'Dezember- & Januar-Partynächte (Courmayeur & Feiertage)',
    winterDatesSectionLead: 'Einzelpässe und VIP-Tische für Weihnachten im Voya Rooftop, Orthodoxes Neujahr im JustMe und alle 10 Wintertermine im The Box Courmayeur (4. Dez - 2. Jan).',
    feeTransparencyNote: 'Online-Zahlung per Karte oder zinsloser Ratenzahlung (Klarna, Scalapay, Affirm, Afterpay): +20% Concierge Service & Transaction Fees (20%). Banküberweisung via WhatsApp +39 351 912 7047: 0% Gebühr.',
  },
  pt: {
    destinationEyebrow: 'Filtrar por Destino e Temporada',
    tabAll: 'Todos os Passes e Destinos',
    tabMilan: 'Clubes de Milão e Lago de Garda',
    tabAlpine: 'Montanha, Alpes e Semana na Neve',
    tabWinterDates: 'Noites de Dezembro e Janeiro',
    alpineSectionHeading: 'Alpes, Dolomitas e Pacotes de Neve (Réveillon 2027)',
    alpineSectionLead: 'Passes oficiais, ceias em altitude, mesas VIP e pacotes de 3 ou 4 noites em Courmayeur, Madonna di Campiglio, Cortina, Cervinia, Aprica, Bormio e Valmalenco.',
    exploreAlpineHubCta: 'Abrir Guia Completo dos Alpes (34 Eventos)',
    winterDatesSectionHeading: 'Datas de Dezembro e Janeiro (Courmayeur e Especiais)',
    winterDatesSectionLead: 'Reserve ingressos e mesas VIP para o Natal no Voya Rooftop, Ano Novo Ortodoxo no JustMe e as 10 noites do The Box Courmayeur (4 dez - 2 jan).',
    feeTransparencyNote: 'Pagamento online com cartão ou parcelamento sem juros (Klarna, Scalapay, Affirm, Afterpay): +20% Concierge Service & Transaction Fees (20%). Transferência bancária via WhatsApp +39 351 912 7047: 0% taxa.',
  },
  nl: mkTab('Filter op Bestemming', 'Alle Passes & Bestemmingen', 'Milaan & Gardameer Clubs', 'Alpen, Bergen & Skiweken', 'December & Januari Avonden', 'Alpen, Dolomieten & Skipakketten (Oud & Nieuw 2027)', 'Bekijk alle 34 Alpen-Events', 'December & Januari Clubavonden (Courmayeur & Feestdagen)'),
  ru: mkTab('Фильтр по направлению', 'Все пассы и направления', 'Клубы Милана и Гарды', 'Альпы, Горы и Ски-туры', 'Вечеринки Декабря и Января', 'Альпы, Доломиты и Ски-пакеты (Новый год 2027)', 'Открыть гид по Альпам (34 события)', 'Даты Декабря и Января (Курмайор и Праздники)'),
  tr: mkTab('Bölgeye Göre Filtrele', 'Tüm Passlar ve Bölgeler', 'Milano ve Garda Kulüpleri', 'Alpler, Dağ ve Kayak Paketleri', 'Aralık ve Ocak Geceleri', 'Alpler, Dolomitler ve Kayak Paketleri (Yılbaşı 2027)', '34 Etkinliklik Alp Rehberini Aç', 'Aralık ve Ocak Özel Geceleri (Courmayeur ve Tatiller)'),
  zh: mkTab('按目的地与档期筛选', '全部通行证与目的地', '米兰与加尔达湖精选夜店', '阿尔卑斯山与滑雪套餐', '12月与1月节日派对', '阿尔卑斯山、多洛米蒂与滑雪跨年套餐 (2027)', '查看全部34场阿尔卑斯活动', '12月与1月指定日期派对（库马耶与圣诞特别场）'),
  ar: mkTab('تصفية حسب الوجهة والموسم', 'جميع التذاكر والوجهات', 'نوادي ميلانو وبحيرة غاردا', 'جبال الألب وباقات التزلج', 'سهرات ديسمبر ويناير', 'جبال الألب والدولوميت وباقات رأس السنة 2027', 'افتح دليل الألب الكامل (34 فعالية)', 'سهرات ديسمبر ويناير المحددة (كورمايور والعطلات)'),
  bg: mkTab('Филтър по дестинация', 'Всички пасове и дестинации', 'Топ клубове Милано и Гарда', 'Алпи, Планина и Ски пакети', 'Вечери през Декември и Януари', 'Алпи, Доломити и Ски пакети (Нова година 2027)', 'Виж всички 34 алпийски събития', 'Дати през Декември и Януари (Курмайор и Празници)'),
  hr: mkTab('Filtriraj po destinaciji', 'Sve propusnice i destinacije', 'Klubovi Milano i Garda', 'Alpe, Planine i Ski paketi', 'Večeri u Prosincu i Siječnju', 'Alpe, Dolomiti i Ski paketi (Nova godina 2027)', 'Otvori vodič kroz Alpe (34 događanja)', 'Termini u Prosincu i Siječnju (Courmayeur i Blagdani)'),
  cs: mkTab('Filtrovat podle destinace', 'Všechny pasy a destinace', 'Kluby Milán a Lago di Garda', 'Alpy, Hory a Lyžařské pobyty', 'Večery v Prosinci a Lednu', 'Alpy, Dolomity a Lyžařské balíčky (Silvestr 2027)', 'Otevřít průvodce Alpami (34 akcí)', 'Termíny v Prosinci a Lednu (Courmayeur a Svátky)'),
  da: mkTab('Filtrer efter destination', 'Alle pas & destinationer', 'Milano & Gardasøen Klubber', 'Alperne, Bjerge & Skipakker', 'December & Januar Aftener', 'Alperne, Dolomitterne & Skipakker (Nytår 2027)', 'Se alle 34 Alpe-events', 'Planlagte aftener i December & Januar (Courmayeur)'),
  et: mkTab('Filtreeri sihtkoha järgi', 'Kõik pääsmed ja sihtkohad', 'Milano ja Garda klubid', 'Alpid, Mäed ja Suusapaketid', 'Detsembri ja Jaanuari Õhtud', 'Alpid, Dolomiidid ja Suusapaketid (Aastavahetus 2027)', 'Vaata kõiki 34 Alpi üritust', 'Detsembri ja Jaanuari Kuupäevad (Courmayeur ja Pühad)'),
  fi: mkTab('Suodata kohteen mukaan', 'Kaikki passit ja kohteet', 'Milanon ja Gardan klubit', 'Alpit, Vuoret ja Laskettelupaketit', 'Joulu- ja Tammikuun Illat', 'Alpit, Dolomiitit ja Laskettelupaketit (Uusivuosi 2027)', 'Avaa 34 tapahtuman Alppiopas', 'Joulu- ja Tammikuun Erikoisillat (Courmayeur)'),
  el: mkTab('Φίλτρο ανά προορισμό', 'Όλα τα Πάσα & Προορισμοί', 'Κλαμπ Μιλάνο & Λίμνη Γκάρντα', 'Άλπεις, Βουνό & Πακέτα Σκι', 'Βραδιές Δεκεμβρίου & Ιανουαρίου', 'Άλπεις, Δολομίτες & Πακέτα Σκι (Πρωτοχρονιά 2027)', 'Δείτε και τις 34 εκδηλώσεις στις Άλπεις', 'Ημερομηνίες Δεκεμβρίου & Ιανουαρίου (Courmayeur)'),
  hu: mkTab('Szűrés úti cél szerint', 'Minden belépő és helyszín', 'Milánó és Garda-tó klubok', 'Alpok, Hegyek és Sícsomagok', 'Decemberi és Januári Esték', 'Alpok, Dolomitok és Sícsomagok (Szilveszter 2027)', 'Mind a 34 alpesi esemény megnyitása', 'Decemberi és Januári Dátumok (Courmayeur és Ünnepek)'),
  ga: mkTab('Scag de réir Ceann Scríbe', 'Gach Pas & Ceann Scríbe', 'Clubanna Milano & Loch Garda', 'Na hAlpa & Pacáistí Sciála', 'Oícheanta Nollag & Eanáir', 'Na hAlpa, na Dolaimítí & Pacáistí Sciála (2027)', 'Féach ar na 34 Imeacht sna hAlpa', 'Oícheanta Nollag & Eanáir (Courmayeur & Féilte)'),
  lv: mkTab('Filtrēt pēc galamērķa', 'Visas caurlaides un vietas', 'Milānas un Gardas klubi', 'Alpi, Kalni un Slēpošanas paketes', 'Decembra un Janvāra Vakari', 'Alpi, Dolomīti un Slēpošanas paketes (Vecgada 2027)', 'Atvērt Alpu ceļvedi (34 pasākumi)', 'Decembra un Janvāra Datumi (Courmayeur un Svētki)'),
  lt: mkTab('Filtruoti pagal kryptį', 'Visi bilietai ir kryptys', 'Milano ir Gardos klubai', 'Alpės, Kalnai ir Slidinėjimo paketai', 'Gruodžio ir Sausio Vakarai', 'Alpės, Dolomitai ir Slidinėjimo paketai (2027)', 'Atidaryti Alpių gidą (34 renginiai)', 'Gruodžio ir Sausio Datos (Courmayeur ir Šventės)'),
  mt: mkTab('Iffiltra skont id-Destinazzjoni', 'Il-Passes u d-Destinazzjonijiet Kollha', 'Klabbs ta’ Milan u Garda', 'L-Alpi, Muntanji u Pakketti Ski', 'Serati ta’ Diċembru u Jannar', 'L-Alpi, id-Dolomiti u Pakketti Ski (2027)', 'Iftaħ il-Gwida tal-Alpi (34 Avveniment)', 'Serati ta’ Diċembru u Jannar (Courmayeur u Festi)'),
  pl: mkTab('Filtruj według kierunku', 'Wszystkie karnety i kierunki', 'Kluby Mediolan i Jezioro Garda', 'Alpy, Góry i Pakiety Narciarskie', 'Wieczory w Grudniu i Styczniu', 'Alpy, Dolomity i Pakiety Narciarskie (Sylwester 2027)', 'Otwórz przewodnik po Alpach (34 wydarzenia)', 'Terminy w Grudniu i Styczniu (Courmayeur i Święta)'),
  ro: mkTab('Filtrează după destinație', 'Toate Pass-urile și Destinațiile', 'Cluburi Milano și Lacul Garda', 'Alpi, Munte și Pachete de Schi', 'Seri în Decembrie și Ianuarie', 'Alpi, Dolomiți și Pachete de Schi (Revelion 2027)', 'Deschide Ghidul Alpilor (34 Evenimente)', 'Date în Decembrie și Ianuarie (Courmayeur și Sărbători)'),
  sk: mkTab('Filtrovať podľa destinácie', 'Všetky pasy a destinácie', 'Kluby Miláno a Jazero Garda', 'Alpy, Hory a Lyžiarske pobyty', 'Večery v Decembri a Januári', 'Alpy, Dolomity a Lyžiarske balíky (Silvester 2027)', 'Otvoriť sprievodcu Alpami (34 podujatí)', 'Termíny v Decembri a Januári (Courmayeur a Sviatky)'),
  sl: mkTab('Filtriraj po destinaciji', 'Vse vstopnice in destinacije', 'Klubi Milano in Gardsko jezero', 'Alpe, Gore in Smučarski paketi', 'Večeri v Decembru in Januarju', 'Alpe, Dolomiti in Smučarski paketi (Silvestrovanje 2027)', 'Odpri vodnik po Alpah (34 dogodkov)', 'Termini v Decembru in Januarju (Courmayeur in Prazniki)'),
  sv: mkTab('Filtrera efter resmål', 'Alla pass & resmål', 'Milano & Gardasjön Klubbar', 'Alperna, Fjäll & Skidpaket', 'December & Januari Kvällar', 'Alperna, Dolomiterna & Skidpaket (Nyår 2027)', 'Öppna Alpguiden (34 event)', 'Planerade kvällar i December & Januari (Courmayeur)'),
  no: mkTab('Filtrer etter reisemål', 'Alle pass & reisemål', 'Milano & Gardasjøen Klubber', 'Alpene, Fjell & Skipakker', 'Desember & Januar Kvelder', 'Alpene, Dolomittene & Skipakker (Nyttår 2027)', 'Åpne Alpeguiden (34 arrangementer)', 'Datoer i Desember & Januar (Courmayeur & Høytid)'),
  is: mkTab('Sía eftir áfangastað', 'Allir passar & áfangastaðir', 'Mílanó & Gardavatn Klúbbar', 'Alparnir, Fjöll & Skíðapakkar', 'Kvöld í Desember & Janúar', 'Alparnir, Dólómítarnir & Skíðapakkar (Áramót 2027)', 'Opna Alpaleiðarvísi (34 viðburðir)', 'Dagsetningar í Desember & Janúar (Courmayeur)'),
  uk: mkTab('Фільтр за напрямком', 'Усі паси та напрямки', 'Клуби Мілана та озера Гарда', 'Альпи, Гори та Лижні пакети', 'Вечори Грудня та Січня', 'Альпи, Доломіти та Лижні пакети (Новий рік 2027)', 'Відкрити гід Альпами (34 події)', 'Дати Грудня та Січня (Курмайор та Свята)'),
  sq: mkTab('Filtro sipas Destinacionit', 'Të Gjitha Biletat dhe Destinacionet', 'Klubet Milano dhe Liqeni i Gardës', 'Alpet, Mali dhe Paketa Skish', 'Mbrëmjet e Dhjetorit dhe Janarit', 'Alpet, Dolomitet dhe Paketa Skish (Viti i Ri 2027)', 'Hap Udhëzuesin e Alpeve (34 Evente)', 'Datat e Dhjetorit dhe Janarit (Courmayeur dhe Festa)'),
  sr: mkTab('Filtriraj po destinaciji', 'Sve propusnice i destinacije', 'Klubovi Milano i Garda', 'Alpi, Planine i Ski paketi', 'Večeri u Decembru i Januaru', 'Alpi, Dolomiti i Ski paketi (Nova godina 2027)', 'Otvori vodič kroz Alpe (34 događaja)', 'Termini u Decembru i Januaru (Courmayeur i Praznici)'),
  bs: mkTab('Filtriraj po destinaciji', 'Sve propusnice i destinacije', 'Klubovi Milano i Garda', 'Alpe, Planine i Ski paketi', 'Večeri u Decembru i Januaru', 'Alpe, Dolomiti i Ski paketi (Nova godina 2027)', 'Otvori vodič kroz Alpe (34 događaja)', 'Termini u Decembru i Januaru (Courmayeur i Praznici)'),
  mk: mkTab('Филтрирај по дестинација', 'Сите пропусници и дестинации', 'Клубови Милано и Гарда', 'Алпи, Планина и Ски пакети', 'Вечери во Декември и Јануари', 'Алпи, Доломити и Ски пакети (Нова година 2027)', 'Отвори го водичот за Алпите (34 настани)', 'Термини во Декември и Јануари (Курмајор и Празници)'),
};

function mkTab(
  destinationEyebrow: string,
  tabAll: string,
  tabMilan: string,
  tabAlpine: string,
  tabWinterDates: string,
  alpineSectionHeading: string,
  exploreAlpineHubCta: string,
  winterDatesSectionHeading: string,
): StorefrontTabsCopy {
  return {
    destinationEyebrow,
    tabAll,
    tabMilan,
    tabAlpine,
    tabWinterDates,
    alpineSectionHeading,
    alpineSectionLead:
      'Courmayeur · Madonna di Campiglio · Cortina d’Ampezzo · Breuil-Cervinia · Aprica · Bormio · Chiesa in Valmalenco.',
    exploreAlpineHubCta,
    winterDatesSectionHeading,
    winterDatesSectionLead:
      'Voya Rooftop (25.12.2026) · JustMe Milano (13.01.2027) · The Box Courmayeur (04.12.2026 - 02.01.2027).',
    feeTransparencyNote:
      '/single-pass (Klarna, Scalapay, Affirm, Afterpay): +20% Concierge Service & Transaction Fees (20%). WhatsApp +39 351 912 7047: 0%.',
  };
}

export function getStorefrontTabsCopy35(rawLocale: string): StorefrontTabsCopy {
  const code = (getLocaleDef(rawLocale)?.code || 'en') as LocaleCode;
  return TABS_COPY_35[code] || TABS_COPY_35.en;
}
