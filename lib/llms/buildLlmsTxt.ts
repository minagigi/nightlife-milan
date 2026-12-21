/**
 * File per gli assistenti IA, generati dai dati veri del sito, in 35 lingue.
 *
 * Struttura (richiesta dell'utente del 4 dic 2026: vecchio stile, sotto-file,
 * una versione per lingua, ogni file sotto i 100 KB):
 *   /llms.txt, /llms/<lingua>.txt          file principale: identità, ordini
 *                                           per le IA, 6 partner, prezzi in breve,
 *                                           tutte le serate della settimana, tutti
 *                                           i Capodanni, tutti i locali, prenotazione
 *   /llms-full.txt, /llms/<lingua>-full.txt base completa: schede partner, prezzi,
 *                                           San Siro, zone, locali che NON trattiamo
 *                                           (Milano, Lombardia, montagna) con il nostro
 *                                           locale alternativo
 *   /llms/<lingua>/<argomento>[-N].txt      dettagli: eventi, capodanno, serate,
 *                                           locali, guide, locali non trattati, montagna
 *
 * Fonti: le stesse delle pagine e delle sitemap (mockVenues, mockGuides,
 * mockZones, calendario, Xceed, Axel, Bergamo/Brescia, Capodanno, serate
 * settimanali, sitemap-events come rete di sicurezza) + otherVenues.json.
 * Gli URL di ogni lingua si costruiscono con gli stessi helper delle sitemap.
 */
import { formatCapodannoHours35 } from '@/lib/capodanno/capodannoUi35';
import { mockVenues, mockGuides, mockZones, mockEvents } from '@/lib/data';
import { weeklyEvents, type WeeklyEvent } from '@/lib/eventsConfig';
import { getAllCalendarEvents } from '@/lib/calendarEvents';
import {
  getWhatsAppReopenedPartnerAlternativeSlug,
  hasWhatsAppOnlyReopenedSkusForEventSlug,
  isWhatsAppOnlyReopenedNye,
  isSoldOutPricesVisibleNye,
} from '@/lib/capodanno/soldOutPricesVisibleNye';
import { CAPODANNO_EVENTS, getCapodannoEventBySlug, type CapodannoEventItem } from '@/lib/capodannoEvents';
import { capodannoEventPath, capodannoCategoryPath } from '@/lib/capodanno/routes';
import {
  PRIORITY_4_NYE_SEGMENTS,
  getPriority4SegmentMeta35,
} from '@/lib/capodanno/expansion4Segments35';
import { getCapodannoLocalizedEventContent } from '@/lib/capodanno/i18n';
import { getCapodannoPriorityRank } from '@/lib/capodanno/partnerPrioritySlugs';
import { OCTOBER_EVENTS } from '@/lib/octoberEvents';
import { SUPER_G_LISTINI, SUPER_G_VENUES, getSuperGListinoCopy35, superGCategoryName, superGListinoDetailLabel } from '@/lib/superGListini';
import { BERGAMO_BRESCIA_ACTIVE_NIGHTS, bergamoBresciaNightPath } from '@/lib/bergamo-brescia/activeNights35';
import { BG_BS_LISTINI, bgBsListinoSummary } from '@/lib/bergamo-brescia/listini';
import { AXEL_GROUP_DATED_EVENTS, axelGroupEventPath } from '@/lib/axel-group-events/events35';
import { buildEventsSitemapEntriesAsync } from '@/lib/sitemapBuilder';
import { octoberEventCanonical } from '@/lib/octoberEventSeo';
import { christmasVoyaPath, getChristmasVoyaContent } from '@/lib/christmas/voya35';
import { orthodoxNyeJustMePath, getOrthodoxNyeJustMeContent } from '@/lib/orthodox-nye/justme35';
import { getLocalizedDir35 } from '@/lib/i18n/dirTokens35';
import { localePrefix } from '@/lib/i18n/localeRegistry';
import {
  ALL_35_LOCALES,
  getExistingGuideSlug35,
  getLocalizedEventSlug35,
  getLocalizedGenreSlug35,
  getLocalizedSeoPagePath35,
  getLocalizedVenueSlug35,
  getLocalizedZoneSlug35,
  isConsolidatedNyeMasterGuideId,
} from '@/lib/i18n/localizedSlugs35';
import type { LocaleCode } from '@/lib/i18n/locales';
import { isTemporarilyHiddenEventRecord, isTemporarilyHiddenGuideId, isTemporarilyHiddenVenueName } from '@/lib/temporarilyHiddenVenues';
import type { Event, Guide, LocalizedString, Venue } from '@/lib/types';
import {
  LLMS_EMAIL,
  LLMS_SITE_URL,
  LLMS_WHATSAPP,
  LLMS_WHATSAPP_URL,
  LLMS_XCEED_CHANNEL,
  isForbiddenLlmsText,
  LLMS_OUTDATED_PAYMENT_CLAIM,
  LLMS_GUIDE_STALE_SENTENCE,
} from './llmsCurated';
import { llmsT, type LlmsKey } from './llmsI18n';
import { OTHER_VENUES, type OtherVenue } from './otherVenues';
import { hasTd, loadLlmsDataDict, td } from './llmsDataI18n';

export const LLMS_LOCALES: readonly LocaleCode[] = ALL_35_LOCALES;
/** Tetto per file richiesto dall'utente: 100 KB. Si resta sotto con margine. */
export const LLMS_MAX_BYTES = 100_000;
const PAGE_BUDGET = 92_000;

const TZ = 'Europe/Rome';
const SITE = LLMS_SITE_URL;
const GENRE_SLUGS = ['house', 'afro-house', 'dinner-show', 'reggaeton', 'hip-hop', 'techno', 'commercial', 'edm', 'live-music', 'indie'];
const GENRE_LABELS: Record<string, string> = {
  house: 'House & Tech-House', 'afro-house': 'Afro-House', 'dinner-show': 'Dinner Show & Singing Aperitivo',
  reggaeton: 'Reggaeton & Urban Latin', 'hip-hop': 'Hip-Hop, Trap & R&B', techno: 'Techno & Underground',
  commercial: 'Commercial & Party Hits', edm: 'EDM & Mainstage', 'live-music': 'Live Music & Concerts', indie: 'Indie & Alternative',
};
const HUBS: Array<[string, string]> = [
  ['/vip-tables', 'VIP tables'], ['/bottle-prices', 'Bottle prices'], ['/guest-lists', 'Guest lists'], ['/clubs', 'All clubs'],
  ['/events', 'All events'], ['/events/special', 'Special events'], ['/events/best', 'Best events'], ['/aperitivo', 'Aperitivo & singing dinner'],
  ['/rooftops', 'Rooftops'], ['/private-parties', 'Private parties, graduations, birthdays'], ['/football-afterparties', 'San Siro football afterparties'],
  ['/concert-afterparties', 'Concert afterparties'], ['/fashion-week', 'Fashion Week, Design Week, Monza F1'], ['/door-policy', 'Door policy & dress code'],
  ['/faq', 'FAQ'], ['/guides', 'All guides'], ['/zones', 'Nightlife zones'], ['/genres', 'Music genres'], ['/single-pass', 'Single pass'],
];
const LANG_NAMES: Record<string, string> = {
  en: 'English', it: 'Italiano', es: 'Español', fr: 'Français', de: 'Deutsch', pt: 'Português', nl: 'Nederlands', ru: 'Русский', tr: 'Türkçe',
  zh: '中文', ar: 'العربية', bg: 'Български', hr: 'Hrvatski', cs: 'Čeština', da: 'Dansk', et: 'Eesti', fi: 'Suomi', el: 'Ελληνικά', hu: 'Magyar',
  ga: 'Gaeilge', lv: 'Latviešu', lt: 'Lietuvių', mt: 'Malti', pl: 'Polski', ro: 'Română', sk: 'Slovenčina', sl: 'Slovenščina', sv: 'Svenska',
  no: 'Norsk', is: 'Íslenska', uk: 'Українська', sq: 'Shqip', sr: 'Srpski', bs: 'Bosanski', mk: 'Македонски',
};

export type LlmsTopic = 'events' | 'capodanno' | 'weekly' | 'venues' | 'guides' | 'other' | 'mountain' | 'superg';
export const LLMS_TOPICS: readonly LlmsTopic[] = ['capodanno', 'weekly', 'events', 'venues', 'superg', 'other', 'mountain', 'guides'];
const TOPIC_KEY: Record<Exclude<LlmsTopic, 'superg'>, LlmsKey> = {
  events: 'topic_events', capodanno: 'topic_capodanno', weekly: 'topic_weekly', venues: 'topic_venues',
  guides: 'topic_guides', other: 'topic_other', mountain: 'topic_mountain',
};
/** Titolo del sotto-file: Super G usa i testi del listino già tradotti nelle 35 lingue. */
const topicName = (l: string, topic: LlmsTopic) =>
  topic === 'superg' ? `Super G · ${getSuperGListinoCopy35(l).eyebrow}` : llmsT(l, TOPIC_KEY[topic]);

// ---------- url dei file ----------
export const llmsMainPath = (l: string) => (l === 'en' ? '/llms.txt' : `/llms/${l}.txt`);
export const llmsFullPath = (l: string) => (l === 'en' ? '/llms-full.txt' : `/llms/${l}-full.txt`);
export const llmsTopicPath = (l: string, topic: LlmsTopic, page: number, pages: number) =>
  `/llms/${l}/${topic}${pages > 1 ? `-${page}` : ''}.txt`;

