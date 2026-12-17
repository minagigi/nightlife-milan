import type { LocaleCode } from './i18n/locales';
import type { Venue } from './types';
import { fillSeoMonth, seoTitle, withWhatsApp } from './seoMetadata';
import { getVenueCityMeta, isOutOfMilanVenueId } from './outOfMilanVenues';

export interface ClubSerpPack {
  city: string;
  titlePricesVip: string;
  vipFrom: (eur: number) => string;
  open77: string;
  sanSiro150m: string;
  skyline20F: string;
  guestlistAndVip: string;
  whatsappCta: string;
}

export const CLUB_SERP_35: Record<LocaleCode, ClubSerpPack> = {
  en: {
    city: 'Milan',
    titlePricesVip: 'VIP Tables, Prices & Guestlist 2026/2027',
    vipFrom: (n) => `VIP tables from €${n}`,
    open77: 'Open 7/7 (19:30-05:00)',
    sanSiro150m: '150m from San Siro Stadium',
    skyline20F: '20th-floor skyline rooftop',
    guestlistAndVip: 'VIP tables, bottle service & guestlist',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  it: {
    city: 'Milano',
    titlePricesVip: 'Tavoli VIP, Prezzi e Lista 2026/2027',
    vipFrom: (n) => `Tavoli VIP da ${n}€`,
    open77: 'Aperto 7/7 (19:30-05:00)',
    sanSiro150m: 'A 150m dallo Stadio San Siro',
    skyline20F: 'Rooftop panoramico al 20° piano',
    guestlistAndVip: 'Tavoli VIP, listino bottiglie e accredito in lista',
    whatsappCta: 'Prenota su WhatsApp +39 351 912 7047.',
  },
  es: {
    city: 'Milán',
    titlePricesVip: 'Mesas VIP, Precios y Lista 2026/2027',
    vipFrom: (n) => `Mesas VIP desde ${n}€`,
    open77: 'Abierto 7/7 (19:30-05:00)',
    sanSiro150m: 'A 150m del Estadio San Siro',
    skyline20F: 'Rooftop panorámico piso 20',
    guestlistAndVip: 'Mesas VIP, botellas, dress code y lista',
    whatsappCta: 'Reserva por WhatsApp +39 351 912 7047.',
  },
  fr: {
    city: 'Milan',
    titlePricesVip: 'Tables VIP, Tarifs et Guestlist 2026/2027',
    vipFrom: (n) => `Tables VIP dès ${n}€`,
    open77: 'Ouvert 7j/7 (19h30-05h00)',
    sanSiro150m: 'À 150m du Stade San Siro',
    skyline20F: 'Rooftop panoramique 20e étage',
    guestlistAndVip: 'Tables VIP, bouteilles, dress code et guestlist',
    whatsappCta: 'Réservation WhatsApp +39 351 912 7047.',
  },
  de: {
    city: 'Mailand',
    titlePricesVip: 'VIP-Tische, Preise & Gästeliste 2026/2027',
    vipFrom: (n) => `VIP-Tische ab ${n}€`,
    open77: 'Täglich 7/7 geöffnet (19:30-05:00)',
    sanSiro150m: '150m vom San-Siro-Stadion',
    skyline20F: 'Skyline-Rooftop im 20. Stock',
    guestlistAndVip: 'VIP-Tische, Flaschenpreise, Dresscode & Gästeliste',
    whatsappCta: 'WhatsApp-Concierge +39 351 912 7047.',
  },
  pt: {
    city: 'Milão',
    titlePricesVip: 'Mesas VIP, Preços e Lista 2026/2027',
    vipFrom: (n) => `Mesas VIP desde ${n}€`,
    open77: 'Aberto 7/7 (19:30-05:00)',
    sanSiro150m: 'A 150m do Estádio San Siro',
    skyline20F: 'Rooftop panorâmico no 20º andar',
    guestlistAndVip: 'Mesas VIP, garrafas, dress code e guest list',
    whatsappCta: 'Reservas WhatsApp +39 351 912 7047.',
  },
  nl: {
    city: 'Milaan',
    titlePricesVip: 'VIP-Tafels, Prijzen & Gastenlijst 2026/2027',
    vipFrom: (n) => `VIP-tafels vanaf €${n}`,
    open77: '7/7 geopend (19:30-05:00)',
    sanSiro150m: 'Op 150m van San Siro Stadion',
    skyline20F: 'Panoramisch rooftop 20e verdieping',
    guestlistAndVip: 'VIP-tafels, flessenservice, dresscode en gastenlijst',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  ru: {
    city: 'Милан',
    titlePricesVip: 'VIP-столы, цены и списки 2026/2027',
    vipFrom: (n) => `VIP-столы от ${n}€`,
    open77: 'Открыто 7/7 (19:30-05:00)',
    sanSiro150m: 'В 150 м от стадиона Сан-Сиро',
    skyline20F: 'Панорамный руфтоп на 20 этаже',
    guestlistAndVip: 'Бронь VIP-столов, дресс-код и гостевые списки',
    whatsappCta: 'Консьерж WhatsApp +39 351 912 7047.',
  },
  tr: {
    city: 'Milano',
    titlePricesVip: 'VIP Masa, Fiyatlar ve Konuk Listesi 2026/2027',
    vipFrom: (n) => `VIP masalar ${n}€'dan`,
    open77: 'Her gün açık 7/7 (19:30-05:00)',
    sanSiro150m: 'San Siro Stadyumu 150m mesafede',
    skyline20F: '20. kat panoramik teras',
    guestlistAndVip: 'VIP masa rezervasyonu, şişe servisi ve giriş listesi',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  zh: {
    city: '米兰',
    titlePricesVip: 'VIP卡座价格与宾客名单 2026/2027',
    vipFrom: (n) => `VIP卡座€${n}起`,
    open77: '每周7天营业 (19:30-05:00)',
    sanSiro150m: '距圣西罗球场150米',
    skyline20F: '20层高空全景露台',
    guestlistAndVip: 'VIP卡座预订、酒水单、着装要求与名单入场',
    whatsappCta: '官方WhatsApp礼宾 +39 351 912 7047。',
  },
  ar: {
    city: 'ميلانو',
    titlePricesVip: 'طاولات VIP والأسعار والقائمة 2026/2027',
    vipFrom: (n) => `طاولات VIP من ${n}€`,
    open77: 'مفتوح طوال الأسبوع 7/7 (19:30-05:00)',
    sanSiro150m: 'على بعد 150 متر من ملعب سان سيرو',
    skyline20F: 'روفتوب بانورامي بالطابق 20',
    guestlistAndVip: 'حجز طاولات VIP وقائمة الضيوف وقواعد اللباس',
    whatsappCta: 'كونسيرج واتساب +39 351 912 7047.',
  },
  bg: {
    city: 'Милано',
    titlePricesVip: 'VIP маси, цени и списък 2026/2027',
    vipFrom: (n) => `VIP маси от ${n}€`,
    open77: 'Отворено 7/7 (19:30-05:00)',
    sanSiro150m: 'На 150 м от стадион Сан Сиро',
    skyline20F: 'Панорамен руфтоп на 20-ти етаж',
    guestlistAndVip: 'VIP маси, бутилки, дрескод и списък за вход',
    whatsappCta: 'WhatsApp консиерж +39 351 912 7047.',
  },
  hr: {
    city: 'Milano',
    titlePricesVip: 'VIP stolovi, cijene i popis 2026/2027',
    vipFrom: (n) => `VIP stolovi od ${n}€`,
    open77: 'Otvoreno 7/7 (19:30-05:00)',
    sanSiro150m: '150m od stadiona San Siro',
    skyline20F: 'Panoramski rooftop na 20. katu',
    guestlistAndVip: 'VIP stolovi, cijene boca, dress code i popis gostiju',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  cs: {
    city: 'Milán',
    titlePricesVip: 'VIP stoly, ceny a guestlist 2026/2027',
    vipFrom: (n) => `VIP stoly od ${n}€`,
    open77: 'Otevřeno 7/7 (19:30-05:00)',
    sanSiro150m: '150 m od stadionu San Siro',
    skyline20F: 'Panoramatický rooftop ve 20. patře',
    guestlistAndVip: 'VIP stoly, lahvový servis, dress code a guestlist',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  da: {
    city: 'Milano',
    titlePricesVip: 'VIP-borde, priser og gæsteliste 2026/2027',
    vipFrom: (n) => `VIP-borde fra ${n}€`,
    open77: 'Åbent 7/7 (19:30-05:00)',
    sanSiro150m: '150 m fra San Siro Stadion',
    skyline20F: 'Skyline-rooftop på 20. etage',
    guestlistAndVip: 'VIP-borde, flaskeservice, dresscode og gæsteliste',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  et: {
    city: 'Milano',
    titlePricesVip: 'VIP-lauad, hinnad ja nimekiri 2026/2027',
    vipFrom: (n) => `VIP-lauad alates ${n}€`,
    open77: 'Avatud 7/7 (19:30-05:00)',
    sanSiro150m: '150 m San Siro staadionist',
    skyline20F: '20. korruse panoraamkatus',
    guestlistAndVip: 'VIP-lauad, pudeliteenindus, riietusstiil ja külalistenimekiri',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  fi: {
    city: 'Milano',
    titlePricesVip: 'VIP-pöydät, hinnat ja vieraslista 2026/2027',
    vipFrom: (n) => `VIP-pöydät alk. ${n}€`,
    open77: 'Avoinna 7/7 (19:30-05:00)',
    sanSiro150m: '150 m San Siron stadionilta',
    skyline20F: '20. kerroksen näköalakattobaari',
    guestlistAndVip: 'VIP-pöydät, pullopalvelu, pukukoodi ja vieraslista',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  el: {
    city: 'Μιλάνο',
    titlePricesVip: 'Τραπέζια VIP, Τιμές & Λίστα 2026/2027',
    vipFrom: (n) => `Τραπέζια VIP από ${n}€`,
    open77: 'Ανοιχτά 7/7 (19:30-05:00)',
    sanSiro150m: '150μ από το Στάδιο Σαν Σίρο',
    skyline20F: 'Rooftop στον 20ό όροφο με θέα',
    guestlistAndVip: 'Κρατήσεις τραπεζιών VIP, φιάλες, dress code & λίστα',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  hu: {
    city: 'Milánó',
    titlePricesVip: 'VIP asztalok, árak és vendéglista 2026/2027',
    vipFrom: (n) => `VIP asztalok ${n}€-tól`,
    open77: 'Nyitva 7/7 (19:30-05:00)',
    sanSiro150m: '150 m-re a San Siro Stadiontól',
    skyline20F: '20. emeleti panorámás rooftop',
    guestlistAndVip: 'VIP asztalfoglalás, itallap, dress code és vendéglista',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  ga: {
    city: 'Milano',
    titlePricesVip: 'Boird VIP, Praghsanna & Liosta Aíonna 2026/2027',
    vipFrom: (n) => `Boird VIP ó €${n}`,
    open77: 'Oscailte 7/7 (19:30-05:00)',
    sanSiro150m: '150m ó Staidiam San Siro',
    skyline20F: 'Barra dín ar an 20ú hurlár',
    guestlistAndVip: 'Boird VIP, seirbhís buidéal, cód feistis agus liosta aíonna',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  lv: {
    city: 'Milāna',
    titlePricesVip: 'VIP galdiņi, cenas un saraksts 2026/2027',
    vipFrom: (n) => `VIP galdiņi no ${n}€`,
    open77: 'Atvērts 7/7 (19:30-05:00)',
    sanSiro150m: '150 m no San Siro stadiona',
    skyline20F: '20. stāva panorāmas jumta bārs',
    guestlistAndVip: 'VIP galdiņu rezervācija, dress code un viesu saraksts',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  lt: {
    city: 'Milanas',
    titlePricesVip: 'VIP staliukai, kainos ir sąrašas 2026/2027',
    vipFrom: (n) => `VIP staliukai nuo ${n}€`,
    open77: 'Dirba 7/7 (19:30-05:00)',
    sanSiro150m: '150 m nuo San Siro stadiono',
    skyline20F: '20 aukšto panoraminis stogo baras',
    guestlistAndVip: 'VIP staliukai, gėrimų aptarnavimas, aprangos kodas ir sąrašas',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  mt: {
    city: 'Milan',
    titlePricesVip: 'Imwejjed VIP, Prezzijiet u Guestlist 2026/2027',
    vipFrom: (n) => `Imwejjed VIP minn €${n}`,
    open77: 'Miftuħ 7/7 (19:30-05:00)',
    sanSiro150m: '150m mill-Istadium San Siro',
    skyline20F: 'Rooftop panoramiku fl-20 sular',
    guestlistAndVip: 'Imwejjed VIP, fliexken, dress code u guestlist',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  pl: {
    city: 'Mediolan',
    titlePricesVip: 'Stoliki VIP, Ceny i Lista Gości 2026/2027',
    vipFrom: (n) => `Stoliki VIP od ${n}€`,
    open77: 'Otwarte 7/7 (19:30-05:00)',
    sanSiro150m: '150 m od stadionu San Siro',
    skyline20F: 'Panoramiczny rooftop na 20. piętrze',
    guestlistAndVip: 'Rezerwacja stolików VIP, butelki, dress code i lista gości',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  ro: {
    city: 'Milano',
    titlePricesVip: 'Mese VIP, Prețuri și Listă Invitați 2026/2027',
    vipFrom: (n) => `Mese VIP de la ${n}€`,
    open77: 'Deschis 7/7 (19:30-05:00)',
    sanSiro150m: 'La 150m de Stadionul San Siro',
    skyline20F: 'Rooftop panoramic la etajul 20',
    guestlistAndVip: 'Rezervări mese VIP, sticle, dress code și guestlist',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  sk: {
    city: 'Miláno',
    titlePricesVip: 'VIP stoly, ceny a guestlist 2026/2027',
    vipFrom: (n) => `VIP stoly od ${n}€`,
    open77: 'Otvorené 7/7 (19:30-05:00)',
    sanSiro150m: '150 m od štadióna San Siro',
    skyline20F: 'Panoramatický rooftop na 20. poschodí',
    guestlistAndVip: 'VIP stoly, fľašový servis, dress code a guestlist',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  sl: {
    city: 'Milano',
    titlePricesVip: 'VIP mize, cene in seznam gostov 2026/2027',
    vipFrom: (n) => `VIP mize od ${n}€`,
    open77: 'Odprto 7/7 (19:30-05:00)',
    sanSiro150m: '150 m od stadiona San Siro',
    skyline20F: 'Panoramski rooftop v 20. nadstropju',
    guestlistAndVip: 'Rezervacija VIP miz, pijača, dress code in guestlist',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  sv: {
    city: 'Milano',
    titlePricesVip: 'VIP-bord, Priser & Gästlista 2026/2027',
    vipFrom: (n) => `VIP-bord från ${n}€`,
    open77: 'Öppet 7/7 (19:30-05:00)',
    sanSiro150m: '150 m från San Siro-stadion',
    skyline20F: 'Skyline-takbar på 20:e våningen',
    guestlistAndVip: 'VIP-bord, flaskservering, klädkod och gästlista',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  no: {
    city: 'Milano',
    titlePricesVip: 'VIP-bord, Priser og Gjesteliste 2026/2027',
    vipFrom: (n) => `VIP-bord fra ${n}€`,
    open77: 'Åpent 7/7 (19:30-05:00)',
    sanSiro150m: '150 m fra San Siro stadion',
    skyline20F: 'Skyline-takbar i 20. etasje',
    guestlistAndVip: 'VIP-bord, flaskeservering, kleskode og gjesteliste',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  is: {
    city: 'Mílanó',
    titlePricesVip: 'VIP-borð, Verð og Gestalisti 2026/2027',
    vipFrom: (n) => `VIP-borð frá ${n}€`,
    open77: 'Opið 7/7 (19:30-05:00)',
    sanSiro150m: '150 m frá San Siro leikvanginum',
    skyline20F: 'Þakbar á 20. hæð með útsýni',
    guestlistAndVip: 'VIP-borðapantanir, flöskuþjónusta og gestalisti',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  uk: {
    city: 'Мілан',
    titlePricesVip: 'VIP-столи, ціни та списки 2026/2027',
    vipFrom: (n) => `VIP-столи від ${n}€`,
    open77: 'Відкрито 7/7 (19:30-05:00)',
    sanSiro150m: 'За 150 м від стадіону Сан-Сіро',
    skyline20F: 'Панорамний руфтоп на 20-му поверсі',
    guestlistAndVip: 'Бронювання VIP-столів, дрескод і списки гостей',
    whatsappCta: 'WhatsApp консьєрж +39 351 912 7047.',
  },
  sq: {
    city: 'Milano',
    titlePricesVip: 'Tavolina VIP, Çmimet & Lista 2026/2027',
    vipFrom: (n) => `Tavolina VIP nga ${n}€`,
    open77: 'Hapur 7/7 (19:30-05:00)',
    sanSiro150m: '150m nga Stadiumi San Siro',
    skyline20F: 'Rooftop panoramik në katin e 20-të',
    guestlistAndVip: 'Rezervim tavolinash VIP, shishe, dress code & listë',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  sr: {
    city: 'Milano',
    titlePricesVip: 'VIP stolovi, cene i spisak 2026/2027',
    vipFrom: (n) => `VIP stolovi od ${n}€`,
    open77: 'Otvoreno 7/7 (19:30-05:00)',
    sanSiro150m: '150m od stadiona San Siro',
    skyline20F: 'Panoramski rooftop na 20. spratu',
    guestlistAndVip: 'Rezervacija VIP stolova, flaše, dress code i lista',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  bs: {
    city: 'Milano',
    titlePricesVip: 'VIP stolovi, cijene i lista 2026/2027',
    vipFrom: (n) => `VIP stolovi od ${n}€`,
    open77: 'Otvoreno 7/7 (19:30-05:00)',
    sanSiro150m: '150m od stadiona San Siro',
    skyline20F: 'Panoramski rooftop na 20. spratu',
    guestlistAndVip: 'Rezervacija VIP stolova, dress code i lista gostiju',
    whatsappCta: 'WhatsApp Concierge +39 351 912 7047.',
  },
  mk: {
    city: 'Милано',
    titlePricesVip: 'VIP маси, цени и листа 2026/2027',
    vipFrom: (n) => `VIP маси од ${n}€`,
    open77: 'Отворено 7/7 (19:30-05:00)',
    sanSiro150m: '150 м од стадионот Сан Сиро',
    skyline20F: 'Панорамски руфтоп на 20-ти кат',
    guestlistAndVip: 'Резервација на VIP маси, пијалаци, дрес-код и листа',
    whatsappCta: 'WhatsApp Консиерж +39 351 912 7047.',
  },
};

/** Canonical bare/official SERP brand names starting at index 0 across all 35 languages */
export const OFFICIAL_SERP_NAME_BY_ID: Readonly<Record<string, string>> = {
  'v-justme': 'Just Me Milano',
  'v-pineta': 'Pineta Milano',
  'v-voya': 'Voya Rooftop',
  'v-repvblic': 'REPVBLIC Milano',
  'v-55milano': '55 Milano',
  'v-magazzini': 'Magazzini Generali',
  'v-bobino': 'Bobino Milano',
  'v-theclub': 'The Club Milano',
  'v-carlsbergol': 'Carlsberg Øl Milano',
  'v-tocqueville': 'Tocqueville 13',
  'v-tom': 'TOM. The Ordinary Market',
  'v-mibmilano': 'MIB Milano',
  'v-bischeri': 'I Bischeri Milano',
  'v-gate': 'Gate Milano',
  'v-pelledoca': 'Pelledoca Milano',
  'v-madison': 'Madison Milano',
  'v-aria': 'Aria Club Milano',
  'v-hollywood': 'Hollywood Milano',
  'v-11clubroom': '11Clubroom',
  'v-gattopardo': 'Il Gattopardo',
  'v-justme-garda': 'JustMe Garda Lake',
  'v-terrazza21': 'Terrazza Duomo 21',
  'v-philipps': "Philipp's Milano",
  'v-playclub': 'Play Club Milano',
  'v-church81': 'Church 81 Milano',
  'v-armani-prive': 'Armani Privé Milano',
  'v-volt': 'Volt Club Milano',
  'v-apollo': 'Apollo Club Milano',
  'v-ceresio-7': 'Ceresio 7 Milano',
  'v-alcatraz': 'Alcatraz Milano',
  'v-fabrique': 'Fabrique Milano',
  'v-amnesia': 'Amnesia Milano',
  'v-dock22': 'Dock 22 Milano',
  'v-loolapaloosa': 'Loolapaloosa Milano',
  'v-super-club-milano': 'Super Club Milano',
  'v-radio-rooftop-bar-milano': 'Radio Rooftop Bar Milano',
  'v-the-roof-milano': 'The Roof Milano',
  'v-terrazza-aperol-milano': 'Terrazza Aperol Milano',
  'v-terrazza-gallia-milano': 'Terrazza Gallia Milano',
  'v-the-dome-milano': 'The Dome Milano',
  // PRODUZIONE-A:serp START
  'v-agriturismo-dolce-luna-milano': 'Agriturismo Dolce Luna Milano',
  'v-albergo-terminus-como': 'Albergo Terminus Como',
  'v-apophis-club-milano': 'Apophis Club Milano',
  'v-arco-della-pace-milano': 'Arco della Pace Milano',
  'v-backdoor43-milano': 'Backdoor 43 Milano',
  'v-chalet-dei-rododendri-bormio': 'Chalet dei Rododendri Bormio 2000',
  'v-base-milano': 'BASE Milano Tortona',
  'v-navigami-navigli-milano': 'Navigami Battello Navigli Milano',
  'v-biko-milano': 'Circolo ARCI Biko Milano',
  'v-black-hole-milano': 'Black Hole Milano',
  'v-bloom-mezzago': 'Bloom Mezzago',
  'v-blue-note-milano': 'Blue Note Milano',
  'v-bobadilla-dalmine': 'Bobadilla Dalmine',
  'v-bolgia-osio-sopra': 'Bolgia Osio Sopra Bergamo',
  'v-residence-le-orchidee-bormio': 'Residence Le Orchidee Bormio',
  'v-caciara-milano': 'Caciara Milano',
  'v-carroponte-sesto': 'Carro Social Club Carroponte Sesto San Giovanni',
  'v-cascina-corten-milano': 'Cascina Corten Milano',
  'v-castello-di-malpaga': 'Castello di Malpaga Cavernago',
  'v-castello-sforzesco-milano': 'Castello Sforzesco Milano',
  'v-ciq-milano': 'CIQ Milano Cascina Casottello',
  'v-circus-beatclub-brescia': 'Circus Beat Club Brescia',
  'v-coco-beach-lonato': 'Coco Beach Club Lonato del Garda',
  'v-cost-milano': 'Cost Disco Restaurant Milano',
  'v-darsena-navigli-milano': 'Darsena Navigli Milano',
  'v-frezza-milano': 'Frezza Milano Cucina Romana',
  'v-principe-di-savoia-milano': 'Hotel Principe di Savoia Milano',
  'v-il-fortino-milano': 'Il Fortino Milano',
  'v-il-marchese-milano': 'Il Marchese Milano Osteria e Amaro Bar',
  'v-jazz-cafe-milano': 'Jazz Cafè Milano Corso Sempione',
  'v-juliette-cremona': 'Juliette Club Cremona',
  'v-live-club-trezzo': 'Live Music Club Trezzo sull’Adda',
  'v-kosmo-livigno': 'Kosmo Taste the Mountain Livigno',
  'v-orsa-maggiore-lecco': 'Orsa Maggiore Disco Club Lecco',
  'v-piazza-gae-aulenti-milano': 'Piazza Gae Aulenti Milano',
  'v-sheraton-milan-san-siro': 'Sheraton Milan San Siro',
  'v-villa-fenaroli-rezzato': 'Villa Fenaroli Palace Hotel Rezzato',
  // PRODUZIONE-A:serp END
  'v-teatro-alla-scala-milano': 'Teatro alla Scala',
  'v-teatro-manzoni-milano': 'Teatro Manzoni',
  'v-teatro-carcano-milano': 'Teatro Carcano',
  'v-zelig-cabaret-milano': 'Area Zelig',
  'v-qc-terme-milano': 'QC Terme Milano',
  'v-the-beach-milano': 'The Beach Milano',
  'v-stk-milan': 'STK Milan',
  'v-atmosfera-tram-ristorante-milano': 'ATMosfera',
  'v-camparino-in-galleria-milano': 'Camparino in Galleria',
  'v-serendepico-milano': 'Serendepico Milano',
  'v-santeria-toscana-31-milano': 'Santeria Toscana 31',
  'v-stopesce-agrate-brianza': 'StoPesce Agrate Brianza',
  'v-palace-grand-hotel-varese': 'Palace Grand Hotel Varese',
  'v-palace-hotel-como': 'Palace Hotel Como',
  'v-super-g-cortina': 'Super G Cortina',
  'v-super-g-campiglio': 'Super G Campiglio',
  'v-super-g-cervinia': 'Super G Cervinia',
  'v-zangola-campiglio': 'Zangola Madonna di Campiglio',
  'v-qc-terme-san-pellegrino': 'QC Terme San Pellegrino',
  'v-rocket-club-milano': 'Rocket Milano',
  'v-shed-club-busto-arsizio': 'Shed Club Busto Arsizio',
  'v-terme-di-sirmione': 'Terme di Sirmione',
  'v-nidaba-theatre-milano': 'Nidaba Theatre',
  'v-zoo-club-cinisello-balsamo': 'Zoo Club Cinisello Balsamo',
  'v-piazza-duomo-milano': 'Piazza del Duomo Milano',
  'v-piazza-cavour-como': 'Piazza Cavour Como',
  'v-piazza-loggia-brescia': 'Piazza della Loggia Brescia',
  'v-piazza-vittorio-veneto-bergamo': 'Piazza Vittorio Veneto Bergamo',
  'v-piazza-sordello-mantova': 'Piazza Sordello Mantova',
  'v-piazza-varese': 'Piazza Monte Grappa Varese',
  'v-piazza-pavia': 'Piazza della Vittoria Pavia',
  'v-piazza-cremona': 'Piazza del Comune Cremona',
  'v-piazza-lecco': 'Piazza Cermenati Lecco',
  'v-piazza-sondrio': 'Piazza Garibaldi Sondrio',
  'v-piazza-lodi': 'Piazza della Vittoria Lodi',
  'v-1930-milano': '1930 Cocktail Bar Milano',
  'v-charlie-disco-club-aprica': 'Charlie Disco Club Aprica',
  'v-mood-live-segrate': 'Mood Live Segrate',
  'v-le-rotonde-garlasco': 'Le Rotonde Garlasco',
  'v-masada-milano': 'Masada Milano',
  'v-mascara-mantova': 'Mascara Mantova',
  'v-molto-club-carate-brianza': 'Molto Club Carate Brianza',
  'v-movie-club-desio': 'Movie Club Desio',
  'v-nepentha-milano': 'Nepentha Club Milano',
  'v-noir-club-lissone': 'Noir Club Lissone',
  'v-old-fashion-milano': 'Old Fashion Milano',
  'v-oneway-club-sesto-san-giovanni': 'Oneway Club Sesto San Giovanni',
  'v-piperita-milano': 'Piperita Milano',
  'v-q-club-milano': 'Q Club Milano',
  'v-qc-terme-bormio-bagni-nuovi': 'QC Terme Bormio Bagni Nuovi',
  'v-qc-terme-bormio-bagni-vecchi': 'QC Terme Bormio Bagni Vecchi',
  'v-rotonda-della-besana-milano': 'Rotonda della Besana',
  'v-spirit-de-milan': 'Spirit de Milan',
  'v-tambourine-seregno': 'Tambourine Seregno',
  'v-tempio-del-futuro-perduto-milano': 'Tempio del Futuro Perduto',
  'v-the-box-courmayeur': 'The Box Courmayeur',
  'v-tunnel-club-milano': 'Tunnel Club Milano',
  'v-new-york-lounge-milano': 'New York Lounge Milano',
  'v-sali-milano': 'Attico Tobago Milano',
  'v-sio-cafe-milano': 'Sio Cafe Milano',
  'v-the-sanctuary-milano': 'The Sanctuary Milano',
  'v-ristorante-torre-milano': 'Ristorante Torre Milano',
  'v-innocenti-evasioni-terrazza-triennale': 'Terrazza Triennale Milano',
  'v-setai-bergamo': 'Setai Club Bergamo',
  'v-capogiro-bergamo': 'Capogiro Bergamo',
  'v-tiky-klub-bergamo': 'Tiky Klub Bergamo',
  'v-zero-club-bergamo': 'Zero Club Bergamo',
  'v-qi-clubbing-brescia': 'Qi Clubbing Brescia',
  'v-number-one-brescia': 'Number One Brescia',
  'v-vita-prive-brescia': 'VITA Privé Brescia',
  'v-hype-club-bergamo': 'Hype Club Bergamo',
};

/** Confirmed minimum VIP table spend (EUR) strictly for managed/verified venues in clubContent */
const CONFIRMED_MIN_VIP_EUR: Readonly<Record<string, number>> = {
  'v-justme': 320,
  'v-voya': 250,
  'v-pineta': 300,
  'v-aria': 250,
  'v-playclub': 300,
  'v-55milano': 250,
  'v-repvblic': 250,
  'v-11clubroom': 300,
  'v-church81': 200,
  'v-mibmilano': 250,
  'v-gattopardo': 300,
  'v-terrazza21': 250,
  'v-theclub': 250,
  'v-magazzini': 300,
  'v-bobino': 200,
  'v-tocqueville': 300,
  'v-hollywood': 300,
  'v-carlsbergol': 200,
  'v-tom': 250,
  'v-bischeri': 250,
  'v-gate': 250,
  'v-pelledoca': 200,
  'v-madison': 250,
  'v-justme-garda': 300,
};

export const FLAGSHIP_TITLES_EN_IT: Readonly<Record<string, { en: string; it: string }>> = {
  'v-justme': {
    en: 'Just Me Milan (ex Just Cavalli): Club Nights & Table Prices',
    it: 'Just Me Milano (ex Just Cavalli): Prezzi, Tavoli VIP e 7/7',
  },
  'v-voya': {
    en: 'Voya Rooftop Milan: 20th Floor Skyline, Menu & VIP Tables',
    it: 'Voya Rooftop Milano: menù, prezzi e aperitivo al 20° piano',
  },
  'v-pineta': {
    en: 'Pineta Milan: Singing Dinner, Aperitivo, Events & VIP Tables',
    it: 'Pineta Milano, discoteca in Via Messina: serate e prezzi',
  },
  'v-aria': {
    en: 'Aria Club Milan: 150m San Siro Afterparty & VIP Tables',
    it: 'Aria Club Milano a San Siro: Capodanno 2027 e tavoli VIP',
  },
  'v-playclub': {
    en: 'Play Club Milan: Hip-Hop, Afrobeats & VIP Tables Corso Como',
    it: 'Play Club Milano: Hip-Hop, Afrobeats e Tavoli VIP Corso Como',
  },
  'v-55milano': {
    en: '55 Milano: Singing Dinner, XXL Apericena & VIP Tables',
    it: '55 Milano: Cena Cantata, Apericena XL e Tavoli VIP Sempione',
  },
  'v-repvblic': {
    en: 'REPVBLIC Milan: Dirty Monday, House Nights & VIP Tables',
    it: 'REPVBLIC Milano: Dirty Monday, House e Tavoli VIP Repubblica',
  },
  'v-11clubroom': {
    en: '11Clubroom Milan: Corso Como Urban Nights & VIP Tables',
    it: '11Clubroom Milano: Serate Urban Corso Como e Tavoli VIP',
  },
  'v-church81': {
    en: 'Church 81 Milan: Navigli Club, Bottle Prices & Guestlist',
    it: 'Church 81 Milano: discoteca ai Navigli, dinner show e prezzi',
  },
  'v-mibmilano': {
    en: 'MIB Milan Piazza Affari: Dinner Show, Events & VIP Tables',
    it: 'MIB Milano, Via Gaetano Negri 10: cena cantata e prezzi',
  },
  'v-gattopardo': {
    en: 'Il Gattopardo Milan: Entry Prices, Dress Code & VIP Tables',
    it: 'Il Gattopardo Milano: Prezzi Entrata, Dress Code e Tavoli',
  },
  'v-terrazza21': {
    en: 'Terrazza Duomo 21 Milan: Piazza Duomo Aperitivo & DJ Sets',
    it: 'Terrazza Duomo 21 Milano: Aperitivo Vista Duomo e Tavoli',
  },
  'v-magazzini': {
    en: 'Magazzini Generali Milan: Techno, Live Shows & VIP Balcony',
    it: 'Magazzini Generali Milano: serate di {month} e prezzi',
  },
  'v-armani-prive': {
    en: 'Armani Privé Milan: Dress Code, VIP Tables & Hours 2026/27',
    it: 'Armani Privé Milano: discoteca, prezzi tavoli e ingresso',
  },
  'v-volt': {
    en: 'Volt Club Milan: Techno Nights, Lineup, Entry & Table Prices',
    it: 'Volt Club Milano: Melodic Techno, Lineup e Tavoli VIP',
  },
  'v-hollywood': {
    en: 'Hollywood Milan: Corso Como Club, Guestlist & VIP Tables',
    it: 'Hollywood Milano: Club Corso Como, Lista e Tavoli VIP',
  },
  'v-apollo': {
    en: 'Apollo Club Milan: Navigli Electronic Nights & Cocktails',
    it: 'Apollo Club Milano: Serate Elettroniche e Cocktail Navigli',
  },
  'v-ceresio-7': {
    en: 'Ceresio 7 Milan: Twin Pool Rooftop, Aperitivo & Booking',
    it: 'Ceresio 7 Milano: Rooftop Piscine, Aperitivo e Prenotazioni',
  },
  'v-theclub': {
    en: 'The Club Milan (Brera): Events, Prices, Guestlist & VIP',
    it: 'The Club Milano (Brera): Serate, Prezzi, Lista e Tavoli VIP',
  },
  'v-philipps': {
    en: "Philipp's Milan (Philipp Plein Hotel): Dinner Show & Club",
    it: "Philipp's Milano (Philipp Plein): Dinner Show, Club e VIP",
  },
  'v-tocqueville': {
    en: 'Tocqueville 13 Milan: Corso Como Dinner Show & VIP Tables',
    it: 'Tocqueville 13 Milano: prezzi, tavoli e serate di {month}',
  },
  'v-alcatraz': {
    en: 'Alcatraz Milan: Club & Concerts, 3,000 Capacity, VIP Tables',
    it: 'Alcatraz Milano: discoteca e concerti in Via Valtellina',
  },
  'v-fabrique': {
    en: 'Fabrique Milan: Concerts & Club Nights, 3,000 Capacity',
    it: 'Fabrique Milano: capienza 3.000 posti, serate di {month}',
  },
  'v-amnesia': {
    en: 'Amnesia Milan: Tech-House & Techno Club, Tickets & Privé',
    it: 'Amnesia Milano: discoteca techno a Forlanini, prezzi e serate',
  },
  'v-bobino': {
    en: 'Bobino Milan (Navigli): Club Nights, Aperitivo & Tables',
    it: 'Bobino Milano: Aperitivo Navigli, Giardino, DJ Set e Tavoli',
  },
  'v-dock22': {
    en: 'Dock 22 Milan: Navigli Electronic Showcases & Event Guide',
    it: 'Dock 22 Milano: Showcase Elettronici Navigli, Eventi e Tavoli',
  },
  'v-loolapaloosa': {
    en: 'Loolapaloosa Milan: Corso Como Party Bar, Hours & Tables',
    it: 'Loolapaloosa Milano: Party Bar Corso Como, Orari e Tavoli',
  },
  'v-super-club-milano': {
    en: 'Super Club Milan: Via Tortona Void Sound, Events & Tables',
    it: 'Super Club Milano: Club Via Tortona, Impianto Void ed Eventi',
  },
  'v-radio-rooftop-bar-milano': {
    en: 'Radio Rooftop Bar Milan: 10th Floor Aperitivo & Skyline',
    it: 'Radio Rooftop Bar Milano, Via Marco Polo 18: prezzi',
  },
  'v-the-roof-milano': {
    en: 'The Roof Milan: Missori Panoramic Terrace, Dinner & Drinks',
    it: 'The Roof Milano: Terrazza Missori Vista Duomo, Cena e Drink',
  },
  'v-terrazza-aperol-milano': {
    en: 'Terrazza Aperol Milan: Duomo Balcony Spritz, Hours & Guide',
    it: 'Terrazza Aperol Milano: prezzi, prenotazione, vista Duomo',
  },
  'v-terrazza-gallia-milano': {
    en: 'Terrazza Gallia Milan: 7th Floor Luxury Bar & Restaurant',
    it: 'Terrazza Gallia Milano: 7° Piano Cocktail Bar e Ristorante',
  },
  'v-the-dome-milano': {
    en: 'The Dome Milan: 7th Floor Rooftop Facing the Duomo Spires',
    it: 'The Dome Milano: Rooftop al 7° Piano Fronte Duomo',
  },
  // PRODUZIONE-A:titoli START
  'v-agriturismo-dolce-luna-milano': {
    en: 'Agriturismo Dolce Luna Milano: Organic Farm near San Siro | Nightlife Milan',
    it: 'Agriturismo Dolce Luna Milano: tenuta biologica vicino a San Siro | Nightlife Milan',
  },
  'v-albergo-terminus-como': {
    en: 'Albergo Terminus Como: Bar delle Terme on the Lakefront | Nightlife Milan',
    it: 'Albergo Terminus Como: Bar delle Terme sul lungolago | Nightlife Milan',
  },
  'v-apophis-club-milano': {
    en: 'Apophis Club Milano: Members Club with an LED Ceiling | Nightlife Milan',
    it: 'Apophis Club Milano: club per soci con il soffitto a LED | Nightlife Milan',
  },
  'v-arco-della-pace-milano': {
    en: 'Arco della Pace Milan: the Arch on Piazza Sempione | Nightlife Milan',
    it: 'Arco della Pace Milano: l’arco di Piazza Sempione | Nightlife Milan',
  },
  'v-backdoor43-milano': {
    en: 'Backdoor 43 Milano: Tiny Cocktail Bar on the Naviglio Grande | Nightlife Milan',
    it: 'Backdoor 43 Milano: il minuscolo cocktail bar sul Naviglio Grande | Nightlife Milan',
  },
  'v-chalet-dei-rododendri-bormio': {
    en: 'Chalet dei Rododendri Bormio 2000: Dinner by Snowmobile | Nightlife Milan',
    it: 'Chalet dei Rododendri Bormio 2000: cena in motoslitta | Nightlife Milan',
  },
  'v-base-milano': {
    en: 'BASE Milano: Former Ansaldo Factory in the Tortona District | Nightlife Milan',
    it: 'BASE Milano: l’ex Ansaldo nel distretto Tortona | Nightlife Milan',
  },
  'v-navigami-navigli-milano': {
    en: 'Navigami Milan: Boat Tours on the Navigli and the Darsena | Nightlife Milan',
    it: 'Navigami Milano: giri in barca sui Navigli e in Darsena | Nightlife Milan',
  },
  'v-biko-milano': {
    en: 'Biko Milano: ARCI Club for Concerts and Club Nights | Nightlife Milan',
    it: 'Biko Milano: circolo ARCI di concerti e serate | Nightlife Milan',
  },
  'v-black-hole-milano': {
    en: 'Black Hole Milano: Seven Rooms and a Garden in Viale Umbria | Nightlife Milan',
    it: 'Black Hole Milano: sette sale e un giardino in Viale Umbria | Nightlife Milan',
  },
  'v-bloom-mezzago': {
    en: 'Bloom Mezzago: Historic Live Club in Brianza | Nightlife Milan',
    it: 'Bloom Mezzago: lo storico live club della Brianza | Nightlife Milan',
  },
  'v-blue-note-milano': {
    en: 'Blue Note Milano: Jazz Club and Dinner Concerts in Isola | Nightlife Milan',
    it: "Blue Note Milano all'Isola: concerti jazz e prenotazioni",
  },
  'v-bobadilla-dalmine': {
    en: 'Bobadilla Dalmine: Restaurant and Club near Bergamo | Nightlife Milan',
    it: 'Bobadilla Dalmine: ristorante e club vicino a Bergamo | Nightlife Milan',
  },
  'v-bolgia-osio-sopra': {
    en: 'Bolgia Osio Sopra: Techno and House Club near Bergamo | Nightlife Milan',
    it: 'Bolgia Osio Sopra: club techno e house vicino a Bergamo | Nightlife Milan',
  },
  'v-residence-le-orchidee-bormio': {
    en: 'Residence Le Orchidee Bormio: Apartments in Valdisotto | Nightlife Milan',
    it: 'Residence Le Orchidee Bormio: appartamenti a Valdisotto | Nightlife Milan',
  },
  'v-caciara-milano': {
    en: 'Caciara Milano: Restaurant with Karaoke in Via Tadino | Nightlife Milan',
    it: 'Caciara Milano: ristorante con karaoke in Via Tadino | Nightlife Milan',
  },
  'v-carroponte-sesto': {
    en: 'Carro Social Club Sesto San Giovanni: Indoor Venue at Carroponte | Nightlife Milan',
    it: 'Carro Social Club Sesto San Giovanni: il locale coperto del Carroponte | Nightlife Milan',
  },
  'v-cascina-corten-milano': {
    en: 'Cascina Corten Milano: Restaurant and Pizzeria in Cascina Merlata | Nightlife Milan',
    it: 'Cascina Corten Milano: ristorante e pizzeria a Cascina Merlata | Nightlife Milan',
  },
  'v-castello-di-malpaga': {
    en: 'Castello di Malpaga: Colleoni’s Castle near Bergamo | Nightlife Milan',
    it: 'Castello di Malpaga: il castello del Colleoni vicino a Bergamo | Nightlife Milan',
  },
  'v-castello-sforzesco-milano': {
    en: 'Castello Sforzesco Milan: Piazza Castello and Parco Sempione | Nightlife Milan',
    it: 'Castello Sforzesco Milano: Piazza Castello e Parco Sempione | Nightlife Milan',
  },
  'v-ciq-milano': {
    en: 'C.I.Q. Milano: Cultural Centre in Cascina Casottello, Corvetto | Nightlife Milan',
    it: 'C.I.Q. Milano: centro culturale nella Cascina Casottello a Corvetto | Nightlife Milan',
  },
  'v-circus-beatclub-brescia': {
    en: 'Circus Beat Club Brescia: Dance Club in Via Dalmazia | Nightlife Milan',
    it: 'Circus Beat Club Brescia: il club di Via Dalmazia | Nightlife Milan',
  },
  'v-coco-beach-lonato': {
    en: 'Coco Beach Club Lonato: Club, Terrace and Beach on Lake Garda | Nightlife Milan',
    it: 'Coco Beach Club Lonato: club, terrazza e spiaggia sul Garda | Nightlife Milan',
  },
  'v-cost-milano': {
    en: 'Cost Milano: Disco Restaurant in Via Tito Speri | Nightlife Milan',
    it: 'Cost Milano: disco restaurant in Via Tito Speri | Nightlife Milan',
  },
  'v-darsena-navigli-milano': {
    en: 'Darsena and Navigli Milan: the Old Port and the Canals | Nightlife Milan',
    it: 'Darsena e Navigli Milano: la vecchia darsena e i canali | Nightlife Milan',
  },
  'v-frezza-milano': {
    en: 'Frezza Milano: Roman Trattoria in Via Sirtori | Nightlife Milan',
    it: 'Frezza Milano: trattoria romana in Via Sirtori | Nightlife Milan',
  },
  'v-principe-di-savoia-milano': {
    en: 'Hotel Principe di Savoia Milan: Acanto, Principe Bar & Club 10 | Nightlife Milan',
    it: 'Hotel Principe di Savoia Milano: Acanto, Principe Bar e Club 10 | Nightlife Milan',
  },
  'v-il-fortino-milano': {
    en: 'Il Fortino Milano: Milanese Bistro in Viale Bligny | Nightlife Milan',
    it: 'Il Fortino Milano: bistrot milanese in Viale Bligny | Nightlife Milan',
  },
  'v-il-marchese-milano': {
    en: 'Il Marchese Milano: Roman Osteria and Amaro Bar | Nightlife Milan',
    it: 'Il Marchese Milano: osteria romana e amaro bar | Nightlife Milan',
  },
  'v-jazz-cafe-milano': {
    en: 'Jazz Cafè Milano: Dinner and Club in Corso Sempione | Nightlife Milan',
    it: 'Jazz Cafè Milano: cena e club in Corso Sempione | Nightlife Milan',
  },
  'v-juliette-cremona': {
    en: 'Juliette Cremona: Club and Restaurant in Via Mantova | Nightlife Milan',
    it: 'Juliette Cremona: discoteca e ristorante, serate',
  },
  'v-live-club-trezzo': {
    en: 'Live Music Club Trezzo sull’Adda: Concerts and Parties | Nightlife Milan',
    it: 'Live Music Club Trezzo sull’Adda: concerti e feste | Nightlife Milan',
  },
  'v-kosmo-livigno': {
    en: 'Kosmo Livigno: Restaurant at the Mottolino Gondola | Nightlife Milan',
    it: 'Kosmo Livigno: ristorante alla cabinovia del Mottolino | Nightlife Milan',
  },
  'v-orsa-maggiore-lecco': {
    en: 'Orsa Maggiore Lecco: Disco and Lake Restaurant | Nightlife Milan',
    it: 'Orsa Maggiore Lecco: discoteca e ristorante sul lago | Nightlife Milan',
  },
  'v-piazza-gae-aulenti-milano': {
    en: 'Piazza Gae Aulenti Milan: Porta Nuova Square and Fountains | Nightlife Milan',
    it: 'Piazza Gae Aulenti Milano: la piazza di Porta Nuova e le fontane | Nightlife Milan',
  },
  'v-sheraton-milan-san-siro': {
    en: 'Sheraton Milan San Siro: El Patio del Gaucho, Magnolia Hall & Pool Bar | Nightlife Milan',
    it: 'Sheraton Milan San Siro: El Patio del Gaucho, sala Magnolia e bar piscina | Nightlife Milan',
  },
  'v-villa-fenaroli-rezzato': {
    en: 'Villa Fenaroli Rezzato: Dinner in an 18th-Century Villa | Nightlife Milan',
    it: 'Villa Fenaroli Rezzato: cena in una villa del Settecento | Nightlife Milan',
  },
  // PRODUZIONE-A:titoli END
  'v-teatro-alla-scala-milano': {
    en: 'Teatro alla Scala Milan: Opera House on Piazza della Scala',
    it: 'Teatro alla Scala Milano: Teatro d’Opera in Piazza della Scala',
  },
  'v-teatro-manzoni-milano': {
    en: 'Teatro Manzoni Milan: Comedy Theatre in Via Manzoni 42',
    it: 'Teatro Manzoni Milano, Via Manzoni 42: prezzi e posti',
  },
  'v-teatro-carcano-milano': {
    en: 'Teatro Carcano Milan: Historic Theatre in Porta Romana',
    it: 'Teatro Carcano Milano: Teatro Storico a Porta Romana',
  },
  'v-zelig-cabaret-milano': {
    en: 'Area Zelig Milan: the Cabaret Where Zelig Was Born',
    it: 'Zelig Milano (Area Zelig): cabaret e spettacoli',
  },
  'v-qc-terme-milano': {
    en: 'QC Terme Milan: City Spa by the Spanish Walls',
    it: 'QC Terme Milano: Spa in Città sulle Mura Spagnole',
  },
  'v-the-beach-milano': {
    en: 'The Beach Milan: Club, Dinner Show and Garden in Ortica',
    it: 'The Beach Milano: Club, Cena Spettacolo e Giardino',
  },
  'v-stk-milan': {
    en: 'STK Milan: Steakhouse and Lounge in Piazza della Repubblica',
    it: 'STK Milano: Steakhouse e Lounge in Piazza della Repubblica',
  },
  'v-atmosfera-tram-ristorante-milano': {
    en: 'ATMosfera Milan: Dinner on a 1920s Vintage Tram',
    it: 'ATMosfera Milano: Cena sul Tram Storico degli Anni Venti',
  },
  'v-camparino-in-galleria-milano': {
    en: 'Camparino in Galleria Milan: Historic Bar Facing the Duomo',
    it: 'Camparino in Galleria Milano: Bar Storico Fronte Duomo',
  },
  'v-serendepico-milano': {
    en: 'Serendepico Milan: Restaurant Facing the Castello Sforzesco',
    it: 'Serendepico Milano: Ristorante davanti al Castello Sforzesco',
  },
  'v-santeria-toscana-31-milano': {
    en: 'Santeria Toscana 31 Milan: Concerts, Bar and Restaurant',
    it: 'Santeria Toscana 31 Milano: Concerti, Bar e Ristorante',
  },
  'v-stopesce-agrate-brianza': {
    en: 'StoPesce Agrate Brianza: Fish Counter with a Kitchen',
    it: 'StoPesce Agrate Brianza: Pescheria con Cucina e Brace',
  },
  'v-palace-grand-hotel-varese': {
    en: 'Palace Grand Hotel Varese: 1913 Art Nouveau Hotel',
    it: 'Palace Grand Hotel Varese: Hotel Liberty sul Colle Campigli',
  },
  'v-palace-hotel-como': {
    en: 'Palace Hotel Como: Lakefront Hotel on Lungo Lario Trieste',
    it: 'Palace Hotel Como: Hotel sul Lungolago con Ristorante',
  },
  'v-super-g-cortina': {
    en: 'Super G Cortina: Faloria Mountain Club in the Dolomites',
    it: 'Super G Cortina: come arrivare (funivia Faloria) e Capodanno',
  },
  'v-super-g-campiglio': {
    en: 'Super G Campiglio: Après-Ski Arena in the Piana di Nambino',
    it: 'Super G Campiglio: Après-Ski nella Piana di Nambino',
  },
  'v-super-g-cervinia': {
    en: 'Super G Cervinia: Après-Ski at 2,450 m under the Matterhorn',
    it: 'Super G Cervinia: Après-Ski a 2.450 m sotto il Cervino',
  },
  'v-zangola-campiglio': {
    en: 'Zangola Madonna di Campiglio: Dinner, DJ Sets and Live Music',
    it: 'Zangola Madonna di Campiglio: Cena, DJ Set e Musica Live',
  },
  'v-qc-terme-san-pellegrino': {
    en: 'QC Terme San Pellegrino: Spa in an Art Nouveau Palace',
    it: 'QC Terme San Pellegrino: Spa in un Palazzo Liberty',
  },
  'v-rocket-club-milano': {
    en: 'Rocket Milan: Club on the Naviglio Grande',
    it: 'Rocket Milano: Club sul Naviglio Grande',
  },
  'v-shed-club-busto-arsizio': {
    en: 'Shed Club Busto Arsizio: Club, Lounge and Restaurant',
    it: 'Shed Club Busto Arsizio: Discoteca, Lounge e Ristorante',
  },
  'v-terme-di-sirmione': {
    en: 'Terme di Sirmione: Thermal Spa and Lake Garda Infinity Pool',
    it: 'Terme di Sirmione: Spa Termale con Infinity Pool sul Garda',
  },
  'v-nidaba-theatre-milano': {
    en: 'Nidaba Theatre Milan: Live Music in the Navigli Since 1996',
    it: 'Nidaba Theatre Milano: Musica dal Vivo ai Navigli dal 1996',
  },
  'v-zoo-club-cinisello-balsamo': {
    en: 'Zoo Club Cinisello Balsamo: Latin Dance Club',
    it: 'Zoo Club Cinisello Balsamo: discoteca latina, serate e prezzi',
  },
  'v-piazza-duomo-milano': {
    en: 'Piazza del Duomo, Milan: the Square on New Year’s Eve',
    it: 'Piazza del Duomo, Milano: la Piazza a Capodanno',
  },
  'v-piazza-cavour-como': {
    en: 'Piazza Cavour, Como: the Lakefront Square',
    it: 'Piazza Cavour, Como: la Piazza sul Lago',
  },
  'v-piazza-loggia-brescia': {
    en: 'Piazza della Loggia, Brescia: the Renaissance Square',
    it: 'Piazza della Loggia, Brescia: la Piazza del Rinascimento',
  },
  'v-piazza-vittorio-veneto-bergamo': {
    en: 'Piazza Vittorio Veneto, Bergamo: the Lower Town Square',
    it: 'Piazza Vittorio Veneto, Bergamo: la Piazza di Città Bassa',
  },
  'v-piazza-sordello-mantova': {
    en: 'Piazza Sordello, Mantua: the Square of the Gonzaga',
    it: 'Piazza Sordello, Mantova: la Piazza dei Gonzaga',
  },
  'v-piazza-varese': {
    en: 'Piazza Monte Grappa, Varese: the Civic Tower Square',
    it: 'Piazza Monte Grappa, Varese: la Piazza della Torre',
  },
  'v-piazza-pavia': {
    en: 'Piazza della Vittoria, Pavia: the Old Town Square',
    it: 'Piazza della Vittoria, Pavia: la Piazza del Centro',
  },
  'v-piazza-cremona': {
    en: 'Piazza del Comune, Cremona: the Torrazzo Square',
    it: 'Piazza del Comune, Cremona: la Piazza del Torrazzo',
  },
  'v-piazza-lecco': {
    en: 'Piazza Cermenati, Lecco: the Lakefront Square',
    it: 'Piazza Cermenati, Lecco: la Piazza sul Lago',
  },
  'v-piazza-sondrio': {
    en: 'Piazza Garibaldi, Sondrio: the Town Square',
    it: 'Piazza Garibaldi, Sondrio: la Piazza Centrale',
  },
  'v-piazza-lodi': {
    en: 'Piazza della Vittoria, Lodi: the Arcaded Square',
    it: 'Piazza della Vittoria, Lodi: la Piazza dei Portici',
  },
  'v-1930-milano': {
    en: '1930 Milan: Members-Only Speakeasy of the Farmily Group',
    it: '1930 Milano: Speakeasy per Soci del Gruppo Farmily',
  },
  'v-charlie-disco-club-aprica': {
    en: 'Charlie Disco Club Aprica: The Resort’s Only Nightclub',
    it: 'Charlie Disco Club Aprica: l’Unica Discoteca di Aprica',
  },
  'v-mood-live-segrate': {
    en: 'Mood Live Segrate: Live Music and Club on the Idroscalo',
    it: 'Mood Live Segrate: Musica Live e Club sull’Idroscalo',
  },
  'v-le-rotonde-garlasco': {
    en: 'Le Rotonde Garlasco: Club Complex with Pools and Fountains',
    it: 'Le Rotonde Garlasco: Discoteca con Piscine e Fontane',
  },
  'v-masada-milano': {
    en: 'Masada Milan: Members’ Club in Viale Espinasse',
    it: 'Masada Milano: Circolo per Soci in Viale Espinasse',
  },
  'v-mascara-mantova': {
    en: 'Mascara Mantova: Multi-Room Club with Restaurant',
    it: 'Mascara Mantova: discoteca stasera, orari e Capodanno 2027',
  },
  'v-molto-club-carate-brianza': {
    en: 'Molto Club Carate Brianza: Summer Club and Restaurant',
    it: 'Molto Club Carate Brianza: Club Estivo e Ristorante',
  },
  'v-movie-club-desio': {
    en: 'Movie Club Desio: Two-Floor Club with Privé',
    it: 'Movie Club Desio: Discoteca su Due Piani con Privé',
  },
  'v-nepentha-milano': {
    en: 'Nepentha Milan: Dinner Club near the Duomo since 1969',
    it: 'Nepentha Milano: Dinner Club vicino al Duomo dal 1969',
  },
  'v-noir-club-lissone': {
    en: 'Noir Club Lissone: Club and Restaurant in Brianza',
    it: 'Noir Club Lissone: discoteca e ristorante, dove si trova',
  },
  'v-old-fashion-milano': {
    en: 'Old Fashion Milan: Historic Club of Parco Sempione',
    it: 'Old Fashion Milano: lo Storico Club del Parco Sempione',
  },
  'v-oneway-club-sesto-san-giovanni': {
    en: 'Oneway Club Sesto San Giovanni: Gay Disco since 1980',
    it: 'Oneway Club Sesto San Giovanni: Discoteca Gay dal 1980',
  },
  'v-piperita-milano': {
    en: 'Piperita Milan: 1970s Restaurant and Cocktail Bar',
    it: 'Piperita Milano: Ristorante e Cocktail Bar Anni ’70',
  },
  'v-q-club-milano': {
    en: 'Q Club Milan: Event Nights in Via Padova, NoLo',
    it: 'Q Club Milano: Serate Evento in Via Padova a NoLo',
  },
  'v-qc-terme-bormio-bagni-nuovi': {
    en: 'QC Terme Bagni Nuovi: Art Nouveau Spa near Bormio',
    it: 'QC Terme Bagni Nuovi: Spa Liberty vicino a Bormio',
  },
  'v-qc-terme-bormio-bagni-vecchi': {
    en: 'QC Terme Bagni Vecchi: Baths in the Rock above Bormio',
    it: 'QC Terme Bagni Vecchi: Terme nella Roccia sopra Bormio',
  },
  'v-rotonda-della-besana-milano': {
    en: 'Rotonda della Besana Milan: Bistro inside the Church',
    it: 'Rotonda della Besana Milano: Bistrot nella Chiesa',
  },
  'v-spirit-de-milan': {
    en: 'Spirit de Milan: Swing and Jazz under a Circus Tent',
    it: 'Spirit de Milan: Swing e Jazz sotto un Tendone da Circo',
  },
  'v-tambourine-seregno': {
    en: 'Tambourine Seregno: ARCI Live Music Club since 2007',
    it: 'Tambourine Seregno: Circolo ARCI di Musica Live dal 2007',
  },
  'v-tempio-del-futuro-perduto-milano': {
    en: 'Tempio del Futuro Perduto Milan: Club and Culture',
    it: 'Tempio del Futuro Perduto Milano: Club e Cultura',
  },
  'v-the-box-courmayeur': {
    en: 'The Box Courmayeur: Nightclub in the Centre of Courmayeur',
    it: 'The Box Courmayeur: Discoteca in Centro a Courmayeur',
  },
  'v-tunnel-club-milano': {
    en: 'Tunnel Club Milan: Techno under the Central Station',
    it: 'Tunnel Club Milano: Techno sotto i Binari della Centrale',
  },
  'v-new-york-lounge-milano': {
    en: 'New York Lounge Milan: Lounge Bar since 1976',
    it: 'New York Lounge Milano: Lounge Bar dal 1976',
  },
  'v-sali-milano': {
    en: 'Attico Tobago Milan (ex SALI): Rooftop at Radisson Santa Sofia',
    it: 'Attico Tobago Milano: rooftop al 7° piano, foto e serate',
  },
  'v-sio-cafe-milano': {
    en: 'Sio Cafe Milan: Latin, House and Hip-Hop in Bicocca',
    it: 'Sio Cafe Milano: Latin, House e Hip-Hop in Bicocca',
  },
  'v-the-sanctuary-milano': {
    en: 'The Sanctuary Milan: Lounge and Pool Bar at Porta Genova',
    it: 'The Sanctuary Milano: Lounge a Bordo Piscina a Porta Genova',
  },
  'v-ristorante-torre-milano': {
    en: 'Ristorante Torre Milan: Fondazione Prada Panoramic Dining',
    it: 'Ristorante Torre Milano: Terrazza Fondazione Prada e Bar',
  },
  'v-innocenti-evasioni-terrazza-triennale': {
    en: 'Terrazza Triennale Milan: Parco Sempione Rooftop & Dining',
    it: 'Terrazza Triennale Milano: Ristorante Panoramico Sempione',
  },
  'v-carlsbergol': {
    en: 'Carlsberg Øl Milan: Singing Dinner, Brewery & VIP Tables',
    it: 'Carlsberg Øl Milano: Cena Cantata, Birreria e Tavoli VIP',
  },
  'v-tom': {
    en: 'TOM. The Ordinary Market Milan: Dinner, Cocktails & Club',
    it: 'TOM. The Ordinary Market Milano: Cena, Cocktail e Sound Club',
  },
  'v-bischeri': {
    en: 'I Bischeri Milan: Tuscan Singing Dinner & Navigli Party',
    it: 'I Bischeri Milano: Cena Cantata Toscana e Tavoli Navigli',
  },
  'v-gate': {
    en: 'Gate Milano (Isola): Techno & Reggaeton Nights, Tickets',
    it: 'Gate Milano: Techno, Reggaeton, Prevendite e Tavoli VIP',
  },
  'v-madison': {
    en: 'Madison Milano: Two Rooms, Privé, Tables & Urban Nights',
    it: 'Madison Milano: due sale, privé, tavoli e serate urban',
  },
  'v-pelledoca': {
    en: 'Pelledoca Milan: Singing Dinner, Music Restaurant & Club',
    it: 'Pelledoca Milano: Cena Cantata, Music Restaurant e Tavoli',
  },
  'v-justme-garda': {
    en: 'JustMe Garda Lake (Lonato): Dinner Show, Club & VIP Tables',
    it: 'JustMe Garda Lake a Lonato (Desenzano): cena show e discoteca',
  },
  'v-setai-bergamo': {
    en: 'Setai Club Bergamo (Orio al Serio): Nights, NYE & VIP Tables',
    it: 'Setai Club Bergamo (Orio al Serio): Serate, NYE e Tavoli VIP',
  },
  'v-capogiro-bergamo': {
    en: 'Capogiro Curno Bergamo: Singing Dinner, Voice Bar & 25+ Club',
    it: 'Capogiro Curno Bergamo: Cena Cantata, Voice Bar e Tavoli VIP',
  },
  'v-tiky-klub-bergamo': {
    en: 'Tiky Klub Seriate (Bergamo): House, Tech-House & VIP Tables',
    it: 'Tiky Klub Seriate (Bergamo): House, Tech-House e Tavoli VIP',
  },
  'v-zero-club-bergamo': {
    en: 'Zero Club Bergamo Center: Dual-Room Nights, NYE & VIP Tables',
    it: 'Zero Club Bergamo Centro: Doppia Sala, Serate e Tavoli VIP',
  },
  'v-qi-clubbing-brescia': {
    en: 'Qi Clubbing Franciacorta (Erbusco): Dinner Show & VIP Tables',
    it: 'Qi Clubbing Franciacorta (Erbusco BS): Cena Show e Tavoli VIP',
  },
  'v-number-one-brescia': {
    en: 'Number One Corte Franca (Brescia): Megaclub, NYE & VIP Tables',
    it: 'Number One Corte Franca (Brescia): Megaclub, Serate e Tavoli',
  },
  'v-vita-prive-brescia': {
    en: 'VITA Privé Brescia (Piazzale Arnaldo): Dinner Show, NYE & VIP',
    it: 'VITA Privé Brescia (Piazzale Arnaldo): Cena Cantata e Tavoli',
  },
  'v-hype-club-bergamo': {
    en: 'Hype Club Cortenuova (Bergamo): VIP Tables, Combos & Nights',
    it: 'Hype Club Cortenuova (Bergamo): Tavoli VIP, Combo e Serate',
  },
};


/**
 * Venue descriptions rewritten on 17 Dec 2026 from Search Console queries (28 days):
 * each answers the venue-name search with verified address, format and prices.
 * The WhatsApp CTA is appended by withWhatsApp().
 */
const CTR_DESCRIPTIONS_EN_IT: Readonly<Record<string, { en?: string; it?: string }>> = {
  'v-madison': {
    en: 'Via Giovanni da Udine 28: two rooms, a balcony over the dancefloor, a lit fountain and a privé. Aston × Circle on 26 Dec, tables from €250.',
    it: 'Via Giovanni da Udine 28: due sale, balconata, fontana e privé. Aston × Circle il 26 dicembre, donne gratis, tavoli da 250 €.',
  },
  'v-fabrique': {
    en: 'Via Gaudenzio Fantoli 9: a 3,000-capacity warehouse for concerts and electronic festivals. Upcoming nights and tables.',
    it: 'Via Gaudenzio Fantoli 9: capannone da 3.000 persone per concerti e festival elettronici. Serate in calendario e tavoli.',
  },
  'v-tocqueville': {
    it: 'Tocqueville 13, Corso Como: dinner show 50-70€, tavolo pista 350-500€, privé 700-1.200€. Serate urban e house.',
  },
  'v-pineta': {
    it: 'Pineta, Via Messina 38: aperitivo 20-25€, cena cantata da 50€, tavoli pista da 250€. Ven, sab e prefestivi.',
  },
  'v-armani-prive': {
    it: 'Armani Privé, Via Pisoni 1 sotto Nobu: club nel Quadrilatero, ingresso su selezione e dress code elegante.',
  },
  'v-magazzini': {
    it: 'Magazzini Generali, Via Pietrasanta 16: club e concerti dal 1995. Ingressi da 15€ e tavoli in balconata.',
  },
  'v-mascara-mantova': {
    it: 'Mascara, Viale della Favorita 17: più sale con DJ, orari e serate in calendario. Capodanno 2027: cenone e show 95€.',
  },
  'v-super-g-cortina': {
    it: 'Si sale con la funivia Faloria da Cortina. Capodanno 2027: cena e party 300€ con funivia andata e ritorno.',
  },
  'v-mibmilano': {
    it: 'MIB in Piazza Affari, a 300 metri dal Duomo: cena cantata Billions, giovedì urban, tavoli da 250€.',
  },
  'v-voya': {
    it: 'Voya, Viale Achille Papa 30: aperitivo 20-30€, cena panoramica da 60-70€, tavoli da 250€. Da martedì a domenica.',
  },
  'v-noir-club-lissone': {
    it: 'Noir Club & Restaurant, Via Davide Guarenti 17 a Lissone: Urbanice il venerdì, Flirt il sabato.',
  },
  'v-sali-milano': {
    it: 'Attico Tobago (ex SALI), rooftop al 7° piano del Radisson Santa Sofia: DJ il venerdì e il sabato, foto e tavoli.',
  },
  'v-radio-rooftop-bar-milano': {
    it: 'Radio Rooftop, 10° piano del ME Milan Il Duca: aperitivo e cocktail con vista su Torre Unicredit e Bosco Verticale.',
  },
  'v-juliette-cremona': {
    it: 'Juliette, Via Mantova a Cremona: club e ristorante in una cascina con travi a vista. Serate Trend e Utopia.',
  },
  'v-teatro-manzoni-milano': {
    it: 'Teatro Manzoni, Via Manzoni 42: circa 850 posti, commedia e prosa. Capodanno con Vincenzo Salemme, da 40€.',
  },
  'v-aria': {
    it: "A 150 metri dallo stadio di San Siro: d'inverno apre per eventi speciali come il Capodanno 2027. Tavoli da 200€.",
  },
  'v-church81': {
    it: "Via Enrico Pestalozzi 10, Navigli: dinner show e club. Aperitivo 15-20€, lista entro l'1, tavoli da 200€.",
  },
  'v-justme-garda': {
    it: 'Via Lavagnone 13, Lonato del Garda: cena spettacolo e club 50-90€, tavoli VIP da 300€, Capodanno 2027.',
  },
  'v-terrazza-aperol-milano': {
    it: 'Sulla Galleria Vittorio Emanuele II, davanti al Duomo: Aperol Spritz e cicchetti 18-30€ a persona.',
  },
  'v-zelig-cabaret-milano': {
    it: 'Area Zelig, Viale Monza 140: il cabaret aperto nel 1986 da cui è nato Zelig. Capodanno con spettacolo alle 22:15.',
  },
  'v-blue-note-milano': {
    it: "Via Borsieri, Isola: oltre 350 concerti l'anno tra jazz, gospel e soul. Capodanno Harlem Gospel Choir 115€.",
  },
  'v-amnesia': {
    it: 'Via Alfonso Gatto, angolo Viale Forlanini: tech-house e techno da oltre 20 anni con impianto L-Acoustics.',
  },
  'v-zoo-club-cinisello-balsamo': {
    it: 'Via Panfilo Castaldi 8, Cinisello Balsamo: 3.500 m² con musica latina in sala principale e commerciale in seconda sala.',
  },
  'v-alcatraz': {
    en: 'Via Valtellina 25: a 3,000+ capacity live arena and 3-room weekend club. Balcony VIP tables €300-€450.',
    it: 'Via Valtellina 25: arena da oltre 3.000 persone, concerti e club a 3 piste. Tavoli in balconata 250-350€.',
  },
  'v-justme': {
    en: 'Under Torre Branca in Parco Sempione, open 7 nights a week. Dancefloor tables €320-€600, Privé €800-€1,200.',
  },
  'v-bobino': {
    en: 'Piazzale Stazione Genova 4 on the Naviglio Grande: aperitivo buffet €15-€20 from 19:00, DJ nights, tables from €200.',
  },
  'v-gate': {
    en: 'Via Valtellina 21, next to Alcatraz: Latin and techno nights, Xceed tickets €15-€25, VIP tables €250-€350.',
  },
  'v-volt': {
    en: 'Via Molino delle Armi 16 by the Colonne di San Lorenzo: electronic club, entry €20-€35, tables €400-€600.',
  },
};

/** Venue ids whose it/en snippets were rewritten on 17 Dec 2026 (see CTR_DESCRIPTIONS_EN_IT). */
export const CTR_REWRITTEN_VENUE_IDS_20261217: readonly string[] = Object.keys(CTR_DESCRIPTIONS_EN_IT);

export function buildClubHighCtrTitle(venue: Venue, locale: string, localizedVenueName: string): string {
  const loc = (CLUB_SERP_35[locale as LocaleCode] ? locale : 'en') as LocaleCode;
  if ((loc === 'en' || loc === 'it') && FLAGSHIP_TITLES_EN_IT[venue.id]) {
    return seoTitle(fillSeoMonth(FLAGSHIP_TITLES_EN_IT[venue.id][loc], loc), 62);
  }
  const pack = CLUB_SERP_35[loc];
  const minVip = CONFIRMED_MIN_VIP_EUR[venue.id];
  const canonicalBrand = OFFICIAL_SERP_NAME_BY_ID[venue.id] || localizedVenueName;
  if (loc === 'en' || loc === 'it') {
    // 17 Dec 2026 rule for it/en venue pages without a hand-written title: answer the
    // venue-name search ("what's on, how much") instead of a generic "VIP tables 2026/2027".
    // Table wording only with a confirmed minimum spend; never guest-list wording here.
    const outOfMilan = isOutOfMilanVenueId(venue.id) || venue.id === 'v-justme-garda';
    const lowerBrand = canonicalBrand.toLowerCase();
    const brandHasCity = lowerBrand.includes('milan') || lowerBrand.includes(pack.city.toLowerCase());
    const brandHead = outOfMilan || brandHasCity ? canonicalBrand : `${canonicalBrand} ${pack.city}`;
    const tail = loc === 'it'
      ? minVip ? `serate di {month} e tavoli da ${minVip}€` : 'serate di {month}, orari e prezzi'
      : minVip ? `{month} Nights & Tables from €${minVip}` : '{month} Nights, Hours & Prices';
    const candidate = fillSeoMonth(`${brandHead}: ${tail}`, loc);
    if (candidate.length <= 62) return seoTitle(candidate, 62);
    return seoTitle(fillSeoMonth(`${brandHead}: ${loc === 'it' ? 'serate di {month}' : '{month} Nights'}`, loc), 62);
  }
  if (venue.id === 'v-justme-garda') {
    if (minVip) {
      const gardaCandidate = `JustMe Garda Lake: ${pack.vipFrom(minVip)} · ${pack.titlePricesVip}`;
      if (gardaCandidate.length <= 62) return seoTitle(gardaCandidate, 62);
    }
    return seoTitle(`JustMe Garda Lake: ${pack.titlePricesVip}`, 62);
  }
  if (isOutOfMilanVenueId(venue.id)) {
    return seoTitle(`${canonicalBrand}: ${pack.titlePricesVip}`, 62);
  }
  const hasCityInName =
    canonicalBrand.toLowerCase().includes('milan') ||
    canonicalBrand.toLowerCase().includes('milano') ||
    canonicalBrand.toLowerCase().includes(pack.city.toLowerCase());
  const head = hasCityInName ? canonicalBrand : `${canonicalBrand} ${pack.city}`;
  if (minVip) {
    const candidate = `${head}: ${pack.vipFrom(minVip)} · ${pack.titlePricesVip}`;
    if (candidate.length <= 62) return seoTitle(candidate, 62);
  }
  return seoTitle(`${head}: ${pack.titlePricesVip}`, 62);
}

export function buildClubHighCtrDescription(
  venue: Venue,
  locale: string,
  localizedVenueName: string,
  fallbackRawDescription: string,
): string {
  const loc = (CLUB_SERP_35[locale as LocaleCode] ? locale : 'en') as LocaleCode;
  const pack = CLUB_SERP_35[loc];
  const street = venue.address.streetAddress;
  const minVip = CONFIRMED_MIN_VIP_EUR[venue.id];
  const brand = OFFICIAL_SERP_NAME_BY_ID[venue.id] || localizedVenueName;
  const ctrDescription = (loc === 'en' || loc === 'it') ? CTR_DESCRIPTIONS_EN_IT[venue.id]?.[loc] : undefined;
  if (ctrDescription) {
    return withWhatsApp(ctrDescription, loc, 158);
  }
  const isGarda = venue.id === 'v-justme-garda';
  const bgBsMeta = getVenueCityMeta(venue.id);
  const cityLabel = bgBsMeta
    ? loc === 'it'
      ? bgBsMeta.cityIt
      : bgBsMeta.cityEn
    : isGarda
      ? loc === 'it'
        ? 'Lonato del Garda, Lago di Garda'
        : 'Lonato del Garda, Lake Garda'
      : loc === 'it'
        ? 'Milano'
        : loc === 'en'
          ? 'Milan'
          : pack.city;

  if (loc === 'it') {
    if (venue.id === 'v-justme') {
      return 'Just Me Milano (ex Just Cavalli, Torre Branca): aperto 7/7. Dress code camicia/blazer, aperitivo 20-35€, tavoli da 320€. WhatsApp +39 351 912 7047.';
    }
    if (venue.id === 'v-gattopardo') {
      return 'Il Gattopardo Milano (ex chiesa Via Piero della Francesca 47): prezzi entrata da 20€, dress code camicia, tavoli VIP 300-1.200€. WhatsApp +39 351 912 7047.';
    }
    if (venue.id === 'v-aria') {
      return 'Aria Club Milano (Piazzale dello Sport 14, a 150m da San Siro): dopo-partita, aperitivo e Tavoli VIP da 250€. WhatsApp +39 351 912 7047.';
    }
    if (venue.id === 'v-voya') {
      return 'Voya Rooftop Milano (20° piano, Viale Achille Papa 30): aperitivo vista skyline, menù cena e Tavoli VIP da 250€. WhatsApp +39 351 912 7047.';
    }
    if (venue.id === 'v-pineta') {
      return 'Pineta Milano (Via Messina 38): Aperitivo e Cena Cantata, Tr3ndy Society, Tavoli VIP da 300€ e Moulin Rouge Capodanno 2027. WA +39 351 912 7047.';
    }
    if (venue.id === 'v-terrazza21') {
      return 'Terrazza Duomo 21 Milano (Piazza del Duomo 21): aperitivo vista guglie, cena Chef Braschi, 5° piano MA.RE e DJ set. Prenota WA +39 351 912 7047.';
    }
    if (venue.id === 'v-mibmilano') {
      return 'MIB Milano (Via Gaetano Negri 10, Piazza Affari): Cena Cantata Love Affair & Billions, Justice e Tavoli VIP. WhatsApp +39 351 912 7047.';
    }
    if (venue.id === 'v-theclub') {
      return 'The Club Milano (Corso Garibaldi 97, Brera): One Two, Atlanta, First Class, Girls Republic, Superbe e Tavoli VIP da 400€. WhatsApp +39 351 912 7047.';
    }
    if (venue.id === 'v-philipps') {
      return "Philipp's Milano (The Plein Hotel, Via Manin 21): Menù À la Carte, Show 35€, Club 00:00-04:30 e Capodanno da 70€. Prenota online o WA +39 351 912 7047.";
    }
    if (venue.id === 'v-justme-garda') {
      return 'JustMe Garda Lake (Via Lavagnone 13, Lonato del Garda): Dinner Show, Tavoli VIP da 300€ e Capodanno 2027 Just Me in Rouge. WA +39 351 912 7047.';
    }
    if (venue.id === 'v-armani-prive') {
      return 'Armani Privé Milano (Via Pisoni 1, Quadrilatero): club di lusso Ven-Sab 23:30-05:00, dress code elegante e Tavoli VIP. WhatsApp +39 351 912 7047.';
    }
    if (venue.id === 'v-bobino') {
      return 'Bobino Milano (Piazzale Stazione Genova 4, Navigli): aperitivo dalle 19:00, giardino, DJ set, Capodanno 2027 e Tavoli da 200€. WA +39 351 912 7047.';
    }
    if (venue.id === 'v-55milano') {
      return '55 Milano (Via Piero della Francesca 55, Sempione): Royal Apericena XL, Cena Cantata, Tavoli VIP da 250€ e Capodanno 2027. WA +39 351 912 7047.';
    }
    if (venue.id === 'v-repvblic') {
      return 'REPVBLIC Milano (Piazza della Repubblica 12): clubbing Lun/Mer/Gio/Ven/Sab, Tavoli VIP da 250€ e Capodanno 2027. Prenota WhatsApp +39 351 912 7047.';
    }
    if (venue.id === 'v-carlsbergol') {
      return 'Carlsberg Øl Milano (Bastioni Porta Nuova 9): Cena Cantata, Tavoli 200€ e Capodanno Famiglie 2027 (75€ adulti, 40€ bimbi U12). WA +39 351 912 7047.';
    }
    if (minVip) {
      return withWhatsApp(`${brand} (${street}, ${cityLabel}): Tavoli VIP da ${minVip}€, prezzi bottiglie, dress code e lista.`, 'it', 158);
    }
    return withWhatsApp(`${brand} (${street}, ${cityLabel}): orari, dress code, eventi e assistenza tavoli VIP.`, 'it', 158);
  }

  if (loc === 'en') {
    if (venue.id === 'v-justme') {
      return 'Just Me Milan (ex Just Cavalli, Torre Branca): open 7/7. Smart dress code, aperitivo €20-35, VIP tables from €320. Book via WhatsApp +39 351 912 7047.';
    }
    if (venue.id === 'v-gattopardo') {
      return 'Il Gattopardo Milan (deconsecrated church, Sempione): entry from €20, strict dress code, VIP tables €300-€1,200. Book via WhatsApp +39 351 912 7047.';
    }
    if (venue.id === 'v-aria') {
      return 'Aria Club Milan (150m from San Siro Stadium): football afterparties, aperitivo & VIP tables from €250. Book via WhatsApp +39 351 912 7047.';
    }
    if (venue.id === 'v-voya') {
      return 'Voya Rooftop Milan (20th floor skyline bar, Portello M5): sunset aperitivo, panoramic dining & VIP tables from €250. WA +39 351 912 7047.';
    }
    if (venue.id === 'v-pineta') {
      return 'Pineta Milan (Via Messina 38): Singing Aperitivo & Dinner Show, Tr3ndy Society, VIP tables from €300 & NYE 2027. Book via WA +39 351 912 7047.';
    }
    if (venue.id === 'v-terrazza21') {
      return 'Terrazza Duomo 21 Milan (Piazza del Duomo 21): Cathedral-view aperitivo, Chef Braschi dining, 5F MA.RE & DJ sets. Book via WA +39 351 912 7047.';
    }
    if (venue.id === 'v-mibmilano') {
      return 'MIB Milan (Via Gaetano Negri 10, Piazza Affari): Love Affair & Billions Dinner Show, Justice & VIP tables. WhatsApp +39 351 912 7047.';
    }
    if (venue.id === 'v-theclub') {
      return 'The Club Milan (Corso Garibaldi 97, Brera): One Two, Atlanta, First Class, Girls Republic, Superbe & VIP tables from €400. WA +39 351 912 7047.';
    }
    if (venue.id === 'v-philipps') {
      return "Philipp's Milan (The Plein Hotel, Via Manin 21): À la Carte Menu, €35 Dinner Show, Club 00:00-04:30 & NYE from €70. Book online or WA +39 351 912 7047.";
    }
    if (venue.id === 'v-justme-garda') {
      return 'JustMe Garda Lake (Via Lavagnone 13, Lonato del Garda): Dinner Show, VIP tables from €300 & Just Me in Rouge NYE 2027. Book WA +39 351 912 7047.';
    }
    if (venue.id === 'v-armani-prive') {
      return 'Armani Privé Milan (Via Pisoni 1, Fashion District): luxury club Fri-Sat 23:30-05:00, strict dress code & VIP tables. Book WA +39 351 912 7047.';
    }
    if (venue.id === 'v-bobino') {
      return 'Bobino Milan (Piazzale Stazione Genova 4, Navigli): aperitivo from 19:00, garden, DJ sets, NYE 2027 & VIP tables from €200. Book WA +39 351 912 7047.';
    }
    if (venue.id === 'v-55milano') {
      return '55 Milano (Via Piero della Francesca 55, Sempione): XXL Royal Aperitivo, Singing Dinner, VIP tables from €250 & NYE 2027. Book WA +39 351 912 7047.';
    }
    if (venue.id === 'v-repvblic') {
      return 'REPVBLIC Milan (Piazza della Repubblica 12): Mon/Wed/Thu/Fri/Sat club nights, VIP tables from €250 & NYE 2027. Book via WhatsApp +39 351 912 7047.';
    }
    if (venue.id === 'v-carlsbergol') {
      return 'Carlsberg Øl Milan (Bastioni Porta Nuova 9): Singing Dinner, VIP tables €200+ & Family NYE 2027 (€75 adults, €40 kids U12). WA +39 351 912 7047.';
    }
    if (minVip) {
      return withWhatsApp(`${brand} (${street}, ${cityLabel}): VIP tables from €${minVip}, bottle prices, dress code & guestlist.`, 'en', 158);
    }
    return withWhatsApp(`${brand} (${street}, ${cityLabel}): events, dress code & VIP table concierge.`, 'en', 158);
  }

  // All 33 additional indexed locales: 100% native high-CTR snippet
  const specialFeature =
    venue.id === 'v-justme'
      ? `${pack.open77}, ${pack.vipFrom(320)}`
      : venue.id === 'v-aria'
        ? `${pack.sanSiro150m}, ${pack.vipFrom(250)}`
        : venue.id === 'v-voya'
          ? `${pack.skyline20F}, ${pack.vipFrom(250)}`
          : minVip
            ? `${pack.vipFrom(minVip)}, ${pack.guestlistAndVip}`
            : pack.guestlistAndVip;

  const fullNative = `${brand} (${street}, ${cityLabel}): ${specialFeature}. ${pack.whatsappCta}`;
  if (fullNative.length >= 78 && fullNative.length <= 158) {
    return fullNative;
  }
  const compactNative = `${brand} (${cityLabel}): ${specialFeature}. ${pack.whatsappCta}`;
  if (compactNative.length >= 78 && compactNative.length <= 158) {
    return compactNative;
  }
  const minimalNative = `${brand}: ${pack.guestlistAndVip}. ${pack.whatsappCta}`;
  if (minimalNative.length >= 78 && minimalNative.length <= 158) {
    return minimalNative;
  }
  return withWhatsApp(fallbackRawDescription, loc, 157);
}

export type ClubNyeBannerCopy35 = {
  partnerBadge: string;
  eventBadge: string;
  ctaEvent: string;
  ctaGuide: string;
  ctaWa: string;
};

const BANNER_35_PAIRS: Record<LocaleCode, ClubNyeBannerCopy35> = {
  it: { partnerBadge: 'CAPODANNO 2027 · LOCALE PARTNER UFFICIALE', eventBadge: 'CAPODANNO 2027 · SCHEDA EVENTO', ctaEvent: 'Scheda Capodanno 2027', ctaGuide: 'Guida Club Partner', ctaWa: 'Prenota WhatsApp' },
  en: { partnerBadge: 'NYE 2027 · OFFICIAL PARTNER VENUE', eventBadge: 'NYE 2027 · EVENT SHEET', ctaEvent: 'NYE 2027 Page', ctaGuide: 'Partner Clubs Guide', ctaWa: 'Book WhatsApp' },
  es: { partnerBadge: 'NOCHEVIEJA 2027 · LOCAL PARTNER OFICIAL', eventBadge: 'NOCHEVIEJA 2027 · FICHA', ctaEvent: 'Ver Nochevieja 2027', ctaGuide: 'Guía Clubes Partner', ctaWa: 'Reservar WhatsApp' },
  fr: { partnerBadge: 'NOUVEL AN 2027 · LIEU PARTENAIRE OFFICIEL', eventBadge: 'NOUVEL AN 2027 · FICHE', ctaEvent: 'Page Nouvel An 2027', ctaGuide: 'Guide Partenaires', ctaWa: 'Réserver WhatsApp' },
  de: { partnerBadge: 'SILVESTER 2027 · OFFIZIELLER PARTNERCLUB', eventBadge: 'SILVESTER 2027 · EVENT', ctaEvent: 'Silvester 2027', ctaGuide: 'Partner-Clubs Guide', ctaWa: 'WhatsApp Buchung' },
  pt: { partnerBadge: 'RÉVEILLON 2027 · PARCEIRO OFICIAL', eventBadge: 'RÉVEILLON 2027 · EVENTO', ctaEvent: 'Página Réveillon 2027', ctaGuide: 'Guia Parceiros', ctaWa: 'Reservar WhatsApp' },
  nl: { partnerBadge: 'OUD & NIEUW 2027 · OFFICIËLE PARTNER', eventBadge: 'OUD & NIEUW 2027 · INFO', ctaEvent: 'Oud & Nieuw 2027', ctaGuide: 'Partnerclubs Gids', ctaWa: 'Boek WhatsApp' },
  ru: { partnerBadge: 'НОВЫЙ ГОД 2027 · ОФИЦИАЛЬНЫЙ ПАРТНЁР', eventBadge: 'НОВЫЙ ГОД 2027 · СОБЫТИЕ', ctaEvent: 'Новый год 2027', ctaGuide: 'Гид по клубам', ctaWa: 'Бронь WhatsApp' },
  tr: { partnerBadge: 'YILBAŞI 2027 · RESMİ PARTNER MEKAN', eventBadge: 'YILBAŞI 2027 · ETKİNLİK', ctaEvent: 'Yılbaşı 2027', ctaGuide: 'Partner Kulüp Rehberi', ctaWa: 'WhatsApp Rezervasyon' },
  zh: { partnerBadge: '2027跨年 · 官方合作夜店', eventBadge: '2027跨年 · 活动详情', ctaEvent: '查看2027跨年', ctaGuide: '合作夜店指南', ctaWa: 'WhatsApp预订' },
  ar: { partnerBadge: 'رأس السنة 2027 · شريك رسمي', eventBadge: 'رأس السنة 2027 · الفعالية', ctaEvent: 'صفحة رأس السنة', ctaGuide: 'دليل النوادي الشريكة', ctaWa: 'حجز واتساب' },
  bg: { partnerBadge: 'НОВА ГОДИНА 2027 · ОФИЦИАЛЕН ПАРТНЬОР', eventBadge: 'НОВА ГОДИНА 2027', ctaEvent: 'Нова година 2027', ctaGuide: 'Гид партньори', ctaWa: 'WhatsApp' },
  hr: { partnerBadge: 'DOČEK 2027 · SLUŽBENI PARTNER', eventBadge: 'DOČEK 2027', ctaEvent: 'Doček 2027', ctaGuide: 'Vodič Partnera', ctaWa: 'WhatsApp' },
  cs: { partnerBadge: 'SILVESTR 2027 · OFICIÁLNÍ PARTNER', eventBadge: 'SILVESTR 2027', ctaEvent: 'Silvestr 2027', ctaGuide: 'Průvodce Kluby', ctaWa: 'WhatsApp' },
  da: { partnerBadge: 'NYTÅR 2027 · OFFICIEL PARTNER', eventBadge: 'NYTÅR 2027', ctaEvent: 'Nytår 2027', ctaGuide: 'Partnerklub Guide', ctaWa: 'WhatsApp' },
  et: { partnerBadge: 'AASTAVAHETUS 2027 · AMETLIK PARTNER', eventBadge: 'AASTAVAHETUS 2027', ctaEvent: 'Aastavahetus 2027', ctaGuide: 'Klubide Juhend', ctaWa: 'WhatsApp' },
  fi: { partnerBadge: 'UUSIVUOSI 2027 · VIRALLINEN KUMPPANI', eventBadge: 'UUSIVUOSI 2027', ctaEvent: 'Uusivuosi 2027', ctaGuide: 'Klubiopas', ctaWa: 'WhatsApp' },
  el: { partnerBadge: 'ΠΡΩΤΟΧΡΟΝΙΑ 2027 · ΕΠΙΣΗΜΟΣ ΣΥΝΕΡΓΑΤΗΣ', eventBadge: 'ΠΡΩΤΟΧΡΟΝΙΑ 2027', ctaEvent: 'Πρωτοχρονιά 2027', ctaGuide: 'Οδηγός Κλαμπ', ctaWa: 'WhatsApp' },
  hu: { partnerBadge: 'SZILVESZTER 2027 · HIVATALOS PARTNER', eventBadge: 'SZILVESZTER 2027', ctaEvent: 'Szilveszter 2027', ctaGuide: 'Klub Kalauz', ctaWa: 'WhatsApp' },
  ga: { partnerBadge: 'OÍCHE CHINN BHLIANA 2027 · COMHPHÁIRTÍ', eventBadge: 'OÍCHE CHINN BHLIANA 2027', ctaEvent: 'Oíche Chinn Bhliana', ctaGuide: 'Treoir Clubanna', ctaWa: 'WhatsApp' },
  lv: { partnerBadge: 'JAUNAIS GADS 2027 · OFICIĀLS PARTNERIS', eventBadge: 'JAUNAIS GADS 2027', ctaEvent: 'Jaunais gads 2027', ctaGuide: 'Klubu Ceļvedis', ctaWa: 'WhatsApp' },
  lt: { partnerBadge: 'NAUJIEJI METAI 2027 · OFICIALUS PARTNERIS', eventBadge: 'NAUJIEJI METAI 2027', ctaEvent: 'Naujieji 2027', ctaGuide: 'Klubų Gidas', ctaWa: 'WhatsApp' },
  mt: { partnerBadge: 'EWWEL TAS-SENA 2027 · SIEĦEB UFFIĊJALI', eventBadge: 'EWWEL TAS-SENA 2027', ctaEvent: 'Ewwel tas-Sena 2027', ctaGuide: 'Gwida Klabbs', ctaWa: 'WhatsApp' },
  pl: { partnerBadge: 'SYLWESTER 2027 · OFICJALNY PARTNER', eventBadge: 'SYLWESTER 2027', ctaEvent: 'Sylwester 2027', ctaGuide: 'Przewodnik Klubów', ctaWa: 'WhatsApp' },
  ro: { partnerBadge: 'REVELION 2027 · PARTENER OFICIAL', eventBadge: 'REVELION 2027', ctaEvent: 'Revelion 2027', ctaGuide: 'Ghid Parteneri', ctaWa: 'WhatsApp' },
  sk: { partnerBadge: 'SILVESTER 2027 · OFICIÁLNY PARTNER', eventBadge: 'SILVESTER 2027', ctaEvent: 'Silvester 2027', ctaGuide: 'Sprievodca Klubmi', ctaWa: 'WhatsApp' },
  sl: { partnerBadge: 'SILVESTROVO 2027 · URADNI PARTNER', eventBadge: 'SILVESTROVO 2027', ctaEvent: 'Silvestrovo 2027', ctaGuide: 'Vodnik Klubov', ctaWa: 'WhatsApp' },
  sv: { partnerBadge: 'NYÅR 2027 · OFFICIELL PARTNER', eventBadge: 'NYÅR 2027', ctaEvent: 'Nyår 2027', ctaGuide: 'Klubbguide', ctaWa: 'WhatsApp' },
  no: { partnerBadge: 'NYTTÅR 2027 · OFFISIELL PARTNER', eventBadge: 'NYTTÅR 2027', ctaEvent: 'Nyttår 2027', ctaGuide: 'Klubbguide', ctaWa: 'WhatsApp' },
  is: { partnerBadge: 'ÁRAMÓT 2027 · OPINBER SAMSTARFSAÐILI', eventBadge: 'ÁRAMÓT 2027', ctaEvent: 'Áramót 2027', ctaGuide: 'Klúbbahandbók', ctaWa: 'WhatsApp' },
  uk: { partnerBadge: 'НОВИЙ РІК 2027 · ОФІЦІЙНИЙ ПАРТНЕР', eventBadge: 'НОВИЙ РІК 2027', ctaEvent: 'Новий рік 2027', ctaGuide: 'Гід Клубами', ctaWa: 'WhatsApp' },
  sq: { partnerBadge: 'VITI I RI 2027 · PARTNER ZYRTAR', eventBadge: 'VITI I RI 2027', ctaEvent: 'Viti i Ri 2027', ctaGuide: 'Udhëzues Klube', ctaWa: 'WhatsApp' },
  sr: { partnerBadge: 'NOVA GODINA 2027 · ZVANIČNI PARTNER', eventBadge: 'NOVA GODINA 2027', ctaEvent: 'Nova godina 2027', ctaGuide: 'Vodič Klubova', ctaWa: 'WhatsApp' },
  bs: { partnerBadge: 'NOVA GODINA 2027 · ZVANIČNI PARTNER', eventBadge: 'NOVA GODINA 2027', ctaEvent: 'Nova godina 2027', ctaGuide: 'Vodič Klubova', ctaWa: 'WhatsApp' },
  mk: { partnerBadge: 'НОВА ГОДИНА 2027 · ОФИЦИЈАЛЕН ПАРТНЕР', eventBadge: 'НОВА ГОДИНА 2027', ctaEvent: 'Нова година 2027', ctaGuide: 'Водич Клубови', ctaWa: 'WhatsApp' },
};

export function getClubNyeBannerCopy35(locale: string): ClubNyeBannerCopy35 {
  return BANNER_35_PAIRS[(locale as LocaleCode)] || BANNER_35_PAIRS.en;
}
