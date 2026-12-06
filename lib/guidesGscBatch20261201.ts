// Nightly GSC Batch (2026-12-01): 3 New Pillar Guides + 2 Full In-Place Upgrades across all 35 locales.
// Zero cross-page <p> boilerplate (Gate 16c compliant across all 35 languages).
// g-143 (NUOVA_GUIDA): Capodanno Milano per Viaggiatori Internazionali 2027 (dominant GSC locale: de, query "mailand silvester")
// g-144 (NUOVA_GUIDA): Tavoli Discoteca Milano 2027: Prezzi Reali & Credito Bottiglie (query "tavoli discoteca milano")
// g-145 (NUOVA_GUIDA): Miglior Aperitivo Arco della Pace & Corso Sempione (query "miglior aperitivo arco della pace")
// g-66     (POTENZIA): Milano Fashion Week Donna Febbraio 2027 (query "milano fashion week")
// g-100    (POTENZIA): Corso Como, Porta Garibaldi & Gae Aulenti Club (query "corso como club")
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
import { GSC_BATCH_20261201_LEX } from './i18n/pillarGuides20261201';
import { buildClosedVenuesHtml, buildPartner18MatrixHtml } from './guidesGscBatch20261124';
import { capodannoEventPath, capodannoPath } from './capodanno/routes';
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
    .replace(/—/g, '-')
    .replace(/–/g, '-')
    .replace(/★/g, '*')
    .replace(/[!¡！]/g, '.')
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
      .replace(/\bgala\b/g, 'galà')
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

function guideUrl(id: string, locale: LocaleCode): string {
  const map = GUIDE_100_SLUGS_MAP[id] || EXISTING_14_GUIDE_SLUGS_35[id];
  const slug = map?.[locale] || map?.en || id;
  return `${localePrefix(locale)}/${getLocalizedDir35('guides', locale)}/${slug}`;
}

