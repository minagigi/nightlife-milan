/**
 * Listini ufficiali dei locali Bergamo/Brescia ricevuti dal nostro referente di zona (chat WhatsApp, 30 nov - 3 dic 2026).
 * Richiesta utente del 4 dic 2026: «aggiorna su nightlifemilan tutti i locali e prezzi con le informazioni che ci ha dato».
 * - Setai Club: «Saturday / Winter 2026», prezzo del tavolo = bottiglia scelta, con gli ingressi indicati (PDF del 30/11).
 * - Capogiro (con Feel Party Restaurant ed Elysium Privé): ingressi, cena + serata, tavoli (testo del 3/12) e programma di dicembre (immagine del 3/12).
 * - Number One: listino bottiglie «Winter Season 2026-2027» (immagine del 3/12).
 * Voci senza prezzo nel listino (es. «su richiesta») non sono riportate. Il nome del referente non si scrive nei contenuti pubblici.
 */
import type { BergamoBresciaVenueId } from './clubsSeed';

export const BG_BS_LISTINO_CHECKED = '2026-12-15';

export type BgBsDetail =
  | { kind: 'pass'; n: number }
  | { kind: 'noPass' }
  | { kind: 'perPerson' }
  | { kind: 'minGuests'; n: number }
  | { kind: 'availability' }
  | { kind: 'freeGift' };

/** Nome: testo letterale (marchi, formati) oppure chiave tradotta. */
export type BgBsItem = { name?: string; key?: BgBsItemKey; price: number; from?: boolean; details?: BgBsDetail[] };
export type BgBsCategory = { name?: string; key?: BgBsCatKey; items: BgBsItem[] };
export type BgBsGroupKey = 'entry' | 'entryOnly' | 'tables' | 'bottles';
export type BgBsGroup = { key: BgBsGroupKey; note?: 'tablesNote'; categories: BgBsCategory[] };
export type BgBsItemKey =
  | 'man'
  | 'woman'
  | 'dinnerNight'
  | 'tableMin'
  | 'guestList'
  | 'uniList'
  | 'vitaApericenaBox'
  | 'qiMeatDinner'
  | 'qiSeafoodDinner'
  | 'qiTableLounge'
  | 'qiTableCentral'
  | 'qiTableConsole'
  | 'hypeTablePista'
  | 'hypeTablePrive'
  | 'hypeTableBackstage';
export type BgBsCatKey = 'catBase' | 'catRum' | 'catSparkling' | 'catCombos';

const p = (n: number): BgBsDetail[] => [{ kind: 'pass', n }];
const t = (name: string, price: number, pass: number): BgBsItem => ({ name, price, details: p(pass) });
const b = (name: string, price: number, details?: BgBsDetail[]): BgBsItem => ({ name, price, details });

export const BG_BS_LISTINI: Partial<Record<BergamoBresciaVenueId, BgBsGroup[]>> = {
  'v-setai-bergamo': [
    {
      key: 'tables',
      note: 'tablesNote',
      categories: [
        {
          name: 'Champagne',
          items: [
            t('Moët & Chandon 0,75 L', 150, 2),
            t('Moët & Chandon Rosé', 200, 2),
            t('Moët & Chandon Ice 0,75 L', 180, 2),
            t('Moët & Chandon Ice Rosé', 220, 2),
            t('Moët & Chandon Nectar (Nir)', 220, 2),
            t('Moët & Chandon Magnum 1,5 L', 300, 4),
            t('Moët & Chandon Magnum Luminous Gold', 350, 4),
            t('Moët & Chandon Magnum Luminous Brite', 350, 4),
            t('Moët & Chandon Ice Magnum 1,5 L', 350, 4),
            t('Moët & Chandon Nectar (Nir) Magnum', 450, 2),
            t('Moët & Chandon 3 L', 700, 6),
            t('Moët & Chandon 6 L', 1400, 8),
            t('Ruinart R (Brut)', 150, 2),
            t('Ruinart Blanc 0,70 L', 200, 2),
            t('Ruinart Rosé', 250, 2),
            t('Ruinart Magnum 1,5 L', 450, 4),
            t('Perrier-Jouët Brut', 160, 2),
            t('Perrier-Jouët Belle Époque', 350, 2),
            t('Perrier-Jouët Belle Époque Magnum', 750, 4),
            t('Laurent-Perrier Rosé', 200, 2),
            t('Dom Pérignon Luminous', 450, 2),
            t('Dom Pérignon Rosé', 650, 2),
            t('Dom Pérignon Magnum 1,5 L', 1100, 4),
            t('Armand de Brignac Gold', 450, 2),
            t('Armand de Brignac Green', 570, 2),
            t('Krug', 450, 2),
            t('Cristal', 500, 2),
          ],
        },
        {
          key: 'catSparkling',
          items: [t('Bellavista', 110, 2), t("Ca' del Bosco", 110, 2), b('Prosecco', 70, [{ kind: 'noPass' }])],
        },
        {
          name: 'Vodka',
          items: [
            t('AU Vodka', 150, 2),
            t('AU Vodka 1,5 L', 340, 4),
            t('AU Vodka 3 L', 650, 8),
            t('Grey Goose 0,70 L', 150, 2),
            t('Grey Goose 1,5 L', 340, 4),
            t('Grey Goose 3 L', 650, 8),
            t('Grey Goose 6 L', 1300, 10),
            t('Cîroc 0,70 L', 150, 2),
            t('Cîroc 1,75 L', 340, 4),
            t('Cîroc 6 L', 1300, 10),
            t('Belvedere 10', 270, 2),
          ],
        },
        {
          name: 'Gin',
          items: [
            t("Hendrick's", 150, 2),
            t('Tanqueray Ten', 150, 2),
            t('Cubical Kiss / Premium', 150, 2),
            t('Gin Mare', 150, 2),
            t('Gin Mare Magnum', 370, 2),
            t('Malfy Rosa', 150, 2),
            t('Bombay Premium', 150, 2),
            t('Bombay Magnum 1,5 L', 240, 4),
            t('Roku / Nordés', 170, 2),
          ],
        },
        {
          name: 'Tequila',
          items: [t('Patrón Silver', 220, 2), t('Volcán', 370, 2), t('Clase Azul', 550, 2)],
        },
        {
          key: 'catRum',
          items: [
            t('Zacapa 23', 250, 2),
            t('Havana Club 1 L', 130, 2),
            t('Montenegro', 120, 2),
            t('Montenegro 1,5 L', 250, 4),
            t('Montenegro 3 L', 500, 8),
            t('Disaronno', 120, 2),
            t('Disaronno Magnum', 250, 4),
          ],
        },
        {
          key: 'catBase',
          items: [
            t('Gin, Bombay, 42 Below, Rum, Havana, Malibu, Tanqueray', 120, 2),
            t("Jack Daniel's / Jägermeister", 120, 2),
            t('Vodka menta', 120, 2),
          ],
        },
      ],
    },
  ],
  'v-capogiro-bergamo': [
    {
      key: 'entry',
      categories: [
        {
          name: 'Capogiro Joy Club · Feel Party Restaurant',
          items: [
            { key: 'dinnerNight', price: 65, details: [{ kind: 'perPerson' }] },
          ],
        },
      ],
    },
    {
      key: 'tables',
      categories: [
        {
          name: 'Capogiro Joy Club',
          items: [{ key: 'tableMin', price: 390, from: true, details: [{ kind: 'freeGift' }] }],
        },
      ],
    },
  ],
  'v-zero-club-bergamo': [
    {
      key: 'tables',
      categories: [{ name: 'Superprivé', items: [{ key: 'tableMin', price: 150, from: true, details: p(5) }] }],
    },
  ],
  'v-vita-prive-brescia': [
    {
      key: 'entry',
      categories: [
        {
          name: 'VITA Mood & Food · Piazzale Arnaldo',
          items: [{ key: 'vitaApericenaBox', price: 22, details: [{ kind: 'perPerson' }] }],
        },
      ],
    },
  ],
  'v-qi-clubbing-brescia': [
    {
      key: 'entry',
      categories: [
        {
          name: 'Qi Clubbing · Friday Dinner Show',
          items: [
            { key: 'qiMeatDinner', price: 40, details: [{ kind: 'perPerson' }] },
            { key: 'qiSeafoodDinner', price: 45, details: [{ kind: 'perPerson' }] },
          ],
        },
      ],
    },
    {
      key: 'tables',
      note: 'tablesNote',
      categories: [
        {
          name: 'Qi Clubbing · VIP Privé',
          items: [
            { key: 'qiTableLounge', price: 300, details: p(10) },
            { key: 'qiTableCentral', price: 400, details: p(10) },
            { key: 'qiTableConsole', price: 1000, details: p(10) },
          ],
        },
      ],
    },
  ],
  'v-hype-club-bergamo': [
    {
      key: 'tables',
      categories: [
        {
          name: 'Hype Club · VIP Tables (100% bottle credit)',
          items: [
            { key: 'hypeTablePista', price: 30, details: [{ kind: 'perPerson' }, { kind: 'minGuests', n: 5 }] },
            { key: 'hypeTablePrive', price: 40, details: [{ kind: 'perPerson' }, { kind: 'minGuests', n: 5 }] },
            { key: 'hypeTableBackstage', price: 50, details: [{ kind: 'perPerson' }, { kind: 'minGuests', n: 5 }] },
          ],
        },
        {
          key: 'catCombos',
          items: [
            b('Triplete Azul (3× Clase Azul + All or Nothing Show)', 1000),
            b('Triplete Dompe (3× Dom Pérignon + All or Nothing Show)', 1000),
            b('Hustler (Dom Pérignon + Clase Azul + Don Julio 1942 + Show)', 1000),
          ],
        },
      ],
    },
    {
      key: 'bottles',
      categories: [
        {
          name: 'Champagne & Sparkling',
          items: [
            b('Bellavista Franciacorta', 80),
            b('Moët & Chandon Brut', 150),
            b('Moët & Chandon Ice Impérial', 180),
            b('Moët & Chandon Nectar Impérial Rosé (Nir)', 200),
            b('Moët & Chandon Magnum 1,5 L', 320),
            b('Ruinart Blanc de Blancs', 220),
            b('Dom Pérignon Vintage', 400),
            b('Dom Pérignon Luminous', 450),
            b('Armand de Brignac Ace of Spades', 550),
            b('Cristal Louis Roederer', 600),
          ],
        },
        {
          name: 'Vodka, Gin & Tequila',
          items: [
            b('Skyy / Eristoff Base', 120),
            b('Bombay Sapphire / Tanqueray Base', 120),
            b('Havana Club 7 / Jack Daniel’s', 130),
            b('Grey Goose 0,70 L', 150),
            b('Belvedere Pure 0,70 L', 150),
            b('Belvedere Luminous 1,75 L', 350),
            b('Grey Goose Magnum 1,5 L', 320),
            b('Gin Mare / Hendrick’s 0,70 L', 150),
            b('Malfy Rosa / Pompelmo 0,70 L', 140),
            b('Patrón Silver 0,70 L', 180),
            b('Don Julio Blanco 0,70 L', 200),
            b('Don Julio 1942', 400),
            b('Clase Azul Reposado', 450),
          ],
        },
      ],
    },
  ],
  'v-number-one-brescia': [
    {
      key: 'bottles',
      categories: [
        {
          name: 'Champagne',
          items: [
            b('Moët Brut', 140),
            b('Moët Ice', 180),
            b('Moët Nir', 200),
            b('Ruinart', 200),
            b('Ruinart Rosé', 200),
            b('Dom Pérignon Vintage', 450),
            b('Dom Pérignon Luminous', 500),
            b('Dom Pérignon Rosé', 600),
            b('Armand de Brignac', 500),
            b('Cristal', 600),
          ],
        },
        {
          name: 'Champagne Magnum 1,5 L',
          items: [
            b('Moët Magnum', 300),
            b('Moët Ice Magnum', 400),
            b('Moët Nir Magnum', 450),
            b('Ruinart Magnum', 450),
            b('Ruinart Rosé Magnum', 450),
            b('Dom Pérignon Magnum', 1000, [{ kind: 'availability' }]),
          ],
        },
        { name: 'Champagne Jeroboam 3 L', items: [b('Moët Jeroboam', 800, [{ kind: 'availability' }])] },
        {
          key: 'catSparkling',
          items: [
            b('Bersi Serlini Magnum 1,5 L', 140),
            b('Bersi Serlini Jeroboam 3 L', 300),
            b('Prosecco Mood Green', 60),
            b('Prosecco Mood Rosé', 80),
          ],
        },
        {
          name: 'Vodka premium',
          items: [
            b('Grey Goose 0,70 L', 140),
            b('Grey Goose Altius 0,70 L', 300),
            b('Grey Goose Magnum 1,5 L', 320),
            b('Grey Goose Jeroboam 3 L', 600),
            b('Grey Goose Mathusalem 6 L', 1200),
            b('Belvedere 0,70 L', 160),
            b('Belvedere Chrome 0,70 L', 180),
            b('Belvedere Magnum 1,75 L', 350),
            b('Belvedere Magnum Lum 1,75 L', 400),
            b('Belvedere Jeroboam 3 L', 650),
            b('Belvedere Mathusalem 6 L', 1300),
          ],
        },
        {
          name: 'Gin premium',
          items: [b('Gin Mare 0,70 L', 140), b("Hendrick's 0,70 L", 140), b('Cubical Kiss 0,70 L', 150), b('Malfy Pompelmo 0,70 L', 140)],
        },
        {
          name: 'Tequila',
          items: [b('Clase Azul', 600), b('Patrón Silver', 130), b('Patrón Reposado', 150), b('Patrón El Cielo', 300), b('Patrón El Alto', 450)],
        },
        { key: 'catBase', items: [b("Vodka, Gin, Jägermeister, Montenegro, Jack Daniel's", 100)] },
      ],
    },
  ],
};

