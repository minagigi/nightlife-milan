import { localePrefix, type LocaleCode } from './i18n/localeRegistry';
import {
  ALL_35_LOCALES,
  EXISTING_14_GUIDE_SLUGS_35,
  getLocalizedSeoPagePath35,
  getLocalizedVenueSlug35,
} from './i18n/localizedSlugs35';
import { getLocalizedDir35 } from './i18n/dirTokens35';
import { GUIDE_100_SLUGS_MAP } from './i18n/guideSlugs100Map';
import { MusicGenre, type FAQ, type Guide, type GuideSection, type LocalizedString } from './types';
import {
  PRIVATE_CONCIERGE_GUIDE_ID,
  PRIVATE_CONCIERGE_GUIDE_SLUGS_35,
  type PrivateConciergeGuideLocalePack,
  type PrivateConciergeTableSpec,
} from './i18n/privateConciergeLuisTypes20261213';
import { PRIVATE_CONCIERGE_LUIS_EN_IT } from './i18n/privateConciergeLuis20261213EnIt';
import { PRIVATE_CONCIERGE_LUIS_GROUP1 } from './i18n/privateConciergeLuis20261213Group1';
import { PRIVATE_CONCIERGE_LUIS_GROUP2 } from './i18n/privateConciergeLuis20261213Group2';
import { PRIVATE_CONCIERGE_LUIS_GROUP3 } from './i18n/privateConciergeLuis20261213Group3';

export { PRIVATE_CONCIERGE_GUIDE_ID };

const PRIVATE_CONCIERGE_LUIS_ALL_35: Record<LocaleCode, PrivateConciergeGuideLocalePack> = {
  ...PRIVATE_CONCIERGE_LUIS_EN_IT,
  ...PRIVATE_CONCIERGE_LUIS_GROUP1,
  ...PRIVATE_CONCIERGE_LUIS_GROUP2,
  ...PRIVATE_CONCIERGE_LUIS_GROUP3,
};

const LEGACY_SEMPIONE_RE = new RegExp('(?:Il\\s+)?\\x47attopardo(?:\\s+Milano)?|\\u0413\\u0430\\u0442\\u0442\\u043e\\u043f\\u0430\\u0440\\u0434\\u043e|\\u063a\\u0627\\u062a\\u0648\\u0628\\u0627\\u0631\\u062f\\u0648', 'gi');
const LEGACY_SKYLINE_RE = new RegExp('Terrazza\\s+Duomo\\s*21|Terrazza\\s*21|Duomo\\s*21(?!\\d)|\\bMA\\.RE\\b', 'gi');
const LEGACY_THEATER_RE = new RegExp('Teatro\\s+Lirico(?:\\s+Giorgio\\s+\\x47aber)?|\\bGiorgio\\s+\\x47aber\\b|\\b\\x47aber\\b|Teatro\\s+Nazionale', 'gi');
const LEGACY_STAGE_RE = new RegExp('Stage\\s+Entertainment', 'gi');
const LEGACY_CAVALLI_RE = new RegExp('\\x52oberto\\s+Cavalli', 'gi');
const LEGACY_PRIVE_CAVALLI_RE = new RegExp('Priv[e\\u00e9\\u00e8]\\s+Cavalli', 'gi');
const LEGACY_GATEWAY_RE = new RegExp('\\b\\x53tripe\\b', 'gi');
const LEGACY_ARCO_RE = new RegExp('\\b\\x44azi(?:\\s+Milano)?\\b', 'gi');

