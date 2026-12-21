/* Server-only Universal 35-Language Official Pricing & Separate Single Pass Model for all active Capodanno 2027 venues */
import { getCapodannoEventBySlug } from '@/lib/capodannoEvents';
import { getCapodannoLocalizedEventContent } from '@/lib/capodanno/i18n';
import {
  isSoldOutPricesVisibleNye,
  isSoldOutSinglePassSku,
  isWhatsAppOnlyReopenedNye,
  isWhatsAppOnlySinglePassSku,
} from '@/lib/capodanno/soldOutPricesVisibleNye';
import { currentOfferReadbackCopy } from '@/lib/currentOfferReadbackCopy';
import type { LocaleCode } from '@/lib/i18n/locales';
import { isTemporarilyHiddenCapodannoSlug, isTemporarilyHiddenSinglePassVenueId } from '@/lib/temporarilyHiddenVenues';
import {
  ORTHODOX_NYE_JUSTME_VENUE,
  getOrthodoxNyeJustMeContent,
} from '@/lib/orthodox-nye/justme35';
import {
  DINNER_DIETARY_OPTIONS,
  DISABLED_DIRECT_CHECKOUT_VENUE_IDS,
  STOREFRONT_VENUE_ID_SET,
  VENUE_BY_ID,
  formatEurFromCents,
  getDedicatedSinglePassSkus,
  getOfficialVenueSkus,
  getSkuFeeRate,
  getSkuMinQuantity,
  getVenueIdByEventSlug,
} from '@/lib/single-pass/catalog';
import {
  formatCheckoutFeeNote35,
  getSinglePassCopy,
  localizeSinglePassSku,
  localizeVenueAgeBand,
} from '@/lib/single-pass/i18n35';
import {
  getSinglePassPageExtras35,
  localizeDietaryOptionLabel35,
  localizeVenueAgeRange35,
  localizeVenueDressCode35,
} from '@/lib/single-pass/pageCopy35';
import type { SinglePassSku, SinglePassVenueId } from '@/lib/single-pass/types';
import {
  getBaseStructuredPricingChrome35,
  type DedicatedSinglePassCardSpec,
  type DedicatedSinglePassSectionSpec,
  type OfficialQtyKind,
  type OfficialVenueFormulaSpec,
  type OfficialVenueInfoRowSpec,
  type StructuredOfficialVenuePricingPack,
} from './officialVenuePricing35';

const UNCONFIRMED_PAST_EDITION_SLUGS = new Set<string>([
  'capodanno-aria-club-milano',
  'capodanno-hollywood-milano',
  'capodanno-11clubroom-milano',
]);

const AGE_BADGE_SHORT_BY_VENUE: Partial<Record<SinglePassVenueId, string>> = {
  gate: '18–26',
  pineta: '18–29',
  repvblic: '22–40',
  bobino: '25–48',
  voya: '25–50',
  'justme-garda': '21+',
  justme: '30–49',
  bischeri: '50+',
};

type UniversalLocalePhrasebook = {
  eyebrowDinner: string;
  eyebrowBuffet: string;
  eyebrowCombo: string;
  eyebrowTable: string;
  eyebrowTableKeep: string;
  eyebrowEntry: string;
  eyebrowKids: string;
  eyebrowAddon: string;
  eyebrowSpecial: string;
  eyebrowInfo: string;
  unitPerson: string;
  unitMinGuestsTpl: string;
  unitPackage2: string;
  unitTableGuestsTpl: string;
  unitTablePrivate: string;
  unitTableKeep: string;
  unitKids: string;
  unitAddon: string;
  ptTimingTpl: string;
  ptIncludedTableTpl: string;
  ptIncludedTableKeepTpl: string;
  ptIncludedDinnerTpl: string;
  ptIncludedBuffetTpl: string;
  ptIncludedEntryTpl: string;
  ptIncludedKidsTpl: string;
  ptIncludedAddonTpl: string;
  ptRulesStandardTpl: string;
  ptRulesPinetaTpl: string;
  ptRulesKidsTpl: string;
  ptRulesAddonTpl: string;
  ptConcierge: string;
  spHeadingTpl: string;
  spSeparationTpl: string;
  spPillar1Tpl: string;
  spPillar2Tpl: string;
  spPillar3: string;
  spPillar4: string;
  spCardPt1Tpl: string;
  spCardPt2Tpl: string;
  spCardPt3: string;
  infoCtaWhatsapp: string;
  infoPointConcierge: string;
};