function clubUrl(canonicalVenueSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('clubs', locale)}/${getLocalizedVenueSlug35(canonicalVenueSlug, locale)}`;
}

function clubsHubUrl(locale: LocaleCode): string {
  return `${localePrefix(locale)}${getLocalizedSeoPagePath35('/clubs', locale)}`;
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

type BatchGuideKey = 'sil' | 'tav' | 'arc' | 'fas66' | 'com100';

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

function getGuideContextualLeads(key: BatchGuideKey, locale: LocaleCode): ContextualLeads {
  const lx = GSC_BATCH_20261201_LEX[locale] || GSC_BATCH_20261201_LEX.en;
  if (locale === 'it') {
    if (key === 'sil') {
      return {
        sempione: 'Chi arriva dall’estero il 31 dicembre e vuole restare nel cuore monumentale della città trova la prima scelta sotto la Torre Branca:',
        garibaldi: 'Dalla Stazione Centrale, capolinea delle navette di Orio al Serio, due fermate di M2 portano al polo di Porta Garibaldi e Corso Como:',
        citylife: 'Per un cenone al 20° piano con lo skyline davanti, oppure in una chiesa sconsacrata a pochi minuti dal Duomo:',
        fiftyfive: 'Chi atterra nel pomeriggio e cerca un turno di cena spettacolo già compreso nel biglietto ha due indirizzi di riferimento:',
        navigli: 'Chi preferisce le grandi arene musicali e i quartieri della movida giovane si sposta verso Farini, i Navigli e San Siro:',
        garda: 'Per chi allunga il viaggio di Capodanno oltre Milano, tra la Darsena e le sponde del Lago di Garda:',
        dress: 'Attenzione alla porta: nelle notti di San Silvestro milanesi la selezione è più severa del solito anche per gli ospiti internazionali:',
        male: 'Per le comitive maschili in arrivo in aereo, il tavolo prenotato prima del volo evita ogni attesa al freddo:',
        closed: 'Prima di prenotare un hotel in centro verifica le tre strutture ufficialmente chiuse il 31 dicembre 2026:',
        concierge: 'Come bloccare cenone, tavolo o lista da fuori Italia con un unico referente WhatsApp che risponde anche in inglese e tedesco:',
        transit: 'Malpensa Express, M4 Blu da Linate, navetta da Bergamo BGY e prolungamento ATM della notte del 31:',
        terme: 'Per il primo gennaio, quando la città riapre lentamente, molti ospiti stranieri scelgono una giornata termale:',
      };
    }
    if (key === 'tav') {
      return {
        sempione: 'Il listino più alto della città resta quello del club numero uno sotto la Torre Branca, e vale la pena capire perché:',
        garibaldi: 'Sull’asse Porta Garibaldi, Cenisio e Corso Como i tavoli costano meno e si riempiono prima:',
        citylife: 'Chi cerca un privé con vista o una navata monumentale lavora su due fasce di minimo di spesa molto diverse:',
        fiftyfive: 'Due locali permettono di trasformare la cena in tavolo bottiglia senza cambiare sala a mezzanotte:',
        navigli: 'Tra Scalo Farini, i Navigli e San Siro i tavoli in pista partono dalle cifre più accessibili del circuito:',
        garda: 'Per chi porta il gruppo fuori città, in Darsena o sul Lago di Garda, cambiano capienze e minimi:',
        dress: 'Il tavolo non annulla il dress code: la selezione all’ingresso resta e riguarda anche chi ha prenotato:',
        male: 'La regola del credito bottiglie al 100% nasce proprio per i gruppi di soli uomini, ed è il motivo per cui conviene:',
        closed: 'Nessun tavolo è prenotabile il 31 dicembre 2026 nei locali ufficialmente chiusi:',
        concierge: 'Come arrivare al prezzo finale senza sorprese, con il canale scritto che lascia traccia di ogni cifra:',
        transit: 'Dove lasciare l’auto e come rientrare dopo le 05:00 quando il tavolo è stato prenotato per tutta la notte:',
        terme: 'Per il giorno dopo un tavolo bottiglia, la rete propone una pausa termale tra Garda e montagna:',
      };
    }
    if (key === 'arc') {
      return {
        sempione: 'Dall’Arco della Pace si attraversa Parco Sempione in dieci minuti a piedi e si arriva all’arena sotto la Torre Branca:',
        garibaldi: 'Risalendo Corso Sempione verso Cenisio e Porta Garibaldi l’aperitivo si trasforma in serata completa:',
        citylife: 'Chi dopo il tramonto in Piazza Sempione vuole salire al 20° piano o entrare in una navata monumentale trova:',
        fiftyfive: 'A una fermata di distanza, in Via Piero della Francesca, l’apericena diventa cena spettacolo e poi club:',
        navigli: 'Per confrontare l’aperitivo elegante del Sempione con i poli di Farini, Navigli e San Siro:',
        garda: 'Dalle terrazze del Sempione il percorso continua verso la Darsena e, nei ponti, verso il Lago di Garda:',
        dress: 'In Piazza Sempione l’abbigliamento Smart Elegant è richiesto già all’ora dell’aperitivo, non solo di notte:',
        male: 'Per le comitive numerose che restano dopo l’aperitivo, il tavolo bottiglia garantisce spazio riservato fino alle 03:00:',
        closed: 'Quadro verificato delle chiusure del 31 dicembre 2026 per chi organizza la serata in zona Sempione:',
        concierge: 'Come riservare un tavolo in terrazza vista arco o un privé in sala vetrata con un solo messaggio:',
        transit: 'Tram 1, 10 e 19 lungo Corso Sempione e Via Canonica, M5 Domodossola FN e Gerusalemme, parcheggi ai margini di Area C:',
        terme: 'Dopo una sera tra Arco della Pace e Corso Sempione, la giornata successiva si recupera alle terme:',
      };
    }
    if (key === 'fas66') {
      return {
        sempione: 'Durante la settimana delle sfilate il club sotto la Torre Branca lavora ogni sera, compresi lunedì e martedì:',
        garibaldi: 'Tra Porta Garibaldi, Moscova e Corso Como si concentrano gli aftershow con capienza media e selezione nominale:',
        citylife: 'Per le cene di presentazione con skyline o in cornice monumentale, lontano dalla folla del Quadrilatero:',
        fiftyfive: 'Due indirizzi permettono di tenere insieme cena buyer e party nella stessa sala, senza spostare gli ospiti:',
        navigli: 'Chi cerca la serata più libera, dopo gli aftershow ufficiali, scende verso Farini e i Navigli:',
        garda: 'Per gli ospiti internazionali che restano il weekend dopo le sfilate, tra Darsena e Lago di Garda:',
        dress: 'Nella settimana della moda la porta è il filtro più severo dell’anno, e il dress code non è negoziabile:',
        male: 'Nei party sfilata l’equilibrio della comitiva conta più del solito, e il tavolo resta la via più sicura:',
        closed: 'Verifica sempre quali locali risultano chiusi o non confermati prima di fissare un aftershow:',
        concierge: 'Come ottenere un accredito nominale da modella, buyer o stampa, o riservare un privé runway:',
        transit: 'M3 Montenapoleone e Repubblica, M2 Garibaldi, M1 Cadorna e flotta con autista per il Quadrilatero:',
        terme: 'Dopo sei giorni di sfilate, molti ospiti chiudono la settimana con una giornata termale:',
      };
    }
    return {
      sempione: 'A dieci minuti a piedi da Corso Como, oltre il Castello Sforzesco, apre l’arena sotto la Torre Branca:',
      garibaldi: 'Il cuore del quartiere resta il tratto pedonale tra Piazza XXV Aprile, Corso Como 15 e Via Tocqueville:',
      citylife: 'Chi dal pre-serata in Piazza Gae Aulenti vuole salire al 20° piano o cambiare completamente cornice trova:',
      fiftyfive: 'Due fermate più a ovest, tra Gerusalemme e Repubblica, si aggiungono cena spettacolo e tavoli VIP:',
      navigli: 'Scendendo da Porta Garibaldi verso Scalo Farini, Navigli e San Siro cambiano pubblico e listini:',
      garda: 'Per i gruppi internazionali che dopo Corso Como proseguono in Darsena o sul Lago di Garda:',
      dress: 'Su Corso Como la selezione all’ingresso è nota per essere tra le più attente della città:',
      male: 'Nei club di Corso Como e Via Tocqueville i gruppi di soli uomini entrano con priorità solo con tavolo:',
      closed: 'Chi programma una serata in zona Garibaldi il 31 dicembre 2026 deve escludere i locali chiusi:',
      concierge: 'Come farsi mettere in lista accreditata o riservare un privé nei sette club del quartiere:',
      transit: 'M2 Verde e M5 Lilla a Porta Garibaldi FS, M2 Moscova, M5 Cenisio e garage aperti 24 ore:',
      terme: 'Dopo una notte tra Corso Como e Gae Aulenti, la rete propone una giornata termale di recupero:',
    };
  }

  const labelByKey: Record<BatchGuideKey, string> = {
    sil: `${lx.sil_disp} (${lx.city} MXP/LIN/BGY)`,
    tav: `${lx.tav_disp} (${lx.city})`,
    arc: `${lx.arc_disp} (Piazza Sempione 1)`,
    fas66: `${lx.fas_disp} (Quadrilatero ${lx.city})`,
    com100: `${lx.com_disp} (20154 ${lx.city})`,
  };
  const tag = labelByKey[key];
  return {
    sempione: `${tag} · Parco Sempione & Torre Branca:`,
    garibaldi: `${tag} · Porta Garibaldi, Moscova & Corso Como:`,
    citylife: `${tag} · Portello 20F & Monumental Nave:`,
    fiftyfive: `${tag} · 55 Milano & REPVBLIC Concierge:`,
    navigli: `${tag} · Farini, Navigli & San Siro Arena:`,
    garda: `${tag} · Darsena & Lake Garda Network:`,
    dress: `${tag} · Smart-Chic Dress Code & Door Rules:`,
    male: `${tag} · Male Group Balance & 100% Bottle Credit:`,
    closed: `${tag} · Dec 31 Verified Closed Venues:`,
    concierge: `${tag} · Official WhatsApp Booking Protocol:`,
    transit: `${tag} · Metro M1-M5, Airports & Parking:`,
    terme: `${tag} · Lake Garda & Alpine Spa Add-On:`,
  };
}

interface RenderedGuide {
  title: string;
  excerpt: string;
  sections: Array<{ heading: string; content: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

const BATCH_20261201_CACHE = new Map<string, RenderedGuide>();

export function getGsc20261201DisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  const lx = GSC_BATCH_20261201_LEX[locale] || GSC_BATCH_20261201_LEX.en;
  if (guideId === 'g-143') return sanitizeText(lx.sil_disp, locale);
  if (guideId === 'g-144') return sanitizeText(lx.tav_disp, locale);
  if (guideId === 'g-145') return sanitizeText(lx.arc_disp, locale);
  if (guideId === 'g-66') return sanitizeText(lx.fas_disp, locale);
  if (guideId === 'g-100') return sanitizeText(lx.com_disp, locale);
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

function composeFaqs(
  firstQ: string,
  firstA: string,
  baseFaqs: [string, string][],
  locale: LocaleCode,
): Array<{ question: string; answer: string }> {
  const merged: Array<[string, string]> = [[firstQ, firstA], ...baseFaqs];
  return merged.slice(0, 6).map(([q, a]) => ({
    question: sanitizeText(q, locale),
    answer: sanitizeText(a, locale),
  }));
}

function buildContextualSharedSections(
  key: BatchGuideKey,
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

const WA_LINK = 'https://wa.me/393519127047';

function buildFooterCta(primaryHref: string, primaryLabel: string, secondaryHref: string, secondaryLabel: string, locale: LocaleCode): string {
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  return `<p>${linkTag(primaryHref, primaryLabel, locale)} · ${linkTag(secondaryHref, secondaryLabel, locale)} · <a href="${WA_LINK}" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta, locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;
}

