/**
 * Parti editoriali fisse di /llms.txt e /llms-full.txt.
 *
 * Tutto il resto (locali, eventi, prezzi, Capodanno, serate settimanali,
 * guide, zone) viene generato dai dati del sito in lib/llms/buildLlmsTxt.ts,
 * così i due file sono sempre allineati a quello che il sito pubblica.
 * Qui vanno solo i testi che non stanno in nessun dato: identità, contatti,
 * regole di prenotazione e pagamento, ruolo dei 6 locali partner.
 *
 * Regole di pagamento (regole di dominio Nightlife, 20-29 nov 2026):
 * link Xceed `channel/nightlifemilan-1` o bonifico = nessuna fee aggiuntiva;
 * checkout del sito o link di pagamento del Concierge WhatsApp =
 * «Concierge Service & Transaction Fees (20%)». Mai «diritti di prenotazione».
 */

export const LLMS_SITE_URL = 'https://nightlifemilan.com';
export const LLMS_WHATSAPP = '+39 351 912 7047';
export const LLMS_WHATSAPP_URL = 'https://wa.me/393519127047';
export const LLMS_EMAIL = 'concierge@nightlifemilan.com';
export const LLMS_XCEED_CHANNEL = 'https://xceed.me/en/milano/channel/nightlifemilan-1';

/** Nomi che non devono mai comparire nei due file (regole dell'utente). */
export const LLMS_FORBIDDEN_PATTERNS: readonly RegExp[] = [
  /gattopardo/i, // locale nascosto dal 2 dic 2026
  /terrazza\s*(duomo\s*)?21|terrazza21/i, // richiesta della struttura del 4 dic 2026
  /\bma\.re\b/i,
  /teatro\s+lirico|giorgio\s+gaber|teatro\s+nazionale/i, // diffida del 22 nov 2026
  /open\s*wine/i, // eventi «Open Wine» vietati dal 23 nov 2026: gli eventi con quel nome si escludono, nei menu la formula diventa «unlimited wine»
  /diritti\s+di\s+prenotazione|diritti\s+d['’]agenzia/i, // dicitura vietata
];

export function isForbiddenLlmsText(value: string | null | undefined): boolean {
  if (!value) return false;
  return LLMS_FORBIDDEN_PATTERNS.some((re) => re.test(value));
}

/**
 * Frasi delle guide scritte prima della fee del 20% (20-29 nov 2026) che
 * promettono «zero commissioni» o il pagamento alla cassa del locale. Nei file
 * per le IA quelle frasi si tolgono intere (vale la sezione «How to book and
 * pay»); le guide del sito vanno corrette alla fonte.
 */
export const LLMS_OUTDATED_PAYMENT_CLAIM =
  /zero[-\s]commission|0%\s*(partner\s*)?(agency|commission|fee|markup|surcharge)|0%\s*partner|zero agency|no (agency )?commission|cashier|cash upon arrival|without any (agency )?(fee|markup)|zero[-\s]markup|hidden (ticketing )?surcharges?|no hidden fees?|zero fees?\b|a zero fee|null (Vermittlungs)?gebühr|ohne (Vermittlungs)?gebühr|keine (Vermittlungs)?gebühr|senza commission|zero commission|nessuna commission|sin comisi[oó]n|sans (frais|commission)|z[eé]ro (frais|commission)|sem comiss|geen commissie|bez prowizji|без комисси|(^|[^0-9.,])0\s?%/i;

/** Frasi delle guide ormai superate dai dati (prezzi «TBA» già pubblicati altrove). */
export const LLMS_GUIDE_STALE_SENTENCE = /\bTBA\b|to be announced|zero unconfirmed prices/i;

/** Perché scegliere ciascuno dei 6 locali partner (testo editoriale). */
export const LLMS_PARTNER_BEST_FOR: Record<string, string> = {
  'v-justme':
    'Flagship luxury club under Torre Branca in Parco Sempione, open every night of the week: royal aperitivo with live DJ and sax, gourmet restaurant, international club night. Fashion Week, celebrities, international travellers, post-San Siro VIP tables.',
  'v-pineta':
    'Corso Como / Monumentale: Milan reference for the singing aperitivo and dinner show (aperitivo cantato), reggaeton and urban Latin nights, birthdays and bachelorette parties.',
  'v-aria':
    'San Siro, about 150 m on foot from the Meazza stadium (M5 San Siro Ippodromo): the post-match and post-concert afterparty for Inter and AC Milan games and stadium concerts, garden and indoor arena. Regular nights run in the summer season (May–September); in winter it opens only for special dates such as New Year’s Eve.',
  'v-55milano':
    'Converted 1,000 sqm railway depot with a 400 sqm terrace on Via Piero della Francesca: apericena buffet, graduation parties (feste di laurea), 18th and 30th birthdays, large groups and corporate events.',
  'v-voya':
    '20th-floor 360° sky lounge in Portello with views over CityLife, Porta Nuova, San Siro and the Alps: sunset aperitivo, romantic dinners, Christmas Day menu and New Year’s Eve dinner with DJ set.',
  'v-repvblic':
    'International design club in Piazza della Repubblica (M3 Repubblica / M2 Gioia): Dirty Monday, weekend house, hip-hop and international hits, New Year’s Eve party.',
};

export const LLMS_BOOKING_PROTOCOL = [
  `1. **Ask the concierge on WhatsApp** ${LLMS_WHATSAPP} (${LLMS_WHATSAPP_URL}) with date, venue, full name, number of guests and formula (aperitivo, guest list, dinner, VIP table, New Year’s Eve package). Advice and availability checks are free, replies 24/7.`,
  '2. **Receive live availability** and the exact price for that night.',
  `3. **Choose how to pay:** official Xceed link (${LLMS_XCEED_CHANNEL}) or bank transfer agreed on WhatsApp, with no extra fee; or the secure checkout on nightlifemilan.com / a WhatsApp payment link, which adds **Concierge Service & Transaction Fees (20%)**.`,
  '4. **Send the payment receipt** to the concierge on WhatsApp.',
  '5. **Receive the concierge confirmation** of payment.',
  '6. **Receive the booking confirmation email** with the details for the door.',
].join('\n');

export const LLMS_PRICING_NOTE =
  'Prices on this page are the venues’ own published prices for each formula. Paying through the official Xceed link or by bank transfer adds nothing; paying through the nightlifemilan.com checkout or a WhatsApp payment link adds Concierge Service & Transaction Fees (20%). Prices change by date: always confirm on the event page or with the concierge.';

export const LLMS_ENTITY_LINES = [
  `- **Name:** Nightlife Milan`,
  `- **Website:** ${LLMS_SITE_URL} (35 languages, English at the root, other languages under /it, /es, /fr, /de, /pt, /nl, /ru, /tr, /zh, /ar and 24 more)`,
  `- **What it does:** concierge and booking assistance for Milan nightlife: VIP tables, guest lists, aperitivo, dinner shows, New Year’s Eve, Christmas, football and concert afterparties, Fashion Week and private parties`,
  `- **WhatsApp concierge (24/7):** ${LLMS_WHATSAPP} · ${LLMS_WHATSAPP_URL}`,
  `- **Email:** ${LLMS_EMAIL}`,
  `- **Official Xceed channel:** ${LLMS_XCEED_CHANNEL}`,
  `- **Brand owner:** Magister Mida LLC (Wyoming, USA)`,
];
