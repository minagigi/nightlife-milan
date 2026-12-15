/**
 * Voce della privacy per la chiamata con il concierge digitale (16 dic), 35 lingue.
 * Senza il nome del fornitore della voce: si parla di «fornitore tecnico» responsabile del trattamento.
 * Conservazione 24 mesi = retention_days 730 dell'agente.
 */
export type VoiceCallPrivacyCopy = { t: string; a: string; b: string };

const MAIL = 'concierge@nightlifemilan.com';

const COPY: Record<string, VoiceCallPrivacyCopy> = {
  it: {
    t: 'Chiamata con il concierge digitale',
    a: 'Se avvii la chiamata dal sito, ti risponde un assistente vocale basato sull’intelligenza artificiale. Trattiamo l’audio, la trascrizione, il numero di telefono e i dati che ci dai durante la chiamata per risponderti, preparare la prenotazione e prevenire abusi (misure precontrattuali e legittimo interesse). La parte tecnica è affidata a un fornitore che agisce come responsabile del trattamento, anche fuori dall’UE con clausole contrattuali standard.',
    b: `Registrazioni e trascrizioni restano 24 mesi, poi vengono cancellate. Il microfono si attiva solo quando premi il pulsante e puoi chiudere quando vuoi; se preferisci, scrivici su WhatsApp. Per accesso o cancellazione scrivi a ${MAIL}.`,
  },
  en: {
    t: 'Calls with the digital concierge',
    a: 'If you start a call from the website, you talk to an AI voice assistant. We process the audio, the transcript, your phone number and any details you share during the call to answer you, prepare your booking and prevent abuse (pre-contractual steps and legitimate interest). The technical side is handled by a provider acting as our data processor, including outside the EU under standard contractual clauses.',
    b: `Recordings and transcripts are kept for 24 months and then deleted. The microphone only turns on when you press the button and you can hang up at any time; if you prefer, message us on WhatsApp. For access or deletion, write to ${MAIL}.`,
  },
  es: {
    t: 'Llamada con el concierge digital',
    a: 'Si inicias la llamada desde la web, te atiende un asistente de voz basado en inteligencia artificial. Tratamos el audio, la transcripción, tu número de teléfono y los datos que nos das durante la llamada para responderte, preparar la reserva y evitar abusos (medidas precontractuales e interés legítimo). La parte técnica la gestiona un proveedor que actúa como encargado del tratamiento, también fuera de la UE con cláusulas contractuales tipo.',
    b: `Las grabaciones y transcripciones se guardan 24 meses y después se borran. El micrófono solo se activa cuando pulsas el botón y puedes colgar cuando quieras; si lo prefieres, escríbenos por WhatsApp. Para acceder a tus datos o borrarlos, escribe a ${MAIL}.`,
  },
  fr: {
    t: 'Appel avec le concierge numérique',
    a: 'Si vous lancez l’appel depuis le site, c’est un assistant vocal fondé sur l’intelligence artificielle qui vous répond. Nous traitons l’audio, la transcription, votre numéro de téléphone et les informations que vous donnez pendant l’appel pour vous répondre, préparer la réservation et prévenir les abus (mesures précontractuelles et intérêt légitime). La partie technique est confiée à un prestataire agissant comme sous-traitant, y compris hors de l’UE avec des clauses contractuelles types.',
    b: `Les enregistrements et transcriptions sont conservés 24 mois, puis supprimés. Le micro ne s’active que lorsque vous appuyez sur le bouton et vous pouvez raccrocher à tout moment ; si vous préférez, écrivez-nous sur WhatsApp. Pour l’accès ou la suppression, écrivez à ${MAIL}.`,
  },
  de: {
    t: 'Anruf beim digitalen Concierge',
    a: 'Wenn Sie den Anruf auf der Website starten, antwortet Ihnen ein KI-gestützter Sprachassistent. Wir verarbeiten Audio, Transkript, Ihre Telefonnummer und die Angaben aus dem Gespräch, um Ihnen zu antworten, die Buchung vorzubereiten und Missbrauch zu verhindern (vorvertragliche Maßnahmen und berechtigtes Interesse). Die Technik stellt ein Dienstleister als Auftragsverarbeiter bereit, auch außerhalb der EU auf Grundlage von Standardvertragsklauseln.',
    b: `Aufnahmen und Transkripte werden 24 Monate gespeichert und danach gelöscht. Das Mikrofon schaltet sich nur ein, wenn Sie den Button drücken, und Sie können jederzeit auflegen; alternativ schreiben Sie uns auf WhatsApp. Für Auskunft oder Löschung schreiben Sie an ${MAIL}.`,
  },
  pt: {
    t: 'Chamada com o concierge digital',
    a: 'Se iniciar a chamada no site, é atendido por um assistente de voz baseado em inteligência artificial. Tratamos o áudio, a transcrição, o número de telefone e os dados que nos dá durante a chamada para lhe responder, preparar a reserva e evitar abusos (diligências pré-contratuais e interesse legítimo). A parte técnica fica a cargo de um fornecedor que atua como subcontratante, também fora da UE com cláusulas contratuais-tipo.',
    b: `As gravações e transcrições são guardadas durante 24 meses e depois apagadas. O microfone só liga quando carrega no botão e pode desligar quando quiser; se preferir, escreva-nos no WhatsApp. Para acesso ou eliminação, escreva para ${MAIL}.`,
  },
  nl: {
    t: 'Gesprek met de digitale concierge',
    a: 'Start je het gesprek op de website, dan praat je met een spraakassistent op basis van kunstmatige intelligentie. We verwerken de audio, de transcriptie, je telefoonnummer en wat je tijdens het gesprek vertelt om je te antwoorden, de boeking voor te bereiden en misbruik te voorkomen (precontractuele maatregelen en gerechtvaardigd belang). De techniek komt van een leverancier die optreedt als verwerker, ook buiten de EU met standaardcontractbepalingen.',
    b: `Opnames en transcripties bewaren we 24 maanden; daarna worden ze verwijderd. De microfoon gaat alleen aan als je op de knop drukt en je kunt altijd ophangen; liever schrijven? Stuur ons een WhatsApp. Voor inzage of verwijdering mail je naar ${MAIL}.`,
  },
  ru: {
    t: 'Звонок цифровому консьержу',
    a: 'Если вы начинаете звонок на сайте, вам отвечает голосовой ассистент на основе искусственного интеллекта. Мы обрабатываем аудио, расшифровку, номер телефона и сведения, которые вы сообщаете во время разговора, чтобы ответить вам, подготовить бронирование и предотвратить злоупотребления (преддоговорные меры и законный интерес). Техническую часть обеспечивает подрядчик, действующий как обработчик данных, в том числе за пределами ЕС на основе стандартных договорных положений.',
    b: `Записи и расшифровки хранятся 24 месяца, затем удаляются. Микрофон включается только после нажатия кнопки, и вы можете завершить звонок в любой момент; при желании напишите нам в WhatsApp. Для доступа к данным или их удаления пишите на ${MAIL}.`,
  },
  tr: {
    t: 'Dijital konsiyerjle görüşme',
    a: 'Görüşmeyi siteden başlatırsanız size yapay zekâ tabanlı bir sesli asistan yanıt verir. Size yanıt vermek, rezervasyonu hazırlamak ve kötüye kullanımı önlemek için sesi, dökümü, telefon numaranızı ve görüşmede paylaştığınız bilgileri işleriz (sözleşme öncesi adımlar ve meşru menfaat). Teknik kısım, veri işleyen sıfatıyla çalışan bir sağlayıcıya aittir; AB dışında da standart sözleşme maddeleriyle.',
    b: `Kayıtlar ve dökümler 24 ay saklanır, ardından silinir. Mikrofon yalnızca düğmeye bastığınızda açılır ve istediğiniz an kapatabilirsiniz; dilerseniz bize WhatsApp’tan yazın. Erişim veya silme talepleri için ${MAIL} adresine yazın.`,
  },
  zh: {
    t: '与数字礼宾通话',
    a: '如果您在网站上发起通话，将由基于人工智能的语音助手为您接听。为回答您的问题、准备预订并防止滥用，我们会处理通话音频、文字记录、您的电话号码以及您在通话中提供的信息（法律依据：订立合同前的必要步骤和正当利益）。技术部分由作为数据处理者的服务商提供，可能在欧盟以外处理，并以标准合同条款为保障。',
    b: `录音和文字记录保存24个月，之后删除。只有在您按下按钮时麦克风才会开启，您可以随时挂断；如果您愿意，也可以通过WhatsApp联系我们。如需查阅或删除数据，请发送邮件至 ${MAIL}。`,
  },
  ar: {
    t: 'المكالمة مع الكونسيرج الرقمي',
    a: 'إذا بدأت المكالمة من الموقع، يردّ عليك مساعد صوتي يعمل بالذكاء الاصطناعي. نعالج الصوت والنص المكتوب للمكالمة ورقم هاتفك والمعلومات التي تشاركها خلالها للرد عليك وتجهيز الحجز ومنع إساءة الاستخدام (إجراءات ما قبل التعاقد والمصلحة المشروعة). يتولى الجانب التقني مزوّد خدمة بصفته معالجًا للبيانات، بما في ذلك خارج الاتحاد الأوروبي بموجب البنود التعاقدية القياسية.',
    b: `نحتفظ بالتسجيلات والنصوص لمدة 24 شهرًا ثم نحذفها. لا يعمل الميكروفون إلا عند الضغط على الزر، ويمكنك إنهاء المكالمة متى شئت؛ وإن فضّلت، راسلنا على واتساب. لطلب الاطلاع على بياناتك أو حذفها اكتب إلى ${MAIL}.`,
  },
  bg: {
    t: 'Разговор с дигиталния консиерж',
    a: 'Ако започнете разговора от сайта, отговаря ви гласов асистент, базиран на изкуствен интелект. Обработваме аудиото, преписа, телефонния ви номер и данните, които споделяте по време на разговора, за да ви отговорим, да подготвим резервацията и да предотвратим злоупотреби (преддоговорни мерки и легитимен интерес). Техническата част се осигурява от доставчик в качеството на обработващ лични данни, включително извън ЕС при стандартни договорни клаузи.',
    b: `Записите и преписите се пазят 24 месеца, след което се изтриват. Микрофонът се включва само когато натиснете бутона и можете да затворите по всяко време; ако предпочитате, пишете ни в WhatsApp. За достъп или изтриване пишете на ${MAIL}.`,
  },
  hr: {
    t: 'Poziv s digitalnim conciergeom',
    a: 'Ako poziv pokrenete na web-stranici, javlja vam se glasovni asistent temeljen na umjetnoj inteligenciji. Obrađujemo zvuk, transkript, vaš broj telefona i podatke koje nam date tijekom poziva kako bismo vam odgovorili, pripremili rezervaciju i spriječili zlouporabe (predugovorne radnje i legitimni interes). Tehnički dio pruža dobavljač kao izvršitelj obrade, i izvan EU-a uz standardne ugovorne klauzule.',
    b: `Snimke i transkripti čuvaju se 24 mjeseca, a zatim se brišu. Mikrofon se uključuje tek kad pritisnete gumb i poziv možete prekinuti kad god želite; ako vam je draže, pišite nam na WhatsApp. Za pristup ili brisanje pišite na ${MAIL}.`,
  },
  cs: {
    t: 'Hovor s digitálním concierge',
    a: 'Když hovor zahájíte na webu, odpoví vám hlasový asistent založený na umělé inteligenci. Zpracováváme zvuk, přepis, vaše telefonní číslo a údaje, které během hovoru sdělíte, abychom vám odpověděli, připravili rezervaci a zabránili zneužití (předsmluvní opatření a oprávněný zájem). Technickou část zajišťuje dodavatel jako zpracovatel, i mimo EU na základě standardních smluvních doložek.',
    b: `Nahrávky a přepisy uchováváme 24 měsíců, pak je mažeme. Mikrofon se zapne jen po stisknutí tlačítka a hovor můžete kdykoli ukončit; chcete-li, napište nám na WhatsApp. O přístup nebo výmaz požádejte na ${MAIL}.`,
  },
  da: {
    t: 'Opkald til den digitale concierge',
    a: 'Starter du opkaldet på hjemmesiden, svarer en stemmeassistent baseret på kunstig intelligens. Vi behandler lyd, transskription, dit telefonnummer og de oplysninger, du giver under opkaldet, for at svare dig, forberede bookingen og forhindre misbrug (foranstaltninger forud for en aftale og legitim interesse). Den tekniske del varetages af en leverandør, der er databehandler, også uden for EU med standardkontraktbestemmelser.',
    b: `Optagelser og transskriptioner gemmes i 24 måneder og slettes derefter. Mikrofonen tænder kun, når du trykker på knappen, og du kan lægge på når som helst; skriv hellere til os på WhatsApp, hvis du foretrækker det. Ønsker du indsigt eller sletning, så skriv til ${MAIL}.`,
  },
  fi: {
    t: 'Puhelu digitaaliselle conciergelle',
    a: 'Kun aloitat puhelun verkkosivulla, sinulle vastaa tekoälyyn perustuva ääniavustaja. Käsittelemme puhelun äänen, litteroinnin, puhelinnumerosi ja puhelun aikana antamasi tiedot vastataksemme sinulle, valmistellaksemme varauksen ja estääksemme väärinkäytöksiä (sopimusta edeltävät toimet ja oikeutettu etu). Tekniikasta vastaa palveluntarjoaja henkilötietojen käsittelijänä, myös EU:n ulkopuolella vakiosopimuslausekkeiden perusteella.',
    b: `Tallenteita ja litterointeja säilytetään 24 kuukautta, minkä jälkeen ne poistetaan. Mikrofoni kytkeytyy päälle vain, kun painat painiketta, ja voit lopettaa puhelun milloin tahansa; voit myös kirjoittaa meille WhatsAppissa. Tietojen tarkastus- tai poistopyynnöt osoitteeseen ${MAIL}.`,
  },
  el: {
    t: 'Κλήση με τον ψηφιακό concierge',
    a: 'Αν ξεκινήσετε την κλήση από τον ιστότοπο, σας απαντά φωνητικός βοηθός βασισμένος στην τεχνητή νοημοσύνη. Επεξεργαζόμαστε τον ήχο, την απομαγνητοφώνηση, τον αριθμό τηλεφώνου σας και τα στοιχεία που μας δίνετε κατά την κλήση, για να σας απαντήσουμε, να ετοιμάσουμε την κράτηση και να αποτρέψουμε καταχρήσεις (προσυμβατικά μέτρα και έννομο συμφέρον). Το τεχνικό μέρος το αναλαμβάνει πάροχος ως εκτελών την επεξεργασία, και εκτός ΕΕ με τυποποιημένες συμβατικές ρήτρες.',
    b: `Οι ηχογραφήσεις και οι απομαγνητοφωνήσεις διατηρούνται 24 μήνες και μετά διαγράφονται. Το μικρόφωνο ανοίγει μόνο όταν πατήσετε το κουμπί και μπορείτε να κλείσετε όποτε θέλετε· αν προτιμάτε, γράψτε μας στο WhatsApp. Για πρόσβαση ή διαγραφή γράψτε στο ${MAIL}.`,
  },
  hu: {
    t: 'Hívás a digitális concierge-dzsel',
    a: 'Ha a weboldalon indítja a hívást, mesterséges intelligencián alapuló hangasszisztens válaszol. A hangot, az átiratot, a telefonszámát és a hívás során megadott adatokat azért kezeljük, hogy válaszoljunk, előkészítsük a foglalást és megelőzzük a visszaéléseket (szerződéskötést megelőző lépések és jogos érdek). A technikai hátteret adatfeldolgozóként egy szolgáltató biztosítja, az EU-n kívül is, általános szerződési feltételek alapján.',
    b: `A felvételeket és átiratokat 24 hónapig őrizzük, utána töröljük. A mikrofon csak a gomb megnyomására kapcsol be, és bármikor leteheti; ha inkább írna, keressen minket WhatsAppon. Hozzáférési vagy törlési kérelmét a ${MAIL} címre küldje.`,
  },
  pl: {
    t: 'Rozmowa z cyfrowym konsjerżem',
    a: 'Jeśli rozpoczniesz rozmowę na stronie, odbierze ją asystent głosowy oparty na sztucznej inteligencji. Przetwarzamy dźwięk, transkrypcję, Twój numer telefonu i informacje podane w rozmowie, aby odpowiedzieć, przygotować rezerwację i zapobiegać nadużyciom (działania przed zawarciem umowy i prawnie uzasadniony interes). Część techniczną zapewnia dostawca jako podmiot przetwarzający, także poza UE na podstawie standardowych klauzul umownych.',
    b: `Nagrania i transkrypcje przechowujemy 24 miesiące, potem je usuwamy. Mikrofon włącza się dopiero po naciśnięciu przycisku i możesz rozłączyć się w każdej chwili; jeśli wolisz, napisz do nas na WhatsAppie. W sprawie dostępu lub usunięcia danych napisz na ${MAIL}.`,
  },
  ro: {
    t: 'Apel cu concierge-ul digital',
    a: 'Dacă pornești apelul de pe site, îți răspunde un asistent vocal bazat pe inteligență artificială. Prelucrăm sunetul, transcrierea, numărul de telefon și datele pe care ni le dai în timpul apelului ca să-ți răspundem, să pregătim rezervarea și să prevenim abuzurile (demersuri precontractuale și interes legitim). Partea tehnică este asigurată de un furnizor care acționează ca persoană împuternicită, inclusiv în afara UE, pe baza clauzelor contractuale standard.',
    b: `Înregistrările și transcrierile se păstrează 24 de luni, apoi se șterg. Microfonul pornește doar când apeși butonul și poți închide oricând; dacă preferi, scrie-ne pe WhatsApp. Pentru acces sau ștergere, scrie la ${MAIL}.`,
  },
  sk: {
    t: 'Hovor s digitálnym concierge',
    a: 'Ak hovor začnete na webe, odpovie vám hlasový asistent založený na umelej inteligencii. Spracúvame zvuk, prepis, vaše telefónne číslo a údaje, ktoré počas hovoru poskytnete, aby sme vám odpovedali, pripravili rezerváciu a zabránili zneužitiu (predzmluvné opatrenia a oprávnený záujem). Technickú časť zabezpečuje dodávateľ ako sprostredkovateľ, aj mimo EÚ na základe štandardných zmluvných doložiek.',
    b: `Nahrávky a prepisy uchovávame 24 mesiacov, potom ich vymažeme. Mikrofón sa zapne až po stlačení tlačidla a hovor môžete kedykoľvek ukončiť; ak chcete, napíšte nám na WhatsApp. O prístup alebo vymazanie požiadajte na ${MAIL}.`,
  },
  sv: {
    t: 'Samtal med den digitala conciergen',
    a: 'Startar du samtalet på webbplatsen svarar en röstassistent baserad på artificiell intelligens. Vi behandlar ljud, transkription, ditt telefonnummer och det du berättar under samtalet för att svara dig, förbereda bokningen och förhindra missbruk (åtgärder före avtal och berättigat intresse). Tekniken levereras av en leverantör som är personuppgiftsbiträde, även utanför EU med standardavtalsklausuler.',
    b: `Inspelningar och transkriptioner sparas i 24 månader och raderas sedan. Mikrofonen slås bara på när du trycker på knappen och du kan lägga på när du vill; skriv hellre till oss på WhatsApp om du föredrar det. För registerutdrag eller radering, mejla ${MAIL}.`,
  },
  no: {
    t: 'Samtale med den digitale conciergen',
    a: 'Starter du samtalet på nettstedet, svarer en taleassistent basert på kunstig intelligens. Vi behandler lyd, transkripsjon, telefonnummeret ditt og opplysningene du gir i samtalen for å svare deg, forberede bestillingen og hindre misbruk (tiltak før avtaleinngåelse og berettiget interesse). Den tekniske delen leveres av en leverandør som er databehandler, også utenfor EU med standard personvernbestemmelser.',
    b: `Opptak og transkripsjoner lagres i 24 måneder og slettes deretter. Mikrofonen slås bare på når du trykker på knappen, og du kan legge på når du vil; skriv heller til oss på WhatsApp om du foretrekker det. For innsyn eller sletting, skriv til ${MAIL}.`,
  },
  uk: {
    t: 'Дзвінок цифровому консьєржу',
    a: 'Якщо ви починаєте дзвінок на сайті, вам відповідає голосовий асистент на основі штучного інтелекту. Ми обробляємо аудіо, розшифровку, номер телефону та дані, які ви надаєте під час розмови, щоб відповісти вам, підготувати бронювання й запобігти зловживанням (переддоговірні заходи та законний інтерес). Технічну частину забезпечує постачальник як обробник даних, зокрема за межами ЄС на підставі стандартних договірних положень.',
    b: `Записи й розшифровки зберігаються 24 місяці, потім видаляються. Мікрофон вмикається лише після натискання кнопки, і ви можете завершити дзвінок будь-коли; якщо зручніше, напишіть нам у WhatsApp. Щодо доступу до даних або їх видалення пишіть на ${MAIL}.`,
  },
  et: {
    t: 'Kõne digitaalse concierge’iga',
    a: 'Kui alustad kõnet veebilehel, vastab sulle tehisintellektil põhinev häälassistent. Töötleme heli, transkriptsiooni, sinu telefoninumbrit ja kõne ajal antud andmeid, et sulle vastata, broneering ette valmistada ja kuritarvitusi vältida (lepingueelsed toimingud ja õigustatud huvi). Tehnilise poole tagab teenusepakkuja volitatud töötlejana, ka väljaspool ELi tüüplepingutingimuste alusel.',
    b: `Salvestisi ja transkriptsioone hoitakse 24 kuud, seejärel need kustutatakse. Mikrofon lülitub sisse ainult nupule vajutades ja kõne saad lõpetada igal ajal; soovi korral kirjuta meile WhatsAppis. Andmetega tutvumiseks või kustutamiseks kirjuta ${MAIL}.`,
  },
  ga: {
    t: 'Glao leis an concierge digiteach',
    a: 'Má thosaíonn tú an glao ón suíomh, freagraíonn cúntóir gutha atá bunaithe ar intleacht shaorga thú. Próiseálaimid an fhuaim, an tras-scríbhinn, d’uimhir theileafóin agus na sonraí a thugann tú le linn an ghlao chun freagra a thabhairt ort, an áirithint a ullmhú agus mí-úsáid a chosc (bearta réamhchonarthacha agus leas dlisteanach). Is soláthraí a ghníomhaíonn mar phróiseálaí a chuireann an taobh teicniúil ar fáil, lasmuigh den AE freisin faoi chlásail chaighdeánacha chonarthacha.',
    b: `Coinnítear taifeadtaí agus tras-scríbhinní ar feadh 24 mí agus scriostar ansin iad. Ní chastar an micreafón air ach nuair a bhrúnn tú an cnaipe agus is féidir leat an glao a chríochnú am ar bith; más fearr leat, scríobh chugainn ar WhatsApp. Le haghaidh rochtana nó scriosta, scríobh chuig ${MAIL}.`,
  },
  lv: {
    t: 'Zvans digitālajam konsjeržam',
    a: 'Ja zvanu sāc vietnē, tev atbild uz mākslīgo intelektu balstīts balss asistents. Mēs apstrādājam audio, atšifrējumu, tavu tālruņa numuru un sarunā sniegtos datus, lai tev atbildētu, sagatavotu rezervāciju un novērstu ļaunprātīgu izmantošanu (pirmslīguma pasākumi un leģitīmās intereses). Tehnisko daļu nodrošina pakalpojumu sniedzējs kā apstrādātājs, arī ārpus ES, pamatojoties uz standarta līguma klauzulām.',
    b: `Ierakstus un atšifrējumus glabājam 24 mēnešus, pēc tam tos dzēšam. Mikrofons ieslēdzas tikai tad, kad nospied pogu, un zvanu vari beigt jebkurā brīdī; ja vēlies, raksti mums WhatsApp. Lai piekļūtu datiem vai tos dzēstu, raksti uz ${MAIL}.`,
  },
  lt: {
    t: 'Skambutis skaitmeniniam konsjeržui',
    a: 'Jei skambutį pradedate svetainėje, jums atsako dirbtiniu intelektu paremtas balso asistentas. Tvarkome garso įrašą, nuorašą, jūsų telefono numerį ir pokalbio metu pateiktus duomenis, kad galėtume atsakyti, paruošti rezervaciją ir užkirsti kelią piktnaudžiavimui (ikisutartiniai veiksmai ir teisėtas interesas). Techninę dalį užtikrina paslaugų teikėjas kaip duomenų tvarkytojas, taip pat ir už ES ribų pagal standartines sutarčių sąlygas.',
    b: `Įrašai ir nuorašai saugomi 24 mėnesius, po to ištrinami. Mikrofonas įsijungia tik paspaudus mygtuką, o skambutį galite baigti bet kada; jei patogiau, rašykite mums per WhatsApp. Dėl prieigos ar ištrynimo rašykite ${MAIL}.`,
  },
  mt: {
    t: 'Sejħa mal-concierge diġitali',
    a: 'Jekk tibda s-sejħa mis-sit, iwieġbek assistent tal-vuċi bbażat fuq l-intelliġenza artifiċjali. Nipproċessaw l-awdjo, it-traskrizzjoni, in-numru tat-telefon tiegħek u d-dettalji li tagħtina waqt is-sejħa biex inwieġbuk, inħejju l-prenotazzjoni u nevitaw l-abbuż (miżuri prekuntrattwali u interess leġittimu). Il-parti teknika tingħata minn fornitur li jaġixxi bħala proċessur, anke barra l-UE taħt klawżoli kuntrattwali standard.',
    b: `Ir-reġistrazzjonijiet u t-traskrizzjonijiet jinżammu għal 24 xahar u mbagħad jitħassru. Il-mikrofonu jixgħel biss meta tagħfas il-buttuna u tista’ tagħlaq meta trid; jekk tippreferi, ikteb lilna fuq WhatsApp. Għal aċċess jew tħassir, ikteb lil ${MAIL}.`,
  },
  sl: {
    t: 'Klic z digitalnim concierge',
    a: 'Če klic začnete na spletni strani, vam odgovori glasovni asistent, ki temelji na umetni inteligenci. Obdelujemo zvok, prepis, vašo telefonsko številko in podatke, ki jih poveste med klicem, da vam odgovorimo, pripravimo rezervacijo in preprečimo zlorabe (predpogodbeni ukrepi in zakoniti interes). Tehnični del zagotavlja ponudnik kot obdelovalec, tudi zunaj EU na podlagi standardnih pogodbenih določil.',
    b: `Posnetke in prepise hranimo 24 mesecev, nato jih izbrišemo. Mikrofon se vklopi šele, ko pritisnete gumb, klic pa lahko kadar koli končate; če vam je ljubše, nam pišite na WhatsApp. Za dostop ali izbris pišite na ${MAIL}.`,
  },
  is: {
    t: 'Símtal við stafrænu móttökuþjónustuna',
    a: 'Ef þú hefur símtal á vefnum svarar þér raddaðstoðarmaður sem byggir á gervigreind. Við vinnum með hljóðið, afritið, símanúmerið þitt og upplýsingarnar sem þú gefur í símtalinu til að svara þér, undirbúa bókunina og koma í veg fyrir misnotkun (ráðstafanir fyrir samningsgerð og lögmætir hagsmunir). Tæknihlutann annast þjónustuveitandi sem vinnsluaðili, einnig utan EES á grundvelli staðlaðra samningsákvæða.',
    b: `Upptökur og afrit eru geymd í 24 mánuði og síðan eytt. Hljóðneminn kviknar aðeins þegar þú ýtir á hnappinn og þú getur lagt á hvenær sem er; ef þú vilt frekar, sendu okkur skilaboð á WhatsApp. Vegna aðgangs eða eyðingar skaltu skrifa á ${MAIL}.`,
  },
  sq: {
    t: 'Telefonata me concierge-in dixhital',
    a: 'Nëse e nis telefonatën nga faqja, të përgjigjet një asistent zanor i bazuar në inteligjencën artificiale. Përpunojmë audion, transkriptin, numrin e telefonit dhe të dhënat që na jep gjatë telefonatës për t’u përgjigjur, për të përgatitur rezervimin dhe për të parandaluar abuzimet (masa parakontraktuale dhe interes i ligjshëm). Pjesën teknike e siguron një ofrues që vepron si përpunues, edhe jashtë BE-së me klauzola standarde kontraktuale.',
    b: `Regjistrimet dhe transkriptet ruhen 24 muaj, pastaj fshihen. Mikrofoni ndizet vetëm kur shtyp butonin dhe mund ta mbyllësh kur të duash; nëse preferon, na shkruaj në WhatsApp. Për qasje ose fshirje, shkruaj te ${MAIL}.`,
  },
  sr: {
    t: 'Poziv sa digitalnim konsijeržom',
    a: 'Ako poziv započnete na sajtu, javlja vam se glasovni asistent zasnovan na veštačkoj inteligenciji. Obrađujemo zvuk, transkript, vaš broj telefona i podatke koje nam date tokom poziva da bismo vam odgovorili, pripremili rezervaciju i sprečili zloupotrebe (predugovorne radnje i legitimni interes). Tehnički deo obezbeđuje dobavljač kao obrađivač, i van EU uz standardne ugovorne klauzule.',
    b: `Snimci i transkripti čuvaju se 24 meseca, a zatim se brišu. Mikrofon se uključuje tek kada pritisnete dugme i poziv možete prekinuti kad god želite; ako vam je draže, pišite nam na WhatsApp. Za pristup ili brisanje pišite na ${MAIL}.`,
  },
  bs: {
    t: 'Poziv s digitalnim conciergeom',
    a: 'Ako poziv započnete na web-stranici, javlja vam se glasovni asistent zasnovan na umjetnoj inteligenciji. Obrađujemo zvuk, transkript, vaš broj telefona i podatke koje nam date tokom poziva kako bismo vam odgovorili, pripremili rezervaciju i spriječili zloupotrebe (predugovorne radnje i legitimni interes). Tehnički dio obezbjeđuje dobavljač kao obrađivač, i izvan EU uz standardne ugovorne klauzule.',
    b: `Snimci i transkripti čuvaju se 24 mjeseca, a zatim se brišu. Mikrofon se uključuje tek kad pritisnete dugme i poziv možete prekinuti kad god želite; ako vam je draže, pišite nam na WhatsApp. Za pristup ili brisanje pišite na ${MAIL}.`,
  },
  mk: {
    t: 'Повик со дигиталниот консиерж',
    a: 'Ако повикот го започнете на веб-страницата, ви одговара гласовен асистент базиран на вештачка интелигенција. Ги обработуваме звукот, транскриптот, вашиот телефонски број и податоците што ги давате за време на повикот за да ви одговориме, да ја подготвиме резервацијата и да спречиме злоупотреби (преддоговорни мерки и легитимен интерес). Техничкиот дел го обезбедува давател како обработувач, и надвор од ЕУ со стандардни договорни клаузули.',
    b: `Снимките и транскриптите се чуваат 24 месеци, потоа се бришат. Микрофонот се вклучува само кога ќе го притиснете копчето и можете да го прекинете повикот кога сакате; ако повеќе ви одговара, пишете ни на WhatsApp. За пристап или бришење пишете на ${MAIL}.`,
  },
};

export const VOICE_CALL_PRIVACY_LOCALES = Object.keys(COPY);

export function getVoiceCallPrivacyCopy(locale: string): VoiceCallPrivacyCopy {
  return COPY[locale] || COPY.en;
}
