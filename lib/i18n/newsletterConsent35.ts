import type { LocaleCode } from '@/lib/i18n/localeRegistry';

export type NewsletterConsentCopy = {
  consentPrefix: string;
  privacyLinkLabel: string;
  consentSuffix: string;
  consentRequiredError: string;
};

export const NEWSLETTER_CONSENT_35: Readonly<Record<LocaleCode, NewsletterConsentCopy>> = {
  en: {
    consentPrefix: 'I have read the ',
    privacyLinkLabel: 'Privacy Policy',
    consentSuffix: ' and agree to continue my request on WhatsApp.',
    consentRequiredError: 'Please accept the Privacy Policy before continuing.',
  },
  it: {
    consentPrefix: 'Ho letto l’',
    privacyLinkLabel: 'Informativa Privacy',
    consentSuffix: ' e acconsento a proseguire la richiesta su WhatsApp.',
    consentRequiredError: 'Accetta l’Informativa Privacy prima di proseguire.',
  },
  es: {
    consentPrefix: 'He leído la ',
    privacyLinkLabel: 'Política de Privacidad',
    consentSuffix: ' y acepto continuar mi solicitud en WhatsApp.',
    consentRequiredError: 'Acepta la Política de Privacidad antes de continuar.',
  },
  fr: {
    consentPrefix: 'J’ai lu la ',
    privacyLinkLabel: 'Politique de Confidentialité',
    consentSuffix: ' et j’accepte de poursuivre ma demande sur WhatsApp.',
    consentRequiredError: 'Veuillez accepter la Politique de Confidentialité avant de continuer.',
  },
  de: {
    consentPrefix: 'Ich habe die ',
    privacyLinkLabel: 'Datenschutzerklärung',
    consentSuffix: ' gelesen und stimme zu, meine Anfrage auf WhatsApp fortzusetzen.',
    consentRequiredError: 'Bitte akzeptieren Sie vor dem Fortfahren die Datenschutzerklärung.',
  },
  pt: {
    consentPrefix: 'Li a ',
    privacyLinkLabel: 'Política de Privacidade',
    consentSuffix: ' e concordo em continuar o meu pedido no WhatsApp.',
    consentRequiredError: 'Aceite a Política de Privacidade antes de continuar.',
  },
  nl: {
    consentPrefix: 'Ik heb het ',
    privacyLinkLabel: 'Privacybeleid',
    consentSuffix: ' gelezen en ga akkoord om verder te gaan via WhatsApp.',
    consentRequiredError: 'Accepteer het Privacybeleid voordat u verdergaat.',
  },
  ru: {
    consentPrefix: 'Я ознакомился с ',
    privacyLinkLabel: 'Политикой конфиденциальности',
    consentSuffix: ' и согласен продолжить запрос в WhatsApp.',
    consentRequiredError: 'Пожалуйста, примите Политику конфиденциальности перед продолжением.',
  },
  tr: {
    consentPrefix: '',
    privacyLinkLabel: 'Gizlilik Politikasını',
    consentSuffix: ' okudum ve talebime WhatsApp üzerinden devam etmeyi kabul ediyorum.',
    consentRequiredError: 'Devam etmeden önce lütfen Gizlilik Politikasını kabul edin.',
  },
  zh: {
    consentPrefix: '我已阅读',
    privacyLinkLabel: '隐私政策',
    consentSuffix: '并同意前往 WhatsApp 继续咨询。',
    consentRequiredError: '继续前请先勾选同意隐私政策。',
  },
  ar: {
    consentPrefix: 'لقد قرأت ',
    privacyLinkLabel: 'سياسة الخصوصية',
    consentSuffix: ' وأوافق على متابعة طلبي عبر واتساب.',
    consentRequiredError: 'يرجى الموافقة على سياسة الخصوصية قبل المتابعة.',
  },
  bg: {
    consentPrefix: 'Прочетох ',
    privacyLinkLabel: 'Политиката за поверителност',
    consentSuffix: ' и приемам да продължа заявката си в WhatsApp.',
    consentRequiredError: 'Моля, приемете Политиката за поверителност, преди да продължите.',
  },
  hr: {
    consentPrefix: 'Pročitao sam ',
    privacyLinkLabel: 'Pravila privatnosti',
    consentSuffix: ' i slažem se nastaviti upit putem WhatsAppa.',
    consentRequiredError: 'Prihvatite Pravila privatnosti prije nastavka.',
  },
  cs: {
    consentPrefix: 'Přečetl jsem si ',
    privacyLinkLabel: 'Zásady ochrany soukromí',
    consentSuffix: ' a souhlasím s pokračováním dotazu na WhatsAppu.',
    consentRequiredError: 'Před pokračováním prosím potvrďte souhlas se Zásadami ochrany soukromí.',
  },
  da: {
    consentPrefix: 'Jeg har læst ',
    privacyLinkLabel: 'Privatlivspolitikken',
    consentSuffix: ' og accepterer at fortsætte min forespørgsel på WhatsApp.',
    consentRequiredError: 'Accepter venligst Privatlivspolitikken før du fortsætter.',
  },
  et: {
    consentPrefix: 'Olen tutvunud ',
    privacyLinkLabel: 'Privaatsuspoliitikaga',
    consentSuffix: ' ja nõustun jätkama päringut WhatsAppis.',
    consentRequiredError: 'Palun nõustuge enne jätkamist Privaatsuspoliitikaga.',
  },
  fi: {
    consentPrefix: 'Olen lukenut ',
    privacyLinkLabel: 'Tietosuojaselosteen',
    consentSuffix: ' ja hyväksyn pyynnön jatkamisen WhatsAppissa.',
    consentRequiredError: 'Hyväksy Tietosuojaseloste ennen jatkamista.',
  },
  el: {
    consentPrefix: 'Έχω διαβάσει την ',
    privacyLinkLabel: 'Πολιτική Απορρήτου',
    consentSuffix: ' και συμφωνώ να συνεχίσω το αίτημά μου στο WhatsApp.',
    consentRequiredError: 'Παρακαλούμε αποδεχθείτε την Πολιτική Απορρήτου πριν συνεχίσετε.',
  },
  hu: {
    consentPrefix: 'Elolvastam az ',
    privacyLinkLabel: 'Adatvédelmi tájékoztatót',
    consentSuffix: ', és hozzájárulok a megkeresés folytatásához WhatsAppon.',
    consentRequiredError: 'A folytatás előtt fogadja el az Adatvédelmi tájékoztatót.',
  },
  ga: {
    consentPrefix: 'Léigh mé an ',
    privacyLinkLabel: 'Polasaí Príobháideachais',
    consentSuffix: ' agus aontaím leanúint ar aghaidh ar WhatsApp.',
    consentRequiredError: 'Glac leis an bPolasaí Príobháideachais sula leanann tú ar aghaidh.',
  },
  lv: {
    consentPrefix: 'Esmu izlasījis ',
    privacyLinkLabel: 'Privātuma politiku',
    consentSuffix: ' un piekrītu turpināt pieprasījumu lietotnē WhatsApp.',
    consentRequiredError: 'Lūdzu, pirms turpināšanas apstipriniet Privātuma politiku.',
  },
  lt: {
    consentPrefix: 'Perskaičiau ',
    privacyLinkLabel: 'Privatumo politiką',
    consentSuffix: ' ir sutinku tęsti užklausą per WhatsApp.',
    consentRequiredError: 'Prieš tęsdami patvirtinkite sutikimą su Privatumo politika.',
  },
  mt: {
    consentPrefix: 'Qrajt il-',
    privacyLinkLabel: 'Politika tal-Privatezza',
    consentSuffix: ' u naqbel li nkompli t-talba tiegħi fuq WhatsApp.',
    consentRequiredError: 'Jekk jogħġbok aċċetta l-Politika tal-Privatezza qabel tkompli.',
  },
  pl: {
    consentPrefix: 'Zapoznałem się z ',
    privacyLinkLabel: 'Polityką Prywatności',
    consentSuffix: ' i zgadzam się kontynuować zapytanie na WhatsAppie.',
    consentRequiredError: 'Przed kontynuowaniem zaakceptuj Politykę Prywatności.',
  },
  ro: {
    consentPrefix: 'Am citit ',
    privacyLinkLabel: 'Politica de Confidențialitate',
    consentSuffix: ' și sunt de acord să continui solicitarea pe WhatsApp.',
    consentRequiredError: 'Te rugăm să accepți Politica de Confidențialitate înainte de a continua.',
  },
  sk: {
    consentPrefix: 'Prečítal som si ',
    privacyLinkLabel: 'Zásady ochrany súkromia',
    consentSuffix: ' a súhlasím s pokračovaním požiadavky cez WhatsApp.',
    consentRequiredError: 'Pred pokračovaním potvrďte súhlas so Zásadami ochrany súkromia.',
  },
  sl: {
    consentPrefix: 'Prebral sem ',
    privacyLinkLabel: 'Politiko zasebnosti',
    consentSuffix: ' in se strinjam z nadaljevanjem povpraševanja prek WhatsAppa.',
    consentRequiredError: 'Pred nadaljevanjem sprejmite Politiko zasebnosti.',
  },
  sv: {
    consentPrefix: 'Jag har läst ',
    privacyLinkLabel: 'Integritetspolicyn',
    consentSuffix: ' och godkänner att fortsätta min förfrågan på WhatsApp.',
    consentRequiredError: 'Godkänn Integritetspolicyn innan du fortsätter.',
  },
  no: {
    consentPrefix: 'Jeg har lest ',
    privacyLinkLabel: 'Personvernreglene',
    consentSuffix: ' og samtykker til å fortsette forespørselen på WhatsApp.',
    consentRequiredError: 'Vennligst godta Personvernreglene før du fortsetter.',
  },
  is: {
    consentPrefix: 'Ég hef lesið ',
    privacyLinkLabel: 'Persónuverndarstefnuna',
    consentSuffix: ' og samþykki að halda áfram á WhatsApp.',
    consentRequiredError: 'Vinsamlegast samþykktu Persónuverndarstefnuna áður en haldið er áfram.',
  },
  uk: {
    consentPrefix: 'Я ознайомився з ',
    privacyLinkLabel: 'Політикою конфіденційності',
    consentSuffix: ' та погоджуюся продовжити запит у WhatsApp.',
    consentRequiredError: 'Будь ласка, прийміть Політику конфіденційності перед продовженням.',
  },
  sq: {
    consentPrefix: 'Kam lexuar ',
    privacyLinkLabel: 'Politikën e Privatësisë',
    consentSuffix: ' dhe pranoj të vazhdoj kërkesën në WhatsApp.',
    consentRequiredError: 'Ju lutemi pranoni Politikën e Privatësisë përpara se të vazhdoni.',
  },
  sr: {
    consentPrefix: 'Pročitao sam ',
    privacyLinkLabel: 'Politiku privatnosti',
    consentSuffix: ' i slažem se da nastavim upit na WhatsAppu.',
    consentRequiredError: 'Prihvatite Politiku privatnosti pre nastavka.',
  },
  bs: {
    consentPrefix: 'Pročitao sam ',
    privacyLinkLabel: 'Politiku privatnosti',
    consentSuffix: ' i slažem se nastaviti upit putem WhatsAppa.',
    consentRequiredError: 'Prihvatite Politiku privatnosti prije nastavka.',
  },
  mk: {
    consentPrefix: 'Ја прочитав ',
    privacyLinkLabel: 'Политиката за приватност',
    consentSuffix: ' и се согласувам да продолжам со барањето на WhatsApp.',
    consentRequiredError: 'Прифатете ја Политиката за приватност пред да продолжите.',
  },
};

export function getNewsletterConsentCopy(locale: string): NewsletterConsentCopy {
  return NEWSLETTER_CONSENT_35[locale as LocaleCode] || NEWSLETTER_CONSENT_35.en;
}
