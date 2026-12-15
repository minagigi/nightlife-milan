/**
 * Testi del pulsante «Parla ora con il concierge» nelle 35 lingue del sito (16 dic, Luigi:
 * «Risponde subito nella tua lingua»). Il nome del fornitore della voce non compare mai.
 * label = pulsante, sub = riga sotto, back = ritorno alla serata dalla pagina della chiamata.
 */
export type VoiceCallButtonCopy = { label: string; sub: string; back: string };

const COPY: Record<string, VoiceCallButtonCopy> = {
  it: { label: 'Parla ora con il concierge', sub: 'Risponde subito nella tua lingua', back: 'Torna alla serata' },
  en: { label: 'Talk to the concierge now', sub: 'Answers right away in your language', back: 'Back to the event' },
  es: { label: 'Habla ahora con el concierge', sub: 'Te responde al momento en tu idioma', back: 'Volver al evento' },
  fr: { label: 'Parlez au concierge maintenant', sub: 'Il vous répond tout de suite dans votre langue', back: 'Retour à la soirée' },
  de: { label: 'Jetzt mit dem Concierge sprechen', sub: 'Antwortet sofort in Ihrer Sprache', back: 'Zurück zum Event' },
  pt: { label: 'Fale agora com o concierge', sub: 'Responde na hora no seu idioma', back: 'Voltar ao evento' },
  nl: { label: 'Spreek nu met de concierge', sub: 'Antwoordt meteen in jouw taal', back: 'Terug naar het evenement' },
  ru: { label: 'Поговорить с консьержем сейчас', sub: 'Ответит сразу на вашем языке', back: 'Назад к мероприятию' },
  tr: { label: 'Konsiyerjle hemen konuşun', sub: 'Hemen kendi dilinizde yanıt verir', back: 'Etkinliğe dön' },
  zh: { label: '立即与礼宾通话', sub: '用您的语言即时答复', back: '返回活动页面' },
  ar: { label: 'تحدّث مع الكونسيرج الآن', sub: 'يردّ عليك فورًا بلغتك', back: 'العودة إلى الحفلة' },
  bg: { label: 'Говорете с консиержа сега', sub: 'Отговаря веднага на вашия език', back: 'Обратно към събитието' },
  hr: { label: 'Razgovarajte s conciergeom odmah', sub: 'Odgovara odmah na vašem jeziku', back: 'Natrag na događaj' },
  cs: { label: 'Promluvte si hned s naším concierge', sub: 'Odpoví hned ve vašem jazyce', back: 'Zpět na akci' },
  da: { label: 'Tal med concierge nu', sub: 'Svarer med det samme på dit sprog', back: 'Tilbage til eventet' },
  fi: { label: 'Puhu conciergen kanssa nyt', sub: 'Vastaa heti omalla kielelläsi', back: 'Takaisin tapahtumaan' },
  el: { label: 'Μιλήστε τώρα με τον concierge', sub: 'Απαντά αμέσως στη γλώσσα σας', back: 'Πίσω στην εκδήλωση' },
  hu: { label: 'Beszéljen most a concierge-dzsel', sub: 'Azonnal válaszol az Ön nyelvén', back: 'Vissza az eseményhez' },
  pl: { label: 'Porozmawiaj teraz z konsjerżem', sub: 'Odpowiada od razu w Twoim języku', back: 'Wróć do wydarzenia' },
  ro: { label: 'Vorbește acum cu concierge-ul', sub: 'Îți răspunde imediat în limba ta', back: 'Înapoi la eveniment' },
  sk: { label: 'Porozprávajte sa hneď s naším concierge', sub: 'Odpovie hneď vo vašom jazyku', back: 'Späť na podujatie' },
  sv: { label: 'Prata med conciergen nu', sub: 'Svarar direkt på ditt språk', back: 'Tillbaka till eventet' },
  no: { label: 'Snakk med conciergen nå', sub: 'Svarer med en gang på ditt språk', back: 'Tilbake til arrangementet' },
  uk: { label: 'Поговоріть із консьєржем зараз', sub: 'Відповідає одразу вашою мовою', back: 'Назад до події' },
  et: { label: 'Räägi kohe concierge’iga', sub: 'Vastab kohe sinu keeles', back: 'Tagasi ürituse juurde' },
  ga: { label: 'Labhair leis an concierge anois', sub: 'Freagraíonn sé láithreach i do theanga féin', back: 'Ar ais chuig an ócáid' },
  lv: { label: 'Runā ar konsjeržu tagad', sub: 'Atbild uzreiz tavā valodā', back: 'Atpakaļ uz pasākumu' },
  lt: { label: 'Kalbėkite su konsjeržu dabar', sub: 'Atsako iš karto jūsų kalba', back: 'Atgal į renginį' },
  mt: { label: 'Kellem lill-concierge issa', sub: 'Iwieġbek mill-ewwel bil-lingwa tiegħek', back: 'Lura għall-avveniment' },
  sl: { label: 'Pokličite naš concierge zdaj', sub: 'Odgovori takoj v vašem jeziku', back: 'Nazaj na dogodek' },
  is: { label: 'Talaðu við móttökuþjónustuna núna', sub: 'Svarar strax á þínu tungumáli', back: 'Aftur á viðburðinn' },
  sq: { label: 'Fol tani me concierge-in', sub: 'Të përgjigjet menjëherë në gjuhën tënde', back: 'Kthehu te eventi' },
  sr: { label: 'Razgovarajte sa konsijeržom odmah', sub: 'Odgovara odmah na vašem jeziku', back: 'Nazad na događaj' },
  bs: { label: 'Razgovarajte s conciergeom odmah', sub: 'Odgovara odmah na vašem jeziku', back: 'Nazad na događaj' },
  mk: { label: 'Разговарајте со консиержот сега', sub: 'Одговара веднаш на вашиот јазик', back: 'Назад кон настанот' },
};

export const VOICE_CALL_BUTTON_LOCALES = Object.keys(COPY);

export function getVoiceCallButtonCopy(locale: string): VoiceCallButtonCopy {
  return COPY[locale] || COPY.en;
}
