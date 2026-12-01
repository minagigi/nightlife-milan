// Testi nativi multilingua (IT, EN, FR, DE, ES + fallback EN per le altre lingue)
// per il Flow di Recupero Checkout Abbandonati (durata massima 7 giorni = 168 ore).
// Gate applicati: stop-slop + umanizzatore-lingue (zero calchi, zero trattini lunghi,
// zero punti esclamativi, zero parole vietate o link tel:).
import type { LocaleCode } from '@/lib/i18n/locales';

export type RecoveryStepId = 'step_1_1h' | 'step_2_24h' | 'step_3_72h' | 'step_4_144h';

export type RecoveryMessageContext = {
  stepId: RecoveryStepId;
  locale: LocaleCode | string;
  customerFirstName: string;
  referenceCode: string;
  packageSummary: string;
  venueSummary: string;
  totalFormatted: string;
  eventDateFormatted: string | null;
  recoveryUrl: string;
  unsubscribeUrl: string;
  whatsappHelpUrl: string;
  isPaymentFailed: boolean;
};

export type RenderedRecoveryMessages = {
  lang: 'it' | 'en' | 'fr' | 'de' | 'es';
  emailSubject: string;
  emailPreheader: string;
  emailHtml: string;
  emailText: string;
  whatsappText: string;
};

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function resolveRecoveryLang(locale: string | null | undefined): 'it' | 'en' | 'fr' | 'de' | 'es' {
  const clean = (locale || '').trim().toLowerCase().slice(0, 2);
  if (clean === 'it' || clean === 'fr' || clean === 'de' || clean === 'es') return clean;
  return 'en';
}

export function cleanCustomerFirstName(fullName: string | null | undefined): string {
  const raw = (fullName || '').trim();
  if (!raw) return '';
  if (/^(cliente|visitatore|guest|customer|prova|test)\b/i.test(raw)) return '';
  const cleaned = raw.replace(/\s+-\s+[A-Z0-9 _-]+$/, '').trim();
  const first = cleaned.split(/\s+/)[0] || '';
  if (first.length < 2 || /^[\W_]+$/.test(first)) return '';
  return first;
}

type StepCopyPack = {
  subject: (venue: string) => string;
  preheader: (pkg: string) => string;
  greeting: (firstName: string) => string;
  lead: (ctx: RecoveryMessageContext) => string;
  bodySecond: (ctx: RecoveryMessageContext) => string;
  ctaLabel: string;
  summaryTitle: string;
  packageLabel: string;
  dateLabel: string;
  totalLabel: string;
  refLabel: string;
  conciergeBoxTitle: string;
  conciergeBoxBody: string;
  conciergeButtonLabel: string;
  fallbackLinkNote: string;
  psNote: (ctx: RecoveryMessageContext) => string;
  unsubscribeNote: string;
  unsubscribeLinkLabel: string;
  whatsapp: (ctx: RecoveryMessageContext, firstName: string) => string;
};

