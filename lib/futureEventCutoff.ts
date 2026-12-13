/**
 * Single source of truth for Europe/Rome event expiration cutoffs across all
 * galleries, carousels, JSON-LD ItemLists, and single-venue schedules on
 * nightlifemilan.com.
 *
 * Guarantees identical timestamps regardless of host OS timezone (UTC on Vercel
 * Serverless vs CET/CEST on local machines), handles both offset-aware and
 * offset-naive ISO strings, and avoids day-only bugs (e.g. Saturday 23:59 ->
 * Sunday 04:00 expiring at 04:00 rather than staying visible all Sunday).
 */

export const ROME_TZ = 'Europe/Rome';

export const CAPODANNO_2027_WINDOW = {
  startISO: '2026-12-31T20:30:00+01:00',
  endISO: '2027-01-01T07:00:00+01:00',
} as const;

export const CHRISTMAS_VOYA_2026_WINDOW = {
  startISO: '2026-12-25T12:30:00+01:00',
  endISO: '2026-12-26T02:00:00+01:00',
} as const;

export const ORTHODOX_NYE_2027_WINDOW = {
  startISO: '2027-01-13T19:30:00+01:00',
  endISO: '2027-01-14T06:00:00+01:00',
} as const;

const ROME_PARTS_FMT = new Intl.DateTimeFormat('en-US', {
  timeZone: ROME_TZ,
  hourCycle: 'h23',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

export interface RomeWallParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}

export function getRomeWallParts(ms: number): RomeWallParts {
  const parts = ROME_PARTS_FMT.formatToParts(new Date(ms));
  const map: Record<string, string> = {};
  for (const p of parts) {
    if (p.type !== 'literal') map[p.type] = p.value;
  }
  const rawHour = Number(map.hour || '0');
  return {
    year: Number(map.year || '1970'),
    month: Number(map.month || '1'),
    day: Number(map.day || '1'),
    hour: rawHour === 24 ? 0 : rawHour,
    minute: Number(map.minute || '0'),
    second: Number(map.second || '0'),
  };
}

function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

/** YYYY-MM-DD calendar date in Europe/Rome for a UTC timestamp. */
export function romeYmdFromMs(ms: number): string {
  const p = getRomeWallParts(ms);
  return `${p.year}-${pad2(p.month)}-${pad2(p.day)}`;
}

/** DD.MM.YYYY formatted date in Europe/Rome for a UTC timestamp. */
export function formatDotDateRome(ms: number): string {
  const p = getRomeWallParts(ms);
  return `${pad2(p.day)}.${pad2(p.month)}.${p.year}`;
}

/** 1..12 calendar month in Europe/Rome for a UTC timestamp. */
export function romeMonthFromMs(ms: number): number {
  return getRomeWallParts(ms).month;
}

/**
 * Converts a wall-clock date/time in Europe/Rome to exact UTC epoch ms using a
 * two-pass offset lookup so CET (+01:00) <-> CEST (+02:00) DST boundaries around
 * 00:00..03:00 resolve accurately on any server timezone.
 */
export function romeWallToUtcMs(
  year: number,
  month: number,
  day: number,
  hour = 0,
  minute = 0,
  second = 0,
): number {
  const targetAsUtc = Date.UTC(year, month - 1, day, hour, minute, second);
  let guess = targetAsUtc;
  for (let pass = 0; pass < 2; pass++) {
    const p = getRomeWallParts(guess);
    const observedAsUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    const diff = targetAsUtc - observedAsUtc;
    guess += diff;
    if (diff === 0) break;
  }
  return guess;
}

const EXPLICIT_OFFSET_RE = /(?:[zZ]|[+-]\d{2}:?\d{2})$/;
const NAIVE_ISO_RE =
  /^(\d{4})-(\d{2})-(\d{2})(?:[T\s](\d{2}):(\d{2})(?::(\d{2}))?)?$/;

/**
 * Parses an ISO date or datetime string into UTC epoch milliseconds.
 * - Offset-aware strings (`Z`, `+01:00`, `+02:00`) use standard `Date.parse`.
 * - Offset-naive strings (`YYYY-MM-DD` or `YYYY-MM-DDTHH:MM(:SS)`) are interpreted
 *   as wall-clock time in `Europe/Rome` (`fallbackHHMM` used when only `YYYY-MM-DD`
 *   is present).
 */
export function parseRomeAwareTimestampMs(
  isoOrYmd: string,
  fallbackHHMM = '23:00',
): number {
  const raw = (isoOrYmd || '').trim();
  if (!raw) return Number.NaN;

  if (EXPLICIT_OFFSET_RE.test(raw)) {
    return Date.parse(raw);
  }

  const m = NAIVE_ISO_RE.exec(raw);
  if (m) {
    const year = Number(m[1]);
    const month = Number(m[2]);
    const day = Number(m[3]);
    let hour: number;
    let minute: number;
    const second = m[6] ? Number(m[6]) : 0;
    if (m[4] !== undefined && m[5] !== undefined) {
      hour = Number(m[4]);
      minute = Number(m[5]);
    } else {
      const [fh, fm] = fallbackHHMM.split(':').map((x) => Number(x || '0'));
      hour = Number.isFinite(fh) ? fh : 23;
      minute = Number.isFinite(fm) ? fm : 0;
    }
    return romeWallToUtcMs(year, month, day, hour, minute, second);
  }

  return Date.parse(raw);
}

export interface EventCutoffInput {
  startISO: string;
  endISO?: string | null;
}

/**
 * Computes the effective end timestamp (UTC epoch ms) of an event:
 * 1. If `endISO` is valid and strictly after `startMs`, uses `endISO`.
 * 2. If `endISO` is absent:
 *    - When `startISO` has an explicit daytime hour (`06:00..16:59` in Europe/Rome),
 *      assumes a 5-hour daytime/après-ski window (`startMs + 5h`).
 *    - Otherwise (evening/nightlife events or bare `YYYY-MM-DD`), expires at
 *      `05:30` Europe/Rome on the next calendar day after the event's Rome start day.
 */
export function computeEventEffectiveEndMs(input: EventCutoffInput): number {
  const rawStart = (input.startISO || '').trim();
  if (!rawStart) return Number.NaN;

  const hasExplicitTime = /[T\s]\d{2}:\d{2}/.test(rawStart);
  const startMs = parseRomeAwareTimestampMs(rawStart, '23:00');
  if (!Number.isFinite(startMs)) return Number.NaN;

  if (input.endISO && input.endISO.trim().length > 0) {
    const endRaw = input.endISO.trim();
    const endHasTime = /[T\s]\d{2}:\d{2}/.test(endRaw);
    const endMs = parseRomeAwareTimestampMs(endRaw, endHasTime ? '05:00' : '23:59');
    if (Number.isFinite(endMs) && endMs > startMs) {
      return endMs;
    }
  }

  const startParts = getRomeWallParts(startMs);
  if (hasExplicitTime && startParts.hour >= 6 && startParts.hour < 17) {
    return startMs + 5 * 3600_000;
  }

  // Nightlife shift: 05:30 Europe/Rome on the calendar day after startParts
  const nextDayUtc = new Date(Date.UTC(startParts.year, startParts.month - 1, startParts.day + 1));
  return romeWallToUtcMs(
    nextDayUtc.getUTCFullYear(),
    nextDayUtc.getUTCMonth() + 1,
    nextDayUtc.getUTCDate(),
    5,
    30,
    0,
  );
}

/** True iff the event has not yet ended at `nowMs` (defaults to `Date.now()`). */
export function isFutureOrLiveEvent(
  input: EventCutoffInput,
  nowMs = Date.now(),
): boolean {
  const endMs = computeEventEffectiveEndMs(input);
  return Number.isFinite(endMs) && endMs > nowMs;
}

/**
 * Distinguishes multi-day / season programme cards (> 36 hours span, e.g. Dec 8 - Dec 31
 * holiday line-up posters) from single-night events (`20:30 -> 05:00` = 8.5 hours).
 * Accepts either numeric UTC epoch ms `(startMs, endMs)` or ISO strings `(startISO, endISO)`.
 */
export function isMultiDayProgramSpan(
  startMsOrIso: number | string,
  endMsOrIso?: number | string | null,
): boolean {
  if (endMsOrIso === null || endMsOrIso === undefined || endMsOrIso === '') {
    return false;
  }
  const startMs =
    typeof startMsOrIso === 'number'
      ? startMsOrIso
      : parseRomeAwareTimestampMs(startMsOrIso, '23:00');
  const endMs =
    typeof endMsOrIso === 'number'
      ? endMsOrIso
      : computeEventEffectiveEndMs({
          startISO: typeof startMsOrIso === 'string' ? startMsOrIso : new Date(startMs).toISOString(),
          endISO: endMsOrIso,
        });
  return Number.isFinite(startMs) && Number.isFinite(endMs) && endMs - startMs > 36 * 3600_000;
}

export interface ActiveRangeLabelInput {
  startISO: string;
  endISO: string;
  locale: string;
  nowMs?: number;
}

/**
 * Formats an active future date range `max(startMs, nowMs) - endMs` in the page's
 * locale and `Europe/Rome` timezone without em-dashes, so ongoing multi-week season
 * programmes never display a past start date on their card badge.
 */
export function formatActiveEventRangeLabel(
  localeOrOpts: string | ActiveRangeLabelInput,
  startMsArg?: number,
  endMsArg?: number,
  nowMsArg = Date.now(),
): string {
  const locale = typeof localeOrOpts === 'string' ? localeOrOpts : localeOrOpts.locale;
  const startMs =
    typeof localeOrOpts === 'string'
      ? Number(startMsArg)
      : parseRomeAwareTimestampMs(localeOrOpts.startISO, '23:00');
  const endMs =
    typeof localeOrOpts === 'string'
      ? Number(endMsArg)
      : computeEventEffectiveEndMs({
          startISO: localeOrOpts.startISO,
          endISO: localeOrOpts.endISO,
        });
  const nowMs =
    typeof localeOrOpts === 'string'
      ? nowMsArg
      : (localeOrOpts.nowMs ?? Date.now());
  const effectiveStartMs = Math.max(startMs, nowMs);
  let fmt: Intl.DateTimeFormat;
  try {
    fmt = new Intl.DateTimeFormat(locale || 'en', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: ROME_TZ,
    });
  } catch {
    fmt = new Intl.DateTimeFormat('en', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: ROME_TZ,
    });
  }
  const startKey = romeYmdFromMs(effectiveStartMs);
  const endKey = romeYmdFromMs(endMs);
  const sLabel = fmt.format(new Date(effectiveStartMs)).replace(/[\u2014\u2013]/g, '-');
  if (startKey === endKey) return sLabel;
  const eLabel = fmt.format(new Date(endMs)).replace(/[\u2014\u2013]/g, '-');
  return `${sLabel} - ${eLabel}`;
}