/** Programma di dicembre 2026 di Capogiro (immagine ufficiale ricevuta il 3/12/2026). */
export type CapogiroCell = string | 'SOLD_OUT' | 'DINNER_LIVE' | '';
export const CAPOGIRO_DECEMBER_2026: ReadonlyArray<{ date: string; capogiro: CapogiroCell; feel: CapogiroCell; elysium: CapogiroCell }> = [
  { date: '2026-12-04', capogiro: 'Jolie', feel: 'SOLD_OUT', elysium: 'DINNER_LIVE' },
  { date: '2026-12-05', capogiro: 'Please', feel: 'DINNER_LIVE', elysium: 'DINNER_LIVE' },
  { date: '2026-12-07', capogiro: 'Spicy', feel: 'SOLD_OUT', elysium: 'SOLD_OUT' },
  { date: '2026-12-11', capogiro: 'Extasi', feel: 'Extasi Spanish Dinner', elysium: 'Iconic' },
  { date: '2026-12-12', capogiro: 'Call Me', feel: 'SOLD_OUT', elysium: 'BSK' },
  { date: '2026-12-18', capogiro: 'Cliché', feel: 'SOLD_OUT', elysium: 'Encore' },
  { date: '2026-12-19', capogiro: 'Tocame', feel: 'SOLD_OUT', elysium: '4US' },
  { date: '2026-12-20', capogiro: '', feel: 'DINNER_LIVE', elysium: '' },
  { date: '2026-12-23', capogiro: 'Jolie', feel: 'SOLD_OUT', elysium: 'SOLD_OUT' },
  { date: '2026-12-25', capogiro: 'Xmas', feel: '', elysium: '' },
  { date: '2026-12-26', capogiro: 'Cheri', feel: '', elysium: '' },
  { date: '2026-12-31', capogiro: 'Capodanno a Rio', feel: 'Gala di Capodanno', elysium: '' },
];

export type BgBsListinoCopy = {
  heading: string; // {venue}
  groups: Record<BgBsGroupKey, string>;
  pass: string; // {n}
  noPass: string;
  perPerson: string;
  minGuests: string; // {n}
  availability: string;
  freeGift: string;
  items: Record<BgBsItemKey, string>;
  cats: Record<BgBsCatKey, string>;
  progHeading: string;
  dinnerLive: string;
  tablesNote: string;
};