const PHRASES_35: Record<string, UniversalLocalePhrasebook> = {
  it: {
    eyebrowDinner: 'Cenone Servito · Tavolo Riservato Privato',
    eyebrowBuffet: 'Formula Buffet Ufficiale & Serata',
    eyebrowCombo: 'Pacchetto Completo Cena + Tavolo Tutta la Notte',
    eyebrowTable: 'Tavolo VIP Privato Riservato',
    eyebrowTableKeep: 'Supplemento Tavolo Riservato Dopocena',
    eyebrowEntry: 'Biglietto Individuale Ufficiale',
    eyebrowKids: 'Tariffa Ufficiale Bambini al Tavolo Famiglia',
    eyebrowAddon: 'Supplemento Facoltativo Abbinato',
    eyebrowSpecial: 'Formula Speciale Ufficiale',
    eyebrowInfo: 'Formula su Prenotazione Concierge / In Loco',
    unitPerson: 'a persona',
    unitMinGuestsTpl: 'a persona · minimo {min} ospiti',
    unitPackage2: 'pacchetto completo per 2 ospiti',
    unitTableGuestsTpl: 'a tavolo privato · fino a {guests} ospiti',
    unitTablePrivate: 'a tavolo privato riservato',
    unitTableKeep: 'supplemento tavolo riservato',
    unitKids: 'a bambino (con almeno 1 adulto)',
    unitAddon: 'supplemento a persona',
    ptTimingTpl: 'Data, orario e sede: ingresso dalle {arrival} ({date}, orario evento {hours}) presso {address}.',
    ptIncludedTableTpl: 'Cosa include il tavolo privato: postazione riservata fino a {guests} ospiti con accesso prioritario e formula bottiglie secondo il listino ufficiale ({detail}).',
    ptIncludedTableKeepTpl: 'Cosa include il supplemento tavolo: mantenimento o riservazione tavolo per il dopocena con servizio bottiglie dedicato ({detail}).',
    ptIncludedDinnerTpl: 'Cosa include il cenone: posto al tavolo privato riservato alla tua coppia, famiglia o compagnia con percorso gastronomico e serata ({detail}).',
    ptIncludedBuffetTpl: 'Cosa include la formula buffet: percorso buffet di San Silvestro, brindisi e accesso alla festa musicale ({detail}).',
    ptIncludedEntryTpl: 'Cosa include l’ingresso ufficiale: accesso individuale garantito alla serata con dotazione drink/brindisi prevista dal listino ({detail}).',
    ptIncludedKidsTpl: 'Cosa include la quota bambini: menù dedicato e posto a sedere allo stesso tavolo privato dei genitori ({detail}).',
    ptIncludedAddonTpl: 'Cosa include il supplemento: servizio opzionale dedicato da abbinare nello stesso ordine al pacchetto principale ({detail}).',
    ptRulesStandardTpl: 'Accesso e dress code: selezione d’ingresso del locale ({age}) · abbigliamento richiesto: {dress}.',
    ptRulesPinetaTpl: 'Regola Under 30 tassativa: riservato esclusivamente a ospiti tra 18 e 29 anni verificati al checkout e all’ingresso · dress code: {dress}.',
    ptRulesKidsTpl: 'Regola accompagnamento famiglia: acquistabile insieme ad almeno 1 quota Adulti dello stesso locale nel medesimo ordine.',
    ptRulesAddonTpl: 'Regola di abbinamento: selezionabile in abbinamento al pacchetto base principale dello stesso evento.',
    ptConcierge: 'Presa in carico personale: subito dopo il pagamento il Concierge ti contatta su Email (concierge@nightlifemilan.com) e WhatsApp (+39 351 912 7047) per posizione tavolo, unione ordini amici, lista nomi, bottiglie e allergie.',
    spHeadingTpl: 'Partecipi da solo o vuoi unirti a un tavolo condiviso {age}? Scegli il Single Pass dedicato a {venue}',
    spSeparationTpl: 'Sezione completamente separata dalle prenotazioni private qui sopra: i pacchetti Single Pass di {venue} sono studiati su misura per chi partecipa da solo (o con un amico) e desidera condividere tavolo social o mini-gruppo con coetanei della fascia {age}, senza mischiarsi ai tavoli privati di coppia o famiglia.',
    spPillar1Tpl: 'Fascia d’età omogenea {age}: composizione curata dal Concierge tra ospiti singoli compatibili per età e lingue parlate.',
    spPillar2Tpl: 'Tavolo Social o Mini-Gruppo dedicato a {venue}: posto individuale garantito senza dover raggiungere il numero minimo di un tavolo intero.',
    spPillar3: 'Mini-gruppo WhatsApp coordinato: conoscenza anticipata tra partecipanti Single Pass e punto d’incontro dedicato all’ingresso.',
    spPillar4: 'Contatto umano immediato: subito dopo l’ordine online il Concierge ti scrive via Email e WhatsApp per preferenze alimentari e dettagli di benvenuto.',
    spCardPt1Tpl: 'Ingresso dalle {arrival} da {venue}: 1 quota individuale Single Pass fascia {age} ({detail}).',
    spCardPt2Tpl: 'Tavolo social o mini-gruppo WhatsApp dedicato {age}, completamente separato dai tavoli privati standard.',
    spCardPt3: 'Subito dopo l’acquisto il Concierge personale ti contatta via Email e WhatsApp per accoglienza, allergie e coordinamento.',
    infoCtaWhatsapp: 'Richiedi Disponibilità al Concierge WhatsApp',
    infoPointConcierge: 'Assistenza diretta via WhatsApp (+39 351 912 7047) ed Email (concierge@nightlifemilan.com) per verifica disponibilità in tempo reale.',
  },
  en: {
    eyebrowDinner: 'Served Gala Dinner · Private Reserved Table',
    eyebrowBuffet: 'Official Buffet & Party Formula',
    eyebrowCombo: 'All-Night Dinner + Private VIP Table Package',
    eyebrowTable: 'Private Reserved VIP Table',
    eyebrowTableKeep: 'After-Dinner Reserved Table Upgrade',
    eyebrowEntry: 'Official Individual Admission',
    eyebrowKids: 'Official Children Rate at Family Table',
    eyebrowAddon: 'Optional Paired Add-On',
    eyebrowSpecial: 'Official Special Formula',
    eyebrowInfo: 'Concierge Inquiry / On-Site Rate',
    unitPerson: 'per person',
    unitMinGuestsTpl: 'per person · minimum {min} guests',
    unitPackage2: 'complete package for 2 guests',
    unitTableGuestsTpl: 'per private table · up to {guests} guests',
    unitTablePrivate: 'per private reserved table',
    unitTableKeep: 'reserved table upgrade',
    unitKids: 'per child (with at least 1 adult)',
    unitAddon: 'add-on per person',
    ptTimingTpl: 'Date, timing & venue: admission from {arrival} ({date}, event hours {hours}) at {address}.',
    ptIncludedTableTpl: 'What the private table includes: exclusive table for up to {guests} guests with priority entry and official bottle service ({detail}).',
    ptIncludedTableKeepTpl: 'What the table upgrade includes: reserved after-dinner table retention or allocation with bottle service ({detail}).',
    ptIncludedDinnerTpl: 'What the dinner includes: private table reserved for your couple, family or group with full dining program and party access ({detail}).',
    ptIncludedBuffetTpl: 'What the buffet formula includes: official New Year’s Eve buffet, toast and club party admission ({detail}).',
    ptIncludedEntryTpl: 'What official entry includes: guaranteed individual admission with drink/toast allocation per the venue rate card ({detail}).',
    ptIncludedKidsTpl: 'What the kids rate includes: dedicated children menu and seat at the parents’ private family table ({detail}).',
    ptIncludedAddonTpl: 'What the add-on includes: optional service paired in the same order with your main event package ({detail}).',
    ptRulesStandardTpl: 'Door policy & attire: venue entrance selection ({age}) · dress code: {dress}.',
    ptRulesPinetaTpl: 'Strict Under-30 rule: reserved exclusively for guests aged 18–29 verified at checkout and at the door · dress code: {dress}.',
    ptRulesKidsTpl: 'Family accompaniment rule: must be booked together with at least 1 Adult ticket for the same venue in the same order.',
    ptRulesAddonTpl: 'Pairing rule: valid when combined with the main base package for the same event.',
    ptConcierge: 'Personal Concierge follow-up: right after payment your Concierge contacts you via Email (concierge@nightlifemilan.com) and WhatsApp (+39 351 912 7047) for table placement, linking friends’ orders, guest names, bottles and dietary notes.',
    spHeadingTpl: 'Attending solo or looking for a shared {age} table? Choose the dedicated Single Pass at {venue}',
    spSeparationTpl: 'Completely separate from the private bookings above: Single Pass packages at {venue} are purpose-built for solo guests (or duos) who want a shared social table or mini-group with peers aged {age}, never mixed with private couple or family tables.',
    spPillar1Tpl: 'Curated {age} age group: matched by our Concierge among compatible solo guests by age band and spoken languages.',
    spPillar2Tpl: 'Dedicated Social Table or Mini-Group at {venue}: guaranteed individual spot without needing to buy a full private table.',
    spPillar3: 'Coordinated WhatsApp mini-group: meet fellow Single Pass guests ahead of the night with a dedicated arrival host.',
    spPillar4: 'Immediate human care: right after online checkout your Concierge reaches out via Email and WhatsApp for dietary preferences and welcome details.',
    spCardPt1Tpl: 'Admission from {arrival} at {venue}: 1 individual Single Pass spot for ages {age} ({detail}).',
    spCardPt2Tpl: 'Dedicated {age} social table or WhatsApp mini-group, kept separate from standard private tables.',
    spCardPt3: 'Right after purchase your personal Concierge contacts you via Email and WhatsApp for hosting, dietary notes and arrival coordination.',
    infoCtaWhatsapp: 'Check Availability via WhatsApp Concierge',
    infoPointConcierge: 'Direct assistance via WhatsApp (+39 351 912 7047) and Email (concierge@nightlifemilan.com) for real-time availability.',
  },
  es: {
    eyebrowDinner: 'Cena de Gala Servida · Mesa Privada Reservada',
    eyebrowBuffet: 'Fórmula Buffet Oficial y Fiesta',
    eyebrowCombo: 'Paquete Completo Cena + Mesa VIP Toda la Noche',
    eyebrowTable: 'Mesa VIP Privada Reservada',
    eyebrowTableKeep: 'Suplemento Mesa Reservada Post-Cena',
    eyebrowEntry: 'Entrada Individual Oficial',
    eyebrowKids: 'Tarifa Oficial Infantil en Mesa Familiar',
    eyebrowAddon: 'Suplemento Opcional Combinado',
    eyebrowSpecial: 'Fórmula Especial Oficial',
    eyebrowInfo: 'Consulta Concierge / Tarifa en Taquilla',
    unitPerson: 'por persona',
    unitMinGuestsTpl: 'por persona · mínimo {min} asistentes',
    unitPackage2: 'paquete completo para 2 personas',
    unitTableGuestsTpl: 'por mesa privada · hasta {guests} personas',
    unitTablePrivate: 'por mesa privada reservada',
    unitTableKeep: 'suplemento mesa reservada',
    unitKids: 'por niño (con al menos 1 adulto)',
    unitAddon: 'suplemento por persona',
    ptTimingTpl: 'Fecha, horario y dirección: acceso desde las {arrival} ({date}, horario {hours}) en {address}.',
    ptIncludedTableTpl: 'Qué incluye la mesa privada: espacio exclusivo hasta {guests} personas con acceso prioritario y botellas según tarifa oficial ({detail}).',
    ptIncludedTableKeepTpl: 'Qué incluye el suplemento de mesa: mantenimiento o reserva de mesa tras la medianoche con servicio de botellas ({detail}).',
    ptIncludedDinnerTpl: 'Qué incluye la cena: mesa privada reservada para tu pareja, familia o grupo con menú oficial y fiesta ({detail}).',
    ptIncludedBuffetTpl: 'Qué incluye el buffet: recorrido gastronómico de Nochevieja, brindis y acceso a la fiesta ({detail}).',
    ptIncludedEntryTpl: 'Qué incluye la entrada oficial: acceso individual garantizado con consumición o brindis según lista oficial ({detail}).',
    ptIncludedKidsTpl: 'Qué incluye la tarifa infantil: menú para niños y asiento en la misma mesa privada familiar ({detail}).',
    ptIncludedAddonTpl: 'Qué incluye el suplemento: servicio opcional combinado en el mismo pedido con el paquete principal ({detail}).',
    ptRulesStandardTpl: 'Acceso y vestimenta: selección de puerta del local ({age}) · código de vestimenta: {dress}.',
    ptRulesPinetaTpl: 'Norma estricta Under 30: exclusivo para asistentes de 18 a 29 años verificados en el pago y en puerta · vestimenta: {dress}.',
    ptRulesKidsTpl: 'Norma familiar: debe reservarse junto con al menos 1 plaza de Adulto del mismo local en el mismo pedido.',
    ptRulesAddonTpl: 'Norma de combinación: válido únicamente junto al paquete principal del mismo evento.',
    ptConcierge: 'Atención personal del Concierge: justo después del pago tu Concierge te escribe por Email (concierge@nightlifemilan.com) y WhatsApp (+39 351 912 7047) para ubicación de mesa, unir pedidos de amigos, lista de nombres, botellas y alergias.',
    spHeadingTpl: '¿Vienes solo o buscas mesa compartida {age}? Elige el Single Pass dedicado en {venue}',
    spSeparationTpl: 'Sección totalmente separada de las reservas privadas superiores: los paquetes Single Pass de {venue} están diseñados para quienes asisten solos (o con un amigo) y desean compartir mesa social o minigrupo con personas de {age}.',
    spPillar1Tpl: 'Franja de edad homogénea {age}: selección cuidada por el Concierge por edad e idiomas hablados.',
    spPillar2Tpl: 'Mesa Social o Minigrupo en {venue}: plaza individual garantizada sin pagar una mesa privada entera.',
    spPillar3: 'Minigrupo oficial de WhatsApp: presentación previa entre participantes Single Pass y punto de encuentro en puerta.',
    spPillar4: 'Seguimiento humano inmediato: tras tu compra online el Concierge te contacta por Email y WhatsApp para alérgenos y bienvenida.',
    spCardPt1Tpl: 'Acceso desde las {arrival} en {venue}: 1 plaza individual Single Pass franja {age} ({detail}).',
    spCardPt2Tpl: 'Mesa social o minigrupo WhatsApp {age}, separado de las mesas privadas tradicionales.',
    spCardPt3: 'Justo tras el pago tu Concierge te contacta por Email y WhatsApp para preferencias y coordinación.',
    infoCtaWhatsapp: 'Consultar Disponibilidad por WhatsApp Concierge',
    infoPointConcierge: 'Atención directa por WhatsApp (+39 351 912 7047) y Email (concierge@nightlifemilan.com) para confirmar disponibilidad.',
  },
  fr: {
    eyebrowDinner: 'Dîner de Gala Servi · Table Privée Réservée',
    eyebrowBuffet: 'Formule Buffet Officiel & Soirée',
    eyebrowCombo: 'Forfait Complet Dîner + Table VIP Toute la Nuit',
    eyebrowTable: 'Table VIP Privée Réservée',
    eyebrowTableKeep: 'Supplément Table Réservée Après-Dîner',
    eyebrowEntry: 'Billet Individuel Officiel',
    eyebrowKids: 'Tarif Officiel Enfant à la Table Familiale',
    eyebrowAddon: 'Option Complémentaire Associée',
    eyebrowSpecial: 'Formule Spéciale Officielle',
    eyebrowInfo: 'Demande Concierge / Tarif sur Place',
    unitPerson: 'par personne',
    unitMinGuestsTpl: 'par personne · minimum {min} convives',
    unitPackage2: 'forfait complet pour 2 convives',
    unitTableGuestsTpl: 'par table privée · jusqu’à {guests} convives',
    unitTablePrivate: 'par table privée réservée',
    unitTableKeep: 'supplément table réservée',
    unitKids: 'par enfant (avec au moins 1 adulte)',
    unitAddon: 'supplément par personne',
    ptTimingTpl: 'Date, horaire et adresse : accueil dès {arrival} ({date}, horaires {hours}) au {address}.',
    ptIncludedTableTpl: 'Ce qu’inclut la table privée : espace réservé jusqu’à {guests} convives avec entrée prioritaire et crédit bouteilles officiel ({detail}).',
    ptIncludedTableKeepTpl: 'Ce qu’inclut le supplément table : maintien ou réservation de table après minuit avec service bouteilles ({detail}).',
    ptIncludedDinnerTpl: 'Ce qu’inclut le dîner : table privée réservée pour votre couple, famille ou groupe avec menu officiel et soirée ({detail}).',
    ptIncludedBuffetTpl: 'Ce qu’inclut la formule buffet : buffet du Nouvel An, coupe de minuit et accès à la soirée ({detail}).',
    ptIncludedEntryTpl: 'Ce qu’inclut l’entrée officielle : accès individuel garanti avec boisson ou coupe prévue au tarif officiel ({detail}).',
    ptIncludedKidsTpl: 'Ce qu’inclut le tarif enfant : menu dédié et place assise à la table privée des parents ({detail}).',
    ptIncludedAddonTpl: 'Ce qu’inclut l’option : prestation facultative associée dans la même commande au forfait principal ({detail}).',
    ptRulesStandardTpl: 'Accès et tenue : sélection à l’entrée de l’établissement ({age}) · tenue demandée : {dress}.',
    ptRulesPinetaTpl: 'Règle stricte Under 30 : réservé exclusivement aux 18–29 ans vérifiés au paiement et à l’entrée · tenue : {dress}.',
    ptRulesKidsTpl: 'Règle famille : réservation conjointe obligatoire avec au moins 1 place Adulte du même lieu dans la même commande.',
    ptRulesAddonTpl: 'Règle d’association : valable uniquement en complément du forfait principal du même événement.',
    ptConcierge: 'Suivi personnel du Concierge : dès le paiement validé, votre Concierge vous contacte par Email (concierge@nightlifemilan.com) et WhatsApp (+39 351 912 7047) pour l’emplacement de table, regrouper les commandes d’amis, les noms, les bouteilles et les allergies.',
    spHeadingTpl: 'Vous venez seul ou cherchez une table partagée {age} ? Choisissez le Single Pass dédié chez {venue}',
    spSeparationTpl: 'Section entièrement séparée des réservations privées ci-dessus : les formules Single Pass chez {venue} sont conçues pour les convives solos souhaitant partager une table conviviale ou un mini-groupe de la tranche {age}.',
    spPillar1Tpl: 'Tranche d’âge homogène {age} : répartition soignée par le Concierge selon l’âge et les langues parlées.',
    spPillar2Tpl: 'Table Conviviale ou Mini-Groupe chez {venue} : place individuelle garantie sans devoir réserver une table entière.',
    spPillar3: 'Mini-groupe WhatsApp coordonné : prise de contact avant la soirée et accueil dédié à l’entrée.',
    spPillar4: 'Accompagnement humain immédiat : juste après l’achat, votre Concierge vous écrit par Email et WhatsApp pour vos préférences.',
    spCardPt1Tpl: 'Accueil dès {arrival} chez {venue} : 1 place individuelle Single Pass tranche {age} ({detail}).',
    spCardPt2Tpl: 'Table conviviale ou mini-groupe WhatsApp {age}, distinct des tables privées classiques.',
    spCardPt3: 'Dès l’achat, votre Concierge personnel vous contacte par Email et WhatsApp pour le placement et les allergies.',
    infoCtaWhatsapp: 'Vérifier la Disponibilité via WhatsApp Concierge',
    infoPointConcierge: 'Assistance directe par WhatsApp (+39 351 912 7047) et Email (concierge@nightlifemilan.com) pour confirmation immédiate.',
  },
  de: {
    eyebrowDinner: 'Serviertes Galadinner · Privater Reservierter Tisch',
    eyebrowBuffet: 'Offizielle Buffet- & Party-Formel',
    eyebrowCombo: 'Komplettpaket Dinner + Privater VIP-Tisch die Ganze Nacht',
    eyebrowTable: 'Privater Reservierter VIP-Tisch',
    eyebrowTableKeep: 'Tisch-Upgrade nach Mitternacht',
    eyebrowEntry: 'Offizielles Einzelticket',
    eyebrowKids: 'Offizieller Kindertarif am Familientisch',
    eyebrowAddon: 'Optionales Zusatzpaket',
    eyebrowSpecial: 'Offizielle Spezialformel',
    eyebrowInfo: 'Concierge-Anfrage / Abendkasse',
    unitPerson: 'pro Person',
    unitMinGuestsTpl: 'pro Person · mindestens {min} Gäste',
    unitPackage2: 'Komplettpaket für 2 Gäste',
    unitTableGuestsTpl: 'pro Privattisch · bis zu {guests} Gäste',
    unitTablePrivate: 'pro reserviertem Privattisch',
    unitTableKeep: 'Tisch-Upgrade',
    unitKids: 'pro Kind (mit mind. 1 Erwachsenen)',
    unitAddon: 'Zuschlag pro Person',
    ptTimingTpl: 'Datum, Einlass & Adresse: Einlass ab {arrival} ({date}, Veranstaltungszeit {hours}) in {address}.',
    ptIncludedTableTpl: 'Im Privattisch enthalten: exklusiver Tisch für bis zu {guests} Gäste mit Priority-Einlass und Flaschenservice laut Preisliste ({detail}).',
    ptIncludedTableKeepTpl: 'Im Tisch-Upgrade enthalten: Beibehaltung oder Reservierung des Tisches nach dem Dinner inklusive Flaschenservice ({detail}).',
    ptIncludedDinnerTpl: 'Im Galadinner enthalten: privater Tisch für Ihr Paar, Ihre Familie oder Gruppe inklusive Menü und Partyzugang ({detail}).',
    ptIncludedBuffetTpl: 'Im Buffetpaket enthalten: Silvesterbuffet, Mitternachtsanstoß und Zugang zur Clubparty ({detail}).',
    ptIncludedEntryTpl: 'Im Einzelticket enthalten: garantierter Eintritt inklusive Getränk/Anstoß gemäß offiziellem Tarif ({detail}).',
    ptIncludedKidsTpl: 'Im Kindertarif enthalten: eigenes Kindermenü und Sitzplatz am privaten Familientisch der Eltern ({detail}).',
    ptIncludedAddonTpl: 'Im Zusatzpaket enthalten: optionale Zusatzleistung in derselben Bestellung zum Hauptpaket ({detail}).',
    ptRulesStandardTpl: 'Einlass & Dresscode: Türselektion des Hauses ({age}) · Dresscode: {dress}.',
    ptRulesPinetaTpl: 'Verbindliche Under-30-Regel: ausschließlich für Gäste von 18 bis 29 Jahren (Prüfung bei Buchung und am Einlass) · Dresscode: {dress}.',
    ptRulesKidsTpl: 'Familienregel: nur gemeinsam mit mindestens 1 Erwachsenenticket desselben Hauses in derselben Bestellung buchbar.',
    ptRulesAddonTpl: 'Kombinationsregel: gültig in Verbindung mit dem Hauptpaket derselben Veranstaltung.',
    ptConcierge: 'Persönliche Concierge-Betreuung: direkt nach der Zahlung meldet sich Ihr Concierge per E-Mail (concierge@nightlifemilan.com) und WhatsApp (+39 351 912 7047) für Tischplatzierung, Zusammenlegung mit Freunden, Gästeliste, Flaschenwahl und Allergien.',
    spHeadingTpl: 'Allein unterwegs oder auf der Suche nach einem Shared Table {age}? Wählen Sie den Single Pass im {venue}',
    spSeparationTpl: 'Strikt getrennt von den privaten Buchungen oben: Die Single-Pass-Pakete im {venue} sind speziell für Alleinreisende (oder Duos) konzipiert, die einen Social Table oder eine Kleingruppe im Alter {age} teilen möchten.',
    spPillar1Tpl: 'Passende Altersgruppe {age}: vom Concierge nach Alter und gesprochenen Sprachen zusammengestellt.',
    spPillar2Tpl: 'Social Table oder Kleingruppe im {venue}: garantierter Einzelplatz ohne Mindestabnahme eines ganzen Tisches.',
    spPillar3: 'Koordinierte WhatsApp-Kleingruppe: Kennenlernen vor dem Abend und gemeinsamer Treffpunkt am Eingang.',
    spPillar4: 'Direkter persönlicher Kontakt: sofort nach der Online-Buchung schreibt Ihnen der Concierge per E-Mail und WhatsApp.',
    spCardPt1Tpl: 'Einlass ab {arrival} im {venue}: 1 Einzelplatz Single Pass Altersgruppe {age} ({detail}).',
    spCardPt2Tpl: 'Eigener Social Table oder WhatsApp-Kleingruppe {age}, getrennt von privaten Gruppentischen.',
    spCardPt3: 'Direkt nach dem Kauf kontaktiert Sie Ihr Concierge per E-Mail und WhatsApp für Platzierung und Menüwünsche.',
    infoCtaWhatsapp: 'Verfügbarkeit per WhatsApp Concierge prüfen',
    infoPointConcierge: 'Direkte Betreuung per WhatsApp (+39 351 912 7047) und E-Mail (concierge@nightlifemilan.com) zur Verfügbarkeitsprüfung.',
  },
  pt: {
    eyebrowDinner: 'Ceia de Gala Servida · Mesa Privada Reservada',
    eyebrowBuffet: 'Fórmula Buffet Oficial e Festa',
    eyebrowCombo: 'Pacote Completo Ceia + Mesa VIP a Noite Toda',
    eyebrowTable: 'Mesa VIP Privada Reservada',
    eyebrowTableKeep: 'Suplemento de Mesa Reservada Pós-Ceia',
    eyebrowEntry: 'Ingresso Individual Oficial',
    eyebrowKids: 'Tarifa Oficial Infantil na Mesa da Família',
    eyebrowAddon: 'Suplemento Opcional Combinado',
    eyebrowSpecial: 'Fórmula Especial Oficial',
    eyebrowInfo: 'Consulta Concierge / Tarifa no Local',
    unitPerson: 'por pessoa',
    unitMinGuestsTpl: 'por pessoa · mínimo {min} convidados',
    unitPackage2: 'pacote completo para 2 pessoas',
    unitTableGuestsTpl: 'por mesa privada · até {guests} pessoas',
    unitTablePrivate: 'por mesa privada reservada',
    unitTableKeep: 'suplemento de mesa reservada',
    unitKids: 'por criança (com pelo menos 1 adulto)',
    unitAddon: 'suplemento por pessoa',
    ptTimingTpl: 'Data, horário e local: entrada a partir das {arrival} ({date}, horário {hours}) em {address}.',
    ptIncludedTableTpl: 'O que inclui a mesa privada: espaço exclusivo até {guests} convidados com entrada prioritária e garrafas da lista oficial ({detail}).',
    ptIncludedTableKeepTpl: 'O que inclui o suplemento de mesa: manutenção ou reserva da mesa após a meia-noite com serviço de garrafas ({detail}).',
    ptIncludedDinnerTpl: 'O que inclui a ceia: mesa privada reservada para o seu casal, família ou grupo com menu oficial e festa ({detail}).',
    ptIncludedBuffetTpl: 'O que inclui o buffet: buffet de Réveillon, brinde e acesso à festa ({detail}).',
    ptIncludedEntryTpl: 'O que inclui o ingresso oficial: acesso individual garantido com bebida ou brinde conforme tabela oficial ({detail}).',
    ptIncludedKidsTpl: 'O que inclui a tarifa infantil: menu infantil dedicado e lugar na mesa privada da família ({detail}).',
    ptIncludedAddonTpl: 'O que inclui o suplemento: serviço opcional combinado no mesmo pedido com o pacote principal ({detail}).',
    ptRulesStandardTpl: 'Acesso e traje: seleção na porta da casa ({age}) · traje exigido: {dress}.',
    ptRulesPinetaTpl: 'Regra rigorosa Under 30: exclusivo para convidados de 18 a 29 anos verificados no checkout e na entrada · traje: {dress}.',
    ptRulesKidsTpl: 'Regra familiar: reserva obrigatória junto com pelo menos 1 lugar Adulto do mesmo local no mesmo pedido.',
    ptRulesAddonTpl: 'Regra de combinação: válido em conjunto com o pacote base principal do mesmo evento.',
    ptConcierge: 'Acompanhamento pessoal do Concierge: logo após o pagamento o seu Concierge entra em contacto por Email (concierge@nightlifemilan.com) e WhatsApp (+39 351 912 7047) para posição da mesa, juntar pedidos de amigos, nomes, garrafas e alergias.',
    spHeadingTpl: 'Vem sozinho ou procura mesa partilhada {age}? Escolha o Single Pass dedicado no {venue}',
    spSeparationTpl: 'Secção totalmente separada das reservas privadas acima: os pacotes Single Pass do {venue} foram criados para quem vem sozinho (ou a dois) e quer partilhar mesa social ou minigrupo na faixa {age}.',
    spPillar1Tpl: 'Faixa etária homogénea {age}: curadoria do Concierge por idade e idiomas falados.',
    spPillar2Tpl: 'Mesa Social ou Minigrupo no {venue}: lugar individual garantido sem precisar fechar uma mesa inteira.',
    spPillar3: 'Minigrupo WhatsApp coordenado: apresentação prévia entre participantes Single Pass e ponto de encontro na entrada.',
    spPillar4: 'Atendimento humano imediato: após o pedido online o Concierge fala consigo por Email e WhatsApp.',
    spCardPt1Tpl: 'Entrada desde {arrival} no {venue}: 1 lugar individual Single Pass faixa {age} ({detail}).',
    spCardPt2Tpl: 'Mesa social ou minigrupo WhatsApp {age}, separado das mesas privadas tradicionais.',
    spCardPt3: 'Logo após a compra o Concierge pessoal contacta-o por Email e WhatsApp para alergias e receção.',
    infoCtaWhatsapp: 'Consultar Disponibilidade no WhatsApp Concierge',
    infoPointConcierge: 'Assistência direta por WhatsApp (+39 351 912 7047) e Email (concierge@nightlifemilan.com).',
  },
  nl: {
    eyebrowDinner: 'Geserveerd Galadiner · Privé Gereserveerde Tafel',
    eyebrowBuffet: 'Officiële Buffet- & Feestformule',
    eyebrowCombo: 'Compleet Pakket Diner + Privé VIP-Tafel de Hele Nacht',
    eyebrowTable: 'Privé Gereserveerde VIP-Tafel',
    eyebrowTableKeep: 'Tafel-Upgrade na Middernacht',
    eyebrowEntry: 'Officieel Individueel Ticket',
    eyebrowKids: 'Officieel Kindertarief aan de Familietafel',
    eyebrowAddon: 'Optionele Gekoppelde Extra',
    eyebrowSpecial: 'Officiële Speciale Formule',
    eyebrowInfo: 'Concierge-Aanvraag / Tarief ter Plaatse',
    unitPerson: 'per persoon',
    unitMinGuestsTpl: 'per persoon · minimaal {min} gasten',
    unitPackage2: 'compleet pakket voor 2 gasten',
    unitTableGuestsTpl: 'per privétafel · tot {guests} gasten',
    unitTablePrivate: 'per gereserveerde privétafel',
    unitTableKeep: 'tafel-upgrade',
    unitKids: 'per kind (met min. 1 volwassene)',
    unitAddon: 'toeslag per persoon',
    ptTimingTpl: 'Datum, tijd & locatie: toegang vanaf {arrival} ({date}, tijden {hours}) op {address}.',
    ptIncludedTableTpl: 'Inbegrepen bij de privétafel: exclusieve tafel tot {guests} gasten met prioritaire toegang en flessenservice volgens prijslijst ({detail}).',
    ptIncludedTableKeepTpl: 'Inbegrepen bij de tafel-upgrade: behoud of reservering van uw tafel na middernacht met flessenservice ({detail}).',
    ptIncludedDinnerTpl: 'Inbegrepen bij het diner: eigen gereserveerde tafel voor uw koppel, gezin of groep inclusief menu en feest ({detail}).',
    ptIncludedBuffetTpl: 'Inbegrepen bij het buffet: oudejaarsbuffet, toast en toegang tot het feest ({detail}).',
    ptIncludedEntryTpl: 'Inbegrepen bij het ticket: gegarandeerde individuele toegang met drankje/toast volgens officieel tarief ({detail}).',
    ptIncludedKidsTpl: 'Inbegrepen bij het kindertarief: kindermenu en zitplaats aan de privétafel van het gezin ({detail}).',
    ptIncludedAddonTpl: 'Inbegrepen bij de extra optie: optionele service gekoppeld aan het hoofdpakket in dezelfde bestelling ({detail}).',
    ptRulesStandardTpl: 'Toegang & dresscode: deurselectie van de locatie ({age}) · kledingvoorschrift: {dress}.',
    ptRulesPinetaTpl: 'Strikte Under-30-regel: uitsluitend voor gasten van 18 t/m 29 jaar gecontroleerd bij betaling en aan de deur · dresscode: {dress}.',
    ptRulesKidsTpl: 'Gezinsregel: alleen te boeken samen met minstens 1 volwassenenplaats van dezelfde locatie in dezelfde bestelling.',
    ptRulesAddonTpl: 'Combinatieregel: geldig in combinatie met het hoofdpakket van hetzelfde evenement.',
    ptConcierge: 'Persoonlijke Concierge-opvolging: direct na betaling neemt uw Concierge contact op via e-mail (concierge@nightlifemilan.com) en WhatsApp (+39 351 912 7047) voor tafelpositie, koppelen van vrienden, gastenlijst, flessen en dieetwensen.',
    spHeadingTpl: 'Komt u alleen of zoekt u een gedeelde tafel {age}? Kies de aparte Single Pass bij {venue}',
    spSeparationTpl: 'Volledig gescheiden van de privéboekingen hierboven: Single Pass-pakketten bij {venue} zijn speciaal ontworpen voor sologasten die een social table of minigroep in de leeftijd {age} willen delen.',
    spPillar1Tpl: 'Leeftijdsgroep {age}: zorgvuldig samengesteld door de Concierge op leeftijd en gesproken talen.',
    spPillar2Tpl: 'Social Table of Minigroep bij {venue}: gegarandeerde individuele plek zonder een volledige tafel af te nemen.',
    spPillar3: 'Gecoördineerde WhatsApp-minigroep: vooraf kennismaken en een vast ontmoetingspunt bij binnenkomst.',
    spPillar4: 'Direct menselijk contact: meteen na uw online bestelling bericht de Concierge u via e-mail en WhatsApp.',
    spCardPt1Tpl: 'Toegang vanaf {arrival} bij {venue}: 1 individuele Single Pass-plek leeftijdsgroep {age} ({detail}).',
    spCardPt2Tpl: 'Eigen social table of WhatsApp-minigroep {age}, los van standaard privétafels.',
    spCardPt3: 'Direct na aankoop neemt uw Concierge contact op via e-mail en WhatsApp voor plaatsing en allergieën.',
    infoCtaWhatsapp: 'Beschikbaarheid vragen via WhatsApp Concierge',
    infoPointConcierge: 'Directe hulp via WhatsApp (+39 351 912 7047) en e-mail (concierge@nightlifemilan.com).',
  },
  pl: {
    eyebrowDinner: 'Serwowana Kolacja Galowa · Prywatny Stolik',
    eyebrowBuffet: 'Oficjalny Bufet Sylwestrowy i Impreza',
    eyebrowCombo: 'Pakiet Całonocny Kolacja + Prywatny Stolik VIP',
    eyebrowTable: 'Prywatny Zarezerwowany Stolik VIP',
    eyebrowTableKeep: 'Dopłata do Utrzymania Stolika po Północy',
    eyebrowEntry: 'Oficjalny Bilet Indywidualny',
    eyebrowKids: 'Oficjalna Stawka Dziecięca przy Stoliku Rodzinnym',
    eyebrowAddon: 'Opcjonalny Dodatek do Pakietu',
    eyebrowSpecial: 'Oficjalna Formuła Specjalna',
    eyebrowInfo: 'Zapytanie Concierge / Pula na Miejscu',
    unitPerson: 'za osobę',
    unitMinGuestsTpl: 'za osobę · minimum {min} gości',
    unitPackage2: 'pełny pakiet dla 2 osób',
    unitTableGuestsTpl: 'za prywatny stolik · do {guests} gości',
    unitTablePrivate: 'za prywatny stolik',
    unitTableKeep: 'dopłata za stolik',
    unitKids: 'za dziecko (z min. 1 dorosłym)',
    unitAddon: 'dodatek za osobę',
    ptTimingTpl: 'Data, godzina i adres: wejście od {arrival} ({date}, godziny {hours}) pod adresem {address}.',
    ptIncludedTableTpl: 'Co obejmuje prywatny stolik: wyłączny stolik do {guests} osób z wejściem priorytetowym i serwisem butelkowym wg cennika ({detail}).',
    ptIncludedTableKeepTpl: 'Co obejmuje dopłata do stolika: zachowanie lub rezerwacja stolika po kolacji z serwisem butelkowym ({detail}).',
    ptIncludedDinnerTpl: 'Co obejmuje kolacja: prywatny stolik dla pary, rodziny lub grupy z pełnym menu i zabawą klubową ({detail}).',
    ptIncludedBuffetTpl: 'Co obejmuje bufet: bufet sylwestrowy, toast noworoczny i wstęp na imprezę ({detail}).',
    ptIncludedEntryTpl: 'Co obejmuje bilet oficjalny: gwarantowane wejście indywidualne z drinkiem/toastem wg oficjalnej taryfy ({detail}).',
    ptIncludedKidsTpl: 'Co obejmuje bilet dziecięcy: menu dla dzieci i miejsce przy prywatnym stoliku rodzinnym ({detail}).',
    ptIncludedAddonTpl: 'Co obejmuje dodatek: usługa opcjonalna zamawiana łącznie z pakietem głównym ({detail}).',
    ptRulesStandardTpl: 'Selekcja i ubiór: zasady wejścia lokalu ({age}) · wymagany strój: {dress}.',
    ptRulesPinetaTpl: 'Ścisła zasada Under 30: wyłącznie dla osób w wieku 18–29 lat weryfikowanych przy zakupie i na wejściu · strój: {dress}.',
    ptRulesKidsTpl: 'Zasada rodzinna: rezerwacja wyłącznie razem z co najmniej 1 miejscem dla Dorosłego w tym samym zamówieniu.',
    ptRulesAddonTpl: 'Zasada łączenia: ważne wyłącznie w połączeniu z pakietem głównym tego samego wydarzenia.',
    ptConcierge: 'Osobista opieka Concierge: tuż po płatności Twój Concierge kontaktuje się przez e-mail (concierge@nightlifemilan.com) i WhatsApp (+39 351 912 7047) w sprawie lokalizacji stolika, łączenia zamówień znajomych, listy gości, butelek i alergii.',
    spHeadingTpl: 'Idziesz solo lub szukasz wspólnego stolika {age}? Wybierz osobny Single Pass w {venue}',
    spSeparationTpl: 'Sekcja całkowicie oddzielona od prywatnych rezerwacji powyżej: pakiety Single Pass w {venue} są stworzone dla singli chcących dzielić stolik social lub minigrupę w przedziale wieku {age}.',
    spPillar1Tpl: 'Spójna grupa wiekowa {age}: dobór przez Concierge pod kątem wieku i języków.',
    spPillar2Tpl: 'Stolik Social lub Minigrupa w {venue}: gwarantowane pojedyncze miejsce bez wykupywania całego stolika.',
    spPillar3: 'Koordynowana minigrupa WhatsApp: wcześniejsze poznanie uczestników i wspólne wejście.',
    spPillar4: 'Natychmiastowy kontakt: zaraz po zamówieniu Concierge pisze na e-mail i WhatsApp.',
    spCardPt1Tpl: 'Wejście od {arrival} w {venue}: 1 indywidualne miejsce Single Pass grupa {age} ({detail}).',
    spCardPt2Tpl: 'Dedykowany stolik social lub minigrupa WhatsApp {age}, oddzielnie od stolików prywatnych.',
    spCardPt3: 'Zaraz po zakupie osobisty Concierge kontaktuje się przez e-mail i WhatsApp.',
    infoCtaWhatsapp: 'Zapytaj o Dostępność na WhatsApp Concierge',
    infoPointConcierge: 'Bezpośrednia pomoc na WhatsApp (+39 351 912 7047) oraz e-mail (concierge@nightlifemilan.com).',
  },
  ro: {
    eyebrowDinner: 'Cină Festivă Servită · Masă Privată Rezervată',
    eyebrowBuffet: 'Formulă Bufet Oficial și Petrecere',
    eyebrowCombo: 'Pachet Complet Cină + Masă VIP Toată Noaptea',
    eyebrowTable: 'Masă VIP Privată Rezervată',
    eyebrowTableKeep: 'Supliment Păstrare Masă După Cină',
    eyebrowEntry: 'Bilet Individual Oficial',
    eyebrowKids: 'Tarif Oficial Copii la Masa Familiei',
    eyebrowAddon: 'Opțiune Suplimentară Asociată',
    eyebrowSpecial: 'Formulă Specială Oficială',
    eyebrowInfo: 'Solicitare Concierge / Tarif la Intrare',
    unitPerson: 'de persoană',
    unitMinGuestsTpl: 'de persoană · minimum {min} invitați',
    unitPackage2: 'pachet complet pentru 2 persoane',
    unitTableGuestsTpl: 'pe masă privată · până la {guests} invitați',
    unitTablePrivate: 'pe masă privată rezervată',
    unitTableKeep: 'supliment masă rezervată',
    unitKids: 'pentru copil (cu min. 1 adult)',
    unitAddon: 'supliment de persoană',
    ptTimingTpl: 'Data, ora și adresa: acces de la {arrival} ({date}, program {hours}) la {address}.',
    ptIncludedTableTpl: 'Ce include masa privată: masă exclusivă până la {guests} invitați cu intrare prioritară și serviciu de sticle conform listei oficiale ({detail}).',
    ptIncludedTableKeepTpl: 'Ce include suplimentul de masă: păstrarea sau rezervarea mesei după miezul nopții cu serviciu de sticle ({detail}).',
    ptIncludedDinnerTpl: 'Ce include cina: masă privată rezervată pentru cuplu, familie sau grup cu meniu oficial și petrecere ({detail}).',
    ptIncludedBuffetTpl: 'Ce include bufetul: bufet de Revelion, toast la miezul nopții și acces la petrecere ({detail}).',
    ptIncludedEntryTpl: 'Ce include biletul oficial: acces individual garantat cu băutură/toast conform tarifului oficial ({detail}).',
    ptIncludedKidsTpl: 'Ce include tariful pentru copii: meniu dedicat și loc la masa privată a familiei ({detail}).',
    ptIncludedAddonTpl: 'Ce include opțiunea: serviciu opțional adăugat în aceeași comandă cu pachetul principal ({detail}).',
    ptRulesStandardTpl: 'Acces și ținută: selecție la intrare ({age}) · ținută solicitată: {dress}.',
    ptRulesPinetaTpl: 'Regulă strictă Under 30: exclusiv pentru invitați între 18 și 29 de ani verificați la plată și la intrare · ținută: {dress}.',
    ptRulesKidsTpl: 'Regulă familie: se rezervă obligatoriu împreună cu cel puțin 1 loc Adult la același local în aceeași comandă.',
    ptRulesAddonTpl: 'Regulă asociere: valabil împreună cu pachetul de bază al aceluiași eveniment.',
    ptConcierge: 'Asistență personală Concierge: imediat după plată Concierge-ul te contactează pe Email (concierge@nightlifemilan.com) și WhatsApp (+39 351 912 7047) pentru poziția mesei, unirea comenzilor prietenilor, lista nominală, sticle și alergii.',
    spHeadingTpl: 'Participi singur sau cauți o masă comună {age}? Alege Single Pass dedicat la {venue}',
    spSeparationTpl: 'Secțiune complet separată de rezervările private de mai sus: pachetele Single Pass la {venue} sunt create special pentru cei care vin singuri și doresc o masă socială sau minigrup în categoria {age}.',
    spPillar1Tpl: 'Categorie de vârstă {age}: selecție realizată de Concierge după vârstă și limbi vorbite.',
    spPillar2Tpl: 'Masă Socială sau Minigrup la {venue}: loc individual garantat fără a plăti o masă întreagă.',
    spPillar3: 'Minigrup WhatsApp coordonat: cunoaștere înainte de seară și punct de întâlnire la intrare.',
    spPillar4: 'Contact uman imediat: imediat după comandă Concierge-ul îți scrie pe Email și WhatsApp.',
    spCardPt1Tpl: 'Acces de la {arrival} la {venue}: 1 loc individual Single Pass categoria {age} ({detail}).',
    spCardPt2Tpl: 'Masă socială sau minigrup WhatsApp {age}, separat de mesele private standard.',
    spCardPt3: 'Imediat după achiziție Concierge-ul personal te contactează pe Email și WhatsApp.',
    infoCtaWhatsapp: 'Verifică Disponibilitatea pe WhatsApp Concierge',
    infoPointConcierge: 'Asistență directă pe WhatsApp (+39 351 912 7047) și Email (concierge@nightlifemilan.com).',
  },
  ru: {
    eyebrowDinner: 'Гала-ужин за Приватным Столом',
    eyebrowBuffet: 'Официальный Фуршет и Вечеринка',
    eyebrowCombo: 'Полный Пакет: Ужин + Приватный VIP-Стол на Всю Ночь',
    eyebrowTable: 'Приватный VIP-Стол',
    eyebrowTableKeep: 'Продление / Резерв Стола После Полуночи',
    eyebrowEntry: 'Официальный Индивидуальный Билет',
    eyebrowKids: 'Официальный Детский Тариф за Семейным Столом',
    eyebrowAddon: 'Дополнительная Опция к Пакету',
    eyebrowSpecial: 'Официальная Специальная Формула',
    eyebrowInfo: 'Запрос Консьержу / Тариф на Месте',
    unitPerson: 'за человека',
    unitMinGuestsTpl: 'за человека · минимум {min} гостей',
    unitPackage2: 'полный пакет на 2 персоны',
    unitTableGuestsTpl: 'за приватный стол · до {guests} гостей',
    unitTablePrivate: 'за приватный стол',
    unitTableKeep: 'доплата за резерв стола',
    unitKids: 'за ребёнка (минимум с 1 взрослым)',
    unitAddon: 'доплата за человека',
    ptTimingTpl: 'Дата, время и адрес: вход с {arrival} ({date}, часы {hours}) по адресу {address}.',
    ptIncludedTableTpl: 'Что включает приватный стол: отдельный стол до {guests} гостей, приоритетный вход и депозит на бутылки по официальному прайсу ({detail}).',
    ptIncludedTableKeepTpl: 'Что включает опция стола: сохранение или резерв стола после ужина с бутылочным сервисом ({detail}).',
    ptIncludedDinnerTpl: 'Что включает ужин: приватный стол для вашей пары, семьи или компании, праздничное меню и вечеринка ({detail}).',
    ptIncludedBuffetTpl: 'Что включает фуршет: новогодний фуршет, бокал на полночь и доступ на вечеринку ({detail}).',
    ptIncludedEntryTpl: 'Что включает билет: гарантированный индивидуальный вход с напитком/тостом по официальному тарифу ({detail}).',
    ptIncludedKidsTpl: 'Что включает детский тариф: детское меню и место за приватным столом родителей ({detail}).',
    ptIncludedAddonTpl: 'Что включает опция: дополнительная услуга в одном заказе с основным пакетом ({detail}).',
    ptRulesStandardTpl: 'Фейсконтроль и дресс-код: правила входа площадки ({age}) · дресс-код: {dress}.',
    ptRulesPinetaTpl: 'Строгое правило Under 30: только для гостей 18–29 лет с проверкой при оплате и на входе · дресс-код: {dress}.',
    ptRulesKidsTpl: 'Семейное правило: оформляется только вместе минимум с 1 взрослым местом этого же заведения в одном заказе.',
    ptRulesAddonTpl: 'Правило сочетания: действует только вместе с основным пакетом данного события.',
    ptConcierge: 'Личное сопровождение консьержа: сразу после оплаты консьерж свяжется с вами по Email (concierge@nightlifemilan.com) и WhatsApp (+39 351 912 7047) для выбора расположения стола, объединения заказов друзей, списка имён, бутылок и учёта аллергий.',
    spHeadingTpl: 'Идёте один или ищете общий стол {age}? Выберите отдельный Single Pass в {venue}',
    spSeparationTpl: 'Секция полностью отделена от приватных бронирований выше: пакеты Single Pass в {venue} созданы специально для соло-гостей, желающих разделить общий стол или мини-группу возраста {age}.',
    spPillar1Tpl: 'Единая возрастная группа {age}: подбор консьержем по возрасту и языкам общения.',
    spPillar2Tpl: 'Social-стол или мини-группа в {venue}: гарантированное индивидуальное место без выкупа целого стола.',
    spPillar3: 'Координируемая мини-группа WhatsApp: знакомство до вечера и общая встреча у входа.',
    spPillar4: 'Мгновенная связь с консьержем: сразу после заказа консьерж напишет вам на Email и в WhatsApp.',
    spCardPt1Tpl: 'Вход с {arrival} в {venue}: 1 индивидуальное место Single Pass категории {age} ({detail}).',
    spCardPt2Tpl: 'Отдельный social-стол или мини-группа WhatsApp {age}, не смешивается с приватными столами.',
    spCardPt3: 'Сразу после покупки личный консьерж свяжется с вами по Email и WhatsApp.',
    infoCtaWhatsapp: 'Уточнить Наличие у Консьержа в WhatsApp',
    infoPointConcierge: 'Прямая связь в WhatsApp (+39 351 912 7047) и по Email (concierge@nightlifemilan.com).',
  },
  uk: {
    eyebrowDinner: 'Сервірована Гала-Вечеря · Приватний Стіл',
    eyebrowBuffet: 'Офіційний Фуршет та Вечірка',
    eyebrowCombo: 'Повний Пакет: Вечеря + Приватний VIP-Стіл на Всю Ніч',
    eyebrowTable: 'Приватний Заброньований VIP-Стіл',
    eyebrowTableKeep: 'Збереження / Резерв Столу Після Півночі',
    eyebrowEntry: 'Офіційний Індивідуальний Квиток',
    eyebrowKids: 'Офіційний Дитячий Тариф за Сімейним Столом',
    eyebrowAddon: 'Додаткова Опція до Пакета',
    eyebrowSpecial: 'Офіційна Спеціальна Формула',
    eyebrowInfo: 'Запит Консьєржу / Тариф на Місці',
    unitPerson: 'за особу',
    unitMinGuestsTpl: 'за особу · мінімум {min} гостей',
    unitPackage2: 'повний пакет на 2 особи',
    unitTableGuestsTpl: 'за приватний стіл · до {guests} гостей',
    unitTablePrivate: 'за приватний стіл',
    unitTableKeep: 'доплата за резерв столу',
    unitKids: 'за дитину (мінімум з 1 дорослим)',
    unitAddon: 'доплата за особу',
    ptTimingTpl: 'Дата, час та адреса: вхід з {arrival} ({date}, години {hours}) за адресою {address}.',
    ptIncludedTableTpl: 'Що включає приватний стіл: окремий стіл до {guests} гостей, пріоритетний вхід та замовлення пляшок за офіційним прайсом ({detail}).',
    ptIncludedTableKeepTpl: 'Що включає опція столу: збереження або резерв столу після вечері з сервісом пляшок ({detail}).',
    ptIncludedDinnerTpl: 'Що включає вечеря: приватний стіл для вашої пари, родини чи компанії з меню та вечіркою ({detail}).',
    ptIncludedBuffetTpl: 'Що включає фуршет: новорічний фуршет, келих опівночі та доступ на вечірку ({detail}).',
    ptIncludedEntryTpl: 'Що включає квиток: гарантований індивідуальний вхід із напоєм/тостом за офіційним тарифом ({detail}).',
    ptIncludedKidsTpl: 'Що включає дитячий тариф: дитяче меню та місце за приватним столом батьків ({detail}).',
    ptIncludedAddonTpl: 'Що включає опція: додаткова послуга в одному замовленні з основним пакетом ({detail}).',
    ptRulesStandardTpl: 'Правила входу та дрескод: селекція закладу ({age}) · дрескод: {dress}.',
    ptRulesPinetaTpl: 'Суворе правило Under 30: виключно для гостей 18–29 років із перевіркою при оплаті та на вході · дрескод: {dress}.',
    ptRulesKidsTpl: 'Сімейне правило: бронюється лише разом щонайменше з 1 дорослим місцем цього ж закладу в одному замовленні.',
    ptRulesAddonTpl: 'Правило поєднання: діє лише разом з основним пакетом цієї події.',
    ptConcierge: 'Особистий супровід консьєржа: одразу після оплати консьєрж зв’яжеться з вами по Email (concierge@nightlifemilan.com) та у WhatsApp (+39 351 912 7047) щодо розташування столу, об’єднання замовлень друзів, списку імен, пляшок та алергій.',
    spHeadingTpl: 'Йдете самі чи шукаєте спільний стіл {age}? Оберіть окремий Single Pass у {venue}',
    spSeparationTpl: 'Секція повністю відокремлена від приватних бронювань вище: пакети Single Pass у {venue} створені для соло-гостей вікової категорії {age}.',
    spPillar1Tpl: 'Вікова група {age}: підбір консьєржем за віком та мовами спілкування.',
    spPillar2Tpl: 'Social-стіл або міні-група у {venue}: гарантоване індивідуальне місце без викупу цілого столу.',
    spPillar3: 'Координована міні-група WhatsApp: знайомство до початку вечора та спільна зустріч біля входу.',
    spPillar4: 'Миттєвий зв’язок: одразу після замовлення консьєрж напише вам на Email та у WhatsApp.',
    spCardPt1Tpl: 'Вхід з {arrival} у {venue}: 1 індивідуальне місце Single Pass категорії {age} ({detail}).',
    spCardPt2Tpl: 'Окремий social-стіл або міні-група WhatsApp {age}, відокремлено від приватних столів.',
    spCardPt3: 'Одразу після покупки особистий консьєрж зв’яжеться з вами по Email та у WhatsApp.',
    infoCtaWhatsapp: 'Уточнити Наявність у Консьєржа в WhatsApp',
    infoPointConcierge: 'Пряма підтримка у WhatsApp (+39 351 912 7047) та по Email (concierge@nightlifemilan.com).',
  },
  tr: {
    eyebrowDinner: 'Servisli Gala Yemeği · Özel Rezerve Masa',
    eyebrowBuffet: 'Resmi Açık Büfe ve Parti Paketi',
    eyebrowCombo: 'Tüm Gece Gala Yemeği + Özel VIP Masa Paketi',
    eyebrowTable: 'Özel Rezerve VIP Masa',
    eyebrowTableKeep: 'Yemek Sonrası Rezerve Masa Ek Paketi',
    eyebrowEntry: 'Resmi Bireysel Giriş Bileti',
    eyebrowKids: 'Aile Masasında Resmi Çocuk Tarifesi',
    eyebrowAddon: 'Ana Pakete Bağlı Ek Seçenek',
    eyebrowSpecial: 'Resmi Özel Program',
    eyebrowInfo: 'Concierge Talebi / Kapıda Tarife',
    unitPerson: 'kişi başı',
    unitMinGuestsTpl: 'kişi başı · en az {min} misafir',
    unitPackage2: '2 kişilik tam paket',
    unitTableGuestsTpl: 'özel masa başı · en fazla {guests} misafir',
    unitTablePrivate: 'özel rezerve masa başı',
    unitTableKeep: 'rezerve masa ek paketi',
    unitKids: 'çocuk başı (en az 1 yetişkin ile)',
    unitAddon: 'kişi başı ek hizmet',
    ptTimingTpl: 'Tarih, saat ve adres: {address} adresinde saat {arrival} itibarıyla giriş ({date}, etkinlik saatleri {hours}).',
    ptIncludedTableTpl: 'Özel masaya dahil olanlar: {guests} kişiye kadar özel masa, öncelikli giriş ve resmi şişe servisi ({detail}).',
    ptIncludedTableKeepTpl: 'Masa ek paketine dahil olanlar: gece yarısı sonrası masanın korunması veya rezervi ve şişe servisi ({detail}).',
    ptIncludedDinnerTpl: 'Gala yemeğine dahil olanlar: çiftiniz, aileniz veya grubunuz için özel masa, resmi menü ve parti erişimi ({detail}).',
    ptIncludedBuffetTpl: 'Açık büfeye dahil olanlar: yılbaşı büfesi, gece yarısı kadehi ve kulüp partisi ({detail}).',
    ptIncludedEntryTpl: 'Resmi bilete dahil olanlar: resmi tarifeye göre içecek/kutlama kadehi dahil garantili bireysel giriş ({detail}).',
    ptIncludedKidsTpl: 'Çocuk tarifesine dahil olanlar: çocuk menüsü ve ebeveynlerin özel aile masasında koltuk ({detail}).',
    ptIncludedAddonTpl: 'Ek pakete dahil olanlar: aynı siparişte ana paketle birlikte alınan isteğe bağlı hizmet ({detail}).',
    ptRulesStandardTpl: 'Giriş ve kıyafet kuralı: mekan kapı seçimi ({age}) · kıyafet kuralı: {dress}.',
    ptRulesPinetaTpl: 'Kesin Under 30 kuralı: yalnızca ödeme ve kapıda doğrulanan 18–29 yaş arası misafirler içindir · kıyafet: {dress}.',
    ptRulesKidsTpl: 'Aile eşlik kuralı: aynı siparişte aynı mekan için en az 1 Yetişkin bileti ile birlikte alınmalıdır.',
    ptRulesAddonTpl: 'Eşleştirme kuralı: aynı etkinliğin ana paketi ile birlikte geçerlidir.',
    ptConcierge: 'Kişisel Concierge takibi: ödemenin hemen ardından Concierge ekibimiz masa konumu, arkadaş siparişlerini birleştirme, isim listesi, şişe seçimi ve alerji notları için E-posta (concierge@nightlifemilan.com) ve WhatsApp (+39 351 912 7047) üzerinden size ulaşır.',
    spHeadingTpl: 'Tek başınıza mı katılıyorsunuz veya {age} paylaşımlı masa mı arıyorsunuz? {venue} için özel Single Pass seçin',
    spSeparationTpl: 'Yukarıdaki özel rezervasyonlardan tamamen ayrıdır: {venue} Single Pass paketleri, {age} yaş grubundaki yaşıtlarıyla sosyal masa veya mini grup paylaşmak isteyen bireysel katılımcılar için tasarlanmıştır.',
    spPillar1Tpl: '{age} yaş uyumu: yaş grubu ve konuşulan dillere göre Concierge tarafından özenle eşleştirilir.',
    spPillar2Tpl: '{venue} bünyesinde Sosyal Masa veya Mini Grup: tam masa kapatmaya gerek kalmadan garantili bireysel yer.',
    spPillar3: 'Koordineli WhatsApp mini grubu: gece öncesinde tanışma ve kapıda ortak buluşma noktası.',
    spPillar4: 'Anında kişisel iletişim: online siparişten hemen sonra Concierge size E-posta ve WhatsApp ile yazar.',
    spCardPt1Tpl: '{venue} mekanında saat {arrival} giriş: {age} grubu 1 bireysel Single Pass yeri ({detail}).',
    spCardPt2Tpl: 'Özel masalardan ayrı tutulan {age} sosyal masa veya WhatsApp mini grubu.',
    spCardPt3: 'Satın alma sonrası kişisel Concierge E-posta ve WhatsApp üzerinden hemen sizinle iletişime geçer.',
    infoCtaWhatsapp: 'WhatsApp Concierge ile Müsaitlik Sorun',
    infoPointConcierge: 'WhatsApp (+39 351 912 7047) ve E-posta (concierge@nightlifemilan.com) üzerinden anlık destek.',
  },
  ar: {
    eyebrowDinner: 'عشاء غالا مُقدَّم على طاولة خاصة محجوزة',
    eyebrowBuffet: 'باقة البوفيه الرسمي والسهرة',
    eyebrowCombo: 'باقة متكاملة: عشاء غالا + طاولة VIP خاصة طوال الليل',
    eyebrowTable: 'طاولة VIP خاصة محجوزة',
    eyebrowTableKeep: 'إضافة الاحتفاظ بالطاولة بعد العشاء',
    eyebrowEntry: 'تذكرة دخول فردية رسمية',
    eyebrowKids: 'تعرفة رسمية للأطفال على طاولة العائلة',
    eyebrowAddon: 'خدمة إضافية اختيارية مرتبطة بالباقة',
    eyebrowSpecial: 'باقة رسمية خاصة',
    eyebrowInfo: 'حجز عبر الكونسيرج / تعرفة عند البوابة',
    unitPerson: 'للشخص الواحد',
    unitMinGuestsTpl: 'للشخص · الحد الأدنى {min} ضيوف',
    unitPackage2: 'باقة متكاملة لشخصين',
    unitTableGuestsTpl: 'لطاولة خاصة · حتى {guests} ضيوف',
    unitTablePrivate: 'لطاولة خاصة محجوزة',
    unitTableKeep: 'إضافة طاولة محجوزة',
    unitKids: 'للطفل (مع بالغ واحد على الأقل)',
    unitAddon: 'إضافة للشخص الواحد',
    ptTimingTpl: 'التاريخ والموعد والعنوان: الدخول بدءاً من {arrival} ({date}، أوقات الفعالية {hours}) في {address}.',
    ptIncludedTableTpl: 'ما تشمله الطاولة الخاصة: طاولة حصرية حتى {guests} ضيوف مع دخول ذي أولوية ورصيد زجاجات مخصص بالكامل وفق القائمة الرسمية ({detail}).',
    ptIncludedTableKeepTpl: 'ما تشمله إضافة الطاولة: الاحتفاظ بالطاولة أو حجزها بعد منتصف الليل مع خدمة الزجاجات ({detail}).',
    ptIncludedDinnerTpl: 'ما يشمله العشاء: طاولة خاصة محجوزة لزوجين أو عائلة أو مجموعة أصدقاء مع القائمة الرسمية والسهرة ({detail}).',
    ptIncludedBuffetTpl: 'ما يشمله البوفيه: بوفيه ليلة رأس السنة ونخب منتصف الليل والدخول إلى السهرة ({detail}).',
    ptIncludedEntryTpl: 'ما تشمله التذكرة الرسمية: دخول فردي مضمون مع مشروب أو نخب وفق القائمة الرسمية ({detail}).',
    ptIncludedKidsTpl: 'ما تشمله تعرفة الأطفال: قائمة مخصصة للأطفال ومقعد على طاولة العائلة الخاصة ({detail}).',
    ptIncludedAddonTpl: 'ما تشمله الخدمة الإضافية: خيار مكمّل يُطلب في نفس الطلب مع الباقة الأساسية ({detail}).',
    ptRulesStandardTpl: 'شروط الدخول والأناقة: سياسة الباب المعتمدة ({age}) · الزي المطلوب: {dress}.',
    ptRulesPinetaTpl: 'قاعدة Under 30 الصارمة: مخصص حصرياً للضيوف بعمر 18 إلى 29 عاماً مع التحقق عند الدفع وعند البوابة · الزي: {dress}.',
    ptRulesKidsTpl: 'قاعدة مرافقة العائلة: يُحجز حصراً مع مقعد بالغ واحد على الأقل لنفس المكان في الطلب ذاته.',
    ptRulesAddonTpl: 'قاعدة الاقتران: صالح فقط عند إضافته إلى الباقة الأساسية لنفس الفعالية.',
    ptConcierge: 'متابعة شخصية فورية من الكونسيرج: فور إتمام الدفع يتواصل معك الكونسيرج عبر البريد الإلكتروني (concierge@nightlifemilan.com) وواتساب (+39 351 912 7047) لتنسيق موقع الطاولة ودمج طلبات الأصدقاء وقائمة الأسماء والزجاجات والحساسية الغذائية.',
    spHeadingTpl: 'هل تحضر بمفردك أو تبحث عن طاولة مشتركة لفئة {age}؟ اختر باقة Single Pass المخصصة في {venue}',
    spSeparationTpl: 'قسم مستقل تماماً عن الحجوزات الخاصة أعلاه: صُممت باقات Single Pass في {venue} خصيصاً لمن يحضر بمفرده ويرغب في مشاركة طاولة اجتماعية أو مجموعة مصغرة مع أقران من فئة {age}.',
    spPillar1Tpl: 'فئة عمرية متجانسة {age}: تنسيق دقيق من الكونسيرج حسب العمر واللغات المشتركة.',
    spPillar2Tpl: 'طاولة اجتماعية أو مجموعة مصغرة في {venue}: مقعد فردي مضمون دون الحاجة لحجز طاولة كاملة.',
    spPillar3: 'مجموعة واتساب مصغرة منسقة: تعارف مسبق بين المشاركين ونقطة التقاء مخصصة عند المدخل.',
    spPillar4: 'تواصل بشري فوري: مباشرة بعد الطلب يراسلك الكونسيرج عبر البريد الإلكتروني وواتساب.',
    spCardPt1Tpl: 'الدخول من {arrival} في {venue}: مقعد فردي Single Pass لفئة {age} ({detail}).',
    spCardPt2Tpl: 'طاولة اجتماعية أو مجموعة واتساب لفئة {age} منفصلة تماماً عن الطاولات الخاصة.',
    spCardPt3: 'فور الشراء يتواصل معك الكونسيرج الشخصي عبر البريد الإلكتروني وواتساب.',
    infoCtaWhatsapp: 'استفسر عن التوفر عبر واتساب الكونسيرج',
    infoPointConcierge: 'مساعدة مباشرة عبر واتساب (+39 351 912 7047) والبريد الإلكتروني (concierge@nightlifemilan.com).',
  },
  zh: {
    eyebrowDinner: '正式晚宴套餐 · 专属私享餐桌',
    eyebrowBuffet: '官方自助晚宴及派对套票',
    eyebrowCombo: '全晚套票：晚宴 + 整晚专属 VIP 卡座',
    eyebrowTable: '专属预订 VIP 卡座',
    eyebrowTableKeep: '晚宴后保留卡座升级项',
    eyebrowEntry: '官方单人入场门票',
    eyebrowKids: '家庭桌官方儿童票价',
    eyebrowAddon: '配套可选附加服务',
    eyebrowSpecial: '官方特别套票',
    eyebrowInfo: '礼宾咨询 / 现场票价',
    unitPerson: '每人',
    unitMinGuestsTpl: '每人 · 至少 {min} 位宾客',
    unitPackage2: '双人完整套票',
    unitTableGuestsTpl: '每张私享卡座 · 最多 {guests} 位宾客',
    unitTablePrivate: '每张专属私享卡座',
    unitTableKeep: '保留卡座升级费',
    unitKids: '每位儿童（须至少 1 位成人同行）',
    unitAddon: '每人附加费',
    ptTimingTpl: '日期、时间与地址：{arrival} 起入场（{date}，活动时间 {hours}），地址：{address}。',
    ptIncludedTableTpl: '私享卡座包含：最多可容纳 {guests} 位宾客的专属卡座、优先快速入场及按官方酒水单全额抵扣的酒水额度（{detail}）。',
    ptIncludedTableKeepTpl: '卡座升级包含：午夜后继续保留或预订专属卡座及酒水服务（{detail}）。',
    ptIncludedDinnerTpl: '晚宴包含：为情侣、家庭或好友团体预留的独立私享餐桌、官方晚宴菜单及派对通行（{detail}）。',
    ptIncludedBuffetTpl: '自助套票包含：跨年自助餐、午夜祝酒及俱乐部派对入场（{detail}）。',
    ptIncludedEntryTpl: '官方门票包含：按场地官方价目表包含饮品或祝酒的保证单人入场（{detail}）。',
    ptIncludedKidsTpl: '儿童票包含：专属儿童菜单及与父母同桌的私享家庭座位（{detail}）。',
    ptIncludedAddonTpl: '附加服务包含：与同一订单中的主套餐搭配预订的可选服务（{detail}）。',
    ptRulesStandardTpl: '入场规则与着装：场地门禁甄选（{age}）· 着装要求：{dress}。',
    ptRulesPinetaTpl: '严格 Under 30 规则：仅限 18–29 岁宾客（结账及入场双重核验）· 着装要求：{dress}。',
    ptRulesKidsTpl: '家庭同行规则：须在同一订单中与至少 1 张同场地成人票一同预订。',
    ptRulesAddonTpl: '搭配规则：仅限与同一活动的主套餐一并预订有效。',
    ptConcierge: '专属礼宾一对一跟进：付款完成后，礼宾专员会立即通过电子邮件 (concierge@nightlifemilan.com) 与 WhatsApp (+39 351 912 7047) 联系您，安排卡座位置、合并同行好友订单、登记名单、预选酒水及饮食忌口。',
    spHeadingTpl: '独自参加或想加入 {age} 共享社交桌？选择 {venue} 专属 Single Pass',
    spSeparationTpl: '与上方私享预订完全独立：{venue} 的 Single Pass 专为单人（或两人同行）宾客打造，与 {age} 同龄国际宾客共享社交桌或迷你小组，绝不与私享家庭或情侣桌混排。',
    spPillar1Tpl: '{age} 同龄匹配：由礼宾专员按年龄层与通用语言精心分组。',
    spPillar2Tpl: '{venue} 专属社交桌或迷你小组：无需包下整张卡座即可锁定个人席位。',
    spPillar3: 'WhatsApp 迷你群组协调：活动前提前认识同组伙伴并在入口集合。',
    spPillar4: '即时人工跟进：线上下单后礼宾专员立即通过邮件与 WhatsApp 联系您确认细节。',
    spCardPt1Tpl: '{venue} {arrival} 入场：{age} 年龄段 Single Pass 单人席位 1 个（{detail}）。',
    spCardPt2Tpl: '独立于传统私享卡座的 {age} 社交桌或 WhatsApp 迷你小组。',
    spCardPt3: '购买后专属礼宾立即通过邮件与 WhatsApp 联系您确认忌口与接待。',
    infoCtaWhatsapp: '通过 WhatsApp 礼宾查询余位',
    infoPointConcierge: '通过 WhatsApp (+39 351 912 7047) 与电子邮件 (concierge@nightlifemilan.com) 提供实时协助。',
  },
  bg: {
    eyebrowDinner: 'Сервирана Гала Вечеря · Самостоятелна Маса',
    eyebrowBuffet: 'Официален Бюфет и Парти Пакет',
    eyebrowCombo: 'Пълен Пакет Вечеря + VIP Маса за Цялата Нощ',
    eyebrowTable: 'Самостоятелна Резервирана VIP Маса',
    eyebrowTableKeep: 'Запазване на Маса След Полунощ',
    eyebrowEntry: 'Официален Индивидуален Билет',
    eyebrowKids: 'Официална Детска Тарифа на Семейна Маса',
    eyebrowAddon: 'Допълнителна Опция към Пакета',
    eyebrowSpecial: 'Официална Специална Формула',
    eyebrowInfo: 'Запитване към Concierge / На Място',
    unitPerson: 'на човек',
    unitMinGuestsTpl: 'на човек · минимум {min} гости',
    unitPackage2: 'пълен пакет за 2 гости',
    unitTableGuestsTpl: 'за самостоятелна маса · до {guests} гости',
    unitTablePrivate: 'за самостоятелна маса',
    unitTableKeep: 'добавка за резервирана маса',
    unitKids: 'за дете (с поне 1 възрастен)',
    unitAddon: 'добавка на човек',
    ptTimingTpl: 'Дата, час и адрес: вход от {arrival} ({date}, работно време {hours}) на {address}.',
    ptIncludedTableTpl: 'Какво включва самостоятелната маса: маса до {guests} гости с приоритетен вход и бутилки по официалната ценова листа ({detail}).',
    ptIncludedTableKeepTpl: 'Какво включва добавката за маса: запазване или резервация на маса след вечерята със сервиз на бутилки ({detail}).',
    ptIncludedDinnerTpl: 'Какво включва вечерята: самостоятелна маса за вашата двойка, семейство или група с меню и парти ({detail}).',
    ptIncludedBuffetTpl: 'Какво включва бюфетът: празничен бюфет, наздравица в полунощ и достъп до партито ({detail}).',
    ptIncludedEntryTpl: 'Какво включва билетът: гарантиран индивидуален вход с напитка/наздравица по официалната тарифа ({detail}).',
    ptIncludedKidsTpl: 'Какво включва детската тарифа: детско меню и място на семейната маса на родителите ({detail}).',
    ptIncludedAddonTpl: 'Какво включва добавката: допълнителна услуга в същата поръчка към основния пакет ({detail}).',
    ptRulesStandardTpl: 'Достъп и дрескод: пропускателен режим на заведението ({age}) · дрескод: {dress}.',
    ptRulesPinetaTpl: 'Стриктно правило Under 30: само за гости на 18–29 г., проверявани при плащане и на входа · дрескод: {dress}.',
    ptRulesKidsTpl: 'Семейно правило: резервира се само заедно с поне 1 място за Възрастен за същото заведение в същата поръчка.',
    ptRulesAddonTpl: 'Правило за комбиниране: валидно само с основния пакет за същото събитие.',
    ptConcierge: 'Лично съдействие от Concierge: веднага след плащането вашият Concierge се свързва по имейл (concierge@nightlifemilan.com) и WhatsApp (+39 351 912 7047) за разположение на масата, обединяване с приятели, списък с имена, бутилки и алергии.',
    spHeadingTpl: 'Идвате сами или търсите споделена маса {age}? Изберете отделния Single Pass във {venue}',
    spSeparationTpl: 'Секция, напълно отделена от частните резервации горе: Single Pass пакетите във {venue} са създадени за индивидуални гости във възрастова група {age}.',
    spPillar1Tpl: 'Възрастова група {age}: подбор от Concierge по възраст и говорими езици.',
    spPillar2Tpl: 'Споделена маса или мини-група във {venue}: гарантирано индивидуално място без покупка на цяла маса.',
    spPillar3: 'Координирана WhatsApp мини-група: запознанство преди вечерта и обща среща на входа.',
    spPillar4: 'Незабавен личен контакт: веднага след поръчката Concierge ви пише по имейл и WhatsApp.',
    spCardPt1Tpl: 'Вход от {arrival} във {venue}: 1 индивидуално място Single Pass група {age} ({detail}).',
    spCardPt2Tpl: 'Отделна споделена маса или WhatsApp мини-група {age}, извън частните маси.',
    spCardPt3: 'Веднага след покупката личният Concierge се свързва с вас по имейл и WhatsApp.',
    infoCtaWhatsapp: 'Проверете Наличност чрез WhatsApp Concierge',
    infoPointConcierge: 'Директно съдействие по WhatsApp (+39 351 912 7047) и имейл (concierge@nightlifemilan.com).',
  },
  hr: {
    eyebrowDinner: 'Poslužena Gala Večera · Privatni Stol',
    eyebrowBuffet: 'Službeni Buffet i Party Paket',
    eyebrowCombo: 'Cjelonoćni Paket Večera + Privatni VIP Stol',
    eyebrowTable: 'Privatni Rezervirani VIP Stol',
    eyebrowTableKeep: 'Zadržavanje Rezerviranog Stola Nakon Večere',
    eyebrowEntry: 'Službena Pojedinačna Ulaznica',
    eyebrowKids: 'Službena Dječja Cijena za Obiteljskim Stolom',
    eyebrowAddon: 'Opcionalni Dodatak uz Paket',
    eyebrowSpecial: 'Službena Posebna Ponuda',
    eyebrowInfo: 'Concierge Upit / Na Ulazu',
    unitPerson: 'po osobi',
    unitMinGuestsTpl: 'po osobi · najmanje {min} gostiju',
    unitPackage2: 'kompletan paket za 2 osobe',
    unitTableGuestsTpl: 'po privatnom stolu · do {guests} gostiju',
    unitTablePrivate: 'po privatnom stolu',
    unitTableKeep: 'nadoplata za stol',
    unitKids: 'po djetetu (uz min. 1 odraslu osobu)',
    unitAddon: 'dodatak po osobi',
    ptTimingTpl: 'Datum, vrijeme i adresa: ulaz od {arrival} ({date}, trajanje {hours}) na adresi {address}.',
    ptIncludedTableTpl: 'Što uključuje privatni stol: stol do {guests} gostiju uz prioritetni ulaz i boce prema službenom cjeniku ({detail}).',
    ptIncludedTableKeepTpl: 'Što uključuje nadoplata za stol: zadržavanje ili rezervacija stola nakon ponoći uz servis boca ({detail}).',
    ptIncludedDinnerTpl: 'Što uključuje večera: privatni stol rezerviran za vaš par, obitelj ili društvo uz jelovnik i zabavu ({detail}).',
    ptIncludedBuffetTpl: 'Što uključuje buffet: novogodišnji buffet, ponoćna zdravica i ulaz na zabavu ({detail}).',
    ptIncludedEntryTpl: 'Što uključuje ulaznica: zajamčen pojedinačni ulaz uz piće/zdravicu prema službenom cjeniku ({detail}).',
    ptIncludedKidsTpl: 'Što uključuje dječja cijena: dječji jelovnik i mjesto za privatnim obiteljskim stolom ({detail}).',
    ptIncludedAddonTpl: 'Što uključuje dodatak: opcionalna usluga u istoj narudžbi uz glavni paket ({detail}).',
    ptRulesStandardTpl: 'Pravila ulaza i odijevanja: selekcija na ulazu ({age}) · dress code: {dress}.',
    ptRulesPinetaTpl: 'Stroga Under 30 pravila: isključivo za goste od 18 do 29 godina uz provjeru pri plaćanju i na ulazu · dress code: {dress}.',
    ptRulesKidsTpl: 'Obiteljsko pravilo: rezervira se isključivo uz barem 1 ulaznicu za Odrasle za isti klub u istoj narudžbi.',
    ptRulesAddonTpl: 'Pravilo kombiniranja: vrijedi isključivo uz glavni paket istog događaja.',
    ptConcierge: 'Osobna Concierge podrška: odmah nakon uplate vaš Concierge vam se javlja putem e-maila (concierge@nightlifemilan.com) i WhatsAppa (+39 351 912 7047) za poziciju stola, spajanje s prijateljima, popis imena, boce i alergije.',
    spHeadingTpl: 'Dolazite sami ili tražite dijeljeni stol {age}? Odaberite zasebni Single Pass u klubu {venue}',
    spSeparationTpl: 'Potpuno odvojeno od privatnih rezervacija iznad: Single Pass paketi u {venue} namijenjeni su solo gostima koji žele dijeliti društveni stol ili mini-grupu u dobi {age}.',
    spPillar1Tpl: 'Dobna skupina {age}: pažljiv raspored Conciergea prema dobi i jezicima.',
    spPillar2Tpl: 'Društveni stol ili mini-grupa u {venue}: zajamčeno pojedinačno mjesto bez zakupa cijelog stola.',
    spPillar3: 'Koordinirana WhatsApp mini-grupa: upoznavanje prije večeri i dogovoreno mjesto okupljanja.',
    spPillar4: 'Izravan kontakt: odmah nakon online narudžbe Concierge vam piše putem e-maila i WhatsAppa.',
    spCardPt1Tpl: 'Ulaz od {arrival} u {venue}: 1 pojedinačno Single Pass mjesto za dob {age} ({detail}).',
    spCardPt2Tpl: 'Zaseban društveni stol ili WhatsApp mini-grupa {age}, odvojeno od privatnih stolova.',
    spCardPt3: 'Odmah nakon kupnje osobni Concierge vas kontaktira putem e-maila i WhatsAppa.',
    infoCtaWhatsapp: 'Provjeri Dostupnost putem WhatsApp Conciergea',
    infoPointConcierge: 'Izravna podrška putem WhatsAppa (+39 351 912 7047) i e-maila (concierge@nightlifemilan.com).',
  },
  cs: {
    eyebrowDinner: 'Servírovaná Galavečeře · Soukromý Stůl',
    eyebrowBuffet: 'Oficiální Raut a Párty Balíček',
    eyebrowCombo: 'Celonoční Balíček Večeře + Soukromý VIP Stůl',
    eyebrowTable: 'Soukromý Rezervovaný VIP Stůl',
    eyebrowTableKeep: 'Ponechání Rezervovaného Stolu po Večeři',
    eyebrowEntry: 'Oficiální Jednotlivá Vstupenka',
    eyebrowKids: 'Oficiální Dětské Jízdné/Menu u Rodinného Stolu',
    eyebrowAddon: 'Volitelný Doplněk k Balíčku',
    eyebrowSpecial: 'Oficiální Speciální Varianta',
    eyebrowInfo: 'Poptávka Concierge / Na Místě',
    unitPerson: 'za osobu',
    unitMinGuestsTpl: 'za osobu · minimálně {min} hostů',
    unitPackage2: 'kompletní balíček pro 2 hosty',
    unitTableGuestsTpl: 'za soukromý stůl · až {guests} hostů',
    unitTablePrivate: 'za soukromý stůl',
    unitTableKeep: 'příplatek za stůl',
    unitKids: 'za dítě (s min. 1 dospělým)',
    unitAddon: 'příplatek za osobu',
    ptTimingTpl: 'Datum, čas a adresa: vstup od {arrival} ({date}, provoz {hours}) na adrese {address}.',
    ptIncludedTableTpl: 'Co zahrnuje soukromý stůl: vlastní stůl až pro {guests} hostů, přednostní vstup a lahvový servis dle ceníku ({detail}).',
    ptIncludedTableKeepTpl: 'Co zahrnuje příplatek za stůl: ponechání nebo rezervace stolu po půlnoci včetně servisu lahví ({detail}).',
    ptIncludedDinnerTpl: 'Co zahrnuje galavečeře: soukromý stůl pro váš pár, rodinu či skupinu včetně menu a vstupu na párty ({detail}).',
    ptIncludedBuffetTpl: 'Co zahrnuje raut: silvestrovský raut, půlnoční přípitek a vstup na párty ({detail}).',
    ptIncludedEntryTpl: 'Co zahrnuje vstupenka: garantovaný vstup pro jednotlivce s drinkem/přípitkem dle oficiálního ceníku ({detail}).',
    ptIncludedKidsTpl: 'Co zahrnuje dětská sazba: dětské menu a místo u soukromého stolu rodičů ({detail}).',
    ptIncludedAddonTpl: 'Co zahrnuje doplněk: volitelná služba objednaná společně s hlavním balíčkem ({detail}).',
    ptRulesStandardTpl: 'Vstup a dress code: vstupní selekce podniku ({age}) · předepsaný oděv: {dress}.',
    ptRulesPinetaTpl: 'Přísné pravidlo Under 30: výhradně pro hosty ve věku 18–29 let ověřené při platbě i u vstupu · dress code: {dress}.',
    ptRulesKidsTpl: 'Rodinné pravidlo: lze rezervovat pouze společně s alespoň 1 místem pro Dospělého ve stejné objednávce.',
    ptRulesAddonTpl: 'Pravidlo kombinace: platné pouze v kombinaci s hlavním balíčkem téže akce.',
    ptConcierge: 'Osobní péče Concierge: ihned po zaplacení vás Concierge kontaktuje e-mailem (concierge@nightlifemilan.com) a přes WhatsApp (+39 351 912 7047) ohledně umístění stolu, spojení objednávek přátel, jmenného seznamu, lahví a alergií.',
    spHeadingTpl: 'Jdete sami nebo hledáte sdílený stůl {age}? Zvolte samostatný Single Pass v {venue}',
    spSeparationTpl: 'Sekce zcela oddělená od soukromých rezervací výše: balíčky Single Pass v {venue} jsou určeny pro jednotlivce, kteří chtějí sdílet společenský stůl nebo miniskupinu ve věku {age}.',
    spPillar1Tpl: 'Věková skupina {age}: sestavení Conciergem podle věku a jazyků.',
    spPillar2Tpl: 'Společenský stůl nebo miniskupina v {venue}: garantované jednotlivé místo bez nutnosti kupovat celý stůl.',
    spPillar3: 'Koordinovaná WhatsApp miniskupina: seznámení před večerem a společné setkání u vstupu.',
    spPillar4: 'Okamžitý osobní kontakt: hned po objednávce vám Concierge napíše e-mailem a na WhatsApp.',
    spCardPt1Tpl: 'Vstup od {arrival} v {venue}: 1 jednotlivé místo Single Pass kategorie {age} ({detail}).',
    spCardPt2Tpl: 'Samostatný společenský stůl nebo WhatsApp miniskupina {age}, odděleně od soukromých stolů.',
    spCardPt3: 'Ihned po nákupu vás osobní Concierge kontaktuje e-mailem a přes WhatsApp.',
    infoCtaWhatsapp: 'Ověřit Dostupnost přes WhatsApp Concierge',
    infoPointConcierge: 'Přímá podpora přes WhatsApp (+39 351 912 7047) a e-mail (concierge@nightlifemilan.com).',
  },
  da: {
    eyebrowDinner: 'Serveret Gallamiddag · Privat Reserveret Bord',
    eyebrowBuffet: 'Officiel Buffet- & Festpakke',
    eyebrowCombo: 'Helnatspakke Middag + Privat VIP-Bord',
    eyebrowTable: 'Privat Reserveret VIP-Bord',
    eyebrowTableKeep: 'Bord-Opgradering Efter Midnat',
    eyebrowEntry: 'Officiel Enkeltbillet',
    eyebrowKids: 'Officiel Børnetakst ved Familiebordet',
    eyebrowAddon: 'Valgfrit Tilknyttet Tilvalg',
    eyebrowSpecial: 'Officiel Specialpakke',
    eyebrowInfo: 'Concierge-Forespørgsel / Pris i Døren',
    unitPerson: 'pr. person',
    unitMinGuestsTpl: 'pr. person · mindst {min} gæster',
    unitPackage2: 'komplet pakke for 2 gæster',
    unitTableGuestsTpl: 'pr. privat bord · op til {guests} gæster',
    unitTablePrivate: 'pr. privat reserveret bord',
    unitTableKeep: 'bord-opgradering',
    unitKids: 'pr. barn (med mindst 1 voksen)',
    unitAddon: 'tillæg pr. person',
    ptTimingTpl: 'Dato, tid og adresse: adgang fra kl. {arrival} ({date}, åbningstid {hours}) på {address}.',
    ptIncludedTableTpl: 'Privat bord inkluderer: eget bord op til {guests} gæster med prioriteret adgang og flaskeservice iht. officiel prisliste ({detail}).',
    ptIncludedTableKeepTpl: 'Bord-opgradering inkluderer: behold eller reserver bordet efter middagen inkl. flaskeservice ({detail}).',
    ptIncludedDinnerTpl: 'Middagen inkluderer: privat bord til par, familie eller gruppe med officiel menu og festadgang ({detail}).',
    ptIncludedBuffetTpl: 'Buffeten inkluderer: nytårsbuffet, midnatsskål og adgang til festen ({detail}).',
    ptIncludedEntryTpl: 'Billetten inkluderer: garanteret individuel adgang med drink/skål iht. officiel prisliste ({detail}).',
    ptIncludedKidsTpl: 'Børnetaksten inkluderer: børnemenu og plads ved forældrenes private familiebord ({detail}).',
    ptIncludedAddonTpl: 'Tilvalget inkluderer: valgfri ydelse kombineret med hovedpakken i samme ordre ({detail}).',
    ptRulesStandardTpl: 'Adgang & dresscode: stedets dørpolitik ({age}) · påklædning: {dress}.',
    ptRulesPinetaTpl: 'Fast Under-30-regel: kun for gæster 18–29 år verificeret ved betaling og i døren · dresscode: {dress}.',
    ptRulesKidsTpl: 'Familieregel: skal bookes sammen med mindst 1 voksenplads på samme sted i samme ordre.',
    ptRulesAddonTpl: 'Kombinationsregel: gyldig sammen med hovedpakken til samme arrangement.',
    ptConcierge: 'Personlig Concierge-opfølgning: straks efter betaling kontakter din Concierge dig via e-mail (concierge@nightlifemilan.com) og WhatsApp (+39 351 912 7047) om bordplacering, samling af venners ordrer, gæsteliste, flasker og allergier.',
    spHeadingTpl: 'Kommer du alene eller søger du et delt bord {age}? Vælg det separate Single Pass hos {venue}',
    spSeparationTpl: 'Helt adskilt fra de private bookinger ovenfor: Single Pass-pakker hos {venue} er skræddersyet til sologæster i aldersgruppen {age}.',
    spPillar1Tpl: 'Aldersgruppe {age}: sammensat af Conciergen efter alder og sprog.',
    spPillar2Tpl: 'Social Table eller minigruppe hos {venue}: garanteret enkeltplads uden at købe et helt bord.',
    spPillar3: 'Koordineret WhatsApp-minigruppe: lær hinanden at kende før aftenen og mød op samlet.',
    spPillar4: 'Direkte personlig kontakt: lige efter bestilling skriver Conciergen via e-mail og WhatsApp.',
    spCardPt1Tpl: 'Adgang fra kl. {arrival} hos {venue}: 1 individuel Single Pass-plads aldersgruppe {age} ({detail}).',
    spCardPt2Tpl: 'Dedikeret social table eller WhatsApp-minigruppe {age}, adskilt fra private borde.',
    spCardPt3: 'Straks efter køb kontakter din Concierge dig via e-mail og WhatsApp.',
    infoCtaWhatsapp: 'Spørg om Ledighed via WhatsApp Concierge',
    infoPointConcierge: 'Direkte hjælp via WhatsApp (+39 351 912 7047) og e-mail (concierge@nightlifemilan.com).',
  },
  et: {
    eyebrowDinner: 'Serveeritud Galaõhtusöök · Privaatne Laud',
    eyebrowBuffet: 'Ametlik Rootsi Laua ja Peo Pakett',
    eyebrowCombo: 'Kogu Öö Pakett: Õhtusöök + Privaatne VIP-Laud',
    eyebrowTable: 'Privaatne Reserveeritud VIP-Laud',
    eyebrowTableKeep: 'Laua Säilitamine Pärast Keskööd',
    eyebrowEntry: 'Ametlik Üksikpilet',
    eyebrowKids: 'Ametlik Lapsehind Perelauas',
    eyebrowAddon: 'Valikuline Lisateenus Paketile',
    eyebrowSpecial: 'Ametlik Eripakett',
    eyebrowInfo: 'Concierge Päring / Kohapealne Hind',
    unitPerson: 'inimese kohta',
    unitMinGuestsTpl: 'inimese kohta · vähemalt {min} külalist',
    unitPackage2: 'täispakett 2 külalisele',
    unitTableGuestsTpl: 'privaatlaua kohta · kuni {guests} külalist',
    unitTablePrivate: 'privaatlaua kohta',
    unitTableKeep: 'laua lisatasu',
    unitKids: 'lapse kohta (vähemalt 1 täiskasvanuga)',
    unitAddon: 'lisatasu inimese kohta',
    ptTimingTpl: 'Kuupäev, kellaaeg ja aadress: sissepääs alates {arrival} ({date}, ajad {hours}) aadressil {address}.',
    ptIncludedTableTpl: 'Privaatlaud sisaldab: laud kuni {guests} külalisele, eelisjärjekorras sissepääs ja pudelikrediit ametliku hinnakirja alusel ({detail}).',
    ptIncludedTableKeepTpl: 'Laua lisavalik sisaldab: laua säilitamist või broneerimist pärast õhtusööki koos pudeliteenindusega ({detail}).',
    ptIncludedDinnerTpl: 'Õhtusöök sisaldab: privaatset lauda paarile, perele või seltskonnale koos menüü ja peopääsmega ({detail}).',
    ptIncludedBuffetTpl: 'Buffet sisaldab: aastavahetuse buffet-õhtusööki, kesköist tervitusjooki ja sissepääsu peole ({detail}).',
    ptIncludedEntryTpl: 'Pilet sisaldab: garanteeritud üksiksissepääsu koos joogi/tervitusega vastavalt hinnakirjale ({detail}).',
    ptIncludedKidsTpl: 'Lapsehind sisaldab: lastemenüüd ja istekohta vanemate privaatses perelauas ({detail}).',
    ptIncludedAddonTpl: 'Lisateenus sisaldab: samas tellimuses põhipaketiga ühendatud valikulist teenust ({detail}).',
    ptRulesStandardTpl: 'Sissepääs ja riietus: koha uksereeglid ({age}) · riietus: {dress}.',
    ptRulesPinetaTpl: 'Range Under 30 reegel: ainult 18–29-aastastele külalistele (kontroll ostul ja uksel) · riietus: {dress}.',
    ptRulesKidsTpl: 'Perereegel: broneeritav ainult koos vähemalt 1 sama koha Täiskasvanu kohaga samas tellimuses.',
    ptRulesAddonTpl: 'Ühendamisreegel: kehtib koos sama sündmuse põhipaketiga.',
    ptConcierge: 'Isiklik Concierge tugi: kohe pärast makset võtab Concierge ühendust e-posti (concierge@nightlifemilan.com) ja WhatsAppi (+39 351 912 7047) teel laua asukoha, sõprade tellimuste ühendamise, külaliste nimekirja, pudelite ja allergiate osas.',
    spHeadingTpl: 'Tuled üksi või otsid jagatud lauda {age}? Vali eraldi Single Pass kohas {venue}',
    spSeparationTpl: 'Täielikult eraldatud ülaltoodud privaatbroneeringutest: {venue} Single Pass paketid on loodud üksikkülalistele vanuserühmas {age}.',
    spPillar1Tpl: 'Vanuserühm {age}: Concierge koostatud sobivus vanuse ja keelte järgi.',
    spPillar2Tpl: 'Social-laud või minigrupp kohas {venue}: garanteeritud üksikkoht ilma tervet lauda ostmata.',
    spPillar3: 'Koordineeritud WhatsAppi minigrupp: tutvumine enne pidu ja ühine kohtumispaik uksel.',
    spPillar4: 'Kohene inimlik kontakt: kohe pärast tellimust kirjutab Concierge e-posti ja WhatsAppi teel.',
    spCardPt1Tpl: 'Sissepääs alates {arrival} kohas {venue}: 1 Single Pass üksikkoht vanusele {age} ({detail}).',
    spCardPt2Tpl: 'Eraldi social-laud või WhatsAppi minigrupp {age}, lahus privaatlaudadest.',
    spCardPt3: 'Kohe pärast ostu võtab isiklik Concierge ühendust e-posti ja WhatsAppi teel.',
    infoCtaWhatsapp: 'Küsi Saadavust WhatsApp Concierge kaudu',
    infoPointConcierge: 'Otsetugi WhatsAppis (+39 351 912 7047) ja e-posti teel (concierge@nightlifemilan.com).',
  },
  fi: {
    eyebrowDinner: 'Tarjoiltu Gaalaillallinen · Yksityinen Pöytä',
    eyebrowBuffet: 'Virallinen Buffet- & Juhlapaketti',
    eyebrowCombo: 'Koko Yön Paketti: Illallinen + Yksityinen VIP-Pöytä',
    eyebrowTable: 'Yksityinen Varattu VIP-Pöytä',
    eyebrowTableKeep: 'Pöydän Pitäminen Keskiyön Jälkeen',
    eyebrowEntry: 'Virallinen Yksittäislippu',
    eyebrowKids: 'Virallinen Lastenhinta Perhepöydässä',
    eyebrowAddon: 'Valinnainen Lisäpalvelu Pakettiin',
    eyebrowSpecial: 'Virallinen Erikoispaketti',
    eyebrowInfo: 'Concierge-Tiedustelu / Hinta Ovella',
    unitPerson: 'henkilöltä',
    unitMinGuestsTpl: 'henkilöltä · vähintään {min} vierasta',
    unitPackage2: 'kokonaispaketti 2 hengelle',
    unitTableGuestsTpl: 'yksityispöytä · enintään {guests} vierasta',
    unitTablePrivate: 'varattu yksityispöytä',
    unitTableKeep: 'pöydän lisämaksu',
    unitKids: 'lapselta (väh. 1 aikuisen kanssa)',
    unitAddon: 'lisämaksu henkilöltä',
    ptTimingTpl: 'Päivä, aika ja osoite: sisäänpääsy klo {arrival} alkaen ({date}, aukiolo {hours}) osoitteessa {address}.',
    ptIncludedTableTpl: 'Yksityispöytä sisältää: oma pöytä enintään {guests} vieraalle, jononohitus ja pullopalvelu virallisen hinnaston mukaan ({detail}).',
    ptIncludedTableKeepTpl: 'Pöytälisä sisältää: pöydän säilyttämisen tai varauksen illallisen jälkeen pullopalveluineen ({detail}).',
    ptIncludedDinnerTpl: 'Illallinen sisältää: yksityisen pöydän pariskunnalle, perheelle tai seurueelle, menun ja juhlasyönnin jälkeisen klubin ({detail}).',
    ptIncludedBuffetTpl: 'Buffet sisältää: uudenvuoden buffetin, keskiyön maljan ja pääsyn juhliin ({detail}).',
    ptIncludedEntryTpl: 'Lippu sisältää: taatun henkilökohtaisen sisäänpääsyn ja hinnaston mukaisen juoman/maljan ({detail}).',
    ptIncludedKidsTpl: 'Lastenhinta sisältää: lasten menun ja istumapaikan vanhempien yksityisessä perhepöydässä ({detail}).',
    ptIncludedAddonTpl: 'Lisäpalvelu sisältää: samassa tilauksessa pääpakettiin liitettävän valinnaisen palvelun ({detail}).',
    ptRulesStandardTpl: 'Sisäänpääsy & pukeutuminen: paikan ovivalinta ({age}) · pukukoodi: {dress}.',
    ptRulesPinetaTpl: 'Ehdoton Under 30 -sääntö: vain 18–29-vuotiaille vieraille (tarkistus maksussa ja ovella) · pukukoodi: {dress}.',
    ptRulesKidsTpl: 'Perhesääntö: varattava samassa tilauksessa vähintään 1 saman paikan Aikuisen paikan kanssa.',
    ptRulesAddonTpl: 'Yhdistelysääntö: voimassa yhdessä saman tapahtuman pääpaketin kanssa.',
    ptConcierge: 'Henkilökohtainen Concierge-seuranta: heti maksun jälkeen Concierge ottaa yhteyttä sähköpostitse (concierge@nightlifemilan.com) ja WhatsAppissa (+39 351 912 7047) pöydän sijainnin, ystävien tilausten yhdistämisen, nimilistan, pullojen ja allergioiden sopimiseksi.',
    spHeadingTpl: 'Saavutko yksin tai etsitkö jaettua {age} pöytää? Valitse erillinen Single Pass kohteessa {venue}',
    spSeparationTpl: 'Täysin erillään yllä olevista yksityisvarauksista: kohteen {venue} Single Pass -paketit on suunniteltu yksin saapuville ikäryhmässä {age}.',
    spPillar1Tpl: 'Ikäryhmä {age}: Conciergen kokoama seurue iän ja kielten mukaan.',
    spPillar2Tpl: 'Social-pöytä tai pienryhmä kohteessa {venue}: taattu yksittäispaikka ilman koko pöydän ostamista.',
    spPillar3: 'Koordinoitu WhatsApp-pienryhmä: tutustuminen etukäteen ja yhteinen tapaaminen ovella.',
    spPillar4: 'Välitön henkilökohtainen yhteys: heti tilauksen jälkeen Concierge viestittää sähköpostitse ja WhatsAppissa.',
    spCardPt1Tpl: 'Sisäänpääsy klo {arrival} kohteessa {venue}: 1 Single Pass -paikka ikäryhmälle {age} ({detail}).',
    spCardPt2Tpl: 'Erillinen social-pöytä tai WhatsApp-pienryhmä {age}, erillään yksityispöydistä.',
    spCardPt3: 'Heti oston jälkeen oma Concierge ottaa yhteyttä sähköpostitse ja WhatsAppissa.',
    infoCtaWhatsapp: 'Tarkista Saatavuus WhatsApp Conciergelta',
    infoPointConcierge: 'Suora apu WhatsAppissa (+39 351 912 7047) ja sähköpostitse (concierge@nightlifemilan.com).',
  },
  el: {
    eyebrowDinner: 'Σερβιριστό Εορταστικό Δείπνο · Ιδιωτικό Τραπέζι',
    eyebrowBuffet: 'Επίσημο Πακέτο Μπουφέ & Πάρτι',
    eyebrowCombo: 'Ολονύχτιο Πακέτο Δείπνο + Ιδιωτικό Τραπέζι VIP',
    eyebrowTable: 'Ιδιωτικό Κρατημένο Τραπέζι VIP',
    eyebrowTableKeep: 'Διατήρηση Κρατημένου Τραπεζιού Μετά το Δείπνο',
    eyebrowEntry: 'Επίσημο Ατομικό Εισιτήριο',
    eyebrowKids: 'Επίσημη Παιδική Τιμή στο Οικογενειακό Τραπέζι',
    eyebrowAddon: 'Προαιρετική Συνδυαστική Παροχή',
    eyebrowSpecial: 'Επίσημη Ειδική Επιλογή',
    eyebrowInfo: 'Ερώτηση Concierge / Τιμή στην Είσοδο',
    unitPerson: 'ανά άτομο',
    unitMinGuestsTpl: 'ανά άτομο · ελάχιστο {min} άτομα',
    unitPackage2: 'πλήρες πακέτο για 2 άτομα',
    unitTableGuestsTpl: 'ανά ιδιωτικό τραπέζι · έως {guests} άτομα',
    unitTablePrivate: 'ανά ιδιωτικό τραπέζι',
    unitTableKeep: 'προσθήκη τραπεζιού',
    unitKids: 'ανά παιδί (με τουλάχιστον 1 ενήλικα)',
    unitAddon: 'πρόσθετο ανά άτομο',
    ptTimingTpl: 'Ημερομηνία, ώρα και διεύθυνση: είσοδος από {arrival} ({date}, ωράριο {hours}) στη διεύθυνση {address}.',
    ptIncludedTableTpl: 'Τι περιλαμβάνει το ιδιωτικό τραπέζι: αποκλειστικό τραπέζι έως {guests} ατόμων με είσοδο προτεραιότητας και φιάλες βάσει επίσημου καταλόγου ({detail}).',
    ptIncludedTableKeepTpl: 'Τι περιλαμβάνει η προσθήκη τραπεζιού: διατήρηση ή κράτηση τραπεζιού μετά τα μεσάνυχτα με σέρβις φιαλών ({detail}).',
    ptIncludedDinnerTpl: 'Τι περιλαμβάνει το δείπνο: ιδιωτικό τραπέζι για το ζευγάρι, την οικογένεια ή την παρέα σας με μενού και πάρτι ({detail}).',
    ptIncludedBuffetTpl: 'Τι περιλαμβάνει ο μπουφές: πρωτοχρονιάτικος μπουφές, πρόποση μεσανύχτων και είσοδος στο πάρτι ({detail}).',
    ptIncludedEntryTpl: 'Τι περιλαμβάνει το εισιτήριο: εγγυημένη ατομική είσοδος με ποτό/πρόποση βάσει επίσημου τιμοκαταλόγου ({detail}).',
    ptIncludedKidsTpl: 'Τι περιλαμβάνει η παιδική τιμή: παιδικό μενού και θέση στο ιδιωτικό τραπέζι της οικογένειας ({detail}).',
    ptIncludedAddonTpl: 'Τι περιλαμβάνει η πρόσθετη παροχή: προαιρετική υπηρεσία στην ίδια παραγγελία με το βασικό πακέτο ({detail}).',
    ptRulesStandardTpl: 'Πολιτική εισόδου & ένδυση: επιλογή εισόδου του χώρου ({age}) · ενδυματολογικός κώδικας: {dress}.',
    ptRulesPinetaTpl: 'Αυστηρός κανόνας Under 30: αποκλειστικά για επισκέπτες 18–29 ετών με έλεγχο στην πληρωμή και στην είσοδο · ένδυση: {dress}.',
    ptRulesKidsTpl: 'Οικογενειακός κανόνας: κράτηση υποχρεωτικά μαζί με τουλάχιστον 1 θέση Ενήλικα του ίδιου χώρου στην ίδια παραγγελία.',
    ptRulesAddonTpl: 'Κανόνας συνδυασμού: ισχύει σε συνδυασμό με το βασικό πακέτο της ίδιας εκδήλωσης.',
    ptConcierge: 'Προσωπική φροντίδα Concierge: αμέσως μετά την πληρωμή ο Concierge επικοινωνεί μαζί σας μέσω Email (concierge@nightlifemilan.com) και WhatsApp (+39 351 912 7047) για θέση τραπεζιού, ένωση κρατήσεων φίλων, λίστα ονομάτων, φιάλες και αλλεργίες.',
    spHeadingTpl: 'Έρχεστε μόνοι ή αναζητάτε κοινό τραπέζι {age}; Επιλέξτε το ξεχωριστό Single Pass στο {venue}',
    spSeparationTpl: 'Ενότητα πλήρως διαχωρισμένη από τις ιδιωτικές κρατήσεις παραπάνω: τα πακέτα Single Pass στο {venue} είναι σχεδιασμένα για μεμονωμένους επισκέπτες ηλικίας {age}.',
    spPillar1Tpl: 'Ηλικιακή ομάδα {age}: επιμέλεια από τον Concierge βάσει ηλικίας και γλωσσών.',
    spPillar2Tpl: 'Social Table ή Μικρή Ομάδα στο {venue}: εγγυημένη ατομική θέση χωρίς κράτηση ολόκληρου τραπεζιού.',
    spPillar3: 'Συντονισμένη ομάδα WhatsApp: γνωριμία πριν τη βραδιά και κοινό σημείο συνάντησης στην είσοδο.',
    spPillar4: 'Άμεση ανθρώπινη επικοινωνία: αμέσως μετά την παραγγελία ο Concierge σας γράφει σε Email και WhatsApp.',
    spCardPt1Tpl: 'Είσοδος από {arrival} στο {venue}: 1 ατομική θέση Single Pass ηλικίας {age} ({detail}).',
    spCardPt2Tpl: 'Ξεχωριστό social table ή ομάδα WhatsApp {age}, ανεξάρτητα από τα ιδιωτικά τραπέζια.',
    spCardPt3: 'Αμέσως μετά την αγορά ο προσωπικός Concierge επικοινωνεί μαζί σας μέσω Email και WhatsApp.',
    infoCtaWhatsapp: 'Έλεγχος Διαθεσιμότητας μέσω WhatsApp Concierge',
    infoPointConcierge: 'Άμεση υποστήριξη μέσω WhatsApp (+39 351 912 7047) και Email (concierge@nightlifemilan.com).',
  },
  hu: {
    eyebrowDinner: 'Felszolgált Gálavacsora · Privát Foglalt Asztal',
    eyebrowBuffet: 'Hivatalos Svédasztalos és Party Csomag',
    eyebrowCombo: 'Egész Éjszakás Csomag: Vacsora + Privát VIP Asztal',
    eyebrowTable: 'Privát Foglalt VIP Asztal',
    eyebrowTableKeep: 'Asztalmegtartás Éjfél Utánra',
    eyebrowEntry: 'Hivatalos Egyéni Belépőjegy',
    eyebrowKids: 'Hivatalos Gyermekár a Családi Asztalnál',
    eyebrowAddon: 'Választható Kiegészítő Szolgáltatás',
    eyebrowSpecial: 'Hivatalos Különleges Csomag',
    eyebrowInfo: 'Concierge Egyeztetés / Helyszíni Díj',
    unitPerson: 'főre',
    unitMinGuestsTpl: 'főre · minimum {min} vendég',
    unitPackage2: 'teljes csomag 2 fő részére',
    unitTableGuestsTpl: 'privát asztalonként · legfeljebb {guests} fő',
    unitTablePrivate: 'privát foglalt asztalonként',
    unitTableKeep: 'asztalfoglalási felár',
    unitKids: 'gyermekenként (min. 1 felnőttel)',
    unitAddon: 'kiegészítő főre',
    ptTimingTpl: 'Dátum, időpont és cím: belépés {arrival}-tól ({date}, nyitvatartás {hours}) itt: {address}.',
    ptIncludedTableTpl: 'A privát asztal tartalma: külön asztal legfeljebb {guests} főig, elsőbbségi belépés és hivatalos palackkeret ({detail}).',
    ptIncludedTableKeepTpl: 'Az asztalfelár tartalma: az asztal megtartása vagy foglalása éjfél utánra palackszervizzel ({detail}).',
    ptIncludedDinnerTpl: 'A vacsora tartalma: privát asztal párok, családok vagy társaságok részére hivatalos menüvel és bulival ({detail}).',
    ptIncludedBuffetTpl: 'A svédasztal tartalma: szilveszteri büfé, éjféli koccintás és belépés a buliba ({detail}).',
    ptIncludedEntryTpl: 'A belépő tartalma: garantált egyéni belépés itallal/koccintással a hivatalos árlista szerint ({detail}).',
    ptIncludedKidsTpl: 'A gyermekár tartalma: gyermekmenü és ülőhely a szülők privát családi asztalánál ({detail}).',
    ptIncludedAddonTpl: 'A kiegészítő tartalma: ugyanabban a rendelésben a főcsomaghoz kapcsolt opcionális szolgáltatás ({detail}).',
    ptRulesStandardTpl: 'Beléptetés és öltözet: a helyszín beléptetési rendje ({age}) · dress code: {dress}.',
    ptRulesPinetaTpl: 'Szigorú Under 30 szabály: kizárólag 18–29 év közötti vendégeknek (ellenőrzés fizetéskor és a bejáratnál) · dress code: {dress}.',
    ptRulesKidsTpl: 'Családi szabály: kizárólag legalább 1 azonos helyszínre szóló Felnőtt jeggyel együtt rendelhető.',
    ptRulesAddonTpl: 'Párosítási szabály: ugyanazon esemény alapcsomagjával együtt érvényes.',
    ptConcierge: 'Személyes Concierge gondoskodás: fizetés után a Concierge azonnal felveszi Önnel a kapcsolatot e-mailben (concierge@nightlifemilan.com) és WhatsAppon (+39 351 912 7047) az asztal elhelyezése, baráti rendelések összevonása, névlista, italok és allergiák egyeztetésére.',
    spHeadingTpl: 'Egyedül érkezik vagy megosztott {age} asztalt keres? Válassza a külön Single Pass csomagot itt: {venue}',
    spSeparationTpl: 'Teljesen elkülönítve a fenti privát foglalásoktól: a(z) {venue} Single Pass csomagjai egyedül érkezőknek készültek a(z) {age} korosztályban.',
    spPillar1Tpl: '{age} korosztályi illeszkedés: a Concierge kor és beszélt nyelvek alapján állítja össze a társaságot.',
    spPillar2Tpl: 'Social asztal vagy minicsoport itt: {venue}: garantált egyéni hely teljes asztal megvásárlása nélkül.',
    spPillar3: 'Koordinált WhatsApp minicsoport: ismerkedés az este előtt és közös találkozási pont a bejáratnál.',
    spPillar4: 'Azonnali személyes kapcsolat: a rendelés után a Concierge azonnal ír e-mailben és WhatsAppon.',
    spCardPt1Tpl: 'Belépés {arrival}-tól itt: {venue}: 1 egyéni Single Pass hely a(z) {age} korosztálynak ({detail}).',
    spCardPt2Tpl: 'Külön social asztal vagy WhatsApp minicsoport ({age}), elkülönítve a privát asztaloktól.',
    spCardPt3: 'Vásárlás után személyes Concierge munkatársunk azonnal keresi e-mailben és WhatsAppon.',
    infoCtaWhatsapp: 'Elérhetőség Egyeztetése WhatsApp Concierge-zsel',
    infoPointConcierge: 'Közvetlen segítség WhatsAppon (+39 351 912 7047) és e-mailben (concierge@nightlifemilan.com).',
  },
  ga: {
    eyebrowDinner: 'Dinnéar Mór Freastailte · Bord Príobháideach',
    eyebrowBuffet: 'Pacáiste Oifigiúil Buifé & Cóisire',
    eyebrowCombo: 'Pacáiste na hOíche Uile: Dinnéar + Bord VIP Príobháideach',
    eyebrowTable: 'Bord VIP Príobháideach in Áirithe',
    eyebrowTableKeep: 'Coinneáil an Bhoird Tar Éis an Dinnéir',
    eyebrowEntry: 'Ticéad Iontrála Aonair Oifigiúil',
    eyebrowKids: 'Ráta Oifigiúil Leanaí ag Bord an Teaghlaigh',
    eyebrowAddon: 'Breiseán Roghnach Ceangailte',
    eyebrowSpecial: 'Rogha Speisialta Oifigiúil',
    eyebrowInfo: 'Fiosrúchán Concierge / Ag an Doras',
    unitPerson: 'an duine',
    unitMinGuestsTpl: 'an duine · {min} aoi ar a laghad',
    unitPackage2: 'pacáiste iomlán do 2 aoi',
    unitTableGuestsTpl: 'an bord príobháideach · suas le {guests} aoi',
    unitTablePrivate: 'an bord príobháideach',
    unitTableKeep: 'forlíonadh boird',
    unitKids: 'an leanbh (le duine fásta amháin ar a laghad)',
    unitAddon: 'breiseán an duine',
    ptTimingTpl: 'Dáta, am agus seoladh: cead isteach ó {arrival} ({date}, uaireanta {hours}) ag {address}.',
    ptIncludedTableTpl: 'San áireamh leis an mbord príobháideach: bord suas le {guests} aoi le cead isteach tosaíochta agus seirbhís buidéal oifigiúil ({detail}).',
    ptIncludedTableKeepTpl: 'San áireamh leis an bhforlíonadh boird: coinneáil nó áirithint boird i ndiaidh meán oíche le seirbhís buidéal ({detail}).',
    ptIncludedDinnerTpl: 'San áireamh leis an dinnéar: bord príobháideach do do lánúin, teaghlach nó grúpa le biachlár agus cóisir ({detail}).',
    ptIncludedBuffetTpl: 'San áireamh leis an mbuifé: buifé Oíche Chinn Bhliana, sláinte mheán oíche agus cead isteach sa chóisir ({detail}).',
    ptIncludedEntryTpl: 'San áireamh leis an ticéad: cead isteach aonair ráthaithe le deoch/sláinte de réir an liosta oifigiúil ({detail}).',
    ptIncludedKidsTpl: 'San áireamh i ráta na leanaí: biachlár do leanaí agus suíochán ag bord príobháideach na dtuismitheoirí ({detail}).',
    ptIncludedAddonTpl: 'San áireamh leis an mbreiseán: seirbhís roghnach san ordú céanna leis an bpríomhphacáiste ({detail}).',
    ptRulesStandardTpl: 'Cead isteach & feisteas: polasaí dorais an ionaid ({age}) · cód feistis: {dress}.',
    ptRulesPinetaTpl: 'Riail dhian Faoi 30: d’aois 18–29 amháin arna fhíorú ag an íocaíocht agus ag an doras · feisteas: {dress}.',
    ptRulesKidsTpl: 'Riail teaghlaigh: le cur in áirithe in éineacht le ticéad Duine Fásta amháin ar a laghad san ordú céanna.',
    ptRulesAddonTpl: 'Riail nasctha: bailí in éineacht le príomhphacáiste na hócáide céanna.',
    ptConcierge: 'Cúram pearsanta Concierge: díreach tar éis íocaíochta déanann do Concierge teagmháil leat trí Ríomhphost (concierge@nightlifemilan.com) agus WhatsApp (+39 351 912 7047) maidir le suíomh an bhoird, orduithe cairde a nascadh, ainmneacha, buidéil agus ailléirgí.',
    spHeadingTpl: 'Ag freastal i d’aonar nó ag lorg boird roinnte {age}? Roghnaigh an Single Pass ar leith ag {venue}',
    spSeparationTpl: 'Scoite go hiomlán ó na háirithintí príobháideacha thuas: tá pacáistí Single Pass ag {venue} deartha d’aíonna aonair san aoisghrúpa {age}.',
    spPillar1Tpl: 'Aoisghrúpa {age}: comhordaithe ag an Concierge de réir aoise agus teangacha.',
    spPillar2Tpl: 'Bord Sóisialta nó Mionghrúpa ag {venue}: suíochán aonair ráthaithe gan bord iomlán a cheannach.',
    spPillar3: 'Mionghrúpa WhatsApp comhordaithe: aithne roimh ré agus pointe cruinnithe ag an doras.',
    spPillar4: 'Teagmháil phearsanta láithreach: díreach tar éis an ordaithe scríobhann an Concierge chugat ar Ríomhphost agus WhatsApp.',
    spCardPt1Tpl: 'Cead isteach ó {arrival} ag {venue}: 1 áit aonair Single Pass don aoisghrúpa {age} ({detail}).',
    spCardPt2Tpl: 'Bord sóisialta nó mionghrúpa WhatsApp {age}, ar leithligh ó bhoird phríobháideacha.',
    spCardPt3: 'Díreach tar éis ceannaigh déanann do Concierge teagmháil leat ar Ríomhphost agus WhatsApp.',
    infoCtaWhatsapp: 'Seiceáil Infhaighteacht ar WhatsApp Concierge',
    infoPointConcierge: 'Cúnamh díreach ar WhatsApp (+39 351 912 7047) agus Ríomhphost (concierge@nightlifemilan.com).',
  },
  lv: {
    eyebrowDinner: 'Pasniegtas Galā Vakariņas · Privāts Galdiņš',
    eyebrowBuffet: 'Oficiālā Bufetes un Ballītes Formula',
    eyebrowCombo: 'Visas Nakts Komplekts: Vakariņas + Privāts VIP Galdiņš',
    eyebrowTable: 'Privāts Rezervēts VIP Galdiņš',
    eyebrowTableKeep: 'Galdiņa Saglabāšana Pēc Pusnakts',
    eyebrowEntry: 'Oficiāla Individuālā Ieejas Biļete',
    eyebrowKids: 'Oficiālā Bērnu Cena pie Ģimenes Galdiņa',
    eyebrowAddon: 'Izvēles Papildpakalpojums Komplektam',
    eyebrowSpecial: 'Oficiālais Īpašais Piedāvājums',
    eyebrowInfo: 'Concierge Pieprasījums / Cena uz Vietas',
    unitPerson: 'par personu',
    unitMinGuestsTpl: 'par personu · vismaz {min} viesi',
    unitPackage2: 'pilns komplekts 2 viesiem',
    unitTableGuestsTpl: 'par privātu galdiņu · līdz {guests} viesiem',
    unitTablePrivate: 'par privātu galdiņu',
    unitTableKeep: 'piemaksa par galdiņu',
    unitKids: 'par bērnu (ar vismaz 1 pieaugušo)',
    unitAddon: 'piemaksa par personu',
    ptTimingTpl: 'Datums, laiks un adrese: ieeja no {arrival} ({date}, darba laiks {hours}), adrese: {address}.',
    ptIncludedTableTpl: 'Privātajā galdiņā iekļauts: galdiņš līdz {guests} viesiem, prioritāra ieeja un pudeļu serviss pēc oficiālā cenrāža ({detail}).',
    ptIncludedTableKeepTpl: 'Galdiņa piemaksā iekļauts: galdiņa saglabāšana vai rezervācija pēc vakariņām ar pudeļu servisu ({detail}).',
    ptIncludedDinnerTpl: 'Vakariņās iekļauts: privāts galdiņš jūsu pārim, ģimenei vai kompānijai ar ēdienkarti un ballīti ({detail}).',
    ptIncludedBuffetTpl: 'Bufetē iekļauts: Jaungada bufete, pusnakts tosts un ieeja ballītē ({detail}).',
    ptIncludedEntryTpl: 'Biļetē iekļauts: garantēta individuāla ieeja ar dzērienu/tostu pēc oficiālā cenrāža ({detail}).',
    ptIncludedKidsTpl: 'Bērnu cenā iekļauts: bērnu ēdienkarte un vieta pie vecāku privātā ģimenes galdiņa ({detail}).',
    ptIncludedAddonTpl: 'Papildpakalpojumā iekļauts: izvēles pakalpojums tajā pašā pasūtījumā kopā ar pamatkomplektu ({detail}).',
    ptRulesStandardTpl: 'Ieeja un apģērbs: vietas ieejas atlase ({age}) · dress code: {dress}.',
    ptRulesPinetaTpl: 'Stingrs Under 30 noteikums: tikai 18–29 g.v. viesiem (pārbaude pie apmaksas un pie ieejas) · dress code: {dress}.',
    ptRulesKidsTpl: 'Ģimenes noteikums: rezervē tikai kopā ar vismaz 1 Pieaugušā vietu tajā pašā pasūtījumā.',
    ptRulesAddonTpl: 'Kombinēšanas noteikums: derīgs kopā ar tā paša pasākuma pamatkomplektu.',
    ptConcierge: 'Personīgs Concierge atbalsts: uzreiz pēc maksājuma Concierge sazinās pa e-pastu (concierge@nightlifemilan.com) un WhatsApp (+39 351 912 7047) par galdiņa vietu, draugu pasūtījumu apvienošanu, vārdu sarakstu, pudelēm un alerģijām.',
    spHeadingTpl: 'Nākat viens vai meklējat kopīgu galdiņu {age}? Izvēlieties atsevišķo Single Pass vietā {venue}',
    spSeparationTpl: 'Pilnībā nodalīts no privātajām rezervācijām augstāk: {venue} Single Pass komplekti ir radīti solo viesiem vecuma grupā {age}.',
    spPillar1Tpl: 'Vecuma grupa {age}: Concierge atlase pēc vecuma un valodām.',
    spPillar2Tpl: 'Social galdiņš vai minigrupa vietā {venue}: garantēta individuāla vieta, nepērkot visu galdiņu.',
    spPillar3: 'Koordinēta WhatsApp minigrupa: iepazīšanās pirms vakara un kopīga tikšanās pie ieejas.',
    spPillar4: 'Tūlītēja saziņa: uzreiz pēc pasūtījuma Concierge raksta e-pastā un WhatsApp.',
    spCardPt1Tpl: 'Ieeja no {arrival} vietā {venue}: 1 individuāla Single Pass vieta grupai {age} ({detail}).',
    spCardPt2Tpl: 'Atsevišķs social galdiņš vai WhatsApp minigrupa {age}, nodalīti no privātajiem galdiņiem.',
    spCardPt3: 'Uzreiz pēc pirkuma personīgais Concierge sazinās pa e-pastu un WhatsApp.',
    infoCtaWhatsapp: 'Pārbaudīt Pieejamību WhatsApp Concierge',
    infoPointConcierge: 'Tiešs atbalsts WhatsApp (+39 351 912 7047) un e-pastā (concierge@nightlifemilan.com).',
  },
  lt: {
    eyebrowDinner: 'Patiekiama Šventinė Vakarienė · Privatus Staliukas',
    eyebrowBuffet: 'Oficialus Furšeto ir Vakarėlio Paketas',
    eyebrowCombo: 'Visos Nakties Paketas: Vakarienė + Privatus VIP Staliukas',
    eyebrowTable: 'Privatus Rezervuotas VIP Staliukas',
    eyebrowTableKeep: 'Staliuko Išsaugojimas Po Vidurnakčio',
    eyebrowEntry: 'Oficialus Individualus Bilietas',
    eyebrowKids: 'Oficiali Vaiko Kaina prie Šeimos Staliuko',
    eyebrowAddon: 'Pasirenkamas Priedas prie Paketo',
    eyebrowSpecial: 'Oficiali Speciali Formulė',
    eyebrowInfo: 'Concierge Užklausa / Kaina Vietoje',
    unitPerson: 'asmeniui',
    unitMinGuestsTpl: 'asmeniui · mažiausiai {min} svečiai',
    unitPackage2: 'pilnas paketas 2 svečiams',
    unitTableGuestsTpl: 'už privatų staliuką · iki {guests} svečių',
    unitTablePrivate: 'už privatų staliuką',
    unitTableKeep: 'staliuko priemoka',
    unitKids: 'vaikui (su bent 1 suaugusiuoju)',
    unitAddon: 'priemoka asmeniui',
    ptTimingTpl: 'Data, laikas ir adresas: įėjimas nuo {arrival} ({date}, laikas {hours}) adresu {address}.',
    ptIncludedTableTpl: 'Privatus staliukas apima: staliuką iki {guests} svečių, pirmenybinį įėjimą ir gėrimų butelius pagal oficialų kainyną ({detail}).',
    ptIncludedTableKeepTpl: 'Staliuko priedas apima: staliuko išsaugojimą ar rezervaciją po vakarienės su butelių aptarnavimu ({detail}).',
    ptIncludedDinnerTpl: 'Vakarienė apima: privatų staliuką porai, šeimai ar draugams su meniu ir vakarėliu ({detail}).',
    ptIncludedBuffetTpl: 'Furšetas apima: Naujųjų metų furšetą, vidurnakčio tostą ir įėjimą į vakarėlį ({detail}).',
    ptIncludedEntryTpl: 'Bilietas apima: garantuotą individualų įėjimą su gėrimu/tostu pagal oficialų kainyną ({detail}).',
    ptIncludedKidsTpl: 'Vaiko kaina apima: vaikišką meniu ir vietą prie tėvų privataus šeimos staliuko ({detail}).',
    ptIncludedAddonTpl: 'Priedas apima: pasirenkamą paslaugą tame pačiame užsakyme su pagrindiniu paketu ({detail}).',
    ptRulesStandardTpl: 'Įėjimas ir apranga: vietos durų atranka ({age}) · aprangos kodas: {dress}.',
    ptRulesPinetaTpl: 'Griežta Under 30 taisyklė: tik 18–29 m. svečiams (tikrinama mokant ir prie durų) · apranga: {dress}.',
    ptRulesKidsTpl: 'Šeimos taisyklė: užsakoma tik kartu su bent 1 Suaugusiojo vieta tame pačiame užsakyme.',
    ptRulesAddonTpl: 'Derinimo taisyklė: galioja kartu su to paties renginio pagrindiniu paketu.',
    ptConcierge: 'Asmeninė Concierge priežiūra: iškart po apmokėjimo Concierge susisiekia el. paštu (concierge@nightlifemilan.com) ir WhatsApp (+39 351 912 7047) dėl staliuko vietos, draugų užsakymų sujungimo, vardų sąrašo, gėrimų ir alergijų.',
    spHeadingTpl: 'Dalyvaujate vienas ar ieškote bendro staliuko {age}? Rinkitės atskirą Single Pass klube {venue}',
    spSeparationTpl: 'Visiškai atskirta nuo privačių rezervacijų aukščiau: {venue} Single Pass paketai skirti pavieniams svečiams amžiaus grupėje {age}.',
    spPillar1Tpl: 'Amžiaus grupė {age}: Concierge atranka pagal amžių ir kalbas.',
    spPillar2Tpl: 'Social staliukas arba minigrupė klube {venue}: garantuota vieta neperkant viso staliuko.',
    spPillar3: 'Koordinuojama WhatsApp minigrupė: susipažinimas prieš vakarą ir bendras susitikimas prie įėjimo.',
    spPillar4: 'Greitas žmogiškas ryšys: iškart po užsakymo Concierge parašo el. paštu ir WhatsApp.',
    spCardPt1Tpl: 'Įėjimas nuo {arrival} klube {venue}: 1 individuali Single Pass vieta grupei {age} ({detail}).',
    spCardPt2Tpl: 'Atskiras social staliukas arba WhatsApp minigrupė {age}, atskirai nuo privačių staliukų.',
    spCardPt3: 'Iškart po pirkimo asmeninis Concierge susisiekia el. paštu ir WhatsApp.',
    infoCtaWhatsapp: 'Tikrinti Užimtumą per WhatsApp Concierge',
    infoPointConcierge: 'Tiesioginė pagalba per WhatsApp (+39 351 912 7047) ir el. paštu (concierge@nightlifemilan.com).',
  },
  mt: {
    eyebrowDinner: 'Ikla Gala Servuta · Mejda Privata Riservata',
    eyebrowBuffet: 'Formula Uffiċjali Buffet u Festa',
    eyebrowCombo: 'Pakkett tal-Lejl Kollu: Ikla + Mejda VIP Privata',
    eyebrowTable: 'Mejda VIP Privata Riservata',
    eyebrowTableKeep: 'Żamma tal-Mejda Wara Nofsillejl',
    eyebrowEntry: 'Biljett Individwali Uffiċjali',
    eyebrowKids: 'Rata Uffiċjali tat-Tfal mal-Mejda tal-Familja',
    eyebrowAddon: 'Żieda Fakultattiva mal-Pakkett',
    eyebrowSpecial: 'Formula Speċjali Uffiċjali',
    eyebrowInfo: 'Talba lill-Concierge / Rata fil-Post',
    unitPerson: 'għal kull persuna',
    unitMinGuestsTpl: 'għal kull persuna · minimu {min} mistednin',
    unitPackage2: 'pakkett sħiħ għal 2 mistednin',
    unitTableGuestsTpl: 'għal kull mejda privata · sa {guests} mistednin',
    unitTablePrivate: 'għal kull mejda privata riservata',
    unitTableKeep: 'żieda għall-mejda riservata',
    unitKids: 'għal kull tifel/tifla (b’mill-inqas adult 1)',
    unitAddon: 'żieda għal kull persuna',
    ptTimingTpl: 'Data, ħin u indirizz: dħul minn {arrival} ({date}, ħinijiet {hours}) f’{address}.',
    ptIncludedTableTpl: 'X’jinkludi l-mejda privata: mejda esklussiva sa {guests} mistednin bi dħul prijoritarju u fliexken skont il-lista uffiċjali ({detail}).',
    ptIncludedTableKeepTpl: 'X’tinkludi ż-żieda tal-mejda: żamma jew riservazzjoni tal-mejda wara nofsillejl b’servizz tal-fliexken ({detail}).',
    ptIncludedDinnerTpl: 'X’tinkludi l-ikla: mejda privata riservata għall-koppja, familja jew grupp tiegħek bil-menu u l-festa ({detail}).',
    ptIncludedBuffetTpl: 'X’jinkludi l-buffet: buffet tal-Ewwel tas-Sena, brindisi f’nofsillejl u dħul għall-festa ({detail}).',
    ptIncludedEntryTpl: 'X’jinkludi l-biljett: dħul individwali garantit b’xarba/brindisi skont il-lista uffiċjali ({detail}).',
    ptIncludedKidsTpl: 'X’tinkludi r-rata tat-tfal: menu tat-tfal u post mal-mejda privata tal-familja ({detail}).',
    ptIncludedAddonTpl: 'X’tinkludi ż-żieda: servizz fakultattiv fl-istess ordni mal-pakkett ewlieni ({detail}).',
    ptRulesStandardTpl: 'Dħul u ilbies: selezzjoni fid-daħla ({age}) · dress code: {dress}.',
    ptRulesPinetaTpl: 'Regola stretta Under 30: esklussivament għal mistednin ta’ 18–29 sena verifikati fil-ħlas u fid-daħla · ilbies: {dress}.',
    ptRulesKidsTpl: 'Regola tal-familja: irid jiġi bbukkjat flimkien ma’ mill-inqas post 1 ta’ Adult fl-istess ordni.',
    ptRulesAddonTpl: 'Regola ta’ kombinazzjoni: validu flimkien mal-pakkett ewlieni tal-istess avveniment.',
    ptConcierge: 'Kura personali mill-Concierge: eżatt wara l-ħlas il-Concierge jikkuntattjak bl-Email (concierge@nightlifemilan.com) u WhatsApp (+39 351 912 7047) għall-pożizzjoni tal-mejda, għaqda ta’ ordnijiet ta’ ħbieb, ismijiet, fliexken u allerġiji.',
    spHeadingTpl: 'Ġej waħdek jew qed tfittex mejda kondiviża {age}? Agħżel is-Single Pass iddedikat f’{venue}',
    spSeparationTpl: 'Sezzjoni kompletament separata mill-prenotazzjonijiet privati ta’ hawn fuq: il-pakketti Single Pass f’{venue} huma maħsuba għal min jiġi waħdu fil-faxxa {age}.',
    spPillar1Tpl: 'Faxxa ta’ età {age}: imqassma mill-Concierge skont l-età u l-lingwi mitkellma.',
    spPillar2Tpl: 'Social Table jew Mini-Grupp f’{venue}: post individwali garantit mingħajr ma tixtri mejda sħiħa.',
    spPillar3: 'Mini-grupp WhatsApp ikkoordinat: introduzzjoni qabel il-lejla u punt ta’ laqgħa fid-daħla.',
    spPillar4: 'Kuntatt uman immedjat: wara l-ordni online il-Concierge jiktiblek bl-Email u WhatsApp.',
    spCardPt1Tpl: 'Dħul minn {arrival} f’{venue}: post 1 individwali Single Pass faxxa {age} ({detail}).',
    spCardPt2Tpl: 'Social table jew mini-grupp WhatsApp {age}, separat mill-imwejjed privati.',
    spCardPt3: 'Eżatt wara x-xiri l-Concierge personali jikkuntattjak bl-Email u WhatsApp.',
    infoCtaWhatsapp: 'Iċċekkja d-Disponibbiltà fuq WhatsApp Concierge',
    infoPointConcierge: 'Għajnuna diretta fuq WhatsApp (+39 351 912 7047) u Email (concierge@nightlifemilan.com).',
  },
  sk: {
    eyebrowDinner: 'Servírovaná Galavečera · Súkromný Stôl',
    eyebrowBuffet: 'Oficiálny Bufet a Párty Balík',
    eyebrowCombo: 'Celonočný Balík Večera + Súkromný VIP Stôl',
    eyebrowTable: 'Súkromný Rezervovaný VIP Stôl',
    eyebrowTableKeep: 'Ponechanie Rezervovaného Stola po Večeri',
    eyebrowEntry: 'Oficiálna Jednotlivá Vstupenka',
    eyebrowKids: 'Oficiálna Detská Sadzba pri Rodinnom Stole',
    eyebrowAddon: 'Voliteľný Doplnok k Balíku',
    eyebrowSpecial: 'Oficiálna Špeciálna Ponuka',
    eyebrowInfo: 'Dopyt cez Concierge / Na Mieste',
    unitPerson: 'na osobu',
    unitMinGuestsTpl: 'na osobu · minimálne {min} hostí',
    unitPackage2: 'kompletný balík pre 2 hostí',
    unitTableGuestsTpl: 'za súkromný stôl · do {guests} hostí',
    unitTablePrivate: 'za súkromný stôl',
    unitTableKeep: 'príplatok za stôl',
    unitKids: 'za dieťa (s min. 1 dospelým)',
    unitAddon: 'príplatok na osobu',
    ptTimingTpl: 'Dátum, čas a adresa: vstup od {arrival} ({date}, trvanie {hours}) na adrese {address}.',
    ptIncludedTableTpl: 'Čo zahŕňa súkromný stôl: vlastný stôl až pre {guests} hostí, prednostný vstup a fľašový servis podľa cenníka ({detail}).',
    ptIncludedTableKeepTpl: 'Čo zahŕňa príplatok za stôl: ponechanie alebo rezervácia stola po polnoci so servisom fliaš ({detail}).',
    ptIncludedDinnerTpl: 'Čo zahŕňa večera: súkromný stôl pre váš pár, rodinu alebo skupinu vrátane menu a párty ({detail}).',
    ptIncludedBuffetTpl: 'Čo zahŕňa bufet: silvestrovský bufet, polnočný prípitok a vstup na párty ({detail}).',
    ptIncludedEntryTpl: 'Čo zahŕňa vstupenka: garantovaný individuálny vstup s drinkom/prípitkom podľa cenníka ({detail}).',
    ptIncludedKidsTpl: 'Čo zahŕňa detská sadzba: detské menu a miesto pri súkromnom stole rodičov ({detail}).',
    ptIncludedAddonTpl: 'Čo zahŕňa doplnok: voliteľná služba v tej istej objednávke k hlavnému balíku ({detail}).',
    ptRulesStandardTpl: 'Vstup a dress code: vstupná selekcia podniku ({age}) · predpísané oblečenie: {dress}.',
    ptRulesPinetaTpl: 'Prísne pravidlo Under 30: výhradne pre hostí vo veku 18–29 rokov overených pri platbe aj pri vstupe · dress code: {dress}.',
    ptRulesKidsTpl: 'Rodinné pravidlo: rezervácia len spolu s aspoň 1 miestom pre Dospelého v tej istej objednávke.',
    ptRulesAddonTpl: 'Pravidlo kombinácie: platné spolu s hlavným balíkom toho istého podujatia.',
    ptConcierge: 'Osobná starostlivosť Concierge: ihneď po platbe vás Concierge kontaktuje e-mailom (concierge@nightlifemilan.com) a cez WhatsApp (+39 351 912 7047) ohľadom umiestnenia stola, spojenia objednávok priateľov, zoznamu mien, fliaš a alergií.',
    spHeadingTpl: 'Prichádzate sami alebo hľadáte zdieľaný stôl {age}? Vyberte si samostatný Single Pass v {venue}',
    spSeparationTpl: 'Sekcia úplne oddelená od súkromných rezervácií vyššie: balíky Single Pass v {venue} sú určené pre jednotlivcov vo vekovej skupine {age}.',
    spPillar1Tpl: 'Veková skupina {age}: zostavenie Conciergom podľa veku a jazykov.',
    spPillar2Tpl: 'Spoločenský stôl alebo miniskupina v {venue}: garantované miesto bez nutnosti kupovať celý stôl.',
    spPillar3: 'Koordinovaná WhatsApp miniskupina: zoznámenie pred večerom a spoločné stretnutie pri vstupe.',
    spPillar4: 'Okamžitý osobný kontakt: hneď po objednávke vám Concierge napíše e-mailom a cez WhatsApp.',
    spCardPt1Tpl: 'Vstup od {arrival} v {venue}: 1 individuálne miesto Single Pass kategórie {age} ({detail}).',
    spCardPt2Tpl: 'Samostatný spoločenský stôl alebo WhatsApp miniskupina {age}, oddelene od súkromných stolov.',
    spCardPt3: 'Ihneď po nákupe vás osobný Concierge kontaktuje e-mailom a cez WhatsApp.',
    infoCtaWhatsapp: 'Overiť Dostupnosť cez WhatsApp Concierge',
    infoPointConcierge: 'Priama podpora cez WhatsApp (+39 351 912 7047) a e-mail (concierge@nightlifemilan.com).',
  },
  sl: {
    eyebrowDinner: 'Postrežena Gala Večerja · Zasebna Miza',
    eyebrowBuffet: 'Uradni Bife in Zabava',
    eyebrowCombo: 'Celonočni Paket Večerja + Zasebna VIP Miza',
    eyebrowTable: 'Zasebna Rezervirana VIP Miza',
    eyebrowTableKeep: 'Ohranitev Rezervirane Mize po Večerji',
    eyebrowEntry: 'Uradna Posamezna Vstopnica',
    eyebrowKids: 'Uradna Otroška Cena pri Družinski Mizi',
    eyebrowAddon: 'Izbirni Dodatek k Paketu',
    eyebrowSpecial: 'Uradna Posebna Ponudba',
    eyebrowInfo: 'Povpraševanje Concierge / Na Lokaciji',
    unitPerson: 'na osebo',
    unitMinGuestsTpl: 'na osebo · najmanj {min} gostov',
    unitPackage2: 'celoten paket za 2 gosta',
    unitTableGuestsTpl: 'na zasebno mizo · do {guests} gostov',
    unitTablePrivate: 'na zasebno mizo',
    unitTableKeep: 'doplačilo za mizo',
    unitKids: 'na otroka (z vsaj 1 odraslim)',
    unitAddon: 'doplačilo na osebo',
    ptTimingTpl: 'Datum, ura in naslov: vstop od {arrival} ({date}, urnik {hours}) na naslovu {address}.',
    ptIncludedTableTpl: 'Kaj vključuje zasebna miza: miza do {guests} gostov s prednostnim vstopom in steklenicami po uradnem ceniku ({detail}).',
    ptIncludedTableKeepTpl: 'Kaj vključuje doplačilo za mizo: ohranitev ali rezervacija mize po polnoči s postrežbo steklenic ({detail}).',
    ptIncludedDinnerTpl: 'Kaj vključuje večerja: zasebna miza za vaš par, družino ali družbo z menijem in zabavo ({detail}).',
    ptIncludedBuffetTpl: 'Kaj vključuje bife: silvestrski bife, polnočna zdravica in vstop na zabavo ({detail}).',
    ptIncludedEntryTpl: 'Kaj vključuje vstopnica: zagotovljen posamezni vstop s pijačo/zdravico po uradnem ceniku ({detail}).',
    ptIncludedKidsTpl: 'Kaj vključuje otroška cena: otroški meni in sedež pri zasebni družinski mizi ({detail}).',
    ptIncludedAddonTpl: 'Kaj vključuje dodatek: izbirna storitev v istem naročilu ob glavnem paketu ({detail}).',
    ptRulesStandardTpl: 'Vstop in oblačila: selekcija pri vhodu ({age}) · dress code: {dress}.',
    ptRulesPinetaTpl: 'Stroga pravila Under 30: izključno za goste od 18 do 29 let s preverjanjem ob plačilu in pri vhodu · dress code: {dress}.',
    ptRulesKidsTpl: 'Družinsko pravilo: rezervacija le skupaj z vsaj 1 mestom za Odraslega v istem naročilu.',
    ptRulesAddonTpl: 'Pravilo kombiniranja: velja skupaj z osnovnim paketom istega dogodka.',
    ptConcierge: 'Osebna skrb Conciergea: takoj po plačilu vas Concierge kontaktira po e-pošti (concierge@nightlifemilan.com) in WhatsAppu (+39 351 912 7047) glede položaja mize, združitve naročil prijateljev, seznama imen, steklenic in alergij.',
    spHeadingTpl: 'Prihajate sami ali iščete deljeno mizo {age}? Izberite ločeni Single Pass v {venue}',
    spSeparationTpl: 'Povsem ločeno od zasebnih rezervacij zgoraj: paketi Single Pass v {venue} so namenjeni solo gostom v starostni skupini {age}.',
    spPillar1Tpl: 'Starostna skupina {age}: izbor Conciergea glede na starost in jezike.',
    spPillar2Tpl: 'Družabna miza ali miniskupina v {venue}: zagotovljeno posamezno mesto brez nakupa cele mize.',
    spPillar3: 'Koordinirana WhatsApp miniskupina: spoznavanje pred večerom in skupno zbirno mesto pri vhodu.',
    spPillar4: 'Takojšen osebni stik: takoj po naročilu vam Concierge piše po e-pošti in WhatsAppu.',
    spCardPt1Tpl: 'Vstop od {arrival} v {venue}: 1 posamezno mesto Single Pass skupine {age} ({detail}).',
    spCardPt2Tpl: 'Ločena družabna miza ali WhatsApp miniskupina {age}, ločeno od zasebnih miz.',
    spCardPt3: 'Takoj po nakupu vas osebni Concierge kontaktira po e-pošti in WhatsAppu.',
    infoCtaWhatsapp: 'Preveri Razpoložljivost prek WhatsApp Conciergea',
    infoPointConcierge: 'Neposredna pomoč prek WhatsAppa (+39 351 912 7047) in e-pošte (concierge@nightlifemilan.com).',
  },
  sv: {
    eyebrowDinner: 'Serverad Galamiddag · Privat Reserverat Bord',
    eyebrowBuffet: 'Officiell Buffé- & Festformel',
    eyebrowCombo: 'Helnattspaket Middag + Privat VIP-Bord',
    eyebrowTable: 'Privat Reserverat VIP-Bord',
    eyebrowTableKeep: 'Bordsuppgradering Efter Midnatt',
    eyebrowEntry: 'Officiell Individuell Biljett',
    eyebrowKids: 'Officiellt Barnpris vid Familjebordet',
    eyebrowAddon: 'Valfritt Kopplat Tillägg',
    eyebrowSpecial: 'Officiellt Specialpaket',
    eyebrowInfo: 'Concierge-Förfrågan / Pris på Plats',
    unitPerson: 'per person',
    unitMinGuestsTpl: 'per person · minst {min} gäster',
    unitPackage2: 'komplett paket för 2 gäster',
    unitTableGuestsTpl: 'per privat bord · upp till {guests} gäster',
    unitTablePrivate: 'per privat reserverat bord',
    unitTableKeep: 'bordsuppgradering',
    unitKids: 'per barn (med minst 1 vuxen)',
    unitAddon: 'tillägg per person',
    ptTimingTpl: 'Datum, tid och adress: entré från kl. {arrival} ({date}, öppettider {hours}) på {address}.',
    ptIncludedTableTpl: 'Privat bord inkluderar: eget bord för upp till {guests} gäster med prioriterad entré och flaskservice enligt officiell prislista ({detail}).',
    ptIncludedTableKeepTpl: 'Bordsuppgradering inkluderar: behåll eller reservera bordet efter middagen med flaskservice ({detail}).',
    ptIncludedDinnerTpl: 'Middagen inkluderar: privat bord för par, familj eller sällskap med meny och festinträde ({detail}).',
    ptIncludedBuffetTpl: 'Buffén inkluderar: nyårsbuffé, midnattsskål och inträde till festen ({detail}).',
    ptIncludedEntryTpl: 'Biljetten inkluderar: garanterad individuell entré med drink/skål enligt officiell prislista ({detail}).',
    ptIncludedKidsTpl: 'Barnpriset inkluderar: barnmeny och plats vid föräldrarnas privata familjebord ({detail}).',
    ptIncludedAddonTpl: 'Tillägget inkluderar: valfri tjänst i samma beställning som huvudpaketet ({detail}).',
    ptRulesStandardTpl: 'Entré & klädkod: lokalens dörrpolicy ({age}) · klädkod: {dress}.',
    ptRulesPinetaTpl: 'Strikt Under-30-regel: endast för gäster 18–29 år verifierade vid betalning och i dörren · klädkod: {dress}.',
    ptRulesKidsTpl: 'Familjeregel: bokas tillsammans med minst 1 vuxenplats på samma ställe i samma beställning.',
    ptRulesAddonTpl: 'Kombinationsregel: gäller tillsammans med huvudpaketet för samma evenemang.',
    ptConcierge: 'Personlig Concierge-uppföljning: direkt efter betalning kontaktar din Concierge dig via e-post (concierge@nightlifemilan.com) och WhatsApp (+39 351 912 7047) för bordsplacering, sammanslagning med vänner, gästlista, flaskor och allergier.',
    spHeadingTpl: 'Kommer du ensam eller söker du ett delat bord {age}? Välj det separata Single Pass på {venue}',
    spSeparationTpl: 'Helt separerat från de privata bokningarna ovan: Single Pass-paketen på {venue} är skapade för sologäster i åldersgruppen {age}.',
    spPillar1Tpl: 'Åldersgrupp {age}: matchning av Conciergen efter ålder och språk.',
    spPillar2Tpl: 'Social Table eller minigrupp på {venue}: garanterad individuell plats utan att boka ett helt bord.',
    spPillar3: 'Koordinerad WhatsApp-minigrupp: lär känna gruppen i förväg och möts vid entrén.',
    spPillar4: 'Omedelbar personlig kontakt: direkt efter bokning skriver Conciergen via e-post och WhatsApp.',
    spCardPt1Tpl: 'Entré från kl. {arrival} på {venue}: 1 individuell Single Pass-plats ålder {age} ({detail}).',
    spCardPt2Tpl: 'Separat social table eller WhatsApp-minigrupp {age}, skilt från privata bord.',
    spCardPt3: 'Direkt efter köpet kontaktar din personliga Concierge dig via e-post och WhatsApp.',
    infoCtaWhatsapp: 'Kontrollera Tillgänglighet via WhatsApp Concierge',
    infoPointConcierge: 'Direkt hjälp via WhatsApp (+39 351 912 7047) och e-post (concierge@nightlifemilan.com).',
  },
  no: {
    eyebrowDinner: 'Servert Gallamiddag · Privat Reservert Bord',
    eyebrowBuffet: 'Offisiell Buffé- & Festpakke',
    eyebrowCombo: 'Helnattspakke Middag + Privat VIP-Bord',
    eyebrowTable: 'Privat Reservert VIP-Bord',
    eyebrowTableKeep: 'Bordoppgradering Etter Midnatt',
    eyebrowEntry: 'Offisiell Enkeltbillett',
    eyebrowKids: 'Offisiell Barnepris ved Familiebordet',
    eyebrowAddon: 'Valgfritt Tilknyttet Tillegg',
    eyebrowSpecial: 'Offisiell Spesialpakke',
    eyebrowInfo: 'Concierge-Forespørsel / Pris i Døren',
    unitPerson: 'per person',
    unitMinGuestsTpl: 'per person · minst {min} gjester',
    unitPackage2: 'komplett pakke for 2 gjester',
    unitTableGuestsTpl: 'per privat bord · opptil {guests} gjester',
    unitTablePrivate: 'per privat reservert bord',
    unitTableKeep: 'bordoppgradering',
    unitKids: 'per barn (med minst 1 voksen)',
    unitAddon: 'tillegg per person',
    ptTimingTpl: 'Dato, tid og adresse: inngang fra kl. {arrival} ({date}, åpningstid {hours}) på {address}.',
    ptIncludedTableTpl: 'Privat bord inkluderer: eget bord for opptil {guests} gjester med prioritert inngang og flaskeservice iht. offisiell prisliste ({detail}).',
    ptIncludedTableKeepTpl: 'Bordoppgradering inkluderer: behold eller reserver bordet etter middagen med flaskeservice ({detail}).',
    ptIncludedDinnerTpl: 'Middagen inkluderer: privat bord for par, familie eller gruppe med meny og festadgang ({detail}).',
    ptIncludedBuffetTpl: 'Bufféen inkluderer: nyttårsbuffé, midnattsskål og adgang til festen ({detail}).',
    ptIncludedEntryTpl: 'Billetten inkluderer: garantert individuell inngang med drikke/skål iht. offisiell prisliste ({detail}).',
    ptIncludedKidsTpl: 'Barneprisen inkluderer: barnemeny og plass ved foreldrenes private familiebord ({detail}).',
    ptIncludedAddonTpl: 'Tillegget inkluderer: valgfri tjeneste i samme bestilling som hovedpakken ({detail}).',
    ptRulesStandardTpl: 'Inngang & antrekk: stedets dørpolitikk ({age}) · kleskode: {dress}.',
    ptRulesPinetaTpl: 'Streng Under-30-regel: kun for gjester 18–29 år verifisert ved betaling og i døren · kleskode: {dress}.',
    ptRulesKidsTpl: 'Familieregel: må bestilles sammen med minst 1 voksenplass på samme sted i samme bestilling.',
    ptRulesAddonTpl: 'Kombinasjonsregel: gyldig sammen med hovedpakken for samme arrangement.',
    ptConcierge: 'Personlig Concierge-oppfølging: rett etter betaling kontakter din Concierge deg via e-post (concierge@nightlifemilan.com) og WhatsApp (+39 351 912 7047) om bordplassering, samling av venners bestillinger, gjesteliste, flasker og allergier.',
    spHeadingTpl: 'Kommer du alene eller ønsker du et delt bord {age}? Velg det separate Single Pass hos {venue}',
    spSeparationTpl: 'Helt adskilt fra de private bestillingene ovenfor: Single Pass-pakkene hos {venue} er laget for sologjester i aldersgruppen {age}.',
    spPillar1Tpl: 'Aldersgruppe {age}: satt sammen av Conciergen etter alder og språk.',
    spPillar2Tpl: 'Social Table eller minigruppe hos {venue}: garantert enkeltplass uten å kjøpe et helt bord.',
    spPillar3: 'Koordinert WhatsApp-minigruppe: bli kjent på forhånd og møt opp samlet ved inngangen.',
    spPillar4: 'Umiddelbar personlig kontakt: rett etter bestilling skriver Conciergen på e-post og WhatsApp.',
    spCardPt1Tpl: 'Inngang fra kl. {arrival} hos {venue}: 1 individuell Single Pass-plass alder {age} ({detail}).',
    spCardPt2Tpl: 'Eget social table eller WhatsApp-minigruppe {age}, adskilt fra private bord.',
    spCardPt3: 'Rett etter kjøp kontakter din personlige Concierge deg på e-post og WhatsApp.',
    infoCtaWhatsapp: 'Sjekk Tilgjengelighet via WhatsApp Concierge',
    infoPointConcierge: 'Direkte hjelp via WhatsApp (+39 351 912 7047) og e-post (concierge@nightlifemilan.com).',
  },
  is: {
    eyebrowDinner: 'Borinn Fram Hátíðarkvöldverður · Einkaborð',
    eyebrowBuffet: 'Opinber Hlaðborðs- og Veislupakki',
    eyebrowCombo: 'Heilsnæturpakki: Kvöldverður + Einkaborð VIP',
    eyebrowTable: 'Frátekið VIP Einkaborð',
    eyebrowTableKeep: 'Borðhald Eftir Miðnætti',
    eyebrowEntry: 'Opinber Einstaklingsmiði',
    eyebrowKids: 'Opinbert Barnagjald við Fjölskylduborð',
    eyebrowAddon: 'Valfrjáls Viðbót við Pakka',
    eyebrowSpecial: 'Opinber Sérpakki',
    eyebrowInfo: 'Concierge Fyrirspurn / Verð á Staðnum',
    unitPerson: 'á mann',
    unitMinGuestsTpl: 'á mann · að lágmarki {min} gestir',
    unitPackage2: 'heildarpakki fyrir 2 gesti',
    unitTableGuestsTpl: 'á einkaborð · allt að {guests} gestir',
    unitTablePrivate: 'á frátekið einkaborð',
    unitTableKeep: 'borðviðbót',
    unitKids: 'á barn (með a.m.k. 1 fullorðnum)',
    unitAddon: 'viðbót á mann',
    ptTimingTpl: 'Dagsetning, tími og staður: aðgangur frá {arrival} ({date}, opnunartími {hours}) að {address}.',
    ptIncludedTableTpl: 'Einkaborð inniheldur: borð fyrir allt að {guests} gesti með forgangsaðgangi og flöskum skv. verðskrá ({detail}).',
    ptIncludedTableKeepTpl: 'Borðviðbót inniheldur: borðhald eða frátekningu eftir kvöldverð með flöskuþjónustu ({detail}).',
    ptIncludedDinnerTpl: 'Kvöldverður inniheldur: einkaborð fyrir par, fjölskyldu eða hóp með matseðli og veislu ({detail}).',
    ptIncludedBuffetTpl: 'Hlaðborð inniheldur: áramótahlaðborð, miðnætursskál og aðgang að veislu ({detail}).',
    ptIncludedEntryTpl: 'Miði inniheldur: tryggðan einstaklingsaðgang með drykk/skál skv. opinberri verðskrá ({detail}).',
    ptIncludedKidsTpl: 'Barnagjald inniheldur: barnamatseðil og sæti við einkaborð fjölskyldunnar ({detail}).',
    ptIncludedAddonTpl: 'Viðbót inniheldur: valfrjálsa þjónustu í sömu pöntun og aðalpakkinn ({detail}).',
    ptRulesStandardTpl: 'Aðgangur & klæðaburður: dyraregla staðarins ({age}) · klæðaburður: {dress}.',
    ptRulesPinetaTpl: 'Ströng Under-30 regla: eingöngu fyrir 18–29 ára gesti staðfest við greiðslu og við dyr · klæðaburður: {dress}.',
    ptRulesKidsTpl: 'Fjölskylduregla: bóist eingöngu með a.m.k. 1 fullorðinssæti á sama stað í sömu pöntun.',
    ptRulesAddonTpl: 'Samsetningarregla: gildir með aðalpakka sama viðburðar.',
    ptConcierge: 'Persónuleg Concierge þjónusta: strax eftir greiðslu hefur Concierge samband í tölvupósti (concierge@nightlifemilan.com) og WhatsApp (+39 351 912 7047) varðandi borðaval, sameiningu pantana vina, gestalista, flöskur og ofnæmi.',
    spHeadingTpl: 'Mætir þú ein(n) eða leitar að sameiginlegu borði {age}? Veldu sérstaka Single Pass á {venue}',
    spSeparationTpl: 'Algjörlega aðskilið frá einkabókunum hér að ofan: Single Pass pakkar á {venue} eru hannaðir fyrir einstaklinga á aldrinum {age}.',
    spPillar1Tpl: 'Aldurshópur {age}: parað af Concierge eftir aldri og tungumálum.',
    spPillar2Tpl: 'Social borð eða smáhópur á {venue}: tryggt einstaklingssæti án þess að kaupa heilt borð.',
    spPillar3: 'Samræmdur WhatsApp smáhópur: kynnst fyrir kvöldið og sameiginlegur fundarstaður við inngang.',
    spPillar4: 'Tafarlaus persónuleg samskipti: strax eftir pöntun skrifar Concierge í tölvupósti og WhatsApp.',
    spCardPt1Tpl: 'Aðgangur frá {arrival} á {venue}: 1 einstaklingssæti Single Pass aldur {age} ({detail}).',
    spCardPt2Tpl: 'Sérstakt social borð eða WhatsApp smáhópur {age}, aðskilið frá einkaborðum.',
    spCardPt3: 'Strax eftir kaup hefur persónulegur Concierge samband í tölvupósti og WhatsApp.',
    infoCtaWhatsapp: 'Athuga Laus Sæti í gegnum WhatsApp Concierge',
    infoPointConcierge: 'Bein aðstoð á WhatsApp (+39 351 912 7047) og í tölvupósti (concierge@nightlifemilan.com).',
  },
  sq: {
    eyebrowDinner: 'Darkë Gala e Shërbyer · Tavolinë Private e Rezervuar',
    eyebrowBuffet: 'Formula Zyrtare Bufe & Festë',
    eyebrowCombo: 'Paketë Gjithë Natën: Darkë + Tavolinë VIP Private',
    eyebrowTable: 'Tavolinë VIP Private e Rezervuar',
    eyebrowTableKeep: 'Mbajtja e Tavolinës së Rezervuar Pas Darke',
    eyebrowEntry: 'Biletë Hyrjeje Individuale Zyrtare',
    eyebrowKids: 'Tarifë Zyrtare për Fëmijë në Tavolinën Familjare',
    eyebrowAddon: 'Shtesë Opsionale e Lidhur me Paketën',
    eyebrowSpecial: 'Formulë Speciale Zyrtare',
    eyebrowInfo: 'Kërkesë Concierge / Tarifë në Hyrje',
    unitPerson: 'për person',
    unitMinGuestsTpl: 'për person · minimumi {min} të ftuar',
    unitPackage2: 'paketë e plotë për 2 persona',
    unitTableGuestsTpl: 'për tavolinë private · deri në {guests} të ftuar',
    unitTablePrivate: 'për tavolinë private të rezervuar',
    unitTableKeep: 'shtesë për tavolinë',
    unitKids: 'për fëmijë (me të paktën 1 të rritur)',
    unitAddon: 'shtesë për person',
    ptTimingTpl: 'Data, ora dhe adresa: hyrja nga {arrival} ({date}, orari {hours}) në {address}.',
    ptIncludedTableTpl: 'Çfarë përfshin tavolina private: tavolinë ekskluzive deri në {guests} persona me hyrje prioritare dhe shishe sipas listës zyrtare ({detail}).',
    ptIncludedTableKeepTpl: 'Çfarë përfshin shtesa e tavolinës: mbajtja ose rezervimi i tavolinës pas mesnate me shërbim shishesh ({detail}).',
    ptIncludedDinnerTpl: 'Çfarë përfshin darka: tavolinë private për çiftin, familjen ose grupin tuaj me menu zyrtare dhe festë ({detail}).',
    ptIncludedBuffetTpl: 'Çfarë përfshin bufeja: bufe e Vitit të Ri, dolli në mesnatë dhe hyrje në festë ({detail}).',
    ptIncludedEntryTpl: 'Çfarë përfshin bileta: hyrje individuale e garantuar me pije/dolli sipas çmimores zyrtare ({detail}).',
    ptIncludedKidsTpl: 'Çfarë përfshin tarifa e fëmijëve: menu për fëmijë dhe vend në tavolinën private të prindërve ({detail}).',
    ptIncludedAddonTpl: 'Çfarë përfshin shtesa: shërbim opsional në të njëjtën porosi me paketën kryesore ({detail}).',
    ptRulesStandardTpl: 'Hyrja dhe veshja: përzgjedhja në hyrje të lokalit ({age}) · kodi i veshjes: {dress}.',
    ptRulesPinetaTpl: 'Rregull strikt Under 30: vetëm për të ftuar 18–29 vjeç të verifikuar në pagesë dhe në hyrje · veshja: {dress}.',
    ptRulesKidsTpl: 'Rregulli familjar: rezervohet vetëm së bashku me të paktën 1 vend për të Rritur në të njëjtën porosi.',
    ptRulesAddonTpl: 'Rregulli i kombinimit: i vlefshëm së bashku me paketën bazë të të njëjtit event.',
    ptConcierge: 'Kujdes personal nga Concierge: menjëherë pas pagesës Concierge ju kontakton me Email (concierge@nightlifemilan.com) dhe WhatsApp (+39 351 912 7047) për pozicionin e tavolinës, bashkimin e porosive të miqve, listën e emrave, shishet dhe alergjitë.',
    spHeadingTpl: 'Vini vetëm apo kërkoni tavolinë të përbashkët {age}? Zgjidhni Single Pass të dedikuar në {venue}',
    spSeparationTpl: 'Seksion plotësisht i ndarë nga rezervimet private më sipër: paketat Single Pass në {venue} janë krijuar për mysafirët solo të grupmoshës {age}.',
    spPillar1Tpl: 'Grupmosha {age}: përzgjedhje nga Concierge sipas moshës dhe gjuhëve.',
    spPillar2Tpl: 'Tavolinë Sociale ose Minigrup në {venue}: vend individual i garantuar pa blerë një tavolinë të tërë.',
    spPillar3: 'Minigrup i koordinuar WhatsApp: njohje para mbrëmjes dhe pikë takimi në hyrje.',
    spPillar4: 'Kontakt i menjëhershëm njerëzor: menjëherë pas porosisë Concierge ju shkruan në Email dhe WhatsApp.',
    spCardPt1Tpl: 'Hyrja nga {arrival} në {venue}: 1 vend individual Single Pass grupmosha {age} ({detail}).',
    spCardPt2Tpl: 'Tavolinë sociale ose minigrup WhatsApp {age}, i ndarë nga tavolinat private.',
    spCardPt3: 'Menjëherë pas blerjes Concierge personal ju kontakton me Email dhe WhatsApp.',
    infoCtaWhatsapp: 'Kontrollo Disponueshmërinë në WhatsApp Concierge',
    infoPointConcierge: 'Ndihmë direkte në WhatsApp (+39 351 912 7047) dhe Email (concierge@nightlifemilan.com).',
  },
  sr: {
    eyebrowDinner: 'Poslužena Gala Večera · Privatni Sto',
    eyebrowBuffet: 'Zvanični Švedski Sto i Žurka',
    eyebrowCombo: 'Celonoćni Paket Večera + Privatni VIP Sto',
    eyebrowTable: 'Privatni Rezervisani VIP Sto',
    eyebrowTableKeep: 'Zadržavanje Rezervisanog Stola Posle Večere',
    eyebrowEntry: 'Zvanična Pojedinačna Ulaznica',
    eyebrowKids: 'Zvanična Dečja Cena za Porodičnim Stolom',
    eyebrowAddon: 'Opcioni Dodatak uz Paket',
    eyebrowSpecial: 'Zvanična Specijalna Ponuda',
    eyebrowInfo: 'Concierge Upit / Na Ulazu',
    unitPerson: 'po osobi',
    unitMinGuestsTpl: 'po osobi · najmanje {min} gostiju',
    unitPackage2: 'kompletan paket za 2 osobe',
    unitTableGuestsTpl: 'po privatnom stolu · do {guests} gostiju',
    unitTablePrivate: 'po privatnom stolu',
    unitTableKeep: 'doplata za sto',
    unitKids: 'po detetu (uz min. 1 odraslu osobu)',
    unitAddon: 'dodatak po osobi',
    ptTimingTpl: 'Datum, vreme i adresa: ulaz od {arrival} ({date}, trajanje {hours}) na adresi {address}.',
    ptIncludedTableTpl: 'Šta uključuje privatni sto: sto do {guests} gostiju uz prioritetni ulaz i flaše po zvaničnom cenovniku ({detail}).',
    ptIncludedTableKeepTpl: 'Šta uključuje doplata za sto: zadržavanje ili rezervacija stola posle ponoći uz servis flaša ({detail}).',
    ptIncludedDinnerTpl: 'Šta uključuje večera: privatni sto za vaš par, porodicu ili društvo uz meni i žurku ({detail}).',
    ptIncludedBuffetTpl: 'Šta uključuje bife: novogodišnji bife, ponoćna zdravica i ulaz na žurku ({detail}).',
    ptIncludedEntryTpl: 'Šta uključuje ulaznica: garantovan pojedinačni ulaz uz piće/zdravicu po zvaničnom cenovniku ({detail}).',
    ptIncludedKidsTpl: 'Šta uključuje dečja cena: dečji meni i mesto za privatnim porodičnim stolom ({detail}).',
    ptIncludedAddonTpl: 'Šta uključuje dodatak: opciona usluga u istoj porudžbini uz glavni paket ({detail}).',
    ptRulesStandardTpl: 'Ulaz i odevanje: selekcija na ulazu ({age}) · dress code: {dress}.',
    ptRulesPinetaTpl: 'Stroga Under 30 pravila: isključivo za goste od 18 do 29 godina uz proveru pri plaćanju i na ulazu · dress code: {dress}.',
    ptRulesKidsTpl: 'Porodično pravilo: rezerviše se isključivo uz bar 1 mesto za Odrasle za isti klub u istoj porudžbini.',
    ptRulesAddonTpl: 'Pravilo kombinovanja: važi uz osnovni paket istog događaja.',
    ptConcierge: 'Lična Concierge podrška: odmah nakon uplate vaš Concierge vam se javlja putem e-pošte (concierge@nightlifemilan.com) i WhatsAppa (+39 351 912 7047) za poziciju stola, spajanje porudžbina prijatelja, spisak imena, flaše i alergije.',
    spHeadingTpl: 'Dolazite sami ili tražite zajednički sto {age}? Izaberite zasebni Single Pass u klubu {venue}',
    spSeparationTpl: 'Potpuno odvojeno od privatnih rezervacija iznad: Single Pass paketi u {venue} namenjeni su solo gostima uzrasta {age}.',
    spPillar1Tpl: 'Uzrasna grupa {age}: pažljiv raspored Conciergea prema godinama i jezicima.',
    spPillar2Tpl: 'Društveni sto ili mini-grupa u {venue}: garantovano pojedinačno mesto bez zakupa celog stola.',
    spPillar3: 'Koordinisana WhatsApp mini-grupa: upoznavanje pre večeri i zajedničko mesto okupljanja.',
    spPillar4: 'Direktan kontakt: odmah nakon online porudžbine Concierge vam piše putem e-pošte i WhatsAppa.',
    spCardPt1Tpl: 'Ulaz od {arrival} u {venue}: 1 pojedinačno Single Pass mesto za uzrast {age} ({detail}).',
    spCardPt2Tpl: 'Zaseban društveni sto ili WhatsApp mini-grupa {age}, odvojeno od privatnih stolova.',
    spCardPt3: 'Odmah nakon kupovine lični Concierge vas kontaktira putem e-pošte i WhatsAppa.',
    infoCtaWhatsapp: 'Proveri Dostupnost putem WhatsApp Conciergea',
    infoPointConcierge: 'Direktna podrška putem WhatsAppa (+39 351 912 7047) i e-pošte (concierge@nightlifemilan.com).',
  },
  bs: {
    eyebrowDinner: 'Poslužena Gala Večera · Privatni Stol',
    eyebrowBuffet: 'Zvanični Buffet i Party Paket',
    eyebrowCombo: 'Cjelonoćni Paket Večera + Privatni VIP Stol',
    eyebrowTable: 'Privatni Rezervisani VIP Stol',
    eyebrowTableKeep: 'Zadržavanje Rezervisanog Stola Nakon Večere',
    eyebrowEntry: 'Zvanična Pojedinačna Ulaznica',
    eyebrowKids: 'Zvanična Dječija Cijena za Porodičnim Stolom',
    eyebrowAddon: 'Opcioni Dodatak uz Paket',
    eyebrowSpecial: 'Zvanična Posebna Ponuda',
    eyebrowInfo: 'Concierge Upit / Na Ulazu',
    unitPerson: 'po osobi',
    unitMinGuestsTpl: 'po osobi · najmanje {min} gostiju',
    unitPackage2: 'kompletan paket za 2 osobe',
    unitTableGuestsTpl: 'po privatnom stolu · do {guests} gostiju',
    unitTablePrivate: 'po privatnom stolu',
    unitTableKeep: 'doplata za stol',
    unitKids: 'po djetetu (uz min. 1 odraslu osobu)',
    unitAddon: 'dodatak po osobi',
    ptTimingTpl: 'Datum, vrijeme i adresa: ulaz od {arrival} ({date}, trajanje {hours}) na adresi {address}.',
    ptIncludedTableTpl: 'Šta uključuje privatni stol: stol do {guests} gostiju uz prioritetni ulaz i flaše po zvaničnom cjenovniku ({detail}).',
    ptIncludedTableKeepTpl: 'Šta uključuje doplata za stol: zadržavanje ili rezervacija stola poslije ponoći uz servis flaša ({detail}).',
    ptIncludedDinnerTpl: 'Šta uključuje večera: privatni stol za vaš par, porodicu ili društvo uz meni i zabavu ({detail}).',
    ptIncludedBuffetTpl: 'Šta uključuje buffet: novogodišnji buffet, ponoćna zdravica i ulaz na zabavu ({detail}).',
    ptIncludedEntryTpl: 'Šta uključuje ulaznica: garantovan pojedinačni ulaz uz piće/zdravicu po zvaničnom cjenovniku ({detail}).',
    ptIncludedKidsTpl: 'Šta uključuje dječija cijena: dječiji meni i mjesto za privatnim porodičnim stolom ({detail}).',
    ptIncludedAddonTpl: 'Šta uključuje dodatak: opciona usluga u istoj narudžbi uz glavni paket ({detail}).',
    ptRulesStandardTpl: 'Ulaz i odijevanje: selekcija na ulazu ({age}) · dress code: {dress}.',
    ptRulesPinetaTpl: 'Stroga Under 30 pravila: isključivo za goste od 18 do 29 godina uz provjeru pri plaćanju i na ulazu · dress code: {dress}.',
    ptRulesKidsTpl: 'Porodično pravilo: rezerviše se isključivo uz bar 1 mjesto za Odrasle za isti klub u istoj narudžbi.',
    ptRulesAddonTpl: 'Pravilo kombinovanja: važi uz osnovni paket istog događaja.',
    ptConcierge: 'Lična Concierge podrška: odmah nakon uplate vaš Concierge vam se javlja putem e-maila (concierge@nightlifemilan.com) i WhatsAppa (+39 351 912 7047) za poziciju stola, spajanje narudžbi prijatelja, spisak imena, flaše i alergije.',
    spHeadingTpl: 'Dolazite sami ili tražite zajednički stol {age}? Odaberite zasebni Single Pass u klubu {venue}',
    spSeparationTpl: 'Potpuno odvojeno od privatnih rezervacija iznad: Single Pass paketi u {venue} namijenjeni su solo gostima dobne skupine {age}.',
    spPillar1Tpl: 'Dobna skupina {age}: pažljiv raspored Conciergea prema godinama i jezicima.',
    spPillar2Tpl: 'Društveni stol ili mini-grupa u {venue}: garantovano pojedinačno mjesto bez zakupa cijelog stola.',
    spPillar3: 'Koordinisana WhatsApp mini-grupa: upoznavanje prije večeri i zajedničko mjesto okupljanja.',
    spPillar4: 'Direktan kontakt: odmah nakon online narudžbe Concierge vam piše putem e-maila i WhatsAppa.',
    spCardPt1Tpl: 'Ulaz od {arrival} u {venue}: 1 pojedinačno Single Pass mjesto za dob {age} ({detail}).',
    spCardPt2Tpl: 'Zaseban društveni stol ili WhatsApp mini-grupa {age}, odvojeno od privatnih stolova.',
    spCardPt3: 'Odmah nakon kupovine lični Concierge vas kontaktira putem e-maila i WhatsAppa.',
    infoCtaWhatsapp: 'Provjeri Dostupnost putem WhatsApp Conciergea',
    infoPointConcierge: 'Direktna podrška putem WhatsAppa (+39 351 912 7047) i e-maila (concierge@nightlifemilan.com).',
  },
  mk: {
    eyebrowDinner: 'Сервирана Гала Вечера · Приватна Маса',
    eyebrowBuffet: 'Официјална Шведска Маса и Забава',
    eyebrowCombo: 'Целоноќен Пакет Вечера + Приватна VIP Маса',
    eyebrowTable: 'Приватна Резервирана VIP Маса',
    eyebrowTableKeep: 'Задржување на Маса По Полноќ',
    eyebrowEntry: 'Официјален Поединечен Билет',
    eyebrowKids: 'Официјална Детска Тарифа на Семејна Маса',
    eyebrowAddon: 'Дополнителна Опција кон Пакетот',
    eyebrowSpecial: 'Официјална Специјална Понуда',
    eyebrowInfo: 'Барање до Concierge / На Влез',
    unitPerson: 'по лице',
    unitMinGuestsTpl: 'по лице · минимум {min} гости',
    unitPackage2: 'комплетен пакет за 2 лица',
    unitTableGuestsTpl: 'по приватна маса · до {guests} гости',
    unitTablePrivate: 'по приватна маса',
    unitTableKeep: 'доплата за маса',
    unitKids: 'по дете (со мин. 1 возрасен)',
    unitAddon: 'доплата по лице',
    ptTimingTpl: 'Датум, време и адреса: влез од {arrival} ({date}, времетраење {hours}) на адреса {address}.',
    ptIncludedTableTpl: 'Што вклучува приватната маса: маса до {guests} гости со приоритетен влез и шишиња според официјалниот ценовник ({detail}).',
    ptIncludedTableKeepTpl: 'Што вклучува доплатата за маса: задржување или резервација на маса по полноќ со сервис на шишиња ({detail}).',
    ptIncludedDinnerTpl: 'Што вклучува вечерата: приватна маса за вашиот пар, семејство или друштво со мени и забава ({detail}).',
    ptIncludedBuffetTpl: 'Што вклучува шведската маса: новогодишна трпеза, полноќна здравица и влез на забавата ({detail}).',
    ptIncludedEntryTpl: 'Што вклучува билетот: гарантиран поединечен влез со пијалак/здравица според официјалниот ценовник ({detail}).',
    ptIncludedKidsTpl: 'Што вклучува детската тарифа: детско мени и место на приватната семејна маса ({detail}).',
    ptIncludedAddonTpl: 'Што вклучува додатокот: опционална услуга во истата нарачка со главниот пакет ({detail}).',
    ptRulesStandardTpl: 'Влез и облека: селекција на влез ({age}) · дрескод: {dress}.',
    ptRulesPinetaTpl: 'Строго правило Under 30: исклучиво за гости од 18 до 29 години со проверка при плаќање и на влез · дрескод: {dress}.',
    ptRulesKidsTpl: 'Семејно правило: се резервира само заедно со најмалку 1 место за Возрасен во истата нарачка.',
    ptRulesAddonTpl: 'Правило за комбинирање: важи заедно со основниот пакет на истиот настан.',
    ptConcierge: 'Лична грижа од Concierge: веднаш по уплатата вашиот Concierge ве контактира преку е-пошта (concierge@nightlifemilan.com) и WhatsApp (+39 351 912 7047) за позиција на масата, спојување нарачки на пријатели, список на имиња, шишиња и алергии.',
    spHeadingTpl: 'Доаѓате сами или барате заедничка маса {age}? Изберете го посебниот Single Pass во {venue}',
    spSeparationTpl: 'Целосно одвоено од приватните резервации погоре: Single Pass пакетите во {venue} се наменети за соло гости од возрасната група {age}.',
    spPillar1Tpl: 'Возрасна група {age}: внимателен распоред од Concierge според возраст и јазици.',
    spPillar2Tpl: 'Друштвена маса или мини-група во {venue}: гарантирано поединечно место без закуп на цела маса.',
    spPillar3: 'Координирана WhatsApp мини-група: запознавање пред вечерта и заедничко место на средба.',
    spPillar4: 'Веднаш личен контакт: по нарачката Concierge ви пишува на е-пошта и WhatsApp.',
    spCardPt1Tpl: 'Влез од {arrival} во {venue}: 1 поединечно Single Pass место за возраст {age} ({detail}).',
    spCardPt2Tpl: 'Посебна друштвена маса или WhatsApp мини-група {age}, одвоено од приватните маси.',
    spCardPt3: 'Веднаш по купувањето личниот Concierge ве контактира преку е-пошта и WhatsApp.',
    infoCtaWhatsapp: 'Провери Достапност преку WhatsApp Concierge',
    infoPointConcierge: 'Директна поддршка преку WhatsApp (+39 351 912 7047) и е-пошта (concierge@nightlifemilan.com).',
  },
};

