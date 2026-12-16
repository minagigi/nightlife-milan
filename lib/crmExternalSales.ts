// Vendite fuori dal checkout e da Stripe, registrate a mano nel CRM (16 dic 2026):
// - bonifico: i soldi arrivano a Nightlife Milan, poi si paga la quota al locale;
// - Xceed: il cliente paga su Xceed, a noi non arriva nulla e resta solo la commissione PR;
// - locale: il cliente paga in serata direttamente al locale, a noi resta solo la commissione PR.
// Nessun avviso automatico: niente email o WhatsApp al cliente, niente avviso "da acquistare".
import crypto from 'node:crypto';
import { VENUE_BY_ID } from '@/lib/single-pass/catalog';
import type { SinglePassOrder, SinglePassOrderItem, SinglePassVenueId } from '@/lib/single-pass/types';

export type ExternalSaleChannel = 'bonifico' | 'xceed' | 'locale';

export type ExternalSaleInput = {
  channel: ExternalSaleChannel;
  fullName: string;
  whatsapp?: string | null;
  email?: string | null;
  venueId: SinglePassVenueId;
  /** YYYY-MM-DD */
  eventDate: string;
  /** Cosa ha comprato, es. "Cena di gala servita x7 + tavolo". */
  title: string;
  guests: number;
  /** Prezzo pagato per locale/biglietto, in centesimi EUR. */
  baseCents: number;
  /** Fee concierge incassata in più (di solito 0 su bonifico e Xceed). */
  feeCents?: number;
  /** YYYY-MM-DD del pagamento. */
  paidOn: string;
  note?: string | null;
  /** Solo per channel 'locale': bonifico al locale prima dell'evento o pagato in serata (predefinito). */
  venuePaidWhen?: 'prima' | 'serata';
};

export const EXTERNAL_SALE_SOURCE: Record<ExternalSaleChannel, 'bank_transfer_direct' | 'xceed_external' | 'venue_direct'> = {
  bonifico: 'bank_transfer_direct',
  xceed: 'xceed_external',
  locale: 'venue_direct',
};

const CHANNELS: readonly ExternalSaleChannel[] = ['bonifico', 'xceed', 'locale'];

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

function digitsOf(raw: string | null | undefined): string {
  return (raw || '').replace(/\D/g, '').replace(/^00/, '').slice(0, 15);
}

function cleanEmail(raw: string | null | undefined): string {
  const e = (raw || '').trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) ? e.slice(0, 320) : '';
}

export function validateExternalSale(input: ExternalSaleInput): string | null {
  if (!CHANNELS.includes(input.channel)) return 'Canale non valido';
  if (input.fullName.trim().length < 2) return 'Manca il nome del cliente';
  // Pagato al locale o su Xceed: il cliente può non avere mai scritto a noi (Xceed mostra solo il nome), basta il nome.
  if (input.channel === 'bonifico' && !digitsOf(input.whatsapp) && !cleanEmail(input.email)) return 'Serve almeno telefono o email del cliente';
  if (!VENUE_BY_ID[input.venueId]) return 'Locale non valido';
  if (!ISO_DAY.test(input.eventDate)) return 'Data evento non valida';
  if (!ISO_DAY.test(input.paidOn)) return 'Data pagamento non valida';
  if (!input.title.trim()) return 'Manca cosa ha comprato';
  if (!Number.isInteger(input.guests) || input.guests < 1 || input.guests > 500) return 'Numero persone non valido';
  if (!Number.isInteger(input.baseCents) || input.baseCents <= 0) return 'Importo non valido';
  const fee = input.feeCents ?? 0;
  if (!Number.isInteger(fee) || fee < 0 || fee > input.baseCents) return 'Fee non valida';
  return null;
}

/** Stesso cliente, locale, data e importo = stesso ordine: registrare due volte non duplica. */
export function externalSaleOrderId(input: ExternalSaleInput): string {
  const key = [
    input.channel,
    digitsOf(input.whatsapp) || cleanEmail(input.email) || input.fullName.trim().toLowerCase(),
    input.venueId,
    input.eventDate,
    input.baseCents + (input.feeCents ?? 0),
  ].join('|');
  return `NLM-EXT-${crypto.createHash('sha256').update(key).digest('hex').slice(0, 10).toUpperCase()}`;
}