// lingua | heading | entry | tables | bottles | pass | noPass | perPerson | availability | man | woman | dinnerNight | tableMin | freeGift | catBase | catRum | catSparkling | progHeading | dinnerLive | tablesNote
const ROWS = `
en|{venue} prices: entry, tables and bottles|Entry and dinner|Tables with bottle (entries included)|Bottles|{n} entries included|entries not included|per person|subject to availability|Men's entry with drink|Women's entry with drink|Dinner at Feel + Capogiro night|Table, minimum spend from|1 complimentary extra with every bottle|Base spirits|Rum, whisky and liqueurs|Franciacorta and prosecco|December 2026 programme|Live-singing dinner|The table price is the price of the bottle you choose; entries included as listed.
it|Prezzi {venue}: ingressi, tavoli e bottiglie|Ingressi e cena|Tavoli con bottiglia (ingressi inclusi)|Bottiglie|{n} ingressi inclusi|ingressi non inclusi|a persona|previa verifica disponibilità|Ingresso uomo con drink|Ingresso donna con drink|Cena al Feel + serata Capogiro|Tavolo, spesa minima da|1 omaggio per ogni bottiglia|Superalcolici base|Rum, whisky e amari|Franciacorta e prosecco|Programma di dicembre 2026|Cena cantata|Il prezzo del tavolo è quello della bottiglia scelta; ingressi inclusi come indicato.
es|Precios de {venue}: entrada, mesas y botellas|Entrada y cena|Mesas con botella (entradas incluidas)|Botellas|{n} entradas incluidas|entradas no incluidas|por persona|sujeto a disponibilidad|Entrada hombre con copa|Entrada mujer con copa|Cena en Feel + noche en Capogiro|Mesa, consumo mínimo desde|1 obsequio por cada botella|Destilados básicos|Ron, whisky y licores|Franciacorta y prosecco|Programación de diciembre 2026|Cena con cantantes en directo|El precio de la mesa es el de la botella elegida; entradas incluidas según se indica.
fr|Prix {venue} : entrée, tables et bouteilles|Entrée et dîner|Tables avec bouteille (entrées incluses)|Bouteilles|{n} entrées incluses|entrées non incluses|par personne|sous réserve de disponibilité|Entrée homme avec boisson|Entrée femme avec boisson|Dîner au Feel + soirée au Capogiro|Table, dépense minimum à partir de|1 offert pour chaque bouteille|Spiritueux de base|Rhum, whisky et liqueurs|Franciacorta et prosecco|Programme de décembre 2026|Dîner avec chanteurs en live|Le prix de la table est celui de la bouteille choisie ; entrées incluses comme indiqué.
de|Preise {venue}: Eintritt, Tische und Flaschen|Eintritt und Dinner|Tische mit Flasche (Eintritt inklusive)|Flaschen|{n} Eintritte inklusive|Eintritt nicht inklusive|pro Person|je nach Verfügbarkeit|Eintritt Herren mit Drink|Eintritt Damen mit Drink|Dinner im Feel + Nacht im Capogiro|Tisch, Mindestverzehr ab|1 Gratis-Extra pro Flasche|Basis-Spirituosen|Rum, Whisky und Liköre|Franciacorta und Prosecco|Programm Dezember 2026|Dinner mit Live-Gesang|Der Tischpreis ist der Preis der gewählten Flasche; Eintritte wie angegeben inklusive.
pt|Preços {venue}: entrada, mesas e garrafas|Entrada e jantar|Mesas com garrafa (entradas incluídas)|Garrafas|{n} entradas incluídas|entradas não incluídas|por pessoa|sujeito a disponibilidade|Entrada homem com bebida|Entrada mulher com bebida|Jantar no Feel + noite no Capogiro|Mesa, consumo mínimo a partir de|1 oferta por cada garrafa|Destilados base|Rum, whisky e licores|Franciacorta e prosecco|Programação de dezembro de 2026|Jantar com música ao vivo|O preço da mesa é o da garrafa escolhida; entradas incluídas conforme indicado.
nl|Prijzen {venue}: entree, tafels en flessen|Entree en diner|Tafels met fles (entree inbegrepen)|Flessen|{n} entrees inbegrepen|entree niet inbegrepen|per persoon|onder voorbehoud van beschikbaarheid|Entree heren met drankje|Entree dames met drankje|Diner bij Feel + avond in Capogiro|Tafel, minimale besteding vanaf|1 extra gratis bij elke fles|Basisgedistilleerd|Rum, whisky en likeuren|Franciacorta en prosecco|Programma december 2026|Diner met livezang|De tafelprijs is de prijs van de gekozen fles; entrees inbegrepen zoals vermeld.
ru|Цены {venue}: вход, столы и бутылки|Вход и ужин|Столы с бутылкой (вход включён)|Бутылки|входов включено: {n}|вход не включён|с человека|при наличии|Вход для мужчин с напитком|Вход для женщин с напитком|Ужин в Feel + вечер в Capogiro|Стол, минимальный заказ от|1 подарок к каждой бутылке|Базовые крепкие напитки|Ром, виски и ликёры|Франчакорта и просекко|Программа на декабрь 2026|Ужин с живым вокалом|Цена стола равна цене выбранной бутылки; вход включён, как указано.
tr|{venue} fiyatları: giriş, masalar ve şişeler|Giriş ve akşam yemeği|Şişeli masalar (giriş dahil)|Şişeler|{n} giriş dahil|giriş dahil değil|kişi başı|müsaitliğe bağlı|Erkek girişi, içecekli|Kadın girişi, içecekli|Feel'de akşam yemeği + Capogiro gecesi|Masa, minimum harcama başlangıcı|Her şişeye 1 ikram|Temel içkiler|Rom, viski ve likörler|Franciacorta ve prosecco|Aralık 2026 programı|Canlı şarkılı akşam yemeği|Masa fiyatı seçilen şişenin fiyatıdır; girişler belirtildiği gibi dahildir.
zh|{venue} 价格：入场、卡座与酒水|入场与晚餐|含酒卡座（含入场）|酒水|含 {n} 张入场|不含入场|每人|视供应情况而定|男士入场（含一杯饮品）|女士入场（含一杯饮品）|Feel 晚餐 + Capogiro 夜场|卡座最低消费起|每瓶赠送 1 份|基础烈酒|朗姆酒、威士忌与利口酒|Franciacorta 与普罗塞克|2026 年 12 月节目|现场驻唱晚餐|卡座价格即所选酒水的价格；入场按所示包含。
ar|أسعار {venue}: الدخول والطاولات والزجاجات|الدخول والعشاء|طاولات مع زجاجة (الدخول مشمول)|الزجاجات|{n} تذاكر دخول مشمولة|الدخول غير مشمول|للشخص|حسب التوفر|دخول الرجال مع مشروب|دخول النساء مع مشروب|عشاء في Feel + سهرة في Capogiro|طاولة، حد أدنى للإنفاق من|هدية واحدة مع كل زجاجة|مشروبات روحية أساسية|روم وويسكي وليكيور|فرانشاكورتا وبروسيكو|برنامج ديسمبر 2026|عشاء مع غناء حي|سعر الطاولة هو سعر الزجاجة المختارة؛ الدخول مشمول كما هو مبين.
bg|Цени {venue}: вход, маси и бутилки|Вход и вечеря|Маси с бутилка (входът е включен)|Бутилки|включени входове: {n}|входът не е включен|на човек|при наличност|Вход за мъже с напитка|Вход за жени с напитка|Вечеря във Feel + вечер в Capogiro|Маса, минимална консумация от|1 подарък към всяка бутилка|Основни спиртни напитки|Ром, уиски и ликьори|Франчакорта и просеко|Програма за декември 2026|Вечеря с жива музика|Цената на масата е цената на избраната бутилка; входовете са включени, както е посочено.
hr|Cijene {venue}: ulaz, stolovi i boce|Ulaz i večera|Stolovi s bocom (ulaz uključen)|Boce|uključeno ulaza: {n}|ulaz nije uključen|po osobi|ovisno o dostupnosti|Ulaz za muškarce s pićem|Ulaz za žene s pićem|Večera u Feelu + večer u Capogiru|Stol, minimalna potrošnja od|1 poklon uz svaku bocu|Osnovna žestoka pića|Rum, viski i likeri|Franciacorta i prosecco|Program za prosinac 2026.|Večera uz pjevanje uživo|Cijena stola je cijena odabrane boce; ulazi uključeni kako je navedeno.
cs|Ceny {venue}: vstup, stoly a lahve|Vstup a večeře|Stoly s lahví (vstupy v ceně)|Lahve|vstupů v ceně: {n}|vstup není v ceně|za osobu|dle dostupnosti|Vstup pro muže s nápojem|Vstup pro ženy s nápojem|Večeře ve Feel + večer v Capogiru|Stůl, minimální útrata od|1 dárek ke každé lahvi|Základní lihoviny|Rum, whisky a likéry|Franciacorta a prosecco|Program na prosinec 2026|Večeře s živým zpěvem|Cena stolu je cena zvolené lahve; vstupy v ceně podle údajů.
da|Priser {venue}: entré, borde og flasker|Entré og middag|Borde med flaske (entré inkluderet)|Flasker|{n} entréer inkluderet|entré ikke inkluderet|pr. person|efter tilgængelighed|Entré for mænd med drink|Entré for kvinder med drink|Middag på Feel + aften på Capogiro|Bord, minimumsforbrug fra|1 ekstra gratis til hver flaske|Basisspiritus|Rom, whisky og likører|Franciacorta og prosecco|Program for december 2026|Middag med livesang|Bordprisen er prisen på den valgte flaske; entréer inkluderet som angivet.
et|{venue} hinnad: sissepääs, lauad ja pudelid|Sissepääs ja õhtusöök|Lauad pudeliga (sissepääs hinnas)|Pudelid|hinnas {n} sissepääsu|sissepääs ei ole hinnas|inimese kohta|vastavalt saadavusele|Meeste sissepääs koos joogiga|Naiste sissepääs koos joogiga|Õhtusöök Feelis + õhtu Capogiros|Laud, miinimumkulu alates|Iga pudeliga 1 kingitus|Põhilised kanged joogid|Rumm, viski ja liköörid|Franciacorta ja prosecco|Detsembri 2026 kava|Õhtusöök elava lauluga|Laua hind on valitud pudeli hind; sissepääsud hinnas nagu märgitud.
fi|{venue} hinnat: sisäänpääsy, pöydät ja pullot|Sisäänpääsy ja illallinen|Pöydät pullolla (sisäänpääsy sisältyy)|Pullot|{n} sisäänpääsyä sisältyy|sisäänpääsy ei sisälly|per henkilö|saatavuuden mukaan|Miesten sisäänpääsy ja juoma|Naisten sisäänpääsy ja juoma|Illallinen Feelissä + ilta Capogirossa|Pöytä, vähimmäisostos alkaen|1 kaupanpäällinen jokaisesta pullosta|Perusviinat|Rommi, viski ja liköörit|Franciacorta ja prosecco|Joulukuun 2026 ohjelma|Illallinen livelaululla|Pöydän hinta on valitun pullon hinta; sisäänpääsyt sisältyvät kuten mainittu.
el|Τιμές {venue}: είσοδος, τραπέζια και φιάλες|Είσοδος και δείπνο|Τραπέζια με φιάλη (περιλαμβάνεται είσοδος)|Φιάλες|περιλαμβάνονται {n} είσοδοι|δεν περιλαμβάνεται είσοδος|ανά άτομο|ανάλογα με τη διαθεσιμότητα|Είσοδος ανδρών με ποτό|Είσοδος γυναικών με ποτό|Δείπνο στο Feel + βραδιά στο Capogiro|Τραπέζι, ελάχιστη κατανάλωση από|1 δώρο με κάθε φιάλη|Βασικά ποτά|Ρούμι, ουίσκι και λικέρ|Franciacorta και prosecco|Πρόγραμμα Δεκεμβρίου 2026|Δείπνο με ζωντανό τραγούδι|Η τιμή του τραπεζιού είναι η τιμή της φιάλης που επιλέγετε· οι είσοδοι περιλαμβάνονται όπως αναγράφεται.
hu|{venue} árak: belépő, asztalok és palackok|Belépő és vacsora|Asztalok palackkal (belépővel)|Palackok|{n} belépő az árban|a belépő nincs az árban|fejenként|elérhetőség szerint|Férfi belépő itallal|Női belépő itallal|Vacsora a Feelben + este a Capogiróban|Asztal, minimális fogyasztás|Minden palackhoz 1 ajándék|Alap röviditalok|Rum, whisky és likőrök|Franciacorta és prosecco|2026. decemberi program|Vacsora élő énekkel|Az asztal ára a választott palack ára; a belépők a feltüntetett módon az árban vannak.
ga|Praghsanna {venue}: iontráil, táblaí agus buidéil|Iontráil agus dinnéar|Táblaí le buidéal (iontráil san áireamh)|Buidéil|{n} iontráil san áireamh|iontráil gan áireamh|an duine|ag brath ar infhaighteacht|Iontráil fir le deoch|Iontráil ban le deoch|Dinnéar ag Feel + oíche ag Capogiro|Tábla, íoschaiteachas ó|1 rud breise saor in aisce le gach buidéal|Biotáille bhunúsach|Rum, fuisce agus licéir|Franciacorta agus prosecco|Clár Mhí na Nollag 2026|Dinnéar le hamhránaíocht bheo|Is é praghas an tábla praghas an bhuidéil a roghnaíonn tú; iontrálacha san áireamh mar a léirítear.
lv|{venue} cenas: ieeja, galdi un pudeles|Ieeja un vakariņas|Galdi ar pudeli (ieeja iekļauta)|Pudeles|iekļautas {n} ieejas|ieeja nav iekļauta|par personu|atkarībā no pieejamības|Ieeja vīriešiem ar dzērienu|Ieeja sievietēm ar dzērienu|Vakariņas Feel + vakars Capogiro|Galds, minimālais tēriņš no|1 dāvana katrai pudelei|Pamata stiprie dzērieni|Rums, viskijs un liķieri|Franciacorta un prosecco|2026. gada decembra programma|Vakariņas ar dzīvo dziedājumu|Galda cena ir izvēlētās pudeles cena; ieejas iekļautas, kā norādīts.
lt|{venue} kainos: įėjimas, staliukai ir buteliai|Įėjimas ir vakarienė|Staliukai su buteliu (įėjimas įskaičiuotas)|Buteliai|įskaičiuota įėjimų: {n}|įėjimas neįskaičiuotas|asmeniui|priklauso nuo galimybių|Įėjimas vyrams su gėrimu|Įėjimas moterims su gėrimu|Vakarienė Feel + vakaras Capogiro|Staliukas, minimali išlaidų suma nuo|1 dovana prie kiekvieno butelio|Baziniai stiprieji gėrimai|Romas, viskis ir likeriai|Franciacorta ir prosecco|2026 m. gruodžio programa|Vakarienė su gyvu dainavimu|Staliuko kaina yra pasirinkto butelio kaina; įėjimai įskaičiuoti, kaip nurodyta.
mt|Prezzijiet ta' {venue}: dħul, mwejjed u fliexken|Dħul u ikla|Mwejjed bi flixkun (dħul inkluż)|Fliexken|{n} dħul inklużi|dħul mhux inkluż|għal kull persuna|soġġett għad-disponibbiltà|Dħul għall-irġiel b'xarba|Dħul għan-nisa b'xarba|Ikla f'Feel + lejla f'Capogiro|Mejda, nefqa minima minn|1 rigal ma' kull flixkun|Spirti bażiċi|Rum, whisky u likuri|Franciacorta u prosecco|Programm ta' Diċembru 2026|Ikla b'kant live|Il-prezz tal-mejda huwa l-prezz tal-flixkun li tagħżel; id-dħul inkluż kif indikat.
pl|Ceny {venue}: wejście, stoliki i butelki|Wejście i kolacja|Stoliki z butelką (wejścia w cenie)|Butelki|wejść w cenie: {n}|wejście nie w cenie|za osobę|w zależności od dostępności|Wejście dla mężczyzn z drinkiem|Wejście dla kobiet z drinkiem|Kolacja w Feel + wieczór w Capogiro|Stolik, minimalne wydatki od|1 gratis do każdej butelki|Podstawowe alkohole|Rum, whisky i likiery|Franciacorta i prosecco|Program na grudzień 2026|Kolacja ze śpiewem na żywo|Cena stolika to cena wybranej butelki; wejścia w cenie zgodnie z opisem.
ro|Prețuri {venue}: intrare, mese și sticle|Intrare și cină|Mese cu sticlă (intrări incluse)|Sticle|{n} intrări incluse|intrarea nu este inclusă|de persoană|în funcție de disponibilitate|Intrare bărbați cu băutură|Intrare femei cu băutură|Cină la Feel + seară la Capogiro|Masă, consum minim de la|1 cadou la fiecare sticlă|Băuturi spirtoase de bază|Rom, whisky și lichioruri|Franciacorta și prosecco|Programul din decembrie 2026|Cină cu cântăreți live|Prețul mesei este prețul sticlei alese; intrările sunt incluse conform indicațiilor.
sk|Ceny {venue}: vstup, stoly a fľaše|Vstup a večera|Stoly s fľašou (vstupy v cene)|Fľaše|vstupov v cene: {n}|vstup nie je v cene|na osobu|podľa dostupnosti|Vstup pre mužov s nápojom|Vstup pre ženy s nápojom|Večera vo Feel + večer v Capogiro|Stôl, minimálna útrata od|1 darček ku každej fľaši|Základné liehoviny|Rum, whisky a likéry|Franciacorta a prosecco|Program na december 2026|Večera so živým spevom|Cena stola je cena zvolenej fľaše; vstupy v cene podľa údajov.
sl|Cene {venue}: vstop, mize in steklenice|Vstop in večerja|Mize s steklenico (vstopi vključeni)|Steklenice|vključenih vstopov: {n}|vstop ni vključen|na osebo|glede na razpoložljivost|Vstop za moške s pijačo|Vstop za ženske s pijačo|Večerja v Feelu + večer v Capogiru|Miza, minimalna poraba od|1 darilo ob vsaki steklenici|Osnovne žgane pijače|Rum, viski in likerji|Franciacorta in prosecco|Program za december 2026|Večerja z živim petjem|Cena mize je cena izbrane steklenice; vstopi vključeni, kot je navedeno.
sv|Priser {venue}: entré, bord och flaskor|Entré och middag|Bord med flaska (entré ingår)|Flaskor|{n} entréer ingår|entré ingår inte|per person|i mån av tillgång|Entré herrar med drink|Entré damer med drink|Middag på Feel + kväll på Capogiro|Bord, minimikonsumtion från|1 extra på köpet till varje flaska|Basspritsorter|Rom, whisky och likörer|Franciacorta och prosecco|Program för december 2026|Middag med livesång|Bordspriset är priset för den flaska du väljer; entréer ingår enligt uppgift.
no|Priser {venue}: inngang, bord og flasker|Inngang og middag|Bord med flaske (inngang inkludert)|Flasker|{n} innganger inkludert|inngang ikke inkludert|per person|etter tilgjengelighet|Inngang menn med drink|Inngang kvinner med drink|Middag på Feel + kveld på Capogiro|Bord, minimumsforbruk fra|1 ekstra gratis til hver flaske|Basisbrennevin|Rom, whisky og likører|Franciacorta og prosecco|Program for desember 2026|Middag med livesang|Bordprisen er prisen på flasken du velger; innganger inkludert som oppgitt.
is|Verð {venue}: aðgangur, borð og flöskur|Aðgangur og kvöldverður|Borð með flösku (aðgangur innifalinn)|Flöskur|{n} aðgangar innifaldir|aðgangur ekki innifalinn|á mann|háð framboði|Aðgangur karla með drykk|Aðgangur kvenna með drykk|Kvöldverður á Feel + kvöld á Capogiro|Borð, lágmarkseyðsla frá|1 kaupauki með hverri flösku|Grunnsterkir drykkir|Romm, viskí og líkjörar|Franciacorta og prosecco|Dagskrá desember 2026|Kvöldverður með lifandi söng|Verð borðsins er verð flöskunnar sem þú velur; aðgangur innifalinn eins og fram kemur.
uk|Ціни {venue}: вхід, столи та пляшки|Вхід і вечеря|Столи з пляшкою (вхід включено)|Пляшки|входів включено: {n}|вхід не включено|з особи|за наявності|Вхід для чоловіків з напоєм|Вхід для жінок з напоєм|Вечеря у Feel + вечір у Capogiro|Стіл, мінімальне замовлення від|1 подарунок до кожної пляшки|Базові міцні напої|Ром, віскі та лікери|Франчакорта і просекко|Програма на грудень 2026|Вечеря з живим співом|Ціна столу дорівнює ціні обраної пляшки; вхід включено, як зазначено.
sq|Çmimet e {venue}: hyrja, tavolinat dhe shishet|Hyrja dhe darka|Tavolina me shishe (hyrjet të përfshira)|Shishet|{n} hyrje të përfshira|hyrja nuk përfshihet|për person|sipas disponueshmërisë|Hyrje për burra me pije|Hyrje për gra me pije|Darkë në Feel + mbrëmje në Capogiro|Tavolinë, shpenzim minimal nga|1 dhuratë me çdo shishe|Pije alkoolike bazë|Rum, uiski dhe liker|Franciacorta dhe prosecco|Programi i dhjetorit 2026|Darkë me këngë live|Çmimi i tavolinës është çmimi i shishes që zgjidhni; hyrjet të përfshira siç tregohet.
sr|Cene {venue}: ulaz, stolovi i flaše|Ulaz i večera|Stolovi sa flašom (ulaz uključen)|Flaše|uključeno ulaza: {n}|ulaz nije uključen|po osobi|u zavisnosti od dostupnosti|Ulaz za muškarce sa pićem|Ulaz za žene sa pićem|Večera u Feelu + veče u Capogiru|Sto, minimalna potrošnja od|1 poklon uz svaku flašu|Osnovna žestoka pića|Rum, viski i likeri|Franciacorta i prosecco|Program za decembar 2026.|Večera uz pevanje uživo|Cena stola je cena izabrane flaše; ulazi uključeni kako je navedeno.
bs|Cijene {venue}: ulaz, stolovi i flaše|Ulaz i večera|Stolovi s flašom (ulaz uključen)|Flaše|uključeno ulaza: {n}|ulaz nije uključen|po osobi|ovisno o dostupnosti|Ulaz za muškarce s pićem|Ulaz za žene s pićem|Večera u Feelu + večer u Capogiru|Sto, minimalna potrošnja od|1 poklon uz svaku flašu|Osnovna žestoka pića|Rum, viski i likeri|Franciacorta i prosecco|Program za decembar 2026.|Večera uz pjevanje uživo|Cijena stola je cijena odabrane flaše; ulazi uključeni kako je navedeno.
mk|Цени {venue}: влез, маси и шишиња|Влез и вечера|Маси со шише (влезот е вклучен)|Шишиња|вклучени влезови: {n}|влезот не е вклучен|по лице|според достапноста|Влез за мажи со пијалак|Влез за жени со пијалак|Вечера во Feel + вечер во Capogiro|Маса, минимална потрошувачка од|1 подарок со секое шише|Основни жестоки пијалаци|Рум, виски и ликери|Франчакорта и просеко|Програма за декември 2026|Вечера со живо пеење|Цената на масата е цената на избраното шише; влезовите се вклучени како што е наведено.
`;

