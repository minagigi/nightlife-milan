/**
 * Feed prodotti per Google Merchant Center (18 dic 2026, richiesta di Luigi:
 * «realizzare il feed dei prodotti da dare al gmc con un link diretto che sia
 * autoaggiornato», «fai il prezzo completo di fee»).
 *
 * Fonte unica: il catalogo Single Pass (`lib/single-pass/catalog.ts`) e gli
 * eventi Capodanno (`lib/capodannoEvents.ts`). Nessun dato copiato: prezzi a
 * data, fine vendita, locali nascosti, sold out e acquisto online spento si
 * leggono dagli stessi elenchi che usa la scheda evento, quindi il feed cambia
 * da solo a ogni modifica del listino.
 *
 * Prezzo = prezzo del pacchetto + fee del locale (come al checkout, canale
 * «venue»), IVA inclusa, in EUR. Link e testi in italiano (paese di vendita IT).
 */
import { CAPODANNO_EVENTS, type CapodannoEventItem, type CapodannoMusicTag } from '@/lib/capodannoEvents';
import { capodannoEventPath } from '@/lib/capodanno/routes';
import {
  isSoldOutPricesVisibleNye,
  isSoldOutSinglePassVenue,
  isWhatsAppOnlyReopenedNye,
} from '@/lib/capodanno/soldOutPricesVisibleNye';
import {
  DISABLED_DIRECT_CHECKOUT_VENUE_IDS,
  VENUE_BY_ID,
  computeSinglePassPrice,
  getSkuFeeRate,
  getSkusForVenue,
  getVenueIdByEventSlug,
  isCheckoutItemAllowed,
} from '@/lib/single-pass/catalog';
import type { SinglePassPackageCategory, SinglePassSku } from '@/lib/single-pass/types';
import { isTemporarilyHiddenSinglePassVenueId } from '@/lib/temporarilyHiddenVenues';

export type MerchantFeedItem = {
  id: string;
  title: string;
  description: string;
  link: string;
  imageLink: string;
  availability: 'in_stock' | 'out_of_stock';
  priceCents: number;
  expirationDate: string | null;
  productType: string;
  genre: string;
  venueId: string;
  category: SinglePassPackageCategory;
  eventSlug: string;
  /** Più offerte della stessa serata: Meta le tratta come varianti. */
  itemGroupId?: string;
};

const BRAND = 'Nightlife Milan';
const MUSIC_GENRE: Record<CapodannoMusicTag, { it: string; en: string }> = {
  'commerciale-house': { it: 'Commerciale, house e dance', en: 'Commercial, house & dance' },
  'cena-cantata-live': { it: 'Musica dal vivo, cena cantata e revival', en: 'Live music, sing-along dinner show & revival' },
  'techno-elettronica': { it: 'Techno e musica elettronica', en: 'Techno & electronic music' },
  'latino-urban': { it: 'Latino, reggaeton e urban', en: 'Latin, reggaeton & urban' },
  'rock-indie-90s': { it: 'Rock, indie e anni 90', en: 'Rock, indie & 90s' },
  'swing-jazz-classica': { it: 'Jazz, swing e classica', en: 'Jazz, swing & classical' },
};

const GOOGLE_PRODUCT_CATEGORY = 'Arts & Entertainment > Event Tickets';

/** Lingue del feed: italiano per l'Italia, inglese per gli altri paesi europei (19 dic 2026). */
export type MerchantFeedLang = 'it' | 'en';

const CATEGORY_LABEL_EN: Record<SinglePassPackageCategory, string> = {
  'all-night-combo': 'Full night package',
  'vip-table-share': 'VIP table seat',
  'gala-dinner': 'Gala dinner',
  'royal-buffet': 'Buffet dinner',
  'club-entry': 'Entry',
  'vip-table-full': 'VIP table',
  'holiday-special': 'Holiday special',
};

const CATEGORY_LABEL_IT: Record<SinglePassPackageCategory, string> = {
  'all-night-combo': 'Pacchetto serata completa',
  'vip-table-share': 'Posto a tavolo VIP',
  'gala-dinner': 'Cenone di gala',
  'royal-buffet': 'Cena a buffet',
  'club-entry': 'Ingresso',
  'vip-table-full': 'Tavolo VIP',
  'holiday-special': 'Speciale festività',
};

export function getMerchantFeedBaseUrl(): string {
  return (process.env.APP_URL || 'https://nightlifemilan.com').replace(/\/+$/, '');
}

