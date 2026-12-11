import type { LocaleCode } from '@/lib/i18n/locales';
import { getLocalizedEventSlug35 } from '@/lib/i18n/localizedSlugs35';
import { getIntlLocale, formatEventGenre } from '@/lib/eventPageLocale';
import { getMonthEventLocalePack } from '@/lib/month-events/locales';
import { getEventLocaleLabels } from '@/lib/eventLocaleLabels';
import { getEventCalendarCopy } from '@/lib/eventCalendarCopy';
import { getEventVenueCopy } from '@/lib/i18n/eventVenueCopy';
import { withWhatsApp } from '@/lib/seoMetadata';
import type { OctoberEventRecord, OctoberEventCopy, OctoberHubCopy } from './types';
import { getOctoberTimeLabels } from './timeLabels';
import { octoberDressCode, octoberGroupCondition, octoberSourceConflict } from './conditions';
import { octoberMembership } from './membership';
import { octoberArtistPhotoLabel } from './mediaLabels';
import { currentOfferReadbackCopy } from '@/lib/currentOfferReadbackCopy';
import { octoberAddressConflict } from './addressStatus';
import { getRaConditionTexts } from './raConditionsAdapter';
import { renderOctoberProgrammeNote } from './programmeNotes';
import { octoberProgrammeArtworkLabel } from './programmeLabel';
import { formatOctoberProgrammeDateRange } from './festivalPeriod';
import { applyJustmePage } from './justmeContract';

