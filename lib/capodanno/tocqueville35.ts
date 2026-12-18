/**
 * Capodanno 2027 · Tocqueville 13 Milano (Via Alessio di Tocqueville 13, Corso Como)
 * «DomPerignon Party» · 31 dicembre 2026 · 23:30 – 06:00 · hip hop, reggaeton, afrohouse.
 * Fonte unica: listino ufficiale «first release» confermato dal locale (18 dic 2026).
 * Niente buffet né cenone. Ingresso in cassa 70 € solo informativo (non in vendita online).
 * 35 lingue. L'ordine dei tier è identico in tutte le lingue (l'indice 2 è la riga «in cassa»).
 */
import type { LocaleCode } from '@/lib/i18n/localeRegistry';
import type { CapodannoEventTier, CapodannoLocalizedEventContent } from '@/lib/capodanno/repvblic35';

export const TOCQUEVILLE_NYE_SLUG = 'capodanno-tocqueville-13-milano';
const ADDR = 'Via Alessio di Tocqueville 13 (Corso Como), 20154 Milano';
const HOURS = '23:30 – 06:00';
const PARTY = 'DomPerignon Party';
const WA = '+39 351 912 7047';

/** Indice del tier per ogni SKU checkout (stesso ordine in tutte le lingue). */
export const TOCQUEVILLE_SKU_TIER_INDEX: Readonly<Record<string, number>> = {
  'tocqueville-13-presale-lady-35': 0,
  'tocqueville-13-presale-man-45': 1,
  'tocqueville-13-table-pista-600': 3,
  'tocqueville-13-table-palchetto-underground-900': 4,
  'tocqueville-13-table-groundfloor-prive-1200': 5,
  'tocqueville-13-table-groundfloor-super-prive-2000': 6,
  'tocqueville-13-table-underground-prive-1200': 7,
  'tocqueville-13-table-underground-super-prive-2500': 8,
};

type Sep = '.' | ',' | ' ';
interface Dict {
  /** separatore delle migliaia e posizione del simbolo */
  sep: Sep;
  euroFirst?: boolean;
  nye: string;
  date: string;
  presale: string;
  lady: string;
  man: string;
  oneDrink: string;
  door: string;
  atDoor: string;
  doorNote: string;
  table: string;
  maxMixed: string;
  twoPremium: string;
  threeList: string;
  bottles: string;
  from: string;
  music: string;
  dress: string;
  adults: string;
  tablesWord: string;
  book: string;
  source: string;
  descLead: string;
}

function eur(d: Dict, n: number): string {
  const raw = String(n);
  const grouped = n >= 1000 ? `${raw.slice(0, raw.length - 3)}${d.sep === ' ' ? ' ' : d.sep}${raw.slice(-3)}` : raw;
  return d.euroFirst ? `€${grouped}` : `${grouped} €`;
}