// Map regional/variant codes among ALL_35_LOCALES cleanly to their native dictionary
const LOCALE_ALIAS_35: Record<string, string> = {
  'en-us': 'en',
  'en-gb': 'en',
  'es-mx': 'es',
  'pt-br': 'pt',
  'zh-cn': 'zh',
  'zh-tw': 'zh',
  nb: 'no',
};

const ORTHODOX_JUSTME_CANONICAL_SLUG = 'orthodox-new-year-justme-milan-2027';

function getPhrasebook(locale: string): UniversalLocalePhrasebook {
  const norm = (locale || 'en').trim().toLowerCase();
  const mapped = LOCALE_ALIAS_35[norm] || norm;
  return PHRASES_35[mapped] || PHRASES_35.en;
}

function sanitizePublicText(text: string): string {
  return text
    .replace(/!/g, '.')
    .replace(/\u2014/g, ' · ')
    .replace(/\bstripe\b/gi, 'Card')
    .replace(/diritti\s+di\s+prenotazione/gi, 'Servizio di Conciergerie & Transaction Fees')
    .replace(/\.\)\./g, ').')
    .replace(/([。！？])）/g, '）')
    .replace(/\.\./g, '.')
    .trim();
}

function stripTrailingPeriod(text: string): string {
  return text.replace(/[.。]+$/g, '').trim();
}

