// Orari dei Capodanni scritti a parole (non «20:30 – 05:00»): traduzione vera in 35 lingue.
// Il campo hours degli eventi resta in italiano in capodannoEvents.ts; qui ogni frase italiana diventa una chiave
// e la chiave diventa il testo nella lingua della pagina. Una frase italiana nuova senza chiave resta com'è
// (il test tests/capodannoHoursText35.test.ts la segnala).

type HoursKey =
  | 'tbc'
  | 'cityTba'
  | 'placesTba'
  | 'closedNye'
  | 'closedRange'
  | 'closedSpan'
  | 'soldOut'
  | 'notBookable'
  | 'lastNight'
  | 'permClosed'
  | 'noCruise'
  | 'malpaga'
  | 'winterService'
  | 'renovation';

// {r} = intervallo di date (es. 23/12 – 06/01), lasciato com'è.
// closedSpan = locale chiuso in quei giorni e quindi chiuso a Capodanno (es. BackDoor43), mai «Sold Out».
const T: Record<string, Record<HoursKey, string>> = {
  en: {
    tbc: 'NYE 2027 hours to be confirmed', cityTba: 'City programme to be announced', placesTba: 'Programme in each resort to be announced',
    closedNye: 'Closed on 31/12', closedRange: 'Closed {r} (Sold Out)', closedSpan: 'Closed {r}', soldOut: 'Sold Out',
    notBookable: 'Not bookable online', lastNight: 'Closed on 31/12',
    permClosed: 'Permanently closed', noCruise: 'No cruise on 31/12',
    malpaga: 'Malpaga: closed on 31/12 · Tolcinasco & Chignolo Po to be announced',
    winterService: 'Winter scheduled service · private cruises on request',
    renovation: 'Closed for renovation until May 2027',
  },
  es: {
    tbc: 'Horario de Nochevieja 2027 por confirmar', cityTba: 'Programa del Ayuntamiento por anunciar', placesTba: 'Programa de cada localidad por anunciar',
    closedNye: 'Cerrado el 31/12', closedRange: 'Cerrado {r} (Sold Out)', closedSpan: 'Cerrado {r}', soldOut: 'Agotado (Sold Out)',
    notBookable: 'No se puede reservar online', lastNight: 'Cerrado el 31/12',
    permClosed: 'Cerrado definitivamente', noCruise: 'Sin crucero el 31/12',
    malpaga: 'Malpaga: cerrado el 31/12 · Tolcinasco y Chignolo Po por anunciar',
    winterService: 'Servicio regular de invierno · cruceros privados bajo petición',
    renovation: 'Cerrado por reforma hasta mayo de 2027',
  },
  fr: {
    tbc: 'Horaires du Nouvel An 2027 à confirmer', cityTba: 'Programme de la mairie à annoncer', placesTba: 'Programme de chaque station à annoncer',
    closedNye: 'Fermé le 31/12', closedRange: 'Fermé du {r} (Sold Out)', closedSpan: 'Fermé du {r}', soldOut: 'Complet (Sold Out)',
    notBookable: 'Non réservable en ligne', lastNight: 'Fermé le 31/12',
    permClosed: 'Fermé définitivement', noCruise: 'Pas de croisière le 31/12',
    malpaga: 'Malpaga : fermé le 31/12 · Tolcinasco et Chignolo Po à annoncer',
    winterService: 'Service régulier d’hiver · croisières privées sur demande',
    renovation: 'Fermé pour travaux jusqu’en mai 2027',
  },
  de: {
    tbc: 'Silvester-Zeiten 2027 noch offen', cityTba: 'Programm der Stadt wird noch bekanntgegeben', placesTba: 'Programm der einzelnen Orte wird noch bekanntgegeben',
    closedNye: 'Am 31.12. geschlossen', closedRange: 'Geschlossen {r} (Sold Out)', closedSpan: 'Geschlossen {r}', soldOut: 'Ausverkauft (Sold Out)',
    notBookable: 'Online nicht buchbar', lastNight: 'Am 31.12. geschlossen',
    permClosed: 'Endgültig geschlossen', noCruise: 'Keine Kreuzfahrt am 31.12.',
    malpaga: 'Malpaga: am 31.12. geschlossen · Tolcinasco & Chignolo Po folgen',
    winterService: 'Linienverkehr im Winter · Privatfahrten auf Anfrage',
    renovation: 'Wegen Renovierung bis Mai 2027 geschlossen',
  },
  pt: {
    tbc: 'Horário do Réveillon 2027 a confirmar', cityTba: 'Programa da Câmara a anunciar', placesTba: 'Programa de cada localidade a anunciar',
    closedNye: 'Fechado a 31/12', closedRange: 'Fechado {r} (Sold Out)', closedSpan: 'Fechado {r}', soldOut: 'Esgotado (Sold Out)',
    notBookable: 'Não reservável online', lastNight: 'Fechado a 31/12',
    permClosed: 'Encerrado definitivamente', noCruise: 'Sem cruzeiro a 31/12',
    malpaga: 'Malpaga: fechado a 31/12 · Tolcinasco e Chignolo Po a anunciar',
    winterService: 'Serviço regular de inverno · cruzeiros privados sob consulta',
    renovation: 'Fechado para obras até maio de 2027',
  },
  nl: {
    tbc: 'Tijden oudejaarsavond 2027 nog te bevestigen', cityTba: 'Programma van de gemeente volgt nog', placesTba: 'Programma per plaats volgt nog',
    closedNye: 'Gesloten op 31/12', closedRange: 'Gesloten {r} (Sold Out)', closedSpan: 'Gesloten {r}', soldOut: 'Uitverkocht (Sold Out)',
    notBookable: 'Niet online te boeken', lastNight: 'Gesloten op 31/12',
    permClosed: 'Definitief gesloten', noCruise: 'Geen cruise op 31/12',
    malpaga: 'Malpaga: gesloten op 31/12 · Tolcinasco & Chignolo Po volgen nog',
    winterService: 'Winterdienstregeling · privécruises op aanvraag',
    renovation: 'Gesloten wegens verbouwing tot mei 2027',
  },
  ru: {
    tbc: 'Время новогодней ночи 2027 уточняется', cityTba: 'Программа мэрии будет объявлена', placesTba: 'Программа каждого курорта будет объявлена',
    closedNye: 'Закрыто 31/12', closedRange: 'Закрыто {r} (Sold Out)', closedSpan: 'Закрыто {r}', soldOut: 'Мест нет (Sold Out)',
    notBookable: 'Онлайн-бронирование недоступно', lastNight: 'Закрыто 31/12',
    permClosed: 'Закрыто навсегда', noCruise: 'Круиза 31/12 нет',
    malpaga: 'Malpaga: закрыто 31/12 · Tolcinasco и Chignolo Po будут объявлены',
    winterService: 'Зимнее регулярное сообщение · частные круизы по запросу',
    renovation: 'Закрыто на реставрацию до мая 2027',
  },
  tr: {
    tbc: '2027 yılbaşı saatleri henüz kesinleşmedi', cityTba: 'Belediye programı açıklanacak', placesTba: 'Her beldenin programı açıklanacak',
    closedNye: '31/12’de kapalı', closedRange: '{r} kapalı (Sold Out)', closedSpan: '{r} kapalı', soldOut: 'Tükendi (Sold Out)',
    notBookable: 'Online rezervasyon yok', lastNight: '31/12’de kapalı',
    permClosed: 'Kalıcı olarak kapandı', noCruise: '31/12’de tekne turu yok',
    malpaga: 'Malpaga: 31/12’de kapalı · Tolcinasco ve Chignolo Po açıklanacak',
    winterService: 'Kış dönemi tarifeli seferler · özel turlar talep üzerine',
    renovation: 'Mayıs 2027’ye kadar restorasyon için kapalı',
  },
  zh: {
    tbc: '2027跨年夜时间待定', cityTba: '市政府节目安排待公布', placesTba: '各地节目安排待公布',
    closedNye: '12月31日不营业', closedRange: '{r} 不营业（Sold Out）', closedSpan: '{r} 不营业', soldOut: '已售罄（Sold Out）',
    notBookable: '不可在线预订', lastNight: '12月31日不营业',
    permClosed: '已永久停业', noCruise: '12月31日无游船',
    malpaga: 'Malpaga：12月31日不营业 · Tolcinasco 与 Chignolo Po 待公布',
    winterService: '冬季定期航班 · 私人游船可按需预订',
    renovation: '翻修闭馆至2027年5月',
  },
  ar: {
    tbc: 'مواعيد ليلة رأس السنة 2027 قيد التأكيد', cityTba: 'برنامج البلدية سيُعلن لاحقًا', placesTba: 'برنامج كل منتجع سيُعلن لاحقًا',
    closedNye: 'مغلق في 31/12', closedRange: 'مغلق {r} (Sold Out)', closedSpan: 'مغلق {r}', soldOut: 'نفدت الأماكن (Sold Out)',
    notBookable: 'لا يمكن الحجز عبر الإنترنت', lastNight: 'مغلق في 31/12',
    permClosed: 'مغلق نهائيًا', noCruise: 'لا رحلة بحرية في 31/12',
    malpaga: 'Malpaga: مغلق في 31/12 · Tolcinasco وChignolo Po سيُعلن عنهما لاحقًا',
    winterService: 'خدمة منتظمة شتوية · رحلات خاصة عند الطلب',
    renovation: 'مغلق للترميم حتى مايو 2027',
  },
  bg: {
    tbc: 'Часовете за Нова година 2027 предстои да бъдат потвърдени', cityTba: 'Програмата на общината предстои', placesTba: 'Програмата на всяко място предстои',
    closedNye: 'Затворено на 31/12', closedRange: 'Затворено {r} (Sold Out)', closedSpan: 'Затворено {r}', soldOut: 'Изчерпано (Sold Out)',
    notBookable: 'Без онлайн резервация', lastNight: 'Затворено на 31/12',
    permClosed: 'Затворено окончателно', noCruise: 'Без круиз на 31/12',
    malpaga: 'Malpaga: затворено на 31/12 · Tolcinasco и Chignolo Po предстоят',
    winterService: 'Зимни редовни курсове · частни круизи по запитване',
    renovation: 'Затворено за ремонт до май 2027',
  },
  hr: {
    tbc: 'Radno vrijeme za Doček 2027. još se potvrđuje', cityTba: 'Program Grada bit će objavljen', placesTba: 'Program svakog mjesta bit će objavljen',
    closedNye: 'Zatvoreno 31. 12.', closedRange: 'Zatvoreno {r} (Sold Out)', closedSpan: 'Zatvoreno {r}', soldOut: 'Rasprodano (Sold Out)',
    notBookable: 'Nije moguće rezervirati online', lastNight: 'Zatvoreno 31. 12.',
    permClosed: 'Trajno zatvoreno', noCruise: 'Nema krstarenja 31. 12.',
    malpaga: 'Malpaga: zatvoreno 31. 12. · Tolcinasco i Chignolo Po bit će objavljeni',
    winterService: 'Zimske redovne linije · privatna krstarenja na upit',
    renovation: 'Zatvoreno zbog obnove do svibnja 2027.',
  },
  cs: {
    tbc: 'Časy silvestra 2027 se upřesní', cityTba: 'Program města bude oznámen', placesTba: 'Program jednotlivých míst bude oznámen',
    closedNye: 'Zavřeno 31. 12.', closedRange: 'Zavřeno {r} (Sold Out)', closedSpan: 'Zavřeno {r}', soldOut: 'Vyprodáno (Sold Out)',
    notBookable: 'Nelze rezervovat online', lastNight: 'Zavřeno 31. 12.',
    permClosed: 'Trvale uzavřeno', noCruise: 'Žádná plavba 31. 12.',
    malpaga: 'Malpaga: zavřeno 31. 12. · Tolcinasco a Chignolo Po budou oznámeny',
    winterService: 'Zimní pravidelná doprava · soukromé plavby na vyžádání',
    renovation: 'Zavřeno kvůli rekonstrukci do května 2027',
  },
  da: {
    tbc: 'Tider for nytårsaften 2027 er ikke bekræftet endnu', cityTba: 'Kommunens program offentliggøres senere', placesTba: 'Programmet for hvert sted offentliggøres senere',
    closedNye: 'Lukket 31/12', closedRange: 'Lukket {r} (Sold Out)', closedSpan: 'Lukket {r}', soldOut: 'Udsolgt (Sold Out)',
    notBookable: 'Kan ikke bookes online', lastNight: 'Lukket 31/12',
    permClosed: 'Lukket permanent', noCruise: 'Ingen sejltur 31/12',
    malpaga: 'Malpaga: lukket 31/12 · Tolcinasco og Chignolo Po følger',
    winterService: 'Vinterens rutefart · private sejlture på forespørgsel',
    renovation: 'Lukket for renovering indtil maj 2027',
  },
  et: {
    tbc: 'Aastavahetuse 2027 kellaajad on veel täpsustamisel', cityTba: 'Linna programm avaldatakse hiljem', placesTba: 'Iga kuurordi programm avaldatakse hiljem',
    closedNye: 'Suletud 31.12', closedRange: 'Suletud {r} (Sold Out)', closedSpan: 'Suletud {r}', soldOut: 'Välja müüdud (Sold Out)',
    notBookable: 'Veebis ei saa broneerida', lastNight: 'Suletud 31.12',
    permClosed: 'Jäädavalt suletud', noCruise: 'Kruiisi 31.12 ei toimu',
    malpaga: 'Malpaga: suletud 31.12 · Tolcinasco ja Chignolo Po teatatakse hiljem',
    winterService: 'Talvine liiniliiklus · erakruiisid päringu alusel',
    renovation: 'Renoveerimise tõttu suletud kuni maini 2027',
  },
  fi: {
    tbc: 'Uudenvuodenaaton 2027 ajat vahvistetaan myöhemmin', cityTba: 'Kaupungin ohjelma julkaistaan myöhemmin', placesTba: 'Kunkin kohteen ohjelma julkaistaan myöhemmin',
    closedNye: 'Suljettu 31.12.', closedRange: 'Suljettu {r} (Sold Out)', closedSpan: 'Suljettu {r}', soldOut: 'Loppuunmyyty (Sold Out)',
    notBookable: 'Ei varattavissa verkossa', lastNight: 'Suljettu 31.12.',
    permClosed: 'Suljettu pysyvästi', noCruise: 'Ei risteilyä 31.12.',
    malpaga: 'Malpaga: suljettu 31.12. · Tolcinasco ja Chignolo Po ilmoitetaan myöhemmin',
    winterService: 'Talven vuoroliikenne · yksityisristeilyt pyynnöstä',
    renovation: 'Suljettu remontin vuoksi toukokuuhun 2027 asti',
  },
  el: {
    tbc: 'Οι ώρες της Πρωτοχρονιάς 2027 θα επιβεβαιωθούν', cityTba: 'Το πρόγραμμα του Δήμου θα ανακοινωθεί', placesTba: 'Το πρόγραμμα κάθε θέρετρου θα ανακοινωθεί',
    closedNye: 'Κλειστό στις 31/12', closedRange: 'Κλειστό {r} (Sold Out)', closedSpan: 'Κλειστό {r}', soldOut: 'Εξαντλήθηκε (Sold Out)',
    notBookable: 'Δεν γίνεται κράτηση online', lastNight: 'Κλειστό στις 31/12',
    permClosed: 'Έκλεισε οριστικά', noCruise: 'Χωρίς κρουαζιέρα στις 31/12',
    malpaga: 'Malpaga: κλειστό στις 31/12 · Tolcinasco και Chignolo Po θα ανακοινωθούν',
    winterService: 'Χειμερινά τακτικά δρομολόγια · ιδιωτικές κρουαζιέρες κατόπιν αιτήματος',
    renovation: 'Κλειστό λόγω ανακαίνισης έως τον Μάιο 2027',
  },
  hu: {
    tbc: 'A 2027-es szilveszteri időpontok még nincsenek megerősítve', cityTba: 'A város programját később hirdetik ki', placesTba: 'Az egyes helyszínek programját később hirdetik ki',
    closedNye: 'Zárva 12. 31-én', closedRange: 'Zárva: {r} (Sold Out)', closedSpan: 'Zárva: {r}', soldOut: 'Elfogyott (Sold Out)',
    notBookable: 'Online nem foglalható', lastNight: 'Zárva 12. 31-én',
    permClosed: 'Véglegesen bezárt', noCruise: 'Nincs hajóút 12. 31-én',
    malpaga: 'Malpaga: zárva 12. 31-én · Tolcinasco és Chignolo Po később',
    winterService: 'Téli menetrend szerinti járatok · magánhajózás kérésre',
    renovation: 'Felújítás miatt zárva 2027 májusáig',
  },
  ga: {
    tbc: 'Amanna Oíche Chinn Bliana 2027 le deimhniú', cityTba: 'Clár na cathrach le fógairt', placesTba: 'Clár gach áite le fógairt',
    closedNye: 'Dúnta ar 31/12', closedRange: 'Dúnta {r} (Sold Out)', closedSpan: 'Dúnta {r}', soldOut: 'Díolta amach (Sold Out)',
    notBookable: 'Ní féidir áirithint ar líne', lastNight: 'Dúnta ar 31/12',
    permClosed: 'Dúnta go buan', noCruise: 'Gan turas báid ar 31/12',
    malpaga: 'Malpaga: dúnta ar 31/12 · Tolcinasco agus Chignolo Po le fógairt',
    winterService: 'Seirbhís rialta geimhridh · turais phríobháideacha ar iarratas',
    renovation: 'Dúnta le haghaidh athchóirithe go Bealtaine 2027',
  },
  lv: {
    tbc: 'Jaungada nakts 2027 laiki vēl tiek precizēti', cityTba: 'Pilsētas programma tiks paziņota', placesTba: 'Katras vietas programma tiks paziņota',
    closedNye: 'Slēgts 31.12.', closedRange: 'Slēgts {r} (Sold Out)', closedSpan: 'Slēgts {r}', soldOut: 'Izpārdots (Sold Out)',
    notBookable: 'Nav rezervējams tiešsaistē', lastNight: 'Slēgts 31.12.',
    permClosed: 'Slēgts pavisam', noCruise: '31.12. kruīza nav',
    malpaga: 'Malpaga: slēgts 31.12. · Tolcinasco un Chignolo Po tiks paziņoti',
    winterService: 'Ziemas regulārie reisi · privāti kruīzi pēc pieprasījuma',
    renovation: 'Slēgts renovācijas dēļ līdz 2027. gada maijam',
  },
  lt: {
    tbc: '2027 m. Naujųjų metų sutikimo laikas dar tikslinamas', cityTba: 'Miesto programa bus paskelbta', placesTba: 'Kiekvienos vietos programa bus paskelbta',
    closedNye: 'Uždaryta 12-31', closedRange: 'Uždaryta {r} (Sold Out)', closedSpan: 'Uždaryta {r}', soldOut: 'Išparduota (Sold Out)',
    notBookable: 'Rezervuoti internetu negalima', lastNight: 'Uždaryta 12-31',
    permClosed: 'Uždaryta visam laikui', noCruise: '12-31 kruizo nėra',
    malpaga: 'Malpaga: uždaryta 12-31 · Tolcinasco ir Chignolo Po bus paskelbti',
    winterService: 'Žiemos reguliarūs reisai · privatūs kruizai pagal užklausą',
    renovation: 'Uždaryta renovacijai iki 2027 m. gegužės',
  },
  mt: {
    tbc: 'Il-ħinijiet tal-Lejlet l-Ewwel tas-Sena 2027 għad iridu jiġu kkonfermati', cityTba: 'Il-programm tal-Kunsill għad irid jitħabbar', placesTba: 'Il-programm ta’ kull lokalità għad irid jitħabbar',
    closedNye: 'Magħluq fil-31/12', closedRange: 'Magħluq {r} (Sold Out)', closedSpan: 'Magħluq {r}', soldOut: 'Mibjugħ kollu (Sold Out)',
    notBookable: 'Ma jistax jiġi bbukkjat online', lastNight: 'Magħluq fil-31/12',
    permClosed: 'Magħluq għal kollox', noCruise: 'L-ebda kruċiera fil-31/12',
    malpaga: 'Malpaga: magħluq fil-31/12 · Tolcinasco u Chignolo Po għad iridu jitħabbru',
    winterService: 'Servizz regolari tax-xitwa · kruċieri privati fuq talba',
    renovation: 'Magħluq għar-restawr sa Mejju 2027',
  },
  pl: {
    tbc: 'Godziny sylwestra 2027 do potwierdzenia', cityTba: 'Program miasta zostanie ogłoszony', placesTba: 'Program poszczególnych miejscowości zostanie ogłoszony',
    closedNye: 'Zamknięte 31.12', closedRange: 'Zamknięte {r} (Sold Out)', closedSpan: 'Zamknięte {r}', soldOut: 'Wyprzedane (Sold Out)',
    notBookable: 'Brak rezerwacji online', lastNight: 'Zamknięte 31.12',
    permClosed: 'Zamknięte na stałe', noCruise: 'Brak rejsu 31.12',
    malpaga: 'Malpaga: zamknięte 31.12 · Tolcinasco i Chignolo Po wkrótce',
    winterService: 'Zimowe kursy regularne · rejsy prywatne na zapytanie',
    renovation: 'Zamknięte z powodu remontu do maja 2027',
  },
  ro: {
    tbc: 'Programul de Revelion 2027 urmează să fie confirmat', cityTba: 'Programul Primăriei va fi anunțat', placesTba: 'Programul fiecărei stațiuni va fi anunțat',
    closedNye: 'Închis pe 31/12', closedRange: 'Închis {r} (Sold Out)', closedSpan: 'Închis {r}', soldOut: 'Epuizat (Sold Out)',
    notBookable: 'Nu se poate rezerva online', lastNight: 'Închis pe 31/12',
    permClosed: 'Închis definitiv', noCruise: 'Fără croazieră pe 31/12',
    malpaga: 'Malpaga: închis pe 31/12 · Tolcinasco și Chignolo Po vor fi anunțate',
    winterService: 'Curse regulate de iarnă · croaziere private la cerere',
    renovation: 'Închis pentru renovare până în mai 2027',
  },
  sk: {
    tbc: 'Časy Silvestra 2027 sa ešte upresnia', cityTba: 'Program mesta bude oznámený', placesTba: 'Program jednotlivých miest bude oznámený',
    closedNye: 'Zatvorené 31. 12.', closedRange: 'Zatvorené {r} (Sold Out)', closedSpan: 'Zatvorené {r}', soldOut: 'Vypredané (Sold Out)',
    notBookable: 'Nedá sa rezervovať online', lastNight: 'Zatvorené 31. 12.',
    permClosed: 'Natrvalo zatvorené', noCruise: 'Žiadna plavba 31. 12.',
    malpaga: 'Malpaga: zatvorené 31. 12. · Tolcinasco a Chignolo Po budú oznámené',
    winterService: 'Zimná pravidelná doprava · súkromné plavby na vyžiadanie',
    renovation: 'Zatvorené pre rekonštrukciu do mája 2027',
  },
  sl: {
    tbc: 'Ure silvestrovanja 2027 še niso potrjene', cityTba: 'Program občine bo objavljen', placesTba: 'Program posameznih krajev bo objavljen',
    closedNye: 'Zaprto 31. 12.', closedRange: 'Zaprto {r} (Sold Out)', closedSpan: 'Zaprto {r}', soldOut: 'Razprodano (Sold Out)',
    notBookable: 'Spletna rezervacija ni mogoča', lastNight: 'Zaprto 31. 12.',
    permClosed: 'Trajno zaprto', noCruise: 'Brez križarjenja 31. 12.',
    malpaga: 'Malpaga: zaprto 31. 12. · Tolcinasco in Chignolo Po bosta objavljena',
    winterService: 'Zimske redne linije · zasebna križarjenja na povpraševanje',
    renovation: 'Zaprto zaradi prenove do maja 2027',
  },
  sv: {
    tbc: 'Tider för nyårsafton 2027 bekräftas senare', cityTba: 'Kommunens program meddelas senare', placesTba: 'Programmet för varje ort meddelas senare',
    closedNye: 'Stängt 31/12', closedRange: 'Stängt {r} (Sold Out)', closedSpan: 'Stängt {r}', soldOut: 'Slutsålt (Sold Out)',
    notBookable: 'Kan inte bokas online', lastNight: 'Stängt 31/12',
    permClosed: 'Permanent stängt', noCruise: 'Ingen kryssning 31/12',
    malpaga: 'Malpaga: stängt 31/12 · Tolcinasco och Chignolo Po meddelas senare',
    winterService: 'Vinterns reguljära turer · privata kryssningar på förfrågan',
    renovation: 'Stängt för renovering till maj 2027',
  },
  no: {
    tbc: 'Tidene for nyttårsaften 2027 er ikke bekreftet ennå', cityTba: 'Kommunens program kunngjøres senere', placesTba: 'Programmet for hvert sted kunngjøres senere',
    closedNye: 'Stengt 31/12', closedRange: 'Stengt {r} (Sold Out)', closedSpan: 'Stengt {r}', soldOut: 'Utsolgt (Sold Out)',
    notBookable: 'Kan ikke bestilles på nett', lastNight: 'Stengt 31/12',
    permClosed: 'Stengt for godt', noCruise: 'Ingen cruise 31/12',
    malpaga: 'Malpaga: stengt 31/12 · Tolcinasco og Chignolo Po kommer',
    winterService: 'Vinterens rutetrafikk · private cruise på forespørsel',
    renovation: 'Stengt for oppussing til mai 2027',
  },
  is: {
    tbc: 'Tímar á gamlárskvöld 2027 eru óstaðfestir', cityTba: 'Dagskrá borgarinnar verður kynnt síðar', placesTba: 'Dagskrá hvers staðar verður kynnt síðar',
    closedNye: 'Lokað 31.12.', closedRange: 'Lokað {r} (Sold Out)', closedSpan: 'Lokað {r}', soldOut: 'Uppselt (Sold Out)',
    notBookable: 'Ekki hægt að bóka á netinu', lastNight: 'Lokað 31.12.',
    permClosed: 'Lokað fyrir fullt og allt', noCruise: 'Engin sigling 31.12.',
    malpaga: 'Malpaga: lokað 31.12. · Tolcinasco og Chignolo Po kynnt síðar',
    winterService: 'Áætlunarferðir að vetri · einkasiglingar samkvæmt beiðni',
    renovation: 'Lokað vegna endurbóta fram í maí 2027',
  },
  uk: {
    tbc: 'Час новорічної ночі 2027 уточнюється', cityTba: 'Програму міста буде оголошено', placesTba: 'Програму кожного курорту буде оголошено',
    closedNye: 'Зачинено 31/12', closedRange: 'Зачинено {r} (Sold Out)', closedSpan: 'Зачинено {r}', soldOut: 'Розпродано (Sold Out)',
    notBookable: 'Онлайн-бронювання недоступне', lastNight: 'Зачинено 31/12',
    permClosed: 'Зачинено назавжди', noCruise: 'Круїзу 31/12 немає',
    malpaga: 'Malpaga: зачинено 31/12 · Tolcinasco і Chignolo Po буде оголошено',
    winterService: 'Зимове регулярне сполучення · приватні круїзи за запитом',
    renovation: 'Зачинено на реставрацію до травня 2027',
  },
  sq: {
    tbc: 'Oraret e Vitit të Ri 2027 do të konfirmohen', cityTba: 'Programi i Bashkisë do të njoftohet', placesTba: 'Programi i çdo vendi do të njoftohet',
    closedNye: 'Mbyllur më 31/12', closedRange: 'Mbyllur {r} (Sold Out)', closedSpan: 'Mbyllur {r}', soldOut: 'Shitur plotësisht (Sold Out)',
    notBookable: 'Nuk rezervohet online', lastNight: 'Mbyllur më 31/12',
    permClosed: 'Mbyllur përgjithmonë', noCruise: 'Pa lundrim më 31/12',
    malpaga: 'Malpaga: mbyllur më 31/12 · Tolcinasco dhe Chignolo Po do të njoftohen',
    winterService: 'Linja të rregullta dimërore · lundrime private me kërkesë',
    renovation: 'Mbyllur për restaurim deri në maj 2027',
  },
  sr: {
    tbc: 'Vreme dočeka 2027. još se potvrđuje', cityTba: 'Program Grada biće objavljen', placesTba: 'Program svakog mesta biće objavljen',
    closedNye: 'Zatvoreno 31. 12.', closedRange: 'Zatvoreno {r} (Sold Out)', closedSpan: 'Zatvoreno {r}', soldOut: 'Rasprodato (Sold Out)',
    notBookable: 'Nije moguće rezervisati onlajn', lastNight: 'Zatvoreno 31. 12.',
    permClosed: 'Trajno zatvoreno', noCruise: 'Nema krstarenja 31. 12.',
    malpaga: 'Malpaga: zatvoreno 31. 12. · Tolcinasco i Chignolo Po biće objavljeni',
    winterService: 'Zimske redovne linije · privatna krstarenja na upit',
    renovation: 'Zatvoreno zbog renoviranja do maja 2027.',
  },
  bs: {
    tbc: 'Vrijeme dočeka 2027. još se potvrđuje', cityTba: 'Program Grada bit će objavljen', placesTba: 'Program svakog mjesta bit će objavljen',
    closedNye: 'Zatvoreno 31. 12.', closedRange: 'Zatvoreno {r} (Sold Out)', closedSpan: 'Zatvoreno {r}', soldOut: 'Rasprodano (Sold Out)',
    notBookable: 'Nije moguće rezervisati online', lastNight: 'Zatvoreno 31. 12.',
    permClosed: 'Trajno zatvoreno', noCruise: 'Nema krstarenja 31. 12.',
    malpaga: 'Malpaga: zatvoreno 31. 12. · Tolcinasco i Chignolo Po bit će objavljeni',
    winterService: 'Zimske redovne linije · privatna krstarenja na upit',
    renovation: 'Zatvoreno zbog renoviranja do maja 2027.',
  },
  mk: {
    tbc: 'Времето за дочекот 2027 допрва ќе се потврди', cityTba: 'Програмата на Градот ќе биде објавена', placesTba: 'Програмата на секое место ќе биде објавена',
    closedNye: 'Затворено на 31/12', closedRange: 'Затворено {r} (Sold Out)', closedSpan: 'Затворено {r}', soldOut: 'Распродадено (Sold Out)',
    notBookable: 'Не може да се резервира онлајн', lastNight: 'Затворено на 31/12',
    permClosed: 'Трајно затворено', noCruise: 'Нема крстарење на 31/12',
    malpaga: 'Malpaga: затворено на 31/12 · Tolcinasco и Chignolo Po ќе бидат објавени',
    winterService: 'Зимски редовни линии · приватни крстарења на барање',
    renovation: 'Затворено поради реновирање до мај 2027',
  },
};

