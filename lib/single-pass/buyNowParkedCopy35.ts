import { DEFAULT_LOCALE, type LocaleCode } from '@/lib/i18n/localeRegistry';

/**
 * Avviso del checkout dopo «Acquista ora» (17 dic 2026): nell'ordine c'è solo
 * l'articolo scelto, le altre righe del carrello restano salvate e si possono
 * riaggiungere con un clic. `{n}` = numero di righe salvate.
 */
export type BuyNowParkedCopy = {
  note: string;
  addCta: string;
};

export const BUY_NOW_PARKED_COPY_35: Readonly<Record<LocaleCode, BuyNowParkedCopy>> = {
  en: {
    note: 'Only this item is in your order. The other items in your cart are saved.',
    addCta: 'Add them to this order ({n})',
  },
  it: {
    note: 'In questo ordine c’è solo l’articolo che hai scelto. Gli altri articoli del carrello restano salvati.',
    addCta: 'Aggiungili a questo ordine ({n})',
  },
  es: {
    note: 'En este pedido solo está el artículo que has elegido. Los demás artículos del carrito siguen guardados.',
    addCta: 'Añadirlos a este pedido ({n})',
  },
  fr: {
    note: 'Cette commande ne contient que l’article choisi. Les autres articles de votre panier restent enregistrés.',
    addCta: 'Les ajouter à cette commande ({n})',
  },
  de: {
    note: 'In dieser Bestellung ist nur der gewählte Artikel. Die anderen Artikel bleiben in deinem Warenkorb gespeichert.',
    addCta: 'Zu dieser Bestellung hinzufügen ({n})',
  },
  pt: {
    note: 'Este pedido inclui apenas o artigo que escolheu. Os outros artigos do carrinho continuam guardados.',
    addCta: 'Adicioná-los a este pedido ({n})',
  },
  nl: {
    note: 'In deze bestelling zit alleen het gekozen artikel. De andere artikelen in je winkelwagen blijven bewaard.',
    addCta: 'Voeg ze toe aan deze bestelling ({n})',
  },
  ru: {
    note: 'В этом заказе только выбранная позиция. Остальные товары из корзины сохранены.',
    addCta: 'Добавить их в этот заказ ({n})',
  },
  tr: {
    note: 'Bu siparişte yalnızca seçtiğiniz ürün var. Sepetinizdeki diğer ürünler kayıtlı duruyor.',
    addCta: 'Bunları bu siparişe ekle ({n})',
  },
  zh: {
    note: '本订单仅包含您选择的商品，购物车中的其他商品已为您保留。',
    addCta: '加入本订单（{n}）',
  },
  ar: {
    note: 'يتضمن هذا الطلب العنصر الذي اخترته فقط. العناصر الأخرى في سلتك محفوظة.',
    addCta: 'أضفها إلى هذا الطلب ({n})',
  },
  bg: {
    note: 'В тази поръчка е само избраният артикул. Останалите артикули в количката ви са запазени.',
    addCta: 'Добавете ги към тази поръчка ({n})',
  },
  hr: {
    note: 'U ovoj narudžbi je samo artikl koji ste odabrali. Ostali artikli u košarici ostaju spremljeni.',
    addCta: 'Dodajte ih ovoj narudžbi ({n})',
  },
  cs: {
    note: 'V této objednávce je jen vybraná položka. Ostatní položky v košíku zůstávají uložené.',
    addCta: 'Přidat je do této objednávky ({n})',
  },
  da: {
    note: 'Denne ordre indeholder kun den valgte vare. De andre varer i din kurv er gemt.',
    addCta: 'Føj dem til denne ordre ({n})',
  },
  et: {
    note: 'Selles tellimuses on ainult valitud toode. Ülejäänud ostukorvi tooted on salvestatud.',
    addCta: 'Lisa need sellesse tellimusse ({n})',
  },
  fi: {
    note: 'Tässä tilauksessa on vain valitsemasi tuote. Ostoskorin muut tuotteet ovat tallessa.',
    addCta: 'Lisää ne tähän tilaukseen ({n})',
  },
  el: {
    note: 'Αυτή η παραγγελία περιλαμβάνει μόνο το προϊόν που επιλέξατε. Τα υπόλοιπα προϊόντα του καλαθιού σας έχουν αποθηκευτεί.',
    addCta: 'Προσθήκη στην παραγγελία ({n})',
  },
  hu: {
    note: 'Ebben a rendelésben csak a kiválasztott tétel szerepel. A kosár többi tételét elmentettük.',
    addCta: 'Hozzáadás ehhez a rendeléshez ({n})',
  },
  ga: {
    note: 'Níl san ordú seo ach an earra a roghnaigh tú. Tá na hearraí eile i do chiseán sábháilte.',
    addCta: 'Cuir leis an ordú seo iad ({n})',
  },
  lv: {
    note: 'Šajā pasūtījumā ir tikai izvēlētā prece. Pārējās preces grozā ir saglabātas.',
    addCta: 'Pievienot tās šim pasūtījumam ({n})',
  },
  lt: {
    note: 'Šiame užsakyme yra tik pasirinkta prekė. Kitos krepšelio prekės išsaugotos.',
    addCta: 'Pridėti jas prie šio užsakymo ({n})',
  },
  mt: {
    note: 'F’din l-ordni hemm biss l-oġġett li għażilt. L-oġġetti l-oħra fil-basket tiegħek huma salvati.',
    addCta: 'Żidhom ma’ din l-ordni ({n})',
  },
  pl: {
    note: 'W tym zamówieniu jest tylko wybrana pozycja. Pozostałe produkty z koszyka są zapisane.',
    addCta: 'Dodaj je do tego zamówienia ({n})',
  },
  ro: {
    note: 'Această comandă conține doar articolul ales. Celelalte articole din coș rămân salvate.',
    addCta: 'Adaugă-le la această comandă ({n})',
  },
  sk: {
    note: 'V tejto objednávke je len vybraná položka. Ostatné položky v košíku zostávajú uložené.',
    addCta: 'Pridať ich do tejto objednávky ({n})',
  },
  sl: {
    note: 'V tem naročilu je samo izbrani izdelek. Drugi izdelki v košarici ostanejo shranjeni.',
    addCta: 'Dodaj jih temu naročilu ({n})',
  },
  sv: {
    note: 'Den här beställningen innehåller bara den vara du valde. Övriga varor i varukorgen finns kvar.',
    addCta: 'Lägg till dem i beställningen ({n})',
  },
  no: {
    note: 'Denne bestillingen inneholder bare varen du valgte. De andre varene i handlekurven er lagret.',
    addCta: 'Legg dem til i denne bestillingen ({n})',
  },
  is: {
    note: 'Í þessari pöntun er aðeins varan sem þú valdir. Aðrar vörur í körfunni eru vistaðar.',
    addCta: 'Bæta þeim við þessa pöntun ({n})',
  },
  uk: {
    note: 'У цьому замовленні лише обрана позиція. Інші товари з кошика збережено.',
    addCta: 'Додати їх до цього замовлення ({n})',
  },
  sq: {
    note: 'Në këtë porosi është vetëm artikulli që zgjodhët. Artikujt e tjerë në shportë mbeten të ruajtur.',
    addCta: 'Shtoji në këtë porosi ({n})',
  },
  sr: {
    note: 'U ovoj porudžbini je samo artikal koji ste izabrali. Ostali artikli u korpi ostaju sačuvani.',
    addCta: 'Dodajte ih ovoj porudžbini ({n})',
  },
  bs: {
    note: 'U ovoj narudžbi je samo artikal koji ste odabrali. Ostali artikli u korpi ostaju sačuvani.',
    addCta: 'Dodajte ih ovoj narudžbi ({n})',
  },
  mk: {
    note: 'Во оваа нарачка е само избраниот артикл. Другите артикли во кошничката остануваат зачувани.',
    addCta: 'Додајте ги во оваа нарачка ({n})',
  },
};

export function getBuyNowParkedCopy(locale: string): BuyNowParkedCopy {
  return (
    (BUY_NOW_PARKED_COPY_35 as Record<string, BuyNowParkedCopy>)[locale] ||
    BUY_NOW_PARKED_COPY_35[DEFAULT_LOCALE]
  );
}
