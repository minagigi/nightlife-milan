// Normalizza una data evento scritta a mano ("31 dicembre 2026", "31/12", "2026-12-31",
// "Dec 31, 2026") in YYYY-MM-DD. Restituisce null se la data non è ricavabile con certezza.

const MONTHS: Record<string, number> = {
  gen: 1, gennaio: 1, jan: 1, january: 1, janvier: 1, januar: 1, enero: 1,
  feb: 2, febbraio: 2, february: 2, fevrier: 2, février: 2, februar: 2, febrero: 2,
  mar: 3, marzo: 3, march: 3, mars: 3, märz: 3, maerz: 3,
  apr: 4, aprile: 4, april: 4, avril: 4, abril: 4,
  mag: 5, maggio: 5, may: 5, mai: 5, mayo: 5,
  giu: 6, giugno: 6, jun: 6, june: 6, juin: 6, juni: 6, junio: 6,
  lug: 7, luglio: 7, jul: 7, july: 7, juillet: 7, juli: 7, julio: 7,
  ago: 8, agosto: 8, aug: 8, august: 8, aout: 8, août: 8,
  set: 9, sett: 9, settembre: 9, sep: 9, sept: 9, september: 9, septembre: 9, septiembre: 9,
  ott: 10, ottobre: 10, oct: 10, october: 10, octobre: 10, okt: 10, oktober: 10, octubre: 10,
  nov: 11, novembre: 11, november: 11, noviembre: 11,
  dic: 12, dicembre: 12, dec: 12, december: 12, decembre: 12, décembre: 12, dez: 12, dezember: 12, diciembre: 12,
};

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

function buildIso(year: number, month: number, day: number): string | null {
  if (month < 1 || month > 12 || day < 1 || day > 31 || year < 2020 || year > 2100) return null;
  const d = new Date(Date.UTC(year, month - 1, day));
  if (d.getUTCMonth() !== month - 1) return null;
  return `${year}-${pad(month)}-${pad(day)}`;
}

/** Anno mancante: prima occorrenza futura (o di oggi) rispetto a `reference`. */
function inferYear(month: number, day: number, reference: Date): number {
  const refYear = reference.getUTCFullYear();
  const candidate = Date.UTC(refYear, month - 1, day);
  const refDay = Date.UTC(refYear, reference.getUTCMonth(), reference.getUTCDate());
  return candidate >= refDay ? refYear : refYear + 1;
}

export function parseEventDateToIso(
  raw: string | null | undefined,
  reference: Date = new Date(),
): string | null {
  const text = (raw || '').trim().toLowerCase();
  if (!text) return null;

  const iso = text.match(/\b(20\d{2})-(\d{1,2})-(\d{1,2})\b/);
  if (iso) return buildIso(Number(iso[1]), Number(iso[2]), Number(iso[3]));

  const dayFirst = text.match(/\b(\d{1,2})(?:st|nd|rd|th|°|º)?\s+([a-zà-ÿ]{3,10})\.?(?:\s+(20\d{2}))?/);
  if (dayFirst && MONTHS[dayFirst[2]]) {
    const day = Number(dayFirst[1]);
    const month = MONTHS[dayFirst[2]];
    const year = dayFirst[3] ? Number(dayFirst[3]) : inferYear(month, day, reference);
    const parsed = buildIso(year, month, day);
    if (parsed) return parsed;
  }

  const monthFirst = text.match(/\b([a-zà-ÿ]{3,10})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?(?:\s+(20\d{2}))?/);
  if (monthFirst && MONTHS[monthFirst[1]]) {
    const day = Number(monthFirst[2]);
    const month = MONTHS[monthFirst[1]];
    const year = monthFirst[3] ? Number(monthFirst[3]) : inferYear(month, day, reference);
    const parsed = buildIso(year, month, day);
    if (parsed) return parsed;
  }

  for (const numeric of text.matchAll(/\b(\d{1,2})[/.-](\d{1,2})(?:[/.-](\d{2,4}))?\b/g)) {
    const day = Number(numeric[1]);
    const month = Number(numeric[2]);
    if (month < 1 || month > 12) continue;
    let year = numeric[3] ? Number(numeric[3]) : inferYear(month, day, reference);
    if (year < 100) year += 2000;
    const parsed = buildIso(year, month, day);
    if (parsed) return parsed;
  }

  if (/orthodox[\s-]*(?:new[\s-]*year|nye)|capodanno[\s-]*ortodosso/.test(text)) {
    const yrMatch = text.match(/\b(20\d{2})\b/);
    const yr = yrMatch ? Number(yrMatch[1]) : inferYear(1, 13, reference);
    return buildIso(yr, 1, 13);
  }

  if (/\b(?:capodanno|new[\s-]*year'?s?[\s-]*eve|nye|silvester|nochevieja|r[eé]veillon|san\s*silvestro)\b/.test(text)) {
    const yrMatch = text.match(/\b(20\d{2})\b/);
    // "Capodanno 2027" / "NYE 2027" indicates the night of 31 Dec 2026
    const rawYear = yrMatch ? Number(yrMatch[1]) : null;
    const eveYear = rawYear && rawYear > reference.getUTCFullYear() ? rawYear - 1 : rawYear || inferYear(12, 31, reference);
    return buildIso(eveYear, 12, 31);
  }

  if (/\b(?:natale|christmas)\b/.test(text)) {
    const yrMatch = text.match(/\b(20\d{2})\b/);
    const yr = yrMatch ? Number(yrMatch[1]) : inferYear(12, 25, reference);
    return buildIso(yr, 12, 25);
  }

  return null;
}

/** Data di oggi a Milano in YYYY-MM-DD. */
export function todayInRome(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Rome',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** Giorni tra oggi (Milano) e la data evento: 0 oggi, 1 domani, negativo se passata. */
export function daysUntilEvent(eventDate: string | null | undefined, now: Date = new Date()): number | null {
  if (!eventDate || !/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) return null;
  const today = Date.parse(`${todayInRome(now)}T00:00:00Z`);
  const target = Date.parse(`${eventDate}T00:00:00Z`);
  return Math.round((target - today) / 86_400_000);
}
