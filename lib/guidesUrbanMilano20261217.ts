// g-203 · Serate urban a Milano (17 dic 2026, Luigi: «fare guida tutte le lingue per urban»).
// Programma vero dal calendario settimanale del sito (lib/eventsConfig.ts) e proposta del 26 dicembre:
// Aston × Circle al Madison. Testi in 35 lingue in lib/astonMadison/i18n/<lingua>.json (chiave "guide").
import type { LocaleCode } from './i18n/localeRegistry';
import { capodannoCategoryPath } from './capodanno/routes';
import { MusicGenre, type Guide } from './types';
import {
  buildLazyOpusGuide,
  clampOpusSeoExcerpt,
  clampOpusSeoTitle,
  escapeOpusHtml,
  opusGenreLabel,
  opusGenreUrl,
  opusGuideUrl,
  opusLinkTag,
  sanitizeOpusText,
  type RenderedOpusGuide,
} from './guidesOpusWaveCommon20261211';
import { getAstonMadisonCopy } from './astonMadison/content';
import { astonMadisonEventPath, clubPathBySlug, madisonClubPath } from './astonMadison/paths';

export const URBAN_GUIDE_ID = 'g-203';

export function getUrbanGuideDisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  if (guideId !== URBAN_GUIDE_ID) return null;
  return sanitizeOpusText(getAstonMadisonCopy(locale).guide.disp, locale);
}

const CACHE = new Map<string, RenderedOpusGuide>();

function ul(items: string[], locale: LocaleCode): string {
  return `<ul class="list-disc pl-6 space-y-2 my-4">\n${items.map((b) => `<li>${escapeOpusHtml(b, locale)}</li>`).join('\n')}\n</ul>`;
}

function p(text: string, locale: LocaleCode): string {
  return `<p>${escapeOpusHtml(text, locale)}</p>`;
}

function h3(text: string, locale: LocaleCode): string {
  return `<h3>${escapeOpusHtml(text, locale)}</h3>`;
}

export function renderUrbanGuide(locale: LocaleCode): RenderedOpusGuide {
  const hit = CACHE.get(locale);
  if (hit) return hit;
  const all = getAstonMadisonCopy(locale);
  const g = all.guide;
  const ev = all.event;
  const eventHref = astonMadisonEventPath(locale);
  const venueHref = madisonClubPath(locale);

  const table = `<div class="taste-table-scroll"><table class="taste-data-table"><thead><tr><th>${escapeOpusHtml(g.th_day, locale)}</th><th>${escapeOpusHtml(g.th_night, locale)}</th><th>${escapeOpusHtml(g.th_venue, locale)}</th><th>${escapeOpusHtml(g.th_music, locale)}</th></tr></thead><tbody>
<tr><td class="font-semibold">${escapeOpusHtml(`${g.days.saturday} 26/12`, locale)}</td><td class="font-semibold">Aston × Circle</td><td>${opusLinkTag(eventHref, 'Madison Milano', locale)}</td><td>${escapeOpusHtml(all.g119.row_music, locale)}</td></tr>
${g.rows
  .map(
    (r) =>
      `<tr><td class="font-semibold">${escapeOpusHtml(g.days[r.day] || r.day, locale)}</td><td class="font-semibold">${escapeOpusHtml(r.night, locale)}</td><td>${opusLinkTag(clubPathBySlug(r.slug, locale), r.venue, locale)}</td><td>${escapeOpusHtml(r.music, locale)}</td></tr>`,
  )
  .join('\n')}
</tbody></table></div>`;

  const s1 = `${h3(g.s1_h3_intro, locale)}
${p(g.s1_p1, locale)}
${p(g.s1_p2, locale)}
${h3(g.s1_h3_proposal, locale)}
${p(g.s1_proposal_p, locale)}
<p>${opusLinkTag(eventHref, g.s1_proposal_cta, locale)} · ${opusLinkTag(venueHref, g.s1_venue_cta, locale)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeOpusHtml(ev.wa_cta, locale)} +39 351 912 7047</a>.</p>`;

  const s2 = `${p(g.s2_p1, locale)}
${h3(g.s2_h3_table, locale)}
${table}
${p(g.s2_p2, locale)}`;

  const s3 = `${p(g.s3_p1, locale)}
${p(g.s3_p2, locale)}
${p(g.s3_p3, locale)}
<p>${opusLinkTag(capodannoCategoryPath('capodanno-latino-reggaeton-hiphop-milano', locale), g.s3_p3_cta, locale)} · ${opusLinkTag(eventHref, 'Aston × Circle · Madison Milano', locale)}.</p>
${h3(g.s3_h3_bullets, locale)}
${ul(g.s3_bullets, locale)}`;

  const s4 = `${p(g.s4_p1, locale)}
${p(g.s4_p2, locale)}
${h3(g.s4_h3_bullets, locale)}
${ul(g.s4_bullets, locale)}
<p>${opusLinkTag(opusGenreUrl('reggaeton', locale), opusGenreLabel('reggaeton', 'Reggaeton', locale), locale)} · ${opusLinkTag(opusGenreUrl('hip-hop', locale), opusGenreLabel('hip-hop', 'Hip-Hop', locale), locale)} · ${opusLinkTag(opusGuideUrl('g-119', locale), ev.guide_cta_reggaeton, locale)}.</p>`;

  const s5 = `${p(g.s5_p1, locale)}
${p(g.s5_p2, locale)}
${h3(g.s5_h3_bullets, locale)}
${ul(g.s5_bullets, locale)}`;

  const s6 = `${p(g.s6_p1, locale)}
<ol class="list-decimal pl-6 space-y-2 my-4">
${g.s6_steps.map((st) => `<li>${escapeOpusHtml(st, locale)}</li>`).join('\n')}
</ol>
${p(g.s6_p2, locale)}
<p>${opusLinkTag(eventHref, g.s1_proposal_cta, locale)} · ${opusLinkTag(venueHref, g.s1_venue_cta, locale)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">WhatsApp +39 351 912 7047</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;

  const out: RenderedOpusGuide = {
    title: clampOpusSeoTitle(g.title, locale),
    excerpt: clampOpusSeoExcerpt(g.exc, locale),
    sections: [
      { heading: sanitizeOpusText(g.h2_s1, locale), content: s1 },
      { heading: sanitizeOpusText(g.h2_s2, locale), content: s2 },
      { heading: sanitizeOpusText(g.h2_s3, locale), content: s3 },
      { heading: sanitizeOpusText(g.h2_s4, locale), content: s4 },
      { heading: sanitizeOpusText(g.h2_s5, locale), content: s5 },
      { heading: sanitizeOpusText(g.h2_s6, locale), content: s6 },
    ],
    faqs: g.faq.slice(0, 6).map(([q, a]) => ({ question: sanitizeOpusText(q, locale), answer: sanitizeOpusText(a, locale) })),
  };
  CACHE.set(locale, out);
  return out;
}

export function applyUrbanGuide20261217(guidesList: Guide[]): void {
  if (guidesList.some((x) => x.id === URBAN_GUIDE_ID)) return;
  const guide = buildLazyOpusGuide(
    URBAN_GUIDE_ID,
    renderUrbanGuide,
    [MusicGenre.REGGAETON, MusicGenre.HIP_HOP, MusicGenre.COMMERCIAL],
    '/images/guides-editorial/urban-milano-madison-consolle-dj.webp',
  );
  guide.datePublished = '2026-12-17';
  guide.dateModified = '2026-12-17';
  guidesList.push(guide);
}