function buildCopyPack(lang: 'it' | 'en' | 'fr' | 'de' | 'es', stepId: RecoveryStepId): StepCopyPack {
  if (lang === 'it') {
    const base = {
      greeting: (n: string) => (n ? `Ciao ${n},` : 'Ciao,'),
      ctaLabel: 'Completa la prenotazione',
      summaryTitle: 'Riepilogo della richiesta in sospeso',
      packageLabel: 'Formula selezionata',
      dateLabel: 'Data evento',
      totalLabel: 'Totale da confermare',
      refLabel: 'Riferimento',
      conciergeBoxTitle: 'Serve aiuto su orari, tavolo o menù?',
      conciergeBoxBody:
        'Puoi rispondere direttamente a questa email oppure scriverci su WhatsApp al +39 351 912 7047 (anche per variazioni alimentari o pagamento tramite bonifico istantaneo).',
      conciergeButtonLabel: 'Scrivi al Concierge su WhatsApp',
      fallbackLinkNote: 'Se il pulsante non si apre, usa questo link diretto:',
      unsubscribeNote: 'Ricevi questa comunicazione di servizio per una richiesta avviata su Nightlife Milan.',
      unsubscribeLinkLabel: 'Interrompi questi promemoria',
    };
    if (stepId === 'step_1_1h') {
      return {
        ...base,
        subject: (v) => `La tua richiesta per ${v} è pronta da confermare`,
        preheader: (p) => `Riprendi da dove avevi lasciato per ${p}`,
        lead: (c) =>
          c.isPaymentFailed
            ? `abbiamo visto che il tentativo di pagamento per ${c.venueSummary} non è andato a buon fine. Nessun addebito è stato effettuato e la tua selezione è ancora pronta.`
            : `abbiamo salvato la tua selezione su Nightlife Milan per ${c.venueSummary}, così puoi concludere la prenotazione senza reinserire tutto da capo.`,
        bodySecond: () =>
          'Dalla pagina di pagamento sicura puoi saldare con carta, Apple Pay, Google Pay oppure a rate con Klarna, Scalapay, Affirm o Clearpay.',
        psNote: () =>
          'P.S. Il voucher ufficiale con codice di accesso arriva via email subito dopo il pagamento.',
        whatsapp: (c, n) =>
          `${n ? `Ciao ${n}, ` : 'Ciao, '}abbiamo visto la tua richiesta rimasta aperta su Nightlife Milan per ${c.packageSummary} (${c.totalFormatted}). Se vuoi confermare i posti puoi riprendere direttamente da qui: ${c.recoveryUrl} Se invece hai dubbi su orari, tavolo o menù rispondi pure qui.`,
      };
    }
    if (stepId === 'step_2_24h') {
      return {
        ...base,
        subject: (v) => `Serve supporto per la tua serata da ${v}?`,
        preheader: (p) => `Il link per confermare ${p} è ancora attivo`,
        lead: (c) =>
          `la tua richiesta per ${c.venueSummary} risulta ancora in attesa di conferma. Ti scriviamo per sapere se avevi bisogno di chiarimenti prima di bloccare i posti.`,
        bodySecond: () =>
          'Se viaggi in gruppo, vuoi segnalare intolleranze per la cucina o preferisci concordare il bonifico bancario diretto senza commissioni online, il nostro team su WhatsApp ti risponde in pochi minuti.',
        psNote: () =>
          'P.S. Anche se la sessione precedente era scaduta, il pulsante qui sopra apre subito una nuova sessione di pagamento valida.',
        whatsapp: (c, n) =>
          `${n ? `Ciao ${n}, ` : 'Ciao, '}ti scrivo da Nightlife Milan per ${c.packageSummary}. Avevi qualche dubbio su orario d'ingresso, tavolo o menù prima di confermare? Se vuoi procedere in autonomia il link diretto è questo: ${c.recoveryUrl} Altrimenti scrivimi pure qui e ti assisto subito.`,
      };
    }
    if (stepId === 'step_3_72h') {
      return {
        ...base,
        subject: (v) => `Aggiornamento disponibilità per ${v}`,
        preheader: (p) => `Conferma ${p} finché le tariffe attuali sono aperte`,
        lead: (c) =>
          `ti aggiorniamo sulla richiesta lasciata in sospeso per ${c.venueSummary}: le disponibilità e le tariffe attuali sono garantite solo al completamento della prenotazione.`,
        bodySecond: () =>
          'Man mano che i tavoli e gli ingressi della serata vengono confermati dai locali partner, le formule più richieste possono chiudere o subire variazioni di listino. Se stai valutando anche un altro locale di pari o superiore fascia a Milano, rispondi a questo messaggio e ti proponiamo le opzioni migliori aperte adesso.',
        psNote: () =>
          'P.S. Puoi completare la conferma in un minuto dal link personale qui sopra.',
        whatsapp: (c, n) =>
          `${n ? `Ciao ${n}, ` : 'Ciao, '}ti aggiorno per ${c.packageSummary} su Nightlife Milan: i posti e la tariffa attuale (${c.totalFormatted}) vengono bloccati solo al saldo e le disponibilità si riducono con l'avvicinarsi della data. Puoi confermare da qui: ${c.recoveryUrl} Se invece preferisci valutare un'alternativa a Milano dimmi pure.`,
      };
    }
    return {
      ...base,
      subject: (v) => `Ultimo promemoria prima della chiusura richiesta per ${v}`,
      preheader: () => 'Domani chiuderemo la pratica in sospeso senza ulteriori messaggi',
      lead: (c) =>
        `questo è l'ultimo promemoria per la tua richiesta relativa a ${c.venueSummary}. Trascorsi 7 giorni dall'apertura, domani archivieremo automaticamente la pratica in sospeso e non riceverai altri avvisi.`,
      bodySecond: () =>
        'Se desideri ancora confermare i posti, puoi usare un\'ultima volta il link diretto qui sotto entro le prossime 24 ore.',
      psNote: () =>
        'P.S. Dopo domani non invieremo ulteriori solleciti automatici per questa richiesta.',
      whatsapp: (c, n) =>
        `${n ? `Ciao ${n}, ` : 'Ciao, '}ultimo promemoria cortese da Nightlife Milan per ${c.packageSummary}: domani si chiudono i 7 giorni della richiesta in sospeso e non ti manderemo altri messaggi automatici. Se vuoi ancora bloccare i posti puoi farlo entro 24 ore da qui: ${c.recoveryUrl}`,
    };
  }

  if (lang === 'fr') {
    const base = {
      greeting: (n: string) => (n ? `Bonjour ${n},` : 'Bonjour,'),
      ctaLabel: 'Finaliser ma réservation',
      summaryTitle: 'Récapitulatif de votre demande en attente',
      packageLabel: 'Formule choisie',
      dateLabel: 'Date de la soirée',
      totalLabel: 'Total à confirmer',
      refLabel: 'Référence',
      conciergeBoxTitle: 'Une question sur les horaires, la table ou le menu ?',
      conciergeBoxBody:
        'Répondez directement à cet e-mail ou écrivez-nous sur WhatsApp au +39 351 912 7047 pour toute précision ou pour régler par virement instantané.',
      conciergeButtonLabel: 'Écrire au Concierge sur WhatsApp',
      fallbackLinkNote: 'Si le bouton ne s’ouvre pas, utilisez ce lien direct :',
      unsubscribeNote: 'Vous recevez ce message suite à une demande commencée sur Nightlife Milan.',
      unsubscribeLinkLabel: 'Ne plus recevoir ces rappels',
    };
    if (stepId === 'step_1_1h') {
      return {
        ...base,
        subject: (v) => `Votre demande pour ${v} est prête à être confirmée`,
        preheader: (p) => `Reprenez votre réservation pour ${p}`,
        lead: (c) =>
          `nous avons conservé votre sélection sur Nightlife Milan pour ${c.venueSummary} afin que vous puissiez finaliser votre réservation en un clic.`,
        bodySecond: () =>
          'Vous pouvez régler par carte, Apple Pay, Google Pay ou en plusieurs fois avec Klarna, Scalapay, Affirm ou Clearpay.',
        psNote: () => 'P.-S. Votre bon officiel est envoyé par e-mail dès validation du paiement.',
        whatsapp: (c, n) =>
          `${n ? `Bonjour ${n}, ` : 'Bonjour, '}votre demande sur Nightlife Milan pour ${c.packageSummary} (${c.totalFormatted}) est prête à être finalisée ici : ${c.recoveryUrl} Si vous avez une question sur les horaires ou le menu, répondez-moi directement ici.`,
      };
    }
    if (stepId === 'step_2_24h') {
      return {
        ...base,
        subject: (v) => `Besoin d’aide pour votre soirée chez ${v} ?`,
        preheader: (p) => `Votre lien de confirmation pour ${p} reste actif`,
        lead: (c) =>
          `votre demande pour ${c.venueSummary} est toujours en attente. Nous voulions vérifier si vous aviez besoin d’informations complémentaires avant de bloquer vos places.`,
        bodySecond: () =>
          'Notre équipe sur WhatsApp vous répond rapidement pour toute demande de groupe, d’allergies alimentaires ou de virement bancaire.',
        psNote: () => 'P.-S. Le bouton ci-dessus génère automatiquement une nouvelle session de paiement valide.',
        whatsapp: (c, n) =>
          `${n ? `Bonjour ${n}, ` : 'Bonjour, '}je reviens vers vous depuis Nightlife Milan concernant ${c.packageSummary}. Aviez-vous une question sur l’entrée, la table ou le menu ? Pour confirmer directement : ${c.recoveryUrl}`,
      };
    }
    if (stepId === 'step_3_72h') {
      return {
        ...base,
        subject: (v) => `Point sur les disponibilités pour ${v}`,
        preheader: (p) => `Confirmez ${p} au tarif actuel`,
        lead: (c) =>
          `petit point concernant votre sélection pour ${c.venueSummary} : les places et le tarif actuel ne sont bloqués qu’une fois la réservation réglée.`,
        bodySecond: () =>
          'À mesure que les tables et entrées sont confirmées à Milan, certaines formules ferment. Si vous souhaitez comparer avec un autre établissement équivalent ou supérieur, répondez simplement à ce message.',
        psNote: () => 'P.-S. Vous pouvez confirmer vos places en une minute via le bouton ci-dessus.',
        whatsapp: (c, n) =>
          `${n ? `Bonjour ${n}, ` : 'Bonjour, '}mise à jour Nightlife Milan pour ${c.packageSummary} (${c.totalFormatted}) : les disponibilités évoluent rapidement et les places sont garanties uniquement après validation. Lien direct : ${c.recoveryUrl}`,
      };
    }
    return {
      ...base,
      subject: (v) => `Dernier rappel avant clôture de votre demande pour ${v}`,
      preheader: () => 'Votre dossier en attente sera archivé demain sans autre relance',
      lead: (c) =>
        `ceci est notre dernier rappel concernant ${c.venueSummary}. Au terme du délai de 7 jours demain, votre demande en attente sera archivée sans autre message automatique.`,
      bodySecond: () =>
        'Si vous souhaitez toujours confirmer vos places, le lien direct reste valable pendant les prochaines 24 heures.',
      psNote: () => 'P.-S. Aucun autre rappel automatique ne vous sera envoyé après demain.',
      whatsapp: (c, n) =>
        `${n ? `Bonjour ${n}, ` : 'Bonjour, '}dernier rappel de Nightlife Milan pour ${c.packageSummary} : votre demande arrive au terme des 7 jours demain et nous ne vous enverrons plus de relance automatique. Pour confirmer sous 24h : ${c.recoveryUrl}`,
    };
  }

  if (lang === 'de') {
    const base = {
      greeting: (n: string) => (n ? `Hallo ${n},` : 'Hallo,'),
      ctaLabel: 'Buchung jetzt abschließen',
      summaryTitle: 'Übersicht Ihrer offenen Anfrage',
      packageLabel: 'Gewähltes Paket',
      dateLabel: 'Datum',
      totalLabel: 'Gesamtbetrag',
      refLabel: 'Referenz',
      conciergeBoxTitle: 'Fragen zu Einlass, Tisch oder Menü?',
      conciergeBoxBody:
        'Antworten Sie direkt auf diese E-Mail oder schreiben Sie uns per WhatsApp unter +39 351 912 7047.',
      conciergeButtonLabel: 'Concierge auf WhatsApp schreiben',
      fallbackLinkNote: 'Falls sich der Button nicht öffnet, nutzen Sie diesen Direktlink:',
      unsubscribeNote: 'Sie erhalten diese Nachricht zu Ihrer begonnenen Buchungsanfrage auf Nightlife Milan.',
      unsubscribeLinkLabel: 'Erinnerungen abbestellen',
    };
    if (stepId === 'step_1_1h') {
      return {
        ...base,
        subject: (v) => `Ihre Anfrage für ${v} ist bereit zur Bestätigung`,
        preheader: (p) => `Setzen Sie Ihre Buchung für ${p} direkt fort`,
        lead: (c) =>
          `wir haben Ihre Auswahl auf Nightlife Milan für ${c.venueSummary} gespeichert, damit Sie Ihre Buchung ohne erneute Eingabe abschließen können.`,
        bodySecond: () =>
          'Sie können sicher per Karte, Apple Pay, Google Pay oder in Raten über Klarna, Scalapay, Affirm oder Clearpay bezahlen.',
        psNote: () => 'P.S. Ihr offizieller Voucher wird sofort nach Zahlungseingang per E-Mail versendet.',
        whatsapp: (c, n) =>
          `${n ? `Hallo ${n}, ` : 'Hallo, '}Ihre Auswahl auf Nightlife Milan für ${c.packageSummary} (${c.totalFormatted}) steht zur Bestätigung bereit: ${c.recoveryUrl} Bei Fragen zu Tisch oder Menü antworten Sie mir gern direkt hier.`,
      };
    }
    if (stepId === 'step_2_24h') {
      return {
        ...base,
        subject: (v) => `Benötigen Sie Unterstützung für Ihren Abend im ${v}?`,
        preheader: (p) => `Ihr Bestätigungslink für ${p} ist weiterhin aktiv`,
        lead: (c) =>
          `Ihre Anfrage für ${c.venueSummary} ist noch offen. Geben Sie uns gern Bescheid, falls vor der Bestätigung noch Fragen zu Ablauf, Menü oder Gruppenplätzen bestehen.`,
        bodySecond: () =>
          'Unser Concierge-Team antwortet Ihnen kurzfristig per E-Mail oder WhatsApp, auch falls Sie eine Direktüberweisung bevorzugen.',
        psNote: () => 'P.S. Über den Button oben wird automatisch eine frische Zahlungssitzung geöffnet.',
        whatsapp: (c, n) =>
          `${n ? `Hallo ${n}, ` : 'Hallo, '}kurze Rückfrage von Nightlife Milan zu ${c.packageSummary}: Haben Sie noch Fragen zu Einlasszeit, Tisch oder Menü? Direktlink zur Bestätigung: ${c.recoveryUrl}`,
      };
    }
    if (stepId === 'step_3_72h') {
      return {
        ...base,
        subject: (v) => `Verfügbarkeits-Update für ${v}`,
        preheader: (p) => `Plätze für ${p} zum aktuellen Tarif sichern`,
        lead: (c) =>
          `kurzes Update zu Ihrer offenen Anfrage für ${c.venueSummary}: Plätze und aktuelle Konditionen sind erst mit abgeschlossener Buchung fest reserviert.`,
        bodySecond: () =>
          'Mit zunehmender Auslastung in Mailand schließen gefragte Kategorien. Falls Sie eine gleichwertige oder höherwertige Alternative vergleichen möchten, antworten Sie einfach auf diese Nachricht.',
        psNote: () => 'P.S. Über den Link oben schließen Sie die Reservierung in einer Minute ab.',
        whatsapp: (c, n) =>
          `${n ? `Hallo ${n}, ` : 'Hallo, '}Update von Nightlife Milan zu ${c.packageSummary} (${c.totalFormatted}): die Plätze werden erst bei Abschluss fest reserviert. Hier können Sie bestätigen: ${c.recoveryUrl}`,
      };
    }
    return {
      ...base,
      subject: (v) => `Letzte Erinnerung vor Schließung Ihrer Anfrage für ${v}`,
      preheader: () => 'Morgen wird Ihre offene Anfrage ohne weitere Nachrichten archiviert',
      lead: (c) =>
        `dies ist unsere letzte Erinnerung zu ${c.venueSummary}. Nach Ablauf der 7 Tage wird die offene Anfrage morgen archiviert und Sie erhalten keine weiteren automatischen Nachrichten.`,
      bodySecond: () =>
        'Wenn Sie Ihre Plätze noch sichern möchten, können Sie den Direktlink innerhalb der nächsten 24 Stunden nutzen.',
      psNote: () => 'P.S. Danach erfolgen keine weiteren automatischen Erinnerungen.',
      whatsapp: (c, n) =>
        `${n ? `Hallo ${n}, ` : 'Hallo, '}letzte Erinnerung von Nightlife Milan zu ${c.packageSummary}: morgen endet die 7-Tage-Frist Ihrer offenen Anfrage und wir senden keine weiteren Nachrichten. Bestätigung innerhalb von 24h hier: ${c.recoveryUrl}`,
    };
  }

  if (lang === 'es') {
    const base = {
      greeting: (n: string) => (n ? `Hola ${n},` : 'Hola,'),
      ctaLabel: 'Completar reserva',
      summaryTitle: 'Resumen de tu solicitud pendiente',
      packageLabel: 'Opción elegida',
      dateLabel: 'Fecha del evento',
      totalLabel: 'Total a confirmar',
      refLabel: 'Referencia',
      conciergeBoxTitle: '¿Tienes dudas sobre horarios, mesa o menú?',
      conciergeBoxBody:
        'Puedes responder a este correo o escribirnos por WhatsApp al +39 351 912 7047 para atención directa o pago por transferencia inmediata.',
      conciergeButtonLabel: 'Escribir al Concierge por WhatsApp',
      fallbackLinkNote: 'Si el botón no se abre, utiliza este enlace directo:',
      unsubscribeNote: 'Recibes este aviso por una solicitud iniciada en Nightlife Milan.',
      unsubscribeLinkLabel: 'Detener estos recordatorios',
    };
    if (stepId === 'step_1_1h') {
      return {
        ...base,
        subject: (v) => `Tu solicitud para ${v} está lista para confirmar`,
        preheader: (p) => `Retoma tu reserva para ${p} en un clic`,
        lead: (c) =>
          `hemos guardado tu selección en Nightlife Milan para ${c.venueSummary} para que puedas completar la reserva sin volver a rellenar tus datos.`,
        bodySecond: () =>
          'Puedes pagar con tarjeta, Apple Pay, Google Pay o fraccionar el pago con Klarna, Scalapay, Affirm o Clearpay.',
        psNote: () => 'P. D. Recibirás tu bono oficial por correo enseguida tras completar el pago.',
        whatsapp: (c, n) =>
          `${n ? `Hola ${n}, ` : 'Hola, '}hemos guardado tu solicitud en Nightlife Milan para ${c.packageSummary} (${c.totalFormatted}). Puedes completarla directamente aquí: ${c.recoveryUrl} Si tienes cualquier duda sobre horarios o menú respóndeme por aquí.`,
      };
    }
    if (stepId === 'step_2_24h') {
      return {
        ...base,
        subject: (v) => `¿Necesitas ayuda con tu reserva en ${v}?`,
        preheader: (p) => `Tu enlace directo para ${p} sigue activo`,
        lead: (c) =>
          `tu solicitud para ${c.venueSummary} sigue pendiente de confirmación. Queríamos saber si tenías alguna consulta antes de asegurar tus plazas.`,
        bodySecond: () =>
          'Nuestro equipo en WhatsApp te ayuda al momento con mesas de grupo, alergias alimentarias o transferencia bancaria directa.',
        psNote: () => 'P. D. El botón superior abre automáticamente una nueva sesión de pago activa.',
        whatsapp: (c, n) =>
          `${n ? `Hola ${n}, ` : 'Hola, '}te escribo de Nightlife Milan por tu solicitud para ${c.packageSummary}. ¿Tenías alguna duda sobre acceso, mesa o menú? Para confirmar directamente: ${c.recoveryUrl}`,
      };
    }
    if (stepId === 'step_3_72h') {
      return {
        ...base,
        subject: (v) => `Actualización de disponibilidad para ${v}`,
        preheader: (p) => `Asegura ${p} con la tarifa actual`,
        lead: (c) =>
          `te actualizamos sobre tu solicitud pendiente para ${c.venueSummary}: las plazas y el precio actual solo quedan bloqueados al completar la reserva.`,
        bodySecond: () =>
          'A medida que se confirman mesas y entradas en Milán, los cupos se reducen. Si quieres valorar otra opción de igual o mayor categoría, responde a este mensaje.',
        psNote: () => 'P. D. Puedes confirmar en un minuto desde el enlace superior.',
        whatsapp: (c, n) =>
          `${n ? `Hola ${n}, ` : 'Hola, '}actualización de Nightlife Milan sobre ${c.packageSummary} (${c.totalFormatted}): la disponibilidad se reduce según se acercan las fechas y las plazas se bloquean al confirmar aquí: ${c.recoveryUrl}`,
      };
    }
    return {
      ...base,
      subject: (v) => `Último recordatorio antes de cerrar tu solicitud para ${v}`,
      preheader: () => 'Mañana archivaremos la solicitud pendiente sin más avisos',
      lead: (c) =>
        `este es el último aviso sobre tu solicitud para ${c.venueSummary}. Al cumplirse mañana los 7 días, archivaremos la solicitud pendiente y no recibirás más recordatorios automáticos.`,
      bodySecond: () =>
        'Si todavía quieres asegurar tus plazas, puedes usar el enlace directo durante las próximas 24 horas.',
      psNote: () => 'P. D. Después de mañana no enviaremos más mensajes automáticos sobre esta solicitud.',
      whatsapp: (c, n) =>
        `${n ? `Hola ${n}, ` : 'Hola, '}último recordatorio de Nightlife Milan para ${c.packageSummary}: mañana se cumplen los 7 días de la solicitud pendiente y no enviaremos más avisos. Si aún deseas confirmar en las próximas 24h: ${c.recoveryUrl}`,
    };
  }

  // Default: English ('en')
  const base = {
    greeting: (n: string) => (n ? `Hi ${n},` : 'Hello,'),
    ctaLabel: 'Complete your booking',
    summaryTitle: 'Pending booking summary',
    packageLabel: 'Selected package',
    dateLabel: 'Event date',
    totalLabel: 'Total to confirm',
    refLabel: 'Reference',
    conciergeBoxTitle: 'Questions about entry time, VIP tables or menu?',
    conciergeBoxBody:
      'Reply directly to this email or message our Milan Concierge on WhatsApp at +39 351 912 7047 (including dietary requests or direct bank transfer with zero online fees).',
    conciergeButtonLabel: 'Message Concierge on WhatsApp',
    fallbackLinkNote: 'If the button above does not open, use this direct link:',
    unsubscribeNote: 'You are receiving this service reminder regarding a booking started on Nightlife Milan.',
    unsubscribeLinkLabel: 'Stop these booking reminders',
  };
  if (stepId === 'step_1_1h') {
    return {
      ...base,
      subject: (v) => `Your booking request for ${v} is ready to confirm`,
      preheader: (p) => `Pick up right where you left off for ${p}`,
      lead: (c) =>
        c.isPaymentFailed
          ? `we noticed your payment attempt for ${c.venueSummary} did not go through. No charge was made, and your selection is still saved.`
          : `we saved your selection on Nightlife Milan for ${c.venueSummary} so you can finish confirming your spots without re-entering your details.`,
      bodySecond: () =>
        'On the secure checkout page you can pay by card, Apple Pay, Google Pay, or split into installments with Klarna, Scalapay, Affirm, or Afterpay / Clearpay.',
      psNote: () => 'P.S. Your official voucher and access code are emailed as soon as payment completes.',
      whatsapp: (c, n) =>
        `${n ? `Hi ${n}, ` : 'Hello, '}we saved your open request on Nightlife Milan for ${c.packageSummary} (${c.totalFormatted}). You can confirm your spots directly here: ${c.recoveryUrl} If you have any questions about entry times, tables or menus, just reply here.`,
    };
  }
  if (stepId === 'step_2_24h') {
    return {
      ...base,
      subject: (v) => `Need any help with your night at ${v}?`,
      preheader: (p) => `Your confirmation link for ${p} is still active`,
      lead: (c) =>
        `your booking request for ${c.venueSummary} is still awaiting confirmation. We wanted to check whether you needed any details clarified before locking in your spots.`,
      bodySecond: () =>
        'Whether you are organizing a group table, noting dietary preferences for the kitchen, or arranging an instant bank transfer, our WhatsApp Concierge replies within minutes.',
      psNote: () =>
        'P.S. Even if an earlier payment window timed out, the button above automatically opens a fresh payment session.',
      whatsapp: (c, n) =>
        `${n ? `Hi ${n}, ` : 'Hello, '}checking in from Nightlife Milan regarding ${c.packageSummary}. Did you have any questions on table placement, dress code, or menu options before confirming? Direct checkout link: ${c.recoveryUrl}`,
    };
  }
  if (stepId === 'step_3_72h') {
    return {
      ...base,
      subject: (v) => `Availability update for ${v}`,
      preheader: (p) => `Confirm ${p} while current rates remain open`,
      lead: (c) =>
        `quick update on your pending request for ${c.venueSummary}: spots and current pricing are only locked in once payment is completed.`,
      bodySecond: () =>
        'As tables and guest-list allocations fill up across our Milan partner venues, popular tiers close or move to higher release tiers. If you would also like to compare a venue of equal or higher standing, reply to this message and we will share the best options open right now.',
      psNote: () => 'P.S. You can complete confirmation in under a minute via the link above.',
      whatsapp: (c, n) =>
        `${n ? `Hi ${n}, ` : 'Hello, '}quick update from Nightlife Milan on ${c.packageSummary} (${c.totalFormatted}): allocations tighten as the date approaches and spots are only held once confirmed. Direct link: ${c.recoveryUrl} Let me know if you want to compare another top Milan venue.`,
    };
  }
  return {
    ...base,
    subject: (v) => `Final reminder before closing your ${v} request`,
    preheader: () => 'Your pending request will be archived tomorrow with no further reminders',
    lead: (c) =>
      `this is our final reminder regarding your pending request for ${c.venueSummary}. Once the 7-day window closes tomorrow, we will archive this open request and send no further automated reminders.`,
    bodySecond: () =>
      'If you would still like to secure your spots, you can use your direct confirmation link below within the next 24 hours.',
    psNote: () => 'P.S. No further automated messages will be sent for this request after tomorrow.',
    whatsapp: (c, n) =>
      `${n ? `Hi ${n}, ` : 'Hello, '}final courtesy reminder from Nightlife Milan for ${c.packageSummary}: your 7-day pending request closes tomorrow and we will not send further automated follow-ups. If you still wish to confirm within the next 24 hours: ${c.recoveryUrl}`,
  };
}