const COPY: Record<string, BgBsListinoCopy> = {};
for (const line of ROWS.trim().split('\n')) {
  const f = line.split('|');
  if (f.length !== 20) throw new Error(`listini BG/BS: riga ${f[0]} con ${f.length} campi`);
  const [lang, heading, entry, tables, bottles, pass, noPass, perPerson, availability, man, woman, dinnerNight, tableMin, freeGift, catBase, catRum, catSparkling, progHeading, dinnerLive, tablesNote] = f;
  COPY[lang] = {
    heading,
    groups: { entry, entryOnly: '', tables, bottles },
    pass,
    noPass,
    perPerson,
    minGuests: 'min. {n} pax',
    availability,
    freeGift,
    items: {
      man,
      woman,
      dinnerNight,
      tableMin,
      guestList: '',
      uniList: '',
      vitaApericenaBox: '',
      qiMeatDinner: '',
      qiSeafoodDinner: '',
      qiTableLounge: '',
      qiTableCentral: '',
      qiTableConsole: '',
      hypeTablePista: '',
      hypeTablePrive: '',
      hypeTableBackstage: '',
    },
    cats: { catBase, catRum, catSparkling, catCombos: '' },
    progHeading,
    dinnerLive,
    tablesNote,
  };
}
// lingua | entryOnly | guestList | uniList (ingressi senza cena, liste del locale)
const ROWS_LISTE = `
en|Entry|Guest-list entry with drink|University-list entry with drink
it|Ingressi|Ingresso in lista nominale con drink|Ingresso lista universitaria con drink
es|Entrada|Entrada en lista con consumición|Entrada lista universitaria con consumición
fr|Entrée|Entrée sur liste avec boisson|Entrée liste étudiante avec boisson
de|Eintritt|Eintritt über Gästeliste mit Drink|Eintritt über Uni-Liste mit Drink
pt|Entrada|Entrada na lista com bebida|Entrada na lista universitária com bebida
nl|Entree|Entree via gastenlijst met drankje|Entree via studentenlijst met drankje
ru|Вход|Вход по списку с напитком|Вход по студенческому списку с напитком
tr|Giriş|Misafir listesiyle giriş, içecek dahil|Üniversite listesiyle giriş, içecek dahil
zh|入场|名单入场（含一杯饮品）|大学生名单入场（含一杯饮品）
ar|الدخول|الدخول عبر قائمة الضيوف مع مشروب|الدخول عبر قائمة الطلاب مع مشروب
bg|Вход|Вход по списък с напитка|Вход по студентски списък с напитка
hr|Ulaz|Ulaz s liste uz piće|Ulaz sa studentske liste uz piće
cs|Vstup|Vstup na jmenný seznam s drinkem|Vstup na studentský seznam s drinkem
da|Entré|Entré på gæsteliste med drink|Entré på studieliste med drink
et|Sissepääs|Sissepääs külalisnimekirjas koos joogiga|Sissepääs üliõpilasnimekirjas koos joogiga
fi|Sisäänpääsy|Sisäänpääsy vieraslistalla, juoma sisältyy|Sisäänpääsy opiskelijalistalla, juoma sisältyy
el|Είσοδος|Είσοδος με λίστα και ποτό|Είσοδος με φοιτητική λίστα και ποτό
hu|Belépő|Belépő vendéglistán itallal|Belépő egyetemista listán itallal
ga|Iontráil|Iontráil ar an liosta aíonna le deoch|Iontráil ar liosta na mac léinn le deoch
lv|Ieeja|Ieeja viesu sarakstā ar dzērienu|Ieeja studentu sarakstā ar dzērienu
lt|Įėjimas|Įėjimas pagal svečių sąrašą su gėrimu|Įėjimas pagal studentų sąrašą su gėrimu
mt|Dħul|Dħul bil-lista tal-mistednin b'xarba|Dħul bil-lista tal-istudenti b'xarba
pl|Wejście|Wejście z listy z drinkiem|Wejście z listy studenckiej z drinkiem
ro|Intrare|Intrare pe listă cu o băutură|Intrare pe lista de studenți cu o băutură
sk|Vstup|Vstup na menný zoznam s drinkom|Vstup na študentský zoznam s drinkom
sl|Vstop|Vstop s seznama gostov s pijačo|Vstop s študentskega seznama s pijačo
sv|Entré|Entré via gästlista med drink|Entré via studentlista med drink
no|Inngang|Inngang på gjesteliste med drink|Inngang på studentliste med drink
is|Aðgangur|Aðgangur á gestalista með drykk|Aðgangur á nemendalista með drykk
uk|Вхід|Вхід за списком із напоєм|Вхід за студентським списком із напоєм
sq|Hyrja|Hyrje me listë me një pije|Hyrje me listën e studentëve me një pije
sr|Ulaz|Ulaz sa liste uz piće|Ulaz sa studentske liste uz piće
bs|Ulaz|Ulaz s liste uz piće|Ulaz sa studentske liste uz piće
mk|Влез|Влез преку листа со пијалак|Влез преку студентска листа со пијалак
`;
for (const line of ROWS_LISTE.trim().split('\n')) {
  const [lang, entryOnly, guestList, uniList, ...rest] = line.split('|');
  if (rest.length || !uniList || !COPY[lang]) throw new Error(`listini BG/BS: riga liste ${lang} non valida`);
  COPY[lang].groups.entryOnly = entryOnly;
  COPY[lang].items.guestList = guestList;
  COPY[lang].items.uniList = uniList;
}

