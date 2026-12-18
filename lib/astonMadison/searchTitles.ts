// Titoli dell'evento Aston × Circle al Madison per la ricerca del sito (estratti da ./i18n, 35 lingue).
// File piccolo apposta: la ricerca gira nel browser e non deve caricare i testi completi.
import { localePrefix, type LocaleCode } from '../i18n/localeRegistry';
import { getLocalizedDir35 } from '../i18n/dirTokens35';
import { getLocalizedEventSlug35 } from '../i18n/localizedSlugs35';

export const ASTON_MADISON_SEARCH_TITLES: Record<string, string> = {
  "ar": "Aston × Circle في Madison Milano: ليلة أوربان وريغيتون، السبت 26 ديسمبر",
  "bg": "Aston × Circle в Madison Milano: urban и реггетон, събота, 26 декември",
  "bs": "Aston × Circle u Madison Milano: urban i reggaeton noć, subota 26. decembar",
  "cs": "Aston × Circle v Madison Milano: urban a reggaeton, sobota 26. prosince",
  "da": "Aston × Circle på Madison Milano: urban og reggaeton, lørdag 26. december",
  "de": "Aston × Circle im Madison Milano: Urban- und Reggaeton-Nacht, Samstag, 26. Dezember",
  "el": "Aston × Circle στο Madison Milano: urban και reggaeton βραδιά, Σάββατο 26 Δεκεμβρίου",
  "en": "Aston × Circle at Madison Milano: urban and reggaeton night, Saturday 26 December",
  "es": "Aston × Circle en el Madison Milano: noche urban y reguetón, sábado 26 de diciembre",
  "et": "Aston × Circle Madison Milanos: urban ja reggaeton, laupäev, 26. detsember",
  "fi": "Aston × Circle Madison Milanossa: urbania ja reggaetonia, lauantaina 26.12.",
  "fr": "Aston × Circle au Madison Milano : soirée urban et reggaeton, samedi 26 décembre",
  "ga": "Aston × Circle sa Madison Milano: oíche urban agus reggaeton, Dé Sathairn 26 Nollaig",
  "hr": "Aston × Circle u Madison Milano: urban i reggaeton, subota 26. prosinca",
  "hu": "Aston × Circle a Madison Milanóban: urban és reggaeton buli, december 26., szombat",
  "is": "Aston × Circle á Madison Milano: urban- og reggaetonkvöld, laugardaginn 26. desember",
  "it": "Aston × Circle al Madison Milano: notte urban e reggaeton, sabato 26 dicembre",
  "lt": "Aston × Circle klube Madison Milano: urban ir reggaeton vakarėlis, gruodžio 26 d., šeštadienis",
  "lv": "Aston × Circle klubā Madison Milano: urban un reggaeton ballīte, sestdiena, 26. decembris",
  "mk": "Aston × Circle во Madison Milano: urban и reggaeton ноќ, сабота 26 декември",
  "mt": "Aston × Circle f'Madison Milano: lejla urban u reggaeton, is-Sibt 26 ta' Diċembru",
  "nl": "Aston × Circle in Madison Milano: urban- en reggaetonnacht, zaterdag 26 december",
  "no": "Aston × Circle på Madison Milano: urban- og reggaetonnatt, lørdag 26. desember",
  "pl": "Aston × Circle w Madison Milano: noc urban i reggaeton, sobota 26 grudnia",
  "pt": "Aston × Circle no Madison Milano: noite urban e reggaeton, sábado 26 de dezembro",
  "ro": "Aston × Circle la Madison Milano: noapte urban și reggaeton, sâmbătă 26 decembrie",
  "ru": "Aston × Circle в Madison Milano: урбан и реггетон, суббота 26 декабря",
  "sk": "Aston × Circle v Madison Milano: urban a reggaeton noc, sobota 26. decembra",
  "sl": "Aston × Circle v Madison Milano: urban in reggaeton noč, sobota, 26. december",
  "sq": "Aston × Circle në Madison Milano: natë urban dhe reggaeton, e shtunë 26 dhjetor",
  "sr": "Aston × Circle u Madison Milano: urban i reggaeton noć, subota 26. decembar",
  "sv": "Aston × Circle på Madison Milano: urban- och reggaetonnatt, lördag 26 december",
  "tr": "Aston × Circle, Madison Milano'da: urban ve reggaeton gecesi, 26 Aralık Cumartesi",
  "uk": "Aston × Circle у Madison Milano: ніч urban і реггетону, субота, 26 грудня",
  "zh": "Aston × Circle 登陆 Madison Milano：Urban 与雷鬼顿之夜，12 月 26 日周六",
};

export function astonMadisonSearchHref(locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('events', locale)}/${getLocalizedEventSlug35('aston-circle-madison-urban-reggaeton-26-12-2026', locale)}`;
}