type NativeCopy = { title:string; intro:string; notice:string; unknown:string; date:string; time:string; source:string; filters:string; venues:string; dates:string; poster:string; lineup:string; inquiry:string };
type NativeRow = readonly [string,string,string,string,string,string,string,string,string,string,string,string,string];
const ROWS: Record<LocaleCode, NativeRow> = {
  en: ['Milan nightlife events · October 2026','Choose your October night by date and venue. Open an event for its programme, announced offers and directions.','The programme reflects published announcements. Prices and availability can change; check the selected offer before paying.','Not stated in the source','Date','Time','Official announcement','Filter events','All venues','All dates','Event artwork','Announced artists','For admission and table enquiries, contact the concierge on WhatsApp at +39 351 912 7047. Availability and conditions require confirmation.'],
  it: ['Eventi e serate a Milano · ottobre 2026','Scegli la serata di ottobre per data e locale. Apri un evento per consultarne programma, offerte annunciate e indicazioni.','Il calendario raccoglie gli annunci pubblicati. Prezzi e disponibilità possono cambiare: controlla la formula scelta prima di pagare.','Non indicato nella fonte','Data','Orario','Annuncio ufficiale','Filtra gli eventi','Tutti i locali','Tutte le date','Locandina dell’evento','Artisti annunciati','Per informazioni su ingressi e tavoli, contatta il concierge su WhatsApp al +39 351 912 7047. Disponibilità e condizioni richiedono conferma.'],
  es: ['Eventos y fiestas en Milán · octubre de 2026','Elige tu noche de octubre por fecha y local. Abre un evento para consultar el programa, las ofertas anunciadas y cómo llegar.','El calendario recoge anuncios publicados. Los precios y la disponibilidad pueden cambiar: revisa la opción elegida antes de pagar.','No consta en la fuente','Fecha','Horario','Anuncio oficial','Filtrar eventos','Todos los locales','Todas las fechas','Cartel del evento','Artistas anunciados','Para información sobre entradas y mesas, contacta con el concierge por WhatsApp en el +39 351 912 7047. La disponibilidad y las condiciones requieren confirmación.'],
  fr: ['Soirées à Milan · octobre 2026','Choisissez votre soirée d’octobre par date et par lieu. Ouvrez un événement pour consulter le programme, les offres annoncées et l’itinéraire.','Le calendrier reprend les annonces publiées. Les prix et les disponibilités peuvent évoluer : vérifiez l’offre choisie avant de payer.','Non précisé dans la source','Date','Horaires','Annonce officielle','Filtrer les événements','Tous les lieux','Toutes les dates','Affiche de l’événement','Artistes annoncés','Pour les entrées et les tables, contactez le concierge sur WhatsApp au +39 351 912 7047. Disponibilités et conditions restent à confirmer.'],
  de: ['Mailand: Partys und Events im Oktober 2026','Wähle deine Oktobernacht nach Datum und Location. Auf der Eventseite findest du Programm, veröffentlichte Angebote und die Anfahrt.','Der Kalender enthält veröffentlichte Ankündigungen. Preise und Verfügbarkeit können sich ändern. Prüfe das gewählte Angebot vor der Zahlung.','In der Quelle nicht angegeben','Datum','Uhrzeit','Offizielle Ankündigung','Events filtern','Alle Locations','Alle Termine','Eventplakat','Angekündigte Künstler','Fragen zu Eintritt und Tischen beantwortet der Concierge über WhatsApp unter +39 351 912 7047. Verfügbarkeit und Bedingungen müssen bestätigt werden.'],
  pt: ['Eventos e festas em Milão · outubro de 2026','Escolha a noite de outubro por data e local. Abra um evento para consultar o programa, as ofertas anunciadas e o percurso.','O calendário reúne anúncios publicados. Os preços e a disponibilidade podem mudar: confirme a opção escolhida antes de pagar.','Não indicado na fonte','Data','Horário','Anúncio oficial','Filtrar eventos','Todos os locais','Todas as datas','Cartaz do evento','Artistas anunciados','Para informações sobre entradas e mesas, contacte o concierge pelo WhatsApp +39 351 912 7047. A disponibilidade e as condições precisam de confirmação.'],
  nl: ['Uitgaan in Milaan · oktober 2026','Kies je avond in oktober op datum en locatie. Open een evenement voor het programma, de aangekondigde aanbiedingen en de route.','De kalender bevat gepubliceerde aankondigingen. Prijzen en beschikbaarheid kunnen wijzigen; controleer je keuze voordat je betaalt.','Niet vermeld in de bron','Datum','Tijd','Officiële aankondiging','Evenementen filteren','Alle locaties','Alle datums','Evenementposter','Aangekondigde artiesten','Neem voor vragen over toegang en tafels contact op met de concierge via WhatsApp: +39 351 912 7047. Beschikbaarheid en voorwaarden moeten worden bevestigd.'],
  ru: ['Ночная жизнь Милана · октябрь 2026','Выберите вечер в октябре по дате и площадке. Откройте событие, чтобы узнать программу, опубликованные предложения и маршрут.','Календарь составлен по опубликованным анонсам. Цены и наличие мест могут измениться: проверьте выбранное предложение перед оплатой.','В источнике не указано','Дата','Время','Официальный анонс','Фильтр событий','Все площадки','Все даты','Афиша события','Заявленные артисты','По вопросам входа и столов обращайтесь к консьержу в WhatsApp: +39 351 912 7047. Наличие мест и условия требуют подтверждения.'],
  tr: ['Milano gece hayatı · Ekim 2026','Ekim gecenizi tarih ve mekâna göre seçin. Programı, duyurulan seçenekleri ve yol tarifini görmek için etkinliği açın.','Takvim yayımlanmış duyurulara dayanır. Fiyatlar ve müsaitlik değişebilir; ödeme öncesinde seçtiğiniz teklifi kontrol edin.','Kaynakta belirtilmemiş','Tarih','Saat','Resmî duyuru','Etkinlikleri filtrele','Tüm mekânlar','Tüm tarihler','Etkinlik afişi','Duyurulan sanatçılar','Giriş ve masa bilgileri için concierge ile WhatsApp üzerinden iletişime geçin: +39 351 912 7047. Müsaitlik ve koşulların onaylanması gerekir.'],
  zh: ['米兰夜生活活动 · 2026年10月','按日期和场地选择十月的夜间活动。打开活动页面，查看日程、已公布的票务选项和路线。','本日历依据已发布的活动公告整理。价格和余票情况可能变化，请在付款前核对所选票种的条件。','来源未注明','日期','时间','官方公告','筛选活动','所有场地','所有日期','活动海报','已公布的艺人','如需咨询入场和桌位，请通过 WhatsApp 联系礼宾服务：+39 351 912 7047。供应情况和具体条件须另行确认。'],
  ar: ['فعاليات الحياة الليلية في ميلانو · أكتوبر 2026','اختر سهرتك في أكتوبر حسب التاريخ والمكان. افتح صفحة الفعالية للاطلاع على البرنامج والعروض المعلنة والاتجاهات.','يعتمد التقويم على الإعلانات المنشورة. قد تتغير الأسعار والأماكن المتاحة؛ تحقق من العرض المختار قبل الدفع.','غير مذكور في المصدر','التاريخ','الوقت','الإعلان الرسمي','تصفية الفعاليات','كل الأماكن','كل التواريخ','ملصق الفعالية','الفنانون المعلنون','للاستفسار عن الدخول والطاولات، تواصل مع خدمة الكونسيرج عبر واتساب على +39 351 912 7047. التوفر والشروط يحتاجان إلى تأكيد.'],
  bg: ['Нощни събития в Милано · октомври 2026','Изберете вечерта си през октомври по дата и място. Отворете събитие за програмата, обявените оферти и упътванията.','Календарът включва публикувани обяви. Цените и наличността може да се променят; проверете избраната оферта преди плащане.','Не е посочено в източника','Дата','Час','Официална обява','Филтриране на събития','Всички места','Всички дати','Плакат на събитието','Обявени артисти','За информация за вход и маси се свържете с консиержа по WhatsApp на +39 351 912 7047. Наличността и условията изискват потвърждение.'],
  hr: ['Noćni događaji u Milanu · listopad 2026.','Odaberite listopadsku večer prema datumu i lokaciji. Otvorite događaj za program, objavljene ponude i upute za dolazak.','Kalendar donosi objavljene najave. Cijene i dostupnost mogu se promijeniti; provjerite odabranu ponudu prije plaćanja.','Nije navedeno u izvoru','Datum','Vrijeme','Službena najava','Filtriraj događaje','Sve lokacije','Svi datumi','Plakat događaja','Najavljeni izvođači','Za informacije o ulazu i stolovima obratite se conciergeu putem WhatsAppa na +39 351 912 7047. Dostupnost i uvjeti trebaju potvrdu.'],
  cs: ['Noční akce v Miláně · říjen 2026','Vyberte si říjnový večer podle data a místa. Otevřete akci a podívejte se na program, zveřejněné nabídky a cestu.','Kalendář vychází ze zveřejněných oznámení. Ceny a dostupnost se mohou změnit; před platbou zkontrolujte vybranou nabídku.','Zdroj neuvádí','Datum','Čas','Oficiální oznámení','Filtrovat akce','Všechna místa','Všechna data','Plakát akce','Ohlášení účinkující','Informace o vstupu a stolech vám poskytne concierge na WhatsAppu +39 351 912 7047. Dostupnost a podmínky je nutné potvrdit.'],
  da: ['Natteliv i Milano · oktober 2026','Vælg din oktoberaften efter dato og sted. Åbn et arrangement for at se program, offentliggjorte tilbud og rute.','Kalenderen bygger på offentliggjorte annonceringer. Priser og tilgængelighed kan ændre sig; kontrollér dit valg før betaling.','Ikke oplyst i kilden','Dato','Tid','Officiel annoncering','Filtrér arrangementer','Alle steder','Alle datoer','Arrangementets plakat','Annoncerede kunstnere','Kontakt conciergen på WhatsApp +39 351 912 7047 for oplysninger om adgang og borde. Tilgængelighed og vilkår skal bekræftes.'],
  et: ['Milano ööelu sündmused · oktoober 2026','Vali oktoobriõhtu kuupäeva ja toimumiskoha järgi. Ava sündmus, et vaadata programmi, avaldatud pakkumisi ja teejuhiseid.','Kalender põhineb avaldatud teadetel. Hinnad ja saadavus võivad muutuda; kontrolli valitud pakkumist enne maksmist.','Allikas ei ole märgitud','Kuupäev','Kellaaeg','Ametlik teadaanne','Filtreeri sündmusi','Kõik kohad','Kõik kuupäevad','Sündmuse plakat','Väljakuulutatud esinejad','Sissepääsu ja laudade kohta küsi concierge’ilt WhatsAppis numbril +39 351 912 7047. Saadavus ja tingimused vajavad kinnitamist.'],
  fi: ['Milanon yöelämä · lokakuu 2026','Valitse lokakuun ilta päivämäärän ja paikan mukaan. Avaa tapahtuma ja tutustu ohjelmaan, julkaistuihin tarjouksiin ja reittiin.','Kalenteri perustuu julkaistuihin ilmoituksiin. Hinnat ja saatavuus voivat muuttua; tarkista valitsemasi vaihtoehto ennen maksamista.','Lähteessä ei ilmoitettu','Päivämäärä','Aika','Virallinen ilmoitus','Suodata tapahtumia','Kaikki paikat','Kaikki päivämäärät','Tapahtumajuliste','Ilmoitetut esiintyjät','Kysy sisäänpääsystä ja pöydistä conciergelta WhatsAppissa numerosta +39 351 912 7047. Saatavuus ja ehdot on vahvistettava erikseen.'],
  el: ['Νυχτερινές εκδηλώσεις στο Μιλάνο · Οκτώβριος 2026','Επιλέξτε τη βραδιά του Οκτωβρίου ανά ημερομηνία και χώρο. Ανοίξτε μια εκδήλωση για το πρόγραμμα, τις ανακοινωμένες προσφορές και τη διαδρομή.','Το ημερολόγιο βασίζεται σε δημοσιευμένες ανακοινώσεις. Οι τιμές και η διαθεσιμότητα μπορεί να αλλάξουν· ελέγξτε την επιλογή σας πριν πληρώσετε.','Δεν αναφέρεται στην πηγή','Ημερομηνία','Ώρα','Επίσημη ανακοίνωση','Φιλτράρισμα εκδηλώσεων','Όλοι οι χώροι','Όλες οι ημερομηνίες','Αφίσα εκδήλωσης','Ανακοινωμένοι καλλιτέχνες','Για πληροφορίες εισόδου και τραπεζιών, επικοινωνήστε με τον concierge στο WhatsApp +39 351 912 7047. Η διαθεσιμότητα και οι όροι χρειάζονται επιβεβαίωση.'],
  hu: ['Milánói éjszakai programok · 2026. október','Válassz októberi estét dátum és helyszín szerint. Nyisd meg az eseményt a programért, a közzétett ajánlatokért és az útvonalért.','A naptár közzétett bejelentéseken alapul. Az árak és a szabad helyek változhatnak; fizetés előtt ellenőrizd a választott ajánlatot.','A forrás nem közli','Dátum','Időpont','Hivatalos bejelentés','Események szűrése','Minden helyszín','Minden dátum','Az esemény plakátja','Bejelentett fellépők','Belépéssel és asztalokkal kapcsolatban keresd a concierge-t WhatsAppon: +39 351 912 7047. A szabad helyeket és a feltételeket külön meg kell erősíteni.'],
  ga: ['Imeachtaí oíche i Milano · Deireadh Fómhair 2026','Roghnaigh d’oíche i mí Dheireadh Fómhair de réir dáta agus ionaid. Oscail imeacht chun an clár, na tairiscintí fógartha agus an bealach a fheiceáil.','Tá an féilire bunaithe ar fhógraí foilsithe. Féadfaidh praghsanna agus infhaighteacht athrú; seiceáil an tairiscint roghnaithe sula n-íocann tú.','Ní luaitear sa bhfoinse é','Dáta','Am','Fógra oifigiúil','Scag imeachtaí','Gach ionad','Gach dáta','Póstaer an imeachta','Ealaíontóirí fógartha','Le haghaidh eolais faoi chead isteach agus boird, déan teagmháil leis an concierge ar WhatsApp ag +39 351 912 7047. Ní mór infhaighteacht agus coinníollacha a dheimhniú.'],
  lv: ['Milānas nakts pasākumi · 2026. gada oktobris','Izvēlieties oktobra vakaru pēc datuma un vietas. Atveriet pasākumu, lai apskatītu programmu, publicētos piedāvājumus un maršrutu.','Kalendārs balstīts uz publicētiem paziņojumiem. Cenas un pieejamība var mainīties; pirms maksāšanas pārbaudiet izvēlēto piedāvājumu.','Avotā nav norādīts','Datums','Laiks','Oficiālais paziņojums','Filtrēt pasākumus','Visas vietas','Visi datumi','Pasākuma plakāts','Izziņotie mākslinieki','Par ieeju un galdiņiem sazinieties ar concierge pakalpojumu WhatsApp: +39 351 912 7047. Pieejamība un nosacījumi jāapstiprina.'],
  lt: ['Milano naktiniai renginiai · 2026 m. spalis','Rinkitės spalio vakarą pagal datą ir vietą. Atverkite renginį ir peržiūrėkite programą, paskelbtus pasiūlymus bei maršrutą.','Kalendorius sudarytas pagal paskelbtus pranešimus. Kainos ir pasiūla gali keistis; prieš mokėdami patikrinkite pasirinktą pasiūlymą.','Šaltinyje nenurodyta','Data','Laikas','Oficialus pranešimas','Filtruoti renginius','Visos vietos','Visos datos','Renginio plakatas','Paskelbti atlikėjai','Dėl įėjimo ir staliukų kreipkitės į concierge per WhatsApp: +39 351 912 7047. Prieinamumą ir sąlygas reikia patvirtinti.'],
  mt: ['Avvenimenti billejl f’Milan · Ottubru 2026','Agħżel il-lejla tiegħek f’Ottubru skont id-data u l-post. Iftaħ avveniment biex tara l-programm, l-offerti mħabbra u d-direzzjonijiet.','Il-kalendarju jiġbor avviżi ppubblikati. Il-prezzijiet u d-disponibbiltà jistgħu jinbidlu; iċċekkja l-offerta magħżula qabel tħallas.','Mhux indikat fis-sors','Data','Ħin','Avviż uffiċjali','Iffiltra l-avvenimenti','Il-postijiet kollha','Id-dati kollha','Poster tal-avveniment','Artisti mħabbra','Għal informazzjoni dwar id-dħul u l-imwejjed, ikkuntattja lill-concierge fuq WhatsApp +39 351 912 7047. Id-disponibbiltà u l-kundizzjonijiet jeħtieġu konferma.'],
  pl: ['Nocne wydarzenia w Mediolanie · październik 2026','Wybierz październikowy wieczór według daty i miejsca. Otwórz wydarzenie, aby sprawdzić program, opublikowane oferty i dojazd.','Kalendarz opiera się na opublikowanych zapowiedziach. Ceny i dostępność mogą się zmienić; przed zapłatą sprawdź wybraną ofertę.','Nie podano w źródle','Data','Godzina','Oficjalna zapowiedź','Filtruj wydarzenia','Wszystkie miejsca','Wszystkie daty','Plakat wydarzenia','Zapowiedziani artyści','W sprawie wejścia i stolików skontaktuj się z concierge przez WhatsApp: +39 351 912 7047. Dostępność i warunki wymagają potwierdzenia.'],
  ro: ['Evenimente de noapte în Milano · octombrie 2026','Alege seara din octombrie după dată și locație. Deschide un eveniment pentru program, ofertele anunțate și traseu.','Calendarul include anunțuri publicate. Prețurile și disponibilitatea se pot schimba; verifică oferta aleasă înainte de plată.','Nespecificat în sursă','Data','Ora','Anunț oficial','Filtrează evenimentele','Toate locațiile','Toate datele','Afișul evenimentului','Artiști anunțați','Pentru informații despre acces și mese, contactează concierge-ul pe WhatsApp la +39 351 912 7047. Disponibilitatea și condițiile necesită confirmare.'],
  sk: ['Nočné podujatia v Miláne · október 2026','Vyberte si októbrový večer podľa dátumu a miesta. Otvorte podujatie a pozrite si program, zverejnené ponuky a trasu.','Kalendár vychádza zo zverejnených oznámení. Ceny a dostupnosť sa môžu meniť; pred platbou skontrolujte vybranú ponuku.','V zdroji sa neuvádza','Dátum','Čas','Oficiálne oznámenie','Filtrovať podujatia','Všetky miesta','Všetky dátumy','Plagát podujatia','Ohlásení účinkujúci','Informácie o vstupe a stoloch vám poskytne concierge cez WhatsApp na +39 351 912 7047. Dostupnosť a podmienky treba potvrdiť.'],
  sl: ['Nočni dogodki v Milanu · oktober 2026','Izberite oktobrski večer po datumu in prizorišču. Odprite dogodek za program, objavljene ponudbe in pot.','Koledar temelji na objavljenih napovedih. Cene in razpoložljivost se lahko spremenijo; pred plačilom preverite izbrano ponudbo.','V viru ni navedeno','Datum','Ura','Uradna napoved','Filtriraj dogodke','Vsa prizorišča','Vsi datumi','Plakat dogodka','Napovedani nastopajoči','Za informacije o vstopu in mizah se obrnite na concierge prek WhatsAppa na +39 351 912 7047. Razpoložljivost in pogoje je treba potrditi.'],
  sv: ['Nattliv i Milano · oktober 2026','Välj din oktoberkväll efter datum och plats. Öppna ett evenemang för program, publicerade erbjudanden och vägbeskrivning.','Kalendern bygger på publicerade annonseringar. Priser och tillgänglighet kan ändras; kontrollera ditt val före betalning.','Inte angivet i källan','Datum','Tid','Officiellt meddelande','Filtrera evenemang','Alla platser','Alla datum','Evenemangets affisch','Annonserade artister','Kontakta conciergen på WhatsApp +39 351 912 7047 för frågor om inträde och bord. Tillgänglighet och villkor behöver bekräftas.'],
  no: ['Uteliv i Milano · oktober 2026','Velg oktoberkvelden etter dato og sted. Åpne et arrangement for program, publiserte tilbud og veibeskrivelse.','Kalenderen bygger på publiserte kunngjøringer. Priser og tilgjengelighet kan endres; kontroller valget før betaling.','Ikke oppgitt i kilden','Dato','Tid','Offisiell kunngjøring','Filtrer arrangementer','Alle steder','Alle datoer','Arrangementets plakat','Annonserte artister','Kontakt conciergen på WhatsApp +39 351 912 7047 for spørsmål om inngang og bord. Tilgjengelighet og vilkår må bekreftes.'],
  is: ['Næturlíf í Mílanó · október 2026','Veldu kvöldið í október eftir dagsetningu og stað. Opnaðu viðburð til að skoða dagskrá, auglýst tilboð og leiðina.','Dagatalið byggist á birtum tilkynningum. Verð og framboð geta breyst; athugaðu valið tilboð áður en þú greiðir.','Ekki tilgreint í heimild','Dagsetning','Tími','Opinber tilkynning','Sía viðburði','Allir staðir','Allar dagsetningar','Veggspjald viðburðar','Auglýstir listamenn','Hafðu samband við concierge á WhatsApp í +39 351 912 7047 vegna aðgangs og borða. Staðfesta þarf framboð og skilmála.'],
  uk: ['Нічні події в Мілані · жовтень 2026','Оберіть жовтневий вечір за датою та майданчиком. Відкрийте подію, щоб переглянути програму, опубліковані пропозиції та маршрут.','Календар укладено за опублікованими анонсами. Ціни й наявність місць можуть змінитися: перевірте обрану пропозицію перед оплатою.','У джерелі не вказано','Дата','Час','Офіційний анонс','Фільтрувати події','Усі майданчики','Усі дати','Афіша події','Заявлені артисти','З питань входу та столиків звертайтеся до консьєржа у WhatsApp: +39 351 912 7047. Наявність місць та умови потребують підтвердження.'],
  sq: ['Evente nate në Milano · tetor 2026','Zgjidhni mbrëmjen e tetorit sipas datës dhe vendit. Hapni një event për programin, ofertat e publikuara dhe rrugën.','Kalendari bazohet në njoftimet e publikuara. Çmimet dhe disponueshmëria mund të ndryshojnë; kontrolloni ofertën e zgjedhur para pagesës.','Nuk është shënuar në burim','Data','Ora','Njoftimi zyrtar','Filtro eventet','Të gjitha vendet','Të gjitha datat','Posteri i eventit','Artistët e njoftuar','Për informacion mbi hyrjet dhe tavolinat, kontaktoni concierge në WhatsApp +39 351 912 7047. Disponueshmëria dhe kushtet duhen konfirmuar.'],
  sr: ['Noćni događaji u Milanu · oktobar 2026.','Izaberite oktobarsko veče prema datumu i lokaciji. Otvorite događaj za program, objavljene ponude i uputstva za dolazak.','Kalendar sadrži objavljene najave. Cene i dostupnost mogu da se promene; proverite izabranu ponudu pre plaćanja.','Nije navedeno u izvoru','Datum','Vreme','Zvanična najava','Filtriraj događaje','Sve lokacije','Svi datumi','Plakat događaja','Najavljeni izvođači','Za informacije o ulazu i stolovima obratite se concierge-u putem WhatsApp-a na +39 351 912 7047. Dostupnost i uslovi zahtevaju potvrdu.'],
  bs: ['Noćni događaji u Milanu · oktobar 2026.','Odaberite oktobarsku večer prema datumu i lokaciji. Otvorite događaj za program, objavljene ponude i upute za dolazak.','Kalendar sadrži objavljene najave. Cijene i dostupnost mogu se promijeniti; provjerite odabranu ponudu prije plaćanja.','Nije navedeno u izvoru','Datum','Vrijeme','Službena najava','Filtriraj događaje','Sve lokacije','Svi datumi','Plakat događaja','Najavljeni izvođači','Za informacije o ulazu i stolovima obratite se conciergeu putem WhatsAppa na +39 351 912 7047. Dostupnost i uslovi zahtijevaju potvrdu.'],
  mk: ['Ноќни настани во Милано · октомври 2026','Изберете октомвриска вечер според датумот и местото. Отворете настан за програмата, објавените понуди и насоките.','Календарот се заснова на објавени најави. Цените и достапноста може да се променат; проверете ја избраната понуда пред плаќање.','Не е наведено во изворот','Датум','Време','Официјална најава','Филтрирај настани','Сите места','Сите датуми','Постер на настанот','Најавени изведувачи','За информации за влез и маси, контактирајте го консиержот преку WhatsApp на +39 351 912 7047. Достапноста и условите бараат потврда.'],
};

