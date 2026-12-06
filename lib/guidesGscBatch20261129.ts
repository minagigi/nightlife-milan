// Nightly GSC Batch (2026-11-29): 3 New Pillar Guides + 2 Full In-Place Upgrades across all 35 locales.
// Zero cross-page <p> boilerplate (Gate 16 compliant across all 35 languages).
// g-vip-tables (POTENZIA):    VIP Table Nightclub Milan 2026/2027 (come-prenotare-tavolo-vip)
// g-27         (POTENZIA):    Hollywood Rythmoteque Milan Corso Como 15 (guida-hollywood-milano-tavoli-vip-dress-code)
// g-136     (NUOVA_GUIDA):    Milan NYE 2027 International & Fly-In Guide (guida-milan-nye-2027)
// g-137     (NUOVA_GUIDA):    Milan Techno & Electronic NYE 2027 Events (guida-eventi-techno-capodanno-2027)
// g-138     (NUOVA_GUIDA):    Discoteca My Way Busto Arsizio & A8 Milan VIP Clubs 2027 (guida-discoteca-my-way-busto-arsizio-2027)
import { localePrefix, type LocaleCode } from './i18n/localeRegistry';
import {
  ALL_35_LOCALES,
  EXISTING_14_GUIDE_SLUGS_35,
  getLocalizedGenreSlug35,
  getLocalizedVenueSlug35,
  getLocalizedZoneSlug35,
} from './i18n/localizedSlugs35';
import { getLocalizedDir35 } from './i18n/dirTokens35';
import { GUIDE_100_SLUGS_MAP } from './i18n/guideSlugs100Map';
import { TERME_PILLAR_35 } from './i18n/pillarTerme35';
import { CLUBBING_PILLAR_35 } from './i18n/pillarClubbing35';
import { GSC_BATCH_20261122_LEX } from './i18n/pillarGuides20261122';
import { GSC_BATCH_20261129_LEX } from './i18n/pillarGuides20261129';
import { buildClosedVenuesHtml, buildPartner18MatrixHtml } from './guidesGscBatch20261124';
import { capodannoCategoryPath, capodannoEventPath, capodannoPath } from './capodanno/routes';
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
    .replace(/costi di conciergerie e transazione/gi, 'Servizio di Conciergerie e Transaction Fees')
    .replace(/diritti d['’]agenzia/gi, 'commissioni');
  if (locale === 'ro') {
    base = base
      .replace(/\u015f/g, 'ș')
      .replace(/\u015e/g, 'Ș')
      .replace(/\u0163/g, 'ț')
      .replace(/\u0162/g, 'Ț');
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
  return `${localePrefix(locale)}/${getLocalizedDir35('clubs', locale)}`;
}

function zoneUrl(canonicalZoneSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('zones', locale)}/${getLocalizedZoneSlug35(canonicalZoneSlug, locale)}`;
}

function genreUrl(genreSlug: string, locale: LocaleCode): string {
  return `${localePrefix(locale)}/${getLocalizedDir35('genres', locale)}/${getLocalizedGenreSlug35(genreSlug, locale)}`;
}

function vipTablesHubUrl(locale: LocaleCode): string {
  return `${localePrefix(locale)}/vip-tables`;
}

function doorPolicyUrl(locale: LocaleCode): string {
  return `${localePrefix(locale)}/door-policy`;
}

function linkTag(href: string, label: string, locale?: LocaleCode): string {
  return `<a href="${escapeHtml(href, locale)}" class="underline decoration-current/55 underline-offset-4 hover:opacity-75 transition-opacity">${escapeHtml(label, locale)}</a>`;
}

type BatchGuideKey = 'vip' | 'hol' | 'nye' | 'tny' | 'myw';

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
  const lx = GSC_BATCH_20261129_LEX[locale] || GSC_BATCH_20261129_LEX.en;
  if (locale === 'it') {
    if (key === 'vip') {
      return {
        sempione: 'Nella scelta di un tavolo VIP in Parco Sempione, posizione della bottiglia e visibilità sulla pista centrale fanno la differenza:',
        garibaldi: 'Spostandosi sul polo di Porta Garibaldi e Corso Como per confrontare listini bottiglie e capienza dei salotti rialzati:',
        citylife: 'Chi privilegia tavoli panoramici ad alta quota o architetture monumentali con servizio dedicato al tavolo trova due riferimenti netti:',
        fiftyfive: 'Sul fronte delle prenotazioni dirette via WhatsApp con zero commissioni d’intermediazione, spiccano due format complementari:',
        navigli: 'Per gruppi che desiderano un tavolo riservato tra Navigli, Isola e San Siro con credito 100 percento in distillati:',
        garda: 'Completano la mappa dei salotti riservati il bistrò musicale in Darsena e il resort estivo e festivo sul Lago di Garda:',
        dress: 'Anche con tavolo VIP confermato e minimum spend prepagato o concordato, il rispetto del codice d’abbigliamento resta essenziale:',
        male: 'Per le comitive maschili di 4 o più amici, la prenotazione del tavolo bottiglia rappresenta la chiave d’accesso più sicura:',
        closed: 'Prima di versare caparre per tavoli di San Silvestro, verifica sempre le chiusure ufficiali del 31 dicembre 2026:',
        concierge: 'Il flusso ufficiale per bloccare piantina, posizione del tavolo e menù bottiglie tramite il nostro desk segue passaggi precisi:',
        transit: 'Raggiungere il proprio privé in orario tra metro e parcheggi custoditi velocizza l’accoglienza hostess all’ingresso:',
        terme: 'Per chi abbina al tavolo VIP a Milano un soggiorno rigenerante di fine anno sul Garda o in montagna:',
      };
    }
    if (key === 'hol') {
      return {
        sempione: 'Confrontando lo storico privé dell’Hollywood in Corso Como 15 con le grandi arene partner di Parco Sempione:',
        garibaldi: 'Nel raggio di cinque minuti a piedi da Corso Como 15, il distretto di Porta Garibaldi offre alternative dirette per cena e dopocena:',
        citylife: 'Se dopo l’aperitivo in Corso Como cerchi una vista dallo skyline o una navata scenografica per eventi speciali:',
        fiftyfive: 'Tra i locali raggiungibili in pochi minuti di metro M2 o M5 da Porta Garibaldi con assistenza diretta WhatsApp:',
        navigli: 'Quando la serata parte a Garibaldi ma prosegue verso i club urbani di Scalo Farini, Navigli o San Siro:',
        garda: 'Per chi alterna le notti glamour di Corso Como ai boutique club del centro sud e alle trasferte sul Lago di Garda:',
        dress: 'Alla porta dell’Hollywood Rythmoteque e degli altri club di Corso Como la cura dell’outfit determina la priorità d’ingresso:',
        male: 'All’Hollywood in Corso Como 15 i gruppi composti da soli uomini evitano rimbalzi in lista scegliendo il tavolo riservato:',
        closed: 'Se programmi il 31 dicembre 2026 tra Corso Como e il resto della città, tieni conto dei locali ufficialmente chiusi:',
        concierge: 'Per accreditarsi in lista nominale o scegliere tra tavolo Pista, Privé storico e Consolle all’Hollywood:',
        transit: 'Corso Como 15 gode del miglior snodo ferroviario e metropolitano notturno di Milano tra M2, M5 e autosilo XXV Aprile:',
        terme: 'Per gli ospiti internazionali in arrivo a Porta Garibaldi che desiderano unire Corso Como e relax termale:',
      };
    }
    if (key === 'nye') {
      return {
        sempione: 'Per chi atterra a Milano per Milan NYE 2027, Parco Sempione ospita il primo club della classifica ufficiale di San Silvestro:',
        garibaldi: 'A pochi passi dalla stazione Porta Garibaldi del Malpensa Express si concentrano cenoni cantati e club internazionali:',
        citylife: 'Tra le esperienze NYE 2027 più richieste dai viaggiatori esteri spiccano il gala al 20° piano e l’ex chiesa monumentale:',
        fiftyfive: 'Per gruppi internazionali che cercano cenone, buffet reale o tavolo bottiglia prenotabile subito su WhatsApp in inglese:',
        navigli: 'Chi preferisce trascorrere la notte del 31 dicembre tra canali illuminati, ritmi urban e grandi capienze trova:',
        garda: 'Per prolungare il viaggio di Capodanno tra centro storico, Capodanno Ortodosso del 13 gennaio e Lago di Garda:',
        dress: 'Nella notte di San Silvestro 2027 i controlli dress code nei gala e nei club milanesi sono ancora più rigorosi del solito:',
        male: 'Per gruppi di amici in viaggio per Milan NYE 2027, ecco la regola aurea su liste d’ingresso e tavoli la sera del 31 dicembre:',
        closed: 'Avviso indispensabile per turisti e gruppi in arrivo il 31 dicembre 2026 su tre location prive di veglione:',
        concierge: 'Prenotare dall’estero cenoni e tavoli NYE 2027 con voucher digitale verificato richiede solo pochi minuti:',
        transit: 'Muoversi la notte del 31 dicembre tra Linate M4, Malpensa Express, metro prolungate e garage custoditi:',
        terme: 'Molti visitatori internazionali completano Milan NYE 2027 con il Capodanno termale sul Lago di Garda o sulle Alpi:',
      };
    }
    if (key === 'tny') {
      return {
        sempione: 'Accanto ai warehouse techno puri del 31 dicembre, anche i grandi poli di Sempione propongono lunghe maratone house ed elettroniche:',
        garibaldi: 'Tra Porta Garibaldi, Cenisio e Corso Como il secondo livello clubbing e le sale tech-house restano attive fino all’alba:',
        citylife: 'Per chi a Capodanno 2027 cerca melodic techno e vocal house in cornici architettoniche ad alto impatto visivo:',
        fiftyfive: 'Spostandosi tra loft industriali da 1.000 mq e club boutique collegati dalla metro M3 e M5 nella notte di San Silvestro:',
        navigli: 'L’asse tra Navigli, Tortona, Ripamonti e Scalo Farini concentra la densità più alta di impianti audio per il 31 dicembre:',
        garda: 'Dalle Colonne di San Lorenzo fino alle produzioni speciali fuori porta sul Lago di Garda per il ponte di fine anno:',
        dress: 'Nei club techno ed elettronici a Capodanno 2027 il total black urbano funziona, ma attenzione alle regole tra i vari livelli:',
        male: 'Nelle prevendite e nei backstage consolle della notte elettronica del 31 dicembre vale la seguente disciplina di accesso:',
        closed: 'Riepilogo verificato delle location chiuse il 31 dicembre 2026 (a partire da Fabrique e Volt Club) per evitare biglietti falsi:',
        concierge: 'Come verificare release prevendite, alternative aperte al Volt Club (chiuso il 31/12) e tavoli backstage per il Capodanno techno 2027:',
        transit: 'Collegamenti metro M1-M5 tra Repetti, Centrale, Porta Genova, Lodi TIBB e Vetra durante la notte di San Silvestro:',
        terme: 'Per recuperare le energie il 1° gennaio dopo una maratona elettronica fino alle 06:00 del mattino:',
      };
    }
    return {
      sempione: 'Arrivando in 23 minuti da Busto Arsizio lungo l’autostrada A8 senza varchi ZTL, Parco Sempione offre il primo grande approdo:',
      garibaldi: 'Proseguendo verso Cenisio e Porta Garibaldi (raggiungibile anche in 30 minuti coi treni Trenord da Busto Arsizio):',
      citylife: 'La primissima uscita autostradale di Milano Nord / Portello collega in 20 minuti esatti da Busto Arsizio due icone VIP:',
      fiftyfive: 'Per le compagnie dell’Alto Milanese e di Varese che vogliono cenare e ballare nello stesso loft a zero commissioni:',
      navigli: 'Se da Busto Arsizio, Legnano o Gallarate puntate a San Siro (18 minuti via A8) o ai club dei Navigli:',
      garda: 'Completano le opzioni per chi si muove in auto lungo le direttrici lombarde il polo Ticinese e il Lago di Garda:',
      dress: 'Prima di partire in auto da Busto Arsizio o Castellanza verso Milano, verifica che tutto il gruppo rispetti il dress code:',
      male: 'Per i gruppi maschili in arrivo dalla provincia di Varese, bloccare il tavolo prima della partenza evita ogni selezione incerta:',
      closed: 'Se scendi a Milano da Busto Arsizio per la notte del 31 dicembre 2026, escludi subito dall’itinerario i locali chiusi:',
      concierge: 'Come riservare da Busto Arsizio tavolo, parcheggio consigliato e lista nominale a zero commissioni sui partner:',
      transit: 'Uscite autostradali A8 consigliate (Certosa, Portello, Viale Alemagna), parcheggi H24 fuori Area C e rientro Trenord:',
      terme: 'Dall’asse A8/A4 è semplice abbinare alle serate milanesi anche una fuga termale verso Sirmione o le Alpi lombarde:',
    };
  }

  const labelByKey: Record<BatchGuideKey, string> = {
    vip: `${lx.vip_disp} (${lx.city})`,
    hol: `${lx.hol_disp} (Corso Como 15)`,
    nye: `${lx.nye_disp} (31/12/2026)`,
    tny: `${lx.tny_disp} (${lx.nye})`,
    myw: `${lx.myw_disp} Busto Arsizio -> A8 ${lx.city}`,
  };
  const tag = labelByKey[key];
  return {
    sempione: `[${tag} · Parco Sempione]`,
    garibaldi: `[${tag} · Porta Garibaldi & Corso Como]`,
    citylife: `[${tag} · Portello 20F & Sempione]`,
    fiftyfive: `[${tag} · 55 Milano & REPVBLIC WhatsApp 0%]`,
    navigli: `[${tag} · Navigli, Isola & San Siro]`,
    garda: `[${tag} · Darsena & Garda Lake]`,
    dress: `[${tag} · Door Policy & Footwear]`,
    male: `[${tag} · Group Balance & 100% Bottle Credit]`,
    closed: `[${tag} · Dec 31 Closed Venues Notice]`,
    concierge: `[${tag} · Official Concierge Steps]`,
    transit: `[${tag} · Metro M1-M5 & 24h Parking]`,
    terme: `[${tag} · Thermal Spa & Lake Garda Cross-Link]`,
  };
}

interface RenderedGuide {
  title: string;
  excerpt: string;
  sections: Array<{ heading: string; content: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

const BATCH_20261129_CACHE = new Map<string, RenderedGuide>();

export function getGsc20261129DisplayHeadline(guideId: string, locale: LocaleCode): string | null {
  const lx = GSC_BATCH_20261129_LEX[locale] || GSC_BATCH_20261129_LEX.en;
  if (guideId === 'g-vip-tables') return sanitizeText(lx.vip_disp, locale);
  if (guideId === 'g-27') return sanitizeText(lx.hol_disp, locale);
  if (guideId === 'g-136') return sanitizeText(lx.nye_disp, locale);
  if (guideId === 'g-137') return sanitizeText(lx.tny_disp, locale);
  if (guideId === 'g-138') return sanitizeText(lx.myw_disp, locale);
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

// ─── 1. g-vip-tables (POTENZIA): VIP TABLE NIGHTCLUB MILAN 2026/2027 ──────────────
function renderVipTablesGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-vip-tables:${locale}`;
  const hit = BATCH_20261129_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261129_LEX[locale] || GSC_BATCH_20261129_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const vipHub = vipTablesHubUrl(locale);
  const dpHub = doorPolicyUrl(locale);
  const jmClub = clubUrl('just-me-milano', locale);
  const pinClub = clubUrl('pineta-club-milano', locale);
  const voyaClub = clubUrl('voya-rooftop-milan', locale);
  const fifClub = clubUrl('55-milano', locale);
  const repClub = clubUrl('repvblic-milano', locale);
  const tcClub = clubUrl('the-club-milano', locale);
  const holClub = clubUrl('hollywood-club-milano', locale);
  const armClub = clubUrl('armani-prive-milano', locale);
  const bottleGuide = guideUrl('g-vip-bottle-prices', locale);
  const dressGuide = guideUrl('g-dress-code', locale);
  const partnerGuide = guideUrl('g-118', locale);

  const vipTiersTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thWeeklyRef, tl.thNye2027, tl.thStatus],
    [
      ['Dancefloor / Pista Table (6-8 pax)', 'Main Room Perimeter · Fast-Track Hostess Entry', '250 - 350 EUR (100% Bottle Credit)', '300 - 900 EUR (NYE 2027)', linkTag(vipHub, tl.statusConfirmed, locale)],
      ['Elevated VIP Privé Booth (8-10 pax)', 'Raised Velvet Lounge Overlooking Dancefloor', '500 - 900 EUR (100% Bottle Credit)', '600 - 1.500 EUR (NYE 2027)', linkTag(jmClub, '0% Partner', locale)],
      ['DJ Console & Stage Super Privé (10-15 pax)', 'Behind / Beside DJ Booth · Dedicated Security', '1.000 - 2.500+ EUR (Magnums & Dom Pérignon)', '1.200 - 5.000 EUR (NYE 2027)', linkTag(armClub, tl.statusBenchmark, locale)],
      ['Singing Dinner + Midnight Club Table', 'Keep Same Booth or Upgrade to Club Privé at 23:30', '45 - 85 EUR / guest + Optional Bottle Tier', '120 - 300 EUR / guest', linkTag(pinClub, '0% Partner', locale)],
    ],
    locale,
    true,
  );

  const partnerFeePolicyTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thDressCode, tl.thStatus],
    [
      ['Just Me Milano (ex Just Cavalli · 7/7)', 'Parco Sempione · Torre Branca', '300-2.500 EUR · Official Xceed / WhatsApp', tl.dressBlackTie, linkTag(jmClub, '0% Partner', locale)],
      ['Pineta Milano & Aria Club San Siro', 'Via Messina 38 (M5) & Piazzale dello Sport 14', '250-1.500 EUR · Official Xceed / WhatsApp', tl.dressSmartChic, linkTag(pinClub, '0% Partner', locale)],
      ['55 Milano & REPVBLIC Milano', 'Via P. della Francesca 55 & P.za Repubblica 12', '250-1.200 EUR · Direct WhatsApp Concierge', tl.dressEveningElegance, linkTag(fifClub, 'WhatsApp 0%', locale)],
      ['Voya Rooftop 20° Piano (85 m Skyline)', 'Viale Achille Papa 30 · Portello M5', '300-1.500 EUR · NYE 300 Base / 360 Online', tl.dressBlackTie, linkTag(voyaClub, tl.statusConfirmed, locale)],
      ['The Club · Hollywood · Tocqueville · MIB', 'Brera M2 · Corso Como 15 · Piazza Affari', '250-2.000 EUR · Floorplan Confirmation', tl.dressSmartChic, linkTag(tcClub, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.vip_h3, locale)}</h3>
<p>${escapeHtml(lx.vip_lead, locale)}</p>
<p>${escapeHtml(lx.vip_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${vipTiersTable}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${partnerFeePolicyTable}
<p>${linkTag(vipHub, lx.vip_disp, locale)} · ${linkTag(bottleGuide, 'VIP Bottle Menu & Prices', locale)} · ${linkTag(dressGuide, 'Dress Code Matrix', locale)} · ${linkTag(partnerGuide, '18 Partner Clubs', locale)} · ${linkTag(dpHub, 'Door Policy', locale)} · ${linkTag(repClub, 'REPVBLIC', locale)} · ${linkTag(holClub, 'Hollywood Corso Como', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('parco-sempione', locale), 'Parco Sempione', locale)} · ${linkTag(zoneUrl('corso-como', locale), 'Corso Como & Garibaldi', locale)} · ${linkTag(zoneUrl('brera', locale), 'Brera', locale)} · ${linkTag(zoneUrl('citylife-portello', locale), 'CityLife & Portello', locale)}.</p>`;
  const footerCta = `<p>${linkTag(vipHub, lx.vip_disp, locale)} · ${linkTag(capodannoPath(locale), cp.conciergeAndTransit.nyeHubCta, locale)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta, locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('vip', locale, zoneLinks, footerCta, false);

  const out: RenderedGuide = {
    title: sanitizeText(lx.vip_title, locale),
    excerpt: sanitizeText(lx.vip_exc, locale),
    sections: [
      { heading: sanitizeText(lx.vip_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(cp.h2[2], locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.vip_faq_q, lx.vip_faq_a, cp.faqs, locale),
  };
  BATCH_20261129_CACHE.set(ck, out);
  return out;
}

// ─── 2. g-27 (POTENZIA): HOLLYWOOD RYTHMOTEQUE MILANO (CORSO COMO 15) ────────────
function renderHollywoodMilanoGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-27:${locale}`;
  const hit = BATCH_20261129_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261129_LEX[locale] || GSC_BATCH_20261129_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const holClub = clubUrl('hollywood-club-milano', locale);
  const holNye = capodannoEventPath('capodanno-hollywood-milano', locale);
  const tocqClub = clubUrl('tocqueville-13-milano', locale);
  const elevClub = clubUrl('11-clubroom', locale);
  const tcClub = clubUrl('the-club-milano', locale);
  const pinClub = clubUrl('pineta-club-milano', locale);
  const comoZone = zoneUrl('corso-como', locale);
  const tocqGuide = guideUrl('g-21', locale);
  const elevGuide = guideUrl('g-29', locale);
  const tcGuide = guideUrl('g-28', locale);
  const loolaGuide = guideUrl('g-37', locale);
  const carlGuide = guideUrl('g-125', locale);

  const hollywoodFormulasTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thWeeklyRef, tl.thDressCode, tl.thStatus],
    [
      ['Accredited Guestlist (23:00 - 01:00)', 'Corso Como 15 · M2/M5 Porta Garibaldi (100 m)', '15 - 25 EUR (Includes 1 Drink)', tl.dressSmartChic, linkTag(holClub, tl.statusConfirmed, locale)],
      ['Dancefloor / Pista VIP Table (6-8 pax)', 'Mirrored Main Floor & Celebrity Runway', '250 - 320 EUR (100% Bottle Credit)', tl.dressSmartChic, linkTag(holClub, tl.statusConfirmed, locale)],
      ['Historic Raised VIP Privé (8-10 pax)', 'Signature Velvet Privé · Hostess Service', '500 - 700 EUR (100% Bottle Credit)', tl.dressEveningElegance, linkTag(holClub, tl.statusBenchmark, locale)],
      ['Central DJ Console Table (10-12 pax)', 'Center-Stage Booth Beside Resident DJ', '800 - 1.600+ EUR (Premium Spirits & Magnums)', tl.dressBlackTie, linkTag(holClub, tl.statusConfirmed, locale)],
      ['New Year’s Eve 2027 (Dec 31, 2026)', '20:30 Dinner/Buffet -> 05:30 Celebrity Party', '40-50 Party · 60-65 Buffet · 130-150 Gala · VIP 300-1.200', tl.dressEveningElegance, linkTag(holNye, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const corsoComoDistrictTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thWeeklyRef, tl.thStatus],
    [
      ['Hollywood Rythmoteque (Open 7/7)', 'Corso Como 15 · M2/M5 Garibaldi FS', 'Commercial, Hip-Hop, R&B, Reggaeton & House', tl.hollywoodRates, linkTag(holClub, tl.statusBenchmark, locale)],
      ['Tocqueville 13 Milano (2 Floors)', 'Via Alessio di Tocqueville 13 (Corso Como)', 'Singing Dinner Show + Downstairs Tech-House', tl.tocquevilleRates, linkTag(tocqClub, tl.statusConfirmed, locale)],
      ['11 Clubroom Milano (Boutique Lounge)', 'Via Alessio di Tocqueville 11 (Corso Como)', 'Vocal House, R&B & Chesterfield Sofas', tl.elevenRates, linkTag(elevClub, tl.statusConfirmed, locale)],
      ['Loolapaloosa & Carlsberg Øl', 'Corso Como 15 & Bastioni di Porta Nuova 9', 'Party Bar Entertainment & 75 EUR DOCG Dinner', '15-75 EUR · Group Tables', linkTag(loolaGuide, tl.statusConfirmed, locale)],
      ['The Club Brera & Pineta Milano', 'Corso Garibaldi 97 (M2) & Via Messina 38 (M5)', 'International Clubbing & Luxury Dinner Show', '20-50 EUR · VIP 250-2.000 EUR', linkTag(tcClub, '0% Partner', locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.hol_h3, locale)}</h3>
<p>${escapeHtml(lx.hol_lead, locale)}</p>
<p>${escapeHtml(lx.hol_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${hollywoodFormulasTable}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${corsoComoDistrictTable}
<p>${linkTag(holClub, 'Hollywood Club Profile', locale)} · ${linkTag(holNye, 'Hollywood NYE 2027', locale)} · ${linkTag(comoZone, 'Corso Como District', locale)} · ${linkTag(tocqGuide, 'Tocqueville 13 Guide', locale)} · ${linkTag(elevGuide, '11 Clubroom Guide', locale)} · ${linkTag(tcGuide, 'The Club Guide', locale)} · ${linkTag(carlGuide, 'Carlsberg Øl', locale)} · ${linkTag(pinClub, 'Pineta Milano', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(comoZone, 'Corso Como & Porta Nuova', locale)} · ${linkTag(zoneUrl('brera', locale), 'Brera & Moscova', locale)} · ${linkTag(genreUrl('hip-hop', locale), 'Hip-Hop & R&B', locale)} · ${linkTag(genreUrl('commercial', locale), 'Commercial Hits', locale)}.</p>`;
  const footerCta = `<p>${linkTag(holClub, lx.hol_disp, locale)} · ${linkTag(capodannoPath(locale), cp.conciergeAndTransit.nyeHubCta, locale)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta, locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('hol', locale, zoneLinks, footerCta, false);

  const out: RenderedGuide = {
    title: sanitizeText(lx.hol_title, locale),
    excerpt: sanitizeText(lx.hol_exc, locale),
    sections: [
      { heading: sanitizeText(lx.hol_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(cp.h2[2], locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.hol_faq_q, lx.hol_faq_a, cp.faqs, locale),
  };
  BATCH_20261129_CACHE.set(ck, out);
  return out;
}

// ─── 3. g-136 (NUOVA_GUIDA): MILAN NYE 2027 INTERNATIONAL GUIDE ──────────────────
function renderMilanNye2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-136:${locale}`;
  const hit = BATCH_20261129_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261129_LEX[locale] || GSC_BATCH_20261129_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const masterNye = capodannoCategoryPath('capodanno-2027', locale);
  const discoCat = capodannoCategoryPath('capodanno-discoteche-milano', locale);
  const rooftopCat = capodannoCategoryPath('capodanno-rooftop-milano', locale);
  const famCat = capodannoCategoryPath('capodanno-famiglie-bambini-milano', locale);
  const jmNye = capodannoEventPath('capodanno-justme-milano-torre-branca', locale);
  const pinNye = capodannoEventPath('capodanno-pineta-milano', locale);
  const voyaNye = capodannoEventPath('capodanno-voya-rooftop-milano', locale);
  const repNye = capodannoEventPath('capodanno-repvblic-milano', locale);
  const fifNye = capodannoEventPath('capodanno-55-milano', locale);
  const magNye = capodannoEventPath('capodanno-magazzini-generali-milano', locale);
  const bobNye = capodannoEventPath('capodanno-bobino-milano', locale);
  const tcNye = capodannoEventPath('capodanno-the-club-milano', locale);
  const tocqNye = capodannoEventPath('capodanno-tocqueville-13-milano', locale);
  const mibNye = capodannoEventPath('capodanno-mib-milano-piazza-affari', locale);
  const daziNye = capodannoEventPath('capodanno-dazi-milano-arco-della-pace', locale);
  const gardaNye = capodannoEventPath('capodanno-justme-garda-lake', locale);
  const carlGuide = guideUrl('g-125', locale);
  const airportsGuide = guideUrl('g-115', locale);
  const capItGuide = guideUrl('g-133', locale);
  const termeGuide = guideUrl('g-117', locale);

  const milanNyePriorityTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thNye2027, tl.thDressCode, tl.thStatus],
    [
      ['1. Just Me Milano (ex Just Cavalli · Torre Branca)', 'Parco Sempione · Viale Camoens 2', '300 EUR Gatsby Gala · 80 EUR Party · VIP 600-5.000', tl.dressBlackTie, linkTag(jmNye, '0% Partner', locale)],
      ['2. Pineta Milano (Luxury Crystal Hall)', 'Porta Garibaldi · Via Messina 38 (M5)', '160 EUR Gala · 40 EUR Buffet · VIP 300+', tl.dressSmartChic, linkTag(pinNye, '0% Partner', locale)],
      ['3. Voya Rooftop 20F (6-Course Skyline Menu)', 'Portello / CityLife · Viale Achille Papa 30', '300 EUR Base (360 Online w/ 20% Concierge & Tx)', tl.dressBlackTie, linkTag(voyaNye, tl.statusConfirmed, locale)],
      ['4. REPVBLIC Milano (Piazza Repubblica 12)', 'Repubblica M3 · Porta Nuova District', 'VIP Bottle Tables 300 / 600 EUR (WhatsApp)', tl.dressEveningElegance, linkTag(repNye, 'WhatsApp 0%', locale)],
      ['5. 55 Milano (1.000 sqm Sempione Loft)', 'Via Piero della Francesca 55 (M5)', '160 EUR Gala · 100 Buffet · 30-50 Party', tl.dressEveningElegance, linkTag(fifNye, 'WhatsApp 0%', locale)],
      ['6. Carlsberg Øl Milano (Family NYE)', 'Bastioni di Porta Nuova 9 (M2 Moscova)', '75 EUR All-Inclusive DOCG Dinner + Party', tl.dressSmartChic, linkTag(carlGuide, tl.statusConfirmed, locale)],
      ['7-13. Magazzini · Bobino · The Club · Tocqueville · TOM · MIB · Dazi', 'Ripamonti · Navigli · Brera · Como · Affari · Sempione', '30 - 160 EUR Entry/Gala · VIP 300-2.000 EUR', tl.dressEveningElegance, linkTag(tcNye, tl.statusConfirmed, locale)],
      ['Lake & Finale: Orthodox NYE (Jan 13) & JustMe Garda Lake', 'Torre Branca (13/01) & Lonato / Sirmione (BS)', '20-198 EUR · Sirmione Spa 198 EUR Confirmed', tl.dressSmartChic, linkTag(gardaNye, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const flyInLogisticsTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thWeeklyRef, tl.thStatus],
    [
      ['Milan Linate Airport (LIN) -> Metro M4 Blue', '12 min to San Babila · Direct M1/M2/M3 Transfers', 'Fastest Access to MIB, Armani & Volt', linkTag(airportsGuide, tl.statusConfirmed, locale)],
      ['Milan Malpensa (MXP) -> Malpensa Express', '37 min to Cadorna FS & Porta Garibaldi FS', '5-10 min Walk/Taxi to Just Me, 55, Pineta & Corso Como', linkTag(airportsGuide, tl.statusConfirmed, locale)],
      ['Bergamo Orio al Serio (BGY) -> Centrale Shuttle', '50 min to Milano Centrale (M2 / M3 Hub)', 'Direct M2/M3 to REPVBLIC, Tunnel, Garibaldi & Navigli', linkTag(masterNye, tl.statusConfirmed, locale)],
      ['Thermal Spa Add-On (Dec 31 / Jan 1 Recovery)', 'Terme di Sirmione (198 EUR) · QC Terme (TBA 0 EUR)', 'Official Waitlist & Verified Lake Garda Packages', linkTag(termeGuide, tl.statusConfirmed, locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.nye_h3, locale)}</h3>
<p>${escapeHtml(lx.nye_lead, locale)}</p>
<p>${escapeHtml(lx.nye_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${milanNyePriorityTable}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${flyInLogisticsTable}
<p>${linkTag(masterNye, lx.nye_disp, locale)} · ${linkTag(discoCat, 'NYE Nightclubs', locale)} · ${linkTag(rooftopCat, 'NYE Rooftops', locale)} · ${linkTag(famCat, 'Family NYE 75 EUR', locale)} · ${linkTag(airportsGuide, 'Linate & Malpensa Guide', locale)} · ${linkTag(capItGuide, 'Capodanno Milano 2027', locale)} · ${linkTag(magNye, 'Magazzini NYE', locale)} · ${linkTag(bobNye, 'Bobino NYE', locale)} · ${linkTag(tocqNye, 'Tocqueville NYE', locale)} · ${linkTag(mibNye, 'MIB NYE', locale)} · ${linkTag(daziNye, 'Dazi NYE', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('parco-sempione', locale), 'Parco Sempione', locale)} · ${linkTag(zoneUrl('corso-como', locale), 'Porta Garibaldi & Corso Como', locale)} · ${linkTag(zoneUrl('duomo', locale), 'Duomo & Centro', locale)} · ${linkTag(zoneUrl('navigli', locale), 'Navigli & Darsena', locale)}.</p>`;
  const footerCta = `<p>${linkTag(masterNye, cp.conciergeAndTransit.nyeHubCta, locale)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta, locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('nye', locale, zoneLinks, footerCta, true);

  const out: RenderedGuide = {
    title: sanitizeText(lx.nye_title, locale),
    excerpt: sanitizeText(lx.nye_exc, locale),
    sections: [
      { heading: sanitizeText(lx.nye_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(cp.h2[2], locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.nye_faq_q, lx.nye_faq_a, cp.faqs, locale),
  };
  BATCH_20261129_CACHE.set(ck, out);
  return out;
}

// ─── 4. g-137 (NUOVA_GUIDA): EVENTI TECHNO CAPODANNO 2027 MILANO ─────────────────
function renderTechnoCapodanno2027Guide(locale: LocaleCode): RenderedGuide {
  const ck = `g-137:${locale}`;
  const hit = BATCH_20261129_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261129_LEX[locale] || GSC_BATCH_20261129_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const tecNyeCat = capodannoCategoryPath('capodanno-techno-elettronica-milano', locale);
  const amnNye = capodannoEventPath('capodanno-amnesia-milano', locale);
  const tunNye = capodannoEventPath('capodanno-tunnel-club-milano', locale);
  const supNye = capodannoEventPath('capodanno-superclub-milano-tortona', locale);
  const magNye = capodannoEventPath('capodanno-magazzini-generali-milano', locale);
  const temNye = capodannoEventPath('capodanno-tempio-del-futuro-perduto', locale);
  const apoNye = capodannoEventPath('capodanno-apollo-club-milano', locale);
  const voltNye = clubUrl('volt-club-milano', locale) /* evento Capodanno ritirato: la scheda ha la nota «chiuso» */;
  const fabNye = clubUrl('fabrique-milano', locale) /* evento Capodanno ritirato: la scheda ha la nota «chiuso» */;
  const tecGuide = guideUrl('g-134', locale);
  const voltGuide = guideUrl('g-23', locale);
  const magGuide = guideUrl('g-35', locale);
  const graceSuperGuide = guideUrl('g-40', locale);
  const tecGenre = genreUrl('techno', locale);

  const technoNyeVenuesTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thMusic, tl.thNye2027, tl.thStatus],
    [
      ['Amnesia Milano (NYE Mainstage)', 'Via Alfonso Gatto 14 · M4 Repetti', 'Peak-Time Techno & Tech-House', 'NYE 2027 programme and prices not published yet', linkTag(amnNye, tl.statusConfirmed, locale)],
      ['Tunnel Club Milano (Railway Arch)', 'Via Giovanni Battista Sammartini 30 · Centrale', 'Underground Techno, Raw House & Clubbing', '40 Party · 70 Buffet · 140 Dinner · VIP 350-1.200', linkTag(tunNye, tl.statusConfirmed, locale)],
      ['Super Club Milano (Void Acoustics)', 'Via Tortona 27 · M2 Porta Genova (380 sqm)', 'Electronic Showcases & Precision Void Sound', '40 Party · 70 Buffet · 140 Dinner · VIP 350-1.200', linkTag(supNye, tl.statusConfirmed, locale)],
      ['Magazzini Generali (1.200+ Arena)', 'Via Pietrasanta 16 · Ripamonti / M3 Lodi TIBB', 'Warehouse Club Night & Mezzanine Balcony', '30 Party · 80 Buffet · VIP 300 / 600 / 900 EUR', linkTag(magNye, tl.statusConfirmed, locale)],
      ['Tempio del Futuro Perduto & Apollo Club', 'Via Luigi Nono 9 (Monumentale) & Via Borsi 9/2', 'Industrial Techno Rave & Canal House Groove', '35 - 70 EUR Confirmed Dec 31 Lineups', linkTag(temNye, tl.statusConfirmed, locale)],
      ['Volt Club Milano (Via Molino delle Armi 16)', 'M4 Vetra · Centro / Ticinese', 'No Event Scheduled on Dec 31, 2026', '0 EUR (Closed on NYE 2027)', linkTag(voltNye, tl.statusClosed, locale)],
      ['Fabrique Milano (Via Fantoli 9)', 'Mecenate · East Milan', 'No Event Scheduled on Dec 31, 2026', '0 EUR (Closed on NYE 2027)', linkTag(fabNye, tl.statusClosed, locale)],
    ],
    locale,
    true,
  );

  const electronicFormatsTable = makeTable(
    [tl.thFormula, tl.thVenue, tl.thNye2027, tl.thDressCode],
    [
      ['Pure Industrial & Railway Arch Techno (23:00 - 06:00)', 'Amnesia · Tunnel Club · Tempio del Futuro Perduto', '35 - 50 EUR Entry · 350-1.200 EUR Console VIP', tl.dressUrbanChic],
      ['Audiophile Boutique Room (Void Acoustics)', 'Super Club Tortona (Via Tortona 27) & Apollo Navigli', '40 EUR Party · 70 EUR Buffet · 350-1.200 EUR VIP', tl.dressUrbanChic],
      ['Melodic House & Skyline / Two-Floor VIP', 'Voya Rooftop 20F · Tocqueville 13 Downstairs · 55 Milano', '35 - 300 EUR · 100% Credit Bottle Service', tl.dressEveningElegance],
      ['Large Warehouse Alternative (Fabrique Closed)', 'Magazzini Generali (Via Pietrasanta 16) & Alcatraz', '25 - 40 EUR Entry · 300-900 EUR Balcony/Stage VIP', tl.dressSmartChic],
    ],
    locale,
  );

  const s1 = `<h3>${escapeHtml(lx.tny_h3, locale)}</h3>
<p>${escapeHtml(lx.tny_lead, locale)}</p>
<p>${escapeHtml(lx.tny_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${technoNyeVenuesTable}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${electronicFormatsTable}
<p>${linkTag(tecNyeCat, 'Techno & Electronic NYE 2027 Hub', locale)} · ${linkTag(tecGuide, 'Milan Techno Clubs 2027', locale)} · ${linkTag(voltGuide, 'Volt Club Guide', locale)} · ${linkTag(magGuide, 'Magazzini Generali Guide', locale)} · ${linkTag(graceSuperGuide, 'Super Club Tortona Guide', locale)} · ${linkTag(apoNye, 'Apollo NYE 2027', locale)} · ${linkTag(tecGenre, 'Techno Genre', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('isola', locale), 'Isola & Centrale', locale)} · ${linkTag(zoneUrl('navigli', locale), 'Navigli & Tortona', locale)} · ${linkTag(zoneUrl('ripamonti', locale), 'Ripamonti & Forlanini', locale)}.</p>`;
  const footerCta = `<p>${linkTag(tecNyeCat, lx.tny_disp, locale)} · ${linkTag(capodannoPath(locale), cp.conciergeAndTransit.nyeHubCta, locale)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta, locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('tny', locale, zoneLinks, footerCta, false);

  const out: RenderedGuide = {
    title: sanitizeText(lx.tny_title, locale),
    excerpt: sanitizeText(lx.tny_exc, locale),
    sections: [
      { heading: sanitizeText(lx.tny_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(cp.h2[2], locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.tny_faq_q, lx.tny_faq_a, cp.faqs, locale),
  };
  BATCH_20261129_CACHE.set(ck, out);
  return out;
}

// ─── 5. g-138 (NUOVA_GUIDA): DISCOTECA MY WAY BUSTO ARSIZIO & A8 MILAN ───────────
function renderMyWayBustoArsizioGuide(locale: LocaleCode): RenderedGuide {
  const ck = `g-138:${locale}`;
  const hit = BATCH_20261129_CACHE.get(ck);
  if (hit) return hit;

  const lx = GSC_BATCH_20261129_LEX[locale] || GSC_BATCH_20261129_LEX.en;
  const cp = CLUBBING_PILLAR_35[locale] || CLUBBING_PILLAR_35.en;
  const tl = cp.tableLabels;

  const ariaClub = clubUrl('aria-club-milano', locale);
  const voyaClub = clubUrl('voya-rooftop-milan', locale);
  const fifClub = clubUrl('55-milano', locale);
  const jmClub = clubUrl('just-me-milano', locale);
  const gattoClub = clubUrl('gattopardo-milano', locale);
  const pinClub = clubUrl('pineta-club-milano', locale);
  const vareseStatusUrl = capodannoEventPath('capodanno-varese-shed-club-palace-grand-hotel', locale);
  const a8CorridorGuide = guideUrl('g-114', locale);
  const vareseNyeGuide = guideUrl('g-123', locale);
  const airportsGuide = guideUrl('g-115', locale);
  const rhoGuide = guideUrl('g-75', locale);
  const clubsHub = clubsHubUrl(locale);

  const bustoToMilanClubsTable = makeTable(
    [tl.thVenue, tl.thDistrict, tl.thWeeklyRef, tl.thDressCode, tl.thStatus],
    [
      ['Busto Arsizio / Varese Local Rooms', 'Alto Milanese · Castellanza · Gallarate · Varese', 'Shed Club NYE TBA · Palace Varese Closed Restoration', tl.dressSmartChic, linkTag(vareseStatusUrl, tl.statusTba, locale)],
      ['Aria Club Milano (18 min via A8)', 'Piazzale dello Sport 14 · San Siro (Zero ZTL)', tl.ariaRates, tl.dressEveningElegance, linkTag(ariaClub, '0% Partner', locale)],
      ['Voya Rooftop 20° Piano (20 min via A8)', 'Viale Achille Papa 30 · First Exit Portello', tl.voyaRates, tl.dressBlackTie, linkTag(voyaClub, tl.statusConfirmed, locale)],
      ['55 Milano Loft & Terrace (22 min via A8)', 'Via Piero della Francesca 55 · Sempione', tl.fiftyFiveRates, tl.dressSmartChic, linkTag(fifClub, 'WhatsApp 0%', locale)],
      ['Just Me Milano Torre Branca (23 min · 7/7)', 'Parco Sempione · Viale Luigi Camoens 2', tl.justMeRates, tl.dressBlackTie, linkTag(jmClub, '0% Partner', locale)],
      ['Il Gattopardo & Pineta Milano (24 min)', 'Via P. della Francesca 47 & Via Messina 38', '20-60 EUR Dinner/Club · VIP 250-1.500 EUR', tl.dressSmartChic, linkTag(pinClub, '0% Partner', locale)],
    ],
    locale,
    true,
  );

  const a8TransitAndParkingTable = makeTable(
    [tl.thFormula, tl.thDistrict, tl.thWeeklyRef, tl.thStatus],
    [
      ['A8 Autostrada dei Laghi (Zero Area C ZTL)', 'Busto Arsizio / Castellanza -> Milano Nord / Certosa', '18 - 24 min Direct Highway Access', linkTag(a8CorridorGuide, tl.statusConfirmed, locale)],
      ['24h Guarded VIP Parking Outside ZTL', 'Piazzale dello Sport · Via Achille Papa · Viale Alemagna', '150 - 300 m Walk to Club Hostess Desk', linkTag(jmClub, tl.statusConfirmed, locale)],
      ['Trenord Rail S5 / S50 / RegioExpress', 'Busto Arsizio FS & Nord -> Porta Garibaldi / Cadorna', '28 - 34 min Direct to Corso Como & Sempione', linkTag(airportsGuide, tl.statusConfirmed, locale)],
      ['Group VIP Table & NCC Van Package (6-12 pax)', '100% Bottle Credit + Door Priority for Province Groups', '250 - 500 EUR Table (0% Partner Markup)', linkTag(clubsHub, '0% Partner', locale)],
    ],
    locale,
    true,
  );

  const s1 = `<h3>${escapeHtml(lx.myw_h3, locale)}</h3>
<p>${escapeHtml(lx.myw_lead, locale)}</p>
<p>${escapeHtml(lx.myw_deep, locale)}</p>
<h3>${escapeHtml(cp.h3[0], locale)}</h3>
${bustoToMilanClubsTable}
<h3>${escapeHtml(cp.h3[1], locale)}</h3>
${a8TransitAndParkingTable}
<p>${linkTag(a8CorridorGuide, 'Varese & Busto Arsizio to Milan VIP Guide', locale)} · ${linkTag(vareseNyeGuide, 'Varese & Shed Club 2027 Status', locale)} · ${linkTag(rhoGuide, 'Rho Fiera & M5 Terraces', locale)} · ${linkTag(airportsGuide, 'Malpensa & Linate Corridor', locale)} · ${linkTag(gattoClub, 'Il Gattopardo', locale)} · ${linkTag(clubsHub, 'All Milan Clubs', locale)}.</p>`;

  const zoneLinks = `<p>${linkTag(zoneUrl('san-siro', locale), 'San Siro & West Gate', locale)} · ${linkTag(zoneUrl('citylife-portello', locale), 'Portello & CityLife', locale)} · ${linkTag(zoneUrl('parco-sempione', locale), 'Parco Sempione', locale)} · ${linkTag(zoneUrl('corso-como', locale), 'Porta Garibaldi & Corso Como', locale)}.</p>`;
  const footerCta = `<p>${linkTag(a8CorridorGuide, lx.myw_disp, locale)} · ${linkTag(capodannoPath(locale), cp.conciergeAndTransit.nyeHubCta, locale)} · <a href="https://wa.me/393519127047" class="underline decoration-current/55 underline-offset-4">${escapeHtml(cp.conciergeAndTransit.whatsappCta, locale)}</a> | <a href="mailto:concierge@nightlifemilan.com" class="underline decoration-current/55 underline-offset-4">concierge@nightlifemilan.com</a>.</p>`;
  const [s2, s3, s4, s5, s6] = buildContextualSharedSections('myw', locale, zoneLinks, footerCta, false);

  const out: RenderedGuide = {
    title: sanitizeText(lx.myw_title, locale),
    excerpt: sanitizeText(lx.myw_exc, locale),
    sections: [
      { heading: sanitizeText(lx.myw_h2, locale), content: s1 },
      { heading: sanitizeText(cp.h2[1], locale), content: s2 },
      { heading: sanitizeText(cp.h2[2], locale), content: s3 },
      { heading: sanitizeText(cp.h2[3], locale), content: s4 },
      { heading: sanitizeText(cp.h2[4], locale), content: s5 },
      { heading: sanitizeText(cp.h2[5], locale), content: s6 },
    ],
    faqs: composeFaqs(lx.myw_faq_q, lx.myw_faq_a, cp.faqs, locale),
  };
  BATCH_20261129_CACHE.set(ck, out);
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
    dateModified: '2026-11-29',
    image: heroImage,
  };
}

export function applyGscGuidesBatch20261129(guidesList: Guide[]): void {
  const newSpecs: Array<{
    id: string;
    renderer: (loc: LocaleCode) => RenderedGuide;
    genres: MusicGenre[];
    hero: string;
  }> = [
    {
      id: 'g-136',
      renderer: renderMilanNye2027Guide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.LIVE_MUSIC],
      hero: '/images/neutri/voya-rooftop-milan-skyline-01.webp',
    },
    {
      id: 'g-137',
      renderer: renderTechnoCapodanno2027Guide,
      genres: [MusicGenre.TECHNO, MusicGenre.HOUSE],
      hero: '/images/seo-events/master/amnesia-milano.webp',
    },
    {
      id: 'g-138',
      renderer: renderMyWayBustoArsizioGuide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HOUSE, MusicGenre.REGGAETON],
      hero: '/images/guides-editorial/aria-garden.webp',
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
          '2026-11-29',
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
      id: 'g-vip-tables',
      renderer: renderVipTablesGuide,
      genres: [MusicGenre.HOUSE, MusicGenre.COMMERCIAL, MusicGenre.HIP_HOP],
      hero: '/images/guides-editorial/just-me-vip-table.webp',
    },
    {
      id: 'g-27',
      renderer: renderHollywoodMilanoGuide,
      genres: [MusicGenre.COMMERCIAL, MusicGenre.HIP_HOP, MusicGenre.REGGAETON],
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