// lingua | minGuests | vitaApericenaBox | qiMeatDinner | qiSeafoodDinner | qiTableLounge | qiTableCentral | qiTableConsole | hypeTablePista | hypeTablePrive | hypeTableBackstage | catCombos
const ROWS_EXTRA_35 = `
en|min. {n} guests|Apericena Box with reserved table (1 drink included)|Friday Singing Dinner (meat menu + club)|Friday Singing Dinner (seafood menu + club)|Lounge VIP Table|Central Lateral Privé Table|DJ Console & Top Privé Table|Dancefloor VIP Table|Elevated Privé Table|Backstage Console VIP Table|Bottle Show Combos (All or Nothing Show)
it|min. {n} persone|Apericena Box con tavolo riservato (1 drink incluso)|Cena Cantata del venerdì (menù carne + serata)|Cena Cantata del venerdì (menù pesce + serata)|Tavolo Salotto Lounge|Tavolo Privé Centrale Laterale|Tavolo Consolle & Top Privé|Tavolo Pista|Tavolo Privé|Tavolo Backstage Consolle|Combo Bottle Show (All or Nothing Show)
es|mín. {n} personas|Apericena Box con mesa reservada (1 copa incluida)|Cena Cantada de viernes (menú carne + club)|Cena Cantada de viernes (menú pescado + club)|Mesa Salón Lounge|Mesa Privé Central Lateral|Mesa Cabina DJ y Top Privé|Mesa Pista|Mesa Privé|Mesa Backstage Cabina|Combos Bottle Show (All or Nothing Show)
fr|min. {n} personnes|Apericena Box avec table réservée (1 boisson incluse)|Dîner Chantant du vendredi (menu viande + club)|Dîner Chantant du vendredi (menu poisson + club)|Table Salon Lounge|Table Carré Central Latéral|Table Console DJ & Top Privé|Table Piste|Table Carré Privé|Table Backstage Console|Combos Bottle Show (All or Nothing Show)
de|mind. {n} Gäste|Apericena-Box mit reserviertem Tisch (inkl. 1 Drink)|Freitags-Singing-Dinner (Fleischmenü + Club)|Freitags-Singing-Dinner (Fischmenü + Club)|Lounge-VIP-Tisch|Zentraler Seiten-Privé-Tisch|DJ-Console- & Top-Privé-Tisch|Dancefloor-Tisch|Privé-Tisch|Backstage-Console-Tisch|Bottle-Show-Combos (All or Nothing Show)
pt|mín. {n} pessoas|Apericena Box com mesa reservada (1 bebida incluída)|Jantar Cantado de sexta (menu carne + balada)|Jantar Cantado de sexta (menu peixe + balada)|Mesa Lounge VIP|Mesa Privé Central Lateral|Mesa Cabine DJ & Top Privé|Mesa Pista|Mesa Camarote Privé|Mesa Backstage Cabine|Combos Bottle Show (All or Nothing Show)
nl|min. {n} gasten|Apericena Box met gereserveerde tafel (incl. 1 drankje)|Vrijdag Singing Dinner (vleesmenu + club)|Vrijdag Singing Dinner (vismenu + club)|Lounge VIP-tafel|Centrale Privé-tafel|DJ- Booth & Top Privé-tafel|Dansvloer VIP-tafel|Privé-tafel|Backstage VIP-tafel|Bottle Show-combo's (All or Nothing Show)
ru|мин. {n} чел.|Apericena Box с бронированным столом (1 напиток включён)|Пятничный ужин с вокалом (мясное меню + клуб)|Пятничный ужин с вокалом (рыбное меню + клуб)|Стол Lounge VIP|Центральный боковой стол Privé|Стол у DJ-пульта и Top Privé|Стол у танцпола|Стол Privé|Стол Backstage у сцены|Комбо Bottle Show (All or Nothing Show)
tr|en az {n} kişi|Rezerve masalı Apericena Box (1 içecek dahil)|Cuma Şarkılı Akşam Yemeği (et menüsü + kulüp)|Cuma Şarkılı Akşam Yemeği (balık menüsü + kulüp)|Lounge VIP Masa|Merkez Yan Privé Masa|DJ Kabini ve Top Privé Masa|Pist VIP Masa|Privé Masa|Backstage VIP Masa|Bottle Show Komboları (All or Nothing Show)
zh|至少 {n} 人|Apericena 餐盒含预留座位（含 1 杯饮品）|周五驻唱晚宴（肉类菜单 + 夜店）|周五驻唱晚宴（海鲜菜单 + 夜店）|Lounge 贵宾卡座|中央侧区 Privé 卡座|DJ 台与顶级 Privé 卡座|舞池卡座|Privé 贵宾卡座|后台 Backstage 卡座|灯光秀酒水套餐（All or Nothing Show）
ar|الحد الأدنى {n} أشخاص|صندوق أبيريتشينا مع طاولة محجوزة (يشمل مشروباً)|عشاء غنائي يوم الجمعة (قائمة لحوم + النادي)|عشاء غنائي يوم الجمعة (قائمة مأكولات بحرية + النادي)|طاولة لاونج VIP|طاولة بريفيه مركزية جانبية|طاولة منصة الدي جي وتوب بريفيه|طاولة ساحة الرقص|طاولة بريفيه VIP|طاولة باك ستيج خلف الدي جي|باقات استعراض الزجاجات (All or Nothing Show)
bg|мин. {n} гости|Apericena Box с резервирана маса (вкл. 1 напитка)|Петъчна пееща вечеря (месно меню + клуб)|Петъчна пееща вечеря (рибно меню + клуб)|Маса Lounge VIP|Централна странична маса Privé|Маса до DJ пулта и Top Privé|Маса на дансинга|Маса Privé|Маса Backstage|Комбо пакети Bottle Show (All or Nothing Show)
hr|min. {n} osoba|Apericena Box s rezerviranim stolom (1 piće uključeno)|Petak večera uz pjevanje (mesni meni + klub)|Petak večera uz pjevanje (riblji meni + klub)|Lounge VIP stol|Središnji bočni Privé stol|DJ pult i Top Privé stol|Stol uz podij|Privé stol|Backstage VIP stol|Bottle Show paketi (All or Nothing Show)
cs|min. {n} osob|Apericena Box s rezervovaným stolem (1 drink v ceně)|Páteční zpívaná večeře (masové menu + klub)|Páteční zpívaná večeře (rybí menu + klub)|Stůl Lounge VIP|Centrální boční stůl Privé|Stůl u DJ pultu a Top Privé|Stůl u parketu|Stůl Privé|Stůl Backstage|Komba Bottle Show (All or Nothing Show)
da|min. {n} gæster|Apericena Box med reserveret bord (inkl. 1 drink)|Fredags-syngemiddag (kødmenu + klub)|Fredags-syngemiddag (fiskemenu + klub)|Lounge VIP-bord|Centralt side-Privé-bord|DJ-pult & Top Privé-bord|Dansegulv VIP-bord|Privé-bord|Backstage VIP-bord|Bottle Show-pakker (All or Nothing Show)
et|min {n} külalist|Apericena Box broneeritud lauaga (1 jook hinnas)|Reedene lauluõhtusöök (lihamenüü + klubi)|Reedene lauluõhtusöök (kalamenüü + klubi)|Lounge VIP-laud|Keskne külgmine Privé-laud|DJ-puldi ja Top Privé laud|Tantsupõranda laud|Privé-laud|Backstage VIP-laud|Bottle Show paketid (All or Nothing Show)
fi|väh. {n} vierasta|Apericena Box varatulla pöydällä (sis. 1 juoman)|Perjantain lauluillallinen (lihamenu + klubi)|Perjantain lauluillallinen (kalamenu + klubi)|Lounge VIP -pöytä|Keskeinen sivu-Privé-pöytä|DJ-koppi & Top Privé -pöytä|Tanssilattian VIP-pöytä|Privé-pöytä|Backstage VIP -pöytä|Bottle Show -paketit (All or Nothing Show)
el|τουλάχιστον {n} άτομα|Apericena Box με κρατημένο τραπέζι (1 ποτό)|Παρασκευή Δείπνο με Τραγούδι (μενού κρέατος + κλαμπ)|Παρασκευή Δείπνο με Τραγούδι (μενού ψαριού + κλαμπ)|Τραπέζι Lounge VIP|Κεντρικό Πλαϊνό Τραπέζι Privé|Τραπέζι Κονσόλας DJ & Top Privé|Τραπέζι Πίστας|Τραπέζι Privé|Τραπέζι Backstage|Πακέτα Bottle Show (All or Nothing Show)
hu|min. {n} fő|Apericena Box foglalt asztallal (1 itallal)|Pénteki énekes vacsora (húsmenü + klub)|Pénteki énekes vacsora (halmenü + klub)|Lounge VIP asztal|Középső oldalsó Privé asztal|DJ-pult és Top Privé asztal|Tánctéri VIP asztal|Privé asztal|Backstage VIP asztal|Bottle Show csomagok (All or Nothing Show)
ga|ar a laghad {n} aoi|Bosca Apericena le bord in áirithe (1 deoch san áireamh)|Dinnéar Ceoil Aoine (biachlár feola + club)|Dinnéar Ceoil Aoine (biachlár éisc + club)|Bord Lounge VIP|Bord Privé Lárnach Taobh|Bord Consól DJ & Top Privé|Bord Urlár Rince|Bord Privé|Bord Backstage|Pacáistí Bottle Show (All or Nothing Show)
lv|min. {n} viesi|Apericena Box ar rezervētu galdu (iekļauts 1 dzēriens)|Piektdienas dziedošās vakariņas (gaļas ēdienkarte + klubs)|Piektdienas dziedošās vakariņas (zivju ēdienkarte + klubs)|Lounge VIP galds|Centrālais sānu Privé galds|DJ pults un Top Privé galds|Deju grīdas galds|Privé galds|Backstage VIP galds|Bottle Show komplekti (All or Nothing Show)
lt|min. {n} svečiai|Apericena Box su rezervuotu staliuku (1 gėrimas įskaičiuotas)|Penktadienio dainuojanti vakarienė (mėsos meniu + klubas)|Penktadienio dainuojanti vakarienė (žuvies meniu + klubas)|Lounge VIP staliukas|Centrinis šoninis Privé staliukas|DJ pulto ir Top Privé staliukas|Šokių aikštelės staliukas|Privé staliukas|Backstage VIP staliukas|Bottle Show rinkiniai (All or Nothing Show)
mt|min. {n} mistednin|Apericena Box b'mejda riservata (xarba inkluża)|Ikla Kantata tal-Ġimgħa (menu laħam + klabb)|Ikla Kantata tal-Ġimgħa (menu ħut + klabb)|Mejda Lounge VIP|Mejda Privé Ċentrali Laterali|Mejda Console DJ u Top Privé|Mejda Pista|Mejda Privé|Mejda Backstage|Pakketti Bottle Show (All or Nothing Show)
pl|min. {n} osób|Apericena Box z rezerwowanym stolikiem (1 drink w cenie)|Piątkowa kolacja śpiewana (menu mięsne + klub)|Piątkowa kolacja śpiewana (menu rybne + klub)|Stolik Lounge VIP|Centralny boczny stolik Privé|Stolik DJ Console i Top Privé|Stolik przy parkiecie|Stolik Privé|Stolik Backstage|Pakiety Bottle Show (All or Nothing Show)
ro|min. {n} persoane|Apericena Box cu masă rezervată (1 băutură inclusă)|Cină Cântată de vineri (meniu carne + club)|Cină Cântată de vineri (meniu pește + club)|Masă Lounge VIP|Masă Privé Centrală Laterală|Masă Pupitru DJ & Top Privé|Masă Ring|Masă Privé|Masă Backstage|Pachete Bottle Show (All or Nothing Show)
sk|min. {n} osôb|Apericena Box s rezervovaným stolom (1 drink v cene)|Piatková spievaná večera (mäsové menu + klub)|Piatková spievaná večera (rybie menu + klub)|Stôl Lounge VIP|Centrálny bočný stôl Privé|Stôl pri DJ pulte a Top Privé|Stôl pri parkete|Stôl Privé|Stôl Backstage|Balíčky Bottle Show (All or Nothing Show)
sl|min. {n} gostov|Apericena Box z rezervirano mizo (1 pijača vključena)|Petkova pojoča večerja (mesni meni + klub)|Petkova pojoča večerja (ribji meni + klub)|Miza Lounge VIP|Osrednja stranska miza Privé|Miza ob DJ pultu in Top Privé|Miza ob plesišču|Miza Privé|Miza Backstage|Paketi Bottle Show (All or Nothing Show)
sv|min. {n} gäster|Apericena Box med reserverat bord (inkl. 1 drink)|Fredagsmiddag med sång (köttmeny + klubb)|Fredagsmiddag med sång (fiskmeny + klubb)|Lounge VIP-bord|Centralt sido-Privé-bord|DJ-bås & Top Privé-bord|Dansgolvsbord|Privé-bord|Backstage VIP-bord|Bottle Show-paket (All or Nothing Show)
no|min. {n} gjester|Apericena Box med reservert bord (inkl. 1 drink)|Fredagsmiddag med sang (kjøttmeny + klubb)|Fredagsmiddag med sang (fiskemeny + klubb)|Lounge VIP-bord|Sentralt side-Privé-bord|DJ-pult & Top Privé-bord|Dansegulvbord|Privé-bord|Backstage VIP-bord|Bottle Show-pakker (All or Nothing Show)
is|lágm. {n} gestir|Apericena Box með fráteknu borði (1 drykkur innifalinn)|Föstudagskvöldverður með söng (kjötseðill + klúbbur)|Föstudagskvöldverður með söng (fiskseðill + klúbbur)|Lounge VIP borð|Miðlægt hliðar-Privé borð|DJ-borð & Top Privé borð|Dansgólfsborð|Privé borð|Backstage VIP borð|Bottle Show pakkar (All or Nothing Show)
uk|мін. {n} гостей|Apericena Box із заброньованим столом (1 напій включено)|П’ятнична співоча вечеря (м’ясне меню + клуб)|П’ятнична співоча вечеря (рибне меню + клуб)|Стіл Lounge VIP|Центральний бічний стіл Privé|Стіл біля DJ-пульта і Top Privé|Стіл біля танцполу|Стіл Privé|Стіл Backstage|Комбо Bottle Show (All or Nothing Show)
sq|min. {n} persona|Apericena Box me tavolinë të rezervuar (1 pije e përfshirë)|Darkë me këngë të premten (menu mishi + klub)|Darkë me këngë të premten (menu peshku + klub)|Tavolinë Lounge VIP|Tavolinë Privé Qendrore Anësore|Tavolinë Konzola DJ & Top Privé|Tavolinë Pista|Tavolinë Privé|Tavolinë Backstage|Paketa Bottle Show (All or Nothing Show)
sr|min. {n} osoba|Apericena Box sa rezervisanim stolom (1 piće uključeno)|Petak večera uz pevanje (mesni meni + klub)|Petak večera uz pevanje (riblji meni + klub)|Lounge VIP sto|Centralni bočni Privé sto|DJ pult i Top Privé sto|Sto uz podijum|Privé sto|Backstage VIP sto|Bottle Show paketi (All or Nothing Show)
bs|min. {n} osoba|Apericena Box s rezervisanim stolom (1 piće uključeno)|Petak večera uz pjevanje (mesni meni + klub)|Petak večera uz pjevanje (riblji meni + klub)|Lounge VIP sto|Centralni bočni Privé sto|DJ pult i Top Privé sto|Sto uz podij|Privé sto|Backstage VIP sto|Bottle Show paketi (All or Nothing Show)
mk|мин. {n} гости|Apericena Box со резервирана маса (вкл. 1 пијалак)|Петочна распеана вечера (месно мени + клуб)|Петочна распеана вечера (рибно мени + клуб)|Маса Lounge VIP|Централна странична маса Privé|Маса до DJ пулт и Top Privé|Маса на подиум|Маса Privé|Маса Backstage|Комбо пакети Bottle Show (All or Nothing Show)
`;
for (const line of ROWS_EXTRA_35.trim().split('\n')) {
  const f = line.split('|');
  if (f.length !== 12 || !COPY[f[0]]) throw new Error(`listini BG/BS: riga extra ${f[0]} non valida (${f.length})`);
  const [lang, minGuests, vitaApericenaBox, qiMeatDinner, qiSeafoodDinner, qiTableLounge, qiTableCentral, qiTableConsole, hypeTablePista, hypeTablePrive, hypeTableBackstage, catCombos] = f;
  COPY[lang].minGuests = minGuests;
  COPY[lang].items.vitaApericenaBox = vitaApericenaBox;
  COPY[lang].items.qiMeatDinner = qiMeatDinner;
  COPY[lang].items.qiSeafoodDinner = qiSeafoodDinner;
  COPY[lang].items.qiTableLounge = qiTableLounge;
  COPY[lang].items.qiTableCentral = qiTableCentral;
  COPY[lang].items.qiTableConsole = qiTableConsole;
  COPY[lang].items.hypeTablePista = hypeTablePista;
  COPY[lang].items.hypeTablePrive = hypeTablePrive;
  COPY[lang].items.hypeTableBackstage = hypeTableBackstage;
  COPY[lang].cats.catCombos = catCombos;
}
export const BG_BS_LISTINO_LOCALES = Object.keys(COPY);