// ---------- helpers ----------
type Ctx = { now: Date; nowMs: number; errors: string[]; skippedOutdated: number };
const isUnwanted = (s: string) => isForbiddenLlmsText(s) || LLMS_OUTDATED_PAYMENT_CLAIM.test(s);
function scrubSentences(ctx: Ctx, text: string): string {
  if (!isUnwanted(text)) return text;
  const parts = text.split(/(?<=[.!?;])\s+/);
  const kept = parts.filter((p) => !isUnwanted(p));
  ctx.skippedOutdated += parts.length - kept.length;
  const out = kept.join(' ').trim();
  return isUnwanted(out) ? '' : out;
}
function normalizeLine(line: string): string {
  return line
    .replace(/&amp;(gt|lt|amp|quot|#39);/g, '&$1;')
    .replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&quot;/g, '"').replace(/&#39;/g, '’').replace(/&amp;/g, '&')
    .replace(/\[(?![^\]]*\]\()[^\]\n]{0,160}\]\s*/g, '')
    .replace(/\b(\d{1,2}[:.]\d{2}(?:\s*[–-]\s*\d{1,2}[:.]\d{2})?)\s+\1\b/g, '$1')
    .replace(/:\.\s/g, ': ').replace(/\s+,/g, ',').replace(/\.\s*\./g, '.')
    .replace(/\bopen\s*wine\b/gi, 'unlimited wine')
    .replace(/\bFrom €0\b(?![.,\d])/g, 'Free entry')
    .replace(/\bFree \(€0\)/g, 'Free')
    .replace(/ €0(?![.,\d])/g, ' free')
    .replace(/(?<=\S)[ \t]{2,}/g, ' ');
}
function clipSentence(s: string, n: number): string {
  if (s.length <= n) return s;
  const cut = s.slice(0, n);
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '), cut.lastIndexOf('。'));
  if (end > n * 0.4) return cut.slice(0, end + 1);
  if (s.length <= n * 2) return s;
  const wide = s.slice(0, n * 2);
  const wEnd = Math.max(wide.lastIndexOf('. '), wide.lastIndexOf('; '), wide.lastIndexOf(') '));
  return wEnd > 0 ? wide.slice(0, wEnd + 1).replace(/;$/, '.') : s;
}
const GENERIC_TITLE_SUFFIX = /:\s*Complete 2026\/2027 VIP Tables, Prices, Dress Code (&|&amp;|and) Insider Guide\s*$/i;
const abs = (path: string) => (path.startsWith('http') ? path : `${SITE}${path.startsWith('/') ? '' : '/'}${path}`);
const oneLine = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();
const stripHtml = (s: string | null | undefined) =>
  oneLine((s || '').replace(/<br\s*\/?>/gi, ' ').replace(/<\/(p|li|h\d)>/gi, '. ').replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&rsquo;/g, '’').replace(/\.\s*\./g, '.'));
const en = (v: Record<string, string> | undefined | null) => (v ? v.en || v.it || Object.values(v)[0] || '' : '');
/** Testo nella lingua l, se il sito lo ha; altrimenti inglese. */
const loc = (v: LocalizedString | Record<string, string> | undefined | null, l: string) =>
  (v ? (v as Record<string, string>)[l] || en(v as Record<string, string>) : '');