function fillTemplate(tpl: string, vars: Record<string, string>): string {
  let out = tpl;
  for (const [k, v] of Object.entries(vars)) {
    out = out.split(`{${k}}`).join(v);
  }
  return sanitizePublicText(out);
}

function adaptFeePercentageText(text: string, feeRate: number): string {
  const pct = Math.round(feeRate * 100);
  if (pct === 20) return text;
  return text
    .replace(/\+?\s*%\s*20\b/g, (m) => m.replace('20', String(pct)))
    .replace(/\+?\s*20\s*[%٪]/g, (m) => m.replace('20', String(pct)))
    .replace(/([%٪])\s*20\b/g, `$1${pct}`);
}

function adaptJustMeAgeToken(text: string, ageBadge: string): string {
  if (!ageBadge || ageBadge === '30–49') return text;
  return text.replace(/30[–-]49/g, ageBadge);
}

function isKidsSku(sku: SinglePassSku): boolean {
  return sku.id.includes('-kids-') || sku.id.includes('-bambini-') || /-u1[12]-/i.test(sku.id);
}

function isAddonSku(sku: SinglePassSku): boolean {
  return (
    sku.id.includes('-addon-') ||
    sku.id === 'chiesa-bus-shuttle-44' ||
    sku.id === 'chiesa-cancel-guarantee-15' ||
    sku.id === 'livigno-stalet-extra-guest-70'
  );
}