function absoluteUrl(baseUrl: string, src: string): string {
  if (!src) return '';
  if (/^https?:\/\//i.test(src)) return src;
  return `${baseUrl}${src.startsWith('/') ? '' : '/'}${src}`;
}

function cleanText(value: string): string {
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/[*_#`]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Google Shopping: niente testo promozionale nel titolo/descrizione ("50% Off", "-30%", "sconto")
// e, nel feed internazionale (EN, 100 paesi), niente marchi o nomi di alcolici: in vari paesi
// i prodotti che li citano vengono limitati per la norma «Bevande alcoliche».
function stripPromo(value: string): string {
  return value
    .replace(/\(\s*[^()]*?(?:\d+\s?%\s*(?:off|sconto|discount)|sconto|discount)[^()]*\)/gi, '')
    .replace(/[-–]?\s?\d+\s?%\s*(?:off|di sconto|sconto|discount)\b/gi, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([,.;:)])/g, '$1')
    .trim();
}

const ALCOHOL_BRANDS =
  /\b(?:Grey Goose|Gin Mare|Mo[eë]t(?:\s*&\s*Chandon)?(?:\s+(?:Brut|Imp[ée]rial|Ros[ée]))?|Dom P[ée]rignon|Belvedere|Veuve Clicquot|Ruinart|C[iî]roc|Absolut|Hendrick['’]?s|Bombay(?: Sapphire)?|Tanqueray|Jack Daniel['’]?s|Johnnie Walker|Bacardi|Ketel One|Cristal|Krug|Bollinger|Armand de Brignac|Ace of Spades|Ferrari Brut|Ca' del Bosco|Berlucchi|Aperol|Campari|Jägermeister|Jagermeister|Don Julio|Clase Azul|Patr[oó]n|Hennessy|Brut)\b/gi;
const ALCOHOL_WORDS =
  /\b(?:champagne|prosecco|spumante|sparkling wine|wines?|vodka|gin|rum|whiske?y|tequila|beers?|liquors?|spirits|cocktails?|open bar|mixers?)\b/gi;

function stripAlcohol(value: string): string {
  return value
    .replace(/\s*\b(?:with\s+)?(?:(?:verified|official)\s+)*bottle (?:list|menu)\s*\([^()]*\)/gi, '')
    .replace(ALCOHOL_BRANDS, '')
    .replace(/\b\d+[.,]\d+\s?L\b/gi, '')
    .replace(/\bmidnight toast\b/gi, 'midnight countdown')
    .replace(/\btoast\b/gi, 'celebration')
    .replace(/\b(?:champagne|prosecco|spumante|vodka|gin|rum)\s+(table|bottles?|area|lounge|tower|package|service|quota|experience)\b/gi, 'Premium $1')
    .replace(ALCOHOL_WORDS, 'drink')
    .replace(/\bdrink(s)?(?:\s*(?:[/&,+]|and|or)\s*drinks?)+/gi, 'drink$1')
    .replace(/\(\s*(?:[/·,]\s*)+/g, '(')
    .replace(/\s*(?:[/·,]\s*)+\)/g, ')')
    .replace(/\s*\/\s*(?=[/·)])/g, '')
    .replace(/\(\s*(?:[,/·]|\bor\b|\band\b|\s)*\)/gi, '')
    .replace(/,\s*(?=[,)])/g, '')
    .replace(/\(\s*(?:[,/·]\s*)?€?\s?\d[\d.,]*\s?€?(?:\s*[,/·]\s*(?:€?\s?\d[\d.,]*\s?€?)?)+\s*\)/g, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([,.;:)])/g, '$1')
    .trim();
}

function safeText(value: string, lang: MerchantFeedLang): string {
  const promoFree = stripPromo(value);
  return lang === 'en' ? stripAlcohol(promoFree) : promoFree;
}

