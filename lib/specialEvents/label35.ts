// Etichetta «Evento speciale» per le card del calendario e del carosello (35 lingue).
// Le serate speciali (one-off) stanno sopra le serate regolari in ogni lista.
const SPECIAL_EVENT_LABEL_35: Record<string, { badge: string; group: string }> = {
  en: { badge: 'Special event', group: 'Special events' },
  it: { badge: 'Evento speciale', group: 'Eventi speciali' },
  es: { badge: 'Evento especial', group: 'Eventos especiales' },
  fr: { badge: 'Événement spécial', group: 'Événements spéciaux' },
  de: { badge: 'Sonderevent', group: 'Sonderevents' },
  pt: { badge: 'Evento especial', group: 'Eventos especiais' },
  nl: { badge: 'Speciaal evenement', group: 'Speciale evenementen' },
  ru: { badge: 'Особое событие', group: 'Особые события' },
  tr: { badge: 'Özel etkinlik', group: 'Özel etkinlikler' },
  zh: { badge: '特别活动', group: '特别活动' },
  ar: { badge: 'حدث خاص', group: 'أحداث خاصة' },
  bg: { badge: 'Специално събитие', group: 'Специални събития' },
  hr: { badge: 'Posebni događaj', group: 'Posebni događaji' },
  cs: { badge: 'Speciální akce', group: 'Speciální akce' },
  da: { badge: 'Særligt event', group: 'Særlige events' },
  et: { badge: 'Eriüritus', group: 'Eriüritused' },
  fi: { badge: 'Erikoistapahtuma', group: 'Erikoistapahtumat' },
  el: { badge: 'Ειδική εκδήλωση', group: 'Ειδικές εκδηλώσεις' },
  hu: { badge: 'Különleges esemény', group: 'Különleges események' },
  ga: { badge: 'Imeacht speisialta', group: 'Imeachtaí speisialta' },
  lv: { badge: 'Īpašs pasākums', group: 'Īpaši pasākumi' },
  lt: { badge: 'Ypatingas renginys', group: 'Ypatingi renginiai' },
  mt: { badge: 'Avveniment speċjali', group: 'Avvenimenti speċjali' },
  pl: { badge: 'Wydarzenie specjalne', group: 'Wydarzenia specjalne' },
  ro: { badge: 'Eveniment special', group: 'Evenimente speciale' },
  sk: { badge: 'Špeciálna akcia', group: 'Špeciálne akcie' },
  sl: { badge: 'Poseben dogodek', group: 'Posebni dogodki' },
  sv: { badge: 'Specialevent', group: 'Specialevent' },
  no: { badge: 'Spesialarrangement', group: 'Spesialarrangementer' },
  is: { badge: 'Sérstakur viðburður', group: 'Sérstakir viðburðir' },
  uk: { badge: 'Особлива подія', group: 'Особливі події' },
  sq: { badge: 'Event i veçantë', group: 'Evente të veçanta' },
  sr: { badge: 'Посебан догађај', group: 'Посебни догађаји' },
  bs: { badge: 'Poseban događaj', group: 'Posebni događaji' },
  mk: { badge: 'Посебен настан', group: 'Посебни настани' },
};

export function getSpecialEventLabel35(locale: string): { badge: string; group: string } {
  const key = locale.toLowerCase().split('-')[0];
  return SPECIAL_EVENT_LABEL_35[key] || SPECIAL_EVENT_LABEL_35.en;
}
