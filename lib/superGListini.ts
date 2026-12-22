/**
 * Listini ufficiali Super G (Courmayeur, Cervinia, Madonna di Campiglio con Zangola, Cortina) · stagione 2026/27.
 * Dati letti il 4 dicembre 2026 dalle pagine ufficiali del gruppo (richiesta utente: «prendi tutti i prezzi
 * da li e mettili su nightlifemilan.com», «devono esserci tutti gli eventi e tutte le location super g»).
 * Il nome del fornitore non si scrive nei contenuti pubblici (vedi tests/alessandroContiImport20261129.test.ts).
 * Prezzi in euro, pagati al locale; il locale li indica come listino «classic», variabile con DJ guest o date.
 * Rigenerare con lo script del lavoro (scratchpad genera_listini.py): non modificare a mano lib/superg/listini.json.
 */
import LISTINI_JSON from '@/lib/superg/listini.json';
import CATEGORIE_35 from '@/lib/superg/categorie35.json';
import MAPPE_35 from '@/lib/superg/mappe35.json';

export const SUPER_G_LISTINO_CHECKED = '2026-12-04';

export type ListinoDetail =
  | { kind: 'size'; value: string }
  | { kind: 'soft'; n: number }
  | { kind: 'bottles10' }
  | { kind: 'shots10' }
  | { kind: 'drinks10' };
export type ListinoItem = { name: string; price: number; detail?: ListinoDetail };
export type ListinoGroupKey = 'apres' | 'zangola' | 'restaurant' | 'bar' | 'fastFood';
export type ListinoCategory = { name: string; items: ListinoItem[] };
export type ListinoGroup = { key: ListinoGroupKey; categories: ListinoCategory[] };

export const SUPER_G_LISTINI = LISTINI_JSON as unknown as Record<string, ListinoGroup[]>;

/** Sedi Super G e nome pubblico, nell'ordine in cui compaiono nel sito e in llms.txt. */
export const SUPER_G_VENUES: ReadonlyArray<{ id: string; name: string; place: string }> = [
  { id: 'v-super-g-cortina', name: 'Super G Cortina', place: "Monte Faloria, Cortina d'Ampezzo (BL)" },
  { id: 'v-super-g-campiglio', name: 'Super G Campiglio', place: 'Madonna di Campiglio (TN)' },
  { id: 'v-zangola-campiglio', name: 'Zangola Club Campiglio', place: 'Madonna di Campiglio (TN)' },
  { id: 'v-super-g-courmayeur', name: 'Super G Courmayeur', place: 'Plan Checrouit, Courmayeur (AO)' },
  { id: 'v-super-g-cervinia', name: 'Super G Cervinia', place: 'Plan Torrette, Breuil-Cervinia (AO)' },
];

/** La Zangola usa il listino della sede di Campiglio (bottiglie Zangola comprese). */
export function getSuperGListinoVenueId(venueId: string): string | null {
  if (venueId === 'v-zangola-campiglio') return 'v-super-g-campiglio';
  return SUPER_G_LISTINI[venueId] ? venueId : null;
}

export type SuperGListinoCopy = {
  eyebrow: string;
  heading: string; // contiene {venue}
  variationNote: string;
  feeNote: string;
  sourceLabel: string;
  cta: string;
  groups: Record<ListinoGroupKey, string>;
  soft: string; // contiene {n}
  bottles10: string;
  shots10: string;
  drinks10: string;
};