function native(locale: LocaleCode): NativeCopy {
  const r = ROWS[locale];
  if (!r) throw new Error(`Missing October locale: ${locale}`);
  const [title,intro,notice,unknown,date,time,source,filters,venues,dates,poster,lineup,inquiry] = r;
  return {title,intro,notice,unknown,date,time,source,filters,venues,dates,poster,lineup,inquiry};
}
const genericName = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday) Night$/u;
const conciseNames: Record<string,string> = {'250230':'MC PAO Showcase','251019':'Cappuccetto Rosso','249217':'CSP Partenopea','236320':'RAW: ANNĒ & ELLI ACULA','245082':'Fashion & Design Welcome Week','242373':'Matricole San Raffaele','239850':'Macello — Pensieri Cattivi','240627':'Macello — Pensieri Cattivi','alcatraz-europe-the-final-countdown-40th-anniversary-tour':'Europe — The Final Countdown','fabrique-jay-park-ft-lngshot-serenades-and-body-rolls-tour':'Jay Park ft. LNGSHOT'};
function date(value:string, locale:LocaleCode, short=false) { return new Intl.DateTimeFormat(getIntlLocale(locale), {timeZone:'Europe/Rome',day:'numeric',month:short?'short':'long',year:'numeric',...(short?{}:{weekday:'long' as const})}).format(new Date(value)); }
function time(value:string) { return new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Rome',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(value)); }
export function getOctoberEventSlug(event:OctoberEventRecord) {
  const title=(event.shortName||event.officialName).normalize('NFKD').replace(/[\u0300-\u036f]/gu,'').toLowerCase().replace(/[^a-z0-9]+/gu,'-').replace(/^-|-$/gu,'');
  const venue=event.venue.name.toLowerCase().replace(/[^a-z0-9]+/gu,'-');
  // The exact source URL and ID remain in the record; readable paths need not repeat the source slug.
  return `${title}-${venue}-${event.startISO.slice(0,10)}`;
}
const COPY_CACHE = new WeakMap<OctoberEventRecord, Map<LocaleCode, OctoberEventCopy>>();

export function getOctoberEventCopy(event:OctoberEventRecord, locale:LocaleCode):OctoberEventCopy {
  const cached = COPY_CACHE.get(event)?.get(locale);
  if(cached) return cached;
  const u=native(locale), p=getMonthEventLocalePack(locale), l=getEventLocaleLabels(locale), v=getEventVenueCopy(locale), times=getOctoberTimeLabels(locale);
  const official=event.officialName;
  const longDate=date(event.startISO,locale), shortDate=date(event.startISO,locale,true);
  const interval=event.startTimeKnown===false?u.unknown:event.endISO?`${time(event.startISO)}–${time(event.endISO)}`:time(event.startISO);
  const minimum=event.offers.filter(o=>o.category==='ticket' && o.availability==='available' && o.price!==null).map(o=>o.price as number);
  const price=minimum.length?new Intl.NumberFormat(getIntlLocale(locale),{style:'currency',currency:'EUR',maximumFractionDigits:2}).format(Math.min(...minimum)):u.unknown;
  const values:Record<string,string>={event:official,venue:event.venue.name,city:p.city,date:longDate,shortDate,endDate:event.endISO?date(event.endISO,locale):u.unknown,startTime:time(event.startISO),time:interval,address:event.venue.address||u.unknown,age:event.age||u.unknown,dressCode:octoberDressCode(event,locale,u.unknown),music:event.genres.length?event.genres.map(g=>formatEventGenre(locale,g.toLowerCase()==='hits'?'commercial':g.replace(/[\s-]+/g,'_'))).join(', '):u.unknown,price,admissionSummary:u.inquiry,tableSummary:u.inquiry,aperitifSummary:u.unknown};
  const locality=event.venue.structuredAddress?.addressLocality;
  if(locality&&!/^Milan(?:o)?\b/iu.test(locality))values.city=locality;
  const fill=(s:string)=>s.replace(/\{([A-Za-z]+)\}/gu,(_,key:string)=>{if(!(key in values))throw new Error(`Unknown October token ${key}`);return values[key];});
  values.admissionSummary=event.affiliateStatus==='verified' && event.affiliateUrl && minimum.length?fill(p.hasAdmission):u.inquiry;
  values.aperitifSummary=event.offers.some(o=>/aperitif|aperitivo/iu.test(o.name))?p.hasAperitif:u.unknown;
  // Keep the official generic-night identity in the hero; metadata stays compact below.
  const title=genericName.test(event.officialName)?`${event.officialName} · ${event.venue.name} · ${shortDate}`:`${official} · ${event.venue.name}`;
  const startLabel=event.timeKind==='doors'?times.doors:u.time;
  const membership=octoberMembership(event,locale);
  const admissionConditions=getRaConditionTexts(locale,event.admissionConditions||[]);
  const programme=(event.programmeNotes||[]).map(note=>renderOctoberProgrammeNote(note,locale)).join(' ');
  const programmeDateRange=event.programmeDateRange?formatOctoberProgrammeDateRange(locale,event.programmeDateRange):null;
  const soldOut=event.admissionStatus==='sold_out'?currentOfferReadbackCopy(locale,event.commercialCheckedAt||event.startISO).soldOut:null;
  const lead=`${official} · ${event.venue.name} · ${longDate}. ${startLabel}: ${interval}${event.startTimeKnown===false?'':' (Europe/Rome)'}.${membership?` ${membership}`:''}${soldOut?` ${soldOut}`:''}`;
  const artists=event.performers.map(a=>a.name).join(', ');
  const facts=`${l.minimumAge}: ${values.age}. ${l.dressCode}: ${values.dressCode}. ${l.music}: ${values.music}.${event.mixedGroup?` ${octoberGroupCondition(event,locale)}`:''}`;
  const sections=p.sections.map(s=>({heading:fill(s.heading),body:fill(s.body)}));
  sections[0]={heading:fill(p.sections[0].heading),body:`${lead} ${artists?`${u.lineup}: ${artists}.`:''}`.trim()};
  sections[1]={heading:p.labels.programme,body:`${u.date}: ${longDate}.${programmeDateRange?` ${p.labels.programme}: ${programmeDateRange}.`:''} ${startLabel}: ${interval}${event.startTimeKnown===false?'':' (Europe/Rome)'}. ${times.closing}: ${event.endISO?`${date(event.endISO,locale)} · ${time(event.endISO)}`:times.unconfirmed}.${event.doorTime?` ${times.doors}: ${event.doorTime}.`:''}${event.room?` ${times.room}: ${event.room}.`:''}${artists?` ${u.lineup}: ${artists}.`:''}`};
  sections[2]={heading:`${v.heading}: ${event.venue.name}`,body:`${v.location}: ${event.venue.name}. ${v.address}: ${values.address}.`};
  sections[6]={heading:fill(p.sections[6].heading),body:facts};
  const addressConflict=octoberAddressConflict(event,locale);
  if(addressConflict){sections[2].body=`${event.venue.name}. ${addressConflict}`;sections[3].body=addressConflict;}
  if(octoberSourceConflict(event,locale))sections[1].body+=` ${octoberSourceConflict(event,locale)}`;
  if(membership)sections[6].body+=` ${membership}`;
  if(programme)sections[1].body+=` ${programme}`;
  if(admissionConditions.length)sections[6].body+=` ${admissionConditions.join(' ')}`;
  const knownContribution=event.admissionConditions?.some(condition=>condition.code==='bukaMembershipAndEventContributionRequired');
  if(knownContribution)sections[4].body=`${admissionConditions.join(' ')} ${u.notice}`;
  const faqs=p.faqs.map(f=>({question:fill(f.question),answer:fill(f.answer)}));
  if(addressConflict){faqs[1].answer=`${event.venue.name}. ${addressConflict}`;faqs[18].answer=addressConflict;}
  // Preserve the native question set while removing assumptions specific to September sources.
  faqs[0].answer=sections[1].body;
  faqs[2].answer=sections[1].body;
  faqs[4].answer=values.music;
  faqs[6].answer=`${p.labels.offers}: ${price}. ${u.notice} ${values.admissionSummary}`;
  faqs[7].answer=u.notice;
  faqs[9].answer=u.inquiry;
  faqs[10].answer=`${u.inquiry} ${u.notice}`;
  faqs[11].answer=fill(p.faqs[11].answer);
  if(membership){faqs[6].answer+=` ${membership}`;faqs[11].answer+=` ${membership}`;}
  if(soldOut){faqs[6].answer=`${soldOut} ${faqs[6].answer}`;faqs[7].answer=`${soldOut} ${u.notice}`;}
  if(event.age==='Open'){faqs[14].answer=`${l.minimumAge}: Open.`;}
  if(!event.age){faqs[14].answer=u.unknown;faqs[15].answer=u.unknown;}
  if(!event.dressCode)faqs[16].answer=u.unknown;
  if(admissionConditions.length){
    faqs[5].answer=`${admissionConditions.join(' ')} ${u.inquiry}`;
    faqs[6].answer=knownContribution?`${admissionConditions.join(' ')} ${u.notice}`:`${faqs[6].answer} ${admissionConditions.join(' ')}`;
    const unavailable=event.admissionConditions?.some(condition=>condition.code==='availability_not_open');
    if(unavailable)faqs[7].answer=`${admissionConditions.join(' ')} ${u.notice}`;
  }
  const isGeneric=genericName.test(event.officialName);
  // Nel titolo la località vera solo fuori dalla provincia di Milano (Alpi, laghi): l'hinterland (CAP 20xxx) resta «Milano».
  const titleCity=/^20\d{3}$/u.test(event.venue.structuredAddress?.postalCode||'')?p.city:values.city;
  const compactName=isGeneric?`${event.venue.name} · ${event.officialName}`:(conciseNames[event.id]||event.shortName||event.officialName);
  const candidates=[`${compactName} · ${titleCity} · ${shortDate}`,`${compactName} · ${shortDate}`,`${compactName} · ${event.startISO.slice(0,10)}`,...(isGeneric?[`${event.venue.name} · ${titleCity} · ${shortDate}`,`${event.venue.name} · ${shortDate}`]:[])];
  const metaTitle=candidates.find(t=>t.length<=62);
  if(!metaTitle)throw new Error(`October title needs an editorial short name: ${event.id}/${locale}`);
  // Eventi con nome editoriale: in SERP vince la lineup reale, non la sigla della serata.
  const seoLineup=conciseNames[event.id]?event.performers.map(a=>a.name).join(', '):'';
  const seoLineupShort=conciseNames[event.id]?event.performers.slice(0,2).map(a=>a.name).join(', '):'';
  const descriptions=(isGeneric?[`${compactName} · ${titleCity} · ${shortDate}.`,`${compactName} · ${shortDate}.`]:[...(seoLineup?[`${compactName} · ${event.venue.name} · ${shortDate}. ${seoLineup}.`]:[]),...(seoLineupShort&&seoLineupShort!==seoLineup?[`${compactName} · ${event.venue.name} · ${shortDate}. ${seoLineupShort}.`]:[]),`${compactName} · ${event.venue.name} · ${shortDate}.`,`${compactName} · ${shortDate}.`]).map(s=>withWhatsApp(s,locale,10000));
  const metaDescription=descriptions.find(s=>s.length<=158);
  if(!metaDescription)throw new Error(`October description exceeds bound: ${event.id}/${locale}`);
  const result = {locale,slug:getOctoberEventSlug(event),title,summary:lead,metaTitle,metaDescription,imageAlt:getOctoberPosterLabel(event,locale),introduction:lead,headings:{overview:fill(p.headings.overview),booking:fill(p.headings.booking),faq:fill(p.headings.faq)},sections,faqs,labels:{source:u.source,venue:v.heading,date:u.date,time:startLabel,music:l.music,age:l.minimumAge,dressCode:l.dressCode,offers:p.labels.offers,faq:p.headings.faq.replace('{event}',official).replace('{venue}',event.venue.name).replace('{city}',p.city),venueSection:v.heading,recommendations:p.labels.related.replace('{city}',p.city),askWhatsApp:p.labels.inquiry,openSource:u.source,noKnownValue:u.unknown}};
  const finalResult={...applyJustmePage(result,event,locale),slug:getLocalizedEventSlug35(getOctoberEventSlug(event),locale)};
  if(!COPY_CACHE.has(event)) COPY_CACHE.set(event,new Map());
  COPY_CACHE.get(event)!.set(locale,finalResult);
  return finalResult;
}

export function getOctoberHubCopy(locale:LocaleCode):OctoberHubCopy {
  const u=native(locale), c=getEventCalendarCopy(locale), v=getEventVenueCopy(locale);
  const metaDescription=withWhatsApp(`${u.title}.`,locale,10000);
  if(u.title.length>62||metaDescription.length>158)throw new Error(`October hub metadata bounds ${locale}`);
  return {locale,metaTitle:u.title,metaDescription,labels:{eyebrow:'Nightlife Milan',heading:u.title,introduction:u.intro,filters:u.filters,allVenues:u.venues,allDates:u.dates,sourceNotice:u.notice,empty:c.empty,openEvent:c.viewEvent,venue:v.heading,date:u.date}};
}

export function getOctoberPosterLabel(event:OctoberEventRecord,locale:LocaleCode):string {
  if(event.imageKind==='artist-photo')return `${octoberArtistPhotoLabel(locale)}: ${event.imageSubjects || event.officialName}`;
  if(event.imageKind==='programme-artwork')return `${octoberProgrammeArtworkLabel(locale)}: ${event.imageSubjects} · ${event.venue.name}`;
  return `${native(locale).poster}: ${event.officialName} · ${event.venue.name}`;
}
