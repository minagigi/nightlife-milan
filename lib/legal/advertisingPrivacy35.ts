/**
 * Cookie e pubblicità (22 dic 2026), 35 lingue: Google Analytics/Ads e Pixel Meta.
 * Sostituisce la vecchia sezione «solo cookie tecnici» della Cookie Policy e si aggiunge alla Privacy.
 */
export type AdvertisingPrivacyCopy = { t: string; a: string; b: string; o: string };

const COPY: Record<string, AdvertisingPrivacyCopy> = {
  it: {
    t: "Cookie tecnici, statistici e pubblicitari",
    a: "Il sito usa cookie tecnici per lingua, valuta, carrello, accesso all'Area Riservata e sicurezza dei pagamenti. Usa anche cookie statistici e pubblicitari di Google (Analytics e Ads) e di Meta (Pixel e API Conversions).",
    b: "Con questi strumenti misuriamo visite, clic su WhatsApp e acquisti e mostriamo annunci pertinenti. Quando acquisti possiamo inviare a Google e Meta email, telefono e nome in forma cifrata (SHA-256), insieme all'importo dell'ordine.",
    o: "Per opporti puoi bloccare i cookie dal browser, cambiare le preferenze sugli annunci nel tuo account Google o Meta, oppure scrivere a concierge@nightlifemilan.com.",
  },
  en: {
    t: "Technical, analytics and advertising cookies",
    a: "The website uses technical cookies for language, currency, cart, account login and payment security. It also uses analytics and advertising cookies from Google (Analytics and Ads) and Meta (Pixel and Conversions API).",
    b: "We use these tools to measure visits, WhatsApp clicks and purchases, and to show relevant ads. When you buy, we may send Google and Meta your email, phone number and name in hashed form (SHA-256), together with the order amount.",
    o: "To object, you can block cookies in your browser, change the ad preferences in your Google or Meta account, or write to concierge@nightlifemilan.com.",
  },
  es: {
    t: "Cookies técnicas, analíticas y publicitarias",
    a: "El sitio usa cookies técnicas para el idioma, la moneda, el carrito, el acceso a la cuenta y la seguridad de los pagos. También usa cookies analíticas y publicitarias de Google (Analytics y Ads) y de Meta (Pixel y API de conversiones).",
    b: "Con estas herramientas medimos visitas, clics en WhatsApp y compras, y mostramos anuncios relevantes. Cuando compras, podemos enviar a Google y Meta tu correo, teléfono y nombre cifrados (SHA-256), junto con el importe del pedido.",
    o: "Para oponerte, puedes bloquear las cookies en el navegador, cambiar las preferencias de anuncios en tu cuenta de Google o Meta, o escribir a concierge@nightlifemilan.com.",
  },
  fr: {
    t: "Cookies techniques, statistiques et publicitaires",
    a: "Le site utilise des cookies techniques pour la langue, la devise, le panier, l'accès au compte et la sécurité des paiements. Il utilise aussi des cookies statistiques et publicitaires de Google (Analytics et Ads) et de Meta (Pixel et API Conversions).",
    b: "Ces outils nous servent à mesurer les visites, les clics WhatsApp et les achats, et à afficher des publicités pertinentes. Lors d'un achat, nous pouvons transmettre à Google et à Meta votre e-mail, votre téléphone et votre nom sous forme hachée (SHA-256), avec le montant de la commande.",
    o: "Pour vous y opposer, vous pouvez bloquer les cookies dans votre navigateur, modifier les préférences publicitaires de votre compte Google ou Meta, ou écrire à concierge@nightlifemilan.com.",
  },
  de: {
    t: "Technische Cookies, Statistik- und Werbe-Cookies",
    a: "Die Website verwendet technische Cookies für Sprache, Währung, Warenkorb, Kontozugang und Zahlungssicherheit. Außerdem nutzt sie Statistik- und Werbe-Cookies von Google (Analytics und Ads) und Meta (Pixel und Conversions API).",
    b: "Damit messen wir Besuche, WhatsApp-Klicks und Käufe und zeigen passende Werbung. Bei einem Kauf können wir E-Mail, Telefonnummer und Namen in gehashter Form (SHA-256) zusammen mit dem Bestellbetrag an Google und Meta übermitteln.",
    o: "Sie können widersprechen, indem Sie Cookies im Browser blockieren, die Werbeeinstellungen in Ihrem Google- oder Meta-Konto ändern oder an concierge@nightlifemilan.com schreiben.",
  },
  pt: {
    t: "Cookies técnicos, estatísticos e publicitários",
    a: "O site usa cookies técnicos para o idioma, a moeda, o carrinho, o acesso à conta e a segurança dos pagamentos. Usa também cookies estatísticos e publicitários da Google (Analytics e Ads) e da Meta (Pixel e API de Conversões).",
    b: "Com estas ferramentas medimos visitas, cliques no WhatsApp e compras, e mostramos anúncios relevantes. Quando compra, podemos enviar à Google e à Meta o seu e-mail, telefone e nome de forma cifrada (SHA-256), com o valor da encomenda.",
    o: "Para se opor, pode bloquear os cookies no navegador, alterar as preferências de anúncios na sua conta Google ou Meta, ou escrever para concierge@nightlifemilan.com.",
  },
  nl: {
    t: "Technische, statistische en advertentiecookies",
    a: "De website gebruikt technische cookies voor taal, valuta, winkelwagen, inloggen en betaalbeveiliging. Ook gebruikt de site statistische en advertentiecookies van Google (Analytics en Ads) en Meta (Pixel en Conversions API).",
    b: "Hiermee meten we bezoeken, WhatsApp-kliks en aankopen en tonen we relevante advertenties. Bij een aankoop kunnen we je e-mailadres, telefoonnummer en naam gehasht (SHA-256) naar Google en Meta sturen, samen met het orderbedrag.",
    o: "Wil je dit niet, blokkeer dan cookies in je browser, wijzig de advertentievoorkeuren in je Google- of Meta-account of schrijf naar concierge@nightlifemilan.com.",
  },
  ru: {
    t: "Технические, аналитические и рекламные cookie",
    a: "Сайт использует технические cookie для языка, валюты, корзины, входа в аккаунт и безопасности платежей. Он также использует аналитические и рекламные cookie Google (Analytics и Ads) и Meta (Pixel и Conversions API).",
    b: "С их помощью мы измеряем посещения, переходы в WhatsApp и покупки и показываем подходящую рекламу. При покупке мы можем передать Google и Meta ваш email, телефон и имя в хешированном виде (SHA-256) вместе с суммой заказа.",
    o: "Чтобы отказаться, заблокируйте cookie в браузере, измените настройки рекламы в аккаунте Google или Meta либо напишите на concierge@nightlifemilan.com.",
  },
  tr: {
    t: "Teknik, istatistik ve reklam çerezleri",
    a: "Site; dil, para birimi, sepet, hesap girişi ve ödeme güvenliği için teknik çerezler kullanır. Ayrıca Google (Analytics ve Ads) ile Meta'nın (Pixel ve Conversions API) istatistik ve reklam çerezlerini kullanır.",
    b: "Bu araçlarla ziyaretleri, WhatsApp tıklamalarını ve satın alımları ölçer, ilgili reklamlar gösteririz. Satın alma yaptığınızda e-postanızı, telefonunuzu ve adınızı karma hâlinde (SHA-256), sipariş tutarıyla birlikte Google ve Meta'ya gönderebiliriz.",
    o: "İtiraz etmek için tarayıcınızda çerezleri engelleyebilir, Google veya Meta hesabınızdaki reklam tercihlerini değiştirebilir ya da concierge@nightlifemilan.com adresine yazabilirsiniz.",
  },
  zh: {
    t: "技术、统计和广告 Cookie",
    a: "本网站使用技术 Cookie 来保存语言、货币、购物车、账户登录状态并保障支付安全，同时使用 Google（Analytics 和 Ads）与 Meta（Pixel 和 Conversions API）的统计及广告 Cookie。",
    b: "我们用这些工具统计访问、WhatsApp 点击和购买情况，并展示相关广告。您下单时，我们可能会将您的邮箱、电话和姓名以哈希形式（SHA-256）连同订单金额发送给 Google 和 Meta。",
    o: "如不同意，您可以在浏览器中屏蔽 Cookie，在 Google 或 Meta 账户中更改广告偏好，或发送邮件至 concierge@nightlifemilan.com。",
  },
  ar: {
    t: "ملفات تعريف الارتباط التقنية والإحصائية والإعلانية",
    a: "يستخدم الموقع ملفات تعريف ارتباط تقنية للغة والعملة وسلة الشراء وتسجيل الدخول وأمان الدفع. ويستخدم أيضًا ملفات إحصائية وإعلانية من Google (Analytics وAds) ومن Meta (Pixel وConversions API).",
    b: "نقيس بهذه الأدوات الزيارات والنقرات على واتساب وعمليات الشراء ونعرض إعلانات ملائمة. عند الشراء قد نرسل إلى Google وMeta بريدك الإلكتروني ورقم هاتفك واسمك بصيغة مجزأة (SHA-256) مع قيمة الطلب.",
    o: "للاعتراض يمكنك حظر ملفات تعريف الارتباط من المتصفح، أو تغيير تفضيلات الإعلانات في حسابك على Google أو Meta، أو مراسلتنا على concierge@nightlifemilan.com.",
  },
  bg: {
    t: "Технически, статистически и рекламни бисквитки",
    a: "Сайтът използва технически бисквитки за език, валута, количка, вход в профила и сигурност на плащанията. Използва и статистически и рекламни бисквитки на Google (Analytics и Ads) и Meta (Pixel и Conversions API).",
    b: "С тях измерваме посещения, кликвания към WhatsApp и покупки и показваме подходящи реклами. При покупка можем да изпратим на Google и Meta вашия имейл, телефон и име в хеширан вид (SHA-256) заедно със сумата на поръчката.",
    o: "За да възразите, блокирайте бисквитките в браузъра, променете рекламните предпочитания в профила си в Google или Meta или пишете на concierge@nightlifemilan.com.",
  },
  hr: {
    t: "Tehnički, statistički i oglasni kolačići",
    a: "Stranica koristi tehničke kolačiće za jezik, valutu, košaricu, prijavu u račun i sigurnost plaćanja. Koristi i statističke i oglasne kolačiće tvrtki Google (Analytics i Ads) i Meta (Pixel i Conversions API).",
    b: "Njima mjerimo posjete, klikove na WhatsApp i kupnje te prikazujemo relevantne oglase. Pri kupnji Googleu i Meti možemo poslati vašu e-poštu, telefon i ime u hashiranom obliku (SHA-256), zajedno s iznosom narudžbe.",
    o: "Ako se tome protivite, blokirajte kolačiće u pregledniku, promijenite postavke oglasa na svojem Google ili Meta računu ili pišite na concierge@nightlifemilan.com.",
  },
  cs: {
    t: "Technické, statistické a reklamní cookies",
    a: "Web používá technické cookies pro jazyk, měnu, košík, přihlášení k účtu a bezpečnost plateb. Používá také statistické a reklamní cookies společností Google (Analytics a Ads) a Meta (Pixel a Conversions API).",
    b: "Měříme s nimi návštěvy, kliknutí na WhatsApp a nákupy a zobrazujeme relevantní reklamy. Při nákupu můžeme společnostem Google a Meta předat váš e-mail, telefon a jméno v hashované podobě (SHA-256) spolu s částkou objednávky.",
    o: "Pokud nesouhlasíte, zablokujte cookies v prohlížeči, změňte nastavení reklam ve svém účtu Google nebo Meta, případně napište na concierge@nightlifemilan.com.",
  },
  da: {
    t: "Tekniske cookies, statistik- og annoncecookies",
    a: "Webstedet bruger tekniske cookies til sprog, valuta, kurv, login og betalingssikkerhed. Det bruger også statistik- og annoncecookies fra Google (Analytics og Ads) og Meta (Pixel og Conversions API).",
    b: "Med dem måler vi besøg, klik på WhatsApp og køb og viser relevante annoncer. Når du køber, kan vi sende din e-mail, dit telefonnummer og dit navn i hashet form (SHA-256) til Google og Meta sammen med ordrebeløbet.",
    o: "Vil du gøre indsigelse, kan du blokere cookies i browseren, ændre annonceindstillingerne på din Google- eller Meta-konto eller skrive til concierge@nightlifemilan.com.",
  },
  et: {
    t: "Tehnilised, statistika- ja reklaamiküpsised",
    a: "Sait kasutab tehnilisi küpsiseid keele, valuuta, ostukorvi, kontole sisselogimise ja maksete turvalisuse jaoks. Lisaks kasutab see Google'i (Analytics ja Ads) ning Meta (Pixel ja Conversions API) statistika- ja reklaamiküpsiseid.",
    b: "Nende abil mõõdame külastusi, WhatsAppi klõpse ja oste ning näitame asjakohaseid reklaame. Ostu korral võime saata Google'ile ja Metale teie e-posti, telefoninumbri ja nime räsitud kujul (SHA-256) koos tellimuse summaga.",
    o: "Kui te sellega ei nõustu, blokeerige küpsised brauseris, muutke reklaamieelistusi oma Google'i või Meta kontol või kirjutage aadressile concierge@nightlifemilan.com.",
  },
  fi: {
    t: "Tekniset, tilastolliset ja mainosevästeet",
    a: "Sivusto käyttää teknisiä evästeitä kieltä, valuuttaa, ostoskoria, kirjautumista ja maksujen turvallisuutta varten. Lisäksi se käyttää Googlen (Analytics ja Ads) ja Metan (Pixel ja Conversions API) tilasto- ja mainosevästeitä.",
    b: "Niiden avulla mittaamme käyntejä, WhatsApp-klikkauksia ja ostoja sekä näytämme osuvia mainoksia. Kun teet ostoksen, voimme lähettää Googlelle ja Metalle sähköpostisi, puhelinnumerosi ja nimesi tiivistettynä (SHA-256) yhdessä tilauksen summan kanssa.",
    o: "Jos et halua tätä, voit estää evästeet selaimessa, muuttaa mainosasetuksia Google- tai Meta-tililläsi tai kirjoittaa osoitteeseen concierge@nightlifemilan.com.",
  },
  el: {
    t: "Τεχνικά, στατιστικά και διαφημιστικά cookies",
    a: "Ο ιστότοπος χρησιμοποιεί τεχνικά cookies για τη γλώσσα, το νόμισμα, το καλάθι, τη σύνδεση στον λογαριασμό και την ασφάλεια των πληρωμών. Χρησιμοποιεί επίσης στατιστικά και διαφημιστικά cookies της Google (Analytics και Ads) και της Meta (Pixel και Conversions API).",
    b: "Με αυτά μετράμε επισκέψεις, κλικ στο WhatsApp και αγορές και προβάλλουμε σχετικές διαφημίσεις. Όταν αγοράζετε, μπορεί να στείλουμε στην Google και στη Meta το email, το τηλέφωνο και το όνομά σας σε κατακερματισμένη μορφή (SHA-256), μαζί με το ποσό της παραγγελίας.",
    o: "Για να αντιταχθείτε, μπορείτε να αποκλείσετε τα cookies στο πρόγραμμα περιήγησης, να αλλάξετε τις προτιμήσεις διαφημίσεων στον λογαριασμό σας Google ή Meta ή να γράψετε στο concierge@nightlifemilan.com.",
  },
  hu: {
    t: "Technikai, statisztikai és hirdetési sütik",
    a: "Az oldal technikai sütiket használ a nyelvhez, a pénznemhez, a kosárhoz, a belépéshez és a fizetés biztonságához. Emellett a Google (Analytics és Ads) és a Meta (Pixel és Conversions API) statisztikai és hirdetési sütijeit is használja.",
    b: "Ezekkel mérjük a látogatásokat, a WhatsApp-kattintásokat és a vásárlásokat, és releváns hirdetéseket jelenítünk meg. Vásárláskor az e-mail-címét, telefonszámát és nevét hash formában (SHA-256), a rendelés összegével együtt elküldhetjük a Google és a Meta részére.",
    o: "Ha ezt nem szeretné, tiltsa le a sütiket a böngészőben, módosítsa a hirdetési beállításokat Google- vagy Meta-fiókjában, vagy írjon a következő címre: concierge@nightlifemilan.com.",
  },
  ga: {
    t: "Fianáin theicniúla, staitistiúla agus fógraíochta",
    a: "Úsáideann an suíomh fianáin theicniúla don teanga, don airgeadra, don chiseán, don logáil isteach agus do shlándáil íocaíochtaí. Úsáideann sé freisin fianáin staitistiúla agus fógraíochta ó Google (Analytics agus Ads) agus ó Meta (Pixel agus Conversions API).",
    b: "Leo sin tomhaisimid cuairteanna, cliceanna ar WhatsApp agus ceannacháin, agus taispeánaimid fógraí ábhartha. Nuair a cheannaíonn tú, féadfaimid do ríomhphost, d'uimhir fóin agus d'ainm a sheoladh chuig Google agus Meta i bhfoirm haiseáilte (SHA-256), mar aon le méid an ordaithe.",
    o: "Chun cur ina choinne, is féidir leat fianáin a bhlocáil sa bhrabhsálaí, na roghanna fógraíochta a athrú i do chuntas Google nó Meta, nó scríobh chuig concierge@nightlifemilan.com.",
  },
  lv: {
    t: "Tehniskās, statistikas un reklāmas sīkdatnes",
    a: "Vietne izmanto tehniskās sīkdatnes valodai, valūtai, grozam, pieteikšanās kontā un maksājumu drošībai. Tā izmanto arī Google (Analytics un Ads) un Meta (Pixel un Conversions API) statistikas un reklāmas sīkdatnes.",
    b: "Ar tām mēs mērām apmeklējumus, WhatsApp klikšķus un pirkumus un rādām atbilstošas reklāmas. Pirkuma brīdī mēs varam nosūtīt Google un Meta jūsu e-pastu, tālruni un vārdu jauktā veidā (SHA-256) kopā ar pasūtījuma summu.",
    o: "Lai iebilstu, bloķējiet sīkdatnes pārlūkprogrammā, mainiet reklāmu iestatījumus savā Google vai Meta kontā vai rakstiet uz concierge@nightlifemilan.com.",
  },
  lt: {
    t: "Techniniai, statistiniai ir reklamos slapukai",
    a: "Svetainė naudoja techninius slapukus kalbai, valiutai, krepšeliui, prisijungimui prie paskyros ir mokėjimų saugumui. Ji taip pat naudoja „Google“ (Analytics ir Ads) ir „Meta“ (Pixel ir Conversions API) statistinius ir reklamos slapukus.",
    b: "Jais matuojame apsilankymus, WhatsApp paspaudimus ir pirkimus bei rodome aktualią reklamą. Jums perkant, galime perduoti „Google“ ir „Meta“ jūsų el. paštą, telefoną ir vardą maišos forma (SHA-256) kartu su užsakymo suma.",
    o: "Jei nesutinkate, užblokuokite slapukus naršyklėje, pakeiskite reklamos nuostatas savo „Google“ ar „Meta“ paskyroje arba rašykite concierge@nightlifemilan.com.",
  },
  mt: {
    t: "Cookies tekniċi, statistiċi u ta' reklamar",
    a: "Is-sit juża cookies tekniċi għal-lingwa, il-munita, il-basket, id-dħul fil-kont u s-sigurtà tal-ħlasijiet. Juża wkoll cookies statistiċi u ta' reklamar ta' Google (Analytics u Ads) u ta' Meta (Pixel u Conversions API).",
    b: "Bihom inkejlu ż-żjarat, il-klikks fuq WhatsApp u x-xiri, u nuru reklami rilevanti. Meta tixtri, nistgħu nibagħtu lil Google u lil Meta l-email, in-numru tat-telefown u ismek f'forma hashed (SHA-256), flimkien mal-ammont tal-ordni.",
    o: "Biex toġġezzjona, tista' timblokka l-cookies fil-browser, tibdel il-preferenzi tar-reklami fil-kont tiegħek ta' Google jew ta' Meta, jew tikteb lil concierge@nightlifemilan.com.",
  },
  pl: {
    t: "Pliki cookie techniczne, statystyczne i reklamowe",
    a: "Strona używa technicznych plików cookie do obsługi języka, waluty, koszyka, logowania i bezpieczeństwa płatności. Używa też statystycznych i reklamowych plików cookie firm Google (Analytics i Ads) oraz Meta (Pixel i Conversions API).",
    b: "Dzięki nim mierzymy wizyty, kliknięcia w WhatsApp i zakupy oraz wyświetlamy dopasowane reklamy. Przy zakupie możemy przekazać firmom Google i Meta Twój e-mail, numer telefonu i imię z nazwiskiem w postaci skrótu (SHA-256) wraz z kwotą zamówienia.",
    o: "Jeśli się na to nie zgadzasz, zablokuj pliki cookie w przeglądarce, zmień ustawienia reklam na koncie Google lub Meta albo napisz na concierge@nightlifemilan.com.",
  },
  ro: {
    t: "Cookie-uri tehnice, statistice și publicitare",
    a: "Site-ul folosește cookie-uri tehnice pentru limbă, monedă, coș, autentificare și securitatea plăților. Folosește și cookie-uri statistice și publicitare de la Google (Analytics și Ads) și Meta (Pixel și Conversions API).",
    b: "Cu ele măsurăm vizitele, clicurile pe WhatsApp și achizițiile și afișăm reclame relevante. Când cumperi, putem trimite către Google și Meta e-mailul, telefonul și numele tău în formă hash (SHA-256), împreună cu suma comenzii.",
    o: "Dacă nu ești de acord, poți bloca cookie-urile din browser, poți schimba preferințele de reclame din contul Google sau Meta ori ne poți scrie la concierge@nightlifemilan.com.",
  },
  sk: {
    t: "Technické, štatistické a reklamné cookies",
    a: "Web používa technické cookies pre jazyk, menu, košík, prihlásenie do účtu a bezpečnosť platieb. Používa aj štatistické a reklamné cookies spoločností Google (Analytics a Ads) a Meta (Pixel a Conversions API).",
    b: "Meriame nimi návštevy, kliknutia na WhatsApp a nákupy a zobrazujeme relevantné reklamy. Pri nákupe môžeme spoločnostiam Google a Meta odoslať váš e-mail, telefón a meno v hašovanej podobe (SHA-256) spolu so sumou objednávky.",
    o: "Ak nesúhlasíte, zablokujte cookies v prehliadači, zmeňte nastavenia reklám vo svojom účte Google alebo Meta, prípadne napíšte na concierge@nightlifemilan.com.",
  },
  sl: {
    t: "Tehnični, statistični in oglaševalski piškotki",
    a: "Spletno mesto uporablja tehnične piškotke za jezik, valuto, košarico, prijavo v račun in varnost plačil. Uporablja tudi statistične in oglaševalske piškotke podjetij Google (Analytics in Ads) in Meta (Pixel in Conversions API).",
    b: "Z njimi merimo obiske, klike na WhatsApp in nakupe ter prikazujemo ustrezne oglase. Ob nakupu lahko podjetjema Google in Meta pošljemo vaš e-naslov, telefon in ime v zgoščeni obliki (SHA-256) skupaj z zneskom naročila.",
    o: "Če se s tem ne strinjate, blokirajte piškotke v brskalniku, spremenite nastavitve oglasov v računu Google ali Meta ali pišite na concierge@nightlifemilan.com.",
  },
  sv: {
    t: "Tekniska cookies, statistik- och annonscookies",
    a: "Webbplatsen använder tekniska cookies för språk, valuta, varukorg, inloggning och betalningssäkerhet. Den använder också statistik- och annonscookies från Google (Analytics och Ads) och Meta (Pixel och Conversions API).",
    b: "Med dem mäter vi besök, klick på WhatsApp och köp och visar relevanta annonser. När du köper kan vi skicka din e-post, ditt telefonnummer och ditt namn i hashad form (SHA-256) till Google och Meta tillsammans med orderbeloppet.",
    o: "Vill du inte det kan du blockera cookies i webbläsaren, ändra annonsinställningarna i ditt Google- eller Meta-konto eller skriva till concierge@nightlifemilan.com.",
  },
  no: {
    t: "Tekniske informasjonskapsler, statistikk og annonser",
    a: "Nettstedet bruker tekniske informasjonskapsler for språk, valuta, handlekurv, innlogging og betalingssikkerhet. Det bruker også statistikk- og annonsekapsler fra Google (Analytics og Ads) og Meta (Pixel og Conversions API).",
    b: "Med dem måler vi besøk, klikk på WhatsApp og kjøp, og viser relevante annonser. Når du kjøper, kan vi sende e-post, telefonnummer og navn i hashet form (SHA-256) til Google og Meta sammen med ordrebeløpet.",
    o: "Vil du reservere deg, kan du blokkere informasjonskapsler i nettleseren, endre annonseinnstillingene på Google- eller Meta-kontoen din eller skrive til concierge@nightlifemilan.com.",
  },
  is: {
    t: "Tæknilegar, tölfræðilegar og auglýsingavafrakökur",
    a: "Vefurinn notar tæknilegar vafrakökur fyrir tungumál, gjaldmiðil, körfu, innskráningu og greiðsluöryggi. Hann notar einnig tölfræði- og auglýsingavafrakökur frá Google (Analytics og Ads) og Meta (Pixel og Conversions API).",
    b: "Með þeim mælum við heimsóknir, smelli á WhatsApp og kaup og birtum viðeigandi auglýsingar. Þegar þú kaupir getum við sent Google og Meta netfang þitt, símanúmer og nafn á tættu formi (SHA-256) ásamt upphæð pöntunar.",
    o: "Ef þú vilt andmæla geturðu lokað á vafrakökur í vafranum, breytt auglýsingastillingum á Google- eða Meta-reikningnum þínum eða skrifað á concierge@nightlifemilan.com.",
  },
  uk: {
    t: "Технічні, аналітичні та рекламні файли cookie",
    a: "Сайт використовує технічні файли cookie для мови, валюти, кошика, входу в акаунт і безпеки платежів. Він також використовує аналітичні та рекламні файли cookie Google (Analytics і Ads) та Meta (Pixel і Conversions API).",
    b: "З їхньою допомогою ми вимірюємо відвідування, переходи у WhatsApp і покупки та показуємо доречну рекламу. Під час покупки ми можемо передати Google і Meta вашу пошту, телефон та ім'я в хешованому вигляді (SHA-256) разом із сумою замовлення.",
    o: "Щоб відмовитися, заблокуйте файли cookie у браузері, змініть налаштування реклами в акаунті Google чи Meta або напишіть на concierge@nightlifemilan.com.",
  },
  sq: {
    t: "Cookie teknike, statistikore dhe reklamuese",
    a: "Faqja përdor cookie teknike për gjuhën, monedhën, shportën, hyrjen në llogari dhe sigurinë e pagesave. Përdor gjithashtu cookie statistikore dhe reklamuese nga Google (Analytics dhe Ads) dhe Meta (Pixel dhe Conversions API).",
    b: "Me to matim vizitat, klikimet në WhatsApp dhe blerjet, si dhe shfaqim reklama të përshtatshme. Kur blen, mund t'u dërgojmë Google dhe Meta emailin, telefonin dhe emrin tënd në formë hash (SHA-256), bashkë me shumën e porosisë.",
    o: "Për të kundërshtuar, mund të bllokosh cookie-t në shfletues, të ndryshosh preferencat e reklamave në llogarinë Google ose Meta, ose të shkruash te concierge@nightlifemilan.com.",
  },
  sr: {
    t: "Tehnički, statistički i reklamni kolačići",
    a: "Sajt koristi tehničke kolačiće za jezik, valutu, korpu, prijavu na nalog i bezbednost plaćanja. Koristi i statističke i reklamne kolačiće kompanija Google (Analytics i Ads) i Meta (Pixel i Conversions API).",
    b: "Pomoću njih merimo posete, klikove na WhatsApp i kupovine i prikazujemo relevantne oglase. Prilikom kupovine možemo da pošaljemo kompanijama Google i Meta vaš imejl, telefon i ime u heširanom obliku (SHA-256), zajedno sa iznosom porudžbine.",
    o: "Ako se ne slažete, blokirajte kolačiće u pregledaču, promenite podešavanja oglasa na svom Google ili Meta nalogu ili pišite na concierge@nightlifemilan.com.",
  },
  bs: {
    t: "Tehnički, statistički i reklamni kolačići",
    a: "Stranica koristi tehničke kolačiće za jezik, valutu, korpu, prijavu na račun i sigurnost plaćanja. Koristi i statističke i reklamne kolačiće kompanija Google (Analytics i Ads) i Meta (Pixel i Conversions API).",
    b: "Njima mjerimo posjete, klikove na WhatsApp i kupovine te prikazujemo relevantne oglase. Prilikom kupovine kompanijama Google i Meta možemo poslati vaš e-mail, telefon i ime u heširanom obliku (SHA-256), zajedno s iznosom narudžbe.",
    o: "Ako se ne slažete, blokirajte kolačiće u pregledniku, promijenite postavke oglasa na svom Google ili Meta računu ili pišite na concierge@nightlifemilan.com.",
  },
  mk: {
    t: "Технички, статистички и рекламни колачиња",
    a: "Страницата користи технички колачиња за јазик, валута, кошничка, најава и безбедност на плаќањата. Користи и статистички и рекламни колачиња од Google (Analytics и Ads) и Meta (Pixel и Conversions API).",
    b: "Со нив мериме посети, кликови на WhatsApp и купувања и прикажуваме соодветни реклами. При купување можеме да ги испратиме до Google и Meta вашата е-пошта, телефон и име во хеширан облик (SHA-256), заедно со износот на нарачката.",
    o: "Ако не се согласувате, блокирајте ги колачињата во прелистувачот, сменете ги поставките за реклами на вашата сметка на Google или Meta или пишете на concierge@nightlifemilan.com.",
  },
};

export const ADVERTISING_PRIVACY_LOCALES = Object.keys(COPY);

export function getAdvertisingPrivacyCopy(locale: string): AdvertisingPrivacyCopy {
  return COPY[locale] || COPY.en;
}