const D: Record<LocaleCode, Dict> = {
  it: {
    sep: '.', nye: 'Capodanno 2027', date: 'Giovedì 31 dicembre 2026', presale: 'Prevendita', lady: 'Donna', man: 'Uomo',
    oneDrink: 'un drink compreso', door: 'Ingresso senza prevendita', atDoor: 'in cassa',
    doorNote: 'Prezzo alla porta la sera del 31 dicembre, solo in cassa: con la prevendita si risparmia',
    table: 'Tavolo', maxMixed: 'max 10 ingressi misti', twoPremium: 'Due bottiglie premium comprese',
    threeList: 'Tre bottiglie da listino comprese', bottles: 'Bottiglie da listino comprese', from: 'da',
    music: 'hip hop, reggaeton e afrohouse', dress: 'Abbigliamento curato · selezione all’ingresso · solo 18+',
    adults: 'Solo maggiorenni (18+), selezione all’ingresso, abbigliamento curato', tablesWord: 'Tavoli',
    book: `Acquista online su nightlifemilan.com o scrivi su WhatsApp ${WA}`,
    source: 'Listino ufficiale del Capodanno 2027 confermato dal Tocqueville 13 (first release).',
    descLead: 'Capodanno 2027 al Tocqueville 13, in Corso Como',
  },
  en: {
    sep: ',', euroFirst: true, nye: 'New Year’s Eve 2027', date: 'Thursday, December 31, 2026', presale: 'Presale', lady: 'Lady', man: 'Man',
    oneDrink: 'one drink included', door: 'Entry without presale', atDoor: 'at the door',
    doorNote: 'Door price on the night of December 31, box office only: the presale costs less',
    table: 'Table', maxMixed: 'up to 10 mixed guests', twoPremium: 'Two premium bottles included',
    threeList: 'Three bottles from the price list included', bottles: 'Bottles from the price list included', from: 'from',
    music: 'hip hop, reggaeton and afrohouse', dress: 'Smart, well-groomed attire · door selection · 18+ only',
    adults: 'Over-18s only, door selection, smart attire', tablesWord: 'Tables',
    book: `Book online on nightlifemilan.com or message WhatsApp ${WA}`,
    source: 'Official New Year’s Eve 2027 price list confirmed by Tocqueville 13 (first release).',
    descLead: 'New Year’s Eve 2027 at Tocqueville 13, Corso Como',
  },
  es: {
    sep: '.', nye: 'Nochevieja 2027', date: 'Jueves 31 de diciembre de 2026', presale: 'Preventa', lady: 'Mujer', man: 'Hombre',
    oneDrink: 'una copa incluida', door: 'Entrada sin preventa', atDoor: 'en taquilla',
    doorNote: 'Precio en la puerta la noche del 31 de diciembre, solo en taquilla: con la preventa ahorras',
    table: 'Mesa', maxMixed: 'máx. 10 entradas mixtas', twoPremium: 'Dos botellas premium incluidas',
    threeList: 'Tres botellas de la carta incluidas', bottles: 'Botellas de la carta incluidas', from: 'desde',
    music: 'hip hop, reguetón y afrohouse', dress: 'Vestimenta cuidada · selección en la puerta · solo +18',
    adults: 'Solo mayores de 18, selección en la puerta, vestimenta cuidada', tablesWord: 'Mesas',
    book: `Compra online en nightlifemilan.com o escribe por WhatsApp al ${WA}`,
    source: 'Lista de precios oficial de Nochevieja 2027 confirmada por Tocqueville 13 (first release).',
    descLead: 'Nochevieja 2027 en Tocqueville 13, en Corso Como',
  },
  fr: {
    sep: ' ', nye: 'Nouvel An 2027', date: 'Jeudi 31 décembre 2026', presale: 'Prévente', lady: 'Femme', man: 'Homme',
    oneDrink: 'une consommation incluse', door: 'Entrée sans prévente', atDoor: 'à la caisse',
    doorNote: 'Prix à l’entrée le soir du 31 décembre, uniquement à la caisse : la prévente revient moins cher',
    table: 'Table', maxMixed: '10 entrées mixtes max.', twoPremium: 'Deux bouteilles premium incluses',
    threeList: 'Trois bouteilles de la carte incluses', bottles: 'Bouteilles de la carte incluses', from: 'à partir de',
    music: 'hip-hop, reggaeton et afrohouse', dress: 'Tenue soignée · sélection à l’entrée · 18 ans et plus',
    adults: 'Réservé aux majeurs (18+), sélection à l’entrée, tenue soignée', tablesWord: 'Tables',
    book: `Réservez en ligne sur nightlifemilan.com ou écrivez sur WhatsApp au ${WA}`,
    source: 'Tarifs officiels du Nouvel An 2027 confirmés par le Tocqueville 13 (first release).',
    descLead: 'Nouvel An 2027 au Tocqueville 13, Corso Como',
  },
  de: {
    sep: '.', nye: 'Silvester 2027', date: 'Donnerstag, 31. Dezember 2026', presale: 'Vorverkauf', lady: 'Damen', man: 'Herren',
    oneDrink: 'ein Getränk inklusive', door: 'Eintritt ohne Vorverkauf', atDoor: 'an der Abendkasse',
    doorNote: 'Preis an der Tür am Abend des 31. Dezember, nur an der Abendkasse: im Vorverkauf ist es günstiger',
    table: 'Tisch', maxMixed: 'max. 10 gemischte Gäste', twoPremium: 'Zwei Premium-Flaschen inklusive',
    threeList: 'Drei Flaschen aus der Karte inklusive', bottles: 'Flaschen aus der Karte inklusive', from: 'ab',
    music: 'Hip-Hop, Reggaeton und Afrohouse', dress: 'Gepflegte Kleidung · Türauswahl · nur ab 18',
    adults: 'Nur ab 18 Jahren, Türauswahl, gepflegte Kleidung', tablesWord: 'Tische',
    book: `Online buchen auf nightlifemilan.com oder per WhatsApp an ${WA}`,
    source: 'Offizielle Silvester-Preisliste 2027, vom Tocqueville 13 bestätigt (first release).',
    descLead: 'Silvester 2027 im Tocqueville 13 am Corso Como',
  },
  pt: {
    sep: '.', nye: 'Réveillon 2027', date: 'Quinta-feira, 31 de dezembro de 2026', presale: 'Pré-venda', lady: 'Mulher', man: 'Homem',
    oneDrink: 'uma bebida incluída', door: 'Entrada sem pré-venda', atDoor: 'na bilheteira',
    doorNote: 'Preço à porta na noite de 31 de dezembro, só na bilheteira: na pré-venda fica mais barato',
    table: 'Mesa', maxMixed: 'máx. 10 entradas mistas', twoPremium: 'Duas garrafas premium incluídas',
    threeList: 'Três garrafas da carta incluídas', bottles: 'Garrafas da carta incluídas', from: 'desde',
    music: 'hip hop, reggaeton e afrohouse', dress: 'Roupa cuidada · seleção à entrada · só maiores de 18',
    adults: 'Só maiores de 18 anos, seleção à entrada, roupa cuidada', tablesWord: 'Mesas',
    book: `Compre online em nightlifemilan.com ou escreva no WhatsApp para ${WA}`,
    source: 'Tabela de preços oficial do Réveillon 2027 confirmada pelo Tocqueville 13 (first release).',
    descLead: 'Réveillon 2027 no Tocqueville 13, em Corso Como',
  },
  nl: {
    sep: '.', euroFirst: true, nye: 'Oud en Nieuw 2027', date: 'Donderdag 31 december 2026', presale: 'Voorverkoop', lady: 'Dames', man: 'Heren',
    oneDrink: 'één drankje inbegrepen', door: 'Entree zonder voorverkoop', atDoor: 'aan de kassa',
    doorNote: 'Deurprijs op de avond van 31 december, alleen aan de kassa: in de voorverkoop ben je goedkoper uit',
    table: 'Tafel', maxMixed: 'max. 10 gemengde gasten', twoPremium: 'Twee premium flessen inbegrepen',
    threeList: 'Drie flessen van de kaart inbegrepen', bottles: 'Flessen van de kaart inbegrepen', from: 'vanaf',
    music: 'hiphop, reggaeton en afrohouse', dress: 'Verzorgde kleding · deurselectie · alleen 18+',
    adults: 'Alleen 18+, deurselectie, verzorgde kleding', tablesWord: 'Tafels',
    book: `Boek online op nightlifemilan.com of stuur een WhatsApp naar ${WA}`,
    source: 'Officiële prijslijst Oud en Nieuw 2027, bevestigd door Tocqueville 13 (first release).',
    descLead: 'Oud en Nieuw 2027 in Tocqueville 13 aan de Corso Como',
  },
  ru: {
    sep: ' ', nye: 'Новый год 2027', date: 'Четверг, 31 декабря 2026', presale: 'Предпродажа', lady: 'женский', man: 'мужской',
    oneDrink: 'один напиток включён', door: 'Вход без предпродажи', atDoor: 'на кассе',
    doorNote: 'Цена на входе вечером 31 декабря, только на кассе: в предпродаже дешевле',
    table: 'Стол', maxMixed: 'до 10 гостей, смешанная компания', twoPremium: 'Две премиальные бутылки включены',
    threeList: 'Три бутылки из карты включены', bottles: 'Бутылки из карты включены', from: 'от',
    music: 'хип-хоп, реггетон и афрохаус', dress: 'Опрятный стильный образ · фейс-контроль · только 18+',
    adults: 'Только 18+, фейс-контроль на входе, опрятный стильный образ', tablesWord: 'Столы',
    book: `Покупка онлайн на nightlifemilan.com или в WhatsApp ${WA}`,
    source: 'Официальный прайс Нового года 2027, подтверждённый Tocqueville 13 (first release).',
    descLead: 'Новый год 2027 в Tocqueville 13 на Корсо Комо',
  },
  tr: {
    sep: '.', nye: 'Yılbaşı 2027', date: '31 Aralık 2026 Perşembe', presale: 'Ön satış', lady: 'Kadın', man: 'Erkek',
    oneDrink: 'bir içki dahil', door: 'Ön satışsız giriş', atDoor: 'gişede',
    doorNote: '31 Aralık gecesi kapı fiyatı, yalnızca gişede: ön satış daha uygun',
    table: 'Masa', maxMixed: 'en fazla 10 karma misafir', twoPremium: 'İki premium şişe dahil',
    threeList: 'Menüden üç şişe dahil', bottles: 'Menüden şişeler dahil', from: 'başlayan fiyatlarla',
    music: 'hip hop, reggaeton ve afrohouse', dress: 'Özenli kıyafet · kapıda seçim · yalnızca 18+',
    adults: 'Yalnızca 18 yaş üstü, kapıda seçim, özenli kıyafet', tablesWord: 'Masalar',
    book: `nightlifemilan.com üzerinden online satın alın ya da WhatsApp ${WA} numarasına yazın`,
    source: 'Tocqueville 13 tarafından onaylanan resmi Yılbaşı 2027 fiyat listesi (first release).',
    descLead: 'Corso Como’daki Tocqueville 13’te Yılbaşı 2027',
  },
  zh: {
    sep: ',', euroFirst: true, nye: '2027跨年夜', date: '2026年12月31日（周四）', presale: '预售', lady: '女士', man: '男士',
    oneDrink: '含一杯饮品', door: '无预售现场入场', atDoor: '现场售票处',
    doorNote: '12月31日当晚门口价格，仅限现场售票处购买：预售更划算',
    table: '卡座', maxMixed: '最多10位男女宾客', twoPremium: '含两瓶高级酒',
    threeList: '含酒单内三瓶酒', bottles: '含酒单内酒水', from: '起',
    music: '嘻哈、雷鬼动与非洲浩室', dress: '着装得体 · 门口筛选 · 仅限18岁以上',
    adults: '仅限18岁以上，门口筛选，着装得体', tablesWord: '卡座',
    book: `可在 nightlifemilan.com 在线购买，或通过 WhatsApp ${WA} 联系`,
    source: 'Tocqueville 13 确认的2027跨年夜官方价目表（first release）。',
    descLead: 'Corso Como 的 Tocqueville 13 2027跨年夜',
  },
  ar: {
    sep: ',', nye: 'رأس السنة 2027', date: 'الخميس 31 ديسمبر 2026', presale: 'بيع مسبق', lady: 'سيدات', man: 'رجال',
    oneDrink: 'مشروب واحد مشمول', door: 'دخول بدون بيع مسبق', atDoor: 'عند شباك التذاكر',
    doorNote: 'سعر الباب ليلة 31 ديسمبر، عند شباك التذاكر فقط: البيع المسبق أوفر',
    table: 'طاولة', maxMixed: 'حتى 10 ضيوف مختلطين', twoPremium: 'زجاجتان فاخرتان مشمولتان',
    threeList: 'ثلاث زجاجات من القائمة مشمولة', bottles: 'زجاجات من القائمة مشمولة', from: 'ابتداءً من',
    music: 'هيب هوب وريغيتون وأفروهاوس', dress: 'مظهر أنيق · اختيار عند الباب · 18+ فقط',
    adults: 'للبالغين فقط (18+)، اختيار عند الباب، مظهر أنيق', tablesWord: 'الطاولات',
    book: `اشترِ عبر الإنترنت على nightlifemilan.com أو راسلنا على واتساب ${WA}`,
    source: 'قائمة الأسعار الرسمية لرأس السنة 2027 المؤكدة من Tocqueville 13 (first release).',
    descLead: 'رأس السنة 2027 في Tocqueville 13 في كورسو كومو',
  },
  bg: {
    sep: ' ', nye: 'Нова година 2027', date: 'Четвъртък, 31 декември 2026', presale: 'Предварителна продажба', lady: 'жени', man: 'мъже',
    oneDrink: 'едно питие включено', door: 'Вход без предварителна продажба', atDoor: 'на касата',
    doorNote: 'Цена на входа вечерта на 31 декември, само на касата: предварително е по-изгодно',
    table: 'Маса', maxMixed: 'до 10 смесени гости', twoPremium: 'Две премиум бутилки включени',
    threeList: 'Три бутилки от листата включени', bottles: 'Бутилки от листата включени', from: 'от',
    music: 'хип-хоп, регетон и афрохаус', dress: 'Спретнато облекло · селекция на входа · само 18+',
    adults: 'Само пълнолетни (18+), селекция на входа, спретнато облекло', tablesWord: 'Маси',
    book: `Купете онлайн на nightlifemilan.com или пишете в WhatsApp на ${WA}`,
    source: 'Официален ценоразпис за Нова година 2027, потвърден от Tocqueville 13 (first release).',
    descLead: 'Нова година 2027 в Tocqueville 13 на Корсо Комо',
  },
  hr: {
    sep: '.', nye: 'Doček Nove godine 2027', date: 'Četvrtak, 31. prosinca 2026.', presale: 'Pretprodaja', lady: 'žene', man: 'muškarci',
    oneDrink: 'jedno piće uključeno', door: 'Ulaz bez pretprodaje', atDoor: 'na blagajni',
    doorNote: 'Cijena na ulazu 31. prosinca navečer, samo na blagajni: u pretprodaji je povoljnije',
    table: 'Stol', maxMixed: 'do 10 mješovitih gostiju', twoPremium: 'Dvije premium boce uključene',
    threeList: 'Tri boce s cjenika uključene', bottles: 'Boce s cjenika uključene', from: 'od',
    music: 'hip hop, reggaeton i afrohouse', dress: 'Uredna odjeća · selekcija na ulazu · samo 18+',
    adults: 'Samo punoljetni (18+), selekcija na ulazu, uredna odjeća', tablesWord: 'Stolovi',
    book: `Kupite online na nightlifemilan.com ili pišite na WhatsApp ${WA}`,
    source: 'Službeni cjenik dočeka 2027. koji je potvrdio Tocqueville 13 (first release).',
    descLead: 'Doček 2027. u Tocquevilleu 13 na Corso Como',
  },
  cs: {
    sep: ' ', nye: 'Silvestr 2027', date: 'Čtvrtek 31. prosince 2026', presale: 'Předprodej', lady: 'ženy', man: 'muži',
    oneDrink: 'jeden drink v ceně', door: 'Vstup bez předprodeje', atDoor: 'na pokladně',
    doorNote: 'Cena na místě večer 31. prosince, jen na pokladně: v předprodeji je to levnější',
    table: 'Stůl', maxMixed: 'max. 10 smíšených hostů', twoPremium: 'Dvě prémiové lahve v ceně',
    threeList: 'Tři lahve z nápojového lístku v ceně', bottles: 'Lahve z nápojového lístku v ceně', from: 'od',
    music: 'hip hop, reggaeton a afrohouse', dress: 'Upravené oblečení · výběr u vstupu · jen 18+',
    adults: 'Jen pro plnoleté (18+), výběr u vstupu, upravené oblečení', tablesWord: 'Stoly',
    book: `Kupte online na nightlifemilan.com nebo napište na WhatsApp ${WA}`,
    source: 'Oficiální ceník Silvestra 2027 potvrzený klubem Tocqueville 13 (first release).',
    descLead: 'Silvestr 2027 v Tocqueville 13 na Corso Como',
  },
  da: {
    sep: '.', nye: 'Nytårsaften 2027', date: 'Torsdag den 31. december 2026', presale: 'Forsalg', lady: 'kvinder', man: 'mænd',
    oneDrink: 'én drink inkluderet', door: 'Entré uden forsalg', atDoor: 'i billetlugen',
    doorNote: 'Dørpris om aftenen den 31. december, kun i billetlugen: forsalget er billigere',
    table: 'Bord', maxMixed: 'op til 10 blandede gæster', twoPremium: 'To premium-flasker inkluderet',
    threeList: 'Tre flasker fra kortet inkluderet', bottles: 'Flasker fra kortet inkluderet', from: 'fra',
    music: 'hiphop, reggaeton og afrohouse', dress: 'Velklædt · udvælgelse ved døren · kun 18+',
    adults: 'Kun 18+, udvælgelse ved døren, velklædt', tablesWord: 'Borde',
    book: `Køb online på nightlifemilan.com eller skriv på WhatsApp ${WA}`,
    source: 'Officiel prisliste for nytårsaften 2027, bekræftet af Tocqueville 13 (first release).',
    descLead: 'Nytårsaften 2027 på Tocqueville 13 ved Corso Como',
  },
  et: {
    sep: ' ', nye: 'Aastavahetus 2027', date: 'Neljapäev, 31. detsember 2026', presale: 'Eelmüük', lady: 'naised', man: 'mehed',
    oneDrink: 'üks jook hinna sees', door: 'Sissepääs ilma eelmüügita', atDoor: 'kassas',
    doorNote: 'Uksehind 31. detsembri õhtul, ainult kassas: eelmüügis on odavam',
    table: 'Laud', maxMixed: 'kuni 10 segaseltskonnas külalist', twoPremium: 'Kaks premium-pudelit hinna sees',
    threeList: 'Kolm pudelit menüüst hinna sees', bottles: 'Pudelid menüüst hinna sees', from: 'alates',
    music: 'hip-hop, reggaeton ja afrohouse', dress: 'Hoolitsetud riietus · uksel valik · ainult 18+',
    adults: 'Ainult täisealistele (18+), uksel valik, hoolitsetud riietus', tablesWord: 'Lauad',
    book: `Osta veebis nightlifemilan.com või kirjuta WhatsAppi ${WA}`,
    source: 'Tocqueville 13 kinnitatud ametlik aastavahetuse 2027 hinnakiri (first release).',
    descLead: 'Aastavahetus 2027 Tocqueville 13-s Corso Comol',
  },
  fi: {
    sep: ' ', nye: 'Uudenvuodenaatto 2027', date: 'Torstai 31. joulukuuta 2026', presale: 'Ennakkomyynti', lady: 'naiset', man: 'miehet',
    oneDrink: 'yksi juoma sisältyy', door: 'Sisäänpääsy ilman ennakkolippua', atDoor: 'kassalta',
    doorNote: 'Ovihinta 31. joulukuuta illalla, vain kassalta: ennakkoon saat edullisemmin',
    table: 'Pöytä', maxMixed: 'enintään 10 sekaseurueen vierasta', twoPremium: 'Kaksi premium-pulloa sisältyy',
    threeList: 'Kolme pulloa listalta sisältyy', bottles: 'Pullot listalta sisältyvät', from: 'alkaen',
    music: 'hiphop, reggaeton ja afrohouse', dress: 'Siisti pukeutuminen · ovivalinta · vain 18+',
    adults: 'Vain täysi-ikäisille (18+), ovivalinta, siisti pukeutuminen', tablesWord: 'Pöydät',
    book: `Osta verkosta nightlifemilan.com tai kirjoita WhatsAppiin ${WA}`,
    source: 'Tocqueville 13:n vahvistama virallinen uudenvuoden 2027 hinnasto (first release).',
    descLead: 'Uusivuosi 2027 Tocqueville 13:ssa Corso Comolla',
  },
  el: {
    sep: '.', nye: 'Πρωτοχρονιά 2027', date: 'Πέμπτη 31 Δεκεμβρίου 2026', presale: 'Προπώληση', lady: 'γυναίκες', man: 'άνδρες',
    oneDrink: 'ένα ποτό περιλαμβάνεται', door: 'Είσοδος χωρίς προπώληση', atDoor: 'στο ταμείο',
    doorNote: 'Τιμή στην πόρτα το βράδυ της 31ης Δεκεμβρίου, μόνο στο ταμείο: με την προπώληση γλιτώνετε',
    table: 'Τραπέζι', maxMixed: 'έως 10 μικτοί καλεσμένοι', twoPremium: 'Δύο premium φιάλες περιλαμβάνονται',
    threeList: 'Τρεις φιάλες από τον κατάλογο περιλαμβάνονται', bottles: 'Φιάλες από τον κατάλογο περιλαμβάνονται', from: 'από',
    music: 'hip hop, reggaeton και afrohouse', dress: 'Προσεγμένο ντύσιμο · επιλογή στην είσοδο · μόνο 18+',
    adults: 'Μόνο ενήλικες (18+), επιλογή στην είσοδο, προσεγμένο ντύσιμο', tablesWord: 'Τραπέζια',
    book: `Αγοράστε online στο nightlifemilan.com ή γράψτε στο WhatsApp ${WA}`,
    source: 'Επίσημος τιμοκατάλογος Πρωτοχρονιάς 2027, επιβεβαιωμένος από το Tocqueville 13 (first release).',
    descLead: 'Πρωτοχρονιά 2027 στο Tocqueville 13 στο Corso Como',
  },
  hu: {
    sep: ' ', nye: 'Szilveszter 2027', date: '2026. december 31., csütörtök', presale: 'Elővétel', lady: 'nők', man: 'férfiak',
    oneDrink: 'egy ital az árban', door: 'Belépő elővétel nélkül', atDoor: 'a pénztárnál',
    doorNote: 'Helyszíni ár december 31-én este, csak a pénztárnál: elővételben olcsóbb',
    table: 'Asztal', maxMixed: 'legfeljebb 10 vegyes vendég', twoPremium: 'Két prémium üveg az árban',
    threeList: 'Három üveg az itallapról az árban', bottles: 'Üvegek az itallapról az árban', from: '-tól',
    music: 'hip-hop, reggaeton és afrohouse', dress: 'Ápolt öltözék · válogatás a bejáratnál · csak 18+',
    adults: 'Csak nagykorúaknak (18+), válogatás a bejáratnál, ápolt öltözék', tablesWord: 'Asztalok',
    book: `Vásárolj online a nightlifemilan.com oldalon, vagy írj WhatsAppon: ${WA}`,
    source: 'A Tocqueville 13 által megerősített hivatalos 2027-es szilveszteri árlista (first release).',
    descLead: 'Szilveszter 2027 a Corso Comón lévő Tocqueville 13-ban',
  },
  ga: {
    sep: ',', euroFirst: true, nye: 'Oíche Chinn Bhliana 2027', date: 'Déardaoin, 31 Nollaig 2026', presale: 'Réamhdhíol', lady: 'mná', man: 'fir',
    oneDrink: 'deoch amháin san áireamh', door: 'Iontráil gan réamhdhíol', atDoor: 'ag an doras',
    doorNote: 'Praghas an dorais oíche an 31 Nollaig, ag an oifig ticéad amháin: is saoire an réamhdhíol',
    table: 'Bord', maxMixed: 'suas le 10 aoi measctha', twoPremium: 'Dhá bhuidéal préimhe san áireamh',
    threeList: 'Trí bhuidéal ón liosta san áireamh', bottles: 'Buidéil ón liosta san áireamh', from: 'ó',
    music: 'hip hop, reggaeton agus afrohouse', dress: 'Feisteas slachtmhar · roghnú ag an doras · 18+ amháin',
    adults: 'Daoine fásta amháin (18+), roghnú ag an doras, feisteas slachtmhar', tablesWord: 'Boird',
    book: `Ceannaigh ar líne ar nightlifemilan.com nó scríobh ar WhatsApp ${WA}`,
    source: 'Liosta praghsanna oifigiúil Oíche Chinn Bhliana 2027 dearbhaithe ag Tocqueville 13 (first release).',
    descLead: 'Oíche Chinn Bhliana 2027 ag Tocqueville 13, Corso Como',
  },
  lv: {
    sep: ' ', nye: 'Jaunais gads 2027', date: 'Ceturtdiena, 2026. gada 31. decembris', presale: 'Iepriekšpārdošana', lady: 'sievietēm', man: 'vīriešiem',
    oneDrink: 'viens dzēriens iekļauts', door: 'Ieeja bez iepriekšpārdošanas', atDoor: 'kasē',
    doorNote: 'Cena pie ieejas 31. decembra vakarā, tikai kasē: iepriekšpārdošanā ir lētāk',
    table: 'Galds', maxMixed: 'līdz 10 jauktiem viesiem', twoPremium: 'Divas premium pudeles iekļautas',
    threeList: 'Trīs pudeles no kartes iekļautas', bottles: 'Pudeles no kartes iekļautas', from: 'no',
    music: 'hiphops, regetons un afrohauss', dress: 'Kopts apģērbs · atlase pie ieejas · tikai 18+',
    adults: 'Tikai pilngadīgajiem (18+), atlase pie ieejas, kopts apģērbs', tablesWord: 'Galdi',
    book: `Pērc tiešsaistē nightlifemilan.com vai raksti WhatsApp ${WA}`,
    source: 'Tocqueville 13 apstiprināts oficiālais 2027. gada Jaunā gada cenrādis (first release).',
    descLead: 'Jaunais gads 2027 Tocqueville 13 klubā uz Corso Como',
  },
  lt: {
    sep: ' ', nye: 'Naujieji 2027 metai', date: '2026 m. gruodžio 31 d., ketvirtadienis', presale: 'Išankstinė prekyba', lady: 'moterims', man: 'vyrams',
    oneDrink: 'vienas gėrimas įskaičiuotas', door: 'Įėjimas be išankstinio bilieto', atDoor: 'kasoje',
    doorNote: 'Kaina prie įėjimo gruodžio 31 d. vakarą, tik kasoje: iš anksto pigiau',
    table: 'Staliukas', maxMixed: 'iki 10 mišrios kompanijos svečių', twoPremium: 'Du premium buteliai įskaičiuoti',
    threeList: 'Trys buteliai iš meniu įskaičiuoti', bottles: 'Buteliai iš meniu įskaičiuoti', from: 'nuo',
    music: 'hiphopas, regetonas ir afrohausas', dress: 'Tvarkinga apranga · atranka prie įėjimo · tik 18+',
    adults: 'Tik pilnamečiams (18+), atranka prie įėjimo, tvarkinga apranga', tablesWord: 'Staliukai',
    book: `Pirkite internetu nightlifemilan.com arba rašykite WhatsApp ${WA}`,
    source: 'Tocqueville 13 patvirtintas oficialus 2027 m. Naujųjų metų kainoraštis (first release).',
    descLead: 'Naujieji 2027 metai Tocqueville 13 klube Corso Como gatvėje',
  },
  mt: {
    sep: ',', euroFirst: true, nye: 'Lejlet l-Ewwel tas-Sena 2027', date: 'Il-Ħamis 31 ta’ Diċembru 2026', presale: 'Bejgħ bil-quddiem', lady: 'nisa', man: 'irġiel',
    oneDrink: 'xarba waħda inkluża', door: 'Dħul mingħajr bejgħ bil-quddiem', atDoor: 'fil-kaxxa',
    doorNote: 'Prezz fil-bieb il-lejl tal-31 ta’ Diċembru, fil-kaxxa biss: bil-quddiem tiffranka',
    table: 'Mejda', maxMixed: 'sa 10 mistednin imħallta', twoPremium: 'Żewġ fliexken premium inklużi',
    threeList: 'Tliet fliexken mil-lista inklużi', bottles: 'Fliexken mil-lista inklużi', from: 'minn',
    music: 'hip hop, reggaeton u afrohouse', dress: 'Ilbies irranġat · għażla fil-bieb · 18+ biss',
    adults: 'Adulti biss (18+), għażla fil-bieb, ilbies irranġat', tablesWord: 'Imwejjed',
    book: `Ixtri online fuq nightlifemilan.com jew ikteb fuq WhatsApp ${WA}`,
    source: 'Lista uffiċjali tal-prezzijiet għal-lejl tal-Ewwel tas-Sena 2027 ikkonfermata minn Tocqueville 13 (first release).',
    descLead: 'Lejlet l-Ewwel tas-Sena 2027 f’Tocqueville 13, Corso Como',
  },
  pl: {
    sep: ' ', nye: 'Sylwester 2027', date: 'Czwartek, 31 grudnia 2026', presale: 'Przedsprzedaż', lady: 'kobiety', man: 'mężczyźni',
    oneDrink: 'jeden drink w cenie', door: 'Wejście bez przedsprzedaży', atDoor: 'w kasie',
    doorNote: 'Cena przy wejściu wieczorem 31 grudnia, tylko w kasie: w przedsprzedaży taniej',
    table: 'Stolik', maxMixed: 'do 10 gości, mieszane towarzystwo', twoPremium: 'Dwie butelki premium w cenie',
    threeList: 'Trzy butelki z karty w cenie', bottles: 'Butelki z karty w cenie', from: 'od',
    music: 'hip-hop, reggaeton i afrohouse', dress: 'Zadbany strój · selekcja przy wejściu · tylko 18+',
    adults: 'Tylko pełnoletni (18+), selekcja przy wejściu, zadbany strój', tablesWord: 'Stoliki',
    book: `Kup online na nightlifemilan.com lub napisz na WhatsApp ${WA}`,
    source: 'Oficjalny cennik Sylwestra 2027 potwierdzony przez Tocqueville 13 (first release).',
    descLead: 'Sylwester 2027 w Tocqueville 13 przy Corso Como',
  },
  ro: {
    sep: '.', nye: 'Revelion 2027', date: 'Joi, 31 decembrie 2026', presale: 'Precomandă', lady: 'femei', man: 'bărbați',
    oneDrink: 'o băutură inclusă', door: 'Intrare fără precomandă', atDoor: 'la casă',
    doorNote: 'Preț la intrare în seara de 31 decembrie, doar la casă: la precomandă e mai ieftin',
    table: 'Masă', maxMixed: 'max. 10 invitați mixți', twoPremium: 'Două sticle premium incluse',
    threeList: 'Trei sticle din meniu incluse', bottles: 'Sticle din meniu incluse', from: 'de la',
    music: 'hip hop, reggaeton și afrohouse', dress: 'Ținută îngrijită · selecție la intrare · doar 18+',
    adults: 'Doar majori (18+), selecție la intrare, ținută îngrijită', tablesWord: 'Mese',
    book: `Cumpără online pe nightlifemilan.com sau scrie pe WhatsApp la ${WA}`,
    source: 'Lista oficială de prețuri pentru Revelionul 2027, confirmată de Tocqueville 13 (first release).',
    descLead: 'Revelion 2027 la Tocqueville 13, pe Corso Como',
  },
  sk: {
    sep: ' ', nye: 'Silvester 2027', date: 'Štvrtok 31. decembra 2026', presale: 'Predpredaj', lady: 'ženy', man: 'muži',
    oneDrink: 'jeden drink v cene', door: 'Vstup bez predpredaja', atDoor: 'pri pokladni',
    doorNote: 'Cena pri vstupe večer 31. decembra, len pri pokladni: v predpredaji je to lacnejšie',
    table: 'Stôl', maxMixed: 'max. 10 zmiešaných hostí', twoPremium: 'Dve prémiové fľaše v cene',
    threeList: 'Tri fľaše z nápojového lístka v cene', bottles: 'Fľaše z nápojového lístka v cene', from: 'od',
    music: 'hip hop, reggaeton a afrohouse', dress: 'Upravené oblečenie · výber pri vstupe · len 18+',
    adults: 'Len pre plnoletých (18+), výber pri vstupe, upravené oblečenie', tablesWord: 'Stoly',
    book: `Kúpte online na nightlifemilan.com alebo napíšte na WhatsApp ${WA}`,
    source: 'Oficiálny cenník Silvestra 2027 potvrdený klubom Tocqueville 13 (first release).',
    descLead: 'Silvester 2027 v Tocqueville 13 na Corso Como',
  },
  sl: {
    sep: '.', nye: 'Silvestrovo 2027', date: 'Četrtek, 31. december 2026', presale: 'Predprodaja', lady: 'ženske', man: 'moški',
    oneDrink: 'ena pijača vključena', door: 'Vstop brez predprodaje', atDoor: 'na blagajni',
    doorNote: 'Cena pri vhodu na večer 31. decembra, samo na blagajni: v predprodaji je ceneje',
    table: 'Miza', maxMixed: 'do 10 mešanih gostov', twoPremium: 'Dve premium steklenici vključeni',
    threeList: 'Tri steklenice s karte vključene', bottles: 'Steklenice s karte vključene', from: 'od',
    music: 'hip hop, reggaeton in afrohouse', dress: 'Urejena oblačila · izbor pri vhodu · samo 18+',
    adults: 'Samo polnoletni (18+), izbor pri vhodu, urejena oblačila', tablesWord: 'Mize',
    book: `Kupite na spletu na nightlifemilan.com ali pišite na WhatsApp ${WA}`,
    source: 'Uradni cenik silvestrovega 2027, ki ga je potrdil Tocqueville 13 (first release).',
    descLead: 'Silvestrovo 2027 v Tocqueville 13 na Corso Como',
  },
  sv: {
    sep: ' ', nye: 'Nyårsafton 2027', date: 'Torsdag 31 december 2026', presale: 'Förköp', lady: 'kvinnor', man: 'män',
    oneDrink: 'en drink ingår', door: 'Entré utan förköp', atDoor: 'i kassan',
    doorNote: 'Dörrpris på kvällen den 31 december, endast i kassan: förköpet är billigare',
    table: 'Bord', maxMixed: 'upp till 10 blandade gäster', twoPremium: 'Två premiumflaskor ingår',
    threeList: 'Tre flaskor från listan ingår', bottles: 'Flaskor från listan ingår', from: 'från',
    music: 'hiphop, reggaeton och afrohouse', dress: 'Vårdad klädsel · urval i dörren · endast 18+',
    adults: 'Endast 18+, urval i dörren, vårdad klädsel', tablesWord: 'Bord',
    book: `Köp online på nightlifemilan.com eller skriv på WhatsApp ${WA}`,
    source: 'Officiell prislista för nyårsafton 2027, bekräftad av Tocqueville 13 (first release).',
    descLead: 'Nyårsafton 2027 på Tocqueville 13 vid Corso Como',
  },
  no: {
    sep: ' ', nye: 'Nyttårsaften 2027', date: 'Torsdag 31. desember 2026', presale: 'Forhåndssalg', lady: 'kvinner', man: 'menn',
    oneDrink: 'én drink inkludert', door: 'Inngang uten forhåndssalg', atDoor: 'i kassen',
    doorNote: 'Dørpris på kvelden 31. desember, kun i kassen: forhåndssalget er billigere',
    table: 'Bord', maxMixed: 'opptil 10 blandede gjester', twoPremium: 'To premiumflasker inkludert',
    threeList: 'Tre flasker fra listen inkludert', bottles: 'Flasker fra listen inkludert', from: 'fra',
    music: 'hiphop, reggaeton og afrohouse', dress: 'Velstelt antrekk · utvelgelse i døren · kun 18+',
    adults: 'Kun 18+, utvelgelse i døren, velstelt antrekk', tablesWord: 'Bord',
    book: `Kjøp på nett på nightlifemilan.com eller skriv på WhatsApp ${WA}`,
    source: 'Offisiell prisliste for nyttårsaften 2027, bekreftet av Tocqueville 13 (first release).',
    descLead: 'Nyttårsaften 2027 på Tocqueville 13 ved Corso Como',
  },
  is: {
    sep: '.', nye: 'Gamlárskvöld 2027', date: 'Fimmtudagur 31. desember 2026', presale: 'Forsala', lady: 'konur', man: 'karlar',
    oneDrink: 'einn drykkur innifalinn', door: 'Aðgangur án forsölu', atDoor: 'í miðasölu',
    doorNote: 'Verð við dyrnar að kvöldi 31. desember, aðeins í miðasölu: forsalan er ódýrari',
    table: 'Borð', maxMixed: 'allt að 10 gestir, blandaður hópur', twoPremium: 'Tvær úrvalsflöskur innifaldar',
    threeList: 'Þrjár flöskur af listanum innifaldar', bottles: 'Flöskur af listanum innifaldar', from: 'frá',
    music: 'hip hop, reggaeton og afrohouse', dress: 'Snyrtilegur klæðnaður · val við dyrnar · aðeins 18+',
    adults: 'Aðeins 18 ára og eldri, val við dyrnar, snyrtilegur klæðnaður', tablesWord: 'Borð',
    book: `Kauptu á netinu á nightlifemilan.com eða skrifaðu á WhatsApp ${WA}`,
    source: 'Opinber verðskrá gamlárskvölds 2027, staðfest af Tocqueville 13 (first release).',
    descLead: 'Gamlárskvöld 2027 á Tocqueville 13 við Corso Como',
  },
  uk: {
    sep: ' ', nye: 'Новий рік 2027', date: 'Четвер, 31 грудня 2026', presale: 'Передпродаж', lady: 'жінки', man: 'чоловіки',
    oneDrink: 'один напій включено', door: 'Вхід без передпродажу', atDoor: 'на касі',
    doorNote: 'Ціна на вході ввечері 31 грудня, лише на касі: у передпродажі дешевше',
    table: 'Стіл', maxMixed: 'до 10 гостей, змішана компанія', twoPremium: 'Дві преміальні пляшки включено',
    threeList: 'Три пляшки з карти включено', bottles: 'Пляшки з карти включено', from: 'від',
    music: 'хіп-хоп, реггетон і афрохаус', dress: 'Охайний стильний образ · фейс-контроль · лише 18+',
    adults: 'Лише 18+, фейс-контроль на вході, охайний стильний образ', tablesWord: 'Столи',
    book: `Купуйте онлайн на nightlifemilan.com або пишіть у WhatsApp ${WA}`,
    source: 'Офіційний прайс Нового року 2027, підтверджений Tocqueville 13 (first release).',
    descLead: 'Новий рік 2027 у Tocqueville 13 на Корсо Комо',
  },
  sq: {
    sep: '.', nye: 'Viti i Ri 2027', date: 'E enjte, 31 dhjetor 2026', presale: 'Parashitje', lady: 'gra', man: 'burra',
    oneDrink: 'një pije e përfshirë', door: 'Hyrje pa parashitje', atDoor: 'në arkë',
    doorNote: 'Çmimi në derë mbrëmjen e 31 dhjetorit, vetëm në arkë: me parashitje kursen',
    table: 'Tavolinë', maxMixed: 'deri në 10 të ftuar të përzier', twoPremium: 'Dy shishe premium të përfshira',
    threeList: 'Tri shishe nga lista të përfshira', bottles: 'Shishe nga lista të përfshira', from: 'nga',
    music: 'hip hop, reggaeton dhe afrohouse', dress: 'Veshje e kujdesshme · përzgjedhje në hyrje · vetëm 18+',
    adults: 'Vetëm për të rritur (18+), përzgjedhje në hyrje, veshje e kujdesshme', tablesWord: 'Tavolina',
    book: `Bli online në nightlifemilan.com ose shkruaj në WhatsApp ${WA}`,
    source: 'Lista zyrtare e çmimeve për Vitin e Ri 2027, e konfirmuar nga Tocqueville 13 (first release).',
    descLead: 'Viti i Ri 2027 në Tocqueville 13, në Corso Como',
  },
  sr: {
    sep: '.', nye: 'Doček Nove godine 2027', date: 'Četvrtak, 31. decembar 2026.', presale: 'Pretprodaja', lady: 'žene', man: 'muškarci',
    oneDrink: 'jedno piće uključeno', door: 'Ulaz bez pretprodaje', atDoor: 'na blagajni',
    doorNote: 'Cena na ulazu uveče 31. decembra, samo na blagajni: u pretprodaji je povoljnije',
    table: 'Sto', maxMixed: 'do 10 mešovitih gostiju', twoPremium: 'Dve premium flaše uključene',
    threeList: 'Tri flaše sa cenovnika uključene', bottles: 'Flaše sa cenovnika uključene', from: 'od',
    music: 'hip hop, reggaeton i afrohouse', dress: 'Uredna odeća · selekcija na ulazu · samo 18+',
    adults: 'Samo punoletni (18+), selekcija na ulazu, uredna odeća', tablesWord: 'Stolovi',
    book: `Kupite onlajn na nightlifemilan.com ili pišite na WhatsApp ${WA}`,
    source: 'Zvanični cenovnik dočeka 2027. koji je potvrdio Tocqueville 13 (first release).',
    descLead: 'Doček 2027. u Tocqueville 13 na Corso Como',
  },
  bs: {
    sep: '.', nye: 'Doček Nove godine 2027', date: 'Četvrtak, 31. decembar 2026.', presale: 'Pretprodaja', lady: 'žene', man: 'muškarci',
    oneDrink: 'jedno piće uključeno', door: 'Ulaz bez pretprodaje', atDoor: 'na blagajni',
    doorNote: 'Cijena na ulazu navečer 31. decembra, samo na blagajni: u pretprodaji je povoljnije',
    table: 'Sto', maxMixed: 'do 10 mješovitih gostiju', twoPremium: 'Dvije premium boce uključene',
    threeList: 'Tri boce s cjenovnika uključene', bottles: 'Boce s cjenovnika uključene', from: 'od',
    music: 'hip hop, reggaeton i afrohouse', dress: 'Uredna odjeća · selekcija na ulazu · samo 18+',
    adults: 'Samo punoljetni (18+), selekcija na ulazu, uredna odjeća', tablesWord: 'Stolovi',
    book: `Kupite online na nightlifemilan.com ili pišite na WhatsApp ${WA}`,
    source: 'Zvanični cjenovnik dočeka 2027. koji je potvrdio Tocqueville 13 (first release).',
    descLead: 'Doček 2027. u Tocquevilleu 13 na Corso Como',
  },
  mk: {
    sep: '.', nye: 'Нова година 2027', date: 'Четврток, 31 декември 2026', presale: 'Претпродажба', lady: 'жени', man: 'мажи',
    oneDrink: 'еден пијалак вклучен', door: 'Влез без претпродажба', atDoor: 'на благајна',
    doorNote: 'Цена на влезот вечерта на 31 декември, само на благајна: во претпродажба е поевтино',
    table: 'Маса', maxMixed: 'до 10 мешани гости', twoPremium: 'Две премиум шишиња вклучени',
    threeList: 'Три шишиња од листата вклучени', bottles: 'Шишиња од листата вклучени', from: 'од',
    music: 'хип-хоп, регетон и афрохаус', dress: 'Уредна облека · селекција на влез · само 18+',
    adults: 'Само полнолетни (18+), селекција на влез, уредна облека', tablesWord: 'Маси',
    book: `Купете онлајн на nightlifemilan.com или пишете на WhatsApp ${WA}`,
    source: 'Официјален ценовник за Нова година 2027, потврден од Tocqueville 13 (first release).',
    descLead: 'Нова година 2027 во Tocqueville 13 на Корсо Комо',
  },
};

