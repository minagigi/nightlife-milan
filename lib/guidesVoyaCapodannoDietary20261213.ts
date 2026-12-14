// Exclusive Voya-Only Capodanno 2027 Dietary Guides Renderer (g-187 Halal, g-188 Kosher, g-189 Gluten-Free/Vegan/Special Diets)
// Zero non-Voya venues, zero multi-club tables, 100% 35-locale parity.
import { localePrefix, type LocaleCode } from './i18n/localeRegistry';
import { getLocalizedDir35 } from './i18n/dirTokens35';
import { getLocalizedVenueSlug35 } from './i18n/localizedSlugs35';
import { capodannoCategoryPath, capodannoEventPath } from './capodanno/routes';
import { renderVoyaNyeMenuEditorialHtml } from './capodanno/voya35';
import {
  buildLazyOpusGuide,
  escapeOpusHtml,
  opusGuideUrl,
  opusHubUrl,
  opusLinkTag,
  sanitizeOpusText,
  type RenderedOpusGuide,
} from './guidesOpusWaveCommon20261211';
import type { VoyaDietaryGuideLexicon } from './i18n/voyaDietaryTypes20261213';
import { VOYA_DIETARY_20261213_G187_35 } from './i18n/pillarGuide20261213G187';
import { VOYA_DIETARY_20261213_G188_35 } from './i18n/pillarGuide20261213G188';
import { VOYA_DIETARY_20261213_G189_35 } from './i18n/pillarGuide20261213G189';
import { MusicGenre, type Guide } from './types';

const VOYA_RENDER_CACHE = new Map<string, RenderedOpusGuide>();

function clampVoyaSeoTitle(raw: string, locale: LocaleCode): string {
  let t = sanitizeOpusText(raw, locale).replace(/\s+/g, ' ').trim();
  if (!/voya/i.test(t)) t = `${t} · Voya 2027`;
  if (!/2027/.test(t)) t = `${t} 2027`;
  if (t.length < 22) t = `${t} · Voya Rooftop 2027`;
  if (t.length <= 47) return t.replace(/[\s:,;·\-–/]+$/, '').trim();
  const cut = t.slice(0, 46);
  const lastSpace = cut.lastIndexOf(' ');
  t = (lastSpace >= 22 ? cut.slice(0, lastSpace) : cut).replace(/[\s:,;·\-–/&+]+$/, '').trim();
  if (!/voya/i.test(t)) t = `${t.slice(0, 35).trim()} · Voya 2027`;
  return t;
}

function clampVoyaSeoExcerpt(raw: string, locale: LocaleCode): string {
  let e = sanitizeOpusText(raw, locale).replace(/\s+/g, ' ').trim();
  if (e.length < 85) {
    e = `${e} Voya Rooftop Milano · 300 EUR (360 EUR online, 20%).`;
  }
  if (e.length <= 146) return e;
  const cut = e.slice(0, 143);
  const lastSpace = cut.lastIndexOf(' ');
  e = (lastSpace >= 90 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:\-–·]+$/, '').trim();
  if (!/[.。؟]$/.test(e)) e += '.';
  return e;
}

function makeVoyaTable(headers: string[], rows: string[][], locale: LocaleCode, rawLastCol = false): string {
  const ths = headers.map((h) => `<th>${escapeOpusHtml(h, locale)}</th>`).join('');
  const trs = rows
    .map((r) => {
      const tds = r
        .map((cell, idx) => {
          if (rawLastCol && idx === r.length - 1) return `<td class="whitespace-nowrap">${cell}</td>`;
          const cls = idx === 0 ? ' class="font-semibold"' : '';
          return `<td${cls}>${escapeOpusHtml(cell, locale)}</td>`;
        })
        .join('');
      return `<tr>${tds}</tr>`;
    })
    .join('\n');
  return `<div class="taste-table-scroll"><table class="taste-data-table"><thead><tr>${ths}</tr></thead><tbody>\n${trs}\n</tbody></table></div>`;
}