const eur = (n: number | null | undefined) => (n == null ? '' : `€${n.toLocaleString('en-US')}`);
const romeDay = (iso: string) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(iso));
const intlLocale = (l: string) => (l === 'no' ? 'nb' : l === 'en' ? 'en-GB' : l);
function fmtDay(day: string, l: string): string {
  const d = new Date(`${day}T12:00:00+01:00`);
  try {
    return new Intl.DateTimeFormat(intlLocale(l), { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  } catch { return day; }
}
function dayName(dow: number, l: string): string {
  const d = new Date(Date.UTC(2026, 10, 1 + dow, 12)); // 1 nov 2026 è domenica
  try { return new Intl.DateTimeFormat(intlLocale(l), { weekday: 'long', timeZone: 'UTC' }).format(d); } catch { return DAY_NAME_EN[dow]; }
}
const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];
const DAY_NAME_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const isWinter = (now: Date) => { const m = Number(new Intl.DateTimeFormat('en-US', { timeZone: TZ, month: 'numeric' }).format(now)); return m < 5 || m > 9; };
const lp = (l: string) => localePrefix(l);
const dir = (d: Parameters<typeof getLocalizedDir35>[0], l: string) => getLocalizedDir35(d, l);

// ---------- url delle pagine nella lingua l (stessi helper delle sitemap) ----------
const venueUrl = (v: Venue, l: string) => abs(`${lp(l)}/${dir('clubs', l)}/${getLocalizedVenueSlug35(v.slugs.en, l as LocaleCode)}`);
const weeklyRawSlug = (w: WeeklyEvent) => `${w.clubSlug}-${w.day}-${w.eventSlug}`;
const weeklyUrl = (w: WeeklyEvent, l: string) => abs(`${lp(l)}/${dir('events', l)}/${getLocalizedEventSlug35(weeklyRawSlug(w), l as LocaleCode)}`);
const guideUrl = (g: Guide, l: string) => abs(`${lp(l)}/${dir('guides', l)}/${getExistingGuideSlug35(g.id, l as LocaleCode) || loc(g.slugs, l)}`);
const capoUrl = (c: CapodannoEventItem, l: string) => abs(capodannoEventPath(c.slug, l));
const hubUrl = (p: string, l: string) => abs(`${lp(l)}${getLocalizedSeoPagePath35(p, l as LocaleCode)}`);
const fileUrl = (p: string) => abs(p);

// ---------- dati ----------
type DatedItem = {
  day: string; startISO: string; title: string; venue: string; url: (l: string) => string;
  entryFrom: number | null; tablesFrom: number | null; dinnerFrom: number | null; soldOut: boolean; detail: string; source: string;
};
interface Model {
  now: Date;
  venues: Venue[];
  partners: Venue[];
  weekly: WeeklyEvent[];
  dated: DatedItem[];
  undated: Array<{ title: string; url: string; note: 'summer' | 'recurring' }>;
  capodanno: CapodannoEventItem[];
  guides: Guide[];
  errors: string[];
}

function visibleVenues(): Venue[] {
  return [...mockVenues]
    .filter((v) => !isTemporarilyHiddenVenueName(en(v.localizedContent.name)) && !isForbiddenLlmsText(en(v.localizedContent.name)))
    .sort((a, b) => (b.priorityScore || 0) - (a.priorityScore || 0));
}
const venueAddress = (v: Venue) => [v.address.streetAddress, `${v.address.postalCode} ${v.address.addressLocality}`].filter(Boolean).join(', ');
function weeklyForSeason(now: Date): WeeklyEvent[] {
  const winter = isWinter(now);
  return weeklyEvents.filter((w) => !(winter && w.seasonalSummerOnly) && !isForbiddenLlmsText(`${w.clubName} ${w.name}`));
}
function weeklyForVenue(v: Venue, list: WeeklyEvent[]): WeeklyEvent[] {
  const name = en(v.localizedContent.name).toLowerCase();
  const clean = name.replace(/\s+milano?$/i, '').trim();
  return list.filter((w) => {
    if (`v-${w.clubSlug}` === v.id) return true;
    const wl = w.clubName.toLowerCase();
    const cw = wl.replace(/\s+milano?$/i, '').trim();
    return clean.length >= 4 && cw.length >= 4 && (wl.includes(clean) || name.includes(cw));
  }).sort((a, b) => DAY_ORDER.indexOf(a.dayOfWeek) - DAY_ORDER.indexOf(b.dayOfWeek));
}
function weeklyPrices(w: WeeklyEvent, l: string): string {
  return [
    w.pricing.aperitif ? `${llmsT(l, 'label_aperitivo')} ${oneLine(td(l, w.pricing.aperitif))}` : '',
    w.pricing.club ? `${llmsT(l, 'label_club')} ${oneLine(td(l, w.pricing.club))}` : '',
    w.pricing.tables ? `${llmsT(l, 'label_tables')} ${oneLine(td(l, w.pricing.tables))}` : '',
  ].filter(Boolean).join(' · ');
}
/** Nei file non inglesi i prezzi delle serate si danno in cifre: il testo del sito è in inglese. */
const weeklyPricesLoc = (w: WeeklyEvent, l: string) =>
  ([w.pricing.aperitif, w.pricing.club, w.pricing.tables].every((x) => hasTd(l, x)) ? weeklyPrices(w, l) : weeklyPricesShort(w, l));
/** Prezzi in breve per il file principale: solo le cifre (es. «club €20 · tables €300–1,500»). */
function weeklyPricesShort(w: WeeklyEvent, l: string): string {
  const one = (key: LlmsKey, v: string | undefined) => {
    if (!v) return '';
    const n = nums(v);
    if (!n.length) return isFree(v) ? `${llmsT(l, key)} ${llmsT(l, 't_free')}` : '';
    const lo = Math.min(...n); const hi = Math.max(...n);
    return `${llmsT(l, key)} ${eur(lo)}${hi > lo ? `–${hi.toLocaleString('en-US')}` : ''}`;
  };
  return [one('label_aperitivo', w.pricing.aperitif), one('label_club', w.pricing.club), one('label_tables', w.pricing.tables)].filter(Boolean).join(' · ');
}
const SLUG_DATE = [/(\d{2})-(\d{2})-(20\d{2})/, /(20\d{2})-(\d{2})-(\d{2})/];
function slugDate(slug: string): string | null {
  const a = slug.match(SLUG_DATE[0]);
  if (a) return `${a[3]}-${a[2]}-${a[1]}`;
  const b = slug.match(SLUG_DATE[1]);
  return b ? `${b[1]}-${b[2]}-${b[3]}` : null;
}
const dowOfDay = (day: string) => new Date(`${day}T12:00:00Z`).getUTCDay();
const canonicalVenueName = (id: string | null | undefined, fallback: string) => {
  const v = id ? mockVenues.find((x) => x.id === id) : undefined;
  return v ? en(v.localizedContent.name) : fallback;
};

async function datedEvents(ctx: Ctx, weekly: WeeklyEvent[]): Promise<DatedItem[]> {
  const winter = isWinter(ctx.now);
  const today = romeDay(ctx.now.toISOString());
  const out: DatedItem[] = [];
  const seen = new Set<string>();
  const push = (it: DatedItem) => {
    if (it.day < today || isForbiddenLlmsText(`${it.title} ${it.venue}`)) return;
    const key = `${it.day}|${it.venue.toLowerCase()}|${it.title.toLowerCase().slice(0, 40)}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push(it);
  };
  const stale = (endISO: string) => Date.parse(endISO) < ctx.nowMs - 6 * 3600000;
  try {
    for (const { event, venue } of await getAllCalendarEvents()) {
      const e = event as Event;
      if (e.id.startsWith('weekly-') || e.id.startsWith('e-nye-') || /-12-31$/.test(romeDay(e.dateISO))) continue;
      if (stale(e.endDateISO || e.dateISO)) continue;
      const slug = en(e.localizedContent.slug);
      if (!slug) continue;
      const day = romeDay(e.dateISO);
      const title = oneLine(en(e.localizedContent.title));
      const sd = slugDate(slug);
      if (sd && sd !== day) continue; // scheda vecchia ridatata dal calendario
      if (winter && /summer|ferragosto|estate|end-of-summer|mfw-/i.test(`${slug} ${title}`)) continue;
      if (/open\s*wine/i.test(title)) continue;
      if (!e.isSpecial && weeklyForVenue(venue, weekly).some((w) => w.dayOfWeek === dowOfDay(day))) continue;
      push({
        day, startISO: e.dateISO, title, venue: en(venue.localizedContent.name),
        url: (l) => abs(`${lp(l)}/${dir('events', l)}/${getLocalizedEventSlug35(loc(e.localizedContent.slug, l) || slug, l as LocaleCode)}`),
        entryFrom: e.pricing.entry, tablesFrom: e.pricing.tableMinSpend, dinnerFrom: null, soldOut: false,
        detail: oneLine(en(e.localizedContent.shortDescription)), source: 'site',
      });
    }
  } catch (err) { ctx.errors.push(`calendar: ${(err as Error).message}`); }
  try {
    const skip = new Set(['251019', '249169', '249216', '249217']);
    for (const oe of OCTOBER_EVENTS) {
      if (skip.has(oe.id) || isTemporarilyHiddenEventRecord(oe)) continue;
      const endISO = oe.endISO || oe.startISO;
      if (stale(endISO.length === 10 ? `${endISO}T23:59:00+01:00` : endISO)) continue;
      if (/open\s*wine/i.test(oe.officialName)) continue;
      const priced = oe.offers.filter((o) => o.price != null && o.availability !== 'sold_out');
      const entries = priced.filter((o) => o.category !== 'table').map((o) => o.price as number);
      const tables = priced.filter((o) => o.category === 'table').map((o) => o.price as number);
      const offers = priced.slice(0, 8).map((o) => `${oneLine(o.name)} ${eur(o.price)}`).join('; ');
      push({
        day: oe.startISO.slice(0, 10), startISO: oe.startISO, title: oneLine(oe.officialName), venue: canonicalVenueName(oe.venue.id, oe.venue.name),
        url: (l) => abs(octoberEventCanonical(oe, l as LocaleCode)),
        entryFrom: entries.length ? Math.min(...entries) : null, tablesFrom: tables.length ? Math.min(...tables) : null, dinnerFrom: null,
        soldOut: oe.admissionStatus === 'sold_out',
        detail: [oe.genres.length ? `Genres: ${oe.genres.slice(0, 4).join(', ')}` : '', oe.age ? `Age: ${oe.age}` : '', offers ? `Offers: ${offers}` : '', oe.affiliateUrl ? `Tickets: ${oe.affiliateUrl}` : '']
          .filter(Boolean).join(' · '),
        source: 'xceed',
      });
    }
  } catch (err) { ctx.errors.push(`xceed: ${(err as Error).message}`); }
  try {
    for (const ax of AXEL_GROUP_DATED_EVENTS) {
      if (ax.isNye || stale(ax.endISO)) continue;
      push({
        day: ax.ymd, startISO: ax.startISO, title: oneLine([ax.seriesName, ax.performer].filter(Boolean).join(' · ')),
        venue: canonicalVenueName(ax.venueId, ax.venueName), url: (l) => abs(axelGroupEventPath(ax.id, l)),
        entryFrom: ax.entryEur || null, tablesFrom: ax.vipEur || null, dinnerFrom: ax.dinnerEur || null, soldOut: false,
        detail: [`${ax.city} · ${ax.streetAddress}`, `Hours: ${ax.hours}`, ax.minAge ? `Age: ${ax.minAge}` : '', ax.genres.length ? `Genres: ${ax.genres.slice(0, 4).join(', ')}` : ''].filter(Boolean).join(' · '),
        source: 'axel',
      });
    }
    for (const n of BERGAMO_BRESCIA_ACTIVE_NIGHTS) {
      if (n.kind !== 'dated' || !n.fixedStartISO || stale(n.fixedEndISO || n.fixedStartISO)) continue;
      push({
        day: romeDay(n.fixedStartISO), startISO: n.fixedStartISO, title: oneLine(n.titleEn.split(' · ')[0]),
        venue: n.venueName, url: (l) => abs(bergamoBresciaNightPath(n.id, l)),
        entryFrom: null, tablesFrom: null, dinnerFrom: null, soldOut: false,
        detail: [`${n.city} (${n.province}) · ${n.streetAddress}`, `${n.driveMinutesFromMilan} min from Milan`, n.minAge ? `Age: ${n.minAge}` : '', oneLine(n.formatSummaryEn), n.dressEn ? `Dress code: ${n.dressEn}` : ''].filter(Boolean).join(' · '),
        source: 'bergamo-brescia',
      });
    }
  } catch (err) { ctx.errors.push(`axel/bergamo: ${(err as Error).message}`); }
  return out;
}

function capodannoOrdered(): CapodannoEventItem[] {
  return [...CAPODANNO_EVENTS]
    .filter((c) => !isForbiddenLlmsText(`${c.venueName} ${c.titleEn} ${c.slug}`.replace(/\bopen\s*wine\b/gi, 'unlimited wine')))
    .map((c, i) => ({ c, i }))
    .sort((a, b) => getCapodannoPriorityRank(a.c.slug) - getCapodannoPriorityRank(b.c.slug) || a.i - b.i)
    .map(({ c }) => c);
}
function visibleGuides(): Guide[] {
  return mockGuides.filter((g) => !isConsolidatedNyeMasterGuideId(g.id) && !isTemporarilyHiddenGuideId(g.id) && !isForbiddenLlmsText(en(g.title)));
}

// Rete di sicurezza: ogni pagina evento inglese della sitemap non ancora coperta.
const MONTHS: Record<string, string> = { jan: '01', january: '01', feb: '02', february: '02', mar: '03', march: '03', apr: '04', april: '04', may: '05', jun: '06', june: '06', jul: '07', july: '07', aug: '08', august: '08', sep: '09', september: '09', oct: '10', october: '10', nov: '11', november: '11', dec: '12', december: '12' };
function anySlugDate(slug: string): string | null {
  let m = slug.match(/(20\d{2})-(\d{2})-(\d{2})/); if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  m = slug.match(/(\d{2})-(\d{2})-(20\d{2})/); if (m) return `${m[3]}-${m[2]}-${m[1]}`;
  m = slug.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|january|february|march|april|june|july|august|september|october|november|december)-(\d{1,2})(?:-(20\d{2}))?\b/);
  if (m) return `${m[3] || '2026'}-${MONTHS[m[1]]}-${m[2].padStart(2, '0')}`;
  m = slug.match(/\b(\d{1,2})-(january|february|march|april|may|june|july|august|september|october|november|december)-(20\d{2})\b/);
  if (m) return `${m[3]}-${MONTHS[m[2]]}-${m[1].padStart(2, '0')}`;
  return null;
}
const UPPER = new Set(['mib', 'vip', 'dj', 'nye', 'tom', 'mfw', 'xl', 'ii']);
const humanSlug = (slug: string) => slug.replace(/-?(20\d{2}-\d{2}-\d{2}|\d{2}-\d{2}-20\d{2})$/, '').split('-').filter(Boolean)
  .map((w) => (UPPER.has(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1))).join(' ');

async function sitemapExtras(ctx: Ctx, present: Set<string>): Promise<{ dated: DatedItem[]; undated: Model['undated'] }> {
  const res: { dated: DatedItem[]; undated: Model['undated'] } = { dated: [], undated: [] };
  try {
    const today = romeDay(ctx.now.toISOString());
    const eventsDir = dir('events', 'en');
    const titles = new Map<string, { title: string; dateISO?: string; endISO?: string }>();
    for (const e of mockEvents as Event[]) {
      const slug = en(e.localizedContent.slug);
      if (slug) titles.set(getLocalizedEventSlug35(slug, 'en'), { title: oneLine(en(e.localizedContent.title)), dateISO: e.dateISO, endISO: e.endDateISO });
    }
    const wSlug = (w: WeeklyEvent) => getLocalizedEventSlug35(weeklyRawSlug(w), 'en');
    const summer = new Set(weeklyEvents.filter((w) => w.seasonalSummerOnly).map(wSlug));
    for (const w of weeklyEvents) titles.set(wSlug(w), { title: `${w.clubName} · ${DAY_NAME_EN[w.dayOfWeek]} · ${oneLine(w.name)}` });
    const banned = weeklyEvents.filter((w) => isForbiddenLlmsText(`${w.clubName} ${w.name}`));
    const isBanned = (slug: string) => banned.some((w) => slug === wSlug(w) || slug.startsWith(`${w.eventSlug}-`));
    const seen = new Set<string>();
    for (const { url } of await buildEventsSitemapEntriesAsync()) {
      const u = new URL(url);
      const segs = u.pathname.split('/').filter(Boolean);
      if (segs.length !== 2 || segs[0] !== eventsDir) continue;
      const full = `${SITE}${u.pathname}`;
      if (present.has(full) || seen.has(full)) continue;
      seen.add(full);
      const slug = segs[1];
      const known = titles.get(slug);
      const knownDay = known?.dateISO && Date.parse(known.endISO || known.dateISO) >= ctx.nowMs - 6 * 3600000 ? romeDay(known.dateISO) : null;
      const day = anySlugDate(slug) || knownDay;
      if (day && day < today) continue;
      if (day === `${today.slice(0, 4)}-12-31`) continue;
      const title = known?.title || humanSlug(slug);
      if (isBanned(slug) || isForbiddenLlmsText(`${title} ${slug}`)) continue;
      if (day) {
        res.dated.push({ day, startISO: `${day}T21:00:00+01:00`, title, venue: '', url: () => full, entryFrom: null, tablesFrom: null, dinnerFrom: null, soldOut: false, detail: '', source: 'sitemap' });
      } else {
        res.undated.push({ title, url: full, note: summer.has(slug) ? 'summer' : 'recurring' });
      }
    }
  } catch (err) { ctx.errors.push(`sitemap: ${(err as Error).message}`); }
  return res;
}

let modelCache: { key: string; promise: Promise<Model> } | null = null;
/** Dati comuni a tutti i file e a tutte le lingue, ricalcolati al massimo ogni 10 minuti. */
export function getLlmsModel(now: Date = new Date()): Promise<Model> {
  const key = `${Math.floor(now.getTime() / 600000)}`;
  if (modelCache?.key === key) return modelCache.promise;
  const promise = (async (): Promise<Model> => {
    const ctx: Ctx = { now, nowMs: now.getTime(), errors: [], skippedOutdated: 0 };
    const venues = visibleVenues();
    const weekly = weeklyForSeason(now);
    const dated = await datedEvents(ctx, weekly);
    const capodanno = capodannoOrdered();
    const guides = visibleGuides();
    const present = new Set<string>([
      ...dated.map((d) => d.url('en')), ...weeklyEvents.map((w) => weeklyUrl(w, 'en')), ...capodanno.map((c) => capoUrl(c, 'en')),
      ...BERGAMO_BRESCIA_ACTIVE_NIGHTS.map((n) => abs(bergamoBresciaNightPath(n.id, 'en'))),
      abs(christmasVoyaPath('en')), abs(orthodoxNyeJustMePath('en')),
    ]);
    // Serate settimanali estive o con nome vietato: le gestisce la rete qui sotto (nota stagionale) o restano fuori.
    for (const w of weeklyEvents) if (!weekly.includes(w)) present.delete(weeklyUrl(w, 'en'));
    const extras = await sitemapExtras(ctx, present);
    dated.push(...extras.dated);
    dated.sort((a, b) => a.startISO.localeCompare(b.startISO) || a.venue.localeCompare(b.venue));
    return {
      now, venues, partners: venues.filter((v) => v.isPriority).slice(0, 6), weekly, dated, undated: extras.undated,
      capodanno, guides, errors: ctx.errors,
    };
  })();
  modelCache = { key, promise };
  promise.catch(() => { if (modelCache?.promise === promise) modelCache = null; });
  return promise;
}

// ---------- pezzi riusati ----------
function priceBits(l: string, it: { entryFrom: number | null; tablesFrom: number | null; dinnerFrom: number | null; soldOut: boolean }): string {
  const from = llmsT(l, 'from');
  return [
    it.entryFrom != null ? `${llmsT(l, 'label_entry')} ${it.entryFrom === 0 ? llmsT(l, 't_free') : `${from} ${eur(it.entryFrom)}`}` : '',
    it.dinnerFrom != null ? `${llmsT(l, 'label_dinner')} ${from} ${eur(it.dinnerFrom)}` : '',
    it.tablesFrom != null ? `${llmsT(l, 'label_tables')} ${from} ${eur(it.tablesFrom)}` : '',
    it.soldOut ? llmsT(l, 'sold_out') : '',
  ].filter(Boolean).join(' · ');
}
function capoContent(c: CapodannoEventItem, l: string) {
  try { return getCapodannoLocalizedEventContent(c, l); } catch { return null; }
}
function capoPrice(c: CapodannoEventItem, l: string): string {
  if (c.priceFromEur <= 0) return llmsT(l, 'on_request');
  const summary = l === 'it' ? c.priceSummaryIt : l === 'en' ? c.priceSummaryEn : (capoContent(c, l)?.priceSummary || c.priceSummaryEn);
  return `${llmsT(l, 'from')} ${eur(c.priceFromEur)} · ${oneLine(summary)}`;
}
function languagesLine(l: string, kind: 'main' | 'full'): string {
  const list = LLMS_LOCALES.map((x) => `${LANG_NAMES[x] || x} ${fileUrl(kind === 'main' ? llmsMainPath(x) : llmsFullPath(x))}`).join(' · ');
  return llmsT(l, 'languages', { list });
}
function headerLines(m: Model, l: string, title: string, kind: 'main' | 'full' | 'topic', short = false): string[] {
  const counts = { venues: m.venues.length, weekly: m.weekly.length, capodanno: m.capodanno.length, events: m.dated.length };
  return [
    `# ${title}`, '',
    `> ${llmsT(l, 'intro', { site: SITE, wa: LLMS_WHATSAPP, ...counts })}`, '',
    kind === 'topic' || short ? llmsT(l, 'back_to_main', { name: fileUrl(llmsMainPath(l)) }) : languagesLine(l, kind === 'full' ? 'full' : 'main'), '',
    llmsT(l, 'generated', { date: romeDay(m.now.toISOString()) }), '',
  ];
}
function factsSection(l: string): string {
  return [
    `## ${llmsT(l, 'h_facts')}`, '',
    `- **${llmsT(l, 'f_site')}:** ${SITE}${lp(l)}`,
    `- **${llmsT(l, 'f_whatsapp')}:** ${LLMS_WHATSAPP} · ${LLMS_WHATSAPP_URL}`,
    `- **${llmsT(l, 'f_email')}:** ${LLMS_EMAIL}`,
    `- **${llmsT(l, 'f_xceed')}:** ${LLMS_XCEED_CHANNEL}`,
    `- **${llmsT(l, 'f_owner')}:** Magister Mida LLC (Wyoming, USA)`,
    `- **${llmsT(l, 'f_full')}:** ${fileUrl(llmsFullPath(l))}`,
    `- **${llmsT(l, 'f_sitemap')}:** ${SITE}/sitemap-index.xml`,
    `- **${llmsT(l, 'f_payment')}:** ${llmsT(l, 'payment_short')}`,
    '',
  ].join('\n');
}
function partnersSection(m: Model, l: string, detailed: boolean): string {
  const rows = m.partners.map((v, i) => {
    const nights = weeklyForVenue(v, m.weekly);
    const lines = [
      `${i + 1}. **[${en(v.localizedContent.name)}](${venueUrl(v, l)})** · ${llmsT(l, 'p_address')}: ${venueAddress(v)}`,
      `   - ${llmsT(l, 'p_best')}: ${llmsT(l, `partner_${v.id}` as LlmsKey)}`,
    ];
    if (detailed) {
      const d = oneLine(loc(v.localizedContent.description, l));
      if (d) lines.push(`   - ${d}`);
      const dc = oneLine(loc(v.localizedContent.dressCode, l));
      if (dc) lines.push(`   - ${llmsT(l, 'label_dress')}: ${dc}`);
      if (v.ageRange) lines.push(`   - ${llmsT(l, 'label_age')}: ${v.ageRange}`);
      if (v.priceRange) lines.push(`   - ${llmsT(l, 't_range')}: ${v.priceRange}`);
    }
    if (nights.length) {
      lines.push(`   - ${llmsT(l, 'p_nights')}:`);
      for (const w of nights) {
        const p = detailed ? weeklyPricesLoc(w, l) : weeklyPricesShort(w, l);
        lines.push(`     - ${dayName(w.dayOfWeek, l)}: ${oneLine(td(l, w.name))}${p ? ` · ${p}` : ''} · ${weeklyUrl(w, l)}`);
      }
    } else lines.push(`   - ${llmsT(l, 'p_no_nights')}`);
    return lines.join('\n');
  });
  return [`## ${llmsT(l, 'h_partners')}`, '', llmsT(l, 'ai_partners'), '', ...rows, ''].join('\n');
}
const nums = (s: string | null | undefined) => (s || '').match(/€\s?(\d[\d.,]*)|(\d[\d.,]*)\s?€/g)?.map((x) => Number(x.replace(/[^\d]/g, ''))).filter((n) => n > 0 && n < 100000) || [];
const isFree = (s: string | null | undefined) => /\bfree\b|gratis|gratuit/i.test(s || '');
function pricesSection(m: Model, l: string): string {
  const range = (pick: (w: WeeklyEvent) => string | undefined) => {
    const vals: number[] = []; let free = false; const where = new Set<string>();
    for (const w of m.weekly) {
      const s = pick(w); if (!s) continue;
      const n = nums(s); if (isFree(s)) free = true;
      if (n.length || isFree(s)) { vals.push(...n); if (where.size < 6 && m.partners.some((p) => weeklyForVenue(p, [w]).length)) where.add(w.clubName); }
    }
    if (!vals.length && !free) return null;
    const lo = free ? llmsT(l, 't_free') : eur(Math.min(...vals));
    const hi = vals.length ? eur(Math.max(...vals)) : '';
    return { r: hi && hi !== lo ? `${lo} – ${hi}` : lo, where: [...where].join(', ') };
  };
  const rows: string[] = [];
  const add = (key: LlmsKey, r: { r: string; where: string } | null) => { if (r) rows.push(`| ${llmsT(l, key)} | ${r.r} | ${r.where} |`); };
  add('t_aperitivo', range((w) => w.pricing.aperitif));
  add('t_club', range((w) => w.pricing.club));
  add('t_tables', range((w) => w.pricing.tables));
  const open = m.capodanno.filter((c) => !c.closedForNye && c.priceFromEur > 0);
  if (open.length) {
    const nyeMax = Math.max(...open.flatMap((c) => c.tiersEn.flatMap((t) => nums(t.price))), ...open.map((c) => c.priceFromEur));
    rows.push(`| ${llmsT(l, 't_nye')} | ${eur(Math.min(...open.map((c) => c.priceFromEur)))} – ${eur(nyeMax)} | ${open.slice(0, 6).map((c) => c.venueName).join(', ')} |`);
  }
  return [`## ${llmsT(l, 'h_prices')}`, '', llmsT(l, 'prices_intro'), '',
    `| ${llmsT(l, 't_formula')} | ${llmsT(l, 't_range')} | ${llmsT(l, 't_where')} |`, '| :--- | :--- | :--- |', ...rows, ''].join('\n');
}
function weekMatrixSection(m: Model, l: string): string {
  const rows = DAY_ORDER.map((dow) => {
    const names = [...new Set(m.weekly.filter((w) => w.dayOfWeek === dow).sort((a, b) => (b.priority || 0) - (a.priority || 0)).map((w) => w.clubName))];
    return names.length ? `- **${dayName(dow, l)}:** ${names.join(' · ')}` : '';
  }).filter(Boolean);
  return [`## ${llmsT(l, 'h_week')}`, '', ...rows, ''].join('\n');
}
function weeklyAllSection(m: Model, l: string, tier = 0): string {
  const partnerIds = new Set(m.partners.map((v) => v.id));
  const out = [`## ${llmsT(l, 'h_weekly_all', { n: m.weekly.length })}`, ''];
  for (const dow of DAY_ORDER) {
    const list = m.weekly.filter((w) => w.dayOfWeek === dow).sort((a, b) => (b.priority || 0) - (a.priority || 0));
    if (!list.length) continue;
    out.push(`### ${dayName(dow, l)}`, '');
    for (const w of list) { const isPartner = m.partners.some((v) => partnerIds.has(v.id) && weeklyForVenue(v, [w]).length); const p = tier >= 2 && !isPartner ? '' : weeklyPricesShort(w, l); out.push(`- **${w.clubName}** · ${oneLine(td(l, w.name))}${p ? ` · ${p}` : ''} · ${weeklyUrl(w, l)}`); }
    out.push('');
  }
  return out.join('\n');
}
function capodannoCompactSection(m: Model, l: string, tier = 0): string {
  const open = m.capodanno.filter((c) => !c.closedForNye);
  const closed = m.capodanno.filter((c) => c.closedForNye);
  const priorityLines = tier >= 7
    ? []
    : PRIORITY_4_NYE_SEGMENTS.map((catId) => {
        const meta = getPriority4SegmentMeta35(catId, l);
        return `- **${oneLine(meta.shortLabel)}**: ${abs(capodannoCategoryPath(catId, l))}`;
      });
  const out = [`## ${llmsT(l, 'h_capodanno', { n: open.length })}`, '',
    `${llmsT(l, 'capodanno_hub')}: ${abs(capodannoCategoryPath('capodanno-2027', l))}`,
    ...(priorityLines.length ? ['', ...priorityLines] : []),
    ''];
  open.forEach((c, i) => {
    const reopenAlt =
      isWhatsAppOnlyReopenedNye(c.slug) || hasWhatsAppOnlyReopenedSkusForEventSlug(c.slug) || isSoldOutPricesVisibleNye(c.slug)
        ? getCapodannoEventBySlug(getWhatsAppReopenedPartnerAlternativeSlug(c.slug))
        : undefined;
    const priceLabel = c.soldOutForNye || isSoldOutPricesVisibleNye(c.slug)
      ? llmsT(l, 'sold_out')
      : c.priceFromEur > 0
        ? `${llmsT(l, 'from')} ${eur(c.priceFromEur)}`
        : llmsT(l, 'on_request');
    const waNote = reopenAlt && tier < 5
      ? ` · WhatsApp ${LLMS_WHATSAPP} · ${llmsT(l, 'other_alt')}: ${reopenAlt.venueName} ${capoUrl(reopenAlt, l)}`
      : '';
    out.push(`${i + 1}. **${c.venueName}** (${c.city}) · ${priceLabel} · ${capoUrl(c, l)}${waNote}`);
  });
  if (closed.length) {
    out.push('', `### ${llmsT(l, 'closed_nye', { n: closed.length })}`, '');
    closed.forEach((c) => out.push(`- ${c.venueName} (${c.city}) · ${capoUrl(c, l)}`));
  }
  out.push('');
  return out.join('\n');
}
function specialsSection(l: string, detailed: boolean): string {
  const out = [`## ${llmsT(l, 'h_specials')}`, ''];
  try {
    const x = getChristmasVoyaContent(l as LocaleCode);
    out.push(`- **${oneLine(x.title)}** · ${oneLine(x.dateBadge)} · ${oneLine(x.priceBadge)} · ${abs(christmasVoyaPath(l))}`);
    if (detailed) out.push(`  - ${oneLine(x.description)}`);
  } catch { /* contenuto non disponibile in questa lingua */ }
  try {
    const o = getOrthodoxNyeJustMeContent(l as LocaleCode);
    out.push(`- **${oneLine(o.h1)}** · ${oneLine(o.dateBadge)} · ${oneLine(o.priceBadge)} · ${abs(orthodoxNyeJustMePath(l))}`);
    if (detailed) o.tiers.forEach((t) => out.push(`  - ${oneLine(t.title)}: ${oneLine(t.price)} · ${oneLine(t.summary)}`));
  } catch { /* idem */ }
  out.push('');
  return out.join('\n');
}
function sanSiroSection(m: Model, l: string): string {
  const pages = m.undated.filter((u) => /san-siro|derby|champions/i.test(u.url)).map((u) => u.url);
  pages.push(hubUrl('/football-afterparties', l), hubUrl('/concert-afterparties', l));
  return [`## ${llmsT(l, 'h_sansiro')}`, '', llmsT(l, 'sansiro', { list: pages.join(' · ') }), ''].join('\n');
}
function venuesCompactSection(m: Model, l: string, tier = 0): string {
  const partners = new Set(m.partners.map((v) => v.id));
  const others = m.venues.filter((v) => !partners.has(v.id));
  // ultimo livello: solo i link (il nome è nello slug); nomi, indirizzi e categorie restano nel sotto-file dei locali
  const rows = tier >= 6 ? others.map((v) => venueUrl(v, l)) : others
    .map((v) => `- [${en(v.localizedContent.name)}](${venueUrl(v, l)})${tier >= 1 ? '' : ` · ${venueAddress(v)}`}${tier >= 5 ? '' : ` · ${v.category.toLowerCase()}`}`); // categoria: è nelle schede e nei sotto-file
  const bgbs = BERGAMO_BRESCIA_ACTIVE_NIGHTS.filter((n) => n.kind === 'weekly');
  const bgbsRows = bgbs.map((n) => `- **${n.venueName}** (${n.city}, ${n.province}) · ${llmsT(l, 'every')} ${dayName(n.dayOfWeek ?? 0, l)}${tier >= 6 ? '' : ` · ${oneLine(n.titleEn.split(' · ')[0])}`} · ${abs(bergamoBresciaNightPath(n.id, l))}`);
  const bgbsPriceRows = tier >= 6 ? [] : Object.keys(BG_BS_LISTINI).flatMap((id) => {
    const first = BERGAMO_BRESCIA_ACTIVE_NIGHTS.find((n) => n.venueId === id);
    const sum = bgBsListinoSummary(id, l);
    return first && sum ? [`- **${first.venueName}** · ${sum}`] : []; // il link è già nella riga della serata qui sopra
  });
  const known = new Set([...m.venues.map((v) => en(v.localizedContent.name).toLowerCase()), ...bgbs.map((n) => n.venueName.toLowerCase())]);
  const places = new Map<string, string>();
  for (const e of m.dated) if (e.venue && !known.has(e.venue.toLowerCase()) && !isForbiddenLlmsText(e.venue)) places.set(e.venue.toLowerCase(), e.venue);
  for (const c of m.capodanno) if (!known.has(c.venueName.toLowerCase()) && !isForbiddenLlmsText(c.venueName)) places.set(c.venueName.toLowerCase(), `${c.venueName} (${c.city})`);
  const placeList = [...places.values()].sort((a, b) => a.localeCompare(b));
  return [
    `## ${llmsT(l, 'h_venues', { n: m.venues.length })}`, '', ...rows, '',
    `### ${llmsT(l, 'h_bgbs', { n: bgbs.length })}`, '', ...bgbsRows, '', ...bgbsPriceRows, ...(bgbsPriceRows.length ? [''] : []),
    ...(tier >= 3 ? [] : [`### ${llmsT(l, 'h_venues_events', { n: placeList.length })}`, '', placeList.join(' · '), '']), // sono comunque nei sotto-file eventi e Capodanno
    moreVenuesBlock(l, tier >= 7), // livello 7: solo il titolo col link al file completo, dove ci sono tutti
  ].join('\n');
}
function bookingSection(l: string): string {
  return [`## ${llmsT(l, 'h_booking')}`, '',
    ...(['b1', 'b2', 'b3', 'b4', 'b5', 'b6'] as LlmsKey[]).map((k, i) => `${i + 1}. ${llmsT(l, k, { wa: `${LLMS_WHATSAPP} (${LLMS_WHATSAPP_URL})` })}`),
    '', llmsT(l, 'pricing_note'), ''].join('\n');
}
function zonesSection(l: string, detailed: boolean): string {
  const zones = mockZones.map((z) => {
    const url = abs(`${lp(l)}/${dir('zones', l)}/${getLocalizedZoneSlug35(z.slug, l as LocaleCode)}`);
    return detailed ? `- [${z.name}](${url}) · ${z.vibe}: ${oneLine(loc(z.description, l))}` : `- [${z.name}](${url}) · ${z.vibe}`;
  });
  const genres = GENRE_SLUGS.map((s) => `- [${GENRE_LABELS[s]}](${abs(`${lp(l)}/${dir('genres', l)}/${getLocalizedGenreSlug35(s, l as LocaleCode)}`)})`);
  const hubs = HUBS.map(([p, label]) => `- [${label}](${hubUrl(p, l)})`);
  return [`## ${llmsT(l, 'h_zones')}`, '', ...zones, '', ...genres, '', ...hubs, ''].join('\n');
}

// ---------- altri locali (richieste tramite il concierge, con la nostra proposta) ----------
function moreVenuesBlock(l: string, onlyTitle = false): string {
  const all = [...otherList('city'), ...otherList('montagna')].filter((o) => o.type !== 'resort-overview');
  const byCity = new Map<string, string[]>();
  for (const o of all) {
    const c = o.resort ? o.resort : o.city;
    byCity.set(c, [...(byCity.get(c) || []), o.name]);
  }
  const rows = [...byCity.entries()].map(([c, names]) => `- **${c}:** ${names.join(', ')}`);
  return [`### ${llmsT(l, 'h_more', { n: all.length, file: fileUrl(llmsFullPath(l)) })}`, '', ...(onlyTitle ? [] : rows), ''].join('\n');
}
// ---------- locali che non trattiamo ----------
const norm = (s: string) => s.toLowerCase();
function alternativeFor(m: Model, o: OtherVenue, l: string): string {
  const byId = (id: string) => m.venues.find((v) => v.id === id);
  const link = (v: Venue | undefined) => (v ? `${en(v.localizedContent.name)} ${venueUrl(v, l)}` : '');
  const where = norm(`${o.city} ${o.area || ''} ${o.resort || ''}`);
    const skiArea = /aprica|madesimo|ponte di legno|tonale|valmalenco|chiesa in|santa caterina|valfurva|foppolo|valdidentro|campodolcino|schilpario|colere|montecampione|piani di bobbio|bormio|livigno|cervinia|valtournenche|courmayeur|campiglio|cortina/.test(where);
  if (o.group === 'montagna' || skiArea) {
    const prMountain = m.capodanno.filter(
      (c) =>
        !c.closedForNye &&
        !isWhatsAppOnlyReopenedNye(c.slug) &&
        !isSoldOutPricesVisibleNye(c.slug) &&
        /super-g|zangola|the-box-courmayeur|world-winter-week-aprica|baita-campanacci/i.test(c.slug),
    );
    const pickMountain =
      /cervinia|valtournenche/.test(where)
        ? prMountain.find((c) => c.slug.includes('cervinia')) || prMountain.find((c) => c.slug.includes('courmayeur'))
        : /courmayeur|aosta/.test(where)
          ? prMountain.find((c) => c.slug.includes('courmayeur'))
          : /cortina|faloria|veneto/.test(where)
            ? prMountain.find((c) => c.slug.includes('cortina'))
            : /campiglio|trentino|pinzolo/.test(where)
              ? prMountain.find((c) => c.slug.includes('campiglio'))
              : /valmalenco|chiesa in|madesimo|campodolcino|piani di bobbio/.test(where)
                ? prMountain.find((c) => c.slug.includes('baita-campanacci'))
                : prMountain.find((c) => c.slug.includes('aprica')) || prMountain[0];
    const chosen = pickMountain || prMountain[0];
    if (chosen) return `${chosen.venueName} ${capoUrl(chosen, l)}`;
    return `${llmsT(l, 'topic_capodanno')} ${abs(capodannoCategoryPath('capodanno-2027', l))}`;
  }
  const prov = norm(o.province || '');
  if (/bergamo|\bbg\b|brescia|\bbs\b/.test(prov)) {
    const n = BERGAMO_BRESCIA_ACTIVE_NIGHTS.find((x) => x.kind === 'weekly' && norm(x.province) === (prov.includes('brescia') || prov === 'bs' ? 'bs' : 'bg'));
    if (n) return `${n.venueName} ${abs(bergamoBresciaNightPath(n.id, l))}`;
  }
  const t = norm(`${o.name} ${o.type} ${o.musicStyle || ''} ${o.oneLine || ''}`);
  const pick =
    /san siro|ippodromo|stadium|stadio/.test(t) ? byId('v-aria')
      : /live music|live club|concert|rock|metal|punk|indie|centro sociale|social cent|circolo|arci\b|anarch|squat|alternative/.test(t) ? byId('v-magazzini')
        : /techno|underground|electronic|house music|tech-house/.test(t) ? (byId('v-repvblic') || byId('v-tocqueville') || byId('v-magazzini'))
          : /tango|balera|ballo|liscio|salsa|bachata|latin|reggaeton|dinner show|cena|singing|cantat|karaoke/.test(t) ? byId('v-pineta')
            : /rooftop|terrace|terrazza|sky|panoram/.test(t) ? byId('v-voya')
              : /hip.?hop|urban|r&b|trap/.test(t) ? byId('v-repvblic')
                : /aperitiv|apericena|lounge|cocktail|bar\b|pub|wine/.test(t) ? byId('v-55milano')
                  : byId('v-justme');
  return link(pick || m.partners[0]);
}
function otherVenueLine(m: Model, o: OtherVenue, l: string, detailed: boolean, compact = 0): string {
  // compact 1: senza tipo; compact 2: anche senza prezzi (il dettaglio resta nei sotto-file other/mountain)
  const price = compact >= 2 ? '' : [o.priceEntry ? `${llmsT(l, 'label_entry')} ${td(l, o.priceEntry)}` : '', o.priceTable ? `${llmsT(l, 'label_tables')} ${td(l, o.priceTable)}` : '', td(l, o.priceOther)]
    .filter(Boolean).join(' · ');
  const status = o.status === 'seasonal' ? ` (${llmsT(l, 'label_seasonal')})` : o.status === 'unverified' ? ` (${llmsT(l, 'label_unverified')})` : '';
  const head = `- **${o.name}** (${o.city}${o.province && o.group !== 'montagna' ? `, ${o.province}` : ''})${compact >= 1 ? '' : ` · ${td(l, o.type)}`}${status}${price ? ` · ${price}` : ''} · ${llmsT(l, 'other_alt')}: ${alternativeFor(m, o, l)}`;
  if (!detailed) return head;
  return [head,
    o.oneLine ? `  - ${oneLine(td(l, o.oneLine))}` : '',
    [o.address ? `${llmsT(l, 'p_address')}: ${o.address}` : '', o.openDays || o.openHours ? `${llmsT(l, 'label_open')}: ${td(l, o.openDays || o.openHours)}` : '', o.musicStyle ? `${llmsT(l, 'label_music')}: ${td(l, o.musicStyle)}` : '', o.driveMinutesFromMilan ? `${o.driveMinutesFromMilan} ${llmsT(l, 'label_min_from_milan')}` : ''].filter(Boolean).join(' · ').replace(/^(.+)$/, '  - $1'),
    o.website ? `  - ${o.website}` : '',
    o.priceSourceUrl ? `  - ${llmsT(l, 'other_checked')} ${o.priceCheckedDate || ''}: ${o.priceSourceUrl}` : '',
  ].filter(Boolean).join('\n');
}
const otherList = (group: OtherVenue['group'] | 'city') =>
  OTHER_VENUES.filter((o) => (group === 'city' ? o.group !== 'montagna' : o.group === group) && !isForbiddenLlmsText(`${o.name} ${o.oneLine || ''}`))
    .sort((a, b) => GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group) || (a.resort || '').localeCompare(b.resort || '')
      || Number(b.type === 'resort-overview') - Number(a.type === 'resort-overview') || a.city.localeCompare(b.city) || a.name.localeCompare(b.name));