export function renderRecoveryMessages(ctx: RecoveryMessageContext): RenderedRecoveryMessages {
  const lang = resolveRecoveryLang(ctx.locale);
  const pack = buildCopyPack(lang, ctx.stepId);
  const firstName = cleanCustomerFirstName(ctx.customerFirstName);
  const shortVenue = (ctx.venueSummary || 'Nightlife Milan').slice(0, 56);
  const shortPkg = (ctx.packageSummary || shortVenue).slice(0, 90);

  const emailSubject = pack.subject(shortVenue);
  const emailPreheader = pack.preheader(shortPkg);
  const greeting = pack.greeting(firstName);
  const lead = pack.lead(ctx);
  const second = pack.bodySecond(ctx);
  const ps = pack.psNote(ctx);

  const dateRowHtml = ctx.eventDateFormatted
    ? `<tr><td style="padding:6px 0;color:#52525B;font-size:14px;">${escapeHtml(pack.dateLabel)}</td><td style="padding:6px 0;color:#0A0A0C;font-size:14px;font-weight:600;text-align:right;">${escapeHtml(ctx.eventDateFormatted)}</td></tr>`
    : '';

  const emailHtml = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escapeHtml(emailSubject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#EDEBE6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0A0A0C;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(emailPreheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#EDEBE6;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;background-color:#FFFFFF;border:1px solid #D6D3CD;">
          <tr>
            <td style="background-color:#0A0A0C;padding:18px 28px;color:#F6F1E7;font-size:13px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;">
              NIGHTLIFE MILAN · CONCIERGE
            </td>
          </tr>
          <tr>
            <td style="padding:28px 28px 12px 28px;font-size:16px;line-height:1.6;color:#0A0A0C;">
              <p style="margin:0 0 14px 0;font-weight:600;">${escapeHtml(greeting)}</p>
              <p style="margin:0 0 14px 0;">${escapeHtml(lead)}</p>
              <p style="margin:0 0 22px 0;color:#27272A;">${escapeHtml(second)}</p>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F8F7F4;border:1px solid #E4E1DA;padding:16px 18px;margin:0 0 24px 0;">
                <tr>
                  <td colspan="2" style="padding:0 0 10px 0;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#52525B;border-bottom:1px solid #E4E1DA;">
                    ${escapeHtml(pack.summaryTitle)}
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0 6px 0;color:#52525B;font-size:14px;">${escapeHtml(pack.packageLabel)}</td>
                  <td style="padding:10px 0 6px 0;color:#0A0A0C;font-size:14px;font-weight:600;text-align:right;">${escapeHtml(ctx.packageSummary)}</td>
                </tr>
                ${dateRowHtml}
                <tr>
                  <td style="padding:6px 0;color:#52525B;font-size:14px;">${escapeHtml(pack.refLabel)}</td>
                  <td style="padding:6px 0;color:#0A0A0C;font-size:13px;font-family:monospace;text-align:right;">${escapeHtml(ctx.referenceCode)}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0 0 0;border-top:1px solid #E4E1DA;color:#0A0A0C;font-size:15px;font-weight:700;">${escapeHtml(pack.totalLabel)}</td>
                  <td style="padding:10px 0 0 0;border-top:1px solid #E4E1DA;color:#0A0A0C;font-size:16px;font-weight:700;text-align:right;">${escapeHtml(ctx.totalFormatted)}</td>
                </tr>
              </table>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 22px 0;">
                <tr>
                  <td align="center">
                    <a href="${escapeHtml(ctx.recoveryUrl)}" style="display:inline-block;background-color:#D9381E;color:#FFFFFF;text-decoration:none;font-size:15px;font-weight:700;padding:14px 28px;letter-spacing:0.04em;text-transform:uppercase;">
                      ${escapeHtml(pack.ctaLabel)}
                    </a>
                  </td>
                </tr>
              </table>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F3F8F5;border:1px solid #CBE5D4;padding:16px 18px;margin:0 0 20px 0;">
                <tr>
                  <td style="font-size:14px;line-height:1.5;color:#18181B;">
                    <strong style="display:block;margin-bottom:6px;color:#0A0A0C;">${escapeHtml(pack.conciergeBoxTitle)}</strong>
                    <span>${escapeHtml(pack.conciergeBoxBody)}</span>
                    <div style="margin-top:12px;">
                      <a href="${escapeHtml(ctx.whatsappHelpUrl)}" style="display:inline-block;background-color:#25D366;color:#050505;text-decoration:none;font-size:13px;font-weight:700;padding:9px 16px;">
                        ${escapeHtml(pack.conciergeButtonLabel)} · +39 351 912 7047
                      </a>
                    </div>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 12px 0;font-size:13px;color:#52525B;word-break:break-all;">
                ${escapeHtml(pack.fallbackLinkNote)}<br>
                <a href="${escapeHtml(ctx.recoveryUrl)}" style="color:#0A0A0C;">${escapeHtml(ctx.recoveryUrl)}</a>
              </p>
              <p style="margin:0 0 10px 0;font-size:14px;color:#27272A;">${escapeHtml(ps)}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px;background-color:#F8F7F4;border-top:1px solid #E4E1DA;font-size:12px;line-height:1.5;color:#71717A;">
              Nightlife Milan · WhatsApp Concierge +39 351 912 7047 · concierge@nightlifemilan.com<br>
              ${escapeHtml(pack.unsubscribeNote)}
              <a href="${escapeHtml(ctx.unsubscribeUrl)}" style="color:#3F3F46;text-decoration:underline;">${escapeHtml(pack.unsubscribeLinkLabel)}</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const emailText = [
    greeting,
    '',
    lead,
    '',
    second,
    '',
    `${pack.summaryTitle}:`,
    `- ${pack.packageLabel}: ${ctx.packageSummary}`,
    ...(ctx.eventDateFormatted ? [`- ${pack.dateLabel}: ${ctx.eventDateFormatted}`] : []),
    `- ${pack.refLabel}: ${ctx.referenceCode}`,
    `- ${pack.totalLabel}: ${ctx.totalFormatted}`,
    '',
    `${pack.ctaLabel}: ${ctx.recoveryUrl}`,
    '',
    `${pack.conciergeBoxTitle}`,
    pack.conciergeBoxBody,
    `WhatsApp: ${ctx.whatsappHelpUrl}`,
    '',
    ps,
    '',
    `${pack.unsubscribeLinkLabel}: ${ctx.unsubscribeUrl}`,
  ].join('\n');

  const whatsappText = pack.whatsapp(ctx, firstName);

  return {
    lang,
    emailSubject,
    emailPreheader,
    emailHtml,
    emailText,
    whatsappText,
  };
}
