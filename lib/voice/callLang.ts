/**
 * Lingua in cui parte la chiamata: quella della pagina. Luis poi ascolta il cliente e passa alla sua.
 * Solo le lingue che il riconoscimento vocale capisce davvero; le altre partono in inglese.
 */
const GREETING: Record<string, string> = {
  it: 'Nightlife Milan, buonasera! Sono Luis, il Digital Concierge di Nightlife Milan. Che Capodanno hai in mente?',
  en: 'Nightlife Milan, good evening! I’m Luis, your Digital Concierge. What kind of New Year’s Eve do you have in mind?',
  es: 'Nightlife Milan, ¡buenas noches! Soy Luis, tu Concierge Digital. ¿Qué Nochevieja tienes en mente?',
  fr: 'Nightlife Milan, bonsoir ! Je suis Luis, votre Concierge Digital. Quel réveillon avez-vous en tête ?',
  de: 'Nightlife Milan, guten Abend! Ich bin Luis, Ihr digitaler Concierge. Wie stellen Sie sich Silvester vor?',
  pt: 'Nightlife Milan, boa noite! Sou o Luis, o seu Concierge Digital. Que passagem de ano tem em mente?',
  nl: 'Nightlife Milan, goedenavond! Ik ben Luis, je digitale conciërge. Wat voor oudejaarsavond heb je in gedachten?',
  ru: 'Nightlife Milan, добрый вечер! Я Луис, ваш цифровой консьерж. Какой Новый год вы хотите встретить?',
  tr: 'Nightlife Milan, iyi akşamlar! Ben Luis, dijital konsiyerjiniz. Nasıl bir yılbaşı gecesi düşünüyorsunuz?',
  zh: 'Nightlife Milan，晚上好！我是Luis，您的数字礼宾。您想怎样度过跨年夜？',
  ar: 'نايتلايف ميلانو، مساء الخير! أنا لويس، الكونسيرج الرقمي. كيف تتخيل ليلة رأس السنة؟',
  bg: 'Nightlife Milan, добър вечер! Аз съм Луис, вашият дигитален консиерж. Как си представяте новогодишната нощ?',
  hr: 'Nightlife Milan, dobra večer! Ja sam Luis, vaš digitalni concierge. Kakvu novogodišnju noć zamišljate?',
  cs: 'Nightlife Milan, dobrý večer! Jsem Luis, váš digitální concierge. Jakého Silvestra si představujete?',
  da: 'Nightlife Milan, godaften! Jeg hedder Luis og er din digitale concierge. Hvordan skal din nytårsaften være?',
  fi: 'Nightlife Milan, hyvää iltaa! Olen Luis, digitaalinen concierge. Millaista uudenvuodenaattoa toivotte?',
  el: 'Nightlife Milan, καλησπέρα! Είμαι ο Λουίς, ο ψηφιακός σας κονσιέρζ. Τι Πρωτοχρονιά έχετε στο μυαλό σας;',
  hu: 'Nightlife Milan, jó estét! Luis vagyok, az Ön digitális concierge-e. Milyen szilvesztert szeretne?',
  pl: 'Nightlife Milan, dobry wieczór! Jestem Luis, Twój cyfrowy konsjerż. Jakiego Sylwestra sobie wyobrażasz?',
  ro: 'Nightlife Milan, bună seara! Sunt Luis, concierge-ul dumneavoastră digital. Ce Revelion aveți în minte?',
  sk: 'Nightlife Milan, dobrý večer! Som Luis, váš digitálny concierge. Akého Silvestra si predstavujete?',
  sv: 'Nightlife Milan, god kväll! Jag heter Luis och är din digitala concierge. Vilken nyårsafton har du i tankarna?',
  no: 'Nightlife Milan, god kveld! Jeg heter Luis og er din digitale concierge. Hva slags nyttårsaften ser du for deg?',
  uk: 'Nightlife Milan, добрий вечір! Я Луїс, ваш цифровий консьєрж. Як ви хочете зустріти Новий рік?',
};

export function voiceCallLang(locale: string): string {
  return GREETING[locale] ? locale : 'en';
}

export function voiceGreeting(lang: string): string {
  return GREETING[voiceCallLang(lang)];
}