export function getBgBsListinoCopy35(locale: string): BgBsListinoCopy {
  return COPY[locale] || COPY.en;
}

/** Il listino Setai è quello del sabato («Saturday / Winter 2026»): sulle altre serate Setai non si mostra. */
const LISTINO_ONLY_ON_DAY: Partial<Record<string, string>> = {
  'v-setai-bergamo': 'saturday',
  'v-zero-club-bergamo': 'friday',
  'v-hype-club-bergamo': 'saturday',
};
export function getBgBsListinoForNight(venueId: string, day?: string): BgBsGroup[] | null {
  const only = LISTINO_ONLY_ON_DAY[venueId];
  if (only && (day || '').toLowerCase() !== only) return null;
  return getBgBsListino(venueId);
}

export function getBgBsListino(venueId: string): BgBsGroup[] | null {
  const g = BG_BS_LISTINI[venueId as BergamoBresciaVenueId];
  return g && g.length ? g : null;
}

/** Etichetta del gruppo: «Tavoli con bottiglia (ingressi inclusi)» solo dove il listino lo dice (Setai); altrove senza parentesi. */
export function bgBsGroupLabel(group: BgBsGroup, copy: BgBsListinoCopy): string {
  const label = copy.groups[group.key];
  return group.key === 'tables' && !group.note ? label.replace(/\s*[（(][^）)]*[）)]\s*$/, '') : label;
}