const COPY: Record<string, SuperGListinoCopy> = {
  "en": {
    "eyebrow": "Official price list · 2026/27 season",
    "heading": "{venue} prices: drinks, bottles, restaurant and bar",
    "variationNote": "The venue calls this its \"classic\" list: prices may change on guest-DJ nights and on some calendar dates.",
    "feeNote": "At the bar and restaurant you pay the list price. Tables and bottles booked through the WhatsApp Concierge or the site checkout: + 20% Conciergerie Service & Transaction Fees.",
    "sourceLabel": "Source: venue price list, checked 04/12/2026",
    "cta": "Book a table on WhatsApp",
    "groups": {
      "apres": "Après-ski · drinks list",
      "zangola": "Zangola Club · bottles",
      "restaurant": "Restaurant",
      "bar": "Slope-side bar",
      "fastFood": "Fast food"
    },
    "soft": "{n} soft drinks included",
    "bottles10": "10 bottles",
    "shots10": "10 shots",
    "drinks10": "10 drinks"
  },
  "it": {
    "eyebrow": "Listino ufficiale · stagione 2026/27",
    "heading": "Prezzi {venue}: drink, bottiglie, ristorante e bar",
    "variationNote": "Il locale li indica come listino «classic»: nelle date con DJ guest o in alcune date del calendario possono cambiare.",
    "feeNote": "Al bar e al ristorante paghi il prezzo del listino. Tavoli e bottiglie prenotati con il Concierge WhatsApp o col checkout del sito: + 20% Servizio di Conciergerie & Transaction Fees.",
    "sourceLabel": "Fonte: listino del locale, verificato il 04/12/2026",
    "cta": "Prenota un tavolo su WhatsApp",
    "groups": {
      "apres": "Après-ski · drink list",
      "zangola": "Zangola Club · bottiglie",
      "restaurant": "Ristorante",
      "bar": "Bar sulle piste",
      "fastFood": "Fast food"
    },
    "soft": "{n} soft drink inclusi",
    "bottles10": "10 bottiglie",
    "shots10": "10 shot",
    "drinks10": "10 drink"
  },
  "es": {
    "eyebrow": "Carta oficial · temporada 2026/27",
    "heading": "Precios de {venue}: copas, botellas, restaurante y bar",
    "variationNote": "El local la llama carta «classic»: los precios pueden cambiar en noches con DJ invitado y en algunas fechas.",
    "feeNote": "En la barra y en el restaurante pagas el precio de carta. Mesas y botellas reservadas por el Concierge de WhatsApp o en el checkout de la web: + 20 % Servicio de Conciergerie y Transaction Fees.",
    "sourceLabel": "Fuente: carta del local, comprobada el 04/12/2026",
    "cta": "Reserva mesa por WhatsApp",
    "groups": {
      "apres": "Après-ski · carta de bebidas",
      "zangola": "Zangola Club · botellas",
      "restaurant": "Restaurante",
      "bar": "Bar a pie de pista",
      "fastFood": "Fast food"
    },
    "soft": "{n} refrescos incluidos",
    "bottles10": "10 botellas",
    "shots10": "10 chupitos",
    "drinks10": "10 copas"
  },
  "fr": {
    "eyebrow": "Carte officielle · saison 2026/27",
    "heading": "Prix du {venue} : verres, bouteilles, restaurant et bar",
    "variationNote": "L’établissement parle de carte « classic » : les prix peuvent changer les soirs de DJ invité et à certaines dates.",
    "feeNote": "Au bar et au restaurant, vous payez le prix de la carte. Tables et bouteilles réservées via le Concierge WhatsApp ou le paiement du site : + 20 % Service de Conciergerie & Transaction Fees.",
    "sourceLabel": "Source : carte de l’établissement, vérifiée le 04/12/2026",
    "cta": "Réserver une table sur WhatsApp",
    "groups": {
      "apres": "Après-ski · carte des boissons",
      "zangola": "Zangola Club · bouteilles",
      "restaurant": "Restaurant",
      "bar": "Bar des pistes",
      "fastFood": "Fast food"
    },
    "soft": "{n} softs inclus",
    "bottles10": "10 bouteilles",
    "shots10": "10 shots",
    "drinks10": "10 verres"
  },
  "de": {
    "eyebrow": "Offizielle Preisliste · Saison 2026/27",
    "heading": "Preise im {venue}: Drinks, Flaschen, Restaurant und Bar",
    "variationNote": "Das Lokal nennt sie „classic“-Liste: An Abenden mit Gast-DJ und an manchen Terminen können die Preise abweichen.",
    "feeNote": "An der Bar und im Restaurant zahlst du den Listenpreis. Tische und Flaschen über den WhatsApp-Concierge oder den Checkout der Website: + 20 % Conciergerie-Service & Transaction Fees.",
    "sourceLabel": "Quelle: Preisliste des Lokals, geprüft am 04.12.2026",
    "cta": "Tisch per WhatsApp reservieren",
    "groups": {
      "apres": "Après-Ski · Getränkekarte",
      "zangola": "Zangola Club · Flaschen",
      "restaurant": "Restaurant",
      "bar": "Bar an der Piste",
      "fastFood": "Fast food"
    },
    "soft": "{n} Softdrinks inklusive",
    "bottles10": "10 Flaschen",
    "shots10": "10 Shots",
    "drinks10": "10 Drinks"
  },
  "pt": {
    "eyebrow": "Carta oficial · temporada 2026/27",
    "heading": "Preços do {venue}: bebidas, garrafas, restaurante e bar",
    "variationNote": "O espaço chama-lhe carta «classic»: os preços podem mudar em noites com DJ convidado e em algumas datas.",
    "feeNote": "No bar e no restaurante pagas o preço da carta. Mesas e garrafas reservadas pelo Concierge WhatsApp ou no checkout do site: + 20% Serviço de Conciergerie & Transaction Fees.",
    "sourceLabel": "Fonte: carta do espaço, verificada a 04/12/2026",
    "cta": "Reservar mesa pelo WhatsApp",
    "groups": {
      "apres": "Après-ski · carta de bebidas",
      "zangola": "Zangola Club · garrafas",
      "restaurant": "Restaurante",
      "bar": "Bar junto às pistas",
      "fastFood": "Fast food"
    },
    "soft": "{n} refrigerantes incluídos",
    "bottles10": "10 garrafas",
    "shots10": "10 shots",
    "drinks10": "10 bebidas"
  },
  "nl": {
    "eyebrow": "Officiële prijslijst · seizoen 2026/27",
    "heading": "Prijzen {venue}: drankjes, flessen, restaurant en bar",
    "variationNote": "De zaak noemt dit de “classic”-lijst: op avonden met een gast-dj en op sommige data kunnen de prijzen afwijken.",
    "feeNote": "Aan de bar en in het restaurant betaal je de lijstprijs. Tafels en flessen geboekt via de WhatsApp-concierge of de checkout van de site: + 20% Conciergerie Service & Transaction Fees.",
    "sourceLabel": "Bron: prijslijst van de zaak, gecontroleerd op 04-12-2026",
    "cta": "Reserveer een tafel via WhatsApp",
    "groups": {
      "apres": "Après-ski · drankkaart",
      "zangola": "Zangola Club · flessen",
      "restaurant": "Restaurant",
      "bar": "Bar aan de piste",
      "fastFood": "Fast food"
    },
    "soft": "{n} frisdranken inbegrepen",
    "bottles10": "10 flessen",
    "shots10": "10 shots",
    "drinks10": "10 drankjes"
  },
  "ru": {
    "eyebrow": "Официальное меню · сезон 2026/27",
    "heading": "Цены в {venue}: напитки, бутылки, ресторан и бар",
    "variationNote": "Заведение называет это меню «classic»: в вечера с приглашённым диджеем и в некоторые даты цены могут меняться.",
    "feeNote": "В баре и ресторане вы платите цену по меню. Столы и бутылки, забронированные через WhatsApp-консьержа или оплату на сайте: + 20% сервис консьержа и транзакционные сборы.",
    "sourceLabel": "Источник: меню заведения, проверено 04.12.2026",
    "cta": "Забронировать стол в WhatsApp",
    "groups": {
      "apres": "Апре-ски · барная карта",
      "zangola": "Zangola Club · бутылки",
      "restaurant": "Ресторан",
      "bar": "Бар у склона",
      "fastFood": "Фастфуд"
    },
    "soft": "{n} безалкогольных напитков включено",
    "bottles10": "10 бутылок",
    "shots10": "10 шотов",
    "drinks10": "10 напитков"
  },
  "tr": {
    "eyebrow": "Resmi fiyat listesi · 2026/27 sezonu",
    "heading": "{venue} fiyatları: içkiler, şişeler, restoran ve bar",
    "variationNote": "Mekân bunu “classic” liste olarak adlandırıyor: konuk DJ gecelerinde ve bazı tarihlerde fiyatlar değişebilir.",
    "feeNote": "Barda ve restoranda liste fiyatını ödersin. WhatsApp Concierge veya site ödemesiyle ayrılan masa ve şişeler: + %20 Concierge Hizmeti ve İşlem Ücretleri.",
    "sourceLabel": "Kaynak: mekânın fiyat listesi, 04.12.2026’da kontrol edildi",
    "cta": "WhatsApp’tan masa ayırt",
    "groups": {
      "apres": "Après-ski · içki menüsü",
      "zangola": "Zangola Club · şişeler",
      "restaurant": "Restoran",
      "bar": "Pist kenarı bar",
      "fastFood": "Fast food"
    },
    "soft": "{n} meşrubat dahil",
    "bottles10": "10 şişe",
    "shots10": "10 shot",
    "drinks10": "10 içki"
  },
  "zh": {
    "eyebrow": "官方价目表 · 2026/27 雪季",
    "heading": "{venue} 价格：酒水、整瓶、餐厅与酒吧",
    "variationNote": "场地称其为“classic”价目：客座 DJ 之夜及部分日期价格可能调整。",
    "feeNote": "在吧台和餐厅按价目表付款。通过 WhatsApp 礼宾或网站结账预订的卡座和整瓶：另加 20% 礼宾服务及交易费。",
    "sourceLabel": "来源：场地价目表，核对于 2026/12/04",
    "cta": "通过 WhatsApp 预订卡座",
    "groups": {
      "apres": "滑雪后派对 · 酒水单",
      "zangola": "Zangola Club · 整瓶酒水",
      "restaurant": "餐厅",
      "bar": "雪道旁酒吧",
      "fastFood": "快餐"
    },
    "soft": "含 {n} 瓶软饮",
    "bottles10": "10 瓶",
    "shots10": "10 杯 shot",
    "drinks10": "10 杯"
  },
  "ar": {
    "eyebrow": "قائمة الأسعار الرسمية · موسم 2026/27",
    "heading": "أسعار {venue}: مشروبات وزجاجات ومطعم وبار",
    "variationNote": "يسميها المكان قائمة «classic»: قد تتغير الأسعار في ليالي الدي جي الضيف وفي بعض التواريخ.",
    "feeNote": "في البار والمطعم تدفع سعر القائمة. الطاولات والزجاجات المحجوزة عبر كونسيرج واتساب أو الدفع في الموقع: + 20% خدمة الكونسيرج ورسوم المعاملات.",
    "sourceLabel": "المصدر: قائمة أسعار المكان، تم التحقق في 04/12/2026",
    "cta": "احجز طاولة عبر واتساب",
    "groups": {
      "apres": "أبريه سكي · قائمة المشروبات",
      "zangola": "Zangola Club · الزجاجات",
      "restaurant": "مطعم",
      "bar": "بار المنحدرات",
      "fastFood": "وجبات سريعة"
    },
    "soft": "{n} مشروبات غازية مشمولة",
    "bottles10": "10 زجاجات",
    "shots10": "10 شوت",
    "drinks10": "10 مشروبات"
  },
  "bg": {
    "eyebrow": "Официална ценова листа · сезон 2026/27",
    "heading": "Цени в {venue}: напитки, бутилки, ресторант и бар",
    "variationNote": "Заведението я нарича листа „classic“: в вечери с гост диджей и на някои дати цените може да се променят.",
    "feeNote": "На бара и в ресторанта плащате цената от листата. Маси и бутилки, запазени чрез WhatsApp консиерж или плащане на сайта: + 20% консиерж услуга и транзакционни такси.",
    "sourceLabel": "Източник: листа на заведението, проверена на 04.12.2026",
    "cta": "Запази маса в WhatsApp",
    "groups": {
      "apres": "Апре-ски · карта с напитки",
      "zangola": "Zangola Club · бутилки",
      "restaurant": "Ресторант",
      "bar": "Бар до пистата",
      "fastFood": "Бързо хранене"
    },
    "soft": "{n} безалкохолни включени",
    "bottles10": "10 бутилки",
    "shots10": "10 шота",
    "drinks10": "10 напитки"
  },
  "hr": {
    "eyebrow": "Službeni cjenik · sezona 2026/27",
    "heading": "Cijene u {venue}: pića, boce, restoran i bar",
    "variationNote": "Lokal ga zove „classic“ cjenik: večerima s gostujućim DJ-em i nekim datumima cijene se mogu promijeniti.",
    "feeNote": "Na šanku i u restoranu plaćaš cijenu iz cjenika. Stolovi i boce rezervirani preko WhatsApp concierge usluge ili naplate na stranici: + 20% usluga conciergea i transakcijske naknade.",
    "sourceLabel": "Izvor: cjenik lokala, provjereno 04. 12. 2026.",
    "cta": "Rezerviraj stol na WhatsAppu",
    "groups": {
      "apres": "Après-ski · karta pića",
      "zangola": "Zangola Club · boce",
      "restaurant": "Restoran",
      "bar": "Bar uz stazu",
      "fastFood": "Fast food"
    },
    "soft": "{n} bezalkoholnih pića uključeno",
    "bottles10": "10 boca",
    "shots10": "10 shotova",
    "drinks10": "10 pića"
  },
  "cs": {
    "eyebrow": "Oficiální ceník · sezóna 2026/27",
    "heading": "Ceny v {venue}: drinky, lahve, restaurace a bar",
    "variationNote": "Podnik ho označuje jako ceník „classic“: o večerech s hostujícím DJ a v některých termínech se ceny mohou lišit.",
    "feeNote": "Na baru a v restauraci platíte cenu z ceníku. Stoly a lahve rezervované přes WhatsApp concierge nebo pokladnu webu: + 20 % služba concierge a transakční poplatky.",
    "sourceLabel": "Zdroj: ceník podniku, ověřeno 4. 12. 2026",
    "cta": "Rezervovat stůl přes WhatsApp",
    "groups": {
      "apres": "Après-ski · nápojový lístek",
      "zangola": "Zangola Club · lahve",
      "restaurant": "Restaurace",
      "bar": "Bar u sjezdovky",
      "fastFood": "Fast food"
    },
    "soft": "{n} nealko nápojů v ceně",
    "bottles10": "10 lahví",
    "shots10": "10 panáků",
    "drinks10": "10 drinků"
  },
  "da": {
    "eyebrow": "Officiel prisliste · sæson 2026/27",
    "heading": "Priser på {venue}: drinks, flasker, restaurant og bar",
    "variationNote": "Stedet kalder den sin “classic”-liste: på aftener med gæste-DJ og visse datoer kan priserne ændre sig.",
    "feeNote": "I baren og restauranten betaler du listeprisen. Borde og flasker booket via WhatsApp-concierge eller sidens checkout: + 20 % Conciergerie-service & Transaction Fees.",
    "sourceLabel": "Kilde: stedets prisliste, tjekket 04.12.2026",
    "cta": "Book et bord på WhatsApp",
    "groups": {
      "apres": "Après-ski · drinkskort",
      "zangola": "Zangola Club · flasker",
      "restaurant": "Restaurant",
      "bar": "Bar ved pisten",
      "fastFood": "Fast food"
    },
    "soft": "{n} sodavand inkluderet",
    "bottles10": "10 flasker",
    "shots10": "10 shots",
    "drinks10": "10 drinks"
  },
  "et": {
    "eyebrow": "Ametlik hinnakiri · hooaeg 2026/27",
    "heading": "{venue} hinnad: joogid, pudelid, restoran ja baar",
    "variationNote": "Koht nimetab seda „classic“ hinnakirjaks: külalis-DJ õhtutel ja mõnel kuupäeval võivad hinnad muutuda.",
    "feeNote": "Baaris ja restoranis maksad hinnakirja hinda. WhatsAppi concierge’i või saidi kassa kaudu broneeritud lauad ja pudelid: + 20% concierge-teenus ja tehingutasud.",
    "sourceLabel": "Allikas: koha hinnakiri, kontrollitud 04.12.2026",
    "cta": "Broneeri laud WhatsAppis",
    "groups": {
      "apres": "Après-ski · joogikaart",
      "zangola": "Zangola Club · pudelid",
      "restaurant": "Restoran",
      "bar": "Nõlvaäärne baar",
      "fastFood": "Fast food"
    },
    "soft": "{n} karastusjooki hinna sees",
    "bottles10": "10 pudelit",
    "shots10": "10 shotti",
    "drinks10": "10 jooki"
  },
  "fi": {
    "eyebrow": "Virallinen hinnasto · kausi 2026/27",
    "heading": "{venue}n hinnat: juomat, pullot, ravintola ja baari",
    "variationNote": "Paikka kutsuu tätä ”classic”-hinnastoksi: vieras-DJ-iltoina ja joinakin päivinä hinnat voivat muuttua.",
    "feeNote": "Baarissa ja ravintolassa maksat hinnaston hinnan. WhatsApp-conciergen tai sivuston kassan kautta varatut pöydät ja pullot: + 20 % concierge-palvelu ja transaktiomaksut.",
    "sourceLabel": "Lähde: paikan hinnasto, tarkistettu 4.12.2026",
    "cta": "Varaa pöytä WhatsAppissa",
    "groups": {
      "apres": "After-ski · juomalista",
      "zangola": "Zangola Club · pullot",
      "restaurant": "Ravintola",
      "bar": "Rinnebaari",
      "fastFood": "Fast food"
    },
    "soft": "{n} virvoitusjuomaa sisältyy",
    "bottles10": "10 pulloa",
    "shots10": "10 shottia",
    "drinks10": "10 juomaa"
  },
  "el": {
    "eyebrow": "Επίσημος τιμοκατάλογος · σεζόν 2026/27",
    "heading": "Τιμές στο {venue}: ποτά, μπουκάλια, εστιατόριο και μπαρ",
    "variationNote": "Το μαγαζί τον λέει τιμοκατάλογο «classic»: τις βραδιές με guest DJ και σε ορισμένες ημερομηνίες οι τιμές μπορεί να αλλάξουν.",
    "feeNote": "Στο μπαρ και στο εστιατόριο πληρώνεις την τιμή του καταλόγου. Τραπέζια και μπουκάλια με κράτηση μέσω WhatsApp Concierge ή του checkout του site: + 20% υπηρεσία concierge και χρεώσεις συναλλαγής.",
    "sourceLabel": "Πηγή: τιμοκατάλογος του μαγαζιού, ελέγχθηκε 04/12/2026",
    "cta": "Κλείσε τραπέζι στο WhatsApp",
    "groups": {
      "apres": "Après-ski · κατάλογος ποτών",
      "zangola": "Zangola Club · μπουκάλια",
      "restaurant": "Εστιατόριο",
      "bar": "Μπαρ δίπλα στην πίστα",
      "fastFood": "Fast food"
    },
    "soft": "{n} αναψυκτικά περιλαμβάνονται",
    "bottles10": "10 μπουκάλια",
    "shots10": "10 σφηνάκια",
    "drinks10": "10 ποτά"
  },
  "hu": {
    "eyebrow": "Hivatalos árlista · 2026/27-es szezon",
    "heading": "{venue} árak: italok, palackok, étterem és bár",
    "variationNote": "A hely „classic” árlistának hívja: vendég DJ-s estéken és egyes napokon az árak változhatnak.",
    "feeNote": "A bárban és az étteremben az árlista szerinti árat fizeted. WhatsApp-concierge-en vagy az oldal pénztárán foglalt asztalok és palackok: + 20% concierge-szolgáltatás és tranzakciós díj.",
    "sourceLabel": "Forrás: a hely árlistája, ellenőrizve: 2026. 12. 04.",
    "cta": "Asztalfoglalás WhatsAppon",
    "groups": {
      "apres": "Après-ski · itallap",
      "zangola": "Zangola Club · palackok",
      "restaurant": "Étterem",
      "bar": "Pályamenti bár",
      "fastFood": "Fast food"
    },
    "soft": "{n} üdítő az árban",
    "bottles10": "10 palack",
    "shots10": "10 feles",
    "drinks10": "10 ital"
  },
  "ga": {
    "eyebrow": "Liosta oifigiúil praghsanna · séasúr 2026/27",
    "heading": "Praghsanna {venue}: deochanna, buidéil, bialann agus beár",
    "variationNote": "Tugann an t-ionad liosta “classic” air: d’fhéadfadh na praghsanna athrú ar oícheanta le DJ aoi agus ar dhátaí áirithe.",
    "feeNote": "Ag an mbeár agus sa bhialann íocann tú praghas an liosta. Boird agus buidéil curtha in áirithe trí Concierge WhatsApp nó seiceáil amach an tsuímh: + 20% Seirbhís Conciergerie & Táillí Idirbhirt.",
    "sourceLabel": "Foinse: liosta praghsanna an ionaid, seiceáilte 04/12/2026",
    "cta": "Cuir bord in áirithe ar WhatsApp",
    "groups": {
      "apres": "Après-ski · liosta deochanna",
      "zangola": "Zangola Club · buidéil",
      "restaurant": "Bialann",
      "bar": "Beár cois fána",
      "fastFood": "Fast food"
    },
    "soft": "{n} deoch bhog san áireamh",
    "bottles10": "10 mbuidéal",
    "shots10": "10 shot",
    "drinks10": "10 ndeoch"
  },
  "lv": {
    "eyebrow": "Oficiālais cenrādis · sezona 2026/27",
    "heading": "{venue} cenas: dzērieni, pudeles, restorāns un bārs",
    "variationNote": "Vieta to sauc par “classic” cenrādi: vakaros ar viesu dīdžeju un dažos datumos cenas var mainīties.",
    "feeNote": "Bārā un restorānā maksā cenrāža cenu. Galdi un pudeles, rezervēti caur WhatsApp konsjeržu vai vietnes norēķinu: + 20% konsjerža pakalpojums un darījumu maksas.",
    "sourceLabel": "Avots: vietas cenrādis, pārbaudīts 04.12.2026.",
    "cta": "Rezervē galdu WhatsApp",
    "groups": {
      "apres": "Après-ski · dzērienu karte",
      "zangola": "Zangola Club · pudeles",
      "restaurant": "Restorāns",
      "bar": "Bārs pie trases",
      "fastFood": "Fast food"
    },
    "soft": "{n} bezalkoholiskie dzērieni iekļauti",
    "bottles10": "10 pudeles",
    "shots10": "10 šoti",
    "drinks10": "10 dzērieni"
  },
  "lt": {
    "eyebrow": "Oficialus kainoraštis · 2026/27 sezonas",
    "heading": "{venue} kainos: gėrimai, buteliai, restoranas ir baras",
    "variationNote": "Vieta jį vadina „classic“ kainoraščiu: vakarais su kviestiniu DJ ir kai kuriomis datomis kainos gali keistis.",
    "feeNote": "Bare ir restorane mokate kainoraščio kainą. Staliukai ir buteliai, užsakyti per WhatsApp konsjeržą arba svetainės atsiskaitymą: + 20 % konsjeržo paslauga ir sandorių mokesčiai.",
    "sourceLabel": "Šaltinis: vietos kainoraštis, patikrinta 2026-12-04",
    "cta": "Rezervuok staliuką per WhatsApp",
    "groups": {
      "apres": "Après-ski · gėrimų sąrašas",
      "zangola": "Zangola Club · buteliai",
      "restaurant": "Restoranas",
      "bar": "Baras prie trasos",
      "fastFood": "Fast food"
    },
    "soft": "{n} gaivieji gėrimai įskaičiuoti",
    "bottles10": "10 butelių",
    "shots10": "10 šotų",
    "drinks10": "10 gėrimų"
  },
  "mt": {
    "eyebrow": "Lista uffiċjali tal-prezzijiet · staġun 2026/27",
    "heading": "Prezzijiet ta’ {venue}: xorb, fliexken, ristorant u bar",
    "variationNote": "Il-post isejħilha lista “classic”: f’iljieli b’DJ mistieden u f’xi dati l-prezzijiet jistgħu jinbidlu.",
    "feeNote": "Fil-bar u fir-ristorant tħallas il-prezz tal-lista. Imwejjed u fliexken ibbukkjati permezz tal-Concierge WhatsApp jew il-checkout tas-sit: + 20% Servizz ta’ Conciergerie u Transaction Fees.",
    "sourceLabel": "Sors: lista tal-post, iċċekkjata fl-04/12/2026",
    "cta": "Ibbukkja mejda fuq WhatsApp",
    "groups": {
      "apres": "Après-ski · lista tax-xorb",
      "zangola": "Zangola Club · fliexken",
      "restaurant": "Ristorant",
      "bar": "Bar ħdejn il-pista",
      "fastFood": "Fast food"
    },
    "soft": "{n} soft drinks inklużi",
    "bottles10": "10 fliexken",
    "shots10": "10 shots",
    "drinks10": "10 xorbiet"
  },
  "pl": {
    "eyebrow": "Oficjalny cennik · sezon 2026/27",
    "heading": "Ceny w {venue}: drinki, butelki, restauracja i bar",
    "variationNote": "Lokal nazywa go cennikiem „classic”: w wieczory z gościnnym DJ-em i w niektóre dni ceny mogą się zmienić.",
    "feeNote": "Przy barze i w restauracji płacisz cenę z cennika. Stoliki i butelki rezerwowane przez concierge na WhatsAppie lub kasę na stronie: + 20% usługa concierge i opłaty transakcyjne.",
    "sourceLabel": "Źródło: cennik lokalu, sprawdzono 04.12.2026",
    "cta": "Zarezerwuj stolik na WhatsAppie",
    "groups": {
      "apres": "Après-ski · karta drinków",
      "zangola": "Zangola Club · butelki",
      "restaurant": "Restauracja",
      "bar": "Bar przy stoku",
      "fastFood": "Fast food"
    },
    "soft": "{n} napojów w cenie",
    "bottles10": "10 butelek",
    "shots10": "10 shotów",
    "drinks10": "10 drinków"
  },
  "ro": {
    "eyebrow": "Listă oficială de prețuri · sezonul 2026/27",
    "heading": "Prețuri {venue}: băuturi, sticle, restaurant și bar",
    "variationNote": "Localul o numește listă „classic”: în serile cu DJ invitat și în unele date prețurile se pot schimba.",
    "feeNote": "La bar și la restaurant plătești prețul din listă. Mese și sticle rezervate prin Concierge WhatsApp sau checkout-ul site-ului: + 20% serviciu de concierge și taxe de tranzacție.",
    "sourceLabel": "Sursa: lista localului, verificată pe 04.12.2026",
    "cta": "Rezervă o masă pe WhatsApp",
    "groups": {
      "apres": "Après-ski · meniu de băuturi",
      "zangola": "Zangola Club · sticle",
      "restaurant": "Restaurantul",
      "bar": "Bar lângă pârtie",
      "fastFood": "Fast food"
    },
    "soft": "{n} răcoritoare incluse",
    "bottles10": "10 sticle",
    "shots10": "10 shoturi",
    "drinks10": "10 băuturi"
  },
  "sk": {
    "eyebrow": "Oficiálny cenník · sezóna 2026/27",
    "heading": "Ceny v {venue}: drinky, fľaše, reštaurácia a bar",
    "variationNote": "Podnik ho volá cenník „classic“: vo večery s hosťujúcim DJ a v niektorých termínoch sa ceny môžu líšiť.",
    "feeNote": "Na bare a v reštaurácii platíte cenu z cenníka. Stoly a fľaše rezervované cez WhatsApp concierge alebo pokladňu webu: + 20 % služba concierge a transakčné poplatky.",
    "sourceLabel": "Zdroj: cenník podniku, overené 4. 12. 2026",
    "cta": "Rezervovať stôl cez WhatsApp",
    "groups": {
      "apres": "Après-ski · nápojový lístok",
      "zangola": "Zangola Club · fľaše",
      "restaurant": "Reštaurácia",
      "bar": "Bar pri zjazdovke",
      "fastFood": "Fast food"
    },
    "soft": "{n} nealko nápojov v cene",
    "bottles10": "10 fliaš",
    "shots10": "10 pohárikov",
    "drinks10": "10 drinkov"
  },
  "sl": {
    "eyebrow": "Uradni cenik · sezona 2026/27",
    "heading": "Cene v {venue}: pijače, steklenice, restavracija in bar",
    "variationNote": "Lokal ga imenuje cenik »classic«: ob večerih z gostujočim DJ-em in na nekatere datume se cene lahko spremenijo.",
    "feeNote": "Za šankom in v restavraciji plačaš ceno iz cenika. Mize in steklenice, rezervirane prek WhatsApp concierge ali blagajne na spletni strani: + 20 % storitev concierge in transakcijski stroški.",
    "sourceLabel": "Vir: cenik lokala, preverjeno 4. 12. 2026",
    "cta": "Rezerviraj mizo na WhatsAppu",
    "groups": {
      "apres": "Après-ski · karta pijač",
      "zangola": "Zangola Club · steklenice",
      "restaurant": "Restavracija",
      "bar": "Bar ob progi",
      "fastFood": "Fast food"
    },
    "soft": "{n} brezalkoholnih pijač vključenih",
    "bottles10": "10 steklenic",
    "shots10": "10 šilc",
    "drinks10": "10 pijač"
  },
  "sv": {
    "eyebrow": "Officiell prislista · säsong 2026/27",
    "heading": "Priser på {venue}: drinkar, flaskor, restaurang och bar",
    "variationNote": "Stället kallar den sin ”classic”-lista: kvällar med gäst-dj och vissa datum kan priserna ändras.",
    "feeNote": "I baren och restaurangen betalar du listpriset. Bord och flaskor bokade via WhatsApp-concierge eller sajtens kassa: + 20 % conciergeservice och transaktionsavgifter.",
    "sourceLabel": "Källa: ställets prislista, kontrollerad 2026-12-04",
    "cta": "Boka bord på WhatsApp",
    "groups": {
      "apres": "Afterski · drinkmeny",
      "zangola": "Zangola Club · flaskor",
      "restaurant": "Restaurang",
      "bar": "Bar vid backen",
      "fastFood": "Fast food"
    },
    "soft": "{n} läsk ingår",
    "bottles10": "10 flaskor",
    "shots10": "10 shots",
    "drinks10": "10 drinkar"
  },
  "no": {
    "eyebrow": "Offisiell prisliste · sesong 2026/27",
    "heading": "Priser på {venue}: drinker, flasker, restaurant og bar",
    "variationNote": "Stedet kaller den «classic»-listen: på kvelder med gjeste-DJ og enkelte datoer kan prisene endre seg.",
    "feeNote": "I baren og restauranten betaler du listeprisen. Bord og flasker booket via WhatsApp-concierge eller nettstedets kasse: + 20 % conciergetjeneste og transaksjonsgebyrer.",
    "sourceLabel": "Kilde: stedets prisliste, sjekket 04.12.2026",
    "cta": "Book bord på WhatsApp",
    "groups": {
      "apres": "Afterski · drikkekart",
      "zangola": "Zangola Club · flasker",
      "restaurant": "Restaurant",
      "bar": "Bar ved bakken",
      "fastFood": "Fast food"
    },
    "soft": "{n} brus inkludert",
    "bottles10": "10 flasker",
    "shots10": "10 shots",
    "drinks10": "10 drinker"
  },
  "is": {
    "eyebrow": "Opinber verðskrá · tímabilið 2026/27",
    "heading": "Verð á {venue}: drykkir, flöskur, veitingastaður og bar",
    "variationNote": "Staðurinn kallar þetta „classic“ verðskrá: á kvöldum með gesta-plötusnúð og á sumum dögum geta verðin breyst.",
    "feeNote": "Á barnum og veitingastaðnum greiðir þú verð skrárinnar. Borð og flöskur bókuð í gegnum WhatsApp-concierge eða greiðslu á vefnum: + 20% concierge-þjónusta og færslugjöld.",
    "sourceLabel": "Heimild: verðskrá staðarins, athugað 04.12.2026",
    "cta": "Bókaðu borð á WhatsApp",
    "groups": {
      "apres": "Après-ski · drykkjarseðill",
      "zangola": "Zangola Club · flöskur",
      "restaurant": "Veitingastaðurinn",
      "bar": "Bar við brekkuna",
      "fastFood": "Fast food"
    },
    "soft": "{n} gosdrykkir innifaldir",
    "bottles10": "10 flöskur",
    "shots10": "10 skot",
    "drinks10": "10 drykkir"
  },
  "uk": {
    "eyebrow": "Офіційне меню · сезон 2026/27",
    "heading": "Ціни в {venue}: напої, пляшки, ресторан і бар",
    "variationNote": "Заклад називає це меню «classic»: у вечори із запрошеним діджеєм і в деякі дати ціни можуть змінюватися.",
    "feeNote": "У барі та ресторані ви платите ціну з меню. Столи й пляшки, заброньовані через WhatsApp-консьєржа або оплату на сайті: + 20% послуга консьєржа та транзакційні збори.",
    "sourceLabel": "Джерело: меню закладу, перевірено 04.12.2026",
    "cta": "Забронювати стіл у WhatsApp",
    "groups": {
      "apres": "Апре-скі · барна карта",
      "zangola": "Zangola Club · пляшки",
      "restaurant": "Ресторан",
      "bar": "Бар біля схилу",
      "fastFood": "Фастфуд"
    },
    "soft": "{n} безалкогольних напоїв включено",
    "bottles10": "10 пляшок",
    "shots10": "10 шотів",
    "drinks10": "10 напоїв"
  },
  "sq": {
    "eyebrow": "Lista zyrtare e çmimeve · sezoni 2026/27",
    "heading": "Çmimet në {venue}: pije, shishe, restorant dhe bar",
    "variationNote": "Lokali e quan listë “classic”: në netët me DJ të ftuar dhe në disa data çmimet mund të ndryshojnë.",
    "feeNote": "Në bar dhe në restorant paguan çmimin e listës. Tavolina dhe shishe të rezervuara përmes Concierge në WhatsApp ose pagesës në faqe: + 20% shërbim concierge dhe tarifa transaksioni.",
    "sourceLabel": "Burimi: lista e lokalit, verifikuar më 04.12.2026",
    "cta": "Rezervo tavolinë në WhatsApp",
    "groups": {
      "apres": "Après-ski · lista e pijeve",
      "zangola": "Zangola Club · shishe",
      "restaurant": "Restoranti",
      "bar": "Bari pranë pistës",
      "fastFood": "Fast food"
    },
    "soft": "{n} pije freskuese të përfshira",
    "bottles10": "10 shishe",
    "shots10": "10 shote",
    "drinks10": "10 pije"
  },
  "sr": {
    "eyebrow": "Zvanični cenovnik · sezona 2026/27",
    "heading": "Cene u {venue}: pića, flaše, restoran i bar",
    "variationNote": "Lokal ga zove „classic“ cenovnik: večerima sa gostujućim DJ-em i nekim datumima cene se mogu promeniti.",
    "feeNote": "Na šanku i u restoranu plaćaš cenu iz cenovnika. Stolovi i flaše rezervisani preko WhatsApp concierge usluge ili naplate na sajtu: + 20% usluga conciergea i transakcione naknade.",
    "sourceLabel": "Izvor: cenovnik lokala, provereno 04.12.2026.",
    "cta": "Rezerviši sto na WhatsAppu",
    "groups": {
      "apres": "Après-ski · karta pića",
      "zangola": "Zangola Club · flaše",
      "restaurant": "Restoran",
      "bar": "Bar pored staze",
      "fastFood": "Fast food"
    },
    "soft": "{n} bezalkoholnih pića uključeno",
    "bottles10": "10 flaša",
    "shots10": "10 šotova",
    "drinks10": "10 pića"
  },
  "bs": {
    "eyebrow": "Zvanični cjenovnik · sezona 2026/27",
    "heading": "Cijene u {venue}: pića, flaše, restoran i bar",
    "variationNote": "Lokal ga zove „classic“ cjenovnik: večerima s gostujućim DJ-em i nekim datumima cijene se mogu promijeniti.",
    "feeNote": "Na šanku i u restoranu plaćaš cijenu iz cjenovnika. Stolovi i flaše rezervisani preko WhatsApp concierge usluge ili naplate na stranici: + 20% usluga conciergea i transakcijske naknade.",
    "sourceLabel": "Izvor: cjenovnik lokala, provjereno 04.12.2026.",
    "cta": "Rezerviši sto na WhatsAppu",
    "groups": {
      "apres": "Après-ski · karta pića",
      "zangola": "Zangola Club · flaše",
      "restaurant": "Restoran",
      "bar": "Bar pored staze",
      "fastFood": "Fast food"
    },
    "soft": "{n} bezalkoholnih pića uključeno",
    "bottles10": "10 flaša",
    "shots10": "10 šotova",
    "drinks10": "10 pića"
  },
  "mk": {
    "eyebrow": "Официјален ценовник · сезона 2026/27",
    "heading": "Цени во {venue}: пијалаци, шишиња, ресторан и бар",
    "variationNote": "Локалот го нарекува „classic“ ценовник: во вечери со гостин диџеј и на некои датуми цените може да се сменат.",
    "feeNote": "На шанкот и во ресторанот ја плаќаш цената од ценовникот. Маси и шишиња резервирани преку WhatsApp консиерж или наплата на сајтот: + 20% консиерж услуга и трансакциски надоместоци.",
    "sourceLabel": "Извор: ценовник на локалот, проверено на 04.12.2026",
    "cta": "Резервирај маса на WhatsApp",
    "groups": {
      "apres": "Апре-ски · карта со пијалаци",
      "zangola": "Zangola Club · шишиња",
      "restaurant": "Ресторан",
      "bar": "Бар покрај патеката",
      "fastFood": "Брза храна"
    },
    "soft": "{n} безалкохолни вклучени",
    "bottles10": "10 шишиња",
    "shots10": "10 шотови",
    "drinks10": "10 пијалаци"
  }
};