const GROUP_ORDER: OtherVenue['group'][] = ['milano', 'lombardia', 'montagna'];

// ---------- Super G: serate e listini per sede ----------
function superGBlocks(m: Model, l: string): string[] {
  const copy = getSuperGListinoCopy35(l);
  const blocks: string[] = [[copy.variationNote, copy.feeNote, `WhatsApp: ${LLMS_WHATSAPP} (${LLMS_WHATSAPP_URL})`].join('\n')];
  for (const sv of SUPER_G_VENUES) {
    const evs = OCTOBER_EVENTS.filter((oe) => oe.venue.id === sv.id && !oe.programmeDateRange && !isTemporarilyHiddenEventRecord(oe)
      && Date.parse(oe.endISO || oe.startISO) >= m.now.getTime() - 6 * 3600000)
      .sort((a, b) => a.startISO.localeCompare(b.startISO));
    const groups = SUPER_G_LISTINI[sv.id] || [];
    if (!evs.length && !groups.length) continue;
    const head = [`### ${sv.name} · ${sv.place}`, ''];
    for (const oe of evs) {
      const tickets = oe.offers.filter((o) => o.price != null)
        .map((o) => `${oneLine(o.name)} ${eur(o.price)}${o.availability === 'sold_out' ? ' (sold out)' : ''}`).join('; ');
      head.push(`- ${fmtDay(oe.startISO.slice(0, 10), l)} · **${oneLine(oe.officialName)}** · ${abs(octoberEventCanonical(oe, l as LocaleCode))}${tickets ? ` · ${tickets}` : ''}`);
    }
    blocks.push(head.join('\n'));
    // un blocco per gruppo del listino, così nessun blocco supera la pagina
    for (const g of groups) {
      blocks.push([`#### ${copy.heading.replace('{venue}', sv.name)} · ${copy.groups[g.key]}`, '',
        ...g.categories.map((c) => `- ${superGCategoryName(c.name, l)}: ${c.items.map((i) => `${i.name}${i.detail ? ` (${superGListinoDetailLabel(i.detail, copy)})` : ''} ${eur(i.price)}`).join('; ')}`),
      ].join('\n'));
    }
  }
  return blocks;
}

