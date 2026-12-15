/**
 * Lingua in cui parte la chiamata: quella della pagina. Luis poi ascolta il cliente e passa alla sua.
 * Tutte le 35 lingue del sito; un codice sconosciuto parte in inglese.
 */
const GREETING: Record<string, string> = {
  it: 'Ciao, sono Luis di Nightlife Milan, il servizio di conciergerie privato più esclusivo di Milano. Come posso aiutarti?',
  en: 'Hi, I’m Luis from Nightlife Milan, the most exclusive private concierge service in Milan. How can I help you?',
  es: 'Hola, soy Luis de Nightlife Milan, el servicio de conserjería privada más exclusivo de Milán. ¿En qué puedo ayudarte?',
  fr: 'Bonjour, je suis Luis de Nightlife Milan, le service de conciergerie privée le plus exclusif de Milan. Comment puis-je vous aider ?',
  de: 'Hallo, ich bin Luis von Nightlife Milan, dem exklusivsten privaten Concierge-Service Mailands. Wie kann ich Ihnen helfen?',
  pt: 'Olá, sou o Luis da Nightlife Milan, o serviço de concierge privado mais exclusivo de Milão. Como posso ajudar?',
  nl: 'Hallo, ik ben Luis van Nightlife Milan, de meest exclusieve privéconciërgeservice van Milaan. Waarmee kan ik je helpen?',
  ru: 'Здравствуйте, я Луис из Nightlife Milan, самого эксклюзивного частного консьерж-сервиса Милана. Чем могу помочь?',
  tr: 'Merhaba, ben Nightlife Milan’dan Luis, Milano’nun en seçkin özel konsiyerj hizmeti. Size nasıl yardımcı olabilirim?',
  zh: '您好，我是Nightlife Milan的Luis，米兰最尊贵的私人礼宾服务。有什么可以帮您？',
  ar: 'مرحبًا، أنا لويس من نايتلايف ميلانو، أرقى خدمة كونسيرج خاصة في ميلانو. كيف يمكنني مساعدتك؟',
  bg: 'Здравейте, аз съм Луис от Nightlife Milan, най-ексклузивната частна консиерж услуга в Милано. С какво мога да помогна?',
  hr: 'Bok, ja sam Luis iz Nightlife Milana, najekskluzivnije privatne concierge usluge u Milanu. Kako vam mogu pomoći?',
  cs: 'Dobrý den, jsem Luis z Nightlife Milan, nejexkluzivnější soukromé concierge služby v Miláně. Jak vám mohu pomoci?',
  da: 'Hej, jeg er Luis fra Nightlife Milan, Milanos mest eksklusive private concierge-service. Hvad kan jeg hjælpe med?',
  fi: 'Hei, olen Luis Nightlife Milanista, Milanon eksklusiivisimmasta yksityisestä concierge-palvelusta. Miten voin auttaa?',
  el: 'Γεια σας, είμαι ο Λουίς από το Nightlife Milan, την πιο αποκλειστική ιδιωτική υπηρεσία κονσιέρζ του Μιλάνου. Πώς μπορώ να βοηθήσω;',
  hu: 'Szia, Luis vagyok a Nightlife Milantól, Milánó legexkluzívabb magán concierge szolgáltatásától. Miben segíthetek?',
  pl: 'Cześć, jestem Luis z Nightlife Milan, najbardziej ekskluzywnego prywatnego konsjerża w Mediolanie. W czym mogę pomóc?',
  ro: 'Bună, sunt Luis de la Nightlife Milan, cel mai exclusivist serviciu de concierge privat din Milano. Cu ce vă pot ajuta?',
  sk: 'Dobrý deň, som Luis z Nightlife Milan, najexkluzívnejšej súkromnej concierge služby v Miláne. Ako vám môžem pomôcť?',
  sv: 'Hej, jag är Luis från Nightlife Milan, Milanos mest exklusiva privata conciergeservice. Vad kan jag hjälpa till med?',
  no: 'Hei, jeg er Luis fra Nightlife Milan, Milanos mest eksklusive private concierge-tjeneste. Hva kan jeg hjelpe deg med?',
  uk: 'Вітаю, я Луїс з Nightlife Milan, найексклюзивнішого приватного консьєрж-сервісу Мілана. Чим можу допомогти?',
  et: 'Tere, mina olen Luis Nightlife Milanist, Milano kõige eksklusiivsemast privaatsest concierge-teenusest. Kuidas saan teid aidata?',
  ga: 'Dia duit, is mise Luis ó Nightlife Milan, an tseirbhís concierge phríobháideach is eisiaí i Milano. Conas is féidir liom cabhrú leat?',
  lv: 'Labdien, esmu Luiss no Nightlife Milan, Milānas ekskluzīvākā privātā konsjerža servisa. Kā varu jums palīdzēt?',
  lt: 'Laba diena, aš Luisas iš Nightlife Milan, išskirtiniausios privačios konsjeržo paslaugos Milane. Kuo galiu padėti?',
  mt: 'Bonġu, jien Luis minn Nightlife Milan, l-iktar servizz privat ta’ concierge esklużiv f’Milan. Kif nista’ ngħinek?',
  sl: 'Pozdravljeni, sem Luis iz Nightlife Milan, najbolj ekskluzivne zasebne concierge storitve v Milanu. Kako vam lahko pomagam?',
  is: 'Halló, ég er Luis frá Nightlife Milan, glæsilegustu einkaþjónustunni í Mílanó. Hvernig get ég aðstoðað þig?',
  sq: 'Përshëndetje, jam Luis nga Nightlife Milan, shërbimi privat i concierge-it më ekskluziv në Milano. Si mund t’ju ndihmoj?',
  sr: 'Zdravo, ja sam Luis iz Nightlife Milana, najekskluzivnijeg privatnog konsijerž servisa u Milanu. Kako mogu da vam pomognem?',
  bs: 'Zdravo, ja sam Luis iz Nightlife Milana, najekskluzivnijeg privatnog concierge servisa u Milanu. Kako vam mogu pomoći?',
  mk: 'Здраво, јас сум Луис од Nightlife Milan, најексклузивниот приватен консиерж сервис во Милано. Како можам да ви помогнам?',
};

/** Lingue senza codice nell'agente: si parte col codice inglese, Luis saluta e risponde nella lingua della pagina. */
const AGENT_CODE: Record<string, string> = { sq: 'en' };

export function voiceCallLang(locale: string): string {
  return AGENT_CODE[locale] || (GREETING[locale] ? locale : 'en');
}

/** «Ciao Marco, sono Luis…»: il nome va subito dopo il primo saluto. */
export function voiceGreeting(lang: string, firstName = ''): string {
  const text = GREETING[lang] || GREETING[voiceCallLang(lang)];
  const name = firstName.replace(/[^\p{L}'-]/gu, '').slice(0, 30);
  return name ? text.replace(/^([^,，،]+)([,，،])/u, `$1 ${name}$2`) : text;
}