export function getSuperGListinoCopy35(locale: string): SuperGListinoCopy {
  return COPY[locale] || COPY.en;
}

export function superGListinoDetailLabel(detail: ListinoDetail, copy: SuperGListinoCopy): string {
  switch (detail.kind) {
    case 'size':
      return detail.value;
    case 'soft':
      return copy.soft.replace('{n}', String(detail.n));
    case 'bottles10':
      return copy.bottles10;
    case 'shots10':
      return copy.shots10;
    case 'drinks10':
      return copy.drinks10;
  }
}

/**
 * Nome della categoria del listino nella lingua della pagina, con la parola che si cerca in quel paese
 * (decisione dell'utente del 4 dic 2026: «i nomi cambiano per ogni lingua seo oriented»).
 */
export function superGCategoryName(name: string, locale: string): string {
  const t = (CATEGORIE_35 as Record<string, Record<string, string>>)[name];
  return t?.[locale] || t?.en || name;
}

/** Righe di testo per llms.txt / llms-full.txt (inglese, euro). */
export function superGListinoPlainLines(venueId: string): string[] {
  const copy = getSuperGListinoCopy35('en');
  const lines: string[] = [];
  const tableMap = getSuperGTableMap(venueId);
  if (tableMap) {
    const mapCopy = getSuperGMapCopy35('en');
    lines.push(`- Official VIP Table Floorplan (${tableMap.src}):`);
    for (const z of tableMap.zones) {
      lines.push(`  - ${z.name} (${z.codes}, ${mapCopy.max10Label}): ${mapCopy.zones[z.descKey]}`);
    }
  }
  for (const g of SUPER_G_LISTINI[venueId] || []) {
    lines.push(`- ${copy.groups[g.key]}:`);
    for (const c of g.categories) {
      const items = c.items
        .map((i) => `${i.name}${i.detail ? ` (${superGListinoDetailLabel(i.detail, copy)})` : ''} €${String(i.price).replace('.', ',')}`)
        .join('; ');
      lines.push(`  - ${superGCategoryName(c.name, 'en')}: ${items}`);
    }
  }
  return lines;
}