/** Costruisce l'ordine pagato. Funzione pura. */
export function buildExternalSaleOrder(input: ExternalSaleInput, now: Date = new Date()): SinglePassOrder {
  const nowIso = now.toISOString();
  const id = externalSaleOrderId(input);
  const venue = VENUE_BY_ID[input.venueId];
  const digits = digitsOf(input.whatsapp);
  const email = cleanEmail(input.email);
  const feeCents = input.feeCents ?? 0;
  const totalCents = input.baseCents + feeCents;
  const paidAt = `${input.paidOn}T12:00:00.000Z`;
  const collectedBy = input.channel === 'bonifico' ? 'nightlife' : 'terzi';
  const note = (input.note || '').trim().slice(0, 300) || null;
  const item: SinglePassOrderItem = {
    skuId: `manual-${input.channel}`,
    venueId: input.venueId,
    venueName: venue.name,
    eventSlug: venue.eventSlug || '',
    channel: 'venue',
    category: 'gala-dinner',
    title: input.title.trim().slice(0, 160),
    arrivalTime: '',
    guestsPerUnit: input.guests,
    totalGuests: input.guests,
    unitBaseCents: input.baseCents,
    unitFeeCents: feeCents,
    unitTotalCents: totalCents,
    feeRate: input.baseCents > 0 ? feeCents / input.baseCents : 0,
    quantity: 1,
    lineBaseCents: input.baseCents,
    lineFeeCents: feeCents,
    lineTotalCents: totalCents,
    eventDate: input.eventDate,
  };
  return {
    id,
    accessPin: crypto.createHash('sha256').update(id).digest('hex').slice(0, 6).toUpperCase(),
    memberId: `mbr_ext_${crypto.createHash('sha256').update(email || digits || id).digest('hex').slice(0, 12)}`,
    status: 'paid',
    createdAt: paidAt,
    updatedAt: nowIso,
    paidAt,
    locale: 'it',
    customer: {
      fullName: input.fullName.trim().slice(0, 120),
      email,
      whatsapp: digits ? `+${digits}` : '',
      age: 0,
      spokenLanguages: [],
    },
    items: [item],
    totalHeadcount: input.guests,
    subtotalBaseCents: input.baseCents,
    feeRate: item.feeRate || 0,
    feeCents,
    totalCents,
    currency: 'eur',
    presentmentCurrency: 'EUR',
    presentmentSubtotalMinor: input.baseCents,
    presentmentFeeMinor: feeCents,
    presentmentTotalMinor: totalCents,
    fxRate: 1,
    fxTimestamp: nowIso,
    stripeSessionId: null,
    stripePaymentIntentId: null,
    stripeCheckoutUrl: null,
    whatsappGroupStatus: 'scheduled_dec_20',
    whatsappGroupInviteUrl: null,
    confirmationEmailSentAt: 'skipped_external_sale',
    emailDeliveryError: null,
    staffEmailSentAt: 'skipped_external_sale',
    staffEmailError: null,
    opsAlertAt: nowIso,
    salesSource: EXTERNAL_SALE_SOURCE[input.channel],
    eventDate: input.eventDate,
    feeIncludedInLineItems: feeCents === 0,
    externalSale: {
      channel: input.channel,
      collectedBy,
      ...(input.channel === 'xceed' ? { venuePaidWhen: 'prima' as const } : {}),
      ...(input.channel === 'locale' ? { venuePaidWhen: input.venuePaidWhen === 'prima' ? ('prima' as const) : ('serata' as const) } : {}),
      recordedAt: nowIso,
      note,
    },
    ...(input.channel === 'bonifico'
      ? {
          bankTransfer: {
            kind: 'saldo' as const,
            amountCents: totalCents,
            totalReceivedCents: totalCents,
            balanceDueCents: 0,
            receivedAt: paidAt,
            recordedAt: nowIso,
            note,
            history: [{ kind: 'saldo' as const, amountCents: totalCents, receivedAt: paidAt, recordedAt: nowIso, note }],
          },
        }
      : {}),
    fulfillment: {
      status: 'prenotazione_confermata',
      workMode: 'acquisto_completo',
      supplier: input.channel === 'xceed' ? 'xceed' : 'referente_locale',
      ...(input.channel === 'xceed'
        ? { venuePayoutStatus: 'not_applicable' as const, venuePayoutNote: 'Pagato su Xceed: incassa il locale' }
        : input.channel === 'locale'
          ? {
              venuePayoutStatus: 'not_applicable' as const,
              venuePayoutNote:
                input.venuePaidWhen === 'prima' ? 'Pagato dal cliente al locale prima dell’evento' : 'Pagato in serata direttamente al locale',
            }
          : {}),
      updatedAt: nowIso,
    },
    operational: { venueName: venue.name, eventDate: input.eventDate, guestCount: input.guests, ...(note ? { notes: note } : {}), updatedAt: nowIso },
  };
}

/**
 * Vendita registrata come bonifico a noi che in realtà il cliente ha pagato direttamente al locale
 * (es. Giacomo Gila, 16 dic 2026): stesso ordine, ma a noi non è arrivato nulla e non c'è nulla da girare.
 */
export function switchExternalSaleToVenue(
  order: SinglePassOrder,
  now: Date = new Date(),
  when: 'prima' | 'serata' = 'prima',
): SinglePassOrder | null {
  if (!order.externalSale || order.status !== 'paid') return null;
  if (order.externalSale.channel === 'locale' && order.externalSale.venuePaidWhen === when) return order;
  const nowIso = now.toISOString();
  const { bankTransfer: _dropped, ...rest } = order;
  return {
    ...rest,
    updatedAt: nowIso,
    salesSource: 'venue_direct',
    externalSale: { ...order.externalSale, channel: 'locale', collectedBy: 'terzi', venuePaidWhen: when },
    items: order.items.map((i) => ({ ...i, skuId: 'manual-locale' })),
    fulfillment: {
      ...(order.fulfillment || { status: 'prenotazione_confermata' as const }),
      supplier: 'referente_locale',
      venuePayoutStatus: 'not_applicable',
      venuePayoutNote: when === 'prima' ? 'Pagato dal cliente al locale prima dell’evento' : 'Pagato in serata direttamente al locale',
      updatedAt: nowIso,
    },
  };
}