export function bgBsItemName(item: BgBsItem, copy: BgBsListinoCopy): string {
  return item.key ? copy.items[item.key] : item.name || '';
}
export function bgBsCatName(cat: BgBsCategory, copy: BgBsListinoCopy): string {
  return cat.key ? copy.cats[cat.key] : cat.name || '';
}
export function bgBsDetailLabel(d: BgBsDetail, copy: BgBsListinoCopy): string {
  switch (d.kind) {
    case 'pass':
      return copy.pass.replace('{n}', String(d.n));
    case 'noPass':
      return copy.noPass;
    case 'perPerson':
      return copy.perPerson;
    case 'minGuests':
      return copy.minGuests.replace('{n}', String(d.n));
    case 'availability':
      return copy.availability;
    case 'freeGift':
      return copy.freeGift;
  }
}

/** Date del programma Capogiro ancora da venire (fuso Europe/Rome). */
export function upcomingCapogiroDates(now: Date = new Date()) {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(now);
  return CAPOGIRO_DECEMBER_2026.filter((r) => r.date >= today);
}

/** Riga di sintesi per llms.txt / llms-full.txt nella lingua del file: voci brevi per intero, gruppi lunghi come numero e forchetta. */
export function bgBsListinoSummary(venueId: string, locale = 'en'): string | null {
  const groups = getBgBsListino(venueId);
  if (!groups) return null;
  const copy = getBgBsListinoCopy35(locale);
  const eur = (n: number) => `€${n.toLocaleString('en-US')}`;
  return groups
    .map((g) => {
      const items = g.categories.flatMap((c) => c.items);
      if (items.length <= 3) {
        // voci con chiave tradotta («Ingresso uomo con drink», «Tavolo, spesa minima da») si spiegano da sole: niente etichetta del gruppo (tetto di 100 KB di llms.txt)
        const label = items.every((i) => i.key) ? '' : `${bgBsGroupLabel(g, copy)}: `;
        return `${label}${items
          .map((i) => `${bgBsItemName(i, copy)} ${eur(i.price)}${(i.details || []).map((d) => ` (${bgBsDetailLabel(d, copy)})`).join('')}`)
          .join('; ')}`;
      }
      const prices = items.map((i) => i.price);
      return `${bgBsGroupLabel(g, copy)}: ${items.length} · ${eur(Math.min(...prices))}–${eur(Math.max(...prices))}`;
    })
    .join(' · ');
}
