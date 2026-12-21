import { CAPODANNO_EVENTS } from '@/lib/capodannoEvents';
import { capodannoEventPath } from '@/lib/capodanno/routes';
import {
  isSoldOutPricesVisibleNye,
  isSoldOutSinglePassVenue,
  isWhatsAppOnlyReopenedNye,
} from '@/lib/capodanno/soldOutPricesVisibleNye';
import { isDirectPrSaleCapodannoVenue } from '@/lib/crmPrCommissions';
import {
  VENUE_BY_ID,
  getOfficialVenueSkus,
  getSkuFeeRate,
  getVenueIdByEventSlug,
  isCheckoutItemAllowed,
  resolveCatalogSku,
} from '@/lib/single-pass/catalog';
import type { VoiceCard, VoiceLang } from '@/lib/voice/config';

// Luis è il concierge delle feste: teatri e spettacoli a posto numerato restano fuori.
const NOT_FOR_ALEX_RE = /teatr|scala|zelig|ortodosso|orthodox/i;
const FULL_DETAIL_COUNT = 6;

const euro = (cents: number) => (cents % 100 ? (cents / 100).toFixed(2) : String(cents / 100));
const short = (text: string, max: number) => (text.length <= max ? text : `${text.slice(0, max).replace(/\s+\S*$/, '')}…`);

export type VoiceCatalog = { cards: VoiceCard[]; text: string };

const NYE_NIGHT_CUTOFF_MS = Date.parse('2027-01-01T12:00:00+01:00');

/** Serate di Capodanno che si comprano davvero adesso, coi prezzi del checkout. */
export function buildVoiceNyeCatalog(lang: VoiceLang, nowMs = Date.now()): VoiceCatalog {
  if (nowMs >= NYE_NIGHT_CUTOFF_MS) return { cards: [], text: '' };
  const it = lang === 'it';
  const cards: VoiceCard[] = [];
  const lines: string[] = [];
  const addresses = new Set<string>();

  for (const event of CAPODANNO_EVENTS) {
    if (NOT_FOR_ALEX_RE.test(event.slug)) continue;
    if (
      event.closedForNye ||
      event.soldOutForNye ||
      isSoldOutPricesVisibleNye(event.slug) ||
      isWhatsAppOnlyReopenedNye(event.slug)
    ) {
      continue;
    }
    if (Date.parse(event.endISO) <= nowMs) continue;
    const venueId = getVenueIdByEventSlug(event.slug);
    if (
      !venueId ||
      isSoldOutSinglePassVenue(venueId) ||
      !isCheckoutItemAllowed({ venueId }, 'venue').ok ||
      !isDirectPrSaleCapodannoVenue(venueId, event.venueName, event.slug)
    ) {
      continue;
    }

    // Lo stesso locale può avere più pagine con nomi diversi: a voce se ne propone una.
    if (addresses.has(event.address)) continue;
    addresses.add(event.address);

    const venue = VENUE_BY_ID[venueId];
    const offers = getOfficialVenueSkus(venueId)
      .map((sku) => resolveCatalogSku(sku.id, nowMs))
      .filter(
        (sku): sku is NonNullable<typeof sku> =>
          Boolean(sku && sku.basePriceCents > 0 && isCheckoutItemAllowed(sku, 'venue').ok),
      );
    if (!offers.length) continue;

    const full = cards.length < FULL_DETAIL_COUNT;
    const adult = offers.filter((sku) => !/bambin|kids|child|supplement|opzione/i.test(`${sku.id} ${sku.titleIt}`));
    const from = Math.min(...(adult.length ? adult : offers).map((sku) => sku.basePriceCents)) / 100;
    const fee = Math.round(getSkuFeeRate(offers[0]) * 100);
    const firstWord = event.venueName.split(' ')[0].toLowerCase();
    const formulas = offers.slice(0, full ? 9 : 3).map((sku) => {
      const raw = it ? sku.titleIt : sku.titleEn;
      // Il nome del locale davanti alla formula è già all'inizio della riga.
      const title = raw.toLowerCase().startsWith(firstWord) ? raw.replace(/^[^·]{2,45} · (?=.{6})/, '') : raw;
      const unit = sku.guestsPerUnit === 1 ? (it ? 'a persona' : 'per person') : it ? 'in tutto' : 'in total';
      // L'id tra graffe serve a crea_pagamento: Luis non lo pronuncia.
      return `${short(title, full ? 90 : 60)} {${sku.id}} = ${euro(sku.basePriceCents)} € ${unit}`;
    });

    lines.push(
      [
        `[${event.slug}] ${event.venueName}`,
        full ? event.address : event.address.replace(/,\s*\d{5}.*$/, ''),
        `${it ? 'orari' : 'hours'} ${event.hours}`,
        `${it ? 'pubblico tipico' : 'typical crowd'} ${venue.recommendedMinAge}-${venue.recommendedMaxAge}`,
        short(it ? venue.musicIt : venue.musicEn, full ? 140 : 70),
        ...(full ? [short(it ? event.descriptionIt : event.descriptionEn, 260), `dress code: ${it ? event.dressCodeIt : event.dressCodeEn}`] : []),
        `${it ? 'formule' : 'options'}: ${formulas.join('; ')}`,
        `fee ${fee}%`,
      ].join(' | '),
    );
    cards.push({
      slug: event.slug,
      name: event.venueName,
      from,
      fee,
      image: event.image,
      href: `${capodannoEventPath(event.slug, lang)}?utm_content=chiamata-luis`,
    });
  }
  return { cards, text: lines.join('\n') };
}