const TABLE_NAMES: ReadonlyArray<[string, number, 'two' | 'three' | 'list', boolean]> = [
  ['Pista', 600, 'two', false],
  ['Palchetto Undergroundfloor', 900, 'three', false],
  ['Groundfloor Privé', 1200, 'list', false],
  ['Groundfloor Super Privé', 2000, 'list', false],
  ['Underground Privé', 1200, 'list', false],
  ['Underground Super Privé', 2500, 'list', true],
];

function priceFrom(d: Dict, n: number, loc: string): string {
  const p = eur(d, n);
  if (loc === 'zh') return `${p}${d.from}`;
  if (loc === 'hu') return `${p}${d.from}`;
  if (loc === 'tr') return `${p}’dan ${d.from}`;
  return `${d.from} ${p}`;
}

function build(loc: LocaleCode): CapodannoLocalizedEventContent {
  const d = D[loc] || D.en;
  const tableLabel = (name: string) => `${d.table} ${name}`;
  const tiers: CapodannoEventTier[] = [
    { label: `${d.presale} ${d.lady} · 23:30`, price: eur(d, 35), details: d.oneDrink },
    { label: `${d.presale} ${d.man} · 23:30`, price: eur(d, 45), details: d.oneDrink },
    { label: `${d.door} (${d.atDoor})`, price: eur(d, 70), details: d.doorNote },
    ...TABLE_NAMES.map(([name, n, kind, isFrom]) => ({
      label: `${tableLabel(name)} (${d.maxMixed})`,
      price: isFrom ? priceFrom(d, n, loc) : eur(d, n),
      details: kind === 'two' ? d.twoPremium : kind === 'three' ? d.threeList : d.bottles,
    })),
  ];
  const ladyMan = `${d.presale}: ${d.lady} ${eur(d, 35)} · ${d.man} ${eur(d, 45)} (${d.oneDrink})`;
  const tablesRange = `${d.tablesWord} ${eur(d, 600)} – ${eur(d, 2500)}`;
  const description =
    loc === 'it'
      ? `Capodanno 2027 al Tocqueville 13 (Via Alessio di Tocqueville 13, Corso Como): ${PARTY} giovedì 31 dicembre 2026 dalle 23:30 alle 06:00 con hip hop, reggaeton e afrohouse. Listino ufficiale: prevendita Donna 35 € e Uomo 45 € con un drink compreso (senza prevendita 70 € in cassa), tavoli fino a 10 ingressi misti da 600 € (Pista, due bottiglie premium) a 2.500 € (Underground Super Privé), con bottiglie comprese. Solo maggiorenni, selezione all’ingresso, abbigliamento curato. ${d.book}.`
      : loc === 'en'
        ? `New Year’s Eve 2027 at Tocqueville 13 (Via Alessio di Tocqueville 13, Corso Como): ${PARTY} on Thursday, December 31, 2026, from 23:30 to 06:00 with hip hop, reggaeton and afrohouse. Official prices: presale Lady €35 and Man €45 with one drink included (€70 at the door without presale), tables for up to 10 mixed guests from €600 (Pista, two premium bottles) to €2,500 (Underground Super Privé), bottles included. Over-18s only, door selection, smart attire. ${d.book}.`
        : `${d.descLead}: ${PARTY}, ${d.date}, ${HOURS} · ${d.music}. ${ladyMan}; ${d.door}: ${eur(d, 70)} ${d.atDoor}. ${tablesRange} (${d.maxMixed}; ${d.bottles.toLowerCase()}). ${d.adults}. ${d.book}.`;
  return {
    title: `${d.nye} · Tocqueville 13 Milano · ${PARTY}`,
    subtitle: `Tocqueville 13 · ${ADDR} · ${d.date} · ${HOURS}`,
    description,
    musicAndFormat: `${PARTY} · ${d.music} · ${HOURS}`,
    dressCode: d.dress,
    priceSummary: `${ladyMan} · ${tablesRange}`,
    tiers,
    highlights: [
      `Tocqueville 13 · ${ADDR}`,
      `${PARTY} · ${d.date} · ${HOURS} · ${d.music}`,
      `${ladyMan} · ${tablesRange}`,
      `${d.adults}`,
      `${d.book}`,
    ],
    sourceBasis: d.source,
    offerPricesEur: [35, 45, 600, 900, 1200, 2000, 2500],
  };
}

const CACHE = new Map<string, CapodannoLocalizedEventContent>();

export function getTocquevilleNyeContent(locale: string): CapodannoLocalizedEventContent {
  const loc = (locale in D ? locale : 'en') as LocaleCode;
  const hit = CACHE.get(loc);
  if (hit) return hit;
  const built = build(loc);
  CACHE.set(loc, built);
  return built;
}

export const TOCQUEVILLE_NYE_LOCALE_COUNT = Object.keys(D).length;