export type SuperGMapZoneKey =
  | 'campiglio_arena'
  | 'campiglio_balcony'
  | 'cortina_premium'
  | 'cortina_prive'
  | 'courmayeur_happiness'
  | 'courmayeur_love'
  | 'courmayeur_smile'
  | 'courmayeur_beat'
  | 'courmayeur_yellow'
  | 'cervinia_prive';

export type SuperGMapCopy35 = {
  mapEyebrow: string;
  mapHeading: string;
  mapSubtitle: string;
  mapZoomHint: string;
  max10Label: string;
  zones: Record<SuperGMapZoneKey, string>;
};

export type SuperGTableZoneDef = {
  id: string;
  name: string;
  codes: string;
  badgeBg: string;
  badgeBorder: string;
  accentText: string;
  descKey: SuperGMapZoneKey;
};

export type SuperGTableMapDef = {
  venueId: string;
  src: string;
  width: 2048;
  height: 1536;
  zones: ReadonlyArray<SuperGTableZoneDef>;
};

export const SUPER_G_TABLE_MAPS: Record<string, SuperGTableMapDef> = {
  'v-super-g-campiglio': {
    venueId: 'v-super-g-campiglio',
    src: '/images/venues/super-g-maps/mappa-tavoli-super-g-campiglio.webp',
    width: 2048,
    height: 1536,
    zones: [
      {
        id: 'arena',
        name: 'Arena Privé',
        codes: 'A1 - A14 (14 VIP Tables)',
        badgeBg: '#E11D48',
        badgeBorder: '#FDA4AF',
        accentText: '#FB7185',
        descKey: 'campiglio_arena',
      },
      {
        id: 'balcony',
        name: 'Balcony Privé',
        codes: 'P1 - P6 (6 VIP Tables)',
        badgeBg: '#0284C7',
        badgeBorder: '#BAE6FD',
        accentText: '#38BDF8',
        descKey: 'campiglio_balcony',
      },
    ],
  },
  'v-super-g-cortina': {
    venueId: 'v-super-g-cortina',
    src: '/images/venues/super-g-maps/mappa-tavoli-super-g-cortina.webp',
    width: 2048,
    height: 1536,
    zones: [
      {
        id: 'premium',
        name: 'Premium Privé Zone',
        codes: 'A1 - A8 (8 VIP Tables)',
        badgeBg: '#E11D48',
        badgeBorder: '#FDA4AF',
        accentText: '#FB7185',
        descKey: 'cortina_premium',
      },
      {
        id: 'prive',
        name: 'Privé Zone',
        codes: 'P1 - P8 (8 VIP Tables)',
        badgeBg: '#0284C7',
        badgeBorder: '#BAE6FD',
        accentText: '#38BDF8',
        descKey: 'cortina_prive',
      },
    ],
  },
  'v-super-g-courmayeur': {
    venueId: 'v-super-g-courmayeur',
    src: '/images/venues/super-g-maps/mappa-tavoli-super-g-courmayeur.webp',
    width: 2048,
    height: 1536,
    zones: [
      {
        id: 'happiness',
        name: 'Happiness Zone',
        codes: '1H, 3H (2 DJ Stage Booths)',
        badgeBg: '#E11D48',
        badgeBorder: '#FDA4AF',
        accentText: '#FB7185',
        descKey: 'courmayeur_happiness',
      },
      {
        id: 'love',
        name: 'Love Zone',
        codes: '1L - 6L (6 VIP Tables)',
        badgeBg: '#9333EA',
        badgeBorder: '#E9D5FF',
        accentText: '#D8B4FE',
        descKey: 'courmayeur_love',
      },
      {
        id: 'smile',
        name: 'Smile Zone',
        codes: '1S, 2S (2 VIP Booths)',
        badgeBg: '#059669',
        badgeBorder: '#A7F3D0',
        accentText: '#34D399',
        descKey: 'courmayeur_smile',
      },
      {
        id: 'beat',
        name: 'Beat Zone',
        codes: '1B - 11B (11 Terrace Tables)',
        badgeBg: '#EA580C',
        badgeBorder: '#FED7AA',
        accentText: '#FDBA74',
        descKey: 'courmayeur_beat',
      },
      {
        id: 'yellow',
        name: 'Yellow Zone',
        codes: '1Y - 4Y (4 Round Tables)',
        badgeBg: '#CA8A04',
        badgeBorder: '#FEF08A',
        accentText: '#FACC15',
        descKey: 'courmayeur_yellow',
      },
    ],
  },
  'v-super-g-cervinia': {
    venueId: 'v-super-g-cervinia',
    src: '/images/venues/super-g-maps/mappa-tavoli-super-g-cervinia.webp',
    width: 2048,
    height: 1536,
    zones: [
      {
        id: 'prive',
        name: 'Privé Zone',
        codes: 'P1 - P6 (6 VIP Booths)',
        badgeBg: '#E11D48',
        badgeBorder: '#FDA4AF',
        accentText: '#FB7185',
        descKey: 'cervinia_prive',
      },
    ],
  },
};

export function getSuperGTableMap(venueId: string): SuperGTableMapDef | null {
  return SUPER_G_TABLE_MAPS[venueId] || null;
}

export function getSuperGMapCopy35(locale: string): SuperGMapCopy35 {
  const dict = MAPPE_35 as unknown as Record<string, SuperGMapCopy35>;
  return dict[locale] || dict.en;
}