function clip(value: string, max: number): string {
  if (value.length <= max) return value;
  const cut = value.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

function eventEndMs(ev: CapodannoEventItem): number {
  const end = Date.parse(ev.endISO || '');
  if (Number.isFinite(end)) return end;
  const start = Date.parse(ev.startISO || '');
  return Number.isFinite(start) ? start + 12 * 3600 * 1000 : Number.NaN;
}

function buildTitle(sku: SinglePassSku, ev: CapodannoEventItem, lang: MerchantFeedLang): string {
  // Prima cosa si compra e dove: «Capodanno 2027 · <locale> – <pacchetto>».
  // Se il pacchetto porta già il nome del locale non lo si ripete.
  const venue = cleanText(ev.venueName);
  const skuTitle = cleanText(lang === 'en' ? sku.titleEn || sku.titleIt : sku.titleIt);
  const nye = lang === 'en' ? "New Year's Eve 2027" : 'Capodanno 2027';
  const venueKey = venue.toLowerCase().split(/[(·,–-]/)[0].trim().split(/\s+/).slice(0, 2).join(' ');
  const hasVenue = venueKey.length > 2 && skuTitle.toLowerCase().includes(venueKey);
  return clip(hasVenue ? `${nye} – ${skuTitle}` : `${nye} ${venue} – ${skuTitle}`, 150);
}

function buildDescription(
  sku: SinglePassSku,
  ev: CapodannoEventItem,
  feeRate: number,
  lang: MerchantFeedLang,
): string {
  const fee = Math.round(feeRate * 100);
  if (lang === 'en') {
    const en = [
      cleanText(sku.descriptionEn || sku.descriptionIt),
      `Music genre: ${MUSIC_GENRE[ev.musicTag]?.en || 'DJ set & party'}.`,
      `${cleanText(ev.titleEn || ev.titleIt)} – ${cleanText(ev.venueName)}, ${cleanText(ev.address)}. Hours: ${cleanText(ev.hours)}.`,
      sku.arrivalTime ? `Arrival: ${cleanText(sku.arrivalTime)}.` : '',
      sku.guestsPerUnit > 1 ? `Price covers ${sku.guestsPerUnit} guests.` : 'Price per person.',
      `Price includes the Nightlife Milan service fee (${fee}%).`,
      cleanText(ev.descriptionEn || ev.descriptionIt),
    ].filter(Boolean);
    return clip(en.join(' '), 5000);
  }
  const parts = [
    cleanText(sku.descriptionIt),
    `Genere musicale: ${MUSIC_GENRE[ev.musicTag]?.it || 'DJ set e festa'}.`,
    `${cleanText(ev.titleIt)} – ${cleanText(ev.venueName)}, ${cleanText(ev.address)}. Orario: ${cleanText(ev.hours)}.`,
    sku.arrivalTime ? `Arrivo: ${cleanText(sku.arrivalTime)}.` : '',
    sku.guestsPerUnit > 1 ? `Il prezzo vale per ${sku.guestsPerUnit} persone.` : 'Il prezzo è a persona.',
    `Prezzo comprensivo della fee di servizio Nightlife Milan (${fee}%).`,
    cleanText(ev.descriptionIt),
  ].filter(Boolean);
  return clip(parts.join(' '), 5000);
}

/**
 * Prodotti in vendita online in questo momento. Una riga per pacchetto (SKU):
 * uno SKU che compare in più schede evento esce una volta sola, con la prima scheda.
 */
export function buildMerchantFeedItems(nowMs = Date.now(), lang: MerchantFeedLang = 'it'): MerchantFeedItem[] {
  const baseUrl = getMerchantFeedBaseUrl();
  const seen = new Set<string>();
  const items: MerchantFeedItem[] = [];

  for (const ev of CAPODANNO_EVENTS) {
    if (ev.closedForNye || ev.soldOutForNye) continue;
    const endMs = eventEndMs(ev);
    if (Number.isFinite(endMs) && nowMs >= endMs) continue;

    const venueId = getVenueIdByEventSlug(ev.slug);
    if (!venueId) continue;
    if (isTemporarilyHiddenSinglePassVenueId(venueId)) continue;
    if (DISABLED_DIRECT_CHECKOUT_VENUE_IDS.has(venueId)) continue;

    if (isWhatsAppOnlyReopenedNye(ev.slug) || isSoldOutSinglePassVenue(venueId)) continue;
    const soldOut = isSoldOutPricesVisibleNye(ev.slug);
    const link = `${baseUrl}${capodannoEventPath(ev.slug, lang)}`;
    const imageLink = absoluteUrl(baseUrl, ev.image || VENUE_BY_ID[venueId]?.posterSrc || '');
    if (!imageLink) continue;

    for (const sku of getSkusForVenue(venueId, nowMs)) {
      if (!isCheckoutItemAllowed(sku, 'venue').ok) continue;
      if (seen.has(sku.id)) continue;
      const basePriceCents = sku.basePriceCents;
      if (!Number.isFinite(basePriceCents) || basePriceCents <= 0) continue;
      const feeRate = getSkuFeeRate(sku, 'venue');
      const { unitTotalCents } = computeSinglePassPrice(basePriceCents, 1, feeRate);

      const saleEndMs = sku.saleEndsISO ? Date.parse(sku.saleEndsISO) : Number.NaN;
      const expiryMs = [saleEndMs, endMs].filter(Number.isFinite).reduce(
        (min, v) => Math.min(min, v),
        Number.POSITIVE_INFINITY,
      );

      seen.add(sku.id);
      items.push({
        id: clip(sku.id, 50),
        title: clip(safeText(buildTitle(sku, ev, lang), lang), 150),
        description: clip(safeText(buildDescription(sku, ev, feeRate, lang), lang), 5000),
        link,
        imageLink,
        availability: soldOut ? 'out_of_stock' : 'in_stock',
        priceCents: unitTotalCents,
        expirationDate: Number.isFinite(expiryMs) ? new Date(expiryMs).toISOString() : null,
        productType:
          lang === 'en'
            ? `New Year's Eve 2027 > ${cleanText(ev.city || 'Milan')} > ${CATEGORY_LABEL_EN[sku.category] || 'Package'}`
            : `Capodanno 2027 > ${cleanText(ev.city || 'Milano')} > ${CATEGORY_LABEL_IT[sku.category] || 'Pacchetto'}`,
        genre: (lang === 'en' ? MUSIC_GENRE[ev.musicTag]?.en : MUSIC_GENRE[ev.musicTag]?.it) || '',
        venueId,
        category: sku.category,
        eventSlug: ev.slug,
      });
    }
  }

  return items;
}

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
    // Caratteri di controllo non ammessi in XML 1.0.
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
}

function formatPrice(cents: number): string {
  return `${(cents / 100).toFixed(2)} EUR`;
}

export function renderMerchantFeedXml(
  items: readonly MerchantFeedItem[],
  nowMs = Date.now(),
  lang: MerchantFeedLang = 'it',
  channelName?: string,
): string {
  const baseUrl = getMerchantFeedBaseUrl();
  const rows = items.map((item) => {
    const fields: Array<[string, string]> = [
      ['g:id', item.id],
      ['g:title', item.title],
      ['g:description', item.description],
      ['g:link', item.link],
      ['g:image_link', item.imageLink],
      ['g:availability', item.availability],
      ['g:price', formatPrice(item.priceCents)],
      ['g:condition', 'new'],
      ['g:brand', BRAND],
      ['g:identifier_exists', 'no'],
      ['g:google_product_category', GOOGLE_PRODUCT_CATEGORY],
      ['g:product_type', item.productType],
      ['g:custom_label_0', item.venueId],
      ['g:custom_label_1', item.category],
      ['g:custom_label_2', item.eventSlug],
    ];
    if (item.itemGroupId) fields.push(['g:item_group_id', item.itemGroupId]);
    if (item.expirationDate) fields.push(['g:expiration_date', item.expirationDate]);
    const body = fields.map(([tag, value]) => `      <${tag}>${xmlEscape(value)}</${tag}>`).join('\n');
    const detail = item.genre
      ? [
          '      <g:product_detail>',
          `        <g:section_name>${lang === 'en' ? 'Event' : 'Evento'}</g:section_name>`,
          `        <g:attribute_name>${lang === 'en' ? 'Genre' : 'Genere'}</g:attribute_name>`,
          `        <g:attribute_value>${xmlEscape(item.genre)}</g:attribute_value>`,
          '      </g:product_detail>',
        ].join('\n') + '\n'
      : '';
    const shipping = [
      '      <g:shipping>',
      '        <g:service>Digital delivery</g:service>',
      '        <g:price>0.00 EUR</g:price>',
      '      </g:shipping>',
    ].join('\n');
    return `    <item>\n${body}\n${detail}${shipping}\n    </item>`;
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">',
    '  <channel>',
    `    <title>${xmlEscape(`${BRAND} – ${channelName || (lang === 'en' ? "New Year's Eve 2027" : 'Capodanno 2027')}`)}</title>`,
    `    <link>${xmlEscape(baseUrl)}</link>`,
    `    <description>${xmlEscape(`Feed prodotti ${BRAND}, generato il ${new Date(nowMs).toISOString()}`)}</description>`,
    ...rows,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}
