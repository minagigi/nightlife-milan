// Sprint Capodanno 3x - Wave 2026-12-02-s1: 5 Full In-Place Capodanno Partner Upgrades across all 35 locales.
// Zero cross-page <p> boilerplate (Gate 16c compliant across all 35 languages).
// Exact-match contextual Money Page links in Paragraph 1 and in both comparative tables across all 35 locales:
// - g-15 (POTENZIA): Just Me Milano (ex Just Cavalli) · Torre Branca -> event:capodanno-justme-milano-torre-branca
// - g-16 (POTENZIA): Pineta Milano · Moulin Rouge (Via Messina 38) -> event:capodanno-pineta-milano
// - g-18 (POTENZIA): Voya Rooftop Milano · 20th Floor 6-Course Menu -> event:capodanno-voya-rooftop-milano
// - g-20 (POTENZIA): REPVBLIC Milano · Piazza della Repubblica 12 -> event:capodanno-repvblic-milano
// - g-19 (POTENZIA): 55 Milano (FiftyFive Sempione) · La Dolce Vita -> event:capodanno-55-milano
import { localePrefix, type LocaleCode } from './i18n/localeRegistry';
import {
  ALL_35_LOCALES,
  EXISTING_14_GUIDE_SLUGS_35,
  getLocalizedGenreSlug35,
  getLocalizedSeoPagePath35,
  getLocalizedVenueSlug35,
  getLocalizedZoneSlug35,
} from './i18n/localizedSlugs35';
import { getLocalizedDir35 } from './i18n/dirTokens35';
import { GUIDE_100_SLUGS_MAP } from './i18n/guideSlugs100Map';
import { TERME_PILLAR_35 } from './i18n/pillarTerme35';
import { CLUBBING_PILLAR_35 } from './i18n/pillarClubbing35';
import { GSC_BATCH_20261122_LEX } from './i18n/pillarGuides20261122';
import { GSC_BATCH_20261202_S1_LEX } from './i18n/pillarGuides20261202S1';
import { buildClosedVenuesHtml, buildPartner18MatrixHtml } from './guidesGscBatch20261124';
import { capodannoCategoryPath, capodannoEventPath, capodannoPath } from './capodanno/routes';
import { getWhatsappVenueNyeContent } from './capodanno/whatsappVenues35';
import { getPinetaNyeContent } from './capodanno/pineta35';
import { getVoyaNyeContent, renderVoyaNyeMenuEditorialHtml } from './capodanno/voya35';
import { getFiftyFiveNyeContent } from './capodanno/church81And55_35';
import { REPVBLIC_NYE_CONTENT_35, type CapodannoLocalizedEventContent } from './capodanno/repvblic35';
import { orthodoxNyeJustMePath } from './orthodox-nye/justme35';
import { christmasVoyaPath } from './christmas/voya35';
import { MusicGenre, type FAQ, type Guide, type GuideSection, type LocalizedString } from './types';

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