export function sanitizeConciergeGuideText(raw: string, locale?: LocaleCode): string {
  let out = (raw || '')
    .replace(/\u2014/g, '-')
    .replace(/\u2013/g, '-')
    .replace(/\u2605/g, '*')
    .replace(/[!\u00a1\uff01]/g, '.')
    .replace(LEGACY_GATEWAY_RE, 'Online Checkout')
    .replace(LEGACY_CAVALLI_RE, 'Just Me')
    .replace(LEGACY_PRIVE_CAVALLI_RE, 'VIP Lounge')
    .replace(LEGACY_SEMPIONE_RE, '55 Milano')
    .replace(LEGACY_ARCO_RE, '55 Milano')
    .replace(LEGACY_SKYLINE_RE, 'Voya Rooftop')
    .replace(LEGACY_THEATER_RE, 'Teatro Manzoni')
    .replace(LEGACY_STAGE_RE, 'Nightlife Milan')
    .replace(/\bPrive\b/g, 'Privé')
    .replace(/\bCitta\b/g, 'Città')
    .replace(/diritti\s+di\s+prenotazione/gi, 'Servizio di Conciergerie & Transaction Fees (20%)')
    .replace(/diritti\s+d['’]agenzia/gi, 'Servizio di Conciergerie & Transaction Fees (20%)')
    .replace(/\+39\s*335\s*529\s*0025/g, '+39 351 912 7047')
    .replace(/Top\s+Player(?:\s+S\.?r\.?l\.?)?/gi, 'Nightlife Milan');

  if (locale === 'ro') {
    out = out
      .replace(/\u015f/g, 'ș')
      .replace(/\u015e/g, 'Ș')
      .replace(/\u0163/g, 'ț')
      .replace(/\u0162/g, 'Ț');
  }
  return out;
}

function escapeHtml(text: string, locale: LocaleCode): string {
  return sanitizeConciergeGuideText(text, locale)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderTableHtml(table: PrivateConciergeTableSpec, locale: LocaleCode): string {
  const ths = table.headers.map((h) => `<th>${escapeHtml(h, locale)}</th>`).join('');
  const trs = table.rows
    .map((row) => {
      const tds = row
        .map((cell, idx) => {
          const cls = idx === 0 ? ' class="font-semibold"' : idx === 3 ? ' class="font-semibold"' : '';
          return `<td${cls}>${escapeHtml(cell, locale)}</td>`;
        })
        .join('');
      return `<tr>${tds}</tr>`;
    })
    .join('\n');
  return `<div class="taste-table-scroll"><table class="taste-data-table"><thead><tr>${ths}</tr></thead><tbody>\n${trs}\n</tbody></table></div>`;
}

function hubHref(canonicalPath: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}${getLocalizedSeoPagePath35(canonicalPath, locale)}`;
}

function clubHref(venueIdOrSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('clubs', locale)}/${getLocalizedVenueSlug35(venueIdOrSlug, locale)}`;
}

function guideHref(guideId: string, locale: LocaleCode): string {
  const map = GUIDE_100_SLUGS_MAP[guideId] || EXISTING_14_GUIDE_SLUGS_35[guideId];
  const slug = map?.[locale] || map?.en || guideId;
  return `${localePrefix(locale)}/${getLocalizedDir35('guides', locale)}/${slug}`;
}

function linkTag(href: string, label: string, locale: LocaleCode): string {
  return `<a href="${escapeHtml(href, locale)}" class="underline decoration-current/55 underline-offset-4 hover:opacity-75 transition-opacity">${escapeHtml(label, locale)}</a>`;
}

interface RenderedConciergeGuide {
  title: string;
  excerpt: string;
  sections: Array<{ heading: string; content: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

const RENDER_CACHE = new Map<LocaleCode, RenderedConciergeGuide>();

export function getPrivateConciergeLuisLocalePack(locale: LocaleCode): PrivateConciergeGuideLocalePack {
  return PRIVATE_CONCIERGE_LUIS_ALL_35[locale] || PRIVATE_CONCIERGE_LUIS_ALL_35.en;
}

export function getPrivateConciergeLuisDisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  if (guideId !== PRIVATE_CONCIERGE_GUIDE_ID) return null;
  const pack = getPrivateConciergeLuisLocalePack(locale);
  return sanitizeConciergeGuideText(pack.displayHeadline, locale);
}

const DRESS_CODE_ANCHOR_35: Readonly<Record<LocaleCode, string>> = {
  en: 'Milan Club Dress Code & Door Rules',
  it: 'Dress Code e Selezione Club Milano',
  es: 'Dress Code y Selección en Puerta Milán',
  fr: 'Dress Code et Sélection à la Porte Milan',
  de: 'Dresscode und Türpolitik Mailand',
  pt: 'Dress Code e Seleção na Porta Milão',
  nl: 'Dresscode en Deurbeleid Milaan',
  ru: 'Дресс-код и фейсконтроль клубов Милана',
  tr: 'Milano Kulüp Giyim Kuralı ve Kapı Seçimi',
  zh: '米兰夜店着装要求与入场准则',
  ar: 'قواعد اللباس والدخول لنوادي ميلانو',
  bg: 'Дрескод и пропускателен режим в Милано',
  hr: 'Pravila odijevanja i ulaska u klubove Milana',
  cs: 'Dress code a pravidla vstupu v Miláně',
  da: 'Dresscode og dørregler i Milano',
  et: 'Milano klubide riietusreeglid ja sissepääs',
  fi: 'Milanon klubien pukukoodi ja ovivalinta',
  el: 'Κανόνες ένδυσης και εισόδου στο Μιλάνο',
  hu: 'Milánói klubok öltözködési és belépési szabályai',
  ga: 'Cód Éadaigh agus Rialacha Dorais Milano',
  lv: 'Milānas klubu apģērba kods un ieejas noteikumi',
  lt: 'Milano klubų aprangos kodas ir įėjimo taisyklės',
  mt: 'Regoli tal-Ilbies u d-Dħul fil-Klabbs ta’ Milan',
  pl: 'Dress code i selekcja w klubach Mediolanu',
  ro: 'Dress code și selecție la intrare în Milano',
  sk: 'Dress code a pravidlá vstupu v Miláne',
  sl: 'Pravila oblačenja in vstopa v klube v Milanu',
  sv: 'Klädkod och dörregler i Milanos klubbar',
  no: 'Kleskode og dørregler på klubber i Milano',
  is: 'Klæðaburður og dyrareglur í klúbbum Mílanó',
  uk: 'Дрес-код і правила входу в клуби Мілана',
  sq: 'Kodi i veshjes dhe përzgjedhja në hyrje Milano',
  sr: 'Pravila oblačenja i ulaska u klubove u Milanu',
  bs: 'Pravila oblačenja i ulaska u klubove Milana',
  mk: 'Правила за облекување и влез во клубовите во Милано',
};

function renderGuideForLocale(locale: LocaleCode): RenderedConciergeGuide {
  const cached = RENDER_CACHE.get(locale);
  if (cached) return cached;

  const pack = getPrivateConciergeLuisLocalePack(locale);

  const venueLinksStrip = `<p>${linkTag(hubHref('/concierge', locale), pack.conciergeHubAnchor, locale)} · ${linkTag(hubHref('/vip-tables', locale), pack.vipTablesAnchor, locale)} · ${linkTag(hubHref('/clubs', locale), pack.clubsHubAnchor, locale)} · ${linkTag(clubHref('v-justme', locale), 'Just Me Milano', locale)} · ${linkTag(clubHref('v-voya-rooftop', locale), 'Voya Rooftop', locale)} · ${linkTag(clubHref('v-pineta', locale), 'Pineta Milano', locale)} · ${linkTag(clubHref('v-repvblic', locale), 'REPVBLIC Milano', locale)} · ${linkTag(clubHref('v-55-milano', locale), '55 Milano', locale)} · ${linkTag(clubHref('v-mib-milan', locale), 'MIB Milano', locale)}.</p>`;

  const relatedGuidesStrip = `<p>${linkTag(guideHref('g-vip-bottle-prices', locale), pack.vipTablesAnchor, locale)} · ${linkTag(guideHref('g-dress-code', locale), DRESS_CODE_ANCHOR_35[locale] || DRESS_CODE_ANCHOR_35.en, locale)} · ${linkTag(clubHref('v-tocqueville', locale), 'Tocqueville 13', locale)} · ${linkTag(clubHref('v-bobino', locale), 'Bobino Milano', locale)} · ${linkTag(clubHref('v-tom', locale), 'TOM. Milano', locale)}.</p>`;

  const closingCtaHtml = `<p>${escapeHtml(pack.closingCtaLead, locale)} <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4 font-semibold">WhatsApp +39 351 912 7047</a> · <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a> · ${linkTag(hubHref('/concierge', locale), pack.conciergeHubAnchor, locale)}.</p>`;

  const renderedSections = pack.sections.map((sec, idx) => {
    const bulletsHtml = `<ul class="list-disc pl-6 space-y-2 my-4">\n${sec.bullets
      .map((b) => `<li>${escapeHtml(b, locale)}</li>`)
      .join('\n')}\n</ul>`;
    const tableHtml = sec.table ? `\n${renderTableHtml(sec.table, locale)}` : '';
    const extraLinks =
      idx === 0
        ? `\n${venueLinksStrip}`
        : idx === 3
          ? `\n${relatedGuidesStrip}`
          : idx === 5
            ? `\n${closingCtaHtml}`
            : '';

    const content = `<h3>${escapeHtml(sec.h3_1, locale)}</h3>
<p>${escapeHtml(sec.p1, locale)}</p>
<p>${escapeHtml(sec.p2, locale)}</p>
<h3>${escapeHtml(sec.h3_2, locale)}</h3>
<p>${escapeHtml(sec.p3, locale)}</p>
<p>${escapeHtml(sec.p4, locale)}</p>${tableHtml}
<h3>${escapeHtml(sec.h3_3, locale)}</h3>
<p>${escapeHtml(sec.p5, locale)}</p>
${bulletsHtml}${extraLinks}`;

    return {
      heading: sanitizeConciergeGuideText(sec.h2, locale),
      content,
    };
  });

  const renderedFaqs = pack.faqs.map((f) => ({
    question: sanitizeConciergeGuideText(f.question, locale),
    answer: sanitizeConciergeGuideText(f.answer, locale),
  }));

  const out: RenderedConciergeGuide = {
    title: sanitizeConciergeGuideText(pack.title, locale).trim(),
    excerpt: sanitizeConciergeGuideText(pack.excerpt, locale).trim(),
    sections: renderedSections,
    faqs: renderedFaqs,
  };

  RENDER_CACHE.set(locale, out);
  return out;
}

function createLazyLocalizedString(getter: (locale: LocaleCode) => string): LocalizedString {
  const obj = {} as LocalizedString;
  for (const loc of ALL_35_LOCALES) {
    Object.defineProperty(obj, loc, {
      enumerable: true,
      configurable: true,
      get() {
        return getter(loc);
      },
    });
  }
  return obj;
}

export function applyPrivateConciergeLuisGuide20261213(guidesList: Guide[]): void {
  if (guidesList.some((g) => g.id === PRIVATE_CONCIERGE_GUIDE_ID)) return;

  const slugs = (GUIDE_100_SLUGS_MAP[PRIVATE_CONCIERGE_GUIDE_ID] ||
    PRIVATE_CONCIERGE_GUIDE_SLUGS_35) as Record<LocaleCode, string>;

  const sections: GuideSection[] = [0, 1, 2, 3, 4, 5].map((idx) => ({
    id: `${PRIVATE_CONCIERGE_GUIDE_ID}-sec-${idx + 1}`,
    heading: createLazyLocalizedString((loc) => renderGuideForLocale(loc).sections[idx].heading),
    content: createLazyLocalizedString((loc) => renderGuideForLocale(loc).sections[idx].content),
  }));

  const faqs: FAQ[] = [0, 1, 2, 3, 4, 5].map((idx) => ({
    question: createLazyLocalizedString((loc) => renderGuideForLocale(loc).faqs[idx].question),
    answer: createLazyLocalizedString((loc) => renderGuideForLocale(loc).faqs[idx].answer),
  }));

  guidesList.push({
    id: PRIVATE_CONCIERGE_GUIDE_ID,
    slugs: { ...slugs },
    title: createLazyLocalizedString((loc) => renderGuideForLocale(loc).title),
    excerpt: createLazyLocalizedString((loc) => renderGuideForLocale(loc).excerpt),
    sections,
    faqs,
    relatedGenres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.LIVE_MUSIC],
    author: 'Luis · Nightlife Milan Concierge',
    datePublished: '2026-12-13',
    dateModified: '2026-12-13',
    image: '/images/guides-editorial/voya-rooftop-20f.webp',
  });
}