function isTableKeepSku(sku: SinglePassSku): boolean {
  return (
    sku.id.includes('table-keep') ||
    sku.id === 'nepentha-table-after-dinner-200' ||
    Boolean(sku.tableAddon)
  );
}

function isTwoGuestPackageSku(sku: SinglePassSku): boolean {
  return (
    sku.guestsPerUnit === 2 &&
    sku.category !== 'vip-table-full' &&
    sku.category !== 'vip-table-share'
  );
}

function resolveEventDateLabel(venueId: SinglePassVenueId, sku: SinglePassSku): string {
  if (venueId === 'justme-orthodox') return '13/01/2027';
  if (venueId === 'aprica-world-winter-week') return '30/12/2026 – 03/01/2027';
  if (venueId === 'bormio-orchidee') return '28/12/2026 – 02/01/2027';
  if (sku.id === 'tempio-morning-jan1-15' || sku.eventDateLabel === '2027-01-01') {
    return '01/01/2027';
  }
  return '31/12/2026';
}

function isMultiNightStaySku(sku: SinglePassSku): boolean {
  return sku.venueId === 'aprica-world-winter-week' || sku.venueId === 'bormio-orchidee' || sku.id === 'le-rotonde-hotel-buffet-89';
}

function classifyFormulaPresentation(
  sku: SinglePassSku,
  pb: UniversalLocalePhrasebook,
): {
  categoryEyebrow: string;
  unitLabel: string;
  qtyKind: OfficialQtyKind;
  minQty: number;
  maxQty: number;
  includedTplKind: 'kids' | 'addon' | 'tableKeep' | 'table' | 'dinner' | 'buffet' | 'entry';
} {
  const minQty = getSkuMinQuantity(sku);
  const rawMax =
    typeof sku.maxQuantityPerOrder === 'number' && sku.maxQuantityPerOrder >= minQty
      ? sku.maxQuantityPerOrder
      : sku.category === 'vip-table-full'
        ? 4
        : 12;

  if (isKidsSku(sku)) {
    return {
      categoryEyebrow: pb.eyebrowKids,
      unitLabel: pb.unitKids,
      qtyKind: 'guests',
      minQty,
      maxQty: Math.min(rawMax, 10),
      includedTplKind: 'kids',
    };
  }

  if (isAddonSku(sku)) {
    return {
      categoryEyebrow: pb.eyebrowAddon,
      unitLabel: pb.unitAddon,
      qtyKind: 'guests',
      minQty,
      maxQty: Math.min(rawMax, 12),
      includedTplKind: 'addon',
    };
  }

  if (isTableKeepSku(sku)) {
    return {
      categoryEyebrow: pb.eyebrowTableKeep,
      unitLabel: pb.unitTableKeep,
      qtyKind: 'tables',
      minQty,
      maxQty: Math.min(rawMax, 4),
      includedTplKind: 'tableKeep',
    };
  }

  if (sku.category === 'vip-table-full') {
    const guests = sku.guestsPerUnit > 1 ? String(sku.guestsPerUnit) : '';
    return {
      categoryEyebrow: pb.eyebrowTable,
      unitLabel: guests
        ? fillTemplate(pb.unitTableGuestsTpl, { guests })
        : pb.unitTablePrivate,
      qtyKind: 'tables',
      minQty,
      maxQty: Math.min(rawMax, 4),
      includedTplKind: 'table',
    };
  }

  if (isTwoGuestPackageSku(sku)) {
    return {
      categoryEyebrow: sku.category === 'all-night-combo' ? pb.eyebrowCombo : pb.eyebrowSpecial,
      unitLabel: pb.unitPackage2,
      qtyKind: 'packages2',
      minQty,
      maxQty: Math.min(rawMax, 6),
      includedTplKind: 'dinner',
    };
  }

  if (isMultiNightStaySku(sku)) {
    return {
      categoryEyebrow: pb.eyebrowSpecial,
      unitLabel:
        minQty > 1 ? fillTemplate(pb.unitMinGuestsTpl, { min: String(minQty) }) : pb.unitPerson,
      qtyKind: 'guests',
      minQty,
      maxQty: Math.min(rawMax, 16),
      includedTplKind: 'entry',
    };
  }

  if (sku.category === 'all-night-combo') {
    return {
      categoryEyebrow: pb.eyebrowCombo,
      unitLabel:
        minQty > 1 ? fillTemplate(pb.unitMinGuestsTpl, { min: String(minQty) }) : pb.unitPerson,
      qtyKind: 'guests',
      minQty,
      maxQty: Math.min(rawMax, 16),
      includedTplKind: 'dinner',
    };
  }

  if (sku.category === 'gala-dinner') {
    return {
      categoryEyebrow: pb.eyebrowDinner,
      unitLabel:
        minQty > 1 ? fillTemplate(pb.unitMinGuestsTpl, { min: String(minQty) }) : pb.unitPerson,
      qtyKind: 'guests',
      minQty,
      maxQty: Math.min(rawMax, 16),
      includedTplKind: 'dinner',
    };
  }

  if (sku.category === 'royal-buffet') {
    return {
      categoryEyebrow: pb.eyebrowBuffet,
      unitLabel:
        minQty > 1 ? fillTemplate(pb.unitMinGuestsTpl, { min: String(minQty) }) : pb.unitPerson,
      qtyKind: 'guests',
      minQty,
      maxQty: Math.min(rawMax, 16),
      includedTplKind: 'buffet',
    };
  }

  if (sku.category === 'holiday-special') {
    return {
      categoryEyebrow: pb.eyebrowSpecial,
      unitLabel:
        minQty > 1 ? fillTemplate(pb.unitMinGuestsTpl, { min: String(minQty) }) : pb.unitPerson,
      qtyKind: 'guests',
      minQty,
      maxQty: Math.min(rawMax, 16),
      includedTplKind: 'entry',
    };
  }

  return {
    categoryEyebrow: pb.eyebrowEntry,
    unitLabel:
      minQty > 1 ? fillTemplate(pb.unitMinGuestsTpl, { min: String(minQty) }) : pb.unitPerson,
    qtyKind: 'guests',
    minQty,
    maxQty: Math.min(rawMax, 16),
    includedTplKind: 'entry',
  };
}

