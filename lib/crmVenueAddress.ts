// Risoluzione deterministica di nome e indirizzo civico della location per le conferme CRM (email e WhatsApp).
// Fonte primaria: VENUE_BY_ID (lib/single-pass/catalog.ts), con arricchimento curato per i punti d'imbarco
// delle funivie in quota e fallback su allVenuesIncludingTemporarilyHidden e otherVenues.json. Modulo puro.
import {
  UNKNOWN_VENUE,
  canonicalVenueForOrderWithoutItems,
  canonicalVenuesForItems,
} from '@/lib/crmVenueCanonical';
import otherVenues from '@/lib/llms/otherVenues.json';
import { VENUE_BY_ID } from '@/lib/single-pass/catalog';
import type { SinglePassOrder, SinglePassVenueId } from '@/lib/single-pass/types';
import { allVenuesIncludingTemporarilyHidden } from '@/lib/venuesData';

const PLACEHOLDER_CATALOG_ADDRESSES = new Set(['milano centro', 'milano, italia', 'milano']);

/** Alias bidirezionali tra chiavi canoniche CRM (lib/crmVenueCanonical.ts) e SinglePassVenueId (catalog.ts). */
const CANONICAL_TO_CATALOG_IDS: Record<string, readonly string[]> = {
  'zangola-club': ['zangola-campiglio'],
  'il-marchese': ['il-marchese-milano'],
  'money-club': ['money-club-milano'],
  'super-g-courmayeur': ['super-g-courmayeur', 'the-box-courmayeur'],
  voya: ['voya', 'voya-christmas'],
};

/**
 * Indirizzi arricchiti con il punto esatto di partenza degli impianti di risalita per i rifugi in quota
 * o per location frequenti nel Concierge non presenti con civico completo nel catalogo Single Pass.
 */
const CURATED_ADDRESS_OVERRIDES: Record<string, string> = {
  'super-g-cortina':
    'Rifugio Faloria, Località Monte Faloria, 32043 Cortina d’Ampezzo (BL) · Funivia Faloria: Via Ria de Zeto 10, Cortina d’Ampezzo',
  'super-g-courmayeur':
    'Località Plan Chécrouit, 11013 Courmayeur (AO) · Funivia Courmayeur: Strada Regionale 47, Courmayeur',
  'the-box-courmayeur':
    'Località Plan Chécrouit, 11013 Courmayeur (AO) · Funivia Courmayeur: Strada Regionale 47, Courmayeur',
  'super-g-cervinia': 'Località Cretaz (Partenza Funivia Cretaz), 11021 Breuil-Cervinia (AO)',
  '55-milano': 'Via Piero della Francesca 55, 20154 Milano',
  'terrazza-duomo-21': 'Piazza del Duomo 21, 20121 Milano',
  'terrazza-gallia': 'Piazza Duca d’Aosta 9 (Excelsior Hotel Gallia), 20124 Milano',
  'tocqueville-13': 'Via Alessio di Tocqueville 13, 20154 Milano',
  'mib-milano': 'Via Gaetano Negri 10 (Piazza Affari), 20123 Milano',
  'magazzini-generali': 'Via Pietrasanta 16, 20141 Milano',
  'tom-milano': 'Via Molino delle Armi 16, 20123 Milano',
  'pelledoca-milano': 'Viale Enrico Forlanini 121, 20134 Milano',
  '11-clubroom': 'Via Alessio di Tocqueville 11, 20154 Milano',
  'hollywood-milano': 'Corso Como 15, 20154 Milano',
  'loolapaloosa-milano': 'Corso Como 15, 20154 Milano',
  'gattopardo-milano': 'Via Piero della Francesca 47 / Via Borgognone, Milano',
};

/** Nomi puliti per il cliente dove la sigla interna o di montagna guadagna chiarezza. */
const CURATED_DISPLAY_NAMES: Record<string, string> = {
  'super-g-cortina': 'Super G · Rifugio Faloria, Cortina d’Ampezzo',
  'super-g-courmayeur': 'Super G · Plan Chécrouit, Courmayeur',
  'super-g-cervinia': 'Super G · Breuil-Cervinia',
  'super-g-campiglio': 'Super G · Madonna di Campiglio',
  'zangola-club': 'Zangola Club · Madonna di Campiglio',
  '55-milano': '55 Milano',
};