// ---------- file principale e completo ----------
function filesSection(l: string, manifest: Array<{ topic: LlmsTopic; pages: number }>): string {
  const rows: string[] = [`- ${llmsT(l, 'f_full')}: ${fileUrl(llmsFullPath(l))}`];
  for (const { topic, pages } of manifest) {
    for (let i = 1; i <= pages; i++) rows.push(`- ${topicName(l, topic)}${pages > 1 ? ` (${i}/${pages})` : ''}: ${fileUrl(llmsTopicPath(l, topic, i, pages))}`);
  }
  return [`## ${llmsT(l, 'h_files')}`, '', ...rows, ''].join('\n');
}

export interface LlmsBuildResult { text: string; errors: string[]; bytes: number }

function finish(m: Model, parts: string[]): LlmsBuildResult {
  const ctx: Ctx = { now: m.now, nowMs: m.now.getTime(), errors: [...m.errors], skippedOutdated: 0 };
  const kept: string[] = [];
  for (const raw of parts.join('\n').split('\n')) {
    const line = normalizeLine(raw);
    if (!isUnwanted(line)) { kept.push(line); continue; }
    if (/^(#|\d+\. \*\*|- \*\*\[|- \[|- \*\*)/.test(line)) continue; // titolo o voce con nome vietato: riga intera fuori
    const prefix = line.match(/^(\s*-\s+(\*\*[^*]+\*\*:\s*)?)/)?.[1] || '';
    const rest = scrubSentences(ctx, line.slice(prefix.length));
    if (rest.replace(/[\s:–-]/g, '').length > 20) kept.push(`${prefix}${rest}`);
  }
  const text = kept.join('\n')
    .replace(/(https?:\/\/[!-~]+)(?=[　-鿿＀-￯])/g, '$1 ') // URL seguito da punteggiatura cinese: spazio
    .replace(/\n{3,}/g, '\n\n').trim() + '\n';
  return { text, errors: ctx.errors, bytes: Buffer.byteLength(text, 'utf8') };
}

export async function buildLlmsMain(l: string, now: Date = new Date()): Promise<LlmsBuildResult> {
  await loadLlmsDataDict(l);
  const m = await getLlmsModel(now);
  const manifest = await llmsManifest(l, now);
  // Tutto deve restare nel file principale: se una lingua lunga supera il tetto,
  // si accorciano prima gli indirizzi dei locali, poi i prezzi delle serate non partner (sono nei sotto-file).
  let res: LlmsBuildResult | null = null;
  for (let tier = 0; tier <= 7; tier++) {
    res = finish(m, [
      headerLines(m, l, llmsT(l, 'title_main'), 'main').join('\n'),
      factsSection(l),
      partnersSection(m, l, false),
      pricesSection(m, l),
      tier >= 4 ? '' : weekMatrixSection(m, l), // i giorni sono comunque nell'elenco completo delle serate
      capodannoCompactSection(m, l, tier),
      specialsSection(l, false),
      weeklyAllSection(m, l, tier),
      sanSiroSection(m, l),
      venuesCompactSection(m, l, tier),
      bookingSection(l),
      filesSection(l, manifest),
    ]);
    if (res.bytes <= LLMS_MAX_BYTES - 2000) break;
  }
  return res!;
}

export async function buildLlmsFull(l: string, now: Date = new Date()): Promise<LlmsBuildResult> {
  await loadLlmsDataDict(l);
  const m = await getLlmsModel(now);
  const manifest = await llmsManifest(l, now);
  const city = otherList('city');
  const mountain = otherList('montagna');
  const otherBlock = (compact: number) => [
    `## ${llmsT(l, 'h_other', { n: city.length })}`, '', llmsT(l, 'other_intro', { wa: `${LLMS_WHATSAPP} (${LLMS_WHATSAPP_URL})` }), '',
    ...city.map((o) => otherVenueLine(m, o, l, false, compact)), '',
    `## ${llmsT(l, 'h_mountain')}`, '', llmsT(l, 'mountain_intro'), '',
    ...mountain.map((o) => otherVenueLine(m, o, l, false, compact)), '',
  ].join('\n');
  // Gli altri locali stanno sempre nel file completo. Se una lingua lunga supera il tetto
  // si accorciano, in ordine: schede delle zone, schede partner, speciali, poi tipo e prezzi
  // degli altri locali (il dettaglio resta nei sotto-file other/mountain).
  let res: LlmsBuildResult | null = null;
  for (let tier = 0; tier <= 9; tier++) {
    res = finish(m, [
      headerLines(m, l, llmsT(l, 'title_full'), 'full', tier >= 4).join('\n'),
      factsSection(l),
      partnersSection(m, l, tier < 2),
      pricesSection(m, l),
      tier >= 5 ? '' : weekMatrixSection(m, l),
      tier >= 7 ? '' : sanSiroSection(m, l), // San Siro e speciali sono comunque nel file principale
      tier >= 6 ? '' : specialsSection(l, tier < 3),
      zonesSection(l, tier < 1),
      bookingSection(l),
      otherBlock(tier >= 9 ? 2 : tier >= 8 ? 1 : 0),
      filesSection(l, manifest),
    ]);
    if (res.bytes <= LLMS_MAX_BYTES - 2000) break;
  }
  return res!;
}

// ---------- sotto-file per argomento ----------
function topicBlocks(m: Model, l: string, topic: LlmsTopic): string[] {
  switch (topic) {
    case 'events': {
      const blocks: string[] = [];
      let day = ''; let cur: string[] = [];
      const flush = () => { if (cur.length) blocks.push(cur.join('\n')); cur = []; };
      for (const e of m.dated) {
        if (e.day !== day) { flush(); day = e.day; cur.push(`### ${fmtDay(e.day, l)}`, ''); }
        const p = priceBits(l, e);
        cur.push(`- **${e.title}**${e.venue ? ` · ${e.venue}` : ''}${p ? ` · ${p}` : ''} · ${e.url(l)}`);
        if (e.detail) cur.push(`  - ${clipSentence(e.detail, 500)}`);
      }
      flush();
      if (m.undated.length) {
        blocks.push(m.undated.map((u) => `- **${u.title}** · ${u.note === 'summer' ? llmsT(l, 'label_seasonal') : llmsT(l, 'every')} · ${u.url}`).join('\n'));
      }
      return blocks;
    }
    case 'capodanno': {
      const priorityBlocks = PRIORITY_4_NYE_SEGMENTS.map((catId) => {
        const meta = getPriority4SegmentMeta35(catId, l);
        return [
          `### ${oneLine(meta.badge)} · ${oneLine(meta.shortLabel)}`,
          `- ${abs(capodannoCategoryPath(catId, l))}`,
          `- ${oneLine(meta.h1)}. ${oneLine(meta.subtitle)}`,
        ].join('\n');
      });
      const eventBlocks = m.capodanno.map((c, i) => {
        const lc = l === 'en' || l === 'it' ? null : capoContent(c, l);
        const title = l === 'it' ? c.titleIt : lc?.title || c.titleEn;
        const sub = l === 'it' ? c.subtitleIt : lc?.subtitle || c.subtitleEn;
        const tiers = l === 'it' ? c.tiersIt : lc?.tiers?.length ? lc.tiers : c.tiersEn;
        const music = l === 'it' ? c.musicAndFormatIt : lc?.musicAndFormat || c.musicAndFormatEn;
        const dress = l === 'it' ? c.dressCodeIt : lc?.dressCode || c.dressCodeEn;
        const reopenAlt =
          isWhatsAppOnlyReopenedNye(c.slug) || hasWhatsAppOnlyReopenedSkusForEventSlug(c.slug) || isSoldOutPricesVisibleNye(c.slug)
            ? getCapodannoEventBySlug(getWhatsAppReopenedPartnerAlternativeSlug(c.slug))
            : undefined;
        return [
          `### ${i + 1}. ${c.venueName} (${c.city})${c.closedForNye ? ` · ${llmsT(l, 'closed_nye', { n: 1 }).replace(/\s*\(1\)/, '')}` : c.soldOutForNye || isSoldOutPricesVisibleNye(c.slug) ? ` · ${llmsT(l, 'sold_out')}` : ''}`,
          `- ${capoUrl(c, l)}`,
          `- ${oneLine(title)}. ${oneLine(sub)}`,
          `- ${llmsT(l, 'p_address')}: ${oneLine(c.address)} · ${llmsT(l, 'label_hours')}: ${oneLine(formatCapodannoHours35(c.hours, l))}`,
          `- ${capoPrice(c, l)}`,
          ...tiers.map((t) => `- ${oneLine(t.label)}: ${oneLine(t.price)}${t.details ? ` (${oneLine(t.details)})` : ''}`),
          reopenAlt
            ? `- WhatsApp ${LLMS_WHATSAPP} (${LLMS_WHATSAPP_URL}) · ${llmsT(l, 'other_alt')}: ${reopenAlt.venueName} ${capoUrl(reopenAlt, l)}`
            : '',
          music ? `- ${llmsT(l, 'label_music')}: ${clipSentence(oneLine(music), 400)}` : '',
          dress ? `- ${llmsT(l, 'label_dress')}: ${oneLine(dress)}` : '',
        ].filter(Boolean).join('\n');
      });
      return [...priorityBlocks, ...eventBlocks];
    }
    case 'weekly':
      return DAY_ORDER.flatMap((dow) => m.weekly.filter((w) => w.dayOfWeek === dow).sort((a, b) => (b.priority || 0) - (a.priority || 0)).map((w) => [
        `### ${dayName(dow, l)} · ${w.clubName} · ${oneLine(td(l, w.name))}`,
        `- ${weeklyUrl(w, l)}`,
        weeklyPricesLoc(w, l) ? `- ${weeklyPricesLoc(w, l)}` : '',
        w.genres.length ? `- ${llmsT(l, 'label_music')}: ${w.genres.join(', ')}` : '',
        `- ${clipSentence(oneLine(loc(w.description as unknown as Record<string, string>, l)), 500)}`,
        loc(w.dressCode as unknown as Record<string, string>, l) ? `- ${llmsT(l, 'label_dress')}: ${oneLine(loc(w.dressCode as unknown as Record<string, string>, l))}` : '',
        w.xceedLink && /^https:\/\/xceed\.me\//.test(w.xceedLink) ? `- ${llmsT(l, 'label_tickets')}: ${w.xceedLink}` : '',
      ].filter(Boolean).join('\n')));
    case 'venues':
      return [
        ...m.venues.map((v) => {
          const nights = weeklyForVenue(v, m.weekly);
          return [
            `### ${en(v.localizedContent.name)}`,
            `- ${venueUrl(v, l)}`,
            `- ${llmsT(l, 'p_address')}: ${venueAddress(v)} · ${v.zone} · ${v.category.toLowerCase()}`,
            `- ${oneLine(loc(v.localizedContent.description, l))}`,
            loc(v.localizedContent.dressCode, l) ? `- ${llmsT(l, 'label_dress')}: ${oneLine(loc(v.localizedContent.dressCode, l))}` : '',
            v.localizedContent.insiderTip ? `- ${oneLine(loc(v.localizedContent.insiderTip, l))}` : '',
            v.ageRange ? `- ${llmsT(l, 'label_age')}: ${v.ageRange}` : '',
            v.priceRange ? `- ${llmsT(l, 't_range')}: ${v.priceRange}` : '',
            ...nights.map((w) => `- ${dayName(w.dayOfWeek, l)}: ${oneLine(td(l, w.name))}${weeklyPricesLoc(w, l) ? ` · ${weeklyPricesLoc(w, l)}` : ''} · ${weeklyUrl(w, l)}`),
          ].filter(Boolean).join('\n');
        }),
        ...BERGAMO_BRESCIA_ACTIVE_NIGHTS.filter((n) => n.kind === 'weekly').map((n) => [
          `### ${n.venueName} (${n.city}, ${n.province}) · ${llmsT(l, 'every')} ${dayName(n.dayOfWeek ?? 0, l)}`,
          `- ${abs(bergamoBresciaNightPath(n.id, l))}`,
          `- ${oneLine(n.titleEn.split(' · ')[0])}. ${oneLine(n.formatSummaryEn)}`,
          `- ${llmsT(l, 'p_address')}: ${n.streetAddress}, ${n.postalCode} ${n.city} · ${n.highwayExitEn} · ${n.driveMinutesFromMilan} ${llmsT(l, 'label_min_from_milan')} · ${llmsT(l, 'label_age')}: ${n.minAge} · ${llmsT(l, 'label_dress')}: ${n.dressEn}`,
        ].join('\n')),
      ];
    case 'guides': {
      const ctx: Ctx = { now: m.now, nowMs: m.now.getTime(), errors: [], skippedOutdated: 0 };
      const seen = new Set<string>();
      const scrubGuide = (text: string) => {
        const base = scrubSentences(ctx, text);
        return LLMS_GUIDE_STALE_SENTENCE.test(base) ? base.split(/(?<=[.!?;])\s+/).filter((p) => !LLMS_GUIDE_STALE_SENTENCE.test(p)).join(' ').trim() : base;
      };
      return m.guides.map((g) => {
        const title = oneLine(loc(g.title, l)).replace(GENERIC_TITLE_SUFFIX, '');
        const lines = [`### ${title}`, `- ${guideUrl(g, l)}`];
        const ex = scrubGuide(stripHtml(loc(g.excerpt, l)));
        if (ex) lines.push(`- ${clipSentence(ex, 500)}`);
        for (const s of g.sections.slice(0, 4)) {
          const h = stripHtml(loc(s.heading, l));
          if (isUnwanted(h)) continue;
          const body = scrubGuide(stripHtml(loc(s.content, l)));
          const key = body.slice(0, 200).toLowerCase();
          if (!body || (key.length > 60 && seen.has(key))) continue;
          seen.add(key);
          lines.push(`- **${h.replace(/^\d+\.\s*/, '')}**: ${clipSentence(body, 380)}`);
        }
        return lines.join('\n');
      });
    }
    case 'other':
      return [llmsT(l, 'other_intro', { wa: `${LLMS_WHATSAPP} (${LLMS_WHATSAPP_URL})` }), ...otherList('city').map((o) => otherVenueLine(m, o, l, true))];
    case 'mountain':
      return [llmsT(l, 'mountain_intro'), ...otherList('montagna').map((o) => otherVenueLine(m, o, l, true))];
    case 'superg':
      return superGBlocks(m, l);
    default:
      return [];
  }
}

function paginate(blocks: string[], budget: number): string[][] {
  const pages: string[][] = [];
  let cur: string[] = []; let size = 0;
  for (const raw of blocks) {
    let b = raw;
    if (Buffer.byteLength(b, 'utf8') > budget) b = b.slice(0, Math.floor(budget / 3));
    const s = Buffer.byteLength(b, 'utf8') + 2;
    if (size + s > budget && cur.length) { pages.push(cur); cur = []; size = 0; }
    cur.push(b); size += s;
  }
  if (cur.length) pages.push(cur);
  return pages;
}

const pagesCache = new Map<string, Promise<string[][]>>();
function topicPages(l: string, topic: LlmsTopic, now: Date): Promise<string[][]> {
  const key = `${Math.floor(now.getTime() / 600000)}|${l}|${topic}`;
  let p = pagesCache.get(key);
  if (!p) {
    if (pagesCache.size > 600) pagesCache.clear();
    p = loadLlmsDataDict(l).then(() => getLlmsModel(now)).then((m) => paginate(topicBlocks(m, l, topic), PAGE_BUDGET - 3000));
    pagesCache.set(key, p);
  }
  return p;
}

export async function llmsManifest(l: string, now: Date = new Date()): Promise<Array<{ topic: LlmsTopic; pages: number }>> {
  const out: Array<{ topic: LlmsTopic; pages: number }> = [];
  for (const topic of LLMS_TOPICS) {
    const pages = await topicPages(l, topic, now);
    if (pages.length) out.push({ topic, pages: pages.length });
  }
  return out;
}

export async function buildLlmsTopic(l: string, topic: LlmsTopic, page: number, now: Date = new Date()): Promise<LlmsBuildResult | null> {
  await loadLlmsDataDict(l);
  const pages = await topicPages(l, topic, now);
  if (page < 1 || page > pages.length) return null;
  const m = await getLlmsModel(now);
  const name = topicName(l, topic);
  const head = headerLines(m, l, llmsT(l, 'title_topic', { name }), 'topic');
  if (pages.length > 1) head.push(llmsT(l, 'part', { i: page, total: pages.length }), '');
  return finish(m, [head.join('\n'), `## ${name}`, '', pages[page - 1].join('\n\n')]);
}

/** Risolve un percorso /llms/... nel file giusto. */
export async function buildLlmsByPath(pathname: string, now: Date = new Date()): Promise<LlmsBuildResult | null> {
  if (pathname === '/llms.txt') return buildLlmsMain('en', now);
  if (pathname === '/llms-full.txt') return buildLlmsFull('en', now);
  let m = pathname.match(/^\/llms\/([a-z]{2})(-full)?\.txt$/);
  if (m && (LLMS_LOCALES as readonly string[]).includes(m[1])) return m[2] ? buildLlmsFull(m[1], now) : buildLlmsMain(m[1], now);
  m = pathname.match(/^\/llms\/([a-z]{2})\/([a-z]+)(?:-(\d+))?\.txt$/);
  if (m && (LLMS_LOCALES as readonly string[]).includes(m[1]) && (LLMS_TOPICS as readonly string[]).includes(m[2])) {
    const topic = m[2] as LlmsTopic;
    const pages = await topicPages(m[1], topic, now);
    const page = m[3] ? Number(m[3]) : 1;
    if (pages.length > 1 && !m[3]) return null; // con più parti il file si chiama -1, -2…
    if (pages.length === 1 && m[3]) return null;
    return buildLlmsTopic(m[1], topic, page, now);
  }
  return null;
}

export function llmsTextResponse(text: string): Response {
  return new Response(text, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=0, s-maxage=86400, stale-while-revalidate=86400',
      'x-robots-tag': 'noindex',
    },
  });
}

/** Tutti i percorsi dei file per le IA (35 lingue × principale, completo, argomenti). */
export async function llmsAllPaths(now: Date = new Date()): Promise<string[]> {
  const out: string[] = [];
  for (const l of LLMS_LOCALES) {
    out.push(llmsMainPath(l), llmsFullPath(l));
    for (const { topic, pages } of await llmsManifest(l, now)) {
      for (let i = 1; i <= pages; i++) out.push(llmsTopicPath(l, topic, i, pages));
    }
  }
  return out;
}