/** Intervalli di chiusura dei locali chiusi a Capodanno (BackDoor43 30/12 – 01/01): testo senza «Sold Out». */
const CLOSED_NYE_RANGES = new Set(['30/12 – 01/01']);

/** Frase italiana del campo hours → chiave e intervallo di date (per closedRange). */
function parseHoursIt(hours: string): { key: HoursKey; r?: string } | null {
  const h = hours.trim();
  if (/^Orari (NYE )?2027 in (definizione|aggiornamento)$/.test(h)) return { key: 'tbc' };
  if (h === 'Programma del Comune da annunciare') return { key: 'cityTba' };
  if (h === 'Programma delle località da annunciare') return { key: 'placesTba' };
  if (h === 'Non prenotabile online') return { key: 'notBookable' };
  if (h === 'Chiuso definitivamente') return { key: 'permClosed' };
  if (h.startsWith('Sold Out · ultima notte prima del restauro')) return { key: 'lastNight' };
  if (h.startsWith('Chiuso restauro fino a maggio 2027')) return { key: 'renovation' };
  if (h.startsWith('Nessuna crociera 31/12')) return { key: 'noCruise' };
  if (h.startsWith('Malpaga Sold Out') || h.startsWith('Malpaga chiuso')) return { key: 'malpaga' };
  if (h.startsWith('Servizio di linea invernale')) return { key: 'winterService' };
  if (/^(Chiuso 31\/12|Chiuso a Capodanno( 2027)?|Nessun evento 31\/12)( \(Sold Out\))?$/.test(h)) return { key: 'closedNye' };
  // Molto Club e Castello di Malpaga: chiusi il 31/12, non esauriti.
  if (/^Esaurito \/ (Non disponibile|Chiuso) 31\/12( \(Sold Out\))?$/.test(h)) return { key: 'closedNye' };
  const range = h.match(/^Chiuso (\d{2}\/\d{2} [–-] \d{2}\/\d{2})( \(Sold Out\))?$/);
  if (range) return { key: CLOSED_NYE_RANGES.has(range[1].replace('-', '–')) ? 'closedSpan' : 'closedRange', r: range[1] };
  if (/^Esaurito( \/ (Non disponibile|Chiuso) 31\/12)?( \(Sold Out\))?$/.test(h)) return { key: 'soldOut' };
  return null;
}

/** Testo dell'orario nella lingua della pagina; null se la frase non è nel dizionario. */
export function translateCapodannoHoursText35(hours: string, locale: string): string | null {
  const parsed = parseHoursIt(hours);
  if (!parsed) return null;
  const pack = T[locale] || T.en;
  return pack[parsed.key].replace('{r}', parsed.r || '');
}

export const CAPODANNO_HOURS_TEXT_LOCALES = Object.keys(T);
