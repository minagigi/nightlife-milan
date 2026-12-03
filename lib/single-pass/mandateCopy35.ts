import { DEFAULT_LOCALE, type LocaleCode } from '@/lib/i18n/localeRegistry';

export const CURRENT_TERMS_VERSION = '2026-12-04.2';

export type MandateLocaleCopy = {
  checkboxBeforeLink: string;
  checkboxTermsLink: string;
  checkboxAfterLink: string;
  venuePriceLabel: string;
  bookingFeeLabel: string;
  totalLabel: string;
  conciergeBadge: string;
  thankYouMandateSubtitle: string;
};

export const MANDATE_COPY_35: Readonly<Record<LocaleCode, MandateLocaleCopy>> = {
  it: {
    checkboxBeforeLink:
      'Incarico Nightlife Milan (brand di Magister Mida LLC) di acquistare il biglietto o effettuare la prenotazione in mio nome e per mio conto e accetto i ',
    checkboxTermsLink: 'Termini e Condizioni',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Prezzo del locale',
    bookingFeeLabel: 'Corrispettivo del servizio di concierge (Booking fee)',
    totalLabel: 'Totale',
    conciergeBadge: 'Nightlife Milan · Servizio Concierge e Prenotazione Crittografata',
    thankYouMandateSubtitle:
      'Abbiamo ricevuto il tuo incarico. Riceverai il biglietto o la conferma, con il documento emesso dal locale o dalla biglietteria ove previsto e, separatamente, la nostra fattura per il servizio di concierge.',
  },
  en: {
    checkboxBeforeLink:
      'I instruct Nightlife Milan (a brand of Magister Mida LLC) to purchase the ticket or make the reservation in my name and on my behalf and I accept the ',
    checkboxTermsLink: 'Terms & Conditions',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Venue price',
    bookingFeeLabel: 'Concierge service fee (Booking fee)',
    totalLabel: 'Total',
    conciergeBadge: 'Nightlife Milan · Concierge Service & Encrypted Checkout',
    thankYouMandateSubtitle:
      'We have received your mandate. You will receive the ticket or booking confirmation, together with the document issued by the venue or box office where applicable, and, separately, our invoice for the concierge service.',
  },
  es: {
    checkboxBeforeLink:
      'Encargo a Nightlife Milan (marca de Magister Mida LLC) comprar la entrada o efectuar la reserva en mi nombre y por mi cuenta y acepto los ',
    checkboxTermsLink: 'Términos y Condiciones',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Precio del local',
    bookingFeeLabel: 'Contraprestación del servicio de concierge (Booking fee)',
    totalLabel: 'Total',
    conciergeBadge: 'Nightlife Milan · Servicio Concierge y Pago Cifrado',
    thankYouMandateSubtitle:
      'Hemos recibido tu encargo. Recibirás la entrada o la confirmación, junto con el documento emitido por el local o la taquilla cuando proceda y, por separado, nuestra factura por el servicio de concierge.',
  },
  fr: {
    checkboxBeforeLink:
      'Je donne mandat à Nightlife Milan (marque de Magister Mida LLC) d’acheter le billet ou d’effectuer la réservation en mon nom et pour mon compte et j’accepte les ',
    checkboxTermsLink: 'Conditions Générales',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Prix de l’établissement',
    bookingFeeLabel: 'Rémunération du service de conciergerie (Booking fee)',
    totalLabel: 'Total',
    conciergeBadge: 'Nightlife Milan · Service de Conciergerie et Paiement Chiffré',
    thankYouMandateSubtitle:
      'Nous avons bien reçu votre mandat. Vous recevrez le billet ou la confirmation, accompagné du document émis par l’établissement ou la billetterie lorsqu’il est prévu et, séparément, notre facture pour le service de conciergerie.',
  },
  de: {
    checkboxBeforeLink:
      'Ich beauftrage Nightlife Milan (Marke der Magister Mida LLC), das Ticket oder die Reservierung in meinem Namen und für meine Rechnung zu erwerben bzw. vorzunehmen, und akzeptiere die ',
    checkboxTermsLink: 'Allgemeinen Geschäftsbedingungen',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Preis des Lokals',
    bookingFeeLabel: 'Vergütung für den Concierge-Service (Booking fee)',
    totalLabel: 'Gesamtbetrag',
    conciergeBadge: 'Nightlife Milan · Concierge-Service und Verschlüsselte Zahlung',
    thankYouMandateSubtitle:
      'Wir haben Ihren Auftrag erhalten. Sie erhalten das Ticket oder die Bestätigung zusammen mit dem gegebenenfalls vom Lokal oder der Vorverkaufsstelle ausgestellten Beleg sowie gesondert unsere Rechnung für den Concierge-Service.',
  },
  pt: {
    checkboxBeforeLink:
      'Incumbido a Nightlife Milan (marca da Magister Mida LLC) de adquirir o bilhete ou efetuar a reserva em meu nome e por minha conta e aceito os ',
    checkboxTermsLink: 'Termos e Condições',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Preço do estabelecimento',
    bookingFeeLabel: 'Remuneração do serviço de concierge (Booking fee)',
    totalLabel: 'Total',
    conciergeBadge: 'Nightlife Milan · Serviço Concierge e Pagamento Encriptado',
    thankYouMandateSubtitle:
      'Recebemos o seu mandato. Receberá o bilhete ou a confirmação, com o documento emitido pelo estabelecimento ou pela bilheteira quando aplicável e, separadamente, a nossa fatura pelo serviço de concierge.',
  },
  nl: {
    checkboxBeforeLink:
      'Ik geef Nightlife Milan (merk van Magister Mida LLC) opdracht om op mijn naam en voor mijn rekening het ticket te kopen of de reservering te plaatsen en ik ga akkoord met de ',
    checkboxTermsLink: 'Algemene Voorwaarden',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Prijs van de locatie',
    bookingFeeLabel: 'Vergoeding voor de conciërgeservice (Booking fee)',
    totalLabel: 'Totaal',
    conciergeBadge: 'Nightlife Milan · Conciërgeservice en Versleutelde Betaling',
    thankYouMandateSubtitle:
      'Wij hebben uw opdracht ontvangen. U ontvangt het ticket of de bevestiging, met het door de locatie of het ticketkantoor uitgereikte document indien van toepassing, en afzonderlijk onze factuur voor de conciërgeservice.',
  },
  ru: {
    checkboxBeforeLink:
      'Поручаю Nightlife Milan (бренд компании Magister Mida LLC) приобрести билет или оформить бронирование от моего имени и за мой счёт и принимаю ',
    checkboxTermsLink: 'Условия и положения',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Цена заведения',
    bookingFeeLabel: 'Вознаграждение за консьерж-сервис (Booking fee)',
    totalLabel: 'Итого',
    conciergeBadge: 'Nightlife Milan · Консьерж-сервис и Защищённая Оплата',
    thankYouMandateSubtitle:
      'Мы получили ваше поручение. Вы получите билет или подтверждение вместе с документом от заведения или билетной кассы (если предусмотрено) и отдельно наш счёт за консьерж-сервис.',
  },
  tr: {
    checkboxBeforeLink:
      'Nightlife Milan’ı (Magister Mida LLC markası) kendi adıma ve kendi hesabıma bilet satın almak veya rezervasyon yapmak üzere görevlendiriyor ve ',
    checkboxTermsLink: 'Şartlar ve Koşulları',
    checkboxAfterLink: ' kabul ediyorum.',
    venuePriceLabel: 'Mekân fiyatı',
    bookingFeeLabel: 'Concierge hizmet bedeli (Booking fee)',
    totalLabel: 'Toplam',
    conciergeBadge: 'Nightlife Milan · Concierge Hizmeti ve Şifreli Ödeme',
    thankYouMandateSubtitle:
      'Görevlendirmenizi aldık. Öngörüldüğü hallerde mekân veya gişe tarafından düzenlenen belgeyle birlikte biletinizi ya da onayınızı ve ayrı olarak concierge hizmetine ilişkin faturamızı alacaksınız.',
  },
  zh: {
    checkboxBeforeLink:
      '我委托 Nightlife Milan（Magister Mida LLC 旗下品牌）以我的名义并代我购买门票或办理预订，并同意',
    checkboxTermsLink: '《条款与条件》',
    checkboxAfterLink: '。',
    venuePriceLabel: '场所价格',
    bookingFeeLabel: '礼宾服务费 (Booking fee)',
    totalLabel: '总计',
    conciergeBadge: 'Nightlife Milan · 礼宾服务与加密结账',
    thankYouMandateSubtitle:
      '我们已收到您的委托。您将收到门票或预订确认函（附场所或售票处按规定开具的凭证，如适用），并另行收到我们开具的礼宾服务发票。',
  },
  ar: {
    checkboxBeforeLink:
      'أكلّف Nightlife Milan (علامة تجارية لشركة Magister Mida LLC) بشراء التذكرة أو إجراء الحجز باسمي ولحسابي وأوافق على ',
    checkboxTermsLink: 'الشروط والأحكام',
    checkboxAfterLink: '.',
    venuePriceLabel: 'سعر المكان',
    bookingFeeLabel: 'مقابل خدمة الكونسيرج (Booking fee)',
    totalLabel: 'الإجمالي',
    conciergeBadge: 'Nightlife Milan · خدمة الكونسيرج والدفع المشفر',
    thankYouMandateSubtitle:
      'لقد استلمنا تكليفك. ستصلك التذكرة أو تأكيد الحجز مع المستند الصادر عن المكان أو شباك التذاكر متى كان مقرراً، وبشكل منفصل فاتورتنا الخاصة بخدمة الكونسيرج.',
  },
  bg: {
    checkboxBeforeLink:
      'Възлагам на Nightlife Milan (марка на Magister Mida LLC) да закупи билета или да извърши резервацията от мое име и за моя сметка и приемам ',
    checkboxTermsLink: 'Общите условия',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Цена на заведението',
    bookingFeeLabel: 'Възнаграждение за консиерж услугата (Booking fee)',
    totalLabel: 'Общо',
    conciergeBadge: 'Nightlife Milan · Консиерж услуга и Криптирано Плащане',
    thankYouMandateSubtitle:
      'Получихме вашата поръчка. Ще получите билета или потвърждението с документа, издаден от заведението или касата, когато е предвидено, и отделно нашата фактура за консиерж услугата.',
  },
  hr: {
    checkboxBeforeLink:
      'Dajem nalog Nightlife Milan (marka društva Magister Mida LLC) da u moje ime i za moj račun kupi ulaznicu ili izvrši rezervaciju te prihvaćam ',
    checkboxTermsLink: 'Uvjete i odredbe',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Cijena lokala',
    bookingFeeLabel: 'Naknada za uslugu conciergea (Booking fee)',
    totalLabel: 'Ukupno',
    conciergeBadge: 'Nightlife Milan · Usluga Conciergea i Šifrirano Plaćanje',
    thankYouMandateSubtitle:
      'Zaprimili smo vaš nalog. Primit ćete ulaznicu ili potvrdu, s dokumentom koji izdaje lokal ili blagajna gdje je predviđeno, te zasebno naš račun za uslugu conciergea.',
  },
  cs: {
    checkboxBeforeLink:
      'Pověřuji Nightlife Milan (značka společnosti Magister Mida LLC), aby mým jménem a na můj účet zakoupila vstupenku nebo provedla rezervaci, a přijímám ',
    checkboxTermsLink: 'Obchodní podmínky',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Cena podniku',
    bookingFeeLabel: 'Odměna za službu concierge (Booking fee)',
    totalLabel: 'Celkem',
    conciergeBadge: 'Nightlife Milan · Služba Concierge a Šifrovaná Platba',
    thankYouMandateSubtitle:
      'Obdrželi jsme váš příkaz. Obdržíte vstupenku nebo potvrzení spolu s dokladem vystaveným podnikem či pokladnou, je-li stanoven, a samostatně naši fakturu za službu concierge.',
  },
  da: {
    checkboxBeforeLink:
      'Jeg giver Nightlife Milan (et varemærke tilhørende Magister Mida LLC) opdrag til at købe billetten eller foretage reservationen i mit navn og for min regning, og jeg accepterer ',
    checkboxTermsLink: 'Vilkår og betingelser',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Stedets pris',
    bookingFeeLabel: 'Vederlag for conciergeservice (Booking fee)',
    totalLabel: 'I alt',
    conciergeBadge: 'Nightlife Milan · Conciergeservice og Krypteret Betaling',
    thankYouMandateSubtitle:
      'Vi har modtaget dit opdrag. Du modtager billetten eller bekræftelsen med det bilag, der eventuelt udstedes af stedet eller billetkontoret, og særskilt vores faktura for conciergeservicen.',
  },
  et: {
    checkboxBeforeLink:
      'Annan Nightlife Milanile (ettevõtte Magister Mida LLC kaubamärk) käsundi osta pilet või teha broneering minu nimel ja minu arvel ning nõustun dokumendiga ',
    checkboxTermsLink: 'Kasutustingimused',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Toimumiskoha hind',
    bookingFeeLabel: 'Concierge-teenuse tasu (Booking fee)',
    totalLabel: 'Kokku',
    conciergeBadge: 'Nightlife Milan · Concierge-teenus ja Krüpteeritud Makse',
    thankYouMandateSubtitle:
      'Oleme teie käsundi kätte saanud. Saate pileti või kinnituse koos toimumiskoha või piletikassa väljastatud dokumendiga, kui see on ette nähtud, ning eraldi meie arve concierge-teenuse eest.',
  },
  fi: {
    checkboxBeforeLink:
      'Annan Nightlife Milanille (Magister Mida LLC:n brändi) toimeksiannon ostaa lipun tai tehdä varauksen nimissäni ja lukuuni sekä hyväksyn ',
    checkboxTermsLink: 'Käyttöehdot',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Tapahtumapaikan hinta',
    bookingFeeLabel: 'Concierge-palvelun korvaus (Booking fee)',
    totalLabel: 'Yhteensä',
    conciergeBadge: 'Nightlife Milan · Concierge-palvelu ja Salattu Maksu',
    thankYouMandateSubtitle:
      'Olemme vastaanottaneet toimeksiantosi. Saat lipun tai vahvistuksen sekä tarvittaessa tapahtumapaikan tai lipunmyynnin antaman tositteen ja erikseen laskumme concierge-palvelusta.',
  },
  el: {
    checkboxBeforeLink:
      'Αναθέτω στο Nightlife Milan (σήμα της Magister Mida LLC) να αγοράσει το εισιτήριο ή να πραγματοποιήσει την κράτηση επ’ ονόματί μου και για λογαριασμό μου και αποδέχομαι τους ',
    checkboxTermsLink: 'Όρους και Προϋποθέσεις',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Τιμή χώρου',
    bookingFeeLabel: 'Αμοιβή υπηρεσίας concierge (Booking fee)',
    totalLabel: 'Σύνολο',
    conciergeBadge: 'Nightlife Milan · Υπηρεσία Concierge και Κρυπτογραφημένη Πληρωμή',
    thankYouMandateSubtitle:
      'Λάβαμε την εντολή σας. Θα λάβετε το εισιτήριο ή την επιβεβαίωση, με το παραστατικό του χώρου ή του εκδοτηρίου όπου προβλέπεται, και ξεχωριστά το τιμολόγιό μας για την υπηρεσία concierge.',
  },
  hu: {
    checkboxBeforeLink:
      'Megbízom a Nightlife Milant (a Magister Mida LLC márkája), hogy a nevemben és a javamra megvásárolja a jegyet vagy elvégezze a foglalást, és elfogadom az ',
    checkboxTermsLink: 'Általános Szerződési Feltételeket',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Helyszín ára',
    bookingFeeLabel: 'Concierge-szolgáltatás díja (Booking fee)',
    totalLabel: 'Összesen',
    conciergeBadge: 'Nightlife Milan · Concierge-szolgáltatás és Titkosított Fizetés',
    thankYouMandateSubtitle:
      'Megkaptuk a megbízását. Megkapja a jegyet vagy a visszaigazolást a helyszín vagy jegypénztár által kiállított bizonylattal együtt (amennyiben előírt), valamint külön a concierge-szolgáltatásról szóló számlánkat.',
  },
  ga: {
    checkboxBeforeLink:
      'Tugaim sainordú do Nightlife Milan (branda de chuid Magister Mida LLC) an ticéad a cheannach nó an áirithint a dhéanamh i m’ainm agus thar mo cheann agus glacaim leis na ',
    checkboxTermsLink: 'Téarmaí agus Coinníollacha',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Praghas an ionaid',
    bookingFeeLabel: 'Táille seirbhíse concierge (Booking fee)',
    totalLabel: 'Iomlán',
    conciergeBadge: 'Nightlife Milan · Seirbhís Concierge agus Íocaíocht Chriptithe',
    thankYouMandateSubtitle:
      'Fuaireamar do shainordú. Gheobhaidh tú an ticéad nó an deimhniú, mar aon leis an doiciméad arna eisiúint ag an ionad nó oifig na dticéad nuair is infheidhme, agus ár sonrasc ar leithligh as an tseirbhís concierge.',
  },
  lv: {
    checkboxBeforeLink:
      'Uzdodu Nightlife Milan (Magister Mida LLC zīmols) manā vārdā un uz mana rēķina iegādāties biļeti vai veikt rezervāciju un piekrītu ',
    checkboxTermsLink: 'Noteikumiem un nosacījumiem',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Norises vietas cena',
    bookingFeeLabel: 'Atlīdzība par konsjerža pakalpojumu (Booking fee)',
    totalLabel: 'Kopā',
    conciergeBadge: 'Nightlife Milan · Konsjerža Pakalpojums un Šifrēts Maksājums',
    thankYouMandateSubtitle:
      'Esam saņēmuši jūsu uzdevumu. Jūs saņemsiet biļeti vai apstiprinājumu ar norises vietas vai biļešu kases izsniegtu dokumentu, ja tāds ir paredzēts, un atsevišķi mūsu rēķinu par konsjerža pakalpojumu.',
  },
  lt: {
    checkboxBeforeLink:
      'Pavedu Nightlife Milan (Magister Mida LLC prekių ženklas) mano vardu ir mano sąskaita nupirkti bilietą arba atlikti rezervaciją ir sutinku su ',
    checkboxTermsLink: 'Taisyklėmis ir sąlygomis',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Vietos kaina',
    bookingFeeLabel: 'Atlygis už konsjeržo paslaugą (Booking fee)',
    totalLabel: 'Iš viso',
    conciergeBadge: 'Nightlife Milan · Konsjeržo Paslauga ir Šifruotas Mokėjimas',
    thankYouMandateSubtitle:
      'Gavome jūsų pavedimą. Gausite bilietą arba patvirtinimą su vietos ar bilietų kasos išduotu dokumentu, kai taikoma, ir atskirai mūsų sąskaitą faktūrą už konsjeržo paslaugą.',
  },
  mt: {
    checkboxBeforeLink:
      'Nagħti mandat lil Nightlife Milan (marka ta’ Magister Mida LLC) sabiex tixtri l-biljett jew tagħmel il-prenotazzjoni f’ismi u għan-nom tiegħi u naċċetta t-',
    checkboxTermsLink: 'Termini u Kundizzjonijiet',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Prezz tal-post',
    bookingFeeLabel: 'Ħlas għas-servizz ta’ concierge (Booking fee)',
    totalLabel: 'Total',
    conciergeBadge: 'Nightlife Milan · Servizz Concierge u Ħlas Kriptat',
    thankYouMandateSubtitle:
      'Irċevejna l-mandat tiegħek. Se tirċievi l-biljett jew il-konferma bid-dokument maħruġ mill-post jew mill-biljetterija fejn previst u, separatament, il-fattura tagħna għas-servizz ta’ concierge.',
  },
  pl: {
    checkboxBeforeLink:
      'Zlecam Nightlife Milan (marka spółki Magister Mida LLC) zakup biletu lub dokonanie rezerwacji w moim imieniu i na moją rzecz oraz akceptuję ',
    checkboxTermsLink: 'Regulamin',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Cena lokalu',
    bookingFeeLabel: 'Wynagrodzenie za usługę concierge (Booking fee)',
    totalLabel: 'Suma',
    conciergeBadge: 'Nightlife Milan · Usługa Concierge i Szyfrowana Płatność',
    thankYouMandateSubtitle:
      'Otrzymaliśmy Twoje zlecenie. Otrzymasz bilet lub potwierdzenie wraz z dokumentem wystawionym przez lokal lub kasę biletową, o ile jest przewidziany, oraz osobno naszą fakturę za usługę concierge.',
  },
  ro: {
    checkboxBeforeLink:
      'Împuternicesc Nightlife Milan (marcă a Magister Mida LLC) să cumpere biletul sau să efectueze rezervarea în numele și pe seama mea și accept ',
    checkboxTermsLink: 'Termenii și Condițiile',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Prețul localului',
    bookingFeeLabel: 'Remunerația serviciului de concierge (Booking fee)',
    totalLabel: 'Total',
    conciergeBadge: 'Nightlife Milan · Serviciu Concierge și Plată Criptată',
    thankYouMandateSubtitle:
      'Am primit mandatul dumneavoastră. Veți primi biletul sau confirmarea, împreună cu documentul emis de local sau de casa de bilete acolo unde este prevăzut și, separat, factura noastră pentru serviciul de concierge.',
  },
  sk: {
    checkboxBeforeLink:
      'Poverujem Nightlife Milan (značka spoločnosti Magister Mida LLC), aby v mojom mene a na môj účet zakúpila vstupenku alebo vykonala rezerváciu, a prijímam ',
    checkboxTermsLink: 'Obchodné podmienky',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Cena podniku',
    bookingFeeLabel: 'Odmena za službu concierge (Booking fee)',
    totalLabel: 'Spolu',
    conciergeBadge: 'Nightlife Milan · Služba Concierge a Šifrovaná Platba',
    thankYouMandateSubtitle:
      'Prijali sme váš príkaz. Dostanete vstupenku alebo potvrdenie spolu s dokladom vydaným podnikom alebo pokladnicou, ak je predpísaný, a osobitne našu faktúru za službu concierge.',
  },
  sl: {
    checkboxBeforeLink:
      'Nightlife Milan (znamka družbe Magister Mida LLC) naročam, da v mojem imenu in za moj račun kupi vstopnico ali opravi rezervacijo, ter sprejemam ',
    checkboxTermsLink: 'Splošne pogoje poslovanja',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Cena lokala',
    bookingFeeLabel: 'Nadomestilo za storitev concierge (Booking fee)',
    totalLabel: 'Skupaj',
    conciergeBadge: 'Nightlife Milan · Storitev Concierge in Šifrirano Plačilo',
    thankYouMandateSubtitle:
      'Prejeli smo vaše naročilo. Prejeli boste vstopnico ali potrditev z dokumentom, ki ga izda lokal ali blagajna, kjer je predviden, in ločeno naš račun za storitev concierge.',
  },
  sv: {
    checkboxBeforeLink:
      'Jag ger Nightlife Milan (ett varumärke som tillhör Magister Mida LLC) i uppdrag att köpa biljetten eller genomföra bokningen i mitt namn och för min räkning och jag godkänner ',
    checkboxTermsLink: 'Allmänna villkor',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Lokalens pris',
    bookingFeeLabel: 'Ersättning för conciergetjänst (Booking fee)',
    totalLabel: 'Totalt',
    conciergeBadge: 'Nightlife Milan · Conciergetjänst och Krypterad Betalning',
    thankYouMandateSubtitle:
      'Vi har tagit emot ditt uppdrag. Du får biljetten eller bekräftelsen med det underlag som lokalen eller biljettkassan utfärdar där så föreskrivs och separat vår faktura för conciergetjänsten.',
  },
  no: {
    checkboxBeforeLink:
      'Jeg gir Nightlife Milan (et varemerke som tilhører Magister Mida LLC) i oppdrag å kjøpe billetten eller foreta reservasjonen i mitt navn og for min regning, og jeg godtar ',
    checkboxTermsLink: 'Vilkår og betingelser',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Utestedets pris',
    bookingFeeLabel: 'Vederlag for conciergetjeneste (Booking fee)',
    totalLabel: 'Totalt',
    conciergeBadge: 'Nightlife Milan · Conciergetjeneste og Kryptert Betaling',
    thankYouMandateSubtitle:
      'Vi har mottatt oppdraget ditt. Du vil motta billetten eller bekreftelsen med dokumentet utstedt av utestedet eller billettkontoret der dette er fastsatt, og separat vår faktura for conciergetjenesten.',
  },
  is: {
    checkboxBeforeLink:
      'Ég fel Nightlife Milan (vörumerki Magister Mida LLC) umboð til að kaupa miðann eða bóka í mínu nafni og fyrir minn reikning og samþykki ',
    checkboxTermsLink: 'Skilmála',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Verð staðar',
    bookingFeeLabel: 'Þóknun fyrir concierge-þjónustu (Booking fee)',
    totalLabel: 'Samtals',
    conciergeBadge: 'Nightlife Milan · Concierge-þjónusta og Dulkóðuð Greiðsla',
    thankYouMandateSubtitle:
      'Við höfum móttekið umboðið þitt. Þú færð miðann eða staðfestinguna ásamt skjali frá staðnum eða miðasölu þar sem við á og sérstaklega reikning okkar fyrir concierge-þjónustuna.',
  },
  uk: {
    checkboxBeforeLink:
      'Доручаю Nightlife Milan (бренд компанії Magister Mida LLC) придбати квиток або здійснити бронювання від мого імені та за мій рахунок і приймаю ',
    checkboxTermsLink: 'Умови та положення',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Ціна закладу',
    bookingFeeLabel: 'Винагорода за консьєрж-сервіс (Booking fee)',
    totalLabel: 'Разом',
    conciergeBadge: 'Nightlife Milan · Консьєрж-сервіс і Захищена Оплата',
    thankYouMandateSubtitle:
      'Ми отримали ваше доручення. Ви отримаєте квиток або підтвердження разом із документом від закладу чи квиткової каси (якщо передбачено) та окремо наш рахунок за консьєрж-сервіс.',
  },
  sq: {
    checkboxBeforeLink:
      'Ngarkoj Nightlife Milan (markë e Magister Mida LLC) të blejë biletën ose të kryejë rezervimin në emrin tim dhe për llogarinë time dhe pranoj ',
    checkboxTermsLink: 'Kushtet dhe Afatet',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Çmimi i lokalit',
    bookingFeeLabel: 'Shpërblimi i shërbimit concierge (Booking fee)',
    totalLabel: 'Totali',
    conciergeBadge: 'Nightlife Milan · Shërbim Concierge dhe Pagesë e Kriptuar',
    thankYouMandateSubtitle:
      'Morëm porosinë tuaj. Do të merrni biletën ose konfirmimin, me dokumentin e lëshuar nga lokali ose biletaria kur parashikohet dhe, veçmas, faturën tonë për shërbimin concierge.',
  },
  sr: {
    checkboxBeforeLink:
      'Dajem nalog Nightlife Milan (brend kompanije Magister Mida LLC) da u moje ime i za moj račun kupi kartu ili izvrši rezervaciju i prihvatam ',
    checkboxTermsLink: 'Uslove korišćenja',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Cena lokala',
    bookingFeeLabel: 'Naknada za concierge uslugu (Booking fee)',
    totalLabel: 'Ukupno',
    conciergeBadge: 'Nightlife Milan · Concierge Usluga i Šifrovano Plaćanje',
    thankYouMandateSubtitle:
      'Primili smo vaš nalog. Dobićete kartu ili potvrdu sa dokumentom koji izdaje lokal ili blagajna gde je predviđeno i, odvojeno, našu fakturu za concierge uslugu.',
  },
  bs: {
    checkboxBeforeLink:
      'Dajem nalog Nightlife Milan (brend društva Magister Mida LLC) da u moje ime i za moj račun kupi kartu ili izvrši rezervaciju i prihvatam ',
    checkboxTermsLink: 'Uslove poslovanja',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Cijena objekta',
    bookingFeeLabel: 'Naknada za concierge uslugu (Booking fee)',
    totalLabel: 'Ukupno',
    conciergeBadge: 'Nightlife Milan · Concierge Usluga i Šifrovano Plaćanje',
    thankYouMandateSubtitle:
      'Primili smo vaš nalog. Dobit ćete kartu ili potvrdu sa dokumentom koji izdaje objekat ili blagajna gdje je predviđeno i, odvojeno, našu fakturu za concierge uslugu.',
  },
  mk: {
    checkboxBeforeLink:
      'Му давам налог на Nightlife Milan (бренд на Magister Mida LLC) да го купи билетот или да изврши резервација во мое име и за моја сметка и ги прифаќам ',
    checkboxTermsLink: 'Условите за користење',
    checkboxAfterLink: '.',
    venuePriceLabel: 'Цена на локалот',
    bookingFeeLabel: 'Надоместок за консиерж услугата (Booking fee)',
    totalLabel: 'Вкупно',
    conciergeBadge: 'Nightlife Milan · Консиерж Услуга и Криптирано Плаќање',
    thankYouMandateSubtitle:
      'Го примивме вашиот налог. Ќе го добиете билетот или потврдата со документот издаден од локалот или билетарницата каде што е предвидено и, одделно, нашата фактура за консиерж услугата.',
  },
};

export function getMandateCopy35(locale: string): MandateLocaleCopy {
  return (
    (MANDATE_COPY_35 as Record<string, MandateLocaleCopy | undefined>)[locale] ||
    MANDATE_COPY_35[DEFAULT_LOCALE]
  );
}

export function formatFullMandateCheckboxText35(locale: string): string {
  const m = getMandateCopy35(locale);
  return `${m.checkboxBeforeLink}${m.checkboxTermsLink}${m.checkboxAfterLink}`;
}
