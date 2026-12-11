// Modelli di messaggio al cliente (email e WhatsApp) in IT/EN/FR/DE/ES, modificabili prima dell'invio.
// Segnaposto: {nome} {evento} {locale} {data} {orario} {persone} {lista} {ordine} {importo} {documenti}.

export type CrmTemplateKind = 'biglietti' | 'tavolo' | 'rifiuto_location' | 'segnalazione' | 'libero';
export type CrmTemplateLang = 'it' | 'en' | 'fr' | 'de' | 'es' | 'pt' | 'ru' | 'ar' | 'ro';

export const TEMPLATE_KINDS: Array<{ id: CrmTemplateKind; label: string }> = [
  { id: 'biglietti', label: 'Invio biglietti e dettagli ingresso' },
  { id: 'tavolo', label: 'Conferma tavolo VIP' },
  { id: 'rifiuto_location', label: 'Rifiuto prenotazione dalla location e rimborso' },
  { id: 'segnalazione', label: 'Segnalazione importante' },
  { id: 'libero', label: 'Messaggio libero' },
];

export const TEMPLATE_LANGS: Array<{ id: CrmTemplateLang; label: string }> = [
  { id: 'it', label: 'Italiano' },
  { id: 'en', label: 'English' },
  { id: 'fr', label: 'Français' },
  { id: 'de', label: 'Deutsch' },
  { id: 'es', label: 'Español' },
  { id: 'pt', label: 'Português' },
  { id: 'ru', label: 'Русский' },
  { id: 'ar', label: 'العربية' },
  { id: 'ro', label: 'Română' },
];

/** Lingue scritte da destra a sinistra: l'email va impaginata con dir="rtl". */
export const RTL_TEMPLATE_LANGS: ReadonlySet<CrmTemplateLang> = new Set<CrmTemplateLang>(['ar']);

export function isRtlTemplateLang(lang: CrmTemplateLang): boolean {
  return RTL_TEMPLATE_LANGS.has(lang);
}

const WA = '+39 351 912 7047';

type Template = { subject: string; body: string };

