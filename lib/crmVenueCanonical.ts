// Nome unico del locale per il CRM (15 dic 2026).
// Gli ordini concierge e Stripe hanno il locale scritto a mano ("SUPER G CORTINA", "SUPER G FALORIA CORTINA",
// "PHILIPP'S", "Grand Gala Gold package"...). Qui ogni riga d'ordine viene ricondotta a una sola voce per locale,
// così contabilità, filtri e ordini divisi per locale non si spezzano. Modulo puro, senza I/O.
import { VENUE_BY_ID } from '@/lib/single-pass/catalog';
import type { OrderOperationalOverrides, SinglePassVenueId } from '@/lib/single-pass/types';

export type CanonicalVenue = { key: string; name: string };

type VenueRule = { key: string; name: string; match: RegExp };

// Le regole più specifiche stanno prima. La chiave è l'id del catalogo quando esiste, così i vecchi link ?venue=<id> funzionano ancora.
const VENUE_RULES: readonly VenueRule[] = [
  { key: 'super-g-cervinia', name: 'Super G Cervinia', match: /cervinia/ },
  { key: 'super-g-courmayeur', name: 'Super G Courmayeur', match: /courmayeur/ },
  { key: 'super-g-campiglio', name: 'Super G Campiglio', match: /campiglio/ },
  { key: 'zangola-club', name: 'Zangola Club (Super G)', match: /zangola/ },
  { key: 'super-g-cortina', name: 'Super G Cortina (Faloria)', match: /faloria|super\s*-?g\b.*cortina|cortina.*super\s*-?g\b/ },
  { key: 'philipps-milano', name: "Philipp's Milano", match: /philipp|plein/ },
  { key: 'voya', name: 'Voya Rooftop', match: /\bvoya\b/ },
  // MA.RE è il 5° piano di Terrazza Duomo 21 (stesse SKU terrazza21-f5-mare nel catalogo).
  { key: 'terrazza-duomo-21', name: 'Terrazza Duomo 21', match: /terrazza\s*(duomo\s*)?21|duomo\s*21|\bma\.?\s?re\b/ },
  { key: 'terrazza-gallia', name: 'Terrazza Gallia', match: /gallia/ },
  { key: 'carlsberg-ol', name: 'Carlsberg Øl Milano', match: /carlsberg/ },
  { key: 'bobino', name: 'Bobino Milano', match: /bobino/ },
  { key: 'the-dome', name: 'The Dome Milano', match: /\bthe\s*dome\b/ },
  { key: 'the-club', name: 'The Club Milano', match: /\bthe\s*club\b/ },
  { key: 'il-marchese', name: 'Il Marchese', match: /\bmarchese\b/ },
  { key: 'dazi', name: 'Dazi Milano', match: /\bdazi\b/ },
  { key: 'repvblic', name: 'Repvblic Milano', match: /rep[vu]blic/ },
  { key: 'radio-rooftop', name: 'Radio Rooftop Milano', match: /radio\s*rooftop/ },
  { key: 'black-hole', name: 'Black Hole Milano', match: /black\s*hole/ },
  { key: 'barchetta-como', name: 'Hotel Barchetta Excelsior Como', match: /barchetta/ },
  { key: 'justme-garda', name: 'Just Me Garda', match: /just\s*-?me.*garda/ },
  { key: 'justme', name: 'Just Me Milano', match: /just\s*-?me/ },
  { key: 'money-club', name: 'Money Club', match: /money\s*club/ },
  { key: 'pineta', name: 'Pineta Milano', match: /\bpineta\b/ },
];

const RULE_BY_KEY = new Map(VENUE_RULES.map((r) => [r.key, r]));

// Varianti del catalogo che per i pagamenti sono lo stesso locale.
const CATALOG_ID_ALIASES: Record<string, string> = {
  'voya-christmas': 'voya',
};

export const UNKNOWN_VENUE: CanonicalVenue = { key: 'da-definire', name: 'Locale da definire' };

function fold(text: string | undefined | null): string {
  return (text || '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[’`´]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function ruleFor(text: string | undefined | null): CanonicalVenue | null {
  const t = fold(text);
  if (!t) return null;
  const rule = VENUE_RULES.find((r) => r.match.test(t));
  return rule ? { key: rule.key, name: rule.name } : null;
}

function catalogVenue(venueId: string | undefined): CanonicalVenue | null {
  if (!venueId || venueId === 'club-event') return null;
  const id = CATALOG_ID_ALIASES[venueId] || venueId;
  const rule = RULE_BY_KEY.get(id);
  if (rule) return { key: rule.key, name: rule.name };
  const spec = VENUE_BY_ID[id as SinglePassVenueId];
  return { key: id, name: spec?.name || id };
}

function slug(text: string): string {
  return fold(text).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
}

function titleCase(text: string): string {
  const t = text.trim().replace(/\s+/g, ' ');
  if (t !== t.toUpperCase()) return t;
  return t.toLowerCase().replace(/(^|[\s'·(-])(\p{L})/gu, (_m, p: string, c: string) => p + c.toUpperCase());
}

export type VenueResolvableItem = {
  venueId?: string;
  venueName?: string;
  title?: string;
  addedFromPath?: string;
};

/** Locale unico di una riga, oppure null se dalla riga sola non si capisce. */
export function canonicalVenueForItemStrict(
  item: VenueResolvableItem,
  operational?: Pick<OrderOperationalOverrides, 'venueName' | 'eventName'> | null,
): CanonicalVenue | null {
  return (
    ruleFor(operational?.venueName) ||
    catalogVenue(item.venueId) ||
    ruleFor(item.venueName) ||
    ruleFor(item.title) ||
    ruleFor(operational?.eventName) ||
    ruleFor(item.addedFromPath)
  );
}

function fallbackFromName(
  item: VenueResolvableItem,
  operational?: Pick<OrderOperationalOverrides, 'venueName' | 'eventName'> | null,
): CanonicalVenue {
  const raw = (operational?.venueName || item.venueName || '').trim();
  if (!raw) return UNKNOWN_VENUE;
  const s = slug(raw);
  return s ? { key: `nome-${s}`, name: titleCase(raw) } : UNKNOWN_VENUE;
}

/**
 * Locale unico per ogni riga di un ordine o carrello. Una riga che da sola non dice il locale
 * (es. "Bottle of Wine · served after midnight") prende quello delle altre righe dello stesso ordine.
 */
export function canonicalVenuesForItems(
  items: readonly VenueResolvableItem[],
  operational?: Pick<OrderOperationalOverrides, 'venueName' | 'eventName'> | null,
): CanonicalVenue[] {
  const strict = items.map((it) => canonicalVenueForItemStrict(it, operational));
  const firstKnown = strict.find((v): v is CanonicalVenue => v !== null) || null;
  return items.map((it, i) => strict[i] || firstKnown || fallbackFromName(it, operational));
}

/** Locale unico quando un ordine non ha righe. */
export function canonicalVenueForOrderWithoutItems(
  operational?: Pick<OrderOperationalOverrides, 'venueName' | 'eventName'> | null,
): CanonicalVenue {
  return ruleFor(operational?.venueName) || ruleFor(operational?.eventName) || fallbackFromName({}, operational);
}