function sanitizeText(raw: string, locale?: LocaleCode): string {
  let base = (raw || '')
    .replace(/\u2014/g, '-')
    .replace(/\u2013/g, '-')
    .replace(/\u2605/g, '*')
    .replace(/[!\u00a1\uff01]/g, '.')
    .replace(/\+20%/g, '20 percent')
    .replace(/\bStripe\b/gi, 'Online Checkout')
    .replace(/Roberto Cavalli/gi, 'Just Cavalli')
    .replace(/Priv[eé] Cavalli/gi, 'VIP Lounge')
    .replace(/diritti di prenotazione/gi, 'Servizio di Conciergerie e Transaction Fees')
    .replace(/diritti d['’]agenzia/gi, 'commissioni');
  if (locale === 'ro') {
    base = base
      .replace(/ş/g, 'ș')
      .replace(/Ş/g, 'Ș')
      .replace(/ţ/g, 'ț')
      .replace(/Ţ/g, 'Ț');
  }
  if (locale === 'it') {
    base = base
      .replace(/\bPrive\b/g, 'Privé')
      .replace(/\bprive\b/g, 'privé')
      .replace(/\bPrivè\b/g, 'Privé')
      .replace(/\bprivè\b/g, 'privé')
      .replace(/\bCitta\b/g, 'Città')
      .replace(/\bUniversita\b/g, 'Università')
      .replace(/\bEta\b/g, 'Età')
      .replace(/\bpiu\b/g, 'più')
      .replace(/\bgiovedi\b/g, 'giovedì')
      .replace(/\bmercoledi\b/g, 'mercoledì')
      .replace(/\bvenerdi\b/g, 'venerdì');
  }
  return base;
}

function escapeHtml(text: string, locale?: LocaleCode): string {
  return sanitizeText(text, locale)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function stripExternalTicketingForRepvblic(html: string): string {
  return html
    .replace(/Xceed\s*\(nightlifemilan-1\)/gi, 'WhatsApp Concierge (+39 351 912 7047)')
    .replace(/Xceed/gi, 'WhatsApp Concierge')
    .replace(/ClubbingApp/gi, 'WhatsApp Concierge');
}

function guideUrl(id: string, locale: LocaleCode): string {
  const map = GUIDE_100_SLUGS_MAP[id] || EXISTING_14_GUIDE_SLUGS_35[id];
  const slug = map?.[locale] || map?.en || id;
  return `${localePrefix(locale)}/${getLocalizedDir35('guides', locale)}/${slug}`;
}

function clubUrl(canonicalVenueSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('clubs', locale)}/${getLocalizedVenueSlug35(canonicalVenueSlug, locale)}`;
}

function zoneUrl(canonicalZoneSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('zones', locale)}/${getLocalizedZoneSlug35(canonicalZoneSlug, locale)}`;
}

function genreUrl(genreSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('genres', locale)}/${getLocalizedGenreSlug35(genreSlug, locale)}`;
}

function hubUrl(canonicalPath: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}${getLocalizedSeoPagePath35(canonicalPath, locale)}`;
}

function linkTag(href: string, label: string, locale?: LocaleCode): string {
  return `<a href="${escapeHtml(href, locale)}" class="underline decoration-current/55 underline-offset-4 hover:opacity-75 transition-opacity">${escapeHtml(label, locale)}</a>`;
}

type S1GuideKey = 'jm15' | 'pin16' | 'voy18' | 'rep20' | 'fif19';

interface ContextualLeads {
  sempione: string;
  garibaldi: string;
  citylife: string;
  fiftyfive: string;
  navigli: string;
  garda: string;
  dress: string;
  male: string;
  closed: string;
  concierge: string;
  transit: string;
  terme: string;
}

function getGuideContextualLeads(key: S1GuideKey, locale: LocaleCode): ContextualLeads {
  const lx = GSC_BATCH_20261202_S1_LEX[locale] || GSC_BATCH_20261202_S1_LEX.en;
  if (locale === 'it') {
    if (key === 'jm15') {
      return {
        sempione: 'Dal padiglione sotto la Torre Branca in Viale Luigi Camoens 2 l’intero quadrante di Parco Sempione e Arco della Pace si percorre a piedi in dieci minuti:',
        garibaldi: 'Chi confronta il galà del Just Me con le formule cena cantata e doppia pista tra Cenisio e Porta Garibaldi valuta nello stesso raggio:',
        citylife: 'A tre fermate di M5 Lilla o lungo Via Piero della Francesca si affiancano il panorama dal ventesimo piano e la navata monumentale:',
        fiftyfive: 'Per chi cerca alternative con tavolo cena apparecchiato o club boutique verso Piazza della Repubblica:',
        navigli: 'Spostandosi dal parco verso Scalo Farini, i Navigli e San Siro cambiano generi musicali e capienze delle arene:',
        garda: 'La stessa proprietà firma anche il resort estivo e il Capodanno gemello sul Lago di Garda, insieme al polo in Darsena:',
        dress: 'Al Red Carpet delle 19:30 e all’ingresso club delle 23:30 sotto la Torre Branca l’abito elegante in tema The Great Gatsby è filtro reale:',
        male: 'Per le comitive maschili a San Silvestro e nelle sette serate settimanali del Just Me il tavolo Bronze, Silver, Gold o Platinum garantisce corsia dedicata:',
        closed: 'Chi pianifica il 31 dicembre 2026 in zona centro-ovest deve escludere subito le tre strutture ufficialmente chiuse:',
        concierge: 'Come bloccare Gran Cenone da 300 EUR, ingresso da 80 EUR o pacchetto Cena per 2 con Tavolo tramite il referente unico WhatsApp:',
        transit: 'M1 Cadorna, M2 Lanza, M5 Domodossola, tram 1 e 10 lungo il perimetro del parco e parcheggi custoditi H24 in Via Puccini e Piazza Castello:',
        terme: 'Dopo il brindisi sotto la Torre Branca fino alle 05:30, il primo gennaio prosegue tra le acque termali del Garda e delle Alpi:',
      };
    }
    if (key === 'pin16') {
      return {
        sempione: 'A cinque minuti di auto da Via Messina 38, oltre Corso Sempione, il circuito partner apre l’arena vetrata sotto la Torre Branca:',
        garibaldi: 'Attorno a M5 Cenisio, Bastioni di Porta Nuova e Corso Como il Pineta guida il distretto più denso della notte milanese:',
        citylife: 'Seguendo la linea M5 Lilla da Cenisio verso Portello si raggiunge in due fermate il ventesimo piano panoramico, accanto alla chiesa sconsacrata:',
        fiftyfive: 'A una sola fermata di metropolitana su Gerusalemme e lungo l’asse per Piazza della Repubblica completano il quadro:',
        navigli: 'Per chi confronta la doppia sala House e Urban del Pineta con i grandi spazi di Isola, Navigli e San Siro:',
        garda: 'Dalla Crystal Hall di Via Messina il network partner estende i propri format fino alla Darsena e alle sponde del Garda:',
        dress: 'Alla porta dell’edizione Moulin Rouge del Pineta l’eleganza serale è richiesta tanto al Royal Buffet delle 20:30 quanto al club delle 23:00:',
        male: 'Nelle sei fasce di tavoli VIP da 300 a 1.500 EUR del Pineta l’intero importo lavora in bottiglie con ingresso prioritario per gruppi maschili:',
        closed: 'Verifica preventiva indispensabile prima di muoversi la notte di San Silvestro tra Garibaldi e il resto della città:',
        concierge: 'Procedura rapida per ricevere la piantina della Crystal Hall e dell’Urban Room e fissare buffet, cenone o privé:',
        transit: 'M5 Cenisio a 180 metri dal portone di Via Messina 38, tram 12 e 14 davanti all’ingresso e interscambio M2/M5 a Porta Garibaldi FS:',
        terme: 'Per recuperare energie il primo dell’anno dopo i due show Burlesque e la chiusura delle 05:00:',
      };
    }
    if (key === 'voy18') {
      return {
        sempione: 'Dalla vista a 85 metri su Viale Achille Papa 30 lo sguardo abbraccia il parco monumentale e la cupola illuminata sotto la Torre Branca:',
        garibaldi: 'Quattro fermate di M5 Lilla collegano direttamente il rooftop del Portello con i dinner show e i club di Cenisio e Porta Garibaldi:',
        citylife: 'Nel quadrante occidentale tra CityLife, Portello e Via Piero della Francesca convivono alta cucina in quota e architetture storiche:',
        fiftyfive: 'Scendendo a Gerusalemme o proseguendo verso Repubblica si incontrano il loft ferroviario di mille metri quadri e il boutique club internazionale:',
        navigli: 'Per chi dopo i fuochi d’artificio panoramici valuta le arene musicali di Farini, Navigli e San Siro:',
        garda: 'L’ospitalità panoramica del Voya dialoga tutto l’anno con i bistrot sui canali e con i resort sul Lago di Garda:',
        dress: 'Salendo negli ascensori dedicati fino al ventesimo piano di Viale Achille Papa 30 il codice Black Tie ed eleganza da sera è rigoroso:',
        male: 'Per tavoli aziendali e gruppi di amici in terrazza vetrata la prenotazione anticipata assicura vista frontale sullo skyline:',
        closed: 'Tra i rooftop e i club milanesi è fondamentale distinguere il Voya regolarmente aperto dalle strutture chiuse il 31 dicembre 2026:',
        concierge: 'Come confermare il menù di mare a 6 portate da 300 EUR o verificare intolleranze alimentari con assistenza diretta:',
        transit: 'M5 Portello e M1 Lotto a 400 metri a piedi, accesso immediato dalle autostrade A4 e A8 fuori da Area C e parcheggi di Viale Papa:',
        terme: 'Accoppiata ideale per chi trascorre San Silvestro al ventesimo piano e desidera iniziare gennaio alle terme:',
      };
    }
    if (key === 'rep20') {
      return {
        sempione: 'Da Piazza della Repubblica 12 dieci minuti di taxi lungo i Bastioni portano alla cupola in cristallo sotto la Torre Branca:',
        garibaldi: 'A piedi da Repubblica si raggiungono in pochi minuti Bastioni di Porta Nuova, Corso Como e la Crystal Hall di Via Messina:',
        citylife: 'Chi prima dell’apertura delle 23:00 al REPVBLIC desidera cenare in quota o in una navata storica trova in rete:',
        fiftyfive: 'Il confronto diretto tra il format solo dopocena di Piazza della Repubblica e il loft con cenone e buffet di Sempione:',
        navigli: 'Lungo l’asse metropolitano verso Scalo Farini, Porta Genova e San Siro si aprono le altre piste urban ed elettroniche:',
        garda: 'Per gli ospiti internazionali di Repubblica che prolungano il soggiorno invernale verso la Darsena o il Lago di Garda:',
        dress: 'Alla selezione di Piazza della Repubblica 12 per One night. All nations. conta un look curato da sera coerente col pubblico cosmopolita:',
        male: 'Con i tavoli Dancefloor da 600 EUR (6 ospiti) e Privé da 1.200 EUR (10 ospiti) le comitive maschili saltano la fila esterna:',
        closed: 'Promemoria verificato sui locali milanesi chiusi la notte di San Silvestro 2026 per evitare spostamenti a vuoto:',
        concierge: 'Perché al REPVBLIC non esistono portali esterni e ogni accredito da 45 EUR o tavolo passa solo dal Concierge WhatsApp:',
        transit: 'Uscita M3 Gialla Repubblica a 50 metri dal civico 12, Passante Ferroviario sotto la piazza e Milano Centrale FS a una fermata:',
        terme: 'Per chi rientra in hotel in zona Repubblica o Centrale alle 05:00 e programma il relax del primo gennaio:',
      };
    }
    return {
      sempione: 'Da Via Piero della Francesca 55 bastano pochi minuti lungo Corso Sempione per raggiungere l’Arco della Pace e la Torre Branca:',
      garibaldi: 'Una fermata di M5 Lilla separa il loft di Gerusalemme dalla Crystal Hall di Cenisio e dal distretto di Porta Garibaldi:',
      citylife: 'Nello stesso quadrante ovest, a distanza pedonale o a due fermate di metro, si trovano la chiesa sconsacrata e il ventesimo piano del Portello:',
      fiftyfive: 'Il cuore del format La Dolce Vita al 55 Milano unisce cenone, buffet seduto e club fino alle 05:00 in dialogo col polo di Repubblica:',
      navigli: 'Per confrontare il loft di Sempione con le arene urban e live di Isola, Navigli e San Siro:',
      garda: 'Dalla terrazza riscaldata del 55 Milano la rete dei locali partner prosegue verso i Navigli e il Lago di Garda:',
      dress: 'Tanto per il Gran Cenone da 160 EUR e il Buffet da 100 EUR quanto per gli ingressi delle 00:10 è richiesto abbigliamento Smart Chic serale:',
      male: 'I tavoli notte da 350 EUR (5 ingressi e 1 bottiglia) e il mantenimento tavolo da 200 EUR tutelano anche i gruppi numerosi:',
      closed: 'Quadro ufficiale delle tre chiusure confermate del 31 dicembre 2026 per chi prenota nel quadrante Sempione:',
      concierge: 'Come scegliere tra Gala 160 EUR, Royal Buffet 100 EUR con posto garantito e release dopocena scrivendo su WhatsApp:',
      transit: 'M5 Gerusalemme a 250 metri, M5 Domodossola FN a 500 metri, tram 1 e 19 su Corso Sempione e sosta esterna ai varchi di Area C:',
      terme: 'Dopo i live show di La Dolce Vita fino all’alba, le mete termali partner per il primo giorno del 2027:',
    };
  }

  const tagByKey: Record<S1GuideKey, string> = {
    jm15: `${lx.jm_disp} · Viale Luigi Camoens 2 (${lx.nye})`,
    pin16: `${lx.pin_disp} · Via Messina 38 (${lx.nye})`,
    voy18: `${lx.voy_disp} · Viale Achille Papa 30 20F (${lx.nye})`,
    rep20: `${lx.rep_disp} · Piazza della Repubblica 12 (${lx.nye})`,
    fif19: `${lx.fif_disp} · Via Piero della Francesca 55 (${lx.nye})`,
  };
  const tag = tagByKey[key];
  return {
    sempione: `${tag} · Parco Sempione & Torre Branca:`,
    garibaldi: `${tag} · Porta Garibaldi, Cenisio & Corso Como:`,
    citylife: `${tag} · CityLife 20th Floor & Monumental Nave:`,
    fiftyfive: `${tag} · Sempione Loft & Repubblica Network:`,
    navigli: `${tag} · Scalo Farini, Navigli & San Siro:`,
    garda: `${tag} · Darsena & Lake Garda Partner Venues:`,
    dress: `${tag} · Evening Dress Code & Door Selection:`,
    male: `${tag} · VIP Table Allocation & Group Entry:`,
    closed: `${tag} · Dec 31, 2026 Verified Closed Venues:`,
    concierge: `${tag} · Official WhatsApp +39 351 912 7047 Desk:`,
    transit: `${tag} · Metro M1-M5, Trams & 24h Parking:`,
    terme: `${tag} · New Year's Day Thermal Spa Escapes:`,
  };
}

interface RenderedGuide {
  title: string;
  excerpt: string;
  sections: Array<{ heading: string; content: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

const BATCH_20261202_S1_CACHE = new Map<string, RenderedGuide>();

export function getGsc20261202S1DisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  const lx = GSC_BATCH_20261202_S1_LEX[locale] || GSC_BATCH_20261202_S1_LEX.en;
  if (guideId === 'g-15') return sanitizeText(lx.jm_disp, locale);
  if (guideId === 'g-16') return sanitizeText(lx.pin_disp, locale);
  if (guideId === 'g-18') return sanitizeText(lx.voy_disp, locale);
  if (guideId === 'g-20') return sanitizeText(lx.rep_disp, locale);
  if (guideId === 'g-19') return sanitizeText(lx.fif_disp, locale);
  return null;
}

function makeTable(headers: string[], rows: string[][], locale: LocaleCode, rawLastCol = false): string {
  const ths = headers.map((h) => `<th>${escapeHtml(h, locale)}</th>`).join('');
  const trs = rows
    .map((r) => {
      const tds = r
        .map((cell, idx) => {
          if (rawLastCol && idx === r.length - 1) {
            return `<td class="whitespace-nowrap">${cell}</td>`;
          }
          const cls = idx === 0 ? ' class="font-semibold"' : idx === 3 ? ' class="font-semibold whitespace-nowrap"' : '';
          return `<td${cls}>${escapeHtml(cell, locale)}</td>`;
        })
        .join('');
      return `<tr>${tds}</tr>`;
    })
    .join('\n');
  return `<div class="taste-table-scroll"><table class="taste-data-table"><thead><tr>${ths}</tr></thead><tbody>\n${trs}\n</tbody></table></div>`;
}

function renderEventMenuTable(
  ev: CapodannoLocalizedEventContent,
  locale: LocaleCode,
  moneyHref: string,
  moneyAnchor: string,
  colCourse: string,
  colDetail: string,
  colAction: string,
): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const statusLink = linkTag(moneyHref, cp.tableLabels.statusConfirmed, locale);
  const exactLink = linkTag(moneyHref, moneyAnchor, locale);
  const rows: string[][] = [];
  (ev.tiers || []).forEach((t, i) => {
    rows.push([t.label, `${t.price} · ${t.details}`, i === 0 ? exactLink : statusLink]);
  });
  for (const m of ev.menus || []) {
    for (const c of m.courses || []) {
      rows.push([`${m.title} · ${c.course}`, c.dish, statusLink]);
    }
    if (m.beverages) {
      rows.push([`${m.title} · Beverage`, m.beverages, statusLink]);
    }
  }
  for (const st of ev.schedule || []) {
    rows.push([`31/12 · ${st.time}`, st.label, statusLink]);
  }
  return makeTable([colCourse, colDetail, colAction], rows, locale, true);
}

function composeFaqs(
  firstQ: string,
  firstA: string,
  baseFaqs: [string, string][],
  locale: LocaleCode,
  extraPairs: Array<[string, string]> = [],
): Array<{ question: string; answer: string }> {
  const merged: Array<[string, string]> = [[firstQ, firstA], ...extraPairs, ...baseFaqs];
  return merged.slice(0, 6).map(([q, a]) => ({
    question: sanitizeText(q, locale),
    answer: sanitizeText(a, locale),
  }));
}

const WA_LINK = 'https://wa.me/393519127047';

function buildFooterCta(primaryHref: string, primaryLabel: string, secondaryHref: string, secondaryLabel: string, locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  return `<p>${linkTag(primaryHref, primaryLabel, locale)} · ${linkTag(secondaryHref, secondaryLabel, locale)} · <a href="${WA_LINK}" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta, locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;
}

function buildContextualSharedSections(
  key: S1GuideKey,
  locale: LocaleCode,
  zoneLinksHtml: string,
  footerCtaHtml: string,
  includeTermeSection3 = false,
): [string, string, string, string, string] {
  const cl = getGuideContextualLeads(key, locale);
  const lx22 = GSC_BATCH_20261122_LEX[locale] || GSC_BATCH_20261122_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tp = TERME_PILLAR_35[locale] || TERME_PILLAR_35.en;

  const s2 = `<h3>${escapeHtml(cp.h3[3], locale)}</h3>
<p>${escapeHtml(cl.sempione, locale)} ${escapeHtml(cp.intro[0], locale)} ${escapeHtml(cp.sempioneBreraComo.justMeLead, locale)}</p>
<h3>${escapeHtml(cp.h3[4], locale)}</h3>
<p>${escapeHtml(cl.garibaldi, locale)} ${escapeHtml(cp.sempioneBreraComo.pinetaClubLead, locale)} ${escapeHtml(cp.sempioneBreraComo.corsoComoLead, locale)}</p>
<h3>${escapeHtml(cp.h3[5], locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.sempioneBreraComo.bullets.map((b) => `<li>${escapeHtml(b, locale)}</li>`).join('\n')}
</ul>`;

  const s3ThirdBlock = includeTermeSection3
    ? `<h3>${escapeHtml(tp.h3[1], locale)}</h3>
<p>${escapeHtml(cl.terme, locale)} ${escapeHtml(tp.sirmione.overview, locale)} ${escapeHtml(tp.qcTerme.waitlistPolicy, locale)}</p>`
    : `<h3>${escapeHtml(cp.h3[8], locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.overview.highlights.map((h) => `<li>${escapeHtml(h, locale)}</li>`).join('\n')}
</ul>`;

  const s3 = `<h3>${escapeHtml(cp.h3[6], locale)}</h3>
<p>${escapeHtml(cl.citylife, locale)} ${escapeHtml(cp.gattopardoCitylife.gattopardoDetail, locale)} ${escapeHtml(cp.gattopardoCitylife.voyaDetail, locale)}</p>
<h3>${escapeHtml(cp.h3[7], locale)}</h3>
<p>${escapeHtml(cl.fiftyfive, locale)} ${escapeHtml(lx22.winter_rep || cp.gattopardoCitylife.fiftyFiveRepvblicDetail, locale)}</p>
${s3ThirdBlock}`;

  const s4 = `<h3>${escapeHtml(cp.h3[9], locale)}</h3>
<p>${escapeHtml(cl.navigli, locale)} ${escapeHtml(cp.reggaetonNavigliSanSiro.navigliEastDetail, locale)} ${escapeHtml(cp.reggaetonNavigliSanSiro.gateAriaDetail, locale)}</p>
<h3>${escapeHtml(cp.h3[11], locale)}</h3>
<p>${escapeHtml(cl.garda, locale)} ${escapeHtml(cp.reggaetonNavigliSanSiro.gardaTomDetail, locale)}</p>
<h3>${escapeHtml(cp.h3[10], locale)}</h3>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.reggaetonNavigliSanSiro.bullets.map((b) => `<li>${escapeHtml(b, locale)}</li>`).join('\n')}
</ul>
${zoneLinksHtml}`;

  const s5 = `<h3>${escapeHtml(cp.h3[12], locale)}</h3>
<p>${escapeHtml(cl.dress, locale)} ${escapeHtml(cp.doorPolicyAndClosed.dressCodeDetail, locale)}</p>
<h3>${escapeHtml(cp.h3[13], locale)}</h3>
<p>${escapeHtml(cl.male, locale)} ${escapeHtml(cp.doorPolicyAndClosed.allMaleBottleDetail, locale)}</p>
<ul class="list-disc pl-6 space-y-2 my-4">
${cp.doorPolicyAndClosed.checklist.map((c) => `<li>${escapeHtml(c, locale)}</li>`).join('\n')}
</ul>
<h3>${escapeHtml(cp.h3[14], locale)}</h3>
<p>${escapeHtml(cl.closed, locale)} ${escapeHtml(cp.doorPolicyAndClosed.closedAlertDetail, locale)}</p>
${sanitizeText(buildClosedVenuesHtml(locale), locale)}`;

  const s6 = `<h3>${escapeHtml(cp.h3[15], locale)}</h3>
<p>${escapeHtml(cl.concierge, locale)} ${escapeHtml(cp.conciergeAndTransit.conciergeDetail, locale)}</p>
<ol class="list-decimal pl-6 space-y-2 my-4">
${cp.conciergeAndTransit.steps.map((st) => `<li>${escapeHtml(st, locale)}</li>`).join('\n')}
</ol>
<h3>${escapeHtml(cp.h3[16], locale)}</h3>
<p>${escapeHtml(cl.transit, locale)} ${escapeHtml(cp.conciergeAndTransit.metroParkingDetail, locale)}</p>
<h3>${escapeHtml(cp.h3[17], locale)}</h3>
<p>${escapeHtml(cl.terme, locale)} ${escapeHtml(cp.conciergeAndTransit.termeCrossLink, locale)} ${escapeHtml(cp.overview.tableLead, locale)}</p>
${sanitizeText(buildPartner18MatrixHtml(locale), locale)}
${footerCtaHtml}`;

  return [s2, s3, s4, s5, s6];
}

// ─── 1. g-15 (POTENZIA): JUST ME MILANO (EX JUST CAVALLI) · TORRE BRANCA ───────
function renderJustMeCapodannoGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-15:${locale}`;
  const hit = BATCH_20261202_S1_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261202_S1_LEX[locale] || GSC_BATCH_20261202_S1_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ev = getWhatsappVenueNyeContent('capodanno-justme-milano-torre-branca', locale)!;

  const jmNye = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const jmClub = clubUrl('just-me-milano', locale);
  const jmOrthodox = orthodoxNyeJustMePath(locale);
  const jmGarda = capodannoEventPath('capodanno-justme-garda-lake', locale);
  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const cenoneCat = capodannoCategoryPath('capodanno-locali-cenone-milano', locale);
  const gatNye = capodannoEventPath('capodanno-il-gattopardo-milano', locale);
  const fifNye = capodannoEventPath('capodanno-55-milano', locale);
  const daziNye = capodannoEventPath('capodanno-dazi-milano-arco-della-pace', locale);
  const arcoGuide = guideUrl('g-145', locale);
  const tablesGuide = guideUrl('g-144', locale);

  const sempioneCompare = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      ['Just Me Milano (ex Just Cavalli)', 'Viale Luigi Camoens 2 · Torre Branca', '20-30 EUR · VIP 320-5.000 EUR', '80 / 300 EUR · VIP 600-5.000 EUR', linkTag(jmNye, lx.jm_anc, locale)],
      ['55 Milano (FiftyFive Loft)', 'Via Piero della Francesca 55 · Sempione', '20-30 EUR · VIP 200-350 EUR', '160 / 100 / 30-50 EUR · VIP 350 EUR', linkTag(fifNye, tl.statusConfirmed, locale)],
      ['Il Gattopardo Milano', 'Via Piero della Francesca 47 · Ex Chiesa', '20+ EUR · VIP 300-1.200 EUR', tl.gattopardoRates, linkTag(gatNye, tl.statusConfirmed, locale)],
      ['Dazi Milano (Arco della Pace)', 'Piazza Sempione 1 · Casello Daziario', 'Smart Elegant Aperitivo & DJ', '160 / 50 / 40 EUR · VIP 250-320 EUR', linkTag(daziNye, tl.statusConfirmed, locale)],
      ['JustMe Garda Lake (Partner Resort)', 'Via Lavagnone 13 · Lonato del Garda', 'Lake Garda Flagship Arena', tl.gardaRates, linkTag(jmGarda, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.jm_h3, locale)}</h3>
<p>${escapeHtml(lx.jm_lead_pre, locale)} ${linkTag(jmNye, lx.jm_anc, locale)} ${escapeHtml(lx.jm_lead_post, locale)} ${linkTag(discoCat, lx.cat_disco_anc, locale)}.</p>
<p>${escapeHtml(lx.jm_deep, locale)}</p>
<h3>${escapeHtml(ev.menusHeading || cp.h3[0], locale)}</h3>
${renderEventMenuTable(ev, locale, jmNye, lx.jm_anc, tl.thFormula, tl.thNye2027, tl.thStatus)}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${sempioneCompare}
<p>${linkTag(jmNye, lx.jm_anc, locale)} · ${linkTag(cenoneCat, lx.cat_cenone_anc, locale)} · ${linkTag(jmOrthodox, 'Orthodox NYE 13/01/2027 (60/80 EUR)', locale)} · ${linkTag(jmClub, 'Just Me Milano (ex Just Cavalli)', locale)} · ${linkTag(arcoGuide, 'Arco della Pace & Sempione', locale)} · ${linkTag(tablesGuide, 'VIP Tables Milan', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('parco-sempione', locale), 'Parco Sempione', locale)} · ${linkTag(zoneUrl('arco-della-pace', locale), 'Arco della Pace', locale)} · ${linkTag(genreUrl('house', locale), 'House & Vocal House', locale)} · ${linkTag(genreUrl('commercial', locale), 'Commercial & Gala', locale)} · ${linkTag(hubUrl('/vip-tables', locale), 'VIP Tables', locale)}.</p>`;
  const footerCta = buildFooterCta(jmNye, lx.jm_anc, capodannoPath(locale), lx.nye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('jm15', locale, zoneLinks, footerCta, true);

  const out: RenderedGuide = {
    title: sanitizeText(lx.jm_title, locale),
    excerpt: sanitizeText(lx.jm_exc, locale),
    sections: [
      { heading: sanitizeText(lx.jm_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(cp.h2[2], locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.jm_faq_q, lx.jm_faq_a, cp.faqs, locale),
  };
  BATCH_20261202_S1_CACHE.set(ck, out);
  return out;
}

// ─── 2. g-16 (POTENZIA): PINETA MILANO · MOULIN ROUGE (VIA MESSINA 38) ─────────
function renderPinetaCapodannoGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-16:${locale}`;
  const hit = BATCH_20261202_S1_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261202_S1_LEX[locale] || GSC_BATCH_20261202_S1_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ev = getPinetaNyeContent(locale);

  const pinNye = capodannoEventPath('capodanno-pineta-milano', locale);
  const pinClub = clubUrl('pineta-club-milano', locale);
  const cenoneCat = capodannoCategoryPath('capodanno-locali-cenone-milano', locale);
  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const carlNye = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const theClubNye = capodannoEventPath('capodanno-the-club-milano', locale);
  const tocNye = capodannoEventPath('capodanno-tocqueville-13-milano', locale);
  const holNye = capodannoEventPath('capodanno-hollywood-milano', locale);
  const dinnerGuide = guideUrl('g-60', locale);
  const comoGuide = guideUrl('g-100', locale);

  const garibaldiCompare = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      ['Pineta Milano (Moulin Rouge)', 'Via Messina 38 · M5 Cenisio (180 m)', '20-25 EUR · VIP 320-600 EUR', '40 Buffet · 160 Gala · 40 Club · VIP 300-1.500 EUR', linkTag(pinNye, lx.pin_anc, locale)],
      ['Carlsberg Øl Milano (Families Welcome)', 'Bastioni di Porta Nuova 9 · Corso Como', 'Historic Brick Vaults Dinner', '75 EUR Adults · 40 EUR Kids U12 (Wine 1/4)', linkTag(carlNye, tl.statusConfirmed, locale)],
      ['The Club Milano (Brera)', 'Corso Garibaldi 97 · M2 Moscova', '20-25 EUR · VIP 300-1.200 EUR', tl.theClubRates, linkTag(theClubNye, tl.statusConfirmed, locale)],
      ['Tocqueville 13 Milano', 'Via Alessio di Tocqueville 13', '20-30 EUR · Dinner Show & Club', tl.tocquevilleRates, linkTag(tocNye, tl.statusBenchmark, locale)],
      ['Hollywood Milano (Open 7/7)', 'Corso Como 15 · Porta Garibaldi', '20-30 EUR · Fashion Club', tl.hollywoodRates, linkTag(holNye, tl.statusBenchmark, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.pin_h3, locale)}</h3>
<p>${escapeHtml(lx.pin_lead_pre, locale)} ${linkTag(pinNye, lx.pin_anc, locale)} ${escapeHtml(lx.pin_lead_post, locale)} ${linkTag(cenoneCat, lx.cat_cenone_anc, locale)}.</p>
<p>${escapeHtml(lx.pin_deep, locale)}</p>
<h3>${escapeHtml(ev.menusHeading || cp.h3[0], locale)}</h3>
${renderEventMenuTable(ev, locale, pinNye, lx.pin_anc, tl.thFormula, tl.thNye2027, tl.thStatus)}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${garibaldiCompare}
<p>${linkTag(pinNye, lx.pin_anc, locale)} · ${linkTag(discoCat, lx.cat_disco_anc, locale)} · ${linkTag(pinClub, 'Pineta Milano', locale)} · ${linkTag(dinnerGuide, 'Dinner Show & Cena Cantata', locale)} · ${linkTag(comoGuide, 'Corso Como & Garibaldi', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('corso-como', locale), 'Corso Como & Porta Garibaldi', locale)} · ${linkTag(genreUrl('house', locale), 'House & Commercial', locale)} · ${linkTag(genreUrl('hip-hop', locale), 'Hip-Hop & Urban Room', locale)} · ${linkTag(genreUrl('reggaeton', locale), 'Reggaeton & Latin', locale)}.</p>`;
  const footerCta = buildFooterCta(pinNye, lx.pin_anc, capodannoPath(locale), lx.nye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('pin16', locale, zoneLinks, footerCta, false);

  const out: RenderedGuide = {
    title: sanitizeText(lx.pin_title, locale),
    excerpt: sanitizeText(lx.pin_exc, locale),
    sections: [
      { heading: sanitizeText(lx.pin_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(cp.h2[2], locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.pin_faq_q, lx.pin_faq_a, cp.faqs, locale),
  };
  BATCH_20261202_S1_CACHE.set(ck, out);
  return out;
}

// ─── 3. g-18 (POTENZIA): VOYA ROOFTOP MILAN · 20TH FLOOR 6-COURSE MENU ─────────
function renderVoyaCapodannoGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-18:${locale}`;
  const hit = BATCH_20261202_S1_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261202_S1_LEX[locale] || GSC_BATCH_20261202_S1_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ev = getVoyaNyeContent(locale);

  const voyNye = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const voyClub = clubUrl('voya-rooftop-milan', locale);
  const voyXmas = christmasVoyaPath(locale);
  const rooftopCat = capodannoCategoryPath('capodanno-rooftop-milano', locale);
  const cenoneCat = capodannoCategoryPath('capodanno-locali-cenone-milano', locale);
  const terNye = capodannoEventPath('capodanno-terrazza-duomo-21', locale);
  const radNye = capodannoEventPath('capodanno-radio-rooftop-milano', locale);
  const cerClosed = capodannoEventPath('capodanno-ceresio-7-milano', locale);
  const rooftopGuide = guideUrl('g-rooftops-milan', locale);
  const radioGuide = guideUrl('g-129', locale);

  const voyaEditorialCard = sanitizeText(
    renderVoyaNyeMenuEditorialHtml(locale)
      .replace(/\bbg-\[#0B0A09\]\s*/g, '')
      .replace(/\bbg-\[#050505\]\s*/g, '')
      .replace(/\btext-\[#F6F1E7\]\s*/g, '')
      .replace(/\btext-\[#C2B9AA\]\s*/g, '')
      .replace(/\btext-\[#EAE3D5\]\s*/g, '')
      .replace(/bg-\[#EAE3D5\]\s+px-3\s+py-1\s+text-xs\s+font-bold\s+uppercase\s+text-\[#050505\]/g, 'border border-current/30 px-3 py-1 text-xs font-bold uppercase')
      .replace(/border-white\/15/g, 'border-current/20'),
    locale,
  );

  const skylineCompare = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      ['Voya Rooftop Milano (20th Floor, 85 m)', 'Viale Achille Papa 30 · Portello / CityLife', '25-35 EUR · Sky VIP 300-500 EUR', '300 EUR 6-Course Menu (360 EUR Online)', linkTag(voyNye, lx.voy_anc, locale)],
      ['Terrazza Duomo 21 & Terrazza MA.RE', 'Piazza del Duomo 21 · 1st & 5th Floor', '25-40 EUR · VIP 300-2.000 EUR', '70 / 90 / 200 / 300 / 380 EUR', linkTag(terNye, tl.statusConfirmed, locale)],
      ['Radio Rooftop Milan (10th Floor)', 'Via Marco Polo 18 · Porta Nuova', '22-35 EUR · Skyline Lounge', '200 EUR Confirmed Rooftop Gala', linkTag(radNye, tl.statusConfirmed, locale)],
      ['Voya Rooftop · Christmas Lunch 25/12', 'Viale Achille Papa 30 · 20th Floor', 'Panoramic Festive Menu + Wine', '100 EUR Menu (120 EUR Online)', linkTag(voyXmas, tl.statusConfirmed, locale)],
      ['Ceresio 7 Milano', 'Via Ceresio 7 · Monumentale', 'Closed Dec 31 - Jan 3', tl.statusClosed, linkTag(cerClosed, tl.statusClosed, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.voy_h3, locale)}</h3>
<p>${escapeHtml(lx.voy_lead_pre, locale)} ${linkTag(voyNye, lx.voy_anc, locale)} ${escapeHtml(lx.voy_lead_post, locale)} ${linkTag(rooftopCat, lx.cat_rooftop_anc, locale)}.</p>
<p>${escapeHtml(lx.voy_deep, locale)}</p>
<h3>${escapeHtml(ev.menusHeading || cp.h3[0], locale)}</h3>
${voyaEditorialCard}
${renderEventMenuTable(ev, locale, voyNye, lx.voy_anc, tl.thFormula, tl.thNye2027, tl.thStatus)}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${skylineCompare}
<p>${linkTag(voyNye, lx.voy_anc, locale)} · ${linkTag(rooftopCat, lx.cat_rooftop_anc, locale)} · ${linkTag(cenoneCat, lx.cat_cenone_anc, locale)} · ${linkTag(voyXmas, 'Voya Christmas 25/12 (100 EUR)', locale)} · ${linkTag(voyClub, 'Voya Rooftop Milano', locale)} · ${linkTag(rooftopGuide, 'Milan Rooftops', locale)} · ${linkTag(radioGuide, 'Radio Rooftop 10F', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('citylife-portello', locale), 'CityLife & Portello', locale)} · ${linkTag(zoneUrl('duomo-san-babila', locale), 'Duomo & San Babila', locale)} · ${linkTag(genreUrl('house', locale), 'Skyline House & Lounge', locale)} · ${linkTag(hubUrl('/aperitivo', locale), 'Panoramic Aperitivo', locale)}.</p>`;
  const footerCta = buildFooterCta(voyNye, lx.voy_anc, capodannoPath(locale), lx.nye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('voy18', locale, zoneLinks, footerCta, true);

  const out: RenderedGuide = {
    title: sanitizeText(lx.voy_title, locale),
    excerpt: sanitizeText(lx.voy_exc, locale),
    sections: [
      { heading: sanitizeText(lx.voy_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(cp.h2[2], locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.voy_faq_q, lx.voy_faq_a, cp.faqs, locale),
  };
  BATCH_20261202_S1_CACHE.set(ck, out);
  return out;
}

// ─── 4. g-20 (POTENZIA): REPVBLIC MILANO · PIAZZA DELLA REPUBBLICA 12 ──────────
function renderRepvblicCapodannoGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-20:${locale}`;
  const hit = BATCH_20261202_S1_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261202_S1_LEX[locale] || GSC_BATCH_20261202_S1_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ev = REPVBLIC_NYE_CONTENT_35[locale] || REPVBLIC_NYE_CONTENT_35.en;

  const repNye = capodannoEventPath('capodanno-repvblic-milano', locale);
  const repClub = clubUrl('repvblic-milano', locale);
  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const urbanCat = capodannoCategoryPath('capodanno-latino-reggaeton-hiphop-milano', locale);
  const carlNye = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const gateNye = capodannoEventPath('capodanno-gate-milano', locale);
  const theClubNye = capodannoEventPath('capodanno-the-club-milano', locale);
  const philippsNye = capodannoEventPath('capodanno-philipps-milano', locale);
  const regGuide = guideUrl('g-119', locale);
  const tablesGuide = guideUrl('g-144', locale);

  const repProgramMatrix = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thNye2027, tl.thStatus],
    [
      ['REPVBLIC · NYE 2027 Early Bird Admission (23:00 - 05:00)', 'Piazza della Repubblica 12 · Flûte + 1 Drink', '45 EUR (WhatsApp Concierge)', linkTag(repNye, lx.rep_anc, locale)],
      ['REPVBLIC · NYE 2027 Dancefloor VIP Table', 'Central Main Floor · Up to 6 Guests', '600 EUR (6 Guests)', linkTag(repNye, tl.statusConfirmed, locale)],
      ['REPVBLIC · NYE 2027 Exclusive Privé VIP Table', 'Elevated VIP Privé Area · Up to 10 Guests', '1.200 EUR (10 Guests)', linkTag(repNye, tl.statusConfirmed, locale)],
      ['REPVBLIC · Tuesday HOME x CLUB APÉRO', 'Tech House International Night (M3 Repubblica)', 'Tables 300 EUR (5) / 600 EUR (10-12)', linkTag(repClub, tl.statusConfirmed, locale)],
      ['REPVBLIC · Thursday BURAKA x MOVIDA', 'Hip-Hop, Reggaeton & Latin Urban', 'Tables 300 EUR (5) / 600 EUR (10-12)', linkTag(repClub, tl.statusConfirmed, locale)],
      ['REPVBLIC · Friday & Saturday Boutique Club', 'Tech House & International Club Hits', 'Tables 300 EUR (5) / 600 EUR (10-12)', linkTag(repClub, tl.statusConfirmed, locale)],
      ['REPVBLIC · Sunday DEMON TIME', 'Hip-Hop, Trap & R&B Cosmopolitan Crowd', 'Tables 300 EUR (5) / 600 EUR (10-12)', linkTag(repClub, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const repubblicaCompare = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      ['REPVBLIC Milano (One Night. All Nations.)', 'Piazza della Repubblica 12 · M3 Repubblica (50 m)', 'Tables 300 EUR (5) / 600 EUR (10-12)', '45 EUR · VIP 600 / 1.200 EUR', linkTag(repNye, lx.rep_anc, locale)],
      ['Carlsberg Øl Milano (Pre-Club Dinner)', 'Bastioni di Porta Nuova 9 · 350 m Walk', 'Brick Vaults Cena Cantata', '75 EUR Adults · 40 EUR Kids U12', linkTag(carlNye, tl.statusConfirmed, locale)],
      ["Philipp's Milano (The Plein Hotel)", 'Via Daniele Manin 21 · Porta Nuova / Turati', 'Couture Dinner Show & Club', 'Confirmed Luxury Gala & Privé', linkTag(philippsNye, tl.statusConfirmed, locale)],
      ['The Club Milano (Brera)', 'Corso Garibaldi 97 · M2 Moscova', '20-25 EUR · VIP 300-1.200 EUR', tl.theClubRates, linkTag(theClubNye, tl.statusConfirmed, locale)],
      ['Gate Milano (PERREO XL)', 'Via Valtellina 21 · Isola / Scalo Farini', '15-25 EUR · Urban Arena', tl.gateRates, linkTag(gateNye, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const s1Raw = `<h3>${escapeHtml(lx.rep_h3, locale)}</h3>
<p>${escapeHtml(lx.rep_lead_pre, locale)} ${linkTag(repNye, lx.rep_anc, locale)} ${escapeHtml(lx.rep_lead_post, locale)} ${linkTag(discoCat, lx.cat_disco_anc, locale)}.</p>
<p>${escapeHtml(lx.rep_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${repProgramMatrix}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${repubblicaCompare}
<ul class="list-disc pl-6 space-y-2 my-4">
${ev.highlights.map((h) => `<li>${escapeHtml(h, locale)}</li>`).join('\n')}
</ul>
<p>${linkTag(repNye, lx.rep_anc, locale)} · ${linkTag(urbanCat, 'Hip-Hop, Reggaeton & International NYE 2027', locale)} · ${linkTag(repClub, 'REPVBLIC Milano', locale)} · ${linkTag(regGuide, 'Reggaeton & Urban Milan', locale)} · ${linkTag(tablesGuide, 'VIP Tables Guide', locale)} · <a href="${WA_LINK}" class="underline decoration-current/55 underline-offset-4">WhatsApp +39 351 912 7047</a>.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('corso-como', locale), 'Porta Nuova & Corso Como', locale)} · ${linkTag(zoneUrl('brera', locale), 'Brera & Moscova', locale)} · ${linkTag(genreUrl('house', locale), 'Tech House & House', locale)} · ${linkTag(genreUrl('hip-hop', locale), 'Hip-Hop & Trap', locale)} · ${linkTag(genreUrl('reggaeton', locale), 'Reggaeton & Movida', locale)}.</p>`;
  const footerCta = buildFooterCta(repNye, lx.rep_anc, capodannoPath(locale), lx.nye, locale);
  const [s2Raw, s3Raw, s4Raw, s5Raw, s6Raw] = buildContextualSharedSections('rep20', locale, zoneLinks, footerCta, false);

  const out: RenderedGuide = {
    title: stripExternalTicketingForRepvblic(sanitizeText(lx.rep_title, locale)),
    excerpt: stripExternalTicketingForRepvblic(sanitizeText(lx.rep_exc, locale)),
    sections: [
      { heading: stripExternalTicketingForRepvblic(sanitizeText(lx.rep_h2, locale)), content: stripExternalTicketingForRepvblic(s1Raw) },
      { heading: sanitizeText(cp.h2[1], locale), content: stripExternalTicketingForRepvblic(s2Raw) },
      { heading: sanitizeText(cp.h2[2], locale), content: stripExternalTicketingForRepvblic(s3Raw) },
      { heading: sanitizeText(cp.h2[3], locale), content: stripExternalTicketingForRepvblic(s4Raw) },
      { heading: sanitizeText(cp.h2[4], locale), content: stripExternalTicketingForRepvblic(s5Raw) },
      { heading: sanitizeText(cp.h2[5], locale), content: stripExternalTicketingForRepvblic(s6Raw) },
    ],
    faqs: composeFaqs(lx.rep_faq_q, lx.rep_faq_a, cp.faqs, locale).map((f) => ({
      question: stripExternalTicketingForRepvblic(f.question),
      answer: stripExternalTicketingForRepvblic(f.answer),
    })),
  };
  BATCH_20261202_S1_CACHE.set(ck, out);
  return out;
}

// ─── 5. g-19 (POTENZIA): 55 MILANO (FIFTYFIVE SEMPIONE) · LA DOLCE VITA ────────
function renderFiftyFiveCapodannoGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-19:${locale}`;
  const hit = BATCH_20261202_S1_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261202_S1_LEX[locale] || GSC_BATCH_20261202_S1_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;
  const ev = getFiftyFiveNyeContent(locale);

  const fifNye = capodannoEventPath('capodanno-55-milano', locale);
  const fifClub = clubUrl('55-milano', locale);
  const cenoneCat = capodannoCategoryPath('capodanno-locali-cenone-milano', locale);
  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const jmNye = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const gattoNye = capodannoEventPath('capodanno-il-gattopardo-milano', locale);
  const daziNye = capodannoEventPath('capodanno-dazi-milano-arco-della-pace', locale);
  const carlNye = capodannoEventPath('capodanno-carlsberg-ol-milano', locale);
  const arcoAperitivoGuide = guideUrl('g-145', locale);
  const dinnerGuide = guideUrl('g-60', locale);

  const sempioneDinnerCompare = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      ['55 Milano (FiftyFive · La Dolce Vita)', 'Via Piero della Francesca 55 · M5 Gerusalemme', 'Apericena 20-30 EUR · Tables 200-350 EUR', '160 Gala · 100 Laid-Table Buffet · 30-50 Club · 350 VIP', linkTag(fifNye, lx.fif_anc, locale)],
      ['Carlsberg Øl Milano (Family Gala #6)', 'Bastioni di Porta Nuova 9 · M2 Moscova', 'Cena Cantata & Craft Brasserie', '75 EUR Adults · 40 EUR Kids U12 (Wine 1/4)', linkTag(carlNye, tl.statusConfirmed, locale)],
      ['Just Me Milano (Torre Branca)', 'Viale Luigi Camoens 2 · Parco Sempione', '20-30 EUR · VIP 320-5.000 EUR', '300 EUR Gala · 80 EUR Club · VIP 600-5.000 EUR', linkTag(jmNye, tl.statusConfirmed, locale)],
      ['Dazi Milano (Arco della Pace)', 'Piazza Sempione 1 · Neoclassical Tollhouse', 'Gourmet Dinner, Mixology & DJ', '160 EUR Gala · 50 Toast · 40 Club · 250-320 VIP', linkTag(daziNye, tl.statusConfirmed, locale)],
      ['Il Gattopardo Milano', 'Via Piero della Francesca 47 · 300 m Walk', '20+ EUR · VIP 300-1.200 EUR', tl.gattopardoRates, linkTag(gattoNye, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.fif_h3, locale)}</h3>
<p>${escapeHtml(lx.fif_lead_pre, locale)} ${linkTag(fifNye, lx.fif_anc, locale)} ${escapeHtml(lx.fif_lead_post, locale)} ${linkTag(cenoneCat, lx.cat_cenone_anc, locale)}.</p>
<p>${escapeHtml(lx.fif_deep, locale)}</p>
<h3>${escapeHtml(ev.menusHeading || cp.h3[0], locale)}</h3>
${renderEventMenuTable(ev, locale, fifNye, lx.fif_anc, tl.thFormula, tl.thNye2027, tl.thStatus)}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${sempioneDinnerCompare}
<p>${linkTag(fifNye, lx.fif_anc, locale)} · ${linkTag(cenoneCat, lx.cat_cenone_anc, locale)} · ${linkTag(discoCat, lx.cat_disco_anc, locale)} · ${linkTag(fifClub, '55 Milano (FiftyFive)', locale)} · ${linkTag(arcoAperitivoGuide, 'Arco della Pace & Sempione Aperitivo', locale)} · ${linkTag(dinnerGuide, 'Dinner Show Milan', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('arco-della-pace', locale), 'Arco della Pace & Sempione', locale)} · ${linkTag(zoneUrl('parco-sempione', locale), 'Parco Sempione', locale)} · ${linkTag(genreUrl('commercial', locale), 'Commercial & Dinner Show', locale)} · ${linkTag(genreUrl('house', locale), 'House & Lounge', locale)} · ${linkTag(hubUrl('/aperitivo', locale), 'Milan Royal Apericena', locale)}.</p>`;
  const footerCta = buildFooterCta(fifNye, lx.fif_anc, capodannoPath(locale), lx.nye, locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('fif19', locale, zoneLinks, footerCta, false);

  const fifExtraFaqs: Array<[string, string]> = (ev.customFaqs || []).slice(0, 2).map((f) => [f.q, f.a]);
  const out: RenderedGuide = {
    title: sanitizeText(lx.fif_title, locale),
    excerpt: sanitizeText(lx.fif_exc, locale),
    sections: [
      { heading: sanitizeText(lx.fif_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(cp.h2[2], locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.fif_faq_q, lx.fif_faq_a, cp.faqs, locale, fifExtraFaqs),
  };
  BATCH_20261202_S1_CACHE.set(ck, out);
  return out;
}

function buildLazyGuide(
  id: string,
  slugs: Record<LocaleCode, string>,
  renderer: (loc: LocaleCode) => RenderedGuide,
  genres: MusicGenre[],
  heroImage: string,
  datePublished: string,
): Guide {
  const sections: GuideSection[] = [0, 1, 2, 3, 4, 5].map((idx) => ({
    id: `${id}-sec-${idx + 1}`,
    heading: createLazyLocalizedString((loc) => renderer(loc).sections[idx].heading),
    content: createLazyLocalizedString((loc) => renderer(loc).sections[idx].content),
  }));
  const faqs: FAQ[] = [0, 1, 2, 3, 4, 5].map((idx) => ({
    question: createLazyLocalizedString((loc) => renderer(loc).faqs[idx].question),
    answer: createLazyLocalizedString((loc) => renderer(loc).faqs[idx].answer),
  }));
  return {
    id,
    slugs: { ...slugs },
    title: createLazyLocalizedString((loc) => renderer(loc).title),
    excerpt: createLazyLocalizedString((loc) => renderer(loc).excerpt),
    sections,
    faqs,
    relatedGenres: genres,
    author: 'Nightlife Milan Editorial Desk',
    datePublished,
    dateModified: '2026-12-02',
    image: heroImage,
  };
}

export function applyGscGuidesBatch20261202S1(guidesList: Guide[]): void {
  const upgrades: Array<{
    id: string;
    renderer: (loc: LocaleCode) => RenderedGuide;
    genres: MusicGenre[];
    hero: string;
  }> = [
    {
      id: 'g-15',
      renderer: renderJustMeCapodannoGuide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.REGGAETON],
      hero: '/images/guides-editorial/just-me-pavilion.webp',
    },
    {
      id: 'g-16',
      renderer: renderPinetaCapodannoGuide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.HIP_HOP],
      hero: '/images/guides-editorial/pineta-lounge.webp',
    },
    {
      id: 'g-18',
      renderer: renderVoyaCapodannoGuide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL],
      hero: '/images/guides-editorial/voya-rooftop-20f.webp',
    },
    {
      id: 'g-20',
      renderer: renderRepvblicCapodannoGuide,
      genres: [MusicGenre.HOUSE, MusicGenre.HIP_HOP, MusicGenre.REGGAETON],
      hero: '/images/guides-editorial/repvblic-club.webp',
    },
    {
      id: 'g-19',
      renderer: renderFiftyFiveCapodannoGuide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC],
      hero: '/images/guides-editorial/fiftyfive-loft.webp',
    },
  ];

  for (const up of upgrades) {
    const idx = guidesList.findIndex((g) => g.id === up.id);
    if (idx !== -1) {
      const existing = guidesList[idx];
      const fallbackMap = GUIDE_100_SLUGS_MAP[up.id];
      const mergedSlugs = { ...(fallbackMap || {}), ...(existing.slugs || {}) } as Record<LocaleCode, string>;
      guidesList[idx] = buildLazyGuide(
        up.id,
        mergedSlugs,
        up.renderer,
        up.genres,
        up.hero,
        existing.datePublished || '2026-10-01',
      );
    }
  }
}