const TEMPLATES: Record<CrmTemplateLang, Record<CrmTemplateKind, Template>> = {
  it: {
    biglietti: {
      subject: 'I tuoi biglietti per {evento} · {data}',
      body: `Ciao {nome},\necco i documenti della tua prenotazione per {evento} da {locale}, {data}.\n\nIngresso: {orario}\nPersone: {persone}\nNome in lista o tavolo: {lista}\n\nTrovi i biglietti in allegato e a questo link: {documenti}\n\nMostrali all'ingresso dal telefono, non serve stamparli. Per qualsiasi cosa scrivici su WhatsApp al ${WA}.\n\nA presto,\nNightlife Milan Concierge`,
    },
    tavolo: {
      subject: 'Tavolo confermato: {locale}, {data}',
      body: `Ciao {nome},\nil tuo tavolo da {locale} per {evento} è confermato.\n\nData: {data}\nArrivo: {orario}\nPersone: {persone}\nNome al tavolo: {lista}\n\nAll'ingresso dai il nome indicato sopra e lo staff ti accompagna al tavolo. Se cambiano l'orario di arrivo o il numero di persone, scrivici su WhatsApp al ${WA}.\n\nA presto,\nNightlife Milan Concierge`,
    },
    rifiuto_location: {
      subject: 'Aggiornamento sulla tua prenotazione da {locale} ({data})',
      body: `Ciao {nome},\npurtroppo la location ({locale}) ha rifiutato la richiesta di prenotazione per {evento} ({data}), quindi non ci è possibile confermare i posti richiesti.\n\nAbbiamo già disposto il rimborso integrale dell'importo incassato ({importo}) sullo stesso metodo di pagamento che hai utilizzato. L'accredito sarà visibile tra i movimenti secondo i normali tempi bancari del circuito, di solito entro pochi giorni lavorativi.\n\nCi dispiace per l'inconveniente. Se vuoi valutare un altro locale per la stessa serata, rispondi pure a questa email o scrivici su WhatsApp al ${WA}.\n\nUn saluto,\nNightlife Milan Concierge`,
    },
    segnalazione: {
      subject: 'Aggiornamento importante sulla tua prenotazione {ordine}',
      body: `Ciao {nome},\nti scriviamo per un aggiornamento importante sulla tua prenotazione per {evento} ({data}):\n\n[scrivi qui l'aggiornamento]\n\nSe hai domande rispondi a questo messaggio o scrivici su WhatsApp al ${WA}.\n\nNightlife Milan Concierge`,
    },
    libero: {
      subject: 'Nightlife Milan · {evento}',
      body: `Ciao {nome},\n\n[scrivi qui il messaggio]\n\nNightlife Milan Concierge`,
    },
  },
  en: {
    biglietti: {
      subject: 'Your tickets for {evento} · {data}',
      body: `Hi {nome},\nhere are the documents for your booking at {locale} for {evento}, {data}.\n\nEntry: {orario}\nGuests: {persone}\nName on the list or table: {lista}\n\nYour tickets are attached and also available here: {documenti}\n\nJust show them on your phone at the door, no need to print. If you need anything, message us on WhatsApp at ${WA}.\n\nSee you soon,\nNightlife Milan Concierge`,
    },
    tavolo: {
      subject: 'Table confirmed: {locale}, {data}',
      body: `Hi {nome},\nyour table at {locale} for {evento} is confirmed.\n\nDate: {data}\nArrival: {orario}\nGuests: {persone}\nTable name: {lista}\n\nGive the name above at the door and the staff will take you to your table. If your arrival time or group size changes, message us on WhatsApp at ${WA}.\n\nSee you soon,\nNightlife Milan Concierge`,
    },
    rifiuto_location: {
      subject: 'Update on your booking at {locale} ({data})',
      body: `Hi {nome},\nunfortunately the venue ({locale}) has declined the booking request for {evento} ({data}), so we are unable to confirm the places you requested.\n\nWe have already issued a full refund of the amount collected ({importo}) back to your original payment method. Depending on your bank or card issuer, it usually appears on your statement within a few business days.\n\nWe are sorry for the inconvenience. If you would like to look at another venue for the same night, reply to this email or message us on WhatsApp at ${WA}.\n\nBest regards,\nNightlife Milan Concierge`,
    },
    segnalazione: {
      subject: 'Important update on your booking {ordine}',
      body: `Hi {nome},\nwe have an important update on your booking for {evento} ({data}):\n\n[write the update here]\n\nIf you have any questions, reply to this message or contact us on WhatsApp at ${WA}.\n\nNightlife Milan Concierge`,
    },
    libero: {
      subject: 'Nightlife Milan · {evento}',
      body: `Hi {nome},\n\n[write your message here]\n\nNightlife Milan Concierge`,
    },
  },
  fr: {
    biglietti: {
      subject: 'Vos billets pour {evento} · {data}',
      body: `Bonjour {nome},\nvoici les documents de votre réservation chez {locale} pour {evento}, le {data}.\n\nEntrée : {orario}\nPersonnes : {persone}\nNom sur la liste ou la table : {lista}\n\nVos billets sont en pièce jointe et disponibles ici : {documenti}\n\nPrésentez-les à l'entrée sur votre téléphone, inutile de les imprimer. Pour toute question, écrivez-nous sur WhatsApp au ${WA}.\n\nÀ très vite,\nNightlife Milan Concierge`,
    },
    tavolo: {
      subject: 'Table confirmée : {locale}, {data}',
      body: `Bonjour {nome},\nvotre table chez {locale} pour {evento} est confirmée.\n\nDate : {data}\nArrivée : {orario}\nPersonnes : {persone}\nNom de la table : {lista}\n\nDonnez ce nom à l'entrée et l'équipe vous accompagnera à votre table. Si l'heure d'arrivée ou le nombre de personnes change, écrivez-nous sur WhatsApp au ${WA}.\n\nÀ très vite,\nNightlife Milan Concierge`,
    },
    rifiuto_location: {
      subject: 'Information sur votre réservation chez {locale} ({data})',
      body: `Bonjour {nome},\nmalheureusement l'établissement ({locale}) a refusé la demande de réservation pour {evento} ({data}), nous ne sommes donc pas en mesure de confirmer les places demandées.\n\nNous avons déjà lancé le remboursement intégral du montant encaissé ({importo}) sur le moyen de paiement que vous avez utilisé. Selon votre banque, la somme apparaît généralement sur votre relevé sous quelques jours ouvrés.\n\nNous sommes désolés pour ce contretemps. Si vous souhaitez envisager un autre établissement pour la même soirée, répondez simplement à cet e-mail ou écrivez-nous sur WhatsApp au ${WA}.\n\nBien cordialement,\nNightlife Milan Concierge`,
    },
    segnalazione: {
      subject: 'Information importante sur votre réservation {ordine}',
      body: `Bonjour {nome},\nnous avons une information importante concernant votre réservation pour {evento} ({data}) :\n\n[écrivez ici l'information]\n\nPour toute question, répondez à ce message ou écrivez-nous sur WhatsApp au ${WA}.\n\nNightlife Milan Concierge`,
    },
    libero: {
      subject: 'Nightlife Milan · {evento}',
      body: `Bonjour {nome},\n\n[écrivez ici votre message]\n\nNightlife Milan Concierge`,
    },
  },
  de: {
    biglietti: {
      subject: 'Deine Tickets für {evento} · {data}',
      body: `Hallo {nome},\nhier sind die Unterlagen zu deiner Reservierung im {locale} für {evento} am {data}.\n\nEinlass: {orario}\nPersonen: {persone}\nName auf der Liste oder am Tisch: {lista}\n\nDie Tickets findest du im Anhang und unter diesem Link: {documenti}\n\nZeig sie einfach am Eingang auf dem Handy vor, ausdrucken ist nicht nötig. Bei Fragen schreib uns auf WhatsApp unter ${WA}.\n\nBis bald,\nNightlife Milan Concierge`,
    },
    tavolo: {
      subject: 'Tisch bestätigt: {locale}, {data}',
      body: `Hallo {nome},\ndein Tisch im {locale} für {evento} ist bestätigt.\n\nDatum: {data}\nAnkunft: {orario}\nPersonen: {persone}\nName am Tisch: {lista}\n\nNenn am Eingang den Namen oben, das Team bringt dich zu deinem Tisch. Wenn sich Ankunftszeit oder Personenzahl ändern, schreib uns auf WhatsApp unter ${WA}.\n\nBis bald,\nNightlife Milan Concierge`,
    },
    rifiuto_location: {
      subject: 'Update zu deiner Reservierung im {locale} ({data})',
      body: `Hallo {nome},\nleider hat die Location ({locale}) die Reservierungsanfrage für {evento} ({data}) abgelehnt, sodass wir die gewünschten Plätze nicht bestätigen können.\n\nWir haben die vollständige Rückerstattung des eingezogenen Betrags ({importo}) auf dein ursprünglich genutztes Zahlungsmittel bereits veranlasst. Je nach Bank oder Kartenanbieter ist die Gutschrift in der Regel innerhalb weniger Werktage sichtbar.\n\nEs tut uns leid für die Unannehmlichkeiten. Wenn du für denselben Abend eine andere Location in Betracht ziehen möchtest, antworte einfach auf diese E-Mail oder schreib uns auf WhatsApp unter ${WA}.\n\nViele Grüße,\nNightlife Milan Concierge`,
    },
    segnalazione: {
      subject: 'Wichtige Info zu deiner Reservierung {ordine}',
      body: `Hallo {nome},\nwir haben eine wichtige Information zu deiner Reservierung für {evento} ({data}):\n\n[hier die Information eintragen]\n\nBei Fragen antworte einfach auf diese Nachricht oder schreib uns auf WhatsApp unter ${WA}.\n\nNightlife Milan Concierge`,
    },
    libero: {
      subject: 'Nightlife Milan · {evento}',
      body: `Hallo {nome},\n\n[hier die Nachricht eintragen]\n\nNightlife Milan Concierge`,
    },
  },
  es: {
    biglietti: {
      subject: 'Tus entradas para {evento} · {data}',
      body: `Hola {nome}:\naquí tienes los documentos de tu reserva en {locale} para {evento}, el {data}.\n\nEntrada: {orario}\nPersonas: {persone}\nNombre en la lista o la mesa: {lista}\n\nTienes las entradas adjuntas y también en este enlace: {documenti}\n\nEnséñalas en la puerta desde el móvil, no hace falta imprimirlas. Si necesitas algo, escríbenos por WhatsApp al ${WA}.\n\nHasta pronto,\nNightlife Milan Concierge`,
    },
    tavolo: {
      subject: 'Mesa confirmada: {locale}, {data}',
      body: `Hola {nome}:\ntu mesa en {locale} para {evento} está confirmada.\n\nFecha: {data}\nLlegada: {orario}\nPersonas: {persone}\nNombre de la mesa: {lista}\n\nDa este nombre en la puerta y el equipo te acompañará a tu mesa. Si cambia la hora de llegada o el número de personas, escríbenos por WhatsApp al ${WA}.\n\nHasta pronto,\nNightlife Milan Concierge`,
    },
    rifiuto_location: {
      subject: 'Actualización sobre tu reserva en {locale} ({data})',
      body: `Hola {nome}:\nlamentablemente el local ({locale}) ha rechazado la solicitud de reserva para {evento} ({data}), por lo que no podemos confirmar las plazas solicitadas.\n\nYa hemos tramitado el reembolso íntegro del importe cobrado ({importo}) en el mismo método de pago que utilizaste. Según tu entidad bancaria, el abono suele reflejarse en unos pocos días laborables.\n\nSentimos las molestias. Si quieres valorar otro local para la misma noche, responde a este correo o escríbenos por WhatsApp al ${WA}.\n\nUn saludo,\nNightlife Milan Concierge`,
    },
    segnalazione: {
      subject: 'Aviso importante sobre tu reserva {ordine}',
      body: `Hola {nome}:\nte escribimos con un aviso importante sobre tu reserva para {evento} ({data}):\n\n[escribe aquí el aviso]\n\nSi tienes alguna pregunta, responde a este mensaje o escríbenos por WhatsApp al ${WA}.\n\nNightlife Milan Concierge`,
    },
    libero: {
      subject: 'Nightlife Milan · {evento}',
      body: `Hola {nome}:\n\n[escribe aquí tu mensaje]\n\nNightlife Milan Concierge`,
    },
  },
  pt: {
    biglietti: {
      subject: 'Os seus bilhetes para {evento} · {data}',
      body: `Olá {nome},\naqui estão os documentos da sua reserva no {locale} para {evento}, {data}.\n\nEntrada: {orario}\nPessoas: {persone}\nNome na lista ou na mesa: {lista}\n\nOs bilhetes seguem em anexo e também neste link: {documenti}\n\nBasta mostrá-los à entrada no telemóvel, não precisa de os imprimir. Para qualquer coisa, escreva-nos no WhatsApp ${WA}.\n\nAté breve,\nNightlife Milan Concierge`,
    },
    tavolo: {
      subject: 'Mesa confirmada: {locale}, {data}',
      body: `Olá {nome},\na sua mesa no {locale} para {evento} está confirmada.\n\nData: {data}\nChegada: {orario}\nPessoas: {persone}\nNome da mesa: {lista}\n\nIndique este nome à entrada e a equipa acompanha-o até à mesa. Se a hora de chegada ou o número de pessoas mudar, escreva-nos no WhatsApp ${WA}.\n\nAté breve,\nNightlife Milan Concierge`,
    },
    rifiuto_location: {
      subject: 'Atualização sobre a sua reserva no {locale} ({data})',
      body: `Olá {nome},\ninfelizmente o espaço ({locale}) recusou o pedido de reserva para {evento} ({data}), pelo que não nos é possível confirmar os lugares pedidos.\n\nJá tratámos do reembolso integral do valor cobrado ({importo}) no mesmo método de pagamento que utilizou. Consoante o banco, o crédito costuma aparecer no extrato em poucos dias úteis.\n\nLamentamos o incómodo. Se quiser considerar outro espaço para a mesma noite, responda a este e-mail ou escreva-nos no WhatsApp ${WA}.\n\nCom os melhores cumprimentos,\nNightlife Milan Concierge`,
    },
    segnalazione: {
      subject: 'Informação importante sobre a sua reserva {ordine}',
      body: `Olá {nome},\nescrevemos com uma informação importante sobre a sua reserva para {evento} ({data}):\n\n[escreva aqui a informação]\n\nSe tiver dúvidas, responda a esta mensagem ou escreva-nos no WhatsApp ${WA}.\n\nNightlife Milan Concierge`,
    },
    libero: {
      subject: 'Nightlife Milan · {evento}',
      body: `Olá {nome},\n\n[escreva aqui a mensagem]\n\nNightlife Milan Concierge`,
    },
  },
  ru: {
    biglietti: {
      subject: 'Ваши билеты на {evento} · {data}',
      body: `Здравствуйте, {nome},\nприсылаем документы по вашему бронированию в {locale} на {evento}, {data}.\n\nВход: {orario}\nГостей: {persone}\nИмя в списке или за столом: {lista}\n\nБилеты во вложении и по ссылке: {documenti}\n\nПокажите их на входе с телефона, распечатывать не нужно. По любым вопросам пишите нам в WhatsApp: ${WA}.\n\nДо встречи,\nNightlife Milan Concierge`,
    },
    tavolo: {
      subject: 'Стол подтверждён: {locale}, {data}',
      body: `Здравствуйте, {nome},\nваш стол в {locale} на {evento} подтверждён.\n\nДата: {data}\nПриезд: {orario}\nГостей: {persone}\nИмя за столом: {lista}\n\nНазовите это имя на входе, и персонал проводит вас к столу. Если изменится время приезда или число гостей, напишите нам в WhatsApp: ${WA}.\n\nДо встречи,\nNightlife Milan Concierge`,
    },
    rifiuto_location: {
      subject: 'Новости по вашему бронированию в {locale} ({data})',
      body: `Здравствуйте, {nome},\nк сожалению, заведение ({locale}) отклонило запрос на бронирование для {evento} ({data}), поэтому подтвердить запрошенные места мы не можем.\n\nМы уже оформили полный возврат полученной суммы ({importo}) на тот же способ оплаты. В зависимости от банка деньги обычно поступают в течение нескольких рабочих дней.\n\nПриносим извинения за неудобство. Если хотите рассмотреть другое заведение на тот же вечер, ответьте на это письмо или напишите нам в WhatsApp: ${WA}.\n\nС уважением,\nNightlife Milan Concierge`,
    },
    segnalazione: {
      subject: 'Важное сообщение по вашему бронированию {ordine}',
      body: `Здравствуйте, {nome},\nпишем с важной информацией по вашему бронированию на {evento} ({data}):\n\n[напишите здесь сообщение]\n\nЕсли есть вопросы, ответьте на это сообщение или напишите нам в WhatsApp: ${WA}.\n\nNightlife Milan Concierge`,
    },
    libero: {
      subject: 'Nightlife Milan · {evento}',
      body: `Здравствуйте, {nome},\n\n[напишите здесь сообщение]\n\nNightlife Milan Concierge`,
    },
  },
  ar: {
    biglietti: {
      subject: 'تذاكرك لـ {evento} · {data}',
      body: `مرحبًا {nome},\nنرسل لك مستندات حجزك في {locale} لـ {evento} بتاريخ {data}.\n\nالدخول: {orario}\nعدد الأشخاص: {persone}\nالاسم في القائمة أو على الطاولة: {lista}\n\nالتذاكر مرفقة وكذلك على هذا الرابط: {documenti}\n\nاعرضها عند المدخل من هاتفك، لا حاجة إلى طباعتها. لأي استفسار اكتب لنا على واتساب ${WA}.\n\nإلى اللقاء،\nNightlife Milan Concierge`,
    },
    tavolo: {
      subject: 'تم تأكيد الطاولة: {locale}، {data}',
      body: `مرحبًا {nome},\nتم تأكيد طاولتك في {locale} لـ {evento}.\n\nالتاريخ: {data}\nالوصول: {orario}\nعدد الأشخاص: {persone}\nالاسم على الطاولة: {lista}\n\nاذكر هذا الاسم عند المدخل وسيرافقك الفريق إلى طاولتك. إذا تغيّر وقت الوصول أو عدد الأشخاص اكتب لنا على واتساب ${WA}.\n\nإلى اللقاء،\nNightlife Milan Concierge`,
    },
    rifiuto_location: {
      subject: 'تحديث بخصوص حجزك في {locale} ({data})',
      body: `مرحبًا {nome},\nللأسف رفض المكان ({locale}) طلب الحجز لـ {evento} ({data})، لذلك لا يمكننا تأكيد الأماكن المطلوبة.\n\nلقد أصدرنا بالفعل استردادًا كاملًا للمبلغ المدفوع ({importo}) إلى نفس وسيلة الدفع التي استخدمتها. وحسب البنك، يظهر المبلغ عادةً في الحساب خلال أيام عمل قليلة.\n\nنأسف للإزعاج. إذا رغبت في مكان آخر للسهرة نفسها، فاكتب ردًا على هذه الرسالة أو راسلنا على واتساب ${WA}.\n\nمع التحيات،\nNightlife Milan Concierge`,
    },
    segnalazione: {
      subject: 'تحديث مهم بخصوص حجزك {ordine}',
      body: `مرحبًا {nome},\nنكتب إليك بتحديث مهم بخصوص حجزك لـ {evento} ({data}):\n\n[اكتب التحديث هنا]\n\nإذا كان لديك أي سؤال فاكتب ردًا على هذه الرسالة أو راسلنا على واتساب ${WA}.\n\nNightlife Milan Concierge`,
    },
    libero: {
      subject: 'Nightlife Milan · {evento}',
      body: `مرحبًا {nome},\n\n[اكتب الرسالة هنا]\n\nNightlife Milan Concierge`,
    },
  },
  ro: {
    biglietti: {
      subject: 'Biletele tale pentru {evento} · {data}',
      body: `Bună {nome},\nîți trimitem documentele rezervării tale la {locale} pentru {evento}, {data}.\n\nIntrare: {orario}\nPersoane: {persone}\nNumele pe listă sau la masă: {lista}\n\nBiletele sunt atașate și disponibile și la acest link: {documenti}\n\nArată-le la intrare de pe telefon, nu trebuie printate. Pentru orice întrebare scrie-ne pe WhatsApp la ${WA}.\n\nPe curând,\nNightlife Milan Concierge`,
    },
    tavolo: {
      subject: 'Masă confirmată: {locale}, {data}',
      body: `Bună {nome},\nmasa ta la {locale} pentru {evento} este confirmată.\n\nData: {data}\nSosire: {orario}\nPersoane: {persone}\nNumele la masă: {lista}\n\nSpune numele de mai sus la intrare și echipa te conduce la masă. Dacă se schimbă ora sosirii sau numărul de persoane, scrie-ne pe WhatsApp la ${WA}.\n\nPe curând,\nNightlife Milan Concierge`,
    },
    rifiuto_location: {
      subject: 'Veste despre rezervarea ta la {locale} ({data})',
      body: `Bună {nome},\ndin păcate locația ({locale}) a refuzat cererea de rezervare pentru {evento} ({data}), așa că nu putem confirma locurile cerute.\n\nAm dispus deja rambursarea integrală a sumei încasate ({importo}) pe aceeași metodă de plată folosită. În funcție de bancă, suma apare de obicei în cont în câteva zile lucrătoare.\n\nNe pare rău pentru neplăcere. Dacă vrei să vedem altă locație pentru aceeași seară, răspunde la acest e-mail sau scrie-ne pe WhatsApp la ${WA}.\n\nCu stimă,\nNightlife Milan Concierge`,
    },
    segnalazione: {
      subject: 'Informație importantă despre rezervarea {ordine}',
      body: `Bună {nome},\nîți scriem cu o informație importantă despre rezervarea ta pentru {evento} ({data}):\n\n[scrie aici informația]\n\nDacă ai întrebări, răspunde la acest mesaj sau scrie-ne pe WhatsApp la ${WA}.\n\nNightlife Milan Concierge`,
    },
    libero: {
      subject: 'Nightlife Milan · {evento}',
      body: `Bună {nome},\n\n[scrie aici mesajul]\n\nNightlife Milan Concierge`,
    },
  },
};

