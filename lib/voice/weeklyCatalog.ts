import { defaultPartnerForVenue } from '@/lib/crmPrCommissions';
import { weeklyEvents, type WeeklyEvent } from '@/lib/eventsConfig';
import { isRemovedVenueEventSlug } from '@/lib/removedVenues';
import type { VoiceLang } from '@/lib/voice/config';

// Teatri e spettacoli a posto numerato restano fuori, come per il Capodanno.
const NOT_FOR_LUIS_RE = /teatr|scala|zelig/i;
const DAYS = {
  it: ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
};
const SUMMER_MONTHS = new Set([5, 6, 7, 8]);

/** 55 Milano si propone solo il sabato (e il 31/12, che sta nel listino del Capodanno). */
const onlySaturday = (event: WeeklyEvent) => /\b55\b/.test(event.clubName) && event.dayOfWeek !== 6;

/**
 * Locali con il Capodanno sold out che hanno anche una serata settimanale: Luis la propone, ma non per il 31/12.
 * TOM (giovedì): Luigi, 16 dic 2026, «metti il TOM come sold out», «sold out sito bot concierge telefono».
 */
const NYE_WHATSAPP_REDIRECT_CLUB_SLUGS: ReadonlySet<string> = new Set(['tom']);
const nyeRedirectNote = (event: WeeklyEvent, it: boolean, now: Date) => {
  if (!NYE_WHATSAPP_REDIRECT_CLUB_SLUGS.has(event.clubSlug)) return '';
  if (new Date(now.getFullYear(), 11, 31).getDay() !== event.dayOfWeek) return '';
  return it ? 'il 31/12 no, proponi Bobino sui Navigli' : 'not on Dec 31, propose Bobino in Navigli';
};

/**
 * Serate settimanali per Luis, generate da lib/eventsConfig.ts per i soli locali del nostro circuito diretto PR.
 * I prezzi sono quelli del locale; la fee del servizio si aggiunge, e il link lo manda il team dopo l'ok.
 */
export function buildVoiceWeeklyCatalog(lang: VoiceLang, now = new Date()): string {
  const it = lang === 'it';
  const summer = SUMMER_MONTHS.has(now.getMonth());
  const rows = weeklyEvents
    .filter((e) => !isRemovedVenueEventSlug(e.eventSlug) && !isRemovedVenueEventSlug(e.clubSlug))
    .filter((e) => !NOT_FOR_LUIS_RE.test(`${e.clubSlug} ${e.clubName} ${e.eventSlug}`))
    .filter((e) => defaultPartnerForVenue(e.clubSlug, e.clubName, e.eventSlug) !== null)
    .filter((e) => (e.seasonalSummerOnly ? summer : true) && !onlySaturday(e))
    .sort((a, b) => (a.dayOfWeek + 6) % 7 - (b.dayOfWeek + 6) % 7 || a.clubName.localeCompare(b.clubName));
  return rows
    .map((e) =>
      [
        `${DAYS[it ? 'it' : 'en'][e.dayOfWeek] || e.day}`,
        e.clubName,
        e.name,
        e.genres.slice(0, 3).join(', '),
        e.target,
        e.pricing.aperitif ? `${it ? 'aperitivo' : 'aperitif'} ${e.pricing.aperitif}` : '',
        `${it ? 'ingresso' : 'entry'} ${e.pricing.club}`,
        `${it ? 'tavoli' : 'tables'} ${e.pricing.tables}`,
        nyeRedirectNote(e, it, now),
      ]
        .filter(Boolean)
        .join(' | '),
    )
    .join('\n');
}
