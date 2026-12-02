import { DEFAULT_LOCALE, getLocaleDef, type LocaleCode } from '@/lib/i18n/locales';

export interface AccessibilityTocEntry {
  id: string;
  label: string;
}

export interface AccessibilitySection {
  id: string;
  h2: string;
  p1: string;
  p2: string;
  h3: string;
  bullets: readonly string[];
}

export interface AccessibilityStatementDoc {
  footerLabel: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  updatedLabel: string;
  heroAlt: string;
  lead: string;
  toc: readonly AccessibilityTocEntry[];
  sections: readonly AccessibilitySection[];
  supportBoxTitle: string;
  supportBoxBody: string;
  emailCta: string;
  whatsappCta: string;
}

export const ACCESSIBILITY_STATEMENT_35: Record<LocaleCode, AccessibilityStatementDoc> = {
  "en": {
    "footerLabel": "Accessibility Statement",
    "metaTitle": "Web Accessibility Statement | Nightlife Milan",
    "metaDescription": "WCAG 2.1 AA accessibility statement for Nightlife Milan: keyboard navigation, contrast standards, screen readers and step-free club assistance.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Nightlife Milan Web Accessibility Statement",
    "updatedLabel": "Technical audit updated: 2 December 2026 · Standard UNI CEI EN 301 549 & WCAG 2.1 Level AA",
    "heroAlt": "Nightlife Milan multilingual concierge desk assisting guests with accessible club entry and table reservations",
    "lead": "Nightlife Milan is committed to making its digital platform, event calendar, editorial guides, and VIP reservation service usable by everyone, regardless of visual, auditory, motor, or cognitive abilities. We design and test every template in alignment with the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA, European Standard EN 301 549, and Directive (EU) 2019/882 (European Accessibility Act).",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Conformance Status & Standards"
      },
      {
        "id": "acc-measures",
        "label": "Technical Accessibility Measures"
      },
      {
        "id": "acc-compatibility",
        "label": "Compatibility & Physical Venue Access"
      },
      {
        "id": "acc-feedback",
        "label": "Feedback, Support & Enforcement"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Conformance Status and Reference Standards",
        "p1": "This website is partially conformant with WCAG 2.1 Level AA and UNI CEI EN 301 549 due to minor third-party map embeds described below, for which accessible text alternatives are always provided on the same page. Regular automated audits and manual keyboard and screen-reader inspections are carried out whenever navigation components, search dialogs, or booking flows are updated.",
        "p2": "Our visual system pairs warm ivory typography (#F6F1E7 and #EAE3D5) against deep noir surfaces (#050505 and #0B0A09), maintaining luminance contrast ratios well above the 4.5:1 threshold for body copy and 3:1 for interactive controls across all 35 supported languages, including right-to-left layouts for Arabic.",
        "h3": "Core Interface Guarantees",
        "bullets": [
          "Semantic HTML5 landmarks (header, nav, main, section, article, footer) and a strict single-H1 heading hierarchy on every route.",
          "Full keyboard operability via Tab, Shift+Tab, Enter, Escape, and Ctrl+K search shortcuts with visible emerald focus rings (#25D366).",
          "Responsive reflow up to 200% browser zoom and 320 CSS pixel viewports without clipped text or horizontal scrolling.",
          "Explicit lang and dir attributes synchronized across all 35 language editions and localized table-of-contents anchors."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Technical Measures and Assistive Technology Support",
        "p1": "Interactive drawers, language switchers, modal search panels, and newsletter subscription forms expose explicit ARIA roles, aria-expanded states, aria-controls bindings, and aria-live validation alerts. Decorative graphic accents are hidden with aria-hidden so screen readers announce only meaningful editorial and transactional content.",
        "p2": "Motion and backdrop transitions honour the operating system prefers-reduced-motion setting: automatic hero crossfades pause immediately when reduced motion is active, and every horizontal event carousel provides explicit previous and next buttons alongside native touch and trackpad scrolling.",
        "h3": "Forms, Media and Navigation Controls",
        "bullets": [
          "Every form input includes a programmatic label, clear format instructions, and polite role=alert error feedback without time limits.",
          "Venue photographs and 4:5 event cards carry descriptive alt text identifying the club, neighbourhood, and evening atmosphere.",
          "Minimum 44x44 CSS pixel hit targets on mobile navigation bars, language selectors, and direct WhatsApp or email actions.",
          "Zero intrusive cookie walls, zero auto-playing audio, and zero flashing elements above three flashes per second."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Browser Compatibility, Known Limits and Step-Free Club Access",
        "p1": "Nightlife Milan is tested with NVDA, Apple VoiceOver (macOS and iOS), and Android TalkBack on current versions of Chrome, Safari, Firefox, and Edge. Optional embedded Google Maps frames load only on explicit user request and are always accompanied by written street addresses, metro stops, and direct directions links.",
        "p2": "Accessibility extends beyond the screen to Milan's partner venues. Historic buildings, rooftops, and garden clubs vary in architectural layout: our concierge team verifies step-free entrances, passenger lifts (such as the 20th-floor elevators at Voya Rooftop), accessible restrooms, and seated VIP areas before your arrival.",
        "h3": "Dedicated Venue Assistance Before You Arrive",
        "bullets": [
          "Advance confirmation of step-free doors, ramps, lifts, and ground-floor or private table placement at all 22 partner clubs.",
          "Priority hostess welcome at the entrance to avoid crowded queues for guests with mobility, sensory, or medical needs."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Feedback Mechanism, Direct Support and Enforcement Procedure",
        "p1": "If you encounter any digital barrier on nightlifemilan.com, need event details in an alternative accessible format, or wish to arrange step-free admission at a partner venue, contact our team directly by email at concierge@nightlifemilan.com or via WhatsApp at +39 351 912 7047. Please specify the page URL, device, and assistive technology used.",
        "p2": "We acknowledge accessibility reports within 48 hours and provide a substantive resolution or accessible alternative within 5 business days. Never any surcharge applies to accessibility assistance.",
        "h3": "Supervisory Escalation Procedure",
        "bullets": [
          "If our response within 5 business days is unsatisfactory, you may submit a report to AgID (Agenzia per l'Italia Digitale) and the Digital Ombudsman under Italian Law 4/2004 and Legislative Decree 82/2022.",
          "Direct contacts active 7 days a week: concierge@nightlifemilan.com and WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Direct Accessibility & Step-Free Concierge Desk",
    "supportBoxBody": "Write to us to report a website barrier, request information in an alternative format, or coordinate step-free entry and reserved seating at Milan partner clubs.",
    "emailCta": "Email concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "it": {
    "footerLabel": "Dichiarazione di Accessibilità",
    "metaTitle": "Dichiarazione di Accessibilità Web | Nightlife Milan",
    "metaDescription": "Dichiarazione di accessibilità WCAG 2.1 AA di Nightlife Milan: navigazione da tastiera, contrasto visivo, screen reader e ingressi senza barriere.",
    "eyebrow": "WCAG 2.1 AA · UNI CEI EN 301 549",
    "h1": "Dichiarazione di Accessibilità di Nightlife Milan",
    "updatedLabel": "Verifica tecnica aggiornata il 2 dicembre 2026 · Standard UNI CEI EN 301 549, WCAG 2.1 AA e Legge 4/2004",
    "heroAlt": "Desk concierge multilingue di Nightlife Milan per assistenza su accessibilità digitale e ingressi agevolati nei club di Milano",
    "lead": "Nightlife Milan garantisce che il proprio portale digitale, il calendario serate, le guide sui quartieri e il servizio di prenotazione tavoli e liste siano utilizzabili da ogni persona, incluse le persone con disabilità visive, uditive, motorie o cognitive. Progettiamo e verifichiamo ogni pagina secondo le linee guida WCAG 2.1 di livello AA, la norma europea UNI CEI EN 301 549, la Direttiva (UE) 2019/882 (European Accessibility Act) e la Legge 9 gennaio 2004, n. 4 (Legge Stanca).",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Stato di Conformità e Standard"
      },
      {
        "id": "acc-measures",
        "label": "Misure Tecniche di Accessibilità"
      },
      {
        "id": "acc-compatibility",
        "label": "Compatibilità e Accesso Fisico ai Locali"
      },
      {
        "id": "acc-feedback",
        "label": "Segnalazioni, Supporto e Procedura AgID"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Stato di Conformità e Riferimenti Normativi",
        "p1": "Il sito nightlifemilan.com risulta parzialmente conforme ai requisiti WCAG 2.1 di livello AA e alla norma UNI CEI EN 301 549 esclusivamente per le mappe interattive di terze parti caricate su richiesta dell'utente, sempre accompagnate nella stessa pagina da indirizzi testuali completi, fermate metro e indicazioni scritte. Ogni rilascio viene sottoposto a controlli automatici sul codice e a prove manuali con tastiera e lettori di schermo.",
        "p2": "La tavolozza tipografica abbina testi avorio chiaro (#F6F1E7 ed #EAE3D5) su sfondi scuri ad alta leggibilità (#050505 e #0B0A09), assicurando un rapporto di contrasto superiore a 4,5:1 per il testo corrente e a 3:1 per i componenti interattivi in tutte le 35 lingue pubblicate, compreso l'orientamento da destra a sinistra per la lingua araba.",
        "h3": "Garanzie Strutturali dell'Interfaccia",
        "bullets": [
          "Regioni semantiche HTML5 (header, nav, main, section, article, footer) e gerarchia rigorosa con un solo titolo H1 per pagina.",
          "Navigazione completa da tastiera tramite Tab, Shift+Tab, Invio, Esc e scorciatoia di ricerca Ctrl+K con indicatore di focus visibile (#25D366).",
          "Impaginazione fluida fino al 200% di ingrandimento del testo e su schermi da 320 pixel CSS senza taglio dei contenuti o scorrimento orizzontale forzato.",
          "Attributi lang e dir dichiarati su tutte le 35 edizioni linguistiche con indice dei contenuti dotato di ancore interne verificabili."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Misure Tecniche e Tecnologie Assistive",
        "p1": "I menu mobili, il selettore lingua, la finestra di ricerca globale e il modulo di iscrizione alla newsletter espongono ruoli ARIA espliciti, stati aria-expanded, collegamenti aria-controls e avvisi di validazione aria-live. Gli elementi puramente decorativi sono marcati con aria-hidden affinché i lettori di schermo leggano solo informazioni utili alla scelta della serata o alla prenotazione.",
        "p2": "Le transizioni rispettano la preferenza di sistema prefers-reduced-motion: la rotazione fotografica della testata si arresta automaticamente per chi richiede movimento ridotto, mentre ogni carosello orizzontale offre pulsanti espliciti avanti e indietro oltre allo scorrimento naturale su touch e trackpad.",
        "h3": "Moduli, Immagini e Controlli Tattili",
        "bullets": [
          "Ogni campo modulo possiede un'etichetta programmatica associata, istruzioni chiare e messaggi di errore testuali senza scadenze a tempo.",
          "Le fotografie dei locali e le locandine 4:5 includono testi alternativi descrittivi sul club, il quartiere milanese e il formato della serata.",
          "Aree cliccabili minime di 44x44 pixel CSS su barra mobile, selettori e collegamenti diretti WhatsApp ed email.",
          "Assenza totale di banner cookie bloccanti, audio riprodotto in automatico o lampeggi superiori a tre cicli al secondo."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Compatibilità Browser, Limiti Noti e Accesso Senza Barriere nei Club",
        "p1": "Il portale è verificato con NVDA, Apple VoiceOver (macOS e iOS) e Android TalkBack sulle versioni correnti di Chrome, Safari, Firefox ed Edge. I riquadri Google Maps vengono attivati solo su clic volontario dell'utente e dispongono sempre di alternativa testuale immediata.",
        "p2": "Per noi l'accessibilità riguarda anche l'ingresso reale nei locali di Milano. Palazzi storici, terrazze panoramiche e club estivi presentano conformazioni architettoniche differenti: il nostro servizio concierge verifica in anticipo ingressi privi di gradini, ascensori dedicati (come la salita diretta al 20° piano del Voya Rooftop), servizi igienici attrezzati e postazioni tavolo sedute.",
        "h3": "Accoglienza Dedicata nei 22 Locali Partner",
        "bullets": [
          "Verifica preventiva di rampe, ascensori, varchi senza gradini e posizionamento agevolato del tavolo nei 22 club partner ufficiali.",
          "Accoglienza prioritaria all'ingresso con referente dedicato per evitare attese in coda agli ospiti con esigenze motorie o sensoriali."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Meccanismo di Feedback, Assistenza Diretta e Procedura di Attuazione",
        "p1": "Chiunque riscontri una barriera digitale su nightlifemilan.com, desideri ricevere informazioni sulle serate in un formato alternativo accessibile o voglia concordare un ingresso agevolato in un locale partner può scrivere a concierge@nightlifemilan.com oppure inviare un messaggio WhatsApp al numero +39 351 912 7047, indicando l'indirizzo della pagina e il dispositivo usato.",
        "p2": "Prendiamo in carico ogni segnalazione entro 48 ore e forniamo una risposta risolutiva o un'alternativa equivalente entro 5 giorni lavorativi, senza alcun sovrapprezzo sul servizio di prenotazione.",
        "h3": "Procedura di Attuazione e Ricorso AgID",
        "bullets": [
          "In caso di risposta insoddisfacente o mancato riscontro entro 5 giorni lavorativi, l'utente può inoltrare segnalazione ad AgID (Agenzia per l'Italia Digitale) e al Difensore Civico per il Digitale ai sensi della Legge 4/2004 e del D.Lgs. 82/2022.",
          "Recapiti ufficiali attivi 7 giorni su 7: email concierge@nightlifemilan.com e WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Sportello Accessibilità e Accoglienza Senza Barriere",
    "supportBoxBody": "Scrivici per segnalare una difficoltà sul sito, richiedere contenuti in formato alternativo o organizzare ingresso senza gradini e tavolo riservato nei club di Milano.",
    "emailCta": "Scrivi a concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "es": {
    "footerLabel": "Declaración de Accesibilidad",
    "metaTitle": "Declaración de Accesibilidad Web | Nightlife Milan",
    "metaDescription": "Declaración de accesibilidad WCAG 2.1 AA de Nightlife Milan: teclado, contraste, lectores de pantalla y acceso sin barreras en clubes de Milán.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Declaración de Accesibilidad de Nightlife Milan",
    "updatedLabel": "Revisión técnica actualizada el 2 de diciembre de 2026 · Norma EN 301 549 y WCAG 2.1 Nivel AA",
    "heroAlt": "Equipo concierge multilingüe de Nightlife Milan asistiendo con reservas accesibles y entrada sin escalones en Milán",
    "lead": "Nightlife Milan trabaja para que su plataforma digital, agenda de fiestas, guías de barrios y servicio de reserva de mesas VIP y listas estén al alcance de todas las personas, incluidas aquellas con discapacidad visual, auditiva, motora o cognitiva. Diseñamos y auditamos cada plantilla conforme a las pautas WCAG 2.1 de nivel AA, la norma europea EN 301 549 y la Directiva (UE) 2019/882 (Acta Europea de Accesibilidad).",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Estado de Conformidad y Normas"
      },
      {
        "id": "acc-measures",
        "label": "Medidas Técnicas de Accesibilidad"
      },
      {
        "id": "acc-compatibility",
        "label": "Compatibilidad y Acceso a los Clubes"
      },
      {
        "id": "acc-feedback",
        "label": "Contacto, Soporte y Reclamaciones"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Estado de Conformidad y Normativa Aplicable",
        "p1": "Este sitio web es parcialmente conforme con WCAG 2.1 Nivel AA y la norma EN 301 549 únicamente por los mapas interactivos externos cargados bajo petición expresa del usuario, que cuentan siempre en la misma página con direcciones completas en texto, paradas de metro e indicaciones escritas. Cada actualización supera pruebas automáticas y revisiones manuales con teclado y lector de pantalla.",
        "p2": "Nuestra paleta combina tipografía marfil (#F6F1E7 y #EAE3D5) sobre fondos oscuros (#050505 y #0B0A09), superando el contraste mínimo de 4,5:1 en textos y 3:1 en controles interactivos en las 35 ediciones lingüísticas del portal, incluido el diseño de derecha a izquierda en árabe.",
        "h3": "Garantías Estructurales de la Interfaz",
        "bullets": [
          "Regiones semánticas HTML5 (header, nav, main, section, article, footer) y jerarquía clara con un único encabezado H1 por ruta.",
          "Navegación íntegra por teclado mediante Tab, Shift+Tab, Enter, Escape y buscador rápido Ctrl+K con anillo de foco visible (#25D366).",
          "Adaptación fluida hasta un 200% de zoom y pantallas de 320 píxeles CSS sin pérdida de texto ni desplazamiento horizontal forzado.",
          "Atributos lang y dir definidos en los 35 idiomas con sumario navegable mediante anclas verificadas."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Medidas Técnicas y Tecnologías de Apoyo",
        "p1": "Los menús móviles, el selector de idioma, el buscador modal y el formulario de boletín incorporan roles ARIA explícitos, estados aria-expanded y avisos aria-live. Los elementos decorativos se marcan con aria-hidden para que los lectores de pantalla anuncien únicamente información relevante para elegir club o reservar mesa.",
        "p2": "Las animaciones respetan la preferencia prefers-reduced-motion del sistema operativo: las transiciones de portada se detienen automáticamente si el usuario solicita movimiento reducido y cada carrusel incluye botones explícitos de avance y retroceso además del desplazamiento táctil.",
        "h3": "Formularios, Imágenes y Controles Táctiles",
        "bullets": [
          "Cada campo de formulario dispone de etiqueta programática, instrucciones claras y mensajes de error accesibles sin límite de tiempo.",
          "Las fotografías de locales y carteles 4:5 incluyen texto alternativo descriptivo sobre el club, la zona de Milán y el ambiente nocturno.",
          "Áreas táctiles mínimas de 44x44 píxeles CSS en barras móviles, selectores de idioma y enlaces directos de WhatsApp y correo.",
          "Cero muros de cookies intrusivos, cero audio automático y cero destellos superiores a tres por segundo."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Compatibilidad de Navegadores y Acceso Físico Sin Barreras",
        "p1": "La plataforma se comprueba con NVDA, Apple VoiceOver y Android TalkBack en versiones actuales de Chrome, Safari, Firefox y Edge. Los mapas de Google solo se cargan tras confirmación del visitante e incluyen siempre dirección escrita alternativa.",
        "p2": "Nuestro compromiso abarca también el acceso físico a las discotecas y terrazas de Milán. Antes de tu llegada confirmamos entradas sin escalones, ascensores directos como el del piso 20 de Voya Rooftop, baños adaptados y mesas VIP con asiento reservado.",
        "h3": "Asistencia Previa en los 22 Clubes Asociados",
        "bullets": [
          "Confirmación previa de rampas, ascensores, puertas sin escalones y ubicación cómoda de mesa en los 22 locales oficiales.",
          "Recepción prioritaria en puerta con anfitriona para evitar esperas en cola a personas con movilidad reducida o necesidades sensoriales."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Mecanismo de Comunicación, Soporte y Procedimiento de Aplicación",
        "p1": "Si detectas cualquier barrera digital en nightlifemilan.com, necesitas información en un formato alternativo o deseas coordinar acceso sin escalones en un club de Milán, escríbenos a concierge@nightlifemilan.com o por WhatsApp al +39 351 912 7047 indicando la URL y el dispositivo utilizado.",
        "p2": "Acusamos recibo en menos de 48 horas y ofrecemos una solución efectiva en un plazo máximo de 5 días hábiles sin coste adicional.",
        "h3": "Vía de Reclamación Oficial",
        "bullets": [
          "Si la respuesta en 5 días hábiles no resulta satisfactoria, puedes presentar reclamación ante AgID (Agenzia per l'Italia Digitale) conforme a la Ley italiana 4/2004 y el Decreto Legislativo 82/2022.",
          "Canales directos operativos los 7 días de la semana: concierge@nightlifemilan.com y WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Atención de Accesibilidad y Acceso Sin Escalones",
    "supportBoxBody": "Escríbenos para comunicar una barrera web, pedir información en formato alternativo o preparar entrada accesible y mesa reservada en los clubes de Milán.",
    "emailCta": "Escribir a concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "fr": {
    "footerLabel": "Déclaration d’Accessibilité",
    "metaTitle": "Déclaration d’Accessibilité Web | Nightlife Milan",
    "metaDescription": "Déclaration d’accessibilité WCAG 2.1 AA de Nightlife Milan : navigation clavier, contraste, lecteurs d’écran et accès PMR dans les clubs de Milan.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Déclaration d’Accessibilité de Nightlife Milan",
    "updatedLabel": "Audit technique mis à jour le 2 décembre 2026 · Norme EN 301 549 et WCAG 2.1 niveau AA",
    "heroAlt": "Service concierge multilingue Nightlife Milan accompagnant l’accueil accessible et les réservations dans les clubs milanais",
    "lead": "Nightlife Milan s’engage à rendre son site, son calendrier de soirées, ses guides de quartiers et son service de réservation de tables VIP accessibles à toutes et à tous, y compris aux personnes en situation de handicap visuel, auditif, moteur ou cognitif. Chaque gabarit est conçu et vérifié selon les règles WCAG 2.1 niveau AA, la norme européenne EN 301 549 et la Directive (UE) 2019/882 (Acte européen sur l’accessibilité).",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "État de Conformité et Normes"
      },
      {
        "id": "acc-measures",
        "label": "Mesures Techniques d’Accessibilité"
      },
      {
        "id": "acc-compatibility",
        "label": "Compatibilité et Accès aux Clubs"
      },
      {
        "id": "acc-feedback",
        "label": "Signalement, Assistance et Recours"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. État de Conformité et Référentiels",
        "p1": "Le site nightlifemilan.com est partiellement conforme aux critères WCAG 2.1 niveau AA et EN 301 549 uniquement en raison des cartes interactives tierces chargées sur action volontaire, toujours accompagnées sur la même page des adresses complètes, stations de métro et repères écrits. Chaque mise en production fait l’objet de contrôles automatisés et d’essais manuels au clavier et au lecteur d’écran.",
        "p2": "Notre charte associe une typographie ivoire (#F6F1E7 et #EAE3D5) à des fonds sombres profonds (#050505 et #0B0A09), assurant un ratio de contraste supérieur à 4,5:1 pour le texte courant et à 3:1 pour les éléments interactifs dans les 35 langues publiées, y compris l’affichage de droite à gauche en arabe.",
        "h3": "Garanties Structurelles de l’Interface",
        "bullets": [
          "Balises sémantiques HTML5 (header, nav, main, section, article, footer) et hiérarchie stricte avec un seul titre H1 par page.",
          "Navigation complète au clavier via Tab, Maj+Tab, Entrée, Échap et recherche rapide Ctrl+K avec contour de focus visible (#25D366).",
          "Mise en page fluide jusqu’à 200 % de zoom texte et sur écrans de 320 pixels CSS sans troncature ni défilement horizontal imposé.",
          "Attributs lang et dir renseignés sur les 35 éditions linguistiques avec sommaire cliquable à ancres vérifiées."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Mesures Techniques et Technologies d’Assistance",
        "p1": "Les menus mobiles, le sélecteur de langue, la fenêtre de recherche et le formulaire d’inscription à la newsletter exposent des rôles ARIA explicites, des états aria-expanded et des messages aria-live. Les ornements visuels portent l’attribut aria-hidden afin que les lecteurs d’écran restituent uniquement les contenus utiles.",
        "p2": "Les animations respectent le réglage système prefers-reduced-motion : le fondu photographique d’accueil s’arrête automatiquement lorsque la réduction de mouvement est activée, et chaque carrousel propose des boutons précédent et suivant en complément du défilement tactile.",
        "h3": "Formulaires, Médias et Commandes Tactiles",
        "bullets": [
          "Chaque champ de saisie possède une étiquette programmatique, des consignes claires et un message d’erreur lisible sans limite de temps.",
          "Les photos de clubs et affiches 4:5 comportent un texte alternatif décrivant l’établissement, le quartier milanais et l’ambiance.",
          "Zones d’activation d’au moins 44x44 pixels CSS sur la barre mobile, les sélecteurs et les boutons WhatsApp ou courriel.",
          "Aucun bandeau cookie bloquant, aucun son lancé automatiquement et aucun clignotement supérieur à trois flashs par seconde."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Compatibilité Navigateurs et Accès Sans Marche dans les Clubs",
        "p1": "Le portail est testé avec NVDA, Apple VoiceOver et Android TalkBack sur Chrome, Safari, Firefox et Edge. Les plans Google Maps ne se chargent qu’à la demande explicite du visiteur et disposent toujours d’une alternative textuelle complète.",
        "p2": "L’accessibilité se prolonge sur le terrain dans les clubs et rooftops de Milan. Avant votre venue, notre conciergerie vérifie les entrées de plain-pied, les ascenseurs dédiés comme celui du 20e étage du Voya Rooftop, les sanitaires adaptés et les tables assises réservées.",
        "h3": "Accueil Personnalisé dans les 22 Clubs Partenaires",
        "bullets": [
          "Vérification préalable des rampes, ascenseurs, accès sans marche et emplacements de table adaptés dans nos 22 établissements partenaires.",
          "Accueil prioritaire à l’entrée avec hôtesse dédiée afin d’éviter l’attente en file aux personnes à mobilité réduite."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Retour d’Information, Assistance Directe et Voie de Recours",
        "p1": "Si vous rencontrez un obstacle numérique sur nightlifemilan.com, souhaitez recevoir des informations dans un format alternatif ou organiser un accès adapté dans un club partenaire, écrivez à concierge@nightlifemilan.com ou sur WhatsApp au +39 351 912 7047 en précisant l’URL concernée et votre équipement.",
        "p2": "Nous accusons réception sous 48 heures et apportons une réponse concrète ou une solution équivalente sous 5 jours ouvrés, sans aucun supplément tarifaire.",
        "h3": "Procédure Officielle de Médiation",
        "bullets": [
          "En cas de réponse insatisfaisante sous 5 jours ouvrés, vous pouvez saisir l’AgID (Agenzia per l’Italia Digitale) conformément à la loi italienne 4/2004 et au décret législatif 82/2022.",
          "Contacts directs 7j/7 : concierge@nightlifemilan.com et WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Guichet Accessibilité et Accueil PMR à Milan",
    "supportBoxBody": "Contactez-nous pour signaler une difficulté sur le site, obtenir un format alternatif ou préparer une entrée sans marche et une table assise dans nos clubs partenaires.",
    "emailCta": "Écrire à concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "de": {
    "footerLabel": "Barrierefreiheitserklärung",
    "metaTitle": "Erklärung zur Barrierefreiheit | Nightlife Milan",
    "metaDescription": "WCAG 2.1 AA Erklärung zur Barrierefreiheit von Nightlife Milan: Tastaturnavigation, Kontrast, Screenreader und stufenloser Clubzugang in Mailand.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Erklärung zur Barrierefreiheit von Nightlife Milan",
    "updatedLabel": "Technische Prüfung aktualisiert am 2. Dezember 2026 · Norm EN 301 549 und WCAG 2.1 Stufe AA",
    "heroAlt": "Mehrsprachiger Concierge-Desk von Nightlife Milan für barrierefreie Tischreservierungen und Clubzugänge in Mailand",
    "lead": "Nightlife Milan setzt sich dafür ein, dass seine digitale Plattform, der Eventkalender, die Stadtteil-Guides sowie die Reservierung von VIP-Tischen und Gästelisten für alle Menschen nutzbar sind, unabhängig von visuellen, auditiven, motorischen oder kognitiven Einschränkungen. Wir entwickeln und prüfen jede Vorlage gemäß den Richtlinien WCAG 2.1 Stufe AA, der europäischen Norm EN 301 549 und der Richtlinie (EU) 2019/882 (European Accessibility Act).",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Konformitätsstatus und Normen"
      },
      {
        "id": "acc-measures",
        "label": "Technische Maßnahmen"
      },
      {
        "id": "acc-compatibility",
        "label": "Kompatibilität und Clubzugang"
      },
      {
        "id": "acc-feedback",
        "label": "Feedback, Kontakt und Durchsetzung"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Stand der Vereinbarkeit mit den Anforderungen",
        "p1": "Diese Website ist mit WCAG 2.1 Stufe AA und EN 301 549 teilweise vereinbar; die einzige Ausnahme betreffen optionale Google-Maps-Karten von Drittanbietern, die erst nach ausdrücklichem Klick geladen werden und auf derselben Seite stets durch vollständige Textadressen, Metrostationen und Wegbeschreibungen ergänzt sind. Jede Änderung wird automatisiert sowie manuell per Tastatur und Screenreader geprüft.",
        "p2": "Unser Farbschema kombiniert helle Elfenbeinschrift (#F6F1E7 und #EAE3D5) mit tiefdunklen Oberflächen (#050505 und #0B0A09) und übertrifft das Mindestkontrastverhältnis von 4,5:1 für Fließtext sowie 3:1 für Bedienelemente in allen 35 Sprachversionen einschließlich des Rechts-nach-links-Layouts für Arabisch.",
        "h3": "Strukturelle Garantien der Oberfläche",
        "bullets": [
          "Semantische HTML5-Bereiche (header, nav, main, section, article, footer) und eine eindeutige H1-Überschriftenstruktur auf jeder Seite.",
          "Vollständige Tastaturbedienbarkeit über Tab, Umschalt+Tab, Eingabe, Escape und Suchbefehl Strg+K mit sichtbarem Fokusring (#25D366).",
          "Verlustfreie Darstellung bis 200 % Textzoom und auf 320 CSS-Pixel breiten Bildschirmen ohne abgeschnittene Inhalte oder Querscrollen.",
          "Korrekte lang- und dir-Attribute in allen 35 Sprachen sowie direkt ansteuerbare Inhaltsverzeichnis-Anker."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Technische Umsetzung und Assistive Technologien",
        "p1": "Mobile Menüs, Sprachumschalter, Suchdialoge und das Newsletter-Formular stellen eindeutige ARIA-Rollen, aria-expanded-Zustände und aria-live-Prüfhinweise bereit. Rein dekorative Grafikelemente sind mit aria-hidden ausgezeichnet, damit Screenreader ausschließlich relevante Inhalte vorlesen.",
        "p2": "Bewegungen berücksichtigen die Systemeinstellung prefers-reduced-motion: automatische Bildwechsel im Kopfbereich stoppen sofort bei aktivierter Bewegungsreduktion, und jedes horizontale Karussell besitzt eigene Vor- und Zurück-Schaltflächen zusätzlich zur Touch-Steuerung.",
        "h3": "Formulare, Bilder und Touch-Ziele",
        "bullets": [
          "Jedes Eingabefeld verfügt über ein verknüpftes Label, klare Hinweise und verständliche Fehlermeldungen ohne Zeitlimit.",
          "Clubfotos und 4:5-Eventkarten enthalten beschreibende Alternativtexte zu Venue, Mailänder Stadtteil und Abendformat.",
          "Mindestens 44x44 CSS-Pixel große Klick- und Tippflächen bei mobilen Leisten, Sprachwahl und direkten WhatsApp- oder E-Mail-Links.",
          "Keine blockierenden Cookie-Wände, kein automatisch abspielender Ton und keine Lichtblitze über drei Frequenzen pro Sekunde."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Browser-Kompatibilität und Stufenloser Zugang in Mailänder Clubs",
        "p1": "Das Portal wird regelmäßig mit NVDA, Apple VoiceOver und Android TalkBack unter aktuellen Versionen von Chrome, Safari, Firefox und Edge getestet. Externe Kartenansichten werden nur auf Wunsch aktiviert und bieten stets ausgeschriebene Ortsangaben.",
        "p2": "Barrierefreiheit gilt für uns ebenso vor Ort in den Mailänder Partnerclubs. Vor Ihrem Besuch klärt unser Concierge-Team stufenlose Eingänge, Personenaufzüge wie in die 20. Etage des Voya Rooftop, barrierefreie Sanitäranlagen und reservierte Sitzplätze im VIP-Bereich.",
        "h3": "Persönliche Unterstützung in allen 22 Partnerclubs",
        "bullets": [
          "Vorabprüfung von Rampen, Aufzügen, schwellenlosen Zugängen und gut erreichbaren Tischpositionen in allen 22 Partner-Venues.",
          "Bevorzugter Empfang am Eingang durch Hostessen, um Wartezeiten in der Schlange für Gäste mit Mobilitäts- oder Sinnesbedarf zu vermeiden."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Feedback-Mechanismus, Direkthilfe und Durchsetzungsverfahren",
        "p1": "Sollten Sie auf nightlifemilan.com auf eine digitale Barriere stoßen, Inhalte in einem alternativen Format benötigen oder einen stufenlosen Clubbesuch in Mailand planen, schreiben Sie uns an concierge@nightlifemilan.com oder per WhatsApp an +39 351 912 7047 unter Angabe der Seiten-URL und Ihres Endgeräts.",
        "p2": "Wir bestätigen jede Meldung binnen 48 Stunden und liefern innerhalb von 5 Werktagen eine konkrete Lösung oder barrierefreie Alternative ohne Aufpreis.",
        "h3": "Offizielle Schlichtungsstelle",
        "bullets": [
          "Bei nicht zufriedenstellender Antwort innerhalb von 5 Werktagen können Sie sich gemäß dem italienischen Gesetz 4/2004 und Gesetzesdekret 82/2022 an die AgID (Agenzia per l'Italia Digitale) wenden.",
          "Direkter Kontakt an 7 Tagen pro Woche: concierge@nightlifemilan.com und WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Anlaufstelle für Barrierefreiheit & Stufenlosen Clubzugang",
    "supportBoxBody": "Schreiben Sie uns, um Barrieren auf der Website zu melden, alternative Formate anzufordern oder stufenlosen Einlass und Sitzplätze in Mailänder Clubs abzustimmen.",
    "emailCta": "E-Mail an concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "pt": {
    "footerLabel": "Declaração de Acessibilidade",
    "metaTitle": "Declaração de Acessibilidade Web | Nightlife Milan",
    "metaDescription": "Declaração de acessibilidade WCAG 2.1 AA da Nightlife Milan: navegação por teclado, contraste, leitores de ecrã e acesso sem degraus em Milão.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Declaração de Acessibilidade da Nightlife Milan",
    "updatedLabel": "Auditoria técnica atualizada em 2 de dezembro de 2026 · Norma EN 301 549 e WCAG 2.1 Nível AA",
    "heroAlt": "Equipa concierge multilingue da Nightlife Milan no apoio a reservas acessíveis e entrada sem barreiras nos clubes de Milão",
    "lead": "A Nightlife Milan compromete-se a tornar a sua plataforma digital, o calendário de festas, os guias de bairros e o serviço de reservas de mesas VIP acessíveis a todas as pessoas, incluindo utilizadores com deficiência visual, auditiva, motora ou cognitiva. Desenvolvemos e testamos cada página segundo as diretrizes WCAG 2.1 Nível AA, a norma europeia EN 301 549 e a Diretiva (UE) 2019/882 (Lei Europeia da Acessibilidade).",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Estado de Conformidade e Normas"
      },
      {
        "id": "acc-measures",
        "label": "Medidas Técnicas de Acessibilidade"
      },
      {
        "id": "acc-compatibility",
        "label": "Compatibilidade e Acesso aos Clubes"
      },
      {
        "id": "acc-feedback",
        "label": "Contacto, Apoio e Procedimento Legal"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Estado de Conformidade e Normas de Referência",
        "p1": "Este website está parcialmente conforme com as WCAG 2.1 Nível AA e a norma EN 301 549 apenas devido aos mapas interativos externos carregados mediante pedido explícito do utilizador, sempre acompanhados na mesma página por moradas completas em texto, estações de metro e indicações escritas. Cada atualização passa por verificações automáticas e testes manuais com teclado e leitor de ecrã.",
        "p2": "O sistema visual combina tipografia marfim (#F6F1E7 e #EAE3D5) sobre fundos escuros profundos (#050505 e #0B0A09), garantindo um rácio de contraste superior a 4,5:1 no texto corrido e 3:1 nos controlos interativos nas 35 línguas disponíveis, incluindo a leitura da direita para a esquerda em árabe.",
        "h3": "Garantias Estruturais da Interface",
        "bullets": [
          "Regiões semânticas HTML5 (header, nav, main, section, article, footer) e hierarquia rigorosa com um único título H1 por página.",
          "Navegação integral por teclado através de Tab, Shift+Tab, Enter, Escape e atalho Ctrl+K com anel de foco visível (#25D366).",
          "Adaptação fluida até 200% de ampliação de texto e ecrãs de 320 píxeis CSS sem corte de conteúdo nem deslocamento horizontal forçado.",
          "Atributos lang e dir configurados nas 35 edições linguísticas com índice navegável por âncoras verificadas."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Medidas Técnicas e Tecnologias de Apoio",
        "p1": "Os menus móveis, o seletor de idioma, a pesquisa modal e o formulário de newsletter expõem funções ARIA explícitas, estados aria-expanded e alertas aria-live. Os detalhes decorativos usam aria-hidden para que os leitores de ecrã anunciem apenas informação útil para escolher a noite ou reservar mesa.",
        "p2": "As transições respeitam a preferência prefers-reduced-motion do sistema operativo: a rotação fotográfica de topo pausa automaticamente quando o movimento reduzido está ativo e cada carrossel inclui botões explícitos de anterior e seguinte além do toque.",
        "h3": "Formulários, Imagens e Controlos Táteis",
        "bullets": [
          "Cada campo de formulário inclui etiqueta programática, instruções claras e mensagens de erro acessíveis sem limite de tempo.",
          "As fotografias dos clubes e cartazes 4:5 apresentam texto alternativo descritivo sobre o espaço, o bairro de Milão e o formato da noite.",
          "Áreas de toque mínimas de 44x44 píxeis CSS na barra móvel, seletores e ligações diretas de WhatsApp e e-mail.",
          "Zero barreiras intrusivas de cookies, zero áudio automático e zero cintilações acima de três flashes por segundo."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Compatibilidade de Navegadores e Acesso Sem Degraus nos Clubes",
        "p1": "O portal é validado com NVDA, Apple VoiceOver e Android TalkBack nas versões atuais do Chrome, Safari, Firefox e Edge. Os mapas Google só são ativados após clique voluntário e contam sempre com morada escrita imediata.",
        "p2": "A acessibilidade estende-se também à entrada física nas discotecas e rooftops de Milão. Antes da sua chegada, a equipa concierge confirma entradas sem degraus, elevadores diretos como o do 20.º andar do Voya Rooftop, instalações sanitárias adaptadas e mesas VIP com lugares sentados.",
        "h3": "Acompanhamento Dedicado nos 22 Clubes Parceiros",
        "bullets": [
          "Confirmação prévia de rampas, elevadores, portas sem degraus e localização confortável da mesa nos 22 clubes parceiros oficiais.",
          "Receção prioritária à porta com relações-públicas para evitar filas de espera a visitantes com mobilidade reduzida ou necessidades sensoriais."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Mecanismo de Feedback, Apoio Direto e Procedimento de Supervisão",
        "p1": "Se encontrar alguma barreira digital em nightlifemilan.com, precisar de informações num formato alternativo ou quiser coordenar entrada acessível num clube de Milão, escreva para concierge@nightlifemilan.com ou envie mensagem no WhatsApp para +39 351 912 7047 indicando o URL da página e o dispositivo utilizado.",
        "p2": "Confirmamos a receção em 48 horas e apresentamos uma solução concreta ou alternativa acessível no prazo máximo de 5 dias úteis, sem qualquer custo adicional.",
        "h3": "Via Oficial de Recurso",
        "bullets": [
          "Caso a resposta em 5 dias úteis não seja satisfatória, pode apresentar reclamação junto da AgID (Agenzia per l'Italia Digitale) ao abrigo da Lei italiana 4/2004 e do Decreto Legislativo 82/2022.",
          "Contactos diretos todos os dias: concierge@nightlifemilan.com e WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Balcão de Acessibilidade e Entrada Sem Degraus",
    "supportBoxBody": "Fale connosco para comunicar uma dificuldade no site, pedir formatos alternativos ou organizar entrada acessível e mesa reservada nos clubes de Milão.",
    "emailCta": "Enviar e-mail para concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "nl": {
    "footerLabel": "Toegankelijkheidsverklaring",
    "metaTitle": "Toegankelijkheidsverklaring Web | Nightlife Milan",
    "metaDescription": "WCAG 2.1 AA toegankelijkheidsverklaring van Nightlife Milan: toetsenbordnavigatie, contrast, schermlezers en drempelvrije clubtoegang in Milaan.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Toegankelijkheidsverklaring van Nightlife Milan",
    "updatedLabel": "Technische controle bijgewerkt op 2 december 2026 · Norm EN 301 549 en WCAG 2.1 niveau AA",
    "heroAlt": "Meertalige conciërgedesk van Nightlife Milan voor toegankelijke tafelreserveringen en drempelvrije toegang tot clubs in Milaan",
    "lead": "Nightlife Milan zet zich in om het digitale platform, de evenementenkalender, de wijkgidsen en de VIP-reserveringsservice bruikbaar te maken voor iedereen, inclusief bezoekers met een visuele, auditieve, motorische of cognitieve beperking. Wij ontwerpen en toetsen elk sjabloon volgens WCAG 2.1 niveau AA, de Europese norm EN 301 549 en Richtlijn (EU) 2019/882 (Europese Toegankelijkheidswet).",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Nalevingsstatus en Normen"
      },
      {
        "id": "acc-measures",
        "label": "Technische Toegankelijkheidsmaatregelen"
      },
      {
        "id": "acc-compatibility",
        "label": "Compatibiliteit en Drempelvrije Clubs"
      },
      {
        "id": "acc-feedback",
        "label": "Feedback, Hulp en Handhaving"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Nalevingsstatus en Referentienormen",
        "p1": "Deze website voldoet gedeeltelijk aan WCAG 2.1 niveau AA en EN 301 549, uitsluitend vanwege optionele Google Maps-kaarten van derden die pas na een bewuste klik laden en op dezelfde pagina altijd worden aangevuld met volledige tekstadressen, metrohaltes en routebeschrijvingen. Elke release wordt automatisch en handmatig met toetsenbord en schermlezer gecontroleerd.",
        "p2": "Ons kleurenschema combineert ivoorkleurige typografie (#F6F1E7 en #EAE3D5) met diepzwarte achtergronden (#050505 en #0B0A09) en haalt ruimschoots de minimale contrastwaarde van 4,5:1 voor lopende tekst en 3:1 voor bedieningselementen in alle 35 talen, inclusief rechts-naar-links weergave voor Arabisch.",
        "h3": "Structurele Interfacegaranties",
        "bullets": [
          "Semantische HTML5-secties (header, nav, main, section, article, footer) en één duidelijke H1-kop op elke pagina.",
          "Volledige toetsenbordbediening met Tab, Shift+Tab, Enter, Escape en sneltoets Ctrl+K met zichtbare focusring (#25D366).",
          "Vloeiende schaalbaarheid tot 200% tekstzoom en schermen van 320 CSS-pixels zonder afgesneden tekst of horizontaal scrollen.",
          "Correcte lang- en dir-attributen in alle 35 taalversies met klikbare inhoudsopgave-ankers."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Technische Maatregelen en Hulpsoftware",
        "p1": "Mobiele menu's, de taalkiezer, het zoekvenster en het nieuwsbriefformulier bevatten expliciete ARIA-rollen, aria-expanded-statussen en aria-live-meldingen. Decoratieve lijnen zijn gemarkeerd met aria-hidden zodat schermlezers alleen relevante informatie voorlezen.",
        "p2": "Bewegingseffecten volgen de systeemvoorkeur prefers-reduced-motion: automatische beeldwissels bovenin pauzeren direct wanneer verminderde beweging actief is, en elke carrousel biedt duidelijke vorige- en volgende-knoppen naast aanraakbediening.",
        "h3": "Formulieren, Beelden en Aanraakdoelen",
        "bullets": [
          "Elk invoerveld heeft een gekoppeld label, heldere instructies en tekstuele foutmeldingen zonder tijdslimiet.",
          "Clubfoto's en 4:5-eventposters bevatten beschrijvende alt-teksten over de locatie, de Milanese wijk en de avondformule.",
          "Minimale klik- en aanraakvlakken van 44x44 CSS-pixels op mobiele balken, taalkiezers en directe WhatsApp- of e-maillinks.",
          "Geen blokkerende cookiemuren, geen automatisch afspelend geluid en geen flitsen boven drie keer per seconde."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Browsercompatibiliteit en Drempelvrije Toegang tot Clubs",
        "p1": "Het portaal wordt getest met NVDA, Apple VoiceOver en Android TalkBack op actuele versies van Chrome, Safari, Firefox en Edge. Ingesloten kaarten laden uitsluitend op verzoek van de bezoeker en hebben altijd een direct tekstalternatief.",
        "p2": "Toegankelijkheid telt voor ons ook bij de deur van de Milanese clubs en rooftops. Voor uw komst controleert ons conciërgeteam drempelvrije ingangen, personenliften zoals naar de 20e verdieping van Voya Rooftop, aangepaste toiletten en gereserveerde zitplaatsen.",
        "h3": "Persoonlijke Begeleiding bij alle 22 Partnerclubs",
        "bullets": [
          "Voorafgaande controle van hellingbanen, liften, drempelloze entrees en bereikbare tafelplaatsen bij alle 22 officiële partnerlocaties.",
          "Prioritaire ontvangst bij de ingang met hostess om wachtrijen te vermijden voor gasten met mobiliteits- of prikkelbehoeften."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Feedbackmechanisme, Directe Hulp en Handhavingsprocedure",
        "p1": "Loopt u tegen een digitale drempel aan op nightlifemilan.com, wenst u informatie in een alternatief formaat of wilt u drempelvrije toegang regelen bij een club in Milaan, mail dan naar concierge@nightlifemilan.com of stuur een WhatsApp naar +39 351 912 7047 met vermelding van de URL en uw toestel.",
        "p2": "Wij bevestigen uw bericht binnen 48 uur en bieden binnen 5 werkdagen een passende oplossing zonder extra kosten.",
        "h3": "Officiële Klachtenprocedure",
        "bullets": [
          "Bij een onbevredigend antwoord binnen 5 werkdagen kunt u een melding indienen bij AgID (Agenzia per l'Italia Digitale) volgens de Italiaanse Wet 4/2004 en Wetsdecreet 82/2022.",
          "Direct bereikbaar, 7 dagen per week: concierge@nightlifemilan.com en WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Loket Toegankelijkheid & Drempelvrije Clubtoegang",
    "supportBoxBody": "Neem contact op om een drempel op de site te melden, alternatieve formaten op te vragen of drempelvrije entree en zitplaatsen in Milaan af te stemmen.",
    "emailCta": "Mail naar concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "ru": {
    "footerLabel": "Заявление о доступности",
    "metaTitle": "Заявление о веб-доступности | Nightlife Milan",
    "metaDescription": "Заявление о доступности WCAG 2.1 AA портала Nightlife Milan: навигация с клавиатуры, контраст, экранные дикторы и безбарьерный вход в клубы Милана.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Заявление о доступности Nightlife Milan",
    "updatedLabel": "Техническая проверка обновлена 2 декабря 2026 г. · Стандарт EN 301 549 и WCAG 2.1 уровень AA",
    "heroAlt": "Многоязычная служба консьержа Nightlife Milan помогает гостям с доступным бронированием столов и безбарьерным входом в клубы Милана",
    "lead": "Nightlife Milan делает цифровую платформу, афишу вечеринок, путеводители по районам и сервис бронирования VIP-столов удобными для каждого человека, включая пользователей с нарушениями зрения, слуха, моторики или восприятия. Все шаблоны проектируются и проверяются по стандарту WCAG 2.1 уровня AA, европейской норме EN 301 549 и Директиве (ЕС) 2019/882 (Европейский акт о доступности).",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Статус соответствия и стандарты"
      },
      {
        "id": "acc-measures",
        "label": "Технические меры доступности"
      },
      {
        "id": "acc-compatibility",
        "label": "Совместимость и доступ в клубы"
      },
      {
        "id": "acc-feedback",
        "label": "Обратная связь и процедура обращения"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Статус соответствия и применимые стандарты",
        "p1": "Сайт nightlifemilan.com частично соответствует требованиям WCAG 2.1 уровня AA и стандарту EN 301 549 исключительно из-за сторонних интерактивных карт Google Maps, которые загружаются только по запросу пользователя и всегда продублированы на той же странице точным адресом, станцией метро и текстовым маршрутом. Каждое обновление проходит автоматическую проверку и ручное тестирование с клавиатурой и программой чтения с экрана.",
        "p2": "Цветовая схема сочетает светлый айвори-шрифт (#F6F1E7 и #EAE3D5) с глубоким темным фоном (#050505 и #0B0A09), обеспечивая контрастность выше 4,5:1 для основного текста и выше 3:1 для элементов управления на всех 35 языках портала, включая зеркальную верстку справа налево для арабского языка.",
        "h3": "Структурные гарантии интерфейса",
        "bullets": [
          "Семантическая разметка HTML5 (header, nav, main, section, article, footer) и строгая иерархия с одним заголовком H1 на каждой странице.",
          "Полное управление с клавиатуры клавишами Tab, Shift+Tab, Enter, Escape и быстрый поиск Ctrl+K с заметным контуром фокуса (#25D366).",
          "Адаптивная верстка при масштабировании текста до 200% и ширине экрана 320 пикселей CSS без обрезки строк и горизонтальной прокрутки.",
          "Атрибуты lang и dir заданы для всех 35 языковых версий вместе с кликабельным оглавлением и рабочими якорями."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Технические меры и вспомогательные технологии",
        "p1": "Мобильное меню, переключатель языков, модальное окно поиска и форма подписки снабжены явными ролями ARIA, состояниями aria-expanded и уведомлениями aria-live. Декоративные детали скрыты атрибутом aria-hidden, чтобы экранные дикторы озвучивали только полезную информацию о клубах и бронировании.",
        "p2": "Анимации учитывают системную настройку prefers-reduced-motion: автоматическая смена кадров на главном экране останавливается при включенном снижении движения, а каждая горизонтальная карусель оснащена кнопками вперед и назад помимо сенсорной прокрутки.",
        "h3": "Формы, изображения и сенсорные элементы",
        "bullets": [
          "Каждое поле ввода имеет связанную метку label, понятные подсказки и текстовые сообщения об ошибках без ограничения по времени.",
          "Фотографии заведений и афиши 4:5 снабжены содержательным описанием alt с указанием клуба, района Милана и формата вечера.",
          "Зоны нажатия не менее 44x44 пикселей CSS в мобильной панели, селекторах языка и кнопках связи WhatsApp и электронной почты.",
          "Отсутствие блокирующих баннеров cookie, автозапуска звука и мигающих элементов с частотой выше трех вспышек в секунду."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Совместимость браузеров и безбарьерный вход в клубы Милана",
        "p1": "Платформа тестируется со связками NVDA, Apple VoiceOver и Android TalkBack в актуальных версиях Chrome, Safari, Firefox и Edge. Встроенные карты открываются только по клику посетителя и всегда сопровождаются текстовым адресом.",
        "p2": "Мы заботимся о доступности и непосредственно в заведениях Милана. Перед вашим визитом консьерж-служба проверяет входы без ступенек, пассажирские лифты, включая подъем на 20-й этаж Voya Rooftop, оборудованные туалетные комнаты и удобное расположение сидячих VIP-столов.",
        "h3": "Персональное сопровождение в 22 партнерских клубах",
        "bullets": [
          "Предварительное согласование пандусов, лифтов, безбарьерного входа и удобного стола во всех 22 официальных клубах-партнерах.",
          "Приоритетная встреча с хостес у входа без ожидания в очереди для гостей с особыми двигательными или сенсорными потребностями."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Обратная связь, прямая поддержка и порядок рассмотрения обращений",
        "p1": "Если вы столкнулись с цифровым барьером на сайте nightlifemilan.com, хотите получить информацию о событиях в альтернативном формате или организовать безбарьерный вход в клуб Милана, напишите на concierge@nightlifemilan.com или в WhatsApp по номеру +39 351 912 7047, указав адрес страницы и ваше устройство.",
        "p2": "Мы подтверждаем получение обращения в течение 48 часов и предоставляем решение или доступную альтернативу в срок до 5 рабочих дней без каких-либо доплат.",
        "h3": "Официальная процедура обжалования",
        "bullets": [
          "При неудовлетворительном ответе в течение 5 рабочих дней вы вправе направить обращение в AgID (Agenzia per l'Italia Digitale) согласно Закону Италии 4/2004 и Законодательному декрету 82/2022.",
          "Прямая связь без выходных: concierge@nightlifemilan.com и WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Служба доступности и безбарьерного входа в клубы",
    "supportBoxBody": "Напишите нам, чтобы сообщить о помехе на сайте, запросить альтернативный формат или согласовать вход без ступенек и удобный стол в клубах Милана.",
    "emailCta": "Написать на concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "tr": {
    "footerLabel": "Erişilebilirlik Beyanı",
    "metaTitle": "Web Erişilebilirlik Beyanı | Nightlife Milan",
    "metaDescription": "Nightlife Milan WCAG 2.1 AA erişilebilirlik beyanı: klavye gezintisi, kontrast standartları, ekran okuyucu uyumu ve Milano kulüplerinde engelsiz giriş.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Nightlife Milan Web Erişilebilirlik Beyanı",
    "updatedLabel": "Teknik denetim güncellemesi: 2 Aralık 2026 · EN 301 549 ve WCAG 2.1 Düzey AA standardı",
    "heroAlt": "Milano kulüplerinde engelsiz giriş ve VIP masa rezervasyonu için destek veren çok dilli Nightlife Milan concierge ekibi",
    "lead": "Nightlife Milan; dijital platformunu, etkinlik takvimini, semt rehberlerini ve VIP masa rezervasyon hizmetini görme, işitme, hareket veya bilişsel farklılıkları olan bireyler dahil herkes için erişilebilir kılmayı taahhüt eder. Tüm şablonlar WCAG 2.1 Düzey AA, Avrupa standardı EN 301 549 ve (AB) 2019/882 sayılı Avrupa Erişilebilirlik Yasası doğrultusunda geliştirilir ve denetlenir.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Uygunluk Durumu ve Standartlar"
      },
      {
        "id": "acc-measures",
        "label": "Teknik Erişilebilirlik Önlemleri"
      },
      {
        "id": "acc-compatibility",
        "label": "Tarayıcı Uyumu ve Engelsiz Kulüp Girişi"
      },
      {
        "id": "acc-feedback",
        "label": "Geri Bildirim, Destek ve Başvuru Yolu"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Uygunluk Durumu ve Referans Standartlar",
        "p1": "nightlifemilan.com web sitesi, yalnızca kullanıcının açık isteğiyle yüklenen ve aynı sayfada her zaman açık adres, metro durağı ve yazılı yol tarifiyle desteklenen üçüncü taraf harita bileşenleri nedeniyle WCAG 2.1 Düzey AA ve EN 301 549 standartlarıyla kısmen uyumludur. Her sürüm otomatik kod taramalarından ve klavye ile ekran okuyucu testlerinden geçer.",
        "p2": "Görsel tasarımımız koyu zeminler (#050505 ve #0B0A09) üzerinde fildişi metin tonlarını (#F6F1E7 ve #EAE3D5) kullanarak Arapça sağdan sola düzen dahil 35 dilin tamamında gövde metinlerinde 4,5:1 ve etkileşimli öğelerde 3:1 kontrast sınırının üzerine çıkar.",
        "h3": "Arayüz Yapısal Güvenceleri",
        "bullets": [
          "Anlamsal HTML5 bölgeleri (header, nav, main, section, article, footer) ve her sayfada tek bir H1 başlığıyla net hiyerarşi.",
          "Tab, Shift+Tab, Enter, Escape ve Ctrl+K hızlı arama kısayolu ile görünür odak halkası (#25D366) eşliğinde tam klavye kullanımı.",
          "%200 metin yakınlaştırma ve 320 CSS piksel ekran genişliğinde içerik kesilmeden veya yatay kaydırma gerektirmeden esnek yerleşim.",
          "35 dil sürümünün tamamında doğru lang ve dir nitelikleri ile doğrulanmış içindekiler bağlantıları."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Teknik Önlemler ve Yardımcı Teknolojiler",
        "p1": "Mobil menüler, dil seçici, arama penceresi ve bülten aboneliği formu açık ARIA rolleri, aria-expanded durumları ve aria-live doğrulama bildirimleri sunar. Süsleme amaçlı grafik öğeler aria-hidden ile gizlenerek ekran okuyucuların yalnızca anlamlı bilgileri aktarması sağlanır.",
        "p2": "Hareketli geçişler işletim sisteminin prefers-reduced-motion tercihine uyar: azaltılmış hareket etkinleştirildiğinde üst görsel geçişleri otomatik olarak durur ve her yatay etkinlik karuselinde dokunmatik kaydırmanın yanında ileri ve geri düğmeleri bulunur.",
        "h3": "Formlar, Görseller ve Dokunma Alanları",
        "bullets": [
          "Her form alanı programatik bir etikete, net açıklamalara ve süre sınırı olmayan anlaşılır hata mesajlarına sahiptir.",
          "Mekan fotoğrafları ve 4:5 etkinlik afişleri kulübü, Milano semtini ve gece konseptini anlatan açıklayıcı alt metinler içerir.",
          "Mobil alt çubuk, dil seçiciler ve doğrudan WhatsApp ile e-posta bağlantılarında en az 44x44 CSS piksel dokunma alanı sunulur.",
          "Ekranı kaplayan çerez duvarları, otomatik başlayan sesler veya saniyede üçten fazla çakan görsel efektler kullanılmaz."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Tarayıcı Uyumluluğu ve Milano Kulüplerinde Engelsiz Erişim",
        "p1": "Platform; Chrome, Safari, Firefox ve Edge tarayıcılarının güncel sürümlerinde NVDA, Apple VoiceOver ve Android TalkBack ile test edilir. Harici Google Haritalar çerçeveleri yalnızca ziyaretçi onayıyla açılır ve yazılı adres bilgisi her zaman hazır bulunur.",
        "p2": "Erişilebilirlik yaklaşımımız Milano'daki anlaşmalı mekanların kapısında da devam eder. Ziyaretinizden önce concierge ekibimiz basamaksız girişleri, Voya Rooftop'un 20. katına çıkan asansörler gibi doğrudan asansörleri, uygun tuvaletleri ve oturmalı VIP masalarını teyit eder.",
        "h3": "22 Anlaşmalı Kulüpte Öncelikli Karşılama",
        "bullets": [
          "22 resmi partner kulübün tamamında rampa, asansör, basamaksız kapı ve rahat ulaşılabilir masa konumunun önceden doğrulanması.",
          "Hareket veya duyusal hassasiyeti olan misafirlerin sıra beklememesi için kapıda hostes eşliğinde öncelikli karşılama."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Geri Bildirim, Doğrudan Destek ve Denetim Süreci",
        "p1": "nightlifemilan.com üzerinde dijital bir engelle karşılaşırsanız, etkinlik bilgilerini alternatif bir biçimde talep ederseniz veya bir Milano kulübünde engelsiz giriş planlamak isterseniz sayfa adresini ve cihazınızı belirterek concierge@nightlifemilan.com adresine veya +39 351 912 7047 numaralı WhatsApp hattına yazabilirsiniz.",
        "p2": "Bildirimleri 48 saat içinde yanıtlıyor ve en geç 5 iş günü içinde ek ücret talep etmeksizin kalıcı çözüm veya erişilebilir alternatif sunuyoruz.",
        "h3": "Resmi Başvuru Merci",
        "bullets": [
          "5 iş günü içinde verilen yanıt yeterli bulunmazsa, İtalya 4/2004 sayılı Yasası ve 82/2022 sayılı Kanun Hükmünde Kararname uyarınca AgID (Agenzia per l'Italia Digitale) kurumuna başvurulabilir.",
          "Haftanın 7 günü açık resmi iletişim kanalları: concierge@nightlifemilan.com ve WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Erişilebilirlik ve Engelsiz Kulüp Girişi Masası",
    "supportBoxBody": "Sitedeki bir engeli bildirmek, alternatif format istemek veya Milano kulüplerinde basamaksız giriş ve oturmalı masa ayarlamak için bize ulaşın.",
    "emailCta": "concierge@nightlifemilan.com adresine yazın",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "zh": {
    "footerLabel": "无障碍声明",
    "metaTitle": "网站无障碍声明 WCAG 2.1 AA | Nightlife Milan",
    "metaDescription": "Nightlife Milan 网站 WCAG 2.1 AA 与欧盟 EN 301 549 无障碍声明：全面支持键盘导航、高对比度显示、屏幕阅读器兼容以及米兰 22 家合作俱乐部的无台阶入场礼宾协助。",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Nightlife Milan 网站无障碍声明",
    "updatedLabel": "技术审核更新日期：2026年12月2日 · 遵循欧盟 EN 301 549 与 WCAG 2.1 AA 标准",
    "heroAlt": "Nightlife Milan 多语种礼宾团队协助宾客安排无障碍入场与米兰俱乐部贵宾卡座预订",
    "lead": "Nightlife Milan 致力于让数字平台、米兰派对日历、街区指南以及 VIP 卡座与嘉宾名单预订服务面向所有用户开放，无论视觉、听觉、行动或认知条件如何。我们依据 Web 内容无障碍指南 WCAG 2.1 AA 级、欧洲标准 UNI CEI EN 301 549 以及欧盟指令 (EU) 2019/882 (European Accessibility Act) 设计与检测全部 35 种语言页面。",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "合规状态与参考标准"
      },
      {
        "id": "acc-measures",
        "label": "无障碍技术实现措施"
      },
      {
        "id": "acc-compatibility",
        "label": "浏览器兼容与俱乐部无台阶通行"
      },
      {
        "id": "acc-feedback",
        "label": "反馈渠道、礼宾支持与监督程序"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. 合规状态与适用技术标准",
        "p1": "本网站 nightlifemilan.com 部分符合 WCAG 2.1 AA 级与 UNI CEI EN 301 549 标准，唯一例外是由用户主动点击加载的第三方 Google Maps 地图框架；同一页面始终提供完整文字地址、米兰地铁站名与步行路线说明。每次代码发布均通过自动化检测以及键盘与屏幕阅读器人工核验。",
        "p2": "界面视觉系统在深色背景 (#050505 与 #0B0A09) 上搭配暖象牙色文字 (#F6F1E7 与 #EAE3D5)，确保正文亮度对比度高于 4.5:1，交互控件对比度高于 3:1，涵盖包含阿拉伯语 RTL 从右向左排版在内的全部 35 个语言版本。",
        "h3": "核心界面结构保障",
        "bullets": [
          "采用语义化 HTML5 标签 (header, nav, main, section, article, footer)，每个路由严格保留唯一 H1 主标题与清晰的 H2、H3 层级。",
          "完整支持 Tab、Shift+Tab、Enter、Escape 以及 Ctrl+K 全局搜索键盘操作，并配有清晰可见的翠绿色焦点边框 (#25D366)。",
          "支持浏览器文字放大至 200% 及 320 CSS 像素窄屏自适应重排，不裁切文字且无需横向滚动。",
          "全部 35 种语言页面均声明准确的 lang 与 dir 属性，并提供带锚点校验的页面目录导航。"
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. 无障碍技术措施与辅助技术兼容",
        "p1": "移动端菜单、语言切换器、搜索弹窗与邮件订阅表单均配置明确的 ARIA 角色、aria-expanded 状态、aria-controls 关联以及 aria-live 验证提示。纯装饰性视觉元素标记 aria-hidden，确保屏幕阅读器仅播报实用的活动与预订信息。",
        "p2": "动态过渡严格响应操作系统的 prefers-reduced-motion 减弱动态效果设置：开启减弱动画后，首屏背景轮播立即停止自动切换，所有横向活动轮播除触控滑动外均配备独立的上一项与下一项按钮。",
        "h3": "表单验证、图像说明与触控尺寸",
        "bullets": [
          "每个表单输入框均绑定程序化 label 标签、格式说明以及无时间限制的 role=alert 文字错误提示。",
          "所有俱乐部实景照片与 4:5 活动海报均附带描述性 alt 替代文本，标明场地名称、米兰所在街区与夜间活动形式。",
          "移动底部导航栏、语言选择器及 WhatsApp 与电子邮件按钮均保持至少 44x44 CSS 像素触控热区。",
          "全站零遮挡式 Cookie 弹窗、零自动播放音频，且绝无每秒超过三次的闪烁元素。"
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. 浏览器兼容性与米兰合作俱乐部现场无障碍通行",
        "p1": "本网站已在最新版 Chrome、Safari、Firefox 与 Edge 浏览器上配合 NVDA、Apple VoiceOver (macOS 与 iOS) 及 Android TalkBack 完成兼容性测试。可选地图仅在访客确认后加载，并配有完整文字交通指南。",
        "p2": "我们的无障碍服务同样延伸至米兰线下夜生活场所。历史建筑、全景露台与花园俱乐部的结构各异，礼宾团队会在您抵达前核实无台阶入口、直达电梯（例如直达 Voya Rooftop 第 20 层的客梯）、无障碍洗手间以及带座位的 VIP 卡座区域。",
        "h3": "22 家官方合作俱乐部行前协助",
        "bullets": [
          "提前确认全部 22 家官方合作俱乐部的坡道、电梯、无门槛通道与便于通行的卡座位置。",
          "在入口处安排专属接待人员优先引导，协助行动不便或有感官需求的宾客免除排队等候。"
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. 反馈机制、直接支持与官方监督程序",
        "p1": "如您在访问 nightlifemilan.com 时遇到任何数字障碍、需要替代格式的活动资料，或希望预约米兰合作俱乐部的无台阶入场协助，请发送邮件至 concierge@nightlifemilan.com 或通过 WhatsApp 联系 +39 351 912 7047，并注明页面网址与使用设备。",
        "p2": "我们将在 48 小时内确认收到反馈，并在 5 个工作日内提供实质性解决方案或等效无障碍替代服务，全程不收取任何额外费用。",
        "h3": "官方申诉与执行渠道",
        "bullets": [
          "若您在 5 个工作日内未获得满意答复，可依据意大利第 4/2004 号法律与第 82/2022 号法令向意大利数字署 AgID (Agenzia per l'Italia Digitale) 提交申诉。",
          "每周 7 天直通联系方式：电子邮件 concierge@nightlifemilan.com 与 WhatsApp +39 351 912 7047。"
        ]
      }
    ],
    "supportBoxTitle": "无障碍数字支持与俱乐部无台阶接待专线",
    "supportBoxBody": "欢迎随时联系我们反馈网站无障碍问题、索取替代格式资讯，或提前协调米兰合作俱乐部的无台阶入场与预留座位。",
    "emailCta": "发送邮件至 concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "ar": {
    "footerLabel": "بيان إمكانية الوصول",
    "metaTitle": "بيان إمكانية الوصول الرقمي | Nightlife Milan",
    "metaDescription": "بيان إمكانية الوصول وفق معيار WCAG 2.1 AA لمنصة Nightlife Milan: التنقل بلوحة المفاتيح، التباين البصري، قارئات الشاشة والدخول الميسر لنوادي ميلانو.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "بيان إمكانية الوصول لمنصة Nightlife Milan",
    "updatedLabel": "آخر تحديث للمراجعة التقنية: 2 ديسمبر 2026 · وفق المعيار الأوروبي EN 301 549 وWCAG 2.1 المستوى AA",
    "heroAlt": "فريق كونسيرج Nightlife Milan متعدد اللغات لمساعدة الضيوف في الحجز الميسر والدخول الخالي من العوائق إلى نوادي ميلانو",
    "lead": "تلتزم منصة Nightlife Milan بجعل موقعها الإلكتروني وجدول الفعاليات وأدلة الأحياء وخدمة حجز طاولات VIP وقوائم الضيوف متاحة لجميع المستخدمين، بمن فيهم الأشخاص ذوو الإعاقات البصرية أو السمعية أو الحركية أو الإدراكية. نصمم كل صفحة ونختبرها وفق إرشادات WCAG 2.1 من المستوى AA والمعيار الأوروبي EN 301 549 والتوجيه الأوروبي (EU) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "حالة المطابقة والمعايير المرجعية"
      },
      {
        "id": "acc-measures",
        "label": "التدابير التقنية والتقنيات المساعدة"
      },
      {
        "id": "acc-compatibility",
        "label": "التوافق والدخول الميسر إلى النوادي"
      },
      {
        "id": "acc-feedback",
        "label": "آلية الملاحظات والدعم وإجراءات المتابعة"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. حالة المطابقة والمعايير المعتمدة",
        "p1": "يتوافق موقع nightlifemilan.com جزئياً مع معيار WCAG 2.1 المستوى AA والمعيار EN 301 549، ويعود الاستثناء الوحيد إلى خرائط Google التفاعلية الخارجية التي لا يتم تحميلها إلا بطلب صريح من الزائر وترافقها دائماً في الصفحة نفسها عناوين نصية كاملة ومحطات المترو وإرشادات الوصول المكتوبة. تخضع كل تحديثات الموقع لفحوصات آلية واختبارات يدوية بلوحة المفاتيح وقارئات الشاشة.",
        "p2": "يعتمد نظامنا البصري نصوصاً بلون عاجي واضح (#F6F1E7 و#EAE3D5) فوق خلفيات داكنة عميقة (#050505 و#0B0A09) مما يحقق نسبة تباين تتجاوز 4.5:1 للنصوص الأساسية و3:1 لعناصر التحكم التفاعلية عبر جميع اللغات الـ 35 بما في ذلك التخطيط الكامل من اليمين إلى اليسار للغة العربية.",
        "h3": "الضمانات البنيوية للواجهة",
        "bullets": [
          "عناصر HTML5 دلالية واضحة (header وnav وmain وsection وarticle وfooter) مع عنوان H1 واحد فقط في كل صفحة.",
          "تحكم كامل عبر لوحة المفاتيح باستخدام Tab وShift+Tab وEnter وEscape واختصار البحث Ctrl+K مع إطار تركيز أخضر واضح (#25D366).",
          "إعادة تدفق مرنة للنصوص حتى نسبة تكبير 200% وعرض شاشة 320 بكسل CSS دون اقتطاع المحتوى أو التمرير الأفقي القسري.",
          "سمات lang وdir مضبوطة بدقة في جميع الإصدارات اللغوية الـ 35 مع فهرس محتويات بروابط داخلية موثقة."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. التدابير التقنية ودعم التقنيات المساعدة",
        "p1": "تتضمن القوائم المحمولة ومبدل اللغات ونافذة البحث ونموذج النشرة البريدية أدوار ARIA صريحة وحالات aria-expanded وتنبيهات تحقق aria-live. يتم إخفاء العناصر الزخرفية بسمة aria-hidden بحيث تقرأ برامج قراءة الشاشة المعلومات الفعلية الخاصة بالفعاليات والحجوزات فقط.",
        "p2": "تحترم التأثيرات الحركية إعداد النظام prefers-reduced-motion، إذ تتوقف انتقالات الصور التلقائية في الواجهة العلوية فوراً عند تفعيل تقليل الحركة، كما يحتوي كل شريط عرض أفقي على أزرار انتقال واضحة للسابق والتالي إلى جانب التمرير اللمسي.",
        "h3": "النماذج والصور ومساحات اللمس",
        "bullets": [
          "يرتبط كل حقل إدخال بتسمية برمجية واضحة وتعليمات مباشرة ورسائل خطأ نصية بدون مهلة زمنية.",
          "تحمل صور النوادي وبطاقات الفعاليات بنسبة 4:5 نصوصاً بديلة وصفية توضح اسم المكان والحي في ميلانووطبيعة السهرة.",
          "مساحات لمس ونقر لا تقل عن 44x44 بكسل CSS في الشريط السفلي للهاتف ومحددات اللغة وروابط WhatsApp والبريد الإلكتروني.",
          "عدم وجود نوافذ ملفات تعريف ارتباط حاجبة للشاشة أو صوت يعمل تلقائياً أو وميض يتجاوز ثلاث مرات في الثانية."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. توافق المتصفحات والدخول الخالي من العوائق في نوادي ميلانو",
        "p1": "يتم اختبار المنصة باستخدام NVDA وApple VoiceOver وAndroid TalkBack على أحدث إصدارات Chrome وSafari وFirefox وEdge. لا يتم تشغيل الخرائط المدمجة إلا بموافقة المستخدم مع توفر العنوان المكتوب دائماً.",
        "p2": "تمتد إمكانية الوصول لدينا إلى المرافق الفعلية في نوادي وشرفات ميلانو. يتحقق فريق الكونسيرج قبل وصولكم من المداخل الخالية من الدرج والمصاعد المباشرة مثل مصعد الطابق العشرين في Voya Rooftop ودورات المياه المجهزة والطاولات المخصصة للجلوس.",
        "h3": "مرافقة مسبقة في 22 نادياً شريكاً",
        "bullets": [
          "تأكيد مسبق للمنحدرات والمصاعد والمداخل المستوية ومواقع الطاولات المريحة في جميع النوادي الشريكة الـ 22.",
          "استقبال ذو أولوية عند البوابة لتجنب الانتظار في الطوابير للضيوف ذوي الاحتياجات الحركية أو الحسية."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. آلية الإبلاغ والدعم المباشر وإجراءات الإنفاذ",
        "p1": "في حال واجهتم أي عائق رقمي على موقع nightlifemilan.com أو رغبتم في الحصول على تفاصيل الفعاليات بصيغة بديلة أو تنسيق دخول ميسر إلى أحد نوادي ميلانو، يرجى مراسلتنا عبر البريد concierge@nightlifemilan.com أو عبر WhatsApp على الرقم +39 351 912 7047 مع ذكر رابط الصفحة والجهاز المستخدم.",
        "p2": "نؤكد استلام كل بلاغ خلال 48 ساعة ونقدم حلاً عملياً أو بديلاً متاحاً خلال 5 أيام عمل دون أي رسوم إضافية.",
        "h3": "إجراءات التصعيد الرسمية",
        "bullets": [
          "في حال عدم الرضا عن الرد خلال 5 أيام عمل، يمكن تقديم بلاغ إلى وكالة إيطاليا الرقمية AgID وفق القانون الإيطالي 4/2004 والمرسوم التشريعي 82/2022.",
          "قنوات التواصل المباشر طوال أيام الأسبوع: concierge@nightlifemilan.com وWhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "مكتب إمكانية الوصول والاستقبال الميسر في ميلانو",
    "supportBoxBody": "تواصل معنا للإبلاغ عن أي عائق في الموقع أو طلب محتوى بصيغة بديلة أو ترتيب دخول بدون درج وطاولة جلوس مخصصة في نوادي ميلانو.",
    "emailCta": "مراسلة concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "bg": {
    "footerLabel": "Декларация за достъпност",
    "metaTitle": "Декларация за уеб достъпност | Nightlife Milan",
    "metaDescription": "Декларация за достъпност по WCAG 2.1 AA на Nightlife Milan: клавиатурна навигация, контраст, екранни четци и достъпен вход в клубовете на Милано.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Декларация за достъпност на Nightlife Milan",
    "updatedLabel": "Технически преглед от 2 декември 2026 г. · Стандарт EN 301 549 и WCAG 2.1 ниво AA",
    "heroAlt": "Многоезичният консиерж екип на Nightlife Milan съдейства за достъпни резервации и вход без стъпала в клубовете на Милано",
    "lead": "Nightlife Milan се ангажира неговата дигитална платформа, календар със събития, пътеводители по квартали и услуга за резервации на VIP маси да бъдат използваеми от всеки човек, включително потребители със зрителни, слухови, двигателни или когнитивни затруднения. Всеки шаблон се разработва и проверява спрямо WCAG 2.1 ниво AA, европейския стандарт EN 301 549 и Директива (ЕС) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Статус на съответствие и стандарти"
      },
      {
        "id": "acc-measures",
        "label": "Технически мерки за достъпност"
      },
      {
        "id": "acc-compatibility",
        "label": "Съвместимост и достъп до клубовете"
      },
      {
        "id": "acc-feedback",
        "label": "Обратна връзка, помощ и надзор"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Статус на съответствие и приложими норми",
        "p1": "Този уебсайт е частично съвместим с WCAG 2.1 ниво AA и EN 301 549 единствено поради външните карти на Google Maps, които се зареждат само след изрично действие от посетителя и винаги са придружени на същата страница от пълен текстов адрес, спирки на метрото и писмени указания. Всяка промяна преминава през автоматични тестове и ръчни проверки с клавиатура и екранен четец.",
        "p2": "Визуалната ни система съчетава светъл шрифт цвят слонова кост (#F6F1E7 и #EAE3D5) върху тъмен фон (#050505 и #0B0A09), като поддържа контраст над 4,5:1 за основен текст и над 3:1 за интерактивни елементи във всички 35 езикови версии, включително оформлението от дясно наляво за арабски език.",
        "h3": "Структурни гаранции на интерфейса",
        "bullets": [
          "Семантични HTML5 зони (header, nav, main, section, article, footer) и ясна йерархия с точно едно заглавие H1 на страница.",
          "Пълна работа с клавиатура чрез Tab, Shift+Tab, Enter, Escape и бързо търсене Ctrl+K с видим фокус контур (#25D366).",
          "Гъвкаво пренареждане до 200% увеличение на текста и при екрани от 320 CSS пиксела без изрязване и без хоризонтално плъзгане.",
          "Коректни атрибути lang и dir за всички 35 езика със съдържание с проверени вътрешни котви."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Технически мерки и помощни технологии",
        "p1": "Мобилните менюта, езиковият селектор, прозорецът за търсене и формулярът за бюлетин използват ясни ARIA роли, състояния aria-expanded и известия aria-live. Декоративните графики са маркирани с aria-hidden, за да могат екранните четци да озвучават само съществената информация.",
        "p2": "Анимациите зачитат системната настройка prefers-reduced-motion: автоматичната смяна на кадри в началния екран спира при активирано намалено движение, а всяка хоризонтална въртележка предлага бутони напред и назад освен сензорно плъзгане.",
        "h3": "Формуляри, изображения и сензорни зони",
        "bullets": [
          "Всяко поле за въвеждане има свързан етикет, ясни инструкции и текстови съобщения за грешка без времеви лимит.",
          "Снимките на заведенията и картите 4:5 съдържат описателен алтернативен текст за клуба, квартала в Милано и вечерния формат.",
          "Минимална площ за докосване от 44x44 CSS пиксела в мобилната лента, езиковите менюта и директните бутони за WhatsApp и имейл.",
          "Без блокиращи банери за бисквитки, без автоматичен звук и без мигащи ефекти над три пъти в секунда."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Съвместимост с браузъри и достъп без стъпала в клубовете",
        "p1": "Платформата се тества с NVDA, Apple VoiceOver и Android TalkBack върху актуални версии на Chrome, Safari, Firefox и Edge. Картите се активират само по желание на потребителя с наличен текстов адрес.",
        "p2": "Грижата ни за достъпност продължава и на място в партньорските локации в Милано. Преди посещението ви нашият консиерж екип проверява входове без стъпала, директни асансьори като този до 20-ия етаж на Voya Rooftop, адаптирани санитарни помещения и резервирани седящи VIP маси.",
        "h3": "Предварително съдействие в 22 партньорски клуба",
        "bullets": [
          "Предварителна проверка на рампи, асансьори, входове без прагове и удобно разположение на масата във всички 22 официални клуба.",
          "Приоритетно посрещане с хостеса на входа без чакане на опашка за гости с двигателни или сензорни потребности."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Обратна връзка, директна поддръжка и процедура по контрол",
        "p1": "Ако срещнете дигитална пречка на nightlifemilan.com, желаете информация в алтернативен формат или искате да организирате достъпен вход в клуб в Милано, пишете на concierge@nightlifemilan.com или в WhatsApp на +39 351 912 7047, като посочите адреса на страницата и вашето устройство.",
        "p2": "Потвърждаваме всеки сигнал до 48 часа и предоставяме реално решение до 5 работни дни без допълнителни такси.",
        "h3": "Официална процедура за обжалване",
        "bullets": [
          "При незадоволителен отговор в рамките на 5 работни дни можете да подадете сигнал до AgID (Agenzia per l'Italia Digitale) съгласно италианския Закон 4/2004 и Законодателен декрет 82/2022.",
          "Директна връзка 7 дни в седмицата: concierge@nightlifemilan.com и WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Бюро за достъпност и вход без стъпала в Милано",
    "supportBoxBody": "Пишете ни за сигнал за пречка на сайта, алтернативен формат на информацията или организиране на вход без стъпала и запазена маса в клубовете на Милано.",
    "emailCta": "Имейл до concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "hr": {
    "footerLabel": "Izjava o pristupačnosti",
    "metaTitle": "Izjava o web pristupačnosti | Nightlife Milan",
    "metaDescription": "WCAG 2.1 AA izjava o pristupačnosti portala Nightlife Milan: navigacija tipkovnicom, kontrast, čitači zaslona i pristup klubovima u Milanu bez stepenica.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Izjava o pristupačnosti portala Nightlife Milan",
    "updatedLabel": "Tehnička provjera ažurirana 2. prosinca 2026. · Norma EN 301 549 i WCAG 2.1 razina AA",
    "heroAlt": "Višejezični concierge tim Nightlife Milan pomaže gostima pri pristupačnim rezervacijama i ulasku bez prepreka u klubove u Milanu",
    "lead": "Nightlife Milan predano osigurava da njegova digitalna platforma, kalendar događanja, vodiči po četvrtima i usluga rezervacije VIP stolova budu upotrebljivi svim osobama, uključujući korisnike s vidnim, slušnim, motoričkim ili kognitivnim poteškoćama. Svaki predložak oblikujemo i ispitujemo u skladu sa smjernicama WCAG 2.1 razine AA, europskom normom EN 301 549 i Direktivom (EU) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Status usklađenosti i standardi"
      },
      {
        "id": "acc-measures",
        "label": "Tehničke mjere pristupačnosti"
      },
      {
        "id": "acc-compatibility",
        "label": "Kompatibilnost i pristup klubovima"
      },
      {
        "id": "acc-feedback",
        "label": "Povratne informacije i nadzor"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Status usklađenosti i referentne norme",
        "p1": "Ova mrežna stranica djelomično je usklađena sa smjernicama WCAG 2.1 razine AA i normom EN 301 549 isključivo zbog vanjskih Google Maps karata koje se učitavaju tek na izričit zahtjev korisnika, uz koje su na istoj stranici uvijek navedene pune tekstualne adrese, postaje podzemne željeznice i pisane upute. Svaka objava prolazi automatske provjere te ručna testiranja tipkovnicom i čitačem zaslona.",
        "p2": "Naš vizualni sustav spaja svijetlu tipografiju boje bjelokosti (#F6F1E7 i #EAE3D5) s tamnim podlogama (#050505 i #0B0A09), održavajući omjer kontrasta iznad 4,5:1 za tekst i iznad 3:1 za interaktivne kontrole u svih 35 jezičnih izdanja, uključujući prikaz zdesna nalijevo za arapski jezik.",
        "h3": "Strukturna jamstva sučelja",
        "bullets": [
          "Semantičke HTML5 oznake (header, nav, main, section, article, footer) i jasna hijerarhija s jednim naslovom H1 po stranici.",
          "Potpuno upravljanje tipkovnicom putem tipki Tab, Shift+Tab, Enter, Escape i prečaca Ctrl+K uz vidljiv prsten fokusa (#25D366).",
          "Prilagodljiv prikaz do 200% povećanja teksta i na zaslonima širine 320 CSS piksela bez rezanja sadržaja ili vodoravnog klizanja.",
          "Točni atributi lang i dir u svih 35 jezika uz kazalo sadržaja s provjerenim sidrima."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Tehničke mjere i pomoćne tehnologije",
        "p1": "Mobilni izbornici, birač jezika, prozor pretraživanja i obrazac biltena koriste jasne ARIA uloge, stanja aria-expanded i obavijesti aria-live. Dekorativni detalji označeni su s aria-hidden kako bi čitači zaslona čitali samo korisne podatke o klubovima i rezervacijama.",
        "p2": "Animacije poštuju postavku sustava prefers-reduced-motion: automatske izmjene fotografija na vrhu stranice zaustavljaju se kada je uključeno smanjeno kretanje, a svaki vodoravni vrtuljak ima gumbe za prethodno i sljedeće uz klizanje dodirom.",
        "h3": "Obrasci, fotografije i dodirne točke",
        "bullets": [
          "Svako polje obrasca ima programsku oznaku, jasne upute i tekstualne poruke o pogrešci bez vremenskog ograničenja.",
          "Fotografije klubova i 4:5 plakati događanja nose opisne alt tekstove s nazivom kluba, četvrti u Milanu i vrstom večeri.",
          "Dodirne površine od najmanje 44x44 CSS piksela na mobilnoj traci, izbornicima jezika te izravnim WhatsApp i e-mail poveznicama.",
          "Bez nametljivih skočnih prozora za kolačiće, bez automatskog zvuka i bez bljeskanja iznad tri puta u sekundi."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Kompatibilnost preglednika i ulaz bez stepenica u klubove",
        "p1": "Portal se ispituje uz NVDA, Apple VoiceOver i Android TalkBack na aktualnim inačicama preglednika Chrome, Safari, Firefox i Edge. Ugrađene karte učitavaju se samo na klik posjetitelja uz dostupnu pisanu adresu.",
        "p2": "Pristupačnost za nas obuhvaća i stvarni ulazak u milanske klubove i krovne terase. Prije vašeg dolaska naš concierge tim provjerava ulaze bez stepenica, dizala poput izravnog dizala do 20. kata kluba Voya Rooftop, prilagođene sanitarne čvorove i sjedeća VIP mjesta.",
        "h3": "Osobna podrška u 22 partnerska kluba",
        "bullets": [
          "Prethodna provjera rampi, dizala, ulaza u razini tla i pristupačnog položaja stola u sva 22 službena partnerska kluba.",
          "Prioritetni doček s hostesom na ulazu bez čekanja u redu za goste sa smanjenom pokretljivošću ili senzornim potrebama."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Povratne informacije, izravna pomoć i postupak provedbe",
        "p1": "Ako naiđete na digitalnu prepreku na stranici nightlifemilan.com, trebate informacije u alternativnom obliku ili želite dogovoriti ulaz bez stepenica u klub u Milanu, javite nam se na concierge@nightlifemilan.com ili putem WhatsAppa na +39 351 912 7047 uz navođenje URL adrese i uređaja.",
        "p2": "Zaprimanje potvrđujemo u roku od 48 sati, a konkretno rješenje ili pristupačnu alternativu pružamo u roku od 5 radnih dana bez nadoplate.",
        "h3": "Službeni postupak prijave",
        "bullets": [
          "Ako odgovor u roku od 5 radnih dana nije zadovoljavajući, možete podnijeti prijavu agenciji AgID (Agenzia per l'Italia Digitale) prema talijanskom Zakonu 4/2004 i Zakonodavnoj uredbi 82/2022.",
          "Izravni kontakti svih 7 dana u tjednu: concierge@nightlifemilan.com i WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Podrška za pristupačnost i ulaz bez prepreka",
    "supportBoxBody": "Pišite nam radi prijave poteškoće na stranici, traženja alternativnog formata ili dogovora ulaza bez stepenica i rezerviranog stola u klubovima Milana.",
    "emailCta": "Pošaljite e-poštu na concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "cs": {
    "footerLabel": "Prohlášení o přístupnosti",
    "metaTitle": "Prohlášení o přístupnosti webu | Nightlife Milan",
    "metaDescription": "Prohlášení o přístupnosti WCAG 2.1 AA portálu Nightlife Milan: ovládání klávesnicí, kontrast, čtečky obrazovky a bezbariérový vstup do klubů v Miláně.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Prohlášení o přístupnosti Nightlife Milan",
    "updatedLabel": "Technická kontrola aktualizována 2. prosince 2026 · Norma EN 301 549 a WCAG 2.1 úroveň AA",
    "heroAlt": "Vícejazyčný concierge tým Nightlife Milan zajišťující bezbariérový vstup a rezervace VIP stolů v milánských klubech",
    "lead": "Nightlife Milan dbá na to, aby jeho digitální platforma, kalendář akcí, průvodci čtvrtěmi i rezervace VIP stolů a guestlistů byly plně použitelné pro každého návštěvníka včetně osob se zrakovým, sluchovým, pohybovým nebo kognitivním omezením. Každou šablonu navrhujeme a ověřujeme podle pravidel WCAG 2.1 úrovně AA, evropské normy EN 301 549 a směrnice (EU) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Stav souladu a normy"
      },
      {
        "id": "acc-measures",
        "label": "Technická opatření přístupnosti"
      },
      {
        "id": "acc-compatibility",
        "label": "Kompatibilita a bezbariérové kluby"
      },
      {
        "id": "acc-feedback",
        "label": "Zpětná vazba, podpora a dohled"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Stav souladu a referenční standardy",
        "p1": "Tento web je částečně v souladu s WCAG 2.1 úrovně AA a normou EN 301 549 výhradně kvůli volitelným mapám Google Maps třetích stran, které se načítají až po vědomém kliknutí uživatele a na téže stránce jsou vždy doplněny plnou textovou adresou, stanicemi metra a písemnou navigací. Každé nasazení prochází automatickými testy i ruční kontrolou pomocí klávesnice a čtečky obrazovky.",
        "p2": "Vizuální styl kombinuje světlé písmo v odstínu slonoviny (#F6F1E7 a #EAE3D5) s tmavým pozadím (#050505 a #0B0A09), čímž překračuje kontrastní poměr 4,5:1 u běžného textu a 3:1 u interaktivních prvků ve všech 35 jazykových mutacích včetně sazby zprava doleva pro arabštinu.",
        "h3": "Strukturální záruky rozhraní",
        "bullets": [
          "Sémantické oblasti HTML5 (header, nav, main, section, article, footer) a jasná hierarchie s jediným nadpisem H1 na každé stránce.",
          "Plné ovládání klávesnicí přes Tab, Shift+Tab, Enter, Escape a rychlé vyhledávání Ctrl+K s viditelným rámečkem fokusu (#25D366).",
          "Plynulé přizpůsobení až do 200% zvětšení písma a šířky 320 CSS pixelů bez ořezu textu či vynuceného vodorovného posuvu.",
          "Správné atributy lang a dir ve všech 35 jazycích a klikací obsah stránky s ověřenými kotvami."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Technická opatření a asistivní technologie",
        "p1": "Mobilní nabídky, přepínač jazyků, vyhledávací dialog i formulář zpravodaje využívají explicitní role ARIA, stavy aria-expanded a hlášení aria-live. Dekorativní prvky nesou atribut aria-hidden, aby čtečky obrazovky oznamovaly pouze podstatné informace o akcích a rezervacích.",
        "p2": "Animace respektují systémovou předvolbu prefers-reduced-motion: automatické prolínání snímků v záhlaví se při zapnutém omezení pohybu zastaví a každý vodorovný karusel nabízí kromě dotykového posuvu také tlačítka zpět a vpřed.",
        "h3": "Formuláře, obrázky a dotykové plochy",
        "bullets": [
          "Každé formulářové pole má programově přiřazený popisek, srozumitelné pokyny a textová chybová hlášení bez časového limitu.",
          "Fotografie podniků a karty akcí 4:5 obsahují popisné alternativní texty s názvem klubu, milánskou čtvrtí a formátem večera.",
          "Dotykové cíle o velikosti nejméně 44x44 CSS pixelů v mobilní liště, přepínačích jazyka a přímých odkazech na WhatsApp a e-mail.",
          "Žádné blokující cookie stěny, žádné automaticky spouštěné audio a žádné blikání nad tři záblesky za sekundu."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Kompatibilita prohlížečů a bezbariérový přístup do klubů",
        "p1": "Portál testujeme se čtečkami NVDA, Apple VoiceOver a Android TalkBack v aktuálních verzích prohlížečů Chrome, Safari, Firefox a Edge. Vložené mapy se spouštějí jen na vyžádání a vždy mají textovou alternativu.",
        "p2": "Přístupnost pro nás pokračuje i přímo u vstupu do milánských klubů a střešních teras. Před vaším příchodem concierge tým ověří vstupy bez schodů, osobní výtahy včetně výtahu do 20. patra Voya Rooftop, bezbariérové toalety a místa k sezení u VIP stolů.",
        "h3": "Osobní asistence ve 22 partnerských klubech",
        "bullets": [
          "Předběžné ověření nájezdových ramp, výtahů, bezprahových vstupů a vhodného umístění stolu ve všech 22 partnerských klubech.",
          "Přednostní přivítání hosteskou u vchodu bez čekání ve frontě pro hosty se sníženou pohyblivostí či smyslovými potřebami."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Zpětná vazba, přímá podpora a postup vymáhání",
        "p1": "Narazíte-li na webu nightlifemilan.com na digitální překážku, potřebujete-li informace v náhradním formátu nebo chcete domluvit bezbariérový vstup do klubu v Miláně, napište na concierge@nightlifemilan.com nebo na WhatsApp +39 351 912 7047 a uveďte adresu stránky a použité zařízení.",
        "p2": "Každé podání potvrzujeme do 48 hodin a věcné řešení či přístupnou alternativu poskytujeme nejpozději do 5 pracovních dnů bez jakýchkoli příplatků.",
        "h3": "Oficiální dozorový orgán",
        "bullets": [
          "Nebude-li odpověď do 5 pracovních dnů uspokojivá, můžete se obrátit na úřad AgID (Agenzia per l'Italia Digitale) podle italského zákona 4/2004 a legislativního dekretu 82/2022.",
          "Přímé kontakty 7 dní v týdnu: concierge@nightlifemilan.com a WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Podpora přístupnosti a bezbariérového vstupu",
    "supportBoxBody": "Napište nám pro nahlášení bariéry na webu, vyžádání náhradního formátu nebo zajištění vstupu bez schodů a rezervovaného sezení v klubech v Miláně.",
    "emailCta": "Napsat na concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "da": {
    "footerLabel": "Tilgængelighedserklæring",
    "metaTitle": "Webtilgængelighedserklæring | Nightlife Milan",
    "metaDescription": "WCAG 2.1 AA tilgængelighedserklæring for Nightlife Milan: tastaturnavigation, kontrast, skærmlæsere og trinfri adgang til klubber i Milano.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Tilgængelighedserklæring for Nightlife Milan",
    "updatedLabel": "Teknisk gennemgang opdateret 2. december 2026 · Standard EN 301 549 og WCAG 2.1 niveau AA",
    "heroAlt": "Nightlife Milans flersprogede concierge-team hjælper gæster med tilgængelig bordreservation og trinfri adgang til klubber i Milano",
    "lead": "Nightlife Milan arbejder målrettet for, at vores digitale platform, eventkalender, kvarterguides og VIP-bordbooking kan bruges af alle uanset syns-, høre-, bevægelses- eller kognitive forudsætninger. Vi udvikler og tester hver skabelon efter WCAG 2.1 niveau AA, den europæiske standard EN 301 549 og Direktiv (EU) 2019/882 (European Accessibility Act).",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Overholdelsesstatus og standarder"
      },
      {
        "id": "acc-measures",
        "label": "Tekniske tilgængelighedstiltag"
      },
      {
        "id": "acc-compatibility",
        "label": "Kompatibilitet og trinfri klubadgang"
      },
      {
        "id": "acc-feedback",
        "label": "Feedback, hjælp og klageadgang"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Overholdelsesstatus og referencestandarder",
        "p1": "Dette website overholder delvist WCAG 2.1 niveau AA og EN 301 549 udelukkende på grund af valgfrie Google Maps-kort fra tredjepart, som kun indlæses efter brugerens eget klik og altid ledsages på samme side af fulde tekstadresser, metrostationer og skrevne rutevejledninger. Hver udgivelse kontrolleres automatisk og testes manuelt med tastatur og skærmlæser.",
        "p2": "Vores farvesystem sætter lys elfenbensfarvet typografi (#F6F1E7 og #EAE3D5) mod dybe mørke flader (#050505 og #0B0A09), hvilket sikrer en kontrast over 4,5:1 for brødtekst og over 3:1 for interaktive knapper på alle 35 sprog, herunder højre-mod-venstre-visning på arabisk.",
        "h3": "Strukturelle grænsefladegarantier",
        "bullets": [
          "Semantiske HTML5-områder (header, nav, main, section, article, footer) og én entydig H1-overskrift på hver side.",
          "Fuld tastaturbetjening med Tab, Skift+Tab, Enter, Escape og genvejen Ctrl+K med tydelig fokusmarkering (#25D366).",
          "Responsiv ombrydning op til 200% tekstzoom og 320 CSS-pixel skærmbredde uden afskåret tekst eller vandret rulning.",
          "Korrekte lang- og dir-attributter på alle 35 sprogudgaver samt klikbar indholdsfortegnelse med verificerede ankre."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Tekniske tiltag og hjælpeteknologier",
        "p1": "Mobilmenuer, sprogvælger, søgevindue og nyhedsbrevsformular har eksplicitte ARIA-roller, aria-expanded-tilstande og aria-live-beskeder. Dekorative detaljer skjules med aria-hidden, så skærmlæsere kun oplæser relevant indhold om aftener og booking.",
        "p2": "Bevægelser respekterer operativsystemets indstilling prefers-reduced-motion: automatiske billedskift i toppen stopper straks ved reduceret bevægelse, og hver vandret karrusel har tydelige frem- og tilbageknapper ud over touch-rulning.",
        "h3": "Formularer, billeder og trykflader",
        "bullets": [
          "Hvert formularfelt har et tilknyttet label, klare anvisninger og tekstbaserede fejlmeddelelser uden tidsfrist.",
          "Klubfotos og 4:5-eventkort har beskrivende alt-tekster med stednavn, kvarter i Milano og aftenformat.",
          "Mindst 44x44 CSS-pixel trykflader på mobilbjælker, sprogvælgere og direkte WhatsApp- og e-mailknapper.",
          "Ingen blokerende cookie-mure, ingen automatisk afspillet lyd og ingen blink over tre gange i sekundet."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Browserkompatibilitet og trinfri adgang til Milanos klubber",
        "p1": "Portalen testes med NVDA, Apple VoiceOver og Android TalkBack i aktuelle versioner af Chrome, Safari, Firefox og Edge. Indlejrede kort indlæses kun efter klik og suppleres altid af skreven adresse.",
        "p2": "Tilgængelighed gælder også ved indgangen til Milanos klubber og rooftops. Inden din ankomst bekræfter vores concierge-team trinfrie indgange, elevatorer som direkte adgang til 20. etage på Voya Rooftop, tilpassede toiletter og reserverede siddepladser.",
        "h3": "Personlig assistance på alle 22 partnerklubber",
        "bullets": [
          "Forhåndstjek af ramper, elevatorer, dørtrin og bekvem bordplacering på samtlige 22 officielle partnerklubber.",
          "Prioriteret modtagelse ved indgangen med værtinde, så gæster med mobilitets- eller sansebehov undgår kø."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Feedback, direkte support og håndhævelsesprocedure",
        "p1": "Oplever du en digital barriere på nightlifemilan.com, har du brug for oplysninger i et alternativt format, eller ønsker du at arrangere trinfri adgang på en klub i Milano, kan du skrive til concierge@nightlifemilan.com eller på WhatsApp +39 351 912 7047 med angivelse af side-URL og enhed.",
        "p2": "Vi bekræfter henvendelsen inden for 48 timer og leverer en konkret løsning inden for 5 hverdage uden ekstra gebyr.",
        "h3": "Officiel klageinstans",
        "bullets": [
          "Hvis svaret inden for 5 hverdage ikke er tilfredsstillende, kan du indgive klage til AgID (Agenzia per l'Italia Digitale) i henhold til italiensk lov 4/2004 og lovdekret 82/2022.",
          "Direkte kontakt alle ugens 7 dage: concierge@nightlifemilan.com og WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Tilgængelighedsdesk & Trinfri Klubadgang",
    "supportBoxBody": "Skriv til os for at melde en barriere på siden, få oplysninger i alternativt format eller aftale trinfri indgang og siddeplads på Milanos klubber.",
    "emailCta": "Skriv til concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "et": {
    "footerLabel": "Juurdepääsetavuse avaldus",
    "metaTitle": "Veebi juurdepääsetavuse avaldus | Nightlife Milan",
    "metaDescription": "Nightlife Milani WCAG 2.1 AA juurdepääsetavuse avaldus: klaviatuuriga liikumine, kontrast, ekraanilugejad ja astmevaba sissepääs Milano klubidesse.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Nightlife Milani juurdepääsetavuse avaldus",
    "updatedLabel": "Tehniline kontroll uuendatud 2. detsembril 2026 · Standard EN 301 549 ja WCAG 2.1 tase AA",
    "heroAlt": "Nightlife Milani mitmekeelne concierge-tiim abistamas ligipääsetava lauabroneeringu ja astmevaba sissepääsuga Milano klubides",
    "lead": "Nightlife Milan tagab, et meie digiplatvorm, peokalender, linnaosade teejuhid ja VIP-laudade broneerimine oleksid kasutatavad kõigile inimestele sõltumata nägemis-, kuulmis-, liikumis- või kognitiivsetest erivajadustest. Kõik mallid on loodud ja kontrollitud kooskõlas suunistega WCAG 2.1 tase AA, Euroopa standardiga EN 301 549 ja direktiiviga (EL) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Vastavusseisund ja standardid"
      },
      {
        "id": "acc-measures",
        "label": "Tehnilised juurdepääsetavuse meetmed"
      },
      {
        "id": "acc-compatibility",
        "label": "Ühilduvus ja ligipääs klubidesse"
      },
      {
        "id": "acc-feedback",
        "label": "Tagasiside, tugi ja järelevalve"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Vastavusseisund ja viitestandardid",
        "p1": "See veebisait vastab osaliselt WCAG 2.1 tasemele AA ja standardile EN 301 549 üksnes kolmanda osapoole Google Mapsi kaartide tõttu, mis laaditakse vaid kasutaja selgel klikil ning mille juures on samal lehel alati täielik tekstiaadress, metroopeatused ja kirjalikud juhised. Iga uuendus läbib automaatkontrolli ning käsitsi testimise klaviatuuri ja ekraanilugejaga.",
        "p2": "Meie värvisüsteem ühendab heleda elevandiluutooni kirja (#F6F1E7 ja #EAE3D5) sügavtumeda taustaga (#050505 ja #0B0A09), hoides kontrastsuse üle 4,5:1 põhitekstil ja üle 3:1 juhtnuppudel kõigis 35 keeles, sealhulgas paremalt vasakule paigutuses araabia keeles.",
        "h3": "Liidese struktuursed tagatised",
        "bullets": [
          "Semantilised HTML5 piirkonnad (header, nav, main, section, article, footer) ja üksainus H1 pealkiri igal lehel.",
          "Täielik klaviatuuriga kasutatavus klahvidega Tab, Shift+Tab, Enter, Escape ja otsingu kiirklahviga Ctrl+K koos nähtava fookusjoonega (#25D366).",
          "Sujuv ümberpaigutus kuni 200% tekstisuurenduseni ja 320 CSS-piksli laiustel ekraanidel ilma teksti kärpimise või külgkerimiseta.",
          "Täpsed lang- ja dir-atribuudid kõigis 35 keeleversioonis ning kontrollitud ankrutega sisukord."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Tehnilised meetmed ja abitehnoloogiad",
        "p1": "Mobiilimenüüd, keelevalija, otsinguaken ja uudiskirja vorm sisaldavad selgeid ARIA rolle, aria-expanded olekuid ja aria-live teateid. Dekoratiivsed elemendid on märgitud atribuudiga aria-hidden, et ekraanilugejad esitaksid ainult sisulist teavet.",
        "p2": "Liikumisefektid arvestavad süsteemi sätet prefers-reduced-motion: päisefotode automaatne vahetus peatub vähendatud liikumise korral kohe ning igal horisontaalsel karussellil on lisaks puutekerimisele ka edasi-tagasi nupud.",
        "h3": "Vormid, pildid ja puutealad",
        "bullets": [
          "Igal vormiväljal on seotud silt, selged juhised ja ajapiiranguta tekstilised veateated.",
          "Klubifotodel ja 4:5 peokaartidel on kirjeldavad alt-tekstid klubi, Milano linnaosa ja peoformaadi kohta.",
          "Vähemalt 44x44 CSS-piksli suurused puutealad mobiiliribal, keelevalijatel ning WhatsAppi ja e-posti nuppudel.",
          "Puuduvad ekraani blokeerivad küpsisemüürid, automaatselt mängiv heli ja üle kolme korra sekundis vilkuvad elemendid."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Brauserite ühilduvus ja astmevaba sissepääs Milano klubidesse",
        "p1": "Platvormi testitakse NVDA, Apple VoiceOveri ja Android TalkBackiga Chrome'i, Safari, Firefoxi ja Edge'i uuemates versioonides. Kaardid avanevad üksnes külastaja soovil koos kirjaliku aadressiga.",
        "p2": "Juurdepääsetavus hõlmab meie jaoks ka füüsilist sissepääsu Milano klubidesse ja katuseterrassidele. Enne teie saabumist kontrollib concierge-tiim astmevabu sissepääse, lifte nagu otsetõstuk Voya Rooftopi 20. korrusele, kohandatud tualette ja istekohtadega VIP-laudu.",
        "h3": "Eelnev tugi kõigis 22 partnerklubis",
        "bullets": [
          "Kaldteede, liftide, lävepakuta uste ja mugava lauaasukoha eelnev kinnitamine kõigis 22 ametlikus partnerklubis.",
          "Eelisjärjekorras vastuvõtt uksel koos võõrustajaga, et vältida järjekorras ootamist liikumis- või meeleerivajadustega külalistele."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Tagasiside, otsetugi ja järelevalvemenetlus",
        "p1": "Kui märkate lehel nightlifemilan.com digitaalset takistust, vajate teavet alternatiivses vormingus või soovite kokku leppida astmevaba sissepääsu Milano klubisse, kirjutage aadressil concierge@nightlifemilan.com või WhatsAppi numbril +39 351 912 7047 ning lisage lehe URL ja seade.",
        "p2": "Kinnitame pöördumise kättesaamise 48 tunni jooksul ja pakume toimiva lahenduse 5 tööpäeva jooksul ilma lisatasuta.",
        "h3": "Ametlik vaidlustusmenetlus",
        "bullets": [
          "Kui 5 tööpäeva jooksul antud vastus ei ole ammendav, võite esitada avalduse Itaalia digiametile AgID (Agenzia per l'Italia Digitale) vastavalt Itaalia seadusele 4/2004 ja seadusandlikule dekreedile 82/2022.",
          "Otsekontaktid 7 päeva nädalas: concierge@nightlifemilan.com ja WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Juurdepääsetavuse ja Astmevaba Sissepääsu Tugi",
    "supportBoxBody": "Kirjutage meile veebitakistusest teatamiseks, alternatiivse vormingu küsimiseks või astmevaba sissepääsu ja istekohaga laua korraldamiseks Milano klubides.",
    "emailCta": "Kirjuta concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "fi": {
    "footerLabel": "Saavutettavuusseloste",
    "metaTitle": "Verkkosivuston saavutettavuusseloste | Nightlife Milan",
    "metaDescription": "Nightlife Milanin WCAG 2.1 AA -saavutettavuusseloste: näppäimistökäyttö, kontrasti, ruudunlukijat ja esteetön sisäänpääsy Milanon klubeihin.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Nightlife Milanin saavutettavuusseloste",
    "updatedLabel": "Tekninen tarkastus päivitetty 2. joulukuuta 2026 · Standardi EN 301 549 ja WCAG 2.1 taso AA",
    "heroAlt": "Nightlife Milanin monikielinen concierge-palvelu auttaa esteettömissä pöytävarauksissa ja sisäänpääsyssä Milanon klubeihin",
    "lead": "Nightlife Milan sitoutuu tekemään digitaalisesta palvelustaan, tapahtumakalenteristaan, kaupunginosaoppaistaan ja VIP-pöytävarauksistaan saavutettavia kaikille käyttäjille näköön, kuuloon, liikkumiseen tai kognitiivisiin valmiuksiin katsomatta. Suunnittelemme ja testaamme jokaisen sivupohjan WCAG 2.1 AA -tason, eurooppalaisen standardin EN 301 549 ja direktiivin (EU) 2019/882 (esteettömyysdirektiivi) mukaisesti.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Vaatimustenmukaisuus ja standardit"
      },
      {
        "id": "acc-measures",
        "label": "Tekniset saavutettavuustoimet"
      },
      {
        "id": "acc-compatibility",
        "label": "Yhteensopivuus ja esteettömät klubit"
      },
      {
        "id": "acc-feedback",
        "label": "Palaute, tuki ja valvontamenettely"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Vaatimustenmukaisuuden tila ja viitestandardit",
        "p1": "Tämä sivusto täyttää WCAG 2.1 AA -tason ja EN 301 549 -standardin vaatimukset osittain ainoastaan valinnaisten kolmannen osapuolen Google Maps -upotusten vuoksi, jotka latautuvat vasta käyttäjän pyynnöstä ja joiden rinnalla samalla sivulla on aina täydellinen katuosoite, metroasemat ja kirjalliset reittiohjeet. Jokainen julkaisu tarkistetaan automaattisesti sekä manuaalisesti näppäimistöllä ja ruudunlukijalla.",
        "p2": "Ulkoasumme yhdistää vaalean norsunluunvärisen tekstin (#F6F1E7 ja #EAE3D5) syvään tummaan taustaan (#050505 ja #0B0A09), jolloin kontrastisuhde ylittää 4,5:1 leipätekstissä ja 3:1 toimintopainikkeissa kaikissa 35 kieliversiossa, mukaan lukien arabian oikealta vasemmalle -asettelu.",
        "h3": "Käyttöliittymän rakenteelliset takeet",
        "bullets": [
          "Semanttiset HTML5-alueet (header, nav, main, section, article, footer) ja selkeä otsikkohierarkia yhdellä H1-pääotsikolla.",
          "Täysi näppäimistökäyttö Tab-, Shift+Tab-, Enter- ja Escape-näppäimillä sekä Ctrl+K-pikahaulla näkyvän kohdistusrenkaan (#25D366) kanssa.",
          "Joustava mukautuminen 200 prosentin tekstisuurennokseen ja 320 CSS-pikselin näyttöleveyteen ilman tekstin leikkautumista tai vaakavieritystä.",
          "Oikeat lang- ja dir-määritteet kaikissa 35 kielessä sekä toimivilla ankkureilla varustettu sisällysluettelo."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Tekniset toimenpiteet ja avustavat teknologiat",
        "p1": "Mobiilivalikot, kielenvaihtaja, hakuikkuna ja uutiskirjelomake sisältävät selkeät ARIA-roolit, aria-expanded-tilat ja aria-live-ilmoitukset. Koristeelliset viivat on piilotettu aria-hidden-määritteellä, jotta ruudunlukijat lukevat vain merkityksellisen sisällön.",
        "p2": "Animaatiot noudattavat käyttöjärjestelmän prefers-reduced-motion-asetusta: yläosan automaattinen kuvanvaihto pysähtyy heti, kun vähennetty liike on käytössä, ja jokaisessa vaakakarusellissa on kosketusvierityksen lisäksi edellinen- ja seuraava-painikkeet.",
        "h3": "Lomakkeet, kuvat ja kosketusalueet",
        "bullets": [
          "Jokaisella lomakekentällä on ohjelmallinen nimike, selkeät ohjeet ja ajattomat tekstipohjaiset virheilmoitukset.",
          "Klubikuvissa ja 4:5-tapahtumakorteissa on kuvailevat alt-tekstit, jotka kertovat klubin, Milanon kaupunginosan ja illan tyylin.",
          "Vähintään 44x44 CSS-pikselin kosketusalueet mobiilipalkissa, kielivalikoissa sekä suorissa WhatsApp- ja sähköpostilinkeissä.",
          "Ei ruudun peittäviä evästemuureja, ei automaattisesti käynnistyvää ääntä eikä yli kolme kertaa sekunnissa välkkyviä tehosteita."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Selainyhteensopivuus ja esteetön kulku Milanon klubeihin",
        "p1": "Palvelua testataan NVDA-, Apple VoiceOver- ja Android TalkBack -ruudunlukijoilla Chromen, Safarin, Firefoxin ja Edgen nykyisissä versioissa. Karttaupotukset avautuvat vain klikkauksesta ja sisältävät aina kirjoitetun osoitteen.",
        "p2": "Saavutettavuus ulottuu meillä myös Milanon klubien ja kattoterassien ovelle. Ennen saapumistasi concierge-tiimimme varmistaa kynnyksettömät sisäänkäynnit, suorat hissit kuten Voya Rooftopin 20. kerroksen hissin, esteettömät WC-tilat ja istumapaikalliset VIP-pöydät.",
        "h3": "Ennakkoavustus kaikissa 22 kumppaniklubissa",
        "bullets": [
          "Luiskien, hissien, esteettömien ovien ja helppokulkuisen pöytäsijainnin varmistaminen etukäteen kaikissa 22 virallisessa kumppaniklubissa.",
          "Ensisijainen vastaanotto ovella hostessin johdolla ilman jonottamista liikunta- tai aistiesteisille vieraille."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Palautekanava, suora tuki ja täytäntöönpanomenettely",
        "p1": "Jos kohtaat digitaalisen esteen sivustolla nightlifemilan.com, tarvitset tietoja vaihtoehtoisessa muodossa tai haluat sopia esteettömästä sisäänpääsystä Milanon klubiin, ota yhteyttä osoitteeseen concierge@nightlifemilan.com tai WhatsAppissa numeroon +39 351 912 7047 ja kerro sivun osoite sekä laitteesi.",
        "p2": "Kuittaamme viestit 48 tunnin kuluessa ja toimitamme ratkaisun tai saavutettavan vaihtoehdon 5 arkipäivän sisällä ilman lisämaksua.",
        "h3": "Virallinen valvontaviranomainen",
        "bullets": [
          "Jos vastaus 5 arkipäivän kuluessa ei ole tyydyttävä, voit tehdä ilmoituksen Italian digivirastolle AgID (Agenzia per l'Italia Digitale) Italian lain 4/2004 ja asetuksen 82/2022 mukaisesti.",
          "Suorat yhteystiedot 7 päivää viikossa: concierge@nightlifemilan.com ja WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Saavutettavuus- ja Esteetön Concierge-palvelu",
    "supportBoxBody": "Ota yhteyttä ilmoittaaksesi sivuston esteestä, pyytääksesi vaihtoehtoista muotoa tai sopiaksesi kynnyksettömästä sisäänpääsystä ja istumapöydästä Milanon klubeissa.",
    "emailCta": "Lähetä sähköpostia concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "el": {
    "footerLabel": "Δήλωση Προσβασιμότητας",
    "metaTitle": "Δήλωση Ψηφιακής Προσβασιμότητας | Nightlife Milan",
    "metaDescription": "Δήλωση προσβασιμότητας WCAG 2.1 AA του Nightlife Milan: πλοήγηση με πληκτρολόγιο, αντίθεση, αναγνώστες οθόνης και πρόσβαση χωρίς σκαλιά σε κλαμπ του Μιλάνου.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Δήλωση Προσβασιμότητας του Nightlife Milan",
    "updatedLabel": "Τεχνικός έλεγχος ενημερωμένος στις 2 Δεκεμβρίου 2026 · Πρότυπο EN 301 549 και WCAG 2.1 Επίπεδο AA",
    "heroAlt": "Πολύγλωσση ομάδα concierge του Nightlife Milan για προσβάσιμες κρατήσεις και είσοδο χωρίς εμπόδια στα κλαμπ του Μιλάνου",
    "lead": "Το Nightlife Milan δεσμεύεται να καθιστά την ψηφιακή του πλατφόρμα, το ημερολόγιο εκδηλώσεων, τους οδηγούς περιοχών και την υπηρεσία κράτησης τραπεζιών VIP προσβάσιμα σε κάθε επισκέπτη, συμπεριλαμβανομένων ατόμων με οπτικές, ακουστικές, κινητικές ή γνωστικές δυσκολίες. Κάθε σελίδα σχεδιάζεται και ελέγχεται σύμφωνα με το WCAG 2.1 Επίπεδο AA, το ευρωπαϊκό πρότυπο EN 301 549 και την Οδηγία (ΕΕ) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Κατάσταση Συμμόρφωσης και Πρότυπα"
      },
      {
        "id": "acc-measures",
        "label": "Τεχνικά Μέτρα Προσβασιμότητας"
      },
      {
        "id": "acc-compatibility",
        "label": "Συμβατότητα και Πρόσβαση στα Κλαμπ"
      },
      {
        "id": "acc-feedback",
        "label": "Ανατροφοδότηση, Υποστήριξη και Εποπτεία"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Κατάσταση Συμμόρφωσης και Πρότυπα Αναφοράς",
        "p1": "Ο ιστότοπος nightlifemilan.com συμμορφώνεται μερικώς με το WCAG 2.1 Επίπεδο AA και το πρότυπο EN 301 549 αποκλειστικά λόγω των προαιρετικών χαρτών Google Maps τρίτων που φορτώνονται μόνο κατόπιν επιλογής του χρήστη και συνοδεύονται πάντα στην ίδια σελίδα από πλήρη γραπτή διεύθυνση, στάσεις μετρό και οδηγίες πρόσβασης. Κάθε αναβάθμιση ελέγχεται αυτόματα και χειροκίνητα με πληκτρολόγιο και αναγνώστη οθόνης.",
        "p2": "Το χρωματικό μας σύστημα συνδυάζει φωτεινή ιβουάρ τυπογραφία (#F6F1E7 και #EAE3D5) σε βαθύ σκούρο φόντο (#050505 και #0B0A09), διασφαλίζοντας λόγο αντίθεσης άνω του 4,5:1 στο κείμενο και άνω του 3:1 στα διαδραστικά στοιχεία και στις 35 γλωσσικές εκδόσεις, συμπεριλαμβανομένης της διάταξης από δεξιά προς αριστερά για τα αραβικά.",
        "h3": "Δομικές Εγγυήσεις Διεπαφής",
        "bullets": [
          "Σημασιολογικές ενότητες HTML5 (header, nav, main, section, article, footer) και αυστηρή ιεραρχία με μία επικεφαλίδα H1 ανά σελίδα.",
          "Πλήρης χειρισμός με πληκτρολόγιο μέσω Tab, Shift+Tab, Enter, Escape και συντόμευσης Ctrl+K με ευδιάκριτο περίγραμμα εστίασης (#25D366).",
          "Ομαλή προσαρμογή έως 200% μεγέθυνση κειμένου και σε οθόνες 320 CSS pixel χωρίς περικοπή περιεχομένου ή οριζόντια κύλιση.",
          "Ορθές ιδιότητες lang και dir στις 35 γλώσσες με πίνακα περιεχομένων και επαληθευμένες εσωτερικές αγκυρώσεις."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Τεχνικά Μέτρα και Υποστηρικτικές Τεχνολογίες",
        "p1": "Τα μενού κινητών, ο επιλογέας γλώσσας, το παράθυρο αναζήτησης και η φόρμα ενημερωτικού δελτίου διαθέτουν σαφείς ρόλους ARIA, καταστάσεις aria-expanded και ειδοποιήσεις aria-live. Τα διακοσμητικά στοιχεία φέρουν aria-hidden ώστε οι αναγνώστες οθόνης να εκφωνούν μόνο ουσιαστικές πληροφορίες.",
        "p2": "Οι κινήσεις σέβονται την επιλογή συστήματος prefers-reduced-motion: οι αυτόματες εναλλαγές εικόνων στην κεφαλίδα σταματούν αμέσως όταν είναι ενεργή η μειωμένη κίνηση και κάθε οριζόντιο καρουζέλ παρέχει κουμπιά προηγούμενου και επόμενου παράλληλα με την κύλιση αφής.",
        "h3": "Φόρμες, Εικόνες και Περιοχές Αφής",
        "bullets": [
          "Κάθε πεδίο φόρμας διαθέτει συνδεδεμένη ετικέτα label, σαφείς οδηγίες και γραπτά μηνύματα σφάλματος χωρίς χρονικό όριο.",
          "Οι φωτογραφίες χώρων και οι κάρτες 4:5 περιλαμβάνουν περιγραφικό εναλλακτικό κείμενο alt για το κλαμπ, τη συνοικία του Μιλάνου και το είδος της βραδιάς.",
          "Επιφάνειες αφής τουλάχιστον 44x44 CSS pixel στη γραμμή κινητού, στους επιλογείς γλώσσας και στους συνδέσμους WhatsApp και email.",
          "Χωρίς αναδυόμενα τείχη cookies, χωρίς αυτόματο ήχο και χωρίς αναλαμπές άνω των τριών φορών ανά δευτερόλεπτο."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Συμβατότητα Περιηγητών και Πρόσβαση Χωρίς Σκαλιά στα Κλαμπ",
        "p1": "Η πλατφόρμα δοκιμάζεται με NVDA, Apple VoiceOver και Android TalkBack σε τρέχουσες εκδόσεις Chrome, Safari, Firefox και Edge. Οι ενσωματωμένοι χάρτες ενεργοποιούνται μόνο με κλικ του επισκέπτη και συνοδεύονται πάντα από γραπτή διεύθυνση.",
        "p2": "Η προσβασιμότητα επεκτείνεται και στη φυσική είσοδο στα κλαμπ και τα rooftops του Μιλάνου. Πριν από την άφιξή σας η ομάδα concierge επιβεβαιώνει εισόδους χωρίς σκαλιά, ανελκυστήρες όπως αυτόν προς τον 20ό όροφο του Voya Rooftop, προσβάσιμους χώρους υγιεινής και καθήμενα τραπέζια VIP.",
        "h3": "Προσωπική Εξυπηρέτηση στα 22 Συνεργαζόμενα Κλαμπ",
        "bullets": [
          "Προκαταρκτικός έλεγχος για ράμπες, ανελκυστήρες, εισόδους χωρίς εμπόδια και άνετη θέση τραπεζιού και στα 22 επίσημα κλαμπ.",
          "Προτεραιότητα υποδοχής στην είσοδο με συνοδό ώστε να αποφεύγεται η αναμονή στην ουρά για επισκέπτες με κινητικές ή αισθητηριακές ανάγκες."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Μηχανισμός Ανατροφοδότησης, Άμεση Υποστήριξη και Διαδικασία Ελέγχου",
        "p1": "Εάν εντοπίσετε οποιοδήποτε ψηφιακό εμπόδιο στο nightlifemilan.com, χρειάζεστε πληροφορίες σε εναλλακτική μορφή ή θέλετε να οργανώσετε πρόσβαση χωρίς σκαλιά σε κλαμπ του Μιλάνου, γράψτε στο concierge@nightlifemilan.com ή στο WhatsApp +39 351 912 7047 αναφέροντας τη διεύθυνση URL και τη συσκευή σας.",
        "p2": "Επιβεβαιώνουμε τη λήψη εντός 48 ωρών και παρέχουμε ουσιαστική λύση εντός 5 εργάσιμων ημερών χωρίς καμία πρόσθετη χρέωση.",
        "h3": "Επίσημη Διαδικασία Προσφυγής",
        "bullets": [
          "Σε περίπτωση μη ικανοποιητικής απάντησης εντός 5 εργάσιμων ημερών, μπορείτε να απευθυνθείτε στην AgID (Agenzia per l'Italia Digitale) βάσει του ιταλικού Νόμου 4/2004 και του Νομοθετικού Διατάγματος 82/2022.",
          "Άμεση επικοινωνία 7 ημέρες την εβδομάδα: concierge@nightlifemilan.com και WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Γραφείο Προσβασιμότητας & Εισόδου Χωρίς Εμπόδια",
    "supportBoxBody": "Επικοινωνήστε μαζί μας για αναφορά εμποδίου στον ιστότοπο, εναλλακτική μορφή περιεχομένου ή οργάνωση εισόδου χωρίς σκαλιά και τραπεζιού στα κλαμπ του Μιλάνου.",
    "emailCta": "Email στο concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "hu": {
    "footerLabel": "Akadálymentesítési nyilatkozat",
    "metaTitle": "Webes akadálymentesítési nyilatkozat | Nightlife Milan",
    "metaDescription": "A Nightlife Milan WCAG 2.1 AA akadálymentesítési nyilatkozata: billentyűzetes vezérlés, kontraszt, képernyőolvasók és akadálymentes klubbelépés Milánóban.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "A Nightlife Milan akadálymentesítési nyilatkozata",
    "updatedLabel": "Műszaki felülvizsgálat frissítve: 2026. december 2. · EN 301 549 és WCAG 2.1 AA szint",
    "heroAlt": "A Nightlife Milan többnyelvű concierge csapata akadálymentes asztalfoglalásban és belépésben segít a milánói klubokban",
    "lead": "A Nightlife Milan elkötelezett amellett, hogy digitális felülete, eseménynaptára, városrész-kalauzai és VIP asztalfoglalási szolgáltatása mindenki számára használható legyen, beleértve a látás-, hallás-, mozgás- vagy kognitív nehézséggel élő látogatókat is. Minden oldalsablont a WCAG 2.1 AA szintje, az EN 301 549 európai szabvány és az (EU) 2019/882 irányelv szerint tervezünk és ellenőrzünk.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Megfelelőségi állapot és szabványok"
      },
      {
        "id": "acc-measures",
        "label": "Műszaki akadálymentesítési intézkedések"
      },
      {
        "id": "acc-compatibility",
        "label": "Kompatibilitás és akadálymentes klubok"
      },
      {
        "id": "acc-feedback",
        "label": "Visszajelzés, támogatás és jogorvoslat"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Megfelelőségi állapot és irányadó szabványok",
        "p1": "A nightlifemilan.com webhely részben felel meg a WCAG 2.1 AA szintnek és az EN 301 549 szabványnak, kizárólag a felhasználó kifejezett kérésére betöltődő külső Google Maps térképek miatt, amelyeket ugyanazon az oldalon mindig teljes szöveges cím, metrómegálló és írásos útvonal egészít ki. Minden frissítés automatizált ellenőrzésen és kézi billentyűzetes, illetve képernyőolvasós teszten esik át.",
        "p2": "Színvilágunk világos elefántcsont tipográfiát (#F6F1E7 és #EAE3D5) párosít mélyfekete felületekkel (#050505 és #0B0A09), így mind a 35 nyelvi változatban, köztük az arab jobbról balra tartó elrendezésben is meghaladja a 4,5:1 kontrasztarányt folyószövegnél és a 3:1 értéket interaktív vezérlőknél.",
        "h3": "Szerkezeti felületi garanciák",
        "bullets": [
          "Szemantikus HTML5 elemek (header, nav, main, section, article, footer) és oldalanként pontosan egy H1 főcím.",
          "Teljes billentyűzetes kezelhetőség Tab, Shift+Tab, Enter, Escape billentyűkkel és Ctrl+K gyorskeresővel, jól látható fókuszkerettel (#25D366).",
          "Rugalmas tördelés 200%-os szövegnagyításig és 320 CSS pixel széles kijelzőkön levágott sorok vagy vízszintes görgetés nélkül.",
          "Pontos lang és dir attribútumok mind a 35 nyelven, ellenőrzött horgonyokkal működő tartalomjegyzékkel."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Műszaki intézkedések és támogató technológiák",
        "p1": "A mobilmenük, a nyelvválasztó, a keresőablak és a hírlevél-feliratkozás egyértelmű ARIA szerepeket, aria-expanded állapotokat és aria-live visszajelzéseket tartalmaz. A díszítőelemek aria-hidden jelölést kapnak, hogy a képernyőolvasók csak a hasznos tartalmat olvassák fel.",
        "p2": "A mozgások tiszteletben tartják az operációs rendszer prefers-reduced-motion beállítását: csökkentett mozgásnál a nyitóképek automatikus váltása azonnal megáll, és minden vízszintes karusszel külön előző és következő gombot kínál az érintéses görgetés mellett.",
        "h3": "Űrlapok, képek és érintési felületek",
        "bullets": [
          "Minden űrlapmezőhöz programozott címke, világos útmutató és időkorlát nélküli szöveges hibaüzenet tartozik.",
          "A klubfotók és a 4:5 arányú eseménykártyák leíró alt szöveggel ismertetik a helyszínt, a milánói negyedet és az est jellegét.",
          "Legalább 44x44 CSS pixeles érintési célterület a mobilsávon, a nyelvválasztókon, valamint a WhatsApp- és e-mail-gombokon.",
          "Nincsenek képernyőt kitakaró süti-falak, automatikusan induló hangok vagy másodpercenként háromnál többször villogó elemek."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Böngészőkompatibilitás és lépcsőmentes bejutás a milánói klubokba",
        "p1": "A portált NVDA, Apple VoiceOver és Android TalkBack segítségével teszteljük a Chrome, Safari, Firefox és Edge aktuális verzióiban. A beágyazott térképek csak kattintásra indulnak, írott cím kíséretében.",
        "p2": "Az akadálymentesség számunkra a milánói klubok és tetőteraszok bejáratánál is folytatódik. Érkezése előtt concierge csapatunk egyezteti a lépcsőmentes bejáratokat, a lifteket, például a Voya Rooftop 20. emeletére vezető közvetlen liftet, az akadálymentes mosdókat és az ülő VIP asztalokat.",
        "h3": "Előzetes egyeztetés mind a 22 partnerklubban",
        "bullets": [
          "Rámpák, liftek, küszöbmentes ajtók és kényelmesen megközelíthető asztalok előzetes ellenőrzése mind a 22 hivatalos partnerhelyszínen.",
          "Elsőbbségi fogadás a bejáratnál hostess kíséretében, sorban állás nélkül a mozgás- vagy érzékszervi igénnyel érkező vendégeknek."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Visszajelzés, közvetlen segítség és végrehajtási eljárás",
        "p1": "Ha digitális akadályba ütközik a nightlifemilan.com oldalon, alternatív formátumban kéri az információkat, vagy lépcsőmentes belépést szeretne egyeztetni egy milánói klubba, írjon a concierge@nightlifemilan.com címre vagy WhatsAppon a +39 351 912 7047 számra az oldal URL-jének és eszközének megadásával.",
        "p2": "Megkeresését 48 órán belül visszaigazoljuk, és 5 munkanapon belül érdemi megoldást nyújtunk felár nélkül.",
        "h3": "Hivatalos jogorvoslati szerv",
        "bullets": [
          "Ha az 5 munkanapon belüli válasz nem kielégítő, bejelentéssel élhet az AgID (Agenzia per l'Italia Digitale) felé az olasz 4/2004. törvény és a 82/2022. törvényerejű rendelet alapján.",
          "Közvetlen elérhetőség a hét minden napján: concierge@nightlifemilan.com és WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Akadálymentesítési és Lépcsőmentes Concierge Ügyelet",
    "supportBoxBody": "Írjon nekünk webhelyhiba jelzéséhez, alternatív formátum igényléséhez vagy lépcsőmentes belépés és ülőasztal megszervezéséhez Milánó klubjaiban.",
    "emailCta": "Írjon a concierge@nightlifemilan.com címre",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "ga": {
    "footerLabel": "Ráiteas Inrochtaineachta",
    "metaTitle": "Ráiteas Inrochtaineachta Gréasáin | Nightlife Milan",
    "metaDescription": "Ráiteas inrochtaineachta WCAG 2.1 AA ó Nightlife Milan: nascleanúint méarchláir, codarsnacht, léitheoirí scáileáin agus rochtain gan chéimeanna i Milano.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Ráiteas Inrochtaineachta Nightlife Milan",
    "updatedLabel": "Iniúchadh teicniúil nuashonraithe an 2 Nollaig 2026 · Caighdeán EN 301 549 agus WCAG 2.1 Leibhéal AA",
    "heroAlt": "Foireann concierge ilteangach Nightlife Milan ag cabhrú le haíonna le háirithintí inrochtana agus bealach isteach gan chéimeanna i gclubanna Mhíláin",
    "lead": "Tá Nightlife Milan tiomanta dá ardán digiteach, dá fhéilire imeachtaí, dá threoracha ceantair agus dá sheirbhís áirithinte bord VIP a dhéanamh inúsáidte do gach duine, lena n-áirítear daoine faoi mhíchumas amhairc, éisteachta, gluaiseachta nó cognaíoch. Dearaimid agus tástálaimid gach leathanach de réir threoirlínte WCAG 2.1 Leibhéal AA, chaighdeán Eorpach EN 301 549 agus Threoir (AE) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Stádas Comhlíonta agus Caighdeáin"
      },
      {
        "id": "acc-measures",
        "label": "Bearta Teicniúla Inrochtaineachta"
      },
      {
        "id": "acc-compatibility",
        "label": "Comhoiriúnacht agus Rochtain ar Chlubanna"
      },
      {
        "id": "acc-feedback",
        "label": "Aiseolas, Tacaíocht agus Forfheidhmiú"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Stádas Comhlíonta agus Caighdeáin Tagartha",
        "p1": "Comhlíonann an suíomh gréasáin seo WCAG 2.1 Leibhéal AA agus EN 301 549 go páirteach amháin mar gheall ar léarscáileanna roghnacha Google Maps ó thríú páirtithe nach lódáiltear ach ar iarratas follasach ón úsáideoir, agus tá seoltaí iomlána téacs, stadanna meitreo agus treoracha scríofa ar an leathanach céanna i gcónaí. Déantar tástáil uathoibríoch agus láimhe le méarchlár agus léitheoir scáileáin ar gach eisiúint.",
        "p2": "Cuireann ár gcóras amhairc cló eabhair geal (#F6F1E7 agus #EAE3D5) ar chúlra dubh domhain (#050505 agus #0B0A09), ag coinneáil cóimheas codarsnachta os cionn 4.5:1 do ghnáth-théacs agus os cionn 3:1 do rialtáin idirghníomhacha sna 35 theanga go léir, lena n-áirítear leagan amach ó dheis go clé don Araibis.",
        "h3": "Ráthaíochtaí Struchtúracha Comhéadain",
        "bullets": [
          "Comharthaí séimeantacha HTML5 (header, nav, main, section, article, footer) agus ordlathas soiléir le príomhcheannteideal H1 amháin ar gach leathanach.",
          "Oibriú iomlán méarchláir trí Tab, Shift+Tab, Enter, Escape agus aicearra cuardaigh Ctrl+K le fáinne fócais infheicthe (#25D366).",
          "Athshreabhadh solúbtha suas go 200% súmáil téacs agus ar scáileáin 320 picteilín CSS gan téacs gearrtha ná scrollú cothrománach.",
          "Tréithe cearta lang agus dir ar fud na 35 eagrán teanga le clár ábhair inchliceáilte agus ancairí fíoraithe."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Bearta Teicniúla agus Teicneolaíochtaí Cúnta",
        "p1": "Soláthraíonn biachláir shoghluaiste, an roghnóir teanga, an fhuinneog chuardaigh agus an fhoirm nuachtlitreach róil shoiléire ARIA, stáit aria-expanded agus fógraí aria-live. Cuirtear aria-hidden ar mhaisiúcháin amhairc ionas nach bhfógraíonn léitheoirí scáileáin ach eolas úsáideach faoi oícheanta agus áirithintí.",
        "p2": "Tugann beochaintí aird ar shocrú córais prefers-reduced-motion: stadann trasdultacha uathoibríocha grianghraf láithreach nuair a bhíonn gluaiseacht laghdaithe gníomhach, agus tá cnaipí roimhe seo agus ar aghaidh ar gach timpeallán cothrománach mar aon le scrollú tadhaill.",
        "h3": "Foirmeacha, Íomhánna agus Spriocanna Tadhaill",
        "bullets": [
          "Tá lipéad cláraithe, treoracha soiléire agus teachtaireachtaí earráide téacs gan teorainn ama ag gach réimse foirme.",
          "Tá téacs malartach tuairisciúil alt ar ghrianghraif clubanna agus ar chártaí imeachta 4:5 a luann an club, an ceantar i Milano agus atmaisféar na hoíche.",
          "Limistéir thadhaill ar a laghad 44x44 picteilín CSS ar bharraí soghluaiste, roghnóirí teanga agus cnaipí díreacha WhatsApp agus ríomhphoist.",
          "Gan ballaí fianán a chuireann bac ar an scáileán, gan fuaim uathoibríoch agus gan splancanna os cionn trí cinn in aghaidh an tsoicind."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Comhoiriúnacht Brabhsálaithe agus Rochtain Gan Chéimeanna sna Clubanna",
        "p1": "Déantar tástáil ar an ardán le NVDA, Apple VoiceOver agus Android TalkBack ar leaganacha reatha de Chrome, Safari, Firefox agus Edge. Ní osclaítear léarscáileanna leabaithe ach ar iarratas an chuairteora agus bíonn seoladh scríofa ann i gcónaí.",
        "p2": "Síneann ár dtiomantas inrochtaineachta go dtí doras na gclubanna agus na n-ardán dín i Milano freisin. Sula dtagann tú, deimhníonn ár bhfoireann concierge bealaí isteach gan chéimeanna, ardaitheoirí ar nós ardaitheoir an 20ú hurlár ag Voya Rooftop, leithris oiriúnaithe agus boird VIP le suíocháin.",
        "h3": "Cúnamh Réamh-imeachta sna 22 Chlub Comhpháirtíochta",
        "bullets": [
          "Fíorú roimh ré ar rampaí, ardaitheoirí, doirse gan tairseach agus suíomh boird compordach sna 22 chlub oifigiúla go léir.",
          "Fáilte tosaíochta ag an doras le bean tí ionas nach mbeidh ar aíonna a bhfuil riachtanais soghluaisteachta nó céadfacha acu fanacht i scuaine."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Meicníocht Aiseolais, Tacaíocht Dhíreach agus Nós Imeachta Forfheidhmithe",
        "p1": "Má bhuaileann tú le haon bhac digiteach ar nightlifemilan.com, má theastaíonn eolas uait i bhformáid mhalartach nó má tá tú ag iarraidh bealach isteach gan chéimeanna a shocrú i gclub i Milano, scríobh chuig concierge@nightlifemilan.com nó seol teachtaireacht WhatsApp chuig +39 351 912 7047 ag lua URL an leathanaigh agus do ghléas.",
        "p2": "Admhálaimid gach teachtaireacht laistigh de 48 uair an chloig agus cuirimid réiteach praiticiúil ar fáil laistigh de 5 lá oibre gan aon táille bhreise.",
        "h3": "Nós Imeachta Achomhairc Oifigiúil",
        "bullets": [
          "Mura mbíonn tú sásta leis an bhfreagra laistigh de 5 lá oibre, féadfaidh tú gearán a chur faoi bhráid AgID (Agenzia per l'Italia Digitale) faoi Dhlí na hIodáile 4/2004 agus Foraithne Reachtach 82/2022.",
          "Teagmháil dhíreach 7 lá na seachtaine: concierge@nightlifemilan.com agus WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Deasc Inrochtaineachta & Fáilte Gan Chéimeanna",
    "supportBoxBody": "Scríobh chugainn chun bac ar an suíomh a thuairisciú, formáid mhalartach a iarraidh nó rochtain gan chéimeanna agus bord suíochán a eagrú i gclubanna Mhíláin.",
    "emailCta": "Ríomhphost chuig concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "lv": {
    "footerLabel": "Piekļūstamības paziņojums",
    "metaTitle": "Tīmekļa piekļūstamības paziņojums | Nightlife Milan",
    "metaDescription": "Nightlife Milan WCAG 2.1 AA piekļūstamības paziņojums: vadība ar tastatūru, kontrasts, ekrāna lasītāji un ieeja bez pakāpieniem Milānas klubos.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Nightlife Milan piekļūstamības paziņojums",
    "updatedLabel": "Tehniskā pārbaude atjaunināta 2026. gada 2. decembrī · Standarts EN 301 549 un WCAG 2.1 AA līmenis",
    "heroAlt": "Nightlife Milan daudzvalodu konsjerža komanda palīdz viesiem ar piekļūstamām galdiņu rezervācijām un ieeju bez šķēršļiem Milānas klubos",
    "lead": "Nightlife Milan apņemas nodrošināt, lai digitālā platforma, pasākumu kalendārs, rajonu ceļveži un VIP galdiņu rezervēšanas pakalpojums būtu ērti lietojami ikvienam cilvēkam neatkarīgi no redzes, dzirdes, kustību vai uztveres spējām. Katru lapas veidni izstrādājam un pārbaudām saskaņā ar WCAG 2.1 AA līmeņa vadlīnijām, Eiropas standartu EN 301 549 un Direktīvu (ES) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Atbilstības statuss un standarti"
      },
      {
        "id": "acc-measures",
        "label": "Tehniskie piekļūstamības pasākumi"
      },
      {
        "id": "acc-compatibility",
        "label": "Saderība un piekļuve klubiem"
      },
      {
        "id": "acc-feedback",
        "label": "Atsauksmes, atbalsts un uzraudzība"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Atbilstības statuss un atsauces standarti",
        "p1": "Šī tīmekļvietne daļēji atbilst WCAG 2.1 AA līmenim un standartam EN 301 549 vienīgi trešo pušu Google Maps karšu dēļ, kuras tiek ielādētas tikai pēc lietotāja skaidra klikšķa un kurām tajā pašā lapā vienmēr ir pievienota pilna teksta adrese, metro pieturas un rakstiskas norādes. Katrs laidiens tiek pārbaudīts automātiski un manuāli ar tastatūru un ekrāna lasītāju.",
        "p2": "Vizualizācijas sistēma apvieno gaišu ziloņkaula krāsas tipogrāfiju (#F6F1E7 un #EAE3D5) ar dziļi tumšu fonu (#050505 un #0B0A09), saglabājot kontrasta attiecību virs 4,5:1 pamattekstam un virs 3:1 vadības elementiem visās 35 valodās, tostarp izkārtojumam no labās uz kreiso pusi arābu valodā.",
        "h3": "Saskarnes strukturālās garantijas",
        "bullets": [
          "Semantiskie HTML5 reģioni (header, nav, main, section, article, footer) un skaidra hierarhija ar vienu H1 virsrakstu katrā lapā.",
          "Pilna tastatūras vadība ar Tab, Shift+Tab, Enter, Escape un meklēšanas saīsni Ctrl+K ar redzamu fokusa kontūru (#25D366).",
          "Elastīgs satura pārkārtojums līdz 200% teksta palielinājumam un 320 CSS pikseļu ekrāniem bez teksta apgriešanas vai horizontālas ritināšanas.",
          "Precīzi lang un dir atribūti visās 35 valodu versijās un klikšķināms satura rādītājs ar pārbaudītiem enkuriem."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Tehniskie pasākumi un palīgtehnoloģijas",
        "p1": "Mobilajām izvēlnēm, valodu pārslēdzējam, meklēšanas logam un jaunumu veidlapai ir skaidras ARIA lomas, aria-expanded stāvokļi un aria-live paziņojumi. Dekoratīvie elementi ir atzīmēti ar aria-hidden, lai ekrāna lasītāji nolasītu tikai būtisko informāciju.",
        "p2": "Kustību pārejas ievēro operētājsistēmas iestatījumu prefers-reduced-motion: galvenes attēlu automātiskā maiņa apstājas, tiklīdz ir ieslēgta samazināta kustība, un katram horizontālajam karuselim līdzās skārienritināšanai ir pogas iepriekšējais un nākamais.",
        "h3": "Veidlapas, attēli un skārienlaukumi",
        "bullets": [
          "Katram ievades laukam ir programmatiski piesaistīta etiķete, skaidri norādījumi un teksta kļūdu paziņojumi bez laika ierobežojuma.",
          "Klubu fotogrāfijām un 4:5 pasākumu kartītēm ir aprakstoši alt teksti par klubu, Milānas rajonu un vakara formātu.",
          "Vismaz 44x44 CSS pikseļu skārienlaukumi mobilajā joslā, valodu izvēlnēs un tiešajās WhatsApp un e-pasta saitēs.",
          "Nav ekrānu bloķējošu sīkdatņu sienu, automātiski atskaņotas skaņas vai mirgošanas virs trim reizēm sekundē."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Pārlūkprogrammu saderība un ieeja Milānas klubos bez pakāpieniem",
        "p1": "Portāls tiek testēts ar NVDA, Apple VoiceOver un Android TalkBack aktuālajās Chrome, Safari, Firefox un Edge versijās. Iegultās kartes atveras tikai pēc apmeklētāja pieprasījuma ar vienmēr pieejamu rakstisku adresi.",
        "p2": "Piekļūstamība mums nozīmē arī fizisku iekļūšanu Milānas klubos un jumta terasēs. Pirms jūsu ierašanās konsjerža komanda pārbauda ieejas bez pakāpieniem, liftus, piemēram, tiešo liftu uz Voya Rooftop 20. stāvu, pielāgotas labierīcības un VIP galdiņus ar sēdvietām.",
        "h3": "Individuāls atbalsts visos 22 partnerklubos",
        "bullets": [
          "Uzbensuvju, liftu, bezsliekšņu durvju un ērtas galdiņa vietas iepriekšēja saskaņošana visos 22 oficiālajos partnerklubos.",
          "Prioritāra sagaidīšana pie ieejas ar viesmīli bez stāvēšanas rindā viesiem ar kustību vai maņu vajadzībām."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Atsauksmju mehānisms, tiešais atbalsts un uzraudzības kārtība",
        "p1": "Ja vietnē nightlifemilan.com saskaraties ar digitālu šķērsli, vēlaties saņemt informāciju alternatīvā formātā vai saskaņot ieeju bez pakāpieniem Milānas klubā, rakstiet uz concierge@nightlifemilan.com vai WhatsApp +39 351 912 7047, norādot lapas URL un savu ierīci.",
        "p2": "Apstiprinām katru ziņojumu 48 stundu laikā un sniedzam risinājumu 5 darba dienu laikā bez papildu maksas.",
        "h3": "Oficiālā pārsūdzības kārtība",
        "bullets": [
          "Ja atbilde 5 darba dienu laikā nav apmierinoša, varat vērsties Itālijas Digitālajā aģentūrā AgID (Agenzia per l'Italia Digitale) saskaņā ar Itālijas Likumu 4/2004 un Likumdošanas dekrētu 82/2022.",
          "Tiešie kontakti 7 dienas nedēļā: concierge@nightlifemilan.com un WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Piekļūstamības un Bezieejas Šķēršļu Atbalsts",
    "supportBoxBody": "Rakstiet mums, lai ziņotu par šķērsli vietnē, pieprasītu alternatīvu formātu vai saskaņotu ieeju bez pakāpieniem un sēdvietu Milānas klubos.",
    "emailCta": "Rakstīt uz concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "lt": {
    "footerLabel": "Prieinamumo pareiškimas",
    "metaTitle": "Žiniatinklio prieinamumo pareiškimas | Nightlife Milan",
    "metaDescription": "Nightlife Milan WCAG 2.1 AA prieinamumo pareiškimas: valdymas klaviatūra, kontrastas, ekrano skaitytuvai ir patekimas be laiptų į Milano klubus.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Nightlife Milan prieinamumo pareiškimas",
    "updatedLabel": "Techninis patikrinimas atnaujintas 2026 m. gruodžio 2 d. · Standartas EN 301 549 ir WCAG 2.1 AA lygis",
    "heroAlt": "Daugiakalbė Nightlife Milan konsjeržo komanda padeda svečiams su prieinamu staliukų rezervavimu ir įėjimu be laiptų į Milano klubus",
    "lead": "Nightlife Milan įsipareigoja užtikrinti, kad skaitmeninė platforma, renginių kalendorius, rajonų gidai ir VIP staliukų rezervavimo paslauga būtų patogiai naudojami kiekvienam žmogui, įskaitant lankytojus, turinčius regos, klausos, judėjimo ar pažintinių sunkumų. Kiekvieną šabloną kuriame ir tikriname pagal WCAG 2.1 AA lygio gaires, Europos standartą EN 301 549 ir Direktyvą (ES) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Atitikties būsena ir standartai"
      },
      {
        "id": "acc-measures",
        "label": "Techninės prieinamumo priemonės"
      },
      {
        "id": "acc-compatibility",
        "label": "Suderinamumas ir patekimas į klubus"
      },
      {
        "id": "acc-feedback",
        "label": "Grįžtamasis ryšys, pagalba ir priežiūra"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Atitikties būsena ir taikomi standartai",
        "p1": "Ši svetainė iš dalies atitinka WCAG 2.1 AA lygį ir standartą EN 301 549 tik dėl pasirenkamų trečiųjų šalių Google Maps žemėlapių, kurie įkeliami tik vartotojui aiškiai spustelėjus ir šalia kurių tame pačiame puslapyje visada pateikiamas pilnas tekstinis adresas, metro stotelės ir rašytinės nuorodos. Kiekvienas atnaujinimas tikrinamas automatiniais įrankiais ir rankiniu būdu su klaviatūra bei ekrano skaitytuvu.",
        "p2": "Mūsų vizualinė sistema derina šviesų dramblio kaulo atspalvio šriftą (#F6F1E7 ir #EAE3D5) su giliu tamsiu fonu (#050505 ir #0B0A09), išlaikydama didesnį nei 4,5:1 kontrasto santykį pagrindiniam tekstui ir didesnį nei 3:1 valdymo elementams visomis 35 kalbomis, įskaitant išdėstymą iš dešinės į kairę arabų kalba.",
        "h3": "Struktūrinės sąsajos garantijos",
        "bullets": [
          "Semantinės HTML5 sritys (header, nav, main, section, article, footer) ir aiški hierarchija su viena H1 antrašte kiekviename puslapyje.",
          "Visiškas valdymas klaviatūra klavišais Tab, Shift+Tab, Enter, Escape ir paieškos sparčiuoju klavišu Ctrl+K su matomu fokuso rėmeliu (#25D366).",
          "Sklandus teksto perrikiavimas padidinus iki 200% ir 320 CSS pikselių pločio ekranuose be nukirpto turinio ar horizontalaus slinkimo.",
          "Tikslūs lang ir dir atributai visose 35 kalbinėse versijose bei turinio rodyklė su patikrintomis nuorodomis."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Techninės priemonės ir pagalbinės technologijos",
        "p1": "Mobilieji meniu, kalbos perjungiklis, paieškos langas ir naujienlaiškio forma turi aiškius ARIA vaidmenis, aria-expanded būsenas ir aria-live pranešimus. Dekoratyvinės detalės pažymėtos aria-hidden, kad ekrano skaitytuvai skelbtų tik naudingą informaciją apie renginius ir rezervacijas.",
        "p2": "Judesio efektai paiso operacinės sistemos nuostatos prefers-reduced-motion: įjungus sumažintą judesį automatinis viršutinių nuotraukų keitimas iš karto sustoja, o kiekviena horizontali karuselė be slinkimo lietimu turi atskirus mygtukus atgal ir pirmyn.",
        "h3": "Formos, vaizdai ir lietimo zonos",
        "bullets": [
          "Kiekvienas įvesties laukas turi programiškai susietą etiketę, aiškius nurodymus ir tekstinius klaidų pranešimus be laiko apribojimo.",
          "Klubų nuotraukos ir 4:5 renginių kortelės turi aprašomuosius alt tekstus apie klubą, Milano rajoną ir vakaro pobūdį.",
          "Bent 44x44 CSS pikselių lietimo sritys mobiliojoje juostoje, kalbų pasirinkime bei tiesioginėse WhatsApp ir el. pašto nuorodose.",
          "Jokių ekraną blokuojančių slapukų sienų, automatiškai paleidžiamo garso ar blyksnių dažniau nei tris kartus per sekundę."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Naršyklių suderinamumas ir patekimas be laiptų į Milano klubus",
        "p1": "Platforma išbandoma su NVDA, Apple VoiceOver ir Android TalkBack naujausiose Chrome, Safari, Firefox ir Edge versijose. Įterpti žemėlapiai atidaromi tik lankytojui pasirinkus ir visada turi tekstinį adresą.",
        "p2": "Prieinamumas mums apima ir fizinį patekimą į Milano klubus bei stogo terasas. Prieš jums atvykstant konsjeržo komanda patikrina įėjimus be laiptų, liftus, pavyzdžiui, tiesioginį liftą į Voya Rooftop 20 aukštą, pritaikytus tualetus ir sėdimus VIP staliukus.",
        "h3": "Asmeninė pagalba visuose 22 partnerių klubuose",
        "bullets": [
          "Išankstinis pandusų, liftų, durų be slenksčių ir patogios staliuko vietos patvirtinimas visuose 22 oficialiuose partnerių klubuose.",
          "Pirmenybinis pasitikimas prie įėjimo su asistente be laukimo eilėje svečiams, turintiems judėjimo ar jutiminių poreikių."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Grįžtamasis ryšys, tiesioginė pagalba ir vykdymo užtikrinimo tvarka",
        "p1": "Jei svetainėje nightlifemilan.com susidūrėte su skaitmenine kliūtimi, pageidaujate informacijos alternatyviu formatu arba norite suderinti įėjimą be laiptų į Milano klubą, parašykite el. paštu concierge@nightlifemilan.com arba per WhatsApp +39 351 912 7047, nurodydami puslapio URL ir įrenginį.",
        "p2": "Užklausos gavimą patvirtiname per 48 valandas ir pateikiame sprendimą per 5 darbo dienas be jokių papildomų mokesčių.",
        "h3": "Oficiali apskundimo tvarka",
        "bullets": [
          "Jei atsakymas per 5 darbo dienas netenkina, galite pateikti pranešimą Italijos skaitmeninei agentūrai AgID (Agenzia per l'Italia Digitale) pagal Italijos įstatymą 4/2004 ir įstatyminį dekretą 82/2022.",
          "Tiesioginiai kontaktai 7 dienas per savaitę: concierge@nightlifemilan.com ir WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Prieinamumo ir Įėjimo Be Laiptų Pagalbos Centras",
    "supportBoxBody": "Parašykite mums norėdami pranešti apie svetainės kliūtį, gauti alternatyvų formatą arba suderinti įėjimą be laiptų ir sėdimą staliuką Milano klubuose.",
    "emailCta": "Rašyti į concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "mt": {
    "footerLabel": "Dikjarazzjoni ta' Aċċessibilità",
    "metaTitle": "Dikjarazzjoni ta' Aċċessibilità Web | Nightlife Milan",
    "metaDescription": "Dikjarazzjoni ta' aċċessibilità WCAG 2.1 AA ta' Nightlife Milan: navigazzjoni bit-tastiera, kuntrast, screen readers u dħul bla taraġ fil-klabbs ta' Milan.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Dikjarazzjoni ta' Aċċessibilità ta' Nightlife Milan",
    "updatedLabel": "Verifika teknika aġġornata fit-2 ta' Diċembru 2026 · Standard EN 301 549 u WCAG 2.1 Livell AA",
    "heroAlt": "It-tim concierge multilingwi ta' Nightlife Milan jassisti lill-mistednin b'riżervazzjonijiet aċċessibbli u dħul bla ostakli fil-klabbs ta' Milan",
    "lead": "Nightlife Milan hija impenjata li tagħmel il-pjattaforma diġitali tagħha, il-kalendarju tal-avvenimenti, il-gwidi tad-distretti u s-servizz ta' riżervazzjoni ta' mwejjed VIP aċċessibbli għal kulħadd, inklużi persuni b'diżabilità viżiva, tas-smigħ, motorja jew konjittiva. Kull paġna hija mfassla u ttestjata skont il-linji gwida WCAG 2.1 Livell AA, l-istandard Ewropew EN 301 549 u d-Direttiva (UE) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Status ta' Konformità u Standards"
      },
      {
        "id": "acc-measures",
        "label": "Miżuri Tekniċi ta' Aċċessibilità"
      },
      {
        "id": "acc-compatibility",
        "label": "Kompatibilità u Dħul fil-Klabbs"
      },
      {
        "id": "acc-feedback",
        "label": "Feedback, Appoġġ u Infurzar"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Status ta' Konformità u Standards ta' Referenza",
        "p1": "Dan is-sit huwa parzjalment konformi mal-WCAG 2.1 Livell AA u l-EN 301 549 biss minħabba mapep fakultattivi ta' Google Maps minn partijiet terzi li jitgħabbew biss wara klikk espliċita mill-utent u li dejjem ikollhom indirizz testwali sħiħ, waqfiet tal-metro u direzzjonijiet miktuba fl-istess paġna. Kull aġġornament jgħaddi minn kontrolli awtomatiċi u testijiet manwali bit-tastiera u bi screen reader.",
        "p2": "Is-sistema viżiva tagħna tgħaqqad tipografija ċara lewn l-avorju (#F6F1E7 u #EAE3D5) fuq sfondi skuri (#050505 u #0B0A09), b'proporzjon ta' kuntrast ogħla minn 4.5:1 għat-test u ogħla minn 3:1 għall-kontrolli interattivi fil-35 lingwa kollha, inkluż it-tqassim mil-lemin għax-xellug għall-Għarbi.",
        "h3": "Garanziji Strutturali tal-Interfaċċja",
        "bullets": [
          "Taqsimiet semantiċi HTML5 (header, nav, main, section, article, footer) u ġerarkija ċara b'titlu H1 wieħed biss f'kull paġna.",
          "Navigazzjoni sħiħa bit-tastiera permezz ta' Tab, Shift+Tab, Enter, Escape u tfittxija malajr Ctrl+K bi ċirku ta' fokus viżibbli (#25D366).",
          "Adattament fluwidu sa 200% tkabbir tat-test u skrins wiesgħa 320 CSS pixel mingħajr qtugħ ta' kontenut jew scrolling orizzontali.",
          "Attributi lang u dir korretti fil-35 edizzjoni lingwistika b'werrej klikkjabbli u ankri vverifikati."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Miżuri Tekniċi u Teknoloġiji ta' Assistenza",
        "p1": "Il-menus tal-mowbajl, is-selettur tal-lingwa, it-tieqa tat-tfittxija u l-formola tan-newsletter jinkludu rwoli ARIA ċari, stati aria-expanded u messaġġi aria-live. Elementi dekorattivi huma mmarkati b'aria-hidden sabiex l-iscreen readers jaqraw biss informazzjoni utli dwar is-serati u r-riżervazzjonijiet.",
        "p2": "L-animazzjonijiet jirrispettaw il-preferenza tas-sistema prefers-reduced-motion: il-bidla awtomatika tar-ritratti fil-parti ta' fuq tieqaf mal-ewwel meta jkun mixgħul moviment imnaqqas, u kull karużell orizzontali joffri buttuni preċedenti u li jmiss flimkien mal-iscrolling bil-mess.",
        "h3": "Formoli, Stampi u Żoni tal-Mess",
        "bullets": [
          "Kull qasam tal-formola għandu tikketta programmatika, struzzjonijiet ċari u messaġġi ta' żball bil-miktub mingħajr limitu ta' ħin.",
          "Ir-ritratti tal-klabbs u l-kards 4:5 għandhom test alternattiv alt deskrittiv dwar il-klabb, iż-żona f'Milan u l-format tas-serata.",
          "Żoni tal-mess ta' mill-inqas 44x44 CSS pixel fuq il-istrixxa tal-mowbajl, is-seletturi tal-lingwa u l-buttuni diretti ta' WhatsApp u email.",
          "L-ebda ħitan tal-cookies li jimblokkaw l-iskrin, l-ebda awdjo awtomatiku u l-ebda teptip ogħla minn tliet darbiet kull sekonda."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Kompatibilità tal-Browsers u Dħul Bla Taraġ fil-Klabbs ta' Milan",
        "p1": "Il-portal jiġi ttestjat b'NVDA, Apple VoiceOver u Android TalkBack fuq verżjonijiet kurrenti ta' Chrome, Safari, Firefox u Edge. Il-mapep jinfetħu biss fuq talba tal-viżitatur u dejjem ikollhom indirizz miktub.",
        "p2": "L-aċċessibilità testendi wkoll għad-dħul fiżiku fil-klabbs u r-rooftops imsieħba f'Milan. Qabel il-wasla tiegħek it-tim concierge tagħna jikkonferma daħliet bla taraġ, liftijiet bħal dak dirett sal-20 sular ta' Voya Rooftop, faċilitajiet sanitarji adattati u mwejjed VIP bilqiegħda.",
        "h3": "Assistenza Dedikata fit-22 Klabb Imsieħeb",
        "bullets": [
          "Verifika minn qabel ta' rampi, liftijiet, bibien bla għatba u pożizzjoni komda tal-mejda fit-22 klabb uffiċjali kollha.",
          "Merħba bi prijorità fid-daħla ma' hostess biex tiġi evitata l-kju għal mistednin bi bżonnijiet ta' mobilità jew sensorjali."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Mekkaniżmu ta' Feedback, Appoġġ Dirett u Proċedura ta' Infurzar",
        "p1": "Jekk tiltaqa' ma' xi ostaklu diġitali fuq nightlifemilan.com, ikollok bżonn informazzjoni f'format alternattiv jew tixtieq torganizza dħul bla taraġ fi klabb f'Milan, ikteb lil concierge@nightlifemilan.com jew fuq WhatsApp +39 351 912 7047 u indika l-URL tal-paġna u l-apparat tiegħek.",
        "p2": "Nikkonfermaw kull messaġġ fi żmien 48 siegħa u nipprovdu soluzzjoni konkreta fi żmien 5 ijiem tax-xogħol mingħajr ebda ħlas żejjed.",
        "h3": "Proċedura Uffiċjali ta' Rimedju",
        "bullets": [
          "Jekk it-tweġiba fi żmien 5 ijiem tax-xogħol ma tkunx sodisfaċenti, tista' tressaq rapport lil AgID (Agenzia per l'Italia Digitale) skont il-Liġi Taljana 4/2004 u d-Digriet Leġiżlattiv 82/2022.",
          "Kuntatti diretti 7 ijiem fil-ġimgħa: concierge@nightlifemilan.com u WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Desk tal-Aċċessibilità u Dħul Bla Taraġ",
    "supportBoxBody": "Iktbilna biex tirrapporta diffikultà fuq is-sit, titlob format alternattiv jew torganizza dħul bla taraġ u mejda bilqiegħda fil-klabbs ta' Milan.",
    "emailCta": "Ibgħat email lil concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "pl": {
    "footerLabel": "Deklaracja dostępności",
    "metaTitle": "Deklaracja dostępności cyfrowej | Nightlife Milan",
    "metaDescription": "Deklaracja dostępności WCAG 2.1 AA portalu Nightlife Milan: obsługa klawiaturą, kontrast, czytniki ekranu oraz wejście bez barier do klubów w Mediolanie.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Deklaracja dostępności Nightlife Milan",
    "updatedLabel": "Przegląd techniczny zaktualizowany 2 grudnia 2026 r. · Norma EN 301 549 oraz WCAG 2.1 poziom AA",
    "heroAlt": "Wielojęzyczny zespół concierge Nightlife Milan wspierający gości w dostępnych rezerwacjach stolików i wejściu bez stopni do klubów w Mediolanie",
    "lead": "Nightlife Milan dokłada starań, aby platforma cyfrowa, kalendarz wydarzeń, przewodniki po dzielnicach oraz rezerwacja stolików VIP i list gości były w pełni użyteczne dla każdej osoby, w tym dla użytkowników z niepełnosprawnością wzroku, słuchu, ruchu lub poznawczą. Każdy szablon projektujemy i weryfikujemy zgodnie z wytycznymi WCAG 2.1 na poziomie AA, europejską normą EN 301 549 oraz Dyrektywą (UE) 2019/882 (Europejski Akt o Dostępności).",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Status zgodności i standardy"
      },
      {
        "id": "acc-measures",
        "label": "Techniczne środki dostępności"
      },
      {
        "id": "acc-compatibility",
        "label": "Kompatybilność i dostęp do klubów"
      },
      {
        "id": "acc-feedback",
        "label": "Kontakt, wsparcie i postępowanie odwoławcze"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Status zgodności i normy odniesienia",
        "p1": "Serwis nightlifemilan.com jest częściowo zgodny z wytycznymi WCAG 2.1 na poziomie AA oraz normą EN 301 549 wyłącznie ze względu na zewnętrzne mapy Google Maps ładowane dopiero na wyraźne życzenie użytkownika, którym na tej samej stronie zawsze towarzyszą pełne adresy tekstowe, stacje metra i pisemne wskazówki dojazdu. Każde wdrożenie przechodzi testy automatyczne oraz ręczną kontrolę klawiaturą i czytnikiem ekranu.",
        "p2": "Nasz system wizualny łączy jasną typografię w odcieniu kości słoniowej (#F6F1E7 i #EAE3D5) z głębokim ciemnym tłem (#050505 i #0B0A09), zapewniając współczynnik kontrastu powyżej 4,5:1 dla tekstu ciągłego oraz powyżej 3:1 dla elementów interaktywnych we wszystkich 35 wersjach językowych, w tym w układzie od prawej do lewej dla języka arabskiego.",
        "h3": "Strukturalne gwarancje interfejsu",
        "bullets": [
          "Semantyczne znaczniki HTML5 (header, nav, main, section, article, footer) oraz przejrzysta hierarchia z jednym nagłówkiem H1 na każdej podstronie.",
          "Pełna obsługa za pomocą klawiatury klawiszami Tab, Shift+Tab, Enter, Escape oraz skrótem wyszukiwania Ctrl+K z wyraźnym obrysem fokusu (#25D366).",
          "Płynne dopasowanie układu do 200% powiększenia tekstu oraz ekranów o szerokości 320 pikseli CSS bez ucinania treści i przewijania poziomego.",
          "Poprawne atrybuty lang oraz dir we wszystkich 35 edycjach językowych wraz z klikalnym spisem treści i zweryfikowanymi kotwicami."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Środki techniczne i technologie wspomagające",
        "p1": "Menu mobilne, przełącznik języków, okno wyszukiwarki oraz formularz newslettera posiadają jawne role ARIA, stany aria-expanded i komunikaty aria-live. Elementy czysto dekoracyjne oznaczono atrybutem aria-hidden, dzięki czemu czytniki ekranu odczytują wyłącznie istotne informacje o wydarzeniach i rezerwacjach.",
        "p2": "Animacje respektują ustawienie systemowe prefers-reduced-motion: automatyczna zmiana zdjęć w nagłówku zatrzymuje się po włączeniu redukcji ruchu, a każda pozioma karuzela oprócz przewijania dotykowego oferuje wyraźne przyciski poprzedni i następny.",
        "h3": "Formularze, obrazy i pola dotykowe",
        "bullets": [
          "Każde pole formularza ma programowo przypisaną etykietę, jasne wskazówki oraz tekstowe komunikaty błędów bez limitu czasu.",
          "Zdjęcia lokali oraz karty wydarzeń 4:5 zawierają opisowe teksty alternatywne alt wskazujące klub, dzielnicę Mediolanu i charakter wieczoru.",
          "Pola dotykowe o wymiarach co najmniej 44x44 piksele CSS na pasku mobilnym, w selektorach języka oraz przyciskach WhatsApp i e-mail.",
          "Brak blokujących ekran ścianek cookie, brak automatycznie odtwarzanego dźwięku i brak błysków powyżej trzech na sekundę."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Kompatybilność przeglądarek i wejście bez barier do klubów w Mediolanie",
        "p1": "Portal jest testowany z czytnikami NVDA, Apple VoiceOver oraz Android TalkBack w aktualnych wersjach przeglądarek Chrome, Safari, Firefox i Edge. Osadzone mapy otwierają się wyłącznie po kliknięciu i zawsze mają odpowiednik tekstowy.",
        "p2": "Dostępność obejmuje dla nas również fizyczne wejście do mediolańskich klubów i na tarasy widokowe. Przed Twoim przyjazdem zespół concierge potwierdza wejścia bez stopni, windy osobowe, takie jak bezpośredni wjazd na 20. piętro Voya Rooftop, dostosowane toalety oraz miejsca siedzące przy stolikach VIP.",
        "h3": "Indywidualna asysta w 22 klubach partnerskich",
        "bullets": [
          "Wcześniejsze potwierdzenie podjazdów, wind, wejść bezprogowych i dogodnej lokalizacji stolika we wszystkich 22 oficjalnych klubach partnerskich.",
          "Priorytetowe powitanie przy wejściu z udziałem hostessy bez oczekiwania w kolejce dla gości o potrzebach ruchowych lub sensorycznych."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Zgłaszanie uwag, bezpośrednie wsparcie i procedura nadzorcza",
        "p1": "Jeśli napotkasz barierę cyfrową w serwisie nightlifemilan.com, potrzebujesz informacji w formacie alternatywnym lub chcesz zorganizować wejście bez stopni do klubu w Mediolanie, napisz na adres concierge@nightlifemilan.com lub przez WhatsApp pod numer +39 351 912 7047, podając adres URL strony i używane urządzenie.",
        "p2": "Potwierdzamy otrzymanie zgłoszenia w ciągu 48 godzin i przekazujemy konkretne rozwiązanie w terminie do 5 dni roboczych bez żadnych dopłat.",
        "h3": "Oficjalna ścieżka odwoławcza",
        "bullets": [
          "W przypadku braku satysfakcjonującej odpowiedzi w ciągu 5 dni roboczych możesz skierować zgłoszenie do AgID (Agenzia per l'Italia Digitale) zgodnie z włoską ustawą 4/2004 i dekretem ustawodawczym 82/2022.",
          "Bezpośredni kontakt 7 dni w tygodniu: concierge@nightlifemilan.com oraz WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Punkt Dostępności i Wejścia Bez Barier w Mediolanie",
    "supportBoxBody": "Napisz do nas, aby zgłosić utrudnienie na stronie, poprosić o format alternatywny lub ustalić wejście bez stopni i stolik siedzący w klubach Mediolanu.",
    "emailCta": "Napisz na concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "ro": {
    "footerLabel": "Declarație de accesibilitate",
    "metaTitle": "Declarație de accesibilitate web | Nightlife Milan",
    "metaDescription": "Declarația de accesibilitate WCAG 2.1 AA a Nightlife Milan: navigare din tastatură, contrast, cititoare de ecran și acces fără trepte în cluburile din Milano.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Declarația de accesibilitate Nightlife Milan",
    "updatedLabel": "Verificare tehnică actualizată la 2 decembrie 2026 · Standard EN 301 549 și WCAG 2.1 Nivel AA",
    "heroAlt": "Echipa multilingvă de concierge Nightlife Milan asistând oaspeții cu rezervări accesibile și intrare fără trepte în cluburile din Milano",
    "lead": "Nightlife Milan se angajează să asigure utilizarea platformei digitale, a calendarului de evenimente, a ghidurilor de cartiere și a serviciului de rezervare mese VIP de către orice persoană, inclusiv de către vizitatorii cu deficiențe de vedere, auz, mobilitate sau cognitive. Proiectăm și verificăm fiecare șablon conform cerințelor WCAG 2.1 Nivel AA, standardului european EN 301 549 și Directivei (UE) 2019/882 (Actul European privind Accesibilitatea).",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Stadiul conformității și standarde"
      },
      {
        "id": "acc-measures",
        "label": "Măsuri tehnice de accesibilitate"
      },
      {
        "id": "acc-compatibility",
        "label": "Compatibilitate și acces în cluburi"
      },
      {
        "id": "acc-feedback",
        "label": "Feedback, asistență și supraveghere"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Stadiul conformității și standardele de referință",
        "p1": "Site-ul nightlifemilan.com este parțial conform cu WCAG 2.1 Nivel AA și standardul EN 301 549 exclusiv din cauza hărților externe Google Maps încărcate doar la cererea expresă a utilizatorului, însoțite întotdeauna în aceeași pagină de adrese complete în format text, stații de metrou și indicații scrise. Fiecare versiune trece prin verificări automate și teste manuale cu tastatura și cititorul de ecran.",
        "p2": "Paleta noastră vizuală combină caractere ivoar deschis (#F6F1E7 și #EAE3D5) cu fundaluri închise (#050505 și #0B0A09), depășind raportul de contrast de 4,5:1 pentru textul curent și de 3:1 pentru controalele interactive în toate cele 35 de limbi publicate, inclusiv afișarea de la dreapta la stânga pentru limba arabă.",
        "h3": "Garanții structurale ale interfeței",
        "bullets": [
          "Elemente semantice HTML5 (header, nav, main, section, article, footer) și o ierarhie clară cu un singur titlu H1 pe fiecare pagină.",
          "Navigare completă din tastatură prin Tab, Shift+Tab, Enter, Escape și scurtătura de căutare Ctrl+K cu inel de focalizare vizibil (#25D366).",
          "Adaptare fluidă până la 200% mărire a textului și pe ecrane de 320 pixeli CSS fără tăierea conținutului sau derulare orizontală forțată.",
          "Atribute lang și dir corecte în toate cele 35 de ediții lingvistice și cuprins navigabil cu ancore verificate."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Măsuri tehnice și tehnologii asistive",
        "p1": "Meniurile mobile, selectorul de limbă, fereastra de căutare și formularul de abonare la newsletter expun roluri ARIA explicite, stări aria-expanded și mesaje aria-live. Elementele decorative sunt marcate cu aria-hidden pentru ca cititoarele de ecran să anunțe doar informațiile utile despre seri și rezervări.",
        "p2": "Animațiile respectă preferința de sistem prefers-reduced-motion: tranzițiile foto din antet se opresc automat când reducerea mișcării este activă, iar fiecare carusel orizontal oferă butoane explicite înainte și înapoi pe lângă glisarea tactilă.",
        "h3": "Formulare, imagini și zone tactile",
        "bullets": [
          "Fiecare câmp de formular are o etichetă asociată programatic, instrucțiuni clare și mesaje text de eroare fără limită de timp.",
          "Fotografiile cluburilor și afișele 4:5 includ texte alternative alt descriptive privind localul, zona din Milano și formatul serii.",
          "Suprafețe de atingere de cel puțin 44x44 pixeli CSS pe bara mobilă, selectoarele de limbă și butoanele directe de WhatsApp și e-mail.",
          "Zero ferestre cookie blocante, zero sunet pornit automat și zero efecte luminoase peste trei intermitențe pe secundă."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Compatibilitatea browserelor și acces fără trepte în cluburile din Milano",
        "p1": "Portalul este testat cu NVDA, Apple VoiceOver și Android TalkBack pe versiunile actuale de Chrome, Safari, Firefox și Edge. Hărțile încorporate se deschid doar la clic și au permanent alternativă scrisă.",
        "p2": "Accesibilitatea continuă și la intrarea fizică în cluburile și rooftop-urile partenere din Milano. Înainte de sosirea ta, echipa concierge verifică intrările fără trepte, ascensoarele directe precum cel până la etajul 20 al Voya Rooftop, grupurile sanitare adaptate și mesele VIP cu locuri pe scaun.",
        "h3": "Asistență dedicată în toate cele 22 de cluburi partenere",
        "bullets": [
          "Confirmarea prealabilă a rampelor, lifturilor, căilor de acces fără prag și a poziționării comode a mesei în cele 22 de cluburi oficiale.",
          "Primire prioritară la intrare cu hostess pentru a evita așteptarea la coadă a oaspeților cu nevoi motorii sau senzoriale."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Mecanism de feedback, suport direct și procedură de aplicare",
        "p1": "Dacă întâmpini o barieră digitală pe nightlifemilan.com, ai nevoie de informații într-un format alternativ sau dorești să coordonezi accesul fără trepte într-un club din Milano, scrie-ne la concierge@nightlifemilan.com ori pe WhatsApp la +39 351 912 7047 menționând URL-ul paginii și dispozitivul folosit.",
        "p2": "Confirmăm primirea în maximum 48 de ore și oferim o soluție concretă în cel mult 5 zile lucrătoare, fără niciun cost suplimentar.",
        "h3": "Cale oficială de sesizare",
        "bullets": [
          "În cazul unui răspuns nesatisfăcător în termen de 5 zile lucrătoare, poți transmite o sesizare către AgID (Agenzia per l'Italia Digitale) conform Legii italiene 4/2004 și Decretului legislativ 82/2022.",
          "Contact direct 7 zile din 7: concierge@nightlifemilan.com și WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Biroul de Accesibilitate și Acces Fără Trepte",
    "supportBoxBody": "Scrie-ne pentru a semnala un obstacol pe site, a cere un format alternativ sau a organiza intrarea fără trepte și masa rezervată în cluburile din Milano.",
    "emailCta": "Scrie la concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "sk": {
    "footerLabel": "Vyhlásenie o prístupnosti",
    "metaTitle": "Vyhlásenie o prístupnosti webu | Nightlife Milan",
    "metaDescription": "Vyhlásenie o prístupnosti WCAG 2.1 AA portálu Nightlife Milan: ovládanie klávesnicou, kontrast, čítačky obrazovky a bezbariérový vstup do klubov v Miláne.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Vyhlásenie o prístupnosti Nightlife Milan",
    "updatedLabel": "Technická kontrola aktualizovaná 2. decembra 2026 · Norma EN 301 549 a WCAG 2.1 úroveň AA",
    "heroAlt": "Viacjazyčný concierge tím Nightlife Milan pomáha hosťom s prístupnými rezerváciami a bezbariérovým vstupom do klubov v Miláne",
    "lead": "Nightlife Milan sa zaväzuje sprístupniť svoju digitálnu platformu, kalendár podujatí, sprievodcov štvrťami a rezerváciu VIP stolov každému používateľovi vrátane osôb so zrakovým, sluchovým, pohybovým alebo kognitívnym obmedzením. Každú šablónu navrhujeme a overujeme podľa usmernení WCAG 2.1 úrovne AA, európskej normy EN 301 549 a smernice (EÚ) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Stav súladu a štandardy"
      },
      {
        "id": "acc-measures",
        "label": "Technické opatrenia prístupnosti"
      },
      {
        "id": "acc-compatibility",
        "label": "Kompatibilita a bezbariérové kluby"
      },
      {
        "id": "acc-feedback",
        "label": "Spätná väzba, podpora a dohľad"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Stav súladu a referenčné normy",
        "p1": "Táto webová lokalita je čiastočne v súlade s WCAG 2.1 úrovne AA a normou EN 301 549 výlučne pre voliteľné mapy Google Maps tretích strán načítané až po kliknutí používateľa, ktoré sú na tej istej stránke vždy doplnené úplnou textovou adresou, zastávkami metra a písomnými pokynmi. Každé vydanie prechádza automatickými kontrolami aj manuálnym testovaním klávesnicou a čítačkou obrazovky.",
        "p2": "Vizuálny systém spája svetlé písmo vo farbe slonoviny (#F6F1E7 a #EAE3D5) s tmavým pozadím (#050505 a #0B0A09), čím udržiava kontrast nad 4,5:1 pre bežný text a nad 3:1 pre ovládacie prvky vo všetkých 35 jazykoch vrátane zobrazenia sprava doľava pre arabčinu.",
        "h3": "Štrukturálne záruky rozhrania",
        "bullets": [
          "Sémantické oblasti HTML5 (header, nav, main, section, article, footer) a jednoznačná hierarchia s jedným nadpisom H1 na stránku.",
          "Plné ovládanie klávesnicou cez Tab, Shift+Tab, Enter, Escape a rýchle vyhľadávanie Ctrl+K s viditeľným rámčekom zamerania (#25D366).",
          "Plynulé prispôsobenie až do 200% zväčšenia písma a šírky 320 CSS pixelov bez orezania textu či vodorovného posúvania.",
          "Správne atribúty lang a dir vo všetkých 35 jazykových verziách a klikateľný obsah so skontrolovanými kotvami."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Technické opatrenia a asistenčné technológie",
        "p1": "Mobilné menu, prepínač jazykov, vyhľadávacie okno a formulár odberu noviniek obsahujú explicitné roly ARIA, stavy aria-expanded a hlásenia aria-live. Dekoratívne prvky majú atribút aria-hidden, aby čítačky obrazovky čítali iba podstatné informácie.",
        "p2": "Animácie rešpektujú systémovú voľbu prefers-reduced-motion: automatické prelínanie záberov v hlavičke sa pri obmedzení pohybu zastaví a každý vodorovný karusel ponúka okrem dotykového posuvu aj tlačidlá späť a vpred.",
        "h3": "Formuláre, obrázky a dotykové plochy",
        "bullets": [
          "Každé pole formulára má programovo priradenú menovku, jasné pokyny a textové chybové hlásenia bez časového obmedzenia.",
          "Fotografie podnikov a karty podujatí 4:5 obsahujú popisné alt texty s názvom klubu, milánskou štvrťou a formátom večera.",
          "Dotykové ciele s veľkosťou aspoň 44x44 CSS pixelov na mobilnej lište, prepínačoch jazyka a tlačidlách WhatsApp a e-mail.",
          "Žiadne blokujúce cookie steny, žiadny automatický zvuk a žiadne blikanie nad tri záblesky za sekundu."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Kompatibilita prehliadačov a bezbariérový vstup do klubov",
        "p1": "Portál sa testuje s čítačkami NVDA, Apple VoiceOver a Android TalkBack v aktuálnych verziách prehliadačov Chrome, Safari, Firefox a Edge. Vložené mapy sa otvárajú len na vyžiadanie a vždy majú textovú alternatívu.",
        "p2": "Prístupnosť zahŕňa aj fyzický vstup do milánskych klubov a strešných terás. Pred vaším príchodom concierge tím overí vstupy bez schodov, výťahy vrátane výťahu na 20. poschodie Voya Rooftop, upravené toalety a miesta na sedenie pri VIP stoloch.",
        "h3": "Osobná asistencia v 22 partnerských kluboch",
        "bullets": [
          "Vopred overené rampy, výťahy, bezprahové dvere a pohodlné umiestnenie stola vo všetkých 22 oficiálnych partnerských kluboch.",
          "Prednostné privítanie pri vstupe s hosteskou bez čakania v rade pre hostí so zníženou pohyblivosťou alebo zmyslovými potrebami."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Spätná väzba, priama podpora a postup presadzovania",
        "p1": "Ak na stránke nightlifemilan.com narazíte na digitálnu prekážku, potrebujete informácie v náhradnom formáte alebo chcete dohodnúť bezbariérový vstup do klubu v Miláne, napíšte na concierge@nightlifemilan.com alebo cez WhatsApp na +39 351 912 7047 s uvedením URL adresy a zariadenia.",
        "p2": "Prijatie potvrdíme do 48 hodín a vecné riešenie poskytneme do 5 pracovných dní bez príplatku.",
        "h3": "Oficiálny orgán dohľadu",
        "bullets": [
          "Ak odpoveď do 5 pracovných dní nie je uspokojivá, môžete podať podnet agentúre AgID (Agenzia per l'Italia Digitale) podľa talianskeho zákona 4/2004 a legislatívneho dekrétu 82/2022.",
          "Priame kontakty 7 dní v týždni: concierge@nightlifemilan.com a WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Podpora prístupnosti a bezbariérového vstupu",
    "supportBoxBody": "Napíšte nám pre nahlásenie prekážky na webe, vyžiadanie náhradného formátu alebo zabezpečenie vstupu bez schodov a sedenia v kluboch Milána.",
    "emailCta": "Napísať na concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "sl": {
    "footerLabel": "Izjava o dostopnosti",
    "metaTitle": "Izjava o spletni dostopnosti | Nightlife Milan",
    "metaDescription": "WCAG 2.1 AA izjava o dostopnosti portala Nightlife Milan: upravljanje s tipkovnico, kontrast, bralniki zaslona in vstop brez stopnic v klube v Milanu.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Izjava o dostopnosti portala Nightlife Milan",
    "updatedLabel": "Tehnični pregled posodobljen 2. decembra 2026 · Standard EN 301 549 in WCAG 2.1 raven AA",
    "heroAlt": "Večjezična concierge ekipa Nightlife Milan pri pomoči gostom za dostopne rezervacije miz in vstop brez ovir v milanske klube",
    "lead": "Nightlife Milan zagotavlja, da so digitalna platforma, koledar dogodkov, vodniki po četrtih in rezervacija VIP miz uporabni za vsakogar, vključno z osebami z okvaro vida, sluha, gibanja ali zaznavanja. Vsako predlogo načrtujemo in preverjamo v skladu s smernicami WCAG 2.1 ravni AA, evropskim standardom EN 301 549 in Direktivo (EU) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Stanje skladnosti in standardi"
      },
      {
        "id": "acc-measures",
        "label": "Tehnični ukrepi za dostopnost"
      },
      {
        "id": "acc-compatibility",
        "label": "Združljivost in dostop do klubov"
      },
      {
        "id": "acc-feedback",
        "label": "Povratne informacije in nadzor"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Stanje skladnosti in referenčni standardi",
        "p1": "To spletno mesto je delno skladno s smernicami WCAG 2.1 ravni AA in standardom EN 301 549 izključno zaradi izbirnih zemljevidov Google Maps tretjih oseb, ki se naložijo šele po izrecnem kliku uporabnika in so na isti strani vedno dopolnjeni s polnim besedilnim naslovom, postajami podzemne železnice in pisnimi navodili. Vsaka objava prestane samodejne teste in ročni preizkus s tipkovnico ter bralnikom zaslona.",
        "p2": "Naš barvni sistem združuje svetlo pisavo v barvi slonovine (#F6F1E7 in #EAE3D5) s temnim ozadjem (#050505 in #0B0A09), kar zagotavlja kontrastno razmerje nad 4,5:1 za besedilo in nad 3:1 za interaktivne elemente v vseh 35 jezikih, vključno s postavitvijo od desne proti levi za arabščino.",
        "h3": "Strukturna jamstva vmesnika",
        "bullets": [
          "Semantični razdelki HTML5 (header, nav, main, section, article, footer) in jasna hierarhija z enim samim naslovom H1 na strani.",
          "Popolno upravljanje s tipkovnico prek tipk Tab, Shift+Tab, Enter, Escape in bližnjice Ctrl+K z vidnim obročem fokusa (#25D366).",
          "Prilagodljiva postavitev do 200% povečave besedila in širine 320 CSS slikovnih pik brez odrezane vsebine ali vodoravnega drsenja.",
          "Pravilna atributa lang in dir v vseh 35 jezikovnih izdajah ter kazalo vsebine s preverjenimi sidri."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Tehnični ukrepi in podporne tehnologije",
        "p1": "Mobilni meniji, izbirnik jezika, iskalno okno in obrazec za novičnik vsebujejo jasne vloge ARIA, stanja aria-expanded in obvestila aria-live. Dekorativni elementi so označeni z aria-hidden, da bralniki zaslona berejo samo bistvene podatke.",
        "p2": "Animacije upoštevajo sistemsko nastavitev prefers-reduced-motion: samodejno menjavanje fotografij v glavi se ob zmanjšanem gibanju ustavi, vsak vodoravni vrtiljak pa ima poleg drsenja na dotik tudi gumba nazaj in naprej.",
        "h3": "Obrazci, slike in dotikalne površine",
        "bullets": [
          "Vsako vnosno polje ima programsko povezano oznako, jasna navodila in besedilna sporočila o napakah brez časovne omejitve.",
          "Fotografije klubov in kartice dogodkov 4:5 imajo opisno nadomestno besedilo alt o klubu, milanski četrti in vrsti večera.",
          "Dotikalne površine najmanj 44x44 CSS slikovnih pik v mobilni vrstici, jezikovnih izbirnikih ter povezavah za WhatsApp in e-pošto.",
          "Brez vsiljivih pasic za piškotke, brez samodejnega zvoka in brez utripanja nad trikrat na sekundo."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Združljivost brskalnikov in dostop brez stopnic v klube",
        "p1": "Portal preizkušamo z bralniki NVDA, Apple VoiceOver in Android TalkBack v aktualnih različicah brskalnikov Chrome, Safari, Firefox in Edge. Zemljevidi se odprejo le na zahtevo obiskovalca ob vedno prisotnem pisnem naslovu.",
        "p2": "Dostopnost pri nas vključuje tudi dejanski vstop v milanske klube in strešne terase. Pred vašim prihodom concierge ekipa preveri vhode brez stopnic, dvigala, kot je neposredno dvigalo v 20. nadstropje kluba Voya Rooftop, prilagojene sanitarije in sedeče VIP mize.",
        "h3": "Osebna podpora v 22 partnerskih klubih",
        "bullets": [
          "Predhodno preverjanje klančin, dvigal, vhodov brez pragov in udobne postavitve mize v vseh 22 uradnih partnerskih klubih.",
          "Prednostni sprejem s hosteso pri vhodu brez čakanja v vrsti za goste z gibalnimi ali senzoričnimi potrebami."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Povratne informacije, neposredna pomoč in postopek izvrševanja",
        "p1": "Če na strani nightlifemilan.com naletite na digitalno oviro, potrebujete informacije v nadomestni obliki ali želite urediti vstop brez stopnic v milanski klub, pišite na concierge@nightlifemilan.com ali prek WhatsAppa na +39 351 912 7047 ter navedite naslov URL in napravo.",
        "p2": "Prejem potrdimo v 48 urah in zagotovimo rešitev v 5 delovnih dneh brez doplačila.",
        "h3": "Uradni nadzorni postopek",
        "bullets": [
          "Če odgovor v 5 delovnih dneh ni zadovoljiv, lahko vložite prijavo pri agenciji AgID (Agenzia per l'Italia Digitale) v skladu z italijanskim Zakonom 4/2004 in Zakonodajno uredbo 82/2022.",
          "Neposredni stiki vse dni v tednu: concierge@nightlifemilan.com in WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Točka za dostopnost in vstop brez stopnic",
    "supportBoxBody": "Pišite nam za prijavo ovire na spletni strani, nadomestno obliko vsebin ali dogovor za vstop brez stopnic in sedišče v milanskih klubih.",
    "emailCta": "Pišite na concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "sv": {
    "footerLabel": "Tillgänglighetsredogörelse",
    "metaTitle": "Tillgänglighetsredogörelse för webben | Nightlife Milan",
    "metaDescription": "WCAG 2.1 AA tillgänglighetsredogörelse för Nightlife Milan: tangentbordsstyrning, kontrast, skärmläsare och stegfri entré på Milanos klubbar.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Tillgänglighetsredogörelse för Nightlife Milan",
    "updatedLabel": "Teknisk granskning uppdaterad 2 december 2026 · Standard EN 301 549 och WCAG 2.1 nivå AA",
    "heroAlt": "Nightlife Milans flerspråkiga concierge-team hjälper gäster med tillgänglig bordsbokning och stegfri entré på klubbar i Milano",
    "lead": "Nightlife Milan arbetar för att vår digitala plattform, evenemangskalender, stadsdelsguider och VIP-bordsbokning ska kunna användas av alla, oavsett syn-, hörsel-, rörelse- eller kognitiva förutsättningar. Vi utformar och testar varje sidmall enligt WCAG 2.1 nivå AA, den europeiska standarden EN 301 549 och direktiv (EU) 2019/882 (European Accessibility Act).",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Status för efterlevnad och standarder"
      },
      {
        "id": "acc-measures",
        "label": "Tekniska tillgänglighetsåtgärder"
      },
      {
        "id": "acc-compatibility",
        "label": "Kompatibilitet och stegfri klubbentré"
      },
      {
        "id": "acc-feedback",
        "label": "Feedback, support och tillsyn"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Status för efterlevnad och referensstandarder",
        "p1": "Den här webbplatsen är delvis förenlig med WCAG 2.1 nivå AA och EN 301 549 enbart på grund av valfria tredjepartskartor från Google Maps som laddas först när användaren klickar och som alltid kompletteras på samma sida med fullständiga textadresser, tunnelbanestationer och skrivna vägbeskrivningar. Varje lansering granskas automatiskt samt manuellt med tangentbord och skärmläsare.",
        "p2": "Vårt visuella system kombinerar ljus elfenbensfärgad typografi (#F6F1E7 och #EAE3D5) med mörka bakgrunder (#050505 och #0B0A09), vilket ger en kontrast väl över 4,5:1 för brödtext och över 3:1 för interaktiva reglage i samtliga 35 språkversioner inklusive höger-till-vänster-layout för arabiska.",
        "h3": "Strukturella gränssnittsgarantier",
        "bullets": [
          "Semantiska HTML5-element (header, nav, main, section, article, footer) och en tydlig rubrikstruktur med exakt en H1 per sida.",
          "Full tangentbordsstyrning via Tab, Skift+Tab, Enter, Escape och kortkommandot Ctrl+K med tydlig fokusmarkering (#25D366).",
          "Följsam ombrytning upp till 200% textzoom och 320 CSS-pixlars skärmbredd utan klippt text eller horisontell rullning.",
          "Korrekta lang- och dir-attribut i alla 35 språkversioner samt klickbar innehållsförteckning med verifierade ankare."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Tekniska åtgärder och hjälpmedel",
        "p1": "Mobilmenyer, språkväljare, sökfönster och nyhetsbrevsformulär använder tydliga ARIA-roller, aria-expanded-lägen och aria-live-meddelanden. Dekorativa detaljer döljs med aria-hidden så att skärmläsare bara läser upp relevant information om kvällar och bokningar.",
        "p2": "Rörelseeffekter respekterar systeminställningen prefers-reduced-motion: automatiska bildväxlingar i sidhuvudet pausas direkt vid minskad rörelse, och varje horisontell karusell har tydliga föregående- och nästa-knappar utöver pekskärmsrullning.",
        "h3": "Formulär, bilder och tryckytor",
        "bullets": [
          "Varje formulärfält har en programmatiskt kopplad etikett, tydliga anvisningar och textbaserade felmeddelanden utan tidsgräns.",
          "Klubbfoton och 4:5-evenemangskort har beskrivande alt-texter om klubben, stadsdelen i Milano och kvällens upplägg.",
          "Minst 44x44 CSS-pixlars tryckytor i mobilfältet, språkväljare samt direkta knappar för WhatsApp och e-post.",
          "Inga blockerande cookie-väggar, inget automatiskt uppspelat ljud och inga blinkningar över tre gånger per sekund."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Webbläsarkompatibilitet och stegfri entré på Milanos klubbar",
        "p1": "Portalen testas med NVDA, Apple VoiceOver och Android TalkBack i aktuella versioner av Chrome, Safari, Firefox och Edge. Inbäddade kartor öppnas endast på begäran och har alltid en skriven adress.",
        "p2": "För oss omfattar tillgänglighet även själva besöket på Milanos klubbar och takterrasser. Inför er ankomst bekräftar vårt concierge-team stegfria entréer, hissar som direkthissen till 20:e våningen på Voya Rooftop, anpassade toaletter och sittande VIP-bord.",
        "h3": "Personlig assistans på alla 22 partnerklubbar",
        "bullets": [
          "Förhandskontroll av ramper, hissar, tröskelfria dörrar och bekväm bordsplacering på samtliga 22 officiella partnerklubbar.",
          "Prioriterat mottagande vid entrén med värdinna så att gäster med rörelse- eller sinnesbehov slipper köa."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Feedback, direkt support och tillsynsförfarande",
        "p1": "Om du stöter på ett digitalt hinder på nightlifemilan.com, behöver information i ett alternativt format eller vill ordna stegfri entré på en klubb i Milano, skriv till concierge@nightlifemilan.com eller på WhatsApp +39 351 912 7047 och ange sidans URL samt din enhet.",
        "p2": "Vi bekräftar mottagandet inom 48 timmar och återkommer med en konkret lösning inom 5 arbetsdagar utan extra kostnad.",
        "h3": "Officiell tillsynsmyndighet",
        "bullets": [
          "Om svaret inom 5 arbetsdagar inte är tillfredsställande kan du lämna en anmälan till AgID (Agenzia per l'Italia Digitale) enligt italiensk lag 4/2004 och lagdekret 82/2022.",
          "Direktkontakt alla dagar i veckan: concierge@nightlifemilan.com och WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Tillgänglighetsdesk & Stegfri Klubbentré",
    "supportBoxBody": "Kontakta oss för att anmäla ett hinder på sajten, få alternativt format eller boka stegfri entré och sittplats på Milanos klubbar.",
    "emailCta": "Mejla concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "no": {
    "footerLabel": "Tilgjengelighetserklæring",
    "metaTitle": "Tilgjengelighetserklæring for nett | Nightlife Milan",
    "metaDescription": "WCAG 2.1 AA tilgjengelighetserklæring for Nightlife Milan: tastaturnavigasjon, kontrast, skjermlesere og trinnfri adkomst til klubber i Milano.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Tilgjengelighetserklæring for Nightlife Milan",
    "updatedLabel": "Teknisk gjennomgang oppdatert 2. desember 2026 · Standard EN 301 549 og WCAG 2.1 nivå AA",
    "heroAlt": "Nightlife Milans flerspråklige concierge-team bistår gjester med tilgjengelig bordreservasjon og trinnfri adkomst på klubber i Milano",
    "lead": "Nightlife Milan arbeider for at den digitale plattformen, arrangementskalenderen, bydelsguidene og VIP-bordbestillingen skal kunne brukes av alle, uavhengig av syns-, hørsels-, bevegelses- eller kognitive forutsetninger. Vi utvikler og tester hver sidemal i tråd med WCAG 2.1 nivå AA, den europeiske standarden EN 301 549 og direktiv (EU) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Samsvarsstatus og standarder"
      },
      {
        "id": "acc-measures",
        "label": "Tekniske tilgjengelighetstiltak"
      },
      {
        "id": "acc-compatibility",
        "label": "Kompatibilitet og trinnfri klubbadkomst"
      },
      {
        "id": "acc-feedback",
        "label": "Tilbakemelding, hjelp og klageordning"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Samsvarsstatus og referansestandarder",
        "p1": "Dette nettstedet er delvis i samsvar med WCAG 2.1 nivå AA og EN 301 549 kun på grunn av valgfrie Google Maps-kart fra tredjepart som lastes inn etter brukerens eget klikk og alltid suppleres på samme side med fullstendige tekstadresser, metrostasjoner og skriftlige veibeskrivelser. Hver utgivelse kontrolleres automatisk og testes manuelt med tastatur og skjermleser.",
        "p2": "Fargesystemet vårt kombinerer lys elfenbensfarget typografi (#F6F1E7 og #EAE3D5) med mørke flater (#050505 og #0B0A09), noe som sikrer kontrast over 4,5:1 for brødtekst og over 3:1 for interaktive kontroller på alle 35 språk, inkludert høyre-mot-venstre-visning for arabisk.",
        "h3": "Strukturelle grensesnittgarantier",
        "bullets": [
          "Semantiske HTML5-områder (header, nav, main, section, article, footer) og én tydelig H1-overskrift på hver side.",
          "Full tastaturbetjening via Tab, Shift+Tab, Enter, Escape og hurtigsøk Ctrl+K med synlig fokusmarkering (#25D366).",
          "Smidig tekstombryting opptil 200% forstørrelse og 320 CSS-piksler skjermbredde uten avkuttet innhold eller horisontal rulling.",
          "Korrekte lang- og dir-attributter på alle 35 språkutgaver samt klikkbar innholdsfortegnelse med bekreftede ankere."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Tekniske tiltak og hjelpeteknologi",
        "p1": "Mobilmenyer, språkvelger, søkevindu og nyhetsbrevskjema har tydelige ARIA-roller, aria-expanded-tilstander og aria-live-meldinger. Dekorative elementer skjules med aria-hidden slik at skjermlesere bare leser opp nyttig innhold om kvelder og reservasjoner.",
        "p2": "Bevegelser følger systeminnstillingen prefers-reduced-motion: automatiske bildebytter i toppen stopper straks når redusert bevegelse er aktivert, og hver horisontal karusell har egne forrige- og neste-knapper i tillegg til berøringsrulling.",
        "h3": "Skjemaer, bilder og trykkflater",
        "bullets": [
          "Hvert skjemafelt har en programmatisk etikett, klare instrukser og tekstbaserte feilmeldinger uten tidsfrist.",
          "Klubbfotoer og 4:5-arrangementskort har beskrivende alt-tekster med klubbnavn, bydel i Milano og kveldsformat.",
          "Minst 44x44 CSS-piksler store trykkflater på mobillinjen, språkvelgere og direkte knapper for WhatsApp og e-post.",
          "Ingen blokkerende informasjonskapsel-vegger, ingen automatisk avspilt lyd og ingen blinking over tre ganger i sekundet."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Nettleserkompatibilitet og trinnfri adkomst på Milanos klubber",
        "p1": "Portalen testes med NVDA, Apple VoiceOver og Android TalkBack i oppdaterte versjoner av Chrome, Safari, Firefox og Edge. Kart åpnes kun ved klikk og har alltid skriftlig adresse.",
        "p2": "Tilgjengelighet gjelder også selve inngangen til klubber og takterrasser i Milano. Før du ankommer bekrefter concierge-teamet trinnfrie innganger, heiser som direkteheisen til 20. etasje på Voya Rooftop, tilpassede toaletter og reserverte sitteplasser.",
        "h3": "Personlig bistand på alle 22 partnerklubber",
        "bullets": [
          "Forhåndssjekk av ramper, heiser, terskelfrie dører og god bordplassering på samtlige 22 offisielle partnerklubber.",
          "Prioritert mottakelse ved inngangen med vertinne slik at gjester med bevegelses- eller sansebehov slipper kø."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Tilbakemelding, direkte brukerstøtte og håndhevingsprosedyre",
        "p1": "Opplever du en digital barriere på nightlifemilan.com, trenger du informasjon i et alternativt format eller ønsker du trinnfri adkomst på en klubb i Milano, skriv til concierge@nightlifemilan.com eller på WhatsApp +39 351 912 7047 med nettadresse og enhet.",
        "p2": "Vi bekrefter henvendelsen innen 48 timer og leverer en konkret løsning innen 5 virkedager uten pristillegg.",
        "h3": "Offisiell klageinstans",
        "bullets": [
          "Dersom svaret innen 5 virkedager ikke er tilfredsstillende, kan du sende klage til AgID (Agenzia per l'Italia Digitale) etter italiensk lov 4/2004 og lovdekret 82/2022.",
          "Direkte kontakt 7 dager i uken: concierge@nightlifemilan.com og WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Tilgjengelighetsdesk & Trinnfri Klubbadkomst",
    "supportBoxBody": "Ta kontakt for å melde en barriere på nettsiden, be om alternativt format eller avtale trinnfri inngang og sittebord på Milanos klubber.",
    "emailCta": "Send e-post til concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "is": {
    "footerLabel": "Aðgengisyfirlýsing",
    "metaTitle": "Vefaðgengisyfirlýsing | Nightlife Milan",
    "metaDescription": "WCAG 2.1 AA aðgengisyfirlýsing Nightlife Milan: lyklaborðsstýring, birtuskil, skjálesarar og þrepalaus aðgangur að klúbbum í Mílanó.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Aðgengisyfirlýsing Nightlife Milan",
    "updatedLabel": "Tæknileg úttekt uppfærð 2. desember 2026 · Staðall EN 301 549 og WCAG 2.1 stig AA",
    "heroAlt": "Fjöltyngt concierge-teymi Nightlife Milan aðstoðar gesti við aðgengilegar borðabókanir og þrepalausan inngang í klúbba Mílanó",
    "lead": "Nightlife Milan leggur áherslu á að stafrænn vettvangur okkar, viðburðadagatal, hverfisleiðarvísar og VIP-borðabókanir nýtist öllum, óháð sjón-, heyrnar-, hreyfi- eða hugrænum áskorunum. Sérhvert sniðmát er hannað og prófað samkvæmt WCAG 2.1 stigi AA, evrópska staðlinum EN 301 549 og tilskipun (ESB) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Samræmisstaða og staðlar"
      },
      {
        "id": "acc-measures",
        "label": "Tæknilegar aðgengisráðstafanir"
      },
      {
        "id": "acc-compatibility",
        "label": "Samhæfni og þrepalaus klúbbaaðgangur"
      },
      {
        "id": "acc-feedback",
        "label": "Ábendingar, aðstoð og eftirlit"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Samræmisstaða og viðmiðunarstaðlar",
        "p1": "Þessi vefur uppfyllir að hluta WCAG 2.1 stig AA og EN 301 549 eingöngu vegna valkvæðra Google Maps korta frá þriðja aðila sem hlaðast aðeins eftir smell notanda og eru ávallt studd á sömu síðu með fullu textaheimilisfangi, neðanjarðarlestarstöðvum og skriflegum leiðbeiningum. Hver útgáfa fer í gegnum sjálfvirka skoðun og handvirkar prófanir með lyklaborði og skjálesara.",
        "p2": "Litakerfi okkar notar ljóst fílabeinslitað letur (#F6F1E7 og #EAE3D5) á dökkum grunni (#050505 og #0B0A09) og tryggir birtuskil yfir 4,5:1 í meginmáli og yfir 3:1 í gagnvirkum hnöppum á öllum 35 tungumálum, þar á meðal hægri-til-vinstri uppsetningu fyrir arabísku.",
        "h3": "Byggingarlegar tryggingar viðmóts",
        "bullets": [
          "Merkingarbær HTML5 svæði (header, nav, main, section, article, footer) og skýr stigveldi með einni H1 fyrirsögn á síðu.",
          "Full lyklaborðsvirkni með Tab, Shift+Tab, Enter, Escape og flýtileit Ctrl+K með sýnilegum fókushring (#25D366).",
          "Sveigjanleg umbrot allt að 200% textastækkun og á 320 CSS díla skjám án þess að efni skerist af eða lárétt skrun þurfi.",
          "Rétt lang- og dir-eigindi á öllum 35 tungumálaútgáfum ásamt efnisyfirliti með staðfestum tengjum."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Tæknilegar ráðstafanir og hjálpartækni",
        "p1": "Farsímavalmyndir, tungumálaval, leitargluggi og fréttabréfsform nota skýr ARIA-hlutverk, aria-expanded stöður og aria-live tilkynningar. Skrautþættir bera aria-hidden svo skjálesarar lesi aðeins gagnlegar upplýsingar um kvöldin og bókanir.",
        "p2": "Hreyfingar virða kerfisstillinguna prefers-reduced-motion: sjálfvirk myndaskipti efst stöðvast þegar minnkuð hreyfing er virk og hver lárétt hringekja býður upp á fyrri- og næsta-hnappa auk snertiskruns.",
        "h3": "Eyðublöð, myndir og snertifletir",
        "bullets": [
          "Hver innsláttarreitur hefur tengt merki, skýrar leiðbeiningar og textavilluboð án tímamarka.",
          "Klúbbamyndir og 4:5 viðburðaspjöld innihalda lýsandi alt-texta um staðinn, hverfi í Mílanó og yfirbragð kvöldsins.",
          "Að minnsta kosti 44x44 CSS díla snertifletir á farsímastiku, tungumálavali og beinum WhatsApp- og tölvupósttenglum.",
          "Engir kökugluggar sem loka skjánum, ekkert sjálfvirkt hljóð og engin blikk yfir þrisvar á sekúndu."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Vafrasamhæfni og þrepalaus aðgangur í klúbbum Mílanó",
        "p1": "Vefgáttin er prófuð með NVDA, Apple VoiceOver og Android TalkBack í nýjustu útgáfum Chrome, Safari, Firefox og Edge. Innfelld kort opnast aðeins að ósk gests ásamt skriflegu heimilisfangi.",
        "p2": "Aðgengi nær einnig til raunverulegrar komu í klúbba og þakbari Mílanó. Áður en þú mætir staðfestir concierge-teymið þrepalausa innganga, lyftur eins og beina lyftu upp á 20. hæð Voya Rooftop, aðgengileg salerni og VIP-borð með sætum.",
        "h3": "Persónuleg aðstoð í öllum 22 samstarfsklúbbum",
        "bullets": [
          "Staðfesting fyrir fram á skábrautum, lyftum, þröskuldslausum dyrum og þægilegri borðsetningu í öllum 22 samstarfsklúbbum.",
          "Forgangsmóttaka við dyr með gestgjafa án biðraðar fyrir gesti með hreyfi- eða skynjunarþarfir."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Ábendingar, bein aðstoð og framfylgdarferli",
        "p1": "Ef þú rekst á stafræna hindrun á nightlifemilan.com, þarft upplýsingar á öðru sniði eða vilt skipuleggja þrepalausan aðgang í klúbbi í Mílanó skaltu senda póst á concierge@nightlifemilan.com eða WhatsApp á +39 351 912 7047 og taka fram vefslóð og tæki.",
        "p2": "Við staðfestum móttöku innan 48 klukkustunda og veitum lausn innan 5 virkra daga án aukagjalds.",
        "h3": "Opinber kæruleið",
        "bullets": [
          "Ef svar innan 5 virkra daga er ófullnægjandi má beina erindi til AgID (Agenzia per l'Italia Digitale) samkvæmt ítölskum lögum 4/2004 og lagasetningarúrskurði 82/2022.",
          "Beint samband alla daga vikunnar: concierge@nightlifemilan.com og WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Aðgengisborð & Þrepalaus Klúbbaaðgangur",
    "supportBoxBody": "Hafðu samband til að tilkynna hindrun á vefnum, óska eftir öðru sniði eða bóka þrepalausan inngang og sæti í klúbbum Mílanó.",
    "emailCta": "Senda póst á concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "uk": {
    "footerLabel": "Заява про доступність",
    "metaTitle": "Заява про вебдоступність | Nightlife Milan",
    "metaDescription": "Заява про доступність WCAG 2.1 AA порталу Nightlife Milan: керування з клавіатури, контраст, екранні читачі та безбар’єрний вхід у клуби Мілана.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Заява про доступність Nightlife Milan",
    "updatedLabel": "Технічну перевірку оновлено 2 грудня 2026 р. · Стандарт EN 301 549 та WCAG 2.1 рівень AA",
    "heroAlt": "Багатомовна служба консьєржа Nightlife Milan допомагає гостям із доступним бронюванням столів і безбар’єрним входом до клубів Мілана",
    "lead": "Nightlife Milan дбає про те, щоб цифрова платформа, календар вечірок, путівники районами та сервіс бронювання VIP-столів були зручними для кожної людини, включно з користувачами з порушеннями зору, слуху, моторики чи сприйняття. Усі шаблони розробляються та перевіряються відповідно до настанов WCAG 2.1 рівня AA, європейського стандарту EN 301 549 і Директиви (ЄС) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Статус відповідності та стандарти"
      },
      {
        "id": "acc-measures",
        "label": "Технічні заходи доступності"
      },
      {
        "id": "acc-compatibility",
        "label": "Сумісність і безбар’єрний вхід у клуби"
      },
      {
        "id": "acc-feedback",
        "label": "Зворотний зв’язок, підтримка та нагляд"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Статус відповідності та застосовні стандарти",
        "p1": "Сайт nightlifemilan.com частково відповідає вимогам WCAG 2.1 рівня AA та стандарту EN 301 549 виключно через сторонні карти Google Maps, які завантажуються лише за свідомим запитом відвідувача і завжди доповнені на тій самій сторінці повною текстовою адресою, станціями метро та письмовим маршрутом. Кожне оновлення проходить автоматичні перевірки та ручне тестування з клавіатурою і програмою читання з екрана.",
        "p2": "Візуальна система поєднує світлий шрифт кольору слонової кістки (#F6F1E7 та #EAE3D5) із глибоким темним тлом (#050505 та #0B0A09), підтримуючи контрастність вище 4,5:1 для основного тексту та вище 3:1 для інтерактивних елементів у всіх 35 мовних версіях, включно з версткою справа наліво для арабської мови.",
        "h3": "Структурні гарантії інтерфейсу",
        "bullets": [
          "Семантична розмітка HTML5 (header, nav, main, section, article, footer) і чітка ієрархія з одним заголовком H1 на кожній сторінці.",
          "Повне керування з клавіатури клавішами Tab, Shift+Tab, Enter, Escape і швидкий пошук Ctrl+K з помітним контуром фокуса (#25D366).",
          "Гнучке перелаштування при збільшенні тексту до 200% та ширині екрана 320 CSS пікселів без обрізання рядків чи горизонтальної прокрутки.",
          "Точні атрибути lang і dir для всіх 35 мовних видань разом зі змістом і перевіреними внутрішніми якорями."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Технічні заходи та допоміжні технології",
        "p1": "Мобільні меню, перемикач мов, вікно пошуку та форма розсилки мають явні ролі ARIA, стани aria-expanded і сповіщення aria-live. Декоративні елементи приховані атрибутом aria-hidden, щоб екранні читачі озвучували лише корисну інформацію про події та бронювання.",
        "p2": "Анімації враховують системне налаштування prefers-reduced-motion: автоматична зміна кадрів у шапці зупиняється за увімкненого зменшення руху, а кожна горизонтальна карусель має кнопки назад і вперед окрім сенсорного гортання.",
        "h3": "Форми, зображення та сенсорні зони",
        "bullets": [
          "Кожне поле форми має програмно пов’язану мітку, зрозумілі підказки та текстові повідомлення про помилки без обмеження часу.",
          "Фотографії закладів і картки подій 4:5 містять описовий alt-текст із назвою клубу, районом Мілана та форматом вечора.",
          "Зони натискання щонайменше 44x44 CSS пікселів на мобільній панелі, у виборі мови та прямих кнопках WhatsApp і пошти.",
          "Відсутність блокувальних банерів cookie, автозапуску звуку та миготіння понад три спалахи на секунду."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Сумісність браузерів і безбар’єрний доступ до клубів Мілана",
        "p1": "Платформа тестується з NVDA, Apple VoiceOver та Android TalkBack в актуальних версіях Chrome, Safari, Firefox і Edge. Вбудовані карти відкриваються лише за кліком користувача за наявності письмової адреси.",
        "p2": "Доступність для нас охоплює і фізичний вхід до міланських клубів та панорамних терас. Перед вашим візитом консьєрж-служба узгоджує входи без сходинок, ліфти, зокрема прямий підйом на 20-й поверх Voya Rooftop, облаштовані вбиральні та сидячі VIP-столи.",
        "h3": "Індивідуальний супровід у 22 партнерських клубах",
        "bullets": [
          "Попереднє підтвердження пандусів, ліфтів, входів без порогів і зручного розташування столу в усіх 22 офіційних клубах-партнерах.",
          "Пріоритетна зустріч із хостес біля входу без очікування в черзі для гостей з особливими руховими чи сенсорними потребами."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Зворотний зв’язок, пряма підтримка та процедура розгляду звернень",
        "p1": "Якщо ви зіткнулися з цифровим бар’єром на сайті nightlifemilan.com, потребуєте інформації в альтернативному форматі або бажаєте узгодити вхід без сходинок до клубу в Мілані, напишіть на concierge@nightlifemilan.com чи у WhatsApp +39 351 912 7047, вказавши URL сторінки та ваш пристрій.",
        "p2": "Ми підтверджуємо отримання звернення протягом 48 годин і надаємо рішення або доступну альтернативу впродовж 5 робочих днів без жодних доплат.",
        "h3": "Офіційна процедура оскарження",
        "bullets": [
          "У разі незадовільної відповіді протягом 5 робочих днів ви можете звернутися до AgID (Agenzia per l'Italia Digitale) згідно із Законом Італії 4/2004 та Законодавчим декретом 82/2022.",
          "Прямий зв’язок щодня: concierge@nightlifemilan.com та WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Служба доступності та безбар’єрного входу в Мілані",
    "supportBoxBody": "Напишіть нам, щоб повідомити про перешкоду на сайті, замовити альтернативний формат або узгодити вхід без сходинок і сидячий стіл у клубах Мілана.",
    "emailCta": "Написати на concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "sq": {
    "footerLabel": "Deklarata e Aksesueshmërisë",
    "metaTitle": "Deklarata e Aksesueshmërisë Web | Nightlife Milan",
    "metaDescription": "Deklarata e aksesueshmërisë WCAG 2.1 AA e Nightlife Milan: navigim me tastierë, kontrast, lexues ekrani dhe hyrje pa shkallë në klubet e Milanos.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Deklarata e Aksesueshmërisë e Nightlife Milan",
    "updatedLabel": "Kontrolli teknik i përditësuar më 2 dhjetor 2026 · Standardi EN 301 549 dhe WCAG 2.1 Niveli AA",
    "heroAlt": "Ekipi shumëgjuhësh concierge i Nightlife Milan që ndihmon mysafirët me rezervime të aksesueshme dhe hyrje pa pengesa në klubet e Milanos",
    "lead": "Nightlife Milan angazhohet që platforma dixhitale, kalendari i mbrëmjeve, udhëzuesit e lagjeve dhe shërbimi i rezervimit të tavolinave VIP të jenë të përdorshme nga çdo person, përfshirë vizitorët me vështirësi në shikim, dëgjim, lëvizje ose përqendrim. Çdo faqe projektohet dhe testohet sipas udhëzimeve WCAG 2.1 Niveli AA, standardit evropian EN 301 549 dhe Direktivës (BE) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Statusi i Përputhshmërisë dhe Standardet"
      },
      {
        "id": "acc-measures",
        "label": "Masat Teknike të Aksesueshmërisë"
      },
      {
        "id": "acc-compatibility",
        "label": "Përputhshmëria dhe Hyrja në Klube"
      },
      {
        "id": "acc-feedback",
        "label": "Komente, Mbështetje dhe Mbikëqyrje"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Statusi i Përputhshmërisë dhe Standardet e Referencës",
        "p1": "Kjo faqe interneti është pjesërisht në përputhje me WCAG 2.1 Niveli AA dhe standardin EN 301 549 vetëm për shkak të hartave opsionale Google Maps nga palë të treta që ngarkohen me kërkesë të përdoruesit dhe shoqërohen gjithmonë në të njëjtën faqe me adresën e plotë me shkrim, stacionet e metrosë dhe udhëzimet e qarta. Çdo përditësim kalon kontrolle automatike dhe prova manuale me tastierë e lexues ekrani.",
        "p2": "Sistemi ynë vizual kombinon shkrimin e çelët ngjyrë fildishi (#F6F1E7 dhe #EAE3D5) me sfond të errët (#050505 dhe #0B0A09), duke ruajtur kontrast mbi 4,5:1 për tekstin dhe mbi 3:1 për butonat ndërveprues në të 35 gjuhët, përfshirë paraqitjen nga e djathta në të majtë për arabishten.",
        "h3": "Garancitë Strukturore të Ndërfaqes",
        "bullets": [
          "Seksione semantike HTML5 (header, nav, main, section, article, footer) dhe hierarki e qartë me vetëm një titull H1 për faqe.",
          "Përdorim i plotë me tastierë përmes Tab, Shift+Tab, Enter, Escape dhe kërkimit të shpejtë Ctrl+K me kornizë fokusi të dukshme (#25D366).",
          "Përshtatje e rrjedhshme deri në 200% zmadhim teksti dhe në ekrane 320 pikselë CSS pa prerje përmbajtjeje apo rrëshqitje horizontale.",
          "Atribute të sakta lang dhe dir në të 35 versionet gjuhësore dhe tryezë lënde me lidhje të brendshme të verifikuara."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Masat Teknike dhe Teknologjitë Ndihmëse",
        "p1": "Menytë celulare, zgjedhësi i gjuhës, dritarja e kërkimit dhe formulari i buletinit përfshijnë role të qarta ARIA, gjendje aria-expanded dhe njoftime aria-live. Elementet dekorative mbajnë aria-hidden që lexuesit e ekranit të lexojnë vetëm informacionet e dobishme për mbrëmjet dhe rezervimet.",
        "p2": "Animacionet respektojnë cilësimin e sistemit prefers-reduced-motion: ndërrimi automatik i fotove në krye ndalon menjëherë kur aktivizohet lëvizja e reduktuar dhe çdo karusel horizontal ofron butona para dhe pas krahas rrëshqitjes me prekje.",
        "h3": "Formularët, Imazhet dhe Zonat e Prekjes",
        "bullets": [
          "Çdo fushë formulari ka etiketë programatike, udhëzime të qarta dhe mesazhe gabimi me tekst pa kufizim kohor.",
          "Fotot e klubeve dhe kartat 4:5 përmbajnë tekst përshkrues alt mbi lokalin, lagjen në Milano dhe formatin e mbrëmjes.",
          "Sipërfaqe prekjeje të paktën 44x44 pikselë CSS në shiritin celular, zgjedhësit e gjuhës dhe butonat e drejtpërdrejtë WhatsApp dhe email.",
          "Pa dritare bllokuese cookies, pa audio automatike dhe pa efekte ndriçuese mbi tri herë në sekondë."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Përputhshmëria e Shfletuesve dhe Hyrja Pa Shkallë në Klubet e Milanos",
        "p1": "Portali testohet me NVDA, Apple VoiceOver dhe Android TalkBack në versionet aktuale të Chrome, Safari, Firefox dhe Edge. Hartat hapen vetëm me klikim të vizitorit dhe kanë gjithmonë adresë me shkrim.",
        "p2": "Aksesueshmëria për ne shtrihet edhe te hyrja fizike në klubet dhe tarracat e Milanos. Përpara mbërritjes suaj, ekipi ynë concierge konfirmon hyrjet pa shkallë, ashensorët direkt si ai i katit të 20-të në Voya Rooftop, tualetet e përshtatura dhe tavolinat VIP me ulëse.",
        "h3": "Asistencë e Dedikuar në 22 Klubet Partnere",
        "bullets": [
          "Verifikim paraprak i rampave, ashensorëve, dyerve pa prag dhe vendndodhjes së rehatshme të tavolinës në të 22 klubet zyrtare partnere.",
          "Pritje me përparësi në hyrje me hostess për të shmangur radhën për mysafirët me nevoja lëvizjeje ose shqisore."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Mekanizmi i Komenteve, Mbështetja Direkte dhe Procedura e Zbatimit",
        "p1": "Nëse hasni ndonjë pengesë dixhitale në nightlifemilan.com, keni nevojë për informacion në format alternativ ose dëshironi të organizoni hyrje pa shkallë në një klub të Milanos, shkruani në concierge@nightlifemilan.com ose në WhatsApp +39 351 912 7047 duke treguar URL-në e faqes dhe pajisjen tuaj.",
        "p2": "Konfirmojmë çdo kërkesë brenda 48 orëve dhe japim zgjidhje konkrete brenda 5 ditëve të punës pa kosto shtesë.",
        "h3": "Procedura Zyrtare e Ankimit",
        "bullets": [
          "Nëse përgjigjja brenda 5 ditëve të punës nuk është e kënaqshme, mund të dërgoni njoftim pranë AgID (Agenzia per l'Italia Digitale) sipas Ligjit italian 4/2004 dhe Dekretit Legjislativ 82/2022.",
          "Kontakte direkte 7 ditë në javë: concierge@nightlifemilan.com dhe WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Zyra e Aksesueshmërisë dhe Hyrjes Pa Pengesa",
    "supportBoxBody": "Na shkruani për të raportuar një pengesë në faqe, për të kërkuar format alternativ ose për të koordinuar hyrje pa shkallë dhe tavolinë në klubet e Milanos.",
    "emailCta": "Shkruani në concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "sr": {
    "footerLabel": "Izjava o pristupačnosti",
    "metaTitle": "Izjava o veb pristupačnosti | Nightlife Milan",
    "metaDescription": "WCAG 2.1 AA izjava o pristupačnosti portala Nightlife Milan: navigacija tastaturom, kontrast, čitači ekrana i ulaz bez stepenica u klubove u Milanu.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Izjava o pristupačnosti portala Nightlife Milan",
    "updatedLabel": "Tehnička provera ažurirana 2. decembra 2026. · Standard EN 301 549 i WCAG 2.1 nivo AA",
    "heroAlt": "Višejezični concierge tim Nightlife Milan pomaže gostima pri pristupačnim rezervacijama stolova i ulasku bez prepreka u klubove u Milanu",
    "lead": "Nightlife Milan posvećen je tome da digitalna platforma, kalendar žurki, vodiči kroz četvrti i usluga rezervacije VIP stolova budu upotrebljivi svim osobama, uključujući posetioce sa oštećenjem vida, sluha, kretanja ili pažnje. Svaki šablon razvijamo i proveravamo prema smernicama WCAG 2.1 nivoa AA, evropskom standardu EN 301 549 i Direktivi (EU) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Status usklađenosti i standardi"
      },
      {
        "id": "acc-measures",
        "label": "Tehničke mere pristupačnosti"
      },
      {
        "id": "acc-compatibility",
        "label": "Kompatibilnost i pristup klubovima"
      },
      {
        "id": "acc-feedback",
        "label": "Povratne informacije i nadzor"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Status usklađenosti i referentni standardi",
        "p1": "Sajt nightlifemilan.com delimično je usklađen sa smernicama WCAG 2.1 nivoa AA i standardom EN 301 549 isključivo zbog opcionih Google Maps mapa trećih strana koje se učitavaju tek nakon klika korisnika i uvek imaju punu tekstualnu adresu, metro stanice i pisana uputstva na istoj stranici. Svaka izmena prolazi automatske provere i ručno testiranje tastaturom i čitačem ekrana.",
        "p2": "Naš vizuelni sistem spaja svetlu tipografiju boje slonovače (#F6F1E7 i #EAE3D5) sa tamnim podlogama (#050505 i #0B0A09), održavajući odnos kontrasta iznad 4,5:1 za osnovni tekst i iznad 3:1 za interaktivne elemente u svih 35 jezičkih izdanja, uključujući prikaz zdesna nalevo za arapski jezik.",
        "h3": "Strukturne garancije interfejsa",
        "bullets": [
          "Semantičke HTML5 oblasti (header, nav, main, section, article, footer) i jasna hijerarhija sa jednim H1 naslovom po stranici.",
          "Potpuno upravljanje tastaturom pomoću Tab, Shift+Tab, Enter, Escape i prečice Ctrl+K uz vidljiv okvir fokusa (#25D366).",
          "Prilagodljiv prikaz do 200% uvećanja teksta i na ekranima širine 320 CSS piksela bez odsecanja sadržaja ili horizontalnog klizanja.",
          "Tačni atributi lang i dir u svih 35 jezika uz sadržaj stranice sa proverenim sidrima."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Tehničke mere i asistivne tehnologije",
        "p1": "Mobilni meniji, birač jezika, prozor za pretragu i formular za novosti sadrže jasne ARIA uloge, stanja aria-expanded i obaveštenja aria-live. Dekorativni detalji nose oznaku aria-hidden kako bi čitači ekrana čitali samo korisne podatke o događajima i rezervacijama.",
        "p2": "Animacije poštuju sistemsko podešavanje prefers-reduced-motion: automatska smena fotografija u zaglavlju zaustavlja se kada je uključeno smanjeno kretanje, dok svaki horizontalni karusel nudi dugmad nazad i napred pored pomeranja dodirom.",
        "h3": "Formulari, fotografije i dodirne površine",
        "bullets": [
          "Svako polje formulara ima programsku oznaku, jasna uputstva i tekstualne poruke o grešci bez vremenskog ograničenja.",
          "Fotografije klubova i 4:5 kartice događaja imaju opisne alt tekstove sa nazivom kluba, delom Milana i formatom večeri.",
          "Dodirne površine od najmanje 44x44 CSS piksela na mobilnoj traci, izboru jezika i direktnim WhatsApp i imejl dugmadima.",
          "Bez nametljivih prozora za kolačiće, bez automatskog zvuka i bez treperenja iznad tri puta u sekundi."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Kompatibilnost pregledača i ulaz bez stepenica u klubove",
        "p1": "Platforma se testira pomoću NVDA, Apple VoiceOver i Android TalkBack čitača na aktuelnim verzijama pregledača Chrome, Safari, Firefox i Edge. Ugrađene mape otvaraju se samo na zahtev posetioca uz pisanu adresu.",
        "p2": "Pristupačnost za nas obuhvata i fizički ulazak u milanske klubove i krovne barove. Pre vašeg dolaska concierge tim proverava ulaze bez stepenica, liftove poput direktnog lifta do 20. sprata kluba Voya Rooftop, prilagođene toalete i sedeće VIP stolove.",
        "h3": "Lična asistencija u 22 partnerska kluba",
        "bullets": [
          "Prethodna provera rampi, liftova, vrata bez praga i udobne pozicije stola u sva 22 zvanična partnerska kluba.",
          "Prioritetni doček sa hostesom na ulazu bez čekanja u redu za goste sa smanjenom pokretljivošću ili senzornim potrebama."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Povratne informacije, direktna podrška i postupak nadzora",
        "p1": "Ukoliko naiđete na digitalnu prepreku na sajtu nightlifemilan.com, želite informacije u alternativnom formatu ili planirate ulaz bez stepenica u klub u Milanu, pišite na concierge@nightlifemilan.com ili putem WhatsAppa na +39 351 912 7047 uz navođenje URL adrese i uređaja.",
        "p2": "Prijem potvrđujemo u roku od 48 sati i pružamo konkretno rešenje u roku od 5 radnih dana bez doplate.",
        "h3": "Zvanični postupak prigovora",
        "bullets": [
          "Ako odgovor u roku od 5 radnih dana nije zadovoljavajući, možete uputiti prijavu agenciji AgID (Agenzia per l'Italia Digitale) prema italijanskom Zakonu 4/2004 i Zakonodavnom dekretu 82/2022.",
          "Direktni kontakti svih 7 dana u nedelji: concierge@nightlifemilan.com i WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Podrška za pristupačnost i ulaz bez stepenica",
    "supportBoxBody": "Pišite nam radi prijave prepreke na sajtu, alternativnog formata ili organizacije ulaza bez stepenica i rezervisanog stola u klubovima Milana.",
    "emailCta": "Pišite na concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "bs": {
    "footerLabel": "Izjava o pristupačnosti",
    "metaTitle": "Izjava o web pristupačnosti | Nightlife Milan",
    "metaDescription": "WCAG 2.1 AA izjava o pristupačnosti portala Nightlife Milan: navigacija tastaturom, kontrast, čitači ekrana i ulaz bez stepenica u klubove u Milanu.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Izjava o pristupačnosti portala Nightlife Milan",
    "updatedLabel": "Tehnička provjera ažurirana 2. decembra 2026. · Standard EN 301 549 i WCAG 2.1 nivo AA",
    "heroAlt": "Višejezični concierge tim Nightlife Milan pomaže gostima pri pristupačnim rezervacijama stolova i ulasku bez prepreka u klubove u Milanu",
    "lead": "Nightlife Milan posvećen je tome da njegova digitalna platforma, kalendar događaja, vodiči kroz četvrti i usluga rezervacije VIP stolova budu upotrebljivi svim osobama, uključujući posjetioce sa poteškoćama vida, sluha, kretanja ili pažnje. Svaki šablon projektujemo i provjeravamo u skladu sa smjernicama WCAG 2.1 nivoa AA, evropskim standardom EN 301 549 i Direktivom (EU) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Status usklađenosti i standardi"
      },
      {
        "id": "acc-measures",
        "label": "Tehničke mjere pristupačnosti"
      },
      {
        "id": "acc-compatibility",
        "label": "Kompatibilnost i pristup klubovima"
      },
      {
        "id": "acc-feedback",
        "label": "Povratne informacije i nadzor"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Status usklađenosti i referentni standardi",
        "p1": "Stranica nightlifemilan.com djelimično je usklađena sa smjernicama WCAG 2.1 nivoa AA i standardom EN 301 549 isključivo zbog opcionih Google Maps mapa trećih strana koje se učitavaju tek na izričit zahtjev korisnika, uz koje se na istoj stranici uvijek nalaze pune tekstualne adrese, metro stanice i pisane upute. Svaka objava prolazi automatske provjere te ručna testiranja tastaturom i čitačem ekrana.",
        "p2": "Naš vizuelni sistem spaja svijetlu tipografiju boje slonovače (#F6F1E7 i #EAE3D5) sa tamnim podlogama (#050505 i #0B0A09), održavajući odnos kontrasta iznad 4,5:1 za osnovni tekst i iznad 3:1 za interaktivne komande u svih 35 jezičkih izdanja, uključujući prikaz zdesna nalijevo za arapski jezik.",
        "h3": "Strukturne garancije interfejsa",
        "bullets": [
          "Semantičke HTML5 sekcije (header, nav, main, section, article, footer) i jasna hijerarhija sa jednim H1 naslovom po stranici.",
          "Potpuno upravljanje tastaturom putem tipki Tab, Shift+Tab, Enter, Escape i prečice Ctrl+K uz vidljiv prsten fokusa (#25D366).",
          "Prilagodljiv prikaz do 200% uvećanja teksta i na ekranima širine 320 CSS piksela bez rezanja sadržaja ili horizontalnog klizanja.",
          "Tačni atributi lang i dir u svih 35 jezika uz sadržaj stranice sa provjerenim sidrima."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Tehničke mjere i asistivne tehnologije",
        "p1": "Mobilni meniji, birač jezika, prozor za pretragu i obrazac biltena koriste jasne ARIA uloge, stanja aria-expanded i obavještenja aria-live. Dekorativni detalji označeni su sa aria-hidden kako bi čitači ekrana čitali samo korisne informacije o večerima i rezervacijama.",
        "p2": "Animacije poštuju sistemsku postavku prefers-reduced-motion: automatska izmjena fotografija na vrhu zaustavlja se pri uključenom smanjenom kretanju, a svaki horizontalni karusel ima dugmad nazad i naprijed uz pomjeranje dodirom.",
        "h3": "Obrasci, fotografije i dodirne površine",
        "bullets": [
          "Svako polje obrasca ima programsku oznaku, jasne upute i tekstualne poruke o grešci bez vremenskog ograničenja.",
          "Fotografije klubova i 4:5 kartice događaja nose opisne alt tekstove o klubu, dijelu Milana i formatu večeri.",
          "Dodirne površine od najmanje 44x44 CSS piksela na mobilnoj traci, izboru jezika i direktnim WhatsApp i e-mail linkovima.",
          "Bez nametljivih prozora za kolačiće, bez automatskog zvuka i bez bljeskanja iznad tri puta u sekundi."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Kompatibilnost preglednika i ulaz bez stepenica u klubove",
        "p1": "Portal se ispituje uz NVDA, Apple VoiceOver i Android TalkBack u aktuelnim verzijama preglednika Chrome, Safari, Firefox i Edge. Ugrađene mape otvaraju se samo na klik posjetioca uz dostupnu pisanu adresu.",
        "p2": "Pristupačnost za nas uključuje i stvarni ulazak u milanske klubove i krovne terase. Prije vašeg dolaska concierge tim provjerava ulaze bez stepenica, liftove poput direktnog lifta do 20. sprata kluba Voya Rooftop, prilagođene toalete i sjedeće VIP stolove.",
        "h3": "Lična podrška u 22 partnerska kluba",
        "bullets": [
          "Prethodna provjera rampi, liftova, vrata bez praga i udobne pozicije stola u sva 22 zvanična partnerska kluba.",
          "Prioritetni doček sa hostesom na ulazu bez čekanja u redu za goste sa smanjenom pokretljivošću ili senzornim potrebama."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Povratne informacije, direktna pomoć i postupak nadzora",
        "p1": "Ako naiđete na digitalnu prepreku na stranici nightlifemilan.com, trebate informacije u alternativnom formatu ili želite dogovoriti ulaz bez stepenica u klub u Milanu, pišite na concierge@nightlifemilan.com ili putem WhatsAppa na +39 351 912 7047 uz navođenje URL adrese i uređaja.",
        "p2": "Prijem potvrđujemo u roku od 48 sati i pružamo konkretno rješenje u roku od 5 radnih dana bez doplate.",
        "h3": "Zvanični postupak prijave",
        "bullets": [
          "Ako odgovor u roku od 5 radnih dana nije zadovoljavajući, možete podnijeti prijavu agenciji AgID (Agenzia per l'Italia Digitale) prema italijanskom Zakonu 4/2004 i Zakonodavnoj uredbi 82/2022.",
          "Direktni kontakti svih 7 dana u sedmici: concierge@nightlifemilan.com i WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Podrška za pristupačnost i ulaz bez stepenica",
    "supportBoxBody": "Pišite nam radi prijave poteškoće na stranici, traženja alternativnog formata ili dogovora ulaza bez stepenica i rezervisanog stola u klubovima Milana.",
    "emailCta": "Pišite na concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  },
  "mk": {
    "footerLabel": "Изјава за пристапност",
    "metaTitle": "Изјава за веб-пристапност | Nightlife Milan",
    "metaDescription": "WCAG 2.1 AA изјава за пристапност на Nightlife Milan: навигација со тастатура, контраст, читачи на екран и влез без скали во клубовите во Милано.",
    "eyebrow": "WCAG 2.1 AA · EN 301 549",
    "h1": "Изјава за пристапност на Nightlife Milan",
    "updatedLabel": "Техничка проверка ажурирана на 2 декември 2026 г. · Стандард EN 301 549 и WCAG 2.1 ниво AA",
    "heroAlt": "Повеќејазичниот консиерж тим на Nightlife Milan им помага на гостите со пристапни резервации и влез без пречки во клубовите во Милано",
    "lead": "Nightlife Milan се обврзува неговата дигитална платформа, календарот на настани, водичите низ квартовите и резервацијата на VIP маси да бидат употребливи за секого, вклучувајќи лица со оштетен вид, слух, движење или восприемање. Секој шаблон се развива и проверува според насоките WCAG 2.1 ниво AA, европскиот стандард EN 301 549 и Директивата (ЕУ) 2019/882.",
    "toc": [
      {
        "id": "acc-conformance",
        "label": "Статус на усогласеност и стандарди"
      },
      {
        "id": "acc-measures",
        "label": "Технички мерки за пристапност"
      },
      {
        "id": "acc-compatibility",
        "label": "Компатибилност и влез во клубовите"
      },
      {
        "id": "acc-feedback",
        "label": "Повратни информации, поддршка и надзор"
      }
    ],
    "sections": [
      {
        "id": "acc-conformance",
        "h2": "1. Статус на усогласеност и референтни стандарди",
        "p1": "Веб-страницата nightlifemilan.com е делумно усогласена со WCAG 2.1 ниво AA и стандардот EN 301 549 единствено поради опционалните мапи на Google Maps од трети страни што се вчитуваат само по клик од корисникот и секогаш се придружени на истата страница со целосна текстуална адреса, метро станици и пишани насоки. Секое ажурирање минува низ автоматски проверки и рачни тестови со тастатура и читач на екран.",
        "p2": "Нашиот визуелен систем комбинира светол фонт во боја на слонова коска (#F6F1E7 и #EAE3D5) врз темна подлога (#050505 и #0B0A09), одржувајќи контраст над 4,5:1 за основен текст и над 3:1 за интерактивни контроли во сите 35 јазични изданија, вклучувајќи распоред од десно кон лево за арапски јазик.",
        "h3": "Структурни гаранции на интерфејсот",
        "bullets": [
          "Семантички HTML5 секции (header, nav, main, section, article, footer) и јасна хиерархија со еден наслов H1 на страница.",
          "Целосно управување со тастатура преку Tab, Shift+Tab, Enter, Escape и кратенка за пребарување Ctrl+K со видлива рамка на фокус (#25D366).",
          "Приспособлив приказ до 200% зголемување на текстот и на екрани од 320 CSS пиксели без отсекување на содржината или хоризонтално лизгање.",
          "Точни атрибути lang и dir во сите 35 јазици со кликлива содржина и проверени внатрешни сидра."
        ]
      },
      {
        "id": "acc-measures",
        "h2": "2. Технички мерки и помошни технологии",
        "p1": "Мобилните менија, избирачот на јазик, прозорецот за пребарување и формуларот за билтен содржат јасни ARIA улоги, состојби aria-expanded и известувања aria-live. Декоративните детали носат aria-hidden за читачите на екран да ги читаат само корисните информации за вечерите и резервациите.",
        "p2": "Анимациите го почитуваат системското поставување prefers-reduced-motion: автоматската смена на фотографии најгоре запира при вклучено намалено движење, а секој хоризонтален рингишпил нуди копчиња назад и напред покрај лизгањето на допир.",
        "h3": "Формулари, слики и површини за допир",
        "bullets": [
          "Секое поле во формулар има програмски поврзана ознака, јасни упатства и текстуални пораки за грешка без временско ограничување.",
          "Фотографиите на локалите и картичките 4:5 содржат описни alt текстови за клубот, квартот во Милано и форматот на вечерта.",
          "Површини за допир од најмалку 44x44 CSS пиксели во мобилната лента, изборот на јазик и директните копчиња за WhatsApp и е-пошта.",
          "Без наметливи прозорци за колачиња, без автоматски звук и без трепкање над три пати во секунда."
        ]
      },
      {
        "id": "acc-compatibility",
        "h2": "3. Компатибилност со прелистувачи и влез без скали во клубовите",
        "p1": "Платформата се тестира со NVDA, Apple VoiceOver и Android TalkBack на актуелни верзии на Chrome, Safari, Firefox и Edge. Вградените мапи се отвораат само по барање на посетителот со достапна пишана адреса.",
        "p2": "Пристапноста за нас опфаќа и физички влез во миланските клубови и кровни тераси. Пред вашето пристигнување консиерж тимот ги проверува влезовите без скали, лифтовите како директниот лифт до 20-тиот кат на Voya Rooftop, приспособените тоалети и седечките VIP маси.",
        "h3": "Лична поддршка во сите 22 партнерски клубови",
        "bullets": [
          "Претходна проверка на рампи, лифтови, врати без праг и удобна позиција на масата во сите 22 официјални партнерски клубови.",
          "Приоритетен пречек со хостеса на влезот без чекање во ред за гости со намалена подвижност или сензорни потреби."
        ]
      },
      {
        "id": "acc-feedback",
        "h2": "4. Повратни информации, директна помош и постапка за надзор",
        "p1": "Доколку наидете на дигитална пречка на nightlifemilan.com, ви требаат информации во алтернативен формат или сакате да организирате влез без скали во клуб во Милано, пишете на concierge@nightlifemilan.com или преку WhatsApp на +39 351 912 7047 со наведување на URL адресата и уредот.",
        "p2": "Приемот го потврдуваме во рок од 48 часа и обезбедуваме конкретно решение во рок од 5 работни дена без доплата.",
        "h3": "Официјална постапка за приговор",
        "bullets": [
          "Ако одговорот во рок од 5 работни дена не е задоволителен, можете да поднесете пријава до агенцијата AgID (Agenzia per l'Italia Digitale) според италијанскиот Закон 4/2004 и Законодавниот декрет 82/2022.",
          "Директни контакти 7 дена во неделата: concierge@nightlifemilan.com и WhatsApp +39 351 912 7047."
        ]
      }
    ],
    "supportBoxTitle": "Канцеларија за пристапност и влез без скали",
    "supportBoxBody": "Пишете ни за пријава на пречка на сајтот, барање алтернативен формат или договор за влез без скали и резервирана маса во клубовите на Милано.",
    "emailCta": "Пишете на concierge@nightlifemilan.com",
    "whatsappCta": "WhatsApp +39 351 912 7047"
  }
};

export function getAccessibilityStatement35(locale: string): AccessibilityStatementDoc {
  const code = (getLocaleDef(locale)?.code || DEFAULT_LOCALE) as LocaleCode;
  return ACCESSIBILITY_STATEMENT_35[code] || ACCESSIBILITY_STATEMENT_35.en;
}