export function isTemplateKind(v: string): v is CrmTemplateKind {
  return TEMPLATE_KINDS.some((t) => t.id === v);
}

export function isTemplateLang(v: string): v is CrmTemplateLang {
  return TEMPLATE_LANGS.some((l) => l.id === v);
}

const SPOKEN_LANG_TO_ISO: Record<string, string> = {
  italiano: 'it', italian: 'it',
  inglese: 'en', english: 'en',
  francese: 'fr', french: 'fr', français: 'fr', francais: 'fr',
  tedesco: 'de', german: 'de', deutsch: 'de',
  spagnolo: 'es', spanish: 'es', español: 'es', espanol: 'es',
  portoghese: 'pt', portuguese: 'pt', português: 'pt',
  olandese: 'nl', dutch: 'nl',
  russo: 'ru', russian: 'ru',
  arabo: 'ar', arabic: 'ar',
  cinese: 'zh', chinese: 'zh',
  polacco: 'pl', polish: 'pl',
  rumeno: 'ro', romanian: 'ro',
};

export function normalizeSpokenLanguageToIso(raw: string | null | undefined): string {
  const clean = (raw || '').trim().toLowerCase();
  if (!clean) return '';
  if (SPOKEN_LANG_TO_ISO[clean]) return SPOKEN_LANG_TO_ISO[clean];
  if (/^[a-z]{2}(?:-[a-z]{2})?$/.test(clean)) return clean.slice(0, 2);
  return '';
}

export function templateLangForLocale(locale: string | null | undefined): CrmTemplateLang {
  const code = normalizeSpokenLanguageToIso(locale) || (locale || '').slice(0, 2).toLowerCase();
  return isTemplateLang(code) ? code : 'en';
}

export function fillTemplate(text: string, values: Record<string, string>): string {
  return text.replace(/\{(nome|evento|locale|data|orario|persone|lista|ordine|importo|documenti)\}/g, (_, key: string) =>
    (values[key] || '').trim() || '-',
  );
}

export function renderTemplate(
  kind: CrmTemplateKind,
  lang: CrmTemplateLang,
  values: Record<string, string>,
): Template {
  const t = TEMPLATES[lang][kind];
  return { subject: fillTemplate(t.subject, values), body: fillTemplate(t.body, values) };
}