function isNonCardInformationalTier(label: string, price: string): boolean {
  const p = (price || '').trim();
  const combined = `${label} :: ${p}`;
  if (!p) return false;
  if (/esaurit|sold\s*out/i.test(combined)) return false;
  if (!/\d/.test(p)) return true;
  return /in\s+cassa|alla\s+porta|su\s+richiesta|a\s+la\s+carte|à\s+la\s+carte|whatsapp\s*24\/7|su\s+listino|at\s+the\s+door|on\s+request|door\s+only|box\s+office\s+only/i.test(
    combined,
  );
}

const UNIVERSAL_PACK_CACHE = new Map<string, StructuredOfficialVenuePricingPack>();

export function buildUniversalStructuredVenuePricing35(
  eventSlug: string,
  locale: string,
): StructuredOfficialVenuePricingPack | null {
  const rawSlug = (eventSlug || '').trim();
  if (!rawSlug) return null;

  // Christmas at Voya is not a Capodanno event
  if (rawSlug === 'christmas-voya-rooftop-milan-2026') return null;

  // Unconfirmed past-edition reference venues
  if (UNCONFIRMED_PAST_EDITION_SLUGS.has(rawSlug)) return null;

  // Temporarily hidden or sold-out-prices-visible Capodanno pages
  if (isTemporarilyHiddenCapodannoSlug(rawSlug)) return null;
  if (isSoldOutPricesVisibleNye(rawSlug)) return null;
  const isWhatsAppOnly = isWhatsAppOnlyReopenedNye(rawSlug);

  const isOrthodoxRoute =
    rawSlug === ORTHODOX_JUSTME_CANONICAL_SLUG ||
    rawSlug === 'capodanno-ortodosso-justme-milano';

  const capEvent =
    rawSlug === ORTHODOX_JUSTME_CANONICAL_SLUG
      ? getCapodannoEventBySlug('capodanno-ortodosso-justme-milano')
      : getCapodannoEventBySlug(rawSlug);

  if (!isOrthodoxRoute) {
    if (!capEvent) return null;
    if (capEvent.closedForNye || capEvent.soldOutForNye) return null;
    if (capEvent.category === 'piazza' || capEvent.priceFromEur <= 0) return null;
  } else if (capEvent && (capEvent.closedForNye || capEvent.soldOutForNye)) {
    return null;
  }

  const venueId = getVenueIdByEventSlug(rawSlug);
  if (!venueId) return null;
  if (isTemporarilyHiddenSinglePassVenueId(venueId)) return null;
  if (!isWhatsAppOnly && DISABLED_DIRECT_CHECKOUT_VENUE_IDS.has(venueId)) return null;

  const venue = VENUE_BY_ID[venueId];
  if (!venue) return null;

  const officialSkus = getOfficialVenueSkus(venueId);
  if (officialSkus.length === 0) return null;

  const spSkus = isWhatsAppOnly
    ? []
    : getDedicatedSinglePassSkus(venueId).filter((s) => !isSoldOutSinglePassSku(s.id));
  const pricePhaseSignature = [...officialSkus, ...spSkus]
    .map(
      (s) =>
        `${s.id}:${s.basePriceCents}:${
          isSoldOutSinglePassSku(s.id) ? 'so' : isWhatsAppOnlySinglePassSku(s.id) ? 'wa' : 'c'
        }`,
    )
    .join('|');
  const cacheKey = `${rawSlug}::${locale}::${isWhatsAppOnly ? 'wa' : 'std'}::${pricePhaseSignature}`;
  const cached = UNIVERSAL_PACK_CACHE.get(cacheKey);
  if (cached) return cached;

  const pb = getPhrasebook(locale);
  const copy = getSinglePassCopy(locale);
  const extras = getSinglePassPageExtras35(locale);
  const baseChrome = getBaseStructuredPricingChrome35(locale);

  const venueFeeRate = getSkuFeeRate(officialSkus[0], 'venue');
  const isStorefrontSinglePassVenue = !isWhatsAppOnly && STOREFRONT_VENUE_ID_SET.has(venueId) && spSkus.length > 0;
  const ageRange35 = localizeVenueAgeRange35(venue, locale);
  const dressCode35 = localizeVenueDressCode35(venue, locale);
  const displayVenueName = isOrthodoxRoute
    ? ORTHODOX_NYE_JUSTME_VENUE.name
    : capEvent?.venueName || venue.name;

  // Identify at most 1 primary dinner/entry row for the solo Single Pass anchor on the 8 storefront venues
  const primaryAnchorSkuId = isStorefrontSinglePassVenue
    ? (
        officialSkus.find(
          (s) =>
            !isWhatsAppOnlySinglePassSku(s.id) &&
            !isSoldOutSinglePassSku(s.id) &&
            (s.category === 'gala-dinner' || s.category === 'royal-buffet'),
        ) ||
        officialSkus.find(
          (s) =>
            !isWhatsAppOnlySinglePassSku(s.id) &&
            !isSoldOutSinglePassSku(s.id) &&
            s.category === 'club-entry',
        )
      )?.id ?? null
    : null;

  const officialFormulas: OfficialVenueFormulaSpec[] = officialSkus.map((sku) => {
    const skuSoldOut = isSoldOutSinglePassSku(sku.id);
    const skuWhatsAppOnly = !skuSoldOut && (isWhatsAppOnly || isWhatsAppOnlySinglePassSku(sku.id));
    const localizedSku = localizeSinglePassSku(sku, locale, copy, displayVenueName);
    const cls = classifyFormulaPresentation(sku, pb);
    const dateStr = resolveEventDateLabel(venueId, sku);
    const detailText = sanitizePublicText(localizedSku.description);
    const detailClean = stripTrailingPeriod(detailText);
    const tableGuests =
      sku.guestsPerUnit > 1
        ? String(sku.guestsPerUnit)
        : sku.tableAddon?.maxGuestsPerTable
          ? String(sku.tableAddon.maxGuestsPerTable)
          : '6–10';

    const pt1 = fillTemplate(pb.ptTimingTpl, {
      arrival: sku.arrivalTime,
      date: dateStr,
      hours: venue.hours,
      address: venue.address,
    });

    let pt2: string;
    switch (cls.includedTplKind) {
      case 'kids':
        pt2 = fillTemplate(pb.ptIncludedKidsTpl, { detail: detailClean });
        break;
      case 'addon':
        pt2 = fillTemplate(pb.ptIncludedAddonTpl, { detail: detailClean });
        break;
      case 'tableKeep':
        pt2 = fillTemplate(pb.ptIncludedTableKeepTpl, { detail: detailClean });
        break;
      case 'table':
        pt2 = fillTemplate(pb.ptIncludedTableTpl, { guests: tableGuests, detail: detailClean });
        break;
      case 'dinner':
        pt2 = fillTemplate(pb.ptIncludedDinnerTpl, { detail: detailClean });
        break;
      case 'buffet':
        pt2 = fillTemplate(pb.ptIncludedBuffetTpl, { detail: detailClean });
        break;
      default:
        pt2 = fillTemplate(pb.ptIncludedEntryTpl, { detail: detailClean });
        break;
    }

    let pt3: string;
    if (cls.includedTplKind === 'kids') {
      pt3 = sanitizePublicText(pb.ptRulesKidsTpl);
    } else if (cls.includedTplKind === 'addon') {
      pt3 = sanitizePublicText(pb.ptRulesAddonTpl);
    } else if (venueId === 'pineta') {
      pt3 = fillTemplate(pb.ptRulesPinetaTpl, { dress: dressCode35 });
    } else {
      pt3 = fillTemplate(pb.ptRulesStandardTpl, { age: ageRange35, dress: dressCode35 });
    }

    const pt4 = sanitizePublicText(
      skuSoldOut || skuWhatsAppOnly ? pb.infoPointConcierge : pb.ptConcierge,
    );
    const basePriceCents = sku.basePriceCents;

    return {
      skuId: sku.id,
      arrivalTime: sku.arrivalTime,
      categoryEyebrow: sanitizePublicText(cls.categoryEyebrow),
      title: sanitizePublicText(localizedSku.title),
      subtitle: detailText,
      unitLabel: sanitizePublicText(cls.unitLabel),
      qtyKind: cls.qtyKind,
      minQty: cls.minQty,
      maxQty: cls.maxQty,
      showSoloSinglePassAnchor: Boolean(primaryAnchorSkuId && sku.id === primaryAnchorSkuId),
      points: [pt1, pt2, pt3, pt4],
      basePriceCents,
      formattedEurPrice: formatEurFromCents(basePriceCents, locale),
      dietaryPreset: sku.dietaryPreset,
      requiresDietary: Boolean(sku.requiresDietary),
      ...(skuWhatsAppOnly ? { whatsappOnly: true } : {}),
      ...(skuSoldOut ? { soldOut: true } : {}),
    };
  });

  // Build localized informational rows for non-card tiers (on request, à la carte, at the door, WhatsApp VIP)
  const infoRows: OfficialVenueInfoRowSpec[] = [];
  if (rawSlug === ORTHODOX_JUSTME_CANONICAL_SLUG) {
    const ortho = getOrthodoxNyeJustMeContent(locale);
    for (const tier of ortho.tiers) {
      if (tier.action === 'whatsapp' || isNonCardInformationalTier(tier.title, tier.price)) {
        infoRows.push({
          id: `ortho-info-${tier.id}`,
          categoryEyebrow: sanitizePublicText(pb.eyebrowInfo),
          title: sanitizePublicText(tier.title),
          priceLabel: sanitizePublicText(tier.price),
          details: sanitizePublicText(tier.summary),
          points: [
            ...tier.bullets.slice(0, 3).map((b) => sanitizePublicText(b)),
            sanitizePublicText(pb.infoPointConcierge),
          ],
          ctaLabel: sanitizePublicText(pb.infoCtaWhatsapp),
        });
      }
    }
  } else if (capEvent) {
    const locIt = getCapodannoLocalizedEventContent(capEvent, 'it');
    const locCur = getCapodannoLocalizedEventContent(capEvent, locale);
    const itTiers = locIt.tiers || [];
    const curTiers = locCur.tiers || [];
    for (let idx = 0; idx < curTiers.length; idx++) {
      const curTier = curTiers[idx];
      const refIt = itTiers[idx] || curTier;
      if (
        isNonCardInformationalTier(refIt.label, refIt.price) ||
        isNonCardInformationalTier(curTier.label, curTier.price)
      ) {
        infoRows.push({
          id: `${venueId}-info-${idx}`,
          categoryEyebrow: sanitizePublicText(pb.eyebrowInfo),
          title: sanitizePublicText(curTier.label),
          priceLabel: sanitizePublicText(curTier.price),
          details: sanitizePublicText(curTier.details),
          points: [
            sanitizePublicText(pb.infoPointConcierge),
            sanitizePublicText(pb.ptConcierge),
          ],
          ctaLabel: sanitizePublicText(pb.infoCtaWhatsapp),
        });
      }
    }
  }

  let dedicatedSinglePass: DedicatedSinglePassSectionSpec | null = null;
  if (isStorefrontSinglePassVenue) {
    const ageBadgeShort = AGE_BADGE_SHORT_BY_VENUE[venueId] || ageRange35;
    const localizedAgeBand = localizeVenueAgeBand(venue, locale);
    const cards: DedicatedSinglePassCardSpec[] = spSkus.map((spSku) => {
      const locSp = localizeSinglePassSku(spSku, locale, copy, displayVenueName);
      const basePriceCents = spSku.basePriceCents;
      return {
        skuId: spSku.id,
        title: sanitizePublicText(locSp.title),
        unitLabel: sanitizePublicText(pb.unitPerson),
        points: [
          fillTemplate(pb.spCardPt1Tpl, {
            arrival: spSku.arrivalTime,
            venue: displayVenueName,
            age: ageBadgeShort,
            detail: stripTrailingPeriod(sanitizePublicText(locSp.description)),
          }),
          fillTemplate(pb.spCardPt2Tpl, { age: ageBadgeShort }),
          sanitizePublicText(pb.spCardPt3),
        ],
        arrivalTime: spSku.arrivalTime,
        categoryLabel: copy.categoryLabels[spSku.category],
        basePriceCents,
        formattedEurPrice: formatEurFromCents(basePriceCents, locale),
        dietaryPreset: spSku.dietaryPreset,
        requiresDietary: Boolean(spSku.requiresDietary),
      };
    });

    dedicatedSinglePass = {
      tocLabel: sanitizePublicText(adaptJustMeAgeToken(baseChrome.spTocLabel, ageBadgeShort)),
      eyebrow: sanitizePublicText(adaptJustMeAgeToken(baseChrome.spEyebrow, ageBadgeShort)),
      heading: fillTemplate(pb.spHeadingTpl, {
        age: ageBadgeShort,
        venue: displayVenueName,
      }),
      separationNotice: fillTemplate(pb.spSeparationTpl, {
        age: ageBadgeShort,
        venue: displayVenueName,
      }),
      pillars: [
        fillTemplate(pb.spPillar1Tpl, { age: ageBadgeShort }),
        fillTemplate(pb.spPillar2Tpl, { venue: displayVenueName }),
        sanitizePublicText(pb.spPillar3),
        sanitizePublicText(pb.spPillar4),
      ],
      hubCtaLabel: sanitizePublicText(baseChrome.spHubCtaLabel),
      localizedAgeBand,
      ageBadgeShort,
      cards,
    };
  }

  const venueContextStamp = `${displayVenueName} (${venue.district})`;

  const pack: StructuredOfficialVenuePricingPack = {
    venueId,
    ui: {
      ...baseChrome.ui,
      feeNoteShort: sanitizePublicText(
        adaptFeePercentageText(baseChrome.ui.feeNoteShort, venueFeeRate),
      ),
      topCheckoutFeeNote: sanitizePublicText(formatCheckoutFeeNote35(locale, venueFeeRate)),
      addToCartCta: copy.addToCartCta,
      buyNowCta: copy.buyNowCta,
      whatsappOnlyCta: sanitizePublicText(pb.infoCtaWhatsapp),
      soldOutBadgeLabel: sanitizePublicText(
        currentOfferReadbackCopy(locale as LocaleCode, '2026-12-31').soldOut,
      ),
      dietaryFormLabel: copy.formDietary,
      dietaryStandardOptionLabel: extras.standardGalaMenuLabel,
      dietaryOptions: DINNER_DIETARY_OPTIONS.map((opt) => ({
        value: opt.value,
        label: localizeDietaryOptionLabel35(opt, locale),
      })),
    },
    feePanel: {
      eyebrow: sanitizePublicText(adaptFeePercentageText(baseChrome.feePanel.eyebrow, venueFeeRate)),
      heading: sanitizePublicText(adaptFeePercentageText(baseChrome.feePanel.heading, venueFeeRate)),
      lead: sanitizePublicText(
        `${venueContextStamp} · ${adaptFeePercentageText(baseChrome.feePanel.lead, venueFeeRate)}`,
      ),
      points: baseChrome.feePanel.points.map((p) =>
        sanitizePublicText(adaptFeePercentageText(p, venueFeeRate)),
      ),
    },
    conciergePanel: {
      eyebrow: sanitizePublicText(baseChrome.conciergePanel.eyebrow),
      heading: sanitizePublicText(baseChrome.conciergePanel.heading),
      lead: sanitizePublicText(`${venueContextStamp} · ${baseChrome.conciergePanel.lead}`),
      points: baseChrome.conciergePanel.points.map((p) => sanitizePublicText(p)),
    },
    officialFormulas,
    infoRows,
    dedicatedSinglePass,
    ...(isWhatsAppOnly ? { whatsappOnly: true } : {}),
  };

  UNIVERSAL_PACK_CACHE.set(cacheKey, pack);
  return pack;
}