function foldText(raw: string | null | undefined): string {
  return (raw || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function isPlaceholderAddress(addr: string | null | undefined): boolean {
  const clean = (addr || '').trim().toLowerCase();
  return !clean || PLACEHOLDER_CATALOG_ADDRESSES.has(clean);
}

function lookupCatalogAddress(canonicalKey: string, explicitVenueId?: string): string {
  if (CURATED_ADDRESS_OVERRIDES[canonicalKey]) return CURATED_ADDRESS_OVERRIDES[canonicalKey];
  if (explicitVenueId && CURATED_ADDRESS_OVERRIDES[explicitVenueId]) {
    return CURATED_ADDRESS_OVERRIDES[explicitVenueId];
  }
  const candidates: string[] = [
    ...(explicitVenueId ? [explicitVenueId] : []),
    canonicalKey,
    ...(CANONICAL_TO_CATALOG_IDS[canonicalKey] || []),
  ];
  for (const id of candidates) {
    const spec = VENUE_BY_ID[id as SinglePassVenueId];
    if (spec?.address && !isPlaceholderAddress(spec.address)) {
      return spec.address.trim();
    }
  }
  return '';
}

function lookupVenuesDataAddress(nameHint: string, canonicalKey: string): string {
  const foldedHint = foldText(nameHint);
  const foldedKey = foldText(canonicalKey.replace(/^nome-/, ''));
  for (const v of allVenuesIncludingTemporarilyHidden) {
    const enName = foldText(v.localizedContent?.name?.en);
    const itName = foldText(v.localizedContent?.name?.it);
    const slugIt = foldText(v.slugs?.it);
    if (
      (foldedHint && (enName === foldedHint || itName === foldedHint || slugIt === foldedHint)) ||
      (foldedKey && (enName === foldedKey || itName === foldedKey || slugIt === foldedKey))
    ) {
      const street = (v.address?.streetAddress || '').trim();
      const postal = (v.address?.postalCode || '').trim();
      const city = (v.address?.addressLocality || '').trim();
      const tail = [postal, city].filter(Boolean).join(' ');
      const full = [street, tail].filter(Boolean).join(', ');
      if (full && !isPlaceholderAddress(full)) return full;
    }
  }
  const list = otherVenues as Array<{ name?: string; address?: string; city?: string }>;
  for (const ov of list) {
    const ovName = foldText(ov.name);
    if (!ovName) continue;
    if ((foldedHint && ovName === foldedHint) || (foldedKey && ovName === foldedKey)) {
      const addr = (ov.address || '').trim();
      if (addr && !isPlaceholderAddress(addr)) return addr;
    }
  }
  return '';
}

function isAllCapsRawString(text: string): boolean {
  const letters = text.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ]/g, '');
  return letters.length >= 4 && letters === letters.toUpperCase();
}

/** Nome pulito della location da mostrare al cliente in email, WhatsApp e anteprima CRM. */
export function resolveOrderVenueDisplayName(order: SinglePassOrder | null): string {
  if (!order) return '';
  const opVenue = (order.operational?.venueName || '').trim();
  const itemVenue = (order.items[0]?.venueName || '').trim();
  const canonicals =
    order.items.length > 0
      ? canonicalVenuesForItems(order.items, order.operational)
      : [canonicalVenueForOrderWithoutItems(order.operational)];
  const primary = canonicals[0] || UNKNOWN_VENUE;

  // Se lo staff ha scritto un nome personalizzato (non tutto maiuscolo grezzo uguale alla location canonica), lo rispettiamo.
  if (opVenue && opVenue !== itemVenue && !isAllCapsRawString(opVenue)) {
    return opVenue;
  }

  if (CURATED_DISPLAY_NAMES[primary.key]) {
    return CURATED_DISPLAY_NAMES[primary.key];
  }

  const catalogCandidates = [
    ...(order.items[0]?.venueId ? [order.items[0].venueId] : []),
    primary.key,
    ...(CANONICAL_TO_CATALOG_IDS[primary.key] || []),
  ];
  for (const id of catalogCandidates) {
    if (id === 'club-event') continue;
    const spec = VENUE_BY_ID[id as SinglePassVenueId];
    if (spec?.name) return spec.name;
  }

  if (primary.key !== UNKNOWN_VENUE.key && !primary.key.startsWith('nome-')) {
    return primary.name;
  }

  const raw = opVenue || itemVenue;
  if (!raw) return '';
  if (isAllCapsRawString(raw)) {
    return primary.name !== UNKNOWN_VENUE.name ? primary.name : raw;
  }
  return raw;
}

/** Indirizzo civico completo (con eventuale punto d'imbarco impianti) per tutte le location dell'ordine. */
export function resolveOrderVenueAddress(order: SinglePassOrder | null): string {
  if (!order) return '';
  const manualOverride = (order.operational?.venueAddress || '').trim();
  if (manualOverride) return manualOverride;

  const addresses: string[] = [];
  const pushUnique = (addr: string) => {
    const clean = addr.trim();
    if (clean && !addresses.includes(clean)) addresses.push(clean);
  };

  if (order.items.length > 0) {
    const canonicals = canonicalVenuesForItems(order.items, order.operational);
    for (let i = 0; i < order.items.length; i += 1) {
      const item = order.items[i];
      const canonical = canonicals[i] || UNKNOWN_VENUE;
      const fromCatalog = lookupCatalogAddress(canonical.key, item.venueId);
      if (fromCatalog) {
        pushUnique(fromCatalog);
        continue;
      }
      const fromFallback = lookupVenuesDataAddress(
        order.operational?.venueName || item.venueName || canonical.name,
        canonical.key,
      );
      if (fromFallback) pushUnique(fromFallback);
    }
  } else {
    const canonical = canonicalVenueForOrderWithoutItems(order.operational);
    const fromCatalog = lookupCatalogAddress(canonical.key);
    if (fromCatalog) pushUnique(fromCatalog);
    else {
      const fromFallback = lookupVenuesDataAddress(
        order.operational?.venueName || canonical.name,
        canonical.key,
      );
      if (fromFallback) pushUnique(fromFallback);
    }
  }

  return addresses.join(' · ');
}