function renderVoyaExclusiveGuide(
  guideId: 'g-187' | 'g-188' | 'g-189',
  lx: VoyaDietaryGuideLexicon,
  locale: LocaleCode,
): RenderedOpusGuide {
  const ck = `${guideId}:${locale}`;
  const hit = VOYA_RENDER_CACHE.get(ck);
  if (hit) return hit;

  const voyaEventHref = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const voyaClubHref = `${localePrefix(locale)}/${getLocalizedDir35('clubs', locale)}/${getLocalizedVenueSlug35('v-voya', locale)}`;
  const nyeHubHref = capodannoCategoryPath('capodanno-2027', locale);
  const singlePassHref = opusHubUrl('/single-pass', locale);

  const siblingIds = (['g-187', 'g-188', 'g-189'] as const).filter((id) => id !== guideId);
  const sibLabels: Record<'g-187' | 'g-188' | 'g-189', string> = {
    'g-187': 'Voya Rooftop Halal 2027',
    'g-188': 'Voya Rooftop Kosher 2027',
    'g-189': 'Voya Rooftop Gluten-Free & Vegan 2027',
  };

  const t1Html = makeVoyaTable(
    [lx.thT1[0], lx.thT1[1], lx.thT1[2], lx.thT1[3]],
    lx.t1Rows.map((r) => [r.courseName, r.officialDish, r.adaptedCertifiedDish, r.protocolNote]),
    locale,
    false,
  );

  const t2Html = makeVoyaTable(
    [lx.thT2[0], lx.thT2[1], lx.thT2[2], 'Voya 2027'],
    lx.t2Rows.map((r, idx) => [
      r.aspect,
      r.details,
      r.priceOrRule,
      opusLinkTag(idx === 1 ? singlePassHref : voyaEventHref, lx.primaryAnc, locale),
    ]),
    locale,
    true,
  );

  const voyaCrossLinks = `<p>${opusLinkTag(voyaEventHref, lx.primaryAnc, locale)} · ${opusLinkTag(voyaClubHref, lx.clubAnc, locale)} · ${opusLinkTag(singlePassHref, 'Voya Rooftop Online Checkout (360 EUR)', locale)} · ${opusLinkTag(opusGuideUrl(siblingIds[0], locale), sibLabels[siblingIds[0]], locale)} · ${opusLinkTag(opusGuideUrl(siblingIds[1], locale), sibLabels[siblingIds[1]], locale)} · ${opusLinkTag(opusGuideUrl('g-156', locale), 'Voya Rooftop 20F Panorama', locale)} · ${opusLinkTag(nyeHubHref, lx.hubAnc, locale)}.</p>`;

  const leadSepPre = locale === 'zh' ? '' : ' ';
  const leadPostTrim = lx.lead_post.trim();
  const leadSepPost = /^[,.;:!?，。、；：？]/.test(leadPostTrim) || locale === 'zh' ? '' : ' ';

  const s1 = `<h3>${escapeOpusHtml(lx.h3_s1_intro, locale)}</h3>
<p>${escapeOpusHtml(lx.lead_pre, locale)}${leadSepPre}${opusLinkTag(voyaEventHref, lx.primaryAnc, locale)}${leadSepPost}${escapeOpusHtml(leadPostTrim, locale)}</p>
<p>${escapeOpusHtml(lx.deep_p2, locale)}</p>
<p>${escapeOpusHtml(lx.deep_p3, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s1_t1, locale)}</h3>
${t1Html}
<h3>${escapeOpusHtml(lx.h3_s1_t2, locale)}</h3>
${t2Html}
${voyaCrossLinks}`;

  const s2 = `<h3>${escapeOpusHtml(lx.h3_s2_1, locale)}</h3>
<p>${escapeOpusHtml(lx.s2_p1, locale)}</p>
${renderVoyaNyeMenuEditorialHtml(locale)}
<h3>${escapeOpusHtml(lx.h3_s2_2, locale)}</h3>
<p>${escapeOpusHtml(lx.s2_p2, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s2_3, locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${lx.s2_bullets.map((b) => `<li>${escapeOpusHtml(b, locale)}</li>`).join('\n')}
</ul>`;

  const s3 = `<h3>${escapeOpusHtml(lx.h3_s3_1, locale)}</h3>
<p>${escapeOpusHtml(lx.s3_p1, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s3_2, locale)}</h3>
<p>${escapeOpusHtml(lx.s3_p2, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s3_3, locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${lx.s3_bullets.map((b) => `<li>${escapeOpusHtml(b, locale)}</li>`).join('\n')}
</ul>`;

  const s4 = `<h3>${escapeOpusHtml(lx.h3_s4_1, locale)}</h3>
<p>${escapeOpusHtml(lx.s4_p1, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s4_2, locale)}</h3>
<p>${escapeOpusHtml(lx.s4_p2, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s4_3, locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${lx.s4_bullets.map((b) => `<li>${escapeOpusHtml(b, locale)}</li>`).join('\n')}
</ul>`;

  const s5 = `<h3>${escapeOpusHtml(lx.h3_s5_1, locale)}</h3>
<p>${escapeOpusHtml(lx.s5_p1, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s5_2, locale)}</h3>
<p>${escapeOpusHtml(lx.s5_p2, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s5_3, locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${lx.s5_bullets.map((b) => `<li>${escapeOpusHtml(b, locale)}</li>`).join('\n')}
</ul>`;

  const footerCta = `<p>${opusLinkTag(voyaEventHref, lx.primaryAnc, locale)} · ${opusLinkTag(voyaClubHref, lx.clubAnc, locale)} · ${opusLinkTag(singlePassHref, 'Checkout Online Voya 2027', locale)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">WhatsApp +39 351 912 7047</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;

  const s6 = `<h3>${escapeOpusHtml(lx.h3_s6_1, locale)}</h3>
<p>${escapeOpusHtml(lx.s6_p1, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s6_2, locale)}</h3>
<p>${escapeOpusHtml(lx.s6_p2, locale)}</p>
<h3>${escapeOpusHtml(lx.h3_s6_3, locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${lx.s6_bullets.map((b) => `<li>${escapeOpusHtml(b, locale)}</li>`).join('\n')}
</ul>
${footerCta}`;

  const faqs = [
    [lx.faq1_q, lx.faq1_a],
    [lx.faq2_q, lx.faq2_a],
    [lx.faq3_q, lx.faq3_a],
    [lx.faq4_q, lx.faq4_a],
    [lx.faq5_q, lx.faq5_a],
    [lx.faq6_q, lx.faq6_a],
  ].map(([q, a]) => ({
    question: sanitizeOpusText(q, locale),
    answer: sanitizeOpusText(a, locale),
  }));

  const out: RenderedOpusGuide = {
    title: clampVoyaSeoTitle(lx.title, locale),
    excerpt: clampVoyaSeoExcerpt(lx.exc, locale),
    sections: [
      { heading: sanitizeOpusText(lx.h2_s1, locale), content: s1 },
      { heading: sanitizeOpusText(lx.h2_s2, locale), content: s2 },
      { heading: sanitizeOpusText(lx.h2_s3, locale), content: s3 },
      { heading: sanitizeOpusText(lx.h2_s4, locale), content: s4 },
      { heading: sanitizeOpusText(lx.h2_s5, locale), content: s5 },
      { heading: sanitizeOpusText(lx.h2_s6, locale), content: s6 },
    ],
    faqs,
  };
  VOYA_RENDER_CACHE.set(ck, out);
  return out;
}

export function getVoyaDietaryDisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  if (guideId === 'g-187') return sanitizeOpusText((VOYA_DIETARY_20261213_G187_35[locale] || VOYA_DIETARY_20261213_G187_35.en).disp, locale);
  if (guideId === 'g-188') return sanitizeOpusText((VOYA_DIETARY_20261213_G188_35[locale] || VOYA_DIETARY_20261213_G188_35.en).disp, locale);
  if (guideId === 'g-189') return sanitizeOpusText((VOYA_DIETARY_20261213_G189_35[locale] || VOYA_DIETARY_20261213_G189_35.en).disp, locale);
  return null;
}

export function applyVoyaCapodannoDietaryGuides20261213(guidesList: Guide[]): void {
  const specs: Array<{
    id: 'g-187' | 'g-188' | 'g-189';
    renderer: (loc: LocaleCode) => RenderedOpusGuide;
    hero: string;
  }> = [
    {
      id: 'g-187',
      renderer: (loc) => renderVoyaExclusiveGuide('g-187', VOYA_DIETARY_20261213_G187_35[loc] || VOYA_DIETARY_20261213_G187_35.en, loc),
      hero: '/images/seo-events/master/voya-rooftop-nye-2027-01.webp',
    },
    {
      id: 'g-188',
      renderer: (loc) => renderVoyaExclusiveGuide('g-188', VOYA_DIETARY_20261213_G188_35[loc] || VOYA_DIETARY_20261213_G188_35.en, loc),
      hero: '/images/seo-events/master/voya-rooftop-nye-2027-03.webp',
    },
    {
      id: 'g-189',
      renderer: (loc) => renderVoyaExclusiveGuide('g-189', VOYA_DIETARY_20261213_G189_35[loc] || VOYA_DIETARY_20261213_G189_35.en, loc),
      hero: '/images/seo-events/master/voya-rooftop-nye-2027-02.webp',
    },
  ];
  for (const sp of specs) {
    if (!guidesList.some((g) => g.id === sp.id)) {
      const built = buildLazyOpusGuide(sp.id, sp.renderer, [MusicGenre.COMMERCIAL, MusicGenre.HOUSE], sp.hero);
      built.datePublished = '2026-12-13';
      built.dateModified = '2026-12-14';
      guidesList.push(built);
    }
  }
}
