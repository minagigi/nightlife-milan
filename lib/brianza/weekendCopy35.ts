import { getLocaleDef, type LocaleCode } from '@/lib/i18n/localeRegistry';

export interface BrianzaClubFormulaCard {
  name: string;
  cityExit: string;
  dinnerFormula: string;
  earlyBottleBenefit: string;
  tableTier: string;
}

export interface BrianzaWeekendCopy {
  tocLabel: string;
  eyebrow: string;
  heading: string;
  subtitle: string;
  showDinnerHeading: string;
  clubs: readonly [BrianzaClubFormulaCard, BrianzaClubFormulaCard, BrianzaClubFormulaCard];
  carouselHeading: string;
  openEventCta: string;
  bookWaCta: string;
}

const CLUBS_IT: readonly [BrianzaClubFormulaCard, BrianzaClubFormulaCard, BrianzaClubFormulaCard] = [
  {
    name: 'Noir Club & Restaurant Lissone',
    cityExit: 'Lissone · Parco di Monza / SS36 Valassina (parcheggio esterno gratuito)',
    dinnerFormula: 'Show Dinner cantata Venerdì e Sabato: 30 € a persona (1 bottiglia di vino ogni 5 ospiti + ingresso serata)',
    earlyBottleBenefit: 'Sconto -15% sul listino bottiglie ordinando al tavolo entro le ore 23:30',
    tableTier: 'Tavoli Pista da 160 € (5-6 pass) · Privé da 250 € · Capodanno 2027 da 30 €',
  },
  {
    name: 'Movie Club Desio',
    cityExit: 'Desio · Direttrice SS36 Milano-Lecco (fuori ZTL e Area C)',
    dinnerFormula: 'Cena Spettacolo del Weekend: 30 € a persona (menu completo, 1 bottiglia di vino ogni 5 persone e DJ set)',
    earlyBottleBenefit: 'Riduzione -15% sulle bottiglie premium ordinate al tavolo prima delle 23:30',
    tableTier: 'Tavoli Pista da 150 € (5-6 pass) · Console Privé da 250 € · Capodanno 2027 attivo',
  },
  {
    name: 'Molto Club Carate Brianza',
    cityExit: 'Carate Brianza · Alta Brianza SS36 (ampio parcheggio dedicato)',
    dinnerFormula: 'Venerdì e Sabato Ordinari Show Dinner: 30 € a persona (1 bottiglia di vino ogni 5 ospiti + club)',
    earlyBottleBenefit: 'Agevolazione -15% sulle bottiglie scelte entro le 23:30 nei weekend ordinari',
    tableTier: 'Tavoli Weekend da 160 € (5-6 pass) · Prenotazione tavoli su WhatsApp +39 351 912 7047',
  },
];

const CLUBS_EN: readonly [BrianzaClubFormulaCard, BrianzaClubFormulaCard, BrianzaClubFormulaCard] = [
  {
    name: 'Noir Club & Restaurant Lissone',
    cityExit: 'Lissone · Monza Park / SS36 Highway (free outdoor parking, outside Milan ZTL)',
    dinnerFormula: 'Friday & Saturday Singing Show Dinner: €30 per person (1 bottle of wine per 5 guests + club night)',
    earlyBottleBenefit: '-15% off official bottle list prices for table orders placed before 23:30',
    tableTier: 'Dancefloor Tables from €160 (5-6 passes) · Privé from €250 · NYE 2027 from €30',
  },
  {
    name: 'Movie Club Desio',
    cityExit: 'Desio · SS36 Milan-Lecco Corridor (easy car access, zero ZTL cameras)',
    dinnerFormula: 'Weekend Singing Dinner Show: €30 per person (full menu, 1 wine bottle per 5 guests & club access)',
    earlyBottleBenefit: '-15% early-order privilege on spirit & champagne bottles before 23:30',
    tableTier: 'Dancefloor Tables from €150 (5-6 passes) · Console Privé from €250 · NYE 2027 open',
  },
  {
    name: 'Molto Club Carate Brianza',
    cityExit: 'Carate Brianza · SS36 North Brianza (dedicated guest parking)',
    dinnerFormula: 'Regular Friday & Saturday Show Dinner: €30 per person (1 wine bottle per 5 guests + club night)',
    earlyBottleBenefit: '-15% bottle service advantage when ordering at your table before 23:30 on regular weekends',
    tableTier: 'Weekend Tables from €160 (5-6 passes) · Direct WhatsApp booking +39 351 912 7047',
  },
];

