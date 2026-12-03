import type { OctoberEventRecord } from '@/lib/october-events/types';

/**
 * Regola dell'utente (3 dic 2026): «non vendiamo biglietti per gli eventi di
 * serate regolari, non incassiamo noi. Prenotiamo tavoli ed ingressi ... Questo
 * per eventi regolari, che non siano capodanno o eventi speciali. Non toccare il
 * capodanno.»
 *
 * Ordine fisso: prima Capodanno (resta com'è), poi gli eventi speciali (restano
 * come sono), tutto il resto è una serata regolare. Nel dubbio è regolare: non si
 * incassa.
 */
export type NightKind = 'capodanno' | 'special' | 'regular';

export type NightInput = Readonly<{
  texts: ReadonlyArray<string | null | undefined>;
  startISO?: string | null;
  venueId?: string | null;
}>;

/** Minuscole, senza accenti né apostrofi, separatori ridotti a uno spazio. */
export function normalizeNightText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/['’‘`´]/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/ {2,}/g, ' ');
}

const CAPODANNO_RE =
  /\b(capodanno|nye|new years? eve|new year s eve|nochevieja|reveillon|silvester|silvestro|ortodosso|orthodox new year|veglione)\b/;

const SPECIAL_RE =
  /\b(natale|natalizi[ao]|natalizie|xmas|christmas|immacolata|(sant|san|s) ambrogio|(sant|san|s) ambr[oeu]{2,4}s|halloween|thanksgiving|epifania|epiphany|befana|san valentino|valentines?( s)? day|carnevale|carnival|ferragosto|santo stefano|st stephen s day|boxing day|new year s day|new years day|pasqua|pasquetta|easter|live in concert|keinemusik)\b/;

/** Locali alpini di stagione: programma invernale a date, non serate fisse di città. */
export const ALPINE_SEASON_VENUE_IDS: ReadonlySet<string> = new Set([
  'v-the-box-courmayeur',
  'v-super-g-cortina',
  'v-super-g-campiglio',
  'v-zangola-campiglio',
  'v-meraviglioso-cortina',
]);

export function romeDateOf(startISO?: string | null): string {
  if (!startISO) return '';
  // Le date dell'inventario sono già in ora locale con offset: la parte data è quella giusta.
  if (!/z$/i.test(startISO)) return startISO.slice(0, 10);
  const ms = Date.parse(startISO);
  if (!Number.isFinite(ms)) return startISO.slice(0, 10);
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Rome' }).format(new Date(ms));
}

export function classifyNight(input: NightInput): NightKind {
  const text = normalizeNightText(input.texts.filter(Boolean).join(' | '));
  if (romeDateOf(input.startISO).slice(5) === '12-31' || CAPODANNO_RE.test(text)) return 'capodanno';
  if (input.venueId && ALPINE_SEASON_VENUE_IDS.has(input.venueId)) return 'special';
  if (SPECIAL_RE.test(text)) return 'special';
  return 'regular';
}

export function classifyInventoryEvent(
  event: Pick<OctoberEventRecord, 'id' | 'officialName' | 'startISO' | 'venue'> & { halloween?: boolean },
): NightKind {
  const kind = classifyNight({
    texts: [event.id, event.officialName],
    startISO: event.startISO,
    venueId: event.venue?.id,
  });
  return kind === 'regular' && event.halloween ? 'special' : kind;
}

export function isRegularInventoryNight(
  event: Pick<OctoberEventRecord, 'id' | 'officialName' | 'startISO' | 'venue'> & { halloween?: boolean },
): boolean {
  return classifyInventoryEvent(event) === 'regular';
}

/** Evento del calendario (`lib/types` Event): `isSpecial` non conta, è un'etichetta di vetrina. */
export function classifyCalendarEvent(event: {
  id: string;
  venueId: string;
  dateISO: string;
  localizedContent: {
    title: { en?: string; it?: string };
    slug: { en?: string; it?: string };
  };
}): NightKind {
  const { title, slug } = event.localizedContent;
  return classifyNight({
    texts: [event.id, title.en, title.it, slug.en, slug.it],
    startISO: event.dateISO,
    venueId: event.venueId,
  });
}

export function classifyAxelSeed(seed: {
  id: string;
  isNye: boolean;
  startISO: string;
  seriesName: string;
  venueType: string;
}): NightKind {
  if (seed.isNye) return 'capodanno';
  return classifyNight({
    texts: [seed.id, seed.seriesName],
    startISO: seed.startISO,
    venueId: seed.venueType === 'zangola' ? 'v-zangola-campiglio' : 'v-pineta',
  });
}

/** Foto del solo locale: mai su Capodanno (resta com'è) né sui locali alpini di stagione. */
export function usesStrictVenueGallery(kind: NightKind, venueId?: string | null): boolean {
  return kind !== 'capodanno' && !(venueId && ALPINE_SEASON_VENUE_IDS.has(venueId));
}

/** Link di vendita vero di Xceed: un nostro URL messo al suo posto non lo è. */
export function isXceedSaleUrl(url?: string | null): url is string {
  if (!url) return false;
  try {
    const host = new URL(url).hostname;
    return host === 'xceed.me' || host.endsWith('.xceed.me');
  } catch {
    return false;
  }
}