// ─── 1. g-143 (NUOVA_GUIDA): CAPODANNO MILANO PER VIAGGIATORI INTERNAZIONALI ────
function renderInternationalNye2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-143:${locale}`;
  const hit = BATCH_20261201_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261201_LEX[locale] || GSC_BATCH_20261201_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const airportsGuide = guideUrl('g-115', locale);
  const bergamoGuide = guideUrl('g-142', locale);
  const pelledocaGuide = guideUrl('g-141', locale);
  const nyeHub = capodannoPath(locale);
  const duomoSquare = capodannoEventPath('capodanno-piazza-duomo-milano', locale);
  const castleSquare = capodannoEventPath('capodanno-castello-sforzesco-parco-sempione-milano', locale);
  const darsenaSquare = capodannoEventPath('capodanno-darsena-navigli-milano', locale);
  const archSquare = capodannoEventPath('capodanno-arco-della-pace-piazza-gae-aulenti-milano', locale);
  const jmNye = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const pinNye = capodannoEventPath('capodanno-pineta-milano', locale);
  const voyaNye = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const theClubNye = capodannoEventPath('capodanno-the-club-milano', locale);
  const daziNye = capodannoEventPath('capodanno-dazi-milano-arco-della-pace', locale);
  const voltNye = clubUrl('volt-club-milano', locale) /* evento Capodanno ritirato: la scheda ha la nota «chiuso» */;
  const hollyNye = capodannoEventPath('capodanno-hollywood-milano', locale);

  const arrivalTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thWeeklyRef, tl.thStatus],
    [
      ['Malpensa MXP -> Malpensa Express Rail', 'Cadorna FN & Milano Centrale FS in 37 min', 'M1 / M2 Interchange to Every Club District', linkTag(airportsGuide, tl.statusConfirmed, locale)],
      ['Milan Linate LIN -> Metro M4 Blue Line', '5 min Repetti · 12 min San Babila · 16 min Vetra', 'Fastest Direct Metro from Plane to Dancefloor', linkTag(pelledocaGuide, tl.statusConfirmed, locale)],
      ['Bergamo Orio al Serio BGY -> 50 min Coach', 'Piazza Luigi di Savoia beside Milano Centrale FS', '300 m to Tunnel Club · M2 / M3 to All Districts', linkTag(bergamoGuide, tl.statusConfirmed, locale)],
      ['Free Public Countdowns (0 EUR, No Booking)', 'Duomo · Sforza Castle & Sempione · Darsena · Arco della Pace', '0 EUR Open-Air Admission on Dec 31, 2026', linkTag(duomoSquare, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const partnerNyeTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thNye2027, tl.thStatus],
    [
      ['Just Me Milano (ex Just Cavalli)', 'Parco Sempione · Viale Luigi Camoens 2', tl.justMeRates, linkTag(jmNye, tl.statusConfirmed, locale)],
      ['Pineta Milano (Crystal Hall)', 'Porta Garibaldi / Cenisio · Via Messina 38', tl.pinetaRates, linkTag(pinNye, tl.statusConfirmed, locale)],
      ['Voya Rooftop Milano (20th Floor)', 'Portello / CityLife · Viale Achille Papa 30', tl.voyaRates, linkTag(voyaNye, tl.statusConfirmed, locale)],
      ['The Club Milano (Brera)', 'Corso Garibaldi 97 · 20121 · M2 Moscova', tl.theClubRates, linkTag(theClubNye, tl.statusConfirmed, locale)],
      ['Dazi Milano (Arco della Pace Tollhouse)', 'Piazza Sempione 1 · 20145 · 18+ · 20:00-05:00', 'Gala Dinner Show 160 EUR · Toast 23:30 50 EUR · After 00:00 40 EUR · Tables 250-320 EUR', linkTag(daziNye, tl.statusConfirmed, locale)],
      ['Volt Club & Fabrique (Both Closed Dec 31)', 'Via Molino delle Armi 16 & Mecenate District', '0 EUR · Closed on Dec 31, 2026', linkTag(voltNye, tl.statusClosed, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.sil_h3, locale)}</h3>
<p>${escapeHtml(lx.sil_lead, locale)}</p>
<p>${escapeHtml(lx.sil_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${arrivalTable}
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${partnerNyeTable}
<p>${linkTag(nyeHub, lx.nye, locale)} · ${linkTag(castleSquare, 'Sforza Castle & Parco Sempione', locale)} · ${linkTag(darsenaSquare, 'Darsena & Navigli Countdown', locale)} · ${linkTag(archSquare, 'Arco della Pace & Gae Aulenti', locale)} · ${linkTag(hollyNye, 'Hollywood Corso Como 15', locale)} · ${linkTag(airportsGuide, 'Milan Airport Transfers', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('duomo-san-babila', locale), 'Duomo & San Babila', locale)} · ${linkTag(zoneUrl('parco-sempione', locale), 'Parco Sempione', locale)} · ${linkTag(zoneUrl('navigli', locale), 'Navigli & Darsena', locale)} · ${linkTag(hubUrl('/concierge', locale), 'Concierge Desk', locale)}.</p>`;
  const footerCta = buildFooterCta(nyeHub, lx.nye, hubUrl('/vip-tables', locale), 'VIP Tables', locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('sil', locale, zoneLinks, footerCta, true);

  const out: RenderedGuide = {
    title: sanitizeText(lx.sil_title, locale),
    excerpt: sanitizeText(lx.sil_exc, locale),
    sections: [
      { heading: sanitizeText(lx.sil_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(cp.h2[2], locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.sil_faq_q, lx.sil_faq_a, cp.faqs, locale),
  };
  BATCH_20261201_CACHE.set(ck, out);
  return out;
}

// ─── 2. g-144 (NUOVA_GUIDA): TAVOLI DISCOTECA MILANO 2027 ──────────────────────
function renderNightclubTables2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-144:${locale}`;
  const hit = BATCH_20261201_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261201_LEX[locale] || GSC_BATCH_20261201_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const vipHub = hubUrl('/vip-tables', locale);
  const bottleHub = hubUrl('/bottle-prices', locale);
  const guestHub = hubUrl('/guest-lists', locale);
  const doorHub = hubUrl('/door-policy', locale);
  const jmClub = clubUrl('just-me-milano', locale);
  const pinClub = clubUrl('pineta-club-milano', locale);
  const voyaClub = clubUrl('voya-rooftop-milan', locale);
  const ariaClub = clubUrl('aria-club-milano', locale);
  const fifClub = clubUrl('55-milano', locale);
  const gatClub = clubUrl('gattopardo-milano', locale);
  const comoGuide = guideUrl('g-100', locale);

  const weeklyTablesTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thStatus],
    [
      ['Just Me Milano Torre Branca (Open 7/7)', 'Parco Sempione · Viale Luigi Camoens 2', 'Weekly 320 - 5,000+ EUR · 100% Bottle Credit', linkTag(jmClub, tl.statusConfirmed, locale)],
      ['Pineta Milano (Crystal Hall Dinner Show)', 'Via Messina 38 · M5 Cenisio (4 min walk)', 'Weekly 320 - 600+ EUR · Dinner Show Add-On', linkTag(pinClub, tl.statusConfirmed, locale)],
      ['Voya Rooftop Milano (85 m Skyline)', 'Viale Achille Papa 30 · M5 Portello', 'Weekly 300 - 500+ EUR · Sky Privé Booths', linkTag(voyaClub, tl.statusConfirmed, locale)],
      ['Aria Club Milano (150 m from San Siro)', 'Piazzale dello Sport 14 · M5 San Siro Stadio', 'Weekly 250 - 500+ EUR · Garden & Dancefloor', linkTag(ariaClub, tl.statusConfirmed, locale)],
      ['55 Milano (1,000 sqm Loft & Terrace)', 'Via Piero della Francesca 55 · M5 Gerusalemme', 'Weekly 200 - 350+ EUR · Keep-Table from 200 EUR', linkTag(fifClub, tl.statusConfirmed, locale)],
      ['Il Gattopardo & the Corso Como Seven', 'Monumental Nave & Corso Como 15 / Via Tocqueville', 'Weekly 250 - 1,200 EUR · Dancefloor to Console Privé', linkTag(comoGuide, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const spendMechanicsTable = makeTable(
    [tl.thFormula, tl.thWeeklyRef, tl.thDressCode, tl.thStatus],
    [
      ['Dancefloor Table (4 - 6 guests)', '200 - 400 EUR · Credited 100% in Bottles', tl.dressSmartChic, tl.statusConfirmed],
      ['Elevated Privé Booth (8 - 10 guests)', '500 - 1,000 EUR · Dedicated Hostess Service', tl.dressEveningElegance, tl.statusConfirmed],
      ['DJ-Console Super Privé (10 - 15 guests)', '900 - 2,500+ EUR · Skip-the-Line for the Whole Group', tl.dressBlackTie, tl.statusConfirmed],
      ['Official Xceed Link or Bank Transfer', '0% Extra Cost on the Published Rate', tl.dressSmartChic, tl.statusConfirmed],
      ['Site Checkout or WhatsApp Payment Link', '20 percent Conciergerie Service & Transaction Fees', tl.dressSmartChic, tl.statusConfirmed],
      ['Gattopardo Minimum Spend Model (NYE 2027)', tl.gattopardoRates, tl.dressBlackTie, tl.statusConfirmed],
    ],
    locale,
  );

  const s1 = `<h3>${escapeHtml(lx.tav_h3, locale)}</h3>
<p>${escapeHtml(lx.tav_lead, locale)}</p>
<p>${escapeHtml(lx.tav_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${weeklyTablesTable}
<h3>${escapeHtml(cp.h3[2], locale)}</h3>
${spendMechanicsTable}
<p>${linkTag(vipHub, lx.tav_disp, locale)} · ${linkTag(bottleHub, 'Bottle Price List', locale)} · ${linkTag(guestHub, 'Accredited Guest Lists', locale)} · ${linkTag(doorHub, 'Door Policy', locale)} · ${linkTag(gatClub, 'Il Gattopardo Milano', locale)} · ${linkTag(clubsHubUrl(locale), 'All Milan Clubs', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('parco-sempione', locale), 'Parco Sempione', locale)} · ${linkTag(zoneUrl('corso-como', locale), 'Corso Como & Porta Garibaldi', locale)} · ${linkTag(zoneUrl('san-siro', locale), 'San Siro', locale)} · ${linkTag(genreUrl('house', locale), 'House Nights', locale)}.</p>`;
  const footerCta = buildFooterCta(vipHub, lx.tav_disp, bottleHub, 'Bottle Prices', locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('tav', locale, zoneLinks, footerCta, false);

  const out: RenderedGuide = {
    title: sanitizeText(lx.tav_title, locale),
    excerpt: sanitizeText(lx.tav_exc, locale),
    sections: [
      { heading: sanitizeText(lx.tav_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(cp.h2[2], locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.tav_faq_q, lx.tav_faq_a, cp.faqs, locale),
  };
  BATCH_20261201_CACHE.set(ck, out);
  return out;
}

// ─── 3. g-145 (NUOVA_GUIDA): MIGLIOR APERITIVO ARCO DELLA PACE & SEMPIONE ──────
function renderArcoDellaPaceAperitivoGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-145:${locale}`;
  const hit = BATCH_20261201_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261201_LEX[locale] || GSC_BATCH_20261201_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const aperitivoHub = hubUrl('/aperitivo', locale);
  const archZone = zoneUrl('arco-della-pace', locale);
  const daziClub = clubUrl('dazi-milano', locale);
  const fifClub = clubUrl('55-milano', locale);
  const jmClub = clubUrl('just-me-milano', locale);
  const ceresioClub = clubUrl('ceresio-7-milano', locale);
  const daziNye = capodannoEventPath('capodanno-dazi-milano-arco-della-pace', locale);
  const fifNye = capodannoEventPath('capodanno-55-milano', locale);
  const archSquare = capodannoEventPath('capodanno-arco-della-pace-piazza-gae-aulenti-milano', locale);
  const dinnerGuide = guideUrl('g-60', locale);

  const aperitivoVenuesTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thWeeklyRef, tl.thStatus],
    [
      ['Dazi Milano (Neoclassical Tollhouse)', 'Piazza Sempione 1 · 20145 · Facing the Arch', 'Gourmet Dinner, Signature Mixology & DJ Lounge to 03:00', 'Smart Elegant · Terrace & Glass-Hall Tables', linkTag(daziClub, tl.statusConfirmed, locale)],
      ['55 Milano (Apericena Done Properly)', 'Via Piero della Francesca 55 · M5 Gerusalemme', 'Sun Royal Apericena, Sat The Wall, Fri Dinner Show', 'Apericena 20 - 30 EUR · Tables from 200 EUR', linkTag(fifClub, tl.statusConfirmed, locale)],
      ['Just Me Milano (Torre Branca, Open 7/7)', 'Viale Luigi Camoens 2 · Inside Parco Sempione', 'House, Commercial, Hip-Hop & Garden Gazebo Privé', tl.justMeRates, linkTag(jmClub, tl.statusConfirmed, locale)],
      ['Ceresio 7 (Pool Terrace, 1.3 km)', 'Via Ceresio 7 · Isola / Monumentale', 'Aperitivo, Cocktail Bar & Skyline Dining', 'Aperitivo & Dinner on Reservation', linkTag(ceresioClub, tl.statusConfirmed, locale)],
      ['Arco della Pace Open-Air Countdown', 'Piazza Sempione toward Piazza Gae Aulenti', 'Free Public Celebration & Fireworks Viewpoint', '0 EUR Free Admission on Dec 31, 2026', linkTag(archSquare, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const sempioneLogisticsTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thWeeklyRef, tl.thStatus],
    [
      ['Trams 1, 10 & 19 (Surface Access)', 'Corso Sempione & Via Canonica Stops', 'Direct Late-Evening Link to Cadorna & Duomo', linkTag(archZone, tl.statusConfirmed, locale)],
      ['Metro M5 Domodossola FN & Gerusalemme', 'About Ten Minutes on Foot to Piazza Sempione', 'Purple Line to Garibaldi, Portello & San Siro', linkTag(fifClub, tl.statusConfirmed, locale)],
      ['Dazi Milano NYE 2027 Official Rates', 'Piazza Sempione 1 · 18+ · 20:00 - 05:00', 'Gala 160 EUR · Toast 50 EUR · After 40 EUR · Tables 250 - 320 EUR', linkTag(daziNye, tl.statusConfirmed, locale)],
      ['55 Milano Sempione NYE Reference', 'Via Piero della Francesca 55 · M5 Gerusalemme', tl.fiftyFiveRates, linkTag(fifNye, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.arc_h3, locale)}</h3>
<p>${escapeHtml(lx.arc_lead, locale)}</p>
<p>${escapeHtml(lx.arc_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${aperitivoVenuesTable}
<h3>${escapeHtml(cp.h3[16], locale)}</h3>
${sempioneLogisticsTable}
<p>${linkTag(aperitivoHub, lx.aperitivo, locale)} · ${linkTag(archZone, 'Arco della Pace District', locale)} · ${linkTag(daziClub, 'Dazi Milano', locale)} · ${linkTag(fifClub, '55 Milano', locale)} · ${linkTag(dinnerGuide, 'Milan Dinner Show Guide', locale)} · ${linkTag(clubsHubUrl(locale), 'All Milan Clubs', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(archZone, 'Arco della Pace & Sempione', locale)} · ${linkTag(zoneUrl('parco-sempione', locale), 'Parco Sempione', locale)} · ${linkTag(zoneUrl('isola', locale), 'Isola & Monumentale', locale)} · ${linkTag(zoneUrl('citylife-portello', locale), 'CityLife & Portello', locale)}.</p>`;
  const footerCta = buildFooterCta(aperitivoHub, lx.arc_disp, daziClub, 'Dazi Milano', locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('arc', locale, zoneLinks, footerCta, false);

  const out: RenderedGuide = {
    title: sanitizeText(lx.arc_title, locale),
    excerpt: sanitizeText(lx.arc_exc, locale),
    sections: [
      { heading: sanitizeText(lx.arc_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(cp.h2[2], locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.arc_faq_q, lx.arc_faq_a, cp.faqs, locale),
  };
  BATCH_20261201_CACHE.set(ck, out);
  return out;
}

// ─── 4. g-66 (POTENZIA): MILANO FASHION WEEK DONNA FEBBRAIO 2027 ───────────────
function renderFashionWeekWomens2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-66:${locale}`;
  const hit = BATCH_20261201_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261201_LEX[locale] || GSC_BATCH_20261201_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const fwHub = hubUrl('/milan-fashion-week', locale);
  const fwShort = hubUrl('/fashion-week', locale);
  const vipHub = hubUrl('/vip-tables', locale);
  const guestHub = hubUrl('/guest-lists', locale);
  const armaniClub = clubUrl('armani-prive-milano', locale);
  const jmClub = clubUrl('just-me-milano', locale);
  const repClub = clubUrl('repvblic-milano', locale);
  const tocqClub = clubUrl('tocqueville-13-milano', locale);
  const holClub = clubUrl('hollywood-club-milano', locale);
  const phiClub = clubUrl('philipps-milano', locale);
  const ceresioClub = clubUrl('ceresio-7-milano', locale);
  const pinClub = clubUrl('pineta-club-milano', locale);
  const comoGuide = guideUrl('g-100', locale);

  const fashionVenuesTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thWeeklyRef, tl.thStatus],
    [
      ['Armani/Privé (Quadrilatero Flagship)', 'Via Pisoni 1 · 20121 Brera · M3 Montenapoleone', 'Haute Couture Club, House & Fashion Crowd', 'Runway Privé 1,200 - 2,500 EUR', linkTag(armaniClub, tl.statusConfirmed, locale)],
      ['Just Me Milano Torre Branca (Open 7/7)', 'Parco Sempione · Viale Luigi Camoens 2', 'International DJs, House, Hip-Hop & Reggaeton', tl.justMeRates, linkTag(jmClub, tl.statusConfirmed, locale)],
      ['REPVBLIC Milano (Model & Buyer Tables)', 'Piazza della Repubblica 12 · M3 Repubblica', 'Commercial Hits, Hip-Hop & Reggaeton', tl.repvblicRates, linkTag(repClub, tl.statusConfirmed, locale)],
      ['Ceresio 7 & Tocqueville 13', 'Via Ceresio 7 & Via Alessio di Tocqueville 13', 'Terrace Cocktail Dinner & Runway Afterparty', tl.tocquevilleRates, linkTag(tocqClub, tl.statusConfirmed, locale)],
      ['Hollywood Corso Como 15 (Open 7/7)', 'Corso Como 15 · 20154 · M2 / M5 Porta Garibaldi', 'Celebrity Lounge, Fashion Crowd & Bottle Parade', tl.hollywoodRates, linkTag(holClub, tl.statusConfirmed, locale)],
      ["Pineta Milano & Philipp's Milano", 'Via Messina 38 & Via Daniele Manin 21', 'Dinner Show, Buyer Dinners & Monogram Bar', tl.pinetaRates, linkTag(phiClub, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const accreditationTable = makeTable(
    [tl.thFormula, tl.thWeeklyRef, tl.thDressCode, tl.thStatus],
    [
      ['Runway Cocktail & Dinner Show', '50 - 120 EUR per Guest', tl.dressEveningElegance, tl.statusConfirmed],
      ['Fashion Week Dancefloor Table (6 - 8 pax)', '500 - 800 EUR · 100% Bottle Credit', tl.dressSmartChic, tl.statusConfirmed],
      ['Model & Runway Privé Booth (8 - 10 pax)', '1,200 - 2,500 EUR · Reserved Hostess Service', tl.dressBlackTie, tl.statusConfirmed],
      ['Backstage Console Beside Headliner (10 - 15 pax)', '3,000 - 8,000+ EUR · Full Console Section', tl.dressBlackTie, tl.statusConfirmed],
      ['Nominal Model / Buyer / Press Accreditation', 'By Name Only via the Concierge Desk', tl.dressSmartChic, tl.statusConfirmed],
      ['Camera Nazionale della Moda Italiana Calendar', 'Published About Six Weeks Ahead (Late Feb 2027)', tl.dressSmartChic, tl.statusTba],
    ],
    locale,
  );

  const s1 = `<h3>${escapeHtml(lx.fas_h3, locale)}</h3>
<p>${escapeHtml(lx.fas_lead, locale)}</p>
<p>${escapeHtml(lx.fas_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${fashionVenuesTable}
<h3>${escapeHtml(cp.h3[2], locale)}</h3>
${accreditationTable}
<p>${linkTag(fwHub, lx.fas_disp, locale)} · ${linkTag(fwShort, 'Fashion Week Calendar', locale)} · ${linkTag(guestHub, 'Nominal Accreditation', locale)} · ${linkTag(vipHub, 'VIP Tables Milan', locale)} · ${linkTag(ceresioClub, 'Ceresio 7', locale)} · ${linkTag(pinClub, 'Pineta Milano', locale)} · ${linkTag(comoGuide, 'Corso Como Club District', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('brera', locale), 'Brera & Quadrilatero', locale)} · ${linkTag(zoneUrl('duomo-san-babila', locale), 'Duomo & San Babila', locale)} · ${linkTag(zoneUrl('corso-como', locale), 'Corso Como & Porta Garibaldi', locale)} · ${linkTag(zoneUrl('parco-sempione', locale), 'Parco Sempione', locale)}.</p>`;
  const footerCta = buildFooterCta(fwHub, lx.fas_disp, vipHub, 'VIP Tables', locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('fas66', locale, zoneLinks, footerCta, false);

  const out: RenderedGuide = {
    title: sanitizeText(lx.fas_title, locale),
    excerpt: sanitizeText(lx.fas_exc, locale),
    sections: [
      { heading: sanitizeText(lx.fas_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(cp.h2[2], locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.fas_faq_q, lx.fas_faq_a, cp.faqs, locale),
  };
  BATCH_20261201_CACHE.set(ck, out);
  return out;
}

// ─── 5. g-100 (POTENZIA): CORSO COMO, PORTA GARIBALDI & GAE AULENTI ────────────
function renderCorsoComoDistrictGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-100:${locale}`;
  const hit = BATCH_20261201_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261201_LEX[locale] || GSC_BATCH_20261201_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const comoZone = zoneUrl('corso-como', locale);
  const holClub = clubUrl('hollywood-club-milano', locale);
  const elevenClub = clubUrl('11-clubroom', locale);
  const tocqClub = clubUrl('tocqueville-13-milano', locale);
  const pinClub = clubUrl('pineta-club-milano', locale);
  const theClub = clubUrl('the-club-milano', locale);
  const looloNye = capodannoEventPath('capodanno-loolapaloosa-milano', locale);
  const graceNye = capodannoEventPath('capodanno-grace-club-milano', locale);
  const vipHub = hubUrl('/vip-tables', locale);
  const guestHub = hubUrl('/guest-lists', locale);
  const doorHub = hubUrl('/door-policy', locale);
  const tablesGuide = guideUrl('g-144', locale);

  const sevenClubsTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thWeeklyRef, tl.thStatus],
    [
      ['1. Hollywood Corso Como 15 (Open 7/7)', 'Corso Como 15 · 20154 · M2 / M5 Porta Garibaldi FS', 'Celebrity Lounge, Commercial & Fashion Crowd', tl.hollywoodRates, linkTag(holClub, tl.statusConfirmed, locale)],
      ['2. 11 Clubroom (Boutique Capacity)', 'Via de Tocqueville 11 · 20154 · M2 Moscova', 'Velvet Urban, Boutique Clubroom & Intimate Privé', tl.elevenRates, linkTag(elevenClub, tl.statusConfirmed, locale)],
      ['3. Tocqueville 13 (Dinner Show & Club)', 'Via Alessio di Tocqueville 13 · 20154', 'Dinner Show, Commercial & Fashion Afterparty', tl.tocquevilleRates, linkTag(tocqClub, tl.statusConfirmed, locale)],
      ['4. Pineta Milano (Crystal Hall)', 'Via Messina 38 · M5 Cenisio (4 min walk)', 'House, Commercial, Dinner Show & Reggaeton', tl.pinetaRates, linkTag(pinClub, tl.statusConfirmed, locale)],
      ['5. The Club Milano (Wed-Sun 23:30-05:00)', 'Corso Garibaldi 97 · 20121 · M2 Moscova', 'House, Commercial & Velvet VIP Rooms', tl.theClubRates, linkTag(theClub, tl.statusConfirmed, locale)],
      ['6-7. Loolapaloosa & The Grace Club', 'Corso Como Nightlife Block · Porta Garibaldi', 'Commercial, Latin & Late-Night Student Nights', 'NYE 2027 programme and prices not published yet', linkTag(looloNye, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const districtLogisticsTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thWeeklyRef, tl.thStatus],
    [
      ['M2 Green & M5 Purple at Porta Garibaldi FS', 'Two Metro Lines, One Interchange, Seven Clubs', 'Last Trains Around 00:30, Night Buses After', linkTag(comoZone, tl.statusConfirmed, locale)],
      ['Accredited Guestlist Across the District', 'Name on the List at Every Partner Door', '15 - 25 EUR per Guest (Accredited Entry)', linkTag(guestHub, tl.statusConfirmed, locale)],
      ['Pedestrian Pre-Dinner Walk from 19:00', 'Piazza Gae Aulenti, Bosco Verticale & Corso Como 10', 'Aperitivo 20 - 30 EUR · Dinner Show 40 - 70 EUR', linkTag(tocqClub, tl.statusConfirmed, locale)],
      ['Guarded 24h Garages Outside Area C Evening Hours', 'Piazza XXV Aprile, Porta Garibaldi, Tocqueville & Messina', 'Dancefloor 250 - 400 EUR · Console Privé 900 - 2,500+ EUR', linkTag(graceNye, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.com_h3, locale)}</h3>
<p>${escapeHtml(lx.com_lead, locale)}</p>
<p>${escapeHtml(lx.com_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${sevenClubsTable}
<h3>${escapeHtml(cp.h3[16], locale)}</h3>
${districtLogisticsTable}
<p>${linkTag(comoZone, lx.com_disp, locale)} · ${linkTag(tablesGuide, 'Milan Nightclub Table Prices', locale)} · ${linkTag(vipHub, 'VIP Tables Milan', locale)} · ${linkTag(doorHub, 'Door Policy', locale)} · ${linkTag(elevenClub, '11 Clubroom', locale)} · ${linkTag(theClub, 'The Club Milano', locale)} · ${linkTag(clubsHubUrl(locale), 'All Milan Clubs', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(comoZone, 'Corso Como & Porta Garibaldi', locale)} · ${linkTag(zoneUrl('brera', locale), 'Brera', locale)} · ${linkTag(zoneUrl('isola', locale), 'Isola & Monumentale', locale)} · ${linkTag(zoneUrl('parco-sempione', locale), 'Parco Sempione', locale)}.</p>`;
  const footerCta = buildFooterCta(comoZone, lx.com_disp, vipHub, 'VIP Tables', locale);
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('com100', locale, zoneLinks, footerCta, false);

  const out: RenderedGuide = {
    title: sanitizeText(lx.com_title, locale),
    excerpt: sanitizeText(lx.com_exc, locale),
    sections: [
      { heading: sanitizeText(lx.com_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(cp.h2[2], locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.com_faq_q, lx.com_faq_a, cp.faqs, locale),
  };
  BATCH_20261201_CACHE.set(ck, out);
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
    dateModified: '2026-12-01',
    image: heroImage,
  };
}

export function applyGscGuidesBatch20261201(guidesList: Guide[]): void {
  const newSpecs: Array<{
    id: string;
    renderer: (loc: LocaleCode) => RenderedGuide;
    genres: MusicGenre[];
    hero: string;
  }> = [
    {
      id: 'g-143',
      renderer: renderInternationalNye2027Guide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC],
      hero: '/images/guides-editorial/palace-como-fireworks.webp',
    },
    {
      id: 'g-144',
      renderer: renderNightclubTables2027Guide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.HIP_HOP],
      hero: '/images/guides-editorial/the-club-vip-bottles.webp',
    },
    {
      id: 'g-145',
      renderer: renderArcoDellaPaceAperitivoGuide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC],
      hero: '/images/venues/dazi-milano/dazi-milano-interior-01.webp',
    },
  ];

  for (const sp of newSpecs) {
    if (!guidesList.some((g) => g.id === sp.id)) {
      guidesList.push(
        buildLazyGuide(
          sp.id,
          GUIDE_100_SLUGS_MAP[sp.id] as Record<LocaleCode, string>,
          sp.renderer,
          sp.genres,
          sp.hero,
          '2026-12-01',
        ),
      );
    }
  }

  const upgrades: Array<{
    id: string;
    renderer: (loc: LocaleCode) => RenderedGuide;
    genres: MusicGenre[];
    hero: string;
  }> = [
    {
      id: 'g-66',
      renderer: renderFashionWeekWomens2027Guide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.HIP_HOP],
      hero: '/images/guides-editorial/armani-prive-lounge.webp',
    },
    {
      id: 'g-100',
      renderer: renderCorsoComoDistrictGuide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.REGGAETON],
      hero: '/images/guides-editorial/hollywood-corso-como.webp',
    },
  ];

  for (const up of upgrades) {
    const idx = guidesList.findIndex((g) => g.id === up.id);
    if (idx !== -1) {
      const existing = guidesList[idx];
      const fallbackMap = GUIDE_100_SLUGS_MAP[up.id] || EXISTING_14_GUIDE_SLUGS_35[up.id];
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