function mkBrianza(
  tocLabel: string,
  eyebrow: string,
  heading: string,
  subtitle: string,
  showDinnerHeading: string,
  carouselHeading: string,
  openEventCta: string,
  bookWaCta: string,
  isIt = false,
): BrianzaWeekendCopy {
  return {
    tocLabel,
    eyebrow,
    heading,
    subtitle,
    showDinnerHeading,
    clubs: isIt ? CLUBS_IT : CLUBS_EN,
    carouselHeading,
    openEventCta,
    bookWaCta,
  };
}

const BRIANZA_COPY_35: Record<LocaleCode, BrianzaWeekendCopy> = {
  it: mkBrianza(
    'Weekend Monza e Brianza',
    'POLO MONZA, BRIANZA E NORD-EST · FUORI ZTL · PARCHEGGIO GRATUITO SS36',
    'Weekend e Capodanno in Monza e Brianza: Show Dinner 30 € e Tavoli fuori ZTL',
    'Per chi arriva in auto da Monza, Brianza, Como, Lecco o Milano Nord evitando Area C e ZTL: cena cantata del venerdì e sabato a 30 € (1 bottiglia di vino ogni 5 ospiti), -15% sulle bottiglie entro le 23:30 e 6 veglioni aperti di Capodanno 2027.',
    'Formule Weekend Ordinario (Ven & Sab): Noir Lissone, Movie Desio e Molto Carate Brianza',
    '6 Eventi di Capodanno 2027 Aperti tra Monza, Brianza e Hinterland Nord-Est',
    'Scheda e Prezzi',
    'Prenota Tavolo / Cena su WhatsApp',
    true,
  ),
  en: mkBrianza(
    'Monza & Brianza Weekend',
    'MONZA, BRIANZA & NORTH-EAST CORRIDOR · OUTSIDE ZTL · FREE SS36 PARKING',
    'Monza & Brianza Weekend & NYE: €30 Singing Dinners & Free-Parking Clubs',
    'Driving from Monza, Brianza, Como, Lecco, or North Milan without ZTL cameras: regular Friday & Saturday Singing Show Dinners at €30 (1 wine bottle per 5 guests), -15% on bottles ordered before 23:30, plus 6 open NYE 2027 parties.',
    'Regular Friday & Saturday Formulas: Noir Lissone, Movie Desio & Molto Carate Brianza',
    '6 Open New Year’s Eve 2027 Parties in Monza, Brianza & North-East Milan',
    'Details & Rates',
    'Book Dinner / Table on WhatsApp',
  ),
  es: mkBrianza('Fin de Semana Monza y Brianza', 'MONZA Y BRIANZA · FUERA DE ZTL · PARKING GRATUITO SS36', 'Fin de Semana y Nochevieja en Monza y Brianza: Cena Cantada 30 €', 'Cenas cantadas de viernes y sábado a 30 € (1 botella de vino cada 5 personas), -15% en botellas antes de las 23:30 y 6 fiestas abiertas de Nochevieja 2027.', 'Fórmulas de Viernes y Sábado: Noir Lissone, Movie Desio y Molto Carate', '6 Fiestas de Nochevieja 2027 Abiertas en Monza, Brianza y Noreste', 'Ficha y Precios', 'Reservar por WhatsApp'),
  fr: mkBrianza('Week-end Monza et Brianza', 'MONZA ET BRIANZA · HORS ZTL · PARKING GRATUIT SS36', 'Week-end et Nouvel An à Monza et Brianza : Dîner Chanté 30 €', 'Dîners chantés vendredi et samedi à 30 € (1 bouteille de vin pour 5 invités), -15% sur les bouteilles avant 23h30 et 6 réveillons 2027 ouverts.', 'Formules Vendredi et Samedi : Noir Lissone, Movie Desio et Molto Carate', '6 Soirées du Nouvel An 2027 Ouvertes à Monza, Brianza et Nord-Est', 'Détails & Tarifs', 'Réserver sur WhatsApp'),
  de: mkBrianza('Wochenende Monza & Brianza', 'MONZA & BRIANZA · AUSSERHALB ZTL · KOSTENLOS PARKEN SS36', 'Wochenende & Silvester in Monza & Brianza: Singing Dinner 30 €', 'Freitag- & Samstag-Singing-Dinner für 30 € (1 Flasche Wein pro 5 Gäste), -15% auf Flaschen vor 23:30 Uhr sowie 6 offene Silvesterpartys 2027.', 'Freitag & Samstag Formeln: Noir Lissone, Movie Desio & Molto Carate', '6 Offene Silvesterpartys 2027 in Monza, Brianza & Nordost-Mailand', 'Infos & Preise', 'Per WhatsApp buchen'),
  pt: mkBrianza('Fim de Semana Monza e Brianza', 'MONZA E BRIANZA · FORA DA ZTL · ESTACIONAMENTO GRÁTIS SS36', 'Fim de Semana e Réveillon em Monza e Brianza: Jantar Cantado 30 €', 'Jantares cantados de sexta e sábado a 30 € (1 garrafa de vinho a cada 5 pessoas), -15% em garrafas até 23:30 e 6 festas abertas de Réveillon 2027.', 'Fórmulas de Sexta e Sábado: Noir Lissone, Movie Desio e Molto Carate', '6 Festas de Réveillon 2027 Abertas em Monza, Brianza e Nordeste', 'Detalhes e Preços', 'Reservar no WhatsApp'),
  nl: mkBrianza('Weekend Monza & Brianza', 'MONZA & BRIANZA · BUITEN ZTL · GRATIS PARKEREN SS36', 'Weekend & Oud en Nieuw in Monza & Brianza: Show Dinner 30 €', 'Vrijdag & zaterdag Show Dinner voor 30 € (1 fles wijn per 5 gasten), -15% op flessen vóór 23:30 en 6 geopende Oud & Nieuw-feesten.', 'Weekendformules: Noir Lissone, Movie Desio & Molto Carate', '6 Geopende Oud & Nieuw 2027 Events in Monza & Brianza', 'Info & Prijzen', 'Boek via WhatsApp'),
  ru: mkBrianza('Уикенд Монца и Брианца', 'МОНЦА И БРИАНЦА · ВНЕ ЗОНЫ ZTL · БЕСПЛАТНАЯ ПАРКОВКА SS36', 'Уикенд и Новый год в Монце и Брианце: Поющий ужин 30 €', 'Пятница и суббота Show Dinner за 30 € (1 бутылка вина на 5 гостей), скидка -15% на бутылки до 23:30 и 6 открытых новогодних вечеринок 2027.', 'Форматы уикенда: Noir Lissone, Movie Desio и Molto Carate', '6 Открытых Новогодних Вечеринок 2027 в Монце и Брианце', 'Цены и детали', 'Бронь в WhatsApp'),
  tr: mkBrianza('Monza ve Brianza Hafta Sonu', 'MONZA VE BRIANZA · ZTL DIŞI · ÜCRETSİZ OTOPARK SS36', 'Monza ve Brianza Hafta Sonu ve Yılbaşı: Show Dinner 30 €', 'Cuma ve cumartesi 30 € Show Dinner (5 kişiye 1 şişe şarap), 23:30 öncesi şişelerde -%15 indirim ve 6 açık Yılbaşı 2027 partisi.', 'Hafta Sonu Formülleri: Noir Lissone, Movie Desio ve Molto Carate', 'Monza ve Brianza’da 6 Açık Yılbaşı 2027 Etkinliği', 'Detay ve Fiyat', 'WhatsApp Rezervasyon'),
  zh: mkBrianza('蒙扎与布里安扎周末派对', '蒙扎与布里安扎 · 免ZTL限行 · SS36免费停车', '蒙扎与布里安扎周末及跨年：30欧元欢唱晚宴与VIP卡座', '周五周六30欧元Show Dinner（每5人含1瓶葡萄酒），23:30前点酒享85折优惠，另含6场2027跨年派对。', '周末晚宴方案：Noir Lissone、Movie Desio 与 Molto Carate', '蒙扎与布里安扎6场开放预订的2027跨年活动', '详情与价格', 'WhatsApp预订'),
  ar: mkBrianza('عطلة نهاية الأسبوع مونزا وبريانزا', 'مونزا وبريانزا · خارج منطقة ZTL · مواقف مجانية SS36', 'مونزا وبريانزا في نهاية الأسبوع ورأس السنة: عشاء استعراضي 30 €', 'عشاء غنائي الجمعة والسبت بسعر 30 € (زجاجة نبيذ لكل 5 ضيوف) وخصم 15% على الزجاجات قبل 23:30 مع 6 حفلات رأس السنة 2027.', 'باقات نهاية الأسبوع: Noir Lissone وMovie Desio وMolto Carate', '6 حفلات رأس السنة 2027 متاحة في مونزا وبريانزا', 'التفاصيل والأسعار', 'احجز عبر واتساب'),
  bg: mkBrianza('Уикенд Монца и Брианца', 'МОНЦА И БРИАНЦА · ИЗВЪН ZTL · БЕЗПЛАТЕН ПАРКИНГ SS36', 'Уикенд и Нова година в Монца и Брианца: Show Dinner 30 €', 'Петък и събота Show Dinner за 30 € (1 бутилка вино на 5 гости), -15% за бутилки преди 23:30 и 6 новогодишни партита 2027.', 'Уикенд формули: Noir Lissone, Movie Desio и Molto Carate', '6 Отворени Новогодишни Събития 2027 в Монца и Брианца', 'Детайли и цени', 'Резервирай в WhatsApp'),
  hr: mkBrianza('Vikend Monza i Brianza', 'MONZA I BRIANZA · IZVAN ZTL · BESPLATAN PARKING SS36', 'Vikend i Nova godina u Monzi i Brianzi: Show Dinner 30 €', 'Petkom i subotom pjevana večera 30 € (1 boca vina na 5 gostiju), -15% na boce prije 23:30 i 6 otvorenih dočeka 2027.', 'Vikend ponuda: Noir Lissone, Movie Desio i Molto Carate', '6 Otvorenih Dočeka Nove Godine 2027 u Monzi i Brianzi', 'Detalji i cijene', 'Rezerviraj na WhatsApp'),
  cs: mkBrianza('Víkend Monza a Brianza', 'MONZA A BRIANZA · MIMO ZTL · PARKOVÁNÍ ZDARMA SS36', 'Víkend a Silvestr v Monze a Brianze: Show Dinner 30 €', 'Páteční a sobotní zpívaná večeře za 30 € (1 láhev vína pro 5 hostů), sleva -15% na láhve do 23:30 a 6 silvestrovských akcí 2027.', 'Víkendové balíčky: Noir Lissone, Movie Desio a Molto Carate', '6 Otevřených Silvestrovských Akcí 2027 v Monze a Brianze', 'Detail a ceny', 'Rezervace přes WhatsApp'),
  da: mkBrianza('Weekend Monza & Brianza', 'MONZA & BRIANZA · UDEN FOR ZTL · GRATIS PARKERING SS36', 'Weekend & Nytår i Monza og Brianza: Show Dinner 30 €', 'Fredag og lørdag Show Dinner til 30 € (1 flaske vin pr. 5 gæster), -15% på flasker før kl. 23:30 samt 6 åbne nytårsfester 2027.', 'Weekendformler: Noir Lissone, Movie Desio & Molto Carate', '6 Åbne Nytårsevents 2027 i Monza og Brianza', 'Detaljer & Priser', 'Book via WhatsApp'),
  et: mkBrianza('Monza ja Brianza Nädalavahetus', 'MONZA JA BRIANZA · VÄLJASPOOL ZTL · TASUTA PARKIMINE SS36', 'Nädalavahetus ja Aastavahetus Monzas ja Brianzas: Show Dinner 30 €', 'Reedel ja laupäeval Show Dinner 30 € (1 pudel veini 5 külalise kohta), -15% pudelitelt enne 23:30 ja 6 aastavahetuse pidu 2027.', 'Nädalavahetuse paketid: Noir Lissone, Movie Desio ja Molto Carate', '6 Avatud Aastavahetuse Üritust 2027 Monzas ja Brianzas', 'Info ja hinnad', 'Broneeri WhatsAppis'),
  fi: mkBrianza('Monza ja Brianza Viikonloppu', 'MONZA JA BRIANZA · ZTL-ALUEEN ULKOPUOLELLA · ILMAINEN PYSÄKÖINTI', 'Viikonloppu ja Uusivuosi Monzassa ja Brianzassa: Show Dinner 30 €', 'Perjantain ja lauantain Show Dinner 30 € (1 viinipullo 5 vieraalle), -15% pulloista ennen klo 23:30 sekä 6 uudenvuoden 2027 juhlaa.', 'Viikonloppupaketit: Noir Lissone, Movie Desio & Molto Carate', '6 Avointa Uudenvuoden 2027 Tapahtumaa Monzassa ja Brianzassa', 'Tiedot ja hinnat', 'Varaa WhatsAppissa'),
  el: mkBrianza('Σαββατοκύριακο Μόντσα & Μπριάντσα', 'ΜΟΝΤΣΑ & ΜΠΡΙΑΝΤΣΑ · ΕΚΤΟΣ ZTL · ΔΩΡΕΑΝ ΠΑΡΚΙΝΓΚ SS36', 'Σαββατοκύριακο & Πρωτοχρονιά σε Μόντσα και Μπριάντσα: Show Dinner 30 €', 'Παρασκευή και Σάββατο Show Dinner 30 € (1 φιάλη κρασί ανά 5 άτομα), -15% στις φιάλες έως τις 23:30 και 6 ρεβεγιόν 2027.', 'Πακέτα Σαββατοκύριακου: Noir Lissone, Movie Desio & Molto Carate', '6 Ανοιχτά Πάρτι Πρωτοχρονιάς 2027 σε Μόντσα & Μπριάντσα', 'Λεπτομέρειες & Τιμές', 'Κράτηση στο WhatsApp'),
  hu: mkBrianza('Monza és Brianza Hétvége', 'MONZA ÉS BRIANZA · ZTL-EN KÍVÜL · INGYENES PARKOLÁS SS36', 'Hétvége és Szilveszter Monzában és Brianzában: Show Dinner 30 €', 'Péntek és szombat Show Dinner 30 € (1 üveg bor 5 főre), -15% kedvezmény palackokra 23:30 előtt és 6 nyitott szilveszteri buli 2027.', 'Hétvégi csomagok: Noir Lissone, Movie Desio és Molto Carate', '6 Nyitott Szilveszteri Esemény 2027-ben Monzában és Brianzában', 'Részletek és árak', 'Foglalás WhatsAppon'),
  ga: mkBrianza('Deireadh Seachtaine Monza & Brianza', 'MONZA & BRIANZA · LASMUIGH DE ZTL · PÁIRCEÁIL SAOR IN AISCE', 'Deireadh Seachtaine & Cinn Bhliana i Monza & Brianza: Show Dinner 30 €', 'Show Dinner Aoine & Satharn ar 30 € (1 bhuidéal fíona in aghaidh 5 aoi), -15% ar bhuidéil roimh 23:30 agus 6 chóisir Cinn Bhliana 2027.', 'Foirmle Deireadh Seachtaine: Noir Lissone, Movie Desio & Molto Carate', '6 Imeacht Oíche Chinn Bhliana 2027 i Monza & Brianza', 'Sonraí & Praghsanna', 'Áirithint ar WhatsApp'),
  lv: mkBrianza('Moncas un Briancas Nedēļas Nogale', 'MONCA UN BRIANCA · ĀRPUS ZTL · BEZMAKSAS AUTOSTĀVVIETA SS36', 'Nedēļas Nogale un Vecgada Vakars Moncā un Briancā: Show Dinner 30 €', 'Piektdien un sestdien Show Dinner 30 € (1 vīna pudele uz 5 viesiem), -15% pudelēm līdz 23:30 un 6 Vecgada 2027 pasākumi.', 'Nedēļas nogales piedāvājumi: Noir Lissone, Movie Desio un Molto Carate', '6 Atvērti Vecgada 2027 Pasākumi Moncā un Briancā', 'Detaļas un cenas', 'Rezervēt WhatsApp'),
  lt: mkBrianza('Moncos ir Briancos Savaitgalis', 'MONCA IR BRIANCA · UŽ ZTL RIBŲ · NEMOKAMAS PARKAVIMAS SS36', 'Savaitgalis ir Naujieji Metai Moncoje ir Briancoje: Show Dinner 30 €', 'Penktadienio ir šeštadienio Show Dinner už 30 € (1 vyno butelis 5 svečiams), -15% buteliams iki 23:30 ir 6 Naujųjų metų 2027 renginiai.', 'Savaitgalio pasiūlymai: Noir Lissone, Movie Desio ir Molto Carate', '6 Atviri Naujametiniai 2027 Renginiai Moncoje ir Briancoje', 'Informacija ir kainos', 'Rezervuoti per WhatsApp'),
  mt: mkBrianza(' Tmiem il-Ġimgħa Monza u Brianza'.trim(), 'MONZA U BRIANZA · BARRA ZTL · PARKEĠĠ B’XEJN SS36', 'Tmiem il-Ġimgħa u l-Ewwel tas-Sena f’Monza u Brianza: Show Dinner 30 €', 'Il-Ġimgħa u s-Sibt Show Dinner b’30 € (flixkun inbid kull 5 mistednin), -15% fuq fliexken qabel il-23:30 u 6 serati tal-Ewwel tas-Sena 2027.', 'Formoli ta’ Tmiem il-Ġimgħa: Noir Lissone, Movie Desio u Molto Carate', '6 Avvenimenti Miftuħa tal-Ewwel tas-Sena 2027 f’Monza u Brianza', 'Dettalji u Prezzijiet', 'Ibbukkja fuq WhatsApp'),
  pl: mkBrianza('Weekend Monza i Brianza', 'MONZA I BRIANZA · POZA STREFĄ ZTL · DARMOWY PARKING SS36', 'Weekend i Sylwester w Monzy i Brianzy: Show Dinner 30 €', 'Piątkowe i sobotnie rozśpiewane kolacje za 30 € (1 butelka wina na 5 osób), -15% na butelki przed 23:30 oraz 6 otwartych imprez sylwestrowych 2027.', 'Oferty weekendowe: Noir Lissone, Movie Desio i Molto Carate', '6 Otwartych Imprez Sylwestrowych 2027 w Monzy i Brianzy', 'Szczegóły i ceny', 'Rezerwuj na WhatsApp'),
  ro: mkBrianza('Weekend Monza și Brianza', 'MONZA ȘI BRIANZA · ÎN AFARA ZTL · PARCARE GRATUITĂ SS36', 'Weekend și Revelion în Monza și Brianza: Show Dinner 30 €', 'Vineri și sâmbătă Show Dinner la 30 € (1 sticlă de vin la 5 invitați), -15% la sticle înainte de 23:30 și 6 petreceri de Revelion 2027.', 'Formule de weekend: Noir Lissone, Movie Desio și Molto Carate', '6 Evenimente de Revelion 2027 Deschise în Monza și Brianza', 'Detalii și prețuri', 'Rezervă pe WhatsApp'),
  sk: mkBrianza('Víkend Monza a Brianza', 'MONZA A BRIANZA · MIMO ZTL · BEZPLATNÉ PARKOVANIE SS36', 'Víkend a Silvester v Monze a Brianze: Show Dinner 30 €', 'Piatková a sobotná spievaná večera za 30 € (1 fľaša vína pre 5 hostí), zľava -15% na fľaše do 23:30 a 6 silvestrovských podujatí 2027.', 'Víkendové ponuky: Noir Lissone, Movie Desio a Molto Carate', '6 Otvorených Silvestrovských Podujatí 2027 v Monze a Brianze', 'Detaily a ceny', 'Rezervácia cez WhatsApp'),
  sl: mkBrianza('Vikend Monza in Brianza', 'MONZA IN BRIANZA · IZVEN ZTL · BREZPLAČNO PARKIRANJE SS36', 'Vikend in Silvestrovanje v Monzi in Brianzi: Show Dinner 30 €', 'Petkova in sobotna pevska večerja za 30 € (1 steklenica vina na 5 gostov), -15% na steklenice pred 23:30 in 6 silvestrovanj 2027.', 'Vikend ponudba: Noir Lissone, Movie Desio in Molto Carate', '6 Odprtih Silvestrskih Dogodkov 2027 v Monzi in Brianzi', 'Podrobnosti in cene', 'Rezerviraj prek WhatsApp'),
  sv: mkBrianza('Helg i Monza & Brianza', 'MONZA & BRIANZA · UTANFÖR ZTL · FRI PARKERING SS36', 'Helg & Nyår i Monza och Brianza: Show Dinner 30 €', 'Fredag och lördag Show Dinner för 30 € (1 flaska vin per 5 gäster), -15% på flaskor före 23:30 samt 6 öppna nyårsfester 2027.', 'Helgpaket: Noir Lissone, Movie Desio & Molto Carate', '6 Öppna Nyårsevent 2027 i Monza och Brianza', 'Detaljer & Priser', 'Boka via WhatsApp'),
  no: mkBrianza('Helg i Monza & Brianza', 'MONZA & BRIANZA · UTENFOR ZTL · GRATIS PARKERING SS36', 'Helg & Nyttår i Monza og Brianza: Show Dinner 30 €', 'Fredag og lørdag Show Dinner til 30 € (1 flaske vin per 5 gjester), -15% på flasker før kl. 23:30 og 6 åpne nyttårsfester 2027.', 'Helgepakker: Noir Lissone, Movie Desio & Molto Carate', '6 Åpne Nyttårsarrangementer 2027 i Monza og Brianza', 'Detaljer & Priser', 'Bestill på WhatsApp'),
  is: mkBrianza('Helgi í Monza & Brianza', 'MONZA & BRIANZA · UTAN ZTL · ÓKEYPIS BÍLASTÆÐI SS36', 'Helgi & Áramót í Monza og Brianza: Show Dinner 30 €', 'Föstudags- og laugardagskvöld Show Dinner á 30 € (1 vínflaska á 5 gesti), -15% af flöskum fyrir 23:30 og 6 áramótaviðburðir 2027.', 'Helgarpakkar: Noir Lissone, Movie Desio & Molto Carate', '6 Opnir Áramótaviðburðir 2027 í Monza og Brianza', 'Upplýsingar & Verð', 'Bóka á WhatsApp'),
  uk: mkBrianza('Вікенд Монца та Бріанца', 'МОНЦА ТА БРІАНЦА · ПОЗА ЗОНОЮ ZTL · БЕЗКОШТОВНИЙ ПАРКІНГ SS36', 'Вікенд та Новий рік у Монці та Бріанці: Show Dinner 30 €', 'П’ятниця та субота Show Dinner за 30 € (1 пляшка вина на 5 гостей), знижка -15% на пляшки до 23:30 та 6 новорічних подій 2027.', 'Формати вікенду: Noir Lissone, Movie Desio та Molto Carate', '6 Відкритих Новорічних Подій 2027 у Монці та Бріанці', 'Деталі та ціни', 'Бронювання у WhatsApp'),
  sq: mkBrianza('Fundjavë Monza dhe Brianza', 'MONZA DHE BRIANZA · JASHTË ZTL · PARKIM FALAS SS36', 'Fundjavë dhe Viti i Ri në Monza dhe Brianza: Show Dinner 30 €', 'Të premten dhe të shtunën Show Dinner 30 € (1 shishe verë për 5 miq), -15% në shishe para orës 23:30 dhe 6 festa të Vitit të Ri 2027.', 'Paketat e Fundjavës: Noir Lissone, Movie Desio dhe Molto Carate', '6 Evente të Hapura të Vitit të Ri 2027 në Monza dhe Brianza', 'Detaje dhe Çmime', 'Rezervo në WhatsApp'),
  sr: mkBrianza('Vikend Monza i Brianza', 'MONZA I BRIANZA · VAN ZTL ZONE · BESPLATAN PARKING SS36', 'Vikend i Nova godina u Monzi i Brianzi: Show Dinner 30 €', 'Petkom i subotom pevana večera 30 € (1 flaša vina na 5 gostiju), -15% na flaše pre 23:30 i 6 otvorenih dočeka 2027.', 'Vikend ponuda: Noir Lissone, Movie Desio i Molto Carate', '6 Otvorenih Novogodišnjih Događaja 2027 u Monzi i Brianzi', 'Detalji i cene', 'Rezerviši na WhatsApp'),
  bs: mkBrianza('Vikend Monza i Brianza', 'MONZA I BRIANZA · IZVAN ZTL ZONE · BESPLATAN PARKING SS36', 'Vikend i Nova godina u Monzi i Brianzi: Show Dinner 30 €', 'Petkom i subotom pjevana večera 30 € (1 boca vina na 5 gostiju), -15% na boce prije 23:30 i 6 otvorenih dočeka 2027.', 'Vikend ponuda: Noir Lissone, Movie Desio i Molto Carate', '6 Otvorenih Novogodišnjih Događaja 2027 u Monzi i Brianzi', 'Detalji i cijene', 'Rezerviši na WhatsApp'),
  mk: mkBrianza('Викенд Монца и Брианца', 'МОНЦА И БРИАНЦА · НАДВОР ОД ZTL · БЕСПЛАТЕН ПАРКИНГ SS36', 'Викенд и Нова година во Монца и Брианца: Show Dinner 30 €', 'Петок и сабота Show Dinner за 30 € (1 шише вино на 5 гости), -15% за шишиња пред 23:30 и 6 отворени новогодишни забави 2027.', 'Викенд понуди: Noir Lissone, Movie Desio и Molto Carate', '6 Отворени Новогодишни Настани 2027 во Монца и Брианца', 'Детали и цени', 'Резервирај на WhatsApp'),
};

export function getBrianzaWeekendCopy35(rawLocale: string): BrianzaWeekendCopy {
  const code = (getLocaleDef(rawLocale)?.code || 'en') as LocaleCode;
  return BRIANZA_COPY_35[code] || BRIANZA_COPY_35.en;
}
